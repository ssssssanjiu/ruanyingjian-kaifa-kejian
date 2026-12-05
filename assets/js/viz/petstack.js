/* 桌宠技术点（第 20 页，640×540）：一张会动的示意图，黑底线描 + 一点金色。
   v=1 技术栈：左上「网页骨架」文件夹、右上三颗 AI 芯片、右下「部署平台」台子，三块依次出现、用线连起来，线上有一小段光流过去（闲置时唯一的慢循环）。
   v=2 文件包：文件夹打开，底下长出五层文件树，每层一个小文件夹 + 那个词（从正文「X是Y（Z）」解析），由上到下依次亮；悬停某一层，那层和它的词一起变金。
   v=3 部署：文件夹合上，一个小文件夹沿连线滑到平台上；平台弹出链接标签，钥匙留在平台那头，底下一句「钥匙放服务端那头」。前面步骤的东西留着变次要色。
   文案全部来自 ctx.page.bullets（三块的名字 / 五层的词 / 最后那句），解析不到才用默认。 */
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg', E = 'cubic-bezier(.16,1,.3,1)';
  const GOLD = '#f5c400', GOLD2 = '#ffd84a', GDIM = 'rgba(245,196,0,.16)', FG = '#f3efe6', FG2 = '#bdb7aa', MUTE = '#7d786e', LINE = '#2a2722', LINE2 = '#3a362f', PANEL = '#15130f', PANEL2 = '#1d1a15';
  const D = (s) => `calc(var(--vzk) * ${s}s)`;        // instant 时 --vzk=0，所有过渡时长归零
  const CSS = `
.vz-petstack { --vzk: 1; font-family: var(--k-cjk); color: ${FG}; }
.vz-petstack.inst { --vzk: 0; }
.vz-petstack svg { position: absolute; left: 0; top: 0; width: 640px; height: 540px; display: block; overflow: visible; }
.vz-petstack text { font-family: var(--k-cjk); }
.vz-petstack .ui { position: absolute; inset: 0; pointer-events: none; }
.vz-petstack .c { transition: stroke ${D(.5)}, fill ${D(.5)}, opacity ${D(.5)}; }
.vz-petstack .a { opacity: 0; transform-box: fill-box; transform-origin: 50% 50%; transition: opacity ${D(.5)} ${E}, transform ${D(.7)} ${E}; }
.vz-petstack .a.on { opacity: 1; transform: none; }
.vz-petstack .up { transform: translateY(14px); }
.vz-petstack .lf { transform: translateX(-14px); }
.vz-petstack .gr { transform: scale(.4); }
.vz-petstack .dev { fill: ${PANEL}; stroke: ${FG}; stroke-width: 2.5; stroke-linejoin: round; stroke-linecap: round; }
.vz-petstack .dev2 { fill: ${PANEL2}; stroke: ${FG}; stroke-width: 2.5; stroke-linejoin: round; }
.vz-petstack .ln { fill: none; stroke: ${FG2}; stroke-width: 2; stroke-linecap: round; }
.vz-petstack .fl { fill: none; stroke: ${GOLD2}; stroke-width: 3; stroke-linecap: round; filter: url(#vzps-glow); opacity: 0; transition: opacity ${D(.5)}; }
.vz-petstack .fl.on { opacity: 1; }
.vz-petstack .pin { stroke: ${LINE2}; stroke-width: 2; }
.vz-petstack .spark { fill: ${GOLD}; }
.vz-petstack .nm { font-size: 24px; font-weight: 700; fill: ${FG}; letter-spacing: .04em; }
.vz-petstack .sub { font-size: 22px; fill: ${FG2}; letter-spacing: .02em; }
.vz-petstack .led { fill: ${MUTE}; }
.vz-petstack .led.g { fill: ${GOLD}; }
.vz-petstack .sheet { fill: ${PANEL2}; stroke: ${FG2}; stroke-width: 1.5; transition: transform ${D(.7)} ${E}, stroke ${D(.5)}; }
.vz-petstack .sl { stroke: ${LINE2}; stroke-width: 2; stroke-linecap: round; }
.vz-petstack .ff { transform-box: fill-box; transform-origin: 0% 100%; transition: transform ${D(.7)} ${E}, stroke ${D(.5)}; }
.vz-petstack .root.open .ff { transform: skewX(-14deg) scaleY(.9); }
.vz-petstack .root.open .sheet { transform: translateY(-28px); }
.vz-petstack .was .dev, .vz-petstack .was .dev2 { stroke: ${FG2}; }
.vz-petstack .was .ln { stroke: ${MUTE}; }
.vz-petstack .was .fl.on { opacity: .45; }
.vz-petstack .was .spark { opacity: .55; }
.vz-petstack .was .nm { fill: ${FG2}; }
.vz-petstack .was .sub { fill: ${MUTE}; }
.vz-petstack .was .sheet { stroke: ${MUTE}; }
.vz-petstack .slab.got .top { stroke: ${GOLD}; }
.vz-petstack .slab.got .led { fill: ${GOLD}; }
.vz-petstack .tr { fill: none; stroke: ${LINE2}; stroke-width: 2; stroke-linecap: round; }
.vz-petstack .row { cursor: default; }
.vz-petstack .hit { fill: none; pointer-events: all; }
.vz-petstack .gl { fill: ${GDIM}; stroke: ${FG2}; stroke-width: 2; stroke-linejoin: round; }
.vz-petstack .fx { font-size: 22px; fill: ${FG2}; }
.vz-petstack .fy { font-size: 26px; font-weight: 700; fill: ${FG}; letter-spacing: .06em; }
.vz-petstack .tree.was .tr { stroke: ${LINE}; }
.vz-petstack .tree.was .gl { stroke: ${MUTE}; fill: none; }
.vz-petstack .tree.was .fx { fill: ${MUTE}; }
.vz-petstack .tree.was .fy { fill: ${FG2}; }
.vz-petstack .tree .row.hot .gl, .vz-petstack .tree .row.lit .gl { stroke: ${GOLD}; fill: rgba(245, 196, 0, .3); }
.vz-petstack .tree .row.hot .fx, .vz-petstack .tree .row.lit .fx { fill: ${GOLD2}; }
.vz-petstack .tree .row.hot .fy, .vz-petstack .tree .row.lit .fy { fill: ${GOLD}; }
.vz-petstack .key { fill: none; stroke: ${GOLD}; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; filter: url(#vzps-glow); }
.vz-petstack .stem { stroke: ${GOLD}; stroke-width: 2; stroke-dasharray: 4 6; stroke-linecap: round; }
.vz-petstack .mini { opacity: 0; transition: opacity ${D(.3)}; }
.vz-petstack .mini.on { opacity: 1; }
.vz-petstack .mini path { fill: ${PANEL}; stroke: ${GOLD}; stroke-width: 2.5; stroke-linejoin: round; filter: url(#vzps-glow); }
.vz-petstack .pill { position: absolute; right: 24px; top: 290px; height: 40px; padding: 0 16px; border: 2px solid ${GOLD}; border-radius: 20px; background: ${PANEL}; color: ${FG}; font: 600 19px/36px var(--k-latin); letter-spacing: .01em; white-space: nowrap; opacity: 0; transform: translateY(26px) scale(.92); transform-origin: 50% 100%; transition: opacity ${D(.5)} ${E}, transform ${D(.7)} ${E}; }
.vz-petstack .pill.on { opacity: 1; transform: none; }
.vz-petstack .say { position: absolute; right: 30px; top: 446px; padding-left: 18px; font-size: 22px; line-height: 28px; color: ${FG}; white-space: nowrap; opacity: 0; transform: translateY(8px); transition: opacity ${D(.5)} ${E}, transform ${D(.5)} ${E}; }
.vz-petstack .say::before { content: ''; position: absolute; left: 0; top: 10px; width: 8px; height: 8px; background: ${GOLD}; }
.vz-petstack .say.on { opacity: 1; transform: none; }
`;
  function mk(tag, attrs, parent) { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); if (parent) parent.appendChild(n); return n; }
  const txt = (parent, x, y, s, cls, anchor) => { const t = mk('text', { x, y, class: cls, 'text-anchor': anchor || 'start' }, parent); t.textContent = s; return t; };

  // 从这页正文里取字：第 1 条「：」后面按「+」拆成三块的名字；第 2 条按逗号拆成「X是Y（Z）」；第 3 条「；」后面那句
  function parse(page) {
    const B = (page && page.bullets) || [];
    const tail = (s) => { s = String(s || ''); const i = s.search(/[：:]/); return i >= 0 ? s.slice(i + 1) : s; };
    let names = tail(B[0]).split(/[+＋]/).map((s) => s.trim()).filter(Boolean);
    if (names.length !== 3) names = ['网页骨架', '几个 AI 服务', '部署平台'];
    let layers = tail(B[1]).split(/[，,。；;]/).map((c) => /^\s*(.+?)是(.+?)\s*[（(](.+?)[）)]\s*$/.exec(c)).filter(Boolean).map((m) => [m[1].trim(), m[2].trim()]);
    if (layers.length !== 5) layers = [['素材', '样子'], ['页面按钮', '反应'], ['人设规则', '本事'], ['状态保存', '记性'], ['服务端密钥', '钥匙']];
    const p3 = tail(B[2]).split(/[；;]/); const phrase = (p3[p3.length - 1] || '').trim() || '钥匙放服务端那头';
    return { names, layers, phrase };
  }

  // 几何（CSS 像素）：根文件夹 30..230 × 78..152；文件树主干 x=46，五行 cy=188+52i；总线 y=100 穿过三颗芯片；部署线从 (230,138) 拐到 x=362 再下到台子 (382,396)
  const BUS = 'M230,100 H596', DEP = 'M230,138 H350 Q362,138 362,150 V384 Q362,396 374,396 H382';
  const START = [130, 118], DEP0 = [230, 138], DEP1 = [382, 396], LAND = [528, 396];

  window.VIZ = window.VIZ || {};
  window.VIZ.petstack = {
    mount(el, ctx) {
      if (!document.getElementById('viz-petstack')) { const s = document.createElement('style'); s.id = 'viz-petstack'; s.textContent = CSS; document.head.appendChild(s); }
      el.classList.add('vz-petstack'); el.innerHTML = '';
      const { names, layers, phrase } = parse(ctx && ctx.page);
      const svg = mk('svg', { viewBox: '0 0 640 540', 'aria-hidden': 'true' }, el);
      const defs = mk('defs', {}, svg), fl = mk('filter', { id: 'vzps-glow', x: '-60%', y: '-60%', width: '220%', height: '220%' }, defs);
      mk('feGaussianBlur', { stdDeviation: 3, result: 'b' }, fl); const mg = mk('feMerge', {}, fl); mk('feMergeNode', { in: 'b' }, mg); mk('feMergeNode', { in: 'SourceGraphic' }, mg);

      // 文件树（v=2）：主干 + 五行，每行一个小文件夹、文件夹名、那个词
      const tree = mk('g', { class: 'tree' }, svg);
      const trunk = mk('path', { class: 'tr a', d: 'M46,152 V396' }, tree);
      const rows = layers.map((L, i) => {
        const cy = 188 + i * 52, g = mk('g', { class: 'row a lf', 'data-i': i }, tree);
        mk('rect', { class: 'hit', x: 66, y: cy - 22, width: 222, height: 44 }, g);
        mk('path', { class: 'tr', d: `M46,${cy} H68` }, g);
        mk('path', { class: 'gl c', d: `M72,${cy - 9} h9 l4,4 h13 v14 h-26 z` }, g);
        txt(g, 106, cy + 8, L[0], 'fx c'); txt(g, 278, cy + 9, L[1], 'fy c', 'end');
        return g;
      });

      // 技术栈（v=1）：两条连线 + 线上的光 + 三颗芯片
      const stack = mk('g', { class: 'stack' }, svg);
      const bus = mk('path', { class: 'ln a c', d: BUS }, stack), dep = mk('path', { class: 'ln a c', d: DEP }, stack);
      const fBus = mk('path', { class: 'fl', d: BUS }, stack), fDep = mk('path', { class: 'fl', d: DEP }, stack);
      const chips = [0, 1, 2].map((i) => {
        const x0 = 388 + i * 78, g = mk('g', { class: 'chip a up' }, stack);
        for (let k = 0; k < 3; k++) { const x = x0 + 13 + k * 13; mk('line', { class: 'pin', x1: x, y1: 68, x2: x, y2: 74 }, g); mk('line', { class: 'pin', x1: x, y1: 126, x2: x, y2: 132 }, g); }
        mk('rect', { class: 'dev c', x: x0, y: 74, width: 52, height: 52, rx: 7 }, g);
        mk('path', { class: 'spark c', d: 'M0,-10 Q0,0 10,0 Q0,0 0,10 Q0,0 -10,0 Q0,0 0,-10 Z', transform: `translate(${x0 + 26},100)` }, g);
        return g;
      });
      const chipLb = txt(stack, 492, 162, names[1], 'sub a c', 'middle');

      // 部署平台（v=1 出现；v=2 变次要；v=3 收件、描金）
      const slab = mk('g', { class: 'slab a up' }, svg);
      mk('path', { class: 'dev2 c', d: 'M382,418 V424 Q382,430 388,430 H604 Q610,430 610,424 V418' }, slab);
      const slabTop = mk('rect', { class: 'dev top c', x: 382, y: 374, width: 228, height: 44, rx: 6 }, slab);
      [586, 594, 602].forEach((x, i) => mk('circle', { class: 'led c' + (i === 2 ? ' g' : ''), cx: x, cy: 424, r: 2.2 }, slab));
      txt(slab, 398, 405, names[2], 'nm c');

      // 部署（v=3）：链接的茎、留在台子上的钥匙、滑过去的小文件夹
      const stem = mk('line', { class: 'stem a', x1: 460, y1: 334, x2: 460, y2: 372 }, svg);
      const keyWrap = mk('g', { transform: 'translate(578,396)' }, svg), key = mk('g', { class: 'key a gr' }, keyWrap);
      mk('circle', { cx: -11, cy: 0, r: 7 }, key); mk('path', { d: 'M-4,0 H15 M8,0 V6 M14,0 V6' }, key);
      const mini = mk('g', { class: 'mini' }, svg);
      mk('path', { d: 'M-20,-14 h12 l4,4 h24 v24 h-40 z' }, mini);

      // 根文件夹「网页骨架」：v=1 出现，v=2 打开（前盖斜开、纸页探出），v=3 合上变次要。画在最上层，小文件夹从它背后钻出来
      const root = mk('g', { class: 'root a up' }, svg);
      mk('path', { class: 'dev c', d: 'M30,88 V82 Q30,78 34,78 H86 L96,88 H226 Q230,88 230,92 V148 Q230,152 226,152 H34 Q30,152 30,148 Z' }, root);
      const sheet = mk('g', { class: 'sheet' }, root);
      mk('rect', { x: 52, y: 100, width: 156, height: 44, rx: 3 }, sheet);
      [[112, 150], [124, 180], [136, 130]].forEach(([y, x2]) => mk('line', { class: 'sl', x1: 64, y1: y, x2, y2: y }, sheet));
      mk('rect', { class: 'dev ff', x: 30, y: 100, width: 200, height: 52, rx: 4 }, root);
      txt(root, 130, 134, names[0], 'nm c', 'middle');

      // 两个 HTML 标签：链接、最后那句
      const ui = document.createElement('div'); ui.className = 'ui'; el.appendChild(ui);
      const pill = document.createElement('div'); pill.className = 'pill'; pill.textContent = 'https://xxx.vercel.app'; ui.appendChild(pill);
      const say = document.createElement('div'); say.className = 'say'; say.textContent = phrase; ui.appendChild(say);

      let v = 0, dead = false, timers = [], anims = [], raf = 0, flowAt = -1, hot = -1;
      const later = (fn, ms) => { const id = setTimeout(() => { timers = timers.filter((x) => x !== id); if (!dead) fn(); }, ms); timers.push(id); return id; };
      const an = (node, kf, opt, fin) => { const a = node.animate(kf, opt); anims.push(a); a.onfinish = () => { anims = anims.filter((x) => x !== a); if (fin && !dead) fin(); try { a.cancel(); } catch (e) { } }; return a; };
      const setInst = (o) => { void el.offsetWidth; el.classList.toggle('inst', o); void el.offsetWidth; };
      const on = (node, delay, inst) => { if (inst || !delay) node.classList.add('on'); else later(() => node.classList.add('on'), delay); };
      const draw = (path, dur, delay, inst) => {          // 描画一条线（instant 时直接全亮）
        path.classList.add('on');
        if (inst) { path.style.strokeDasharray = ''; path.style.strokeDashoffset = ''; return; }
        const L = path.getTotalLength();
        path.style.strokeDasharray = L + ' ' + (L + 2); path.style.strokeDashoffset = L;
        an(path, [{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: dur, delay: delay || 0, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }, () => { path.style.strokeDasharray = ''; path.style.strokeDashoffset = ''; });
      };

      // 线上的光：一小段金色沿线流过去，流完歇一会儿再来（闲置时唯一在动的东西）
      const LD = dep.getTotalLength();
      const comets = [{ p: fBus, L: fBus.getTotalLength(), off: 0 }, { p: fDep, L: LD, off: 2.1 }];
      comets.forEach((c) => { c.p.style.strokeDasharray = `22 ${c.L + 30}`; c.p.style.strokeDashoffset = 22; });
      function tick(now) {
        raf = 0; if (dead || flowAt < 0) return;
        if (now >= flowAt) {
          const t = (now - flowAt) / 1000;
          comets.forEach((c) => { const P = (c.L + 22) / 110 + 1.6, d = ((t + c.off) % P) * 110; c.p.style.strokeDashoffset = d > c.L + 22 ? 22 : 22 - d; });
        }
        raf = requestAnimationFrame(tick);
      }
      function startFlow(delay) { flowAt = performance.now() + delay; fBus.classList.add('on'); fDep.classList.add('on'); if (!raf) raf = requestAnimationFrame(tick); }

      // v=3 的滑行：根文件夹中心 → 部署线起点 → 沿线 → 台子上的落点，按弧长等分成关键帧
      function pathFrames() {
        const dist = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]), lerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
        const segs = [
          { len: dist(START, DEP0), at: (t) => lerp(START, DEP0, t) },
          { len: LD, at: (t) => { const p = dep.getPointAtLength(t * LD); return [p.x, p.y]; } },
          { len: dist(DEP1, LAND), at: (t) => lerp(DEP1, LAND, t) }];
        const total = segs.reduce((s, g) => s + g.len, 0), N = 48, out = [];
        for (let i = 0; i <= N; i++) {
          let d = total * i / N, p = LAND;
          for (let k = 0; k < segs.length; k++) { if (d <= segs[k].len || k === segs.length - 1) { p = segs[k].at(Math.min(1, d / segs[k].len)); break; } d -= segs[k].len; }
          out.push({ transform: `translate(${p[0].toFixed(1)}px, ${p[1].toFixed(1)}px)` });
        }
        return out;
      }
      const atLand = `translate(${LAND[0]}px, ${LAND[1]}px)`;
      function land(inst) {              // 小文件夹到了：台子描金、钥匙留下、链接弹出、最后那句
        slab.classList.add('got'); on(key, 0, inst);
        if (inst) { stem.classList.add('on'); pill.classList.add('on'); say.classList.add('on'); return; }
        an(slabTop, [{ strokeWidth: 2.5 }, { strokeWidth: 4.5 }, { strokeWidth: 2.5 }], { duration: 520, easing: 'ease-out' });
        later(() => stem.classList.add('on'), 160); later(() => pill.classList.add('on'), 240); later(() => say.classList.add('on'), 460);
      }
      function slide() {
        const kf = pathFrames(); mini.style.transform = kf[0].transform; mini.classList.add('on'); fDep.style.opacity = '0';
        an(mini, kf, { duration: 1150, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'forwards' }, () => { mini.style.transform = atLand; fDep.style.opacity = ''; land(false); });
      }

      function run(k, inst) {
        if (k === 1) {
          on(root, 0, inst);
          draw(bus, 500, 150, inst); draw(dep, 700, 350, inst);
          chips.forEach((g, i) => on(g, 320 + i * 120, inst)); on(chipLb, 640, inst);
          on(slab, 850, inst);
          startFlow(inst ? 0 : 1250);
        } else if (k === 2) {
          stack.classList.add('was'); slab.classList.add('was'); root.classList.add('open');
          draw(trunk, 450, 100, inst);
          rows.forEach((g, i) => { if (inst) g.classList.add('on'); else later(() => { g.classList.add('on', 'lit'); later(() => g.classList.remove('lit'), 520); }, 260 + i * 150); });
        } else if (k === 3) {
          root.classList.remove('open'); root.classList.add('was'); tree.classList.add('was'); slab.classList.remove('was');
          if (inst) { mini.style.transform = atLand; mini.classList.add('on'); land(true); }
          else later(slide, 250);
        }
      }
      function step(n, inst) {
        if (dead) return; n = n | 0; if (n <= v) return;
        for (let k = v + 1; k <= n; k++) { const ii = inst || k < n; if (ii) setInst(true); run(k, ii); if (ii) setInst(false); }   // 跳着来的中间步直接到终态
        v = n;
      }
      const setHot = (i) => { if (i === hot) return; hot = i; rows.forEach((g, k) => g.classList.toggle('hot', k === i)); };
      const onMove = (e) => { const t = v >= 2 && e.target && e.target.closest ? e.target.closest('.row') : null; setHot(t ? +t.dataset.i : -1); };
      const onLeave = () => setHot(-1);
      el.addEventListener('mousemove', onMove); el.addEventListener('mouseleave', onLeave);
      return {
        step, resize() { },
        destroy() { dead = true; timers.forEach(clearTimeout); timers = []; anims.forEach((a) => { try { a.cancel(); } catch (e) { } }); anims = []; if (raf) cancelAnimationFrame(raf); raf = 0; el.removeEventListener('mousemove', onMove); el.removeEventListener('mouseleave', onLeave); el.innerHTML = ''; el.classList.remove('vz-petstack', 'inst'); }
      };
    }
  };
})();
