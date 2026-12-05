/* 首页大包装：机器人开场（P01）往下接舞台（P02–P04，v11 引擎的嵌入模式），最后进 deck.html。
   - 开场：→ / 空格 / PageDown / ↓ 滚到下一句字幕，← / PageUp / ↑ 回上一句（字幕的 data-in 是开场滚动进度，算法和 main.js 一样：scrollY ÷ (开场高 − 一屏)）。
     最后一句「现在，开始。」之后再按，滚到舞台。
   - 舞台整屏在视口里时才接管按键、点击、滚轮（active）。第一次接管时重播当前状态的进场。
   - P02 S0 再往回：滚回最后一句字幕。P04 最后一个状态再往前：画布盖一层 120ms 的黄，进 deck.html#p05.0。
   - 网址 #p02 / #p03.2 / #p04：直接打开舞台（#p04 不带状态 = P04 最后一个状态，课件 P05 S0 往回翻到这里）。
   - 开场和舞台之间不停在半路：滚动停下时舞台露了一部分（上面一截黑、下面一截舞台），露过一半就吸到舞台，不到一半就退回最后一句字幕。
     舞台接管时滚轮一律 preventDefault（滚轮落在按钮、视频上也不让整页往上滑出半截）。
   - 机器人：main.js 在开场整屏收黑（进度 ≥ 0.92）以后画完一帧黑的就不再渲染，滚出开场就停，回来再接着画，这里不用管。 */
(() => {
  const hero = document.getElementById('cp-hero'), home = document.getElementById('home'), nav = document.getElementById('nav');
  if (!hero || !home || !window.Deck) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DECK = 'deck.html#p05.0';
  // 每句字幕停在它完全显示的那一段中间（最多进入后 0.06）
  const caps = [...hero.querySelectorAll('.cp-cap')].map((el) => { const a = +el.dataset.in, b = +el.dataset.out; return a + Math.min(.06, (b - a) / 2); });
  const heroMax = () => Math.max(1, hero.offsetHeight - innerHeight);
  // 减弱动效时开场不跟着滚动演（main.js 把开场压成一屏），只剩「开场 → 舞台」两站
  const stops = () => { if (reduce) return [0, home.offsetTop]; const m = heroMax(); return [0, ...caps.map((p) => Math.round(p * m)), home.offsetTop]; };
  const onStage = () => Math.abs(home.getBoundingClientRect().top) < 3;
  const clearHash = () => { if (location.hash) history.replaceState(null, '', location.pathname + location.search); };

  let tgt = null, tgtT = 0;
  function goY(y) { tgt = y; tgtT = performance.now(); scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' }); }
  function heroStep(d) {
    const ys = stops(), y = tgt != null && performance.now() - tgtT < 6000 ? tgt : scrollY;   // 上一下还在滚（scrollend 前），从它的终点算
    const t = d > 0 ? ys.find((v) => v > y + 4) : [...ys].reverse().find((v) => v < y - 4);
    if (t != null) goY(t);
  }

  let live = false, entered = false, wFlip = false;
  function sync() {
    const on = onStage();
    if (on !== live) {
      live = on; home.classList.toggle('h-on', on);
      if (on) {
        tgt = null; wFlip = true;   // 滚轮滚进来的那次手势，惯性的尾巴不能接着翻页
        if (!entered) { entered = true; home.classList.remove('h-wait'); Deck.fit(); Deck.reenter(); }
        const c = Deck.cur; if (c) history.replaceState(null, '', `#p${String(c.n).padStart(2, '0')}.${c.s}`);
      }
    }
    const top = home.getBoundingClientRect().top;
    nav.classList.toggle('off', top < innerHeight * .5);
    if (top > innerHeight * .5 && /^#p0[234]/.test(location.hash)) clearHash();
  }
  addEventListener('scroll', sync, { passive: true });
  // 停在开场和舞台中间：吸到近的那头
  function snap() {
    const top = home.getBoundingClientRect().top;
    if (top <= 2 || top >= innerHeight - 2) return;
    const ys = stops();
    goY(top < innerHeight * .5 ? home.offsetTop : ys[ys.length - 2]);
  }
  addEventListener('scrollend', () => { tgt = null; sync(); snap(); });
  addEventListener('resize', () => { sync(); Deck.fit(); });
  addEventListener('wheel', () => { tgt = null; }, { passive: true });
  // 滚轮惯性：一次手势（事件之间停顿不到 180ms，按事件自带的时间戳算，主线程卡一下也不会误判成新手势）最多翻一下。
  // 舞台刚接管时，滚进来的那次手势剩下的事件也吞掉。在 #home 上捕获（比引擎挂在 .view 上的监听早），
  // 引擎处理完以后在 window 上冒泡时同步看一眼翻没翻页，翻了就把这次手势剩下的吞掉。
  let wLast = -1e9, wBefore = '';
  const where = () => (Deck.cur ? Deck.cur.id + '.' + Deck.cur.s : '');
  home.addEventListener('wheel', (e) => {
    const gap = e.timeStamp - wLast; wLast = e.timeStamp;
    if (gap > 180) wFlip = false;
    wBefore = '';
    if (!live) return;
    if (!(e.target.closest && e.target.closest('.scroll'))) e.preventDefault();
    if (wFlip) { e.stopPropagation(); return; }
    wBefore = where();
  }, { capture: true, passive: false });
  addEventListener('wheel', () => { if (wBefore && where() !== wBefore) wFlip = true; wBefore = ''; }, { passive: true });
  addEventListener('touchstart', () => { tgt = null; }, { passive: true });

  // 开场的按键（舞台接管时引擎已经处理并 preventDefault，这里跳过）
  addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || live) return;
    const t = e.target; if (t && t.closest && t.closest('input,textarea,select,[contenteditable]')) return;
    const k = e.key;
    if (k === 'ArrowRight' || k === ' ' || k === 'PageDown' || k === 'ArrowDown') { e.preventDefault(); heroStep(1); }
    else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'ArrowUp') { e.preventDefault(); heroStep(-1); }
  });

  const brand = nav && nav.querySelector('.h-brand');
  if (brand) brand.addEventListener('click', (e) => { e.preventDefault(); clearHash(); goY(0); });

  let leaving = false, veil = null;
  function onNext() {
    if (leaving) return; leaving = true;
    veil = document.createElement('div'); veil.className = 'h-go';
    (home.querySelector('.canvas') || document.body).appendChild(veil);
    void veil.offsetWidth; veil.classList.add('on');
    setTimeout(() => { location.href = DECK; }, reduce ? 0 : 120);
  }
  addEventListener('pageshow', (e) => { if (e.persisted && veil) { veil.remove(); veil = null; leaving = false; } });
  function onPrev() { clearHash(); const ys = stops(); goY(ys[ys.length - 2]); }
  function jump() { scrollTo(0, home.offsetTop); sync(); }
  function ready(deep) {
    if (deep) { history.scrollRestoration = 'manual'; jump(); addEventListener('load', jump, { once: true }); }
    sync();
    document.documentElement.classList.remove('h-deep', 'h-deep-y');
  }
  addEventListener('hashchange', () => { if (/^#p0[234]/.test(location.hash)) jump(); });

  Deck.start({ mount: home, active: () => { sync(); return live; }, onPrev, onNext, ready });
  addEventListener('load', () => Deck.fit());
})();
