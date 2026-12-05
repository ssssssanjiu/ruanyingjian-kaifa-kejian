/* P25 案例三：闪光灯（黑底 ink，v12，6 个状态）
   v11.3：机器人不能合唱了，只讲闪光灯跟着音乐变。
   S0 介绍：左边教室俯视图（深灰块，细框），全场灯点跟着节拍闪：平时是暗黄的小点，闪的那一下是发白的亮芯加一圈黄色光晕；
      右边「我的电脑 / 指挥全场手机的闪光灯」+「跟着音乐变」（v12 去掉了外面那张白卡，进场动画挪到字上）
   S1 现场：教室图放大到右边（translate + scale 过渡）。灯点一个个加入，人数跟着跳；到齐后跟着节拍闪。
      左边「点链接加入」+「闪光灯」复制链接胶囊（学生用手机打开的加入页 crowd-lights.vercel.app；老师控制台那条带口令的链接不放进课件）。
      点讲台上的电脑，全场一起闪一下
   S2 定位 / S3 硬件 / S4 同步：三个本事，讲到哪条开哪条，别的收成一行；右边深灰块里放这一条的小动画。点行跳到那一条
   S5 自己玩：一台手机跟着节拍闪，每个重拍从手机往外荡开一圈光；「回去用自己的手机 / 再玩一遍」+「闪光灯 GitHub」复制链接（待给） */
(() => {
  const SV = 'fill="none" stroke-linecap="round" stroke-linejoin="round"';
  const JOIN_URL = 'https://crowd-lights.vercel.app/';   // 学生加入页：填学号或姓名、允许相机、举起手机

  /* ---------- 教室俯视图（960×540）：讲台和电脑在上，五排座位，每个座位一个人举着手机（灯点） ---------- */
  const COLS = [132, 220, 308, 396, 564, 652, 740, 828];
  const ROWS = [196, 260, 324, 388, 452];
  const SEATS = []; ROWS.forEach((y, r) => COLS.forEach((x, c) => SEATS.push({ x, y, r, c })));
  const RANK = (() => {   // 加入的先后：固定的乱序，RANK[座位] = 第几个加入（0 起）
    const a = SEATS.map((_, i) => i); let s = 11;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    const k = []; a.forEach((seat, n) => { k[seat] = n; }); return k;
  })();
  const NOTE = (x, y, s) => `<g class="p25-nt" transform="translate(${x} ${y}) scale(${s})"><path d="M0 0v-30l18 5v8l-18-5"/><ellipse cx="-5" cy="2" rx="7" ry="5.5"/></g>`;
  // 每个座位：暗黄的底点（平时就在）+ 闪的那一下才出来的光（黄色光晕 + 发白的亮芯）
  const ROOM = `<svg class="p25-rs" viewBox="0 0 960 540" aria-hidden="true">
  <defs><radialGradient id="p25glow"><stop offset="0" stop-color="#FFF6CC"/><stop offset=".2" stop-color="#FFE680" stop-opacity=".9"/><stop offset=".45" stop-color="#F5C400" stop-opacity=".42"/><stop offset="1" stop-color="#F5C400" stop-opacity="0"/></radialGradient></defs>
  <path class="p25-board" d="M336 36H624"/>
  <rect class="p25-desk" x="396" y="58" width="168" height="58" rx="10"/>
  <g class="p25-lapg"><rect x="452" y="66" width="56" height="34" rx="4"/><path d="M440 106H520l-6 6H446z"/></g>
  <g class="p25-sig"><path d="M452 132q28 14 56 0"/><path d="M434 144q46 24 92 0"/><path d="M416 156q64 34 128 0"/></g>
  <g class="p25-nts">${NOTE(606, 104, 1.1)}${NOTE(346, 96, .9)}</g>
  <g class="p25-dks">${ROWS.map((y) => `<rect x="96" y="${y + 13}" width="336" height="9" rx="4.5"/><rect x="528" y="${y + 13}" width="336" height="9" rx="4.5"/>`).join('')}</g>
  <g class="p25-ppl">${SEATS.map((s) => `<circle cx="${s.x}" cy="${s.y + 34}" r="9"/><path d="M${s.x - 17} ${s.y + 54}q17-14 34 0"/>`).join('')}</g>
  <g class="p25-seats">${SEATS.map((s, i) => `<g class="${s.c < 4 ? 'p25-L' : 'p25-R'}" style="--k:${RANK[i]}"><circle class="p25-sd" cx="${s.x}" cy="${s.y}" r="7.5"/><g class="p25-sg"><circle cx="${s.x}" cy="${s.y}" r="44" fill="url(#p25glow)"/><circle class="p25-core" cx="${s.x}" cy="${s.y}" r="6.5"/></g></g>`).join('')}</g>
  <circle class="p25-rip" cx="480" cy="83" r="34"/>
</svg>`;
  const strip = (arr) => `<span class="p25-cs">${arr.map((d) => `<b>${d}</b>`).join('')}</span>`;
  const USER = `<svg viewBox="0 0 24 24" width="30" height="30" ${SV} stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1.2-4 4-6 7.5-6s6.3 2 7.5 6"/></svg>`;
  const MUSIC = `<svg viewBox="0 0 24 24" width="30" height="30" ${SV} stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3" fill="currentColor"/><circle cx="17" cy="16" r="3" fill="currentColor"/></svg>`;
  const TAG = `<svg viewBox="0 0 24 24" width="22" height="22" ${SV} stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1.4 1.4 0 0 1 0 2l-6.7 6.7a1.4 1.4 0 0 1-2 0z"/><circle cx="8.2" cy="8.2" r="1.6"/></svg>`;
  const BOLT = 'M27 4L10 27h12l-3 17 19-25H26z';

  /* ---------- 三个本事的小动画（400×250，放大到 640×400） ---------- */
  const A_WAVE = `<svg class="p25-a p25-a1" viewBox="0 0 400 250" aria-hidden="true">
  <path class="p25-ao" d="M150 34H250"/>
  ${[0, 1, 2, 3].map((r) => Array.from({ length: 10 }, (_, c) => `<g style="--c:${c};--r:${r}"><circle class="p25-wb" cx="${47 + c * 34}" cy="${86 + r * 42}" r="6"/><circle class="p25-wl" cx="${47 + c * 34}" cy="${86 + r * 42}" r="7.5"/></g>`).join('')).join('')}
</svg>`;
  const A_PHONE = `<svg class="p25-a p25-a2" viewBox="0 0 400 250" aria-hidden="true">
  <defs><radialGradient id="p25fl"><stop offset="0" stop-color="#FFF6CC"/><stop offset=".35" stop-color="#F5C400" stop-opacity=".5"/><stop offset="1" stop-color="#F5C400" stop-opacity="0"/></radialGradient></defs>
  <circle class="p25-fon" cx="232" cy="42" r="64" fill="url(#p25fl)"/>
  <rect class="p25-po" x="150" y="28" width="100" height="200" rx="18"/>
  <rect class="p25-sc p25-sca" x="160" y="58" width="80" height="146" rx="6"/><rect class="p25-sc p25-scb" x="160" y="58" width="80" height="146" rx="6"/><rect class="p25-sc p25-scc" x="160" y="58" width="80" height="146" rx="6"/>
  <circle class="p25-led" cx="232" cy="42" r="5"/>
  <path class="p25-po" d="M186 216h28"/>
  <g class="p25-ic">
    <circle cx="316" cy="70" r="9"/><path d="M316 53v-4M316 91v-4M299 70h-4M337 70h-4M304 58l-3-3M328 82l3 3M328 58l3-3M304 82l-3 3"/>
    <rect x="296" y="114" width="40" height="20" rx="5"/><path d="M340 120v8"/><path class="p25-bt" d="M303 120v8M310 120v8M317 120v8"/>
    <path d="M296 182q20-18 40 0M304 190q12-10 24 0"/><circle class="p25-dt" cx="316" cy="197" r="3"/>
  </g>
</svg>`;
  const JIT = [[6, -40], [-8, 30], [4, -16], [-6, 42], [8, -30], [-4, 14], [6, -46], [-8, 28]];
  const A_BEAT = `<svg class="p25-a p25-a3" viewBox="0 0 400 250" aria-hidden="true">
  <path class="p25-bl" d="M36 125H364"/>
  ${JIT.map(([x, y], i) => `<circle class="p25-bd" cx="${53 + i * 42}" cy="125" r="10" style="--x:${x}px;--y:${y}px"/>`).join('')}
</svg>`;

  const ROWS3 = [
    ['位置感知', ['用手机定位，或者给每个座位分一个坐标', '设备就知道自己在哪', '可以按区域、波浪式亮灯'], '定位'],
    ['硬件状态和外设', ['调用手机的闪光灯（手电筒）、屏幕亮度和颜色', '读取电量和连接状态'], '双端'],
    ['麦克风拾音和多机同步', ['用麦克风听现场的声音和节拍', '再加上毫秒级的时钟同步', '几十台设备踩在同一拍上，不跑拍'], ''],
  ];

  const html = `
<!-- S0 右边一句（v12：不再垫白卡；教室图是单独一块，S1 放大到右边） -->
<div class="p25-c0" data-in="0" data-out="1">
  <p class="p25-h1">我的电脑</p>
  <p class="p25-h2">指挥全场手机的<span class="p25-mk">闪光灯</span></p>
  <span class="p25-mus">${MUSIC}跟着音乐变</span>
</div>
<div class="p25-rm" data-in="0" data-out="2">
  ${ROOM}
  <div class="p25-cnt">${USER}<span class="p25-num"><span class="p25-cd p25-ct">${strip(['', 1, 2, 3, 4])}</span><span class="p25-cd p25-co">${strip([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0])}</span></span></div>
  <button class="p25-lap" type="button" data-ix aria-label="点一下，全场灯点一起闪"></button>
</div>

<!-- S1 现场 -->
<div class="p25-j" data-in="1" data-out="2" style="--i:3">
  <p class="p25-jt">点链接加入</p>
  <div class="p25-cp1"></div>
  <span class="todo">待给：控制界面截图或录屏</span>
</div>

<!-- S2–S4 三个本事 -->
${ROWS3.map(([t, lines, kw], k) => `<div class="p25-row p25-r${k + 1}" data-in="2" data-out="5" style="--i:${k}" data-ix>
  <div class="p25-rh"><i class="p25-n">0${k + 1}</i><b class="p25-rt">${t}</b></div>
  <div class="p25-rd">${lines.map((l) => `<p>${l}</p>`).join('')}${kw ? `<span class="p25-kw">${TAG}${kw}</span>` : ''}</div>
</div>`).join('\n')}
<div class="p25-pn" data-in="2" data-out="5" style="--i:2">${A_WAVE}${A_PHONE}${A_BEAT}</div>

<!-- S5 自己玩 -->
<div class="p25-ph" data-in="5" style="--i:0">
  <i class="p25-glo"></i>
  <i class="p25-rp"></i><i class="p25-rp p25-rp2"></i>
  <div class="p25-phb"><div class="p25-phs">
    <svg class="p25-bolt" viewBox="0 0 48 48" width="96" height="96" aria-hidden="true"><path d="${BOLT}"/></svg>
    <i class="p25-phf"></i>
    <svg class="p25-bolt p25-bolt-k" viewBox="0 0 48 48" width="96" height="96" aria-hidden="true"><path d="${BOLT}"/></svg>
  </div><i class="p25-phn"></i></div>
</div>
<div class="p25-end" data-in="5" style="--i:2">
  <p class="p25-e1">回去用自己的手机</p>
  <p class="p25-e2"><span class="p25-mk">再玩一遍</span></p>
  <div class="p25-cp5"></div>
</div>`;

  const css = `
/* 黑底上的记号笔：字下面一道黄色粗下划线，跟着所在块的 .on 从左往右刷出来 */
#p25 .p25-mk { position: relative; display: inline-block; }
#p25 .p25-mk::before { content: ''; position: absolute; left: -.04em; right: -.04em; bottom: -.06em; height: .16em; border-radius: 3px; background: var(--yel); transform-origin: 0 50%; scale: 0 1; transition: scale 520ms var(--ez-out); }
#p25 .on .p25-mk::before { scale: 1 1; transition-delay: 760ms; }

/* ---------- S0 右边一句：原来白卡的进场（从下面浮上来）挪到这块字上 ---------- */
#p25 .p25-c0 { position: absolute; left: 948px; top: 368px; transition-duration: 640ms; transition-timing-function: var(--ez-out); }
#p25 .p25-c0:not(.on) { translate: 0 60px; }
#p25 .p25-c0.off { translate: 0 -16px; transition-duration: 300ms; }
#p25 .p25-c0 p { margin: 0; font-size: 44px; line-height: 60px; font-weight: 600; -webkit-text-stroke: .015em currentColor; white-space: nowrap; }
#p25 .p25-h2 { margin-top: 6px !important; }
/* 原来的黑底黄字小块，当标签用：黑底上改成黄底墨黑字 */
#p25 .p25-mus { display: inline-flex; align-items: center; gap: 10px; height: 52px; margin-top: 30px; padding: 0 20px 0 16px; box-sizing: border-box; border-radius: 9px; background: var(--yel); color: var(--blk); font-size: 28px; font-weight: 600; opacity: 0; translate: 0 14px; transition: opacity 320ms var(--ez-out), translate 420ms var(--ez-out); }
#p25 .p25-c0.on .p25-mus { opacity: 1; translate: 0 0; transition-delay: 1100ms; }

/* ---------- 教室图：深灰块加一圈细框（不算卡）；S0 缩小放在左边，S1 放大到右边 ---------- */
#p25 .p25-rm { position: absolute; left: 600px; top: 236px; width: 880px; height: 495px; box-sizing: border-box; border-radius: 20px; background: var(--panel); border: 1px solid var(--line-2); overflow: hidden; z-index: 2; transform-origin: 0 0; translate: -452px 56px; scale: .8; transition-duration: 720ms; transition-timing-function: var(--ez-out); }
#p25 .p25-rm:not(.on) { translate: -452px 116px; }
#p25.s1 .p25-rm { translate: 0 0; scale: 1; }
#p25 .p25-rm.off { translate: 0 -16px; transition-duration: 300ms; }
#p25 .p25-rm::after { content: ''; position: absolute; inset: 0; background-image: var(--tex-grain-light); background-size: 260px; opacity: .07; pointer-events: none; }
#p25 .p25-rs { display: block; width: 100%; height: 100%; }
#p25 .p25-board { stroke: rgba(244, 242, 236, .8); stroke-width: 5; stroke-linecap: round; }
#p25 .p25-desk { fill: none; stroke: rgba(244, 242, 236, .3); stroke-width: 2; }
#p25 .p25-lapg { fill: none; stroke: var(--yel); stroke-width: 2.5; stroke-linejoin: round; }
#p25 .p25-sig path { fill: none; stroke: var(--yel); stroke-width: 2.5; stroke-linecap: round; opacity: .25; }
#p25 .p25-nt { fill: none; stroke: var(--yel); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; opacity: .45; }
#p25 .p25-nt ellipse { fill: var(--yel); stroke: none; }
#p25 .p25-dks rect { fill: none; stroke: rgba(244, 242, 236, .22); stroke-width: 1.6; }
#p25 .p25-ppl { fill: none; stroke: rgba(244, 242, 236, .28); stroke-width: 1.8; stroke-linecap: round; }
/* 灯点：平时是暗黄的小点；闪的那一下，光晕和发白的亮芯一起亮 */
#p25 .p25-sd { fill: var(--yel); opacity: .4; transform-box: fill-box; transform-origin: center; }
#p25 .p25-sg { opacity: 0; transform-box: fill-box; transform-origin: center; pointer-events: none; }
#p25 .p25-core { fill: #FFF6CC; }
#p25 .p25-rip { fill: none; stroke: var(--yel); stroke-width: 2.5; opacity: 0; transform-box: fill-box; transform-origin: center; }
#p25 .p25-cnt { position: absolute; left: 22px; top: 20px; display: flex; align-items: center; gap: 10px; height: 58px; padding: 0 22px 0 16px; box-sizing: border-box; border-radius: 999px; background: rgba(244, 242, 236, .08); border: 1.5px solid rgba(244, 242, 236, .3); color: rgba(244, 242, 236, .85); opacity: 0; transition: opacity 300ms; }
#p25[data-s="1"] .p25-cnt { opacity: 1; }
#p25 .p25-num { display: flex; }
#p25 .p25-cd { display: block; width: .5em; height: 44px; overflow: hidden; font: 400 38px/44px var(--k-disp); color: var(--yel); text-align: center; }
#p25 .p25-cs { display: block; }
#p25 .p25-cs b { display: block; height: 44px; font-weight: 400; }
#p25 .p25-lap { position: absolute; left: 380px; top: 48px; width: 120px; height: 66px; border: 0; padding: 0; border-radius: 12px; background: transparent; cursor: pointer; display: none; }
#p25[data-s="1"] .p25-lap { display: block; }
#p25 .p25-lap:hover { box-shadow: 0 0 0 2px rgba(245, 196, 0, .5); }
/* 跟着音乐闪：2.4 秒四拍。第一、三拍全场，第二拍左半边，第四拍右半边；讲台的信号和音符一起跳 */
@keyframes p25bAll { 0% { opacity: 1; scale: 1.08; } 10% { opacity: 0; scale: .8; } 50% { opacity: 0; scale: .8; } 50.1% { opacity: .95; scale: 1.05; } 60%, 100% { opacity: 0; scale: .8; } }
/* S1 左右两半各用一条：全场两拍 + 自己那半边一拍（原来两条动画叠在同一个属性上，后一条把全场那两拍盖掉了） */
@keyframes p25bL { 0% { opacity: 1; scale: 1.08; } 10% { opacity: 0; scale: .8; } 24.9% { opacity: 0; scale: .8; } 25% { opacity: .85; scale: 1; } 35% { opacity: 0; scale: .8; } 50% { opacity: 0; scale: .8; } 50.1% { opacity: .95; scale: 1.05; } 60%, 100% { opacity: 0; scale: .8; } }
@keyframes p25bR { 0% { opacity: 1; scale: 1.08; } 10% { opacity: 0; scale: .8; } 50% { opacity: 0; scale: .8; } 50.1% { opacity: .95; scale: 1.05; } 60% { opacity: 0; scale: .8; } 74.9% { opacity: 0; scale: .8; } 75% { opacity: .85; scale: 1; } 85%, 100% { opacity: 0; scale: .8; } }
@keyframes p25sig { 0%, 50% { opacity: 1; } 12%, 37% { opacity: .25; } 62%, 100% { opacity: .25; } }
@keyframes p25nt { 0%, 25%, 50%, 75%, 100% { opacity: .95; scale: 1.15; } 12%, 37%, 62%, 87% { opacity: .45; scale: 1; } }
#p25.cur[data-s="0"] .p25-L .p25-sg, #p25.cur[data-s="0"] .p25-R .p25-sg { animation: p25bAll 2.4s linear infinite; }
#p25.cur[data-s="0"] .p25-sig path { animation: p25sig 2.4s linear infinite; }
#p25.cur[data-s="0"] .p25-nt { animation: p25nt 2.4s linear infinite; }
/* S1：灯点一个个加入（第 k 个在 400 + 60k 毫秒），人数跟着跳；到齐以后跟着节拍闪 */
#p25.cur[data-s="1"] .p25-sd { animation: p25join 380ms var(--ez-out) both; animation-delay: calc(400ms + var(--k) * 60ms); }
@keyframes p25join { 0% { opacity: 0; scale: .2; } 55% { opacity: 1; scale: 1.8; } 100% { opacity: .4; scale: 1; } }
#p25.cur[data-s="1"] .p25-ct .p25-cs { animation: p25tens 2400ms steps(4, end) 340ms both; }
#p25.cur[data-s="1"] .p25-co .p25-cs { animation: p25ones 600ms steps(10, end) 340ms 4 both; }
@keyframes p25tens { from { translate: 0 0; } to { translate: 0 -176px; } }
@keyframes p25ones { from { translate: 0 0; } to { translate: 0 -440px; } }
#p25.cur[data-s="1"] .p25-L .p25-sg { animation: p25bL 2.4s linear 3100ms infinite; }
#p25.cur[data-s="1"] .p25-R .p25-sg { animation: p25bR 2.4s linear 3100ms infinite; }
#p25.cur[data-s="1"] .p25-sig path { animation: p25sig 2.4s linear 3100ms infinite; }
#p25.cur[data-s="1"] .p25-nt { animation: p25nt 2.4s linear 3100ms infinite; }
/* 倒回来：直接是到齐的样子，闪光马上开始 */
#p25.back .p25-sd { animation: none !important; }
#p25.back .p25-ct .p25-cs { animation: none !important; translate: 0 -176px; }
#p25.back .p25-co .p25-cs { animation: none !important; translate: 0 -440px; }
#p25.back.cur[data-s="1"] .p25-sg, #p25.back.cur[data-s="1"] .p25-sig path, #p25.back.cur[data-s="1"] .p25-nt { animation-delay: 0s; }

/* ---------- S1 左边 ---------- */
#p25 .p25-j { position: absolute; left: 120px; top: 380px; width: 420px; }
#p25 .p25-jt { margin: 0; font-size: 48px; line-height: 64px; font-weight: 600; -webkit-text-stroke: .015em currentColor; white-space: nowrap; }
#p25 .p25-cp1 { margin-top: 26px; }
#p25 .p25-j .todo { margin: 26px 0 0; }

/* ---------- S2–S4 三个本事：讲到哪条开哪条 ---------- */
#p25 .p25-row { position: absolute; left: 96px; width: 720px; cursor: pointer; transition-duration: 520ms; transition-timing-function: var(--ez-out); }
#p25 .p25-r1 { top: 270px; } #p25 .p25-r2 { top: 559px; } #p25 .p25-r3 { top: 643px; }
#p25 .p25-row:not(.on) { translate: -40px 0; }
#p25 .p25-row.off { translate: 0 -16px; }
#p25[data-s="3"] .p25-r2, #p25[data-s="4"] .p25-r2 { translate: 0 -205px; }
#p25[data-s="3"] .p25-r3 { translate: 0 -45px; }
#p25[data-s="4"] .p25-r3 { translate: 0 -205px; }
#p25 .p25-rh { display: flex; align-items: center; gap: 20px; height: 56px; }
/* 编号块：平时细框、纸白字、压暗；讲到这条时亮起：纸白底墨黑字（亮起、选中用纸白，黄留给标签） */
#p25 .p25-n { flex: none; width: 56px; height: 56px; box-sizing: border-box; display: grid; place-items: center; border-radius: 12px; border: 1.5px solid var(--line-2); font: 600 22px/1 var(--k-mono); font-style: normal; color: var(--fg); opacity: .5; transition: opacity 300ms, background-color 300ms, border-color 300ms, color 300ms; }
#p25 .p25-rt { font-size: 32px; line-height: 44px; font-weight: 600; -webkit-text-stroke: .012em currentColor; white-space: nowrap; opacity: .42; transition: opacity 300ms; }
#p25 .p25-rd { margin: 14px 0 0 76px; opacity: 0; pointer-events: none; transition: opacity 280ms var(--ez-out); }
#p25 .p25-rd p { margin: 0; font-size: 28px; line-height: 45px; color: var(--fg-2); white-space: nowrap; }
#p25 .p25-kw { display: inline-flex; align-items: center; gap: 8px; height: 40px; margin-top: 16px; padding: 0 16px 0 12px; box-sizing: border-box; border-radius: 8px; background: var(--yel); color: var(--blk); font-size: 22px; font-weight: 600; }
#p25[data-s="2"] .p25-r1 .p25-n, #p25[data-s="3"] .p25-r2 .p25-n, #p25[data-s="4"] .p25-r3 .p25-n { opacity: 1; background: var(--paper); border-color: var(--paper); color: var(--blk); }
#p25[data-s="2"] .p25-r1 .p25-rt, #p25[data-s="3"] .p25-r2 .p25-rt, #p25[data-s="4"] .p25-r3 .p25-rt { opacity: 1; }
/* 讲到哪条，哪条的编号块跳一下（只在往前翻时；往回翻不播） */
@keyframes p25pop { 45% { scale: 1.2; rotate: -6deg; } }
#p25:not(.back):not(.instant)[data-s="2"] .p25-r1 .p25-n, #p25:not(.back):not(.instant)[data-s="3"] .p25-r2 .p25-n, #p25:not(.back):not(.instant)[data-s="4"] .p25-r3 .p25-n { animation: p25pop 460ms cubic-bezier(.3,1.4,.5,1) 180ms; }
#p25[data-s="2"] .p25-r1 .p25-rd, #p25[data-s="3"] .p25-r2 .p25-rd, #p25[data-s="4"] .p25-r3 .p25-rd { opacity: 1; pointer-events: auto; transition-delay: 220ms; }
#p25 .p25-row:hover .p25-rt { opacity: 1; }
/* 右边小动画放在深灰块里（细框，不算卡） */
#p25 .p25-pn { position: absolute; left: 864px; top: 270px; width: 640px; height: 400px; box-sizing: border-box; border-radius: 22px; background: var(--panel); border: 1px solid var(--line-2); overflow: hidden; transition-duration: 600ms; transition-timing-function: var(--ez-out); }
#p25 .p25-pn:not(.on) { translate: 70px 0; rotate: 4deg; }
#p25 .p25-pn.off { translate: 40px 0; rotate: 2deg; }
#p25 .p25-pn::after { content: ''; position: absolute; inset: 0; background-image: var(--tex-grain-light); background-size: 260px; opacity: .07; pointer-events: none; }
#p25 .p25-a { position: absolute; left: -1px; top: -1px; width: 640px; height: 400px; overflow: visible; opacity: 0; transition: opacity 320ms var(--ez-out); }
#p25[data-s="2"] .p25-a1, #p25[data-s="3"] .p25-a2, #p25[data-s="4"] .p25-a3 { opacity: 1; transition-delay: 160ms; }
/* ① 灯点从左到右亮成一道波浪（亮的点带光晕） */
#p25 .p25-ao { stroke: rgba(244, 242, 236, .8); stroke-width: 4; stroke-linecap: round; }
#p25 .p25-wb { fill: rgba(244, 242, 236, .2); }
#p25 .p25-wl { fill: var(--yel); opacity: 0; transform-box: fill-box; transform-origin: center; filter: drop-shadow(0 0 5px rgba(245, 196, 0, .9)); }
#p25.cur[data-s="2"] .p25-wl { animation: p25wave 2.4s var(--ez-out) infinite; animation-delay: calc(var(--c) * 110ms + var(--r) * 45ms); }
@keyframes p25wave { 0% { opacity: 0; scale: .6; } 8% { opacity: 1; scale: 1.35; } 30%, 100% { opacity: 0; scale: 1; } }
/* ② 闪光灯开、关，屏幕换颜色（黄、纸白、暗） */
#p25 .p25-po { fill: none; stroke: rgba(244, 242, 236, .85); stroke-width: 3; stroke-linecap: round; }
#p25 .p25-sc { opacity: 0; }
#p25 .p25-sca { fill: var(--yel); opacity: .9; } #p25 .p25-scb { fill: #F4F2EC; } #p25 .p25-scc { fill: rgba(244, 242, 236, .3); }
#p25 .p25-led { fill: var(--yel); }
#p25 .p25-fon { opacity: 0; }
#p25 .p25-ic { fill: none; stroke: rgba(244, 242, 236, .45); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
#p25 .p25-ic .p25-bt { stroke: var(--yel); stroke-width: 3.5; }
#p25 .p25-ic .p25-dt { fill: rgba(244, 242, 236, .45); stroke: none; }
#p25.cur[data-s="3"] .p25-fon { animation: p25torch 1.2s steps(1, end) infinite; }
@keyframes p25torch { 0% { opacity: 1; } 50%, 100% { opacity: 0; } }
#p25.cur[data-s="3"] .p25-sca { animation: p25sA 3.6s ease-in-out infinite; }
#p25.cur[data-s="3"] .p25-scb { animation: p25sB 3.6s ease-in-out infinite; }
#p25.cur[data-s="3"] .p25-scc { animation: p25sC 3.6s ease-in-out infinite; }
@keyframes p25sA { 0%, 28% { opacity: .9; } 34%, 94% { opacity: 0; } 100% { opacity: .9; } }
@keyframes p25sB { 0%, 28% { opacity: 0; } 34%, 61% { opacity: .9; } 67%, 100% { opacity: 0; } }
@keyframes p25sC { 0%, 61% { opacity: 0; } 67%, 94% { opacity: .9; } 100% { opacity: 0; } }
/* ③ 一排节拍点：先乱，再对齐成一条线，一起踩拍（踩拍时亮一下） */
#p25 .p25-bl { fill: none; stroke: var(--yel); stroke-width: 2; stroke-dasharray: 2 8; stroke-linecap: round; opacity: 0; }
#p25 .p25-bd { fill: var(--yel); translate: var(--x) var(--y); transform-box: fill-box; transform-origin: center; filter: drop-shadow(0 0 4px rgba(245, 196, 0, .7)); }
#p25.cur[data-s="4"] .p25-bd { animation: p25bd 4.4s var(--ez-out) infinite; }
#p25.cur[data-s="4"] .p25-bl { animation: p25bln 4.4s var(--ez-out) infinite; }
@keyframes p25bd {
  0% { translate: var(--x) var(--y); scale: 1; }
  18% { translate: calc(var(--x) * -1) calc(var(--y) * .55); scale: 1; }
  34% { translate: calc(var(--x) * .6) calc(var(--y) * .9); scale: 1; }
  44% { translate: 0 0; scale: 1; }
  52% { translate: 0 0; scale: 1.4; } 58% { translate: 0 0; scale: 1; }
  66% { translate: 0 0; scale: 1.4; } 72% { translate: 0 0; scale: 1; }
  80% { translate: 0 0; scale: 1.4; } 86% { translate: 0 0; scale: 1; }
  100% { translate: var(--x) var(--y); scale: 1; }
}
@keyframes p25bln { 0%, 40% { opacity: 0; } 46%, 88% { opacity: .9; } 96%, 100% { opacity: 0; } }

/* ---------- S5 自己玩：手机（深色机身、半透明纸白描边）跟着节拍闪，重拍时往外荡开一圈光 ---------- */
#p25 .p25-ph { position: absolute; left: 330px; top: 236px; width: 230px; height: 460px; transition-duration: 680ms; transition-timing-function: var(--ez-out); }
#p25 .p25-ph:not(.on) { translate: 0 80px; rotate: -10deg; }
#p25 .p25-glo { position: absolute; left: -165px; top: -50px; width: 560px; height: 560px; border-radius: 50%; background: radial-gradient(closest-side, rgba(255, 246, 204, .85), rgba(245, 196, 0, .4) 42%, rgba(245, 196, 0, 0)); opacity: .35; }
#p25 .p25-rp { position: absolute; left: 115px; top: 230px; width: 300px; height: 300px; margin: -150px 0 0 -150px; border-radius: 50%; border: 2px solid var(--yel); opacity: 0; pointer-events: none; }
#p25 .p25-phb { position: absolute; inset: 0; box-sizing: border-box; border-radius: 40px; background: var(--panel); border: 2px solid rgba(244, 242, 236, .42); rotate: -6deg; }
#p25 .p25-phs { position: absolute; inset: 10px; border-radius: 30px; background: var(--panel-2); overflow: hidden; display: grid; place-items: center; }
#p25 .p25-phf { position: absolute; inset: 0; background: var(--yel); opacity: 0; }
/* 闪电：底下一只黄的（屏幕暗时看得见），上面一只墨黑的，跟着屏幕一起亮（屏幕亮时看得见） */
#p25 .p25-bolt { grid-area: 1 / 1; position: relative; fill: var(--yel); }
#p25 .p25-bolt-k { fill: var(--blk); opacity: 0; }
#p25 .p25-phn { position: absolute; left: 50%; top: 18px; width: 70px; height: 20px; margin-left: -35px; border-radius: 10px; background: var(--blk); }
#p25.cur[data-s="5"] .p25-phf, #p25.cur[data-s="5"] .p25-bolt-k { animation: p25phf 2.4s linear infinite; }
#p25.cur[data-s="5"] .p25-glo { animation: p25glo 2.4s linear infinite; }
#p25.cur[data-s="5"] .p25-rp { animation: p25rp 1.2s cubic-bezier(.2, .6, .35, 1) infinite; }
#p25.cur[data-s="5"] .p25-rp2 { animation-delay: .6s; }
@keyframes p25phf { 0% { opacity: 1; } 12% { opacity: .1; } 25% { opacity: .75; } 37% { opacity: .1; } 50% { opacity: 1; } 62% { opacity: .1; } 75% { opacity: .75; } 87%, 100% { opacity: .1; } }
@keyframes p25glo { 0% { opacity: .95; scale: 1.06; } 12% { opacity: .3; scale: .94; } 25% { opacity: .7; scale: 1; } 37% { opacity: .3; scale: .94; } 50% { opacity: .95; scale: 1.06; } 62% { opacity: .3; scale: .94; } 75% { opacity: .7; scale: 1; } 87%, 100% { opacity: .3; scale: .94; } }
@keyframes p25rp { 0% { opacity: .7; scale: .7; } 100% { opacity: 0; scale: 2.1; } }
#p25 .p25-end { position: absolute; left: 700px; top: 380px; }
#p25 .p25-end p { margin: 0; white-space: nowrap; font-weight: 600; -webkit-text-stroke: .015em currentColor; }
#p25 .p25-e1 { font-size: 48px; line-height: 64px; }
#p25 .p25-e2 { margin-top: 10px !important; font-size: 56px; line-height: 72px; }
#p25 .p25-cp5 { margin-top: 36px; }
`;

  Deck.page({
    id: 'p25', mod: 3, short: '闪光灯', title: '案例三：闪光灯', states: 6, lift: [-7, 0, -20, -20, -20, -31], theme: 'ink',
    steps: ['介绍', '现场', '定位', '硬件', '同步', '自己玩'],
    html, css,
    mount(root, api) {
      const $ = (s) => root.querySelector(s);
      api.qr($('.p25-cp1'), JOIN_URL, 0, '闪光灯');     // 学生加入页
      api.qr($('.p25-cp5'), '', 0, '闪光灯 GitHub');    // GitHub 链接待给
      // 老师点讲台上的电脑：全场灯点一起闪一次
      $('.p25-lap').addEventListener('click', () => {
        if (api.reduced) return;
        root.querySelectorAll('.p25-sg').forEach((g) => g.animate([{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'scale(1.1)', offset: .25 }, { opacity: .15, transform: 'scale(.9)', offset: .5 }, { opacity: 1, transform: 'scale(1.1)', offset: .65 }, { opacity: 0, transform: 'scale(.8)' }], { duration: 1100, easing: 'linear' }));
        $('.p25-rip').animate([{ opacity: .9, transform: 'scale(.6)' }, { opacity: 0, transform: 'scale(2.2)' }], { duration: 700, easing: 'ease-out' });
      });
      // 三个本事：点行跳到那一条
      root.querySelectorAll('.p25-row').forEach((el, k) => el.addEventListener('click', () => { const s = api.state(); if (s >= 2 && s <= 4) api.set(2 + k); }));
      return {};
    },
  });
})();
