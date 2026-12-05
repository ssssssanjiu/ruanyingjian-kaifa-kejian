/* P10 三个部分。黑底主题（ink，v12 试点页）。按内容稿 §10.6：先回顾 AI 能做什么，再用一部手机把软件拆成三块、把能力落进每一块，最后翻到这个 App 的幕后，看三块各在哪里（v13：餐厅比喻换掉了，讲师觉得不恰当，点餐 App 再比成餐厅等于绕回原地）。
   S0 回顾：「回顾：AI 可以做什么？」，五个词块（细框 + 黄色线描小图标）依次弹出。版式照着开场 P03「还记得它们吗？」：居中一句问话，下面一排五个。
   S1 视觉：五个词块缩小，排到左上方一排（右对齐到左列的 CR）；生视频、生音乐变暗，留在上面。右边一部手机（黑机身、半透明纸白描边），
      深色模式的点餐 App 界面一块一块画出来；左边出「视觉｜前端」卡（细框，卡里留一个虚线空位），「生图」从顶上落下来（S 形路线，520ms），落进空位；落稳以后，顶上那排把它空出来的位置收拢。
   S2 交互：「交互｜前后端联调」卡进来，「回答问题」飞下来、飞到一半变成「逻辑推理」，落进卡里；接着手指依次点 选菜 → 加入 → 下单，界面跟着反应，下面三格小流程一格格亮。
   S3 数据：「数据｜后端（含数据库）」卡进来，「生文本」飞到一半变成「编程」落进卡里；接着手指点「我的订单」翻页，往下一拉刷新，订单都还在；「刷新也还在」下面刷一道黄线。
   左边一列（卡、小流程、刷新也还在）始终整组上下居中：每来一张新卡，前面的卡往上让（引擎 FLIP）。落进卡里的能力词块跟着卡走。
   S1–S3 这一整组（顶上那排、左边一列、手机）左右居中：S2、S3 的外框中线落在 x 800 附近，S1 因为顶上那排更长，外框略偏左、分量略偏右。
   S4 幕后：手机和顶部两个暗词块退场；三张卡飞到上方一排，卡里的能力词块淡出（这一步只讲三块各在哪里），框收成只框「字 + 章」；下面描出这个点餐 App 的幕后（纸白线描）：手机和网页｜网络（一条发过去、一条传回来）｜服务器（带一把锁）和数据库，每张卡一根竖线接一个括号，括住对应区域；图里循环演一单：点「下单」→ 单子发进服务器 → 存进数据库 → 一个勾传回手机。
   S5 没有它：竖线收起，卡和图之间依次冒出四个细框气泡（不压图），冒哪个，哪块区域短暂变淡。
   App 里只用内容稿里的字（菜单、加入、下单、我的订单），菜名、价格都用灰条代替，不带品牌。
   App 是深色模式：深色屏幕、纸白字和线描、细分隔线，不用白卡；黄色只给当前分类、当前标签、下单 / 加入按钮和勾。
   详情面板和「下单成功」弹窗出来时压暗整块屏幕（连底栏）；弹窗左右盖满两行菜，不露半截按钮。往回翻一律直接到位。 */
(() => {
  /* ---------- 版面（画布坐标） ---------- */
  const PX = 920, PY = 190, PW = 300, PH = 620;                  // 手机机身（S1–S3 整组左右居中后的位置）
  const IX = PX + 16, IY = PY + 16;                              // 屏幕内框左上角，内框 268×588
  const CR = 820;                                                // 左边一列右对齐到这里，和手机隔 100
  const KH = 68;                                                 // 三张卡的高（宽度随内容）
  const KT = [[466, 358, 250], [512, 512, 404], [622, 622, 622]];  // 每张卡在 S1 / S2 / S3 的顶：已出的卡整组在 y 500 上下居中，新卡一来，旧卡往上让
  const KX3 = [420, 800, 1220], KT3 = 166;                       // S4 以后：卡片中心 x（各自落在 手机和网页 / 网络 / 服务器和数据库 的括号上）、顶
  const FLOW_T = [596, 488], NOTE_T = 706;                       // 三格小流程（S2 / S3）、「刷新也还在」的顶
  const ROW_T = 164;                                             // S1–S3 顶部那排词块的顶
  const OY = -16;                                                // 幕后那张图整体上移（图里的坐标不变）
  // 手指点的位置（屏幕坐标）
  const TAP = { dish: [120, 283], add: [134, 484], order: [207, 482], tab: [201, 556], pull0: [134, 214], pull1: [134, 274], bag: [44, 482] };

  /* ---------- AI 能力词块 ---------- */
  const AB = [['回答问题', 'qa'], ['生文本', 'txt'], ['生图', 'img'], ['生视频', 'vid'], ['生音乐', 'mus']];
  // 卡 k 用到的能力：从顶部第几个词块飞下来，落地时是什么字（飞到一半换）
  const LAND = [[2, '生图', 'img'], [0, '逻辑推理', 'logic'], [1, '编程', 'code']];
  const FLY = 520, FT = [900, 580, 580], K4 = 80;                         // 飞行时长；S1 / S2 / S3 起飞时刻（等卡片进场站稳）
  const HO = 620;                                                // S2、S3 手指那段整体往后挪，让词块先落
  // 线描小图标（24 格，描边 2，圆头）：问答气泡、几行字、图片、视频、音符、分叉（推理）、尖括号（编程）
  const GL = {
    qa: '<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7.5L7 20.5V17H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/><path d="M8 11h.01M12 11h.01M16 11h.01"/>',
    txt: '<path d="M4 5.5h16M4 10h16M4 14.5h16M4 19h9"/>',
    img: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.6" cy="9.4" r="1.7"/><path d="M3.8 17.6l5-4.8 3.8 3.6 2.6-2.4 5 4.4"/>',
    vid: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path class="f" d="M10.2 9.2v5.6l4.6-2.8Z"/>',
    mus: '<path d="M9 17.6V6.4l10-2.2v11.2"/><circle cx="6.6" cy="17.6" r="2.4"/><circle cx="16.6" cy="15.4" r="2.4"/>',
    logic: '<circle cx="5.5" cy="12" r="2.2"/><circle cx="18.5" cy="5.5" r="2.2"/><circle cx="18.5" cy="18.5" r="2.2"/><path d="M7.7 12H11M11 12c0-4.4 2.4-6.5 5.3-6.5M11 12c0 4.4 2.4 6.5 5.3 6.5"/>',
    code: '<path d="M8.5 7.5 4 12l4.5 4.5M15.5 7.5 20 12l-4.5 4.5M13.4 5.5l-2.8 13"/>',
  };
  const chip = (t, g, cls = '') => `<span class="ach${cls ? ' ' + cls : ''}"><svg class="gl" viewBox="0 0 24 24" aria-hidden="true">${GL[g]}</svg><b>${t}</b></span>`;

  /* ---------- 小工具 ---------- */
  const rr = (x, y, w, h, r) => `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
  const L = (d) => `<path class="ln" pathLength="1" d="${d}"/>`;
  const O = (cx, cy, r) => `<circle class="ln" pathLength="1" cx="${cx}" cy="${cy}" r="${r}"/>`;
  const DOT = (cx, cy, r = 2.6) => `<circle class="fd" cx="${cx}" cy="${cy}" r="${r}"/>`;
  // 三次贝塞尔取点 + 缓入缓出，用来把循环动画的路线写成密集的关键帧（只动 transform）
  const bz = (P, u) => { const v = 1 - u; return [0, 1].map((i) => v * v * v * P[0][i] + 3 * v * v * u * P[1][i] + 3 * v * u * u * P[2][i] + u * u * u * P[3][i]); };
  const eio = (u) => (u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
  const track = (name, stops, legs) => {
    const all = stops.map((s) => s.slice());
    legs.forEach(([t0, t1, P]) => { for (let n = 1; n < 16; n++) { const u = n / 16, [x, y] = bz(P, eio(u)); all.push([t0 + (t1 - t0) * u, x, y, 1, 1]); } });
    all.sort((a, b) => a[0] - b[0]);
    return `@keyframes ${name} {\n${all.map(([t, x, y, s, o]) => `  ${+t.toFixed(2)}% { opacity: ${o}; transform: translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${s}); }`).join('\n')}\n}`;
  };

  /* ---------- S4 幕后：同一个点餐 App 背后是什么（画布坐标；描边 2，圆头圆角，一律线描）----------
     左：手机和网页（前端）｜中：网络，一条发过去、一条传回来（前后端联调）｜右：服务器（带一把锁 = 权限）+ 数据库（后端） */
  const FLOOR = 788;
  const shell = L(`M72 ${FLOOR}H1528`);
  const fe =
    // 手机：机身、屏幕、顶栏、三行菜（方块 + 两道灰条 + 加入的小圆）、底部「下单」按钮
    L(rr(170, 448, 170, 330, 26)) + L(rr(182, 460, 146, 306, 16)) + L('M198 490H312') +
    [512, 562, 612].map((y) => L(rr(198, y, 32, 32, 7)) + L(`M242 ${y + 10}H296M242 ${y + 22}H278`) + O(312, y + 16, 6)).join('') +
    L(rr(198, 690, 114, 44, 12)) +
    // 网页：浏览器窗口、地址栏三个点、四格菜、一个按钮
    L(rr(400, 480, 232, 186, 14)) + L('M400 512H632') + DOT(418, 496) + DOT(432, 496) + DOT(446, 496) +
    L(rr(418, 530, 90, 58, 8)) + L(rr(524, 530, 90, 58, 8)) + L(rr(418, 600, 90, 46, 8)) + L(rr(524, 600, 90, 46, 8));
  const net =
    // 一朵云（互联网）+ 上面一条往右发、下面一条往左传回
    L('M772 498H828A16 16 0 0 0 826 466A22 22 0 0 0 784 460A18 18 0 0 0 772 498Z') +
    L('M706 584H886') + L('M872 572L888 584L872 596') +
    L('M894 650H714') + L('M728 638L712 650L728 662');
  const srv =
    // 服务器机柜：三层，每层左边两盏灯、右边两道槽；右上角一把锁（权限）
    L(rr(990, 452, 184, 324, 14)) +
    [472, 566, 660].map((y) => L(rr(1006, y, 152, 78, 9)) + O(1026, y + 39, 5) + O(1044, y + 39, 5) + L(`M1064 ${y + 32}H1140M1064 ${y + 48}H1124`)).join('') +
    `<path class="bgf" d="${rr(1142, 428, 56, 52, 10)}"/>` + L(rr(1150, 444, 40, 32, 7)) + L('M1158 444V436A12 12 0 0 1 1182 436V444') + DOT(1170, 460, 3.2) +
    // 服务器 ↔ 数据库
    L('M1174 612H1262');
  const db =
    // 数据库：一个圆柱，三圈；每圈里一道已有的记录
    `<ellipse class="ln" pathLength="1" cx="1360" cy="488" rx="96" ry="24"/>` +
    L('M1264 488V746M1456 488V746') + L('M1264 746A96 24 0 0 0 1456 746') + L('M1264 574A96 24 0 0 0 1456 574') + L('M1264 660A96 24 0 0 0 1456 660') +
    L('M1300 540H1400M1300 626H1380');
  // 会动的东西（黄色块）：一张单子、服务器亮灯、一个光点、数据库新记的一笔、一个「成功」的勾
  const movers = `
<g class="mv tk"><path class="bd" d="${rr(-12, -15, 24, 30, 4)}"/><path class="tx" d="M-6 -6H6M-6 1H6M-6 8H2"/></g>
<path class="mv boxg" d="M1031 605a5 5 0 1 0-10 0a5 5 0 1 0 10 0M1049 605a5 5 0 1 0-10 0a5 5 0 1 0 10 0"/>
<g class="mv chk"><circle r="7"/></g>
<path class="mv ink" pathLength="1" d="M1300 712H1416"/>
<g class="mv dish"><circle class="bd" r="17"/><path class="ck" d="M-7.5 0.5L-2 6L8 -5"/></g>
<path class="mv btn" d="${rr(198, 690, 114, 44, 12)}"/>`;
  // 循环路线（8 秒一圈，百分比）：单子 手机「下单」→ 上面那条线 → 服务器；光点 服务器 → 数据库；勾 服务器 → 下面那条线 → 手机屏幕
  const A = [255, 712], W = [706, 584], S1 = [1000, 584], K = [1174, 612], B = [1262, 612], D0 = [990, 650], W2 = [714, 650], T = [255, 610];
  const loops = [
    track('p10tk', [[0, ...A, .4, 0], [4, ...A, 1, 1], [22, ...W, 1, 1], [34, ...S1, 1, 1], [37, ...S1, .6, 0], [100, ...S1, .6, 0]],
      [[4, 22, [A, [300, 600], [560, 584], W]], [22, 34, [W, [800, 584], [900, 584], S1]]]),
    track('p10chk', [[0, ...K, 1, 0], [40, ...K, 1, 0], [42, ...K, 1, 1], [52, ...B, 1, 1], [55, ...B, 1, 0], [100, ...B, 1, 0]],
      [[42, 52, [K, [1200, 612], [1236, 612], B]]]),
    track('p10dish', [[0, ...D0, .5, 0], [62, ...D0, .5, 0], [65, ...D0, 1, 1], [76, ...W2, 1, 1], [88, ...T, 1.3, 1], [94, ...T, 1.3, 1], [98, ...T, 1.3, 0], [100, ...T, 1.3, 0]],
      [[65, 76, [D0, [900, 650], [800, 650], W2]], [76, 88, [W2, [560, 650], [330, 640], T]]]),
  ].join('\n');
  const labels = [['手机和网页', 405], ['网络', 800], ['服务器', 1082], ['数据库', 1360]]
    .map(([t, x]) => `<text class="rl" x="${x}" y="826">${t}</text>`).join('');
  const items = [['下单', 255, 720], ['发过去', 796, 560], ['传回来', 804, 694]]
    .map(([t, x, y]) => `<text class="il${t === '下单' ? ' ib' : ''}" x="${x}" y="${y}">${t}</text>`).join('');
  // 三张卡 → 区域：卡片下面一根竖线（顶端一个圆点），落到括号上，括号从落点往两边长，括住对应区域（画布坐标）。S5 竖线收起，括号留着
  const ST = KT3 + KH + 12, BY = 384, TK = 396;
  const BR = [[108, 664], [690, 910], [960, 1492]];
  const links = BR.map(([a, b], i) => {
    const c = KX3[i], d = 860 + i * 120;
    return `<path class="lk lk-s" pathLength="1" style="--d:${d}ms" d="M${c} ${ST}V${BY}"/>` +
      `<path class="lk lk-b" pathLength="1" style="--d:${d + 260}ms" d="M${c} ${BY}H${a}V${TK}"/>` +
      `<path class="lk lk-b" pathLength="1" style="--d:${d + 260}ms" d="M${c} ${BY}H${b}V${TK}"/>` +
      `<circle class="lkd" style="--d:${d}ms" cx="${c}" cy="${ST}" r="4.5"/>`;
  }).join('');
  const rest = `
<svg class="rest" viewBox="0 0 1600 900" width="1600" height="900" aria-hidden="true">
  <g class="lks">${links}</g>
  <g transform="translate(0 ${OY})">
    <g class="shell" style="--d:0ms">${shell}</g>
    <g class="rg r-fe" style="--d:120ms">${fe}${items}</g>
    <g class="rg r-net" style="--d:200ms">${net}</g>
    <g class="rg r-srv" style="--d:280ms">${srv}</g>
    <g class="rg r-db" style="--d:360ms">${db}</g>
    <g class="rls">${labels}</g>
    <g class="mvs">${movers}</g>
  </g>
</svg>`;
  // S5：四个细框气泡，排在卡片和图之间（不压图），尾巴朝下指向各自的区域；从左到右依次冒出
  const BUB = [
    { t: '没法用', x: 405, r: 'fe' },
    { t: '点了没反应', x: 800, r: 'net' },
    { t: '每个人只能看到<br>自己那一份', x: 1082, r: 'srv' },
    { t: '一刷新，<br>填的东西就没了', x: 1360, r: 'db' },
  ];
  const BUBT = 700, BUBB = 366;   // 气泡间隔；气泡底边
  const bubbles = BUB.map((b, i) => `<div class="bub fx-pop" data-in="5" style="left:${b.x}px;bottom:${900 - BUBB}px;transition-delay:${i * BUBT + 150}ms"><p>${b.t}</p></div>`).join('');

  /* ---------- 手机里的点餐 App（屏幕坐标：内框左上角为原点，268×588） ---------- */
  const sv = (vb, inner, cls = '') => `<svg class="${cls}" viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const bar = (x, y, w, h, c) => `<i class="gb ${c}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></i>`;
  const FOOD = {   // 72 格线描，黄的是吃的：一碗面、一盘饺子、一杯奶茶
    noodle: '<path d="M18 33C20 26 24 26 26 33S32 40 34 33S40 26 42 33S48 40 50 33"/><path d="M44 8L58 30M50 6L62 26"/><path class="y" d="M12 34H60A24 22 0 0 1 12 34Z"/><path d="M30 56V60H42V56"/>',
    dumpling: '<ellipse cx="36" cy="53" rx="29" ry="7"/><path class="y" d="M11 50A13 13 0 0 1 37 50Z"/><path d="M18 43.5L20 46.5M24 40V44M30 43.5L28 46.5"/><path class="y" d="M35 50A13 13 0 0 1 61 50Z"/><path d="M42 43.5L44 46.5M48 40V44M54 43.5L52 46.5"/><path d="M30 28C27 24 33 22 30 18M42 28C39 24 45 22 42 18"/>',
    drink: '<path class="y" d="M25.6 32H46.4L43.8 62H28.2Z"/><path d="M23 18L28 62H44L49 18"/><path d="M21 18H51"/><path d="M39 18L45 5H53"/><circle class="dk" cx="31.5" cy="55" r="2.2"/><circle class="dk" cx="38" cy="57" r="2.2"/><circle class="dk" cx="36" cy="50" r="2.2"/>',
  };
  const CHK = (c) => sv('0 0 30 30', `<circle class="${c}" cx="15" cy="15" r="13.5"/><path d="M9.5 15.5L13.5 19.5L21 11"/>`);
  const PLUS = sv('0 0 30 30', '<circle class="w" cx="15" cy="15" r="13.5"/><path d="M15 9.5V20.5M9.5 15H20.5"/>');
  const REFRESH = '<path d="M22.5 14A8.5 8.5 0 1 1 20 8"/><path d="M21 3.5V8.5H16"/>';
  const dish = (k, y, b, food) => `
    <div class="u dc${k === 1 ? ' d-sel' : ''}${k === 2 ? ' d-last' : ''}" data-in="1" style="top:${y}px;--b:${b}"><i class="im">${sv('0 0 72 72', FOOD[food])}</i>${bar(94, 17, 78, 11, 'k')}${bar(94, 38, 104, 8, 'g')}${bar(94, 60, 40, 11, 'm')}<i class="add">${PLUS}${k === 1 ? `<i class="added">${CHK('y')}</i>` : ''}</i>${k === 1 ? '<i class="tint"></i>' : ''}</div>`;
  const ORD = ['dumpling', 'drink', 'noodle', 'dumpling'];   // 我的订单：最上面是刚下的那一单
  const screen = `
<div class="ascr">
  <div class="u stat" data-in="1" style="--b:0"><i class="tm"></i><i class="bat"><i></i></i></div>
  <div class="pm">
    <b class="u ttl" data-in="1" style="--b:1">菜单</b>
    <div class="u cats" data-in="1" style="--b:2"><i class="c0"></i><i class="c1"></i><i class="c2"></i></div>
    ${dish(0, 136, 3, 'noodle')}${dish(1, 238, 4, 'dumpling')}${dish(2, 340, 5, 'drink')}
    <div class="u cart" data-in="1" style="--b:6">${sv('0 0 28 28', '<path d="M6 10H22L20.5 24H7.5Z"/><path d="M10.5 10V8.5A3.5 3.5 0 0 1 17.5 8.5V10"/>', 'bag')}<i class="bdg"></i><i class="tot"></i><b class="go">下单</b></div>
  </div>
  <div class="po">
    <b class="ttl">我的订单</b>
    <i class="av">${sv('0 0 34 34', '<circle class="w" cx="17" cy="13.5" r="5.5"/><path class="w" d="M6.5 31C7.5 23.5 11.5 20.5 17 20.5S26.5 23.5 27.5 31"/>')}</i>
    ${sv('0 0 28 28', REFRESH, 'spin')}
    <div class="olist">${ORD.map((f, i) => `<div class="oc" style="top:${100 + i * 92}px"><i class="im">${sv('0 0 72 72', FOOD[f])}</i>${bar(80, 15, 70, 10, 'k')}${bar(80, 34, 96, 8, 'g')}${bar(80, 53, 36, 10, 'm')}<i class="ck">${CHK(i ? 'w' : 'y')}</i></div>`).join('')}</div>
  </div>
  <div class="u tbar" data-in="1" style="--b:7"><span style="left:67px">菜单</span><span style="left:201px">我的订单</span><i class="tul"></i></div>
  <i class="bdp"></i>
  <div class="sh"><i class="hdl"></i><i class="im big">${sv('0 0 72 72', FOOD.dumpling)}</i>${bar(74, 140, 120, 13, 'k')}${bar(50, 166, 168, 9, 'g')}${bar(70, 183, 128, 9, 'g')}<b class="addb">加入</b></div>
  <div class="okm"><i class="okc">${sv('0 0 76 76', '<circle class="y" cx="38" cy="38" r="35"/><path d="M23 39.5L33.5 50L54 28" stroke-width="4"/>')}</i>${bar(58, 125, 116, 12, 'k')}${bar(74, 149, 84, 9, 'g')}</div>
  <i class="tok"></i>
  ${['dish', 'add', 'order', 'tab', 'pull0'].map((k) => `<i class="rp" data-r="${k}" style="left:${TAP[k][0] - 30}px;top:${TAP[k][1] - 30}px"></i>`).join('')}
  <i class="isl"></i>
</div>`;
  // 手：白底黑描边，食指尖 (30, 7) 是点的位置（手大多时候在亮色屏幕上，照纸面的画法）
  const HAND = 'M20 72V17A10 10 0 0 1 40 17V54A9 9 0 0 1 58 54V60A9 9 0 0 1 76 62V66A8 8 0 0 1 92 68V94C92 112 80 124 62 124H46C36 124 29 118 24 110L9 90A9 9 0 0 1 22 78Z';
  const phone = `
<div class="mph" data-in="1" data-out="4"><i class="mph-b"></i><i class="mph-k" style="top:112px"></i><i class="mph-k" style="top:168px"></i>${screen}</div>
<svg class="hand" viewBox="0 0 100 132" width="100" height="132" aria-hidden="true"><path class="hs" d="${HAND}" transform="translate(4 4)"/><path class="hb" d="${HAND}"/><path class="hc" d="M40 54V66M58 60V70M76 66V74"/></svg>`;

  /* ---------- S0 回顾 + 能力词块 ---------- */
  const ask = '<p class="rv" data-in="0" data-out="1"><b class="rv-k">回顾</b><span class="rv-q">AI 可以做什么？</span></p>';
  const row = `<div class="abr">${AB.map(([t, g], a) => `<div class="ab fl fx-pop" data-a="${a}" data-in="0"${a >= 3 ? ' data-out="4"' : ''} style="--i:${a}">${chip(t, g)}</div>`).join('')}</div>`;
  // 飞的那块：起飞时顶上那块藏起来，由它接着飞；落地时卡里那块出现，它再藏起来。要换字的带两块，飞到一半交叉换
  const flyers = LAND.map(([a, t, g], k) => `<div class="fly" data-f="${k}" aria-hidden="true">${chip(AB[a][0], AB[a][1], 'fo')}${t !== AB[a][0] ? chip(t, g, 'fn') : ''}</div>`).join('');

  /* ---------- 左边一列：三张卡（能力空位 + 字 + 开发里的叫法）、三格小流程、「刷新也还在」 ---------- */
  const KC = [['视觉', '前端'], ['交互', '前后端联调'], ['数据', '后端<small>（含数据库）</small>']];
  const cards = KC.map(([w, d], k) => `<div class="kc fl" data-k="${k}" data-in="${k + 1}" data-dur="760" data-arc><div class="kin"><span class="slot">${chip(LAND[k][1], LAND[k][2], 'ab-d')}</span><b class="kt">${w}</b><span class="dev fx-stamp" data-in="${k + 1}">${d}</span></div></div>`).join('');
  const ARROW = sv('0 0 34 20', '<path d="M3 10H30M24 4L30 10L24 16"/>', 'fa');
  const flow = `<div class="flow fl" data-in="2" data-out="4" data-dur="760">${['选菜', '加入', '下单'].map((t) => `<span class="fc"><b>${t}</b><i class="hl"><b>${t}</b></i></span>`).join(ARROW)}</div>`;
  const note = `<div class="note" data-in="3" data-out="4">${sv('0 0 28 28', REFRESH, 'rf')}<span class="nt"><i class="hl"></i>刷新也还在</span></div>`;

  const css = `
/* ---------- S0 回顾：居中一句问话，下面一排五个词块（和开场 P03「还记得它们吗？」同一个版式） ---------- */
#p10 .rv { position: absolute; left: 0; right: 0; top: 372px; margin: 0; display: flex; align-items: center; justify-content: center; gap: 20px; }
#p10 .rv-k { height: 44px; padding: 0 14px; border-radius: 8px; background: var(--yel); color: var(--blk); font-size: 24px; font-weight: 600; letter-spacing: .08em; display: inline-flex; align-items: center; }
#p10 .rv-q { font-size: 48px; line-height: 1.2; font-weight: 600; -webkit-text-stroke: .015em currentColor; white-space: nowrap; }

/* 词块：细框（1.5px 半透明纸白）+ 黄色线描小图标 + 纸白字。S0 34px 一排居中；S1 以后 20px，排到左上方，右对齐到左列的 CR。飞走的那块落稳以后收拢（.gone） */
#p10 .abr { position: absolute; left: 0; right: 0; top: 494px; display: flex; justify-content: center; gap: .7em; font-size: 34px; }
#p10.s1 .abr { left: auto; right: ${1600 - CR}px; top: ${ROW_T}px; font-size: 20px; }
#p10 .ach { display: inline-flex; align-items: center; gap: .32em; height: 1.8em; padding: 0 .72em 0 .56em; border-radius: .42em; border: 1.5px solid var(--line-2); background: var(--blk); color: var(--fg); font-weight: 600; line-height: 1; white-space: nowrap; }
#p10 .abr .ach { border-width: 2px; }
#p10.s1 .abr .ach { border-width: 1.5px; }
#p10 .ach b { font-weight: inherit; }
#p10 .ach .gl { flex: none; width: 1.1em; height: 1.1em; fill: none; stroke: var(--yel); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
#p10 .ach .gl .f { fill: var(--yel); }
#p10 .ab { position: relative; }
#p10 .ab.gone { display: none; }
/* S1 起：生视频、生音乐变暗，留在上面（做软件暂时用不上）；S4 和别的一起退场 */
#p10.s1 .ab.on[data-a="3"], #p10.s1 .ab.on[data-a="4"] { opacity: .34; transition: opacity 420ms var(--ez) 560ms; }
/* 飞走的那块：起飞那一刻藏起来（往前一步步走时等到起飞，跳着走或倒回时直接藏） */
#p10.s1 .ab[data-a="2"], #p10.s2 .ab[data-a="0"], #p10.s3 .ab[data-a="1"] { opacity: 0; transition: opacity 60ms linear; }
#p10.p10-fly[data-s="1"] .ab[data-a="2"] { transition-delay: ${FT[0]}ms; }
#p10.p10-fly[data-s="2"] .ab[data-a="0"] { transition-delay: ${FT[1]}ms; }
#p10.p10-fly[data-s="3"] .ab[data-a="1"] { transition-delay: ${FT[2]}ms; }
#p10 .fly { position: absolute; left: 0; top: 0; z-index: 6; font-size: 20px; opacity: 0; pointer-events: none; }
#p10 .fly .ach { position: absolute; left: 0; top: 0; transform: translate(-50%, -50%); }
#p10 .fly .fn { opacity: 0; }

/* ---------- 左边一列：三张细框卡（去掉底色和投影），卡里：能力空位（虚线）+ 字 + 黄色的章；S4 以后飞到上方一排，各自对准幕后图里的区域 ---------- */
#p10 .kc { position: absolute; right: ${1600 - CR}px; height: ${KH}px; z-index: 3; transition-duration: 560ms; transition-timing-function: var(--ez-out); }
/* 外层只管位置（引擎 FLIP 只做平移，卡的宽度不变，字不会被拉扁）。框画在里层的两个伪元素上：
   S1–S3 用宽框（连能力词块一起框住）；S4 以后能力词块淡出，换成只框「字 + 章」的窄框，里层往左挪半个空位，看得见的那块仍然对准 KX3。
   --cut = 空位右边 + 间距 − 窄框左内边距，由脚本量出来 */
#p10 .kin { position: relative; height: 100%; display: flex; align-items: center; gap: 14px; padding: 0 20px 0 15px; transition: translate 760ms var(--ez-out); }
#p10 .kin::before, #p10 .kin::after { content: ''; position: absolute; top: 0; bottom: 0; right: 0; border: 1.5px solid var(--line-2); border-radius: 16px; pointer-events: none; transition: opacity 420ms var(--ez); }
#p10 .kin::before { left: 0; }
#p10 .kin::after { left: var(--cut, 0px); opacity: 0; }
#p10.s4 .kin { translate: calc(var(--cut, 0px) / -2) 0; }
#p10.s4 .kin::before { opacity: 0; }
#p10.s4 .kin::after { opacity: 1; }
#p10.s4 .slot { opacity: 0; }
#p10 .kc:not(.on) { translate: -48px 0; }
#p10 .kc .kt { font-size: 36px; line-height: 1; font-weight: 600; -webkit-text-stroke: .014em currentColor; white-space: nowrap; }
#p10 .kc .dev { height: 40px; padding: 0 14px; border-radius: 9px; background: var(--yel); color: var(--blk); font-size: 22px; font-weight: 600;
  display: flex; align-items: center; white-space: nowrap; rotate: -3deg; transition-delay: 380ms; }
#p10 .kc .dev small { font-size: inherit; font-weight: 500; }
#p10 .kc[data-k="0"] { transition-delay: 250ms; }
#p10 .kc[data-k="0"] .dev { transition-delay: 680ms; }
#p10 .slot { position: relative; flex: none; display: inline-flex; font-size: 20px; transition: opacity 260ms var(--ez); }
#p10 .slot::before { content: ''; position: absolute; inset: 0; border: 1.5px dashed var(--line-2); border-radius: .42em; }
#p10 .ab-d { position: relative; opacity: 0; transition: opacity 200ms var(--ez); }
#p10.s1 .kc[data-k="0"] .ab-d, #p10.s2 .kc[data-k="1"] .ab-d, #p10.s3 .kc[data-k="2"] .ab-d { opacity: 1; }
${FT.map((t, k) => `#p10.p10-fly[data-s="${k + 1}"] .kc[data-k="${k}"] .ab-d { transition: opacity 40ms linear ${t + FLY - 40}ms; }`).join('\n')}
${[0, 1, 2].map((k) => `#p10 .kc[data-k="${k}"] { top: ${KT[k][0]}px; }
#p10.s2 .kc[data-k="${k}"] { top: ${KT[k][1]}px; }
#p10.s3 .kc[data-k="${k}"] { top: ${KT[k][2]}px; }
#p10.s4 .kc[data-k="${k}"] { right: auto; left: ${KX3[k]}px; top: ${KT3}px; transform: translateX(-50%); }`).join('\n')}
#p10 .flow, #p10 .note { position: absolute; right: ${1600 - CR}px; display: flex; align-items: center; z-index: 3; transition-duration: 420ms; transition-delay: 140ms; }
#p10 .flow { top: ${FLOW_T[0]}px; gap: 6px; }
#p10.s3 .flow { top: ${FLOW_T[1]}px; }
#p10 .note { top: ${NOTE_T}px; gap: 12px; }
#p10 .flow:not(.on), #p10 .note:not(.on) { translate: -32px 0; }
#p10 .flow.off, #p10 .note.off { translate: 0 0; transition-delay: 0s; transition-duration: 160ms; }
/* S3 → S4 三张卡依次起飞（视觉、交互、数据各晚 K4）：卡里换框、词块淡出也跟着各自的卡晚走 */
${[1, 2].map((k) => `#p10.p10-k4 .kc[data-k="${k}"] { --kd: ${k * K4}ms; }`).join('\n')}
#p10.p10-k4 .kin, #p10.p10-k4 .kin::before, #p10.p10-k4 .kin::after, #p10.p10-k4 .slot { transition-delay: var(--kd, 0s); }
/* 从幕后往回翻：数据卡往下落要穿过小流程那一行，小流程和「刷新也还在」等它落过去再出来（压过引擎 .back 的零延时） */
#p10.back.p10-rb .flow, #p10.back.p10-rb .note { transition-delay: 360ms !important; }
/* 三格小流程：细框纸白字；亮起时盖一层纸白底墨黑字（只动 opacity）。黄留给三张卡上的章，这里不再加黄 */
#p10 .fc { position: relative; height: 46px; padding: 0 14px; display: flex; align-items: center; border: 1.5px solid var(--line-2); border-radius: 12px; font-size: 26px; font-weight: 600; }
#p10 .fc b { font-weight: inherit; }
#p10 .fc .hl { position: absolute; inset: -1.5px; border-radius: 12px; background: var(--paper); color: var(--blk); font-style: normal; display: flex; align-items: center; justify-content: center; opacity: 0; }
#p10 .fa { width: 34px; height: 20px; stroke-width: 2.5; transform-origin: 0 50%; transform: scaleX(0); opacity: 0; }
#p10.s2 .fc .hl { opacity: 1; }
#p10.s2 .fa { transform: none; opacity: 1; }
#p10 .note .rf { width: 34px; height: 34px; stroke-width: 2.4; }
#p10 .nt { position: relative; font-size: 30px; line-height: 40px; font-weight: 600; white-space: nowrap; }
/* 黑底上的记号笔：不垫在字后面，改成字下面一道黄色粗下划线，从左往右刷出来 */
#p10 .nt .hl { position: absolute; left: -.04em; right: -.04em; bottom: -.14em; height: .16em; border-radius: 2px; background: var(--yel); transform-origin: 0 50%; transform: scaleX(0); }
#p10.s3 .nt .hl { transform: none; }

/* ---------- 手机：黑机身、2px 半透明纸白描边、侧键同色，不加投影。屏幕里是深色模式的 App ----------
   屏幕深灰 --scr；浮起来的面（购物条、底栏、详情、弹窗）稍亮 --up；分隔线、浅块、灰条都用半透明纸白；
   字和线描纸白；黄色只给当前分类、当前标签、下单 / 加入按钮、勾。菜品行不用卡片，行和行之间一条细分隔线 */
#p10 .mph { position: absolute; left: ${PX}px; top: ${PY}px; width: ${PW}px; height: ${PH}px; z-index: 2; transition-duration: 640ms; transition-timing-function: var(--ez-out); }
#p10 .mph:not(.on) { translate: 0 56px; }
#p10 .mph.off { translate: 0 36px; scale: .94; transition-duration: 320ms; }
#p10 .mph-b { position: absolute; inset: 0; background: var(--blk); border: 2px solid rgba(244, 242, 236, .42); border-radius: 46px; }
#p10 .mph-k { position: absolute; left: -6px; width: 5px; height: 44px; border-radius: 3px 0 0 3px; background: rgba(244, 242, 236, .42); }
#p10 .ascr { --scr: #17171A; --up: #232327; --sep: rgba(244, 242, 236, .12); --fill: rgba(244, 242, 236, .07); --bar: rgba(244, 242, 236, .22); --bar-2: rgba(244, 242, 236, .46); --off: rgba(244, 242, 236, .5);
  position: absolute; left: 14px; top: 14px; width: ${PW - 28}px; height: ${PH - 28}px; border: 2px solid var(--blk); border-radius: 32px; overflow: hidden; background: var(--scr); color: var(--fg); }
#p10 .ascr svg { position: absolute; left: 0; top: 0; width: 100%; height: 100%; overflow: visible; }
#p10 .ascr .y { fill: var(--yel); }
#p10 .ascr .w { fill: none; }
#p10 .ascr .dk { fill: currentColor; stroke: none; }
/* 菜品小图：纸白线描，吃的那一块用黄线，不填色 */
#p10 .im .y { fill: none; stroke: var(--yel); }
#p10 .gb { position: absolute; border-radius: 6px; }
#p10 .gb.k { background: var(--fg); }
#p10 .gb.g { background: var(--bar); }
#p10 .gb.m { background: var(--bar-2); }
#p10 .isl { position: absolute; left: 102px; top: 10px; width: 64px; height: 20px; border-radius: 10px; background: var(--blk); z-index: 9; }
/* S1：界面一块一块落下来（状态栏 → 标题 → 分类 → 三道菜 → 购物条 → 底栏） */
#p10 .u { transition-duration: 380ms; transition-timing-function: var(--ez-out); transition-delay: calc(480ms + var(--b) * 130ms); }
#p10 .u:not(.on) { translate: 0 -12px; scale: .94; }
#p10 .stat { position: absolute; left: 0; top: 0; width: 268px; height: 40px; }
#p10 .stat .tm { position: absolute; left: 26px; top: 16px; width: 34px; height: 9px; border-radius: 5px; background: var(--fg); }
#p10 .stat .bat { position: absolute; left: 216px; top: 14px; width: 26px; height: 13px; border: 2px solid var(--fg); border-radius: 4px; }
#p10 .stat .bat i { position: absolute; left: 2px; top: 2px; width: 13px; height: 5px; border-radius: 1.5px; background: var(--fg); }
#p10 .pm, #p10 .po { position: absolute; left: 0; top: 0; width: 268px; height: 528px; }
#p10 .po { transform: translateX(100%); }
#p10.s3 .pm { transform: translateX(-100%); }
#p10.s3 .po { transform: none; }
#p10 .ttl { position: absolute; left: 20px; top: 46px; font-size: 26px; line-height: 34px; font-weight: 600; -webkit-text-stroke: .012em currentColor; white-space: nowrap; }
/* 分类：当前那个黄底，里面一道墨黑短条；其余细框 */
#p10 .cats { position: absolute; left: 20px; top: 94px; width: 206px; height: 28px; }
#p10 .cats i { position: absolute; top: 0; width: 62px; height: 28px; border-radius: 14px; border: 1.5px solid rgba(244, 242, 236, .3); }
#p10 .cats i::after { content: ''; position: absolute; left: 14px; right: 14px; top: 10px; height: 5px; border-radius: 3px; background: var(--bar); }
#p10 .cats .c0 { left: 0; background: var(--yel); border-color: var(--yel); }
#p10 .cats .c0::after { background: var(--blk); }
#p10 .cats .c1 { left: 72px; }
#p10 .cats .c2 { left: 144px; }
/* 菜品行、订单行：不画卡，行和行之间一条 1px 分隔线（落在 12px 间隙的正中） */
#p10 .dc, #p10 .oc { position: absolute; left: 14px; width: 240px; }
#p10 .dc::after, #p10 .oc::after { content: ''; position: absolute; left: 0; right: 0; bottom: -6.5px; height: 1px; background: var(--sep); }
#p10 .dc.d-last::after, #p10 .oc:last-child::after { display: none; }
#p10 .dc { height: 90px; }
#p10 .oc { height: 80px; }
#p10 .im { position: absolute; left: 8px; top: 8px; width: 72px; height: 72px; border-radius: 12px; background: var(--fill); overflow: hidden; }
#p10 .oc .im { width: 62px; height: 62px; }
#p10 .im.big { left: 74px; top: 28px; width: 120px; height: 96px; }
#p10 .add { position: absolute; right: 8px; bottom: 8px; width: 30px; height: 30px; color: rgba(244, 242, 236, .78); }
#p10 .add .added { position: absolute; inset: 0; opacity: 0; color: var(--blk); }
#p10.s2 .add .added { opacity: 1; }
/* 选中那一行：一层很淡的黄（脚本里只亮到 .18） */
#p10 .tint { position: absolute; inset: 0; border-radius: 12px; background: var(--yel); opacity: 0; }
#p10 .cart { position: absolute; left: 14px; top: 456px; width: 240px; height: 52px; border-radius: 26px; background: var(--up); }
#p10 .cart .bag { left: 16px; top: 12px; width: 28px; height: 28px; color: var(--fg); }
#p10 .bdg { position: absolute; left: 34px; top: 8px; width: 14px; height: 14px; border-radius: 50%; background: var(--yel); border: 2px solid var(--up); opacity: 0; }
#p10.s2 .bdg { opacity: 1; }
#p10 .tot { position: absolute; left: 58px; top: 22px; width: 60px; height: 9px; border-radius: 5px; background: var(--bar-2); }
#p10 .go { position: absolute; right: 6px; top: 6px; width: 82px; height: 40px; border-radius: 20px; background: var(--yel); color: var(--blk); font-size: 20px; line-height: 40px; text-align: center; font-weight: 600; }
/* 底栏：当前标签黄字 + 黄短条，另一个半透明纸白 */
#p10 .tbar { position: absolute; left: 0; top: 528px; width: 268px; height: 60px; background: var(--up); border-top: 1px solid var(--sep); }
#p10 .tbar span { position: absolute; top: 15px; transform: translateX(-50%); font-size: 20px; line-height: 24px; font-weight: 600; color: var(--off); white-space: nowrap; }
#p10 .tbar span:first-of-type, #p10.s3 .tbar span:nth-of-type(2) { color: var(--yel); }
#p10.s3 .tbar span:first-of-type { color: var(--off); }
#p10 .tul { position: absolute; left: 49px; top: 45px; width: 36px; height: 5px; border-radius: 3px; background: var(--yel); }
#p10.s3 .tul { transform: translateX(134px); }
#p10 .av { position: absolute; left: 214px; top: 46px; width: 34px; height: 34px; border-radius: 50%; border: 1.5px solid var(--off); overflow: hidden; }
#p10 .po .spin { left: 120px; top: 110px; width: 28px; height: 28px; stroke-width: 2.4; opacity: 0; }
#p10 .olist { position: absolute; left: 0; top: 0; width: 268px; height: 528px; }
/* 订单的勾：刚下的那一单黄底墨黑勾，其余纸白线描勾 */
#p10 .ck { position: absolute; right: 10px; top: 24px; width: 30px; height: 30px; color: rgba(244, 242, 236, .78); }
#p10 .oc:first-child .ck { color: var(--blk); }
#p10 .bdp { position: absolute; left: 0; top: 0; width: 268px; height: 592px; background: rgba(0, 0, 0, .62); opacity: 0; }
#p10[data-s="2"] .bdp { opacity: 1; }
#p10 .sh { position: absolute; left: 0; top: 236px; width: 268px; height: 356px; background: var(--up); border-top: 1px solid rgba(244, 242, 236, .16); border-radius: 22px 22px 0 0; opacity: 0; transform: translateY(360px); }
#p10 .hdl { position: absolute; left: 114px; top: 10px; width: 40px; height: 5px; border-radius: 3px; background: rgba(244, 242, 236, .3); }
#p10 .addb { position: absolute; left: 22px; top: 222px; width: 224px; height: 48px; border-radius: 24px; background: var(--yel); color: var(--blk); font-size: 22px; line-height: 48px; text-align: center; font-weight: 600; }
#p10 .okm { position: absolute; left: 16px; top: 134px; width: 236px; height: 204px; background: var(--up); border: 1px solid rgba(244, 242, 236, .16); border-radius: 20px; opacity: 0; transform: scale(.85); }
#p10[data-s="2"] .okm { opacity: 1; transform: none; }
#p10 .okc { position: absolute; left: 78px; top: 29px; width: 76px; height: 76px; color: var(--blk); }
#p10 .okc svg { stroke-width: 2.5; }
#p10 .tok { position: absolute; left: 0; top: 0; width: 18px; height: 18px; border-radius: 50%; background: var(--yel); opacity: 0; z-index: 6; }
#p10 .rp { position: absolute; width: 60px; height: 60px; border-radius: 50%; background: var(--yel); opacity: 0; z-index: 6; pointer-events: none; }
#p10 .hand { position: absolute; left: 0; top: 0; z-index: 7; opacity: 0; transform-origin: 30px 7px; pointer-events: none; overflow: visible; }
#p10 .hand .hs { fill: var(--blk); }
#p10 .hand .hb { fill: #fff; stroke: var(--blk); stroke-width: 2.5; stroke-linejoin: round; }
#p10 .hand .hc { fill: none; stroke: var(--blk); stroke-width: 2; stroke-linecap: round; }
/* 往回翻：直接过渡回去（往前走时这些都由脚本按时间线播） */
#p10.back .bdp, #p10.back .okm, #p10.back .sh, #p10.back .bdg, #p10.back .added, #p10.back .tul, #p10.back .pm, #p10.back .po, #p10.back .fc .hl, #p10.back .fa, #p10.back .nt .hl {
  transition: opacity 240ms var(--ez), transform 320ms var(--ez); }

/* ---------- 幕后图：纸白线描。S4 往前走进来时按区域描边生长，倒回或直接打开时直接到位 ---------- */
#p10 .rest { position: absolute; left: 0; top: 0; overflow: visible; pointer-events: none; z-index: 1; }
#p10 .rest .ln { fill: none; stroke: var(--fg); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1 1; stroke-dashoffset: 1; }
#p10 .rest .shell .ln { stroke-width: 2.5; }
#p10 .rest .fd { fill: var(--fg); opacity: 0; }
#p10 .rest text { font-family: var(--k-cjk); text-anchor: middle; opacity: 0; }
#p10 .rest .rl { font-size: 28px; font-weight: 600; fill: var(--fg); }
#p10 .rest .il { font-size: 24px; fill: var(--mute); }
#p10 .rest .lk { fill: none; stroke: var(--fg); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1 1; stroke-dashoffset: 1; }
#p10 .rest .lkd { fill: var(--fg); opacity: 0; }
#p10.s4 .rest .ln, #p10.s4 .rest .lk { stroke-dashoffset: 0; }
#p10.s4 .rest .fd, #p10.s4 .rest text, #p10.s4 .rest .lkd { opacity: 1; }
#p10[data-s="4"]:not(.back) .rest .ln { transition: stroke-dashoffset 800ms var(--ez) calc(var(--d, 0ms) + 320ms); }
#p10[data-s="4"]:not(.back) .rest .fd, #p10[data-s="4"]:not(.back) .rest text { transition: opacity 400ms var(--ez) 1000ms; }
#p10[data-s="4"]:not(.back) .rest .lk-s { transition: stroke-dashoffset 300ms var(--ez) var(--d); }
#p10[data-s="4"]:not(.back) .rest .lk-b { transition: stroke-dashoffset 420ms var(--ez-out) var(--d); }
#p10[data-s="4"]:not(.back) .rest .lkd { transition: opacity 200ms linear var(--d); }
/* S5：竖线收起，气泡占它的位置；括号留着 */
#p10.s5 .rest .lk-s, #p10.s5 .rest .lkd { opacity: 0; transition: opacity 200ms linear; }

/* 循环：8 秒一圈。手机上点「下单」（按钮亮一下）→ 单子沿上面那条线进服务器（灯亮）→ 光点进数据库，记一笔 → 一个勾沿下面那条线回到手机。会动的东西是黄色块，黄块上的笔画用墨黑 */
#p10 .rest .mv { fill: none; stroke: var(--fg); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; opacity: 0; }
#p10 .rest .mv .bd, #p10 .rest .chk circle { fill: var(--yel); stroke: none; }
#p10 .rest .tk .tx, #p10 .rest .dish .ck { stroke: var(--blk); stroke-width: 2.6; }
#p10 .rest .boxg { fill: var(--yel); stroke: none; }
#p10 .rest .btn { fill: var(--yel); stroke: var(--yel); }
#p10 .rest .ink { stroke: var(--yel); stroke-dasharray: 1 1; stroke-dashoffset: 1; opacity: 1; stroke-width: 3; }
#p10 .rest .bgf { fill: var(--blk); stroke: none; }
#p10 .rest .il.ib { font-weight: 600; fill: var(--fg); dominant-baseline: middle; font-size: 22px; }
#p10.cur.s4 .rest .tk { animation: p10tk 8s linear 1500ms infinite; }
#p10.cur.s4 .rest .chk { animation: p10chk 8s linear 1500ms infinite; }
#p10.cur.s4 .rest .boxg { animation: p10box 8s linear 1500ms infinite; }
#p10.cur.s4 .rest .ink { animation: p10ink 8s linear 1500ms infinite; }
#p10.cur.s4 .rest .dish { animation: p10dish 8s linear 1500ms infinite; }
#p10.cur.s4 .rest .btn { animation: p10btn 8s linear 1500ms infinite; }
${loops}
@keyframes p10box { 0%, 33% { opacity: 0; } 36%, 44% { opacity: 1; } 38% { opacity: .4; } 48%, 100% { opacity: 0; } }
@keyframes p10ink { 0%, 52% { stroke-dashoffset: 1; opacity: 1; } 60%, 92% { stroke-dashoffset: 0; opacity: 1; } 96%, 100% { stroke-dashoffset: 0; opacity: 0; } }
@keyframes p10btn { 0% { opacity: 0; } 2%, 6% { opacity: .9; } 10%, 100% { opacity: 0; } }

/* S5：细框气泡（不填色、不加投影，尾巴朝下）+ 区域短暂变淡（只在往前走进 S5 时播） */
#p10 .bub { position: absolute; transform: translateX(-50%); transform-origin: 0 100%; padding: 10px 20px; border-radius: 14px; background: var(--blk); border: 1.5px solid rgba(244, 242, 236, .55); z-index: 4; }
#p10 .bub p { margin: 0; font-size: 26px; line-height: 1.36; font-weight: 600; color: var(--fg); text-align: center; white-space: nowrap; }
#p10 .bub::after { content: ''; position: absolute; left: 50%; bottom: -8.5px; width: 15px; height: 15px; margin-left: -7.5px; background: var(--blk); border-right: 1.5px solid rgba(244, 242, 236, .55); border-bottom: 1.5px solid rgba(244, 242, 236, .55); transform: rotate(45deg); }
${BUB.map((b, i) => `#p10.p10-gap .r-${b.r} { animation: p10gap 1000ms var(--ez) ${i * BUBT}ms both; }`).join('\n')}
@keyframes p10gap { 0% { opacity: 1; } 22%, 62% { opacity: .2; } 100% { opacity: 1; } }
`;

  Deck.page({
    id: 'p10', mod: 2, short: '三个部分', title: '三个部分', states: 6, fit: [1, .88, .88, .88, .92, .92], theme: 'ink',
    steps: ['回顾', '视觉', '交互', '数据', '幕后', '没有它'],
    html: `${rest}${ask}${row}${phone}${cards}${flow}${note}${bubbles}${flyers}`,
    css,
    mount(root, api) {
      const q = (s) => root.querySelector(s), qa = (s) => [...root.querySelectorAll(s)];
      const hand = q('.hand'), chips = qa('.fc .hl'), arrows = qa('.fa');
      const pgb = root.querySelector('.pg-b');
      const EZ = 'cubic-bezier(.2,.8,.2,1)', IO = 'cubic-bezier(.45,0,.2,1)', IN = 'cubic-bezier(.5,0,.75,0)', BK = 'cubic-bezier(.3,1.4,.5,1)';
      const S = ([x, y]) => [IX + x, IY + y];                    // 屏幕坐标 → 画布坐标
      const OFF = [PX + 474, 940];                               // 手从画面右下角外面进出
      // 一条时间线：stops = [[毫秒, {属性}, 这一段的缓动], …]；首尾都等于静止样子。D 是整体往后挪的毫秒数，挪的那段时间停在第一帧
      const tl = (el, stops, D = 0) => { const T = stops[stops.length - 1][0]; return el.animate(stops.map(([t, p, e]) => Object.assign({ offset: t / T, easing: e || EZ }, p)), { duration: T, delay: D, fill: 'backwards' }); };
      const H = (p, s = 1) => ({ transform: `translate(${p[0] - 30}px,${p[1] - 7}px) scale(${s})`, opacity: 1 });
      const at = (t, el, kf, d = 240, e = EZ) => el.animate(kf, { duration: d, delay: t, easing: e, fill: 'backwards' });
      const ripple = (k, t) => q(`.rp[data-r="${k}"]`).animate([{ opacity: .9, transform: 'scale(.25)' }, { opacity: 0, transform: 'scale(1.5)' }], { duration: 560, delay: t, easing: EZ });
      const press = (el, t, s = .94) => el.animate([{ transform: 'none' }, { transform: `scale(${s})`, offset: .4 }, { transform: 'none' }], { duration: 300, delay: t, easing: 'ease-out' });
      const lit = (el, t) => at(t, el, [{ opacity: 0 }, { opacity: 1 }], 200);
      const grow = (el, t) => at(t, el, [{ opacity: 0, transform: 'scaleX(0)' }, { opacity: 1, transform: 'none' }], 360);

      /* 能力词块从顶上落进卡里：S 形路线（先竖着往下离开那排、中段横移、最后从上方落进空位，不扫过旁边的词块），缓入缓出，中段轻轻放大；
         要换字的飞到一半交叉换。S3 那块整条路线往左让 120，绕开「交互」卡和小流程 */
      const rowChips = qa('.abr .ab .ach'), dock = qa('.kc .ab-d'), flys = qa('.fly');
      // S4 窄框的左边：空位右边 + 14 间距 − 20 内边距（字体加载完再量一次；每次换状态也量，量不到宽度就不写）
      const setCut = () => qa('.kin').forEach((kin) => { const sl = kin.querySelector('.slot'); if (sl.offsetWidth) kin.style.setProperty('--cut', `${sl.offsetLeft + sl.offsetWidth + 14 - 20}px`); });
      setCut(); if (document.fonts) document.fonts.ready.then(setCut);
      const cpos = (el) => { let x = 0, y = 0; for (let e = el; e && e !== pgb; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; } return [x + el.offsetWidth / 2, y + el.offsetHeight / 2]; };
      const BX = [0, 0, -120];
      // 顶上那排：飞走的那块落稳以后收拢（display: none，旁边的块用引擎 FLIP 滑过去补位）。GONE[s] = 这一步该收掉的词块
      const abs = qa('.abr .ab'), GONE = [[], [2], [2, 0], [2, 0, 1]];
      let tid = 0;
      const setGone = (s, keep) => { const g = GONE[Math.min(s, 3)]; abs.forEach((el, a) => el.classList.toggle('gone', g.includes(a) && a !== keep)); };
      const fly = (k, t0) => {
        const f = flys[k], a = cpos(rowChips[LAND[k][0]]), b = cpos(dock[k]), h = (b[1] - a[1]) * .5;
        const P = [a, [a[0] + BX[k], a[1] + h], [b[0] + BX[k], b[1] - h], b];
        const kf = [];
        for (let n = 0; n <= 20; n++) {
          const u = n / 20, e = eio(u), [x, y] = bz(P, e);
          kf.push({ offset: u, opacity: 1, transform: `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${(1 + .1 * Math.sin(Math.PI * e)).toFixed(3)})` });
        }
        f.animate(kf, { duration: FLY, delay: t0, easing: 'linear' });
        const fo = f.querySelector('.fo'), fn = f.querySelector('.fn');
        if (fn) {
          fo.animate([{ opacity: 1 }, { opacity: 1, offset: .42 }, { opacity: 0, offset: .58 }, { opacity: 0 }], { duration: FLY, delay: t0 });
          fn.animate([{ opacity: 0, scale: .8 }, { opacity: 0, scale: .8, offset: .42 }, { opacity: 1, scale: 1, offset: .62 }, { opacity: 1, scale: 1 }], { duration: FLY, delay: t0 });
        }
        // 落地：卡里那块轻轻一顿
        dock[k].animate([{ scale: 1 }, { scale: 1.12, offset: .35 }, { scale: 1 }], { duration: 300, delay: t0 + FLY - 20, easing: 'ease-out' });
      };

      // S2：选菜 → 加入 → 下单（整体往后挪 HO，让「逻辑推理」先落进卡里）
      const playS2 = () => {
        const D = HO, [T1, T2, T3] = [S(TAP.dish), S(TAP.add), S(TAP.order)];
        tl(hand, [[0, H(OFF)], [320, H(OFF), IO], [900, H(T1)], [960, H(T1, .86)], [1100, H(T1)], [1480, H(T1), IO], [1880, H(T2)], [1940, H(T2, .86)], [2080, H(T2)],
          [2680, H(T2), IO], [3020, H(T3)], [3080, H(T3, .86)], [3220, H(T3)], [3420, H(T3), IN], [3900, H(OFF)]], D);
        // 选菜：第二道菜一按、泛黄，下面弹出详情
        ripple('dish', D + 960); press(q('.d-sel'), D + 960, .96); lit(chips[0], D + 960);
        tl(q('.tint'), [[0, { opacity: 0 }], [960, { opacity: 0 }], [1060, { opacity: .18 }], [1460, { opacity: .18 }], [1700, { opacity: 0 }]], D);
        tl(q('.bdp'), [[0, { opacity: 0 }], [1120, { opacity: 0 }], [1380, { opacity: 1 }], [2120, { opacity: 1 }], [2400, { opacity: 0 }], [3260, { opacity: 0 }], [3480, { opacity: 1 }]], D);
        const DN = { opacity: 1, transform: 'translateY(360px)' }, UP = { opacity: 1, transform: 'none' };
        tl(q('.sh'), [[0, DN], [1120, DN], [1440, UP], [2120, UP, IN], [2400, DN]], D);
        // 加入：按钮一按，详情收起，一个黄点沿弧线飞进购物袋，袋子上冒出小圆点；这道菜的「+」变成黄底的勾
        grow(arrows[0], D + 1500); ripple('add', D + 1940); press(q('.addb'), D + 1940, .95); lit(chips[1], D + 1940);
        const Pa = TAP.add, Pb = TAP.bag, P4 = [Pa, [118, 396], [62, 396], Pb];
        const tf = ([x, y], s) => `translate(${(x - 9).toFixed(1)}px,${(y - 9).toFixed(1)}px) scale(${s})`;
        const tk = [[0, { opacity: 0, transform: tf(Pa, 1) }], [2140, { opacity: 0, transform: tf(Pa, 1) }]];
        for (let n = 0; n <= 10; n++) { const u = n / 10; tk.push([2160 + 440 * u, { opacity: 1, transform: tf(bz(P4, eio(u)), 1 - .3 * u) }, 'linear']); }
        tk.push([2660, { opacity: 0, transform: tf(Pb, .5) }]);
        tl(q('.tok'), tk, D);
        at(D + 2600, q('.bdg'), [{ opacity: 0, transform: 'scale(.3)' }, { opacity: 1, transform: 'none' }], 260, BK);
        at(D + 2600, q('.added'), [{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, transform: 'none' }], 260, BK);
        press(q('.cart .bag'), D + 2600, 1.2);
        // 下单：按钮一按，弹出下单成功
        grow(arrows[1], D + 2700); ripple('order', D + 3080); press(q('.go'), D + 3080, .92); lit(chips[2], D + 3080);
        tl(q('.okm'), [[0, { opacity: 0, transform: 'scale(.85)' }], [3260, { opacity: 0, transform: 'scale(.85)' }, BK], [3560, { opacity: 1, transform: 'none' }]], D);
      };
      // S3：上一步的「下单成功」先收掉；点「我的订单」翻页，往下一拉刷新，列表清空又一张张回来（手指那段往后挪 HO）
      const playS3 = () => {
        const D = HO, [T4, P0, P1] = [S(TAP.tab), S(TAP.pull0), S(TAP.pull1)];
        tl(q('.okm'), [[0, { opacity: 1, transform: 'none' }], [200, { opacity: 1, transform: 'none' }], [440, { opacity: 0, transform: 'scale(.92)' }]]);
        tl(q('.bdp'), [[0, { opacity: 1 }], [200, { opacity: 1 }], [440, { opacity: 0 }]]);
        tl(hand, [[0, H(OFF)], [260, H(OFF), IO], [760, H(T4)], [820, H(T4, .86)], [960, H(T4)], [1300, H(T4), IO], [1640, H(P0)], [1700, H(P0, .9)], [1760, H(P0, .9), IO],
          [2160, H(P1, .9)], [2260, H(P1)], [2400, H(P1), IN], [2900, H(OFF)]], D);
        ripple('tab', D + 820);
        tl(q('.tul'), [[0, { transform: 'none' }], [840, { transform: 'none' }], [1160, { transform: 'translateX(134px)' }]], D);
        const [tb0, tb1] = qa('.tbar span'), YL = '#F5C400', OF = 'rgba(244, 242, 236, .5)';
        tl(tb0, [[0, { color: YL }], [840, { color: YL }], [1000, { color: OF }]], D);
        tl(tb1, [[0, { color: OF }], [840, { color: OF }], [1000, { color: YL }]], D);
        tl(q('.pm'), [[0, { transform: 'none' }], [880, { transform: 'none' }, IO], [1300, { transform: 'translateX(-100%)' }]], D);
        tl(q('.po'), [[0, { transform: 'translateX(100%)' }], [880, { transform: 'translateX(100%)' }, IO], [1300, { transform: 'none' }]], D);
        ripple('pull0', D + 1700);
        tl(q('.olist'), [[0, { transform: 'none' }], [1760, { transform: 'none' }, IO], [2160, { transform: 'translateY(60px)' }], [3000, { transform: 'translateY(60px)' }], [3340, { transform: 'none' }]], D);
        tl(q('.spin'), [[0, { opacity: 0 }], [1800, { opacity: 0 }], [2100, { opacity: 1 }], [3100, { opacity: 1 }], [3300, { opacity: 0 }]], D);
        q('.spin').animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(720deg)' }], { duration: 1300, delay: D + 1900, easing: 'linear' });
        q('.note .rf').animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 1000, delay: D + 1900, easing: IO });
        const ON = { opacity: 1, transform: 'none' }, GONE = { opacity: .1, transform: 'scale(.97)' };
        qa('.oc').forEach((c, i) => tl(c, [[0, ON], [2300 + i * 40, ON], [2460 + i * 40, GONE], [2700 + i * 110, GONE, BK], [2960 + i * 110, ON], [3600, ON]], D));
        press(q('.oc .ck'), D + 3420, 1.25);
        at(D + 3400, q('.nt .hl'), [{ transform: 'scaleX(0)' }, { transform: 'none' }], 460);
      };
      return {
        on(s, o) {
          clearTimeout(tid);
          const fwd = !o.instant && o.dir > 0 && !api.reduced, step = fwd && o.prev === s - 1;
          // 管延时的几个类先挂（下面 setCut 一量尺寸就会算样式、启动过渡，挂晚了延时不生效）：
          // p10-fly 等起飞、等落地；p10-k4 S3 → S4 三张卡依次起飞；p10-rb 从幕后往回翻时小流程和「刷新也还在」等卡落回去再出来
          root.classList.toggle('p10-fly', step && s >= 1 && s <= 3);
          root.classList.toggle('p10-gap', s === 5 && fwd);
          root.classList.toggle('p10-k4', step && s === 4);
          root.classList.toggle('p10-rb', !o.instant && o.dir < 0 && o.prev >= 4 && s <= 3);
          setCut();
          // 正在飞的那块先留在排里（起飞时它藏起来，位置还占着），落稳以后再收拢；跳着走、倒回直接到位
          const flying = step && s >= 1 && s <= 3 ? LAND[s - 1][0] : -1;
          setGone(s, flying);
          if (!step) return;
          if (s >= 1 && s <= 3) {
            fly(s - 1, FT[s - 1]);
            tid = setTimeout(() => { if (api.isCur() && api.state() === s) api.flip(abs.filter((el) => !el.classList.contains('gone')), () => setGone(s, -1)); }, FT[s - 1] + FLY + 80);
          }
          if (s === 2) playS2();
          if (s === 3) playS3();
          // S3 → S4：交互、数据两张卡各晚 K4 毫秒起飞（引擎的 FLIP 在 on() 之后同步建好，微任务里补上延时，第一帧之前生效）。
          // 数据卡往上要穿过小流程那一行，等小流程淡掉（160ms）再走
          if (s === 4) queueMicrotask(() => qa('.kc').forEach((el, k) => { if (k) el.getAnimations().forEach((a) => { if (!(a instanceof CSSTransition)) a.effect.updateTiming({ delay: k * K4, fill: 'backwards' }); }); }));
        },
      };
    },
  });
})();
