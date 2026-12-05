/* P13 试音盒 2.0：隔空弹奏（黑底主题 ink，v12；v16 在 S0 后面插了 S1 拆三层，共 4 个状态，下面说明里的 S1、S2 = 新 S2、S3，代码里已换成新编号）
   S0 1.0 + 摄像头 = 2.0：1.0 的真截图放在浏览器样机里（这一屏的主卡：纸色窗框 + 黄色硬投影）；摄像头（深色机身、半透明纸白描边）从上面扣上，
      指示灯亮起带一圈黄光，标题栏 1.0 变 2.0，扫出扇形视野，视野里一只线描的手，食指尖亮起骨架点；
      v21（用户 2026-12-05「试音盒 2.0 搞成了单指版」）：单指弹——只有食指伸着（中指也蜷起来），
      食指在 M 键上方往下一点 → 整只手平移到 W 键上方 → 再点一下 → 回去，正下方的琴键亮、冒一圈声波（循环只在本页是当前页时跑）。
      右栏一句话（「不碰键盘也能弹」下面刷一道黄线）；「打开线上版」（联网才把 /camera/ 装进样机；没网提示「没联网，先看动画」）+ 2.0 的「复制链接」。
   S1 三个问题：样机缩到右栏。左边四节流程 摄像头 → 画面 → 手 → 琴键：一开始只有摄像头，每展开一问，纸白线往下长一段、下一个节点跟着冒出来并变黄（v20）；三个问题依次展开（当前一问带答案，前面的收成一行），
      样机里依次演：弹窗「允许使用摄像头」（深色模式）+ 光标点「允许」；扫出视野、出现实时画面；手上画出骨架点，食指一点，琴键亮、冒声波（单指：手挪到下一个键再点一下）。
      三问都出来以后，一颗黄色光点沿流程线从摄像头往下流到琴键，每到一个节点，节点外冒一圈黄光（循环）。
   S2 不断怼它改：三格依次出现，各演一次前后对比后停住。小画面放在深灰块里（细框）；每格下面一个细框气泡，是当时对 AI 说的话（28px，待核）。
   动画都是 CSS（transform / opacity / stroke-dashoffset）。一次性的只在一步步往前翻时演（intro / play1 / play2 三个开关）；
   往回翻、直接跳到某一屏都直接是演完的样子，循环照常跑。 */
(() => {
  const CAM = 'https://vibecoding-piano.xiawa220.chatgpt.site/camera/';
  const SHOT = 'assets/v11/img/shots/piano_v1.jpg';
  const f1 = (v) => +v.toFixed(1);
  const S = 'fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';
  const ICON = {
    cam: '<rect x="8" y="11" width="32" height="23" rx="11.5"/><circle cx="24" cy="22.5" r="6"/><path d="M24 34v5M16 40h16"/>',
    pic: '<path d="M8 17v-6h6M34 11h6v6M40 31v6h-6M14 37H8v-6"/><circle cx="24" cy="24" r="5.5"/>',
    hand: '<path d="M16.5 26V13a2.6 2.6 0 0 1 5.2 0v9M21.7 21V9.6a2.6 2.6 0 0 1 5.2 0V21M26.9 21.4v-8.6a2.6 2.6 0 0 1 5.2 0V23M32.1 24.4v-4.6a2.6 2.6 0 0 1 5.2 0V29c0 6.9-5.1 11.5-11.6 11.5h-1.3c-3.9 0-6.4-1.4-8.9-4.1l-5.6-6.1a2.7 2.7 0 0 1 3.9-3.7l2.7 2.6"/>',
    keys: '<rect x="8" y="12" width="32" height="24" rx="3"/><path d="M16 25v11M24 12v24M32 25v11"/><path d="M13.5 12h5v13h-5zM29.5 12h5v13h-5z" fill="currentColor"/>',
    mute: '<path d="M8 19h7l10-8v26l-10-8H8z"/><path d="M32 19l10 10M42 19L32 29"/>',
  };
  const icon = (k, size) => `<svg viewBox="0 0 48 48" width="${size}" height="${size}" ${S} aria-hidden="true">${ICON[k]}</svg>`;

  /* ---------- 线描的手：原点在手腕，手指朝下。单指版：只有 A 食指伸直，中指、无名指、小指蜷着，拇指贴在一侧 ---------- */
  const J = {
    W: [0, 8], T1: [-40, 48], T2: [-42, 80], T3: [-40, 110],
    Am: [-16, 116], Ap: [-35, 171], At: [-53, 231],
    Bm: [14, 116], Bp: [36, 174], Bt: [54.5, 236.5],
    Rm: [34, 114], Pm: [50, 102],
  };
  const seg = (a, b) => `<path d="M${J[a][0]} ${J[a][1]}L${J[b][0]} ${J[b][1]}" pathLength="1"/>`;
  const dot = (k, r) => `<circle cx="${J[k][0]}" cy="${J[k][1]}" r="${r}"/>`;
  const handSVG = (id) => `
  <g class="hs" mask="url(#${id}m)">
    <g class="fA"><rect x="-14" y="-30" width="28" height="163" rx="14" transform="translate(-16 108) rotate(16.6)"/></g>
    <rect x="-13" y="-20" width="26" height="40" rx="13" transform="translate(14 126) rotate(-4)"/>
    <rect x="-12" y="-18" width="24" height="36" rx="12" transform="translate(34 124) rotate(-12)"/>
    <rect x="-10" y="-15" width="20" height="30" rx="10" transform="translate(50 112) rotate(-20)"/>
    <path d="M-34 -64L-36 0C-38 26 -54 50 -54 82C-54 104 -44 118 -28 121L30 121C48 119 58 102 58 80C58 48 40 24 38 0L36 -64Z"/>
    <rect x="-12" y="-8" width="24" height="82" rx="12" transform="translate(-44 42) rotate(-4)"/>
  </g>
  <g class="sk">
    <g class="ln">${seg('W', 'T1')}${seg('T1', 'T2')}${seg('T2', 'T3')}${seg('W', 'Am')}${seg('Am', 'Ap')}${seg('Am', 'Bm')}${seg('Bm', 'Bp')}${seg('Bm', 'Rm')}${seg('Rm', 'Pm')}${seg('W', 'Pm')}</g>
    <g class="jt">${dot('W', 3.6)}${dot('T1', 3.2)}${dot('T2', 3.2)}${dot('T3', 3.2)}${dot('Am', 3.6)}${dot('Bm', 3.6)}${dot('Rm', 3.2)}${dot('Pm', 3.2)}</g>
    <g class="fA"><g class="ln">${seg('Ap', 'At')}</g><g class="jt">${dot('Ap', 3.2)}</g>
      <circle class="halo" cx="${J.At[0]}" cy="${J.At[1]}" r="24" fill="url(#${id}h)"/><circle class="tip" cx="${J.At[0]}" cy="${J.At[1]}" r="7"/></g>
  </g>`;
  const handDefs = (id) => `
    <linearGradient id="${id}g" x1="0" y1="-64" x2="0" y2="4" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient>
    <mask id="${id}m" maskUnits="userSpaceOnUse" x="-140" y="-90" width="280" height="380"><rect x="-140" y="-90" width="280" height="380" fill="url(#${id}g)"/></mask>
    <radialGradient id="${id}h"><stop offset="0" stop-color="#F5C400" stop-opacity=".9"/><stop offset="1" stop-color="#F5C400" stop-opacity="0"/></radialGradient>`;

  /* ---------- 舞台：960×704 的设计坐标。y 60 起是浏览器样机（地址栏 44 + 屏幕 600），上面留给摄像头 ---------- */
  // 截图 2400×1500 缩到 960×600（×0.4），屏幕从 y 104 开始。两个琴键（M、W）的真实轮廓，从截图里量的
  const SY = 104;
  const sc = (pts) => pts.map(([x, y]) => `${f1(x * 0.4)},${f1(y * 0.4 + SY)}`).join(' ');
  const KEY_A = sc([[1073, 735], [1139, 735], [1146, 1235], [1004, 1235], [1004, 988], [1069, 988]]);
  const KEY_B = sc([[1345, 735], [1392, 735], [1404, 988], [1438, 988], [1444, 1235], [1297, 1235], [1294, 988], [1343, 988]]);
  const KTOP = 735 * 0.4 + SY;
  const HX = 493, HY = 120;   // 手腕在舞台上的位置：食指尖正好在 M 键正上方；单指版整只手平移 MV 到 W 键上方再点
  const TA = [HX + J.At[0], HY + J.At[1]], TB = [HX + J.Bt[0], HY + J.Bt[1]];
  const MV = 108;             // 食指从 M 键挪到 W 键的距离（W 键中心 ≈ 548，食指尖 440）
  // 扇形视野：顶点在镜头 (480,31)，半径 360，左右各 40°
  const AX = 480, AY = 31, R = 360, s40 = Math.sin(40 * Math.PI / 180), c40 = Math.cos(40 * Math.PI / 180);
  const FAN = `M${AX} ${AY}L${f1(AX - R * s40)} ${f1(AY + R * c40)}A${R} ${R} 0 0 0 ${f1(AX + R * s40)} ${f1(AY + R * c40)}Z`;
  const corner = (x, y, dx, dy) => `M${x} ${y + dy * 26}V${y}H${x + dx * 26}`;
  const X = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';

  const stage = `
<div class="st">
  <div class="win">
    <div class="wbar"><i class="dots"></i><span class="wt"><b class="o">试音盒 1.0</b><b class="n">试音盒 <em>2.0</em></b></span><button class="x" type="button" data-ix aria-label="关掉线上版">${X}</button></div>
    <div class="scr"><img src="${SHOT}" alt="试音盒 1.0 的界面"></div>
  </div>
  <svg class="ov" viewBox="0 0 960 704" width="960" height="704" aria-hidden="true">
    <defs>${handDefs('p13s')}
      <radialGradient id="p13fan" cx="${AX}" cy="${AY}" r="${R}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#F5C400" stop-opacity=".3"/><stop offset="1" stop-color="#F5C400" stop-opacity=".06"/></radialGradient>
      <linearGradient id="p13scan" x1="0" y1="${AY}" x2="0" y2="${AY + R}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#F5C400" stop-opacity="1"/><stop offset="1" stop-color="#F5C400" stop-opacity="0"/></linearGradient>
    </defs>
    <polygon class="key kA" points="${KEY_A}"/><polygon class="key kB" points="${KEY_B}"/>
    <g class="fan"><path class="fan-f" d="${FAN}"/><path class="fan-e" d="M${f1(AX - R * s40)} ${f1(AY + R * c40)}L${AX} ${AY}L${f1(AX + R * s40)} ${f1(AY + R * c40)}"/></g>
    <path class="scan" d="M${AX} ${AY}V${AY + R}"/>
    <g class="hand" transform="translate(${HX} ${HY})"><g class="hmv">${handSVG('p13s')}</g></g>
    <g class="wv wA"><circle cx="${f1(TA[0] + 4)}" cy="${KTOP + 4}" r="34"/><circle class="w2" cx="${f1(TA[0] + 4)}" cy="${KTOP + 4}" r="34"/></g>
    <g class="wv wB"><circle cx="${f1(TB[0] - 2)}" cy="${KTOP + 4}" r="34"/><circle class="w2" cx="${f1(TB[0] - 2)}" cy="${KTOP + 4}" r="34"/></g>
    <g class="vf"><path d="${corner(392, 108, 1, 1)}${corner(624, 108, -1, 1)}${corner(624, 390, -1, -1)}${corner(392, 390, 1, -1)}"/><circle class="rec" cx="414" cy="130" r="6.5"/></g>
    <g class="cam">
      <g class="snap"><path d="M452 70l-12-5M450 79l-13 1M512 70l12-5M514 79l13 1"/></g>
      <rect class="c-clip" x="467" y="42" width="26" height="36" rx="5"/>
      <rect class="c-body" x="404" y="8" width="152" height="46" rx="23"/>
      <circle class="c-lens" cx="${AX}" cy="${AY}" r="15"/><circle class="c-glass" cx="${AX}" cy="${AY}" r="7.5"/><circle class="c-glint" cx="${AX - 3}" cy="${AY - 3.5}" r="2.2"/>
      <circle class="c-led" cx="528" cy="${AY}" r="4.6"/><circle class="c-halo" cx="528" cy="${AY}" r="15" fill="url(#p13sh)"/><circle class="c-led on" cx="528" cy="${AY}" r="4.6"/>
    </g>
  </svg>
  <div class="pop">${icon('cam', 34)}<span>允许使用摄像头</span><b class="alw">允许</b></div>
  <svg class="ptr" viewBox="0 0 28 40" width="36" height="51" aria-hidden="true"><path d="M2.5 2.5V33l7.8-7.3 5.6 11.8 5.6-2.6-5.5-11.6h10.4z" fill="#fff" stroke="#0B0B0D" stroke-width="2.2" stroke-linejoin="round"/></svg>
</div>`;

  /* ---------- S1 四节流程 + 三个问题 ---------- */
  const NODES = [['cam', '摄像头'], ['pic', '画面'], ['hand', '手'], ['keys', '琴键']];
  const QS = [
    ['摄像头怎样获得授权？', '答：浏览器弹窗请求权限'],
    ['软件怎样取得摄像头画面？', '答：实时读取视频流'],
    ['怎样识别手的位置或动作？', '答：识别手的位置或挥动，再映射到琴键'],
  ];
  const QT = [600, 2500, 4300];      // 三个问题依次展开的时刻（毫秒，从按键起算），和样机里的小动画对齐
  const FLOW_T = 5200;               // 三问都出来以后，光点开始沿流程线往下流
  const NY = [256, 420, 584, 748];   // 四个节点圆的顶边
  const PT = 3.2;                    // 光点流一趟的周期（秒）；每段 0.28 个周期，到站停一下
  const flow = `
<h2 class="hd h1" data-in="2" data-out="3">三个问题</h2>
<div class="flow">
  <i class="rail" data-in="2" data-out="3"></i>
  ${QS.map((q, i) => `<i class="seg" data-in="2" data-out="3" style="top:${NY[i] + 56}px;height:${NY[i + 1] - NY[i] - 56}px"></i>`).join('')}
  <i class="fdot" aria-hidden="true"></i>
  ${NODES.map((n, i) => `<div class="nd" data-in="2" data-out="3" style="--i:${i};top:${NY[i]}px"><span class="ci">${icon(n[0], 30)}</span><b>${n[1]}</b></div>`).join('')}
  ${QS.map((q, i) => `<div class="qa" data-in="2" data-out="3" data-ix style="top:${NY[i] + 68}px"><p class="q">${q[0]}</p><p class="a">${q[1]}</p></div>`).join('')}
</div>`;

  /* ---------- S2 三格前后对比：453×300 的小画面，琴键 A B C D E，手（镜像）的食指指着中间的 C ---------- */
  const CW = 464, CG = 32;           // 每格宽（气泡 28px 两行要放得下）、格间距：三格正好铺满 72–1528
  const KX = 76.5, KW = 60, KY = 162, KH = 120;
  const whites = ['A', 'B', 'C', 'D', 'E'];
  const blacks = [1, 3, 4];   // 在第几个白键的左边界上
  const kbd = () => whites.map((n, i) => `<rect class="wk" x="${KX + i * KW}" y="${KY}" width="${KW}" height="${KH}" rx="5"/><text class="kn" x="${KX + i * KW + KW / 2}" y="${KY + KH - 16}">${n}</text>`).join('')
    + blacks.map((b) => `<rect class="bk" x="${KX + b * KW - 17}" y="${KY - 1}" width="34" height="72" rx="4"/>`).join('');
  const LIT_C = `${KX + 2 * KW},${KY} ${KX + 3 * KW - 17},${KY} ${KX + 3 * KW - 17},${KY + 71} ${KX + 3 * KW},${KY + 71} ${KX + 3 * KW},${KY + KH} ${KX + 2 * KW},${KY + KH}`;
  const LIT_D = `${KX + 3 * KW + 17},${KY} ${KX + 4 * KW - 17},${KY} ${KX + 4 * KW - 17},${KY + 71} ${KX + 4 * KW},${KY + 71} ${KX + 4 * KW},${KY + KH} ${KX + 3 * KW},${KY + KH} ${KX + 3 * KW},${KY + 71} ${KX + 3 * KW + 17},${KY + 71}`;
  const HS = 0.62, CX0 = KX + 2 * KW + 30 - 4;   // 食指尖对准 C
  const cellHand = (id) => `<g class="hand" transform="translate(${f1(CX0 - HS * -J.At[0])} ${f1(KY - 22 - HS * J.At[1])}) scale(${-HS} ${HS})">${handSVG(id)}</g>`;
  const wave = (x) => `<g class="wv"><circle cx="${x}" cy="${KY + 4}" r="30"/><circle class="w2" cx="${x}" cy="${KY + 4}" r="30"/></g>`;
  const CELLS = [
    { t: '识别不准', q: '我手指都按下去了，琴没响，<br>你看看是不是没认出我的手', d: 150, d2: 1750,
      art: (id) => `${kbd()}${cellHand(id)}<rect class="veil" x="0" y="0" width="453" height="300"/><rect class="dark" x="0" y="0" width="453" height="300"/>
        <g class="mute" transform="translate(388 26) scale(1.05)" ${S}>${ICON.mute}</g>` },
    { t: '调灵敏度', q: '太迟钝了，手指轻轻一点就该响，<br>灵敏度调高一点', d: 1900, d2: 4300,
      art: (id) => `${kbd()}<polygon class="lit g" points="${LIT_C}"/>${cellHand(id)}${wave(KX + 2 * KW + 26)}
        <rect class="veil" x="0" y="0" width="453" height="300"/><rect class="dark" x="0" y="0" width="453" height="300"/>
        <text class="sl-l" x="414" y="48">灵敏度</text><path class="sl-t" d="M414 74V262"/><path class="sl-f" d="M414 262V74"/><circle class="sl-k" cx="414" cy="234" r="11"/>` },
    { t: '调映射区域', q: '我指的是 C，它响的是 D，<br>把琴键的框往左挪一点，对齐', d: 3650, d2: 6900,
      art: (id) => `${kbd()}<polygon class="lit r" points="${LIT_D}"/><polygon class="lit g" points="${LIT_C}"/>${cellHand(id)}${wave(KX + 2 * KW + 26)}
        <rect class="frm" x="${KX - 7}" y="${KY - 8}" width="${5 * KW + 14}" height="${KH + 16}" rx="10"/>` },
  ];
  const cells = `
<h2 class="hd h2" data-in="3">不断怼它改<span class="todo">待给：调优过程的录屏</span></h2>
${CELLS.map((c, i) => `<div class="cell c${i + 1}" data-in="3" style="--d:${c.d}ms;left:${72 + i * (CW + CG)}px">
  <div class="ct"><span class="n">${i + 1}</span>${c.t}</div>
  <svg class="cv" viewBox="0 0 453 300" width="453" height="300" aria-hidden="true"><defs>${handDefs(`p13c${i}`)}</defs>${c.art(`p13c${i}`)}</svg>
  <p class="cq" data-in="3" style="--d2:${c.d2}ms">${c.q}<span class="todo">待核</span></p>
</div>`).join('')}`;

  const html = `
${stage}
<div class="side" data-out="2">
  <p class="say">在 1.0 上加一个本事：<br>手在摄像头前挥动，<br><span class="hl">不碰键盘也能弹</span></p>
  <span class="todo">待给：2.0 的演示视频</span>
</div>
<div class="act" data-out="2">
  <button class="go" type="button" data-ix>打开线上版</button>
  <p class="msg">没联网，先看动画</p>
  <div class="cp"></div>
</div>
${flow}
${cells}`;

  /* ---------- 样式 ---------- */
  const T = 4.4;   // S0 一轮：食指点 M → 手挪到 W → 点 W → 挪回（秒）
  const css = `
#p13 .pg-b { overflow: hidden; }
/* 舞台：固定 960×704，用 translate + scale 摆到各状态的位置 */
#p13 .st { position: absolute; left: 0; top: 0; width: 960px; height: 704px; transform-origin: 0 0; translate: 72px 168px; scale: .94; transition: translate 600ms var(--ez-out), scale 600ms var(--ez-out), opacity 300ms var(--ez-out); }
#p13.s2 .st { translate: 886px 268px; scale: .66; }
#p13.s3 .st { opacity: 0; scale: .6; pointer-events: none; }
/* 浏览器样机 = 主卡：纸色窗框（边框同底色，几何不变），黄色硬投影；窗框里局部换回纸面的那套变量 */
#p13 .win { --fg: #0B0B0D; --fg-2: #33363C; --mute: #63676F; --line: #E3E2DC; --line-2: #C9C8C1;
  position: absolute; left: -2px; top: 58px; width: 964px; height: 650px; box-sizing: border-box; border-radius: 18px; overflow: hidden; background: var(--card); border: 2px solid var(--card); box-shadow: var(--card-shadow); color: var(--card-fg); }
#p13 .wbar { position: absolute; left: 0; right: 0; top: 0; height: 44px; box-sizing: border-box; display: flex; align-items: center; gap: 14px; padding: 0 14px 0 16px; background: var(--paper); border-bottom: 2px solid var(--blk); }
#p13 .wbar .dots { flex: none; width: 52px; height: 14px; background: radial-gradient(circle at 7px 7px, var(--blk) 5px, transparent 6px), radial-gradient(circle at 26px 7px, var(--blk) 5px, transparent 6px), radial-gradient(circle at 45px 7px, var(--yel) 5px, transparent 6px); }
#p13 .wt { flex: 1; height: 32px; box-sizing: border-box; border-radius: 7px; background: #fff; border: 1.5px solid var(--line-2); display: inline-grid; align-items: center; padding: 0 12px; font: 600 22px/1 var(--k-cjk); color: var(--fg-2); transition: opacity 200ms; }
#p13 .wt b { grid-area: 1 / 1; font-weight: inherit; }
#p13 .wt .o { opacity: 0; }
#p13 .wt em { font-style: normal; font-family: var(--k-mono); padding: 1px 6px; border-radius: 4px; background: var(--yel); color: var(--blk); }
#p13.s2 .wt { opacity: 0; }
#p13 .wbar .x { display: none; width: 30px; height: 30px; padding: 0; border-radius: 8px; border: 2px solid var(--blk); background: #fff; color: var(--blk); place-items: center; cursor: pointer; }
#p13.live .wbar .x { display: grid; }
#p13 .scr { position: absolute; left: 0; right: 0; top: 44px; bottom: 0; background: #000; }
#p13 .scr img, #p13 .scr iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; display: block; object-fit: cover; }
#p13 .scr iframe { z-index: 2; background: #fff; }
#p13 .ov { position: absolute; left: 0; top: 0; overflow: visible; pointer-events: none; }
#p13.live .ov .key, #p13.live .ov .fan, #p13.live .ov .scan, #p13.live .ov .hand, #p13.live .ov .wv, #p13.live .ov .vf { display: none; }

/* 线描：白手黑边；骨架黑线，关节和指尖是黄点 */
#p13 .hs > *, #p13 .hs .fA > *, #p13 .hs .fB > * { fill: #FBFAF6; stroke: var(--blk); stroke-width: 2.6; stroke-linejoin: round; }
#p13 .sk .ln path { fill: none; stroke: var(--blk); stroke-width: 1.8; stroke-linecap: round; stroke-opacity: .55; stroke-dasharray: 1 1; }
#p13 .sk .jt circle { fill: var(--yel); stroke: var(--blk); stroke-width: 1.2; }
#p13 .sk .tip { fill: var(--yel); stroke: var(--blk); stroke-width: 2.2; }
#p13 .sk .halo { opacity: .6; }
#p13 .tip, #p13 .halo, #p13 .wv circle, #p13 .jt circle { transform-box: fill-box; transform-origin: center; }
#p13 .key { fill: var(--yel); opacity: 0; mix-blend-mode: multiply; }
#p13[data-s="2"] .kB { opacity: .85; }   /* S1 演完：食指挪过去点的 W 键亮着，手停在 W 上方 */
#p13[data-s="2"] .st .hmv { translate: ${MV}px 0; }
#p13 .wv circle { fill: none; stroke: var(--yel); stroke-width: 4; opacity: 0; }
#p13 .fan-f { fill: url(#p13fan); }
#p13 .fan-e { fill: none; stroke: var(--yel); stroke-opacity: .8; stroke-width: 2; stroke-dasharray: 2 8; stroke-linecap: round; }
#p13 .fan, #p13 .scan { transform-box: view-box; transform-origin: ${AX}px ${AY}px; }
#p13 .scan { fill: none; stroke: url(#p13scan); stroke-width: 3.5; stroke-linecap: round; opacity: 0; }
#p13 .vf { opacity: 0; }
#p13[data-s="2"] .vf { opacity: 1; }
#p13 .vf path { fill: none; stroke: var(--yel); stroke-width: 3.5; stroke-linecap: round; stroke-linejoin: round; }
#p13 .vf .rec { fill: var(--yel); }
/* 摄像头：实物。深色机身 + 半透明纸白描边（和手机框同一个写法），指示灯亮时外面一圈黄光 */
#p13 .cam .c-body, #p13 .cam .c-clip { fill: var(--panel); stroke: rgba(244, 242, 236, .5); stroke-width: 2.4; }
#p13 .cam .c-lens { fill: var(--blk); stroke: rgba(244, 242, 236, .3); stroke-width: 1.5; }
#p13 .cam .c-glass { fill: #2A2A30; }
#p13 .cam .c-glint { fill: #fff; opacity: .85; }
#p13 .cam .c-led { fill: rgba(244, 242, 236, .28); }
#p13 .cam .c-led.on { fill: var(--yel); }
#p13 .cam .c-halo { opacity: .9; transform-box: fill-box; transform-origin: center; }
#p13 .cam .snap { fill: none; stroke: var(--fg); stroke-width: 2.6; stroke-linecap: round; opacity: 0; transform-box: fill-box; transform-origin: center; }

/* 弹窗 + 光标（S1 第一个问题）：样机屏幕里的系统弹窗，深色模式（深灰底、细框、纸白字），「允许」是黄色按钮 */
#p13 .pop { position: absolute; left: 34px; top: 122px; height: 82px; box-sizing: border-box; display: flex; align-items: center; gap: 14px; padding: 0 16px 0 22px; border-radius: 16px; background: var(--panel-2); border: 1.5px solid var(--line-2); color: var(--fg); box-shadow: 0 14px 36px rgba(0, 0, 0, .6), inset 0 1px 0 rgba(244, 242, 236, .06); font-size: 30px; font-weight: 600; opacity: 0; transform-origin: 30% 0; }
#p13 .pop svg { flex: none; }
#p13 .pop .alw { margin-left: 18px; height: 54px; box-sizing: border-box; padding: 0 24px; border-radius: 12px; background: var(--yel); color: var(--blk); display: inline-flex; align-items: center; font-weight: 700; }
#p13 .ptr { position: absolute; left: 398px; top: 156px; opacity: 0; }

/* S0 右栏 */
#p13 .side { position: absolute; left: 1030px; top: 300px; width: 498px; }
#p13 .say { margin: 0 0 18px; font-size: 32px; line-height: 48px; font-weight: 600; -webkit-text-stroke: .012em currentColor; }
#p13 .say .hl { position: relative; z-index: 0; white-space: nowrap; }
/* 黑底上的记号笔：字下面一道黄色粗下划线，从左往右刷出来（同 P05、P10） */
#p13 .say .hl::before { content: ''; position: absolute; z-index: -1; left: -.04em; right: -.04em; bottom: -.1em; height: .16em; border-radius: 2px; background: var(--yel); transform-origin: 0 50%; scale: 0 1; transition: scale 560ms var(--ez-out) 2300ms; }
#p13 .side.on .say .hl::before { scale: 1 1; }
#p13 .act { position: absolute; left: 1030px; top: 548px; width: 498px; }
#p13 .go { height: 60px; padding: 0 28px; border-radius: 14px; border: 2px solid var(--yel); background: var(--yel); color: var(--blk); font: 600 24px/1 var(--k-cjk); cursor: pointer; transition: translate 160ms var(--ez-out), box-shadow 160ms var(--ez-out), background-color 160ms, color 160ms; }
#p13 .go:hover { translate: 0 -2px; box-shadow: 0 8px 22px rgba(245, 196, 0, .3); }
#p13 .go:active { translate: 0 1px; box-shadow: none; }
#p13.live .go { background: transparent; color: var(--yel); }
#p13 .msg { margin: 10px 0 0; height: 28px; font-size: 20px; line-height: 28px; color: var(--yel); opacity: 0; transition: opacity 200ms; }
#p13 .msg.show { opacity: 1; }
#p13 .cp { margin-top: 12px; }

/* 标题行（S1、S2） */
#p13 .hd { position: absolute; left: 72px; margin: 0; font-size: 40px; line-height: 52px; font-weight: 600; -webkit-text-stroke: .015em currentColor; display: flex; align-items: center; gap: 16px; }
#p13 .hd.h1 { top: 176px; }
#p13 .hd.h2 { top: 206px; }
#p13 .hd .todo { -webkit-text-stroke: 0; }

/* S1 流程：浅色轨道上纸白线一段段长出来，到了的节点变黄；当前一问带答案，前面的收成一行 */
#p13 .flow > * { position: absolute; }
#p13 .rail { display: none; left: 98.5px; top: ${NY[0] + 56}px; height: ${NY[3] - NY[0] - 56}px; width: 3px; border-radius: 2px; background: var(--line-2); }
#p13 .seg { left: 98.5px; width: 3px; border-radius: 2px; background: var(--fg); transform-origin: 50% 0; scale: 1 0; transition: scale 700ms var(--ez-out), opacity 200ms; }
#p13 .seg.lit { scale: 1 1; }
#p13 .nd { left: 72px; height: 56px; z-index: 2; display: flex; align-items: center; gap: 20px; }
#p13 .nd .ci { position: relative; width: 56px; height: 56px; box-sizing: border-box; border-radius: 50%; background: var(--blk); border: 2px solid var(--line-2); display: grid; place-items: center; color: var(--fg); isolation: isolate; transition: color 220ms, border-color 220ms; }
#p13 .nd .ci::before { content: ''; position: absolute; inset: -2px; border-radius: 50%; background: var(--yel); z-index: -1; opacity: 0; scale: .5; transition: opacity 220ms, scale 380ms cubic-bezier(.3, 1.4, .5, 1); }
#p13 .nd.lit .ci { color: var(--blk); border-color: var(--yel); }
#p13 .nd.lit .ci::before { opacity: 1; scale: 1; }
#p13 .nd .ci::after { content: ''; position: absolute; inset: -2px; border-radius: 50%; border: 2px solid var(--yel); opacity: 0; pointer-events: none; }
#p13 .nd b { font-size: 28px; font-weight: 600; }
/* v20（用户：「应该是从摄像头到琴键逐步出现的」）：一开始只有摄像头；每展开一问，线往下长一段，下一个节点跟着冒出来 */
#p13 .nd > * { transition: opacity 300ms var(--ez) 380ms, translate 420ms var(--ez-out) 380ms, color 220ms, border-color 220ms; }
#p13 .nd:not(.shown) > * { opacity: 0; translate: 0 -14px; transition-delay: 0ms; }
/* 光点：沿流程线从摄像头往下流到琴键，到站停一下；节点外冒一圈黄光（三问都出来以后循环） */
#p13 .fdot { left: 100px; top: ${NY[0] + 28}px; z-index: 1; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%; background: var(--yel); box-shadow: 0 0 0 4px rgba(245, 196, 0, .22), 0 0 20px 6px rgba(245, 196, 0, .5); opacity: 0; pointer-events: none; }
@keyframes p13flow { 0% { opacity: 0; translate: 0 0; } 5% { opacity: 1; translate: 0 0; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  28% { translate: 0 ${NY[1] - NY[0]}px; animation-timing-function: linear; } 34% { translate: 0 ${NY[1] - NY[0]}px; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  56% { translate: 0 ${NY[2] - NY[0]}px; animation-timing-function: linear; } 62% { translate: 0 ${NY[2] - NY[0]}px; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  84% { opacity: 1; translate: 0 ${NY[3] - NY[0]}px; } 94%, 100% { opacity: 0; translate: 0 ${NY[3] - NY[0]}px; } }
@keyframes p13ring { 0% { opacity: .9; scale: 1; } 16% { opacity: 0; scale: 1.65; } 100% { opacity: 0; scale: 1.65; } }
#p13.flowing.cur[data-s="2"] .fdot { animation: p13flow ${PT}s linear infinite; }
#p13.flowing.cur[data-s="2"] .nd .ci::after { animation: p13ring ${PT}s linear infinite; animation-delay: calc(var(--i) * ${(PT * 0.28).toFixed(3)}s + .05s); }
#p13 .qa { left: 150px; cursor: pointer; }
#p13 .qa p { margin: 0; font-size: 28px; line-height: 40px; white-space: nowrap; }
#p13 .qa .q { font-weight: 600; opacity: 0; translate: 0 10px; transition: opacity 300ms, translate 380ms var(--ez-out); }
#p13 .qa.seen .q { opacity: .42; translate: 0 0; }
#p13 .qa.cur .q { opacity: 1; }
#p13 .qa .a { color: var(--fg-2); opacity: 0; translate: 0 8px; transition: opacity 280ms, translate 380ms var(--ez-out); }
#p13 .qa.cur .a { opacity: 1; translate: 0 0; transition-delay: 140ms; }

/* S2 三格：小画面放在深灰块里（1.5px 细框，不加投影）；下面一个细框气泡（黑底上不填色，尾巴朝上指着画面） */
#p13 .cell { position: absolute; top: 290px; width: ${CW}px; }
#p13 .cell.on { transition-delay: var(--d); }
#p13 .cell:not(.on) { rotate: 2.5deg; translate: 0 40px; }
#p13 .cell { transition-duration: 520ms; transition-timing-function: var(--ez-out); }
#p13 .ct { height: 48px; display: flex; align-items: center; gap: 14px; font-size: 30px; font-weight: 600; -webkit-text-stroke: .012em currentColor; }
#p13 .ct .n { width: 40px; height: 40px; border-radius: 10px; background: var(--yel); color: var(--blk); display: grid; place-items: center; font: 700 22px/1 var(--k-mono); -webkit-text-stroke: 0; }
#p13 .cv { display: block; width: ${CW}px; height: ${Math.round(CW * 300 / 453)}px; margin-top: 14px; box-sizing: border-box; border-radius: 18px; background: var(--panel); border: 1.5px solid var(--line-2); overflow: hidden; }
#p13 .cq { position: relative; margin: 26px 0 0; padding: 12px 16px 14px; border-radius: 16px; background: var(--blk); border: 1.5px solid rgba(244, 242, 236, .55); font-size: 28px; line-height: 40px; font-weight: 500; color: var(--fg); white-space: nowrap; }
#p13 .cq::before { content: ''; position: absolute; left: 30px; top: -9px; width: 15px; height: 15px; background: var(--blk); border-left: 1.5px solid rgba(244, 242, 236, .55); border-top: 1.5px solid rgba(244, 242, 236, .55); rotate: 45deg; }
#p13 .cq.on { transition-delay: var(--d2); }
#p13 .cq .todo { margin-left: .4em; vertical-align: 3px; }
#p13 .cv .wk { fill: var(--paper); stroke: var(--blk); stroke-width: 2; }
#p13 .cv .bk { fill: var(--blk); }
#p13 .cv .kn { font: 600 20px/1 var(--k-latin); fill: #63676F; text-anchor: middle; }
#p13 .cv .lit { opacity: 0; mix-blend-mode: multiply; }
#p13 .cv .lit.g, #p13 .cv .lit.r { fill: var(--yel); }
#p13 .cv .wv circle { stroke: var(--yel); stroke-width: 2.4; }
#p13 .cv .veil { fill: #808080; mix-blend-mode: saturation; opacity: 0; }
#p13 .cv .dark { fill: #000; opacity: 0; }
#p13 .cv .mute { color: var(--yel); transform-box: fill-box; transform-origin: center; }
#p13 .cv .sl-l { font: 600 20px/1 var(--k-cjk); fill: var(--fg-2); text-anchor: middle; }
#p13 .cv .sl-t { stroke: var(--line-2); stroke-width: 6; stroke-linecap: round; }
#p13 .cv .sl-f { stroke: var(--fg); stroke-width: 6; stroke-linecap: round; transform-box: fill-box; transform-origin: 50% 100%; scale: 1 .85; }
#p13 .c2 .sl-k { translate: 0 -134px; }
#p13 .cv .sl-k { fill: var(--yel); stroke: var(--blk); stroke-width: 2.2; }
#p13 .cv .frm { fill: none; stroke: var(--fg); stroke-width: 2.6; stroke-dasharray: 9 7; }

/* ================= 动画 ================= */
@keyframes p13camIn { 0% { opacity: 0; translate: 0 -54px; } 55% { opacity: 1; translate: 0 4px; } 72% { translate: 0 -3px; } 100% { opacity: 1; translate: 0 0; } }
@keyframes p13flash { 0% { opacity: 0; scale: .6; } 35% { opacity: 1; } 100% { opacity: 0; scale: 1.3; } }
@keyframes p13halo0 { 0% { opacity: 0; scale: .4; } 40% { opacity: 1; scale: 1.6; } 100% { opacity: .9; scale: 1; } }
@keyframes p13on { from { opacity: 0; } to { opacity: 1; } }
@keyframes p13off { from { opacity: 1; } to { opacity: 0; } }
@keyframes p13dim { from { opacity: 0; } to { opacity: .2; } }
@keyframes p13undim { from { opacity: .2; } to { opacity: 0; } }
@keyframes p13up { from { opacity: 1; translate: 0 0; } to { opacity: 0; translate: 0 -12px; } }
@keyframes p13rise { from { opacity: 0; translate: 0 12px; } to { opacity: 1; translate: 0 0; } }
@keyframes p13fanIn { from { opacity: 0; scale: .12; } to { opacity: 1; scale: 1; } }
@keyframes p13scan { 0% { opacity: 0; rotate: -40deg; } 15%, 80% { opacity: 1; } 100% { opacity: 0; rotate: 40deg; } }
@keyframes p13handIn { from { opacity: 0; translate: 0 -16px; } to { opacity: 1; translate: 0 0; } }
@keyframes p13draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes p13pop { 0% { opacity: 0; scale: 0; } 70% { opacity: 1; scale: 1.25; } 100% { opacity: 1; scale: 1; } }
/* 循环：一个周期里这根手指点一下 */
@keyframes p13tap { 0%, 10% { translate: 0 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); } 18% { translate: 0 11px; animation-timing-function: cubic-bezier(.4, 0, .6, 1); } 30%, 100% { translate: 0 0; } }
@keyframes p13mv { 0%, 36% { translate: 0 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); } 46%, 84% { translate: ${MV}px 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); } 94%, 100% { translate: 0 0; } }
@keyframes p13mvS { from { translate: 0 0; } to { translate: ${MV}px 0; } }
@keyframes p13key { 0%, 8.5% { opacity: 0; } 10% { opacity: .85; } 38%, 100% { opacity: 0; } }
@keyframes p13wave { 0%, 9% { opacity: 0; scale: .2; } 10% { opacity: 1; scale: .25; } 36% { opacity: 0; scale: 1.7; } 100% { opacity: 0; scale: 1.7; } }
@keyframes p13halo { 0%, 16% { scale: 1; opacity: .6; } 21% { scale: 1.6; opacity: 1; } 52%, 100% { scale: 1; opacity: .6; } }
/* 一次性：点一下（停在原位）、点下去不起来、键亮了不灭 */
@keyframes p13tap1 { 0% { translate: 0 0; } 40% { translate: 0 11px; } 100% { translate: 0 0; } }
@keyframes p13press { from { translate: 0 0; } to { translate: 0 11px; } }
@keyframes p13keyOn { 0% { opacity: 0; } 25% { opacity: .85; } 100% { opacity: .85; } }
@keyframes p13keyBlink { 0% { opacity: 0; } 12% { opacity: .85; } 60% { opacity: .85; } 100% { opacity: 0; } }
@keyframes p13wave1 { 0% { opacity: 0; scale: .25; } 1% { opacity: 1; scale: .25; } 100% { opacity: 0; scale: 1.7; } }
@keyframes p13halo1 { 0% { scale: 1; opacity: .6; } 25% { scale: 1.6; opacity: 1; } 100% { scale: 1; opacity: .6; } }
@keyframes p13popIn { from { opacity: 0; scale: .9; } to { opacity: 1; scale: 1; } }
@keyframes p13popOut { from { opacity: 1; scale: 1; } to { opacity: 0; scale: .96; } }
@keyframes p13ptr { 0% { opacity: 0; translate: 330px 300px; } 12% { opacity: 1; translate: 330px 300px; } 70% { translate: 0 0; } 78% { scale: 1; } 84% { scale: .86; } 92%, 100% { opacity: 1; translate: 0 0; scale: 1; } }
@keyframes p13press2 { 0%, 100% { scale: 1; } 50% { scale: .9; } }
@keyframes p13slide { from { translate: 0 0; } to { translate: 0 -134px; } }
@keyframes p13fill { from { scale: 1 .15; } to { scale: 1 .85; } }
@keyframes p13frm { from { translate: 38px 0; } to { translate: 0 0; } }
/* S1 用的同款（换个名字，S0 开场演过的元素到 S1 才会重新演） */
@keyframes p13onS { from { opacity: 0; } to { opacity: 1; } }
@keyframes p13hideS { from { opacity: 1; } to { opacity: 0; } }
@keyframes p13halo0S { 0% { opacity: 0; scale: .4; } 40% { opacity: 1; scale: 1.6; } 100% { opacity: .9; scale: 1; } }
@keyframes p13fanInS { from { opacity: 0; scale: .12; } to { opacity: 1; scale: 1; } }
@keyframes p13scanS { 0% { opacity: 0; rotate: -40deg; } 15%, 80% { opacity: 1; } 100% { opacity: 0; rotate: 40deg; } }
@keyframes p13handInS { from { opacity: 0; translate: 0 -16px; } to { opacity: 1; translate: 0 0; } }
@keyframes p13drawS { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes p13popS { 0% { opacity: 0; scale: 0; } 70% { opacity: 1; scale: 1.25; } 100% { opacity: 1; scale: 1; } }
@keyframes p13popH { 0% { opacity: 0; scale: 0; } 70% { opacity: .9; scale: 1.25; } 100% { opacity: .6; scale: 1; } }

/* S0 开场（只在顺着进本页时演；从 S1 倒回来直接是成品） */
#p13.cur[data-s="0"].intro .cam { animation: p13camIn 480ms ease-out 150ms both; }
#p13.cur[data-s="0"].intro .cam .snap { animation: p13flash 380ms ease-out 520ms both; }
#p13.cur[data-s="0"].intro .cam .c-led.on { animation: p13on 160ms linear 640ms both; }
#p13.cur[data-s="0"].intro .cam .c-halo { animation: p13halo0 560ms ease-out 640ms both; }
#p13.cur[data-s="0"].intro .wt .o { animation: p13up 320ms var(--ez-out) 640ms both; }
#p13.cur[data-s="0"].intro .wt .n { animation: p13rise 320ms var(--ez-out) 640ms both; }
#p13.cur[data-s="0"].intro .fan { animation: p13fanIn 620ms var(--ez-out) 820ms both; }
#p13.cur[data-s="0"].intro .scan { animation: p13scan 820ms ease-in-out 860ms both; }
#p13.cur[data-s="0"].intro .hand { animation: p13handIn 420ms var(--ez-out) 1300ms both; }
#p13.cur[data-s="0"].intro .sk .ln path { animation: p13draw 420ms var(--ez-out) 1650ms both; }
#p13.cur[data-s="0"].intro .sk .jt circle { animation: p13pop 300ms var(--ez-out) 1800ms both; }
#p13.cur[data-s="0"].intro .sk .tip, #p13.cur[data-s="0"].intro .sk .halo { animation: p13pop 380ms var(--ez-out) 1900ms both; }
#p13:not(.intro) .say .hl::before { transition-delay: 300ms; }
/* S0 循环（单指）：食指点 M → 手平移到 W → 半个周期后点 W → 平移回来 */
#p13.cur[data-s="0"] { --lag: .3s; }
#p13.cur[data-s="0"].intro { --lag: 2.5s; }
#p13.cur[data-s="0"]:not(.live) .hand .fA { animation: p13tap ${T / 2}s linear var(--lag) infinite both; }
#p13.cur[data-s="0"]:not(.live) .hmv { animation: p13mv ${T}s linear var(--lag) infinite both; }
#p13.cur[data-s="0"]:not(.live) .kA { animation: p13key ${T}s linear var(--lag) infinite both; }
#p13.cur[data-s="0"]:not(.live) .kB { animation: p13key ${T}s linear calc(var(--lag) + ${T / 2}s) infinite both; }
#p13.cur[data-s="0"]:not(.live) .wA circle { animation: p13wave ${T}s linear var(--lag) infinite both; }
#p13.cur[data-s="0"]:not(.live) .wA .w2 { animation-delay: calc(var(--lag) + .22s); }
#p13.cur[data-s="0"]:not(.live) .wB circle { animation: p13wave ${T}s linear calc(var(--lag) + ${T / 2}s) infinite both; }
#p13.cur[data-s="0"]:not(.live) .wB .w2 { animation-delay: calc(var(--lag) + ${T / 2 + 0.22}s); }
#p13.cur[data-s="0"]:not(.live) .sk .fA .halo { animation: p13halo ${T / 2}s linear var(--lag) infinite both; }

/* S1 时间线（毫秒，从按键起算）：问题 1 在 600 展开 → 弹窗 750、光标 950–1950、点「允许」1850、弹窗收 2100；
   问题 2 在 2500 → 视野 2650、手 3100、取景框 3450；问题 3 在 4300 → 骨架 4500、指尖 4800、
   食指点 5500（M 键亮一下）→ 手平移到 W（6250）→ 食指再点 6800（W 键亮着不灭） */
#p13.play1.cur[data-s="2"] .cam .c-led.on { animation: p13onS 160ms linear 2150ms both; }
#p13.play1.cur[data-s="2"] .cam .c-halo { animation: p13halo0S 560ms ease-out 2150ms both; }
#p13.play1.cur[data-s="2"] .pop { animation: p13popIn 260ms var(--ez-out) 750ms both, p13popOut 220ms var(--ez-out) 2100ms forwards; }
#p13.play1.cur[data-s="2"] .pop .alw { animation: p13press2 200ms ease-in-out 1850ms both; }
#p13.play1.cur[data-s="2"] .ptr { animation: p13ptr 1100ms var(--ez-out) 950ms both, p13off 200ms linear 2300ms forwards; }
#p13.play1.cur[data-s="2"] .fan { animation: p13hideS 220ms ease-out both, p13fanInS 600ms var(--ez-out) 2650ms forwards; }
#p13.play1.cur[data-s="2"] .scan { animation: p13scanS 800ms ease-in-out 2700ms both; }
#p13.play1.cur[data-s="2"] .hand { animation: p13hideS 220ms ease-out both, p13handInS 420ms var(--ez-out) 3100ms forwards; }
#p13.play1.cur[data-s="2"] .vf { animation: p13onS 300ms var(--ez-out) 3450ms both; }
#p13.play1.cur[data-s="2"] .sk .ln path { animation: p13drawS 420ms var(--ez-out) 4500ms both; }
#p13.play1.cur[data-s="2"] .sk .jt circle { animation: p13popS 300ms var(--ez-out) 4650ms both; }
#p13.play1.cur[data-s="2"] .sk .tip { animation: p13popS 380ms var(--ez-out) 4800ms both; }
#p13.play1.cur[data-s="2"] .sk .halo { animation: p13popH 380ms var(--ez-out) 4800ms both; }
#p13.play1.cur[data-s="2"] .kA { animation: p13keyBlink 1100ms linear 5640ms both; }
#p13.play1.cur[data-s="2"] .wA circle { animation: p13wave1 800ms var(--ez-out) 5640ms both; }
#p13.play1.cur[data-s="2"] .wA .w2 { animation-delay: 5860ms; }
#p13.play1.cur[data-s="2"] .hand .fA { animation: p13tap1 420ms ease-in-out 5500ms both, p13tap1 420ms ease-in-out 6800ms forwards; }
#p13.play1.cur[data-s="2"] .st .hmv { animation: p13mvS 480ms cubic-bezier(.5, 0, .3, 1) 6250ms backwards; }
#p13.play1.cur[data-s="2"] .kB { animation: p13keyOn 500ms linear 6940ms both; }
#p13.play1.cur[data-s="2"] .wB circle { animation: p13wave1 800ms var(--ez-out) 6940ms both; }
#p13.play1.cur[data-s="2"] .wB .w2 { animation-delay: 7160ms; }

/* S2：每格出现后演一次（只在一步步往前翻时演）；不演的时候直接是演完的样子 */
#p13 .c1 .hand .fA { translate: 0 11px; }
#p13 .c1 .veil { opacity: 1; }
#p13 .c1 .dark { opacity: .2; }
#p13 .c2 .lit.g, #p13 .c3 .lit.g { opacity: .85; }
#p13.play2.cur[data-s="3"] .c1 .hand .fA { animation: p13press 260ms ease-in 600ms both; }
#p13.play2.cur[data-s="3"] .c1 .veil { animation: p13on 500ms linear 950ms both; }
#p13.play2.cur[data-s="3"] .c1 .dark { animation: p13dim 500ms linear 950ms both; }
#p13.play2.cur[data-s="3"] .c1 .mute { animation: p13pop 360ms var(--ez-out) 1250ms both; }
#p13.play2.cur[data-s="3"] .c2 .sl-k { animation: p13slide 700ms var(--ez-out) 2350ms both; }
#p13.play2.cur[data-s="3"] .c2 .sl-f { animation: p13fill 700ms var(--ez-out) 2350ms both; }
#p13.play2.cur[data-s="3"] .c2 .veil { animation: p13off 400ms linear 3050ms both; }
#p13.play2.cur[data-s="3"] .c2 .dark { animation: p13undim 400ms linear 3050ms both; }
#p13.play2.cur[data-s="3"] .c2 .hand .fA { animation: p13tap1 420ms ease-in-out 3350ms both; }
#p13.play2.cur[data-s="3"] .c2 .lit.g { animation: p13keyOn 500ms linear 3480ms both; }
#p13.play2.cur[data-s="3"] .c2 .wv circle { animation: p13wave1 800ms var(--ez-out) 3480ms both; }
#p13.play2.cur[data-s="3"] .c2 .wv .w2 { animation-delay: 3700ms; }
#p13.play2.cur[data-s="3"] .c2 .sk .fA .halo { animation: p13halo1 700ms linear 3400ms both; }
#p13.play2.cur[data-s="3"] .c3 .hand .fA { animation: p13tap1 420ms ease-in-out 4100ms both, p13tap1 420ms ease-in-out 5800ms forwards; }
#p13.play2.cur[data-s="3"] .c3 .lit.r { animation: p13keyBlink 1000ms linear 4240ms both; }
#p13.play2.cur[data-s="3"] .c3 .frm { animation: p13frm 600ms var(--ez-out) 5050ms both; }
#p13.play2.cur[data-s="3"] .c3 .lit.g { animation: p13keyOn 500ms linear 5940ms both; }
#p13.play2.cur[data-s="3"] .c3 .wv circle { animation: p13wave1 800ms var(--ez-out) 5940ms both; }
#p13.play2.cur[data-s="3"] .c3 .wv .w2 { animation-delay: 6160ms; }
`;

  /* ---------- v16 S1 拆三层（用户：「我就想增加一个分层图，每个产品案例都是」）：stack.js 五块层，样子同 P12 S1。老内容包在 .o13 里，这一步淡掉 ----------
     按钮（Piano、单指弹奏（v21 单指版，原来是「双指弹奏」）、喇叭、设置、「按琴键上的字符弹奏」「空格 · 延音」，都是 2.0 截图里有的）｜摄像头画面（扇形视野 + 手的骨架点）｜琴键（2.0 的截图）
     ——括成前端层；交互层：允许摄像头、隔空一点（S2 里演的就是这两下）；数据层，小名字「手的位置」：手上的骨架点 → 映射到琴键（S2 第三问的答案）
     v18（用户：「数据层应该还是音色啥的，和试音盒1是一样的，交互层是操作方式，包括3.0」）：数据层改成「音色」，画法同 P12 S1（一个钢琴音的波形 + 键位 Z→C … M→B）；
     交互层加小名字「操作方式」 */
  const SW13 = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
  const U13 = `<div class="u13"><span class="u13-t">Piano</span>
<span class="u13-dz"><svg viewBox="0 0 24 24" ${SW13} stroke-width="1.8"><path d="M9 11V5a1.6 1.6 0 0 1 3.2 0v5M12.2 10V4a1.6 1.6 0 0 1 3.2 0v6M15.4 10.5V7a1.6 1.6 0 0 1 3.2 0v6.5c0 4-2.8 7-6.8 7h-.8c-2.2 0-3.6-.8-5-2.4L3.6 15a1.6 1.6 0 0 1 2.3-2.2L9 15.5"/></svg>单指弹奏</span>
<span class="u13-ic" style="right:118px"><svg viewBox="0 0 26 26" ${SW13} stroke-width="1.6"><path d="M3 9.8h4.4L13.8 5v16l-6.4-4.8H3z"/><path d="M17.2 8.9a5.8 5.8 0 010 8.2M20.7 5.5a10.1 10.1 0 010 15"/></svg></span>
<span class="u13-ic" style="right:38px"><svg viewBox="0 0 24 24" ${SW13} stroke-width="1.6"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></svg></span>
<span class="u13-h">按琴键上的字符弹奏</span><span class="u13-p"><i></i>空格 · 延音</span></div>`;
  // 一只手的骨架（层内坐标）：手腕 → 掌心 → 五根手指，每节一个点
  const HAND13 = (ox, oy, k) => {
    const P = [[0, 0], [-62, -40], [-92, -92], [-112, -140], [-30, -110], [-34, -176], [-36, -226], [6, -114], [8, -186], [10, -244], [40, -104], [48, -166], [54, -214], [70, -84], [86, -130], [98, -170]];
    const L = [[0, 1, 2, 3], [0, 4, 5, 6], [0, 7, 8, 9], [0, 10, 11, 12], [0, 13, 14, 15], [1, 4, 7, 10, 13]];
    const q = (i) => `${(ox + P[i][0] * k).toFixed(1)} ${(oy + P[i][1] * k).toFixed(1)}`;
    return `<path class="h13-l" d="${L.map((l) => 'M' + l.map(q).join('L')).join('')}"/>${P.map((p, i) => `<circle class="h13-d${i === 9 ? ' h13-tip' : ''}" cx="${(ox + p[0] * k).toFixed(1)}" cy="${(oy + p[1] * k).toFixed(1)}" r="${i === 9 ? 13 : 9}"/>`).join('')}`;
  };
  const CAM13 = `<svg class="c13" viewBox="0 0 1024 640" width="1024" height="640" aria-hidden="true">
<path class="c13-fan" d="M512 46L250 520H774Z"/><rect class="c13-cam" x="452" y="20" width="120" height="52" rx="26"/><circle cx="512" cy="46" r="13" class="c13-lens"/><circle cx="548" cy="46" r="6" class="c13-led"/>
<path class="c13-br" d="M340 170v-40h40M684 170v-40h-40M340 470v40h40M684 470v40h-40"/>
${HAND13(512, 470, 1.25)}</svg>`;
  const IX13 = `<svg class="stk-g" viewBox="0 0 1024 640" width="1024" height="640" aria-hidden="true">
<rect class="sk-ln2 sk-fill" x="96" y="300" width="250" height="150" rx="22"/><rect class="sk-ln2" x="124" y="330" width="120" height="16" rx="8" opacity=".6"/><rect class="sk-ln2" x="124" y="362" width="170" height="16" rx="8" opacity=".4"/>
<rect class="sk-ln sk-fill" x="236" y="392" width="92" height="44" rx="12" style="stroke:var(--yel)"/>${STK.tap(282, 414)}<text x="221" y="590">允许摄像头</text>
<rect class="sk-ln2 sk-fill" x="620" y="470" width="220" height="40" rx="10" opacity=".7"/><rect class="sk-yf" x="706" y="470" width="48" height="40" rx="8"/>
<path class="sk-arc" d="M730 330V454"/><path class="sk-y" d="M712 438l18 20 18-20"/><g class="sk-prs">${STK.hand(676, 226, 112)}</g><text x="730" y="590">隔空一点</text>
</svg>`;
  const MAP13 = [['Z', 'C'], ['X', 'D'], ['C', 'E'], ['V', 'F'], ['B', 'G'], ['N', 'A'], ['M', 'B']];
  const DA13 = `<svg class="stk-g" viewBox="0 0 1024 640" width="1024" height="640" aria-hidden="true">
<path class="sk-ln2" d="M90 346H934" opacity=".35"/><path class="sk-y" d="${STK.wave(90, 934, 346, 74)}" style="stroke-width:6"/>
${MAP13.map(([k, n], i) => `<rect class="sk-ln2 sk-fill" x="${84 + i * 124}" y="452" width="112" height="160" rx="18"/><text class="sk-k sk-s" x="${140 + i * 124}" y="510">${k}</text><text class="sk-k" x="${140 + i * 124}" y="588" style="fill:var(--yel);font-size:68px">${n}</text>`).join('')}
</svg>`;
  const H13_STK = window.STK ? STK.html({
    at: 1, W: 1024, H: 640, s: .46, cx: 540, cy: [264, 376, 466, 578, 698],
    planes: [
      { sub: '按钮', html: U13 },
      { sub: '摄像头画面', html: CAM13 },
      { sub: '琴键', html: `<img class="k13" src="assets/v11/img/shots/piano_v2_camera.png" width="1024" height="640" alt="试音盒 2.0 的琴键" draggable="false">` },
      { sub: '操作方式', cls: 'sk-dots', html: IX13 },
      { sub: '音色', cls: 'sk-solid', html: DA13 },
    ],
    fe: [0, 1, 2], ix: 3, da: 4, first: '先做', then: '再做',
  }) : '';
  const CSS13 = `
/* v16 S1 拆三层：老内容在 .o13 里，这一步淡掉；层里的东西（层内坐标 1024×640） */
#p13 .o13 { position: absolute; inset: 0; transition: opacity 360ms var(--ez); }
#p13[data-s="1"] .o13 { opacity: 0; pointer-events: none; }
#p13 .u13 { position: absolute; inset: 0; color: #f2dfbe; }
#p13 .u13-t { position: absolute; left: 40px; top: 26px; font: italic 400 84px/1 Baskerville, 'Times New Roman', serif; }
#p13 .u13-dz { position: absolute; right: 196px; top: 30px; height: 64px; display: inline-flex; align-items: center; gap: 10px; padding: 0 26px; border-radius: 32px; border: 3px solid var(--yel); font-size: 32px; font-weight: 600; color: #f2dfbe; }
#p13 .u13-dz svg { width: 34px; height: 34px; }
#p13 .u13-ic { position: absolute; top: 36px; width: 52px; height: 52px; }
#p13 .u13-ic svg { width: 100%; height: 100%; }
#p13 .u13-h { position: absolute; left: 40px; bottom: 30px; font-size: 30px; font-weight: 500; opacity: .9; }
#p13 .u13-p { position: absolute; right: 34px; bottom: 22px; height: 56px; display: inline-flex; align-items: center; gap: 12px; padding: 0 24px; border-radius: 28px; border: 2px solid rgba(242, 223, 190, .5); font-size: 28px; }
#p13 .u13-p i { width: 10px; height: 10px; border-radius: 50%; background: #f2dfbe; }
#p13 .c13 { position: absolute; inset: 0; overflow: visible; }
#p13 .c13-fan { fill: rgba(245, 196, 0, .16); stroke: var(--yel); stroke-width: 3; stroke-dasharray: 10 12; }
#p13 .c13-cam { fill: #141416; stroke: rgba(244, 242, 236, .6); stroke-width: 3; }
#p13 .c13-lens { fill: #050506; stroke: rgba(244, 242, 236, .6); stroke-width: 3; }
#p13 .c13-led { fill: var(--yel); }
#p13 .c13-br { fill: none; stroke: var(--yel); stroke-width: 7; stroke-linecap: round; stroke-linejoin: round; }
#p13 .h13-l { fill: none; stroke: var(--paper); stroke-width: 7; stroke-linecap: round; stroke-linejoin: round; }
#p13 .h13-d { fill: var(--yel); stroke: var(--blk); stroke-width: 3; }
#p13 .h13-tip { fill: var(--yel); stroke: var(--paper); stroke-width: 4; }

#p13 .k13 { position: absolute; left: 0; top: 0; display: block; }
`;

  Deck.page({
    id: 'p13', mod: 2, short: '隔空弹奏', title: '试音盒 2.0：隔空弹奏', states: 4, lift: [0, -20, -40, -12], fit: [.9, .88, 1, 1], theme: 'ink',
    steps: ['加摄像头', '拆三层', '三个问题', '怼它改'],
    html: '<div class="o13">' + html + '</div>' + H13_STK, css: css + CSS13,
    mount(root, api) {
      const $ = (s) => root.querySelector(s);
      const scr = $('.scr'), btn = $('.go'), msg = $('.msg');
      api.qr($('.cp'), CAM, 0, '试音盒 2.0');

      /* 打开线上版：联网才把 /camera/ 装进样机；再点一次、点样机上的叉、或离开 S0 就拆掉（摄像头随之关掉） */
      let frame = null;
      const closeLive = () => {
        if (frame) { frame.remove(); frame = null; }
        root.classList.remove('live'); msg.classList.remove('show');
      };
      btn.addEventListener('click', () => {
        if (frame) { closeLive(); return; }
        if (!navigator.onLine) { msg.classList.add('show'); return; }
        msg.classList.remove('show');
        frame = document.createElement('iframe');
        frame.setAttribute('allow', 'camera; microphone; autoplay; fullscreen');
        frame.title = '试音盒 2.0';
        frame.src = CAM;
        scr.appendChild(frame);
        root.classList.add('live');
      });
      $('.wbar .x').addEventListener('click', closeLive);

      /* S1：三个问题依次展开；点哪一问就展开哪一问 */
      const qas = [...root.querySelectorAll('.qa')], nds = [...root.querySelectorAll('.nd')], segs = [...root.querySelectorAll('.seg')];
      let timers = [];
      const clearT = () => { timers.forEach(clearTimeout); timers = []; };
      const setQ = (k) => {
        qas.forEach((el, i) => { el.classList.toggle('seen', i <= k); el.classList.toggle('cur', i === k); });
        nds.forEach((el, i) => { el.classList.toggle('shown', i <= Math.max(k + 1, 0)); el.classList.toggle('lit', k >= 0 && i <= k + 1); });
        segs.forEach((el, i) => el.classList.toggle('lit', i <= k));
      };
      // 光点只在三问都出来以后流（流程线整条亮了才流）
      const flowing = (v) => root.classList.toggle('flowing', v && !api.reduced);
      qas.forEach((el, i) => el.addEventListener('click', () => { clearT(); setQ(i); flowing(i === QS.length - 1); }));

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
          if (s !== 0) closeLive();
          // 只有一步步往前翻时才演一次性的动画；往回翻、直接跳过来都直接是演完的样子（循环照常跑）
          const fwd = !o.instant && o.dir > 0 && !api.reduced;
          root.classList.toggle('intro', s === 0 && fwd);
          root.classList.toggle('play1', s === 2 && fwd);
          root.classList.toggle('play2', s === 3 && fwd);
          clearT();
          flowing(false);
          if (s === 2) {
            if (!fwd) { setQ(QS.length - 1); flowing(true); }
            else {
              setQ(-1); QT.forEach((t, i) => timers.push(setTimeout(() => setQ(i), t)));
              timers.push(setTimeout(() => flowing(true), FLOW_T));
            }
          }
          if (!fwd) settle();
        },
        leave() { closeLive(); clearT(); },
        destroy() { clearT(); },
      };
    },
  });
})();
