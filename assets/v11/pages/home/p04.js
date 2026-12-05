/* P04 今日总览与路线图（首页大包装的最后一页，接龙）。
   S0 和 P03 的最后一个状态一模一样：黑底大字「我们还可以，自己做产品」（「自己做产品」用黄）；下面是路线的底线（虚线），
      左头「Demo」、右头「产品」（已经亮了，外面一圈光），上面各挂一句小字「跑一个 Demo」「做一个真正能用的产品」；四站的位置各有一个小黄点。
      路线和 S2 是同一条线、同一个缩放，只是低 110px。
   S1 大字和两句小字收走；三张模块卡在路线上面浮上来（三张一样的深色面板，黄色只用在编号上）。路线不动。
   S2 三张卡缩成顶部一行小标签；路线往上挪 110px 到位，然后一个小光点从 Demo 出发，一段一段把线描出来，
      到一站停一下：小黄点长成那一站的圆点（亮起来带一圈光），出站名、这一站讲的东西（小字，一到四行），再出一两张小缩略图；
      最后光点跑进「产品」，「产品」再闪一下。底部左边一行「用到的工具」，右边是 Moji 2 图片的出处。
      每站讲的东西和缩略图都是本页自己的（不在 Route 里，P16、P26 不受影响）。缩略图挂在线的另一侧，和站名、小字分在线的两边。
   S3 黄色从「产品」那里漫开，整页变黄（课件 P05 的 S0 是黄底章节页，进课件时看着像没换页）；扫到哪里，那里就换回纸面配色。路线下方出「进入课件」按钮。
   再按下一步或点按钮：首页盖一层 120ms 的黄，进 deck.html#p05.0（home.js 的 onNext）。 */
(() => {
  const MODS = [
    { no: '一', t: 'Vibe Coding', s: '一种新的写程序的方式', lat: true },
    { no: '二', t: '软件是什么', s: '摸不着的那一半' },
    { no: '三', t: '硬件是什么', s: '摸得着的那一半' },
  ];
  const cards = MODS.map((m, k) => `<div class="h04-mc k${k}" data-in="1" style="--i:${k}"><i class="h04-n">${m.no}</i><b class="h04-mt${m.lat ? ' lat' : ''}">${m.t}</b><span class="h04-ms">${m.s}</span></div>`).join('');
  const tags = MODS.map((m, k) => `<span class="h04-tg k${k}"><i>${m.no}</i><b class="${m.lat ? 'lat' : ''}">${m.t}</b></span>`).join('');
  const R = window.Route;
  /* 「产品」从 S0 起就是亮的（P03 S4 光点跑到头点亮的）；四站 S2 出来、出来就亮 */
  const RT = R ? R.html({ draw: [2, 2, 2, 2, 2], show: [2, 2, 2, 2], lit: [2, 2, 2, 2], end: 0 }) : '';
  /* 路线在本页的位置和缩放（S2 起和 P26 一样）；S0、S1 整条往下 DY */
  const RX = 113.7, RY = 290, RS = .9331, DY = 110;
  /* S2 的节奏：W0 开始走，一段 SEG 毫秒，每 STEP 毫秒走一段；ARR[k] = 光点到第 k+1 站的时刻（ARR[4] 是到「产品」） */
  const W0 = 560, STEP = 600, SEG = 440;
  const ARR = [0, 1, 2, 3, 4].map((k) => W0 + k * STEP + SEG);
  const EZ = 'cubic-bezier(.45, 0, .55, 1)';   // 和线段描边同一条缓动，光点一直骑在笔尖上

  /* 光点 + 四个小黄点（和 P03 S4 同一套）：小黄点 S0、S1 一直在；S2 光点到哪站，那站的小黄点就让给真正的站点 */
  const TAIL = [[1, .03], [2, .07], [3, .13]];
  const sparks = R ? R.stations.map((st, k) => `<i class="cm-sp" style="left:${st.x}px;top:${st.y}px;--k:${k}"></i>`).join('') : '';
  const COMET = R ? `<div class="cm" aria-hidden="true"><svg class="cm-tl" viewBox="0 0 1440 330" width="1440" height="330"><g class="cm-tg">${[...TAIL].reverse().map(([n]) => `<path class="cm-t${n}" pathLength="1" d="${R.path}"/>`).join('')}</g></svg>${sparks}<i class="cm-c"><i class="cm-a"><i class="cm-b"></i></i></i></div>` : '';

  /* 每站讲的东西：只用课件里有的。一组一行；k = 行首的小黄框（课件里的说法） */
  const LISTS = [
    [{ t: ['起源', '是什么', '怎么理解', '分类', '三个部分'] }],
    [{ t: ['江湖有拍', '先改别人的作品'] }],
    [{ k: '四步法', t: ['想清楚', '做出来', '改到满意', '存好上线'] }, { t: ['键盘试音盒 1.0 / 2.0', '手机钢琴', '手机桌宠', '手机吉他'] }],
    [{ t: ['软硬区别', '看拆机图'] }, { k: '嵌入式四件套', t: ['传感器', '主控', '执行器', '固件'] }, { t: ['主控三类', 'ESP32'] }, { t: ['Moji 2 上手', '控电脑', '换形象', '闪光灯'] }],
  ];
  /* 站名在上的站（1、3），小字摞在站名上面；站名在下的站（2、4），小字接在站名下面。LS_GAP = 小字和站名之间的空 */
  const NAME = 65, LS_GAP = 30;
  const LS = R ? R.stations.map((s, k) => {
    const up = s.y < 160, cx = RX + RS * s.x, cy = RY + RS * s.y;
    const pos = up ? `bottom:${(900 - (cy - NAME - LS_GAP)).toFixed(1)}px` : `top:${(cy + NAME + LS_GAP).toFixed(1)}px`;
    const rows = LISTS[k].map((g) => `<p>${g.k ? `<b class="h04-lk">${g.k}</b>` : ''}${g.t.map((x) => `<span>${x}</span>`).join('<i>·</i>')}</p>`).join('');
    return `<div class="h04-ls ${up ? 'up' : 'dn'}" data-in="2" style="left:${cx.toFixed(1)}px;${pos};--k:${k}">${rows}</div>`;
  }).join('') : '';

  /* 每站一两张小缩略图，只用课件里已有的图。放在线的另一侧，不碰字、不压线：
     站名在上的站（1、3），图挂在圆点下面；站名在下的站（2、4），图挂在圆点上面。
     ph = 手机框（机身黑、外圈半透明纸白，STYLE_INK 第 3 节）；sq = 方图；st = 图的裁切（object-position / 放大），推文只露头像、名字和头两行 */
  const IMG = 'assets/v11/img/';
  const THUMBS = [
    [{ src: IMG + 'tweet_cn.png', st: 'object-position:0 0;scale:1.9;transform-origin:3% 4%', alt: 'vibe coding 那条推文' }, { src: IMG + 'meme.png', st: 'object-position:50% 30%', alt: '梗图' }],
    [{ src: IMG + 'p16/th_jh.jpg', alt: '江湖有拍' }],
    [{ src: IMG + 'p16/th_p1.jpg', alt: '键盘试音盒' }, { src: IMG + 'shots/piano_mobile_land.png', ph: true, alt: '手机钢琴（横屏）' }],
    [{ src: 'assets/cases/moji/front.jpg', sq: true, alt: 'Moji 2' }],
  ];
  const TILT = [[-2, 1.6], [1.4], [-1.6, 1.8], [-1.4]];
  const TH = R ? R.stations.map((s, k) => {
    const lo = s.y < 160, cx = RX + RS * s.x, cy = RY + RS * s.y;
    return `<div class="h04-ig ${lo ? 'lo' : 'hi'}" style="left:${cx.toFixed(1)}px;top:${(lo ? cy + 54 : cy - 106).toFixed(1)}px">` +
      THUMBS[k].map((t, j) => `<figure class="h04-im${t.ph ? ' ph' : ''}${t.sq ? ' sq' : ''}" data-in="2" style="--i:${k};--j:${j};--tr:${TILT[k][j]}deg"><img src="${t.src}" alt="${t.alt}" draggable="false"${t.st ? ` style="${t.st}"` : ''}></figure>`).join('') + `</div>`;
  }).join('') : '';
  const TOOLS = ['Codex', 'GitHub', 'Vercel', '火山引擎'];

  Deck.page({
    id: 'p04', mod: 0, short: '路线图', title: '今日总览与路线图', states: 4, theme: 'ink', noHeader: true, chain: true,
    steps: ['接上', '三件事', '路线图', '进课件'],
    html: `
<i class="h04-yel" aria-hidden="true"></i><i class="h04-gr" aria-hidden="true"></i>
<p class="h04-hd" data-out="1"><span class="w">我们还可以，</span><span class="w k">自己做产品</span></p>
<p class="h04-cap c0" data-out="1">跑一个 Demo</p>
<p class="h04-cap c1" data-out="1">做一个真正能用的产品</p>
<div class="h04-mcs">${cards}</div>
<div class="h04-tgs" data-in="2">${tags}</div>
<div class="h04-rt" data-at="3:rt-lt">${RT}${COMET}</div>
<div class="h04-lss">${LS}</div>
<div class="h04-ims">${TH}</div>
<p class="h04-tl" data-in="2"><span>用到的工具</span>${TOOLS.map((t) => `<b>${t}</b>`).join('')}</p>
<p class="h04-cred" data-in="2">图：movecall「Moji 2」开源项目 · CC BY-SA 4.0</p>
<button type="button" class="h04-go fx-pop" data-in="3">进入课件<span aria-hidden="true">→</span></button>`,
    css: `
/* S3 的黄：一个圆从「产品」框那里放大，盖满整页（只动 scale） */
#p04 .h04-yel { position: absolute; left: 1352px; top: 339px; width: 200px; height: 200px; border-radius: 50%; background: var(--yel); scale: 0; transition: scale 820ms var(--ez-io); }
#p04.s3 .h04-yel { scale: 16; }
/* 往回翻：黄色收得快一点（路线已经换回黑底配色） */
#p04.back .h04-yel { transition-duration: 420ms; }
/* 黄底上的颗粒：和课件 P05 S0 章节页的黄一样（深色颗粒），黑底上看不出来，跟着黄色一起出来 */
#p04 .h04-gr { position: absolute; inset: 0; pointer-events: none; background-image: var(--tex-grain); background-size: 260px; opacity: 0; transition: opacity 600ms linear 200ms; }
#p04.s3 .h04-gr { opacity: .2; }
#p04.back .h04-gr { transition: opacity 200ms linear; }

/* S0：和 P03 S4 停下来的那一帧一字不差（大字、两句小字、路线底线、两头、四个小黄点） */
#p04 .h04-hd { position: absolute; left: 0; right: 0; top: 290px; margin: 0; text-align: center; font-size: 68px; line-height: 84px; font-weight: 600; -webkit-text-stroke: .015em currentColor; white-space: nowrap; color: var(--fg); pointer-events: none; }
#p04 .w { display: inline-block; }
#p04 .w.k { color: var(--yel); }
#p04 .h04-cap { position: absolute; margin: 0; font-size: 22px; line-height: 28px; white-space: nowrap; pointer-events: none; }
#p04 .h04-cap.c0 { left: 95px; top: 476px; color: var(--fg-2); }
#p04 .h04-cap.c1 { right: 94px; top: 454px; color: var(--fg); }
/* S1：大字和小字往上淡出 */
#p04 .h04-hd.off, #p04 .h04-cap.off { translate: 0 -20px; }

/* 路线：S0、S1 低 DY，S2 往上挪到位（和 P26 同一个位置和缩放） */
#p04 .h04-rt { position: absolute; left: 0; top: 0; width: 1440px; height: 330px; transform-origin: 0 0; transform: translate(${RX}px, ${RY}px) scale(${RS}); translate: 0 ${DY}px; pointer-events: none; transition: translate 680ms var(--ez-io); }
#p04.s2 .h04-rt { translate: 0 0; }
#p04 .h04-rt .rt-base { stroke: rgba(244, 242, 236, .34); stroke-width: 2.5; stroke-dasharray: 1.5 9; }
/* 「产品」亮着：黄底、外面一圈淡淡的光 */
#p04 .h04-rt .rt-b.lit { box-shadow: 0 0 0 6px rgba(245, 196, 0, .14), 0 0 36px 4px rgba(245, 196, 0, .36); }
/* 四个小黄点（P03 S4 光点留下的） */
#p04 .cm { position: absolute; left: 0; top: 0; width: 1440px; height: 330px; pointer-events: none; }
#p04 .cm-sp { position: absolute; width: 12px; height: 12px; margin: -6px 0 0 -6px; border-radius: 50%; background: var(--yel); box-shadow: 0 0 0 4px rgba(245, 196, 0, .16), 0 0 14px 2px rgba(245, 196, 0, .45); transition: opacity 200ms linear; }
#p04.s2 .cm-sp { opacity: 0; transition-delay: calc(${ARR[0]}ms + var(--k) * ${STEP}ms); }
/* S2 的光点（mount 里用 WAAPI 按站走；不走的时候藏着） */
#p04 .cm-c { position: absolute; left: 0; top: 0; width: 20px; height: 20px; offset-path: path('${R ? R.path : 'M0 0'}'); offset-distance: 0%; offset-rotate: 0deg; offset-anchor: 50% 50%; }
#p04 .cm-a, #p04 .cm-b { display: block; width: 100%; height: 100%; }
#p04 .cm-a { opacity: 0; }
#p04 .cm-b { border-radius: 50%; background: #FFE07A; box-shadow: 0 0 0 3px rgba(245, 196, 0, .35), 0 0 16px 6px rgba(245, 196, 0, .5); scale: .85; }
#p04 .cm-tl { position: absolute; left: 0; top: 0; overflow: visible; opacity: 0; }
#p04 .cm-tl path { fill: none; stroke: var(--yel); stroke-linecap: round; }
${TAIL.map(([n, a], j) => `#p04 .cm-t${n} { stroke-width: ${[5, 9, 15][j]}; stroke-dasharray: ${a} 2; stroke-dashoffset: ${a}; opacity: ${[.9, .32, .1][j]}; }`).join('\n')}

/* S1 三张模块卡：深色面板加 1px 细线框，编号是黄底墨黑的小方块；在路线上面，从下面浮上来、从 -2.5° 转正 */
#p04 .h04-mc { position: absolute; top: 256px; width: 380px; height: 200px; padding: 24px 28px; border: 1px solid var(--line-2); border-radius: 20px; background: var(--panel); color: var(--fg); box-shadow: inset 0 1px 0 rgba(244, 242, 236, .06); display: flex; flex-direction: column; align-items: flex-start; transition-duration: 560ms; transition-timing-function: var(--ez-out); transition-delay: calc(240ms + var(--i) * 120ms); }
#p04 .h04-mc:not(.on) { translate: 0 60px; rotate: -2.5deg; }
#p04 .h04-mc.k0 { left: 170px; transform: rotate(-1.5deg); }
#p04 .h04-mc.k1 { left: 610px; top: 270px; transform: rotate(1deg); }
#p04 .h04-mc.k2 { left: 1050px; top: 262px; transform: rotate(-.8deg); }
#p04 .h04-n { width: 48px; height: 48px; border-radius: 11px; background: var(--yel); color: var(--blk); display: flex; align-items: center; justify-content: center; font-size: 27px; font-weight: 600; font-style: normal; }
#p04 .h04-mt { margin-top: 20px; font-size: 38px; line-height: 1.1; font-weight: 600; -webkit-text-stroke: .015em currentColor; }
#p04 .h04-mt.lat { font-family: var(--k-latin); font-weight: 700; -webkit-text-stroke: 0; letter-spacing: -.01em; }
#p04 .h04-ms { margin-top: 12px; font-size: 23px; line-height: 1.3; color: var(--fg-2); }
/* S2：三张卡缩向顶部的小标签，淡掉 */
#p04.s2 .h04-mc { opacity: 0; scale: .3; pointer-events: none; transition: opacity 380ms var(--ez), translate 560ms var(--ez-io), scale 560ms var(--ez-io); transition-delay: 0s; }
#p04.s2 .h04-mc.k0 { translate: 240px -164px; }
#p04.s2 .h04-mc.k1 { translate: 15px -178px; }
#p04.s2 .h04-mc.k2 { translate: -225px -170px; }

/* S2 顶部一行小标签 */
#p04 .h04-tgs { position: absolute; left: 0; right: 0; top: 132px; display: flex; justify-content: center; gap: 20px; transition-delay: 280ms; }
#p04 .h04-tg { height: 48px; padding: 0 18px 0 6px; display: flex; align-items: center; gap: 12px; border: 1px solid var(--line-2); border-radius: 12px; background: var(--panel); color: var(--fg); box-shadow: inset 0 1px 0 rgba(244, 242, 236, .06), 4px 4px 0 transparent; }
#p04 .h04-tg i { width: 34px; height: 34px; border-radius: 8px; background: var(--yel); color: var(--blk); display: flex; align-items: center; justify-content: center; font-size: 20px; font-weight: 600; font-style: normal; }
#p04 .h04-tg b { font-size: 22px; font-weight: 600; }
#p04 .h04-tg b.lat { font-family: var(--k-latin); font-weight: 700; }

/* S2 路线：光点每到一站，线段刚好描完（同一条缓动），站点从小黄点长出来（弹一下），站名随后淡入；亮着的站点外面一圈光 */
#p04 .h04-rt .rt-svg { transition: filter 300ms linear; }
#p04.s2 .h04-rt .rt-svg { filter: drop-shadow(0 0 4px rgba(244, 242, 236, .22)); }   /* S0、S1 不加（和 P03 S4 一样） */
#p04 .rt-seg { stroke-width: 3.5; transition: stroke-dashoffset ${SEG}ms ${EZ}, opacity 200ms; }
#p04 .rt-seg.on { transition-delay: calc(${W0}ms + var(--i) * ${STEP}ms); }
#p04 .rt-st { transition: opacity 200ms linear; }
#p04 .rt-st:not(.on) { translate: none; }
#p04 .rt-st.on { transition-delay: calc(${ARR[0]}ms + var(--i) * ${STEP}ms); }
#p04 .h04-rt .rt-dot { transition: background-color 300ms, border-color 300ms, color 200ms, box-shadow 500ms var(--ez-out), scale 520ms cubic-bezier(.3, 1.7, .5, 1); }
#p04 .h04-rt .rt-st:not(.on) .rt-dot { scale: .27; }
#p04 .h04-rt .rt-st.on .rt-dot { transition-delay: calc(${ARR[0]}ms + var(--i) * ${STEP}ms); }
#p04 .h04-rt .rt-st.lit .rt-dot { box-shadow: 0 0 0 6px rgba(245, 196, 0, .13), 0 0 22px 2px rgba(245, 196, 0, .42); }
#p04 .h04-rt .rt-n { transition: color 360ms, opacity 300ms var(--ez), translate 420ms var(--ez-out); }
#p04 .h04-rt .rt-st:not(.on) .rt-n { opacity: 0; translate: 0 10px; }
#p04 .h04-rt .rt-st.up:not(.on) .rt-n { translate: 0 -10px; }
#p04 .h04-rt .rt-st.on .rt-n { transition-delay: calc(${ARR[0] + 90}ms + var(--i) * ${STEP}ms); }

/* S2 每站讲的东西：小字（纸白偏灰），中间用细点隔开；行首的小黄框是课件里的说法 */
#p04 .h04-lss { position: absolute; inset: 0; pointer-events: none; }
#p04 .h04-ls { position: absolute; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 8px; white-space: nowrap; color: var(--fg-2); transition: opacity 320ms var(--ez), translate 460ms var(--ez-out); }
#p04 .h04-ls p { margin: 0; display: flex; align-items: center; height: 25px; font-size: 17px; line-height: 25px; }
#p04 .h04-ls i { margin: 0 9px; font-style: normal; color: var(--mute); }
#p04 .h04-lk { display: inline-flex; align-items: center; height: 21px; padding: 0 7px; margin-right: 10px; border: 1px solid rgba(245, 196, 0, .6); border-radius: 6px; color: var(--yel); font-size: 14px; font-weight: 600; line-height: 1; }
#p04 .h04-ls.up:not(.on) { translate: 0 8px; }
#p04 .h04-ls.dn:not(.on) { translate: 0 -8px; }
#p04 .h04-ls.on { transition-delay: calc(${ARR[0] + 160}ms + var(--k) * ${STEP}ms); }

/* S2 缩略图：跟着路线一站一站出来（那一站的点、字出来以后），从圆点那一侧滑出来。细纸白边、微微歪一点，外面一圈很淡的光边 */
#p04 .h04-ims { position: absolute; inset: 0; pointer-events: none; }
#p04 .h04-ig { position: absolute; display: flex; gap: 10px; translate: -50% 0; }
#p04 .h04-im { flex: none; margin: 0; width: 99px; height: 62px; border: 1.5px solid rgba(244, 242, 236, .82); border-radius: 9px; background: var(--panel); box-shadow: 0 0 0 4px rgba(244, 242, 236, .05), 0 10px 22px rgba(0, 0, 0, .55); overflow: hidden; transform: rotate(var(--tr)); transition: opacity 320ms var(--ez), translate 480ms var(--ez-out), scale 480ms var(--ez-out); }
#p04 .h04-im img { display: block; width: 100%; height: 100%; object-fit: cover; }
#p04 .h04-im.sq { width: 62px; }
#p04 .h04-im.ph { width: 126px; padding: 5px 7px; border-color: rgba(244, 242, 236, .5); border-radius: 12px; background: var(--blk); }
#p04 .h04-im.ph img { border-radius: 4px; }
#p04 .h04-im:not(.on) { scale: .9; }
#p04 .lo .h04-im:not(.on) { translate: 0 -14px; }
#p04 .hi .h04-im:not(.on) { translate: 0 14px; }
#p04 .h04-im.on { transition-delay: calc(${ARR[0] + 220}ms + var(--i) * ${STEP}ms + var(--j) * 100ms); }

/* 底部：左边「用到的工具」，右边 Moji 2 的图的出处（和 P18、P24 同一句），走完全程再出来 */
#p04 .h04-tl { position: absolute; left: 72px; top: 808px; margin: 0; display: flex; align-items: center; gap: 8px; font-size: 15px; color: var(--mute); transition: opacity 360ms var(--ez); transition-delay: ${ARR[4] + 120}ms; }
#p04 .h04-tl span { margin-right: 6px; }
#p04 .h04-tl b { height: 26px; padding: 0 11px; display: inline-flex; align-items: center; border: 1px solid var(--line-2); border-radius: 13px; color: var(--fg-2); font-family: var(--k-latin); font-weight: 500; }
#p04 .h04-tl:not(.on) { translate: none; }
#p04 .h04-cred { position: absolute; right: 72px; top: 809px; margin: 0; font-size: 15px; line-height: 24px; color: var(--mute); transition: opacity 300ms var(--ez); transition-delay: ${ARR[3] + 320}ms; }
#p04 .h04-cred:not(.on) { translate: none; transition-delay: 0s; }

/* S3：黄色从「产品」漫开（820ms），扫到哪里，那里的路线、小标签、小字就换回纸面配色（路线外层挂 rt-lt：黑线、黑边、硬投影）。
   --yd 是黄色大约扫到的时刻：产品 ~40ms → 第 4 站 ~250ms → 第 1 站 ~440ms → Demo ~500ms → 左下角 ~540ms（按黄圆的缓动曲线算的） */
#p04 .h04-rt .rt-seg { --yd: calc(430ms - var(--i) * 62ms); }
#p04 .h04-rt .rt-st { --yd: calc(415ms - var(--i) * 62ms); }
#p04 .h04-rt .rt-a { --yd: 470ms; }
#p04 .h04-tg.k0 { --yd: 400ms; } #p04 .h04-tg.k1 { --yd: 370ms; } #p04 .h04-tg.k2 { --yd: 340ms; }
#p04 .h04-ls { --yd: calc(415ms - var(--k) * 62ms); }
#p04.s3 .h04-rt .rt-svg { filter: drop-shadow(0 0 0 transparent); transition-delay: 200ms; }
#p04.s3 .h04-rt .rt-seg { transition: stroke 140ms linear var(--yd); }
#p04.s3 .h04-rt .rt-st.lit .rt-dot { box-shadow: 3px 3px 0 var(--blk); transition: border-color 140ms linear var(--yd), box-shadow 240ms var(--ez-out) var(--yd); }
#p04.s3 .h04-rt .rt-st.lit .rt-n { transition: color 140ms linear var(--yd); }
#p04.s3 .h04-rt .rt-a { transition: box-shadow 140ms linear var(--yd); }
#p04.s3 .h04-rt .rt-b.lit { box-shadow: 6px 6px 0 var(--blk); transition: border-color 140ms linear 40ms, box-shadow 280ms var(--ez-out) 40ms; }
#p04.s3 .h04-tg { border-color: var(--blk); background: #fff; color: var(--blk); box-shadow: inset 0 1px 0 transparent, 4px 4px 0 var(--blk); transition: border-color 140ms linear var(--yd), background-color 140ms linear var(--yd), color 140ms linear var(--yd), box-shadow 240ms var(--ez-out) var(--yd); }
#p04.s3 .h04-tg i { background: var(--blk); color: var(--yel); transition: background-color 140ms linear var(--yd), color 140ms linear var(--yd); }
#p04.s3 .h04-ls { color: rgba(11, 11, 13, .74); transition: color 140ms linear var(--yd); }
#p04.s3 .h04-ls i { color: rgba(11, 11, 13, .4); transition: color 140ms linear var(--yd); }
#p04.s3 .h04-lk { border-color: rgba(11, 11, 13, .55); color: var(--blk); transition: border-color 140ms linear var(--yd), color 140ms linear var(--yd); }
#p04 .h04-im { --yd: calc(415ms - var(--i) * 62ms); }
#p04.s3 .h04-im { border-color: var(--blk); box-shadow: 3px 3px 0 var(--blk); transition: border-color 140ms linear var(--yd), box-shadow 240ms var(--ez-out) var(--yd); }
#p04.s3 .h04-tl { color: rgba(11, 11, 13, .6); transition: color 140ms linear 540ms; }
#p04.s3 .h04-tl b { border-color: rgba(11, 11, 13, .35); color: var(--blk); transition: border-color 140ms linear 540ms, color 140ms linear 540ms; }
#p04.s3 .h04-cred { color: rgba(11, 11, 13, .6); transition: color 140ms linear 330ms; }

/* S3 进入课件 */
#p04 .h04-go { position: absolute; left: 50%; top: 696px; height: 76px; padding: 0 40px 0 46px; margin-left: -150px; width: 300px; display: flex; align-items: center; justify-content: center; gap: 16px; border: 2px solid var(--blk); border-radius: 18px; background: var(--blk); color: var(--yel); font-size: 30px; font-weight: 600; box-shadow: 6px 6px 0 rgba(11, 11, 13, .3); transition-delay: 560ms; }
#p04 .h04-go span { font-family: var(--k-latin); font-weight: 700; transition: translate 200ms var(--ez-out); }
#p04 .h04-go:hover span { translate: 4px 0; }
`,
    mount(root, api) {
      root.querySelector('.h04-go').addEventListener('click', (e) => { e.stopPropagation(); if (api.isCur()) api.next(); });
      /* S2 的光点：沿 Route.path 一段一段走，每段和线段描边同一个时长、同一条缓动，到站停一下；到「产品」后淡掉，「产品」闪一下。
         只在从 S1 往前翻到 S2 时走；别的情况（往回翻、直接跳到、减弱动效）不走。引擎换状态前会把还在跑的动画收尾。 */
      const head = root.querySelector('.cm-c'), headA = root.querySelector('.cm-a'), tl = root.querySelector('.cm-tl');
      const tails = TAIL.map(([n, a]) => [root.querySelector('.cm-t' + n), a]), prod = root.querySelector('.rt-b');
      let run = [];
      const stop = () => { run.forEach((x) => x.cancel()); run = []; };
      function walk() {
        stop();
        if (!R || api.reduced || !head) return;
        const F = R.frac, total = 4 * STEP + SEG, o = { duration: total, delay: W0, fill: 'none' };
        const kf = (val) => { const out = []; for (let k = 0; k < 5; k++) { out.push({ offset: (k * STEP) / total, easing: EZ, ...val(F[k]) }); out.push({ offset: (k * STEP + SEG) / total, ...val(F[k + 1]) }); } return out; };
        run.push(head.animate(kf((f) => ({ offsetDistance: (f * 100).toFixed(3) + '%' })), o));
        tails.forEach(([el, a]) => run.push(el.animate(kf((f) => ({ strokeDashoffset: String(a - f) })), o)));
        const fade = [{ opacity: 0 }, { opacity: 1, offset: 100 / (total + 260) }, { opacity: 1, offset: total / (total + 260) }, { opacity: 0 }];
        run.push(headA.animate(fade, { duration: total + 260, delay: W0 }), tl.animate(fade, { duration: total + 260, delay: W0 }));
        if (prod) run.push(prod.animate([{ scale: 1.08 }, { scale: 1.17, offset: .35 }, { scale: 1.08 }], { duration: 560, delay: W0 + total - 40, easing: 'cubic-bezier(.3, 0, .3, 1)' }));
      }
      return {
        on(s, o) { if (s === 2 && o.dir > 0 && !o.instant) walk(); else stop(); },
        destroy() { stop(); },
      };
    },
  });
})();
