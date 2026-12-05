/* softwhat：第 2 页「软件是什么」。规矩 + 材料 → 机器；v=2 机器下面托出硬件；v=3 外面套上「产品」盒、里面冒出几个小软件。
   容器 .vz-side 640×540，纯 SVG。步骤由 deck 的 step(v, instant) 驱动，v 和左边三条正文一一对应。 */
(function () {
  'use strict';
  const NAME = 'softwhat', CLS = 'vz-' + NAME;
  const CSS = `
.${CLS} svg{display:block;width:640px;height:540px}
.${CLS} text{font-family:var(--k-cjk);font-size:22px;fill:#bdb7aa}
.${CLS} .t-lab{font-weight:600;fill:#f5c400;text-anchor:middle}
.${CLS} .t-lab.start{text-anchor:start}
.${CLS} .t-big{font-size:26px;font-weight:600;fill:#f5c400;text-anchor:middle}
.${CLS} .t-cap{fill:#7d786e;text-anchor:end}
.${CLS} .t-plus{font-size:34px;fill:#7d786e;text-anchor:middle;font-family:var(--k-latin)}
.${CLS} .t-say{font-weight:600;fill:#ffd84a;text-anchor:middle}
.${CLS} .t-tab{font-weight:700;fill:#0d0c0a;text-anchor:middle}
.${CLS} .t-mini{font-size:18px;fill:#bdb7aa;text-anchor:middle}
.${CLS} .s-line{stroke:#bdb7aa;stroke-width:2.5;stroke-linecap:round;fill:none}
.${CLS} .s-gold{stroke:#f5c400}
.${CLS} .s-dim{stroke:#3a362f}
.${CLS} .card{fill:#15130f;stroke:#bdb7aa;stroke-width:2.5}
.${CLS} .card.back{fill:#0d0c0a;stroke:#3a362f}
.${CLS} .blk{fill:#15130f;stroke:#bdb7aa;stroke-width:2.5}
.${CLS} .blk.g{fill:rgba(245,196,0,.16);stroke:#f5c400}
.${CLS} .arr{fill:none;stroke:#bdb7aa;stroke-width:2.5;stroke-linecap:round;stroke-dasharray:var(--L);stroke-dashoffset:var(--L);transition:stroke-dashoffset .7s var(--ease) .25s}
.${CLS} .ah{fill:#bdb7aa;opacity:0;transition:opacity .25s var(--ease) .85s}
.${CLS} .bezel{fill:#15130f;stroke:#f3efe6;stroke-width:2.5}
.${CLS} .screen{fill:#0d0c0a;stroke:#3a362f;stroke-width:2}
.${CLS} .neck{fill:#1d1a15;stroke:#3a362f;stroke-width:2}
.${CLS} .base{stroke:#bdb7aa;stroke-width:3;stroke-linecap:round}
.${CLS} .sg{fill:rgba(245,196,0,.16);stroke:#f5c400;stroke-width:2.5}
.${CLS} .chip{fill:#1d1a15;stroke:#f5c400;stroke-width:2.5}
.${CLS} .die{fill:#0d0c0a;stroke:#3a362f;stroke-width:2}
.${CLS} .pin{stroke:#bdb7aa;stroke-width:2.5;stroke-linecap:round}
.${CLS} .notch{fill:#f5c400}
.${CLS} .pbox{fill:none;stroke:#f5c400;stroke-width:2.5;stroke-dasharray:var(--L);stroke-dashoffset:var(--L);transition:stroke-dashoffset .8s var(--ease)}
.${CLS} .tab rect{fill:#f5c400}
.${CLS} .mini rect{fill:#15130f;stroke:#bdb7aa;stroke-width:2}
.${CLS} .mv{transition:opacity .6s var(--ease),transform .6s var(--ease)}
.${CLS} .g1{opacity:.22}
.${CLS} .rules,.${CLS} .mats{transform:translateY(12px)}
.${CLS} .mach{transform:translateY(10px)}
.${CLS} .soft{transform-box:fill-box;transform-origin:center;transform:scale(.85);opacity:0}
.${CLS} .g2,.${CLS} .g3{opacity:0}
.${CLS} .hw{transform:translateY(16px)}
.${CLS} .say{opacity:0;transition:opacity .5s var(--ease) .35s,filter .5s var(--ease) .35s}
.${CLS} .tab{opacity:0;transform-box:fill-box;transform-origin:center;transform:scale(.8);transition:opacity .4s var(--ease) .55s,transform .5s var(--ease) .55s}
.${CLS} .mini{opacity:0;transform:translateY(8px);transition:opacity .45s var(--ease) var(--d),transform .55s var(--ease) var(--d)}
.${CLS}:is([data-v="1"],[data-v="2"],[data-v="3"]) .g1{opacity:1}
.${CLS}:is([data-v="1"],[data-v="2"],[data-v="3"]) :is(.rules,.mats,.mach){transform:none}
.${CLS}:is([data-v="1"],[data-v="2"],[data-v="3"]) .soft{transform:none;opacity:1;transition-delay:.45s}
.${CLS}:is([data-v="1"],[data-v="2"],[data-v="3"]) .arr{stroke-dashoffset:0}
.${CLS}:is([data-v="1"],[data-v="2"],[data-v="3"]) .ah{opacity:1}
.${CLS}:is([data-v="2"],[data-v="3"]) .g2{opacity:1}
.${CLS}:is([data-v="2"],[data-v="3"]) .hw{transform:none}
.${CLS}:is([data-v="2"],[data-v="3"]) .say{opacity:1;filter:drop-shadow(0 0 10px rgba(245,196,0,.55))}
.${CLS}[data-v="3"] .g3{opacity:1}
.${CLS}[data-v="3"] .pbox{stroke-dashoffset:0}
.${CLS}[data-v="3"] .tab{opacity:1;transform:none}
.${CLS}[data-v="3"] .mini{opacity:1;transform:none}
.${CLS}.inst.inst *{transition:none}
`;
  const mini = (x, y, d) => `<g class="mini" style="--d:${d}s"><rect x="${x}" y="${y}" width="60" height="38" rx="5"/><text class="t-mini" x="${x + 30}" y="${y + 25}">软件</text></g>`;
  const SVG = () => `<svg viewBox="0 0 640 540" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <g class="g1 mv">
    <g class="rules mv">
      <rect class="card back" x="60" y="50" width="150" height="104" rx="6"/>
      <rect class="card back" x="52" y="58" width="150" height="104" rx="6"/>
      <rect class="card" x="44" y="66" width="150" height="104" rx="6"/>
      <path class="s-line s-gold" d="M62 90h56"/>
      <path class="s-line" d="M62 110h108M62 128h94M62 146h102"/>
      <text class="t-big" x="128" y="214">规矩</text>
    </g>
    <text class="t-plus" x="128" y="272">+</text>
    <g class="mats mv">
      <rect class="blk" x="86" y="304" width="70" height="44" rx="4"/>
      <circle class="blk g" cx="188" cy="326" r="18"/>
      <rect class="blk" x="58" y="354" width="62" height="44" rx="4"/>
      <rect class="blk g" x="128" y="354" width="86" height="44" rx="4"/>
      <rect class="blk" x="40" y="404" width="78" height="44" rx="4"/>
      <rect class="blk" x="126" y="404" width="58" height="44" rx="4"/>
      <rect class="blk" x="192" y="404" width="44" height="44" rx="4"/>
      <path class="s-line s-dim" d="M100 326h42M72 376h34M58 426h42M144 426h22"/>
      <text class="t-big" x="138" y="488">材料</text>
    </g>
    <path class="arr" d="M212 128C272 128 268 192 326 192"/>
    <path class="ah" d="M330 192l-13-7v14z"/>
    <path class="arr" d="M216 372C274 372 270 216 326 216"/>
    <path class="ah" d="M330 216l-13-7v14z"/>
    <g class="mach mv">
      <text class="t-cap" x="546" y="106">机器</text>
      <rect class="bezel" x="334" y="120" width="212" height="146" rx="8"/>
      <rect class="screen" x="346" y="132" width="188" height="106" rx="4"/>
      <rect class="neck" x="428" y="266" width="24" height="24"/>
      <path class="base" d="M392 298h96"/>
      <g class="soft mv">
        <rect class="sg" x="398" y="146" width="84" height="54" rx="6"/>
        <path class="s-line s-gold" d="M412 162h32"/>
        <path class="s-line" d="M412 175h56M412 187h46"/>
        <text class="t-lab" x="440" y="228">软件</text>
      </g>
    </g>
  </g>
  <g class="g2 mv">
    <g class="hw mv">
      <path class="pin" d="M338 326h14M338 340h14M338 354h14M338 368h14M528 326h14M528 340h14M528 354h14M528 368h14"/>
      <rect class="chip" x="352" y="312" width="176" height="70" rx="6"/>
      <rect class="die" x="368" y="326" width="144" height="42" rx="3"/>
      <circle class="notch" cx="379" cy="337" r="3"/>
      <text class="t-lab start" x="390" y="355">硬件</text>
      <path class="s-line s-dim" d="M456 338h40M456 348h28M456 358h36"/>
    </g>
    <text class="t-say say" x="440" y="426"></text>
  </g>
  <g class="g3 mv">
    <rect class="pbox" x="296" y="52" width="336" height="470" rx="10"/>
    <g class="tab"><rect x="312" y="36" width="76" height="34" rx="4"/><text class="t-tab" x="350" y="61">产品</text></g>
    ${mini(558, 124, .45)}${mini(558, 176, .55)}${mini(558, 228, .65)}${mini(372, 452, .75)}${mini(444, 452, .85)}
  </g>
</svg>`;
  function ensureStyle() {
    if (document.getElementById('viz-' + NAME)) return;
    const s = document.createElement('style'); s.id = 'viz-' + NAME; s.textContent = CSS; document.head.appendChild(s);
  }
  window.VIZ = window.VIZ || {};
  window.VIZ[NAME] = {
    mount(el) {
      ensureStyle(); el.classList.add(CLS); el.innerHTML = SVG(); el.dataset.v = '0';
      el.querySelectorAll('.arr, .pbox').forEach((p) => { let L = 600; try { L = p.getTotalLength(); } catch (e) { } p.style.setProperty('--L', String(Math.ceil(L) + 2)); });
      function apply(v, instant) {
        if (instant) { el.classList.add('inst'); el.dataset.v = String(v); void el.offsetWidth; el.classList.remove('inst'); }
        else el.dataset.v = String(v);
      }
      return {
        step(v, instant) { if (v >= 1 && v <= 3) apply(v, !!instant); },
        destroy() { },
        resize() { }
      };
    }
  };
})();
