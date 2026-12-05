// 解析式软阴影 / 环境遮蔽：机器人近似为球体，地面和机器人彼此之间的接触阴影都在着色器里算出来。
// 没有阴影贴图，结果稳定、柔和、可定格。
import * as THREE from 'three';

export const MAXS = 24;

// 所有材质共用同一组球体数据（世界坐标中心 + 半径）
export const pile = {
  uSph: { value: Array.from({ length: MAXS }, () => new THREE.Vector4(0, -500, 0, 0.001)) },
  uSphN: { value: 0 },
  // 每盏平行光的阴影参数：x = 光源角半径（弧度，越大越软），y = 强度
  uShK: { value: [new THREE.Vector2(0.22, 0.92), new THREE.Vector2(0.35, 0.4), new THREE.Vector2(0.3, 0.0), new THREE.Vector2(0.3, 0.0)] },
};

export const GLSL_SPH = /* glsl */ `
uniform vec4 uSph[${MAXS}];
uniform int uSphN;
// 球体对点的遮蔽（Quilez / Lagarde 精确公式）
float sphOcc(vec3 pos, vec3 nor, vec4 sph) {
  vec3 di = sph.xyz - pos;
  float l = length(di);
  float nl = dot(nor, di / l);
  float h = max(l / sph.w, 1.0005);
  float h2 = h * h;
  float k2 = 1.0 - h2 * nl * nl;
  float res = max(0.0, nl) / h2;
  if (k2 > 0.001) {
    float a = clamp(-nl * sqrt((h2 - 1.0) / max(1.0 - nl * nl, 1e-4)), -1.0, 1.0);
    res = nl * acos(a) - sqrt(k2 * (h2 - 1.0));
    res = res / h2 + atan(sqrt(k2 / (h2 - 1.0)));
    res /= 3.141593;
  }
  return clamp(res, 0.0, 1.0);
}
// 面光源被球体遮挡的比例（角半径重叠近似）：离地越高影子越淡越大，贴地处有清晰的核心
float sphSoftShadow(vec3 p, vec3 L, vec4 sph, float thL) {
  vec3 oc = sph.xyz - p;
  float dist = length(oc);
  float thS = asin(clamp(sph.w / dist, 0.0, 0.9999));
  float phi = acos(clamp(dot(oc / dist, L), -1.0, 1.0));
  float a = clamp((thL + thS - phi) / (2.0 * min(thL, thS)), 0.0, 1.0);
  a = a * a * (3.0 - 2.0 * a);
  return 1.0 - a * min(1.0, (thS * thS) / (thL * thL));
}
`;

export const GLSL_PILE = /* glsl */ `
${GLSL_SPH}
uniform int uSelf;
uniform vec2 uShK[4];
varying vec3 vWPos;
float pileAO(vec3 p, vec3 n) {
  float v = 1.0;
  for (int i = 0; i < ${MAXS}; i++) {
    if (i >= uSphN) break;
    if (i == uSelf) continue;
    v *= 1.0 - sphOcc(p, n, uSph[i]);
  }
  // 地面对机器人下半身的遮蔽（贴地的那一圈更暗）
  float g = (1.0 - smoothstep(0.0, 0.9, p.y)) * smoothstep(0.15, -0.85, n.y);
  v *= 1.0 - 0.55 * g;
  return v;
}
float pileShadow(vec3 p, vec3 l, float k) {
  float v = 1.0;
  for (int i = 0; i < ${MAXS}; i++) {
    if (i >= uSphN) break;
    if (i == uSelf) continue;
    v *= sphSoftShadow(p, l, uSph[i], k);
  }
  return v;
}
`;

const LIGHTS_BEGIN = THREE.ShaderChunk.lights_fragment_begin.replace(
  'getDirectionalLightInfo( directionalLight, directLight );',
  `getDirectionalLightInfo( directionalLight, directLight );
		directLight.color *= mix( 1.0, pileShadow( vWPos, normalize( ( vec4( directLight.direction, 0.0 ) * viewMatrix ).xyz ), uShK[ i ].x ), uShK[ i ].y );`
);

// 给 MeshPhysicalMaterial 打补丁：接收堆叠遮蔽 + 软阴影；extra 可以追加自定义片段
export function patchPile(mat, selfIndex, extra = {}) {
  const uSelf = { value: selfIndex };
  mat.userData.uSelf = uSelf;
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uSph = pile.uSph;
    sh.uniforms.uSphN = pile.uSphN;
    sh.uniforms.uShK = pile.uShK;
    sh.uniforms.uSelf = uSelf;
    if (extra.uniforms) Object.assign(sh.uniforms, extra.uniforms);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vWPos;\n${extra.vertPars || ''}`)
      .replace('#include <project_vertex>', `#include <project_vertex>\nvWPos = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;\n${extra.vertMain || ''}`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>\n${GLSL_PILE}\n${extra.fragPars || ''}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${extra.fragColor || ''}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${extra.fragRough || ''}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        vec3 pWN = normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
        float pAO = pileAO( vWPos, pWN );
        ${extra.fragEmissive || ''}`)
      .replace('#include <lights_fragment_begin>', LIGHTS_BEGIN)
      .replace('#include <aomap_fragment>', `#include <aomap_fragment>
        reflectedLight.indirectDiffuse *= pAO;
        reflectedLight.directDiffuse *= mix( 1.0, pAO, 0.5 );
        #if defined( USE_CLEARCOAT )
          clearcoatSpecularIndirect *= pAO;
        #endif
        reflectedLight.indirectSpecular *= mix( 1.0, pAO, 0.85 );`);
  };
  mat.customProgramCacheKey = () => 'pile3' + (extra.key || '');
  return mat;
}

// 只画阴影的地面：透明，接触处深、往外很快变淡
export function makeFloor() {
  const geo = new THREE.PlaneGeometry(120, 120, 1, 1);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    premultipliedAlpha: true,
    uniforms: {
      uSph: pile.uSph,
      uSphN: pile.uSphN,
      uKeyDir: { value: new THREE.Vector3(-0.4, 0.8, 0.45).normalize() },
      uFillDir: { value: new THREE.Vector3(0.7, 0.5, 0.5).normalize() },
      uCol: { value: new THREE.Vector3(0.05, 0.046, 0.04) }, // 线性 HDR 空间，后期统一做 ACES + sRGB
      uAmt: { value: new THREE.Vector4(0.62, 0.30, 0.10, 0.0) }, // ao, key 阴影, fill 阴影
      uK: { value: new THREE.Vector2(0.26, 0.4) },
      uPoolC: { value: new THREE.Vector2(8.5, 3.0) },  // 地面光圈中心（世界 x, z）
      uPoolS: { value: new THREE.Vector2(1 / 12, 1 / 7.5) }, // 光圈大小（倒数）
      uFloor: { value: 0.026 },                              // 光圈中心的地面亮度（线性）
    },
    vertexShader: /* glsl */ `
      varying vec3 vW;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vW = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: /* glsl */ `
      ${GLSL_SPH}
      varying vec3 vW;
      uniform vec3 uKeyDir, uFillDir, uCol;
      uniform vec4 uAmt;
      uniform vec2 uK, uPoolC, uPoolS;
      uniform float uFloor;
      void main() {
        vec3 n = vec3(0.0, 1.0, 0.0);
        float ao = 1.0, sk = 1.0, sf = 1.0;
        for (int i = 0; i < ${MAXS}; i++) {
          if (i >= uSphN) break;
          vec4 s = uSph[i];
          ao *= 1.0 - sphOcc(vW, n, s);
          sk *= sphSoftShadow(vW, uKeyDir, s, uK.x);
          sf *= sphSoftShadow(vW, uFillDir, s, uK.y);
        }
        float a = (1.0 - ao) * uAmt.x + (1.0 - sk) * uAmt.y + (1.0 - sf) * uAmt.z;
        a = clamp(a, 0.0, 0.92);
        // 黑色舞台：地面本身是一圈很暗的光（中心亮、往外淡进黑里），阴影把这圈光压暗
        vec2 dp = (vW.xz - uPoolC) * uPoolS;
        float pool = exp(-dot(dp, dp));
        vec3 floorCol = vec3(uFloor) * (0.35 + 0.65 * pool) * (1.0 - a);
        float alpha = clamp(pool * 1.2, 0.0, 1.0);
        gl_FragColor = vec4(floorCol * alpha, alpha);
      }`,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = 10;
  return mesh;
}
