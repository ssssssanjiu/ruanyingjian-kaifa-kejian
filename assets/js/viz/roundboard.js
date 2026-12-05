/* roundboard：第 17 / 21 页「两轮积分规则」下面的记分板（.vz-board，1408×440）。
   12 个组排成一排 12 根柱子。第一轮（page.mode = 'order'）做完一组点一组，卡上出现名次，再点一下撤销（后面的名次往前补）；
   第二轮（page.mode = 'score'）每张卡填 AI 打的分（0–100），回车 / 失焦后按分数从高到低自动重排（FLIP 滑过去，同分先填的在前）。
   1–4 名金、5–8 名米白、9–12 名橙红；底下一条三段「档位轨」用 page.tiers 的原话，step(v = 1..3) 时对应那一段亮起，instant 不动画。
   组名双击可改（存 localStorage roundboard.names，两页共用）；名次 / 分数分别存 roundboard.order / roundboard.score，刷新还在。
   「重来」要点两下（先变「确定重来？」）；12 组都有名次后「后 4 组 → 拉老虎机」可点，SlotBundle.open 把后四名的组名带过去。
   键盘只在卡片 / 输入框自己身上响应（回车、空格、Esc），不碰 window。
   调试、截图用：地址带 rbdemo=5 假装前 5 组已有名次 / 分数（不写进 localStorage）。 */
(function () {
  'use strict';
  const NAME = 'roundboard', W = 1408, H = 440, N = 12;
  const CW = 108, CG = 10, CH = 300, ROW_Y = 62, RAIL_Y = 376, RAIL_H = 46, SEG_W = 4 * CW + 3 * CG, ROW_W = N * CW + (N - 1) * CG;
  const KEY = { names: 'roundboard.names', order: 'roundboard.order', score: 'roundboard.score' };
  const DEF_NAMES = ['一组', '二组', '三组', '四组', '五组', '六组', '七组', '八组', '九组', '十组', '十一组', '十二组'];
  const DEF_TIERS = [['前 4 组', '+2 分'], ['中 4 组', '+1 分'], ['后 4 组', '不加分，有惩罚']];
  const PUNS = ['表情包模仿', '含水唱葫芦娃', '对自己的助教说土味情话'];
  const TIER_C = ['#f5c400', '#f3efe6', '#ff6a3d'];
  const DEMO_ORDER = [4, 1, 9, 6, 0, 11, 2, 7, 5, 10, 3, 8], DEMO_SCORE = [88, 92, 75, 92, 60, 81, 95, 70, 66, 84, 58, 77];
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const CSS = `
.vz-roundboard{font-family:var(--k-cjk);color:#f3efe6;line-height:1.3}
.vz-roundboard::before{content:'';position:absolute;left:0;right:0;bottom:0;height:220px;background:radial-gradient(ellipse at 50% 105%,rgba(245,196,0,.07),rgba(245,196,0,0) 65%);pointer-events:none}
.vz-roundboard .rb-stage{position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform-origin:0 0}
.vz-roundboard .rb-top{position:absolute;left:0;top:0;width:${W}px;height:52px;display:flex;align-items:center;justify-content:space-between}
.vz-roundboard .rb-stat{display:flex;align-items:baseline;gap:12px;padding-left:2px;font-size:22px;color:#bdb7aa}
.vz-roundboard .rb-stat b{font-family:var(--k-disp);font-weight:400;font-size:40px;line-height:1;letter-spacing:.03em;color:#f5c400;transition:color .3s}
.vz-roundboard .rb-stat.full b{color:#ffd84a;text-shadow:0 0 16px rgba(245,196,0,.45)}
.vz-roundboard .rb-stat i{font-style:normal;font-family:var(--k-disp);font-size:24px;letter-spacing:.03em;color:#7d786e}
.vz-roundboard .rb-act{display:flex;gap:12px}
.vz-roundboard .rb-act button{font-family:var(--k-cjk);font-size:21px;font-weight:600;line-height:1;padding:11px 20px;border:1px solid #3a362f;border-radius:999px;color:#bdb7aa;background:transparent;cursor:pointer;transition:color .3s,border-color .3s,background .3s,box-shadow .3s}
.vz-roundboard .rb-act button:hover{border-color:#7d786e;color:#f3efe6}
.vz-roundboard .rb-act button:focus-visible{outline:2px solid #f5c400;outline-offset:2px}
.vz-roundboard .rb-act .rb-reset.warn{border-color:#ff6a3d;color:#ff6a3d}
.vz-roundboard .rb-act .rb-slot{border-color:#f5c400;color:#0d0c0a;background:#f5c400;box-shadow:0 0 18px rgba(245,196,0,.35)}
.vz-roundboard .rb-act .rb-slot:hover{border-color:#ffd84a;background:#ffd84a;color:#0d0c0a}
.vz-roundboard .rb-act .rb-slot:disabled{border-color:#2a2722;color:#7d786e;background:transparent;box-shadow:none;cursor:not-allowed}
.vz-roundboard .rb-row{position:absolute;left:1px;top:${ROW_Y}px;width:${ROW_W}px;height:${CH}px;display:flex;gap:${CG}px}
.vz-roundboard .rb-card{position:relative;flex:none;width:${CW}px;height:${CH}px;display:flex;flex-direction:column;align-items:center;padding:12px 6px 16px;background:#15130f;border:1px solid #2a2722;border-top:4px solid #3a362f;border-radius:8px;user-select:none;-webkit-user-select:none;--c:#bdb7aa;transition:transform .55s cubic-bezier(.16,1,.3,1),border-color .4s,background .4s,box-shadow .4s,filter .3s}
.vz-roundboard[data-mode=order] .rb-card{cursor:pointer}
.vz-roundboard[data-mode=order] .rb-card:not(.done):hover{border-color:#7d786e;background:#1d1a15}
.vz-roundboard[data-mode=order] .rb-card.done:hover{filter:brightness(1.15)}
.vz-roundboard .rb-card:focus-visible{outline:2px solid #f5c400;outline-offset:3px}
.vz-roundboard .rb-card[data-tier="0"]{--c:#f5c400;border-color:rgba(245,196,0,.55);border-top-color:#f5c400;background:linear-gradient(180deg,rgba(245,196,0,.16),rgba(245,196,0,0) 60%) #15130f}
.vz-roundboard .rb-card[data-tier="1"]{--c:#f3efe6;border-color:rgba(243,239,230,.3);border-top-color:#f3efe6;background:linear-gradient(180deg,rgba(243,239,230,.09),rgba(243,239,230,0) 60%) #15130f}
.vz-roundboard .rb-card[data-tier="2"]{--c:#ff6a3d;border-color:rgba(255,106,61,.55);border-top-color:#ff6a3d;background:linear-gradient(180deg,rgba(255,106,61,.16),rgba(255,106,61,0) 60%) #15130f}
.vz-roundboard .rb-card.arm{border-color:#f5c400}
.vz-roundboard .rb-rank{width:100%;height:80px;display:grid;place-items:center}
.vz-roundboard .rb-rank b{display:none;font-family:var(--k-disp);font-weight:400;font-size:66px;line-height:1;letter-spacing:.02em;color:var(--c);transition:color .4s}
.vz-roundboard .rb-card[data-tier="0"] .rb-rank b{text-shadow:0 0 18px rgba(245,196,0,.5)}
.vz-roundboard .rb-rank i{width:18px;height:18px;border:2px solid #3a362f;border-radius:50%;transition:border-color .3s,box-shadow .3s}
.vz-roundboard[data-mode=order] .rb-card:hover .rb-rank i{border-color:#bdb7aa}
.vz-roundboard .rb-card.arm .rb-rank i{border-color:#f5c400;box-shadow:0 0 0 6px rgba(245,196,0,.18)}
.vz-roundboard .rb-card.done .rb-rank b{display:block}
.vz-roundboard .rb-card.done .rb-rank i{display:none}
.vz-roundboard .rb-tag{height:28px;margin-top:2px;padding:0 10px;border-radius:999px;font-size:20px;font-weight:600;line-height:28px;white-space:nowrap;color:var(--c);background:rgba(243,239,230,.06);opacity:0;transition:opacity .4s,background .4s}
.vz-roundboard .rb-card.done .rb-tag{opacity:1}
.vz-roundboard .rb-card[data-tier="0"] .rb-tag{background:rgba(245,196,0,.16)}
.vz-roundboard .rb-card[data-tier="2"] .rb-tag{background:rgba(255,106,61,.16)}
.vz-roundboard .rb-name{flex:1;width:100%;display:flex;align-items:center;justify-content:center;text-align:center;font-size:24px;font-weight:600;line-height:1.2;color:#f3efe6;word-break:break-all}
.vz-roundboard .rb-name span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.vz-roundboard .rb-name input{width:100%;font-family:var(--k-cjk);font-size:24px;font-weight:600;text-align:center;color:#f5c400;background:#0d0c0a;border:0;border-bottom:2px solid #f5c400;border-radius:0;padding:4px 0;outline:0}
.vz-roundboard .rb-in{width:100%;height:46px;margin-top:10px}
.vz-roundboard .rb-in input{width:100%;height:46px;font-family:var(--k-disp);font-size:32px;letter-spacing:.04em;text-align:center;color:#f3efe6;background:#0d0c0a;border:1px solid #3a362f;border-radius:6px;padding:0;outline:0;transition:border-color .3s,box-shadow .3s,color .4s}
.vz-roundboard .rb-in input::placeholder{color:#3a362f}
.vz-roundboard .rb-card:hover .rb-in input{border-color:#7d786e}
.vz-roundboard .rb-card .rb-in input:focus{border-color:#f5c400;box-shadow:0 0 0 3px rgba(245,196,0,.16)}
.vz-roundboard .rb-card.done .rb-in input{color:var(--c)}
.vz-roundboard .rb-rail{position:absolute;left:1px;top:${RAIL_Y}px;width:${ROW_W}px;height:${RAIL_H}px}
.vz-roundboard .rb-seg{position:absolute;top:0;height:100%;display:flex;align-items:flex-end;justify-content:space-between;padding:0 8px 2px;opacity:.35;transition:opacity .5s}
.vz-roundboard .rb-seg i{position:absolute;left:0;top:0;width:100%;height:3px;border-radius:2px;background:#2a2722}
.vz-roundboard .rb-seg i::after{content:'';position:absolute;inset:0;border-radius:2px;background:var(--c);transform:scaleX(0);transform-origin:0 50%;transition:transform .7s cubic-bezier(.16,1,.3,1),box-shadow .5s}
.vz-roundboard .rb-seg.on{opacity:1}
.vz-roundboard .rb-seg.was{opacity:.7}
.vz-roundboard .rb-seg.on i::after,.vz-roundboard .rb-seg.was i::after{transform:none}
.vz-roundboard .rb-seg.on i::after{box-shadow:0 0 12px var(--c)}
.vz-roundboard .rb-seg b{font-size:22px;font-weight:600;color:#f3efe6}
.vz-roundboard .rb-seg span{font-family:var(--k-disp);font-size:26px;letter-spacing:.04em;line-height:1;color:var(--c)}
.vz-roundboard .rb-seg.s2 span{font-family:var(--k-cjk);font-size:21px;font-weight:700}
.vz-roundboard .rb-still .rb-seg,.vz-roundboard .rb-still .rb-seg i::after,.vz-roundboard .rb-still .rb-card,.vz-roundboard .rb-still .rb-card *{transition:none}
@keyframes rb-hit{0%{box-shadow:0 0 0 0 rgba(245,196,0,.6)}100%{box-shadow:0 0 0 16px rgba(245,196,0,0)}}
.vz-roundboard .rb-card.hit{animation:rb-hit .7s cubic-bezier(.16,1,.3,1)}
@keyframes rb-pop{0%{transform:scale(1.5);opacity:0}100%{transform:none;opacity:1}}
.vz-roundboard .rb-card.pop .rb-rank b{animation:rb-pop .5s cubic-bezier(.16,1,.3,1)}
@keyframes rb-pulse{0%,100%{box-shadow:0 0 0 0 rgba(245,196,0,0)}35%{box-shadow:0 0 0 9px rgba(245,196,0,.3)}}
.vz-roundboard .rb-card.pulse{animation:rb-pulse 1s cubic-bezier(.16,1,.3,1)}
`;
  function ensureStyle() {
    if (document.getElementById('viz-' + NAME)) return;
    const s = document.createElement('style'); s.id = 'viz-' + NAME; s.textContent = CSS; document.head.appendChild(s);
  }
  const load = (k, fb) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? fb : v; } catch (e) { return fb; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  function loadNames() {
    const a = load(KEY.names, null), out = DEF_NAMES.slice();
    if (Array.isArray(a)) a.slice(0, N).forEach((s, i) => { s = String(s == null ? '' : s).trim(); if (s) out[i] = s.slice(0, 6); });
    return out;
  }
  function loadOrder() {              // 做完的组，按先后；坏数据丢掉
    const a = load(KEY.order, null), seen = new Set(), out = [];
    if (Array.isArray(a)) a.forEach((v) => { v = +v; if (Number.isInteger(v) && v >= 0 && v < N && !seen.has(v)) { seen.add(v); out.push(v); } });
    return out;
  }
  function loadScore() {              // 每组 null 或 { s: 分, at: 第几个填的 }
    const a = load(KEY.score, null), out = Array(N).fill(null); let seq = 0;
    if (Array.isArray(a)) a.slice(0, N).forEach((v, i) => { if (v && Number.isFinite(+v.s)) { const s = Math.max(0, Math.min(100, Math.round(+v.s))), at = Number.isFinite(+v.at) ? +v.at : 0; out[i] = { s, at }; seq = Math.max(seq, at); } });
    return { scores: out, seq };
  }
  const tagOf = (t) => { const s = String(t || ''); const m = /^[+＋]\s*\d+(?:\s*分)?/.exec(s); if (m) return m[0]; if (/惩罚/.test(s)) return '惩罚'; return s.slice(0, 4); };
  const tierOf = (rank) => (rank <= 4 ? 0 : rank <= 8 ? 1 : 2);

  function mount(el, ctx) {
    ensureStyle();
    const page = (ctx && ctx.page) || {};
    const mode = page.mode === 'score' ? 'score' : 'order';
    const tiers = (Array.isArray(page.tiers) && page.tiers.length >= 3 ? page.tiers : DEF_TIERS).slice(0, 3).map((t) => [String((t && t[0]) || ''), String((t && t[1]) || '')]);
    const roundOf = (/第[一二三四五六七八九十两\d]+轮/.exec(String(page.title || '')) || [])[0] || (mode === 'score' ? '第二轮' : '第一轮');
    const roundLabel = roundOf + ' · ' + tiers[2][0];
    const tags = tiers.map((t) => tagOf(t[1]));
    const demo = Math.min(N, +((/\brbdemo=(\d+)/.exec(location.search) || [])[1] || 0));

    el.classList.add('vz-' + NAME); el.dataset.mode = mode;
    el.innerHTML = `<div class="rb-stage">
      <div class="rb-top"><div class="rb-stat"><span>${mode === 'score' ? '已填' : '已完成'}</span><b>0</b><i>/ ${N}</i></div>
        <div class="rb-act"><button type="button" class="rb-reset">重来</button><button type="button" class="rb-slot" disabled>${esc(tiers[2][0])} → 拉老虎机</button></div></div>
      <div class="rb-row"></div>
      <div class="rb-rail">${tiers.map((t, i) => `<div class="rb-seg s${i}" style="left:${i * 4 * (CW + CG)}px;width:${SEG_W}px;--c:${TIER_C[i]}"><i></i><b>${esc(t[0])}</b><span>${esc(t[1])}</span></div>`).join('')}</div>
    </div>`;
    const stage = el.querySelector('.rb-stage'), row = el.querySelector('.rb-row'), stat = el.querySelector('.rb-stat'), statB = stat.querySelector('b');
    const resetBtn = el.querySelector('.rb-reset'), slotBtn = el.querySelector('.rb-slot'), segs = Array.prototype.slice.call(el.querySelectorAll('.rb-seg'));

    // 状态
    let names = loadNames(), done = [], scores = Array(N).fill(null), seq = 0;
    if (mode === 'order') done = loadOrder(); else { const s = loadScore(); scores = s.scores; seq = s.seq; }
    if (demo > 0) { if (mode === 'order') done = DEMO_ORDER.slice(0, demo); else for (let i = 0; i < demo; i++) scores[i] = { s: DEMO_SCORE[i], at: ++seq }; }

    const timers = new Set();
    const T = (ms, fn) => { const id = setTimeout(() => { timers.delete(id); fn(); }, ms); timers.add(id); return id; };
    const unT = (id) => { clearTimeout(id); timers.delete(id); };
    const hasSlot = () => !!(window.SlotBundle && typeof window.SlotBundle.open === 'function');

    // 12 张卡
    const cards = [], inputs = [], nameSpans = [];
    for (let i = 0; i < N; i++) {
      const c = document.createElement('div'); c.className = 'rb-card'; c.dataset.i = i;
      if (mode === 'order') { c.tabIndex = 0; c.setAttribute('role', 'button'); }
      c.innerHTML = `<div class="rb-rank"><b></b><i></i></div><div class="rb-tag"></div><div class="rb-name" title="双击改组名"><span></span></div>${mode === 'score' ? '<div class="rb-in"><input type="text" inputmode="numeric" maxlength="3" placeholder="–" autocomplete="off" spellcheck="false"></div>' : ''}`;
      row.appendChild(c); cards.push(c); nameSpans.push(c.querySelector('.rb-name span')); inputs.push(c.querySelector('.rb-in input'));
    }

    function ranked() {              // 有名次的组，下标按名次 1..n
      if (mode === 'order') return done.slice();
      return scores.map((v, i) => (v ? { i, s: v.s, at: v.at } : null)).filter(Boolean).sort((a, b) => b.s - a.s || a.at - b.at).map((x) => x.i);
    }
    function displayOrder(rk) { const rest = []; for (let i = 0; i < N; i++) if (rk.indexOf(i) < 0) rest.push(i); return rk.concat(rest); }
    function persist() { if (demo) return; if (mode === 'order') save(KEY.order, done); else save(KEY.score, scores); }
    function applyNames() { cards.forEach((c, i) => { nameSpans[i].textContent = names[i]; if (inputs[i]) inputs[i].setAttribute('aria-label', names[i] + ' 的分数'); }); }
    const restart = (c, cls) => { c.classList.remove(cls); void c.offsetWidth; c.classList.add(cls); };

    const prevDone = Array(N).fill(false);
    function render(anim) {
      const rk = ranked(), rankOf = Array(N).fill(0); rk.forEach((i, k) => { rankOf[i] = k + 1; });
      const flip = anim && mode === 'score';
      const k = flip ? (el.getBoundingClientRect().width / (el.offsetWidth || W)) || 1 : 1;    // 画布被整体缩放了，屏幕像素换回 CSS 像素
      const first = flip ? cards.map((c) => c.getBoundingClientRect()) : null;
      cards.forEach((c, i) => {
        const r = rankOf[i], isDone = r > 0;
        c.classList.toggle('done', isDone);
        if (isDone) { c.dataset.tier = tierOf(r); c.querySelector('.rb-rank b').textContent = r; c.querySelector('.rb-tag').textContent = tags[tierOf(r)]; }
        else delete c.dataset.tier;
        if (anim && isDone && !prevDone[i]) restart(c, 'pop');
        prevDone[i] = isDone;
        c.setAttribute('aria-label', `${names[i]}，${isDone ? '第 ' + r + ' 名' : mode === 'score' ? '还没填分' : '还没做完'}`);
        if (inputs[i] && document.activeElement !== inputs[i]) inputs[i].value = scores[i] ? String(scores[i].s) : '';
      });
      if (mode === 'score') {
        displayOrder(rk).forEach((i, pos) => { cards[i].style.order = pos; });
        if (first) {                   // FLIP：先记旧位置，换好顺序量新位置，反向挪回去再松手
          const moved = [];
          cards.forEach((c, i) => {
            const last = c.getBoundingClientRect(), dx = (first[i].left - last.left) / k, dy = (first[i].top - last.top) / k;
            if (Math.abs(dx) > .5 || Math.abs(dy) > .5) { c.style.transition = 'none'; c.style.transform = `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px)`; c.style.zIndex = dx > 0 ? 3 : 2; moved.push(c); }   // flex 的 order 也管画的先后，滑动的卡临时压在上面，往前冲的最上
          });
          if (moved.length) { void row.offsetWidth; moved.forEach((c) => { c.style.transition = ''; c.style.transform = ''; }); T(650, () => moved.forEach((c) => { c.style.zIndex = ''; })); }
        }
      }
      const n = rk.length; statB.textContent = n; stat.classList.toggle('full', n === N);
      slotBtn.disabled = !(n === N && hasSlot());
      slotBtn.title = !hasSlot() ? '老虎机脚本未加载' : n < N ? `${N} 组都有名次后才能拉` : `把${tiers[2][0]}送进老虎机`;
      persist();
    }

    // 第一轮：点卡 = 做完；再点 = 撤销。点下去先亮，240ms 后才记，给双击改名留余地；这期间点了别的卡就先把上一张记上
    let pend = 0, pendCard = null, pendRun = null, editing = false;
    function cancelPend() { if (pend) { unT(pend); pend = 0; } if (pendCard) pendCard.classList.remove('arm'); pendCard = null; pendRun = null; }
    function flushPend() { const run = pendRun; cancelPend(); if (run) run(); }
    function toggleDone(i, viaPointer) {
      const at = done.indexOf(i);
      if (at >= 0) done.splice(at, 1); else done.push(i);
      render(true); restart(cards[i], 'hit');
      if (viaPointer) cards[i].blur();   // 鼠标点完把焦点还回去，老师接着按 ↓ / 空格还是翻步骤
    }
    cards.forEach((c, i) => {
      c.addEventListener('click', (e) => {
        if (editing || e.target.closest('input')) return;
        if (mode === 'score') { if (inputs[i]) { inputs[i].focus(); inputs[i].select(); } return; }
        if (pendCard && pendCard !== c) flushPend();          // 连着点两张不同的卡：上一张立刻记上
        if (e.detail >= 2) { cancelPend(); return; }          // 同一张的第二下是双击，交给 dblclick 改名
        cancelPend(); c.classList.add('arm'); pendCard = c; pendRun = () => toggleDone(i, e.detail > 0);
        pend = T(240, flushPend);
      });
      c.addEventListener('dblclick', (e) => { if (e.target.closest('input')) return; e.preventDefault(); cancelPend(); startEdit(i); });
      c.addEventListener('keydown', (e) => {
        if (e.target !== c) return;                           // 输入框里的键它们自己管
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); if (mode === 'order' && !editing) toggleDone(i, false); }
      });
      c.addEventListener('animationend', (e) => { if (e.target === c) c.classList.remove('hit', 'pulse'); else if (e.animationName === 'rb-pop') c.classList.remove('pop'); });
    });

    // 双击改组名：变成输入框，回车 / 失焦保存，Esc 放弃；两页共用一套名字
    function startEdit(i) {
      if (editing) return; editing = true;
      const holder = nameSpans[i].parentNode, span = nameSpans[i];
      if (inputs[i] && document.activeElement === inputs[i]) inputs[i].blur();
      const inp = document.createElement('input'); inp.type = 'text'; inp.maxLength = 6; inp.value = names[i]; inp.setAttribute('aria-label', '组名'); inp.autocomplete = 'off';
      span.style.display = 'none'; holder.appendChild(inp); inp.focus(); inp.select();
      let closed = false;
      const finish = (ok) => {
        if (closed) return; closed = true; editing = false;
        if (ok) { const v = inp.value.trim().slice(0, 6); names[i] = v || DEF_NAMES[i]; if (!demo) save(KEY.names, names); }
        inp.remove(); span.style.display = ''; applyNames(); render(false);
      };
      inp.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); finish(true); } else if (e.key === 'Escape') { e.preventDefault(); finish(false); } });
      inp.addEventListener('blur', () => finish(true));
      ['click', 'dblclick', 'mousedown'].forEach((ev) => inp.addEventListener(ev, (e) => e.stopPropagation()));
    }

    // 第二轮：填分，回车 / 失焦提交并重排，回车后跳到下一张还没填的
    function commitScore(i) {
      const inp = inputs[i], v = inp.value.trim(); let changed = false;
      if (v === '') { if (scores[i]) { scores[i] = null; changed = true; } }
      else { const s = Math.max(0, Math.min(100, Math.round(+v))); if (!scores[i] || scores[i].s !== s) { scores[i] = { s, at: ++seq }; changed = true; } inp.value = String(s); }
      if (changed) { render(true); restart(cards[i], 'hit'); }
    }
    function focusNext(i) {
      const ord = displayOrder(ranked()), pos = ord.indexOf(i);
      for (let k = 1; k <= N; k++) { const j = ord[(pos + k) % N]; if (!scores[j]) { inputs[j].focus(); return; } }
      inputs[i].blur();
    }
    inputs.forEach((inp, i) => {
      if (!inp) return; let fresh = false;
      inp.addEventListener('input', () => { let v = inp.value.replace(/\D/g, ''); if (v.length > 1) v = v.replace(/^0+(?=\d)/, ''); if (+v > 100) v = '100'; if (v !== inp.value) inp.value = v; });
      inp.addEventListener('keydown', (e) => {
        e.stopPropagation();
        if (e.key === 'Enter') { e.preventDefault(); commitScore(i); focusNext(i); }
        else if (e.key === 'Escape') { e.preventDefault(); inp.value = scores[i] ? String(scores[i].s) : ''; inp.blur(); }
      });
      inp.addEventListener('focus', () => { fresh = true; inp.select(); T(300, () => { fresh = false; }); });
      inp.addEventListener('mouseup', (e) => { if (fresh) { e.preventDefault(); fresh = false; } });   // 点进去时全选别被松开鼠标取消
      inp.addEventListener('blur', () => commitScore(i));
      ['click', 'dblclick', 'mousedown'].forEach((ev) => inp.addEventListener(ev, (e) => e.stopPropagation()));
    });

    // 重来：先变「确定重来？」，3.5s 内再点一次才清；组名不动
    let resetArmed = false, resetT = 0;
    function disarm() { resetArmed = false; if (resetT) { unT(resetT); resetT = 0; } resetBtn.textContent = '重来'; resetBtn.classList.remove('warn'); }
    resetBtn.addEventListener('click', () => {
      if (!resetArmed) { resetArmed = true; resetBtn.textContent = '确定重来？'; resetBtn.classList.add('warn'); resetT = T(3500, disarm); return; }
      disarm(); cancelPend();
      if (mode === 'order') done = []; else { scores = Array(N).fill(null); seq = 0; }
      render(true); resetBtn.blur();
    });
    resetBtn.addEventListener('keydown', (e) => e.stopPropagation());

    // 后 4 组 → 老虎机：12 组都有名次才可点，把第 9–12 名的组名带过去
    slotBtn.addEventListener('click', () => {
      if (!hasSlot()) return; const rk = ranked(); if (rk.length < N) return;
      const groups = rk.slice(N - 4).map((i) => names[i]);
      try { window.SlotBundle.open({ groups, round: roundLabel, punishments: PUNS.slice() }); } catch (e) { console.error('roundboard：老虎机没打开', e); }
      slotBtn.blur();
    });
    slotBtn.addEventListener('keydown', (e) => e.stopPropagation());

    // step：v = 1..3 对应前 4 / 中 4 / 后 4，档位轨那一段亮起（之前亮过的留着），那一档的卡闪一下；instant 直接到终态
    function light(v, instant) {
      if (instant) stage.classList.add('rb-still');
      segs.forEach((s, i) => { s.classList.toggle('on', i === v - 1); s.classList.toggle('was', i < v - 1); });
      if (instant) { void stage.offsetWidth; T(60, () => stage.classList.remove('rb-still')); }
      else cards.forEach((c) => { if (c.dataset.tier === String(v - 1)) restart(c, 'pulse'); });
    }

    let ro = null;
    function onSize() {               // 容器一般正好 1408 宽；窄了整体缩，宽了居中
      const w = el.clientWidth; if (!w) return;
      const k = Math.min(1, w / W); stage.style.transform = k < .999 ? `scale(${k.toFixed(4)})` : ''; stage.style.left = w > W ? `${Math.floor((w - W) / 2)}px` : '0';
    }
    if (window.ResizeObserver) { ro = new ResizeObserver(onSize); ro.observe(el); } else onSize();

    applyNames(); render(false);
    return {
      step(v, instant) { if (v >= 1 && v <= 3) light(v, !!instant); },
      resize() { onSize(); },
      destroy() { timers.forEach((id) => clearTimeout(id)); timers.clear(); if (ro) ro.disconnect(); el.innerHTML = ''; el.classList.remove('vz-' + NAME); delete el.dataset.mode; }
    };
  }
  window.VIZ = window.VIZ || {};
  window.VIZ[NAME] = { mount };
})();
