/* P20 主控三大类：芯片、开发板与小电脑。黑底主题（ink，v12）。
   线索栏一直在（y 150–198），内容都在 y≥224。三类都只讲两句：特征一句、适合干什么一句，再加代表型号的名字胶囊。
   S0 接 P19 S7：全家福收尾（Kit4.flow final + Kit4.barFinal）。
   S1 全家福淡掉，三块细框分类卡一排出来，八个名字从四周飞进各自的卡（间隔 90ms）。
   S2–S4 讲到哪一类，那张卡留在左边；右边一块深灰面板从它旁边滑出来（左：两句话；右：会动的线描图）；另两张缩成小卡收到右边，降到 25%。
     S2 芯片（讲清单片机是什么）：左边「一块芯片，就是一台小电脑」（「一台小电脑」下面刷黄线）+「通电就跑写进去的固件，只干一件事，便宜又省电」+ 三个设备胶囊；
        右边一块大芯片（黄色引脚），里面四格依次弹出：计算 CPU / 内存 RAM / 存储 Flash / 接口 I/O；之后一圈黄色描边在四格之间轮流亮。
     S3 开发板：「新手从这开始」盖章；下面三张实拍（Arduino UNO、树莓派 Pico、ESP32 开发板）错开浮上来，停下后轻轻上下浮。
     S4 小电脑：两张实拍（树莓派 4、Jetson Nano）；右边小电脑一根线连到显示器，屏幕里一边放视频（进度条一直走），一边是一张小神经网络（光点一层层流过去）。
     实拍是用户发来的视频截图裁的（assets/v11/img/boards/），白底，放在白色圆角底上；没有照片的（micro:bit 等）只留卡里的名字胶囊。
   S5 收拢：三张卡回到一排、降到 25%，只剩 ESP32 亮着（黄底墨黑字，放大 1.08）；下面一句，「为什么选它？」垫一块黄。
      = P21 的 S0（P21 照抄这套坐标和样子：卡 420×456，x 100/590/1080，y 264；名字在卡里 +28，行 262/318/374；说明行 y 766）。 */
(() => {
  /* ---------- 版面常量（画布 1600×900） ---------- */
  const CW = 420, CH = 456;                         // 分类卡
  const RX = [100, 590, 1080], RY = 264, RY1 = 288; // 一排三张：S5 在 264（= P21 S0，下面还有一行字）；S1 没有字，往下挪 24 居中
  const SX = 100, SY = 288;                         // 左边那张：S2–S4
  const TS = .3, TX = 1400, TY = [297, 448, 599];   // 右边的小卡（25%）
  const DX = 544, DY = 288, DW = 832;               // 深灰面板：x 544–1376
  const PX = 28, ROW = [262, 318, 374];             // 名字在卡里的位置（卡外框坐标）
  const R = (n) => Math.round(n * 10) / 10;
  const place = (s, c) => {
    if (s === 0) return { x: R(800 - CW * .2), y: R(520 - CH * .2), k: .4, o: 0, r: [-6, 0, 6][c] };
    if (s === 1) return { x: RX[c], y: RY1, k: 1, o: 1, r: 0 };
    if (s >= 5) return { x: RX[c], y: RY, k: 1, o: 1, r: 0 };
    if (c === s - 2) return { x: SX, y: SY, k: 1, o: 1, r: 0 };
    return { x: TX, y: TY[c], k: TS, o: .25, r: 0 };
  };
  // 名字：和 Kit4.NAMES 同序（S1 从它们的位置飞过来）
  const NM = [
    { t: 'ESP32', c: 0, r: 0 },
    { t: 'Arduino', c: 1, r: 0 },
    { t: '树莓派', c: 2, r: 0 },
    { t: 'STM32', c: 0, r: 1 },
    { t: '51 单片机', c: 0, r: 2 },
    { t: 'micro:bit', c: 1, r: 1 },
    { t: '树莓派 Pico', c: 1, r: 2 },
    { t: 'Jetson', c: 2, r: 1 },
  ];

  /* ---------- 卡上的线描（纸白线 2px；主控芯片填黄） ---------- */
  const L = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  const L24 = L.replace('stroke-width="2"', 'stroke-width="2.4"');
  const rep = (a, step, n, fn) => Array.from({ length: n }, (_, k) => fn(R(a + k * step))).join('');
  const ART_CHIP = `<svg class="art" viewBox="0 0 160 130" aria-hidden="true"><g ${L}>
    <path d="${rep(50, 12, 6, (x) => `M${x} 23V12M${x} 107V118`)}${rep(35, 12, 6, (y) => `M38 ${y}H27M122 ${y}H133`)}"/>
    <rect class="y" x="38" y="23" width="84" height="84" rx="9"/>
    <rect x="57" y="42" width="46" height="46" rx="4" opacity=".45"/>
    <circle class="k" cx="51" cy="36" r="4"/></g></svg>`;
  const ART_DEV = `<svg class="art" viewBox="0 0 400 200" aria-hidden="true"><g ${L}>
    <rect class="w" x="34" y="34" width="340" height="132" rx="12"/>
    <rect class="w" x="8" y="78" width="42" height="44" rx="5"/><path d="M18 93H40M18 107H40" opacity=".5"/>
    <rect x="70" y="42" width="290" height="18" rx="4"/><rect x="70" y="140" width="290" height="18" rx="4"/>
    <path d="${rep(80, 18, 16, (x) => `M${x} 49.5v3M${x} 147.5v3`)}" stroke-width="4"/>
    <rect x="66" y="76" width="20" height="20" rx="3"/><circle cx="76" cy="86" r="4"/>
    <rect x="66" y="104" width="20" height="20" rx="3"/><circle cx="76" cy="114" r="4"/>
    <rect x="256" y="92" width="24" height="14" rx="7" opacity=".7"/>
    <rect x="306" y="90" width="12" height="8" rx="2"/>
    <rect x="122" y="88" width="20" height="26" rx="2" opacity=".6"/>
    <path d="${rep(188, 10, 4, (x) => `M${x} 78v-7M${x} 124v7`)}${rep(86, 10, 4, (y) => `M180 ${y}h-7M226 ${y}h7`)}"/>
    <rect class="y" x="180" y="78" width="46" height="46" rx="4"/></g></svg>`;
  const ART_SBC = `<svg class="art" viewBox="0 0 340 230" aria-hidden="true"><g ${L}>
    <rect class="w" x="10" y="22" width="292" height="196" rx="16"/>
    <circle cx="31" cy="43" r="7"/><circle cx="231" cy="43" r="7"/><circle cx="31" cy="197" r="7"/><circle cx="231" cy="197" r="7"/>
    <rect x="50" y="30" width="164" height="24" rx="3"/>
    <path d="${rep(57, 8, 19, (x) => `M${x} 37.5v.5M${x} 46v.5`)}" stroke-width="4"/>
    <rect class="w" x="256" y="58" width="74" height="42" rx="4"/><path d="M268 79H318" opacity=".5"/>
    <rect class="w" x="256" y="108" width="74" height="42" rx="4"/><path d="M268 129H318" opacity=".5"/>
    <rect class="w" x="250" y="160" width="80" height="48" rx="4"/><path d="M272 176h36v16h-36z" opacity=".5"/>
    <rect class="w" x="40" y="206" width="30" height="18" rx="7"/><rect class="w" x="88" y="208" width="30" height="16" rx="3"/><rect class="w" x="132" y="208" width="30" height="16" rx="3"/>
    <rect x="18" y="80" width="10" height="56" rx="2" opacity=".6"/>
    <rect x="152" y="104" width="46" height="46" rx="4"/>
    <rect class="y" x="66" y="94" width="66" height="66" rx="6"/><rect x="82" y="110" width="34" height="34" rx="3" opacity=".5"/></g></svg>`;

  /* ---------- 面板里会动的线描图（纸白线、黄色点睛；都是自己画的示意图） ---------- */
  // S2：一根手指（指甲）和一颗芯片，按实际大小比
  // S2：一块芯片里的四样东西（单片机 = 一块芯片上的整台小电脑）
  const MCU = [['计算', 'CPU'], ['内存', 'RAM'], ['存储', 'Flash'], ['接口', 'I/O']];
  const PINS = [0, 1, 2, 3, 4, 5, 6].map((i) => 54 + i * 32);
  const SVG_MCU = `<svg class="vsv msv" viewBox="0 0 300 356" aria-hidden="true">
    <g class="mpin">${PINS.map((v) => `<path d="M${v} 42v-14M${v} 282v14M14 ${v - 12}h-14M286 ${v - 12}h14"/>`).join('')}</g>
    <rect class="mbd" pathLength="1" x="14" y="42" width="272" height="240" rx="20"/>
    ${MCU.map(([zh, en], k) => { const x = 32 + (k % 2) * 124, y = 60 + Math.floor(k / 2) * 106; return `<g class="mc" style="--k:${k}"><rect x="${x}" y="${y}" width="112" height="96" rx="12"/><text class="mz" x="${x + 56}" y="${y + 42}">${zh}</text><text class="me" x="${x + 56}" y="${y + 72}">${en}</text></g>`; }).join('')}
    <text class="mcap" x="150" y="340">都在这一块芯片里</text></svg>`;
  const SVG_FINGER = `<svg class="vsv fsv" viewBox="0 0 300 400" aria-hidden="true">
    <defs>
      <linearGradient id="p20fs" x1="0" y1="0" x2="0" y2="400" gradientUnits="userSpaceOnUse"><stop offset=".6" style="stop-color:currentColor"/><stop offset=".97" style="stop-color:currentColor;stop-opacity:0"/></linearGradient>
      <linearGradient id="p20ff" x1="0" y1="0" x2="0" y2="400" gradientUnits="userSpaceOnUse"><stop offset=".55" stop-color="#1C1B1F"/><stop offset=".97" stop-color="#1C1B1F" stop-opacity="0"/></linearGradient>
    </defs>
    <path d="M130 400V130C130 76 168 40 210 40S290 76 290 130V400Z" fill="url(#p20ff)"/>
    <path class="dw" pathLength="1" d="M130 400V130C130 76 168 40 210 40S290 76 290 130V400" fill="none" stroke="url(#p20fs)" stroke-width="2.5" stroke-linecap="round"/>
    <g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path class="dw" pathLength="1" d="M156 112C164 82 256 82 264 112L266 200C252 228 168 228 154 200Z"/>
      <path d="M166 196C186 210 234 210 254 196" opacity=".4"/></g>
    <g class="fchip">
      <path class="pin" d="${rep(38, 12.7, 4, (x) => `M${x} 128v-8M${x} 186v8`)}${rep(138, 12.7, 4, (y) => `M28 ${y}h-8M86 ${y}h8`)}" fill="none" stroke-width="2.5" stroke-linecap="round"/>
      <rect class="cb" x="28" y="128" width="58" height="58" rx="6"/><circle class="cd0" cx="39" cy="139" r="3.5"/></g></svg>`;
  // 开发板实拍（用户发来的视频截图裁的，浅色底）：放在白色圆角底上，大小统一
  const PH = (f, name, x, y, d) => `<div class="it bp" style="left:${x}px;top:${y}px;--d:${d}"><span class="ph-i"><img src="assets/v11/img/boards/${f}.png" alt="${name}"></span><b class="ph-t">${name}</b></div>`;
  // S4：小电脑 → 线 → 显示器；屏幕里一边放视频，一边是小神经网络
  const CABLE4 = 'M206 262V238C206 220 232 222 232 200V178';
  const NN = [[[162, 64], [162, 90], [162, 116]], [[194, 64], [194, 90], [194, 116]], [[226, 77], [226, 103]]];
  let nnE = '', nnP = '', k9 = 0;
  for (let a = 0; a < 2; a++) NN[a].forEach((p) => NN[a + 1].forEach((q) => {
    const d = `M${p[0]} ${p[1]}L${q[0]} ${q[1]}`;
    nnE += `<path d="${d}"/>`;
    if ((k9++ % 2) === 0) nnP += `<path class="nnp" pathLength="1" style="--a:${a}" d="${d}"/>`;
  }));
  const SVG_SBC2 = `<svg class="vsv ssv" viewBox="0 0 260 376" aria-hidden="true"><g ${L24}>
    <rect x="10" y="20" width="240" height="158" rx="10"/>
    <rect x="22" y="32" width="216" height="134" rx="4" opacity=".35"/>
    <rect x="32" y="44" width="106" height="78" rx="4" opacity=".7"/>
    <path class="play" d="M74 66L98 83L74 100Z"/>
    <path d="M36 140H134" stroke-width="3" opacity=".3"/><path class="prog" d="M36 140H134" stroke-width="3"/>
    <g class="nn" stroke-width="1.5" opacity=".38">${nnE}</g>
    <g class="nnps" stroke-width="2.6">${nnP}</g>
    ${NN.flat().map(([x, y]) => `<circle class="nd" cx="${x}" cy="${y}" r="5"/>`).join('')}
    <path d="M112 178L106 204H154L148 178"/><path d="M86 210H174"/>
    <path d="${CABLE4}"/>
    <path class="pulse" pathLength="1" d="${CABLE4}"/>
    <rect class="bd" x="18" y="262" width="210" height="98" rx="10"/>
    <circle cx="32" cy="276" r="4"/><circle cx="214" cy="276" r="4"/><circle cx="32" cy="346" r="4"/><circle cx="214" cy="346" r="4"/>
    <rect x="52" y="270" width="124" height="12" rx="2"/>
    <rect class="bd" x="206" y="292" width="38" height="22" rx="3"/><rect class="bd" x="206" y="322" width="38" height="22" rx="3"/>
    <rect class="chip" x="60" y="298" width="48" height="48" rx="5"/>
    <rect x="126" y="306" width="34" height="34" rx="3" opacity=".6"/></g></svg>`;

  const COLS = [
    { zh: '单片机芯片', en: 'Microcontroller', art: ART_CHIP },
    { zh: '开发板', en: 'Development Board', art: ART_DEV },
    { zh: '小电脑', en: 'Single-Board Computer', art: ART_SBC },
  ];

  /* ---------- HTML ---------- */
  let html = Kit4.barFinal() + Kit4.flow({ cls: 'final' });
  [0, 1, 2].forEach((c) => { html += `<i class="slot" data-c="${c}"></i>`; });
  // 深灰面板（左：两句话；右：线描图）
  html += `<div class="dr" data-c="0">
  <p class="it fit" style="top:78px;--d:0">一块芯片，就是<span class="mk">一台小电脑<i class="ul"></i></span></p>
  <p class="it ft" style="top:170px;--d:2">通电就跑写进去的固件<br>只干一件事，便宜又省电</p>
  <div class="it ex" style="top:316px;--d:3"><span>空调</span><span>洗衣机</span><span>智能插座</span><em>里都是它</em></div>
  <div class="it vis mv" style="width:260px;--d:1">${SVG_MCU}</div>
</div>
<div class="dr" data-c="1">
  <p class="it ft" style="top:52px;--d:0">配好 USB 口、按键和一排排引脚，<br>插上电脑就能写程序</p>
  <div class="stp" style="left:548px;top:64px"><b>新手从这开始</b></div>
  ${PH('arduino_uno', 'Arduino UNO', 44, 186, 1)}${PH('pico', '树莓派 Pico', 302, 186, 2)}${PH('esp32', 'ESP32 开发板', 560, 186, 3)}
</div>
<div class="dr" data-c="2">
  <p class="it ft" style="top:44px;--d:0">装完整的系统，贵、费电</p>
  <p class="it fit" style="top:106px;--d:1">干单片机干不动的重活：<br><span class="mk">高清视频、大一点的 AI 模型<i class="ul"></i></span></p>
  ${PH('rpi4', '树莓派 4', 56, 240, 3)}${PH('jetson_nano', 'Jetson Nano', 272, 240, 4)}
  <div class="it vis" style="width:260px;--d:2">${SVG_SBC2}</div>
</div>`;
  // 三张分类卡
  COLS.forEach((c, k) => { html += `<div class="cd" data-c="${k}" style="--k:${k}"><div class="im">${c.art}</div><b class="zh">${c.zh}</b><span class="en">${c.en}</span></div>`; });
  NM.forEach((m, i) => { html += `<div class="nm" data-n="${i}"><span class="pl" data-t="${m.t}">${m.t}</span></div>`; });
  html += `
<p class="cap" data-in="5">Moji 用的就是 ESP32 家族的一员<span class="k"><i class="hl"></i><span class="kt">为什么选它？</span></span></p>`;

  /* ---------- CSS：每个状态里卡和名字的位置 ---------- */
  let pos = '';
  for (let s = 0; s <= 5; s++) {
    const sel = `#p20[data-s="${s}"]`;
    for (let c = 0; c < 3; c++) {
      const p = place(s, c);
      pos += `${sel} .cd[data-c="${c}"]{translate:${p.x}px ${p.y}px;scale:${p.k};rotate:${p.r}deg;opacity:${s === 5 ? .25 : p.o}}`;
    }
    NM.forEach((m, i) => {
      const p = place(s === 0 ? 1 : s, m.c);
      let o = s === 0 ? 0 : p.o;
      if (s === 5 && i !== 0) o = .25;
      pos += `${sel} .nm[data-n="${i}"]{translate:${R(p.x + p.k * PX)}px ${R(p.y + p.k * ROW[m.r])}px;scale:${p.k};opacity:${o}}`;
    });
  }
  const shown = (s) => `#p20[data-s="${s}"] .dr[data-c="${s - 2}"]`;
  const css = `
#p20.s1 .kf > :not(.kf-name) { opacity: 0; }
#p20.s1 .kf > .kf-name { opacity: 0; transition: none; }
#p20 .art .y { fill: var(--yel); }
#p20 .art .w { fill: var(--blk); }
#p20 .art .k { fill: var(--fg); }
#p20 .art { overflow: visible; }
#p20 .art * { vector-effect: non-scaling-stroke; }
/* 分类卡：细框、不填色（底色和页面一样黑，只为挡住背后滑出来的面板），不加投影 */
#p20 .cd, #p20 .nm { position: absolute; left: 0; top: 0; transform-origin: 0 0; transition: translate 640ms var(--ez-out), scale 640ms var(--ez-out), rotate 640ms var(--ez-out), opacity 320ms var(--ez); }
#p20 .cd { z-index: 3; width: ${CW}px; height: ${CH}px; box-sizing: border-box; border: 1.5px solid var(--line-2); border-radius: 22px; background: var(--blk); color: var(--fg); }
#p20[data-s="1"] .cd { transition-delay: calc(var(--k) * 90ms); }
#p20 .im { position: absolute; left: 14px; top: 14px; width: 388px; height: 132px; border-radius: 14px; background: var(--panel-2); display: flex; align-items: center; justify-content: center; }
#p20 .im .art { height: 104px; width: auto; }
#p20 .zh { position: absolute; left: 26px; top: 162px; font-size: 32px; line-height: 1.25; font-weight: 600; -webkit-text-stroke: .015em currentColor; white-space: nowrap; }
#p20 .en { position: absolute; left: 26px; top: 205px; font: 500 20px/1.3 var(--k-latin); color: var(--mute); white-space: nowrap; }
#p20 .slot { position: absolute; left: ${TX}px; width: ${R(CW * TS)}px; height: ${R(CH * TS)}px; border: 1.5px dashed var(--line-2); border-radius: 8px; opacity: 0; transition: opacity 240ms; }
${[0, 1, 2].map((c) => `#p20 .slot[data-c="${c}"]{top:${TY[c]}px}#p20[data-s="${c + 2}"] .slot[data-c="${c}"]{opacity:1;transition-delay:420ms}`).join('')}
/* 名字胶囊：细框、黑底、纸白字；亮起 = 上面盖一层黄底墨黑字的复制品，只动 opacity */
#p20 .nm { z-index: 4; display: flex; }
#p20[data-s="1"]:not(.back) .nm { transition: none; }
#p20 .pl { position: relative; display: inline-block; padding: 4px 14px; border: 1.5px solid var(--line-2); border-radius: 999px; background: var(--blk); color: var(--fg); font: 600 24px/1.3 var(--k-latin); white-space: nowrap; transition: scale 380ms var(--ez-out); }
#p20 .pl::before { content: attr(data-t); position: absolute; inset: -1.5px; padding: 4px 14px; border: 1.5px solid var(--yel); border-radius: 999px; background: var(--yel); color: var(--blk); opacity: 0; transition: opacity 300ms var(--ez); }
#p20[data-s="5"] .cd, #p20[data-s="5"] .nm { transition-delay: 0s, 0s, 0s, 420ms; }
#p20[data-s="5"] .nm[data-n="0"] .pl { scale: 1.08; transition-delay: 420ms; }
#p20[data-s="5"] .nm[data-n="0"] .pl::before { opacity: 1; transition-delay: 420ms; }

/* 深灰面板：从卡旁边滑出来 */
#p20 .dr { position: absolute; left: 0; top: 0; z-index: 2; width: ${DW}px; height: ${CH}px; box-sizing: border-box; border: 1px solid var(--line-2); border-radius: 22px; background: var(--panel); box-shadow: inset 0 0 44px rgba(244, 242, 236, .04); translate: ${DX - 140}px ${DY}px; opacity: 0; pointer-events: none; transition: translate 620ms var(--ez-out), opacity 260ms linear; }
${shown(2)}, ${shown(3)}, ${shown(4)} { translate: ${DX}px ${DY}px; opacity: 1; transition-delay: 200ms; }
#p20 .dr .it { position: absolute; margin: 0; white-space: nowrap; opacity: 0; translate: 0 14px; transition: opacity 280ms var(--ez), translate 520ms var(--ez-out); }
${shown(2)} .it, ${shown(3)} .it, ${shown(4)} .it { opacity: 1; translate: 0 0; transition-delay: calc(480ms + var(--d) * 110ms); }
#p20 .dr .ft { left: 56px; font-size: 30px; line-height: 1.5; color: var(--fg-2); }
#p20 .dr .fit { left: 56px; font-size: 34px; line-height: 1.45; font-weight: 600; color: var(--fg); -webkit-text-stroke: .014em currentColor; }
/* 黑底上的记号笔：字下面一道黄色粗下划线，从左往右刷 */
#p20 .dr .mk { position: relative; display: inline-block; }
#p20 .dr .ul { position: absolute; left: -.04em; right: -.04em; bottom: -.1em; height: .16em; border-radius: 2px; background: var(--yel); transform-origin: 0 50%; scale: 0 1; transition: scale 480ms var(--ez-out); }
${shown(2)} .ul, ${shown(4)} .ul { scale: 1 1; transition-delay: 1100ms; }
#p20 .dr .vis { right: 44px; top: 40px; height: 376px; }
#p20 .dr .vis.mv { right: 44px; top: 72px; height: 308px; }
/* S2 设备胶囊 */
#p20 .dr .ex { left: 56px; display: flex; align-items: center; gap: 12px; }
#p20 .dr .ex span { padding: 6px 16px; border: 1px solid var(--line-2); border-radius: 999px; font-size: 22px; line-height: 1.3; color: var(--fg); }
#p20 .dr .ex em { margin-left: 4px; font-style: normal; font-size: 22px; color: var(--fg-2); }
/* S2 芯片：外框画出来，引脚亮起，四格依次弹出；之后黄色描边在四格之间轮流亮 */
#p20 .msv .mpin path { stroke: var(--yel); stroke-width: 3; stroke-linecap: round; }
#p20 .msv .mpin { opacity: 0; transition: opacity 300ms linear; }
${shown(2)} .msv .mpin { opacity: 1; transition-delay: 1100ms; }
#p20 .msv .mbd { fill: rgba(245, 196, 0, .06); stroke: var(--yel); stroke-width: 3; stroke-dasharray: 1 1; stroke-dashoffset: 1; filter: drop-shadow(0 0 12px rgba(245, 196, 0, .3)); transition: stroke-dashoffset 800ms var(--ez-out); }
${shown(2)} .msv .mbd { stroke-dashoffset: 0; transition-delay: 560ms; }
#p20 .msv .mc { transform-box: fill-box; transform-origin: center; opacity: 0; scale: .6; transition: opacity 240ms linear, scale 420ms cubic-bezier(.3, 1.4, .5, 1); }
${shown(2)} .msv .mc { opacity: 1; scale: 1; transition-delay: calc(1100ms + var(--k) * 150ms); }
#p20 .msv .mc rect { fill: #1F1E23; stroke: var(--line-2); stroke-width: 1.5; }
#p20 .msv .mz { fill: var(--fg); font-size: 27px; font-weight: 600; text-anchor: middle; }
#p20 .msv .me { fill: var(--yel); font: 500 23px var(--k-mono); text-anchor: middle; letter-spacing: .02em; }
#p20 .msv .mcap { fill: var(--fg-2); font-size: 24px; text-anchor: middle; opacity: 0; transition: opacity 300ms linear; }
${shown(2)} .msv .mcap { opacity: 1; transition-delay: 1900ms; }
#p20.cur[data-s="2"] .msv .mc rect { animation: p20mc 4.8s ease-in-out calc(2400ms + var(--k) * 1200ms) infinite; }
@keyframes p20mc { 0%, 30%, 100% { stroke: var(--line-2); } 10%, 20% { stroke: var(--yel); } }
#p20 .vsv { display: block; width: 100%; height: 100%; overflow: visible; color: var(--fg); }
/* S2 手指和芯片 */
#p20 .fsv .dw { stroke-dasharray: 1 1; stroke-dashoffset: 1; transition: stroke-dashoffset 900ms var(--ez-out); }
${shown(2)} .fsv .dw { stroke-dashoffset: 0; transition-delay: 560ms; }
#p20 .fchip { transform-box: fill-box; transform-origin: center; scale: .3; opacity: 0; transition: scale 420ms cubic-bezier(.3, 1.4, .5, 1), opacity 200ms; }
${shown(2)} .fchip { scale: 1; opacity: 1; transition-delay: 1180ms; }
#p20 .fchip .pin { stroke: var(--yel); }
#p20 .fchip .cb { fill: var(--yel); filter: drop-shadow(0 0 10px rgba(245, 196, 0, .55)); }
#p20 .fchip .cd0 { fill: var(--blk); }
#p20.cur[data-s="2"] .fchip .cb { animation: p20glow 2.8s ease-in-out 1.8s infinite; }
@keyframes p20glow { 0%, 100% { opacity: 1; } 50% { opacity: .72; } }
/* S3、S4 实拍：白色圆角底（照片本身是白底），大小统一；进场错开浮上来，停在这一屏时轻轻上下浮 */
#p20 .dr .bp { margin: 0; display: flex; flex-direction: column; align-items: center; gap: 12px; rotate: -3deg; scale: .94; transition: opacity 300ms var(--ez), translate 560ms var(--ez-out), rotate 560ms var(--ez-out), scale 560ms var(--ez-out); }
${shown(3)} .bp, ${shown(4)} .bp { rotate: 0deg; scale: 1; transition-delay: calc(480ms + var(--d) * 110ms); }
#p20 .dr[data-c="1"] .bp { width: 228px; } #p20 .dr[data-c="1"] .ph-i { height: 164px; }
#p20 .dr[data-c="2"] .bp { width: 196px; } #p20 .dr[data-c="2"] .ph-i { height: 140px; }
#p20 .ph-i { display: flex; align-items: center; justify-content: center; width: 100%; box-sizing: border-box; padding: 10px 12px; border-radius: 14px; background: #fff; }
#p20 .ph-i img { display: block; max-width: 100%; max-height: 100%; object-fit: contain; }
#p20 .ph-t { font: 600 24px/1.3 var(--k-latin); color: var(--fg); white-space: nowrap; }
#p20.cur[data-s="3"] .dr[data-c="1"] .ph-i, #p20.cur[data-s="4"] .dr[data-c="2"] .ph-i { animation: p20float 4.6s ease-in-out infinite; animation-delay: calc(1.6s + var(--d) * .7s); }
@keyframes p20float { 0%, 100% { translate: 0 0; } 50% { translate: 0 -6px; } }
#p20 .ssv .bd { fill: var(--blk); }
#p20 .ssv .chip { fill: var(--yel); stroke: var(--yel); }
#p20 .vsv .pulse { stroke: var(--yel); stroke-width: 4.5; stroke-dasharray: .16 1.2; stroke-dashoffset: .16; opacity: 0; filter: drop-shadow(0 0 5px rgba(245, 196, 0, .8)); }
@keyframes p20pulse { 0% { stroke-dashoffset: .16; opacity: 1; } 80%, 100% { stroke-dashoffset: -1; opacity: 1; } }
/* 盖章：黄块墨黑字，外面套一圈黄色细线当章框 */
#p20 .stp { position: absolute; padding: 8px 20px 10px; border-radius: 10px; background: var(--yel); color: var(--blk); outline: 2px solid var(--yel); outline-offset: 5px; rotate: -16deg; scale: 1.7; opacity: 0; transition: opacity 160ms linear, scale 280ms cubic-bezier(.3, 1.4, .5, 1), rotate 280ms var(--ez-out); }
#p20 .stp b { display: block; font-size: 32px; line-height: 1.2; font-weight: 600; letter-spacing: .04em; -webkit-text-stroke: .015em currentColor; white-space: nowrap; }
#p20[data-s="3"] .stp { rotate: -4deg; scale: 1; opacity: 1; transition-delay: 1150ms; }
/* S4 小电脑 → 显示器：视频进度条一直走，神经网络里光点一层层流过去 */
#p20 .ssv .play { fill: var(--yel); stroke: var(--yel); }
#p20 .ssv .prog { stroke: var(--yel); transform-box: fill-box; transform-origin: 0 50%; scale: .35 1; }
#p20 .ssv .nd { fill: var(--blk); }
#p20 .ssv .nnp { stroke: var(--yel); stroke-dasharray: .3 1.4; stroke-dashoffset: .3; opacity: 0; }
#p20.cur[data-s="4"] .ssv .pulse { animation: p20pulse 1.5s linear 1.2s infinite; }
#p20.cur[data-s="4"] .ssv .prog { animation: p20prog 4s linear 1s infinite; }
#p20.cur[data-s="4"] .ssv .nnp { animation: p20nn 1.6s linear infinite; animation-delay: calc(1.2s + var(--a) * .8s); }
@keyframes p20prog { from { scale: 0 1; } to { scale: 1 1; } }
@keyframes p20nn { 0% { stroke-dashoffset: .3; opacity: 1; } 50%, 100% { stroke-dashoffset: -1; opacity: 1; } }

/* 说明行（卡下面）：「为什么选它？」垫一块黄，从左往右刷出来 */
#p20 .cap { position: absolute; left: 0; right: 0; top: 766px; margin: 0; display: flex; justify-content: center; align-items: center; gap: 18px; font-size: 32px; line-height: 1.4; white-space: nowrap; }
#p20 .cap.on { transition-delay: 640ms; }
#p20 .cap .k { position: relative; z-index: 0; font-weight: 600; -webkit-text-stroke: .015em currentColor; }
#p20 .cap .kt { color: var(--fg); transition: color 200ms; }
#p20 .cap .hl { position: absolute; z-index: -1; left: -.14em; right: -.14em; top: .2em; bottom: -.02em; background: var(--yel); transform-origin: 0 50%; scale: 0 1; transition: scale 480ms var(--ez-out); }
#p20[data-s="5"] .cap .hl { scale: 1 1; transition-delay: 1000ms; }
#p20[data-s="5"] .cap .kt { color: var(--blk); transition-delay: 1160ms; }
#p20.back .dr, #p20.back .dr .it, #p20.back .dr .bp, #p20.back .ul, #p20.back .stp, #p20.back .fchip, #p20.back .fsv .dw, #p20.back .msv .mpin, #p20.back .msv .mbd, #p20.back .msv .mc, #p20.back .msv .mcap, #p20.back .cap .hl, #p20.back .cap .kt { transition-delay: 0s !important; }
${pos}
`;

  Deck.page({
    id: 'p20', mod: 3, short: '主控三类', title: '主控三大类：芯片、开发板与小电脑', states: 6, chain: true, theme: 'ink',
    steps: ['主控', '分类', '芯片', '开发板', '小电脑', '收拢'],
    html, css,
    mount(root, api) {
      const $$ = (s) => [...root.querySelectorAll(s)];
      const EZ = 'cubic-bezier(.16,1,.3,1)';
      const kit = $$('.kf-name'), mine = $$('.nm');

      // S1：八个名字从全家福里散落的位置飞进各自的卡（按卡的顺序，间隔 90ms，浅弧线）
      function fly() {
        [0, 3, 4, 1, 5, 6, 2, 7].forEach((i, k) => {
          const from = kit[i], to = mine[i]; if (!from || !to) return;
          const pl = to.firstChild, a = api.pos(from), w = pl.offsetWidth, h = pl.offsetHeight;
          const p = place(1, NM[i].c), tx = p.x + PX + w / 2, ty = p.y + ROW[NM[i].r] + h / 2;
          const dx = a.x + a.w / 2 - tx, dy = a.y + a.h / 2 - ty;
          const s0 = from.offsetHeight / h, r = Kit4.NAMES[i].r, lift = -Math.min(90, Math.hypot(dx, dy) * .2);
          const T = (x, y, rr, ss) => `translate(${R(x + w / 2)}px,${R(y + h / 2)}px) rotate(${R(rr)}deg) scale(${R(ss * 100) / 100}) translate(${R(-w / 2)}px,${R(-h / 2)}px)`;
          to.animate([
            { transform: T(dx, dy, r, s0) },
            { transform: T(dx / 2, dy / 2 + lift, r / 2, (s0 + 1) / 2), offset: .5 },
            { transform: T(0, 0, 0, 1) },
          ], { duration: 600, delay: 380 + k * 90, easing: EZ, fill: 'backwards' });
        });
      }

      return {
        on(s, o) {
          if (o.instant || o.dir <= 0 || api.reduced) return;
          if (s === 1 && o.prev === 0) fly();
        },
      };
    },
  });
})();
