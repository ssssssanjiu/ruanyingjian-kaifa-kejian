/* 第 37 页「输出」：三个输出器件竖排，左边是「数」，一条线送到右边的器件。v=1 灯：LED 慢慢亮灭；v=2 屏幕：8×6 点阵一个个点亮拼出音符；
   v=3 喇叭：一串数字 → 一条电压线 → 纸盆前后振动 + 声波弧线；v=4 三条汇到「把数变回人能看见、听见的东西」。闲置时只有当前这行在动。 */
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg', E = 'cubic-bezier(.16,1,.3,1)';
  const GOLD = '#f5c400', GOLD2 = '#ffd84a', FG = '#f3efe6', FG2 = '#bdb7aa', MUTE = '#7d786e', LINE = '#2a2722', LINE2 = '#3a362f', PANEL = '#15130f';
  const CSS = `
.vz-outputs svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.vz-outputs text { font-family: var(--k-cjk); }
.vz-outputs .t { transition: opacity .6s ${E}, transform .5s ${E}, stroke .6s, fill .6s; }
.vz-outputs.inst .t { transition: none; }
.vz-outputs .hide { opacity: 0; }
.vz-outputs .row { opacity: .25; }
.vz-outputs .row.on, .vz-outputs .row.was { opacity: 1; }
.vz-outputs .ico { fill: none; stroke: ${MUTE}; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
.vz-outputs .on .ico { stroke: ${FG}; }
.vz-outputs .was .ico { stroke: ${FG2}; }
.vz-outputs .lb { font-size: 20px; fill: ${MUTE}; }
.vz-outputs .on .lb { fill: ${FG}; }
.vz-outputs .was .lb { fill: ${FG2}; }
.vz-outputs .num { font-family: var(--k-disp); fill: ${MUTE}; letter-spacing: .06em; }
.vz-outputs .on .num { fill: ${FG2}; }
.vz-outputs .was .num { fill: ${FG2}; }
.vz-outputs .num.big { font-size: 46px; }
.vz-outputs .on .num.big { fill: ${GOLD}; }
.vz-outputs .num.sm { font-size: 20px; letter-spacing: 0; }
.vz-outputs .num.sm.lit { fill: ${GOLD}; }
.vz-outputs .was .num.sm.lit { fill: ${FG2}; }
.vz-outputs .sig { fill: none; stroke: ${GOLD}; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
.vz-outputs .was .sig { stroke: ${FG2}; }
.vz-outputs .row:not(.on):not(.was) .sig { opacity: 0; }
.vz-outputs .flow { fill: none; stroke: ${GOLD2}; stroke-width: 3.5; stroke-linecap: round; opacity: 0; filter: url(#vzo-glow); }
.vz-outputs .on .flow.go { opacity: 1; }
.vz-outputs .dome { fill: ${GOLD}; fill-opacity: .1; }
.vz-outputs .halo { fill: ${GOLD}; opacity: 0; filter: url(#vzo-blur); }
.vz-outputs .was .dome, .vz-outputs .was .halo { fill: ${FG2}; }
.vz-outputs .px { fill: ${LINE2}; }
.vz-outputs .px.lit { fill: ${GOLD}; }
.vz-outputs .was .px.lit { fill: ${FG2}; }
.vz-outputs .arc { fill: none; stroke: ${GOLD}; stroke-width: 2.5; stroke-linecap: round; }
.vz-outputs .was .arc { stroke: ${FG2}; }
.vz-outputs .bus { fill: none; stroke: ${GOLD}; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
.vz-outputs .bus.breathe { animation: vzo-breathe 3.2s ease-in-out infinite; }
@keyframes vzo-breathe { 0%, 100% { opacity: .55; } 50% { opacity: 1; } }
.vz-outputs .tag { font-size: 26px; font-weight: 600; fill: ${FG}; }
`;
  const Y = [92, 232, 372], X0 = 150, X1 = 468, BUSX = 622, TAG = { cx: 320, y: 470, h: 62, wMax: 460 };
  const NOTE = ['00111111', '00100001', '00100001', '00100001', '11100111', '11100111'];     // 8×6 的一对八分音符
  const NUMS = [['87', '112', '140'], ['96', '52', '31'], ['60', '101', '77']];
  function mk(tag, attrs, parent) { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); if (parent) parent.appendChild(n); return n; }
  const txt = (parent, x, y, s, cls, anchor) => { const t = mk('text', { x, y, class: cls, 'text-anchor': anchor || 'start' }, parent); t.textContent = s; return t; };
  const pts = (arr) => arr.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  const flat = (y) => `M${X0} ${y} L${X1} ${y}`;
  function bitsPath(y) { const bits = (NOTE[4] + NOTE[0] + NOTE[1] + NOTE[5]).split(''), w = (X1 - X0) / bits.length, a = []; bits.forEach((b, i) => { const yy = y + (b === '1' ? -11 : 11); a.push([X0 + i * w, yy]); a.push([X0 + (i + 1) * w, yy]); }); return pts(a); }
  function wavePath(y) { const a = []; for (let x = X0; x <= X1; x += 2) { const t = (x - X0) / (X1 - X0), env = Math.min(1, t / .06) * Math.min(1, (1 - t) / .08 + .2); a.push([x, y - env * 22 * (.6 * Math.sin(x / 9) + .3 * Math.sin(x / 3.6 + 1.2) + .12 * Math.sin(x / 1.7 + 2.5))]); } return pts(a); }

  window.VIZ = window.VIZ || {};
  window.VIZ.outputs = {
    mount(el, ctx) {
      if (!document.getElementById('viz-outputs')) { const s = document.createElement('style'); s.id = 'viz-outputs'; s.textContent = CSS; document.head.appendChild(s); }
      el.classList.add('vz-outputs'); el.innerHTML = '';
      const page = ctx && ctx.page || {}, bullets = page.bullets || [];
      const names = ['灯', '屏幕', '喇叭'].map((d, i) => { const m = /^([^：:]{1,6})[：:]/.exec(bullets[i] || ''); return m ? m[1] : d; });
      const svg = mk('svg', { viewBox: '0 0 640 540' }, el);
      const defs = mk('defs', {}, svg);
      const f1 = mk('filter', { id: 'vzo-glow', x: '-40%', y: '-200%', width: '180%', height: '500%' }, defs);
      mk('feGaussianBlur', { stdDeviation: 3, result: 'b' }, f1); const m1 = mk('feMerge', {}, f1); mk('feMergeNode', { in: 'b' }, m1); mk('feMergeNode', { in: 'SourceGraphic' }, m1);
      const f2 = mk('filter', { id: 'vzo-blur', x: '-100%', y: '-100%', width: '300%', height: '300%' }, defs); mk('feGaussianBlur', { stdDeviation: 10 }, f2);

      const rows = Y.map((y, i) => {
        const g = mk('g', { class: 'row t', 'data-i': i }, svg);
        txt(g, X0, y - 40, '数', 'lb'); txt(g, 550, y - 56, names[i], 'lb', 'middle');
        mk('line', { x1: X0, y1: y, x2: X1 + 6, y2: y, stroke: LINE, 'stroke-width': 2 }, g);
        mk('path', { d: `M${X1} ${y - 6} L${X1 + 10} ${y} L${X1} ${y + 6} Z`, fill: LINE2 }, g);
        const d = i === 0 ? flat(y) : i === 1 ? bitsPath(y) : wavePath(y);
        const sig = mk('path', { class: 'sig t' + (i === 0 ? ' hide' : ''), d }, g);
        const flow = mk('path', { class: 'flow', d }, g);
        const R = { g, y, sig, flow, len: sig.getTotalLength() };
        if (i === 0) {                     // 左边一个大数 1/0，右边一颗 LED
          R.big = txt(g, 70, y + 16, '0', 'num big', 'middle');
          R.halo = mk('circle', { class: 'halo', cx: 548, cy: y - 10, r: 30 }, g);
          R.dome = mk('path', { class: 'dome ico t', d: `M532 ${y + 6} V${y - 14} A16 16 0 0 1 564 ${y - 14} V${y + 6} Z` }, g);
          mk('line', { class: 'ico', x1: 526, y1: y + 6, x2: 570, y2: y + 6 }, g);
          mk('line', { class: 'ico', x1: 541, y1: y + 6, x2: 541, y2: y + 36 }, g); mk('line', { class: 'ico', x1: 555, y1: y + 6, x2: 555, y2: y + 30 }, g);
        } else if (i === 1) {              // 左边 8×6 的 0/1，右边 8×6 点阵
          R.bits = []; R.px = [];
          NOTE.forEach((r, ri) => r.split('').forEach((b, ci) => { R.bits.push(txt(g, 20 + ci * 14.5, y - 40 + ri * 19, b, 'num sm')); }));
          mk('rect', { class: 'ico', x: 494, y: y - 46, width: 112, height: 92, rx: 6, fill: PANEL }, g);
          NOTE.forEach((r, ri) => r.split('').forEach((b, ci) => { R.px.push({ el: mk('circle', { class: 'px t', cx: 504.5 + ci * 13, cy: y - 32.5 + ri * 13, r: 4.6 }, g), on: b === '1' }); }));
        } else {                           // 左边一串数，右边喇叭：磁铁 + 纸盆（会振）+ 声波
          R.nums = []; NUMS.forEach((line, li) => line.forEach((s, k) => R.nums.push(txt(g, 22 + k * 40, y - 16 + li * 23, s, 'num sm'))));
          mk('rect', { class: 'ico', x: 494, y: y - 14, width: 18, height: 28, rx: 2, fill: PANEL }, g);
          R.cone = mk('g', { class: 'cone' }, g);
          mk('path', { class: 'ico', d: `M512 ${y - 10} L548 ${y - 32} V${y + 32} L512 ${y + 10} Z`, fill: PANEL }, R.cone);
          mk('path', { class: 'ico', d: `M548 ${y - 8} a8 8 0 0 1 0 16`, 'stroke-width': 2 }, R.cone);
          R.arcs = [18, 32, 46].map((r) => { const a = 38 * Math.PI / 180, sx = 552 + r * Math.cos(a), sy = r * Math.sin(a); return mk('path', { class: 'arc hide t', d: `M${sx.toFixed(1)} ${(y - sy).toFixed(1)} A${r} ${r} 0 0 1 ${sx.toFixed(1)} ${(y + sy).toFixed(1)}` }, g); });
        }
        return R;
      });
      // v=4：汇线 + 标签（标签文字跟第 4 条正文冒号后面走，框按文字宽度来；改 data 不用改这里）
      const tm = /[：:]\s*(.+)$/.exec(String(bullets[3] || '').replace(/\[\[|\]\]/g, ''));
      const tagG = mk('g', { class: 'tagG hide t' }, svg);
      const tagT = txt(tagG, TAG.cx, TAG.y + 40, tm ? tm[1] : '把数变回人能看见、听见的东西', 'tag', 'middle');
      const tagW = Math.min(TAG.wMax, Math.ceil(tagT.getComputedTextLength()) + 48), tagX = TAG.cx - tagW / 2;
      tagG.insertBefore(mk('rect', { x: tagX, y: TAG.y, width: tagW, height: TAG.h, rx: 8, fill: PANEL, stroke: GOLD, 'stroke-width': 2 }), tagT);
      const bus = mk('g', { class: 'busG hide t' }, svg);
      const busPath = mk('path', { class: 'bus', d: `M574 ${Y[0]} H${BUSX} M608 ${Y[1]} H${BUSX} M604 ${Y[2]} H${BUSX} M${BUSX} ${Y[0]} V${TAG.y + TAG.h / 2} H${tagX + tagW + 2}` }, bus);


      let timers = [], anims = [], raf = 0, loopRow = -1, loopAt = 0, dead = false;
      const later = (fn, ms) => { const id = setTimeout(() => { timers = timers.filter((x) => x !== id); if (!dead) fn(); }, ms); timers.push(id); return id; };
      const an = (node, kf, opt) => { const a = node.animate(kf, opt); anims.push(a); a.onfinish = () => { anims = anims.filter((x) => x !== a); }; return a; };
      const draw = (path, dur, delay, instant) => {
        const L = path.getTotalLength();
        if (instant) { path.style.strokeDasharray = ''; path.style.strokeDashoffset = ''; return; }
        path.style.strokeDasharray = L + ' ' + (L + 2); path.style.strokeDashoffset = L;
        const a = an(path, [{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: dur, delay: delay || 0, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
        a.onfinish = () => { anims = anims.filter((x) => x !== a); path.style.strokeDasharray = ''; path.style.strokeDashoffset = ''; a.cancel(); };
      };
      const setInst = (on) => { void el.offsetWidth; el.classList.toggle('inst', on); void el.offsetWidth; };   // 改类前后各逼一次重排：改完立刻按「无过渡」算一次，instant 才真的不动
      function tick(now) {                 // 当前行的慢循环（信号线画完才开始）：线上一段光流向器件；灯呼吸、数字 1/0 跟着翻；纸盆前后振
        raf = 0; if (dead || loopRow < 0) return;
        if (now < loopAt) { raf = requestAnimationFrame(tick); return; }
        const t = (now - loopAt) / 1000, r = rows[loopRow], seg = 26, per = r.len + seg;
        r.flow.style.strokeDasharray = seg + ' ' + r.len; r.flow.style.strokeDashoffset = -((t * 70) % per); r.flow.classList.add('go');
        if (loopRow === 0) { const b = (1 - Math.cos(t / 3 * 6.2832)) / 2; r.dome.style.fillOpacity = .1 + .9 * b; r.halo.style.opacity = .5 * b; r.big.textContent = b > .5 ? '1' : '0'; }
        if (loopRow === 2) { const dx = 3.2 * Math.sin(t * 6.2832 * 3); r.cone.style.transform = `translateX(${dx.toFixed(2)}px)`; if (t > .6) r.arcs.forEach((a, k) => { a.style.opacity = .35 + .65 * Math.max(0, Math.cos(((t - .6) / 1.6 - k * .15) * 6.2832)); }); }   // 声波弧线等三道都出来了再轮流亮，别用行内 opacity 盖掉入场
        raf = requestAnimationFrame(tick);
      }
      function setLoop(i, delay) {
        rows.forEach((r) => r.flow.classList.remove('go')); loopRow = i; loopAt = performance.now() + (delay || 0);
        const r0 = rows[0]; if (i !== 0) { r0.dome.style.fillOpacity = '.9'; r0.halo.style.opacity = '.3'; r0.big.textContent = '1'; }
        const r2 = rows[2]; if (i !== 2) { r2.cone.style.transform = ''; r2.arcs.forEach((a) => { a.style.opacity = ''; }); }
        if (i >= 0 && !raf) raf = requestAnimationFrame(tick);
      }
      function states(v) { rows.forEach((r, i) => { r.g.classList.toggle('on', i === v - 1); r.g.classList.toggle('was', i < v - 1 || v >= 4); }); }
      function showRow(i, instant) {
        const r = rows[i];
        if (i === 0) { r.sig.classList.remove('hide'); draw(r.sig, 500, 0, instant); return instant ? 0 : 500; }
        if (i === 1) {
          draw(r.sig, 700, 0, instant);
          r.px.forEach((p, k) => { if (!p.on) return; const on = () => { p.el.classList.add('lit'); r.bits[k].classList.add('lit'); }; if (instant) on(); else later(on, 500 + k * 28); });
          return instant ? 0 : 700;
        }
        if (instant) { r.nums.forEach((n) => n.classList.add('lit')); draw(r.sig, 0, 0, true); r.arcs.forEach((a) => a.classList.remove('hide')); return 0; }
        r.nums.forEach((n, k) => later(() => n.classList.add('lit'), 60 + k * 70));
        draw(r.sig, 800, 400);
        r.arcs.forEach((a, k) => later(() => a.classList.remove('hide'), 1250 + k * 160));
        return 1200;
      }
      function step(v, instant) {
        if (dead) return;
        if (instant) setInst(true);
        if (v >= 1 && v <= 3) { states(v); const at = showRow(v - 1, instant); setLoop(v - 1, at); }

        else if (v === 4) {
          states(4); setLoop(-1); bus.classList.remove('hide');
          if (instant) { draw(busPath, 0, 0, true); tagG.classList.remove('hide'); busPath.classList.add('breathe'); }
          else { draw(busPath, 700, 0); later(() => { tagG.classList.remove('hide'); busPath.classList.add('breathe'); }, 650); }
        }
        if (instant) setInst(false);
      }
      return {
        step,
        resize() { },
        destroy() { dead = true; timers.forEach(clearTimeout); timers = []; anims.forEach((a) => { try { a.cancel(); } catch (e) { } }); anims = []; if (raf) cancelAnimationFrame(raf); raf = 0; el.innerHTML = ''; el.classList.remove('vz-outputs', 'inst'); }
      };
    }
  };
})();
