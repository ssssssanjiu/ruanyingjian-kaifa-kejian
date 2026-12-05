/* P06 是什么：拆开看这两个词。黑底主题（ink，v12）。
   左边三个词条「词｜意思」，直接排在黑底上，各套一圈细线框；右边推文中文截图是这一屏的主卡（纸底、黄色硬投影）。
   一块深色面板（亮一点的细框、左边一道黄色短竖条）跟着讲到的那一行走；截图上一道黄色记号笔跟着讲到的那句走。
   每个词条右边一个线描小图标，讲到哪行，哪行的图标变黄、动起来：Vibe 的信号一圈圈往外发；Coding 的尖括号一开一合；Vibe Coding 括号里的波一上一下地振。
   S0 三个词条从下面依次浮上来、转正；截图从右边甩进来。
   S1 面板落到第一行；意思变字；记号笔刷出「完全跟着感觉走」。
   S2 面板滑到第二行；Code 先退格 e，再每 60ms 打出 i n g，光标闪两下消失。
   S3 第二行意思变字；记号笔飞到「几乎不怎么碰键盘」。
   S4 面板滑到第三行；「氛围」变弱字色、被一道纸白线划掉后掉走，「“摆烂式”」黄底黑字的章从上面掉下来轻弹一下；记号笔飞到最后一句（跨两行，第二段随后刷出）。 */
(() => {
  // 记号笔坐标：按 tweet_cn.png（680×455）实测的字迹外框，各留 6px / 5px 边。用百分比，截图显示多大都对得上
  const IW = 680, IH = 455;
  const box = (x, y, w, h) => `left:${(x / IW * 100).toFixed(3)}%;top:${(y / IH * 100).toFixed(3)}%;width:${(w / IW * 100).toFixed(3)}%;height:${(h / IH * 100).toFixed(3)}%`;
  const HL = {
    a: [435, 78, 143, 28],    // 第 1 行「完全跟着感觉走」
    b: [321, 166, 161, 28],   // 第 4 行「几乎不怎么碰键盘」
    c: [415, 343, 237, 28],   // 第 10 行「我只是看看、说说、运行一」
    d: [16, 372, 161, 28],    // 第 11 行「下、复制粘贴一下」
  };
  // 版面：两栏都以 y≈490 为中线（内容区 160–860 的中间略偏上）
  const RX = 96, RW = 704, RH = 120, RG = 24, RY = 286;     // 三个词条（比原来宽 40px，右边放小图标）
  const TX = 864, TW = 640, TY = 276;                         // 截图卡（图片四周各裁掉 3px：原图自带的灰边和黑角）
  const top = (k) => RY + k * (RH + RG);
  const rowPos = [0, 1, 2].map((k) => `#p06 .r${k + 1} { top: ${top(k)}px; }`).join('\n');

  /* 词条右边的小图标（40 格线描）：.a 是会动的部分 */
  const GLYPH = [
    // Vibe：一个点往外发三圈信号
    `<circle class="g-dot" cx="9" cy="20" r="3.2"/>
     <path class="a" style="--k:0" d="M15.4 14.3A8.5 8.5 0 0 1 15.4 25.7"/>
     <path class="a" style="--k:1" d="M19.7 9.8A15 15 0 0 1 19.7 30.2"/>
     <path class="a" style="--k:2" d="M24 5.3A21.5 21.5 0 0 1 24 34.7"/>`,
    // Coding：尖括号一开一合
    `<path class="a l" d="M12 11.5L4 20l8 8.5"/><path class="a r" d="M28 11.5l8 8.5-8 8.5"/><path d="M23.2 8.5l-6.4 23"/>`,
    // Vibe Coding：括号里一道波
    `<path d="M11 11.5L3 20l8 8.5"/><path d="M29 11.5l8 8.5-8 8.5"/><path class="a" d="M14 20q3-6.5 6 0t6 0"/>`,
  ];
  const ACT = ['1-1', '2-3', '4'];                            // 哪几个状态讲到这一行
  const glyph = (k) => `<span class="gl g${k}" data-at="${ACT[k]}:act" aria-hidden="true"><svg viewBox="0 0 40 40" width="40" height="40">${GLYPH[k]}</svg></span>`;

  Deck.page({
    id: 'p06', mod: 1, short: '是什么', title: '是什么：拆开看这两个词', states: 5, lift: -8, chain: false, theme: 'ink',
    steps: ['拆开看', 'Vibe', 'Coding', '编程', '摆烂式'],
    html: `
${[0, 1, 2].map((k) => `<i class="rb r${k + 1}" data-in="0" style="--i:${k}"></i>`).join('')}
<i class="yc" data-in="1"></i>
<div class="rt r1" data-in="0" style="--i:0">
  <div class="wd">Vibe</div><i class="vb"></i>
  <div class="mn"><span class="swap" data-swap="1"><b>感应、氛围</b><b>你想要的感觉、
效果、玩法和体验</b></span></div>
  ${glyph(0)}
</div>
<div class="rt r2" data-in="0" style="--i:1">
  <div class="wd">Cod<span class="tl"><span class="ing"><i>i</i><i>n</i><i>g</i></span><span class="e">e</span></span><i class="caret"></i></div><i class="vb"></i>
  <div class="mn"><span class="swap" data-swap="3"><b>代码</b><b>写代码、编程</b></span></div>
  ${glyph(1)}
</div>
<div class="rt r3" data-in="0" style="--i:2">
  <div class="wd">Vibe Coding</div><i class="vb"></i>
  <div class="mn"><span class="m3"><span class="old strike" data-at="4:struck">氛围</span><span class="new">“摆烂式”</span><span class="tail">编程</span></span></div>
  ${glyph(2)}
</div>
<div class="tw" data-in="0" style="--i:2.5" data-ix data-zoom="assets/v11/img/p06/tweet_cn_zoom.png" title="点开看大图">
  <div class="im">
    <img src="assets/v11/img/tweet_cn.png" alt="Karpathy 推文中文截图">
    <i class="hl fl" data-in="1"></i>
    <i class="hl hl2" data-in="4"></i>
  </div>
</div>`,
    css: `
/* ---------- 三个词条：细线框、面板、字三层分开，面板才能垫在字下面、在词条之间滑动 ---------- */
#p06 .rb, #p06 .yc, #p06 .rt { position: absolute; left: ${RX}px; width: ${RW}px; height: ${RH}px; border-radius: 20px; }
${rowPos}
#p06 .rb { z-index: 1; border: 1.5px solid var(--line-2); }
#p06 .yc { z-index: 2; top: ${top(0)}px; background: var(--panel-2); border: 1.5px solid rgba(244, 242, 236, .55);
  box-shadow: inset 0 1px 0 rgba(244, 242, 236, .08), inset 0 0 34px rgba(244, 242, 236, .045); }
/* 面板左边一道黄色短竖条：「讲到这一行」 */
#p06 .yc::before { content: ''; position: absolute; left: 11px; top: 30px; bottom: 30px; width: 5px; border-radius: 3px; background: var(--yel); }
#p06 .rt { z-index: 3; display: grid; grid-template-columns: 268px 2px 1fr 40px; column-gap: 26px; align-items: center; padding: 0 26px 0 30px; }
/* 进场：从下面浮上来，同时从 -2.5° 转正；细线框和字用同一套参数，一起走 */
#p06 .rb, #p06 .rt { transition-duration: 620ms; transition-timing-function: var(--ez-out); transition-delay: calc(var(--i) * 110ms); }
#p06 .rb:not(.on), #p06 .rt:not(.on) { translate: 0 70px !important; rotate: -2.5deg; }
/* 面板：S1 从上面落下来，S2 / S4 滑到下一行（带一点回弹） */
#p06 .yc { transition: translate 600ms cubic-bezier(.3, 1.25, .5, 1), rotate 600ms var(--ez-out), opacity 200ms linear; }
#p06 .yc:not(.on) { translate: -18px -46px !important; rotate: -4deg; }
#p06.s2 .yc { translate: 0 ${RH + RG}px; }
#p06.s4 .yc { translate: 0 ${2 * (RH + RG)}px; }

#p06 .wd { position: relative; font: 400 56px/1 var(--k-disp); letter-spacing: .01em; color: var(--fg); white-space: nowrap; }
#p06 .vb { display: block; width: 2px; height: 56px; background: var(--line-2); }
#p06 .mn { font-size: 32px; line-height: 1.3; font-weight: 600; -webkit-text-stroke: .012em currentColor; color: var(--fg); }
#p06 .mn .swap > b { align-self: center; white-space: pre-line; }
/* 变字的金色闪光会把字闪没，这页不用 */
#p06 .swap > b:last-child::after { display: none; }

/* 小图标：平时是淡淡的纸白线描；讲到这一行时变黄、动起来（循环只在当前页跑） */
#p06 .gl { display: block; width: 40px; height: 40px; }
#p06 .gl svg { display: block; overflow: visible; fill: none; stroke: rgba(244, 242, 236, .42); stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; transition: stroke 260ms linear 220ms; }
#p06 .gl .g-dot { fill: rgba(244, 242, 236, .42); stroke: none; transition: fill 260ms linear 220ms; }
#p06 .gl.act svg { stroke: var(--yel); }
#p06 .gl.act .g-dot { fill: var(--yel); }
#p06 .gl .a { transform-box: fill-box; transform-origin: center; }
#p06.cur .g0.act .a { animation: p06sig 1.8s ease-out calc(600ms + var(--k) * 220ms) infinite; }
@keyframes p06sig { 0%, 100% { opacity: .2; } 25% { opacity: 1; } 60% { opacity: .2; } }
#p06.cur .g1.act .a.l { animation: p06bl 1.6s ease-in-out 600ms infinite alternate; }
#p06.cur .g1.act .a.r { animation: p06br 1.6s ease-in-out 600ms infinite alternate; }
@keyframes p06bl { 0%, 30% { translate: 0 0; } 100% { translate: -3px 0; } }
@keyframes p06br { 0%, 30% { translate: 0 0; } 100% { translate: 3px 0; } }
#p06.cur .g2.act .a { animation: p06wv 1.1s ease-in-out 900ms infinite alternate; }
@keyframes p06wv { 0% { scale: 1 1; } 100% { scale: 1 -1; } }

/* Code → Coding：e 叠在 ing 的起点上；打字时 e 退格消失，i n g 逐个出现 */
#p06 .tl { position: relative; display: inline-block; }
#p06 .ing i { font-style: normal; opacity: 0; }
#p06 .e { position: absolute; left: 0; top: 0; }
#p06.s2 .ing i { opacity: 1; }
#p06.s2 .e { opacity: 0; }
#p06 .caret { position: absolute; left: 0; top: .04em; width: 4px; height: .92em; border-radius: 2px; background: var(--fg); opacity: 0; pointer-events: none; }

/* 第三行：「氛围」变弱字色、被纸白线划掉后让位，「“摆烂式”」黄底黑字的章落进来 */
#p06 .m3 { position: relative; display: inline-flex; align-items: center; white-space: nowrap; }
#p06 .m3 .new { display: none; margin-right: .14em; padding: .04em .18em .06em; border-radius: 7px; background: var(--yel); color: var(--blk); -webkit-text-stroke: .012em currentColor; }
#p06.s4 .m3 .new { display: inline-block; }
#p06 .m3 .old { transition: color 200ms var(--ez) 480ms; }
#p06 .m3 .old.struck { color: var(--mute); }
#p06.s4 .m3 .old { position: absolute; left: 0; top: 0; opacity: 0; }
#p06 .m3 .tail { display: inline-block; }
/* 划线等面板滑到第三行再划 */
#p06 .strike::after { left: -6%; right: -6%; top: 50%; height: 5px; margin-top: -2.5px; border-radius: 3px; background: var(--rule); transition-delay: 480ms; }

/* ---------- 截图卡：这一屏的主卡，纸底、黄色硬投影；图片四周裁掉 3px ---------- */
#p06 .tw { position: absolute; z-index: 1; left: ${TX}px; top: ${TY}px; width: ${TW}px; border-radius: 20px; overflow: hidden; background: var(--card); box-shadow: var(--card-shadow); cursor: zoom-in; transition-duration: 700ms; transition-timing-function: var(--ez-out); }
#p06 .tw:not(.on) { translate: 150px 0 !important; rotate: 5deg; }
#p06 .im { position: relative; margin: -3px; }
#p06 .im img { display: block; width: 100%; }
/* 记号笔：黄色垫在字下面（正片叠底，黑字不变色）；第一次出现从左往右刷，之后在句子之间飞 */
#p06 .hl { position: absolute; ${box(...HL.a)}; border-radius: 3px; background: var(--yel); mix-blend-mode: multiply; pointer-events: none; transform-origin: 0 50%; transition: scale 460ms var(--ez-out) 240ms, opacity 1ms; }
#p06 .hl:not(.on) { translate: none !important; scale: 0 1; opacity: 1; }
#p06.s3 .hl { ${box(...HL.b)}; }
#p06.s4 .hl { ${box(...HL.c)}; }
#p06 .hl.hl2 { ${box(...HL.d)}; transition-delay: 520ms; }
`,
    mount(root, api) {
      const $ = (s) => root.querySelector(s);
      const wd2 = $('.r2 .wd'), e = $('.e'), ing = [...root.querySelectorAll('.ing i')], caret = $('.caret');
      const oldW = $('.m3 .old'), newW = $('.m3 .new'), tail = $('.m3 .tail');
      // 字母右边缘在 .wd 里的横坐标（不受画布缩放影响）
      const k = () => wd2.getBoundingClientRect().width / wd2.offsetWidth || 1;
      const xr = (el) => (el.getBoundingClientRect().right - wd2.getBoundingClientRect().left) / k();
      function typeIng() {
        // 时间轴：0 光标在 Code 后面；60 退格 e；120/180/240 打出 i n g；然后闪两下，1040 消失
        const xE = xr(e), xD = xE - e.getBoundingClientRect().width / k();
        const xs = [xE, xD, xr(ing[0]), xr(ing[1]), xr(ing[2])].map((x) => x + 5);
        const T = 1040, K = (t, x, op) => ({ offset: t / T, transform: `translateX(${x.toFixed(1)}px)`, opacity: op });
        caret.animate([
          K(0, xs[0], 1), K(59, xs[0], 1), K(60, xs[1], 1), K(119, xs[1], 1), K(120, xs[2], 1), K(179, xs[2], 1),
          K(180, xs[3], 1), K(239, xs[3], 1), K(240, xs[4], 1), K(519, xs[4], 1), K(520, xs[4], 0), K(759, xs[4], 0),
          K(760, xs[4], 1), K(1039, xs[4], 1), K(1040, xs[4], 0),
        ], { duration: T, easing: 'linear', delay: 260 });
        e.animate([{ opacity: 1 }, { opacity: 1 }], { duration: 320 });
        ing.forEach((el, j) => el.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 380 + j * 60 }));
      }
      function slacker() {
        // 面板先滑到第三行；500 起划线（CSS，延时同步）；820 起「“摆烂式”」从上面落下轻弹，「编程」往右让位，「氛围」往下掉着淡出
        const dx = newW.offsetWidth + parseFloat(getComputedStyle(newW).marginRight) - oldW.offsetWidth, D = 820;
        oldW.animate([{ opacity: 1, transform: 'none' }, { opacity: 1, transform: 'none', offset: D / 960 }, { opacity: 0, transform: 'translateY(22px)' }], { duration: 960, easing: 'ease-in' });
        newW.animate([
          { opacity: 0, transform: 'translateY(-70px) rotate(-6deg)' },
          { opacity: 1, transform: 'translateY(7px) rotate(2deg)', offset: .62 },
          { opacity: 1, transform: 'translateY(-3px) rotate(-1deg)', offset: .82 },
          { opacity: 1, transform: 'none' },
        ], { duration: 380, delay: D, easing: 'cubic-bezier(.3,.7,.4,1)', fill: 'backwards' });
        tail.animate([{ transform: `translateX(${-dx}px)` }, { transform: 'none' }], { duration: 320, delay: D, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
      }
      return {
        on(s, o) {
          if (o.instant || api.reduced || o.dir <= 0) return;
          if (s === 2) typeIng();
          if (s === 4) slacker();
        },
      };
    },
  });
})();
