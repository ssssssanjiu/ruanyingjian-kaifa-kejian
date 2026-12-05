/* P23 案例一：用 Moji 控制电脑。黑底主题（ink，v12），4 个状态（原 S0 演示、S5 改一条删掉了；第 3 步「用 Codex 改出一条……」课上现场做，只留在清单里收成一行）。
   不用白卡：三个例子是三块深色小屏（1px 细框、很轻的内发光），图直接画成纸白 / 黄色线描；节点是深色面板；截图位是深色窗口。
   S0 能做什么：一句话（「直接控制电脑」下面刷一道黄线）→ 三块小屏依次浮上来转正，名字在屏下面。
      翻页 PPT：黄色「下一页」键按一下，前一张幻灯片滑走、后一张补上来，一直循环；控制音乐播放：均衡器在跳，进度条往前走；
      触发键盘试音盒发声：能点的琴键（WebAudio 现合成一个钢琴音，点屏不翻页），进来时 C、E、G 依次亮一下提示能弹。
   S1 怎么做到：三个节点连成一条线（Moji 实拍圆图 → 深色面板里的黄色纸飞机 → 笔记本线描），黄色光点沿线跑，到哪个节点哪个动，
      笔记本屏幕亮黄、打勾；最后一句：黄章「Moji 没长手」+「它请你的电脑帮忙」（下面刷黄线）。
   S2 连接 / S3 跑通：左边三步清单原样留着，讲到哪步哪步打开（编号块亮成纸白底墨黑字），别的收成一行；第 3 步不单独占一屏。
      右边深色窗口是截图位（待给），中间的黄色小图标会动：S2 链子扣上，S3 声波在跳。
   点左边第 1、2 步 = 跳到那一步（第 3 步没有自己的屏，点了不跳）。 */
(() => {
  const MOJI = 'assets/cases/moji/front.jpg';
  const SV = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
  const PAPER = '#F4F2EC', INK = '#0B0B0D', YEL = '#F5C400', DIM = 'rgba(244, 242, 236, .3)';

  /* ---- 迷你试音盒：8 个白键 + 5 个黑键（C4–C5） ---- */
  const WH = [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88, 523.25];
  const BK = [[1, 277.18], [2, 311.13], [4, 369.99], [5, 415.3], [6, 466.16]];
  const KW = 40, KH = 168, BW = 24, BH = 100;
  const keys = WH.map((f, i) => `<g class="p23-pk p23-pkw p23-w${i}" data-f="${f}"><rect class="p23-pkb" x="${2 + i * KW}" y="2" width="${KW}" height="${KH}" rx="5"/><rect class="p23-pko" x="${2 + i * KW + 6}" y="${KH - 52}" width="${KW - 12}" height="44" rx="4"/></g>`).join('') +
    BK.map(([k, f]) => `<g class="p23-pk p23-pkk" data-f="${f}"><rect class="p23-pkb" x="${2 + k * KW - BW / 2}" y="2" width="${BW}" height="${BH}" rx="4"/><rect class="p23-pko" x="${2 + k * KW - BW / 2 + 4}" y="${BH - 40}" width="${BW - 8}" height="32" rx="3"/></g>`).join('');

  /* ---- S0 两块小屏里的线描（356×236），深色画法：纸白线、深色填充、黄色点缀 ---- */
  // 一张幻灯片（画在「前面」那个位置；后面那张用 translate 挪到右上）。三张一模一样，轮着换，循环接缝看不出来
  const SLIDE = `<rect x="62" y="70" width="196" height="124" rx="10" fill="#1C1B1F" stroke="${PAPER}" stroke-width="2.5"/>
    <rect x="82" y="90" width="64" height="12" rx="3" fill="${PAPER}"/>
    <rect x="82" y="116" width="150" height="8" rx="4" fill="${DIM}"/><rect x="82" y="134" width="120" height="8" rx="4" fill="${DIM}"/><rect x="82" y="152" width="136" height="8" rx="4" fill="${DIM}"/>`;
  const ILL_PPT = `<svg viewBox="0 0 356 236" width="356" height="236" aria-hidden="true">
    <g class="p23-sl p23-sC">${SLIDE}</g><g class="p23-sl p23-sB">${SLIDE}</g><g class="p23-sl p23-sA">${SLIDE}</g>
    <g class="p23-nx"><circle cx="290" cy="184" r="28" fill="${YEL}"/><path d="M276 184h26M291 173l11 11-11 11" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>
  </svg>`;
  const ILL_MUSIC = `<svg viewBox="0 0 356 236" width="356" height="236" aria-hidden="true">
    <rect x="40" y="30" width="112" height="112" rx="12" fill="${YEL}"/>
    <path d="M84 112V64l34-8v46" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="76" cy="112" r="10" fill="${INK}"/><circle cx="110" cy="102" r="10" fill="${INK}"/>
    <g class="p23-eq">${[0, 1, 2, 3, 4].map((i) => `<rect x="${186 + i * 26}" y="62" width="14" height="80" rx="4" style="--e:${i}"/>`).join('')}</g>
    <path d="M40 176H316" stroke="rgba(244, 242, 236, .22)" stroke-width="6" stroke-linecap="round"/>
    <path class="p23-pgl" pathLength="1" d="M40 176H316" stroke="${PAPER}" stroke-width="6" stroke-linecap="round" fill="none"/>
    <circle class="p23-pgk" cx="178" cy="176" r="9" fill="${YEL}"/>
    <path d="M118 212v-16M138 196l-12 8 12 8z" fill="${PAPER}" stroke="${PAPER}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="178" cy="204" r="17" fill="${PAPER}"/><path d="M173 196l12 8-12 8z" fill="${INK}"/>
    <path d="M238 212v-16M218 196l12 8-12 8z" fill="${PAPER}" stroke="${PAPER}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
  const SPK = `<svg class="p23-spk" viewBox="0 0 48 48" width="34" height="34" ${SV} stroke-width="3" aria-hidden="true"><path d="M8 19h7l10-8v26l-10-8H8z"/><path class="p23-sw1" d="M31 18.5a8 8 0 0 1 0 11"/><path class="p23-sw2" d="M35.5 13.5a14.5 14.5 0 0 1 0 21"/></svg>`;
  const ICO = {
    link: '<path class="p23-la" d="M20 28a7 7 0 0 0 10 0l7-7a7 7 0 0 0-10-10l-2 2"/><path class="p23-lb" d="M28 20a7 7 0 0 0-10 0l-7 7a7 7 0 0 0 10 10l2-2"/>',
    talk: '<path d="M10 12h28a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H22l-8 6v-6h-4a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z"/><path class="p23-tv" d="M16 23v2M21 20v8M26 18v12M31 21v6"/>',
  };
  const ic = (k, s) => `<svg viewBox="0 0 48 48" width="${s}" height="${s}" ${SV} stroke-width="2.6" aria-hidden="true">${ICO[k]}</svg>`;

  const html = `
<svg class="p23-ov" viewBox="0 0 1600 900" width="1600" height="900" aria-hidden="true">
  <path class="p23-wire draw" pathLength="1" data-in="1" data-out="2" style="--i:2" d="M413 392H697"/>
  <path class="p23-wire draw" pathLength="1" data-in="1" data-out="2" style="--i:4" d="M903 392H1187"/>
  <g class="p23-ends" data-in="1" data-out="2" style="--i:4"><circle cx="413" cy="392" r="5"/><circle cx="697" cy="392" r="5"/><circle cx="903" cy="392" r="5"/><circle cx="1187" cy="392" r="5"/></g>
  <circle class="p23-run p23-r21" cx="413" cy="392" r="9"/>
  <circle class="p23-run p23-r22" cx="903" cy="392" r="9"/>
</svg>
<p class="p23-cred" data-in="1" data-out="2"><a href="https://oshwhub.com/movecall/moji2" target="_blank" rel="noopener">图：movecall「Moji 2」开源项目 · CC BY-SA 4.0</a></p>

<!-- ========== S0 能做什么 ========== -->
<p class="p23-l1" data-in="0" data-out="1">不碰鼠标键盘，用 Moji 的语音或按键<span class="p23-mk">直接控制电脑</span></p>
<div class="p23-cd p23-cd1" data-in="0" data-out="1" style="--i:3"><div class="p23-ci">${ILL_PPT}</div><p class="p23-ct">翻页 PPT</p></div>
<div class="p23-cd p23-cd2" data-in="0" data-out="1" style="--i:5"><div class="p23-ci">${ILL_MUSIC}</div><p class="p23-ct">控制音乐播放</p></div>
<div class="p23-cd p23-cd3" data-in="0" data-out="1" style="--i:7" data-ix title="点琴键试一下">
  <div class="p23-ci"><svg class="p23-pn" viewBox="0 0 324 172" width="324" height="172" aria-hidden="true">${keys}<g class="p23-rpg"></g></svg></div>
  <p class="p23-ct">触发键盘试音盒发声${SPK}</p>
</div>

<!-- ========== S1 怎么做到 ========== -->
<div class="p23-n1" data-in="1" data-out="2" style="--i:0"><i class="p23-rg"></i><div class="p23-n1c"><img src="${MOJI}" alt="" draggable="false"></div></div>
<div class="p23-n2" data-in="1" data-out="2" style="--i:3"><svg class="p23-plane" viewBox="0 0 48 48" width="80" height="80" ${SV} stroke-width="2.6" aria-hidden="true"><path d="M42 6L5 21l14 6 4 14 7-10 10 7z"/><path d="M19 27L42 6"/></svg></div>
<div class="p23-n3" data-in="1" data-out="2" style="--i:5"><svg viewBox="0 0 120 96" width="132" height="106" aria-hidden="true">
  <rect class="p23-lfill" x="21" y="15" width="78" height="50" rx="3"/>
  <rect x="18" y="12" width="84" height="56" rx="6" fill="none" stroke="${PAPER}" stroke-width="3.4"/>
  <path d="M6 80h108l-8 8H14z" fill="none" stroke="${PAPER}" stroke-width="3" stroke-linejoin="round"/>
  <path class="p23-lchk" d="M46 41l10 10 19-20" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
</svg></div>
<p class="p23-nl p23-nl1" data-in="1" data-out="2" style="--i:1">Moji 收到语音或按键</p>
<p class="p23-nl p23-nl2" data-in="1" data-out="2" style="--i:4">发指令给电脑</p>
<p class="p23-nl p23-nl3" data-in="1" data-out="2" style="--i:6">电脑立刻执行</p>
<p class="p23-ans" data-in="1" data-out="2"><b>Moji 没长手</b><span>它<span class="p23-mk">请你的电脑帮忙</span></span></p>

<!-- ========== S2 连接 / S3 跑通（三步清单原样） ========== -->
<div class="p23-st p23-st1" data-in="2" style="--i:0" data-ix>
  <div class="p23-sh"><i class="p23-n">01</i><b class="p23-stt">连接 Moji 和电脑</b></div>
  <div class="p23-sd"><p>在后台找到接入点地址<span class="todo">待核</span>，复制</p><p>在电脑上运行老师给的小程序，把地址填进去</p><div class="p23-cp"></div></div>
</div>
<div class="p23-st p23-st2" data-in="2" style="--i:1" data-ix>
  <div class="p23-sh"><i class="p23-n">02</i><b class="p23-stt">跑通默认指令</b></div>
  <div class="p23-sd"><p>对 Moji 说「下一页」「播放音乐」</p><p>看电脑有没有动</p></div>
</div>
<div class="p23-st p23-st3" data-in="2" style="--i:2">
  <div class="p23-sh"><i class="p23-n">03</i><b class="p23-stt">用 Codex 改出一条你自己的触发动作</b></div>
</div>
<div class="p23-win" data-in="2" style="--i:2">
  <div class="p23-wb"><i></i><i></i><i></i><span></span></div>
  <div class="p23-wp p23-wp1"><i class="p23-wi">${ic('link', 64)}</i><span class="todo">待给：后台截图</span></div>
  <div class="p23-wp p23-wp2"><i class="p23-wi">${ic('talk', 64)}</i><span class="todo">待给：第 2 步截图</span></div>
</div>`;

  const css = `
#p23 .p23-cred { position: absolute; right: 72px; top: 818px; margin: 0; font-size: 20px; line-height: 28px; color: var(--mute); transition-duration: 300ms; }
#p23 .p23-cred a { color: inherit; text-decoration: none; border-bottom: 1.5px solid var(--line-2); }
#p23 .p23-cred a:hover { color: var(--fg); border-color: var(--fg-2); }
#p23 .p23-cred:not(.on) { translate: 0 0 !important; }
#p23 .p23-ov { position: absolute; left: 0; top: 0; overflow: visible; pointer-events: none; }
#p23 .p23-wire { fill: none; stroke: var(--fg); stroke-width: 3; stroke-linecap: round; }
#p23 .p23-ends { fill: var(--fg); }
#p23 .p23-run { fill: var(--yel); opacity: 0; filter: drop-shadow(0 0 7px rgba(245, 196, 0, .9)); }
/* 黑底上的记号笔：字下面一道黄色粗下划线，从左往右刷出来，跟着所在那句的 .on 走 */
#p23 .p23-mk { position: relative; }
#p23 .p23-mk::after { content: ''; position: absolute; left: -.04em; right: -.04em; bottom: -.14em; height: .16em; border-radius: 2px; background: var(--yel); transform-origin: 0 50%; scale: 0 1; transition: scale 520ms var(--ez-out); }
#p23 .on .p23-mk::after, #p23 .on.p23-mk::after { scale: 1 1; transition-delay: 640ms; }

/* ---------- S0 能做什么：三块深色小屏，名字在屏下面 ---------- */
#p23 .p23-l1 { position: absolute; left: 115px; top: 240px; margin: 0; font-size: 40px; line-height: 56px; font-weight: 600; -webkit-text-stroke: .012em currentColor; white-space: nowrap; }
#p23 .p23-cd { position: absolute; top: 380px; width: 410px; transition-duration: 640ms; transition-timing-function: var(--ez-out); }
#p23 .p23-cd1 { left: 115px; } #p23 .p23-cd2 { left: 595px; } #p23 .p23-cd3 { left: 1075px; cursor: pointer; }
#p23 .p23-cd:not(.on) { translate: 0 90px; rotate: -7deg; }
#p23 .p23-cd.off { translate: 0 -30px; rotate: 0deg; }
#p23 .p23-ci { position: relative; height: 250px; box-sizing: border-box; border-radius: 18px; background: var(--panel); border: 1px solid var(--line-2); box-shadow: inset 0 1px 0 rgba(244, 242, 236, .06), inset 0 0 44px rgba(244, 242, 236, .035); display: grid; place-items: center; overflow: hidden; }
/* 能点的那块：框换成淡黄，里面一点黄色内发光 */
#p23 .p23-cd3 .p23-ci { border-color: rgba(245, 196, 0, .55); box-shadow: inset 0 1px 0 rgba(245, 196, 0, .12), inset 0 0 50px rgba(245, 196, 0, .07); }
#p23 .p23-ci > svg { display: block; overflow: visible; }
#p23 .p23-ct { display: flex; align-items: center; gap: 12px; margin: 20px 4px 0; font-size: 32px; line-height: 44px; font-weight: 600; -webkit-text-stroke: .012em currentColor; white-space: nowrap; }
/* 翻页 PPT：按「下一页」→ 前一张滑走，后一张补上来，再从后面淡出新的一张；3.6 秒一轮 */
#p23 .p23-sl { transition: none; }
#p23 .p23-sB, #p23 .p23-sC { translate: 48px -32px; }
#p23 .p23-sC { opacity: 0; }
#p23 .p23-nx { transform-box: fill-box; transform-origin: 50% 50%; }
#p23.cur[data-s="0"] .p23-sA { animation: p23sA 3.6s cubic-bezier(.6, 0, .25, 1) 1.6s infinite; }
#p23.cur[data-s="0"] .p23-sB { animation: p23sB 3.6s cubic-bezier(.6, 0, .25, 1) 1.6s infinite; }
#p23.cur[data-s="0"] .p23-sC { animation: p23sC 3.6s ease-in-out 1.6s infinite; }
#p23.cur[data-s="0"] .p23-nx { animation: p23nx 3.6s ease-in-out 1.6s infinite; }
@keyframes p23sA { 0%, 40% { translate: 0 0; opacity: 1; } 64%, 99.9% { translate: -72px 8px; opacity: 0; } 100% { translate: 0 0; opacity: 1; } }
@keyframes p23sB { 0%, 40% { translate: 48px -32px; } 64%, 100% { translate: 0 0; } }
@keyframes p23sC { 0%, 70% { opacity: 0; } 92%, 100% { opacity: 1; } }
@keyframes p23nx { 0%, 26% { scale: 1; } 33% { scale: .82; } 42%, 100% { scale: 1; } }
/* 控制音乐播放：均衡器跳，进度条往前走 */
#p23 .p23-eq rect { fill: var(--fg); transform-box: fill-box; transform-origin: 50% 100%; }
#p23.cur[data-s="0"] .p23-eq rect { animation: p23eq 620ms ease-in-out infinite alternate; animation-delay: calc(var(--e) * -170ms); }
@keyframes p23eq { from { scale: 1 .3; } to { scale: 1 1; } }
#p23 .p23-pgl { stroke-dasharray: 1 1; stroke-dashoffset: .5; }
#p23.cur[data-s="0"] .p23-pgl { animation: p23pg 9s linear 1.2s infinite; }
#p23.cur[data-s="0"] .p23-pgk { animation: p23pk 9s linear 1.2s infinite; }
@keyframes p23pg { from { stroke-dashoffset: .5; } to { stroke-dashoffset: .02; } }
@keyframes p23pk { from { translate: 0 0; } to { translate: 132px 0; } }
/* 试音盒 */
#p23 .p23-spk { flex: none; color: var(--yel); }
#p23.cur[data-s="0"] .p23-sw1 { animation: p23sw 1.4s ease-in-out infinite; }
#p23.cur[data-s="0"] .p23-sw2 { animation: p23sw 1.4s ease-in-out 200ms infinite; }
@keyframes p23sw { 0%, 100% { opacity: 1; } 50% { opacity: .2; } }
#p23 .p23-pk { cursor: pointer; }
#p23 .p23-pkw .p23-pkb { fill: var(--fg); stroke: var(--blk); stroke-width: 2.5; }
#p23 .p23-pkk .p23-pkb { fill: var(--blk); stroke: var(--blk); stroke-width: 2; }
#p23 .p23-pko { fill: var(--yel); opacity: 0; pointer-events: none; }
#p23 .p23-pkw:hover .p23-pkb { fill: #FFF6CC; }
#p23 .p23-rip { fill: none; stroke: var(--yel); stroke-width: 2.5; pointer-events: none; transform-box: fill-box; transform-origin: center; }
/* 进来时 C、E、G 依次亮一下，提示能弹 */
#p23.cur[data-s="0"] .p23-w0 .p23-pko { animation: p23hint 640ms ease-out 1500ms both; }
#p23.cur[data-s="0"] .p23-w2 .p23-pko { animation: p23hint 640ms ease-out 1680ms both; }
#p23.cur[data-s="0"] .p23-w4 .p23-pko { animation: p23hint 640ms ease-out 1860ms both; }
#p23.back .p23-pko { animation: none !important; }
@keyframes p23hint { 0% { opacity: 0; } 20% { opacity: 1; } 100% { opacity: 0; } }

/* ---------- S1 怎么做到 ---------- */
#p23 .p23-n1 { position: absolute; left: 205px; top: 297px; width: 190px; height: 190px; }
#p23 .p23-n1c { position: absolute; inset: 0; box-sizing: border-box; border-radius: 50%; background: var(--panel); border: 2px solid var(--fg); overflow: hidden; }
#p23 .p23-n1c img { position: absolute; left: -40px; top: -32px; width: 256px; height: 256px; display: block; }
#p23 .p23-rg { position: absolute; inset: -2px; border-radius: 50%; border: 3px solid var(--yel); opacity: 0; }
#p23 .p23-n2, #p23 .p23-n3 { position: absolute; top: 307px; height: 170px; box-sizing: border-box; border-radius: 26px; background: var(--panel); border: 1px solid var(--line-2); box-shadow: inset 0 1px 0 rgba(244, 242, 236, .06), inset 0 0 40px rgba(244, 242, 236, .035); display: grid; place-items: center; }
#p23 .p23-n2 { left: 715px; width: 170px; color: var(--yel); }
#p23 .p23-n3 { left: 1205px; width: 190px; }
#p23 .p23-plane { transform-box: fill-box; transform-origin: center; }
#p23 .p23-lfill { fill: var(--yel); opacity: 0; }
#p23 .p23-lchk { opacity: 0; }
#p23 .p23-nl { position: absolute; top: 522px; margin: 0; translate: -50% 0; font-size: 30px; line-height: 42px; font-weight: 500; white-space: nowrap; }
#p23 .p23-nl:not(.on) { translate: -50% 24px; }
#p23 .p23-nl.off { translate: -50% -16px; }
#p23 .p23-nl1 { left: 300px; } #p23 .p23-nl2 { left: 800px; } #p23 .p23-nl3 { left: 1300px; }
#p23 .p23-ans { position: absolute; left: 0; right: 0; top: 648px; margin: 0; display: flex; justify-content: center; align-items: center; gap: 30px; font-size: 44px; line-height: 60px; font-weight: 600; -webkit-text-stroke: .015em currentColor; white-space: nowrap; }
/* 黄章：黄底墨黑字，外面一圈黄色细线当章框，转 -3° */
#p23 .p23-ans b { padding: 0 18px 2px; border-radius: 9px; background: var(--yel); color: var(--blk); font-weight: 600; outline: 2px solid var(--yel); outline-offset: 5px; rotate: -3deg; }
#p23 .p23-ans.on { transition-delay: 1500ms; }
#p23 .p23-ans.on .p23-mk::after { transition-delay: 2000ms; }
/* 光点：5 秒一轮。Moji 收到 → 光点跑到中间 → 中间弹一下 → 光点跑到电脑 → 电脑屏幕亮、打勾 */
#p23.cur[data-s="1"] .p23-rg { animation: p23rg 5s linear infinite; }
#p23.cur[data-s="1"] .p23-r21 { animation: p23r21 5s linear infinite; }
#p23.cur[data-s="1"] .p23-r22 { animation: p23r22 5s linear infinite; }
#p23.cur[data-s="1"] .p23-plane { animation: p23pl 5s linear infinite; }
#p23.cur[data-s="1"] .p23-lfill { animation: p23lf 5s linear infinite; }
#p23.cur[data-s="1"] .p23-lchk { animation: p23lf 5s linear infinite; }
@keyframes p23rg { 0% { opacity: .95; scale: 1; } 14% { opacity: 0; scale: 1.32; } 100% { opacity: 0; scale: 1.32; } }
@keyframes p23r21 { 0%, 5% { opacity: 0; translate: 0 0; } 7% { opacity: 1; translate: 0 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); } 33% { opacity: 1; translate: 284px 0; } 35%, 100% { opacity: 0; translate: 284px 0; } }
@keyframes p23r22 { 0%, 42% { opacity: 0; translate: 0 0; } 44% { opacity: 1; translate: 0 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); } 70% { opacity: 1; translate: 284px 0; } 72%, 100% { opacity: 0; translate: 284px 0; } }
@keyframes p23pl { 0%, 34% { scale: 1; translate: 0 0; } 38% { scale: 1.16; translate: 0 0; } 42% { scale: 1; translate: 10px -10px; } 46%, 100% { scale: 1; translate: 0 0; } }
@keyframes p23lf { 0%, 71% { opacity: 0; } 74%, 93% { opacity: 1; } 98%, 100% { opacity: 0; } }

/* ---------- S2 连接 / S3 跑通：讲到哪步哪步打开 ---------- */
#p23 .p23-st { position: absolute; left: 96px; width: 700px; transition-duration: 520ms; transition-timing-function: var(--ez-out); }
#p23 .p23-st1, #p23 .p23-st2 { cursor: pointer; }
#p23 .p23-st1 { top: 292px; } #p23 .p23-st2 { top: 554px; } #p23 .p23-st3 { top: 638px; }
#p23 .p23-st:not(.on) { translate: -40px 0; }
#p23[data-s="3"] .p23-st2 { translate: 0 -178px; }
#p23[data-s="3"] .p23-st3 { translate: 0 -74px; }
#p23 .p23-sh { display: flex; align-items: center; gap: 20px; height: 56px; }
/* 编号块：平时细框黑底纸白字（调暗）；讲到的那步亮成纸白底墨黑字 */
#p23 .p23-n { flex: none; width: 56px; height: 56px; box-sizing: border-box; display: grid; place-items: center; border-radius: 12px; background: var(--blk); border: 1.5px solid var(--line-2); font: 600 22px/1 var(--k-mono); font-style: normal; color: var(--fg); opacity: .45; transition: opacity 300ms, background-color 300ms, border-color 300ms, color 300ms; }
#p23 .p23-stt { font-size: 32px; line-height: 44px; font-weight: 600; -webkit-text-stroke: .012em currentColor; white-space: nowrap; opacity: .42; transition: opacity 300ms; }
#p23 .p23-sd { margin: 14px 0 0 76px; opacity: 0; pointer-events: none; transition: opacity 280ms var(--ez-out); }
#p23 .p23-sd p { margin: 0; font-size: 28px; line-height: 45px; color: var(--fg-2); white-space: nowrap; }
#p23 .p23-sd .todo { margin: 0 .2em; vertical-align: 4px; }
#p23 .p23-cp { margin-top: 18px; }
#p23[data-s="2"] .p23-st1 .p23-n, #p23[data-s="3"] .p23-st2 .p23-n { opacity: 1; background: var(--fg); border-color: var(--fg); color: var(--blk); }
#p23[data-s="2"] .p23-st1 .p23-stt, #p23[data-s="3"] .p23-st2 .p23-stt { opacity: 1; }
/* 讲到哪步，哪步的编号块跳一下（只在往前翻时；往回翻不播） */
@keyframes p23pop { 45% { scale: 1.2; rotate: -6deg; } }
#p23:not(.back):not(.instant)[data-s="2"] .p23-st1 .p23-n, #p23:not(.back):not(.instant)[data-s="3"] .p23-st2 .p23-n { animation: p23pop 460ms cubic-bezier(.3,1.4,.5,1) 180ms; }
#p23[data-s="2"] .p23-st1 .p23-sd, #p23[data-s="3"] .p23-st2 .p23-sd { opacity: 1; pointer-events: auto; transition-delay: 220ms; }
#p23 .p23-st1:hover .p23-stt, #p23 .p23-st2:hover .p23-stt { opacity: 1; }
/* 截图位：深色窗口（截图没给，不画假界面），中间一个黄色线描小图标 */
#p23 .p23-win { position: absolute; left: 852px; top: 266px; width: 652px; height: 440px; box-sizing: border-box; border-radius: 18px; background: var(--panel); border: 1px solid var(--line-2); box-shadow: inset 0 1px 0 rgba(244, 242, 236, .06); overflow: hidden; transition-duration: 600ms; transition-timing-function: var(--ez-out); }
#p23 .p23-win:not(.on) { translate: 70px 0; rotate: 4deg; }
#p23 .p23-wb { height: 46px; display: flex; align-items: center; gap: 9px; padding: 0 16px; border-bottom: 1px solid var(--line-2); background: var(--panel-2); }
#p23 .p23-wb i { width: 12px; height: 12px; box-sizing: border-box; border-radius: 50%; border: 1.5px solid var(--line-2); }
#p23 .p23-wb i:first-child { background: var(--yel); border-color: var(--yel); }
#p23 .p23-wb span { flex: 1; height: 22px; margin-left: 12px; border-radius: 11px; background: var(--blk); border: 1px solid var(--line); }
#p23 .p23-wp { position: absolute; left: 0; right: 0; top: 46px; bottom: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; background: repeating-linear-gradient(135deg, transparent 0 14px, rgba(244, 242, 236, .028) 14px 28px); transition: opacity 300ms var(--ez-out); }
#p23 .p23-wi { display: flex; font-style: normal; color: var(--yel); }
#p23 .p23-wi svg { overflow: visible; }
#p23 .p23-wp .todo { margin: 0; }
#p23 .p23-wp2 { opacity: 0; }
#p23.s3 .p23-wp1 { opacity: 0; }
#p23.s3 .p23-wp2 { opacity: 1; }
/* S2 链子扣上、松开；S3 声波跳 */
#p23 .p23-la, #p23 .p23-lb, #p23 .p23-tv { transform-box: fill-box; transform-origin: 50% 50%; }
#p23.cur[data-s="2"] .p23-la { animation: p23la 2.8s cubic-bezier(.5, 0, .3, 1) 900ms infinite; }
#p23.cur[data-s="2"] .p23-lb { animation: p23lb 2.8s cubic-bezier(.5, 0, .3, 1) 900ms infinite; }
@keyframes p23la { 0%, 100% { translate: 0 0; } 35%, 60% { translate: 5px -5px; } }
@keyframes p23lb { 0%, 100% { translate: 0 0; } 35%, 60% { translate: -5px 5px; } }
#p23.cur[data-s="3"] .p23-tv { animation: p23tv 620ms ease-in-out 700ms infinite alternate; }
@keyframes p23tv { from { scale: 1 .4; } to { scale: 1 1; } }
`;

  Deck.page({
    id: 'p23', mod: 3, short: '控电脑', title: '案例一：用 Moji 控制电脑', states: 4, lift: [15, 100, 35, 35], theme: 'ink',
    steps: ['能做什么', '怎么做到', '连接', '跑通'],
    html, css,
    mount(root, api) {
      /* ---- S0 第三块小屏：点琴键响一个柔和的钢琴音。WebAudio 现合成，不加载任何文件 ---- */
      let ac = null;
      const tone = (f) => {
        try {
          ac = ac || new (window.AudioContext || window.webkitAudioContext)();
          if (ac.state === 'suspended') ac.resume();
          const t = ac.currentTime, out = ac.createGain(), lp = ac.createBiquadFilter();
          lp.type = 'lowpass'; lp.Q.value = .3;
          lp.frequency.setValueAtTime(Math.min(5200, f * 7), t); lp.frequency.exponentialRampToValueAtTime(Math.max(700, f * 2), t + 1.4);
          out.gain.setValueAtTime(.0001, t); out.gain.exponentialRampToValueAtTime(.34, t + .006);
          out.gain.exponentialRampToValueAtTime(.13, t + .38); out.gain.exponentialRampToValueAtTime(.0001, t + 2.6);
          out.connect(lp); lp.connect(ac.destination);
          [[1, 1, 'triangle'], [2, .42, 'sine'], [3, .16, 'sine'], [4, .08, 'sine'], [6, .03, 'sine']].forEach(([h, g, ty]) => {
            const o = ac.createOscillator(), gg = ac.createGain();
            o.type = ty; o.frequency.value = f * h * (1 + (h - 1) * .0009); gg.gain.value = g;
            o.connect(gg); gg.connect(out); o.start(t); o.stop(t + 2.7);
          });
        } catch (e) { /* 没有声卡也不影响画面 */ }
      };
      const card = root.querySelector('.p23-cd3'), rpg = root.querySelector('.p23-rpg');
      const press = (g) => {
        tone(+g.dataset.f);
        if (api.reduced) return;
        g.querySelector('.p23-pko').animate([{ opacity: 1 }, { opacity: 1, offset: .25 }, { opacity: 0 }], { duration: 700, easing: 'ease-out' });
        const b = g.querySelector('.p23-pkb');
        const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        c.setAttribute('class', 'p23-rip'); c.setAttribute('cx', +b.getAttribute('x') + b.getAttribute('width') / 2); c.setAttribute('cy', 24); c.setAttribute('r', 12);
        rpg.appendChild(c);
        const a = c.animate([{ transform: 'scale(.6)', opacity: .9 }, { transform: 'scale(3)', opacity: 0 }], { duration: 760, easing: 'cubic-bezier(.2,.8,.2,1)' });
        a.onfinish = () => c.remove();
      };
      card.addEventListener('click', (e) => {
        const g = e.target.closest && e.target.closest('.p23-pk');
        press(g || card.querySelector('.p23-pkw'));   // 点在屏上别处，也响一个 C
      });

      /* ---- S2–S3：点第 1、2 步跳到那一步（第 3 步没有自己的屏） ---- */
      root.querySelectorAll('.p23-st1, .p23-st2').forEach((el, k) => el.addEventListener('click', () => { if (api.state() >= 2) api.set(2 + k); }));
      api.qr(root.querySelector('.p23-cp'), '', 0, '小程序');   // 小程序或仓库地址待给：先显示「链接待给」

      return {
        leave() { if (ac) ac.suspend().catch(() => {}); },
        destroy() { if (ac) { ac.close().catch(() => {}); ac = null; } },
      };
    },
  });
})();
