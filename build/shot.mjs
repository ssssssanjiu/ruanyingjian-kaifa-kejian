// 自查截图：开一个无头 Chrome，按真实时间等页面动完再拍（三维页面也能拍）。多个人同时跑也不打架（端口按进程号分）。
// 用法：node build/shot.mjs 输出目录 [目标 ...]，不给目标就 39 页全拍。目标可以是：
//   12            第 12 页，全部显示（?all）
//   12@2          第 12 页，只显示前 2 步（?step=2）
//   slot / slotdone / hour / landing
//   q:?all&slot&pull=2#p13@16000   任意 deck.html 的参数和页码，@ 后面是等待毫秒
//   "js:名字|?all#p16|2200|document.querySelector('.dev-zoom').click()|900"   打开页面等 2200ms，跑一段 JS（点按钮），再等 900ms 拍
import { writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { spawn } from 'node:child_process';
const [out = '/tmp/kj_shots', ...targets] = process.argv.slice(2); mkdirSync(out, { recursive: true });
const PORT = 9400 + (process.pid % 300), SPORT = 8800 + (process.pid % 300), B = `http://127.0.0.1:${SPORT}`, PROF = `/tmp/kj_chrome_${process.pid}`;
const CH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const srv = spawn('python3', ['build/serve.py', String(SPORT)], { stdio: 'ignore' });
const chrome = spawn(CH, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROF}`, '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--hide-scrollbars', '--no-first-run', '--autoplay-policy=no-user-gesture-required', '--window-size=1760,1000', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const bye = (code) => { try { chrome.kill(); } catch (e) { } try { srv.kill(); } catch (e) { } try { rmSync(PROF, { recursive: true, force: true }); } catch (e) { } process.exit(code); };
let page; for (let i = 0; i < 50 && !page; i++) { await sleep(300); try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); page = l.find((p) => p.type === 'page'); } catch (e) { } }
if (!page) { console.error('Chrome 没起来'); bye(1); }
const ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map();
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m.result || m.error); pend.delete(m.id); } };
const send = (method, params) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
await send('Page.enable'); await send('Runtime.enable');
const errors = [];
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); });
async function shot(name, url, wait, w = 1760, h = 1000, full = false, expr = '', wait2 = 0) {
  await send('Page.navigate', { url: 'about:blank' }); await sleep(150); errors.length = 0;
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url }); await sleep(wait);
  if (expr) { await send('Runtime.evaluate', { expression: expr, awaitPromise: true, userGesture: true }); await sleep(wait2 || 800); }   // 先在页面里跑一段 JS（比如点一下按钮）再拍
  let clip;
  if (full) {
    await send('Runtime.evaluate', { expression: "document.querySelectorAll('.rv').forEach((e) => e.classList.add('in'))" }); await sleep(600);
    const lm = await send('Page.getLayoutMetrics'); const H = Math.ceil(lm.cssContentSize.height);
    clip = { x: 0, y: 0, width: w, height: H, scale: 1 };
  }
  const r = await send('Page.captureScreenshot', clip ? { format: 'png', clip, captureBeyondViewport: true } : { format: 'png' });
  if (!r || !r.data) { console.error('没拍到', name, r); return; }
  writeFileSync(`${out}/${name}.png`, Buffer.from(r.data, 'base64'));
  console.log('拍了', name, errors.length ? '  ⚠ 页面报错：' + errors.map((x) => String(x).split('\n')[0]).join(' | ') : '');
}
const T = targets.length ? targets : Array.from({ length: 39 }, (_, i) => String(i + 1));
for (const t of T) {
  let m;
  if (t === 'slot') await shot('slot', `${B}/deck.html?all&slot#p13`, 8000);
  else if (t === 'slotdone') await shot('slotdone', `${B}/deck.html?all&slot&pull#p13`, 16000);
  else if (t === 'hour') await shot('hour', `${B}/deck.html?all&hour#p10`, 2500);
  else if (t === 'landing') await shot('landing', `${B}/index.html`, 2500, 1600, 1000, true);
  else if ((m = /^u:([^|]+)\|([^|]+)\|(\d+)(?:\|(\d+)\|(\d+))?$/.exec(t))) await shot(m[1], m[2], +m[3], +(m[4] || 1760), +(m[5] || 1000));   // u:名字|完整URL|等待|宽|高
  else if ((m = /^js:([^|]+)\|([^|]*)\|(\d+)\|(.*)\|(\d+)$/.exec(t))) await shot(m[1], `${B}/deck.html${m[2]}`, +m[3], 1760, 1000, false, m[4], +m[5]);
  else if ((m = /^q:(.*?)(?:@(\d+))?$/.exec(t))) await shot('q_' + m[1].replace(/[^\w]+/g, '_').slice(0, 60), `${B}/deck.html${m[1]}`, +(m[2] || 12000));
  else if ((m = /^(\d+)@(\d+)$/.exec(t))) await shot(`p${m[1]}_s${m[2]}`, `${B}/deck.html?step=${m[2]}#p${m[1]}`, 2200);
  else await shot(`p${t}`, `${B}/deck.html?all#p${t}`, /^(1|5|15|25|29)$/.test(t) ? 3200 : 2200);
}
ws.close(); bye(0);
