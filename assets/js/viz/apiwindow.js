/* apiwindow：第 15 页「API 怎么接入」（1408×450，vizOnly，vizSteps=3）。一张会动的示意图，不是表格。
   左边是你的网页：浏览器窗口「桌面键盘试音盒2.0」，里面「种子音 → AI 生成旋律」那一步 + 一排琴键；右边是别人家的楼，墙上开了一个外卖窗口（条纹雨棚 + 招牌「别人家的功能」）；中间一条连线。
   v=1 请求包沿线跑到窗口，窗口亮起来，「旋律」沿线跑回来、琴键弹三下；之后留一个很慢的往返循环。
   v=2 请求包上挂一张会员卡（sk-••••••），窗口那边核对一下、打个 ✓。
   v=3 中间出现三个画红 ✕ 的地方（代码 / 群 / 截图）；网页里出现「老师发 → 自己填」的输入框，把钥匙打进去 ✓；地址栏变成搜索「sk-」，得到 0 / 0。
   下方三栏按步出现 rows 的原话，亮过的变次要色。点「AI 生成旋律」按钮可以再跑一遍；悬停连线 / 窗口有一点高亮。
   文字全部来自 page.rows / page.cols（「种子音」取自上一页 effect 的第一段），instant 直接到终态。 */
(function () {
  'use strict';
  const NAME = 'apiwindow', W = 1408, H = 450, E = 'cubic-bezier(.16,1,.3,1)';
  const GOLD = '#f5c400', GOLD2 = '#ffd84a', DIM = 'rgba(245,196,0,.16)', FG = '#f3efe6', FG2 = '#bdb7aa', MUTE = '#7d786e', LINE = '#2a2722', LINE2 = '#3a362f', PANEL = '#15130f', PANEL2 = '#1d1a15', INK = '#0d0c0a', OK = '#7cd992', BAD = '#ff6a3d';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const FALLBACK = { cols: ['', '说人话', '在桌面键盘试音盒2.0 里'], rows: [['API 是什么', '别人家的功能开了个窗口给你用，像外卖窗口', '「AI 生成旋律」那一步'], ['钥匙是什么', '用那个窗口的会员卡', '接服务时它要的那串字'], ['钥匙放哪', '不进代码、不进群、不进截图', '老师发，自己填，网页里搜不到']] };
  const CSS = `
.vz-apiwindow{font-family:var(--k-cjk);color:${FG};user-select:none}
.vz-apiwindow .aw-stage{position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform-origin:0 0}
.vz-apiwindow .aw-svg{position:absolute;left:0;top:0;width:${W}px;height:${H}px;overflow:visible}
.vz-apiwindow text{font-family:var(--k-cjk);fill:${FG}}
.vz-apiwindow .lat{font-family:var(--k-latin)}
.vz-apiwindow .t{transition:opacity .5s ${E},transform .5s ${E},fill .5s,stroke .5s,filter .5s}
.vz-apiwindow.inst *{transition:none}
/* 左：你的网页 */
.vz-apiwindow .aw-frame{fill:${PANEL};stroke:${LINE2};stroke-width:2}
.vz-apiwindow .aw-tbar{stroke:${LINE};stroke-width:1.5}
.vz-apiwindow .aw-dot{fill:${LINE2}}
.vz-apiwindow .aw-title{font-size:20px;fill:${FG2}}
.vz-apiwindow .aw-url{fill:${INK};stroke:${LINE};stroke-width:1.5}
.vz-apiwindow .aw-fake{fill:${LINE2}}
.vz-apiwindow .aw-find{opacity:0}
.vz-apiwindow .aw-urlg.find .aw-fake{opacity:0}
.vz-apiwindow .aw-urlg.find .aw-find{opacity:1}
.vz-apiwindow .aw-find .mg{fill:none;stroke:${FG2};stroke-width:2.2;stroke-linecap:round}
.vz-apiwindow .aw-find .q{font-size:20px;fill:${FG};letter-spacing:.03em}
.vz-apiwindow .aw-find .n{font-size:20px;font-weight:700;fill:${BAD};opacity:0;transform:scale(.6);transform-box:fill-box;transform-origin:center}
.vz-apiwindow .aw-urlg.zero .aw-find .n{opacity:1;transform:none}
.vz-apiwindow .aw-chip{fill:${INK};stroke:${LINE2};stroke-width:2}
.vz-apiwindow .aw-chip-t{font-size:22px;fill:${FG2}}
.vz-apiwindow .aw-arr{fill:none;stroke:${LINE2};stroke-width:2}
.vz-apiwindow .aw-arrh{fill:${LINE2}}
.vz-apiwindow .aw-btng{cursor:pointer}
.vz-apiwindow .aw-btn{fill:${DIM};stroke:${GOLD};stroke-width:2;transition:fill .25s,stroke .25s}
.vz-apiwindow .aw-btn-t{font-size:22px;font-weight:700;fill:${GOLD};pointer-events:none}
.vz-apiwindow .aw-btng:hover .aw-btn{fill:rgba(245,196,0,.26)}
.vz-apiwindow .aw-btng.press .aw-btn{fill:rgba(245,196,0,.36);stroke:${GOLD2}}
.vz-apiwindow .aw-key{fill:${FG};opacity:.72;transition:fill .12s,opacity .12s}
.vz-apiwindow .aw-key.hit{fill:${GOLD2};opacity:1}
.vz-apiwindow .aw-bkey{fill:${INK}}
.vz-apiwindow .aw-field{opacity:0;transform:translateY(8px)}
.vz-apiwindow .aw-field.on{opacity:1;transform:none}
.vz-apiwindow .aw-tch{fill:${PANEL2};stroke:${LINE2};stroke-width:2}
.vz-apiwindow .aw-tch-t{font-size:20px;fill:${FG}}
.vz-apiwindow .aw-garr{fill:none;stroke:${GOLD};stroke-width:2}
.vz-apiwindow .aw-garrh{fill:${GOLD}}
.vz-apiwindow .aw-inp{fill:${INK};stroke:${LINE2};stroke-width:2}
.vz-apiwindow .aw-field.ok .aw-inp{stroke:${OK}}
.vz-apiwindow .aw-ph{font-size:20px;fill:${MUTE};transition:opacity .2s}
.vz-apiwindow .aw-typed{font-size:20px;fill:${FG};letter-spacing:.04em}
.vz-apiwindow .aw-caret{fill:${GOLD};opacity:0}
.vz-apiwindow .aw-field.typing .aw-caret{opacity:1}
.vz-apiwindow .aw-ok{opacity:0;transform:scale(.5);transform-box:fill-box;transform-origin:center}
.vz-apiwindow .aw-ok.on{opacity:1;transform:none}
.vz-apiwindow .aw-ok circle{fill:${INK};stroke:${OK};stroke-width:2}
.vz-apiwindow .aw-ok path{fill:none;stroke:${OK};stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
.vz-apiwindow[data-v="3"] .aw-badge circle{stroke:${FG2}}
.vz-apiwindow[data-v="3"] .aw-badge path{stroke:${FG2}}
/* 中：连线、包、卡 */
.vz-apiwindow .aw-hit{fill:none;stroke:transparent;stroke-width:30;pointer-events:stroke}
.vz-apiwindow .aw-base{fill:none;stroke:${LINE2};stroke-width:2.5;pointer-events:none;transition:stroke .5s,opacity .5s}
.vz-apiwindow .aw-line.act .aw-base{stroke:${GOLD};opacity:.5}
.vz-apiwindow[data-v="2"] .aw-line.act .aw-base,.vz-apiwindow[data-v="3"] .aw-line.act .aw-base{stroke:${FG2};opacity:.45}
.vz-apiwindow .aw-line:hover .aw-base{stroke:${GOLD2};opacity:.95}
.vz-apiwindow .aw-spark{fill:none;stroke:${GOLD2};stroke-width:3;stroke-linecap:round;opacity:0;pointer-events:none;filter:url(#aw-glow)}
.vz-apiwindow .aw-pk{pointer-events:none;filter:url(#aw-glow)}
.vz-apiwindow .aw-env rect{fill:${INK};stroke:${GOLD2};stroke-width:2}
.vz-apiwindow .aw-env>path{fill:none;stroke:${GOLD2};stroke-width:2;stroke-linejoin:round}
.vz-apiwindow .aw-res circle{fill:${GOLD}}
.vz-apiwindow .aw-res .nt ellipse{fill:${INK}}
.vz-apiwindow .aw-res .nt path{fill:none;stroke:${INK};stroke-width:2.4;stroke-linecap:round}
.vz-apiwindow .aw-card{opacity:0;transform:scale(.6);transform-box:fill-box;transform-origin:center}
.vz-apiwindow .aw-card.on{opacity:1;transform:none}
.vz-apiwindow .aw-card .cbg{fill:${PANEL2};stroke:${GOLD};stroke-width:2}
.vz-apiwindow .aw-card .cband{fill:${GOLD}}
.vz-apiwindow .aw-card .cchip{fill:${GOLD};opacity:.85}
.vz-apiwindow .aw-card text{font-size:18px;font-weight:600;fill:${FG};letter-spacing:.06em}
.vz-apiwindow[data-v="3"] .aw-card .cbg{stroke:${FG2}}
.vz-apiwindow[data-v="3"] .aw-card .cband,.vz-apiwindow[data-v="3"] .aw-card .cchip{fill:${FG2}}
/* 右：别人家的楼、窗口 */
.vz-apiwindow .aw-wall{fill:${PANEL};stroke:${LINE2};stroke-width:2}
.vz-apiwindow .aw-roof{fill:${PANEL2};stroke:${LINE2};stroke-width:2}
.vz-apiwindow .aw-plate{fill:${INK};stroke:${LINE2};stroke-width:1.5}
.vz-apiwindow .aw-sign{font-size:24px;font-weight:600;fill:${FG2};letter-spacing:.04em}
.vz-apiwindow .aw-win.lit .aw-plate{stroke:${GOLD}}
.vz-apiwindow .aw-win.lit .aw-sign{fill:${GOLD}}
.vz-apiwindow .aw-awn{opacity:.4}
.vz-apiwindow .aw-win.lit .aw-awn{opacity:1}
.vz-apiwindow .aw-openbg{fill:${INK}}
.vz-apiwindow .aw-open{fill:none;stroke:${LINE2};stroke-width:2.5}
.vz-apiwindow .aw-win.lit .aw-open{fill:${DIM};stroke:${GOLD};filter:url(#aw-glow)}
.vz-apiwindow .aw-win:hover .aw-open{stroke:${GOLD2}}
.vz-apiwindow .aw-win.chk .aw-open{stroke:${GOLD2};fill:rgba(245,196,0,.3)}
.vz-apiwindow .aw-ledge{fill:${LINE2}}
.vz-apiwindow .aw-win.lit .aw-ledge{fill:${FG2}}
.vz-apiwindow .aw-wnote{opacity:0;filter:url(#aw-glow)}
.vz-apiwindow .aw-wnote ellipse{fill:${GOLD}}
.vz-apiwindow .aw-wnote path{fill:none;stroke:${GOLD};stroke-width:2.4;stroke-linecap:round}
.vz-apiwindow .aw-win.lit .aw-wnote{opacity:1}
.vz-apiwindow[data-v="2"] .aw-win.lit .aw-sign,.vz-apiwindow[data-v="3"] .aw-win.lit .aw-sign{fill:${FG2}}
.vz-apiwindow[data-v="2"] .aw-win.lit .aw-plate,.vz-apiwindow[data-v="3"] .aw-win.lit .aw-plate{stroke:${LINE2}}
.vz-apiwindow[data-v="2"] .aw-win.lit .aw-open,.vz-apiwindow[data-v="3"] .aw-win.lit .aw-open{stroke:${FG2};filter:none}
.vz-apiwindow[data-v="2"] .aw-win.lit .aw-awn,.vz-apiwindow[data-v="3"] .aw-win.lit .aw-awn{opacity:.7}
.vz-apiwindow[data-v="2"] .aw-wnote ellipse,.vz-apiwindow[data-v="3"] .aw-wnote ellipse{fill:${FG2}}
.vz-apiwindow[data-v="2"] .aw-wnote path,.vz-apiwindow[data-v="3"] .aw-wnote path{stroke:${FG2}}
.vz-apiwindow[data-v="2"] .aw-wnote,.vz-apiwindow[data-v="3"] .aw-wnote{filter:none}
.vz-apiwindow .aw-ground{stroke:${LINE2};stroke-width:1.5}
/* v=3：三个不能放的地方 */
.vz-apiwindow .aw-tile{opacity:0;transform:translateY(10px)}
.vz-apiwindow .aw-tile.on{opacity:1;transform:none}
.vz-apiwindow .aw-tile .tbg{fill:${PANEL};stroke:${LINE2};stroke-width:2;transition:stroke .4s}
.vz-apiwindow .aw-tile.x .tbg{stroke:rgba(255,106,61,.55)}
.vz-apiwindow .aw-tile .ic{fill:none;stroke:${FG2};stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
.vz-apiwindow .aw-tile .icf{fill:${PANEL}}
.vz-apiwindow .aw-tile .ict{font-size:26px;font-weight:700;fill:${FG2}}
.vz-apiwindow .aw-tile .tl{font-size:20px;fill:${FG2}}
.vz-apiwindow .aw-tile .xx{fill:none;stroke:${BAD};stroke-width:4;stroke-linecap:round;stroke-dasharray:96;stroke-dashoffset:96;transition:stroke-dashoffset .32s ease-out}
.vz-apiwindow .aw-tile.x .xx{stroke-dashoffset:0}
.vz-apiwindow .aw-tile.x .xx2{transition-delay:.16s}
/* 下：三栏原话 */
.vz-apiwindow .aw-cap{position:absolute;left:0;top:304px;width:${W}px;height:${H - 304}px;border-top:1px solid ${LINE}}
.vz-apiwindow .aw-col{position:absolute;top:14px;opacity:0;transform:translateY(10px);transition:opacity .55s ${E},transform .55s ${E}}
.vz-apiwindow .aw-col.on{opacity:1;transform:none}
.vz-apiwindow .aw-k{font-size:20px;font-weight:600;line-height:22px;letter-spacing:.08em;color:${GOLD};transition:color .5s}
.vz-apiwindow .aw-s1{margin-top:10px;font-size:26px;line-height:34px;color:${FG};word-break:keep-all;overflow-wrap:anywhere;transition:color .5s}
.vz-apiwindow .aw-s2{margin-top:8px;font-size:22px;line-height:30px;color:${FG2};word-break:keep-all;overflow-wrap:anywhere;transition:color .5s}
.vz-apiwindow .aw-s2 i{display:inline-block;vertical-align:2px;margin-right:10px;padding:0 9px;font-style:normal;font-size:18px;line-height:24px;color:${MUTE};border:1px solid ${LINE2};border-radius:999px;letter-spacing:.02em;transition:color .5s,border-color .5s}
.vz-apiwindow .aw-col.was .aw-k{color:${MUTE}}
.vz-apiwindow .aw-col.was .aw-s1{color:${FG2}}
.vz-apiwindow .aw-col.was .aw-s2{color:${MUTE}}
.vz-apiwindow .aw-col.was .aw-s2 i{border-color:${LINE}}
`;
  function ensureStyle() {
    if (document.getElementById('viz-' + NAME)) return;
    const s = document.createElement('style'); s.id = 'viz-' + NAME; s.textContent = CSS; document.head.appendChild(s);
  }

  /* ---------- 几何 ---------- */
  const BX = 28, BY = 20, BW = 408, BH = 256, BR = BX + BW;                   // 浏览器 28..436 × 20..276
  const D = `M${BR} 138 C 640 104, 880 104, 1096 156`;                         // 连线：按钮那一侧 → 窗口左沿，微微拱起
  const TX = [526, 666, 806], TY = 186, TW = 120, TH = 86;                     // 三块「不能放」的牌子，在拱线下面
  const COLS = [[0, 560], [600, 336], [968, 440]];                             // 下方三栏：left / width
  const HIT = [3, 5, 7], KEY = 'sk-••••••', QRY = 'sk-';

  const NOTE = '<ellipse cx="-4" cy="7" rx="6.5" ry="4.5" transform="rotate(-22 -4 7)"/><path d="M2.2 7V-10c5 1 8 4 8 9"/>';
  function keysSvg() {
    const x0 = 56, w = 352, n = 10, g = 2, kw = (w - g * (n - 1)) / n, y = 228, h = 36; let s = '';
    for (let i = 0; i < n; i++) s += `<rect class="aw-key" x="${(x0 + i * (kw + g)).toFixed(1)}" y="${y}" width="${kw.toFixed(1)}" height="${h}" rx="2"/>`;
    [0, 1, 3, 4, 5, 7, 8].forEach((i) => { s += `<rect class="aw-bkey" x="${(x0 + (i + 1) * (kw + g) - g / 2 - 7).toFixed(1)}" y="${y}" width="14" height="21" rx="1.5"/>`; });
    return s;
  }
  function tileSvg(i, label) {        // 局部坐标 120×86：图标在上，字在下，红 ✕ 划过整块
    const icon = [
      '<text class="ict lat" x="60" y="43" text-anchor="middle">&lt;/&gt;</text>',
      '<rect class="ic" x="32" y="14" width="30" height="20" rx="7"/><path class="ic" d="M38 34l-4 7 11-7"/><rect class="ic icf" x="56" y="24" width="30" height="20" rx="7"/><path class="ic" d="M80 44l4 7-11-7"/>',
      '<rect class="ic" x="39" y="15" width="42" height="32" rx="3"/><path class="ic" d="M44 41l10-11 8 8 5-5 9 8"/><circle class="ic" cx="70" cy="24" r="3"/>'
    ][i] || '';
    return `<g transform="translate(${TX[i]} ${TY})"><g class="aw-tile t"><rect class="tbg" width="${TW}" height="${TH}" rx="8"/>${icon}<text class="tl" x="60" y="74" text-anchor="middle">${esc(label)}</text><path class="xx" d="M24 14L96 72"/><path class="xx xx2" d="M96 14L24 72"/></g></g>`;
  }
  function awningSvg() {              // 条纹雨棚 + 扇贝边：金 / 深底交替
    let s = `<g class="aw-awn t"><rect x="1082" y="78" width="232" height="14" fill="url(#aw-awn)"/>`;
    for (let i = 0; i < 8; i++) s += `<circle cx="${1096.5 + 29 * i}" cy="92" r="14" fill="${i % 2 ? PANEL2 : GOLD}"/>`;
    return s + '</g>';
  }
  function svgHtml(T) {
    return `<svg class="aw-svg" viewBox="0 0 ${W} ${H}" aria-hidden="true">
<defs>
<filter id="aw-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<pattern id="aw-brick" x="1016" y="32" width="64" height="26" patternUnits="userSpaceOnUse"><path d="M0 13H64M0 26H64M0 0V13M32 0V13M16 13V26M48 13V26" fill="none" stroke="${LINE}" stroke-width="1.2"/></pattern>
<pattern id="aw-awn" x="1082" y="78" width="58" height="14" patternUnits="userSpaceOnUse"><rect width="29" height="14" fill="${GOLD}"/><rect x="29" width="29" height="14" fill="${PANEL2}"/></pattern>
</defs>
<path class="aw-ground" d="M${BX} 276H1380"/>
<g class="aw-browser">
<rect class="aw-frame" x="${BX}" y="${BY}" width="${BW}" height="${BH}" rx="10"/>
<path class="aw-tbar" d="M${BX} 60H${BR}"/><circle class="aw-dot" cx="52" cy="40" r="5"/><circle class="aw-dot" cx="72" cy="40" r="5"/><circle class="aw-dot" cx="92" cy="40" r="5"/>
<text class="aw-title" x="232" y="47" text-anchor="middle">${esc(T.app)}</text>
<g class="aw-urlg"><rect class="aw-url" x="56" y="72" width="352" height="34" rx="17"/>
<g class="aw-fake t"><circle cx="76" cy="89" r="4"/><rect x="90" y="86" width="130" height="6" rx="3"/></g>
<g class="aw-find t"><circle class="mg" cx="78" cy="88" r="6"/><path class="mg" d="M82.5 92.5l5 5"/><text class="q lat" x="98" y="96"></text><text class="n lat t" x="394" y="96" text-anchor="end">0 / 0</text></g></g>
<rect class="aw-chip" x="56" y="116" width="104" height="44" rx="8"/><text class="aw-chip-t" x="108" y="146" text-anchor="middle">${esc(T.seed)}</text>
<path class="aw-arr" d="M170 138H198"/><path class="aw-arrh" d="M206 138l-9-6v12z"/>
<g class="aw-btng" tabindex="-1"><rect class="aw-btn" x="218" y="116" width="190" height="44" rx="8"/><text class="aw-btn-t" x="313" y="146" text-anchor="middle">${esc(T.btn)}</text></g>
<g class="aw-field t"><rect class="aw-tch" x="56" y="176" width="84" height="40" rx="8"/><text class="aw-tch-t" x="98" y="203" text-anchor="middle">${esc(T.teacher)}</text>
<path class="aw-garr" d="M148 196H170"/><path class="aw-garrh" d="M178 196l-9-6v12z"/>
<rect class="aw-inp" x="188" y="176" width="168" height="40" rx="6"/><text class="aw-ph" x="202" y="203">${esc(T.fill)}</text><text class="aw-typed lat" x="202" y="203"></text><rect class="aw-caret" x="204" y="185" width="2" height="22"/>
<g transform="translate(378 196)"><g class="aw-ok aw-fok t"><circle r="13"/><path d="M-6 .5l4 4 8-9"/></g></g></g>
${keysSvg()}
</g>
<g class="aw-win">
<rect class="aw-roof" x="1008" y="20" width="380" height="12" rx="2"/>
<rect class="aw-wall" x="1016" y="32" width="364" height="244" rx="3"/><rect x="1017" y="33" width="362" height="242" fill="url(#aw-brick)"/>
<rect class="aw-plate t" x="1110" y="40" width="176" height="34" rx="4"/><text class="aw-sign t" x="1198" y="65" text-anchor="middle">${esc(T.sign)}</text>
${awningSvg()}
<rect class="aw-openbg" x="1096" y="106" width="204" height="102" rx="3"/><rect class="aw-open t" x="1096" y="106" width="204" height="102" rx="3"/>
<rect class="aw-ledge t" x="1086" y="206" width="224" height="10" rx="2"/>
<g class="aw-wnote t" transform="translate(1198 160) scale(2.1)">${NOTE}</g>
<g transform="translate(1120 130)"><g class="aw-ok aw-badge t"><circle r="14"/><path d="M-6.5 .5l4.5 4.5 8.5-9.5"/></g></g>
</g>
<g class="aw-line"><path class="aw-hit" d="${D}"/><path class="aw-base" d="${D}"/><path class="aw-spark" d="${D}"/></g>
${[0, 1, 2].map((i) => tileSvg(i, T.places[i])).join('')}
<g class="aw-env aw-pk" style="opacity:0"><rect x="-20" y="-14" width="40" height="28" rx="5"/><path d="M-20 -12L0 4 20 -12"/>
<g transform="translate(30 34)"><g class="aw-card t"><rect class="cbg" x="-54" y="-33" width="108" height="66" rx="8"/><path class="cband" d="M-46 -33h92a8 8 0 0 1 8 8v8h-108v-8a8 8 0 0 1 8-8z"/><rect class="cchip" x="-42" y="-14" width="16" height="12" rx="2"/><text class="lat" x="-44" y="21">${KEY}</text></g></g></g>
<g class="aw-res aw-pk" style="opacity:0"><circle r="17"/><g class="nt" transform="translate(0 1)">${NOTE}</g></g>
</svg>`;
  }

  /* ---------- 文案：全部从页面数据里取 ---------- */
  function texts(ctx) {
    const page = (ctx && ctx.page) || {};
    const rows = Array.isArray(page.rows) && page.rows.length >= 3 ? page.rows : FALLBACK.rows;
    const cols = Array.isArray(page.cols) && page.cols.length >= 3 ? page.cols : FALLBACK.cols;
    const pick = (re, s, dflt) => { const m = re.exec(String(s || '')); return m ? m[1] : dflt; };
    const app = pick(/^在?\s*(.+?)\s*里$/, cols[2], '桌面键盘试音盒2.0');
    let seed = '';
    try { const pg = (ctx.deck.pages || []).find((p) => p && p.title === app && typeof p.effect === 'string'); if (pg) seed = pg.effect.split(/\s*→\s*/)[0].trim(); } catch (e) { }
    let places = String(rows[2][1] || '').split(/[、，,]/).map((s) => s.replace(/^不进/, '').trim()).filter(Boolean);
    if (places.length !== 3) places = ['代码', '群', '截图'];
    const how = String(rows[2][2] || '').split(/[，,]/).map((s) => s.trim());
    const ver = /\d+(?:\.\d+)?/.exec(cols[2] || '');
    return {
      rows, cols, app, seed: seed || '种子音',
      sign: pick(/^(.{2,10}?)开了个窗口/, rows[0][1], '别人家的功能'),
      btn: pick(/「(.+?)」/, rows[0][2], 'AI 生成旋律'),
      places, teacher: how[0] || '老师发', fill: how[1] || '自己填',
      tag: ver ? `在 ${ver[0]} 里` : (cols[2] || '')
    };
  }

  const eio = (k) => (k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
  const vis = (k) => (k < .12 ? k / .12 : k > .88 ? (1 - k) / .12 : 1);

  function mount(el, ctx) {
    ensureStyle();
    const T = texts(ctx), fmt = (ctx && ctx.deck && ctx.deck.fmt) || esc;
    el.classList.add('vz-' + NAME); el.dataset.v = '0';
    el.innerHTML = `<div class="aw-stage">${svgHtml(T)}<div class="aw-cap">${T.rows.slice(0, 3).map((r, i) => `<div class="aw-col" style="left:${COLS[i][0]}px;width:${COLS[i][1]}px"><div class="aw-k">${esc(r[0])}</div><div class="aw-s1">${fmt(r[1] || '')}</div><div class="aw-s2"><i>${esc(T.tag)}</i>${fmt(r[2] || '')}</div></div>`).join('')}</div></div>`;
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.prototype.slice.call(el.querySelectorAll(s));
    const stage = $('.aw-stage'), line = $('.aw-line'), base = $('.aw-base'), spark = $('.aw-spark'), env = $('.aw-env'), res = $('.aw-res'), card = $('.aw-card');
    const win = $('.aw-win'), badge = $('.aw-badge'), btng = $('.aw-btng'), keys = $$('.aw-key'), tiles = $$('.aw-tile');
    const field = $('.aw-field'), ph = $('.aw-ph'), typed = $('.aw-typed'), caret = $('.aw-caret'), fok = $('.aw-fok'), urlg = $('.aw-urlg'), q = $('.aw-find .q'), caps = $$('.aw-col');

    let dead = false, raf = 0, prog = null, loopOn = false, loopT0 = 0, curV = 0, timers = [], L = 0;
    const PER = 6800;
    const len = () => L || (L = base.getTotalLength());
    const later = (fn, ms) => { const id = setTimeout(() => { timers = timers.filter((x) => x !== id); if (!dead) fn(); }, ms); timers.push(id); };
    const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };
    const setInst = (on) => { void el.offsetWidth; el.classList.toggle('inst', on); void el.offsetWidth; };

    /* 位置：包沿线走，光尾跟着 */
    const at = (k) => base.getPointAtLength(len() * Math.max(0, Math.min(1, k)));
    const put = (g, k, o) => { const p = at(k); g.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`); g.style.opacity = o; };
    function trail(k, dir, o) {
      const SEG = 70, l = len();
      spark.style.strokeDasharray = `${SEG} ${l + SEG}`;
      spark.style.strokeDashoffset = dir > 0 ? SEG - l * k : -l * (1 - k);
      spark.style.opacity = o;
    }
    const hideAll = () => { env.style.opacity = 0; res.style.opacity = 0; spark.style.opacity = 0; };

    /* 一个很小的时间轴：segs = [{at, d, fn(k), end}]，跑完 fin；没有节目时跑慢循环 */
    function kick() { if (!raf && !dead) raf = requestAnimationFrame(tick); }
    function play(segs, fin) { prog = { t0: performance.now(), segs: segs.map((s) => Object.assign({ done: false }, s)), fin }; kick(); }
    function tick(now) {
      raf = 0; if (dead) return;
      if (prog) {
        const t = now - prog.t0; let busy = false;
        for (const s of prog.segs) {
          if (s.done) continue;
          if (t < s.at) { busy = true; continue; }
          const k = s.d > 0 ? Math.min(1, (t - s.at) / s.d) : 1;
          if (s.fn) s.fn(k);
          if (k >= 1) { s.done = true; if (s.end) s.end(); } else busy = true;
        }
        if (!busy) { const fin = prog.fin; prog = null; if (fin) fin(); }
      }
      if (!prog && loopOn) idle(now);
      if (prog || loopOn) raf = requestAnimationFrame(tick);
    }
    function idle(now) {                 // 闲置：请求慢慢过去，旋律慢慢回来，回来时弹一个键
      const p = ((now - loopT0) % PER) / PER;
      if (p < .32) { const k = p / .32, e = eio(k); put(env, e, vis(k)); trail(e, 1, vis(k)); res.style.opacity = 0; }
      else if (p < .42) { env.style.opacity = 0; spark.style.opacity = 0; }
      else if (p < .74) { const k = (p - .42) / .32, e = eio(k); put(res, 1 - e, vis(k)); trail(e, -1, vis(k)); }
      else { res.style.opacity = 0; spark.style.opacity = 0; }
      keys[HIT[1]].classList.toggle('hit', p >= .74 && p < .79);
    }
    function startIdle(phase) { loopOn = true; loopT0 = performance.now() - phase * PER; kick(); }
    function stopIdle() { loopOn = false; hideAll(); keys.forEach((k) => k.classList.remove('hit')); }

    const keysPlay = (t0) => ({ at: t0, d: 560, fn: (k) => { const i = Math.min(2, Math.floor(k * 3)); HIT.forEach((ki, j) => keys[ki].classList.toggle('hit', j === i)); }, end: () => keys.forEach((kk) => kk.classList.remove('hit')) });
    function trip(withCard) {            // 一次往返：按钮一按 → 请求（带不带卡）过去 → 窗口亮 / 核对打勾 → 旋律回来 → 琴键弹三下
      const t0 = withCard ? 520 : 140, tA = t0 + 700, tB = tA + (withCard ? 640 : 340);
      const S = [
        { at: 0, d: 0, end: () => { btng.classList.add('press'); if (withCard) { put(env, 0, 1); card.classList.add('on'); } } },
        { at: 260, d: 0, end: () => btng.classList.remove('press') },
        { at: t0, d: 700, fn: (k) => { const e = eio(k); put(env, e, withCard && k < .5 ? 1 : vis(k)); trail(e, 1, vis(k)); }, end: () => { env.style.opacity = 0; spark.style.opacity = 0; win.classList.add('lit'); if (withCard) win.classList.add('chk'); } },
        { at: tB, d: 700, fn: (k) => { const e = eio(k); put(res, 1 - e, vis(k)); trail(e, -1, vis(k)); }, end: () => { res.style.opacity = 0; spark.style.opacity = 0; } },
        keysPlay(tB + 620)
      ];
      if (withCard) S.push({ at: tA + 300, d: 0, end: () => { win.classList.remove('chk'); badge.classList.add('on'); } });
      return S;
    }
    function typeKey(n) {
      typed.textContent = KEY.slice(0, n); ph.style.opacity = n ? 0 : 1;
      let w = 0; try { w = n ? typed.getComputedTextLength() : 0; } catch (e) { }
      caret.setAttribute('x', (204 + w).toFixed(1));
    }
    const typeQ = (n) => { q.textContent = QRY.slice(0, n); };
    function places() {                  // v=3：三块牌子依次出现、画 ✕；老师发 → 自己填（打字）→ ✓；地址栏搜 sk- → 0 / 0
      const S = [];
      tiles.forEach((t, i) => { S.push({ at: i * 220, d: 0, end: () => t.classList.add('on') }); S.push({ at: i * 220 + 260, d: 0, end: () => t.classList.add('x') }); });
      S.push({ at: 900, d: 0, end: () => field.classList.add('on') });
      S.push({ at: 1250, d: 0, end: () => field.classList.add('typing') });
      S.push({ at: 1300, d: 640, fn: (k) => typeKey(Math.floor(k * KEY.length + 1e-6)), end: () => { typeKey(KEY.length); field.classList.remove('typing'); } });
      S.push({ at: 2080, d: 0, end: () => { field.classList.add('ok'); fok.classList.add('on'); } });
      S.push({ at: 2380, d: 0, end: () => urlg.classList.add('find') });
      S.push({ at: 2500, d: 330, fn: (k) => typeQ(Math.floor(k * QRY.length + 1e-6)), end: () => typeQ(QRY.length) });
      S.push({ at: 3000, d: 0, end: () => urlg.classList.add('zero') });
      return S;
    }

    function mark(v) { curV = v; el.dataset.v = String(v); caps.forEach((c, i) => c.classList.toggle('was', i < v - 1)); }
    function settle(v) {                 // 1..v 全部到终态（幂等）；v=0 回到最初
      mark(v); caps.forEach((c, i) => c.classList.toggle('on', i < v));
      hideAll(); btng.classList.remove('press'); win.classList.remove('chk'); keys.forEach((k) => k.classList.remove('hit'));
      line.classList.toggle('act', v >= 1); win.classList.toggle('lit', v >= 1);
      card.classList.toggle('on', v >= 2); badge.classList.toggle('on', v >= 2);
      tiles.forEach((t) => { t.classList.toggle('on', v >= 3); t.classList.toggle('x', v >= 3); });
      field.classList.toggle('on', v >= 3); field.classList.toggle('ok', v >= 3); field.classList.remove('typing'); fok.classList.toggle('on', v >= 3); typeKey(v >= 3 ? KEY.length : 0);
      urlg.classList.toggle('find', v >= 3); urlg.classList.toggle('zero', v >= 3); typeQ(v >= 3 ? QRY.length : 0);
      if (v >= 1) { if (!loopOn) startIdle(.74); } else stopIdle();
    }
    function step(v, instant) {
      if (dead || !(v >= 1 && v <= 3)) return;
      prog = null; clearTimers();
      if (instant) { setInst(true); settle(v); setInst(false); return; }
      settle(v - 1); mark(v);
      later(() => caps[v - 1].classList.add('on'), 350);
      if (v === 3) play(places(), null);
      else { stopIdle(); line.classList.add('act'); play(trip(v === 2), () => startIdle(.74)); }
    }
    function replay() { if (dead || prog || curV < 1) return; stopIdle(); play(trip(curV >= 2), () => startIdle(.74)); }
    btng.addEventListener('click', replay);
    function fit() { const w = el.clientWidth; if (!w) return; const k = Math.min(1, w / W); stage.style.transform = k < .999 ? `scale(${k.toFixed(4)})` : ''; }
    fit();

    return {
      step,
      resize() { fit(); },
      destroy() {
        dead = true; prog = null; loopOn = false; if (raf) cancelAnimationFrame(raf); raf = 0; clearTimers();
        btng.removeEventListener('click', replay);
        el.innerHTML = ''; el.classList.remove('vz-' + NAME, 'inst'); delete el.dataset.v;
      }
    };
  }
  window.VIZ = window.VIZ || {};
  window.VIZ[NAME] = { mount };
})();
