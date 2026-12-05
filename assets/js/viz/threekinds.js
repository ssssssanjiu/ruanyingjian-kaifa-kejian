/* 硬件分三类（第 31 页，1408×450，vizOnly，vizSteps=3）：三列大卡：通用计算 / 开发板 / 专用设备。
   每列：上面一幅线描（手机+电脑 / 裸板两排针脚 / 带外壳的小盒子），下面「程序怎么进去」小动画 + 一句原话 + 例子（用户要求图里字少：「长什么样」和小标题不放）。
   v=1..3 逐列亮，亮的那列才播动画（App 掉进手机 / USB 线光点流过去 + 「可以反复写」 / 印章盖下再上锁）；之前亮过的留着；v=4、5（嵌入式 / 固件两条正文）第三张保持高亮。
   点一下已经亮过的列可以再放一遍。文字全部来自 page.rows / page.cols。 */
(function () {
  'use strict';
  const CSS = `
.vz-threekinds { font-family: var(--k-cjk); color: var(--fg); --vzk: 1; display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.vz-threekinds.inst { --vzk: 0; }
.vz-threekinds .col { position: relative; height: 450px; padding: 0 20px; border: 2px solid var(--line); border-radius: 8px; background: var(--panel); opacity: .25; transition: opacity .6s var(--ease), border-color .6s var(--ease), box-shadow .6s var(--ease); transition-duration: calc(var(--vzk) * .6s); cursor: default; }
.vz-threekinds .col.on, .vz-threekinds .col.was { opacity: 1; cursor: pointer; }
.vz-threekinds .col.on { border-color: var(--gold); box-shadow: 0 0 40px rgba(245,196,0,.10); }
.vz-threekinds .col.was { border-color: var(--line-2); }
.vz-threekinds .hd { position: absolute; left: 20px; right: 20px; top: 14px; height: 36px; display: flex; align-items: center; gap: 12px; }
.vz-threekinds .hd i { font: 22px/1 var(--k-disp); color: var(--gold); letter-spacing: .04em; font-style: normal; }
.vz-threekinds .hd b { font-size: 26px; font-weight: 700; letter-spacing: .02em; color: var(--fg); transition: color .4s; transition-duration: calc(var(--vzk) * .4s); }
.vz-threekinds .col.on .hd b { color: var(--gold); }
.vz-threekinds .hint { position: absolute; right: 16px; top: 20px; font-size: 18px; color: var(--mute); opacity: 0; transition: opacity .3s; }
.vz-threekinds .col.on:hover .hint, .vz-threekinds .col.was:hover .hint { opacity: 1; }
.vz-threekinds svg { display: block; width: 100%; overflow: visible; }
.vz-threekinds .art { position: absolute; left: 20px; right: 20px; top: 62px; height: 108px; }
.vz-threekinds .look { position: absolute; left: 20px; right: 20px; top: 170px; font-size: 22px; line-height: 32px; color: var(--fg-2); white-space: nowrap; }
.vz-threekinds .sec { position: absolute; left: 20px; right: 20px; top: 214px; height: 22px; display: flex; align-items: center; gap: 10px; font-size: 18px; line-height: 22px; color: var(--gold); letter-spacing: .08em; white-space: nowrap; }
.vz-threekinds .sec::after { content: ''; flex: 1; height: 1px; background: var(--line-2); }
.vz-threekinds .anim { position: absolute; left: 20px; right: 20px; top: 212px; height: 84px; }
.vz-threekinds .how { position: absolute; left: 20px; right: 20px; top: 318px; font-size: 25px; line-height: 34px; color: var(--fg); white-space: nowrap; }
.vz-threekinds .ex { position: absolute; left: 20px; right: 20px; top: 392px; font-size: 22px; line-height: 30px; color: var(--fg-2); white-space: nowrap; }
.vz-threekinds .ex i { font-style: normal; font-size: 18px; color: var(--mute); margin-right: 10px; letter-spacing: .08em; }
.vz-threekinds .todo { font-size: 18px; vertical-align: .1em; }
.vz-threekinds text { font-family: var(--k-cjk); }
.vz-threekinds .app, .vz-threekinds .stamp, .vz-threekinds .shk { transform-box: fill-box; transform-origin: 50% 50%; }
/* 第一列：App 从商店掉进手机 */
.vz-threekinds .c0.play .app { animation: vztk-fall .95s cubic-bezier(.3,.6,.3,1) forwards; }
.vz-threekinds .c0.done .app { transform: translate(250px, 8px); }
.vz-threekinds .slot-t { transition: stroke .4s; transition-duration: calc(var(--vzk) * .4s); }
.vz-threekinds .c0.play .slot-t { animation: vztk-slot .6s .8s var(--ease) forwards; }
.vz-threekinds .c0.done .slot-t { stroke: var(--gold); }
@keyframes vztk-fall { 0% { transform: translate(0,0) scale(1); } 50% { transform: translate(140px,-38px) scale(1.08); } 86% { transform: translate(250px, 2px) scale(.92); } 100% { transform: translate(250px, 8px) scale(1); } }
@keyframes vztk-slot { from { stroke: var(--line-2); } to { stroke: var(--gold); } }
/* 第二列：USB 线上光点流过去，板上的灯亮，可以反复写 */
.vz-threekinds .pulse { stroke-dasharray: 26 600; stroke-dashoffset: 26; opacity: 0; }
.vz-threekinds .c1.play .pulse { animation: vztk-pulse 3.6s linear infinite; }
.vz-threekinds .led { opacity: .15; }
.vz-threekinds .c1.play .led { animation: vztk-led 3.6s linear infinite; }
.vz-threekinds .c1.done .led { opacity: 1; }
.vz-threekinds .again { opacity: 0; transform: translateY(6px); }
.vz-threekinds .c1.play .again { animation: vztk-in .5s 1.5s var(--ease) forwards; }
.vz-threekinds .c1.done .again { opacity: 1; transform: none; }
.vz-threekinds .c1.was.play .pulse, .vz-threekinds .c1.was.play .led { animation-iteration-count: 2; animation-fill-mode: forwards; }
@keyframes vztk-pulse { 0% { stroke-dashoffset: 26; opacity: 1; } 42% { stroke-dashoffset: -232; opacity: 1; } 43% { opacity: 0; } 100% { stroke-dashoffset: -232; opacity: 0; } }
@keyframes vztk-led { 0%, 38% { opacity: .15; } 44%, 100% { opacity: 1; } }
@keyframes vztk-in { to { opacity: 1; transform: none; } }
/* 第三列：印章盖下来，再锁上 */
.vz-threekinds .stamp { opacity: 0; transform: scale(1.9) rotate(-8deg); }
.vz-threekinds .c2.play .stamp { animation: vztk-stamp .55s cubic-bezier(.2,.9,.3,1.25) .1s forwards; }
.vz-threekinds .c2.done .stamp { opacity: 1; transform: rotate(-8deg); }
.vz-threekinds .shk { transform: translateY(-10px); }
.vz-threekinds .c2.play .shk { animation: vztk-shk .35s 1s cubic-bezier(.3,.8,.3,1.2) forwards; }
.vz-threekinds .c2.done .shk { transform: none; }
.vz-threekinds .lkb { transition: fill .4s, stroke .4s; transition-duration: calc(var(--vzk) * .4s); }
.vz-threekinds .c2.play .lkb { animation: vztk-lk .4s 1.2s forwards; }
.vz-threekinds .c2.done .lkb { fill: rgba(245,196,0,.16); stroke: var(--gold); }
@keyframes vztk-stamp { 0% { opacity: 0; transform: scale(1.9) rotate(-8deg); } 60% { opacity: 1; transform: scale(.94) rotate(-8deg); } 100% { opacity: 1; transform: scale(1) rotate(-8deg); } }
@keyframes vztk-shk { to { transform: none; } }
@keyframes vztk-lk { to { fill: rgba(245,196,0,.16); stroke: var(--gold); } }
`;
  const G = '#f5c400', G2 = '#ffd84a', GD = 'rgba(245,196,0,.16)', FG = '#f3efe6', FG2 = '#bdb7aa', MU = '#7d786e', L2 = '#3a362f', P1 = '#15130f', P2 = '#1d1a15', INK = '#0d0c0a';
  const SW = `stroke="${FG2}" stroke-width="2.5" stroke-linejoin="round"`;
  const sv = (h, inner) => `<svg viewBox="0 0 410 ${h}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
  // 上面的线描
  const ART = [
    () => { let s = `<rect x="75" y="8" width="150" height="80" rx="6" fill="${P2}" ${SW}/><rect x="83" y="16" width="134" height="64" rx="3" fill="${INK}"/><rect x="92" y="25" width="54" height="36" rx="3" fill="${GD}" stroke="${G}" stroke-width="1.5"/><rect x="154" y="27" width="54" height="8" rx="4" fill="${L2}"/><rect x="154" y="43" width="40" height="8" rx="4" fill="${L2}"/><rect x="154" y="59" width="48" height="8" rx="4" fill="${L2}"/><rect x="55" y="90" width="190" height="9" rx="4" fill="${P2}" ${SW}/>`;
      s += `<rect x="285" y="14" width="50" height="86" rx="8" fill="${P2}" ${SW}/><rect x="291" y="22" width="38" height="70" rx="4" fill="${INK}"/>`;
      [[297, 30], [311, 30], [297, 44], [311, 44], [297, 58]].forEach((p, i) => { s += `<rect x="${p[0]}" y="${p[1]}" width="10" height="10" rx="2.5" fill="${i === 1 ? G : L2}"/>`; });
      return s + `<rect x="303" y="84" width="14" height="3" rx="1.5" fill="${L2}"/>`; },
    () => { let s = `<rect x="95" y="20" width="220" height="68" rx="4" fill="${P2}" ${SW}/>`;
      for (let i = 0; i < 16; i++) { const x = 104 + i * 13; s += `<rect x="${x}" y="25" width="6" height="6" fill="${INK}" stroke="${MU}" stroke-width="1.5"/><rect x="${x}" y="77" width="6" height="6" fill="${INK}" stroke="${MU}" stroke-width="1.5"/><line x1="${x + 3}" y1="12" x2="${x + 3}" y2="20" stroke="${FG2}" stroke-width="2"/><line x1="${x + 3}" y1="88" x2="${x + 3}" y2="96" stroke="${FG2}" stroke-width="2"/>`; }
      s += `<rect x="178" y="38" width="52" height="34" rx="2" fill="${P1}" stroke="${FG2}" stroke-width="2"/><rect x="194" y="46" width="20" height="18" rx="1" fill="${GD}" stroke="${G}" stroke-width="1.5"/>`;
      s += `<rect x="85" y="44" width="14" height="22" rx="2" fill="${INK}" stroke="${FG2}" stroke-width="2"/><polyline points="262,46 272,40 282,52 292,40 302,52 310,46" fill="none" stroke="${MU}" stroke-width="2" stroke-linejoin="round"/><circle cx="126" cy="54" r="6" fill="${INK}" stroke="${FG2}" stroke-width="2"/><circle cx="154" cy="54" r="3.5" fill="${G}"/>`;
      return s; },
    () => `<rect x="140" y="12" width="130" height="84" rx="14" fill="${P2}" ${SW}/><rect x="158" y="28" width="64" height="34" rx="4" fill="${INK}"/><rect x="166" y="38" width="30" height="5" rx="2.5" fill="${G}"/><rect x="166" y="49" width="46" height="5" rx="2.5" fill="${L2}"/><circle cx="246" cy="45" r="10" fill="${P1}" stroke="${FG2}" stroke-width="2.5"/>` +
      [0, 1, 2, 3, 4].map((i) => `<circle cx="${165 + i * 12}" cy="76" r="2.4" fill="${MU}"/><circle cx="${165 + i * 12}" cy="85" r="2.4" fill="${MU}"/>`).join('') + `<circle cx="246" cy="78" r="3.5" fill="${G}"/>`
  ];
  // 下面的小动画
  const ANIM = [
    () => `<path d="M 72 36 Q 200 -22 326 50" fill="none" stroke="${L2}" stroke-width="2" stroke-dasharray="4 6"/>` +
      `<rect x="34" y="30" width="64" height="40" rx="4" fill="${P2}" ${SW}/><path d="M 28 30 L 104 30 L 98 16 L 34 16 Z" fill="${GD}" stroke="${G}" stroke-width="2" stroke-linejoin="round"/><line x1="48" y1="16" x2="46" y2="30" stroke="${G}" stroke-width="1.5"/><line x1="66" y1="16" x2="66" y2="30" stroke="${G}" stroke-width="1.5"/><line x1="84" y1="16" x2="86" y2="30" stroke="${G}" stroke-width="1.5"/><rect x="58" y="48" width="16" height="22" rx="2" fill="${INK}"/>` +
      `<rect x="300" y="4" width="54" height="78" rx="8" fill="${P2}" ${SW}/><rect x="306" y="12" width="42" height="62" rx="4" fill="${INK}"/>` +
      [[311, 18], [331, 18], [311, 50], [331, 50]].map((p) => `<rect x="${p[0]}" y="${p[1]}" width="12" height="12" rx="3" fill="${L2}"/>`).join('') +
      `<rect class="slot-t" x="304" y="27" width="26" height="26" rx="7" fill="none" stroke="${L2}" stroke-width="1.5" stroke-dasharray="3 3"/>` +
      `<g class="app"><rect x="57" y="22" width="20" height="20" rx="5" fill="${G}"/><polygon points="64,28 64,36 71,32" fill="${INK}"/></g>`,
    () => `<rect x="22" y="12" width="74" height="50" rx="4" fill="${P2}" ${SW}/><rect x="29" y="19" width="60" height="36" rx="2" fill="${INK}"/><rect x="36" y="26" width="26" height="6" rx="3" fill="${L2}"/><rect x="36" y="38" width="40" height="6" rx="3" fill="${L2}"/><rect x="10" y="64" width="98" height="8" rx="4" fill="${P2}" ${SW}/>` +
      `<path d="M 104 58 C 170 58, 220 36, 296 44" fill="none" stroke="${L2}" stroke-width="4" stroke-linecap="round"/><path class="pulse" d="M 104 58 C 170 58, 220 36, 296 44" fill="none" stroke="${G2}" stroke-width="5" stroke-linecap="round"/>` +
      `<rect x="296" y="36" width="12" height="16" rx="2" fill="${INK}" stroke="${FG2}" stroke-width="2"/><rect x="306" y="22" width="92" height="46" rx="3" fill="${P2}" ${SW}/>` +
      [0, 1, 2, 3, 4, 5].map((i) => `<rect x="${316 + i * 13}" y="27" width="5" height="5" fill="${INK}" stroke="${MU}" stroke-width="1.2"/><rect x="${316 + i * 13}" y="58" width="5" height="5" fill="${INK}" stroke="${MU}" stroke-width="1.2"/>`).join('') +
      `<rect x="336" y="38" width="26" height="16" rx="1.5" fill="${P1}" stroke="${FG2}" stroke-width="1.5"/><circle class="led" cx="382" cy="46" r="4.5" fill="${G}"/>` +
      ``,
    () => `<rect x="60" y="10" width="130" height="66" rx="12" fill="${P2}" ${SW}/><rect x="76" y="24" width="60" height="26" rx="3" fill="${INK}"/><circle cx="168" cy="37" r="8" fill="${P1}" stroke="${FG2}" stroke-width="2"/>` +
      [0, 1, 2, 3].map((i) => `<circle cx="${82 + i * 12}" cy="62" r="2.2" fill="${MU}"/>`).join('') +
      `<g class="stamp"><rect x="78" y="22" width="118" height="42" rx="6" fill="rgba(13,12,10,.75)" stroke="${G}" stroke-width="3"/><text x="137" y="51" text-anchor="middle" font-size="22" font-weight="700" fill="${G}" letter-spacing="2">出厂写好</text></g>` +
      `<path class="shk" d="M 300 44 V 30 a 20 20 0 0 1 40 0 V 44" fill="none" stroke="${FG2}" stroke-width="5" stroke-linecap="round"/><rect class="lkb" x="290" y="42" width="60" height="38" rx="6" fill="${P2}" stroke="${FG2}" stroke-width="2.5"/><circle cx="320" cy="58" r="4.5" fill="${INK}"/><rect x="318" y="60" width="4" height="10" rx="2" fill="${INK}"/>`
  ];

  window.VIZ = window.VIZ || {};
  window.VIZ.threekinds = {
    mount(el, ctx) {
      if (!document.getElementById('viz-threekinds')) { const st = document.createElement('style'); st.id = 'viz-threekinds'; st.textContent = CSS; document.head.appendChild(st); }
      el.classList.add('vz-threekinds');
      const page = (ctx && ctx.page) || {}, dk = (ctx && ctx.deck) || {};
      const fmt = dk.fmt || ((s) => String(s)), esc = dk.esc || ((s) => String(s));
      const rows = page.rows || [], cols = page.cols || ['类型', '长什么样', '程序怎么进去', '例子'];
      el.innerHTML = [0, 1, 2].map((i) => { const r = rows[i] || ['', '', '', '']; return `<div class="col c${i}" data-i="${i}"><div class="hd"><i>0${i + 1}</i><b>${esc(r[0])}</b></div><span class="hint">点一下再放一遍</span><div class="art">${sv(108, ART[i]())}</div><div class="anim">${sv(84, ANIM[i]())}</div><div class="how">${fmt(r[2])}</div><div class="ex"><i>${esc(cols[3])}</i>${fmt(r[3])}</div></div>`; }).join('');
      const colEls = [].slice.call(el.querySelectorAll('.col'));
      let v = 0;
      const play = (c) => { c.classList.remove('done', 'play'); void c.offsetWidth; c.classList.add('play'); };
      const lit = [false, false, false];          // 这列亮过没有：只在第一次点亮时播动画
      const apply = (inst) => {
        if (inst) el.classList.add('inst');
        colEls.forEach((c, k) => {
          const on = v === k + 1 || (k === 2 && v > 3);   // v=4、5 两条正文讲的是嵌入式 / 固件，第三张保持高亮
          const st = v < k + 1 ? 'off' : on ? 'on' : 'was';
          c.classList.toggle('on', st === 'on'); c.classList.toggle('was', st === 'was');
          if (st === 'off') { c.classList.remove('play', 'done'); lit[k] = false; }
          else if (!lit[k]) { lit[k] = true; if (inst || st === 'was') { c.classList.remove('play'); c.classList.add('done'); } else play(c); }
          else if (st === 'was') { c.classList.remove('play'); c.classList.add('done'); }
        });
        if (inst) { void el.offsetWidth; el.classList.remove('inst'); }
      };
      apply(true);
      const onClick = (e) => { const c = e.target.closest ? e.target.closest('.col') : null; if (c && (c.classList.contains('on') || c.classList.contains('was'))) play(c); };
      el.addEventListener('click', onClick);
      return {
        step(n, inst) { v = n | 0; apply(!!inst); },
        destroy() { el.removeEventListener('click', onClick); el.classList.remove('vz-threekinds', 'inst'); el.innerHTML = ''; },
        resize() { }
      };
    }
  };
})();
