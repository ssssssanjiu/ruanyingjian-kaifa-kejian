/* P23 案例一：加了知识库的 agent（黑底 ink，v19，2 个状态）。
   v19（用户 2026-12-05）：新的一页。用户原话「案例一是一个加了知识库的 agent，主要是酒水推销话术和酒单推荐」。
   具体酒单、话术、用的哪个平台都还没给：页面只讲这两件事和「知识库 → agent → 回答」这条路，不编酒名、不编对话（对话里的字都画成灰条）；演示位标「待给」。
   v20（用户 2026-12-05「18 太丑，丰富一点」）：两个状态都重画。
   v21（用户 2026-12-05「agent 是在小机器人上的，不是在手机上的」）：S0 右边的手机换成 Moji 实拍（和 P22 同一张卡、同一套屏幕表情），
      对话不再装在手机框里，而是围着机器人说：客人的话（带声波）在右边一列右对齐，Moji 的回答左对齐、尾巴朝向 Moji，Moji 说话时右侧冒声波弧。
      Moji 屏幕跟着对话换表情：客人说话时「听」（眼睛往上看 + 三个点）→ 回答时「说」（笑眼 + 嘴一张一合）→ 一轮结束回到平静。
      S1 中间的 agent 节点从芯片换成 Moji 线描（黄色），标题改「小机器人上的酒水 agent」。
   S0 能做什么：左边一句（「知识库」刷黄线）+ 两条能力（酒单推荐 / 酒水推销话术），右边 Moji 在跑这个 agent：
      客人问一句 → Moji 查知识库、回一张酒单卡（四行，挑中的那行亮黄星）→ 客人再问 → Moji 回一个黄色话术气泡（字一行行打出来），10 秒一轮循环。
      对话出到哪一类，左边那一条就亮（编号变纸白、名字变亮、右边一道黄线）。
   S1 怎么做到：三个插画节点连成一条线：知识库（三张叠着的资料：酒单 / 话术）→ agent（Moji 线描 + 两圈虚线慢慢转）→ 回答客人（一问一答两个气泡）；
      黄色光点沿线跑，到哪个节点哪个亮一下；最后一句：黄章「加知识库」+「它就懂你的酒单」（下面刷黄线）。右下角「待给：演示」。 */
(() => {
  const SV = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
  const PAPER = '#F4F2EC', INK = '#0B0B0D', YEL = '#F5C400', DIM = 'rgba(244, 242, 236, .3)', DIM2 = 'rgba(244, 242, 236, .18)';
  const ICO = {
    book: '<path d="M8 10h11a5 5 0 0 1 5 5v25a4 4 0 0 0-4-4H8z"/><path d="M40 10H29a5 5 0 0 0-5 5v25a4 4 0 0 1 4-4h12z"/><path d="M13 18h6M13 24h6M29 18h6M29 24h6" opacity=".6"/>',
    chip: '<rect x="13" y="13" width="22" height="22" rx="3"/><rect x="19" y="19" width="10" height="10" rx="1.6"/><path d="M19 7v6M24 7v6M29 7v6M19 35v6M24 35v6M29 35v6M7 19h6M7 24h6M7 29h6M35 19h6M35 24h6M35 29h6"/>',
    talk: '<path d="M10 12h28a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H22l-8 6v-6h-4a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z"/><path d="M15 21h18M15 27h12"/>',
    glass: '<path d="M15 6h18l-2 12a7 7 0 0 1-14 0z"/><path d="M24 25v13M17 39h14"/>',
    spk: '<path d="M8 19h7l10-8v26l-10-8H8z"/><path class="p23-sw1" d="M31 18a8 8 0 0 1 0 12"/><path class="p23-sw2" d="M36 13a15 15 0 0 1 0 22"/>',
  };
  const ic = (k, s, sw = 2.6) => `<svg viewBox="0 0 48 48" width="${s}" height="${s}" ${SV} stroke-width="${sw}" aria-hidden="true">${ICO[k]}</svg>`;
  const glass = (x, y, c = PAPER) => `<path d="M${x - 7} ${y - 10}h14l-1.2 7a5.8 5.8 0 0 1-11.6 0z M${x} ${y + 2.8}v6 M${x - 4.6} ${y + 9.2}h9.2" fill="none" stroke="${c}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>`;
  const star = (x, y, r, cls) => { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; p.push(`${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`); } return `<path class="${cls}" d="M${p.join('L')}Z"/>`; };

  /* ---------- S0：Moji 跑着这个 agent，对话围着它说（全是灰条，不编字） ---------- */
  // Moji 卡：360×360（里框 336），实拍摆法和屏幕椭圆跟 P22 一模一样
  const RB = { x: 850, y: 262 };
  const SE = { x: 104, y: 57.6, w: 188.8, h: 240 };
  // 右边一列对话
  const CH = { x: 1250, y: 236, w: 290 };
  const T = 10;   // 一轮 10 秒
  // 每条消息出现的时刻（占一轮的百分比）。客人 1 → 酒单卡 → 客人 2 → 话术
  const AT = { m1: 4, m2: 14, m3: 44, m4: 54 };
  const MENU_W = [120, 92, 138, 104];
  const menuRows = MENU_W.map((w, i) => `<div class="p23-mr${i === 2 ? ' p23-pick' : ''}"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${glass(12, 11, i === 2 ? YEL : PAPER)}</svg><i style="width:${w}px"></i>${i === 2 ? `<svg class="p23-pst" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${star(12, 12.5, 10, 'p23-pstp')}</svg>` : ''}</div>`).join('');
  // Moji 屏幕上的表情：平静 / 听（眼睛往上看 + 三个点）/ 说（笑眼 + 嘴一张一合）
  const FACE = {
    calm: '<g class="p23-eye"><rect x="33" y="33" width="11" height="24" rx="5.5" stroke="none"/><rect x="56" y="33" width="11" height="24" rx="5.5" stroke="none"/></g>',
    think: '<rect x="38" y="26" width="11" height="20" rx="5.5" stroke="none"/><rect x="61" y="26" width="11" height="20" rx="5.5" stroke="none"/><circle class="p23-dt" cx="38" cy="70" r="4.5" stroke="none" style="--d:0"/><circle class="p23-dt" cx="50" cy="70" r="4.5" stroke="none" style="--d:1"/><circle class="p23-dt" cx="62" cy="70" r="4.5" stroke="none" style="--d:2"/>',
    talk: '<path d="M29 45q9-13 18 0M53 45q9-13 18 0" fill="none" stroke-width="6.5"/><ellipse class="p23-mo" cx="50" cy="66" rx="11" ry="8" stroke="none"/>',
  };
  const face = (k) => `<svg class="p23-fc p23-f-${k}" viewBox="0 0 100 100" aria-hidden="true"><g fill="currentColor" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${FACE[k]}</g></svg>`;
  const robot = `<div class="p23-rb"><div class="p23-rbi"><img class="p23-rph" src="assets/cases/moji/front.jpg" alt="Moji 2 实拍">
    <div class="p23-scr">${face('calm')}${face('think')}${face('talk')}</div></div></div>
    <svg class="p23-snd" viewBox="0 0 30 80" aria-hidden="true"><path class="p23-sa1" d="M6 28a16 16 0 0 1 0 24"/><path class="p23-sa2" d="M14 18a30 30 0 0 1 0 44"/><path class="p23-sa3" d="M22 8a44 44 0 0 1 0 64"/></svg>
    <div class="p23-rbl"><b>Moji · 酒水 agent</b><span><i></i>知识库已接入</span></div>`;
  const wave = `<em class="p23-wv">${[0, 1, 2, 3, 4].map((k) => `<i style="--k:${k}"></i>`).join('')}</em>`;
  const chat = `<div class="p23-chat">
      <div class="p23-m p23-u p23-m1">${wave}<div class="p23-bs"><i class="p23-b" style="width:140px"></i><i class="p23-b" style="width:90px"></i></div></div>
      <div class="p23-m p23-a p23-m2"><div class="p23-menu"><div class="p23-mh">${ic('book', 18, 2.8)}<b>查知识库 · 酒单</b></div>${menuRows}</div></div>
      <div class="p23-m p23-u p23-m3">${wave}<div class="p23-bs"><i class="p23-b" style="width:116px"></i></div></div>
      <div class="p23-m p23-a p23-y p23-m4"><em class="p23-spk">${ic('spk', 28, 3)}</em><div class="p23-bs"><i class="p23-b p23-tl" style="width:176px;--k:0"></i><i class="p23-b p23-tl" style="width:196px;--k:1"></i><i class="p23-b p23-tl" style="width:128px;--k:2"></i></div></div>
    </div>`;
  const CAP = [['酒单推荐', 'glass'], ['酒水推销话术', 'talk']];
  const capHTML = CAP.map(([t, k], i) => `<div class="p23-cap p23-cap${i + 1}" data-in="0" data-out="1" style="--i:${3 + i * 2}"><i class="p23-cn">0${i + 1}</i><i class="p23-ci">${ic(k, 34, 2.4)}</i><b>${t}</b></div>`).join('');

  /* ---------- S1：三个插画节点（中心 x）、连线 ---------- */
  const NY = 430, NX = [300, 800, 1300];
  // 知识库：三张叠着的资料，最前面是酒单（酒杯 + 灰条），后面一张是话术（气泡 + 灰条）
  const sheet = (cls, title, body) => `<div class="p23-sh ${cls}"><div class="p23-sht">${title}</div>${body}</div>`;
  const KB = `<div class="p23-kb">
    ${sheet('p23-sh3', '', '')}
    ${sheet('p23-sh2', `${ic('talk', 20, 2.8)}<b>话术</b>`, '<i style="width:82%"></i><i style="width:64%"></i><i style="width:74%"></i>')}
    ${sheet('p23-sh1', `${ic('glass', 20, 2.8)}<b>酒单</b>`, [72, 56, 80, 62].map((w) => `<p><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">${glass(12, 11)}</svg><i style="width:${w}%"></i></p>`).join(''))}
  </div>`;
  const AG = `<div class="p23-ag"><svg class="p23-rings" viewBox="0 0 240 240" aria-hidden="true"><circle class="p23-rg1" cx="120" cy="120" r="112"/><circle class="p23-rg2" cx="120" cy="120" r="96"/></svg>
    <div class="p23-agc"><svg class="p23-ni" viewBox="0 0 120 120" width="122" height="122" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="58" cy="58" r="48"/><ellipse cx="65" cy="58" rx="33" ry="41" transform="rotate(4 65 58)" fill="#0B0B0D"/>
      <g class="p23-ne" fill="currentColor" stroke="none"><rect x="53" y="44" width="7" height="15" rx="3.5"/><rect x="69" y="44" width="7" height="15" rx="3.5"/></g>
      <path d="M57 70q8 6 16 0"/><path d="M30 114h56" opacity=".5"/></svg></div></div>`;
  const AN = `<div class="p23-an"><div class="p23-ab p23-ab1"><i style="width:96px"></i></div><div class="p23-ab p23-ab2"><i style="width:150px"></i><i style="width:118px"></i></div>
    <span class="p23-astar"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">${star(12, 12.5, 10, 'p23-astp')}</svg></span></div>`;

  const html = `
<svg class="p23-ov" viewBox="0 0 1600 900" width="1600" height="900" aria-hidden="true">
  <path class="p23-wire draw" pathLength="1" data-in="1" style="--i:2" d="M${NX[0] + 130} ${NY}H${NX[1] - 124}"/>
  <path class="p23-wire draw" pathLength="1" data-in="1" style="--i:4" d="M${NX[1] + 124} ${NY}H${NX[2] - 130}"/>
  <g class="p23-ends" data-in="1" style="--i:4"><circle cx="${NX[0] + 130}" cy="${NY}" r="5"/><circle cx="${NX[1] - 124}" cy="${NY}" r="5"/><circle cx="${NX[1] + 124}" cy="${NY}" r="5"/><circle cx="${NX[2] - 130}" cy="${NY}" r="5"/></g>
  <circle class="p23-run p23-r1" cx="${NX[0] + 130}" cy="${NY}" r="9"/>
  <circle class="p23-run p23-r2" cx="${NX[1] + 124}" cy="${NY}" r="9"/>
</svg>

<!-- ========== S0 能做什么 ========== -->
<p class="p23-l1" data-in="0" data-out="1">一个加了<span class="p23-mk">知识库</span>的 agent</p>
${capHTML}
<div class="p23-pw" data-in="0" data-out="1" style="--i:2">${robot}</div>
<div class="p23-cw" data-in="0" data-out="1" style="--i:3">${chat}</div>

<!-- ========== S1 怎么做到 ========== -->
<div class="p23-nd p23-n1" data-in="1" style="--i:0">${KB}</div>
<div class="p23-nd p23-n2" data-in="1" style="--i:3">${AG}</div>
<div class="p23-nd p23-n3" data-in="1" style="--i:5">${AN}</div>
<div class="p23-nl p23-nl1" data-in="1" style="--i:1"><b>知识库</b><span>酒单、推销话术</span></div>
<div class="p23-nl p23-nl2" data-in="1" style="--i:4"><b>agent（在 Moji 上）</b><span>先查知识库，再开口</span></div>
<div class="p23-nl p23-nl3" data-in="1" style="--i:6"><b>说给客人听</b><span>推荐酒、说话术</span></div>
<p class="p23-ans" data-in="1"><b>加知识库</b><span>它就<span class="p23-mk">懂你的酒单</span></span></p>
<p class="p23-todo" data-in="0"><span class="todo">待给：演示截图或录屏</span></p>`;

  // S0 手机消息的循环：出现 → 一直在 → 一轮快结束时一起淡掉
  const msgKF = (n, at) => `@keyframes p23${n} { 0%, ${at}% { opacity: 0; translate: 0 18px; scale: .96; } ${at + 3}%, 92% { opacity: 1; translate: 0 0; scale: 1; } 97%, 100% { opacity: 0; translate: 0 0; scale: 1; } }`;
  const css = `
#p23 .p23-ov { position: absolute; left: 0; top: 0; overflow: visible; pointer-events: none; }
#p23 .p23-wire { fill: none; stroke: var(--fg); stroke-width: 3; stroke-linecap: round; }
#p23 .p23-ends { fill: var(--fg); }
#p23 .p23-run { fill: var(--yel); opacity: 0; filter: drop-shadow(0 0 7px rgba(245, 196, 0, .9)); }
#p23 .p23-todo { position: absolute; right: 72px; top: 830px; margin: 0; }
#p23 .p23-todo:not(.on) { translate: 0 0 !important; }
/* 黑底上的记号笔：字下面一道黄色粗下划线，从左往右刷出来，跟着所在那句的 .on 走 */
#p23 .p23-mk { position: relative; }
#p23 .p23-mk::after { content: ''; position: absolute; left: -.04em; right: -.04em; bottom: -.14em; height: .16em; border-radius: 2px; background: var(--yel); transform-origin: 0 50%; scale: 0 1; transition: scale 520ms var(--ez-out); }
#p23 .on .p23-mk::after { scale: 1 1; transition-delay: 640ms; }

/* ---------- S0 左：一句 + 两条能力 ---------- */
#p23 .p23-l1 { position: absolute; left: 150px; top: 300px; margin: 0; font-size: 50px; line-height: 68px; font-weight: 600; -webkit-text-stroke: .012em currentColor; white-space: nowrap; }
#p23 .p23-cap { position: absolute; left: 150px; width: 640px; height: 88px; box-sizing: border-box; display: flex; align-items: center; gap: 20px; padding: 0 24px 0 20px; border-radius: 18px; border: 1.5px solid var(--line-2); }
#p23 .p23-cap1 { top: 434px; } #p23 .p23-cap2 { top: 542px; }
#p23 .p23-cap::after { content: ''; position: absolute; left: -1.5px; top: 18px; bottom: 18px; width: 4px; border-radius: 2px; background: var(--yel); opacity: 0; }
#p23 .p23-cn { width: 44px; height: 44px; flex: none; display: grid; place-items: center; border: 1.5px solid var(--line-2); border-radius: 10px; font: 700 20px/1 var(--k-mono); font-style: normal; color: var(--fg-2); }
#p23 .p23-ci { display: flex; color: var(--yel); font-style: normal; }
#p23 .p23-cap b { font-size: 34px; line-height: 44px; font-weight: 600; color: var(--fg-2); white-space: nowrap; }
/* 手机里出到哪一类，这一条就亮。停着不动（往回翻、直接打开）时两条都亮 */
#p23 .p23-cap b, #p23 .p23-cn { transition: color 300ms; }
#p23:not(.cur) .p23-cap b, #p23.instant .p23-cap b { color: var(--fg); }
#p23.cur[data-s="0"] .p23-cap1 { animation: p23c1 ${T}s linear infinite; }
#p23.cur[data-s="0"] .p23-cap2 { animation: p23c2 ${T}s linear infinite; }
#p23.cur[data-s="0"] .p23-cap1::after { animation: p23c1a ${T}s linear infinite; }
#p23.cur[data-s="0"] .p23-cap2::after { animation: p23c2a ${T}s linear infinite; }
#p23.cur[data-s="0"] .p23-cap1 b, #p23.cur[data-s="0"] .p23-cap1 .p23-cn { animation: p23c1b ${T}s linear infinite; }
#p23.cur[data-s="0"] .p23-cap2 b, #p23.cur[data-s="0"] .p23-cap2 .p23-cn { animation: p23c2b ${T}s linear infinite; }
@keyframes p23c1 { 0%, ${AT.m2}% { border-color: var(--line-2); } ${AT.m2 + 2}%, ${AT.m3}% { border-color: rgba(245, 196, 0, .7); } ${AT.m3 + 2}%, 100% { border-color: var(--line-2); } }
@keyframes p23c2 { 0%, ${AT.m4}% { border-color: var(--line-2); } ${AT.m4 + 2}%, 92% { border-color: rgba(245, 196, 0, .7); } 95%, 100% { border-color: var(--line-2); } }
@keyframes p23c1a { 0%, ${AT.m2}% { opacity: 0; } ${AT.m2 + 2}%, ${AT.m3}% { opacity: 1; } ${AT.m3 + 2}%, 100% { opacity: 0; } }
@keyframes p23c2a { 0%, ${AT.m4}% { opacity: 0; } ${AT.m4 + 2}%, 92% { opacity: 1; } 95%, 100% { opacity: 0; } }
@keyframes p23c1b { 0%, ${AT.m2}% { color: var(--fg-2); } ${AT.m2 + 2}%, ${AT.m3}% { color: var(--fg); } ${AT.m3 + 2}%, 100% { color: var(--fg-2); } }
@keyframes p23c2b { 0%, ${AT.m4}% { color: var(--fg-2); } ${AT.m4 + 2}%, 92% { color: var(--fg); } 95%, 100% { color: var(--fg-2); } }

/* ---------- S0 右：Moji（实拍卡，和 P22 同一张）+ 围着它的对话 ---------- */
#p23 .p23-pw { position: absolute; left: ${RB.x}px; top: ${RB.y}px; width: 360px; height: 360px; transition-duration: 680ms; transition-timing-function: var(--ez-out); }
#p23 .p23-pw:not(.on) { translate: -40px 30px !important; rotate: -4deg; }
#p23 .p23-pw.off { translate: 0 -30px !important; rotate: 0deg; }
#p23 .p23-pw::before { content: ''; position: absolute; left: -50px; right: -50px; bottom: -40px; height: 90px; border-radius: 50%; background: radial-gradient(closest-side, rgba(245, 196, 0, .16), rgba(245, 196, 0, 0)); }
#p23 .p23-rb { position: relative; width: 360px; height: 360px; box-sizing: border-box; padding: 10px; background: var(--panel); border: 2px solid rgba(244, 242, 236, .42); border-radius: 24px; box-shadow: 0 30px 60px rgba(0, 0, 0, .5); }
#p23 .p23-rbi { position: relative; width: 336px; height: 336px; border-radius: 14px; overflow: hidden; background: #0E0E10; }
#p23 .p23-rph { position: absolute; left: -72px; top: -56px; width: 480px; height: 480px; max-width: none; display: block; }
#p23 .p23-scr { position: absolute; left: ${SE.x}px; top: ${SE.y}px; width: ${SE.w}px; height: ${SE.h}px; border-radius: 50%; overflow: hidden; rotate: 3deg; color: #F4F2EC; }
#p23 .p23-fc { position: absolute; left: 50%; top: 50%; width: 104px; height: 104px; margin: -52px 0 0 -52px; display: block; opacity: 0; }
/* 停着不动（往回翻、直接打开）时：说话的脸 */
#p23 .p23-f-talk { opacity: 1; }
#p23 .p23-eye, #p23 .p23-dt, #p23 .p23-mo { transform-box: fill-box; transform-origin: 50% 50%; }
#p23 .p23-snd { position: absolute; left: 366px; top: 140px; width: 30px; height: 80px; overflow: visible; fill: none; stroke: var(--yel); stroke-width: 3; stroke-linecap: round; }
#p23 .p23-rbl { position: absolute; left: 0; right: 0; top: 384px; display: flex; flex-direction: column; align-items: center; gap: 4px; white-space: nowrap; }
#p23 .p23-rbl b { font: 600 26px/34px var(--k-latin); color: var(--fg); }
#p23 .p23-rbl span { display: flex; align-items: center; gap: 8px; font-size: 20px; line-height: 28px; color: var(--mute); }
#p23 .p23-rbl span i { width: 9px; height: 9px; border-radius: 50%; background: var(--ok, #5BD18B); }
/* 对话一列 */
#p23 .p23-cw { position: absolute; left: ${CH.x}px; top: ${CH.y}px; width: ${CH.w}px; transition-duration: 680ms; transition-timing-function: var(--ez-out); }
#p23 .p23-cw:not(.on) { translate: 40px 0 !important; }
#p23 .p23-cw.off { translate: 0 -30px !important; }
#p23 .p23-chat { display: flex; flex-direction: column; gap: 14px; }
#p23 .p23-m { display: flex; flex-direction: column; gap: 8px; padding: 13px 16px; border-radius: 18px; transform-origin: 0 100%; }
#p23 .p23-bs { display: flex; flex-direction: column; gap: 8px; }
#p23 .p23-b { display: block; height: 9px; border-radius: 5px; background: ${DIM}; }
#p23 .p23-u { align-self: flex-end; flex-direction: row; align-items: center; gap: 12px; background: #2A2A30; border-bottom-right-radius: 6px; transform-origin: 100% 100%; }
#p23 .p23-u .p23-bs { align-items: flex-end; }
#p23 .p23-a { align-self: flex-start; background: #1E1E23; border: 1px solid var(--line-2); border-bottom-left-radius: 6px; }
#p23 .p23-y { flex-direction: row; align-items: center; gap: 12px; background: var(--yel); border-color: var(--yel); }
#p23 .p23-y .p23-b { background: rgba(11, 11, 13, .82); }
#p23 .p23-spk { display: flex; font-style: normal; color: var(--blk); }
/* 客人说话：五根声波条 */
#p23 .p23-wv { display: flex; align-items: center; gap: 3px; height: 30px; font-style: normal; }
#p23 .p23-wv i { width: 4px; height: 26px; border-radius: 2px; background: var(--fg-2); scale: 1 calc(.35 + .15 * var(--k)); }
#p23 .p23-wv i:nth-child(4) { scale: 1 .7; } #p23 .p23-wv i:nth-child(5) { scale: 1 .4; }
#p23 .p23-menu { width: 236px; }
#p23 .p23-mh { display: flex; align-items: center; gap: 8px; color: var(--yel); padding-bottom: 8px; margin-bottom: 4px; border-bottom: 1px dashed var(--line-2); }
#p23 .p23-mh b { font-size: 18px; line-height: 24px; font-weight: 600; color: var(--fg-2); white-space: nowrap; }
#p23 .p23-mr { position: relative; display: flex; align-items: center; gap: 10px; height: 34px; padding: 0 6px; border-radius: 8px; }
#p23 .p23-mr > i { height: 9px; border-radius: 5px; background: ${DIM2}; }
#p23 .p23-mr svg { flex: none; }
#p23 .p23-pick { background: rgba(245, 196, 0, .12); box-shadow: inset 0 0 0 1.5px var(--yel); }
#p23 .p23-pick > i { background: rgba(245, 196, 0, .55); }
#p23 .p23-pst { position: absolute; right: 6px; transform-origin: 50% 50%; }
#p23 .p23-pstp { fill: var(--yel); }
/* Moji 的脸、声波弧、卡框，跟着对话走（时刻同 AT） */
#p23.cur[data-s="0"] .p23-f-calm { animation: p23fc ${T}s linear infinite both; }
#p23.cur[data-s="0"] .p23-f-think { animation: p23ft ${T}s linear infinite both; }
#p23.cur[data-s="0"] .p23-f-talk { animation: p23fk ${T}s linear infinite both; }
@keyframes p23fc { 0%, ${AT.m1}% { opacity: 1; } ${AT.m1 + .2}%, 92% { opacity: 0; } 92.2%, 100% { opacity: 1; } }
@keyframes p23ft { 0%, ${AT.m1}% { opacity: 0; } ${AT.m1 + .2}%, ${AT.m2}% { opacity: 1; } ${AT.m2 + .2}%, ${AT.m3}% { opacity: 0; } ${AT.m3 + .2}%, ${AT.m4}% { opacity: 1; } ${AT.m4 + .2}%, 100% { opacity: 0; } }
@keyframes p23fk { 0%, ${AT.m2}% { opacity: 0; } ${AT.m2 + .2}%, ${AT.m3}% { opacity: 1; } ${AT.m3 + .2}%, ${AT.m4}% { opacity: 0; } ${AT.m4 + .2}%, 92% { opacity: 1; } 92.2%, 100% { opacity: 0; } }
#p23.cur[data-s="0"] .p23-eye { animation: p23blink 3.2s ease-in-out infinite; }
@keyframes p23blink { 0%, 80%, 90%, 100% { scale: 1 1; } 85% { scale: 1 .12; } }
#p23.cur[data-s="0"] .p23-dt { animation: p23dt 900ms ease-in-out infinite; animation-delay: calc(var(--d) * 150ms); }
@keyframes p23dt { 0%, 100% { opacity: .35; translate: 0 0; } 40% { opacity: 1; translate: 0 -5px; } }
#p23.cur[data-s="0"] .p23-mo { animation: p23mo 360ms ease-in-out infinite alternate; }
@keyframes p23mo { from { scale: 1 .25; } to { scale: 1 1; } }
#p23 .p23-snd path { opacity: .9; }
#p23.cur[data-s="0"] .p23-snd { animation: p23snd ${T}s linear infinite both; }
@keyframes p23snd { 0%, ${AT.m2}% { opacity: 0; } ${AT.m2 + 1}%, ${AT.m3}% { opacity: 1; } ${AT.m3 + 1}%, ${AT.m4}% { opacity: 0; } ${AT.m4 + 1}%, 91% { opacity: 1; } 93%, 100% { opacity: 0; } }
#p23.cur[data-s="0"] .p23-snd path { animation: p23sa 1.2s ease-out infinite; }
#p23.cur[data-s="0"] .p23-snd .p23-sa2 { animation-delay: 200ms; } #p23.cur[data-s="0"] .p23-snd .p23-sa3 { animation-delay: 400ms; }
@keyframes p23sa { 0% { opacity: 0; } 30% { opacity: 1; } 100% { opacity: 0; } }
#p23.cur[data-s="0"] .p23-rb { animation: p23rbk ${T}s linear infinite both; }
@keyframes p23rbk { 0%, ${AT.m2 - 3}% { border-color: rgba(244, 242, 236, .42); box-shadow: 0 30px 60px rgba(0, 0, 0, .5); } ${AT.m2 - 1}%, ${AT.m2 + 2}% { border-color: var(--yel); box-shadow: 0 0 0 6px rgba(245, 196, 0, .14), 0 30px 60px rgba(0, 0, 0, .5); } ${AT.m2 + 6}%, 100% { border-color: rgba(244, 242, 236, .42); box-shadow: 0 30px 60px rgba(0, 0, 0, .5); } }
#p23.cur[data-s="0"] .p23-wv i { animation: p23wv 520ms ease-in-out infinite alternate; animation-delay: calc(var(--k) * -110ms); }
@keyframes p23wv { from { scale: 1 .25; } to { scale: 1 1; } }
/* 循环：只在 S0、本页是当前页时跑；不跑的时候（往回翻、直接打开）停在全部出完的样子 */
${['m1', 'm2', 'm3', 'm4'].map((n) => `#p23.cur[data-s="0"] .p23-${n} { animation: p23${n} ${T}s var(--ez-out) infinite both; }\n${msgKF(n, AT[n])}`).join('\n')}
#p23 .p23-pick, #p23 .p23-pst { transform-box: fill-box; }
#p23.cur[data-s="0"] .p23-pick { animation: p23pk ${T}s linear infinite both; }
@keyframes p23pk { 0%, ${AT.m2 + 6}% { background-color: rgba(245, 196, 0, 0); box-shadow: inset 0 0 0 1.5px rgba(245, 196, 0, 0); } ${AT.m2 + 9}%, 100% { background-color: rgba(245, 196, 0, .12); box-shadow: inset 0 0 0 1.5px var(--yel); } }
#p23.cur[data-s="0"] .p23-pst { animation: p23ps ${T}s var(--ez-out) infinite both; }
@keyframes p23ps { 0%, ${AT.m2 + 8}% { opacity: 0; scale: .3; } ${AT.m2 + 11}% { opacity: 1; scale: 1.35; } ${AT.m2 + 14}%, 100% { opacity: 1; scale: 1; } }
#p23 .p23-tl { transform-origin: 0 50%; }
#p23.cur[data-s="0"] .p23-tl { animation: p23tl ${T}s linear infinite both; animation-delay: calc(var(--k) * ${T * .045}s); }
@keyframes p23tl { 0%, ${AT.m4 + 2}% { scale: 0 1; } ${AT.m4 + 8}%, 100% { scale: 1 1; } }

/* ---------- S1 怎么做到：三个插画节点 ---------- */
#p23 .p23-nd { position: absolute; top: ${NY - 110}px; width: 260px; height: 220px; display: grid; place-items: center; }
#p23 .p23-n1 { left: ${NX[0] - 130}px; } #p23 .p23-n2 { left: ${NX[1] - 130}px; } #p23 .p23-n3 { left: ${NX[2] - 130}px; }
#p23 .p23-nd:not(.on) { translate: 0 40px; }
/* 知识库：三张叠着的资料 */
#p23 .p23-kb { position: relative; width: 220px; height: 210px; }
#p23 .p23-sh { position: absolute; left: 30px; top: 18px; width: 160px; height: 186px; box-sizing: border-box; padding: 14px 16px; border-radius: 14px; border: 1.5px solid var(--line-2); background: var(--panel); box-shadow: 0 10px 24px rgba(0, 0, 0, .4); transition: rotate 600ms var(--ez-out), translate 600ms var(--ez-out); }
#p23 .p23-sh > i { display: block; height: 8px; margin-top: 12px; border-radius: 4px; background: ${DIM2}; }
#p23 .p23-sh3 { rotate: -14deg; translate: -26px 10px; background: var(--panel-2); }
#p23 .p23-sh2 { rotate: 9deg; translate: 30px -2px; }
#p23 .p23-sh1 { border-color: rgba(244, 242, 236, .5); background: #1C1C20; }
#p23 .p23-nd:not(.on) .p23-sh { rotate: 0deg; translate: 0 0; }
#p23 .p23-sht { display: flex; align-items: center; gap: 6px; height: 26px; color: var(--yel); }
#p23 .p23-sht b { font-size: 20px; font-weight: 600; color: var(--fg); }
#p23 .p23-sh1 p { display: flex; align-items: center; gap: 6px; margin: 11px 0 0; }
#p23 .p23-sh1 p i { display: block; height: 8px; border-radius: 4px; background: ${DIM}; }
#p23 .p23-sh1 p:nth-of-type(3) i { background: rgba(245, 196, 0, .6); }
/* agent：芯片 + 两圈虚线慢慢反向转 */
#p23 .p23-ag { position: relative; width: 240px; height: 240px; display: grid; place-items: center; }
#p23 .p23-rings { position: absolute; inset: 0; overflow: visible; }
#p23 .p23-rings circle { fill: none; stroke-width: 1.5; transform-box: view-box; transform-origin: 120px 120px; }
#p23 .p23-rg1 { stroke: rgba(245, 196, 0, .45); stroke-dasharray: 3 10; }
#p23 .p23-rg2 { stroke: rgba(244, 242, 236, .25); stroke-dasharray: 14 8; }
#p23.cur[data-s="1"] .p23-rg1 { animation: p23spin 18s linear infinite; }
#p23.cur[data-s="1"] .p23-rg2 { animation: p23spin 12s linear infinite reverse; }
@keyframes p23spin { to { rotate: 360deg; } }
#p23 .p23-agc { width: 170px; height: 170px; box-sizing: border-box; display: grid; place-items: center; border-radius: 30px; border: 2px solid var(--yel); background: var(--panel); box-shadow: inset 0 0 40px rgba(245, 196, 0, .1), 0 0 0 8px rgba(245, 196, 0, .07), 0 0 44px rgba(245, 196, 0, .22); }
#p23 .p23-ni { display: block; color: var(--yel); }
#p23 .p23-ne { transform-box: fill-box; transform-origin: 50% 50%; }
#p23.cur[data-s="1"] .p23-ne { animation: p23blink 3.2s ease-in-out 1s infinite; }
/* 回答客人：一问一答两个气泡 + 一颗星 */
#p23 .p23-an { position: relative; width: 240px; height: 200px; }
#p23 .p23-ab { position: absolute; display: flex; flex-direction: column; gap: 9px; padding: 15px 18px; border-radius: 18px; }
#p23 .p23-ab > i { display: block; height: 9px; border-radius: 5px; }
#p23 .p23-ab1 { right: 10px; top: 20px; background: #2A2A30; border-bottom-right-radius: 6px; }
#p23 .p23-ab1 > i { background: ${DIM}; }
#p23 .p23-ab2 { left: 0; top: 86px; background: var(--yel); border-bottom-left-radius: 6px; }
#p23 .p23-ab2 > i { background: rgba(11, 11, 13, .82); }
#p23 .p23-astar { position: absolute; left: 176px; top: 66px; display: flex; }
#p23 .p23-astp { fill: var(--yel); stroke: var(--blk); stroke-width: 1.5; }
#p23 .p23-nl { position: absolute; top: ${NY + 140}px; translate: -50% 0; display: flex; flex-direction: column; align-items: center; gap: 4px; white-space: nowrap; }
#p23 .p23-nl:not(.on) { translate: -50% 24px; }
#p23 .p23-nl b { font-size: 32px; line-height: 44px; font-weight: 600; -webkit-text-stroke: .012em currentColor; }
#p23 .p23-nl span { font-size: 26px; line-height: 36px; color: var(--fg-2); }
#p23 .p23-nl1 { left: ${NX[0]}px; } #p23 .p23-nl2 { left: ${NX[1]}px; } #p23 .p23-nl3 { left: ${NX[2]}px; }
#p23 .p23-ans { position: absolute; left: 0; right: 0; top: ${NY + 262}px; margin: 0; display: flex; justify-content: center; align-items: center; gap: 30px; font-size: 44px; line-height: 60px; font-weight: 600; -webkit-text-stroke: .015em currentColor; white-space: nowrap; }
/* 黄章：黄底墨黑字，外面一圈黄色细线当章框，转 -3° */
#p23 .p23-ans b { padding: 0 18px 2px; border-radius: 9px; background: var(--yel); color: var(--blk); font-weight: 600; outline: 2px solid var(--yel); outline-offset: 5px; rotate: -3deg; }
#p23 .p23-ans.on { transition-delay: 1500ms; }
#p23 .p23-ans.on .p23-mk::after { transition-delay: 2000ms; }
/* 光点：5 秒一轮。知识库亮 → 光点跑到 agent → agent 弹一下 → 光点跑到回答 → 回答亮 */
#p23.cur[data-s="1"] .p23-r1 { animation: p23r1 5s linear 1.2s infinite; }
#p23.cur[data-s="1"] .p23-r2 { animation: p23r2 5s linear 1.2s infinite; }
#p23.cur[data-s="1"] .p23-sh1 { animation: p23kb 5s linear 1.2s infinite; }
#p23.cur[data-s="1"] .p23-agc { animation: p23pl 5s linear 1.2s infinite; }
#p23.cur[data-s="1"] .p23-astar { animation: p23lt 5s linear 1.2s infinite; }
@keyframes p23kb { 0%, 100% { translate: 0 0; } 3% { translate: 0 -10px; } 8% { translate: 0 0; } }
@keyframes p23r1 { 0%, 5% { opacity: 0; translate: 0 0; } 7% { opacity: 1; translate: 0 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); } 33% { opacity: 1; translate: ${NX[1] - 124 - NX[0] - 130}px 0; } 35%, 100% { opacity: 0; translate: ${NX[1] - 124 - NX[0] - 130}px 0; } }
@keyframes p23r2 { 0%, 42% { opacity: 0; translate: 0 0; } 44% { opacity: 1; translate: 0 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); } 70% { opacity: 1; translate: ${NX[2] - 130 - NX[1] - 124}px 0; } 72%, 100% { opacity: 0; translate: ${NX[2] - 130 - NX[1] - 124}px 0; } }
@keyframes p23pl { 0%, 34% { scale: 1; } 38% { scale: 1.08; } 42%, 100% { scale: 1; } }
@keyframes p23lt { 0%, 71% { scale: 1; rotate: 0deg; } 75% { scale: 1.5; rotate: 20deg; } 82%, 100% { scale: 1; rotate: 0deg; } }
`;

  Deck.page({
    id: 'p23', mod: 3, short: '酒水 agent', title: '案例一：小机器人上的酒水 agent', states: 2, theme: 'ink',
    steps: ['能做什么', '怎么做到'],
    html, css,
  });
})();
