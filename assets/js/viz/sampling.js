/* 第 34 页「转换」：上半连续波形，下半采样点 + 台阶重建，一个「每秒量几次」滑杆（4–64，默认 12）能玩。
   v=1 连续的；v=2 右边出一串 0/1「芯片只会数数」；v=3 采样点 + 台阶 + 滑杆；v=4 反过来：数 → 台阶 → 电压 → 喇叭；v=5 竖的金色分界线：硬件 | 软件的事。
   闲置时只有一条很慢的扫描线来回走（唯一循环）。 */
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg', E = 'cubic-bezier(.16,1,.3,1)';
  const GOLD = '#f5c400', GOLD2 = '#ffd84a', FG = '#f3efe6', FG2 = '#bdb7aa', MUTE = '#7d786e', LINE = '#2a2722', LINE2 = '#3a362f', PANEL = '#15130f';
  // 版式（CSS 像素，容器 640×540）：左边两张图 + 滑杆，右边数字列，中间 v=5 的分界线
  const PX0 = 20, PX1 = 370, UP = { y0: 50, y1: 200 }, LO = { y0: 236, y1: 386 }, AMP = 54, DIV = 444, RX = 458;
  const N_MIN = 4, N_MAX = 64, N_DEF = 12;
  const CSS = `
.vz-sampling .cd, .vz-sampling .rev, .vz-sampling .tip { display: none; }
.vz-sampling { font-family: var(--k-cjk); }
.vz-sampling svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.vz-sampling .ui { position: absolute; inset: 0; pointer-events: none; }
.vz-sampling .ui > * { position: absolute; }
.vz-sampling .t { transition: opacity .6s ${E}, transform .5s ${E}, stroke .6s, fill .6s, color .6s; }
.vz-sampling.inst .t { transition: none; }
.vz-sampling .hide { opacity: 0; }
.vz-sampling .pill { left: ${PX0}px; top: 6px; height: 32px; line-height: 30px; padding: 0 14px; border: 1.5px solid ${GOLD}; border-radius: 999px; color: ${GOLD}; font-size: 20px; font-weight: 600; letter-spacing: .04em; }
.vz-sampling .pill.r { left: ${RX}px; top: 66px; }
.vz-sampling .pill.dim { border-color: ${LINE2}; color: ${FG2}; }
.vz-sampling .cd { right: 0; top: 10px; font-size: 20px; color: ${MUTE}; letter-spacing: .02em; }
.vz-sampling .wave { fill: none; stroke: ${GOLD}; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
.vz-sampling .wave.ref { stroke: ${FG2}; stroke-width: 2; }
.vz-sampling .ghost { fill: none; stroke: ${LINE2}; stroke-width: 1.5; }
.vz-sampling .stairs { fill: none; stroke: ${GOLD}; stroke-width: 2.5; stroke-linejoin: round; }
.vz-sampling .stairs.ref { stroke: ${FG2}; stroke-width: 2; }
.vz-sampling .smooth { fill: none; stroke: ${GOLD2}; stroke-width: 2.5; stroke-linecap: round; filter: url(#vzsp-glow); }
.vz-sampling .dot { fill: ${GOLD2}; transform-box: fill-box; transform-origin: center; }
.vz-sampling .axis { stroke: ${LINE}; stroke-width: 1.5; }
.vz-sampling .scan { stroke: ${LINE2}; stroke-width: 1.5; }
.vz-sampling .scanDot { fill: ${GOLD2}; filter: url(#vzsp-glow); }
.vz-sampling .spk { fill: none; stroke: ${FG}; stroke-width: 2.5; stroke-linejoin: round; stroke-linecap: round; }
.vz-sampling .spk .arc { stroke: ${GOLD}; }
.vz-sampling .divider { stroke: ${GOLD}; stroke-width: 2.5; }
.vz-sampling .divGlow { stroke: ${GOLD}; stroke-width: 10; opacity: .18; }
.vz-sampling .side { top: 504px; font-size: 24px; font-weight: 600; color: ${GOLD}; line-height: 30px; letter-spacing: .04em; }
.vz-sampling .side.l { right: ${640 - DIV + 14}px; }
.vz-sampling .side.r { left: ${DIV + 14}px; }
.vz-sampling .ctl { left: ${PX0}px; top: 400px; width: ${DIV - 14 - PX0}px; height: 48px; display: flex; align-items: center; gap: 14px; pointer-events: auto; }
.vz-sampling .ctl .lab { font-size: 20px; color: ${FG2}; white-space: nowrap; line-height: 1; }
.vz-sampling .ctl .num { font-family: var(--k-disp); font-size: 34px; color: ${GOLD}; line-height: 1; min-width: 50px; text-align: right; letter-spacing: .02em; }
.vz-sampling .ctl .unit { font-size: 20px; color: ${FG2}; line-height: 1; margin-left: -6px; }

.vz-sampling input[type=range] { -webkit-appearance: none; appearance: none; flex: 1; height: 36px; margin: 0; background: transparent; cursor: pointer; --p: 13%; }
.vz-sampling input[type=range]::-webkit-slider-runnable-track { height: 4px; border-radius: 2px; background: linear-gradient(90deg, ${GOLD} var(--p), ${LINE2} var(--p)); }
.vz-sampling input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 22px; height: 22px; border-radius: 50%; background: ${GOLD}; margin-top: -9px; box-shadow: 0 0 0 5px rgba(245, 196, 0, .16); }
.vz-sampling input[type=range]:focus-visible { outline: 2px solid ${GOLD}; outline-offset: 4px; border-radius: 4px; }
.vz-sampling .tip { left: ${PX0}px; top: 462px; font-size: 22px; color: ${FG}; line-height: 30px; }
.vz-sampling .tip b { color: ${GOLD2}; font-weight: 600; }
.vz-sampling .rev { right: ${640 - PX1 - 48}px; top: 204px; font-size: 20px; color: ${FG2}; line-height: 28px; white-space: nowrap; }
.vz-sampling .rev i { font-style: normal; color: ${MUTE}; padding: 0 4px; }
.vz-sampling .rev b { color: ${GOLD2}; font-weight: 600; }
.vz-sampling .digits { left: ${RX}px; top: 112px; width: ${640 - RX}px; }
.vz-sampling .dg { font-family: var(--k-disp); font-size: 22px; line-height: 26px; letter-spacing: .12em; color: ${FG2}; height: 26px; opacity: 1; }
.vz-sampling .digits.real .dg { color: ${FG}; }
.vz-sampling .dg.more { font-family: var(--k-cjk); font-size: 20px; letter-spacing: 0; color: ${MUTE}; margin-top: 6px; }
.vz-sampling .digits.flash .dg { color: ${GOLD}; }
`;
  const f = (t) => .55 * Math.sin(6.2832 * 1.5 * t + .4) + .3 * Math.sin(6.2832 * 3.7 * t + 1.3) + .15 * Math.sin(6.2832 * 7.3 * t + 2.2);
  const X = (t) => PX0 + t * (PX1 - PX0);
  const code = (v) => Math.max(0, Math.min(255, Math.round((v + 1) / 2 * 255))).toString(2).padStart(8, '0');
  function mk(tag, attrs, parent) { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); if (parent) parent.appendChild(n); return n; }
  function h(tag, cls, parent, html) { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; if (parent) parent.appendChild(n); return n; }
  function wavePath(mid) { let d = ''; for (let i = 0; i <= 175; i++) { const t = i / 175; d += (i ? 'L' : 'M') + X(t).toFixed(1) + ' ' + (mid - f(t) * AMP).toFixed(1); } return d; }
  function stairsPath(mid, n) { let d = ''; for (let i = 0; i < n; i++) { const y = (mid - f(i / n) * AMP).toFixed(1), xa = X(i / n).toFixed(1), xb = X((i + 1) / n).toFixed(1); d += (i ? 'L' + xa + ' ' + y : 'M' + xa + ' ' + y) + 'L' + xb + ' ' + y; } return d; }
  function smoothPath(mid, n) {         // 过采样点的 Catmull-Rom，像低通滤波后平滑回来的电压
    const P = []; for (let i = 0; i < n; i++) P.push([X(i / n), mid - f(i / n) * AMP]); P.push([X(1), mid - f(1) * AMP]);
    let d = 'M' + P[0][0].toFixed(1) + ' ' + P[0][1].toFixed(1);
    for (let i = 0; i < P.length - 1; i++) {
      const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += 'C' + c1[0].toFixed(1) + ' ' + c1[1].toFixed(1) + ' ' + c2[0].toFixed(1) + ' ' + c2[1].toFixed(1) + ' ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1);
    }
    return d;
  }
  // 固定的一串 0/1（v=2 还没开始量的时候先给人看「芯片眼里的东西」）
  const SEED = ['01101001', '11010010', '00101101', '10011100', '01110010', '10100110', '00011011', '11001001', '01010110', '10110001'];

  window.VIZ = window.VIZ || {};
  window.VIZ.sampling = {
    mount(el, ctx) {
      if (!document.getElementById('viz-sampling')) { const s = document.createElement('style'); s.id = 'viz-sampling'; s.textContent = CSS; document.head.appendChild(s); }
      el.classList.add('vz-sampling'); el.innerHTML = '';
      const svg = mk('svg', { viewBox: '0 0 640 540' }, el);
      const defs = mk('defs', {}, svg), fl = mk('filter', { id: 'vzsp-glow', x: '-20%', y: '-50%', width: '140%', height: '200%' }, defs);
      mk('feGaussianBlur', { stdDeviation: 2.5, result: 'b' }, fl); const mg = mk('feMerge', {}, fl); mk('feMergeNode', { in: 'b' }, mg); mk('feMergeNode', { in: 'SourceGraphic' }, mg);
      const UM = (UP.y0 + UP.y1) / 2, LM = (LO.y0 + LO.y1) / 2;
      // 上图：连续波形
      const gUp = mk('g', { class: 'gUp hide t' }, svg);
      mk('line', { class: 'axis', x1: PX0, y1: UM, x2: PX1, y2: UM }, gUp);
      const wave = mk('path', { class: 'wave t', d: wavePath(UM) }, gUp);
      const dots = mk('g', { class: 'dots hide t' }, gUp);
      // 下图：淡淡的原波形 + 台阶 + 平滑曲线 + 喇叭
      const gLo = mk('g', { class: 'gLo hide t' }, svg);
      mk('line', { class: 'axis', x1: PX0, y1: LM, x2: PX1, y2: LM }, gLo);
      mk('path', { class: 'ghost', d: wavePath(LM) }, gLo);
      const stairs = mk('path', { class: 'stairs t', d: stairsPath(LM, N_DEF) }, gLo);
      const smooth = mk('path', { class: 'smooth hide t', d: smoothPath(LM, N_DEF) }, gLo);
      const spk = mk('g', { class: 'spk hide t', transform: `translate(${PX1 + 14} ${LM})` }, gLo);
      mk('path', { d: 'M0 -9 h9 l12 -11 v40 l-12 -11 h-9 z' }, spk);
      mk('path', { class: 'arc', d: 'M27 -8 a12 12 0 0 1 0 16' }, spk); mk('path', { class: 'arc', d: 'M33 -15 a20 20 0 0 1 0 30' }, spk);
      // 扫描线（闲置循环）
      const scan = mk('g', { class: 'scanG hide t' }, svg);
      const scanL = mk('line', { class: 'scan', x1: PX0, y1: UP.y0, x2: PX0, y2: UP.y1 }, scan);
      const scanL2 = mk('line', { class: 'scan hide', x1: PX0, y1: LO.y0, x2: PX0, y2: LO.y1 }, scan);   // 下图那段 v≥3 才有，别穿过中间那行字
      const scanU = mk('circle', { class: 'scanDot', r: 4.5, cx: PX0, cy: UM }, scan);
      const scanD = mk('circle', { class: 'scanDot hide', r: 4.5, cx: PX0, cy: LM }, scan);
      // 分界线
      const divG = mk('g', { class: 'divG hide t' }, svg);
      const divGlow = mk('line', { class: 'divGlow', x1: DIV, y1: 46, x2: DIV, y2: 536 }, divG);
      const divider = mk('line', { class: 'divider', x1: DIV, y1: 46, x2: DIV, y2: 536 }, divG);

      const ui = h('div', 'ui', el);
      const pillA = h('div', 'pill hide t', ui, '连续的');
      const cdm = /CD[^。；，]*?次/.exec(String(((ctx && ctx.page && ctx.page.bullets) || [])[2] || ''));
      h('div', 'cd', ui).textContent = cdm ? cdm[0] : 'CD 每秒量 44100 次';   // 右上角小字跟第 3 条正文里的「CD … 次」走

      const pillB = h('div', 'pill r hide t', ui, '芯片只会数数');
      const digits = h('div', 'digits hide t', ui);
      const rev = h('div', 'rev hide t', ui, '反过来：<b>数</b><i>→</i>台阶<i>→</i>平滑回电压<i>→</i>喇叭');
      const ctl = h('div', 'ctl hide t', ui);
      const lab = h('span', 'lab', ctl, '每秒量几次');
      const range = h('input', '', ctl); range.type = 'range'; range.min = N_MIN; range.max = N_MAX; range.step = 1; range.value = N_DEF; range.setAttribute('aria-label', '每秒量几次');
      const num = h('span', 'num', ctl, String(N_DEF)); h('span', 'unit', ctl, '次');
      const tip = h('div', 'tip hide t', ui, '拍得越密，动作越连贯');
      const sideL = h('div', 'side l hide t', ui, '硬件'), sideR = h('div', 'side r hide t', ui, '软件的事');

      let n = N_DEF, V = 0, timers = [], anims = [], raf = 0, dead = false, t0 = performance.now();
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

      function render(animate) {           // 按当前 n 重画：上图采样点、下图台阶、平滑线、右边数字
        dots.innerHTML = '';
        for (let i = 0; i < n; i++) {
          const c = mk('circle', { class: 'dot', cx: X(i / n).toFixed(1), cy: (UM - f(i / n) * AMP).toFixed(1), r: n > 40 ? 3 : 4 }, dots);
          if (animate) an(c, [{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 300, delay: i * (500 / n), easing: E, fill: 'backwards' });
        }
        stairs.setAttribute('d', stairsPath(LM, n)); smooth.setAttribute('d', smoothPath(LM, n));
        if (animate) draw(stairs, 700, 200); else { stairs.style.strokeDasharray = ''; stairs.style.strokeDashoffset = ''; }
        num.textContent = n; range.value = n; range.style.setProperty('--p', ((n - N_MIN) / (N_MAX - N_MIN) * 100).toFixed(1) + '%');
        if (V >= 3) fillDigits(true);
      }
      function fillDigits(real) {
        digits.classList.toggle('real', real);
        let html = '';
        if (!real) html = SEED.map((s) => `<div class="dg">${s}</div>`).join('');
        else { const m = Math.min(n, 10); for (let i = 0; i < m; i++) html += `<div class="dg">${code(f(i / n))}</div>`; html += `<div class="dg more">${n > 10 ? '…… 一共 ' + n + ' 个数' : '一共 ' + n + ' 个数'}</div>`; }
        digits.innerHTML = html;
      }
      function tick(now) {                 // 扫描线：6 秒从左到右，上图的点一直在，下图的点 v≥3 才有
        raf = 0; if (dead) return;
        const ph = ((now - t0) / 6000) % 1, t = ph, x = X(t);
        scanL.setAttribute('x1', x); scanL.setAttribute('x2', x); scanL2.setAttribute('x1', x); scanL2.setAttribute('x2', x);
        scanU.setAttribute('cx', x); scanU.setAttribute('cy', UM - f(t) * AMP);
        if (V >= 3) { const i = Math.min(n - 1, Math.floor(t * n)); scanD.setAttribute('cx', x); scanD.setAttribute('cy', LM - f(i / n) * AMP); scanD.classList.remove('hide'); scanL2.classList.remove('hide'); }
        raf = requestAnimationFrame(tick);
      }
      range.addEventListener('input', () => { n = +range.value; render(false); });
      range.addEventListener('keydown', (e) => { e.stopPropagation(); });            // 方向键只在它有焦点时改它自己，不传给翻页
      ['pointerup', 'pointercancel'].forEach((ev) => range.addEventListener(ev, () => { later(() => range.blur(), 50); }));  // 拖完就把焦点还回去，讲课人接着按 ↓ 还是翻步骤

      function step(v, instant) {
        if (dead) return; V = Math.max(V, v);
        if (instant) setInst(true);
        if (v === 1) {
          gUp.classList.remove('hide'); draw(wave, 900, 0, instant);
          if (instant) pillA.classList.remove('hide'); else later(() => pillA.classList.remove('hide'), 500);
          scan.classList.remove('hide'); if (!raf) raf = requestAnimationFrame(tick);
        } else if (v === 2) {
          pillA.classList.add('dim'); fillDigits(false); pillB.classList.remove('hide'); digits.classList.remove('hide');
          if (!instant) Array.from(digits.children).forEach((d, i) => an(d, [{ opacity: 0, transform: 'translateX(10px)' }, { opacity: 1, transform: 'none' }], { duration: 400, delay: 60 * i, easing: E, fill: 'backwards' }));
        } else if (v === 3) {
          pillB.classList.add('dim'); wave.classList.add('ref'); dots.classList.remove('hide'); gLo.classList.remove('hide');
          render(!instant);
          if (instant) { ctl.classList.remove('hide'); tip.classList.remove('hide'); }
          else later(() => { ctl.classList.remove('hide'); tip.classList.remove('hide'); }, 700);
        } else if (v === 4) {
          rev.classList.remove('hide');
          if (instant) { stairs.classList.add('ref'); smooth.classList.remove('hide'); spk.classList.remove('hide'); }
          else {
            digits.classList.add('flash'); later(() => digits.classList.remove('flash'), 700);
            later(() => an(stairs, [{ strokeWidth: 2.5 }, { strokeWidth: 5 }, { strokeWidth: 2.5 }], { duration: 700, easing: 'ease-in-out' }), 500);
            later(() => { stairs.classList.add('ref'); smooth.classList.remove('hide'); draw(smooth, 800, 0); }, 1100);   // 平滑的电压线出来时台阶退成次要色，看得出「数 → 电压」

            later(() => { spk.classList.remove('hide'); spk.querySelectorAll('.arc').forEach((a, i) => an(a, [{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: i * 180, fill: 'backwards' })); }, 1800);
          }
        } else if (v === 5) {
          divG.classList.remove('hide'); draw(divider, 600, 0, instant); draw(divGlow, 600, 0, instant);
          if (instant) { sideL.classList.remove('hide'); sideR.classList.remove('hide'); }
          else later(() => { sideL.classList.remove('hide'); sideR.classList.remove('hide'); }, 450);
        }
        if (instant) setInst(false);
      }
      return {
        step,
        resize() { },
        destroy() { dead = true; timers.forEach(clearTimeout); timers = []; anims.forEach((a) => { try { a.cancel(); } catch (e) { } }); anims = []; if (raf) cancelAnimationFrame(raf); raf = 0; el.innerHTML = ''; el.classList.remove('vz-sampling', 'inst'); }
      };
    }
  };
})();
