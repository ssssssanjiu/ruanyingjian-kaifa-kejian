/* P11 江湖有拍：先改一个别人的作品（5 个状态，黑底主题 ink，v12）
   S0 整页就是游戏（play.html，能玩）：深色设备框（半透明纸白描边）铺满内容区
   S1 擂台界面：设备框居中，里面一张干净的擂台画面。画面由四层素材叠成，点它在新标签页打开线上版
   S2 分层拆开（用户：「分数据层（音频素材）、交互层、前端层（前端层又分擂台背景、角色和物件）」）：
      五块斜着上下散开，从上到下：物件、角色、擂台背景 ｜ 交互层 ｜ 音频素材。右边：前三块各一个灰色小名字，一道括线收成「前端层」；
      第四块就是「交互层」，上面画游戏里真有的三种手势（拖上擂台、点按静音、长按独奏，字取自 play.html）；最下面一块小名字「音频素材」，引到「数据层」。
      三个层名前面各一个黄色线描小图标（前端：屏幕 / 交互：一来一回 / 数据：数据库），P12、P15 拆三层也用这三个。
      物件层整体在角色层上面（叠放顺序更高），物件层和角色层之间拉开；角色立牌站在角色层靠前的位置，脚下一圈黄色光晕，
      立牌完整落在两层之间，不碰物件层。各层带着各自的立牌轻轻浮动（错开相位），音频层的播放头走一轮，交互层上的手势一直轻轻演
   S3 三步实操：一步一步展开（当前一步展开成深色面板：细线框 + 很轻的内发光，编号亮成纸白底墨黑字；其余两步细框编号 + 淡字，直接排在黑底上），
      第一步带仓库的「复制链接」；第二步右边两张素材示例，讲师手动点开：「音频素材卡」（缩略图是用户给的素材卡截图；点了新标签页打开线上页，没网就看这张截图的大图）、「物件与角色」（点开看大图，图放 assets/v11/img/p11/materials.webp，没放时显示待给）；四层合回右边的小屏，跟着当前一步变；第 3 步（上线到 Vercel，发到群里）在小屏右下角外面盖一个「已上线」
   S4 开始动手：一行字（「30 分钟」下面刷一道黄线）+ 两张提示词输入框（深色面板），是两种写法，不规定改什么：
      ① 纯文字描述：「把 __ 换成 __」；② 截图 + 文字描述：一张游戏小截图，黄圈圈出一个角色，「把圈出来的这个换成 __」。空的地方是黄色短横线
      右边一只表盘：黄色扇面扫出 30 分钟（半圈），指针转到位，一颗光点绕表圈走。整页没有纸白主卡
   四层素材都是产品自己的：物件、角色是你发的 PNG；擂台背景是 play.html 里的 assets/scene/arena.jpg；
   第 2 步换上的红绸带、红绸舞者是 play.html 里 examples/red-silk/ 的 ribbon.svg、dancer.svg。 */
(() => {
  const GAME = 'assets/cases/jianghu/play.html';
  const ONLINE = 'https://ssssssanjiu.github.io/jianghu-beats-classroom/';
  const REPO = 'https://github.com/ssssssanjiu/jianghu-beats-classroom';
  const CARDS = 'https://jianghu-audio-cards.vercel.app/';   // 音频素材卡（用户给的）
  const IMG = 'assets/v11/img/p11/';
  const im = (f, w, h, alt, cls = '', st = '') => `<img class="${cls}" src="${IMG}${f}" width="${w}" height="${h}" alt="${alt}" draggable="false"${st ? ` style="${st}"` : ''}>`;

  // 第 06 个声部（折扇口技客）一轮 8 拍的音量起伏，取自仓库 docs/images/audio-loop.png
  const W06 = [75, 65, 15, 0, 0, 0, 0, 0, 0, 87, 99, 55, 12, 0, 0, 63, 45, 6, 0, 0, 0, 80, 83, 15, 2, 0, 0, 78, 100, 64, 9, 0, 0, 0, 51, 51, 10, 0, 0, 89, 78, 19, 4, 32, 76, 45, 9, 0];
  const wave = (arr, W, H, bw) => {
    const step = W / arr.length;
    const d = arr.map((v, i) => { const h = Math.max(bw * .6, v / 100 * (H - bw)), x = (i + .5) * step; return `M${x.toFixed(1)} ${((H - h) / 2).toFixed(1)}v${h.toFixed(1)}`; }).join('');
    return `<svg class="wf" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true"><path d="${d}" stroke="currentColor" stroke-width="${bw}" stroke-linecap="round"/></svg>`;
  };
  const EXT = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const SEND = '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* S2 五块散开后的位置。层的原始大小 = S1 的屏幕 1024×576，中心 (800, 506)。
     散开：缩到 .5，rotateX(60) rotateZ(-40)，菱形宽 578、高 275，右角在中心右 288、上 27，前角（最下面那个角）在中心左 104、下 137。
     五块中心：物件和角色之间隔 140（拉开，让角色立牌完整落在两层之间），往下隔 92；前端层和交互层、交互层和数据层之间多拉开一点（112、100）。
     整摞上下 y 146–864，中线 505。（v13 是四块、缩到 .56；立牌大小、站位按 .5/.56 一起缩了） */
  const CX = 640, CY = [283, 423, 515, 627, 727], PS = .5;
  const RCX = Math.round(323 * PS / .56), RCY = Math.round(30 * PS / .56);   // 菱形右角相对中心
  const ISO = `scale(${PS}) rotateX(60deg) rotateZ(-40deg)`;
  const C40 = Math.cos(Math.PI / 4.5), S40 = Math.sin(Math.PI / 4.5);
  // 层上一点（层内坐标，左上为原点）在 S2 里落到 .jh-lay 坐标的哪里；inv 反过来：菱形上相对层中心的一点 → 层内坐标
  const proj = (k, x, y) => { const fx = x - 512, fy = y - 288; return [CX - 288 + PS * (C40 * fx + S40 * fy), CY[k] - 218 + PS * .5 * (-S40 * fx + C40 * fy)]; };
  const inv = (X, Y) => { const a = X / PS, b = Y / (PS * .5); return [512 + C40 * a - S40 * b, 288 + S40 * a + C40 * b]; };
  /* 角色和物件做成「立牌」：S1 平贴在画面里；S2 立在自己那一层上（不跟着斜，好认）；S3 跟着画面缩进右边小屏。
     l/t/w/h：S1 里的位置大小；off：图片底下透明边的高度；s：S2 里的大小。
     物件立牌用 a（层内坐标）；角色立牌用 at（脚在菱形上、相对层中心的位置）：两个都站在角色层的前沿（层内 x 和 S1 里差不多），
     立牌高约 92，顶端离物件层菱形的下边还有 24 以上（按 CY 的间距算过），浮动错开的那几 px 也碰不到 */
  const SPR = [
    { c: 'rfan', f: 'role_fan.png', alt: '折扇口技客', k: 1, l: 261.5, t: 177, w: 197, h: 177, off: 18, at: [0, 77], s: .52 },
    { c: 'rdan', f: 'role_dancer.svg', alt: '红绸舞者', k: 1, l: 281, t: 175, w: 176, h: 176, off: 13, at: [0, 77], s: .52 },
    { c: 'rhat', f: 'role_hat.png', alt: '斗笠客', k: 1, l: 573.5, t: 181, w: 181, h: 177, off: 18, at: [134, 21], s: .52 },
    { c: 'ifan', f: 'item_fan.png', alt: '金折扇', k: 0, l: 362.5, t: 39.5, w: 112, h: 85, off: 14, a: [418.5, 106], s: .72 },
    { c: 'irib', f: 'item_ribbon.svg', alt: '红绸带', k: 0, l: 359.5, t: 43, w: 118, h: 78, off: 7, a: [418.5, 106], s: .72 },
    { c: 'ihat', f: 'item_hat.png', alt: '荧光斗笠', k: 0, l: 549.5, t: 45.5, w: 112, h: 73, off: 14, a: [605.5, 106], s: .72 },
  ];
  const Q3 = .578125, T3 = [424, 10.5];
  const sprCss = SPR.map((p) => {
    const F = [p.l + p.w / 2, p.t + p.h], A = p.at ? [CX - 288 + p.at[0], CY[p.k] - 218 + p.at[1]] : proj(p.k, p.a[0], p.a[1]);
    const t2 = [A[0] - F[0], A[1] + p.off * p.s - F[1]];
    const t3 = [512 + T3[0] + Q3 * (F[0] - 512) - F[0], 288 + T3[1] + Q3 * (F[1] - 288) - F[1]];
    return `#p11[data-s="2"] .sp-${p.c} { transform: translate(${t2[0].toFixed(1)}px, ${t2[1].toFixed(1)}px) scale(${p.s}); }\n#p11.s3 .sp-${p.c} { transform: translate(${t3[0].toFixed(1)}px, ${t3[1].toFixed(1)}px) scale(${Q3}); }`;
  }).join('\n');
  // S2 角色脚下的光晕：画在角色层里（跟着层一起斜），圆心 = 立牌落脚点换回层内坐标
  const spots = [SPR[0], SPR[2]].map((p) => { const [x, y] = inv(p.at[0], p.at[1]); return `<i class="spt" style="left:${(x - 100).toFixed(0)}px;top:${(y - 100).toFixed(0)}px"></i>`; }).join('');

  /* 交互层：游戏里真有的三种手势（play.html：「点击直接上擂，或拖到角色亮起后松手」「点按静音，长按独奏，向下拖动移除」），层内坐标 1024×576 */
  const HAND = '<path d="M10 11V4.5a2 2 0 0 1 4 0V11"/><path d="M14 10.5V9a2 2 0 0 1 4 0v2"/><path d="M18 11a2 2 0 0 1 4 0v3a8 8 0 0 1-8 8h-1.6c-2.3 0-3.9-.7-5.4-2.2l-3.7-3.7a2 2 0 0 1 2.8-2.8L10 16"/>';
  const hand = (x, y, sz) => `<svg class="hd" x="${x}" y="${y}" width="${sz}" height="${sz}" viewBox="0 0 24 24">${HAND}</svg>`;
  const IXP = `<svg class="ixg" viewBox="0 0 1024 576" width="1024" height="576" aria-hidden="true">
  <g class="g-drag"><rect class="it" x="92" y="356" width="84" height="84" rx="16"/><path class="arc" d="M150 346C168 262 248 236 306 258"/><path class="ah" d="M286 240l22 18-28 8"/>${hand(124, 372, 112)}<text x="206" y="548">拖上擂台</text></g>
  <g class="g-tap"><circle class="rp r1" cx="512" cy="364" r="40"/><circle class="rp r2" cx="512" cy="364" r="40"/><circle class="dot" cx="512" cy="364" r="14"/>${hand(466, 366, 112)}<text x="512" y="548">点按静音</text></g>
  <g class="g-hold"><circle class="rg" cx="818" cy="364" r="54"/><circle class="rg-y" cx="818" cy="364" r="54" pathLength="1"/><circle class="dot" cx="818" cy="364" r="14"/>${hand(772, 366, 112)}<text x="818" y="548">长按独奏</text></g>
</svg>`;
  /* 右边：层的名字。前三块一个灰色小名字，括线收成「前端层」；第四块「交互层」；最下面「音频素材」引到「数据层」 */
  const LI = {
    fe: '<rect x="3" y="4" width="18" height="13" rx="2.2"/><path d="M8.5 21h7M12 17v4"/>',
    ix: '<path d="M4 8.5h14.5M15 5l3.5 3.5L15 12"/><path d="M20 15.5H5.5M9 12l-3.5 3.5L9 19"/>',
    da: '<ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13"/><path d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/>',
  };
  const li = (k) => `<svg class="li" viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LI[k]}</svg>`;
  const LX = CX + RCX, LY = CY.map((y) => y - RCY);
  const SUBX = LX + 66, BX = LX + 66 + 104 + 28, MX = BX + 34, MID = (LY[0] + LY[2]) / 2;
  const jd = (d, i) => `<path class="draw" data-in="2" data-out="3" style="--i:${i}" pathLength="1" d="${d}"/>`;
  const JLS = `<svg class="jl-svg" viewBox="0 0 1600 900" width="1600" height="900" aria-hidden="true">
  ${LY.map((y, i) => `<circle class="jd" data-in="2" data-out="3" style="--i:${8 + i}" cx="${LX}" cy="${y}" r="6"/>`).join('')}
  ${[0, 1, 2, 4].map((i) => jd(`M${LX} ${LY[i]}H${LX + 54}`, 8 + i)).join('')}
  ${jd(`M${LX} ${LY[3]}H${LX + 54}`, 11)}
  ${jd(`M${SUBX + 104 + 10} ${LY[3]}H${BX + 16}`, 13)}
  ${jd(`M${BX - 16} ${LY[0]}H${BX}V${LY[2]}H${BX - 16}M${BX - 16} ${LY[1]}H${BX}M${BX} ${MID}H${BX + 16}`, 12)}
  ${jd(`M${SUBX + 104 + 10} ${LY[4]}H${BX + 16}`, 13)}
</svg>
${[['物件', 0], ['角色', 1], ['擂台背景', 2], ['操作方式', 3], ['音频素材', 4]].map(([t, i]) => `<span class="js" data-in="2" data-out="3" style="--i:${8 + i};left:${SUBX}px;top:${LY[i]}px">${t}</span>`).join('')}
${[['fe', '前端层', MID, 13], ['ix', '交互层', LY[3], 14], ['da', '数据层', LY[4], 15]].map(([k, t, y, i]) => `<b class="jm" data-in="2" data-out="3" style="--i:${i};left:${MX}px;top:${y}px">${li(k)}${t}</b>`).join('')}`;

  const STEPS = [
    { t: '扔给 Codex，让它安装并打开', cp: true },
    { t: '换一组素材', d: '改完素材，刷新预览', mx: true },
    { t: '上线到 Vercel，发到群里', d: '拿到一个网址，大家点开就能玩' },
  ];

  /* S4 表盘：60 格刻度，黄色扇面 = 30 分钟（半圈），指针从 12 点转到 6 点 */
  const R = 150;
  const ticks = Array.from({ length: 60 }, (_, i) => {
    const a = i * 6 * Math.PI / 180, big = i % 5 === 0, r0 = big ? 118 : 128, r1 = 140;
    const s = Math.sin(a), c = -Math.cos(a);
    return `<path class="${big ? 'tk tk-b' : 'tk'}${i <= 30 ? ' tk-y' : ''}" d="M${(r0 * s).toFixed(1)} ${(r0 * c).toFixed(1)}L${(r1 * s).toFixed(1)} ${(r1 * c).toFixed(1)}"/>`;
  }).join('');
  const P4 = ['0', String(R)];   // 半圈的终点：6 点
  const clock = `<svg class="go-clk" data-in="4" style="--i:3" viewBox="-170 -170 340 340" width="340" height="340" aria-hidden="true">
  <circle class="ck-o" r="${R}"/>
  <path class="ck-w" d="M0 0L0 -${R}A${R} ${R} 0 0 1 ${P4[0]} ${P4[1]}Z"/>
  <g class="ck-t">${ticks}</g>
  <path class="ck-a" pathLength="1" d="M0 -${R}A${R} ${R} 0 0 1 ${P4[0]} ${P4[1]}"/>
  <g class="ck-orb"><circle cy="-${R}" r="5"/></g>
  <g class="ck-h"><path d="M0 14V-104"/></g>
  <circle class="ck-c" r="9"/>
</svg>`;

  const html = `
<div class="jh-win fl" data-ix>
  <div class="jh-bar"><i class="dots"></i><p class="jh-cap" data-out="1"><b>江湖有拍</b>｜拖一件物件上擂台，角色登场，合奏就多一层声音</p><i class="ext">${EXT}</i></div>
  <div class="jh-scr">
    <iframe data-src="${GAME}" title="江湖有拍" allow="autoplay; fullscreen"></iframe>
    <img class="jh-cover" src="assets/cases/jianghu/arena.webp" alt="">
  </div>
</div>

<div class="jh-lay" data-ix aria-label="江湖有拍的擂台，点开线上版">
  <div class="pl p-snd" style="--k:4"><div class="cv">${wave(W06, 860, 170, 10)}<i class="phd"></i></div><i class="pn"></i></div>
  <div class="pl p-ix" style="--k:3"><div class="cv">${IXP}</div><i class="pn"></i></div>
  <div class="pl p-bg" style="--k:2"><div class="cv"><img class="bgi" src="${IMG}arena_bg.jpg" width="1536" height="1024" alt="擂台背景" draggable="false"></div><i class="pn"></i></div>
  <div class="pl p-ro" style="--k:1"><i class="gl"></i><div class="cv"><i class="gs" style="left:290px;top:323px"></i><i class="gs" style="left:594px;top:327px"></i></div>${spots}<i class="pn"></i></div>
  <div class="pl p-it" style="--k:0"><i class="gl"></i><div class="cv"><div class="tray"><span class="tl"></span><span class="tl"></span></div></div><i class="pn"></i></div>
${SPR.map((p) => `  <div class="sp sp-${p.c}" style="--k:${p.k};left:${p.l}px;top:${p.t}px;width:${p.w}px;height:${p.h}px">${im(p.f, p.w, p.h, p.alt)}</div>`).join('\n')}
</div>

<div class="jh-jls">
${JLS}
</div>

<ol class="jh-steps">
${STEPS.map((s, i) => `  <li class="st${i === 0 ? ' cur' : ''}" data-in="3" data-out="4" data-ix style="--k:${i};top:${251 + i * 174}px">
    <i class="bg"></i><span class="n">0${i + 1}</span>
    <div class="tx"><b class="t">${s.t}</b>${s.cp ? '<div class="d"><span class="cp"></span></div>' : `<p class="d">${s.d}</p>`}</div>
    ${s.cp ? '<img class="ic" src="assets/v11/img/icons/codex.png" width="72" height="72" alt="Codex">' : ''}
    ${s.mx ? `<div class="mx">
      <button type="button" class="mxi mx-a" title="打开音频素材卡"><span class="mxp"><img src="${IMG}audio_cards.jpg" alt="" draggable="false"><i class="mxb">${EXT}</i></span><b>音频素材卡</b></button>
      <button type="button" class="mxi mx-b" data-zoom="${IMG}materials.webp" title="看大图"><span class="mxp"><img src="${IMG}materials.webp" alt="" draggable="false" onerror="var b=this.closest('.mxi');b.classList.add('na');b.removeAttribute('data-zoom')"><em class="todo">待给</em></span><b>物件与角色</b></button>
    </div>` : ''}
  </li>`).join('\n')}
</ol>
<b class="stamp">已上线</b>

<div class="jh-go">
  <p class="go-top" data-in="4">让 Codex 装好，动手替换，<span class="hl">30 分钟</span></p>
  <div class="go-pr pa" data-in="4" style="--i:2">
    <span class="pk">纯文字描述</span>
    <p class="pr-l" data-in="4" style="--i:5">把<u class="bl"></u>换成<u class="bl"></u></p>
    <i class="send fx-pop" data-in="4" style="--i:7">${SEND}</i>
  </div>
  <div class="go-pr pb" data-in="4" style="--i:4">
    <span class="pk">截图 + 文字描述</span>
    <div class="shot" aria-hidden="true">${['bg', 'rfan', 'rhat', 'ifan', 'ihat'].map((k) => {
      if (k === 'bg') return `<img class="bgi" src="${IMG}arena_bg.jpg" alt="" draggable="false">`;
      const q = SPR.find((o) => o.c === k);
      return `<img src="${IMG}${q.f}" alt="" draggable="false" style="left:${(q.l * .25).toFixed(1)}px;top:${(q.t * .25).toFixed(1)}px;width:${(q.w * .25).toFixed(1)}px;height:${(q.h * .25).toFixed(1)}px">`;
    }).join('')}<svg viewBox="0 0 256 144" width="256" height="144"><ellipse pathLength="1" cx="90" cy="64" rx="36" ry="31"/></svg></div>
    <p class="pr-l" data-in="4" style="--i:8">把圈出来的这个换成<u class="bl"></u><i class="caret"></i></p>
    <i class="send fx-pop" data-in="4" style="--i:10">${SEND}</i>
  </div>
  ${clock}
</div>`;

  const css = `
#p11 code { font-family: var(--k-mono); font-size: .84em; color: var(--fg); background: var(--blk); border: 1.5px solid var(--line-2); border-radius: 7px; padding: 0 7px; white-space: nowrap; }

/* ---------- 设备框：深色机身 + 2px 半透明纸白描边（同 P10 的手机框写法），不加投影。S0 铺满内容区（里面是游戏），S1 居中，S2 收走，S3 缩到右栏，S4 收走 ---------- */
#p11 .jh-win { position: absolute; left: 72px; top: 160px; width: 1456px; height: 700px; border-radius: 22px; background: var(--panel); box-shadow: 0 0 0 2px rgba(244, 242, 236, .34); transition: opacity 280ms var(--ez-out), scale 280ms var(--ez-out); }
#p11.s1 .jh-win { left: 280px; top: 178px; width: 1040px; height: 624px; border-radius: 18px; }
/* S0 进页：游戏窗口从下面浮上来、略放大到位（只在往前进页时播；用 transform，不碰 FLIP 量的位置） */
@keyframes p11win { from { opacity: 0; transform: translateY(64px) scale(.965); } }
#p11.cur:not(.s1):not(.back):not(.instant) .jh-win { animation: p11win 780ms var(--ez-out) 60ms both; }
#p11.s2 .jh-win { opacity: 0; scale: .97; pointer-events: none; }
#p11.s3 .jh-win { left: 920px; top: 310px; width: 608px; height: 381px; opacity: 1; scale: 1; pointer-events: auto; }
#p11.s4 .jh-win { opacity: 0; scale: .96; pointer-events: none; }
#p11[data-s="1"] .jh-win, #p11[data-s="3"] .jh-win { cursor: pointer; }
#p11 .jh-bar { position: absolute; left: 0; right: 0; top: 0; height: 52px; display: flex; align-items: center; gap: 18px; padding: 0 22px; }
#p11.s1 .jh-bar { height: 40px; padding: 0 16px; }
#p11 .jh-bar .dots { flex: none; width: 52px; height: 14px; background: radial-gradient(circle at 7px 7px, rgba(244, 242, 236, .5) 5px, transparent 6px), radial-gradient(circle at 26px 7px, rgba(244, 242, 236, .5) 5px, transparent 6px), radial-gradient(circle at 45px 7px, var(--yel) 5px, transparent 6px); }
#p11 .jh-cap { margin: 0; font-size: 22px; color: rgba(244, 242, 236, .78); white-space: nowrap; }
#p11 .jh-cap b { color: var(--yel); font-weight: 600; }
#p11 .jh-bar .ext { position: absolute; right: 16px; top: 50%; translate: 0 -50%; display: grid; color: rgba(244, 242, 236, .72); opacity: 0; transition: opacity 260ms; }
#p11[data-s="1"] .jh-bar .ext, #p11[data-s="3"] .jh-bar .ext { opacity: 1; }
#p11 .jh-scr { position: absolute; left: 10px; right: 10px; top: 52px; bottom: 10px; border-radius: 12px; overflow: hidden; background: #000; transition: opacity 160ms linear; }
#p11.s1 .jh-scr { top: 40px; left: 8px; right: 8px; bottom: 8px; border-radius: 10px; opacity: 0; }
#p11 .jh-scr iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; display: block; }
#p11 .jh-cover { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; pointer-events: none; transition: opacity 240ms linear; }
#p11 .jh-win.ready .jh-cover { opacity: 0; }

/* ---------- 四层：S1 叠成擂台画面（正好盖住设备框的屏幕），S2 散开，S3 合回右栏的小屏 ----------
   叠放顺序（自己一组，不和别的东西混）：音频 1 < 交互 2 < 背景 3 < 角色层 4 < 角色立牌 5 < 物件层 6 < 物件立牌 7；交互层只在 S2 出现 */
#p11 .jh-lay { position: absolute; left: 288px; top: 218px; width: 1024px; height: 576px; pointer-events: none; isolation: isolate; }
#p11[data-s="1"] .jh-lay, #p11[data-s="3"] .jh-lay { pointer-events: auto; cursor: pointer; }
#p11 .pl { position: absolute; inset: 0; opacity: 0; transform: translate(0px, 0px) scale(1) rotateX(0deg) rotateZ(0deg); transition: transform 900ms var(--ez-out), opacity 360ms var(--ez-out); }
#p11 .p-snd { z-index: 1; } #p11 .p-ix { z-index: 2; } #p11 .p-bg { z-index: 3; } #p11 .p-ro { z-index: 4; } #p11 .p-it { z-index: 6; }
#p11 .sp[style*="--k:1"] { z-index: 5; } #p11 .sp[style*="--k:0"] { z-index: 7; }
#p11.s1 .pl { opacity: 1; }
#p11.s1 :is(.p-snd, .p-ix) { opacity: 0; }
#p11[data-s="1"] .pl { transition-delay: 0s, 420ms; }
#p11.s2 .pl { opacity: 1; }
${['p-it', 'p-ro', 'p-bg', 'p-ix', 'p-snd'].map((c, i) => `#p11[data-s="2"] .${c} { transform: translate(${CX - 800}px, ${CY[i] - 506}px) ${ISO}; }`).join('\n')}
#p11[data-s="2"] .pl { transition-delay: calc(var(--k) * 90ms + 100ms), 0s; }
#p11.s3 .pl { transform: translate(424px, 10.5px) scale(.578125) rotateX(0deg) rotateZ(0deg); }
#p11.s3 :is(.p-snd, .p-ix) { opacity: 0; }
#p11.s4 .pl { opacity: 0; }
#p11 .pl .cv { position: absolute; inset: 0; border-radius: 10px; overflow: hidden; }
#p11 .pl .gl, #p11 .pl .pn { position: absolute; inset: 0; border-radius: 12px; opacity: 0; pointer-events: none; transition: opacity 360ms var(--ez-out); }
/* 黑底上：透明的层（物件、角色）是一块烟色玻璃（压暗下面的层，自己这层就显出来了），带一点纸白反光；每层一圈纸白边，底下一道半透明纸白的厚度 */
#p11 .pl .gl { background: linear-gradient(150deg, rgba(244, 242, 236, .13), rgba(244, 242, 236, .03) 55%), rgba(11, 11, 13, .68); }
#p11 .pl .pn { border: 5px solid rgba(244, 242, 236, .88); box-shadow: 12px 12px 0 rgba(244, 242, 236, .13); }
#p11[data-s="2"] .pl .gl, #p11[data-s="2"] .pl .pn { opacity: 1; transition-delay: 260ms; }
/* 擂台背景 */
#p11 .bgi { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 62%; }
/* 立牌：角色和物件 */
#p11 .sp { position: absolute; opacity: 0; transform-origin: 50% 100%; transform: translate(0px, 0px) scale(1); transition: transform 900ms var(--ez-out), opacity 360ms var(--ez-out); }
#p11 .sp img { display: block; width: 100%; height: 100%; }
#p11.s1 .sp { opacity: 1; }
#p11[data-s="1"] .sp { transition-delay: 0s, 420ms; }
#p11[data-s="2"] .sp { transition-delay: calc(var(--k) * 90ms + 160ms), 0s; transition-timing-function: cubic-bezier(.34, 1.2, .5, 1), ease; }
#p11.s4 .sp { opacity: 0; }
${sprCss}
/* S1、S3 角色脚下的影子（在擂台图上）；S2 换成角色层上一圈黄色光晕，标出立牌站在哪 */
#p11 .gs { position: absolute; width: 140px; height: 24px; border-radius: 50%; background: radial-gradient(closest-side, rgba(40, 32, 20, .4), rgba(40, 32, 20, 0)); transition: opacity 300ms linear; }
#p11[data-s="2"] .gs { opacity: 0; }
#p11 .spt { position: absolute; width: 200px; height: 200px; border-radius: 50%; background: radial-gradient(closest-side, rgba(245, 196, 0, .55), rgba(245, 196, 0, .16) 50%, rgba(245, 196, 0, 0)); opacity: 0; pointer-events: none; transition: opacity 360ms linear; }
#p11[data-s="2"] .spt { opacity: 1; transition-delay: 700ms; }
/* 物件：擂台下方的托盘（游戏画面里的东西，照原样是浅色） */
#p11 .tray { position: absolute; left: 318px; top: 22px; width: 388px; height: 120px; box-sizing: border-box; padding: 10px; display: flex; gap: 10px; border-radius: 18px; background: #FBF8F1; border: 2px solid var(--blk); box-shadow: 4px 4px 0 var(--blk); }
#p11 .tl { position: relative; flex: 1; border-radius: 12px; background: #fff; border: 1.5px solid #DCD5C8; }
/* 音频素材：深灰底上一轮 8 拍的波形 */
#p11 .p-snd .cv { background: var(--panel-2); color: #F4F2EC; }
#p11 .p-snd .wf { position: absolute; left: 82px; top: 330px; }
#p11 .p-snd .phd { position: absolute; left: 79px; top: 318px; width: 7px; height: 194px; border-radius: 4px; background: var(--yel); box-shadow: 0 0 18px rgba(245, 196, 0, .7); }
/* 轻循环：S1、S3 角色踩着拍子点头；S2 四层错开相位轻轻浮动（立牌跟着自己那层），播放头走一轮（95 BPM 一轮 8 拍约 5.05 秒） */
@keyframes jhBob { 0%, 100% { translate: 0 0; } 50% { translate: 0 -7px; } }
@keyframes jhPh { from { translate: 0 0; } to { translate: 854px 0; } }
@keyframes jhFloat { 0%, 100% { translate: 0 0; } 50% { translate: 0 -5px; } }
#p11.cur:is([data-s="1"], [data-s="3"]) :is(.sp-rfan, .sp-rdan, .sp-rhat) img { animation: jhBob 1.26s var(--ez-io) infinite; }
#p11.cur:is([data-s="1"], [data-s="3"]) .sp-rhat img { animation-delay: -.63s; }
#p11.cur[data-s="2"] .p-snd .phd { animation: jhPh 5.05s linear 1.2s infinite; }
#p11.cur[data-s="2"] :is(.pl, .sp) { animation: jhFloat 3.6s ease-in-out infinite; animation-delay: calc(1.3s - var(--k) * .4s); }
/* S3 第 2 步起：托盘里换成红绸带，台上换成红绸舞者；第 3 步盖一个「已上线」 */
#p11 :is(.sp-rdan, .sp-irib) img { opacity: 0; scale: .6; transition: opacity 240ms var(--ez-out), scale 460ms cubic-bezier(.3, 1.4, .5, 1); }
#p11 :is(.sp-rfan, .sp-ifan) img { transition: opacity 200ms var(--ez-out), scale 300ms var(--ez-out); }
#p11[data-s="3"]:is([data-k="1"], [data-k="2"]) :is(.sp-rfan, .sp-ifan) img { opacity: 0; scale: .6; }
#p11[data-s="3"]:is([data-k="1"], [data-k="2"]) :is(.sp-rdan, .sp-irib) img { opacity: 1; scale: 1; transition-delay: 120ms; }
/* 章：黄块墨黑字，黑底上不要黑边，外面套一圈黄色细线当章框；盖在小屏右下角外面，不压画面 */
#p11 .stamp { position: absolute; left: 1384px; top: 716px; padding: 6px 16px; border-radius: 9px; background: var(--yel); color: var(--blk); outline: 2px solid var(--yel); outline-offset: 5px; font-size: 26px; line-height: 1.2; font-weight: 700; rotate: -5deg; opacity: 0; scale: 1.5; pointer-events: none; transition: opacity 140ms linear, scale 260ms cubic-bezier(.3, 1.4, .5, 1); }
#p11[data-s="3"][data-k="2"] .stamp { opacity: 1; scale: 1; transition-delay: 220ms; }

/* 交互层：深灰底，三种手势（纸白线描的手，黄色的点、波纹、长按的圈），字是纸白；S2 是当前页时一直轻轻演 */
#p11 .p-ix .cv { background: radial-gradient(rgba(244, 242, 236, .09) 2.5px, transparent 3px) 0 0 / 48px 48px, var(--panel); }
#p11 .ixg { position: absolute; inset: 0; overflow: visible; }
#p11 .ixg :is(path, rect, circle) { fill: none; stroke-linecap: round; stroke-linejoin: round; }
#p11 .ixg .hd { overflow: visible; }
#p11 .ixg .hd path { stroke: var(--fg); stroke-width: 1.5; fill: var(--panel); }
#p11 .ixg .it { stroke: var(--fg-2); stroke-width: 6; stroke-dasharray: 14 12; }
#p11 .ixg .arc { stroke: var(--yel); stroke-width: 9; stroke-dasharray: 2 20; }
#p11 .ixg .ah { stroke: var(--yel); stroke-width: 9; }
#p11 .ixg .dot { fill: var(--yel); stroke: none; }
#p11 .ixg .rp { stroke: var(--yel); stroke-width: 7; opacity: 0; transform-box: fill-box; transform-origin: center; }
#p11 .ixg .rg { stroke: rgba(244, 242, 236, .25); stroke-width: 12; }
#p11 .ixg .rg-y { stroke: var(--yel); stroke-width: 12; stroke-dasharray: 1 1; stroke-dashoffset: .3; transform: rotate(-90deg); transform-box: fill-box; transform-origin: center; }
#p11 .ixg text { fill: var(--fg); font: 700 52px/1 var(--k-cjk); text-anchor: middle; }
@keyframes jhRip { 0% { opacity: .9; scale: 1; } 100% { opacity: 0; scale: 2.4; } }
@keyframes jhArc { to { stroke-dashoffset: -88; } }
@keyframes jhHold { 0%, 12% { stroke-dashoffset: 1; } 70%, 100% { stroke-dashoffset: 0; } }
#p11.cur[data-s="2"] .ixg .rp { animation: jhRip 1.8s var(--ez-out) infinite; }
#p11.cur[data-s="2"] .ixg .r2 { animation-delay: .6s; }
#p11.cur[data-s="2"] .ixg .arc { animation: jhArc 1.4s linear infinite; }
#p11.cur[data-s="2"] .ixg .rg-y { animation: jhHold 2.4s var(--ez-io) infinite; }

/* ---------- S2 右边的名字：纸白线从菱形右角引出；前三块小名字（灰）+ 括线收成「前端层」，第四块「交互层」，最下面「音频素材」引到「数据层」 ---------- */
#p11 .jl-svg { position: absolute; left: 0; top: 0; overflow: visible; pointer-events: none; }
#p11 .jl-svg path { fill: none; stroke: var(--fg); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
#p11 .jl-svg .jd { fill: var(--fg); transition: opacity 200ms linear; }
#p11 .jl-svg .jd:not(.on) { opacity: 0; }
#p11 .js, #p11 .jm { position: absolute; transform: translateY(-50%); white-space: nowrap; }
#p11 .js { font-size: 26px; line-height: 1; font-weight: 500; color: var(--fg-2); }
#p11 .jm { display: flex; align-items: center; gap: 10px; font-size: 34px; line-height: 1; font-weight: 700; color: var(--fg); -webkit-text-stroke: .015em currentColor; }
#p11 .jm .li { flex: none; color: var(--yel); }
#p11 :is(.js, .jm, .jd).on { transition-delay: calc(var(--i) * 70ms - 200ms); }

/* ---------- S3：三步。每一步占一个固定的格子，当前一步展开成深色面板（细线框 + 很轻的内发光；只动 translate / opacity）；其余两步细框编号 + 淡字，直接排在黑底上 ---------- */
#p11 .jh-steps { margin: 0; padding: 0; list-style: none; }
#p11 .st { position: absolute; left: 72px; width: 784px; height: 150px; cursor: pointer; }
#p11 .st.on { transition-delay: calc(var(--k) * 260ms + 160ms); }
#p11 .st .bg { position: absolute; inset: 0; background: var(--panel-2); border: 1px solid var(--line-2); border-radius: 18px; box-shadow: inset 0 1px 0 rgba(244, 242, 236, .08), inset 0 0 44px rgba(244, 242, 236, .05); opacity: 0; scale: .97; transition: opacity 320ms var(--ez-out), scale 420ms var(--ez-out); }
#p11 .st.cur .bg { opacity: 1; scale: 1; }
#p11 .st .n { position: absolute; left: 28px; top: 47px; width: 56px; height: 56px; box-sizing: border-box; border-radius: 12px; border: 2px solid var(--line-2); display: flex; align-items: center; justify-content: center; font: 700 24px/1 var(--k-mono); color: var(--fg); z-index: 0; isolation: isolate; transition: color 200ms linear, border-color 200ms linear; }
/* 亮起：编号盖一层纸白底，字换墨黑（黄留给章） */
#p11 .st .n::before { content: ''; position: absolute; inset: -2px; border-radius: 12px; background: var(--paper); z-index: -1; opacity: 0; transition: opacity 260ms; }
#p11 .st.cur .n { color: var(--blk); border-color: var(--paper); }
#p11 .st.cur .n::before { opacity: 1; }
#p11 .st .tx { position: absolute; left: 112px; right: 28px; top: 0; bottom: 0; }
#p11 .st .t { position: absolute; left: 0; top: 54px; font-size: 32px; line-height: 42px; font-weight: 600; -webkit-text-stroke: .012em currentColor; white-space: nowrap; color: var(--fg); opacity: .5; transition: opacity 260ms, translate 360ms var(--ez-out); }
#p11 .st.cur .t { opacity: 1; translate: 0 -30px; }
#p11 .st .d { position: absolute; left: 0; top: 78px; margin: 0; font-size: 28px; line-height: 38px; color: var(--fg-2); white-space: nowrap; opacity: 0; translate: 0 10px; pointer-events: none; transition: opacity 300ms var(--ez-out), translate 360ms var(--ez-out); }
#p11 .st.cur .d { opacity: 1; translate: 0 0; pointer-events: auto; transition-delay: 80ms; }
/* 第 2 步右边两张素材示例（展开时才出来）：小缩略图 + 下面一行名字；点开 */
#p11 .mx { position: absolute; right: 26px; top: 12px; display: flex; gap: 18px; opacity: 0; translate: 0 8px; pointer-events: none; transition: opacity 260ms var(--ez-out), translate 360ms var(--ez-out); }
#p11 .st.cur .mx { opacity: 1; translate: 0 0; pointer-events: auto; transition-delay: 120ms; }
#p11 .mxi { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 0; border: 0; background: none; color: var(--fg); font: inherit; cursor: pointer; }
#p11 .mxp { position: relative; display: block; width: 160px; height: 92px; border-radius: 10px; overflow: hidden; background: var(--blk); box-shadow: 0 0 0 1.5px rgba(244, 242, 236, .32); transition: box-shadow 160ms, translate 160ms var(--ez-out); }
#p11 .mxi:hover .mxp { box-shadow: 0 0 0 2px var(--yel); translate: 0 -2px; }
#p11 .mxp img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 0; }
#p11 .mxb { position: absolute; right: 6px; top: 6px; width: 30px; height: 30px; border-radius: 8px; background: rgba(11, 11, 13, .78); color: var(--fg); display: grid; place-items: center; }
#p11 .mxb svg { width: 18px; height: 18px; }
#p11 .mxp em { display: none; }
#p11 .mxi.na { cursor: default; }
#p11 .mxi.na .mxp { box-shadow: none; border: 1.5px dashed var(--line-2); box-sizing: border-box; display: grid; place-items: center; }
#p11 .mxi.na .mxp img { display: none; }
#p11 .mxi.na .mxp em { display: inline-block; font-style: normal; }
#p11 .mxi b { font-size: 20px; line-height: 1.2; font-weight: 600; white-space: nowrap; color: var(--fg-2); }
#p11 .st .ic { position: absolute; right: 30px; top: 39px; border-radius: 16px; filter: invert(.94); opacity: 0; scale: .8; transition: opacity 260ms, scale 360ms var(--ez-out); }
#p11 .st.cur .ic { opacity: 1; scale: 1; }

/* ---------- S4：动手。一行字 + 两张提示词输入框（两种写法，深色模式）+ 右边一只 30 分钟的表盘；整组 x 176–1424、y 196–708 ---------- */
#p11 .jh-go > * { position: absolute; }
#p11 .go-top { left: 176px; top: 196px; margin: 0; font-size: 52px; line-height: 64px; font-weight: 600; -webkit-text-stroke: .015em currentColor; white-space: nowrap; }
#p11 .go-top .hl { position: relative; white-space: nowrap; }
/* 黑底上的记号笔：不垫在字后面，改成字下面一道黄色粗下划线，从左往右刷出来 */
#p11 .go-top .hl::after { content: ''; position: absolute; left: -.04em; right: -.04em; bottom: -.12em; height: .16em; border-radius: 2px; background: var(--yel); transform-origin: 0 50%; scale: 0 1; transition: scale 520ms var(--ez-out) 420ms; }
#p11.s4 .go-top .hl::after { scale: 1 1; }
#p11 .go-pr { left: 176px; width: 860px; box-sizing: border-box; background: var(--panel); color: var(--fg); border: 1px solid var(--line-2); border-radius: 22px; box-shadow: inset 0 1px 0 rgba(244, 242, 236, .08), inset 0 0 60px rgba(244, 242, 236, .045); }
#p11 .go-pr.pa { top: 292px; height: 158px; }
#p11 .go-pr.pb { top: 472px; height: 236px; }
#p11 .go-pr:not(.on) { rotate: -2.5deg; translate: 0 60px; }
#p11 .go-pr.pb:not(.on) { rotate: 2deg; }
#p11 .go-pr { transition-duration: 600ms; transition-timing-function: var(--ez-out); }
#p11 .go-pr .pk { position: absolute; left: 34px; top: 24px; padding: 6px 14px; border-radius: 8px; background: var(--yel); color: var(--blk); font-size: 22px; line-height: 1.2; font-weight: 700; letter-spacing: .06em; }
#p11 .pr-l { position: absolute; left: 36px; margin: 0; font-size: 34px; line-height: 52px; font-weight: 500; white-space: nowrap; }
#p11 .pa .pr-l { top: 80px; }
#p11 .pb .pr-l { left: 322px; top: 118px; font-size: 32px; }
/* 要填的空：一道黄色短横线 */
#p11 .bl { display: inline-block; width: 104px; height: 1em; margin: 0 10px; vertical-align: -4px; border-bottom: 3px solid var(--yel); text-decoration: none; }
#p11 .pb .bl { width: 92px; }
/* 小截图：擂台背景 + 两个角色 + 托盘里两件物件，黄圈圈住折扇口技客（画出来） */
#p11 .shot { position: absolute; left: 36px; top: 72px; width: 256px; height: 144px; border-radius: 10px; border: 1.5px solid var(--line-2); overflow: hidden; background: var(--blk); }
#p11 .shot img { position: absolute; display: block; }
#p11 .shot .bgi { inset: 0; width: 100%; height: 100%; }
#p11 .shot svg { position: absolute; inset: 0; overflow: visible; }
#p11 .shot ellipse { fill: none; stroke: var(--yel); stroke-width: 3.5; stroke-dasharray: 1 1; stroke-dashoffset: 1; filter: drop-shadow(0 0 6px rgba(245, 196, 0, .55)); transition: stroke-dashoffset 600ms var(--ez-out) 1100ms; }
#p11.s4 .shot ellipse { stroke-dashoffset: 0; }
#p11 .caret { display: inline-block; width: 3px; height: 38px; margin-left: 8px; vertical-align: -7px; background: var(--yel); opacity: 0; }
@keyframes jhBlink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
#p11.cur[data-s="4"] .caret { animation: jhBlink 1.1s linear 1.4s infinite; }
#p11 .send { position: absolute; right: 30px; bottom: 28px; width: 60px; height: 60px; border-radius: 50%; background: var(--yel); display: grid; place-items: center; color: var(--blk); box-shadow: 0 0 0 6px rgba(245, 196, 0, .12); }
/* 表盘：纸白刻度，黄色扇面 + 黄弧扫出半圈（30 分钟），指针跟着转到位；之后一颗纸白光点绕表圈慢慢走 */
#p11 .go-clk { left: 1084px; top: 330px; overflow: visible; }
#p11 .go-clk:not(.on) { translate: 0 40px; scale: .92; }
#p11 .go-clk { transition-duration: 600ms; transition-timing-function: var(--ez-out); }
#p11 .ck-o { fill: none; stroke: var(--line-2); stroke-width: 2; }
#p11 .ck-t .tk { stroke: var(--line-2); stroke-width: 2; stroke-linecap: round; }
#p11 .ck-t .tk-y { stroke: rgba(244, 242, 236, .62); }
#p11 .ck-t .tk-b { stroke: var(--fg); stroke-width: 3; }
#p11 .ck-w { fill: rgba(245, 196, 0, .14); opacity: 0; transition: opacity 500ms linear 1400ms; }
#p11 .ck-a { fill: none; stroke: var(--yel); stroke-width: 7; stroke-linecap: round; stroke-dasharray: 1 1; stroke-dashoffset: 1; transition: stroke-dashoffset 1100ms var(--ez-io) 700ms; filter: drop-shadow(0 0 8px rgba(245, 196, 0, .6)); }
#p11 .ck-h { rotate: 0deg; transition: rotate 1100ms var(--ez-io) 700ms; }
#p11 .ck-h path { fill: none; stroke: var(--yel); stroke-width: 5; stroke-linecap: round; }
#p11 .ck-c { fill: var(--blk); stroke: var(--yel); stroke-width: 4; }
#p11 .ck-orb circle { fill: var(--fg); opacity: 0; }
#p11.s4 .ck-w { opacity: 1; }
#p11.s4 .ck-a { stroke-dashoffset: 0; }
#p11.s4 .ck-h { rotate: 180deg; }
@keyframes jhOrb { from { rotate: 0deg; } to { rotate: 360deg; } }
#p11.cur[data-s="4"] .ck-orb { animation: jhOrb 12s linear 2s infinite; }
#p11.cur[data-s="4"] .ck-orb circle { opacity: .9; transition: opacity 400ms linear 2s; }
#p11.back .go-top .hl::after, #p11.back .ck-w, #p11.back .ck-a, #p11.back .ck-h, #p11.back .shot ellipse { transition-delay: 0s; }
`;

  Deck.page({
    id: 'p11', mod: 2, short: '江湖有拍', title: '江湖有拍：先改一个别人的作品', states: 5, lift: [0, 0, 0, -20, -47], fit: [.88, .92, .85, 1, 1], theme: 'ink',
    steps: ['玩一把', '擂台界面', '分层拆开', '三步实操', '开始动手'],
    html, css,
    mount(root, api) {
      const win = root.querySelector('.jh-win'), fr = win.querySelector('iframe');
      const lay = root.querySelector('.jh-lay');
      const steps = [...root.querySelectorAll('.st')];
      api.qr(root.querySelector('.st .cp'), REPO, 0, '江湖有拍 GitHub');
      let state = 0;

      /* 游戏 iframe：加载完才撤掉封面；被点过就记一笔，离开 S0 时换成空白页（停声） */
      let touched = false;
      const live = () => { const s = fr.getAttribute('src'); return !!s && s !== 'about:blank'; };
      fr.addEventListener('load', () => win.classList.toggle('ready', live()));
      const onBlur = () => { if (document.activeElement === fr) touched = true; };
      addEventListener('blur', onBlur);
      const stop = () => { if (live() && (touched || document.activeElement === fr)) { touched = false; win.classList.remove('ready'); fr.setAttribute('src', 'about:blank'); } };
      const back = () => { if (fr.getAttribute('src') === 'about:blank') { win.classList.remove('ready'); fr.setAttribute('src', GAME); } };

      /* S1、S3：点擂台画面，新标签页打开线上版 */
      const openOnline = () => { if (state === 1 || state === 3) window.open(ONLINE, '_blank', 'noopener'); };
      lay.addEventListener('click', openOnline);
      win.addEventListener('click', openOnline);

      /* S3：点哪一步，哪一步展开；右边小屏跟着变 */
      const setStep = (k) => { steps.forEach((el, i) => el.classList.toggle('cur', i === k)); root.dataset.k = String(k); };
      steps.forEach((el, i) => el.addEventListener('click', () => setStep(i)));
      // 第 2 步：音频素材卡在新标签页打开；没网就看截图
      root.querySelector('.mx-a').addEventListener('click', () => {
        if (navigator.onLine) window.open(CARDS, '_blank', 'noopener'); else api.zoom(IMG + 'audio_cards_full.webp');
      });
      setStep(0);

      // 倒回来时，一次性的动画直接摆到终点（循环的不管）
      const settle = () => {
        for (const a of root.getAnimations({ subtree: true })) {
          if (!(window.CSSAnimation && a instanceof CSSAnimation)) continue;
          const t = a.effect && a.effect.getComputedTiming && a.effect.getComputedTiming();
          if (t && t.iterations !== Infinity) { try { a.finish(); } catch (e) { /* */ } }
        }
      };
      return {
        on(s, o) {
          state = s;
          if (s >= 1) stop(); else back();
          if (s === 3 && o.prev < 3) setStep(0);
          if (o.dir < 0) settle();
        },
        enter(s) { if (s === 0) back(); },
        leave() { stop(); },
        destroy() { removeEventListener('blur', onBlur); },
      };
    },
  });
})();
