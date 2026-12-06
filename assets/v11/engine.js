/* v11 课件引擎：一页一个场景，每页有 S0…Sn 个状态。
   页面用 Deck.page({...}) 注册，写法见 assets/v11/PAGES_GUIDE.md。
   硬指标：按键到画面开始动 ≤10ms（键盘事件里同步改 class，不等任何东西）；动画只动 opacity / translate / scale / rotate / stroke-dashoffset。 */
(() => {
  'use strict';
  const W = 1600, H = 900;
  const MODS = [
    { id: 0, tab: '开场', name: '开场与大包装' },
    // art：章节画面右边的三张图卡（第一张大卡，后两张小卡），点卡跳到 go 那一页
    { id: 1, tab: '模块一 Vibe Coding', name: '模块一　Vibe Coding', art: [
      { kind: 'browser', src: 'assets/v11/img/mit_cover.png', bar: 'MIT Technology Review', go: 'p05', pos: '50% 0%' },
      { src: 'assets/v11/img/tweet_cn.png', go: 'p06', pos: '50% 20%' },
      { src: 'assets/v11/img/meme.png', go: 'p07' }] },
    { id: 2, tab: '模块二 软件', name: '模块二　软件是什么', art: [
      { kind: 'browser', src: 'assets/v11/img/shots/piano_v1.jpg', bar: '键盘试音盒 1.0', go: 'p12' },
      { src: 'assets/cases/jianghu/arena.webp', go: 'p11' },
      { kind: 'phone', src: 'assets/v11/img/shots/piano_mobile_land.png', go: 'p14' }] },
    { id: 3, tab: '模块三 硬件', name: '模块三　硬件是什么', art: [
      { src: 'assets/cases/moji/pcb_photo.jpg', go: 'p18' },
      { src: 'assets/cases/moji/front.jpg', go: 'p22' },
      { src: 'assets/cases/moji/family.jpg', go: 'p24', pos: '50% 55%' }] },
  ];
  const PAGES = [];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad = (n) => String(n).padStart(2, '0');
  // 课件页从「起源」开始按顺序编号：P05 显示 01，后面一页加一（v19 起按顺序数，删掉的页不占号；内部 id 和网址里的 #p05 不变）
  const dn = (n) => pad(n < 5 ? 0 : PAGES.filter((q) => q.n >= 5 && q.n <= n).length);
  const $ = (s, r = document) => r.querySelector(s);
  let shell, canvas, view, tocList, tabsEl, countEl, progEl, lb;
  let idx = -1, cur = null, scale = 1, EMB = null;   // EMB：嵌在别的页面里（首页大包装）时的设置

  /* ---------- 注册 ---------- */
  function page(def) {
    const p = Object.assign({ states: 1, mod: 1, html: '', css: '', chapter: null, chain: false, flip: '.fl', noHeader: false, theme: 'dark', steps: null }, def);
    p.n = parseInt(String(p.id).replace(/\D/g, ''), 10);
    p.root = null; p.inst = null; p.items = null; p.s = 0;
    PAGES.push(p); PAGES.sort((a, b) => a.n - b.n);
    return p;
  }

  /* ---------- 建页 ---------- */
  function build(p) {
    if (p.root) return p.root;
    if (p.css && !p.cssOn) { const st = document.createElement('style'); st.dataset.page = p.id; st.textContent = p.css; document.head.appendChild(st); p.cssOn = true; }
    const root = document.createElement('section');
    root.className = 'pg t-' + p.theme; root.id = p.id; root.dataset.s = '0';
    let h = '';
    if (p.chapter) h += chapterHTML(p);
    if (!p.noHeader) h += headerHTML(p);
    h += `<div class="pg-b${p.chapter ? ' fx-fade' : ''}"${p.chapter ? ' data-in="1"' : ''}>${p.html}</div>`;
    root.innerHTML = h;
    canvas.appendChild(root);
    p.root = root;
    if (p.chapter) mountChap(p);
    // 页头分步条：点哪一步就跳到哪一步（v11.3）
    root.querySelectorAll('.hd-prog li[data-gs]').forEach((li) => li.addEventListener('click', (e) => { e.stopPropagation(); if (cur !== p) return; const t = +li.dataset.gs; if (t !== p.s) show(idx, t, t > p.s ? 1 : -1); }));
    try { p.inst = (p.mount && p.mount(root, apiFor(p))) || {}; } catch (e) { console.error(p.id, e); p.inst = {}; }
    root.querySelectorAll('.swap > b:last-child').forEach((b) => { b.dataset.t = b.textContent; });
    collect(p);
    root.querySelectorAll('img').forEach((im) => { if (im.decode) im.decode().catch(() => {}); });
    apply(p, 0, { instant: true });
    return root;
  }
  function collect(p) {
    p.items = [];
    p.root.querySelectorAll('[data-in],[data-out],[data-at],[data-swap]').forEach((el) => {
      const d = el.dataset, it = { el };
      if (d.in != null) it.in = +d.in;
      if (d.out != null) it.out = +d.out;
      if (d.swap != null) it.swap = +d.swap;
      if (d.at) it.at = d.at.trim().split(/\s+(?=\d)/).map((seg) => { const m = seg.match(/^(\d+)(?:-(\d+))?:(.+)$/); return m ? [+m[1], m[2] != null ? +m[2] : 1e9, m[3].split(/[,\s]+/).filter(Boolean)] : null; }).filter(Boolean);
      p.items.push(it);
    });
  }
  function destroy(p) {
    if (!p.root) return;
    try { p.inst && p.inst.destroy && p.inst.destroy(); } catch (e) { console.error(e); }
    p.root.remove(); p.root = null; p.inst = null; p.items = null; p.s = 0;
  }

  /* ---------- 状态 ---------- */
  function finishAll(root) {
    for (const a of root.getAnimations({ subtree: true })) {
      if (a.__keep) continue;
      const t = a.effect && a.effect.getComputedTiming && a.effect.getComputedTiming();
      if (!t || t.endTime === Infinity || t.iterations === Infinity) continue;
      try { a.finish(); } catch (e) { /* 无限循环的动画不管 */ }
    }
  }
  function measure(p) {
    const m = new Map(); if (!p.flip) return m;
    p.root.querySelectorAll(p.flip).forEach((el) => { const r = el.getBoundingClientRect(); if (r.width) m.set(el, r); });
    return m;
  }
  function playFlip(m) {
    m.forEach((a, el) => {
      const b = el.getBoundingClientRect(); if (!b.width) return;
      const dx = (a.left - b.left) / scale, dy = (a.top - b.top) / scale, sx = a.width / b.width, sy = a.height / b.height;
      if (Math.abs(dx) < .5 && Math.abs(dy) < .5 && Math.abs(sx - 1) < .01 && Math.abs(sy - 1) < .01) return;
      const lift = el.hasAttribute('data-arc') ? -Math.min(90, Math.hypot(dx, dy) * .2) : 0;
      // 元素自己用 transform 定位（比如 translate(-50%,-50%)）时，把它接在后面，原点放在它平移后的左上角，飞行中不跳
      const tf = getComputedStyle(el).transform, base = tf && tf !== 'none' ? ' ' + tf : '';
      let O = '0 0'; if (base) { const mm = new DOMMatrixReadOnly(tf); O = `${mm.e}px ${mm.f}px`; }
      el.animate([
        { transformOrigin: O, transform: `translate(${dx}px,${dy}px) scale(${sx},${sy})${base}` },
        { transformOrigin: O, transform: `translate(${dx / 2}px,${dy / 2 + lift}px) scale(${(sx + 1) / 2},${(sy + 1) / 2})${base}`, offset: .5 },
        { transformOrigin: O, transform: `translate(0px,0px) scale(1,1)${base}` },
      ], { duration: +(el.dataset.dur || 520), easing: 'cubic-bezier(.2,.8,.2,1)' });
    });
  }
  /* 把页 p 切到状态 s。o.instant：直接到位不播动画；o.dir：1 往前 / -1 往后；o.pre：进页前的准备（data-in="0" 的元素先藏起来） */
  function apply(p, s, o = {}) {
    const root = p.root; if (!root) return;
    const instant = !!o.instant || reduced && !o.pre;
    if (!instant) finishAll(root);
    const rects = !instant && !reduced ? measure(p) : null;
    root.classList.toggle('instant', instant);
    root.classList.toggle('back', o.dir < 0);
    for (let k = 1; k < Math.max(p.states, 2); k++) root.classList.toggle('s' + k, s >= k);
    root.dataset.s = root.dataset.step = String(s);
    // 整页内容往上提（v12）：lift 是数字（每一步一样）或数组（按步给）；单位 px，正数往上。页头不动
    if (p.lift) { const L = Array.isArray(p.lift) ? (p.lift[s] ?? p.lift[p.lift.length - 1] ?? 0) : p.lift; root.classList.add('lifted'); root.style.setProperty('--lift', (+L || 0) + 'px'); }
    // 整页内容缩一点（v21，用户「标题和内容要有间距」）：fit 是数字或按步的数组（1 = 原大），绕 (800, 520) 缩，内容上沿往下让、下沿往上收。页头不动
    if (p.fit) { const F = Array.isArray(p.fit) ? (p.fit[s] ?? p.fit[p.fit.length - 1] ?? 1) : p.fit; root.classList.add('lifted'); root.style.setProperty('--fit', String(+F || 1)); }
    for (const it of p.items) {
      if (it.in != null || it.out != null) {
        const vis = (it.in == null || (it.in === 0 ? !o.pre : s >= it.in)) && !(it.out != null && s >= it.out);
        it.el.classList.toggle('on', vis);
        it.el.classList.toggle('off', it.out != null && s >= it.out);
      }
      if (it.swap != null) it.el.classList.toggle('sw', s >= it.swap);
      if (it.at) for (const [a, b, cls] of it.at) { const v = s >= a && s <= b; for (const c of cls) it.el.classList.toggle(c, v); }
    }
    const prev = p.s; p.s = s;
    try { p.inst && p.inst.on && p.inst.on(s, { instant, dir: o.dir || 0, prev, pre: !!o.pre }); } catch (e) { console.error(p.id, e); }
    if (instant) { void root.offsetWidth; root.classList.remove('instant'); }
    if (rects && rects.size) playFlip(rects);
  }

  /* ---------- 翻页 ---------- */
  function show(i, s, dir, instant) {
    i = Math.max(0, Math.min(PAGES.length - 1, i));
    const p = PAGES[i], old = cur;
    s = Math.max(0, Math.min(p.states - 1, s | 0));
    if (p === old) { apply(p, s, { dir, instant }); return after(); }
    build(p);
    const entering = dir > 0 && s === 0 && !instant;
    if (entering) { apply(p, 0, { instant: true, pre: true, dir }); void p.root.offsetWidth; apply(p, 0, { dir }); }
    else apply(p, s, { instant: true, dir });
    rollNo(p, old, instant);
    const chain = (dir > 0 && p.chain) || (dir < 0 && old && old.chain);
    p.root.style.setProperty('--pgT', instant ? '0ms' : chain ? '120ms' : '220ms');
    if (old && old.root) {
      old.root.style.setProperty('--pgT', instant ? '0ms' : chain ? '120ms' : '220ms');
      old.root.classList.remove('cur');
      old.root.querySelectorAll('video').forEach((v) => { try { v.pause(); } catch (e) { /* */ } });
      try { old.inst && old.inst.leave && old.inst.leave(); } catch (e) { console.error(e); }
    }
    p.root.classList.add('cur');
    p.root.querySelectorAll('video[data-autoplay]').forEach((v) => { if (!v.getAttribute('src') && v.dataset.src) v.src = v.dataset.src; v.muted = true; const pr = v.play(); if (pr) pr.catch(() => {}); });
    idx = i; cur = p;
    try { p.inst && p.inst.enter && p.inst.enter(s, { dir }); } catch (e) { console.error(p.id, e); }
    after();
    requestAnimationFrame(() => neighbours());
  }
  function neighbours() {
    PAGES.forEach((q, j) => {
      const d = Math.abs(j - idx);
      if (d <= 1) { build(q); lazy(q, d); } else if (d > 2) destroy(q);
    });
  }
  function lazy(p, d) {   // 当前页和下一页才装视频；iframe 提前一页装
    if (!p.root) return;
    p.root.querySelectorAll('[data-src]').forEach((el) => {
      if (el.getAttribute('src')) return;
      if (el.tagName === 'VIDEO' && PAGES.indexOf(p) < idx) return;
      el.setAttribute('src', el.dataset.src); if (el.tagName === 'VIDEO') el.preload = 'auto';
    });
  }
  function next() {
    if (lb.classList.contains('on')) return closeLB();
    if (!cur) return;
    if (cur.s < cur.states - 1) show(idx, cur.s + 1, 1);
    else if (idx < PAGES.length - 1) show(idx + 1, 0, 1);
    else if (EMB && EMB.onNext) EMB.onNext();
  }
  function prev() {
    if (lb.classList.contains('on')) return closeLB();
    if (!cur) return;
    if (cur.s > 0) show(idx, cur.s - 1, -1);
    else if (idx > 0) show(idx - 1, PAGES[idx - 1].states - 1, -1);
    else if (EMB) { if (EMB.onPrev) EMB.onPrev(); }
    else location.href = 'index.html#p04';
  }
  function go(n, s = 0) { const i = PAGES.findIndex((q) => q.n === +n); if (i >= 0) show(i, s, i > idx || (i === idx && cur && s > cur.s) ? 1 : -1, i !== idx && Math.abs(i - idx) > 1); }
  function after() {
    if (!EMB || EMB.active()) history.replaceState(null, '', `#p${pad(cur.n)}.${cur.s}`);
    countEl.textContent = `${dn(cur.n)} ${cur.short || ''} · ${cur.s + 1}/${cur.states}`;
    const total = PAGES.length; progEl.style.setProperty('--pr', ((idx + (cur.states > 1 ? cur.s / (cur.states - 1) : 1)) / total).toFixed(4));
    tocList.querySelectorAll('.toc-i').forEach((a) => a.classList.toggle('cur', +a.dataset.n === cur.n));
    tabsEl.querySelectorAll('.tab').forEach((t) => t.classList.toggle('cur', +t.dataset.m === cur.mod));
    const a = tocList.querySelector('.toc-i.cur'); if (a && a.scrollIntoViewIfNeeded) a.scrollIntoViewIfNeeded(false);
  }
  function esc() {
    if (lb.classList.contains('on')) return closeLB();
    if (cur && cur.inst && cur.inst.esc) { const r = cur.inst.esc(cur.s); if (typeof r === 'number') show(idx, r, 1); }
  }

  /* ---------- 给页面用的接口 ---------- */
  function apiFor(p) {
    return {
      page: p, reduced, W, H,
      go, next, prev,
      isCur: () => cur === p,
      state: () => p.s,
      set: (s) => { if (cur === p) show(idx, s, s > p.s ? 1 : -1); },
      zoom: openLB,
      qr: makeQR,
      hourglass: () => {}, // v11.1 沙漏已去掉；留个空接口，旧写法调用也不报错
      flip(els, fn, dur) {
        const m = new Map(); els.forEach((el) => { const r = el.getBoundingClientRect(); if (r.width) m.set(el, r); });
        fn(); if (!reduced) { if (dur) els.forEach((el) => { el.dataset.dur = dur; }); playFlip(m); }
      },
      fly(el, from, o = {}) {   // 让 el 从 from（元素或矩形）的位置飞到它现在的位置：先把 el 摆到终点，再调用
        if (reduced || !el || !from) return;
        const a = from.getBoundingClientRect ? from.getBoundingClientRect() : from; if (!a || !a.width) return;
        if (o.dur) el.dataset.dur = o.dur; if (o.arc) el.setAttribute('data-arc', '');
        playFlip(new Map([[el, a]]));
      },
      pos(el) { const c = canvas.getBoundingClientRect(), r = el.getBoundingClientRect(); return { x: (r.left - c.left) / scale, y: (r.top - c.top) / scale, w: r.width / scale, h: r.height / scale }; },
      loop(fn) {   // 只在本页是当前页时跑的逐帧函数，返回停止函数
        let id = 0, alive = true; const tick = (t) => { if (!alive) return; if (cur === p) fn(t); id = requestAnimationFrame(tick); };
        id = requestAnimationFrame(tick); return () => { alive = false; cancelAnimationFrame(id); };
      },
      refresh: () => { p.root.querySelectorAll('.swap > b:last-child').forEach((b) => { b.dataset.t = b.textContent; }); collect(p); apply(p, p.s, { instant: true }); },
    };
  }

  /* ---------- 通用标题模版：大号页码（翻页时滚动）+ 标题 + 副标题 + 右上角分步标签 ----------
     标题按「：」拆成主标题和副标题；分步标签取 steps（每个状态一个短词），没给就只显示序号。章节页从 S1 开始算。 */
  function headerHTML(p) {
    const t = String(p.title || ''), k = t.indexOf('：');
    const main = k > 0 ? t.slice(0, k) : t, sub = k > 0 ? t.slice(k + 1) : '';
    const first = p.chapter ? 1 : 0, labels = p.steps || [];
    let tabs = '';
    for (let s = first; s < p.states; s++) {
      const lab = labels[s - first];
      tabs += `<li data-gs="${s}" title="跳到这一步" data-at="${s}-${s}:on ${s + 1}:done"><i>${pad(s - first + 1)}</i>${lab ? `<span>${lab}</span>` : ''}</li>`;
    }
    const n = dn(p.n), strip = '0123456789'.split('').map((c) => `<b>${c}</b>`).join('');
    const no = [...n].map((d, j) => `<span class="hn-d" style="--v:${d};--j:${j}"><span class="hn-st">${strip}</span></span>`).join('');
    return `<header class="pg-h${p.chapter ? ' fx-fade' : ''}"${p.chapter ? ' data-in="1"' : ''}>` +
      `<div class="pg-no" aria-label="${n}">${no}</div>` +
      `<div class="hd-tt"><h1 class="pg-t">${main}</h1>${sub ? `<p class="hd-sub">${sub}</p>` : ''}</div>` +
      (p.states - first > 1 && labels.filter(Boolean).length >= p.states - first ? `<ol class="hd-prog">${tabs}</ol>` : '') + `</header>`;   // 每步都有名字才显示分步条（v11.3）
  }
  // 换页时页码从上一页的号码滚到这一页（同一页内换状态不滚）
  function rollNo(p, from, instant) {
    const ds = p.root.querySelectorAll('.pg-no .hn-d'); if (!ds.length) return;
    const b = dn(p.n), a = from && from !== p ? dn(from.n) : dn(Math.max(0, p.n - 1));
    if (instant || reduced || a === b) { ds.forEach((el, j) => { el.classList.add('hn-i'); el.style.setProperty('--v', b[j]); }); void p.root.offsetWidth; ds.forEach((el) => el.classList.remove('hn-i')); return; }
    ds.forEach((el, j) => { el.classList.add('hn-i'); el.style.setProperty('--v', a[j]); });
    void p.root.offsetWidth;
    ds.forEach((el, j) => { el.classList.remove('hn-i'); el.style.setProperty('--v', b[j]); });
  }

  /* ---------- 复制链接（v11.3：全课件不放二维码，原来调 api.qr 的地方都变成一个「复制链接」按钮，老师复制了发群里） ---------- */
  function makeQR(el, text, size = 180, label = '') {
    if (!el) return;
    const lab = String(label || '').replace(/扫码|扫一扫|二维码/g, '').replace(/^[\s：:，,]+|[\s：:，,]+$/g, '');
    el.classList.add('cpl-w');
    const has = !!String(text || '').trim();   // 链接还没给：显示「链接待给」，点了不复制
    el.innerHTML = `<button type="button" class="cpl${has ? '' : ' na'}" data-ix><i class="cpl-i" aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3.2-3.2a4.5 4.5 0 0 0-6.4-6.4L12 5.6M14 10a4.5 4.5 0 0 0-6.4 0l-3.2 3.2a4.5 4.5 0 0 0 6.4 6.4L12 18.4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></i>` +
      `<span class="cpl-t">${lab || '链接'}</span><b class="cpl-b">${has ? '复制链接' : '链接待给'}</b></button>`;
    const b = el.querySelector('.cpl'); let t = 0;
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!has) return;
      const done = (ok) => { b.classList.toggle('ok', ok); b.querySelector('.cpl-b').textContent = ok ? '已复制' : '没复制上'; clearTimeout(t); t = setTimeout(() => { b.classList.remove('ok'); b.querySelector('.cpl-b').textContent = '复制链接'; }, 1600); };
      const old = () => { try { const ta = document.createElement('textarea'); ta.value = text; ta.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); done(ok); } catch (_) { done(false); } };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(() => done(true), old); else old();
    });
  }

  /* ---------- 灯箱 ---------- */
  function openLB(src, isVideo) {
    lb.innerHTML = `<span class="lb-x">Esc 或点任意处关闭</span>` + (isVideo ? `<video src="${src}" controls autoplay></video>` : `<img src="${src}" alt="">`);
    lb.classList.add('on');
  }
  function closeLB() { lb.classList.remove('on'); const v = lb.querySelector('video'); if (v) v.pause(); }

  /* ---------- 章节画面 + 小星图 ---------- */
  function chapterHTML(p) {
    const c = p.chapter, list = PAGES.filter((q) => q.mod === p.mod), many = list.length > 5;
    const rows = list.map((q, k) => `<li class="${q === p ? 'first' : ''}" style="--k:${k}" data-go="${q.n}"><i class="cr-n">${dn(q.n)}</i><b class="cr-t">${q.short}</b></li>`).join('');
    const cjk = /[\u3400-\u9fff]/.test(c.title);
    const m = MODS.find((x) => x.id === p.mod) || {};
    const art = (m.art || []).map((a, k) => {
      const q = PAGES.find((x) => x.id === a.go);
      const img = `<img src="${a.src}" alt="" style="object-position:${a.pos || '50% 50%'}">`;
      const bar = a.kind === 'browser' ? `<div class="ca-bar"><i></i><i></i><i></i><span>${a.bar || ''}</span></div>` : '';
      return `<div class="ca ca-${k} ${a.kind || 'photo'}" style="--k:${k}"${q ? ` data-go="${q.n}"` : ''}>${bar}<div class="ca-im">${img}</div>` +
        (q ? `<span class="ca-l"><i>${dn(q.n)}</i>${q.short}</span>` : '') + `</div>`;
    }).join('');
    return `<div class="chap${many ? ' many' : ''}" data-out="1">` +
      `<div class="chap-l"><div class="chap-k"><b>模块${c.no}</b><i>${pad(p.mod)} / ${pad(MODS.length - 1)}</i></div>` +
      `<h2 class="chap-t${cjk ? ' cjk' : ''}">${c.title}</h2><p class="chap-sub">${c.sub || ''}</p>` +
      `<ol class="chap-ps">${rows}</ol></div>` +
      `<div class="chap-art">${art}</div></div>`;
  }
  function mountChap(p) {
    p.root.querySelectorAll('.chap [data-go]').forEach((el) => el.addEventListener('click', (e) => { e.stopPropagation(); go(+el.dataset.go, 0); }));
  }

  /* ---------- 外壳 ---------- */
  function shellHTML() {
    document.body.innerHTML = `<div class="shell" id="shell">
  <aside class="toc" aria-label="目录"><header class="toc-h"><a class="toc-home" href="index.html" title="回到开场" aria-label="回到开场">←</a><div class="toc-title">软硬件开发</div></header><nav class="toc-list" id="tocList"></nav></aside>
  <div class="main">
    <div class="bar"><button class="b" id="bToc" title="目录（T）">目录</button><div class="tabs" id="tabs"></div><span class="sp"></span>
      <button class="b b-lucky" id="bLucky" title="课堂小互动（老虎机）" aria-expanded="false">课堂小互动</button>
      <button class="b" id="bFull" title="全屏（F）">全屏</button><span class="count" id="count"></span></div>
    <div class="view" id="view"><div class="canvas" id="canvas"></div><div class="prog"><i id="prog"></i></div></div>
    <div class="lucky" id="lucky" aria-label="课堂小互动"><span class="lucky-wait">正在打开课堂小互动…</span></div>
  </div></div><div class="lb" id="lb"></div>`;
    shell = $('#shell'); canvas = $('#canvas'); view = $('#view'); tocList = $('#tocList'); tabsEl = $('#tabs'); countEl = $('#count'); progEl = $('#prog'); lb = $('#lb');
    // 开场 P01–P04 只在大包装 index.html 里，课件目录不列（v21 用户：目录顶上只留一个「←」，字去掉了）
    let toc = '';
    for (const m of MODS.slice(1)) {
      const ps = PAGES.filter((q) => q.mod === m.id); if (!ps.length) continue;
      toc += `<div class="toc-g"><span class="toc-gh">${m.name}</span>` + ps.map((q) => `<a class="toc-i" data-n="${q.n}" href="#p${pad(q.n)}.0"><b>${dn(q.n)}</b>${q.short}</a>`).join('') + '</div>';
    }
    tocList.innerHTML = toc;
    tabsEl.innerHTML = MODS.slice(1).map((m) => `<a class="tab" data-m="${m.id}" href="#">${m.tab.replace(/^(\S+) (.+)$/, '$1<span class="tn"> $2</span>')}</a>`).join('');
    tabsEl.addEventListener('click', (e) => { const t = e.target.closest('.tab'); if (!t || +t.dataset.m === 0) return; e.preventDefault(); lucky(false); const q = PAGES.find((x) => x.mod === +t.dataset.m); if (q) go(q.n, 0); });
    tocList.addEventListener('click', (e) => { const a = e.target.closest('.toc-i[data-n]'); if (!a) return; e.preventDefault(); lucky(false); go(+a.dataset.n, 0); });
    $('#bToc').onclick = () => shell.classList.toggle('toc-off');
    $('#bFull').onclick = full;
    $('#bLucky').onclick = (e) => { lucky(); e.currentTarget.blur(); };
    lb.addEventListener('click', closeLB);
  }
  // 课堂小互动（老虎机，原「幸运点名」，v20 改名）：顶栏「课堂小互动」打开，盖住舞台；再点一次（按钮变成「关闭互动」）或按 Esc 收起。
  // 第一次打开才加载；收起只是藏起来，名单和转到一半的状态都还在。焦点在点名机里时 Esc 归它管，点顶栏按钮收起
  const LUCKY_URL = 'assets/v11/lucky.html';   // 点名机的副本（原页面在 chatgpt.site，标题改成了「课堂小互动」），跟着课件一起离线缓存
  let luckyFr = null;
  function luckyOn() { const p = $('#lucky'); return !!(p && p.classList.contains('on')); }
  function lucky(on) {
    const p = $('#lucky'), b = $('#bLucky'); if (!p || !b) return;
    if (on == null) on = !luckyOn();
    if (on && !luckyFr) {
      luckyFr = document.createElement('iframe');
      luckyFr.title = '课堂小互动'; luckyFr.allow = 'autoplay; fullscreen; clipboard-write';
      luckyFr.addEventListener('load', () => { p.classList.add('ready'); if (luckyOn()) luckyFr.focus(); });
      luckyFr.src = LUCKY_URL; p.appendChild(luckyFr);
    }
    p.classList.toggle('on', on); b.classList.toggle('on', on);
    b.textContent = on ? '关闭互动' : '课堂小互动'; b.setAttribute('aria-expanded', on ? 'true' : 'false');
    if (on && p.classList.contains('ready')) luckyFr.focus();
    if (!on && luckyFr && document.activeElement === luckyFr) luckyFr.blur();
  }
  // 嵌入模式：舞台放进 mount 里，不要目录和顶栏；舞台占满一屏，由宿主页面决定什么时候接管按键和滚轮
  function shellEmbed(mount) {
    mount.innerHTML = `<div class="shell bare embed"><div class="main"><div class="view"><div class="canvas"></div></div></div></div>`;
    shell = $('.shell', mount); canvas = $('.canvas', mount); view = $('.view', mount);
    lb = document.createElement('div'); lb.className = 'lb'; document.body.appendChild(lb);
    tocList = document.createElement('div'); tabsEl = document.createElement('div'); countEl = document.createElement('span'); progEl = document.createElement('i');
    lb.addEventListener('click', closeLB);
  }
  function full() { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); }
  function fit() { const r = view.getBoundingClientRect(); scale = Math.min(r.width / W, r.height / H); canvas.style.setProperty('--sc', scale); view.style.setProperty('--sc', scale); }

  /* ---------- 输入 ---------- */
  const IX = 'a,button,input,textarea,select,label,video,iframe,canvas,[data-ix],.lb,.star .nd';
  const ix = (t) => t && t.closest && t.closest(IX);
  function bindInput() {
    document.addEventListener('keydown', (e) => {
      const t = e.target; if (t && t.closest && t.closest('input,textarea,select,[contenteditable]')) { if (e.key === 'Escape') t.blur(); return; }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      // 点名机开着时课件不翻页，只认 Esc 收起
      if (luckyOn()) { if (e.key === 'Escape') { e.preventDefault(); lucky(false); } return; }
      if (EMB && !EMB.active()) return;
      const k = e.key;
      if (k === 'ArrowRight' || k === ' ' || k === 'PageDown' || k === 'ArrowDown') { e.preventDefault(); next(); }
      else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'ArrowUp') { e.preventDefault(); prev(); }
      else if (k === 'Home') { e.preventDefault(); show(0, 0, -1, true); }
      else if (k === 'End') { e.preventDefault(); show(PAGES.length - 1, 0, 1, true); }
      else if (k === 'Escape') esc();
      else if (k === 'f' || k === 'F') full();
      else if (k === 't' || k === 'T') shell.classList.toggle('toc-off');
    }, true);
    canvas.addEventListener('click', (e) => { if (EMB && !EMB.active()) return; const z = e.target.closest && e.target.closest('[data-zoom]'); if (z && e.button === 0) { openLB(z.dataset.zoom, z.hasAttribute('data-zoom-video')); return; } if (e.button !== 0 || ix(e.target)) return; const sel = getSelection(); if (sel && String(sel).length) return; next(); });
    let lock = 0, acc = 0;
    view.addEventListener('wheel', (e) => {
      if (ix(e.target) || e.target.closest('.scroll') || (EMB && !EMB.active())) return;
      e.preventDefault(); const now = performance.now(); if (now < lock) { acc = 0; return; }
      acc += e.deltaY; if (Math.abs(acc) < 28) return;
      (acc > 0 ? next : prev)(); acc = 0; lock = now + 420;
    }, { passive: false });
    let sx = 0, sy = 0, st = 0;
    view.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'touch' || ix(e.target)) { st = 0; return; } sx = e.clientX; sy = e.clientY; st = 1; });
    view.addEventListener('pointerup', (e) => { if (!st) return; st = 0; const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) (dx < 0 ? next : prev)(); });
    addEventListener('resize', fit);
    // 嵌在 iframe 里的自家页面（如 piano.html）按 →/← 时用 postMessage({deck:'next'|'prev'|'esc'}) 转过来
    addEventListener('message', (e) => { const k = e.data && e.data.deck; if (k === 'next') next(); else if (k === 'prev') prev(); else if (k === 'esc') esc(); });
    addEventListener('hashchange', () => { const h = parse(); if (!h) return; const s = h.s == null ? 0 : h.s; if (!cur || h.n !== cur.n || s !== cur.s) go(h.n, s); });
  }
  function parse() { const m = location.hash.match(/^#p(\d+)(?:\.(\d+))?/); return m ? { n: +m[1], s: m[2] != null ? +m[2] : null } : null; }

  // opts.mount：嵌入模式（首页）。opts.active() 为真时才接管按键、滚轮；onPrev / onNext：翻过第一页 / 最后一页时调用；
  // 嵌入模式下网址只写页号不写状态（#p04）时，打开这一页的最后一个状态（从课件往回翻到首页用）
  function start(opts) {
    EMB = opts && opts.mount ? opts : null;
    if (EMB) shellEmbed(EMB.mount); else shellHTML();
    bindInput(); fit();
    if (/[?&]bare\b/.test(location.search)) shell.classList.add('bare');
    if (/[?&]notoc\b/.test(location.search)) shell.classList.add('toc-off');
    const h = parse(); let i = h ? PAGES.findIndex((q) => q.n === h.n) : 0; if (i < 0) i = 0;
    const s0 = h && h.s != null ? h.s : h && EMB && PAGES[i].n === h.n ? PAGES[i].states - 1 : 0;
    show(i, s0, 1, true);
    fit();
    if (EMB && EMB.ready) EMB.ready(!!(h && PAGES[i].n === h.n));
  }
  // 重新播当前状态的进场（首页：滚到舞台那一刻再播）
  function reenter() { if (!cur) return; apply(cur, cur.s, { instant: true, pre: true, dir: 1 }); void cur.root.offsetWidth; apply(cur, cur.s, { dir: 1 }); }
  window.Deck = { page, start, go, next, prev, reenter, LUCKY_URL, fit: () => fit(), pages: PAGES, get cur() { return cur; } };
})();
