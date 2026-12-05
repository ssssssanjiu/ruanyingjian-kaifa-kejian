/* 沙漏计时：课上带做、验收、互测用。
   默认是右下角的小卡片（不挡课件、不抢翻页键），「放大」变成居中大沙漏（全屏层，空格 / R 才归它管）。
   接口：window.Hourglass = { open({ minutes, what, big }), close(), toggle() }
   地址里带 hour 时 deck.js 会调 open()；再带 big 直接开大模式；hgrun 自动开始；hgleft=秒 指定剩余（都是给截图自测用的）。
   关掉再开（比如 H 键按错了）：剩余时间还在、暂停着，点「继续」接着走；open 传了 minutes 才重设。
   到点响三声，「静音」可以关掉；AudioContext 只在用户点过 / 按过键之后才建。 */
(function () {
  'use strict';
  const CSS = `
  .hg{position:fixed;z-index:900;color:#f3efe6;font-family:var(--k-cjk,"PingFang SC","Hiragino Sans GB","Noto Sans SC",sans-serif);font-size:18px;line-height:1.3;user-select:none;-webkit-user-select:none}
  .hg *{box-sizing:border-box}
  .hg button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;line-height:1}
  .hg input{font:inherit;line-height:1}
  .hg input::-webkit-outer-spin-button,.hg input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}
  .hg input{-moz-appearance:textfield;appearance:textfield}
  .hg .hg-time{font-family:var(--k-disp,Anton,"Inter Tight",sans-serif);font-weight:400;letter-spacing:.03em;color:#f5c400;font-variant-numeric:tabular-nums;white-space:nowrap}
  .hg .hg-time.low{color:#ff6a3d}
  .hg .hg-glass{display:block}
  .hg .hg-gl{vector-effect:non-scaling-stroke}
  .hg .hg-fl{vector-effect:non-scaling-stroke;opacity:0;transition:opacity .3s}
  .hg.run .hg-fl{opacity:1;animation:hg-flow .55s linear infinite}
  @keyframes hg-flow{to{stroke-dashoffset:var(--p,-8px)}}
  .hg .hg-row{display:flex;align-items:center}
  .hg [data-m]{border:1px solid #3a362f;color:#f3efe6;background:#15130f;transition:border-color .15s,background .15s,color .15s}
  .hg [data-m]:hover{border-color:#7d786e}
  .hg [data-m].on{background:#f5c400;color:#0d0c0a;border-color:#f5c400;font-weight:700}
  .hg [data-a=start]{background:#f5c400;color:#0d0c0a;font-weight:700;border:1px solid #f5c400}
  .hg [data-a=start]:hover{background:#ffd84a;border-color:#ffd84a}
  .hg [data-a=reset],.hg [data-a=small],.hg.big [data-a=mute]{border:1px solid #3a362f;color:#f3efe6;background:#15130f}
  .hg [data-a=reset]:hover,.hg [data-a=small]:hover,.hg.big [data-a=mute]:hover{border-color:#7d786e}
  .hg [data-a=mute].off{color:#7d786e}
  .hg [data-i]{border:1px solid #3a362f;border-radius:8px;background:#0d0c0a;color:#f3efe6;text-align:center}
  .hg [data-i]::placeholder{color:#7d786e}
  .hg [data-i]:focus{outline:none;border-color:#f5c400}
  /* ---- 小模式：右下角卡片 ---- */
  .hg.small{right:24px;bottom:28px;width:380px;height:220px;background:#15130f;border:1px solid #3a362f;border-radius:14px;box-shadow:0 14px 40px rgba(0,0,0,.45);display:grid;grid-template-columns:118px minmax(0,1fr);grid-template-rows:30px minmax(0,1fr);column-gap:12px;padding:0 14px 12px 12px}
  .hg.small.pop{animation:hg-up .3s cubic-bezier(.16,1,.3,1)}
  @keyframes hg-up{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
  .hg.small.drag{box-shadow:0 22px 56px rgba(0,0,0,.6)}
  .hg.small.done{animation:hg-ring .9s ease-out 3}
  @keyframes hg-ring{0%,40%{border-color:#f5c400;box-shadow:0 0 0 3px rgba(245,196,0,.55),0 0 46px rgba(245,196,0,.4)}100%{border-color:#3a362f;box-shadow:0 14px 40px rgba(0,0,0,.45)}}
  .hg.small .hg-top{grid-column:1/-1;display:flex;align-items:center;gap:10px;margin:0 -14px 0 -12px;padding:0 6px 0 14px;cursor:grab;touch-action:none;border-radius:14px 14px 0 0}
  .hg.small .hg-glass{width:100%;height:100%;--p:-8px;cursor:grab;touch-action:none}
  .hg.small.drag .hg-top,.hg.small.drag .hg-glass{cursor:grabbing}
  .hg.small .hg-grip{width:10px;height:14px;flex:none;opacity:.9;background:radial-gradient(circle,#3a362f 1.5px,transparent 1.6px) 0 0/5px 5px}
  .hg.small .hg-top:hover .hg-grip{background-image:radial-gradient(circle,#7d786e 1.5px,transparent 1.6px)}
  .hg.small .hg-what{flex:1;min-width:0;color:#7d786e;font-size:18px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .hg.small .hg-what:empty{display:none}
  .hg.small .hg-tr{margin-left:auto;display:flex;gap:2px}
  .hg.small .hg-tr button{font-size:18px;color:#bdb7aa;padding:4px 8px;border-radius:6px}
  .hg.small .hg-tr button:hover{color:#f3efe6;background:#1d1a15}
  .hg.small .hg-tr [data-a=mute].off{color:#7d786e}
  .hg.small .hg-gl{stroke-width:1.5px}
  .hg.small .hg-fl{stroke-width:2.5px;stroke-dasharray:3 5}
  .hg.small .hg-side{display:flex;flex-direction:column;justify-content:space-between;min-width:0;padding-top:4px}
  .hg.small .hg-time{font-size:60px;line-height:1;margin-top:-2px}
  .hg.small .hg-what2,.hg.small .hg-hint,.hg.small .hg-x,.hg.small [data-a=small],.hg.small [data-m] i{display:none}
  .hg.small .hg-pre{justify-content:space-between}
  .hg.small [data-m]{width:32px;height:32px;border-radius:50%;font-size:18px;padding:0}
  .hg.small .hg-act{gap:6px}
  .hg.small [data-a=start]{height:34px;padding:0 16px;border-radius:999px;font-size:18px;min-width:68px}
  .hg.small [data-a=reset]{height:34px;padding:0 14px;border-radius:999px;font-size:18px}
  .hg.small [data-i]{height:34px;width:64px;font-size:18px;margin-left:auto}
  /* ---- 大模式：全屏层 ---- */
  .hg.big{inset:0;background:rgba(0,0,0,.86);display:grid;grid-template-columns:minmax(0,1fr) 460px;align-items:center;justify-items:center}
  .hg.big.pop{animation:hg-in .25s ease-out}
  @keyframes hg-in{from{opacity:0}to{opacity:1}}
  .hg.big.done{animation:hg-flash 1.2s ease-out 3}
  @keyframes hg-flash{0%{background:rgba(245,196,0,.55)}100%{background:rgba(0,0,0,.86)}}
  .hg.big .hg-top{display:none}
  .hg.big .hg-glass{width:min(46vh,420px);height:auto;filter:drop-shadow(0 20px 60px rgba(0,0,0,.6));--p:-11px}
  .hg.big .hg-gl{stroke-width:2px}
  .hg.big .hg-fl{stroke-width:3px;stroke-dasharray:4 7}
  .hg.big .hg-side{display:flex;flex-direction:column;gap:22px;padding:0 48px 0 0;width:100%}
  .hg.big .hg-time{font-size:132px;line-height:1;letter-spacing:.04em}
  .hg.big .hg-what2{font-size:22px;color:#bdb7aa;min-height:1.5em}
  .hg.big .hg-row{flex-wrap:wrap;gap:10px}
  .hg.big [data-m]{font-size:18px;padding:10px 18px;border-radius:999px}
  .hg.big [data-a=start]{font-size:24px;padding:14px 36px;border-radius:999px}
  .hg.big [data-a=reset],.hg.big [data-a=small],.hg.big [data-a=mute]{font-size:18px;padding:10px 18px;border-radius:999px}
  .hg.big [data-i]{font-size:18px;width:80px;padding:9px 12px}
  .hg.big .hg-hint{font-size:18px;color:#7d786e}
  .hg.big .hg-x{position:absolute;right:28px;top:68px;font-size:18px;color:#bdb7aa;background:#0d0c0a;border:1px solid #3a362f;border-radius:999px;padding:8px 16px}
  .hg.big .hg-x:hover{border-color:#7d786e;color:#f3efe6}
  @media (prefers-reduced-motion:reduce){.hg.run .hg-fl{animation:none;opacity:.7}}`;

  const PRESETS = [3, 5, 8, 10, 15, 20];
  const DEFAULT_WHAT = '给时间，看谁先完成';
  let root = null, mode = 'small', what = '', muted = false;
  let total = 300, left = 300, timer = null, lastTick = 0, ctxA = null, doneT = null, popT = null;
  let pos = null, ownOverlay = false;          // pos：小卡片被拖到哪了（没拖过就停在右下角）
  const $ = (s) => root.querySelector(s);

  /* 声音：浏览器规定 AudioContext 要在用户点击 / 按键里建或恢复，所以点卡片任何按钮、大模式按空格时都顺手建一下 */
  function armAudio() {
    if (muted) return;
    try { ctxA = ctxA || new (window.AudioContext || window.webkitAudioContext)(); if (ctxA.state === 'suspended') ctxA.resume(); } catch (e) { }
  }
  function beep(f, t, when) {
    try {
      const o = ctxA.createOscillator(), g = ctxA.createGain(), t0 = ctxA.currentTime + when;
      o.frequency.value = f; o.type = 'sine';
      g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(.25, t0 + .02); g.gain.exponentialRampToValueAtTime(.0001, t0 + t);
      o.connect(g).connect(ctxA.destination); o.start(t0); o.stop(t0 + t + .05);
    } catch (e) { }
  }
  function setMute(v) {
    muted = v;
    const b = root && $('[data-a=mute]'); if (!b) return;
    b.textContent = v ? '已静音' : '静音'; b.classList.toggle('off', v); b.setAttribute('aria-pressed', v ? 'true' : 'false');
    b.title = v ? '到点不响，点一下恢复提示音' : '到点响三声，点一下静音';
  }

  /* 沙漏：viewBox 300×460。上瓶 y 46–226，颈 226–236，下瓶 236–414。沙面用二次曲线：上面中间凹（往颈里漏），下面中间凸（堆成小丘）。
     沙子是金色底 + 右侧一层很淡的底色阴影（只用调色板里的颜色），看起来有点体积。 */
  const glass = () => `<svg class="hg-glass" viewBox="0 0 300 460" fill="none" aria-hidden="true">
    <defs>
      <clipPath id="hgTop"><path d="M58 46 H242 C244 120 186 186 158 226 Q150 234 142 226 C114 186 56 120 58 46 Z"/></clipPath>
      <clipPath id="hgBot"><path d="M142 236 Q150 228 158 236 C186 276 244 340 242 414 H58 C56 340 114 276 142 236 Z"/></clipPath>
      <linearGradient id="hgSand" x1="0" x2="1"><stop offset="0" stop-color="#ffd84a"/><stop offset=".5" stop-color="#f5c400"/></linearGradient>
      <linearGradient id="hgShade" x1="0" x2="1"><stop offset=".45" stop-color="#0d0c0a" stop-opacity="0"/><stop offset="1" stop-color="#0d0c0a" stop-opacity=".18"/></linearGradient>
    </defs>
    <rect x="34" y="20" width="232" height="26" rx="8" fill="#2a2722" stroke="#3a362f"/><rect x="34" y="414" width="232" height="26" rx="8" fill="#2a2722" stroke="#3a362f"/>
    <rect x="52" y="20" width="10" height="420" rx="4" fill="#1d1a15"/><rect x="238" y="20" width="10" height="420" rx="4" fill="#1d1a15"/>
    <path class="hg-gl" d="M58 46 H242 C244 120 186 186 158 226 Q150 234 142 226 C114 186 56 120 58 46 Z" fill="rgba(243,239,230,.04)" stroke="#7d786e"/>
    <path class="hg-gl" d="M142 236 Q150 228 158 236 C186 276 244 340 242 414 H58 C56 340 114 276 142 236 Z" fill="rgba(243,239,230,.04)" stroke="#7d786e"/>
    <g clip-path="url(#hgTop)"><path class="hg-st" d="" fill="url(#hgSand)"/><path class="hg-st2" d="" fill="url(#hgShade)"/></g>
    <g clip-path="url(#hgBot)"><path class="hg-sb" d="" fill="url(#hgSand)"/><path class="hg-sb2" d="" fill="url(#hgShade)"/></g>
    <path class="hg-gl" d="M76 64 C78 112 112 166 140 206" stroke="rgba(243,239,230,.22)" stroke-linecap="round"/><path class="hg-gl" d="M140 256 C112 296 78 350 76 398" stroke="rgba(243,239,230,.14)" stroke-linecap="round"/>
    <line class="hg-fl" x1="150" y1="230" x2="150" y2="406" stroke="#ffd84a" stroke-linecap="round"/>
  </svg>`;

  /* 显示用的秒数向上取整：开始那一秒还显示 5:00，最后一秒显示 0:01，真到 0 才是 0:00 */
  const fmtT = (s) => { s = Math.max(0, Math.ceil(s - 1e-6)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

  function draw() {
    if (!root) return;
    const f = total ? Math.max(0, Math.min(1, left / total)) : 0;     // 剩余比例
    const H = 174;
    const yt = 52 + H * (1 - f), dip = 10 * Math.min(1, f * 6);           // 上沙面 + 中间凹陷
    const dt = f <= 0 ? '' : `M40 ${yt.toFixed(1)} Q150 ${(yt + 2 * dip).toFixed(1)} 260 ${yt.toFixed(1)} V240 H40 Z`;
    $('.hg-st').setAttribute('d', dt); $('.hg-st2').setAttribute('d', dt);
    const yb = 410 - H * (1 - f), mound = 12 * Math.min(1, (1 - f) * 6);  // 下沙面 + 中间小丘
    const db = f >= 1 ? '' : `M40 ${yb.toFixed(1)} Q150 ${(yb - 2 * mound).toFixed(1)} 260 ${yb.toFixed(1)} V416 H40 Z`;
    $('.hg-sb').setAttribute('d', db); $('.hg-sb2').setAttribute('d', db);
    $('.hg-fl').setAttribute('y2', Math.max(240, yb - mound).toFixed(1));
    const t = $('.hg-time'); t.textContent = fmtT(left); t.classList.toggle('low', left <= 30);
    root.classList.toggle('run', !!timer);
    $('[data-a=start]').textContent = timer ? '暂停' : (left <= 0 || left >= total ? '开始' : '继续');
  }
  function tick() {
    const now = performance.now(), dt = (now - lastTick) / 1000; lastTick = now;
    left = Math.max(0, left - dt);
    if (left <= 0) { stop(); finish(); return; }
    draw();
  }
  function stop() { if (timer) clearInterval(timer); timer = null; }
  function start() {                                   // 开始 / 暂停 / 继续
    if (timer) { stop(); draw(); return; }
    if (left <= 0) left = total;
    lastTick = performance.now(); timer = setInterval(tick, 200); draw();
  }
  function finish() {
    draw();
    if (!muted) {
      if (!ctxA && navigator.userActivation && navigator.userActivation.hasBeenActive) armAudio();   // 本页点过 / 按过键才允许出声
      if (ctxA) { if (ctxA.state === 'suspended') ctxA.resume(); beep(880, .18, 0); beep(880, .18, .25); beep(1320, .5, .5); }
    }
    root.classList.remove('done'); void root.offsetWidth; root.classList.add('done');
    clearTimeout(doneT); doneT = setTimeout(() => root && root.classList.remove('done'), 3800);
  }
  function syncPick() {                                // 预设高亮跟着 total 走；不是预设的时长就显示在自定框里
    let hit = false;
    root.querySelectorAll('[data-m]').forEach((b) => { const on = +b.dataset.m * 60 === total; hit = hit || on; b.classList.toggle('on', on); });
    $('[data-i]').value = hit ? '' : String(Math.round(total / 60));
  }
  function setTotal(s) {
    total = s; left = s; stop(); syncPick();
    root.classList.remove('done'); draw();
  }

  /* ---- 模式 ---- */
  function setMode(m) {
    if (!root) return;
    mode = m;
    root.classList.toggle('small', m === 'small'); root.classList.toggle('big', m === 'big');
    const inp = $('[data-i]'), mu = $('[data-a=mute]');
    if (m === 'big') {
      $('.hg-pre').appendChild(inp); $('.hg-act').appendChild(mu);       // 大模式：自定输入跟在预设后面，静音在动作行末尾
      root.style.left = root.style.top = root.style.right = root.style.bottom = '';
      document.body.classList.add('overlay-open'); ownOverlay = true;
    } else {
      $('.hg-act').appendChild(inp); $('.hg-tr').prepend(mu);              // 小模式：自定输入放在动作行末尾，静音放在顶条
      if (ownOverlay) { document.body.classList.remove('overlay-open'); ownOverlay = false; }
      if (pos) place(pos.x, pos.y);
    }
    root.classList.add('pop'); clearTimeout(popT); popT = setTimeout(() => root && root.classList.remove('pop'), 400);   // 入场动画只放这一次，拖动 / 到点闪完都不会再重放
    draw();
  }
  function place(x, y) {
    const w = root.offsetWidth, h = root.offsetHeight;
    x = Math.max(8, Math.min(innerWidth - w - 8, x)); y = Math.max(8, Math.min(innerHeight - h - 8, y));
    pos = { x, y };
    root.style.left = x + 'px'; root.style.top = y + 'px'; root.style.right = 'auto'; root.style.bottom = 'auto';
  }
  function bindDrag() {                                // 小模式：按住顶条或左边的沙漏都能拖
    let on = false, sx = 0, sy = 0, ox = 0, oy = 0;
    root.addEventListener('pointerdown', (e) => {
      if (mode !== 'small' || e.button !== 0 || !e.target.closest('.hg-top,.hg-glass') || e.target.closest('button,input')) return;
      const r = root.getBoundingClientRect(); sx = e.clientX; sy = e.clientY; ox = r.left; oy = r.top; on = true;
      root.classList.add('drag'); try { root.setPointerCapture(e.pointerId); } catch (err) { } e.preventDefault();
    });
    root.addEventListener('pointermove', (e) => { if (on) place(ox + e.clientX - sx, oy + e.clientY - sy); });
    const end = () => { if (!on) return; on = false; root.classList.remove('drag'); };
    root.addEventListener('pointerup', end); root.addEventListener('pointercancel', end);
  }

  function open(opts) {
    opts = opts || {};
    const wantBig = opts.big != null ? !!opts.big : /\bbig\b/.test(location.search);
    if (typeof opts.what === 'string') what = opts.what;
    if (root) {                                        // 已经开着：不重置计时，只按要求换模式 / 换时长
      if (opts.minutes && !timer) setTotal(opts.minutes * 60);
      $('.hg-what').textContent = what; $('.hg-what').title = what; $('.hg-what2').textContent = what || DEFAULT_WHAT;
      if (wantBig && mode !== 'big') setMode('big');
      return;
    }
    if (!document.getElementById('hgCss')) { const st = document.createElement('style'); st.id = 'hgCss'; st.textContent = CSS; document.head.appendChild(st); }
    root = document.createElement('div'); root.className = 'hg'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', '沙漏计时');
    root.innerHTML = `
      <div class="hg-top" title="按住这里拖动"><span class="hg-grip" aria-hidden="true"></span><span class="hg-what"></span>
        <span class="hg-tr"><button data-a="mute">静音</button><button data-a="big" title="放大到全屏">放大</button><button data-a="close" title="关闭（Esc）">关闭</button></span></div>
      ${glass()}
      <div class="hg-side">
        <div class="hg-time">5:00</div>
        <div class="hg-what2"></div>
        <div class="hg-row hg-pre">${PRESETS.map((m) => `<button data-m="${m}" title="${m} 分钟"><b>${m}</b><i> 分钟</i></button>`).join('')}</div>
        <div class="hg-row hg-act"><button data-a="start">开始</button><button data-a="reset">重来</button><button data-a="small">缩小</button><input type="number" min="1" max="120" placeholder="自定" aria-label="自定分钟" title="自定分钟数，回车生效" data-i></div>
        <div class="hg-hint">空格 开始/暂停 · R 重来 · Esc 关闭</div>
      </div>
      <button class="hg-x" data-a="close">关闭</button>`;
    document.body.appendChild(root);
    $('.hg-what').textContent = what; $('.hg-what').title = what; $('.hg-what2').textContent = what || DEFAULT_WHAT;
    setMute(muted);
    root.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      const a = b.dataset.a;
      if (a === 'close') { close(); return; }
      if (b.dataset.m) setTotal(+b.dataset.m * 60);
      else if (a === 'start') start();
      else if (a === 'reset') setTotal(total);
      else if (a === 'big') setMode('big');
      else if (a === 'small') setMode('small');
      else if (a === 'mute') setMute(!muted);
      armAudio();
      b.blur();                                        // 点完就把焦点还回去：小模式下空格 / 方向键继续翻页，大模式下空格也不会再按到这个按钮
    });
    const inp = $('[data-i]');
    inp.addEventListener('change', (e) => {
      if (e.target.value.trim() === '') { syncPick(); return; }       // 清空不算数，保持原来的时长
      const v = Math.max(1, Math.min(120, Math.round(+e.target.value) || 1)); e.target.value = v; setTotal(v * 60);
    });
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.target.dispatchEvent(new Event('change')); e.target.blur(); } });
    bindDrag();
    setMode(wantBig ? 'big' : 'small');
    if (opts.minutes) setTotal(opts.minutes * 60);                     // 指定了时长：重设
    else if (left > 0 && left < total) { syncPick(); draw(); }          // 上次关掉时走了一半：剩余时间还在，暂停着
    else setTotal(total);                                               // 否则按上次用的时长重新开始（第一次是 5 分钟）
    const ql = /\bhgleft=(\d+)/.exec(location.search); if (ql) { left = Math.min(total, +ql[1]); draw(); }   // 截图用：指定剩余秒数
    if (/\bhgrun\b/.test(location.search)) start();                                                       // 截图用：自动开始
  }
  function close() {
    if (!root) return;
    stop(); clearTimeout(doneT); clearTimeout(popT);
    root.remove(); root = null;
    if (ownOverlay) { document.body.classList.remove('overlay-open'); ownOverlay = false; }
    if (ctxA) { try { ctxA.close(); } catch (e) { } ctxA = null; }
  }
  function toggle() { if (root) close(); else open(); }

  /* 键盘：Esc 两种模式都关（在自定输入框里按 Esc 只是退出输入）；空格 / R 只在大模式接管（小模式下这些键归课件翻页）。 */
  window.addEventListener('keydown', (e) => {
    if (!root || e.metaKey || e.ctrlKey || e.altKey) return;
    const inInput = (e.target.tagName || '').toLowerCase() === 'input';
    if (e.key === 'Escape') {
      if (inInput && root.contains(e.target)) { e.stopImmediatePropagation(); e.target.blur(); return; }
      if (mode === 'big' || !document.body.classList.contains('overlay-open')) { e.stopImmediatePropagation(); close(); }
      return;
    }
    if (mode !== 'big' || inInput) return;
    if (e.key === ' ') { e.preventDefault(); e.stopImmediatePropagation(); armAudio(); start(); }
    else if (e.key === 'r' || e.key === 'R') { e.stopImmediatePropagation(); setTotal(total); }
  }, true);
  window.addEventListener('resize', () => { if (root && mode === 'small' && pos) place(pos.x, pos.y); });

  window.Hourglass = { open, close, toggle };
})();
