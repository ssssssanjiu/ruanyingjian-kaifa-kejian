/* 自测：只在地址里带 ?walk= 时工作，平时什么都不做。
   deck.html?bare&walk=p07#p07.0   先一步步往前走完 P07 的每个状态，再一步步倒回 S0
   deck.html?bare&walk=all#p05.0   从 P05 走到最后一页，再倒回 P05
   走完把经过的状态和报错写进页面底部的 <pre id="__report">，build/console11.sh 会读出来。
   报错由 deck.html 顶部那段小脚本收集（window.__errs）。 */
(() => {
  const m = location.search.match(/[?&]walk=(\w+)/); if (!m) return;
  const target = m[1], log = [], E = window.__errs || [];
  const here = () => (Deck.cur ? Deck.cur.id + '.' + Deck.cur.s : '-');
  const report = () => {
    const pre = document.createElement('pre'); pre.id = '__report';
    pre.textContent = ['WALK ' + log.join(' '), ...E.map((e) => 'ERR ' + e), 'END'].join('\n');
    document.body.appendChild(pre);
  };
  let n = 0, back = false;
  const tick = () => {
    const c = Deck.cur; if (!c) return report();
    log.push(here());
    if (++n > 800) return report();
    if (!back) {
      const before = here(); Deck.next();
      const left = target !== 'all' && Deck.cur.id !== target;
      if (left) Deck.prev();
      if (left || here() === before) back = true;
    } else {
      const atStart = Deck.cur.s === 0 && (target === 'all' ? Deck.pages.indexOf(Deck.cur) === 0 : Deck.cur.id === target);
      if (atStart) return report();
      Deck.prev();
    }
    setTimeout(tick, 60);
  };
  addEventListener('load', () => setTimeout(tick, 300));
})();
