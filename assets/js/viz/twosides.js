/* 一体两面（第 26 页，640×540）：一台设备，一条金色斜线从左上到右下一分为二，左下半是硬件内部，右上半是软件界面。
   v=1 两半点亮并标「硬件 / 软件」，小字取第一条正文里的说法（手机 / 手机里的 App）；
   v=2 小字换成第二条正文的说法；第二条讲的是 Moji 桌面机器人时，手机淡出，换成一台圆脸的 Moji（同样一分为二）。
   标注文字全部从 page.bullets 解析（句式「X 是硬件，Y 是软件」），正文带【占位】时在标签下出小标签。
   闲置时斜线上有一段很慢的光流。悬停某一半会稍亮一点。 */
(function () {
  'use strict';
  const CSS = `
.vz-twosides { font-family: var(--k-cjk); color: var(--fg); --vzk: 1; }
.vz-twosides.inst { --vzk: 0; }
.vz-twosides .ts-in { position: absolute; left: 0; top: 0; width: 640px; height: 540px; transform-origin: 0 0; }
.vz-twosides svg { position: absolute; left: 0; top: 0; width: 640px; height: 540px; display: block; }
.vz-twosides .half { opacity: .38; transition: opacity .7s var(--ease), filter .3s; transition-duration: calc(var(--vzk) * .7s), .3s; }
.vz-twosides.v1 .half { opacity: 1; }
.vz-twosides.v1 .half:hover { filter: brightness(1.18); }
.vz-twosides .dev { transform-origin: 320px 270px; transition: opacity .45s var(--ease), transform .6s var(--ease); transition-duration: calc(var(--vzk) * .45s), calc(var(--vzk) * .6s); }
.vz-twosides .dev-alt { opacity: 0; transform: scale(.94); pointer-events: none; transition-delay: calc(var(--vzk) * .28s); }
.vz-twosides.v2.swap .dev-main { opacity: 0; transform: scale(.96); pointer-events: none; }
.vz-twosides.v2.swap .dev-alt { opacity: 1; transform: none; pointer-events: auto; }
.vz-twosides .flow { stroke-dasharray: 48 800; animation: vzts-flow 7.5s linear infinite; }
@keyframes vzts-flow { from { stroke-dashoffset: 48; } to { stroke-dashoffset: -620; } }
.vz-twosides .lab { position: absolute; opacity: 0; transform: translateY(10px); transition: opacity .6s var(--ease), transform .6s var(--ease); transition-duration: calc(var(--vzk) * .6s); }
.vz-twosides.v1 .lab { opacity: 1; transform: none; }
.vz-twosides.v1 .lab-sw { transition-delay: calc(var(--vzk) * .14s); }
.vz-twosides.v2.swap .lab-hw { transform: translateX(-14px); }
.vz-twosides .lab b { display: block; font-size: 38px; font-weight: 700; line-height: 1.15; letter-spacing: .04em; }
.vz-twosides .lab .sub { display: grid; margin-top: 6px; font-size: 22px; line-height: 30px; color: var(--fg-2); }
.vz-twosides .lab .sub i { grid-area: 1 / 1; font-style: normal; transition: opacity .5s var(--ease), transform .5s var(--ease); transition-duration: calc(var(--vzk) * .5s); }
.vz-twosides .lab .sub .s2 { opacity: 0; transform: translateY(8px); }
.vz-twosides.v2 .lab .sub .s1 { opacity: 0; transform: translateY(-8px); }
.vz-twosides.v2 .lab .sub .s2 { opacity: 1; transform: none; }
.vz-twosides .lab-hw { left: 16px; top: 322px; width: 172px; text-align: right; }
.vz-twosides .lab-sw { left: 452px; top: 150px; width: 182px; text-align: left; }
.vz-twosides .lab::after { content: ''; position: absolute; top: 22px; width: 12px; height: 2px; background: var(--gold); }
.vz-twosides .lab-hw::after { right: -12px; }
.vz-twosides .lab-sw::after { left: -12px; }
.vz-twosides .tag { display: block; margin-top: 6px; opacity: 0; transition: opacity .5s var(--ease); transition-duration: calc(var(--vzk) * .5s); transition-delay: calc(var(--vzk) * .25s); white-space: nowrap; }
.vz-twosides.v2 .tag { opacity: 1; }
.vz-twosides .tag .todo { font-size: 18px; line-height: 1.5; margin-left: 0; vertical-align: 0; }
.vz-twosides text { font-family: var(--k-cjk); }
`;
  const G = '#f5c400', G2 = '#ffd84a', GD = 'rgba(245,196,0,.16)', FG2 = '#bdb7aa', MU = '#7d786e', L2 = '#3a362f', P1 = '#15130f', P2 = '#1d1a15', INK = '#0d0c0a';
  const trace = (d, c, w) => `<path d="${d}" fill="none" stroke="${c || L2}" stroke-width="${w || 3}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const via = (x, y) => `<circle cx="${x}" cy="${y}" r="3.5" fill="${G}"/>`;
  // 一颗带四边引脚的芯片，左上角 (x,y)，边长 s，引脚 n 根
  function chip(x, y, s, n, die) {
    let o = `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="4" fill="${P2}" stroke="${FG2}" stroke-width="2"/>`;
    const step = s / (n + 1);
    for (let i = 1; i <= n; i++) { const px = x + i * step, py = y + i * step; o += `<line x1="${px}" y1="${y - 7}" x2="${px}" y2="${y}" stroke="${FG2}" stroke-width="2.5"/><line x1="${px}" y1="${y + s}" x2="${px}" y2="${y + s + 7}" stroke="${FG2}" stroke-width="2.5"/><line x1="${x - 7}" y1="${py}" x2="${x}" y2="${py}" stroke="${FG2}" stroke-width="2.5"/><line x1="${x + s}" y1="${py}" x2="${x + s + 7}" y2="${py}" stroke="${FG2}" stroke-width="2.5"/>`; }
    const d = die || Math.round(s * .38), dx = x + (s - d) / 2, dy = y + (s - d) / 2;
    return o + `<rect x="${dx}" y="${dy}" width="${d}" height="${d}" rx="2" fill="${GD}" stroke="${G}" stroke-width="1.5"/><circle cx="${dx + 5}" cy="${dy + 5}" r="2" fill="${G}"/>`;
  }
  const battery = (x, y, w, h) => `<rect x="${x + w - 6}" y="${y + h * .3}" width="7" height="${h * .4}" rx="2" fill="${FG2}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="none" stroke="${FG2}" stroke-width="2.5"/><rect x="${x + 6}" y="${y + 6}" width="${Math.round((w - 12) * .68)}" height="${h - 12}" rx="3" fill="${GD}"/><line x1="${x + 6 + Math.round((w - 12) * .68)}" y1="${y + 6}" x2="${x + 6 + Math.round((w - 12) * .68)}" y2="${y + h - 6}" stroke="${G}" stroke-width="2"/>`;
  const grille = (x, y, cols, rows, gap) => { let o = ''; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) o += `<circle cx="${x + c * gap}" cy="${y + r * (gap - 1)}" r="2.4" fill="${MU}"/>`; return o; };
  // 斜线：主线 + 光流 + 两端的点
  const slash = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${G}" stroke-width="3" filter="url(#vzts-glow)"/><line class="flow" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${G2}" stroke-width="5" stroke-linecap="round" filter="url(#vzts-glow)" opacity=".85"/><circle cx="${x1}" cy="${y1}" r="4.5" fill="${G}"/><circle cx="${x2}" cy="${y2}" r="4.5" fill="${G}"/>`;

  /* ---- 手机 ---- */
  function phoneHw() {                       // 电路走线、芯片、电阻、竖电池、喇叭网孔
    let s = `<rect x="200" y="22" width="240" height="496" fill="${P1}"/>`;
    s += trace('M 214 200 H 246 L 262 216 V 300') + trace('M 246 247 H 252 V 332') + trace('M 286 380 V 414 L 300 428 H 330') + trace('M 330 420 H 372 L 388 436 V 456') + trace('M 236 470 H 262 L 276 456 V 440') + trace('M 340 372 V 396 L 354 410 H 380', MU, 2);
    s += via(262, 300) + via(252, 332) + via(330, 428) + via(388, 456) + via(380, 410);
    s += chip(262, 306, 64, 5, 24);
    s += `<rect x="216" y="232" width="30" height="30" rx="3" fill="${P2}" stroke="${FG2}" stroke-width="1.5"/><rect x="226" y="242" width="10" height="10" fill="${GD}" stroke="${G}" stroke-width="1"/>`;
    for (let i = 0; i < 3; i++) { const x = 222 + i * 9; s += `<line x1="${x}" y1="226" x2="${x}" y2="232" stroke="${FG2}" stroke-width="2"/><line x1="${x}" y1="262" x2="${x}" y2="268" stroke="${FG2}" stroke-width="2"/>`; }
    s += `<rect x="216" y="356" width="22" height="9" rx="2" fill="none" stroke="${MU}" stroke-width="2"/><rect x="216" y="372" width="22" height="9" rx="2" fill="none" stroke="${MU}" stroke-width="2"/>`;
    s += `<rect x="239" y="398" width="18" height="7" rx="2" fill="${FG2}"/><rect x="222" y="404" width="52" height="100" rx="8" fill="none" stroke="${FG2}" stroke-width="2.5"/><rect x="228" y="440" width="40" height="58" rx="4" fill="${GD}"/><line x1="228" y1="440" x2="268" y2="440" stroke="${G}" stroke-width="2"/>`;
    return s + grille(300, 470, 10, 4, 11);
  }
  function phoneSw() {                       // 状态栏、App 图标格、按钮、文字条、开关
    let s = `<rect x="210" y="32" width="220" height="476" rx="26" fill="${INK}"/><rect x="292" y="42" width="56" height="10" rx="5" fill="${P2}"/>`;
    s += `<rect x="372" y="70" width="4" height="6" fill="${FG2}"/><rect x="378" y="67" width="4" height="9" fill="${FG2}"/><rect x="384" y="64" width="4" height="12" fill="${FG2}"/><rect x="396" y="65" width="22" height="11" rx="2" fill="none" stroke="${FG2}" stroke-width="1.5"/><rect x="398.5" y="67.5" width="13" height="6" fill="${FG2}"/><rect x="418.5" y="68" width="2" height="5" fill="${FG2}"/>`;
    s += `<rect x="238" y="92" width="104" height="12" rx="6" fill="${L2}"/>`;
    const cols = [250, 306, 362], rows = [120, 174, 228];
    rows.forEach((y, r) => cols.forEach((x, c) => {
      if (r === 0 && c === 1) s += `<rect x="${x}" y="${y}" width="40" height="40" rx="10" fill="${G}"/><polygon points="${x + 15},${y + 11} ${x + 15},${y + 29} ${x + 30},${y + 20}" fill="${INK}"/>`;
      else { s += `<rect x="${x}" y="${y}" width="40" height="40" rx="10" fill="${P2}" stroke="${L2}" stroke-width="1.5"/>`; if ((r + c) % 2) s += `<circle cx="${x + 20}" cy="${y + 20}" r="8" fill="none" stroke="${MU}" stroke-width="2"/>`; else s += `<rect x="${x + 12}" y="${y + 12}" width="16" height="16" rx="3" fill="none" stroke="${MU}" stroke-width="2"/>`; }
    }));
    s += `<rect x="330" y="290" width="96" height="40" rx="20" fill="${G}"/><text x="378" y="317" text-anchor="middle" font-size="18" font-weight="700" fill="${INK}">打开</text>`;
    s += `<rect x="364" y="348" width="56" height="10" rx="5" fill="${L2}"/><rect x="374" y="370" width="46" height="10" rx="5" fill="${L2}"/><rect x="384" y="392" width="38" height="10" rx="5" fill="${L2}"/>`;
    return s + `<rect x="396" y="420" width="30" height="18" rx="9" fill="${G}"/><circle cx="417" cy="429" r="7" fill="${INK}"/>`;
  }
  // 斜线两端收在圆角机身的边上（不是外接矩形的角上）
  const phone = () => `<rect x="200" y="22" width="240" height="496" rx="34" fill="${P1}" stroke="${L2}" stroke-width="2.5"/>
<g clip-path="url(#vzts-phone)"><g class="half hw" clip-path="url(#vzts-hw)">${phoneHw()}</g><g class="half sw" clip-path="url(#vzts-sw)">${phoneSw()}</g></g>
<rect x="200" y="22" width="240" height="496" rx="34" fill="none" stroke="${L2}" stroke-width="2.5"/>${slash(206.7, 35.8, 433.3, 504.2)}`;

  /* ---- Moji 桌面机器人：一个圆饼，正面一块圆屏 ---- */
  function mojiHw() {                        // 左下半：圆形电路板、主芯片、小存储芯片、电池、喇叭网孔、底部 Type-C
    let s = `<circle cx="320" cy="270" r="150" fill="${P1}"/><circle cx="320" cy="270" r="128" fill="${P2}" stroke="${L2}" stroke-width="2"/>`;
    s += trace('M 224 263 H 236 L 246 273 V 292') + trace('M 262 355 V 360') + trace('M 293 324 H 304 L 312 332 V 404') + trace('M 206 300 V 330 L 220 344 H 236', MU, 2);
    s += via(246, 292) + via(312, 332) + via(236, 344);
    s += chip(238, 300, 48, 4, 18);
    s += `<rect x="198" y="250" width="26" height="26" rx="3" fill="${P2}" stroke="${FG2}" stroke-width="1.5"/><rect x="207" y="259" width="8" height="8" fill="${GD}" stroke="${G}" stroke-width="1"/>`;
    for (let i = 0; i < 3; i++) { const x = 204 + i * 7; s += `<line x1="${x}" y1="244" x2="${x}" y2="250" stroke="${FG2}" stroke-width="2"/><line x1="${x}" y1="276" x2="${x}" y2="282" stroke="${FG2}" stroke-width="2"/>`; }
    s += `<rect x="296" y="300" width="20" height="8" rx="2" fill="none" stroke="${MU}" stroke-width="2"/><rect x="296" y="314" width="20" height="8" rx="2" fill="none" stroke="${MU}" stroke-width="2"/>`;
    s += battery(240, 360, 60, 30) + grille(316, 372, 5, 4, 11);
    return s + `<rect x="306" y="404" width="28" height="10" rx="5" fill="${INK}" stroke="${FG2}" stroke-width="2"/>`;
  }
  function mojiSw() {                        // 右上半：圆屏 + 一张小智的脸（两只眼、一个笑）
    return `<circle cx="320" cy="270" r="150" fill="${P1}"/><circle cx="332" cy="262" r="116" fill="${P2}" stroke="${L2}" stroke-width="1.5"/><circle cx="332" cy="262" r="104" fill="${INK}"/>` +
      `<rect x="322" y="198" width="18" height="40" rx="9" fill="${G}"/><rect x="378" y="198" width="18" height="40" rx="9" fill="${G}"/><path d="M 338 268 Q 362 292 386 268" fill="none" stroke="${G}" stroke-width="4" stroke-linecap="round"/>` +
      `<rect x="402" y="306" width="4" height="12" rx="2" fill="${MU}"/><rect x="410" y="300" width="4" height="24" rx="2" fill="${MU}"/><rect x="418" y="304" width="4" height="16" rx="2" fill="${MU}"/>`;
  }
  const moji = () => `<circle cx="320" cy="270" r="150" fill="${P1}" stroke="${L2}" stroke-width="2.5"/>
<g clip-path="url(#vzts-moji)"><g class="half hw" clip-path="url(#vzts-hw)">${mojiHw()}</g><g class="half sw" clip-path="url(#vzts-sw)">${mojiSw()}</g></g>
<circle cx="320" cy="270" r="150" fill="none" stroke="${L2}" stroke-width="2.5"/>${slash(254.7, 135, 385.3, 405)}`;

  // 两台设备共用一条斜线方向（过 (200,22)-(440,518)），两个半平面裁剪也共用
  const svg = () => `<svg viewBox="0 0 640 540" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs>
<clipPath id="vzts-hw"><polygon points="141,-100 499,640 -100,640 -100,-100"/></clipPath>
<clipPath id="vzts-sw"><polygon points="141,-100 499,640 740,640 740,-100"/></clipPath>
<clipPath id="vzts-phone"><rect x="200" y="22" width="240" height="496" rx="34"/></clipPath>
<clipPath id="vzts-moji"><circle cx="320" cy="270" r="150"/></clipPath>
<filter id="vzts-glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<g class="dev dev-main">${phone()}</g>
<g class="dev dev-alt">${moji()}</g>
</svg>`;

  // 「X 是硬件，Y 是软件」→ { hw: X, sw: Y }；解析不了返回 null
  const parse = (s) => { const t = String(s || '').replace(/【[^】]*】/g, '').trim(); const m = /^(.+?)\s*是硬件[，,、；;\s]*(.+?)\s*是软件/.exec(t); return m ? { hw: m[1].trim(), sw: m[2].trim() } : null; };
  const labels = (esc, a, b, tag) => {
    const sub = (k) => `<span class="sub"><i class="s1">${esc(a[k])}</i>${b ? `<i class="s2">${esc(b[k])}</i>` : ''}</span>`;
    return `<div class="lab lab-hw"><b>硬件</b>${sub('hw')}${tag ? `<span class="tag">${tag}</span>` : ''}</div><div class="lab lab-sw"><b>软件</b>${sub('sw')}</div>`;
  };

  window.VIZ = window.VIZ || {};
  window.VIZ.twosides = {
    mount(el, ctx) {
      if (!document.getElementById('viz-twosides')) { const st = document.createElement('style'); st.id = 'viz-twosides'; st.textContent = CSS; document.head.appendChild(st); }
      el.classList.add('vz-twosides');
      const dk = (ctx && ctx.deck) || {}, fmt = dk.fmt || ((s) => String(s)), esc = dk.esc || ((s) => String(s));
      const B = (ctx && ctx.page && ctx.page.bullets) || [];
      const a = parse(B[0]) || { hw: '手机', sw: '手机里的 App' }, b = parse(B[1]);
      const tm = /【(占位[^】]*)】/.exec(B[1] || '');
      const swap = !!b && /moji|桌面机器人|小智/i.test(b.hw + ' ' + b.sw);
      el.innerHTML = `<div class="ts-in">${svg()}${labels(esc, a, b, tm ? fmt(tm[0]) : '')}</div>`;
      const inner = el.firstElementChild;
      const fit = () => { const W = el.clientWidth || 640, H = el.clientHeight || 540, k = Math.min(W / 640, H / 540) || 1; inner.style.transform = `translate(${((W - 640 * k) / 2).toFixed(1)}px, ${((H - 540 * k) / 2).toFixed(1)}px) scale(${k.toFixed(4)})`; };
      fit();
      el.classList.toggle('swap', swap);
      let v = 0;
      const apply = (inst) => {
        if (inst) el.classList.add('inst');
        el.classList.toggle('v1', v >= 1); el.classList.toggle('v2', v >= 2 && !!b);
        if (inst) { void el.offsetWidth; el.classList.remove('inst'); }
      };
      apply(true);
      return {
        step(n, inst) { v = Math.max(v, n | 0); apply(!!inst); },
        destroy() { el.classList.remove('vz-twosides', 'v1', 'v2', 'swap', 'inst'); el.innerHTML = ''; },
        resize() { fit(); }
      };
    }
  };
})();
