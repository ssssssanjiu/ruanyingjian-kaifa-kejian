/* 路线图组件：「Demo → 四站 → 产品」。P04（大包装）、P16（软件总结）、P26（全课总结）共用，保证三处长得一样。
   用法：容器里放 Route.html(opts)，容器宽 1440、高 330（可以整体 scale）。
   opts（都是状态号，写 null 表示一开始就有 / 永远不发生）：
     draw:  [d0..d4]  五段路什么时候描边长出来（d0 是 Demo→第 1 站，d4 是第 4 站→产品）
     show:  [a1..a4]  四站什么时候出现
     lit:   [l1..l4]  四站什么时候亮（变黄）
     cases: [c1..c4]  每站下面的案例名什么时候出现；整个参数省略 = 不显示案例
     end:   e         终点「产品」框什么时候亮（变黄）
     mini:  m         小地图模式：从第 m 个状态起只画线和圆点（缩到页面底部当小地图时用）。
                      站名、案例、两头「Demo」「产品」的字都淡出；四站的圆点缩小、去掉数字；两头换成两个小圆点。
                      亮着的站、亮着的终点是黄点，没亮的是线色的点。往回翻到 m 之前，站名和两头的字回来。
                      写 true = 一直是小地图；省略 = 不用（现有调用的样子不变）。
                      位置和缩放还是页面自己管（比如 P16 S2 缩到 .62、P26 S1 缩到 .5），页面里原来藏站名的写法可以删掉。
                      页面自己改了 .rt-dot 的 transition 的，要带上 scale，不然切小地图时圆点会跳一下（P26 现在就是只写了 background-color）。
                      页面自己盖在站点上的东西（比如 P16 的 .lt 黄点）不归 Route 管，用小地图时要一起收掉，或者改用 lit。
                      例：Route.html({ draw: [0, 0, 0, 99, 99], mini: 2 })   // S0、S1 是完整路线，S2 起是小地图
   配色跟着所在页的主题走，不用传参数：
     paper / yellow 页：纸面配色（黑线；白点黑边，亮起黄底加硬投影；Demo 黑底黄字；产品框白底黑边，亮起黄底加硬投影）。
     ink 页：黑底配色（纸白线；黑点纸白边，亮起黄点；Demo 黄框黄字；产品框纸白边，亮起黄底）。
     ink 页里，路线垫在黄底或纸底上的时候（比如 P04 S3 整屏变黄）：给路线外面的容器加 class rt-lt，换回纸面配色。
   生成的元素都带 data-in / data-at，由引擎按状态切换。
   元素顺序和以前一样（svg、Demo、四站、产品），小地图的两个端点 .rt-e 加在最后，不影响页面里按 nth-child 写的选择器。
   另外导出几样数据给页面自己的动效用（不改路线的样子）：Route.path 整条线的 d（一笔画完），Route.frac 每个节点在线上的位置（0–1，按弧长），Route.ends 两头的坐标。
   P03 S4 / P04 的小光点就是沿 Route.path 跑的（CSS offset-path），到站的时刻按 Route.frac 算。 */
(() => {
  const ST = [
    { x: 330, y: 112, name: '建立认知', cases: 'Vibe Coding · 软件 · 三个部分' },
    { x: 650, y: 206, name: '先改开源作品', cases: '江湖有拍' },
    { x: 970, y: 112, name: '从 0 做出电脑和手机产品', cases: '键盘试音盒 1.0 / 2.0 · 手机钢琴 · 桌宠 · 手机吉他' },
    { x: 1290, y: 206, name: '看懂、上手并玩转智能硬件', cases: 'Moji 2 上手 · 控电脑 · 给宠物换形象 · 闪光灯' },
  ];
  const A = { x: 60, y: 160 }, B = { x: 1384, y: 160 };
  const seg = (p, q) => { const mx = (p.x + q.x) / 2; return `M${p.x} ${p.y} C ${mx} ${p.y}, ${mx} ${q.y}, ${q.x} ${q.y}`; };
  const at = (v, cls) => (v == null ? '' : ` data-at="${v}:${cls}"`);
  const din = (v) => (v == null ? '' : ` data-in="${v}"`);
  function html(o = {}) {
    const draw = o.draw || [], show = o.show || [], lit = o.lit || [], cases = o.cases, end = o.end, mini = o.mini;
    const pts = [A, ...ST, B];
    let svg = `<svg class="rt-svg" viewBox="0 0 1440 330" width="1440" height="330" aria-hidden="true">`;
    for (let k = 0; k < 5; k++) {
      const d = seg(pts[k], pts[k + 1]);
      svg += `<path class="rt-base" d="${d}"/><path class="rt-seg draw"${din(draw[k])} style="--i:${k}" pathLength="1" d="${d}"/>`;
    }
    svg += `</svg>`;
    let h = `<div class="rt${mini === true ? ' mini' : ''}"${typeof mini === 'number' ? at(mini, 'mini') : ''}>${svg}<div class="rt-a">Demo</div>`;
    ST.forEach((s, k) => {
      const up = s.y < 160;
      h += `<div class="rt-st${up ? ' up' : ''}"${din(show[k])}${at(lit[k], 'lit')} style="left:${s.x}px;top:${s.y}px;--i:${k}">` +
        `<i class="rt-dot">${k + 1}</i><b class="rt-n">${s.name}</b>` +
        (cases ? `<span class="rt-c"${din(cases[k])} style="--i:${k + 1}">${s.cases}</span>` : '') + `</div>`;
    });
    h += `<div class="rt-b"${at(end, 'lit')}>产品</div>`;
    h += `<i class="rt-e rt-ea" style="left:${A.x}px;top:${A.y}px"></i><i class="rt-e rt-eb"${at(end, 'lit')} style="left:${B.x}px;top:${B.y}px"></i></div>`;
    return h;
  }
  const css = `
/* 配色：下面一条规则是纸面配色（默认，paper / yellow 页），再下面一条是 ink 页的。
   ink 页里垫在黄底、纸底上的那一块（外层容器加 .rt-lt）用回纸面配色，字色也写死成黄底上的深色。 */
.rt, .t-ink .rt-lt .rt { --rt-ln: var(--blk); --rt-base: rgba(11, 11, 13, .22); --rt-face: #fff; --rt-num: var(--blk); --rt-sh: var(--blk); --rt-lit-bd: var(--blk); --rt-a-fg: var(--yel); --rt-a-ring: transparent; --rt-b-face: #fff; --rt-b-bd: var(--blk); --rt-b-fg: var(--blk); }
.t-ink .rt { --rt-ln: var(--paper); --rt-base: rgba(244, 242, 236, .3); --rt-face: var(--blk); --rt-num: var(--paper); --rt-sh: transparent; --rt-lit-bd: var(--yel); --rt-a-fg: var(--yel); --rt-a-ring: var(--yel); --rt-b-face: var(--blk); --rt-b-bd: var(--paper); --rt-b-fg: var(--paper); }
.t-ink .rt-lt .rt { --rt-n: rgba(11, 11, 13, .62); --rt-n-on: var(--blk); --rt-c: rgba(11, 11, 13, .62); --rt-c-on: rgba(11, 11, 13, .82); }
.rt { position: relative; width: 1440px; height: 330px; }
.rt-svg { position: absolute; inset: 0; overflow: visible; }
.rt-base { fill: none; stroke: var(--rt-base); stroke-width: 3; stroke-dasharray: 2 10; stroke-linecap: round; }
.rt-seg { fill: none; stroke: var(--rt-ln); stroke-width: 4; stroke-linecap: round; }
.rt-a { position: absolute; left: 0; top: 160px; transform: translate(-20%, -50%); padding: 10px 18px 8px; border-radius: 10px; background: var(--blk); color: var(--rt-a-fg); box-shadow: inset 0 0 0 1.5px var(--rt-a-ring); font: 400 28px/1 var(--k-disp); letter-spacing: .02em; transition: opacity .24s; }
.rt-b { position: absolute; left: 1384px; top: 160px; transform: translate(-10%, -50%); white-space: nowrap; padding: 14px 26px; border-radius: 16px; border: 2px solid var(--rt-b-bd); background: var(--rt-b-face); font-size: 30px; font-weight: 700; color: var(--rt-b-fg); box-shadow: 0 0 0 var(--rt-sh); transition: opacity .36s, scale .36s var(--ez-out), background-color .3s, box-shadow .36s var(--ez-out); }
.rt-b.lit { background: var(--yel); border-color: var(--rt-lit-bd); color: var(--blk); box-shadow: 6px 6px 0 var(--rt-sh); scale: 1.08; }
.rt-st { position: absolute; width: 0; height: 0; }
.rt-dot { position: absolute; left: -22px; top: -22px; width: 44px; height: 44px; border-radius: 50%; border: 2px solid var(--rt-ln); background: var(--rt-face); color: var(--rt-num); font: 400 22px/42px var(--k-disp); text-align: center; font-style: normal; box-shadow: 0 0 0 var(--rt-sh); transition: background .36s, box-shadow .36s var(--ez-out), scale .36s var(--ez-out), color .2s; }
.rt-st.lit .rt-dot { background: var(--yel); border-color: var(--rt-lit-bd); color: var(--blk); box-shadow: 3px 3px 0 var(--rt-sh); }
.rt-n { position: absolute; left: 0; top: 34px; transform: translateX(-50%); white-space: nowrap; font-size: 26px; font-weight: 600; color: var(--rt-n, var(--mute)); transition: color .36s, opacity .24s; }
.rt-st.up .rt-n { top: auto; bottom: 34px; }
.rt-st.lit .rt-n { color: var(--rt-n-on, var(--fg)); }
.rt-c { position: absolute; left: 0; top: 74px; transform: translateX(-50%); width: 300px; text-align: center; font-size: 20px; line-height: 1.45; color: var(--rt-c, var(--mute)); }
.rt-st.up .rt-c { top: 34px; }
.rt-st.lit .rt-c { color: var(--rt-c-on, var(--fg-2)); }
/* 小地图模式（.rt.mini）：只留线和圆点。切换时立刻开始，不等页面自己排的错开延时（比如 P26 给「产品」排的 1220ms） */
.rt-e { position: absolute; width: 22px; height: 22px; margin: -11px 0 0 -11px; border-radius: 50%; background: var(--rt-ln); opacity: 0; scale: .3; pointer-events: none; transition: opacity .24s, scale .36s var(--ez-out), background-color .3s; }
.rt-eb { width: 30px; height: 30px; margin: -15px 0 0 -15px; }
.rt-eb.lit { background: var(--yel); box-shadow: 0 0 0 2px var(--rt-lit-bd); }
.rt.mini .rt-e { opacity: 1; scale: 1; }
.rt.mini .rt-e, .rt.mini .rt-a, .rt.mini .rt-b, .rt.mini .rt-n, .rt.mini .rt-c, .rt.mini .rt-dot { transition-delay: 0s !important; }
.rt.mini .rt-a, .rt.mini .rt-b, .rt.mini .rt-n, .rt.mini .rt-c { opacity: 0; }
.rt.mini .rt-dot { scale: .55; color: transparent; background: var(--rt-ln); box-shadow: none; }
.rt.mini .rt-st.lit .rt-dot { background: var(--yel); }
`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  /* 给页面自己加的动效用（比如 P03 S4 / P04 的小光点沿路线跑）：整条路线的 d（Demo → 四站 → 产品，一笔），
     和每个节点在整条线上的位置（按弧长算的 0–1：[Demo, 第 1–4 站, 产品]）。只是数据，不影响路线本身 */
  const pts = [A, ...ST, B];
  const path = pts.slice(1).reduce((d, q, k) => d + seg(pts[k], q).replace(/^M\S+ \S+ /, ' '), `M${A.x} ${A.y}`);
  const lens = pts.slice(1).map((q, k) => {
    const p = pts[k], mx = (p.x + q.x) / 2, P = [[p.x, p.y], [mx, p.y], [mx, q.y], [q.x, q.y]];
    let L = 0, x0 = p.x, y0 = p.y;
    for (let i = 1; i <= 96; i++) {
      const t = i / 96, u = 1 - t, b = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
      const x = b.reduce((a, w, j) => a + w * P[j][0], 0), y = b.reduce((a, w, j) => a + w * P[j][1], 0);
      L += Math.hypot(x - x0, y - y0); x0 = x; y0 = y;
    }
    return L;
  });
  const total = lens.reduce((a, b) => a + b, 0);
  const frac = [0]; lens.forEach((l, k) => frac.push(k === lens.length - 1 ? 1 : +((frac[k] * total + l) / total).toFixed(5)));
  window.Route = { html, stations: ST, ends: [A, B], path, frac };
})();
