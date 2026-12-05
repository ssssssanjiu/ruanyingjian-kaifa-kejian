/* P09 分类。黑底主题（ink，v12）：表格直接排在黑底上，不要卡片。五行一行一行出：S0 表头 + 第一行 … S4 第五行。
   表头是弱字色，下面一道细线；只给已经出来的行画分隔线，空行什么都不画。整张表随行数增加往上挪，始终在画面中间略偏上。
   当前这一行（最新出来的那行）垫一条黄色圆角底，行里的字用墨黑；往下翻一步，黄底滑到新的一行。
   每行的格子从左往右依次滑进来；左边的设备图标放在深色小方块里（纸白线描 + 黄色的屏幕和灯），行到位时动一次：
   手机屏幕点亮 / 笔记本开盖 / 浏览器窗口展开 / 洗衣机滚筒转 / 机柜的灯闪；之后当前行的图标一直轻轻动着。
   三列：形态 / 运行在哪 / 例子。第四行左边一个黄色小点持续轻闪（P18 结尾会回到这里）。
   S3（嵌入式这一行）表下面多一行定义：黄签「嵌入式」+「藏在设备里、专门干一件事的小电脑」（和 P18 结尾的说法一致）；这一步整张表多往上挪 40，S4 定义收走。 */
(() => {
  const ROWS = [
    { ic: 'phone', a: '移动端 App', b: '手机、平板', c: '微信、剪映、网易云' },
    { ic: 'laptop', a: '桌面软件', b: '电脑', c: '浏览器、Photoshop、音乐制作软件' },
    { ic: 'web', a: 'Web 应用', b: '浏览器里', c: '在线文档、网页版工具、各种小程序' },
    { ic: 'washer', a: '嵌入式软件', b: '藏在设备里，看不见界面', c: '洗衣机、汽车、空调里的控制程序', dot: true },
    { ic: 'rack', a: '服务端程序', b: '云端服务器', c: '网站后台、接口服务、大模型服务' },
  ];
  const CL = 96, CW = 1408, HH = 60, RHT = 92;   // 表格左边、宽、表头高、行高
  const MID = 490;                                // 表格的中线：画面 y 160–860 里居中略偏上
  const TOP = MID - (HH + 5 * RHT) / 2;           // 五行都出来时表格的顶；行少的时候整张表往下挪半行 × 缺的行数
  const COLS = '128px 300px 430px 1fr';
  const HL = 6;                                   // 黄底比行上下各缩进 6px，不碰分隔线

  /* 线描图标：72 格，纸白描边，圆头圆角；.y 是黄色的那一块（屏幕、灯），会动的部分单独成组 */
  const rr = (x, y, w, h, r) => `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
  const ICON = {
    // 手机：屏幕点亮（黄），亮起来再冒出六个小方块
    phone: `<path class="y lit" d="${rr(25.5, 14.5, 21, 43, 2.5)}"/>
      <path d="${rr(22, 5, 28, 62, 6)}"/><path d="M32.5 10h7"/><path d="M32.5 62h7"/>
      <g class="apps">${[[28.5, 19], [37.5, 19], [28.5, 28], [37.5, 28], [28.5, 37], [37.5, 37]].map(([x, y], k) => `<rect style="--k:${k}" x="${x}" y="${y}" width="6" height="6" rx="1.5"/>`).join('')}</g>`,
    // 笔记本：盖子从合上（压扁）到立起来，屏幕再亮
    laptop: `<g class="lid"><path class="y glow" d="${rr(17.5, 21.5, 37, 26, 1.5)}"/><path d="${rr(13, 17, 46, 35, 3.5)}"/></g>
      <path d="M7 53.5h58l-3.5 5.5h-51z"/><path d="M31 56h10"/>`,
    // 浏览器：窗口从小展开到全尺寸，内容再一行行画出
    web: `<g class="win"><path class="wbg" d="${rr(8, 13, 56, 46, 4.5)}"/><path d="M8 23.5h56"/>
        <circle class="pd" cx="14.5" cy="18.3" r="1.8"/><circle class="pd" cx="20" cy="18.3" r="1.8"/><circle class="yd" cx="25.5" cy="18.3" r="1.8"/>
        <path d="${rr(31, 15.8, 27, 5, 2.5)}"/>
        ${[[32, 20], [40, 26], [48, 16]].map(([y, w], k) => `<path class="ln" style="--k:${k}" pathLength="1" d="M15 ${y}h${w}"/>`).join('')}
        <path class="y" d="${rr(45, 30, 12, 20, 2)}"/></g>`,
    // 洗衣机：滚筒窗是黄的，里面的水纹转两圈
    washer: `<path d="${rr(14, 5, 44, 62, 5)}"/><path d="M14 17.5h44"/><path d="${rr(19.5, 9.5, 13, 4, 2)}"/><circle cx="50.5" cy="11.5" r="2.4"/>
      <circle cx="36" cy="42" r="15.5"/><circle class="y" cx="36" cy="42" r="11"/>
      <g class="drum"><path d="M28.5 44.5c2.6-3.4 5-3.4 7.5 0s4.9 3.4 7.5 0"/><circle class="dk" cx="33" cy="37" r="1.6"/><circle class="dk" cx="39.5" cy="35.5" r="1.1"/></g>`,
    // 机柜：三层，每层两盏黄灯，依次闪几下后常亮
    rack: `<path d="${rr(16, 5, 40, 62, 4)}"/><path d="M16 25.7h40M16 46.3h40"/>
      <path d="M22.5 15.3h13M22.5 36h13M22.5 56.7h13"/>
      ${[[44, 15.3], [50.5, 15.3], [44, 36], [50.5, 36], [44, 56.7], [50.5, 56.7]].map(([x, y], k) => `<circle class="led" style="--k:${[0, 3, 1, 4, 2, 5][k]}" cx="${x}" cy="${y}" r="2.6"/>`).join('')}`,
  };
  const svg = (k) => `<svg class="t9-svg t9-${k}" viewBox="0 0 72 72" width="52" height="52" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;

  // 一行：格子各自带 data-in，按 --d 从左往右错开滑进来；行本身用 data-at 挂 lit（已出来：画分隔线）和 now（当前行：字变墨黑）
  const cell = (i, d, cls, html) => `<span class="${cls}" data-in="${i}" style="--d:${d}">${html}</span>`;
  const rows = ROWS.map((r, i) => `
<div class="t9-r" data-at="${i}:lit ${i}-${i}:now" style="top:${HH + i * RHT}px">
  ${cell(i, 0, 't9-ic', `<i class="t9-tile">${svg(r.ic)}</i>`)}${cell(i, 1, 't9-a', r.a)}${cell(i, 2, 't9-b', r.b)}${cell(i, 3, 't9-c', r.c)}
  ${r.dot ? `<i class="t9-dot fx-pop" data-in="${i}"></i>` : ''}
</div>`).join('');

  Deck.page({
    id: 'p09', mod: 2, short: '分类', title: '分类', states: 5, lift: -4, theme: 'ink',
    steps: ['移动端', '桌面', 'Web', '嵌入式', '服务端'],
    html: `
<p class="t9-def" data-in="3" data-out="4"><b>嵌入式</b>藏在设备里、专门干一件事的小电脑</p>
<div class="t9">
  <div class="t9-h fx-fade" data-in="0"><span></span><span>形态</span><span>运行在哪</span><span>例子</span></div>
  <i class="t9-hr" data-in="0"></i>
  <i class="t9-hl" data-in="0"></i>
  ${rows}
</div>`,
    css: `
/* 整张表：直接排在黑底上。行少的时候往下挪，每多一行往上挪半行，始终居中略偏上 */
#p09 .t9 { position: absolute; left: ${CL}px; top: ${TOP}px; width: ${CW}px; height: ${HH + 5 * RHT}px; translate: 0 ${2 * RHT}px; transition: translate 640ms var(--ez-io); }
${[1, 2, 3, 4].map((s) => `#p09.s${s} .t9 { translate: 0 ${(4 - s) * RHT / 2 - (s === 3 ? 40 : 0)}px; }`).join('\n')}
/* S3 的定义行：表下面，居中 */
#p09 .t9-def { position: absolute; left: 0; right: 0; top: 700px; margin: 0; display: flex; align-items: center; justify-content: center; gap: 18px; font-size: 32px; line-height: 48px; font-weight: 600; color: var(--fg); }
#p09 .t9-def b { padding: 4px 14px; border-radius: 9px; background: var(--yel); color: var(--blk); font-size: 26px; line-height: 1.3; font-weight: 700; }
#p09 .t9-def.on { transition-delay: 900ms; }
#p09 .t9-h, #p09 .t9-r { position: absolute; left: 0; right: 0; display: grid; grid-template-columns: ${COLS}; align-items: center; }
#p09 .t9-h { top: 0; height: ${HH}px; color: var(--fg-2); font-size: 26px; font-weight: 600; letter-spacing: .04em; }
#p09 .t9-h > span, #p09 .t9-r > span:not(.t9-ic) { padding-left: 20px; }
/* 表头下面一道细线，从左往右画出来 */
#p09 .t9-hr { position: absolute; left: 0; right: 0; top: ${HH - 2}px; height: 2px; background: var(--line-2); transform-origin: 0 50%; transition: scale 620ms var(--ez-out) 80ms; }
#p09 .t9-hr:not(.on) { opacity: 1; translate: none !important; scale: 0 1; }
/* 当前行的黄底：一条圆角黄带，跟着状态往下滑到最新的那一行；进页时从左往右刷出来 */
#p09 .t9-hl { position: absolute; z-index: 0; left: 0; right: 0; top: ${HH + HL}px; height: ${RHT - 2 * HL}px; border-radius: 14px; background: var(--yel); transform-origin: 0 50%;
  transition-property: translate, scale, opacity; transition-duration: 520ms, 520ms, 1ms; transition-timing-function: var(--ez-io), var(--ez-out), linear; transition-delay: 0s, 260ms, 0s; }
#p09 .t9-hl:not(.on) { opacity: 1; translate: none !important; scale: 0 1; }
${[1, 2, 3, 4].map((s) => `#p09.s${s} .t9-hl { translate: 0 ${s * RHT}px; }`).join('\n')}
#p09 .t9-r { z-index: 1; height: ${RHT}px; font-size: 30px; line-height: 1.32; white-space: nowrap; }
/* 分隔线只给已经出来的行画：行到位时从左往右画出 */
#p09 .t9-r::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: var(--line); transform-origin: 0 50%; scale: 0 1; transition: scale 620ms var(--ez-out) 120ms; }
#p09 .t9-r.lit::after { scale: 1 1; }
#p09 .t9-r > span[data-in] { transition-property: opacity, translate, color; transition-duration: 420ms, 420ms, 220ms; transition-timing-function: var(--ez-out), var(--ez-out), linear;
  transition-delay: calc(60ms + var(--d) * 70ms), calc(60ms + var(--d) * 70ms), 0s; }
#p09 .t9-r > span[data-in]:not(.on) { translate: -18px 0 !important; }
#p09 .t9-a { color: var(--fg); font-weight: 600; -webkit-text-stroke: .012em currentColor; }
#p09 .t9-b { color: var(--fg); }
#p09 .t9-c { color: var(--fg-2); }
/* 当前行：字用墨黑 */
#p09 .t9-r.now > .t9-a, #p09 .t9-r.now > .t9-b, #p09 .t9-r.now > .t9-c { color: var(--blk); }
/* 图标放在深色小方块里：黄底上也看得清 */
#p09 .t9-ic { display: flex; justify-content: center; }
#p09 .t9-tile { width: 64px; height: 64px; border-radius: 16px; background: var(--panel); border: 1px solid var(--line-2); display: flex; align-items: center; justify-content: center; color: var(--fg);
  box-shadow: inset 0 1px 0 rgba(244, 242, 236, .07); }
#p09 .t9-svg { overflow: visible; }
#p09 .t9-svg .y { fill: var(--yel); stroke: none; }
#p09 .t9-svg .wbg { fill: var(--panel); }
#p09 .t9-svg .apps rect, #p09 .t9-svg .dk { fill: var(--blk); stroke: none; }
#p09 .t9-svg .pd { fill: currentColor; stroke: none; }
#p09 .t9-svg .yd, #p09 .t9-svg .led { fill: var(--yel); stroke: none; }
#p09 .t9-svg .drum path { stroke: var(--blk); }
#p09 .t9-svg .ln { stroke-dasharray: 1 1; }
#p09 .t9-svg .lid, #p09 .t9-svg .win, #p09 .t9-svg .drum { transform-box: view-box; }
#p09 .t9-svg .apps rect, #p09 .t9-svg .led { transform-box: fill-box; transform-origin: center; }
#p09 .t9-svg .lid { transform-origin: 36px 53px; }
#p09 .t9-svg .win { transform-origin: 36px 36px; }
#p09 .t9-svg .drum { transform-origin: 36px 42px; }
/* 当前行的图标一直轻轻动：手机的小方块挨个跳一下 / 笔记本屏幕一明一暗 / 网页内容一行行重画 / 滚筒慢慢转 / 机柜的灯此起彼伏 */
#p09.cur .t9-r.now .t9-phone .apps rect { animation: t9app 2.6s ease-in-out calc(1500ms + var(--k) * 110ms) infinite; }
@keyframes t9app { 0%, 36%, 100% { scale: 1; } 18% { scale: .5; } }
#p09.cur .t9-r.now .t9-laptop .glow { animation: t9glow 2.6s ease-in-out 1500ms infinite; }
@keyframes t9glow { 0%, 100% { opacity: 1; } 50% { opacity: .4; } }
#p09.cur .t9-r.now .t9-web .ln { animation: t9ln 3.2s cubic-bezier(.45, .05, .4, 1) calc(1500ms + var(--k) * 150ms) infinite; }
@keyframes t9ln { 0% { stroke-dashoffset: 0; } 28% { stroke-dashoffset: -1; } 28.01% { stroke-dashoffset: 1; } 58%, 100% { stroke-dashoffset: 0; } }
#p09.cur .t9-r.now .t9-washer .drum { animation: t9spin 3.6s linear 1800ms infinite; }
@keyframes t9spin { to { rotate: 360deg; } }
#p09.cur .t9-r.now .t9-rack .led { animation: t9led 2.4s linear calc(1400ms + var(--k) * 400ms) infinite; }
@keyframes t9led { 0%, 30%, 100% { opacity: 1; } 12% { opacity: .15; } }
/* 第四行：图标左边一个黄色小点，到位后一直轻轻闪；在黄底上靠墨黑的圈看出来 */
#p09 .t9-dot { position: absolute; left: 8px; top: 50%; width: 16px; height: 16px; margin-top: -8px; border-radius: 50%; background: var(--yel); border: 2px solid var(--blk); transition-delay: 420ms; }
#p09 .t9-dot::after { content: ''; position: absolute; inset: -8px; border-radius: 50%; border: 2px solid var(--blk); opacity: 0; }
#p09.cur.s3 .t9-dot.on { animation: t9blink 1.8s ease-in-out 900ms infinite; }
#p09.cur.s3 .t9-dot.on::after { animation: t9ring 1.8s ease-out 900ms infinite; }
@keyframes t9blink { 0%, 100% { scale: 1; } 50% { scale: .78; } }
@keyframes t9ring { 0% { opacity: .5; scale: .5; } 70%, 100% { opacity: 0; scale: 1.25; } }
`,
    mount(root, api) {
      const q = (s) => root.querySelector(s);
      const EZ = 'cubic-bezier(.2,.8,.2,1)', D = 300;   // 格子滑到位以后再动
      // 每个图标动一次：起点姿态 → 终点（终点就是 CSS 里的静止样子）
      const PLAY = [
        () => {   // 手机屏幕点亮，小方块一个个冒出来
          q('.t9-phone .lit').animate([{ opacity: 0 }, { opacity: 1, offset: .35 }, { opacity: .45, offset: .55 }, { opacity: 1 }], { duration: 760, delay: D, easing: 'ease-out', fill: 'backwards' });
          q('.t9-phone').querySelectorAll('.apps rect').forEach((d, k) => d.animate([{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, transform: 'none' }], { duration: 240, delay: D + 300 + k * 50, easing: EZ, fill: 'backwards' }));
        },
        () => {   // 笔记本开盖
          q('.t9-laptop .lid').animate([{ transform: 'scaleY(.06)' }, { transform: 'scaleY(1.04)', offset: .75 }, { transform: 'scaleY(1)' }], { duration: 640, delay: D, easing: EZ, fill: 'backwards' });
          q('.t9-laptop .glow').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 360, delay: D + 520, easing: 'ease-out', fill: 'backwards' });
        },
        () => {   // 浏览器窗口展开
          q('.t9-web .win').animate([{ transform: 'scale(.35)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 520, delay: D, easing: EZ, fill: 'backwards' });
          q('.t9-web').querySelectorAll('.ln').forEach((l, k) => l.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 360, delay: D + 420 + k * 90, easing: EZ, fill: 'backwards' }));
        },
        () => {   // 洗衣机滚筒转两圈
          q('.t9-washer .drum').animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(720deg)' }], { duration: 1500, delay: D, easing: 'cubic-bezier(.3,.1,.2,1)' });
        },
        () => {   // 机柜的灯依次闪，最后常亮
          q('.t9-rack').querySelectorAll('.led').forEach((l, k) => l.animate([{ opacity: .1 }, { opacity: 1, offset: .2 }, { opacity: .1, offset: .4 }, { opacity: 1, offset: .6 }, { opacity: .1, offset: .8 }, { opacity: 1 }], { duration: 900, delay: D + k * 70, easing: 'linear', fill: 'backwards' }));
        },
      ];
      return {
        on(s, o) {
          if (o.instant || o.dir < 0 || api.reduced) return;
          if (s === 0 || s === o.prev + 1) PLAY[s]();
        },
      };
    },
  });
})();
