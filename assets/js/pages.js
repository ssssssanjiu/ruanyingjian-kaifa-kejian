// 机器人后面的三页（结构和样式用参考课件）：进视口时加 .cp-on（动效交给 CSS）；三档点哪档展开哪档；
// 顶栏跟着当前页高亮、下划线滑过去；视频只在看得见时播。
// 全页只有 main.js 一个 rAF，这里不开循环，只用 IntersectionObserver 和事件；类名、属性只在变化时写，位置只在变化 / 尺寸变化时量。
const COURSE_URL = 'deck.html#p1'; // 「进入课件」跳到课件第 1 页

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const secs = $$('.cpb-sec');

// 1) 进场：页顶滚到视口 70% 处触发一次（第 2 页有 300vh 高，不按比例算）
const enter = new IntersectionObserver((es) => {
  for (const e of es) if (e.isIntersecting) { e.target.classList.add('cp-on'); enter.unobserve(e.target); }
}, { rootMargin: '0px 0px -30% 0px', threshold: 0 });
for (const s of secs) { if (reduce) s.classList.add('cp-on'); else enter.observe(s); }

// 2) 顶栏：视口中线落在哪页就亮哪个，下划线滑过去；在机器人那段都不亮
const links = $$('.tabs a'), bar = $('.tabs .bar');
let cur = null;
function placeBar() {
  const a = links.find((x) => x.dataset.sec === cur);
  if (!bar) return;
  if (!a) { bar.style.width = '0px'; return; }
  bar.style.width = a.offsetWidth + 'px';
  bar.style.transform = `translateX(${a.offsetLeft}px)`;
}
function setCur(id) {
  if (id === cur) return;
  cur = id;
  for (const a of links) a.classList.toggle('is-on', a.dataset.sec === id);
  placeBar();
}
const mid = new IntersectionObserver((es) => {
  for (const e of es) if (e.isIntersecting) setCur(e.target.id === 'cp-hero' ? '' : e.target.id);
}, { rootMargin: '-50% 0px -50% 0px' });
for (const s of [$('#cp-hero'), ...secs]) if (s) mid.observe(s);
window.addEventListener('resize', placeBar);

// 3) 三档规划：往下滚依次展开（视口中线进到第几段就开第几档）；点收起来的那条，滚到它那一段
const tiers = $$('.cpb .nd-tier');
function openTier(k) {
  tiers.forEach((t, i) => {
    const on = i === k;
    if (t.classList.contains('is-on') === on) return;
    t.classList.toggle('is-on', on);
    $('.fold', t).setAttribute('aria-expanded', String(on));
  });
  syncVideos();
}
const segs = $$('.cpb-seg'), plan = $('#cp-plan');
const segIO = new IntersectionObserver((es) => {
  for (const e of es) if (e.isIntersecting) openTier(+e.target.dataset.k);
}, { rootMargin: '-50% 0px -50% 0px' });
for (const s of segs) segIO.observe(s);
tiers.forEach((t, i) => $('.fold', t).addEventListener('click', () => {
  if (!plan || !segs.length || getComputedStyle(segs[0]).display === 'none') { openTier(i); return; } // 窄屏：三档本来就全展开
  const top = plan.getBoundingClientRect().top + window.scrollY;
  const span = (plan.offsetHeight - window.innerHeight) / 3;
  window.scrollTo({ top: Math.round(top + span * i + 4), behavior: reduce ? 'auto' : 'smooth' });
}));

// 4) 课后再展开：四个玩法，点哪个换视频下面那句话
const dcap = $('.cpb .dcap'), dcapB = dcap && $('b', dcap);
let capT = 0;
for (const b of $$('.cpb .dlist button')) {
  b.addEventListener('click', () => {
    if (b.getAttribute('aria-pressed') === 'true') return;
    for (const o of $$('.cpb .dlist button')) o.setAttribute('aria-pressed', String(o === b));
    if (!dcapB) return;
    dcap.classList.add('cp-swap');
    clearTimeout(capT);
    capT = setTimeout(() => { dcapB.textContent = b.dataset.cap; dcap.classList.remove('cp-swap'); }, 200);
  });
}

// 5) 视频：在视口里、所在那档是展开的，才播；否则暂停
const vids = $$('.cpb video');
const seen = new Map();
function syncVideos() {
  for (const v of vids) {
    const tier = v.closest('.nd-tier');
    const want = !reduce && seen.get(v) && (!tier || tier.classList.contains('is-on'));
    if (want && v.paused) v.play().catch(() => {});
    else if (!want && !v.paused) v.pause();
  }
}
const look = new IntersectionObserver((es) => { for (const e of es) seen.set(e.target, e.isIntersecting); syncVideos(); }, { threshold: 0.2 });
for (const v of vids) look.observe(v);

// 6) 进入课件
const cta = $('#cp-cta');
if (cta) {
  if (COURSE_URL) cta.href = COURSE_URL;
  else cta.addEventListener('click', (e) => e.preventDefault());
}
