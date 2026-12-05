/* P07 怎么理解。黑底主题（ink，v14：前两步回到二维——「物件小剧场 → 节点流程图」）。四个状态一路变下来，中间不换页，每一步之间都是「神奇移动」：
   S0 一条细线当台面，上面三幕线稿小剧场（Canvas 2D 程序化动画，逐帧由页里的 scene 画，文字是 DOM）：
      左：台式电脑噼里啪啦敲代码 → 一击粉碎，碎片落在台面上（不写代码）；
      中：笔记本里代码一直往上刷 → 盖子「啪」地合上（不用看懂）；
      右（主角，最大）：一个人伏案写写画画，头顶不停冒出金色 idea（靠「感觉」驱动）。前两幕演完就安静、变暗，只剩主角在动。
   S1 三幕的物件飞去变成流程节点：主角头顶的 idea 飞进第 1 站，电脑碎片在空中拼回成第 2 站的 AI 代码窗，
      合上的笔记本滑到第 3 站重新打开（屏幕里不再是代码，是做好的界面）；第 4、5 站接着弹出，上面一道黄色拱轨把 4 接回 2。
      停稳后一个黄色光点沿流程跑：第一圈第 3 站的界面是歪的（红），走 4 → 2 回去改；第二圈好多了，再改一次；第三圈对了，直奔第 5 站。
   S2 整张流程图缩进第三列（Vibe Coding）的位置，第三列接手；左边两列滑进来，右边一栏是图例和梗图（2px 纸白边，点开全屏，不算状态）。
   S3 第三列整块长大、变黄，铺满画面成为海报（讲师要求的黄色），上面只排字：
      小字「编程第一次变成了」→ 大字「表达能力」一个字一个字弹上来，下面刷一道墨黑粗线 → 小字「而不是编码能力的游戏」，「编码能力」被划掉、变淡。
      左上、右下各一只墨黑直角框。停下来以后「表达能力」四个字隔一会儿依次轻轻跳一下。
   S0 ↔ S1 的过渡由一个连续进度 u（0 → 1）算出每一帧：按 ← 从当前帧原路倒回，中途随时可以折返。
   没有 Canvas 2D 时（几乎不会）：不画图，S0 / S1 的字照样按位置出来（.nocv）。 */
(() => {
  const LIFT = -12;   // v21（「标题和内容要有间距」）：整页内容往下放 12
  /* ---------- S2 三列 + 右边一栏（图例 + 梗图） ---------- */
  const KX = [96, 464, 832], KW = 336, KH = 336, KY = 322;
  const SX = 1232, SW = 272, MW = SW - 4, MH = Math.round(MW * 556 / 874);
  const COLS = [
    { t: '传统编程', s: '人想清楚<br>人写<br>人负责', q: 'hhhhhhhh' },
    { t: 'AI 辅助编程', s: '人定方案<br>AI 出草稿<br>人审核、修改、兜底', q: 'hhaaahhh' },
    { t: 'Vibe Coding', s: '人描述想要的东西<br>AI 写完你直接用<br>不好用就再骂它改', q: 'haaaaaah' },
  ];
  let qi = 0;
  const squares = (q) => `<span class="sq">${q.split('').map((c) => `<i class="${c}" style="--q:${qi++}"><b></b></i>`).join('')}</span>`;
  // S3：黄色海报的框（页头下面到画布底），S2 时缩在第三列的位置
  const PAN_TOP = 148 + LIFT, PAN_H = 900 - 148;
  const COLT = `translate(${KX[2]}px, ${KY - PAN_TOP}px) scale(${(KW / 1600).toFixed(5)}, ${(KH / PAN_H).toFixed(5)})`;

  /* ---------- S0 / S1 舞台（画布坐标 1600×900，和页面同一套；整页内容按 lift 挪：LIFT = -12 时往下放 12，看到的 y = 这里的 y + 12） ---------- */
  const W = 1600, H = 900;
  const C = {
    bg: '#0B0B0D', panel: '#141416', panel2: '#1C1B1F', fg: '#F4F2EC', fg2: '#C9C6BC',
    mute: '#8E8B83',
    line: 'rgba(244,242,236,0.14)', line2: 'rgba(244,242,236,0.32)', yel: '#F5C400', red: '#FF6A3D',
  };
  const MONO = '"SF Mono", Menlo, Consolas, monospace';
  // S0 三幕（第二轮，讲师：「靠感觉驱动」是结论，要最后落下；画面再丰富；小人重画）
  // 前两幕先在左边舞台依次演完（s*），T_SHIFT0–T_SHIFT1 缩小退到左边两枚注脚（d*），把舞台中心让给主角（第三幕，约占画面一半）
  const T_SHIFT0 = 3.38, T_SHIFT1 = 4.08;
  const ACT = [
    { sx: 376, sy: 582, sk: 1.14, dx: 262, dy: 430, dk: 0.58 },   // 第一幕：演时 (376, 582) 1.14× → 左上注脚 (262, 430) 0.58×
    { sx: 812, sy: 582, sk: 1.14, dx: 262, dy: 684, dk: 0.64 },   // 第二幕：演时 (812, 582) 1.14× → 左下注脚 (262, 684) 0.64×
    { x: 1004, figX: 952, y: 704, k: 1.14 },                      // 第三幕：台面中点 x=1004、人物原点 (952, 704)
  ];
  // S1 五站：一排横着走，4 → 2 的回环从上面绕回来
  const NW = 240, NH = 214, NY = 508;
  const NODES = [212, 506, 800, 1094, 1388].map((cx, i) => ({ cx, cy: NY + NH / 2, ix: cx, iy: NY + 78, human: i === 0 || i === 3 }));
  const SPINE_Y = NY + NH / 2, LOOP_Y = 312, LOOP_R = 54, LOOP_TOP_Y = NY - 34;
  const ZONE = [354, 268, 892, 488];   // 2–3–4 + 回环那一圈的淡虚线框
  const STEPS = ['说出<br>你想要的感觉', 'AI 把代码写好', '看一眼效果', '不对就<br>用中文怼它改', '直到满意为止'];
  const S0_END = 6.15;   // S0 三幕演完、结论落下的时刻（秒）
  // S1 → S2：整张流程图（含回环框）缩进第三列的框里
  const FB = [84, 268, 1516, 756];
  const FS = Math.min(KW / (FB[2] - FB[0]), KH / (FB[3] - FB[1]));
  const FTX = KX[2] + KW / 2 - (FB[0] + FB[2]) / 2 * FS, FTY = KY + KH / 2 - (FB[1] + FB[3]) / 2 * FS;   // 缩到底时：translate(FTX, FTY) scale(FS)，原点在左上角

  /* ---------- 小工具 ---------- */
  const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const lerp = (a, b, k) => a + (b - a) * k;
  const eo3 = (x) => 1 - Math.pow(1 - x, 3);
  const eo4 = (x) => 1 - Math.pow(1 - x, 4);
  const eio3 = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const ei4 = (x) => x * x * x * x;
  const eob = (x, k = 1.6) => (x <= 0 ? 0 : x >= 1 ? 1 : 1 + (k + 1) * Math.pow(x - 1, 3) + k * Math.pow(x - 1, 2));
  const quadPt = (p0, p1, p2, t) => { const v = 1 - t; return { x: v * v * p0[0] + 2 * v * t * p1[0] + t * t * p2[0], y: v * v * p0[1] + 2 * v * t * p1[1] + t * t * p2[1] }; };
  function rng32(seed) {   // 固定种子的伪随机：碎片每次飞得一模一样，倒回去也对得上
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

  /* ---------- 第一幕：24 片确定性刚体碎片（显示器裂片 + 支架 + 键盘断块 + 6 颗字符键帽） ---------- */
  const SHARDS = (() => {
    const r = rng32(4207), list = [];
    const xs = [-108, -38, 32, 108], ys = [-204, -138, -64];
    const gx = xs.map((x, i) => (i === 0 || i === 3 ? x : x + (r() - 0.5) * 18));
    const gy = ys.map((y, j) => (j === 0 || j === 2 ? y : y + (r() - 0.5) * 16));
    const IX = 6, IY = -136;
    const add = (pts, kind, label = '') => {
      let cx = 0, cy = 0;
      pts.forEach(([x, y]) => { cx += x; cy += y; });
      cx /= pts.length; cy /= pts.length;
      const dist = Math.hypot(cx - IX, cy - IY) + 1;
      const ang = Math.atan2(cy - IY, cx - IX) + (r() - 0.5) * 0.44;
      const sp = (kind === 'key' ? 205 : 165) + r() * 175 + 125 / (dist * 0.03 + 1);
      const loc = pts.map(([x, y]) => [x - cx, y - cy]);
      let rad = 0;
      loc.forEach(([x, y]) => { rad = Math.max(rad, Math.hypot(x, y)); });
      list.push({
        kind, label, cx, cy, pts: loc, rad: rad * 0.62,
        vx: Math.cos(ang) * sp * 0.58,
        vy: Math.sin(ang) * sp * 0.85 - (150 + r() * 135),
        rotV: (r() < 0.5 ? -1 : 1) * (2.6 + r() * 4.6),
        flipV: (r() < 0.5 ? -1 : 1) * (1.8 + r() * 3.4),
        accent: r() < 0.24,
        restRot: (r() - 0.5) * 0.68,
        restZ: (r() - 0.5) * 13,
      });
    };
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 3; col++) {
        const p0 = [gx[col], gy[row]], p1 = [gx[col + 1], gy[row]], p2 = [gx[col + 1], gy[row + 1]], p3 = [gx[col], gy[row + 1]];
        if ((row + col) % 2 === 0) { add([p0, p1, p2], 'mon'); add([p0, p2, p3], 'mon'); }
        else { add([p0, p1, p3], 'mon'); add([p1, p2, p3], 'mon'); }
      }
    }
    add([[-14, -64], [14, -64], [12, -38], [-12, -38]], 'stand');
    add([[-46, -38], [46, -38], [52, -30], [-52, -30]], 'stand');
    add([[-104, -26], [-24, -26], [-32, 4], [-114, 4]], 'kbd');
    add([[-18, -26], [52, -26], [46, 4], [-26, 4]], 'kbd');
    add([[58, -26], [104, -26], [114, 4], [52, 4]], 'kbd');
    [
      { x: -72, y: -18, ch: '{' }, { x: -34, y: -14, ch: 'A' }, { x: 4, y: -18, ch: ';' },
      { x: 42, y: -12, ch: '}' }, { x: 76, y: -16, ch: '⌘' }, { x: -12, y: -4, ch: 'S' },
    ].forEach((k) => add([[k.x - 12, k.y - 9], [k.x + 12, k.y - 9], [k.x + 13, k.y + 9], [k.x - 13, k.y + 9]], 'key', k.ch));
    return list;
  })();

  function shardAt(sh, tau) {
    if (tau <= 0) return { x: sh.cx, y: sh.cy, rot: 0, flip: 1 };
    const g = 1680, floorY = 6 + sh.restZ - sh.rad * 0.48;
    const a = 0.5 * g, b = sh.vy, c = sh.cy - floorY;
    const tHit = Math.max(0.05, (-b + Math.sqrt(Math.max(0, b * b - 4 * a * c))) / (2 * a));
    if (tau < tHit) {
      return {
        x: sh.cx + sh.vx * tau,
        y: sh.cy + sh.vy * tau + 0.5 * g * tau * tau,
        rot: sh.rotV * tau,
        flip: 0.35 + 0.65 * Math.abs(Math.cos(sh.flipV * tau)),
      };
    }
    const x1 = sh.cx + sh.vx * tHit, vyB = -(sh.vy + g * tHit) * 0.28, vxB = sh.vx * 0.42, t2 = tau - tHit;
    const tB = Math.max(0.04, (-2 * vyB) / g), rot0 = sh.rotV * tHit;
    if (t2 < tB) {
      const k = t2 / tB;
      return {
        x: clamp(x1 + vxB * t2, -148, 148),
        y: floorY + vyB * t2 + 0.5 * g * t2 * t2,
        rot: lerp(rot0, rot0 + sh.restRot * 0.6, eo3(k)),
        flip: lerp(0.35 + 0.65 * Math.abs(Math.cos(sh.flipV * tHit)), 1, k),
      };
    }
    const slide = vxB * 0.10 * (1 - Math.exp(-(t2 - tB) * 12));
    return {
      x: clamp(x1 + vxB * tB + slide, -148, 148),
      y: floorY,
      rot: rot0 + sh.restRot * 0.6,
      flip: 1,
    };
  }

  /* ---------- 第三幕主角：Path2D 精修侧脸半身像 + 执笔前景手（局部原点 (0,0) 在桌面，面朝右） ---------- */
  const HERO = (() => {
    const P = (d) => new Path2D(d);
    return {
      // 1. 挺拔凝练的肩背躯干（剪裁至桌面 y=0，比例修长不臃肿）
      torso: P('M -184 0 C -178 -68, -152 -134, -104 -174 L -14 -154 C 22 -128, 46 -78, 56 0 Z'),
      // 2. 内搭高领 + 外套立领与翻领折线
      innerNeck: P('M -96 -180 L -18 -160 L -8 -134 L -98 -156 Z'),
      collar: P('M -110 -170 L -94 -192 L -40 -174 L -50 -152 Z'),
      lapel: P('M -16 -156 L 18 -116 L -4 -92 L 24 -38 L 6 0'),
      backSeam: P('M -146 -142 C -124 -116, -108 -78, -104 -20'),
      // 3. 修长颈柱与颌下锐利深色阴影（经典编辑插画分面）
      neck: P('M -90 -184 L -82 -232 L -20 -208 L -24 -162 Z'),
      chinShadow: P('M -56 -214 C -38 -196, -20 -191, -10 -191 L -20 -172 C -38 -180, -50 -196, -56 -214 Z'),
      // 4. 精修侧脸轮廓（饱满额头 → 眉弓 → 挺拔鼻梁 → 微扬双唇 → 利落下颌角）
      head: P([
        'M -90 -226',
        'C -96 -272, -70 -318, -18 -320',
        'C 8 -320, 20 -302, 18 -280',
        'C 17 -270, 15 -264, 19 -257',
        'C 25 -247, 33 -239, 34 -232',
        'C 35 -227, 27 -224, 20 -224',
        'C 23 -220, 24 -216, 20 -212',
        'C 17 -210, 20 -206, 17 -201',
        'C 14 -195, 11 -189, -1 -189',
        'C -24 -189, -46 -199, -58 -217',
        'Z',
      ].join(' ')),
      // 鼻梁至鼻尖的暖金受光边（与顶冠受光边留出白线额头，立体自然）
      faceRim: P('M 16 -264 C 21 -251, 33 -239, 34 -232 C 35 -227, 28 -224, 21 -224'),
      // 5. 富有设计感的层次感发型（自然前额发际过渡 + 向脑后扬起的三重流线发束）
      hair: P([
        'M 18 -286',
        'C 32 -308, 18 -342, -16 -353',
        'C -52 -364, -94 -356, -120 -338',
        'L -101 -329',
        'C -124 -325, -142 -310, -149 -290',
        'L -129 -285',
        'C -139 -267, -135 -241, -116 -218',
        'C -107 -207, -98 -198, -91 -194',
        'C -88 -208, -80 -220, -68 -225',
        'C -73 -240, -69 -256, -54 -254',
        'C -48 -272, -32 -285, -10 -286',
        'C 2 -287, 11 -285, 18 -286',
        'Z',
      ].join(' ')),
      hairFlow1: P('M -4 -328 C -42 -338, -84 -328, -116 -302'),
      hairFlow2: P('M -26 -304 C -60 -308, -92 -290, -110 -258'),
      hairFlow3: P('M 6 -308 C -18 -315, -44 -310, -66 -296'),
      hairRim: P('M 23 -308 C 19 -336, -10 -351, -16 -353 C -46 -362, -80 -358, -108 -345'),
      // 6. 精致耳廓、自信眉弓、微垂专注眼线与浅笑
      ear: P('M -55 -252 C -69 -256, -75 -238, -67 -224 C -61 -215, -52 -218, -51 -226'),
      earInner: P('M -59 -245 C -65 -244, -66 -233, -59 -229'),
      brow: P('M -9 -269 Q 4 -275, 15 -267'),
      eyeLid: P('M -7 -254 Q 4 -258, 12 -251'),
      eyeLash: P('M -7 -254 L -11 -256'),
      smile: P('M 2 -212 Q 10 -209, 18 -212'),
      // 7. 圆润自然的肩头 + 前景弯折右臂 + 衬衫袖口 + 修长执笔手（剪影干净利落）
      sleeve: P([
        'M -56 -144',
        'C -90 -144, -108 -114, -102 -74',
        'C -98 -48, -92 -26, -86 -10',
        'L 58 -10',
        'L 65 -46',
        'L -20 -52',
        'C -22 -86, -28 -126, -56 -144',
        'Z',
      ].join(' ')),
      sleeveCrease: P('M -46 -50 L -64 -30 M -28 -51 L -41 -35'),
      cuff: P('M 50 -47 L 70 -45 L 64 -9 L 44 -10 Z'),
      hand: P([
        'M 66 -42',
        'C 84 -50, 106 -52, 124 -45',
        'L 156 -25',
        'C 161 -22, 159 -15, 152 -16',
        'L 124 -29',
        'L 139 -18',
        'C 143 -14, 139 -7, 130 -9',
        'C 131 -4, 122 -1, 111 -4',
        'L 62 -11',
        'Z',
      ].join(' ')),
      thumb: P('M 86 -23 C 104 -25, 122 -21, 135 -15 C 138 -12, 134 -7, 124 -9 C 110 -12, 96 -12, 82 -14'),
      // 9. 大号金色灵感笔（流线笔杆穿过虎口，笔尖精准落在 (172, -10)）
      penBody: P('M 86 -108 L 96 -113 L 162 -23 L 154 -17 Z'),
      penRing: P('M 145 -29 L 153 -35 L 158 -28 L 150 -22 Z'),
      penNib: P('M 154 -17 L 162 -23 L 173 -10 Z'),
    };
  })();

  /* ---------- 第三幕：从「脑后」与「笔尖」双路迸发成一圈的 10 枚精修灵感星环 ---------- */
  const HALO_ITEMS = [
    // stream='mind' 从脑后 (-126, -292) 迸发；stream='pen' 从笔尖 (173, -10) 迸发，合拢为一整圈
    { ang: -2.92, type: 'star',  stream: 'mind', delay: 0.00, gold: true,  sc: 0.96 }, // 脑后左下方初绽星点（紧贴轨道）
    { ang: -2.48, type: 'ring',  stream: 'mind', delay: 0.06, gold: false, sc: 1.04 }, // 左上轨道节点
    { ang: -2.04, type: 'bulb',  stream: 'mind', delay: 0.12, gold: true,  sc: 1.32 }, // 左上核心大灯泡
    { ang: -1.62, type: 'star',  stream: 'mind', delay: 0.18, gold: false, sc: 1.02 }, // 顶左四角星
    { ang: -1.22, type: 'ui',    stream: 'mind', delay: 0.24, gold: true,  sc: 1.22 }, // 顶部界面卡
    { ang: -0.82, type: 'spark', stream: 'pen',  delay: 0.26, gold: true,  sc: 1.15 }, // 顶右双星簇
    { ang: -0.44, type: 'note',  stream: 'pen',  delay: 0.20, gold: true,  sc: 1.20 }, // 右上音符
    { ang: -0.06, type: 'wave',  stream: 'pen',  delay: 0.14, gold: false, sc: 1.16 }, // 右中律动声波
    { ang:  0.30, type: 'grid',  stream: 'pen',  delay: 0.08, gold: true,  sc: 1.18 }, // 右下布局组件
    { ang:  0.64, type: 'bolt',  stream: 'pen',  delay: 0.02, gold: true,  sc: 1.24 }, // 笔尖腾起闪电
  ];

  // 沿双流轨迹缓慢游走的 6 颗微光粒子（待机时保持极轻灵动感，不破坏圆环构图）
  const MICRO_MOTES = Array.from({ length: 6 }, (_, i) => ({
    stream: i % 2 === 0 ? 'mind' : 'pen',
    phase: i / 6,
    period: 4.4 + (i % 3) * 0.7,
    gold: i % 3 !== 1,
  }));

  /* ---------- S1：4 → 2 回环（从第 4 站顶上起，往上、往左、再落进第 2 站顶上，圆角折线），p ∈ [0, 1] ---------- */
  function loopPt(p) {
    const x4 = NODES[3].cx, x2 = NODES[1].cx, yB = LOOP_TOP_Y, yT = LOOP_Y, r = LOOP_R;
    const sV = yB - (yT + r), sA = Math.PI * 0.5 * r, sH = (x4 - r) - (x2 + r);
    let d = clamp(p) * (sV * 2 + sA * 2 + sH);
    if (d <= sV) return { x: x4, y: yB - d }; d -= sV;
    if (d <= sA) { const a = (d / sA) * Math.PI * 0.5; return { x: x4 - r + Math.cos(a) * r, y: yT + r - Math.sin(a) * r }; } d -= sA;
    if (d <= sH) return { x: x4 - r - d, y: yT }; d -= sH;
    if (d <= sA) { const a = Math.PI * 0.5 + (d / sA) * Math.PI * 0.5; return { x: x2 + r + Math.cos(a) * r, y: yT + r - Math.sin(a) * r }; } d -= sA;
    return { x: x2, y: yT + r + d };
  }
  // 光点一圈 9.8 秒：1→2→3→4 →回 2（第 1 次改）→3→4 →回 2（第 2 次改）→3→4→5，在第 5 站停一下
  const S1_CYCLE = 9.8;
  const S1_SEGS = [
    { t0: 0.00, t1: 0.70, type: 'line', a: 0, b: 1, pass: 0 },
    { t0: 0.70, t1: 1.40, type: 'line', a: 1, b: 2, pass: 0 },
    { t0: 1.40, t1: 2.05, type: 'line', a: 2, b: 3, pass: 0 },
    { t0: 2.05, t1: 3.15, type: 'loop', pass: 0 },
    { t0: 3.15, t1: 3.85, type: 'line', a: 1, b: 2, pass: 1 },
    { t0: 3.85, t1: 4.50, type: 'line', a: 2, b: 3, pass: 1 },
    { t0: 4.50, t1: 5.60, type: 'loop', pass: 1 },
    { t0: 5.60, t1: 6.30, type: 'line', a: 1, b: 2, pass: 2 },
    { t0: 6.30, t1: 6.95, type: 'line', a: 2, b: 3, pass: 2 },
    { t0: 6.95, t1: 7.75, type: 'line', a: 3, b: 4, pass: 2 },
    { t0: 7.75, t1: S1_CYCLE, type: 'hold', pass: 2 },
  ];
  const Z5 = [0, 0, 0, 0, 0];
  function signalAt(tRaw) {
    const t = ((tRaw % S1_CYCLE) + S1_CYCLE) % S1_CYCLE;
    const glow = [0, 0, 0, 0, 0];
    let pos = { x: NODES[0].cx, y: SPINE_Y }, onLoop = false, pulse = 0, stage = 0, dot = true, shake = 0, done = 0;
    for (const s of S1_SEGS) {
      if (t < s.t0 || t >= s.t1) continue;
      const k = (t - s.t0) / (s.t1 - s.t0); stage = s.pass;
      if (s.type === 'line') {   // 起点站先亮一下 → 沿箭头飞 → 终点站亮一下（光点不压在站里的字上）
        const xs = NODES[s.a].cx + NW / 2 - 4, xe = NODES[s.b].cx - NW / 2 + 4;
        if (k < 0.28) { glow[s.a] = Math.sin((k / 0.28) * Math.PI); dot = false; pos = { x: xs, y: SPINE_Y }; }
        else if (k <= 0.72) pos = { x: lerp(xs, xe, eio3((k - 0.28) / 0.44)), y: SPINE_Y };
        else { glow[s.b] = Math.sin(((k - 0.72) / 0.28) * Math.PI); dot = false; pos = { x: xe, y: SPINE_Y }; }
      } else if (s.type === 'loop') {
        onLoop = true; pos = loopPt(eio3(k)); pulse = Math.sin(k * Math.PI);
        if (k < 0.2) { glow[3] = 1 - k / 0.2; shake = Math.sin(k * 65) * (1 - k / 0.2); }
        if (k > 0.8) glow[1] = (k - 0.8) / 0.2;
      } else {
        pos = { x: NODES[4].cx, y: SPINE_Y }; dot = false; done = k < 0.82 ? 1 : 1 - (k - 0.82) / 0.18; glow[4] = done;
      }
      break;
    }
    return { t, pos, onLoop, pulse, stage, glow, dot, shake, done };
  }

  /* ---------- 画布场景：只认两个量——u（S0 → S1 的进度）和两只时钟（S0 演到第几秒、S1 光点跑到第几秒） ---------- */
  function makeScene(cv, dom, reduced, scaleOf) {
    const c = cv.getContext('2d');
    if (!c) return null;
    const st = { u: 0, tu: 0, s0: S0_END, s1: 0.05, last: 0, drawn: 0, pr: 0, on: true, dirty: true };
    // 离屏层：主角半透明进退场时整层合成，避免各部件叠在一起透出底下的线
    const heroLayer = document.createElement('canvas'), hc = heroLayer.getContext('2d');

    const rrect = (x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
    const poly = (pts) => { c.beginPath(); pts.forEach(([x, y], j) => (j ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); };
    const line = (x1, y1, x2, y2) => { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
    const dot = (x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
    const head = (x, y, ang, s = 11) => { c.save(); c.translate(x, y); c.rotate(ang); c.beginPath(); c.moveTo(-s, -s * 0.62); c.lineTo(0, 0); c.lineTo(-s, s * 0.62); c.stroke(); c.restore(); };

    /* ---- 10 种编辑风灵感图标 ---- */
    function icon(type, s, color) {
      c.save();
      c.strokeStyle = color;
      c.fillStyle = color;
      c.lineWidth = 2.15;
      c.lineCap = 'round';
      c.lineJoin = 'round';
      if (type === 'star') {
        c.beginPath();
        c.moveTo(0, -s);
        c.quadraticCurveTo(0, 0, s, 0);
        c.quadraticCurveTo(0, 0, 0, s);
        c.quadraticCurveTo(0, 0, -s, 0);
        c.quadraticCurveTo(0, 0, 0, -s);
        c.closePath();
        c.fill();
      } else if (type === 'spark') {
        const draw4 = (ox, oy, r) => {
          c.beginPath();
          c.moveTo(ox, oy - r);
          c.quadraticCurveTo(ox, oy, ox + r, oy);
          c.quadraticCurveTo(ox, oy, ox, oy + r);
          c.quadraticCurveTo(ox, oy, ox - r, oy);
          c.quadraticCurveTo(ox, oy, ox, oy - r);
          c.closePath();
          c.fill();
        };
        draw4(-s * 0.26, s * 0.14, s * 0.78);
        draw4(s * 0.56, -s * 0.52, s * 0.42);
      } else if (type === 'bulb') {
        c.beginPath();
        c.arc(0, -s * 0.2, s * 0.54, Math.PI * 0.72, Math.PI * 2.28);
        c.lineTo(s * 0.25, s * 0.46);
        c.lineTo(-s * 0.25, s * 0.46);
        c.closePath();
        c.fillStyle = 'rgba(245,196,0,0.14)';
        c.fill();
        c.stroke();
        c.beginPath();
        c.moveTo(-s * 0.2, s * 0.72); c.lineTo(s * 0.2, s * 0.72);
        c.moveTo(-s * 0.12, s * 0.92); c.lineTo(s * 0.12, s * 0.92);
        c.moveTo(0, -s * 0.96); c.lineTo(0, -s * 1.24);
        c.moveTo(-s * 0.74, -s * 0.68); c.lineTo(-s * 0.98, -s * 0.9);
        c.moveTo(s * 0.74, -s * 0.68); c.lineTo(s * 0.98, -s * 0.9);
        c.stroke();
      } else if (type === 'ui') {
        rrect(-s * 0.88, -s * 0.62, s * 1.76, s * 1.24, 4.5);
        c.fillStyle = C.panel;
        c.fill();
        c.stroke();
        c.beginPath();
        c.moveTo(-s * 0.88, -s * 0.22); c.lineTo(s * 0.88, -s * 0.22);
        c.moveTo(-s * 0.54, s * 0.12); c.lineTo(s * 0.34, s * 0.12);
        c.moveTo(-s * 0.54, s * 0.36); c.lineTo(s * 0.54, s * 0.36);
        c.stroke();
      } else if (type === 'grid') {
        rrect(-s * 0.78, -s * 0.78, s * 1.56, s * 1.56, 4.5);
        c.fillStyle = C.panel;
        c.fill();
        c.stroke();
        c.beginPath();
        c.moveTo(-s * 0.78, -s * 0.1); c.lineTo(s * 0.78, -s * 0.1);
        c.moveTo(-s * 0.08, -s * 0.1); c.lineTo(-s * 0.08, s * 0.78);
        c.stroke();
      } else if (type === 'note') {
        c.beginPath();
        c.ellipse(-s * 0.34, s * 0.46, s * 0.26, s * 0.19, -0.35, 0, Math.PI * 2);
        c.ellipse(s * 0.38, s * 0.32, s * 0.26, s * 0.19, -0.35, 0, Math.PI * 2);
        c.fill();
        c.beginPath();
        c.moveTo(-s * 0.1, s * 0.42);
        c.lineTo(-s * 0.1, -s * 0.58);
        c.lineTo(s * 0.62, -s * 0.76);
        c.lineTo(s * 0.62, s * 0.28);
        c.stroke();
      } else if (type === 'wave') {
        c.beginPath();
        const bars = [-0.75, -0.38, 0, 0.38, 0.75];
        const hs = [0.34, 0.72, 0.96, 0.62, 0.30];
        bars.forEach((bx, idx) => {
          c.moveTo(bx * s, -hs[idx] * s);
          c.lineTo(bx * s, hs[idx] * s);
        });
        c.stroke();
      } else if (type === 'bolt') {
        poly([
          [s * 0.18, -s * 0.88], [-s * 0.44, s * 0.06], [s * 0.04, s * 0.06],
          [-s * 0.18, s * 0.88], [s * 0.46, -s * 0.08], [-s * 0.02, -s * 0.08],
        ]);
        c.fillStyle = 'rgba(245,196,0,0.18)';
        c.fill();
        c.stroke();
      } else {
        c.beginPath();
        c.arc(0, 0, s * 0.66, 0, Math.PI * 2);
        c.stroke();
        dot(0, 0, s * 0.22);
      }
      c.restore();
    }

    /* ---- 舞台建筑台面线 & 左侧配角注脚栏标尺 & 压轴冲击波 ---- */
    function drawBase() {
      const t = st.s0, u = st.u;
      const fo = 1 - seg(u, 0.18, 0.56);
      if (fo <= 0.001) return;

      const shift = eio3(seg(t, T_SHIFT0, T_SHIFT1));
      c.save();

      // 1) 前半场（0–3.4s）左侧双剧场共用台面线，退居注脚时收拢淡出
      const earlyIn = eo3(seg(t, 0, 0.34));
      const earlyOut = 1 - shift;
      if (earlyIn * earlyOut > 0.01) {
        const yE = ACT[0].sy + 14;
        const xL = lerp(580, 148, earlyIn), xR = lerp(580, 1020, earlyIn);
        c.save();
        c.globalAlpha = fo * earlyOut;
        c.strokeStyle = C.line2;
        c.lineWidth = 1.5;
        line(xL, yE, xR, yE);
        [ACT[0].sx, ACT[1].sx].forEach((ax) => {
          if (xL <= ax && xR >= ax) line(ax, yE - 5, ax, yE + 5);
        });
        c.restore();
      }

      // 2) 退场后左侧「双注脚栏」标尺线与小承托台（清晰标示这是退居一侧的前两个类比）
      if (shift > 0.01) {
        c.save();
        c.globalAlpha = fo * shift * 0.85;
        const railX = 112;
        c.strokeStyle = C.line;
        c.lineWidth = 1.5;
        line(railX, 314, railX, 748);
        // 两个注脚节点的水平短刻度 + 辟谣小红点标记
        [ACT[0].dy - 58, ACT[1].dy - 24].forEach((ry) => {
          c.strokeStyle = C.line2;
          line(railX, ry, railX + 14, ry);
          c.fillStyle = 'rgba(255,106,61,0.75)';
          dot(railX, ry, 3);
        });
        // 上下注脚各自的精致小托线
        [ACT[0].dy + 10, ACT[1].dy + 12].forEach((ly) => {
          c.strokeStyle = C.line;
          c.lineWidth = 1.4;
          line(152, ly, 372, ly);
        });
        // 中左与主舞台之间的呼吸分界虚线刻度
        c.strokeStyle = 'rgba(244,242,236,0.08)';
        c.setLineDash([4, 8]);
        line(462, 268, 462, 780);
        c.setLineDash([]);
        c.restore();
      }

      // 3) 舞台中心主角长台面（3.55s 起从中心向两侧展开，占画面右大半幅 x: 544..1464）
      const mainIn = eo3(seg(t, 3.52, 4.12));
      if (mainIn > 0.01) {
        const yM = lerp(ACT[2].y + 2, SPINE_Y, eio3(seg(u, 0, 0.52)));
        const cx = ACT[2].x;
        const xL = lerp(cx, 544, mainIn), xR = lerp(cx, 1464, mainIn);
        c.save();
        c.globalAlpha = fo;
        c.strokeStyle = C.line2;
        c.lineWidth = 1.8;
        line(xL, yM, xR, yM);
        // 两端建筑制图刻度线
        c.strokeStyle = C.line2;
        c.lineWidth = 1.5;
        line(xL, yM - 7, xL, yM + 7);
        line(xR, yM - 7, xR, yM + 7);
        // 主角正下方的金色焦点台面段
        const gSpan = 276 * mainIn;
        c.strokeStyle = 'rgba(245,196,0,0.68)';
        c.lineWidth = 2.5;
        line(cx - gSpan, yM, cx + gSpan, yM);

        // 5.22s 结论主卡「一锤定音」落下瞬间：沿主台面向两侧迸发一道金色震波脉冲
        const slamT = seg(t, 5.24, 5.82);
        if (slamT > 0 && slamT < 1 && u < 0.05) {
          const sp = eo3(slamT), fadeP = 1 - slamT;
          c.strokeStyle = C.yel;
          c.globalAlpha = fo * fadeP * 0.92;
          c.lineWidth = 3.4 * fadeP;
          const pL = lerp(cx - 190, 536, sp), pR = lerp(cx + 190, 1472, sp);
          line(pL, yM, pL + 52 * fadeP, yM);
          line(pR - 52 * fadeP, yM, pR, yM);
          c.fillStyle = C.yel;
          dot(pL, yM, 3.6 * fadeP);
          dot(pR, yM, 3.6 * fadeP);
        }
        c.restore();
      }

      c.restore();
    }

    /* ---- 第一幕：敲代码 → 砸碎 → 3.38s 缩小退居左上注脚；S1 时从左上注脚飞入第 2 站拼回代码窗 ---- */
    function drawActI() {
      const A = ACT[0], t = st.s0, u = st.u;
      const enter = eob(seg(t, 0.10, 0.36), 1.35);
      if (enter <= 0.001 && u < 0.01) return;

      const SMASH = 0.94, STOP = 0.075, tau = Math.max(0, t - (SMASH + STOP));
      const shift = eio3(seg(t, T_SHIFT0, T_SHIFT1));
      const curX = lerp(A.sx, A.dx, shift);
      const curY = lerp(A.sy, A.dy, shift);
      const curK = lerp(A.sk, A.dk, shift);

      const m = eio3(seg(u, 0.04, 0.72));
      const k = lerp(curK, 1, m);
      const dim = lerp(1, 0.82, shift) * (1 - seg(u, 0.65, 0.9));

      c.save();
      c.translate(curX, curY);
      c.scale(k, k);
      c.translate(-curX, -curY);
      c.lineCap = 'round';
      c.lineJoin = 'round';

      if (t < SMASH + STOP && u < 0.02) {
        const typing = seg(t, 0.28, SMASH), hit = t >= SMASH;
        const vx = typing > 0 && !hit ? Math.sin(t * 95) * 1.9 : 0;
        const vy = typing > 0 && !hit ? Math.cos(t * 110) * 1.2 : 0;
        c.translate(curX + vx, curY + vy);
        c.scale(enter, enter);

        // 显示器支架与底座
        c.strokeStyle = C.fg;
        c.fillStyle = C.panel;
        c.lineWidth = 2.2;
        c.beginPath(); c.rect(-15, -64, 30, 26); c.fill(); c.stroke();
        rrect(-50, -38, 100, 9, 4.5); c.fillStyle = C.panel2; c.fill(); c.stroke();

        // 显示器外框 + 顶栏窗口圆点 + 行号栏（比上一版更丰富的编辑风质感）
        rrect(-110, -206, 220, 142, 11);
        c.fillStyle = C.panel2; c.fill(); c.stroke();
        rrect(-99, -195, 198, 120, 6);
        c.fillStyle = C.bg; c.fill();
        c.strokeStyle = C.line2; c.lineWidth = 1.2; c.stroke();
        // 编辑器顶栏与行号分隔线
        line(-99, -178, 99, -178);
        c.strokeStyle = C.line;
        line(-77, -178, -77, -75);
        c.fillStyle = C.fg2;
        [-89, -81, -73].forEach((dx) => dot(dx, -186.5, 2.2));

        // 符号化代码狂敲（不含英文自然语言句子）
        const code = [
          'fn(cfg) => {',
          '  ptr = 0x7F;',
          '  buf[i] <<= 2;',
          '  !ok && halt();',
          '}',
        ];
        c.font = `500 12.5px ${MONO}`;
        let rem = Math.floor(typing * 72);
        for (let i = 0; i < code.length && rem > 0; i++) {
          c.fillStyle = C.mute;
          c.fillText(String(i + 1), -92, -161 + i * 19);
          const txt = code[i].slice(0, rem);
          c.fillStyle = i === 0 ? C.yel : (i % 2 ? C.fg : C.fg2);
          c.fillText(txt, -70, -161 + i * 19);
          if (rem <= code[i].length) {
            c.fillStyle = C.yel;
            c.fillRect(-68 + c.measureText(txt).width, -172 + i * 19, 7, 13);
          }
          rem -= code[i].length;
        }

        // 立体机械键盘底座 + 前沿厚度 + 跳动键帽
        poly([[-104, -26], [104, -26], [118, 5], [-118, 5]]);
        c.fillStyle = C.panel2; c.fill();
        c.strokeStyle = C.fg; c.lineWidth = 2.2; c.stroke();
        poly([[-118, 5], [118, 5], [114, 11], [-114, 11]]);
        c.fillStyle = C.panel; c.fill(); c.stroke();

        const key = Math.floor(t * 30) % 14;
        for (let row = 0; row < 2; row++) {
          const n = row ? 6 : 8, yk = row ? -8 : -20, span = row ? 162 : 184;
          for (let j = 0; j < n; j++) {
            const kx = -span / 2 + j * (span / (n - 1)) - 8;
            const on = typing > 0 && row * 8 + j === key && !hit;
            c.fillStyle = on ? C.yel : C.bg;
            c.strokeStyle = on ? C.yel : C.line2;
            c.lineWidth = 1.2;
            rrect(kx, yk + (on ? 2 : 0), 16, 8, 2);
            c.fill(); c.stroke();
            if (on) {
              c.strokeStyle = C.yel; c.lineWidth = 1.6;
              line(kx + 8, yk - 4, kx + 8, yk - 12);
              line(kx + 2, yk - 2, kx - 3, yk - 8);
              line(kx + 14, yk - 2, kx + 19, yk - 8);
            }
          }
        }

        if (hit) {
          const hk = seg(t, SMASH, SMASH + STOP);
          c.strokeStyle = C.red;
          c.lineWidth = 2.8;
          [[-98, -196], [96, -192], [104, -78], [-96, -74], [-26, -202], [44, -70], [-104, -132], [105, -138]].forEach(([rx, ry]) => {
            c.beginPath();
            c.moveTo(6, -136);
            c.lineTo(lerp(6, rx, 0.5) + (ry + 136) * 0.08, lerp(-136, ry, 0.5) - (rx - 6) * 0.08);
            c.lineTo(lerp(6, rx, 0.42 + 0.58 * hk), lerp(-136, ry, 0.42 + 0.58 * hk));
            c.stroke();
          });
          c.fillStyle = C.fg;
          dot(6, -136, 13 * (1 - hk * 0.3));
        }
        c.restore();
        return;
      }

      const fade = 1 - seg(u, 0.58, 0.82);
      if (fade > 0.005) {
        // 粉碎冲击圈
        if (tau < 0.32 && u < 0.05) {
          const rk = tau / 0.32;
          c.save();
          c.translate(curX + 6, curY - 136);
          c.strokeStyle = C.red;
          c.globalAlpha = (1 - rk) * 0.88;
          c.lineWidth = 2.6 * (1 - rk * 0.6);
          c.beginPath(); c.arc(0, 0, 24 + rk * 112, 0, Math.PI * 2); c.stroke();
          for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + 0.25, r0 = 32 + rk * 70, r1 = 56 + rk * 108;
            line(Math.cos(a) * r0, Math.sin(a) * r0, Math.cos(a) * r1, Math.sin(a) * r1);
          }
          c.restore();
        }

        // 原地保留清晰的原电脑虚线蓝图轮廓 + 醒目橙红 ×（缩小成注脚后线宽自适应补偿，依然清晰一眼可辨）
        if (tau > 0.42 && u < 0.25) {
          const a = eo3(seg(tau, 0.42, 0.82)) * (1 - seg(u, 0, 0.22));
          const lwComp = lerp(1, 1.38, shift);
          c.save();
          c.translate(curX, curY);
          c.globalAlpha = a * lerp(0.58, 0.72, shift);
          c.strokeStyle = C.line2;
          c.setLineDash([7, 6]);
          c.lineWidth = 1.7 * lwComp;
          rrect(-108, -204, 216, 140, 10);
          c.fillStyle = 'rgba(20,20,22,0.45)';
          c.fill();
          c.stroke();
          c.strokeRect(-14, -64, 28, 26);
          rrect(-48, -38, 96, 8, 4); c.stroke();
          c.setLineDash([]);

          // 屏幕中央辟谣红叉 ×
          c.strokeStyle = C.red;
          c.globalAlpha = a * 0.94;
          c.lineWidth = 3.2 * lwComp;
          line(-24, -158, 24, -110);
          line(24, -158, -24, -110);
          c.restore();
        }

        // 24 块多边形碎片与字符键帽
        const lwShard = lerp(2.0, 2.5, shift);
        SHARDS.forEach((sh, i) => {
          const p = shardAt(sh, Math.max(tau, 0.001));
          const sx = curX + p.x, sy = curY + p.y;
          const tx = NODES[1].ix + sh.cx * 0.34, ty = NODES[1].iy + (sh.cy + 134) * 0.34;
          const px = lerp(sx, tx, m), py = lerp(sy, ty, m) + Math.sin(m * Math.PI) * (-72 - (i % 5) * 14);
          const s = lerp(1, 0.38, m);
          c.save();
          c.globalAlpha = fade * lerp(dim + seg(u, 0, 0.25), 1, m);
          c.translate(px, py);
          c.rotate(lerp(p.rot, 0, m));
          c.scale(s, s * lerp(p.flip, 1, m));
          poly(sh.pts);
          c.fillStyle = sh.kind === 'key' ? C.panel2 : C.panel;
          c.fill();
          c.strokeStyle = sh.accent && tau < 0.65 ? C.red : C.fg;
          c.lineWidth = lwShard;
          c.stroke();
          if (sh.kind === 'mon') {
            c.strokeStyle = sh.accent ? 'rgba(245,196,0,0.68)' : 'rgba(244,242,236,0.36)';
            c.lineWidth = 1.6;
            line(-10, -2, 10, -2);
            line(-8, 6, 4, 6);
          } else if (sh.kind === 'key' && sh.label) {
            c.fillStyle = C.fg;
            c.font = `700 12px ${MONO}`;
            c.textAlign = 'center';
            c.textBaseline = 'middle';
            c.fillText(sh.label, 0, 0.5);
          }
          c.restore();
        });
      }
      c.restore();
    }

    // 第 2 站的小窗：AI 自己在写代码（光点经过时写得更快）
    function emblem2(a, glow) {
      const t = st.s1, w = 96, h = 66;
      c.save(); c.translate(NODES[1].ix, NODES[1].iy); c.globalAlpha = a;
      rrect(-w / 2, -h / 2, w, h, 8); c.fillStyle = C.bg; c.fill(); c.strokeStyle = glow > 0.15 ? C.yel : C.fg; c.lineWidth = 2; c.stroke();
      c.strokeStyle = C.line2; c.lineWidth = 1.2; line(-w / 2, -h / 2 + 15, w / 2, -h / 2 + 15);
      c.fillStyle = C.fg2; [-34, -26, -18].forEach((dx) => dot(dx, -h / 2 + 7.5, 2));
      const prog = (Math.max(0, t) * (glow > 0.1 ? 6.5 : 2.1)) % 4, wd = [52, 68, 42, 60];
      c.lineWidth = 3; c.lineCap = 'round';
      for (let i = 0; i < 4; i++) { const ly = -h / 2 + 26 + i * 10; c.strokeStyle = i === 1 && glow > 0.1 ? C.yel : i % 2 ? C.fg2 : C.fg; line(-34, ly, -34 + wd[i] * (0.28 + 0.72 * clamp(prog - i * 0.72)), ly); }
      if (glow > 0.05) { c.translate(32, -h / 2 + 7.5); icon('star', 5.5 + glow * 2.5, C.yel); }
      c.restore();
    }

    /* ---- 第二幕：笔记本代码瀑布 → 啪地合上 → 3.38s 缩小退居左下注脚；S1 时滑向第 3 站重新打开 ---- */
    function drawActII(glow, stage) {
      const A = ACT[1], t = st.s0, u = st.u;
      const enter = eob(seg(t, 1.54, 1.82), 1.3);
      if (enter <= 0.001 && u < 0.01) return;

      // 盖子角度：开着 94° → 2.34s 往后蓄力至 107° → 2.46s–2.60s 啪地合上 0°
      let th = 94, impact = 0, trail = 0;
      if (t >= 2.34 && t < 2.46) th = lerp(94, 107, eo3(seg(t, 2.34, 2.46)));
      else if (t >= 2.46 && t < 2.60) {
        const q = ei4(seg(t, 2.46, 2.60));
        th = lerp(107, 0, q);
        trail = Math.sin(q * Math.PI);
      } else if (t >= 2.60) {
        th = 0;
        impact = 1 - seg(t, 2.60, 2.94);
      }

      const shift = eio3(seg(t, T_SHIFT0, T_SHIFT1));
      const curX = lerp(A.sx, A.dx, shift);
      const curY = lerp(A.sy, A.dy, shift);
      const curK = lerp(A.sk, A.dk, shift);

      const mMove = eio3(seg(u, 0.08, 0.68)), mOpen = eob(seg(u, 0.56, 0.96), 1.25);
      const sc = lerp(enter * curK, 0.42, mMove);
      const deg = lerp(th, 92, mOpen), theta = (deg * Math.PI) / 180;
      const squash = 1 - Math.sin(impact * Math.PI) * 0.085 * (1 - mMove);

      c.save();
      c.translate(lerp(curX, NODES[2].ix, mMove), lerp(curY, NODES[2].iy + 30, mMove));
      c.scale(sc, sc * squash);
      const alpha = lerp(lerp(1, 0.84, shift), 1, mMove);
      c.globalAlpha = alpha;
      c.lineCap = 'round';
      c.lineJoin = 'round';

      const bB2 = 116, bF2 = 134, bT = -40, bB = 6, lip = 8.5;
      const lw = 2.2 / Math.max(0.58, sc);

      // 定格时在合上的盖子上方保留对称的「曾张开的屏幕虚影 + 双侧合盖弧线」，静态一眼读懂「合上笔记本」
      if (deg <= 14 && t >= 2.65 && u < 0.15) {
        const ga = eo3(seg(t, 2.68, 3.05)) * (1 - seg(u, 0, 0.15));
        c.save();
        c.globalAlpha = alpha * ga * lerp(0.32, 0.46, shift);
        c.strokeStyle = C.line2;
        c.setLineDash([5, 6]);
        c.lineWidth = lw * 0.72;
        poly([[-bB2 + 8, bT - 12], [bB2 - 8, bT - 12], [bB2 - 16, -118], [-bB2 + 16, -118]]);
        c.stroke();
        c.setLineDash([]);
        // 左右两侧对称下压残影细弧（紧贴机壳，干净不突兀）
        c.strokeStyle = 'rgba(245,196,0,0.52)';
        c.lineWidth = lw * 0.75;
        c.beginPath(); c.arc(bB2 - 12, bT - 6, 78, -Math.PI * 0.54, -Math.PI * 0.16, false); c.stroke();
        c.beginPath(); c.arc(-bB2 + 12, bT - 6, 78, -Math.PI * 0.84, -Math.PI * 0.46, false); c.stroke();
        c.restore();
      }

      // 底座梯形 + 前沿厚度 + 触控板凹槽
      poly([[-bB2, bT], [bB2, bT], [bF2, bB], [-bF2, bB]]);
      c.fillStyle = C.panel2; c.fill();
      c.strokeStyle = C.fg; c.lineWidth = lw; c.stroke();
      poly([[-bF2, bB], [bF2, bB], [bF2 - 4, bB + lip], [-bF2 + 4, bB + lip]]);
      c.fillStyle = C.panel; c.fill(); c.stroke();

      if (deg > 12) {
        // 张开时精细键盘矩阵与触控板
        c.strokeStyle = C.line2;
        c.lineWidth = 1.3 / Math.max(0.58, sc);
        for (let r = 0; r < 3; r++) {
          const yr = lerp(bT + 7, bB - 16, r / 2);
          const hw = lerp(bB2 - 16, bF2 - 22, (yr - bT) / (bB - bT));
          line(-hw, yr, hw, yr);
        }
        poly([[-28, bB - 11], [28, bB - 11], [31, bB - 3], [-31, bB - 3]]);
        c.stroke();
      }

      if (trail > 0.05 && u < 0.05) {
        c.save();
        c.strokeStyle = 'rgba(244,242,236,0.34)';
        c.lineWidth = 2.2;
        c.beginPath(); c.arc(bB2, bT, 150, -Math.PI * 0.56, -theta, false); c.stroke();
        c.beginPath(); c.arc(-bB2, bT, 150, -Math.PI + theta, -Math.PI * 0.44, false); c.stroke();
        c.restore();
      }

      const sH = Math.sin(theta) * 154, cosT = Math.cos(theta);
      const topY = bT - sH + Math.max(0, cosT) * (bB - bT);
      const topW = lerp(bB2 * 2 - 8, bF2 * 2, clamp((cosT + 0.25) / 1.25));
      poly([[-bB2, bT], [bB2, bT], [topW / 2, topY], [-topW / 2, topY]]);

      if (deg > 14) {
        c.fillStyle = C.panel; c.fill();
        c.strokeStyle = u > 0.5 && glow > 0.15 ? C.yel : C.fg; c.lineWidth = lw; c.stroke();
        const padX = 11, padY = Math.min(10, sH * 0.16);
        c.save();
        poly([[-bB2 + padX, bT - padY * 0.7], [bB2 - padX, bT - padY * 0.7], [topW / 2 - padX, topY + padY], [-topW / 2 + padX, topY + padY]]);
        c.fillStyle = C.bg; c.fill(); c.clip();

        if (u < 0.45) {   // S0：满屏往上刷的代码
          // 瀑布式滚动的密集符号代码流
          const off = (t * 178) % 22;
          const rows = [
            '0xF4 0x9B => *ptr',
            'fn(e){ return ~0; }',
            '[[0,1],[1,0]]<<0xF',
            'vec<u8>::from(buf)',
            '(!ok&&!n) && brk;',
            '01101001 0x7E ^ ff',
            'while(k--) m[k]|=1',
            '*p++ = (a & 0x3F);',
          ];
          c.font = `500 13px ${MONO}`;
          for (let r = -1; r < 8; r++) {
            const idx = (((r + Math.floor(t * 7.5)) % rows.length) + rows.length) % rows.length;
            c.fillStyle = r % 3 === 0 ? 'rgba(244,242,236,0.9)' : (r % 3 === 1 ? 'rgba(245,196,0,0.68)' : 'rgba(201,198,188,0.52)');
            c.fillText(rows[idx], -bB2 + padX + 8, topY + padY + 14 + r * 18 - off * 0.82);
          }
        } else {   // S1：做好的界面。第一圈歪的（红）→ 第二圈差一点 → 第三圈正了（黄）
          const sh = stage === 0 ? 16 : stage === 1 ? 6 : 0;
          c.save(); c.translate(0, (bT + topY) / 2); c.rotate(stage === 0 ? 0.16 : stage === 1 ? 0.05 : 0);
          c.fillStyle = stage === 0 ? C.red : C.yel; dot(-44 + sh * 0.5, sh * 0.35, 32); c.fillStyle = C.bg; dot(-44 + sh * 0.5, sh * 0.35, 11);
          c.fillStyle = C.fg; rrect(4, -28 + sh * 0.3, 80, 12, 6); c.fill();
          c.fillStyle = 'rgba(244,242,236,0.48)'; rrect(4, -8, 62, 9, 4.5); c.fill(); rrect(4, 8, 72, 9, 4.5); c.fill();
          c.strokeStyle = stage === 2 ? C.yel : C.fg2; c.lineWidth = 3.5; rrect(4, 24, 46, 16, 8); c.stroke(); c.restore();
        }
        c.restore();

        if (u < 0.05 && deg > 40) {
          const spill = seg(t, 1.72, 1.96) * (1 - seg(t, 2.44, 2.55));
          c.font = `600 13px ${MONO}`;
          c.fillStyle = C.fg2;
          ['{}', '=>', '0x', ';;', '[]', '&&'].forEach((sym, i) => {
            const p = (t * 1.4 + i * 0.27) % 1;
            c.globalAlpha = spill * Math.sin(p * Math.PI) * 0.76;
            c.fillText(sym, -88 + i * 35 + Math.sin(t * 5 + i) * 6, topY - 6 - p * 44);
          });
          c.globalAlpha = alpha;
        }
      } else {
        // 合上状态：转轴 + 金属顶盖双层厚度 + 盖面金色星徽 + 夹缝挤出的代码符号
        const LT = 10;
        rrect(-bB2 + 22, bT - LT - 6, (bB2 - 22) * 2, 9, 4.5);
        c.fillStyle = C.panel; c.fill();
        c.strokeStyle = C.line2; c.lineWidth = lw * 0.8; c.stroke();

        poly([[-bF2 + 3, bB - LT], [bF2 - 3, bB - LT], [bF2 - 3, bB], [-bF2 + 3, bB]]);
        c.fillStyle = C.panel; c.fill();
        c.strokeStyle = C.fg; c.lineWidth = lw; c.stroke();

        poly([[-bB2 + 3, bT - LT], [bB2 - 3, bT - LT], [bF2 - 3, bB - LT], [-bF2 + 3, bB - LT]]);
        c.fillStyle = C.panel2; c.fill();
        c.lineWidth = lw * 1.08; c.stroke();

        c.save();
        c.translate(0, (bT + bB) / 2 - LT);
        c.scale(1, 0.62);
        icon('star', 13, C.yel);
        c.restore();

        c.save();
        c.font = `700 13px ${MONO}`;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillStyle = C.fg;
        c.globalAlpha = alpha * 0.86;
        [[-80, '</>', -0.12], [-26, '{;', 0.08], [66, '0x', -0.06]].forEach(([x, s, r]) => {
          c.save();
          c.translate(x, bB + 1);
          c.rotate(r);
          c.scale(1, 0.65);
          c.fillText(s, 0, 0);
          c.restore();
        });
        c.restore();

        c.fillStyle = C.yel;
        c.fillRect(-16, bB + 3, 32, 2.8);
      }

      if (impact > 0.01 && u < 0.1) {
        const pk = 1 - impact;
        c.save();
        c.strokeStyle = C.fg;
        c.lineWidth = 2.4 * impact;
        c.globalAlpha = impact * 0.94;
        [-1, 1].forEach((d) => {
          const bx = d * (bF2 + 12 + pk * 36);
          line(bx, bB - 2, bx + d * (28 - pk * 10), bB - 2);
          line(bx - d * 4, bB - 11, bx + d * (19 - pk * 6), bB - 17);
          line(bx - d * 4, bB + 6, bx + d * (17 - pk * 6), bB + 11);
        });
        c.strokeStyle = C.yel;
        line(0, bT - 12 - pk * 20, 0, bT - 30 - pk * 28);
        line(-24, bT - 8 - pk * 14, -36, bT - 22 - pk * 22);
        line(24, bT - 8 - pk * 14, 36, bT - 22 - pk * 22);
        c.restore();
      }
      c.restore();
    }

    /* ---- 第三幕（占舞台中心一半的主角）：Path2D 侧脸执笔特写 + 脑后与笔尖迸发成一圈的灵感星环 ---- */
    function drawActIII(glow) {
      const A = ACT[2], K = A.k, t = st.s0, u = st.u;
      const enter = eo4(seg(t, 3.88, 4.44));
      if (enter <= 0.001 && u < 0.01) return;

      const m = eio3(seg(u, 0.02, 0.72));
      const fig = 1 - seg(u, 0.24, 0.62);
      const sf = 1 - seg(u, 0.45, 0.78);
      // 主角还没登场就按 → 去 S1：主角淡淡现个身当来源，idea 当场从脑后 / 笔尖迸出再飞进第 1 站（不从空环位凭空出现）
      const early = u > 0.02 ? eo3(seg(u, 0.02, 0.24)) : 0;
      const heroIn = Math.max(enter, early * 0.5);

      const idleOn = reduced ? 0 : seg(t, 5.2, 6.2);
      const lt = Math.max(0, t - 4.1);
      const breath = Math.sin(lt * 1.65) * 1.8 * idleOn;
      const penDriftX = Math.sin(lt * 2.8) * 5.5 * idleOn + Math.sin(seg(t, 4.0, 5.1) * Math.PI * 3) * 8 * (1 - idleOn);
      const penDriftY = Math.cos(lt * 5.6) * 1.4 * idleOn;

      // 椭圆灵感星环的全局圆心与半径（下面注释里的「屏幕 y」是按旧的 lift 40 算的；现在 LIFT = -12，实际再往下 52）
      const hcx = A.figX + 46 * K;      // 952 + 52.4 = 1004.4
      const hcy = A.y - 234 * K;        // 704 - 266.8 = 437.2 (屏幕 y=397.2)
      const hrx = 328 * K;              // 373.9 => x ∈ [630, 1378]
      const hry = 184 * K;              // 209.8 => y_screen ∈ [187, 607]，顶图标上沿 ≈ 166px >= 160px

      // 脑后起点 & 笔尖起点（全局坐标）
      const mindOrigin = [A.figX - 124 * K, A.y + (-290 + breath) * K];
      const penOrigin = [A.figX + (173 + penDriftX * 0.55) * K, A.y + (-10 + penDriftY * 0.55) * K];

      if (fig > 0.01) {
        // 1) 舞台中心暖金聚光氛围（克制不花哨，衬托黑底编辑风层次）
        const gr = c.createRadialGradient(hcx, hcy + 34, 18, hcx, hcy + 34, 380 * K);
        gr.addColorStop(0, `rgba(245,196,0,${(0.115 * enter * fig).toFixed(4)})`);
        gr.addColorStop(0.55, `rgba(245,196,0,${(0.042 * enter * fig).toFixed(4)})`);
        gr.addColorStop(1, 'rgba(245,196,0,0)');
        c.fillStyle = gr;
        c.fillRect(hcx - 430 * K, hcy - 330 * K, 860 * K, 680 * K);

        // 2) 双源灵感轨道线（脑后上涌弧 + 笔尖上扬弧 → 合拢为一整圈星环轨道）
        const ringProg = eo3(seg(t, 4.18, 5.05));
        if (ringProg > 0.01 && u < 0.28) {
          const oa = ringProg * fig * (1 - seg(u, 0, 0.25));
          c.save();
          c.lineCap = 'round';

          // 外圈极细编辑刻度环（烘托「一圈」的完整几何秩序）
          c.strokeStyle = 'rgba(244,242,236,0.12)';
          c.lineWidth = 1.25;
          c.beginPath();
          c.ellipse(hcx, hcy, hrx * 1.045, hry * 1.055, 0, -Math.PI * 1.02, -Math.PI * 1.02 + Math.PI * 1.28 * ringProg);
          c.stroke();

          // 主星环金色虚线轨
          c.strokeStyle = 'rgba(245,196,0,0.38)';
          c.lineWidth = 1.85;
          c.setLineDash([6, 9]);
          c.lineDashOffset = -lt * 10 * idleOn;
          c.globalAlpha = oa;
          c.beginPath();
          c.ellipse(hcx, hcy, hrx, hry, 0, -Math.PI * 1.02, -Math.PI * 1.02 + Math.PI * 1.28 * ringProg);
          c.stroke();

          // 流向连接弧 A：从「脑后」双缕涌入星环左侧
          c.strokeStyle = 'rgba(245,196,0,0.48)';
          c.setLineDash([4, 6]);
          c.beginPath();
          c.moveTo(mindOrigin[0], mindOrigin[1]);
          c.quadraticCurveTo(hcx - hrx * 0.90, mindOrigin[1] - 6, hcx + Math.cos(-2.92) * hrx, hcy + Math.sin(-2.92) * hry);
          c.moveTo(mindOrigin[0] + 6, mindOrigin[1] - 24);
          c.quadraticCurveTo(hcx - hrx * 0.82, hcy - 54, hcx + Math.cos(-2.48) * hrx, hcy + Math.sin(-2.48) * hry);
          c.stroke();

          // 流向连接弧 B：从「笔尖」双缕腾起汇入星环右侧
          c.strokeStyle = 'rgba(245,196,0,0.56)';
          c.beginPath();
          c.moveTo(penOrigin[0], penOrigin[1]);
          c.quadraticCurveTo(hcx + hrx * 0.88, A.y - 62 * K, hcx + Math.cos(0.64) * hrx, hcy + Math.sin(0.64) * hry);
          c.moveTo(penOrigin[0] + 4, penOrigin[1] - 4);
          c.quadraticCurveTo(hcx + hrx * 0.96, A.y - 120 * K, hcx + Math.cos(0.30) * hrx, hcy + Math.sin(0.30) * hry);
          c.stroke();
          c.setLineDash([]);
          c.restore();
        }

        // 3) 主角桌面斜放画板 + 实时流淌的金色灵感笔迹 + Path2D 精修人物
        // 半透明过渡帧使用离屏层合成后再一次性绘制，彻底杜绝部件交界透底
        const figAlpha = heroIn * fig;
        const useBuf = figAlpha < 0.995;
        const g = useBuf ? hc : c;
        if (useBuf) {
          g.setTransform(st.pr, 0, 0, st.pr, 0, 0);
          g.clearRect(0, 0, W, H);
        }
        g.save();
        g.translate(A.figX, A.y + (1 - heroIn) * 22);
        g.scale(K, K);
        g.globalAlpha = useBuf ? 1 : figAlpha;
        g.lineCap = 'round';
        g.lineJoin = 'round';

        // 斜放的透视创作手稿板（双层纸张厚度感 + 顶栏装饰线）
        const gPoly = (pts) => { g.beginPath(); pts.forEach(([x, y], j) => (j ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };
        const gLine = (x1, y1, x2, y2) => { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
        const gDot = (x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); };

        gPoly([[64, -4], [282, -16], [316, 12], [82, 16]]);
        g.fillStyle = C.panel; g.fill();
        g.strokeStyle = C.line2; g.lineWidth = 1.6; g.stroke();

        gPoly([[58, -10], [276, -22], [310, 6], [76, 10]]);
        g.fillStyle = C.panel2; g.fill();
        g.strokeStyle = C.fg; g.lineWidth = 2.2; g.stroke();

        g.strokeStyle = C.line;
        g.lineWidth = 1.3;
        gLine(188, -12, 262, -16);
        gLine(196, -5, 278, -9);

        const drawProg = eo3(seg(t, 4.10, 4.90));
        if (drawProg > 0.01) {
          g.save();
          g.strokeStyle = C.yel;
          g.lineWidth = 2.8;
          g.beginPath();
          const steps = 24, maxS = Math.max(1, Math.floor(steps * drawProg));
          const tipX = 173 + penDriftX * 0.55, tipY = -8 + penDriftY * 0.55;
          for (let i = 0; i <= maxS; i++) {
            const q = i / steps;
            const x = lerp(92, tipX, q);
            const y = lerp(-2, tipY, q) + Math.sin(q * 8.6 + lt * 2.2 * idleOn) * 4.6 * (1 - q * 0.3);
            if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
          }
          g.stroke();
          g.restore();
        }

        // 躯干、内搭领、立领与翻领（随呼吸轻微起伏）
        g.save();
        g.translate(0, breath * 0.55);
        g.fillStyle = C.panel;
        g.strokeStyle = C.fg;
        g.lineWidth = 2.35;
        g.fill(HERO.torso);
        g.stroke(HERO.torso);

        g.fillStyle = C.panel2;
        g.fill(HERO.innerNeck);
        g.stroke(HERO.innerNeck);

        g.fillStyle = C.panel2;
        g.fill(HERO.collar);
        g.stroke(HERO.collar);

        g.strokeStyle = C.line2;
        g.lineWidth = 1.6;
        g.stroke(HERO.lapel);
        g.stroke(HERO.backSeam);

        // 颈部与颌下深色立体阴影面
        g.fillStyle = C.panel;
        g.strokeStyle = C.fg;
        g.lineWidth = 2.3;
        g.fill(HERO.neck);
        g.stroke(HERO.neck);
        g.fillStyle = C.bg;
        g.fill(HERO.chinShadow);

        // 头部 + 侧脸五官 + 现代层次短发
        g.save();
        g.translate(-52, -212 + breath * 0.45);
        g.rotate(Math.sin(lt * 1.4) * 0.015 * idleOn);
        g.translate(52, 212);

        g.fillStyle = C.panel;
        g.strokeStyle = C.fg;
        g.lineWidth = 2.4;
        g.fill(HERO.head);
        g.stroke(HERO.head);

        g.strokeStyle = 'rgba(245,196,0,0.85)';
        g.lineWidth = 2.1;
        g.stroke(HERO.faceRim);

        g.fillStyle = C.panel2;
        g.strokeStyle = C.fg;
        g.lineWidth = 2.35;
        g.fill(HERO.hair);
        g.stroke(HERO.hair);

        g.strokeStyle = C.line2;
        g.lineWidth = 1.5;
        g.stroke(HERO.hairFlow1);
        g.stroke(HERO.hairFlow2);
        g.stroke(HERO.hairFlow3);

        // 顶冠受光金边精准覆盖同轨迹前额弧线（不重影）
        g.strokeStyle = C.yel;
        g.lineWidth = 2.5;
        g.stroke(HERO.hairRim);

        // 耳廓
        g.fillStyle = C.panel;
        g.strokeStyle = C.fg;
        g.lineWidth = 2.1;
        g.fill(HERO.ear);
        g.stroke(HERO.ear);
        g.strokeStyle = C.line2;
        g.lineWidth = 1.4;
        g.stroke(HERO.earInner);

        // 眉、专注眼线与瞳孔微光、嘴角浅笑
        g.strokeStyle = C.fg;
        g.lineWidth = 2.5;
        g.stroke(HERO.brow);
        g.lineWidth = 2.3;
        g.stroke(HERO.eyeLid);
        g.lineWidth = 1.8;
        g.stroke(HERO.eyeLash);
        g.fillStyle = C.fg;
        gDot(5.2, -250, 2.5);
        g.fillStyle = C.yel;
        gDot(6.3, -250.6, 1.0);
        g.strokeStyle = C.fg2;
        g.lineWidth = 1.9;
        g.stroke(HERO.smile);

        // 脑后三道灵光射线
        if (ringProg > 0.05) {
          g.strokeStyle = C.yel;
          g.lineWidth = 2.2;
          g.globalAlpha = (useBuf ? 1 : figAlpha) * ringProg * (0.72 + 0.28 * Math.sin(lt * 3.2 * idleOn + 0.8));
          gLine(-148, -312, -168, -322);
          gLine(-156, -284, -178, -286);
          gLine(-146, -256, -165, -248);
        }
        g.restore(); // end head
        g.restore(); // end torso/breath

        // 前景右臂、袖口、精修执笔手与金色灵感笔
        g.save();
        const hx = penDriftX * 0.55, hy = penDriftY * 0.55;
        g.fillStyle = C.panel2;
        g.strokeStyle = C.fg;
        g.lineWidth = 2.4;
        g.fill(HERO.sleeve);
        g.stroke(HERO.sleeve);

        g.strokeStyle = C.line2;
        g.lineWidth = 1.5;
        g.stroke(HERO.sleeveCrease);

        g.translate(hx, hy);
        g.fillStyle = C.panel;
        g.strokeStyle = C.fg;
        g.lineWidth = 2.1;
        g.fill(HERO.cuff);
        g.stroke(HERO.cuff);

        g.fillStyle = C.yel;
        g.strokeStyle = C.bg;
        g.lineWidth = 1.5;
        g.fill(HERO.penBody);
        g.stroke(HERO.penBody);
        g.fillStyle = C.bg;
        g.fill(HERO.penRing);

        g.fillStyle = C.panel;
        g.strokeStyle = C.fg;
        g.lineWidth = 2.2;
        g.fill(HERO.hand);
        g.stroke(HERO.hand);
        g.fill(HERO.thumb);
        g.stroke(HERO.thumb);

        g.fillStyle = C.yel;
        g.fill(HERO.penNib);

        if (drawProg > 0.05) {
          const pg = g.createRadialGradient(173, -10, 1, 173, -10, 26);
          pg.addColorStop(0, 'rgba(245,196,0,0.95)');
          pg.addColorStop(0.45, 'rgba(245,196,0,0.34)');
          pg.addColorStop(1, 'rgba(245,196,0,0)');
          g.fillStyle = pg;
          gDot(173, -10, 26);
          g.fillStyle = C.fg;
          gDot(173, -10, 3.0);
        }
        g.restore();
        g.restore();

        if (useBuf) {
          c.save();
          c.setTransform(1, 0, 0, 1, 0, 0);
          c.globalAlpha = figAlpha;
          c.drawImage(heroLayer, 0, 0);
          c.restore();
        }
      }

      // 4) 10 枚星环 Idea 图标（从脑后/笔尖迸发飞入各自环位并常驻成环；S1 时整环沿弧线飞进第 1 站）
      const go = Math.max(seg(t, 4.18, 5.12), eo3(seg(u, 0, 0.2)));
      if (go > 0.005 && sf > 0.005) {
        HALO_ITEMS.forEach((it, i) => {
          // 迸发进度：正常按进场时钟；提前切步时没迸发完的接着随 u 迸发完（S0 时钟在往 S1 走时是定住的）
          const pe = Math.max(clamp(eob(seg(t, 4.20 + it.delay, 4.82 + it.delay), 1.32)), early);
          const appear = Math.max(clamp((t - (4.18 + it.delay)) / 0.24), early);
          if (appear <= 0.01) return;

          // 环上目标点（带极轻微待机呼吸浮动，始终保持清晰圆环）
          const bobX = Math.cos(lt * 1.5 + i * 0.9) * 2.6 * idleOn;
          const bobY = Math.sin(lt * 1.8 + i * 1.1) * 3.2 * idleOn;
          const ringX = hcx + Math.cos(it.ang) * hrx + bobX;
          const ringY = hcy + Math.sin(it.ang) * hry + bobY;

          // 迸发起点与弧形控制点（mind 从脑后飞出，pen 从笔尖飞出）
          const orig = it.stream === 'mind' ? mindOrigin : penOrigin;
          const ctrl = it.stream === 'mind'
            ? [hcx - hrx * 1.05, lerp(orig[1], ringY, 0.55) - 32]
            : [hcx + hrx * 1.02, lerp(orig[1], ringY, 0.45) - 28];
          const cur = quadPt(orig, ctrl, [ringX, ringY], pe);

          // S1 神奇移动目标：第 1 站 NODES[0]
          const tx = NODES[0].ix + ((i % 3) - 1) * 18;
          const ty = NODES[0].iy + (Math.floor(i / 4) - 1) * 14;
          const fx = lerp(cur.x, tx, m);
          const fy = lerp(cur.y, ty, m) + Math.sin(m * Math.PI) * (-115 - (i % 4) * 18);

          const twinkle = 0.9 + 0.1 * Math.sin(lt * 2.6 + i * 1.3) * idleOn;
          const sc = it.sc * lerp((0.45 + 0.55 * pe) * K, 0.48, m);

          c.save();
          c.translate(fx, fy);
          c.scale(sc, sc);
          c.globalAlpha = appear * sf * twinkle;

          // 图标底衬墨黑圆盘，确保压在星环虚线上时依然干净锐利
          c.fillStyle = C.bg;
          dot(0, 0, 19);
          if (it.gold) {
            c.strokeStyle = 'rgba(245,196,0,0.22)';
            c.lineWidth = 1.2;
            c.beginPath(); c.arc(0, 0, 18, 0, Math.PI * 2); c.stroke();
          }
          icon(it.type, 13.8, it.gold ? C.yel : C.fg);
          c.restore();
        });

        // 待机时沿双源流向缓缓上升的细小金色微尘（保持生机且毫不杂乱）
        if (idleOn > 0.02 && u < 0.1) {
          MICRO_MOTES.forEach((mt, idx) => {
            const ph = ((lt * 0.26 + mt.phase) % 1);
            const ma = idleOn * Math.sin(ph * Math.PI) * 0.72;
            if (ma <= 0.02) return;
            const p0 = mt.stream === 'mind' ? mindOrigin : penOrigin;
            const p1 = mt.stream === 'mind' ? [hcx - hrx * 1.02, hcy - 40] : [hcx + hrx * 1.02, hcy + 40];
            const p2 = mt.stream === 'mind' ? [hcx - 40, hcy - hry] : [hcx + 90, hcy - hry * 0.92];
            const pt = quadPt(p0, p1, p2, ph);
            c.save();
            c.translate(pt.x, pt.y);
            c.globalAlpha = ma;
            if (idx % 2 === 0) icon('star', 5.5, mt.gold ? C.yel : C.fg);
            else { c.fillStyle = mt.gold ? C.yel : C.fg; dot(0, 0, 2.8); }
            c.restore();
          });
        }
      }

      // 5) 结论主卡外侧对称的黄色直角取景框（对齐主卡 + 9px 硬投影几何中心，强化「一锤定音」仪式感）
      const brk = eo3(seg(t, 5.40, 5.88)) * (1 - seg(u, 0, 0.2));
      if (brk > 0.01) {
        const bx = A.x + 4.5, by = A.y + 84.5;
        const hw = lerp(228, 208, brk), hh = lerp(62, 54, brk), L = 16;
        c.save();
        c.globalAlpha = brk * 0.88;
        c.strokeStyle = C.yel;
        c.lineWidth = 2.6;
        c.lineCap = 'round';
        c.lineJoin = 'round';
        // 左上直角 + 右下直角
        c.beginPath();
        c.moveTo(bx - hw, by - hh + L); c.lineTo(bx - hw, by - hh); c.lineTo(bx - hw + L, by - hh);
        c.moveTo(bx + hw - L, by + hh); c.lineTo(bx + hw, by + hh); c.lineTo(bx + hw, by + hh - L);
        c.stroke();
        c.restore();
      }
      const n1 = eo3(seg(u, 0.48, 0.86));   // 第 1 站：小人 + 金色声波
      if (n1 > 0.005) {
        c.save(); c.translate(NODES[0].ix, NODES[0].iy); c.globalAlpha = n1; c.strokeStyle = C.fg; c.lineWidth = 2.2; c.lineCap = 'round';
        c.beginPath(); c.arc(-22, -10, 11, 0, Math.PI * 2); c.stroke(); c.beginPath(); c.arc(-22, 22, 20, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
        const pulse = 0.55 + 0.45 * Math.sin(Math.max(0, st.s1) * 4.2);
        [12, 22, 32].forEach((r, i) => { c.strokeStyle = C.yel; c.lineWidth = i ? 1.9 : 2.4; c.globalAlpha = n1 * clamp(0.35 + (i ? pulse * 0.5 : 0.65) + glow * 0.4); c.beginPath(); c.arc(-6, -8, r, -0.62, 0.62); c.stroke(); });
        c.globalAlpha = n1; c.translate(30, -20); icon('star', 8 + glow * 3, C.yel); c.restore();
      }
    }

    /* ---- S1 流程图：五站的框、主线箭头、2–3–4 的淡框、4 → 2 的黄色拱轨、跑动的光点 ---- */
    function drawFlow(sig) {
      const u = st.u, live = u > 0.9, t1 = Math.max(0, st.s1);
      if (seg(u, 0.25, 0.95) <= 0.001) return;
      const zA = eo3(seg(u, 0.58, 0.96));
      if (zA > 0.005) { c.save(); c.globalAlpha = zA; rrect(...ZONE, 28); c.fillStyle = 'rgba(245,196,0,0.025)'; c.fill(); c.setLineDash([7, 9]); c.strokeStyle = 'rgba(245,196,0,0.22)'; c.lineWidth = 1.5; c.stroke(); c.restore(); }
      const cd = eo3(seg(u, 0.36, 0.78));
      for (let i = 0; i < 4 && cd > 0.005; i++) {   // 1→2→3→4→5 四段箭头，依次往右画出来
        const x1 = NODES[i].cx + NW / 2 + 4, x2 = NODES[i + 1].cx - NW / 2 - 6, k = clamp((cd - i * 0.1) / 0.55); if (k <= 0) continue;
        const xe = lerp(x1, x2, eo3(k)); c.save(); c.strokeStyle = C.fg; c.lineWidth = 2.6; c.lineCap = 'round'; c.lineJoin = 'round'; line(x1, SPINE_Y, xe, SPINE_Y);
        if (k > 0.8) { c.globalAlpha = seg(k, 0.8, 1); head(xe, SPINE_Y, 0, 10); } c.restore();
      }
      NODES.forEach((nd, i) => {
        const nIn = eob(seg(u, 0.32 + i * 0.06, 0.72 + i * 0.06), 1.15); if (nIn <= 0.001) return;
        const g = live ? sig.glow[i] : 0, s = lerp(0.86, 1, clamp(nIn)) + g * 0.032;
        c.save(); c.translate(nd.cx, nd.cy); c.scale(s, s); c.globalAlpha = clamp(nIn);
        if (g > 0.02) { rrect(-NW / 2 - 7, -NH / 2 - 7, NW + 14, NH + 14, 24); c.strokeStyle = `rgba(245,196,0,${(g * 0.72).toFixed(3)})`; c.lineWidth = 2.5; c.stroke(); }
        rrect(-NW / 2, -NH / 2, NW, NH, 18); c.fillStyle = C.panel; c.fill();
        if (nd.human) { c.save(); c.clip(); const hg = c.createLinearGradient(0, -NH / 2, 0, 18); hg.addColorStop(0, 'rgba(245,196,0,0.13)'); hg.addColorStop(1, 'rgba(245,196,0,0)'); c.fillStyle = hg; c.fillRect(-NW / 2, -NH / 2, NW, NH / 2 + 18); c.restore(); }
        rrect(-NW / 2, -NH / 2, NW, NH, 18); c.strokeStyle = nd.human || g > 0.15 ? C.yel : C.line2; c.lineWidth = nd.human ? 2.5 : g > 0.15 ? 2.2 : 1.6; c.stroke();
        c.strokeStyle = nd.human ? 'rgba(245,196,0,0.22)' : C.line; c.lineWidth = 1; line(-NW / 2 + 24, 18, NW / 2 - 24, 18);
        c.restore();
      });
      const n4 = eo3(seg(u, 0.56, 0.9));   // 第 4 站：对话气泡 + 闪电（「怼它改」）
      if (n4 > 0.005) {
        const g = live ? sig.glow[3] : 0;
        c.save(); c.translate(NODES[3].ix + (live ? sig.shake : 0) * 5, NODES[3].iy); c.globalAlpha = n4;
        c.fillStyle = C.bg; c.strokeStyle = C.yel; c.lineWidth = 2.3; c.lineJoin = 'round';
        c.beginPath(); c.moveTo(-36, -24); c.lineTo(36, -24); c.quadraticCurveTo(44, -24, 44, -16); c.lineTo(44, 10); c.quadraticCurveTo(44, 18, 36, 18); c.lineTo(6, 18); c.lineTo(-10, 30); c.lineTo(-8, 18); c.lineTo(-36, 18); c.quadraticCurveTo(-44, 18, -44, 10); c.lineTo(-44, -16); c.quadraticCurveTo(-44, -24, -36, -24); c.closePath(); c.fill(); c.stroke();
        c.strokeStyle = g > 0.1 ? C.red : C.fg; c.lineCap = 'round'; c.beginPath(); c.moveTo(-22, -6); c.lineTo(8, -6); c.moveTo(-22, 4); c.lineTo(-2, 4); c.stroke();
        c.translate(22, -3); icon('bolt', 11 + g * 2.5, C.yel); c.restore();
      }
      const n5 = eo3(seg(u, 0.64, 0.96));   // 第 5 站：圆圈里一个对勾，光点到了就放一圈小光芒
      if (n5 > 0.005) {
        const cel = live ? sig.done : 0;
        c.save(); c.translate(NODES[4].ix, NODES[4].iy); c.globalAlpha = n5;
        c.save(); c.scale(1 + cel * 0.1, 1 + cel * 0.1); c.beginPath(); c.arc(0, 0, 28, 0, Math.PI * 2); c.fillStyle = cel > 0.15 ? 'rgba(245,196,0,0.16)' : C.bg; c.fill();
        c.strokeStyle = cel > 0.15 ? C.yel : C.fg; c.lineWidth = 2.5; c.stroke();
        c.strokeStyle = C.yel; c.lineWidth = 3.6; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-12, 1); c.lineTo(-3, 10); c.lineTo(14, -10); c.stroke(); c.restore();
        if (cel > 0.02) { c.strokeStyle = C.yel; c.lineWidth = 2; c.globalAlpha = n5 * cel; for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; line(Math.cos(a) * 35, Math.sin(a) * 35, Math.cos(a) * (42 + cel * 6), Math.sin(a) * (42 + cel * 6)); } }
        c.restore();
      }
      const ld = eo3(seg(u, 0.62, 0.98));   // ★ 4 → 2 的黄色拱轨：从第 4 站顶上画到第 2 站顶上
      if (ld > 0.005) {
        const N = 64, mx = Math.max(1, Math.floor(N * ld));
        c.save(); c.beginPath(); for (let i = 0; i <= mx; i++) { const p = loopPt(i / N); if (i) c.lineTo(p.x, p.y); else c.moveTo(p.x, p.y); }
        c.lineCap = 'round'; c.lineJoin = 'round';
        c.strokeStyle = `rgba(245,196,0,${(0.16 + (live ? sig.pulse * 0.24 : 0)).toFixed(3)})`; c.lineWidth = 14; c.stroke();
        c.strokeStyle = C.yel; c.lineWidth = 3.8; c.stroke();
        if (ld > 0.85) { c.strokeStyle = 'rgba(244,242,236,0.68)'; c.lineWidth = 1.6; c.setLineDash([8, 22]); c.lineDashOffset = -t1 * 48; c.stroke(); c.setLineDash([]); }   // 往左游的细虚线：静止截图也看得出方向
        if (ld > 0.72) {
          const ca = eo3(seg(ld, 0.72, 1)); c.strokeStyle = C.yel; c.lineWidth = 3;
          [636, 658, 942, 964].forEach((ax, i) => { c.globalAlpha = ca * (0.45 + 0.55 * (0.55 + 0.45 * Math.sin(t1 * 4.5 + i * 0.9))); head(ax, LOOP_Y, Math.PI, 8.5); });
          c.globalAlpha = ca; c.beginPath(); c.arc(800, LOOP_Y, 24 + (live ? sig.pulse * 3 : 0), 0, Math.PI * 2); c.fillStyle = C.bg; c.fill(); c.strokeStyle = C.yel; c.lineWidth = 2.8; c.stroke();
          c.save(); c.translate(800, LOOP_Y); c.rotate(-t1 * (sig.onLoop ? 2.4 : 0.55)); c.lineWidth = 2.4;   // 中间一个转着的循环符号
          c.beginPath(); c.arc(0, 0, 10.5, 0.25, Math.PI - 0.35); c.stroke(); head(-9.8, 3.6, Math.PI * 0.72, 5.5);
          c.beginPath(); c.arc(0, 0, 10.5, Math.PI + 0.25, Math.PI * 2 - 0.35); c.stroke(); head(9.8, -3.6, -Math.PI * 0.28, 5.5); c.restore();
        }
        if (ld > 0.92) { c.globalAlpha = seg(ld, 0.92, 1); c.strokeStyle = C.yel; c.lineWidth = 4; head(NODES[1].cx, LOOP_TOP_Y + 3, Math.PI * 0.5, 13); }
        c.globalAlpha = clamp(ld * 2); c.fillStyle = C.yel; dot(NODES[3].cx, LOOP_TOP_Y, 5.5);
        c.restore();
      }
      if (u > 0.94 && st.s1 >= 0 && sig.dot && !reduced) {   // 光点 + 一小段尾巴
        const a = seg(u, 0.94, 1) * seg(st.s1, 0, 0.25);
        c.save(); c.fillStyle = C.yel;
        for (let k = 7; k >= 1; k--) { const p = signalAt(st.s1 - k * 0.032); if (!p.dot) continue; const f = 1 - k / 8; c.globalAlpha = a * f * 0.42; dot(p.pos.x, p.pos.y, 4 + f * 7); }
        c.globalAlpha = a; const gr = c.createRadialGradient(sig.pos.x, sig.pos.y, 2, sig.pos.x, sig.pos.y, 26);
        gr.addColorStop(0, 'rgba(245,196,0,0.85)'); gr.addColorStop(0.45, 'rgba(245,196,0,0.28)'); gr.addColorStop(1, 'rgba(245,196,0,0)');
        c.fillStyle = gr; dot(sig.pos.x, sig.pos.y, 26); c.fillStyle = C.yel; dot(sig.pos.x, sig.pos.y, 7.5); c.fillStyle = C.fg; dot(sig.pos.x, sig.pos.y, 3.2);
        c.restore();
      }
    }

    /* ---- DOM 字：跟着同一个 u 和 S0 时钟走（只写 opacity / transform） ---- */
    const put = (el, o, tf) => { if (el._o !== o) { el.style.opacity = el._o = o; } if (el._t !== tf) { el.style.transform = el._t = tf; } };
    function syncDOM(sig) {
      const t = st.s0, u = st.u;
      const out = 1 - seg(u, 0.02, 0.28);
      const shift = eio3(seg(t, T_SHIFT0, T_SHIFT1));

      // 1) 「不写代码」：1.08s 在左侧演区下方升起 -> 3.38s 随第一幕退到左上注脚位，字号缩放 0.91 (≈29.1px)
      const k0 = eo3(seg(t, 1.08, 1.42));
      const x0 = lerp(ACT[0].sx, ACT[0].dx, shift);
      const y0 = lerp(ACT[0].sy + 48, ACT[0].dy + 34, shift) + (1 - k0) * 18 + (1 - out) * 14;
      const sc0 = lerp(1, 0.91, shift);
      const op0 = k0 * out * lerp(1, 0.82, shift);
      put(dom.caps[0], op0.toFixed(3), `translate(${x0.toFixed(1)}px, ${y0.toFixed(1)}px) translate(-50%, 0) scale(${sc0.toFixed(3)})`);

      // 2) 「不用看懂」：2.58s 在中左演区下方升起 -> 3.38s 随第二幕退到左下注脚位，字号缩放 0.91 (≈29.1px)
      const k1 = eo3(seg(t, 2.58, 2.92));
      const x1 = lerp(ACT[1].sx, ACT[1].dx, shift);
      const y1 = lerp(ACT[1].sy + 48, ACT[1].dy + 28, shift) + (1 - k1) * 18 + (1 - out) * 14;
      const sc1 = lerp(1, 0.91, shift);
      const op1 = k1 * out * lerp(1, 0.82, shift);
      put(dom.caps[1], op1.toFixed(3), `translate(${x1.toFixed(1)}px, ${y1.toFixed(1)}px) translate(-50%, 0) scale(${sc1.toFixed(3)})`);

      // 3) 「靠「感觉」驱动」：前两幕退定、主角与灵感环绽放后，在 5.20s 最后一锤定音盖在舞台中心！
      const k2 = eo4(seg(t, 5.18, 5.54));
      const stamp = lerp(1.18, 1.0, eob(seg(t, 5.18, 5.58), 1.35));
      const x2 = ACT[2].x;
      const y2 = (ACT[2].y + 38) - (1 - k2) * 22 + (1 - out) * 16;
      put(dom.caps[2], (k2 * out).toFixed(3), `translate(${x2.toFixed(1)}px, ${y2.toFixed(1)}px) translate(-50%, 0) scale(${stamp.toFixed(4)})`);

      // 「感觉」底下的黄色记号笔紧随主卡落定后刷出（5.52s–5.96s）
      const cuK = eo3(seg(t, 5.52, 5.96)) * out;
      put(dom.cu, '1', `scaleX(${cuK.toFixed(3)})`);
      dom.nds.forEach((el, i) => {
        const k = eo3(seg(u, 0.42 + i * 0.06, 0.78 + i * 0.06)), g = u > 0.9 ? sig.glow[i] : 0;
        put(el, k.toFixed(3), `translateY(${((1 - k) * 14).toFixed(1)}px) scale(${(1 + g * 0.032).toFixed(4)})`);
      });
    }

    function render() {
      c.setTransform(st.pr, 0, 0, st.pr, 0, 0); c.clearRect(0, 0, W, H);
      const sig = signalAt(Math.max(0, st.s1)), g = st.u > 0.9 ? sig.glow : Z5;
      drawBase(); drawFlow(sig);
      drawActI(); const n2 = eo3(seg(st.u, 0.52, 0.88)); if (n2 > 0.005) emblem2(n2, g[1]);
      drawActII(g[2], sig.stage); drawActIII(g[0]);
      syncDOM(sig);
    }
    function resize() {
      const pr = Math.min(2, Math.max(1, (scaleOf() || 1) * (devicePixelRatio || 1)));
      if (Math.abs(pr - st.pr) > 0.01) { st.pr = pr; cv.width = heroLayer.width = Math.round(W * pr); cv.height = heroLayer.height = Math.round(H * pr); st.dirty = true; }
    }
    function step(dt) {   // 时钟往前走 dt 秒：u 朝目标挪，两只时钟各自走
      if (st.u !== st.tu) { const d = dt / (st.tu > st.u ? 1.05 : 0.8); st.u = st.tu > st.u ? Math.min(st.tu, st.u + d) : Math.max(st.tu, st.u - d); }
      // S0 时钟：往 S1 走时定住（从按键那一帧变过去，不边演边飞）；进场没演完就切走、半路又折回时，倒回途中也定住（原路退回），到了 S0 再接着演
      if (st.tu === 0 && st.u < 0.95 && (st.u === 0 || st.s0 >= S0_END)) st.s0 += dt;
      if (st.u > 0.65) st.s1 += dt;
    }
    resize();
    return {
      // 换状态：改目标后当场先走一小步、画一帧（按键后马上就动，不等下一帧）；instant / 减少动态时直接到位
      set(s, o) {
        const to = s >= 1 ? 1 : 0;
        const draw = () => { if (st.on) { st.dirty = false; st.drawn = performance.now(); render(); } else st.dirty = true; };
        if (o.instant || reduced) {   // 直接到位，也当场画好（不等下一帧）
          st.u = st.tu = to;
          if (to === 0) st.s0 = S0_END; else if ((o.prev ?? 0) < 1 || st.s1 < 0) st.s1 = reduced ? 7.9 : 0.05;
          st.last = performance.now(); draw(); return;
        }
        if (s === 0 && (o.prev ?? 0) === 0) { st.s0 = 0; st.u = st.tu = 0; }   // 进页（或点了 S0 的标签）：三幕从头演
        else if (to === 0 && st.u > 0.95) st.s0 = Math.max(st.s0, S0_END);   // 从 S1 倒回：回到定格，不接着演提前切走时没播完的进场
        if (to === 1 && st.u < 0.1) st.s1 = -0.75;   // 等节点落稳再放光点
        st.tu = to;
        step(1 / 60); st.last = performance.now();
        draw();
      },
      frame(now) {
        const dt = reduced ? 0 : st.last ? Math.min(0.05, Math.max(0, (now - st.last) / 1000)) : 0; st.last = now;
        step(dt);
        if (!st.on || (reduced && !st.dirty)) return;
        // S0 演完、老师停着讲：待机动作很轻，最多画 30 帧/秒（整张高分辨率画布不必每帧重画）
        if (!st.dirty && st.u === 0 && st.tu === 0 && st.s0 > S0_END + 0.4 && now - st.drawn < 31) return;
        st.dirty = false; st.drawn = now; render();
      },
      show(v) { st.on = v; st.dirty = true; },
      resize,
    };
  }

  Deck.page({
    id: 'p07', mod: 1, short: '怎么理解', title: '怎么理解', states: 4, lift: LIFT, chain: false, theme: 'ink',
    steps: ['靠感觉', '五节流程', '为什么', '表达能力'],
    html: `
<div class="flow">
  <canvas class="art" width="${W}" height="${H}" aria-hidden="true"></canvas>
  <div class="cap c0">不写代码</div>
  <div class="cap c1">不用看懂</div>
  <div class="cap c2">靠<span class="gd">「<span class="gw">感觉<i class="cu"></i></span>」</span>驱动</div>
  ${STEPS.map((s, i) => `<div class="nd n${i}${NODES[i].human ? ' h' : ''}"><b class="bd">${i + 1}</b><div class="tx">${s}</div></div>`).join('')}
</div>

${COLS.map((cl, k) => `<div class="col k${k} ${k === 2 ? 'fx-fade' : ''}" data-in="2" style="--i:${[5.2, 4.4, 4.6][k]}">${squares(cl.q)}<h3>${k === 2 ? `<span class="hk">${cl.t}<i class="th"></i></span>` : cl.t}</h3><p>${cl.s}</p></div>`).join('')}
<div class="lg fx-fade" data-in="2" style="--i:6"><span><i class="h"></i>人</span><span><i class="a"></i>AI</span></div>
<div class="meme" data-in="2" style="--i:7" data-ix data-zoom="assets/v11/img/p07/meme_zoom.jpg" title="点开看大图">
  <img src="assets/v11/img/meme.png" alt="梗图：我 / ChatGPT / Claude">
  <i class="zm" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></svg></i>
</div>

<div class="gro" aria-hidden="true"><i class="pan-gr"></i></div>
<div class="pan" data-in="3">
  <div class="say"><div class="qt">
    <svg class="cn cn-a" viewBox="0 0 60 60" width="60" height="60" aria-hidden="true"><path pathLength="1" d="M57 3H3V57"/></svg>
    <svg class="cn cn-b" viewBox="0 0 60 60" width="60" height="60" aria-hidden="true"><path pathLength="1" d="M3 57H57V3"/></svg>
    <p class="l1">编程第一次变成了</p>
    <p class="l2">${'表达能力'.split('').map((c, j) => `<span class="ch" style="--j:${j}">${c}</span>`).join('')}<i class="ul"></i></p>
    <p class="l3">而不是<span class="dw"><span class="dn">编码能力</span><i class="sl"></i></span>的游戏</p>
  </div></div>
</div>
`,
    css: `
/* ---------- S0 / S1：一张画布（线稿动画）+ 上面的 DOM 字。透明度、位置每帧由 scene 写；S2 时整层缩进第三列（transform / opacity 由 mount 里的 paint 每帧写） ---------- */
#p07 .flow { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; z-index: 6; transform-origin: 0 0; pointer-events: none; }
#p07 .art { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; }
#p07 .cap { position: absolute; left: 0; top: 0; white-space: nowrap; opacity: 0; transform-origin: 50% 50%; font-size: 32px; line-height: 1.3; font-weight: 600; letter-spacing: .02em; color: var(--fg-2); }
/* 结论那句：纸色底、墨黑大字、黄色硬投影（课件「主卡」），最后盖章落下；「感觉」下面一道黄色记号笔。位置 / 缩放每帧由 syncDOM 写 */
#p07 .cap.c2 { padding: 13px 34px 16px; border-radius: 15px; background: var(--card); color: var(--card-fg); box-shadow: var(--card-shadow); font-size: 44px; line-height: 1.22; font-weight: 700; -webkit-text-stroke: .014em currentColor; }
#p07 .cap .gw { position: relative; display: inline-block; z-index: 0; }
#p07 .cap .cu { position: absolute; z-index: -1; left: -.06em; right: -.06em; bottom: .03em; height: .36em; border-radius: 3px; background: var(--yel); transform-origin: 0 50%; transform: scaleX(0); }
#p07 .nd { position: absolute; top: ${NY}px; width: ${NW}px; height: ${NH}px; margin-left: -${NW / 2}px; opacity: 0; }
${NODES.map((n, i) => `#p07 .nd.n${i} { left: ${n.cx}px; }`).join('\n')}
/* 序号圆：人做的两站（1、4）黄底墨黑字，其余墨黑底、纸白圈 */
#p07 .nd .bd { position: absolute; left: 50%; top: -26px; width: 52px; height: 52px; margin-left: -26px; border-radius: 50%; background: var(--blk); border: 2.5px solid var(--fg); display: flex; align-items: center; justify-content: center; font: 400 32px/1 var(--k-disp); color: var(--fg); }
#p07 .nd.h .bd { background: var(--yel); border-color: var(--yel); color: var(--blk); }
#p07 .nd .tx { position: absolute; left: 10px; right: 10px; bottom: 14px; height: 80px; display: flex; align-items: center; justify-content: center; text-align: center; font-size: 28px; line-height: 1.28; font-weight: 600; color: var(--fg); -webkit-text-stroke: .01em currentColor; }
/* 没有画布时：字按状态直接出来 */
#p07.nocv[data-s="0"] .cap, #p07.nocv[data-s="1"] .nd { opacity: 1 !important; }
#p07.nocv .cap.c0 { transform: translate(262px, 464px) translate(-50%, 0) scale(.91); }
#p07.nocv .cap.c1 { transform: translate(262px, 712px) translate(-50%, 0) scale(.91); }
#p07.nocv .cap.c2 { transform: translate(1004px, 742px) translate(-50%, 0); }

/* ---------- S2 三种编程方式：前两列细框，第三列深色面板 + 黄色细框（第三列接手缩进来的流程图，只淡入不弹） ---------- */
#p07 .col { position: absolute; top: ${KY}px; width: ${KW}px; height: ${KH}px; padding: 26px 24px; border-radius: 20px; border: 1.5px solid var(--line-2); transition-duration: 560ms; transition-timing-function: var(--ez-out); }
${KX.map((x, k) => `#p07 .col.k${k} { left: ${x}px; }`).join('\n')}
#p07 .col.k2 { background: var(--panel); border-color: var(--yel); box-shadow: inset 0 1px 0 rgba(244, 242, 236, .07), inset 0 0 32px rgba(244, 242, 236, .04); transition-duration: 320ms; }
#p07 .col.k0:not(.on), #p07 .col.k1:not(.on) { translate: -70px 0 !important; rotate: -3deg; }
#p07 .col h3 { margin: 30px 0 14px; font-size: 34px; line-height: 1.25; font-weight: 600; -webkit-text-stroke: .016em currentColor; }
#p07 .col p { margin: 0; font-size: 30px; line-height: 1.55; font-weight: 500; color: var(--fg-2); white-space: nowrap; }
#p07 .hk { position: relative; display: inline-block; }
/* 黑底上的记号笔：标题下面一道黄色粗下划线，从左往右刷 */
#p07 .th { position: absolute; left: -.04em; right: -.04em; bottom: -.14em; height: .16em; border-radius: 2px; background: var(--yel); transform-origin: 0 50%; scale: 0 1; transition: scale 460ms var(--ez-out); }
#p07.s2 .th { scale: 1 1; transition-delay: 1180ms; }
#p07 .sq { display: flex; gap: 6px; }
#p07 .sq i { position: relative; width: 26px; height: 26px; border-radius: 6px; border: 2px dashed var(--line-2); }
#p07 .sq i b { position: absolute; inset: -2px; border-radius: inherit; background: var(--paper); opacity: 0; scale: .4; transition: opacity 160ms linear, scale 300ms cubic-bezier(.3, 1.5, .5, 1); }
#p07 .sq i.a b { background: var(--yel); }
#p07.s2 .sq i b { opacity: 1; scale: 1; transition-delay: calc(640ms + var(--q) * 42ms); }
#p07.s3 .col.k2.on { opacity: 0; transition-property: none; }
#p07 .lg { position: absolute; left: ${SX}px; top: ${KY + 28}px; display: flex; align-items: center; gap: 30px; font-size: 24px; font-weight: 600; color: var(--fg); }
#p07 .lg span { display: flex; align-items: center; gap: 10px; }
#p07 .lg i { width: 24px; height: 24px; border-radius: 6px; background: var(--paper); }
#p07 .lg i.a { background: var(--yel); }
/* 梗图：照片加 2px 纸白边，斜着丢在右下角 */
#p07 .meme { position: absolute; left: ${SX}px; top: ${KY + KH - MH - 8}px; width: ${SW}px; border: 2px solid var(--rule); border-radius: 12px; overflow: hidden; rotate: 3deg; cursor: zoom-in; transition-duration: 620ms; transition-timing-function: cubic-bezier(.2, .9, .3, 1.05); }
#p07 .meme:not(.on) { translate: 90px -40px !important; rotate: 16deg; }
#p07 .meme img { display: block; width: ${MW}px; height: ${MH}px; object-fit: cover; }
#p07 .meme .zm { position: absolute; right: 10px; bottom: 10px; width: 34px; height: 34px; border-radius: 50%; background: var(--blk); display: flex; align-items: center; justify-content: center; }
#p07 .meme .zm svg { fill: none; stroke: var(--paper); stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }

/* ---------- S3 第三列长成一整块黄色海报（页头不盖）：.gro 是长大的那块黄底，.pan 只放字 ----------
   S2 时 .gro 缩在第三列的位置、看不见；S3 铺满。中间的飞行由 mount 里的 paint 按连续进度 g 每帧写（往前长大、往回缩回第三列，可中途折返） */
#p07 .gro { position: absolute; z-index: 8; left: 0; top: ${PAN_TOP}px; width: 1600px; height: ${PAN_H}px; border-radius: 28px 28px 0 0; background: var(--yel); overflow: hidden; transform-origin: 0 0;
  box-shadow: 0 -18px 60px rgba(0, 0, 0, .45); transform: ${COLT}; opacity: 0; pointer-events: none; }
#p07 .pan-gr { position: absolute; inset: 0; pointer-events: none; background-image: var(--tex-grain); background-size: 260px; opacity: .12; }
#p07 .pan { position: absolute; z-index: 9; left: 0; right: 0; top: ${PAN_TOP}px; height: ${PAN_H}px; color: var(--blk); pointer-events: none; }
#p07 .pan:not(.on) { translate: none !important; transition-duration: 160ms; }
/* 字组整体居中，往上提一点（视觉中线在画布 y≈460） */
#p07 .say { position: absolute; left: 0; right: 0; top: 0; bottom: ${120 + LIFT}px; display: flex; align-items: center; justify-content: center; }
#p07 .qt { position: relative; display: flex; flex-direction: column; align-items: center; padding: 8px 0; }
#p07 .qt p { margin: 0; white-space: nowrap; }
#p07 .l1 { font-size: 40px; line-height: 1.3; font-weight: 600; color: rgba(11, 11, 13, .78); }
#p07 .l2 { position: relative; margin-top: 14px !important; font-size: 112px; line-height: 1.12; font-weight: 700; letter-spacing: .04em; -webkit-text-stroke: .016em currentColor; }
#p07 .l3 { margin-top: 58px !important; font-size: 36px; line-height: 1.3; font-weight: 600; color: rgba(11, 11, 13, .78); }
/* 进场（等黄底长满，约 0.6 秒后）：小字浮上来 → 大字一个字一个字弹上来 → 刷一道墨黑粗线 → 下一行 → 划掉「编码能力」 → 两只直角框描出来 */
#p07 .l1, #p07 .l3 { transition: opacity 360ms var(--ez-out), translate 520ms var(--ez-out); }
#p07 .pan:not(.on) .l1, #p07 .pan:not(.on) .l3 { opacity: 0; translate: 0 24px; transition-delay: 0s; }
#p07 .pan.on .l1 { transition-delay: calc(620ms + var(--pd, 0ms)); }
#p07 .pan.on .l3 { transition-delay: calc(1740ms + var(--pd, 0ms)); }
#p07 .ch { display: inline-block; transition: opacity 200ms linear, translate 560ms cubic-bezier(.3, 1.45, .5, 1), scale 560ms cubic-bezier(.3, 1.45, .5, 1); }
#p07 .pan:not(.on) .ch { opacity: 0; translate: 0 46px; scale: .6; transition-delay: 0s; }
#p07 .pan.on .ch { transition-delay: calc(880ms + var(--j) * 90ms + var(--pd, 0ms)); }
#p07 .ul { position: absolute; left: -.02em; right: .04em; bottom: -20px; height: 14px; border-radius: 8px; background: var(--blk); transform-origin: 0 50%; rotate: -1.2deg; scale: 0 1; transition: scale 460ms var(--ez-out); }
#p07 .pan.on .ul { scale: 1 1; transition-delay: calc(1360ms + var(--pd, 0ms)); }
#p07 .pan:not(.on) .ul { transition-delay: 0s; }
#p07 .dw { position: relative; display: inline-block; margin: 0 .18em; }
#p07 .dn { transition: color 300ms linear; }
#p07.s3 .dn { color: rgba(11, 11, 13, .38); transition-delay: calc(2240ms + var(--pd, 0ms)); }
#p07 .sl { position: absolute; left: -4%; right: -4%; top: 52%; height: 4px; margin-top: -2px; border-radius: 2px; background: var(--blk); transform-origin: 0 50%; scale: 0 1; transition: scale 300ms var(--ez); }
#p07.s3 .sl { scale: 1 1; transition-delay: calc(2140ms + var(--pd, 0ms)); }
#p07 .cn { position: absolute; overflow: visible; fill: none; }
#p07 .cn-a { left: -80px; top: -34px; }
#p07 .cn-b { right: -80px; bottom: -34px; }
#p07 .cn path { stroke: var(--blk); stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1 1; stroke-dashoffset: 1; transition: stroke-dashoffset 600ms var(--ez-out); }
#p07.s3 .cn path { stroke-dashoffset: 0; }
#p07.s3 .cn-a path { transition-delay: calc(1440ms + var(--pd, 0ms)); }
#p07.s3 .cn-b path { transition-delay: calc(1590ms + var(--pd, 0ms)); }
/* 停下来以后：「表达能力」四个字隔一会儿依次轻轻跳一下（只在当前页的 S3） */
@keyframes p07wave { 0%, 100% { translate: 0 0; } 6% { translate: 0 -12px; } 12%, 99% { translate: 0 0; } }
#p07.cur.s3 .ch { animation: p07wave 4.2s cubic-bezier(.3, 0, .3, 1) calc(3240ms + var(--j) * 110ms + var(--pd, 0ms)) infinite; }
@media (prefers-reduced-motion: reduce) { #p07 .ch { animation: none !important; } }
`,
    mount(root, api) {
      const fl = root.querySelector('.flow'), gro = root.querySelector('.gro'), k2 = root.querySelector('.col.k2');
      const scene = makeScene(root.querySelector('.art'), {
        caps: [...root.querySelectorAll('.cap')], cu: root.querySelector('.cu'), nds: [...root.querySelectorAll('.nd')],
      }, api.reduced, () => root.getBoundingClientRect().width / W);
      if (!scene) root.classList.add('nocv');
      /* S1 ↔ S2（f：整张流程图缩进第三列）和 S2 ↔ S3（g：第三列长成黄色海报）也用连续进度，由 paint 写 transform / opacity。
         中途按反方向就从眼前这一帧原路折返；不用 WAAPI，所以引擎换步时的 finishAll 不会把它们一下打到终点 */
      const M = { f: 0, ft: 0, g: 0, gt: 0, kv: 0, kt: 0, last: 0 };   // kv：黄底换手时第三列跟着显示的份量（跨步 S1 ↔ S3 时第三列根本没出场，为 0）
      const ez = (x) => (x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2);   // ≈ cubic-bezier(.76, 0, .24, 1)
      const put = (el, k, v) => { if (el['_' + k] !== v) el.style[k] = el['_' + k] = v; };
      function paint() {
        const ef = ez(seg(M.f, 0, 0.9));
        put(fl, 'transform', ef > 0 ? `translate(${(FTX * ef).toFixed(1)}px, ${(FTY * ef).toFixed(1)}px) scale(${lerp(1, FS, ef).toFixed(4)})` : 'none');
        put(fl, 'opacity', (1 - seg(M.f, 0.66, 1)).toFixed(3));
        const eg = ez(M.g);
        put(gro, 'transform', eg < 1 ? `translate(${lerp(KX[2], 0, eg).toFixed(1)}px, ${lerp(KY - PAN_TOP, 0, eg).toFixed(1)}px) scale(${lerp(KW / 1600, 1, eg).toFixed(4)}, ${lerp(KH / PAN_H, 1, eg).toFixed(4)})` : 'none');
        put(gro, 'opacity', seg(M.g, 0, 0.2).toFixed(3));
        // 长大 / 缩回途中第三列和黄底交接（开头 / 最后 20% 换手）；到头就把第三列的透明度交还给 CSS
        const mid = M.g > 0 && M.g < 1;
        put(k2, 'opacity', mid ? ((1 - seg(M.g, 0, 0.2)) * M.kv).toFixed(3) : '');
        put(k2, 'transitionProperty', mid ? 'translate, scale, rotate' : '');   // 途中透明度逐帧写，不让 CSS 的 opacity 过渡拖慢
        if (scene) scene.show(M.f < 1);   // 流程图完全收进第三列以后画布不再画
      }
      const move = (dt) => {   // 往前 0.76 秒走完，往回 0.64 秒
        const go = (v, t) => (v === t ? v : t > v ? Math.min(t, v + dt / 0.76) : Math.max(t, v - dt / 0.64));
        // 一次跨两步（S1 → S3 / S3 → S1、S0）分先后：往前先把流程图缩进第三列、黄底再长；往回先把黄底缩回第三列、流程图再放大。
        // 黄底不会盖在还没收好 / 正在放大的流程图上
        const holdG = M.gt > M.g && M.f < 0.7, holdF = M.ft < M.f && M.g > 0.35;
        if (!holdF) M.f = go(M.f, M.ft);
        if (!holdG) M.g = go(M.g, M.gt);
        M.kv = M.kv < M.kt ? Math.min(M.kt, M.kv + dt / 0.25) : Math.max(M.kt, M.kv - dt / 0.25);
      };
      const stop = api.loop((t) => {
        const dt = M.last ? Math.min(0.05, Math.max(0, (t - M.last) / 1000)) : 0; M.last = t;
        if (M.f !== M.ft || M.g !== M.gt || M.kv !== M.kt) { move(dt); paint(); }
        if (scene) scene.frame(t);
      });
      paint();
      const onResize = () => { if (scene) scene.resize(); };
      addEventListener('resize', onResize);
      return {
        on(s, o) {
          // 跨步往前（S1 → S3）黄底要等流程图收好才长：海报上的字整体往后推同样的时间，跟黄底一起到
          const lag = !o.instant && !api.reduced && s >= 3 && M.g === 0 && M.f < 0.7 ? Math.round((0.7 - M.f) * 760) : 0;
          root.style.setProperty('--pd', `${lag}ms`);
          M.ft = s >= 2 ? 1 : 0; M.gt = s >= 3 ? 1 : 0;
          M.kt = s === 2 || o.prev === 2 ? 1 : 0;   // 只有从 S2 出发 / 回到 S2 时，第三列才参与和黄底的换手
          if (M.g === 0 || M.g === 1) M.kv = M.kt;
          if (o.instant || api.reduced) { M.f = M.ft; M.g = M.gt; M.kv = M.kt; }
          else { move(1 / 60); M.last = performance.now(); }   // 按键当下就先走一小步
          paint();
          if (scene) scene.set(s, o);
        },
        leave() { M.f = M.ft; M.g = M.gt; M.kv = M.kt; paint(); },   // 动到一半就翻走：直接摆到终点，回来时不留半截
        enter() { if (scene) scene.resize(); },
        destroy() { stop(); removeEventListener('resize', onResize); },
      };
    },
  });
})();
