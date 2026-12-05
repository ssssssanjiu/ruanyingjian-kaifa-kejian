/* P26 全课总结与作业（v12 黑底 ink；v19 起 11 步）
   S0  整条路：P04 的路线图回来，前三站已亮；第四段路描边长出来 → 第四站变黄（外圈荡开一次）→ 最后一段画到「产品」→「产品」亮起、外圈荡开一次。
       全亮以后，一颗黄色光点沿整条路从 Demo 流到「产品」，循环。
       路线上方三根纸白挂绳（左端圆牌写第 2、3、4 站），今天的十个作品挂在绳上依次晃进来；硬件四个等第四站亮了再出来
       （v19 硬件四个：Moji 2 上手 / 酒水 agent / 接豆包 / 闪光灯）。
       缩略图：截图加半透明纸白边；没有截图的是深色方块里的黄色线描图标。
       进页前（o.pre）的画面：路线同一位置，前三站亮、第四站和「产品」不亮，第四、五段路没画，没有缩略图和挂绳。
   S1–S3 三件事，一步一块：路线换成 route.js 的小地图（mini: 1），缩到底部；三块深色面板浮上来。讲到哪块，哪块往上抬一点、描一圈黄边，
       一段话从面板底下抽出来（左边一道黄竖线），面板里的小图重播一遍；别的面板退到半透明：
       S1 Vibe：「编码能力」变弱、被一道纸白线划掉，「表达能力」放大、下面刷一道黄线（P07 那一幕）。
       S2 做软件：四步循环圈重新画一圈，四站依次弹出，黄色光点开始转，经过哪站哪站亮黄（P16）。
       S3 玩硬件：关系树描边重新长一遍：嵌入式 → 传感器 / 主控 / 执行器 / 固件，主控后面接 ESP32（v19 三杈删了）。
   S4  一句话：左右对比。左边一个代码窗，代码一行一行打出来（黄色光标，循环）；右边一张检查单，黄勾一条条打上（循环）；
       两块之间一条线，黄色光点从代码流向检查单。左边下面「代码交给 AI」，右边下面「判断留给自己」盖章落下（落下时荡开一圈光，隔一会儿扫一道光）；
       最下面一句「判断好不好，就是今天的作业」，「今天的作业」下面刷一道黄线。
   v19（用户 2026-12-05）：原 S5「做一个产品，方向不限 + 六个关键词」整步删掉，后面往前挪一步。
   S5–S8 作业怎么评（v20 用户 2026-12-05 改）：作业是「不限方向做一个产品」，主要看三点——模型能不能调用、能不能多端操作、能不能互动；说到底就是能不能上云、发出去给别人看。
       左边：「作业：做一个产品」+ 黄框「方向不限」，下面三点（纸白选条反色叠上去，S6 起出来、跟着往下走），最下面一句「说到底：能不能上云，发出去给别人看」（刷黄线）。
       右边深色面板讲当前这一条，配会动的小图：S5 产品 → 云 → 三个人依次亮；S6 问题发给模型、芯片亮、回答回来；S7 电脑 / 手机 / 平板同一个画面依次亮；S8 光标点按钮、冒出回应气泡。
   S9  交什么：一个链接、加、一张作品卡；一条线从「一张作品卡」连到右边甩进来的作品卡示例（键盘试音盒：黑卡、黄色内框，背后垫一张深灰卡）。
       v19 作品卡只放作品名和一段话的创作思路，不放链接、不放关键词（作品卡是一张图，链接点不了；链接另外交）。
   S10 作品卡怎么做：左边三步（拿到作品卡 skill → 用 AI 编程助手打开、说「帮我做作品卡」→ 回答几个问题，它写成一段话、存成图片）；
       第 1 步下面是 skill 压缩包的复制链接（assets/v11/skill/zuopinka-skill.zip，源文件在 授课资料/作品卡skill/）。原来的四格表和「存成图片」删了。
   往回翻：错开延时清零，小图不重播，循环动画直接从画好的样子接着转。屏上不摆链接字。 */
(() => {
  const CJK = '"PingFang SC","Hiragino Sans GB","Noto Sans SC","Source Han Sans SC","Microsoft YaHei",sans-serif';
  const LAT = '"Inter Tight","PingFang SC","Hiragino Sans GB",sans-serif';
  const IMG = 'assets/v11/img/p26/';

  /* 线描图标：48 格，描边跟随 currentColor（本页一律黄色线描） */
  const ICON = {
    guitar: '<g transform="rotate(35 24 24)"><path d="M24 20c3.8 0 5.6 2 5.4 4.6-.1 1.6-1.2 2.6-.8 3.8.6 1.6 4.6 2.6 4.6 7 0 4.6-4.2 7.6-9.2 7.6s-9.2-3-9.2-7.6c0-4.4 4-5.4 4.6-7 .4-1.2-.7-2.2-.8-3.8-.2-2.6 1.6-4.6 5.4-4.6z"/><circle cx="24" cy="31.5" r="2.6"/><path d="M24 20V7.6"/><rect x="21.6" y="2.6" width="4.8" height="5" rx="1.2"/><path d="M21 37.6h6"/></g>',
    moji: '<circle cx="24" cy="22.5" r="16.5"/><circle cx="24" cy="22.5" r="11"/><path d="M20 20.6v2.4M28 20.6v2.4"/><path d="M20.6 26.6c2 1.7 4.8 1.7 6.8 0"/><path d="M15.5 43.5h17"/>',
    pc: '<rect x="5" y="8" width="38" height="25" rx="3"/><path d="M24 33v6M16 40h16"/><path d="M17 20.5h13.5M25.5 15.5l5 5-5 5"/>',
    pet: '<path d="M12 21V8.5l8.5 6.5h7L36 8.5V21"/><path d="M12 21c0 8.8 5.4 15 12 15s12-6.2 12-15"/><circle cx="19.5" cy="24" r="1.6"/><circle cx="28.5" cy="24" r="1.6"/><path d="M22 30h4M41 4v7M37.5 7.5h7"/>',
    flash: '<rect x="15" y="15" width="18" height="29" rx="4"/><circle cx="24" cy="21.5" r="2.2"/><path d="M24 9.5V4M15.6 11.2l-3.1-3.6M32.4 11.2l3.1-3.6"/>',
    cam: '<circle cx="24" cy="20" r="11.5"/><circle cx="24" cy="20" r="4.2"/><path d="M24 31.5V40M15.5 40.5h17"/>',
    api: '<path d="M18.5 4.5v8M29.5 4.5v8"/><path d="M13 12.5h22V20a11 11 0 0 1-22 0z"/><path d="M24 31v4.5c0 4.2-3 6.5-7.5 6.5"/>',
    tts: '<path d="M6 15.5h15M6 24h10.5M6 32.5h15"/><path d="M28.5 17.5a9 9 0 0 1 0 13"/><path d="M34 12.5a16 16 0 0 1 0 23"/>',
    dual: '<rect x="5" y="11.5" width="26" height="18.5" rx="2.5"/><path d="M2 35h32"/><rect x="36" y="17" width="10" height="20" rx="2.5"/>',
    robot: '<rect x="10" y="15.5" width="28" height="22.5" rx="6"/><path d="M24 15.5V9.6"/><circle cx="24" cy="7.4" r="2.2"/><circle cx="18.5" cy="25.5" r="2.3"/><circle cx="29.5" cy="25.5" r="2.3"/><path d="M19.5 32h9"/><path d="M6 23v8M42 23v8"/>',
    pin: '<path d="M24 43s13-12.4 13-23a13 13 0 0 0-26 0c0 10.6 13 23 13 23z"/><circle cx="24" cy="20" r="4.6"/>',
    link: '<path d="M20.5 27.5a7 7 0 0 0 10 0l7-7a7 7 0 0 0-10-10l-2.2 2.2"/><path d="M27.5 20.5a7 7 0 0 0-10 0l-7 7a7 7 0 0 0 10 10l2.2-2.2"/>',
    card: '<rect x="11" y="5" width="26" height="38" rx="4"/><path d="M17 14h14M17 20.5h9M17 34h5M26 34h5"/>',
    book: '<path d="M8 10h11a5 5 0 0 1 5 5v25a4 4 0 0 0-4-4H8z"/><path d="M40 10H29a5 5 0 0 0-5 5v25a4 4 0 0 1 4-4h12z"/>',
    tap: '<path d="M20 27V13a3 3 0 0 1 6 0v10l7.5 1.8a4 4 0 0 1 3 4.6L34.6 41H22l-6.2-8.2a3 3 0 0 1 4.2-4.2z"/><path d="M14 12a10 10 0 0 1 18 0"/>',
    skill: '<path d="M24 5l16 9v20l-16 9-16-9V14z"/><path d="M8 14l16 9 16-9M24 23v20"/>',
  };
  const ic = (k, size, sw = 2.4) => `<svg viewBox="0 0 48 48" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;
  const TICK = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const sv = (p, s) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;

  /* ---------- S0：十个作品挂在三根绳上（g = 属于路线第几站） ---------- */
  const TH = [
    { t: '江湖有拍', img: 'th_jianghu.jpg', zoom: 'assets/cases/jianghu/docs/cover.png', g: 2 },
    { t: '试音盒 1.0', img: 'th_piano1.jpg', zoom: 'assets/v11/img/shots/piano_v1.jpg', g: 3 },
    { t: '试音盒 2.0', img: 'th_piano2.jpg', zoom: 'assets/v11/img/shots/piano_v2_camera.png', g: 3 },
    { t: '手机钢琴', img: 'th_mobile.jpg', zoom: 'assets/v11/img/shots/piano_mobile_land.png', g: 3 },
    { t: '手机桌宠', img: 'th_pet.jpg', zoom: 'assets/cases/pet.mp4', video: true, g: 3 },
    { t: '手机吉他', ic: 'guitar', g: 3 },
    { t: 'Moji 2 上手', ic: 'moji', g: 4 },
    { t: '酒水 agent', ic: 'book', g: 4 },
    { t: '接豆包', ic: 'pc', g: 4 },
    { t: '闪光灯', ic: 'flash', g: 4 },
  ];
  const TW = 120, STR_Y = 291, TH_TOP = STR_Y + 22;   // 卡宽 120；绳子在 y 291，卡顶挂在绳下 22px（一根短线加一颗钉）
  const thX = [];
  TH.forEach((d, i) => thX.push(i ? thX[i - 1] + TW + (TH[i - 1].g !== d.g ? 48 : 16) : 96));   // 组内间距 16，组间 48，正好铺满 96–1504
  const thD = (i) => (TH[i].g < 4 ? 160 + i * 70 : 860 + (i - 6) * 90);   // 软件六个先晃进来；硬件四个等第四站亮了（700ms）再来
  const thumbs = TH.map((d, i) => {
    const media = d.img ? `<img src="${IMG}${d.img}" alt="${d.t}">` : `<i class="p26-th-ic">${ic(d.ic, 40)}</i>`;
    const zoom = d.zoom ? ` data-zoom="${d.zoom}"${d.video ? ' data-zoom-video' : ''} data-ix` : '';
    return `<figure class="p26-th" data-in="0" style="left:${thX[i]}px;top:${TH_TOP}px;--d:${thD(i)}ms;--r:${i % 2 ? 7 : -7}deg"${zoom}>` +
      `<div class="p26-th-i">${media}</div><figcaption>${d.t}</figcaption></figure>`;
  }).join('');
  const garland = [2, 3, 4].map((g, k) => {
    const ids = TH.map((d, i) => (d.g === g ? i : -1)).filter((i) => i >= 0), l = thX[ids[0]], r = thX[ids[ids.length - 1]] + TW;
    const d = g === 4 ? 760 : k * 80;
    return `<i class="p26-str" data-in="0" style="left:${l}px;top:${STR_Y - 1.25}px;width:${r - l}px;--d:${d}ms"></i>` +
      `<i class="p26-bdg${g === 4 ? ' p26-bdg4' : ''}" data-in="0" data-at="0:p26-lit" style="left:${l - 15}px;top:${STR_Y - 15}px;--d:${k * 80}ms">${g}</i>`;
  }).join('');
  // 路线全亮以后流过去的光点：Demo → 四站 → 产品，和 route.js 的五段路同一条曲线
  const RA = [{ x: 60, y: 160 }, ...Route.stations, { x: 1384, y: 160 }];
  const FLOW = RA.slice(1).reduce((d, q, k) => { const p = RA[k], mx = (p.x + q.x) / 2; return d + ` C ${mx} ${p.y}, ${mx} ${q.y}, ${q.x} ${q.y}`; }, `M${RA[0].x} ${RA[0].y}`);

  /* ---------- S1–S3：三块面板里的小图 ---------- */
  // ① P07：「编码能力」变弱、被纸白线划掉 → 「表达能力」放大、下面刷黄线
  const m1 = `<div class="p26-m1"><span class="p26-m1-o">编码能力<i class="p26-m1-x"></i></span>` +
    `<svg class="p26-m1-ar" viewBox="0 0 60 20" width="60" height="20" aria-hidden="true"><circle cx="5" cy="10" r="4.5"/><path d="M5 10H55M48 4l7 6-7 6"/></svg>` +
    `<span class="p26-m1-n"><b>表达能力</b><i class="p26-m1-ul"></i></span></div>`;
  // ② P16：四步循环圈（四步用 P12 的新名字），光点顺时针转，经过哪站哪站亮黄
  const m2 = (() => {
    const cx = 198, cy = 100, r = 54, P = (a) => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)];
    let chev = '';
    [45, 135, 225, 315].forEach((a) => {
      const [x, y] = P(a), q = a * Math.PI / 180, t = [Math.cos(q), Math.sin(q)], n = [Math.sin(q), -Math.cos(q)];
      const p1 = [x - 6 * t[0] + 5 * n[0], y - 6 * t[1] + 5 * n[1]], p2 = [x - 6 * t[0] - 5 * n[0], y - 6 * t[1] - 5 * n[1]];
      chev += `M${p1[0].toFixed(1)} ${p1[1].toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    });
    const NAMES = ['想清楚', '做出来', '改到满意', '存好、上线'];
    const LAB = [[cx, cy - r - 24, 'middle'], [cx + r + 26, cy + 7, 'start'], [cx, cy + r + 38, 'middle'], [cx - r - 26, cy + 7, 'end']];
    const T = [4200, 600, 1800, 3000];   // 光点从 45° 出发，转一圈 4.8s，到每一站的时刻
    const st = [0, 90, 180, 270].map((a, k) => {
      const [x, y] = P(a);
      return `<g class="p26-m2-sg" style="--k:${k};--t:${T[k]}ms"><circle class="p26-m2-st" cx="${x}" cy="${y}" r="16"/><circle class="p26-m2-hl" cx="${x}" cy="${y}" r="16"/>` +
        `<text class="p26-m2-n" x="${x}" y="${y + 7}" text-anchor="middle">${k + 1}</text><text x="${LAB[k][0]}" y="${LAB[k][1]}" text-anchor="${LAB[k][2]}">${NAMES[k]}</text></g>`;
    }).join('');
    return `<svg class="p26-m2" viewBox="0 0 396 198" width="396" height="198" aria-label="想清楚、做出来、改到满意、存好上线，四步一圈">` +
      `<circle class="p26-m2-ring" cx="${cx}" cy="${cy}" r="${r}" pathLength="1" transform="rotate(-90 ${cx} ${cy})"/><path class="p26-m2-chev" d="${chev}"/>` +
      `<g class="p26-m2-orb"><circle class="p26-m2-dot" cx="${cx}" cy="${cy - r}" r="8"/></g>${st}</svg>`;
  })();
  // ③ 横向关系树：嵌入式 → 四枝；主控后面接 ESP32（v19：原 P20 主控三大类、P21 关系树删了，三杈改成一颗 ESP32）
  const m3 = (() => {
    const pill = (x, y, w, h, t, cls, k, rr = h / 2) => `<g class="p26-m3-p${cls ? ' ' + cls : ''}" style="--k:${k}"><rect x="${x}" y="${y - h / 2}" width="${w}" height="${h}" rx="${rr}"/><text x="${x + w / 2}" y="${y + 7}" text-anchor="middle">${t}</text></g>`;
    const ln = (d, k) => `<path pathLength="1" style="--k:${k}" d="${d}"/>`;
    const B = [33, 78, 123, 168];
    let s = ln('M90 100H110', 0) + ln('M110 33V168', 1) + ln(B.map((y) => `M110 ${y}H128`).join(''), 2);
    s += ln('M212 78H262', 3);
    s += `<circle class="p26-m3-d" style="--k:1" cx="110" cy="100" r="4.5"/>`;
    s += pill(6, 100, 84, 34, '嵌入式', 'p26-m3-root', 0, 9);
    ['传感器', '主控', '执行器', '固件'].forEach((t, i) => { s += pill(128, B[i], 84, 34, t, i === 1 ? 'p26-m3-y' : '', 3); });
    s += pill(262, 78, 112, 34, 'ESP32', 'p26-m3-l2', 5, 9);
    return `<svg class="p26-m3" viewBox="0 0 396 198" width="396" height="198" aria-label="嵌入式：传感器、主控、执行器、固件；主控用 ESP32">${s}</svg>`;
  })();
  // 面板底下抽出来的话照抄内容稿，手动断行；做软件那块的四步名已经在循环圈里，只留后半句。课上不真拆机：玩硬件那句说「看拆机图」
  const TK = [
    { t: 'Vibe Coding', en: 1, m: m1, tab: ['编程从拼「编码能力」，', '变成拼「表达能力」'] },
    { t: '做软件', m: m2, tab: ['按四步法，做出电脑和手机上', '真正能用的产品'] },
    { t: '玩硬件', m: m3, tab: ['看拆机图、看懂 Moji，', '分清嵌入式的四件套、认识 ESP32，', '从上手、酒水 agent、接豆包', '一路玩到闪光灯'] },
  ];
  const cards = TK.map((c, k) => `<article class="p26-c p26-c${k + 1}" data-in="1" data-at="${k + 1}-${k + 1}:p26-act" style="--i:${k}">` +
    `<div class="p26-tab"><p>${c.tab.map((l) => `<span>${l}</span>`).join('')}</p></div>` +
    `<div class="p26-cf"><header class="p26-ch"><i class="p26-no">0${k + 1}</i><h3${c.en ? ' class="p26-en"' : ''}>${c.t}</h3></header><div class="p26-mini">${c.m}</div></div></article>`).join('');

  /* ---------- S4：左边代码窗（代码一行行打出来），右边检查单（一条条打勾），中间光点从代码流向检查单 ---------- */
  const SPARK = '<path d="M12 3c.8 5.2 3.8 8.2 9 9-5.2.8-8.2 3.8-9 9-.8-5.2-3.8-8.2-9-9 5.2-.8 8.2-3.8 9-9z"/><path d="M19.5 1.5v4M17.5 3.5h4"/>';
  const ME = '<circle cx="12" cy="8" r="4.2"/><path d="M4.5 21c.8-4.2 3.8-6.6 7.5-6.6s6.7 2.4 7.5 6.6"/>';
  const CODE = [[24, 156, 44], [48, 188, 36], [72, 132, 52], [72, 176, 40], [48, 96, 30], [24, 44, 44]];   // [缩进, 长度, 第一段长度]：抽象的代码行，不是真代码
  const codeBars = CODE.map(([x, w, a], k) => `<i class="p26-cb" style="left:${x}px;top:${56 + k * 22}px;width:${w}px;--a:${a}px;--k:${k};--w0:${w}px"></i>` +
    `<i class="p26-cc" style="left:${x}px;top:${52 + k * 22}px;--w:${w}px;--k:${k}"></i>`).join('');
  const CHK = [150, 118, 170, 132];
  const checks = CHK.map((w, k) => `<div class="p26-jr" style="top:${54 + k * 34}px;--k:${k}"><svg class="p26-jb" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="21" rx="6"/><path pathLength="1" d="M6.5 12.5l3.8 3.8 7.4-8.2"/></svg><i class="p26-jl" style="width:${w}px"></i></div>`).join('');

  /* ---------- S5–S8：作业怎么评（v20 用户：不限方向做一个产品；主要看模型能不能调用、能不能多端操作、能不能互动，说到底就是能不能上云、发出去给别人看）。
     S5 讲作业本身（右边：产品 → 云 → 别人），S6–S8 一条一条讲；每条配一个会动的小图（只画图，不加字） ---------- */
  const CRIT = ['模型能不能调用', '能不能多端操作', '能不能互动'];
  const EV = [
    { h: '方向不限，做一个产品', p: ['游戏、工具、硬件小玩具都行，', '做完放到云上，别人打开就能用'] },
    { h: '模型能不能调用', p: ['产品里真的接上了大模型，', '能问、能答、能生成'] },
    { h: '能不能多端操作', p: ['电脑、手机都能打开，', '换一台设备照样能用'] },
    { h: '能不能互动', p: ['别人能点、能玩、能跟它说话，', '不只是给自己看的一张图'] },
  ];
  const CLOUD = 'M170 84h62a19 19 0 0 0 2-38a25 25 0 0 0-48-4a21 21 0 0 0-16 42z';
  const PY = [22, 60, 98];
  const DI = [
    // 作业：产品 → 光点进云 → 分三路发给三个人，三个人依次亮起
    `<rect class="p26-e-b" x="14" y="32" width="60" height="56" rx="12"/><g class="p26-e-i" transform="translate(22.4 38.4) scale(.9)">${ICON.skill}</g>` +
    `<path class="p26-e-l" d="M80 60H154"/><path class="p26-e-cf" d="${CLOUD}"/><path class="p26-e-c" d="${CLOUD}"/>` +
    PY.map((y) => `<path class="p26-e-l" d="M258 64L332 ${y}"/>`).join('') +
    PY.map((y, k) => `<g style="--k:${k}"><circle class="p26-e-o" cx="352" cy="${y}" r="17"/><circle class="p26-e-h" cx="352" cy="${y}" r="17"/><g class="p26-e-me" transform="translate(${352 - 10.8} ${y - 10.8}) scale(.9)">${ME}</g></g>`).join('') +
    `<circle class="p26-e-d p26-e0a" cx="80" cy="60" r="5"/>` +
    PY.map((y) => `<circle class="p26-e-d p26-e0b" style="--tx:74px;--ty:${y - 64}px" cx="258" cy="64" r="5"/>`).join(''),
    // 01 调模型：产品窗口发出一个问题 → 模型芯片亮一下 → 回答回来，窗口里出两行黄字
    `<rect class="p26-e-b" x="10" y="14" width="150" height="92" rx="10"/><path class="p26-e-l2" d="M10 34H160"/><rect class="p26-e-in" x="24" y="46" width="108" height="16" rx="8"/>` +
    `<rect class="p26-e1a" x="24" y="74" width="96" height="9" rx="4.5"/><rect class="p26-e1a" x="24" y="90" width="64" height="9" rx="4.5"/>` +
    `<path class="p26-e-l" d="M166 50H284"/><path class="p26-e-l" d="M284 76H166"/>` +
    `<rect class="p26-e1c" x="290" y="18" width="92" height="88" rx="20"/><rect class="p26-e-y" x="290" y="18" width="92" height="88" rx="20"/>` +
    `<g class="p26-e1s"><g transform="translate(312 38) scale(2)">${SPARK}</g></g>` +
    `<circle class="p26-e-d p26-e1q" cx="166" cy="50" r="5"/><circle class="p26-e-d p26-e1r" cx="284" cy="76" r="5"/>`,
    // 02 多端：电脑、手机、平板，同一个画面依次亮起来
    `<rect class="p26-e-b" x="22" y="12" width="136" height="84" rx="7"/><path class="p26-e-b" d="M8 104h164l-10 9H18z"/><rect class="p26-e2s" style="--k:0" x="36" y="26" width="108" height="56" rx="5"/>` +
    `<rect class="p26-e-b" x="214" y="14" width="52" height="96" rx="11"/><rect class="p26-e2s" style="--k:1" x="224" y="30" width="32" height="60" rx="5"/>` +
    `<rect class="p26-e-b" x="306" y="10" width="104" height="100" rx="11"/><rect class="p26-e2s" style="--k:2" x="318" y="24" width="80" height="72" rx="5"/>` +
    `<path class="p26-e-l" d="M180 60H206"/><path class="p26-e-l" d="M274 60H298"/>`,
    // 03 互动：光标点按钮、荡开一圈 → 冒出一个回应气泡
    `<rect class="p26-d2f" x="10" y="36" width="140" height="50" rx="25"/><rect class="p26-d2b" x="10" y="36" width="140" height="50" rx="25"/>` +
    `<rect class="p26-d2l" x="42" y="57" width="76" height="8" rx="4"/><circle class="p26-d2r" cx="122" cy="68" r="10"/>` +
    `<g class="p26-e3b"><path d="M206 14h170a14 14 0 0 1 14 14v34a14 14 0 0 1-14 14H232l-14 12v-12h-12a14 14 0 0 1-14-14V28a14 14 0 0 1 14-14z"/><rect class="p26-e3l" x="214" y="34" width="132" height="9" rx="4.5"/><rect class="p26-e3l" x="214" y="52" width="92" height="9" rx="4.5"/></g>` +
    `<g class="p26-d2c"><path d="M122 68V102L131 94L138 108L145 105L138 91H150Z"/></g>`,
  ];
  // 示例作品卡（v19）：作品名 + 一段话的创作思路，不放链接（作品卡是一张图，链接点不了，另外交）。创作思路照 P12 四步法里试音盒 1.0 的说法
  const EX = { name: '键盘试音盒', idea: '想做一个打开就能弹的钢琴。先把声音做对，每个键的音色要像真钢琴；再定弹奏方式，点鼠标、按键盘都能弹；最后改样子，黑白键分开，挑一个喜欢的风格。' };
  // 作品卡 skill：学生下载后用 AI 编程助手打开，说「帮我做作品卡」。压缩包跟课件一起发布，链接按课件所在的网址拼出来
  const SKILL_ZIP = 'assets/v11/skill/zuopinka-skill.zip';

  Deck.page({
    id: 'p26', mod: 3, short: '总结作业', title: '全课总结与作业', states: 11, lift: [20, 0, 0, 0, -8, -13, -13, -13, -13, -10, -10], fit: [1, 1, 1, 1, 1, 1, 1, 1, 1, .94, .94], theme: 'ink',
    steps: ['整条路', 'Vibe', '做软件', '玩硬件', '一句话', '作业', '调模型', '多端', '互动', '交什么', '作品卡'],
    html: `
<div class="p26-s0" data-out="1">${garland}${thumbs}</div>
<div class="p26-rto" data-out="4"><div class="p26-rtw"><svg class="p26-fl" viewBox="0 0 1440 330" width="1440" height="330" aria-hidden="true"><path pathLength="1" d="${FLOW}"/></svg>${Route.html({ draw: [null, null, null, 0, 0], lit: [0, 0, 0, 0], end: 0, mini: 1 })}</div></div>

<div class="p26-tko" data-out="4"><div class="p26-tk">${cards}</div></div>

<section class="p26-sum" data-out="5">
  <div class="p26-cw" data-in="4"><i class="p26-wdots"></i><i class="p26-ai">${sv(SPARK, 24)}</i>${codeBars}</div>
  <i class="p26-flw" data-in="4"><i class="p26-fdot"></i></i>
  <div class="p26-jw" data-in="4"><i class="p26-me">${sv(ME, 24)}</i>${checks}</div>
  <div class="p26-saw"><p class="p26-sa" data-in="4">代码交给 AI</p></div>
  <div class="p26-stw"><div class="p26-stp fx-stamp" data-in="4"><b>判断留给自己</b><i class="p26-glint"></i></div></div>
  <p class="p26-sb" data-in="4">判断好不好，就是<span class="p26-sbk">今天的作业<i class="p26-sbu"></i></span></p>
</section>

<section class="p26-ev fx-fade" data-in="5" data-out="9">
  <div class="p26-lc" data-in="5">
    <header class="p26-lh"><h2>作业：做一个产品</h2><span class="p26-any">方向不限</span></header>
    <div class="p26-ls"><p class="p26-lk">主要看这三点</p><i class="p26-sel" data-in="6"></i>${CRIT.map((q, i) => `<div class="p26-li"><i class="p26-no">0${i + 1}</i><b>${q}</b></div>`).join('')}</div>
    <div class="p26-lsum"><span>说到底</span><b><span class="p26-lsk">能不能上云，发出去给别人看<i class="p26-lsu"></i></span></b></div>
  </div>
  <i class="p26-con" data-in="6"></i>
  <div class="p26-dcw" data-in="5"><div class="p26-dc">${EV.map(({ h, p }, i) => `<div class="p26-df" data-at="${5 + i}-${5 + i}:p26-on">${i ? `<b class="p26-dn">0${i}</b>` : ''}<h3>${h}</h3><p>${p.map((l) => `<span>${l}</span>`).join('')}</p><svg class="p26-di p26-di${i}" viewBox="0 0 420 120" width="364" height="104" aria-hidden="true">${DI[i]}</svg></div>`).join('')}</div></div>
</section>

<section class="p26-sub fx-fade" data-in="9">
  <div class="p26-dl" data-out="10">
    <h2 class="p26-h" data-in="9">交什么<span class="todo">待定</span></h2>
    <div class="p26-gv">
      <div class="p26-gi" data-in="9" style="--i:1"><i>${ic('link', 44, 2.2)}</i><b>一个能打开的链接</b></div>
      <i class="p26-plus fx-pop" data-in="9" style="--i:3">加</i>
      <div class="p26-gi" data-in="9" style="--i:4"><i>${ic('card', 44, 2.2)}</i><b>一张作品卡</b></div>
      <i class="p26-gl" data-in="9"><i class="p26-gdot"></i></i>
    </div>
    <p class="p26-dd" data-in="9" style="--i:6">截止时间<span class="todo">待定</span></p>
  </div>
  <div class="p26-sk" data-in="10">
    <h2 class="p26-h p26-skh" data-in="10">作品卡怎么做</h2>
    <ol class="p26-skl">
      <li data-in="10" style="--i:2"><i class="p26-no">01</i><div class="p26-skb"><b>拿到作品卡 skill</b><div class="p26-skcp"></div></div></li>
      <li data-in="10" style="--i:4"><i class="p26-no">02</i><div class="p26-skb"><b>用 AI 编程助手打开它</b><span>对它说「帮我做作品卡」</span></div></li>
      <li data-in="10" style="--i:6"><i class="p26-no">03</i><div class="p26-skb"><b>回答它问的几个问题</b><span>它帮你把创作思路写成一段话，存成图片</span></div></li>
    </ol>
  </div>
  <div class="p26-wcw" data-in="9"><i class="p26-wbk"></i><div class="p26-wc p26-ex" data-ix>
    <div class="p26-wt"><span class="p26-wk">作品卡</span><span class="p26-wx">示例</span></div>
    <div class="p26-wn">${EX.name}</div>
    <i class="p26-wcut"></i>
    <span class="p26-wk p26-wkl">创作思路</span>
    <p class="p26-wl">${EX.idea}</p>
  </div></div>
</section>`,
    css: `
/* ---------- 通用：编号牌（细框纸白字，选中变纸白底黑字）、作业页的标题 ---------- */
#p26 .p26-no { display: inline-flex; align-items: center; justify-content: center; flex: none; width: 44px; height: 44px; border: 1.5px solid var(--line-2); border-radius: 10px; background: transparent; color: var(--fg); font: 700 20px/1 var(--k-mono); font-style: normal; letter-spacing: .02em; transition: background-color 300ms var(--ez), color 300ms var(--ez), border-color 300ms var(--ez); }
#p26 .p26-h { position: absolute; margin: 0; display: flex; align-items: center; font-size: 48px; line-height: 1.2; font-weight: 600; -webkit-text-stroke: .015em currentColor; white-space: nowrap; }
#p26 .p26-h .todo { margin-left: 18px; -webkit-text-stroke: 0; }
@keyframes p26grow { from { scale: 0 1; } to { scale: 1 1; } }
@keyframes p26in { from { opacity: 0; } to { opacity: 1; } }
@keyframes p26draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes p26pop { from { opacity: 0; scale: .4; } to { opacity: 1; scale: 1; } }

/* ---------- S0：三根挂绳 + 作品缩略图 ---------- */
#p26 .p26-s0 { position: absolute; inset: 0; }
#p26 .p26-str { position: absolute; height: 2.5px; border-radius: 2px; background: var(--rule); transform-origin: 0 50%; transition: opacity 120ms linear var(--d), scale 600ms var(--ez-out) var(--d); }
#p26 .p26-str::after { content: ''; position: absolute; right: -4.5px; top: 50%; width: 9px; height: 9px; margin-top: -4.5px; border-radius: 50%; background: var(--rule); }
#p26 .p26-str:not(.on) { translate: none !important; scale: 0 1; }
#p26 .p26-bdg { position: absolute; z-index: 1; width: 30px; height: 30px; border: 2px solid var(--rule); border-radius: 50%; background: var(--blk); color: var(--fg); font: 400 20px/26px var(--k-disp); text-align: center; font-style: normal; transition: opacity 200ms var(--ez) var(--d), scale 420ms cubic-bezier(.3, 1.5, .5, 1) var(--d), background-color 300ms var(--ez) var(--ld, 0ms), border-color 300ms var(--ez) var(--ld, 0ms), color 300ms var(--ez) var(--ld, 0ms), box-shadow 300ms var(--ez) var(--ld, 0ms); }
#p26 .p26-bdg.p26-lit { background: var(--yel); border-color: var(--yel); color: var(--blk); box-shadow: 0 0 14px rgba(245, 196, 0, .45); }
#p26 .p26-bdg4 { --ld: 700ms; }
#p26 .p26-bdg:not(.on) { translate: none !important; scale: .3; }
#p26 .p26-th { position: absolute; width: 120px; margin: 0; transform-origin: 50% -22px; cursor: zoom-in; transition: opacity 200ms linear var(--d), translate 560ms var(--ez-out) var(--d), scale 560ms var(--ez-out) var(--d), rotate 900ms cubic-bezier(.25, 1.7, .45, 1) var(--d); }
#p26 .p26-th:not([data-zoom]) { cursor: default; }
#p26 .p26-th:not(.on) { translate: 0 -10px !important; scale: .9; rotate: var(--r); }
#p26 .p26-th::before { content: ''; position: absolute; left: 59px; top: -22px; width: 2px; height: 22px; background: rgba(244, 242, 236, .7); }
#p26 .p26-th::after { content: ''; position: absolute; left: 56px; top: -26px; width: 8px; height: 8px; border-radius: 50%; background: var(--rule); }
#p26 .p26-th-i { display: flex; align-items: center; justify-content: center; width: 120px; height: 84px; border: 2px solid rgba(244, 242, 236, .3); border-radius: 10px; overflow: hidden; background: var(--panel); }
#p26 .p26-th-i img { display: block; width: 100%; height: 100%; object-fit: cover; }
#p26 .p26-th-ic { display: flex; color: var(--yel); font-style: normal; }
#p26 .p26-th figcaption { margin-top: 12px; text-align: center; font-size: 20px; line-height: 28px; font-weight: 600; color: var(--fg); white-space: nowrap; }

/* 路线：Route 组件 1440×330，整体缩放。S0 在挂绳下面；S1–S3 是 route.js 的小地图（mini: 1），缩到底部；S4 起淡出 */
#p26 .p26-rto { position: absolute; left: 0; top: 0; }
#p26 .p26-rtw { position: absolute; left: 0; top: 0; width: 1440px; height: 330px; transform-origin: 0 0; translate: 113.7px 452.6px; scale: .9331; transition: translate 680ms var(--ez-out), scale 680ms var(--ez-out), opacity 420ms var(--ez); }
#p26.s1 .p26-rtw { translate: 440px 700px; scale: .5; opacity: .55; }
/* 进页：第四段路 → 第四站变黄（外圈荡开）→ 最后一段 → 「产品」亮起、外圈荡开（背景、光晕只按时切换，不做过渡） */
#p26 .rt-seg.p26-s3.on { transition-delay: 160ms; }
#p26 .rt-seg.p26-s4.on { transition: stroke-dashoffset 420ms var(--ez) 840ms, opacity 200ms; }
#p26 .rt-dot { transition: background-color 300ms var(--ez), border-color 300ms var(--ez), color 200ms, scale .36s var(--ez-out), box-shadow 0s; }
#p26 .rt-dot::after { content: ''; position: absolute; inset: -2px; border-radius: 50%; border: 2px solid var(--yel); opacity: 0; pointer-events: none; }
#p26 .p26-st4 .rt-n { transition: color 300ms, opacity 240ms; }
#p26 .p26-st4.lit .rt-dot, #p26 .p26-st4.lit .rt-n { transition-delay: 700ms; }
#p26.cur[data-s="0"]:not(.back) .p26-st4.lit .rt-dot::after { animation: p26ping 760ms var(--ez-out) 700ms both; }
@keyframes p26ping { 0% { opacity: .9; scale: 1; } 100% { opacity: 0; scale: 1.9; } }
#p26 .rt-b { white-space: nowrap; transition: opacity .36s, scale .42s var(--ez-out), background-color 0s, box-shadow 0s; }
#p26 .rt-b.lit { transition-delay: 1220ms; box-shadow: 0 0 32px rgba(245, 196, 0, .4); }
#p26 .rt-b::after { content: ''; position: absolute; inset: -8px; border-radius: 22px; border: 2.5px solid var(--yel); opacity: 0; pointer-events: none; }
#p26.cur[data-s="0"]:not(.back) .rt-b.lit::after { animation: p26ring 900ms var(--ez-out) 1460ms both; }
@keyframes p26ring { 0% { opacity: .9; scale: 1; } 100% { opacity: 0; scale: 1.3; } }
/* 全亮以后：黄色光点沿整条路流过去，循环（只在 S0） */
#p26 .p26-fl { position: absolute; left: 0; top: 0; overflow: visible; pointer-events: none; }
#p26 .p26-fl path { fill: none; stroke: var(--yel); stroke-width: 6; stroke-linecap: round; stroke-dasharray: .03 1.2; stroke-dashoffset: .03; opacity: 0; filter: drop-shadow(0 0 6px rgba(245, 196, 0, .9)); }
@keyframes p26flow { 0% { stroke-dashoffset: .03; opacity: 1; } 70% { stroke-dashoffset: -1; opacity: 1; } 70.1%, 100% { stroke-dashoffset: -1; opacity: 0; } }
#p26.cur[data-s="0"] .p26-fl path { animation: p26flow 4600ms cubic-bezier(.45, 0, .4, 1) 2500ms infinite; }
#p26.cur.back[data-s="0"] .p26-fl path { animation-delay: 300ms; }

/* ---------- S1–S3：三块深色面板，一步一块 ---------- */
#p26 .p26-tko { position: absolute; left: 0; top: 0; }
#p26 .p26-tk { position: absolute; left: 96px; top: 232px;   /* v21 188→232：标题和面板之间留够空 */ width: 1408px; height: 298px; display: grid; grid-template-columns: repeat(3, 432px); column-gap: 56px; }
#p26 .p26-c { position: relative; isolation: isolate; height: 298px; transition-duration: 640ms; transition-timing-function: var(--ez-out); }
#p26 .p26-c:not(.on) { translate: 0 80px !important; rotate: -2.5deg; }
#p26 .p26-cf { position: relative; z-index: 1; height: 298px; padding: 16px; border: 1.5px solid var(--line-2); border-radius: 20px; background: var(--panel); box-shadow: inset 0 0 36px rgba(244, 242, 236, .04); opacity: .5; transition: translate 460ms var(--ez-out), opacity 360ms var(--ez), border-color 300ms, box-shadow 300ms; }
#p26 .p26-act .p26-cf { translate: 0 -10px; opacity: 1; border-color: var(--yel); box-shadow: inset 0 0 28px rgba(245, 196, 0, .08), 0 0 0 6px rgba(245, 196, 0, .06), 0 0 32px rgba(245, 196, 0, .18); }
#p26 .p26-act .p26-no { background: var(--paper); border-color: var(--paper); color: var(--blk); }
#p26 .p26-ch { display: flex; align-items: center; gap: 14px; height: 48px; }
#p26 .p26-ch h3 { margin: 0; font-size: 34px; line-height: 1.2; font-weight: 600; -webkit-text-stroke: .015em currentColor; white-space: nowrap; }
#p26 .p26-ch h3.p26-en { font: 800 34px/1.2 var(--k-latin); -webkit-text-stroke: 0; letter-spacing: -.01em; }
#p26 .p26-mini { position: relative; margin-top: 14px; height: 200px; border-top: 1px solid var(--line); display: flex; align-items: center; justify-content: center; overflow: hidden; }
#p26 .p26-mini svg { display: block; }
/* 讲到哪块：一段话从面板底下往下抽出来（左边一道黄竖线）；平时整段藏在面板后面 */
#p26 .p26-tab { position: absolute; z-index: 0; left: 18px; right: 0; top: 320px; padding-left: 22px; opacity: 0; translate: 0 -100%; pointer-events: none; transition: translate 300ms var(--ez), opacity 120ms linear; }
#p26 .p26-tab::before { content: ''; position: absolute; left: 0; top: 7px; bottom: 7px; width: 4px; border-radius: 2px; background: var(--yel); }
#p26 .p26-act .p26-tab { translate: 0 0; opacity: 1; transition: translate 640ms var(--ez-out) 220ms, opacity 160ms linear 260ms; }
#p26[data-s="1"] .p26-c1 .p26-tab { transition-delay: 760ms, 800ms; }
#p26 .p26-tab p { margin: 0; font-size: 28px; line-height: 1.45; font-weight: 600; color: var(--fg); }
#p26 .p26-tab span { display: block; white-space: nowrap; }
/* ① P07：划线、黄下划线。往回翻不重播 */
#p26 .p26-m1 { display: flex; align-items: center; gap: 14px; }
#p26 .p26-m1-o { position: relative; font-size: 28px; line-height: 1.3; font-weight: 600; color: var(--mute); white-space: nowrap; }
#p26 .p26-m1-x { position: absolute; left: -4%; right: -4%; top: 52%; height: 4px; margin-top: -2px; border-radius: 2px; background: var(--rule); transform-origin: 0 50%; }
#p26 .p26-m1-ar { flex: none; overflow: visible; }
#p26 .p26-m1-ar circle { fill: var(--rule); }
#p26 .p26-m1-ar path { fill: none; stroke: var(--rule); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
#p26 .p26-m1-n { position: relative; margin-left: 4px; font-size: 30px; line-height: 1.2; font-weight: 600; color: var(--fg); white-space: nowrap; scale: 1.08; transform-origin: 50% 60%; }
#p26 .p26-m1-n b { position: relative; font-weight: inherit; }
#p26 .p26-m1-ul { position: absolute; left: -.04em; right: -.04em; bottom: -.12em; height: .16em; border-radius: 2px; background: var(--yel); transform-origin: 0 50%; }
#p26[data-s="1"]:not(.back) .p26-m1-o { animation: p26m1o 300ms var(--ez) 900ms both; }
#p26[data-s="1"]:not(.back) .p26-m1-x { animation: p26grow 280ms var(--ez) 900ms both; }
#p26[data-s="1"]:not(.back) .p26-m1-ul { animation: p26grow 460ms var(--ez-out) 1240ms both; }
#p26[data-s="1"]:not(.back) .p26-m1-n { animation: p26m1n 380ms cubic-bezier(.3, 1.5, .5, 1) 1280ms both; }
@keyframes p26m1o { from { color: var(--fg); } to { color: var(--mute); } }
@keyframes p26m1n { from { scale: 1; } to { scale: 1.08; } }
/* ② P16：四步循环圈。S2 重画一圈、四站弹出；光点只在 S2、本页是当前页时转，经过的站亮黄、数字变黑 */
#p26 .p26-m2 text { font: 600 20px var(--k-cjk); fill: var(--fg); }
#p26 .p26-m2 .p26-m2-n { font: 400 20px var(--k-disp); fill: var(--fg); }
#p26 .p26-m2-ring { fill: none; stroke: var(--rule); stroke-width: 2.5; stroke-dasharray: 1 1; }
#p26 .p26-m2-chev { fill: none; stroke: var(--rule); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
#p26 .p26-m2-st { fill: var(--panel); stroke: var(--rule); stroke-width: 2; }
#p26 .p26-m2-hl { fill: var(--yel); stroke: var(--yel); stroke-width: 2; opacity: 0; filter: drop-shadow(0 0 6px rgba(245, 196, 0, .7)); }
#p26 .p26-m2-dot { fill: var(--yel); filter: drop-shadow(0 0 5px rgba(245, 196, 0, .95)); }
#p26 .p26-m2-orb { transform-box: view-box; transform-origin: 198px 100px; rotate: 45deg; opacity: 0; }   /* 光点只在 S2 出现、转圈；别的状态不停在圈上压住箭头 */
#p26 .p26-m2-sg { transform-box: fill-box; transform-origin: 50% 50%; }
#p26[data-s="2"]:not(.back) .p26-m2-ring { animation: p26draw 800ms var(--ez) 420ms both; }
#p26[data-s="2"]:not(.back) .p26-m2-chev { animation: p26in 300ms linear 1100ms both; }
#p26[data-s="2"]:not(.back) .p26-m2-sg { animation: p26pop 380ms cubic-bezier(.3, 1.5, .5, 1) both; animation-delay: calc(520ms + var(--k) * 180ms); }
#p26.cur[data-s="2"] .p26-m2-orb { animation: p26orb 4.8s linear var(--b, 1300ms) infinite both, p26in 200ms linear var(--b, 1300ms) both; }
#p26.cur[data-s="2"] .p26-m2-hl { animation: p26hl 4.8s linear infinite both; animation-delay: calc(var(--b, 1300ms) + var(--t) - 80ms); }
#p26.cur[data-s="2"] .p26-m2-n { animation: p26hln 4.8s linear infinite both; animation-delay: calc(var(--b, 1300ms) + var(--t) - 80ms); }
#p26.back .p26-m2 { --b: 0ms; }
@keyframes p26orb { from { rotate: 45deg; } to { rotate: 405deg; } }
@keyframes p26hl { 0% { opacity: 0; } 2% { opacity: 1; } 16% { opacity: 0; } 100% { opacity: 0; } }
@keyframes p26hln { 0% { fill: var(--fg); } 2% { fill: var(--blk); } 11% { fill: var(--blk); } 16% { fill: var(--fg); } 100% { fill: var(--fg); } }
/* ③ P21：关系树。S3 描边重新长一遍，节点依次弹出 */
#p26 .p26-m3 path { fill: none; stroke: var(--rule); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1 1; }
#p26 .p26-m3-d { fill: var(--rule); }
#p26 .p26-m3-p rect { fill: var(--panel); stroke: var(--line-2); stroke-width: 1.5; }
#p26 .p26-m3-p text { font: 600 20px var(--k-cjk); fill: var(--fg); }
#p26 .p26-m3-root rect { stroke: var(--rule); stroke-width: 2; }
#p26 .p26-m3-l2 rect { stroke: var(--rule); }
#p26 .p26-m3-y rect { stroke: var(--yel); stroke-width: 2; filter: drop-shadow(0 0 6px rgba(245, 196, 0, .55)); }
#p26 .p26-m3-p, #p26 .p26-m3-d { transform-box: fill-box; transform-origin: 50% 50%; }
#p26[data-s="3"]:not(.back) .p26-m3 path { animation: p26draw 380ms var(--ez) both; animation-delay: calc(560ms + var(--k) * 150ms); }
#p26[data-s="3"]:not(.back) .p26-m3-p, #p26[data-s="3"]:not(.back) .p26-m3-d { animation: p26pop 320ms cubic-bezier(.3, 1.5, .5, 1) both; animation-delay: calc(560ms + var(--k) * 150ms); }

/* ---------- S4：一句话收住。左右对比：代码窗 → 光点 → 检查单；下面两句，右边盖章 ---------- */
#p26 .p26-sum { position: absolute; inset: 0; pointer-events: none; }
#p26 .p26-cw, #p26 .p26-jw { position: absolute; top: 266px; width: 320px; height: 200px; border: 1.5px solid var(--line-2); border-radius: 16px; background: var(--panel); box-shadow: inset 0 0 36px rgba(244, 242, 236, .04); transition-duration: 520ms; transition-timing-function: var(--ez-out); }
#p26 .p26-cw { left: 290px; }
#p26 .p26-jw { left: 990px; }
#p26 .p26-cw.on { transition-delay: 120ms; }
#p26 .p26-jw.on { transition-delay: 900ms; }
#p26 .p26-cw::before, #p26 .p26-jw::before { content: ''; position: absolute; left: 0; right: 0; top: 36px; border-top: 1px solid var(--line); }
#p26 .p26-wdots { position: absolute; left: 14px; top: 13px; width: 44px; height: 10px; background: radial-gradient(circle at 5px 5px, rgba(244, 242, 236, .36) 4px, transparent 4.6px), radial-gradient(circle at 21px 5px, rgba(244, 242, 236, .36) 4px, transparent 4.6px), radial-gradient(circle at 37px 5px, rgba(244, 242, 236, .36) 4px, transparent 4.6px); }
#p26 .p26-ai, #p26 .p26-me { position: absolute; right: 12px; top: 6px; display: flex; color: var(--yel); font-style: normal; }
#p26 .p26-ai { transform-origin: 50% 50%; }
#p26.cur[data-s="4"] .p26-ai { animation: p26tw 2400ms ease-in-out 600ms infinite; }
#p26 .p26-cb { position: absolute; height: 10px; border-radius: 5px; background: linear-gradient(90deg, rgba(244, 242, 236, .85) 0 var(--a), transparent var(--a) calc(var(--a) + 8px), rgba(244, 242, 236, .4) calc(var(--a) + 8px)) 0 0 / 100% 100% no-repeat; }
#p26 .p26-cc { position: absolute; width: 3px; height: 18px; margin-left: -1.5px; border-radius: 1.5px; background: var(--yel); box-shadow: 0 0 8px rgba(245, 196, 0, .85); opacity: 0; }
#p26.cur[data-s="4"]:not(.back) .p26-cb { animation: p26type 6s linear calc(560ms + var(--k) * 170ms) infinite both; }
#p26.cur[data-s="4"]:not(.back) .p26-cc { animation: p26caret 6s linear calc(560ms + var(--k) * 170ms) infinite both; }
#p26.cur.back[data-s="4"] .p26-cb { animation: p26type 6s linear calc(var(--k) * 170ms - 1500ms) infinite both; }
#p26.cur.back[data-s="4"] .p26-cc { animation: p26caret 6s linear calc(var(--k) * 170ms - 1500ms) infinite both; }
@keyframes p26type { 0% { background-size: 0 100%; opacity: 1; } 5% { background-size: var(--w0) 100%; opacity: 1; } 80% { background-size: var(--w0) 100%; opacity: 1; } 86% { opacity: 0; } 100% { background-size: 0 100%; opacity: 0; } }
@keyframes p26caret { 0% { opacity: 0; translate: 0 0; } .5% { opacity: 1; translate: 0 0; } 5% { opacity: 1; translate: var(--w) 0; } 6.5% { opacity: 0; translate: var(--w) 0; } 100% { opacity: 0; translate: var(--w) 0; } }
@keyframes p26tw { 0%, 100% { scale: 1; filter: drop-shadow(0 0 0 rgba(245, 196, 0, 0)); } 50% { scale: 1.14; filter: drop-shadow(0 0 8px rgba(245, 196, 0, .8)); } }
#p26 .p26-jr { position: absolute; left: 24px; height: 24px; display: flex; align-items: center; gap: 14px; }
#p26 .p26-jb { flex: none; overflow: visible; }
#p26 .p26-jb rect { fill: none; stroke: rgba(244, 242, 236, .5); stroke-width: 1.5; }
#p26 .p26-jb path { fill: none; stroke: var(--yel); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1 1; stroke-dashoffset: 0; filter: drop-shadow(0 0 4px rgba(245, 196, 0, .6)); }
#p26 .p26-jl { display: block; height: 10px; border-radius: 5px; background: rgba(244, 242, 236, .4); }
#p26.cur[data-s="4"]:not(.back) .p26-jb path { animation: p26tick 6s var(--ez) calc(1700ms + var(--k) * 260ms) infinite both; }
#p26.cur.back[data-s="4"] .p26-jb path { animation: p26tick 6s var(--ez) calc(var(--k) * 260ms - 1500ms) infinite both; }
@keyframes p26tick { 0% { stroke-dashoffset: 1; opacity: 1; } 4% { stroke-dashoffset: 0; opacity: 1; } 80% { stroke-dashoffset: 0; opacity: 1; } 86% { stroke-dashoffset: 0; opacity: 0; } 100% { stroke-dashoffset: 1; opacity: 0; } }
#p26 .p26-flw { position: absolute; left: 624px; top: 364.75px; width: 352px; height: 2.5px; border-radius: 2px; background: var(--rule); transform-origin: 0 50%; transition: opacity 80ms linear 720ms, scale 440ms var(--ez-out) 720ms; }
#p26 .p26-flw:not(.on) { translate: none !important; scale: 0 1; }
#p26 .p26-flw::before, #p26 .p26-flw::after, #p26 .p26-con::before, #p26 .p26-con::after, #p26 .p26-gl::before, #p26 .p26-gl::after { content: ''; position: absolute; top: 50%; width: 11px; height: 11px; margin-top: -5.5px; border-radius: 50%; background: var(--rule); }
#p26 .p26-flw::before, #p26 .p26-con::before, #p26 .p26-gl::before { left: -5px; }
#p26 .p26-flw::after, #p26 .p26-con::after, #p26 .p26-gl::after { right: -5px; }
#p26 .p26-fdot, #p26 .p26-gdot { position: absolute; z-index: 1; left: -7px; top: -5.75px; width: 14px; height: 14px; border-radius: 50%; background: var(--yel); box-shadow: 0 0 12px 3px rgba(245, 196, 0, .6); opacity: 0; }
#p26.cur[data-s="4"] .p26-fdot { animation: p26fdot 1600ms var(--ez-io) 1300ms infinite; }
#p26.cur.back[data-s="4"] .p26-fdot { animation-delay: 200ms; }
@keyframes p26fdot { 0% { translate: 0 0; opacity: 0; } 14% { opacity: 1; } 86% { opacity: 1; } 100% { translate: 352px 0; opacity: 0; } }
#p26 .p26-saw { position: absolute; left: 250px; width: 400px; top: 500px; display: flex; justify-content: center; }
#p26 .p26-sa { margin: 0; font-size: 56px; line-height: 1.2; font-weight: 600; -webkit-text-stroke: .015em currentColor; white-space: nowrap; }
#p26 .p26-sa.on { transition-delay: 300ms; }
#p26 .p26-stw { position: absolute; left: 950px; width: 400px; top: 489px; display: flex; justify-content: center; }
#p26 .p26-stp { position: relative; overflow: hidden; padding: 10px 30px 12px; border-radius: 9px; background: var(--yel); color: var(--blk); outline: 2px solid var(--yel); outline-offset: 5px; rotate: -3deg; box-shadow: 0 0 0 30px rgba(245, 196, 0, 0), 0 0 36px 0 rgba(245, 196, 0, .22); }
#p26 .p26-stp:not(.on) { scale: 1.6; rotate: -12deg; }
#p26 .p26-stp.on { transition-delay: 1150ms; }
#p26 .p26-stp b { display: block; font-size: 56px; line-height: 1.2; font-weight: 600; -webkit-text-stroke: .015em currentColor; white-space: nowrap; }
#p26 .p26-glint { position: absolute; top: -10%; bottom: -10%; left: -50%; width: 36%; background: linear-gradient(100deg, rgba(255, 255, 255, 0), rgba(255, 255, 255, .55), rgba(255, 255, 255, 0)); opacity: 0; pointer-events: none; }
#p26.cur[data-s="4"]:not(.back) .p26-stp { animation: p26thud 800ms ease-out 1300ms both; }
#p26.cur[data-s="4"] .p26-glint { animation: p26glint 5200ms ease-in-out 1700ms infinite; }
#p26.cur.back[data-s="4"] .p26-glint { animation-delay: 600ms; }
@keyframes p26thud { 0% { box-shadow: 0 0 0 0 rgba(245, 196, 0, .6), 0 0 0 0 rgba(245, 196, 0, 0); } 100% { box-shadow: 0 0 0 30px rgba(245, 196, 0, 0), 0 0 36px 0 rgba(245, 196, 0, .22); } }
@keyframes p26glint { 0% { translate: 0 0; opacity: 1; } 16% { translate: 560% 0; opacity: 1; } 16.1%, 100% { translate: 560% 0; opacity: 0; } }
#p26 .p26-sb { position: absolute; left: 0; right: 0; top: 662px; margin: 0; text-align: center; font-size: 34px; line-height: 1.45; font-weight: 600; color: var(--fg); }
#p26 .p26-sb.on { transition-delay: 1750ms; }
#p26 .p26-sbk { position: relative; display: inline-block; }
#p26 .p26-sbu { position: absolute; left: -.04em; right: -.04em; bottom: -.06em; height: .16em; border-radius: 2px; background: var(--yel); transform-origin: 0 50%; }
#p26.cur[data-s="4"]:not(.back) .p26-sbu { animation: p26grow 520ms var(--ez-out) 2100ms both; }

/* ---------- S5–S8：作业怎么评。左边：作业 + 三点（纸白选条反色叠上去）+ 一句「说到底」；右边深色面板讲当前这一条 ---------- */
#p26 .p26-ev { position: absolute; inset: 0; }
#p26 .p26-lc { position: absolute; left: 96px; top: 248px; width: 560px; }
#p26 .p26-lh { display: flex; align-items: center; gap: 18px; height: 56px; padding: 0 14px; }
#p26 .p26-lh h2 { margin: 0; font-size: 40px; line-height: 1.2; font-weight: 600; -webkit-text-stroke: .015em currentColor; white-space: nowrap; }
#p26 .p26-any { display: inline-flex; align-items: center; height: 38px; padding: 0 16px; border: 1.5px solid var(--yel); border-radius: 19px; color: var(--yel); font-size: 22px; font-weight: 600; white-space: nowrap; }
#p26 .p26-ls { position: relative; margin-top: 14px; padding-top: 14px; border-top: 1px solid var(--line-2); }
#p26 .p26-lk { margin: 0; height: 40px; padding: 0 14px; font-size: 22px; line-height: 32px; color: var(--mute); }
#p26 .p26-li { position: relative; z-index: 1; display: flex; align-items: center; gap: 18px; height: 76px; padding: 0 14px; }
#p26 .p26-li b { font-size: 30px; line-height: 1.2; font-weight: 600; white-space: nowrap; }
#p26 .p26-sel { position: absolute; z-index: 2; left: 0; right: 0; top: 60px; height: 64px; border-radius: 14px; background: var(--paper); mix-blend-mode: difference; transform-origin: 0 50%; transition: opacity 120ms linear 300ms, scale 520ms var(--ez-out) 300ms, translate 480ms var(--ez-out); }
#p26 .p26-sel:not(.on) { translate: none !important; scale: 0 1; }
#p26 .p26-lsum { margin-top: 22px; padding: 22px 14px 0; border-top: 1px dashed var(--line-2); display: flex; flex-direction: column; gap: 6px; }
#p26 .p26-lsum > span { font-size: 22px; line-height: 32px; color: var(--mute); }
#p26 .p26-lsum b { font-size: 30px; line-height: 44px; font-weight: 600; -webkit-text-stroke: .012em currentColor; white-space: nowrap; }
#p26 .p26-lsk { position: relative; display: inline-block; }
#p26 .p26-lsu { position: absolute; left: -.04em; right: -.04em; bottom: -.04em; height: .16em; border-radius: 2px; background: var(--yel); transform-origin: 0 50%; }
#p26.cur[data-s="5"]:not(.back) .p26-lsu { animation: p26grow 520ms var(--ez-out) 1100ms both; }
#p26 .p26-con { position: absolute; left: 666px; top: 409.75px; width: 78px; height: 2.5px; background: var(--rule); transform-origin: 0 50%; transition: opacity 80ms linear 560ms, scale 380ms var(--ez-out) 560ms, translate 480ms var(--ez-out); }
#p26 .p26-con:not(.on) { translate: none !important; scale: 0 1; }
#p26.s7 .p26-sel, #p26.s7 .p26-con { translate: 0 76px; }
#p26.s8 .p26-sel, #p26.s8 .p26-con { translate: 0 152px; }
#p26 .p26-dcw { position: absolute; left: 744px; top: 248px; width: 760px; height: 472px; transition-duration: 680ms; transition-timing-function: var(--ez-out); }
#p26 .p26-dcw.on { transition-delay: 160ms; }
#p26 .p26-dcw:not(.on) { translate: 140px 0 !important; rotate: 6deg; }
#p26 .p26-dc { position: relative; height: 100%; border: 1.5px solid var(--line-2); border-radius: 22px; background: var(--panel); box-shadow: inset 0 0 40px rgba(244, 242, 236, .04); overflow: hidden; }
#p26 .p26-df { position: absolute; inset: 0; padding: 62px 56px; opacity: 0; translate: 0 26px; pointer-events: none; transition: opacity 160ms linear, translate 0s linear 160ms; }
#p26 .p26-df.p26-on { opacity: 1; translate: 0 0; transition: opacity 260ms var(--ez) 200ms, translate 520ms var(--ez-out) 200ms; }
#p26 .p26-dn { position: absolute; right: 40px; bottom: -46px; font: 400 240px/1 var(--k-disp); color: transparent; -webkit-text-stroke: 2px rgba(244, 242, 236, .3); letter-spacing: .01em; }
#p26 .p26-df h3 { margin: 0; font-size: 52px; line-height: 1.2; font-weight: 600; -webkit-text-stroke: .015em currentColor; white-space: nowrap; }
#p26 .p26-df p { margin: 26px 0 0; font-size: 32px; line-height: 1.5; font-weight: 500; color: var(--fg-2); }
#p26 .p26-df p span { display: block; white-space: nowrap; }
/* 每条一个小图：只在讲到这一条、本页是当前页时动；不动的时候停在「做完了」的样子 */
#p26 .p26-di { position: absolute; left: 56px; top: 300px; overflow: visible; }
#p26 .p26-e-b { fill: none; stroke: var(--rule); stroke-width: 2; stroke-linejoin: round; }
#p26 .p26-e-l { fill: none; stroke: var(--line-2); stroke-width: 2.2; stroke-dasharray: 5 7; stroke-linecap: round; }
#p26 .p26-e-l2 { fill: none; stroke: var(--line); stroke-width: 1.5; }
#p26 .p26-e-i, #p26 .p26-e1s { fill: none; stroke: var(--yel); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
#p26 .p26-e1s path { vector-effect: non-scaling-stroke; }
#p26 .p26-e-c { fill: none; stroke: var(--rule); stroke-width: 2.2; stroke-linejoin: round; }
#p26 .p26-e-cf { fill: rgba(245, 196, 0, .24); opacity: 0; }
#p26 .p26-e-o { fill: none; stroke: var(--line-2); stroke-width: 1.5; }
#p26 .p26-e-h { fill: none; stroke: var(--yel); stroke-width: 2.5; filter: drop-shadow(0 0 6px rgba(245, 196, 0, .7)); }
#p26 .p26-e-me { fill: none; stroke: var(--fg); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
#p26 .p26-e-d { fill: var(--yel); opacity: 0; filter: drop-shadow(0 0 6px rgba(245, 196, 0, .9)); }
#p26 .p26-e-in { fill: none; stroke: var(--line-2); stroke-width: 1.5; }
#p26 .p26-e1a { fill: var(--yel); transform-box: fill-box; transform-origin: 0 50%; }
#p26 .p26-e1c { fill: rgba(245, 196, 0, .18); opacity: 0; }
#p26 .p26-e-y { fill: none; stroke: var(--yel); stroke-width: 2.2; }
#p26 .p26-e1s { transform-box: fill-box; transform-origin: 50% 50%; }
#p26 .p26-e2s { fill: var(--yel); transform-box: fill-box; transform-origin: 50% 50%; }
#p26 .p26-e3b { transform-box: fill-box; transform-origin: 10% 100%; }
#p26 .p26-e3b path { fill: var(--panel-2); stroke: var(--yel); stroke-width: 2; stroke-linejoin: round; }
#p26 .p26-e3l { fill: rgba(244, 242, 236, .5); }
#p26.cur .p26-df.p26-on .p26-e0a { animation: p26e0a 3600ms linear 400ms infinite both; }
#p26.cur .p26-df.p26-on .p26-e-cf { animation: p26e0c 3600ms linear 400ms infinite both; }
#p26.cur .p26-df.p26-on .p26-e0b { animation: p26e0b 3600ms linear 400ms infinite both; }
#p26.cur .p26-df.p26-on .p26-e-h { animation: p26e0h 3600ms linear 400ms infinite both; animation-delay: calc(400ms + var(--k) * 90ms); }
@keyframes p26e0a { 0%, 3% { opacity: 0; translate: 0 0; } 5% { opacity: 1; translate: 0 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); } 28% { opacity: 1; translate: 74px 0; } 30%, 100% { opacity: 0; translate: 74px 0; } }
@keyframes p26e0c { 0%, 28% { opacity: 0; } 32%, 44% { opacity: 1; } 54%, 100% { opacity: 0; } }
@keyframes p26e0b { 0%, 38% { opacity: 0; translate: 0 0; } 40% { opacity: 1; translate: 0 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); } 62% { opacity: 1; translate: var(--tx) var(--ty); } 64%, 100% { opacity: 0; translate: var(--tx) var(--ty); } }
@keyframes p26e0h { 0%, 62% { opacity: 0; } 66%, 90% { opacity: 1; } 96%, 100% { opacity: 0; } }
#p26.cur .p26-df.p26-on .p26-e1q { animation: p26e1q 3600ms linear 400ms infinite both; }
#p26.cur .p26-df.p26-on .p26-e1c { animation: p26e1c 3600ms linear 400ms infinite both; }
#p26.cur .p26-df.p26-on .p26-e1s { animation: p26e1s 3600ms ease-in-out 400ms infinite both; }
#p26.cur .p26-df.p26-on .p26-e1r { animation: p26e1r 3600ms linear 400ms infinite both; }
#p26.cur .p26-df.p26-on .p26-e1a { animation: p26e1a 3600ms var(--ez-out) 400ms infinite both; }
@keyframes p26e1q { 0%, 3% { opacity: 0; translate: 0 0; } 5% { opacity: 1; translate: 0 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); } 26% { opacity: 1; translate: 118px 0; } 28%, 100% { opacity: 0; translate: 118px 0; } }
@keyframes p26e1c { 0%, 26% { opacity: 0; } 30%, 50% { opacity: 1; } 58%, 100% { opacity: 0; } }
@keyframes p26e1s { 0%, 27%, 52%, 100% { scale: 1; rotate: 0deg; } 38% { scale: 1.18; rotate: 12deg; } }
@keyframes p26e1r { 0%, 50% { opacity: 0; translate: 0 0; } 52% { opacity: 1; translate: 0 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); } 73% { opacity: 1; translate: -118px 0; } 75%, 100% { opacity: 0; translate: -118px 0; } }
@keyframes p26e1a { 0%, 74% { opacity: 0; scale: 0 1; } 82%, 92% { opacity: 1; scale: 1 1; } 97%, 100% { opacity: 0; scale: 1 1; } }
#p26.cur .p26-df.p26-on .p26-e2s { animation: p26e2s 3600ms var(--ez-out) infinite both; animation-delay: calc(400ms + var(--k) * 520ms); }
@keyframes p26e2s { 0% { opacity: 0; scale: .7; } 8%, 70% { opacity: 1; scale: 1; } 78%, 100% { opacity: 0; scale: 1; } }
#p26 .p26-d2b { fill: none; stroke: var(--rule); stroke-width: 2; }
#p26 .p26-d2f { fill: var(--yel); opacity: 0; }
#p26 .p26-d2l { fill: rgba(244, 242, 236, .5); }
#p26 .p26-d2r { fill: none; stroke: var(--yel); stroke-width: 2; opacity: 0; transform-box: fill-box; transform-origin: 50% 50%; }
#p26 .p26-d2c path { fill: var(--panel); stroke: var(--rule); stroke-width: 2; stroke-linejoin: round; }
#p26 .p26-d2c { transform-box: fill-box; transform-origin: 0 0; }
#p26.cur .p26-df.p26-on .p26-d2c { animation: p26cur 2800ms var(--ez) 400ms infinite both; }
#p26.cur .p26-df.p26-on .p26-d2r { animation: p26rip 2800ms ease-out 400ms infinite; }
#p26.cur .p26-df.p26-on .p26-d2f { animation: p26fl 2800ms ease-out 400ms infinite; }
#p26.cur .p26-df.p26-on .p26-e3b { animation: p26e3b 2800ms var(--ez-out) 400ms infinite both; }
@keyframes p26cur { 0% { translate: 30px 24px; scale: 1; } 30% { translate: 0 0; scale: 1; } 36% { translate: 0 0; scale: .86; } 44% { translate: 0 0; scale: 1; } 76% { translate: 0 0; scale: 1; } 100% { translate: 30px 24px; scale: 1; } }
@keyframes p26rip { 0%, 35% { opacity: 0; scale: 1; } 37% { opacity: .95; scale: 1; } 72%, 100% { opacity: 0; scale: 3.6; } }
@keyframes p26fl { 0%, 35% { opacity: 0; } 38% { opacity: .22; } 62%, 100% { opacity: 0; } }
@keyframes p26e3b { 0%, 40% { opacity: 0; scale: .6; } 48%, 86% { opacity: 1; scale: 1; } 94%, 100% { opacity: 0; scale: 1; } }

/* ---------- S9–S10：交什么 + 作品卡 ---------- */
#p26 .p26-sub { position: absolute; inset: 0; }
#p26 .p26-dl { position: absolute; left: 96px; top: 345px; width: 880px; }
#p26 .p26-dl .p26-h { position: relative; font-size: 56px; }
#p26 .p26-gv { display: flex; align-items: center; gap: 22px; margin-top: 40px; }
#p26 .p26-gi { display: flex; align-items: center; gap: 14px; height: 96px; padding: 0 28px 0 22px; border: 1.5px solid var(--line-2); border-radius: 18px; background: var(--blk); transition-duration: 560ms; transition-timing-function: var(--ez-out); }
#p26 .p26-gi:not(.on) { translate: 0 60px !important; rotate: -2.5deg; }
#p26 .p26-gi > i { display: flex; color: var(--yel); font-style: normal; }
#p26 .p26-gi b { font-size: 30px; line-height: 1.2; font-weight: 600; white-space: nowrap; }
#p26 .p26-plus { flex: none; display: grid; place-items: center; width: 52px; height: 52px; border-radius: 50%; background: var(--yel); color: var(--blk); font-size: 24px; font-weight: 600; font-style: normal; }
/* 「一张作品卡」→ 右边的示例卡：一条线，光点流过去 */
#p26 .p26-gl { position: relative; flex: none; width: 184px; height: 2.5px; margin-left: 6px; border-radius: 2px; background: var(--rule); transform-origin: 0 50%; transition: opacity 80ms linear 980ms, scale 460ms var(--ez-out) 980ms; }
#p26 .p26-gl:not(.on) { translate: none !important; scale: 0 1; }
#p26.cur[data-s="9"] .p26-gdot { animation: p26gdot 1700ms var(--ez-io) 1700ms infinite; }
#p26.cur.back[data-s="9"] .p26-gdot { animation-delay: 300ms; }
@keyframes p26gdot { 0% { translate: 0 0; opacity: 0; } 14% { opacity: 1; } 86% { opacity: 1; } 100% { translate: 184px 0; opacity: 0; } }
#p26 .p26-dd { display: flex; align-items: center; margin: 44px 0 0; font-size: 30px; line-height: 1.45; font-weight: 600; }
#p26 .p26-dd .todo { margin-left: 14px; }
#p26 .p26-dd:has(.todo) { display: none; }   /* 截止时间还待定：整行先不显示，填上日期、删掉 .todo 就出来 */
/* 作品卡：黑卡、黄色内框（和导出的图一样），背后垫一张转了角的深灰卡 */
#p26 .p26-wcw { position: absolute; left: 1030px; top: 190px; width: 450px; height: 600px; transition-duration: 760ms; transition-timing-function: var(--ez-out); }
#p26 .p26-wcw.on { transition-delay: 300ms; }
#p26 .p26-wcw:not(.on) { translate: 200px 0 !important; rotate: 9deg; }
#p26 .p26-wbk { position: absolute; inset: 0; border: 1.5px solid var(--line-2); border-radius: 24px; background: var(--panel-2); rotate: 4deg; translate: 8px 6px; }
#p26 .p26-wc { position: absolute; inset: 0; display: flex; flex-direction: column; padding: 32px; border: 2px solid rgba(244, 242, 236, .3); border-radius: 24px; background: var(--blk); color: var(--fg); rotate: -2deg; }
#p26 .p26-wc::before { content: ''; position: absolute; inset: 9px; border: 2px solid var(--yel); border-radius: 16px; pointer-events: none; }
#p26 .p26-wc::after { content: ''; position: absolute; inset: 0; border-radius: inherit; background-image: var(--tex-grain-light); background-size: 260px; opacity: .07; pointer-events: none; }
#p26 .p26-wt { display: flex; justify-content: space-between; align-items: center; height: 34px; }
#p26 .p26-wk { font-size: 20px; line-height: 1.4; color: var(--mute); letter-spacing: .14em; }
#p26 .p26-wx { display: inline-flex; align-items: center; height: 32px; padding: 0 14px; border-radius: 16px; background: var(--yel); color: var(--blk); font-size: 20px; font-weight: 600; transition: opacity 200ms; }
#p26 .p26-wc:not(.p26-ex) .p26-wx { opacity: 0; }
#p26 .p26-wn { margin-top: 26px; font-size: 52px; line-height: 1.15; font-weight: 700; color: var(--fg); white-space: nowrap; }
#p26 .p26-wcut { display: block; flex: none; margin: 26px -32px 0; border-top: 2px dashed rgba(244, 242, 236, .22); }
#p26 .p26-wkl { margin-top: 22px; }
#p26 .p26-wl { margin: 12px 0 0; font-size: 27px; line-height: 1.6; color: rgba(244, 242, 236, .8); text-align: justify; }
/* S10 作品卡怎么做：三步，不加卡；第 1 步下面是 skill 压缩包的复制链接 */
#p26 .p26-sk { position: absolute; left: 96px; top: 250px; width: 860px; }
#p26 .p26-sk .p26-skh { position: relative; font-size: 56px; }
#p26 .p26-skl { margin: 44px 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 34px; }
#p26 .p26-skl li { display: flex; align-items: flex-start; gap: 22px; transition-duration: 520ms; transition-timing-function: var(--ez-out); }
#p26 .p26-skl li:not(.on) { translate: -36px 0 !important; }
#p26 .p26-skl .p26-no { width: 52px; height: 52px; font-size: 22px; background: var(--fg); border-color: var(--fg); color: var(--blk); }
#p26 .p26-skb { display: flex; flex-direction: column; gap: 8px; padding-top: 4px; }
#p26 .p26-skb b { font-size: 34px; line-height: 44px; font-weight: 600; -webkit-text-stroke: .012em currentColor; white-space: nowrap; }
#p26 .p26-skb span { font-size: 28px; line-height: 40px; color: var(--fg-2); white-space: nowrap; }
#p26 .p26-skcp { margin-top: 10px; }
`,
    mount(root, api) {
      const $ = (q) => root.querySelector(q), $$ = (q) => [...root.querySelectorAll(q)];

      /* ---------- S0：路线的第四段、第四站、终点挂上本页的类；进页时先摘掉亮，再按延时亮起 ---------- */
      const segs = $$('.rt-seg'), sts = $$('.rt-st'), prod = $('.rt-b'), bdg4 = $('.p26-bdg4');
      if (segs[3]) segs[3].classList.add('p26-s3');
      if (segs[4]) segs[4].classList.add('p26-s4');
      if (sts[3]) sts[3].classList.add('p26-st4');

      /* ---------- S10：作品卡 skill 的复制链接（按课件所在的网址拼出完整地址；本机 file:// 打开时也照拼，发布后才是能下载的链接） ---------- */
      api.qr($('.p26-skcp'), new URL(SKILL_ZIP, location.href).href, 0, '作品卡 skill');

      const blurInside = () => { const a = document.activeElement; if (a && root.contains(a) && a.blur) a.blur(); };
      return {
        on(s, o) {
          // 进页的准备阶段：第四站、终点、第 4 站圆牌先摘掉亮，正式切到 S0 时按延时亮起
          if (s === 0 && o.pre) { if (sts[3]) sts[3].classList.remove('lit'); if (prod) prod.classList.remove('lit'); if (bdg4) bdg4.classList.remove('p26-lit'); }
          blurInside();
        },
        leave: blurInside,
      };
    },
  });
})();
