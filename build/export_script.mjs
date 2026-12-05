// 把课件数据（data/deck.js 的上屏内容 + data/notes.js 的讲师备注）导出成一份 markdown 上屏稿。
// 用法：node build/export_script.mjs [输出文件]   默认写到 ~/Desktop/课程优化建议_vibecoding软硬件/课程内容稿_上屏稿v7.md
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const load = (f) => { const w = {}; new Function('window', readFileSync(resolve(ROOT, f), 'utf8'))(w); return w; };
const D = load('data/deck.js').DECK, NOTES = load('data/notes.js').NOTES || {};
const out = process.argv[2] || resolve(homedir(), 'Desktop/课程优化建议_vibecoding软硬件/课程内容稿_上屏稿v7.md');

const clean = (s) => String(s == null ? '' : s).replace(/\[\[(.+?)\]\]/g, '**$1**').replace(/\{\{(.+?)\}\}/g, '**$1**');
const li = (arr) => (arr || []).map((x) => `- ${clean(x)}`).join('\n');
const table = (cols, rows) => { const c = cols && cols.length ? cols : rows[0].map(() => ''); return `| ${c.map(clean).join(' | ')} |\n|${c.map(() => '---').join('|')}|\n${rows.map((r) => `| ${r.map(clean).join(' | ')} |`).join('\n')}`; };
const kv = (rows) => rows.map((r) => `- **${clean(r[0])}**　${clean(r[1])}`).join('\n');
const media = (m) => { if (!m || typeof m !== 'object') return ''; const src = m.iframe || m.video || m.img || (m.imgs || []).join('、'); return `右边样机（${m.kind === 'phone' ? '手机' : '电脑'}）：${src}${m.more ? '；还有：' + m.more.map((x) => `${x.label} ${x.video || x.img || ''}`).join('、') : ''}`; };

let md = `# 《软硬件开发》· 上屏稿（第七版）\n\n由课件数据自动导出（${new Date().toISOString().slice(0, 10)}）：每页先列页面上真正显示的内容（已按「字要少」精简），再附完整的讲师备注（课件里按 N 显示）。共 ${D.modules.reduce((n, m) => n + m.sections.reduce((k, s) => k + s.pages.length, 0), 0)} 页，${D.modules.length} 个模块。改字请改 \`data/deck.js\`（页面）和 \`data/notes.js\`（备注），再重新导出。\n\n`;
for (const m of D.modules) {
  md += `---\n\n## 模块${m.no}　${m.name}\n\n`;
  for (const s of m.sections) for (const p of s.pages) {
    md += `### 第 ${p.no} 页　${clean(p.title)}${p.short ? `　（目录短名：${p.short}）` : ''}\n\n`;
    const parts = [];
    if (p.type === 'chapter') parts.push(`章节页。一句话：${clean(p.line)}${p.diagram === 'chain' ? '。配图：输入 → 转换 → 运算 → 通信 → 输出 一条路' : ''}`);
    if (p.lead) parts.push(clean(p.lead));
    if (p.teachLead) parts.push(clean(p.teachLead));
    if (p.bullets) parts.push(li(p.bullets));
    if (p.teach) parts.push('先讲：\n' + li(p.teach));
    if (p.cols || p.rows) parts.push(table(p.cols, p.rows));
    if (p.layers) parts.push(p.layers.map((L) => `**${L.name}**（${L.sub}）\n${L.items.map((it) => `- ${clean(it[0])}：${clean(it[1])}`).join('\n')}`).join('\n\n'));
    if (p.doLead) parts.push('再做：' + clean(p.doLead));
    if (p.prompt) parts.push('对 Codex 说：\n' + (Array.isArray(p.prompt) ? p.prompt : [p.prompt]).map((x) => `> ${clean(x)}`).join('\n'));
    if (p.chat) { const c = p.chat; if (c.ask) parts.push('Codex 反问：\n' + li(c.ask)); if (c.plan) parts.push('三个方案：\n' + li(c.plan) + (Number.isInteger(c.pick) ? `\n（选第 ${c.pick + 1} 个）` : '')); if (c.reply) parts.push(`Codex：${clean(c.reply)}${c.file ? `　文件：${c.file}` : ''}${c.src ? `　（真产品：${c.src}）` : ''}`); }
    if (p.doSteps) parts.push('再做：' + p.doSteps.map(clean).join(' → '));
    if (p.step1) parts.push(`**01 先对齐**\n${p.step1.prompt ? (Array.isArray(p.step1.prompt) ? p.step1.prompt : [p.step1.prompt]).map((x) => `> ${clean(x)}`).join('\n') : clean(p.step1.text)}\n\n**02 跑起来**\n${li(p.step2)}\n\n**03 一层层测**\n- 跑得通：${p.step3.run.map(clean).join('；')}\n- 看着舒服：${p.step3.look.map(clean).join('；')}\n- 细节：${p.step3.detail.map(clean).join('；')}\n\n**04 上线互测**\n${li(p.step4)}`);
    if (p.newThing) parts.push(`助教口头说：这次新东西只有一个——${clean(p.newThing)}`);
    if (p.effect) parts.push(`效果：${clean(p.effect)}`);
    if (p.media) parts.push(media(p.media));
    if (p.items) parts.push('对号入座：\n' + kv(p.items) + (p.tail ? '\n' + kv(p.tail) : '') + (p.close ? `\n- **${p.close[0]}**　${clean(p.close[1])}` : ''));
    if (p.steps) parts.push(kv(p.steps));
    if (p.lines) parts.push(li(p.lines));
    if (p.storyEnd) parts.push(`亮点跑完：${clean(p.storyEnd)}`);
    if (p.tiers) parts.push(p.tiers.map((t) => `- ${t[0]}：${t[1]}`).join('\n') + (p.mode ? `\n记分板：${p.mode === 'order' ? '做完一组点一组，按先后排' : '填 AI 打的分，自动排'}` : ''));
    if (p.video) parts.push(`整页视频：${p.video}${p.caption ? '　' + clean(p.caption) : ''}`);
    if (p.topic) parts.push('题目：\n' + li(p.topic) + '\n\n要求：\n' + kv(p.req) + '\n\n交付：\n' + kv(p.deliver) + (p.goal ? `\n\n目标：${clean(p.goal)}` : '') + (p.pending ? `\n${clean(p.pending)}` : ''));
    if (p.web) parts.push(`四步：${(D.steps4 || []).join(' → ')}\n\n它是：${clean(p.web.what)}，${clean(p.web.file)}；${clean(p.web.a)} → ${clean(p.web.b)} → ${clean(p.web.c)}；${clean(p.web.online)}`);
    if (p.after) parts.push(li(p.after));
    if (p.extra) parts.push(`**${clean(p.extra.title)}**　${clean(p.extra.text)}`);
    if (p.result) parts.push(`做完会看到：${clean(p.result)}`);
    if (p.note) parts.push(`注：${clean(p.note)}`);
    if (p.viz) parts.push(`可视化：${p.viz}${p.model ? ' + ' + p.model + ' 三维' : ''}`);
    md += parts.filter(Boolean).join('\n\n') + '\n\n';
    const n = NOTES[String(p.no)]; if (n) md += `> **讲师备注**　${String(Array.isArray(n) ? n.join('\n') : n).trim().replace(/\n+/g, '\n> ')}\n\n`;
  }
}
writeFileSync(out, md); console.log('写到', out, md.length, '字符');
