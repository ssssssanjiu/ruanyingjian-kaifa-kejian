/* P24 案例二：手机、机器人、电脑串起来（黑底 ink，v19，4 个状态）。
   v19（用户 2026-12-05）：原 P23「案例一：用 Moji 控制电脑」改成案例二，「能做什么」那一屏删掉；原 P24「换形象」整页删掉，这一页沿用 p24 这个 id。
   方案照老师发的学生包「喵伴接豆包」：手机微信小程序「赛博灵宠」拿配对钥匙 → 电脑上用 AI 编程助手打开文件夹、说「带我接通豆包」→ 对机器人说「问豆包，……」，
   问题发到 Mac 上的豆包桌面版，回答由机器人念出来。钥匙等于密码，只贴进自己电脑上的连接网页。
   不用白卡：节点是深色面板（1px 细框、很轻的内发光），图画成纸白 / 黄色线描；截图位是深色窗口（截图没给，不画假界面）。
   S0 怎么串：三个节点一排（手机小程序 → 机器人实拍圆图 → Mac 线描）。上面一道黄色虚线弧从手机连到 Mac，弧顶「配对钥匙」；
      机器人和 Mac 之间光点来回跑：问题过去，Mac 屏幕亮黄（豆包在答），回答回来，机器人外圈荡开一圈（念出来）。
      最后一句：黄章「一把配对钥匙」+「把手机、机器人、电脑串起来」（下面刷黄线）。
   S1 拿钥匙 / S2 接通 / S3 问豆包：左边三步清单，讲到哪步哪步打开（编号块亮成纸白底墨黑字），别的收成一行；
      右边深色窗口是截图位（待给），中间的黄色小图标会动：S1 钥匙晃一下、S2 链子扣上、S3 声波在跳。点左边哪一步就跳到哪一步。 */
(() => {
  const MOJI = 'assets/cases/moji/front.jpg';
  const SV = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
  const PAPER = '#F4F2EC', INK = '#0B0B0D';
  const NY = 420;                                   // 三个节点的中线
  const NX = [300, 800, 1300];                      // 手机 / 机器人 / Mac 的中心 x
  const WIRE = `M${NX[1] + 95} ${NY}H${NX[2] - 95}`; // 机器人 ↔ Mac
  const ARC = `M${NX[0]} ${NY - 112}C${NX[0] + 120} 214 ${NX[2] - 120} 214 ${NX[2]} ${NY - 100}`;   // 手机 → Mac：钥匙

  const ICO = {
    key: '<g class="p24-ky"><circle cx="16" cy="24" r="8"/><circle cx="16" cy="24" r="2.5"/><path d="M24 24h18M36 24v6M41 24v5"/></g>',
    link: '<path class="p24-la" d="M20 28a7 7 0 0 0 10 0l7-7a7 7 0 0 0-10-10l-2 2"/><path class="p24-lb" d="M28 20a7 7 0 0 0-10 0l-7 7a7 7 0 0 0 10 10l2-2"/>',
    talk: '<path d="M10 12h28a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H22l-8 6v-6h-4a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z"/><path class="p24-tv" d="M16 23v2M21 20v8M26 18v12M31 21v6"/>',
  };
  const ic = (k, s) => `<svg viewBox="0 0 48 48" width="${s}" height="${s}" ${SV} stroke-width="2.6" aria-hidden="true">${ICO[k]}</svg>`;

  // 手机线描：纸白外框，屏幕里一个小程序窗（黄色小钥匙）
  const PHONE = `<svg viewBox="0 0 96 150" width="96" height="150" aria-hidden="true">
    <rect x="4" y="4" width="88" height="142" rx="16" fill="none" stroke="${PAPER}" stroke-width="3.4"/>
    <path d="M38 15h20" stroke="${PAPER}" stroke-width="3" stroke-linecap="round"/>
    <rect x="16" y="32" width="64" height="40" rx="7" fill="none" stroke="rgba(244, 242, 236, .45)" stroke-width="2.4"/>
    <g class="p24-pk" fill="none" stroke="#F5C400" stroke-width="3" stroke-linecap="round"><circle cx="38" cy="52" r="7"/><path d="M45 52h16M56 52v5"/></g>
    <rect x="16" y="84" width="64" height="9" rx="4.5" fill="rgba(244, 242, 236, .3)"/><rect x="16" y="102" width="44" height="9" rx="4.5" fill="rgba(244, 242, 236, .3)"/>
  </svg>`;
  // Mac 线描：屏幕亮黄时里面是一段回答（两三行墨黑短线）
  const MAC = `<svg viewBox="0 0 120 96" width="132" height="106" aria-hidden="true">
    <rect class="p24-lfill" x="21" y="15" width="78" height="50" rx="3"/>
    <rect x="18" y="12" width="84" height="56" rx="6" fill="none" stroke="${PAPER}" stroke-width="3.4"/>
    <path d="M6 80h108l-8 8H14z" fill="none" stroke="${PAPER}" stroke-width="3" stroke-linejoin="round"/>
    <path class="p24-txt" d="M34 32h52M34 42h40M34 52h46" fill="none" stroke="${INK}" stroke-width="4.4" stroke-linecap="round"/>
  </svg>`;

  // 三步清单：[标题, 几行说明]；第 2 步下面带学生包的复制链接
  const STEPS = [
    ['在手机上拿配对钥匙', ['打开微信小程序「赛博灵宠」，点底部「角色」', '点机器人在用的角色，滑到「MCP 服务配置」', '复制 wss:// 开头的那一长串'], '钥匙等于密码：不截图、不发群，也不发给 AI 助手'],
    ['在电脑上接通豆包', ['用 AI 编程助手打开老师给的文件夹', '对它说「带我接通豆包」', '它会一步一步带你做，每次只做一件事'], null, true],
    ['对机器人说话', ['按电源键重启机器人，轻点圆屏叫醒', '对它说「问豆包，一年有几个季节？」', '它把豆包的回答念出来'], null],
  ];
  // 每步展开后的高度：页眉 56 + 14 + 每行 45 + 提醒一行 45 + 复制链接 18 + 52
  const OPEN_H = STEPS.map(([, l, warn, cp]) => 56 + 14 + l.length * 45 + (warn ? 45 : 0) + (cp ? 70 : 0));
  const TOP0 = 266, GAP = 26;
  const topOf = (i, a) => { let y = TOP0; for (let j = 0; j < i; j++) y += (j === a ? OPEN_H[j] : 56) + GAP; return y; };
  let stCss = '';
  for (let s = 1; s <= 3; s++) STEPS.forEach((_, i) => { stCss += `#p24[data-s="${s}"] .p24-st${i + 1}{top:${topOf(i, s - 1)}px}\n`; });

  const html = `
<svg class="p24-ov" viewBox="0 0 1600 900" width="1600" height="900" aria-hidden="true">
  <path class="p24-arc draw" pathLength="1" data-in="0" data-out="1" style="--i:6" d="${ARC}"/>
  <path class="p24-wire draw" pathLength="1" data-in="0" data-out="1" style="--i:4" d="${WIRE}"/>
  <g class="p24-ends" data-in="0" data-out="1" style="--i:4"><circle cx="${NX[1] + 95}" cy="${NY}" r="5"/><circle cx="${NX[2] - 95}" cy="${NY}" r="5"/></g>
  <circle class="p24-run p24-rgo" cx="${NX[1] + 95}" cy="${NY}" r="9"/>
  <circle class="p24-run p24-rbk" cx="${NX[2] - 95}" cy="${NY}" r="9"/>
</svg>
<p class="p24-key" data-in="0" data-out="1" style="--i:8">${ic('key', 30)}<span>配对钥匙</span></p>
<p class="p24-via" data-in="0" data-out="1" style="--i:5">经云端</p>
<p class="p24-cred" data-in="0" data-out="1"><a href="https://oshwhub.com/movecall/moji2" target="_blank" rel="noopener">图：movecall「Moji 2」开源项目 · CC BY-SA 4.0</a></p>

<!-- ========== S0 怎么串 ========== -->
<div class="p24-nd p24-n1" data-in="0" data-out="1" style="--i:0">${PHONE}</div>
<div class="p24-n2" data-in="0" data-out="1" style="--i:2"><i class="p24-rg"></i><div class="p24-n2c"><img src="${MOJI}" alt="" draggable="false"></div></div>
<div class="p24-nd p24-n3" data-in="0" data-out="1" style="--i:4">${MAC}</div>
<div class="p24-nl p24-nl1" data-in="0" data-out="1" style="--i:1"><b>手机小程序</b><span>选角色、拿钥匙</span></div>
<div class="p24-nl p24-nl2" data-in="0" data-out="1" style="--i:3"><b>机器人</b><span>听你说、念回答</span></div>
<div class="p24-nl p24-nl3" data-in="0" data-out="1" style="--i:5"><b>Mac 上的豆包</b><span>连接程序替你提问</span></div>
<p class="p24-ans" data-in="0" data-out="1"><b>一把配对钥匙</b><span>把<span class="p24-mk">手机、机器人、电脑</span>串起来</span></p>

<!-- ========== S1 拿钥匙 / S2 接通 / S3 问豆包 ========== -->
${STEPS.map(([t, lines, warn, cp], i) => `<div class="p24-st p24-st${i + 1}" data-in="1" style="--i:${i}" data-ix>
  <div class="p24-sh"><i class="p24-n">0${i + 1}</i><b class="p24-stt">${t}</b></div>
  <div class="p24-sd">${lines.map((l) => `<p>${l}</p>`).join('')}${warn ? `<p class="p24-warn">${warn}</p>` : ''}${cp ? '<div class="p24-cp"></div>' : ''}</div>
</div>`).join('\n')}
<div class="p24-win" data-in="1" style="--i:2">
  <div class="p24-wb"><i></i><i></i><i></i><span></span></div>
  <div class="p24-wp p24-wp1"><i class="p24-wi">${ic('key', 64)}</i><span class="todo">待给：小程序截图（钥匙打码）</span></div>
  <div class="p24-wp p24-wp2"><i class="p24-wi">${ic('link', 64)}</i><span class="todo">待给：连接网页截图</span></div>
  <div class="p24-wp p24-wp3"><i class="p24-wi">${ic('talk', 64)}</i><span class="todo">待给：真机演示</span></div>
</div>`;

  const css = `
#p24 .p24-cred { position: absolute; right: 72px; top: 818px; margin: 0; font-size: 20px; line-height: 28px; color: var(--mute); transition-duration: 300ms; }
#p24 .p24-cred a { color: inherit; text-decoration: none; border-bottom: 1.5px solid var(--line-2); }
#p24 .p24-cred a:hover { color: var(--fg); border-color: var(--fg-2); }
#p24 .p24-cred:not(.on) { translate: 0 0 !important; }
#p24 .p24-ov { position: absolute; left: 0; top: 0; overflow: visible; pointer-events: none; }
#p24 .p24-wire { fill: none; stroke: var(--fg); stroke-width: 3; stroke-linecap: round; }
#p24 .p24-arc { fill: none; stroke: var(--yel); stroke-width: 2.5; stroke-linecap: round; }
#p24 .p24-arc.on { stroke-dasharray: 10 10; stroke-dashoffset: 0; transition: stroke-dashoffset 0s; }
#p24.cur[data-s="0"] .p24-arc.on { animation: p24flow 1.2s linear 1.6s infinite; }
@keyframes p24flow { to { stroke-dashoffset: -20; } }
#p24 .p24-ends { fill: var(--fg); }
#p24 .p24-run { fill: var(--yel); opacity: 0; filter: drop-shadow(0 0 7px rgba(245, 196, 0, .9)); }
/* 黑底上的记号笔：字下面一道黄色粗下划线，从左往右刷出来 */
#p24 .p24-mk { position: relative; }
#p24 .p24-mk::after { content: ''; position: absolute; left: -.04em; right: -.04em; bottom: -.14em; height: .16em; border-radius: 2px; background: var(--yel); transform-origin: 0 50%; scale: 0 1; transition: scale 520ms var(--ez-out); }
#p24 .on .p24-mk::after { scale: 1 1; transition-delay: 2000ms; }

/* ---------- S0 怎么串 ---------- */
#p24 .p24-key { position: absolute; left: 800px; top: 214px; margin: 0; translate: -50% -50%; display: flex; align-items: center; gap: 10px; height: 52px; box-sizing: border-box; padding: 0 20px 0 14px; border-radius: 26px; background: var(--blk); border: 1.5px solid var(--yel); color: var(--yel); font-size: 26px; font-weight: 600; white-space: nowrap; }
#p24 .p24-key:not(.on) { translate: -50% calc(-50% + 18px); }
#p24 .p24-key span { color: var(--fg); }
#p24 .p24-key svg { overflow: visible; }
#p24 .p24-key svg .p24-ky { transform-box: fill-box; transform-origin: 30% 50%; }
#p24.cur[data-s="0"] .p24-key svg .p24-ky { animation: p24ky 3s ease-in-out 2s infinite; }
@keyframes p24ky { 0%, 70%, 100% { rotate: 0deg; } 78% { rotate: -14deg; } 86% { rotate: 8deg; } }
#p24 .p24-via { position: absolute; left: 1050px; top: ${NY - 48}px; margin: 0; translate: -50% 0; font-size: 22px; line-height: 30px; color: var(--fg-2); white-space: nowrap; }
#p24 .p24-via:not(.on) { translate: -50% 12px; }
#p24 .p24-nd { position: absolute; top: ${NY - 95}px; width: 190px; height: 190px; box-sizing: border-box; border-radius: 26px; background: var(--panel); border: 1px solid var(--line-2); box-shadow: inset 0 1px 0 rgba(244, 242, 236, .06), inset 0 0 40px rgba(244, 242, 236, .035); display: grid; place-items: center; }
#p24 .p24-nd svg { display: block; overflow: visible; }
#p24 .p24-n1 { left: ${NX[0] - 95}px; }
#p24 .p24-n3 { left: ${NX[2] - 95}px; }
#p24 .p24-n2 { position: absolute; left: ${NX[1] - 95}px; top: ${NY - 95}px; width: 190px; height: 190px; }
#p24 .p24-n2c { position: absolute; inset: 0; box-sizing: border-box; border-radius: 50%; background: var(--panel); border: 2px solid var(--fg); overflow: hidden; }
#p24 .p24-n2c img { position: absolute; left: -40px; top: -32px; width: 256px; height: 256px; display: block; }
#p24 .p24-rg { position: absolute; inset: -2px; border-radius: 50%; border: 3px solid var(--yel); opacity: 0; }
#p24 .p24-lfill { fill: var(--yel); opacity: 0; }
#p24 .p24-txt { opacity: 0; }
#p24 .p24-nl { position: absolute; top: ${NY + 122}px; translate: -50% 0; display: flex; flex-direction: column; align-items: center; gap: 4px; white-space: nowrap; }
#p24 .p24-nl:not(.on) { translate: -50% 24px; }
#p24 .p24-nl.off { translate: -50% -16px; }
#p24 .p24-nl b { font-size: 32px; line-height: 44px; font-weight: 600; -webkit-text-stroke: .012em currentColor; }
#p24 .p24-nl span { font-size: 26px; line-height: 36px; color: var(--fg-2); }
#p24 .p24-nl1 { left: ${NX[0]}px; } #p24 .p24-nl2 { left: ${NX[1]}px; } #p24 .p24-nl3 { left: ${NX[2]}px; }
#p24 p.p24-ans { position: absolute; left: 0; right: 0; top: 712px; margin: 0; display: flex; justify-content: center; align-items: center; gap: 30px; font-size: 44px; line-height: 60px; font-weight: 600; -webkit-text-stroke: .015em currentColor; white-space: nowrap; }
/* 黄章：黄底墨黑字，外面一圈黄色细线当章框，转 -3° */
#p24 p.p24-ans b { padding: 0 18px 2px; border-radius: 9px; background: var(--yel); color: var(--blk); font-weight: 600; outline: 2px solid var(--yel); outline-offset: 5px; rotate: -3deg; }
#p24 p.p24-ans.on { transition-delay: 1500ms; }
/* 光点：6 秒一轮。机器人外圈亮（你说了话）→ 光点跑到 Mac → Mac 屏幕亮黄、出几行回答 → 光点跑回机器人 → 外圈荡开（念出来） */
#p24.cur[data-s="0"] .p24-rg { animation: p24rg 6s linear 1.4s infinite; }
#p24.cur[data-s="0"] .p24-rgo { animation: p24go 6s linear 1.4s infinite; }
#p24.cur[data-s="0"] .p24-rbk { animation: p24bk 6s linear 1.4s infinite; }
#p24.cur[data-s="0"] .p24-lfill { animation: p24lf 6s linear 1.4s infinite; }
#p24.cur[data-s="0"] .p24-txt { animation: p24lf 6s linear 1.4s infinite; }
@keyframes p24rg { 0% { opacity: .95; scale: 1; } 10% { opacity: 0; scale: 1.3; } 74% { opacity: 0; scale: 1; } 76% { opacity: .95; scale: 1; } 88% { opacity: 0; scale: 1.36; } 100% { opacity: 0; scale: 1.36; } }
@keyframes p24go { 0%, 4% { opacity: 0; translate: 0 0; } 6% { opacity: 1; translate: 0 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); } 28% { opacity: 1; translate: 310px 0; } 30%, 100% { opacity: 0; translate: 310px 0; } }
@keyframes p24lf { 0%, 29% { opacity: 0; } 33%, 92% { opacity: 1; } 97%, 100% { opacity: 0; } }
@keyframes p24bk { 0%, 50% { opacity: 0; translate: 0 0; } 52% { opacity: 1; translate: 0 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); } 74% { opacity: 1; translate: -310px 0; } 76%, 100% { opacity: 0; translate: -310px 0; } }
#p24 .p24-pk { transform-box: fill-box; transform-origin: 30% 50%; }
#p24.cur[data-s="0"] .p24-pk { animation: p24ky 3s ease-in-out 2s infinite; }

/* ---------- S1–S3 三步：讲到哪步哪步打开 ---------- */
#p24 .p24-st { position: absolute; left: 96px; top: ${TOP0}px; width: 720px; cursor: pointer; transition-property: opacity, translate, top; transition-duration: 520ms; transition-timing-function: var(--ez-out); }
#p24 .p24-st:not(.on) { translate: -40px 0; }
${stCss}#p24 .p24-sh { display: flex; align-items: center; gap: 20px; height: 56px; }
/* 编号块：平时细框黑底纸白字（调暗）；讲到的那步亮成纸白底墨黑字 */
#p24 .p24-n { flex: none; width: 56px; height: 56px; box-sizing: border-box; display: grid; place-items: center; border-radius: 12px; background: var(--blk); border: 1.5px solid var(--line-2); font: 600 22px/1 var(--k-mono); font-style: normal; color: var(--fg); opacity: .45; transition: opacity 300ms, background-color 300ms, border-color 300ms, color 300ms; }
#p24 .p24-stt { font-size: 32px; line-height: 44px; font-weight: 600; -webkit-text-stroke: .012em currentColor; white-space: nowrap; opacity: .42; transition: opacity 300ms; }
#p24 .p24-sd { margin: 14px 0 0 76px; opacity: 0; pointer-events: none; transition: opacity 280ms var(--ez-out); }
#p24 .p24-sd p { margin: 0; font-size: 28px; line-height: 45px; color: var(--fg-2); white-space: nowrap; }
#p24 .p24-sd p.p24-warn { color: var(--yel); }
#p24 .p24-cp { margin-top: 18px; }
${[1, 2, 3].map((s) => `#p24[data-s="${s}"] .p24-st${s} .p24-n { opacity: 1; background: var(--fg); border-color: var(--fg); color: var(--blk); }
#p24[data-s="${s}"] .p24-st${s} .p24-stt { opacity: 1; }
#p24[data-s="${s}"] .p24-st${s} .p24-sd { opacity: 1; pointer-events: auto; transition-delay: 220ms; }
#p24:not(.back):not(.instant)[data-s="${s}"] .p24-st${s} .p24-n { animation: p24pop 460ms cubic-bezier(.3,1.4,.5,1) 180ms; }`).join('\n')}
@keyframes p24pop { 45% { scale: 1.2; rotate: -6deg; } }
#p24 .p24-st:hover .p24-stt { opacity: 1; }
/* 截图位：深色窗口（截图没给，不画假界面），中间一个黄色线描小图标 */
#p24 .p24-win { position: absolute; left: 872px; top: 266px; width: 632px; height: 440px; box-sizing: border-box; border-radius: 18px; background: var(--panel); border: 1px solid var(--line-2); box-shadow: inset 0 1px 0 rgba(244, 242, 236, .06); overflow: hidden; transition-duration: 600ms; transition-timing-function: var(--ez-out); }
#p24 .p24-win:not(.on) { translate: 70px 0; rotate: 4deg; }
#p24 .p24-wb { height: 46px; display: flex; align-items: center; gap: 9px; padding: 0 16px; border-bottom: 1px solid var(--line-2); background: var(--panel-2); }
#p24 .p24-wb i { width: 12px; height: 12px; box-sizing: border-box; border-radius: 50%; border: 1.5px solid var(--line-2); }
#p24 .p24-wb i:first-child { background: var(--yel); border-color: var(--yel); }
#p24 .p24-wb span { flex: 1; height: 22px; margin-left: 12px; border-radius: 11px; background: var(--blk); border: 1px solid var(--line); }
#p24 .p24-wp { position: absolute; left: 0; right: 0; top: 46px; bottom: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; background: repeating-linear-gradient(135deg, transparent 0 14px, rgba(244, 242, 236, .028) 14px 28px); opacity: 0; transition: opacity 300ms var(--ez-out); }
#p24 .p24-wi { display: flex; font-style: normal; color: var(--yel); }
#p24 .p24-wi svg { overflow: visible; }
#p24 .p24-wp .todo { margin: 0; }
#p24[data-s="1"] .p24-wp1, #p24[data-s="2"] .p24-wp2, #p24[data-s="3"] .p24-wp3 { opacity: 1; }
/* S1 钥匙晃；S2 链子扣上、松开；S3 声波跳 */
#p24 .p24-wi .p24-ky, #p24 .p24-la, #p24 .p24-lb, #p24 .p24-tv { transform-box: fill-box; transform-origin: 50% 50%; }
#p24.cur[data-s="1"] .p24-wp1 .p24-ky { transform-origin: 30% 50%; animation: p24ky 2.4s ease-in-out 900ms infinite; }
#p24.cur[data-s="2"] .p24-la { animation: p24la 2.8s cubic-bezier(.5, 0, .3, 1) 900ms infinite; }
#p24.cur[data-s="2"] .p24-lb { animation: p24lb 2.8s cubic-bezier(.5, 0, .3, 1) 900ms infinite; }
@keyframes p24la { 0%, 100% { translate: 0 0; } 35%, 60% { translate: 5px -5px; } }
@keyframes p24lb { 0%, 100% { translate: 0 0; } 35%, 60% { translate: -5px 5px; } }
#p24.cur[data-s="3"] .p24-tv { animation: p24tv 620ms ease-in-out 700ms infinite alternate; }
@keyframes p24tv { from { scale: 1 .4; } to { scale: 1 1; } }
`;

  Deck.page({
    id: 'p24', mod: 3, short: '接豆包', title: '案例二：手机、机器人、电脑串起来', states: 4, theme: 'ink',
    steps: ['怎么串', '拿钥匙', '接通', '问豆包'],
    html, css,
    mount(root, api) {
      // 点左边哪一步，就跳到哪一步
      root.querySelectorAll('.p24-st').forEach((el, k) => el.addEventListener('click', () => { if (api.state() >= 1 && api.state() !== k + 1) api.set(k + 1); }));
      api.qr(root.querySelector('.p24-cp'), '', 0, '学生包');   // 学生包的下载地址待给：先显示「链接待给」
    },
  });
})();
