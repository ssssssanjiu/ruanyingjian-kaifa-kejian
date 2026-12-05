// Moji 式小机器人：球形机身 + 平切正面 + 白色圆环边框 + 深色玻璃屏 + 屏下小槽
// 局部坐标：+z = 屏幕朝向，+y = 头顶
import * as THREE from 'three';
import { patchPile } from './shade.js';

export const CUT = 0.56; // 正面平切位置（单位球）
export const SCREEN_R = 0.655;

// 影棚：玻璃屏里看到的几块柔光箱（解析计算，所有屏幕共用；main.js 按灯位摆好方向）
export const STUDIO = {
  uSbC: { value: [0, 1, 2, 3, 4].map(() => new THREE.Vector3(0, 1, 0)) }, // 中心方向
  uSbU: { value: [0, 1, 2, 3, 4].map(() => new THREE.Vector3(1, 0, 0)) }, // 水平轴
  uSbS: { value: [0, 1, 2, 3, 4].map(() => new THREE.Vector4(0.1, 0.1, 0.02, 0)) }, // 半宽、半高（tan）、圆角、亮度
  uRoom: { value: new THREE.Vector2(0.05, 0.16) }, // 房间底色：地平线 / 头顶
  uReflK: { value: 1.0 },
};

function arc(out, cx, cy, r, a0, a1, n) {
  for (let i = 0; i <= n; i++) {
    const a = a0 + (a1 - a0) * (i / n);
    out.push(new THREE.Vector2(cx + Math.cos(a) * r, cy + Math.sin(a) * r));
  }
}

function lathe(points, seg) {
  const g = new THREE.LatheGeometry(points, seg);
  g.rotateX(Math.PI / 2); // 车削轴 y → 局部 +z
  return g;
}


// 金属斗笠的车削细纹（凹凸贴图：沿帽面一圈圈）
let GROOVE = null;
function grooveTexture() {
  if (GROOVE) return GROOVE;
  const c = document.createElement('canvas');
  c.width = 8; c.height = 512;
  const g = c.getContext('2d');
  for (let y = 0; y < 512; y++) {
    const v = 128 + 70 * Math.sin(y * 0.9) + 40 * Math.sin(y * 0.23 + 1.0) + (y % 64 < 2 ? -90 : 0);
    g.fillStyle = `rgb(${v | 0},${v | 0},${v | 0})`;
    g.fillRect(0, y, 8, 1);
  }
  GROOVE = new THREE.CanvasTexture(c);
  GROOVE.wrapT = THREE.RepeatWrapping;
  return GROOVE;
}
// 刀柄缠绳：黑底上斜着交叉的深灰绳，露出菱形
let WRAP = null;
function wrapTexture() {
  if (WRAP) return WRAP;
  const c = document.createElement('canvas');
  c.width = 128; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#0d0d0f';
  g.fillRect(0, 0, 128, 256);
  g.lineWidth = 22;
  g.strokeStyle = '#34353a';
  for (let y = -256; y < 512; y += 64) {
    g.beginPath(); g.moveTo(0, y); g.lineTo(128, y + 64); g.stroke();
    g.beginPath(); g.moveTo(128, y); g.lineTo(0, y + 64); g.stroke();
  }
  WRAP = new THREE.CanvasTexture(c);
  WRAP.colorSpace = THREE.SRGBColorSpace;
  WRAP.wrapS = WRAP.wrapT = THREE.RepeatWrapping;
  WRAP.repeat.set(1, 2);
  return WRAP;
}
// 长刀刀身：从护手往下（-y）一条微微弯的长刃，刀尖斜切；挤出薄片带倒角，边上能吃到高光
function katanaGeometry(L) {
  const s = new THREE.Shape();
  const n = 24, back = [], edge = [];
  for (let i = 0; i <= n; i++) {
    const v = i / n, y = -v * L;
    const bend = 0.07 * v * v;
    const w = 0.115 - 0.03 * v;
    back.push([bend - w * 0.5, y]);
    edge.push([bend + w * 0.5, y]);
  }
  // 刀尖：刃口一侧斜着收到背线上
  const tip = [back[n][0] + 0.004, -L - 0.12];
  s.moveTo(back[0][0], back[0][1]);
  for (let i = 1; i <= n; i++) s.lineTo(back[i][0], back[i][1]);
  s.lineTo(tip[0], tip[1]);
  for (let i = n; i >= 0; i--) s.lineTo(edge[i][0], edge[i][1]);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.016, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.012, bevelSegments: 3, steps: 1 });
  g.translate(0, 0, -0.008);
  return g;
}


// 喷砂 / 磨砂颗粒：一张细噪声当凹凸贴图，铺满机身（车削 UV），近看有细砂面，远看是柔和的缎面
let GRAIN = null;
function grainTexture() {
  if (GRAIN) return GRAIN;
  const S = 256, c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d'), img = g.createImageData(S, S);
  let seed = 9;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < S * S; i++) {
    const v = 128 + (rnd() - 0.5) * 120;
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v;
    img.data[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  GRAIN = new THREE.CanvasTexture(c);
  GRAIN.wrapS = GRAIN.wrapT = THREE.RepeatWrapping;
  GRAIN.repeat.set(10, 5);
  return GRAIN;
}

// ---------- 共享几何 ----------
export function buildGeometries() {
  const R = 1, f = 0.075, a = CUT;
  // 机身：球 → 圆角 → 正面平环（藏在边框下）
  const fcY = a - f;
  const fcX = Math.sqrt((R - f) ** 2 - fcY ** 2);
  const phiS = Math.atan2(fcY, fcX);
  const body = [];
  arc(body, 0, 0, R, -Math.PI / 2, phiS, 64);
  const fil = [];
  arc(fil, fcX, fcY, f, phiS, Math.PI / 2, 10);
  fil.shift();
  body.push(...fil);
  body.push(new THREE.Vector2(fcX - 0.03, a), new THREE.Vector2(0.70, a));
  body[0].x = 0.0001;

  // 边框圆环：外侧上翻、顶部圆润、内侧下沉到屏幕
  const bz = [];
  const top = a + 0.044;
  bz.push(new THREE.Vector2(0.792, a - 0.02));
  bz.push(new THREE.Vector2(0.792, a + 0.004));
  arc(bz, 0.768, a + 0.008, 0.024, 0, Math.PI / 2 * 0.98, 8);
  bz.push(new THREE.Vector2(0.73, top));
  bz.push(new THREE.Vector2(0.70, top - 0.001));
  arc(bz, 0.682, top - 0.016, 0.016, Math.PI / 2, Math.PI, 6);
  bz.push(new THREE.Vector2(0.664, a + 0.004));
  bz.push(new THREE.Vector2(0.655, a - 0.004));

  // 屏幕：微微鼓起的玻璃（从边缘往中心，法线朝外）
  const sc = [];
  const s0 = a + 0.006;
  for (let i = 0; i <= 14; i++) {
    const r = SCREEN_R * (1 - i / 14);
    sc.push(new THREE.Vector2(Math.max(r, 0.0001), s0 + 0.03 * (1 - (r / SCREEN_R) ** 2)));
  }

  // 耳朵小圆盘（车削轴 → +x）
  const ear = [];
  ear.push(new THREE.Vector2(0.205, -0.08));
  ear.push(new THREE.Vector2(0.205, 0.035));
  arc(ear, 0.17, 0.04, 0.035, 0, Math.PI / 2, 6);
  ear.push(new THREE.Vector2(0.0001, 0.075));
  const earG = new THREE.LatheGeometry(ear, 40);

  return {
    body: lathe(body, 112),
    bezel: lathe(bz, 112),
    screen: lathe(sc, 112),
    ear: earG,
    stalk: new THREE.CylinderGeometry(0.018, 0.024, 0.52, 14, 1),
    tip: new THREE.SphereGeometry(0.062, 24, 16),
    lug: new THREE.TorusGeometry(0.07, 0.022, 10, 24),
    // 斗笠：一层有厚度的锥面（上表面 + 下表面，边上卷一道），尖顶微微收
    hat: new THREE.LatheGeometry([
      [0.0, 0.405], [0.06, 0.385], [0.2, 0.31], [0.45, 0.175], [0.7, 0.065], [0.915, -0.03],
      [0.95, -0.012], [0.955, 0.008], [0.93, 0.02], [0.7, 0.11], [0.45, 0.225], [0.2, 0.36], [0.06, 0.442], [0.0, 0.462],
    ].map(([x, y]) => new THREE.Vector2(x, y)), 96),
    hatRim: new THREE.TorusGeometry(0.94, 0.016, 8, 128),
    hatNeon: new THREE.TorusGeometry(0.885, 0.011, 8, 128),
    knob: new THREE.CylinderGeometry(0.035, 0.055, 0.07, 20),
    katana: katanaGeometry(2.3),
    grip: new THREE.CylinderGeometry(0.056, 0.06, 0.6, 18),
    guard: new THREE.CylinderGeometry(0.15, 0.15, 0.038, 40),
  };
}

// ---------- 材质 ----------
export const FINISH = {
  // 全部磨砂：细颗粒、无金属、几乎无清漆（只留一层很软的光泽），像喷砂过的工业塑料 / 陶瓷
  white: { color: '#ecebe7', roughness: 0.62, clearcoat: 0.06, clearcoatRoughness: 0.6, grain: 0.45, bezel: 'light', slot: '#2a2b2d' },
  warm: { color: '#cfc9be', roughness: 0.62, clearcoat: 0.06, clearcoatRoughness: 0.6, grain: 0.45, bezel: 'light', slot: '#2a2927' },
  graphite: { color: '#2d2f33', roughness: 0.58, clearcoat: 0.08, clearcoatRoughness: 0.55, grain: 0.55, bezel: 'dark', slot: '#0d0d0e' },
  alu: { color: '#c9ccd1', roughness: 0.6, clearcoat: 0.06, clearcoatRoughness: 0.6, grain: 0.45, bezel: 'light', slot: '#1b1c1e' },
  yellow: { color: '#f2bd12', roughness: 0.58, clearcoat: 0.08, clearcoatRoughness: 0.55, grain: 0.5, bezel: 'light', slot: '#2a2410' },
  pink: { color: '#ff6a9c', roughness: 0.58, clearcoat: 0.08, clearcoatRoughness: 0.55, grain: 0.5, bezel: 'light', slot: '#3a1422' },
  cyan: { color: '#33c9d8', roughness: 0.58, clearcoat: 0.08, clearcoatRoughness: 0.55, grain: 0.5, bezel: 'light', slot: '#0e2c31' },
  orange: { color: '#ff8338', roughness: 0.58, clearcoat: 0.08, clearcoatRoughness: 0.55, grain: 0.5, bezel: 'light', slot: '#3a1d0c' },
  cobalt: { color: '#3d66ee', roughness: 0.56, clearcoat: 0.08, clearcoatRoughness: 0.55, grain: 0.5, bezel: 'light', slot: '#0f1736' },
  mint: { color: '#93e3c4', roughness: 0.6, clearcoat: 0.06, clearcoatRoughness: 0.6, grain: 0.5, bezel: 'light', slot: '#183128' },
};
const BEZEL = {
  light: { color: '#f2f1ed', roughness: 0.48, clearcoat: 0.12, clearcoatRoughness: 0.4 },
  dark: { color: '#18191c', roughness: 0.5, clearcoat: 0.12, clearcoatRoughness: 0.4 },
  graphite: { color: '#2b2d30', roughness: 0.5, clearcoat: 0.12, clearcoatRoughness: 0.4 },
};

const SLOT_GLSL = /* glsl */ `
varying vec3 vLoc;
uniform vec3 uSlotCol;
uniform float uBrush;
float slotSD() {
  vec3 p = normalize(vLoc);
  vec3 s = normalize(vec3(0.0, -0.9, 0.42));
  vec3 u = vec3(1.0, 0.0, 0.0);
  vec3 v = normalize(cross(s, u));
  vec2 q = vec2(dot(p, u), dot(p, v));
  float front = dot(p, s);
  vec2 b = vec2(0.088, 0.021);
  vec2 d = abs(q) - b + 0.021;
  float sd = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - 0.021;
  return front > 0.5 ? sd : 1.0;
}
`;

function bodyMaterial(def, idx) {
  const F = FINISH[def.finish];
  const m = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(def.color || F.color),
    roughness: F.roughness,
    metalness: F.metalness || 0,
    clearcoat: F.clearcoat || 0,
    clearcoatRoughness: F.clearcoatRoughness || 0,
    anisotropy: F.anisotropy || 0,
    anisotropyRotation: 0,
    bumpMap: F.grain ? grainTexture() : null,
    bumpScale: F.grain || 0,
  });
  return patchPile(m, idx, {
    key: 'body',
    uniforms: { uSlotCol: { value: new THREE.Color(F.slot) }, uBrush: { value: F.brush || 0 } },
    vertPars: 'varying vec3 vLoc;',
    vertMain: 'vLoc = position;',
    fragPars: SLOT_GLSL,
    fragColor: `float sSD = slotSD();
      float sIn = 1.0 - smoothstep(-0.002, 0.003, sSD);
      float sRim = smoothstep(-0.012, -0.002, sSD) * sIn;
      diffuseColor.rgb = mix(diffuseColor.rgb, uSlotCol * (0.55 + 0.9 * sRim), sIn);
      // 前后壳的分模线
      float pz = normalize(vLoc).z + 0.12;
      float pw = fwidth(pz) * 0.9 + 0.0015;
      float seam = 1.0 - smoothstep(0.0, pw, abs(pz) - 0.0025);
      diffuseColor.rgb *= 1.0 - 0.32 * seam;`,
    fragRough: `roughnessFactor = mix(roughnessFactor, 0.75, sIn);
      // 旋压拉丝：绕屏幕轴的同心细纹（只改粗糙度，不会出现条纹走样）
      // 细纹小于约一个像素时淡掉，避免摩尔纹；远看是缎面铝，近看才有细纹
      float br = length(vLoc.xy) * 520.0;
      float bn = fract(sin(floor(br) * 91.73) * 4375.85) - 0.5;
      float bAA = 1.0 - smoothstep(0.3, 0.9, fwidth(br));
      roughnessFactor = clamp(roughnessFactor + uBrush * bn * 0.14 * bAA, 0.05, 1.0);`,
  });
}

function plainMaterial(params, idx, key = 'plain') {
  return patchPile(new THREE.MeshPhysicalMaterial(params), idx, { key });
}

// ---------- 屏幕表情 ----------
// 表情全部用距离场画在屏幕着色器里：发光核心 + 一圈柔和的光晕；再叠上玻璃反射的柔光箱
const FACE_GLSL = /* glsl */ `
varying vec2 vFace;
uniform float uExpr, uPower, uBlink, uTime, uOff, uHalo;
uniform vec3 uGlow;
uniform vec2 uLook;
uniform sampler2D uTextTex, uTextGlow;
uniform vec3 uSbC[5];
uniform vec3 uSbU[5];
uniform vec4 uSbS[5];
uniform vec2 uRoom;
uniform float uReflK;
uniform vec4 uEyeL, uEyeR;
uniform vec4 uLidL, uLidR;
float dot2(vec2 v) { return dot(v, v); }
// grokbot 式胶囊眼：e = 中心 x, y, 半宽, 半高；l = 上眼皮(0~1), 下眼皮(0~1), 整只眼的倾斜, 上眼皮的斜度
float pillEye(vec2 p, vec4 e, vec4 l) {
  p -= e.xy;
  float c = cos(l.z), s = sin(l.z);
  p = vec2(c * p.x + s * p.y, -s * p.x + c * p.y);
  float hw = e.z, hh = max(e.w, 0.012);
  float rad = min(hw, hh);
  vec2 q = abs(p) - vec2(hw, hh) + rad;
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - rad;
  // 下眼皮：大圆从下往上推，剩下的上半截是「笑眼」拱形；上眼皮：一条斜线往下压（困、冷酷、难过）
  float R = hw * 2.6;
  float yb = -hh - R + l.y * (2.0 * hh + 0.02);
  float cutB = R - length(p - vec2(0.0, yb));
  vec2 n = vec2(sin(l.w), cos(l.w));
  float cutT = dot(p, n) - (hh - l.x * 2.0 * hh);
  // 几个约束取交集：里面取最大值；外面按超出的部分求长度（不然切掉的那半截会留一圈光晕的影子）
  vec3 k = vec3(d, cutB, cutT);
  float dIn = max(max(k.x, k.y), k.z);
  d = dIn < 0.0 ? dIn : length(max(k, 0.0));
  return d;
}
float sdSeg(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h); }
float sdCapV(vec2 p, float h, float r) { p.y -= clamp(p.y, -h, h); return length(p) - r; }
float sdArc(vec2 p, vec2 sc, float ra, float rb) { p.x = abs(p.x); return ((sc.y * p.x > sc.x * p.y) ? length(p - sc * ra) : abs(length(p) - ra)) - rb; }
float sdHeart(vec2 p) {
  p.x = abs(p.x);
  if (p.y + p.x > 1.0) return sqrt(dot2(p - vec2(0.25, 0.75))) - sqrt(2.0) / 4.0;
  return sqrt(min(dot2(p - vec2(0.0, 1.0)), dot2(p - 0.5 * max(p.x + p.y, 0.0)))) * sign(p.x - p.y);
}
float eyeDot(vec2 p, float blink) {
  p.y /= max(1.0 - blink, 0.09);
  return sdCapV(p, 0.07, 0.083) * max(1.0 - blink, 0.09);
}
float eyeArc(vec2 p) { return sdArc(p + vec2(0.0, 0.07), vec2(sin(1.05), cos(1.05)), 0.125, 0.03); }
// 闭眼睡觉：一道浅浅的下弧 ︶
float eyeSleep(vec2 p) { return sdArc(vec2(p.x, -p.y) + vec2(0.0, 0.17), vec2(sin(0.66), cos(0.66)), 0.22, 0.028); }
float eyeHeart(vec2 p) { float s = 0.33; return sdHeart(p / s + vec2(0.0, 0.5)) * s; }
float eyeRing(vec2 p) { return abs(length(p) - 0.1) - 0.028; }
float letterZ(vec2 p, float s, float w) {
  float d = sdSeg(p, vec2(-s, s), vec2(s, s));
  d = min(d, sdSeg(p, vec2(s, s), vec2(-s, -s)));
  d = min(d, sdSeg(p, vec2(-s, -s), vec2(s, -s)));
  return d - w;
}
float chevron(vec2 p) { p.y = abs(p.y); return sdSeg(p, vec2(-0.075, 0.1), vec2(0.075, 0.0)) - 0.03; }
float faceSD(vec2 p, float ex, out float extra) {
  extra = 0.0;
  vec2 lk = uLook * vec2(0.2, 0.15);
  vec2 L = p - vec2(-0.33, 0.07) - lk;
  vec2 Rr = p - vec2(0.33, 0.07) - lk;
  float d = 1e3;
  if (ex < 0.5) { d = 1e3; }
  else if (ex < 1.5) { d = min(eyeDot(L, uBlink), eyeDot(Rr, uBlink)); }
  else if (ex < 2.5) { d = min(eyeArc(L), eyeArc(Rr)); }
  else if (ex < 3.5) {
    d = min(eyeSleep(L + vec2(0.0, 0.05)), eyeSleep(Rr + vec2(0.0, 0.05)));
    d = min(d, letterZ(p - vec2(0.3, 0.44), 0.062, 0.02));
    d = min(d, letterZ(p - vec2(0.48, 0.62), 0.04, 0.015));
  }
  else if (ex < 4.5) { d = min(eyeDot(L, 0.0), eyeArc(Rr)); }
  else if (ex < 5.5) { d = min(eyeHeart(L), eyeHeart(Rr)); }
  else if (ex < 6.5) {
    float a = atan(p.y, p.x);
    float n = 12.0;
    float id = floor((a / 6.2831853 + 0.5) * n);
    float ac = (id + 0.5) / n * 6.2831853 - 3.1415927;
    vec2 c = vec2(cos(ac), sin(ac)) * 0.4;
    d = length(p - c) - 0.05;
    extra = fract(-(id / n) + uTime * 0.9);
  }
  else if (ex < 7.5) { d = 1e3; }
  else if (ex < 8.5) {
    d = min(eyeRing(L), eyeRing(Rr));
    d = min(d, abs(length((p - vec2(0.0, -0.3)) * vec2(1.0, 0.85)) - 0.05) - 0.022);
  }
  else if (ex < 9.5) {
    d = min(eyeDot(L, uBlink), eyeDot(Rr, uBlink));
    d = min(d, sdArc(vec2(p.x, -p.y) - vec2(0.0, 0.14) + lk * vec2(-1.0, 1.0), vec2(sin(0.9), cos(0.9)), 0.12, 0.024));
  }
  else if (ex < 10.5) { d = min(chevron(L), chevron(vec2(-Rr.x, Rr.y))); }
  else { d = min(pillEye(p, uEyeL, uLidL), pillEye(p, uEyeR, uLidR)); }
  return d;
}
// 点阵屏：整块圆屏都有暗着的小灯珠，亮的那些拼出「开始」
const float DM_COLS = 56.0;
const float DM_ROWS = 20.0;
vec3 dotMatrix(vec2 p) {
  float pitch = 1.48 / DM_COLS;
  vec2 org = vec2(-0.74, -0.5 * DM_ROWS * pitch + 0.02);
  vec2 g = (p - org) / pitch;
  vec2 cell = floor(g);
  vec2 f = fract(g) - 0.5;
  vec2 tuv = (cell + 0.5) / vec2(DM_COLS, DM_ROWS);
  float on = 0.0;
  if (tuv.x > 0.0 && tuv.x < 1.0 && tuv.y > 0.0 && tuv.y < 1.0) on = step(0.5, texture2D(uTextTex, tuv).a);
  float fw = max(fwidth(g.x), 1e-4);
  float dd = length(f) - 0.33;
  float dotc = 1.0 - smoothstep(-fw, fw, dd);
  // 灯珠小于约 2 像素时改用平均亮度，避免摩尔纹
  dotc = mix(dotc, 0.34, smoothstep(0.32, 0.6, fw));
  float rr = length(org + (cell + 0.5) * pitch);
  float field = 1.0 - smoothstep(0.72, 0.9, rr);
  vec3 c = uGlow * on * dotc * 2.7;
  c += uGlow * (1.0 - on) * dotc * 0.03 * field;
  // 光晕贴图四周各留 4 格空白，超出范围直接不取（避免边缘像素被拉成竖条）
  vec2 guv = (g + 4.0) / vec2(DM_COLS + 8.0, DM_ROWS + 8.0);
  float gm = step(0.0, guv.x) * step(guv.x, 1.0) * step(0.0, guv.y) * step(guv.y, 1.0);
  c += uGlow * texture2D(uTextGlow, clamp(guv, 0.0, 1.0)).a * 0.22 * gm;
  return c;
}
vec3 faceGlow(vec2 p) {
  if (uOff > 0.5) return vec3(0.0);
  float ex = uExpr, extra;
  vec3 c;
  if (ex > 6.5 && ex < 7.5) c = dotMatrix(p);
  else {
    float d = faceSD(p, ex, extra);
    float aa = fwidth(d) * 0.8 + 1e-4;
    float core = 1.0 - smoothstep(-aa, aa, d);
    float halo = (exp(-max(d, 0.0) * 24.0) * 0.24 + exp(-max(d, 0.0) * 7.0) * 0.06) * uHalo; // 光晕：一点点，全屏时再收薄
    float k = 1.0;
    if (ex > 5.5 && ex < 6.5) k = 0.18 + 0.82 * pow(extra, 2.2);
    c = uGlow * (core * 2.4 + halo) * k;
  }
  // 屏幕底光：面板不是纯黑，中心微微透一点光
  float r = length(p);
  c += uGlow * 0.014 * uHalo * (1.0 - smoothstep(0.1, 1.0, r));
  return c * uPower;
}
// 解析柔光箱：方向 R 落在某块灯箱里就亮（圆角矩形、边缘干净、中心略亮）
float sbox(vec3 R, int i) {
  vec3 c = uSbC[i];
  float d = dot(R, c);
  if (d < 0.08) return 0.0;
  vec3 u = uSbU[i];
  vec3 v = cross(c, u);
  vec2 q = vec2(dot(R, u), dot(R, v)) / d;
  vec4 s = uSbS[i];
  vec2 e = abs(q) - s.xy + s.z;
  float sd = length(max(e, 0.0)) + min(max(e.x, e.y), 0.0) - s.z;
  float w = fwidth(sd) * 1.2 + 0.003;
  float m = 1.0 - smoothstep(-w, w, sd);
  float fall = 1.0 - 0.25 * smoothstep(0.2, 1.1, length(q / s.xy));
  return m * fall * s.w;
}
vec3 studioRefl(vec3 R) {
  float L = mix(uRoom.x, uRoom.y, smoothstep(-0.1, 0.95, R.y));
  for (int i = 0; i < 5; i++) L += sbox(R, i);
  return vec3(L);
}
`;

let TEXT_TEX = null, TEXT_GLOW = null;
function textTextures() {
  if (TEXT_TEX) return [TEXT_TEX, TEXT_GLOW];
  const C = 56, Rn = 20, S = 12;
  // 先在大画布上写字，再按每个灯珠的覆盖率取样 → 点阵字形更准
  const big = document.createElement('canvas');
  big.width = C * S; big.height = Rn * S;
  const g = big.getContext('2d');
  g.fillStyle = '#fff';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `600 ${Rn * S * 0.9}px "PingFang SC", "Hiragino Sans GB", sans-serif`;
  g.fillText('开始', C * S / 2, Rn * S / 2 + S * 0.6);
  const src = g.getImageData(0, 0, C * S, Rn * S).data;
  const cv = document.createElement('canvas');
  cv.width = C; cv.height = Rn;
  const g2 = cv.getContext('2d');
  const img = g2.createImageData(C, Rn);
  for (let y = 0; y < Rn; y++) for (let x = 0; x < C; x++) {
    let a = 0;
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) a += src[(((y * S + j) * C * S) + x * S + i) * 4 + 3];
    a /= S * S * 255;
    const o = (y * C + x) * 4;
    img.data[o] = img.data[o + 1] = img.data[o + 2] = 255;
    img.data[o + 3] = a > 0.42 ? 255 : 0;
  }
  g2.putImageData(img, 0, 0);
  // 光晕：点阵放大后模糊一下
  const gl = document.createElement('canvas');
  gl.width = (C + 8) * 4; gl.height = (Rn + 8) * 4;
  const g3 = gl.getContext('2d');
  g3.filter = 'blur(5px)';
  g3.imageSmoothingEnabled = false;
  g3.drawImage(cv, 16, 16, C * 4, Rn * 4);
  TEXT_TEX = new THREE.CanvasTexture(cv);
  TEXT_TEX.magFilter = THREE.NearestFilter;
  TEXT_TEX.minFilter = THREE.NearestFilter;
  TEXT_TEX.generateMipmaps = false;
  TEXT_TEX.flipY = true;
  TEXT_GLOW = new THREE.CanvasTexture(gl);
  TEXT_GLOW.flipY = true;
  return [TEXT_TEX, TEXT_GLOW];
}

function screenMaterial(def, idx) {
  const off = def.expr === 0;
  // 关屏的那台像参考图里的 Moji：一块深灰玻璃，而不是黑洞
  const m = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(off ? '#3a3d41' : '#050607'),
    roughness: off ? 0.3 : 0.12,
    metalness: 0,
    ior: 1.5,
    envMapIntensity: off ? 0.55 : 0.12,
  });
  const [tt, tg] = textTextures();
  const u = {
    uExpr: { value: def.expr },
    uPower: { value: off ? 0 : 1 },
    uBlink: { value: 0 },
    uTime: { value: 0 },
    uOff: { value: off ? 1 : 0 },
    uHalo: { value: 1 },
    uGlow: { value: new THREE.Color(def.glow || '#eaf4ff') },
    uLook: { value: new THREE.Vector2() },
    uEyeL: { value: new THREE.Vector4(-0.31, 0.06, 0.085, 0.16) },
    uEyeR: { value: new THREE.Vector4(0.31, 0.06, 0.085, 0.16) },
    uLidL: { value: new THREE.Vector4() },
    uLidR: { value: new THREE.Vector4() },
    uTextTex: { value: tt },
    uTextGlow: { value: tg },
    uScrRefl: { value: off ? 1.2 : 1.0 },
    ...STUDIO,
  };
  m.userData.face = u;
  return patchPile(m, idx, {
    key: 'screen2',
    uniforms: u,
    vertPars: 'varying vec2 vFace;',
    vertMain: `vFace = position.xy / ${SCREEN_R.toFixed(3)};`,
    fragPars: FACE_GLSL + '\nuniform float uScrRefl;',
    fragEmissive: `totalEmissiveRadiance += faceGlow( vFace );
      {
        // 玻璃：菲涅尔 × 影棚柔光箱；边框内沿挡住最外一圈
        vec3 gV = normalize( cameraPosition - vWPos );
        vec3 gN = pWN;
        float gNV = clamp( dot( gN, gV ), 0.0, 1.0 );
        float gF = 0.04 + 0.96 * pow( 1.0 - gNV, 5.0 );
        vec3 gR = reflect( -gV, gN );
        float gLip = smoothstep( 1.0, 0.94, length( vFace ) );
        totalEmissiveRadiance += studioRefl( gR ) * gF * uReflK * uScrRefl * mix( 1.0, pAO, 0.75 ) * gLip;
      }`,
  });
}


// 斗笠编织纹：一圈圈竹篾 + 斜向细纹（沿车削面的 u 绕一圈、v 从帽檐到帽尖）
const WEAVE = {};
function weaveTexture(kind) {
  if (WEAVE[kind]) return WEAVE[kind];
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const g = c.getContext('2d');
  const base = kind === 'black' ? [24, 25, 28] : [196, 160, 104];
  g.fillStyle = `rgb(${base})`;
  g.fillRect(0, 0, 512, 256);
  for (let y = 0; y < 256; y += 8) {
    const k = (y / 8) % 2 ? 0.9 : 1.06;
    g.fillStyle = `rgb(${base.map((v) => Math.min(255, v * k) | 0)})`;
    g.fillRect(0, y, 512, 7);
    g.fillStyle = 'rgba(0,0,0,0.22)';
    g.fillRect(0, y + 7, 512, 1);
  }
  g.globalAlpha = 0.16;
  g.strokeStyle = kind === 'black' ? '#6b6f78' : '#5b4322';
  for (let x = -256; x < 512; x += 6) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 256, 256); g.stroke(); }
  g.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  tex.anisotropy = 4;
  return (WEAVE[kind] = tex);
}

// ---------- 组装一个机器人 ----------
export function makeRobot(G, def, idx) {
  const root = new THREE.Group();
  const F = FINISH[def.finish];
  const bodyMat = bodyMaterial(def, idx);
  const bz = BEZEL[def.bezel || F.bezel];
  const bezelMat = plainMaterial({ color: new THREE.Color(bz.color), metalness: bz.metalness || 0, roughness: bz.roughness, clearcoat: bz.clearcoat, clearcoatRoughness: bz.clearcoatRoughness }, idx, 'bezel');
  const screenMat = screenMaterial(def, idx);

  const body = new THREE.Mesh(G.body, bodyMat);
  const bezel = new THREE.Mesh(G.bezel, bezelMat);
  const screen = new THREE.Mesh(G.screen, screenMat);
  root.add(body, bezel, screen);

  if (def.ears) {
    const earMat = plainMaterial({ color: new THREE.Color(def.ears === 'dark' ? '#232427' : (def.ears === 'yellow' ? '#f2bd12' : '#f2f2ef')), roughness: 0.38, clearcoat: 0.3, clearcoatRoughness: 0.2 }, idx, 'ear');
    for (const s of [-1, 1]) {
      const e = new THREE.Mesh(G.ear, earMat);
      e.rotation.z = -s * Math.PI / 2;
      e.position.set(s * 0.93, 0.02, -0.06);
      root.add(e);
    }
  }
  if (def.antenna) {
    const dir = new THREE.Vector3(0.18, 0.95, -0.26).normalize();
    const stalkMat = plainMaterial({ color: new THREE.Color('#3a3c40'), roughness: 0.35, metalness: 0.6 }, idx, 'stalk');
    const st = new THREE.Mesh(G.stalk, stalkMat);
    st.position.copy(dir).multiplyScalar(0.98 + 0.24);
    st.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    const tipCol = def.antenna === 'yellow' ? '#f2bd12' : (def.antenna === 'red' ? '#ff5a36' : '#f2f2ef');
    const tipMat = plainMaterial({ color: new THREE.Color(tipCol), roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.1, emissive: new THREE.Color(def.antennaGlow ? tipCol : '#000'), emissiveIntensity: def.antennaGlow ? 0.6 : 0 }, idx, 'tip');
    const tip = new THREE.Mesh(G.tip, tipMat);
    tip.position.copy(dir).multiplyScalar(0.98 + 0.52);
    root.add(st, tip);
  }
  if (def.lug) {
    const lugMat = plainMaterial({ color: new THREE.Color('#3a3c40'), roughness: 0.35, metalness: 0.7 }, idx, 'lug');
    const lug = new THREE.Mesh(G.lug, lugMat);
    const d = new THREE.Vector3(0.82, -0.25, -0.52).normalize();
    lug.position.copy(d).multiplyScalar(1.0);
    lug.lookAt(d.clone().multiplyScalar(3));
    lug.rotateY(Math.PI / 2);
    root.add(lug);
    root.userData.lugLocal = d.clone().multiplyScalar(1.06);
  }
  // 斗笠（赛博朋克武侠）：金属车削的锥面（一圈圈细纹，拉丝高光沿着圆周走）+ 镜面银卷边；霓虹只留帽檐下一条细线
  if (def.hat) {
    const h = def.hat;
    const hat = new THREE.Group();
    hat.position.set(0, 0.7, -0.03);
    hat.rotation.set(h.tiltX ?? -0.08, 0, h.tiltZ ?? 0.12);
    hat.scale.set(1.3, 1.45, 1.3);
    const HAT = { steel: ['#2b2d31', 0.3], titan: ['#8b9098', 0.28], black: ['#141518', 0.24] }[h.kind || 'steel'];
    const hatMat = plainMaterial({
      color: new THREE.Color(HAT[0]), metalness: 1, roughness: HAT[1], anisotropy: 0.75,
      bumpMap: grooveTexture(), bumpScale: 0.6, clearcoat: 0.35, clearcoatRoughness: 0.18, side: THREE.DoubleSide,
    }, idx, 'hatm');
    hat.add(new THREE.Mesh(G.hat, hatMat));
    const rimMat = plainMaterial({ color: new THREE.Color('#e9ebef'), metalness: 1, roughness: 0.1 }, idx, 'rimm');
    const rim = new THREE.Mesh(G.hatRim, rimMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = -0.008;
    hat.add(rim);
    if (h.neon) {
      const neon = new THREE.Mesh(G.hatNeon, new THREE.MeshBasicMaterial({ color: new THREE.Color(h.neon).multiplyScalar(2.2) }));
      neon.rotation.x = Math.PI / 2;
      neon.scale.set(1, 1, 0.6);
      neon.position.y = -0.03;
      hat.add(neon);
    }
    const knob = new THREE.Mesh(G.knob, plainMaterial({ color: new THREE.Color('#e9ebef'), roughness: 0.12, metalness: 1 }, idx, 'knobm'));
    knob.position.y = 0.48;
    hat.add(knob);
    root.add(hat);
  }
  // 背上斜背一把长刀：刀柄从肩后露出来，抛光钢刀身斜着过背，比机器人还长
  if (def.sword) {
    const s = new THREE.Group();
    s.position.set(...(def.sword.at || [-0.62, 0.78, -0.75]));
    s.rotation.set(def.sword.rot ? def.sword.rot[0] : 0.42, 0, def.sword.rot ? def.sword.rot[1] : 0.75);
    s.scale.setScalar(def.sword.scale || 1);
    const steel = plainMaterial({ color: new THREE.Color('#e4e7ec'), metalness: 1, roughness: 0.1, clearcoat: 0.4, clearcoatRoughness: 0.05 }, idx, 'steel');
    const blade = new THREE.Mesh(G.katana, steel);
    const grip = new THREE.Mesh(G.grip, plainMaterial({ map: wrapTexture(), roughness: 0.65 }, idx, 'gripw'));
    grip.position.y = 0.32;
    const guard = new THREE.Mesh(G.guard, plainMaterial({ color: new THREE.Color('#c9a456'), metalness: 1, roughness: 0.26 }, idx, 'brass'));
    guard.position.y = 0.0;
    const cap = new THREE.Mesh(G.knob, plainMaterial({ color: new THREE.Color('#e9ebef'), metalness: 1, roughness: 0.12 }, idx, 'knobm'));
    cap.position.y = 0.64;
    s.add(blade, grip, guard, cap);
    root.add(s);
  }
  root.scale.setScalar(def.r);
  root.userData.face = screenMat.userData.face;
  root.userData.def = def;
  return root;
}
