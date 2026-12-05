/* 首页大包装的小机器人（P02 黄、P03 白）：首屏 3D 机器人（pile.js 的 B、R）用同一个机位渲染出的 8 张表情，
   叠在一起，一次只露一张（assets/v11/img/home/bots/{y|w}_{表情}.webp，560px，透明底）。
   表情：tc 看内容 / bl 眨眼 / vw 看观众 / hp 开心 / sp 惊讶 / aw 看另一边 / wk 挤眼 / th 眯眼想。
   黄的那只渲染时脸朝左，这里水平镜像，让它朝右上看（内容在它右上方）。
   用法：HomeBot.html('y', { cls, x, y, size, attrs, extra }) 出结构；HomeBot.ctl(根元素) 返回控制器：
     peek()           探头：从底边弹上来，先看另一边、眨一下、看观众，最后看内容
     base(f)          平时的表情
     face(f, ms)      临时换个表情，ms 毫秒后回到平时的表情
     hop(spark)       蹦一下（先压扁、弹起、落地回弹），spark 为真时头顶冒三道黄线
     start() / stop() 自己眨眼、隔一会儿走个神（页不是当前页时停）
   点它：挤个眼、蹦一下。减弱动效时不眨眼、不蹦、不晃，只换表情。 */
(() => {
  const FACES = ['tc', 'bl', 'vw', 'hp', 'sp', 'aw', 'wk', 'th'];
  const DIR = 'assets/v11/img/home/bots/';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const CSS = `
.hb { position: absolute; z-index: 2; width: var(--sz); height: var(--sz); pointer-events: none; }
.hb-rise { position: absolute; inset: 0; transition: translate 900ms cubic-bezier(.3, 1.45, .5, 1), opacity 200ms linear; }
.hb:not(.on) .hb-rise, #home.h-wait .hb .hb-rise { translate: 0 calc(var(--sz) * .78); transition-duration: 420ms, 200ms; transition-timing-function: cubic-bezier(.5, 0, .75, 0), linear; }
.hb-hop { position: absolute; inset: 0; transform-origin: 50% 92%; }
.hb-sway { position: absolute; inset: 0; transform-origin: 50% 88%; rotate: var(--lean, 0deg); animation: hbSway 5.4s ease-in-out infinite; }
.hb-faces { position: absolute; inset: 0; pointer-events: auto; cursor: pointer; clip-path: circle(46% at 50% 50%); }
.hb-y .hb-faces { transform: scaleX(-1); }
.hb-faces img { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; transition: opacity 70ms linear; -webkit-user-drag: none; user-select: none; }
${FACES.map((f) => `.hb[data-face="${f}"] img[data-f="${f}"]`).join(', ')} { opacity: 1; }
/* 屏幕的光打在「地上」（画面底边）：一团很淡的光，跟着机器人一起起落；黄的那只暖一点，白的那只（黄眼睛）偏黄 */
.hb-glow { position: absolute; left: -45%; right: -45%; bottom: -8%; height: 70%; border-radius: 50%; pointer-events: none; background: radial-gradient(closest-side, var(--gc, rgba(245, 196, 0, .2)), rgba(245, 196, 0, 0)); opacity: 1; transition: opacity 600ms var(--ez); }
.hb:not(.on) .hb-glow { opacity: 0; }
.hb-w { --gc: rgba(255, 226, 140, .16); }
/* 蹦一下：先压扁，弹起来拉长，落地再压一下 */
.hb-hop.go { animation: hbHop 680ms cubic-bezier(.3, 0, .3, 1); }
@keyframes hbHop {
  0% { translate: 0 0; scale: 1 1; }
  16% { translate: 0 6px; scale: 1.07 .9; }
  46% { translate: 0 -58px; scale: .95 1.07; }
  74% { translate: 0 3px; scale: 1.05 .94; }
  88% { translate: 0 -4px; scale: .99 1.01; }
  100% { translate: 0 0; scale: 1 1; }
}
@keyframes hbSway {
  0%, 100% { translate: 0 0; rotate: var(--lean, 0deg); }
  28% { translate: 0 -9px; rotate: calc(var(--lean, 0deg) + 3deg); }
  62% { translate: 0 -3px; rotate: calc(var(--lean, 0deg) - 2.5deg); }
}
/* 头顶三道黄线（惊喜） */
.hb-spk { position: absolute; left: 50%; top: -22%; width: 40%; height: 30%; margin-left: -20%; overflow: visible; fill: none; stroke: var(--yel); stroke-width: 6; stroke-linecap: round; opacity: 0; transform-origin: 50% 100%; pointer-events: none; }
.hb-spk.go { animation: hbSpk 900ms var(--ez-out) both; }
@keyframes hbSpk { 0% { opacity: 0; scale: .4; } 28% { opacity: 1; scale: 1.06; } 72% { opacity: 1; scale: 1; } 100% { opacity: 0; scale: 1.12; } }
@media (prefers-reduced-motion: reduce) { .hb-sway, .hb-hop.go, .hb-spk.go { animation: none !important; } }
`;
  const st = document.createElement('style');
  st.textContent = CSS;
  document.head.appendChild(st);

  function html(kind, o = {}) {
    const imgs = FACES.map((f) => `<img data-f="${f}" src="${DIR}${kind}_${f}.webp" alt="" draggable="false" decoding="async">`).join('');
    return `<div class="hb hb-${kind}${o.cls ? ' ' + o.cls : ''}" data-face="${o.face || 'tc'}" ${o.attrs || ''} style="left:${o.x}px;top:${o.y}px;--sz:${o.size}px;--lean:${o.lean || 0}deg" aria-hidden="true">` +
      `<i class="hb-glow"></i><div class="hb-rise"><div class="hb-hop"><div class="hb-sway"><div class="hb-faces">${imgs}</div></div>` +
      `<svg class="hb-spk" viewBox="0 0 120 90"><path d="M28 62L14 44M60 50V24M92 62l14-18"/></svg></div>${o.extra || ''}</div></div>`;
  }

  function ctl(el) {
    if (!el) return null;
    const hopEl = el.querySelector('.hb-hop'), spk = el.querySelector('.hb-spk');
    let baseF = el.dataset.face || 'tc', tmpUntil = 0, live = false;
    const timers = new Set();
    const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; };
    const clearAll = () => { timers.forEach((t) => clearTimeout(t)); timers.clear(); };
    const show = (f) => { el.dataset.face = f; };
    const now = () => performance.now();
    function base(f) { baseF = f; if (now() >= tmpUntil) show(f); }
    function face(f, ms = 1200) { show(f); tmpUntil = now() + ms; later(() => { if (now() >= tmpUntil - 5) show(baseF); }, ms); }
    function hop(spark) {
      if (reduced) return;
      hopEl.classList.remove('go'); void hopEl.offsetWidth; hopEl.classList.add('go');
      if (spark) { spk.classList.remove('go'); void spk.offsetWidth; spk.classList.add('go'); }
    }
    // 自己眨眼（2.2–4.8 秒一次），每三四次眨眼里走一次神（看观众或看另一边，0.9 秒）
    let n = 0;
    function idle() {
      later(() => {
        if (!live) return;
        if (now() >= tmpUntil) {
          n++;
          if (n % 4 === 0) face(n % 8 === 0 ? 'aw' : 'vw', 900);
          else { const f = el.dataset.face; show('bl'); later(() => { if (el.dataset.face === 'bl') show(now() >= tmpUntil ? baseF : f); }, 130); }
        }
        idle();
      }, 2200 + Math.random() * 2600);
    }
    function start() { if (live || reduced) return; live = true; idle(); }
    function stop() { live = false; clearAll(); tmpUntil = 0; show(baseF); }
    // 探头：弹上来的路上看另一边，眨一下，看一眼观众，再看内容
    function peek() {
      if (reduced) { show(baseF); return; }
      tmpUntil = now() + 1700; show('aw');
      later(() => show('bl'), 560); later(() => show('vw'), 690);
      later(() => show('bl'), 1420); later(() => { tmpUntil = 0; show(baseF); }, 1550);
    }
    el.querySelector('.hb-faces').addEventListener('click', (e) => { e.stopPropagation(); face('wk', 1000); hop(false); });
    return { base, face, hop, start, stop, peek, el };
  }

  window.HomeBot = { html, ctl, FACES };
})();
