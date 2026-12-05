/* 课件渲染：三级目录、翻页、逐步显现、页面动效、可视化模块挂载。内容在 data/deck.js，可视化模块在 assets/js/viz/。 */
(function () {
  'use strict';
  const D = window.DECK;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [].slice.call((r || document).querySelectorAll(s));

  /* ---------- 文字处理 ---------- */
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const TODO = /【(占位[^】]*|待定[^】]*|待核[^】]*|待补[^】]*|找张图放进来[^】]*|[^】]*在压缩包里[^】]*)】/g;
  function fmt(s) {
    let t = esc(s);
    t = t.replace(TODO, (m, inner) => `<span class="todo">${inner}</span>`);
    t = t.replace(/【([^】]+)】/g, '<span class="ph">【$1】</span>');
    t = t.replace(/\[\[([^\]]+)\]\]/g, '<mark>$1</mark>');
    t = t.replace(/\{\{([^}]+)\}\}/g, '<b class="kg">$1</b>');   // {{关键字}} → 黄底黑字
    return t;
  }
  function heads(s) {                      // 「技术栈是啥：……」把冒号前加粗
    const m = /^([^：:]{2,14})：(.+)$/.exec(s);
    return m ? `<b class="h">${fmt(m[1])}</b>：${fmt(m[2])}` : fmt(s);
  }
  const IC = {   // 纯文字页用的小图标：黄底黑线
    path: '<svg viewBox="0 0 48 48"><circle cx="8" cy="24" r="5"/><circle cx="24" cy="24" r="5"/><circle cx="40" cy="24" r="5"/><path d="M13 24h6M29 24h6M17 21l3 3-3 3M33 21l3 3-3 3"/></svg>',
    layers: '<svg viewBox="0 0 48 48"><path d="M24 8l16 8-16 8L8 16z"/><path d="M8 24l16 8 16-8M8 32l16 8 16-8"/></svg>',
    scale: '<svg viewBox="0 0 48 48"><path d="M24 8v32M14 40h20M24 12l-13 14M24 12l13 14M5 26a6 3 0 0 0 12 0zM31 26a6 3 0 0 0 12 0z"/></svg>',
    eye: '<svg viewBox="0 0 48 48"><path d="M4 24s8-12 20-12 20 12 20 12-8 12-20 12S4 24 4 24z"/><circle cx="24" cy="24" r="6"/></svg>',
    wrench: '<svg viewBox="0 0 48 48"><path d="M30 6a10 10 0 0 0-9 14L7 34a4 4 0 1 0 6 6l14-14a10 10 0 0 0 14-9l-7 3-6-6 3-7z"/></svg>',
    bolt: '<svg viewBox="0 0 48 48"><path d="M26 4L10 28h12l-4 16 16-24H22z"/></svg>',
    mic: '<svg viewBox="0 0 48 48"><rect x="18" y="5" width="12" height="22" rx="6"/><path d="M10 22a14 14 0 0 0 28 0M24 36v7M16 43h16"/></svg>',
    cake: '<svg viewBox="0 0 48 48"><path d="M8 42V26h32v16M8 32c4 4 8-4 12 0s8-4 12 0 8-4 8 0M24 12v10M19 22h10"/><circle cx="24" cy="8" r="2.5"/></svg>',
    note: '<svg viewBox="0 0 48 48"><path d="M18 36V10l20-4v26"/><circle cx="12" cy="36" r="6"/><circle cx="32" cy="32" r="6"/></svg>',
    group: '<svg viewBox="0 0 48 48"><circle cx="16" cy="17" r="6"/><circle cx="33" cy="17" r="6"/><path d="M4 41c0-8 5-13 12-13s12 5 12 13M21 41c0-8 5-13 12-13s12 5 12 13"/></svg>'
  };
  const ico = (name) => (IC[name] ? `<i class="ic">${IC[name]}</i>` : '');
  const li = (arr, rvFrom, cls, icons) => (icons ? `<ul class="bl ico${cls ? ' ' + cls : ''}">${arr.map((s, i) => `<li${rvFrom != null ? ` data-rv="${rvFrom + i}"` : ''}>${ico(icons[i])}<span>${heads(s)}</span></li>`).join('')}</ul>` : li0(arr, rvFrom, cls));
  const li0 = (arr, rvFrom, cls) => `<ul class="bl${cls ? ' ' + cls : ''}">${arr.map((s, i) => `<li${rvFrom != null ? ` data-rv="${rvFrom + i}"` : ''}>${heads(s)}</li>`).join('')}</ul>`;
  const table = (cols, rows, opt) => {
    opt = opt || {};
    const rv = opt.rvFrom;
    return `<table class="tb${opt.sm ? ' sm' : ''}${opt.cls ? ' ' + opt.cls : ''}${opt.icons ? ' ico' : ''}"><thead><tr>${cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.map((r, i) => `<tr${rv != null ? ` data-rv="${rv + i}"` : ''}${opt.mark === i ? ' class="mark"' : ''}>${r.map((c, k) => `<td>${k === 0 && opt.icons ? `<span class="tc">${ico(opt.icons[i])}${fmt(c)}</span>` : fmt(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  };
  const prompt = (lines, sm) => `<div class="prompt${sm ? ' sm' : ''}">${lines.map((l) => `<p>${fmt(l)}</p>`).join('')}</div>`;
  const result = (t, rv) => `<div class="result"${rv != null ? ` data-rv="${rv}"` : ''}><b>做完会看到</b><span>${fmt(t)}</span></div>`;
  const vizName = (p) => (typeof p.viz === 'string' ? p.viz : p.viz && p.viz.name) || '';
  const vz = (p, slot) => (vizName(p) ? `<div class="vz vz-${slot}" data-viz="${esc(vizName(p))}"></div>` : '');

  /* ---------- 页面索引 ---------- */
  const PAGES = [];
  D.modules.forEach((m, mi) => m.sections.forEach((s, si) => s.pages.forEach((p) => { p.m = m; p.mi = mi; p.s = s; p.si = si; p.idx = PAGES.length; PAGES.push(p); })));
  const N = PAGES.length;
  $('#tocSub').textContent = D.sub || `${D.modules.length} 个模块，${N} 页`;
  const PARTS = D.parts || [{ name: '全部', modules: D.modules.map((_, i) => i) }];
  const partOf = (p) => Math.max(0, PARTS.findIndex((pt) => pt.modules.includes(p.mi)));

  /* ---------- 目录（三级） ---------- */
  function buildToc() {
    const root = $('#tocList');
    root.innerHTML = D.modules.map((m, mi) => {
      const body = m.sections.map((s, si) => {
        const items = s.pages.map((p) => `<a class="tp" data-i="${p.idx}" href="#p${p.no}"><i>${String(p.no).padStart(2, '0')}</i><span>${esc(p.short || p.title)}</span></a>`).join('');   // 目录用短名
        if (s.pages.length === 1) return items;   // 单页小节直接当第二级
        return `<div class="ts" data-m="${mi}" data-s="${si}"><button class="ts-h"><i class="dot"></i><span>${esc(s.name)}</span><i class="chev"></i></button><div class="ts-body">${items}</div></div>`;
      }).join('');
      return `<div class="tm" data-m="${mi}"><button class="tm-h"><b>${esc(m.no)}</b><span>${esc(m.name)}</span><i class="chev"></i></button><div class="tm-body">${body}</div></div>`;
    }).join('');
    root.addEventListener('click', (e) => {
      const h = e.target.closest('.tm-h, .ts-h');
      if (h) { h.parentElement.classList.toggle('open'); return; }
      const a = e.target.closest('.tp');
      if (a) { e.preventDefault(); go(+a.dataset.i, 'toc'); }
    });
  }
  function buildTabs() {                   // 顶部 tab：软件 / 硬件 / 作业，各管各的目录和页码
    const box = $('#tabs'); if (!box) return;
    box.innerHTML = PARTS.map((pt, i) => `<button data-part="${i}">${esc(pt.name)}</button>`).join('');
    box.addEventListener('click', (e) => { const b = e.target.closest('button[data-part]'); if (!b) return; const pt = PARTS[+b.dataset.part]; const first = PAGES.find((q) => pt.modules.includes(q.mi)); if (first) go(first.idx, 'tab'); });
  }
  function syncTabs(p) {
    const k = partOf(p);
    $$('#tabs button').forEach((b, i) => b.classList.toggle('on', i === k));
    $$('.tm', $('#tocList')).forEach((el) => { el.hidden = !PARTS[k].modules.includes(+el.dataset.m); });
    const inPart = PAGES.filter((q) => partOf(q) === k);
    $('#count').innerHTML = `<b>${inPart.indexOf(p) + 1}</b> / ${inPart.length}`;
  }
  function syncToc(p) {
    $$('.tm, .ts, .tp', $('#tocList')).forEach((el) => el.classList.remove('on'));
    const tm = $(`.tm[data-m="${p.mi}"]`); tm.classList.add('on', 'open');
    const ts = $(`.ts[data-m="${p.mi}"][data-s="${p.si}"]`); if (ts) ts.classList.add('on', 'open');
    const a = $(`.tp[data-i="${p.idx}"]`); if (a) { a.classList.add('on'); a.scrollIntoView({ block: 'nearest' }); }
  }

  /* ---------- 页头 ---------- */
  function top(p) {
    let right = '';
    if (p.progress) right = `<div class="steps4">${D.steps4.map((s, i) => `<span class="${i + 1 === p.progress ? 'on' : i + 1 < p.progress ? 'done' : ''}">${esc(s)}</span>`).join('')}</div>`;
    else if (p.chainAt != null) right = `<div class="chain5">${['输入', '转换', '运算', '通信', '输出'].map((s, i) => `<span class="${i === p.chainAt ? 'on' : ''}">${s}</span>${i < 4 ? `<em style="--i:${i}">→</em>` : ''}`).join('')}</div>`;
    return `<div class="s-top"><div class="s-eye"><b>${esc(p.m.no)}</b><i></i><span>${esc(p.m.name)}</span></div>${right}</div>`;
  }
  const tlen = (s) => { let n = 0; for (const ch of String(s)) n += /[⺀-鿿豈-﫿＀-￯]/.test(ch) ? 1 : .55; return n; };   // 标题长了就换小一号
  const title = (p) => { const n = tlen(p.title); return `<h1 class="s-title${n > 22 ? ' t3' : n > 18.5 ? ' t2' : ''}">${fmt(p.title)}</h1>`; };
  const note = (p) => (p.note ? `<div class="s-note">${fmt(p.note)}</div>` : '');

  /* ---------- 一条路（SVG） ---------- */
  const CHAIN = ['输入', '转换', '运算', '通信', '输出'];
  function chainSvg(opts) {
    opts = opts || {};
    const W = 1408, H = opts.mini ? 150 : 230, y = opts.mini ? 62 : 92, r = opts.mini ? 40 : 48;
    const xs = CHAIN.map((_, i) => 120 + i * ((W - 240) / 4));
    let s = `<svg class="chain-svg" viewBox="0 0 ${W} ${H}" style="${opts.mini ? 'height:150px' : ''}">`;
    s += `<defs><filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
    s += `<line x1="${xs[0]}" y1="${y}" x2="${xs[4]}" y2="${y}" stroke="#3a362f" stroke-width="3"/>`;
    if (!opts.mini) s += `<circle class="dot" cx="${xs[0]}" cy="${y}" r="11" fill="#f5c400" filter="url(#glow)" opacity="0"/>`;   // 画在节点底下，跑到节点就藏进去
    else s += `<circle r="8" fill="#f5c400" filter="url(#glow)" opacity=".9"><animateMotion dur="5.5s" repeatCount="indefinite" path="M${xs[0]} ${y} L${xs[4]} ${y}" calcMode="spline" keyTimes="0;1" keySplines=".4 0 .6 1"/></circle>`;   // 章节页：一个亮点一直沿线跑，经过节点时藏在节点底下
    xs.forEach((x, i) => {
      s += `<g class="cn" data-i="${i}"><circle cx="${x}" cy="${y}" r="${r}" fill="#15130f" stroke="${opts.mini ? '#f5c400' : '#4a463f'}" stroke-width="3"/><text x="${x}" y="${y + 10}" text-anchor="middle" font-size="${opts.mini ? 24 : 28}" font-weight="700" fill="${opts.mini ? '#f5c400' : '#bdb7aa'}" font-family="PingFang SC, Hiragino Sans GB, sans-serif">${CHAIN[i]}</text></g>`;
      if (i < 4) s += `<path d="M${x + r + 14} ${y - 9} l 18 9 l -18 9 z" fill="#4a463f"/>`;
    });
    if (!opts.mini) {
      s += `<g font-size="18" fill="#7d786e" font-family="PingFang SC, sans-serif"><line x1="120" y1="${H - 44}" x2="${W - 120}" y2="${H - 44}" stroke="#3a362f" stroke-width="2" stroke-dasharray="8 8"/><text x="120" y="${H - 52}">供电</text><line x1="120" y1="${H - 14}" x2="${W - 120}" y2="${H - 14}" stroke="#3a362f" stroke-width="2" stroke-dasharray="2 10"/><text x="120" y="${H - 22}">时钟</text></g>`;
    } else {
      s += `<g font-size="18" fill="#7d786e" font-family="PingFang SC, sans-serif"><line x1="120" y1="${H - 22}" x2="${W - 120}" y2="${H - 22}" stroke="#3a362f" stroke-width="2" stroke-dasharray="8 8"/><text x="${W - 110}" y="${H - 16}">供电 · 时钟</text></g>`;
    }
    return s + '</svg>';
  }
  function chainStep(svg, k) {           // 点亮第 k 个节点，小点跑过去
    const nodes = $$('.cn', svg); const dot = $('.dot', svg);
    nodes.forEach((n, i) => { const c = $('circle', n), t = $('text', n); const on = i === k, was = i < k; c.setAttribute('fill', on ? '#f5c400' : '#15130f'); c.setAttribute('stroke', on || was ? '#f5c400' : '#4a463f'); t.setAttribute('fill', on ? '#000' : was ? '#f3efe6' : '#bdb7aa'); });
    const tx = +nodes[k].querySelector('circle').getAttribute('cx'); const x0 = +dot.getAttribute('cx'); dot.setAttribute('opacity', '1');
    const t0 = performance.now(), dur = 520; (function tick(now) { const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3); dot.setAttribute('cx', x0 + (tx - x0) * e); if (p < 1) requestAnimationFrame(tick); })(t0);
  }

  /* ---------- 整机占位 SVG ---------- */
  function deviceSvg() {
    return `<svg viewBox="0 0 560 520" fill="none" stroke="#4a463f" stroke-width="2.5">
      <rect x="170" y="30" width="220" height="440" rx="34" fill="#12100d"/>
      <rect x="196" y="86" width="168" height="250" rx="8" class="hs hs-4" fill="#0a0908"/>
      <circle cx="280" cy="58" r="6" class="hs hs-0"/>
      <rect x="236" y="400" width="88" height="14" rx="7" class="hs hs-4b"/>
      <rect x="160" y="150" width="10" height="46" rx="4" class="hs hs-0b"/><rect x="160" y="212" width="10" height="46" rx="4" class="hs hs-0b"/>
      <path d="M300 30 q 12 -18 24 0 t 24 0 t 24 0" class="hs hs-3"/>
      <rect x="248" y="150" width="64" height="64" rx="6" stroke-dasharray="6 6" class="hs hs-2"/>
      <rect x="214" y="236" width="36" height="36" rx="4" stroke-dasharray="4 5" class="hs hs-1"/>
      <rect x="206" y="352" width="148" height="36" rx="6" stroke-dasharray="3 6"/>
      <g font-family="PingFang SC, sans-serif" font-size="15" fill="#7d786e" stroke="none">
        <text x="64" y="64" class="lb lb-0">麦克风、按键</text><text x="44" y="258" class="lb lb-1">音频芯片</text><text x="402" y="186" class="lb lb-2">主控芯片</text><text x="402" y="40" class="lb lb-3">天线</text><text x="402" y="300" class="lb lb-4">屏幕、喇叭</text><text x="402" y="378">电池</text>
      </g></svg>`;
  }
  function tearStep(box, k) {
    $$('.hs', box).forEach((el) => { const i = +el.getAttribute('class').match(/hs-(\d)/)[1]; el.setAttribute('stroke', i === k ? '#f5c400' : i < k ? '#bdb7aa' : '#4a463f'); el.setAttribute('stroke-width', i === k ? '4' : '2.5'); if (el.tagName === 'rect' && i === k && !el.classList.contains('hs-4')) el.setAttribute('fill', '#f5c40022'); });
    $$('.lb', box).forEach((el) => { const i = +el.getAttribute('class').match(/lb-(\d)/)[1]; el.setAttribute('fill', i === k ? '#f5c400' : i < k ? '#f3efe6' : '#7d786e'); el.setAttribute('font-weight', i === k ? '700' : '400'); });
  }

  /* ---------- 案例页右边的效果框：图、视频、演示模块，或占位 ---------- */
  function mediaBox(p) {
    const m = p.media;
    if (!m) return `<div class="ph-media">效果图 / 演示视频【占位】</div>`;
    if (typeof m === 'string') return `<div class="ph-media">${fmt(m)}</div>`;
    const kind = m.kind === 'phone' ? 'phone' : 'desk', src = m.img || (m.imgs && m.imgs[0]) || m.video || m.iframe || '';
    const mk = m.video ? 'video' : m.iframe ? 'iframe' : m.imgs ? 'gallery' : 'img';
    let inner = '';
    if (m.viz) inner = `<div class="vz vz-screen" data-viz="${esc(m.viz)}"></div>`;
    else if (m.video) inner = `<video src="${esc(m.video)}" muted loop playsinline autoplay controls controlslist="nodownload noplaybackrate" preload="metadata" onerror="this.closest('.dev-frame').classList.add('nofile')"></video>`;
    else if (m.iframe) { const sc = +m.scale || 1; inner = sc !== 1 ? `<div class="ifr-scale" style="--sc:${sc}"><iframe src="${esc(m.iframe)}" title="" loading="lazy"></iframe></div>` : `<iframe src="${esc(m.iframe)}" title="" loading="lazy"></iframe>`; }
    else if (m.img) inner = `<img src="${esc(m.img)}" alt="" onerror="this.closest('.dev-frame').classList.add('nofile')">`;
    else if (m.imgs) inner = `<div class="dev-slides">${m.imgs.map((u, i) => `<img src="${esc(u)}" alt="" style="animation-delay:${i * 5}s">`).join('')}</div>`;
    const ph = m.viz || m.iframe ? '' : `<div class="dev-ph">放${m.video ? '视频' : '截图'}到<br>${esc(src || 'assets/cases/…')}</div>`;
    const zoomLabel = m.iframe ? '放大试玩' : m.video ? '全屏播放' : m.imgs ? `看大图 · ${m.imgs.length} 张` : '看大图';
    return `<div class="dev-frame ${kind}${src ? ' zoomable' : ''}${!src && !m.viz ? ' nofile' : ''}" data-src="${esc(src)}" data-kind="${mk}" data-srcs="${esc((m.imgs || []).join('|'))}"><div class="dev-bar"><i></i><i></i><i></i></div><div class="dev-screen">${inner}${ph}</div>${src ? `<button class="dev-zoom">${zoomLabel}</button>` : ''}</div>`;
  }
  // 同一个案例还有别的素材（比如桌面端的视频）：做成一排小按钮，点开全屏看
  const mediaMore = (m) => (m && typeof m === 'object' && Array.isArray(m.more) && m.more.length ? `<div class="dev-more"><span>还有</span>${m.more.map((x) => `<button class="dev-more-btn" data-src="${esc(x.video || x.img || x.iframe || '')}" data-kind="${x.video ? 'video' : x.iframe ? 'iframe' : 'img'}">${esc(x.label)}</button>`).join('')}</div>` : '');
  function openLightbox(src, kind) {
    const ov = document.createElement('div'); ov.className = 'lb-ov' + (kind === 'iframe' ? ' lb-frame' : kind === 'gallery' ? ' lb-gal' : '');
    const list = kind === 'gallery' ? String(src).split('|').filter(Boolean) : [src]; let at = 0;
    if (kind === 'video') ov.innerHTML = `<video src="${esc(src)}" controls autoplay playsinline></video><button class="lb-x">关闭</button>`;
    else if (kind === 'iframe') ov.innerHTML = `<div class="lb-box"><iframe src="${esc(src)}" title=""></iframe><button class="lb-x">关闭</button></div>`;
    else if (kind === 'gallery') ov.innerHTML = `<img src="${esc(list[0])}" alt=""><button class="lb-nav lb-prev" aria-label="上一张">‹</button><button class="lb-nav lb-next" aria-label="下一张">›</button><div class="lb-dots">${list.map((_, i) => `<i${i === 0 ? ' class="on"' : ''}></i>`).join('')}</div><button class="lb-x">关闭</button>`;
    else ov.innerHTML = `<img src="${esc(src)}" alt=""><button class="lb-x">关闭</button>`;
    const show = (i) => { at = (i + list.length) % list.length; const im = $('img', ov); if (im) im.src = list[at]; $$('.lb-dots i', ov).forEach((d, j) => d.classList.toggle('on', j === at)); };
    const close = () => { ov.remove(); document.body.classList.remove('overlay-open'); window.removeEventListener('keydown', onKey, true); };
    const onKey = (e) => {
      if (e.key === 'Escape') { e.stopImmediatePropagation(); close(); }
      else if (kind === 'gallery' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === ' ')) { e.stopImmediatePropagation(); e.preventDefault(); show(at + (e.key === 'ArrowLeft' ? -1 : 1)); }
    };
    ov.addEventListener('click', (e) => {
      if (e.target.closest('.lb-x')) { close(); return; }
      if (e.target.closest('.lb-prev')) { show(at - 1); return; }
      if (e.target.closest('.lb-next')) { show(at + 1); return; }
      if (kind === 'gallery' && e.target.tagName === 'IMG') { show(at + 1); return; }
      if (kind === 'video' && e.target.tagName === 'VIDEO') return;     // 点在视频上是在用它的控制条
      if (kind !== 'iframe' || e.target === ov) close();
    });
    window.addEventListener('keydown', onKey, true);
    document.body.appendChild(ov); document.body.classList.add('overlay-open');
  }

  /* ---------- 版式 ---------- */
  const T = {
    chapter(p) {      // 章节页：左边小号模块号 + 标题 + 一句话；右边星图：中心是模块号，本模块每一页是轨道上的一站（立着的牌子，看得清），绕着中心慢慢转，点一站跳页
      const num = String(p.mi + 1).padStart(2, '0');
      const items = p.m.sections.flatMap((s) => s.pages).filter((q) => q.type !== 'chapter'), n = items.length;
      const C = 500, RING = [175, 300, 420];
      const nodes = items.map((q, i) => { let ring = n <= 8 ? (i % 2) : (i % 3); if (i === n - 1 && ring === 0 && n > 2) ring = 1; return { q, i, r: RING[ring], a0: 200 + i * 360 / n }; });
      const pos = (d, deg) => { const a = deg * Math.PI / 180; return [C + Math.cos(a) * d.r, C + Math.sin(a) * d.r]; };
      const links = nodes.map((d) => { const [x, y] = pos(d, d.a0); return `<line class="${d.i === 0 ? 'on' : ''}" data-i="${d.i}" x1="${C}" y1="${C}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`; }).join('');
      const nd = nodes.map((d) => { const [x, y] = pos(d, d.a0); return `<div class="ob-node${d.i === 0 ? ' cur' : ''}" data-go="${d.q.idx}" data-i="${d.i}" data-r="${d.r}" data-a="${d.a0}" style="--i:${d.i};left:${x.toFixed(1)}px;top:${y.toFixed(1)}px"><i>${String(d.q.no).padStart(2, '0')}</i><b>${esc(d.q.short || d.q.title)}</b></div>`; }).join('');
      return `<div class="slide chapter orbit"><div class="ch-small">${num}</div><div class="ch-eye">模块${esc(p.m.no)}</div><div class="ch-rule"></div><h1 class="ch-title">${fmt(p.title)}</h1><p class="ch-line">${fmt(p.line)}</p><div class="ob-box"><div class="ob-stage"><div class="ob-plane"><div class="ob-floor"><div class="ob-grid"></div><div class="ob-ring r1"></div><div class="ob-ring r2"></div><div class="ob-ring r3"></div></div><svg class="ob-links" viewBox="0 0 1000 1000" aria-hidden="true">${links}</svg><div class="ob-core"><span>${num}</span></div>${nd}</div></div></div></div>`;
    },
    bullets(p) {
      const side = vizName(p) || p.media;
      const list = li(p.bullets, 1, side ? 'mid' : (p.bullets.length <= 4 && !p.lead ? 'big' : ''), p.icons);
      let body = list;
      if (p.vizHero) body = vz(p, 'hero');
      else if (vizName(p)) body = `<div class="cols2 has-vz"><div>${list}</div>${vz(p, 'side')}</div>`;
      else if (p.media && typeof p.media === 'object') body = `<div class="cols2 has-media"><div>${list}</div><div class="case-media ${p.media.kind === 'phone' ? 'phone' : 'desk'}">${mediaBox(p)}${mediaMore(p.media)}</div></div>`;
      else if (p.media) body = `<div class="cols2"><div>${list}</div><div class="media">${fmt(p.media)}</div></div>`;
      return `<div class="slide">${top(p)}${title(p)}<div class="s-body${p.mediaHero ? ' hero' : ''}">${p.lead ? `<p class="s-lead">${fmt(p.lead)}</p>` : ''}${body}${note(p)}</div></div>`;
    },
    table(p) {
      const afterFrom = 1 + (p.vizOnly ? (p.vizSteps || p.rows.length) : p.rows.length);
      const after = p.after ? `<div class="after">${li(p.after, afterFrom)}</div>` : '';
      let body;
      if (p.vizOnly) body = `${vz(p, 'full')}${after}`;
      else if (vizName(p)) body = `<div class="cols2 has-vz"><div>${table(p.cols, p.rows, { rvFrom: 1, mark: p.mark })}${after}</div>${vz(p, 'side')}</div>`;
      else body = table(p.cols, p.rows, { rvFrom: 1, mark: p.mark, icons: p.icons }) + after;
      return `<div class="slide">${top(p)}${title(p)}<div class="s-body">${p.lead ? `<p class="s-lead">${fmt(p.lead)}</p>` : ''}${body}${note(p)}</div></div>`;
    },
    layers(p) {
      const right = vizName(p) ? vz(p, 'stack') : `<div class="store">${p.rows.map((r, i) => `<div data-k="${i}"><span>${esc(r[2])}</span><b>${String(i + 1).padStart(2, '0')}</b></div>`).join('')}</div>`;
      return `<div class="slide">${top(p)}${title(p)}<div class="s-body"><p class="s-lead">${fmt(p.lead)}</p><div class="layers"><div>${table(p.cols, p.rows, { rvFrom: 1 })}${p.after ? `<div class="after">${li(p.after, 1 + p.rows.length)}</div>` : ''}</div>${right}</div></div></div>`;
    },
    teachdo(p) {      // 先讲占满，↓ 之后「再做」从右边推进来
      const n = p.teach.length;
      let doPart = '';
      if (vizName(p)) doPart = vz(p, 'do');
      else if (p.doSteps) doPart = `<div class="arrows">${p.doSteps.map((s, i) => `<span>${fmt(s)}</span>${i < p.doSteps.length - 1 ? '<em>→</em>' : ''}`).join('')}</div>`;
      else doPart = prompt(p.prompt);
      const lead = p.doLead ? `<p class="do-lead">${fmt(p.doLead)}</p>` : '';
      return `<div class="slide">${top(p)}${title(p)}<div class="s-body"><div class="td" data-phase="1"><div class="td-teach"><div class="tag">先讲</div>${li(p.teach, 1)}</div><div class="td-do" data-rv="${n + 1}"><div class="tag">再做</div>${lead}${doPart}${result(p.result, n + 2)}</div></div>${p.extra ? `<div class="extra" data-rv="${n + 3}"><b>${esc(p.extra.title)}</b>${fmt(p.extra.text)}</div>` : ''}</div></div>`;
    },
    check(p) {        // 先讲三层（大字），↓ 之后表格接管，行能点勾
      const tbody = p.layers.map((L, k) => `<tbody data-rv="${5 + k}" data-l="${k}">${L.items.map((it, j) => `<tr class="ck">${j === 0 ? `<td class="lay" rowspan="${L.items.length}">${esc(L.name)}<small>${esc(L.sub)}</small><em class="cnt">0 / ${L.items.length}</em></td>` : ''}<td class="what">${esc(it[0])}</td><td>${fmt(it[1])}</td><td class="tick"><i></i></td></tr>`).join('')}</tbody>`).join('');
      return `<div class="slide">${top(p)}${title(p)}<div class="s-body"><div class="chk-wrap" data-phase="1"><div class="chk-teach"><div class="tag">先讲</div>${p.teachLead ? `<p class="s-lead">${fmt(p.teachLead)}</p>` : ''}${li(p.teach.slice(0, 3), 1)}<div data-rv="4" class="chk-rule"><p>${fmt(p.teach[3])}</p>${prompt(p.prompt, true)}</div></div><div class="chk-do" data-rv="5"><div class="tag">再做</div><p class="do-lead">${fmt(p.doLead)}</p><table class="chk"><thead><tr><th>层</th><th>看什么</th><th>怎样算过</th><th>过</th></tr></thead>${tbody}</table><div class="chk-bot" data-rv="8"><div>${fmt(p.after[0])}</div>${result(p.result)}</div></div></div></div></div>`;
    },
    case(p) {         // 一页四步：左边一步一步展开，右边放效果（图 / 视频 / 演示），样机占满右栏
      const s1 = p.step1.prompt ? prompt(p.step1.prompt) : `<p class="cs-text">${fmt(p.step1.text)}</p>`;
      const l3 = (name, arr) => `<div class="l3"><b>${name}</b><span>${arr.map((x) => fmt(x)).join('；')}</span></div>`;
      const s3 = l3('跑得通', p.step3.run) + l3('看着舒服', p.step3.look) + l3('细节', p.step3.detail);
      const s2 = p.step2.length > 2 ? `<ol>${p.step2.map((x) => `<li>${fmt(x)}</li>`).join('')}</ol>` : `<ul>${p.step2.map((x) => `<li>${fmt(x)}</li>`).join('')}</ul>`;
      const s4 = `<ul>${p.step4.map((x) => `<li>${fmt(x)}</li>`).join('')}</ul>`;
      const st = (i, name, inner) => `<div class="st" data-st="${i}"><div class="st-h"><b>0${i}</b><span>${name}</span><i class="st-ok"></i></div><div class="st-b"><div class="st-in">${inner}</div></div></div>`;
      const kind = p.media && p.media.kind === 'phone' ? 'phone' : 'desk';
      const side = `<div class="case-side"><p class="case-eff"><b>效果</b>${fmt(p.effect)}</p>${mediaMore(p.media)}</div>`;
      return `<div class="slide">${top(p)}${title(p)}<div class="s-body"><div class="case-grid"><div class="stepper">${st(1, '先对齐', s1)}${st(2, '跑起来', s2)}${st(3, '一层层测', s3)}${st(4, '上线互测', s4)}<div class="case-res">${result(p.result, 5)}</div></div><div class="case-media ${kind}">${mediaBox(p)}${side}</div></div></div></div>`;
    },
    picks(p) {        // 项目备选：两张卡，截图 + 一句话 + 打开链接
      const cards = (p.picks || []).map((c, i) => { const inner = `<div class="dev-frame desk"><div class="dev-bar"><i></i><i></i><i></i></div><div class="dev-screen"><img src="${esc(c.img)}" alt="" onerror="this.closest('.dev-frame').classList.add('nofile')"><div class="dev-ph">放截图到<br>${esc(c.img)}</div></div></div><div class="pk-t"><b>${esc(c.name)}</b><span>${fmt(c.sub)}</span>${c.url ? '<em>打开 ↗</em>' : ''}</div>`; return c.url ? `<a class="pk" data-rv="${i + 1}" href="${esc(c.url)}" target="_blank" rel="noopener">${inner}</a>` : `<div class="pk" data-rv="${i + 1}">${inner}</div>`; }).join('');
      return `<div class="slide">${top(p)}${title(p)}<div class="s-body">${p.lead ? `<p class="s-lead">${fmt(p.lead)}</p>` : ''}<div class="pk-grid">${cards}</div>${note(p)}</div></div>`;
    },
    points(p) {
      return `<div class="slide">${top(p)}${title(p)}<div class="s-body"><div class="pts"><ol>${p.rules.map((r, i) => `<li data-rv="${i + 1}">${fmt(r)}</li>`).join('')}</ol><div class="slot-teaser"><div class="reels"><i>7</i><i>★</i><i>7</i></div><p>四个组轮流拉，每轮只有一组会中。<br>中了的组再揭一张惩罚。</p><button class="btn-gold" data-act="slot">拉老虎机</button></div></div></div></div>`;
    },
    card(p) {
      return `<div class="slide">${top(p)}${title(p)}<div class="s-body"><div class="grid8">${p.grid.map((g, i) => `<div data-rv="1"><b>${i + 1}</b><span>${fmt(g)}</span></div>`).join('')}</div><div data-rv="2">${prompt(p.prompt)}</div>${result(p.result, 3)}</div></div>`;
    },
    showcase(p) { return `<div class="slide show">${top(p)}${title(p)}<div class="s-body">${li(p.bullets, 1)}</div></div>`; },
    recap(p) {        // 收名词：左边两张卡（四步 / 它是什么），右边五层跟着 ↓ 亮；v=1 四步卡，v=2..6 五层，v=7 它是什么
      const steps = D.steps4 || [], n = p.vizSteps || 5, from = p.vizFrom || 2, w = p.web || {};
      const IC = {
        file: '<svg viewBox="0 0 30 30" aria-hidden="true"><path d="M7 3h11l6 6v18H7z" fill="#15130f" stroke="#bdb7aa" stroke-width="2" stroke-linejoin="round"/><path d="M18 3v6h6" fill="none" stroke="#bdb7aa" stroke-width="2" stroke-linejoin="round"/><path d="M11 16h9M11 21h6" stroke="#f5c400" stroke-width="2" stroke-linecap="round"/></svg>',
        cloud: '<svg viewBox="0 0 30 30" aria-hidden="true"><path d="M9 24h13a5 5 0 0 0 .6-10A7 7 0 0 0 9.3 13 5.5 5.5 0 0 0 9 24z" fill="#15130f" stroke="#bdb7aa" stroke-width="2" stroke-linejoin="round"/></svg>',
        link: '<svg viewBox="0 0 30 30" aria-hidden="true"><path d="M12.5 17.5l5-5M11 20l-2 2a4 4 0 0 1-5.7-5.7l4-4a4 4 0 0 1 5.7 0M19 10l2-2a4 4 0 0 1 5.7 5.7l-4 4a4 4 0 0 1-5.7 0" fill="none" stroke="#f5c400" stroke-width="2.2" stroke-linecap="round"/></svg>'
      };
      const flow = `<div class="rc-card" data-rv="1"><div class="rc-k">四步</div><div class="rc-flow">${steps.map((s, i) => `<span class="rc-pill" style="--i:${i}">${esc(s)}</span>${i < steps.length - 1 ? '<i class="rc-arr"></i>' : ''}`).join('')}</div></div>`;
      const web = `<div class="rc-card" data-rv="${from + n}"><div class="rc-k">它是</div><div class="rc-web"><b>${esc(w.what || 'Web 应用')}</b><span>${esc(w.file || '一个 .html 文件')}</span></div><div class="rc-line"><span class="rc-node">${IC.file}${esc(w.a || '一个文件')}</span><i class="rc-arr long"></i><span class="rc-node">${IC.cloud}${esc(w.b || '别人的服务器')}</span><i class="rc-arr long"></i><span class="rc-node gold">${IC.link}${esc(w.c || '一个链接')}</span></div><div class="rc-sub">${fmt(w.online || '上线 = 换一个链接')}</div></div>`;
      return `<div class="slide">${top(p)}${title(p)}<div class="s-body"><div class="rc-grid"><div class="rc-left">${flow}${web}</div>${vz(p, 'stack-wide')}</div></div></div>`;
    },
    chain(p) {
      return `<div class="slide">${top(p)}${title(p)}<div class="s-body">${chainSvg()}<div class="chain-grid"><ul class="chain-list">${p.steps.map((s, i) => `<li data-rv="${i + 1}"><b>${esc(s[0])}</b><span>${fmt(s[1])}</span></li>`).join('')}</ul><div class="chain-side"><div class="lines" data-rv="6">${p.lines.map((l) => heads(l)).join('<br>')}</div><div class="story"><b>按一下键，一个亮点沿着这条路跑一遍</b><div class="story-t">按 ↓ 开始</div><div class="end" data-rv="7">${fmt(p.storyEnd)}</div></div></div></div></div></div>`;
    },
    board(p) {
      return `<div class="slide">${top(p)}${title(p)}<div class="s-body"><div class="board-grid"><div><p class="s-lead" style="font-size:24px">${fmt(p.lead)}</p>${table(p.cols, p.rows, { rvFrom: 1, sm: true, cls: 'nw' })}<div class="after">${li(p.after, 1 + p.rows.length, 'sm')}</div></div><div class="board-wrap" id="boardWrap"><div class="board-ui"><button data-b="spin" class="on">自动旋转</button><button data-b="labels">零件名称</button><button data-b="reset">复位</button><span class="hint">拖动旋转 · 滚轮缩放</span></div></div></div>${note(p)}</div></div>`;
    },
    teardown(p) {     // 整机拆解：左边五步对号，右边三张图（里面 / 正面 / 背面）跟着步骤切换、点亮零件
      if (p.layout === 'visual' && p.model === 'moji' && window.MojiBundle && window.MojiBundle.mount) {   // 视觉优先：图先出，五步接替亮，最后收拢
        const thumbs = (p.views || []).map((v) => `<button class="th" data-src="${esc(v.img)}"><img src="${esc(v.img)}" alt="" style="object-position:${esc(v.pos || '50% 50%')}"><span>${esc(v.name)}</span></button>`).join('');
        const sum = p.items.map((it) => `<span><b>${esc(it[0])}</b>${esc(it[1])}</span>`).join('');
        return `<div class="slide">${top(p)}${title(p)}<div class="s-body"><div class="tear-v"><div class="moji-box big" id="devBox"><div class="moji-ui"><button data-x="explode" class="on">拆开</button><button data-x="spin" class="on">自动旋转</button><button data-x="reset">复位</button><span class="hint">拖动旋转 · 滚轮缩放 · 点零件看名字</span></div></div><div class="tear-cap"><b class="tc-k">Moji 2.0</b><span class="tc-t">一台桌面 AI 机器人。按 ↓ 拆开</span></div><div class="tear-sum">${sum}</div><div class="tear-foot"><div class="thumbs">${thumbs}</div><div class="cap">${fmt(p.note)}</div></div></div></div></div>`;
      }
      let right;
      if (p.model === 'moji' && window.MojiBundle && window.MojiBundle.mount) {
        const thumbs = (p.views || []).map((v) => `<button class="th" data-src="${esc(v.img)}"><img src="${esc(v.img)}" alt="" style="object-position:${esc(v.pos || '50% 50%')}"><span>${esc(v.name)}</span></button>`).join('');
        right = `<div class="tear-r"><div class="moji-box" id="devBox"><div class="moji-ui"><button data-x="explode" class="on">拆开</button><button data-x="spin" class="on">自动旋转</button><button data-x="reset">复位</button><span class="hint">拖动旋转 · 滚轮缩放 · 点零件看名字</span></div></div><div class="thumbs">${thumbs}<span class="th-hint">真机照片，点开看大图</span></div><div class="cap">${fmt(p.note)}</div></div>`;
      } else if (p.views && p.views.length) {
        const vw = p.views.map((v, i) => `<div class="tv${i === 0 ? ' on' : ''}" data-v="${i}"><img src="${esc(v.img)}" alt="" style="object-position:${esc(v.pos || '50% 50%')}">${(v.marks || []).map((m) => `<div class="mk${m.side ? ' s-' + m.side : ''}" data-k="${esc(m.k)}" style="left:${m.x}%;top:${m.y}%"><i></i><span>${fmt(m.t)}</span></div>`).join('')}</div>`).join('');
        const chips = p.views.map((v, i) => `<button class="tvc${i === 0 ? ' on' : ''}" data-v="${i}">${esc(v.name)}</button>`).join('');
        right = `<div class="tear-r"><div class="tvs">${chips}<span class="hint">跟着左边逐个点亮，也能自己切</span></div><div class="tv-box" id="devBox">${vw}</div><div class="cap">${fmt(p.note)}</div></div>`;
      } else right = `<div class="dev" id="devBox">${deviceSvg()}<div class="cap">${fmt(p.note)}</div></div>`;
      const is3d = right.indexOf('moji-box') >= 0;
      return `<div class="slide">${top(p)}${title(p)}<div class="s-body"><div class="tear${is3d ? ' has-3d' : p.views ? ' has-views' : ''}"><div><ul class="chain-list">${p.items.map((s, i) => `<li data-rv="${i + 1}"><b>${esc(s[0])}</b><span>${fmt(s[1])}</span></li>`).join('')}</ul><div class="after">${li(p.tail, 6, 'sm')}</div></div>${right}</div></div></div>`;
    },
    video(p) {        // 一整页放一段视频，右边一两句话
      return `<div class="slide">${top(p)}${title(p)}<div class="s-body"><div class="vid-grid"><div class="vid-box"><video src="${esc(p.video)}" controls playsinline preload="metadata"></video></div><div class="vid-side"><p class="vid-h">${fmt(p.caption)}</p>${(p.lines || []).map((l, i) => `<p class="vid-l" data-rv="${i + 1}">${fmt(l)}</p>`).join('')}<p class="vid-hint">点视频播放，记得开声音</p></div></div></div></div>`;
    },
    round(p) {        // 两轮排名：三档规则 + 记分板（可视化模块 roundboard）
      return `<div class="slide">${top(p)}${title(p)}<div class="s-body"><p class="s-lead">${fmt(p.lead)}</p><div class="tiers">${p.tiers.map((tr, i) => `<div class="tier t${i}" data-rv="${i + 1}"><b>${esc(tr[0])}</b><span>${esc(tr[1])}</span></div>`).join('')}<div class="tier-note" data-rv="3">${fmt(p.note)}</div></div>${vz(p, 'board')}</div></div>`;
    },
    homework(p) {     // 作业：左边题目 / 要求 / 交付一步步展开，右边是目标
      const kv = (rows) => `<table class="kv">${rows.map((r) => `<tr><td>${esc(r[0])}</td><td>${fmt(r[1])}</td></tr>`).join('')}</table>`;
      const st = (i, name, inner) => `<div class="st" data-st="${i}"><div class="st-h"><b>0${i}</b><span>${name}</span><i class="st-ok"></i></div><div class="st-b"><div class="st-in">${inner}</div></div></div>`;
      return `<div class="slide">${top(p)}${title(p)}<div class="s-body"><div class="hw-grid"><div class="stepper">${st(1, '题目', li(p.topic))}${st(2, '要求', kv(p.req))}${st(3, '交付', kv(p.deliver))}</div><div class="goal"><b>目标</b><p>${fmt(p.goal)}</p><p class="pend">${fmt(p.pending)}</p></div></div></div></div>`;
    }
  };

  /* ---------- 可视化模块：按需加载 assets/js/viz/<name>.js，挂到 .vz 上，跟着步骤走 ---------- */
  const vizLoading = {};
  function loadViz(name) {
    if (window.VIZ && window.VIZ[name]) return Promise.resolve(window.VIZ[name]);
    if (!vizLoading[name]) vizLoading[name] = new Promise((res, rej) => {
      const s = document.createElement('script'); s.src = `assets/js/viz/${name}.js`;
      s.onload = () => (window.VIZ && window.VIZ[name] ? res(window.VIZ[name]) : rej(new Error('viz 没注册：' + name)));
      s.onerror = () => rej(new Error('viz 没加载：' + name)); document.head.appendChild(s);
    }).catch((e) => { delete vizLoading[name]; throw e; });
    return vizLoading[name];
  }
  let vizHandles = [];
  function mountViz(p) {
    $$('.vz[data-viz]', canvas).forEach((el) => {
      const name = el.dataset.viz;
      loadViz(name).then((mod) => {
        if (cur !== p.idx || !el.isConnected) return;
        let h = null; try { h = mod.mount(el, { page: p, name, deck: window.DeckAPI }); } catch (e) { console.error('viz 挂载出错', name, e); }
        if (!h) return; vizHandles.push(h); el.classList.add('vz-on');
        revealed.forEach((v) => { try { h.step && h.step(v, true); } catch (e) { console.error(e); } });
      }).catch((e) => { el.classList.add('vz-missing'); if (!el.textContent.trim()) el.innerHTML = `<span>可视化「${esc(name)}」还没做</span>`; });
    });
  }

  /* ---------- 翻页与显现 ---------- */
  let cur = -1, steps = [], stepAt = 0, hook = null, boardHandle = null, revealed = [];
  const canvas = $('#canvas');
  function go(i, how) {
    i = Math.max(0, Math.min(N - 1, i));
    const revealAll = how === 'prev' || /\ball\b/.test(location.search);
    const stepQ = /\bstep=(\d+)/.exec(location.search);
    if (boardHandle) { boardHandle.destroy(); boardHandle = null; }
    vizHandles.forEach((h) => { try { h.destroy && h.destroy(); } catch (e) { } }); vizHandles = [];
    canvas.dataset.dir = cur >= 0 && i < cur ? 'back' : 'fwd';
    cur = i; const p = PAGES[i];
    canvas.innerHTML = (T[p.type] || T.bullets)(p);
    // 逐步显现：data-rv 的先藏着，data-st 的一直显示但跟着步骤变状态，vizSteps 是模块自己画的步骤
    const set = new Set();
    $$('[data-rv]', canvas).forEach((el) => { set.add(+el.dataset.rv); el.classList.add('rv'); });
    $$('[data-st]', canvas).forEach((el) => set.add(+el.dataset.st));
    if (p.vizSteps) for (let k = 0; k < p.vizSteps; k++) set.add((p.vizFrom || 1) + k);
    steps = [...set].sort((a, b) => a - b); stepAt = 0; hook = null; revealed = [];
    if (p.type === 'layers' && !vizName(p)) hook = (k) => { const bands = $$('.store div', canvas); bands.forEach((b, j) => { b.classList.toggle('on', j === k - 1); b.classList.toggle('was', j < k - 1); }); };
    if (p.type === 'chain') { const svg = $('svg', canvas), st = $('.story-t', canvas); hook = (k) => { if (k >= 1 && k <= 5) { chainStep(svg, k - 1); st.textContent = p.story[k - 1]; } }; }
    if (p.type === 'teardown') { const box = $('#devBox', canvas); const is3d = box && box.classList.contains('moji-box'); hook = (k) => { if (p.layout === 'visual' && is3d) tearVisualStep(p, k); else if (is3d) return; else if (p.views) tearViewStep(box, p, k); else if (k >= 1 && k <= 5) tearStep(box, k - 1); }; }
    if (p.type === 'teachdo') { const td = $('.td', canvas), n = p.teach.length; hook = (k) => { if (k >= n + 1) td.dataset.phase = '2'; }; }
    if (p.type === 'check') { const w = $('.chk-wrap', canvas); hook = (k) => { if (k >= 5) w.dataset.phase = '2'; }; }
    if (p.type === 'case' || p.type === 'homework') hook = (k) => setCaseStep(k);
    if (p.type === 'bullets' && p.mediaHero) { const body = $('.s-body', canvas); hook = (k) => { if (k >= 1 && body) body.classList.remove('hero'); }; }   // 第 6 页：第一步时样机从铺满缩回右栏
    autoFit();
    if (p.type === 'board') mountBoard();
    if (p.type === 'teardown' && p.model === 'moji') mountMoji(p);
    if (p.type === 'chapter') mountOrbit();
    mountViz(p);
    if (revealAll) while (stepAt < steps.length) step(true);
    else if (stepQ) { let n = +stepQ[1]; while (n-- > 0 && stepAt < steps.length) step(true); }
    syncTabs(p);
    const crumbEl = $('#crumb'); if (crumbEl) crumbEl.innerHTML = `<b>模块${esc(p.m.no)}　${esc(p.m.name)}</b>${p.s.pages.length > 1 ? `　›　${esc(p.s.name)}` : ''}`;
    $('#progBar').style.width = `${((i + 1) / N) * 100}%`;
    syncToc(p);
    const nb = $('#notes'); if (nb) { const L = (window.NOTES || {})[p.no] || []; nb.innerHTML = `<b>第 ${p.no} 页 · 讲师备注</b>` + (L.length ? L.map((l) => `<p>${esc(l)}</p>`).join('') : '<p class="mute">这页没有备注</p>'); }
    if (location.hash !== `#p${p.no}`) history.replaceState(null, '', `#p${p.no}`);
    fit();
  }
  function showView(box, i) { $$('.tv', box).forEach((v, j) => v.classList.toggle('on', j === i)); $$('.tvc', box.parentElement).forEach((c, j) => c.classList.toggle('on', j === i)); }
  function tearViewStep(box, p, k) {    // 第 k 步：切到有这一步零件的那张图，点亮它们，前面点过的留着
    const has = (m) => String(m.k).split(',').map(Number).includes(k);
    let target = p.views.findIndex((v) => (v.steps || []).includes(k));
    if (target < 0) p.views.forEach((v, i) => { if (target < 0 && (v.marks || []).some(has)) target = i; });
    if (target >= 0) showView(box, target);
    $$('.mk', box).forEach((m) => { const ks = m.dataset.k.split(',').map(Number); m.classList.toggle('on', ks.includes(k)); m.classList.toggle('was', !ks.includes(k) && ks.some((x) => x < k)); });
  }
  function tearVisualStep(p, k) {        // 视觉优先的拆解页：一行字跟着步骤换，流程条跟着亮，最后一步收拢
    const cap = $('.tear-cap', canvas), kk = $('.tc-k', canvas), tt = $('.tc-t', canvas), sum = $('.tear-sum', canvas);
    let pair = null, closing = false;
    if (k >= 1 && k <= 5) pair = p.items[k - 1]; else if (k >= 6 && k <= 5 + (p.tail || []).length) pair = p.tail[k - 6]; else { pair = p.close || ['合起来', '']; closing = true; }
    if (cap) { cap.classList.remove('swap'); void cap.offsetWidth; cap.classList.add('swap'); kk.textContent = pair[0]; tt.textContent = pair[1]; }
    $$('.chain5 span', canvas).forEach((el, i) => { el.classList.toggle('on', i === k - 1); el.classList.toggle('done', i < Math.min(k - 1, 5) || (k > 5 && i <= 4)); });
    if (sum) sum.classList.toggle('show', closing);
    if (closing) vizHandles.forEach((h) => { try { h.explode && h.explode(false); } catch (e) { } });
  }
  function setCaseStep(k) {              // 案例页：第 k 步展开，前面的收起打勾
    if (k < 1 || k > 4) return;
    $$('.st', canvas).forEach((el) => { const i = +el.dataset.st; el.classList.toggle('open', i === k); el.classList.toggle('done', i < k); });
  }
  function autoFit() {                     // 内容多的页整体缩一点，别溢出画布
    const body = $('.s-body', canvas); if (!body) return;
    body.style.zoom = ''; canvas.classList.add('measuring');
    let z = 1; const over = () => body.scrollHeight > body.clientHeight + 2;
    while (over() && z > .7) { z = +(z - .03).toFixed(2); body.style.zoom = z; }
    body.dataset.zoom = z; canvas.classList.remove('measuring');
  }
  function step(instant) {
    if (stepAt >= steps.length) return false;
    const v = steps[stepAt++]; revealed.push(v);
    $$(`[data-rv="${v}"]`, canvas).forEach((el) => el.classList.add('in'));
    if (hook) hook(v);
    vizHandles.forEach((h) => { try { h.step && h.step(v, !!instant); } catch (e) { console.error(e); } });
    return true;
  }
  function next() { if (!step()) go(cur + 1, 'next'); }
  function mountOrbit() {                 // 章节页星图：站绕着中心慢慢转（一圈约 48 秒），鼠标放上去就停，翻页时停掉
    const stage = $('.ob-stage', canvas); if (!stage) return;
    const nodes = $$('.ob-node', stage), lines = $$('.ob-links line', stage), C = 500; let raf = 0, t0 = performance.now(), paused = false, acc = 0, last = t0;
    const onIn = () => { paused = true; }, onOut = () => { paused = false; };
    stage.addEventListener('mouseenter', onIn); stage.addEventListener('mouseleave', onOut);
    const tick = (now) => {
      if (!paused) acc += (now - last); last = now;
      const deg = acc / 1000 * (360 / 48);
      nodes.forEach((nd, i) => { const r = +nd.dataset.r, a = (+nd.dataset.a + deg) * Math.PI / 180, x = C + Math.cos(a) * r, y = C + Math.sin(a) * r; nd.style.left = x.toFixed(1) + 'px'; nd.style.top = y.toFixed(1) + 'px'; const ln = lines[i]; if (ln) { ln.setAttribute('x2', x.toFixed(1)); ln.setAttribute('y2', y.toFixed(1)); } });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    vizHandles.push({ destroy() { cancelAnimationFrame(raf); stage.removeEventListener('mouseenter', onIn); stage.removeEventListener('mouseleave', onOut); } });
  }
  function mountMoji(p) {                 // Moji 三维爆炸图：挂上后和可视化模块一样跟步骤走
    const box = $('#devBox.moji-box', canvas); if (!box) return;
    let h = null; try { h = window.MojiBundle.mount(box, { page: p, deck: window.DeckAPI }); } catch (e) { console.error('moji 挂载出错', e); }
    if (!h) return; vizHandles.push(h);
    box.addEventListener('click', (e) => { const b = e.target.closest('button[data-x]'); if (!b) return; const x = b.dataset.x; b.classList.toggle('on'); const on = b.classList.contains('on'); if (x === 'explode' && h.explode) h.explode(on); if (x === 'spin' && h.spin) h.spin(on); if (x === 'reset') { b.classList.remove('on'); h.reset && h.reset(); } });
  }
  function mountBoard() {
    const wrap = $('#boardWrap', canvas); if (!wrap) return;
    if (window.BoardBundle && window.BoardBundle.mount) {
      boardHandle = window.BoardBundle.mount(wrap);
      wrap.addEventListener('click', (e) => { const b = e.target.closest('button[data-b]'); if (!b) return; const act = b.dataset.b; if (act === 'spin') { b.classList.toggle('on'); boardHandle.spin(b.classList.contains('on')); } if (act === 'labels') { b.classList.toggle('on'); boardHandle.labels(b.classList.contains('on')); } if (act === 'reset') boardHandle.reset(); });
    } else {
      wrap.insertAdjacentHTML('afterbegin', `<div style="position:absolute;inset:0;display:grid;place-items:center;color:var(--mute);font-size:20px;text-align:center;padding:40px">ESP32 开发板 3D 模型<br><small>（三维脚本未加载）</small></div>`);
    }
  }

  /* ---------- 画布缩放、全屏、目录 ---------- */
  const view = $('#view');
  function fit() {
    const gap = document.fullscreenElement ? 0 : 40;
    const k = Math.min((view.clientWidth - gap) / 1600, (view.clientHeight - gap) / 900);
    canvas.style.setProperty('--k', Math.max(.1, k).toFixed(4));
    if (boardHandle) boardHandle.resize();
    vizHandles.forEach((h) => { try { h.resize && h.resize(); } catch (e) { } });
  }
  window.addEventListener('resize', fit);
  $('#btnToc').addEventListener('click', () => { document.body.classList.toggle('toc-off'); setTimeout(fit, 30); setTimeout(fit, 320); });
  $('#btnFull').addEventListener('click', toggleFull);
  function toggleFull() { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); }
  document.addEventListener('fullscreenchange', () => { document.body.classList.toggle('is-full', !!document.fullscreenElement); setTimeout(fit, 60); });
  $('#btnHour').addEventListener('click', () => { const H = window.Hourglass; if (!H) return; const what = PAGES[cur] ? PAGES[cur].title : ''; if (H.toggle) H.toggle({ what }); else H.open({ what }); });
  $('#btnSlot').addEventListener('click', openSlot);
  const toggleNotes = () => document.body.classList.toggle('notes-on');
  const bn = $('#btnNotes'); if (bn) bn.addEventListener('click', toggleNotes);
  if (/\bnotes\b/.test(location.search)) document.body.classList.add('notes-on');
  canvas.addEventListener('mouseover', (e) => {          // 章节页星图：悬停哪站，左上卡片就换成那页的全名，连线跟着亮
    const nd = e.target.closest('.ob-node'); if (!nd) return;
    const i = +nd.dataset.i;
    $$('.ob-links line', canvas).forEach((l) => l.classList.toggle('on', +l.dataset.i === i));
    $$('.ob-node', canvas).forEach((x) => x.classList.toggle('hot', +x.dataset.i === i));
  });
  canvas.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act="slot"]'); if (b) { openSlot(); return; }
    const rd = e.target.closest('.chapter [data-go]'); if (rd) { go(+rd.dataset.go); return; }                   // 章节页路线图：点哪站去哪页
    const sh = e.target.closest('.st-h'); if (sh) { setCaseStep(+sh.parentElement.dataset.st); return; }     // 案例页点哪步展开哪步
    const tc = e.target.closest('.tvc'); if (tc) { showView($('#devBox', canvas), +tc.dataset.v); return; }      // 拆解页手动切图
    const th = e.target.closest('.th[data-src]'); if (th) { openLightbox(th.dataset.src, 'img'); return; }           // 拆解页真机照片
    const mb = e.target.closest('.dev-more-btn'); if (mb) { openLightbox(mb.dataset.src, mb.dataset.kind); return; }                          // 同一案例的别的素材
    const fr = e.target.closest('.dev-frame.zoomable'); if (fr && !e.target.closest('.vz')) { const kd = fr.dataset.kind, onBtn = !!e.target.closest('.dev-zoom'); if (onBtn || (kd !== 'iframe' && kd !== 'video')) { openLightbox(kd === 'gallery' ? fr.dataset.srcs : fr.dataset.src, kd); return; } }
    const tr = e.target.closest('tr.ck'); if (tr) {                                                        // 验收表点一行打一个勾
      tr.classList.toggle('on'); const tb = tr.parentElement, n = $$('tr.ck.on', tb).length, all = $$('tr.ck', tb).length;
      const c = $('.cnt', tb); if (c) c.textContent = `${n} / ${all}`; tb.classList.toggle('done', n === all);
    }
  });
  function openSlot() { if (window.SlotBundle && window.SlotBundle.open) window.SlotBundle.open({ punishments: ['表情包模仿', '含水唱葫芦娃', '对自己的助教说土味情话'], autoPull: /\bpull\b/.test(location.search) ? (+(/\bpull=(\d+)/.exec(location.search) || [0, 1])[1] || 1) : 0 }); else alert('老虎机脚本未加载'); }

  /* ---------- 键盘 ---------- */
  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (document.body.classList.contains('overlay-open')) return;   // 弹层自己处理
    const tag = (e.target.tagName || '').toLowerCase(); if (tag === 'input' || tag === 'textarea' || e.target.isContentEditable) return;
    if (e.target.closest && e.target.closest('.vz, .mbox')) { if (e.key === ' ') return; }   // 演示件里按空格不翻页
    switch (e.key) {
      case 'ArrowDown': case ' ': case 'PageDown': e.preventDefault(); next(); break;
      case 'ArrowRight': e.preventDefault(); go(cur + 1, 'next'); break;
      case 'ArrowLeft': case 'ArrowUp': case 'PageUp': e.preventDefault(); go(cur - 1, 'prev'); break;
      case 'Home': go(0); break;
      case 'End': go(N - 1, 'prev'); break;
      case 't': case 'T': $('#btnToc').click(); break;
      case 'f': case 'F': toggleFull(); break;
      case 'h': case 'H': $('#btnHour').click(); break;
      case 'g': case 'G': openSlot(); break;
      case 'n': case 'N': toggleNotes(); break;
    }
  });
  // 滚轮 / 触控板 / 触屏滑动也能翻页：往下滚 = 下一步（走完就下一页），往上滚 = 上一页；三维模型、可视化模块、备注抽屉、目录里滚动不算
  let wheelAcc = 0, wheelLock = 0;
  const wheelSkip = (el) => el && el.closest && el.closest('.vz, .mbox, .moji-box, .board-wrap, #notes, .lb-ov, .toc, iframe');
  window.addEventListener('wheel', (e) => {
    if (document.body.classList.contains('overlay-open') || wheelSkip(e.target)) return;
    const now = performance.now(); if (now < wheelLock) { wheelAcc = 0; return; }
    wheelAcc += e.deltaY; if (Math.abs(wheelAcc) < 60) return;
    const down = wheelAcc > 0; wheelAcc = 0; wheelLock = now + 700;
    if (down) next(); else go(cur - 1, 'prev');
  }, { passive: true });
  let tY = null, tX = null;
  window.addEventListener('touchstart', (e) => { const t = e.touches[0]; tY = t.clientY; tX = t.clientX; }, { passive: true });
  window.addEventListener('touchend', (e) => {
    if (tY == null) return; const t = e.changedTouches[0], dy = t.clientY - tY, dx = t.clientX - tX; tY = null;
    if (document.body.classList.contains('overlay-open') || wheelSkip(e.target)) return;
    if (Math.abs(dy) < 50 && Math.abs(dx) < 50) return;
    const fwd = Math.abs(dx) > Math.abs(dy) ? dx < 0 : dy < 0;
    if (fwd) next(); else go(cur - 1, 'prev');
  }, { passive: true });
  window.addEventListener('hashchange', () => { const m = /^#p(\d+)$/.exec(location.hash); if (m) { const i = PAGES.findIndex((p) => p.no === +m[1]); if (i >= 0 && i !== cur) go(i); } });

  buildToc(); buildTabs();
  window.DeckAPI = { go, next, step: () => step(false), pages: PAGES, cur: () => cur, fmt, esc, openLightbox };
  const m = /^#p(\d+)$/.exec(location.hash); const start = m ? Math.max(0, PAGES.findIndex((p) => p.no === +m[1])) : 0;
  go(start < 0 ? 0 : start);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (cur >= 0) autoFit(); });
  if (/\bslot\b/.test(location.search)) setTimeout(openSlot, 300);
  if (/\bhour\b/.test(location.search)) setTimeout(() => window.Hourglass && window.Hourglass.open(), 300);
})();
