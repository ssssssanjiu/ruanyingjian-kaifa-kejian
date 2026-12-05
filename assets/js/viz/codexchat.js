/* codexchat：像 Codex 对话窗的小样机，放在第 7、8 页「再做」那一栏（约 790×430）。
   v = teach.length + 1 时开播：把 page.prompt 一字一字打进输入框（约 25ms 一字，【】里的词金色）→ 发送 →
   第 7 页（page.chat.ask）：依次两句反问，再出三张方案小卡，page.chat.pick 那张金色描边标「选它」；
   第 8 页（page.chat.reply）：一句回复 + 文件卡 → 双击 → 迷你浏览器里一排琴键，一个键按下去。
   instant 直接到终态；标题栏右边有「重播」。容器挂载时宽 0，用 ResizeObserver 等有宽度后再开播。 */
(function () {
  'use strict';
  const NAME = 'codexchat', W = 790, H = 430, CHAR_MS = 25, LINE_GAP = 280;
  const EASE = 'cubic-bezier(.16,1,.3,1)';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const wbr = (s) => esc(s).replace(/([：，、；。？！])/g, '$1<wbr>');   // 只在标点后换行，别把「验收表」拆开
  const CSS = `
.vz-codexchat{font-family:var(--k-cjk);color:#f3efe6;line-height:1.45}
.vz-codexchat .cc-stage{position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform-origin:0 0}
.vz-codexchat .cc-win{position:absolute;inset:0;background:#15130f;border:2px solid #f5c400;border-radius:10px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.5),0 0 50px rgba(245,196,0,.14)}
.vz-codexchat .cc-bar{position:relative;height:36px;display:flex;align-items:center;gap:7px;padding:0 14px;background:#1d1a15;border-bottom:1px solid #2a2722}
.vz-codexchat .cc-bar>i{width:10px;height:10px;border-radius:50%;background:#3a362f}
.vz-codexchat .cc-title{position:absolute;left:0;right:0;text-align:center;font-size:18px;letter-spacing:.04em;color:#bdb7aa;pointer-events:none}
.vz-codexchat .cc-replay{margin-left:auto;position:relative;z-index:1;font-size:18px;line-height:1;color:#7d786e;border:1px solid #3a362f;border-radius:999px;padding:3px 10px;transition:color .25s,border-color .25s}
.vz-codexchat .cc-replay:hover{color:#f5c400;border-color:#f5c400}
.vz-codexchat .cc-body{position:absolute;left:0;right:0;top:36px;bottom:0;padding:12px 18px;display:flex;flex-direction:column;gap:8px;overflow:hidden}
.vz-codexchat .cc-input{position:relative;flex:none;background:#0d0c0a;border:1px solid #3a362f;border-radius:8px;padding:11px 68px 11px 16px;transition:border-color .4s,box-shadow .4s}
.vz-codexchat .cc-input.on{border-color:rgba(245,196,0,.6);box-shadow:0 0 0 1px rgba(245,196,0,.14)}
.vz-codexchat .cc-input.sent{border-color:#2a2722}
.vz-codexchat .cc-hint{position:absolute;left:16px;top:11px;font-size:22px;color:#7d786e;transition:opacity .3s}
.vz-codexchat .cc-input.on .cc-hint,.vz-codexchat .cc-input.sent .cc-hint{opacity:0}
.vz-codexchat .cc-text{position:relative;font-size:22px;min-height:32px}
.vz-codexchat .cc-text p{margin:0;white-space:pre-wrap;word-break:break-word}
.vz-codexchat .cc-ghost{visibility:hidden}
.vz-codexchat .cc-live{position:absolute;inset:0}
.vz-codexchat .cc-text .g{color:#ffd84a;font-weight:600}
.vz-codexchat .cc-caret{display:inline-block;width:2px;height:1em;background:#f5c400;vertical-align:-.12em;margin-left:1px;animation:cc-blink 1s steps(1) infinite}
@keyframes cc-blink{50%{opacity:0}}
.vz-codexchat .cc-send{position:absolute;right:10px;bottom:9px;width:36px;height:36px;border-radius:50%;background:#2a2722;color:#7d786e;display:grid;place-items:center;transition:background .3s,color .3s}
.vz-codexchat .cc-send svg{width:18px;height:18px;display:block}
.vz-codexchat .cc-send.go{background:#f5c400;color:#0d0c0a}
.vz-codexchat .cc-send.pulse{animation:cc-pulse .5s ${EASE}}
@keyframes cc-pulse{30%{transform:scale(1.18)}}
.vz-codexchat .cc-reply{display:flex;flex-direction:column;gap:8px;min-height:0}
.vz-codexchat .cc-who{display:flex;align-items:center;gap:8px;font-size:18px;line-height:1.2;letter-spacing:.08em;font-weight:600;color:#f5c400}
.vz-codexchat .cc-who i,.vz-codexchat .cc-mono{width:20px;height:20px;border:1.5px solid #f5c400;border-radius:5px;display:grid;place-items:center;flex:none}
.vz-codexchat .cc-who i::before,.vz-codexchat .cc-mono::before{content:'';width:6px;height:6px;border-right:2px solid #f5c400;border-bottom:2px solid #f5c400;transform:translateX(-1px) rotate(-45deg)}
.vz-codexchat .cc-r{opacity:0;transform:translateY(10px);transition:opacity .55s ${EASE},transform .55s ${EASE}}
.vz-codexchat .cc-r.in{opacity:1;transform:none}
.vz-codexchat .cc-bub{align-self:flex-start;max-width:100%;background:#1d1a15;border:1px solid #2a2722;border-radius:10px 10px 10px 3px;padding:8px 16px;font-size:22px}
.vz-codexchat .cc-plans{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.vz-codexchat .cc-plan{position:relative;background:#15130f;border:1px solid #3a362f;border-radius:8px;padding:9px 14px;font-size:22px;line-height:1.4;color:#bdb7aa;word-break:keep-all;overflow-wrap:anywhere;transition:border-color .5s,color .5s,box-shadow .5s,opacity .55s ${EASE},transform .55s ${EASE}}
.vz-codexchat .cc-plan.pick{border-color:#f5c400;color:#f3efe6;box-shadow:0 0 22px rgba(245,196,0,.22)}
.vz-codexchat .cc-tag{position:absolute;right:-6px;top:-13px;background:#f5c400;color:#0d0c0a;font-size:18px;line-height:1.3;font-weight:700;letter-spacing:.06em;padding:1px 10px;border-radius:999px;opacity:0;transform:scale(.6);transition:opacity .4s ${EASE},transform .4s ${EASE}}
.vz-codexchat .cc-plan.pick .cc-tag{opacity:1;transform:none}
.vz-codexchat .cc-row{display:flex;align-items:center;gap:12px;min-width:0}
.vz-codexchat .cc-file{flex:none;display:flex;align-items:center;gap:12px;background:#1d1a15;border:1px solid #2a2722;border-radius:8px;padding:10px 16px 10px 14px}
.vz-codexchat .cc-file svg{width:38px;height:46px;display:block;flex:none}
.vz-codexchat .cc-file b{display:block;font-size:22px;line-height:1.3;font-weight:600;color:#f3efe6;white-space:nowrap}
.vz-codexchat .cc-file small{display:block;font-size:19px;line-height:1.3;color:#f5c400;font-family:var(--k-latin);letter-spacing:.02em}
.vz-codexchat .cc-dbl{flex:none;display:flex;flex-direction:column;align-items:center;gap:2px;color:#7d786e;font-size:19px;line-height:1.3;letter-spacing:.06em}
.vz-codexchat .cc-dbl svg{width:34px;height:14px;display:block}
.vz-codexchat .cc-brw{flex:1;min-width:0;height:206px;background:#0d0c0a;border:1px solid #3a362f;border-radius:8px;overflow:hidden;display:flex;flex-direction:column}
.vz-codexchat .cc-brw-bar{flex:none;height:32px;display:flex;align-items:center;gap:6px;padding:0 10px;background:#1d1a15;border-bottom:1px solid #2a2722}
.vz-codexchat .cc-brw-bar i{width:8px;height:8px;border-radius:50%;background:#3a362f;flex:none}
.vz-codexchat .cc-brw-bar span{margin-left:6px;flex:1;min-width:0;height:24px;line-height:24px;font-size:18px;color:#7d786e;background:#15130f;border-radius:4px;padding:0 10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.vz-codexchat .cc-ifr{position:relative;flex:1;min-height:0;overflow:hidden;background:#fff}
.vz-codexchat .cc-ifr iframe{position:absolute;left:0;top:0;width:200%;height:200%;border:0;transform:scale(.5);transform-origin:0 0;background:#fff;display:block}
.vz-codexchat .cc-zoom{flex:none;margin-left:8px;height:22px;padding:0 10px;border-radius:999px;border:1px solid #3a362f;background:#0d0c0a;color:#bdb7aa;font:inherit;font-size:17px;line-height:1;cursor:pointer;transition:color .25s,border-color .25s}
.vz-codexchat .cc-zoom:hover{color:#f3efe6;border-color:#f5c400}
.vz-codexchat .cc-kb{position:relative;flex:1;min-height:0;display:flex;gap:3px;padding:10px 10px 8px}
.vz-codexchat .cc-key{position:relative;flex:1;min-width:0;background:#f3efe6;border-radius:4px;transition:background .25s,box-shadow .25s}
.vz-codexchat .cc-key b{position:absolute;left:0;right:0;bottom:9px;text-align:center;font-family:var(--k-latin);font-size:20px;line-height:1;font-weight:500;color:#7d786e;transition:color .25s}
.vz-codexchat .cc-key.down{background:#ffd84a;box-shadow:0 0 12px rgba(245,196,0,.65)}
.vz-codexchat .cc-key.down b{color:#0d0c0a}
.vz-codexchat .cc-bk{position:absolute;top:10px;height:calc((100% - 18px) * .58);background:#0d0c0a;border:1px solid #3a362f;border-top:0;border-radius:0 0 3px 3px}
.vz-codexchat .cc-still .cc-r,.vz-codexchat .cc-still .cc-plan,.vz-codexchat .cc-still .cc-tag,.vz-codexchat .cc-still .cc-input,.vz-codexchat .cc-still .cc-send,.vz-codexchat .cc-still .cc-hint,.vz-codexchat .cc-still .cc-key,.vz-codexchat .cc-still .cc-key b{transition:none;animation:none}
`;
  const SEND_SVG = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 16V4M4.5 9.5 10 4l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const FILE_SVG = '<svg viewBox="0 0 38 46" aria-hidden="true"><path d="M3 1.5h22l10 10v33H3z" fill="#15130f" stroke="#bdb7aa" stroke-width="2" stroke-linejoin="round"/><path d="M25 1.5v10h10" fill="none" stroke="#bdb7aa" stroke-width="2" stroke-linejoin="round"/><path d="M11 23h16M11 30h16M11 37h9" fill="none" stroke="#f5c400" stroke-width="2" stroke-linecap="round"/></svg>';
  const ARROW_SVG = '<svg viewBox="0 0 34 14" aria-hidden="true"><path d="M1 7h29M24 1.5 31 7l-7 5.5" fill="none" stroke="#7d786e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const KEYS = ['A', 'S', 'D', 'F', 'G', 'H', 'J'];
  function ensureStyle() {
    if (document.getElementById('viz-' + NAME)) return;
    const s = document.createElement('style'); s.id = 'viz-' + NAME; s.textContent = CSS; document.head.appendChild(s);
  }
  // 「我想做【什么】」→ [{t:'我想做',g:false},{t:'【什么】',g:true}]
  function segs(line) {
    const out = [], re = /【[^】]*】/g; let i = 0, m; line = String(line == null ? '' : line);
    while ((m = re.exec(line))) { if (m.index > i) out.push({ t: line.slice(i, m.index), g: false }); out.push({ t: m[0], g: true }); i = m.index + m[0].length; }
    if (i < line.length) out.push({ t: line.slice(i), g: false });
    return out;
  }
  // 迷你浏览器里的一排琴键：7 白 5 黑，白键上写电脑键名。白键 flex 铺满浏览器宽度（宽度随文件卡变，不能写死），黑键按 calc 骑在白键缝上
  function keyboardHtml() {
    const kw = '((100% - 38px) / 7)';                         // 白键宽：左右各 10px 内边距、6 条 3px 缝
    let s = '<div class="cc-kb" aria-hidden="true">';
    KEYS.forEach((k, i) => { s += `<span class="cc-key" data-k="${i}"><b>${k}</b></span>`; });
    [0, 1, 3, 4, 5].forEach((i) => { s += `<span class="cc-bk" style="width:calc(${kw} * .56);left:calc(10px + ${i + 1} * (${kw} + 3px) - 1.5px - ${kw} * .28)"></span>`; });
    return s + '</div>';
  }

  function mount(el, ctx) {
    ensureStyle();
    const page = (ctx && ctx.page) || {}, chat = page.chat || {}, lines = Array.isArray(page.prompt) ? page.prompt : (page.prompt ? [page.prompt] : []);
    const PLAY_AT = ((page.teach && page.teach.length) || 0) + 1;
    const isAsk = Array.isArray(chat.ask) && chat.ask.length > 0;
    el.classList.add('vz-' + NAME);

    let replyHtml = '';
    if (isAsk) {
      const plans = Array.isArray(chat.plan) ? chat.plan : [], pick = Number.isInteger(chat.pick) ? chat.pick : -1;
      replyHtml = `<div class="cc-who cc-r"><i></i>Codex</div>${chat.ask.map((a) => `<div class="cc-bub cc-r">${esc(a)}</div>`).join('')}${plans.length ? `<div class="cc-plans">${plans.map((p, i) => `<div class="cc-plan cc-r"${i === pick ? ' data-pick="1"' : ''}>${wbr(p)}<span class="cc-tag">选它</span></div>`).join('')}</div>` : ''}`;
    } else {
      const file = String(chat.file || '桌面键盘试音盒.html'), dot = file.lastIndexOf('.');
      const base = dot > 0 ? file.slice(0, dot) : file, ext = dot > 0 ? file.slice(dot) : '';
      replyHtml = `<div class="cc-who cc-r"><i></i>Codex</div>${chat.reply ? `<div class="cc-bub cc-r">${esc(chat.reply)}</div>` : ''}<div class="cc-row"><div class="cc-file cc-r">${FILE_SVG}<div><b>${esc(base)}</b>${ext ? `<small>${esc(ext)}</small>` : ''}</div></div><div class="cc-dbl cc-r">${ARROW_SVG}<span>双击</span></div><div class="cc-brw cc-r"><div class="cc-brw-bar"><i></i><i></i><i></i><span>${esc(file)}</span>${chat.src ? '<button class="cc-zoom" type="button">放大试玩</button>' : ''}</div>${chat.src ? `<div class="cc-ifr"><iframe src="${esc(chat.src)}" title=""></iframe></div>` : keyboardHtml()}</div></div>`;
    }
    const ghost = lines.map((l) => `<p>${segs(l).map((s) => `<span${s.g ? ' class="g"' : ''}>${esc(s.t)}</span>`).join('')}</p>`).join('');
    const live = lines.map((l) => `<p>${segs(l).map((s) => `<span${s.g ? ' class="g"' : ''}></span>`).join('')}</p>`).join('');
    el.innerHTML = `<div class="cc-stage"><div class="cc-win"><div class="cc-bar"><i></i><i></i><i></i><span class="cc-title">Codex · 桌面键盘试音盒</span><button class="cc-replay" type="button" title="再播一遍">重播</button></div><div class="cc-body"><div class="cc-input"><span class="cc-hint">在这里直接说…</span><div class="cc-text"><div class="cc-ghost">${ghost}</div><div class="cc-live">${live}</div></div><i class="cc-send">${SEND_SVG}</i></div><div class="cc-reply">${replyHtml}</div></div></div></div>`;

    const $ = (s) => el.querySelector(s), $$ = (s) => Array.prototype.slice.call(el.querySelectorAll(s));
    const stage = $('.cc-stage'), input = $('.cc-input'), send = $('.cc-send'), replay = $('.cc-replay');
    const spans = Array.prototype.map.call($('.cc-live').children, (p) => Array.prototype.slice.call(p.children));
    const chars = [], times = []; let t = 0;
    lines.forEach((l, i) => { segs(l).forEach((s, j) => { Array.from(s.t).forEach((ch) => { chars.push({ i, j, ch }); t += CHAR_MS; times.push(t); }); }); t += LINE_GAP; });
    const total = chars.length;
    const caret = document.createElement('i'); caret.className = 'cc-caret';

    const timers = new Set(); let raf = 0, state = 'idle', armed = false, settle = 0, ro = null;
    const T = (ms, fn) => { const id = setTimeout(() => { timers.delete(id); fn(); }, ms); timers.add(id); };
    const stopAll = () => { timers.forEach((id) => clearTimeout(id)); timers.clear(); if (raf) cancelAnimationFrame(raf); raf = 0; };

    function reveal(k) {                       // 显示前 k 个字，光标跟在最后一个字后面
      const buf = spans.map((ps) => ps.map(() => ''));
      for (let n = 0; n < k; n++) { const c = chars[n]; buf[c.i][c.j] += c.ch; }
      spans.forEach((ps, i) => ps.forEach((sp, j) => { if (sp.textContent !== buf[i][j]) sp.textContent = buf[i][j]; }));
      if (k > 0) { const c = chars[k - 1]; spans[c.i][c.j].after(caret); } else if (spans[0] && spans[0][0]) spans[0][0].before(caret);
    }
    function clearState() {
      stopAll(); input.classList.remove('on', 'sent'); send.classList.remove('go', 'pulse');
      $$('.cc-r').forEach((e) => e.classList.remove('in')); $$('.cc-plan').forEach((e) => e.classList.remove('pick')); $$('.cc-key').forEach((e) => e.classList.remove('down'));
      reveal(0); caret.remove();
    }
    function finalState() {
      reveal(total); caret.remove(); input.classList.remove('on'); input.classList.add('sent'); send.classList.add('go');
      $$('.cc-r').forEach((e) => e.classList.add('in')); $$('.cc-plan[data-pick]').forEach((e) => e.classList.add('pick')); $$('.cc-key[data-k="2"]').forEach((e) => e.classList.add('down'));
    }
    function finish() {                        // instant：不动画，直接终态
      armed = false; clearState(); stage.classList.add('cc-still'); finalState(); void stage.offsetWidth; state = 'done';
      T(80, () => stage.classList.remove('cc-still'));
    }
    function afterTyping() {
      T(420, () => { send.classList.add('go', 'pulse'); input.classList.remove('on'); input.classList.add('sent'); caret.remove(); });
      const base = 420 + 520, show = (sel, ms) => T(ms, () => $$(sel).forEach((e) => e.classList.add('in')));
      if (isAsk) {
        show('.cc-who', base);
        const bubs = $$('.cc-bub'); bubs.forEach((b, i) => T(base + 60 + i * 900, () => b.classList.add('in')));
        const plans = $$('.cc-plan'), pt = base + 60 + bubs.length * 900;
        plans.forEach((p, i) => T(pt + i * 150, () => p.classList.add('in')));
        T(pt + plans.length * 150 + 700, () => { $$('.cc-plan[data-pick]').forEach((e) => e.classList.add('pick')); state = 'done'; });
      } else {
        show('.cc-who', base); show('.cc-bub', base + 60);
        show('.cc-file', base + 900); show('.cc-dbl', base + 1500); show('.cc-brw', base + 1750);
        T(base + 2500, () => { $$('.cc-key[data-k="2"]').forEach((e) => e.classList.add('down')); state = 'done'; });
      }
    }
    function play() {
      clearState(); state = 'playing'; input.classList.add('on'); reveal(0);
      if (!total) { afterTyping(); return; }
      const t0 = performance.now(); let last = -1;
      const tick = (now) => {
        const e = now - t0; let k = 0; while (k < total && times[k] <= e) k++;
        if (k !== last) { reveal(k); last = k; }
        if (k < total) raf = requestAnimationFrame(tick); else { raf = 0; afterTyping(); }
      };
      raf = requestAnimationFrame(tick);
    }
    function arm() { if (el.clientWidth > 80) T(720, play); else armed = true; }   // 「再做」栏推进来要 .7s，等它站稳再打字
    function onSize() {
      const w = el.clientWidth; if (!w) return;
      clearTimeout(settle); settle = setTimeout(() => { const k = Math.min(1, el.clientWidth / W); stage.style.transform = k < .999 ? `scale(${k.toFixed(4)})` : ''; }, 160);
      if (armed) { armed = false; T(720, play); }
    }
    if (window.ResizeObserver) { ro = new ResizeObserver(onSize); ro.observe(el); } else onSize();
    const onReplay = (e) => { e.stopPropagation(); replay.blur(); play(); };
    replay.addEventListener('click', onReplay);
    el.addEventListener('click', (e) => { if (!e.target.closest('.cc-zoom')) return; e.stopPropagation(); const dk = ctx && ctx.deck; if (dk && dk.openLightbox && chat.src) dk.openLightbox(chat.src, 'iframe'); });   // 真产品：整页打开来玩

    return {
      step(v, instant) {
        if (v === PLAY_AT) { if (instant) finish(); else arm(); }
        else if (v > PLAY_AT && state !== 'done') finish();   // 老师已经讲到「做完会看到」，还没播完的直接到终态
      },
      resize() { onSize(); },
      destroy() { stopAll(); clearTimeout(settle); if (ro) ro.disconnect(); replay.removeEventListener('click', onReplay); el.innerHTML = ''; el.classList.remove('vz-' + NAME); }
    };
  }
  window.VIZ = window.VIZ || {};
  window.VIZ[NAME] = { mount };
})();
