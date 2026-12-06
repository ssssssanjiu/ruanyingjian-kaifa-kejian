/* 离线预缓存：注册根目录的 sw.js，首页和课件都引用这一份。
   - 只在线上 https 生效；本机预览（localhost）和直接双击打开（file://）都不缓存，免得改了文件看到旧的。
     本机想试：网址后面加 ?sw=1。
   - 第一次打开：后台把图片、视频、页面文件都下到浏览器里，左下角小签显示进度；下完小签自己收起。
     下好以后翻页、放视频都从本机读，不等网络，断网也能讲。上课前在讲课用的电脑上打开一遍，等小签说「已全部缓存」就行。
   - 发了新版：刚打开、还没开始翻页时自动换成新版（会自己刷新一次）；讲到一半不换，小签提示「刷新后生效」。 */
(() => {
  if (!('serviceWorker' in navigator)) return;
  const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const force = /[?&]sw=1(&|$)/.test(location.search);
  if (!(location.protocol === 'https:' && !local) && !(local && force)) return;

  const sw = navigator.serviceWorker;
  const hadController = !!sw.controller;
  const t0 = Date.now();
  let touched = false, swapping = false, reloading = false;
  const touch = () => { touched = true; };
  addEventListener('keydown', touch, { once: true, capture: true });
  addEventListener('pointerdown', touch, { once: true, capture: true });
  const canSwap = () => !touched && Date.now() - t0 < 10000;

  let pill = null, hideT = 0;
  function show(text, done) {
    if (!pill) {
      const st = document.createElement('style');
      st.textContent = `
.kj-cache { position: fixed; left: 16px; bottom: 16px; z-index: 2147483000; padding: 7px 14px 7px 28px; border-radius: 999px;
  background: rgba(11, 11, 13, .88); color: #F4F2EC; border: 1px solid rgba(244, 242, 236, .18);
  font: 500 13px/1.3 "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif; letter-spacing: .02em;
  opacity: 0; transform: translateY(8px); transition: opacity .3s, transform .3s; pointer-events: none; }
.kj-cache::before { content: ''; position: absolute; left: 12px; top: 50%; width: 8px; height: 8px; margin-top: -4px; border-radius: 50%; background: #F5C400; animation: kjPulse .9s ease-in-out infinite alternate; }
.kj-cache.done::before { animation: none; }
.kj-cache.on { opacity: 1; transform: none; }
@keyframes kjPulse { to { opacity: .25; } }`;
      document.head.appendChild(st);
      pill = document.createElement('div');
      pill.className = 'kj-cache';
      pill.setAttribute('role', 'status');
      document.body.appendChild(pill);
    }
    pill.textContent = text;
    pill.classList.toggle('done', !!done);
    pill.classList.add('on');
    clearTimeout(hideT);
    if (done) hideT = setTimeout(() => pill.classList.remove('on'), 3000);
  }

  let started = false, complete = false;
  sw.addEventListener('message', (e) => {
    const d = e.data || {};
    if (d.type !== 'kj-cache' || !d.total) return;
    if (d.done < d.total) { started = true; show(`正在缓存课件素材 ${d.done} / ${d.total}`); return; }
    complete = !d.failed;
    if (d.failed) show(`有 ${d.failed} 个文件没缓存上，刷新页面会接着补`);
    else if (started) show('课件素材已全部缓存，断网也能放', true);
  });
  sw.addEventListener('controllerchange', () => {
    if (swapping && hadController && !reloading) { reloading = true; location.reload(); }
  });

  function swap(w) {
    if (!hadController || !w) return;
    if (canSwap()) { swapping = true; w.postMessage({ type: 'kj-skip' }); } else show('课件有新版本，刷新后生效', true);
  }

  sw.register('sw.js').then((reg) => {
    if (reg.waiting) swap(reg.waiting);
    reg.addEventListener('updatefound', () => {
      const w = reg.installing;
      if (w) w.addEventListener('statechange', () => { if (w.state === 'installed' && sw.controller) swap(w); });
    });
    return sw.ready;
  }).then((reg) => {
    const ping = () => { if (!complete && reg.active) reg.active.postMessage({ type: 'kj-fill' }); };
    ping();
    // 浏览器可能中途把后台停掉：没下完就隔一会儿再叫它接着下
    const iv = setInterval(() => { if (complete) clearInterval(iv); else ping(); }, 60000);
  }).catch(() => {});
})();
