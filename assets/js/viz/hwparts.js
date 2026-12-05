/* 硬件是什么（第 30 页，640×540）：一台小设备的等距分解图，四层：外壳、零件（芯片、按键、喇叭、麦克风）、电路板、电池。
   v=1 四层合在一起（略错开，放大 1.25 居中）；v=2 外壳变透明，电路板上方浮起一块发光的「软件」虚影；v=3 整体缩回原大并左移，四层上下拉开，右边各出标签。
   悬停某一层（或它的标签）会把那层描成金色。底部一行说明用这页正文原话。 */
(function () {
  'use strict';
  const CSS = `
.vz-hwparts .cap { display: none; }
.vz-hwparts { font-family: var(--k-cjk); color: var(--fg); --vzk: 1; }
.vz-hwparts.inst { --vzk: 0; }
.vz-hwparts svg { position: absolute; left: 0; top: 0; width: 640px; height: 540px; display: block; overflow: visible; }
.vz-hwparts .rig { transform-origin: 213px 237px; transform: translate(100px, 30px) scale(1.25); transition: transform .8s var(--ease); transition-duration: calc(var(--vzk) * .8s); }
.vz-hwparts.v3 .rig { transform: none; }
.vz-hwparts .layer, .vz-hwparts .ghost { transition: transform .8s var(--ease), opacity .6s var(--ease); transition-duration: calc(var(--vzk) * .8s), calc(var(--vzk) * .6s); }
.vz-hwparts .layer { opacity: .3; }
.vz-hwparts.v1 .layer { opacity: 1; }
.vz-hwparts .shf, .vz-hwparts .shd { transition: fill-opacity .7s var(--ease), opacity .7s var(--ease); transition-duration: calc(var(--vzk) * .7s); }
.vz-hwparts.v2 .shell .shf { fill-opacity: .1; }
.vz-hwparts.v2 .shell .shd { opacity: .18; }
.vz-hwparts .ghost { opacity: 0; }
.vz-hwparts.v2 .ghost { opacity: 1; }
.vz-hwparts.v3 .ghost { opacity: 0; }
.vz-hwparts.v3 .shell .shf { fill-opacity: 1; }
.vz-hwparts.v3 .shell .shd { opacity: 1; }
.vz-hwparts .gin { animation: vzhp-breathe 3.2s ease-in-out infinite; }
.vz-hwparts.v3 .gin, .vz-hwparts.inst .gin { animation: none; }
@keyframes vzhp-breathe { 0%, 100% { opacity: .72; } 50% { opacity: 1; } }
.vz-hwparts .gf { stroke-dasharray: 7 5; }
.vz-hwparts .lead { opacity: 0; transition: opacity .5s var(--ease); transition-duration: calc(var(--vzk) * .5s); transition-delay: calc(var(--vzk) * .4s); }
.vz-hwparts.v3 .lead { opacity: 1; }
.vz-hwparts .layer.hot polygon, .vz-hwparts .layer.hot path, .vz-hwparts .layer.hot ellipse, .vz-hwparts .layer.hot polyline, .vz-hwparts .layer.hot line { stroke: var(--gold-2); }
.vz-hwparts .layer.hot .nos { stroke: none; }
.vz-hwparts .lb { position: absolute; left: 408px; width: 232px; opacity: 0; transform: translateX(-10px); transition: opacity .5s var(--ease), transform .5s var(--ease); transition-duration: calc(var(--vzk) * .5s); line-height: 1.2; cursor: default; }
.vz-hwparts.v3 .lb { opacity: 1; transform: none; }
.vz-hwparts.v3 .lb-3 { transition-delay: calc(var(--vzk) * .35s); }
.vz-hwparts.v3 .lb-2 { transition-delay: calc(var(--vzk) * .45s); }
.vz-hwparts.v3 .lb-1 { transition-delay: calc(var(--vzk) * .55s); }
.vz-hwparts.v3 .lb-0 { transition-delay: calc(var(--vzk) * .65s); }
.vz-hwparts .lb b { display: block; font-size: 26px; font-weight: 700; letter-spacing: .04em; transition: color .3s; }
.vz-hwparts .lb small { display: block; margin-top: 3px; font-size: 18px; color: var(--fg-2); white-space: nowrap; }
.vz-hwparts .lb.hot b { color: var(--gold); }
.vz-hwparts .cap { position: absolute; left: 0; right: 230px; bottom: 10px; height: 34px; font-size: 22px; line-height: 34px; color: var(--fg-2); padding-left: 18px; }
.vz-hwparts .cap::before { content: ''; position: absolute; left: 0; top: 12px; width: 8px; height: 8px; background: var(--gold); }
.vz-hwparts .cap span { position: absolute; left: 18px; right: 0; top: 0; opacity: 0; transform: translateY(6px); transition: opacity .22s var(--ease), transform .22s var(--ease); transition-duration: calc(var(--vzk) * .22s); white-space: nowrap; }
.vz-hwparts[data-cap="1"] .c1, .vz-hwparts[data-cap="2"] .c2, .vz-hwparts[data-cap="3"] .c3 { opacity: 1; transform: none; transition-duration: calc(var(--vzk) * .5s); transition-delay: calc(var(--vzk) * .22s); }
.vz-hwparts .cap { opacity: 0; transition: opacity .4s; transition-duration: calc(var(--vzk) * .4s); }
.vz-hwparts.v1 .cap { opacity: 1; }
.vz-hwparts text { font-family: var(--k-cjk); }
`;
  const G = '#f5c400', G2 = '#ffd84a', GD = 'rgba(245,196,0,.16)', FG2 = '#bdb7aa', MU = '#7d786e', L2 = '#3a362f', P1 = '#15130f', P2 = '#1d1a15', INK = '#0d0c0a';
  const C = Math.cos(Math.PI / 6), S = .36, K = 1.25, X0 = 170, D = 320 * S * K;   // 压扁一点的等距：横向 .866，纵向 .36
  const P = (x, y, z) => [X0 + (x - y) * C * K, (x + y) * S * K - (z || 0)];
  const f = (n) => Math.round(n * 10) / 10;
  const pts = (a) => a.map((p) => f(p[0]) + ',' + f(p[1])).join(' ');
  const oct = (x0, y0, x1, y1, c) => [[x0 + c, y0], [x1 - c, y0], [x1, y0 + c], [x1, y1 - c], [x1 - c, y1], [x0 + c, y1], [x0, y1 - c], [x0, y0 + c]];
  const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  // 一块有厚度的板：先画朝向观众的侧面，再画顶面
  function slab(poly, z, h, top, side, stroke, cls) {
    const cx = poly.reduce((s, p) => s + p[0], 0) / poly.length, cy = poly.reduce((s, p) => s + p[1], 0) / poly.length;
    const at = `stroke="${stroke}" stroke-width="2" stroke-linejoin="round"${cls ? ` class="${cls}"` : ''}`;
    let s = '';
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length], ex = b[0] - a[0], ey = b[1] - a[1];
      let nx = ey, ny = -ex; const mx = (a[0] + b[0]) / 2 - cx, my = (a[1] + b[1]) / 2 - cy;
      if (nx * mx + ny * my < 0) { nx = -nx; ny = -ny; }
      if (nx + ny <= 0) continue;
      s += `<polygon points="${pts([P(a[0], a[1], z), P(b[0], b[1], z), P(b[0], b[1], z + h), P(a[0], a[1], z + h)])}" fill="${side}" ${at}/>`;
    }
    return s + `<polygon points="${pts(poly.map((p) => P(p[0], p[1], z + h)))}" fill="${top}" ${at}/>`;
  }
  const RX = (r) => f(r * C * Math.SQRT2 * K), RY = (r) => f(r * S * Math.SQRT2 * K);
  function cyl(cx, cy, r, z, h, top, side, stroke) {
    const [X, Yb] = P(cx, cy, z), Yt = Yb - h, rx = RX(r), ry = RY(r);
    return `<path d="M ${f(X - rx)} ${f(Yb)} A ${rx} ${ry} 0 0 0 ${f(X + rx)} ${f(Yb)} L ${f(X + rx)} ${f(Yt)} A ${rx} ${ry} 0 0 1 ${f(X - rx)} ${f(Yt)} Z" fill="${side}" stroke="${stroke}" stroke-width="2"/><ellipse cx="${f(X)}" cy="${f(Yt)}" rx="${rx}" ry="${ry}" fill="${top}" stroke="${stroke}" stroke-width="2"/>`;
  }
  const ell = (cx, cy, r, z, fill, stroke, sw, cls) => { const [X, Y] = P(cx, cy, z); return `<ellipse cx="${f(X)}" cy="${f(Y)}" rx="${RX(r)}" ry="${RY(r)}" fill="${fill}" stroke="${stroke || 'none'}" stroke-width="${sw || 2}"${cls ? ` class="${cls}"` : ''}/>`; };
  const line = (arr, z, stroke, w, dash) => `<polyline points="${pts(arr.map((p) => P(p[0], p[1], z)))}" fill="none" stroke="${stroke}" stroke-width="${w || 2}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const dot = (x, y, z, r, fill, cls) => { const [X, Y] = P(x, y, z); return `<circle cx="${f(X)}" cy="${f(Y)}" r="${r}" fill="${fill}"${cls ? ` class="${cls}"` : ''}/>`; };
  const ring = (cx, cy, r, n, z, rad, fill, cls) => { let s = ''; for (let i = 0; i < n; i++) { const t = (i / n) * Math.PI * 2; s += dot(cx + r * Math.cos(t), cy + r * Math.sin(t), z, rad, fill, cls); } return s; };

  const H = [14, 6, 10, 22];                 // 厚度：电池、电路板、零件（芯片）、外壳
  const LC = [0, 22, 34, 62], LE = [0, 95, 180, 270];   // 合起来 / 拉开 时各层抬高多少
  const OUT = '#a8a295';
  function battery() {
    return slab(oct(30, 26, 170, 94, 4), 0, 14, P2, P1, OUT) + `<polygon points="${pts(rect(50, 50, 140, 70).map((p) => P(p[0], p[1], 14)))}" fill="${L2}"/>` +
      `<polygon points="${pts(rect(156, 53, 166, 67).map((p) => P(p[0], p[1], 14)))}" fill="${G}"/>` + line([[60, 60], [128, 60]], 14, MU, 2);
  }
  function board() {
    let s = slab(oct(14, 14, 186, 106, 6), 0, 6, P2, P1, OUT);
    s += line([[24, 24], [60, 24], [68, 32], [68, 52]], 6, MU) + line([[24, 96], [58, 96], [64, 90], [92, 90]], 6, MU) + line([[128, 60], [144, 60]], 6, MU) + line([[120, 30], [150, 30], [160, 42]], 6, MU) + line([[96, 84], [96, 100], [130, 100]], 6, MU) + line([[40, 40], [40, 84]], 6, L2) + line([[170, 50], [170, 90]], 6, L2);
    s += dot(68, 52, 6, 3, G) + dot(92, 90, 6, 3, G) + dot(144, 60, 6, 3, G) + dot(160, 42, 6, 3, G) + dot(130, 100, 6, 3, G);
    s += `<polygon points="${pts(rect(76, 40, 116, 80).map((p) => P(p[0], p[1], 6)))}" fill="none" stroke="${G}" stroke-width="1.5" stroke-dasharray="4 4" opacity=".7"/>`;
    s += ell(160, 60, 12, 6, 'none', G, 1.5) + ell(40, 60, 22, 6, 'none', L2, 1.5) + ell(150, 100, 5, 6, 'none', G, 1.5);
    [[22, 22], [178, 22], [22, 98], [178, 98]].forEach((p) => { s += ell(p[0], p[1], 3, 6, INK, L2, 1.5); });
    return s;
  }
  function parts() {
    let s = slab(rect(76, 40, 116, 80), 0, 10, P2, P1, OUT);
    for (let i = 0; i < 5; i++) { const x = 80 + i * 8, y = 44 + i * 8; s += line([[x, 80], [x, 88]], 2, FG2, 2) + line([[116, y], [124, y]], 2, FG2, 2); }
    s += `<polygon points="${pts(rect(86, 50, 106, 70).map((p) => P(p[0], p[1], 10)))}" fill="${GD}" stroke="${G}" stroke-width="1.5"/>` + dot(89, 53, 10, 2, G);
    s += cyl(160, 60, 12, 0, 10, P2, P1, OUT) + ell(160, 60, 6, 10, 'none', G, 1.5);
    s += cyl(40, 60, 22, 0, 5, P2, P1, OUT) + ring(40, 60, 13, 8, 5, 2.2, MU, 'nos') + ring(40, 60, 6, 4, 5, 2.2, MU, 'nos') + dot(40, 60, 5, 2.2, MU, 'nos');
    s += cyl(150, 100, 5, 0, 4, P2, P1, OUT) + dot(150, 100, 4, 2, INK, 'nos');
    return s;
  }
  function shell() {
    return slab(oct(0, 0, 200, 120, 16), 0, 22, P2, P1, OUT, 'shf') + `<g class="shd">${ring(40, 60, 12, 8, 22, 2.2, INK, 'nos')}${dot(40, 60, 22, 2.2, INK, 'nos')}${ell(160, 60, 13, 22, INK, L2, 1.5, 'nos')}${dot(184, 16, 22, 2.5, G, 'nos')}</g>`;
  }
  function ghost() {
    const [tx, ty] = P(96, 60, 14);
    return `<g class="gin" filter="url(#vzhp-glow)">${slab(rect(66, 30, 126, 90), 0, 14, GD, 'rgba(245,196,0,.07)', G, 'gf')}<text x="${f(tx)}" y="${f(ty)}" text-anchor="middle" dominant-baseline="central" font-size="26" font-weight="700" fill="${G2}" stroke="${INK}" stroke-width="5" style="paint-order:stroke">软件</text></g>`;
  }
  // 每层标签往右引一条线：从那层顶面最右边的点拉到 x=416
  const LEAD = [P(170, 26, 14), P(186, 14, 6), P(116, 40, 10), P(200, 0, 22)];
  const lead = (i) => `<line class="lead" x1="${f(LEAD[i][0])}" y1="${f(LEAD[i][1])}" x2="400" y2="${f(LEAD[i][1])}" stroke="${L2}" stroke-width="2"/><circle class="lead nos" cx="${f(LEAD[i][0])}" cy="${f(LEAD[i][1])}" r="3.5" fill="${G}"/>`;
  const NAMES = [['电池'], ['电路板'], ['零件', '芯片 · 按键', '喇叭 · 麦克风'], ['外壳']];
  const Y0 = (L) => Math.round(250 - (D - L[3] - H[3]) / 2);

  window.VIZ = window.VIZ || {};
  window.VIZ.hwparts = {
    mount(el, ctx) {
      if (!document.getElementById('viz-hwparts')) { const st = document.createElement('style'); st.id = 'viz-hwparts'; st.textContent = CSS; document.head.appendChild(st); }
      el.classList.add('vz-hwparts');
      const esc = ctx && ctx.deck && ctx.deck.esc ? ctx.deck.esc : (s) => String(s);
      const B = (ctx && ctx.page && ctx.page.bullets) || [];
      const caps = [B[0] || '看得见、摸得着的那一半', B[1] || '软件要跑，得有它', B[2] || '零件、电路板、外壳、电池，都算'];
      const y0e = Y0(LE);
      el.innerHTML = `<svg viewBox="0 0 640 540" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><filter id="vzhp-glow" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>` +
        `<g class="rig"><g class="layer l0" data-i="0">${lead(0)}${battery()}</g><g class="layer l1" data-i="1">${lead(1)}${board()}</g><g class="layer l2" data-i="2">${lead(2)}${parts()}</g><g class="ghost">${ghost()}</g><g class="layer l3 shell" data-i="3">${lead(3)}${shell()}</g></g></svg>` +
        NAMES.map((n, i) => `<div class="lb lb-${i}" data-i="${i}" style="top:${f(y0e + LEAD[i][1] - LE[i] - 16)}px"><b>${n[0]}</b>${n.slice(1).map((t) => `<small>${t}</small>`).join('')}</div>`).join('') +
        `<div class="cap"><span class="c1">${esc(caps[0])}</span><span class="c2">${esc(caps[1])}</span><span class="c3">${esc(caps[2])}</span></div>`;
      const layers = [].slice.call(el.querySelectorAll('.layer')), gh = el.querySelector('.ghost'), labs = [].slice.call(el.querySelectorAll('.lb'));
      let v = 0;
      const apply = (inst) => {
        if (inst) el.classList.add('inst');
        const L = v >= 3 ? LE : LC, y0 = Y0(L);
        layers.forEach((g, i) => { g.style.transform = `translate(0px, ${y0 - L[i]}px)`; });
        gh.style.transform = `translate(0px, ${y0 - (L[2] + H[2] + 16) + (v >= 2 ? 0 : 30)}px)`;
        el.classList.toggle('v1', v >= 1); el.classList.toggle('v2', v >= 2); el.classList.toggle('v3', v >= 3);
        el.dataset.cap = String(Math.min(v, 3));
        if (inst) { void el.offsetWidth; el.classList.remove('inst'); }
      };
      apply(true);
      // 悬停：层和标签互相点亮
      let hot = -1;
      const setHot = (i) => { if (i === hot) return; hot = i; layers.forEach((g) => g.classList.toggle('hot', +g.dataset.i === i)); labs.forEach((b) => b.classList.toggle('hot', +b.dataset.i === i)); };
      const onMove = (e) => { const t = e.target.closest ? e.target.closest('.layer, .lb') : null; setHot(t && v >= 1 ? +t.dataset.i : -1); };
      const onLeave = () => setHot(-1);
      el.addEventListener('mousemove', onMove); el.addEventListener('mouseleave', onLeave);
      return {
        step(n, inst) { v = Math.max(v, n | 0); apply(!!inst); },
        destroy() { el.removeEventListener('mousemove', onMove); el.removeEventListener('mouseleave', onLeave); el.classList.remove('vz-hwparts', 'v1', 'v2', 'v3', 'inst'); delete el.dataset.cap; el.innerHTML = ''; },
        resize() { }
      };
    }
  };
})();
