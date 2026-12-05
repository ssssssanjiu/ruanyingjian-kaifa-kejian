// 挂绳：一圈软绳从机身侧面的小环垂到地上、在地上绕一圈再回来。
// 在机器人局部坐标里建模（跟着机器人一起动），地面上的接触阴影只在贴地时显示。
import * as THREE from 'three';
import { patchPile } from './shade.js';

export function addLanyard(robot, idx, pos, quat, r, opt = {}) {
  const color = opt.color || '#f2bd12';
  const M = new THREE.Matrix4().compose(pos, quat, new THREE.Vector3(r, r, r));
  const inv = M.clone().invert();
  // 挂点：机身表面上朝向 opt.dir（世界方向）的那一点
  const dirW = new THREE.Vector3(...(opt.dir || [0.35, -0.3, 0.88])).normalize();
  const lugW = pos.clone().addScaledVector(dirW, r * 1.0);
  const lugLocal = lugW.clone().applyMatrix4(inv);
  // 世界坐标里的路径（相对挂点，null = 贴地）
  const rel = opt.path || [
    [0, 0, 0], [0.06, -0.3, 0.2], [0.1, -0.6, 0.42], [0.42, null, 0.72], [1.0, null, 0.86],
    [1.48, null, 0.6], [1.5, null, 0.12], [1.08, null, -0.08], [0.56, -0.62, 0.02], [0.22, -0.36, 0.02], [0.06, -0.14, -0.02],
  ];
  const cordR = opt.radius || 0.03;
  const ptsW = rel.map(([x, y, z]) => new THREE.Vector3(lugW.x + x, y === null ? cordR : Math.max(cordR, lugW.y + y), lugW.z + z));
  const curveW = new THREE.CatmullRomCurve3(ptsW, true, 'centripetal', 0.5);
  const curveL = new THREE.CatmullRomCurve3(ptsW.map((p) => p.clone().applyMatrix4(inv)), true, 'centripetal', 0.5);

  const cordMat = patchPile(new THREE.MeshPhysicalMaterial({ color: new THREE.Color(color), roughness: 0.62, sheen: 0.6, sheenRoughness: 0.5, sheenColor: new THREE.Color('#fff2c0') }), idx, { key: 'cord' });
  const cord = new THREE.Mesh(new THREE.TubeGeometry(curveL, 260, cordR / r, 10, true), cordMat);
  robot.add(cord);

  // 金属小环
  const ringMat = patchPile(new THREE.MeshPhysicalMaterial({ color: new THREE.Color('#9da1a6'), metalness: 1, roughness: 0.25 }), idx, { key: 'ring' });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.018, 10, 28), ringMat);
  // 小环立在机身表面上：环面包含表面法线
  const nL = lugLocal.clone().normalize();
  const tL = new THREE.Vector3().crossVectors(nL, new THREE.Vector3(0, 1, 0));
  if (tL.lengthSq() < 1e-4) tL.set(1, 0, 0);
  ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tL.normalize());
  ring.position.copy(nL).multiplyScalar(1.03);
  ring.scale.setScalar(1);
  robot.add(ring);

  // 地面接触阴影：沿绳子在地上的投影铺一条带，越贴地越深
  const N = 220, w = 0.11;
  const posA = [], hA = [], sA = [], ind = [];
  const p = new THREE.Vector3(), t = new THREE.Vector3(), side = new THREE.Vector3();
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    curveW.getPointAt(u, p);
    curveW.getTangentAt(u, t);
    side.set(-t.z, 0, t.x).normalize();
    for (const s of [-1, 1]) {
      const q = new THREE.Vector3(p.x + side.x * w * s, 0.003, p.z + side.z * w * s).applyMatrix4(inv);
      posA.push(q.x, q.y, q.z); hA.push(p.y); sA.push(s);
    }
    if (i < N) { const a = i * 2; ind.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(posA, 3));
  g.setAttribute('aH', new THREE.Float32BufferAttribute(hA, 1));
  g.setAttribute('aS', new THREE.Float32BufferAttribute(sA, 1));
  g.setIndex(ind);
  const shMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, premultipliedAlpha: true,
    uniforms: { uAmt: { value: opt.shadow ?? 0.5 } },
    vertexShader: /* glsl */ `
      attribute float aH; attribute float aS;
      varying float vH; varying float vS; varying float vY;
      void main() {
        vH = aH; vS = aS;
        vec4 w = modelMatrix * vec4(position, 1.0);
        vY = w.y;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uAmt;
      varying float vH; varying float vS; varying float vY;
      void main() {
        float k = 1.0 - abs(vS);
        float a = uAmt * k * k * (1.0 - smoothstep(0.03, 0.5, vH)) * (1.0 - smoothstep(0.02, 0.12, abs(vY)));
        gl_FragColor = vec4(0.0, 0.0, 0.0, a);
      }`,
  });
  const sh = new THREE.Mesh(g, shMat);
  sh.renderOrder = 11;
  robot.add(sh);
  return { cord, ring, shadow: sh };
}
