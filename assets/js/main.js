import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildGeometries, makeRobot, STUDIO, SCREEN_R } from './robots.js';
import { pile, makeFloor } from './shade.js';
import { ROBOTS, CAM } from './pile.js';
import { createPost } from './post.js';
import { addLanyard } from './lanyard.js';
import { simulate, sample } from './physics.js';
import { writeFace, faceParams, applyParams } from './eyes.js';
import { createLive } from './live.js';

const $ = (s) => document.querySelector(s);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduce) document.documentElement.classList.add('cp-reduced');

// ---------- 渲染器 / 场景 ----------
const canvas = $('.cp-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;
renderer.setClearColor(0x000000, 0);

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
// 环境：RoomEnvironment + 左上前方一块大柔光箱（给玻璃屏和机身一个干净的高光）
const envScene = new RoomEnvironment();
// 镜头身后的那块灯箱太亮，会把正对镜头的玻璃屏整块照白 → 调暗
envScene.traverse((o) => { if (o.isMesh && o.material.isMeshBasicMaterial && o.position.z > 10) o.material.color.setScalar(9); });
{
  const sb = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
  sb.material.color.setScalar(5);
  sb.scale.set(9, 5, 1);
  sb.position.set(-6.5, 12.5, 7.5);
  sb.lookAt(0, 1.5, 0);
  envScene.add(sb);
  const strip = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
  strip.material.color.setScalar(3.5);
  strip.scale.set(2.2, 9, 1);
  strip.position.set(12.5, 6, 6);
  strip.lookAt(0, 1.5, 0);
  envScene.add(strip);
}
const envTex = pmrem.fromScene(envScene, 0.04).texture;
scene.environment = envTex;
scene.environmentIntensity = 0.5; // 黑色舞台：环境反光收一点

// 玻璃屏里的柔光箱（解析反射，和上面环境里的灯箱位置大致对应）
function setBox(i, dir, hw, hh, rad, k) {
  const c = new THREE.Vector3(...dir).normalize();
  const u = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), c);
  if (u.lengthSq() < 1e-6) u.set(1, 0, 0);
  u.normalize();
  STUDIO.uSbC.value[i].copy(c); STUDIO.uSbU.value[i].copy(u); STUDIO.uSbS.value[i].set(hw, hh, rad, k);
}
setBox(0, [-0.35, 0.62, 0.70], 0.62, 0.3, 0.06, 2.0); // 左上前方的主灯箱
setBox(1, [0.05, 1.0, 0.12], 0.36, 0.26, 0.06, 1.7); // 顶灯
setBox(2, [0.9, 0.22, 0.38], 0.09, 0.7, 0.05, 2.2); // 右侧长条灯
setBox(3, [-0.92, 0.18, 0.34], 0.07, 0.55, 0.04, 1.2); // 左侧长条灯

const key = new THREE.DirectionalLight(0xfff5e8, 2.1);
key.position.set(-6, 11, 7.5);
const fill = new THREE.DirectionalLight(0xe9f0ff, 0.35);
fill.position.set(11, 3.5, 8);
const hemi = new THREE.HemisphereLight(0xffffff, 0x1a1a1c, 0.38);
// 背光：从后上方打过来，把黑色机器人的轮廓从黑背景里勾出来
const rim = new THREE.DirectionalLight(0xdfe8ff, 1.7);
rim.position.set(-4, 9, -12);
scene.add(key, fill, rim, hemi);

const camera = new THREE.PerspectiveCamera(22, window.innerWidth / window.innerHeight, 0.5, 300);
const post = createPost(renderer);

// ---------- 机器人 ----------
const G = buildGeometries();
const N = ROBOTS.length;
const robots = ROBOTS.map((d, i) => { const m = makeRobot(G, d, i); m.userData.idx = i; scene.add(m); return m; });
// 玻璃屏单独控制反射强度（scene.environment 会覆盖材质自己的 envMapIntensity，所以显式指定 envMap）
for (const r of robots) r.traverse((o) => { if (o.isMesh && o.material.userData.face) o.material.envMap = envTex; });
pile.uSphN.value = N;
const floor = makeFloor();
floor.material.uniforms.uKeyDir.value.copy(key.position).normalize();
floor.material.uniforms.uFillDir.value.copy(fill.position).normalize();
scene.add(floor);

// ---------- 开场：右上角一串掉下来 → 一落地就滚向自己的位置 → 平铺（真实物理，一次算完） ----------
// 要滚得最远的先掉、先走；每台碰到东西 0.08 秒后被推一把：起步快，然后按固定减速度一路减慢，正好停在自己的位置，中间不停顿。
// 停稳时刻 = 屏幕开机时刻。参数和 pile.js 里的落点一起离线校准过。
const sim = simulate(ROBOTS, {
  T: 12.4, freezeAt: 12.0, roll: 1.0, pairDamp: 0.6, muPair: 0.03, muGround: 0.0, sleepV: [0.45, 0.3], sleepT: [0.12, 0.22],
  box: { x0: -1.5, x1: 20.5, z0: -4.6, z1: 9.5 },
  steer: { vmax: 9, brake: 2.4, kv: 5 }, goOnLand: 0.08,
});
const T_END = Math.max(...sim.settled) + 0.85; // 最后一台停稳 → 开机动画放完（≤0.8 秒）才交给实时物理
const T_MID = 1.08; // at(-1) 定格的“正在掉落”瞬间
const tOf = (p) => (p < 0 ? ((window.__concept && window.__concept.tmid) || T_MID) * -p + T_END * (1 + p) : T_END);

// 参考机位（固定 1440x900）下按钮在世界里的位置 → 用于“看向按钮”的朝向，保证确定性
const HERO = {
  pos: new THREE.Vector3(...CAM.hero.pos), target: new THREE.Vector3(...CAM.hero.target),
  fov: CAM.hero.fov, anchor: new THREE.Vector2(...CAM.hero.anchor),
};
const CLOSE = {
  pos: new THREE.Vector3(...CAM.close.pos), target: new THREE.Vector3(...CAM.close.target),
  fov: CAM.close.fov, anchor: new THREE.Vector2(...CAM.close.anchor),
};
function placeCamera(cam, k, W, H) {
  cam.position.lerpVectors(HERO.pos, CLOSE.pos, k);
  const tg = new THREE.Vector3().lerpVectors(HERO.target, CLOSE.target, k);
  cam.fov = HERO.fov + (CLOSE.fov - HERO.fov) * k;
  cam.aspect = W / H;
  if (W / H < 1.15) cam.fov *= Math.pow(1.15 / (W / H), 0.5); // 竖屏放宽视角，堆别被裁太多
  cam.up.set(0, 1, 0);
  cam.lookAt(tg);
  let ax = HERO.anchor.x + (CLOSE.anchor.x - HERO.anchor.x) * k;
  let ay = HERO.anchor.y + (CLOSE.anchor.y - HERO.anchor.y) * k;
  if (W / H < 1.15) { ax = 0.56; ay = 0.76; } // 竖屏：文案在上，机器人堆在下
  cam.setViewOffset(W, H, -(ax - 0.5) * W, -(ay - 0.5) * H, W, H);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
}
const _ray = new THREE.Raycaster();
function screenToPlane(cam, fx, fy, planeZ, out) {
  _ray.setFromCamera(new THREE.Vector2(fx * 2 - 1, -(fy * 2 - 1)), cam);
  const o = _ray.ray.origin, d = _ray.ray.direction;
  const s = (planeZ - o.z) / d.z;
  return out.copy(o).addScaledVector(d, s);
}
const refCam = new THREE.PerspectiveCamera();
placeCamera(refCam, 0, 1440, 900);
const BTN_WORLD = screenToPlane(refCam, 175 / 1440, 600 / 900, 5.5, new THREE.Vector3());
const TITLE_WORLD = screenToPlane(refCam, 330 / 1440, 330 / 900, 3.0, new THREE.Vector3());

// 最终朝向：美术指定；落下过程中的转动来自物理滚动
function faceQuat(dir, rollDeg) {
  const z = dir.clone().normalize();
  let up = new THREE.Vector3(0, 1, 0);
  if (Math.abs(z.dot(up)) > 0.985) up = new THREE.Vector3(0, 0, -1);
  const x = new THREE.Vector3().crossVectors(up, z).normalize();
  const y = new THREE.Vector3().crossVectors(z, x);
  const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
  return q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), THREE.MathUtils.degToRad(rollDeg || 0)));
}
const qFinal = [], qEndInv = [];
{
  const p = new THREE.Vector3(), q = new THREE.Quaternion();
  for (let i = 0; i < N; i++) {
    sample(sim, T_END, i, p, q);
    qEndInv[i] = q.clone().invert();
    const f = ROBOTS[i].face || {};
    let dir;
    if (f.to === 'btn') dir = BTN_WORLD.clone().sub(p);
    else if (f.to === 'title') dir = TITLE_WORLD.clone().sub(p);
    else if (f.to === 'up') dir = new THREE.Vector3(0, 1, 0.25);
    else if (f.to === 'none') dir = new THREE.Vector3(0, 0, 1);
    else dir = HERO.pos.clone().sub(p);
    dir.normalize();
    // 偏航（绕世界 y）+ 俯仰（向上抬）
    const yaw = THREE.MathUtils.degToRad(f.yaw || 0), pitch = THREE.MathUtils.degToRad(f.pitch || 0);
    dir.applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
    const side = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 1, 0)).normalize();
    if (side.lengthSq() > 0.5) dir.applyAxisAngle(side, pitch);
    qFinal[i] = faceQuat(dir, f.roll);
  }
}

// 空中姿态：先把脸朝向观众（带一点各自的偏转），再带一点翻滚；落地后在半秒里滚进最终姿态
function hash(i) { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
const qAir = [], airAxis = [];
{
  const p = new THREE.Vector3(), q = new THREE.Quaternion();
  for (let i = 0; i < N; i++) {
    sample(sim, T_END, i, p, q);
    const dir = HERO.pos.clone().sub(p).normalize();
    const yaw = (hash(i + 11) - 0.5) * 50, pitch = 8 + (hash(i + 23) - 0.5) * 30, roll = (hash(i + 37) - 0.5) * 40;
    dir.applyAxisAngle(new THREE.Vector3(0, 1, 0), THREE.MathUtils.degToRad(yaw));
    const side = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 1, 0)).normalize();
    dir.applyAxisAngle(side, THREE.MathUtils.degToRad(pitch));
    qAir[i] = faceQuat(dir, roll);
    airAxis[i] = new THREE.Vector3(hash(i + 3) - 0.5, hash(i + 5) - 0.5, (hash(i + 9) - 0.5) * 0.4).normalize();
  }
}

// 挂绳（按最终姿态建模，挂在机器人局部坐标里）
for (let i = 0; i < N; i++) {
  if (!ROBOTS[i].lanyard) continue;
  const p = new THREE.Vector3(), q = new THREE.Quaternion();
  sample(sim, T_END, i, p, q);
  robots[i].userData.lanyard = addLanyard(robots[i], i, p, qFinal[i], ROBOTS[i].r, ROBOTS[i].lanyard);
}

// ---------- 每帧状态 ----------
const _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _qi = new THREE.Quaternion(), _v = new THREE.Vector3();
const _qr = new THREE.Quaternion(), _qid = new THREE.Quaternion(), _qa = new THREE.Quaternion(), _qf = new THREE.Quaternion();
const _vel = new THREE.Vector3(), _p2 = new THREE.Vector3(), _q2 = new THREE.Quaternion(), _lean = new THREE.Vector3();
function poseAt(t) {
  for (let i = 0; i < N; i++) {
    const d = ROBOTS[i];
    sample(sim, t, i, _p, _q);
    const R = robots[i];
    R.position.copy(_p);
    if (d.hat || d.sword) {
      // 戴斗笠、背刀的不整圈滚（帽子翻过去很怪）：朝运动方向前倾一点，像连蹦带滑
      sample(sim, Math.max(0, t - 1 / 30), i, _p2, _q2);
      _vel.subVectors(_p, _p2).multiplyScalar(30);
      _vel.y = 0;
      const sp = _vel.length();
      _lean.set(_vel.z, 0, -_vel.x);
      if (sp > 1e-3) _qr.setFromAxisAngle(_lean.normalize(), Math.min(0.28, sp * 0.09)); // 绕 (上 × 速度) 转正角 = 头往前冲
      else _qr.identity();
    } else {
      // 其余的按物理真实滚动（相对最终朝向的转动），停下时正好面朝镜头
      _qr.copy(_q).multiply(qEndInv[i]);
    }
    const left = Math.max(0, sim.landed[i] - t);
    _qa.setFromAxisAngle(airAxis[i], 0.6 * Math.tanh(left * 1.5));
    R.quaternion.copy(_qr).multiply(_qa).multiply(qFinal[i]);
    pile.uSph.value[i].set(_p.x, _p.y, _p.z, d.r * 0.985);
  }
}
// ---------- 落定以后：实时物理（真实滚动 + 点、拖、甩） ----------
const BOUNDS = { x0: -1.5, x1: 19.5, z0: -4.6, z1: 9.5, view: null };
const live = createLive(ROBOTS, BOUNDS); // 墙围住这一排；画面左、右、下边缘也算墙（viewWalls，尺寸变化时重算）
const viewCam = new THREE.PerspectiveCamera(), _frustum = new THREE.Frustum(), _pv = new THREE.Matrix4();
function viewWalls(w, h) {
  placeCamera(viewCam, 0, w, h); // 和主视觉同一机位
  _frustum.setFromProjectionMatrix(_pv.multiplyMatrices(viewCam.projectionMatrix, viewCam.matrixWorldInverse));
  BOUNDS.view = [0, 1, 2].map((i) => { const p = _frustum.planes[i]; return { nx: p.normal.x, ny: p.normal.y, nz: p.normal.z, c: p.constant, k: 0 }; });
}
let liveOn = false;
function startLive() {
  poseAt(T_END);
  for (let i = 0; i < N; i++) live.init(i, robots[i].position, robots[i].quaternion);
  liveOn = true;
}
function applyLive() {
  for (let i = 0; i < N; i++) {
    const b = live.B[i];
    robots[i].position.copy(b.x);
    robots[i].quaternion.copy(b.q);
    pile.uSph.value[i].set(b.x.x, b.x.y, b.x.z, ROBOTS[i].r * 0.985);
  }
}

// ---------- 滚动叙事 ----------
// p：故事进度（0 主视觉 → 1 全黑）。
//   0.02–0.26 黄色那台转过来看你，镜头推到它面前，其余虚掉
//   0.26–0.46 镜头推进它的屏幕，屏幕撑满全屏
//   0.46–0.80 黑底上两只胶囊眼：眨眼、看鼠标、换表情（弹簧过渡）
//   0.80–0.92 犯困、闭眼，整屏收黑；后面接课件
const SP = { f0: 0.02, f1: 0.26, p0: 0.26, p1: 0.46, e0: 0.8, e1: 0.92 };
const FOCUS = Math.max(0, ROBOTS.findIndex((d) => d.name === 'B'));
let focusScreen = null;
robots[FOCUS].traverse((o) => { if (o.isMesh && o.material.userData.face) focusScreen = o.material; });
const FOCUS_P = 0.015; // 滚过这个进度就进入故事
// 故事按原位设计（原位 = 开场最后的姿态）。玩乱了、开场没放完，进故事时都先滑回原位；镜头永远按 B 的原位算
const home = ROBOTS.map((d, i) => { const x = new THREE.Vector3(), q = new THREE.Quaternion(); sample(sim, T_END, i, x, q); return { x, q: qFinal[i].clone() }; });
const snap = ROBOTS.map(() => ({ x: new THREE.Vector3(), q: new THREE.Quaternion() }));
const focus = { on: false, x: home[FOCUS].x.clone(), q1: faceQuat(HERO.pos.clone().sub(home[FOCUS].x).normalize(), 0) };
const _qb = new THREE.Quaternion();
function updateFocus(p, ready) {
  const want = p > FOCUS_P && ready;
  if (want && !focus.on) {
    focus.on = true;
    for (let i = 0; i < N; i++) { snap[i].x.copy(robots[i].position); snap[i].q.copy(robots[i].quaternion); }
    if (liveOn) for (let i = 0; i < N; i++) live.lock(i, true);
  } else if (!want && focus.on) {
    focus.on = false;
    // 回到首页：进故事前的样子还给实时物理（悬空的会醒来自己掉下去）
    if (liveOn) for (let i = 0; i < N; i++) { live.B[i].x.copy(snap[i].x); live.B[i].q.copy(snap[i].q); live.lock(i, false); }
  }
  if (!focus.on) return;
  const k = smooth(FOCUS_P, 0.08, p);
  for (let i = 0; i < N; i++) {
    const R = robots[i];
    R.position.lerpVectors(snap[i].x, home[i].x, k);
    R.quaternion.slerpQuaternions(snap[i].q, home[i].q, k);
    pile.uSph.value[i].set(R.position.x, R.position.y, R.position.z, ROBOTS[i].r * 0.985);
  }
  _qb.copy(robots[FOCUS].quaternion);
  robots[FOCUS].quaternion.slerpQuaternions(_qb, focus.q1, smooth(FOCUS_P, 0.1, p)); // 转过来正对主镜头
}
const _sc = new THREE.Vector3(), _n3 = new THREE.Vector3(), _u3 = new THREE.Vector3(), _cp = new THREE.Vector3();
const _ct = new THREE.Vector3(), _fp = new THREE.Vector3(), _pp = new THREE.Vector3(), _up = new THREE.Vector3();
function storyCamera(p) {
  const portrait = W / H < 1.15;
  let fov = HERO.fov * (portrait ? Math.pow(1.15 / (W / H), 0.5) : 1);
  let ax = portrait ? 0.56 : HERO.anchor.x, ay = portrait ? 0.76 : HERO.anchor.y;
  const k1 = smooth(SP.f0, SP.f1, p), k2 = smooth(SP.p0, SP.p1, p);
  _cp.copy(HERO.pos); _ct.copy(HERO.target); _up.set(0, 1, 0);
  if (k1 > 0) {
    const r = ROBOTS[FOCUS].r, aspect = W / H, fovF = 26;
    _n3.set(0, 0, 1).applyQuaternion(focus.q1);
    _u3.set(0, 1, 0).applyQuaternion(focus.q1);
    _sc.copy(focus.x).addScaledVector(_n3, 0.6 * r);
    const t2 = Math.tan(THREE.MathUtils.degToRad(fovF / 2));
    _fp.copy(_sc).addScaledVector(_n3, 6.2 * r * Math.max(1, 1.15 / aspect));
    _pp.copy(_sc).addScaledVector(_n3, (0.9 * SCREEN_R * r) / (t2 * Math.sqrt(1 + aspect * aspect)));
    _cp.lerp(_fp, k1).lerp(_pp, k2);
    _ct.lerp(_sc, k1);
    fov += (fovF - fov) * k1;
    ax += (0.5 - ax) * k1;
    ay += (0.5 - ay) * k1;
    _up.lerp(_u3, k2).normalize();
  }
  camera.position.copy(_cp);
  camera.up.copy(_up);
  camera.fov = fov;
  camera.aspect = W / H;
  camera.lookAt(_ct);
  camera.setViewOffset(W, H, -(ax - 0.5) * W, -(ay - 0.5) * H, W, H);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
}

// ---------- 表情 ----------
const lookNow = ROBOTS.map(() => new THREE.Vector2());
function moodOf(i, falling) {
  if (falling) return 'surprise';
  if (!liveOn) return ROBOTS[i].mood;
  if (held === i && drag.moved) return 'surprise';
  if (live.speed(i) > 3.2) return 'surprise';
  if (live.sinceHit(i) < 1.1) return 'happy';
  return ROBOTS[i].mood;
}
const fNow = new Float32Array(14), fVel = new Float32Array(14), fTgt = new Float32Array(14);
// 开机：每台在自己停稳后 0.1~0.3 秒开机；掉落、滚动途中屏幕是黑的
const BOOT = 0.5;
const bootAt = ROBOTS.map((d, i) => sim.settled[i] + 0.1 + hash(i + 41) * 0.2);
const easeBack = (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
function bootOf(i, t) {
  if (liveOn) return { power: 1, shut: 0 };
  const k = clamp((t - bootAt[i]) / BOOT, 0, 1);
  if (k <= 0) return { power: 0, shut: 1 };
  const power = k < 0.32 ? (Math.sin(k * 70) > -0.2 ? 0.95 : 0.12) : 1; // 先闪两下
  const open = k < 0.32 ? 0 : easeBack((k - 0.32) / 0.68);          // 再从一道线弹开（带一点回弹）
  return { power, shut: 1 - open };
}
function facesAt(t, time, target, liveFrame) {
  for (let i = 0; i < N; i++) {
    const d = ROBOTS[i];
    const u = robots[i].userData.face;
    if (d.expr === 0) continue;
    const bt = bootOf(i, t);
    u.uPower.value = bt.power; // 故事里那台也照常走开机亮度
    if (i === FOCUS && focus.on) continue; // 故事里这台的表情单独驱动
    const falling = !liveOn && t < sim.landed[i] + 0.1;
    u.uHalo.value = 1.0;
    u.uExpr.value = d.expr;
    u.uTime.value = time + hash(i) * 3;
    let blink = 0;
    if (liveFrame && !falling) {
      const per = 3.2 + hash(i + 7) * 3.5;
      const x = (time + hash(i + 3) * per) % per;
      if (x < 0.16) blink = Math.sin((x / 0.16) * Math.PI);
    }
    u.uBlink.value = blink;
    _qi.copy(robots[i].quaternion).invert();
    _v.copy(target).sub(robots[i].position).applyQuaternion(_qi).normalize();
    const zz = Math.max(_v.z, 0.35);
    const lx = clamp(_v.x / zz, -1, 1), ly = clamp(_v.y / zz, -1, 1);
    if (liveFrame) { lookNow[i].x += (lx - lookNow[i].x) * 0.12; lookNow[i].y += (ly - lookNow[i].y) * 0.12; }
    else lookNow[i].set(lx, ly);
    u.uLook.value.copy(lookNow[i]);
    if (d.expr !== 11) continue;
    const bl = bt.shut < 0 ? bt.shut : Math.max(blink, bt.shut);
    const mood = bt.shut > 0 ? d.mood : moodOf(i, falling);
    if (i === FOCUS) { faceParams(mood, lookNow[i], bl, fNow); fVel.fill(0); applyParams(u, fNow); }
    else writeFace(u, mood, lookNow[i], bl);
  }
}
// 全屏那一段的表情：每 1.5 秒换一种，弹簧过渡（形状会有一点回弹），眼睛跟着鼠标
// 全屏那一段按滚动分成几拍，每拍一种表情（和下面的字幕一一对应）；眨眼、看鼠标按时间走，换表情时弹簧过渡
const BEATS = [[0.54, 'open'], [0.61, 'happy'], [0.68, 'think'], [0.76, 'wink'], [0.8, 'surprise']];
const _look = new THREE.Vector2();
function focusFace(p, time, dt, liveFrame) {
  const u = robots[FOCUS].userData.face;
  let mood = 'open', blink = 0;
  _look.set(0, 0);
  if (p >= SP.p1 && p < SP.e0) {
    mood = 'surprise';
    for (const [until, m] of BEATS) if (p < until) { mood = m; break; }
    if (liveFrame && hasMouse && mood === 'open') _look.set(clamp((mouse.x - 0.5) * 1.6, -0.8, 0.8), clamp(-(mouse.y - 0.5) * 1.4, -0.6, 0.6));
  } else if (p >= SP.e0) mood = p < SP.e1 - 0.05 ? 'sleepy' : 'shut';
  if (liveFrame && mood !== 'shut') { const x = time % 3.1; if (x < 0.16) blink = Math.sin((x / 0.16) * Math.PI); }
  faceParams(mood, _look, blink, fTgt);
  if (!liveFrame) { fNow.set(fTgt); fVel.fill(0); }
  else {
    const h = Math.min(dt, 1 / 30);
    for (let j = 0; j < 14; j++) {
      fVel[j] += (240 * (fTgt[j] - fNow[j]) - 19 * fVel[j]) * h;
      fNow[j] += fVel[j] * h;
    }
  }
  u.uExpr.value = 11;
  applyParams(u, fNow);
}

// ---------- 文案 / 滚动 ----------
const hero = $('#cp-hero');
const stage = $('.cp-stage');
const copy = $('.cp-copy');
const cn = $('.cp-title-cn'), en = $('.cp-title-en');
let scrollMax = 1, W = window.innerWidth, H = window.innerHeight;
function fitTitle() {
  if (!cn) return; // 中文大标题去掉了，英文标题按 CSS 的字号走
  en.style.fontSize = '';
  const base = parseFloat(getComputedStyle(en).fontSize);
  const a = cn.getBoundingClientRect().width, b = en.getBoundingClientRect().width;
  if (a > 0 && b > 0) en.style.fontSize = (base * a / b).toFixed(2) + 'px';
}
function measure() {
  W = window.innerWidth; H = window.innerHeight;
  renderer.setSize(W, H, false);
  post.setSize(W, H);
  scrollMax = Math.max(1, hero.offsetHeight - H);
  viewWalls(W, H);
  fitTitle();
}
measure();
window.addEventListener('resize', () => { measure(); dirty = true; blackDone = false; });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { fitTitle(); });

let copyIn = false;
let lastCopy = -1;
function copyAt(p) {
  const sy = Math.round(p * scrollMax);
  if (sy === lastCopy) return;
  lastCopy = sy;
  copy.style.setProperty('--cp-sy', -sy + 'px');
  copy.style.opacity = (1 - smooth(0.3 * H, 0.85 * H, sy)).toFixed(3);
}
// 字幕：每句有出现 / 消失的进度，进出各 0.02 的淡入淡出，带一点上移；值没变不写
const caps = [...document.querySelectorAll('.cp-cap')].map((el) => ({ el, a: +el.dataset.in, b: +el.dataset.out, o: -1 }));
function capsAt(p) {
  for (const c of caps) {
    const o = Math.round(smooth(c.a, c.a + 0.02, p) * (1 - smooth(c.b - 0.02, c.b, p)) * 100) / 100;
    if (o === c.o) continue;
    c.o = o;
    c.el.style.setProperty('--cp-o', o);
    c.el.style.setProperty('--cp-y', ((1 - o) * 12).toFixed(1) + 'px');
  }
}
// 首页说明：拎起来、甩出去、滚起来的时候换一句，停稳两秒后换回来
const desc = $('.cp-desc');
const DESC = {
  idle: '写出好玩的功能，做出会响应的硬件。',
  held: '拎起来了——<br>松手，它会自己滚。',
  roll: '看，它们会滚，<br>也会自己站起来。',
};
let descNow = 'idle', descWant = 'idle', descCalm = 0, descT = 0;
function descAt(dt) {
  if (!liveOn) return;
  const moving = live.B.some((b) => !b.sleep && !b.held && !b.locked && (b.v.lengthSq() > 0.36 || b.w.lengthSq() > 1.5)); // 明显在滚才算（轻轻摇不算）
  let want = held >= 0 && drag.moved ? 'held' : moving ? 'roll' : descNow === 'idle' ? 'idle' : 'wait';
  if (want === 'wait') { descCalm += dt; want = descCalm > 2 ? 'idle' : descNow; } else descCalm = 0;
  if (want === descWant) return;
  descWant = want;
  desc.classList.add('cp-swap');
  clearTimeout(descT);
  descT = setTimeout(() => { desc.innerHTML = DESC[descWant]; descNow = descWant; desc.classList.remove('cp-swap'); }, 280);
}
let clearA = -1;
function setClear(a) {
  a = Math.round(a * 100) / 100;
  if (a !== clearA) { clearA = a; renderer.setClearColor(0x000000, a); }
}
let cursor = '';
function setCursor(c) {
  if (c === cursor) return;
  if (cursor) stage.classList.remove('cp-' + cursor);
  if (c) stage.classList.add('cp-' + c);
  cursor = c;
}

// ---------- 指针：点一下蹦、按住拖、松手甩 ----------
const mouse = new THREE.Vector2(); let hasMouse = false, mouseMoved = false, mx = 0, my = 0;
const lookTarget = new THREE.Vector3().copy(BTN_WORLD);
const _tg = new THREE.Vector3();
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), dragPlane = new THREE.Plane(), grabOff = new THREE.Vector3();
let held = -1, storyP = 0;
const drag = { x: 0, y: 0, t: 0, moved: false };
function pick(cx, cy) {
  ndc.set((cx / W) * 2 - 1, -(cy / H) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  for (const h of ray.intersectObjects(robots, true)) {
    let o = h.object;
    while (o && o.userData.idx === undefined) o = o.parent;
    if (o) return { i: o.userData.idx, point: h.point };
  }
  return null;
}
const canInteract = () => liveOn && !frozen && !reduce && storyP < 0.012;
canvas.addEventListener('pointerdown', (e) => {
  if (!canInteract() || held >= 0 || e.button !== 0) return;
  const hit = pick(e.clientX, e.clientY);
  if (!hit || (hit.i === FOCUS && focus.on)) return;
  held = hit.i;
  Object.assign(drag, { x: e.clientX, y: e.clientY, t: performance.now(), moved: false });
  camera.getWorldDirection(_v);
  _v.y = 0;
  _v.normalize().negate();
  dragPlane.setFromNormalAndCoplanarPoint(_v, hit.point); // 竖直、正对镜头、过抓取点
  grabOff.copy(live.B[held].x).sub(hit.point);
  try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* 有的浏览器不支持 */ }
  setCursor('grabbing');
});
window.addEventListener('pointermove', (e) => {
  mx = e.clientX; my = e.clientY;
  mouse.set(mx / W, my / H);
  hasMouse = true;
  mouseMoved = true;
  if (held >= 0 && !drag.moved && Math.hypot(mx - drag.x, my - drag.y) > 6) { drag.moved = true; live.grab(held); }
}, { passive: true });
function letGo() {
  if (held < 0) return;
  if (!drag.moved) live.poke(held, performance.now() * 0.001 + held);
  else live.release(held);
  held = -1;
  setCursor(canInteract() && pick(mx, my) ? 'grab' : '');
}
window.addEventListener('pointerup', letGo);
window.addEventListener('pointercancel', letGo);
canvas.addEventListener('lostpointercapture', letGo);
const _hit = new THREE.Vector3();
function updatePointer() {
  if (held >= 0 && drag.moved) {
    ndc.set((clamp(mx, 0, W) / W) * 2 - 1, -(clamp(my, 0, H) / H) * 2 + 1); // 拖到窗口外也停在边上
    ray.setFromCamera(ndc, camera);
    if (ray.ray.intersectPlane(dragPlane, _hit)) {
      _hit.add(grabOff);
      const rr = ROBOTS[held].r;
      _hit.y = Math.max(_hit.y, rr + 0.35); // 拎起来，别拖进地里
      _hit.x = clamp(_hit.x, BOUNDS.x0 + rr, BOUNDS.x1 - rr);
      _hit.z = clamp(_hit.z, BOUNDS.z0 + rr, BOUNDS.z1 - rr);
      live.drag(held, _hit);
    }
  } else if (mouseMoved) {
    mouseMoved = false;
    setCursor(canInteract() && pick(mx, my) ? 'grab' : '');
  }
}

// ---------- 主循环（唯一的 rAF） ----------
let frozen = false, frozenP = 0, dirty = true, introStart = -1, lastNow = 0, blackDone = false;
function renderState(p, t, time, dt, liveFrame) {
  storyP = p;
  if (liveFrame && held >= 0 && !canInteract()) letGo(); // 开始往下滚就松手
  if (liveFrame && cursor === 'grab' && !canInteract()) setCursor('');
  // 机器人：开场是预先算好的下落；落定后交给实时物理
  if (!liveOn && liveFrame && t >= T_END) startLive();
  if (liveOn) {
    if (liveFrame) { updatePointer(); live.step(dt); }
    applyLive();
  } else poseAt(t);
  updateFocus(Math.max(p, 0), liveOn || !liveFrame);
  storyCamera(Math.max(p, 0));
  const dv = window.__concept && window.__concept.view;
  if (dv) { camera.clearViewOffset(); camera.up.set(0, 1, 0); camera.fov = dv.fov || 22; camera.position.set(...dv.pos); camera.lookAt(...dv.target); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); }
  const q = Math.max(p, 0);
  // 眼神：主视觉看鼠标；往下滚以后都看镜头
  if (liveFrame && hasMouse && !reduce && q < 0.02) screenToPlane(camera, mouse.x, mouse.y, 6.0, _tg);
  else _tg.copy(BTN_WORLD).lerp(camera.position, smooth(0.0, 0.2, q));
  if (liveFrame) lookTarget.lerp(_tg, 0.08); else lookTarget.copy(_tg);
  facesAt(t, time, lookTarget, liveFrame);
  if (focus.on) focusFace(q, time, dt, liveFrame);
  // 开场文字入场：机器人基本落地（2 秒）以后加一次类名，CSS 负责从下往上滑进来
  if (!copyIn && (t >= 2.0 || q > 0)) { copyIn = true; copy.classList.add('cp-in'); }
  copyAt(q);
  capsAt(q);
  if (liveFrame) descAt(dt);
  // 推进屏幕时：屏幕玻璃的反光淡掉、背景变黑；最后整屏收黑
  robots[FOCUS].userData.face.uScrRefl.value = 1 - smooth(SP.p0 + 0.02, SP.p0 + 0.12, q);
  focusScreen.envMapIntensity = 0.12 * (1 - smooth(SP.p0, SP.p0 + 0.12, q)); // 玻璃里的环境反光也淡掉，全屏是纯黑
  robots[FOCUS].userData.face.uHalo.value = 1.0 - 0.7 * smooth(SP.p0 + 0.05, SP.p1, q); // 全屏时光晕收薄（留一点点），背景纯黑
  setClear(smooth(SP.p0 + 0.06, SP.p1, q));
  post.uniforms.uFade.value = smooth(SP.e0 + 0.04, SP.e1, q);
  const dof = dv ? 0 : smooth(SP.f0 + 0.03, SP.f1, q) * (1 - smooth(SP.p0 + 0.06, SP.p1 - 0.04, q));
  _v.copy(robots[FOCUS].position).applyMatrix4(camera.matrixWorldInverse);
  post.render(scene, camera, dof, -_v.z - ROBOTS[FOCUS].r * 0.4);
}

function frame(now) {
  requestAnimationFrame(frame);
  const dt = lastNow ? Math.min((now - lastNow) / 1000, 0.05) : 1 / 60;
  lastNow = now;
  const sy = window.scrollY; // 每帧只读一次
  if (frozen) { renderState(frozenP, tOf(frozenP), 1.35, 0, false); return; }
  if (reduce) { if (dirty) { renderState(0, T_END, 1.35, 0, false); dirty = false; } return; }
  const p = clamp(sy / scrollMax, 0, 1);
  // 一打开就停在故事里（刷新 / 返回）：开场直接算放完；开场没放完就往下滚：按滚动深度快进（最快约 45 倍），照样按物理滚到位，不瞬移
  if (introStart < 0) introStart = now - (p > FOCUS_P ? T_END * 1000 : 0);
  else if (!liveOn && p > FOCUS_P) introStart -= dt * 1000 * (4 + 40 * smooth(FOCUS_P, 0.15, p));
  // 全黑以后（再往下整个舞台滚出视口，p 恒为 1）：画完一帧黑的就停；回到全黑以前再接着画
  if (p >= SP.e1) { if (blackDone) return; blackDone = true; } else blackDone = false;
  const t = Math.min((now - introStart) / 1000, T_END);
  renderState(p, t, now / 1000, dt, true);
}
requestAnimationFrame(frame);

// 调试钩子：at(p) 定格在故事进度 p 并持续按该状态渲染（无随机）
//   p ∈ [-1, 0)：开场掉落；p = 0：落定的主视觉；p ∈ (0, 1]：滚动叙事（见上面的 SP）。release() 恢复正常滚动。
//   view = { pos, target, fov } 临时换机位检查细节。
window.__concept = {
  at(p) { frozen = true; frozenP = +p; lastCopy = -1; renderState(frozenP, tOf(frozenP), 1.35, 0, false); },
  release() { frozen = false; lastCopy = -1; blackDone = false; },
  sim, robots, camera, studio: STUDIO, setBox, scene, key, fill, hemi, renderer, live,
  state: () => ({ liveOn, held, awake: live.B.filter((b) => !b.sleep).length, pos: live.B.map((b) => [+b.x.x.toFixed(2), +b.x.y.toFixed(2), +b.x.z.toFixed(2)]) }),
};
