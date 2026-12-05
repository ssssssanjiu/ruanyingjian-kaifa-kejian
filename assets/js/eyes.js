// grokbot 式表情：每只眼是一颗胶囊，靠形状变化出表情（没有嘴）。
// 每种心情给出两只眼的位置、大小和眼皮；看的方向、眨眼在上面叠加。写进屏幕着色器的 uEyeL / uEyeR / uLidL / uLidR。
export const MOODS = {
  open:     { y: 0.04, w: 0.125, h: 0.235, top: 0, bot: 0, slant: 0, gap: 0.29 },
  happy:    { y: 0.08, w: 0.138, h: 0.215, top: 0, bot: 0.62, slant: 0, gap: 0.29 },
  content:  { y: 0.03, w: 0.145, h: 0.07, top: 0, bot: 0, slant: 0, gap: 0.29 },
  sleepy:   { y: -0.02, w: 0.13, h: 0.205, top: 0.56, bot: 0, slant: 0, gap: 0.29 },
  cool:     { y: 0.03, w: 0.138, h: 0.195, top: 0.42, bot: 0.1, slant: 0.42, gap: 0.28 },
  sad:      { y: 0.01, w: 0.125, h: 0.205, top: 0.32, bot: 0, slant: -0.4, gap: 0.29 },
  surprise: { y: 0.05, w: 0.145, h: 0.265, top: 0, bot: 0, slant: 0, gap: 0.31 },
  think:    { y: 0.1, w: 0.116, h: 0.19, top: 0.14, bot: 0, slant: 0.1, gap: 0.27, lx: 0.55, ly: 0.75 },
  shut:     { y: -0.02, w: 0.14, h: 0.022, top: 0, bot: 0, slant: 0, gap: 0.29 },
};
// 一只眼一种心情（挤眼 = 左 happy 右 open）
export const FACES = {
  wink: ['happy', 'open'],
};
const EYE_S = 0.86, GAP_S = 0.92; // 整体小一圈（宽高 ×0.86，两眼间距 ×0.92）
function eye(m, side, look, blink, e, l) {
  const lx = look.x + (m.lx || 0), ly = look.y + (m.ly || 0);
  const grow = 1 + 0.1 * lx * side; // 看向哪边，那边的眼睛稍大一点（近大远小）
  const h = m.h + (0.016 - m.h) * blink;
  e.set(side * m.gap * GAP_S + lx * 0.08, m.y + ly * 0.055 - 0.01 * blink, m.w * grow * EYE_S, h * (0.96 + 0.04 * grow) * EYE_S);
  l.set(m.top * (1 - blink), m.bot * (1 - blink), 0, side * m.slant);
}
export function writeFace(u, mood, look, blink) {
  const pair = FACES[mood] || [mood, mood];
  eye(MOODS[pair[0]] || MOODS.open, -1, look, blink, u.uEyeL.value, u.uLidL.value);
  eye(MOODS[pair[1]] || MOODS.open, 1, look, blink, u.uEyeR.value, u.uLidR.value);
}

// 全屏那一下要用弹簧在两种表情之间过渡：先把目标参数算到数组里（左眼 7 个 + 右眼 7 个），再写进着色器
const _e = { set(x, y, w, h) { this.v = [x, y, w, h]; } }, _l = { set(t, b, a, s) { this.v = [t, b, a, s]; } };
export function faceParams(mood, look, blink, out) {
  const pair = FACES[mood] || [mood, mood];
  eye(MOODS[pair[0]] || MOODS.open, -1, look, blink, _e, _l);
  out[0] = _e.v[0]; out[1] = _e.v[1]; out[2] = _e.v[2]; out[3] = _e.v[3]; out[4] = _l.v[0]; out[5] = _l.v[1]; out[6] = _l.v[3];
  eye(MOODS[pair[1]] || MOODS.open, 1, look, blink, _e, _l);
  out[7] = _e.v[0]; out[8] = _e.v[1]; out[9] = _e.v[2]; out[10] = _e.v[3]; out[11] = _l.v[0]; out[12] = _l.v[1]; out[13] = _l.v[3];
  return out;
}
export function applyParams(u, a) {
  u.uEyeL.value.set(a[0], a[1], a[2], a[3]);
  u.uLidL.value.set(a[4], a[5], 0, a[6]);
  u.uEyeR.value.set(a[7], a[8], a[9], a[10]);
  u.uLidR.value.set(a[11], a[12], 0, a[13]);
}
