/* P23 案例一：加了知识库的 agent（黑底 ink，v19，2 个状态）。
   v19（用户 2026-12-05）：新的一页。用户原话「案例一是一个加了知识库的 agent，主要是酒水推销话术和酒单推荐」。
   具体酒单、话术、用的哪个平台都还没给：页面只讲这两件事和「知识库 → agent → 回答」这条路，不编酒名、不编对话；演示位标「待给」。
   不用白卡：两块深色小屏（1px 细框、很轻的内发光），图画成纸白 / 黄色线描。
   S0 能做什么：一句话（「知识库」下面刷一道黄线）→ 两块小屏依次浮上来转正，名字在屏下面。
      酒单推荐：一张酒单（四行，每行一个酒杯小图标），一道黄框在几行之间挪，挪到哪行哪行右边亮一颗星；
      酒水推销话术：左边一个细框气泡（客人），右边一个黄色气泡（agent），黄气泡里的话一行行打出来，循环。
   S1 怎么做到：三个节点连成一条线（知识库 → agent → 回答），黄色光点沿线跑，到哪个节点哪个亮；
      最后一句：黄章「加知识库」+「它就懂你的酒单」（下面刷黄线）。右下角「待给：演示」。 */
(() => {
  const SV = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
  const PAPER = '#F4F2EC', INK = '#0B0B0D', YEL = '#F5C400', DIM = 'rgba(244, 242, 236, .3)';
  const ICO = {
    book: '<path d="M8 10h11a5 5 0 0 1 5 5v25a4 4 0 0 0-4-4H8z"/><path d="M40 10H29a5 5 0 0 0-5 5v25a4 4 0 0 1 4-4h12z"/><path d="M13 18h6M13 24h6M29 18h6M29 24h6" opacity=".6"/>',
    chip: '<rect x="13" y="13" width="22" height="22" rx="3"/><rect x="19" y="19" width="10" height="10" rx="1.6"/><path d="M19 7v6M24 7v6M29 7v6M19 35v6M24 35v6M29 35v6M7 19h6M7 24h6M7 29h6M35 19h6M35 24h6M35 29h6"/>',
    talk: '<path d="M10 12h28a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H22l-8 6v-6h-4a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z"/><path d="M15 21h18M15 27h12"/>',
  };
  const ic = (k, s, sw = 2.6) => `<svg viewBox="0 0 48 48" width="${s}" height="${s}" ${SV} stroke-width="${sw}" aria-hidden="true">${ICO[k]}</svg>`;

  /* ---- S0 两块小屏里的线描（480×230），深色画法：纸白线、深色填充、黄色点缀 ---- */
  const glass = (x, y) => `<path d="M${x - 9} ${y - 13}h18l-1.5 9a7.5 7.5 0 0 1-15 0z M${x} ${y + 3.5}v8 M${x - 6} ${y + 12}h12" fill="none" stroke="${PAPER}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ROWS = [44, 94, 144, 194], LW = [210, 168, 236, 186];
  const ILL_MENU = `<svg viewBox="0 0 480 230" width="480" height="230" aria-hidden="true">
    <rect x="70" y="16" width="340" height="206" rx="12" fill="#1C1B1F" stroke="${PAPER}" stroke-width="2.4"/>
    <rect class="p23-hl" x="82" y="${ROWS[0] - 20}" width="316" height="40" rx="9" fill="rgba(245, 196, 0, .12)" stroke="${YEL}" stroke-width="2.4"/>
    ${ROWS.map((y, i) => `${glass(112, y)}<rect x="138" y="${y - 5}" width="${LW[i]}" height="10" rx="5" fill="${DIM}"/>`).join('')}
    ${ROWS.map((y, i) => `<path class="p23-star p23-star${i}" d="M376 ${y - 11}l3.4 7 7.6 1.1-5.5 5.4 1.3 7.6-6.8-3.6-6.8 3.6 1.3-7.6-5.5-5.4 7.6-1.1z" fill="${YEL}"/>`).join('')}
  </svg>`;
  const ILL_TALK = `<svg viewBox="0 0 480 230" width="480" height="230" aria-hidden="true">
    <path d="M60 30h170a14 14 0 0 1 14 14v34a14 14 0 0 1-14 14H96l-22 18V92H60a14 14 0 0 1-14-14V44a14 14 0 0 1 14-14z" fill="#1C1B1F" stroke="${PAPER}" stroke-width="2.4" stroke-linejoin="round"/>
    <rect x="70" y="50" width="130" height="10" rx="5" fill="${DIM}"/><rect x="70" y="68" width="90" height="10" rx="5" fill="${DIM}"/>
    <path d="M190 112h216a14 14 0 0 1 14 14v58a14 14 0 0 1-14 14h-14v18l-22-18H190a14 14 0 0 1-14-14v-58a14 14 0 0 1 14-14z" fill="${YEL}"/>
    <rect class="p23-tl p23-tl0" x="200" y="132" width="180" height="10" rx="5" fill="${INK}"/>
    <rect class="p23-tl p23-tl1" x="200" y="152" width="200" height="10" rx="5" fill="${INK}"/>
    <rect class="p23-tl p23-tl2" x="200" y="172" width="130" height="10" rx="5" fill="${INK}"/>
  </svg>`;

  /* ---- S1 三个节点（中心 x）、连线 ---- */
  const NY = 420, NX = [300, 800, 1300];
  const html = `
<svg class="p23-ov" viewBox="0 0 1600 900" width="1600" height="900" aria-hidden="true">
  <path class="p23-wire draw" pathLength="1" data-in="1" style="--i:2" d="M${NX[0] + 95} ${NY}H${NX[1] - 110}"/>
  <path class="p23-wire draw" pathLength="1" data-in="1" style="--i:4" d="M${NX[1] + 110} ${NY}H${NX[2] - 95}"/>
  <g class="p23-ends" data-in="1" style="--i:4"><circle cx="${NX[0] + 95}" cy="${NY}" r="5"/><circle cx="${NX[1] - 110}" cy="${NY}" r="5"/><circle cx="${NX[1] + 110}" cy="${NY}" r="5"/><circle cx="${NX[2] - 95}" cy="${NY}" r="5"/></g>
  <circle class="p23-run p23-r1" cx="${NX[0] + 95}" cy="${NY}" r="9"/>
  <circle class="p23-run p23-r2" cx="${NX[1] + 110}" cy="${NY}" r="9"/>
</svg>

<!-- ========== S0 能做什么 ========== -->
<p class="p23-l1" data-in="0" data-out="1">一个加了<span class="p23-mk">知识库</span>的 agent</p>
<div class="p23-cd p23-cd1" data-in="0" data-out="1" style="--i:3"><div class="p23-ci">${ILL_MENU}</div><p class="p23-ct">酒单推荐</p></div>
<div class="p23-cd p23-cd2" data-in="0" data-out="1" style="--i:5"><div class="p23-ci">${ILL_TALK}</div><p class="p23-ct">酒水推销话术</p></div>

<!-- ========== S1 怎么做到 ========== -->
<div class="p23-nd p23-n1" data-in="1" style="--i:0"><i class="p23-ni">${ic('book', 84, 2.2)}</i></div>
<div class="p23-nd p23-n2" data-in="1" style="--i:3"><i class="p23-ni">${ic('chip', 88, 2.2)}</i></div>
<div class="p23-nd p23-n3" data-in="1" style="--i:5"><i class="p23-ni">${ic('talk', 84, 2.2)}</i></div>
<div class="p23-nl p23-nl1" data-in="1" style="--i:1"><b>知识库</b><span>酒单、推销话术</span></div>
<div class="p23-nl p23-nl2" data-in="1" style="--i:4"><b>agent</b><span>先查知识库，再回答</span></div>
<div class="p23-nl p23-nl3" data-in="1" style="--i:6"><b>回答客人</b><span>推荐酒、说话术</span></div>
<p class="p23-ans" data-in="1"><b>加知识库</b><span>它就<span class="p23-mk">懂你的酒单</span></span></p>
<p class="p23-todo" data-in="0"><span class="todo">待给：演示截图或录屏</span></p>`;

  const css = `
#p23 .p23-ov { position: absolute; left: 0; top: 0; overflow: visible; pointer-events: none; }
#p23 .p23-wire { fill: none; stroke: var(--fg); stroke-width: 3; stroke-linecap: round; }
#p23 .p23-ends { fill: var(--fg); }
#p23 .p23-run { fill: var(--yel); opacity: 0; filter: drop-shadow(0 0 7px rgba(245, 196, 0, .9)); }
#p23 .p23-todo { position: absolute; right: 72px; top: 818px; margin: 0; }
#p23 .p23-todo:not(.on) { translate: 0 0 !important; }
/* 黑底上的记号笔：字下面一道黄色粗下划线，从左往右刷出来，跟着所在那句的 .on 走 */
#p23 .p23-mk { position: relative; }
#p23 .p23-mk::after { content: ''; position: absolute; left: -.04em; right: -.04em; bottom: -.14em; height: .16em; border-radius: 2px; background: var(--yel); transform-origin: 0 50%; scale: 0 1; transition: scale 520ms var(--ez-out); }
#p23 .on .p23-mk::after { scale: 1 1; transition-delay: 640ms; }

/* ---------- S0 能做什么：两块深色小屏，名字在屏下面 ---------- */
#p23 .p23-l1 { position: absolute; left: 150px; top: 262px; margin: 0; font-size: 44px; line-height: 60px; font-weight: 600; -webkit-text-stroke: .012em currentColor; white-space: nowrap; }
#p23 .p23-cd { position: absolute; top: 386px; width: 600px; transition-duration: 640ms; transition-timing-function: var(--ez-out); }
#p23 .p23-cd1 { left: 150px; } #p23 .p23-cd2 { left: 850px; }
#p23 .p23-cd:not(.on) { translate: 0 90px; rotate: -7deg; }
#p23 .p23-cd.off { translate: 0 -30px; rotate: 0deg; }
#p23 .p23-ci { position: relative; height: 290px; box-sizing: border-box; border-radius: 18px; background: var(--panel); border: 1px solid var(--line-2); box-shadow: inset 0 1px 0 rgba(244, 242, 236, .06), inset 0 0 44px rgba(244, 242, 236, .035); display: grid; place-items: center; overflow: hidden; }
#p23 .p23-ci > svg { display: block; overflow: visible; }
#p23 .p23-ct { margin: 20px 4px 0; font-size: 32px; line-height: 44px; font-weight: 600; -webkit-text-stroke: .012em currentColor; white-space: nowrap; }
/* 酒单推荐：黄框在几行之间挪（第 1 → 3 → 2 → 4 行），挪到哪行哪行的星亮；8 秒一轮 */
#p23 .p23-hl { transform-box: view-box; }
#p23 .p23-star { opacity: 0; transform-box: fill-box; transform-origin: 50% 50%; }
#p23.cur[data-s="0"] .p23-hl { animation: p23hl 8s cubic-bezier(.6, 0, .25, 1) 1.4s infinite; }
@keyframes p23hl { 0%, 20% { translate: 0 0; } 25%, 45% { translate: 0 100px; } 50%, 70% { translate: 0 50px; } 75%, 95% { translate: 0 150px; } 100% { translate: 0 0; } }
${[0, 2, 1, 3].map((r, k) => `#p23.cur[data-s="0"] .p23-star${r} { animation: p23st${k} 8s ease-out 1.4s infinite; }
@keyframes p23st${k} { 0%, ${k * 25 + 3}% { opacity: 0; scale: .3; } ${k * 25 + 7}% { opacity: 1; scale: 1.25; } ${k * 25 + 10}%, ${k * 25 + 20}% { opacity: 1; scale: 1; } ${k * 25 + 23}%, 100% { opacity: 0; scale: 1; } }`).join('\n')}
/* 推销话术：黄气泡里的话一行行打出来，6 秒一轮 */
#p23 .p23-tl { transform-box: fill-box; transform-origin: 0 50%; scale: 0 1; }
#p23.cur[data-s="0"] .p23-tl { animation: p23tl 6s var(--ez-out) 1.6s infinite; }
#p23.cur[data-s="0"] .p23-tl1 { animation-name: p23tl1; }
#p23.cur[data-s="0"] .p23-tl2 { animation-name: p23tl2; }
@keyframes p23tl { 0%, 4% { scale: 0 1; } 14%, 86% { scale: 1 1; } 94%, 100% { scale: 0 1; } }
@keyframes p23tl1 { 0%, 16% { scale: 0 1; } 26%, 86% { scale: 1 1; } 94%, 100% { scale: 0 1; } }
@keyframes p23tl2 { 0%, 28% { scale: 0 1; } 38%, 86% { scale: 1 1; } 94%, 100% { scale: 0 1; } }
#p23.back .p23-tl, #p23.instant .p23-tl { scale: 1 1; }

/* ---------- S1 怎么做到 ---------- */
#p23 .p23-nd { position: absolute; top: ${NY - 95}px; width: 190px; height: 190px; box-sizing: border-box; border-radius: 26px; background: var(--panel); border: 1px solid var(--line-2); box-shadow: inset 0 1px 0 rgba(244, 242, 236, .06), inset 0 0 40px rgba(244, 242, 236, .035); display: grid; place-items: center; }
#p23 .p23-n1 { left: ${NX[0] - 95}px; } #p23 .p23-n3 { left: ${NX[2] - 95}px; }
#p23 .p23-n2 { left: ${NX[1] - 110}px; top: ${NY - 110}px; width: 220px; height: 220px; border: 2px solid var(--yel); box-shadow: inset 0 0 40px rgba(245, 196, 0, .1), 0 0 0 8px rgba(245, 196, 0, .07), 0 0 44px rgba(245, 196, 0, .2); }
#p23 .p23-ni { display: flex; font-style: normal; color: var(--yel); transform-box: fill-box; }
#p23 .p23-nl { position: absolute; top: ${NY + 130}px; translate: -50% 0; display: flex; flex-direction: column; align-items: center; gap: 4px; white-space: nowrap; }
#p23 .p23-nl:not(.on) { translate: -50% 24px; }
#p23 .p23-nl b { font-size: 32px; line-height: 44px; font-weight: 600; -webkit-text-stroke: .012em currentColor; }
#p23 .p23-nl span { font-size: 26px; line-height: 36px; color: var(--fg-2); }
#p23 .p23-nl1 { left: ${NX[0]}px; } #p23 .p23-nl2 { left: ${NX[1]}px; } #p23 .p23-nl3 { left: ${NX[2]}px; }
#p23 .p23-ans { position: absolute; left: 0; right: 0; top: 712px; margin: 0; display: flex; justify-content: center; align-items: center; gap: 30px; font-size: 44px; line-height: 60px; font-weight: 600; -webkit-text-stroke: .015em currentColor; white-space: nowrap; }
/* 黄章：黄底墨黑字，外面一圈黄色细线当章框，转 -3° */
#p23 .p23-ans b { padding: 0 18px 2px; border-radius: 9px; background: var(--yel); color: var(--blk); font-weight: 600; outline: 2px solid var(--yel); outline-offset: 5px; rotate: -3deg; }
#p23 .p23-ans.on { transition-delay: 1500ms; }
#p23 .p23-ans.on .p23-mk::after { transition-delay: 2000ms; }
/* 光点：5 秒一轮。知识库亮 → 光点跑到 agent → agent 弹一下 → 光点跑到回答 → 回答亮 */
#p23 .p23-n1 .p23-ni, #p23 .p23-n3 .p23-ni { transition: color 300ms; }
#p23.cur[data-s="1"] .p23-r1 { animation: p23r1 5s linear 1.2s infinite; }
#p23.cur[data-s="1"] .p23-r2 { animation: p23r2 5s linear 1.2s infinite; }
#p23.cur[data-s="1"] .p23-n2 .p23-ni { animation: p23pl 5s linear 1.2s infinite; }
#p23.cur[data-s="1"] .p23-n3 .p23-ni { animation: p23lt 5s linear 1.2s infinite; }
@keyframes p23r1 { 0%, 5% { opacity: 0; translate: 0 0; } 7% { opacity: 1; translate: 0 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); } 33% { opacity: 1; translate: ${NX[1] - 110 - NX[0] - 95}px 0; } 35%, 100% { opacity: 0; translate: ${NX[1] - 110 - NX[0] - 95}px 0; } }
@keyframes p23r2 { 0%, 42% { opacity: 0; translate: 0 0; } 44% { opacity: 1; translate: 0 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); } 70% { opacity: 1; translate: ${NX[2] - 95 - NX[1] - 110}px 0; } 72%, 100% { opacity: 0; translate: ${NX[2] - 95 - NX[1] - 110}px 0; } }
@keyframes p23pl { 0%, 34% { scale: 1; } 38% { scale: 1.14; } 42%, 100% { scale: 1; } }
@keyframes p23lt { 0%, 71% { scale: 1; } 75% { scale: 1.14; } 80%, 100% { scale: 1; } }
`;

  Deck.page({
    id: 'p23', mod: 3, short: '酒水 agent', title: '案例一：加了知识库的 agent', states: 2, theme: 'ink',
    steps: ['能做什么', '怎么做到'],
    html, css,
  });
})();
