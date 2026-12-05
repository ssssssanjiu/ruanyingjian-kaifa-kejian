/* fourkinds：第 3 页「软件分四种」。四张设备卡横排（手机平板 / 电脑 / 浏览器窗口 / 云端服务器），上面线描设备，下面「叫什么」大字 + 「例子」小字，文字全部取 page.rows 原话。
   容器 .vz-full 1408×450。v=1..4 逐张亮起（设备线描画出来）；v=5（正文「这一关你做的都是第三种」出现）第 page.mark 张金色描边发光、其他压暗，并在它下面出一行小字。 */
(function () {
  'use strict';
  const NAME = 'fourkinds', CLS = 'vz-' + NAME;
  const CSS = `
.${CLS}{font-family:var(--k-cjk)}
.${CLS} .fk-row{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px;height:402px;padding-top:22px}
.${CLS} .fk-card{position:relative;padding:18px 26px 0;border:1px solid #2a2722;border-radius:8px;background:#15130f;opacity:.25;transition:opacity .6s var(--ease),transform .6s var(--ease),border-color .6s var(--ease),box-shadow .6s var(--ease)}
.${CLS} .fk-card.on{opacity:1}
.${CLS} .fk-card.on:hover{transform:translateY(-4px);border-color:#3a362f}
.${CLS} .fk-art{height:190px}
.${CLS} .fk-art svg{display:block;width:282px;height:190px;overflow:visible}
.${CLS} .st{fill:none;stroke:#bdb7aa;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
.${CLS} .sf{fill:#15130f;stroke:#bdb7aa;stroke-width:2.5;stroke-linejoin:round}
.${CLS} .gd{stroke:#f5c400}
.${CLS} .gf{fill:#f5c400;stroke:none}
.${CLS} .wf{fill:#bdb7aa;stroke:none}
.${CLS} .gl{fill:rgba(245,196,0,.16);stroke:#f5c400;stroke-width:2.5}
.${CLS} .dm{stroke:#3a362f}
.${CLS} .d{stroke-dasharray:var(--L);stroke-dashoffset:0;transition:stroke-dashoffset .7s var(--ease) var(--d,0s)}
.${CLS} .pre .d{stroke-dashoffset:var(--L)}
.${CLS} .f{transition:opacity .5s var(--ease) .55s}
.${CLS} .pre .f{opacity:0}
.${CLS} .fk-where{margin-top:10px;font-size:22px;line-height:1.3;color:#7d786e;display:flex;align-items:center;gap:10px;transition:color .6s var(--ease)}
.${CLS} .fk-where::before{content:'';flex:none;width:14px;height:2px;background:#7d786e;transition:background .6s var(--ease)}
.${CLS} .fk-card.on .fk-where{color:#bdb7aa}
.${CLS} .fk-card.on .fk-where::before{background:#f5c400}
.${CLS} .fk-name{margin-top:6px;font-size:32px;line-height:1.25;font-weight:700;color:#f3efe6;transition:color .6s var(--ease)}
.${CLS} .fk-eg{margin-top:8px;font-size:22px;line-height:1.45;color:#bdb7aa}
.${CLS} .fk-row.focus .fk-card{opacity:.35}
.${CLS} .fk-row.focus .fk-card.pick{opacity:1;border-color:#f5c400;box-shadow:0 0 0 1px #f5c400,0 0 40px rgba(245,196,0,.22);transform:translateY(-4px)}
.${CLS} .fk-row.focus .fk-card.pick .fk-name{color:#ffd84a}
.${CLS} .fk-note{position:absolute;top:414px;left:0;white-space:nowrap;font-size:22px;line-height:1.3;color:#ffd84a;opacity:0;transform:translate(-50%,-6px);transition:opacity .5s var(--ease) .3s,transform .5s var(--ease) .3s}
.${CLS} .fk-note.show{opacity:1;transform:translate(-50%,0)}
.${CLS} .fk-card.on .led{animation:fk-led 3.2s ease-in-out infinite}
@keyframes fk-led{0%,100%{opacity:1}50%{opacity:.3}}
.${CLS}.inst.inst *,.${CLS}.inst.inst *::before,.${CLS} .inst.inst,.${CLS} .inst.inst *,.${CLS} .inst.inst *::before{transition:none}
`;
  /* 四幅设备线描，viewBox 282×190。.d 的描边会「画出来」，.f 的填充随后浮现。 */
  const ART = [
    () => `<rect class="sf d" x="52" y="32" width="176" height="124" rx="10"/>
<rect class="st d dm" x="64" y="42" width="152" height="104" rx="4"/>
<rect class="st d dm" x="78" y="58" width="74" height="46" rx="3"/>
<path class="gf f" d="M106 72l16 9-16 9z"/>
<path class="st d dm" d="M78 118h60M78 132h44"/>
<rect class="sf d" x="168" y="58" width="68" height="124" rx="10"/>
<rect class="st d dm" x="176" y="68" width="52" height="100" rx="4"/>
<path class="st d gd" d="M192 176h20"/>
<rect class="gl f" x="184" y="78" width="10" height="10" rx="2"/>
<path class="st d" d="M200 78h10v10h-10zM216 78h10v10h-10zM184 94h10v10h-10zM200 94h10v10h-10zM216 94h10v10h-10z"/>
<path class="st d dm" d="M184 118h36M184 130h26M184 142h32"/>`,
    () => `<rect class="sf d" x="66" y="30" width="150" height="100" rx="6"/>
<rect class="st d dm" x="76" y="38" width="130" height="84" rx="3"/>
<path class="sf d" d="M36 134h210l12 14H24z"/>
<path class="st d dm" d="M124 141h34"/>
<rect class="st d" x="96" y="54" width="64" height="46" rx="3"/>
<path class="st d gd" d="M96 64h64"/>
<path class="st d dm" d="M106 76h40M106 86h28"/>
<path class="gf f" d="M170 96v18l4-4 3 7 4-2-3-7h6z"/>`,
    () => `<rect class="sf d" x="42" y="28" width="198" height="134" rx="8"/>
<path class="st d" d="M42 58h198"/>
<circle class="gf f" cx="60" cy="43" r="3.5"/><circle class="wf f" cx="74" cy="43" r="3.5"/><circle class="wf f" cx="88" cy="43" r="3.5"/>
<rect class="st d" x="104" y="35" width="124" height="16" rx="8"/>
<path class="st d gd" d="M114 43h52"/>
<rect class="st d" x="58" y="74" width="76" height="70" rx="3"/>
<path class="st d" d="M150 82h72M150 100h56M150 118h66"/>
<rect class="gl f" x="150" y="130" width="44" height="14" rx="7"/>`,
    () => `<path class="st d" d="M66 78C50 78 48 58 64 54C62 40 84 34 92 44C100 30 124 36 122 52C138 52 140 78 124 78Z"/>
<path class="st d dm" d="M96 78v37h46"/>
<rect class="sf d" x="142" y="70" width="110" height="26" rx="3"/>
<rect class="sf d" x="142" y="102" width="110" height="26" rx="3"/>
<rect class="sf d" x="142" y="134" width="110" height="26" rx="3"/>
<circle class="gf f led" cx="156" cy="83" r="3.5"/><circle class="wf f" cx="168" cy="83" r="3.5"/>
<circle class="gf f led" cx="156" cy="115" r="3.5"/><circle class="wf f" cx="168" cy="115" r="3.5"/>
<circle class="gf f led" cx="156" cy="147" r="3.5"/><circle class="wf f" cx="168" cy="147" r="3.5"/>
<path class="st d dm" d="M212 78h26M212 83h26M212 88h26M212 110h26M212 115h26M212 120h26M212 142h26M212 147h26M212 152h26"/>`
  ];
  function ensureStyle() {
    if (document.getElementById('viz-' + NAME)) return;
    const s = document.createElement('style'); s.id = 'viz-' + NAME; s.textContent = CSS; document.head.appendChild(s);
  }
  window.VIZ = window.VIZ || {};
  window.VIZ[NAME] = {
    mount(el, ctx) {
      ensureStyle(); el.classList.add(CLS);
      const page = (ctx && ctx.page) || {}, rows = page.rows || [], pick = typeof page.mark === 'number' ? page.mark : 2;
      const fmt = ctx && ctx.deck && ctx.deck.fmt ? ctx.deck.fmt : (s) => String(s == null ? '' : s);
      el.innerHTML = `<div class="fk-row">${rows.slice(0, 4).map((r, i) => `<div class="fk-card" data-i="${i}"><div class="fk-art"><svg viewBox="0 0 282 190" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${ART[i] ? ART[i]() : ''}</svg></div><div class="fk-where">${fmt(r[0])}</div><div class="fk-name">${fmt(r[1])}</div><div class="fk-eg">${fmt(r[2])}</div></div>`).join('')}</div><div class="fk-note">不用装，一个文件，发个链接就能开</div>`;
      const cards = [].slice.call(el.querySelectorAll('.fk-card')), row = el.querySelector('.fk-row'), note = el.querySelector('.fk-note');
      cards.forEach((c) => c.querySelectorAll('.d').forEach((p, i) => {
        let L = 400; try { L = p.getTotalLength(); } catch (e) { }
        p.style.setProperty('--L', String(Math.ceil(L) + 2)); p.style.setProperty('--d', (i * .06).toFixed(2) + 's');
      }));
      function light(i, instant) {
        const c = cards[i]; if (!c || c.classList.contains('on')) return;
        if (instant) { c.classList.add('inst', 'on'); void c.offsetWidth; c.classList.remove('inst'); return; }
        c.classList.add('inst', 'pre'); void c.offsetWidth;          // 先把描边退回起点，再一笔画出来
        c.classList.remove('inst', 'pre'); c.classList.add('on');
      }
      function placeNote() { const c = cards[pick]; if (!c) return; note.style.left = (c.offsetLeft + c.offsetWidth / 2) + 'px'; }
      function focus(instant) {
        for (let i = 0; i < cards.length; i++) light(i, true);
        if (instant) el.classList.add('inst');
        placeNote(); row.classList.add('focus'); if (cards[pick]) cards[pick].classList.add('pick'); note.classList.add('show');
        if (instant) { void el.offsetWidth; el.classList.remove('inst'); }
      }
      return {
        step(v, instant) { if (v >= 1 && v <= 4) light(v - 1, !!instant); else if (v === 5) focus(!!instant); },
        destroy() { },
        resize() { if (row.classList.contains('focus')) placeNote(); }
      };
    }
  };
})();
