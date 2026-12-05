/* P21 主流芯片与全景关系树（芯片家谱）。黑底主题（ink，v12）。线索栏一直在（y 150–198，kit4 管），内容在 y 224–860 里铺开。
   主角是 ESP32 这一颗胶囊：每个状态都是它挪位置、变大小，不消失。
   S0 家族 = P20 最后一屏：三类卡降到 25%，只剩 ESP32 亮着；下面一句「为什么选它？」（卡、名字、说明行的坐标和样式照抄 P20）。
   S1 答案：ESP32 落到左边深色面板（细线框、顶上一点黄色内发光，不用纸白卡）的标题位，答案那句下面刷一道黄线，「10 亿颗」数字滚动到位；
      右边开发板线描直接放在黑底上：铁壳子抬起来，露出的芯片亮起来，天线上方一圈圈往外发信号。
   S2–S5 同台的亲戚：ESP32 缩到中间当枢纽（带呼吸光），四门亲戚围在四角，每门一个线描封装小图 + 一行名字。
      讲到哪个，哪个亮：连线变黄、光点从枢纽流过去、封装小图（黄色线描）亮起发光，名字胶囊换成纸白底，下面展开说明；其他收成一行、调暗。
      照内容稿的顺序：S2 51 单片机 → S3 STM32 → S4 国产平替 → S5 ESP32-S3。
   S6 全景关系树：亲戚收起；树描边长出来，铺满内容区；ESP32 飞进「单片机芯片」那一杈，别的名字挂上去；
      最后一个光点沿 嵌入式 → 主控 → 单片机芯片 → ESP32 走一遍，走过的线留黄。四枝里的「固件」是装在设备里的程序。
   S7 时间轴：三杈各拉成一条时间轴（1980 和 2005 之间折断），名字挪到自己的年份上；一道扫光从左往右扫过去，扫到哪个年份点，哪个亮。
   S8 回到 Moji：树缩到左边、降到 42%，字藏掉只留线框；中间出现 Moji 线描（深色画框、纸白线、黄芯片，不是纸白卡），光点从 ESP32 沿弧线飞到芯片的黄圈上（= P22 S0 开头的画面）。 */
(() => {
  const R = (n) => Math.round(n * 10) / 10;
  const rep = (a, step, n, fn) => Array.from({ length: n }, (_, k) => fn(R(a + k * step))).join('');
  const S = (k) => `#p21[data-s="${k}"]`;
  const SS = (a, b, q) => { const o = []; for (let k = a; k <= b; k++) o.push(`${S(k)} ${q}`); return o.join(', '); };

  /* ---------- S0：照抄 P20 最后一屏（卡 420×456，x 100/590/1080，y 264；名字在卡里 +28，行 262/318/374；说明行 y 766） ---------- */
  const CW = 420, CH = 456, RX = [100, 590, 1080], RY = 264, PX = 28, ROW = [262, 318, 374];
  const L = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  const ART_CHIP = `<svg class="p21-art" viewBox="0 0 160 130" aria-hidden="true"><g ${L}>
    <path d="${rep(50, 12, 6, (x) => `M${x} 23V12M${x} 107V118`)}${rep(35, 12, 6, (y) => `M38 ${y}H27M122 ${y}H133`)}"/>
    <rect class="p21-y" x="38" y="23" width="84" height="84" rx="9"/>
    <rect x="57" y="42" width="46" height="46" rx="4" opacity=".45"/>
    <circle class="p21-k" cx="51" cy="36" r="4"/></g></svg>`;
  const ART_DEV = `<svg class="p21-art" viewBox="0 0 400 200" aria-hidden="true"><g ${L}>
    <rect class="p21-w" x="34" y="34" width="340" height="132" rx="12"/>
    <rect class="p21-w" x="8" y="78" width="42" height="44" rx="5"/><path d="M18 93H40M18 107H40" opacity=".5"/>
    <rect x="70" y="42" width="290" height="18" rx="4"/><rect x="70" y="140" width="290" height="18" rx="4"/>
    <path d="${rep(80, 18, 16, (x) => `M${x} 49.5v3M${x} 147.5v3`)}" stroke-width="4"/>
    <rect x="66" y="76" width="20" height="20" rx="3"/><circle cx="76" cy="86" r="4"/>
    <rect x="66" y="104" width="20" height="20" rx="3"/><circle cx="76" cy="114" r="4"/>
    <rect x="256" y="92" width="24" height="14" rx="7" opacity=".7"/>
    <rect x="306" y="90" width="12" height="8" rx="2"/>
    <rect x="122" y="88" width="20" height="26" rx="2" opacity=".6"/>
    <path d="${rep(188, 10, 4, (x) => `M${x} 78v-7M${x} 124v7`)}${rep(86, 10, 4, (y) => `M180 ${y}h-7M226 ${y}h7`)}"/>
    <rect class="p21-y" x="180" y="78" width="46" height="46" rx="4"/></g></svg>`;
  const ART_SBC = `<svg class="p21-art" viewBox="0 0 340 230" aria-hidden="true"><g ${L}>
    <rect class="p21-w" x="10" y="22" width="292" height="196" rx="16"/>
    <circle cx="31" cy="43" r="7"/><circle cx="231" cy="43" r="7"/><circle cx="31" cy="197" r="7"/><circle cx="231" cy="197" r="7"/>
    <rect x="50" y="30" width="164" height="24" rx="3"/>
    <path d="${rep(57, 8, 19, (x) => `M${x} 37.5v.5M${x} 46v.5`)}" stroke-width="4"/>
    <rect class="p21-w" x="256" y="58" width="74" height="42" rx="4"/><path d="M268 79H318" opacity=".5"/>
    <rect class="p21-w" x="256" y="108" width="74" height="42" rx="4"/><path d="M268 129H318" opacity=".5"/>
    <rect class="p21-w" x="250" y="160" width="80" height="48" rx="4"/><path d="M272 176h36v16h-36z" opacity=".5"/>
    <rect class="p21-w" x="40" y="206" width="30" height="18" rx="7"/><rect class="p21-w" x="88" y="208" width="30" height="16" rx="3"/><rect class="p21-w" x="132" y="208" width="30" height="16" rx="3"/>
    <rect x="18" y="80" width="10" height="56" rx="2" opacity=".6"/>
    <rect x="152" y="104" width="46" height="46" rx="4"/>
    <rect class="p21-y" x="66" y="94" width="66" height="66" rx="6"/><rect x="82" y="110" width="34" height="34" rx="3" opacity=".5"/></g></svg>`;
  const COLS = [['单片机芯片', 'Microcontroller', ART_CHIP], ['开发板', 'Development Board', ART_DEV], ['小电脑', 'Single-Board Computer', ART_SBC]];
  // P20 的另外七个名字（ESP32 单独做成主角）：[名字, 第几张卡, 第几行]
  const N0 = [['Arduino', 1, 0], ['树莓派', 2, 0], ['STM32', 0, 1], ['51 单片机', 0, 2], ['micro:bit', 1, 1], ['树莓派 Pico', 1, 2], ['Jetson', 2, 1]];

  /* ---------- S1：答案 ---------- */
  const MC = { x: 100, y: 252, w: 600, h: 520 };              // 主卡
  const BD = { x: 810, y: 300 };                              // 开发板线描左上角（画的是 viewBox 0 40 720 300 那一块）
  const AN = { x: 134, y: 146 };                              // 天线正上方（线描坐标），信号一圈圈往上发

  /* ---------- S2–S5：亲戚（画布坐标） ---------- */
  const HUB = { x: 800, y: 491, k: 1.4 }, HW = 75;            // 枢纽（ESP32 胶囊中心）、放大后的半宽
  const JX = [700, 900];                                      // 左、右两根竖线
  const ICX = [628, 972], ICS = 72;                           // 封装小图的中心 x、边长
  const RYS = [336, 646];                                     // 上、下两排的中线
  const TXE = [ICX[0] - ICS / 2 - 20, ICX[1] + ICS / 2 + 20]; // 名字：左边右对齐到这里，右边从这里起
  const DXE = [ICX[0] + ICS / 2, ICX[1] - ICS / 2];           // 说明：贴着小图里侧那条边（左边右对齐，右边左对齐）
  const elbow = (c, y1) => {                                  // 枢纽 → 竖线 → 小图，拐角圆一点
    const x0 = c ? HUB.x + HW : HUB.x - HW, xj = JX[c], x1 = c ? ICX[1] - ICS / 2 - 8 : ICX[0] + ICS / 2 + 8, y0 = HUB.y;
    const sx = c ? 1 : -1, sy = Math.sign(y1 - y0), r = 12;
    return { d: `M${x0} ${y0}H${xj - sx * r}Q${xj} ${y0} ${xj} ${y0 + sy * r}V${y1 - sy * r}Q${xj} ${y1} ${xj + sx * r} ${y1}H${x1}`, pts: [[x0, y0], [xj, y0], [xj, y1], [x1, y1]] };
  };
  // 封装小图（80 格）：黄色线描，.ib 是封装本体，.id 是本体上的细节，其余是引脚
  const IG = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
  const icon = (body) => `<svg class="p21-isv" viewBox="0 0 80 80" width="${ICS}" height="${ICS}" aria-hidden="true"><g ${IG}>${body}</g></svg>`;
  const IC_DIP = icon(`<path d="${rep(13.5, 7.6, 8, (x) => `M${x} 27V18M${x} 53V62`)}"/>
    <rect class="ib" x="8" y="27" width="64" height="26" rx="3"/><path class="id" d="M8 35a5 5 0 0 1 0 10"/><circle class="id" cx="16" cy="46" r="1.6"/>`);
  const IC_QFP = icon(`<path d="${rep(26, 5.6, 6, (v) => `M${v} 20V12M${v} 60V68M20 ${v}H12M60 ${v}H68`)}"/>
    <rect class="ib" x="20" y="20" width="40" height="40" rx="4"/><rect class="id" x="30" y="30" width="20" height="20" rx="2" opacity=".55"/><circle class="id" cx="26" cy="26" r="1.8"/>`);
  const qfp = (x, y, s) => `<path d="${rep(x + 6, (s - 12) / 3, 4, (v) => `M${v} ${y}v-6M${v} ${y + s}v6`)}${rep(y + 6, (s - 12) / 3, 4, (v) => `M${x} ${v}h-6M${x + s} ${v}h6`)}"/>
    <rect class="ib" x="${x}" y="${y}" width="${s}" height="${s}" rx="3"/><circle class="id" cx="${x + 6}" cy="${y + 6}" r="1.5"/>`;
  const IC_TWO = icon(qfp(9, 27, 26) + qfp(45, 27, 26));
  const IC_MOD = icon(`<rect class="ib" x="15" y="8" width="50" height="64" rx="4"/><path class="id" d="M21 22V14h7v7h7v-7h7v7h7v-7h7v8"/>
    <rect class="id" x="21" y="30" width="38" height="36" rx="3"/><path class="id p21-wv" d="M29 45v6M35 41v14M40 37v22M45 41v14M51 45v6"/>`);
  const pill = (t, cls = '') => `<span class="p21-pl${cls}">${t}</span>`;
  const meta = (a, y) => `<span class="p21-me">${a}<i>·</i><b>${y}</b></span>`;
  const REL = [
    { c: 0, r: 0, ic: IC_DIP, head: pill('51 单片机') + meta('Intel', '1980'), det: ['<p class="p21-rl">课本里教了四十多年</p>'] },
    { c: 1, r: 0, ic: IC_QFP, head: pill('STM32') + meta('意法半导体', '2007'), det: ['<p class="p21-rl">大多不带 Wi-Fi</p>', '<p class="p21-rl">工厂、电机、家电的控制板到处都是</p>',
      '<p class="p21-rb"><span>学嵌入式找工作绕不开</span><i></i></p>', '<p class="p21-rs">2015 年已卖出 10 亿颗</p>'] },
    { c: 0, r: 1, ic: IC_TWO, head: pill('国产平替', ' p21-plc'), det: [`<p class="p21-rp">${pill('GD32')}<span>兆易创新</span></p>`, `<p class="p21-rp">${pill('CH32')}<span>南京沁恒</span></p>`] },
    { c: 1, r: 1, ic: IC_MOD, head: pill('ESP32-S3'), det: ['<p class="p21-rl">加了算 AI 的指令</p>', '<p class="p21-rl">不联网，在板子上就能认出「你好小智」</p>'] },
  ];
  REL.forEach((m, o) => { m.o = o; m.y = RYS[m.r]; m.sp = elbow(m.c, m.y); });

  /* ---------- S6–S7：树和时间轴（画布坐标） ---------- */
  const RT = { x: 72, y: 488, w: 170, h: 72 };                      // 根「嵌入式」，中线 y 524
  const L1X = 300, L1W = 210, L1H = 56, L1Y = [284, 444, 604, 764];   // 四枝：传感器 / 主控 / 执行器 / 固件
  const L2X = 590, L2W = 220, L2H = 56, RW = [304, 524, 744];        // 主控的三杈，也是三条时间轴的高度
  const TJ = 271, MJ = 550, MID = RT.y + RT.h / 2;                  // 两处竖干的 x，根的中线
  const SL = [960, 1150, 1340];                                     // S6 名字挂在线上的三个位置（中心）
  const S6X = 40;                                                   // S6 整棵树往右挪一点，左右居中（S7 拉出时间轴时回到 0）
  const LX0 = L2X + L2W, LX1 = SL[2], LX2 = 1500;                   // 杈线：S6 画到最后一个名字底下（被胶囊盖住），S7 续到 1500
  const yx = (y) => (y < 2000 ? 870 : R(975 + (y - 2005) * 475 / 18));   // 年份 → x（1980 单放，后面折断）
  const BRK = 922;                                                  // 折断记号
  const OFF = 62;                                                   // 名字中心离线的距离（年份夹在中间）
  // 名字：row 第几杈，slot S6 的位置（null = 只在 S7 出现），yr 年份，sd -1 线上 / 1 线下
  const TN = [
    { t: 'STM32', row: 0, slot: 1, yr: 2007, sd: -1 },
    { t: '51 单片机', row: 0, slot: 2, yr: 1980, sd: 1 },
    { t: 'ESP8266', row: 0, slot: null, yr: 2014, sd: 1 },
    { t: 'Arduino', row: 1, slot: 0, yr: 2005, sd: -1 },
    { t: 'micro:bit', row: 1, slot: 1, yr: 2016, sd: 1 },
    { t: '树莓派 Pico', row: 1, slot: 2, yr: 2021, sd: -1 },
    { t: '树莓派', row: 2, slot: 0, yr: 2012, sd: -1 },
    { t: 'Jetson', row: 2, slot: 1, yr: 2019, sd: 1 },
    { t: '树莓派 5', row: 2, slot: 2, yr: 2023, sd: -1 },
  ];
  const ESP = { row: 0, slot: 0, yr: 2016, sd: -1 };
  const PTS = [...TN, ESP].map((m) => ({ ...m, x: yx(m.yr), y: RW[m.row] }));
  const SW = { x0: 836, x1: 1486, t0: 520, dur: 1500 };             // S7 扫光：从 x0 扫到 x1；扫到哪个年份点，哪个亮
  const swT = (x) => Math.round(SW.t0 + (x - SW.x0) / (SW.x1 - SW.x0) * SW.dur);
  // S6 光点走的路：嵌入式 → 主控 → 单片机芯片 → ESP32
  const LIN = [[RT.x + RT.w, MID], [TJ, MID], [TJ, L1Y[1]], [MJ, L1Y[1]], [MJ, RW[0]], [SL[0] - 58, RW[0]]];

  /* ---------- S8：树整体缩到左边；Moji 卡在中间（和 P22 S0 同一个位置） ---------- */
  const TB = { x: 72, y: 220, w: 1450, h: 610 };                    // S7 树 + 时间轴的外框
  const TK = R((588 - TB.x) / TB.w * 1000) / 1000, TTX = R(TB.x - TB.x * TK), TTY = R(500 - TB.h * TK / 2 - TB.y * TK);
  const MJC = { x: 620, y: 320, s: 360 };                           // Moji 卡；里框 336 = 420 单位 × 0.8
  const MU = .8, MIX = MJC.x + 12, MIY = MJC.y + 12;
  const CHIP = { x: R(MIX + 249 * MU), y: R(MIY + 259 * MU) };      // 芯片黄圈的中心

  // ESP32 每个状态的位置（胶囊中心）和大小；S0 单独写（左上角对齐，照抄 P20）
  const EP = [null, { x: 224, y: MC.y + 72, k: 1.5 }, HUB, HUB, HUB, HUB, { x: SL[0] + S6X, y: RW[0], k: 1.08 }, { x: yx(2016), y: RW[0] - OFF, k: 1.08 }];
  EP[8] = { x: R(TTX + EP[7].x * TK), y: R(TTY + EP[7].y * TK), k: R(TK * 1.08 * 1000) / 1000 };
  const ARC = { x0: EP[8].x, y0: EP[8].y, cx: 690, cy: 286, x1: CHIP.x, y1: CHIP.y };

  // Moji 线描（深色画法）：照 P22 用的那张实拍（front.jpg 裁成方形）描的轮廓，纸白线；屏幕和主板用虚线透视，芯片填黄、套一个黄圈
  const MOJI = `<svg class="p21-mjl" viewBox="0 0 420 420" aria-hidden="true"><g fill="none" stroke="#F4F2EC" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="215" cy="215" r="190" fill="#1B1B1F"/>
    <ellipse cx="252" cy="219" rx="147" ry="189" transform="rotate(5 252 219)" fill="#111113"/>
    <ellipse cx="248" cy="222" rx="118" ry="150" transform="rotate(3 248 222)" stroke-dasharray="8 8" opacity=".7"/>
    <circle cx="248" cy="232" r="88" stroke-dasharray="3 8" opacity=".45"/>
    <rect x="214" y="232" width="70" height="54" rx="6" fill="#F5C400" stroke="#0B0B0D"/><rect x="232" y="246" width="34" height="26" rx="3" stroke="#0B0B0D" opacity=".5"/>
    <circle cx="249" cy="259" r="54" stroke="#111113" stroke-width="11"/><circle cx="249" cy="259" r="54" stroke="#F5C400" stroke-width="6"/></g></svg>`;

  /* ---------- S1：开发板线描（直接画在黑底上，纸白线；中间的铁壳子会抬起来，芯片发光，天线上方发信号） ---------- */
  const wave = (r, k) => { const a0 = 218 * Math.PI / 180, a1 = 322 * Math.PI / 180;
    return `<path class="p21-wa" style="--k:${k}" d="M${R(AN.x + r * Math.cos(a0))} ${R(AN.y + r * Math.sin(a0))}A${r} ${r} 0 0 1 ${R(AN.x + r * Math.cos(a1))} ${R(AN.y + r * Math.sin(a1))}"/>`; };
  const BOARD = `<svg class="p21-bsv" viewBox="0 40 720 300" aria-hidden="true">
    <defs><radialGradient id="p21glow"><stop offset="0" stop-color="#F5C400" stop-opacity=".75"/><stop offset=".45" stop-color="#F5C400" stop-opacity=".22"/><stop offset="1" stop-color="#F5C400" stop-opacity="0"/></radialGradient></defs>
    <g class="p21-wvs" fill="none" stroke="#F5C400" stroke-width="3" stroke-linecap="round">${wave(20, 0)}${wave(38, 1)}${wave(56, 2)}</g>
    <g fill="none" stroke="#F4F2EC" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="600" y="192" width="44" height="48" rx="5" fill="#1A1A1E"/><path d="M612 206H632M612 226H632" opacity=".5"/>
    <rect x="60" y="146" width="560" height="140" rx="12" fill="#1A1A1E"/>
    <rect x="96" y="154" width="470" height="14" rx="3" opacity=".5"/><rect x="96" y="264" width="470" height="14" rx="3" opacity=".5"/>
    <path d="${rep(106, 21.5, 22, (x) => `M${x} 159.5v3M${x} 269.5v3`)}" stroke-width="4" opacity=".75"/>
    <rect x="556" y="182" width="18" height="18" rx="3"/><circle cx="565" cy="191" r="3.5"/>
    <rect x="556" y="232" width="18" height="18" rx="3"/><circle cx="565" cy="241" r="3.5"/>
    <rect x="466" y="198" width="36" height="36" rx="3" opacity=".55"/><rect x="420" y="222" width="22" height="14" rx="2" opacity=".55"/>
    <rect x="100" y="178" width="282" height="76" rx="4" fill="#26262B"/>
    <path class="p21-ant" d="M116 194V238M116 194H152V230H130V206H142"/>
    <circle class="p21-cg" cx="286" cy="216" r="70" fill="url(#p21glow)" stroke="none"/>
    <path d="${rep(270, 10, 4, (x) => `M${x} 192v-6M${x} 240v6`)}${rep(200, 10, 4, (y) => `M262 ${y}h-6M310 ${y}h6`)}" opacity=".85"/>
    <rect x="262" y="192" width="48" height="48" rx="4" fill="#F5C400" stroke="#0B0B0D"/><rect x="273" y="203" width="26" height="26" rx="2" stroke="#0B0B0D" opacity=".5"/>
    <rect x="330" y="196" width="14" height="9" rx="2" opacity=".55"/><rect x="330" y="227" width="14" height="9" rx="2" opacity=".55"/><rect x="224" y="220" width="12" height="16" rx="2" opacity=".55"/>
    <rect class="p21-fp" x="204" y="184" width="166" height="64" rx="5" stroke-dasharray="6 6"/>
    <g class="p21-shd"><rect x="204" y="184" width="166" height="64" rx="5" fill="#B9B7B0" stroke="#F4F2EC"/><path d="M222 202H290M222 216H344M222 229H318" stroke="#77756F" stroke-width="5"/></g>
    <path class="p21-lift" pathLength="1" d="M222 158V134M287 158V128M352 158V134" stroke-width="2.5"/></g></svg>`;
  const roll = (d, i) => `<span class="p21-dg" style="--v:${10 + +d};--i:${i}"><span class="p21-dst">${'01234567890123456789'.split('').map((c) => `<b>${c}</b>`).join('')}</span></span>`;

  /* ---------- HTML ---------- */
  let html = Kit4.barFinal();
  // S0：P20 的三张卡和七个名字
  COLS.forEach(([zh, en, art], c) => { html += `<div class="p21-cd" data-c="${c}"><div class="p21-im">${art}</div><b class="p21-zh">${zh}</b><span class="p21-en">${en}</span></div>`; });
  N0.forEach(([t, c, r]) => { html += `<div class="p21-n0" style="translate:${RX[c] + PX}px ${RY + ROW[r]}px">${pill(t)}</div>`; });
  html += `<p class="p21-cap" data-out="1">Moji 用的就是 ESP32 家族的一员<span class="p21-k"><i class="p21-hl"></i>为什么选它？</span></p>`;

  // S1：主卡 + 开发板线描（不带卡）
  html += `<div class="p21-mc">
  <b class="p21-mi p21-yr" style="--d:0">2016</b>
  <p class="p21-mi p21-mk1" style="--d:0">上海乐鑫 Espressif</p>
  <p class="p21-mi p21-sig" style="--d:1"><span>自带 Wi-Fi + 蓝牙</span><i></i></p>
  <p class="p21-mi p21-use" style="--d:3">常见于智能插座、智能灯、AI 小盒子</p>
  <i class="p21-mi p21-hr" style="--d:4"></i>
  <div class="p21-mi p21-st" style="--d:5"><b><em aria-label="10">${'10'.split('').map(roll).join('')}<i class="p21-ul"></i></em>亿颗</b><span>乐鑫联网芯片<br>2014 到 2023 年</span></div>
</div>
<div class="p21-bd">${BOARD}
  <p class="p21-bt">网上几十块钱买到的是开发板</p>
  <p class="p21-bt p21-b2">真正的<em>芯片</em>藏在这个铁壳子里</p>
</div>`;

  // S2–S5：枢纽的呼吸光、四根连线（底线 + 亮起时的黄线 + 流过去的光点）、四门亲戚
  html += `<i class="p21-halo" style="left:${HUB.x}px;top:${HUB.y}px"></i>`;
  let sp = '';
  REL.forEach((m) => {
    const at = `${2 + m.o}-${2 + m.o}:p21-act`, e = m.sp.pts[3];
    sp += `<path class="p21-sp" pathLength="1" style="--o:${m.o}" d="${m.sp.d}"/>` +
      `<path class="p21-sph" pathLength="1" data-at="${at}" d="${m.sp.d}"/>` +
      `<circle class="p21-spe" style="--o:${m.o}" data-at="${at}" cx="${e[0]}" cy="${e[1]}" r="4.5"/>` +
      `<circle class="p21-spd" data-o="${m.o}" data-at="${at}" cx="0" cy="0" r="7"/>`;
  });
  html += `<svg class="p21-spk" viewBox="0 0 1600 900" aria-hidden="true">${sp}</svg>`;
  REL.forEach((m) => {
    const side = m.c ? `left:${TXE[1]}px` : `right:${1600 - TXE[0]}px`, dside = m.c ? `left:${DXE[1]}px` : `right:${1600 - DXE[0]}px`;
    html += `<div class="p21-rn p21-${m.c ? 'r' : 'l'}" data-o="${m.o}" data-at="${2 + m.o}-${2 + m.o}:p21-act" style="--o:${m.o}">
  <i class="p21-ri" style="left:${ICX[m.c] - ICS / 2}px;top:${m.y - ICS / 2}px"><i class="p21-rg"></i>${m.ic}</i>
  <div class="p21-rh" style="${side};top:${m.y - 26}px">${m.head}</div>
  <div class="p21-rd" style="${dside};top:${m.y + ICS / 2 + 16}px">${m.det.map((t, d) => t.replace(/^<p class="/, `<p style="--d:${d}" class="`)).join('')}</div>
</div>`;
  });

  // S6–S8：树（整组包一层，S8 一起缩到左边）
  const edge = (d, k, cls = 'p21-te') => `<path class="${cls}" pathLength="1" style="--d:${k}" d="${d}"/>`;
  let tl = edge(`M${RT.x + RT.w} ${MID}H${TJ}`, 0);
  L1Y.forEach((y, k) => { tl += edge(`M${TJ} ${MID}V${y}H${L1X}`, 1 + k * .5); });
  RW.forEach((y, k) => { tl += edge(`M${L1X + L1W} ${L1Y[1]}H${MJ}V${y}H${L2X}`, 4 + k * .5); });
  RW.forEach((y, k) => { tl += edge(`M${LX0} ${y}H${LX1}`, 7 + k * .4); });
  let ex = '';
  RW.forEach((y, k) => { ex += `<path class="p21-tx" pathLength="1" style="--d:${k}" d="M${LX1} ${y}H${LX2}"/>`; });
  let brk = '';
  RW.forEach((y) => { brk += `<rect x="${BRK - 11}" y="${y - 7}" width="22" height="14" fill="#0B0B0D" stroke="none"/><path d="M${BRK - 12} ${y + 9}L${BRK - 4} ${y - 9}M${BRK + 4} ${y + 9}L${BRK + 12} ${y - 9}"/>`; });
  let dots = '';
  L1Y.forEach((y, k) => { dots += `<circle class="p21-ed" style="--d:${1.6 + k * .5}" cx="${L1X}" cy="${y}" r="4.5"/>`; });
  RW.forEach((y, k) => { dots += `<circle class="p21-ed" style="--d:${4.6 + k * .5}" cx="${L2X}" cy="${y}" r="4.5"/>`; });
  const linD = 'M' + LIN.map((p) => p.join(' ')).join('L');
  html += `<div class="p21-tree">
  <svg class="p21-tsv" viewBox="0 0 1600 900" aria-hidden="true"><g class="p21-tg0">${tl}${ex}<g class="p21-brk">${brk}</g>${dots}</g>
    <path class="p21-lin" pathLength="1" d="${linD}"/><circle class="p21-ldot" cx="0" cy="0" r="8"/></svg>
  <b class="p21-nd p21-rt" style="left:${RT.x}px;top:${RT.y}px;width:${RT.w}px;height:${RT.h}px;--d:0"><span>嵌入式</span></b>`;
  Kit4.GROUPS.forEach((g, k) => {
    html += `<span class="p21-nd p21-l1${k === 1 ? ' p21-lit' : ''}" style="left:${L1X}px;top:${L1Y[k] - L1H / 2}px;width:${L1W}px;height:${L1H}px;--d:${2 + k * .5}"><span><i>${Kit4.icon(g.k, 30)}</i>${g.name}</span></span>`;
  });
  COLS.forEach(([zh], k) => {
    html += `<span class="p21-nd p21-l2" style="left:${L2X}px;top:${RW[k] - L2H / 2}px;width:${L2W}px;height:${L2H}px;--d:${5 + k * .5}"><span>${zh}</span></span>`;
  });
  PTS.forEach((p) => {
    html += `<div class="p21-yd" style="left:${p.x}px;top:${p.y}px;--t:${swT(p.x)}ms"><i></i><b style="translate:-50% calc(-50% + ${p.sd * 24}px)">${p.yr}</b></div>`;
  });
  TN.forEach((m, i) => {
    html += `<div class="p21-tn${m.slot == null ? ' p21-x5' : ''}" data-n="${i}" style="--d:${m.row * 3 + (m.slot == null ? 0 : m.slot)};--t:${swT(PTS[i].x)}ms">${pill(m.t)}</div>`;
  });
  html += `<i class="p21-sweep"></i></div>`;

  // ESP32：主角，所有状态都在
  html += `<div class="p21-esp">${pill('ESP32', ' p21-ep')}</div>`;

  // S8：Moji 线描卡、弧线和光点、一句话 + 章
  html += `<div class="p21-mj"><div class="p21-mji">${MOJI}</div></div>
<svg class="p21-arc" viewBox="0 0 1600 900" aria-hidden="true"><path class="p21-arcp" pathLength="1" d="M${ARC.x0} ${ARC.y0}Q${ARC.cx} ${ARC.cy} ${ARC.x1} ${ARC.y1}"/></svg>
<i class="p21-dot"></i><i class="p21-pulse" style="left:${CHIP.x}px;top:${CHIP.y}px"></i>
<p class="p21-c6">认识完它的身体</p>
<div class="p21-stp"><b>开机</b></div>`;

  /* ---------- CSS ---------- */
  let pos = '';
  // ESP32 每个状态
  EP.forEach((p, s) => { if (p) pos += `${S(s)} .p21-esp{translate:${R(p.x)}px ${R(p.y)}px;scale:${p.k}}`; });
  // 树上的名字：S6 挂在线上，S7 起挪到年份上（线上 / 线下）
  TN.forEach((m, i) => {
    const p = PTS[i], s6 = m.slot == null ? [p.x, p.y + m.sd * OFF] : [SL[m.slot], RW[m.row]];
    pos += `#p21 .p21-tn[data-n="${i}"]{translate:${s6[0]}px ${s6[1]}px}#p21.s7 .p21-tn[data-n="${i}"]{translate:${p.x}px ${R(p.y + m.sd * OFF)}px}`;
  });
  // 亲戚连线上流过去的光点：枢纽 → 竖线 → 小图，2.6 秒一轮
  let flow = '';
  REL.forEach((m) => {
    const P = m.sp.pts, seg = [0, 1, 2].map((k) => Math.hypot(P[k + 1][0] - P[k][0], P[k + 1][1] - P[k][1])), tot = seg[0] + seg[1] + seg[2];
    const t0 = 6, t1 = 62; let acc = 0; const kf = [`0% { opacity: 0; transform: translate(${P[0][0]}px, ${P[0][1]}px); }`];
    P.forEach((q, k) => { if (k) acc += seg[k - 1]; kf.push(`${R(t0 + (t1 - t0) * acc / tot)}% { opacity: 1; transform: translate(${q[0]}px, ${q[1]}px); }`); });
    kf.push(`${t1 + 10}% { opacity: 0; transform: translate(${P[3][0]}px, ${P[3][1]}px); }`, `100% { opacity: 0; transform: translate(${P[3][0]}px, ${P[3][1]}px); }`);
    flow += `@keyframes p21flow${m.o} { ${kf.join(' ')} }\n`;
  });
  const css = `
/* —— S0：和 P20 最后一屏一样 —— */
#p21 .p21-art .p21-y { fill: var(--yel); }
#p21 .p21-art .p21-w { fill: var(--blk); }
#p21 .p21-art .p21-k { fill: var(--fg); }
#p21 .p21-art { overflow: visible; }
#p21 .p21-art * { vector-effect: non-scaling-stroke; }
#p21 .p21-cd, #p21 .p21-n0, #p21 .p21-esp { position: absolute; left: 0; top: 0; transform-origin: 0 0; transition: translate 640ms var(--ez-out), scale 640ms var(--ez-out), rotate 640ms var(--ez-out), opacity 320ms var(--ez); }
#p21 .p21-cd { z-index: 3; width: ${CW}px; height: ${CH}px; box-sizing: border-box; border: 1.5px solid var(--line-2); border-radius: 22px; color: var(--fg); opacity: .25; }
${[0, 1, 2].map((c) => `#p21 .p21-cd[data-c="${c}"]{translate:${RX[c]}px ${RY}px}#p21.s1 .p21-cd[data-c="${c}"]{translate:${RX[c]}px ${RY + 24}px;opacity:0}`).join('')}
#p21 .p21-im { position: absolute; left: 14px; top: 14px; width: 388px; height: 132px; border-radius: 14px; background: var(--panel-2); display: flex; align-items: center; justify-content: center; }
#p21 .p21-im .p21-art { height: 104px; width: auto; }
#p21 .p21-zh { position: absolute; left: 26px; top: 162px; font-size: 32px; line-height: 1.25; font-weight: 600; -webkit-text-stroke: .015em currentColor; white-space: nowrap; }
#p21 .p21-en { position: absolute; left: 26px; top: 205px; font: 500 20px/1.3 var(--k-latin); color: var(--mute); white-space: nowrap; }
#p21 .p21-n0 { z-index: 4; display: flex; opacity: .25; }
#p21.s1 .p21-n0 { opacity: 0; }
/* 名字胶囊：细框、黑底（压在树的线上时把线挡住）、纸白字 */
#p21 .p21-pl { position: relative; display: inline-block; padding: 4px 14px; border: 1.5px solid var(--line-2); border-radius: 999px; background: var(--blk); color: var(--fg); font: 600 24px/1.3 var(--k-latin); white-space: nowrap; transition: scale 380ms var(--ez-out), background-color 300ms var(--ez), color 300ms var(--ez), border-color 300ms var(--ez); }
#p21 .p21-cap { position: absolute; left: 0; right: 0; top: 766px; margin: 0; display: flex; justify-content: center; align-items: center; gap: 18px; font-size: 32px; line-height: 1.4; white-space: nowrap; }
#p21 .p21-cap .p21-k { position: relative; z-index: 0; font-weight: 600; -webkit-text-stroke: .015em currentColor; color: var(--blk); }
#p21 .p21-cap .p21-hl { position: absolute; z-index: -1; left: -.14em; right: -.14em; top: .2em; bottom: -.02em; background: var(--yel); }

/* —— 主角 ESP32：黄底墨黑字 —— */
#p21 .p21-esp { z-index: 8; display: flex; translate: ${RX[0] + PX}px ${RY + ROW[0]}px; }
#p21 .p21-ep { translate: -50% -50%; background: var(--yel); border-color: var(--yel); color: var(--blk); transition: translate 640ms var(--ez-out), scale 380ms var(--ez-out), color 300ms; }
${S(0)} .p21-ep { translate: 0 0; scale: 1.08; }
${S(2)} .p21-esp { transition-delay: 120ms; }
${S(6)} .p21-esp { transition-delay: 760ms; }
${S(7)} .p21-esp { transition-delay: 380ms; }
/* S8 缩得太小，字藏掉，只留一颗黄色小胶囊 */
${S(8)} .p21-ep { color: transparent; }

/* —— S1 答案：深色面板（1px 细线框，顶上一点黄色内发光），不用纸白卡 —— */
#p21 .p21-mc { position: absolute; left: ${MC.x}px; top: ${MC.y}px; width: ${MC.w}px; height: ${MC.h}px; box-sizing: border-box; background: var(--panel); border: 1px solid var(--line-2); border-radius: 22px;
  box-shadow: inset 0 1px 0 rgba(244, 242, 236, .08), inset 0 70px 90px -60px rgba(245, 196, 0, .16); color: var(--fg); z-index: 5;
  opacity: 0; translate: 0 48px; rotate: -2.5deg; transition: opacity 300ms var(--ez), translate 680ms var(--ez-out), rotate 680ms var(--ez-out); }
${S(1)} .p21-mc { opacity: 1; translate: 0 0; rotate: 0deg; transition-delay: 120ms; }
#p21 .p21-mi { position: absolute; left: 44px; margin: 0; white-space: nowrap; opacity: 0; translate: 0 14px; transition: opacity 280ms var(--ez), translate 520ms var(--ez-out); }
${S(1)} .p21-mi { opacity: 1; translate: 0 0; transition-delay: calc(560ms + var(--d) * 110ms); }
#p21 .p21-yr { left: auto; right: 40px; top: 38px; font: 400 56px/1 var(--k-disp); letter-spacing: .02em; }
#p21 .p21-mk1 { top: 134px; font-size: 28px; line-height: 40px; color: var(--fg-2); }
/* 答案那句：黑底上的记号笔 = 字下面一道黄色粗下划线，从左往右刷出来 */
#p21 .p21-sig { top: 196px; font-size: 38px; line-height: 54px; font-weight: 600; -webkit-text-stroke: .015em currentColor; }
#p21 .p21-sig i, #p21 .p21-ul, #p21 .p21-rb i { position: absolute; left: -.04em; right: -.04em; bottom: -.14em; height: .16em; border-radius: 2px; background: var(--yel); transform-origin: 0 50%; scale: 0 1; transition: scale 520ms var(--ez-out); }
${S(1)} .p21-sig i { scale: 1 1; transition-delay: 880ms; }
${S(1)} .p21-ul { scale: 1 1; transition-delay: 2300ms; }
#p21 .p21-use { top: 300px; font-size: 28px; line-height: 40px; }
#p21 .p21-hr { top: 374px; width: 512px; height: 0; border-top: 2px dashed var(--line-2); }
#p21 .p21-st { top: 398px; display: flex; align-items: center; gap: 22px; }
#p21 .p21-st > b { display: flex; align-items: baseline; gap: 4px; font-size: 30px; font-weight: 600; -webkit-text-stroke: .015em currentColor; }
#p21 .p21-st em { position: relative; display: flex; font: 400 76px/1 var(--k-disp); font-style: normal; letter-spacing: .01em; -webkit-text-stroke: 0; }
#p21 .p21-ul { bottom: -.1em; height: .1em; }
#p21 .p21-st > span { font-size: 24px; line-height: 34px; color: var(--fg-2); }
#p21 .p21-st .todo { font-size: 20px; }
/* 「10」两位数字滚动到位 */
#p21 .p21-dg { display: inline-block; height: 1em; overflow: hidden; }
#p21 .p21-dst { display: flex; flex-direction: column; translate: 0 0; transition: translate 1300ms cubic-bezier(.16, .84, .22, 1); }
#p21 .p21-dst b { display: block; height: 1em; line-height: 1em; font-weight: inherit; text-align: center; }
${S(1)} .p21-dst { translate: 0 calc(var(--v) * -1em); transition-delay: calc(1100ms + var(--i) * 120ms); }

/* —— S1 开发板线描：不带卡，直接在黑底上 —— */
#p21 .p21-bd { position: absolute; left: ${BD.x}px; top: ${BD.y}px; width: 720px; height: 420px; z-index: 5; color: var(--fg);
  opacity: 0; translate: 72px 0; rotate: 3deg; transition: opacity 300ms var(--ez), translate 720ms var(--ez-out), rotate 720ms var(--ez-out); }
${S(1)} .p21-bd { opacity: 1; translate: 0 0; rotate: 0deg; transition-delay: 300ms; }
#p21 .p21-bsv { position: absolute; left: 0; top: 0; width: 720px; height: 300px; overflow: visible; }
#p21 .p21-shd { transform-box: fill-box; transform-origin: 50% 50%; transition: translate 760ms var(--ez-out), rotate 760ms var(--ez-out); }
${S(1)} .p21-shd { translate: 0 -128px; rotate: -6deg; transition-delay: 1180ms; }
#p21 .p21-fp { opacity: 0; transition: opacity 300ms; }
${S(1)} .p21-fp { opacity: .55; transition-delay: 1500ms; }
#p21 .p21-lift { stroke-dasharray: 1 1; stroke-dashoffset: 1; opacity: .6; transition: stroke-dashoffset 420ms var(--ez-out); }
${S(1)} .p21-lift { stroke-dashoffset: 0; transition-delay: 1520ms; }
/* 露出来的芯片发光（呼吸）；天线上方三道信号一圈圈往外 */
#p21 .p21-cg { opacity: 0; transform-box: fill-box; transform-origin: 50% 50%; transition: opacity 500ms var(--ez); }
${S(1)} .p21-cg { opacity: 1; transition-delay: 1700ms; }
#p21.cur${S(1).slice(4)} .p21-cg { animation: p21breath 2.8s ease-in-out 2.2s infinite; }
@keyframes p21breath { 0%, 100% { scale: 1; opacity: 1; } 50% { scale: 1.18; opacity: .6; } }
#p21 .p21-ant { stroke: var(--yel); stroke-width: 2.4; opacity: .9; }
#p21 .p21-wa { opacity: 0; }
#p21.cur${S(1).slice(4)}:not(.back) .p21-wa, #p21.cur${S(1).slice(4)}.back .p21-wa { animation: p21wave 2.4s ease-out infinite; animation-delay: calc(1900ms + var(--k) * 240ms); }
@keyframes p21wave { 0% { opacity: 0; } 18% { opacity: 1; } 60%, 100% { opacity: 0; } }
#p21 .p21-bt { position: absolute; left: 60px; margin: 0; font-size: 28px; line-height: 40px; white-space: nowrap; color: var(--fg); opacity: 0; translate: 0 12px; transition: opacity 280ms var(--ez), translate 520ms var(--ez-out); top: 300px; }
#p21 .p21-b2 { top: 348px; font-weight: 600; -webkit-text-stroke: .015em currentColor; }
#p21 .p21-bt em { font-style: normal; color: var(--yel); }
${S(1)} .p21-bt { opacity: 1; translate: 0 0; transition-delay: 760ms; }
${S(1)} .p21-b2 { transition-delay: 1720ms; }

/* —— S2–S5 亲戚：枢纽、连线、四门亲戚 —— */
#p21 .p21-halo { position: absolute; width: 0; height: 0; z-index: 2; pointer-events: none; }
#p21 .p21-halo::before, #p21 .p21-halo::after { content: ''; position: absolute; border-radius: 50%; opacity: 0; transition: opacity 500ms var(--ez); }
#p21 .p21-halo::before { left: -150px; top: -110px; width: 300px; height: 220px; background: radial-gradient(closest-side, rgba(245, 196, 0, .30), rgba(245, 196, 0, .08) 62%, rgba(245, 196, 0, 0)); }
#p21 .p21-halo::after { left: -104px; top: -58px; width: 208px; height: 116px; border: 1.5px solid rgba(245, 196, 0, .45); }
${SS(2, 5, '.p21-halo::before')}, ${SS(2, 5, '.p21-halo::after')} { opacity: 1; transition-delay: 520ms; }
${SS(2, 5, '.p21-halo::before').split(', ').map((q) => q.replace('#p21[', '#p21.cur[')).join(', ')} { animation: p21breath 3.2s ease-in-out 1.2s infinite; }
${SS(2, 5, '.p21-halo::after').split(', ').map((q) => q.replace('#p21[', '#p21.cur[')).join(', ')} { animation: p21ring 3.2s ease-out 1.2s infinite; }
@keyframes p21ring { 0% { scale: 1; opacity: .9; } 70%, 100% { scale: 1.45; opacity: 0; } }
#p21 .p21-spk { position: absolute; left: 0; top: 0; width: 1600px; height: 900px; z-index: 3; pointer-events: none; overflow: visible; }
#p21 .p21-sp, #p21 .p21-sph { fill: none; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1 1; stroke-dashoffset: 1; }
#p21 .p21-sp { stroke: var(--line-2); transition: stroke-dashoffset 420ms var(--ez-out), opacity 200ms; }
${SS(2, 5, '.p21-sp')} { stroke-dashoffset: 0; transition-delay: calc(260ms + var(--o) * 130ms); }
#p21 .p21-sph { stroke: var(--yel); stroke-width: 3; opacity: 0; transition: stroke-dashoffset 520ms var(--ez-out), opacity 160ms; }
#p21 .p21-sph.p21-act { stroke-dashoffset: 0; opacity: 1; transition-delay: 320ms; }
${S(2)} .p21-sph.p21-act { transition-delay: 900ms; }
#p21 .p21-spe { fill: var(--line-2); opacity: 0; transition: opacity 200ms, fill 200ms; }
${SS(2, 5, '.p21-spe')} { opacity: 1; transition-delay: calc(560ms + var(--o) * 130ms); }
#p21 .p21-spe.p21-act { fill: var(--yel); }
#p21 .p21-spd { fill: var(--yel); opacity: 0; filter: drop-shadow(0 0 6px rgba(245, 196, 0, .9)); animation: none 2.6s linear 1.1s infinite; }
${REL.map((m) => `#p21.cur .p21-spd.p21-act[data-o="${m.o}"] { animation-name: p21flow${m.o}; }`).join('\n')}
${flow}
#p21 .p21-rn { position: absolute; left: 0; top: 0; width: 1600px; height: 900px; z-index: 4; pointer-events: none; transform-origin: ${HUB.x}px ${HUB.y}px; }
#p21 .p21-ri { position: absolute; width: ${ICS}px; height: ${ICS}px; display: block; color: var(--yel); font-style: normal; opacity: 0; scale: .6; transition: opacity 260ms var(--ez), scale 420ms cubic-bezier(.3, 1.4, .5, 1); }
#p21 .p21-isv { position: relative; display: block; overflow: visible; }
#p21 .p21-isv .ib { stroke-width: 2.6; }
#p21 .p21-rg { position: absolute; left: -40px; top: -40px; right: -40px; bottom: -40px; border-radius: 50%; background: radial-gradient(closest-side, rgba(245, 196, 0, .34), rgba(245, 196, 0, 0)); opacity: 0; transition: opacity 400ms var(--ez); }
#p21 .p21-rh { position: absolute; height: 52px; display: flex; align-items: center; gap: 16px; white-space: nowrap; opacity: 0; translate: 0 10px; transition: opacity 300ms var(--ez), translate 480ms var(--ez-out); }
#p21 .p21-l .p21-rh { flex-direction: row; justify-content: flex-end; }
#p21 .p21-rd { position: absolute; display: flex; flex-direction: column; gap: 4px; }
#p21 .p21-l .p21-rd { align-items: flex-end; text-align: right; }
#p21 .p21-r .p21-rd { align-items: flex-start; }
/* 进来：四门依次出现（小图弹出、名字浮上来），先都是调暗的一行 */
${SS(2, 5, '.p21-ri')} { opacity: .5; scale: 1; transition-delay: calc(480ms + var(--o) * 130ms); }
${SS(2, 5, '.p21-rh')} { opacity: .5; translate: 0 0; transition-delay: calc(560ms + var(--o) * 130ms); }
/* 讲到的那一门：亮起来，小图填黄发光，下面展开说明 */
#p21 .p21-rn.p21-act .p21-ri { opacity: 1; scale: 1.12; }
#p21 .p21-rn.p21-act .p21-rg { opacity: 1; transition-delay: 420ms; }
#p21 .p21-rn.p21-act .p21-rh { opacity: 1; }
#p21 .p21-rn.p21-act .p21-rh > .p21-pl { background: var(--fg); border-color: var(--fg); color: var(--blk); }
${S(2)} .p21-rn.p21-act .p21-ri, ${S(2)} .p21-rn.p21-act .p21-rh { transition-delay: 860ms; }
#p21 .p21-rd > * { margin: 0; white-space: nowrap; opacity: 0; translate: 0 -8px; transition: opacity 220ms var(--ez), translate 420ms var(--ez-out); }
#p21 .p21-rn.p21-act .p21-rd > * { opacity: 1; translate: 0 0; transition-delay: calc(460ms + var(--d) * 110ms); }
${S(2)} .p21-rn.p21-act .p21-rd > * { transition-delay: calc(1080ms + var(--d) * 110ms); }
#p21 .p21-me { display: inline-flex; align-items: baseline; gap: 10px; font-size: 28px; color: var(--fg-2); white-space: nowrap; }
#p21 .p21-me i { font-style: normal; color: var(--mute); }
#p21 .p21-me b { font: 400 32px/1 var(--k-disp); letter-spacing: .03em; color: var(--fg); }
#p21 .p21-rh > .p21-pl { font-size: 26px; }
#p21 .p21-rl { font-size: 28px; line-height: 42px; }
#p21 .p21-rb { position: relative; margin-top: 4px !important; font-size: 30px; line-height: 46px; font-weight: 600; -webkit-text-stroke: .012em currentColor; }
#p21 .p21-rb i { bottom: -.02em; }
#p21 .p21-rn.p21-act .p21-rb i { scale: 1 1; transition-delay: 900ms; }
#p21 .p21-rs { margin-top: 6px !important; font-size: 22px; line-height: 32px; color: var(--fg-2); }
#p21 .p21-rp { display: flex; align-items: center; gap: 16px; height: 52px; font-size: 28px; }
/* 声波：ESP32-S3 亮起时跳动（在板子上就认出「你好小智」） */
#p21 .p21-wv { transform-box: fill-box; transform-origin: 50% 50%; }
#p21.cur .p21-rn.p21-act .p21-wv { animation: p21vox 900ms ease-in-out 1s infinite alternate; }
@keyframes p21vox { from { scale: 1 .45; } to { scale: 1 1; } }
/* 进关系树：亲戚收成小点、连线收掉 */
#p21.s6 .p21-rn { opacity: 0; scale: .2; transition: opacity 200ms linear 160ms, scale 360ms var(--ez-io); }
#p21.s6 .p21-sp, #p21.s6 .p21-spe { opacity: 0; transition-delay: 0s; }

/* —— S6 关系树 / S7 时间轴 —— */
#p21 .p21-tree { position: absolute; left: 0; top: 0; width: 1600px; height: 900px; z-index: 2; transform-origin: 0 0; pointer-events: none; transition: translate 760ms var(--ez-out), scale 760ms var(--ez-out), opacity 420ms var(--ez); }
${S(6)} .p21-tree { translate: ${S6X}px 0; }
${S(8)} .p21-tree { translate: ${TTX}px ${TTY}px; scale: ${TK}; opacity: .42; }
#p21 .p21-tsv { position: absolute; left: 0; top: 0; width: 1600px; height: 900px; overflow: visible; }
#p21 .p21-tg0 { fill: none; stroke: var(--rule); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
#p21 .p21-te, #p21 .p21-tx { stroke-dasharray: 1 1; stroke-dashoffset: 1; transition: stroke-dashoffset 460ms var(--ez-out); }
#p21.s6 .p21-te { stroke-dashoffset: 0; transition-delay: calc(360ms + var(--d) * 110ms); }
#p21.s7 .p21-tx { stroke-dashoffset: 0; transition-delay: calc(120ms + var(--d) * 90ms); }
#p21 .p21-ed { fill: var(--rule); stroke: none; opacity: 0; transition: opacity 160ms; }
#p21.s6 .p21-ed { opacity: 1; transition-delay: calc(360ms + var(--d) * 110ms); }
#p21 .p21-brk { stroke-width: 2.5; opacity: 0; transition: opacity 240ms; }
#p21.s7 .p21-brk { opacity: 1; transition-delay: 420ms; }
/* 嵌入式 → 主控 → 单片机芯片 → ESP32 这条路：光点走过，线留黄（S7 起淡掉） */
#p21 .p21-lin { fill: none; stroke: var(--yel); stroke-width: 3.5; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1 1; stroke-dashoffset: 1; opacity: 0; transition: opacity 300ms; }
${S(6)} .p21-lin { stroke-dashoffset: 0; opacity: 1; }
#p21 .p21-ldot { fill: var(--yel); opacity: 0; filter: drop-shadow(0 0 8px rgba(245, 196, 0, .95)); }
#p21 .p21-nd { position: absolute; box-sizing: border-box; display: flex; align-items: center; justify-content: center; white-space: nowrap; background: var(--blk); opacity: 0; scale: .86; transition: opacity 260ms var(--ez), scale 420ms cubic-bezier(.3, 1.4, .5, 1); }
#p21 .p21-nd > span { display: flex; align-items: center; gap: 10px; transition: opacity 300ms var(--ez); }
#p21 .p21-nd i { display: flex; font-style: normal; color: var(--yel); }
#p21.s6 .p21-nd { opacity: 1; scale: 1; transition-delay: calc(420ms + var(--d) * 110ms); }
#p21 .p21-rt { border-radius: 16px; border: 2px solid var(--fg); background: var(--panel); color: var(--fg); font-size: 32px; font-weight: 600; letter-spacing: .06em; -webkit-text-stroke: .015em currentColor; }
#p21 .p21-l1 { border: 1.5px solid var(--line-2); border-radius: 28px; color: var(--fg); font-size: 28px; font-weight: 600; }
#p21 .p21-l1.p21-lit { background: var(--panel); border: 2px solid var(--yel); color: var(--fg); box-shadow: inset 0 0 24px rgba(245, 196, 0, .1), 0 0 0 6px rgba(245, 196, 0, .07), 0 0 30px rgba(245, 196, 0, .22); }
#p21 .p21-l2 { border: 1.5px solid var(--fg); border-radius: 12px; color: var(--fg); font-size: 28px; font-weight: 600; }
#p21 .p21-tn { position: absolute; left: 0; top: 0; display: flex; opacity: 0; transition: translate 680ms var(--ez-out), opacity 260ms var(--ez); }
#p21 .p21-tn .p21-pl { translate: -50% -50%; scale: .6; font-size: 26px; }
#p21.s6 .p21-tn:not(.p21-x5) { opacity: 1; transition-delay: 0s, calc(1460ms + var(--d) * 70ms); }
#p21.s6 .p21-tn:not(.p21-x5) .p21-pl { scale: 1; transition-delay: calc(1460ms + var(--d) * 70ms); }
#p21.s7 .p21-tn:not(.p21-x5) { transition-delay: calc(260ms + var(--d) * 50ms), 0s; }
#p21.s7 .p21-x5 { opacity: 1; transition-delay: 0s, var(--t); }
#p21.s7 .p21-x5 .p21-pl { scale: 1; transition-delay: var(--t); }
#p21 .p21-yd { position: absolute; width: 0; height: 0; }
#p21 .p21-yd i { position: absolute; left: -9px; top: -9px; width: 18px; height: 18px; box-sizing: border-box; border-radius: 50%; border: 3px solid var(--blk); background: var(--yel); scale: 0; transition: scale 360ms cubic-bezier(.3, 1.4, .5, 1); }
#p21 .p21-yd b { position: absolute; left: 0; top: 0; font: 400 22px/1 var(--k-disp); letter-spacing: .03em; color: var(--fg-2); white-space: nowrap; opacity: 0; transition: opacity 260ms var(--ez); }
#p21.s7 .p21-yd i { scale: 1; transition-delay: var(--t); }
#p21.s7 .p21-yd b { opacity: 1; transition-delay: calc(var(--t) + 60ms); }
/* 扫光：一道竖着的黄光从左往右扫过时间轴（只在往前翻进 S7 时扫一次） */
#p21 .p21-sweep { position: absolute; left: ${SW.x0}px; top: ${RW[0] - 90}px; width: 3px; height: ${RW[2] - RW[0] + 180}px; margin-left: -1.5px; border-radius: 2px; background: linear-gradient(rgba(245, 196, 0, 0), rgba(245, 196, 0, .95) 30%, rgba(245, 196, 0, .95) 70%, rgba(245, 196, 0, 0)); box-shadow: 0 0 18px 4px rgba(245, 196, 0, .35); opacity: 0; }
/* S8：缩小以后字只有八九像素，藏掉，只留线框 */
${S(8)} .p21-nd > span, ${S(8)} .p21-yd b { opacity: 0; transition-delay: 0s; }
${S(8)} .p21-tn .p21-pl, ${S(8)} .p21-ep { color: transparent; }
${S(8)} .p21-lin { opacity: 0; }

/* —— S8 回到 Moji：深色画框里的纸白线描（和 P22 S0 同一张；插图不算主卡，不加黄投影）—— */
#p21 .p21-mj { position: absolute; left: ${MJC.x}px; top: ${MJC.y}px; width: ${MJC.s}px; height: ${MJC.s}px; box-sizing: border-box; padding: 10px; background: var(--panel); border: 2px solid rgba(244, 242, 236, .42); border-radius: 24px; z-index: 6;
  opacity: 0; translate: 0 56px; rotate: -2.5deg; transition: opacity 300ms var(--ez), translate 720ms var(--ez-out), rotate 720ms var(--ez-out); }
${S(8)} .p21-mj { opacity: 1; translate: 0 0; rotate: 0deg; transition-delay: 260ms; }
#p21 .p21-mji { position: relative; width: 336px; height: 336px; border-radius: 14px; overflow: hidden; background: #0E0E10; }
#p21 .p21-mjl { position: absolute; inset: 0; width: 336px; height: 336px; }
#p21 .p21-mjl * { vector-effect: non-scaling-stroke; }
#p21 .p21-arc { position: absolute; left: 0; top: 0; width: 1600px; height: 900px; z-index: 7; pointer-events: none; overflow: visible; }
#p21 .p21-arcp { fill: none; stroke: var(--yel); stroke-width: 2.5; stroke-linecap: round; stroke-dasharray: 1 1; stroke-dashoffset: 1; opacity: 0; }
#p21 .p21-dot { position: absolute; left: -11px; top: -11px; width: 22px; height: 22px; box-sizing: border-box; border-radius: 50%; background: var(--yel); box-shadow: 0 0 14px 4px rgba(245, 196, 0, .55); z-index: 9; opacity: 0; pointer-events: none; }
#p21 .p21-pulse { position: absolute; width: 0; height: 0; z-index: 7; pointer-events: none; }
#p21 .p21-pulse::after { content: ''; position: absolute; left: -56px; top: -56px; width: 112px; height: 112px; box-sizing: border-box; border-radius: 50%; border: 4px solid var(--yel); opacity: 0; }
#p21 .p21-c6 { position: absolute; left: 1036px; top: 418px; margin: 0; font-size: 40px; line-height: 56px; font-weight: 600; -webkit-text-stroke: .015em currentColor; white-space: nowrap; opacity: 0; translate: 0 18px; transition: opacity 300ms var(--ez), translate 560ms var(--ez-out); }
${S(8)} .p21-c6 { opacity: 1; translate: 0 0; transition-delay: 1500ms; }
/* 盖章：黄块墨黑字，外面一圈黄色细线当章框 */
#p21 .p21-stp { position: absolute; left: 1042px; top: 508px; padding: 6px 26px 10px; background: var(--yel); color: var(--blk); border-radius: 12px; outline: 2px solid var(--yel); outline-offset: 5px; rotate: -16deg; scale: 1.6; opacity: 0;
  transition: opacity 160ms linear, scale 300ms cubic-bezier(.3, 1.4, .5, 1), rotate 300ms var(--ez-out); }
#p21 .p21-stp b { display: block; font-size: 52px; line-height: 64px; font-weight: 600; letter-spacing: .12em; -webkit-text-stroke: .02em currentColor; white-space: nowrap; }
${S(8)} .p21-stp { opacity: 1; scale: 1; rotate: -5deg; transition-delay: 1900ms; }
${pos}
`;

  Deck.page({
    id: 'p21', mod: 3, short: '芯片家谱', title: '主流芯片与全景关系树', states: 9, chain: true, theme: 'ink',
    steps: ['家族', '答案', '51 单片机', 'STM32', '国产平替', 'ESP32-S3', '关系树', '时间轴', '开机'],
    html, css,
    mount(root, api) {
      const $ = (s) => root.querySelector(s);
      const EZ = 'cubic-bezier(.16,1,.3,1)';
      // 沿折线走：给出若干点，按长度分配时间，返回关键帧
      const along = (P, a, b, extra = {}) => {
        const seg = P.slice(1).map((q, k) => Math.hypot(q[0] - P[k][0], q[1] - P[k][1])), tot = seg.reduce((s, v) => s + v, 0);
        let acc = 0; return P.map((q, k) => { if (k) acc += seg[k - 1]; return { offset: a + (b - a) * acc / tot, opacity: 1, transform: `translate(${q[0]}px,${q[1]}px)`, ...extra }; });
      };
      // S6：树长好以后，光点沿 嵌入式 → 主控 → 单片机芯片 → ESP32 走一遍，后面的线跟着变黄
      function lineage() {
        const T = 1500, D = 2050;
        const kf = along(LIN, 0, 1); kf[0].opacity = 0; kf[1].opacity = 1;
        kf.push({ offset: 1, opacity: 0, transform: kf[kf.length - 1].transform });
        kf[kf.length - 2].offset = .94;
        $('.p21-ldot').animate(kf, { duration: T, delay: D, easing: 'linear', fill: 'backwards' });
        $('.p21-lin').animate([{ strokeDashoffset: 1, opacity: 1 }, { strokeDashoffset: 0, opacity: 1 }], { duration: T * .94, delay: D, easing: 'linear', fill: 'backwards' });
      }
      // S7：扫光从左往右扫一遍（年份点按扫到的时刻亮，见 CSS 里的 --t）
      function sweep() {
        $('.p21-sweep').animate([{ opacity: 0, transform: 'translateX(0)' }, { opacity: 1, transform: 'translateX(0)', offset: .08 },
          { opacity: 1, transform: `translateX(${(SW.x1 - SW.x0) * .92}px)`, offset: .92 }, { opacity: 0, transform: `translateX(${SW.x1 - SW.x0}px)` }],
        { duration: SW.dur, delay: SW.t0, easing: 'linear', fill: 'backwards' });
      }
      // S8：光点从树上的 ESP32 沿弧线飞到 Moji 的芯片，落下时黄圈外扩一圈
      function land() {
        const T = 2600, a = .36, b = .66, A = ARC;
        const kf = [{ offset: 0, opacity: 0, transform: `translate(${A.x0}px,${A.y0}px) scale(.4)` }, { offset: a - .04, opacity: 0, transform: `translate(${A.x0}px,${A.y0}px) scale(.4)`, easing: EZ },
          { offset: a, opacity: 1, transform: `translate(${A.x0}px,${A.y0}px) scale(1)` }];
        for (let k = 1; k <= 12; k++) {
          const t0 = k / 12, t = t0 < .5 ? 2 * t0 * t0 : 1 - Math.pow(-2 * t0 + 2, 2) / 2;
          const x = (1 - t) * (1 - t) * A.x0 + 2 * (1 - t) * t * A.cx + t * t * A.x1, y = (1 - t) * (1 - t) * A.y0 + 2 * (1 - t) * t * A.cy + t * t * A.y1;
          kf.push({ offset: a + (b - a) * k / 12, opacity: 1, transform: `translate(${R(x)}px,${R(y)}px) scale(1)` });
        }
        kf.push({ offset: b + .06, opacity: 0, transform: `translate(${A.x1}px,${A.y1}px) scale(.3)` }, { offset: 1, opacity: 0, transform: `translate(${A.x1}px,${A.y1}px) scale(.3)` });
        $('.p21-dot').animate(kf, { duration: T });
        $('.p21-arcp').animate([{ strokeDashoffset: 1, opacity: 1 }, { strokeDashoffset: 1, opacity: 1, offset: a, easing: 'ease-in-out' }, { strokeDashoffset: 0, opacity: 1, offset: b },
          { strokeDashoffset: 0, opacity: 1, offset: b + .1 }, { strokeDashoffset: 0, opacity: 0 }], { duration: T });
        $('.p21-pulse').animate([{ opacity: 0, transform: 'scale(.5)' }, { opacity: 0, transform: 'scale(.5)', offset: b - .02, easing: 'ease-out' },
          { opacity: 1, transform: 'scale(1)', offset: b + .04 }, { opacity: 0, transform: 'scale(1.7)' }], { duration: T, pseudoElement: '::after' });
      }
      return {
        on(s, o) {
          if (o.instant || o.dir <= 0 || api.reduced) return;
          if (s === 6) lineage();
          if (s === 7) sweep();
          if (s === 8) land();
        },
      };
    },
  });
})();
