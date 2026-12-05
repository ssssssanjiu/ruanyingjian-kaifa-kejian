/* Moji 2.0 桌面 AI 机器人：三维爆炸拆解。开场是一台完整的机器在慢慢转；第一次 step 时拆开，之后跟着左边正文逐个点亮零件、挂名牌。
   合着的时候零件按 pcb.jpg / surface.jpg 的真实摆法：主板横躺在壳里偏下（Type-C 那面朝下、口朝后，ESP32-C5 模块那面朝上），屏在前、喇叭在后、电池躺在主板上方。
   拆开时沿前后轴拉成一列：面板 → 圆屏 → 主板 → 电池 → 喇叭 → 后壳；主板和电池边飞边立起来，正对着看（像教科书里的爆炸图），要介绍的零件在板的另一面就把板翻过来。
   挂在第 38 页 .moji-box（660×430）里，按钮条由 deck.js 转成 explode / spin / reset 调用。
   打包：npm run bundle（src/all.js 把老虎机、板子、Moji 三个打成 assets/js/three.bundle.js）
   主板贴图 src/moji_pcb.js 由 pcb.jpg 裁出（Type-C 面 x80-536 y75-825，模块面 x879-1340 y75-833，各留 2px），缩到 600px 高、JPEG 68 后 base64。 */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { PCB_FRONT, PCB_BACK } from './moji_pcb.js';

const GOLD = new THREE.Color(0xf5c400), DUR = 900, LIFT = 700, NS = 'http://www.w3.org/2000/svg';
const V = (x, y, z) => new THREE.Vector3(x, y, z), clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x), lerp = (a, b, k) => a + (b - a) * k;
const YAX = V(0, 1, 0), ZAX = V(0, 0, 1), EASE = bezier(.16, 1, .3, 1);
const NAMES = { panel: '透明面板', screen: '圆屏 360×360', board: '主板', spk: '喇叭', bat: '电池', shell: '外壳', usbc: 'Type-C', boot: 'BOOT 键', led: '指示灯', es: 'ES8311 音频芯片', mic: '麦克风', esp: 'ESP32-C5 主控模块', ant: '天线', sw: '开关' };
const STEPS = { 1: ['mic', 'boot'], 2: ['es'], 3: ['esp'], 4: ['ant'], 5: ['screen', 'spk', 'led'], 6: ['bat', 'usbc', 'sw', 'shell'], 7: ['boot', 'usbc'] };
const FACE = { 1: -1, 2: -1, 3: 1, 4: 1, 5: -1, 6: -1, 7: -1 };   // 这一步的零件在主板哪一面：1 模块那面，-1 Type-C 那面（立起来后翻 180° 给人看）
const CANDS = [[0, 0], [0, 1], [-1, 0], [1, 0], [0, 2], [-1, 1], [1, 1], [-2, 0], [2, 0], [0, 3], [-1, 2], [1, 2], [-2, 1], [2, 1], [0, 4], [-3, 0], [3, 0], [-2, 2], [2, 2], [0, 5]];
const T = .04;   // 主板厚度。长度单位：整机半径 = 1（约 3.7cm）

function bezier(x1, y1, x2, y2) {   // CSS cubic-bezier 的曲线
  const A = (a, b) => 1 - 3 * b + 3 * a, B = (a, b) => 3 * b - 6 * a, C = (a) => 3 * a;
  const at = (t, a, b) => ((A(a, b) * t + B(a, b)) * t + C(a)) * t, sl = (t, a, b) => 3 * A(a, b) * t * t + 2 * B(a, b) * t + C(a);
  return (x) => { if (x <= 0) return 0; if (x >= 1) return 1; let t = x; for (let i = 0; i < 8; i++) { const s = sl(t, x1, x2); if (Math.abs(s) < 1e-6) break; t -= (at(t, x1, x2) - x) / s; } return at(t, y1, y2); };
}
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
function faceTexture() {              // 屏上的脸：黑屏、两只米白的眼睛、一条笑嘴、两点淡金腮红
  return canvasTex(512, 512, (x) => {
    x.fillStyle = '#000'; x.fillRect(0, 0, 512, 512);
    x.strokeStyle = 'rgba(255,255,255,.06)'; x.lineWidth = 4; x.beginPath(); x.arc(256, 256, 226, 0, Math.PI * 2); x.stroke();
    x.fillStyle = '#f3efe6'; [[176, 236, -.12], [336, 236, .12]].forEach(([ex, ey, r]) => { x.beginPath(); x.ellipse(ex, ey, 30, 48, r, 0, Math.PI * 2); x.fill(); });
    x.strokeStyle = '#f3efe6'; x.lineWidth = 15; x.lineCap = 'round'; x.beginPath(); x.arc(256, 292, 44, Math.PI * .18, Math.PI * .82); x.stroke();
    x.fillStyle = 'rgba(245,196,0,.5)'; [[124, 300], [388, 300]].forEach(([ex, ey]) => { x.beginPath(); x.ellipse(ex, ey, 20, 11, 0, 0, Math.PI * 2); x.fill(); });
  });
}
function haloTexture() { return canvasTex(256, 128, (x) => { x.translate(128, 64); x.scale(2, 1); const g = x.createRadialGradient(0, 0, 0, 0, 0, 64); g.addColorStop(0, 'rgba(245,196,0,.26)'); g.addColorStop(.45, 'rgba(245,196,0,.09)'); g.addColorStop(1, 'rgba(245,196,0,0)'); x.fillStyle = g; x.fillRect(-64, -64, 128, 128); }); }
function shellProfile() {             // 后壳母线：前圈（r .72→.80→.866，x=.5）+ 球面弧到后极点。车削轴 = 整机前后轴
  const pts = [new THREE.Vector2(.72, .5), new THREE.Vector2(.80, .5)]; const N = 12;
  for (let i = 0; i <= N; i++) { const a = Math.PI / 6 - (Math.PI / 6 + Math.PI / 2) * (i / N); pts.push(new THREE.Vector2(Math.cos(a), Math.sin(a))); }
  return pts;
}
function shellTexture(pts) {          // 后壳贴图：白，背面挖一排竖槽、Type-C 口、开关孔、两个小孔（alpha 0 = 真的镂空），口周围一块浅浅的凹槽
  const W = 1024, H = 512, n = pts.length - 1, ZS = [-.5, -.33, -.165, 0, .165, .33, .5], LS = [.5, .74, .9, .96, .9, .74, .5], SW = .062, EDGE = .007;
  return canvasTex(W, H, (x) => {
    const img = x.createImageData(W, H), d = img.data;
    const rr = (dy, dz, hy, hz, r) => { const ay = Math.max(0, Math.abs(dy) - (hy - r)), az = Math.max(0, Math.abs(dz) - (hz - r)); return Math.hypot(ay, az) - r; };   // 圆角矩形的距离
    for (let r = 0; r < H; r++) {
      const v = 1 - (r + .5) / H, f = v * n, i0 = Math.min(n - 1, Math.floor(f)), t = f - i0, rad = lerp(pts[i0].x, pts[i0 + 1].x, t), X = lerp(pts[i0].y, pts[i0 + 1].y, t);
      for (let c = 0; c < W; c++) {
        const phi = (c + .5) / W * Math.PI * 2, y = -rad * Math.sin(phi), z = rad * Math.cos(phi); let sd = 1, g = 255;
        if (X < -.05) {
          for (let k = 0; k < 7; k++) { const dy = Math.max(0, Math.abs(y) - (LS[k] / 2 - SW / 2)); sd = Math.min(sd, Math.hypot(dy, z - ZS[k]) - SW / 2); }
          sd = Math.min(sd, rr(y + .765, z, .06, .14, .045), rr(y + .64, z, .032, .06, .022), Math.hypot(y + .76, z - .45) - .034, Math.hypot(y + .76, z + .45) - .034);
          if ((z / .21) ** 2 + ((y + .715) / .135) ** 2 < 1) g = 232;
        }
        const o = (r * W + c) * 4; d[o] = d[o + 1] = d[o + 2] = g; d[o + 3] = Math.round(255 * clamp01(.5 + sd / EDGE));
      }
    }
    x.putImageData(img, 0, 0);
  });
}
function dShape(mirror) {             // 主板轮廓：圆 r=.49，两边各切一刀（短边离圆心 .191，长边 .405）。mirror 是另一面看过去
  const R = .49, cl = mirror ? .405 : .191, cs = mirror ? -.191 : -.405, aR = Math.acos(cl / R), aL = Math.acos(cs / R), s = new THREE.Shape();
  s.moveTo(cl, R * Math.sin(aR)); s.absarc(0, 0, R, aR, aL, false); s.lineTo(cs, -R * Math.sin(aL)); s.absarc(0, 0, R, -aL, -aR, false); s.closePath(); return s;
}
function remapUV(g, x0, x1, y0, y1) { const uv = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, (p.getX(i) - x0) / (x1 - x0), (p.getY(i) - y0) / (y1 - y0)); uv.needsUpdate = true; }
const loadImage = (src) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
// 板面坐标 → 整机坐标（板躺着时）：F 是 Type-C 那面（看着它时 x 右 y 上），T 是模块那面
const BASIS_F = new THREE.Matrix4().makeBasis(V(0, 0, 1), V(-1, 0, 0), V(0, -1, 0)), BASIS_T = new THREE.Matrix4().makeBasis(V(0, 0, -1), V(-1, 0, 0), V(0, 1, 0));

export function mount(el) {
  const W = () => el.clientWidth || 660, H = () => el.clientHeight || 430;
  const canvas = document.createElement('canvas'); el.prepend(canvas);
  const lbl = document.createElement('div'); lbl.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:2;overflow:hidden'; el.appendChild(lbl);
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('style', 'position:absolute;left:0;top:0;width:100%;height:100%'); lbl.appendChild(svg);
  const btnX = el.querySelector('.moji-ui button[data-x="explode"]'); const syncBtn = (on) => { if (btnX) btnX.classList.toggle('on', !!on); }; syncBtn(false);   // 开场是合着的，按钮跟着状态走

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1)); renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer); const env = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environment = env; scene.environmentIntensity = .55; pm.dispose();
  scene.add(new THREE.HemisphereLight(0xfff4d6, 0x14110c, 1.1));
  const sun = new THREE.DirectionalLight(0xffffff, 1.9); sun.position.set(3, 6, 5); scene.add(sun);
  const gl = new THREE.PointLight(0xf5c400, 14, 24); gl.position.set(-4, 3, -3); scene.add(gl);
  const camera = new THREE.PerspectiveCamera(28, W() / H(), .1, 100);
  const ctl = new OrbitControls(camera, canvas); ctl.enableDamping = true; ctl.enablePan = false; ctl.autoRotate = true; ctl.autoRotateSpeed = 1.0; ctl.minDistance = 2.5; ctl.maxDistance = 24; ctl.minPolarAngle = .35; ctl.maxPolarAngle = Math.PI * .56;
  const ang = (az, el) => ({ theta: Math.atan2(Math.cos(az), Math.sin(az)), phi: Math.PI / 2 - el });   // az：离正面的角度（往左），el：仰角
  const HOME_C = ang(.63, .45), HOME_ON = ang(.84, .38), HOME_OW = ang(.9, .21), HOME_O = ang(.84, .38);   // 合着：从正面偏左上看（像 front.jpg）；拆开：再侧一点，一列零件才摊得开；宽框时机位再放低，整列才不会斜着占高度
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  /* ---------- 材质：几种底材，每个零件各自 clone 一份，才能单独点亮 / 压暗 ---------- */
  const faceTex = faceTexture(); faceTex.center.set(.5, .5); faceTex.rotation = Math.PI;
  const prof = shellProfile(), shellTex = shellTexture(prof); shellTex.anisotropy = maxAniso;
  const espTex = canvasTex(512, 384, (x) => { x.fillStyle = '#b8bcc2'; x.fillRect(0, 0, 512, 384); x.fillStyle = '#2a2c30'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 110px "Inter Tight", Helvetica, Arial, sans-serif'; x.fillText('ESP32-C5', 256, 150); x.font = '500 54px Helvetica, Arial, sans-serif'; x.fillText('Wi-Fi 6 · Bluetooth 5', 256, 268); });
  const batTex = canvasTex(512, 290, (x) => { x.fillStyle = '#1b1b1e'; x.fillRect(0, 0, 512, 290); x.fillStyle = '#e9e4d8'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 96px "Inter Tight", Helvetica, Arial, sans-serif'; x.fillText('Li-Po', 256, 100); x.font = '500 64px Helvetica, Arial, sans-serif'; x.fillText('500 mAh · 3.7 V', 256, 210); });
  const base = {
    shell: new THREE.MeshStandardMaterial({ color: 0xf3f0e9, roughness: .5, metalness: 0, map: shellTex, alphaTest: .5, side: THREE.DoubleSide }),
    glass: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .05, metalness: .25, transparent: true, opacity: .25, depthWrite: false }),
    black: new THREE.MeshStandardMaterial({ color: 0x0c0c0e, roughness: .45, metalness: .15 }),
    face: new THREE.MeshStandardMaterial({ color: 0x141414, map: faceTex, emissive: 0xffffff, emissiveMap: faceTex, emissiveIntensity: .85, roughness: .25, metalness: .1 }),
    pcb: new THREE.MeshStandardMaterial({ color: 0xe6e1d4, roughness: .62, metalness: .05 }),
    chip: new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: .5, metalness: .2 }),
    silver: new THREE.MeshStandardMaterial({ color: 0xb8bcc2, roughness: .32, metalness: .85 }),
    gold: new THREE.MeshStandardMaterial({ color: 0xd8b24a, roughness: .35, metalness: .9 }),
    bat: new THREE.MeshStandardMaterial({ color: 0xc9ccd0, roughness: .4, metalness: .72 }),
    led: new THREE.MeshStandardMaterial({ color: 0xfff3cc, emissive: 0xffe2a0, emissiveIntensity: .6, roughness: .3 }),
    grey: new THREE.MeshStandardMaterial({ color: 0x2b2b2f, roughness: .6, metalness: .3 }),
  };
  const allMats = [], texs = [faceTex, shellTex, espTex, batTex];
  const mat = (k, fn) => { const m = base[k].clone(); if (fn) fn(m); m.userData.base = { e: m.emissive.clone(), i: m.emissiveIntensity, o: m.opacity, t: m.transparent }; allMats.push(m); return m; };

  /* ---------- 零件 ---------- */
  const root = new THREE.Group(); scene.add(root);
  const parts = {}, big = [], small = [], pick = [];
  function reg(id, obj, mats, o) { const p = Object.assign({ id, obj, mats, name: NAMES[id], glow: .7, dim: .35, aR: .3, ext: [.3, .3, .3], state: 'base' }, o); parts[id] = p; obj.traverse((m) => { if (m.isMesh) { m.userData.pid = id; pick.push(m); } }); return p; }
  function bigPart(id, obj, mats, home, away, wide, delay, rdelay, o) { root.add(obj); obj.position.copy(home); const p = reg(id, obj, mats, Object.assign({ home: home.clone(), awayN: away.clone(), awayW: wide.clone(), away: away.clone(), delay, rdelay, p: 0, p0: 0, p1: 0, t0: 0 }, o)); big.push(p); return p; }
  const box = (g, m, w, h, d, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); g.add(b); return b; };
  const cyl = (g, m, r, h, seg, x, y, z) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), m); b.position.set(x, y, z); g.add(b); return b; };
  // 后壳
  { const m = mat('shell'), mesh = new THREE.Mesh(new THREE.LatheGeometry(prof, 36), m); mesh.rotation.z = -Math.PI / 2; const g = new THREE.Group(); g.add(mesh);
    bigPart('shell', g, [m], V(0, 0, 0), V(-2.0, .42, 0), V(-3.0, -.2, 0), 450, 0, { glow: .3, aR: 1, ext: [1.02, 1.02, 1.02] }); }
  // 透明亚克力面板
  { const m = mat('glass'), g = new THREE.Group(); cyl(g, m, .72, .035, 36, 0, 0, 0).rotation.z = -Math.PI / 2;
    bigPart('panel', g, [m], V(.4825, 0, 0), V(1.6, -.34, 0), V(2.6, .18, 0), 0, 450, { glow: .5, aR: .72, ext: [.03, .72, .72] }); }
  // 圆屏：黑圆盘，正面贴脸
  { const side = mat('black'), face = mat('face'), g = new THREE.Group(); const mesh = new THREE.Mesh(new THREE.CylinderGeometry(.62, .62, .09, 36), [side, face, side]); mesh.rotation.z = -Math.PI / 2; g.add(mesh);
    bigPart('screen', g, [side, face], V(.41, 0, 0), V(.95, -.19, 0), V(1.6, .1, 0), 90, 360, { glow: .8, aR: .62, ext: [.05, .62, .62] }); }
  // 喇叭：黑色扁圆柱，朝后那面一圈纸盆
  { const m = mat('black'), m2 = mat('grey'), g = new THREE.Group(); cyl(g, m, .36, .14, 24, 0, 0, 0).rotation.z = -Math.PI / 2;
    const ring = new THREE.Mesh(new THREE.RingGeometry(.12, .3, 24), m2); ring.position.x = -.0705; ring.rotation.y = -Math.PI / 2; g.add(ring); cyl(g, m2, .11, .03, 12, -.08, 0, 0).rotation.z = -Math.PI / 2;
    bigPart('spk', g, [m, m2], V(-.72, .02, 0), V(-1.2, .28, 0), V(-1.75, -.12, 0), 360, 90, { glow: .75, aR: .36, ext: [.1, .36, .36] }); }
  // 电池：银色软包（躺着时长边沿左右），两根金色极耳，一张标签；拆开时立起来，标签朝前
  { const m = mat('bat'), tab = mat('gold'), lab = mat('chip', (x) => { x.map = batTex; x.roughness = .55; }), g = new THREE.Group(); box(g, m, .72, .13, .95, 0, 0, 0);
    [-.1, .1].forEach((z) => box(g, tab, .05, .02, .07, -.385, 0, z)); const lp = new THREE.Mesh(new THREE.PlaneGeometry(.6, .34), lab); lp.rotation.set(-Math.PI / 2, 0, Math.PI / 2); lp.position.set(0, .066, 0); g.add(lp);
    bigPart('bat', g, [m, tab, lab], V(-.12, -.5, 0), V(-.55, .13, 0), V(-.75, -.05, 0), 270, 180, { glow: .6, aR: .08, ext: [.1, .4, .5] }); }
  // 主板：D 形板，两面贴 pcb.jpg 裁下来的图；板上的小零件单独做，挂在 boardG 下面
  const boardG = new THREE.Group(); let mF, mT;
  { const shF = dShape(false), shT = dShape(true), mB = mat('pcb'); mF = mat('pcb'); mT = mat('pcb');
    const body = new THREE.Mesh(new THREE.ExtrudeGeometry(shT, { depth: T, bevelEnabled: false, curveSegments: 14 }), mB); body.quaternion.setFromRotationMatrix(BASIS_T); body.position.y = -T / 2; boardG.add(body);
    const gF = new THREE.ShapeGeometry(shF, 14); remapUV(gF, -.4077, .1934, -.4926, .4926); const fF = new THREE.Mesh(gF, mF); fF.quaternion.setFromRotationMatrix(BASIS_F); fF.position.y = -T / 2 - .002; boardG.add(fF);
    const gT = new THREE.ShapeGeometry(shT, 14); remapUV(gT, -.1939, .4073, -.4926, .4926); const fT = new THREE.Mesh(gT, mT); fT.quaternion.setFromRotationMatrix(BASIS_T); fT.position.y = T / 2 + .002; boardG.add(fT);
    bigPart('board', boardG, [mB, mF, mT], V(-.13, -.7, 0), V(.2, -.04, 0), V(.45, -.02, 0), 180, 270, { glow: .4, dim: .45, aR: .06, ext: [.35, .56, .36] }); }
  let alive = true;
  [[PCB_FRONT, () => mF], [PCB_BACK, () => mT]].forEach(([src, get]) => loadImage(src).then((img) => { if (!alive) return; const t = new THREE.Texture(img); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxAniso; t.needsUpdate = true; texs.push(t); const m = get(); m.map = t; m.color.set(0xefeadf); m.needsUpdate = true; }).catch(() => { }));
  // 板上的小零件。位置是从 pcb.jpg 量的（板面坐标 → 躺着的整机坐标）；side 1 在模块那面（上），-1 在 Type-C 那面（下）；build 返回零件高度；aR 是立起来后零件顶到中心的距离（挂名牌用）
  function onBoard(id, x, z, side, build, o) {
    const g = new THREE.Group(); g.position.set(x, side * T / 2, z); boardG.add(g); const ms = []; const h = build(g, side, ms) || .05; const { lift = .16, ...rest } = o || {};
    const p = reg(id, g, ms, Object.assign({ side, base: g.position.clone(), lift: V(0, side * lift, 0), aLocal: V(0, side * h / 2, 0), l: 0, l0: 0, l1: 0, t0: 0, glow: .9 }, rest)); small.push(p); return p;
  }
  onBoard('usbc', -.405, .003, -1, (g, s, ms) => { const m = mat('silver'), d = mat('chip'); ms.push(m, d); box(g, m, .23, .09, .27, 0, s * .045, 0); box(g, d, .02, .05, .2, -.12, s * .045, 0); return .09; }, { lift: .2 });
  onBoard('boot', -.355, -.235, -1, (g, s, ms) => { const m = mat('chip'), n = mat('grey'); ms.push(m, n); box(g, m, .1, .04, .08, 0, s * .02, 0); cyl(g, n, .025, .03, 10, 0, s * .055, 0); return .07; }, { lift: .15 });
  onBoard('led', -.246, -.34, -1, (g, s, ms) => { const m = mat('led'); ms.push(m); box(g, m, .05, .03, .05, 0, s * .015, 0); return .03; }, { lift: .1 });
  onBoard('es', .205, -.12, -1, (g, s, ms) => { const m = mat('chip'); ms.push(m); box(g, m, .09, .025, .08, 0, s * .0125, 0); return .025; }, { lift: .13 });
  onBoard('mic', .35, -.159, -1, (g, s, ms) => { const m = mat('silver', (x) => x.color.set(0x8d9096)); ms.push(m); cyl(g, m, .035, .03, 10, 0, s * .015, 0); return .03; }, { lift: .12 });
  onBoard('esp', 0, -.017, 1, (g, s, ms) => { const slab = mat('chip', (x) => x.color.set(0x111113)), can = mat('silver'), lab = mat('silver', (x) => { x.map = espTex; x.roughness = .4; x.metalness = .6; }); ms.push(slab, can, lab);
    box(g, slab, .52, .03, .803, 0, s * .015, 0); box(g, can, .5, .07, .58, 0, s * .065, -.097); const lp = new THREE.Mesh(new THREE.PlaneGeometry(.5, .3), lab); lp.rotation.set(-Math.PI / 2, 0, Math.PI / 2); lp.position.set(0, s * .1005, -.097); g.add(lp); return .1; }, { lift: .18 });   // 字沿着左右方向，板立起来后是正的
  onBoard('ant', 0, .3, 1, (g, s, ms) => { const m = mat('gold'); ms.push(m); const y = s * .038;   // 板上画出来的蛇形天线：五根横条两端交替相连 + 一段馈线
    for (let i = 0; i < 5; i++) box(g, m, .024, .012, .17, .24 - i * .12, y, 0);
    for (let i = 0; i < 4; i++) box(g, m, .144, .012, .024, .18 - i * .12, y, i % 2 ? .073 : -.073);
    box(g, m, .024, .012, .1, -.24, y, -.13); return .045; }, { lift: .18, glow: 1 });
  onBoard('sw', -.438, -.01, 1, (g, s, ms) => { const m = mat('silver'), k = mat('chip'); ms.push(m, k); box(g, m, .13, .08, .18, 0, s * .04, 0); box(g, k, .05, .035, .05, -.085, s * .06, 0); return .08; }, { lift: .15 });
  // 底下一圈淡金光晕
  const haloTex = haloTexture(); texs.push(haloTex);
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: haloTex, transparent: true, depthWrite: false })); halo.rotation.x = -Math.PI / 2; halo.position.set(0, -1.32, 0); scene.add(halo);

  /* ---------- 相机取景：按安全区（去掉底部 40px 按钮条）算两种状态的距离，拆开后在左右各 26° 的摆动里都不出框 ---------- */
  const FR = { closed: { tg: V(0, -.08, 0), d: 5, home: HOME_C }, open: { tg: V(-.3, 0, 0), d: 9, home: HOME_O } };
  const tmpCam = camera.clone(), v3 = V(0, 0, 0), sph = new THREE.Spherical(), qA = new THREE.Quaternion(), qB = new THREE.Quaternion();
  function fitD(points, tg, theta, phi) {
    const w = W(), h = H(), SX = 1 - 2 * 14 / w, SY1 = 1 - 2 * 12 / h, SY0 = -1 + 2 * 54 / h; let lo = 2, hi = 40; tmpCam.aspect = camera.aspect; tmpCam.updateProjectionMatrix();
    for (let i = 0; i < 20; i++) { const d = (lo + hi) / 2; tmpCam.position.setFromSphericalCoords(d, phi, theta).add(tg); tmpCam.lookAt(tg); tmpCam.updateMatrixWorld(true); let ok = true;
      for (const p of points) { v3.copy(p).project(tmpCam); if (v3.x < -SX || v3.x > SX || v3.y > SY1 || v3.y < SY0) { ok = false; break; } } if (ok) hi = d; else lo = d; }
    return hi;
  }
  function computeFrames() {
    const wk = clamp01((camera.aspect - 1.6) / 1.2); big.forEach((p) => p.away.lerpVectors(p.awayN, p.awayW, wk)); HOME_O.theta = lerp(HOME_ON.theta, HOME_OW.theta, wk); HOME_O.phi = lerp(HOME_ON.phi, HOME_OW.phi, wk);   // 框越宽，一列零件摊得越开、机位越低
    const sp = []; for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2; sp.push(V(1.04 * Math.cos(a), 1.04 * Math.sin(a), 0), V(1.04 * Math.cos(a), 0, 1.04 * Math.sin(a)), V(0, 1.04 * Math.cos(a), 1.04 * Math.sin(a))); }
    FR.closed.d = fitD(sp, FR.closed.tg, HOME_C.theta, HOME_C.phi);
    const pts = [], lo = V(1e9, 1e9, 1e9), hi = V(-1e9, -1e9, -1e9);
    big.forEach((p) => { const c = p.away, e = p.ext, push = (x, y, z) => { const q = V(c.x + x, c.y + y, c.z + z); pts.push(q); lo.min(q); hi.max(q); };   // 球取三个大圆、圆盘取两圈边沿、方块取八个角：别用方盒子框球，那样角会把取景撑远
      if (p.id === 'shell') { for (let i = 0; i < 16; i++) { const t = i / 16 * Math.PI * 2, r = e[1]; push(r * Math.cos(t), r * Math.sin(t), 0); push(r * Math.cos(t), 0, r * Math.sin(t)); push(0, r * Math.cos(t), r * Math.sin(t)); } }
      else if (e[1] === e[2] && e[0] < .2) { for (let i = 0; i < 12; i++) { const t = i / 12 * Math.PI * 2; push(-e[0], e[1] * Math.cos(t), e[2] * Math.sin(t)); push(e[0], e[1] * Math.cos(t), e[2] * Math.sin(t)); } }
      else for (let i = 0; i < 8; i++) push(i & 1 ? e[0] : -e[0], i & 2 ? e[1] : -e[1], i & 4 ? e[2] : -e[2]); });
    const thetas = [-.3, -.15, 0, .15, .3].map((a) => HOME_O.theta + a); FR.open.tg.copy(lo).add(hi).multiplyScalar(.5);
    for (let it = 0; it < 2; it++) { FR.open.d = Math.max(...thetas.map((th) => fitD(pts, FR.open.tg, th, HOME_O.phi))); FR.open.tg.y = (lo.y + hi.y) / 2 - .0232 * FR.open.d; }
  }

  /* ---------- 状态 ---------- */
  let started = false, exploded = false, lit = new Set(), cur = new Set(), labelsAt = 0, camTw = null, peek = null, raf = 0, now = performance.now(), ptrEv = null, ptrDirty = false;
  const flip = { a: 0, a0: 0, a1: 0, t0: 0 }, labels = {};
  function camTo(fr, instant, live) {   // live：只推拉距离、换目标点，角度留给用户 / 自转；否则连角度一起回到这个状态的标准机位
    sph.setFromVector3(v3.copy(camera.position).sub(ctl.target)); let th1 = fr.home.theta; while (th1 - sph.theta > Math.PI) th1 -= Math.PI * 2; while (sph.theta - th1 > Math.PI) th1 += Math.PI * 2;
    camTw = { t0: instant ? -1e9 : now, dur: 1000, th0: sph.theta, th1, ph0: sph.phi, ph1: fr.home.phi, d0: sph.radius, d1: fr.d, tg0: ctl.target.clone(), tg1: fr.tg.clone(), live }; if (instant) tickCam();
  }
  function tickCam() {
    if (!camTw) return; const w = camTw, k = EASE(clamp01((now - w.t0) / w.dur)); let th = lerp(w.th0, w.th1, k), ph = lerp(w.ph0, w.ph1, k);
    if (w.live) { sph.setFromVector3(v3.copy(camera.position).sub(ctl.target)); th = sph.theta; ph = sph.phi; }
    ctl.target.lerpVectors(w.tg0, w.tg1, k); camera.position.setFromSphericalCoords(lerp(w.d0, w.d1, k), ph, th).add(ctl.target); if (k >= 1) camTw = null;
  }
  function setFlip(a1, instant, delay) { if (flip.a1 === a1 && !instant) return; flip.a0 = flip.a; flip.a1 = a1; flip.t0 = instant ? -1e9 : now + (delay || 0); }
  function applyLight(instant, delay) {   // 当前这步金色发光，亮过的留着（微微带金），没到的压暗到 .35；合着的时候全部还原
    const any = exploded && lit.size > 0, t = instant ? -1e9 : now + (delay || 0);
    for (const id in parts) { const p = parts[id]; p.state = !exploded ? 'base' : cur.has(id) ? 'cur' : lit.has(id) ? 'was' : any ? 'off' : 'base';
      p.mats.forEach((m) => { const b = m.userData.base; let o = b.o, e = b.e, i = b.i;
        if (p.state === 'cur') { e = GOLD; i = m.emissiveMap ? 1.3 : p.glow; } else if (p.state === 'was') { if (!b.i) { e = GOLD; i = .12; } } else if (p.state === 'off') o = Math.min(b.o, p.dim);
        m.userData.tw = { o0: m.opacity, o1: o, e0: m.emissive.clone(), e1: e, i0: m.emissiveIntensity, i1: i, t0: t, dur: 600 }; if (o < 1 || b.t) m.transparent = true; }); }
    for (const id in parts) { const want = exploded && lit.has(id), L = want ? label(id) : labels[id]; if (!L) continue; L.on = want; const c = cur.has(id), s = L.el.style;
      s.borderColor = c ? '#f5c400' : 'rgba(243,239,230,.45)'; s.color = c ? '#ffd84a' : '#e8e3d6'; s.fontWeight = c ? '600' : '400'; s.fontSize = c ? '16px' : '15px'; s.transition = instant ? 'none' : 'opacity .45s'; L.dimmed = !c; L.w = L.el.offsetWidth; L.h = L.el.offsetHeight; }
  }
  function tickMats() { for (const m of allMats) { const w = m.userData.tw; if (!w) continue; const k = EASE(clamp01((now - w.t0) / w.dur)); m.opacity = lerp(w.o0, w.o1, k); m.emissiveIntensity = lerp(w.i0, w.i1, k); m.emissive.lerpColors(w.e0, w.e1, k); if (m.alphaTest) m.alphaTest = Math.max(.02, m.opacity * .5); /* 镂空是对 alpha×opacity 判断的，压暗时阈值跟着降，不然整个壳没了 */ if (k >= 1) { m.userData.tw = null; if (m.opacity > .999 && !m.userData.base.t) m.transparent = false; } } }
  function explode(on, instant) {
    on = !!on; if (on === exploded && !instant) return; const was = exploded; exploded = on; syncBtn(on); const t = instant ? -1e9 : now;
    big.forEach((p) => { p.p0 = p.p; p.p1 = on ? 1 : 0; p.t0 = t + (on ? p.delay : p.rdelay); });
    small.forEach((p) => { p.l0 = p.l; p.l1 = on ? 1 : 0; p.t0 = t + (on ? 700 : 0); });
    if (!on) setFlip(0, instant, 0);
    if (on && !was) labelsAt = instant ? 0 : now + 1000;
    applyLight(instant, on && !was ? 450 : 0); camTo(on ? FR.open : FR.closed, instant, !(on && !was));
  }
  function step(v, instant) {
    v = +v; if (!(v >= 1 && v <= 7)) return; cur = new Set(STEPS[v]); STEPS[v].forEach((id) => lit.add(id));
    const wasClosed = !exploded; if (wasClosed || instant) explode(true, instant); else applyLight(false, 0);
    setFlip(FACE[v] === 1 ? 0 : Math.PI, instant, wasClosed ? 750 : 0);   // 零件在主板另一面就把板翻过来
  }

  /* ---------- 名牌：用 deck.css 的 .board-lbl，按锚点投影定位，挤到一起就往上 / 往旁边让，拉一根细线指回去 ---------- */
  function mkLabel(extra) { const e = document.createElement('div'); e.className = 'board-lbl'; e.style.cssText = 'font-size:16px;opacity:0;transition:opacity .45s;left:-999px;top:-999px;' + (extra || ''); lbl.appendChild(e);
    const line = document.createElementNS(NS, 'line'); line.setAttribute('stroke', '#f5c400'); line.setAttribute('stroke-opacity', '.6'); line.setAttribute('stroke-width', '1'); svg.appendChild(line); return { el: e, line, w: 0, h: 0, x: NaN, y: NaN, on: false, pulse: 0, dimmed: false }; }
  function label(id) { let L = labels[id]; if (L) return L; L = labels[id] = mkLabel(); L.el.textContent = parts[id].name; L.w = L.el.offsetWidth; L.h = L.el.offsetHeight; return L; }
  const peekL = mkLabel('color:#ffd84a;font-weight:600');
  const hide = (L) => { L.el.style.opacity = 0; L.line.style.opacity = 0; L.x = L.y = NaN; };
  function anchorUp(p) { return p.id === 'board' ? lerp(.06, .55, p.p) : p.id === 'bat' ? lerp(.08, .4, p.p) : p.aR; }   // 名牌锚点 = 零件中心往正上方抬到零件顶；主板 / 电池立起来后更高
  function placeLabels() {   // 大零件：名牌在零件正上方，挤了就让；主板上的小零件：名牌分两列排在主板左右两侧，横线指到零件
    const w = W(), h = H(), items = [], cols = { l: [], r: [] }, placed = [], rowH = 27, colW = 60, pad = 3;
    const bp = parts.board; let bl = 1e9, br = -1e9; bp.obj.getWorldPosition(v3); const bc = v3.clone();
    for (let i = 0; i < 8; i++) { v3.set(bc.x + bp.ext[0] * (i & 1 ? 1 : -1), bc.y + bp.ext[1] * (i & 2 ? 1 : -1), bc.z + bp.ext[2] * (i & 4 ? 1 : -1)).project(camera); const px = (v3.x + 1) / 2 * w; bl = Math.min(bl, px); br = Math.max(br, px); }
    const bcx = (bl + br) / 2;
    const put = (L, p, isCur) => { if (p.aLocal) { v3.copy(p.aLocal); p.obj.localToWorld(v3); } else { p.obj.getWorldPosition(v3); v3.y += anchorUp(p); } v3.project(camera); if (v3.z > 1) return hide(L);
      const it = { L, ax: (v3.x + 1) / 2 * w, ay: (1 - v3.y) / 2 * h, isCur }; if (p.aLocal && L !== peekL) cols[it.ax < bcx ? 'l' : 'r'].push(it); else items.push(it); };
    for (const id in labels) { const L = labels[id]; if (L.on && now >= labelsAt) put(L, parts[id], cur.has(id)); else hide(L); }
    if (peek && now < peek.until) put(peekL, parts[peek.id], true); else { if (peek) peek = null; hide(peekL); }
    while (cols.l.length - cols.r.length > 1) { cols.l.sort((a, b) => a.ax - b.ax); cols.r.push(cols.l.pop()); } while (cols.r.length - cols.l.length > 1) { cols.r.sort((a, b) => a.ax - b.ax); cols.l.push(cols.r.shift()); }   // 两边数量差不多
    const settle = (L, x, bottom) => { if (isNaN(L.x)) { L.x = x; L.y = bottom; } else { L.x += (x - L.x) * .35; L.y += (bottom - L.y) * .35; } L.el.style.left = `${L.x}px`; L.el.style.top = `${L.y}px`; L.el.style.opacity = L.dimmed ? .82 : 1; L.el.style.scale = now < L.pulse ? '1.12' : '1'; };
    const lead = (L, x1, y1, ax, ay) => { L.line.setAttribute('x1', x1); L.line.setAttribute('y1', y1); L.line.setAttribute('x2', ax); L.line.setAttribute('y2', ay); L.line.style.opacity = Math.hypot(x1 - ax, y1 - ay) > 14 ? (L.dimmed ? .6 : 1) : 0; };
    for (const side of ['l', 'r']) { const list = cols[side]; if (!list.length) continue; list.sort((a, b) => a.ay - b.ay); const n = list.length, mid = list.reduce((t, it) => t + it.ay, 0) / n;
      let y0 = mid - (n - 1) / 2 * rowH; y0 = Math.max(6 + rowH / 2, Math.min(h - 56 - (n - .5) * rowH, y0));
      list.forEach((it, i) => { const L = it.L, cy = y0 + i * rowH; let x = side === 'l' ? bl - 16 - L.w / 2 : br + 16 + L.w / 2; x = Math.min(w - L.w / 2 - 4, Math.max(L.w / 2 + 4, x));
        settle(L, x, cy + L.h / 2); placed.push([x - L.w / 2 - pad, cy - L.h / 2 - pad, x + L.w / 2 + pad, cy + L.h / 2 + pad]); lead(L, side === 'l' ? L.x + L.w / 2 : L.x - L.w / 2, L.y - L.h / 2, it.ax, it.ay); }); }
    items.sort((a, b) => (b.isCur - a.isCur) || (a.ax - b.ax));   // 当前这步的先占位
    for (const it of items) { const L = it.L; let pos = null;
      for (const [cx, cy] of CANDS) { const x = Math.min(w - L.w / 2 - 4, Math.max(L.w / 2 + 4, it.ax + cx * colW)), bottom = it.ay - 10 - cy * rowH, top = bottom - L.h; if (top < 4) continue;
        const r = [x - L.w / 2 - pad, top - pad, x + L.w / 2 + pad, bottom + pad]; if (!placed.some((q) => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1])) { pos = { x, bottom, r }; break; } }
      if (!pos) { const x = Math.min(w - L.w / 2 - 4, Math.max(L.w / 2 + 4, it.ax)), bottom = Math.max(L.h + 4, it.ay - 10); pos = { x, bottom, r: [x - L.w / 2, bottom - L.h, x + L.w / 2, bottom] }; }
      placed.push(pos.r); settle(L, pos.x, pos.bottom); lead(L, L.x, L.y + 8, it.ax, it.ay); }
  }

  /* ---------- 鼠标：点零件看名字，悬停变手型 ---------- */
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(); let down = null;
  function hit(ev) { const r = canvas.getBoundingClientRect(); if (!r.width || !r.height) return null; ptr.set((ev.clientX - r.left) / r.width * 2 - 1, -(ev.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ptr, camera); const hs = ray.intersectObjects(pick, false); return hs.length ? parts[hs[0].object.userData.pid] : null; }
  const onDown = (e) => { down = [e.clientX, e.clientY]; }, onMove = (e) => { ptrEv = e; ptrDirty = true; };
  const onUp = (e) => { if (!down) return; const d = Math.hypot(e.clientX - down[0], e.clientY - down[1]); down = null; if (d > 6) return; const p = hit(e); if (!p) return;
    const L = labels[p.id]; if (L && L.on && now >= labelsAt && exploded) L.pulse = now + 420; else { peek = { id: p.id, until: now + 2600 }; peekL.el.textContent = p.name; peekL.w = peekL.el.offsetWidth; peekL.h = peekL.el.offsetHeight; peekL.x = NaN; } };
  canvas.addEventListener('pointerdown', onDown); canvas.addEventListener('pointerup', onUp); canvas.addEventListener('pointermove', onMove);

  /* ---------- 每帧 ---------- */
  function resize() { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); const asp = w / h; const changed = Math.abs(asp - camera.aspect) > 1e-3; camera.aspect = asp; camera.updateProjectionMatrix(); if (changed) { computeFrames(); if (started) camTo(exploded ? FR.open : FR.closed, false, true); } }
  function loop(t) {
    raf = requestAnimationFrame(loop); now = t || performance.now();
    big.forEach((p) => { p.p = p.p0 + (p.p1 - p.p0) * EASE(clamp01((now - p.t0) / DUR)); p.obj.position.lerpVectors(p.home, p.away, p.p); });
    small.forEach((p) => { p.l = p.l0 + (p.l1 - p.l0) * EASE(clamp01((now - p.t0) / LIFT)); p.obj.position.copy(p.base).addScaledVector(p.lift, p.l); });
    flip.a = flip.a0 + (flip.a1 - flip.a0) * EASE(clamp01((now - flip.t0) / DUR));
    boardG.quaternion.multiplyQuaternions(qA.setFromAxisAngle(YAX, flip.a), qB.setFromAxisAngle(ZAX, -parts.board.p * Math.PI / 2));   // 边飞边立起来（Type-C 那头朝上，和「里面」那张图一个方向），再按需要翻面
    parts.bat.obj.quaternion.setFromAxisAngle(ZAX, -parts.bat.p * Math.PI / 2);
    root.position.y = Math.sin(now / 900) * .025;   // 呼吸
    const ex = parts.shell.p; halo.scale.set(lerp(3.2, 6.6, ex), lerp(2.2, 3.0, ex), 1); halo.position.x = lerp(0, -.25, ex);
    tickMats(); tickCam();
    if (ctl.autoRotate) { if (exploded) { const th = ctl.getAzimuthalAngle(); if (th > HOME_O.theta + .3) ctl.autoRotateSpeed = 1.0; else if (th < HOME_O.theta - .3) ctl.autoRotateSpeed = -1.0; } else ctl.autoRotateSpeed = 1.0; }   // 拆开后只在标准机位附近来回摆，别转到侧面把零件叠成一列
    ctl.update(); renderer.render(scene, camera); placeLabels();
    if (ptrDirty) { ptrDirty = false; canvas.style.cursor = hit(ptrEv) ? 'pointer' : 'grab'; }
  }
  resize(); computeFrames();
  camera.position.setFromSphericalCoords(FR.closed.d, HOME_C.phi, HOME_C.theta).add(FR.closed.tg); ctl.target.copy(FR.closed.tg); ctl.update();
  started = true; loop(); const ro = new ResizeObserver(resize); ro.observe(el);

  const handle = {
    step, explode: (on) => explode(on, false), spin(on) { ctl.autoRotate = !!on; }, resize,
    reset() { explode(false, false); camTo(FR.closed, false, false); },
    destroy() { alive = false; cancelAnimationFrame(raf); ro.disconnect(); canvas.removeEventListener('pointerdown', onDown); canvas.removeEventListener('pointerup', onUp); canvas.removeEventListener('pointermove', onMove); ctl.dispose();
      scene.traverse((o) => { if (o.isMesh) o.geometry.dispose(); }); allMats.forEach((m) => m.dispose()); halo.material.dispose(); texs.forEach((t) => t.dispose()); env.dispose(); renderer.dispose(); renderer.forceContextLoss(); canvas.remove(); lbl.remove(); },
    dbg() { sph.setFromVector3(v3.copy(camera.position).sub(ctl.target)); const pts = []; big.forEach((p) => { const c = p.obj.position, e = p.ext; for (let i = 0; i < 8; i++) { const q = V(c.x + (i & 1 ? e[0] : -e[0]), c.y + (i & 2 ? e[1] : -e[1]), c.z + (i & 4 ? e[2] : -e[2])); root.localToWorld(q); q.project(camera); pts.push(q); } }); const xs = pts.map((q) => q.x), ys = pts.map((q) => q.y);
      return { theta: sph.theta, phi: sph.phi, r: sph.radius, home: HOME_O, tg: ctl.target.toArray(), open: { d: FR.open.d, tg: FR.open.tg.toArray() }, ndc: { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }, size: [W(), H()], aspect: camera.aspect, exploded, pBoard: parts.board.p, posPanel: parts.panel.obj.position.toArray() }; },
    stats() { const by = {}; let geo = 0; scene.traverse((o) => { if (!o.isMesh) return; const n = (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; geo += n; const k = o.userData.pid || 'other'; by[k] = (by[k] || 0) + n; }); return { rendered: renderer.info.render.triangles, calls: renderer.info.render.calls, geo, by }; },
  };
  window.__mojiLast = handle; return handle;
}
