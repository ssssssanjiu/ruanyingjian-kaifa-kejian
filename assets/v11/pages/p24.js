/* P24 案例二：给宠物换形象（黑底 ink，v12，2 个状态）
   讲的是怎么给 AI 机器人的宠物换形象，主要是换 GIF。GIF 素材还没给：页面先把位置留好，不编步骤。
   S0 宠物：Moji 实拍照片浮上来（照片不算卡：去掉黑边硬投影，只留一圈半透明纸白边），背后一圈黄色呼吸光，照片轻轻上下浮动；
      圆屏上是它的宠物（占位：一张会眨眼的小脸，待给真 GIF）；右边一句，「换形象」下面刷一道黄色粗下划线。
   S1 换 GIF：右边三张 GIF 小屏（细框、不填色），一张张飞进圆屏，屏上的样子跟着换，黄圈闪一下（7.5 秒一轮）；下面「换形象 → 换 GIF」。
   v12 删掉了原来的 S2 步骤、S3 演示（用户 u17、u18）。Moji 照片两个状态都在同一个位置。 */
(() => {
  const MOJI = 'assets/cases/moji/front.jpg';

  /* ---------- 版面（画布 1600×900；内容 y 160–860） ---------- */
  const M = { x: 250, y: 214, s: 528 };          // Moji 照片：左、顶、边长
  const K = M.s / 440;                            // 照片里的坐标按原来 440 的画法等比放大
  const SCR = { x: 142 * K, y: 82 * K, w: 227 * K, h: 266 * K };   // 圆屏在照片里的位置
  const SC = { x: M.x + SCR.x + SCR.w / 2, y: M.y + SCR.y + SCR.h / 2 - 5 };   // 圆屏中心（画布坐标；照片转了 −2° 再加上浮动，平均往上差 5px）
  const T = 176;                                  // GIF 小屏边长
  const GX = 1188;                                // 右边一列的中线

  /* 三种样子（占位小脸），画在 -50…50 的方框里；放进圆屏时横向压扁，跟着照片的透视 */
  const FACE = {
    a: '<g class="p24-eye"><rect x="-23" y="-16" width="13" height="28" rx="6.5"/><rect x="10" y="-16" width="13" height="28" rx="6.5"/></g>',
    b: '<path class="p24-ln" d="M-28 -1q9-15 18 0M10 -1q9-15 18 0"/><path class="p24-ln" d="M-9 15q9 9 18 0"/>',
    c: '<circle cx="-16" cy="-5" r="11" fill="#F4F2EC"/><circle cx="16" cy="-5" r="11" fill="#F4F2EC"/><circle cx="-12" cy="-9" r="3.6" fill="#0B0B0D"/><circle cx="20" cy="-9" r="3.6" fill="#0B0B0D"/><ellipse cx="-27" cy="15" rx="7" ry="4" fill="#F5C400"/><ellipse cx="27" cy="15" rx="7" ry="4" fill="#F5C400"/><circle cx="0" cy="17" r="4.5" fill="none" stroke="#F4F2EC" stroke-width="4"/>',
  };
  const face = (k) => `<g class="p24-f p24-f${k}">${FACE[k]}</g>`;
  // 三张 GIF 小屏的位置；飞行：从小屏中心飞到圆屏中心
  const GIFS = [
    { k: 'b', x: GX - 288, y: 290, r: -7, d: '0s', i: 1 },
    { k: 'c', x: GX - T / 2, y: 274, r: 0, d: '-5s', i: 2 },
    { k: 'a', x: GX + 112, y: 290, r: 7, d: '-2.5s', i: 3 },
  ].map((g) => ({ ...g, dx: Math.round(SC.x - (g.x + T / 2)), dy: Math.round(SC.y - (g.y + T / 2)) }));

  const html = `
<!-- Moji 实拍照片：两个状态都在。外层管进场，中间一层管浮动，里层是照片 -->
<div class="p24-mc" data-in="0" style="--i:0">
  <i class="p24-halo"></i>
  <div class="p24-mf"><div class="p24-mi">
    <img src="${MOJI}" alt="Moji 2" draggable="false">
    <svg class="p24-scr" viewBox="-50 -50 100 100" preserveAspectRatio="none" aria-hidden="true">
      <ellipse class="p24-ring" cx="0" cy="0" rx="46" ry="46"/>
      ${face('a')}${face('b')}${face('c')}
    </svg>
  </div></div>
</div>

<p class="p24-cred" data-in="0" style="--i:6"><a href="https://oshwhub.com/movecall/moji2" target="_blank" rel="noopener">图：movecall「Moji 2」开源项目 · CC BY-SA 4.0</a></p>

<!-- S0 宠物 -->
<div class="p24-t0" data-in="0" data-out="1" style="--i:3">
  <p class="p24-l1">给 AI 机器人的宠物</p>
  <p class="p24-l2"><span class="p24-mk">换形象</span></p>
</div>
<span class="todo p24-td0" data-in="0" data-out="1" style="--i:5">待给：宠物 GIF</span>

<!-- S1 换 GIF -->
${GIFS.map((g) => `<div class="p24-g" data-in="1" style="--i:${g.i};left:${g.x}px;top:${g.y}px">
  <div class="p24-gm" style="--r:${g.r}deg;--dx:${g.dx}px;--dy:${g.dy}px;--d:${g.d}">
    <b class="p24-gt">GIF</b>
    <svg class="p24-gs" viewBox="-50 -50 100 100" aria-hidden="true"><circle cx="0" cy="0" r="49" class="p24-gc"/>${face(g.k)}</svg>
  </div>
</div>`).join('\n')}
<div class="p24-eq" data-in="1" style="--i:5">
  <span class="p24-e1">换形象</span>
  <svg viewBox="0 0 96 24" width="96" height="24" aria-hidden="true"><path class="p24-ar" d="M8 12H84M74 4l10 8-10 8"/><circle cx="8" cy="12" r="5"/></svg>
  <span class="p24-e2">换 GIF</span>
</div>
<span class="todo p24-td1" data-in="1" style="--i:6">待给：GIF 素材</span>`;

  const css = `
/* ---------- Moji 实拍照片（照片不算卡：半透明纸白边，不加硬投影） ---------- */
#p24 .p24-cred { position: absolute; right: 72px; top: 818px; margin: 0; font-size: 20px; line-height: 28px; color: var(--mute); transition-duration: 300ms; }
#p24 .p24-cred a { color: inherit; text-decoration: none; border-bottom: 1.5px solid var(--line-2); }
#p24 .p24-cred a:hover { color: var(--fg); border-color: var(--fg); }
#p24 .p24-cred:not(.on) { translate: 0 0 !important; }
#p24 .p24-mc { position: absolute; left: ${M.x}px; top: ${M.y}px; width: ${M.s}px; height: ${M.s}px; rotate: -2deg; z-index: 2; transition-duration: 720ms; transition-timing-function: var(--ez-out); }
#p24 .p24-mc:not(.on) { translate: 0 90px; rotate: -8deg; }
/* 背后的呼吸光 */
#p24 .p24-halo { position: absolute; left: 50%; top: 50%; width: ${Math.round(M.s * 1.55)}px; height: ${Math.round(M.s * 1.55)}px; margin: ${-Math.round(M.s * .775)}px 0 0 ${-Math.round(M.s * .775)}px; border-radius: 50%; background: radial-gradient(closest-side, rgba(245, 196, 0, .42) 58%, rgba(245, 196, 0, .16) 76%, rgba(245, 196, 0, 0)); opacity: 0; pointer-events: none; transition: opacity 900ms linear 400ms; }
#p24 .p24-mc.on .p24-halo { opacity: .7; }
@keyframes p24breath { from { opacity: .45; scale: .94; } to { opacity: 1; scale: 1.05; } }
#p24.cur .p24-mc.on .p24-halo { animation: p24breath 3.6s ease-in-out 900ms infinite alternate both; }
/* 照片轻轻上下浮动 */
#p24 .p24-mf { position: absolute; inset: 0; }
@keyframes p24float { from { translate: 0 0; } to { translate: 0 -8px; } }
#p24.cur .p24-mc.on .p24-mf { animation: p24float 2.8s ease-in-out 900ms infinite alternate; }
#p24 .p24-mi { position: absolute; inset: 0; box-sizing: border-box; border-radius: 28px; border: 2px solid rgba(244, 242, 236, .35); overflow: hidden; background: #DADBD9; }
#p24 .p24-mi img { position: absolute; left: ${(-62 * K).toFixed(1)}px; top: ${(-50 * K).toFixed(1)}px; width: ${(560 * K).toFixed(1)}px; height: ${(560 * K).toFixed(1)}px; display: block; }
#p24 .p24-scr { position: absolute; left: ${SCR.x.toFixed(1)}px; top: ${SCR.y.toFixed(1)}px; width: ${SCR.w.toFixed(1)}px; height: ${SCR.h.toFixed(1)}px; overflow: visible; }
#p24 .p24-f { fill: #F4F2EC; }
#p24 .p24-scr .p24-fb, #p24 .p24-scr .p24-fc { opacity: 0; }
#p24 .p24-ln { fill: none; stroke: var(--yel); stroke-width: 5.5; stroke-linecap: round; }
#p24 .p24-eye rect { transform-box: fill-box; transform-origin: center; }
#p24 .p24-ring { fill: none; stroke: var(--yel); stroke-width: 3; opacity: 0; transform-box: fill-box; transform-origin: center; }
/* 进页：屏幕晚一点亮起来；常驻：眨眼 */
#p24 .p24-mc:not(.on) .p24-scr { opacity: 0; scale: .8; }
#p24 .p24-scr { transition: opacity 360ms var(--ez-out) 560ms, scale 520ms var(--ez-out) 560ms; }
#p24.cur .p24-fa .p24-eye rect { animation: p24blink 3.4s ease-in-out infinite; }
@keyframes p24blink { 0%, 90%, 100% { scale: 1 1; } 94% { scale: 1 .12; } }

/* ---------- S0 宠物 ---------- */
#p24 .p24-t0 { position: absolute; left: 900px; top: 398px; transition-duration: 520ms; transition-timing-function: var(--ez-out); }
#p24 .p24-t0:not(.on) { translate: 40px 0; }
#p24 .p24-t0.off { translate: 0 -16px; }
#p24 .p24-t0 p { margin: 0; white-space: nowrap; font-weight: 600; -webkit-text-stroke: .015em currentColor; }
#p24 .p24-l1 { font-size: 48px; line-height: 64px; }
#p24 .p24-l2 { margin-top: 14px !important; font-size: 56px; line-height: 72px; }
/* 黑底上的记号笔：字下面一道黄色粗下划线，从左往右刷出来 */
#p24 .p24-mk { position: relative; display: inline-block; }
#p24 .p24-mk::before { content: ''; position: absolute; left: -.04em; right: -.04em; bottom: -.06em; height: .16em; border-radius: 3px; background: var(--yel); transform-origin: 0 50%; scale: 0 1; transition: scale 520ms var(--ez-out); }
#p24 .p24-t0.on .p24-mk::before { scale: 1 1; transition-delay: 820ms; }
#p24 .p24-td0 { position: absolute; left: ${M.x + 14}px; top: ${M.y + M.s + 28}px; margin: 0; }

/* ---------- S1 换 GIF：三张小屏（细框、不填色），轮流飞进圆屏 ---------- */
#p24 .p24-g { position: absolute; width: ${T}px; height: ${T}px; transition-duration: 620ms; transition-timing-function: var(--ez-out); }
#p24 .p24-g:not(.on) { translate: 90px 10px; rotate: 14deg; }
#p24 .p24-gm { position: absolute; inset: 0; box-sizing: border-box; border-radius: 20px; background: var(--panel); border: 1.5px solid var(--line-2); rotate: var(--r); }
#p24 .p24-gt { position: absolute; left: 12px; top: 12px; height: 28px; padding: 0 9px; display: grid; place-items: center; border-radius: 7px; background: var(--yel); color: var(--blk); font: 700 20px/1 var(--k-mono); letter-spacing: .04em; }
#p24 .p24-gs { position: absolute; left: ${Math.round(T / 2 - 56)}px; top: ${Math.round(T / 2 - 52)}px; width: 112px; height: 112px; overflow: visible; }
#p24 .p24-gc { fill: #000; stroke: rgba(244, 242, 236, .22); stroke-width: 1.5; }
#p24 .p24-gs .p24-f { opacity: 1; }
#p24 .p24-eq { position: absolute; left: ${GX}px; top: 550px; translate: -50% 0; display: flex; align-items: center; gap: 16px; white-space: nowrap; transition-duration: 480ms; transition-timing-function: var(--ez-out); }
#p24 .p24-eq:not(.on) { translate: -50% 24px; }
#p24 .p24-e1, #p24 .p24-e2 { height: 68px; padding: 0 24px; box-sizing: border-box; display: flex; align-items: center; border-radius: 14px; font-size: 40px; font-weight: 600; -webkit-text-stroke: .012em currentColor; }
#p24 .p24-e1 { border: 1.5px solid var(--line-2); color: var(--fg); }
#p24 .p24-e2 { background: var(--yel); color: var(--blk); }
#p24 .p24-eq svg { fill: var(--rule); }
#p24 .p24-ar { fill: none; stroke: var(--rule); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
#p24 .p24-td1 { position: absolute; left: ${GX}px; top: 652px; margin: 0; translate: -50% 0; }
#p24 .p24-td1:not(.on) { translate: -50% 24px; }
/* 一轮 7.5 秒：三张小屏轮流飞进圆屏（各差 2.5 秒），屏上的样子在落地那一刻换掉，黄圈闪一下 */
#p24.cur[data-s="1"] .p24-gm { animation: p24fly 7.5s linear var(--d) infinite; }
@keyframes p24fly {
  0%, 8% { translate: 0 0; rotate: var(--r); scale: 1; opacity: 1; }
  12% { translate: 0 -26px; rotate: 0deg; scale: 1.04; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  15.6% { translate: calc(var(--dx) * .86) calc(var(--dy) * .86 - 10px); rotate: 0deg; scale: .62; opacity: 1; }
  17% { translate: var(--dx) var(--dy); rotate: 0deg; scale: .5; opacity: 0; }
  17.1%, 22% { translate: 0 0; rotate: var(--r); scale: .9; opacity: 0; }
  28%, 100% { translate: 0 0; rotate: var(--r); scale: 1; opacity: 1; }
}
#p24.cur[data-s="1"] .p24-scr .p24-fa { animation: p24fA 7.5s linear infinite; }
#p24.cur[data-s="1"] .p24-scr .p24-fb { animation: p24fB 7.5s linear infinite; }
#p24.cur[data-s="1"] .p24-scr .p24-fc { animation: p24fC 7.5s linear infinite; }
#p24.cur[data-s="1"] .p24-ring { animation: p24ring 7.5s linear infinite; }
@keyframes p24fA { 0%, 16.6% { opacity: 1; } 17.2%, 83.3% { opacity: 0; } 84%, 100% { opacity: 1; } }
@keyframes p24fB { 0%, 16.6% { opacity: 0; } 17.2%, 50% { opacity: 1; } 50.6%, 100% { opacity: 0; } }
@keyframes p24fC { 0%, 50% { opacity: 0; } 50.6%, 83.3% { opacity: 1; } 84%, 100% { opacity: 0; } }
@keyframes p24ring {
  0%, 16.8% { opacity: 0; scale: .9; } 17.2% { opacity: 1; scale: .96; } 22% { opacity: 0; scale: 1.08; }
  50.2% { opacity: 0; scale: .9; } 50.6% { opacity: 1; scale: .96; } 55.4% { opacity: 0; scale: 1.08; }
  83.5% { opacity: 0; scale: .9; } 83.9% { opacity: 1; scale: .96; } 88.7%, 100% { opacity: 0; scale: 1.08; }
}
`;

  Deck.page({
    id: 'p24', mod: 3, short: '换形象', title: '案例二：给宠物换形象', states: 2, theme: 'ink',
    steps: ['宠物', '换 GIF'],
    html, css,
  });
})();
