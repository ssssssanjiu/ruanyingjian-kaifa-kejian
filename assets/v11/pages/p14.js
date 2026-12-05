/* P14 手机钢琴（黑底主题 ink，v12；v16 在 S0 后面插了 S1 拆三层，共 5 个状态，下面说明里的 S1–S3 = 新 S2–S4，代码里已换成新编号）
   S0 一起弹：左边电脑样机（深色机身、半透明纸白描边）里是键盘试音盒；右边一部横放的手机（同样的机身写法），屏幕里是手机钢琴的横屏真截图。
      手机轻轻浮动，背后一圈黄色呼吸光；琴键一个个亮起、指尖点一下、往上冒声波，像有人在弹（循环）。
      手机下面「试一试」（联网时把 /mobile/ 装进手机样机）+「复制链接」，发到群里大家一起弹
   S1 两台样机缩到上方，当表头；对比表一行一行出，每行出来时左边的图标动一下：鼠标变手指、横屏转竖屏、桌子变口袋、摄像头旁边冒出陀螺仪、定位、震动
   S2 第四行垫上纸色主卡（字换墨黑），手机那一格的五个词逐个刷上黄色记号笔（底部那一行字讲师要求去掉了）
   S3 手机上的一个坑：电脑退场，横放的手机放大到左边。屏幕先暗下来，中间一个静音的喇叭；手机顶边的静音键（上面放大镜里看得清）拨过去，
      黄色的静音条被盖住，喇叭从静音变成出声，屏幕亮回来，琴键上冒出声波（循环）。右边标题 + 一句「在手机上，要把静音键打开」，「静音键」下面刷一道黄线
   只用黑、纸白、黄。一次性的动画只在一步步往前翻时播；往回翻、直接跳到某一屏都直接是终点的样子（循环照常跑）。 */
(() => {
  const MOB = 'https://vibecoding-piano.xiawa220.chatgpt.site/mobile/';
  const DESK = 'assets/v11/img/shots/piano_v1.jpg';
  const PHONE = 'assets/v11/img/shots/piano_mobile_land.png';   // 真机横屏截图 2532×1170
  const SV = 'fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"';
  const I = {
    mouse: '<rect x="14" y="5" width="20" height="36" rx="10"/><path d="M24 5v11"/>',
    finger: '<path d="M20 25V10.5a3.2 3.2 0 0 1 6.4 0V22"/><path d="M26.4 21.5v-1a3.2 3.2 0 0 1 6.4 0V23"/><path d="M32.8 22.5a3.2 3.2 0 0 1 6.4 0V31c0 6.6-5 11-11.4 11h-2.4c-3.6 0-6-1.3-8.4-4l-6-6.8a3 3 0 0 1 4.3-4.2L20 31"/>',
    screen: '<rect x="9" y="14.5" width="30" height="19" rx="3.5"/><path d="M34 24h.01" stroke-width="3.4"/>',
    desk: '<rect x="15" y="6" width="18" height="12.5" rx="1.8"/><path d="M24 18.5v4.5M19 23h10M5 27h38M9 27v14M39 27v14"/>',
    pocket: '<rect x="17.5" y="3.5" width="13" height="22" rx="2.8"/><path class="pk" d="M9 15h30v12c0 7.5-6.6 12.6-15 15-8.4-2.4-15-7.5-15-15z"/><path d="M13 20h22" stroke-dasharray="2.2 3.4"/>',
    cam: '<path d="M8 16h7l3.5-5h11l3.5 5h7a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V18a2 2 0 0 1 2-2z"/><circle cx="24" cy="26.5" r="7"/>',
    gyro: '<circle cx="24" cy="24" r="15"/><ellipse cx="24" cy="24" rx="15" ry="6"/><path d="M24 6v36"/><circle cx="24" cy="24" r="2.6" fill="currentColor"/>',
    pin: '<path d="M24 43s13-12.6 13-23.4a13 13 0 0 0-26 0C11 30.4 24 43 24 43z"/><circle cx="24" cy="19.6" r="4.6"/>',
    buzz: '<rect x="16" y="8" width="16" height="32" rx="3.5"/><path d="M10 17v14M5 21v6M38 17v14M43 21v6"/>',
  };
  const ic = (k, size, cls = '') => `<svg class="${cls}" viewBox="0 0 48 48" width="${size}" height="${size}" ${SV} aria-hidden="true">${I[k]}</svg>`;

  /* ---------- 横放的手机：原大就是 S3 的样子。屏幕比例跟截图一样（2532:1170），四周 12 宽的边 ---------- */
  const BZ = 12, SW = 796, SH = Math.round(SW * 1170 / 2532), PW = SW + 2 * BZ, PH = SH + 2 * BZ;   // 屏幕 796×368，机身 820×392
  // 各状态的左上角和缩放（画布坐标）。S0 电脑和手机底边对齐在 y 626；S1、S2 缩成表头，底边对齐在 y 331
  const MP = [{ x: 772, y: 289, k: .86 }, { x: 928, y: 237, k: .24 }, { x: 928, y: 237, k: .24 }, { x: 72, y: 400, k: 1 }];
  const LP = [{ x: 123, y: 267, k: .78 }, { x: 458, y: 214, k: .254 }];
  // 顶边的按键（机身坐标）。顺时针横放：竖着时左边的静音键、音量键到了顶边靠右，电源键到了底边
  const SWX = 650, SWW = 44;                     // 静音键
  const LZ = { cx: MP[3].x + SWX + SWW / 2, cy: 262, r: 76 };   // S3 放大镜：圆心正对静音键
  // 截图里 15 个白键 C4–C6：中心 x = 130 + i×162.3，琴键 y 392–955；换成屏幕坐标
  const KS = SW / 2532, kx = (i) => (130 + i * 162.3) * KS, KWD = 162.3 * KS, KT = 392 / 1170 * SH, KB = 955 / 1170 * SH, TAPY = 240;
  const TAPS = [[2, 0], [4, .45], [9, 1.05], [12, 1.5]];   // [第几个白键, 第几秒按]：E4、G4、E5、A5，一圈 4 秒（喇叭在正中 C5 上方，不挡）
  const keyFx = `<svg class="kfx" viewBox="0 0 ${SW} ${SH}" width="${SW}" height="${SH}" aria-hidden="true">${TAPS.map(([i, t]) => {
    const x = kx(i).toFixed(1), y0 = KT.toFixed(1);
    return `<g class="kp" style="--t:${t}s"><rect class="kl" x="${(kx(i) - KWD / 2).toFixed(1)}" y="${y0}" width="${KWD.toFixed(1)}" height="${(KB - KT).toFixed(1)}"/>` +
      `<circle class="kr" cx="${x}" cy="${TAPY}" r="13"/><circle class="kd" cx="${x}" cy="${TAPY}" r="11"/>` +
      `<path class="ka a1" d="M${(kx(i) - 13).toFixed(1)} ${(KT - 8).toFixed(1)}a15 15 0 0 1 26 0"/><path class="ka a2" d="M${(kx(i) - 22).toFixed(1)} ${(KT - 16).toFixed(1)}a26 26 0 0 1 44 0"/></g>`;
  }).join('')}</svg>`;

  // 对比表（照抄内容稿）。最后一行手机那一格拆成五个词，S2 逐个刷记号笔
  const HW = ['触屏', '陀螺仪', '麦克风', '定位', '震动'];
  const ROWS = [
    ['操作方式', '鼠标 + 键盘', '手指触控，支持多指和弦'],
    ['屏幕与布局', '横向宽屏，按钮可以展开', '竖屏或小横屏；按钮精简，触控区加大'],
    ['使用场景', '固定在桌上，适合深度操作', '随时掏出来玩，顺手分享'],
    ['可调用的硬件', '摄像头、麦克风、外接设备', HW.map((w, j) => `<span class="w" style="--j:${j}">${w}</span>`).join('、')],
  ];
  // 每行左边的小图标：出来时动一下，停在「手机」那一边
  const TILE = [
    `${ic('mouse', 40, 'a1 g-mouse')}${ic('finger', 40, 'a1 g-finger')}<i class="rip"></i>`,
    `<svg class="a1 g-rot" viewBox="0 0 48 48" width="40" height="40" ${SV} aria-hidden="true"><g class="rot">${I.screen}</g></svg>`,
    `${ic('desk', 40, 'a1 g-desk')}${ic('pocket', 40, 'a1 g-pocket')}`,
    `${ic('cam', 40, 'a1 g-cam')}${ic('gyro', 22, 'g-mini m1')}${ic('pin', 22, 'g-mini m2')}${ic('buzz', 22, 'g-mini m3')}`,
  ];
  const RT = (i) => 300 + i * 650;   // 第 i 行出来的时刻（毫秒）
  const TBX = 112, TBW = 1376;       // 对比表：左边、宽（三列 330 / 470 / 其余）

  // 喇叭：喇叭身子 + 静音的叉 + 两道声波
  const SPK = `<svg viewBox="0 0 48 48" width="62" height="62" ${SV} aria-hidden="true"><path class="sb" d="M7 19h8.5L27 9.5v29L15.5 29H7z"/><g class="sx"><path d="M33.5 19.5l9 9M42.5 19.5l-9 9"/></g><path class="sw sw1" d="M32 18.5a8 8 0 0 1 0 11"/><path class="sw sw2" d="M36.5 14a14 14 0 0 1 0 20"/></svg>`;
  // 放大镜里的静音键：手机顶边（下面一截深色机身）+ 凸出来的键座 + 黄色静音条 + 拨片；上面一个小箭头，拨的方向
  const LENS = `<svg class="lens" data-in="4" viewBox="0 0 152 152" width="152" height="152" aria-hidden="true">
    <defs><clipPath id="p14lc"><circle cx="76" cy="76" r="73"/></clipPath></defs>
    <circle class="lz-bg" cx="76" cy="76" r="74"/>
    <g clip-path="url(#p14lc)">
      <rect class="lz-body" x="-10" y="98" width="172" height="80"/><path class="lz-edge" d="M-10 98H162"/>
      <rect class="lz-hs" x="28" y="68" width="96" height="32" rx="8"/>
      <rect class="lz-st" x="84" y="75" width="32" height="16" rx="4"/>
      <rect class="lz-kn" x="34" y="73" width="44" height="22" rx="6"/>
      <path class="lz-ar" pathLength="1" d="M48 46H100M90 37l10 9-10 9"/>
    </g>
    <circle class="lz-ring" cx="76" cy="76" r="74"/>
  </svg>`;

  const html = `
<i class="mglow" data-in="0" data-out="2"></i>
<div class="lap">
  <div class="lap-s"><img src="${DESK}" alt="电脑上的键盘试音盒" draggable="false"></div>
  <div class="lap-b"></div>
</div>
<div class="mob"><div class="mob-f">
  <i class="mob-k" style="left:480px"></i><i class="mob-k" style="left:546px"></i><i class="mob-k pw" style="left:534px"></i>
  <i class="mob-sw"><i class="sw-st"></i><i class="sw-kn"></i></i>
  <div class="mob-s"><img src="${PHONE}" alt="手机钢琴（横屏）" draggable="false">
    <i class="scrim"></i>
    ${keyFx}
    <div class="spk" data-in="4">${SPK}</div>
  </div>
  <i class="mob-i"></i>
</div></div>
<div class="act" data-out="2">
  <button class="try" type="button" data-ix>试一试</button>
  <div class="cp"></div>
  <p class="msg">没联网，先看截图</p>
</div>

<div class="tb">
  <div class="th" data-in="2" data-out="4"><span>维度</span><span>电脑端</span><span>手机端</span></div>
  ${ROWS.map((r, i) => `<div class="tr r${i + 1}" data-in="2" data-out="4" style="--r:${i};top:${392 + i * 92}px">
    <i class="bg"></i>
    <span class="c0"><span class="tile">${TILE[i]}</span><b>${r[0]}</b></span><span class="c1">${r[1]}</span><span class="c2">${r[2]}</span>
  </div>`).join('\n  ')}
</div>

${LENS}
<i class="lz-cn" data-in="4"></i>
<div class="pit">
  <h2 class="hd" data-in="4">手机上的一个坑</h2>
  <p class="l1" data-in="4">在手机上，要把<span class="hl">静音键</span>打开</p>
</div>`;

  const css = `
/* ---------- 两台样机：用 translate + scale 摆到各状态的位置 ---------- */
#p14 .lap, #p14 .mob { position: absolute; left: 0; top: 0; z-index: 1; transform-origin: 0 0; transition: translate 620ms var(--ez-out), scale 620ms var(--ez-out), opacity 320ms var(--ez-out); }
#p14 .lap { width: 760px; height: 460px; translate: ${LP[0].x}px ${LP[0].y}px; scale: ${LP[0].k}; }
#p14.s2 .lap { translate: ${LP[1].x}px ${LP[1].y}px; scale: ${LP[1].k}; }
#p14.s4 .lap { opacity: 0; }
/* 电脑：深色机身 + 2px 半透明纸白描边（和手机框同一个写法），底座浅一点 */
#p14 .lap-s { position: absolute; left: 38px; top: 0; width: 684px; height: 438px; box-sizing: border-box; padding: 12px; border-radius: 20px 20px 6px 6px; background: var(--panel); border: 2px solid rgba(244, 242, 236, .42); }
#p14 .lap-s img { display: block; width: 100%; height: 100%; object-fit: cover; border-radius: 6px; }
#p14 .lap-b { position: absolute; left: 0; top: 438px; width: 760px; height: 22px; box-sizing: border-box; border-radius: 3px 3px 16px 16px; background: #26262A; border: 2px solid rgba(244, 242, 236, .42); }
#p14 .lap-b::after { content: ''; position: absolute; left: 50%; top: -2px; width: 110px; height: 8px; translate: -50% 0; border-radius: 0 0 8px 8px; background: rgba(244, 242, 236, .3); }
#p14 .mob { width: ${PW}px; height: ${PH}px; translate: ${MP[0].x}px ${MP[0].y}px; scale: ${MP[0].k}; }
#p14.s2 .mob { translate: ${MP[1].x}px ${MP[1].y}px; scale: ${MP[1].k}; }
#p14.s4 .mob { translate: ${MP[3].x}px ${MP[3].y}px; scale: ${MP[3].k}; }
/* 手机：深色机身、2px 半透明纸白描边、按键同色；横放，灵动岛在右边，静音键和音量键在顶边，电源键在底边 */
#p14 .mob-f { position: absolute; inset: 0; box-sizing: border-box; border-radius: 54px; background: var(--panel); border: 2px solid rgba(244, 242, 236, .42); }
#p14 .mob-s { position: absolute; left: ${BZ - 2}px; top: ${BZ - 2}px; width: ${SW}px; height: ${SH}px; border-radius: 42px; overflow: hidden; background: #000; }
#p14 .mob-s > img { display: block; width: 100%; height: 100%; object-fit: cover; }
#p14 .mob-s iframe { position: absolute; left: 0; top: 0; width: 844px; height: 390px; border: 0; transform-origin: 0 0; scale: ${(SW / 844).toFixed(4)}; background: #fff; z-index: 5; }
#p14 .mob-i { position: absolute; left: ${BZ - 2 + SW - 30}px; top: ${(PH - 96) / 2 - 2}px; width: 20px; height: 96px; border-radius: 10px; background: var(--blk); z-index: 6; }
#p14 .mob-k { position: absolute; top: -8px; width: 56px; height: 6px; border-radius: 3px 3px 0 0; background: rgba(244, 242, 236, .42); }
#p14 .mob-k.pw { top: auto; bottom: -8px; width: 80px; border-radius: 0 0 3px 3px; }
#p14 .mob-sw { position: absolute; left: ${SWX - 2}px; top: -10px; width: ${SWW}px; height: 8px; border-radius: 4px 4px 0 0; background: rgba(244, 242, 236, .42); overflow: hidden; }
#p14 .sw-st { position: absolute; left: 25px; top: 2px; width: 14px; height: 5px; border-radius: 2px; background: var(--yel); opacity: 0; }
#p14 .sw-kn { position: absolute; left: 3px; top: 1.5px; width: 20px; height: 6px; border-radius: 3px; background: #F4F2EC; translate: 19px 0; }
/* 缩成表头时，给缩小的样机补一道看得见的浅色边 */
#p14 .lap-s::after, #p14 .mob-f::after { content: ''; position: absolute; inset: -2px; border-radius: inherit; border: 7px solid rgba(244, 242, 236, .5); opacity: 0; transition: opacity 240ms; pointer-events: none; z-index: 7; }
#p14.s2:not(.s3) .lap-s::after, #p14.s2:not(.s3) .mob-f::after { opacity: 1; transition-delay: 380ms; }
/* S0 进页：电脑从下面浮上来转正，手机从右边甩进来，按钮最后出（只在往前进页时播，用 transform，不碰定位用的 translate） */
@keyframes p14lap { from { opacity: 0; transform: translateY(56px) rotate(-2.5deg); } }
@keyframes p14mob { from { opacity: 0; transform: translateX(140px) rotate(5deg); } }
@keyframes p14act { from { opacity: 0; transform: translateY(24px); } }
#p14.in0[data-s="0"] .lap { animation: p14lap 720ms var(--ez-out) 80ms both; }
#p14.in0[data-s="0"] .mob { animation: p14mob 760ms var(--ez-out) 260ms both; }
#p14.in0[data-s="0"] .act { animation: p14act 460ms var(--ez-out) 700ms both; }
/* S0 手机轻轻浮动，背后一圈黄色呼吸光 */
#p14 .mglow { position: absolute; left: ${Math.round(MP[0].x + PW * MP[0].k / 2 - 560)}px; top: ${Math.round(MP[0].y + PH * MP[0].k / 2 - 300)}px; width: 1120px; height: 600px; z-index: 0; border-radius: 50%; background: radial-gradient(closest-side, rgba(245, 196, 0, .17), rgba(245, 196, 0, .06) 55%, rgba(245, 196, 0, 0)); pointer-events: none; }
#p14 .mglow { transition-duration: 600ms; }
@keyframes p14br { from { opacity: .45; } to { opacity: 1; } }
@keyframes p14fl { from { translate: 0 0; } to { translate: 0 -7px; } }
#p14.cur[data-s="0"] .mglow.on { animation: p14br 3.2s ease-in-out infinite alternate; }
#p14.cur[data-s="0"]:not(.live) .mob-f { animation: p14fl 2.6s ease-in-out infinite alternate; }

/* 琴键上的指尖、亮键、声波（S0 和 S3 循环）。亮键是黄色正片叠底，黑键还是黑的 */
#p14 .kfx { position: absolute; left: 0; top: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
#p14 .kfx .kl { fill: var(--yel); mix-blend-mode: multiply; opacity: 0; }
#p14 .kfx .kd { fill: rgba(244, 242, 236, .92); opacity: 0; }
#p14 .kfx .kr { fill: none; stroke: var(--yel); stroke-width: 3; opacity: 0; }
#p14 .kfx .ka { fill: none; stroke: var(--yel); stroke-width: 3.4; stroke-linecap: round; opacity: 0; }
#p14 .kfx circle { transform-box: fill-box; transform-origin: 50% 50%; }
#p14 .kfx .ka { transform-box: fill-box; transform-origin: 50% 100%; }
@keyframes p14kl { 0% { opacity: 0; } 3% { opacity: .9; } 22%, 100% { opacity: 0; } }
@keyframes p14kd { 0% { opacity: 0; scale: 1.5; } 3% { opacity: 1; scale: 1; } 9% { opacity: 1; scale: .78; } 16%, 100% { opacity: 0; scale: .78; } }
@keyframes p14kr { 0% { opacity: 0; scale: .6; } 4% { opacity: 1; scale: .7; } 20%, 100% { opacity: 0; scale: 2.3; } }
@keyframes p14ka { 0% { opacity: 0; translate: 0 8px; scale: .7; } 5% { opacity: 1; } 26%, 100% { opacity: 0; translate: 0 -30px; scale: 1.3; } }
#p14.cur[data-s="0"]:not(.live) .kfx .kl, #p14.cur[data-s="4"] .kfx .kl { animation: p14kl 4s linear calc(var(--k0, 0s) + var(--t)) infinite; }
#p14.cur[data-s="0"]:not(.live) .kfx .kd, #p14.cur[data-s="4"] .kfx .kd { animation: p14kd 4s linear calc(var(--k0, 0s) + var(--t)) infinite; }
#p14.cur[data-s="0"]:not(.live) .kfx .kr, #p14.cur[data-s="4"] .kfx .kr { animation: p14kr 4s linear calc(var(--k0, 0s) + var(--t)) infinite; }
#p14.cur[data-s="0"]:not(.live) .kfx .a1, #p14.cur[data-s="4"] .kfx .a1 { animation: p14ka 4s linear calc(var(--k0, 0s) + var(--t) + .08s) infinite; }
#p14.cur[data-s="0"]:not(.live) .kfx .a2, #p14.cur[data-s="4"] .kfx .a2 { animation: p14ka 4s linear calc(var(--k0, 0s) + var(--t) + .24s) infinite; }
/* 一步步往前翻进来时，等进场（S0）或等解除静音（S3）以后再开始弹 */
#p14.kdelay[data-s="0"] { --k0: 1.1s; }
#p14.kdelay[data-s="4"] { --k0: 2.3s; }
#p14.live .kfx { display: none; }

/* ---------- S0 手机下面：试一试 + 复制链接 ---------- */
#p14 .act { position: absolute; left: ${MP[0].x}px; top: 662px; display: flex; align-items: center; gap: 18px; }
#p14 .try { height: 60px; padding: 0 30px; border-radius: 14px; border: 2px solid var(--yel); background: var(--yel); color: var(--blk); font: 600 24px/1 var(--k-cjk); cursor: pointer; transition: translate 160ms var(--ez-out), box-shadow 160ms var(--ez-out), background-color 160ms, color 160ms; }
#p14 .try:hover { translate: 0 -2px; box-shadow: 0 8px 22px rgba(245, 196, 0, .3); }
#p14 .try:active { translate: 0 1px; box-shadow: none; }
#p14.live .try { background: transparent; color: var(--yel); }
#p14 .msg { position: absolute; left: 0; top: 72px; margin: 0; height: 28px; font-size: 20px; line-height: 28px; color: var(--yel); white-space: nowrap; opacity: 0; transition: opacity 200ms; }
#p14 .msg.show { opacity: 1; }

/* ---------- S1 对比表 ---------- */
#p14 .tb > * { position: absolute; left: ${TBX}px; width: ${TBW}px; }
#p14 .th, #p14 .tr { display: grid; grid-template-columns: 330px 470px 1fr; align-items: center; }
#p14 .th { top: 346px; height: 46px; box-sizing: border-box; border-bottom: 2.5px solid var(--fg); font-size: 22px; font-weight: 600; color: var(--fg-2); }
#p14 .th span, #p14 .tr > span { padding: 0 16px; white-space: nowrap; }
#p14 .tr { height: 92px; box-sizing: border-box; border-bottom: 1.5px solid var(--line-2); font-size: 28px; }
#p14[data-s="2"] .tr.on { transition-delay: calc(var(--r) * 650ms + 300ms); }
#p14 .tr > span { position: relative; transition: color 320ms var(--ez); }
#p14 .tr .c0 { display: flex; align-items: center; gap: 20px; color: var(--fg); }
#p14 .tr .c0 b { font-size: 30px; font-weight: 600; -webkit-text-stroke: .012em currentColor; }
#p14 .tr .c1 { color: var(--fg-2); }
#p14 .tr .c2 { color: var(--fg); font-weight: 500; }
/* 小图标：去掉白卡，只留一圈细框，图标纸白 */
#p14 .tile { position: relative; flex: none; width: 64px; height: 64px; box-sizing: border-box; border-radius: 14px; border: 1.5px solid var(--line-2); color: inherit; }
#p14 .tile svg { position: absolute; left: 10.5px; top: 10.5px; }
#p14 .tile .pk { fill: var(--blk); }
#p14 .tile .rip { position: absolute; left: 22px; top: 6px; width: 16px; height: 16px; border-radius: 50%; border: 2.5px solid var(--yel); opacity: 0; }
#p14 .g-rot .rot { transform-box: view-box; transform-origin: 24px 24px; rotate: 90deg; }
#p14 .g-mouse, #p14 .g-desk { opacity: 0; }
#p14 .g-cam { scale: .55; translate: -6px -6px; transform-origin: 0 0; }
#p14 .tile .g-mini { left: auto; top: auto; }
#p14 .tile .m1 { left: 33px; top: 5px; }
#p14 .tile .m2 { left: 5px; top: 33px; }
#p14 .tile .m3 { left: 33px; top: 33px; }
/* 每行出来时图标动一下（只在一步步往前翻进 S1 时演；不演的时候直接停在终点） */
@keyframes p14out { from { opacity: 1; scale: 1; } to { opacity: 0; scale: .6; } }
@keyframes p14in { from { opacity: 0; scale: .6; } to { opacity: 1; scale: 1; } }
@keyframes p14rip { 0% { opacity: 1; scale: .4; } 100% { opacity: 0; scale: 2.4; } }
@keyframes p14rot { from { rotate: 0deg; } to { rotate: 90deg; } }
@keyframes p14camS { from { scale: 1; translate: 0 0; } to { scale: .55; translate: -6px -6px; } }
@keyframes p14pop { 0% { opacity: 0; scale: 0; } 70% { opacity: 1; scale: 1.25; } 100% { opacity: 1; scale: 1; } }
#p14 .tile svg { transform-box: fill-box; transform-origin: center; }
#p14 .tile .g-cam { transform-origin: 0 0; }
${[0, 1, 2, 3].map((i) => `#p14.play1.cur[data-s="2"] .r${i + 1} { --t: ${RT(i) + 260}ms; }`).join('\n')}
#p14.play1.cur[data-s="2"] .g-mouse { animation: p14out 300ms var(--ez-out) var(--t) both; }
#p14.play1.cur[data-s="2"] .g-finger { animation: p14in 360ms var(--ez-out) calc(var(--t) + 140ms) both; }
#p14.play1.cur[data-s="2"] .rip { animation: p14rip 600ms var(--ez-out) calc(var(--t) + 420ms) both; }
#p14.play1.cur[data-s="2"] .g-rot .rot { animation: p14rot 560ms cubic-bezier(.5, -0.3, .3, 1.3) var(--t) both; }
#p14.play1.cur[data-s="2"] .g-desk { animation: p14out 300ms var(--ez-out) var(--t) both; }
#p14.play1.cur[data-s="2"] .g-pocket { animation: p14in 360ms var(--ez-out) calc(var(--t) + 140ms) both; }
#p14.play1.cur[data-s="2"] .g-cam { animation: p14camS 420ms var(--ez-out) var(--t) both; }
#p14.play1.cur[data-s="2"] .m1 { animation: p14pop 360ms var(--ez-out) calc(var(--t) + 300ms) both; }
#p14.play1.cur[data-s="2"] .m2 { animation: p14pop 360ms var(--ez-out) calc(var(--t) + 420ms) both; }
#p14.play1.cur[data-s="2"] .m3 { animation: p14pop 360ms var(--ez-out) calc(var(--t) + 540ms) both; }

/* ---------- S2 第四行垫上纸色主卡（卡里换回纸面的那套变量，字变墨黑），五个词逐个刷上黄色记号笔 ---------- */
#p14 .tr .bg { position: absolute; inset: -4px -12px; border-radius: 16px; background: var(--card); box-shadow: var(--card-shadow); opacity: 0; scale: .98; transition: opacity 300ms var(--ez-out), scale 420ms var(--ez-out); }
#p14[data-s="3"] .tr:not(.r4) { opacity: .28; }
#p14[data-s="3"] .r4 { --fg: #0B0B0D; --fg-2: #33363C; --line-2: #C9C8C1; scale: 1.02; border-bottom-color: transparent; }
#p14[data-s="3"] .r4 .bg { opacity: 1; scale: 1; }
#p14 .w { position: relative; z-index: 0; }
#p14 .w::before { content: ''; position: absolute; z-index: -1; left: -.08em; right: -.08em; top: .2em; bottom: .02em; background: var(--yel); transform-origin: 0 50%; scale: 0 1; transition: scale 380ms var(--ez-out); }
#p14.s3 .w::before { scale: 1 1; transition-delay: calc(var(--j) * 320ms + 420ms); }

/* ---------- S3 手机上的一个坑：静音键拨过去，喇叭出声，琴键冒声波 ---------- */
#p14 .scrim { position: absolute; inset: 0; background: rgba(11, 11, 13, .62); opacity: 0; pointer-events: none; }
/* 喇叭：屏幕正中上方（钢琴的深色顶盖那一带），深色圆、纸白喇叭；出声以后两道黄色声波一明一暗 */
#p14 .spk { position: absolute; left: ${SW / 2 - 52}px; top: 10px; width: 104px; height: 104px; z-index: 3; box-sizing: border-box; border-radius: 50%; background: rgba(11, 11, 13, .74); border: 2px solid rgba(244, 242, 236, .55); display: grid; place-items: center; color: var(--fg); }
#p14 .spk:not(.on) { translate: none; scale: .6; }
#p14 .spk { transition-timing-function: cubic-bezier(.3, 1.4, .5, 1); transition-duration: 420ms; }
#p14 .spk .sb { fill: var(--fg); }
#p14 .spk .sx { opacity: 0; }
#p14 .spk .sw { stroke: var(--yel); stroke-width: 3; }
#p14 .spk::after { content: ''; position: absolute; inset: -2px; border-radius: 50%; border: 3px solid var(--yel); opacity: 0; pointer-events: none; }
@keyframes p14wv { 0%, 100% { opacity: 1; } 50% { opacity: .3; } }
#p14.cur[data-s="4"] .spk .sw1 { animation: p14wv 1.3s ease-in-out calc(var(--k0, 0s) - .5s) infinite; }
#p14.cur[data-s="4"] .spk .sw2 { animation: p14wv 1.3s ease-in-out calc(var(--k0, 0s) - .3s) infinite; }
/* 放大镜：圆心正对静音键，一根细线连下去 */
#p14 .lens { position: absolute; left: ${LZ.cx - LZ.r}px; top: ${LZ.cy - LZ.r}px; overflow: visible; z-index: 3; }
#p14 .lens:not(.on) { translate: none; scale: .7; }
#p14 .lens { transform-origin: 50% 100%; transition-timing-function: cubic-bezier(.3, 1.4, .5, 1); transition-duration: 420ms; }
#p14 .lens.on { transition-delay: 520ms; }
#p14 .lz-bg { fill: var(--blk); }
#p14 .lz-body { fill: var(--panel); }
#p14 .lz-edge { fill: none; stroke: rgba(244, 242, 236, .42); stroke-width: 3; }
#p14 .lz-hs { fill: rgba(244, 242, 236, .14); stroke: rgba(244, 242, 236, .5); stroke-width: 2; }
#p14 .lz-st { fill: var(--yel); opacity: 0; }
#p14 .lz-kn { fill: #F4F2EC; translate: 42px 0; }
#p14 .lz-ar { fill: none; stroke: var(--yel); stroke-width: 3.5; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1 1; stroke-dashoffset: 0; }
#p14 .lz-ring { fill: none; stroke: rgba(244, 242, 236, .62); stroke-width: 2; }
#p14 .lz-cn { position: absolute; left: ${LZ.cx - 1}px; top: ${LZ.cy + LZ.r + 2}px; width: 2px; height: ${MP[3].y - 10 - (LZ.cy + LZ.r + 2) - 8}px; background: rgba(244, 242, 236, .55); transform-origin: 50% 0; }
#p14 .lz-cn::after { content: ''; position: absolute; left: 50%; bottom: -4px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: rgba(244, 242, 236, .8); }
#p14 .lz-cn:not(.on) { translate: none; scale: 1 0; }
#p14 .lz-cn.on { transition-delay: 420ms; }
/* 一步步往前翻进 S3 时演一遍：屏幕暗下来、喇叭静音 → 拨静音键（放大镜里和机身上一起拨）→ 静音条被盖住 → 喇叭出声、屏幕亮回来 */
@keyframes p14dim { 0% { opacity: 0; } 12%, 80% { opacity: 1; } 100% { opacity: 0; } }
@keyframes p14knL { from { translate: 0 0; } to { translate: 42px 0; } }
@keyframes p14knS { from { translate: 0 0; } to { translate: 19px 0; } }
@keyframes p14stOff { from { opacity: 1; } to { opacity: 0; } }
@keyframes p14draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes p14ring { 0% { opacity: 1; scale: 1; } 100% { opacity: 0; scale: 1.7; } }
@keyframes p14in1 { from { opacity: 0; } to { opacity: 1; } }
#p14.play3[data-s="4"] .scrim { animation: p14dim 2000ms linear both; }
#p14.play3[data-s="4"] .lz-kn { animation: p14knL 340ms cubic-bezier(.6, 0, .3, 1) 1250ms both; }
#p14.play3[data-s="4"] .sw-kn { animation: p14knS 340ms cubic-bezier(.6, 0, .3, 1) 1250ms both; }
#p14.play3[data-s="4"] .lz-st, #p14.play3[data-s="4"] .sw-st { animation: p14stOff 200ms linear 1420ms both; }
#p14.play3[data-s="4"] .lz-ar { animation: p14draw 320ms var(--ez-out) 1100ms both; }
#p14.play3[data-s="4"] .spk .sx { animation: p14stOff 200ms linear 1600ms both; }
#p14.play3[data-s="4"] .spk .sw1 { animation: p14in1 200ms linear 1650ms both, p14wv 1.3s ease-in-out 1800ms infinite; }
#p14.play3[data-s="4"] .spk .sw2 { animation: p14in1 200ms linear 1780ms both, p14wv 1.3s ease-in-out 2000ms infinite; }
#p14.play3[data-s="4"] .spk::after { animation: p14ring 700ms var(--ez-out) 1600ms both; }
/* 右边：标题 + 一句，「静音键」下面刷一道黄线（黑底上的记号笔，同 P05、P10），和拨键同时 */
#p14 .pit > * { position: absolute; left: 980px; margin: 0; white-space: nowrap; }
#p14 .hd { top: 520px; font-size: 48px; line-height: 60px; font-weight: 600; -webkit-text-stroke: .015em currentColor; }
#p14 .hd.on { transition-delay: 300ms; }
#p14 .l1 { top: 606px; font-size: 34px; line-height: 48px; font-weight: 500; }
#p14 .l1.on { transition-delay: 600ms; }
#p14 .l1 .hl { position: relative; z-index: 0; font-weight: 600; }
#p14 .l1 .hl::before { content: ''; position: absolute; z-index: -1; left: -.04em; right: -.04em; bottom: -.1em; height: .16em; border-radius: 2px; background: var(--yel); transform-origin: 0 50%; scale: 0 1; transition: scale 520ms var(--ez-out); }
#p14.s4 .l1 .hl::before { scale: 1 1; transition-delay: 1300ms; }
`;

  /* ---------- v16 S1 拆三层（用户：「我就想增加一个分层图，每个产品案例都是」）：stack.js 四块层，样子同 P12 S1。老内容包在 .o14 里，这一步淡掉 ----------
     层 1024×473（= 真机横屏截图 2532×1170 的比例）。按钮（Piano 掌上钢琴 3.0、喇叭、音域 C4 – C6、操作提示、延音，都是截图里有的）｜琴键（截图里截出来的那排键）
     ——括成前端层；交互层：轻点弹奏、按住延长、横滑连奏（截图底下那行提示原话）；数据层，小名字「音域」：C4 到 C6 每个键的音
     v18（用户：「数据层应该还是音色啥的，和试音盒1是一样的，交互层是操作方式，包括3.0」）：数据层小名字改「音色」，上面加和 1.0 一样的波形，
     下面还是音域 C4–C6 那排键；交互层加小名字「操作方式」 */
  const H14 = 473;
  const U14 = `<div class="u14"><span class="u14-t">Piano</span><span class="u14-s">掌上钢琴 3.0</span>
<span class="u14-v"><svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.8h4.4L13.8 5v16l-6.4-4.8H3z"/><path d="M17.2 8.9a5.8 5.8 0 010 8.2M20.7 5.5a10.1 10.1 0 010 15"/></svg></span>
<span class="u14-r">音域 <b>C4 – C6</b></span><span class="u14-h">轻点弹奏 · 按住延长 · 横滑连奏</span><span class="u14-p"><i></i>延音</span></div>`;
  const IX14 = `<svg class="stk-g" viewBox="0 0 1024 ${H14}" width="1024" height="${H14}" aria-hidden="true">
<rect class="sk-ln2 sk-fill" x="150" y="150" width="100" height="150" rx="14"/>${STK.tap(200, 236)}<text x="200" y="430">轻点弹奏</text>
<rect class="sk-ln2 sk-fill" x="462" y="150" width="100" height="150" rx="14"/>${STK.hold(512, 236)}<text x="512" y="430">按住延长</text>
${[0, 1, 2].map((i) => `<rect class="sk-ln2 sk-fill" x="${700 + i * 92}" y="150" width="84" height="150" rx="14" opacity=".75"/>`).join('')}<path class="sk-arc" d="M690 236H930"/><path class="sk-y" d="M914 218l20 18-20 18"/>${STK.hand(744, 220, 112)}<text x="824" y="430">横滑连奏</text>
</svg>`;
  const NOTES = ['C4', 'D', 'E', 'F', 'G', 'A', 'B', 'C5', 'D', 'E', 'F', 'G', 'A', 'B', 'C6'];
  const DA14 = `<svg class="stk-g" viewBox="0 0 1024 ${H14}" width="1024" height="${H14}" aria-hidden="true">
<path class="sk-ln2" d="M60 112H964" opacity=".35"/><path class="sk-y" d="${STK.wave(60, 964, 112, 62)}" style="stroke-width:6"/>
${NOTES.map((t, i) => { const hot = t.length > 1; return `<rect class="sk-ln2 ${hot ? 'sk-yf' : 'sk-fill'}" x="${40 + i * 64}" y="206" width="56" height="150" rx="10"/><text class="sk-k" x="${68 + i * 64}" y="${hot ? 330 : 332}" style="font-size:${hot ? 30 : 34}px${hot ? ';fill:var(--blk)' : ''}">${t}</text>`; }).join('')}
<text x="512" y="436">音域 C4 – C6</text>
</svg>`;
  const H14_STK = window.STK ? STK.html({
    at: 1, W: 1024, H: H14, s: .5, cx: 560, cy: [292, 407, 522, 637],
    planes: [
      { sub: '按钮', html: U14 },
      { sub: '琴键', html: `<div class="k14"></div>` },
      { sub: '操作方式', cls: 'sk-dots', html: IX14 },
      { sub: '音色', cls: 'sk-solid', html: DA14 },
    ],
    fe: [0, 1], ix: 2, da: 3, first: '先做', then: '再做',
  }) : '';
  const CSS14 = `
/* v16 S1 拆三层：老内容在 .o14 里，这一步淡掉；层里的东西（层内坐标 1024×473） */
#p14 .o14 { position: absolute; inset: 0; transition: opacity 360ms var(--ez); }
#p14[data-s="1"] .o14 { opacity: 0; pointer-events: none; }
#p14 .u14 { position: absolute; inset: 0; color: #f2dfbe; }
#p14 .u14-t { position: absolute; left: 28px; top: 16px; font: italic 400 64px/1 Baskerville, 'Times New Roman', serif; }
#p14 .u14-s { position: absolute; left: 66px; top: 84px; font-size: 22px; letter-spacing: .1em; }
#p14 .u14-v { position: absolute; right: 26px; top: 16px; width: 64px; height: 64px; box-sizing: border-box; padding: 14px; border-radius: 50%; border: 2px solid rgba(242, 223, 190, .4); }
#p14 .u14-v svg { width: 100%; height: 100%; }
#p14 .u14-r { position: absolute; left: 26px; bottom: 18px; font-size: 22px; }
#p14 .u14-r b { margin-left: 12px; font: 400 34px/1 Baskerville, 'Times New Roman', serif; }
#p14 .u14-h { position: absolute; left: 50%; bottom: 20px; translate: -50% 0; font-size: 22px; white-space: nowrap; }
#p14 .u14-p { position: absolute; right: 22px; bottom: 12px; height: 56px; display: inline-flex; align-items: center; gap: 12px; padding: 0 24px; border-radius: 28px; border: 2px solid rgba(242, 223, 190, .5); font-size: 26px; }
#p14 .u14-p i { width: 10px; height: 10px; border-radius: 50%; background: #f2dfbe; }
#p14 .k14 { position: absolute; left: 0; top: 147px; width: 1024px; height: 238px; background: url('assets/v11/img/shots/piano_mobile_land.png') 0 -147px / 1024px auto no-repeat; border-radius: 4px; }
`;

  Deck.page({
    id: 'p14', mod: 2, short: '手机钢琴', title: '手机钢琴', states: 5, lift: [-55, -55, -25, -25, -25], theme: 'ink',
    steps: ['一起弹', '拆三层', '对比', '硬件', '一个坑'],
    html: '<div class="o14">' + html + '</div>' + H14_STK, css: css + CSS14,
    mount(root, api) {
      const $ = (s) => root.querySelector(s);
      const scr = $('.mob-s'), btn = $('.try'), msg = $('.msg');
      api.qr($('.cp'), MOB, 0, '手机钢琴');

      /* 试一试：联网时把 /mobile/ 装进手机样机；再点一次或离开 S0 就拆掉 */
      let frame = null;
      const close = () => { if (frame) { frame.remove(); frame = null; } root.classList.remove('live'); msg.classList.remove('show'); };
      btn.addEventListener('click', () => {
        if (frame) { close(); return; }
        if (!navigator.onLine) { msg.classList.add('show'); return; }
        msg.classList.remove('show');
        frame = document.createElement('iframe');
        frame.setAttribute('allow', 'autoplay; fullscreen');
        frame.title = '手机钢琴';
        frame.src = MOB;
        scr.appendChild(frame);
        root.classList.add('live');
      });

      // 倒回来时，一次性的动画直接摆到终点（循环的不管）
      const settle = () => {
        for (const a of root.getAnimations({ subtree: true })) {
          if (!(window.CSSAnimation && a instanceof CSSAnimation)) continue;
          const t = a.effect && a.effect.getComputedTiming && a.effect.getComputedTiming();
          if (t && t.iterations !== Infinity) { try { a.finish(); } catch (e) { /* */ } }
        }
      };
      return {
        on(s, o) {
          if (s !== 0) close();
          // 只有一步步往前翻时才演一次性的进场 / 解除静音；往回翻、直接跳过来都直接是终点的样子
          const fwd = !o.instant && o.dir > 0 && !api.reduced;
          root.classList.toggle('in0', s === 0 && fwd);
          root.classList.toggle('play1', s === 2 && fwd);
          root.classList.toggle('play3', s === 4 && fwd);
          root.classList.toggle('kdelay', fwd);
          if (!fwd) settle();
        },
        leave() { close(); },
      };
    },
  });
})();
