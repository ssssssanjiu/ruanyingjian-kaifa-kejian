# v11 课件写页规范

给做页的人（和 AI）看。`deck.html` 是 P05–P26。一页一个文件：`assets/v11/pages/pXX.js`。

## 0. 先读这些

1. 本文。
2. 内容稿：`~/Desktop/大冰的小屋_vibecoding开发/课程优化建议_vibecoding软硬件/课件内容稿_v11.md`。
   - 第 1 节是总规范，含 1.7 动效词汇。
   - 第 2 节是目录。
   - 再看你负责的那几页。
3. 范例页：`assets/v11/pages/p05.js`。它用了状态属性、FLIP、逐词出、灯箱和页内钩子。
4. 引擎：
   - `assets/v11/engine.css`：颜色、字号、动效类、通用部件。
   - `assets/v11/engine.js`：约 340 行，接口以它为准。
5. 共用组件：
   - `assets/v11/route.js`：路线图，P04、P16、P26 用。
   - `assets/v11/kit4.js`：四件套、线索栏、全家福流程图、App 图标，P16–P22 用。

## 1. 只改自己的文件

- 你只写自己负责的 `assets/v11/pages/pXX.js`，加上你新建的素材。
  - 新素材放 `assets/v11/img/pXX/`，或 `assets/cases/` 下面的新子目录。
- 不要改这些文件。缺什么，在最后的汇报里写明：
  - `engine.js`、`engine.css`、`deck.html`、`route.js`、`kit4.js`、`test.js`
  - 别人的页
  - `three.bundle.js` 和 `src/`
- 小工具函数写在自己的页文件里，包在 IIFE 里，不要污染全局。
- 不连外网，不用 CDN。只有内容稿点名的线上产品可以联网，比如 P15 的手机吉他，而且必须有离线退路。

## 2. 页文件骨架

```js
/* P07 怎么理解：一句话说清这页的状态安排 */
(() => {
  Deck.page({
    id: 'p07', mod: 1, short: '怎么理解', title: '怎么理解与工具选择', states: 7,
    chain: false,            // 和上一页「接龙」时写 true：从上一页翻进来只做 120ms 交叉淡化
    chapter: null,           // 模块第一页写 { no: '二', title: '软件是什么', sub: '摸不着的那一半' }
    html: `...`,
    css: `#p07 .x { ... }`,  // 选择器一律以 #p07 开头
    mount(root, api) {       // 可选。建页时调用一次，返回钩子
      return {
        on(s, o) {},         // 每次切到状态 s 都调。o = { instant, dir: 1 往前 / -1 往后 / 0, prev, pre }
        enter(s, o) {},      // 本页成为当前页
        leave() {},          // 离开本页：停掉声音、计时
        esc(s) {},           // 按 Esc：返回一个状态号就跳过去，比如关弹窗
        destroy() {},        // 页面被回收（离当前页超过 2 页）
      };
    },
  });
})();
```

- `id`、`short`、`title` 照内容稿：`short` 是标题后【】里的词，`title` 是标题。`mod`：P05–P07 写 1，P08–P16 写 2，P17–P26 写 3。
- `states` = 内容稿里 S0…Sn 的个数（n+1）。
- 章节页（P05、P08、P17）：S0 是引擎生成的章节画面。页头和 `.pg-b` 正文都带 `data-in="1"`，所以正文最早从 S1 开始出现。
- 页面内容放在 `.pg-b`（铺满画布，`position:absolute; inset:0`）里，自己用绝对定位排版。画布固定 1600×900，引擎负责整体缩放。

## 3. 状态怎么写（声明式，大部分页不用写 JS）

引擎在页根 `section#p07` 上维护：
- 累积 class：`s1 … sN`。到 S3 时有 `s1 s2 s3`，所以 `#p07.s3 .x {}` 表示「S3 及以后」。
- 精确状态：`data-s="3"`，也写在 `data-step` 上。只在 S3 生效：`#p07[data-s="3"] .x {}`。

元素属性：

| 写法 | 意思 |
|---|---|
| `data-in="k"` | s ≥ k 时出现（加 `.on`）。默认动效是「逐行出」：从下 24px 上移淡入，280ms |
| `data-in="0"` | 从上一页翻进来时，进页动画会播一遍 |
| `data-out="k"` | s ≥ k 时消失（加 `.off`，往上 16px 淡出） |
| `data-at="3:focus 5-6:dim"` | 状态在范围里就挂上这些 class，范围外摘掉。`5-6` 是闭区间，`3` 表示 3 及以后 |
| `class="swap" data-swap="k"` | 变字：`<span class="swap" data-swap="2"><b>旧</b><b>新</b></span>`。s ≥ k 换成新字，新字闪一次金光。不换行加 `wide` |
| `style="--i:2"` | 同一组错开：每个序号晚 90ms |
| `class="fl"` | 飞入归位（FLIP）。元素在各状态的位置和大小用 CSS 写死，比如 `#p07.s2 .card { left: 900px; width: 400px }`。引擎在切状态前后各量一次，播 520ms 的飞行。布局属性本身不要加 transition |
| `data-arc` | 飞行时走一条向上的浅弧线 |
| `data-dur="700"` | 改飞行时长 |

动效 class，和 `data-in` 一起用：
- `fx-fade` 只淡入。
- `fx-left`、`fx-right` 从左边或右边滑进来。
- `fx-down` 从上方落下。
- `fx-pop` 从 0.86 倍放大。
- `fx-zoom` 从 1.06 倍收回。
- `fx-stamp` 盖章：1.4 倍、转 6° 落下，220ms。
- `fx-flip` 翻入：父元素要加 `class="persp"`。
- SVG 描边生长：路径加 `class="draw" pathLength="1" data-in="k"`，600ms。

状态 class，配 `data-at` 用：
- `focus`：1.04 倍，配 `glow-ring` 出金色光晕。
- `dim`：降到 25%。
- `hide`：隐藏。
- `gold`：字变金。
- `strike`：划线。先挂 `strike`，到点再挂 `struck`，橙红线从左划到右。
- `glow-ring` 加 `lit`：亮起光晕。

## 4. 硬指标（别破）

1. **只动 opacity、translate、scale、rotate、transform 和 SVG 的 stroke-dashoffset。**
   - 不给 width、height、top、left、margin、filter、box-shadow 加过渡，也不用它们做动画。
   - 位置变化走 `.fl`，引擎会 FLIP。
   - 小元素（标签、胶囊、字）的颜色、背景色、边框色可以加过渡，用来做「变金」。大面积的不行。
2. **按键到画面开始动，不超过 10ms。**
   - `on()` 里同步改 class 或启动 WAAPI 动画，不 await，不用 setTimeout 等东西。
   - 一个状态里分几拍的动画，用 CSS 的 `transition-delay` 或 `animation-delay` 排，或者用 WAAPI 的 `delay`。
   - 不要用 setTimeout 链，否则「按一下就跳到终点」做不到。引擎每次换状态都会对本页动画调 `finish()`，有限次的 CSS 动画和 WAAPI 会直接跳到终点。
3. **循环动画**，比如光点一直转、呼吸，只在本页是当前页时跑：
   - CSS 写在 `#p07.cur ...` 下面，`.cur` 只在当前页的根上。
   - JS 逐帧用 `api.loop(fn)`，它返回停止函数，页面被回收时会自己停。
4. **每个状态都能倒回去。** 倒着走时，引擎直接把 class 换成上一个状态的。你的 `on(s, o)` 在 `o.dir < 0` 时也要把画面摆对，用 `o.instant` 判断要不要播动画。
5. 系统开了「减少动态效果」时，引擎把过渡压到 1ms。你的 JS 动画看 `api.reduced`，为真时直接摆到终点。
6. **一页只有一个主角动画。** 其他元素安静。光效和渐变都要很轻。

## 5. 版面

- 画布 1600×900。
  - 页头（v11.2）：左 72，y 28–124。左边 96px Anton 页码，标题 42px，副标题 22px，右边分步进度条。
  - 内容安全区：x 72–1528，y 160–860。
- 硬件页 P18–P21 顶部有线索栏 `Kit4.bar()`：y 150–198，内容从 y 224 开始。P17 的线索栏在 S5 才出现。
- 页码显示从 01 开始：P05 显示 01，P06 显示 02……内部 id 和 #p05 这种地址不变。
- 字号下限：
  - 正文 28px。
  - 表格 26px，P17 的表格不小于 30px。
  - 标签 20px。
  - 现成 class：`t-hero` 72、`t-xl` 56、`t-l` 40、`t-m` 32、`t-b` 28、`t-s` 24（次要句）、`t-lab` 20。
- 颜色只用 `engine.css` 里的变量。黑底金色一套：
  - 底 `--ink`；卡片 `--panel`、`--panel-2`；线 `--line`、`--line-2`。
  - 字 `--fg`；次要 `--fg-2`；更弱 `--mute`。
  - 金 `--gold`、`--gold-2`；对 `--ok`；错和辟谣 `--red`。
- 字体：
  - 中文 `--k-cjk`，默认就是。
  - 英文和数字 `--k-latin`，大号数字用 `t-num`（Anton）。
  - 代码 `--k-mono`。
- 现成部件：
  - 卡片：`.card`、`.card-2`。
  - 提示词卡：`.prompt`，金底黑字，`.pl` 是小标题。
  - 标签和数字：`.tag`、`.tag.g`、`.chip`、`.num`、`.goldbar`、`.tick`、`.cross`。
  - 表格：`.tbl`。
  - 样机：`.mock-desk`、`.mock-phone`、`.mock-phone.land`（里面放 `.scr`）、`.browser`（里面放 `.url > span`）。
  - 二维码底：`.qr`。
  - 图鉴版式：`.atlas-grid`、`.atlas-tag`。
  - 可点提示：`.pulse`。
- 图鉴版式（P18–P21）：黑底上画细金线（1.5px），配虚线网格、标注线和编号签，用金色圈出重点，用橙红叉辟谣。不用纸纹理，不换底色。
- 四件套（感知、计算、发声发光、程序）靠固定的图标和位置区分，不靠颜色：耳朵、芯片、喇叭、循环箭头。

## 6. 交互、媒体、接口

- 点空白处 = 下一步。点下面这些只触发它自己，不翻页：`a`、`button`、`input`、`textarea`、`select`、`label`、`video`、`iframe`、`canvas`、`[data-ix]`。
  - 自己做的可点 div 一定要加 `data-ix`。
  - 想让滚轮在某块区域里滚动、不翻页，给它加 `class="scroll"`。
- 灯箱：元素加 `data-zoom="图片路径"`，点开全屏，Esc 或点任意处关闭。视频再加 `data-zoom-video`。
- 视频：
  - 写 `<video data-src="…" controls playsinline preload="none">`。引擎只给当前页和下一页装 src，离开本页自动暂停。
  - 静音循环的背景视频：`<video data-src="…" data-autoplay muted loop playsinline>`。引擎进页播放，离页暂停。
  - 不要写 `autoplay` 属性。
- iframe：写 `<iframe data-src="…">`，前后一页时就开始加载。
  - 嵌自家的 HTML（比如 `assets/cases/piano.html`）时，焦点进了 iframe，课件就收不到 → 键。
  - 办法是在被嵌的文件里加这段转发：
    ```js
    addEventListener('keydown',e=>{const m={ArrowRight:'next',PageDown:'next',ArrowLeft:'prev',PageUp:'prev',Escape:'esc'}[e.key];if(m&&parent!==window)parent.postMessage({deck:m},'*')});
    ```
  - 被嵌文件如果是共用的（piano.html 好几页都会嵌），先看看是不是已经加过，加过就别重复加。
- 弹窗也算状态：用状态 class 控制弹层出现和收起。点小图标打开时，用 `api.set(s)` 跳到那个状态；`esc(s)` 返回关闭后的状态。
- `api`：
  - `api.set(s)`：跳到本页状态 s，前后都行。
  - `api.next()`、`api.prev()`、`api.go(n, s)`：跳到第 n 页的状态 s。
  - `api.isCur()`、`api.state()`。
  - `api.zoom(src, isVideo)`：开灯箱。
  - `api.qr(el, url, size, label)`：在 el 里画本地二维码，用 SVG，不连网。
  - ~~`api.hourglass`~~：沙漏已去掉（v11.1），不要用。
  - `api.flip(els, fn, dur)`：自己做 FLIP。先量 els，再执行 fn 改布局，然后飞过去。
  - `api.fly(el, from, { dur, arc })`：先把 el 摆到终点，它会从 from 的位置飞过来。from 可以是元素，也可以是矩形。用于「从 A 飞到 B」，比如名字从主控框飞进某一列。
  - `api.pos(el)`：取元素在画布里的坐标 `{x, y, w, h}`，按 1600×900 算。用来画两个元素之间的连线。
  - `api.loop(fn)`：逐帧函数，只在本页是当前页时跑。
  - `api.refresh()`：动态插入带 data-in 等属性的新元素后调一次。
  - `api.reduced`：系统是否开了「减少动态效果」。
- 二维码要扫的是给手机用的网址：线上地址，或者教室局域网地址。本地文件路径扫了没用。没有网址就放 `.ph` 占位，写「待给：xxx 的链接」。

## 7. 素材不全时

- 内容稿里标【待给】的素材，不要编造图片、截图或数据。
  - 先用占位：`<div class="ph" style="width:…;height:…">待给：2.0 的演示视频</div>`，尺寸和最后的素材一样。
  - 能用现有素材代替的，就用，旁边挂一个 `<span class="todo">待换</span>`。
- 标【待核】的文字照样上屏，后面挂 `<span class="todo">待核</span>`。
- 上屏文字照抄内容稿，不自己加句子。动效和画面细节，内容稿没写到的，你按第 4 节的硬指标和 1.7 动效词汇自己定。
- **只用内容稿 v11 点名的作品和素材。** 之前版本的项目和案例已经全部去掉，不上屏，也不拿来当占位。包括：
  - 旋律工作台（`assets/cases/piano2.jpg` 就是它，不是试音盒，不能用）、编钟、手势圣诞树、手势控声音。
  - 声迹定格：`assets/cases/hum_desk.mp4`、`hum_ios.mp4`。
  - `assets/cases/` 里的 `av.jpg`、`av2.jpg`、`blobopera.jpg`、`incredibox.jpg`、`slap.jpg`。
  - 不从桌面的 `案例素材` 文件夹拿东西。
- 现有素材，在 `软硬件开发_课件/` 下面：
  - `assets/v11/img/`：
    - `mit_cover.png`、`tweet_cn.png`、`meme.png`。
    - `three_parts_ref.png`、`local_vs_online.png`。
    - `exploded_phone.png`：手机爆炸图。
    - `icons/`：grokbot、codex、muse、suno、libtv，各 1024px。
  - `assets/cases/`：
    - `piano.html`：键盘试音盒 1.0，能弹。它的真截图在 `assets/v11/img/shots/piano_v1.jpg`，2400×1500。
    - `pet.mp4`：手机桌宠演示。
    - `chorus.mp4`：机器人合唱《天空之城》。
  - `assets/cases/jianghu/`：
    - `play.html`：江湖有拍离线版，约 12MB。
    - `arena.webp`：擂台图。
    - `docs/`：cover、remix-modes、arena-live、dancer-layers、dancer-live、audio-loop、family-01 到 04 的 png，宽 1440。
  - `assets/cases/moji/`：
    - `front`、`side`、`bottom`、`hero`、`family`、`surface`。
    - `pcb_photo`：主板实拍，1000×1000。
    - `pcb`：1400×861。
    - `screen_pcb`。
  - 三维：
    - `assets/js/three.bundle.js` 提供 `window.MojiBundle.mount(el)`：Moji 整机爆炸，接口见 `src/moji.js`，有 explode、spin、reset、destroy。
    - 还有 `window.BoardBundle.mount(el)`：ESP32 开发板，接口见 `src/board.js`。

## 8. 接龙和共用组件

- **接龙**：上一页最后一个状态，和下一页 S0 的画面完全一样。
  - 下一页写 `chain: true`，翻页时只有 120ms 交叉淡化。
  - 页头的标题会变，这没关系。其他东西的位置、大小、颜色都要一致。
- `Route.html(opts)`：路线图，在 1440×330 的框里。用法见 `route.js` 顶部注释。
- `Kit4`：用法见 `kit4.js` 顶部注释。
  - `Kit4.bar(o)`：线索栏，位置固定。
  - `Kit4.flow(o)`：全家福流程图，坐标固定。加 `final` class，就是 P19 最后一个画面，也是 P20 的 S0。
  - `Kit4.icon(k, size)`、`Kit4.app(size)`。
  - `Kit4.GROUPS`、`Kit4.NAMES`、`Kit4.GEO`：数据和坐标。
- 硬件串联的接龙链：P17 S5 → P18 S0 → … → P22 S0。坐标都以 kit4.js 为准，详见内容稿第 6.0 节。

## 9. 自测（每页必须做）

1. 拍某个状态，再用 Read 看图：
   ```
   build/shot11.sh p07.3 /tmp/p07_3.png 1500
   ```
   直接打开到这个状态，进场动画不播，循环动画照常跑。每个状态至少拍一张。
2. 走一遍所有状态，先往前再倒回，看有没有报错：
   ```
   build/console11.sh p07
   ```
   - 最后要有 `END`。
   - `ERR` 行要清零。`MISSING` 是文件路径写错了。
   - 别人的页还没写出来，不算报错。
3. 要看动画中间的样子，就把第 3 个参数调小，比如 `build/shot11.sh p07.3 /tmp/x.png 200`。也可以临时在 `on()` 里打日志。
4. 检查清单：
   - 每个状态和内容稿一致。
   - 不重叠，不溢出，不出安全区。
   - 字号够大。
   - 动画只动允许的属性。
   - 倒着走画面正确。
   - 可点的东西点了不翻页。
   - 灯箱能开能关。
   - 页面回收后没有残留的计时器和声音。

## 10. 汇报（做完最后回一段）

- 写了哪些文件。
- 每页的状态数，每个状态的样子，各一句话。
- 和内容稿不一样的地方，以及原因。
- 留下的占位（待给、待核）。
- 需要引擎或共用组件加的东西。
- `console11.sh` 的结果。
