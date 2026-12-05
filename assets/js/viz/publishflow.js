/* publishflow：第 11 页「再做」栏，把 page.doSteps 四步画成一条流程（790×430，两行两列，Z 字走向）。
   ① 云 + 链接条 ② 手机样机（屏幕里一排琴键）+ 二维码格子 ③ 小人 + 三行勾选表（两勾一叉）④ 对话气泡「位置 + 现状 + 期望 + 原因」→ Codex。
   v = teach.length + 1 时四步依次亮（间隔 .35s），金色虚线连接线跟着流动；instant 全亮不动画。 */
(function () {
  'use strict';
  const NAME = 'publishflow', W = 790, H = 430, CW = 370, CH = 192, GX = 50, GY = 46, STAGGER = 350;
  const EASE = 'cubic-bezier(.16,1,.3,1)';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const wbr = (s) => esc(s).replace(/([：，、；。？！])/g, '$1<wbr>');   // 只在标点后换行
  const CSS = `
.vz-publishflow{font-family:var(--k-cjk);color:#f3efe6;line-height:1.35}
.vz-publishflow .pf-stage{position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform-origin:0 0}
.vz-publishflow .pf-lines{position:absolute;left:0;top:0;width:${W}px;height:${H}px;pointer-events:none;overflow:visible}
.vz-publishflow .pf-lines path{fill:none;stroke:#f5c400;stroke-width:2;stroke-dasharray:7 7;opacity:.18;transition:opacity .6s}
.vz-publishflow .pf-lines polygon{fill:#f5c400;opacity:.18;transition:opacity .6s}
.vz-publishflow .pf-lines .on path{opacity:1;animation:pf-flow 1.4s linear infinite}
.vz-publishflow .pf-lines .on polygon{opacity:1}
@keyframes pf-flow{to{stroke-dashoffset:-14}}
.vz-publishflow .pf-card{position:absolute;width:${CW}px;height:${CH}px;background:#15130f;border:1px solid #2a2722;border-radius:8px;padding:12px 16px;display:flex;flex-direction:column;gap:6px;opacity:.25;transform:scale(.97);transition:opacity .65s ${EASE},transform .65s ${EASE},border-color .65s}
.vz-publishflow .pf-card.on{opacity:1;transform:none;border-color:#3a362f}
.vz-publishflow .pf-cap{display:flex;align-items:flex-start;gap:12px;font-size:22px;color:#f3efe6;word-break:keep-all;overflow-wrap:anywhere;transition:color .5s}
.vz-publishflow .pf-cap span{text-wrap:balance}
.vz-publishflow .pf-card.was .pf-cap{color:#bdb7aa}
.vz-publishflow .pf-cap b{flex:none;font-family:var(--k-disp);font-weight:400;font-size:28px;line-height:1;color:#f5c400;letter-spacing:.04em;margin-top:1px}
.vz-publishflow .pf-pic{flex:1;min-height:0;display:flex;align-items:center;gap:14px}
.vz-publishflow .pf-pic svg{display:block;flex:none}
.vz-publishflow .pf-link{display:flex;align-items:center;height:42px;padding:0 14px;background:#0d0c0a;border:1px solid #3a362f;border-radius:999px;font-family:var(--k-latin);font-size:19px;letter-spacing:.01em;color:#f3efe6;white-space:nowrap}
.vz-publishflow .pf-link i{font-style:normal;color:#7d786e}
.vz-publishflow .pf-link b{color:#f5c400;font-weight:600}
.vz-publishflow .pf-phone{position:relative;flex:none;width:66px;height:122px;border:2px solid #bdb7aa;border-radius:11px;background:#0d0c0a;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:12px 4px 8px}
.vz-publishflow .pf-phone i{position:absolute;top:5px;left:50%;width:18px;height:3px;margin-left:-9px;border-radius:2px;background:#3a362f}
.vz-publishflow .pf-phone em{width:30px;height:3px;border-radius:2px;background:#3a362f}
.vz-publishflow .pf-qr{flex:none}
.vz-publishflow .pf-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
.vz-publishflow .pf-list li{display:flex;align-items:center;gap:10px;height:28px;padding:0 12px 0 10px;background:#0d0c0a;border:1px solid #2a2722;border-radius:5px;font-size:19px;color:#bdb7aa;min-width:150px}
.vz-publishflow .pf-list li svg{width:18px;height:18px;flex:none}
.vz-publishflow .pf-list li span{display:inline-block;width:60px;height:3px;border-radius:2px;background:#3a362f}
.vz-publishflow .pf-bubble{position:relative;background:#1d1a15;border:1.5px solid #f5c400;border-radius:12px;padding:7px 16px;font-size:20px;color:#f3efe6;white-space:nowrap}
.vz-publishflow .pf-bubble i{font-style:normal;color:#f5c400;margin:0 5px}
.vz-publishflow .pf-bubble::after{content:'';position:absolute;right:-7px;top:50%;width:11px;height:11px;margin-top:-6px;background:#1d1a15;border-right:1.5px solid #f5c400;border-top:1.5px solid #f5c400;transform:rotate(45deg)}
.vz-publishflow .pf-mono{width:30px;height:30px;border:1.5px solid #f5c400;border-radius:7px;display:grid;place-items:center;flex:none;margin-left:4px}
.vz-publishflow .pf-mono::before{content:'';width:9px;height:9px;border-right:2px solid #f5c400;border-bottom:2px solid #f5c400;transform:translateX(-2px) rotate(-45deg)}
.vz-publishflow .pf-still .pf-card,.vz-publishflow .pf-still .pf-cap,.vz-publishflow .pf-still .pf-lines path,.vz-publishflow .pf-still .pf-lines polygon{transition:none}
`;
  function ensureStyle() {
    if (document.getElementById('viz-' + NAME)) return;
    const s = document.createElement('style'); s.id = 'viz-' + NAME; s.textContent = CSS; document.head.appendChild(s);
  }
  const POS = [[0, 0], [CW + GX, 0], [0, CH + GY], [CW + GX, CH + GY]];
  function linesSvg() {               // ①→② 横，②→③ 折下去再向左（Z 字），③→④ 横；箭头在终点
    const xa = CW, xb = CW + GX, y1 = CH / 2, y2 = CH + GY / 2, y3 = CH + GY + CH / 2, cx2 = CW + GX + CW / 2, cx3 = CW / 2, a = 8;
    const right = (x, y) => `${x},${y - 5} ${x + a},${y} ${x},${y + 5}`, down = (x, y) => `${x - 5},${y} ${x},${y + a} ${x + 5},${y}`;
    return `<svg class="pf-lines" viewBox="0 0 ${W} ${H}" aria-hidden="true">` +
      `<g class="pf-c"><path d="M${xa} ${y1}H${xb - a}"/><polygon points="${right(xb - a, y1)}"/></g>` +
      `<g class="pf-c"><path d="M${cx2} ${CH}V${y2}H${cx3}V${CH + GY - a}"/><polygon points="${down(cx3, CH + GY - a)}"/></g>` +
      `<g class="pf-c"><path d="M${xa} ${y3}H${xb - a}"/><polygon points="${right(xb - a, y3)}"/></g></svg>`;
  }
  const CLOUD = '<svg viewBox="0 0 96 70" width="88" height="64" aria-hidden="true"><path d="M27 60H72A16 16 0 0 0 72 28A23 23 0 0 0 27 28A16 16 0 0 0 27 60Z" fill="#1d1a15" stroke="#bdb7aa" stroke-width="2.5" stroke-linejoin="round"/><path d="M50 54V33M40 43l10-10 10 10" fill="none" stroke="#f5c400" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const PERSON = '<svg viewBox="0 0 64 74" width="64" height="74" aria-hidden="true"><circle cx="32" cy="19" r="13" fill="#1d1a15" stroke="#bdb7aa" stroke-width="2.5"/><path d="M7 70c0-16 11-27 25-27s25 11 25 27" fill="#1d1a15" stroke="#bdb7aa" stroke-width="2.5" stroke-linecap="round"/></svg>';
  const OK = '<svg viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="8" fill="none" stroke="#7cd992" stroke-width="1.6"/><path d="M5 9.3l2.8 2.7L13 6.5" fill="none" stroke="#7cd992" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const NO = '<svg viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="8" fill="none" stroke="#ff6a3d" stroke-width="1.6"/><path d="M6 6l6 6M12 6l-6 6" fill="none" stroke="#ff6a3d" stroke-width="2" stroke-linecap="round"/></svg>';
  function phoneKeys() {              // 手机屏幕里的一排小琴键：6 白 4 黑
    const w = 52, h = 60, n = 6, g = 1, kw = (w - g * (n - 1)) / n, bw = 4.6, bh = 34; let s = `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">`;
    for (let i = 0; i < n; i++) s += `<rect x="${(i * (kw + g)).toFixed(2)}" y="0" width="${kw.toFixed(2)}" height="${h}" rx="1.5" fill="${i === 2 ? '#ffd84a' : '#f3efe6'}"/>`;
    [0, 1, 3, 4].forEach((i) => { s += `<rect x="${((i + 1) * (kw + g) - g / 2 - bw / 2).toFixed(2)}" y="0" width="${bw}" height="${bh}" rx="1" fill="#0d0c0a"/>`; });
    return s + '</svg>';
  }
  function qrSvg() {                  // 二维码风格的格子：21×21（真二维码最小的版本），三个角是金色定位框（7 格 + 一圈留白），第 7 行 / 列是定时线，其余固定的伪随机点
    const n = 21, u = 5, size = n * u; let seed = 20261128; const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
    const finder = (x, y) => (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
    const cell = (x, y, c) => `<rect x="${x * u}" y="${y * u}" width="${u}" height="${u}" fill="${c}"/>`;
    let s = `<svg class="pf-qr" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" shape-rendering="crispEdges" aria-hidden="true">`;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      if (finder(x, y)) continue;
      if (x === 6 || y === 6) { if ((x + y) % 2 === 0) s += cell(x, y, '#f3efe6'); continue; }
      if (rnd() < .48) s += cell(x, y, '#f3efe6');
    }
    [[0, 0], [n - 7, 0], [0, n - 7]].forEach(([x, y]) => { s += `<rect x="${x * u + u / 2}" y="${y * u + u / 2}" width="${6 * u}" height="${6 * u}" fill="none" stroke="#f5c400" stroke-width="${u}"/><rect x="${(x + 2) * u}" y="${(y + 2) * u}" width="${3 * u}" height="${3 * u}" fill="#f5c400"/>`; });
    return s + '</svg>';
  }
  function checkRows(ctx) {           // 勾选表三行：能拿到第三步验收表（check 页）的第一层就用它的原话，拿不到就画横条
    let names = null;
    try { const pages = ctx && ctx.deck && ctx.deck.pages; const ck = pages && pages.find((p) => p.type === 'check' && p.layers && p.layers[0] && p.layers[0].items); if (ck) { const it = ck.layers[0].items; if (it.length >= 3) names = [it[0][0], it[1][0], it[it.length - 1][0]]; } } catch (e) { }
    return [OK, OK, NO].map((ic, i) => `<li>${ic}${names ? esc(names[i]) : '<span></span>'}</li>`).join('');
  }
  function pics(ctx) {
    return [
      `${CLOUD}<div class="pf-link"><i>https://</i><b>xxx</b>.vercel.app</div>`,
      `<div class="pf-phone"><i></i><em></em>${phoneKeys()}</div>${qrSvg()}`,
      `${PERSON}<ul class="pf-list">${checkRows(ctx)}</ul>`,
      `<div class="pf-bubble">位置<i>+</i>现状<i>+</i>期望<i>+</i>原因</div><span class="pf-mono" title="Codex"></span>`
    ];
  }

  function mount(el, ctx) {
    ensureStyle();
    const page = (ctx && ctx.page) || {}, steps = Array.isArray(page.doSteps) ? page.doSteps.slice(0, 4) : [];
    const PLAY_AT = ((page.teach && page.teach.length) || 0) + 1;
    el.classList.add('vz-' + NAME);
    const P = pics(ctx);
    el.innerHTML = `<div class="pf-stage">${linesSvg()}${steps.map((s, i) => `<div class="pf-card" style="left:${POS[i][0]}px;top:${POS[i][1]}px"><div class="pf-cap"><b>0${i + 1}</b><span>${wbr(s)}</span></div><div class="pf-pic">${P[i] || ''}</div></div>`).join('')}</div>`;
    const stage = el.querySelector('.pf-stage'), cards = Array.prototype.slice.call(el.querySelectorAll('.pf-card')), cons = Array.prototype.slice.call(el.querySelectorAll('.pf-c'));
    const timers = new Set(); let state = 'idle', armed = false, settle = 0, ro = null;
    const T = (ms, fn) => { const id = setTimeout(() => { timers.delete(id); fn(); }, ms); timers.add(id); };
    const stopAll = () => { timers.forEach((id) => clearTimeout(id)); timers.clear(); };
    function light(i) { cards[i].classList.add('on'); for (let j = 0; j < i; j++) cards[j].classList.add('was'); if (i > 0 && cons[i - 1]) cons[i - 1].classList.add('on'); }
    function reset() { stopAll(); cards.forEach((c) => c.classList.remove('on', 'was')); cons.forEach((c) => c.classList.remove('on')); }
    function play() { reset(); state = 'playing'; cards.forEach((c, i) => T(i * STAGGER, () => { light(i); if (i === cards.length - 1) state = 'done'; })); }
    function finish() { armed = false; reset(); stage.classList.add('pf-still'); cards.forEach((c, i) => light(i)); void stage.offsetWidth; state = 'done'; T(80, () => stage.classList.remove('pf-still')); }
    function arm() { if (el.clientWidth > 80) T(650, play); else armed = true; }
    function onSize() {
      const w = el.clientWidth; if (!w) return;
      clearTimeout(settle); settle = setTimeout(() => { const k = Math.min(1, el.clientWidth / W); stage.style.transform = k < .999 ? `scale(${k.toFixed(4)})` : ''; }, 160);
      if (armed) { armed = false; T(650, play); }
    }
    if (window.ResizeObserver) { ro = new ResizeObserver(onSize); ro.observe(el); } else onSize();
    return {
      step(v, instant) {
        if (v === PLAY_AT) { if (instant) finish(); else arm(); }
        else if (v > PLAY_AT && state !== 'done') finish();   // 老师已经讲到「做完会看到」，还没亮完的直接全亮
      },
      resize() { onSize(); },
      destroy() { stopAll(); clearTimeout(settle); if (ro) ro.disconnect(); el.innerHTML = ''; el.classList.remove('vz-' + NAME); }
    };
  }
  window.VIZ = window.VIZ || {};
  window.VIZ[NAME] = { mount };
})();
