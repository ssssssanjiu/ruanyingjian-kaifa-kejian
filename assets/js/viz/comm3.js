/* 第 36 页「通信」：中间一块 ESP32 小板子，三条路——往左 USB 线到电脑（实线、光点往返），往上蓝牙到手机（短弧线、近），往右 WiFi 到路由器再到云（长波纹、远）。
   v=1..3 三条路逐条亮，亮时旁边出 rows[i][1] 原话；v=3 路由器上「2.4G」亮、「5G」划掉；v=4 路由器闪一下提醒。闲置只有当前这条路在慢慢动。 */
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg', E = 'cubic-bezier(.16,1,.3,1)';
  const GOLD = '#f5c400', GOLD2 = '#ffd84a', FG = '#f3efe6', FG2 = '#bdb7aa', MUTE = '#7d786e', LINE = '#2a2722', LINE2 = '#3a362f', PANEL = '#15130f', BAD = '#ff6a3d';
  const CSS = `
.vz-comm3 .tx { display: none; }
.vz-comm3 svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.vz-comm3 text { font-family: var(--k-cjk); }
.vz-comm3 .ui { position: absolute; inset: 0; pointer-events: none; }
.vz-comm3 .t { transition: opacity .6s ${E}, transform .5s ${E}, stroke .6s, fill .6s, color .6s; }
.vz-comm3.inst .t { transition: none; }
.vz-comm3 .hide { opacity: 0; }
.vz-comm3 .rt { opacity: .25; }
.vz-comm3 .rt.on, .vz-comm3 .rt.was { opacity: 1; }
.vz-comm3 .dev { fill: none; stroke: ${MUTE}; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
.vz-comm3 .on .dev { stroke: ${FG}; }
.vz-comm3 .was .dev { stroke: ${FG2}; }
.vz-comm3 .fillp { fill: ${PANEL}; }
.vz-comm3 .lk { fill: none; stroke: ${GOLD}; stroke-width: 2.5; stroke-linecap: round; }
.vz-comm3 .was .lk { stroke: ${FG2}; }
.vz-comm3 .nm { font-size: 20px; font-weight: 600; fill: ${MUTE}; }
.vz-comm3 .on .nm { fill: ${GOLD}; }
.vz-comm3 .was .nm { fill: ${FG2}; }
.vz-comm3 .lb { font-size: 20px; fill: ${MUTE}; }
.vz-comm3 .on .lb, .vz-comm3 .was .lb { fill: ${FG2}; }
.vz-comm3 .board { fill: ${PANEL}; stroke: ${FG2}; stroke-width: 2.5; }
.vz-comm3 .chip { font-size: 24px; font-weight: 700; fill: ${FG}; letter-spacing: .04em; font-family: var(--k-latin); }
.vz-comm3 .pin { stroke: ${LINE2}; stroke-width: 2; }
.vz-comm3 .dotL { fill: ${GOLD2}; filter: url(#vzc-glow); }
.vz-comm3 .badge rect { fill: ${PANEL}; stroke: ${LINE2}; stroke-width: 1.5; }
.vz-comm3 .badge text { font-size: 20px; font-weight: 700; fill: ${MUTE}; font-family: var(--k-latin); }
.vz-comm3 .badge.hot rect { stroke: ${GOLD}; fill: rgba(245, 196, 0, .16); }
.vz-comm3 .badge.hot text { fill: ${GOLD}; }
.vz-comm3 .strike { stroke: ${BAD}; stroke-width: 2.5; stroke-linecap: round; }
.vz-comm3 .alert .rbody { stroke: ${GOLD}; }
.vz-comm3 .tx { position: absolute; width: 300px; font-size: 22px; line-height: 1.45; color: ${FG}; word-break: keep-all; overflow-wrap: anywhere; text-wrap: balance; }   /* 只在标点、空格处折行，两行长短均衡；实在放不下才任意断 */


.vz-comm3 .tx.was { color: ${FG2}; }
`;
  function mk(tag, attrs, parent) { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); if (parent) parent.appendChild(n); return n; }
  const txt = (parent, x, y, s, cls, anchor) => { const t = mk('text', { x, y, class: cls, 'text-anchor': anchor || 'start' }, parent); t.textContent = s; return t; };
  const arc = (cx, cy, r, a0, a1) => { const p = (a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)]; const s = p(a0), e = p(a1); return `M${s[0].toFixed(1)} ${s[1].toFixed(1)} A${r} ${r} 0 0 1 ${e[0].toFixed(1)} ${e[1].toFixed(1)}`; };

  window.VIZ = window.VIZ || {};
  window.VIZ.comm3 = {
    mount(el, ctx) {
      if (!document.getElementById('viz-comm3')) { const s = document.createElement('style'); s.id = 'viz-comm3'; s.textContent = CSS; document.head.appendChild(s); }
      el.classList.add('vz-comm3'); el.innerHTML = '';
      const page = ctx && ctx.page || {}, rows = page.rows || [['线（USB）', ''], ['蓝牙', ''], ['WiFi', '']];
      const fmt = ctx && ctx.deck && ctx.deck.fmt ? ctx.deck.fmt : (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
      const svg = mk('svg', { viewBox: '0 0 640 540' }, el);
      const defs = mk('defs', {}, svg), fl = mk('filter', { id: 'vzc-glow', x: '-100%', y: '-100%', width: '300%', height: '300%' }, defs);
      mk('feGaussianBlur', { stdDeviation: 3, result: 'b' }, fl); const mg = mk('feMerge', {}, fl); mk('feMergeNode', { in: 'b' }, mg); mk('feMergeNode', { in: 'SourceGraphic' }, mg);

      // 中间：板子（一直亮着，是枢纽）
      const gB = mk('g', { class: 'boardG' }, svg);
      for (let x = 258; x <= 382; x += 12) { mk('line', { class: 'pin', x1: x, y1: 254, x2: x, y2: 262 }, gB); mk('line', { class: 'pin', x1: x, y1: 342, x2: x, y2: 350 }, gB); }
      mk('rect', { class: 'board', x: 250, y: 262, width: 140, height: 80, rx: 6 }, gB);
      mk('rect', { x: 240, y: 294, width: 12, height: 16, rx: 2, fill: PANEL, stroke: FG2, 'stroke-width': 2 }, gB);                       // USB 口
      mk('path', { d: 'M362 270 h22 v12 h-22 z M367 270 v12 M373 270 v12 M379 270 v12', fill: 'none', stroke: FG2, 'stroke-width': 1.5 }, gB);  // 天线
      txt(gB, 320, 311, 'ESP32', 'chip', 'middle');

      // 路 0：USB → 电脑
      const r0 = mk('g', { class: 'rt t', 'data-i': 0 }, svg);
      mk('rect', { class: 'dev fillp', x: 34, y: 232, width: 116, height: 80, rx: 4 }, r0);
      mk('path', { class: 'dev fillp', d: 'M22 312 H162 L170 326 H14 Z' }, r0);
      mk('rect', { x: 46, y: 244, width: 92, height: 56, rx: 2, fill: '#0d0c0a', stroke: 'none' }, r0);
      const cable = mk('path', { class: 'lk', d: 'M166 318 C 200 318, 206 302, 240 302' }, r0);
      const dA = mk('circle', { class: 'dotL hide', r: 4 }, r0), dB = mk('circle', { class: 'dotL hide', r: 4 }, r0);
      txt(r0, 92, 352, '电脑', 'lb', 'middle'); txt(r0, 194, 352, rows[0][0], 'nm', 'middle');   // 路名放线下面、和「电脑」一条基线，不挤板子的 USB 口

      // 路 1：蓝牙 → 手机
      const r1 = mk('g', { class: 'rt t', 'data-i': 1 }, svg);
      mk('rect', { class: 'dev fillp', x: 306, y: 28, width: 52, height: 102, rx: 9 }, r1);                       // 手机往右挪了 12，给左边那段原话让位
      mk('rect', { x: 312, y: 40, width: 40, height: 76, rx: 3, fill: '#0d0c0a' }, r1);
      mk('line', { class: 'dev', x1: 324, y1: 34, x2: 340, y2: 34, 'stroke-width': 2 }, r1);
      const bts = [34, 54, 74].map((r) => mk('path', { class: 'lk bt', d: arc(320, 262, r, 240, 308) }, r1));   // 弧线也稍微偏右，对着手机
      txt(r1, 370, 86, '手机', 'lb'); txt(r1, 382, 212, rows[1][0], 'nm');

      // 路 2：WiFi → 路由器 → 云
      const r2 = mk('g', { class: 'rt t', 'data-i': 2 }, svg);
      const wfs = [30, 54, 78].map((r) => mk('path', { class: 'lk wf', d: arc(392, 302, r, -38, 38) }, r2));
      const router = mk('g', { class: 'router' }, r2);
      mk('line', { class: 'dev', x1: 500, y1: 282, x2: 494, y2: 246 }, router); mk('line', { class: 'dev', x1: 580, y1: 282, x2: 586, y2: 246 }, router);
      mk('circle', { class: 'dev', cx: 494, cy: 244, r: 3 }, router); mk('circle', { class: 'dev', cx: 586, cy: 244, r: 3 }, router);
      const rbody = mk('rect', { class: 'dev fillp rbody', x: 480, y: 282, width: 120, height: 40, rx: 6 }, router);
      const b24 = mk('g', { class: 'badge' }, router); mk('rect', { x: 490, y: 290, width: 58, height: 24, rx: 12 }, b24); txt(b24, 519, 308, '2.4G', '', 'middle');
      const b5 = mk('g', { class: 'badge' }, router); mk('rect', { x: 556, y: 290, width: 38, height: 24, rx: 12 }, b5); txt(b5, 575, 308, '5G', '', 'middle');
      const strike = mk('line', { class: 'strike hide t', x1: 560, y1: 302, x2: 590, y2: 302 }, router);
      const link = mk('line', { class: 'lk link t hide', x1: 586, y1: 238, x2: 590, y2: 138, 'stroke-dasharray': '6 8', 'stroke-width': 2 }, r2);   // 虚线用淡入，不用描画（描画时虚线会变实线）
      mk('path', { class: 'dev fillp', d: 'M528 134 H600 A17 17 0 0 0 598 100 A25 25 0 0 0 554 82 A21 21 0 0 0 524 98 A18 18 0 0 0 528 134 Z' }, r2);
      txt(r2, 562, 118, '云', 'lb', 'middle'); txt(r2, 540, 350, '路由器', 'lb', 'middle'); txt(r2, 448, 378, rows[2][0], 'nm', 'middle');   // 路名放波纹下面，别和「蓝牙」挤在一起

      // 三段原话（HTML，能换行）
      const ui = document.createElement('div'); ui.className = 'ui'; el.appendChild(ui);
      const POS = [[20, 400, 300], [20, 116, 280], [340, 400, 300]];   // 蓝牙那段窄一点，别碰到手机；下面两段让开 WiFi 路名
      const txs = rows.slice(0, 3).map((r, i) => { const d = document.createElement('div'); d.className = 'tx hide t'; d.style.left = POS[i][0] + 'px'; d.style.top = POS[i][1] + 'px'; d.style.width = POS[i][2] + 'px'; d.innerHTML = fmt(r[1] || ''); ui.appendChild(d); return d; });

      const RT = [r0, r1, r2];
      let timers = [], anims = [], raf = 0, loop = -1, loopAt = 0, dead = false;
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
      const cableL = cable.getTotalLength();
      function tick(now) {                 // 当前这条路的慢循环（入场动画走完才接手）：USB 光点往返 / 蓝牙短弧由近到远轮流亮 / WiFi 波纹往外推 + 到云的虚线在走
        raf = 0; if (dead || loop < 0) return;
        if (now < loopAt) { raf = requestAnimationFrame(tick); return; }
        const t = (now - loopAt) / 1000, pulse = (per, k) => .35 + .65 * Math.max(0, Math.cos((t / per - k * .14) * 6.2832));   // t=0 时最近那道正好是 1，接上入场不跳
        if (loop === 0) {
          const ph = (t / 2.4) % 1, pa = cable.getPointAtLength(cableL * ph), pb = cable.getPointAtLength(cableL * (1 - ph));
          dA.setAttribute('cx', pa.x); dA.setAttribute('cy', pa.y); dB.setAttribute('cx', pb.x); dB.setAttribute('cy', pb.y);
          dA.classList.remove('hide'); dB.classList.remove('hide');
        } else if (loop === 1) bts.forEach((p, k) => { p.style.opacity = pulse(1.8, k); });
        else if (loop === 2) { wfs.forEach((p, k) => { p.style.opacity = pulse(2.2, k); }); link.style.strokeDashoffset = -((t * 18) % 14); }
        raf = requestAnimationFrame(tick);
      }
      function setLoop(i, delay) {
        loop = i; loopAt = performance.now() + (delay || 0); dA.classList.add('hide'); dB.classList.add('hide');   // 光点等线画完、循环真开始了再露面
        bts.concat(wfs).forEach((p) => { p.style.opacity = ''; }); link.style.strokeDashoffset = '';
        if (i >= 0 && !raf) raf = requestAnimationFrame(tick);
      }
      function states(v) { RT.forEach((g, i) => { g.classList.toggle('on', i === v - 1 || (v === 4 && i === 2)); g.classList.toggle('was', i < v - 1 && !(v === 4 && i === 2)); }); txs.forEach((d, i) => d.classList.toggle('was', i < v - 1 && !(v === 4 && i === 2))); }
      function step(v, instant) {
        if (dead) return;
        if (instant) setInst(true);
        if (v >= 1 && v <= 3) {
          states(v); const i = v - 1;
          if (i === 0) { draw(cable, 600, 0, instant); }
          if (i === 1) { bts.forEach((p, k) => { if (instant) p.classList.remove('hide'); else { p.classList.add('hide'); later(() => p.classList.remove('hide'), 120 + k * 160); } }); }
          if (i === 2) {
            wfs.forEach((p, k) => { if (instant) p.classList.remove('hide'); else { p.classList.add('hide'); later(() => p.classList.remove('hide'), 120 + k * 160); } });
            const hot = () => { b24.classList.add('hot'); b5.classList.add('no'); strike.classList.remove('hide'); };
            if (instant) { hot(); link.classList.remove('hide'); } else { later(() => link.classList.remove('hide'), 700); later(hot, 900); }
          }
          if (instant) txs[i].classList.remove('hide'); else later(() => txs[i].classList.remove('hide'), 350);
          setLoop(i, instant ? 0 : [650, 900, 1000][i]);

        } else if (v === 4) {
          states(4);
          if (instant) router.classList.add('alert');
          else { const a = an(rbody, [{ stroke: FG }, { stroke: GOLD, fill: 'rgba(245,196,0,.16)' }, { stroke: FG }, { stroke: GOLD, fill: 'rgba(245,196,0,.16)' }, { stroke: FG }, { stroke: GOLD, fill: 'rgba(245,196,0,.16)' }], { duration: 1300, easing: 'ease-in-out' }); a.onfinish = () => { anims = anims.filter((x) => x !== a); router.classList.add('alert'); }; }
        }
        if (instant) setInst(false);
      }
      return {
        step,
        resize() { },
        destroy() { dead = true; timers.forEach(clearTimeout); timers = []; anims.forEach((a) => { try { a.cancel(); } catch (e) { } }); anims = []; if (raf) cancelAnimationFrame(raf); raf = 0; el.innerHTML = ''; el.classList.remove('vz-comm3', 'inst'); }
      };
    }
  };
})();
