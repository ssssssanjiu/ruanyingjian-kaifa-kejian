/* 第 33 页「输入」：三个输入器件竖排（麦克风 / 按键 / 传感器），每个右边一条「→ 电」的信号线；v=4 三条线汇到「这台机器能感觉到什么」。
   纯 SVG，640×540。step(v) 时才动，当前这行有一段慢慢流动的光（唯一的闲置循环）。 */
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg', E = 'cubic-bezier(.16,1,.3,1)';
  const GOLD = '#f5c400', GOLD2 = '#ffd84a', FG = '#f3efe6', FG2 = '#bdb7aa', MUTE = '#7d786e', LINE = '#2a2722', LINE2 = '#3a362f', PANEL = '#15130f';
  const CSS = `
.vz-inputs svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.vz-inputs text { font-family: var(--k-cjk); }
.vz-inputs .t { transition: opacity .6s ${E}, transform .5s ${E}, stroke .6s, fill .6s; }
.vz-inputs.inst .t { transition: none; }
.vz-inputs .row { opacity: .25; }
.vz-inputs .row.on, .vz-inputs .row.was { opacity: 1; }
.vz-inputs .ico { fill: none; stroke: ${MUTE}; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
.vz-inputs .on .ico { stroke: ${FG}; }
.vz-inputs .was .ico { stroke: ${FG2}; }
.vz-inputs .lb { font-size: 20px; fill: ${MUTE}; }
.vz-inputs .on .lb { fill: ${FG}; }
.vz-inputs .was .lb { fill: ${FG2}; }
.vz-inputs .sm { font-size: 20px; fill: ${FG2}; }
.vz-inputs .capt { font-size: 20px; fill: ${GOLD}; }
.vz-inputs .was .capt { fill: ${FG2}; }
.vz-inputs .sig { fill: none; stroke: ${GOLD}; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
.vz-inputs .was .sig { stroke: ${FG2}; }
.vz-inputs .row:not(.on):not(.was) .sig { opacity: 0; }
.vz-inputs .flow { fill: none; stroke: ${GOLD2}; stroke-width: 3.5; stroke-linecap: round; opacity: 0; filter: url(#vzin-glow); }
.vz-inputs .on .flow.go { opacity: 1; }
.vz-inputs .node { fill: ${PANEL}; stroke: ${LINE2}; stroke-width: 2; }
.vz-inputs .node.lit { fill: ${GOLD}; stroke: ${GOLD}; }
.vz-inputs .was .node.lit { fill: ${FG2}; stroke: ${FG2}; }
.vz-inputs .dian { font-size: 20px; fill: ${MUTE}; }
.vz-inputs .lit + .dian, .vz-inputs .on .dian.lit { fill: ${GOLD}; }
.vz-inputs .was .dian.lit { fill: ${FG2}; }
.vz-inputs .hide { opacity: 0; }
.vz-inputs .bus { fill: none; stroke: ${GOLD}; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
.vz-inputs .bus.breathe { animation: vzin-breathe 3.2s ease-in-out infinite; }
@keyframes vzin-breathe { 0%, 100% { opacity: .55; } 50% { opacity: 1; } }
.vz-inputs .tag { font-size: 26px; font-weight: 600; fill: ${FG}; }
`;
  const ROWS = [{ name: '麦克风' }, { name: '按键' }, { name: '传感器' }];
  const Y = [92, 232, 372], X0 = 150, X1 = 486, NX = 504, BUSX = 560, TAG = { cx: 316, y: 470, h: 62, wMax: 420 };

  function mk(tag, attrs, parent) { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); if (parent) parent.appendChild(n); return n; }
  const txt = (parent, x, y, s, cls, anchor) => { const t = mk('text', { x, y, class: cls, 'text-anchor': anchor || 'start' }, parent); t.textContent = s; return t; };
  const pts = (arr) => arr.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');

  // 三条信号线的形状：麦克风是声音波形，按键是方波，传感器是慢慢变的电压
  function micPath(y) { const a = []; for (let x = X0; x <= X1; x += 2) { const t = (x - X0) / (X1 - X0), env = Math.min(1, t / .06) * (1 - .25 * t); a.push([x, y - env * 24 * (.6 * Math.sin(x / 5.4) + .3 * Math.sin(x / 2.1 + 1.2) + .2 * Math.sin(x / 1.2 + 2.5))]); } return pts(a); }
  function sqPath(y) { return pts([[X0, y + 18], [196, y + 18], [196, y - 18], [286, y - 18], [286, y + 18], [330, y + 18]]); }
  function voltPath(y) { const a = []; for (let x = X0; x <= X1; x += 3) { const t = (x - X0) / (X1 - X0); a.push([x, y + 6 - 22 * (.55 * Math.sin(6.3 * t * .9 + .3) + .3 * Math.sin(6.3 * t * 1.9 + 2) + .12 * Math.sin(6.3 * t * 4.1))]); } return pts(a); }
  function bouncePath(x, y) { return pts([[x, y + 14], [x + 14, y + 14], [x + 15, y - 14], [x + 18, y + 14], [x + 20, y - 14], [x + 22, y + 14], [x + 25, y - 14], [x + 27, y + 14], [x + 30, y - 14], [x + 56, y - 14]]); }
  function cleanPath(x, y) { return pts([[x, y + 14], [x + 20, y + 14], [x + 21, y - 14], [x + 52, y - 14]]); }

  function icons(g, i, y) {               // 器件图标，画在 (20, y-50) 起的 100×100 里
    const b = mk('g', { class: 'icoG', transform: `translate(20 ${y - 50})` }, g);
    if (i === 0) {
      [26, 40, 54].forEach((r, k) => mk('path', { class: 'ico arc hide t', d: `M${82 - .866 * r} ${36 + .5 * r} A${r} ${r} 0 0 1 ${82 - .866 * r} ${36 - .5 * r}`, 'data-k': k }, b));
      mk('rect', { class: 'ico', x: 70, y: 12, width: 24, height: 46, rx: 12 }, b);
      [26, 34, 42].forEach((yy) => mk('line', { class: 'ico', x1: 76, y1: yy, x2: 88, y2: yy, 'stroke-width': 1.5 }, b));
      mk('path', { class: 'ico', d: 'M60 40 a22 22 0 0 0 44 0' }, b);
      mk('line', { class: 'ico', x1: 82, y1: 62, x2: 82, y2: 80 }, b); mk('line', { class: 'ico', x1: 66, y1: 80, x2: 98, y2: 80 }, b);
    } else if (i === 1) {
      mk('rect', { class: 'ico', x: 34, y: 54, width: 68, height: 22, rx: 4 }, b);
      [44, 92].forEach((x) => mk('line', { class: 'ico', x1: x, y1: 76, x2: x, y2: 90 }, b));
      mk('rect', { class: 'ico cap t', x: 54, y: 36, width: 28, height: 20, rx: 6 }, b);
      mk('path', { class: 'ico finger hide t', d: 'M68 4 v22 M60 14 l8 10 l8 -10', 'stroke-width': 2 }, b);
    } else {
      const rows = [['温度', 17], ['光', 50], ['动作', 83]];
      rows.forEach((r, k) => {
        const s = mk('g', { class: 'sen hide t', 'data-k': k, transform: `translate(0 ${r[1]})` }, b), cx = 20;
        if (k === 0) { mk('rect', { class: 'ico', x: cx - 4, y: -14, width: 8, height: 18, rx: 4 }, s); mk('circle', { class: 'ico', cx, cy: 8, r: 5.5 }, s); mk('line', { class: 'ico', x1: cx, y1: -6, x2: cx, y2: 6, 'stroke-width': 3 }, s); }
        else if (k === 1) { mk('circle', { class: 'ico', cx, cy: 0, r: 5.5 }, s); for (let a = 0; a < 8; a++) { const q = a * Math.PI / 4; mk('line', { class: 'ico', x1: cx + 9 * Math.cos(q), y1: 9 * Math.sin(q), x2: cx + 13 * Math.cos(q), y2: 13 * Math.sin(q) }, s); } }
        else { mk('circle', { class: 'ico', cx: cx + 1, cy: -10, r: 3.2 }, s); mk('path', { class: 'ico', d: `M${cx + 1} -6 l-1 8 l-5 9 M${cx} 2 l6 7 M${cx + 1} -3 l6 4 M${cx + 1} -3 l-6 3` }, s); mk('path', { class: 'ico', d: `M${cx - 14} -5 h5 M${cx - 16} 2 h4`, 'stroke-width': 1.5 }, s); }
        txt(s, 34, 7, r[0], 'sm');
      });
    }
  }

  window.VIZ = window.VIZ || {};
  window.VIZ.inputs = {
    mount(el, ctx) {
      if (!document.getElementById('viz-inputs')) { const s = document.createElement('style'); s.id = 'viz-inputs'; s.textContent = CSS; document.head.appendChild(s); }
      el.classList.add('vz-inputs'); el.innerHTML = '';
      const page = ctx && ctx.page || {}, bullets = page.bullets || [];
      const names = ROWS.map((r, i) => { const m = /^([^：:]{1,6})[：:]/.exec(bullets[i] || ''); return m ? m[1] : r.name; });
      const svg = mk('svg', { viewBox: '0 0 640 540' }, el);
      const defs = mk('defs', {}, svg);
      const f = mk('filter', { id: 'vzin-glow', x: '-40%', y: '-200%', width: '180%', height: '500%' }, defs);
      mk('feGaussianBlur', { stdDeviation: 3, result: 'b' }, f); const m = mk('feMerge', {}, f); mk('feMergeNode', { in: 'b' }, m); mk('feMergeNode', { in: 'SourceGraphic' }, m);

      const rows = Y.map((y, i) => {
        const g = mk('g', { class: 'row t', 'data-i': i }, svg);
        icons(g, i, y);
        txt(g, X0, y - 40, names[i], 'lb');
        mk('line', { x1: X0, y1: y, x2: X1 + 4, y2: y, stroke: LINE, 'stroke-width': 2 }, g);
        mk('path', { d: `M${X1 - 2} ${y - 6} L${X1 + 8} ${y} L${X1 - 2} ${y + 6} Z`, fill: LINE2 }, g);
        const d = i === 0 ? micPath(y) : i === 1 ? sqPath(y) : voltPath(y);
        const sig = mk('path', { class: 'sig t', d }, g);
        const flow = mk('path', { class: 'flow t', d }, g);
        const node = mk('circle', { class: 'node t', cx: NX, cy: y, r: 7 }, g);
        const dian = txt(g, NX, y - 40, '电', 'dian t', 'middle');
        let extra = null;
        if (i === 1) {                     // 放大镜：抖动 → 消抖
          extra = mk('g', { class: 'zoom hide t' }, g);
          mk('circle', { cx: 196, cy: y, r: 17, fill: 'none', stroke: GOLD, 'stroke-width': 1.5, 'stroke-dasharray': '3 4', opacity: .8 }, extra);
          mk('line', { x1: 213, y1: y - 1, x2: 338, y2: y - 1, stroke: LINE2, 'stroke-width': 1.5, 'stroke-dasharray': '3 5' }, extra);
          mk('rect', { x: 338, y: y - 34, width: 140, height: 68, rx: 6, fill: PANEL, stroke: LINE2, 'stroke-width': 1.5 }, extra);
          mk('path', { class: 'sig bounce', d: bouncePath(346, y), 'stroke-width': 2 }, extra);
          mk('path', { d: 'M407 ' + (y - 5) + ' l6 5 l-6 5', fill: 'none', stroke: MUTE, 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, extra);
          mk('path', { class: 'sig clean', d: cleanPath(419, y), 'stroke-width': 2 }, extra);
          txt(extra, 408, y + 56, '抖动 → 消抖', 'capt', 'middle');
        }
        return { g, y, sig, flow, node, dian, extra, len: sig.getTotalLength() };
      });
      // v=4：汇线 + 标签（标签文字跟第 4 条正文冒号后面走，框按文字宽度来；改 data 不用改这里）
      const tm = /[：:]\s*(.+)$/.exec(String(bullets[3] || '').replace(/\[\[|\]\]/g, ''));
      const tagG = mk('g', { class: 'tagG hide t' }, svg);
      const tagT = txt(tagG, TAG.cx, TAG.y + 40, tm ? tm[1] : '这台机器能感觉到什么', 'tag', 'middle');
      const tagW = Math.min(TAG.wMax, Math.ceil(tagT.getComputedTextLength()) + 48), tagX = TAG.cx - tagW / 2;
      tagG.insertBefore(mk('rect', { x: tagX, y: TAG.y, width: tagW, height: TAG.h, rx: 8, fill: PANEL, stroke: GOLD, 'stroke-width': 2 }), tagT);
      const bus = mk('g', { class: 'busG hide t' }, svg);
      const busPath = mk('path', { class: 'bus', d: `M${NX + 7} ${Y[1]} H${BUSX} M${NX + 7} ${Y[2]} H${BUSX} M${NX + 7} ${Y[0]} H${BUSX} V${TAG.y + TAG.h / 2} H${tagX + tagW + 2}` }, bus);


      // 动画工具：timers / rAF / WAAPI 都登记，destroy 一把清
      let timers = [], anims = [], raf = 0, flowRow = -1, flowAt = 0, dead = false;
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
      function tick(now) {                 // 当前这行：一段光沿着信号线慢慢流向「电」（信号线画完了才开始流）
        raf = 0; if (dead || flowRow < 0) return;
        if (now < flowAt) { raf = requestAnimationFrame(tick); return; }
        const r = rows[flowRow], L = r.len, seg = 26, per = L + seg, off = -((((now - flowAt) / 1000) * 70) % per);
        r.flow.style.strokeDasharray = seg + ' ' + L; r.flow.style.strokeDashoffset = off; r.flow.classList.add('go');
        raf = requestAnimationFrame(tick);
      }
      function setFlow(i, delay) { rows.forEach((r) => r.flow.classList.remove('go')); flowRow = i; flowAt = performance.now() + (delay || 0); if (i >= 0 && !raf) raf = requestAnimationFrame(tick); }
      function states(v) {                 // 第 v 行当前、之前的次要、后面的灰
        rows.forEach((r, i) => { r.g.classList.toggle('on', i === v - 1); r.g.classList.toggle('was', i < v - 1 || (v >= 4)); });
      }
      function showRow(i, instant) {
        const r = rows[i], y = r.y, lit = () => { r.node.classList.add('lit'); r.dian.classList.add('lit'); };
        if (i === 0) {
          const arcs = Array.from(r.g.querySelectorAll('.arc'));
          if (instant) { arcs.forEach((a) => a.classList.remove('hide')); draw(r.sig, 0, 0, true); lit(); return 0; }
          arcs.forEach((a, k) => later(() => a.classList.remove('hide'), 80 + k * 140)); draw(r.sig, 750, 300); later(lit, 1000); return 1050;
        } else if (i === 1) {
          const cap = r.g.querySelector('.cap'), fin = r.g.querySelector('.finger');
          if (instant) { draw(r.sig, 0, 0, true); r.extra.classList.remove('hide'); draw(r.extra.querySelector('.bounce'), 0, 0, true); draw(r.extra.querySelector('.clean'), 0, 0, true); lit(); return 0; }
          // 按下：手指落下、按帽下沉、方波起来；松开：弹回、方波落下；再放大抖动，给出消抖
          const L = r.len, A = 172 / L;
          r.sig.style.strokeDasharray = L + ' ' + (L + 2); r.sig.style.strokeDashoffset = L;
          later(() => { fin.classList.remove('hide'); fin.style.transform = 'translateY(12px)'; cap.style.transform = 'translateY(6px)'; }, 60);
          later(() => an(r.sig, [{ strokeDashoffset: L }, { strokeDashoffset: L * (1 - A) }], { duration: 420, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }), 120);
          later(() => { fin.style.transform = ''; cap.style.transform = ''; later(() => fin.classList.add('hide'), 300); }, 760);
          later(() => { const a = an(r.sig, [{ strokeDashoffset: L * (1 - A) }, { strokeDashoffset: 0 }], { duration: 360, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }); a.onfinish = () => { anims = anims.filter((x) => x !== a); r.sig.style.strokeDasharray = ''; r.sig.style.strokeDashoffset = ''; a.cancel(); }; }, 800);
          later(() => { r.extra.classList.remove('hide'); draw(r.extra.querySelector('.bounce'), 500, 0); draw(r.extra.querySelector('.clean'), 450, 500); }, 1250);
          later(lit, 1500); return 1200;
        } else {
          const sens = Array.from(r.g.querySelectorAll('.sen'));
          if (instant) { sens.forEach((s) => s.classList.remove('hide')); draw(r.sig, 0, 0, true); lit(); return 0; }
          sens.forEach((s, k) => later(() => s.classList.remove('hide'), 60 + k * 160)); draw(r.sig, 800, 400); later(lit, 1250); return 1200;
        }
      }
      function step(v, instant) {
        if (dead) return;
        if (instant) setInst(true);
        if (v >= 1 && v <= 3) { states(v); const at = showRow(v - 1, instant); setFlow(v - 1, at); }

        else if (v === 4) {
          states(4); setFlow(-1);
          rows.forEach((r) => { r.node.classList.add('lit'); r.dian.classList.add('lit'); });
          bus.classList.remove('hide');
          if (instant) { draw(busPath, 0, 0, true); tagG.classList.remove('hide'); busPath.classList.add('breathe'); }
          else { draw(busPath, 700, 0); later(() => { tagG.classList.remove('hide'); busPath.classList.add('breathe'); }, 650); }
        }
        if (instant) setInst(false);
      }
      return {
        step,
        resize() { },
        destroy() { dead = true; timers.forEach(clearTimeout); timers = []; anims.forEach((a) => { try { a.cancel(); } catch (e) { } }); anims = []; if (raf) cancelAnimationFrame(raf); raf = 0; el.innerHTML = ''; el.classList.remove('vz-inputs', 'inst'); }
      };
    }
  };
})();
