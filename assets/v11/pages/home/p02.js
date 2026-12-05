/* P02 讲师介绍（首页大包装，嵌在 index.html 的舞台里）。黑底，卡片挂在一根横穿画面的细线上（用户给的参考：挂起来的人物卡）。
   一根细线从画布左边外面拉到右边外面，中间微微往下垂；每张卡用一根细绳 + 一个小夹子挂在线上，绳长不一样，卡片高低错开。
   卡片（深色面板、细框）：顶上一行小字「讲师 · 三九」+ 编号；中间一块图；下面标题；最底下一条细线和「01 / 02」。
   卡片 = data/wall.js 的 tags，一个标签一张（最多 3 张，按张数自动排）。现在两张：大厂创意AI负责人、AI产品班老师（用户：「只留2个就可以」）。
   图块：wall.js 的 photos 按顺序配给标签；没配照片的用小机器人（home-bot.js，会眨眼、点它挤眼）：
     第 1、3 张黄底白机器人，第 2 张深底黄机器人。照片不用讲师本人（讲师不想照片被看清）。
   S0 线从左往右画出来，第 1 张挂上去（从上面荡下来，左右摆几下停住），没挂卡的位置先夹着空夹子；之后每讲一个标签挂上一张。
   当前这张卡描一道黄框、底下的小点变黄；挂好的卡一直很轻地晃（每张节奏错开）。卡上的机器人在卡挂上时探头，后面每挂一张，前面的笑一下。
   用户反馈：「太丑了，这是干嘛呢」→「要保持黑底，但用这种形式」（挂卡）→「只留2个就可以，大厂创意ai负责人、AI产品班老师」。 */
(() => {
  const D = window.WALL || {};
  const DIR = 'assets/wall/';
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pad = (n) => String(n).padStart(2, '0');

  const photos = (Array.isArray(D.photos) ? D.photos : []).map((p) => (typeof p === 'string' ? { src: p } : (p || {}))).filter((o) => o.src);
  const TAGS = (Array.isArray(D.tags) && D.tags.filter(Boolean).length ? D.tags.filter(Boolean) : ['']).slice(0, 3);
  const N = TAGS.length;
  const todo = '<em class="h02-todo">待给</em>';
  const img = (o) => `<img src="${esc(DIR + o.src)}" alt="" decoding="async" draggable="false"${o.pos ? ` style="object-position:${esc(o.pos)}"` : ''}>`;

  /* 线：从 (-20, 180) 到 (1620, 180)，中间垂到 226（二次贝塞尔，控制点 (800, 272)） */
  const WY = (x) => { const t = (x + 20) / 1640; return 180 + 184 * t * (1 - t); };
  const GEO = { 1: { W: 360, CX: [800] }, 2: { W: 340, CX: [590, 1010] }, 3: { W: 320, CX: [400, 800, 1200] } }[N];
  const W = GEO.W, CX = GEO.CX;
  const L = [92, 116, 100];                       // 绳长（高低错开）
  const SW = [5.6, 6.4, 5.2];                     // 每张卡轻晃一个来回的秒数
  const AVH = Math.round((W - 36) * .76);         // 图块高
  const BS = Math.round(AVH * .98);               // 机器人大小（和图块差不多高，往下放一点，底下裁掉一点）

  const CARDS = TAGS.map((t, k) => {
    const o = photos[k];
    const kind = k % 2 ? 'y' : 'w';
    const bot = window.HomeBot ? HomeBot.html(kind, { cls: 'h02-hb', x: Math.round((W - 36 - BS) / 2), y: Math.round(BS * .08), size: BS, attrs: `data-in="${k}"` }) : '';
    const av = o ? `<div class="h02-av h02-ph">${img(o)}</div>` : `<div class="h02-av ${kind === 'w' ? 'h02-me' : 'h02-me2'}">${bot}</div>`;
    return { title: t ? esc(t) : `标签${todo}`, av };
  });
  const HEAD = `讲师 · ${esc(D.name || '三九')}`;
  const cards = CARDS.map((c, k) => {
    const x = CX[k], y = Math.round(WY(x));
    // 还没挂卡的位置：线上先夹着一个空夹子（S0 就在，挂上卡的那一步收走）
    const hook = k ? `<div class="h02-hk" data-in="0" data-out="${k}" style="left:${x - W / 2}px;top:${y}px;width:${W}px;--L:${L[k]}px;--sw:${SW[k]}s"><div class="h02-sw"><i class="h02-pin"></i><i class="h02-str"></i><i class="h02-clip"></i></div></div>\n` : '';
    return hook + `<div class="h02-hg k${k}" data-in="${k}" style="left:${x - W / 2}px;top:${y}px;width:${W}px;--L:${L[k]}px;--sw:${SW[k]}s">
  <div class="h02-sw"><i class="h02-pin"></i><i class="h02-str"></i><i class="h02-clip"></i>
    <div class="h02-cd">
      <div class="h02-hd"><span>${HEAD}</span><b>#${pad(k + 1)}</b></div>
      ${c.av}
      <p class="h02-tt">${c.title}</p>
      <div class="h02-ft"><span>${pad(k + 1)} / ${pad(N)}</span><i></i></div>
    </div>
  </div>
</div>`;
  }).join('\n');
  const CUR = (sel) => TAGS.map((_, k) => `#p02[data-s="${k}"] .k${k} ${sel}`).join(', ');

  /* 背景小星点：位置固定，很淡 */
  const DUST = [[132, 120, 3, 0, 0], [318, 76, 2, 1, 1.2], [1236, 108, 3, 1, .4], [1468, 150, 2, 0, 2.1], [1530, 560, 3, 1, 1.6], [1470, 800, 2, 0, .8], [70, 470, 2, 1, 2.6], [96, 760, 3, 0, 1.9], [560, 96, 2, 0, 3.1], [880, 70, 2, 1, 2.4], [470, 820, 2, 0, 1.1], [1120, 836, 3, 1, 2.9], [800, 790, 2, 0, .3]];
  const dust = DUST.map(([l, t, s, yy, d]) => `<i class="${yy ? 'y' : ''}" style="left:${l}px;top:${t}px;width:${s}px;height:${s}px;--d:${d}s"></i>`).join('');

  Deck.page({
    id: 'p02', mod: 0, short: '讲师', title: '讲师介绍', states: N, theme: 'ink', noHeader: true,
    steps: TAGS.map((t, k) => t || `标签 ${k + 1}`),
    html: `
<i class="h02-glow" aria-hidden="true"></i>
<div class="h02-dust" aria-hidden="true">${dust}</div>
<svg class="h02-wire" viewBox="0 0 1600 900" width="1600" height="900" aria-hidden="true"><path class="draw" data-in="0" pathLength="1" d="M-20 180Q800 272 1620 180"/></svg>
${cards}`,
    css: `
#p02 .pg-b { overflow: hidden; }
/* 顶上一层很淡的光，照着那根线和卡片 */
#p02 .h02-glow { position: absolute; left: 160px; right: 160px; top: 40px; height: 760px; background: radial-gradient(50% 46% at 50% 42%, rgba(244, 242, 236, .065), rgba(244, 242, 236, 0)); pointer-events: none; }
#p02 .h02-dust i { position: absolute; border-radius: 50%; background: var(--fg); opacity: .14; animation: h02tw 4.2s ease-in-out var(--d) infinite; }
#p02 .h02-dust i.y { background: var(--yel); }
@keyframes h02tw { 0%, 100% { opacity: .1; scale: 1; } 50% { opacity: .55; scale: 1.6; } }

/* 线：细、半透明纸白；S0 从左往右画出来 */
#p02 .h02-wire { position: absolute; inset: 0; overflow: visible; pointer-events: none; }
#p02 .h02-wire path { fill: none; stroke: rgba(244, 242, 236, .42); stroke-width: 1.6; stroke-linecap: round; transition-duration: 900ms; }
#home.h-wait #p02 .h02-wire path { stroke-dashoffset: 1; }

/* 一张挂着的卡：外层管「挂上去」（绕挂点荡几下），里层管一直轻晃 */
#p02 .h02-hg { position: absolute; height: 0; transform-origin: 50% 0; transition: opacity 280ms var(--ez), translate 420ms var(--ez), rotate 420ms var(--ez); }
#p02 .h02-hg:not(.on) { opacity: 0; translate: 0 -40px; rotate: 14deg; }
/* 只有刚挂上的那张荡（mount 里加 .hang，荡完摘掉）；往回翻、直接跳过来都不荡 */
#p02 .h02-hg.on.hang { animation: h02hang 1800ms cubic-bezier(.33, .7, .4, 1) var(--hd, 0ms) both; }
#home.h-wait #p02 :is(.h02-hg, .h02-hk) { opacity: 0; }
/* 空夹子：淡一点；出现时从线上落下来一点，挂卡那一步淡掉 */
#p02 .h02-hk { position: absolute; height: 0; opacity: .5; transition: opacity 360ms var(--ez), translate 520ms var(--ez-out); }
#p02 .h02-hk:not(.on) { opacity: 0; translate: 0 -14px; }
#p02 .h02-hk.off { transition-duration: 160ms; }
#p02 .h02-hk.on { transition-delay: 700ms; }   /* 线先画出来再夹上；往回翻时引擎把延迟清零 */
@keyframes h02hang {
  0% { opacity: 0; translate: 0 -46px; rotate: 16deg; }
  20% { opacity: 1; translate: 0 0; rotate: -9deg; }
  42% { rotate: 5deg; }
  62% { rotate: -2.6deg; }
  80% { rotate: 1.1deg; }
  100% { opacity: 1; translate: 0 0; rotate: 0deg; }
}
#p02 .h02-sw { position: absolute; left: 0; top: 0; width: 100%; transform-origin: 50% 0; animation: h02idle var(--sw) ease-in-out infinite alternate; }
#p02 .h02-hg.k1 .h02-sw { animation-delay: -2.1s; }
#p02 .h02-hk .h02-sw { animation-delay: -3.3s; }
#p02 .h02-hg.k2 .h02-sw { animation-delay: -4.3s; }
@keyframes h02idle { 0% { rotate: -.7deg; } 100% { rotate: .7deg; } }

/* 挂点（线上一颗小钉）、细绳、小夹子 */
#p02 .h02-pin { position: absolute; left: 50%; top: -5px; width: 10px; height: 10px; margin-left: -5px; border-radius: 50%; background: #CFCAC0; box-shadow: 0 1px 3px rgba(0, 0, 0, .5); }
#p02 .h02-str { position: absolute; left: 50%; top: 0; width: 1.5px; height: var(--L); margin-left: -.75px; background: rgba(244, 242, 236, .5); }
#p02 .h02-clip { position: absolute; left: 50%; top: calc(var(--L) - 6px); width: 24px; height: 18px; margin-left: -12px; border-radius: 5px 5px 3px 3px; background: linear-gradient(180deg, #D8D3C8, #8E897F); box-shadow: 0 2px 4px rgba(0, 0, 0, .45), inset 0 1px 0 rgba(255, 255, 255, .5); }
#p02 .h02-clip::after { content: ''; position: absolute; left: 4px; right: 4px; top: 6px; height: 2px; border-radius: 1px; background: rgba(11, 11, 13, .35); }

/* 卡片本体：深色面板、细框、底下一层影子 */
#p02 .h02-cd { position: absolute; left: 0; top: calc(var(--L) + 8px); width: 100%; box-sizing: border-box; padding: 18px; border: 1px solid var(--line-2); border-radius: 18px; background: linear-gradient(180deg, #1E1C18, #131210); box-shadow: 0 28px 60px rgba(0, 0, 0, .6), inset 0 1px 0 rgba(255, 255, 255, .06); transition: border-color 420ms var(--ez), box-shadow 420ms var(--ez); }
${CUR('.h02-cd')} { border-color: rgba(245, 196, 0, .85); box-shadow: 0 28px 60px rgba(0, 0, 0, .6), 0 0 0 1px rgba(245, 196, 0, .35), 0 0 40px rgba(245, 196, 0, .08); }
#p02 .h02-hd { display: flex; align-items: center; justify-content: space-between; height: 20px; font-size: 16px; line-height: 1; color: var(--mute); letter-spacing: .08em; }
#p02 .h02-hd b { font: 500 15px/1 var(--k-mono); color: var(--fg-2); letter-spacing: .04em; }
#p02 .h02-av { position: relative; height: ${AVH}px; margin-top: 14px; border-radius: 12px; overflow: hidden; background: var(--panel-2); }
#p02 .h02-av img { display: block; width: 100%; height: 100%; object-fit: cover; }
#p02 .h02-av.h02-ph::after { content: ''; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px rgba(244, 242, 236, .12); pointer-events: none; }
/* 没配照片的图块：第 1、3 张黄底 + 白色小机器人；第 2 张深底 + 黄色小机器人（底下一圈很淡的黄光） */
#p02 .h02-av.h02-me { background: radial-gradient(120% 90% at 50% 30%, #FFD84A, var(--yel) 55%, #DDAE00); }
#p02 .h02-av.h02-me2 { background: radial-gradient(80% 70% at 50% 62%, rgba(245, 196, 0, .16), rgba(245, 196, 0, 0) 70%), radial-gradient(120% 100% at 50% 30%, #2A2720, #141310); box-shadow: inset 0 0 0 1px rgba(244, 242, 236, .08); }
#p02 .h02-av .hb-glow { display: none; }
#p02 .h02-tt { display: flex; align-items: center; gap: 10px; margin: 16px 0 0; font-size: 32px; line-height: 1.25; font-weight: 700; color: var(--fg); white-space: nowrap; }
#p02 .h02-ft { display: flex; align-items: center; justify-content: space-between; margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--line); font: 400 15px/1 var(--k-mono); color: var(--mute); letter-spacing: .06em; }
#p02 .h02-ft i { width: 10px; height: 10px; border-radius: 50%; background: var(--line-2); transition: background-color 420ms var(--ez); }
${CUR('.h02-ft i')} { background: var(--yel); }
#p02 .h02-todo { display: inline-flex; align-items: center; height: 26px; padding: 0 9px; border: 1px dashed rgba(245, 196, 0, .7); border-radius: 6px; color: var(--yel); font-size: 16px; font-weight: 500; font-style: normal; line-height: 1; letter-spacing: 0; }
@media (prefers-reduced-motion: reduce) { #p02 .h02-dust i, #p02 .h02-sw { animation: none !important; } #p02 .h02-hg.on { animation: none; } }
`,
    mount(root) {
      const hgs = [...root.querySelectorAll('.h02-hg')];
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      hgs.forEach((h) => h.addEventListener('animationend', (e) => { if (e.animationName === 'h02hang') h.classList.remove('hang'); }));
      // 让第 a..b 张卡荡进来，gap 毫秒错开一张；先摘掉再加，保证从头播
      const hang = (a, b, d0, gap) => {
        hgs.forEach((h) => h.classList.remove('hang'));
        if (reduced) return;
        void root.offsetWidth;
        for (let k = a; k <= b; k++) { hgs[k].style.setProperty('--hd', `${d0 + (k - a) * gap}ms`); hgs[k].classList.add('hang'); }
      };
      // 每张卡上的小机器人（配了照片的卡没有）：卡挂上时探头；后面每挂一张，前面的机器人笑一下
      const bots = hgs.map((h) => (window.HomeBot ? HomeBot.ctl(h.querySelector('.h02-hb')) : null));
      const live = () => bots.filter(Boolean);
      return {
        on(s, o) {
          live().forEach((b) => b.base('vw'));
          if (o.pre || o.instant) { hgs.forEach((h) => h.classList.remove('hang')); return; }
          if (o.dir > 0 && o.prev === s) hang(0, s, 420, 260);        // 进页 / 首页滚进舞台：线先画，卡一张张挂上
          else if (o.dir > 0 && s > o.prev) hang(o.prev + 1, s, 0, 260);
          else hgs.forEach((h) => h.classList.remove('hang'));
          if (o.dir <= 0 && o.prev !== s) return;
          bots.forEach((b, k) => { if (!b) return; if (k === s) b.peek(); else if (k < s) b.face('hp', 1500); });
        },
        enter() { live().forEach((b) => b.start()); },
        leave() { live().forEach((b) => b.stop()); },
        destroy() { live().forEach((b) => b.stop()); },
      };
    },
  });
})();
