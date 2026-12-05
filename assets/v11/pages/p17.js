/* P17 软件和硬件的区别。黑底主题（ink，v12）。
   S0 章节画面（引擎画：黄底整版，不动）。
   S1 一体两面：发光的 App 图标落到一部斜放的线描手机上（深色机身、纸白描边）；屏幕那一层带着图标浮起，和机身分开，两层之间一道黄光；
      停稳后屏幕层和图标一起轻轻上下浮，黄光跟着呼吸。上下两个标签画线出来（纸白线），底部分两行出一句。
   S2 手机缩到顶部正中（两层仍分开），表格浮上来（不用卡：纸白表头线 + 细分隔线，直接排在黑底上）：表头 + 第一行；行旁小动画：代码点阵在飘 / 芯片落下停住。
   S3 第二行（表格底线跟着往下走）；小动画：文件换成新版本 / 小产线「打样」亮黄灯，零件绕回起点重走一遍。
   S4 第三行，字大一号；硬件格三组词带耳朵、芯片、喇叭，软件格带循环箭头，细框圆圈里的黄色线描图标依次弹出（和线索栏胶囊同一套样子）。
   S5 手机退场；第三行的四个图标依次飞到顶部，排成线索栏（Kit4.bar，正式名字，y 150–198，和 P18 S0 接龙），中间一句。
      v20：表头和前两行整块退场，只留第三行的字，表格往上提到那句话下面（原来前两行降到 25%、句子贴着线索栏，太挤）。 */
(() => {
  /* ---------- 斜放的手机：本地坐标 → 等轴投影 ---------- */
  const PW = 232, PH = 464, PR = 38, PT = 20;      // 机身宽、高、圆角、厚度（本地单位）
  const SI = 11, SR = 29, ST = 6;                  // 屏幕那一层：内缩、圆角、厚度
  const K = 0.86, CX = Math.cos(Math.PI / 6) * K, SY = 0.5 * K;
  const P = (x, y) => [CX * (x - y), SY * (x + y)]; // 本地 → 投影（x 轴往右下，y 轴往左下）
  const LIFT = 118;                                // 屏幕浮起的高度（投影坐标）
  const f1 = (n) => n.toFixed(1);
  function ring(x0, y0, w, h, r, n = 14) {
    const pts = [], cs = [[x0 + w - r, y0 + r, -90], [x0 + w - r, y0 + h - r, 0], [x0 + r, y0 + h - r, 90], [x0 + r, y0 + r, 180]];
    cs.forEach(([cx, cy, a0]) => { for (let i = 0; i <= n; i++) { const a = (a0 + 90 * i / n) * Math.PI / 180; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } });
    return pts;
  }
  const poly = (pts, dy = 0) => pts.map((p, i) => `${i ? 'L' : 'M'}${f1(p[0])} ${f1(p[1] + dy)}`).join('') + 'Z';
  // 一块有厚度的板：顶面 + 看得见的侧壁（从最右点沿下沿到最左点，往下挪 t）
  function slab(x0, y0, w, h, r, t, dy = 0) {
    const pr = ring(x0, y0, w, h, r).map(([x, y]) => P(x, y));
    let iR = 0, iL = 0; pr.forEach((p, i) => { if (p[0] > pr[iR][0]) iR = i; if (p[0] < pr[iL][0]) iL = i; });
    const chain = []; for (let i = iR; ; i = (i + 1) % pr.length) { chain.push(pr[i]); if (i === iL) break; }
    const side = `M${f1(pr[iR][0])} ${f1(pr[iR][1] + dy)}` + chain.map((p) => `L${f1(p[0])} ${f1(p[1] + dy + t)}`).join('') + `L${f1(pr[iL][0])} ${f1(pr[iL][1] + dy)}`;
    return { top: poly(pr, dy), side, rx: pr[iR], lx: pr[iL] };
  }
  const body = slab(0, 0, PW, PH, PR, PT);
  const scr = slab(SI, SI, PW - 2 * SI, PH - 2 * SI, SR, ST, -LIFT);
  const inner = poly(ring(SI + 9, SI + 9, PW - 2 * SI - 18, PH - 2 * SI - 18, SR - 8).map(([x, y]) => P(x, y)), -LIFT);
  const hole = poly(ring(SI, SI, PW - 2 * SI, PH - 2 * SI, SR).map(([x, y]) => P(x, y)));
  const glow = poly(ring(SI, SI, PW - 2 * SI, PH - 2 * SI, SR).map(([x, y]) => P(x, y)), -LIFT / 2 + 4);
  const key = (y1, y2) => { const a = P(PW, y1), b = P(PW, y2); return `M${f1(a[0] + 1)} ${f1(a[1] + PT * .5)}L${f1(b[0] + 1)} ${f1(b[1] + PT * .5)}`; };
  const cam = P(PW / 2, 26);
  // App 图标平躺在屏幕中心：120×120 的方块映射到本地 (PW/2±52, PH/2±52)
  const IK = 104 / 120, ix0 = PW / 2 - 52, iy0 = PH / 2 - 52;
  const MAT = `matrix(${(CX * IK).toFixed(4)},${(SY * IK).toFixed(4)},${(-CX * IK).toFixed(4)},${(SY * IK).toFixed(4)},${f1(CX * (ix0 - iy0))},${f1(SY * (ix0 + iy0))})`;
  const sc = P(PW / 2, PH / 2);

  const VB = { x: -372, y: -LIFT - 20, w: 580, h: 300 + LIFT + 64 };
  const OX = 640, OY = 330;                         // S1：投影原点在画布上的位置（机身左上角）
  const LX = OX + Math.max(scr.rx[0], body.rx[0]) + 110;   // 标签文字的左边
  const LBS = { x: OX + scr.rx[0] + 6, y: OY + scr.rx[1] - LIFT }, LBH = { x: OX + body.rx[0] + 6, y: OY + body.rx[1] + PT / 2 };
  // S2：整部手机缩到顶部正中（投影框中心对准 x 800、y 240）
  const BB = { x0: Math.min(body.lx[0], scr.lx[0]), x1: Math.max(body.rx[0], scr.rx[0]), y0: -LIFT, y1: PH * SY + PW * SY + PT };
  // 手机 + 表格这一组在各状态往下挪多少，让整组在 160–860 里居中（S2 只有表头 + 一行，S3 两行，S4 起三行满了不挪）
  const GY = [0, 0, 140, 84];
  const S2K = .36, S2X = 800 - S2K * (BB.x0 + BB.x1) / 2 - OX, S2Y = 240 - S2K * (BB.y0 + BB.y1) / 2 - OY;

  /* ---------- 小动画（线描，黑线 + 黄色点睛） ---------- */
  const SV = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
  const DOTS = [[14, 26], [24, 18], [34, 14], [44, 18], [54, 14], [64, 22], [72, 30], [18, 38], [30, 30], [42, 28], [52, 30], [62, 36], [26, 44], [38, 42], [50, 44], [60, 48], [34, 54], [46, 56]];
  const dotsSvg = `<svg class="an-dots" viewBox="0 0 88 72" width="88" height="72" aria-hidden="true">${DOTS.map(([x, y], i) => `<rect class="${i % 3 ? '' : 'g'}" x="${x - 3}" y="${y - 3}" width="6" height="6" rx="1.5" style="--k:${i}"/>`).join('')}</svg>`;
  const chipSvg = `<svg class="an-chip" viewBox="0 0 150 72" width="150" height="72" aria-hidden="true" ${SV}>
    <path class="base" d="M24 60H126"/>
    <g class="ch"><rect class="cb" x="57" y="30" width="36" height="24" rx="3"/><rect x="67" y="36" width="16" height="12" rx="1.5"/><path d="M63 30v-5M71 30v-5M79 30v-5M87 30v-5M63 54v4M71 54v4M79 54v4M87 54v4"/></g>
    <path class="hit" d="M48 52l-7-4M47 58h-8M102 52l7-4M103 58h8"/></svg>`;
  const fileSvg = `<svg class="an-file" viewBox="10 0 54 72" width="54" height="72" aria-hidden="true" ${SV}>
    <g class="f1"><path d="M20 10h22l12 12v40H20z"/><path d="M42 10v12h12"/><text x="37" y="52" text-anchor="middle">v1</text></g>
    <g class="f2"><path class="fb" d="M20 10h22l12 12v40H20z"/><path d="M42 10v12h12"/><text x="37" y="52" text-anchor="middle">v2</text></g></svg>`;
  const lineSvg = `<svg class="an-line" viewBox="0 0 150 92" width="150" height="92" aria-hidden="true" ${SV}>
    <path class="belt" d="M8 40H142"/>
    <rect x="28" y="24" width="16" height="16" rx="2"/><rect x="67" y="24" width="16" height="16" rx="2"/><rect x="106" y="24" width="16" height="16" rx="2"/>
    <circle class="lamp" cx="75" cy="11" r="5"/>
    <path class="back" d="M70 47C70 60 18 60 14 47"/>
    <rect class="part" x="8" y="31" width="10" height="9" rx="1.5"/>
    <text class="tyl" x="75" y="86" text-anchor="middle">打样</text></svg>`;

  /* ---------- 表格 ---------- */
  const IC = (k, s) => Kit4.icon(k, s);
  const grp = (i, k, word) => `<span class="grp" data-g="${i}" style="--g:${i + 1}"><i class="gi">${IC(k, 32)}</i><span class="gw">${word}</span></span>`;
  const table = `
<div class="tb" data-in="2">
  <div class="tr th"><span>维度</span><span><b class="sw-c">软件</b>（灵魂 / 指令）</span><span><b class="hw-c">硬件</b>（身体 / 载体）</span></div>
  <div class="tr r1" data-in="2" style="--i:3"><span data-at="5:dim"><b>形态</b></span><span data-at="5:dim"><em>看不见、摸不着的代码与规则</em><i class="an">${dotsSvg}</i></span><span data-at="5:dim"><em>看得见、摸得着的实体元件</em><i class="an an-w">${chipSvg}</i></span></div>
  <div class="tr r2" data-in="3"><span data-at="5:dim"><b>修改方式</b></span><span data-at="5:dim"><em>改代码、重新发布，几分钟就变样</em><i class="an">${fileSvg}</i></span><span data-at="5:dim"><em>换零件、改电路，物理成本高</em><i class="an an-w">${lineSvg}</i></span></div>
  <div class="tr r3" data-in="4"><span><b>各自职责</b></span>
    <span><span class="grp" data-g="3" style="--g:0"><i class="gi">${IC('loop', 32)}</i><span class="gw">规定「什么时候做什么」</span></span></span>
    <span><span class="pre">负责「</span>${grp(0, 'ear', '感知')}<span class="dun">、</span>${grp(1, 'chip', '计算')}<span class="dun">、</span>${grp(2, 'spk', '发声、发光')}<span class="pre">」</span></span>
  </div>
  <i class="tb-ft"></i>
</div>`;

  Deck.page({
    id: 'p17', mod: 3, short: '软硬区别', title: '软件和硬件的区别', states: 6, lift: [0, -64, -22, -22, -22, 0], fit: [1, 1, 1, 1, .92, 1], theme: 'ink',
    steps: ['一体两面', '形态', '修改方式', '各自职责', '线索栏'],
    chapter: { no: '三', title: '硬件是什么', sub: '摸得着的那一半' },
    html: `
<div class="phn" aria-hidden="true">
  <svg class="phn-svg" viewBox="${VB.x} ${VB.y} ${VB.w} ${VB.h}" width="${VB.w}" height="${VB.h}">
    <defs><filter id="p17blur" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="7"/></filter></defs>
    <g class="phn-body">
      <path class="side" d="${body.side}"/>
      <path class="top" d="${body.top}"/>
      <path class="key" d="${key(120, 168)}"/><path class="key" d="${key(190, 220)}"/>
      <path class="hole" d="${hole}"/>
      <circle class="cam" cx="${f1(cam[0])}" cy="${f1(cam[1])}" r="5"/>
    </g>
    <g class="phn-light"><path class="lg" d="${glow}" filter="url(#p17blur)"/><path class="ln" d="${glow}"/></g>
    <g class="phn-scr"><g class="flt"><path class="side" d="${scr.side}"/><path class="top" d="${scr.top}"/><path class="in" d="${inner}"/></g></g>
  </svg>
  <div class="phn-app"><div class="flt"><div class="phn-app-i">${Kit4.app(120)}</div></div></div>
</div>
<div class="lab lab-s" data-in="1" data-out="2" style="left:${f1(LBS.x)}px;top:${f1(LBS.y - 22)}px"><i class="lab-ln" style="width:${f1(LX - LBS.x - 28)}px"></i><b class="blk">软件</b>灵魂、指令</div>
<div class="lab lab-h" data-in="1" data-out="2" style="left:${f1(LBH.x)}px;top:${f1(LBH.y - 22)}px"><i class="lab-ln" style="width:${f1(LX - LBH.x - 28)}px"></i><b class="mk">硬件</b>身体、载体</div>
<p class="one" data-in="1" data-out="2">同一个东西，软件和硬件各一半</p>
<p class="one o2" data-in="1" data-out="2">手机是硬件，手机里的 App 是软件</p>
${table}
${Kit4.bar({ names: 'formal', barCls: 'p17bar' })}
<p class="go" data-in="5" style="--i:5">带着这四个词，看看一台真机器的里面</p>`,
    css: `
/* ---------- 手机：深色机身 + 纸白描边（设备不算卡片）；屏幕那一层是墨黑玻璃，纸白描边 ---------- */
#p17 .phn { position: absolute; left: ${OX + VB.x}px; top: ${OY + VB.y}px; width: ${VB.w}px; height: ${VB.h}px; transform-origin: ${-VB.x}px ${-VB.y}px; transition: transform 640ms var(--ez-out), opacity 280ms; }
#p17:not(.s1) .phn { opacity: 0; }
#p17.s2 .phn { transform: translate(${f1(S2X)}px, ${f1(S2Y + GY[2])}px) scale(${S2K}); }
#p17.s3 .phn { transform: translate(${f1(S2X)}px, ${f1(S2Y + GY[3])}px) scale(${S2K}); }
#p17.s4 .phn { transform: translate(${f1(S2X)}px, ${f1(S2Y)}px) scale(${S2K}); }
#p17.s5 .phn { opacity: 0; transform: translate(${f1(S2X)}px, ${f1(S2Y - 40)}px) scale(${S2K}); }
#p17 .phn-svg { position: absolute; left: 0; top: 0; overflow: visible; }
#p17 .phn-body .top { fill: #1C1B1F; stroke: rgba(244, 242, 236, .78); stroke-width: 2.2; stroke-linejoin: round; }
#p17 .phn-body .side { fill: #101013; stroke: rgba(244, 242, 236, .78); stroke-width: 2.2; stroke-linejoin: round; }
#p17 .phn-body .key { stroke: rgba(244, 242, 236, .78); stroke-width: 3.5; stroke-linecap: round; }
#p17 .phn-body .hole { fill: none; stroke: rgba(244, 242, 236, .4); stroke-width: 1.8; stroke-dasharray: 6 7; opacity: 0; transition: opacity 400ms 1500ms; }
#p17 .phn-body .cam { fill: none; stroke: rgba(244, 242, 236, .6); stroke-width: 2; }
#p17 .phn-scr { translate: 0 ${LIFT}px; transition: translate 720ms var(--ez-out) 1250ms; }
#p17 .phn-scr .top { fill: var(--blk); stroke: var(--fg); stroke-width: 2.2; stroke-linejoin: round; }
#p17 .phn-scr .side { fill: #2A2A2F; stroke: var(--fg); stroke-width: 2.2; stroke-linejoin: round; }
#p17 .phn-scr .in { fill: none; stroke: rgba(244, 242, 236, .18); stroke-width: 1.5; }
#p17 .phn-light { opacity: 0; transition: opacity 500ms 1600ms; }
#p17 .phn-light .lg { fill: none; stroke: rgba(245, 196, 0, .85); stroke-width: 12; }
#p17 .phn-light .ln { fill: none; stroke: var(--yel); stroke-width: 2.5; }
#p17.s1 .phn-scr { translate: 0 0; }
#p17.s1 .phn-light, #p17.s1 .phn-body .hole { opacity: 1; }
/* 停稳后：屏幕层和 App 图标一起轻轻上下浮（同一条关键帧，保持同步），两层之间的黄光跟着呼吸 */
#p17.cur.s1:not(.s2) .flt { animation: p17flt 4.2s ease-in-out 2.4s infinite; }
#p17.cur.s1:not(.s2) .phn-light .lg { animation: p17glow 4.2s ease-in-out 2.4s infinite; }
@keyframes p17flt { 0%, 100% { translate: 0 0; } 50% { translate: 0 -9px; } }
@keyframes p17glow { 0%, 100% { opacity: 1; } 50% { opacity: .45; } }
/* App 图标：先在上方直立发光，再平躺落到屏幕上，跟着屏幕浮起 */
#p17 .phn-app { position: absolute; left: ${-VB.x}px; top: ${-VB.y}px; width: 0; height: 0; translate: 0 ${LIFT}px; transition: translate 720ms var(--ez-out) 1250ms; }
#p17.s1 .phn-app { translate: 0 0; }
#p17 .phn-app-i { position: absolute; left: 0; top: 0; width: 120px; height: 120px; transform-origin: 0 0; transform: translate(${f1(sc[0] - 60)}px, -330px); opacity: 0; transition: transform 640ms cubic-bezier(.55,0,.75,.35) 420ms, opacity 240ms; }
#p17 .phn-app-i::before { content: ''; position: absolute; inset: -40px; border-radius: 50%; background: radial-gradient(closest-side, rgba(245,196,0,.55), transparent); transition: opacity 400ms 700ms; }
#p17.s1 .phn-app-i { opacity: 1; transform: translate(0px, ${-LIFT}px) ${MAT}; }
#p17.s1 .phn-app-i::before { opacity: 0; }
#p17 .phn-app-i svg { position: relative; display: block; }
/* 标签：纸白线 + 圆点，从各自那一层的最右点画出来。软件 = 黄框黄字，硬件 = 黄底墨黑字 */
#p17 .lab { position: absolute; display: flex; align-items: center; height: 44px; font-size: 34px; line-height: 1; font-weight: 600; white-space: nowrap; color: var(--fg); -webkit-text-stroke: .012em currentColor; }
#p17 .lab-ln { flex: none; height: 2.5px; margin-right: 28px; background: var(--rule); position: relative; transform-origin: 0 50%; transition: scale 520ms var(--ez-out); transition-delay: inherit; }
#p17 .lab-ln::before, #p17 .lab-ln::after { content: ''; position: absolute; top: -4.5px; width: 11px; height: 11px; border-radius: 50%; background: var(--rule); }
#p17 .lab-ln::before { left: -5px; } #p17 .lab-ln::after { right: -5px; }
#p17 .lab:not(.on) { translate: 0 0 !important; }
#p17 .lab:not(.on) .lab-ln { scale: 0 1; }
#p17 .lab b { font-weight: 600; padding: 2px 10px 4px; margin-right: 16px; border-radius: 6px; }
#p17 .lab b.blk { background: transparent; color: var(--yel); box-shadow: inset 0 0 0 1.5px var(--yel); -webkit-text-stroke: 0; }
#p17 .lab b.mk { background: var(--yel); color: var(--blk); }
#p17 .lab-s { transition-delay: 1950ms; } #p17 .lab-h { transition-delay: 2100ms; }
#p17 .one { position: absolute; left: 0; right: 0; top: 694px; margin: 0; text-align: center; font-size: 32px; line-height: 1.3; font-weight: 600; -webkit-text-stroke: .012em currentColor; transition-delay: 2300ms; }
#p17 .one.o2 { top: 744px; transition-delay: 2480ms; }
/* S2 往后：标签和底部两句立刻退场（不带 S1 的入场延迟） */
#p17 .lab[data-out].off, #p17 .one[data-out].off { transition-delay: 0s; }
#p17.back .lab, #p17.back .one, #p17.back .phn-app-i, #p17.back .phn-scr, #p17.back .phn-app, #p17.back .phn-light, #p17.back .phn-body .hole { transition-delay: 0s !important; }

/* ---------- 表格：不用卡，直接排在黑底上。表头下一道纸白粗线，行之间细分隔线；表格底线跟着行往下走（只动 translate） ---------- */
#p17 .tb { position: absolute; left: 76px; top: 340px; width: 1440px; transition-duration: 620ms; transition-timing-function: var(--ez-out); }
#p17 .tb:not(.on) { translate: 0 ${GY[2] + 70}px !important; rotate: -1.5deg; }
#p17.s2 .tb { translate: 0 ${GY[2]}px; }
#p17.s3 .tb { translate: 0 ${GY[3]}px; }
#p17.s4 .tb { translate: 0 0; }
/* v20（用户：「最后的动效之后，太拥挤了」）：S5 表头和前两行整块退场，只留第三行的字，整张表往上提到句子下面；句子离线索栏远一点 */
#p17.s5 .tb { translate: 0 -120px; }
#p17 .th, #p17 .r1, #p17 .r2 { transition: opacity 360ms var(--ez); }
#p17.s5 .th, #p17.s5 .r1, #p17.s5 .r2 { opacity: 0 !important; pointer-events: none; }
#p17.s5 .r3 { border-top-color: var(--rule); }
#p17 .tr { position: relative; display: grid; grid-template-columns: 196px 604px 640px; align-items: stretch; }
#p17 .tr > span { position: relative; display: flex; align-items: center; padding: 0 14px 0 28px; }
#p17 .tr > span + span { border-left: 1px solid var(--line); }
#p17 .r2, #p17 .r3 { border-top: 1px solid var(--line-2); }
#p17 .th { height: 62px; border-bottom: 2.5px solid var(--rule); color: var(--fg-2); font-size: 30px; font-weight: 600; }
#p17 .th > span + span { border-left-color: transparent; }
#p17 .th b { font-weight: 600; margin-right: 4px; }
#p17 .th .sw-c { color: var(--yel); }
#p17 .th .hw-c { color: var(--fg); }
#p17 .r1, #p17 .r2 { height: 116px; font-size: 30px; line-height: 1.3; color: var(--fg); }
/* 维度名：黑底上的记号笔 = 字下面一道黄色粗下划线 */
#p17 .tr > span:first-child b { font-weight: 600; white-space: nowrap; background: linear-gradient(transparent 82%, var(--yel) 82%, var(--yel) 96%, transparent 96%); padding: 0 4px; -webkit-text-stroke: .012em currentColor; }
#p17 .tr em { font-style: normal; white-space: nowrap; }
#p17 .an { position: absolute; right: 14px; top: 50%; transform: translateY(-50%); display: flex; color: var(--fg); font-style: normal; }
#p17 .r3 { height: 150px; font-size: 34px; line-height: 1.2; font-weight: 600; }
#p17 .r3 > span { align-items: flex-end; padding-bottom: 28px; }
#p17 .r3 > span:first-child { align-items: center; padding-bottom: 0; }
#p17 .r3 .grp { position: relative; display: inline-flex; flex-direction: column; align-items: center; }
#p17 .r3 span[data-g="3"] { align-items: flex-start; }
#p17 .r3 .gi { display: flex; align-items: center; justify-content: center; box-sizing: border-box; width: 52px; height: 52px; margin-bottom: 10px; border-radius: 50%; border: 1.5px solid var(--line-2); background: var(--blk); color: var(--yel); font-style: normal; box-shadow: 0 0 16px rgba(245, 196, 0, .16); }
#p17 .r3 .gw, #p17 .r3 .pre, #p17 .r3 .dun { white-space: nowrap; transition: translate 520ms var(--ez-out); }
#p17 .r3 .gi { transition: opacity 300ms var(--ez), scale 360ms cubic-bezier(.3,1.5,.5,1); transition-delay: calc(260ms + var(--g) * 110ms); }
#p17 .r3:not(.on) .gi { opacity: 0; scale: .4; }
/* S5：图标飞走了，字往上挪到行中间 */
#p17.s5 .r3 .gi { opacity: 0; scale: .6; transition-delay: calc(120ms + var(--g) * 90ms); }
#p17.s5 .r3 .gw, #p17.s5 .r3 .pre, #p17.s5 .r3 .dun { translate: 0 -30px; }
#p17.back .r3 .gi { transition-delay: 0s; }
#p17 .tb-ft { position: absolute; z-index: 2; left: 0; right: 0; top: 444px; height: 0; border-top: 2.5px solid var(--rule); transition: translate 560ms var(--ez-out); }
#p17:not(.s3) .tb-ft { translate: 0 -266px; }
#p17.s3:not(.s4) .tb-ft { translate: 0 -150px; }

/* 小动画（只动 transform / opacity）。一次性的动画只在往前翻进这个状态时播（.anim），直接打开或倒回来时停在最后一帧 */
#p17 .an-dots rect { fill: var(--fg); opacity: .5; }
#p17 .an-dots rect.g { fill: var(--yel); opacity: 1; }
#p17.cur .an-dots rect { animation: p17float 2.6s ease-in-out infinite; animation-delay: calc(var(--k) * -190ms); }
#p17.cur.s5 .an-dots rect { animation: none; }
@keyframes p17float { 0%, 100% { translate: 0 0; } 50% { translate: 0 -4px; opacity: .3; } }
#p17 .an-chip .base { color: var(--mute); }
#p17 .an-chip .ch { color: var(--fg); }
#p17 .an-chip .cb { fill: var(--yel); }
#p17 .an-chip .hit { color: var(--yel); opacity: 0; }
#p17.anim[data-s="2"] .an-chip .ch { animation: p17drop 620ms cubic-bezier(.55,0,1,.45) 760ms both; }
#p17.anim[data-s="2"] .an-chip .hit { animation: p17hit 520ms ease-out 1300ms both; }
@keyframes p17drop { 0% { translate: 0 -46px; opacity: 0; } 15% { opacity: 1; } 88% { translate: 0 0; } 94% { translate: 0 -3px; } 100% { translate: 0 0; opacity: 1; } }
@keyframes p17hit { 0% { opacity: 0; scale: .6; } 30% { opacity: 1; } 100% { opacity: 0; scale: 1.15; } }
#p17 .an-file text { font: 700 20px/1 var(--k-latin); fill: currentColor; stroke: none; }
#p17 .an-file .f1 { opacity: 0; color: var(--mute); }
#p17 .an-file .f2 { color: var(--yel); }
#p17 .an-file .fb { fill: var(--yel); }
#p17 .an-file .f2 text { fill: var(--blk); }
#p17.anim[data-s="3"] .an-file .f1 { animation: p17out 360ms var(--ez) 800ms both; }
#p17.anim[data-s="3"] .an-file .f2 { animation: p17in 420ms var(--ez) 920ms both; }
@keyframes p17out { from { opacity: 1; translate: 0 0; } to { opacity: 0; translate: 0 -10px; } }
@keyframes p17in { from { opacity: 0; translate: 0 12px; } to { opacity: 1; translate: 0 0; } }
#p17 .an-line .belt { color: var(--mute); }
#p17 .an-line { color: var(--fg); }
#p17 .an-line .lamp { color: var(--yel); fill: var(--yel); opacity: .2; }
#p17 .an-line .back { color: var(--yel); stroke-dasharray: 4 5; opacity: 0; }
#p17 .an-line .part { fill: var(--fg); translate: 124px 0; }
#p17 .an-line .tyl { font: 600 20px/1 var(--k-cjk); fill: var(--fg-2); stroke: none; }
#p17.anim[data-s="3"] .an-line .part { animation: p17part 2800ms linear 600ms both; }
#p17.anim[data-s="3"] .an-line .lamp { animation: p17lamp 2800ms linear 600ms both; }
#p17.anim[data-s="3"] .an-line .back { animation: p17back 2800ms linear 600ms both; }
@keyframes p17part { 0% { translate: 0 0; } 14% { translate: 23px 0; } 20% { translate: 23px 0; } 32% { translate: 62px 0; } 44% { translate: 62px 0; } 49% { translate: 58px 12px; } 58% { translate: 4px 12px; } 62% { translate: 0 0; } 70% { translate: 23px 0; } 78% { translate: 62px 0; } 88% { translate: 101px 0; } 100% { translate: 124px 0; } }
@keyframes p17lamp { 0%, 34% { opacity: .2; } 36%, 60% { opacity: 1; } 64%, 100% { opacity: .2; } }
@keyframes p17back { 0%, 44% { opacity: 0; } 48%, 60% { opacity: 1; } 66%, 100% { opacity: 0; } }

/* ---------- S5：线索栏 ---------- */
#p17 .p17bar { opacity: 0; pointer-events: none; }
#p17.s5 .p17bar { opacity: 1; }
#p17 .go { position: absolute; left: 0; right: 0; top: 396px; margin: 0; text-align: center; font-size: 34px; line-height: 1.3; font-weight: 600; -webkit-text-stroke: .012em currentColor; }
`,
    mount(root, api) {
      const $$ = (s) => [...root.querySelectorAll(s)];
      const items = $$('.p17bar .k4'), srcs = [0, 1, 2, 3].map((i) => root.querySelector(`.r3 .grp[data-g="${i}"] .gi`));
      // 线索栏的四个胶囊从第三行的四个图标那里起飞：从图标大小长成胶囊，走浅弧线，依次错开 90ms
      function liftOff() {
        items.forEach((el, i) => {
          const a = api.pos(srcs[i]), b = api.pos(el); if (!a.w || !b.w) return;
          const sx = a.w / b.w, sy = a.h / b.h, x0 = a.x - b.x, y0 = a.y - b.y;   // 先压成图标那么大的一团，再边飞边展开成胶囊
          el.animate([
            { transformOrigin: '0 0', transform: `translate(${x0}px,${y0}px) scale(${sx},${sy})`, opacity: 0 },
            { transformOrigin: '0 0', transform: `translate(${x0}px,${y0}px) scale(${sx},${sy})`, opacity: 1, offset: .08 },
            { transformOrigin: '0 0', transform: `translate(${x0 * .4}px,${y0 * .4 - 60}px) scale(${(sx + 2) / 3},1)`, opacity: 1, offset: .55 },
            { transformOrigin: '0 0', transform: 'none', opacity: 1 },
          ], { duration: 760, delay: 160 + i * 90, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
        });
      }
      return {
        on(s, o) {
          const fwd = o.dir > 0 && !o.instant && !api.reduced;
          root.classList.toggle('anim', fwd);   // 一次性小动画只在往前翻时播
          if (s === 5 && fwd) liftOff();
        },
      };
    },
  });
})();
