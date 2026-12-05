/* P21 主控与 ESP32（v19，黑底 ink）。线索栏一直在（Kit4.barFinal，「主控」亮着）。
   v19（用户 2026-12-05）：原 P20「主控三大类」的分类、芯片、开发板、小电脑，和原 P21 芯片家谱的亲戚、关系树、时间轴都删了；
   主控那一屏后面直接讲 ESP32，再「开机」接 P22。原 P20 整页删掉，这一页沿用 p21 这个 id（页码由引擎按顺序编，不会断号）。
   S0 主控 = P19 S7：全家福收尾（Kit4.flow final），主控聚焦，八个常见主控的名字散在四周。这一屏不加字。
   S1 ESP32：全家福淡掉；ESP32 从四周那颗名字的位置变黄、飞到左边深色面板的标题位，面板里逐行出（2016 / 上海乐鑫 / 自带 Wi-Fi + 蓝牙 / 常见于… / 10 亿颗）；
      右边开发板线描直接放在黑底上：铁壳子抬起来，露出的芯片亮起来，天线上方一圈圈往外发信号；下面三行字。（= 原 P21 S1）
   S2 开机：面板和线描退场；ESP32 缩小停在左边，中间出 Moji 线描卡（= P22 S0 开头的画面），光点从 ESP32 沿弧线飞到芯片的黄圈上；
      右边「认识完它的身体」+「开机」盖章。（= 原 P21 S8，去掉了缩到左边的关系树） */
(() => {
  const R = (n) => Math.round(n * 10) / 10;
  const rep = (a, step, n, fn) => Array.from({ length: n }, (_, k) => fn(R(a + k * step))).join('');
  const S = (k) => `#p21[data-s="${k}"]`;

  /* ---------- 版面（画布 1600×900；线索栏 y 150–198，内容 y≥224） ---------- */
  const MC = { x: 100, y: 252, w: 600, h: 520 };              // S1 深色面板
  const BD = { x: 810, y: 300 };                              // S1 开发板线描左上角（画的是 viewBox 0 40 720 300 那一块）
  const AN = { x: 134, y: 146 };                              // 天线正上方（线描坐标），信号一圈圈往上发
  const MJC = { x: 620, y: 320, s: 360 };                     // S2 Moji 卡（= P22 S0）；里框 336 = 420 单位 × 0.8
  const MU = .8, MIX = MJC.x + 12, MIY = MJC.y + 12;
  const CHIP = { x: R(MIX + 249 * MU), y: R(MIY + 259 * MU) };   // 芯片黄圈的中心
  // ESP32 胶囊每个状态的中心和大小。S0 = 全家福里 ESP32 那颗名字的位置（Kit4.NAMES[0]，绕着主控）
  const N0 = Kit4.NAMES[0], G1 = Kit4.GEO.node[1];
  const EP = [{ x: G1.x + N0.x, y: G1.y + N0.y, k: 1, r: N0.r }, { x: 224, y: MC.y + 72, k: 1.5, r: 0 }, { x: 384, y: 432, k: 1.08, r: 0 }];
  const ARC = { x0: 452, y0: 432, cx: 650, cy: 300, x1: CHIP.x, y1: CHIP.y };

  // Moji 线描（深色画法）：照 P22 用的那张实拍（front.jpg 裁成方形）描的轮廓，纸白线；屏幕和主板用虚线透视，芯片填黄、套一个黄圈
  const MOJI = `<svg class="p21-mjl" viewBox="0 0 420 420" aria-hidden="true"><g fill="none" stroke="#F4F2EC" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="215" cy="215" r="190" fill="#1B1B1F"/>
    <ellipse cx="252" cy="219" rx="147" ry="189" transform="rotate(5 252 219)" fill="#111113"/>
    <ellipse cx="248" cy="222" rx="118" ry="150" transform="rotate(3 248 222)" stroke-dasharray="8 8" opacity=".7"/>
    <circle cx="248" cy="232" r="88" stroke-dasharray="3 8" opacity=".45"/>
    <rect x="214" y="232" width="70" height="54" rx="6" fill="#F5C400" stroke="#0B0B0D"/><rect x="232" y="246" width="34" height="26" rx="3" stroke="#0B0B0D" opacity=".5"/>
    <circle cx="249" cy="259" r="54" stroke="#111113" stroke-width="11"/><circle cx="249" cy="259" r="54" stroke="#F5C400" stroke-width="6"/></g></svg>`;

  /* ---------- S1：开发板线描（直接画在黑底上，纸白线；中间的铁壳子会抬起来，芯片发光，天线上方发信号） ---------- */
  const wave = (r, k) => { const a0 = 218 * Math.PI / 180, a1 = 322 * Math.PI / 180;
    return `<path class="p21-wa" style="--k:${k}" d="M${R(AN.x + r * Math.cos(a0))} ${R(AN.y + r * Math.sin(a0))}A${r} ${r} 0 0 1 ${R(AN.x + r * Math.cos(a1))} ${R(AN.y + r * Math.sin(a1))}"/>`; };
  const BOARD = `<svg class="p21-bsv" viewBox="0 40 720 300" aria-hidden="true">
    <defs><radialGradient id="p21glow"><stop offset="0" stop-color="#F5C400" stop-opacity=".75"/><stop offset=".45" stop-color="#F5C400" stop-opacity=".22"/><stop offset="1" stop-color="#F5C400" stop-opacity="0"/></radialGradient></defs>
    <g class="p21-wvs" fill="none" stroke="#F5C400" stroke-width="3" stroke-linecap="round">${wave(20, 0)}${wave(38, 1)}${wave(56, 2)}</g>
    <g fill="none" stroke="#F4F2EC" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="600" y="192" width="44" height="48" rx="5" fill="#1A1A1E"/><path d="M612 206H632M612 226H632" opacity=".5"/>
    <rect x="60" y="146" width="560" height="140" rx="12" fill="#1A1A1E"/>
    <rect x="96" y="154" width="470" height="14" rx="3" opacity=".5"/><rect x="96" y="264" width="470" height="14" rx="3" opacity=".5"/>
    <path d="${rep(106, 21.5, 22, (x) => `M${x} 159.5v3M${x} 269.5v3`)}" stroke-width="4" opacity=".75"/>
    <rect x="556" y="182" width="18" height="18" rx="3"/><circle cx="565" cy="191" r="3.5"/>
    <rect x="556" y="232" width="18" height="18" rx="3"/><circle cx="565" cy="241" r="3.5"/>
    <rect x="466" y="198" width="36" height="36" rx="3" opacity=".55"/><rect x="420" y="222" width="22" height="14" rx="2" opacity=".55"/>
    <rect x="100" y="178" width="282" height="76" rx="4" fill="#26262B"/>
    <path class="p21-ant" d="M116 194V238M116 194H152V230H130V206H142"/>
    <circle class="p21-cg" cx="286" cy="216" r="70" fill="url(#p21glow)" stroke="none"/>
    <path d="${rep(270, 10, 4, (x) => `M${x} 192v-6M${x} 240v6`)}${rep(200, 10, 4, (y) => `M262 ${y}h-6M310 ${y}h6`)}" opacity=".85"/>
    <rect x="262" y="192" width="48" height="48" rx="4" fill="#F5C400" stroke="#0B0B0D"/><rect x="273" y="203" width="26" height="26" rx="2" stroke="#0B0B0D" opacity=".5"/>
    <rect x="330" y="196" width="14" height="9" rx="2" opacity=".55"/><rect x="330" y="227" width="14" height="9" rx="2" opacity=".55"/><rect x="224" y="220" width="12" height="16" rx="2" opacity=".55"/>
    <rect class="p21-fp" x="204" y="184" width="166" height="64" rx="5" stroke-dasharray="6 6"/>
    <g class="p21-shd"><rect x="204" y="184" width="166" height="64" rx="5" fill="#B9B7B0" stroke="#F4F2EC"/><path d="M222 202H290M222 216H344M222 229H318" stroke="#77756F" stroke-width="5"/></g>
    <path class="p21-lift" pathLength="1" d="M222 158V134M287 158V128M352 158V134" stroke-width="2.5"/></g></svg>`;
  const roll = (d, i) => `<span class="p21-dg" style="--v:${10 + +d};--i:${i}"><span class="p21-dst">${'01234567890123456789'.split('').map((c) => `<b>${c}</b>`).join('')}</span></span>`;

  /* ---------- HTML ---------- */
  let html = Kit4.barFinal() + Kit4.flow({ cls: 'final' });
  // S1：深色面板 + 开发板线描（不带卡）
  html += `<div class="p21-mc">
  <b class="p21-mi p21-yr" style="--d:0">2016</b>
  <p class="p21-mi p21-mk1" style="--d:0">上海乐鑫 Espressif</p>
  <p class="p21-mi p21-sig" style="--d:1"><span>自带 Wi-Fi + 蓝牙</span><i></i></p>
  <p class="p21-mi p21-use" style="--d:3">常见于智能插座、智能灯、AI 小盒子</p>
  <i class="p21-mi p21-hr" style="--d:4"></i>
  <div class="p21-mi p21-st" style="--d:5"><b><em aria-label="10">${'10'.split('').map(roll).join('')}<i class="p21-ul"></i></em>亿颗</b><span>乐鑫联网芯片<br>2014 到 2023 年</span></div>
</div>
<div class="p21-bd">${BOARD}
  <p class="p21-bt">网上几十块钱买到的是开发板</p>
  <p class="p21-bt p21-b2">真正的<em>芯片</em>藏在这个铁壳子里</p>
  <p class="p21-bt p21-b3">Moji 用的就是 ESP32 家族的一员</p>
</div>`;
  // ESP32：主角，三个状态都在（S0 藏着，S1 起出来）
  html += `<div class="p21-esp"><span class="p21-pl p21-ep">ESP32</span></div>`;
  // S2：Moji 线描卡、弧线和光点、一句话 + 章
  html += `<div class="p21-mj"><div class="p21-mji">${MOJI}</div></div>
<svg class="p21-arc" viewBox="0 0 1600 900" aria-hidden="true"><path class="p21-arcp" pathLength="1" d="M${ARC.x0} ${ARC.y0}Q${ARC.cx} ${ARC.cy} ${ARC.x1} ${ARC.y1}"/></svg>
<i class="p21-dot"></i><i class="p21-pulse" style="left:${CHIP.x}px;top:${CHIP.y}px"></i>
<p class="p21-c6">认识完它的身体</p>
<div class="p21-stp"><b>开机</b></div>`;

  /* ---------- CSS ---------- */
  const pos = EP.map((p, s) => `${S(s)} .p21-esp{translate:${R(p.x)}px ${R(p.y)}px;scale:${p.k};rotate:${p.r}deg}`).join('\n');
  const css = `
/* —— S0：全家福收尾（kit4 管样子），S1 起淡掉 —— */
#p21 .kf { transition: opacity 360ms var(--ez); }
#p21:not([data-s="0"]) .kf { opacity: 0; }

/* —— 主角 ESP32：黄底墨黑字 —— */
#p21 .p21-esp { position: absolute; left: 0; top: 0; z-index: 8; display: flex; transform-origin: 0 0; opacity: 1;
  transition: translate 640ms var(--ez-out), scale 640ms var(--ez-out), rotate 640ms var(--ez-out), opacity 320ms var(--ez); }
${S(0)} .p21-esp { opacity: 0; }
${S(2)} .p21-esp { transition-delay: 120ms; }
#p21 .p21-pl { position: relative; display: inline-block; padding: 4px 14px; border: 1.5px solid var(--line-2); border-radius: 999px; background: var(--blk); color: var(--fg); font: 600 24px/1.3 var(--k-latin); white-space: nowrap; }
#p21 .p21-ep { translate: -50% -50%; background: var(--yel); border-color: var(--yel); color: var(--blk); }

/* —— S1 ESP32：深色面板（1px 细线框，顶上一点黄色内发光），不用纸白卡 —— */
#p21 .p21-mc { position: absolute; left: ${MC.x}px; top: ${MC.y}px; width: ${MC.w}px; height: ${MC.h}px; box-sizing: border-box; background: var(--panel); border: 1px solid var(--line-2); border-radius: 22px;
  box-shadow: inset 0 1px 0 rgba(244, 242, 236, .08), inset 0 70px 90px -60px rgba(245, 196, 0, .16); color: var(--fg); z-index: 5;
  opacity: 0; translate: 0 48px; rotate: -2.5deg; transition: opacity 300ms var(--ez), translate 680ms var(--ez-out), rotate 680ms var(--ez-out); }
${S(1)} .p21-mc { opacity: 1; translate: 0 0; rotate: 0deg; transition-delay: 120ms; }
#p21 .p21-mi { position: absolute; left: 44px; margin: 0; white-space: nowrap; opacity: 0; translate: 0 14px; transition: opacity 280ms var(--ez), translate 520ms var(--ez-out); }
${S(1)} .p21-mi { opacity: 1; translate: 0 0; transition-delay: calc(560ms + var(--d) * 110ms); }
#p21 .p21-yr { left: auto; right: 40px; top: 38px; font: 400 56px/1 var(--k-disp); letter-spacing: .02em; }
#p21 .p21-mk1 { top: 134px; font-size: 28px; line-height: 40px; color: var(--fg-2); }
/* 答案那句：黑底上的记号笔 = 字下面一道黄色粗下划线，从左往右刷出来 */
#p21 .p21-sig { top: 196px; font-size: 38px; line-height: 54px; font-weight: 600; -webkit-text-stroke: .015em currentColor; }
#p21 .p21-sig i, #p21 .p21-ul { position: absolute; left: -.04em; right: -.04em; bottom: -.14em; height: .16em; border-radius: 2px; background: var(--yel); transform-origin: 0 50%; scale: 0 1; transition: scale 520ms var(--ez-out); }
${S(1)} .p21-sig i { scale: 1 1; transition-delay: 880ms; }
${S(1)} .p21-ul { scale: 1 1; transition-delay: 2300ms; }
#p21 .p21-use { top: 300px; font-size: 28px; line-height: 40px; }
#p21 .p21-hr { top: 374px; width: 512px; height: 0; border-top: 2px dashed var(--line-2); }
#p21 .p21-st { top: 398px; display: flex; align-items: center; gap: 22px; }
#p21 .p21-st > b { display: flex; align-items: baseline; gap: 4px; font-size: 30px; font-weight: 600; -webkit-text-stroke: .015em currentColor; }
#p21 .p21-st em { position: relative; display: flex; font: 400 76px/1 var(--k-disp); font-style: normal; letter-spacing: .01em; -webkit-text-stroke: 0; }
#p21 .p21-ul { bottom: -.1em; height: .1em; }
#p21 .p21-st > span { font-size: 24px; line-height: 34px; color: var(--fg-2); }
/* 「10」两位数字滚动到位 */
#p21 .p21-dg { display: inline-block; height: 1em; overflow: hidden; }
#p21 .p21-dst { display: flex; flex-direction: column; translate: 0 0; transition: translate 1300ms cubic-bezier(.16, .84, .22, 1); }
#p21 .p21-dst b { display: block; height: 1em; line-height: 1em; font-weight: inherit; text-align: center; }
${S(1)} .p21-dst { translate: 0 calc(var(--v) * -1em); transition-delay: calc(1100ms + var(--i) * 120ms); }

/* —— S1 开发板线描：不带卡，直接在黑底上 —— */
#p21 .p21-bd { position: absolute; left: ${BD.x}px; top: ${BD.y}px; width: 720px; height: 460px; z-index: 5; color: var(--fg);
  opacity: 0; translate: 72px 0; rotate: 3deg; transition: opacity 300ms var(--ez), translate 720ms var(--ez-out), rotate 720ms var(--ez-out); }
${S(1)} .p21-bd { opacity: 1; translate: 0 0; rotate: 0deg; transition-delay: 300ms; }
#p21 .p21-bsv { position: absolute; left: 0; top: 0; width: 720px; height: 300px; overflow: visible; }
#p21 .p21-shd { transform-box: fill-box; transform-origin: 50% 50%; transition: translate 760ms var(--ez-out), rotate 760ms var(--ez-out); }
${S(1)} .p21-shd { translate: 0 -128px; rotate: -6deg; transition-delay: 1180ms; }
#p21 .p21-fp { opacity: 0; transition: opacity 300ms; }
${S(1)} .p21-fp { opacity: .55; transition-delay: 1500ms; }
#p21 .p21-lift { stroke-dasharray: 1 1; stroke-dashoffset: 1; opacity: .6; transition: stroke-dashoffset 420ms var(--ez-out); }
${S(1)} .p21-lift { stroke-dashoffset: 0; transition-delay: 1520ms; }
/* 露出来的芯片发光（呼吸）；天线上方三道信号一圈圈往外 */
#p21 .p21-cg { opacity: 0; transform-box: fill-box; transform-origin: 50% 50%; transition: opacity 500ms var(--ez); }
${S(1)} .p21-cg { opacity: 1; transition-delay: 1700ms; }
#p21.cur${S(1).slice(4)} .p21-cg { animation: p21breath 2.8s ease-in-out 2.2s infinite; }
@keyframes p21breath { 0%, 100% { scale: 1; opacity: 1; } 50% { scale: 1.18; opacity: .6; } }
#p21 .p21-ant { stroke: var(--yel); stroke-width: 2.4; opacity: .9; }
#p21 .p21-wa { opacity: 0; }
#p21.cur${S(1).slice(4)} .p21-wa { animation: p21wave 2.4s ease-out infinite; animation-delay: calc(1900ms + var(--k) * 240ms); }
@keyframes p21wave { 0% { opacity: 0; } 18% { opacity: 1; } 60%, 100% { opacity: 0; } }
#p21 .p21-bt { position: absolute; left: 60px; top: 300px; margin: 0; font-size: 28px; line-height: 40px; white-space: nowrap; color: var(--fg); opacity: 0; translate: 0 12px; transition: opacity 280ms var(--ez), translate 520ms var(--ez-out); }
#p21 .p21-b2 { top: 348px; font-weight: 600; -webkit-text-stroke: .015em currentColor; }
#p21 .p21-b3 { top: 420px; color: var(--fg-2); }
#p21 .p21-bt em { font-style: normal; color: var(--yel); }
${S(1)} .p21-bt { opacity: 1; translate: 0 0; transition-delay: 760ms; }
${S(1)} .p21-b2 { transition-delay: 1720ms; }
${S(1)} .p21-b3 { transition-delay: 2600ms; }

/* —— S2 开机：深色画框里的纸白线描（和 P22 S0 同一张；插图不算主卡，不加黄投影）—— */
#p21 .p21-mj { position: absolute; left: ${MJC.x}px; top: ${MJC.y}px; width: ${MJC.s}px; height: ${MJC.s}px; box-sizing: border-box; padding: 10px; background: var(--panel); border: 2px solid rgba(244, 242, 236, .42); border-radius: 24px; z-index: 6;
  opacity: 0; translate: 0 56px; rotate: -2.5deg; transition: opacity 300ms var(--ez), translate 720ms var(--ez-out), rotate 720ms var(--ez-out); }
${S(2)} .p21-mj { opacity: 1; translate: 0 0; rotate: 0deg; transition-delay: 260ms; }
#p21 .p21-mji { position: relative; width: 336px; height: 336px; border-radius: 14px; overflow: hidden; background: #0E0E10; }
#p21 .p21-mjl { position: absolute; inset: 0; width: 336px; height: 336px; }
#p21 .p21-mjl * { vector-effect: non-scaling-stroke; }
#p21 .p21-arc { position: absolute; left: 0; top: 0; width: 1600px; height: 900px; z-index: 7; pointer-events: none; overflow: visible; }
#p21 .p21-arcp { fill: none; stroke: var(--yel); stroke-width: 2.5; stroke-linecap: round; stroke-dasharray: 1 1; stroke-dashoffset: 1; opacity: 0; }
#p21 .p21-dot { position: absolute; left: -11px; top: -11px; width: 22px; height: 22px; box-sizing: border-box; border-radius: 50%; background: var(--yel); box-shadow: 0 0 14px 4px rgba(245, 196, 0, .55); z-index: 9; opacity: 0; pointer-events: none; }
#p21 .p21-pulse { position: absolute; width: 0; height: 0; z-index: 7; pointer-events: none; }
#p21 .p21-pulse::after { content: ''; position: absolute; left: -56px; top: -56px; width: 112px; height: 112px; box-sizing: border-box; border-radius: 50%; border: 4px solid var(--yel); opacity: 0; }
#p21 .p21-c6 { position: absolute; left: 1036px; top: 418px; margin: 0; font-size: 40px; line-height: 56px; font-weight: 600; -webkit-text-stroke: .015em currentColor; white-space: nowrap; opacity: 0; translate: 0 18px; transition: opacity 300ms var(--ez), translate 560ms var(--ez-out); }
${S(2)} .p21-c6 { opacity: 1; translate: 0 0; transition-delay: 1500ms; }
/* 盖章：黄块墨黑字，外面一圈黄色细线当章框 */
#p21 .p21-stp { position: absolute; left: 1042px; top: 508px; padding: 6px 26px 10px; background: var(--yel); color: var(--blk); border-radius: 12px; outline: 2px solid var(--yel); outline-offset: 5px; rotate: -16deg; scale: 1.6; opacity: 0;
  transition: opacity 160ms linear, scale 300ms cubic-bezier(.3, 1.4, .5, 1), rotate 300ms var(--ez-out); }
#p21 .p21-stp b { display: block; font-size: 52px; line-height: 64px; font-weight: 600; letter-spacing: .12em; -webkit-text-stroke: .02em currentColor; white-space: nowrap; }
${S(2)} .p21-stp { opacity: 1; scale: 1; rotate: -5deg; transition-delay: 1900ms; }
${pos}
`;

  Deck.page({
    id: 'p21', mod: 3, short: 'ESP32', title: '主控与 ESP32', states: 3, chain: true, theme: 'ink',
    steps: ['主控', 'ESP32', '开机'],
    html, css,
    mount(root, api) {
      const $ = (s) => root.querySelector(s);
      const EZ = 'cubic-bezier(.16,1,.3,1)';
      // S2：光点从 ESP32 沿弧线飞到 Moji 的芯片，落下时黄圈外扩一圈
      function land() {
        const T = 2600, a = .36, b = .66, A = ARC;
        const kf = [{ offset: 0, opacity: 0, transform: `translate(${A.x0}px,${A.y0}px) scale(.4)` }, { offset: a - .04, opacity: 0, transform: `translate(${A.x0}px,${A.y0}px) scale(.4)`, easing: EZ },
          { offset: a, opacity: 1, transform: `translate(${A.x0}px,${A.y0}px) scale(1)` }];
        for (let k = 1; k <= 12; k++) {
          const t0 = k / 12, t = t0 < .5 ? 2 * t0 * t0 : 1 - Math.pow(-2 * t0 + 2, 2) / 2;
          const x = (1 - t) * (1 - t) * A.x0 + 2 * (1 - t) * t * A.cx + t * t * A.x1, y = (1 - t) * (1 - t) * A.y0 + 2 * (1 - t) * t * A.cy + t * t * A.y1;
          kf.push({ offset: a + (b - a) * k / 12, opacity: 1, transform: `translate(${R(x)}px,${R(y)}px) scale(1)` });
        }
        kf.push({ offset: b + .06, opacity: 0, transform: `translate(${A.x1}px,${A.y1}px) scale(.3)` }, { offset: 1, opacity: 0, transform: `translate(${A.x1}px,${A.y1}px) scale(.3)` });
        $('.p21-dot').animate(kf, { duration: T });
        $('.p21-arcp').animate([{ strokeDashoffset: 1, opacity: 1 }, { strokeDashoffset: 1, opacity: 1, offset: a, easing: 'ease-in-out' }, { strokeDashoffset: 0, opacity: 1, offset: b },
          { strokeDashoffset: 0, opacity: 1, offset: b + .1 }, { strokeDashoffset: 0, opacity: 0 }], { duration: T });
        $('.p21-pulse').animate([{ opacity: 0, transform: 'scale(.5)' }, { opacity: 0, transform: 'scale(.5)', offset: b - .02, easing: 'ease-out' },
          { opacity: 1, transform: 'scale(1)', offset: b + .04 }, { opacity: 0, transform: 'scale(1.7)' }], { duration: T, pseudoElement: '::after' });
      }
      return {
        on(s, o) {
          if (o.instant || o.dir <= 0 || api.reduced) return;
          if (s === 2) land();
        },
      };
    },
  });
})();
