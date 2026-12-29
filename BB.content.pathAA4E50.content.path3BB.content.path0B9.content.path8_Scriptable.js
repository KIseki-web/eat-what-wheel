// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: pink; icon-glyph: utensils;
// =========================================================
// 今天吃什么？· 软萌绘本风 iPhone 桌面小组件 (Scriptable)
// 100% 离线运行 · 无需翻墙 · 原创淡彩手绘风（ちいかわ氛围）
// ---------------------------------------------------------
// 用法：
// 1. 打开 Scriptable → 右上角「+」→ 粘贴本文件全部内容 → 命名「今天吃什么」
// 2. 点右下角运行一次：可抽取、管理菜单（增删改/切模板）、预览小/中/大组件
// 3. 回到桌面长按空白处 → 添加小组件 → 选 Scriptable（小号/中号/大号）
// 4. 长按桌面的小组件 → 编辑小组件 → Script 选「今天吃什么」
//    * 小技巧：在 Parameter 里填「奶茶,蛋糕,咖啡」（逗号分隔）
//      即可单独给这个桌面小组件指定专属菜单，能同时放多个！
// =========================================================

const DEFAULT_ITEMS = [
  { name: '日式拉面', emoji: '🍜' },
  { name: '麻辣烫', emoji: '🍲' },
  { name: '黄焖鸡米饭', emoji: '🍛' },
  { name: '脆皮炸鸡', emoji: '🍗' },
  { name: '寿司拼盘', emoji: '🍣' },
  { name: '香喷喷汉堡', emoji: '🍔' },
  { name: '酸辣米线', emoji: '🍜' },
  { name: '手工饺子', emoji: '🥟' },
  { name: '烤肉拌饭', emoji: '🍚' },
  { name: '番茄火锅', emoji: '🍲' },
];

const PRESETS = {
  '🍚 日常干饭': DEFAULT_ITEMS,
  '🍰 下午茶': [
    { name: '杨枝甘露', emoji: '🍮' },
    { name: '芋泥波波奶茶', emoji: '🥤' },
    { name: '草莓蛋糕', emoji: '🍰' },
    { name: '海盐生椰拿铁', emoji: '☕' },
    { name: '可颂三明治', emoji: '🥐' },
    { name: '抹茶冰淇淋', emoji: '🍨' },
    { name: '甜甜圈', emoji: '🍩' },
    { name: '薯条小吃', emoji: '🍟' },
  ],
  '🍢 夜宵': [
    { name: '烧烤串串', emoji: '🍢' },
    { name: '蒜蓉小龙虾', emoji: '🦐' },
    { name: '砂锅粥', emoji: '🍲' },
    { name: '烤冷面', emoji: '🌮' },
    { name: '韩式炸鸡', emoji: '🍗' },
    { name: '馄饨宵夜', emoji: '🥟' },
    { name: '炒河粉', emoji: '🍜' },
    { name: '章鱼小丸子', emoji: '🐙' },
  ],
  '🥗 轻食': [
    { name: '鸡胸肉沙拉', emoji: '🥗' },
    { name: '牛油果三明治', emoji: '🥪' },
    { name: '荞麦冷面', emoji: '🍜' },
    { name: '杂粮饭便当', emoji: '🍱' },
    { name: '水果酸奶碗', emoji: '🍓' },
    { name: '玉米蔬菜卷', emoji: '🌮' },
  ],
};

const COMMENTS = [
  '哇——！这顿一定超好吃♪',
  '小团子盖章：今天就吃它！',
  '吃饱饱，心情才会软乎乎哒～',
  '好耶！开开心心去干饭吧！',
  '不用纠结啦，冲鸭～',
];

const KEYWORD_EMOJI = [
  [/奶茶|波波|波霸|乌龙|果茶|杨枝|甘露/, '🥤'],
  [/咖啡|拿铁|美式|摩卡|卡布/, '☕'],
  [/蛋糕|甜品|提拉米苏|千层|慕斯|蛋挞/, '🍰'],
  [/冰淇淋|雪糕|冰沙/, '🍨'],
  [/甜甜圈|马卡龙/, '🍩'],
  [/可颂|面包|吐司|贝果/, '🥐'],
  [/三明治/, '🥪'],
  [/寿司|刺身|日料|饭团/, '🍣'],
  [/拉面|面|米线|粉|乌冬|意面|螺蛳粉|河粉/, '🍜'],
  [/火锅|麻辣烫|串串|冒菜|关东煮|砂锅|粥|汤/, '🍲'],
  [/烤肉|牛排|猪排|排骨/, '🥩'],
  [/烧烤|烤串|撸串/, '🍢'],
  [/炸鸡|鸡翅|鸡腿|烤鸡/, '🍗'],
  [/汉堡|麦当劳|肯德基/, '🍔'],
  [/薯条/, '🍟'],
  [/披萨/, '🍕'],
  [/饺子|馄饨|抄手|小笼包|包子|锅贴/, '🥟'],
  [/盖浇|咖喱|黄焖鸡|焖饭/, '🍛'],
  [/拌饭|炒饭|煲仔饭|卤肉饭|米饭/, '🍚'],
  [/便当|套餐/, '🍱'],
  [/沙拉|轻食|减脂/, '🥗'],
  [/卷|烤冷面|煎饼|手抓饼/, '🌮'],
  [/水果|草莓|蓝莓|酸奶/, '🍓'],
  [/虾|蟹|海鲜|烤鱼|酸菜鱼/, '🦐'],
];

const COLORS = {
  ink: new Color('#4A3E39'),
  inkSoft: new Color('#7E6E67'),
  cream: new Color('#FFFDF9'),
  sakuraSoft: new Color('#FFE6EE'),
  butter: new Color('#FFF2B2'),
  butterEdge: new Color('#DEC77A'),
  meadow: new Color('#E3F4DC'),
  meadowDark: new Color('#D1E9C6'),
  skyTop: new Color('#E5F4FF'),
  skyMid: new Color('#FFFDF8'),
  blush: new Color('#FF9DB8'),
  wood: new Color('#ECCBA5'),
  bunny: new Color('#EEF8FF'),
  daisyYellow: new Color('#FFE680'),
  sparkYellow: new Color('#FFF0A8'),
  chipPalette: ['#FFE6EE', '#FFF6CC', '#E2F4DC', '#DCF0FF', '#FFECDA', '#EFE6FF'],
};

const FM = FileManager.local();
const STATE_PATH = FM.joinPath(FM.documentsDirectory(), 'eat_what_chiikawa_state.json');

// ---------- 工具函数 ----------
function guessEmoji(text) {
  const s = String(text || '').trim();
  for (const [re, em] of KEYWORD_EMOJI) {
    if (re.test(s)) return em;
  }
  return '🍽️';
}

function roundedFont(size, bold = false) {
  try {
    return bold ? Font.boldRoundedSystemFont(size) : Font.mediumRoundedSystemFont(size);
  } catch (_) {
    return bold ? Font.boldSystemFont(size) : Font.systemFont(size);
  }
}

function loadState() {
  try {
    if (FM.fileExists(STATE_PATH)) {
      const parsed = JSON.parse(FM.readString(STATE_PATH));
      if (parsed && Array.isArray(parsed.items) && parsed.items.length > 0) {
        return {
          items: parsed.items.map((it) => ({
            name: String(it.name || '').trim().slice(0, 14),
            emoji: it.emoji || guessEmoji(it.name),
            enabled: it.enabled !== false,
          })).filter((it) => it.name),
          lastPick: parsed.lastPick || null,
          lastComment: parsed.lastComment || COMMENTS[0],
        };
      }
    }
  } catch (_) {}
  return {
    items: DEFAULT_ITEMS.map((it) => ({ name: it.name, emoji: it.emoji, enabled: true })),
    lastPick: DEFAULT_ITEMS[0],
    lastComment: COMMENTS[0],
  };
}

function saveState(st) {
  try {
    FM.writeString(STATE_PATH, JSON.stringify(st));
  } catch (_) {}
}

function parseParamItems(param) {
  if (!param || typeof param !== 'string') return null;
  const parts = param
    .split(/[,，、;\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length === 0) return null;
  return parts.map((name) => ({ name: name.slice(0, 14), emoji: guessEmoji(name), enabled: true }));
}

function pickRandom(pool, prevName) {
  if (!pool || pool.length === 0) return { name: '快去加菜单', emoji: '🍽️' };
  if (pool.length === 1) return pool[0];
  let candidates = pool.filter((it) => it.name !== prevName);
  if (candidates.length === 0) candidates = pool;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

// ---------- CoreGraphics 手绘软萌插画 ----------
function drawDaisy(dc, cx, cy, r) {
  const petalR = r * 0.56;
  for (let i = 0; i < 5; i++) {
    const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
    const px = cx + Math.cos(a) * r * 0.85;
    const py = cy + Math.sin(a) * r * 0.85;
    const rect = new Rect(px - petalR, py - petalR, petalR * 2, petalR * 2);
    dc.setFillColor(COLORS.cream);
    dc.fillEllipse(rect);
    dc.setStrokeColor(COLORS.ink);
    dc.setLineWidth(1.2);
    dc.strokeEllipse(rect);
  }
  const cr = r * 0.52;
  dc.setFillColor(COLORS.daisyYellow);
  dc.fillEllipse(new Rect(cx - cr, cy - cr, cr * 2, cr * 2));
}

function drawSparkle(dc, cx, cy, r, color) {
  const p = new Path();
  const ir = r * 0.34;
  p.move(new Point(cx, cy - r));
  p.addLine(new Point(cx + ir, cy - ir));
  p.addLine(new Point(cx + r, cy));
  p.addLine(new Point(cx + ir, cy + ir));
  p.addLine(new Point(cx, cy + r));
  p.addLine(new Point(cx - ir, cy + ir));
  p.addLine(new Point(cx - r, cy));
  p.addLine(new Point(cx - ir, cy - ir));
  p.closeSubpath();
  dc.addPath(p);
  dc.setFillColor(color);
  dc.fillPath();
  dc.addPath(p);
  dc.setStrokeColor(COLORS.ink);
  dc.setLineWidth(1.3);
  dc.strokePath();
}

function drawLineSeg(dc, x1, y1, x2, y2, color, width) {
  const p = new Path();
  p.move(new Point(x1, y1));
  p.addLine(new Point(x2, y2));
  dc.addPath(p);
  dc.setStrokeColor(color);
  dc.setLineWidth(width);
  dc.strokePath();
}

function drawMochiHero(dc, ox, oy, s) {
  const X = (v) => ox + v * s;
  const Y = (v) => oy + v * s;

  // Tiny nubby ears
  const earL = new Path();
  earL.move(new Point(X(28), Y(36)));
  earL.addCurve(new Point(X(42), Y(32)), new Point(X(24), Y(20)), new Point(X(39), Y(18)));
  dc.addPath(earL); dc.setFillColor(COLORS.cream); dc.fillPath();
  dc.addPath(earL); dc.setStrokeColor(COLORS.ink); dc.setLineWidth(2.6 * s); dc.strokePath();

  const earR = new Path();
  earR.move(new Point(X(68), Y(32)));
  earR.addCurve(new Point(X(82), Y(36)), new Point(X(71), Y(18)), new Point(X(86), Y(20)));
  dc.addPath(earR); dc.setFillColor(COLORS.cream); dc.fillPath();
  dc.addPath(earR); dc.setStrokeColor(COLORS.ink); dc.setLineWidth(2.6 * s); dc.strokePath();

  // Daisy hairpin on right ear
  drawDaisy(dc, X(79), Y(27), 5.6 * s);

  // Stubby legs
  dc.setFillColor(COLORS.cream);
  dc.fillEllipse(new Rect(X(39), Y(112), 14 * s, 11 * s));
  dc.setStrokeColor(COLORS.ink); dc.setLineWidth(2.4 * s);
  dc.strokeEllipse(new Rect(X(39), Y(112), 14 * s, 11 * s));

  dc.setFillColor(COLORS.cream);
  dc.fillEllipse(new Rect(X(59), Y(112), 14 * s, 11 * s));
  dc.setStrokeColor(COLORS.ink); dc.setLineWidth(2.4 * s);
  dc.strokeEllipse(new Rect(X(59), Y(112), 14 * s, 11 * s));

  // Chubby pear-shaped body
  const body = new Path();
  body.move(new Point(X(18), Y(82)));
  body.addCurve(new Point(X(55), Y(26)), new Point(X(15), Y(48)), new Point(X(31), Y(26)));
  body.addCurve(new Point(X(92), Y(82)), new Point(X(79), Y(26)), new Point(X(95), Y(48)));
  body.addCurve(new Point(X(55), Y(117)), new Point(X(89), Y(108)), new Point(X(76), Y(117)));
  body.addCurve(new Point(X(18), Y(82)), new Point(X(34), Y(117)), new Point(X(21), Y(108)));
  body.closeSubpath();
  dc.addPath(body); dc.setFillColor(COLORS.cream); dc.fillPath();
  dc.addPath(body); dc.setStrokeColor(COLORS.ink); dc.setLineWidth(2.8 * s); dc.strokePath();

  // Soft dot eyes
  const er = 3.2 * s;
  dc.setFillColor(new Color('#3F3430'));
  dc.fillEllipse(new Rect(X(43) - er, Y(63) - er, er * 2, er * 2));
  dc.fillEllipse(new Rect(X(67) - er, Y(63) - er, er * 2, er * 2));
  const hr = 1.0 * s;
  dc.setFillColor(new Color('#FFFFFF'));
  dc.fillEllipse(new Rect(X(41.8) - hr, Y(61.8) - hr, hr * 2, hr * 2));
  dc.fillEllipse(new Rect(X(65.8) - hr, Y(61.8) - hr, hr * 2, hr * 2));

  // Diagonal crayon blush ///
  const bw = 2.0 * s;
  drawLineSeg(dc, X(32), Y(68), X(29.5), Y(74.5), COLORS.blush, bw);
  drawLineSeg(dc, X(36), Y(68.5), X(33.5), Y(75), COLORS.blush, bw);
  drawLineSeg(dc, X(40), Y(69), X(38), Y(74.5), COLORS.blush, bw);

  drawLineSeg(dc, X(70), Y(69), X(68), Y(74.5), COLORS.blush, bw);
  drawLineSeg(dc, X(74), Y(68.5), X(71.5), Y(75), COLORS.blush, bw);
  drawLineSeg(dc, X(78), Y(68), X(75.5), Y(74.5), COLORS.blush, bw);

  // Tiny ω smile
  const m = new Path();
  m.move(new Point(X(50.5), Y(69)));
  m.addCurve(new Point(X(55), Y(69.5)), new Point(X(51.5), Y(72.8)), new Point(X(54.2), Y(72.8)));
  m.addCurve(new Point(X(59.5), Y(69)), new Point(X(55.8), Y(72.8)), new Point(X(58.5), Y(72.8)));
  dc.addPath(m); dc.setStrokeColor(COLORS.ink); dc.setLineWidth(2.1 * s); dc.strokePath();

  // Mini wooden spoon on left
  dc.setFillColor(COLORS.wood);
  const handle = new Rect(X(6), Y(66), 4.6 * s, 26 * s);
  dc.fillRect(handle);
  dc.setStrokeColor(COLORS.ink); dc.setLineWidth(1.8 * s);
  const hp = new Path(); hp.addRoundedRect(handle, 2 * s, 2 * s);
  dc.addPath(hp); dc.strokePath();

  const bowl = new Rect(X(0.5), Y(50), 15.5 * s, 19 * s);
  dc.setFillColor(COLORS.wood); dc.fillEllipse(bowl);
  dc.setStrokeColor(COLORS.ink); dc.setLineWidth(2.1 * s); dc.strokeEllipse(bowl);

  // Stubby paws
  dc.setFillColor(COLORS.cream);
  dc.fillEllipse(new Rect(X(10), Y(80), 13 * s, 10 * s));
  dc.setStrokeColor(COLORS.ink); dc.setLineWidth(2.4 * s);
  dc.strokeEllipse(new Rect(X(10), Y(80), 13 * s, 10 * s));

  dc.setFillColor(COLORS.cream);
  dc.fillEllipse(new Rect(X(87), Y(80), 13 * s, 10 * s));
  dc.setStrokeColor(COLORS.ink); dc.setLineWidth(2.4 * s);
  dc.strokeEllipse(new Rect(X(87), Y(80), 13 * s, 10 * s));
}

function drawBunnyBuddy(dc, ox, oy, s) {
  const X = (v) => ox + v * s;
  const Y = (v) => oy + v * s;

  // Floppy ears
  dc.setFillColor(COLORS.bunny);
  dc.fillEllipse(new Rect(X(2), Y(30), 14 * s, 28 * s));
  dc.setStrokeColor(COLORS.ink); dc.setLineWidth(2.3 * s);
  dc.strokeEllipse(new Rect(X(2), Y(30), 14 * s, 28 * s));

  dc.setFillColor(COLORS.bunny);
  dc.fillEllipse(new Rect(X(42), Y(30), 14 * s, 28 * s));
  dc.setStrokeColor(COLORS.ink); dc.setLineWidth(2.3 * s);
  dc.strokeEllipse(new Rect(X(42), Y(30), 14 * s, 28 * s));

  // Feet
  dc.setFillColor(COLORS.bunny);
  dc.fillEllipse(new Rect(X(16), Y(88), 11 * s, 8.5 * s));
  dc.setStrokeColor(COLORS.ink); dc.setLineWidth(2.1 * s);
  dc.strokeEllipse(new Rect(X(16), Y(88), 11 * s, 8.5 * s));
  dc.setFillColor(COLORS.bunny);
  dc.fillEllipse(new Rect(X(31), Y(88), 11 * s, 8.5 * s));
  dc.setStrokeColor(COLORS.ink); dc.setLineWidth(2.1 * s);
  dc.strokeEllipse(new Rect(X(31), Y(88), 11 * s, 8.5 * s));

  // Soft body
  const br = new Rect(X(10), Y(22), 38 * s, 69 * s);
  const bp = new Path(); bp.addRoundedRect(br, 19 * s, 24 * s);
  dc.addPath(bp); dc.setFillColor(COLORS.bunny); dc.fillPath();
  dc.addPath(bp); dc.setStrokeColor(COLORS.ink); dc.setLineWidth(2.5 * s); dc.strokePath();

  // Tiny dot eyes
  const er = 2.4 * s;
  dc.setFillColor(new Color('#3F3430'));
  dc.fillEllipse(new Rect(X(22) - er, Y(49) - er, er * 2, er * 2));
  dc.fillEllipse(new Rect(X(36) - er, Y(49) - er, er * 2, er * 2));

  // Blush ///
  const bw = 1.6 * s;
  drawLineSeg(dc, X(14), Y(54), X(12.5), Y(59), COLORS.blush, bw);
  drawLineSeg(dc, X(17.5), Y(54.5), X(16), Y(59), COLORS.blush, bw);
  drawLineSeg(dc, X(40.5), Y(54.5), X(39), Y(59), COLORS.blush, bw);
  drawLineSeg(dc, X(44), Y(54), X(42.5), Y(59), COLORS.blush, bw);

  // Smile
  const m = new Path();
  m.move(new Point(X(25.5), Y(54)));
  m.addCurve(new Point(X(29), Y(54.5)), new Point(X(26.5), Y(57)), new Point(X(28.3), Y(57)));
  m.addCurve(new Point(X(32.5), Y(54)), new Point(X(29.7), Y(57)), new Point(X(31.5), Y(57)));
  dc.addPath(m); dc.setStrokeColor(COLORS.ink); dc.setLineWidth(1.8 * s); dc.strokePath();
}

function makeMascotImage(withBunny = false) {
  const w = withBunny ? 196 : 132;
  const h = 136;
  const dc = new DrawContext();
  dc.size = new Size(w, h);
  dc.opaque = false;
  dc.respectScreenScale = true;

  // Soft meadow patch
  dc.setFillColor(COLORS.meadow);
  dc.fillEllipse(new Rect(6, h - 30, w - 12, 24));
  dc.setFillColor(COLORS.meadowDark);
  dc.fillEllipse(new Rect(24, h - 24, w - 48, 12));

  drawSparkle(dc, withBunny ? 168 : 112, 22, 8.5, COLORS.sparkYellow);

  if (withBunny) {
    drawBunnyBuddy(dc, 114, 24, 0.96);
    drawMochiHero(dc, 12, 6, 0.98);
    drawDaisy(dc, 174, h - 24, 5.2);
  } else {
    drawMochiHero(dc, 10, 4, 0.96);
  }

  return dc.getImage();
}

// ---------- 构建小组件 UI ----------
function makeGradientBackground() {
  const g = new LinearGradient();
  g.colors = [COLORS.skyTop, COLORS.skyMid, COLORS.meadow];
  g.locations = [0, 0.62, 1];
  g.startPoint = new Point(0.5, 0);
  g.endPoint = new Point(0.5, 1);
  return g;
}

function buildWidget(family, currentPick, pool, comment) {
  const w = new ListWidget();
  w.backgroundGradient = makeGradientBackground();
  // 点击桌面小组件 → 自动打开 Scriptable 并重新随机抽一个
  w.url = URLScheme.forRunningScript() + '?action=reroll';

  const fam = family || 'medium';

  if (fam === 'small') {
    w.setPadding(10, 10, 10, 10);

    const head = w.addText('✦ 今天吃什么');
    head.font = roundedFont(11, true);
    head.textColor = COLORS.inkSoft;
    head.centerAlignText();

    w.addSpacer(2);

    const imgWrap = w.addStack();
    imgWrap.layoutHorizontally();
    imgWrap.addSpacer();
    const img = imgWrap.addImage(makeMascotImage(false));
    img.imageSize = new Size(64, 66);
    imgWrap.addSpacer();

    w.addSpacer(4);

    const pill = w.addStack();
    pill.layoutHorizontally();
    pill.centerAlignContent();
    pill.backgroundColor = COLORS.sakuraSoft;
    pill.borderColor = COLORS.ink;
    pill.borderWidth = 1.4;
    pill.cornerRadius = 12;
    pill.setPadding(5, 8, 5, 8);
    pill.addSpacer();
    const txt = pill.addText(`${currentPick.emoji || '🍽️'} ${currentPick.name}`);
    txt.font = roundedFont(13.5, true);
    txt.textColor = COLORS.ink;
    txt.lineLimit = 1;
    txt.minimumScaleFactor = 0.72;
    pill.addSpacer();

    w.addSpacer(4);

    const hint = w.addText('点我换一个 ♪');
    hint.font = roundedFont(9.5, false);
    hint.textColor = COLORS.inkSoft;
    hint.centerAlignText();
    return w;
  }

  if (fam === 'large') {
    w.setPadding(16, 16, 16, 16);

    const badgeRow = w.addStack();
    badgeRow.addSpacer();
    const badge = badgeRow.addStack();
    badge.backgroundColor = COLORS.butter;
    badge.borderColor = COLORS.ink;
    badge.borderWidth = 1.4;
    badge.cornerRadius = 99;
    badge.setPadding(3, 12, 3, 12);
    const bt = badge.addText('✦ 今日幸运开饭 ✦');
    bt.font = roundedFont(11.5, true);
    bt.textColor = COLORS.ink;
    badgeRow.addSpacer();

    w.addSpacer(8);

    const imgRow = w.addStack();
    imgRow.addSpacer();
    const heroImg = imgRow.addImage(makeMascotImage(true));
    heroImg.imageSize = new Size(168, 116);
    imgRow.addSpacer();

    w.addSpacer(8);

    const pill = w.addStack();
    pill.layoutHorizontally();
    pill.centerAlignContent();
    pill.backgroundColor = COLORS.sakuraSoft;
    pill.borderColor = COLORS.ink;
    pill.borderWidth = 1.8;
    pill.cornerRadius = 18;
    pill.setPadding(10, 14, 10, 14);
    pill.addSpacer();
    const mainTxt = pill.addText(`${currentPick.emoji || '🍽️'} ${currentPick.name}`);
    mainTxt.font = roundedFont(22, true);
    mainTxt.textColor = COLORS.ink;
    mainTxt.lineLimit = 1;
    mainTxt.minimumScaleFactor = 0.7;
    pill.addSpacer();

    w.addSpacer(6);

    const sub = w.addText(comment || COMMENTS[0]);
    sub.font = roundedFont(12, false);
    sub.textColor = COLORS.inkSoft;
    sub.centerAlignText();

    w.addSpacer(12);

    // 候选菜单小卡片预览
    const title = w.addText(`菜单池 · 共 ${pool.length} 项`);
    title.font = roundedFont(10.5, true);
    title.textColor = COLORS.inkSoft;
    title.centerAlignText();

    w.addSpacer(6);

    const showItems = pool.slice(0, 9);
    for (let r = 0; r < showItems.length; r += 3) {
      const row = w.addStack();
      row.layoutHorizontally();
      row.spacing = 6;
      for (let c = 0; c < 3; c++) {
        const it = showItems[r + c];
        if (!it) break;
        const chip = row.addStack();
        chip.backgroundColor = new Color(COLORS.chipPalette[(r + c) % COLORS.chipPalette.length], 0.95);
        chip.cornerRadius = 9;
        chip.borderColor = new Color('#7D6D65', 0.45);
        chip.borderWidth = 0.8;
        chip.setPadding(4, 5, 4, 5);
        chip.addSpacer();
        const ct = chip.addText(`${it.emoji || ''}${it.name}`);
        ct.font = roundedFont(10, true);
        ct.textColor = COLORS.ink;
        ct.lineLimit = 1;
        ct.minimumScaleFactor = 0.65;
        chip.addSpacer();
      }
      if (r + 3 < showItems.length) w.addSpacer(5);
    }

    w.addSpacer();
    const foot = w.addText('点小组件立刻重抽 · 长按编辑可填专属菜单');
    foot.font = roundedFont(9.5, false);
    foot.textColor = COLORS.inkSoft;
    foot.centerAlignText();
    return w;
  }

  // Medium (4×2 默认推荐)
  w.setPadding(12, 14, 12, 14);
  const root = w.addStack();
  root.layoutHorizontally();
  root.centerAlignContent();
  root.spacing = 10;

  // 左侧双萌物插画
  const left = root.addStack();
  left.layoutVertically();
  left.centerAlignContent();
  const img = left.addImage(makeMascotImage(true));
  img.imageSize = new Size(124, 86);

  // 右侧抽签结果卡片
  const right = root.addStack();
  right.layoutVertically();
  right.spacing = 6;

  const badge = right.addStack();
  badge.backgroundColor = COLORS.butter;
  badge.borderColor = COLORS.ink;
  badge.borderWidth = 1.2;
  badge.cornerRadius = 99;
  badge.setPadding(2, 9, 2, 9);
  const bt = badge.addText('✦ 今天吃什么 ✦');
  bt.font = roundedFont(10.5, true);
  bt.textColor = COLORS.ink;

  const pill = right.addStack();
  pill.layoutHorizontally();
  pill.centerAlignContent();
  pill.backgroundColor = COLORS.sakuraSoft;
  pill.borderColor = COLORS.ink;
  pill.borderWidth = 1.6;
  pill.cornerRadius = 14;
  pill.setPadding(7, 10, 7, 10);
  const mainTxt = pill.addText(`${currentPick.emoji || '🍽️'} ${currentPick.name}`);
  mainTxt.font = roundedFont(18, true);
  mainTxt.textColor = COLORS.ink;
  mainTxt.lineLimit = 1;
  mainTxt.minimumScaleFactor = 0.68;
  pill.addSpacer();

  const sub = right.addText(comment || COMMENTS[0]);
  sub.font = roundedFont(11, false);
  sub.textColor = COLORS.inkSoft;
  sub.lineLimit = 1;
  sub.minimumScaleFactor = 0.8;

  const tip = right.addText('点一下重抽 · 共 ' + pool.length + ' 道好吃的');
  tip.font = roundedFont(9.5, false);
  tip.textColor = new Color('#96867E');

  return w;
}

// ---------- App 内交互：抽签 / 改菜单 / 预览 ----------
async function manageMenu(st) {
  while (true) {
    const enabledCount = st.items.filter((i) => i.enabled).length;
    const alert = new Alert();
    alert.title = `📝 我的美食菜单 (${enabledCount}/${st.items.length})`;
    alert.message = '点击下方操作管理转盘菜单：';
    alert.addAction('➕ 添加一道好吃的');
    alert.addAction('🔁 启用 / 停用某一道');
    alert.addAction('🗑️ 删除某一道');
    alert.addAction('🎨 一键换菜单模板');
    alert.addCancelAction('返回');
    const idx = await alert.presentSheet();

    if (idx === -1) break;

    if (idx === 0) {
      const a = new Alert();
      a.title = '添加美食';
      a.message = '输入菜名或店名，会自动匹配表情哦';
      a.addTextField('例如：螺蛳粉、杨枝甘露');
      a.addAction('添加');
      a.addCancelAction('取消');
      if ((await a.present()) === 0) {
        const name = (a.textFieldValue(0) || '').trim().slice(0, 14);
        if (name && !st.items.some((it) => it.name === name)) {
          st.items.unshift({ name, emoji: guessEmoji(name), enabled: true });
          saveState(st);
        }
      }
    } else if (idx === 1 && st.items.length > 0) {
      const a = new Alert();
      a.title = '点击切换启用 / 停用';
      st.items.forEach((it) => {
        a.addAction(`${it.enabled ? '✅' : '⬜'} ${it.emoji} ${it.name}`);
      });
      a.addCancelAction('取消');
      const pick = await a.presentSheet();
      if (pick >= 0) {
        st.items[pick].enabled = !st.items[pick].enabled;
        saveState(st);
      }
    } else if (idx === 2 && st.items.length > 0) {
      const a = new Alert();
      a.title = '选择要删除的美食';
      st.items.forEach((it) => {
        a.addDestructiveAction(`删除 ${it.emoji} ${it.name}`);
      });
      a.addCancelAction('取消');
      const pick = await a.presentSheet();
      if (pick >= 0) {
        st.items.splice(pick, 1);
        saveState(st);
      }
    } else if (idx === 3) {
      const keys = Object.keys(PRESETS);
      const a = new Alert();
      a.title = '选择菜单模板';
      keys.forEach((k) => a.addAction(k));
      a.addCancelAction('取消');
      const pick = await a.presentSheet();
      if (pick >= 0) {
        st.items = PRESETS[keys[pick]].map((it) => ({ name: it.name, emoji: it.emoji, enabled: true }));
        st.lastPick = pickRandom(st.items, null);
        saveState(st);
      }
    }
  }
}

async function showResultAndActions(st, autoReroll) {
  let pool = st.items.filter((i) => i.enabled);
  if (pool.length === 0) pool = DEFAULT_ITEMS;

  if (autoReroll || !st.lastPick) {
    st.lastPick = pickRandom(pool, st.lastPick ? st.lastPick.name : null);
    st.lastComment = COMMENTS[Math.floor(Math.random() * COMMENTS.length)];
    saveState(st);
  }

  // 立即更新桌面小组件显示
  Script.setWidget(buildWidget(config.widgetFamily || 'medium', st.lastPick, pool, st.lastComment));

  while (true) {
    pool = st.items.filter((i) => i.enabled);
    if (pool.length === 0) pool = DEFAULT_ITEMS;

    const a = new Alert();
    a.title = `✦ 今天吃什么 ✦`;
    a.message = `\n${st.lastPick.emoji || '🍽️'} ${st.lastPick.name}\n\n${st.lastComment}`;
    a.addAction('🎲 再抽一次');
    a.addAction('📝 管理菜单');
    a.addAction('👀 预览中号桌面组件');
    a.addAction('👀 预览小号桌面组件');
    a.addAction('👀 预览大号桌面组件');
    a.addCancelAction('✨ 就吃它！');

    const res = await a.present();
    if (res === -1) {
      Script.setWidget(buildWidget(config.widgetFamily || 'medium', st.lastPick, pool, st.lastComment));
      break;
    } else if (res === 0) {
      st.lastPick = pickRandom(pool, st.lastPick ? st.lastPick.name : null);
      st.lastComment = COMMENTS[Math.floor(Math.random() * COMMENTS.length)];
      saveState(st);
      Script.setWidget(buildWidget(config.widgetFamily || 'medium', st.lastPick, pool, st.lastComment));
    } else if (res === 1) {
      await manageMenu(st);
    } else if (res === 2) {
      const w = buildWidget('medium', st.lastPick, pool, st.lastComment);
      await w.presentMedium();
    } else if (res === 3) {
      const w = buildWidget('small', st.lastPick, pool, st.lastComment);
      await w.presentSmall();
    } else if (res === 4) {
      const w = buildWidget('large', st.lastPick, pool, st.lastComment);
      await w.presentLarge();
    }
  }
}

// ---------- 主入口 ----------
async function main() {
  const st = loadState();
  const paramPool = parseParamItems(args.widgetParameter);

  if (config.runsInWidget) {
    const pool = paramPool || st.items.filter((i) => i.enabled);
    const activePool = pool.length > 0 ? pool : DEFAULT_ITEMS;
    // 每次桌面自动刷新或点击重抽都会选一个好吃的
    const pick = paramPool
      ? pickRandom(activePool, null)
      : (st.lastPick && activePool.some((i) => i.name === st.lastPick.name)
          ? st.lastPick
          : pickRandom(activePool, null));
    const widget = buildWidget(config.widgetFamily, pick, activePool, st.lastComment || COMMENTS[0]);
    Script.setWidget(widget);
  } else {
    const isReroll = args.queryParameters && args.queryParameters.action === 'reroll';
    await showResultAndActions(st, isReroll);
  }

  Script.complete();
}

main();
