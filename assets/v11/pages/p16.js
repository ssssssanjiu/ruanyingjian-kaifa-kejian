/* P16 软件篇总结【软件总结】黑底主题（ink，v12）。模块二最后一页，下一页是模块三章节页（P17 S0）。
   S0 P04 的路线图回来：Demo → 前三段路依次描成纸白实线，前三站跟着依次亮成黄点（亮的那一下外圈荡开一次）；第四站和「产品」还是虚线、没亮。
      路线画完以后，一颗黄色光点沿走过的三段路从 Demo 流到第 3 站，循环（S0、S1 都在跑）。
   S1 路线往下让，上面一排六张作品缩略图依次弹出，每张下面一个细框小签写「比上一个多了什么」。
   S2 路线一边缩小一边淡掉（用户：「太拥挤了，下边这部分可以消失」），缩略图上移，中间画出四步循环圈；
      黄色光点沿圈跑一圈，每到一站点亮这一站，上面六张缩略图一起跳一下；右边一句。
   S3 那句收走，循环圈旁边出「软件」盒子（深色面板、1px 细框、很轻的内发光，不用白卡；左上角黄底标签），
      三块依次滑进去叠好：前端（视觉）/ 联调（交互）/ 后端（数据和权限），每块是一行细框，左边是 P10 幕后图里的小图标（黄色线描：手机 / 一来一回 / 服务器），滑进来时图标亮一下；
      盒子右边一道括线把前端和后端连起来，光点在两头之间来回走。
   v12 删掉了原来的 S4 收尾（App 图标那一小块，用户 u06「这小块去掉」）。
   v18（用户：「图5位置太靠上」）：S2、S3 整页往下挪 44（lift −44）：内容 y 222–710 → 266–754，上下留白一样（页头底 124，画布底 900）。
   v16：屏 11 去掉了 API、TTS 那张图（用户），手机桌宠的小签「接了 API 和 TTS」改成「会回你话」。
   只动 transform、opacity、stroke-dashoffset。 */
(() => {
  /* ---------- 版面（画布 1600×900；页头 y 28–124，内容 y 160–860） ---------- */
  const RT = {   // 路线图（原大 1440×330，看得见的范围 x −18…1481、y 42…276）各状态的平移和缩放
    s0: { x: 117.4, y: 361.6, k: 0.9331 },
    s1: { x: 117.4, y: 490.8, k: 0.9331 },
    s2: { x: 346.5, y: 674, k: 0.62 },
  };
  const TH_T = 250, TH_UP = 28, TH_K = .8;          // 缩略图一排的顶（S1）；S2 起只上移一点、缩到 0.8（不顶着页头，用户：「不要顶着上边放」）
  const TH_W = 200, TH_H = 125, TH_X0 = 96, TH_STEP = 241.6;
  const LP = { x: 530, y: 578, r: 80 };              // 四步循环圈
  const BX = { x: 840, y: 466, w: 440 };             // 「软件」盒子
  const BK_Y = [528, 592, 656];                      // 三块的中线（盒子顶 466 + 内边距 34 + 每块 56、间隔 8）
  const BR_X = 1318;                                 // 盒子右边那道括线的竖线
  const IMG = 'assets/v11/img/p16/';

  /* 六个作品：名字、小签、缩略图、点开看的大图 */
  const WORKS = [
    { n: '江湖有拍', t: '改别人的', img: IMG + 'th_jh.jpg', zoom: 'assets/cases/jianghu/arena.webp' },
    { n: '试音盒 1.0', t: '从零做出来', img: IMG + 'th_p1.jpg', zoom: 'assets/v11/img/shots/piano_v1.jpg' },
    { n: '试音盒 2.0', t: '加了摄像头', img: IMG + 'th_p2.jpg', zoom: 'assets/v11/img/shots/piano_v2_camera.png', cam: true },
    { n: '手机钢琴', t: '搬到手机上', img: IMG + 'th_pm.jpg', zoom: 'assets/v11/img/shots/piano_mobile_land.png' },
    { n: '手机桌宠', t: '会回你话', img: IMG + 'pet_thumb.jpg', zoom: 'assets/v11/img/p15/pet_poster.jpg' },
    { n: '手机吉他', t: '一个做完的产品', img: IMG + 'th_gt.jpg', zoom: 'assets/v11/img/p15/gt_poster.jpg' },
  ];
  const TILT = [-1.6, 1.2, -1, 1.5, -1.3, 1];
  // 四步：用 P12 新写法（10.6 节）的四个名字
  const STEPS4 = ['想清楚', '做出来', '改到满意', '存好、上线'];

  /* ---------- S2 一圈的时间表（毫秒，从进 S2 算起） ---------- */
  const LT = 4700;
  const DOT_IN = 1300;
  const MOVES = [[1650, 2150], [2450, 2950], [3250, 3750], [4050, 4550]];   // 四段：上→右→下→左→上
  const ARRIVE = [1350, 2150, 2950, 3750];                                  // 到站（点亮这一站、缩略图跳一下）
  const pc = (t) => `${(t / LT * 100).toFixed(2)}%`;
  let rotKF = `0%{rotate:0deg}`;
  MOVES.forEach(([a, b], i) => { rotKF += `${pc(a)}{rotate:${i * 90}deg}${pc(b)}{rotate:${(i + 1) * 90}deg}`; });
  rotKF += `100%{rotate:360deg}`;
  let trKF = `0%{stroke-dashoffset:1}`;
  MOVES.forEach(([a, b], i) => { trKF += `${pc(a)}{stroke-dashoffset:${1 - i * .25}}${pc(b)}{stroke-dashoffset:${.75 - i * .25}}`; });
  trKF += `100%{stroke-dashoffset:0}`;
  let hopKF = `0%{translate:0 0}`, ringKF = `0%{opacity:0}`;
  ARRIVE.forEach((t) => {
    hopKF += `${pc(t)}{translate:0 0}${pc(t + 130)}{translate:0 -14px}${pc(t + 330)}{translate:0 0}`;
    ringKF += `${pc(t)}{opacity:0}${pc(t + 90)}{opacity:1}${pc(t + 460)}{opacity:0}`;
  });
  hopKF += `100%{translate:0 0}`; ringKF += `100%{opacity:0}`;

  /* ---------- 线描小件 ---------- */
  const svgI = (vb, d, size, sw = 2.2) => `<svg viewBox="0 0 ${vb} ${vb}" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  // P10 幕后图里的三样：手机（前端）、一来一回两道箭头（联调）、服务器机柜（后端）
  const R_IC = {
    front: '<rect x="14" y="4" width="20" height="40" rx="4.5"/><path d="M19 11h10M19 18h10M19 25h6"/><rect x="19" y="33" width="10" height="5" rx="2"/>',
    pass: '<path d="M6 17h33M32 10l7 7-7 7"/><path d="M42 31H9M16 24l-7 7 7 7"/>',
    back: '<rect x="9" y="5" width="30" height="38" rx="4"/><path d="M9 17.5h30M9 30.5h30"/><path d="M14 11.2h.01M18 11.2h.01M14 24h.01M18 24h.01M14 36.8h.01M18 36.8h.01"/><path d="M24 11.2h10M24 24h10M24 36.8h10"/>',
  };
  const CAM = '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.4"/>';
  /* ---------- 路线上流动的光点：沿 Demo → 第 1、2、3 站（和 route.js 同一个画法） ---------- */
  const RP = [{ x: 60, y: 160 }, ...Route.stations.slice(0, 3)];
  const flow = RP.slice(1).reduce((d, q, k) => { const p = RP[k], mx = (p.x + q.x) / 2; return d + ` C ${mx} ${p.y}, ${mx} ${q.y}, ${q.x} ${q.y}`; }, `M${RP[0].x} ${RP[0].y}`);

  /* ---------- 循环圈几何 ---------- */
  const ang = (deg) => { const a = deg * Math.PI / 180; return [LP.x + LP.r * Math.sin(a), LP.y - LP.r * Math.cos(a)]; };
  const chev = (deg) => {   // 圈上的顺时针小箭头
    const [px, py] = ang(deg), a = deg * Math.PI / 180, t = [Math.cos(a), Math.sin(a)], n = [Math.sin(a), -Math.cos(a)];
    const p1 = [px - 9 * t[0] + 7 * n[0], py - 9 * t[1] + 7 * n[1]], p2 = [px - 9 * t[0] - 7 * n[0], py - 9 * t[1] - 7 * n[1]];
    return `M${p1[0].toFixed(1)} ${p1[1].toFixed(1)}L${px.toFixed(1)} ${py.toFixed(1)}L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  };
  const circ = `M${LP.x} ${LP.y - LP.r}A${LP.r} ${LP.r} 0 0 1 ${LP.x} ${LP.y + LP.r}A${LP.r} ${LP.r} 0 0 1 ${LP.x} ${LP.y - LP.r}`;
  const NODE = [0, 90, 180, 270].map(ang);
  const LAB = [   // 四个名字放在圈外
    { x: LP.x, y: LP.y - LP.r - 38, a: 'c' },
    { x: LP.x + LP.r + 28, y: LP.y, a: 'l' },
    { x: LP.x, y: LP.y + LP.r + 38, a: 'c' },
    { x: LP.x - LP.r - 28, y: LP.y, a: 'r' },
  ];

  /* ---------- S3 括线：从前端那块的右边出来，竖下去，接到后端那块的右边 ---------- */
  const BR0 = BX.x + BX.w + 12;   // 括线两头离盒子右边留 12px
  const brPath = `M${BR0} ${BK_Y[0]}H${BR_X}V${BK_Y[2]}H${BR0}`;

  const html = `
<div class="rw"><div class="rw-in" data-in="0">
  <svg class="rw-fl" viewBox="0 0 1440 330" width="1440" height="330" aria-hidden="true"><path pathLength="1" d="${flow}"/></svg>
  ${Route.html({ draw: [0, 0, 0, 99, 99], lit: [0, 0, 0], mini: 2 })}
</div></div>

<div class="thw">
  ${WORKS.map((w, k) => `<div class="th" data-in="1" style="left:${(TH_X0 + k * TH_STEP).toFixed(1)}px;--d:${160 + k * 190}ms;--r:${TILT[k]}deg;--k:${k}">
    <div class="th-fx">
      <div class="th-cd">
        <div class="th-im"${w.zoom ? ` data-zoom="${w.zoom}" title="点开看大图"` : ''}><img src="${w.img}" alt="${w.n}">${w.cam ? `<span class="th-cam">${svgI(24, CAM, 18, 2)}</span>` : ''}</div>
        <i class="th-ring"></i>
      </div>
      <b class="th-n">${w.n}</b>
      <span class="th-t">${w.t}</span>
    </div>
  </div>`).join('')}
  ${WORKS.slice(1).map((_, k) => `<svg class="th-ar" data-in="1" style="left:${(TH_X0 + k * TH_STEP + TH_W + 6).toFixed(1)}px;--d:${160 + (k + 1) * 190 + 60}ms" viewBox="0 0 30 20" width="30" height="20" aria-hidden="true"><circle cx="4" cy="10" r="3.2"/><path d="M4 10H26M20 4.5L26 10L20 15.5"/></svg>`).join('')}
</div>

<div class="lpw">
  <svg class="lp-svg" viewBox="0 0 1600 900" width="1600" height="900" aria-hidden="true">
    <path class="lp-tr" pathLength="1" d="${circ}"/>
    <path class="lp-ring" pathLength="1" d="${circ}"/>
    ${[45, 135, 225, 315].map((a, i) => `<path class="lp-ch" style="--i:${i}" d="${chev(a)}"/>`).join('')}
  </svg>
  ${NODE.map(([x, y], k) => `<i class="lp-n" style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;--i:${k};--a:${ARRIVE[k]}ms">${k + 1}</i>
  <span class="lp-l al-${LAB[k].a}" style="left:${LAB[k].x.toFixed(1)}px;top:${LAB[k].y.toFixed(1)}px;--i:${k}">${STEPS4[k]}</span>`).join('')}
  <div class="lp-rot"><i class="lp-dot"></i></div>
</div>

<div class="say2" data-in="2" data-out="3">
  <i class="rule"></i>
  <p class="l1">每一个作品</p>
  <p class="l2">都是<span class="mk"><i class="hl"></i>这四步</span>走出来的</p>
</div>

<div class="bx-w"><div class="bx"><div class="bx-c">
  <span class="bx-tab">软件</span>
  ${[
    { k: 0, ic: 'front', b: '前端', s: '视觉', d: 260 },
    { k: 1, ic: 'pass', b: '联调', s: '交互', d: 1160 },
    { k: 2, ic: 'back', b: '后端', s: '数据和权限', d: 710 },
  ].map((o) => `<div class="bk" style="--d:${o.d}ms"><i class="bk-ic">${svgI(48, R_IC[o.ic], 40)}</i><b>${o.b}</b><span>（${o.s}）</span></div>`).join('')}
</div></div></div>
<svg class="br" viewBox="0 0 1600 900" width="1600" height="900" aria-hidden="true">
  <path class="br-ln" pathLength="1" d="${brPath}"/>
  <circle class="br-e" cx="${BR0}" cy="${BK_Y[0]}" r="5"/><circle class="br-e" cx="${BR0}" cy="${BK_Y[2]}" r="5"/>
</svg>
<i class="br-dot" style="left:${BR_X}px;top:${BK_Y[0]}px"></i>`;

  const css = `
#p16 .pg-b { overflow: hidden; }

/* ---------- 路线图：外层管位置，里层管进场；S2 起是 route.js 的小地图（mini: 2） ---------- */
#p16 .rw { position: absolute; left: 0; top: 0; width: 1440px; height: 330px; transform-origin: 0 0; translate: ${RT.s0.x}px ${RT.s0.y}px; scale: ${RT.s0.k}; transition: translate 720ms var(--ez-out), scale 720ms var(--ez-out), opacity 500ms linear; }
#p16.s1 .rw { translate: ${RT.s1.x}px ${RT.s1.y}px; }
#p16.s2 .rw { translate: ${RT.s2.x}px ${RT.s2.y}px; scale: ${RT.s2.k}; opacity: 0; pointer-events: none; }
#p16 .rw-in { position: absolute; inset: 0; transition-duration: 480ms; }
#p16 .rt-b { white-space: nowrap; }
/* 三段路依次描出来（第 4、5 段一直是虚线） */
#p16 .rt-svg path:nth-of-type(2) { transition-duration: 520ms; transition-delay: 300ms; }
#p16 .rt-svg path:nth-of-type(4) { transition-duration: 520ms; transition-delay: 860ms; }
#p16 .rt-svg path:nth-of-type(6) { transition-duration: 520ms; transition-delay: 1420ms; }
/* 前三站跟着描线依次亮（route.js 的 lit）：进页时 on() 先摘掉 lit，正式切到 S0 再按延时亮起；边框、数字一起变，外圈荡开一次 */
#p16 .rt-dot { transition: background-color .36s, border-color .36s, color .2s, box-shadow .36s var(--ez-out), scale .36s var(--ez-out); }
#p16 .rt-st.lit .rt-dot, #p16 .rt-st.lit .rt-n { transition-delay: calc(760ms + var(--i) * 560ms); }
#p16 .rt-dot::after { content: ''; position: absolute; inset: -2px; border-radius: 50%; border: 2px solid var(--yel); opacity: 0; pointer-events: none; }
@keyframes p16ping { 0% { opacity: .9; scale: 1; } 100% { opacity: 0; scale: 1.9; } }
#p16.cur[data-s="0"]:not(.back) .rt-st.lit .rt-dot::after { animation: p16ping 760ms var(--ez-out) calc(760ms + var(--i) * 560ms) both; }
/* 走过的三段路上，一颗黄色光点从 Demo 流到第 3 站（在站点圆点下面穿过去）；S0、S1 循环，小地图里不跑 */
#p16 .rw-fl { position: absolute; left: 0; top: 0; overflow: visible; pointer-events: none; }
#p16 .rw-fl path { fill: none; stroke: var(--yel); stroke-width: 6; stroke-linecap: round; stroke-dasharray: .035 1.2; stroke-dashoffset: .035; opacity: 0; filter: drop-shadow(0 0 6px rgba(245, 196, 0, .9)); }
@keyframes p16flow { 0% { stroke-dashoffset: .035; opacity: 1; } 62% { stroke-dashoffset: -1; opacity: 1; } 62.1%, 100% { stroke-dashoffset: -1; opacity: 0; } }
#p16.cur:not(.s2) .rw-fl path { animation: p16flow 3400ms cubic-bezier(.45, 0, .4, 1) 2100ms infinite; }

/* ---------- 缩略图一排：照片不算卡，去掉黑边硬投影，只留一圈半透明纸白细边 ---------- */
#p16 .thw { position: absolute; left: 0; top: ${TH_T}px; width: 1600px; height: 0; transform-origin: 800px 0; transition: translate 720ms var(--ez-out), scale 720ms var(--ez-out), opacity 500ms linear; }
#p16.s2 .thw { translate: 0 ${-TH_UP}px; scale: ${TH_K}; }
#p16 .th { position: absolute; top: 0; width: ${TH_W}px; transition-duration: 460ms; transition-timing-function: cubic-bezier(.3,1.4,.5,1); }
#p16 .th.on { transition-delay: var(--d); }
#p16 .th:not(.on) { translate: 0 30px !important; scale: .6; rotate: -6deg; }
#p16 .th-fx { display: flex; flex-direction: column; align-items: center; }
#p16 .th-cd { position: relative; width: ${TH_W}px; height: ${TH_H}px; rotate: var(--r); }
#p16 .th-im { position: relative; width: 100%; height: 100%; box-sizing: border-box; overflow: hidden; border-radius: 12px; border: 2px solid rgba(244, 242, 236, .3); background: #000; cursor: zoom-in; }
#p16 .th-im img { display: block; width: 100%; height: 100%; object-fit: cover; }
#p16 .th-cam { position: absolute; right: 7px; top: 7px; width: 32px; height: 32px; box-sizing: border-box; border-radius: 50%; background: var(--yel); color: var(--blk); display: grid; place-items: center; }
#p16 .th-ring { position: absolute; inset: -9px; border-radius: 18px; border: 4px solid var(--yel); box-shadow: 0 0 22px rgba(245, 196, 0, .45); opacity: 0; pointer-events: none; }
#p16 .th-n { margin-top: 16px; font-size: 24px; line-height: 1.25; font-weight: 600; white-space: nowrap; -webkit-text-stroke: .01em currentColor; }
/* 小签：黑底上不用六块黄，改成 1.5px 细框、纸白字（黄留给路线的亮站和 S2 的光点） */
#p16 .th-t { margin-top: 8px; height: 36px; padding: 0 12px; box-sizing: border-box; display: inline-flex; align-items: center; border-radius: 8px; border: 1.5px solid var(--line-2); background: var(--blk); color: var(--fg); font-size: 20px; font-weight: 600; white-space: nowrap; }
#p16 .th-ar { position: absolute; top: ${TH_H / 2 - 10}px; overflow: visible; transition-duration: 300ms; }
#p16 .th-ar.on { transition-delay: var(--d); }
#p16 .th-ar:not(.on) { translate: -10px 0 !important; }
#p16 .th-ar circle { fill: rgba(244, 242, 236, .6); }
#p16 .th-ar path { fill: none; stroke: rgba(244, 242, 236, .6); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
/* S2：黄点每到一站，六张一起跳一下、亮一圈黄边 */
@keyframes p16hop { ${hopKF} }
@keyframes p16ring { ${ringKF} }
#p16.s2 .th-fx { animation: p16hop ${LT}ms cubic-bezier(.3,.7,.4,1) calc(var(--k) * 40ms) both; }
#p16.s2 .th-ring { animation: p16ring ${LT}ms linear calc(var(--k) * 40ms) both; }

/* ---------- S2 四步循环圈：纸白圈线，黄色光点带光晕 ---------- */
#p16 .lpw { position: absolute; inset: 0; pointer-events: none; }
#p16 .lp-svg { position: absolute; left: 0; top: 0; overflow: visible; }
#p16 .lp-svg path { fill: none; stroke-linecap: round; stroke-linejoin: round; }
#p16 .lp-ring { stroke: var(--rule); stroke-width: 3; stroke-dasharray: 1 1; stroke-dashoffset: 1; transition: stroke-dashoffset 640ms var(--ez-out); }
#p16.s2 .lp-ring { stroke-dashoffset: 0; transition-delay: 420ms; }
#p16 .lp-tr { stroke: var(--yel); stroke-width: 14; stroke-dasharray: 1 1; stroke-dashoffset: 1; }
@keyframes p16trail { ${trKF} }
#p16.s2 .lp-tr { animation: p16trail ${LT}ms cubic-bezier(.45,0,.55,1) both; }
#p16 .lp-ch { stroke: var(--rule); stroke-width: 3; opacity: 0; transition: opacity 200ms linear; }
#p16.s2 .lp-ch { opacity: 1; transition-delay: calc(900ms + var(--i) * 60ms); }
/* 站点：墨黑底、纸白边、纸白数字；光点到站时垫上黄底，数字变墨黑 */
#p16 .lp-n { position: absolute; width: 36px; height: 36px; margin: -18px 0 0 -18px; box-sizing: border-box; border-radius: 50%; border: 2px solid var(--rule); background: var(--blk); color: var(--fg); font: 400 20px/32px var(--k-disp); text-align: center; font-style: normal; isolation: isolate; scale: .3; opacity: 0; transition: scale 360ms cubic-bezier(.3,1.6,.5,1), opacity 120ms linear; }
#p16 .lp-n::before { content: ''; position: absolute; inset: -2px; z-index: -1; border-radius: 50%; background: var(--yel); box-shadow: 0 0 16px rgba(245, 196, 0, .55); opacity: 0; }
#p16.s2 .lp-n { scale: 1; opacity: 1; transition-delay: calc(520ms + var(--i) * 100ms); animation: p16numc 1ms linear var(--a) both; }
@keyframes p16numc { from { color: var(--fg); } to { color: var(--blk); } }
@keyframes p16lit { 0% { opacity: 0; scale: .5; } 100% { opacity: 1; scale: 1; } }
#p16.s2 .lp-n::before { animation: p16lit 260ms cubic-bezier(.3,1.6,.5,1) var(--a) both; }
#p16 .lp-l { position: absolute; font-size: 28px; line-height: 1; font-weight: 600; white-space: nowrap; -webkit-text-stroke: .01em currentColor; opacity: 0; transition: opacity 260ms linear, translate 360ms var(--ez-out); }
#p16 .lp-l.al-c { transform: translate(-50%, -50%); }
#p16 .lp-l.al-l { transform: translate(0, -50%); }
#p16 .lp-l.al-r { transform: translate(-100%, -50%); }
#p16.s2 .lp-l { opacity: 1; transition-delay: calc(600ms + var(--i) * 100ms); }
#p16 .lp-rot { position: absolute; left: ${LP.x}px; top: ${LP.y}px; width: 0; height: 0; }
@keyframes p16rot { ${rotKF} }
#p16.s2 .lp-rot { animation: p16rot ${LT}ms cubic-bezier(.45,0,.55,1) both; }
#p16 .lp-dot { position: absolute; left: -13px; top: ${-LP.r - 13}px; width: 26px; height: 26px; border-radius: 50%; background: var(--yel); box-shadow: 0 0 0 5px rgba(245, 196, 0, .22), 0 0 26px 6px rgba(245, 196, 0, .6); opacity: 0; }
@keyframes p16dot { 0%, ${pc(DOT_IN)} { opacity: 0; scale: .4; } ${pc(DOT_IN + 220)} { opacity: 1; scale: 1; } ${pc(4570)} { opacity: 1; scale: 1; } 100% { opacity: 0; scale: .4; } }
#p16.s2 .lp-dot { animation: p16dot ${LT}ms linear both; }

/* S2 一句：纸白粗线 + 两行；「这四步」下面刷一道黄色粗下划线（黑底上的记号笔） */
#p16 .say2 { position: absolute; left: ${BX.x}px; top: 530px; width: 480px; transition-duration: 360ms; }
#p16 .say2:not(.on) { translate: 0 0 !important; }
#p16 .say2 .rule { display: block; width: 420px; height: 4px; background: var(--rule); transform-origin: 0 50%; scale: 0 1; transition: scale 640ms var(--ez-out); }
#p16.s2 .say2 .rule { scale: 1 1; transition-delay: 900ms; }
#p16 .say2 p { margin: 0; font-size: 36px; line-height: 1.3; font-weight: 600; -webkit-text-stroke: .012em currentColor; white-space: nowrap; opacity: 0; translate: -30px 0; transition: opacity 300ms linear, translate 460ms var(--ez-out); }
#p16 .say2 .l1 { margin-top: 18px; }
#p16 .say2 .l2 { margin-top: 4px; }
#p16.s2 .say2 .l1 { opacity: 1; translate: 0 0; transition-delay: 1100ms; }
#p16.s2 .say2 .l2 { opacity: 1; translate: 0 0; transition-delay: 1250ms; }
#p16 .mk { position: relative; display: inline-block; }
#p16 .mk .hl { position: absolute; left: -.04em; right: -.04em; bottom: -.1em; height: .16em; border-radius: 2px; background: var(--yel); transform-origin: 0 50%; scale: 0 1; transition: scale 480ms var(--ez-out); }
#p16.s2 .mk .hl { scale: 1 1; transition-delay: 1700ms; }

/* ---------- S3 「软件」盒子：深色面板 + 1px 细框 + 很轻的内发光（不用白卡） ---------- */
#p16 .bx-w { position: absolute; left: ${BX.x}px; top: ${BX.y}px; width: ${BX.w}px; }
#p16 .bx { box-sizing: border-box; padding: 34px 20px 20px; border-radius: 20px; background: var(--panel); border: 1px solid var(--line-2); box-shadow: inset 0 0 36px rgba(244, 242, 236, .04); translate: 0 70px; rotate: 3deg; opacity: 0; transition: translate 620ms var(--ez-out), rotate 620ms var(--ez-out), opacity 200ms linear; }
#p16.s3 .bx { translate: 0 0; rotate: 0deg; opacity: 1; }
#p16 .bx-c { position: relative; display: flex; flex-direction: column; gap: 8px; }
/* 标签一半伸出面板，当标签用：黄底墨黑字 */
#p16 .bx-tab { position: absolute; left: 4px; top: -58px; height: 46px; padding: 0 20px; box-sizing: border-box; display: inline-flex; align-items: center; border-radius: 9px; background: var(--yel); color: var(--blk); font-size: 28px; font-weight: 700; letter-spacing: .06em; }
/* 三块：一行一个细框，图标黄色线描；滑进来落定时图标亮一下 */
#p16 .bk { height: 56px; box-sizing: border-box; display: flex; align-items: center; gap: 12px; padding: 0 16px 0 10px; border-radius: 12px; border: 1.5px solid var(--line-2); background: var(--blk); white-space: nowrap; translate: 90px 0; rotate: 2deg; opacity: 0; transition: translate 520ms var(--ez-out), rotate 520ms var(--ez-out), opacity 180ms linear; }
#p16.s3 .bk { translate: 0 0; rotate: 0deg; opacity: 1; transition-delay: var(--d); }
#p16 .bk-ic { flex: none; display: flex; width: 40px; height: 40px; color: var(--yel); }
#p16 .bk-ic svg { stroke-width: 2; }
@keyframes p16ic { 0% { filter: drop-shadow(0 0 0 rgba(245, 196, 0, 0)); } 40% { filter: drop-shadow(0 0 8px rgba(245, 196, 0, .9)); } 100% { filter: drop-shadow(0 0 0 rgba(245, 196, 0, 0)); } }
#p16.cur.s3:not(.back) .bk-ic { animation: p16ic 900ms ease-out calc(var(--d) + 380ms) both; }
#p16 .bk b { font-size: 30px; font-weight: 700; }
#p16 .bk span { font-size: 26px; font-weight: 500; color: var(--fg-2); margin-left: -4px; }
/* 括线：前端 ↔ 后端，三块叠好以后描出来；光点在两头之间来回走（联调） */
#p16 .br { position: absolute; left: 0; top: 0; overflow: visible; pointer-events: none; }
#p16 .br-ln { fill: none; stroke: var(--rule); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1 1; stroke-dashoffset: 1; transition: stroke-dashoffset 560ms var(--ez-out); }
#p16 .br-e { fill: var(--rule); opacity: 0; transition: opacity 160ms linear; }
#p16.s3 .br-ln { stroke-dashoffset: 0; transition-delay: 1600ms; }
#p16.s3 .br-e { opacity: 1; transition-delay: 1600ms; }
#p16 .br-dot { position: absolute; width: 16px; height: 16px; margin: -8px 0 0 -8px; border-radius: 50%; background: var(--yel); box-shadow: 0 0 0 4px rgba(245, 196, 0, .22), 0 0 18px 4px rgba(245, 196, 0, .6); opacity: 0; transition: opacity 240ms linear; }
#p16.s3 .br-dot { opacity: 1; transition-delay: 2100ms; }
@keyframes p16br { 0%, 12% { translate: 0 0; } 50%, 62% { translate: 0 ${BK_Y[2] - BK_Y[0]}px; } 100% { translate: 0 0; } }
#p16.cur.s3 .br-dot { animation: p16br 2800ms cubic-bezier(.65, 0, .35, 1) 2100ms infinite; }

/* 往回翻：一次性的动画由 on() 直接摆到终点；过渡延时引擎已清零 */
#p16.back .th-fx, #p16.back .th-ring, #p16.back .lp-n, #p16.back .lp-n::before, #p16.back .lp-tr, #p16.back .lp-rot, #p16.back .lp-dot { animation-delay: 0s !important; }`;

  Deck.page({
    id: 'p16', mod: 2, short: '软件总结', title: '软件篇总结', states: 4, lift: [60, 40, -44, -44], theme: 'ink',
    steps: ['路线图', '迭代路径', '握紧四步', '看懂结构'],
    html, css,
    mount(root) {
      const lit3 = [...root.querySelectorAll('.rt-st')].slice(0, 3);
      return {
        on(s, o) {
          // 进页的准备阶段：前三站先摘掉 lit，正式切到 S0 时按延时依次亮起
          if (s === 0 && o.pre) lit3.forEach((st) => st.classList.remove('lit'));
          // 直接打开到某个状态、往回翻、或者从 S0/S1 一下跳到 S3（跳过了 S2 那一圈）：一次性的 CSS 动画直接摆到终点
          if (o.instant || o.dir < 0 || (s >= 3 && o.prev < 2)) for (const a of root.getAnimations({ subtree: true })) {
            if (!(window.CSSAnimation && a instanceof CSSAnimation)) continue;
            const t = a.effect && a.effect.getComputedTiming && a.effect.getComputedTiming();
            if (t && t.iterations !== Infinity && t.endTime !== Infinity) { try { a.finish(); } catch (e) { /* */ } }
          }
        },
      };
    },
  });
})();
