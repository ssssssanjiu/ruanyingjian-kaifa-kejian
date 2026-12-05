/* P05 起源：一个词为什么突然流行。黑底主题（ink，v12 试点页）。
   S0 章节画面（引擎画：黄底整版，翻到 S1 时整块往上抽走）。
   S1 左边巨大的纸白「2025.2」，数字滚动到位，字下面刷出一道黄色粗下划线（黑底上的记号笔）；右边一张深色工牌（细描边）从上面掉下来，挂在图钉上晃两下停住。
   S2 日期往上退场，推文卡（本页的主卡：纸色底、墨黑字）从下面浮上来；英文逐词出（40ms 一个），三个短语依次刷上黄色记号笔。工牌留在右边。
   S3 工牌摘走；中文从推文卡背后抽出来，不带卡，直接排在黑底上，五行和英文逐行对齐；三条线把短语横着连到对应那一行（卡里那段墨黑、卡外那段纸白），两边的短语成对跳一下。
   S4 中文收回推文卡背后消失，推文卡缩到左上、收掉投影当陪衬；右边甩进 MIT 封面（浏览器框，这一屏的主卡），中间画一个箭头；底下画一道纸白粗线，出结论，最后盖一个章。 */
(() => {
  // 五行英文 / 五行中文，同一行一一对应；[[ ]] 里是关键短语。引文句末也不放句号（v12）
  const ROWS = [
    ["There's a new kind of coding", '我把这种新编程方式'],
    ["I call 'vibe coding', where you fully", '叫做 Vibe Coding：'],
    ['[[give in to the vibes]],', '[[完全沉浸在氛围里]]，'],
    ['[[embrace exponentials]],', '[[拥抱指数级增长]]，'],
    ['and [[forget that the code even exists]]', '然后[[忘记代码的存在]]'],
  ];
  let wi = 0, ki = 0;
  const words = (txt) => txt.split(/(\s+)/).filter((w) => w.length).map((w) => (/^\s+$/.test(w) ? ' ' : `<span class="w" data-in="2" style="--d:${wi++}">${w}</span>`)).join('');
  const enRow = (src) => {
    let h = '', lead = false;
    src.split(/(\[\[.+?\]\])/).forEach((seg) => {
      const m = seg.match(/^\[\[(.+)\]\]$/);
      if (!m) { h += words(seg); return; }
      lead = true;
      const inner = words(m[1]);
      h += `<span class="k" data-k="${ki}"><i class="hl" data-in="2" style="--d:${wi}"></i>${inner}</span>`;
      ki++;
    });
    return `<div class="er"><span class="tx">${h}</span>${lead ? `<i class="ld" data-in="3" data-out="4" style="--i:${ki - 1}"><i class="ld-x"></i></i>` : ''}</div>`;
  };
  let ci = 0;
  const zhRow = (src, r) => `<div class="cr" data-in="3" style="--r:${r}">${src.replace(/\[\[(.+?)\]\]/g, (_, t) => `<b class="c" data-c="${ci++}">${t}</b>`)}</div>`;
  const roll = (d, i) => `<span class="dg" style="--v:${10 + +d};--i:${i}"><span class="st">${'01234567890123456789'.split('').map((c) => `<b>${c}</b>`).join('')}</span></span>`;

  Deck.page({
    id: 'p05', mod: 1, short: '起源', title: '起源：一个词为什么突然流行', states: 5, lift: [0, 0, -34, -34, -34], theme: 'ink',
    steps: ['时间', '原话', '意思', '出圈'],
    chapter: { no: '一', title: 'Vibe Coding', sub: '一种新的写程序的方式' },
    html: `
<div class="dt" data-out="2" aria-label="2025.2">
  <i class="dt-hl"></i>
  <div class="dt-n">${'2025'.split('').map(roll).join('')}<span class="dt-pt">.</span>${roll('2', 4)}</div>
</div>

<div class="bd fx-fade" data-in="1" data-out="3">
  <div class="bd-sw">
    <div class="bd-c">
      <i class="bd-slot"></i>
      <div class="bd-av">AK</div>
      <b class="bd-n">Andrej Karpathy</b>
      <span class="bd-u">@karpathy</span>
      <i class="bd-cut"></i>
      <div class="bd-tags"><span class="bd-t y">OpenAI 联合创始人</span><span class="bd-t">前特斯拉 AI 负责人</span></div>
      <i class="bd-bar"></i>
    </div>
    <i class="bd-pin"></i>
  </div>
</div>

<div class="duo">
  <div class="tw" data-in="2" data-ix data-zoom="assets/v11/img/tweet_cn.png" title="点开看原推文截图">
    <div class="tw-h">
      <i class="tw-av">AK</i>
      <div class="tw-who"><b class="tw-n">Andrej Karpathy</b><span class="tw-u">@karpathy · 2025.2</span></div>
    </div>
    <div class="tw-q">${ROWS.map((r) => enRow(r[0])).join('')}</div>
  </div>
  <div class="zh" data-in="3" data-out="4" aria-label="中文">
    <div class="zh-h"><i>译</i><b>中文</b></div>
    ${ROWS.map((r, i) => zhRow(r[1], i)).join('')}
  </div>
</div>

<svg class="arw" viewBox="0 0 170 40" aria-hidden="true"><path class="draw" data-in="4" style="--i:3" pathLength="1" d="M4 20 H162 M148 7 L164 20 L148 33"/></svg>

<div class="mit" data-in="4" style="--i:1" data-ix data-zoom="assets/v11/img/mit_cover.png" title="点开看大图">
  <div class="mit-url"><i></i><span>MIT Technology Review</span></div>
  <img src="assets/v11/img/mit_cover.png" alt="MIT Technology Review：What is vibe coding, exactly?">
</div>

<div class="concl">
  <i class="c-rule" data-in="4" style="--i:5"></i>
  <p class="c-t fx-left" data-in="4" style="--i:7">一条推文里随口起的名字，很快成了全行业都在说的词</p>
  <div class="stp fx-stamp" data-in="4" style="--i:11"><span>柯林斯词典</span><b>2025 年度词汇</b></div>
</div>`,
    css: `
/* ---------- S1 日期：巨大的纸白 Anton 数字，滚动到位；黑底上的记号笔改成字下面的一道黄色粗下划线 ---------- */
#p05 .dt { position: absolute; left: 250px; top: 372px; }
#p05 .dt:not(.on) { translate: 0 -56px !important; }
#p05 .dt { transition-duration: 420ms; }
#p05 .dt-n { position: relative; display: flex; font: 400 220px/1 var(--k-disp); color: var(--fg); }
#p05 .dg { display: inline-block; height: 1.04em; overflow: hidden; }
#p05 .dg .st { display: flex; flex-direction: column; translate: 0 0; transition: translate 1400ms cubic-bezier(.16,.84,.22,1); transition-delay: calc(var(--i) * 90ms); }
#p05 .dg b { display: block; height: 1.04em; line-height: 1.04em; font-weight: inherit; text-align: center; }
#p05.s1 .dg .st { translate: 0 calc(var(--v) * -1.04em); }
#p05 .dt-pt { line-height: 1.04em; }
#p05 .dt-hl { position: absolute; left: -10px; right: -12px; bottom: -6px; height: 14px; border-radius: 2px; background: var(--yel); transform-origin: 0 50%; scale: 0 1; transition: scale 620ms var(--ez-out) 1050ms; }
#p05.s1 .dt-hl { scale: 1 1; }

/* ---------- 工牌：实物，不算卡片。深色机身 + 2px 半透明纸白描边（和手机框同一个写法），挂在图钉上，S1 从上面掉下来晃两下 ---------- */
#p05 .bd { position: absolute; left: 980px; top: 214px; width: 400px; scale: .9; transform-origin: 50% 0; }
#p05 .bd.off { translate: 190px 30px !important; rotate: 9deg; }
#p05 .bd { transition-duration: 480ms; }
#p05 .bd-sw { position: relative; transform-origin: 50% 36px; }
#p05.cur .bd.on .bd-c { animation: bdSway 4.6s ease-in-out infinite alternate; }
@keyframes bdSway { from { rotate: -.7deg; } to { rotate: .7deg; } }
#p05 .bd-c { position: relative; transform-origin: 50% 36px; height: 548px; border-radius: 26px; background: var(--panel); border: 2px solid rgba(244, 242, 236, .3); color: var(--fg); display: flex; flex-direction: column; align-items: center; overflow: hidden; }
#p05 .bd-c::after { content: ''; position: absolute; inset: 0; background-image: var(--tex-grain-light); background-size: 260px; opacity: .07; pointer-events: none; }
#p05 .bd-slot { margin-top: 26px; width: 78px; height: 16px; border-radius: 8px; background: var(--blk); box-shadow: inset 0 0 0 1.5px rgba(244, 242, 236, .22); }
#p05 .bd-pin { position: absolute; left: 50%; top: 20px; width: 34px; height: 34px; margin-left: -17px; border-radius: 50%; background: radial-gradient(circle at 36% 32%, #FFE680 0 18%, var(--yel) 34%, #C99E00 100%); box-shadow: 0 0 0 3px var(--panel); }
#p05 .bd-av { margin-top: 30px; width: 140px; height: 140px; border-radius: 50%; background: var(--yel); color: var(--blk); display: flex; align-items: center; justify-content: center; font: 400 66px/1 var(--k-disp); letter-spacing: .02em; }
#p05 .bd-n { margin-top: 26px; font: 800 36px/1.15 var(--k-latin); letter-spacing: -.005em; }
#p05 .bd-u { margin-top: 8px; font: 500 23px/1.2 var(--k-mono); color: var(--mute); letter-spacing: .04em; }
#p05 .bd-cut { align-self: stretch; margin: 26px 0 0; height: 0; border-top: 2px dashed var(--line-2); }
#p05 .bd-tags { margin-top: 24px; display: flex; flex-direction: column; align-items: center; gap: 12px; }
#p05 .bd-t { height: 50px; padding: 0 20px; border-radius: 999px; display: inline-flex; align-items: center; font-size: 26px; font-weight: 600; border: 1.5px solid var(--line-2); }
#p05 .bd-t.y { background: var(--yel); color: var(--blk); border-color: var(--yel); }
#p05 .bd-bar { margin-top: auto; margin-bottom: 26px; width: 250px; height: 30px; opacity: .5; background: repeating-linear-gradient(90deg, var(--fg) 0 3px, transparent 3px 6px, var(--fg) 6px 7px, transparent 7px 11px, var(--fg) 11px 15px, transparent 15px 17px); }

/* ---------- 推文卡 + 中文：一个组。S4 整组缩小移到左上（只动 translate / scale） ---------- */
#p05 .duo { position: absolute; left: 201px; top: 252px; font-size: 34px; transform-origin: 0 0; transition: translate 760ms var(--ez-out), scale 760ms var(--ez-out); }
#p05.s4 .duo { translate: -105px -62px; scale: .76; }
/* 主卡：纸色底、墨黑字、不加边框；卡里面局部换回纸面的那套变量 */
#p05 .tw { --fg: #0B0B0D; --fg-2: #33363C; --mute: #63676F; --line: #E3E2DC; --line-2: #C9C8C1;
  position: relative; z-index: 2; width: 18.8em; padding: .9em 1.2em 1em; border-radius: 22px; background: var(--card); color: var(--card-fg); box-shadow: var(--card-shadow); cursor: zoom-in; transition-duration: 640ms; transition-timing-function: var(--ez-out); }
#p05 .tw:not(.on) { translate: 0 80px !important; rotate: -2.5deg; }
/* S4 推文卡退成陪衬：收掉投影（这一屏的主卡是 MIT 封面） */
#p05.s4 .tw { box-shadow: none; }
#p05 .tw-h { display: flex; align-items: center; gap: 16px; height: 68px; margin-bottom: .5em; }
#p05 .tw-av { flex: none; width: 68px; height: 68px; border-radius: 50%; background: var(--blk); color: var(--yel); display: flex; align-items: center; justify-content: center; font: 400 28px/1 var(--k-disp); font-style: normal; letter-spacing: .03em; }
#p05 .tw-who { display: flex; flex-direction: column; gap: 4px; }
#p05 .tw-n { font: 800 27px/1.1 var(--k-latin); }
#p05 .tw-u { font: 500 25px/1.15 var(--k-latin); color: var(--mute); }
#p05 .tw-q { font: 500 1em var(--k-latin); color: var(--card-fg); letter-spacing: -.003em; }
#p05 .er { position: relative; display: flex; align-items: center; height: 1.55em; white-space: nowrap; }
#p05 .tx { flex: none; }
#p05 .w { display: inline-block; transition-duration: 260ms; transition-delay: calc(420ms + var(--d) * 40ms); }
#p05 .k { position: relative; z-index: 0; display: inline-block; white-space: nowrap; }
/* 记号笔：在纸色主卡里照旧垫在字后面，短语最后一个词出完后从左往右刷过去 */
#p05 .k .hl { position: absolute; z-index: -1; left: -.12em; right: -.12em; top: .2em; bottom: -.02em; background: var(--yel); transform-origin: 0 50%; transition: scale 460ms var(--ez-out), opacity 1ms; transition-delay: calc(560ms + var(--d) * 40ms); }
#p05 .k .hl:not(.on) { translate: none !important; scale: 0 1; opacity: 1; }
/* 连线：从短语末尾横着拉到中文那一行。卡里那段墨黑（.ld，伸到卡边），卡外那段纸白（.ld-x），端点圆点各随所在那段的颜色。
   压在卡片黄投影上的那一小段（--sx，等于投影的横向偏移 8px）也用墨黑，不然纸白落在黄上看着像断了 */
#p05 .ld { position: relative; flex: 1; height: 2.5px; margin: 0 -1.2em 0 .4em; background: var(--card-fg); transform-origin: 0 50%; transition: scale 520ms var(--ez-out), opacity 160ms; transition-delay: calc(640ms + var(--i) * 170ms); }
#p05 .ld-x { --sx: 8px; position: absolute; left: 100%; top: 0; height: 100%; width: 4em; background: linear-gradient(90deg, var(--card-fg) 0 var(--sx), var(--rule) var(--sx)); }
#p05 .ld::before, #p05 .ld-x::after { content: ''; position: absolute; top: 50%; width: 11px; height: 11px; margin-top: -5.5px; border-radius: 50%; }
#p05 .ld::before { left: -4px; background: var(--card-fg); } #p05 .ld-x::after { right: -6px; background: var(--rule); }
#p05 .ld:not(.on) { translate: none !important; scale: 0 1; }
#p05.s4 .ld { transition-delay: 0s; transition-duration: 120ms; }

/* 中文：不带卡，直接排在黑底上；留着原来的内边距，五行和英文逐行对齐。从推文卡背后抽出来（推文卡在上层，挡住还没抽出来的部分） */
#p05 .zh { position: absolute; left: 0; top: 0; z-index: 1; width: 12.4em; padding: .9em 1.2em 1em; color: var(--fg); translate: 1.4em .6em; transition: translate 780ms var(--ez-out), rotate 780ms var(--ez-out), opacity 260ms linear; }
#p05 .zh:not(.on) { translate: 1.4em .6em !important; }
#p05.s3 .zh { translate: 22.8em 0; }
#p05 .zh-h { display: flex; align-items: center; gap: 16px; height: 68px; margin-bottom: .5em; }
#p05 .zh-h i { width: 68px; height: 68px; border-radius: 14px; border: 1.5px solid var(--line-2); color: var(--fg); display: flex; align-items: center; justify-content: center; font-size: 34px; font-weight: 600; font-style: normal; }
#p05 .zh-h b { font-size: 30px; font-weight: 600; color: var(--fg-2); }
#p05 .cr { height: 1.55em; display: flex; align-items: center; white-space: nowrap; font-weight: 600; transition-duration: 320ms; transition-delay: calc(420ms + var(--r) * 110ms); }
#p05 .cr:not(.on) { translate: 18px 0 !important; }
/* 原来黄卡上的黑底黄字块。卡去掉以后直接落在黑底上，照黑底记号笔的画法：纸白字，下面一道黄色粗下划线，行滑进来以后从左往右刷出来 */
#p05 .cr .c { position: relative; display: inline-block; padding-bottom: .1em; color: var(--fg); }
#p05 .cr .c::after { content: ''; position: absolute; left: -.04em; right: -.04em; bottom: 0; height: .16em; border-radius: 2px; background: var(--yel); transform-origin: 0 50%; transform: scaleX(0); transition: transform 460ms var(--ez-out) calc(700ms + var(--r) * 110ms); }
#p05 .cr.on .c::after { transform: none; }
#p05.back .cr .c::after { transition-delay: 0s; }

/* ---------- S4：箭头、MIT 封面（浏览器框 = 这一屏的主卡）、结论、盖章 ---------- */
#p05 .arw { position: absolute; left: 676px; top: 340px; width: 170px; height: 40px; overflow: visible; }
#p05 .arw path { fill: none; stroke: var(--fg); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
#p05 .mit { --fg: #0B0B0D; --fg-2: #33363C; --mute: #63676F; --line: #E3E2DC; --line-2: #C9C8C1;
  position: absolute; left: 944px; top: 190px; width: 560px; border-radius: 16px; overflow: hidden; background: var(--card); box-shadow: var(--card-shadow); cursor: zoom-in; transition-duration: 680ms; transition-timing-function: var(--ez-out); }
#p05 .mit:not(.on) { translate: 160px 0 !important; rotate: 5deg; }
#p05 .mit-url { height: 46px; display: flex; align-items: center; gap: 14px; padding: 0 16px; border-bottom: 1.5px solid rgba(11, 11, 13, .14); font: 500 20px/1 var(--k-latin); color: var(--fg-2); }
#p05 .mit-url i { width: 52px; height: 14px; flex: none; background: radial-gradient(circle at 7px 7px, var(--blk) 5px, transparent 6px), radial-gradient(circle at 26px 7px, var(--blk) 5px, transparent 6px), radial-gradient(circle at 45px 7px, var(--yel) 5px, transparent 6px); }
#p05 .mit-url span { flex: 1; height: 28px; border-radius: 6px; background: #fff; border: 1.5px solid var(--line-2); display: flex; align-items: center; padding: 0 12px; }
#p05 .mit img { display: block; width: 100%; height: 350px; object-fit: cover; object-position: 50% 0; }
#p05 .concl { position: absolute; left: 96px; right: 96px; top: 652px; height: 150px; }
#p05 .c-rule { position: absolute; left: 0; right: 340px; top: 0; height: 4px; background: var(--rule); transform-origin: 0 50%; transition: scale 760ms var(--ez-out), opacity 1ms; transition-delay: calc(var(--i) * 90ms); }
#p05 .c-rule:not(.on) { translate: none !important; scale: 0 1; opacity: 1; }
#p05 .c-t { position: absolute; left: 0; top: 36px; margin: 0; font-size: 34px; line-height: 1.3; font-weight: 600; -webkit-text-stroke: .012em currentColor; }
/* 盖章：黄块墨黑字，黑底上不要黑边和黑投影，外面套一圈黄色细线当章框 */
#p05 .stp { position: absolute; right: 18px; top: -26px; padding: 16px 26px 18px; background: var(--yel); color: var(--blk); border-radius: 10px; outline: 2px solid var(--yel); outline-offset: 5px; rotate: -5deg; display: flex; flex-direction: column; align-items: flex-start; gap: 4px; }
#p05 .stp:not(.on) { rotate: -16deg; scale: 1.7; }
#p05 .stp span:first-child { font-size: 22px; font-weight: 600; letter-spacing: .12em; }
#p05 .stp b { font-size: 34px; line-height: 1.15; font-weight: 600; -webkit-text-stroke: .015em currentColor; }
#p05 .stp .todo { margin: 4px 0 0; }

/* 往回翻：逐个出场的延时清零，立刻退场 */
#p05.back .w, #p05.back .hl, #p05.back .ld, #p05.back .cr, #p05.back .dg .st, #p05.back .dt-hl, #p05.back .c-rule { transition-delay: 0s !important; }
`,
    mount(root, api) {
      const $ = (q) => root.querySelector(q);
      const sw = $('.bd-sw');
      // S1：工牌从上面掉下来，挂在图钉上晃几下停住
      const drop = () => sw.animate([
        { translate: '0 -780px', rotate: '-14deg', opacity: 0, easing: 'cubic-bezier(.4,0,.7,1)' },
        { translate: '0 0', rotate: '8deg', opacity: 1, offset: 0.34, easing: 'ease-in-out' },
        { rotate: '-4.5deg', offset: 0.56, easing: 'ease-in-out' },
        { rotate: '2.2deg', offset: 0.75, easing: 'ease-in-out' },
        { rotate: '-.8deg', offset: 0.89, easing: 'ease-in-out' },
        { translate: '0 0', rotate: '0deg', opacity: 1 },
      ], { duration: 1750, delay: 240, fill: 'backwards' });
      // S3：三对短语依次一起跳一下，看清谁对谁
      const pairs = [0, 1, 2].map((i) => [$(`.tw-q .k[data-k="${i}"]`), $(`.zh .c[data-c="${i}"]`)]);
      const pulse = () => pairs.forEach(([a, b], i) => [a, b].forEach((el) => {
        if (el) el.animate([{ scale: '1' }, { scale: '1.09' }, { scale: '1' }], { duration: 620, delay: 1350 + i * 260, easing: 'ease-in-out' });
      }));
      return {
        on(s, o) {
          if (o.instant || api.reduced || o.dir <= 0) return;
          if (s === 1) drop();
          if (s === 3) pulse();
        },
      };
    },
  });
})();
