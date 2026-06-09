// ===== 设置相识日期（请修改为你们的真实相识日期）=====
const MET_DATE = new Date('2024-01-01'); // TODO: 改成真实日期

// ===== 时间问候语 =====
function updateGreeting() {
  const hour = new Date().getHours();
  let greeting;
  if (hour < 6) greeting = '🌙 夜深了，但想你的心还醒着';
  else if (hour < 9) greeting = '🌅 早安，愿新的一天有你';
  else if (hour < 12) greeting = '☀️ 上午好，今天的阳光像你的笑容';
  else if (hour < 14) greeting = '🌤️ 中午好，记得好好吃饭';
  else if (hour < 18) greeting = '🌻 下午好，想你的心情一直在线';
  else if (hour < 21) greeting = '🌆 傍晚好，晚霞再美也不如你';
  else greeting = '🌙 晚安，愿梦里有我';
  const el = document.getElementById('timeGreeting');
  if (el) el.textContent = greeting;
}
updateGreeting();

// ===== 滚动进度条 =====
window.addEventListener('scroll', () => {
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
  document.getElementById('progressBar').style.width = progress + '%';
});

// ===== Canvas 背景粒子系统（增强：混合星星 + 心形粒子）=====
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];
let mouse = { x: -1000, y: -1000 };

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
  constructor() {
    this.reset();
    this.y = Math.random() * canvas.height;
  }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = -10;
    this.size = Math.random() * 2.5 + 0.5;
    this.speedY = Math.random() * 0.3 + 0.1;
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.opacity = Math.random() * 0.55 + 0.3;
    // 日落色调：金色、暖橙、粉色、琥珀
    this.isHeart = Math.random() < 0.12;
    this.hue = this.isHeart ? 15 + Math.random() * 20 : 25 + Math.random() * 20;
    this.wobble = Math.random() * Math.PI * 2;
    this.wobbleSpeed = (Math.random() - 0.5) * 0.02;
  }
  update() {
    this.y += this.speedY;
    this.x += this.speedX + Math.sin(this.wobble) * 0.2;
    this.wobble += this.wobbleSpeed;

    // 鼠标吸引
    const dx = mouse.x - this.x;
    const dy = mouse.y - this.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 150) {
      this.x += dx / dist * 0.3;
      this.y += dy / dist * 0.3;
    }

    if (this.y > canvas.height + 10) this.reset();
    if (this.x < -10) this.x = canvas.width + 10;
    if (this.x > canvas.width + 10) this.x = -10;
  }
  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);

    if (this.isHeart) {
      // 绘制小心形
      const s = this.size * 3;
      ctx.fillStyle = `hsla(${this.hue}, 80%, 62%, ${this.opacity * 0.75})`;
      ctx.beginPath();
      const topCurveHeight = s * 0.3;
      ctx.moveTo(0, s * 0.4);
      // 左半边心形
      ctx.bezierCurveTo(0, s * 0.1, -s * 0.5, topCurveHeight, -s * 0.5, s * 0.15);
      ctx.bezierCurveTo(-s * 0.5, s * 0.5, 0, s * 0.9, 0, s);
      // 右半边心形
      ctx.bezierCurveTo(0, s * 0.9, s * 0.5, s * 0.5, s * 0.5, s * 0.15);
      ctx.bezierCurveTo(s * 0.5, topCurveHeight, 0, s * 0.1, 0, s * 0.4);
      ctx.fill();
    } else {
      // 圆形星光
      ctx.beginPath();
      ctx.arc(0, 0, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${this.hue}, 75%, 65%, ${this.opacity})`;
      ctx.fill();

      // 十字光芒
      if (this.size > 1.5) {
        ctx.strokeStyle = `hsla(${this.hue}, 75%, 70%, ${this.opacity * 0.4})`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(-this.size * 2, 0);
        ctx.lineTo(this.size * 2, 0);
        ctx.moveTo(0, -this.size * 2);
        ctx.lineTo(0, this.size * 2);
        ctx.stroke();
      }
    }
    ctx.restore();
  }
}

for (let i = 0; i < 120; i++) {
  particles.push(new Particle());
}

document.addEventListener('mousemove', e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});
document.addEventListener('touchmove', e => {
  mouse.x = e.touches[0].clientX;
  mouse.y = e.touches[0].clientY;
}, { passive: true });

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });

  // 连线
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const absDx = Math.abs(dx);
      const absDy = Math.abs(dy);
      if (absDx < 80 && absDy < 80) {
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 80) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(255,180,100,${0.1 * (1 - dist/80)})`;
          ctx.stroke();
        }
      }
    }
  }

  requestAnimationFrame(animateParticles);
}
animateParticles();

// ===== 鼠标拖尾心形 =====
let mouseTrailThrottle = 0;
document.addEventListener('mousemove', (e) => {
  mouseTrailThrottle++;
  if (mouseTrailThrottle % 4 !== 0) return; // 节流，每4个像素生成一个
  const heart = document.createElement('span');
  heart.className = 'mouse-heart';
  heart.textContent = ['💕', '✨', '💫', '🌸'][Math.floor(Math.random() * 4)];
  heart.style.left = e.clientX + 'px';
  heart.style.top = e.clientY + 'px';
  const angle = Math.random() * Math.PI * 2;
  const dist = 20 + Math.random() * 30;
  heart.style.setProperty('--mhx', Math.cos(angle) * dist + 'px');
  heart.style.setProperty('--mhy', Math.sin(angle) * dist + 'px');
  heart.style.setProperty('--mhr', (Math.random() - 0.5) * 60 + 'deg');
  heart.style.animationDuration = (0.6 + Math.random() * 0.8) + 's';
  document.body.appendChild(heart);
  heart.addEventListener('animationend', () => heart.remove());
});

// ===== 浮动气泡系统 =====
const COMPLIMENTS = [
  '你笑起来真好看 😊', '今天也很想你 💭', '你是最特别的 ✨',
  '有你在真好 💗', '你的眼睛里有星星 ⭐', '每天想你一百遍 💕',
  '你是我的小太阳 ☀️', '独一无二的你 💎', '和你聊天最开心 🎵',
  '你的声音很好听 🎀', '想你想到睡不着 🌙', '你是最好的礼物 🎁',
  '最喜欢你了 💝', '你就是我的幸运星 🌟', '有你就够了 💖',
];

function spawnBubble() {
  const bubble = document.createElement('span');
  bubble.className = 'floating-bubble';
  bubble.textContent = COMPLIMENTS[Math.floor(Math.random() * COMPLIMENTS.length)];
  bubble.style.left = (5 + Math.random() * 80) + '%';
  bubble.style.bottom = '-30px';
  bubble.style.animationDuration = (6 + Math.random() * 8) + 's';
  bubble.style.animationDelay = '0s';
  document.body.appendChild(bubble);
  bubble.addEventListener('animationend', () => bubble.remove());
}
// 每 3-7 秒生成一个气泡
function scheduleBubble() {
  spawnBubble();
  setTimeout(scheduleBubble, 3000 + Math.random() * 7000);
}
setTimeout(scheduleBubble, 5000);

// ===== 信封交互 =====
const envelopeOverlay = document.getElementById('envelopeOverlay');
const envelope = document.getElementById('envelope');

envelope.addEventListener('click', () => {
  envelope.classList.add('open');
  spawnHearts(12, envelope);
  setTimeout(() => {
    envelopeOverlay.classList.add('hidden');
    document.body.style.overflow = '';
    // 触发滚动动画
    requestAnimationFrame(() => {
      checkAnimations();
    });
    // 显示实时计数器
    document.getElementById('liveCounter').style.opacity = '1';
    showToast('💌 信已送达～让我陪你慢慢看下去');
    // 自动开始播放音乐
    if (!musicPlaying) toggleMusic();
    // 2秒后自动缓慢滚动
    setTimeout(startAutoScroll, 2000);
  }, 800);
});

// ===== 自动缓慢滚动 =====
let autoScrollActive = false;
let autoScrollRAF = null;
let autoScrollPaused = false;
const SCROLL_SPEED = 0.6; // 每帧像素（~36px/s），足够流畅且不会被截断

function startAutoScroll() {
  if (autoScrollActive) return;
  // 确保页面确实可以滚动
  if (document.documentElement.scrollHeight <= window.innerHeight + 10) {
    // 页面太短，不需要滚动
    return;
  }
  autoScrollActive = true;
  autoScrollPaused = false;
  autoScrollStep();
}

function autoScrollStep() {
  if (!autoScrollActive || autoScrollPaused) {
    autoScrollRAF = null;
    return;
  }

  const scrollBottom = window.innerHeight + window.scrollY;
  const docHeight = document.documentElement.scrollHeight;

  if (scrollBottom >= docHeight - 20) {
    autoScrollActive = false;
    autoScrollRAF = null;
    return;
  }

  // 用 behavior:'auto' 避免和 scroll-behavior:smooth 冲突
  window.scrollBy({ top: SCROLL_SPEED, left: 0, behavior: 'auto' });
  autoScrollRAF = requestAnimationFrame(autoScrollStep);
}

function stopAutoScroll() {
  autoScrollActive = false;
  if (autoScrollRAF) {
    cancelAnimationFrame(autoScrollRAF);
    autoScrollRAF = null;
  }
}

// 用户手动操作时暂停，3 秒无操作后恢复
let userScrollTimer = null;
function onUserInteract() {
  if (!autoScrollActive) return;
  autoScrollPaused = true;
  if (autoScrollRAF) {
    cancelAnimationFrame(autoScrollRAF);
    autoScrollRAF = null;
  }
  if (userScrollTimer) clearTimeout(userScrollTimer);
  userScrollTimer = setTimeout(() => {
    if (autoScrollActive) {
      autoScrollPaused = false;
      autoScrollStep();
    }
  }, 3000);
}

window.addEventListener('wheel', onUserInteract, { passive: true });
window.addEventListener('touchmove', onUserInteract, { passive: true });
window.addEventListener('keydown', (e) => {
  if (['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','PageUp','PageDown','Space','Home','End'].includes(e.code)) {
    onUserInteract();
  }
});

// ===== 飘落心形 =====
function spawnHearts(count, sourceEl) {
  const rect = sourceEl ? sourceEl.getBoundingClientRect() : { left: window.innerWidth/2, top: window.innerHeight/2 };
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const hearts = ['💕', '💖', '💗', '💝', '💘', '❤️', '💓', '✨', '🌹'];

  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'falling-heart';
    el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    el.style.left = (cx + (Math.random() - 0.5) * 400) + 'px';
    el.style.top = cy + 'px';
    el.style.fontSize = (16 + Math.random() * 30) + 'px';
    el.style.animationDuration = (2 + Math.random() * 3) + 's';
    el.style.animationDelay = Math.random() * 0.5 + 's';
    document.body.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }
}

// ===== 烟花效果 =====
function spawnFirework(x, y) {
  const colors = ['#ffb860', '#ffd700', '#ff9070', '#ffcc88', '#ff6b4a', '#ffe0a0', '#fff8e0'];
  const count = 35;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'firework';
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
    const dist = 60 + Math.random() * 130;
    el.style.setProperty('--tx', Math.cos(angle) * dist + 'px');
    el.style.setProperty('--ty', Math.sin(angle) * dist + 'px');
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.style.background = colors[Math.floor(Math.random() * colors.length)];
    el.style.width = (3 + Math.random() * 6) + 'px';
    el.style.height = el.style.width;
    el.style.animationDuration = (1 + Math.random() * 1.5) + 's';
    document.body.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }
}

// ===== Toast 消息 =====
function showToast(msg) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  document.body.appendChild(toast);
  toast.addEventListener('animationend', (e) => {
    if (e.animationName === 'toastOut') toast.remove();
  });
}

// ===== 记忆卡片点击 Toast =====
function showCardToast(msg) {
  showToast(msg);
  // 顺便来点小爱心
  const btn = document.getElementById('heartClicker');
  if (btn) spawnHearts(3, btn);
}

// ===== 心形点击计数 =====
let heartClicks = parseInt(localStorage.getItem('loveClicks') || '0');
document.getElementById('clickCount').textContent = heartClicks;

function clickHeart(e) {
  heartClicks++;
  document.getElementById('clickCount').textContent = heartClicks;
  localStorage.setItem('loveClicks', heartClicks);

  // 弹出 +1 动画
  const pop = document.createElement('span');
  pop.className = 'click-pop';
  pop.textContent = '+1 💗';
  pop.style.left = e.clientX + 'px';
  pop.style.top = e.clientY + 'px';
  document.body.appendChild(pop);
  pop.addEventListener('animationend', () => pop.remove());

  // 里程碑提示
  if (heartClicks === 10) showToast('🎉 已经点了10次了！你的爱意我收到了~');
  if (heartClicks === 50) showToast('💝 50次！看来你真的很爱我呢~');
  if (heartClicks === 99) showToast('💖 99次！长长久久，永远在一起！');
  if (heartClicks === 520) showToast('🌹 520！我爱你！！');
  if (heartClicks === 1314) showToast('💍 1314！一生一世！！');

  // 小爱心飘出
  spawnHearts(2, e.target);
}

// ===== 音乐播放器（Web Audio API 轻音乐生成器）=====
let musicPlaying = false;
let audioCtx = null;
let masterGain = null;
let musicTimeout = null;
let musicLoopActive = false;

// ===== 致爱丽丝（Für Elise）音符频率表 =====
// A小调，A3=220Hz, E5=659.25Hz
const C3 = 130.81, E3 = 164.81, Gs3 = 207.65, A3 = 220.00, B3 = 246.94;
const C4 = 261.63, D4 = 293.66, Ds4 = 311.13, E4 = 329.63, Gs4 = 415.30;
const A4 = 440.00, B4 = 493.88, C5 = 523.25, D5 = 587.33, Ds5 = 622.25, E5 = 659.25;

function ensureAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.10; // 轻柔音量
    masterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
}

// 播放单个音符（柔和音色）
function playNote(freq, startTime, duration, vol = 1) {
  if (!audioCtx || !masterGain) return;
  const t = startTime || audioCtx.currentTime;

  // 主音色：正弦波（干净温暖）
  const osc1 = audioCtx.createOscillator();
  osc1.type = 'sine';
  osc1.frequency.value = freq;

  // 副音色：轻微三角波增加厚度
  const osc2 = audioCtx.createOscillator();
  osc2.type = 'triangle';
  osc2.frequency.value = freq * 1.002; // 微失谐增加温暖感
  osc2.detune.value = -8;

  const noteGain = audioCtx.createGain();
  // ADSR 包络（钢琴感：快速 attack，缓慢 decay）
  noteGain.gain.setValueAtTime(0, t);
  noteGain.gain.linearRampToValueAtTime(vol * 0.75, t + 0.04);  // attack（钢琴般快速）
  noteGain.gain.linearRampToValueAtTime(vol * 0.45, t + 0.15);  // decay
  noteGain.gain.linearRampToValueAtTime(vol * 0.35, t + duration * 0.6); // sustain
  noteGain.gain.linearRampToValueAtTime(0.001, t + duration);  // release

  osc1.connect(noteGain);
  osc2.connect(noteGain);
  noteGain.connect(masterGain);

  osc1.start(t);
  osc2.start(t);
  osc1.stop(t + duration + 0.3);
  osc2.stop(t + duration + 0.3);
}

// 播放和弦（柔和的铺底）
function playChord(freqs, startTime, duration) {
  freqs.forEach((f, i) => {
    playNote(f, startTime + i * 0.04, duration, 0.3);
  });
}

// ===== 致爱丽丝 主旋律循环 =====
function playMusicLoop() {
  if (!musicLoopActive) return;

  const now = audioCtx.currentTime;

  // 致爱丽丝 A段 标志性旋律（贝多芬 Bagatelle No.25）
  // 速度：~100 bpm，八分音符 ≈ 0.3s
  const melody = [
    // === 乐句1：标志性开头 (0–3.6s) ===
    { f: E5,  t: 0.0, d: 0.28 },    // E5 ♪
    { f: Ds5, t: 0.3, d: 0.28 },    // D#5 ♪
    { f: E5,  t: 0.6, d: 0.28 },    // E5 ♪
    { f: Ds5, t: 0.9, d: 0.28 },    // D#5 ♪
    { f: E5,  t: 1.2, d: 0.40 },    // E5 ♩
    { f: B4,  t: 1.6, d: 0.50 },    // B4 ♩.
    { f: D5,  t: 2.1, d: 0.50 },    // D5 ♩
    { f: C5,  t: 2.6, d: 0.40 },    // C5 ♩
    { f: A4,  t: 3.0, d: 1.2 },     // A4 half

    // === 乐句2：上行 (4.2–8.4s) ===
    { f: C4,  t: 4.2, d: 0.45 },    // C4
    { f: E4,  t: 4.7, d: 0.45 },    // E4
    { f: A4,  t: 5.2, d: 0.45 },    // A4
    { f: B4,  t: 5.7, d: 0.45 },    // B4

    { f: E4,  t: 6.2, d: 0.45 },    // E4
    { f: Gs4, t: 6.7, d: 0.45 },    // G#4
    { f: B4,  t: 7.2, d: 0.45 },    // B4
    { f: C5,  t: 7.7, d: 0.7 },     // C5

    // === 乐句3：重复标志性旋律 (8.4–12.6s) ===
    { f: E5,  t: 8.4, d: 0.28 },    // E5 ♪
    { f: Ds5, t: 8.7, d: 0.28 },    // D#5 ♪
    { f: E5,  t: 9.0, d: 0.28 },    // E5 ♪
    { f: Ds5, t: 9.3, d: 0.28 },    // D#5 ♪
    { f: E5,  t: 9.6, d: 0.40 },    // E5 ♩
    { f: B4,  t: 10.0, d: 0.50 },   // B4 ♩.
    { f: D5,  t: 10.5, d: 0.50 },   // D5 ♩
    { f: C5,  t: 11.0, d: 0.40 },   // C5 ♩
    { f: A4,  t: 11.4, d: 1.2 },    // A4 half

    // === 乐句4：下行收束 (12.6–16.8s) ===
    { f: C4,  t: 12.6, d: 0.45 },   // C4
    { f: E4,  t: 13.1, d: 0.45 },   // E4
    { f: A4,  t: 13.6, d: 0.45 },   // A4
    { f: B4,  t: 14.1, d: 0.45 },   // B4

    { f: E4,  t: 14.6, d: 0.45 },   // E4
    { f: C5,  t: 15.1, d: 0.55 },   // C5
    { f: B4,  t: 15.7, d: 0.40 },   // B4
    { f: A4,  t: 16.1, d: 1.6 },    // A4 延长收束
  ];

  // 播放旋律
  melody.forEach(({ f, t, d }) => {
    playNote(f, now + t, d, 0.85);
  });

  // A小调分解和弦铺底（低八度）
  const chordPattern = [
    { notes: [A3, C4, E4], t: 0.0 },     // Am
    { notes: [E3, Gs3, B3], t: 4.2 },    // E
    { notes: [A3, C4, E4], t: 8.4 },     // Am
    { notes: [E3, Gs3, B3], t: 12.6 },   // E → Am
    { notes: [A3, C4, E4], t: 15.0 },    // Am 收束
  ];

  chordPattern.forEach(({ notes, t }) => {
    playChord(notes, now + t, 4.0);
  });

  // 循环（~17.7秒一循环）
  musicTimeout = setTimeout(playMusicLoop, 17700);
}

function startMusic() {
  ensureAudioContext();
  musicLoopActive = true;
  playMusicLoop();
}

function stopMusic() {
  musicLoopActive = false;
  if (musicTimeout) {
    clearTimeout(musicTimeout);
    musicTimeout = null;
  }
}

function toggleMusic() {
  musicPlaying = !musicPlaying;
  const btn = document.getElementById('musicBtn');
  if (musicPlaying) {
    btn.textContent = '🎶';
    btn.classList.add('playing');
    startMusic();
    showToast('🎵 轻音乐响起～愿你此刻心情平静');
  } else {
    btn.textContent = '🎵';
    btn.classList.remove('playing');
    stopMusic();
  }
}

// ===== "不"按钮逃跑（增强版）=====
const ESCAPE_MSGS = ['哪里跑！💨', '别想逃~ 😜', '点不到我吧 😝', '哈哈哈追不上 🏃', '你跑不掉的 😏', '乖乖就范吧 💖', '抓到你了！✨', '还想跑？🤭'];
function moveBtn(btn) {
  const maxX = window.innerWidth - btn.offsetWidth - 20;
  const maxY = window.innerHeight - btn.offsetHeight - 20;
  const newX = Math.max(0, Math.random() * maxX);
  const newY = Math.max(0, Math.random() * maxY);
  btn.style.position = 'fixed';
  btn.style.left = newX + 'px';
  btn.style.top = newY + 'px';
  btn.style.zIndex = '200';
  btn.textContent = ESCAPE_MSGS[Math.floor(Math.random() * ESCAPE_MSGS.length)];
  // 逃跑时留下小爱心
  spawnHearts(2, btn);
}

// ===== 点击"我愿意" =====
function sayYes() {
  spawnFirework(window.innerWidth * 0.3, window.innerHeight * 0.3);
  setTimeout(() => spawnFirework(window.innerWidth * 0.7, window.innerHeight * 0.5), 200);
  setTimeout(() => spawnFirework(window.innerWidth * 0.5, window.innerHeight * 0.6), 500);
  setTimeout(() => spawnFirework(window.innerWidth * 0.2, window.innerHeight * 0.7), 700);
  setTimeout(() => spawnFirework(window.innerWidth * 0.8, window.innerHeight * 0.3), 900);

  // 大量心形飘落
  for (let i = 0; i < 8; i++) {
    setTimeout(() => spawnHearts(15, document.getElementById('yesBtn')), i * 300);
  }

  // 关闭"不"按钮
  const noBtn = document.getElementById('noBtn1');
  if (noBtn) noBtn.style.display = 'none';

  // 修改按钮文字
  const yesBtn = document.getElementById('yesBtn');
  yesBtn.textContent = '💖 太 好 了！！！💖';
  yesBtn.style.whiteSpace = 'nowrap';
  yesBtn.style.fontSize = 'clamp(0.9rem, 3vw, 1.3em)';
  yesBtn.style.padding = '0.7rem 1.2rem';
  yesBtn.style.maxWidth = '95vw';
  yesBtn.style.overflow = 'hidden';
  yesBtn.style.textOverflow = 'ellipsis';
  yesBtn.style.background = 'linear-gradient(135deg, #ffd700, #ff6b4a)';
  yesBtn.disabled = true;
  yesBtn.style.cursor = 'default';

  showToast('🎉 好开心！！！你就是我的全世界！🌹');

  // 滚动到最后一节
  setTimeout(() => {
    document.getElementById('section9').scrollIntoView({ behavior: 'smooth' });
  }, 1500);
}

// ===== 滚动动画 Observer =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('[data-animate]').forEach(el => {
  observer.observe(el);
});

function checkAnimations() {
  document.querySelectorAll('[data-animate]').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.8) {
      el.classList.add('visible');
    }
  });
}

// 滚动时持续检查动画
window.addEventListener('scroll', () => {
  checkAnimations();
  updateLiveCounter();
});

// ===== 打字机效果 =====
function typeWriter(el, text, speed = 80, callback) {
  let i = 0;
  const cursor = el.querySelector('.cursor');
  function type() {
    if (i < text.length) {
      const char = text[i];
      if (char === '<') {
        const end = text.indexOf('>', i);
        el.innerHTML = el.innerHTML.replace(cursor?.outerHTML || '', '') + text.substring(i, end + 1);
        i = end + 1;
      } else {
        const before = el.innerHTML.replace(cursor?.outerHTML || '', '');
        el.innerHTML = before + char;
        i++;
      }
      if (!el.querySelector('.cursor')) {
        const span = document.createElement('span');
        span.className = 'cursor';
        el.appendChild(span);
      }
      setTimeout(type, speed + Math.random() * 40);
    } else {
      if (callback) callback();
    }
  }
  type();
}

function startTypewriter1() {
  const el = document.getElementById('typewriter1');
  const text = '和你在一起的每一个瞬间，都值得被珍藏……';
  typeWriter(el, text, 90, () => {
    // 第一段打完后，自动开始第二段
    setTimeout(() => startTypewriter2(), 500);
  });
}

function startTypewriter2() {
  const el = document.getElementById('typewriter2');
  const text = '我做过最勇敢的事，不是一个人面对这个世界，而是鼓起勇气对你说出这句话——我喜欢你。';
  typeWriter(el, text, 70);
}

// 监听第五节进入视野
const typewriterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      if (!document.getElementById('typewriter1').textContent.trim().includes('珍藏')) {
        startTypewriter1();
      }
    }
  });
}, { threshold: 0.5 });
typewriterObserver.observe(document.getElementById('section5'));

// ===== 计算天数 =====
function updateDays() {
  const now = new Date();
  const diff = now - MET_DATE;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const weeks = Math.floor(days / 7);
  document.getElementById('daysCount').textContent = days;
  document.getElementById('weeksCount').textContent = weeks;
}
updateDays();

// ===== 实时精确计数器 =====
function updateLiveCounter() {
  const now = new Date();
  const diff = now - MET_DATE;

  const totalSecs = Math.floor(diff / 1000);
  const years = Math.floor(totalSecs / (365.25 * 24 * 3600));
  const remainingAfterYears = totalSecs - years * 365.25 * 24 * 3600;
  const days = Math.floor(remainingAfterYears / (24 * 3600));
  const remainingAfterDays = remainingAfterYears - days * 24 * 3600;
  const hours = Math.floor(remainingAfterDays / 3600);
  const remainingAfterHours = remainingAfterDays - hours * 3600;
  const mins = Math.floor(remainingAfterHours / 60);
  const secs = Math.floor(remainingAfterHours - mins * 60);

  const elYears = document.getElementById('liveYears');
  const elDays = document.getElementById('liveDays');
  const elHours = document.getElementById('liveHours');
  const elMins = document.getElementById('liveMins');
  const elSecs = document.getElementById('liveSecs');

  if (elYears) elYears.textContent = years;
  if (elDays) elDays.textContent = days;
  if (elHours) elHours.textContent = hours;
  if (elMins) elMins.textContent = mins;
  if (elSecs) elSecs.textContent = secs;
}
updateLiveCounter();
setInterval(updateLiveCounter, 1000);

// ===== 全局点击烟花 =====
document.addEventListener('dblclick', (e) => {
  spawnFirework(e.clientX, e.clientY);
  spawnHearts(5, { getBoundingClientRect: () => ({ left: e.clientX, top: e.clientY, width: 0, height: 0 }) });
});

// ===== 键盘快捷键 =====
document.addEventListener('keydown', (e) => {
  if (e.key === 'y' || e.key === 'Y') {
    sayYes();
  }
});

// ===== 手机端触摸涟漪 =====
document.addEventListener('touchstart', (e) => {
  if (e.touches.length === 1 && e.target.tagName !== 'BUTTON') {
    spawnHearts(2, { getBoundingClientRect: () => ({
      left: e.touches[0].clientX, top: e.touches[0].clientY, width: 0, height: 0
    })});
  }
}, { passive: true });

// ===== 画廊卡片鼠标跟随光效 =====
document.querySelectorAll('.gallery-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const sparkle = card.querySelector('.card-sparkle');
    if (sparkle) {
      sparkle.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
      sparkle.style.setProperty('--my', (e.clientY - rect.top) + 'px');
    }
  });
});

console.log('%c💝 李华1 ❤️ 李华2 %c| %c愿每一份真心都不被辜负 🌹',
  'font-size:1.2em;color:#ffb860;', '', 'color:#ffd700;');
console.log('%c按 Y 键可以触发"我愿意"哦~', 'color:#ffc090;font-style:italic;');
console.log('%c双击任意位置放烟花 ✨', 'color:#ffc090;font-style:italic;');
console.log('%c左下角爱心可以一直点 💗', 'color:#ffc090;font-style:italic;');
console.log('%c记得修改 MET_DATE 为你们的真实相识日期哦~ 📅', 'color:#ffd700;');
