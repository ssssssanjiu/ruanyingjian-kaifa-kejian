/* P08 破冰与定义。黑底主题（ink，v12）。
   S0 章节画面（引擎画：黄底整版，翻到 S1 时整块往上抽走）。
   S1 八个软件名（深色面板 + 1px 细线框）依次翻入（60ms 一个），上面一句大字提问，「软件」下面刷出一道黄色粗下划线。
   S2 整组往上让一点，八个名字依次盖上黄色线描的对勾章（60ms 一个）；底下一行：「都是」（黄底墨黑字）+「只是跑在不同的地方」。
   S3 定义：左边描出一部小一点的手机（近黑机身、清楚的纸白细边，不加背光）；八个名字沿弧线依次飞进手机屏幕，排成一列 App（各带一个线描小图标），
      落齐后屏幕亮起，之后一行一行轮流亮（深色界面：图标变纸白底、整行泛一层淡光、左边一道黄色细条）；
      右边定义句直接排在黑底上（48px，不用卡），「一套指令和规则」下面刷一道黄线。
   S4 特点：手机缩小淡出，让出整屏；定义句一边缩小一边飞到上面，变成一行（34px，黄线保留）。
      下面左右两栏（整组和定义句一样宽、居中），中间一道细竖线：
      左栏三条短的（黄色线描图标，不套方块 + 一句话）；
      右栏把「一套指令和规则」拆开讲：黄标签「指令」+「先做什么、后做什么」，下面 ①→②→③ 轮流亮；
      黄标签「规则」+「遇到什么情况怎么办」，下面一个判断菱形分两条路，光点这次走上面、下次走下面。 */
(() => {
  const NAMES = ['百度', 'Excel', '杀毒软件', '淘宝', '暴风影音', '迅雷', '人人网', '酷狗音乐'];

  /* ---------- 版面（画布坐标，1600×900） ---------- */
  const TW = 300, TH = 100, TX = [140, 480, 820, 1160], TY = [436, 572];   // S1 名字框：两排四个
  const QY = 300, LIFT = 48, AY = 676;                                      // 提问的顶；S2 整组上移；S2 底下那行的顶（上移以后）
  const MID = 490;                                                          // 画面中线（y 160–860 里略偏上）
  const PW = 264, PH = 540, PX = 277, PY = MID - PH / 2;                    // 手机机身（S3 左边）
  const SX = PX + 12, SY = PY + 12, SW = PW - 24, SH = PH - 24;             // 屏幕
  const RX = SX + 10, RW = SW - 20, RH = 48, RP = 52, RY = SY + 50;         // 屏幕里的一列 App：行高 48，行距 52
  const S0 = 34 / 22;                                                       // 名字框 34px 字 → 屏幕里 22px 字
  const FLY = 720, POUR = 80;                                               // 飞行时长；一个接一个的间隔
  const LT = 7 * POUR + FLY - 60;                                           // 最后一个落位时屏幕亮起
  const DFS = 48, DLH = 70, DX = PX + PW + 110, DWD = 680;                  // S3 定义句：字号、行高、左边、宽
  const DY3 = MID - DLH;                                                    // 两行，以中线居中
  const DD = 760;                                                           // S3 定义句等名字差不多都飞走了再出来
  const D4FS = 34, D4LH = 48, D4Y = 214;                                    // S4 顶上那一行
  const MX = 800 - (DX + DWD / 2), MY = (D4Y + D4LH / 2) - MID, MS = D4FS / DFS;   // S3 两行 → S4 一行：位移和缩放
  const LX = 340, LY = [342, 462, 582], SEPX = 780, RX4 = 840, RY4 = [350, 500];   // S4：左栏三条的左边和顶；中间竖线；右栏两段的左边和顶
  const FD = [380, 520, 660, 800];                                          // 四格依次出现
  /* ---------- 小工具 ---------- */
  const ez = (() => {   // cubic-bezier(.2,.8,.2,1)，给弧线取样
    const x1 = .2, y1 = .8, x2 = .2, y2 = 1;
    const bx = (s) => 3 * (1 - s) * (1 - s) * s * x1 + 3 * (1 - s) * s * s * x2 + s * s * s;
    const by = (s) => 3 * (1 - s) * (1 - s) * s * y1 + 3 * (1 - s) * s * s * y2 + s * s * s;
    const dx = (s) => 3 * (1 - s) * (1 - s) * x1 + 6 * (1 - s) * s * (x2 - x1) + 3 * s * s * (1 - x2);
    return (t) => { let s = t; for (let i = 0; i < 8; i++) { const e = bx(s) - t; if (Math.abs(e) < 1e-5) break; s = Math.min(1, Math.max(0, s - e / (dx(s) || 1e-6))); } return by(s); };
  })();
  const rr = (x, y, w, h, r) => `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
  const SV = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
  const CHECK = `<svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true"><path d="M11.5 20.5l5.6 5.6L28.5 14" ${SV} stroke-width="3.6"/></svg>`;

  // 屏幕里每个 App 的线描小图标（24 格）：搜索、表格、盾牌、购物袋、播放、下载、两个人、音符。只画用途，不画商标
  const AG = {
    search: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>',
    grid: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 10h16M4 14.5h16M10 5v14"/>',
    shield: '<path d="M12 3.5l7 2.6v5.4c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6.1z"/><path d="M8.8 12l2.2 2.2 4.2-4.4"/>',
    bag: '<path d="M5.5 8.5h13l-1 11h-11z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/>',
    play: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path class="f" d="M10.2 9.2v5.6l4.6-2.8z"/>',
    down: '<path d="M12 4v10M7.5 9.5L12 14l4.5-4.5"/><path d="M5 17v2.5h14V17"/>',
    people: '<circle cx="9" cy="8.5" r="3"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><circle cx="16.5" cy="9.5" r="2.4"/><path d="M15.5 14.2c2.6.1 4.3 1.8 4.9 4.8"/>',
    note: '<path d="M9 17.6V6.4l10-2.2v11.2"/><circle cx="6.6" cy="17.6" r="2.4"/><circle cx="16.6" cy="15.4" r="2.4"/>',
  };
  const AK = ['search', 'grid', 'shield', 'bag', 'play', 'down', 'people', 'note'];
  const appIcon = (k, cls) => `<i class="d-ai ${cls}"><svg viewBox="0 0 24 24" width="24" height="24" ${SV} stroke-width="1.9" aria-hidden="true">${AG[k]}</svg></i>`;

  // 四个特点的大图标（32 格，显示 92px）：.a 是会动的部分
  const IC = {
    ghost: `<g class="a"><path d="M16 5.5l10 5v11l-10 5-10-5v-11z" stroke-dasharray="3.2 3.4"/><path d="M6 10.5l10 5 10-5M16 15.5v11" stroke-dasharray="3.2 3.4"/></g>`,
    code: `<path class="a l" d="M11 9.5L4.5 16l6.5 6.5"/><path class="a r" d="M21 9.5l6.5 6.5-6.5 6.5"/><path d="M18 7l-4 18"/>`,
    chip: `<rect class="a core" x="13" y="13" width="6" height="6" rx="1"/><rect x="9" y="9" width="14" height="14" rx="2.5"/><rect x="13" y="13" width="6" height="6" rx="1"/><path d="M13 4.5V9M19 4.5V9M13 23v4.5M19 23v4.5M4.5 13H9M4.5 19H9M23 13h4.5M23 19h4.5"/>`,
    steps: `<circle class="a bf" style="--k:0" cx="7.5" cy="8" r="2.2"/><circle class="a bf" style="--k:1" cx="7.5" cy="16" r="2.2"/><path class="a bf" style="--k:2" d="M7.5 21l3 3-3 3-3-3z"/>
      <circle cx="7.5" cy="8" r="2.2"/><path d="M13 8h14"/><circle cx="7.5" cy="16" r="2.2"/><path d="M13 16h14"/><path d="M7.5 21l3 3-3 3-3-3z"/><path d="M13 24h9"/>`,
  };
  const icon = (k) => `<svg viewBox="0 0 32 32" width="92" height="92" ${SV} stroke-width=".95" aria-hidden="true">${IC[k]}</svg>`;

  /* ---------- S1/S2：提问 + 八个名字框 + 底下一行（一个组，S2 整组上移） ---------- */
  const tiles = NAMES.map((n, i) => `
  <div class="d-tw persp" style="left:${TX[i % 4]}px;top:${TY[i >> 2]}px">
    <div class="d-tile fx-flip" data-in="1" style="--i:${i}"><span>${n}</span><i class="d-ok fx-stamp" data-in="2" style="--i:${i}">${CHECK}</i></div>
  </div>`).join('');

  /* ---------- S3：手机（画布坐标的 svg）+ 屏幕里的一列 App；S4 整部手机缩小淡出 ---------- */
  const phone = `
<div class="d-pw">
<svg class="d-ph" viewBox="0 0 1600 900" width="1600" height="900" aria-hidden="true">
  <defs>
    <linearGradient id="p08scr" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1E1E21"/><stop offset=".5" stop-color="#151517"/><stop offset="1" stop-color="#111113"/>
    </linearGradient>
  </defs>
  <path class="ph-fill" d="${rr(PX, PY, PW, PH, 42)}"/>
  <path class="ph-scf" d="${rr(SX, SY, SW, SH, 31)}"/>
  <path class="ph-lt" d="${rr(SX, SY, SW, SH, 31)}"/>
  <path class="ph-nt" d="${rr(PX + PW / 2 - 38, SY + 12, 76, 22, 11)}"/>
  <path class="ph-home" d="${rr(PX + PW / 2 - 48, SY + SH - 18, 96, 5, 2.5)}"/>
  <path class="ph-ln" pathLength="1" style="--d:0ms" d="${rr(PX, PY, PW, PH, 42)}"/>
  <path class="ph-ln ph-btn" pathLength="1" style="--d:420ms" d="M${PX - 4} ${PY + 100}v40M${PX - 4} ${PY + 152}v40M${PX + PW + 4} ${PY + 108}v58"/>
</svg>
${NAMES.map((n, i) => `<div class="d-row${i === NAMES.length - 1 ? ' z' : ''}" style="top:${RY + i * RP}px;--i:${i}"><i class="d-run"></i>${appIcon(AK[i], 'b')}${appIcon(AK[i], 'y')}<b>${n}</b></div>`).join('')}
</div>`;

  /* ---------- S4：左栏三个特点（图标 + 一句话）；右栏把「指令」和「规则」拆开，各配一个小图 ---------- */
  const FEATS = [
    { k: 'ghost', t: '没有物理形态，摸不着' },
    { k: 'code', t: '修改软件就是改代码' },
    { k: 'chip', t: '依赖硬件才能运行' },
  ];
  // 指令：①→②→③（260×44）
  const SEQ = `<svg class="d-sq" viewBox="0 0 260 44" width="260" height="44" aria-hidden="true">
    <path class="ln" d="M42 22H96M136 22H190"/><path class="ah" d="M90 16l6 6-6 6M184 16l6 6-6 6"/>
    ${[22, 116, 210].map((x, k) => `<g class="n" style="--k:${k}"><circle cx="${x}" cy="22" r="19"/><text x="${x}" y="23">${k + 1}</text></g>`).join('')}</svg>`;
  // 规则：进来 → 判断菱形 → 分成上下两条路（240×80）；光点这次走上面、下次走下面
  const BR = `<div class="d-br"><svg viewBox="0 0 240 80" width="240" height="80" aria-hidden="true">
    <path class="ln" d="M4 40H52"/><path class="dm" d="M70 18L92 40L70 62L48 40Z"/>
    <path class="ln" d="M92 40C124 40 124 12 156 12H204M92 40C124 40 124 68 156 68H204"/>
    <circle class="end e0" cx="214" cy="12" r="9"/><circle class="end e1" cx="214" cy="68" r="9"/></svg>
    <i class="bd b0"></i><i class="bd b1"></i></div>`;
  const feats = FEATS.map((f, i) => `
<div class="d-c d-l d-c${i}" style="left:${LX}px;top:${LY[i]}px">
  <i class="d-ci" data-in="4" style="transition-delay:${FD[i]}ms">${icon(f.k)}</i>
  <div class="d-ct" data-in="4" style="transition-delay:${FD[i] + 90}ms"><p>${f.t}</p></div>
</div>`).join('') + `
<i class="d-sep" data-in="4" style="left:${SEPX}px"></i>
<div class="d-r" style="left:${RX4}px;top:${RY4[0]}px">
  <p class="d-rt d-ct" data-in="4" style="transition-delay:${FD[3]}ms"><b class="d-tg">指令</b>先做什么、后做什么</p>
  <div class="d-rv d-ct" data-in="4" style="transition-delay:${FD[3] + 200}ms">${SEQ}</div>
</div>
<div class="d-r" style="left:${RX4}px;top:${RY4[1]}px">
  <p class="d-rt d-ct" data-in="4" style="transition-delay:${FD[3] + 260}ms"><b class="d-tg">规则</b>遇到什么情况怎么办</p>
  <div class="d-rv d-ct" data-in="4" style="transition-delay:${FD[3] + 460}ms">${BR}</div>
</div>`;

  Deck.page({
    id: 'p08', mod: 2, short: '定义', title: '破冰与定义', states: 5, lift: [-13, -13, -13, -13, -59], theme: 'ink',
    steps: ['问题', '都是', '定义', '特点'],
    chapter: { no: '二', title: '软件是什么', sub: '摸不着的那一半' },
    html: `
${phone}
<div class="d-grp">
  <p class="d-q" data-in="1" data-out="3">这些都属于<em class="d-k">软件<i class="d-hl" data-in="1"></i></em>吗？</p>
  ${tiles}
  <p class="d-ans" data-in="2" data-out="3"><b class="c">都是</b><span>只是跑在不同的地方</span></p>
</div>
<div class="d-def" data-in="3" data-out="4">
  <span class="d-l" data-in="3">软件，是让电脑、手机等硬件</span>
  <span class="d-l" data-in="3">完成某项任务的<em class="d-mk">一套指令和规则<i class="d-u3" data-in="3"></i></em></span>
</div>
<p class="d-def4" data-in="4">软件，是让电脑、手机等硬件完成某项任务的<em class="d-mk">一套指令和规则<i class="d-u4" data-in="4"></i></em></p>
${feats}`,
    css: `
/* ---------- S1/S2 ---------- */
#p08 .d-grp { position: absolute; inset: 0; transition: translate 640ms var(--ez-out); }
#p08.s2 .d-grp { translate: 0 -${LIFT}px; }
#p08 .d-q { position: absolute; left: 0; right: 0; top: ${QY}px; margin: 0; text-align: center; font-size: 56px; line-height: 1.2; font-weight: 600; -webkit-text-stroke: .015em currentColor; transition-delay: 260ms; }
#p08 .d-k { position: relative; font-style: normal; white-space: nowrap; }
/* 黑底上的记号笔：字下面一道黄色粗下划线，从左往右刷出来（和 P05、P10 同一个写法） */
#p08 .d-hl { position: absolute; left: -.04em; right: -.04em; bottom: -.1em; height: .15em; border-radius: 2px; background: var(--yel); transform-origin: 0 50%; transition: scale 560ms var(--ez-out), opacity 1ms; transition-delay: 1000ms; }
#p08 .d-hl:not(.on) { translate: none !important; scale: 0 1; opacity: 1; }

/* 名字框：外层 .d-tw 不挂过渡（S3 的飞行由 JS 驱动）；内层 .d-tile 是深色面板 + 1px 细线框 + 很轻的内发光（不用白卡），负责翻入 */
#p08 .d-tw { position: absolute; width: ${TW}px; height: ${TH}px; transform-origin: 50% 50%; }
#p08.s3 .d-tw { opacity: 0; pointer-events: none; }
#p08.back .d-tw { transition: opacity 200ms linear; }
#p08 .d-tile { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; background: var(--panel); border: 1px solid var(--line-2); border-radius: 16px;
  box-shadow: inset 0 1px 0 rgba(244, 242, 236, .07), inset 0 0 26px rgba(244, 242, 236, .035);
  transition-delay: calc(380ms + var(--i) * 60ms); }
#p08 .d-tile > span { font-size: 34px; font-weight: 600; -webkit-text-stroke: .012em currentColor; transition: translate 420ms var(--ez-out); }
#p08.s2 .d-tile > span { translate: -22px 0; }
/* 对勾章：黄色线描（2px 黄圈 + 黄勾，不填色），斜着盖在框里面的右侧。八个都填黄太抢，黄只做点缀 */
#p08 .d-ok { position: absolute; right: 18px; top: 50%; width: 46px; height: 46px; margin-top: -23px; border-radius: 50%; border: 2px solid var(--yel); color: var(--yel);
  display: flex; align-items: center; justify-content: center; rotate: -8deg; transition-delay: calc(200ms + var(--i) * 60ms); }
#p08 .d-ok:not(.on) { rotate: -24deg; scale: 1.7; }
#p08 .d-ans { position: absolute; left: 0; right: 0; top: ${AY + LIFT}px; margin: 0; text-align: center; font-size: 34px; line-height: 1.4; font-weight: 600; -webkit-text-stroke: .012em currentColor; transition-duration: 520ms; transition-timing-function: var(--ez-out); }
#p08[data-s="2"] .d-ans.on { transition-delay: 760ms; }
/* 原来的黑底黄字块，黑底上改成黄底墨黑字 */
#p08 .d-ans .c { display: inline-block; padding: 0 .3em; margin-right: .5em; border-radius: 8px; background: var(--yel); color: var(--blk); font-weight: 600; }

/* ---------- S3：手机。近黑机身、清楚的纸白细边、侧键同色；不加背光 ---------- */
#p08 .d-pw { position: absolute; inset: 0; pointer-events: none; transform-origin: ${PX + PW / 2}px ${MID}px; transition: opacity 360ms linear, scale 560ms var(--ez-out), translate 560ms var(--ez-out); }
#p08.s4 .d-pw { opacity: 0; scale: .82; translate: -40px 0; }
#p08 .d-ph { position: absolute; left: 0; top: 0; overflow: visible; pointer-events: none; }
#p08 .d-ph path { opacity: 0; }
#p08 .ph-fill { fill: #101012; }
#p08 .ph-scf { fill: var(--blk); }
#p08 .ph-lt { fill: url(#p08scr); }
#p08 .ph-nt { fill: var(--blk); }
#p08 .ph-home { fill: rgba(244, 242, 236, .5); }
#p08 .ph-ln { fill: none; stroke: rgba(244, 242, 236, .78); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1 1; stroke-dashoffset: 1; }
#p08 .ph-btn { stroke-width: 4; }
#p08.s3 .d-ph path { opacity: 1; }
#p08.s3 .d-ph .ph-ln { stroke-dashoffset: 0; }
#p08[data-s="3"]:not(.back) .d-ph .ph-ln { transition: stroke-dashoffset 640ms var(--ez-out) var(--d); }
#p08[data-s="3"]:not(.back) .d-ph .ph-fill, #p08[data-s="3"]:not(.back) .d-ph .ph-scf { transition: opacity 260ms linear 220ms; }
#p08[data-s="3"]:not(.back) .d-ph .ph-nt { transition: opacity 300ms linear 520ms; }
#p08[data-s="3"]:not(.back) .d-ph .ph-lt, #p08[data-s="3"]:not(.back) .d-ph .ph-home { transition: opacity 520ms var(--ez-out) ${LT}ms; }
#p08.back .d-ph path { transition: opacity 200ms linear, stroke-dashoffset 200ms linear; }

/* 屏幕里的一列 App（深色界面）：线描小图标 + 名字（纸白），行和行之间一道细线。轮流「运行」：图标变纸白底墨黑，整行泛一层很淡的纸白光，左边一道黄色细条 */
#p08 .d-row { position: absolute; left: ${RX}px; width: ${RW}px; height: ${RH}px; display: flex; align-items: center; gap: 12px; padding-left: 8px; z-index: 5;
  font-size: 22px; font-weight: 600; color: var(--fg); transform-origin: 50% 50%; opacity: 0; transition: opacity 300ms linear; }
#p08 .d-row::after { content: ''; position: absolute; left: 52px; right: 6px; bottom: -2px; height: 1px; background: var(--line); }
#p08 .d-row.z::after { display: none; }
#p08.s3 .d-row { opacity: 1; }
#p08.back .d-row { transition: opacity 200ms linear; }
#p08 .d-row b { position: relative; font-weight: inherit; white-space: nowrap; }
#p08 .d-ai { position: relative; flex: none; width: 32px; height: 32px; border-radius: 9px; display: flex; align-items: center; justify-content: center; }
#p08 .d-ai svg { width: 20px; height: 20px; }
#p08 .d-ai.b { border: 1.5px solid var(--line-2); color: var(--fg); }
#p08 .d-ai.y { position: absolute; left: 8px; top: 8px; background: var(--paper); color: var(--blk); opacity: 0; }
#p08 .d-ai .f { fill: currentColor; }
#p08 .d-run { position: absolute; inset: 0; border-radius: 10px; background: rgba(244, 242, 236, .08); opacity: 0; }
#p08 .d-run::before { content: ''; position: absolute; left: -5px; top: 11px; bottom: 11px; width: 3px; border-radius: 2px; background: var(--yel); }
#p08.cur[data-s="3"] .d-row .d-run, #p08.cur[data-s="3"] .d-row .d-ai.y { animation: p08run 16s linear calc(${LT + 520}ms + var(--i) * 2s) infinite; }
@keyframes p08run { 0% { opacity: 0; } 2.2% { opacity: 1; } 11% { opacity: 1; } 13.2% { opacity: 0; } 100% { opacity: 0; } }

/* 定义句：直接排在黑底上（48px），两行逐行出；「一套指令和规则」下面等 App 都落位后刷一道黄线。S4 一边缩小一边飞到顶上淡掉，顶上那一行同时接上 */
#p08 .d-def { position: absolute; left: ${DX}px; top: ${DY3}px; width: ${DWD}px; font-size: ${DFS}px; line-height: ${DLH}px; font-weight: 600; -webkit-text-stroke: .014em currentColor;
  transform-origin: 50% 50%; transition-duration: 640ms; transition-timing-function: var(--ez-out); transition-delay: ${DD}ms; }
#p08 .d-def:not(.on) { translate: 0 40px !important; }
#p08 .d-l { display: block; white-space: nowrap; transition-duration: 420ms; }
#p08 .d-l:not(.on) { translate: 0 14px !important; }
#p08 .d-l:first-child { transition-delay: ${DD + 140}ms; }
#p08 .d-l:last-child { transition-delay: ${DD + 300}ms; }
/* 直接跳到 S3（没有飞的过程）时，不用等 */
#p08:not(.p08-pour) .d-def, #p08:not(.p08-pour) .d-l { transition-delay: 0ms; }
#p08 .d-def.off { opacity: 0; translate: ${MX}px ${MY}px !important; scale: ${MS.toFixed(4)}; }
#p08.s4 .d-def { transition-duration: 200ms, 640ms, 640ms, 640ms; transition-timing-function: linear, var(--ez-io), var(--ez-io), var(--ez-io); transition-delay: 0ms, 0ms, 0ms, 0ms; }
/* 往回翻：特点先很快退掉，两行定义再慢慢回来，两边的字不叠在一起 */
#p08.back[data-s="3"] .d-def { transition-duration: 420ms, 640ms, 640ms, 640ms; }
#p08 .d-mk { position: relative; font-style: normal; white-space: nowrap; }
#p08 .d-u3, #p08 .d-u4 { position: absolute; left: -.04em; right: -.04em; bottom: -.12em; height: .15em; border-radius: 2px; background: var(--yel); transform-origin: 0 50%; transition: scale 520ms var(--ez-out), opacity 1ms; }
#p08 .d-u3 { transition-delay: ${LT + 520}ms; }
#p08:not(.p08-pour) .d-u3 { transition-delay: 300ms; }
#p08 .d-u3:not(.on), #p08 .d-u4:not(.on) { translate: none !important; scale: 0 1; opacity: 1; }
#p08 .d-def4 { position: absolute; left: 0; right: 0; top: ${D4Y}px; margin: 0; text-align: center; font-size: ${D4FS}px; line-height: ${D4LH}px; font-weight: 600; -webkit-text-stroke: .012em currentColor; white-space: nowrap;
  transform-origin: 50% 50%; transition-duration: 340ms, 640ms, 640ms, 640ms; transition-timing-function: linear, var(--ez-io), var(--ez-io), var(--ez-io); transition-delay: 320ms, 0ms, 0ms, 0ms; }
#p08.back .d-def4 { transition-duration: 160ms, 640ms, 640ms, 640ms; }
#p08 .d-def4:not(.on) { translate: ${-MX}px ${-MY}px !important; scale: ${(1 / MS).toFixed(4)}; }
#p08 .d-u4 { transition-delay: 760ms; }

/* ---------- S4：左栏三条（图标不套方块），中间细竖线，右栏「指令」「规则」 ---------- */
#p08 .d-c, #p08 .d-r { position: absolute; }
#p08 .d-l { display: flex; align-items: center; gap: 22px; height: 76px; }
#p08 .d-ci { flex: none; display: grid; place-items: center; width: 64px; height: 76px; color: var(--yel); transition-duration: 420ms; transition-timing-function: cubic-bezier(.3, 1.5, .5, 1); }
#p08 .d-ci:not(.on) { translate: none !important; scale: .4; }
#p08 .d-ci svg { display: block; overflow: visible; width: 56px; height: 56px; stroke-width: 1.35; }
#p08 .d-ct { transition-duration: 520ms; transition-timing-function: var(--ez-out); }
#p08 .d-ct:not(.on) { translate: 0 18px !important; }
#p08 .d-l p { margin: 0; font-size: 30px; line-height: 42px; font-weight: 600; -webkit-text-stroke: .01em currentColor; white-space: nowrap; color: var(--fg); }
#p08 .d-sep { position: absolute; top: 336px; width: 1.5px; height: 330px; background: var(--line-2); transform-origin: 50% 0; transition: scale 560ms var(--ez-out), opacity 1ms; transition-delay: 600ms; }
#p08 .d-sep:not(.on) { translate: none !important; scale: 1 0; opacity: 1; transition-delay: 0s; }
#p08 .d-rt { display: flex; align-items: center; gap: 18px; margin: 0; font-size: 36px; line-height: 52px; font-weight: 600; -webkit-text-stroke: .014em currentColor; white-space: nowrap; color: var(--fg); }
#p08 .d-tg { flex: none; height: 42px; padding: 0 14px; border-radius: 10px; background: var(--yel); color: var(--blk); font-size: 24px; font-weight: 700; display: inline-flex; align-items: center; -webkit-text-stroke: 0; }
#p08 .d-rv { margin: 16px 0 0 2px; }
#p08 .d-rv svg { display: block; overflow: visible; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#p08 .d-rv .ln, #p08 .d-rv .ah { stroke: rgba(244, 242, 236, .42); stroke-width: 2.5; }
/* 指令：三个圈轮流亮（像程序一句一句往下走） */
#p08 .d-sq .n circle { fill: var(--blk); stroke: rgba(244, 242, 236, .55); stroke-width: 2.5; }
#p08 .d-sq .n text { fill: var(--fg); stroke: none; font: 700 20px/1 var(--k-latin); text-anchor: middle; dominant-baseline: middle; }
#p08.cur[data-s="4"] .d-sq .n circle { animation: p08nc 2.4s linear calc(2200ms + var(--k) * 600ms) infinite; }
#p08.cur[data-s="4"] .d-sq .n text { animation: p08nt 2.4s linear calc(2200ms + var(--k) * 600ms) infinite; }
@keyframes p08nc { 0%, 26%, 100% { fill: var(--blk); stroke: rgba(244, 242, 236, .55); } 4%, 22% { fill: var(--yel); stroke: var(--yel); } }
@keyframes p08nt { 0%, 26%, 100% { fill: var(--fg); } 4%, 22% { fill: var(--blk); } }
/* 规则：光点从左边进来，过菱形（菱形亮一下），这次走上面、下次走下面，到头那颗圈亮一下 */
#p08 .d-br { position: relative; width: 240px; height: 80px; }
#p08 .d-br .dm { fill: var(--blk); stroke: rgba(244, 242, 236, .7); stroke-width: 2.5; }
#p08 .d-br .end { fill: var(--blk); stroke: rgba(244, 242, 236, .55); stroke-width: 2.5; }
#p08 .bd { position: absolute; left: 0; top: 0; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%; background: var(--yel); box-shadow: 0 0 12px 2px rgba(245, 196, 0, .6); opacity: 0; }
#p08.cur[data-s="4"] .bd.b0 { animation: p08b0 4.8s cubic-bezier(.45, 0, .55, 1) 2400ms infinite; }
#p08.cur[data-s="4"] .bd.b1 { animation: p08b1 4.8s cubic-bezier(.45, 0, .55, 1) 4800ms infinite; }
@keyframes p08b0 { 0% { opacity: 0; translate: 4px 40px; } 4% { opacity: 1; } 18% { translate: 70px 40px; } 22% { translate: 92px 40px; } 30% { translate: 140px 18px; } 40% { translate: 214px 12px; opacity: 1; } 46%, 100% { translate: 214px 12px; opacity: 0; } }
@keyframes p08b1 { 0% { opacity: 0; translate: 4px 40px; } 4% { opacity: 1; } 18% { translate: 70px 40px; } 22% { translate: 92px 40px; } 30% { translate: 140px 62px; } 40% { translate: 214px 68px; opacity: 1; } 46%, 100% { translate: 214px 68px; opacity: 0; } }
#p08.cur[data-s="4"] .d-br .dm { animation: p08dm 2.4s linear 2400ms infinite; }
@keyframes p08dm { 0%, 30%, 100% { stroke: rgba(244, 242, 236, .7); fill: var(--blk); } 34%, 46% { stroke: var(--yel); fill: rgba(245, 196, 0, .22); } }
#p08.cur[data-s="4"] .d-br .e0 { animation: p08end 4.8s linear 2400ms infinite; }
#p08.cur[data-s="4"] .d-br .e1 { animation: p08end 4.8s linear 4800ms infinite; }
@keyframes p08end { 0%, 38%, 60%, 100% { fill: var(--blk); stroke: rgba(244, 242, 236, .55); } 41%, 54% { fill: var(--yel); stroke: var(--yel); } }
@media (prefers-reduced-motion: reduce) { #p08 .bd, #p08 .d-sq .n *, #p08 .d-br .dm, #p08 .d-br .end { animation: none !important; } }
/* 图标的小动效（只在当前页的 S4 跑）：虚线方块的虚线一直往前走、轻轻浮动 / 尖括号一开一合 / 芯片中间一明一暗 / 三个项目符号依次点亮 */
#p08 .d-ci .a { transform-box: fill-box; transform-origin: center; }
#p08 .d-ci .core, #p08 .d-ci .bf { fill: var(--yel); stroke: none; opacity: 0; }
#p08.cur[data-s="4"] .d-c0 .a path { animation: p08march 1.4s linear 1500ms infinite; }
@keyframes p08march { to { stroke-dashoffset: -6.6; } }
#p08.cur[data-s="4"] .d-c0 svg { animation: p08float 3s ease-in-out 1500ms infinite alternate; }
@keyframes p08float { from { translate: 0 0; } to { translate: 0 -6px; } }
#p08.cur[data-s="4"] .d-c1 .l { animation: p08bl 1.5s ease-in-out 1600ms infinite alternate; }
#p08.cur[data-s="4"] .d-c1 .r { animation: p08br 1.5s ease-in-out 1600ms infinite alternate; }
@keyframes p08bl { 0%, 30% { translate: 0 0; } 100% { translate: -1.6px 0; } }
@keyframes p08br { 0%, 30% { translate: 0 0; } 100% { translate: 1.6px 0; } }
#p08.cur[data-s="4"] .d-c2 .core { animation: p08core 2.2s ease-in-out 1700ms infinite; }
@keyframes p08core { 0%, 100% { opacity: 0; } 50% { opacity: 1; } }

/* 往回翻：立即退场 */
#p08.back .d-ci, #p08.back .d-ct, #p08.back .d-sep { transition-delay: 0s !important; transition-duration: 160ms; }
`,
    mount(root, api) {
      const tws = [...root.querySelectorAll('.d-tw')], rows = [...root.querySelectorAll('.d-row')];
      // S3：八个名字就地收成一行（交叉淡化成屏幕里那一行的样子），再沿弧线依次飞进手机屏幕，排成一列
      const pour = () => {
        tws.forEach((el, i) => {
          const cx0 = TX[i % 4] + TW / 2, cy0 = TY[i >> 2] - LIFT + TH / 2;
          const cx1 = RX + RW / 2, cy1 = RY + i * RP + RH / 2;
          const qx = cx0 * .35 + cx1 * .65, qy = Math.min(cy0, cy1) - 90;   // 控制点：偏向手机一侧、略高于两端
          const kf = [];
          for (let k = 0, N = 16; k <= N; k++) {
            const t = k / N, u = ez(t);
            const x = (1 - u) * (1 - u) * cx0 + 2 * (1 - u) * u * qx + u * u * cx1;
            const y = (1 - u) * (1 - u) * cy0 + 2 * (1 - u) * u * qy + u * u * cy1;
            kf.push({ offset: t, transform: `translate(${(x - cx1).toFixed(1)}px,${(y - cy1).toFixed(1)}px) scale(${(S0 + (1 - S0) * u).toFixed(4)})`, opacity: t < .18 ? +(t / .18).toFixed(3) : 1 });
          }
          rows[i].animate(kf, { duration: FLY, delay: i * POUR, easing: 'linear', fill: 'backwards' });
          el.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.86)' }], { duration: 160, delay: i * POUR, easing: 'ease-in', fill: 'backwards' });
        });
      };
      return {
        on(s, o) {
          const p = s === 3 && o.prev === 2 && o.dir > 0 && !o.instant && !api.reduced;
          root.classList.toggle('p08-pour', p);
          if (p) pour();
        },
      };
    },
  });
})();
