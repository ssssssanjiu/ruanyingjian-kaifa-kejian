/* 离线预缓存（service worker）。由 assets/v11/precache.js 注册，只在线上 https 生效。
   - 第一次打开：后台把下面 FILES 里的文件全部下到浏览器缓存（Cache Storage），之后翻页、放视频都从本机读，断网也能讲。
   - 每个文件按内容哈希存：发新版时只有改过的文件重新下载，没改的不动。
   - 这一份是模板：仓库里 FILES 是空的，什么也不缓存。部署时 build/make_sw.py 在部署包里把 VERSION、FILES 填好。 */
const VERSION = 'dev';
const FILES = [];

const CACHE = 'kj-files';
const BASE = new URL('./', self.location).href;
const BASE_PATH = new URL(BASE).pathname;
const HASH = Object.fromEntries(FILES);
const url = (p) => new URL(p, BASE).href;
const key = (p) => url(p) + '?kjh=' + HASH[p];

// 第一次装：马上接管。以后的新版本：等页面说可以了再换（页面只在刚打开、还没开始讲的时候换，免得讲到一半新旧文件混着用）
self.addEventListener('install', () => { if (!self.registration.active) self.skipWaiting(); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('message', (e) => {
  const t = e.data && e.data.type;
  if (t === 'kj-skip') self.skipWaiting();
  if (t === 'kj-fill') e.waitUntil(fill());
});

async function get(p) {
  const c = await caches.open(CACHE);
  const hit = await c.match(key(p));
  if (hit) return hit;
  const r = await fetch(url(p), { cache: 'reload' });
  if (r.status === 200) await c.put(key(p), r.clone());
  return r;
}

// 视频要按段读（Range）：从缓存里整份切出要的那一段
async function ranged(res, range) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  if (!m || (m[1] === '' && m[2] === '')) return res;
  const blob = await res.blob();
  const n = blob.size;
  let a, b;
  if (m[1] === '') { a = Math.max(0, n - Number(m[2])); b = n - 1; } else { a = Number(m[1]); b = m[2] === '' ? n - 1 : Math.min(Number(m[2]), n - 1); }
  if (a >= n || a > b) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${n}` } });
  const h = new Headers(res.headers);
  h.set('Content-Range', `bytes ${a}-${b}/${n}`);
  h.set('Content-Length', String(b - a + 1));
  h.set('Accept-Ranges', 'bytes');
  return new Response(blob.slice(a, b + 1), { status: 206, statusText: 'Partial Content', headers: h });
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(BASE)) return;
  let p;
  try { p = decodeURIComponent(new URL(req.url).pathname.slice(BASE_PATH.length)); } catch (err) { return; }
  if (p === '') p = 'index.html';
  if (!(p in HASH)) return;
  e.respondWith((async () => {
    try {
      const r = await get(p);
      const range = req.headers.get('range');
      return range && r.status === 200 ? ranged(r, range) : r;
    } catch (err) { return fetch(req); }
  })());
});

// 把缺的文件补齐（同时最多下 4 个），旧版本留下的文件删掉；进度发给页面
let filling = null;
function fill() { return filling || (filling = doFill().finally(() => { filling = null; })); }
async function doFill() {
  const total = FILES.length;
  const c = await caches.open(CACHE);
  const want = new Set(FILES.map(([p]) => key(p)));
  const have = new Set();
  for (const r of await c.keys()) { if (want.has(r.url)) have.add(r.url); else await c.delete(r); }
  const todo = FILES.filter(([p]) => !have.has(key(p))).map(([p]) => p);
  let done = total - todo.length, failed = 0, last = 0;
  const post = async (force) => {
    const now = Date.now();
    if (!force && now - last < 200) return;
    last = now;
    for (const cl of await self.clients.matchAll({ type: 'window', includeUncontrolled: true })) cl.postMessage({ type: 'kj-cache', version: VERSION, done, total, failed });
  };
  await post(true);
  let i = 0;
  const worker = async () => {
    while (i < todo.length) {
      const p = todo[i++];
      try { const r = await get(p); if (r.status !== 200) failed++; } catch (err) { failed++; }
      done++;
      post(false);
    }
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
  await post(true);
}
