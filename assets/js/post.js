// 后期：场景先渲到 HDR 目标（4x MSAA），再用一个全屏 pass 做景深（近景时打开）+ ACES + sRGB。
// 景深用“单 pass 散射式采集”（Gustafsson），前景清晰边缘不会糊到背景上。
import * as THREE from 'three';

export function createPost(renderer) {
  const rtColor = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 });
  const rtDepth = new THREE.WebGLRenderTarget(4, 4, { type: THREE.UnsignedByteType });
  rtDepth.depthTexture = new THREE.DepthTexture(4, 4);
  const depthMat = new THREE.MeshBasicMaterial({ colorWrite: false });

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      tColor: { value: rtColor.texture },
      tDepth: { value: rtDepth.depthTexture },
      uPx: { value: new THREE.Vector2(1, 1) },
      uAmt: { value: 0 },
      uMaxR: { value: 9 },
      uFocus: { value: 12 },
      uRange: { value: 6 },
      uNear: { value: 0.5 },
      uFade: { value: 0 },
      uFar: { value: 300 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: /* glsl */ `
      #include <packing>
      uniform sampler2D tColor, tDepth;
      uniform vec2 uPx;
      uniform float uAmt, uMaxR, uFocus, uRange, uNear, uFar, uFade;
      varying vec2 vUv;
      float viewZ(vec2 uv) { return -perspectiveDepthToViewZ(texture2D(tDepth, uv).x, uNear, uFar); }
      float coc(float z) {
        // 焦点前方模糊得更快（像真实镜头），后方逐渐变糊
        float d = z - uFocus;
        float k = d < 0.0 ? -d / (uRange * 0.6) : d / uRange;
        return clamp(k, 0.0, 1.0) * uMaxR * uAmt;
      }
      void main() {
        vec4 col = texture2D(tColor, vUv);
        if (uAmt > 0.001) {
          float zc = viewZ(vUv);
          float cs = coc(zc);
          float tot = 1.0;
          float rad = 0.9;
          for (int i = 0; i < 80; i++) {
            if (rad >= uMaxR * uAmt) break;
            float ang = float(i) * 2.39996323;
            vec2 tc = vUv + vec2(cos(ang), sin(ang)) * uPx * rad;
            vec4 sc = texture2D(tColor, tc);
            float zs = viewZ(tc);
            float ss = coc(zs);
            if (zs > zc) ss = clamp(ss, 0.0, cs * 2.0);
            float m = smoothstep(rad - 0.5, rad + 0.5, ss);
            col += mix(col / tot, sc, m);
            tot += 1.0;
            rad += 0.9 / rad;
          }
          col /= tot;
        }
        float a = clamp(col.a, 0.0, 1.0);
        gl_FragColor = vec4(a > 1e-4 ? col.rgb / a : vec3(0.0), a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb *= gl_FragColor.a * (1.0 - uFade);
      }`,
    depthTest: false,
    depthWrite: false,
    blending: THREE.NoBlending,
  });
  const quad = new THREE.Mesh(geo, mat);
  quad.frustumCulled = false;
  const quadScene = new THREE.Scene();
  quadScene.add(quad);
  const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  return {
    uniforms: mat.uniforms,
    setSize(w, h) {
      const pr = renderer.getPixelRatio();
      const W = Math.max(4, Math.round(w * pr)), H = Math.max(4, Math.round(h * pr));
      rtColor.setSize(W, H);
      rtDepth.setSize(W, H);
      mat.uniforms.uPx.value.set(1 / W, 1 / H);
      mat.uniforms.uMaxR.value = 9 * Math.min(pr, 1.25) * (w / 1440 * 0.6 + 0.4);
    },
    render(scene, camera, amount, focus) {
      const u = mat.uniforms;
      u.uAmt.value = amount;
      u.uFocus.value = focus;
      u.uNear.value = camera.near;
      u.uFar.value = camera.far;
      renderer.setRenderTarget(rtColor);
      renderer.clear();
      renderer.render(scene, camera);
      if (amount > 0.001) {
        scene.overrideMaterial = depthMat;
        renderer.setRenderTarget(rtDepth);
        renderer.clear();
        renderer.render(scene, camera);
        scene.overrideMaterial = null;
      }
      renderer.setRenderTarget(null);
      renderer.render(quadScene, quadCam);
    },
  };
}
