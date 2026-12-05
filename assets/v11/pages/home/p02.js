/* P02 讲师介绍（首页大包装，嵌在 index.html 的舞台里）。黑底，一根横穿画面的细线像晾衣绳，卡片用细绳 + 小夹子挂在上面。
   卡片（深色面板、细框）：顶上一行小字「讲师 · 三九」+ 编号；中间一块真实照片；下面标题；最底下一条细线和「01 / 04」。
   卡片 = data/wall.js 的 tags，一个标签一张；photos 按顺序配给标签（没配照片的那张用小机器人 home-bot.js 顶上）。
   自动轮播（用户：「放真实的图片……一个一个的卡片带上 Title，挂在这个上面，然后它会自动轮播」）：
     - 画面里同时挂 3 张（中间那张描黄框、底下小点变黄），第 4 张在画外候着。
     - 每停 DWELL 秒，整根绳往左拉一格（MOVE 秒，缓进缓出）：卡片顺着线滑过去，最左那张拉出画外，右边画外那张拉进来。
       卡片绕夹子荡：拉动时有加速度，卡往后甩、停下时往前甩，再慢慢停住（简单的阻尼单摆，每张绳长不同、节奏略错开）。
     - 线上一串很淡的小结跟着绳子一起走，看得出是绳在动。
     - 张数 ≤ 3 时不轮播，按老位置排开静止挂着。
   进页：线从左往右画出来，卡片一张张从上面荡下来挂上（只在往前进页 / 舞台第一次滚到时播）；挂好后再过一会儿开始轮播。
   只在本页是当前页、舞台整屏露出来时转（api.loop + #home.h-on）；系统开了「减少动态效果」时不荡、一格一格直接换位。
   用户反馈：「太丑了，这是干嘛呢」→「要保持黑底，但用这种形式」（挂卡）→「只留2个就可以」→ 现在：换成真实照片 4 张 + 自动轮播。 */
(() => {
  const D = window.WALL || {};
  const DIR = 'assets/wall/';
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pad = (n) => String(n).padStart(2, '0');

  const photos = (Array.isArray(D.photos) ? D.photos : []).map((p) => (typeof p === 'string' ? { src: p } : (p || {}))).filter((o) => o.src);
  const TAGS = Array.isArray(D.tags) && D.tags.filter(Boolean).length ? D.tags.filter(Boolean) : [''];
  const N = TAGS.length;
  const CAR = N >= 4;                              // 4 张起轮播（画外要有一张候着，转一圈才看不出接缝）
  const todo = '<em class="h02-todo">待给</em>';
  const img = (o) => `<img src="${esc(DIR + o.src)}" alt="" decoding="async" draggable="false"${o.pos ? ` style="object-position:${esc(o.pos)}"` : ''}>`;

  /* 线：从 (-20, 180) 到 (1620, 180)，中间垂到 226（二次贝塞尔，控制点 (800, 272)）；画外的部分顺着同一条抛物线延长 */
  const WY = (x) => { const t = (x + 20) / 1640; return 180 + 184 * t * (1 - t); };
  // 轮播：卡宽 360、间距 500 → 一圈 2000，比「画布 + 一张卡」宽，换到另一头时两头都在画外
  const GEO = CAR ? { W: 360 } : { 1: { W: 360, CX: [800] }, 2: { W: 340, CX: [590, 1010] }, 3: { W: 320, CX: [400, 800, 1200] } }[Math.min(N, 3)];
  const W = GEO.W, GAP = 500;
  const L = [92, 116, 100, 108, 96];               // 绳长（高低错开）
  const SW = [5.6, 6.4, 5.2, 6.0, 5.8];            // 每张卡轻晃一个来回的秒数
  const AVH = Math.round((W - 36) * .76);          // 图块高
  const BS = Math.round(AVH * .98);                // 机器人大小
  const DWELL = 3.4, MOVE = 1.15, FIRST = 3.0;     // 每张停几秒、拉一格几秒、进页后多久开始转

  const CARDS = TAGS.map((t, k) => {
    const o = photos[k];
    const kind = k % 2 ? 'y' : 'w';
    const bot = !o && window.HomeBot ? HomeBot.html(kind, { cls: 'h02-hb', x: Math.round((W - 36 - BS) / 2), y: Math.round(BS * .08), size: BS }) : '';
    const av = o ? `<div class="h02-av h02-ph">${img(o)}</div>` : `<div class="h02-av ${kind === 'w' ? 'h02-me' : 'h02-me2'}">${bot}</div>`;
    return { title: t ? esc(t) : `标签${todo}`, av };
  });
  const HEAD = `讲师 · ${esc(D.name || '三九')}`;
  // 一张卡：.h02-car 管在绳上的位置（轮播每帧写），.h02-hg 管「挂上去」那一下荡，.h02-pd 管拉动时的摆，.h02-sw 管一直轻晃
  const cards = CARDS.map((c, k) => {
    const x0 = CAR ? 800 + (k - 1) * GAP : GEO.CX[k];
    return `<div class="h02-car" style="transform:translate(${x0 - W / 2}px,${Math.round(WY(x0))}px)">
<div class="h02-hg k${k}" data-in="0" style="--L:${L[k % L.length]}px;--sw:${SW[k % SW.length]}s;--hd:${Math.min(k, 3) * 260 + 420}ms">
  <div class="h02-pd"><div class="h02-sw"><i class="h02-pin"></i><i class="h02-str"></i><i class="h02-clip"></i>
    <div class="h02-cd">
      <div class="h02-hd"><span>${HEAD}</span><b>#${pad(k + 1)}</b></div>
      ${c.av}
      <p class="h02-tt">${c.title}</p>
      <div class="h02-ft"><span>${pad(k + 1)} / ${pad(N)}</span><i></i></div>
    </div>
  </div></div>
</div></div>`;
  }).join('\n');

  /* 背景小星点：位置固定，很淡 */
  const DUST = [[132, 120, 3, 0, 0], [318, 76, 2, 1, 1.2], [1236, 108, 3, 1, .4], [1468, 150, 2, 0, 2.1], [1530, 560, 3, 1, 1.6], [1470, 800, 2, 0, .8], [70, 470, 2, 1, 2.6], [96, 760, 3, 0, 1.9], [560, 96, 2, 0, 3.1], [880, 70, 2, 1, 2.4], [470, 820, 2, 0, 1.1], [1120, 836, 3, 1, 2.9], [800, 790, 2, 0, .3]];
  const dust = DUST.map(([l, t, s, yy, d]) => `<i class="${yy ? 'y' : ''}" style="left:${l}px;top:${t}px;width:${s}px;height:${s}px;--d:${d}s"></i>`).join('');
  const WIRE = 'M-20 180Q800 272 1620 180';

  Deck.page({
    id: 'p02', mod: 0, short: '讲师', title: '讲师介绍', states: 1, theme: 'ink', noHeader: true,
    html: `
<i class="h02-glow" aria-hidden="true"></i>
<div class="h02-dust" aria-hidden="true">${dust}</div>
<svg class="h02-wire" viewBox="0 0 1600 900" width="1600" height="900" aria-hidden="true"><path class="draw" data-in="0" pathLength="1" d="${WIRE}"/>${CAR ? `<path class="h02-kn" d="${WIRE}"/>` : ''}</svg>
${cards}`,
    css: `
#p02 .pg-b { overflow: hidden; }
/* 顶上一层很淡的光，照着那根线和卡片 */
#p02 .h02-glow { position: absolute; left: 160px; right: 160px; top: 40px; height: 760px; background: radial-gradient(50% 46% at 50% 42%, rgba(244, 242, 236, .065), rgba(244, 242, 236, 0)); pointer-events: none; }
#p02 .h02-dust i { position: absolute; border-radius: 50%; background: var(--fg); opacity: .14; animation: h02tw 4.2s ease-in-out var(--d) infinite; }
#p02 .h02-dust i.y { background: var(--yel); }
@keyframes h02tw { 0%, 100% { opacity: .1; scale: 1; } 50% { opacity: .55; scale: 1.6; } }

/* 线：细、半透明纸白；S0 从左往右画出来。线上一串小结（每 100 一颗）跟着轮播往左走 */
#p02 .h02-wire { position: absolute; inset: 0; overflow: visible; pointer-events: none; }
#p02 .h02-wire path { fill: none; stroke: rgba(244, 242, 236, .42); stroke-width: 1.6; stroke-linecap: round; transition-duration: 900ms; }
#p02 .h02-wire .h02-kn { stroke: rgba(244, 242, 236, .5); stroke-width: 3.2; stroke-dasharray: 0 100; opacity: 0; transition: opacity 600ms var(--ez) 900ms; }
#p02 .h02-wire .draw.on ~ .h02-kn { opacity: 1; }
#home.h-wait #p02 .h02-wire path { stroke-dashoffset: 1; }
#home.h-wait #p02 .h02-wire .h02-kn { opacity: 0; }

/* 一张挂着的卡：.h02-car 在绳上的位置（JS 每帧写 transform），原点 = 卡的左上角，挂点在顶边正中 */
#p02 .h02-car { position: absolute; left: 0; top: 0; width: ${W}px; height: 0; will-change: transform; }
#p02 .h02-hg { position: absolute; left: 0; top: 0; width: 100%; height: 0; transform-origin: 50% 0; transition: opacity 280ms var(--ez), translate 420ms var(--ez), rotate 420ms var(--ez); }
#p02 .h02-hg:not(.on) { opacity: 0; translate: 0 -40px; rotate: 14deg; }
/* 进页时卡片一张张从上面荡下来挂上（mount 里加 .hang，荡完摘掉）；往回翻、直接跳过来都不荡 */
#p02 .h02-hg.on.hang { animation: h02hang 1800ms cubic-bezier(.33, .7, .4, 1) var(--hd, 0ms) both; }
#home.h-wait #p02 .h02-hg { opacity: 0; }
@keyframes h02hang {
  0% { opacity: 0; translate: 0 -46px; rotate: 16deg; }
  20% { opacity: 1; translate: 0 0; rotate: -9deg; }
  42% { rotate: 5deg; }
  62% { rotate: -2.6deg; }
  80% { rotate: 1.1deg; }
  100% { opacity: 1; translate: 0 0; rotate: 0deg; }
}
#p02 .h02-pd { position: absolute; left: 0; top: 0; width: 100%; transform-origin: 50% 0; }
#p02 .h02-sw { position: absolute; left: 0; top: 0; width: 100%; transform-origin: 50% 0; animation: h02idle var(--sw) ease-in-out infinite alternate; }
#p02 .h02-hg.k1 .h02-sw { animation-delay: -2.1s; }
#p02 .h02-hg.k2 .h02-sw { animation-delay: -4.3s; }
#p02 .h02-hg.k3 .h02-sw { animation-delay: -3.3s; }
@keyframes h02idle { 0% { rotate: -.7deg; } 100% { rotate: .7deg; } }

/* 挂点（线上一颗小钉）、细绳、小夹子 */
#p02 .h02-pin { position: absolute; left: 50%; top: -5px; width: 10px; height: 10px; margin-left: -5px; border-radius: 50%; background: #CFCAC0; box-shadow: 0 1px 3px rgba(0, 0, 0, .5); }
#p02 .h02-str { position: absolute; left: 50%; top: 0; width: 1.5px; height: var(--L); margin-left: -.75px; background: rgba(244, 242, 236, .5); }
#p02 .h02-clip { position: absolute; left: 50%; top: calc(var(--L) - 6px); width: 24px; height: 18px; margin-left: -12px; border-radius: 5px 5px 3px 3px; background: linear-gradient(180deg, #D8D3C8, #8E897F); box-shadow: 0 2px 4px rgba(0, 0, 0, .45), inset 0 1px 0 rgba(255, 255, 255, .5); }
#p02 .h02-clip::after { content: ''; position: absolute; left: 4px; right: 4px; top: 6px; height: 2px; border-radius: 1px; background: rgba(11, 11, 13, .35); }

/* 卡片本体：深色面板、细框、底下一层影子；中间那张（.cur）描黄框 */
#p02 .h02-cd { position: absolute; left: 0; top: calc(var(--L) + 8px); width: 100%; box-sizing: border-box; padding: 18px; border: 1px solid var(--line-2); border-radius: 18px; background: linear-gradient(180deg, #1E1C18, #131210); box-shadow: 0 28px 60px rgba(0, 0, 0, .6), inset 0 1px 0 rgba(255, 255, 255, .06); transition: border-color 420ms var(--ez); }
#p02 .h02-car.cur .h02-cd { border-color: rgba(245, 196, 0, .85); }
/* 中间那张的黄色外光：固定画在一层上，只淡入淡出（不对 box-shadow 做过渡） */
#p02 .h02-cd::before { content: ''; position: absolute; inset: -1px; border-radius: inherit; box-shadow: 0 0 0 1px rgba(245, 196, 0, .35), 0 0 40px rgba(245, 196, 0, .08); opacity: 0; transition: opacity 420ms var(--ez); pointer-events: none; }
#p02 .h02-car.cur .h02-cd::before { opacity: 1; }
#p02 .h02-hd { display: flex; align-items: center; justify-content: space-between; height: 20px; font-size: 16px; line-height: 1; color: var(--mute); letter-spacing: .08em; }
#p02 .h02-hd b { font: 500 15px/1 var(--k-mono); color: var(--fg-2); letter-spacing: .04em; }
#p02 .h02-av { position: relative; height: ${AVH}px; margin-top: 14px; border-radius: 12px; overflow: hidden; background: var(--panel-2); }
#p02 .h02-av img { display: block; width: 100%; height: 100%; object-fit: cover; }
#p02 .h02-av.h02-ph::after { content: ''; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px rgba(244, 242, 236, .12); pointer-events: none; }
/* 没配照片的图块：黄底白机器人 / 深底黄机器人 */
#p02 .h02-av.h02-me { background: radial-gradient(120% 90% at 50% 30%, #FFD84A, var(--yel) 55%, #DDAE00); }
#p02 .h02-av.h02-me2 { background: radial-gradient(80% 70% at 50% 62%, rgba(245, 196, 0, .16), rgba(245, 196, 0, 0) 70%), radial-gradient(120% 100% at 50% 30%, #2A2720, #141310); box-shadow: inset 0 0 0 1px rgba(244, 242, 236, .08); }
#p02 .h02-av .hb-glow { display: none; }
#p02 .h02-tt { display: flex; align-items: center; gap: 10px; margin: 16px 0 0; font-size: 32px; line-height: 1.25; font-weight: 700; color: var(--fg); white-space: nowrap; }
#p02 .h02-ft { display: flex; align-items: center; justify-content: space-between; margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--line); font: 400 15px/1 var(--k-mono); color: var(--mute); letter-spacing: .06em; }
#p02 .h02-ft i { width: 10px; height: 10px; border-radius: 50%; background: var(--line-2); transition: background-color 420ms var(--ez); }
#p02 .h02-car.cur .h02-ft i { background: var(--yel); }
#p02 .h02-todo { display: inline-flex; align-items: center; height: 26px; padding: 0 9px; border: 1px dashed rgba(245, 196, 0, .7); border-radius: 6px; color: var(--yel); font-size: 16px; font-weight: 500; font-style: normal; line-height: 1; letter-spacing: 0; }
/* 星点闪、卡片轻晃只在本页是当前页、舞台整屏露出来时走；其余时候原地暂停（不跳回原位） */
#p02 .h02-dust i, #p02 .h02-sw { animation-play-state: paused; }
#home.h-on #p02.cur .h02-dust i, #home.h-on #p02.cur .h02-sw { animation-play-state: running; }
@media (prefers-reduced-motion: reduce) { #p02 .h02-dust i, #p02 .h02-sw { animation: none !important; } #p02 .h02-hg.on { animation: none; } }
`,
    mount(root, api) {
      const hgs = [...root.querySelectorAll('.h02-hg')], cars = [...root.querySelectorAll('.h02-car')], pds = [...root.querySelectorAll('.h02-pd')];
      const kn = root.querySelector('.h02-kn'), stage = document.getElementById('home');
      const reduced = api.reduced;
      hgs.forEach((h) => h.addEventListener('animationend', (e) => { if (e.animationName === 'h02hang') h.classList.remove('hang'); }));
      const hangAll = () => {
        hgs.forEach((h) => h.classList.remove('hang'));
        if (reduced) return;
        void root.offsetWidth;
        hgs.forEach((h) => h.classList.add('hang'));
      };
      const bots = hgs.map((h) => (window.HomeBot ? HomeBot.ctl(h.querySelector('.h02-hb')) : null));
      const live = () => bots.filter(Boolean);

      /* ---- 轮播：sg = 绳子拉过了几格（连续量）；每张卡在绳上的位置、摆角都从它算 ---- */
      const st = { sg: 0, from: 0, mt: -1, wait: FIRST, clk: 0, last: 0 };   // mt：这一格拉了几秒（-1 = 停着）
      const sw = hgs.map((_, k) => ({ th: 0, w: 0, om: (2 * Math.PI) / (1.32 + .12 * (k % 3)) }));   // 每张卡的摆：角度、角速度、固有频率
      const eio = (k) => (k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
      const acc = (k) => (k < .5 ? 24 * k : -24 * (1 - k));   // eio 的二阶导
      const put = (el, k, v) => { if (el['_' + k] !== v) el.style[k] = el['_' + k] = v; };
      function place() {
        let cur = -1, best = 1e9;
        cars.forEach((el, k) => {
          let rel = k - 1 - st.sg; rel -= N * Math.floor((rel + N / 2) / N);   // 折回 [-N/2, N/2)：到画外一头就从另一头的画外接上
          const x = 800 + rel * GAP;
          put(el, 'transform', `translate(${(x - W / 2).toFixed(1)}px, ${WY(x).toFixed(1)}px)`);
          if (Math.abs(rel) < best) { best = Math.abs(rel); cur = k; }
        });
        cars.forEach((el, k) => { if (el._cur !== (k === cur)) el.classList.toggle('cur', (el._cur = k === cur)); });
        if (kn) put(kn, 'strokeDashoffset', (st.sg * GAP).toFixed(1));
        pds.forEach((el, k) => put(el, 'rotate', `${(sw[k].th * 180 / Math.PI).toFixed(2)}deg`));
      }
      function tick(dt) {   // 只在舞台整屏露出来时调（见 loop）；滚走了整个轮播连同摆一起停住，回来接着走
        let ax = 0;
        if (st.mt >= 0) {   // 正在拉
          st.mt += dt; const k = Math.min(1, st.mt / MOVE);
          st.sg = reduced ? st.from + 1 : st.from + eio(k);
          ax = -GAP * acc(k) / (MOVE * MOVE);   // 卡往左走，加速度朝左为负
          if (k >= 1) { st.mt = -1; st.sg = st.from + 1; if (st.sg >= N) st.sg -= N; st.wait = DWELL; }
        } else {
          st.wait -= dt;
          if (st.wait <= 0) { st.from = st.sg; st.mt = 0; }
        }
        if (!reduced) sw.forEach((s) => {   // 阻尼单摆：θ'' = −ω²θ − 2ζωθ' + a / Lp（拉着走时往后甩，停下时往前甩）
          const a = -s.om * s.om * s.th - 2 * .16 * s.om * s.w + ax / 2400;
          s.w += a * dt; s.th += s.w * dt;
        });
        place();
      }
      if (CAR) {
        place();
        api.loop((t) => {
          const dt = st.last ? Math.min(.05, Math.max(0, (t - st.last) / 1000)) : 0; st.last = t;
          if (stage && !stage.classList.contains('h-on')) return;   // 舞台没整屏露出来：整个轮播时钟暂停
          for (let r = dt; r > 0; r -= 1 / 120) tick(Math.min(r, 1 / 120));   // 摆分小步积分，掉帧也不会发散
        });
      }
      return {
        on(s, o) {
          live().forEach((b) => b.base('vw'));
          if (o.pre || o.instant) { hgs.forEach((h) => h.classList.remove('hang')); return; }
          if (o.dir > 0 && o.prev === s) {   // 进页 / 首页滚进舞台：线先画，卡一张张挂上；轮播从头、挂好再转
            hangAll();
            if (CAR) { st.sg = 0; st.mt = -1; st.wait = FIRST; sw.forEach((q) => { q.th = q.w = 0; }); place(); }
            bots.forEach((b) => b && b.peek());
          } else hgs.forEach((h) => h.classList.remove('hang'));
        },
        enter() { live().forEach((b) => b.start()); st.last = 0; },
        leave() {   // 拉到一半就翻走：直接摆到这一格的终点，摆停住
          live().forEach((b) => b.stop());
          if (CAR && st.mt >= 0) { st.mt = -1; st.sg = st.from + 1; if (st.sg >= N) st.sg -= N; st.wait = DWELL; }
          sw.forEach((q) => { q.th = q.w = 0; }); if (CAR) place();
        },
        destroy() { live().forEach((b) => b.stop()); },
      };
    },
  });
})();
