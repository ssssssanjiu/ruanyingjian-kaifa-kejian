/* P22 Moji 2 上手。黑底主题（ink，v12），没有线索栏。只剩这一屏：联网、设置、宠物那几步（原 S1 热点到 S7 宠物）删掉了，课上照「详细操作文档」现场做。
   S0 开箱：接 P21 最后一屏「开机」。中间同一张 Moji 卡（x 620，y 320，360×360；深色画框、纸白线描，和 P21 S8 一模一样）。
      进来以后：线描淡成实拍 front.jpg（实拍保持原样）→ 屏幕亮一下「开机」，出现表情：平静（会眨眼）→ 开心 → 生气，轮着换（= 表情跟着情绪变）
      → 四周冒出四个气泡（细框、黑底、尾巴指着 Moji；图标是黄色线描：说话的声波在跳，云上下飘，循环箭头隔一会儿转一圈，笑脸跟着屏幕换表情跳一下）。
      右下：详细操作文档的复制链接胶囊（链接没给，api.qr 留空，按钮自己写「链接待给」）；左下：照片署名。 */
(() => {
  const R = (n) => Math.round(n * 10) / 10;
  /* ---------- 版面（画布坐标） ---------- */
  const MJ = [620, 320], MU = .8;                                   // Moji 卡（= P21 S8）；里框 336 = 420 单位 × 0.8
  const SE = { x: R((248 - 118) * MU), y: R((222 - 150) * MU), w: R(236 * MU), h: R(300 * MU) };   // 照片里屏幕的椭圆（里框坐标）
  const FC = { d0: 3.4, gap: 2 };                                   // 表情：平静先停 3.4 秒，之后每 2 秒换一个（开心、生气、平静……）

  // Moji 线描（深色画法）：和 P21 S8 同一张（照 front.jpg 描的轮廓，纸白线；屏幕和主板虚线透视，芯片填黄、套黄圈）
  const MOJI = `<svg class="p22-mjl" viewBox="0 0 420 420" aria-hidden="true"><g fill="none" stroke="#F4F2EC" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="215" cy="215" r="190" fill="#1B1B1F"/>
    <ellipse cx="252" cy="219" rx="147" ry="189" transform="rotate(5 252 219)" fill="#111113"/>
    <ellipse cx="248" cy="222" rx="118" ry="150" transform="rotate(3 248 222)" stroke-dasharray="8 8" opacity=".7"/>
    <circle cx="248" cy="232" r="88" stroke-dasharray="3 8" opacity=".45"/>
    <rect x="214" y="232" width="70" height="54" rx="6" fill="#F5C400" stroke="#0B0B0D"/><rect x="232" y="246" width="34" height="26" rx="3" stroke="#0B0B0D" opacity=".5"/>
    <circle cx="249" cy="259" r="54" stroke="#111113" stroke-width="11"/><circle cx="249" cy="259" r="54" stroke="#F5C400" stroke-width="6"/></g></svg>`;

  // Moji 屏幕上的表情：平静 / 开心 / 生气（纸白，画在实拍的黑屏上）
  const FACE = {
    calm: '<g><rect x="33" y="33" width="11" height="24" rx="5.5" stroke="none"/><rect x="56" y="33" width="11" height="24" rx="5.5" stroke="none"/></g>',
    happy: '<path d="M29 47q9-13 18 0M53 47q9-13 18 0" fill="none" stroke-width="6.5"/><path d="M38 65q12 10 24 0" fill="none" stroke-width="5.5"/>',
    angry: '<path d="M28 33l17 8M72 33l-17 8" fill="none" stroke-width="6"/><rect x="33" y="46" width="11" height="13" rx="5.5" stroke="none"/><rect x="56" y="46" width="11" height="13" rx="5.5" stroke="none"/><path d="M39 73q11-8 22 0" fill="none" stroke-width="5.5"/>',
  };
  const face = (k, cls) => `<svg class="p22-fc ${cls}" viewBox="0 0 100 100" aria-hidden="true"><g fill="currentColor" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${FACE[k]}</g></svg>`;
  const SMILE = '<svg class="k4-svg" viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="24" cy="24" r="17"/><path d="M18 20v3M30 20v3M17 29c4 5 10 5 14 0"/></svg>';

  /* ---------- HTML ---------- */
  // 中间：Moji 卡（线描 → 实拍），屏幕上叠表情
  let html = `<div class="p22-mj"><div class="p22-mji">${MOJI}<img class="p22-ph" data-in="0" src="assets/cases/moji/front.jpg" alt="Moji 2 实拍">
  <div class="p22-scr" data-in="0"><i class="p22-glo"></i>${face('calm', 'p22-f0')}${face('happy', 'p22-f1')}${face('angry', 'p22-f2')}</div></div></div>`;
  // 四个气泡：左边两个右对齐到 x 580，右边两个从 x 1020 起（离卡各 40）；k 是图标的小动作
  const BB = [['能语音聊天', Kit4.icon('you', 34), 'l', 368, 'v'], ['表情跟着情绪变', SMILE, 'r', 368, 's'],
    ['连上网去找大模型', Kit4.icon('cloud', 34), 'l', 568, 'c'], ['能换角色、换声音', Kit4.icon('loop', 34), 'r', 568, 'o']];
  BB.forEach(([t, icon, side, top, k], i) => {
    html += `<div class="p22-bb p22-b${side}" data-in="0" data-k="${k}" style="${side === 'l' ? `right:${1600 - 580}px` : 'left:1020px'};top:${top}px;--i:${i}"><i>${icon}</i><span>${t}</span></div>`;
  });
  // 右下：详细操作文档（链接没给，api.qr 留空）；左下：照片署名
  html += `<div class="p22-doc" data-in="0"></div>
<p class="p22-cred" data-in="0"><a href="https://oshwhub.com/movecall/moji2" target="_blank" rel="noopener">图：movecall「Moji 2」开源项目 · CC BY-SA 4.0</a></p>`;

  /* ---------- CSS ---------- */
  const fd = (j) => R(FC.d0 + j * FC.gap);
  const css = `
/* —— Moji 卡：深色画框，和 P21 S8 同一张、同一个位置；实拍不算主卡，不加黄投影 —— */
#p22 .p22-mj { position: absolute; left: ${MJ[0]}px; top: ${MJ[1]}px; width: 360px; height: 360px; box-sizing: border-box; padding: 10px; background: var(--panel); border: 2px solid rgba(244, 242, 236, .42); border-radius: 24px; z-index: 4; }
#p22 .p22-mji { position: relative; width: 336px; height: 336px; border-radius: 14px; overflow: hidden; background: #0E0E10; }
#p22 .p22-mjl { position: absolute; inset: 0; width: 336px; height: 336px; }
#p22 .p22-mjl * { vector-effect: non-scaling-stroke; }
/* 线描淡成实拍 */
#p22 .p22-ph { position: absolute; left: -72px; top: -56px; width: 480px; height: 480px; max-width: none; display: block; transition: opacity 900ms var(--ez); }
#p22 .p22-ph:not(.on) { translate: none; }
#p22 .p22-ph.on { transition-delay: 160ms; }

/* —— 屏幕：「开机」亮一下，出表情；表情轮着换（数码屏，一下切过去），平静的时候眨眼 —— */
#p22 .p22-scr { position: absolute; left: ${SE.x}px; top: ${SE.y}px; width: ${SE.w}px; height: ${SE.h}px; border-radius: 50%; overflow: hidden; rotate: 3deg; color: #F4F2EC;
  transition: opacity 320ms var(--ez), scale 560ms var(--ez-out); }
#p22 .p22-scr:not(.on) { translate: none; scale: .9; }
#p22 .p22-scr.on { transition-delay: 1150ms; }
#p22 .p22-glo { position: absolute; inset: 0; border-radius: 50%; background: radial-gradient(closest-side, rgba(244, 242, 236, .3), rgba(244, 242, 236, .07) 70%, rgba(244, 242, 236, 0)); opacity: 0; }
#p22.cur:not(.back) .p22-scr.on .p22-glo { animation: p22on 1000ms var(--ez) 1100ms both; }
@keyframes p22on { 0% { opacity: 0; } 22% { opacity: 1; } 100% { opacity: 0; } }
#p22 .p22-fc { position: absolute; left: 50%; top: 50%; width: 104px; height: 104px; margin: -52px 0 0 -52px; display: block; opacity: 0; }
#p22 .p22-f0 { opacity: 1; }
#p22.cur .p22-fc { animation: p22cyc ${FC.gap * 3}s steps(1, end) infinite; }
#p22.cur .p22-f0 { animation-delay: ${fd(0)}s; }
#p22.cur .p22-f1 { animation-delay: ${fd(1)}s; }
#p22.cur .p22-f2 { animation-delay: ${fd(2)}s; }
@keyframes p22cyc { 0% { opacity: 1; } 33.33% { opacity: 0; } 100% { opacity: 0; } }
#p22 .p22-f0 > g > g { transform-box: fill-box; transform-origin: 50% 50%; }
#p22.cur .p22-f0 > g > g { animation: p22blink ${FC.gap * 3}s ease-in-out ${R(FC.d0 + .6)}s infinite; }
@keyframes p22blink { 0%, 4%, 9%, 100% { scale: 1 1; } 6.5% { scale: 1 .12; } }

/* —— 四个气泡：细框、黑底，尾巴同框不填色、不加投影；从 Moji 那边滑出来 —— */
#p22 .p22-bb { position: absolute; display: flex; align-items: center; gap: 12px; height: 64px; box-sizing: border-box; padding: 0 22px 0 18px; background: var(--blk); border: 1.5px solid rgba(244, 242, 236, .55); border-radius: 16px; color: var(--fg); font-size: 30px; font-weight: 600; white-space: nowrap; z-index: 3;
  transition: opacity 260ms var(--ez), translate 600ms var(--ez-out), scale 440ms cubic-bezier(.3, 1.4, .5, 1); }
#p22 .p22-bb.on { transition-delay: calc(1500ms + var(--i) * 140ms); }
#p22 .p22-bl:not(.on) { translate: 40px 0; scale: .9; }
#p22 .p22-br:not(.on) { translate: -40px 0; scale: .9; }
#p22 .p22-bb > i { display: flex; font-style: normal; color: var(--yel); }
#p22 .p22-bb::after { content: ''; position: absolute; top: 50%; width: 14px; height: 14px; margin-top: -8.5px; background: var(--blk); border: 1.5px solid rgba(244, 242, 236, .55); rotate: 45deg; }
#p22 .p22-bl::after { right: -9px; border-left: 0; border-bottom: 0; }
#p22 .p22-br::after { left: -9px; border-right: 0; border-top: 0; }
/* 图标的小动作（只在当前页、气泡出来以后） */
#p22 .p22-bb svg, #p22 .p22-bb svg > path { transform-box: fill-box; transform-origin: 50% 50%; }
#p22.cur .p22-bb.on[data-k="v"] svg > path:nth-child(2) { animation: p22vox 640ms ease-in-out 2.4s infinite alternate; }
@keyframes p22vox { from { scale: 1 .35; } to { scale: 1 1; } }
#p22.cur .p22-bb.on[data-k="s"] svg { animation: p22tick ${FC.gap}s ease-out ${fd(1)}s infinite; }
@keyframes p22tick { 0% { scale: 1.28; rotate: -8deg; } 26%, 100% { scale: 1; rotate: 0deg; } }
#p22.cur .p22-bb.on[data-k="c"] svg { animation: p22fl 3.2s ease-in-out 2.6s infinite; }
@keyframes p22fl { 0%, 100% { translate: 0 0; } 50% { translate: 0 -5px; } }
#p22.cur .p22-bb.on[data-k="o"] svg { animation: p22rot 4.8s cubic-bezier(.6, 0, .3, 1) 2.8s infinite; }
@keyframes p22rot { 0%, 55% { rotate: 0deg; } 85%, 100% { rotate: 360deg; } }

/* —— 右下：详细操作文档；左下：照片署名 —— */
#p22 .p22-doc { position: absolute; right: 72px; top: 794px; z-index: 4; }
#p22 .p22-cred { position: absolute; left: 72px; top: 808px; margin: 0; font-size: 20px; line-height: 28px; color: var(--mute); white-space: nowrap; }
#p22 .p22-cred a { color: inherit; text-decoration: none; border-bottom: 1.5px solid var(--line-2); }
#p22 .p22-cred a:hover { color: var(--fg); border-color: var(--fg-2); }
#p22 .p22-doc.on, #p22 .p22-cred.on { transition-delay: 2200ms; }
`;

  Deck.page({
    id: 'p22', mod: 3, short: 'Moji 2 上手', title: 'Moji 2 上手', states: 1, lift: 30, chain: true, theme: 'ink',
    steps: ['开箱'],
    html, css,
    mount(root, api) {
      api.qr(root.querySelector('.p22-doc'), '', 0, '详细操作文档');
      return {};
    },
  });
})();
