// 机器人堆的“剧本”：尺寸、目标落点、出场时间、外观、表情、最终朝向
// 坐标：x 向右，y 向上，z 朝镜头；地面 y = 0。高度由物理决定（落在地上或别的机器人身上）
// expr: 0 关屏 1 圆点眼 2 开心弧 3 困 4 眨眼 5 爱心 6 加载圈 7 点阵「开始」 8 惊讶 9 圆点眼+微笑 10 >< 眯眼
// fallExpr: 掉落途中的表情；看不见脸的几个（背对 / 侧躺）只给机身体积，不让半张黑屏在堆里露缝
// face.to: 'cam' 看镜头 / 'title' 看标题 / 'btn' 看按钮 / 'up' 仰面；yaw/pitch/roll 为附加偏转（度）

const W = '#eaf4ff'; // 冷白光
const Y = '#ffd34d'; // 信号黄光
const C = '#5ff0ff'; // 青色霓虹
const M = '#ff6ad5'; // 品红霓虹

const R = (o) => ({ v: [0, 0, 0], spin: [0.5, 0.2, 0.35], ...o });

// 平铺成一排（照 matchball）：前排从左前方的大个子一路排到右后方，后面再一排；彼此留空，只在画面里前后挡住一点。
// 开场：从右上角排成一串掉下来（要滚得最远的先掉），一落地就被推一把滚向自己的位置（tx, tz），起步快、匀减速停住。
// drop 由离线物理校准过（每台都正好停在 tx, tz，中途不卡）。cr = 碰撞半径（斗笠、长刀伸出球外，算大一点，免得穿模）
export const ROBOTS = [
  R({ name: 'A', r: 1.15, cr: 1.472, tx: 0.6, tz: 6.0, drop: [10.85, 8, 4.55], v: [-0.5, 0, 0], t: 0, spin: [0.3, 0.1, 0.4], finish: 'white', expr: 11, mood: 'cool', glow: C, sword: { at: [-0.95, 1.4, -0.95], rot: [0.1, 0.55], scale: 0.95 }, hat: { kind: 'steel', neon: '#3d8bff', tiltZ: 0.16 }, face: { to: 'cam', yaw: -8, pitch: 5, roll: -4 } }),
  R({ name: 'S', r: 0.62, cr: 0.732, tx: 2.6, tz: 7.6, drop: [11.26, 13.4, 6.42], v: [-0.5, 0, 0], t: 0, spin: [0.3, 0.1, 0.4], finish: 'yellow', expr: 11, mood: 'open', glow: W, sword: { at: [-0.45, 1.15, -0.8], rot: [0.3, 0.85], scale: 0.95 }, face: { to: 'cam', yaw: 18, pitch: 12, roll: -6 } }),
  R({ name: 'B', r: 1.22, cr: 1.22, tx: 4.4, tz: 4.8, drop: [11.47, 16.1, 5.32], v: [-0.5, 0, 0], t: 0, spin: [0.3, 0.1, 0.4], finish: 'yellow', expr: 11, mood: 'happy', glow: W,  face: { to: 'cam', yaw: 6, pitch: 14, roll: 4 } }),
  R({ name: 'C', r: 1.1, cr: 1.1, tx: 7.0, tz: 5.0, drop: [12.25, 21.5, 3.88], v: [-0.5, 0, 0], t: 0, spin: [0.3, 0.1, 0.4], finish: 'graphite', expr: 11, mood: 'sleepy', glow: W,  face: { to: 'cam', yaw: -18, pitch: 10, roll: 6 } }),
  R({ name: 'N', r: 1.0, cr: 1.28, tx: 9.4, tz: 3.8, drop: [12.7, 26.9, 4.31], v: [-0.5, 0, 0], t: 0, spin: [0.3, 0.1, 0.4], finish: 'white', expr: 11, mood: 'surprise', glow: Y, hat: { kind: 'black', neon: '#3d8bff', tiltZ: -0.14 }, face: { to: 'cam', yaw: 16, pitch: 8, roll: -3 } }),
  R({ name: 'D', r: 1.18, cr: 1.18, tx: 12.0, tz: 4.4, drop: [13.71, 32.3, 4.95], v: [-0.5, 0, 0], t: 0, spin: [0.3, 0.1, 0.4], finish: 'white', expr: 11, mood: 'wink', glow: W, ears: 'light', face: { to: 'cam', yaw: -14, pitch: 10, roll: -6 } }),
  R({ name: 'T', r: 0.72, cr: 0.72, tx: 13.9, tz: 5.9, drop: [13.86, 37.7, 5.44], v: [-0.5, 0, 0], t: 0, spin: [0.3, 0.1, 0.4], finish: 'graphite', expr: 11, mood: 'happy', glow: W,  face: { to: 'cam', yaw: 28, pitch: 14, roll: 5 } }),
  R({ name: 'P', r: 1.0, cr: 1.28, tx: 15.6, tz: 3.4, drop: [14.67, 40.4, 3.05], v: [-0.5, 0, 0], t: 0, spin: [0.3, 0.1, 0.4], finish: 'cobalt', expr: 11, mood: 'think', glow: C, hat: { kind: 'titan', tiltZ: 0.1 }, face: { to: 'cam', yaw: -24, pitch: 12, roll: -8 } }),
  R({ name: 'F', r: 1.0, cr: 1.0, tx: 2.4, tz: 1.0, drop: [10.65, 10.7, 1.38], v: [-0.5, 0, 0], t: 0, spin: [0.3, 0.1, 0.4], finish: 'white', expr: 11, mood: 'open', glow: W,  face: { to: 'cam', yaw: 38, pitch: 10, roll: 0 } }),
  R({ name: 'J', r: 0.95, cr: 0.95, tx: 5.4, tz: -1.4, drop: [11.83, 18.8, 0.68], v: [-0.5, 0, 0], t: 0, spin: [0.3, 0.1, 0.4], finish: 'white', expr: 11, mood: 'open', glow: W,  face: { to: 'cam', yaw: -48, pitch: 14, roll: 0 } }),
  R({ name: 'G', r: 1.05, cr: 1.05, tx: 7.9, tz: 0.6, drop: [12.29, 24.2, 2.43], v: [-0.5, 0, 0], t: 0, spin: [0.3, 0.1, 0.4], finish: 'white', expr: 11, mood: 'open', glow: W,  face: { to: 'cam', yaw: 150, pitch: 8, roll: 0 } }),
  R({ name: 'E', r: 1.15, cr: 1.15, tx: 10.5, tz: -0.6, drop: [13.14, 29.6, 0.48], v: [-0.5, 0, 0], t: 0, spin: [0.3, 0.1, 0.4], finish: 'graphite', expr: 11, mood: 'open', glow: W,  face: { to: 'cam', yaw: -30, pitch: 14, roll: 0 } }),
  R({ name: 'R', r: 1.02, cr: 1.02, tx: 13.2, tz: 0.2, drop: [13.94, 35, 1.03], v: [-0.5, 0, 0], t: 0, spin: [0.3, 0.1, 0.4], finish: 'white', expr: 11, mood: 'happy', glow: Y,  face: { to: 'cam', yaw: 20, pitch: 6, roll: 8 } }),
  R({ name: 'H', r: 1.0, cr: 1.0, tx: 16.2, tz: -0.6, drop: [14.88, 43.1, 1.12], v: [-0.5, 0, 0], t: 0, spin: [0.3, 0.1, 0.4], finish: 'graphite', expr: 11, mood: 'open', glow: W,  face: { to: 'cam', yaw: 115, pitch: 18, roll: 0 } }),
  R({ name: 'K', r: 0.98, cr: 0.98, tx: 17.8, tz: 1.8, drop: [14.97, 45.8, 2.39], v: [-0.5, 0, 0], t: 0, spin: [0.3, 0.1, 0.4], finish: 'white', expr: 11, mood: 'happy', glow: W,  face: { to: 'cam', yaw: -70, pitch: 22, roll: 0 } }),
];

// 镜头：主视觉 / 近景（scroll 推进）
export const CAM = {
  hero: { pos: [7.0, 5.4, 30.0], target: [7.8, 1.2, 1.5], fov: 24, anchor: [0.5, 0.73] },
  close: { pos: [2.8, 2.3, 14.3], target: [6.3, 2.0, 1.4], fov: 27.5, anchor: [0.5, 0.5] },
};
