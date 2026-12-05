/* P03 创作，不止这些（首页大包装）。
   S0 「还记得它们吗？」，五个图标一排浮上来（间隔 80ms）、之后轻轻浮动，名字的位置先只有一条短线。顶上一束很淡的舞台光（和 P02 同一束），光里浮尘往上飘。
      右下角首屏那只白色小机器人（home-bot.js）只从底边探出小半个头（190px、压暗一点，不抢图标）：先东张西望，再看着图标。自己会眨眼、偶尔走神，点它会挤眼。
   S0–S1 问话下面、图标下面一颗小胶囊「课堂回顾小互动」（v20 用户要的入口）：点了新标签页打开老虎机（地址 = Deck.LUCKY_URL，和课件顶栏「课堂小互动」同一个）。
   S1 出名字：进 S1 先出第一个；点哪个图标出哪个；按下一步按顺序出下一个还没出的。五个都出了再按才进 S2。
      名字从下往上淡入，图标放大到 1.08 再回去；小机器人每出一个名字换个表情（惊讶 / 开心 / 挤眼轮着来），不蹦。
      （S1 里的这几下是页内拦下来的，不占引擎的状态号）
   S2 「我们做出了」：图标一排上移缩小，下面按类摆作品墙，类和图标之间连线，从图标往下长：
      Grokbot → 图片（表情包 / 明信片 / 人物形象：不会有素材，做成图标卡）；Codex → 网站（浏览器窗口图标卡，不放截图、不写网址）；
      Suno → 音乐、LibTV → MV 和视频（这两类待给）；Muse 待确认，不连。
   S3 上面整块退后（0.92 倍、淡到 10%），黑底上直接出大字「创作，不止这些」（不套卡，「不止这些」用黄）。
   S4 大字换成「我们还可以，自己做产品」（「自己做产品」用黄）；下面出路线图的底线（虚线，和 P04 S2 的路线同一条线、同一个缩放，只是低 110px），
      左头「Demo」、右头「产品」，上面各挂一句小字「跑一个 Demo」「做一个真正能用的产品」。
      一个小光点从 Demo 出发，沿线越跑越大（后面拖一小截光尾），路过四站的位置各留下一个小黄点，到头「产品」亮起来（黄底、外面一圈光）。
      停下来的这一帧就是 P04 的 S0（接龙）：P04 接着把这条线展开成四站路线图。光点、光尾跑完就没了，P04 里不用画。 */
(() => {
  const IC = 'assets/v11/img/icons/';
  const TOOLS = [
    { k: 'grokbot', n: 'Grokbot' },
    { k: 'codex', n: 'Codex' },
    { k: 'muse', n: 'Muse', todo: '待确认' },
    { k: 'suno', n: 'Suno' },
    { k: 'libtv', n: 'LibTV' },
  ];
  const tiles = TOOLS.map((t, k) => `
    <div class="h03-t" role="button" data-k="${k}" data-in="0" style="--i:${k};left:${75 + 260 * k}px" aria-label="${t.n}"><img src="${IC}${t.k}.png" alt="" draggable="false"></div>
    <div class="h03-nm" style="left:${260 * k}px"><b>${t.n}</b>${t.todo ? `<span class="todo">${t.todo}</span>` : ''}</div>
    <i class="h03-u" style="left:${150 + 260 * k - 28}px"></i>`).join('');

  /* 作品墙：四类。x 范围：图片 72–532，网站 576–776，音乐 816–1136，MV 和视频 1176–1528
     图片、网站没有素材也不会有：做成图标卡（深色面板 + 纸白线描、黄色点缀的图标），不放假图、不留等图的空框；音乐、MV 和视频仍是待给的占位。
     黑底上不用白卡：四张图标卡和音乐、视频一样，都是 var(--panel) 深色面板加 1px 细线框。
     图标的类：默认纸白线（2.5px）；.it 细线；.il 弱线（--line-2）；.iy 黄块；.ip 纸白块；.ihr 头发（面板色填充，盖住头顶的线）；.ik 黄块上的墨黑块；.ikl 黄块上的墨黑线；.ih 半透明。 */
  const ICON = {
    face: { vb: '0 0 120 112', g: '<circle class="iy" cx="60" cy="58" r="34"/><path class="ikl" d="M43 53q6-8 12 0M65 53q6-8 12 0"/><path class="ik" d="M42 64h36c0 12-8 20-18 20s-18-8-18-20z"/><path class="ip" d="M50 80c3-5 17-5 20 0c-3 3-17 3-20 0z"/><path d="M99 24l7-7M103 37l9-2M89 17l2-9"/>' },
    card: { vb: '0 0 160 100', g: '<rect x="12" y="12" width="136" height="76" rx="6"/><path class="il it" d="M86 24v52"/><path d="M26 38h44M26 50h36M26 62h44"/><rect class="iy" x="112" y="22" width="24" height="28" rx="2.5"/><path class="ikl it" d="M116 44l5-7 4 4 3-3 4 6"/><path class="it" d="M93 29c3-3 6-3 9 0s6 3 9 0M93 37c3-3 6-3 9 0s6 3 9 0"/><path d="M96 64h40M96 74h30"/>' },
    pers: { vb: '0 0 96 140', g: '<path class="iy" d="M12 132c2-26 18-38 36-38s34 12 36 38z"/><path class="ikl it" d="M40 95l8 10 8-10"/><circle cx="48" cy="62" r="24"/><path class="ihr" d="M24.5 60C22 40 34 30 49 30s25 10 23 28c-8-8-20-12-32-8-7 2-12 5-15.5 10z"/><circle class="ip" cx="40" cy="66" r="2.8"/><circle class="ip" cx="56" cy="66" r="2.8"/><path class="it" d="M42 76q6 5 12 0"/><path class="iy" d="M80 14l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>' },
    site: { vb: '0 0 196 146', g: '<path class="il it" d="M0 28h196"/><circle class="it" cx="16" cy="14" r="4"/><circle class="it" cx="29" cy="14" r="4"/><circle class="iy" cx="42" cy="14" r="4.5"/><rect class="il it" x="58" y="7" width="122" height="14" rx="7"/><rect class="iy" x="14" y="42" width="168" height="50" rx="6"/><rect class="ik" x="26" y="54" width="78" height="9" rx="4.5"/><rect class="ik ih" x="26" y="69" width="52" height="7" rx="3.5"/><rect class="ik" x="134" y="58" width="36" height="18" rx="9"/><rect class="it" x="14" y="104" width="50" height="30" rx="5"/><rect class="it" x="73" y="104" width="50" height="30" rx="5"/><rect class="it" x="132" y="104" width="50" height="30" rx="5"/><path class="il it" d="M22 119h30M81 119h26M140 119h30"/>' },
  };
  const ico = (k) => `<svg class="h03-ic" viewBox="${ICON[k].vb}" aria-hidden="true">${ICON[k].g}</svg>`;
  const pic = (cls, lab, k, d) => `<figure class="h03-p ${cls} fx-flip" data-in="2" style="--d:${d}"><div class="h03-pi">${ico(k)}</div><figcaption>${lab}</figcaption></figure>`;
  const web = (d) => `<div class="h03-web fx-flip" data-in="2" style="--d:${d}">${ico('site')}</div>`;
  const bars = (seed, n) => { let s = seed, h = ''; for (let k = 0; k < n; k++) { s = (s * 9301 + 49297) % 233280; const v = 10 + Math.round((s / 233280) * 44 * (0.55 + 0.45 * Math.sin(k / 4.2))); h += `<rect x="${k * 9}" y="${32 - v / 2}" width="5" height="${Math.max(6, v)}" rx="2.5"/>`; } return h; };
  const wave = (cls, d, seed) => `<div class="h03-m ${cls} fx-flip" data-in="2" style="--d:${d}"><i class="h03-play" aria-hidden="true"></i><svg class="h03-wv" viewBox="0 0 230 64" aria-hidden="true">${bars(seed, 26)}</svg></div>`;
  const vid = (cls, d, lab) => `<div class="h03-v ${cls} fx-flip" data-in="2" style="--d:${d}"><span class="h03-vl">${lab}</span><i class="h03-vp" aria-hidden="true"></i><i class="h03-vb" aria-hidden="true"></i></div>`;
  const head = (cls, lab, d, todo) => `<div class="h03-gh ${cls}" data-in="2" style="--d:${d}"><b>${lab}</b>${todo ? '<span class="todo">待给</span>' : ''}</div>`;

  /* 连线：图标（S2 时的位置）→ 类标题。端点画圆点。Grokbot 446 → 图片、Codex 623 → 网站、Suno 977 → 音乐、LibTV 1154 → MV 和视频 */
  const LINES = [[446, 302], [623, 676], [977, 976], [1154, 1352]];
  const lines = LINES.map(([a, b], k) => `<path class="draw" data-in="2" style="--d:${k}" pathLength="1" d="M${a} 344 C ${a} 380, ${b} 368, ${b} 404"/>`).join('') +
    LINES.map(([a, b], k) => `<circle class="h03-dot" data-in="2" style="--d:${k}" cx="${a}" cy="344" r="5"/><circle class="h03-dot e" data-in="2" style="--d:${k}" cx="${b}" cy="404" r="5"/>`).join('');

  /* S4 = P04 S0：路线底线 + 两头 + 小光点。路线用 Route 组件（P04 也是），位置和缩放写死成和 P04 S0 一样 */
  const R = window.Route;
  const RT = R ? R.html({ draw: [9, 9, 9, 9, 9], show: [9, 9, 9, 9], end: 4 }) : '';
  /* 光点：T0 起跑、跑 T 毫秒、缓动 EZ；按缓动反算光点到每一站的时刻，小黄点在那一刻冒出来 */
  const T0 = 900, T = 1700, EZ = [.5, 0, .3, 1];
  const inv = (y) => { let lo = 0, hi = 1, t = .5; for (let i = 0; i < 40; i++) { t = (lo + hi) / 2; const u = 1 - t; if (3 * u * u * t * EZ[1] + 3 * u * t * t * EZ[3] + t * t * t < y) lo = t; else hi = t; } const u = 1 - t; return 3 * u * u * t * EZ[0] + 3 * u * t * t * EZ[2] + t * t * t; };
  const sparks = R ? R.stations.map((st, k) => `<i class="cm-sp" style="left:${st.x}px;top:${st.y}px;--t:${Math.round(T0 + T * inv(R.frac[k + 1]))}ms"></i>`).join('') : '';
  const tail = R ? [3, 2, 1].map((n) => `<path class="cm-t${n}" pathLength="1" d="${R.path}"/>`).join('') : '';
  const COMET = R ? `<div class="cm" aria-hidden="true"><svg class="cm-tl" viewBox="0 0 1440 330" width="1440" height="330"><g class="cm-tg">${tail}</g></svg>${sparks}<i class="cm-c"><i class="cm-a"><i class="cm-b"></i></i></i></div>` : '';

  /* S0–S1 右下角首屏那只白色小机器人（pile.js 里的 R，黄眼睛）从底边探出半个头，朝左上看着图标；头边一个小气泡：S0 是「?」，S1 换成「!」。S2 起缩回去
     背景几颗很淡的小星点在闪（也只在 S0–S1） */
  const DUST = [[150, 140, 3, 1, .3], [356, 236, 2, 0, 1.4], [1210, 150, 3, 0, 2.2], [1470, 260, 2, 1, .9], [96, 560, 2, 0, 2.7], [250, 780, 3, 1, 1.7], [620, 118, 2, 0, 3.0], [980, 206, 2, 1, .6], [760, 790, 2, 0, 2.3], [1080, 820, 3, 0, 1.2]];
  const dust = DUST.map(([l, t, z, y, d]) => `<i class="${y ? 'y' : ''}" style="left:${l}px;top:${t}px;width:${z}px;height:${z}px;--d:${d}s"></i>`).join('');
  const BOT = window.HomeBot ? HomeBot.html('w', { cls: 'h03-hb', x: 1350, y: 788, size: 190, lean: -3, attrs: 'data-in="0" data-out="2"' }) : '';
  /* 舞台光里的浮尘（S0–S1，和 P02 同一套） */
  const MOTES = [[560, 470, 2, 0, 10], [690, 560, 3, 2.2, 11.5], [820, 440, 2, 4.8, 9.5], [930, 600, 2, 1.4, 12], [1010, 500, 3, 3.3, 10.5], [610, 650, 2, 6.0, 13], [1080, 660, 2, 4.1, 11], [750, 700, 2, 7.2, 12.5]];
  const motes = MOTES.map(([l, t, z, d, T]) => `<i style="left:${l}px;top:${t}px;width:${z}px;height:${z}px;--d:-${d}s;--T:${T}s"></i>`).join('');

  Deck.page({
    id: 'p03', mod: 0, short: '不止创作', title: '创作，不止这些', states: 5, theme: 'ink', noHeader: true,
    steps: ['认图标', '出名字', '我们做出了', '不止这些', '做产品'],
    html: `
<i class="h03-beam" data-in="0" data-out="2" aria-hidden="true"><i></i></i>
<div class="h03-motes" data-in="0" data-out="2" aria-hidden="true">${motes}</div>
<div class="h03-dust" data-in="0" data-out="2" aria-hidden="true">${dust}</div>
<div class="h03-all">
  <p class="h03-q" data-in="0" data-out="2">还记得它们吗？</p>
  <a class="h03-go" data-in="0" data-out="2" href="${(window.Deck && Deck.LUCKY_URL) || 'https://lucky-class-picker-m7q4.xiawa220.chatgpt.site/'}" target="_blank" rel="noopener" data-ix><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="15" height="14" rx="3"/><path d="M7.5 10v6M10.5 10v6M13.5 10v6"/><path d="M18 11h1.5a1.5 1.5 0 0 0 1.5-1.5V5"/><circle cx="21" cy="4" r="1.6" fill="currentColor"/></svg><span>课堂回顾小互动</span><i aria-hidden="true">→</i></a>
  <p class="h03-h fx-left" data-in="2">我们做出了</p>
  <div class="h03-row">${tiles}</div>
  <svg class="h03-ln" viewBox="0 0 1600 900" aria-hidden="true">${lines}</svg>
  ${head('g1', '图片', 0)}${head('g2', '网站', 1)}${head('g3', '音乐', 2, true)}${head('g4', 'MV 和视频', 3, true)}
  <div class="h03-wall persp">
    ${pic('a', '表情包', 'face', 0)}${pic('b', '明信片', 'card', 1)}${pic('c', '人物形象', 'pers', 2)}
    ${web(3)}
    ${wave('a', 4, 7)}${wave('b', 5, 31)}
    ${vid('a', 6, 'MV')}${vid('b', 7, '视频')}
  </div>
</div>
${BOT}
<i class="h03-vg" aria-hidden="true"></i>
<p class="h03-s3"><span class="w" style="--w:0">创作，</span><span class="w k" style="--w:1">不止这些</span></p>
<p class="h03-hd"><span class="w" style="--w:0">我们还可以，</span><span class="w k" style="--w:1">自己做产品</span></p>
<p class="h03-cap c0">跑一个 Demo</p>
<p class="h03-cap c1">做一个真正能用的产品</p>
<div class="h03-rt">${RT}${COMET}</div>`,
    css: `
#p03 .h03-all { position: absolute; inset: 0; transform-origin: 800px 450px; transition: scale 360ms var(--ez), opacity 360ms var(--ez); }
#p03.s3 .h03-all { scale: .92; opacity: .1; }
#p03.s4 .h03-all { opacity: 0; transition-duration: 320ms; }

/* S0 问话 + 一排图标 */
#p03 .h03-q { position: absolute; left: 0; right: 0; top: 262px; margin: 0; text-align: center; font-size: 48px; line-height: 1.2; font-weight: 600; -webkit-text-stroke: .015em currentColor; }
/* S0–S1 小入口「课堂回顾小互动」：问话和图标下面一颗细框胶囊，点开新标签页打开老虎机（和课件顶栏「课堂小互动」同一个） */
#p03 .h03-go { position: absolute; left: 800px; top: 690px; translate: -50% 0; display: inline-flex; align-items: center; gap: 10px; height: 50px; box-sizing: border-box; padding: 0 22px 0 18px; border: 1.5px solid var(--yel); border-radius: 25px; background: var(--blk); color: var(--yel); font-size: 22px; font-weight: 600; text-decoration: none; white-space: nowrap; transition-duration: 420ms; transition-delay: 520ms; transition-timing-function: var(--ez-out); }
#p03 .h03-go:not(.on) { translate: -50% 16px; }
#p03 .h03-go span { color: var(--fg); }
#p03 .h03-go i { font-style: normal; transition: translate 200ms var(--ez-out); }
#p03 .h03-go:hover { background: var(--yel); color: var(--blk); }
#p03 .h03-go:hover span { color: var(--blk); }
#p03 .h03-go:hover i { translate: 4px 0; }
#p03 .h03-row { position: absolute; left: 130px; top: 380px; width: 1340px; height: 240px; transform-origin: 670px 0; transition: translate 620ms var(--ez-io), scale 620ms var(--ez-io); }
#p03.s2 .h03-row { translate: 0 -200px; scale: .68; }
#p03 .h03-t { position: absolute; top: 0; width: 150px; height: 150px; padding: 0; border: 2px solid var(--line-2); border-radius: 34px; background: #fff padding-box; overflow: hidden; cursor: pointer; transition-duration: 460ms; transition-timing-function: var(--ez-out); transition-delay: calc(var(--i) * 80ms); }
#p03 .h03-t:not(.on) { translate: 0 60px; }
#p03 .h03-t img { display: block; width: 100%; height: 100%; object-fit: cover; }
#p03 .h03-nm { position: absolute; top: 168px; width: 300px; height: 44px; display: flex; align-items: center; justify-content: center; gap: 10px; font: 600 30px/1 var(--k-latin); opacity: 0; translate: 0 16px; transition: opacity 320ms var(--ez), translate 320ms var(--ez); pointer-events: none; }
#p03 .h03-nm.on2 { opacity: 1; translate: none; }
#p03 .h03-nm .todo { margin: 0; font-family: var(--k-cjk); }
#p03 .h03-u { position: absolute; top: 222px; width: 56px; height: 3px; border-radius: 2px; background: var(--fg); opacity: .8; }

/* S2 「我们做出了」+ 作品墙 + 连线 */
#p03 .h03-h { position: absolute; left: 72px; top: 207px; margin: 0; font-size: 40px; line-height: 1.2; font-weight: 600; -webkit-text-stroke: .015em currentColor; transition-delay: 160ms; }
#p03 .h03-ln { position: absolute; left: 0; top: 0; width: 1600px; height: 900px; overflow: visible; pointer-events: none; }
#p03 .h03-ln path { fill: none; stroke: var(--fg); stroke-width: 2.5; stroke-linecap: round; transition-delay: calc(520ms + var(--d) * 90ms); }
#p03 .h03-dot { fill: var(--fg); transition: opacity 200ms; transition-delay: calc(520ms + var(--d) * 90ms); }
#p03 .h03-dot.e { transition-delay: calc(1080ms + var(--d) * 90ms); }
#p03 .h03-dot:not(.on) { translate: none !important; }
#p03 .h03-gh { position: absolute; top: 418px; display: flex; align-items: center; gap: 10px; transform: translateX(-50%); transition-delay: calc(980ms + var(--d) * 90ms); }
#p03 .h03-gh.g1 { left: 302px; } #p03 .h03-gh.g2 { left: 676px; } #p03 .h03-gh.g3 { left: 976px; } #p03 .h03-gh.g4 { left: 1352px; }
#p03 .h03-gh b { height: 40px; padding: 0 18px; display: inline-flex; align-items: center; border-radius: 10px; background: var(--blk); box-shadow: inset 0 0 0 1.5px var(--line-2); color: var(--fg); font-size: 22px; font-weight: 600; }
#p03 .h03-gh .todo { position: absolute; left: 100%; top: 50%; margin: 0 0 0 10px; transform: translateY(-50%); white-space: nowrap; }
#p03 .h03-wall { position: absolute; inset: 0; pointer-events: none; }
#p03 .h03-wall > * { position: absolute; transition-delay: calc(640ms + var(--d) * 90ms); }
/* 图标卡（图片三格 + 网站）：黑底上不用白卡。深色面板加 1px 细线框（和音乐、视频同一套），里面是纸白线描、黄色点缀的图标 */
#p03 .h03-ic { display: block; width: 100%; height: 100%; fill: none; stroke: var(--fg); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; overflow: visible; }
#p03 .h03-ic .it { stroke-width: 1.8; } #p03 .h03-ic .il { stroke: var(--line-2); }
#p03 .h03-ic .iy { fill: var(--yel); stroke: none; } #p03 .h03-ic .ip { fill: var(--fg); stroke: none; }
#p03 .h03-ic .ik { fill: var(--blk); stroke: none; } #p03 .h03-ic .ikl { stroke: var(--blk); stroke-width: 3; } #p03 .h03-ic .ikl.it { stroke-width: 2; }
#p03 .h03-ic .ih { opacity: .35; } #p03 .h03-ic .ihr { fill: var(--panel); }
#p03 .h03-p { margin: 0; padding: 14px 12px 0; background: var(--panel); border: 1px solid var(--line-2); border-radius: 16px; box-shadow: inset 0 1px 0 rgba(244, 242, 236, .06); }
#p03 .h03-pi { display: flex; align-items: center; justify-content: center; }
#p03 .h03-p figcaption { height: 42px; display: flex; align-items: center; justify-content: center; font-size: 20px; color: var(--fg-2); }
#p03 .h03-p.a { left: 72px; top: 492px; width: 136px; transform: rotate(-2deg); } #p03 .h03-p.a .h03-pi { height: 108px; }
#p03 .h03-p.b { left: 226px; top: 504px; width: 176px; transform: rotate(1.5deg); } #p03 .h03-p.b .h03-pi { height: 96px; }
#p03 .h03-p.c { left: 420px; top: 486px; width: 112px; transform: rotate(-1deg); } #p03 .h03-p.c .h03-pi { height: 136px; }
#p03 .h03-web { left: 576px; top: 496px; width: 200px; height: 150px; border: 1px solid var(--line-2); border-radius: 16px; background: var(--panel); box-shadow: inset 0 1px 0 rgba(244, 242, 236, .06); overflow: hidden; transform: rotate(1.2deg); }
#p03 .h03-m { left: 816px; width: 320px; height: 104px; display: flex; align-items: center; gap: 16px; padding: 0 18px; border-radius: 18px; background: var(--panel); border: 1px solid var(--line-2); }
#p03 .h03-m.a { top: 492px; transform: rotate(1deg); } #p03 .h03-m.b { top: 626px; transform: rotate(-1.2deg); }
#p03 .h03-play { flex: none; width: 52px; height: 52px; border-radius: 50%; background: var(--yel); position: relative; }
#p03 .h03-play::after { content: ''; position: absolute; left: 21px; top: 16px; border-left: 16px solid var(--blk); border-top: 10px solid transparent; border-bottom: 10px solid transparent; }
#p03 .h03-wv { width: 214px; height: 60px; fill: var(--yel); opacity: .9; }
#p03 .h03-v { width: 276px; height: 155px; border-radius: 16px; background: var(--panel); border: 1px solid var(--line-2); overflow: hidden; }
#p03 .h03-v.a { left: 1176px; top: 490px; transform: rotate(-1.5deg); } #p03 .h03-v.b { left: 1250px; top: 664px; transform: rotate(1deg); }
#p03 .h03-vl { position: absolute; left: 14px; top: 12px; font: 600 20px/1 var(--k-latin); color: var(--fg-2); }
#p03 .h03-vp { position: absolute; left: 50%; top: 50%; width: 56px; height: 56px; margin: -28px 0 0 -28px; border-radius: 50%; border: 2px solid rgba(255, 255, 255, .8); }
#p03 .h03-vp::after { content: ''; position: absolute; left: 21px; top: 16px; border-left: 16px solid rgba(255, 255, 255, .9); border-top: 10px solid transparent; border-bottom: 10px solid transparent; }
#p03 .h03-vb { position: absolute; left: 14px; right: 14px; bottom: 14px; height: 4px; border-radius: 2px; background: rgba(255, 255, 255, .22); }
#p03 .h03-vb::after { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 38%; border-radius: 2px; background: var(--yel); }

/* S3 大字「创作，不止这些」：黑底上直接放字（不套卡），「不止这些」用黄。两段字从下往上依次浮出来 */
#p03 .h03-s3, #p03 .h03-hd { position: absolute; left: 0; right: 0; margin: 0; text-align: center; font-size: 68px; line-height: 84px; font-weight: 600; -webkit-text-stroke: .015em currentColor; white-space: nowrap; color: var(--fg); pointer-events: none; }
#p03 .h03-s3 { top: 400px; }
/* S3 字后面垫一块黑（中间实、四周渐隐），把退后的作品墙从字底下让开，字不压在线和小标题上 */
#p03 .h03-vg { position: absolute; left: 260px; right: 260px; top: 300px; height: 300px; background: radial-gradient(closest-side, var(--blk) 62%, rgba(11, 11, 13, 0)); opacity: 0; pointer-events: none; transition: opacity 360ms var(--ez); }
#p03.s3 .h03-vg { opacity: 1; }
#p03.s4 .h03-vg { opacity: 0; }

/* S0–S1 小机器人 + 气泡 + 背景小星点 */
#p03 .pg-b { overflow: hidden; }
#p03 .h03-dust { position: absolute; inset: 0; pointer-events: none; transition: opacity 400ms var(--ez); translate: none !important; }
#p03 .h03-dust i { position: absolute; border-radius: 50%; background: var(--fg); opacity: .14; animation: h03tw 4.2s ease-in-out var(--d) infinite; }
#p03 .h03-dust i.y { background: var(--yel); }
@keyframes h03tw { 0%, 100% { opacity: .1; scale: 1; } 50% { opacity: .55; scale: 1.6; } }
/* 舞台光（和 P02 同一束，S2 起淡掉）+ 浮尘；图标在 S0–S1 轻轻浮动 */
#p03 .h03-beam { position: absolute; left: 330px; width: 940px; top: -60px; height: 860px; pointer-events: none; filter: blur(22px); -webkit-mask-image: linear-gradient(180deg, transparent 9%, #000 42%); mask-image: linear-gradient(180deg, transparent 9%, #000 42%); transition: opacity 700ms var(--ez); }
#p03 .h03-beam > i { position: absolute; inset: 0; clip-path: polygon(42% 0, 58% 0, 90% 100%, 10% 100%); background: linear-gradient(180deg, rgba(255, 244, 214, .15), rgba(255, 244, 214, .055) 55%, rgba(255, 244, 214, 0) 94%); }
#p03 .h03-beam:not(.on) { translate: none !important; }
#p03 .h03-motes i { position: absolute; border-radius: 50%; background: rgba(255, 244, 214, .9); opacity: 0; animation: h03mote var(--T) linear var(--d) infinite; }
@keyframes h03mote { 0% { opacity: 0; translate: 0 0; } 15% { opacity: .5; } 70% { opacity: .35; } 100% { opacity: 0; translate: -24px -240px; } }
#p03:is([data-s="0"], [data-s="1"]) .h03-t img { animation: h03fl 4.6s ease-in-out calc(var(--i) * -.9s) infinite; }
@keyframes h03fl { 0%, 100% { translate: 0 0; } 50% { translate: 0 -5px; } }
/* 小机器人（home-bot.js）：右下角探出小半个头，S2 起缩回去；不要地上的光，整只压暗一点 */
#p03 .h03-hb .hb-glow { display: none; }
/* 下半截慢慢隐进画布底边（窗口比 16:9 高时，底边不是一刀切） */
#p03 .h03-hb { -webkit-mask-image: linear-gradient(180deg, #000 36%, transparent 59%); mask-image: linear-gradient(180deg, #000 36%, transparent 59%); }
#p03 .h03-hb .hb-faces { filter: brightness(.72); }
#p03 .h03-hb .hb-rise { transition-delay: 600ms, 600ms; }
#p03 .h03-hb:not(.on) .hb-rise { transition-delay: 0s, 0s; }
/* 气泡：深色圆 + 细线框 + 黄色问号；底下两颗小圆点连到机器人头上 */
@media (prefers-reduced-motion: reduce) { #p03 .h03-dust i, #p03 .h03-motes i, #p03 .h03-t img { animation: none !important; } }
#p03 .w { display: inline-block; }
#p03 .w.k { color: var(--yel); }
#p03 .h03-s3 .w { opacity: 0; translate: 0 26px; transition: opacity 320ms var(--ez), translate 520ms var(--ez-out); transition-delay: calc(160ms + var(--w) * 180ms); }
#p03.s3 .h03-s3 .w { opacity: 1; translate: none; }
#p03.s4 .h03-s3 .w { opacity: 0; translate: 0 -26px; transition-duration: 260ms, 360ms; transition-delay: 0s; }

/* S4（= P04 S0）：大字「我们还可以，自己做产品」，下面是路线的底线、两头和两句小字。位置、样子和 P04 S0 一字不差 */
#p03 .h03-hd { top: 290px; }
#p03 .h03-hd .w { opacity: 0; translate: 0 26px; transition: opacity 320ms var(--ez), translate 520ms var(--ez-out); transition-delay: calc(180ms + var(--w) * 180ms); }
#p03.s4 .h03-hd .w { opacity: 1; translate: none; }
#p03 .h03-cap { position: absolute; margin: 0; font-size: 22px; line-height: 28px; white-space: nowrap; pointer-events: none; }
#p03 .h03-cap.c0 { left: 95px; top: 476px; color: var(--fg-2); }
#p03 .h03-cap.c1 { right: 94px; top: 454px; color: var(--fg); }
#p03 .h03-cap { opacity: 0; translate: 0 10px; transition: opacity 300ms var(--ez), translate 420ms var(--ez-out); }
#p03.s4 .h03-cap { opacity: 1; translate: none; }
#p03.s4 .h03-cap.c0 { transition-delay: 620ms; }
#p03.s4 .h03-cap.c1 { transition-delay: ${T0 + T + 60}ms; }
/* 路线：和 P04 同一个位置和缩放（P04 S2 的位置往下 110px） */
#p03 .h03-rt { position: absolute; left: 0; top: 0; width: 1440px; height: 330px; transform-origin: 0 0; transform: translate(113.7px, 290px) scale(.9331); translate: 0 110px; pointer-events: none; opacity: 0; transition: opacity 420ms var(--ez); }
#p03.s4 .h03-rt { opacity: 1; transition-delay: 420ms; }
#p03 .h03-rt .rt-base { stroke: rgba(244, 242, 236, .34); stroke-width: 2.5; stroke-dasharray: 1.5 9; }
/* 「产品」亮：黄底、外面一圈淡淡的光（P04 S0–S2 也是这样）；光点到的那一刻亮，弹一下 */
#p03 .h03-rt .rt-b.lit { box-shadow: 0 0 0 6px rgba(245, 196, 0, .14), 0 0 36px 4px rgba(245, 196, 0, .36); }
#p03 .h03-rt .rt-b { transition: opacity 360ms, scale 520ms cubic-bezier(.3, 1.6, .5, 1), background-color 220ms linear, border-color 220ms linear, color 220ms linear, box-shadow 700ms var(--ez-out); }
#p03.s4 .h03-rt .rt-b.lit { transition-delay: ${T0 + T - 40}ms; }
/* 小光点：沿整条路线（Route.path）跑，越跑越大，后面拖三层越来越淡的光尾；到头就没了 */
#p03 .cm { position: absolute; left: 0; top: 0; width: 1440px; height: 330px; pointer-events: none; }
#p03 .cm-c { position: absolute; left: 0; top: 0; width: 20px; height: 20px; offset-path: path('${R ? R.path : 'M0 0'}'); offset-distance: 0%; offset-rotate: 0deg; offset-anchor: 50% 50%; transition: offset-distance ${T}ms cubic-bezier(${EZ}); }
#p03.s4 .cm-c { offset-distance: 100%; transition-delay: ${T0}ms; }
#p03 .cm-a, #p03 .cm-b { display: block; width: 100%; height: 100%; }
#p03 .cm-a { opacity: 0; transition: opacity 160ms linear; }
#p03.s4 .cm-a { opacity: 1; transition-delay: ${T0}ms; }
#p03 .cm-b { border-radius: 50%; background: #FFE07A; box-shadow: 0 0 0 3px rgba(245, 196, 0, .35), 0 0 16px 6px rgba(245, 196, 0, .5); scale: .4; transition: scale ${T}ms cubic-bezier(${EZ}), opacity 260ms linear; }
#p03.s4 .cm-b { scale: 1.1; opacity: 0; transition-delay: ${T0}ms, ${T0 + T - 160}ms; }
#p03 .cm-tl { position: absolute; left: 0; top: 0; overflow: visible; opacity: 0; transition: opacity 160ms linear; }
#p03.s4 .cm-tl { opacity: 1; transition-delay: ${T0}ms; }
#p03 .cm-tg { transition: opacity 300ms linear; }
#p03.s4 .cm-tg { opacity: 0; transition-delay: ${T0 + T - 200}ms; }
#p03 .cm-tl path { fill: none; stroke: var(--yel); stroke-linecap: round; transition: stroke-dashoffset ${T}ms cubic-bezier(${EZ}); }
#p03 .cm-t1 { stroke-width: 5; stroke-dasharray: .03 2; stroke-dashoffset: .03; opacity: .9; }
#p03 .cm-t2 { stroke-width: 9; stroke-dasharray: .07 2; stroke-dashoffset: .07; opacity: .32; }
#p03 .cm-t3 { stroke-width: 15; stroke-dasharray: .13 2; stroke-dashoffset: .13; opacity: .1; }
#p03.s4 .cm-t1 { stroke-dashoffset: -.97; } #p03.s4 .cm-t2 { stroke-dashoffset: -.93; } #p03.s4 .cm-t3 { stroke-dashoffset: -.87; }
#p03.s4 .cm-tl path { transition-delay: ${T0}ms; }
/* 光点路过四站，各留下一个小黄点（P04 S2 四站就在这四个点上长出来） */
#p03 .cm-sp { position: absolute; width: 12px; height: 12px; margin: -6px 0 0 -6px; border-radius: 50%; background: var(--yel); box-shadow: 0 0 0 4px rgba(245, 196, 0, .16), 0 0 14px 2px rgba(245, 196, 0, .45); opacity: 0; scale: .2; transition: opacity 160ms linear, scale 460ms cubic-bezier(.3, 1.8, .5, 1); }
#p03.s4 .cm-sp { opacity: 1; scale: 1; transition-delay: var(--t); }
#p03.back .h03-rt *, #p03.back .cm * { transition-duration: 0s !important; }
`,
    mount(root, api) {
      const tilesEl = [...root.querySelectorAll('.h03-t')], names = [...root.querySelectorAll('.h03-nm')];
      const bot = window.HomeBot && HomeBot.ctl(root.querySelector('.h03-hb'));
      const REACT = [['sp', 900], ['hp', 900], ['wk', 900], ['hp', 900], ['sp', 900]];
      let order = [0, 1, 2, 3, 4], shown = 0, want = null, wLast = -1e9, wDone = false, wacc = 0;
      const paint = () => { const vis = new Set(order.slice(0, shown)); names.forEach((n, k) => n.classList.toggle('on2', vis.has(k))); };
      const pop = (k) => { if (!api.reduced) tilesEl[k].animate([{ scale: 1 }, { scale: 1.08, offset: .4 }, { scale: 1 }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' }); };
      function reveal(k) {   // 把 k 挪到「下一个要出的」位置，再多出一个
        if (order.slice(0, shown).includes(k)) { pop(k); return; }
        order = order.filter((x) => x !== k); order.splice(shown, 0, k); shown++; paint(); pop(k);
        if (bot) { const r = REACT[(shown - 1) % 5]; bot.face(r[0], r[1]); }
      }
      const nextHidden = () => order[shown];
      const live = () => { const h = document.getElementById('home'); return !h || h.classList.contains('h-on'); };
      const gated = () => api.isCur() && api.state() === 1 && shown < 5 && live();
      const NEXT = new Set(['ArrowRight', ' ', 'PageDown', 'ArrowDown']);
      const onKey = (e) => {
        if (e.metaKey || e.ctrlKey || e.altKey || !NEXT.has(e.key) || !gated()) return;
        const t = e.target; if (t && t.closest && t.closest('input,textarea,select,[contenteditable]')) return;
        e.preventDefault(); e.stopImmediatePropagation(); reveal(nextHidden());
      };
      addEventListener('keydown', onKey, true);
      root.addEventListener('click', (e) => {
        const t = e.target.closest && e.target.closest('.h03-t');
        if (t) {
          e.stopPropagation(); if (!api.isCur() || !live()) return;
          const k = +t.dataset.k, s = api.state();
          if (s === 0) { want = k; api.set(1); } else if (s === 1) reveal(k); else pop(k);
          return;
        }
        if (e.button === 0 && gated()) { e.stopPropagation(); reveal(nextHidden()); }
      });
      root.addEventListener('wheel', (e) => {   // S1 里往下滚一下 = 出一个名字。一次手势（中间停顿不到 180ms）只算一下，惯性的尾巴吞掉，不连出、不翻到 S2
        if (!api.isCur() || !live()) return;
        const gap = e.timeStamp - wLast; wLast = e.timeStamp;   // 用事件自带的时间戳：主线程卡顿时排队的事件不会被当成新手势
        if (gap > 180) { wDone = false; wacc = 0; }
        if (api.state() !== 1) return;
        if (wDone) { e.preventDefault(); e.stopPropagation(); return; }
        if (e.deltaY <= 0 || shown >= 5) return;
        e.preventDefault(); e.stopPropagation();
        wacc += e.deltaY; if (wacc < 28) return;
        wacc = 0; wDone = true; reveal(nextHidden());
      }, { passive: false });
      return {
        on(s, o) {
          if (bot) { bot.base('tc'); if (!o.pre && !o.instant && s === 0 && o.dir >= 0) bot.peek(); }
          if (s === 0) { order = [0, 1, 2, 3, 4]; shown = 0; paint(); }
          else if (s === 1) {
            if (o.dir < 0) { shown = 5; paint(); }
            else { order = [0, 1, 2, 3, 4]; shown = 0; const k = want == null ? 0 : want; want = null; reveal(k); }
          } else { shown = 5; paint(); }
        },
        enter() { if (bot) bot.start(); },
        leave() { if (bot) bot.stop(); },
        destroy() { removeEventListener('keydown', onKey, true); if (bot) bot.stop(); },
      };
    },
  });
})();
