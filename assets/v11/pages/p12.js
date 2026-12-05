/* P12 四步法：键盘试音盒 1.0（v12 黑底 ink，11 个状态，按内容稿 10.6；v14 在 S0 后面插了 S1 拆三层，原来的 S1–S12 都往后挪一位）
   S0 试音盒铺满左边（深色窗框，背后一圈很淡的黄光在呼吸），能弹；右边一句，「键盘试音盒」下面刷一道黄线
   S1 拆三层（v15，用户：「分层我想要这样（P11 那种斜着散开的层），然后视觉层再继续分」）：试音盒淡出，换成 stack.js 的五块层，样子同 P11 S2：
      从上到下 按钮（Piano 标题、静音、设置、「按琴键上的字符弹奏」、空格 · 延音踏板，都是 piano.html 里的）｜琴键（piano.html 截出来的那排键，带字符）｜
      琴身（piano.html 自带的琴身图，键的位置留一个虚线空槽）——三块括成「前端层」；交互层：点鼠标、按键盘、空格延音（piano.html 里真有的三种弹法）；
      数据层，小名字「音色」：一个钢琴音的波形（先冲上去再慢慢衰减）+ 一排键位 Z→C … M→B（piano.html 的键位表）。
      交互层 + 数据层再括一道黄线「先做：声音要对」，前端层后面「再做：好看」。图片：img/p12/piano_keys.jpg、piano_cabinet.jpg（都取自 piano.html）
   S2–S4 四步串成一条线，一次打开一步：01 想清楚 → 02 做出来 → 03 改到满意（「HTML / Mac App」能点）
      （v15，用户：「想清楚这，说清楚数据和交互层面的东西，比如说音色和弹奏方式，然后改到满意这，增加视觉，也就是前端诉求」）
      01 的面板下面多一行：数据层 · 音色：像真钢琴｜交互层 · 弹奏方式：点鼠标、按键盘；03 的面板下面多一行：前端层 · 样子：黑白键分开，再挑风格
      轨道是纸白线，走过的一段换成黄线，黄线上一道光一直往前流；当前一步的节点是黄的，外面一圈黄光往外扩；走完的节点纸白底墨黑字
      打开的那一步：深色面板（细线框）从节点下面长出来，节拍逐个出；下面一个黄色「避坑」章 + 一句话，直接排在黑底上
   S5 弹窗（深色面板）：Codex 最后交给你什么（HTML 网页 / Mac App，两个窗口都画成深色）
   S6 打开 04 存好、上线（「存档」「放上 GitHub」「用 Vercel 或腾讯云发布」三块能点，黄框）
   S7–S9 专题弹窗（右上角 存档 → 上云 → 上线）：S7 Git 是什么｜S8 GitHub 是什么｜
      S9 上线和部署（GitHub + Vercel；Vercel 下面一句「或腾讯云」，不另编步骤）
   v16（用户：「大冰老师的 github 也去掉，我们团队的 github 也去掉」）：去掉了原 S9–S11（大冰主页、仓库、团队 GitHub），原 S12、S13 → S9、S10
   S10 回到四步线（整条线上移），04 后面出「一个网址」，黄线伸出页面；网址往下落出试音盒 1.0 的浏览器窗（这一屏的主卡），
      左边一句：在 1.0 上加功能，下一页就是 2.0
   线上两步之间放「交出去的东西」：想法 → 能跑的试音盒 → 改好的试音盒 → 一个网址；点两个试音盒能放大弹。
   Esc：放大的试音盒先关；S5 回 S4；S7–S9 回 S10。
   复杂的进场动画挂在 #p12.go[data-s="N"] 下，只在往前走进这个状态时播；倒回、直接打开都是终点画面。循环的光只在本页是当前页时跑。
   v18（用户：「四步法的逻辑…串联的不明确，比如说出你要什么：数据层要音色，交互层要弹奏方式」）：层的那几行不再单独排一行，
      而是从对应的那一拍下面挂出来（一根竖线 + 拐角）：01 挂在「说出你要什么」下面（数据层 · 音色、交互层 · 弹奏方式），右边黄括线 +「先做：声音要对」；
      03 挂在「说感受」下面（前端层 · 样子），右边括线 +「再做：好看」——和 S1 拆三层里的「先做 / 再做」对上
   v17：试音盒窗口标题栏右边加「新标签页打开」，点了在新标签页打开线上版钢琴（PIANO_URL，用户给的）；放大的试音盒上也有
 */
(() => {
  const SHOT = 'assets/v11/img/shots/piano_v1.jpg', ICON = 'assets/v11/img/p12/app_icon.png';
  const PIANO_URL = 'https://vibecoding-piano.xiawa220.chatgpt.site/';   // 线上版钢琴（用户给的）

  /* ---------- 线描图标（24 格，描边 2，圆头圆角） ---------- */
  const SW = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  const G = {
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    expand: '<path d="M14 4h6v6"/><path d="M20 4l-6.5 6.5"/><path d="M10 20H4v-6"/><path d="M4 20l6.5-6.5"/>',
    code: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 8.5h18"/><path d="M10 12l-2.5 2.5L10 17"/><path d="M14 12l2.5 2.5L14 17"/>',
    bulb: '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.8.6 1.1 1.4 1.1 2.2h5c0-.8.3-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>',
    play: '<path d="M8 5.5v13l11-6.5z"/>',
    okc: '<circle cx="12" cy="12" r="9"/><path d="M8 12.4l2.8 2.8L16.4 9.6"/>',
    link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3.2-3.2a4.5 4.5 0 0 0-6.4-6.4L12 5.6"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3.2 3.2a4.5 4.5 0 0 0 6.4 6.4L12 18.4"/>',
    chat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',
    ask: '<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M10 8.8a2 2 0 1 1 2.7 1.9c-.5.2-.7.5-.7 1"/><path d="M12 13.6h.01"/>',
    cards: '<rect x="2.5" y="7" width="8" height="12" rx="1.6"/><rect x="13.5" y="5" width="8" height="12" rx="1.6"/>',
    eye: '<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    loop: '<path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v4.6h-4.6"/>',
    save: '<circle cx="12" cy="12" r="3.6"/><path d="M2.5 12h6M15.5 12h6"/>',
    cloud: '<path d="M7 18.5a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.6 1.6 3.8 3.8 0 0 1-.5 7.4"/><path d="M12 12.5v8M9 15.5l3-3 3 3"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z"/>',
    repo: '<path d="M5 19.5V5a2 2 0 0 1 2-2h12v15H7a2 2 0 0 0-2 2z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/><path d="M9 3v7l2-1.5 2 1.5V3"/>',
    star: '<path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6-4.5-4.2 6.1-.8z"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
    person: '<circle cx="12" cy="8.5" r="3.6"/><path d="M5 19.5c1.2-3.6 3.8-5.2 7-5.2s5.8 1.6 7 5.2"/>',
    mouse: '<rect x="6.5" y="3" width="11" height="18" rx="5.5"/><path d="M12 7v3.5"/>',
    kbd: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h.01M9 10h.01M12 10h.01M15 10h.01M18 10h.01M7.5 14h9"/>',
    undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    doc: '<path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v5h5"/>',
    arr: '<path d="M4 12h15"/><path d="M14 7l5 5-5 5"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  };
  const g = (k, s = 24, cls = '') => `<svg class="ic ${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" ${SW} aria-hidden="true">${G[k]}</svg>`;
  const TICK = '<svg class="ok-ic" viewBox="0 0 64 64" width="56" height="56" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="#F5C400"/><path d="M19 33l9 9 17-19" fill="none" stroke="#0B0B0D" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  // 文档（.html）、文件夹（黄块墨黑笔画，三个存档点）、笔记本（纸白线描）、云（纸白线描）
  const DOC = `<svg class="doc" viewBox="0 0 48 56" width="30" height="35" ${SW} aria-hidden="true"><path d="M8 3h22l12 12v36a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M30 3v12h12"/><path d="M19 28l-6 6 6 6"/><path d="M29 28l6 6-6 6"/></svg>`;
  const FOLDER = `<svg class="fd" viewBox="0 0 80 64" width="80" height="64" aria-hidden="true"><path d="M4 13a6 6 0 0 1 6-6h17l7 8h36a6 6 0 0 1 6 6v31a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6z" fill="#F5C400" stroke="#0B0B0D" stroke-width="3" stroke-linejoin="round"/><path d="M20 38h40" stroke="#0B0B0D" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="38" r="5" fill="#F4F2EC" stroke="#0B0B0D" stroke-width="3"/><circle cx="40" cy="38" r="5" fill="#F4F2EC" stroke="#0B0B0D" stroke-width="3"/><circle cx="60" cy="38" r="5.5" fill="#0B0B0D"/></svg>`;
  const LAPTOP = `<svg class="lap" viewBox="0 0 300 190" width="300" height="190" aria-hidden="true"><rect class="lp-sc" x="40" y="4" width="220" height="148" rx="10"/><path class="lp-bs" d="M10 160h280l-14 24H24z"/><path class="lp-nt" d="M126 160v3a3 3 0 0 0 3 3h42a3 3 0 0 0 3-3v-3"/></svg>`;
  const CLOUD = (w) => `<svg class="cld" viewBox="40 6 330 192" width="${w}" height="${Math.round(w * 192 / 330)}" aria-hidden="true"><path class="cl-p" d="M90 186H290A56 56 0 0 0 300 75A80 80 0 0 0 150 62A64 64 0 0 0 90 186z"/></svg>`;

  /* ---------- S6 小试音盒（深色窗口、线描琴键）：v1 只有白键，v2 加黑键（黄块落下来），v3 加录音键 ---------- */
  const MINI = (() => {
    const x0 = 20, kw = 52, top = 66, h = 200;
    let wk = '', bk = '';
    for (let i = 0; i < 10; i++) { const x = x0 + i * kw; wk += `<path style="--i:${i}" d="M${x} ${top}h${kw}v${h - 8}a8 8 0 0 1-8 8h-${kw - 16}a8 8 0 0 1-8-8z"/>`; }
    [0, 1, 3, 4, 5, 7, 8].forEach((i, k) => { const cx = x0 + (i + 1) * kw; bk += `<rect style="--i:${k}" x="${cx - 15}" y="${top}" width="30" height="118" rx="4"/>`; });
    return `<svg class="mp-s" viewBox="0 0 560 284" width="576" height="292" aria-hidden="true">
<path class="mp-rail" d="M14 ${top - 2}H546"/><g class="mp-wk">${wk}</g><g class="mp-bk">${bk}</g>
<g class="mp-rec"><circle class="mp-rg" cx="512" cy="32" r="17"/><circle class="mp-dot" cx="512" cy="32" r="8.5"/></g></svg>`;
  })();

  /* ---------- S1 拆三层：stack.js 五块层（层内坐标 1024×683，= piano.html 的 1280×853 × .8） ---------- */
  const PZ = 'assets/v11/img/p12/';
  const PZ_SW = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
  const PZ_UI = `<div class="pz-ui"><span class="pz-t">Piano</span>
<span class="pz-ic" style="right:126px"><svg viewBox="0 0 26 26" ${PZ_SW} stroke-width="1.45"><path d="M3 9.8h4.4L13.8 5v16l-6.4-4.8H3z"/><path d="M17.2 8.9a5.8 5.8 0 010 8.2M20.7 5.5a10.1 10.1 0 010 15"/></svg></span>
<span class="pz-ic" style="right:38px"><svg viewBox="0 0 24 24" ${PZ_SW} stroke-width="1.45"><path d="m9.8 3 .6-1h3.2l.6 1 .4 1.6 1.9.9 1.6-.7 1.1-.1 2 2.5-.3 1.1-1 1.3.5 2.1 1.4.9.7.9-.7 3.1-1 .5-1.6.1-1.4 1.7.2 1.7-.3 1.1-2.9 1.3-1-.5-1.2-1.2h-2.1l-1.2 1.2-1 .5-2.9-1.3-.3-1.1.2-1.7-1.4-1.7-1.6-.1-1-.5-.7-3.1.7-.9 1.4-.9.5-2.1-1-1.3-.3-1.1 2-2.5 1.1.1 1.6.7 1.9-.9z" transform="translate(.8 .1) scale(.93)"/><circle cx="12" cy="12" r="3.4"/></svg></span>
<span class="pz-hint"><svg viewBox="0 0 24 20" ${PZ_SW} stroke-width="1.3"><rect x="1.8" y="3.2" width="20.4" height="13.6" rx="2.5"/><path d="M5 7h1m3 0h1m3 0h1m3 0h1M5 10h1m3 0h1m3 0h1m3 0h1M8 13h8"/></svg>按琴键上的字符弹奏</span>
<span class="pz-pd"><i></i>空格 · 延音</span></div>`;
  // 数据层：一个钢琴音的波形（琴槌一敲冲上去，几根弦的泛音一起慢慢衰减），下面一排键位
  const pzWave = (() => {
    const N = 420, X0 = 90, X1 = 934, Y = 376, A = 74;
    let d = '';
    for (let i = 0; i <= N; i++) {
      const t = i / N, env = (1 - Math.exp(-t * 70)) * Math.exp(-t * 3.4);
      const v = (Math.sin(2 * Math.PI * 9 * t) + .4 * Math.sin(2 * Math.PI * 18 * t + .6) + .18 * Math.sin(2 * Math.PI * 27 * t + 1.3)) / 1.5;
      d += `${i ? 'L' : 'M'}${(X0 + (X1 - X0) * t).toFixed(1)} ${(Y - A * env * v).toFixed(1)}`;
    }
    return d;
  })();
  const PZ_MAP = [['Z', 'C'], ['X', 'D'], ['C', 'E'], ['V', 'F'], ['B', 'G'], ['N', 'A'], ['M', 'B']];
  const PZ_DA = `<svg class="stk-g" viewBox="0 0 1024 683" width="1024" height="683" aria-hidden="true">
<path class="sk-ln2" d="M90 376H934" opacity=".35"/><path class="sk-y" d="${pzWave}" style="stroke-width:6"/>
${PZ_MAP.map(([k, n], i) => `<rect class="sk-ln2 sk-fill" x="${84 + i * 124}" y="482" width="112" height="160" rx="18"/><text class="sk-k sk-s" x="${140 + i * 124}" y="540">${k}</text><text class="sk-k" x="${140 + i * 124}" y="618" style="fill:var(--yel);font-size:68px">${n}</text>`).join('')}
</svg>`;
  const PZ_IX = `<svg class="stk-g" viewBox="0 0 1024 683" width="1024" height="683" aria-hidden="true">
<g><circle class="sk-rp" cx="176" cy="396" r="40"/><circle class="sk-rp sk-r2" cx="176" cy="396" r="40"/><path class="sk-ln" d="M176 396v92l24-22 17 38 17-7-17-37h33z" style="fill:var(--panel);stroke-width:4"/><text x="196" y="622">点鼠标</text></g>
<g><rect class="sk-ln2 sk-fill" x="368" y="392" width="92" height="92" rx="16" opacity=".5"/><rect class="sk-ln2 sk-fill" x="564" y="392" width="92" height="92" rx="16" opacity=".5"/>
<g class="sk-prs"><rect class="sk-ln sk-fill" x="458" y="370" width="108" height="108" rx="18"/><text class="sk-k" x="512" y="444">Z</text></g><text x="512" y="622">按键盘</text></g>
<g><rect class="sk-ln sk-fill" x="716" y="386" width="228" height="80" rx="16"/><path class="sk-rg" d="M736 512H924" style="stroke-width:12"/><path class="sk-hb" pathLength="1" d="M736 512H924"/><text x="830" y="622">空格延音</text></g>
</svg>`;
  const H_STK = window.STK ? STK.html({
    at: 1, W: 1024, H: 683, s: .46, cx: 540, cy: [292, 404, 494, 606, 726],
    planes: [
      { sub: '按钮', html: PZ_UI },
      { sub: '琴键', html: `<img class="pz-k" src="${PZ}piano_keys.jpg" width="968" height="248" alt="琴键" draggable="false">` },
      { sub: '琴身', html: `<img class="pz-c" src="${PZ}piano_cabinet.jpg" width="1024" height="683" alt="琴身" draggable="false"><i class="pz-slot"></i>` },
      { sub: '弹奏方式', cls: 'sk-dots', html: PZ_IX },   // v18：交互层也有小名字；和 S2「想清楚」里的「交互层 · 弹奏方式」同一个词
      { sub: '音色', cls: 'sk-solid', html: PZ_DA },
    ],
    fe: [0, 1, 2], ix: 3, da: 4, first: '先做：声音要对', then: '再做：好看',
  }) : '';

  /* ---------- S0：试音盒铺满，能弹；S1 起收起来，点线上的两个试音盒可以再放大 ---------- */
  const H_PV = `<i class="pv-gl" aria-hidden="true"></i><div class="pv" data-ix><div class="pv-bar"><i></i><i></i><i></i><a class="pv-ext" href="${PIANO_URL}" target="_blank" rel="noopener" title="在新标签页里弹">${g('ext', 18)}<span>新标签页打开</span></a></div><iframe class="pv-if" data-src="assets/cases/piano.html" title="键盘试音盒 1.0" allow="autoplay"></iframe></div>
<div class="cap0" data-out="1"><p class="c0-k"><span>键盘试音盒<i class="ul"></i></span></p><p class="c0-l">一个钢琴桌面工具</p><p class="c0-l">点鼠标、按键盘都能弹</p><div class="c0-ic"><span>${g('mouse', 28)}</span><span>${g('kbd', 30)}</span></div></div>
${H_STK}
<div class="zm-bd" data-ix title="点一下关闭"></div><button class="zm-x" title="关闭（Esc）">${g('x', 24)}</button>`;

  /* ---------- S1–S5、S12：四步一条线（线在 y 400，S12 整条上移 110） ---------- */
  const Y = 400, X0 = 160, XL = 1640;
  const NX = [160, 520, 880, 1240], TX = [340, 700, 1060, 1420];
  const ACT = ['2-2', '3-3', '4-5', '6-9'], DONE = [3, 4, 6, 10], TO = [2, 3, 4, 6];
  // 发布那一格：用 Vercel 或腾讯云发布（两个小胶囊，两种都行）
  const PUB = '<span>用</span><i class="alt">Vercel</i><span class="or">或</span><i class="alt">腾讯云</i><span>发布</span>';
  const STEPS = [
    { n: '01', t: '想清楚', bt: [['chat', '说出你要什么'], ['ask', '让 AI 反问你']], l: 72, ly: [['da', '音色', '像真钢琴'], ['ix', '弹奏方式', '点鼠标、按键盘']], lyAt: 0, tag: ['ty', '先做：声音要对'], bkY: 738, bk: '<b>一次别要太多：</b>第一个项目不超过 3 个功能' },
    { n: '02', t: '做出来', bt: [['cards', '让 AI 给两三个方案'], ['play', '挑一个马上跑']], l: 150, bk: '<b>AI 会写错，正常：</b>改两三轮是常态' },
    { n: '03', t: '改到满意', bt: [['eye', '看效果'], ['chat', '说感受'], ['loop', '再看']], l: 360, op: 5, ly: [['fe', '样子', '黑白键分开，再挑风格']], lyAt: 1, tag: ['to', '再做：好看'], bkY: 704, bk: '<b>别死磕一个问题：</b>同一处改 5 次还不对，<br>就把上下文复制到新对话里，重新说' },
    { n: '04', t: '存好、上线', bt: [['save', '存档', 7], ['cloud', '放上 GitHub', 8], ['globe', PUB, 9]], l: 400, bk: '<b>存档、上云、上线，</b>三个词要分清' },
  ];
  const TOK = [{ t: '想法', ic: 'bulb', at: 3 }, { t: '能跑的试音盒', ic: 'play', at: 4, pv: 1 }, { t: '改好的试音盒', ic: 'okc', at: 6, pv: 1 }, { t: '一个网址', ic: 'link', at: 10 }];
  const ARW = (j) => `<i class="ba" style="--j:${j - .5}" aria-hidden="true"><svg width="34" height="18" viewBox="0 0 34 18"><path d="M2 9h28M23 2.5L30 9l-7 6.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></i>`;
  const lab = (t) => (t[0] === '<' ? t : `<span>${t}</span>`);
  const beat = ([ic, t, go], j) => go
    ? `<button class="bt lk" data-go="${go}" style="--j:${j}" title="点开讲">${g(ic, 30)}${lab(t)}</button>`
    : `<span class="bt" style="--j:${j}">${g(ic, 30)}${lab(t)}</span>`;
  // 01、03 面板里层的那几行：从第 lyAt 拍下面挂出来（--ind = 那一拍离面板左边多远，mount 里按真实排版再量一次），右边括线 + 先做 / 再做
  const lyTree = (s) => {
    const j0 = s.bt.length + (s.op ? 1.5 : 0);
    return `<div class="cd-ly" data-lyat="${s.lyAt}" style="--ind:${s.lyAt ? 216 : 0}px"><div class="ly-rs"><i class="ly-tr" style="--j:${j0}"></i>` +
      s.ly.map(([lk, t, d], j) => `<span class="ly" style="--j:${j0 + .4 + j * .6}">${window.STK ? STK.icon(lk, 28) : ''}<em>${STK.NAME[lk]} ·</em>${t}：${d}</span>`).join('') +
      `</div><i class="ly-bk" style="--j:${j0 + .4 + s.ly.length * .6}"></i><span class="ly-tg ${s.tag[0]}" style="--j:${j0 + .6 + s.ly.length * .6}">${s.tag[1]}</span></div>`;
  };
  const H_CHAIN = `<div class="chn">
<svg class="ch-sv" width="1600" height="900" viewBox="0 0 1600 900" aria-hidden="true"><path class="ch-base fx-fade" data-in="2" d="M${X0} ${Y}H${NX[3]}"/><path class="ch-pr" pathLength="1" d="M${X0} ${Y}H${XL}"/><path class="ch-hd fx-fade" data-in="10" d="M1541 ${Y - 14}l15 14-15 14"/></svg>
<i class="flow" aria-hidden="true"></i>
${STEPS.map((s, k) => `<p class="nt fx-fade" data-in="2" data-at="${ACT[k]}:act" style="left:${NX[k]}px;--i:${k + 1}"><span>${s.t}<i class="ul"></i></span></p>
<button class="nd fx-pop" data-in="2" data-at="${ACT[k]}:act ${DONE[k]}:dn" data-to="${TO[k]}" style="left:${NX[k]}px;--i:${k + 1}" title="打开这一步"><span class="nd-in"><i class="d0"></i><i class="d1"></i><i class="d2"></i><b>${s.n}</b></span></button>`).join('\n')}
${TOK.map((t, k) => `<${t.pv ? 'button' : 'span'} class="tk${t.pv ? ' tk-pv' : ''}" data-in="${t.at}" style="left:${TX[k]}px;--dx:${TX[k] - NX[k]}px"${t.pv ? ' title="放大，弹一弹"' : ''}>${g(t.ic, 25)}<span>${t.t}</span></${t.pv ? 'button' : 'span'}>`).join('\n')}
${STEPS.map((s, k) => `<div class="cd" data-at="${ACT[k]}:open" style="left:${s.l}px;--nx:${NX[k] - s.l}px"><i class="cd-ln"></i><div class="cd-r"><div class="bts">${s.bt.map((b, j) => (j ? ARW(j) : '') + beat(b, j)).join('')}</div>${s.op ? `<i class="cd-sep" style="--j:3"></i><button class="opn" data-go="${s.op}" style="--j:3.5" title="点开看">${g('code', 26)}<span>HTML / Mac App</span>${g('expand', 20, 'ex')}</button>` : ''}</div>${s.ly ? lyTree(s) : ''}</div>
<p class="bk" data-at="${ACT[k]}:open" style="left:${s.l + 26}px${s.bkY ? `;top:${s.bkY}px` : ''}"><em>避坑</em><span>${s.bk}</span></p>`).join('\n')}
</div>
<p class="end-t" data-in="10">在 1.0 上加功能，<br>下一页就是 <span class="v2">2.0</span></p>
<i class="fin-st" data-in="10" aria-hidden="true"></i>
<div class="fin" data-in="10"><div class="fin-u"><i></i><span>${g('lock', 16)}<b></b><b></b></span><em></em></div><img src="${SHOT}" alt="试音盒 1.0"></div>`;

  /* ---------- S4 弹窗：Codex 最后交给你什么（坐标都按整张画布算） ---------- */
  const H_SH1 = `<section class="sh sh1" data-at="5-5:open">
<div class="sh-hd"><button class="sh-x" data-go="4" title="关闭（Esc）">${g('x', 24)}</button></div>
<div class="cvs s4">
<h2 class="st">Codex 最后交给你什么</h2>
<svg class="cv" width="1600" height="900" viewBox="0 0 1600 900" aria-hidden="true"><path class="ar a1" pathLength="1" d="M448 546C494 546 494 397 530 397"/><path class="ar a2" pathLength="1" d="M448 618C494 618 494 713 530 713"/><path class="ah h1" d="M521 388l10 9-10 9"/><path class="ah h2" d="M521 704l10 9-10 9"/><circle class="dt d1" cx="448" cy="546" r="4.5"/><circle class="dt d2" cx="448" cy="618" r="4.5"/></svg>
<div class="cdx"><div class="cdx-h"><img src="assets/v11/img/icons/codex.png" alt=""><span>Codex</span></div>
<div class="cdx-f f1">${DOC}<span>试音盒.html</span></div><div class="cdx-f f2"><img src="${ICON}" alt=""><span>试音盒.app</span></div></div>
<div class="wb"><div class="wb-u"><i></i><span>${g('doc', 18)}</span></div><img src="${SHOT}" alt="试音盒网页版" data-zoom="${SHOT}"></div>
<div class="wm"><i class="wm-bar"></i><div class="wm-win"><div class="wm-wb"><i></i><i></i><i></i></div><img src="${SHOT}" alt="试音盒 Mac App"></div><div class="dock"><i></i><i></i><i></i><i></i><img class="dk-app" src="${ICON}" alt="试音盒.app"></div></div>
<div class="cp cp1"><p class="cp-k"><span class="u">HTML 网页<i class="ul"></i></span></p><p class="cp-l">用浏览器打开，放到网上，<br>别人点链接就能用</p></div>
<div class="cp cp2"><p class="cp-k"><span class="u">Mac App<i class="ul"></i></span></p><p class="cp-l">像普通软件一样装在电脑上，<br>双击图标打开</p><span class="todo">待换：Mac App 窗口截图</span></div>
<span class="fly fl1">${DOC}</span><img class="fly fl2" src="${ICON}" alt="">
</div></section>`;

  /* ---------- S6：Git，随时可以回退的存档 ---------- */
  const H_GIT = `<div class="scr sg" data-at="7-7:show 8:past" data-v="3">
<h2 class="st"><span class="u">Git<i class="ul"></i></span>：随时可以回退的存档</h2>
<svg class="cv" width="1600" height="900" viewBox="0 0 1600 900" aria-hidden="true"><path class="tl" pathLength="1" d="M150 470H790"/><path class="tl-h" d="M780 460l12 10-12 10"/><circle class="dt tl-d" cx="150" cy="470" r="5"/><path class="sv" pathLength="1" d="M450 366V428"/><path class="sv-h" d="M441 420l9 10 9-10"/><path class="rb" pathLength="1" d="M700 560C700 614 450 614 450 566"/><path class="rb-h" d="M441 572l9-10 9 10"/></svg>
<div class="pr pr1"><i>${g('chat', 24)}</i>帮我把现在这版存一档，备注：加了黑键</div>
${[['1', '只有白键', 200], ['2', '加了黑键', 450], ['3', '加了录音键', 700]].map(([v, t, x], k) => `<button class="vn" data-v="${v}" style="left:${x}px;--k:${k}" title="回到 v${v}"><b>v${v}</b></button><p class="vl" style="left:${x}px;--k:${k}">${t}</p>`).join('')}
<div class="pr pr2"><i>${g('undo', 24)}</i>刚才改坏了，帮我回到上一档</div>
<div class="mp"><div class="mp-bar"><i></i><b class="mp-v"><span>v1</span><span>v2</span><span>v3</span></b></div>${MINI}</div>
<p class="kick">每次满意了就<span class="mk">存一档<i class="ul"></i></span>；改坏了，<span class="mk">回到上一档<i class="ul"></i></span></p>
</div>`;

  /* ---------- S7：GitHub，放在网上的代码仓库（整组比纸面版往下 50） ---------- */
  const H_HUB = `<div class="scr sh7" data-at="8-8:show 9:past">
<h2 class="st"><span class="u">GitHub<i class="ul"></i></span>：放在网上的代码仓库</h2>
<svg class="cv" width="1600" height="900" viewBox="0 0 1600 900" aria-hidden="true"><path class="ar a-up" pathLength="1" d="M280 512C280 454 430 450 594 450"/><path class="ah h-up" d="M584 441l10 9-10 9"/><circle class="dt d-up" cx="280" cy="512" r="4.5"/><path class="ar a-dn" pathLength="1" d="M980 450C1170 450 1320 454 1320 506"/><path class="ah h-dn" d="M1311 498l9 10 9-10"/><circle class="dt d-dn" cx="980" cy="450" r="4.5"/></svg>
<div class="cl">${CLOUD(380)}<span class="cl-fd">${FOLDER}</span><b>GitHub</b></div>
<p class="h7 l0">GitHub 是把存档放到网上</p>
<div class="lp lpa">${LAPTOP}<span class="lp-fd">${FOLDER}</span></div><p class="h7 l1">Git 是存档</p>
<div class="lp lpb">${LAPTOP}<span class="lp-fd">${FOLDER}</span></div><p class="h7 l2">换台电脑，也能把它拿回来</p>
<div class="av">${[0, 1, 2].map((k) => `<i style="--k:${k}">${g('person', 32)}</i>`).join('')}</div><p class="h7 l3">别人也能看到、一起改</p>
<span class="fly f7a">${FOLDER}</span><span class="fly f7b">${FOLDER}</span>
</div>`;

  /* ---------- S11：上线和部署：本地文件 → 推到 GitHub → Vercel 自动发布（或腾讯云）→ 得到一个网址 → 朋友的手机点开 ---------- */
  const DX = [196, 494, 792, 1090, 1388];
  const H_DEP = `<div class="scr sdp" data-at="9:show">
<h2 class="st">上线和部署</h2>
<div class="pr pr3"><i>${g('chat', 24)}</i>帮我放上 GitHub，再用 Vercel 发布</div>
<svg class="cv" width="1600" height="900" viewBox="0 0 1600 900" aria-hidden="true">${[[318, 374], [614, 672], [912, 960], [1220, 1264]].map(([a, b], k) => `<path class="ar p${k}" pathLength="1" d="M${a} 600H${b}"/><path class="ah q${k}" d="M${b - 8} 592l9 8-9 8"/><circle class="dt c${k}" cx="${a}" cy="600" r="4.5"/>`).join('')}</svg>
<div class="dp dpa"><div class="lp">${LAPTOP}<span class="lp-fd">${FOLDER}</span></div></div>
<div class="dp dpb"><div class="ghc"><p class="ghc-h">${g('repo', 22)}<b>GitHub</b></p><span class="ghc-fd">${FOLDER}</span></div></div>
<div class="dp dpc"><div class="vc"><p class="vc-h"><b>Vercel</b><span class="vc-ok">${g('check', 20)}</span></p><i class="vc-tr"><i class="vc-fl"></i></i></div></div>
<div class="dp dpd"><div class="url">${g('lock', 22)}<i></i><i></i></div></div>
<div class="dp dpe"><div class="phn"><div class="phn-s"><img src="${SHOT}" alt=""><i class="hb"></i><i class="tap"></i></div></div><span class="okst">${TICK}</span></div>
${['本地文件', '推到 GitHub', 'Vercel 自动发布', '得到一个网址', '朋友的手机点开'].map((t, k) => `<p class="dl dl${k}" style="left:${DX[k]}px;--k:${k}">${t}</p>`).join('')}
<p class="dl-n" style="left:${DX[2]}px">或腾讯云</p>
<span class="fly f11">${FOLDER}</span>
</div>`;

  const H_SH2 = `<section class="sh sh2" data-at="7-9:open">
<div class="sh-hd"><ol class="ph3" aria-hidden="true"><li data-at="7-7:on 8:dn">存档</li><li class="ph-a">${g('arr', 18)}</li><li data-at="8-8:on 9:dn">上云</li><li class="ph-a">${g('arr', 18)}</li><li data-at="9-9:on">上线</li></ol><button class="sh-x" data-go="10" title="关闭（Esc）">${g('x', 24)}</button></div>
${H_GIT}${H_HUB}${H_DEP}
</section>`;

  /* ---------- 样式 1：试音盒、四步线、S12、两张弹窗的外框、S4 ---------- */
  const CSS1 = `
#p12 .ic { display: block; flex: none; }
#p12 .u, #p12 .mk { position: relative; display: inline-block; }
#p12 .ul { position: absolute; left: -.04em; right: -.04em; bottom: -.14em; height: .16em; border-radius: 2px; background: var(--yel); transform-origin: 0 50%; }
@keyframes p12up { from { opacity: 0; translate: 0 26px; } }
@keyframes p12rise { from { opacity: 0; translate: 0 80px; rotate: -2deg; } }
@keyframes p12fade { from { opacity: 0; } }
@keyframes p12pop { from { opacity: 0; scale: .4; } }
@keyframes p12drop { from { opacity: 0; translate: 0 -26px; } }
@keyframes p12draw { from { stroke-dashoffset: 1; } }
@keyframes p12sweep { from { scale: 0 1; } }
@keyframes p12ring { from { opacity: 0; scale: 1.5; } }
@keyframes p12ping { 0% { opacity: .9; scale: 1; } 80%, 100% { opacity: 0; scale: 1.08 1.32; } }
@keyframes p12bump { 0%, 100% { scale: 1; } 45% { scale: 1.07; } }
@keyframes p12breath { 0%, 100% { opacity: .3; } 50% { opacity: .85; } }
@keyframes p12flow { 0% { left: -200px; opacity: 1; } 86% { opacity: 1; } 100% { left: 100%; opacity: 0; } }
@keyframes p12halo { 0% { opacity: .85; scale: .92; } 100% { opacity: 0; scale: 1.42; } }
@keyframes p12load { 0% { opacity: 1; scale: 0 1; } 80% { opacity: 1; scale: 1 1; } 100% { opacity: 0; scale: 1 1; } }

/* S0 试音盒：深色窗框铺满左边，背后一圈淡黄光在呼吸；右边一句；S1 起收走，点线上的试音盒再放大 */
#p12 .pv-gl { position: absolute; left: 72px; top: 172px; width: 960px; height: 676px; border-radius: 18px; box-shadow: 0 0 120px 8px rgba(245, 196, 0, .2); opacity: .5; pointer-events: none; transition: opacity 300ms linear; }
#p12.s2 .pv-gl { opacity: 0; }
#p12.cur[data-s="0"] .pv-gl { animation: p12breath 4.2s ease-in-out 1.2s infinite; }
#p12 .pv { position: absolute; left: 72px; top: 172px; width: 960px; height: 676px; z-index: 2; border-radius: 18px; overflow: hidden; background: var(--panel); box-shadow: 0 0 0 1.5px var(--line-2), 0 30px 80px rgba(0, 0, 0, .5); transform-origin: 0 0; transition: opacity 340ms linear, translate 600ms var(--ez-out), scale 600ms var(--ez-out); }
#p12 .pv-bar { height: 36px; display: flex; align-items: center; gap: 9px; padding: 0 16px; background: var(--panel-2); border-bottom: 1px solid var(--line); }
#p12 .pv-bar i { width: 12px; height: 12px; border-radius: 50%; background: rgba(244, 242, 236, .28); }
#p12 .pv-bar i:nth-of-type(3) { background: var(--yel); }
#p12 .pv-ext { margin-left: auto; display: inline-flex; align-items: center; gap: 7px; height: 28px; padding: 0 13px; border-radius: 8px; font-size: 17px; font-weight: 600; line-height: 1; color: var(--yel); border: 1.5px solid rgba(245, 196, 0, .55); text-decoration: none; transition: color 160ms, background 160ms, border-color 160ms; }
#p12 .pv-ext:hover { color: #111; background: var(--yel); border-color: var(--yel); }
#p12 .pv-if { display: block; width: 960px; height: 640px; border: 0; background: #0d0b0a; }
#p12.s2 .pv { opacity: 0; translate: 0 60px; scale: .94; pointer-events: none; }
#p12.zoom .pv { opacity: 1; translate: 128px -145px; scale: 1.25; pointer-events: auto; z-index: 7; }
#p12 .zm-bd { position: absolute; inset: 0; z-index: 6; background: rgba(11, 11, 13, .9); opacity: 0; pointer-events: none; cursor: zoom-out; transition: opacity 300ms linear; }
#p12.zoom .zm-bd { opacity: 1; pointer-events: auto; }
#p12 .zm-x, #p12 .sh-x { width: 52px; height: 52px; padding: 0; border-radius: 50%; border: 1.5px solid var(--line-2); background: var(--panel-2); color: var(--fg); display: grid; place-items: center; cursor: pointer; }
#p12 .zm-x:hover, #p12 .sh-x:hover { border-color: var(--fg); }
#p12 .zm-x { position: absolute; left: 1418px; top: 28px; z-index: 8; opacity: 0; pointer-events: none; transition: opacity 200ms linear; }
#p12.zoom .zm-x { opacity: 1; pointer-events: auto; }
#p12 .cap0 { position: absolute; left: 1094px; top: 380px; width: 440px; }
/* S1 拆三层（用户：「所有的产品都要按照数据层、交互层、前端层去分……第一层先把数据层和交互层做好，尤其是钢琴那个」）：
   v15 改成 P11 那种斜着叠的层（stack.js），前端层再分 按钮 / 琴键 / 琴身；试音盒先收起来 */
#p12[data-s="1"] .pv { opacity: 0; translate: 150px 90px; scale: .7; pointer-events: none; }
#p12[data-s="1"] .pv-gl { opacity: 0; }
/* S1 拆三层：五块层里的东西（层内坐标 1024×683） */
#p12 .pz-ui { position: absolute; inset: 0; color: #f2dfbe; }
#p12 .pz-t { position: absolute; left: 40px; top: 30px; font: italic 400 84px/1 Baskerville, 'Times New Roman', serif; letter-spacing: .02em; color: #f7e8d2; }
#p12 .pz-ic { position: absolute; top: 26px; width: 80px; height: 80px; display: grid; place-items: center; }
#p12 .pz-ic svg { width: 66px; height: 66px; }
#p12 .pz-hint { position: absolute; left: 40px; bottom: 38px; display: flex; align-items: center; gap: 16px; font: 500 38px/1 var(--k-cjk); color: #dfcdb7; white-space: nowrap; }
#p12 .pz-hint svg { width: 54px; height: 45px; }
#p12 .pz-pd { position: absolute; right: 38px; bottom: 26px; display: flex; align-items: center; gap: 16px; height: 72px; padding: 0 30px; border-radius: 40px; border: 2px solid rgba(139, 120, 99, .6); background: rgba(29, 23, 19, .7); font: 500 36px/1 var(--k-cjk); color: #dfcdb7; white-space: nowrap; }
#p12 .pz-pd i { width: 18px; height: 18px; border-radius: 50%; background: #776a5c; }
#p12 .pz-k { position: absolute; left: 28px; top: 316px; display: block; border-radius: 10px; }
#p12 .pz-c { position: absolute; left: 0; top: 0; display: block; }
#p12 .pz-slot { position: absolute; left: 34px; top: 308px; width: 956px; height: 264px; box-sizing: border-box; border-radius: 16px; background: rgba(11, 11, 13, .86); border: 4px dashed rgba(244, 242, 236, .5); }
#p12 .c0-k { margin: 0 0 24px; font-size: 54px; line-height: 1.15; font-weight: 600; letter-spacing: .02em; }
#p12 .c0-k > span { position: relative; display: inline-block; }
#p12 .c0-l { margin: 0; font-size: 32px; line-height: 1.6; font-weight: 600; color: var(--fg-2); }
#p12 .c0-ic { display: flex; gap: 14px; margin-top: 28px; }
#p12 .c0-ic span { width: 58px; height: 58px; border-radius: 14px; border: 1.5px solid var(--line-2); color: var(--yel); display: grid; place-items: center; }
#p12.go[data-s="0"] .pv { animation: p12rise 760ms var(--ez-out) both; }
#p12.go[data-s="0"] .c0-k { animation: p12up 520ms var(--ez-out) 260ms both; }
#p12.go[data-s="0"] .c0-k .ul { animation: p12sweep 480ms var(--ez-out) 680ms both; }
#p12.go[data-s="0"] .c0-l { animation: p12up 520ms var(--ez-out) 420ms both; }
#p12.go[data-s="0"] .c0-l + .c0-l { animation-delay: 520ms; }
#p12.go[data-s="0"] .c0-ic span { animation: p12pop 420ms cubic-bezier(.3,1.4,.5,1) 760ms both; }
#p12.go[data-s="0"] .c0-ic span + span { animation-delay: 850ms; }

/* 四步线：纸白轨道，走过的一段黄线 + 流光；节点 01–04 在 x 160 / 520 / 880 / 1240；两步之间是交出去的东西 */
#p12 .chn { --f: 0; position: absolute; inset: 0; transition: translate 680ms var(--ez-out); }
#p12.s3 .chn { --f: .2432; }
#p12.s4 .chn { --f: .4865; }
#p12.s6 .chn { --f: .7297; }
#p12.s10 .chn { --f: 1; translate: 0 -110px; }
#p12 .ch-sv { position: absolute; left: 0; top: 0; overflow: visible; pointer-events: none; }
#p12 .ch-base { fill: none; stroke: var(--fg); stroke-opacity: .72; stroke-width: 2.5; stroke-linecap: round; }
#p12 .ch-pr { fill: none; stroke: var(--yel); stroke-width: 4; stroke-linecap: round; stroke-dasharray: 1 1; stroke-dashoffset: calc(1 - var(--f)); transition: stroke-dashoffset 680ms var(--ez-out) 80ms; }
#p12 .ch-hd { fill: none; stroke: var(--yel); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; transition-delay: 640ms; }
#p12 .flow { position: absolute; left: 160px; top: 395px; height: 10px; width: calc(var(--f) * 1480px); overflow: hidden; pointer-events: none; transition: width 680ms var(--ez-out) 80ms; }
#p12 .flow::after { content: ''; position: absolute; top: 1px; bottom: 1px; left: -200px; width: 200px; border-radius: 5px; background: linear-gradient(90deg, rgba(255, 246, 204, 0), rgba(255, 250, 226, .95) 80%, rgba(255, 255, 255, 0)); filter: blur(1px); opacity: 0; }
#p12.cur:is([data-s="3"], [data-s="4"], [data-s="6"], [data-s="10"]) .flow::after { animation: p12flow 2.6s linear 1.1s infinite; }
#p12 .nt { position: absolute; top: 286px; width: 280px; margin: 0 0 0 -140px; text-align: center; font-size: 40px; line-height: 48px; font-weight: 600; white-space: nowrap; color: var(--fg-2); transition: color 300ms linear; }
/* 层级：当前这一步的名字最大最亮（40px），其余缩成 26px、偏灰 */
#p12 .nt span { position: relative; display: inline-block; transform-origin: 50% 100%; scale: .65; transition: scale 460ms cubic-bezier(.3,1.3,.5,1); }
#p12 .nt.act { color: var(--fg); transition-delay: 480ms; }
#p12 .nt.act span { scale: 1; transition-delay: 480ms; }
#p12 .nt .ul { scale: 0 1; transition: scale 420ms var(--ez-out); }
#p12 .nt.act .ul { scale: 1 1; transition-delay: 560ms; }
#p12 .nd { position: absolute; top: 354px; width: 92px; height: 92px; margin-left: -46px; padding: 0; border: 0; border-radius: 50%; background: none; color: var(--fg); cursor: pointer; }
#p12 .nd-in { position: absolute; inset: 0; display: grid; place-items: center; scale: .7; transition: scale 460ms cubic-bezier(.3,1.4,.5,1); }
#p12 .nd.act .nd-in { scale: 1.08; transition-delay: 520ms; }
#p12 .nd i { position: absolute; inset: 0; border-radius: 50%; }
#p12 .nd .d0 { background: var(--blk); border: 2.5px solid var(--fg); }
#p12 .nd .d1 { background: var(--yel); opacity: 0; scale: .5; transition: opacity 160ms linear, scale 420ms cubic-bezier(.3,1.4,.5,1); }
#p12 .nd.act .d1 { opacity: 1; scale: 1; transition-delay: 520ms; }
#p12 .nd .d1::after { content: ''; position: absolute; inset: -10px; border-radius: 50%; border: 2px solid var(--yel); opacity: 0; }
#p12.cur:is([data-s="2"], [data-s="3"], [data-s="4"], [data-s="6"]) .nd.act .d1::after { animation: p12halo 2.4s var(--ez-out) 1.3s infinite; }
#p12 .nd .d2 { background: var(--fg); opacity: 0; scale: .5; transition: opacity 160ms linear, scale 380ms var(--ez-out); }
#p12 .nd.dn .d2 { opacity: 1; scale: 1; }
#p12 .nd b { position: relative; font: 400 39px/1 var(--k-disp); letter-spacing: .02em; color: var(--fg); transition: color 160ms linear; }
#p12 .nd.act b { color: var(--blk); transition-delay: 520ms; }
#p12 .nd.dn b { color: var(--blk); }
#p12 .tk { position: absolute; top: 374px; height: 52px; transform: translateX(-50%); transform-origin: 0 50%; display: inline-flex; align-items: center; gap: 9px; margin: 0; padding: 0 20px 0 15px; border: 1.5px solid var(--line-2); border-radius: 26px; background: var(--blk); color: var(--fg); font: 600 25px/1 var(--k-cjk); white-space: nowrap; transition: opacity 240ms linear 120ms, translate 700ms var(--ez-out) 120ms, scale 700ms var(--ez-out) 120ms, border-color 200ms linear; }
#p12 .tk:not(.on) { opacity: 0; translate: calc(var(--dx) * -1) 0; scale: .3; }
#p12 .tk .ic { width: 25px; height: 25px; color: var(--yel); }
#p12 .tk-pv { cursor: zoom-in; }
#p12 .tk-pv:hover { border-color: var(--yel); }

/* 打开的那一步：深色面板从节点下面长出来，节拍逐个出，再盖一个避坑章 */
#p12 .cd { position: absolute; top: 484px; min-height: 116px; box-sizing: border-box; width: max-content; display: flex; flex-direction: column; align-items: stretch; padding: 26px 26px; background: var(--panel-2); border: 1px solid var(--line-2); border-radius: 20px; box-shadow: inset 0 1px 0 rgba(244, 242, 236, .08), inset 0 0 44px rgba(244, 242, 236, .05); transform-origin: var(--nx) -40px; opacity: 0; scale: .08; pointer-events: none; transition: opacity 200ms linear, scale 280ms var(--ez-out); }
#p12 .cd.open { opacity: 1; scale: 1; pointer-events: auto; transition: opacity 220ms linear 600ms, scale 640ms var(--ez-out) 600ms; }
#p12 .cd-ln { position: absolute; left: var(--nx); top: -33px; width: 2.5px; height: 32px; margin-left: -2.25px; border-radius: 2px; background: var(--fg); }
#p12 .cd-ln::after { content: ''; position: absolute; left: 50%; bottom: -4px; width: 10px; height: 10px; margin-left: -5px; border-radius: 50%; background: var(--fg); }
#p12 .bts { display: flex; align-items: center; gap: 12px; }
#p12 .bt { position: relative; display: inline-flex; align-items: center; gap: 10px; height: 64px; margin: 0; padding: 0 12px; border: 2px solid transparent; border-radius: 14px; background: none; color: var(--fg); font: 600 30px/1 var(--k-cjk); white-space: nowrap; }
#p12 .bt .ic { width: 30px; height: 30px; color: var(--yel); }
#p12 .bt .alt { display: inline-flex; align-items: center; height: 44px; padding: 0 12px; border: 1.5px solid var(--line-2); border-radius: 10px; font: 600 28px/1 var(--k-latin); font-style: normal; color: var(--fg); }
#p12 .bt .or { font-size: 28px; color: var(--fg-2); }
#p12 .ba, #p12 .ba svg { display: block; color: var(--fg-2); }
#p12 .cd .bt, #p12 .cd .ba, #p12 .cd .opn, #p12 .cd-sep, #p12 .cd .ly, #p12 .ly-tr, #p12 .ly-bk, #p12 .ly-tg { opacity: 0; translate: 0 14px; transition: opacity 140ms linear, translate 200ms var(--ez-out); }
#p12 .cd.open .bt, #p12 .cd.open .ba, #p12 .cd.open .opn, #p12 .cd.open .cd-sep, #p12 .cd.open .ly, #p12 .cd.open .ly-tr, #p12 .cd.open .ly-bk, #p12 .cd.open .ly-tg { opacity: 1; translate: 0 0; transition: opacity 260ms linear, translate 440ms var(--ez-out); transition-delay: calc(860ms + var(--j) * 150ms); }
#p12 .bt.lk { border-color: var(--yel); padding: 0 18px 0 14px; cursor: pointer; }
#p12 .bt.lk:hover, #p12 .opn:hover { background: rgba(245, 196, 0, .12); }
#p12 .bt.lk::after, #p12 .opn::after { content: ''; position: absolute; inset: -8px; border-radius: 20px; border: 2px solid var(--yel); opacity: 0; pointer-events: none; }
#p12.cur[data-s="6"] .bt.lk::after { animation: p12ping 2s var(--ez-out) infinite; animation-delay: calc(1900ms + var(--j) * 300ms); }
#p12.cur[data-s="4"] .opn::after { animation: p12ping 2s var(--ez-out) 1.9s infinite; }
/* 01、03 面板：这一步要说清楚的是哪几层，从对应的那一拍下面挂出来（竖线 + 拐角），右边括线 + 先做 / 再做 */
#p12 .cd-r { display: flex; align-items: center; gap: 12px; }
#p12 .cd-ly { display: flex; align-items: center; gap: 0; margin-top: 4px; padding: 14px 12px 0 calc(var(--ind) + 70px); }
#p12 .ly-rs { position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: 14px; }
#p12 .ly-tr { position: absolute; left: -42px; top: -20px; bottom: 18px; width: 2px; border-radius: 1px; background: var(--fg-2); translate: none !important; }
#p12 .ly { position: relative; height: 36px; display: inline-flex; align-items: center; gap: 10px; font: 600 28px/1 var(--k-cjk); color: var(--fg); white-space: nowrap; }
#p12 .ly::before { content: ''; position: absolute; left: -42px; top: 50%; width: 30px; height: 2px; margin-top: -1px; border-radius: 1px; background: var(--fg-2); }
#p12 .ly-bk { align-self: stretch; flex: none; width: 14px; margin: 4px 0 4px 26px; border: 2.5px solid var(--yel); border-left: 0; border-radius: 0 6px 6px 0; translate: none !important; }
#p12 .ly-tg { flex: none; display: inline-flex; align-items: center; height: 40px; margin-left: 14px; padding: 0 14px; border-radius: 10px; font: 600 22px/1 var(--k-cjk); white-space: nowrap; }
#p12 .ly-tg.ty { background: var(--yel); color: var(--blk); }
#p12 .ly-tg.to { border: 2px solid var(--fg-2); color: var(--fg); }
#p12 .ly .stk-li { flex: none; color: var(--yel); }
#p12 .ly em { font-style: normal; font-weight: 500; font-size: 24px; color: var(--fg-2); margin-right: 2px; }
#p12 .cd-sep { width: 1px; height: 64px; flex: none; margin: 0 6px; background: var(--line-2); }
#p12 .opn { position: relative; display: inline-flex; align-items: center; gap: 10px; height: 64px; margin: 0; padding: 0 16px 0 14px; border: 2px solid var(--yel); border-radius: 14px; background: none; color: var(--fg); font: 600 28px/1 var(--k-latin); white-space: nowrap; cursor: pointer; }
#p12 .opn .ic { color: var(--yel); }
#p12 .opn .ex { width: 20px; height: 20px; }
/* 避坑：第三层，比面板里的节拍小一号、偏灰 */
#p12 .bk { position: absolute; top: 636px; display: flex; align-items: flex-start; gap: 14px; margin: 0; font-size: 24px; line-height: 36px; font-weight: 500; color: var(--mute); white-space: nowrap; pointer-events: none; }
#p12 .bk em { flex: none; margin-top: 3px; height: 30px; padding: 0 9px; border-radius: 7px; background: var(--yel); color: var(--blk); font: 600 20px/30px var(--k-cjk); font-style: normal; letter-spacing: .12em; rotate: -3deg; opacity: 0; scale: 1.6; transition: opacity 140ms linear, scale 200ms var(--ez-out); }
#p12 .bk.open em { opacity: 1; scale: 1; transition: opacity 160ms linear 1320ms, scale 420ms cubic-bezier(.3,1.4,.5,1) 1320ms; }
#p12 .bk > span { opacity: 0; translate: -16px 0; transition: opacity 140ms linear, translate 200ms var(--ez-out); }
#p12 .bk.open > span { opacity: 1; translate: 0 0; transition: opacity 300ms linear 1460ms, translate 480ms var(--ez-out) 1460ms; }
#p12 .bk b { font-weight: 600; color: var(--fg-2); }

/* S12：线上移；「一个网址」往下落一根线，落出试音盒 1.0 的浏览器窗（主卡：纸色窗框 + 黄色硬投影），网址栏刷一道黄 = 打开了；左边一句 */
#p12 .end-t { position: absolute; left: 160px; top: 550px; margin: 0; font-size: 46px; line-height: 64px; font-weight: 600; letter-spacing: .01em; }
#p12 .end-t:not(.on) { translate: 0 20px; }
#p12 .end-t.on { transition: opacity 360ms linear 1200ms, translate 560ms var(--ez-out) 1200ms; }
#p12 .end-t .v2 { margin-left: .1em; color: var(--yel); font: 400 1.1em/1 var(--k-disp); letter-spacing: .03em; }
#p12 .fin-st { position: absolute; left: 1418.75px; top: 324px; width: 2.5px; height: 76px; border-radius: 2px; background: var(--fg); transform-origin: 50% 0; }
#p12 .fin-st::before { content: ''; position: absolute; left: 50%; top: -5px; width: 10px; height: 10px; margin-left: -5px; border-radius: 50%; background: var(--fg); }
#p12 .fin-st:not(.on) { translate: none; scale: 1 0; }
#p12 .fin-st.on { transition: opacity 120ms linear 860ms, scale 420ms var(--ez-out) 860ms; }
#p12 .fin { --fg: #0B0B0D; --fg-2: #33363C; --mute: #63676F; --line: #E3E2DC; --line-2: #C9C8C1; position: absolute; left: 880px; top: 400px; width: 620px; border-radius: 16px; overflow: hidden; background: var(--card); color: var(--card-fg); box-shadow: var(--card-shadow); }
#p12 .fin:not(.on) { translate: 0 34px; }
#p12 .fin.on { transition: opacity 320ms linear 1080ms, translate 640ms var(--ez-out) 1080ms; }
#p12 .fin-u, #p12 .bw-u { position: relative; height: 40px; display: flex; align-items: center; gap: 12px; padding: 0 14px; border-bottom: 1.5px solid rgba(11, 11, 13, .14); }
#p12 .fin-u > i, #p12 .bw-u > i { width: 52px; height: 14px; flex: none; background: radial-gradient(circle at 7px 7px, var(--blk) 5px, transparent 6px), radial-gradient(circle at 26px 7px, var(--blk) 5px, transparent 6px), radial-gradient(circle at 45px 7px, var(--yel) 5px, transparent 6px); }
#p12 .fin-u > span, #p12 .bw-u > span { flex: 1; height: 26px; display: flex; align-items: center; gap: 8px; padding: 0 10px; border-radius: 6px; background: #fff; border: 1.5px solid #C9C8C1; color: #33363C; }
#p12 .fin-u b { height: 8px; border-radius: 4px; background: #DCDAD2; }
#p12 .fin-u b:nth-of-type(1) { width: 120px; }
#p12 .fin-u b:nth-of-type(2) { width: 56px; }
#p12 .fin-u em { position: absolute; left: 0; right: 0; bottom: -1.5px; height: 3px; background: var(--yel); transform-origin: 0 50%; opacity: 0; }
#p12 .fin img { display: block; width: 620px; height: 388px; object-fit: cover; }
#p12.go[data-s="10"] .fin-u em { animation: p12load 900ms var(--ez-io) 1500ms both; }
#p12.go[data-s="10"] .fin img { animation: p12fade 420ms linear 2150ms both; }
#p12.go[data-s="10"] .end-t .v2 { animation: p12pop 420ms cubic-bezier(.3,1.4,.5,1) 1700ms both; }

/* 两张弹窗：深色面板（细线框、很淡的内发光），从被点的那一块放大出来；里面的东西按整张画布的坐标摆 */
#p12 .sh { position: absolute; left: 48px; top: 146px; width: 1504px; height: 726px; z-index: 5; border: 1px solid var(--line-2); border-radius: 24px; background: var(--panel); box-shadow: inset 0 1px 0 rgba(244, 242, 236, .07), inset 0 0 120px rgba(244, 242, 236, .03), 0 40px 100px rgba(0, 0, 0, .6); overflow: hidden; transform-origin: var(--ox, 50%) var(--oy, 50%); opacity: 0; scale: .04; pointer-events: none; transition: opacity 220ms linear 120ms, scale 380ms cubic-bezier(.5,0,.75,0); }
#p12 .sh.open { opacity: 1; scale: 1; pointer-events: auto; transition: opacity 160ms linear, scale 620ms var(--ez-out); }
#p12 .sh-hd { position: absolute; right: 26px; top: 22px; z-index: 3; display: flex; align-items: center; gap: 26px; }
#p12 .ph3 { list-style: none; display: flex; align-items: center; gap: 8px; margin: 0; padding: 0; }
#p12 .ph3 li { height: 42px; padding: 0 16px; display: grid; place-items: center; border: 1.5px solid var(--line-2); border-radius: 10px; color: var(--mute); font: 600 22px/1 var(--k-cjk); letter-spacing: .06em; transition: none; }
#p12 .ph3 li.dn { border-color: rgba(244, 242, 236, .6); color: var(--fg); }
#p12 .ph3 li.on { border-color: var(--fg); background: var(--fg); color: var(--blk); }
#p12 .ph3 .ph-a { height: auto; padding: 0; border: 0; color: var(--fg-2); }
#p12 .cvs, #p12 .scr { position: absolute; left: -49px; top: -147px; width: 1600px; height: 900px; }
#p12 .scr { opacity: 0; translate: 180px 0; pointer-events: none; transition: opacity 300ms linear, translate 620ms var(--ez-out); }
#p12 .scr.past { translate: -180px 0; }
#p12 .scr.show { opacity: 1; translate: 0 0; pointer-events: auto; transition-delay: 90ms; }
#p12 .st { position: absolute; left: 88px; top: 172px; margin: 0; font-size: 40px; line-height: 54px; font-weight: 600; white-space: nowrap; }
#p12 .cv { position: absolute; left: 0; top: 0; overflow: visible; pointer-events: none; }
#p12 .ar { fill: none; stroke: var(--fg); stroke-width: 2.5; stroke-linecap: round; stroke-dasharray: 1 1; }
#p12 .ah { fill: none; stroke: var(--fg); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
#p12 .dt { fill: var(--fg); }
#p12 .fly { position: absolute; opacity: 0; pointer-events: none; z-index: 4; }
#p12 .fd, #p12 .lap, #p12 .cld { display: block; }

/* S4：左 Codex 深色块，中间两个深色窗口，右边两段说明，一行对一行 */
#p12 .cdx { position: absolute; left: 100px; top: 438px; width: 340px; padding: 22px 22px 24px; border-radius: 22px; background: var(--panel-2); border: 1px solid var(--line-2); box-shadow: inset 0 1px 0 rgba(244, 242, 236, .08), inset 0 0 40px rgba(244, 242, 236, .04); color: var(--fg); }
#p12 .cdx-h { display: flex; align-items: center; gap: 12px; height: 36px; margin-bottom: 20px; font: 600 28px/1 var(--k-latin); }
#p12 .cdx-h img { width: 34px; height: 34px; filter: invert(.94); }
#p12 .cdx-f { display: flex; align-items: center; gap: 12px; height: 60px; padding: 0 16px; border-radius: 14px; background: rgba(244, 242, 236, .04); border: 1px solid var(--line-2); font: 500 22px/1 var(--k-latin); }
#p12 .cdx-f + .cdx-f { margin-top: 12px; }
#p12 .cdx-f .doc { color: var(--yel); }
#p12 .cdx-f img { width: 34px; height: 34px; border-radius: 8px; }
#p12 .wb { position: absolute; left: 540px; top: 262px; width: 460px; height: 270px; border-radius: 16px; overflow: hidden; background: var(--panel-2); box-shadow: 0 0 0 1.5px var(--line-2), 0 24px 60px rgba(0, 0, 0, .45); }
#p12 .wb-u { height: 44px; display: flex; align-items: center; gap: 12px; padding: 0 14px; border-bottom: 1px solid var(--line); }
#p12 .wb-u > i { width: 52px; height: 14px; flex: none; background: radial-gradient(circle at 7px 7px, rgba(244, 242, 236, .3) 5px, transparent 6px), radial-gradient(circle at 26px 7px, rgba(244, 242, 236, .3) 5px, transparent 6px), radial-gradient(circle at 45px 7px, var(--yel) 5px, transparent 6px); }
#p12 .wb-u > span { flex: 1; height: 28px; display: flex; align-items: center; padding: 0 10px; border-radius: 6px; background: rgba(244, 242, 236, .06); border: 1px solid var(--line); color: var(--fg-2); }
#p12 .wb > img { display: block; width: 100%; height: 226px; object-fit: cover; object-position: 50% 64%; cursor: zoom-in; }
#p12 .wm { position: absolute; left: 540px; top: 578px; width: 460px; height: 270px; border-radius: 16px; overflow: hidden; background: linear-gradient(160deg, #2C2D33, #121316); box-shadow: 0 0 0 1.5px var(--line-2), 0 24px 60px rgba(0, 0, 0, .45); }
#p12 .wm-bar { position: absolute; left: 0; right: 0; top: 0; height: 20px; background: rgba(244, 242, 236, .1); }
#p12 .wm-win { position: absolute; left: 78px; top: 34px; width: 300px; border-radius: 10px; overflow: hidden; background: var(--panel-2); box-shadow: 0 0 0 1px var(--line-2), 0 10px 24px rgba(0, 0, 0, .5); }
#p12 .wm-wb { height: 22px; display: flex; align-items: center; gap: 6px; padding: 0 10px; background: #26252A; }
#p12 .wm-wb i { width: 9px; height: 9px; border-radius: 50%; background: rgba(244, 242, 236, .28); }
#p12 .wm-win img { display: block; width: 100%; height: 128px; object-fit: cover; object-position: 50% 64%; }
#p12 .dock { position: absolute; left: 50%; bottom: 10px; display: flex; align-items: center; gap: 8px; height: 54px; margin-left: -122px; padding: 0 8px; border-radius: 15px; background: rgba(244, 242, 236, .1); border: 1px solid rgba(244, 242, 236, .16); }
#p12 .dock i { width: 38px; height: 38px; border-radius: 10px; background: rgba(244, 242, 236, .16); }
#p12 .dk-app { width: 42px; height: 42px; border-radius: 10px; }
#p12 .cp { position: absolute; left: 1044px; width: 470px; }
#p12 .cp1 { top: 318px; }
#p12 .cp2 { top: 626px; }
#p12 .cp-k { margin: 0 0 18px; font-size: 34px; line-height: 1.2; font-weight: 600; }
#p12 .cp-l { margin: 0; font-size: 28px; line-height: 1.5; font-weight: 500; color: var(--fg-2); }
#p12 .cp .todo { margin: 12px 0 0; }
#p12 .fl1 { left: 138px; top: 529px; color: var(--yel); }
#p12 .fl2 { left: 138px; top: 601px; width: 34px; height: 34px; border-radius: 8px; }
@keyframes p12fl1 { 0% { opacity: 0; translate: 0 0; } 12% { opacity: 1; } 50% { translate: 240px -190px; scale: 1.5; } 88% { opacity: 1; translate: 486px -262px; scale: .8; } 100% { opacity: 0; translate: 486px -262px; scale: .6; } }
@keyframes p12fl2 { 0% { opacity: 0; translate: 0 0; } 12% { opacity: 1; } 50% { translate: 360px 40px; scale: 1.5; } 88% { opacity: 1; translate: 707px 191px; scale: 1.1; } 100% { opacity: 0; translate: 707px 191px; scale: 1; } }
@keyframes p12dock { 0% { opacity: 0; translate: 0 0; } 20% { opacity: 1; } 45% { translate: 0 -18px; } 70% { translate: 0 0; } 85% { translate: 0 -6px; } 100% { translate: 0 0; } }
#p12.go[data-s="5"] .s4 .st { animation: p12up 480ms var(--ez-out) 240ms both; }
#p12.go[data-s="5"] .cdx { animation: p12up 560ms var(--ez-out) 340ms both; }
#p12.go[data-s="5"] .cdx-f { animation: p12up 420ms var(--ez-out) 640ms both; }
#p12.go[data-s="5"] .cdx-f + .cdx-f { animation-delay: 740ms; }
#p12.go[data-s="5"] .wb { animation: p12up 560ms var(--ez-out) 420ms both; }
#p12.go[data-s="5"] .wm { animation: p12up 560ms var(--ez-out) 520ms both; }
#p12.go[data-s="5"] .s4 .dt { animation: p12fade 160ms linear 880ms both; }
#p12.go[data-s="5"] .s4 .a1 { animation: p12draw 520ms var(--ez-out) 900ms both; }
#p12.go[data-s="5"] .s4 .a2 { animation: p12draw 520ms var(--ez-out) 1060ms both; }
#p12.go[data-s="5"] .s4 .h1 { animation: p12fade 160ms linear 1380ms both; }
#p12.go[data-s="5"] .s4 .h2 { animation: p12fade 160ms linear 1540ms both; }
#p12.go[data-s="5"] .fl1 { animation: p12fl1 980ms var(--ez-io) 860ms both; }
#p12.go[data-s="5"] .fl2 { animation: p12fl2 1100ms var(--ez-io) 1020ms both; }
#p12.go[data-s="5"] .wb > img { animation: p12fade 420ms linear 1760ms both; }
#p12.go[data-s="5"] .wm-win { animation: p12pop 460ms var(--ez-out) 2060ms both; }
#p12.go[data-s="5"] .dk-app { animation: p12dock 700ms var(--ez-out) 1980ms both; }
#p12.go[data-s="5"] .cp1 > * { animation: p12up 460ms var(--ez-out) 1840ms both; }
#p12.go[data-s="5"] .cp1 > * + * { animation-delay: 1940ms; }
#p12.go[data-s="5"] .cp1 .ul { animation: p12sweep 420ms var(--ez-out) 2200ms both; }
#p12.go[data-s="5"] .cp2 > * { animation: p12up 460ms var(--ez-out) 2200ms both; }
#p12.go[data-s="5"] .cp2 > * + * { animation-delay: 2300ms; }
#p12.go[data-s="5"] .cp2 > .todo { animation-delay: 2400ms; }
#p12.go[data-s="5"] .cp2 .ul { animation: p12sweep 420ms var(--ez-out) 2560ms both; }
`;

  /* ---------- 样式 2：S6 Git、S7 GitHub、S8–S10 浏览器框、S11 上线和部署 ---------- */
  const CSS2 = `
/* S6：时间线 v1 → v2 → v3，上面「存一档」、下面「回到上一档」（黄线），右边深色小试音盒跟着版本变 */
#p12 .tl, #p12 .sv { fill: none; stroke: var(--fg); stroke-width: 3; stroke-linecap: round; stroke-dasharray: 1 1; }
#p12 .sv { stroke-width: 2.5; }
#p12 .rb { fill: none; stroke: var(--yel); stroke-width: 3; stroke-linecap: round; stroke-dasharray: 1 1; }
#p12 .tl-h, #p12 .sv-h { fill: none; stroke: var(--fg); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
#p12 .rb-h { fill: none; stroke: var(--yel); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
#p12 .pr { position: absolute; display: flex; align-items: center; gap: 10px; height: 62px; padding: 0 22px 0 12px; background: var(--blk); border: 1.5px solid rgba(244, 242, 236, .55); border-radius: 14px; color: var(--fg); font: 600 28px/1 var(--k-cjk); white-space: nowrap; }
#p12 .pr > i { flex: none; width: 36px; height: 36px; display: grid; place-items: center; color: var(--yel); }
#p12 .pr1 { left: 170px; top: 296px; }
#p12 .pr2 { left: 351px; top: 640px; }
#p12 .pr3 { left: 0; right: 0; top: 340px; width: max-content; margin: 0 auto; }
#p12 .vn { position: absolute; top: 440px; width: 60px; height: 60px; margin-left: -30px; padding: 0; border: 2.5px solid var(--fg); border-radius: 50%; background: var(--blk); color: var(--fg); cursor: pointer; font: 400 24px/1 var(--k-disp); transition: scale 300ms cubic-bezier(.3,1.4,.5,1), background-color 200ms linear, color 200ms linear; }
#p12 .vn b { font-weight: 400; }
#p12 .sg[data-v="1"] .vn[data-v="1"], #p12 .sg[data-v="2"] .vn[data-v="2"], #p12 .sg[data-v="3"] .vn[data-v="3"] { background: var(--fg); color: var(--blk); scale: 1.16; }
#p12 .vl { position: absolute; top: 514px; width: 200px; margin: 0 0 0 -100px; text-align: center; font-size: 28px; line-height: 36px; font-weight: 600; color: var(--fg-2); }
#p12 .mp { position: absolute; left: 880px; top: 296px; width: 580px; border-radius: 18px; overflow: hidden; background: var(--panel-2); box-shadow: 0 0 0 1.5px var(--line-2), inset 0 0 50px rgba(244, 242, 236, .04); }
#p12 .mp-bar { height: 46px; display: flex; align-items: center; justify-content: space-between; padding: 0 10px 0 14px; border-bottom: 1px solid var(--line); }
#p12 .mp-bar > i { width: 52px; height: 14px; background: radial-gradient(circle at 7px 7px, rgba(244, 242, 236, .3) 5px, transparent 6px), radial-gradient(circle at 26px 7px, rgba(244, 242, 236, .3) 5px, transparent 6px), radial-gradient(circle at 45px 7px, var(--yel) 5px, transparent 6px); }
#p12 .mp-v { display: grid; font: 400 22px/1 var(--k-disp); letter-spacing: .04em; }
#p12 .mp-v span { grid-area: 1 / 1; padding: 5px 10px; border-radius: 7px; background: var(--yel); color: var(--blk); opacity: 0; }
#p12 .sg[data-v="1"] .mp-v span:nth-child(1), #p12 .sg[data-v="2"] .mp-v span:nth-child(2), #p12 .sg[data-v="3"] .mp-v span:nth-child(3) { opacity: 1; }
#p12 .mp-s { display: block; margin: 4px 0 6px; }
#p12 .mp-rail { stroke: var(--fg); stroke-width: 3; stroke-linecap: round; }
#p12 .mp-wk path { fill: rgba(244, 242, 236, .05); stroke: var(--fg); stroke-width: 2.5; stroke-linejoin: round; }
#p12 .mp-bk rect { fill: var(--yel); stroke: var(--panel-2); stroke-width: 3; transition: opacity 220ms linear, translate 320ms var(--ez-out); }
#p12 .mp-rg { fill: none; stroke: var(--fg); stroke-width: 3; }
#p12 .mp-dot { fill: var(--yel); }
#p12 .mp-rec { transform-box: fill-box; transform-origin: 50% 50%; transition: opacity 200ms linear, scale 320ms cubic-bezier(.3,1.4,.5,1); }
#p12 .sg[data-v="1"] .mp-bk rect { opacity: 0; translate: 0 -24px; }
#p12 .sg:not([data-v="3"]) .mp-rec { opacity: 0; scale: .3; }
#p12 .kick { position: absolute; left: 0; right: 0; top: 744px; margin: 0; text-align: center; font-size: 32px; line-height: 1.4; font-weight: 600; }
#p12.go[data-s="7"] .sg .st { animation: p12up 480ms var(--ez-out) 240ms both; }
#p12.go[data-s="7"] .sg .st .ul { animation: p12sweep 420ms var(--ez-out) 640ms both; }
#p12.go[data-s="7"] .tl-d { animation: p12fade 160ms linear 340ms both; }
#p12.go[data-s="7"] .tl { animation: p12draw 700ms var(--ez-out) 360ms both; }
#p12.go[data-s="7"] .tl-h { animation: p12fade 160ms linear 1000ms both; }
#p12.go[data-s="7"] .vn { animation: p12pop 420ms cubic-bezier(.3,1.4,.5,1) both; animation-delay: calc(480ms + var(--k) * 260ms); }
#p12.go[data-s="7"] .vl { animation: p12up 380ms var(--ez-out) both; animation-delay: calc(560ms + var(--k) * 260ms); }
#p12.go[data-s="7"] .mp { animation: p12up 560ms var(--ez-out) 300ms both; }
#p12.go[data-s="7"] .mp-wk path { animation: p12up 320ms var(--ez-out) both; animation-delay: calc(520ms + var(--i) * 28ms); }
#p12.go[data-s="7"] .mp-bk rect { animation: p12drop 360ms var(--ez-out) both; animation-delay: calc(780ms + var(--i) * 40ms); }
#p12.go[data-s="7"] .mp-rec { animation: p12pop 420ms cubic-bezier(.3,1.4,.5,1) 1040ms both; }
#p12.go[data-s="7"] .pr1 { animation: p12up 460ms var(--ez-out) 1350ms both; }
#p12.go[data-s="7"] .sv { animation: p12draw 360ms var(--ez-out) 1600ms both; }
#p12.go[data-s="7"] .sv-h { animation: p12fade 140ms linear 1900ms both; }
#p12.go[data-s="7"] .rb { animation: p12draw 600ms var(--ez-out) 2050ms both; }
#p12.go[data-s="7"] .rb-h { animation: p12fade 140ms linear 2580ms both; }
#p12.go[data-s="7"] .pr2 { animation: p12up 460ms var(--ez-out) 2300ms both; }
#p12.go[data-s="7"] .kick { animation: p12up 480ms var(--ez-out) 2700ms both; }
#p12.go[data-s="7"] .kick .ul { animation: p12sweep 420ms var(--ez-out) 3050ms both; }

/* S7：左电脑 → 云上的 GitHub → 右边另一台电脑；云下面是一起改的人（电脑和云是纸白线描，文件夹是黄块） */
#p12 .cl { position: absolute; left: 610px; top: 306px; width: 380px; height: 221px; }
#p12 .cld { filter: drop-shadow(0 0 30px rgba(245, 196, 0, .14)); }
#p12 .cld .cl-p { fill: var(--panel-2); stroke: var(--fg); stroke-width: 3; stroke-linejoin: round; }
#p12 .cl-fd { position: absolute; left: 92px; top: 104px; }
#p12 .cl b { position: absolute; left: 186px; top: 118px; font: 700 38px/1 var(--k-latin); letter-spacing: -.01em; }
#p12 .h7 { position: absolute; width: 460px; margin: 0 0 0 -230px; text-align: center; font-size: 30px; line-height: 40px; font-weight: 600; white-space: nowrap; }
#p12 .l0 { left: 800px; top: 546px; color: var(--fg-2); }
#p12 .l1 { left: 280px; top: 732px; }
#p12 .l2 { left: 1320px; top: 732px; }
#p12 .l3 { left: 800px; top: 718px; }
#p12 .lp { position: absolute; width: 300px; height: 190px; }
#p12 .lap .lp-sc, #p12 .lap .lp-bs { fill: var(--panel-2); stroke: var(--fg); stroke-width: 3; stroke-linejoin: round; }
#p12 .lap .lp-nt { fill: none; stroke: var(--fg); stroke-width: 2.5; }
#p12 .lpa { left: 130px; top: 520px; }
#p12 .lpb { left: 1170px; top: 520px; }
#p12 .lp-fd { position: absolute; left: 110px; top: 46px; }
#p12 .av { position: absolute; left: 800px; top: 634px; display: flex; gap: 14px; margin-left: -104px; }
#p12 .av i { width: 60px; height: 60px; border-radius: 50%; display: grid; place-items: center; border: 1.5px solid var(--line-2); background: var(--blk); color: var(--fg); }
#p12 .av i:nth-child(2) { border-color: var(--yel); color: var(--yel); }
#p12 .f7a { left: 240px; top: 566px; }
#p12 .f7b { left: 702px; top: 410px; }
@keyframes p12f7a { 0% { opacity: 0; translate: 0 0; } 10% { opacity: 1; } 50% { translate: 200px -150px; scale: 1.25; } 92% { opacity: 1; translate: 462px -156px; scale: 1; } 100% { opacity: 0; translate: 462px -156px; } }
@keyframes p12f7b { 0% { opacity: 0; translate: 0 0; } 10% { opacity: 1; } 50% { translate: 320px -40px; scale: 1.25; } 92% { opacity: 1; translate: 578px 156px; scale: 1; } 100% { opacity: 0; translate: 578px 156px; } }
#p12.go[data-s="8"] .sh7 .st { animation: p12up 480ms var(--ez-out) 200ms both; }
#p12.go[data-s="8"] .sh7 .st .ul { animation: p12sweep 420ms var(--ez-out) 600ms both; }
#p12.go[data-s="8"] .lpa { animation: p12up 520ms var(--ez-out) 280ms both; }
#p12.go[data-s="8"] .l1 { animation: p12up 420ms var(--ez-out) 460ms both; }
#p12.go[data-s="8"] .cl { animation: p12pop 560ms cubic-bezier(.3,1.3,.5,1) 420ms both; }
#p12.go[data-s="8"] .d-up { animation: p12fade 160ms linear 740ms both; }
#p12.go[data-s="8"] .a-up { animation: p12draw 560ms var(--ez-out) 760ms both; }
#p12.go[data-s="8"] .h-up { animation: p12fade 140ms linear 1300ms both; }
#p12.go[data-s="8"] .f7a { animation: p12f7a 900ms var(--ez-io) 760ms both; }
#p12.go[data-s="8"] .cl-fd { animation: p12fade 200ms linear 1600ms both; }
#p12.go[data-s="8"] .l0 { animation: p12up 420ms var(--ez-out) 1640ms both; }
#p12.go[data-s="8"] .lpb { animation: p12up 520ms var(--ez-out) 1700ms both; }
#p12.go[data-s="8"] .d-dn { animation: p12fade 160ms linear 1930ms both; }
#p12.go[data-s="8"] .a-dn { animation: p12draw 560ms var(--ez-out) 1950ms both; }
#p12.go[data-s="8"] .h-dn { animation: p12fade 140ms linear 2490ms both; }
#p12.go[data-s="8"] .f7b { animation: p12f7b 900ms var(--ez-io) 1950ms both; }
#p12.go[data-s="8"] .lpb .lp-fd { animation: p12fade 200ms linear 2790ms both; }
#p12.go[data-s="8"] .l2 { animation: p12up 420ms var(--ez-out) 2820ms both; }
#p12.go[data-s="8"] .av i { animation: p12pop 420ms cubic-bezier(.3,1.4,.5,1) both; animation-delay: calc(3050ms + var(--k) * 110ms); }
#p12.go[data-s="8"] .l3 { animation: p12up 420ms var(--ez-out) 3450ms both; }


/* S11：五站一排，文件一路走过去：本地 → GitHub → Vercel → 网址 → 朋友的手机（GitHub、Vercel 是深色面板，手机深色机身） */
#p12 .dp { position: absolute; }
#p12 .dpa { left: 86px; top: 530px; width: 220px; height: 139px; }
#p12 .dpb { left: 386px; top: 522px; width: 216px; height: 156px; }
#p12 .dpc { left: 684px; top: 522px; width: 216px; height: 156px; }
#p12 .dpd { left: 972px; top: 569px; width: 236px; height: 62px; }
#p12 .dpe { left: 1276px; top: 476px; width: 224px; height: 178px; }
#p12 .dpa .lp { position: relative; left: 0; top: 0; width: 220px; height: 139px; }
#p12 .dpa .lap { width: 220px; height: 139px; }
#p12 .dpa .lp-fd { left: 81px; top: 34px; scale: .73; transform-origin: 0 0; }
#p12 .ghc, #p12 .vc { position: relative; width: 216px; height: 156px; border-radius: 16px; background: var(--panel-2); border: 1px solid var(--line-2); box-shadow: inset 0 1px 0 rgba(244, 242, 236, .08), inset 0 0 36px rgba(244, 242, 236, .04); overflow: hidden; }
#p12 .ghc-h { display: flex; align-items: center; gap: 8px; height: 46px; margin: 0; padding: 0 14px; border-bottom: 1px solid var(--line); font: 700 24px/1 var(--k-latin); }
#p12 .ghc-h .ic { color: var(--yel); }
#p12 .ghc-fd { position: absolute; left: 67px; top: 68px; }
#p12 .vc { padding: 20px 18px 0; }
#p12 .vc-h { display: flex; align-items: center; justify-content: space-between; margin: 0; font: 700 28px/1 var(--k-latin); }
#p12 .vc-ok { width: 34px; height: 34px; border-radius: 50%; background: var(--yel); color: var(--blk); display: grid; place-items: center; }
#p12 .vc-tr { position: absolute; left: 18px; right: 18px; bottom: 30px; height: 12px; border-radius: 6px; background: rgba(244, 242, 236, .14); overflow: hidden; }
#p12 .vc-fl { position: absolute; inset: 0; border-radius: 6px; background: var(--yel); transform-origin: 0 50%; }
#p12 .url { display: flex; align-items: center; gap: 10px; width: 236px; height: 62px; padding: 0 18px; border: 1.5px solid var(--line-2); border-radius: 31px; background: var(--blk); color: var(--yel); }
#p12 .url > i { height: 12px; border-radius: 6px; background: rgba(244, 242, 236, .36); }
#p12 .url > i:nth-of-type(1) { width: 96px; }
#p12 .url > i:nth-of-type(2) { width: 44px; }
#p12 .phn { position: absolute; left: 0; bottom: 0; width: 224px; height: 108px; padding: 7px; border-radius: 22px; background: var(--panel); border: 2px solid rgba(244, 242, 236, .42); }
#p12 .phn-s { position: relative; width: 100%; height: 100%; border-radius: 14px; overflow: hidden; background: #0d0b0a; }
#p12 .phn img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 62%; }
#p12 .phn .hb { position: absolute; left: 50%; bottom: 4px; width: 56px; height: 4px; margin-left: -28px; border-radius: 2px; background: rgba(244, 242, 236, .8); }
#p12 .tap { position: absolute; left: 50%; top: 50%; width: 46px; height: 46px; margin: -23px 0 0 -23px; border-radius: 50%; border: 3px solid var(--yel); opacity: 0; }
#p12 .okst { position: absolute; left: 84px; top: 0; width: 56px; height: 56px; }
#p12 .okst svg { display: block; }
#p12 .dl { position: absolute; top: 704px; width: 290px; margin: 0 0 0 -145px; text-align: center; font-size: 30px; line-height: 40px; font-weight: 600; white-space: nowrap; }
#p12 .dl-n { position: absolute; top: 748px; width: 290px; margin: 0 0 0 -145px; text-align: center; font-size: 28px; line-height: 36px; font-weight: 500; color: var(--fg-2); white-space: nowrap; }
#p12 .f11 { left: 167px; top: 564px; scale: .73; transform-origin: 0 0; }
@keyframes p12f11 { 0% { opacity: 0; translate: 0 0; scale: .73; } 8% { opacity: 1; } 30% { translate: 140px -84px; scale: 1; } 46% { translate: 287px 27px; scale: 1; } 58% { translate: 287px 27px; } 78% { translate: 440px -60px; } 94% { opacity: 1; translate: 597px 14px; scale: .7; } 100% { opacity: 0; translate: 597px 14px; scale: .5; } }
@keyframes p12tap { 0% { opacity: 0; scale: .4; } 30% { opacity: 1; } 100% { opacity: 0; scale: 2.2; } }
#p12.go[data-s="9"] .sdp .st { animation: p12up 480ms var(--ez-out) 200ms both; }
#p12.go[data-s="9"] .pr3 { animation: p12up 460ms var(--ez-out) 300ms both; }
#p12.go[data-s="9"] .dp { animation: p12up 480ms var(--ez-out) both; }
#p12.go[data-s="9"] .dpa { animation-delay: 260ms; }
#p12.go[data-s="9"] .dpb { animation-delay: 340ms; }
#p12.go[data-s="9"] .dpc { animation-delay: 420ms; }
#p12.go[data-s="9"] .dpe { animation-delay: 500ms; }
#p12.go[data-s="9"] .dpd { animation: p12pop 460ms cubic-bezier(.3,1.4,.5,1) 3050ms both; }
#p12.go[data-s="9"] .dl { animation: p12up 420ms var(--ez-out) both; animation-delay: calc(360ms + var(--k) * 80ms); }
#p12.go[data-s="9"] .dl-n { animation: p12up 420ms var(--ez-out) 600ms both; }
#p12.go[data-s="9"] .dl3 { animation-delay: 3150ms; }
#p12.go[data-s="9"] .c0 { animation: p12fade 140ms linear 680ms both; }
#p12.go[data-s="9"] .p0 { animation: p12draw 400ms var(--ez-out) 700ms both; }
#p12.go[data-s="9"] .q0 { animation: p12fade 140ms linear 1080ms both; }
#p12.go[data-s="9"] .f11 { animation: p12f11 1500ms var(--ez-io) 700ms both; }
#p12.go[data-s="9"] .ghc-fd { animation: p12fade 200ms linear 1240ms both; }
#p12.go[data-s="9"] .ghc { animation: p12bump 420ms var(--ez-out) 1260ms both; }
#p12.go[data-s="9"] .c1 { animation: p12fade 140ms linear 1430ms both; }
#p12.go[data-s="9"] .p1 { animation: p12draw 360ms var(--ez-out) 1450ms both; }
#p12.go[data-s="9"] .q1 { animation: p12fade 140ms linear 1800ms both; }
#p12.go[data-s="9"] .vc-fl { animation: p12sweep 900ms var(--ez-io) 1950ms both; }
#p12.go[data-s="9"] .vc-ok { animation: p12pop 400ms cubic-bezier(.3,1.4,.5,1) 2850ms both; }
#p12.go[data-s="9"] .c2 { animation: p12fade 140ms linear 2880ms both; }
#p12.go[data-s="9"] .p2 { animation: p12draw 320ms var(--ez-out) 2900ms both; }
#p12.go[data-s="9"] .q2 { animation: p12fade 140ms linear 3200ms both; }
#p12.go[data-s="9"] .c3 { animation: p12fade 140ms linear 3330ms both; }
#p12.go[data-s="9"] .p3 { animation: p12draw 300ms var(--ez-out) 3350ms both; }
#p12.go[data-s="9"] .q3 { animation: p12fade 140ms linear 3630ms both; }
#p12.go[data-s="9"] .tap { animation: p12tap 700ms var(--ez-out) 3650ms both; }
#p12.go[data-s="9"] .phn img { animation: p12fade 380ms linear 3800ms both; }
#p12.go[data-s="9"] .okst { animation: p12pop 420ms cubic-bezier(.3,1.4,.5,1) 4100ms both; }
`;

  Deck.page({
    id: 'p12', mod: 2, short: '四步法', title: '四步法：键盘试音盒 1.0', states: 11, lift: [0, 0, 35, 35, 35, 0, 35, 0, 0, 0, 0], fit: [.9, .88, 1, 1, 1, .86, 1, .86, .86, .86, .94], theme: 'ink',
    steps: ['试音盒', '拆三层', '想清楚', '做出来', '改到满意', 'HTML', '存好', 'Git', 'GitHub', '上线', '加功能'],
    html: H_PV + H_CHAIN + H_SH1 + H_SH2,
    css: CSS1 + CSS2,
    mount(root, api) {
      const $ = (s) => root.querySelector(s), $$ = (s) => Array.from(root.querySelectorAll(s));
      const sg = $('.sg'), sh1 = $('.sh1'), sh2 = $('.sh2'), opn = $('.opn'), lk = $$('.bt.lk');
      // 层的那几行挂在第 lyAt 拍下面：按真实排版量出那一拍离面板内容左边多远（字体加载完再量一次）
      const lyInd = () => $$('.cd-ly[data-lyat]').forEach((ly) => {
        const bts = ly.parentElement.querySelector('.bts'), b = bts && bts.querySelectorAll('.bt')[+ly.dataset.lyat];
        if (b) ly.style.setProperty('--ind', `${b.offsetLeft - bts.offsetLeft}px`);
      });
      lyInd(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(lyInd);
      let zoom = false;
      const setZoom = (v) => { zoom = !!v; root.classList.toggle('zoom', zoom); };
      $$('.tk-pv').forEach((b) => b.addEventListener('click', () => setZoom(true)));
      $('.zm-bd').addEventListener('click', () => setZoom(false));
      $('.zm-x').addEventListener('click', () => setZoom(false));
      // 弹窗从被点的那一块放大出来：原点 = 那一块的中心，按排版位置算（offset*，不受卡片当时缩放的影响）
      const ctr = (el) => { let x = el.offsetWidth / 2, y = el.offsetHeight / 2; for (let n = el; n && n !== sh1.offsetParent; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; } return [x, y]; };
      const origin = (sh, el) => { if (!el) return; const [x, y] = ctr(el); sh.style.setProperty('--ox', Math.round(x - sh.offsetLeft) + 'px'); sh.style.setProperty('--oy', Math.round(y - sh.offsetTop) + 'px'); };
      const place = () => { origin(sh1, opn); origin(sh2, lk[0]); };
      place();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
      $$('[data-go]').forEach((b) => b.addEventListener('click', () => { if (b.classList.contains('lk')) origin(sh2, b); api.set(+b.dataset.go); }));
      $$('.nd').forEach((b) => b.addEventListener('click', () => api.set(+b.dataset.to)));
      $$('.vn').forEach((b) => b.addEventListener('click', () => { sg.dataset.v = b.dataset.v; }));
      return {
        on(s, o) {
          root.classList.toggle('go', o.dir > 0 && !o.instant && !api.reduced && s >= o.prev);
          if (zoom) setZoom(false);
          if (s === 7 && o.prev !== 7) sg.dataset.v = '3';
          if (s <= 6) origin(sh2, lk[0]);
        },
        leave() { setZoom(false); },
        esc(s) {
          if (zoom) { setZoom(false); return undefined; }
          if (s === 5) return 4;
          if (s >= 7 && s <= 9) return 10;
          return undefined;
        },
      };
    },
  });
})();
