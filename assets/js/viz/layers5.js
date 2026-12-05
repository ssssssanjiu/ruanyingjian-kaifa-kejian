/* layers5：五层叠成一个等距视角的薄板堆，从上到下：前端页面、交互、功能、数据、权限，每层旁边一个标签。
   第 4 页（page 没有 bullets1）：容器 .vz-stack 440×560，标签 = rows[i][2] 大字 28px + rows[i][0] 小字 18px。
   第 14 页（page 有 bullets1）：容器 .vz-stack-wide 720×540，标签 = rows[i][0]（含括号的层名）+ rows[i][1]，含「还没有」的层灰一点、虚线边。
   v 从 page.vizFrom（没有就是 1）开始逐层点亮：点亮的那层抬起一点、金色；之前亮过的米白；没到的灰。再往后一步（总结）五层一起米白。 */
(function () {
  'use strict';
  const NAME = 'layers5', CLS = 'vz-' + NAME;
  const CSS = `
.${CLS}{font-family:var(--k-cjk)}
.${CLS} svg{position:absolute;left:0;top:0;display:block;overflow:visible}
.${CLS} .ly{opacity:.3;transition:transform .6s var(--ease),opacity .6s var(--ease),filter .6s var(--ease)}
.${CLS} .ly path{stroke-width:2;stroke-linejoin:round;transition:fill .6s var(--ease),stroke .6s var(--ease)}
.${CLS} .ly .top{fill:#1d1a15;stroke:#3a362f}
.${CLS} .ly .lf{fill:#15130f;stroke:#3a362f}
.${CLS} .ly .rt{fill:#0d0c0a;stroke:#3a362f}
.${CLS} .ly .ld{fill:none;stroke:#3a362f}
.${CLS} .ly.hov{transform:translateY(-5px)}
.${CLS} .ly.was{opacity:1}
.${CLS} .ly.was .top{stroke:#bdb7aa}
.${CLS} .ly.was .lf,.${CLS} .ly.was .rt,.${CLS} .ly.was .ld{stroke:#bdb7aa}
.${CLS} .ly.on{opacity:1;transform:translateY(-10px);filter:drop-shadow(0 0 14px rgba(245,196,0,.45))}
.${CLS} .ly.on .top{stroke:#f5c400;fill:rgba(245,196,0,.16)}
.${CLS} .ly.on .lf,.${CLS} .ly.on .rt{stroke:#f5c400;fill:#1d1a15}
.${CLS} .ly.on .ld{stroke:#f5c400}
.${CLS} .ly.nil path{stroke-dasharray:7 6}
.${CLS} .ly.nil.was .top,.${CLS} .ly.nil.was .lf,.${CLS} .ly.nil.was .rt,.${CLS} .ly.nil.was .ld{stroke:#7d786e}
.${CLS} .ly.nil.on{opacity:.85}
.${CLS} .ax{font-size:18px;fill:#7d786e;text-anchor:middle;font-family:var(--k-cjk)}
.${CLS} .lab{position:absolute;transform:translateY(-50%);opacity:.4;transition:opacity .6s var(--ease),transform .6s var(--ease)}
.${CLS} .lab .n{display:inline-block;margin-right:10px;font-family:var(--k-disp);font-style:normal;font-size:18px;letter-spacing:.06em;color:#7d786e;vertical-align:baseline;transition:color .6s var(--ease)}
.${CLS} .lab b{font-size:28px;line-height:1.2;font-weight:700;color:#bdb7aa;transition:color .6s var(--ease)}
.${CLS} .lab small{display:block;font-size:18px;line-height:1.3;color:#7d786e;margin-top:4px;transition:color .6s var(--ease)}
.${CLS}.wide .lab b{font-size:26px}
.${CLS}.wide .lab small{font-size:22px;line-height:1.35;margin-top:6px}
.${CLS} .lab.was{opacity:1}
.${CLS} .lab.was b{color:#f3efe6}
.${CLS} .lab.was small{color:#bdb7aa}
.${CLS} .lab.on{opacity:1;transform:translateY(calc(-50% - 10px))}
.${CLS} .lab.on .n,.${CLS} .lab.on b{color:#f5c400}
.${CLS} .lab.on small{color:#f3efe6}
.${CLS} .lab.nil.was b{color:#bdb7aa}
.${CLS} .lab.nil.was small{color:#7d786e}
.${CLS} .lab.nil.on b{color:#ffd84a}
.${CLS} .lab.nil.on small{color:#bdb7aa}
.${CLS}.inst.inst *{transition:none}
`;
  function slab(cx, cy, W, H, t) {
    const top = `M${cx} ${cy - H / 2}L${cx + W / 2} ${cy}L${cx} ${cy + H / 2}L${cx - W / 2} ${cy}Z`;
    const lf = `M${cx - W / 2} ${cy}L${cx} ${cy + H / 2}L${cx} ${cy + H / 2 + t}L${cx - W / 2} ${cy + t}Z`;
    const rt = `M${cx} ${cy + H / 2}L${cx + W / 2} ${cy}L${cx + W / 2} ${cy + t}L${cx} ${cy + H / 2 + t}Z`;
    return `<path class="lf" d="${lf}"/><path class="rt" d="${rt}"/><path class="top" d="${top}"/><path class="ld" d="M${cx + W / 2} ${cy}h18"/>`;
  }
  function ensureStyle() {
    if (document.getElementById('viz-' + NAME)) return;
    const s = document.createElement('style'); s.id = 'viz-' + NAME; s.textContent = CSS; document.head.appendChild(s);
  }
  window.VIZ = window.VIZ || {};
  window.VIZ[NAME] = {
    mount(el, ctx) {
      ensureStyle(); el.classList.add(CLS);
      const page = (ctx && ctx.page) || {}, rows = (page.rows || []).slice(0, 5), from = page.vizFrom || 1;
      const fmt = ctx && ctx.deck && ctx.deck.fmt ? ctx.deck.fmt : (s) => String(s == null ? '' : s);
      const wide = !!(page.wide || page.bullets1); if (wide) el.classList.add('wide');
      const Wd = wide ? 720 : 440, Hd = wide ? 540 : 560, W = wide ? 240 : 220, H = W / 2, t = 14, s = wide ? 86 : 82;
      const total = 4 * s + H + t, y0 = Math.round((Hd - total) / 2 + H / 2) + 4, cx = (wide ? 24 : 20) + W / 2;
      const ys = rows.map((_, i) => y0 + i * s);
      const labLeft = cx + W / 2 + 26, labW = Wd - labLeft - 4;
      const nil = (r) => r.join(' ').indexOf('还没有') >= 0;
      // 画的顺序从下到上，上面的板子压住下面的
      const svgBody = rows.map((r, i) => `<g class="ly${nil(r) ? ' nil' : ''}" data-i="${i}">${slab(cx, ys[i], W, H, t)}</g>`).reverse().join('');
      const axis = wide ? '' : `<text class="ax" x="${cx}" y="${ys[0] - H / 2 - 20}">外</text><text class="ax" x="${cx}" y="${ys[4] + H / 2 + t + 30}">内</text>`;
      const labs = rows.map((r, i) => {
        const big = wide ? r[0] : r[2], small = wide ? r[1] : r[0];
        return `<div class="lab${nil(r) ? ' nil' : ''}" data-i="${i}" style="left:${labLeft}px;top:${ys[i]}px;width:${labW}px"><i class="n">${String(i + 1).padStart(2, '0')}</i><b>${fmt(big)}</b><small>${fmt(small)}</small></div>`;
      }).join('');
      el.innerHTML = `<svg viewBox="0 0 ${Wd} ${Hd}" width="${Wd}" height="${Hd}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${axis}${svgBody}</svg>${labs}`;
      const G = [], L = [];
      el.querySelectorAll('.ly').forEach((g) => { G[+g.dataset.i] = g; });
      el.querySelectorAll('.lab').forEach((d) => { L[+d.dataset.i] = d; });
      function setState(k, instant) {       // k = 0..4 点亮第 k 层；k = 5 全部米白
        if (instant) el.classList.add('inst');
        rows.forEach((_, i) => {
          const on = i === k, was = k === 5 || i < k;
          G[i].classList.toggle('on', on); G[i].classList.toggle('was', was);
          L[i].classList.toggle('on', on); L[i].classList.toggle('was', was);
        });
        if (instant) { void el.offsetWidth; el.classList.remove('inst'); }
      }
      // 悬停：标签或板子悬停时那层抬一点
      const subs = [];
      rows.forEach((_, i) => [G[i], L[i]].forEach((n) => {
        const on = () => { if (!G[i].classList.contains('on')) G[i].classList.add('hov'); }, off = () => G[i].classList.remove('hov');
        n.addEventListener('mouseenter', on); n.addEventListener('mouseleave', off); subs.push([n, on, off]);
      }));
      return {
        step(v, instant) { const k = v - from; if (k >= 0 && k <= 5) setState(k, !!instant); },
        destroy() { subs.forEach(([n, on, off]) => { n.removeEventListener('mouseenter', on); n.removeEventListener('mouseleave', off); }); },
        resize() { }
      };
    }
  };
})();
