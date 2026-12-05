/* P19 什么是嵌入式：四件套。黑底主题（ink，v12）。
   S0 = P18 S9：同一份线描图（window.F18）、同一段字，观察卡和字的位置都从 F18.S9 取，接龙无缝。
   S1 线描图缩到左边；右边定义句是这一屏唯一的主卡（纸色底、黄投影），下面三块深灰面板逐个出来：
      空调 28→26 / 洗衣机滚筒转一圈 / 智能插座灯亮一下；停在这一屏时，冷风、滚筒、指示灯一直轻轻动。
   S2–S5 四件套：线索栏那一组亮起（v19 起线索栏全程是正式名字，不再变字）；右边一块深灰面板（负责什么 + 例子），主控那块是黄框、柔光慢慢呼吸；
      面板下「Moji 里」标签，一条黄线连到左边线描图上圈出来的零件（线描图其余部分降暗）。S3 线和圈粗一号；S5 循环图光点一直转 + 动手。
   S6 全家福（Kit4.flow）：光点沿线一圈一圈地跑，圆屏出笑脸；底部一句。
   S7 常见主控：Kit4.flow final + 线索栏收尾样子 = P21 S0（v19 原 P20 删了）。这一屏不加字：别的降暗，主控聚焦，八个常见主控的名字散在四周。 */
(() => {
  const F = window.F18;
  const r1 = (n) => Math.round(n * 10) / 10;
  const V0 = { x: F.S9.x, y: F.S9.y, s: F.S9.k };  // S0：和 P18 S9 一样（卡 660–1528 按右上角缩到 .8，再往下挪）
  const V1 = { x: 96, y: 346, s: .62 };            // S1–S5：缩到左边
  const kc = F.KK * V1.s;                          // 照片 1 个单位 → 画布像素（S1–S5）
  const cx = (x) => r1(V1.x + V1.s * (F.BW + F.lx(x))), cy = (y) => r1(V1.y + V1.s * (F.BW + F.ly(y)));
  const poly = (a) => 'M' + a.map((p) => p.join(' ')).join('L') + 'Z';
  const grow = (a, k) => { const c = a.reduce((s, p) => [s[0] + p[0] / a.length, s[1] + p[1] / a.length], [0, 0]); return a.map(([x, y]) => [r1(c[0] + (x - c[0]) * k), r1(c[1] + (y - c[1]) * k)]); };
  const circ = (c, r) => `M${r1(c[0] - r)} ${c[1]}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  const P = F.P, SH = grow(F.SHD, 1.04), SHC = grow(F.SHD, 1);
  const shC = SHC.reduce((s, p) => [s[0] + p[0] / 4, s[1] + p[1] / 4], [0, 0]);

  /* ---------- 四件套的面板 ---------- */
  const L = 'fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';
  const I48 = (b, c = '') => `<svg class="ti-s ${c}" viewBox="0 0 48 48" width="44" height="44" ${L}>${b}</svg>`;
  const EX = {
    thermo: I48('<path d="M20 30.5V10a4 4 0 0 1 8 0v20.5a8 8 0 1 1-8 0z"/><path d="M24 17v14"/><path d="M33 12h4M33 18h4M33 24h4"/>'),
    mic: I48('<rect x="18" y="5" width="12" height="23" rx="6"/><path d="M12 22a12 12 0 0 0 24 0"/><path d="M24 34v8M17 42h14"/>'),
    cam: I48('<rect x="5" y="14" width="28" height="21" rx="4"/><circle cx="19" cy="24.5" r="6"/><path d="M33 21l9-5v17l-9-5z"/>'),
    motor: I48('<circle cx="22" cy="24" r="15"/><g class="rot"><path d="M22 13v22M11 24h22"/><circle cx="22" cy="24" r="3.5"/></g><path d="M37 24h6"/>', 'mo'),
    heat: I48('<rect class="hot" x="7" y="11" width="34" height="24" rx="3"/><rect x="7" y="11" width="34" height="24" rx="3"/><path d="M12 29V17l5 12 5-12 5 12 5-12 4 12"/><path d="M14 35v6M34 35v6"/>', 'ht'),
    spk: I48('<path d="M8 19h7l10-8v26l-10-8H8z"/><path class="w1" d="M31 18.5a8 8 0 0 1 0 11"/><path class="w2" d="M35.5 13.5a14.5 14.5 0 0 1 0 21"/>', 'sp'),
  };
  // 循环图：一个圈，四站「听 → 想 → 说 → 再听」，光点一直转
  const LC = 110, LR = 80;
  const at = (deg, r = LR) => [r1(LC + r * Math.sin(deg * Math.PI / 180)), r1(LC - r * Math.cos(deg * Math.PI / 180))];
  const chev = (deg) => { const [x, y] = at(deg); return `<path d="M-6 -7L3 0L-6 7" transform="translate(${x} ${y}) rotate(${deg})"/>`; };
  const loopSvg = `<svg class="lpd" viewBox="0 0 220 220" width="220" height="220" aria-hidden="true">
    <circle class="lpd-c" cx="${LC}" cy="${LC}" r="${LR}"/>${[45, 135, 225, 315].map(chev).join('')}
    <g class="lpd-run"><circle class="lpd-dot" cx="${LC}" cy="${LC - LR}" r="9"/></g>
    ${[['听', 0], ['想', 90], ['说', 180], ['再听', 270]].map(([t, d]) => { const [x, y] = at(d); return `<g class="lpd-st" transform="translate(${x} ${y})"><rect x="${-(t.length * 11 + 12)}" y="-17" width="${t.length * 22 + 24}" height="34" rx="17"/><text y="7.5">${t}</text></g>`; }).join('')}
  </svg>`;
  const GC = [
    { k: 'ear', name: '传感器 Sensor', role: '负责感知', h: 316, tiles: [['温度传感器', EX.thermo], ['麦克风', EX.mic], ['摄像头', EX.cam]], moji: '麦克风、BOOT 键' },
    { k: 'chip', name: '主控 Controller', role: '负责计算和判断', h: 298, names: Kit4.NAMES.map((m) => m.t), moji: 'ESP32-C5' },
    { k: 'spk', name: '执行器 Actuator', role: '负责动手', h: 316, tiles: [['电机', EX.motor], ['加热片', EX.heat], ['喇叭', EX.spk]], moji: '圆屏、喇叭、指示灯' },
    { k: 'loop', name: '固件 Firmware', role: '规定干什么', h: 414, loop: true, moji: '我们写进去的逻辑' },
  ];
  const CT = 346, CL = 740, XF = 690;              // 面板顶（和左边线描卡的顶对齐：V1.y）、面板左、连线拐弯的 x
  const yl = GC.map((g) => CT + g.h + 36 + 24);    // 「Moji 里」标签的中线
  const cardHTML = GC.map((g, i) => {
    const s = i + 2;
    let body = '';
    if (g.tiles) body = `<div class="tiles">${g.tiles.map(([t, ic], j) => `<div class="tile" style="--j:${j}"><i class="ti">${ic}</i><b>${t}</b></div>`).join('')}</div>`;
    if (g.names) body = `<div class="pills">${g.names.map((t, j) => `<b class="pl" style="--j:${j}">${t}</b>`).join('')}</div>`;
    if (g.loop) body = `<div class="lpw">${loopSvg}<div class="lpt"><p class="lp1">固件就是一个永远不停的循环</p><p class="lp2">一直等，等到有事就做</p><p class="lp3">写成代码，就是固件里一直转的那一圈（<code>loop</code>）</p></div></div>`;
    return `<div class="gc${i === 1 ? ' fat' : ''}" data-in="${s}" data-out="${s + 1}" style="height:${g.h}px">
      <div class="gc-h"><i class="gc-n">0${i + 1}</i><b class="gc-name">${g.name}</b><i class="gc-k">${Kit4.icon(g.k, 30)}</i></div>
      <p class="gc-r">${g.role}</p>${body}</div>
    <div class="mj" data-in="${s}" data-out="${s + 1}" style="--i:9;top:${yl[i] - 24}px"><i>Moji 里</i>${g.moji}</div>`;
  }).join('');

  /* ---------- 线描图上的圈（照片坐标，跟着观察卡缩放）和面板下的连线（画布坐标） ---------- */
  const RING = [
    [circ(P.mic, 30), circ(P.boot, 40)],
    [poly(SH)],
    [circ(P.jst, 54), circ(P.led, 20)],
    [poly(SH)],
  ];
  const ringSvg = RING.map((ds, i) => ds.map((d) => `<path class="draw rk${i === 1 ? ' fat' : ''}" data-in="${i + 2}" data-out="${i + 3}" pathLength="1" d="${d}"/><path class="draw ry${i === 1 ? ' fat' : ''}" data-in="${i + 2}" data-out="${i + 3}" pathLength="1" d="${d}"/>`).join('')).join('');
  const ends = [
    [[cx(P.mic[0]) + 30 * kc + 3, cy(P.mic[1])], [cx(P.boot[0]) + 40 * kc + 3, cy(P.boot[1])]],
    [[cx(SH[1][0]) + 6, cy(SH[1][1])]],
    [[cx(P.jst[0]) + 54 * kc + 3, cy(P.jst[1])], [cx(P.led[0]) + 20 * kc + 3, cy(P.led[1])]],
    [[cx(shC[0]) + 22, cy(shC[1])]],
  ].map((e) => e.map(([x, y]) => [r1(x), r1(y)]));
  const route = (i) => {
    const y0 = yl[i], e = ends[i], ys = e.map((p) => p[1]).concat(y0);
    return `M${CL} ${y0}H${XF}` + (e.length > 1 ? `M${XF} ${Math.min(...ys)}V${Math.max(...ys)}` : `V${e[0][1]}`) + e.map(([x, y]) => `M${XF} ${y}H${x}`).join('');
  };
  const connSvg = GC.map((g, i) => {
    const s = i + 2, d = route(i), f = i === 1 ? ' fat' : '';
    return `<path class="draw ck${f}" data-in="${s}" data-out="${s + 1}" style="--i:6" pathLength="1" d="${d}"/><path class="draw cy${f}" data-in="${s}" data-out="${s + 1}" style="--i:6" pathLength="1" d="${d}"/>` +
      ends[i].concat([[CL, yl[i]]]).map(([x, y]) => `<circle class="cd${f}" data-in="${s}" data-out="${s + 1}" style="--i:11" cx="${x}" cy="${y}" r="${i === 1 ? 7.5 : 6.5}"/>`).join('');
  }).join('');

  /* ---------- S1 三个例子：深灰面板，纸白线描，黄色点睛 ---------- */
  const DT = 332, DH = 102, ET = DT + DH + 40;     // 定义主卡的顶、高；例子面板的顶
  const I120 = (b, c) => `<svg class="ec-s ${c}" viewBox="0 0 120 90" width="120" height="90" ${L}>${b}</svg>`;
  const EC = [
    { t: '空调', d: '只管控温 <span class="nm"><b class="a">28</b><b class="b">26</b></span>°', ic: I120('<rect x="10" y="10" width="100" height="36" rx="8"/><path d="M20 38h80"/><rect x="80" y="18" width="20" height="11" rx="2"/><path class="air" d="M34 56c5 6-5 10 0 18M60 56c5 6-5 10 0 18M86 56c5 6-5 10 0 18"/>', 'e-ac') },
    { t: '洗衣机', d: '只管洗衣', ic: I120('<rect x="32" y="3" width="56" height="84" rx="8"/><path d="M32 19h56"/><circle cx="42" cy="11" r="2.5"/><circle cx="60" cy="53" r="21"/><g class="drum"><circle cx="60" cy="53" r="12"/><path d="M60 41v7M51 60l5-4M69 60l-5-4"/></g>', 'e-wm') },
    { t: '智能插座', d: '只管通断', ic: I120('<rect x="36" y="6" width="48" height="62" rx="12"/><path d="M52 22v12M68 22v12"/><circle class="led" cx="60" cy="52" r="5.5"/><path d="M60 68v16"/>', 'e-pg') },
  ];
  const exHTML = EC.map((c, i) => `<div class="ec" data-in="1" data-out="2" style="--i:${5 + i * 4};left:${CL + i * 270}px"><i class="ec-i">${c.ic}</i><b class="ec-t">${c.t}</b><span class="ec-d">${c.d}</span></div>`).join('');

  const BAR = Kit4.bar({ names: 'formal', at: ['0:done 2-2:lit', '0:done 3-3:lit 7:lit2', '0:done 4-4:lit', '0:done 5-5:lit'] });
  const lpX = F.lx(shC[0]), lpY = F.ly(shC[1]);

  Deck.page({
    id: 'p19', mod: 3, short: '嵌入式', title: '什么是嵌入式：四件套', states: 8, chain: true, theme: 'ink',
    steps: ['线描图', '定义', '传感器', '主控', '执行器', '固件', '全家福', '常见主控'],
    html: `
${BAR}
<i class="dot6" aria-hidden="true"></i>
${Kit4.flow({ in: 6, at: '7:final' })}

<div class="vw">
  <svg class="va" viewBox="${F.CX0} ${F.CY0} ${r1(F.CW)} ${r1(F.CH)}" preserveAspectRatio="none" aria-hidden="true">${F.lineArt()}</svg>
  <svg class="hl" viewBox="${F.CX0} ${F.CY0} ${r1(F.CW)} ${r1(F.CH)}" preserveAspectRatio="none" aria-hidden="true">${ringSvg}</svg>
  <div class="la-tags">${F.tagsHTML()}</div>
  <i class="lp" data-in="5" data-out="6" style="--i:4;left:${r1(lpX)}px;top:${r1(lpY)}px">${Kit4.icon('loop', 40)}</i>
</div>

<div class="l9" data-out="1">
  <p class="s9a">往里一看：没有 Windows，也没有手机桌面</p>
  <p class="s9a">只有一块指甲盖大的芯片，带着麦克风、喇叭和屏幕</p>
  <i class="s9r"></i>
  <p class="s9b">这种藏在设备里、专门干一件事的<br>小计算机系统，叫<b class="stp">嵌入式</b></p>
</div>

<p class="def" data-in="1" data-out="2" style="--i:2">藏在设备里、专门干一件事的计算机系统</p>
${exHTML}

<svg class="cn" viewBox="0 0 1600 900" aria-hidden="true">${connSvg}</svg>
${cardHTML}

<p class="cap" data-in="6" data-out="7" style="--i:14">你对它说一句话，它就走了这一圈</p>`,
    css: `
/* ---------- 观察卡：S0 在右边（= P18 S9），S1–S5 缩到左边，S6 收起。深灰块 + 细框，和 P18 同一个样子 ---------- */
#p19 .vw { position: absolute; left: 0; top: 0; width: ${F.VW}px; height: ${F.VH}px; box-sizing: border-box; border: ${F.BW}px solid rgba(244, 242, 236, .22); border-radius: 22px; background: var(--panel); overflow: hidden; transform-origin: 0 0; transform: translate(${V0.x}px, ${V0.y}px) scale(${V0.s}); transition: transform 760ms var(--ez-out), opacity 360ms var(--ez); }
#p19.s1 .vw { transform: translate(${V1.x}px, ${V1.y}px) scale(${V1.s}); }
#p19.s6 .vw { opacity: 0; transform: translate(${V1.x}px, ${V1.y + 60}px) scale(.5); }
#p19 .va, #p19 .hl { position: absolute; left: 0; top: 0; width: ${F.IW}px; height: ${F.IH}px; }
#p19 .va { transition: opacity 500ms var(--ez); }
#p19.s2 .va { opacity: .32; }
#p19 .va path { fill: none; stroke: var(--yel); stroke-width: 1.5; stroke-linejoin: round; stroke-linecap: round; vector-effect: non-scaling-stroke; }
#p19 .va .la-b { stroke-width: 2.2; }
#p19 .va .la-t, #p19 .va .la-i { opacity: .5; }
#p19 .va .la-x { stroke-dasharray: 6 6; opacity: .6; }
#p19 .va .la-m { opacity: .75; }
#p19 .la-tags { position: absolute; inset: 0; pointer-events: none; }
#p19 .la-n { position: absolute; translate: -50% -50%; box-sizing: border-box; height: 34px; padding: 0 9px; border-radius: 6px; border: 1.5px solid var(--yel); background: var(--panel); color: var(--yel); font: 700 25px/31px var(--k-mono); transition: opacity 260ms, scale 300ms var(--ez); }
#p19.s1 .la-n { opacity: 0; scale: .6; }
#p19 .hl path { fill: none; stroke-linecap: round; stroke-linejoin: round; }
#p19 .hl .rk { stroke: var(--panel); stroke-width: 9; }
#p19 .hl .ry { stroke: var(--yel); stroke-width: 5; }
#p19 .hl .rk.fat { stroke-width: 13; } #p19 .hl .ry.fat { stroke-width: 8; }
#p19 .hl .draw { transition-delay: 300ms; }
#p19 .lp { position: absolute; width: 64px; height: 64px; translate: -50% -50%; border-radius: 50%; background: var(--yel); border: 3px solid var(--blk); box-shadow: 0 0 26px rgba(245, 196, 0, .55); display: flex; align-items: center; justify-content: center; color: var(--blk); font-style: normal; }
#p19 .lp:not(.on) { translate: -50% -50% !important; scale: .4; }
#p19.cur[data-s="5"] .lp svg { animation: p19spin 3.2s linear infinite; }
@keyframes p19spin { to { rotate: 360deg; } }

/* ---------- S0：和 P18 S9 同一套字（数值照抄 p18.js） ---------- */
#p19 .l9 { position: absolute; left: 96px; top: ${F.S9.top}px; width: 700px; }
#p19 .s9a { margin: 0 0 14px; font-size: 28px; line-height: 1.45; color: var(--fg-2); font-weight: 500; }
#p19 .s9r { display: block; width: 96px; height: 5px; margin: 34px 0 30px; background: var(--rule); }
#p19 .s9b { margin: 0; font-size: 38px; line-height: 1.5; font-weight: 600; -webkit-text-stroke: .014em currentColor; }
#p19 .stp { display: inline-block; margin: 0 12px 0 10px; padding: 0 14px 4px; border-radius: 10px; background: var(--yel); color: var(--blk); outline: 2px solid var(--yel); outline-offset: 4px; font-size: 50px; line-height: 1.25; rotate: -4deg; -webkit-text-stroke: .02em currentColor; }

/* ---------- S1：定义句 = 这一屏唯一的主卡；下面三个例子是深灰面板 ---------- */
#p19 .def { position: absolute; left: ${CL}px; top: ${DT}px; width: 788px; height: ${DH}px; margin: 0; box-sizing: border-box; display: flex; align-items: center; padding: 0 34px; border-radius: 20px; background: var(--card); color: var(--card-fg); box-shadow: var(--card-shadow); font-size: 38px; line-height: 1.3; font-weight: 600; -webkit-text-stroke: .014em currentColor; white-space: nowrap; }
#p19 .ec { position: absolute; top: ${ET}px; width: 248px; height: 232px; box-sizing: border-box; padding: 18px 20px 20px; border: 1px solid var(--line-2); border-radius: 18px; background: var(--panel); box-shadow: inset 0 0 30px rgba(244, 242, 236, .04); display: flex; flex-direction: column; align-items: center; transition-duration: 520ms; transition-timing-function: var(--ez-out); }
#p19 .ec:not(.on) { translate: 0 40px !important; rotate: 3deg; }
#p19 .ec.off { translate: 0 -20px !important; rotate: 0deg; }
#p19 .ec-i { display: block; height: 90px; color: var(--fg); font-style: normal; }
#p19 .ec-t { margin-top: 14px; font-size: 30px; line-height: 1.25; font-weight: 600; }
#p19 .ec-d { margin-top: 6px; font-size: 28px; line-height: 1.35; color: var(--fg-2); white-space: nowrap; }
#p19 .nm { display: inline-grid; font-family: var(--k-latin); font-weight: 600; color: var(--fg); }
#p19 .nm b { grid-area: 1 / 1; font-weight: inherit; }
#p19 .nm .a { opacity: 0; }
#p19 .ec-s .air { color: var(--yel); }
#p19 .ec-s .led { fill: none; color: var(--yel); }
#p19 .ec-s .drum, #p19 .ti-s .rot { transform-box: fill-box; transform-origin: center; }
#p19 .ec-s .drum { color: var(--yel); }
#p19.anim[data-s="1"] .nm .a { animation: p19n1 900ms var(--ez) 1300ms both; }
#p19.anim[data-s="1"] .nm .b { animation: p19n2 900ms var(--ez) 1300ms both; }
@keyframes p19n1 { 0%, 55% { opacity: 1; translate: 0 0; } 100% { opacity: 0; translate: 0 -14px; } }
@keyframes p19n2 { 0%, 50% { opacity: 0; translate: 0 14px; } 100% { opacity: 1; translate: 0 0; } }
/* 停在 S1：冷风一直往下飘，滚筒慢慢转，指示灯一闪一闪（往前翻进来时先播一次性的那一下） */
#p19.cur[data-s="1"] .e-ac .air { animation: p19air 2.4s ease-in-out infinite; }
@keyframes p19air { 0%, 100% { opacity: .35; translate: 0 -3px; } 50% { opacity: 1; translate: 0 3px; } }
#p19.cur[data-s="1"] .e-wm .drum { animation: p19spin 6s linear infinite; }
#p19.anim.cur[data-s="1"] .e-wm .drum { animation: p19turn 1200ms var(--ez-io) 1700ms both, p19spin 6s linear 2900ms infinite; }
@keyframes p19turn { from { rotate: 0deg; } to { rotate: 360deg; } }
#p19.cur[data-s="1"] .e-pg .led { animation: p19led 2.4s ease infinite; }
#p19.anim.cur[data-s="1"] .e-pg .led { animation: p19led 2.4s ease 2200ms infinite; }
@keyframes p19led { 0%, 100% { fill: rgba(245, 196, 0, 0); } 20%, 60% { fill: var(--yel); } }

/* ---------- S2–S5：四件套的面板（深灰面板 + 1px 细框；主控那块黄框、柔光） ---------- */
#p19 .gc { position: absolute; left: ${CL}px; top: ${CT}px; width: 788px; box-sizing: border-box; padding: 26px 32px 30px; border: 1px solid var(--line-2); border-radius: 22px; background: var(--panel); box-shadow: inset 0 0 40px rgba(244, 242, 236, .04); transition-duration: 560ms; transition-timing-function: var(--ez-out); }
#p19 .gc:not(.on) { translate: 60px 0 !important; rotate: 2deg; }
#p19 .gc.off { translate: -30px 0 !important; rotate: 0deg; }
#p19 .gc.fat { border: 2px solid var(--yel); box-shadow: inset 0 0 40px rgba(245, 196, 0, .08), 0 0 0 6px rgba(245, 196, 0, .07), 0 0 40px rgba(245, 196, 0, .18); }
#p19 .gc.fat::after { content: ''; position: absolute; inset: -2px; border-radius: inherit; box-shadow: 0 0 0 12px rgba(245, 196, 0, .08), 0 0 64px 8px rgba(245, 196, 0, .26); opacity: 0; pointer-events: none; }
#p19.cur[data-s="3"] .gc.fat::after { animation: p19breath 3.6s ease-in-out 1s infinite; }
@keyframes p19breath { 0%, 100% { opacity: 0; } 50% { opacity: 1; } }
#p19 .gc-h { display: flex; align-items: center; gap: 14px; height: 44px; }
#p19 .gc-n { height: 32px; padding: 0 10px; border-radius: 6px; background: var(--yel); color: var(--blk); font: 700 20px/32px var(--k-mono); font-style: normal; letter-spacing: .06em; }
#p19 .gc-name { flex: 1; font-size: 26px; font-weight: 600; color: var(--fg-2); }
#p19 .gc-k { width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; color: var(--yel); font-style: normal; }
#p19 .gc-r { margin: 12px 0 22px; font-size: 44px; line-height: 1.25; font-weight: 600; -webkit-text-stroke: .016em currentColor; }
#p19 .tiles { display: grid; grid-template-columns: repeat(3, 1fr); }
#p19 .tile { display: flex; flex-direction: column; align-items: center; gap: 10px; transition: opacity 320ms var(--ez), translate 420ms var(--ez-out); transition-delay: calc(300ms + var(--j) * 260ms); }
#p19 .gc:not(.on) .tile, #p19 .gc:not(.on) .pl { opacity: 0; translate: 0 18px; }
#p19 .ti { width: 76px; height: 76px; box-sizing: border-box; border-radius: 50%; border: 1.5px solid var(--line-2); background: var(--blk); display: flex; align-items: center; justify-content: center; color: var(--fg); font-style: normal; }
#p19 .tile b { font-size: 28px; line-height: 1.3; font-weight: 600; }
#p19 .ti-s .hot { fill: var(--yel); stroke: none; opacity: 0; }
#p19 .ti-s .w1, #p19 .ti-s .w2 { color: var(--yel); }
#p19 .ti-s .rot { color: var(--yel); }
#p19.cur[data-s="4"] .ti-s .rot { animation: p19spin 1.6s linear infinite; }
#p19.cur[data-s="4"] .ti-s .hot { animation: p19hot 2.2s ease-in-out infinite; }
@keyframes p19hot { 0%, 100% { opacity: 0; } 50% { opacity: .55; } }
#p19.cur[data-s="4"] .ti-s .w1 { animation: p19wv 1.2s ease-out infinite; }
#p19.cur[data-s="4"] .ti-s .w2 { animation: p19wv 1.2s ease-out .3s infinite; }
@keyframes p19wv { 0% { opacity: 0; } 30% { opacity: 1; } 100% { opacity: 0; } }
#p19 .pills { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px 14px; }
#p19 .pl { box-sizing: border-box; height: 46px; padding: 0 14px; border-radius: 23px; border: 1.5px solid var(--line-2); background: var(--blk); color: var(--fg); font: 600 24px/43px var(--k-latin); white-space: nowrap; text-align: center; transition: opacity 260ms var(--ez), translate 360ms var(--ez-out); transition-delay: calc(300ms + var(--j) * 90ms); }
#p19 .lpw { display: flex; align-items: center; gap: 30px; }
#p19 .lpd { flex: none; overflow: visible; }
#p19 .lpd-c, #p19 .lpd path { fill: none; stroke: var(--fg); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
#p19 .lpd-st rect { fill: var(--blk); stroke: var(--line-2); stroke-width: 1.5; }
#p19 .lpd-st text { fill: var(--fg); font: 600 20px/1 var(--k-cjk); text-anchor: middle; }
#p19 .lpd-dot { fill: var(--yel); stroke: var(--blk); stroke-width: 2.5; filter: drop-shadow(0 0 6px rgba(245, 196, 0, .8)); }
#p19 .lpd-run { transform-box: view-box; transform-origin: ${LC}px ${LC}px; rotate: 45deg; }
#p19.cur[data-s="5"] .lpd-run { animation: p19loop 4s linear infinite; }
@keyframes p19loop { from { rotate: 0deg; } to { rotate: 360deg; } }
#p19 .lpt p { margin: 0; }
#p19 .lp1 { font-size: 30px; line-height: 1.35; font-weight: 600; }
#p19 .lp2 { margin-top: 8px !important; font-size: 28px; line-height: 1.4; color: var(--fg-2); }
#p19 .lp3 { margin-top: 22px !important; padding-top: 14px; border-top: 1.5px dashed var(--line-2); font-size: 22px; line-height: 1.4; color: var(--mute); }
#p19 .lp3 code { font: 600 22px/1 var(--k-mono); color: var(--fg); }
#p19 .mj { position: absolute; left: ${CL}px; height: 48px; display: flex; align-items: center; gap: 14px; padding: 0 22px 0 7px; box-sizing: border-box; border: 1.5px solid var(--line-2); border-radius: 24px; background: var(--blk); font-size: 26px; font-weight: 600; white-space: nowrap; }
#p19 .mj > i { height: 32px; padding: 0 12px; border-radius: 16px; background: var(--yel); color: var(--blk); font: 600 20px/32px var(--k-cjk); font-style: normal; }
#p19 .cn { position: absolute; left: 0; top: 0; width: 1600px; height: 900px; pointer-events: none; overflow: visible; }
#p19 .cn path { fill: none; stroke-linecap: round; stroke-linejoin: round; }
#p19 .cn .ck { stroke: var(--blk); stroke-width: 6.5; }
#p19 .cn .cy { stroke: var(--yel); stroke-width: 3; }
#p19 .cn .ck.fat { stroke-width: 9; } #p19 .cn .cy.fat { stroke-width: 4.6; }
#p19 .cn .cd { fill: var(--yel); stroke: var(--blk); stroke-width: 2.5; transition: opacity 200ms; transition-delay: calc(var(--i) * var(--stag)); }
#p19 .cn .cd:not(.on) { opacity: 0; translate: none; }
#p19 .cn .cd.off { transition-delay: 0s; }
#p19 .hand { display: inline-flex; align-items: center; gap: 16px; border: 1.5px solid var(--line-2); background: var(--blk); font-weight: 600; color: var(--fg); }
#p19 .hand > i { flex: none; font-style: normal; height: 40px; padding: 0 16px; border-radius: 9px; background: var(--yel); color: var(--blk); font-size: 24px; display: inline-flex; align-items: center; letter-spacing: .08em; }
#p19 .hand.hi { position: absolute; left: ${V1.x}px; top: ${V1.y + 376}px; width: 538px; box-sizing: border-box; padding: 12px 22px 12px 12px; border-radius: 16px; font-size: 28px; line-height: 1.45; }
#p19 .hand.hi span { white-space: nowrap; }

/* ---------- S6–S7：全家福 ---------- */
#p19 .kf { transition-duration: 480ms; }
#p19 .kf:not(.on) { translate: 0 0 !important; }
#p19 .kf:not(.on) > .kf-node, #p19 .kf:not(.on) > .kf-you, #p19 .kf:not(.on) > .kf-cloud { opacity: 0; scale: .7; }
#p19.anim[data-s="6"] .kf > .kf-you { transition-delay: 80ms; }
#p19.anim[data-s="6"] .kf > .kf-node[data-k="0"] { transition-delay: 200ms; }
#p19.anim[data-s="6"] .kf > .kf-node[data-k="1"] { transition-delay: 320ms; }
#p19.anim[data-s="6"] .kf > .kf-node[data-k="2"] { transition-delay: 440ms; }
#p19.anim[data-s="6"] .kf > .kf-cloud { transition-delay: 560ms; }
/* 光点：你说话 → 麦克风 → 主控 → 云 → 主控 → 执行器，跑完歇一下再跑，一直循环 */
#p19 .dot6 { position: absolute; left: ${Kit4.GEO.you.x}px; top: ${Kit4.GEO.you.y}px; width: 24px; height: 24px; margin: -12px 0 0 -12px; box-sizing: border-box; border-radius: 50%; background: var(--yel); border: 3px solid var(--blk); box-shadow: 0 0 14px 4px rgba(245, 196, 0, .55); opacity: 0; pointer-events: none; z-index: 2; }
#p19.cur[data-s="6"] .dot6 { animation: p19run 4400ms linear 600ms infinite; }
#p19.anim.cur[data-s="6"] .dot6 { animation-delay: 1100ms; }
@keyframes p19run {
  0% { transform: translate(0, 0); opacity: 0; } 2.3% { opacity: 1; }
  31.8% { transform: translate(682px, 0); } 43.5% { transform: translate(682px, -252px); } 55.3% { transform: translate(682px, 0); }
  75% { opacity: 1; } 77.3%, 100% { transform: translate(1152px, 0); opacity: 0; } }
#p19 .cap { position: absolute; left: 0; right: 0; top: 752px; margin: 0; text-align: center; font-size: 30px; line-height: 40px; font-weight: 600; -webkit-text-stroke: .012em currentColor; }
/* S7 主控亮起：和 Kit4.barFinal() 的 lit 一模一样（P21 S0 接龙） */
#p19 .k4.lit2 { background: var(--paper); border-color: var(--paper); color: var(--blk); box-shadow: 0 0 0 5px rgba(244, 242, 236, .08), 0 0 26px rgba(244, 242, 236, .2); }
#p19 .k4.lit2 .k4-ic { color: var(--blk); }
#p19 .k4.lit2 .tk-c { fill: var(--blk); } #p19 .k4.lit2 .tk-p { stroke: var(--yel); }

#p19.back .vw, #p19.back .tile, #p19.back .pl, #p19.back .hl .draw, #p19.back .kf > * { transition-delay: 0s !important; }
`,
    mount(root, api) {
      const face = root.querySelector('.kf-node[data-k="2"]');
      let t = 0;
      return {
        on(s, o) {
          const fwd = o.dir > 0 && !o.instant && !api.reduced;
          root.classList.toggle('anim', fwd);
          clearTimeout(t);
          if (!face) return;
          if (s === 6 && fwd) { face.classList.remove('smile'); t = setTimeout(() => face.classList.add('smile'), 4500); }
          else face.classList.toggle('smile', s === 6);
        },
        destroy() { clearTimeout(t); },
      };
    },
  });
})();
