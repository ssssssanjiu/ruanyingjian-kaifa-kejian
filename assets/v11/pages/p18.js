/* P18 硬件拆机。黑底主题（ink，v12）。课上不动手拆：只看三维模型、实拍照片和线描图。
   右边一张「观察卡」（深灰块、细框，不算卡片）：三维 Moji → 主板实拍 → 主板线描，同一张卡里换内容；左边是字和标注。
   S0 线索栏在顶部（接 P17）。左边一句；观察卡里 Moji 整机慢慢转（三维，可拖）。
   S1 整机爆炸散开；左边「里面就三样」，外壳 / 电路板 / 元器件三个黄色线描图标依次描边。
   S2 观察卡挪到正中，三维模型推近、淡出，主板实拍淡入；五个带号的圆点轻轻闪（点圆点直接跳到那一步）。
   S3–S7 观察卡回到右边，依次点亮五个热区：零件画黄圈，其余地方压暗（聚光灯）；左边一块细框标注，纸白线连到零件；线索栏对应的那组亮起；标注卡编号旁边写出属于哪一组（v19 线索栏全程用正式名字，和 P19 是同一条）。
     S4 线索栏「传感器」「主控」之间挂一个 ES8311 括号，两路信号点来回跑；S6 从天线画虚线到「大模型」云，虚线一直往上流；S7 小圆屏换成笑脸。
   S8 「固件」旁边出问号，循环箭头从线索栏飞进 ESP32-C5，落定后一直慢慢转；答案是这一屏唯一的主卡（纸色底、黄投影）；四组都打勾。
   S9 一道黄色扫光扫过观察卡，照片换成线描图（黑底黄线，黄框编号签），观察卡缩小，和左边的字一起上下居中；左边逐行出，「嵌入式」盖章。= P19 S0。
   S10 定义（v20 用户「14、15 页传感器、主控、执行器讲了两遍……合并」：原 P19「什么是嵌入式」并进来，P19 整页删掉，
      它的全家福那一步也不要了）：观察卡缩到左边，右边定义主卡 + 空调 / 洗衣机 / 智能插座三个例子（原 P19 S1）。
   线描图和几何数据挂在 window.F18 上（原来给 P19 接龙用；P19 删了，留着不碍事）。 */
(() => {
  /* ---------- 观察卡和照片坐标 ---------- */
  const VX = 660, VY = 244, VW = 868, VH = 548, BW = 2;        // 观察卡（外框）
  const IW = VW - 2 * BW, IH = VH - 2 * BW;                     // 卡内 864 × 544
  const CX0 = 176, CY0 = 250, KK = IH / 490;                    // pcb_photo.jpg（1000×1000）裁这一块铺满卡内
  const CW = IW / KK, CH = IH / KK;
  const r1 = (n) => Math.round(n * 10) / 10;
  const lx = (x) => r1((x - CX0) * KK), ly = (y) => r1((y - CY0) * KK);   // 照片 → 卡内
  const sx = (x) => r1(VX + BW + (x - CX0) * KK), sy = (y) => r1(VY + BW + (y - CY0) * KK);   // 照片 → 画布（S3–S8 卡在右边时）
  const pts = (a) => a.map((p) => p.join(' ')).join(' ');
  // 渲染图 pcb.jpg 左半（Type-C 那面）→ 照片的仿射（9 个零件拟合，平面上误差 5px 内）
  const AF = (x, y) => [r1(.4902 * x - .5217 * y + 570.88), r1(.3947 * x + .3713 * y + 170.21)];
  const quad = (x, y, w, h, d = [0, 0]) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(([a, b]) => { const p = AF(a, b); return [r1(p[0] + d[0]), r1(p[1] + d[1])]; });
  const ell = (cx, cy, r, d = [0, 0]) => { const c = AF(cx, cy), ax = AF(cx + r, cy), ay = AF(cx, cy + r); return { c: [c[0] + d[0], c[1] + d[1]], u: [ax[0] - c[0], ax[1] - c[1]], v: [ay[0] - c[0], ay[1] - c[1]] }; };
  const ellPath = (e) => { let d = ''; for (let i = 0; i <= 36; i++) { const t = i / 36 * Math.PI * 2, x = e.c[0] + e.u[0] * Math.cos(t) + e.v[0] * Math.sin(t), y = e.c[1] + e.u[1] * Math.cos(t) + e.v[1] * Math.sin(t); d += `${i ? 'L' : 'M'}${r1(x)} ${r1(y)}`; } return d + 'Z'; };
  const poly = (a) => 'M' + a.map((p) => p.join(' ')).join('L') + 'Z';

  // 主板顶面轮廓（照片上描的）、背面的 ESP32-C5 模块、屏蔽罩、露出来的天线那一截
  const BOARD = [[285, 438], [302, 421.7], [340, 397.5], [380, 372.6], [420, 347.8], [460, 323], [484, 308], [500, 301], [520, 299], [545, 299], [575, 301], [605, 309], [632, 322], [662, 338], [694, 358], [722, 384], [744, 414], [758, 452], [426, 700], [418, 696], [390, 681.6], [362, 662], [342.4, 645.2], [322.8, 625.6], [306, 603.2], [292, 580.8], [278, 552.8], [266.8, 513.6], [260, 498], [263, 478], [269, 462], [276, 449]];
  const MOD = [[473.3, 318.4], [774.8, 561.2], [563.5, 711.6], [262, 468.8]];
  const SHD = [[467.7, 329.9], [688.3, 507.5], [497.9, 643], [277.3, 465.4]];
  const PRO = [[705, 492], [773, 567], [560, 716], [499.5, 646]];
  const grow = (a, k) => { const c = a.reduce((s, p) => [s[0] + p[0] / a.length, s[1] + p[1] / a.length], [0, 0]); return a.map(([x, y]) => [r1(c[0] + (x - c[0]) * k), r1(c[1] + (y - c[1]) * k)]); };
  const P = { mic: [371.5, 619], boot: [575, 321], led: [504, 312], jst: [490, 431], es: [408, 514], esp: [483, 486.5], espDot: [560, 520], ant: [634, 605], cloud: [862, 322] };

  /* ---------- 五个热区 ---------- */
  const HS = [
    { name: '麦克风和 BOOT 键', dot: P.mic, rings: [[P.mic, 30], [P.boot, 40]] },
    { name: 'ES8311 音频芯片', dot: P.es, rings: [[P.es, 38]] },
    { name: 'ESP32-C5 主控芯片', dot: P.espDot, poly: grow(SHD, 1.04) },
    { name: '板载天线（Wi-Fi 6）', dot: P.ant, poly: grow(PRO, 1.08) },
    { name: '圆屏、喇叭、指示灯', dot: P.jst, rings: [[P.jst, 54], [P.led, 20]] },
  ];
  const circ = (c, r) => `M${r1(c[0] - r)} ${c[1]}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  const holes = (h) => (h.rings ? h.rings.map(([c, r]) => circ(c, r + 8)).join('') : poly(grow(h.poly, 1.06)));
  const CROP = `M${CX0} ${CY0}h${r1(CW)}v${r1(CH)}h${r1(-CW)}Z`;

  /* ---------- 线描图（照片坐标，黑底黄线）：P18 S9 和 P19 共用 ---------- */
  function lineArt() {
    const q = (x, y, w, h, d) => `<path d="${poly(quad(x, y, w, h, d))}"/>`;
    let s = '';
    s += `<path class="la-b" d="${poly(BOARD)}"/>`;                                   // 板子
    s += `<path class="la-t" d="M${pts(BOARD.slice(18).concat([BOARD[0]]).map(([x, y]) => [x, y + 7]))}"/>`;   // 板厚
    s += `<path class="la-x" d="${poly(MOD)}"/><path class="la-x" d="${poly(SHD)}"/>`; // 背面的模块（虚线）
    s += `<path class="la-p" d="${poly(PRO)}"/>`;                                    // 露出来的天线
    // 天线走线：在露出来那一截里来回折
    const o = PRO[2], u = [(PRO[1][0] - o[0]) / 260, (PRO[1][1] - o[1]) / 260], v = [(PRO[3][0] - o[0]) / 92.5, (PRO[3][1] - o[1]) / 92.5];
    const at = (a, b) => `${r1(o[0] + u[0] * a + v[0] * b)} ${r1(o[1] + u[1] * a + v[1] * b)}`;
    let m = `M${at(22, 74)}`; for (let i = 0; i < 6; i++) { const a = 40 + i * 34; m += `L${at(a, 74)}L${at(a, 18)}L${at(a + 17, 18)}L${at(a + 17, 74)}`; }
    s += `<path class="la-m" d="${m}"/>`;
    // Type-C、BOOT 键、指示灯、喇叭插座：照片上直接描
    s += `<path d="M621 349L688 301L775 362L707 412Z M621 349L623 376L708 440L776 391L775 362 M707 412L708 440"/><path class="la-i" d="M650 352L688 326L740 362L702 389Z"/>`;
    s += `<path d="M540 300L606 302L612 341L534 338Z"/><path class="la-i" d="M565 312L585 312L587 329L563 329Z"/>`;
    s += `<path d="M496 306L512 305L513 320L497 321Z"/>`;
    s += `<path d="M436 424L492 386L548 414L494 455Z M436 424L437 452L495 484L549 440L548 414 M494 455L495 484"/><path class="la-i" d="M456 424L492 400L528 418L492 442Z"/>`;
    // 平贴在板上的零件：用仿射从渲染图换算
    s += q(115, 538, 70, 72, [0, -4.8]);                                               // SOIC-8
    s += q(270, 563, 75, 74);                                                          // ES8311
    s += q(365, 738, 67, 62, [3.7, 4.6]) + `<path d="${ellPath(ell(403, 772, 7, [3.7, 4.6]))}"/>`;   // 麦克风 + 声孔
    s += `<path d="${ellPath(ell(397, 455, 38, [4, 0]))}"/><path d="${ellPath(ell(397, 455, 18, [4, 0]))}"/>`;   // 铜柱
    s += `<path d="${ellPath(ell(128, 345, 15, [2.4, 4.2]))}"/><path d="${ellPath(ell(128, 400, 15, [2.4, 2]))}"/>`;   // 测试点
    s += `<path d="${ellPath(ell(340, 505, 26, [3, 2]))}"/>`;                           // 丝印笑脸的圈
    [[225, 250, 45, 50], [345, 340, 50, 55], [455, 385, 40, 55], [430, 510, 40, 35], [460, 585, 40, 40], [472, 655, 46, 57], [482, 738, 38, 40],
      [186, 262, 26, 20], [186, 296, 26, 20], [240, 300, 26, 22], [124, 440, 24, 16], [124, 466, 24, 16], [124, 492, 24, 16], [232, 540, 30, 18], [232, 574, 30, 18], [232, 608, 30, 18], [398, 508, 34, 18], [398, 540, 34, 18], [400, 600, 34, 18]]
      .forEach(([x, y, w, h]) => { s += q(x, y, w, h, [2, 0]); });
    return s;
  }
  // 编号签：五个零件旁边（照片坐标，签的中心）
  const TAGS = [[P.mic, [-58, 36]], [P.es, [-62, -4]], [[448, 292], [0, 0]], [P.ant, [70, 58]], [[512, 276], [0, 0]]];
  const tagsHTML = () => TAGS.map(([p, d], i) => `<b class="la-n" style="left:${lx(p[0] + d[0])}px;top:${ly(p[1] + d[1])}px">0${i + 1}</b>`).join('');

  /* ---------- 小插图 ---------- */
  const L = 'fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';
  const ICO3 = [
    `<svg viewBox="0 0 64 64" ${L}><path class="draw" pathLength="1" d="M10 40a22 22 0 0 1 44 0"/><path class="draw" pathLength="1" d="M10 40h44"/><path class="draw" pathLength="1" d="M18 40a14 14 0 0 1 28 0"/></svg>`,
    `<svg viewBox="0 0 64 64" ${L}><path class="draw" pathLength="1" d="M10 14h44v36H10z"/><path class="draw" pathLength="1" d="M18 24h10v8h12M18 42h8l6-6h14"/><circle cx="46" cy="24" r="3"/></svg>`,
    `<svg viewBox="0 0 64 64" ${L}><path class="draw" pathLength="1" d="M14 18h20v20H14z"/><path class="draw" pathLength="1" d="M18 14v4M24 14v4M30 14v4M18 38v4M24 38v4M30 38v4"/><path class="draw" pathLength="1" d="M42 30h4v18h-4zM44 26v4M44 48v4"/></svg>`,
  ];
  const wave = (x, y) => `<path d="M${x} ${y}c6 -14 10 -14 16 0s10 14 16 0 10 -14 16 0 10 14 16 0"/>`;
  const esSvg = `<svg class="es-a" viewBox="0 0 420 112" aria-hidden="true">
    <circle class="es-p p1" cx="98" cy="30" r="6"/><circle class="es-p p2" cx="98" cy="82" r="6"/>
    <g class="wv">${wave(14, 30)}</g><path class="ar" d="M96 30h40m-8 -7l8 7-8 7"/><path class="ar" d="M244 30h40m-8 -7l8 7-8 7"/><text class="bits" x="294" y="39">0101</text>
    <text class="bits" x="14" y="91">0101</text><path class="ar" d="M96 82h40m-8 -7l8 7-8 7"/><path class="ar" d="M244 82h40m-8 -7l8 7-8 7"/><g class="wv">${wave(294, 82)}</g>
    <rect class="chipb" x="150" y="16" width="80" height="80" rx="8"/><text class="chipt" x="190" y="61">ES8311</text></svg>`;
  const faceSvg = `<svg class="face" viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="32"/><g class="fc"><circle class="ey" cx="26" cy="31" r="4"/><circle class="ey" cx="46" cy="31" r="4"/><path class="mo" d="M25 44c6 7 16 7 22 0"/></g></svg>`;

  /* ---------- 标注卡（S3–S7） ---------- */
  const CR = 596;   // 标注卡右边线
  const A = HS.map((h) => ({ ...h }));
  // 每张卡中心的 y（对着连线），连线路径（画布坐标）
  // 水平线 y（画布）和多边形左边的交点 → 画布 x
  const py = (Y) => CY0 + (Y - VY - BW) / KK;
  const edgeX = (pl, Y) => { const y = py(Y); let m = 1e9; pl.forEach((a, i) => { const b = pl[(i + 1) % pl.length]; if ((a[1] - y) * (b[1] - y) <= 0 && a[1] !== b[1]) m = Math.min(m, a[0] + (y - a[1]) / (b[1] - a[1]) * (b[0] - a[0])); }); return sx(m); };
  const XA = r1(edgeX(grow(PRO, 1.08), 592) - 6);
  const yB = sy(P.boot[1]), yM = sy(P.mic[1]), yL = sy(P.led[1]), yJ = sy(P.jst[1]);
  const LEAD = [
    { y: r1((yB + yM) / 2), d: `M${CR} ${r1((yB + yM) / 2)}H630M630 ${yB}V${yM}M630 ${yB}H${r1(sx(P.boot[0]) - 46 * KK)}M630 ${yM}H${r1(sx(P.mic[0]) - 36 * KK)}`, ends: [[CR, r1((yB + yM) / 2)], [r1(sx(P.boot[0]) - 46 * KK), yB], [r1(sx(P.mic[0]) - 36 * KK), yM]] },
    { y: sy(P.es[1]), d: `M${CR} ${sy(P.es[1])}H${r1(sx(P.es[0]) - 44 * KK)}`, ends: [[CR, sy(P.es[1])], [r1(sx(P.es[0]) - 44 * KK), sy(P.es[1])]] },
    { y: sy(P.esp[1]), d: `M${CR} ${sy(P.esp[1])}H${r1(sx(303.5) - 8)}`, ends: [[CR, sy(P.esp[1])], [r1(sx(303.5) - 8), sy(P.esp[1])]] },
    { y: 592, d: `M${CR} 592H${XA}`, ends: [[CR, 592], [XA, 592]] },
    { y: r1((yL + yJ) / 2), d: `M${CR} ${r1((yL + yJ) / 2)}H630M630 ${yL}V${yJ}M630 ${yL}H${r1(sx(P.led[0]) - 26 * KK)}M630 ${yJ}H${r1(sx(P.jst[0]) - 60 * KK)}`, ends: [[CR, r1((yL + yJ) / 2)], [r1(sx(P.led[0]) - 26 * KK), yL], [r1(sx(P.jst[0]) - 60 * KK), yJ]] },
  ];
  // 卡高按内容算死（边框 + 上下留白 46 + 页眉 48 + 名字 + 10 + 每行 40.6），好让连线对准卡的中线
  const CARD = [
    { t: '麦克风和 BOOT 键', m: '听声音、接按键的耳朵和开关', k: 'ear', g: 0, h: 192 },
    { t: 'ES8311 音频芯片', m: '处理声音信号的音频翻译官', h: 316, extra: esSvg },
    { t: 'ESP32-C5 主控芯片', m: '整台机器的大脑', k: 'chip', g: 1, h: 202, big: true },
    { t: '板载天线（Wi-Fi 6）', m: '连上网<br>找云端大模型帮忙', h: 232 },
    { t: '圆屏、喇叭、指示灯', m: '做表情、发声、闪灯的脸和嘴巴', face: true, g: 2, h: 212 },
  ];
  const DY = [0, 0, 0, 0, 0];
  const cardTop = (i) => r1(Math.max(232, Math.min(852 - CARD[i].h, LEAD[i].y - CARD[i].h / 2 + DY[i])));
  const cardsHTML = CARD.map((c, i) => {
    const s = i + 3;
    return `<div class="ac${c.big ? ' big' : ''}" data-in="${s}" data-out="${s + 1}" style="top:${cardTop(i)}px;height:${c.h}px">
      <div class="ac-h"><span class="ac-l"><i class="ac-n">0${i + 1}</i>${c.g != null ? `<em class="ac-g">${Kit4.GROUPS[c.g].formal}</em>` : ''}</span>${c.k ? `<i class="ac-k">${Kit4.icon(c.k, 30)}</i>` : ''}${c.face ? faceSvg : ''}</div>
      <b class="ac-t">${c.t}</b><p class="ac-m">${c.m}</p>${c.extra ? `<div class="ac-x">${c.extra}</div>` : ''}</div>`;
  }).join('');
  const leadHTML = LEAD.map((l, i) => `<path class="draw" data-in="${i + 3}" data-out="${i + 4}" style="--i:3" pathLength="1" d="${l.d}"/>` +
    l.ends.map(([x, y]) => `<circle class="ldot" data-in="${i + 3}" data-out="${i + 4}" style="--i:6" cx="${x}" cy="${y}" r="5.5"/>`).join('')).join('');
  // S9：观察卡按右上角缩到 .8，再往下挪 S9Y，和左边的字一起在 y 224–860 里上下居中（P19 S0 照抄）
  const S9K = .8, S9Y = 46, S9T = 365;   // 缩放、下移、左边那段字的顶

  // 照片上的黄圈 / 压暗层 / 圆点
  const ringSvg = HS.map((h, i) => {
    const s = i + 3, sh = h.rings ? h.rings.map(([c, r]) => `<path class="draw rg-k" data-in="${s}" data-out="${s + 1}" pathLength="1" d="${circ(c, r)}"/><path class="draw rg-y" data-in="${s}" data-out="${s + 1}" pathLength="1" d="${circ(c, r)}"/>`).join('')
      : `<path class="draw rg-k${i === 2 ? ' fat' : ''}" data-in="${s}" data-out="${s + 1}" pathLength="1" d="${poly(h.poly)}"/><path class="draw rg-y${i === 2 ? ' fat' : ''}" data-in="${s}" data-out="${s + 1}" pathLength="1" d="${poly(h.poly)}"/>`;
    return sh;
  }).join('');
  const dimSvg = HS.map((h, i) => `<path class="dm" data-at="${i + 3}-${i + 3}:on${i === 2 ? ' 8-8:on2' : ''}" fill-rule="evenodd" d="${CROP}${holes(h)}"/>`).join('');
  const dotsHTML = HS.map((h, i) => `<button class="hs" data-h="${i}" data-at="${i + 3}-${i + 3}:sel" style="left:${lx(h.dot[0])}px;top:${ly(h.dot[1])}px" aria-label="${h.name}"><i>${i + 1}</i><span class="hs-tip">${h.name}</span></button>`).join('');

  const BAR = Kit4.bar({ names: 'formal', at: ['3-3:lit 4:done', '5-5:lit 6:done', '7-7:lit 8:done', '8-8:lit 8:done'] });

  /* ---------- S10 定义 + 三个例子（v20 从原 P19 S1 搬过来：P19「什么是嵌入式」并进这一页） ---------- */
  const DL = 'fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';
  const CL = 740, DT = 332, DH = 102, ET = DT + DH + 40;   // 定义主卡的左、顶、高；例子面板的顶
  const V10 = { k: .62, x: r1(96 - (VX + VW * (1 - .62))), y: 346 - VY };   // 观察卡缩到左边：左上角落在 (96, 346)（卡按右上角缩放）
  const I120 = (b, c) => `<svg class="ec-s ${c}" viewBox="0 0 120 90" width="120" height="90" ${DL}>${b}</svg>`;
  const EC = [
    { t: '空调', d: '只管控温 <span class="nm"><b class="a">28</b><b class="b">26</b></span>°', ic: I120('<rect x="10" y="10" width="100" height="36" rx="8"/><path d="M20 38h80"/><rect x="80" y="18" width="20" height="11" rx="2"/><path class="air" d="M34 56c5 6-5 10 0 18M60 56c5 6-5 10 0 18M86 56c5 6-5 10 0 18"/>', 'e-ac') },
    { t: '洗衣机', d: '只管洗衣', ic: I120('<rect x="32" y="3" width="56" height="84" rx="8"/><path d="M32 19h56"/><circle cx="42" cy="11" r="2.5"/><circle cx="60" cy="53" r="21"/><g class="drum"><circle cx="60" cy="53" r="12"/><path d="M60 41v7M51 60l5-4M69 60l-5-4"/></g>', 'e-wm') },
    { t: '智能插座', d: '只管通断', ic: I120('<rect x="36" y="6" width="48" height="62" rx="12"/><path d="M52 22v12M68 22v12"/><circle class="led" cx="60" cy="52" r="5.5"/><path d="M60 68v16"/>', 'e-pg') },
  ];
  const exHTML = EC.map((c, i) => `<div class="ec" data-in="10" style="--i:${5 + i * 4};left:${CL + i * 270}px"><i class="ec-i">${c.ic}</i><b class="ec-t">${c.t}</b><span class="ec-d">${c.d}</span></div>`).join('');

  Deck.page({
    id: 'p18', mod: 3, short: '拆机', title: '硬件拆机：什么是嵌入式', states: 11, chain: true, theme: 'ink',
    steps: ['整机', '三样', '主板', '麦克风', '翻译官', '大脑', '天线', '脸和嘴巴', '固件', '嵌入式', '定义'],
    html: `
${BAR}
<svg class="brk" data-in="4" data-out="5" viewBox="0 0 1600 900" aria-hidden="true"><path class="draw" pathLength="1" d="M248 200V216H616V200"/></svg>
<b class="brk-t" data-in="4" data-out="5" style="--i:4">ES8311</b>

<div class="l0" data-out="1">
  <p class="q">看看一台真机器的里面</p>
  <p class="q q2">这四样，各在哪？</p>
</div>
<div class="l1" data-in="1" data-out="2">
  <p class="q">里面就三样</p>
  ${['外壳', '电路板', '元器件'].map((w, i) => `<div class="l1-r" style="--i:${2 + i * 3}"><i class="l1-i">${ICO3[i]}</i><b>${w}</b></div>`).join('')}
</div>

<div class="vw">
  <div class="v3d"></div>
  <img class="v3f" src="assets/cases/moji/front.jpg" alt="Moji 2 整机">
  <svg class="vp" viewBox="${CX0} ${CY0} ${r1(CW)} ${r1(CH)}" preserveAspectRatio="none" aria-hidden="true">
    <image href="assets/cases/moji/pcb_photo.jpg" x="0" y="0" width="1000" height="1000"/>
    ${dimSvg}
    <g class="xr" data-at="5-5:on 8-8:on2"><path d="${poly(MOD)}"/><path d="${poly(SHD)}"/></g>
    ${ringSvg}
    <path class="draw cl-d" data-in="6" data-out="7" style="--i:4" pathLength="1" d="M${PRO[1][0]} ${PRO[1][1]}H${P.cloud[0]}V${P.cloud[1] + 34}"/>
    <path class="draw rg-k fat" data-in="8" data-out="9" style="--i:14" pathLength="1" d="${poly(grow(SHD, 1.04))}"/><path class="draw rg-y fat" data-in="8" data-out="9" style="--i:14" pathLength="1" d="${poly(grow(SHD, 1.04))}"/>
  </svg>
  <span class="xr-t" data-at="5-5:on" style="left:${lx(SHD[0][0]) + 8}px;top:${ly(SHD[0][1]) - 44}px">背面</span>
  <div class="cld" data-in="6" data-out="7" style="--i:9;left:${lx(P.cloud[0])}px;top:${ly(P.cloud[1])}px">${Kit4.icon('cloud', 112, 1.6)}<span>大模型</span></div>
  <i class="lp" data-in="8" data-out="9" style="left:${lx(P.esp[0])}px;top:${ly(P.esp[1])}px">${Kit4.icon('loop', 34)}</i>
  <svg class="va" viewBox="${CX0} ${CY0} ${r1(CW)} ${r1(CH)}" preserveAspectRatio="none" aria-hidden="true">${lineArt()}</svg>
  <div class="la-tags">${tagsHTML()}</div>
  <div class="hs-l">${dotsHTML}</div>
  <i class="scan" aria-hidden="true"></i>
</div>
<p class="cred" data-in="2" data-out="9"><span class="todo">待换：高清实拍</span><a href="https://oshwhub.com/movecall/moji2" target="_blank" rel="noopener">图：movecall「Moji 2」开源项目 · CC BY-SA 4.0</a></p>

<svg class="ld" viewBox="0 0 1600 900" aria-hidden="true">${leadHTML}</svg>
${cardsHTML}

<div class="l8" data-in="8" data-out="9">
  <p class="q">固件呢？</p>
  <p class="q8">翻遍了也找不到</p>
  <div class="ans"><b>它就住在主控芯片里</b><span>你看不见它，<br>但它决定了什么时候做什么</span></div>
</div>

<div class="l9" data-out="10">
  <p class="s9a" data-in="9" style="--i:4">往里一看：没有 Windows，也没有手机桌面</p>
  <p class="s9a" data-in="9" style="--i:8">只有一块指甲盖大的芯片，带着麦克风、喇叭和屏幕</p>
  <i class="s9r" data-in="9" style="--i:12"></i>
  <p class="s9b" data-in="9" style="--i:14">这种藏在设备里、专门干一件事的<br>小计算机系统，叫<b class="stp fx-stamp" data-in="9" style="--i:22">嵌入式</b></p>
</div>
<p class="def" data-in="10" style="--i:2">藏在设备里、专门干一件事的计算机系统</p>
${exHTML}`,
    css: `
/* ---------- 线索栏下的括号（S4）：ES8311 挂在「传感器」和「主控」之间 ---------- */
#p18 .brk { position: absolute; left: 0; top: 0; width: 1600px; height: 900px; pointer-events: none; overflow: visible; }
#p18 .brk path { fill: none; stroke: var(--rule); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
#p18 .brk-t { position: absolute; left: 432px; top: 216px; translate: -50% -50%; height: 30px; padding: 0 12px; border-radius: 6px; background: var(--yel); color: var(--blk); font: 600 20px/30px var(--k-mono); letter-spacing: .04em; }
#p18 .brk-t:not(.on) { translate: -50% -30% !important; }

/* ---------- 左栏通用 ---------- */
#p18 .q { margin: 0; font-size: 44px; line-height: 1.3; font-weight: 600; -webkit-text-stroke: .015em currentColor; color: var(--fg); }
#p18 .l0 { position: absolute; left: 96px; top: 456px; width: 540px; transition-duration: 360ms; }
#p18 .l0 .q2 { margin-top: 6px; }
/* S0 进页：观察卡从下面浮上来转正，两行问题依次出（只在往前进页时播） */
@keyframes p18card { from { opacity: 0; transform: translateY(70px) rotate(2.5deg); } }
@keyframes p18q { from { opacity: 0; transform: translateX(-36px); } }
#p18.cur:not(.s1):not(.back):not(.instant) .vw { animation: p18card 760ms var(--ez-out) 60ms both; }
#p18.cur:not(.s1):not(.back):not(.instant) .l0 .q { animation: p18q 560ms var(--ez-out) 420ms both; }
#p18.cur:not(.s1):not(.back):not(.instant) .l0 .q2 { animation-delay: 600ms; }
#p18 .l1 { position: absolute; left: 96px; top: 300px; width: 520px; }
#p18 .l1-r { display: flex; align-items: center; gap: 22px; margin-top: 30px; transition: opacity 300ms var(--ez), translate 420ms var(--ez-out); transition-delay: calc(var(--i) * 90ms); }
#p18 .l1:not(.on) .l1-r { opacity: 0; translate: -24px 0; }
#p18 .l1-r b { font-size: 34px; font-weight: 600; -webkit-text-stroke: .012em currentColor; }
#p18 .l1-i { flex: none; width: 76px; height: 76px; border-radius: 18px; border: 1.5px solid var(--line-2); display: flex; align-items: center; justify-content: center; color: var(--yel); }
#p18 .l1-i svg { width: 56px; height: 56px; }
#p18 .l1-i .draw { transition-delay: calc(var(--i) * 90ms + 200ms); }
#p18 .l1:not(.on) .l1-i .draw { stroke-dashoffset: 1; }

/* ---------- 观察卡：深灰块 + 细框（照片、模型、线描都装在里面，不算卡片，不加投影） ---------- */
#p18 .vw { position: absolute; left: ${VX}px; top: ${VY}px; width: ${VW}px; height: ${VH}px; border: ${BW}px solid rgba(244, 242, 236, .22); border-radius: 22px; background: var(--panel); overflow: hidden; transform-origin: 100% 0; transition: translate 760ms var(--ez-out), scale 760ms var(--ez-out); }
#p18.s2:not(.s3) .vw { translate: ${r1(800 - (VX + VW / 2))}px 0; }
#p18.s9 .vw { scale: ${S9K}; translate: 0 ${S9Y}px; }
#p18.s10 .vw { scale: ${V10.k}; translate: ${V10.x}px ${V10.y}px; }
#p18 .v3d { position: absolute; inset: 0; opacity: 0; transition: opacity 600ms, scale 900ms var(--ez-io); transform-origin: 54% 52%; }
#p18 .v3d.ready { opacity: 1; }
#p18.s2 .v3d { opacity: 0; scale: 2.4; }
#p18 .v3d canvas { display: block; width: 100%; height: 100%; touch-action: none; }
#p18 .v3f { position: absolute; left: 50%; top: 50%; width: 400px; height: 400px; margin: -200px 0 0 -200px; border-radius: 18px; object-fit: cover; opacity: 0; transition: opacity 400ms; }
#p18 .vw.nogl .v3f { opacity: 1; }
#p18.s2 .vw.nogl .v3f { opacity: 0; }
#p18 .vp, #p18 .va { position: absolute; left: 0; top: 0; width: ${IW}px; height: ${IH}px; }
#p18 .vp { opacity: 0; scale: 1.12; transition: opacity 700ms 250ms, scale 900ms var(--ez-out) 150ms; }
#p18.s2 .vp { opacity: 1; scale: 1; }
#p18.s9 .vp { opacity: 0; transition-delay: 0s; }
/* 聚光灯：没点到的地方压暗 */
#p18 .dm { fill: rgba(11, 11, 13, .62); opacity: 0; transition: opacity 420ms var(--ez); }
#p18 .dm.on, #p18 .dm.on2 { opacity: 1; }
#p18 .xr path { fill: none; stroke: rgba(244, 242, 236, .9); stroke-width: 2; stroke-dasharray: 7 6; opacity: 0; transition: opacity 400ms; }
#p18 .xr.on path, #p18 .xr.on2 path { opacity: .85; }
#p18 .xr-t { position: absolute; height: 30px; padding: 0 10px; border-radius: 6px; background: var(--yel); color: var(--blk); font: 600 20px/30px var(--k-cjk); opacity: 0; transition: opacity 300ms 300ms; }
#p18 .xr-t.on { opacity: 1; }
#p18 .rg-k, #p18 .rg-y, #p18 .cl-d { fill: none; stroke-linecap: round; stroke-linejoin: round; }
#p18 .rg-k { stroke: var(--blk); stroke-width: 6.4; }
#p18 .rg-y { stroke: var(--yel); stroke-width: 3.2; }
#p18 .rg-k.fat { stroke-width: 9; } #p18 .rg-y.fat { stroke-width: 5; }
#p18 .vp .draw { transition-delay: calc(250ms + var(--i, 0) * var(--stag)); }
#p18 .cl-d { stroke: var(--fg); stroke-width: 2.6; }
#p18 .cl-d.on { stroke-dasharray: .018 .014; transition: none; }
/* S6：天线到云的虚线一直往上流 */
#p18.cur[data-s="6"] .cl-d.on { animation: p18flow 1.1s linear infinite; }
@keyframes p18flow { to { stroke-dashoffset: -.064; } }
#p18 .cld { position: absolute; width: 112px; height: 112px; translate: -50% -50%; color: var(--fg); transition-duration: 420ms; }
#p18 .cld:not(.on) { translate: -50% -30% !important; }
#p18 .cld svg { position: absolute; inset: 0; fill: rgba(11, 11, 13, .6); }
#p18 .cld span { position: absolute; right: calc(100% - 4px); top: 50%; translate: 0 -50%; height: 32px; padding: 0 10px; border-radius: 6px; background: var(--yel); color: var(--blk); font: 600 20px/32px var(--k-cjk); white-space: nowrap; }
#p18 .lp { position: absolute; width: 56px; height: 56px; translate: -50% -50%; border-radius: 50%; background: var(--yel); border: 2.5px solid var(--blk); box-shadow: 0 0 22px rgba(245, 196, 0, .55); display: flex; align-items: center; justify-content: center; color: var(--blk); font-style: normal; }
#p18 .lp:not(.on) { translate: -50% -50% !important; }
/* S8：固件住进芯片以后，循环箭头一直慢慢转 */
#p18 .lp svg { display: block; }
#p18.cur[data-s="8"] .lp.on svg { animation: p18spin 3.2s linear 1.6s infinite; }
@keyframes p18spin { to { rotate: 360deg; } }
/* 线描图：黑底黄线 */
#p18 .va { opacity: 0; transition: opacity 800ms var(--ez); }
#p18.s9 .va { opacity: 1; }
#p18 .va path { fill: none; stroke: var(--yel); stroke-width: 1.5; stroke-linejoin: round; stroke-linecap: round; vector-effect: non-scaling-stroke; }
#p18 .va .la-b { stroke-width: 2.2; }
#p18 .va .la-t, #p18 .va .la-i { opacity: .5; }
#p18 .va .la-x { stroke-dasharray: 6 6; opacity: .6; }
#p18 .va .la-m { opacity: .75; }
#p18 .la-tags { position: absolute; inset: 0; pointer-events: none; }
#p18 .la-n { position: absolute; translate: -50% -50%; box-sizing: border-box; height: 34px; padding: 0 9px; border-radius: 6px; border: 1.5px solid var(--yel); background: var(--panel); color: var(--yel); font: 700 25px/31px var(--k-mono); opacity: 0; scale: .6; transition: opacity 260ms, scale 360ms cubic-bezier(.3,1.5,.5,1); }
#p18.s9 .la-n { opacity: 1; scale: 1; transition-delay: 900ms; }
#p18.s10 .la-n { opacity: 0; scale: .6; transition-delay: 0s !important; }
#p18.s9 .la-n:nth-child(2) { transition-delay: 990ms; } #p18.s9 .la-n:nth-child(3) { transition-delay: 1080ms; } #p18.s9 .la-n:nth-child(4) { transition-delay: 1170ms; } #p18.s9 .la-n:nth-child(5) { transition-delay: 1260ms; }
/* S9 往前翻进来：一道黄色扫光从左扫到右，照片在它身后换成线描（只动 translate / opacity） */
#p18 .scan { position: absolute; left: 0; top: 0; width: 160px; height: 100%; translate: -200px 0; opacity: 0; pointer-events: none; z-index: 4;
  background: linear-gradient(90deg, rgba(245, 196, 0, 0), rgba(245, 196, 0, .16) 40%, rgba(255, 226, 122, .85) 50%, rgba(245, 196, 0, .16) 60%, rgba(245, 196, 0, 0)); }
#p18.anim[data-s="9"] .scan { animation: p18scan 1100ms var(--ez-io) 80ms both; }
@keyframes p18scan { 0% { translate: -200px 0; opacity: 0; } 12% { opacity: 1; } 88% { opacity: 1; } 100% { translate: ${IW + 40}px 0; opacity: 0; } }
/* 热区圆点：黄底黑边带号，轻轻闪；点了直接跳 */
#p18 .hs-l { position: absolute; inset: 0; pointer-events: none; }
#p18 .hs { position: absolute; width: 32px; height: 32px; margin: -16px 0 0 -16px; padding: 0; border: 2.5px solid var(--blk); border-radius: 50%; background: var(--yel); color: var(--blk); font: 700 20px/1 var(--k-mono); cursor: pointer; pointer-events: auto; opacity: 0; scale: .4; transition: opacity 260ms, scale 380ms cubic-bezier(.3,1.5,.5,1); }
#p18 .hs i { font-style: normal; }
#p18 .hs::after { content: ''; position: absolute; inset: -9px; border-radius: 50%; border: 2px solid var(--blk); opacity: 0; }
#p18.s2 .hs { opacity: 1; scale: 1; transition-delay: calc(700ms + var(--k, 0) * 90ms); }
#p18.s8 .hs, #p18 .hs.sel { opacity: 0 !important; scale: .4 !important; pointer-events: none; transition-delay: 0s !important; }
#p18.cur.s2:not(.s8) .hs::after { animation: p18ping 2.2s ease-out infinite; }
@keyframes p18ping { 0% { opacity: .7; scale: .7; } 70%, 100% { opacity: 0; scale: 1.35; } }
#p18 .hs-tip { position: absolute; left: 50%; bottom: calc(100% + 12px); translate: -50% 6px; height: 34px; padding: 0 12px; border-radius: 6px; background: var(--blk); color: var(--yel); font: 600 20px/34px var(--k-cjk); white-space: nowrap; opacity: 0; pointer-events: none; transition: opacity 160ms, translate 160ms; }
#p18 .hs:hover .hs-tip { opacity: 1; translate: -50% 0; }
#p18 .hs:hover { scale: 1.12; }
#p18 .cred { position: absolute; right: 72px; top: 818px; margin: 0; display: flex; align-items: center; gap: 14px; font-size: 20px; line-height: 28px; color: var(--mute); transition-duration: 300ms; }
#p18 .cred a { color: inherit; text-decoration: none; border-bottom: 1.5px solid var(--line-2); }
#p18 .cred a:hover { color: var(--fg); border-color: var(--fg); }
#p18 .cred:not(.on) { translate: 0 0 !important; }

/* ---------- 标注 + 连线（S3–S7）：标注不用白卡，深灰面板 + 1px 细框；连线纸白，端点圆点 ---------- */
#p18 .ld { position: absolute; left: 0; top: 0; width: 1600px; height: 900px; pointer-events: none; overflow: visible; z-index: 2; }
#p18 .ld path { fill: none; stroke: var(--rule); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
#p18 .ld .ldot { fill: var(--rule); transition: opacity 200ms; transition-delay: calc(var(--i) * var(--stag)); }
#p18 .ld .ldot:not(.on) { opacity: 0; translate: none; }
#p18 .ac { position: absolute; left: 96px; width: 500px; box-sizing: border-box; padding: 22px 28px 24px; border: 1px solid var(--line-2); border-radius: 18px; background: var(--panel); box-shadow: inset 0 0 32px rgba(244, 242, 236, .04); transition-duration: 560ms; transition-timing-function: var(--ez-out); }
#p18 .ac:not(.on) { translate: -40px 0 !important; rotate: -2.5deg; }
#p18 .ac.off { translate: 0 -24px !important; rotate: 0deg; }
#p18 .ac-h { display: flex; align-items: center; justify-content: space-between; height: 36px; margin-bottom: 12px; }
#p18 .ac-h:has(.face) { height: 56px; }
#p18 .ac-n { height: 32px; padding: 0 10px; border-radius: 6px; background: var(--yel); color: var(--blk); font: 700 20px/32px var(--k-mono); font-style: normal; letter-spacing: .06em; }
/* v19 线索栏全程用正式名字：这张卡属于哪一组，编号旁边写出来（细框胶囊，和线索栏一样） */
#p18 .ac-l { display: flex; align-items: center; gap: 14px; }
#p18 .ac-g { height: 32px; box-sizing: border-box; padding: 0 12px; border: 1.5px solid var(--line-2); border-radius: 999px; font: 500 20px/29px var(--k-latin); font-style: normal; color: var(--fg); white-space: nowrap; }
#p18 .ac-k { width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; color: var(--yel); font-style: normal; }
#p18 .ac-t { display: block; font-size: 34px; line-height: 1.25; font-weight: 600; -webkit-text-stroke: .012em currentColor; }
#p18 .ac-m { margin: 10px 0 0; font-size: 28px; line-height: 1.45; color: var(--fg-2); }
#p18 .ac.big .ac-t { font-size: 40px; }
#p18 .ac.big { border: 2px solid var(--yel); box-shadow: inset 0 0 36px rgba(245, 196, 0, .08), 0 0 0 6px rgba(245, 196, 0, .07), 0 0 36px rgba(245, 196, 0, .18); }
#p18 .ac-x { margin-top: 12px; }
#p18 .es-a { display: block; width: 420px; height: 112px; overflow: visible; }
#p18 .es-a path { fill: none; stroke: var(--fg); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
#p18 .es-a .bits { font: 700 26px/1 var(--k-mono); fill: var(--fg); letter-spacing: .06em; }
#p18 .es-a .chipb { fill: var(--yel); stroke: var(--yel); stroke-width: 2.6; }
#p18 .es-a .chipt { font: 700 20px/1 var(--k-mono); letter-spacing: -.03em; fill: var(--blk); text-anchor: middle; }
#p18 .es-a .es-p { fill: var(--yel); stroke: rgba(245, 196, 0, .35); stroke-width: 6; opacity: 0; }
#p18.cur[data-s="4"] .es-a .es-p { animation: p18run 1.8s linear infinite; }
#p18.cur[data-s="4"] .es-a .p2 { animation-delay: .9s; }
@keyframes p18run { 0% { translate: 0 0; opacity: 0; } 8%, 88% { opacity: 1; } 100% { translate: 190px 0; opacity: 0; } }
#p18 .face { display: block; width: 56px; height: 56px; }
#p18 .face > circle { fill: var(--panel); stroke: rgba(244, 242, 236, .55); stroke-width: 2; }
#p18 .face .ey { fill: var(--yel); }
#p18 .face .mo { fill: none; stroke: var(--yel); stroke-width: 3.4; stroke-linecap: round; }
#p18 .face .fc { transform-origin: 36px 38px; }
#p18.anim[data-s="7"] .face .fc { animation: p18smile 700ms cubic-bezier(.3,1.5,.5,1) 900ms both; }
@keyframes p18smile { from { opacity: 0; scale: .3; } }

/* ---------- S8：答案是这一屏唯一的主卡（纸色底、墨黑字、黄色硬投影） ---------- */
#p18 .l8 { position: absolute; left: 96px; top: 330px; width: 500px; }
#p18 .q8 { margin: 14px 0 0; font-size: 30px; line-height: 1.4; color: var(--fg-2); }
#p18 .l8 .ans { margin-top: 40px; padding: 24px 28px 26px; border-radius: 18px; background: var(--card); color: var(--card-fg); box-shadow: var(--card-shadow); transition: opacity 360ms, translate 520ms var(--ez-out), rotate 520ms var(--ez-out); }
#p18 .l8 .ans b { display: block; font-size: 34px; line-height: 1.3; font-weight: 600; -webkit-text-stroke: .014em currentColor; }
#p18 .l8 .ans span { display: block; margin-top: 14px; font-size: 28px; line-height: 1.45; }
#p18.anim[data-s="8"] .l8 .ans { transition-delay: 1650ms; }
#p18 .l8:not(.on) .ans { opacity: 0; translate: 0 30px; rotate: -2deg; }
#p18.anim[data-s="8"] .k4bar .k4-loop .k4-q { animation: p18qm 1500ms ease both 250ms; }
@keyframes p18qm { 0% { opacity: 0; scale: 1.5; rotate: -10deg; } 14%, 80% { opacity: 1; scale: 1; rotate: 0deg; } 100% { opacity: 0; scale: .8; } }
#p18.anim[data-s="8"] .k4bar .k4-ok { transition-delay: 1750ms; }
#p18.anim[data-s="8"] .k4bar .k4-loop { transition-delay: 1750ms; }
#p18.anim[data-s="8"] .vp .rg-k.fat, #p18.anim[data-s="8"] .vp .rg-y.fat { transition-delay: 1350ms; }

/* ---------- S9：点名（左边的字和右边缩小的观察卡一起上下居中） ---------- */
#p18 .l9 { position: absolute; left: 96px; top: ${S9T}px; width: 700px; }
#p18 .s9a { margin: 0 0 14px; font-size: 28px; line-height: 1.45; color: var(--fg-2); font-weight: 500; }
#p18 .s9r { display: block; width: 96px; height: 5px; margin: 34px 0 30px; background: var(--rule); transform-origin: 0 50%; transition: scale 600ms var(--ez-out); transition-delay: calc(var(--i) * var(--stag)); }
#p18 .s9r:not(.on) { translate: none !important; scale: 0 1; opacity: 1; }
#p18 .s9b { margin: 0; font-size: 38px; line-height: 1.5; font-weight: 600; -webkit-text-stroke: .014em currentColor; }
/* 盖章：黄块墨黑字，外面套一圈黄色细线当章框（和 P05 同一个写法） */
#p18 .stp { display: inline-block; margin: 0 12px 0 10px; padding: 0 14px 4px; border-radius: 10px; background: var(--yel); color: var(--blk); outline: 2px solid var(--yel); outline-offset: 4px; font-size: 50px; line-height: 1.25; rotate: -4deg; -webkit-text-stroke: .02em currentColor; }
#p18 .stp:not(.on) { rotate: -14deg; scale: 1.6; }

/* ---------- S10 定义：定义句 = 这一屏唯一的主卡；下面三个例子是深灰面板（v20 从原 P19 S1 搬来） ---------- */
#p18 .def { position: absolute; left: ${CL}px; top: ${DT}px; width: 788px; height: ${DH}px; margin: 0; box-sizing: border-box; display: flex; align-items: center; padding: 0 34px; border-radius: 20px; background: var(--card); color: var(--card-fg); box-shadow: var(--card-shadow); font-size: 38px; line-height: 1.3; font-weight: 600; -webkit-text-stroke: .014em currentColor; white-space: nowrap; }
#p18 .ec { position: absolute; top: ${ET}px; width: 248px; height: 232px; box-sizing: border-box; padding: 18px 20px 20px; border: 1px solid var(--line-2); border-radius: 18px; background: var(--panel); box-shadow: inset 0 0 30px rgba(244, 242, 236, .04); display: flex; flex-direction: column; align-items: center; transition-duration: 520ms; transition-timing-function: var(--ez-out); }
#p18 .ec:not(.on) { translate: 0 40px !important; rotate: 3deg; }
#p18 .ec-i { display: block; height: 90px; color: var(--fg); font-style: normal; }
#p18 .ec-t { margin-top: 14px; font-size: 30px; line-height: 1.25; font-weight: 600; }
#p18 .ec-d { margin-top: 6px; font-size: 28px; line-height: 1.35; color: var(--fg-2); white-space: nowrap; }
#p18 .nm { display: inline-grid; font-family: var(--k-latin); font-weight: 600; color: var(--fg); }
#p18 .nm b { grid-area: 1 / 1; font-weight: inherit; }
#p18 .nm .a { opacity: 0; }
#p18 .ec-s .air { color: var(--yel); }
#p18 .ec-s .led { fill: none; color: var(--yel); }
#p18 .ec-s .drum { transform-box: fill-box; transform-origin: center; color: var(--yel); }
#p18.anim[data-s="10"] .nm .a { animation: p18n1 900ms var(--ez) 1300ms both; }
#p18.anim[data-s="10"] .nm .b { animation: p18n2 900ms var(--ez) 1300ms both; }
@keyframes p18n1 { 0%, 55% { opacity: 1; translate: 0 0; } 100% { opacity: 0; translate: 0 -14px; } }
@keyframes p18n2 { 0%, 50% { opacity: 0; translate: 0 14px; } 100% { opacity: 1; translate: 0 0; } }
#p18.cur[data-s="10"] .e-ac .air { animation: p18air 2.4s ease-in-out infinite; }
@keyframes p18air { 0%, 100% { opacity: .35; translate: 0 -3px; } 50% { opacity: 1; translate: 0 3px; } }
#p18.cur[data-s="10"] .e-wm .drum { animation: p18spin 6s linear infinite; }
#p18.anim.cur[data-s="10"] .e-wm .drum { animation: p18spin 1200ms var(--ez-io) 1700ms 1 both, p18spin 6s linear 2900ms infinite; }
#p18.cur[data-s="10"] .e-pg .led { animation: p18led 2.4s ease infinite; }
#p18.anim.cur[data-s="10"] .e-pg .led { animation: p18led 2.4s ease 2200ms infinite; }
@keyframes p18led { 0%, 100% { fill: rgba(245, 196, 0, 0); } 20%, 60% { fill: var(--yel); } }
#p18.back .l1-r, #p18.back .l1-i .draw, #p18.back .la-n, #p18.back .vp, #p18.back .vp .draw, #p18.back .l8 .ans, #p18.back .k4bar .k4-ok, #p18.back .k4bar .k4-loop, #p18.back .hs, #p18.back .s9r { transition-delay: 0s !important; }
`,
    mount(root, api) {
      const $ = (q) => root.querySelector(q), $$ = (q) => [...root.querySelectorAll(q)];
      const vw = $('.vw'), box = $('.v3d');
      $$('.hs').forEach((b, i) => { b.style.setProperty('--k', i); b.addEventListener('click', (e) => { e.stopPropagation(); api.set(3 + i); }); });

      /* 三维：只在 S0–S1、本页是当前页时装上；离开或推进到照片后卸掉 */
      let three = null, tMount = 0, tKill = 0, gl = null;
      const hasGL = () => { if (gl != null) return gl; try { const c = document.createElement('canvas'), g = c.getContext('webgl2') || c.getContext('webgl'); gl = !!g; if (g) { const x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } } catch (e) { gl = false; } return gl; };
      function kill() { clearTimeout(tMount); clearTimeout(tKill); tMount = tKill = 0; if (three) { try { three.destroy(); } catch (e) { /* */ } three = null; } box.classList.remove('ready'); }
      function want() {   // 晚 160ms 装：让翻页的交叉淡化先走完
        if (three || tMount || !api.isCur() || api.state() > 1) return;
        tMount = setTimeout(() => {
          tMount = 0; if (!api.isCur() || api.state() > 1) return;
          if (!window.MojiBundle || !hasGL()) { vw.classList.add('nogl'); return; }
          try { three = window.MojiBundle.mount(box); } catch (e) { three = null; vw.classList.add('nogl'); return; }
          if (api.state() === 1) three.explode(true);
          requestAnimationFrame(() => box.classList.add('ready'));
        }, 160);
      }

      /* S8：循环箭头从线索栏「固件」飞进芯片 */
      function flyLoop() {
        const lp = $('.lp'), from = $('.k4bar .k4-loop .k4-ic'); if (!lp || !from) return;
        const a = api.pos(from), b = api.pos(lp); if (!a.w || !b.w) return;
        const dx = a.x + a.w / 2 - (b.x + b.w / 2), dy = a.y + a.h / 2 - (b.y + b.h / 2);
        lp.animate([
          { transform: `translate(${dx}px,${dy}px) scale(.55)`, opacity: 0 },
          { transform: `translate(${dx}px,${dy}px) scale(.55)`, opacity: 1, offset: .08 },
          { transform: `translate(${dx * .45 - 60}px,${dy * .55 - 40}px) scale(1.15) rotate(-120deg)`, offset: .55 },
          { transform: 'translate(0,0) scale(1) rotate(-360deg)', opacity: 1 },
        ], { duration: 1100, delay: 350, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'backwards' });
        lp.animate([{ boxShadow: '0 0 0 0 rgba(245,196,0,.9)' }, { boxShadow: '0 0 0 34px rgba(245,196,0,0)' }], { duration: 700, delay: 1450, easing: 'ease-out' });
      }

      return {
        on(s, o) {
          const fwd = o.dir > 0 && !o.instant && !api.reduced;
          root.classList.toggle('anim', fwd);
          if (s <= 1) { if (three) three.explode(s === 1); else want(); }
          else if (three && !tKill) tKill = setTimeout(kill, 950);
          if (s === 8 && fwd) flyLoop();
        },
        enter() { want(); },
        leave() { kill(); },
        destroy() { kill(); },
      };
    },
  });

  // 给 P19 用：同一份线描图和坐标
  window.F18 = { VX, VY, VW, VH, BW, IW, IH, CX0, CY0, CW, CH, KK, P, SHD, MOD, PRO, lineArt, tagsHTML, lx, ly, S9: { k: S9K, x: r1(VX + VW * (1 - S9K)), y: VY + S9Y, top: S9T } };
})();
