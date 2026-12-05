/* P15 作业方向参考：手机端案例【作业参考】黑底主题（ink，v12）。
   v21（用户 2026-12-05「11 应该是作业方向参考，写一下可参考案例，也可发散创意」）：标题改「作业方向参考：手机端案例」；
      S0 两部手机上面加一句「作业可以参考这两个案例，也可以发散你自己的创意」（后半句刷黄线），手机 540→460、整排往下挪，标题下面留够空。
   原注：只用黑、纸白、黄；不用白卡，手机是深色机身 + 半透明纸白描边。
   v16（用户：「这张图去掉」）：去掉了 S2 说一句（API + TTS），原 S3、S4 → S2、S3；4 个状态。
   v14（用户：「所有的产品都要按照数据层、交互层、前端层去分……手机桌宠和手机吉他也要按这个去拆」「图3和图4、图5去掉」）：
   去掉了 原 S1 右边的三条 + 待给（基于现成模板 / 生成动效动作 / 帮你完成一些事）、原 S2 接 API 的讲解、原 S4 火山引擎四步；5 个状态：
   S0 两个案例排成一排（数据在下面 CASES）：桌宠、吉他两部手机，各自轻轻浮动、背后一圈黄色呼吸光；吉他屏幕里是录屏的第一帧（assets/cases/guitar.mp4，晴天前奏 20 秒）。下面编号名牌 01、02。
   S1 手机桌宠 · 拆三层：桌宠在左边，样机里播 pet.mp4（带控制条，能全屏）；右边是 stack.js 的五块层（v15，用户：「分层我想要这样（P11 那种），视觉层再继续分」）：
      按钮（名字、四个状态圈、喂食 / 玩耍 / 睡觉、和披萨说点什么的输入条）｜角色（柯基「披萨」）｜背景（同一张图糊开，剩下暖橙色）——括成「前端层」；
      交互层：点按喂食、说一句话；数据层，小名字「状态」：饱食、心情、精力、亲密四条（都取自 pet.mp4 / pet_poster.jpg 里的界面，条的长短照状态圈大概画）。
      竖屏的层斜过来以后，露在外面的是层的左半边和下沿，所以交互层、数据层的东西都放在左半边。另一部缩进底部一行案例签。
   S2 手机吉他：桌宠缩回底部，吉他从底部飞上来转成横放的手机，屏幕里放用户给的录屏（晴天前奏，带控制条，点了才播、有声音）；点「打开线上版」才装 iframe（录屏先停）；右边直接在黑底上放名字、按钮、复制链接。
   S3 手机吉他 · 拆三层：吉他手机淡出（S2 刚演过），换成 stack.js 的四块层：和弦键（录屏第一帧的左半边）｜琴弦（右半边）——括成「前端层」；
      交互层：左手按和弦、右手划弦；数据层，小名字「和弦和谱」：1–7 七个和弦（C Dm Em F G Am Bdim）+《晴天》这一段 6 4 1 5 6 4（取自录屏里的界面）。
   位置都用 translate / scale / rotate 写在各状态里，只动 transform、opacity、stroke-dashoffset。
   一次性的动画只在一步步往前翻时演；往回翻、直接跳到某一屏都直接是终点的样子（循环照常跑）。 */
(() => {
  /* ===== 案例数据：改这里就行 =====
     key：'pet' 桌宠（S1 讲它）、'guitar' 吉他（S2–S3 讲它），这两项别删。
     以后要加案例：加一行 { name, img }（img 是竖屏手机截图的路径），自动排进 S0 那一排，底部的案例签也跟着多一个。 */
  const CASES = [
    { key: 'pet', name: '手机桌宠' },
    { key: 'guitar', name: '手机吉他' },
  ];
  const URL_GT = 'https://xianjian-pocket-guitar.smokylime1024.chatgpt.site/';
  const IMG = 'assets/v11/img/p15/';

  /* ---------- 版面（画布 1600×900；页头 y 28–124，内容 y 160–860） ---------- */
  const PW = 280, PH = 568;          // 桌宠手机（竖）原大
  const GW = 900, GH = 462;          // 吉他手机（横）原大：屏幕 876×438，和录屏一样是 2:1
  const ROW_H = 460, SLOT = 300, GAP = 140, ROW_Y = 512, TAG_Y = 796;   // v21 手机 540→460、往下挪：上面让给「作业可以参考……」一句  // S0 一排：两部手机放大、居中，名牌在下面
  const TILT = [-2.5, 2, -1.4, 2.2];
  const DK_W = 210, DK_H = 52, DK_G = 24, DK_Y = 836;                  // S1–S3 底部案例签
  const PET_AT = [null, { x: 236, y: 460, k: .9 }, null, null];   // S1 桌宠在左，右边是分层图
  const GT_AT = [null, null, { x: 546, y: 460, k: 1 }, { x: 560, y: 470, k: .5, o: 0 }];   // S3 吉他淡出，换成分层图
  const NS = 4;

  const N = CASES.length;
  const iPet = CASES.findIndex((c) => c.key === 'pet'), iGt = CASES.findIndex((c) => c.key === 'guitar');
  const NAT = CASES.map((c) => (c.key === 'guitar' ? [GW, GH] : [PW, PH]));
  const rowX0 = (1600 - (N * SLOT + (N - 1) * GAP)) / 2;
  const cx0 = (i) => rowX0 + SLOT / 2 + i * (SLOT + GAP);
  const dkL = (i) => (1600 - (N * DK_W + (N - 1) * DK_G)) / 2 + i * (DK_W + DK_G);
  const fit = (i, h) => (i === iGt ? { k: h / GW, r: 90 } : { k: h / NAT[i][1], r: 0 });   // 吉他是横屏手机，竖着放时顺时针转 90°
  const big = (s) => (s === 0 ? -1 : s >= 2 ? iGt : iPet);
  const pad2 = (n) => String(n).padStart(2, '0');
  function posPhone(i, s) {
    if (s === 0) { const f = fit(i, ROW_H); return { x: cx0(i), y: ROW_Y, k: f.k, r: f.r + TILT[i % TILT.length], o: 1 }; }
    if (i === big(s)) return i === iGt ? { r: 0, o: 1, ...GT_AT[s] } : { k: 1, ...PET_AT[s], r: 0, o: 1 };
    const f = fit(i, 40); return { x: dkL(i) + 28, y: DK_Y, k: f.k, r: f.r, o: 0 };   // 缩进自己那张签的编号块里
  }
  let posCSS = '';
  for (let s = 0; s < NS; s++) for (let i = 0; i < N; i++) {
    const p = posPhone(i, s);
    posCSS += `#p15[data-s="${s}"] .cs[data-c="${i}"]{translate:${p.x.toFixed(1)}px ${p.y.toFixed(1)}px;scale:${p.k.toFixed(4)};rotate:${p.r}deg;opacity:${p.o};transition-delay:0s,0s,0s,${p.o ? 0 : 340}ms${p.o ? '' : ';pointer-events:none'}}\n`;
  }
  for (let s = 1; s < NS; s++) posCSS += `#p15[data-s="${s}"] .dk[data-c="${big(s)}"]{pointer-events:none}#p15[data-s="${s}"] .dk[data-c="${big(s)}"]::before{opacity:1}\n`;



  /* ---------- 页面 ---------- */
  const phoneOf = (c) => {
    if (c.key === 'pet') return `<div class="pf" data-ix><div class="scr">
      <video data-src="assets/cases/pet.mp4" poster="${IMG}pet_poster.jpg" playsinline preload="none"></video></div></div>`;
    if (c.key === 'guitar') return `<div class="pf land" data-ix><div class="scr gt-scr">
      <video class="gt-v" data-src="assets/cases/guitar.mp4" poster="${IMG}gt_poster.jpg" playsinline preload="none"></video></div></div>`;
    return `<div class="pf"><div class="scr"><img src="${c.img}" alt="${c.name}"></div></div>`;
  };
  const goOf = (c) => (c.key === 'pet' ? 1 : c.key === 'guitar' ? 2 : null);
  // 拆三层：桌宠 S1、吉他 S3；每句都取自录屏里的界面
  /* ---------- S1 / S3 分层图（stack.js）。桌宠层 480×954（= 录屏 720×1430 × 2/3），吉他层 1024×512（= 1280×640 × .8） ---------- */
  const SKI = (d, x, y, sz, sw = 2) => `<svg x="${x}" y="${y}" width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const PI = {
    bowl: '<path d="M3.5 11h17a8.5 8.5 0 0 1-17 0z"/><path d="M9 7.5c0-1.2 1-1.2 1-2.4M13 7.5c0-1.2 1-1.2 1-2.4"/>',
    smile: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 13.5a4 4 0 0 0 7 0M9.5 9.5v.01M14.5 9.5v.01"/>',
    bolt: '<path d="M13 3 5.5 13.5H12L11 21l7.5-10.5H12z"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
    ball: '<circle cx="12" cy="12" r="8.5"/><path d="M5.5 6.5c3 2.5 3 8.5 0 11M18.5 6.5c-3 2.5-3 8.5 0 11"/>',
    moon: '<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>',
    spk: '<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M15.5 9a4 4 0 0 1 0 6"/>',
    cam: '<rect x="3.5" y="7" width="17" height="12" rx="2.5"/><path d="M9 7l1.5-2h3L15 7"/><circle cx="12" cy="13" r="3"/>',
    chat: '<path d="M4.5 5.5h15v10H11l-4.5 3.5v-3.5h-2z"/>',
    mic: '<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',
  };
  const ST4 = [['bowl', '饱食', .75], ['smile', '心情', .9], ['bolt', '精力', .7], ['heart', '亲密', .08]];
  const PET_UI = `<svg class="pt-ui" viewBox="0 0 480 954" width="480" height="954" aria-hidden="true">
<text class="pt-nm" x="20" y="54">披萨</text><text class="pt-sb" x="20" y="88">柯基 · 状态不错</text>
${['spk', 'cam', 'chat'].map((k, i) => `<circle class="pt-bt" cx="${352 + i * 46}" cy="40" r="20"/>${SKI(PI[k], 340 + i * 46, 28, 24)}`).join('')}
${ST4.map(([k, t, v], i) => { const x = 38 + i * 58, y = 136, c = 2 * Math.PI * 21; return `<circle class="pt-rg" cx="${x}" cy="${y}" r="21"/><circle class="pt-rv" cx="${x}" cy="${y}" r="21" stroke-dasharray="${(c * Math.max(v, .06)).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 ${x} ${y})"/>${SKI(PI[k], x - 9, y - 9, 18)}<text class="pt-lb" x="${x}" y="${y + 44}">${t}</text>`; }).join('')}
${[['bowl', '喂食'], ['ball', '玩耍'], ['moon', '睡觉']].map(([k, t], i) => `<circle class="pt-bt" cx="${163 + i * 76}" cy="814" r="30"/>${SKI(PI[k], 149 + i * 76, 800, 28)}<text class="pt-lb" x="${163 + i * 76}" y="872" style="font-size:22px">${t}</text>`).join('')}
<rect class="pt-in" x="14" y="892" width="452" height="48" rx="24"/>${SKI(PI.mic, 30, 904, 24)}<text class="pt-ph" x="66" y="923">和披萨说点什么</text><circle class="pt-bt" cx="442" cy="916" r="17"/>
</svg>`;
  const PET_IX = `<svg class="stk-g" viewBox="0 0 480 954" width="480" height="954" aria-hidden="true">
<circle class="sk-ln2" cx="130" cy="290" r="56"/>${SKI(PI.bowl, 100, 260, 60, 1.6).replace('<svg', '<svg class="pt-ig"')}${STK.tap(130, 290)}<text x="130" y="460" style="font-size:46px">点按喂食</text>
<rect class="sk-ln sk-fill" x="98" y="560" width="64" height="112" rx="32"/><path class="sk-ln" d="M76 640a54 54 0 0 0 108 0M130 694v34"/><path class="sk-y" d="M206 590a50 50 0 0 1 0 70M232 566a86 86 0 0 1 0 118" style="stroke-width:7"/><text x="130" y="812" style="font-size:46px">说一句话</text>
</svg>`;
  const PET_DA = `<svg class="stk-g" viewBox="0 0 480 954" width="480" height="954" aria-hidden="true">
${ST4.map(([k, t, v], i) => { const y = 132 + i * 196; return `${SKI(PI[k], 30, y - 38, 44).replace('<svg', '<svg class="pt-ig"')}<text x="90" y="${y}" style="text-anchor:start;font-size:44px">${t}</text><rect class="pt-tr" x="30" y="${y + 34}" width="200" height="20" rx="10"/><rect class="pt-fl" x="30" y="${y + 34}" width="${Math.max(20, 200 * v).toFixed(0)}" height="20" rx="10"/>`; }).join('')}
</svg>`;
  const PET_STK = window.STK ? STK.html({
    at: 1, W: 480, H: 954, s: .48, cx: 700, cy: [289, 393, 469, 561, 653],
    planes: [
      { sub: '按钮', html: PET_UI },
      { sub: '角色', html: `<img class="pt-dog" src="${IMG}pet_poster.jpg" width="480" height="954" alt="柯基披萨" draggable="false">` },
      { sub: '背景', html: `<img class="pt-bg" src="${IMG}pet_poster.jpg" width="480" height="954" alt="" draggable="false">` },
      { sub: '操作方式', cls: 'sk-dots', html: PET_IX },
      { sub: '状态', cls: 'sk-solid', html: PET_DA },
    ],
    fe: [0, 1, 2], ix: 3, da: 4, first: '先做', then: '再做',
  }) : '';

  const GT_CH = [['1', 'C'], ['2', 'Dm'], ['3', 'Em'], ['4', 'F'], ['5', 'G'], ['6', 'Am'], ['7', 'Bdim']];
  const GT_SONG = [['6', 'Am'], ['4', 'F'], ['1', 'C'], ['5', 'G'], ['6', 'Am'], ['4', 'F']];
  const GT_IX = `<svg class="stk-g" viewBox="0 0 1024 512" width="1024" height="512" aria-hidden="true">
<circle class="sk-ln sk-fill" cx="220" cy="290" r="58"/><text class="sk-k" x="220" y="292" style="font-size:52px">1</text><text class="sk-k sk-s" x="220" y="330" style="font-size:24px">C</text>${STK.tap(220, 290)}<text x="220" y="470">左手按和弦</text>
${[210, 262, 314, 366].map((y) => `<path class="sk-ln2" d="M560 ${y}H940" opacity=".7"/>`).join('')}<path class="sk-arc" d="M752 168V398"/><path class="sk-y" d="M734 380l18 22 18-22"/>${STK.hand(706, 334, 104)}<text x="752" y="470">右手划弦</text>
</svg>`;
  const GT_DA = `<svg class="stk-g" viewBox="0 0 1024 512" width="1024" height="512" aria-hidden="true">
${GT_CH.map(([n, c], i) => `<rect class="sk-ln2 sk-fill" x="${84 + i * 124}" y="188" width="112" height="120" rx="18"/><text class="sk-k sk-s" x="${140 + i * 124}" y="236" style="font-size:36px">${n}</text><text class="sk-k" x="${140 + i * 124}" y="290" style="fill:var(--yel);font-size:${c.length > 2 ? 34 : 44}px">${c}</text>`).join('')}
<text x="138" y="420" style="font-size:44px">晴天</text>
${GT_SONG.map(([n, c], i) => `<rect class="sk-ln2" x="${220 + i * 110}" y="350" width="98" height="110" rx="16" style="fill:rgba(245,196,0,.1)"/><text class="sk-k" x="${269 + i * 110}" y="408" style="font-size:48px">${n}</text><text class="sk-k sk-s" x="${269 + i * 110}" y="444" style="font-size:26px">${c}</text>`).join('')}
</svg>`;
  const GT_STK = window.STK ? STK.html({
    at: 3, W: 1024, H: 512, s: .5, cx: 560, cy: [300, 410, 520, 630],
    planes: [
      { sub: '和弦键', html: `<div class="gt-cr" style="left:0;width:432px;background-position:0 0"></div>` },
      { sub: '琴弦', html: `<div class="gt-cr" style="left:436px;width:588px;background-position:-436px 0"></div>` },
      { sub: '操作方式', cls: 'sk-dots', html: GT_IX },
      { sub: '和弦和谱', cls: 'sk-solid', html: GT_DA },
    ],
    fe: [0, 1], ix: 2, da: 3, first: '先做', then: '再做',
  }) : '';

  const html = `
${CASES.map((c, i) => `<div class="cs${c.key === 'pet' ? ' cs-pet' : c.key === 'guitar' ? ' cs-gt' : ''}" data-c="${i}" style="--i:${i};width:${NAT[i][0]}px;height:${NAT[i][1]}px;margin:${-NAT[i][1] / 2}px 0 0 ${-NAT[i][0] / 2}px">
  <i class="glw"></i><div class="hop"><div class="cs-in" data-in="0" style="--i:${i}"><div class="fz">${phoneOf(c)}</div></div></div>${goOf(c) != null ? `<button class="cs-hit" type="button" data-go="${goOf(c)}" aria-label="${c.name}"></button>` : ''}
</div>
<div class="nm-w" style="left:${cx0(i)}px;top:${TAG_Y}px"><span class="nm" data-in="0" style="--i:${i + 2}"><i>${pad2(i + 1)}</i>${c.name}</span></div>
<${goOf(c) != null ? 'button type="button"' : 'div'} class="dk" data-c="${i}"${goOf(c) != null ? ` data-go="${goOf(c)}"` : ''} data-in="1" style="left:${dkL(i)}px;--i:${i + 3}"><i class="dk-n">${pad2(i + 1)}</i><span class="dk-t">${c.name}</span></${goOf(c) != null ? 'button' : 'div'}>`).join('')}

<p class="p15-ref" data-in="0" data-out="1">作业可以参考这两个案例，<span class="p15-hl">也可以发散你自己的创意</span></p>

${PET_STK}

<div class="gc-w"><div class="gc" data-in="2" data-out="3">
  <h3 class="gc-t">弦间 · 口袋吉他</h3>
  <div class="gc-act">
    <button class="gt-btn" type="button">打开线上版</button>
    <p class="gt-msg">没联网，先看录屏</p>
  </div>
  <div class="gt-link"></div>
</div></div>
${GT_STK}`;

  const css = `
#p15 .pg-b { overflow: hidden; bottom: calc(-1 * var(--lift, 0px)); }   /* v18：内容层往上提多少，裁切框就往下补多少，裁切边一直在画布底边，底部的两张签不被裁 */
#p15 .en { font-family: var(--k-latin); }

/* ---------- 案例手机：原大放好，中心对准 (0,0)，各状态用 translate/scale/rotate 摆位 ---------- */
#p15 .cs { position: absolute; left: 0; top: 0; z-index: 4; transform-origin: 50% 50%; transition-property: translate, scale, rotate, opacity; transition-duration: 640ms, 640ms, 640ms, 200ms; transition-timing-function: var(--ez-out), var(--ez-out), var(--ez-out), linear; }
#p15 .cs .hop, #p15 .cs .cs-in, #p15 .cs .fz { width: 100%; height: 100%; }
#p15 .cs-in { transition-duration: 420ms; transition-timing-function: var(--ez-out); }
#p15 .cs-in:not(.on) { translate: 0 60px !important; }
/* 手机：深色机身、2px 半透明纸白描边，不加投影；屏幕里照常（桌宠是真截图，吉他是深色界面） */
#p15 .pf { position: relative; width: 100%; height: 100%; box-sizing: border-box; padding: 10px; border-radius: 46px; background: var(--panel); border: 2px solid rgba(244, 242, 236, .42); }
#p15 .pf .scr { position: relative; width: 100%; height: 100%; border-radius: 35px; overflow: hidden; background: #000; }
#p15 .pf.land { border-radius: 40px; }
#p15 .pf.land .scr { border-radius: 29px; background: var(--blk); }
#p15 .pf video, #p15 .pf img { display: block; width: 100%; height: 100%; object-fit: cover; }
#p15 .cs-hit { position: absolute; inset: 0; z-index: 3; border-radius: 40px; cursor: pointer; }
#p15:not([data-s="0"]) .cs-hit { display: none; }
/* S0：手机轻轻浮动，背后一圈黄色呼吸光（两部错开半拍） */
#p15 .glw { position: absolute; inset: -6% -34%; border-radius: 50%; background: radial-gradient(closest-side, rgba(245, 196, 0, .2), rgba(245, 196, 0, .07) 55%, rgba(245, 196, 0, 0)); opacity: 0; pointer-events: none; transition: opacity 500ms linear; }
#p15 .cs-gt .glw { inset: -34% -6%; }   /* 吉他是横屏手机竖着放（转了 90°），光晕的长短边对调 */
#p15[data-s="0"] .glw { opacity: 1; }
@keyframes p15br { from { opacity: .4; } to { opacity: 1; } }
@keyframes p15fz { from { translate: 0 0; } to { translate: 0 -9px; } }
#p15.cur[data-s="0"] .glw { animation: p15br 3.2s ease-in-out infinite alternate; animation-delay: calc(var(--i) * -1.6s); }
#p15.cur[data-s="0"] .fz { animation: p15fz 2.8s ease-in-out infinite alternate; animation-delay: calc(var(--i) * -1.4s); }

/* S0 上面一句：作业方向参考（后半句黄线从左往右刷出来） */
#p15 .p15-ref { position: absolute; left: 0; right: 0; top: 200px; margin: 0; text-align: center; font-size: 36px; line-height: 52px; font-weight: 600; -webkit-text-stroke: .012em currentColor; color: var(--fg); white-space: nowrap; }
#p15 .p15-hl { position: relative; color: var(--yel); }
#p15 .p15-hl::after { content: ''; position: absolute; left: -.04em; right: -.04em; bottom: -.12em; height: .14em; border-radius: 2px; background: var(--yel); transform-origin: 0 50%; scale: 0 1; transition: scale 520ms var(--ez-out); }
#p15 .p15-ref.on .p15-hl::after { scale: 1 1; transition-delay: 700ms; }
/* S0 名牌：黄色编号块 + 纸白名字，直接放在黑底上；离开 S0 往下退 */
#p15 .nm-w { position: absolute; width: 0; height: 0; z-index: 5; transition: opacity 220ms linear, translate 420ms var(--ez-out); }
#p15:not([data-s="0"]) .nm-w { opacity: 0; translate: 0 24px; pointer-events: none; }
#p15 .nm { position: absolute; left: 0; top: 0; transform: translate(-50%, -50%); display: inline-flex; align-items: center; gap: 14px; height: 48px; color: var(--fg); font-size: 28px; font-weight: 600; white-space: nowrap; transition-delay: calc(240ms + var(--i) * 90ms); }
#p15 .nm i { flex: none; width: 40px; height: 36px; border-radius: 8px; background: var(--yel); color: var(--blk); display: grid; place-items: center; font: 700 20px/1 var(--k-mono); font-style: normal; }

/* S1–S3 底部案例签：细框；讲到哪个，哪个盖一层纸白（字换墨黑，编号块换成黑底黄字） */
#p15 .dk { position: absolute; top: ${DK_Y - DK_H / 2}px; z-index: 5; width: ${DK_W}px; height: ${DK_H}px; box-sizing: border-box; display: flex; align-items: center; gap: 12px; padding: 0 14px 0 6px; border: 1.5px solid var(--line-2); border-radius: 12px; background: var(--blk); color: var(--fg); font: 600 24px/1 var(--k-cjk); white-space: nowrap; isolation: isolate; transition-duration: 360ms; transition-timing-function: var(--ez-out); transition-delay: calc(120ms + var(--i) * 70ms); }
/* v18（用户：「图3、图4的按钮，底部对齐，稍微均匀一点」）：整页按步上下挪（v21 用户「标题和内容要有间距」：lift 改成 -40 / -20 / -40，内容往下放），两张签用 var(--lift) 补回来，每一步都停在同一个底部位置 */
#p15 .dk.on { translate: 0 var(--lift, 0px); }
#p15 .dk:not(.on) { translate: 0 calc(var(--lift, 0px) + 24px); }
#p15 .dk { transition-property: opacity, translate, scale, rotate; transition-duration: 360ms, 560ms, 360ms, 360ms; transition-timing-function: var(--ez-out), var(--ez-io), var(--ez-out), var(--ez-out); transition-delay: calc(120ms + var(--i) * 70ms), 0s, 0s, 0s; }
#p15 .dk::before { content: ''; position: absolute; inset: -1.5px; z-index: -1; border-radius: 12px; background: var(--paper); opacity: 0; transition: opacity 300ms; }
#p15 .dk-t { transition: color 300ms; }
#p15 .dk-n { flex: none; width: 36px; height: 36px; border-radius: 8px; background: var(--yel); color: var(--blk); display: grid; place-items: center; font: 700 20px/1 var(--k-mono); font-style: normal; transition: background-color 300ms, color 300ms; }
${[1, 2, 3].map((s) => `#p15[data-s="${s}"] .dk[data-c="${big(s)}"] .dk-t`).join(', ')} { color: var(--blk); }
${[1, 2, 3].map((s) => `#p15[data-s="${s}"] .dk[data-c="${big(s)}"] .dk-n`).join(', ')} { background: var(--blk); color: var(--yel); }
#p15 button.dk { cursor: pointer; }
#p15 button.dk:hover { border-color: var(--fg-2); }

/* S1 / S3 分层图里的东西（stack.js 管层和右边的字，这里只管层里画什么） */
#p15 .pt-ui { position: absolute; inset: 0; color: #FFF8EC; }
#p15 .pt-ui text { fill: #FFF8EC; font-family: var(--k-cjk); }
#p15 .pt-nm { font-size: 40px; font-weight: 700; }
#p15 .pt-sb { font-size: 20px; font-weight: 500; opacity: .85; }
#p15 .pt-lb { font-size: 17px; font-weight: 600; text-anchor: middle; }
#p15 .pt-bt { fill: rgba(255, 248, 236, .3); stroke: rgba(255, 248, 236, .55); stroke-width: 1.5; }
#p15 .pt-rg { fill: rgba(255, 248, 236, .22); stroke: rgba(255, 248, 236, .3); stroke-width: 4; }
#p15 .pt-rv { fill: none; stroke: #FFF8EC; stroke-width: 4; stroke-linecap: round; }
#p15 .pt-in { fill: rgba(255, 248, 236, .85); }
#p15 .pt-ui .pt-ph { fill: #8a7a66; font-size: 20px; font-weight: 500; }
#p15 .pt-dog { position: absolute; left: 0; top: 0; display: block; -webkit-mask-image: radial-gradient(ellipse 56% 39% at 50% 48%, #000 62%, transparent 100%); mask-image: radial-gradient(ellipse 56% 39% at 50% 48%, #000 62%, transparent 100%); }
#p15 .pt-bg { position: absolute; left: 0; top: 0; display: block; filter: blur(36px) saturate(1.05); scale: 1.35; }
#p15 .stk-g .pt-ig { color: var(--fg); overflow: visible; }
#p15 .stk-g .pt-ig :is(path, circle, rect) { stroke: currentColor; }
#p15 .stk-g .pt-tr { fill: rgba(244, 242, 236, .14); stroke: none; }
#p15 .stk-g .pt-fl { fill: var(--yel); stroke: none; }
#p15 .gt-cr { position: absolute; top: 0; height: 512px; background-image: url('${IMG}gt_poster.jpg'); background-size: 1024px 512px; background-repeat: no-repeat; }

/* ---------- S2 吉他（S3 拆三层时这一栏收走） ---------- */
#p15 .gt-scr iframe { position: absolute; inset: 0; z-index: 2; width: 100%; height: 100%; border: 0; background: #000; }
/* 右栏：不用卡，名字、按钮、复制链接直接放在黑底上 */
#p15 .gc-w { position: absolute; left: 1070px; top: 460px; transform: translateY(-50%); z-index: 5; }
#p15 .gc { width: 440px; transition-duration: 640ms; transition-timing-function: var(--ez-out); }
#p15 .gc.on { transition-delay: 300ms; }
#p15 .gc:not(.on) { translate: 60px 0 !important; }
#p15 .gc-t { margin: 0; font-size: 44px; line-height: 1.2; font-weight: 600; -webkit-text-stroke: .015em currentColor; white-space: nowrap; }
#p15 .gc-act { position: relative; margin-top: 32px; height: 60px; }
#p15 .gt-btn { height: 60px; padding: 0 30px; border-radius: 14px; border: 2px solid var(--yel); background: var(--yel); color: var(--blk); font: 600 26px/1 var(--k-cjk); cursor: pointer; transition: translate 160ms var(--ez-out), box-shadow 160ms var(--ez-out), background-color 160ms, color 160ms; }
#p15 .gt-btn:hover { translate: 0 -2px; box-shadow: 0 8px 22px rgba(245, 196, 0, .3); }
#p15 .gt-btn:active { translate: 0 1px; box-shadow: none; }
#p15.live .gt-btn { background: transparent; color: var(--yel); }
#p15 .gt-msg { position: absolute; left: 0; top: 70px; margin: 0; font-size: 22px; font-weight: 600; color: var(--yel); white-space: nowrap; opacity: 0; transition: opacity 200ms linear; }
#p15 .gt-msg.on2 { opacity: 1; }
#p15 .gt-link { margin-top: 48px; }
#p15 .gc .todo { display: block; width: max-content; margin: 22px 0 0; }
${posCSS}`;

  Deck.page({
    id: 'p15', mod: 2, short: '作业参考', title: '作业方向参考：手机端案例', states: NS, lift: [0, -40, -20, -40], theme: 'ink',
    steps: ['可参考案例', '桌宠三层', '手机吉他', '吉他三层'],
    html, css,
    mount(root, api) {
      const $ = (s) => root.querySelector(s);
      const video = $('.cs-pet video'), gv = $('.gt-v'), scr = $('.gt-scr'), btn = $('.gt-btn'), msg = $('.gt-msg');
      api.qr($('.gt-link'), URL_GT, 0, '手机吉他');
      root.querySelectorAll('.cs-hit, .dk[data-go]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); api.set(+b.dataset.go); }));
      // 控制条只在桌宠放大时出现，而且等视频读到了再出（小卡上、还在读的时候都不要播放键和转圈）
      let cs = 0, frame = null;
      // 吉他录屏同理：只在 S2 大手机里、没开线上版时出控制条
      const ctl = () => {
        if (video) video.controls = cs === 1 && video.readyState >= 1;
        if (gv) gv.controls = cs === 2 && !frame && gv.readyState >= 1;
      };
      if (video) video.addEventListener('loadedmetadata', ctl);
      if (gv) gv.addEventListener('loadedmetadata', ctl);
      const closeLive = () => {
        if (frame) { frame.remove(); frame = null; }
        root.classList.remove('live'); btn.textContent = '打开线上版'; msg.classList.remove('on2'); ctl();
      };
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (frame) { closeLive(); return; }
        if (!navigator.onLine) { msg.classList.add('on2'); return; }
        msg.classList.remove('on2');
        frame = document.createElement('iframe');
        frame.setAttribute('allow', 'autoplay; fullscreen');
        frame.title = '弦间 · 口袋吉他';
        frame.src = URL_GT;
        if (gv && !gv.paused) gv.pause();
        scr.appendChild(frame);
        root.classList.add('live'); btn.textContent = '回到录屏'; ctl();
      });
      return {
        on(s, o) {
          if (s !== 2) closeLive();
          // 一步步往前翻进来时，循环等一次性的动画演完再开始；往回翻、直接跳过来马上开始
          root.classList.toggle('fwd', !o.instant && o.dir > 0 && !api.reduced);
          cs = s; ctl();
          if (video && (s === 0 || s >= 2) && !video.paused) video.pause();
          if (gv && s !== 2 && !gv.paused) gv.pause();   // S3 吉他淡出，换成分层图
          // 直接打开到某个状态、或者往回翻：这一状态里一次性的 CSS 动画直接摆到终点（位置的过渡照常）
          if (o.instant || o.dir < 0) for (const a of root.getAnimations({ subtree: true })) {
            if (!(window.CSSAnimation && a instanceof CSSAnimation) && !o.instant) continue;
            const t = a.effect && a.effect.getComputedTiming && a.effect.getComputedTiming();
            if (t && t.iterations !== Infinity && t.endTime !== Infinity) { try { a.finish(); } catch (e) { /* */ } }
          }
        },
        leave() { closeLive(); if (gv && !gv.paused) gv.pause(); },
        destroy() { closeLive(); },
      };
    },
  });
})();
