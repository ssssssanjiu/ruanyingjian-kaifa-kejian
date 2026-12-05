/* 四件套组件：硬件串联 P17–P22 共用，保证几页之间「接龙」的画面一模一样。
   - Kit4.icon(k, size)   线描图标，描边跟随 currentColor。k：ear 耳朵 / chip 芯片 / spk 喇叭 / loop 循环箭头 / cloud 云 / you 说话
   - Kit4.app(size)       P16 结尾、P17 开头那个发光的 App 图标（同一个）
   - Kit4.bar(o)          顶部线索栏（P17 S5 → P21），固定在 left 72 / top 150，宽 1456 高 48（v11.2 往下挪，躲开新页头；用到它的页内容从 y≥224 开始）
   - Kit4.barFinal()      线索栏的「收尾样子」：四组都是正式名字、都打了勾、「主控」亮起。P19 最后一个状态、P20、P21 都是这样
   - Kit4.flow(o)         P19 全家福信号流程图。P19 S6–S7 和 P20 S0 都用它；加 class final 就是 P19 最后一个画面
   - Kit4.GROUPS / Kit4.NAMES / Kit4.GEO   四组的名字、八个主控名字、流程图坐标（画布坐标，1600×900）
   - Kit4.TICK            打勾的小图标（svg 字符串）
   位置都写死在这里。要改，只改这一个文件，几页一起变。
   配色跟着所在页的主题走，不用传参数（v12）：
     ink 页（黑底）：线索栏是细框胶囊（1.5px 半透明纸白框、黑底），图标黄、字纸白；亮起 lit = 纸白底墨黑字加一圈淡淡的白光（黄留给章）；
       打勾是黄圈墨黑勾（亮起的那组：墨黑圈黄勾）；问号是纸白圈墨黑字。
       全家福：节点是深灰面板（1px 细框、很轻的内发光），图标黄；主控是深灰面板加 2px 黄框、黄色柔光，final 时柔光慢慢呼吸；
       箭头、天线虚线纸白；名字是细框胶囊。全都不用白卡。
     paper / yellow 页：纸面配色（白卡黑边，亮起黄底加硬投影），和 v11 一样。
   第四组 v12 起叫「固件 Firmware」（装在设备里的程序）。
   v19（用户 2026-12-05）：线索栏全程只用一条、都用正式名字（P17 S5 起就是「传感器 Sensor / 主控 Controller / 执行器 Actuator / 固件 Firmware」），
   P18 不再用大白话「感知 / 计算 / 发声发光」，P19 也不再变字。原 P20 删了，主控那一屏现在接 P21（主控与 ESP32）。 */
(() => {
  const GROUPS = [
    { k: 'ear', plain: '感知', formal: '传感器 Sensor', name: '传感器', en: 'Sensor', moji: '麦克风 · BOOT 键' },
    { k: 'chip', plain: '计算', formal: '主控 Controller', name: '主控', en: 'Controller', moji: 'ESP32-C5' },
    { k: 'spk', plain: '发声发光', formal: '执行器 Actuator', name: '执行器', en: 'Actuator', moji: '圆屏 · 喇叭 · 指示灯' },
    { k: 'loop', plain: '固件', formal: '固件 Firmware', name: '固件', en: 'Firmware', moji: '我们写进去的逻辑' },
  ];
  // 八个主控名字：P19 S3 的那一串。col 是 P20 分到的列：0 单片机芯片 / 1 开发板 / 2 小电脑
  const NAMES = [
    { t: 'ESP32', col: 0, x: -240, y: -128, r: -4 },
    { t: 'Arduino', col: 1, x: -110, y: -160, r: 3 },
    { t: '树莓派', col: 2, x: 110, y: -160, r: -2 },
    { t: 'STM32', col: 0, x: 240, y: -128, r: 5 },
    { t: '51 单片机', col: 0, x: -240, y: 120, r: 3 },
    { t: 'micro:bit', col: 1, x: -110, y: 175, r: -3 },
    { t: '树莓派 Pico', col: 1, x: 110, y: 175, r: 4 },
    { t: 'Jetson', col: 2, x: 240, y: 120, r: -5 },
  ];
  // 流程图坐标（中心点）
  const GEO = {
    you: { x: 118, y: 520 },
    node: [{ x: 330, y: 520 }, { x: 800, y: 520 }, { x: 1270, y: 520 }],   // 传感器 / 主控 / 执行器
    prog: { x: 900, y: 508 },        // 主控里面的小循环圈
    tag: [{ x: 545, y: 520 }, { x: 1055, y: 520 }],   // ES8311「翻译」
    cloud: { x: 800, y: 290 },
    route: 'M118 520 H800 V268 V520 H1270',   // 光点路线：你说话 → 麦克风 → ES8311 → 主控 → 云 → 主控 → ES8311 → 执行器
  };

  const P = 'fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';
  const ICONS = {
    ear: '<path d="M14 20C14 11.5 19.5 6 26 6s11 5.6 11 12.2c0 6-3.6 8.2-5.8 11-2.1 2.6-1.4 6.4-5.2 9.6C22 42 16.8 40.6 15.8 36.4"/><path d="M21 19.6c0-4 2.6-6.4 5.8-6.4 3.1 0 5.1 2.6 4.6 5.6-.5 2.9-3.4 3.4-4.4 6.2"/>',
    chip: '<rect x="13" y="13" width="22" height="22" rx="3"/><rect x="19" y="19" width="10" height="10" rx="1.6"/><path d="M19 7v6M24 7v6M29 7v6M19 35v6M24 35v6M29 35v6M7 19h6M7 24h6M7 29h6M35 19h6M35 24h6M35 29h6"/>',
    spk: '<path d="M8 19h7l10-8v26l-10-8H8z"/><path d="M31 18.5a8 8 0 0 1 0 11"/><path d="M35.5 13.5a14.5 14.5 0 0 1 0 21"/>',
    loop: '<path d="M37 21A13.5 13.5 0 0 0 13.4 14.6"/><path d="M12.4 8.4v6.6H19"/><path d="M11 27a13.5 13.5 0 0 0 23.6 6.4"/><path d="M35.6 39.6V33H29"/>',
    cloud: '<path d="M14.5 35h21a7.5 7.5 0 0 0 .6-15 10.5 10.5 0 0 0-20.2-2.4A8.6 8.6 0 0 0 14.5 35z"/>',
    you: '<path d="M10 12h28a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H22l-8 6v-6h-4a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z"/><path d="M15 23h2M21 20v6M25 18v10M29 21v4M33 22v2"/>',
  };
  // sw：描边粗细（48 格坐标里的值），图标画得很大时调细
  const icon = (k, size = 32, sw) => `<svg class="k4-svg" viewBox="0 0 48 48" width="${size}" height="${size}" ${sw ? P.replace('stroke-width="2.4"', `stroke-width="${sw}"`) : P} aria-hidden="true">${ICONS[k] || ''}</svg>`;
  const TICK = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle class="tk-c" cx="12" cy="12" r="11" fill="#7cd992"/><path class="tk-p" d="M7 12.4l3.2 3.2L17.2 9" fill="none" stroke="#111" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const app = (size = 120) => `<svg class="k4-app" viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true"><rect width="120" height="120" rx="28" fill="#f5c400"/><rect x="1.5" y="1.5" width="117" height="117" rx="26.5" fill="none" stroke="#ffe27a" stroke-width="3" opacity=".7"/><path d="M33 72V48M47 82V38M61 76V44M75 68V52M89 62v-4" stroke="#111" stroke-width="8" stroke-linecap="round"/></svg>`;

  /* 线索栏。o.names：'plain' 大白话 / 'formal' 正式名字 / [s1,s2,s3,s4] 在这几个状态各自变字成正式名字（P19 用）
     o.at：[a1..a4] 每组的 data-at 串，比如 ['3-7:lit 8:done', ...]；可用的 class：lit 变金 / done 打勾 / q 打问号 / dim 降到 25%
     o.in：整条出现的状态（不写 = 一直在）；o.cls：每组额外的 class；o.barCls：整条额外的 class */
  function bar(o = {}) {
    const names = o.names || 'plain', at = o.at || [];
    let h = `<div class="k4bar${o.barCls ? ' ' + o.barCls : ''}"${o.in != null ? ` data-in="${o.in}"` : ''}>`;
    GROUPS.forEach((g, i) => {
      const label = Array.isArray(names)
        ? `<span class="k4-n swap wide" data-swap="${names[i]}"><b>${g.plain}</b><b>${g.formal}</b></span>`
        : `<span class="k4-n">${names === 'formal' ? g.formal : g.plain}</span>`;
      h += `<div class="k4 k4-${g.k}${o.cls ? ' ' + o.cls : ''}" data-k="${i}"${at[i] ? ` data-at="${at[i]}"` : ''}>` +
        `<i class="k4-ic">${icon(g.k, 30)}</i>${label}<i class="k4-q">?</i><i class="k4-ok">${TICK}</i></div>`;
    });
    return h + '</div>';
  }

  /* 全家福流程图。o.cls：加在 .kf 上的 class（P20 S0 传 'final'）；o.at：.kf 的 data-at（P19 传 '7:final'）；o.in：出现的状态 */
  function flow(o = {}) {
    const G = GEO, n = G.node;
    const arrow = (x1, x2, y, k) => `<path class="kf-arr" data-k="${k}" d="M${x1} ${y} H${x2}" marker-end="url(#kfHead)"/>`;
    let svg = `<svg class="kf-lines" viewBox="0 0 1600 900" width="1600" height="900" aria-hidden="true"><defs><marker id="kfHead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path class="kf-head" d="M0 0L10 5L0 10z" fill="#f5c400"/></marker></defs>` +
      arrow(G.you.x + 46, n[0].x - 124, 520, 0) + arrow(n[0].x + 124, n[1].x - 156, 520, 1) + arrow(n[1].x + 156, n[2].x - 124, 520, 2) +
      `<path class="kf-ant" d="M800 434 V336"/><path class="kf-route" d="${G.route}"/></svg>`;
    let h = `<div class="kf${o.cls ? ' ' + o.cls : ''}"${o.at ? ` data-at="${o.at}"` : ''}${o.in != null ? ` data-in="${o.in}"` : ''}>${svg}`;
    h += `<div class="kf-you" style="left:${G.you.x}px;top:${G.you.y}px">${icon('you', 46)}<span>你说话</span></div>`;
    h += `<div class="kf-cloud" style="left:${G.cloud.x}px;top:${G.cloud.y}px">${icon('cloud', 150, 1.1)}<span>大模型</span></div>`;
    h += `<span class="kf-antl" style="left:812px;top:404px">天线 Wi-Fi 6</span>`;
    G.tag.forEach((t, i) => { h += `<span class="kf-tag" data-k="${i}" style="left:${t.x}px;top:${t.y}px">ES8311 · 翻译</span>`; });
    [0, 1, 2].forEach((i) => {
      const g = GROUPS[i], c = n[i];
      h += `<div class="kf-node${i === 1 ? ' kf-mcu' : ''}" data-k="${i}" style="left:${c.x}px;top:${c.y}px">` +
        `<i class="kf-ic">${icon(g.k, 44)}${i === 2 ? '<i class="kf-face"><b></b></i>' : ''}</i><b class="kf-t">${g.name}</b><small>${g.moji}</small>` +
        (i === 1 ? `<span class="kf-prog">${icon('loop', 34)}<em>固件</em></span>` : '') + `</div>`;
    });
    NAMES.forEach((m, i) => { h += `<span class="kf-name" data-n="${i}" style="--x:${m.x}px;--y:${m.y}px;--r:${m.r}deg;--i:${i}">${m.t}</span>`; });
    return h + '</div>';
  }

  const css = `
.k4bar { position: absolute; left: 72px; top: 150px; width: 1456px; height: 48px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; z-index: 3; }
.pg .k4, .k4 { position: relative; display: flex; align-items: center; gap: 12px; height: 48px; padding: 0 16px 0 12px; border-radius: 24px; border: 1px solid rgba(243, 239, 230, .3); background: rgba(21, 19, 15, .92); color: var(--fg-2); font-size: 24px; white-space: nowrap; transition-property: opacity, translate, scale, rotate, color, background-color, border-color; transition-duration: var(--t-focus); transition-timing-function: var(--ez); }
.k4-ic { display: flex; flex: none; width: 30px; height: 30px; font-style: normal; }
.k4-n { flex: 1; min-width: 0; }
.k4-n b { font-weight: 600; }
.k4.lit { color: var(--gold); border-color: var(--gold); background: rgba(245, 196, 0, .14); }
.k4-ok, .k4-q { position: absolute; right: 12px; top: 50%; margin-top: -11px; width: 22px; height: 22px; display: flex; font-style: normal; opacity: 0; scale: 1.4; rotate: -6deg; transition: opacity var(--t-stamp), scale var(--t-stamp) cubic-bezier(.3, 1.4, .5, 1), rotate var(--t-stamp); }
.k4-q { border-radius: 50%; background: var(--red); color: #111; font: 700 16px/22px var(--k-latin); justify-content: center; }
.k4.done .k4-ok, .k4.q .k4-q { opacity: 1; scale: 1; rotate: 0deg; }
.k4.done.q .k4-q { opacity: 0; }

.kf { position: absolute; inset: 0; pointer-events: none; }
.kf > * { transition-property: opacity, translate, scale, rotate; transition-duration: var(--t-focus); transition-timing-function: var(--ez); }
.kf-lines { position: absolute; left: 0; top: 0; overflow: visible; }
.kf-arr { fill: none; stroke: var(--gold); stroke-width: 3; }
.kf-ant { fill: none; stroke: rgba(243, 239, 230, .6); stroke-width: 2.4; stroke-dasharray: 8 8; }
.kf-route { fill: none; stroke: none; }
.kf-you, .kf-cloud { position: absolute; transform: translate(-50%, -50%); display: flex; flex-direction: column; align-items: center; gap: 4px; color: var(--fg-2); font-size: 20px; }
.kf-cloud { color: var(--fg); }
.kf-cloud { width: 150px; height: 150px; display: block; }
.kf-cloud svg { position: absolute; inset: 0; }
.kf-cloud span { position: absolute; left: 50%; top: 61%; transform: translate(-50%, -50%); font-size: 22px; color: var(--fg); white-space: nowrap; }
.kf-antl { position: absolute; transform: translateY(-50%); font-size: 20px; color: var(--fg-2); white-space: nowrap; }
.kf-tag { position: absolute; transform: translate(-50%, -50%); padding: 4px 14px; border-radius: 999px; border: 1px solid rgba(243, 239, 230, .55); background: var(--ink); color: var(--fg); font-size: 20px; white-space: nowrap; }
.kf-node { position: absolute; transform: translate(-50%, -50%); width: 248px; height: 140px; border: 1.5px solid rgba(243, 239, 230, .55); border-radius: 18px; background: var(--panel); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; }
.kf-node .kf-ic { position: relative; display: flex; color: var(--gold); font-style: normal; }
.kf-node .kf-t { font-size: 30px; font-weight: 700; line-height: 1.2; }
.kf-node small { font-size: 20px; color: var(--fg-2); }
.kf-mcu { width: 312px; height: 172px; border: 3px solid var(--gold); }
.kf-mcu .kf-t { font-size: 34px; }
.kf-prog { transition: opacity var(--t-focus) var(--ez); position: absolute; left: ${GEO.prog.x - GEO.node[1].x + 156}px; top: ${GEO.prog.y - GEO.node[1].y + 86}px; transform: translate(-50%, -50%); display: flex; flex-direction: column; align-items: center; color: var(--gold); }
.kf-prog em { font-style: normal; font-size: 20px; color: var(--fg); margin-top: 2px; }
.kf-face { position: absolute; right: -40px; top: 2px; width: 40px; height: 40px; border-radius: 50%; border: 2px solid var(--gold); font-style: normal; }
.kf-face b { position: absolute; left: 9px; right: 9px; bottom: 9px; height: 10px; border: 2.5px solid var(--gold); border-top: 0; border-radius: 0 0 12px 12px; opacity: 0; scale: .4; transition: opacity 220ms, scale 220ms cubic-bezier(.3, 1.4, .5, 1); }
.kf-face::before, .kf-face::after { content: ''; position: absolute; top: 11px; width: 5px; height: 5px; border-radius: 50%; background: var(--gold); opacity: 0; transition: opacity 220ms; }
.kf-face::before { left: 10px; } .kf-face::after { right: 10px; }
.kf-node.smile .kf-face b, .kf-node.smile .kf-face::before, .kf-node.smile .kf-face::after { opacity: 1; scale: 1; }
.kf-name { position: absolute; left: ${GEO.node[1].x}px; top: ${GEO.node[1].y}px; translate: -50% -50%; padding: 6px 18px; border-radius: 999px; border: 1.5px solid var(--gold); background: rgba(13, 12, 10, .92); color: var(--gold-2); font: 600 26px/1.3 var(--k-latin); white-space: nowrap; opacity: 0; scale: .5; transition: opacity var(--t-fly) var(--ez), translate var(--t-fly) var(--ez), scale var(--t-fly) var(--ez), rotate var(--t-fly) var(--ez); transition-delay: calc(var(--i, 0) * 60ms); }
/* P19 最后一个画面 = P20 S0：别的都降到 25%，主控聚焦放大，八个名字散在四周 */
.kf.final > .kf-lines, .kf.final > .kf-you, .kf.final > .kf-cloud, .kf.final > .kf-antl, .kf.final > .kf-tag, .kf.final > .kf-node:not(.kf-mcu) { opacity: .25; }
.kf.final > .kf-mcu { scale: 1.04; box-shadow: 0 0 0 10px rgba(245, 196, 0, .1); }
.kf.final .kf-prog { opacity: .25; }
.kf.final > .kf-name { opacity: 1; scale: 1; translate: calc(-50% + var(--x)) calc(-50% + var(--y)); rotate: var(--r); }
/* v11.2 纸面 / 黄底主题 */
.pg.t-paper .k4, .pg.t-yellow .k4 { background: #fff; border: 2px solid var(--blk); color: var(--blk); }
.pg.t-paper .k4.lit, .pg.t-yellow .k4.lit { background: var(--yel); color: var(--blk); border-color: var(--blk); box-shadow: 4px 4px 0 var(--blk); }
.pg.t-paper .kf-arr, .pg.t-yellow .kf-arr { stroke: var(--blk); }
.pg.t-paper .kf-ant, .pg.t-yellow .kf-ant { stroke: rgba(11, 11, 13, .55); }
.pg.t-paper .kf-tag, .pg.t-yellow .kf-tag { background: var(--blk); color: var(--yel); border-color: var(--blk); }
/* 收尾画面里小标签压在箭头上：不能用透明度降暗（底下的线会透出来），换成不透明的降暗色（= 25% 叠在纸色上） */
.pg.t-paper .kf > .kf-tag { transition-property: opacity, translate, scale, rotate, background-color, border-color, color; }
.pg.t-paper .kf.final > .kf-tag { opacity: 1; background: #bab8b4; border-color: #bab8b4; color: #f4e6b1; }
.pg.t-paper .kf-node, .pg.t-yellow .kf-node { background: #fff; border: 2px solid var(--blk); box-shadow: 6px 6px 0 var(--blk); }
.pg.t-paper .kf-node .kf-ic, .pg.t-paper .kf-prog, .pg.t-yellow .kf-node .kf-ic, .pg.t-yellow .kf-prog { color: var(--blk); }
.pg.t-paper .kf-mcu, .pg.t-yellow .kf-mcu { background: var(--yel); border: 3px solid var(--blk); }
.pg.t-paper .kf-face, .pg.t-paper .kf-face b { border-color: var(--blk); }
.pg.t-paper .kf-face::before, .pg.t-paper .kf-face::after { background: var(--blk); }
.pg.t-paper .kf-name, .pg.t-yellow .kf-name { background: var(--blk); color: var(--yel); border-color: var(--blk); }
.pg.t-paper .kf.final > .kf-mcu { box-shadow: 6px 6px 0 var(--blk), 0 0 0 10px rgba(245, 196, 0, .35); }
/* v12 黑底（ink）主题：只用墨黑、纸白、黄三色 */
.pg.t-ink .k4 { background: var(--blk); border: 1.5px solid var(--line-2); color: var(--fg); transition-property: opacity, translate, scale, rotate, color, background-color, border-color, box-shadow; }
.pg.t-ink .k4-ic { color: var(--yel); transition: color var(--t-focus) var(--ez); }
.pg.t-ink .k4.lit { background: var(--paper); border-color: var(--paper); color: var(--blk); box-shadow: 0 0 0 5px rgba(244, 242, 236, .08), 0 0 26px rgba(244, 242, 236, .2); }
.pg.t-ink .k4.lit .k4-ic { color: var(--blk); }
.pg.t-ink .tk-c { fill: var(--yel); } .pg.t-ink .tk-p { stroke: var(--blk); }
.pg.t-ink .k4.lit .tk-c { fill: var(--blk); } .pg.t-ink .k4.lit .tk-p { stroke: var(--yel); }
.pg.t-ink .k4-q { background: var(--fg); color: var(--blk); }
.pg.t-ink .kf-arr { stroke: var(--fg); stroke-width: 2.5; }
.pg.t-ink .kf-head { fill: var(--fg); }
.pg.t-ink .kf-ant { stroke: rgba(244, 242, 236, .55); }
.pg.t-ink .kf-tag { background: var(--blk); border: 1.5px solid var(--line-2); color: var(--fg-2); }
.pg.t-ink .kf-node { background: var(--panel); border: 1px solid var(--line-2); box-shadow: inset 0 0 28px rgba(244, 242, 236, .04); }
.pg.t-ink .kf-node .kf-ic { color: var(--yel); }
.pg.t-ink .kf-mcu { background: var(--panel); border: 2px solid var(--yel); color: var(--fg); box-shadow: inset 0 0 40px rgba(245, 196, 0, .1), 0 0 0 8px rgba(245, 196, 0, .07), 0 0 44px rgba(245, 196, 0, .2); }
.pg.t-ink .kf-mcu .kf-ic, .pg.t-ink .kf-prog { color: var(--yel); }
.pg.t-ink .kf-prog em { color: var(--fg); }
.pg.t-ink .kf-mcu small { color: var(--fg-2); }
.pg.t-ink .kf-mcu::before { content: ''; position: absolute; inset: 0; border-radius: inherit; box-shadow: 0 0 0 14px rgba(245, 196, 0, .1), 0 0 70px 10px rgba(245, 196, 0, .32); opacity: 0; transition: opacity var(--t-focus) var(--ez); pointer-events: none; }
.pg.t-ink .kf.final > .kf-mcu { box-shadow: inset 0 0 40px rgba(245, 196, 0, .1), 0 0 0 8px rgba(245, 196, 0, .07), 0 0 44px rgba(245, 196, 0, .2); }
.pg.t-ink .kf.final > .kf-mcu::before { opacity: 1; }
.pg.t-ink.cur .kf.final > .kf-mcu::before { animation: k4breath 3.6s ease-in-out infinite; }
@keyframes k4breath { 0%, 100% { opacity: .45; } 50% { opacity: 1; } }
.pg.t-ink .kf-name { background: var(--blk); border: 1.5px solid var(--line-2); color: var(--fg); }
/* 收尾画面：小标签压在箭头上，不能用透明度降暗（底下的线会透出来），换成不透明的降暗色 */
.pg.t-ink .kf > .kf-tag { transition-property: opacity, translate, scale, rotate, background-color, border-color, color; }
.pg.t-ink .kf.final > .kf-tag { opacity: 1; border-color: rgba(244, 242, 236, .1); color: rgba(244, 242, 236, .24); }
`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const barFinal = () => bar({ names: 'formal', at: ['0:done', '0:done lit', '0:done', '0:done'] });
  window.Kit4 = { icon, app, bar, barFinal, flow, GROUPS, NAMES, GEO, TICK };
})();
