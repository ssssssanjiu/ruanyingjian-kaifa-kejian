# 课件版式 v12：黑底（ink）

## 0. 用户原话（12/4 傍晚，优先级最高）

用户看了纸白底的 P21、P22，接连说了三句：
- 「没有之前黑底的好呀，还是要黑底的，卡片那个元素可以用，少用」
- 「进入课件后，少用，其他还好」
- 「包装上面也用黑底吧」
- 「要注意，也不是完全都要用白卡，你要找到最好看最合适的方式，好吗」
  - 这句是看到 P10 手机里一排白底黑边、带硬投影的小卡之后说的。

意思是：
1. 整套换回黑底：首页「大包装」P01–P04，加上课件 P05–P26。
2. 卡片（白底、黑边、硬投影那种）还能用，但要少用，尤其是进入课件以后。
3. 其他都保持不动：排版、内容、动画、编号，以及 STYLE_BRP.md 第 0 节的硬规矩。

STYLE_BRP.md 第 0 节照旧全部有效：
- 不能有任何交叉；
- 字不堆在一起，字少一点；
- 精致，不要大；
- 内容在 y 160–860 里居中、略偏上；
- 不放二维码，不摆链接字；
- 大字句末不放句号；
- 每个状态都有分步名；
- 不出现「第 5 关」。

## 1. 主题

- `Deck.page` 里写 `theme: 'ink'`。引擎会把页面铺成墨黑 `var(--blk)`，盖一层细颗粒。
- ink 主题下的变量：
  - `--fg`：纸白 #F4F2EC，正文用它；
  - `--fg-2`：次要字；
  - `--mute`：弱字；
  - `--line`、`--line-2`：浅色细线；
  - `--panel`：深灰块；
  - `--card` / `--card-fg`：主卡的纸色底和墨黑字。
- 章节页 S0 的黄底整版不动。

## 2. 颜色怎么用

- **黑底上的字一律浅色。** 正文用 `var(--fg)`。不能有黑字落在黑底上。
- **黄字可以用了**（纸面上不行，黑底上很清楚）。但一屏只给一个最关键的词或数字。
- **黄色、纸色的块上，字仍然用墨黑 `var(--blk)`。** 这些块包括：
  - 记号笔（黄块垫在字后面）；
  - 盖章；
  - 黄底标签；
  - 主卡。
- **线和箭头：** 纸白 2–3px，端点画圆点。要强调的那条用黄。陪衬的线用 `var(--line-2)`。
- **原来的「黑底黄字」小块，在黑底上框会消失。** 改成黄底黑字，或者 1.5px 黄框加黄字。
- **原来用 `var(--paper)` 垫在线上的「遮挡底」**（让标签盖住线），改成 `var(--blk)`。
- **原来半透明的黑** `rgba(11, 11, 13, …)`（当线色、当影子），改成半透明的纸白 `rgba(244, 242, 236, …)`。

## 3. 卡片：少用

**先想怎么最好看，不要把纸面时期的白卡搬到黑底上（用户 12/4 晚原话见第 0 节）。** 每一处都先问：这块放在黑底上，怎样最好看、最合适。
- **纸白主卡：** 只留给真正要压住全屏的那一块，比如定义句、原话。一屏最多一张，也不是每屏都要有。
- **其他地方，按这个顺序挑：**
  1. 直接在黑底上排字、放图；
  2. 深色面板：`var(--panel)` / `var(--panel-2)` 加 1px 细线框，可以带很轻的内发光。
  - 黄色只做点缀。
- **画出来的手机、平板界面：** 不是真截图的，默认做深色模式。
  - 要的：深色屏幕、浅色字、细分隔线、黄色强调；
  - 不要的：白底，或者一排白卡。
  - 真截图保持原样。
- **小图标、插画：** 纸白或黄色线描。


- **一屏最多一张主卡。** 只有「两样东西对比」本身就是重点时，才可以两张。
- **主卡的样子：**
  - 底色 `var(--card)`，纸色；
  - 字 `var(--card-fg)`，墨黑；
  - 圆角 18–22；
  - 投影一律写 `box-shadow: var(--card-shadow)`，不要写死。变量在 engine.css 的 `.pg.t-ink` 里，试点定下样式后全套只改这一处。
- **其他原来的白卡，去掉卡。** 去掉底色、黑边、硬投影，内容直接放在黑底上：
  - 用留白分组；
  - 需要的话，加一条 1px 的 `var(--line)` 分隔线；
  - 也可以用一圈 1.5px 的 `var(--line-2)` 细框：圆角 16，不填色，不加投影。
  - 去掉卡以后，字号、位置、对齐都要重新看一遍。
- **设备和画面不算卡片，保留：**
  - 手机框：机身黑，外圈 2px 的半透明纸白描边，屏幕里照常画界面。
  - 浏览器窗：纸色地址栏加内容区。它算一张主卡。
  - 实拍照片、视频、终端：照片可以加 2px 纸白边；视频、终端放在 `var(--panel)` 深灰块里，配 1px `var(--line-2)` 框。
- **复制链接胶囊、待给 / 待核小签：** 引擎管，不用改。

## 4. 不变的

- 字号阶梯、Anton 编号、等宽序号、盖章、记号笔扫过。
- 所有动画：进场、错开、FLIP、画线、数字滚动。
- 卡片去掉以后，原来卡片的进场动画（浮上来、转正）挪到内容块身上，不能变成「静静出现」。

## 5. 每页怎么改（清单）

1. `theme: 'paper'` 改成 `theme: 'ink'`。
2. 逐条看页面 css 里的 `var(--blk)`：
   - 当字色、边框、线、投影用的，改成浅色或去掉；
   - 黄块、纸块上的字，保留墨黑。
3. 写死的 `#fff`、`#FFF`、`white` 底色：留作主卡的，改成 `var(--card)`；不是主卡的，把卡去掉。
4. 写死的 `rgba(11, 11, 13, …)`、`#0B0B0D`、`#111`：按第 2 节换掉。
5. SVG 图标、插图里写死的黑色 fill 或 stroke：改成 `currentColor`，或者纸白。
6. 每个状态都拍图检查四件事：
   - 没有黑字落在黑底上；
   - 没有看不见的框和线；
   - 没有交叉；
   - 一屏不超过一张主卡。
7. 跑 `build/console11.sh pXX`：不能有 ERR，最后一行要有 END。

## 6. 试点页（P05、P10）定下来的细节

其余各页照抄。拿不准时，先把 P05、P10 每个状态截图看一遍。

### 6.1 主卡和投影

- **投影定为黄色硬投影 `8px 8px 0 var(--yel)`**，就是 engine.css 里 `--card-shadow` 的默认值，没有改。
  - 理由：用户说「卡片那个元素可以用」，指的就是纸卡加硬投影。黄投影在黑底上一眼就能认出「这一屏先看这张」，又和黄编号、黄章是一套颜色。
  - 试过不加投影、卡片转 -1.5°：卡片变平，像随手贴了张纸。转角还会让卡里的字和往外拉的线都斜掉（P05 S3 只好转回 0°）。别的页卡上有线、有截图，更难用。
  - 试过深灰投影 `#2E2D31`：在黑底上几乎看不见，等于没有投影。
- **哪些算主卡：** 观众这一屏该先看的那一块，比如原话卡（P05 S2、S3 的推文）、浏览器窗（P05 S4 的 MIT 封面）。
- **哪些不算主卡：** 手机、工牌、插图。它们本身已经是主角，不加黄投影。P10 整页没有主卡。
- **同屏第二张纸卡退成陪衬：** 纸底保留，`box-shadow: none`。例：P05 S4 的推文卡，这一屏的主卡是 MIT 封面。
- **主卡里面照纸面画。** 卡上局部换回纸面变量（见 6.6），卡里的记号笔、黑底黄字小块都照纸面的画法。
- **线从主卡里穿出去：**
  - 卡里那段用墨黑；
  - 压在 8px 投影上的那一小段也用墨黑；
  - 出了投影换成纸白；
  - 端点圆点跟它所在那段同色。
  - 写法见 P05 的 `.ld` 和 `.ld-x`（线性渐变，变量 `--sx: 8px`）。以后如果改了 `--card-shadow`，`--sx` 也要跟着改。

### 6.2 去掉卡以后怎么分组

- **默认只靠留白。** 组内间距 12–20px，组和组之间至少 48px。例：P05 S3 的中文译文直接放在黑底上，靠和推文卡之间的距离分开。
- **要当「一个东西」用的，加细框。** 指的是会整块移动、要被线连起来、要被点名的那些。例：P10 的三张卡、S5 的气泡。
  - 细框：1.5px `var(--line-2)`，圆角 16，不填色，不加投影。
  - 一个框里只放一行：小词块、主词、黄章。
  - 框里最多再套一层小词块的框，不要框套框套框。
- **原来白卡的标题行，不用再包一层。** 例：P05「译 中文」，换成 68px 的细框方块图标，后面跟灰字 `var(--fg-2)`。
- **原来卡片的进场动画挪到内容块身上。** 例：P05 的中文那块从推文后面滑出来；P10 的卡从左边 48px 处滑进来。

### 6.3 标签和小块

| 原来（纸面） | 现在（黑底） | 例子 |
|---|---|---|
| 黑底黄字小块 | 当强调词用的：纸白字 + 黄下划线（同下面的记号笔）。当章、当标签用的：黄底墨黑字，圆角 4–9 | P05 中文里的 `.cr .c`（下划线）；P10「前端」等黄章（转 -3°） |
| 灰胶囊、白色小签 | 1.5px `var(--line-2)` 框，纸白字。底色用 `var(--blk)`，压在线上时能把线挡住 | P10 能力词块 `.ach`；P05 工牌上的「前特斯拉 AI 负责人」 |
| 亮起、选中 | 盖一层纸白底墨黑字：把字复制一份放在上面，只动 opacity。不用黄，黄留给章和主卡投影 | P10 三格小流程 `.fc .hl` |
| 暂时用不上 | 整块 `opacity: .34` | P10 的生视频、生音乐 |
| 盖章 | 黄底墨黑字，不加黑边和投影。外面套一圈 `outline: 2px solid var(--yel); outline-offset: 5px`，转 -3° 到 -5° | P05 柯林斯词典的章 |
| 小图标 | 黄色线描：描边 2，圆头。配纸白字 | P10 词块里的图标 |
| 记号笔 | 主卡里照旧垫在字后面。黑底上改成字下面一道黄色粗下划线：`bottom: -.14em; height: .16em`，照样从左往右刷出来 | P05「2025.2」、S3 中文；P10「刷新也还在」 |

**一屏的黄要省着用。** 大块的黄（主卡投影、章、黄底小块）一屏尽量不超过 4 处，其余的黄只用在细线和小图标上。亮起、选中用纸白，不用黄。

### 6.4 线、箭头、编号

- **线和箭头：**
  - 颜色用纸白 `var(--fg)` 或 `var(--rule)`；
  - 粗 2.5–3px，圆头；
  - 端点圆点半径 4.5–5.5；
  - 要强调的那条用黄；
  - 陪衬的线（虚线空位、次要的括号）用 1.5px `var(--line-2)`。
- **线描插图**（P10 的餐厅）：
  - 描边纸白，粗 2，外框粗 2.5；
  - 区域名用纸白，600；
  - 物件名用 `var(--mute)`；
  - 会动的东西画成黄块，黄块上的笔画用墨黑。
- **编号：**
  - 页头的 Anton 编号自动是黄的；
  - 正文里的大数字用纸白，下面加一道黄下划线（P05「2025.2」）。不用黄字，因为黄字一屏只给一个最关键的词。
- **气泡：** 1.5px `rgba(244, 242, 236, .55)` 细框，底色 `var(--blk)`，尾巴同框，不填色，不加投影（P10 S5）。

### 6.5 设备和实物

> **12/4 晚更新：** 画出来的手机界面改成深色模式（见第 3 节开头）。照 pages/p10.js 现在的手机写法抄。
> - 屏幕深色，用细分隔线，不用白卡；
> - 字用浅色；
> - 只有当前分类、标签、按钮、打勾用黄。
>
> 本节和 6.6 里写的纸白屏幕作废。


- **手机：** 深色机身 `var(--panel)`，2px 半透明纸白描边，侧键同色，不加投影。屏幕里照纸面画 App。
- **浏览器窗：** 算主卡。纸色底，`box-shadow: var(--card-shadow)`。地址栏里写站名，不写网址。
- **工牌、徽章这类实物：** 深灰 `var(--panel)`，加 2px `rgba(244, 242, 236, .3)` 的边，不加投影。
  - `var(--panel)` 和黑底差得很少，不加边就看不出轮廓。
  - 例：P05 工牌。

### 6.6 CSS 片段（照抄，`#pXX` 换成页号）

```css
/* 主卡：纸底墨黑字、投影变量；卡里局部换回纸面变量 */
#pXX .main { --fg: #0B0B0D; --fg-2: #33363C; --mute: #63676F; --line: #E3E2DC; --line-2: #C9C8C1;
  border-radius: 22px; background: var(--card); color: var(--card-fg); box-shadow: var(--card-shadow); }

/* 手机。HTML：<div class="mph"><i class="mph-b"></i><i class="mph-k" style="top:112px"></i><i class="mph-k" style="top:168px"></i><div class="ascr">…<i class="isl"></i></div></div> */
#pXX .mph { position: absolute; width: 300px; height: 620px; }
#pXX .mph-b { position: absolute; inset: 0; background: var(--panel); border: 2px solid rgba(244, 242, 236, .42); border-radius: 46px; }
#pXX .mph-k { position: absolute; left: -6px; width: 5px; height: 44px; border-radius: 3px 0 0 3px; background: rgba(244, 242, 236, .42); }
#pXX .ascr { --fg: #0B0B0D; --fg-2: #33363C; --mute: #63676F; --line: #E3E2DC; --line-2: #C9C8C1; --panel: #FFFFFF; --panel-2: #EFEEE9;
  position: absolute; left: 14px; top: 14px; width: 272px; height: 592px; border: 2px solid var(--blk); border-radius: 32px; overflow: hidden; background: var(--paper); color: var(--fg); }
#pXX .isl { position: absolute; left: 102px; top: 10px; width: 64px; height: 20px; border-radius: 10px; background: var(--blk); z-index: 9; }

/* 浏览器窗（算主卡）。HTML：<div class="win"><div class="win-url"><i></i><span>站名</span></div><img …></div> */
#pXX .win { --fg: #0B0B0D; --fg-2: #33363C; --mute: #63676F; --line: #E3E2DC; --line-2: #C9C8C1;
  border-radius: 16px; overflow: hidden; background: var(--card); box-shadow: var(--card-shadow); }
#pXX .win-url { height: 46px; display: flex; align-items: center; gap: 14px; padding: 0 16px; border-bottom: 1.5px solid rgba(11, 11, 13, .14); font: 500 20px/1 var(--k-latin); color: var(--fg-2); }
#pXX .win-url i { width: 52px; height: 14px; flex: none; background: radial-gradient(circle at 7px 7px, var(--blk) 5px, transparent 6px), radial-gradient(circle at 26px 7px, var(--blk) 5px, transparent 6px), radial-gradient(circle at 45px 7px, var(--yel) 5px, transparent 6px); }
#pXX .win-url span { flex: 1; height: 28px; border-radius: 6px; background: #fff; border: 1.5px solid var(--line-2); display: flex; align-items: center; padding: 0 12px; }
#pXX .win img { display: block; width: 100%; }

/* 细框卡（去掉白卡以后要当一个东西用的那种） */
#pXX .box { display: flex; align-items: center; gap: 14px; height: 68px; padding: 0 20px; border: 1.5px solid var(--line-2); border-radius: 16px; }

/* 细框小词块：图标黄色线描 */
#pXX .ach { display: inline-flex; align-items: center; gap: .32em; height: 1.8em; padding: 0 .72em 0 .56em; border-radius: .42em; border: 1.5px solid var(--line-2); background: var(--blk); color: var(--fg); font-weight: 600; line-height: 1; white-space: nowrap; }
#pXX .ach svg { flex: none; width: 1.1em; height: 1.1em; fill: none; stroke: var(--yel); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }

/* 黄章 */
#pXX .tagy { height: 40px; padding: 0 14px; border-radius: 9px; background: var(--yel); color: var(--blk); font-size: 22px; font-weight: 600; display: flex; align-items: center; rotate: -3deg; }

/* 亮起：上面盖一层纸白底墨黑字的复制品，只动 opacity */
#pXX .cell .lit { position: absolute; inset: -1.5px; border-radius: 12px; background: var(--paper); color: var(--blk); font-style: normal; display: flex; align-items: center; justify-content: center; opacity: 0; }

/* 黑底上的记号笔：字下面一道黄下划线，从左往右刷 */
#pXX .ul { position: absolute; left: -.04em; right: -.04em; bottom: -.14em; height: .16em; border-radius: 2px; background: var(--yel); transform-origin: 0 50%; transform: scaleX(0); }
#pXX.s2 .ul { transform: none; }

/* 气泡 */
#pXX .bub { padding: 10px 20px; border-radius: 14px; background: var(--blk); border: 1.5px solid rgba(244, 242, 236, .55); }
```

### 6.7 踩过的坑

- **engine.css 里有一个全局的 `.chip`**（28px，最小高度 64px）。页面里别用这个类名，P10 改成了 `.ach`。
- **`<i>` 里放字，要加 `font-style: normal`**，不然中文会斜。
- **引擎的 FLIP 只认 `transform`。** 想让一个元素一边被 FLIP 挪位置、一边变样子（缩小、去掉里面一块）：
  - 外层只管位置，FLIP 前后宽高不能变，变了字会被横着拉扁；
  - 不要在外层用 `scale` 属性，飞到终点会跳一下；
  - 变样子都放在里层做，只动 opacity 和 translate。
  - 例：P10 S4，`.kc` 是外层；里层 `.kin` 的能力词块淡出，宽框和窄框两个伪元素交叉淡入淡出，里层再往左挪半个空位（`--cut` 由脚本量）。
- **从一排里飞出去的小块，路线先竖着离开那一排**，不要先横着走，不然会扫过旁边的块。例：P10 的 S 形路线。
