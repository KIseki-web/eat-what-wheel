(() => {
  'use strict';

  const STORAGE_KEY = 'chiikawa_eat_wheel_v1';

  const PASTEL_PALETTE = [
    '#FFE6EE', // Soft Sakura
    '#FFF6CC', // Buttercream
    '#E2F4DC', // Meadow Sprout
    '#DCF0FF', // Baby Sky
    '#FFECDA', // Warm Peach
    '#EFE6FF', // Pale Lilac
    '#EEF6D6', // Soft Matcha
    '#FCE4F3', // Blush Yogurt
  ];

  const EMOJI_CHOICES = [
    '🍜', '🍲', '🍛', '🍚', '🥟', '🍔', '🍕', '🍣',
    '🍗', '🍢', '🌮', '🥗', '🥪', '🍝', '🍱', '🥩',
    '🥤', '☕', '🍰', '🍨', '🍓', '🥐', '🍩', '🍟',
  ];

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
    daily: {
      label: '日常干饭',
      items: DEFAULT_ITEMS,
    },
    tea: {
      label: '下午茶',
      items: [
        { name: '杨枝甘露', emoji: '🍮' },
        { name: '芋泥波波奶茶', emoji: '🥤' },
        { name: '草莓蛋糕', emoji: '🍰' },
        { name: '海盐生椰拿铁', emoji: '☕' },
        { name: '可颂三明治', emoji: '🥐' },
        { name: '抹茶冰淇淋', emoji: '🍨' },
        { name: '脆皮甜甜圈', emoji: '🍩' },
        { name: '薯条小吃拼盘', emoji: '🍟' },
      ],
    },
    night: {
      label: '夜宵',
      items: [
        { name: '烧烤串串', emoji: '🍢' },
        { name: '蒜蓉小龙虾', emoji: '🦐' },
        { name: '砂锅粥', emoji: '🍲' },
        { name: '烤冷面', emoji: '🌮' },
        { name: '韩式炸鸡', emoji: '🍗' },
        { name: '馄饨宵夜', emoji: '🥟' },
        { name: '炒河粉', emoji: '🍜' },
        { name: '章鱼小丸子', emoji: '🐙' },
      ],
    },
    light: {
      label: '轻食',
      items: [
        { name: '鸡胸肉沙拉', emoji: '🥗' },
        { name: '牛油果三明治', emoji: '🥪' },
        { name: '荞麦冷面', emoji: '🍜' },
        { name: '杂粮饭便当', emoji: '🍱' },
        { name: '水果酸奶碗', emoji: '🍓' },
        { name: '玉米蔬菜卷', emoji: '🌮' },
      ],
    },
  };

  const IDLE_LINES = [
    '今天… 吃什么好呢？',
    '点小团子或按钮开转吧～',
    '呜哇… 肚肚咕噜咕噜响啦',
    '好好吃饭，就会元气满满♪',
  ];

  const SPIN_LINES = [
    '转呀转呀… 会停在哪一个呢…',
    '呜哇！砰砰砰心跳加速中！',
    '祈祷中… 好吃的快快出现～',
  ];

  const WIN_COMMENTS = [
    '哇——！这顿一定超好吃♪',
    '小团子盖章：今天就吃这个！',
    '吃饱饱，心情就会软乎乎哒～',
    '好耶！开开心心去干饭吧！',
    '不用再纠结啦，冲鸭～',
  ];

  // Auto-guess cute emoji based on Chinese/English food keywords
  const KEYWORD_EMOJI_MAP = [
    [/奶茶|波波|波霸|乌龙|果茶|杨枝|甘露/, '🥤'],
    [/咖啡|拿铁|美式|摩卡|卡布/, '☕'],
    [/蛋糕|甜品|提拉米苏|千层|慕斯|蛋挞/, '🍰'],
    [/冰淇淋|雪糕|冰沙|绵绵冰/, '🍨'],
    [/甜甜圈|马卡龙/, '🍩'],
    [/可颂|面包|吐司|贝果/, '🥐'],
    [/三明治|帕尼尼/, '🥪'],
    [/寿司|刺身|日料|饭团/, '🍣'],
    [/拉面|面|米线|粉|乌冬|意面|螺蛳粉|河粉/, '🍜'],
    [/火锅|麻辣烫|串串|冒菜|关东煮|砂锅|粥|汤/, '🍲'],
    [/烤肉|牛排|猪排|排骨/, '🥩'],
    [/烧烤|烤串|撸串|铁板/, '🍢'],
    [/炸鸡|鸡翅|鸡腿|烤鸡|盐酥鸡/, '🍗'],
    [/汉堡|麦当劳|肯德基|塔斯汀/, '🍔'],
    [/薯条|鸡米花/, '🍟'],
    [/披萨|pizza/i, '🍕'],
    [/饺子|馄饨|抄手|小笼包|包子|锅贴/, '🥟'],
    [/盖浇|咖喱|黄焖鸡|焖饭|大盘鸡/, '🍛'],
    [/拌饭|炒饭|煲仔饭|卤肉饭|木桶饭|米饭/, '🍚'],
    [/便当|套餐|快餐/, '🍱'],
    [/沙拉|轻食|减脂|草/, '🥗'],
    [/卷|烤冷面|煎饼|手抓饼|taco/i, '🌮'],
    [/水果|草莓|蓝莓|酸奶/, '🍓'],
    [/虾|蟹|海鲜|烤鱼|酸菜鱼/, '🦐'],
  ];

  // ---------- Cute Web Audio Synthesizer ----------
  class CuteSoundEngine {
    constructor() {
      this.ctx = null;
      this.lastTickMs = 0;
    }

    ensureContext() {
      if (!state.sound) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    playTone({ freqStart, freqEnd = freqStart, duration = 0.09, type = 'sine', gain = 0.12, delay = 0 }) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const amp = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, now);
      if (freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
      }
      amp.gain.setValueAtTime(0.0001, now);
      amp.gain.linearRampToValueAtTime(gain, now + 0.008);
      amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(amp);
      amp.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    playTap() {
      this.playTone({ freqStart: 440, freqEnd: 650, duration: 0.065, type: 'sine', gain: 0.09 });
    }

    playAdd() {
      this.playTone({ freqStart: 523.25, freqEnd: 659.25, duration: 0.09, type: 'triangle', gain: 0.09 });
      this.playTone({ freqStart: 783.99, freqEnd: 880, duration: 0.11, type: 'sine', gain: 0.075, delay: 0.06 });
    }

    playDelete() {
      this.playTone({ freqStart: 390, freqEnd: 240, duration: 0.1, type: 'sine', gain: 0.075 });
    }

    playSpinStart() {
      this.playTone({ freqStart: 523.25, duration: 0.09, type: 'triangle', gain: 0.095, delay: 0 });
      this.playTone({ freqStart: 659.25, duration: 0.09, type: 'triangle', gain: 0.095, delay: 0.055 });
      this.playTone({ freqStart: 783.99, freqEnd: 987.77, duration: 0.14, type: 'sine', gain: 0.1, delay: 0.11 });
    }

    playTick(speedFactor = 0.5, parity = 0) {
      const nowMs = performance.now();
      if (nowMs - this.lastTickMs < 42) return;
      this.lastTickMs = nowMs;
      const baseFreq = parity % 2 === 0 ? 740 : 830;
      const pitchShift = 1 + Math.min(0.28, speedFactor * 0.25);
      this.playTone({
        freqStart: baseFreq * pitchShift,
        freqEnd: 460,
        duration: 0.042,
        type: 'triangle',
        gain: 0.072,
      });
    }

    playWin() {
      // Cute kalimba / music-box fanfare (C5 E5 G5 C6 + twinkle)
      const notes = [
        { f: 523.25, d: 0.0, len: 0.26, g: 0.1 },
        { f: 659.25, d: 0.09, len: 0.26, g: 0.1 },
        { f: 783.99, d: 0.18, len: 0.30, g: 0.1 },
        { f: 1046.5, d: 0.28, len: 0.55, g: 0.12 },
        { f: 1318.5, d: 0.35, len: 0.48, g: 0.065 },
        { f: 1567.98, d: 0.42, len: 0.42, g: 0.045 },
      ];
      notes.forEach((n) => {
        this.playTone({
          freqStart: n.f,
          duration: n.len,
          type: 'sine',
          gain: n.g,
          delay: n.d,
        });
      });
    }
  }

  function vibrate(pattern) {
    if (!state.haptic) return;
    if (typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(pattern);
      } catch (_) {}
    }
  }

  // ---------- State Management ----------
  let nextIdCounter = 1;
  function makeItem(name, emoji, idx, enabled = true) {
    return {
      id: `f_${Date.now().toString(36)}_${nextIdCounter++}`,
      name: String(name).trim().slice(0, 16),
      emoji: emoji || guessEmoji(name),
      color: PASTEL_PALETTE[idx % PASTEL_PALETTE.length],
      enabled,
    };
  }

  function guessEmoji(text) {
    const clean = String(text || '').trim();
    for (const [regex, emoji] of KEYWORD_EMOJI_MAP) {
      if (regex.test(clean)) return emoji;
    }
    return '🍽️';
  }

  function createDefaultState() {
    return {
      items: DEFAULT_ITEMS.map((item, i) => makeItem(item.name, item.emoji, i, true)),
      sound: true,
      haptic: true,
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.items)) return createDefaultState();
      const items = parsed.items
        .filter((it) => it && typeof it.name === 'string' && it.name.trim())
        .map((it, i) => ({
          id: typeof it.id === 'string' ? it.id : `f_l_${i}_${nextIdCounter++}`,
          name: it.name.trim().slice(0, 16),
          emoji: typeof it.emoji === 'string' && it.emoji ? it.emoji : guessEmoji(it.name),
          color: typeof it.color === 'string' && /^#[0-9a-fA-F]{6}$/.test(it.color)
            ? it.color
            : PASTEL_PALETTE[i % PASTEL_PALETTE.length],
          enabled: it.enabled !== false,
        }));
      if (items.length === 0) return createDefaultState();
      return {
        items,
        sound: parsed.sound !== false,
        haptic: parsed.haptic !== false,
      };
    } catch (_) {
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  let state = loadState();
  const sound = new CuteSoundEngine();

  // Spin animation state
  let currentAngle = 0; // degrees, clockwise
  let isSpinning = false;
  let lastWinnerItem = null;
  let selectedNewEmoji = '🍜';
  let userPickedEmoji = false;
  let editingItemId = null;
  let toastTimer = null;
  let deferredInstallPrompt = null;
  let idleLineTimer = null;
  let pointerDeflection = 0;
  let pointerVel = 0;
  let pointerRaf = null;

  // ---------- DOM refs ----------
  const wheelCanvas = document.getElementById('wheelCanvas');
  const wheelCtx = wheelCanvas.getContext('2d');
  const wheelRotator = document.getElementById('wheelRotator');
  const wheelLights = document.getElementById('wheelLights');
  const pointerNeedle = document.getElementById('pointerNeedle');
  const hubSpinBtn = document.getElementById('hubSpinBtn');
  const hubPillText = document.getElementById('hubPillText');
  const spinBtn = document.getElementById('spinBtn');
  const spinBtnLabel = document.getElementById('spinBtnLabel');
  const speechBubble = document.getElementById('speechBubble');
  const speechText = document.getElementById('speechText');
  const enabledCountBadge = document.getElementById('enabledCountBadge');

  const soundToggleBtn = document.getElementById('soundToggleBtn');
  const installBtn = document.getElementById('installBtn');

  const openMenuBtn = document.getElementById('openMenuBtn');
  const closeMenuBtn = document.getElementById('closeMenuBtn');
  const menuBackdrop = document.getElementById('menuBackdrop');
  const menuStatsText = document.getElementById('menuStatsText');
  const addFoodForm = document.getElementById('addFoodForm');
  const newEmojiBtn = document.getElementById('newEmojiBtn');
  const newFoodInput = document.getElementById('newFoodInput');
  const emojiPickerRow = document.getElementById('emojiPickerRow');
  const foodList = document.getElementById('foodList');
  const soundCheck = document.getElementById('soundCheck');
  const hapticCheck = document.getElementById('hapticCheck');
  const enableAllBtn = document.getElementById('enableAllBtn');
  const resetDefaultBtn = document.getElementById('resetDefaultBtn');
  const tipInstallBtn = document.getElementById('tipInstallBtn');

  const winnerBackdrop = document.getElementById('winnerBackdrop');
  const winnerEmoji = document.getElementById('winnerEmoji');
  const winnerFoodName = document.getElementById('winnerFoodName');
  const winnerComment = document.getElementById('winnerComment');
  const respinBtn = document.getElementById('respinBtn');
  const acceptWinnerBtn = document.getElementById('acceptWinnerBtn');
  const skipTodayBtn = document.getElementById('skipTodayBtn');

  const tipBackdrop = document.getElementById('tipBackdrop');
  const closeTipBtn = document.getElementById('closeTipBtn');

  const confettiCanvas = document.getElementById('confettiCanvas');
  const toastEl = document.getElementById('toast');

  // ---------- Helpers ----------
  function getEnabledItems() {
    return state.items.filter((it) => it.enabled);
  }

  function setSpeech(text, animate = true) {
    speechText.textContent = text;
    if (animate) {
      speechBubble.classList.remove('pop');
      void speechBubble.offsetWidth;
      speechBubble.classList.add('pop');
    }
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2200);
  }

  function updateSoundUI() {
    soundToggleBtn.setAttribute('aria-pressed', String(state.sound));
    soundCheck.checked = state.sound;
    hapticCheck.checked = state.haptic;
  }

  function updateCounts() {
    const enabled = getEnabledItems().length;
    enabledCountBadge.textContent = String(enabled);
    menuStatsText.textContent = `已启用 ${enabled} / ${state.items.length} 项 · 点圆点换色`;
  }

  // ---------- Decorative Bezel Fairy Lights ----------
  function buildBezelLights() {
    wheelLights.innerHTML = '';
    const count = 16;
    const dotColors = ['#FFF0A8', '#FFC9D9', '#CBEAC4', '#C4E4FF'];
    const radiusPct = 47.2; // percent of bezel box
    for (let i = 0; i < count; i++) {
      const deg = (i * 360) / count;
      const rad = (deg * Math.PI) / 180;
      const x = 50 + Math.cos(rad) * radiusPct;
      const y = 50 + Math.sin(rad) * radiusPct;
      const dot = document.createElement('span');
      dot.className = 'wheel-light-dot';
      dot.style.left = `${x}%`;
      dot.style.top = `${y}%`;
      dot.style.transform = 'translate(-50%, -50%)';
      dot.style.background = dotColors[i % dotColors.length];
      dot.style.animationDelay = `${(i % 2) * 0.24}s`;
      wheelLights.appendChild(dot);
    }
  }

  // ---------- Wheel Canvas Drawing ----------
  function resizeWheelCanvas() {
    const rect = wheelCanvas.getBoundingClientRect();
    const cssSize = Math.max(220, Math.round(rect.width || 320));
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const px = Math.round(cssSize * dpr);
    if (wheelCanvas.width !== px || wheelCanvas.height !== px) {
      wheelCanvas.width = px;
      wheelCanvas.height = px;
    }
  }

  function splitLabelLines(text, maxPerLine) {
    const chars = Array.from(text);
    if (chars.length <= maxPerLine) return [text];
    if (chars.length <= maxPerLine * 2) {
      const mid = Math.ceil(chars.length / 2);
      return [chars.slice(0, mid).join(''), chars.slice(mid).join('')];
    }
    return [
      chars.slice(0, maxPerLine).join(''),
      chars.slice(maxPerLine, maxPerLine * 2 - 1).join('') + '…',
    ];
  }

  function drawWheel() {
    resizeWheelCanvas();
    const ctx = wheelCtx;
    const size = wheelCanvas.width;
    const cx = size / 2;
    const cy = size / 2;
    const r = size / 2 - 2;
    ctx.clearRect(0, 0, size, size);

    const items = getEnabledItems();
    const scale = size / 360;

    if (items.length === 0) {
      ctx.fillStyle = '#FFF4EC';
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#856B62';
      ctx.font = `700 ${16 * scale}px ${getComputedStyle(document.body).fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('先去菜单添加美食吧～', cx, cy + r * 0.42);
      return;
    }

    const n = items.length;
    const sliceRad = (Math.PI * 2) / n;
    const startOffset = -Math.PI / 2; // 12 o'clock pointer

    // Slices
    for (let i = 0; i < n; i++) {
      const item = items[i];
      const a0 = startOffset + i * sliceRad;
      const a1 = a0 + sliceRad;
      const mid = (a0 + a1) / 2;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, a0, a1);
      ctx.closePath();
      ctx.fillStyle = item.color;
      ctx.fill();

      // Soft inner cream scallop tint near edge
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.96, a0, a1);
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 4 * scale;
      ctx.stroke();
      ctx.restore();

      // Gentle hand-drawn charcoal-brown divider lines
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a0) * r, cy + Math.sin(a0) * r);
      ctx.strokeStyle = '#6A5B54';
      ctx.lineWidth = 1.45 * scale;
      ctx.stroke();

      // Tiny peg pearl at outer rim boundary
      const pegX = cx + Math.cos(a0) * (r - 6.5 * scale);
      const pegY = cy + Math.sin(a0) * (r - 6.5 * scale);
      ctx.beginPath();
      ctx.arc(pegX, pegY, 3.2 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFDF9';
      ctx.fill();
      ctx.strokeStyle = '#6A5B54';
      ctx.lineWidth = 1.2 * scale;
      ctx.stroke();

      // Label & emoji along slice bisector (always right-side-up!)
      const normMid = ((mid % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const isLeftHalf = normMid > Math.PI / 2 && normMid < (Math.PI * 3) / 2;

      let fontSize = 14.2;
      let emojiSize = 20;
      let maxChars = 6;
      if (n >= 16) {
        fontSize = 10;
        emojiSize = 13.5;
        maxChars = 5;
      } else if (n >= 13) {
        fontSize = 11.2;
        emojiSize = 15.5;
        maxChars = 5;
      } else if (n >= 9) {
        fontSize = 12.6;
        emojiSize = 18.5;
        maxChars = 6;
      } else if (n <= 4) {
        fontSize = 16.5;
        emojiSize = 24;
        maxChars = 7;
      }

      const lines = splitLabelLines(item.name, maxChars);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(mid);

      // Outer emoji anchor
      const emojiDist = r * 0.86;
      ctx.save();
      ctx.translate(emojiDist, 0);
      ctx.rotate(isLeftHalf ? Math.PI : 0);
      ctx.font = `${emojiSize * scale}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(item.emoji || '🍽️', 0, 0);
      ctx.restore();

      // Dish text cleanly spaced between enlarged center hub and outer emoji
      const textDist = n >= 13 ? r * 0.61 : r * 0.60;
      ctx.save();
      ctx.translate(textDist, 0);
      if (isLeftHalf) ctx.rotate(Math.PI);
      ctx.font = `700 ${fontSize * scale}px ${getComputedStyle(document.body).fontFamily}`;
      ctx.fillStyle = '#4A3E39';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const lineHeight = fontSize * 1.18 * scale;
      if (lines.length === 1) {
        ctx.fillText(lines[0], 0, 0);
      } else {
        ctx.fillText(lines[0], 0, -lineHeight * 0.48);
        ctx.fillText(lines[1], 0, lineHeight * 0.5);
      }
      ctx.restore();

      ctx.restore();
    }

    // Subtle soft center collar ring behind hub
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.275, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.fill();
  }

  // ---------- Pointer Needle Spring Bounce ----------
  function kickPointer(strength = 1) {
    pointerDeflection = Math.max(pointerDeflection, Math.min(26, 20 * strength));
    pointerVel = -2.2;
    if (!pointerRaf) {
      const stepPointer = () => {
        // Damped spring returning to 0 deg
        const k = 0.28;
        const damping = 0.68;
        const force = -k * pointerDeflection;
        pointerVel = (pointerVel + force) * damping;
        pointerDeflection += pointerVel;
        if (Math.abs(pointerDeflection) < 0.18 && Math.abs(pointerVel) < 0.18) {
          pointerDeflection = 0;
          pointerVel = 0;
          pointerNeedle.style.transform = 'rotate(0deg)';
          pointerRaf = null;
          return;
        }
        pointerNeedle.style.transform = `rotate(${(-pointerDeflection).toFixed(2)}deg)`;
        pointerRaf = requestAnimationFrame(stepPointer);
      };
      pointerRaf = requestAnimationFrame(stepPointer);
    }
  }

  // ---------- Exact Slice Index Math ----------
  function getIndexAtAngle(angleDeg, count) {
    if (count <= 0) return -1;
    const norm = ((angleDeg % 360) + 360) % 360;
    const wheelTopDeg = (360 - norm) % 360;
    return Math.floor(wheelTopDeg / (360 / count)) % count;
  }

  // ---------- Spin Logic ----------
  function spinWheel() {
    if (isSpinning) return;
    sound.ensureContext();
    const items = getEnabledItems();
    if (items.length < 2) {
      sound.playDelete();
      vibrate(30);
      showToast('至少保留 2 个好吃的才能转起来哦～');
      openMenu();
      return;
    }

    closeWinnerModal();
    isSpinning = true;
    clearInterval(idleLineTimer);
    spinBtn.disabled = true;
    hubSpinBtn.classList.add('is-spinning');
    wheelLights.classList.add('is-spinning');
    hubPillText.textContent = '转呀';
    spinBtnLabel.textContent = '开转中…';
    setSpeech(SPIN_LINES[Math.floor(Math.random() * SPIN_LINES.length)]);
    sound.playSpinStart();
    vibrate(18);

    const n = items.length;
    const sliceDeg = 360 / n;
    // Choose winning item fairly using crypto if available
    const targetIdx = (() => {
      if (window.crypto && window.crypto.getRandomValues) {
        const arr = new Uint32Array(1);
        window.crypto.getRandomValues(arr);
        return arr[0] % n;
      }
      return Math.floor(Math.random() * n);
    })();

    // Land safely inside the slice (away from border lines)
    const innerOffset = 0.18 + Math.random() * 0.64;
    const targetWheelTopDeg = (targetIdx + innerOffset) * sliceDeg;
    const desiredNormDeg = (360 - targetWheelTopDeg) % 360;
    const startAngle = currentAngle;
    const startNorm = ((startAngle % 360) + 360) % 360;
    const delta = (desiredNormDeg - startNorm + 360) % 360;
    const fullSpins = 6 + Math.floor(Math.random() * 3); // 6 to 8 full spins
    const totalDelta = fullSpins * 360 + delta;
    const endAngle = startAngle + totalDelta;

    const duration = 4300 + Math.floor(Math.random() * 650);
    const t0 = performance.now();
    let prevBoundary = Math.floor(startAngle / sliceDeg);

    // Custom smooth quintic-hybrid ease out with ultra gentle settle
    function easeOutSpin(t) {
      return 1 - Math.pow(1 - t, 3.8);
    }

    function frame(now) {
      const elapsed = now - t0;
      const progress = Math.min(1, elapsed / duration);
      const eased = easeOutSpin(progress);
      currentAngle = startAngle + totalDelta * eased;
      wheelRotator.style.transform = `rotate(${currentAngle.toFixed(3)}deg)`;

      const boundary = Math.floor(currentAngle / sliceDeg);
      if (boundary !== prevBoundary) {
        const speedFactor = 1 - progress;
        kickPointer(0.55 + speedFactor * 0.65);
        sound.playTick(speedFactor, boundary);
        if (progress > 0.72) vibrate(8);
        prevBoundary = boundary;
      }

      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        currentAngle = endAngle;
        wheelRotator.style.transform = `rotate(${currentAngle.toFixed(3)}deg)`;
        const finalIdx = getIndexAtAngle(currentAngle, n);
        const winner = items[finalIdx >= 0 ? finalIdx : targetIdx];
        finishSpin(winner);
      }
    }

    requestAnimationFrame(frame);
  }

  function finishSpin(winner) {
    isSpinning = false;
    lastWinnerItem = winner;
    spinBtn.disabled = false;
    hubSpinBtn.classList.remove('is-spinning');
    wheelLights.classList.remove('is-spinning');
    hubPillText.textContent = '开转';
    spinBtnLabel.textContent = '开转啦！';

    setSpeech(`哇——！就吃「${winner.name}」啦♪`);
    sound.playWin();
    vibrate([25, 45, 40]);
    launchConfetti();

    setTimeout(() => {
      openWinnerModal(winner);
    }, 240);
  }

  // ---------- Confetti Celebration ----------
  let confettiRaf = null;
  function launchConfetti() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    confettiCanvas.width = Math.round(w * dpr);
    confettiCanvas.height = Math.round(h * dpr);
    confettiCanvas.style.width = `${w}px`;
    confettiCanvas.style.height = `${h}px`;
    const ctx = confettiCanvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ['#FF8FAB', '#FFE585', '#9BE5C4', '#9FD8FF', '#D5C2FF', '#FFC29F'];
    const shapes = ['circle', 'rect', 'heart', 'star'];
    const particles = Array.from({ length: 62 }, () => {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.45;
      const speed = 6 + Math.random() * 10;
      return {
        x: w * 0.5 + (Math.random() - 0.5) * 70,
        y: h * 0.44,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.5,
        size: 6 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.24,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        life: 1,
        decay: 0.0085 + Math.random() * 0.007,
      };
    });

    if (confettiRaf) cancelAnimationFrame(confettiRaf);

    const drawHeart = (s) => {
      ctx.beginPath();
      ctx.moveTo(0, s * 0.35);
      ctx.bezierCurveTo(-s, -s * 0.35, -s * 0.5, -s, 0, -s * 0.3);
      ctx.bezierCurveTo(s * 0.5, -s, s, -s * 0.35, 0, s * 0.35);
      ctx.fill();
    };

    const drawStar = (s) => {
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const rad = i % 2 === 0 ? s * 0.85 : s * 0.34;
        const a = (i * Math.PI) / 4;
        const x = Math.cos(a) * rad;
        const y = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      let alive = 0;
      for (const p of particles) {
        if (p.life <= 0) continue;
        alive++;
        p.vy += 0.28;
        p.vx *= 0.988;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        p.life -= p.decay;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.48, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'heart') {
          drawHeart(p.size);
        } else if (p.shape === 'star') {
          drawStar(p.size);
        } else {
          ctx.fillRect(-p.size * 0.55, -p.size * 0.28, p.size * 1.1, p.size * 0.56);
        }
        ctx.restore();
      }
      if (alive > 0) {
        confettiRaf = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, w, h);
        confettiRaf = null;
      }
    };

    confettiRaf = requestAnimationFrame(tick);
  }

  // ---------- Winner Modal ----------
  function openWinnerModal(item) {
    winnerEmoji.textContent = item.emoji || '🍽️';
    winnerFoodName.textContent = item.name;
    winnerComment.textContent = WIN_COMMENTS[Math.floor(Math.random() * WIN_COMMENTS.length)];
    skipTodayBtn.hidden = getEnabledItems().length <= 2;
    winnerBackdrop.hidden = false;
  }

  function closeWinnerModal() {
    winnerBackdrop.hidden = true;
  }

  // ---------- Menu Drawer Rendering ----------
  function buildEmojiPicker() {
    emojiPickerRow.innerHTML = '';
    EMOJI_CHOICES.forEach((em) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'emoji-opt' + (em === selectedNewEmoji ? ' active' : '');
      btn.textContent = em;
      btn.setAttribute('aria-label', `表情 ${em}`);
      btn.addEventListener('click', () => {
        selectedNewEmoji = em;
        userPickedEmoji = true;
        newEmojiBtn.textContent = em;
        emojiPickerRow.querySelectorAll('.emoji-opt').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        emojiPickerRow.hidden = true;
        sound.playTap();
      });
      emojiPickerRow.appendChild(btn);
    });
  }

  function renderFoodList() {
    updateCounts();
    foodList.innerHTML = '';

    if (state.items.length === 0) {
      const li = document.createElement('li');
      li.className = 'food-list-empty';
      li.textContent = '菜单空空如也～在上方输入框添加你想吃的美食吧！';
      foodList.appendChild(li);
      return;
    }

    state.items.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'food-item' + (item.enabled ? '' : ' is-disabled');

      // Slice color dot (tap to cycle pastel color)
      const swatch = document.createElement('button');
      swatch.type = 'button';
      swatch.className = 'color-swatch-btn';
      swatch.style.background = item.color;
      swatch.title = '点击换颜色';
      swatch.setAttribute('aria-label', `更换 ${item.name} 的转盘颜色`);
      swatch.addEventListener('click', () => {
        const cur = PASTEL_PALETTE.indexOf(item.color);
        item.color = PASTEL_PALETTE[(cur + 1) % PASTEL_PALETTE.length];
        saveState();
        renderFoodList();
        drawWheel();
        sound.playTap();
      });

      const emojiSpan = document.createElement('span');
      emojiSpan.className = 'food-emoji';
      emojiSpan.textContent = item.emoji || '🍽️';

      li.appendChild(swatch);
      li.appendChild(emojiSpan);

      if (editingItemId === item.id) {
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'food-edit-input';
        input.maxLength = 16;
        input.value = item.name;
        const commitEdit = () => {
          const val = input.value.trim();
          if (val) {
            item.name = val.slice(0, 16);
            saveState();
            drawWheel();
            sound.playAdd();
          }
          editingItemId = null;
          renderFoodList();
        };
        input.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            commitEdit();
          } else if (e.key === 'Escape') {
            editingItemId = null;
            renderFoodList();
          }
        });
        input.addEventListener('blur', commitEdit);
        li.appendChild(input);
        setTimeout(() => {
          input.focus();
          input.select();
        }, 20);
      } else {
        const nameBtn = document.createElement('button');
        nameBtn.type = 'button';
        nameBtn.className = 'food-name-btn';
        nameBtn.textContent = item.name;
        nameBtn.title = '点击编辑名称';
        nameBtn.addEventListener('click', () => {
          editingItemId = item.id;
          renderFoodList();
          sound.playTap();
        });
        li.appendChild(nameBtn);
      }

      const actions = document.createElement('div');
      actions.className = 'item-actions';

      // Edit icon button
      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'mini-icon-btn';
      editBtn.setAttribute('aria-label', `编辑 ${item.name}`);
      editBtn.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
      editBtn.addEventListener('click', () => {
        editingItemId = item.id;
        renderFoodList();
        sound.playTap();
      });

      // Delete icon button
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'mini-icon-btn delete';
      delBtn.setAttribute('aria-label', `删除 ${item.name}`);
      delBtn.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>';
      delBtn.addEventListener('click', () => {
        state.items = state.items.filter((it) => it.id !== item.id);
        saveState();
        renderFoodList();
        drawWheel();
        sound.playDelete();
        vibrate(12);
        showToast(`已移除「${item.name}」`);
      });

      // Enable/disable switch
      const sw = document.createElement('button');
      sw.type = 'button';
      sw.className = 'mini-switch';
      sw.setAttribute('role', 'switch');
      sw.setAttribute('aria-checked', String(item.enabled));
      sw.setAttribute('aria-label', `启用 ${item.name}`);
      sw.addEventListener('click', () => {
        item.enabled = !item.enabled;
        saveState();
        renderFoodList();
        drawWheel();
        sound.playTap();
      });

      actions.appendChild(editBtn);
      actions.appendChild(delBtn);
      actions.appendChild(sw);
      li.appendChild(actions);

      foodList.appendChild(li);
    });
  }

  function openMenu() {
    editingItemId = null;
    emojiPickerRow.hidden = true;
    renderFoodList();
    menuBackdrop.hidden = false;
    sound.playTap();
  }

  function closeMenu() {
    editingItemId = null;
    menuBackdrop.hidden = true;
  }

  // ---------- Event Wiring ----------
  spinBtn.addEventListener('click', spinWheel);
  hubSpinBtn.addEventListener('click', spinWheel);

  soundToggleBtn.addEventListener('click', () => {
    state.sound = !state.sound;
    saveState();
    updateSoundUI();
    if (state.sound) {
      sound.playTap();
      showToast('已开启可爱音效 ♪');
    } else {
      showToast('已静音');
    }
  });

  soundCheck.addEventListener('change', () => {
    state.sound = soundCheck.checked;
    saveState();
    updateSoundUI();
    if (state.sound) sound.playTap();
  });

  hapticCheck.addEventListener('change', () => {
    state.haptic = hapticCheck.checked;
    saveState();
    if (state.haptic) vibrate(15);
    showToast(state.haptic ? '已开启轻震反馈' : '已关闭震动反馈');
  });

  openMenuBtn.addEventListener('click', openMenu);
  closeMenuBtn.addEventListener('click', () => {
    sound.playTap();
    closeMenu();
  });
  menuBackdrop.addEventListener('click', (e) => {
    if (e.target === menuBackdrop) closeMenu();
  });

  newEmojiBtn.addEventListener('click', () => {
    emojiPickerRow.hidden = !emojiPickerRow.hidden;
    sound.playTap();
  });

  newFoodInput.addEventListener('input', () => {
    if (!userPickedEmoji) {
      const guessed = guessEmoji(newFoodInput.value);
      selectedNewEmoji = guessed === '🍽️' ? '🍜' : guessed;
      newEmojiBtn.textContent = selectedNewEmoji;
    }
  });

  addFoodForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const rawName = newFoodInput.value.trim();
    if (!rawName) {
      showToast('先输入一道想吃的菜名吧～');
      newFoodInput.focus();
      return;
    }
    const cleanName = rawName.slice(0, 16);
    if (state.items.length >= 24) {
      showToast('菜单最多放 24 项哦，先删掉几个吧～');
      return;
    }
    if (state.items.some((it) => it.name === cleanName)) {
      showToast('菜单里已经有这一道啦～');
      return;
    }
    const emoji = userPickedEmoji ? selectedNewEmoji : guessEmoji(cleanName);
    const newItem = makeItem(cleanName, emoji, state.items.length, true);
    state.items.unshift(newItem);
    saveState();
    renderFoodList();
    drawWheel();
    sound.playAdd();
    vibrate(14);
    showToast(`已加入「${cleanName}」`);
    newFoodInput.value = '';
    userPickedEmoji = false;
    selectedNewEmoji = '🍜';
    newEmojiBtn.textContent = '🍜';
  });

  // Preset buttons
  document.querySelectorAll('.preset-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const key = chip.getAttribute('data-preset');
      const preset = PRESETS[key];
      if (!preset) return;
      state.items = preset.items.map((it, idx) => makeItem(it.name, it.emoji, idx, true));
      saveState();
      renderFoodList();
      drawWheel();
      sound.playAdd();
      vibrate(16);
      showToast(`已切换为「${preset.label}」菜单`);
    });
  });

  enableAllBtn.addEventListener('click', () => {
    state.items.forEach((it) => { it.enabled = true; });
    saveState();
    renderFoodList();
    drawWheel();
    sound.playTap();
    showToast('已全部启用～');
  });

  resetDefaultBtn.addEventListener('click', () => {
    state.items = DEFAULT_ITEMS.map((it, idx) => makeItem(it.name, it.emoji, idx, true));
    saveState();
    renderFoodList();
    drawWheel();
    sound.playAdd();
    showToast('已恢复默认菜单');
  });

  // Winner modal buttons
  acceptWinnerBtn.addEventListener('click', () => {
    sound.playTap();
    closeWinnerModal();
    showToast(`祝你开开心心吃${lastWinnerItem ? lastWinnerItem.name : ''}～`);
  });

  respinBtn.addEventListener('click', () => {
    sound.playTap();
    closeWinnerModal();
    setTimeout(spinWheel, 80);
  });

  skipTodayBtn.addEventListener('click', () => {
    if (lastWinnerItem) {
      const target = state.items.find((it) => it.id === lastWinnerItem.id);
      if (target) {
        target.enabled = false;
        saveState();
        updateCounts();
        drawWheel();
        showToast(`已暂时移出「${target.name}」，再转一次吧`);
      }
    }
    closeWinnerModal();
    if (getEnabledItems().length >= 2) {
      setTimeout(spinWheel, 140);
    }
  });

  winnerBackdrop.addEventListener('click', (e) => {
    if (e.target === winnerBackdrop) closeWinnerModal();
  });

  // Install tip modal & PWA beforeinstallprompt
  tipInstallBtn.addEventListener('click', () => {
    sound.playTap();
    closeMenu();
    tipBackdrop.hidden = false;
  });

  closeTipBtn.addEventListener('click', () => {
    sound.playTap();
    tipBackdrop.hidden = true;
  });

  tipBackdrop.addEventListener('click', (e) => {
    if (e.target === tipBackdrop) tipBackdrop.hidden = true;
  });

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    installBtn.hidden = false;
  });

  installBtn.addEventListener('click', async () => {
    sound.playTap();
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      const { outcome } = await deferredInstallPrompt.userChoice.catch(() => ({ outcome: 'dismissed' }));
      if (outcome === 'accepted') {
        installBtn.hidden = true;
        showToast('已添加到手机主屏幕～');
      }
      deferredInstallPrompt = null;
    } else {
      tipBackdrop.hidden = false;
    }
  });

  window.addEventListener('appinstalled', () => {
    installBtn.hidden = true;
    showToast('小转盘安装好啦～');
  });

  // Escape closes dialogs
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!tipBackdrop.hidden) tipBackdrop.hidden = true;
      else if (!winnerBackdrop.hidden) closeWinnerModal();
      else if (!menuBackdrop.hidden) closeMenu();
    }
  });

  // Redraw wheel cleanly on viewport resize
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(drawWheel, 120);
  });

  // ---------- Rotate gentle idle messages ----------
  function startIdleMessages() {
    let idx = 0;
    clearInterval(idleLineTimer);
    idleLineTimer = setInterval(() => {
      if (isSpinning || !winnerBackdrop.hidden) return;
      idx = (idx + 1) % IDLE_LINES.length;
      setSpeech(IDLE_LINES[idx], false);
    }, 6500);
  }

  // ---------- Register Service Worker (http/https only) ----------
  if ('serviceWorker' in navigator && /^https?:$/.test(window.location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // ---------- Init ----------
  buildBezelLights();
  buildEmojiPicker();
  updateSoundUI();
  updateCounts();
  drawWheel();
  startIdleMessages();
})();
