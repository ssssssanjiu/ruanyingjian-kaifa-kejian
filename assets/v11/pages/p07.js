/* P07 怎么理解。黑底主题（ink，v12）。四个状态一路变下来，中间不换页：
   S0 三张卡像发牌一样从下面一张张发上来，各带一点转角：两张深色面板（不写代码 / 不用看懂，1px 细线框），一张纸色主卡（靠「感觉」驱动，黄色硬投影）；图标纸白线描。
   S1 三张卡缩成标签框，飞到一条纸白轨道的第 2、3、1 站；轨道从左往右画出，五个站的 Anton 序号依次弹出，第 4、5 站的标签框新落下来（第 1、4 站是人做的：黄色序号、黄色细框）；
      回环从第 4 站上方弧回第 2 站，最后画。画完后一个黄色光点沿流程跑：1 → 4，绕回环到 2，再 → 4，再绕一圈，最后 → 5 停下；经过哪站，哪站亮一圈黄光，到 5 站多亮一会儿，然后从头再来。
   S2 整条轨道缩小，飞进第三列顶上那排方块后淡掉；左边长出两列（细框），三种编程方式并排，每列顶上的方块逐个点亮（人纸白、AI 黄）；
      第三列是深色面板加黄色细框，标题下面刷一道黄线；右边一栏是图例和梗图（2px 纸白边，点开全屏，不算状态）。
   S3 一整块黄色面板从下面推上来盖住画面（讲师要求的黄色），上面只排字，像一张海报（用户：图解那版「太丑」）：
      小字「编程第一次变成了」→ 大字「表达能力」一个字一个字弹上来，下面刷一道墨黑粗线 → 小字「而不是编码能力的游戏」，「编码能力」被一道线划掉、变淡。
      左上、右下各一只墨黑直角框画出来。停下来以后「表达能力」四个字隔一会儿依次轻轻跳一下。 */
(() => {
  /* ---------- 坐标（画布 1600×900；内容区 y 160–860，各状态的主体都以 y≈490 为中线） ---------- */
  // S0：两张深色面板 + 一张纸色主卡；r 是停下来的转角，fr 是发牌飞行时的起始转角
  const CARD = [
    { x: 256, y: 314, w: 296, h: 352, r: -5, fr: -28 },
    { x: 632, y: 314, w: 296, h: 352, r: 3, fr: 22 },
    { x: 1008, y: 282, w: 336, h: 400, r: -2, fr: -18 },
  ];
  const DECK = { x: 800, y: 1200 };                                        // 发牌的起点：画面下边外面
  // S1：轨道 y=T；五个站（序号圆半径 MR）；站下面挂标签框。比上一版整体放大：圆 60→76、框 248×104→256×124、字 28→32
  const T = 512, SXS = [224, 512, 800, 1088, 1376], MR = 38;
  const NW = 256, NH = 124, NY = T + MR + 28;
  const TO = [1, 2, 0];                                                     // 卡 0→第 2 站，卡 1→第 3 站，主卡→第 1 站
  const NX = SXS.map((x) => x - NW / 2);
  // 回环：从第 4 站上方起，一道平滑的弧回到第 2 站上方，箭头朝下；弧顶 y≈275，不碰任何字
  const A0 = { x: SXS[3], y: T - MR - 8 }, A1 = { x: SXS[1], y: T - MR - 10 }, AC = T - 300;
  const ARC_C = `C${A0.x} ${AC} ${A1.x} ${AC} ${A1.x} ${A1.y}`;
  const ARC = `M${A0.x} ${A0.y}${ARC_C}`;
  const HEAD = `M${A1.x - 12} ${A1.y - 14}L${A1.x} ${A1.y}L${A1.x + 12} ${A1.y - 14}`;
  // S2：三列 + 右边一栏（图例 + 梗图）
  const KX = [96, 464, 832], KW = 336, KH = 336, KY = 322;
  const SX = 1232, SW = 272, MW = SW - 4, MH = Math.round(MW * 556 / 874);
  // S1 整组缩成第三列顶上那排方块（8 个 26px，间隔 6px；列边框 1.5px + 内边距 24 / 26）
  const SQW = 8 * 26 + 7 * 6;
  const K2 = { x: KX[2] + 1.5 + 24 + SQW / 2, y: KY + 1.5 + 26 + 13 }, KS = SQW / 1408;

  /* ---------- S1 光点的路线：1 → 4，上去绕回环到 2，下来 → 4，再绕一圈，最后 2 → 5。匀速走，按路程算出到每一站的时刻 ---------- */
  const bz = (P, u) => { const v = 1 - u; return [0, 1].map((i) => v * v * v * P[0][i] + 3 * v * v * u * P[1][i] + 3 * v * u * u * P[2][i] + u * u * u * P[3][i]); };
  const ARCP = [[A0.x, A0.y], [A0.x, AC], [A1.x, AC], [A1.x, A1.y]];
  let LC = 0; for (let k = 1, p = ARCP[0]; k <= 240; k++) { const q = bz(ARCP, k / 240); LC += Math.hypot(q[0] - p[0], q[1] - p[1]); p = q; }
  const LOOP = (T - A0.y) + LC + (T - A1.y);
  const LA = SXS[3] - SXS[0], LE = SXS[3] - SXS[1], LG = SXS[4] - SXS[1], TOT = LA + LOOP + LE + LOOP + LG;
  const ROUTE = `M${SXS[0]} ${T}H${SXS[3]}V${A0.y}${ARC_C}V${T}H${SXS[3]}V${A0.y}${ARC_C}V${T}H${SXS[4]}`;
  const CYC = 9400, TRAVEL = 6800, RT0 = 2000;                             // 一圈 9.4 秒：走 6.8 秒，停在 5 站 2.6 秒；画完回环再开始
  const D12 = SXS[1] - SXS[0], D23 = SXS[2] - SXS[1];
  const EV = [[0, 0], [1, D12], [2, D12 + D23], [3, LA],
    [1, LA + LOOP], [2, LA + LOOP + D23], [3, LA + LOOP + LE],
    [1, LA + 2 * LOOP + LE], [2, LA + 2 * LOOP + LE + D23], [3, LA + 2 * LOOP + LE + LE], [4, TOT]];
  const pc = (d) => d / TOT * TRAVEL / CYC * 100, f2 = (v) => +v.toFixed(2);
  const TP = f2(pc(TOT));
  const flashKF = (m) => {
    const ps = EV.filter(([k]) => k === m).map(([, d]) => pc(d));
    const kf = ps[0] > 0 ? ['0% { opacity: 0; scale: .8; }'] : [];
    ps.forEach((p) => {
      if (m === 4) kf.push(`${f2(p - .2)}% { opacity: 0; scale: .8; }`, `${f2(p + .8)}% { opacity: 1; scale: 1; }`, '95% { opacity: 1; scale: 1; }', '100% { opacity: 0; scale: 1.15; }');
      else kf.push(`${f2(Math.max(p - .2, 0))}% { opacity: 0; scale: .8; }`, `${f2(p + .8)}% { opacity: 1; scale: 1; }`, `${f2(p + 6)}% { opacity: 0; scale: 1.4; }`);
    });
    if (m !== 4) kf.push('100% { opacity: 0; scale: 1.4; }');
    return `@keyframes p07f${m} { ${kf.join(' ')} }`;
  };

  /* ---------- 线描图标（纸白，160×120 画；主卡里的那个用墨黑） ---------- */
  const ICON = {
    keys: `<rect x="12" y="26" width="136" height="72" rx="10"/>
      ${[25.5, 44.5, 63.5, 82.5, 101.5, 120.5].map((x) => `<rect x="${x}" y="38" width="13" height="11" rx="2.5"/>`).join('')}
      ${[35, 54, 73, 92, 111].map((x) => `<rect x="${x}" y="56" width="13" height="11" rx="2.5"/>`).join('')}
      <rect x="46" y="74" width="68" height="11" rx="2.5"/>
      <path class="i-halo" d="M24 14L136 110"/><path class="i-cut" d="M24 14L136 110"/>`,
    code: `<rect x="16" y="18" width="128" height="86" rx="10"/><path d="M16 38H144"/>
      <circle class="i-dot" cx="29" cy="28" r="2.8"/><circle class="i-dot" cx="39" cy="28" r="2.8"/><circle class="i-dot" cx="49" cy="28" r="2.8"/>
      <g class="i-code" filter="url(#p07blur)"><path d="M32 54h42M44 67h58M44 80h30M82 80h22M32 93h36"/></g>`,
    wave: `<circle class="i-pulse" cx="80" cy="60" r="20"/><circle cx="80" cy="60" r="20"/><circle cx="80" cy="60" r="35" opacity=".55"/><circle cx="80" cy="60" r="50" opacity=".25"/>
      <circle class="i-core" cx="80" cy="60" r="7"/>`,
  };
  const CARDS = [['keys', '不写代码'], ['code', '不用看懂'], ['wave', '靠「感觉」驱动']];
  const STEPS = ['说出<br>你想要的感觉', 'AI 把代码写好', '看一眼效果', '不对就<br>用中文怼它改', '直到满意为止'];
  const GOLD = [0, 3];                                                       // 第 1、4 站是人做的

  /* ---------- S2 三列 ---------- */
  const COLS = [
    { t: '传统编程', s: '人想清楚<br>人写<br>人负责', q: 'hhhhhhhh' },
    { t: 'AI 辅助编程', s: '人定方案<br>AI 出草稿<br>人审核、修改、兜底', q: 'hhaaahhh' },
    { t: 'Vibe Coding', s: '人描述想要的东西<br>AI 写完你直接用<br>不好用就再骂它改', q: 'haaaaaah' },
  ];
  let qi = 0;
  const squares = (q) => `<span class="sq">${q.split('').map((c) => `<i class="${c}" style="--q:${qi++}"><b></b></i>`).join('')}</span>`;

  /* ---------- 每张卡、每个站的位置 ---------- */
  const posCss = (() => {
    let c = '';
    CARD.forEach((d, k) => {
      const m = TO[k], cx = d.x + d.w / 2, cy = d.y + d.h / 2, nx = SXS[m], ny = NY + NH / 2;
      const v = `--r:${d.r}deg; --fr:${d.fr}deg; --fx:${DECK.x - cx}px; --fy:${DECK.y - cy}px;`;
      c += `#p07 .sh.c${k} { left:${d.x}px; top:${d.y}px; width:${d.w}px; height:${d.h}px; ${v} }
#p07.s1 .sh.c${k} { left:${NX[m]}px; top:${NY}px; width:${NW}px; height:${NH}px; }
#p07 .cv.c${k} { left:${d.x}px; top:${d.y}px; width:${d.w}px; height:${d.h}px; ${v} }
#p07.s1 .cv.c${k} { transform: translate(${nx - cx}px, ${ny - cy}px) scale(.6); }
`;
    });
    NX.forEach((x, m) => { c += `#p07 .n${m} { left:${x}px; top:${NY}px; }\n#p07 .mk.m${m} { left:${SXS[m] - MR}px; }\n`; });
    KX.forEach((x, k) => { c += `#p07 .col.k${k} { left:${x}px; }\n`; });
    return c;
  })();

  Deck.page({
    id: 'p07', mod: 1, short: '怎么理解', title: '怎么理解', states: 4, lift: -12, chain: false, theme: 'ink',
    steps: ['靠感觉', '五节流程', '为什么', '表达能力'],
    html: `
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <filter id="p07blur" x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur stdDeviation="2.4"/></filter>
</defs></svg>
<div class="flow">
  <svg class="lines" viewBox="0 0 1600 900" width="1600" height="900" aria-hidden="true">
    <path class="trk draw" data-in="1" pathLength="1" style="--i:1" d="M96 ${T}H1504"/>
    <circle class="tend fx-pop" data-in="1" style="--i:1" cx="96" cy="${T}" r="6.5"/>
    <circle class="tend fx-pop" data-in="1" style="--i:7.5" cx="1504" cy="${T}" r="6.5"/>
    ${SXS.map((x, m) => `<path class="stem draw" data-in="1" pathLength="1" style="--i:${3 + m * 1.2}" d="M${x} ${T + MR}V${NY}"/>`).join('')}
    <path class="arc draw" data-in="1" pathLength="1" d="${ARC}${HEAD}"/>
    <path class="rt h" pathLength="1" d="${ROUTE}"/><path class="rt c" pathLength="1" d="${ROUTE}"/>
  </svg>
  ${SXS.map((_, m) => `<b class="mk m${m}${GOLD.includes(m) ? ' g' : ''} fx-pop" data-in="1" style="--i:${1.6 + m * 1.2}">${m + 1}</b>`).join('')}
  ${CARDS.map((_, k) => `<div class="sh c${k}${k === 2 ? ' g' : ''} fl" data-in="0" style="--i:${k}"></div>`).join('')}
  ${CARDS.map(([ic, t], k) => `<div class="cv c${k}" data-in="0" style="--i:${k}"><svg class="ic" viewBox="0 0 160 120" width="168" height="126" aria-hidden="true">${ICON[ic]}</svg><b>${t}</b></div>`).join('')}
  <div class="sh n3 g fx-down" data-in="1" style="--i:6.4"></div>
  <div class="sh n4 fx-down" data-in="1" style="--i:7.4"></div>
  ${STEPS.map((t, m) => `<div class="nt n${m} fx-fade" data-in="1" style="--i:${m < 3 ? 4.6 : m + 3.6}">${t}</div>`).join('')}
</div>

${COLS.map((cl, k) => `<div class="col k${k}${k === 2 ? ' fx-pop' : ''}" data-in="2" style="--i:${k === 2 ? 4 : 3 - k}">${squares(cl.q)}<h3>${k === 2 ? `<span class="hk">${cl.t}<i class="th"></i></span>` : cl.t}</h3><p>${cl.s}</p></div>`).join('')}
<div class="lg fx-fade" data-in="2" style="--i:6"><span><i class="h"></i>人</span><span><i class="a"></i>AI</span></div>
<div class="meme" data-in="2" style="--i:7" data-ix data-zoom="assets/v11/img/p07/meme_zoom.jpg" title="点开看大图">
  <img src="assets/v11/img/meme.png" alt="梗图：我 / ChatGPT / Claude">
  <i class="zm" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></svg></i>
</div>

<div class="pan" data-in="3">
  <i class="pan-gr" aria-hidden="true"></i>
  <div class="say"><div class="qt">
    <svg class="cn cn-a" viewBox="0 0 60 60" width="60" height="60" aria-hidden="true"><path pathLength="1" d="M57 3H3V57"/></svg>
    <svg class="cn cn-b" viewBox="0 0 60 60" width="60" height="60" aria-hidden="true"><path pathLength="1" d="M3 57H57V3"/></svg>
    <p class="l1">编程第一次变成了</p>
    <p class="l2">${'表达能力'.split('').map((c, j) => `<span class="ch" style="--j:${j}">${c}</span>`).join('')}<i class="ul"></i></p>
    <p class="l3">而不是<span class="dw"><span class="dn">编码能力</span><i class="sl"></i></span>的游戏</p>
  </div></div>
</div>
`,
    css: `
${posCss}
/* ---------- S0 三张卡 / S1 轨道 ---------- */
#p07 .flow { position: absolute; inset: 0; transform-origin: 800px ${T}px; transition: transform 600ms var(--ez-out), opacity 220ms linear 340ms; }
#p07.s2 .flow { transform: translate(${K2.x - 800}px, ${K2.y - T}px) scale(${KS.toFixed(4)}); opacity: 0; pointer-events: none; }
/* 卡和标签框：深色面板 + 细线框 + 很轻的内发光；人做的那两站（第 1、4 站）用黄色细框 */
#p07 .sh { position: absolute; z-index: 3; width: ${NW}px; height: ${NH}px; border-radius: 18px; background: var(--panel); border: 1.5px solid var(--line-2);
  box-shadow: inset 0 1px 0 rgba(244, 242, 236, .07), inset 0 0 28px rgba(244, 242, 236, .035); }
#p07 .sh.g { border-color: var(--yel); }
#p07 .sh.c0, #p07 .sh.c1, #p07 .sh.c2 { border-radius: 20px; }
/* S0 的主卡：纸色底、黄色硬投影；S1 飞成第 1 站的标签框时，换成深色面板 + 黄色细框 */
#p07 .sh.c2 { background: var(--card); border-color: var(--card); box-shadow: var(--card-shadow); }
#p07.s1 .sh.c2 { background: var(--panel); border-color: var(--yel); box-shadow: inset 0 1px 0 rgba(244, 242, 236, .07), inset 0 0 28px rgba(244, 242, 236, .035); }
#p07 .cv { position: absolute; z-index: 4; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding-top: 6px; pointer-events: none; color: var(--fg); }
#p07 .cv.c2 { color: var(--card-fg); }
#p07 .cv b { font-size: 32px; line-height: 1.3; font-weight: 600; -webkit-text-stroke: .014em currentColor; }
/* 发牌：从画面下边外面飞上来，带着大转角落到各自的位置，一张接一张 */
#p07 .sh.c0, #p07 .sh.c1, #p07 .sh.c2, #p07 .cv { rotate: var(--r); transition-property: opacity, translate, rotate, transform, background-color, border-color, box-shadow; transition-duration: 160ms, 700ms, 700ms, 520ms, 520ms, 520ms, 520ms; transition-timing-function: linear, cubic-bezier(.2, .9, .3, 1.03), cubic-bezier(.2, .9, .3, 1.03), var(--ez), var(--ez), var(--ez), var(--ez); transition-delay: calc(var(--i) * 190ms); }
#p07 .sh.c0:not(.on), #p07 .sh.c1:not(.on), #p07 .sh.c2:not(.on), #p07 .cv:not(.on) { translate: var(--fx) var(--fy) !important; rotate: var(--fr); }
/* S1：卡转正、缩成标签框（外壳走引擎的 FLIP），卡里的图标和字边飞边淡掉 */
#p07.s1 .sh.c0, #p07.s1 .sh.c1, #p07.s1 .sh.c2 { rotate: 0deg; transition-delay: 0s; transition-duration: 160ms, 520ms, 520ms, 520ms, 520ms, 520ms, 520ms; }
#p07.s1 .cv { rotate: 0deg; opacity: 0; transition-delay: 0s; transition-duration: 180ms, 520ms, 520ms, 520ms, 0ms, 0ms, 0ms; }
#p07 .ic { display: block; overflow: visible; fill: none; stroke: currentColor; stroke-linecap: round; stroke-linejoin: round; }
#p07 .ic * { vector-effect: non-scaling-stroke; stroke-width: 2.4px; }
/* 「不写代码」：键盘被一道黄线划掉（底下垫一道和面板同色的粗线，把键盘的线断开） */
#p07 .ic .i-cut { stroke: var(--yel); stroke-width: 3px; }
#p07 .ic .i-halo { stroke: var(--panel); stroke-width: 12px; }
#p07 .ic .i-dot { fill: currentColor; stroke: none; }
#p07 .ic .i-code path { stroke: rgba(244, 242, 236, .45); stroke-width: 5px; }
#p07 .ic .i-core { fill: currentColor; stroke: none; }
#p07 .ic .i-pulse { opacity: 0; transform-box: view-box; transform-origin: 80px 60px; }
#p07.cur[data-s="0"] .ic .i-pulse { animation: p07pulse 2.6s cubic-bezier(.2, .6, .3, 1) infinite; }
@keyframes p07pulse { 0% { opacity: .9; transform: scale(1); } 100% { opacity: 0; transform: scale(2.8); } }

#p07 .lines { position: absolute; left: 0; top: 0; overflow: visible; pointer-events: none; }
#p07 .trk { fill: none; stroke: var(--rule); stroke-width: 3; stroke-linecap: round; transition-duration: 760ms; }
#p07 .tend { fill: var(--rule); transform-box: fill-box; transform-origin: center; }
#p07 .stem { fill: none; stroke: var(--rule); stroke-width: 2; stroke-linecap: round; transition-duration: 220ms; }
#p07 .arc { fill: none; stroke: var(--rule); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; transition-duration: 760ms; transition-delay: 1080ms; }
/* 光点：黄心 + 一圈淡黄光，沿整条路线匀速走（虚线只留一个点，动 stroke-dashoffset）；穿过站的时候藏在序号圆后面 */
#p07 .rt { fill: none; stroke-linecap: round; stroke-dasharray: .0001 .9999; stroke-dashoffset: 0; opacity: 0; }
#p07 .rt.h { stroke: rgba(245, 196, 0, .3); stroke-width: 26; }
#p07 .rt.c { stroke: var(--yel); stroke-width: 12; }
#p07.cur[data-s="1"] .rt { animation: p07rt ${CYC}ms linear ${RT0}ms infinite; }
@keyframes p07rt { 0% { opacity: 1; stroke-dashoffset: 0; } ${TP}% { opacity: 1; stroke-dashoffset: -1; } ${f2(TP + .01)}%, 100% { opacity: 0; stroke-dashoffset: -1; } }
/* 序号圆：人做的两站黄底墨黑字，其余墨黑底、纸白圈、纸白字；光点到站时外面亮一圈黄光 */
#p07 .mk { position: absolute; z-index: 2; top: ${T - MR}px; width: ${2 * MR}px; height: ${2 * MR}px; border-radius: 50%; background: var(--blk); border: 2.5px solid var(--rule); display: flex; align-items: center; justify-content: center; font: 400 40px/1 var(--k-disp); color: var(--fg); }
#p07 .mk.g { background: var(--yel); border-color: var(--yel); color: var(--blk); }
#p07 .mk::after { content: ''; position: absolute; inset: -11px; border-radius: 50%; border: 2.5px solid var(--yel); box-shadow: 0 0 18px rgba(245, 196, 0, .35); opacity: 0; }
${[0, 1, 2, 3, 4].map((m) => `#p07.cur[data-s="1"] .mk.m${m}::after { animation: p07f${m} ${CYC}ms linear ${RT0}ms infinite; }\n${flashKF(m)}`).join('\n')}
#p07 .nt { position: absolute; z-index: 5; width: ${NW}px; height: ${NH}px; display: flex; align-items: center; justify-content: center; text-align: center; font-size: 32px; line-height: 1.3; font-weight: 600; -webkit-text-stroke: .012em currentColor; color: var(--fg); pointer-events: none; }

/* ---------- S2 三种编程方式：前两列细框，第三列深色面板 + 黄色细框 ---------- */
#p07 .col { position: absolute; top: ${KY}px; width: ${KW}px; height: ${KH}px; padding: 26px 24px; border-radius: 20px; border: 1.5px solid var(--line-2); transition-duration: 560ms; transition-timing-function: var(--ez-out); }
#p07 .col.k2 { background: var(--panel); border-color: var(--yel); box-shadow: inset 0 1px 0 rgba(244, 242, 236, .07), inset 0 0 32px rgba(244, 242, 236, .04); }
#p07 .col.k0:not(.on), #p07 .col.k1:not(.on) { translate: -70px 0 !important; rotate: -3deg; }
#p07 .col h3 { margin: 30px 0 14px; font-size: 34px; line-height: 1.25; font-weight: 600; -webkit-text-stroke: .016em currentColor; }
#p07 .col p { margin: 0; font-size: 30px; line-height: 1.55; font-weight: 500; color: var(--fg-2); white-space: nowrap; }
#p07 .hk { position: relative; display: inline-block; }
/* 黑底上的记号笔：标题下面一道黄色粗下划线，从左往右刷 */
#p07 .th { position: absolute; left: -.04em; right: -.04em; bottom: -.14em; height: .16em; border-radius: 2px; background: var(--yel); transform-origin: 0 50%; scale: 0 1; transition: scale 460ms var(--ez-out); }
#p07.s2 .th { scale: 1 1; transition-delay: 980ms; }
#p07 .sq { display: flex; gap: 6px; }
#p07 .sq i { position: relative; width: 26px; height: 26px; border-radius: 6px; border: 2px dashed var(--line-2); }
#p07 .sq i b { position: absolute; inset: -2px; border-radius: inherit; background: var(--paper); opacity: 0; scale: .4; transition: opacity 160ms linear, scale 300ms cubic-bezier(.3, 1.5, .5, 1); }
#p07 .sq i.a b { background: var(--yel); }
#p07.s2 .sq i b { opacity: 1; scale: 1; transition-delay: calc(640ms + var(--q) * 42ms); }
#p07 .lg { position: absolute; left: ${SX}px; top: ${KY + 28}px; display: flex; align-items: center; gap: 30px; font-size: 24px; font-weight: 600; color: var(--fg); }
#p07 .lg span { display: flex; align-items: center; gap: 10px; }
#p07 .lg i { width: 24px; height: 24px; border-radius: 6px; background: var(--paper); }
#p07 .lg i.a { background: var(--yel); }
/* 梗图：照片加 2px 纸白边，斜着丢在右下角 */
#p07 .meme { position: absolute; left: ${SX}px; top: ${KY + KH - MH - 8}px; width: ${SW}px; border: 2px solid var(--rule); border-radius: 12px; overflow: hidden; rotate: 3deg; cursor: zoom-in; transition-duration: 620ms; transition-timing-function: cubic-bezier(.2, .9, .3, 1.05); }
#p07 .meme:not(.on) { translate: 90px -40px !important; rotate: 16deg; }
#p07 .meme img { display: block; width: ${MW}px; height: ${MH}px; object-fit: cover; }
#p07 .meme .zm { position: absolute; right: 10px; bottom: 10px; width: 34px; height: 34px; border-radius: 50%; background: var(--blk); display: flex; align-items: center; justify-content: center; }
#p07 .meme .zm svg { fill: none; stroke: var(--paper); stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }

/* ---------- S3 一整块黄色面板从下面推上来，盖住画面（页头不盖）；上面只排墨黑字，像一张海报 ---------- */
#p07 .pan { position: absolute; z-index: 8; left: 0; right: 0; top: calc(148px + var(--lift, 0px)); bottom: calc(-1 * var(--lift, 0px)); border-radius: 28px 28px 0 0; background: var(--yel); color: var(--blk); overflow: hidden;
  box-shadow: 0 -18px 60px rgba(0, 0, 0, .45); transition-property: translate, opacity; transition-duration: 640ms, 1ms; transition-timing-function: var(--ez-out); }
#p07 .pan:not(.on) { translate: 0 780px !important; opacity: 1; }
#p07 .pan-gr { position: absolute; inset: 0; pointer-events: none; background-image: var(--tex-grain); background-size: 260px; opacity: .12; }
/* 字组整体居中，往上提一点（视觉中线在画布 y≈460） */
#p07 .say { position: absolute; left: 0; right: 0; top: 0; bottom: calc(120px + var(--lift, 0px)); display: flex; align-items: center; justify-content: center; }
#p07 .qt { position: relative; display: flex; flex-direction: column; align-items: center; padding: 8px 0; }
#p07 .qt p { margin: 0; white-space: nowrap; }
#p07 .l1 { font-size: 40px; line-height: 1.3; font-weight: 600; color: rgba(11, 11, 13, .78); }
#p07 .l2 { position: relative; margin-top: 14px !important; font-size: 112px; line-height: 1.12; font-weight: 700; letter-spacing: .04em; -webkit-text-stroke: .016em currentColor; }
#p07 .l3 { margin-top: 58px !important; font-size: 36px; line-height: 1.3; font-weight: 600; color: rgba(11, 11, 13, .78); }
/* 进场：小字浮上来 → 大字一个字一个字弹上来 → 刷一道墨黑粗线 → 下一行 → 划掉「编码能力」 → 两只直角框描出来 */
#p07 .l1, #p07 .l3 { transition: opacity 360ms var(--ez-out), translate 520ms var(--ez-out); }
#p07 .pan:not(.on) .l1, #p07 .pan:not(.on) .l3 { opacity: 0; translate: 0 24px; transition-delay: 0s; }
#p07 .pan.on .l1 { transition-delay: 380ms; }
#p07 .pan.on .l3 { transition-delay: 1500ms; }
#p07 .ch { display: inline-block; transition: opacity 200ms linear, translate 560ms cubic-bezier(.3, 1.45, .5, 1), scale 560ms cubic-bezier(.3, 1.45, .5, 1); }
#p07 .pan:not(.on) .ch { opacity: 0; translate: 0 46px; scale: .6; transition-delay: 0s; }
#p07 .pan.on .ch { transition-delay: calc(640ms + var(--j) * 90ms); }
#p07 .ul { position: absolute; left: -.02em; right: .04em; bottom: -20px; height: 14px; border-radius: 8px; background: var(--blk); transform-origin: 0 50%; rotate: -1.2deg; scale: 0 1; transition: scale 460ms var(--ez-out); }
#p07 .pan.on .ul { scale: 1 1; transition-delay: 1120ms; }
#p07 .pan:not(.on) .ul { transition-delay: 0s; }
#p07 .dw { position: relative; display: inline-block; margin: 0 .18em; }
#p07 .dn { transition: color 300ms linear; }
#p07.s3 .dn { color: rgba(11, 11, 13, .38); transition-delay: 2000ms; }
#p07 .sl { position: absolute; left: -4%; right: -4%; top: 52%; height: 4px; margin-top: -2px; border-radius: 2px; background: var(--blk); transform-origin: 0 50%; scale: 0 1; transition: scale 300ms var(--ez); }
#p07.s3 .sl { scale: 1 1; transition-delay: 1900ms; }
#p07 .cn { position: absolute; overflow: visible; fill: none; }
#p07 .cn-a { left: -80px; top: -34px; }
#p07 .cn-b { right: -80px; bottom: -34px; }
#p07 .cn path { stroke: var(--blk); stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1 1; stroke-dashoffset: 1; transition: stroke-dashoffset 600ms var(--ez-out); }
#p07.s3 .cn path { stroke-dashoffset: 0; }
#p07.s3 .cn-a path { transition-delay: 1200ms; }
#p07.s3 .cn-b path { transition-delay: 1350ms; }
/* 停下来以后：「表达能力」四个字隔一会儿依次轻轻跳一下（只在当前页的 S3） */
@keyframes p07wave { 0%, 100% { translate: 0 0; } 6% { translate: 0 -12px; } 12%, 99% { translate: 0 0; } }
#p07.cur.s3 .ch { animation: p07wave 4.2s cubic-bezier(.3, 0, .3, 1) calc(3000ms + var(--j) * 110ms) infinite; }
@media (prefers-reduced-motion: reduce) { #p07 .ch { animation: none !important; } }

/* 往回翻：直接退场 */
#p07.back .th, #p07.back .sq i b, #p07.back .dn, #p07.back .sl, #p07.back .cn path { transition-delay: 0s !important; }
`,
  });
})();
