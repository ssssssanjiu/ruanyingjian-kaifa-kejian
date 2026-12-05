/* 惩罚老虎机。一轮 = 四个组轮流各拉一次；开轮时就用安全随机源定好「第几拉中」（各 1/4）和「中的是哪样惩罚」。
   中的那一拉三个轮子停成三连、灯全闪，再点「揭秘惩罚」翻卡；其余三拉都安全（可以两个一样「差一点」，绝不三连）。
   three.js 画机器，esbuild 打包成 SlotBundle，deck.js 调 SlotBundle.open({ punishments, autoPull, groups, round })。 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const CSS = `
.sl-ov{position:fixed;left:0;top:0;width:100vw;height:100vh;transform-origin:0 0;z-index:950;background:radial-gradient(ellipse at 42% 40%,#1b1610 0%,#050505 68%);color:#f3efe6;font-family:"PingFang SC","Hiragino Sans GB","Noto Sans SC",sans-serif;display:grid;grid-template-columns:minmax(0,1fr) 400px;animation:sl-in .3s ease-out}
@keyframes sl-in{from{opacity:0}to{opacity:1}}
.sl-stage{position:relative;min-width:0;cursor:pointer}.sl-stage canvas{display:block;width:100%;height:100%}
.sl-flash{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 57% 45%,rgba(255,216,74,.5),rgba(255,216,74,0) 60%);opacity:0}
.sl-flash.go{animation:sl-flash 1.6s ease-out}
@keyframes sl-flash{0%{opacity:0}12%{opacity:1}100%{opacity:0}}
.sl-head{position:absolute;left:48px;top:36px;width:262px;pointer-events:none}
.sl-head h2{margin:0;font-size:44px;font-weight:800;color:#f5c400;letter-spacing:.02em;line-height:1.1}
.sl-head p{margin:14px 0 0;font-size:20px;line-height:1.5;color:#bdb7aa}
.sl-side{padding:36px 36px 30px 0;display:flex;flex-direction:column;gap:12px;overflow:hidden;min-width:0}
.sl-top{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-right:92px}
.sl-top h3{margin:0;font-size:18px;letter-spacing:.14em;color:#7d786e;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sl-top span{font-size:18px;color:#7d786e;white-space:nowrap}
.sl-gl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}
.sl-g{display:grid;grid-template-columns:28px minmax(0,1fr) 74px;align-items:center;gap:10px;padding:7px 12px 7px 10px;border:1px solid #2a2722;border-radius:10px;background:#15130f;transition:border-color .3s,background .3s}
.sl-g b{font-family:Anton,"Inter Tight",sans-serif;font-weight:400;font-size:22px;color:#7d786e;text-align:center;line-height:1}
.sl-g input{min-width:0;width:100%;font:inherit;font-size:20px;font-weight:600;color:#f3efe6;background:none;border:0;border-bottom:1px solid transparent;border-radius:0;padding:3px 0;outline:0}
.sl-g input:hover{border-bottom-color:#3a362f}.sl-g input:focus{border-bottom-color:#f5c400}
.sl-g em{font-style:normal;font-size:18px;text-align:center;padding:4px 0;border-radius:999px;color:#7d786e;border:1px solid #2a2722;transition:all .3s}
.sl-g.cur{border-color:#f5c400;background:rgba(245,196,0,.08)}.sl-g.cur b{color:#f5c400}
.sl-g.safe em{color:#7cd992;border-color:rgba(124,217,146,.45)}
.sl-g.hit{border-color:#ff6a3d}.sl-g.hit em{color:#0d0c0a;background:#ff6a3d;border-color:#ff6a3d;font-weight:700}
.sl-stat{font-size:18px;line-height:1.4;color:#bdb7aa;min-height:25px}
.sl-stat b{color:#f5c400;font-weight:700}.sl-stat i{font-style:normal;color:#ff6a3d;font-weight:700}
.sl-pull,.sl-reveal{font:inherit;font-size:26px;font-weight:800;padding:18px;border:0;border-radius:14px;cursor:pointer;letter-spacing:.08em;transition:transform .15s,background .15s,opacity .2s;width:100%}
.sl-pull{background:#f5c400;color:#000}.sl-pull:hover{transform:translateY(-2px);background:#ffd84a}
.sl-pull:disabled{opacity:.45;transform:none;cursor:default}
.sl-pull.again{background:#1d1a15;color:#f5c400;border:2px solid #f5c400;padding:16px}
.sl-reveal{display:none;background:#ff6a3d;color:#fff;animation:sl-pulse 1.2s ease-in-out infinite}
.sl-reveal.on{display:block}.sl-reveal:hover{transform:translateY(-2px)}
@keyframes sl-pulse{0%,100%{box-shadow:0 0 0 0 rgba(255,106,61,.55)}50%{box-shadow:0 0 0 12px rgba(255,106,61,0)}}
.sl-card{perspective:900px;height:148px;flex:none}
.sl-card-in{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .9s cubic-bezier(.16,1,.3,1)}
.sl-card.flip .sl-card-in{transform:rotateY(180deg)}
.sl-face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:14px 18px;text-align:center}
.sl-front{background:#15130f;border:1px dashed #3a362f;color:#7d786e;font-size:18px;line-height:1.3}
.sl-front i{font-style:normal;font-family:Anton,"Inter Tight",sans-serif;font-size:56px;line-height:1;color:#3a362f;transition:color .3s}
.sl-card.armed .sl-front{border:2px solid #f5c400;color:#f3efe6;box-shadow:0 0 0 4px rgba(245,196,0,.16)}.sl-card.armed .sl-front i{color:#f5c400}
.sl-back{transform:rotateY(180deg);background:linear-gradient(180deg,#2b1a11,#15130f);border:2px solid #ff6a3d;color:#f3efe6}
.sl-back small{font-size:18px;color:#bdb7aa}
.sl-back b{font-size:30px;line-height:1.25;color:#ff6a3d}
.sl-puns{margin:0;padding:0 0 0 24px;font-size:18px;line-height:1.65;color:#bdb7aa}
.sl-puns li::marker{color:#7d786e}.sl-puns li.on{color:#ff6a3d;font-weight:700}.sl-puns li.off{opacity:.45}
.sl-hh{display:flex;justify-content:space-between;align-items:baseline;margin:4px 0 -6px}
.sl-hh h4{margin:0;font-size:18px;letter-spacing:.12em;color:#7d786e;font-weight:600}
.sl-hh label{font-size:18px;color:#8c877d;cursor:pointer;white-space:nowrap}
.sl-hist{font-size:18px;color:#8c877d;line-height:1.6;flex:1 1 60px;min-height:48px;overflow:auto}
.sl-hist b{color:#bdb7aa;font-weight:600}.sl-hist i{font-style:normal;color:#ff6a3d}
.sl-x{position:absolute;right:24px;top:20px;font:inherit;font-size:18px;color:#bdb7aa;background:none;border:1px solid #3a362f;border-radius:999px;padding:8px 16px;cursor:pointer}
.sl-foot{font-size:18px;line-height:1.4;color:#7d786e;flex:none;white-space:nowrap}`;

const PUN_DEFAULT = ['表情包模仿', '含水唱葫芦娃', '对自己的助教说土味情话'];
const GROUP_DEFAULT = ['一组', '二组', '三组', '四组'];
const SYMS = ['seven', 'cherry', 'star', 'bell', 'bar', 'lemon'];   // 六种图案，每个轮子各两格
const TILES = 12, SEG = (Math.PI * 2) / TILES, TAU = Math.PI * 2;
const R = 1.55, REEL_W = 1.4;                  // 滚轮半径大一点：窗口里正中一格就是一个大图案，上下各露半个
const WIN = { w: 4.6, h: 1.56, y: .5 };        // 窗口：宽、高、中心高度
const W = 6.8, H = 5.1, D = 2.0;               // 机身：宽、高、厚（横着的圆角方块，像参考图）
const BEV = .1, FACE = D / 2 + BEV;            // 机身正面（含倒角）的 z
const SIGN = { w: 3.4, h: .6, y: 2.05 };       // 顶上的灯牌
const REEL_Z = FACE - .16 - R;                 // 滚轮轴心，让轮面离玻璃一点点
const CAM = { x: -.75, y: 1.0, z: 16.4 };      // 相机往左挪：机身在舞台偏右，左上角留给标题
let S = null, AC = null;
const rnd = (n) => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const easeOutQuart = (x) => 1 - Math.pow(1 - x, 4);

/* ---------- 图案（canvas 画的扁平立体风：先画一截深色「侧面」，再画正面，最后一点高光） ---------- */
const poly = (pts) => (x) => { x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.closePath(); };
const circ = (cx, cy, r) => (x) => { x.beginPath(); x.arc(cx, cy, r, 0, TAU); };
const ell = (cx, cy, rx, ry, rot) => (x) => { x.beginPath(); x.ellipse(cx, cy, rx, ry, rot || 0, 0, TAU); };
const rrect = (cx, cy, w, h, r) => (x) => { const l = cx - w / 2, t = cy - h / 2; x.beginPath(); x.moveTo(l + r, t); x.arcTo(l + w, t, l + w, t + h, r); x.arcTo(l + w, t + h, l, t + h, r); x.arcTo(l, t + h, l, t, r); x.arcTo(l, t, l + w, t, r); x.closePath(); };
const starPath = (cx, cy, ro, ri) => (x) => { x.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? ri : ro, a = -Math.PI / 2 + (i * Math.PI) / 5; const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r; i ? x.lineTo(px, py) : x.moveTo(px, py); } x.closePath(); };
function extrude(x, path, top, side, dy, lw) {
  x.lineJoin = 'round'; x.lineCap = 'round'; x.lineWidth = lw || 1;
  for (let d = dy; d > 0; d -= 2) { x.save(); x.translate(0, d); path(x); x.fillStyle = x.strokeStyle = side; x.fill(); if (lw) x.stroke(); x.restore(); }
  path(x); x.lineWidth = (lw || 1) + 5; x.strokeStyle = side; x.stroke();          // 边上一圈深色描边
  x.lineWidth = lw || 1; x.fillStyle = x.strokeStyle = top; x.fill(); x.stroke();
}
const shine = (x, cx, cy, rx, ry, rot, a) => { x.save(); x.globalAlpha = a; x.fillStyle = '#fff'; ell(cx, cy, rx, ry, rot)(x); x.fill(); x.restore(); };
const DRAW = {
  seven(x) {                                   // 橙红的 7
    extrude(x, poly([[-74, -92], [72, -92], [72, -54], [-2, 92], [-48, 92], [22, -54], [-74, -54]]), '#f4601c', '#b23a0c', 14, 12);
    x.strokeStyle = 'rgba(255,255,255,.3)'; x.lineWidth = 5; x.lineCap = 'round'; x.beginPath(); x.moveTo(-62, -82); x.lineTo(58, -82); x.stroke();
  },
  cherry(x) {                                  // 红樱桃配绿叶
    x.strokeStyle = '#3f8f2e'; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); x.moveTo(14, -86); x.quadraticCurveTo(-30, -60, -42, 22); x.moveTo(14, -86); x.quadraticCurveTo(40, -50, 44, 14); x.stroke();
    extrude(x, ell(44, -72, 36, 15, -.45), '#5fbf3f', '#3a8a28', 6, 2);
    x.strokeStyle = '#3a8a28'; x.lineWidth = 3; x.beginPath(); x.moveTo(16, -58); x.lineTo(74, -86); x.stroke();
    extrude(x, circ(-42, 46, 42), '#e8322c', '#8e140f', 12, 2); extrude(x, circ(44, 38, 42), '#e8322c', '#8e140f', 12, 2);
    shine(x, -56, 30, 13, 8, -.6, .55); shine(x, 30, 22, 13, 8, -.6, .55);
  },
  star(x) {                                    // 金黄星星
    extrude(x, starPath(0, 6, 96, 42), '#ffbe12', '#b7720a', 14, 10);
    shine(x, -26, -30, 16, 9, -.7, .5);
  },
  bell(x) {                                    // 铃铛
    const body = (c) => { c.beginPath(); c.moveTo(-72, 54); c.bezierCurveTo(-34, 44, -50, -4, -50, -22); c.bezierCurveTo(-50, -74, 50, -74, 50, -22); c.bezierCurveTo(50, -4, 34, 44, 72, 54); c.closePath(); };
    extrude(x, circ(0, 86, 15), '#f4601c', '#b23a0c', 6, 2);
    extrude(x, body, '#f6a21b', '#a95f06', 12, 8);
    extrude(x, rrect(0, 60, 158, 22, 11), '#f6a21b', '#a95f06', 10, 2);
    extrude(x, circ(0, -78, 13), '#f6a21b', '#a95f06', 6, 2);
    x.strokeStyle = 'rgba(0,0,0,.18)'; x.lineWidth = 6; x.beginPath(); x.moveTo(-48, 30); x.quadraticCurveTo(0, 42, 48, 30); x.stroke();
    shine(x, -20, -40, 10, 22, .2, .45);
  },
  bar(x) {                                     // BAR 牌
    extrude(x, rrect(0, 0, 184, 90, 22), '#2b2620', '#0e0c09', 12, 2);
    x.strokeStyle = '#f5c400'; x.lineWidth = 6; rrect(0, 0, 160, 66, 14)(x); x.stroke();
    x.fillStyle = '#f3efe6'; x.font = '900 54px "Inter Tight","Arial Black","Helvetica Neue",Arial,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('BAR', 0, 2);
  },
  lemon(x) {                                   // 柠檬
    extrude(x, ell(0, 10, 82, 56, -.35), '#ffdc2e', '#a3760a', 12, 8);
    extrude(x, circ(76, -16, 13), '#ffdc2e', '#a3760a', 8, 2); extrude(x, circ(-76, 36, 13), '#ffdc2e', '#a3760a', 8, 2);
    extrude(x, ell(-58, -40, 32, 13, -.9), '#5fbf3f', '#3a8a28', 6, 2);
    shine(x, -30, -16, 26, 13, -.35, .5);
  },
};

/* ---------- 贴图 ---------- */
function tex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function reelOrder() {                         // 12 格：六种各两格，打乱，相邻不同；三个轮子共用
  for (let tries = 0; tries < 300; tries++) {
    const a = []; for (let s = 0; s < 6; s++) a.push(s, s);
    for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    if (a.every((v, i) => v !== a[(i + 1) % a.length])) return a;
  }
  return [0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5];
}
function reelTexture(order) {                  // 每格 240（沿圆周）× 400（沿轴），转 90° 后在观众眼里是 400 宽 × 240 高、像素方正
  const TW = 240, TH = 400;
  return tex(TW * TILES, TH, (x) => {
    for (let i = 0; i < TILES; i++) {
      x.save(); x.translate(i * TW + TW / 2, TH / 2); x.rotate(Math.PI / 2);
      const g = x.createLinearGradient(0, -120, 0, 120); g.addColorStop(0, '#d6c9ab'); g.addColorStop(.5, '#f3eadb'); g.addColorStop(1, '#d6c9ab');
      x.fillStyle = g; x.fillRect(-200, -120, 400, 240);
      x.fillStyle = '#bcab89'; x.fillRect(-200, -120, 400, 3); x.fillRect(-200, 117, 400, 3);
      x.save(); x.scale(.96, .96); DRAW[SYMS[order[i]]](x); x.restore();
      x.restore();
    }
  });
}
function signTexture(msg, color) {
  return tex(1360, 240, (x, w, h) => {
    x.fillStyle = '#0f0c08'; x.fillRect(0, 0, w, h);
    const n = msg.replace(/\s/g, '').length, size = n <= 3 ? 150 : n <= 6 ? 118 : n <= 9 ? 100 : 84;
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `800 ${size}px "PingFang SC","Hiragino Sans GB","Noto Sans SC",sans-serif`;
    x.shadowColor = color; x.shadowBlur = 36; x.fillStyle = color; x.fillText(msg, w / 2, h / 2 + 6);
    x.shadowBlur = 0; x.fillText(msg, w / 2, h / 2 + 6);
  });
}
function glowTexture() { return tex(256, 256, (x, w, h) => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,200,60,.30)'); g.addColorStop(.5, 'rgba(255,200,60,.06)'); g.addColorStop(1, 'rgba(255,200,60,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }); }
function haloTexture() { return tex(128, 128, (x, w, h) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,228,140,.9)'); g.addColorStop(.3, 'rgba(255,205,80,.3)'); g.addColorStop(1, 'rgba(255,205,80,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }); }
function shadeTexture() { return tex(16, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(0,0,0,.8)'); g.addColorStop(.24, 'rgba(0,0,0,0)'); g.addColorStop(.76, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.8)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }); }

/* ---------- 几何 ---------- */
function rr(p, w, h, r, cx, cy) {              // 圆角矩形（r = h/2 就是胶囊），画到 Shape 或 Path 上
  r = Math.min(r, w / 2 - .001, h / 2 - .001); const x = cx - w / 2, y = cy - h / 2;
  p.moveTo(x + r, y); p.lineTo(x + w - r, y); p.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  p.lineTo(x + w, y + h - r); p.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  p.lineTo(x + r, y + h); p.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  p.lineTo(x, y + r); p.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return p;
}
function ring(ow, oh, ocy, iw, ih, icy, r, ri, depth, bevel) {   // 挖了洞的板，沿 z 从 0 挤到 depth
  const s = rr(new THREE.Shape(), ow, oh, r, 0, ocy); s.holes.push(rr(new THREE.Path(), iw, ih, ri, 0, icy));
  return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 12 });
}
function capsulePlane(w, h) {                  // 胶囊形的面片，uv 归一到 0..1 好贴图
  const g = new THREE.ShapeGeometry(rr(new THREE.Shape(), w, h, h / 2, 0, 0), 16); const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / w + .5, uv.getY(i) / h + .5);
  return g;
}
function build(order) {
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xfff1cc, 0x120e08, .9));
  const key = new THREE.DirectionalLight(0xffffff, 2.0); key.position.set(4, 8, 7); scene.add(key);
  const warm = new THREE.PointLight(0xffc040, 40, 40, 2); warm.position.set(-5, 2, 6); scene.add(warm);
  const rim = new THREE.DirectionalLight(0x8fb4ff, 1.2); rim.position.set(-3, 4, -6); scene.add(rim);
  const M = {
    body: new THREE.MeshPhysicalMaterial({ color: 0xf0a30c, roughness: .42, metalness: .1, clearcoat: .7, clearcoatRoughness: .22 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x14110c, roughness: .55, metalness: .3 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xd9dbde, roughness: .16, metalness: 1 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: .07, roughness: .04, metalness: 0, depthWrite: false }),
    orange: new THREE.MeshPhysicalMaterial({ color: 0xf0581c, roughness: .28, metalness: .05, clearcoat: 1, clearcoatRoughness: .1 }),
    line: new THREE.MeshBasicMaterial({ color: 0xff6a3d, transparent: true, opacity: .4, toneMapped: false }),
    mark: new THREE.MeshBasicMaterial({ color: 0xff6a3d, toneMapped: false }),
    trim: new THREE.MeshStandardMaterial({ color: 0x6b4a08, roughness: .6, metalness: .2 }),
  };
  const root = new THREE.Group(); scene.add(root);
  const add = (geo, mat, x, y, z, parent) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); (parent || root).add(m); return m; };
  // 机身：一块横着的圆角板，中间挖窗；窗后黑背板；滚轮之间的隔板
  add(ring(W, H, 0, WIN.w, WIN.h, WIN.y, .6, .14, D, BEV), M.body, 0, 0, -D / 2);
  add(new THREE.BoxGeometry(WIN.w, WIN.h + .2, .05), M.dark, 0, WIN.y, -D / 2 + .03);
  [-.75, .75].forEach((x) => add(new THREE.BoxGeometry(.06, WIN.h + .1, 1.7), M.dark, x, WIN.y, .2));
  // 铬边窗框、玻璃、窗内上下的暗影、中线和两侧的小箭头
  add(ring(WIN.w + .36, WIN.h + .36, WIN.y, WIN.w, WIN.h, WIN.y, .24, .1, .12, .05), M.chrome, 0, 0, FACE + .02);
  const shade = add(new THREE.PlaneGeometry(WIN.w, WIN.h), new THREE.MeshBasicMaterial({ map: shadeTexture(), transparent: true, depthWrite: false }), 0, WIN.y, FACE - .05); shade.renderOrder = 1;
  const pl = add(new THREE.PlaneGeometry(WIN.w, .02), M.line, 0, WIN.y, FACE - .04); pl.renderOrder = 2;
  const glass = add(new THREE.PlaneGeometry(WIN.w, WIN.h), M.glass, 0, WIN.y, FACE - .02); glass.renderOrder = 3;
  [-1, 1].forEach((s) => { const t = add(new THREE.ConeGeometry(.09, .2, 3), M.mark, s * (WIN.w / 2 + .12), WIN.y, FACE + .16); t.rotation.z = -s * Math.PI / 2; });
  // 三个滚轮（开场停在 7 / 樱桃 / 星星）
  const reelTex = reelTexture(order), reels = [];
  for (let i = 0; i < 3; i++) {
    const g = new THREE.CylinderGeometry(R, R, REEL_W, 96, 1, true); g.rotateZ(Math.PI / 2);
    const m = add(g, new THREE.MeshBasicMaterial({ map: reelTex, toneMapped: false }), -1.5 + i * 1.5, WIN.y, REEL_Z);   // 不吃灯光和色调映射：图案就是画的颜色，后排也看得清
    m.rotation.x = SEG * (order.indexOf(i) + .5); reels.push(m);
    const cg = new THREE.CylinderGeometry(R * .99, R * .99, REEL_W, 96, 1, false); cg.rotateZ(Math.PI / 2); add(cg, M.dark, m.position.x, WIN.y, REEL_Z);
  }
  // 窗口四周一圈灯泡（带黑色灯座）
  const pos = [];
  for (let i = 0; i < 13; i++) { const x = -2.4 + i * .4; pos.push([x, WIN.y + WIN.h / 2 + .34], [x, WIN.y - WIN.h / 2 - .36]); }
  for (let j = 0; j < 3; j++) { const y = WIN.y + .05 + j * .45; pos.push([-2.68, y], [2.68, y]); }
  const bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(.07, 16, 12), new THREE.MeshBasicMaterial({ toneMapped: false }), pos.length);
  const sockets = new THREE.InstancedMesh(new THREE.TorusGeometry(.085, .022, 8, 24), M.chrome, pos.length);
  const mt = new THREE.Matrix4(), col = new THREE.Color(0x3a2a08);
  pos.forEach((p, i) => { bulbs.setMatrixAt(i, mt.makeTranslation(p[0], p[1], FACE + .03)); bulbs.setColorAt(i, col); sockets.setMatrixAt(i, mt.makeTranslation(p[0], p[1], FACE + .01)); });
  const halo = new THREE.InstancedMesh(new THREE.PlaneGeometry(.44, .44), new THREE.MeshBasicMaterial({ map: haloTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }), pos.length);
  pos.forEach((p, i) => halo.setMatrixAt(i, mt.makeScale(0, 0, 1).setPosition(p[0], p[1], FACE + .2)));   // 亮着的灯泡外面一圈暖光，每帧按亮灭缩放
  root.add(bulbs, sockets, halo);
  // 顶上的灯牌：胶囊形黑底发光字，铬边
  const sign = add(capsulePlane(SIGN.w, SIGN.h), new THREE.MeshBasicMaterial({ map: signTexture('惩　罚', '#ffd84a'), toneMapped: false }), 0, SIGN.y, FACE + .014);
  add(ring(SIGN.w + .22, SIGN.h + .22, SIGN.y, SIGN.w, SIGN.h, SIGN.y, .41, .3, .07, .025), M.chrome, 0, 0, FACE);
  // 下半：一道缝、中间出币口（铬边、里面黑）、两边喇叭格栅、底下两只脚
  add(new THREE.BoxGeometry(W - 1.1, .03, .03), M.trim, 0, -1.0, FACE);
  add(ring(2.8, .56, -1.74, 2.5, .3, -1.74, .28, .15, .08, .03), M.chrome, 0, 0, FACE);
  add(new THREE.BoxGeometry(2.5, .3, .4), M.dark, 0, -1.74, FACE - .16);
  [-1, 1].forEach((s) => { for (let j = 0; j < 6; j++) add(new THREE.BoxGeometry(.56, .05, .05), M.dark, s * 2.5, -1.74 + (j - 2.5) * .1, FACE); });
  [-2.35, 2.35].forEach((x) => add(new THREE.CylinderGeometry(.22, .26, .3, 24), M.chrome, x, -H / 2 - .14, .25));
  // 拉杆：黑色座、铬轴、铬杆、橙红球
  add(new RoundedBoxGeometry(.6, .8, .8, 3, .12), M.dark, W / 2 + .22, .3, .3);
  const lever = new THREE.Group(); lever.position.set(W / 2 + .56, .3, .3); root.add(lever);   // 往外、往前一点，杆子不被机身右边缘挡住
  add(new THREE.CylinderGeometry(.2, .2, .5, 24), M.chrome, 0, 0, 0, lever).rotation.z = Math.PI / 2;
  add(new THREE.CylinderGeometry(.06, .06, 1.9, 20), M.chrome, 0, .95, 0, lever);
  add(new THREE.SphereGeometry(.32, 32, 24), M.orange, 0, 1.95, 0, lever);
  // 地上的一圈光
  const glow = add(new THREE.PlaneGeometry(14, 14), new THREE.MeshBasicMaterial({ map: glowTexture(), transparent: true, depthWrite: false, toneMapped: false }), 0, -H / 2 - .32, .6, scene); glow.rotation.x = -Math.PI / 2;
  return { scene, root, reels, lever, bulbs, halo, bulbPos: pos, nb: pos.length, sign, reelTex };
}

/* ---------- 声音 ---------- */
function ac() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); return AC; } catch (e) { return null; } }
function tone(f, t, when, type, vol) { if (!S || !S.sound || !S.gest) return; const a = ac(); if (!a) return; const o = a.createOscillator(), g = a.createGain(); o.type = type || 'sine'; o.frequency.value = f; const t0 = a.currentTime + (when || 0); g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(vol || .2, t0 + .01); g.gain.exponentialRampToValueAtTime(.0001, t0 + t); o.connect(g).connect(a.destination); o.start(t0); o.stop(t0 + t + .05); }
const tick = () => tone(1500, .035, 0, 'square', .04);
const clack = () => tone(170, .07, 0, 'square', .07);
const safeTone = () => { tone(523, .18, 0, 'sine', .12); tone(392, .3, .16, 'sine', .1); };
const jackpot = () => { [880, 1109, 1319, 1760].forEach((f, i) => { tone(f, .35, i * .13, 'sine', .16); tone(f, .5, .7 + i * .13, 'triangle', .12); }); };
const rise = () => { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, .22, i * .09, 'triangle', .14)); tone(1568, .9, .5, 'sine', .14); };

export function open(opts) {
  opts = opts || {}; if (S) close();
  if (!document.getElementById('slCss')) { const st = document.createElement('style'); st.id = 'slCss'; st.textContent = CSS; document.head.appendChild(st); }
  // 组名：传了就用并记住；没传读上次记住的；再没有用默认
  let groups = null;
  if (Array.isArray(opts.groups) && opts.groups.length === 4) { groups = opts.groups.map((g, i) => String(g == null ? '' : g).trim() || GROUP_DEFAULT[i]); try { localStorage.setItem('slot.groups', JSON.stringify(groups)); } catch (e) { } }
  if (!groups) { try { const g = JSON.parse(localStorage.getItem('slot.groups') || 'null'); if (Array.isArray(g) && g.length === 4) groups = g.map((v, i) => String(v == null ? '' : v).trim() || GROUP_DEFAULT[i]); } catch (e) { } }
  if (!groups) groups = GROUP_DEFAULT.slice();
  const puns = (Array.isArray(opts.punishments) && opts.punishments.length ? opts.punishments : PUN_DEFAULT).map(String);
  const title = opts.round ? String(opts.round) : '本轮';
  const ov = document.createElement('div'); ov.className = 'sl-ov';
  ov.innerHTML = `<div class="sl-stage"><canvas></canvas><div class="sl-flash"></div><div class="sl-head"><h2>惩罚老虎机</h2><p>四个组轮流拉，每轮正好一次中。中了的组，再揭一张惩罚卡。</p></div></div>
    <div class="sl-side">
      <div class="sl-top"><h3>${esc(title)}</h3><span class="sl-rn"></span></div>
      <ol class="sl-gl">${groups.map((g, i) => `<li class="sl-g"><b>${i + 1}</b><input value="${esc(g)}" maxlength="8" title="点一下可以改组名" aria-label="第 ${i + 1} 个组"><em>待抽</em></li>`).join('')}</ol>
      <div class="sl-stat"></div>
      <div class="sl-act"><button class="sl-pull">拉 杆</button><button class="sl-reveal">揭秘惩罚</button></div>
      <div class="sl-card"><div class="sl-card-in"><div class="sl-face sl-front"><i>?</i><span>中了的组，翻这张看惩罚</span></div><div class="sl-face sl-back"><small></small><b></b></div></div></div>
      <ol class="sl-puns">${puns.map((p) => `<li>${esc(p)}</li>`).join('')}</ol>
      <div class="sl-hh"><h4>记录</h4><label><input type="checkbox" class="sl-snd" checked> 声音</label></div><div class="sl-hist"></div>
      <div class="sl-foot">每轮开始就定好哪一拉中，四拉各四分之一</div>
    </div><button class="sl-x">关闭</button>`;
  document.body.appendChild(ov); document.body.classList.add('overlay-open');
  const canvas = ov.querySelector('canvas'), stage = ov.querySelector('.sl-stage');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1)); renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const camera = new THREE.PerspectiveCamera(28, 1, .1, 100); camera.position.set(CAM.x, CAM.y, CAM.z);
  const order = reelOrder(), pos = SYMS.map((_, s) => order.map((v, i) => (v === s ? i : -1)).filter((i) => i >= 0));
  const built = build(order);
  const pm = new THREE.PMREMGenerator(renderer); built.scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; built.scene.environmentIntensity = .55; pm.dispose();
  S = { ov, renderer, camera, ...built, raf: 0, spinning: false, pending: false, over: false, flashUntil: 0, groups, puns, pos, t0: performance.now(), hist: [], sound: true, lastTick: 0, timers: new Set(),
    roundNo: 0, k: 0, hitAt: 0, P: 0, results: [null, null, null, null], hitGroup: null, hitEntry: null, autoLeft: Math.max(0, Math.floor(+opts.autoPull || 0)), autoRun: false,
    forceHit: (/\bslothit=(\d)/.exec(location.search) || [])[1] };   // 调试、截图用：地址带 slothit=0..3 指定第几拉中
  const me = S;
  function resize() {                         // 按 1760×1000 设计，整体缩放到窗口（和课件画布一个思路），投影仪 720p 也不裁右边栏
    const vw = window.innerWidth, vh = window.innerHeight, k = Math.min(vw / 1760, vh / 1000) || 1;
    ov.style.width = `${vw / k}px`; ov.style.height = `${vh / k}px`; ov.style.transform = `scale(${k})`;
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    renderer.setPixelRatio(Math.min(1.75, (window.devicePixelRatio || 1) * k)); renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.position.z = CAM.z * Math.max(1, 1.25 / camera.aspect); camera.updateProjectionMatrix();
  }
  resize(); window.addEventListener('resize', resize); S.resize = resize;
  const c = new THREE.Color(), hm = new THREE.Matrix4();
  (function loop(now) {
    if (S !== me) return; S.raf = requestAnimationFrame(loop); const t = (now - S.t0) / 1000;
    S.root.rotation.y = Math.sin(t * .4) * .05; S.root.position.y = Math.sin(t * .8) * .02;
    for (let i = 0; i < S.nb; i++) {                         // 灯：闲时慢慢跑，转时快跑，中了一起闪
      let on; if (t < S.flashUntil) on = Math.floor(t * 9) % 2 === 0; else if (S.pending) on = (i + Math.floor(t * 4)) % 2 === 0; else if (S.spinning) on = (i + Math.floor(t * 14)) % 3 === 0; else on = (i + Math.floor(t * 2.5)) % 8 === 0;   // 中了全闪 → 等揭秘时交替闪 → 转时快跑 → 闲时慢跑
      S.bulbs.setColorAt(i, c.set(on ? 0xffe27a : 0x6e4e14));
      S.halo.setMatrixAt(i, hm.makeScale(on ? 1 : 0, on ? 1 : 0, 1).setPosition(S.bulbPos[i][0], S.bulbPos[i][1], FACE + .2));
    }
    S.bulbs.instanceColor.needsUpdate = true; S.halo.instanceMatrix.needsUpdate = true;
    camera.lookAt(CAM.x, 0, 0); renderer.render(S.scene, camera);
  })(performance.now());

  /* ---------- 右边栏 ---------- */
  const $ = (sel) => ov.querySelector(sel), $$ = (sel) => [...ov.querySelectorAll(sel)];
  const pullBtn = $('.sl-pull'), revBtn = $('.sl-reveal'), stat = $('.sl-stat'), card = $('.sl-card'), hist = $('.sl-hist'), rn = $('.sl-rn'), flashEl = $('.sl-flash');
  const rows = $$('.sl-g'), punLis = $$('.sl-puns li');
  const timer = (fn, ms) => { const id = setTimeout(() => { if (S !== me) return; S.timers.delete(id); fn(); }, ms); S.timers.add(id); };
  const setStat = (html) => { stat.innerHTML = html; };
  const flash = () => { flashEl.classList.remove('go'); void flashEl.offsetWidth; flashEl.classList.add('go'); };
  function setSign(msg, color) { const old = S.sign.material.map; S.sign.material.map = signTexture(msg, color); S.sign.material.needsUpdate = true; old.dispose(); }
  function renderRows() {
    rows.forEach((li, i) => { const r = S.results[i]; li.className = 'sl-g' + (r ? ' ' + r : '') + (i === S.k && !S.over && !S.pending ? ' cur' : ''); li.querySelector('em').textContent = r === 'hit' ? '中了' : r === 'safe' ? '安全' : '待抽'; });
  }
  function renderHist() { hist.innerHTML = S.hist.length ? S.hist.slice(0, 16).map((h) => `${h.t}　第 ${h.k + 1} 拉　<b>${esc(h.g)}</b>　${h.hit ? `<i>中了${h.pun ? ' · ' + esc(h.pun) : ''}</i>` : '安全'}`).join('<br>') : '<span style="opacity:.6">还没拉过，每一拉的结果都记在这里</span>'; }
  function labelPull() {
    if (S.over) { pullBtn.textContent = '再来一轮'; pullBtn.classList.add('again'); }
    else { pullBtn.textContent = `第 ${S.k + 1} 拉 · ${groups[S.k]}`; pullBtn.classList.remove('again'); }
  }
  function startRound() {                      // 开轮就定好：第几拉中、中的是哪样惩罚
    S.roundNo++; S.k = 0; S.hitAt = S.forceHit != null ? +S.forceHit % 4 : rnd(4); S.P = rnd(puns.length); S.results = [null, null, null, null]; S.pending = false; S.over = false; S.hitGroup = null; S.hitEntry = null;
    card.classList.remove('flip', 'armed'); punLis.forEach((li) => li.classList.remove('on', 'off'));
    $('.sl-front span').textContent = '中了的组，翻这张看惩罚'; $('.sl-back small').textContent = ''; $('.sl-back b').textContent = '';
    rn.textContent = S.roundNo > 1 ? `第 ${S.roundNo} 轮` : '四拉，正好一次中';
    setSign('惩　罚', '#ffd84a'); renderRows(); renderHist(); labelPull(); pullBtn.disabled = false; pullBtn.hidden = false; revBtn.classList.remove('on');
    setStat(`轮到 <b>${esc(groups[0])}</b>，拉杆、点机器或按空格`);
  }
  const tileOf = (s) => S.pos[s][rnd(2)];
  function targetsFor(hit) {                   // 中：三个一样；不中：绝不三连，一半概率两个一样「差一点」
    if (hit) { const s = rnd(6); return [tileOf(s), tileOf(s), tileOf(s)]; }
    const a = rnd(6); let b; do b = rnd(6); while (b === a);
    if (rnd(2)) { const arr = [a, a, a]; arr[[2, 2, 0, 1][rnd(4)]] = b; return arr.map(tileOf); }
    let c2; do c2 = rnd(6); while (c2 === a || c2 === b); return [a, b, c2].map(tileOf);
  }
  function pull() {
    if (S !== me || S.spinning || S.pending) return;
    if (S.over) { startRound(); return; }
    S.spinning = true; pullBtn.disabled = true; pullBtn.textContent = '转起来了…';
    const k = S.k, g = groups[k], hit = k === S.hitAt, tiles = targetsFor(hit);
    setSign('惩　罚', '#ffd84a'); renderRows(); setStat(`<b>${esc(g)}</b> 拉了，转起来了……`);
    const lv = S.lever, t0 = performance.now(); (function la(now) { if (S !== me) return; const p = Math.min(1, (now - t0) / 750); lv.rotation.x = Math.sin(p * Math.PI) * 1.25; if (p < 1) requestAnimationFrame(la); })(t0);
    tone(220, .12, 0, 'triangle', .1);
    S.reels.forEach((r, i) => {
      const target = SEG * (tiles[i] + .5), start = r.rotation.x, cur = ((start % TAU) + TAU) % TAU;
      let delta = target - cur; if (delta <= 0) delta += TAU;
      const end = start + delta + TAU * (3 + i * 2), dur = 1900 + i * 650, bounce = 400, ts = performance.now(); let lastSeg = Math.floor(start / SEG);
      (function spin(now) {
        if (S !== me) return;
        const e = now - ts;
        if (e < dur) r.rotation.x = start + (end - start) * easeOutQuart(e / dur);
        else { const q = Math.min(1, (e - dur) / bounce); r.rotation.x = end + SEG * .33 * Math.sin(q * Math.PI) * (1 - q); }   // 过一点再弹回来
        const sg = Math.floor(r.rotation.x / SEG); if (sg !== lastSeg) { lastSeg = sg; if (now - S.lastTick > 45) { S.lastTick = now; tick(); } }
        if (e < dur + bounce) requestAnimationFrame(spin);
        else { r.rotation.x = target; clack(); if (i === 2) done(k, hit); }
      })(ts);
    });
  }
  function done(k, hit) {
    S.spinning = false; const g = groups[k]; S.results[k] = hit ? 'hit' : 'safe'; S.k = k + 1;
    const entry = { t: new Date().toTimeString().slice(0, 5), k, g, hit, pun: '' }; S.hist.unshift(entry); renderHist();
    if (hit) {
      S.pending = true; S.hitGroup = g; S.hitEntry = entry; S.flashUntil = (performance.now() - S.t0) / 1000 + 3.2;
      setSign(`${g} 中了！`, '#ffd84a'); jackpot(); flash();
      card.classList.add('armed'); $('.sl-front span').textContent = `${g} 中了，点「揭秘惩罚」`;
      pullBtn.hidden = true; revBtn.classList.add('on');
      setStat(`<i>${esc(g)} 中了！</i>三个一样，点「揭秘惩罚」`);
      if (S.autoRun) timer(reveal, 2500);
    } else {
      setSign(`${g} 安全`, '#7cd992'); safeTone();
      if (S.k >= 4) endRound(); else { labelPull(); pullBtn.disabled = false; setStat(`<b>${esc(g)}</b> 安全。轮到 <b>${esc(groups[S.k])}</b>`); if (S.autoLeft > 0) timer(autoPull, 1100); }
    }
    renderRows();
  }
  function reveal() {
    if (S !== me || !S.pending) return; S.pending = false;
    const pun = puns[S.P], g = S.hitGroup;
    $('.sl-back small').textContent = `${g} 的惩罚`; const bb = $('.sl-back b'); bb.textContent = pun; bb.style.fontSize = pun.length > 8 ? '26px' : ''; card.classList.add('flip');
    punLis.forEach((li, i) => { li.classList.toggle('on', i === S.P); li.classList.toggle('off', i !== S.P); });
    setSign(pun, '#ff6a3d'); rise(); flash(); S.flashUntil = (performance.now() - S.t0) / 1000 + 1.6;
    if (S.hitEntry) { S.hitEntry.pun = pun; renderHist(); }
    revBtn.classList.remove('on'); pullBtn.hidden = false;
    if (S.k >= 4) endRound(); else { labelPull(); pullBtn.disabled = false; setStat(`<i>${esc(g)}</i>：${esc(pun)}。轮到 <b>${esc(groups[S.k])}</b>`); if (S.autoLeft > 0) timer(autoPull, 1800); }
    renderRows();
  }
  function endRound() {
    S.over = true; S.autoLeft = 0; labelPull(); pullBtn.disabled = false; rn.textContent = '本轮结束';
    setStat(`本轮结束 · <i>${esc(S.hitGroup)}</i> 中了：${esc(puns[S.P])}`); renderRows();
    if (S.results[3] === 'safe') timer(() => { if (S.over) setSign(`${S.hitGroup}：${puns[S.P]}`, '#ff6a3d'); }, 1600);   // 灯牌最后再亮一遍是谁、什么惩罚
  }
  function autoPull() { if (S !== me || S.autoLeft <= 0 || S.spinning || S.pending || S.over) return; S.autoLeft--; S.autoRun = true; pull(); }
  function act() { if (S !== me) return; S.gest = true; if (S.sound) ac(); if (S.pending) reveal(); else { S.autoRun = false; pull(); } }
  pullBtn.addEventListener('click', act); revBtn.addEventListener('click', act); canvas.addEventListener('click', act);
  card.addEventListener('click', () => { if (S === me && S.pending) act(); });
  rows.forEach((li, i) => {
    const inp = li.querySelector('input');
    inp.addEventListener('change', () => { groups[i] = inp.value.trim() || GROUP_DEFAULT[i]; inp.value = groups[i]; try { localStorage.setItem('slot.groups', JSON.stringify(groups)); } catch (e) { } if (!S.over && !S.spinning && !S.pending) { labelPull(); if (S.k === i) setStat(`轮到 <b>${esc(groups[i])}</b>，拉杆、点机器或按空格`); } });
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') inp.blur(); });
  });
  $('.sl-snd').addEventListener('change', (e) => { S.sound = e.target.checked; });
  $('.sl-x').addEventListener('click', close);
  S.onKey = (e) => { if (e.key === 'Escape') { e.stopImmediatePropagation(); close(); } else if ((e.key === ' ' || e.key === 'Enter') && !/input/i.test(e.target.tagName)) { e.preventDefault(); e.stopImmediatePropagation(); act(); } };
  window.addEventListener('keydown', S.onKey, true);
  startRound();
  if (S.autoLeft > 0) timer(autoPull, 700);
}
export function close() {
  if (!S) return; const s = S; S = null;
  cancelAnimationFrame(s.raf); s.timers.forEach(clearTimeout); window.removeEventListener('resize', s.resize); window.removeEventListener('keydown', s.onKey, true);
  s.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } });
  if (s.scene.environment) s.scene.environment.dispose();
  s.renderer.dispose(); try { s.renderer.forceContextLoss(); } catch (e) { } s.ov.remove(); document.body.classList.remove('overlay-open');
  if (AC && AC.state === 'running') AC.suspend().catch(() => { });
}
