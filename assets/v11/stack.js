/* 分层图（斜着上下散开的几块玻璃层），P12 键盘试音盒、P15 手机桌宠 / 手机吉他共用，样子照 P11 江湖有拍 S2
   （用户：「分层我想要这样，然后视觉层再继续分什么物件、角色、背景啥的，这种形式」）。
   window.STK.html(o) 返回一整块 HTML（放在页面 html 里，绝对定位铺满画布 1600×900，不挡点击）：
     o.at        在哪一步出来（每块层和右边的线、字都带 data-in=at data-out=at+1，引擎负责出场）
     o.W, o.H    每块层的原始大小（按产品屏幕的比例）；o.s 散开时缩放
     o.cx, o.cy  每块层中心在画布上的位置：cx 一个数，cy 从上到下一组
     o.planes    从上到下：{ sub: 右边的灰色小名字, html: 层里的内容（W×H 坐标）, cls: 额外 class }
     o.fe        前端层是哪几块（下标数组，连续的），右边一道括线收成「前端层」
     o.ix        交互层是哪一块（v18：也可以有灰色小名字，如「操作方式」，样子同数据层；没有小名字时线直接引到「交互层」）
     o.da        数据层是哪一块（灰色小名字 + 线引到「数据层」）
     o.first / o.then   可选：交互层 + 数据层再括一道黄线「先做…」，前端层后面一个纸白框「再做…」
   散开：scale(s) rotateX(60deg) rotateZ(-40deg)，和 P11 一样的角度；层从整摞的中线往上下散开，错开出场，然后各自轻轻浮动。
   右边的线从每块层菱形的右角引出。三个层名前面的黄色线描小图标和 P11 一样（前端：屏幕 / 交互：一来一回 / 数据：数据库）。
   层的样子：烟色玻璃 + 纸白粗边 + 一道半透明纸白的厚度（同 P11 .pl .gl / .pn） */
(() => {
  const C = Math.cos(Math.PI / 4.5), S = Math.sin(Math.PI / 4.5);
  const LI = {
    fe: '<rect x="3" y="4" width="18" height="13" rx="2.2"/><path d="M8.5 21h7M12 17v4"/>',
    ix: '<path d="M4 8.5h14.5M15 5l3.5 3.5L15 12"/><path d="M20 15.5H5.5M9 12l-3.5 3.5L9 19"/>',
    da: '<ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13"/><path d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/>',
  };
  const NAME = { fe: '前端层', ix: '交互层', da: '数据层' };
  const li = (k) => `<svg class="stk-li" viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LI[k]}</svg>`;

  const CSS = `
.stk { position: absolute; left: 0; top: 0; width: 1600px; height: 900px; pointer-events: none; z-index: 2; }
.stk-w { position: absolute; width: 0; height: 0; }
.pg .stk-w { transition: opacity 360ms var(--ez-out), translate 900ms var(--ez-out); }
.pg .stk-w.on { transition-delay: calc(var(--k) * 90ms + 120ms), calc(var(--k) * 90ms + 120ms); }
.pg .stk-w:not(.on) { opacity: 0; translate: 0 var(--dy) !important; transition-delay: 0s; transition-duration: 260ms, 500ms; }
.stk-fl { position: absolute; left: 0; top: 0; }
.pg.cur .stk-w.on .stk-fl { animation: stkFloat 3.6s ease-in-out infinite; animation-delay: calc(1.4s - var(--k) * .4s); }
@keyframes stkFloat { 0%, 100% { translate: 0 0; } 50% { translate: 0 -5px; } }
.stk-pl { position: absolute; left: 0; top: 0; transform-origin: 0 0; }
.stk-pl .sk-gl, .stk-pl .sk-pn { position: absolute; inset: 0; border-radius: 12px; pointer-events: none; }
.stk-pl .sk-gl { background: linear-gradient(150deg, rgba(244, 242, 236, .13), rgba(244, 242, 236, .03) 55%), rgba(11, 11, 13, .68); }
.stk-pl .sk-pn { border: 5px solid rgba(244, 242, 236, .88); box-shadow: 12px 12px 0 rgba(244, 242, 236, .13); }
.stk-pl .sk-cv { position: absolute; inset: 0; border-radius: 10px; overflow: hidden; }
.stk-pl.sk-dots .sk-cv { background: radial-gradient(rgba(244, 242, 236, .09) 2.5px, transparent 3px) 0 0 / 48px 48px, var(--panel); }
.stk-pl.sk-solid .sk-cv { background: var(--panel-2); }
/* 交互层上的手势：和 P11 一样的画法 */
.stk-g { position: absolute; inset: 0; overflow: visible; }
.stk-g :is(path, rect, circle, ellipse) { fill: none; stroke-linecap: round; stroke-linejoin: round; }
.stk-g .sk-hd { overflow: visible; }
.stk-g .sk-hd path { stroke: var(--fg); stroke-width: 1.5; fill: var(--panel); }
.stk-g .sk-ln { stroke: var(--fg); stroke-width: 5; }
.stk-g .sk-ln2 { stroke: var(--fg-2); stroke-width: 4; }
.stk-g .sk-fill { fill: var(--panel-2); }
.stk-g .sk-y { stroke: var(--yel); stroke-width: 8; }
.stk-g .sk-yf { fill: var(--yel); stroke: none; }
.stk-g .sk-dot { fill: var(--yel); stroke: none; }
.stk-g .sk-rp { stroke: var(--yel); stroke-width: 7; opacity: 0; transform-box: fill-box; transform-origin: center; }
.stk-g .sk-rg { stroke: rgba(244, 242, 236, .25); stroke-width: 12; }
.stk-g .sk-rgy { stroke: var(--yel); stroke-width: 12; stroke-dasharray: 1 1; stroke-dashoffset: .3; transform: rotate(-90deg); transform-box: fill-box; transform-origin: center; }
.stk-g .sk-arc { stroke: var(--yel); stroke-width: 9; stroke-dasharray: 2 20; }
.stk-g .sk-hb { stroke: var(--yel); stroke-width: 12; stroke-dasharray: 1 1; stroke-dashoffset: .3; }
.stk-g text { fill: var(--fg); font: 700 52px/1 var(--k-cjk); text-anchor: middle; }
.stk-g text.sk-k { font: 700 56px/1 var(--k-latin); }
.stk-g text.sk-s { fill: var(--fg-2); font-size: 40px; font-weight: 600; }
.pg.cur .stk-w.on .stk-g .sk-rp { animation: stkRip 1.8s var(--ez-out) infinite; }
.pg.cur .stk-w.on .stk-g .sk-r2 { animation-delay: .6s; }
.pg.cur .stk-w.on .stk-g :is(.sk-rgy, .sk-hb) { animation: stkHold 2.4s var(--ez-io) infinite; }
.pg.cur .stk-w.on .stk-g .sk-arc { animation: stkArc 1.4s linear infinite; }
.pg.cur .stk-w.on .stk-g .sk-prs { animation: stkPress 1.8s var(--ez-io) infinite; }
@keyframes stkRip { 0% { opacity: .9; scale: 1; } 100% { opacity: 0; scale: 2.4; } }
@keyframes stkHold { 0%, 12% { stroke-dashoffset: 1; } 70%, 100% { stroke-dashoffset: 0; } }
@keyframes stkArc { to { stroke-dashoffset: -88; } }
@keyframes stkPress { 0%, 40%, 100% { translate: 0 0; } 15%, 25% { translate: 0 10px; } }
/* 右边的名字 */
.stk-ls { position: absolute; left: 0; top: 0; overflow: visible; }
.stk-ls path { fill: none; stroke: var(--fg); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
.stk-ls path.sk-y { stroke: var(--yel); }
.stk-ls .sk-jd { fill: var(--fg); transition: opacity 200ms linear; }
.stk-ls .sk-jd:not(.on) { opacity: 0; }
.stk-js, .stk-jm, .stk-tg { position: absolute; transform: translateY(-50%); white-space: nowrap; }
.stk-js { font-size: 28px; line-height: 1; font-weight: 600; color: var(--fg-2); }
.stk-jm { display: flex; align-items: center; gap: 10px; font-size: 34px; line-height: 1; font-weight: 700; color: var(--fg); -webkit-text-stroke: .015em currentColor; }
.stk-jm .stk-li { flex: none; color: var(--yel); }
.stk-tg { display: inline-flex; align-items: center; height: 42px; padding: 0 14px; border-radius: 10px; font-size: 24px; font-weight: 700; }
.stk-tg.sk-ty { background: var(--yel); color: var(--blk); }
.stk-tg.sk-to { border: 1.5px solid var(--fg-2); color: var(--fg); }
`;
  const st = document.createElement('style');
  st.textContent = CSS;
  document.head.appendChild(st);

  function html(o) {
    const at = o.at, out = at + 1, n = o.planes.length, s = o.s, W = o.W, H = o.H, cx = o.cx, cy = o.cy;
    const rcx = s * (W / 2 * C + H / 2 * S), rcy = s * .5 * (-W / 2 * S + H / 2 * C);
    const mid = (cy[0] + cy[n - 1]) / 2;
    const inn = `data-in="${at}" data-out="${out}"`;
    const ISO = `scale(${s}) rotateX(60deg) rotateZ(-40deg) translate(${-W / 2}px, ${-H / 2}px)`;   // 原点在层中心
    const planes = o.planes.map((p, i) => `<div class="stk-w" ${inn} style="--k:${i};--dy:${(mid - cy[i]).toFixed(1)}px;left:${cx}px;top:${cy[i]}px;z-index:${n - i}"><div class="stk-fl"><div class="stk-pl${p.cls ? ' ' + p.cls : ''}" style="width:${W}px;height:${H}px;transform:${ISO}"><i class="sk-gl"></i><div class="sk-cv">${p.html || ''}</div><i class="sk-pn"></i></div></div></div>`).join('');

    // 右边的线和字
    const LX = cx + rcx, LY = cy.map((y) => y + rcy);
    const subs = o.planes.map((p) => p.sub || '');
    const subW = Math.max(...subs.map((t) => t.length)) * 28;
    const SUBX = LX + 60, BX = SUBX + subW + 26, MX = BX + 34;
    const fe = o.fe, f0 = fe[0], f1 = fe[fe.length - 1], FM = (LY[f0] + LY[f1]) / 2;
    const ix = o.ix, da = o.da;
    let k = 6;
    const jd = (d, i, cls = '') => `<path class="draw${cls ? ' ' + cls : ''}" ${inn} style="--i:${i}" pathLength="1" d="${d}"/>`;
    const parts = [];
    LY.forEach((y, i) => parts.push(`<circle class="sk-jd" ${inn} style="--i:${k + i}" cx="${LX.toFixed(1)}" cy="${y.toFixed(1)}" r="6"/>`));
    fe.forEach((i) => parts.push(jd(`M${LX} ${LY[i]}H${LX + 48}`, k + i)));
    parts.push(jd(`M${LX} ${LY[da]}H${LX + 48}`, k + da));
    if (subs[ix]) { parts.push(jd(`M${LX} ${LY[ix]}H${LX + 48}`, k + ix)); parts.push(jd(`M${SUBX + subs[ix].length * 28 + 12} ${LY[ix]}H${BX + 16}`, k + n)); }
    else parts.push(jd(`M${LX} ${LY[ix]}H${BX + 16}`, k + ix));
    parts.push(jd(`M${BX - 14} ${LY[f0]}H${BX}V${LY[f1]}H${BX - 14}${fe.slice(1, -1).map((i) => `M${BX - 14} ${LY[i]}H${BX}`).join('')}M${BX} ${FM}H${BX + 16}`, k + n));
    parts.push(jd(`M${SUBX + subs[da].length * 28 + 12} ${LY[da]}H${BX + 16}`, k + n));
    // 可选：先做 / 再做
    const ML = MX + 30 + 10 + 3 * 34 + 22;   // 层名的右边
    let tags = '';
    if (o.first) {
      const Y0 = LY[ix], Y1 = LY[da], YM = (Y0 + Y1) / 2;
      parts.push(jd(`M${ML} ${Y0}H${ML + 14}V${Y1}H${ML}M${ML + 14} ${YM}H${ML + 28}`, k + n + 2, 'sk-y'));
      tags += `<span class="stk-tg sk-ty" ${inn} style="--i:${k + n + 3};left:${ML + 40}px;top:${YM}px">${o.first}</span>`;
    }
    if (o.then) tags += `<span class="stk-tg sk-to" ${inn} style="--i:${k + n + 3};left:${ML}px;top:${FM}px">${o.then}</span>`;

    const labels = `<svg class="stk-ls" viewBox="0 0 1600 900" width="1600" height="900" aria-hidden="true">${parts.join('')}</svg>` +
      subs.map((t, i) => (t ? `<span class="stk-js" ${inn} style="--i:${k + i};left:${SUBX}px;top:${LY[i]}px">${t}</span>` : '')).join('') +
      [['fe', FM], ['ix', LY[ix]], ['da', LY[da]]].map(([key, y], j) => `<b class="stk-jm" ${inn} style="--i:${k + n + 1 + j};left:${MX}px;top:${y}px">${li(key)}${NAME[key]}</b>`).join('') + tags;
    return `<div class="stk${o.cls ? ' ' + o.cls : ''}">${planes}${labels}</div>`;
  }

  /* 交互层常用的手势（层内坐标）：手、点按的波纹、长按的圈 */
  const HAND = '<path d="M10 11V4.5a2 2 0 0 1 4 0V11"/><path d="M14 10.5V9a2 2 0 0 1 4 0v2"/><path d="M18 11a2 2 0 0 1 4 0v3a8 8 0 0 1-8 8h-1.6c-2.3 0-3.9-.7-5.4-2.2l-3.7-3.7a2 2 0 0 1 2.8-2.8L10 16"/>';
  const hand = (x, y, sz) => `<svg class="sk-hd" x="${x}" y="${y}" width="${sz}" height="${sz}" viewBox="0 0 24 24">${HAND}</svg>`;
  const tap = (x, y) => `<circle class="sk-rp" cx="${x}" cy="${y}" r="40"/><circle class="sk-rp sk-r2" cx="${x}" cy="${y}" r="40"/><circle class="sk-dot" cx="${x}" cy="${y}" r="14"/>${hand(x - 46, y + 2, 112)}`;
  const hold = (x, y) => `<circle class="sk-rg" cx="${x}" cy="${y}" r="54"/><circle class="sk-rgy" cx="${x}" cy="${y}" r="54" pathLength="1"/><circle class="sk-dot" cx="${x}" cy="${y}" r="14"/>${hand(x - 46, y + 2, 112)}`;

  /* 数据层「音色」：一个钢琴音的波形（琴槌一敲冲上去，几根弦的泛音一起慢慢衰减），同 P12 试音盒 1.0 那块；返回 path 的 d（层内坐标） */
  const wave = (X0, X1, Y, A) => {
    const N = 420; let d = '';
    for (let i = 0; i <= N; i++) {
      const t = i / N, env = (1 - Math.exp(-t * 70)) * Math.exp(-t * 3.4);
      const v = (Math.sin(2 * Math.PI * 9 * t) + .4 * Math.sin(2 * Math.PI * 18 * t + .6) + .18 * Math.sin(2 * Math.PI * 27 * t + 1.3)) / 1.5;
      d += `${i ? 'L' : 'M'}${(X0 + (X1 - X0) * t).toFixed(1)} ${(Y - A * env * v).toFixed(1)}`;
    }
    return d;
  };

  window.STK = { html, hand, tap, hold, wave, NAME, icon: (k, sz = 30) => li(k).replace('width="30" height="30"', `width="${sz}" height="${sz}"`) };
})();
