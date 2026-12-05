/* P26 全课总结与作业（v12 黑底 ink，12 步）
   S0  整条路：P04 的路线图回来，前三站已亮；第四段路描边长出来 → 第四站变黄（外圈荡开一次）→ 最后一段画到「产品」→「产品」亮起、外圈荡开一次。
       全亮以后，一颗黄色光点沿整条路从 Demo 流到「产品」，循环。
       路线上方三根纸白挂绳（左端圆牌写第 2、3、4 站），今天的十个作品挂在绳上依次晃进来；硬件四个等第四站亮了再出来。
       缩略图：截图加半透明纸白边；没有截图的是深色方块里的黄色线描图标。
       进页前（o.pre）的画面：路线同一位置，前三站亮、第四站和「产品」不亮，第四、五段路没画，没有缩略图和挂绳。
   S1–S3 三件事，一步一块：路线换成 route.js 的小地图（mini: 1），缩到底部；三块深色面板浮上来。讲到哪块，哪块往上抬一点、描一圈黄边，
       一段话从面板底下抽出来（左边一道黄竖线），面板里的小图重播一遍；别的面板退到半透明：
       S1 Vibe：「编码能力」变弱、被一道纸白线划掉，「表达能力」放大、下面刷一道黄线（P07 那一幕）。
       S2 做软件：四步循环圈重新画一圈，四站依次弹出，黄色光点开始转，经过哪站哪站亮黄（P16）。
       S3 玩硬件：关系树描边重新长一遍（P21）：嵌入式 → 传感器 / 主控 / 执行器 / 固件，主控再分三杈。
   S4  一句话：左右对比。左边一个代码窗，代码一行一行打出来（黄色光标，循环）；右边一张检查单，黄勾一条条打上（循环）；
       两块之间一条线，黄色光点从代码流向检查单。左边下面「代码交给 AI」，右边下面「判断留给自己」盖章落下（落下时荡开一圈光，隔一会儿扫一道光）；
       最下面一句「判断好不好，就是今天的作业」，「今天的作业」下面刷一道黄线。
   S5  作业：六个关键词细框依次浮上来；点选变纸白、往上抬；选够两个，卡和「你的产品」框之间连上纸白线，框亮成黄色，黄色光点顺着线流进框里（点卡不翻页）。
   S6–S9 怎么评，一条一条讲：左边评分单列出四条，纸白选条（反色叠上去，压住的字变黑）和连线跟着往下走；右边深色面板讲当前这一条，
       每条配一个会动的小图：有意思 / 有用（星星闪、扳手拧）、好不好用（光标点按钮、荡开一圈）、流不流畅（光点顺着波浪滑过去）、符不符合要求（六个小块亮起两个）。
   S10 交什么：一个链接、加、一张作品卡；一条线从「一张作品卡」连到右边甩进来的作品卡示例（键盘试音盒：黑卡、黄色内框，背后垫一张深灰卡）。
   S11 作品卡：左边换成四格表；点「我来填」清空可填，卡片实时更新；「存成图片」导出 1080×1440 的 PNG（黑底配色，和屏幕上的卡一样）。不保存任何内容，刷新即清空。
   往回翻：错开延时清零，小图不重播，循环动画直接从画好的样子接着转。屏上不摆链接字：示例链接只进卡上的「复制链接」按钮。 */
(() => {
  const CJK = '"PingFang SC","Hiragino Sans GB","Noto Sans SC","Source Han Sans SC","Microsoft YaHei",sans-serif';
  const LAT = '"Inter Tight","PingFang SC","Hiragino Sans GB",sans-serif';
  const IMG = 'assets/v11/img/p26/';
  const PIANO_URL = 'https://vibecoding-piano.xiawa220.chatgpt.site/';   // 内容稿 10.3：键盘试音盒 1.0 的线上地址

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
    { t: '控电脑', ic: 'pc', g: 4 },
    { t: '给宠物换形象', ic: 'pet', g: 4 },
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
  // ③ P21：横向关系树。嵌入式 → 四枝；主控再分三杈（配色同 P21：根纸白框，主控黄框带光，四枝细框，三杈纸白框）
  const m3 = (() => {
    const pill = (x, y, w, h, t, cls, k, rr = h / 2) => `<g class="p26-m3-p${cls ? ' ' + cls : ''}" style="--k:${k}"><rect x="${x}" y="${y - h / 2}" width="${w}" height="${h}" rx="${rr}"/><text x="${x + w / 2}" y="${y + 7}" text-anchor="middle">${t}</text></g>`;
    const ln = (d, k) => `<path pathLength="1" style="--k:${k}" d="${d}"/>`;
    const B = [33, 78, 123, 168], S = [40, 78, 116];
    let s = ln('M90 100H110', 0) + ln('M110 33V168', 1) + ln(B.map((y) => `M110 ${y}H128`).join(''), 2);
    s += ln('M212 78H232', 3) + ln('M232 40V116', 4) + ln(S.map((y) => `M232 ${y}H250`).join(''), 5);
    s += `<circle class="p26-m3-d" style="--k:1" cx="110" cy="100" r="4.5"/><circle class="p26-m3-d" style="--k:4" cx="232" cy="78" r="4.5"/>`;
    s += pill(6, 100, 84, 34, '嵌入式', 'p26-m3-root', 0, 9);
    ['传感器', '主控', '执行器', '固件'].forEach((t, i) => { s += pill(128, B[i], 84, 34, t, i === 1 ? 'p26-m3-y' : '', 3); });
    ['单片机芯片', '开发板', '小电脑'].forEach((t, i) => { s += pill(250, S[i], 128, 32, t, 'p26-m3-l2', 6, 8); });
    return `<svg class="p26-m3" viewBox="0 0 396 198" width="396" height="198" aria-label="嵌入式：传感器、主控、执行器、固件；主控分单片机芯片、开发板、小电脑">${s}</svg>`;
  })();
  // 面板底下抽出来的话照抄内容稿，手动断行；做软件那块的四步名已经在循环圈里，只留后半句。课上不真拆机：玩硬件那句说「看拆机图」
  const TK = [
    { t: 'Vibe Coding', en: 1, m: m1, tab: ['编程从拼「编码能力」，', '变成拼「表达能力」'] },
    { t: '做软件', m: m2, tab: ['按四步法，做出电脑和手机上', '真正能用的产品'] },
    { t: '玩硬件', m: m3, tab: ['看拆机图、看懂 Moji，', '分清嵌入式和主控的三大类，', '从上手、控电脑', '一路玩到闪光灯'] },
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

  /* ---------- S5：六个关键词。小字照抄内容稿的表（v11.3：机器人不合唱、闪光灯只讲跟着音乐变）
     v16：屏 11 去掉了 API、TTS 那张图（用户），「接 API」「TTS」的小字从「手机桌宠」改指硬件篇的 Moji（连网问云端大模型、从喇叭说出来） ---------- */
  const KW = [
    { k: '摄像头', ic: 'cam', s: ['试音盒 2.0', '隔空弹奏'] },
    { k: '接 API', ic: 'api', s: ['Moji 连网找大模型'] },
    { k: 'TTS', ic: 'tts', s: ['Moji 把回答说出来'] },
    { k: '双端', ic: 'dual', s: ['手机钢琴', '闪光灯里电脑控手机'] },
    { k: '机器人调动', ic: 'robot', s: ['控电脑'] },
    { k: '定位', ic: 'pin', s: ['手机能调用的硬件', '闪光灯的位置感知'] },
  ];
  // 卡片几何：六张一排（左 96，宽 218，间距 20）。连线从选中卡的底（卡上抬了 6px）下到总线，再汇到「你的产品」框顶
  const KW_TOP = 330, KW_H = 250, KW_W = 218, KW_G = 20, KW_Y0 = KW_TOP + KW_H - 6, BUS = 622, BOX = { x: 640, y: 662, w: 320, h: 88 };
  const kwX = (i) => 96 + i * (KW_W + KW_G) + KW_W / 2;
  const kwPath = (i) => { const x = kwX(i), r = 14, c = BOX.x + BOX.w / 2, s = x < c ? 1 : -1; return `M${x} ${KW_Y0}V${BUS - r}Q${x} ${BUS} ${x + s * r} ${BUS}H${c - s * r}Q${c} ${BUS} ${c} ${BUS + r}V${BOX.y}`; };

  /* ---------- S6–S9：四条评判标准。大字是问题，说明句小一号；每条配一个会动的小图（只画图，不加字） ---------- */
  const CRIT = [
    ['有意思，还是有用', ['作品有没有让人想玩的点，', '或者能解决一个实际问题？']],
    ['好不好用', ['实际拿来用的时候，交互顺不顺手？']],
    ['流不流畅', ['整个产品跑下来，有没有卡顿？']],
    ['符不符合要求', ['有没有真用上至少两个关键词？']],
  ];
  const WAVE = 'M12 55C32 15 62 15 82 55S132 95 152 55S202 15 222 55';
  const PILL = (i) => [8 + (i % 3) * 78, 18 + Math.floor(i / 3) * 44];
  const DI = [
    // 有意思（星星闪）/ 有用（扳手拧）
    `<path class="p26-d1s" d="M54 15C56.5 41 60 48 94 55C60 62 56.5 69 54 95C51.5 69 48 62 14 55C48 48 51.5 41 54 15Z"/>` +
    `<path class="p26-d1s p26-d1t" d="M106 8C106.8 17 108 18.5 116 20C108 21.5 106.8 23 106 32C105.2 23 104 21.5 96 20C104 18.5 105.2 17 106 8Z"/>` +
    `<path class="p26-d1v" d="M138 92L156 18"/>` +
    `<g class="p26-d1w"><g transform="translate(172 18) scale(2.9)"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></g></g>`,
    // 好不好用：光标点按钮，荡开一圈
    `<rect class="p26-d2f" x="16" y="30" width="140" height="50" rx="25"/><rect class="p26-d2b" x="16" y="30" width="140" height="50" rx="25"/>` +
    `<rect class="p26-d2l" x="48" y="51" width="76" height="8" rx="4"/><circle class="p26-d2r" cx="128" cy="62" r="10"/>` +
    `<g class="p26-d2c"><path d="M128 62V96L137 88L144 102L151 99L144 85H156Z"/></g>`,
    // 流不流畅：光点顺着波浪匀速滑过去
    `<path class="p26-d3t" d="${WAVE}"/><path class="p26-d3c" pathLength="1" d="${WAVE}"/><circle class="p26-d3a" cx="12" cy="55" r="5"/><circle class="p26-d3a" cx="222" cy="55" r="5"/>`,
    // 符不符合要求：六个小块里亮起两个
    [0, 1, 2, 3, 4, 5].map((i) => { const [x, y] = PILL(i); return `<rect class="p26-d4p" x="${x}" y="${y}" width="66" height="30" rx="15"/>`; }).join('') +
    [0, 4].map((i, j) => { const [x, y] = PILL(i); return `<g class="p26-d4y" style="--j:${j}"><rect x="${x}" y="${y}" width="66" height="30" rx="15"/><path d="M${x + 23} ${y + 15.5}l6.5 6.5 13-13"/></g>`; }).join(''),
  ];
  const EX = { name: '键盘试音盒', line: '点鼠标、按键盘都能弹的钢琴', kws: [0, 3], url: PIANO_URL };

  Deck.page({
    id: 'p26', mod: 3, short: '总结作业', title: '全课总结与作业', states: 12, lift: [60, 28, 28, 28, 40, 40, 60, 60, 60, 60, 30, 30], theme: 'ink',
    steps: ['整条路', 'Vibe', '做软件', '玩硬件', '一句话', '作业', '有意思', '好用', '流畅', '要求', '交什么', '作品卡'],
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

<section class="p26-hw5 fx-fade" data-in="5" data-out="6">
  <h2 class="p26-h p26-h5" data-in="5">做一个产品，方向不限<span class="todo">待定</span></h2>
  <div class="p26-r5 fx-pop" data-in="5" style="--i:2"><i class="p26-ok">${TICK}</i><b>至少用到两个</b></div>
  <div class="p26-kws">${KW.map((d, i) => `<button type="button" class="p26-kw" data-ix data-in="5" style="--i:${i + 1}" aria-pressed="false"><span class="p26-kw-c"><i class="p26-kw-tk">${TICK}</i><i class="p26-kw-ic">${ic(d.ic, 52, 2)}</i><b class="p26-kw-n">${d.k}</b><span class="p26-kw-s">${d.s.map((l) => `<span>${l}</span>`).join('')}</span></span></button>`).join('')}</div>
  <svg class="p26-kln" viewBox="0 0 1600 900" width="1600" height="900" aria-hidden="true">${KW.map((_, i) => `<g class="p26-kl"><path class="p26-kll" pathLength="1" d="${kwPath(i)}"/><path class="p26-klf" pathLength="1" d="${kwPath(i)}"/><circle cx="${kwX(i)}" cy="${KW_Y0}" r="5.5"/></g>`).join('')}<circle class="p26-kl-end" cx="${BOX.x + BOX.w / 2}" cy="${BOX.y}" r="5.5"/></svg>
  <div class="p26-mine fx-fade" data-in="5" style="--i:8"><i class="p26-mine-o"></i><i class="p26-mine-c"></i><span class="p26-mine-t">你的产品</span></div>
</section>

<section class="p26-ev fx-fade" data-in="6" data-out="10">
  <div class="p26-lc" data-in="6">
    <header class="p26-lh"><h2>怎么评</h2><span class="todo">待定</span></header>
    <div class="p26-ls"><i class="p26-sel" data-in="6"></i>${CRIT.map(([q], i) => `<div class="p26-li"><i class="p26-no">0${i + 1}</i><b>${q}</b></div>`).join('')}</div>
  </div>
  <i class="p26-con" data-in="6"></i>
  <div class="p26-dcw" data-in="6"><div class="p26-dc">${CRIT.map(([q, s], i) => `<div class="p26-df" data-at="${6 + i}-${6 + i}:p26-on"><b class="p26-dn">0${i + 1}</b><h3>${q}</h3><p>${s.map((l) => `<span>${l}</span>`).join('')}</p><svg class="p26-di p26-di${i + 1}" viewBox="0 0 240 110" width="240" height="110" aria-hidden="true">${DI[i]}</svg></div>`).join('')}</div></div>
</section>

<section class="p26-sub fx-fade" data-in="10">
  <div class="p26-dl" data-out="11">
    <h2 class="p26-h" data-in="10">交什么<span class="todo">待定</span></h2>
    <div class="p26-gv">
      <div class="p26-gi" data-in="10" style="--i:1"><i>${ic('link', 44, 2.2)}</i><b>一个能打开的链接</b></div>
      <i class="p26-plus fx-pop" data-in="10" style="--i:3">加</i>
      <div class="p26-gi" data-in="10" style="--i:4"><i>${ic('card', 44, 2.2)}</i><b>一张作品卡</b></div>
      <i class="p26-gl" data-in="10"><i class="p26-gdot"></i></i>
    </div>
    <p class="p26-dd" data-in="10" style="--i:6">截止时间<span class="todo">待定</span></p>
  </div>
  <div class="p26-fm" data-in="11" data-ix>
    <label class="p26-fk" for="p26-name"><i>01</i>作品名</label>
    <input id="p26-name" class="p26-fi" name="name" maxlength="16" placeholder="一个名字" autocomplete="off" spellcheck="false" readonly>
    <label class="p26-fk" for="p26-line"><i>02</i>一句话</label>
    <div class="p26-fw"><input id="p26-line" class="p26-fi" name="line" maxlength="20" placeholder="它是干什么的，或者好玩在哪，不超过 20 个字" autocomplete="off" spellcheck="false" readonly><em class="p26-fn">0/20</em></div>
    <span class="p26-fk"><i>03</i>用到的关键词</span>
    <div class="p26-fkw">${KW.map((d, i) => `<button type="button" data-k="${i}" aria-pressed="false" disabled>${d.k}</button>`).join('')}</div>
    <label class="p26-fk" for="p26-url"><i>04</i>作品链接</label>
    <input id="p26-url" class="p26-fi p26-fu" name="url" maxlength="300" inputmode="url" placeholder="贴上作品链接" autocomplete="off" spellcheck="false" readonly>
  </div>
  <div class="p26-fb" data-in="11" style="--i:2"><button type="button" class="p26-btn p26-pri p26-bf">我来填</button><button type="button" class="p26-btn p26-bs">存成图片</button></div>
  <div class="p26-wcw" data-in="10"><i class="p26-wbk"></i><div class="p26-wc p26-ex" data-ix>
    <div class="p26-wt"><span class="p26-wk">作品卡</span><span class="p26-wx">示例</span></div>
    <div class="p26-wn" data-ph="作品名"></div>
    <div class="p26-wl" data-ph="一句话"></div>
    <div class="p26-wsp"></div>
    <i class="p26-wcut"></i>
    <span class="p26-wk p26-wkl">用到的关键词</span>
    <div class="p26-wtg">${KW.map((d) => `<span class="p26-wtag">${d.k}</span>`).join('')}</div>
    <i class="p26-wcut"></i>
    <div class="p26-wf"><span class="p26-wk">链接</span><div class="p26-wq"></div></div>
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
#p26.s1 .p26-rtw { translate: 440px 712px; scale: .5; opacity: .55; }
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
#p26 .p26-tk { position: absolute; left: 96px; top: 188px; width: 1408px; height: 298px; display: grid; grid-template-columns: repeat(3, 432px); column-gap: 56px; }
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

/* ---------- S5：关键词细框 ---------- */
#p26 .p26-hw5 { position: absolute; inset: 0; }
#p26 .p26-h5 { left: 96px; top: 230px; }
#p26 .p26-r5 { position: absolute; right: 96px; top: 230px; height: 58px; display: flex; align-items: center; gap: 12px; }
#p26 .p26-r5 b { display: inline-flex; align-items: center; height: 52px; padding: 0 20px; border-radius: 9px; background: var(--yel); color: var(--blk); font-size: 28px; font-weight: 600; }
#p26 .p26-ok { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: var(--paper); color: var(--blk); font-style: normal; opacity: 0; scale: .4; transition: opacity 160ms, scale 320ms cubic-bezier(.3, 1.6, .5, 1); }
#p26 .p26-hw5.p26-two .p26-ok { opacity: 1; scale: 1; }
#p26 .p26-kws { position: absolute; left: 96px; top: ${KW_TOP}px; display: grid; grid-template-columns: repeat(6, ${KW_W}px); column-gap: ${KW_G}px; }
#p26 .p26-kw { position: relative; display: block; width: ${KW_W}px; height: ${KW_H}px; text-align: center; color: var(--fg); cursor: pointer; }
#p26 .p26-kw-c { position: relative; display: flex; flex-direction: column; align-items: center; height: 100%; padding: 26px 12px 0; border: 1.5px solid var(--line-2); border-radius: 18px; background: var(--blk); transition: translate 220ms var(--ez-out), border-color 180ms; }
#p26 .p26-kw:hover .p26-kw-c { border-color: rgba(244, 242, 236, .6); }
#p26 .p26-kw-c::before { content: ''; position: absolute; inset: -1.5px; border-radius: 18px; background: var(--paper); opacity: 0; transition: opacity 180ms; }
#p26 .p26-kw.p26-kon .p26-kw-c { translate: 0 -6px; border-color: var(--paper); }
#p26 .p26-kw.p26-kon .p26-kw-c::before { opacity: 1; }
#p26 .p26-kw-tk { position: absolute; right: 10px; top: 10px; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: var(--blk); color: var(--yel); font-style: normal; opacity: 0; scale: .4; transition: opacity 140ms, scale 300ms cubic-bezier(.3, 1.6, .5, 1); }
#p26 .p26-kw.p26-kon .p26-kw-tk { opacity: 1; scale: 1; }
#p26 .p26-kw-ic { position: relative; display: flex; color: var(--yel); font-style: normal; transition: color 180ms; }
#p26 .p26-kw-n { position: relative; margin-top: 12px; font-size: 30px; line-height: 1.3; font-weight: 600; -webkit-text-stroke: .012em currentColor; white-space: nowrap; transition: color 180ms; }
#p26 .p26-kw-s { position: relative; margin-top: 14px; padding-top: 14px; width: 100%; border-top: 1.5px dashed var(--line-2); font-size: 20px; line-height: 1.45; color: var(--fg-2); transition: color 180ms, border-color 180ms; }
#p26 .p26-kw-s span { display: block; white-space: nowrap; }
#p26 .p26-kw.p26-kon .p26-kw-ic, #p26 .p26-kw.p26-kon .p26-kw-n { color: var(--blk); }
#p26 .p26-kw.p26-kon .p26-kw-s { border-top-color: rgba(11, 11, 13, .3); color: rgba(11, 11, 13, .75); }
#p26 .p26-kln { position: absolute; left: 0; top: 0; overflow: visible; pointer-events: none; }
#p26 .p26-kll { fill: none; stroke: var(--rule); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1 1; stroke-dashoffset: 1; transition: stroke-dashoffset 480ms var(--ez); }
#p26 .p26-klf { fill: none; stroke: var(--yel); stroke-width: 6; stroke-linecap: round; stroke-dasharray: .06 1.2; stroke-dashoffset: .06; opacity: 0; filter: drop-shadow(0 0 6px rgba(245, 196, 0, .9)); }
#p26 .p26-kl circle, #p26 .p26-kl-end { fill: var(--rule); opacity: 0; transition: opacity 160ms; }
#p26 .p26-kl.p26-vis .p26-kll { stroke-dashoffset: 0; }
#p26 .p26-kl.p26-vis circle { opacity: 1; }
#p26.cur .p26-hw5.p26-two .p26-kl.p26-vis .p26-klf { animation: p26klf 1800ms linear 700ms infinite; }
@keyframes p26klf { 0% { stroke-dashoffset: .06; opacity: 1; } 90% { stroke-dashoffset: -1; opacity: 1; } 90.1%, 100% { stroke-dashoffset: -1; opacity: 0; } }
#p26 .p26-hw5.p26-two .p26-kl-end { opacity: 1; transition-delay: 380ms; }
#p26 .p26-mine { position: absolute; left: ${BOX.x}px; top: ${BOX.y}px; width: ${BOX.w}px; height: ${BOX.h}px; display: flex; align-items: center; justify-content: center; pointer-events: none; }
#p26 .p26-mine-o, #p26 .p26-mine-c { position: absolute; inset: 0; border-radius: 16px; }
#p26 .p26-mine-o { border: 2px dashed var(--line-2); transition: opacity 200ms; }
#p26 .p26-mine-c { background: var(--yel); box-shadow: 0 0 0 6px rgba(245, 196, 0, .12), 0 0 36px rgba(245, 196, 0, .35); opacity: 0; scale: .9; transition: opacity 220ms var(--ez), scale 380ms cubic-bezier(.3, 1.5, .5, 1); }
#p26 .p26-mine-t { position: relative; font-size: 30px; font-weight: 600; color: var(--mute); transition: color 200ms; }
#p26 .p26-hw5.p26-two .p26-mine-o { opacity: 0; }
#p26 .p26-hw5.p26-two .p26-mine-c { opacity: 1; scale: 1; transition-delay: 320ms; }
#p26 .p26-hw5.p26-two .p26-mine-t { color: var(--blk); transition-delay: 320ms; }

/* ---------- S6–S9：评分单（不加卡，纸白选条用反色叠上去）+ 深色讲解面板 ---------- */
#p26 .p26-ev { position: absolute; inset: 0; }
#p26 .p26-lc { position: absolute; left: 96px; top: 276px; width: 560px; }
#p26 .p26-lh { display: flex; align-items: center; height: 56px; padding: 0 14px; }
#p26 .p26-lh h2 { margin: 0; font-size: 40px; line-height: 1.2; font-weight: 600; -webkit-text-stroke: .015em currentColor; }
#p26 .p26-lh .todo { margin-left: 16px; }
#p26 .p26-ls { position: relative; margin-top: 14px; padding-top: 14px; border-top: 1px solid var(--line-2); }
#p26 .p26-li { position: relative; z-index: 1; display: flex; align-items: center; gap: 18px; height: 76px; padding: 0 14px; }
#p26 .p26-li b { font-size: 30px; line-height: 1.2; font-weight: 600; white-space: nowrap; }
#p26 .p26-sel { position: absolute; z-index: 2; left: 0; right: 0; top: 20px; height: 64px; border-radius: 14px; background: var(--paper); mix-blend-mode: difference; transform-origin: 0 50%; transition: opacity 120ms linear 420ms, scale 520ms var(--ez-out) 420ms, translate 480ms var(--ez-out); }
#p26 .p26-sel:not(.on) { translate: none !important; scale: 0 1; }
#p26 .p26-con { position: absolute; left: 666px; top: 397.75px; width: 78px; height: 2.5px; background: var(--rule); transform-origin: 0 50%; transition: opacity 80ms linear 700ms, scale 380ms var(--ez-out) 700ms, translate 480ms var(--ez-out); }
#p26 .p26-con:not(.on) { translate: none !important; scale: 0 1; }
#p26.s7 .p26-sel, #p26.s7 .p26-con { translate: 0 76px; }
#p26.s8 .p26-sel, #p26.s8 .p26-con { translate: 0 152px; }
#p26.s9 .p26-sel, #p26.s9 .p26-con { translate: 0 228px; }
#p26 .p26-dcw { position: absolute; left: 744px; top: 276px; width: 760px; height: 438px; transition-duration: 680ms; transition-timing-function: var(--ez-out); }
#p26 .p26-dcw.on { transition-delay: 160ms; }
#p26 .p26-dcw:not(.on) { translate: 140px 0 !important; rotate: 6deg; }
#p26 .p26-dc { position: relative; height: 100%; border: 1.5px solid var(--line-2); border-radius: 22px; background: var(--panel); box-shadow: inset 0 0 40px rgba(244, 242, 236, .04); overflow: hidden; }
#p26 .p26-df { position: absolute; inset: 0; padding: 62px 56px; opacity: 0; translate: 0 26px; pointer-events: none; transition: opacity 160ms linear, translate 0s linear 160ms; }
#p26 .p26-df.p26-on { opacity: 1; translate: 0 0; transition: opacity 260ms var(--ez) 200ms, translate 520ms var(--ez-out) 200ms; }
#p26 .p26-dn { position: absolute; right: 40px; bottom: -46px; font: 400 240px/1 var(--k-disp); color: transparent; -webkit-text-stroke: 2px rgba(244, 242, 236, .3); letter-spacing: .01em; }
#p26 .p26-df h3 { margin: 0; font-size: 52px; line-height: 1.2; font-weight: 600; -webkit-text-stroke: .015em currentColor; white-space: nowrap; }
#p26 .p26-df p { margin: 26px 0 0; font-size: 32px; line-height: 1.5; font-weight: 500; color: var(--fg-2); }
#p26 .p26-df p span { display: block; white-space: nowrap; }
/* 每条一个小图：只在讲到这一条、本页是当前页时动；不动的时候停在画好的样子 */
#p26 .p26-di { position: absolute; left: 56px; top: 282px; overflow: visible; }
#p26 .p26-d1s { fill: none; stroke: var(--yel); stroke-width: 2.5; stroke-linejoin: round; transform-box: fill-box; transform-origin: 50% 50%; }
#p26 .p26-d1v { stroke: var(--line-2); stroke-width: 2; stroke-linecap: round; }
#p26 .p26-d1w path { fill: none; stroke: var(--yel); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
#p26 .p26-d1w { transform-box: fill-box; transform-origin: 72% 28%; }
#p26.cur .p26-df.p26-on .p26-d1s { animation: p26tw 1800ms ease-in-out 500ms infinite; }
#p26.cur .p26-df.p26-on .p26-d1t { animation-delay: 1100ms; }
#p26.cur .p26-df.p26-on .p26-d1w { animation: p26wr 1800ms ease-in-out 800ms infinite; }
@keyframes p26wr { 0%, 100% { rotate: 0deg; } 35% { rotate: -16deg; } 60% { rotate: 4deg; } }
#p26 .p26-d2b { fill: none; stroke: var(--rule); stroke-width: 2; }
#p26 .p26-d2f { fill: var(--yel); opacity: 0; }
#p26 .p26-d2l { fill: rgba(244, 242, 236, .5); }
#p26 .p26-d2r { fill: none; stroke: var(--yel); stroke-width: 2; opacity: 0; transform-box: fill-box; transform-origin: 50% 50%; }
#p26 .p26-d2c path { fill: var(--panel); stroke: var(--rule); stroke-width: 2; stroke-linejoin: round; }
#p26 .p26-d2c { transform-box: fill-box; transform-origin: 0 0; }
#p26.cur .p26-df.p26-on .p26-d2c { animation: p26cur 2400ms var(--ez) 400ms infinite both; }
#p26.cur .p26-df.p26-on .p26-d2r { animation: p26rip 2400ms ease-out 400ms infinite; }
#p26.cur .p26-df.p26-on .p26-d2f { animation: p26fl 2400ms ease-out 400ms infinite; }
@keyframes p26cur { 0% { translate: 30px 24px; scale: 1; } 30% { translate: 0 0; scale: 1; } 36% { translate: 0 0; scale: .86; } 44% { translate: 0 0; scale: 1; } 76% { translate: 0 0; scale: 1; } 100% { translate: 30px 24px; scale: 1; } }
@keyframes p26rip { 0%, 35% { opacity: 0; scale: 1; } 37% { opacity: .95; scale: 1; } 72%, 100% { opacity: 0; scale: 3.6; } }
@keyframes p26fl { 0%, 35% { opacity: 0; } 38% { opacity: .22; } 62%, 100% { opacity: 0; } }
#p26 .p26-d3t { fill: none; stroke: var(--line-2); stroke-width: 2.5; stroke-linecap: round; }
#p26 .p26-d3c { fill: none; stroke: var(--yel); stroke-width: 5; stroke-linecap: round; stroke-dasharray: .07 1.2; stroke-dashoffset: .07; opacity: 0; filter: drop-shadow(0 0 6px rgba(245, 196, 0, .9)); }
#p26 .p26-d3a { fill: var(--rule); }
#p26.cur .p26-df.p26-on .p26-d3c { animation: p26d3 2400ms linear 400ms infinite; }
@keyframes p26d3 { 0% { stroke-dashoffset: .07; opacity: 1; } 85% { stroke-dashoffset: -1; opacity: 1; } 85.1%, 100% { stroke-dashoffset: -1; opacity: 0; } }
#p26 .p26-d4p { fill: none; stroke: var(--line-2); stroke-width: 1.5; }
#p26 .p26-d4y rect { fill: var(--yel); filter: drop-shadow(0 0 8px rgba(245, 196, 0, .45)); }
#p26 .p26-d4y path { fill: none; stroke: var(--blk); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
#p26 .p26-d4y { transform-box: fill-box; transform-origin: 50% 50%; }
#p26.cur .p26-df.p26-on .p26-d4y { animation: p26pl 3200ms var(--ez-out) calc(500ms + var(--j) * 420ms) infinite both; }
#p26.cur.back .p26-df.p26-on .p26-d4y { animation-delay: calc(var(--j) * 420ms - 900ms); }
@keyframes p26pl { 0% { opacity: 0; scale: .6; } 8% { opacity: 1; scale: 1; } 90% { opacity: 1; scale: 1; } 96%, 100% { opacity: 0; scale: 1; } }

/* ---------- S10–S11：交什么 + 作品卡 ---------- */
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
#p26.cur[data-s="10"] .p26-gdot { animation: p26gdot 1700ms var(--ez-io) 1700ms infinite; }
#p26.cur.back[data-s="10"] .p26-gdot { animation-delay: 300ms; }
@keyframes p26gdot { 0% { translate: 0 0; opacity: 0; } 14% { opacity: 1; } 86% { opacity: 1; } 100% { translate: 184px 0; opacity: 0; } }
#p26 .p26-dd { display: flex; align-items: center; margin: 44px 0 0; font-size: 30px; line-height: 1.45; font-weight: 600; }
#p26 .p26-dd .todo { margin-left: 14px; }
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
#p26 .p26-wn { margin-top: 26px; font-size: 52px; line-height: 1.15; font-weight: 700; color: var(--fg); }
#p26 .p26-wn.p26-sm { font-size: 40px; }
#p26 .p26-wn.p26-two { margin-top: 18px; line-height: 1.08; }
#p26 .p26-wl { margin-top: 12px; font-size: 28px; line-height: 1.45; color: rgba(244, 242, 236, .74); }
#p26 .p26-wn > span, #p26 .p26-wl > span { display: block; white-space: nowrap; }
#p26 .p26-wn:empty::before, #p26 .p26-wl:empty::before { content: attr(data-ph); color: rgba(244, 242, 236, .28); }
#p26 .p26-wsp { flex: 1; }
#p26 .p26-wcut { display: block; flex: none; margin: 0 -32px; border-top: 2px dashed rgba(244, 242, 236, .22); }
#p26 .p26-wkl { margin-top: 18px; }
#p26 .p26-wtg { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 12px 0 22px; }
#p26 .p26-wtag { display: flex; align-items: center; justify-content: center; height: 40px; border: 2px solid rgba(244, 242, 236, .26); border-radius: 20px; color: rgba(244, 242, 236, .6); font-size: 20px; white-space: nowrap; transition: background-color 200ms, color 200ms, border-color 200ms; }
#p26 .p26-wtag.p26-ck { background: var(--yel); border-color: var(--yel); color: var(--blk); font-weight: 600; }
#p26 .p26-wf { display: flex; align-items: center; justify-content: space-between; margin-top: 20px; height: 56px; }
/* 四格表：不加卡，输入框是深色细框 */
#p26 .p26-fm { position: absolute; left: 96px; top: 262px; width: 840px; display: grid; grid-template-columns: 200px 1fr; column-gap: 16px; row-gap: 20px; align-items: center; transition-duration: 560ms; transition-timing-function: var(--ez-out); }
#p26 .p26-fm:not(.on) { translate: 0 60px !important; }
#p26 .p26-fk { display: flex; align-items: center; gap: 12px; font-size: 24px; font-weight: 600; white-space: nowrap; }
#p26 .p26-fk i { display: grid; place-items: center; flex: none; width: 40px; height: 40px; border: 1.5px solid var(--line-2); border-radius: 9px; color: var(--fg); font: 700 20px/1 var(--k-mono); font-style: normal; }
#p26 .p26-fi { width: 100%; height: 58px; padding: 0 18px; border: 1.5px solid rgba(244, 242, 236, .5); border-radius: 12px; background: var(--panel); color: var(--fg); font: 600 28px/1.2 var(--k-cjk); outline: none; transition: border-color 160ms, box-shadow 160ms; }
#p26 .p26-fi::placeholder { color: var(--mute); font-size: 22px; font-weight: 400; }
#p26 .p26-fi:focus { border-color: var(--yel); box-shadow: 0 0 0 4px rgba(245, 196, 0, .16); }
#p26 .p26-fi[readonly] { border-style: dashed; border-color: var(--line-2); background: transparent; color: var(--fg-2); cursor: default; }
#p26 .p26-fw { position: relative; }
#p26 .p26-fw .p26-fi { padding-right: 70px; }
#p26 .p26-fn { position: absolute; right: 16px; top: 50%; translate: 0 -50%; font: 500 20px/1 var(--k-mono); font-style: normal; color: var(--mute); }
#p26 .p26-fu { font: 500 22px/1.2 var(--k-latin); }
#p26 .p26-fu::placeholder { font: 400 22px/1.2 var(--k-cjk); }
#p26 .p26-fkw { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
#p26 .p26-fkw button { height: 46px; border: 1.5px solid rgba(244, 242, 236, .5); border-radius: 23px; background: var(--blk); color: var(--fg); font-size: 22px; font-weight: 600; transition: background-color 160ms, color 160ms, border-color 160ms; }
#p26 .p26-fkw button[aria-pressed="true"] { background: var(--paper); border-color: var(--paper); color: var(--blk); }
#p26 .p26-fkw button:disabled { cursor: default; border-style: dashed; border-color: var(--line-2); background: transparent; color: var(--fg-2); }
#p26 .p26-fkw button:disabled[aria-pressed="true"] { border-style: solid; border-color: var(--paper); background: var(--paper); color: var(--blk); }
#p26 .p26-fb { position: absolute; left: 96px; top: 650px; display: flex; gap: 18px; }
#p26 .p26-btn { height: 60px; padding: 0 30px; border: 1.5px solid rgba(244, 242, 236, .5); border-radius: 14px; background: transparent; color: var(--fg); font-size: 28px; font-weight: 600; transition: translate 140ms var(--ez-out), box-shadow 160ms; }
#p26 .p26-btn:hover { translate: 0 -2px; }
#p26 .p26-btn:active { translate: 0 1px; }
#p26 .p26-btn.p26-pri { background: var(--yel); border-color: var(--yel); color: var(--blk); }
#p26 .p26-btn.p26-pri:hover { box-shadow: 0 0 24px rgba(245, 196, 0, .35); }
#p26 .p26-sub.p26-mine-on .p26-bf { display: none; }
`,
    mount(root, api) {
      const $ = (q) => root.querySelector(q), $$ = (q) => [...root.querySelectorAll(q)];

      /* ---------- S0：路线的第四段、第四站、终点挂上本页的类；进页时先摘掉亮，再按延时亮起 ---------- */
      const segs = $$('.rt-seg'), sts = $$('.rt-st'), prod = $('.rt-b'), bdg4 = $('.p26-bdg4');
      if (segs[3]) segs[3].classList.add('p26-s3');
      if (segs[4]) segs[4].classList.add('p26-s4');
      if (sts[3]) sts[3].classList.add('p26-st4');

      /* ---------- S5：点关键词卡 ---------- */
      const hw5 = $('.p26-hw5'), kws = $$('.p26-kw'), kls = $$('.p26-kl');
      const syncKw = () => {
        const sel = kws.map((k) => k.classList.contains('p26-kon')), two = sel.filter(Boolean).length >= 2;
        hw5.classList.toggle('p26-two', two);
        kls.forEach((l, i) => l.classList.toggle('p26-vis', two && sel[i]));
      };
      kws.forEach((k) => k.addEventListener('click', () => { const on = !k.classList.contains('p26-kon'); k.classList.toggle('p26-kon', on); k.setAttribute('aria-pressed', on); syncKw(); }));
      const resetKw = () => { kws.forEach((k) => { k.classList.remove('p26-kon'); k.setAttribute('aria-pressed', 'false'); }); syncKw(); };

      /* ---------- S11：作品卡 ---------- */
      const sub = $('.p26-sub'), wc = $('.p26-wc');
      const F = { name: $('#p26-name'), line: $('#p26-line'), url: $('#p26-url') };
      const chips = $$('.p26-fkw button'), tags = $$('.p26-wtag');
      const cName = wc.querySelector('.p26-wn'), cLine = wc.querySelector('.p26-wl'), cQ = wc.querySelector('.p26-wq'), cnt = $('.p26-fn');
      let ex = true, lastQ = null;
      const enc = (u) => u.replace(/[^\x00-\x7f]/gu, (c) => encodeURIComponent(c));
      const read = () => ({
        name: F.name.value.trim(), line: F.line.value.trim(), url: ex ? EX.url : F.url.value.trim(), ex,
        kws: chips.map((b, i) => (b.getAttribute('aria-pressed') === 'true' ? i : -1)).filter((i) => i >= 0),
      });

      /* 卡面排字：屏幕卡和导出图共用同一份断行。中文按词断（Intl.Segmenter），优先断在标点后，两行尽量匀；链接断在 / . - 后 */
      const CW = 382;                                            // 卡内容宽：450 − 边框 2×2 − 内边距 2×32
      const FN = (px) => `700 ${px}px ${CJK}`, FL = `400 28px ${CJK}`, FU = `500 20px ${LAT}`;
      const mctx = document.createElement('canvas').getContext('2d');
      const wOf = (t, font) => { mctx.font = font; return mctx.measureText(t).width; };
      const SEG = typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter('zh-CN', { granularity: 'word' }) : null;
      const NO_START = /^[，。、；：！？）」』》,.;:!?)\]…]/, NO_END = /[「『（《(\[]$/, SOFT_END = /[，。、；：！？,.;:!?\s]$/;
      const clip = (out, max, fits) => {
        if (out.length <= max) return out;
        out.length = max; let last = out[max - 1];
        while (last && !fits(last + '…')) last = Array.from(last).slice(0, -1).join('');
        out[max - 1] = last + '…'; return out;
      };
      function splitText(t, font, maxW, max) {
        if (!t) return [];
        const fits = (x) => wOf(x, font) <= maxW;
        if (fits(t)) return [t];
        const words = new Set(); if (SEG) for (const sg of SEG.segment(t)) words.add(sg.index);
        let best = null, bs = Infinity;
        for (let i = 1; i < t.length; i++) {
          const cc = t.charCodeAt(i); if (cc >= 0xdc00 && cc <= 0xdfff) continue;
          const a = t.slice(0, i).trimEnd(), b = t.slice(i).trimStart();
          if (!a || !b || NO_START.test(b) || NO_END.test(a) || !fits(a) || !fits(b)) continue;
          const la = Array.from(a).length, lb = Array.from(b).length;
          const sc = (SEG && !words.has(i) ? 40 : 0) + (SOFT_END.test(t.slice(0, i)) ? -16 : 0) + Math.abs(la - lb) * 2 + (la < lb ? 1 : 0);
          if (sc < bs) { bs = sc; best = [a, b]; }
        }
        if (best && max >= 2) return best;
        const out = []; let cur = '';
        for (const ch of Array.from(t)) { if (!cur || fits(cur + ch)) cur += ch; else { out.push(cur); cur = ch; } }
        out.push(cur);
        return clip(out, max, fits);
      }
      const showUrl = (u) => u.replace(/^https?:\/\//i, '').replace(/\/$/, '');
      function splitUrl(u, font, maxW, max) {
        if (!u) return [];
        const fits = (x) => wOf(x, font) <= maxW;
        const out = []; let cur = '';
        for (const tk of u.match(/[^/.\-_?&=#]*[/.\-_?&=#]?/g).filter(Boolean)) {
          if (fits(cur + tk)) { cur += tk; continue; }
          if (cur) out.push(cur);
          cur = '';
          for (const ch of Array.from(tk)) { if (!cur || fits(cur + ch)) cur += ch; else { out.push(cur); cur = ch; } }
        }
        if (cur) out.push(cur);
        return clip(out, max, fits);
      }
      const layout = (d) => {
        const big = !d.name || wOf(d.name, FN(52)) <= CW, np = big ? 52 : 40;
        return { np, nl: big ? (d.name ? [d.name] : []) : splitText(d.name, FN(40), CW, 2), ll: splitText(d.line, FL, CW, 2), ul: splitUrl(showUrl(d.url), FU, CW, 2) };
      };
      const putLines = (el, arr) => el.replaceChildren(...arr.map((l) => { const sp = document.createElement('span'); sp.textContent = l; return sp; }));
      const render = () => {
        const d = read(), L = layout(d);
        putLines(cName, L.nl); cName.classList.toggle('p26-sm', L.np === 40); cName.classList.toggle('p26-two', L.nl.length > 1);
        putLines(cLine, L.ll);
        tags.forEach((t, i) => t.classList.toggle('p26-ck', d.kws.includes(i)));
        cnt.textContent = `${Array.from(F.line.value).length}/20`;
        if (d.url !== lastQ) { lastQ = d.url; try { api.qr(cQ, d.url ? enc(d.url) : '', 0, '试玩'); } catch (e) { cQ.innerHTML = ''; } }   // 「复制链接」按钮，屏上不摆链接字
      };
      const setForm = (d) => {
        F.name.value = d.name; F.line.value = d.line; F.url.value = d === EX ? '' : d.url;   // 示例的链接只进卡上的按钮
        chips.forEach((b, i) => b.setAttribute('aria-pressed', d.kws.includes(i)));
      };
      const fill = () => {
        ex = false; wc.classList.remove('p26-ex'); sub.classList.add('p26-mine-on');
        setForm({ name: '', line: '', url: '', kws: [] });
        Object.values(F).forEach((i) => { i.readOnly = false; });
        chips.forEach((b) => { b.disabled = false; });
        $('.p26-bs').classList.add('p26-pri');
        render(); F.name.focus();
      };
      Object.values(F).forEach((i) => i.addEventListener('input', render));
      chips.forEach((b) => b.addEventListener('click', () => { if (ex) return; b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); render(); }));
      $('.p26-bf').addEventListener('click', fill);
      $('.p26-bs').addEventListener('click', () => save());
      setForm(EX); render();
      if (document.fonts && document.fonts.load) document.fonts.load(`500 20px "Inter Tight"`).then(render, () => {});

      /* ---------- 存成图片：canvas 画竖版 1080×1440（= 屏幕上 450×600 的卡 ×2.4），黑底、黄色内框、纸白字。导出图里写链接字，方便评的人打开 ---------- */
      function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
      function draw(d, L = layout(d)) {
        const K = 2.4, c = document.createElement('canvas'); c.width = 450 * K; c.height = 600 * K;
        const g = c.getContext('2d'); g.scale(K, K);
        const C = { blk: '#0B0B0D', fg: '#F4F2EC', fg2: 'rgba(244,242,236,.74)', mute: '#8E8B83', ph: 'rgba(244,242,236,.28)', cut: 'rgba(244,242,236,.22)', yel: '#F5C400', tb: 'rgba(244,242,236,.26)', tt: 'rgba(244,242,236,.6)' };   // 黑底配色，和屏幕上的卡一样
        const X0 = 34, X1 = 416, Y0 = 34, Y1 = 566;
        const spaced = (on) => { if ('letterSpacing' in g) g.letterSpacing = on ? '2.8px' : '0px'; };
        const text = (t, x, y, font, color, align = 'left') => { g.font = font; g.fillStyle = color; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(t, x, y); };
        const cut = (y) => { g.save(); g.setLineDash([6, 6]); g.strokeStyle = C.cut; g.lineWidth = 2; g.beginPath(); g.moveTo(0, y); g.lineTo(450, y); g.stroke(); g.restore(); };
        g.fillStyle = C.blk; g.fillRect(0, 0, 450, 600);
        rr(g, 12, 12, 426, 576, 16); g.lineWidth = 2; g.strokeStyle = C.yel; g.stroke();   // 黄色内框
        const topY = Y0 + 17;
        spaced(true); text('作品卡', X0, topY, `400 20px ${CJK}`, C.mute); spaced(false);
        if (d.ex) {
          g.font = `600 20px ${CJK}`; const bw = g.measureText('示例').width + 28, bh = 32;
          rr(g, X1 - bw, topY - bh / 2, bw, bh, bh / 2); g.fillStyle = C.yel; g.fill();
          text('示例', X1 - bw / 2, topY + .5, `600 20px ${CJK}`, C.blk, 'center');
        }
        const two = L.nl.length > 1; let y = Y0 + 34 + (two ? 18 : 26);
        const nl = L.nl.length ? L.nl : ['作品名'], nh = L.np * (two ? 1.08 : 1.15);
        nl.forEach((ln) => { text(ln, X0, y + nh / 2, FN(L.np), L.nl.length ? C.fg : C.ph); y += nh; });
        y += 12;
        const ll = L.ll.length ? L.ll : ['一句话'], lh = 28 * 1.45;
        ll.forEach((ln) => { text(ln, X0, y + lh / 2, FL, L.ll.length ? C.fg2 : C.ph); y += lh; });
        // 底部往上排：链接（最多两行）→ 小标题 → 虚线 → 关键词两行 → 小标题 → 虚线
        const rowH = 28, ul = L.ul.length ? L.ul : ['链接待填'];
        ul.forEach((ln, i) => text(ln, X0, Y1 - (ul.length - i) * rowH + rowH / 2, L.ul.length ? FU : `400 20px ${CJK}`, L.ul.length ? C.yel : C.ph));
        const labF = Y1 - ul.length * rowH - 6 - rowH / 2;
        spaced(true); text('链接', X0, labF, `400 20px ${CJK}`, C.mute); spaced(false);
        const cut2 = labF - rowH / 2 - 20; cut(cut2);
        const tagH = 40, gap = 10, tagW = (X1 - X0 - 2 * gap) / 3, row2 = cut2 - 22 - tagH, row1 = row2 - gap - tagH;
        KW.forEach((kw, i) => {
          const x = X0 + (i % 3) * (tagW + gap), ty = i < 3 ? row1 : row2, on = d.kws.includes(i);
          rr(g, x + 1, ty + 1, tagW - 2, tagH - 2, (tagH - 2) / 2);
          if (on) { g.fillStyle = C.yel; g.fill(); } else { g.lineWidth = 2; g.strokeStyle = C.tb; g.stroke(); }
          text(kw.k, x + tagW / 2, ty + tagH / 2 + .5, `${on ? 600 : 400} 20px ${CJK}`, on ? C.blk : C.tt, 'center');
        });
        const labK = row1 - 12 - rowH / 2;
        spaced(true); text('用到的关键词', X0, labK, `400 20px ${CJK}`, C.mute); spaced(false);
        cut(labK - rowH / 2 - 18);
        return c;
      }
      async function save() {
        try { if (document.fonts && document.fonts.load) await document.fonts.load(`500 20px "Inter Tight"`); } catch (e) { /* 字体没加载也照样画 */ }
        const d = read(), c = draw(d);
        c.toBlob((b) => {
          if (!b) return;
          const u = URL.createObjectURL(b), a = document.createElement('a');
          a.href = u; a.download = `作品卡${d.name ? '-' + d.name.replace(/[\\/:*?"<>|]/g, '') : ''}.png`;
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(() => URL.revokeObjectURL(u), 4000);
        }, 'image/png');
      }
      root.p26Card = { draw, read, fill, set: (d) => { setForm(d); render(); } };   // 自测用：导出图能直接拿来看

      const blurInside = () => { const a = document.activeElement; if (a && root.contains(a) && a.blur) a.blur(); };
      return {
        // 从别的页进来：关键词卡回到全没选（作品卡里填的字留着，刷新才清空）
        enter() { resetKw(); },
        on(s, o) {
          // 进页的准备阶段：第四站、终点、第 4 站圆牌先摘掉亮，正式切到 S0 时按延时亮起
          if (s === 0 && o.pre) { if (sts[3]) sts[3].classList.remove('lit'); if (prod) prod.classList.remove('lit'); if (bdg4) bdg4.classList.remove('p26-lit'); }
          if (s !== 11) blurInside();
        },
        leave: blurInside,
      };
    },
  });
})();
