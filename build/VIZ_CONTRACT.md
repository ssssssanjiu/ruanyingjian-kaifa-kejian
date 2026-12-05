# 可视化模块约定（给并行开发的人看，开工前通读）

2026-11-29 更新：编钟案例删了、案例顺序调了，现在共 39 页（2026-11-29 又加了第 21 页项目备选、第 37 页 Moji 玩法），页码按下表；模块读 ctx.page，不受影响。另外用户明确要求：页面上字要少，图是主角，模块里不要再加整句说明。

课件是纯静态网页：`deck.html` 加载 `data/deck.js`（内容）和 `assets/js/deck.js`（渲染）。画布固定 1600×900 CSS 像素，再整体缩放到窗口，所以模块里一切尺寸按 CSS 像素写死就行，不用管窗口大小。黑底、米白字、一个金色。

## 1. 文件与注册

- 每个模块一个文件：`assets/js/viz/<name>.js`。普通脚本，不是 ES module，不能 import，不能依赖任何库（没有 three.js，没有网络请求，没有字体文件）。双击 `deck.html`（`file://`）也必须能跑。
- 文件结尾注册：
  ```js
  window.VIZ = window.VIZ || {};
  window.VIZ.<name> = { mount(el, ctx) { /* 画 */ return { step(v, instant) {}, destroy() {}, resize() {} }; } };
  ```
- `mount(el, ctx)` 在那一页渲染后被调用。`el` 是容器（`position:relative; overflow:hidden`，尺寸见第 2 节，`el.clientWidth/Height` 可读）。`ctx = { page, name, deck }`，`page` 就是 `data/deck.js` 里那一页的对象（`title / bullets / rows / cols / chat / doSteps / mode …` 都在），`deck` 是 `window.DeckAPI`（有 `fmt(s)` 把 `[[x]]` 变金色标记、`【占位】` 变小标签，`esc(s)` 转义）。
- 返回的 handle：
  - `step(v, instant)`：课件每显现一步调用一次。`v` 是这页的步骤号，和正文条目一一对应：正文第 1 条出现时 `v=1`，第 2 条 `v=2`……（表格页按行；`vizOnly` 页由模块自己承担 1..vizSteps 这几步；`vizFrom` 表示模块的步从几开始）。`instant=true` 表示一次显示全部（截图、往回翻），此时不要做动画，直接到终态。同一个 v 不会调两次，但 v 可能跳着来（比如先 1、2，翻回来再 1..7 instant）。
  - `destroy()`：翻页时调用，必须清掉 rAF、setTimeout/Interval、事件监听、AudioContext、ResizeObserver。
  - `resize()`：窗口变化时调用，可选。
- 元素的 class 名也别用课件全局样式表里已有的名字（`.tb .bl .st .rv .vz .tag .prompt .result .after .store .th .cap .lines .story .end .tier .kv .chk .ck .lay .what .tick .arrows .extra .media`……凡是 `assets/css/deck.css` 里出现过的都算）：全局规则会直接命中你的元素，哪怕你的选择器都带了前缀。2026-11-29 就撞过一次：API 窗口模块的牌子 `rect.tb` 被 `.tb { width: 100% }` 拉成一条横穿画面的带子。拿不准就统一加自己的前缀，比如 `aw-tile`。
- 图里的字要少：用户明确要求「图里面也不要太多字」。标签、路名、一个短词可以，整句说明、和正文重复的话不要（2026-11-29 已把分三类 / 通信 / 硬件是什么 / 转换 / 软件是什么几个模块里重复的句子删掉）。
- 样式自己带：`mount` 时往 `document.head` 插一个 `<style id="viz-<name>">`（已存在就不插），所有选择器都以 `.vz-<name>` 开头（给 `el` 加这个 class），不碰全局样式，不用 `!important`。
- **不许改** `assets/js/deck.js`、`assets/css/*.css`、`data/deck.js`、`deck.html`、`index.html`、别人的模块文件。需要改数据、改容器尺寸、改渲染，写进你的汇报 `asks` 里，由统筹的人改。

## 2. 每个模块在哪页、多大（CSS 像素）

| 模块 | 页 | 容器 class | 大小 | 这页的数据 |
|---|---|---|---|---|
| softwhat | 2 软件是什么 | .vz-side | 640×540 | page.bullets（3 条） |
| fourkinds | 3 软件分四种 | .vz-full | 1408×450 | page.cols / rows（4 行）/ mark=2（第三行要高亮），vizSteps=4：v=1..4 亮四张卡，v=5 时正文「这一关你做的都是第三种」出现，模块把第三张（Web 应用）再突出 |
| layers5 | 4 软件分五层 | .vz-stack | 440×560 | page.rows（5 行：层名、管什么、一个词），v=1..5 对应五层逐层亮，v=6 是正文总结 |
| layers5 | 12 收名词 | .vz-stack-wide | 720×540 | page.rows（5 行：「前端页面（样子）」、在试音盒里是什么），vizFrom=2，vizSteps=5：v=2..6 亮五层，后两层文字含「还没有」要灰一点 |
| ~~chapterart~~ | 章节页 | — | — | 2026-11-29 已弃用并删除：用户不要插画和大数字，章节页定稿为「小号模块号 + 标题 + 右边本模块路线图」，由 deck.js 直接渲染 |
| codexchat | 7 第一步 | .vz-do | 约 800×430 | page.prompt（学员要说的话，`【】` 里是要换的词），page.doLead，page.chat = { ask:[AI 反问两句], plan:[三个方案], pick: 1 } |
| codexchat | 8 第二步 | .vz-do | 约 800×430 | page.prompt（一句），page.chat = { reply, file: '桌面键盘试音盒.html', preview: 'piano' } |
| publishflow | 10 第四步 | .vz-do | 约 800×430 | page.doSteps（4 步） |
| roundboard | 17 第一轮 / 22 第二轮 | .vz-board | 1408×440 | page.mode = 'order' / 'score'，page.tiers |
| apiwindow | 15 API 怎么接入 | .vz-full | 1408×450 | page.rows（3 行：API 是什么 / 钥匙是什么 / 钥匙放哪，各有「说人话」和「在 2.0 里」两列），vizSteps=3 |
| petstack | 20 桌宠技术点 | .vz-side | 640×540 | page.bullets（3 条：技术栈 / 文件包 / 部署） |
| twosides | 24 一体两面 | .vz-hero | 整页 1408×约 640（模块按容器把 640×540 的画整体放大居中） | page.bullets（1 条），vizHero + vizSteps=1，正文不显示，v=1 两半点亮 |
| hwparts | 28 硬件是什么 | .vz-side | 640×540 | page.bullets（3 条） |
| threekinds | 29 硬件分三类 | .vz-full | 1408×450 | page.rows（3 行：类型 / 长什么样 / 程序怎么进去 / 例子），vizSteps=3，之后 v=4、5 是正文两条 |
| inputs | 31 输入 | .vz-side | 640×540 | page.bullets（4 条：麦克风 / 按键 / 传感器 / 总结） |
| sampling | 32 转换 | .vz-side | 640×540 | page.bullets（5 条） |
| comm3 | 34 通信 | .vz-side | 640×540 | page.rows（3 行：USB / 蓝牙 / WiFi），v=1..3 对应，v=4 是正文「先看路由器」 |
| outputs | 35 输出 | .vz-side | 640×540 | page.bullets（4 条：灯 / 屏幕 / 喇叭 / 总结） |

`.vz-do` 的宽度是「再做」那一栏，第一次 step 到「再做」出现时才有宽度（之前是 0 宽），所以布局要在 `step` 时或用 ResizeObserver 再算一次，别只在 mount 时量。

## 3. 视觉规矩（黑底白字 + 一个金色；高级、克制、看得清）

- 颜色只用 `assets/css/tokens.css` 里的：底 `#0d0c0a`，卡片 `#15130f` / `#1d1a15`，线 `#2a2722` / `#3a362f`，正文 `#f3efe6`，次要 `#bdb7aa`，辅助 `#7d786e`，强调金 `#f5c400`（高亮 `#ffd84a`，淡金底 `rgba(245,196,0,.16)`），「对 / 过」绿 `#7cd992`，「错 / 惩罚 / 警示」橙红 `#ff6a3d`。别的颜色不要（真实截图除外）。
- 字：中文 `var(--k-cjk)`，大数字 `var(--k-disp)`（Anton）。模块里最小 18px；说明文字 22–26px；大标签 28px+。投屏在教室后排也要看清，宁大勿小。
- 线条 2–3px，圆角 4–8px；可以用一点金色发光（SVG filter / box-shadow），不要多重阴影、不要彩色渐变。
- 动效只在 `step(v)` 时发生（出现、点亮、移过去），每次 0.4–0.8s，缓动 `cubic-bezier(.16,1,.3,1)`；闲置时最多一个很慢的循环（呼吸、流动），不要满屏乱动；`instant` 时不动画。
- 和左边正文对得上：第 n 条正文出现，模块亮第 n 样，之前亮过的留着（变成次要色），还没到的灰着（透明度 .25 左右）或不出现。
- 交互可以有（悬停、点击、拖滑杆、点按钮），但不是必须。要声音的，`AudioContext` 只能在用户点击后创建，并给一个关掉的办法。键盘：空格、方向键、PageUp/Down 是翻页用的，模块只能在自己的 `input/button` 上响应键盘，不要在 `window` 上抢这些键。
- 文案用页面数据里的原话，不自己发明知识点；非要加说明，用「说人话」的口吻，中文，短。
- 参考气质（可用 Read 看）：`/tmp/kj_refs/cqnu_steps.webp`（一行一行出现 + 右边设备样机 + 结果标签）、`/tmp/kj_refs/tool_map.webp`（黑底金色节点星图 + 说明卡）、现状 `/tmp/kj_refs/deck_p7_now.png`、`/tmp/kj_refs/deck_p13_now.png`。

## 4. 怎么自测（必须做）

在项目根目录 `/Users/eve/Desktop/软硬件开发_课件`：

```
node build/shot.mjs /tmp/你的目录 34 34@1 34@3
```
得到 `p34.png`（全显示 `?all`）、`p34_s1.png`（只显示到第 1 步）、`p34_s3.png`。`q:` 形式能拍任意参数，例如 `"q:?all&slot&pull=1#p13@14000"`（@ 后面是等待毫秒）。拍完用 Read 看图。工具会把页面 JS 报错打印成 ⚠，有报错必须修。多个人可以同时跑，不打架。

检查清单：容器里没溢出、没被裁；没有小于 18px 的字；步骤和正文对得上；全显示和分步两种状态都好看；翻走再翻回来不报错、不重复叠加；`file://` 直接打开能跑（没用 fetch / module）；`destroy` 清干净（翻页后 console 不再有它的输出）。
