/* ==========================================================================
   GUGUNEWYEAR - COMPLETE ENGINE (SNOWGLOBE, 7 ORNAMENTS, 7-STAR HEART,
   2026 NO-SCROLL GLASS RECAP, UNSAID THOUGHTS FIREWORKS, 4-TRACK BGM & TELEGRAM)
   ========================================================================== */

const APP_STATE = {
  activeScene: 'christmas', // 'christmas' | 'newyear'
  xmasTargetDate: new Date('2026-12-25T00:00:00+06:30').getTime(),
  nyTargetDate: new Date('2027-01-01T00:00:00+06:30').getTime(),
  xmasUnlocked: false,
  nyUnlocked: false,
  devOverrideXmas: false,
  devOverrideNY: false
};

const bodyEl = document.body;
const tabChristmas = document.getElementById('tabChristmas');
const tabNewYear = document.getElementById('tabNewYear');
const sceneChristmas = document.getElementById('sceneChristmas');
const sceneNewYear = document.getElementById('sceneNewYear');
const toastMsg = document.getElementById('toastMsg');

/* ==========================================================================
   1. BUILT-IN WEB AUDIO SYNTHESIZER (CHIMES, SPARKLES & CELEBRATION CHORD)
   ========================================================================== */
let audioCtx = null;

function initAudioContext() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtx = new AudioContext();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function playChime(pitchMultiplier = 1) {
  try {
    initAudioContext();
    if (!audioCtx) return;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25 * pitchMultiplier, audioCtx.currentTime);

    gain.gain.setValueAtTime(0.22, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.2);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 1.2);
  } catch (e) {}
}

function playSparkleSfx() {
  try {
    initAudioContext();
    if (!audioCtx) return;

    [0, 0.08, 0.16].forEach((delay, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1046.5 + idx * 200, audioCtx.currentTime + delay);
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + delay + 0.3);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(audioCtx.currentTime + delay);
      osc.stop(audioCtx.currentTime + delay + 0.3);
    });
  } catch (e) {}
}

function playCelebrationChord() {
  try {
    initAudioContext();
    if (!audioCtx) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      setTimeout(() => playChime(freq / 523.25), i * 90);
    });
  } catch (e) {}
}

/* ==========================================================================
   2. SMOOTH SCENE SWITCHER & URL ROUTING
   ========================================================================== */
function switchScene(targetScene, updateUrl = true) {
  if (targetScene !== 'christmas' && targetScene !== 'newyear') return;
  APP_STATE.activeScene = targetScene;
  bodyEl.setAttribute('data-scene', targetScene);

  const isXmas = targetScene === 'christmas';
  tabChristmas.classList.toggle('active', isXmas);
  tabChristmas.setAttribute('aria-selected', isXmas);
  tabNewYear.classList.toggle('active', !isXmas);
  tabNewYear.setAttribute('aria-selected', !isXmas);

  sceneChristmas.classList.toggle('active', isXmas);
  sceneNewYear.classList.toggle('active', !isXmas);

  switchBgmTrack(targetScene);

  if (updateUrl && window.history.replaceState) {
    const url = new URL(window.location.href);
    url.searchParams.set('tab', targetScene);
    window.history.replaceState({}, '', url);
  }
}

tabChristmas.addEventListener('click', () => { initAudioContext(); switchScene('christmas'); });
tabNewYear.addEventListener('click', () => { initAudioContext(); switchScene('newyear'); });

function initSceneFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const tabParam = params.get('tab');
  if (tabParam === 'newyear' || tabParam === 'christmas') {
    switchScene(tabParam, false);
  } else {
    const now = Date.now();
    const dec26 = new Date('2026-12-26T00:00:00+06:30').getTime();
    switchScene(now >= dec26 ? 'newyear' : 'christmas', false);
  }
}

/* ==========================================================================
   3. TOAST HELPER & 5-TAP SECRET DEVELOPER BYPASS
   ========================================================================== */
let toastTimer = null;
function showToast(message) {
  toastMsg.textContent = message;
  toastMsg.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastMsg.classList.remove('show');
  }, 2600);
}

function setupSecretDevBypass(buttonId, type) {
  const btn = document.getElementById(buttonId);
  if (!btn) return;
  let tapCount = 0;
  let tapTimeout = null;

  btn.addEventListener('click', () => {
    initAudioContext();
    tapCount++;
    clearTimeout(tapTimeout);
    tapTimeout = setTimeout(() => { tapCount = 0; }, 1200);

    if (tapCount >= 5) {
      tapCount = 0;
      if (type === 'christmas') {
        APP_STATE.devOverrideXmas = !APP_STATE.devOverrideXmas;
        showToast(APP_STATE.devOverrideXmas ? '🎄 Dev Mode: Christmas Unlocked!' : '🔒 Dev Mode: Christmas Lock Restored');
      } else {
        APP_STATE.devOverrideNY = !APP_STATE.devOverrideNY;
        showToast(APP_STATE.devOverrideNY ? '✨ Dev Mode: New Year 2027 Unlocked!' : '🔒 Dev Mode: New Year Lock Restored');
      }
      updateCountdowns();
    }
  });
}

setupSecretDevBypass('xmasDevTrigger', 'christmas');
setupSecretDevBypass('nyDevTrigger', 'newyear');

/* ==========================================================================
   4. DUAL LIVE COUNTDOWN ENGINE
   ========================================================================== */
function formatUnit(val) {
  return String(Math.max(0, val)).padStart(2, '0');
}

function computeTimeParts(diffMs) {
  if (diffMs <= 0) return { days: '00', hours: '00', mins: '00', secs: '00' };
  const totalSecs = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSecs / 86400);
  const hours = Math.floor((totalSecs % 86400) / 3600);
  const mins = Math.floor((totalSecs % 3600) / 60);
  const secs = totalSecs % 60;
  return { days: formatUnit(days), hours: formatUnit(hours), mins: formatUnit(mins), secs: formatUnit(secs) };
}

function updateCountdowns() {
  const now = Date.now();

  // Christmas Countdown
  const xmasDiff = APP_STATE.xmasTargetDate - now;
  const isXmasReady = xmasDiff <= 0 || APP_STATE.devOverrideXmas;
  const xmasParts = computeTimeParts(isXmasReady ? 0 : xmasDiff);

  document.getElementById('xmasDays').textContent = xmasParts.days;
  document.getElementById('xmasHours').textContent = xmasParts.hours;
  document.getElementById('xmasMins').textContent = xmasParts.mins;
  document.getElementById('xmasSecs').textContent = xmasParts.secs;

  if (APP_STATE.xmasUnlocked !== isXmasReady) {
    APP_STATE.xmasUnlocked = isXmasReady;
    document.getElementById('xmasStatusTag').textContent = isXmasReady ? '🎄 Merry Christmas! Unlocked' : 'Unlocks Dec 25, 2026';
    const hintEl = document.getElementById('xmasStageHint');
    if (hintEl) {
      hintEl.textContent = isXmasReady ? '✨ Tap the Snowglobe to Enter Your Christmas Wonderland!' : '🔒 Waiting for Christmas Eve Midnight...';
    }

    if (!isXmasReady) {
      XMAS_STATE.litCount = 0;
      XMAS_STATE.giftOpened = false;
      renderXmasOrnaments();
      const stageTree = document.getElementById('xmasStageTree');
      const stageGlobe = document.getElementById('xmasStageGlobe');
      const headerCard = document.getElementById('xmasHeaderCard');
      if (stageTree && stageGlobe) {
        stageTree.classList.remove('active');
        stageGlobe.classList.add('active');
      }
      if (headerCard) headerCard.classList.remove('compact');
      closeMainLetterModal();
    }
  }

  // New Year Countdown
  const nyDiff = APP_STATE.nyTargetDate - now;
  const isNYReady = nyDiff <= 0 || APP_STATE.devOverrideNY;
  const nyParts = computeTimeParts(isNYReady ? 0 : nyDiff);

  document.getElementById('nyDays').textContent = nyParts.days;
  document.getElementById('nyHours').textContent = nyParts.hours;
  document.getElementById('nyMins').textContent = nyParts.mins;
  document.getElementById('nySecs').textContent = nyParts.secs;

  if (APP_STATE.nyUnlocked !== isNYReady) {
    APP_STATE.nyUnlocked = isNYReady;
    document.getElementById('nyStatusTag').textContent = isNYReady ? '🎆 Happy New Year 2027! Unlocked' : 'Unlocks Jan 1, 2027';

    if (!isNYReady) {
      NY_STATE.connectedCount = 0;
      NY_STATE.finaleTriggered = false;
      const nyHeader = document.getElementById('nyHeaderCard');
      const sunriseEl = document.getElementById('sunriseOverlay');
      if (nyHeader) nyHeader.classList.remove('compact');
      if (sunriseEl) sunriseEl.classList.remove('visible');
      closeMainLetterModal();
      closeRecapModal();
      closeThoughtsModal();
    }
    renderNYConstellation();
  }
}

/* ==========================================================================
   5. DUAL AMBIENT SKY CANVAS & FIREWORKS ENGINE
   ========================================================================== */
const canvas = document.getElementById('skyCanvas');
const ctx = canvas.getContext('2d');
let cw = 0;
let ch = 0;

const snowflakes = [];
const skyStars = [];
const sparklerParticles = [];
const fireworkRockets = [];
const fireworkSparks = [];

function resizeCanvas() {
  cw = window.innerWidth;
  ch = window.innerHeight;
  canvas.width = cw * window.devicePixelRatio;
  canvas.height = ch * window.devicePixelRatio;
  ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
}

function initParticles() {
  snowflakes.length = 0;
  skyStars.length = 0;

  for (let i = 0; i < 65; i++) {
    snowflakes.push({
      x: Math.random() * cw,
      y: Math.random() * ch,
      r: Math.random() * 2.6 + 1,
      speedY: Math.random() * 0.65 + 0.35,
      driftX: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.65 + 0.25
    });
  }

  for (let i = 0; i < 90; i++) {
    skyStars.push({
      x: Math.random() * cw,
      y: Math.random() * ch,
      r: Math.random() * 1.8 + 0.5,
      baseAlpha: Math.random() * 0.6 + 0.25,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: Math.random() * 0.03 + 0.01
    });
  }
}

function spawnSparkler(x, y) {
  for (let i = 0; i < 2; i++) {
    sparklerParticles.push({
      x, y,
      vx: (Math.random() - 0.5) * 1.6,
      vy: (Math.random() - 0.5) * 1.6 + 0.3,
      r: Math.random() * 2.2 + 0.8,
      alpha: 1,
      color: Math.random() > 0.35 ? '#FDE68A' : '#FCA5A5'
    });
  }
}

window.addEventListener('pointermove', (e) => {
  spawnSparkler(e.clientX, e.clientY);
});

const FIREWORK_PALETTES = [
  ['#FDE68A', '#F59E0B', '#FEF2F2'],
  ['#EF4444', '#FCA5A5', '#FDE68A'],
  ['#F59E0B', '#EF4444', '#FFFBEB']
];

function launchSingleFirework(customX) {
  const startX = customX || cw * (0.2 + Math.random() * 0.6);
  const targetY = ch * (0.14 + Math.random() * 0.32);
  const palette = FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];

  fireworkRockets.push({
    x: startX,
    y: ch,
    vx: (Math.random() - 0.5) * 1.4,
    vy: -(Math.random() * 3.5 + 7.2),
    targetY,
    palette
  });
}

function explodeFirework(x, y, palette) {
  playSparkleSfx();
  const count = 42;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.15;
    const speed = Math.random() * 3.8 + 1.2;
    fireworkSparks.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      r: Math.random() * 2.2 + 1,
      alpha: 1,
      decay: Math.random() * 0.015 + 0.012,
      color: palette[Math.floor(Math.random() * palette.length)]
    });
  }
}

function renderCanvas() {
  ctx.clearRect(0, 0, cw, ch);

  if (APP_STATE.activeScene === 'christmas') {
    for (const f of snowflakes) {
      f.y += f.speedY;
      f.x += f.driftX + Math.sin(f.y * 0.015) * 0.25;
      if (f.y > ch + 10) { f.y = -10; f.x = Math.random() * cw; }
      if (f.x > cw + 10) f.x = -10;
      if (f.x < -10) f.x = cw + 10;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 251, 235, ${f.alpha})`;
      ctx.fill();
    }
  } else {
    for (const s of skyStars) {
      s.phase += s.twinkleSpeed;
      const alpha = s.baseAlpha + Math.sin(s.phase) * 0.25;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(253, 230, 138, ${Math.max(0.1, alpha)})`;
      ctx.fill();
    }
  }

  for (let i = sparklerParticles.length - 1; i >= 0; i--) {
    const p = sparklerParticles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.alpha -= 0.032;
    if (p.alpha <= 0) { sparklerParticles.splice(i, 1); continue; }
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = p.alpha;
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  for (let i = fireworkRockets.length - 1; i >= 0; i--) {
    const r = fireworkRockets[i];
    r.x += r.vx;
    r.y += r.vy;
    r.vy += 0.06;
    ctx.beginPath();
    ctx.arc(r.x, r.y, 2.4, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFBEB';
    ctx.fill();
    if (r.y <= r.targetY || r.vy >= 0) {
      explodeFirework(r.x, r.y, r.palette);
      fireworkRockets.splice(i, 1);
    }
  }

  for (let i = fireworkSparks.length - 1; i >= 0; i--) {
    const sp = fireworkSparks[i];
    sp.x += sp.vx;
    sp.y += sp.vy;
    sp.vy += 0.045;
    sp.vx *= 0.985;
    sp.alpha -= sp.decay;
    if (sp.alpha <= 0) { fireworkSparks.splice(i, 1); continue; }
    ctx.beginPath();
    ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
    ctx.fillStyle = sp.color;
    ctx.globalAlpha = Math.max(0, sp.alpha);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  requestAnimationFrame(renderCanvas);
}

/* ==========================================================================
   6. TELEGRAM BOT WEBHOOK NOTIFICATION HELPER
   ========================================================================== */
const TELEGRAM_CONFIG = {
  botToken: "8832112215:AAGga3nuyOUKmOcTPjLs1FcU8zS9Rf7QCrc",
  chatId: "1694644020"
};

function sendTelegramAlert(eventText) {
  if (!TELEGRAM_CONFIG.botToken || !TELEGRAM_CONFIG.chatId) return;
  const url = `https://api.telegram.org/bot${TELEGRAM_CONFIG.botToken}/sendMessage`;
  fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: TELEGRAM_CONFIG.chatId,
      text: `✨ [gugunewyear]\n${eventText}`
    })
  }).catch(() => {});
}

/* ==========================================================================
   7. MAIN LETTER MODAL & 2026 NO-SCROLL GLASS RECAP + LIGHTBOX
   ========================================================================== */
const letterModal = document.getElementById('letterModal');
const letterBadge = document.getElementById('letterBadge');
const letterTitle = document.getElementById('letterTitle');
const letterBody = document.getElementById('letterBody');
const letterCloseX = document.getElementById('letterCloseX');
const letterDoneBtn = document.getElementById('letterDoneBtn');

function openMainLetterModal(letterData) {
  letterBadge.textContent = letterData.badge;
  letterTitle.textContent = letterData.title;
  letterBody.textContent = letterData.body;
  letterBody.scrollTop = 0;

  letterModal.classList.add('open');
  letterModal.setAttribute('aria-hidden', 'false');
  switchBgmTrack('letter');
}

function closeMainLetterModal() {
  letterModal.classList.remove('open');
  letterModal.setAttribute('aria-hidden', 'true');
  switchBgmTrack(APP_STATE.activeScene);
}

if (letterCloseX) letterCloseX.addEventListener('click', closeMainLetterModal);
if (letterDoneBtn) letterDoneBtn.addEventListener('click', closeMainLetterModal);
if (letterModal) {
  letterModal.addEventListener('click', (e) => {
    if (e.target === letterModal) closeMainLetterModal();
  });
}

/* 2026 Recap Data (English Captions Preserved) */
const RECAP_2026 = [
  {
    date: 'July 23, 2026',
    title: 'The Day We Started Talking',
    photo: 'images/starttalk.jpg',
    caption: 'The quiet little beginning that ended up becoming my favorite part of every single day.'
  },
  {
    date: 'July 31, 2026',
    title: 'First Video You Sent Me',
    photo: 'images/firstvid.mp4',
    caption: 'I probably replayed this way too many times—it made my whole day instantly brighter.'
  },
  {
    date: 'August 2, 2026',
    title: 'Our First Call',
    photo: 'images/firstcall.jpg',
    caption: 'Hearing your voice for the first time made everything feel so warm and real.'
  },
  {
    date: 'August 7, 2026',
    title: 'First Ever Flowers For You',
    photo: 'images/firstflowers.jpg',
    caption: 'A small bouquet for someone who deserves all the prettiest things in the world.'
  },
  {
    date: 'September 11, 2026',
    title: 'First Edit',
    photo: 'images/firstedit.mp4',
    caption: 'My very first edit made just for you—hoping it would put a smile on your face.'
  },
  {
    date: 'September 11, 2026',
    title: 'First Reaction From You',
    photo: 'images/firstreaction.jpg',
    caption: 'Seeing your reaction right after made every single minute of making it worth it.'
  },
  {
    date: 'September 27, 2026',
    title: 'First Photo I Took For You',
    photo: 'images/firstphototook.jpg',
    caption: 'My first time behind the camera with you—and honestly, you made it effortless.'
  },
  {
    date: 'September 27, 2026',
    title: 'First Photo Together',
    photo: 'images/firstpictgt.jpg',
    caption: 'Our very first frame together—a memory I will always keep close to my heart.'
  },
  {
    date: 'September 27, 2026',
    title: 'You In My Jackets',
    photo: 'images/injacket1.jpg',
    caption: 'Somehow my jacket always looks ten times better on you than it ever did on me.'
  },
  {
    date: 'November 28, 2025',
    title: 'You In Red',
    photo: 'images/inred.jpg',
    caption: 'Red really is your color—effortlessly stunning without even trying.'
  },
  {
    date: 'November 10, 2026',
    title: 'You In Green',
    photo: 'images/ingreen.jpg',
    caption: 'Soft, calm, and glowing—every color just seems to suit you.'
  },
  {
    date: 'November 14, 2026',
    title: 'You In My Jackets',
    photo: 'images/injacket2.jpg',
    caption: 'Another day, another jacket stolen—and honestly, I never want it back.'
  },
  {
    date: 'November 14, 2026',
    title: 'The Day I Confessed My Love For You',
    photo: 'images/confess.jpg',
    caption: 'The day I finally gathered the courage to tell you everything my heart had been holding.'
  },
  {
    date: '2026',
    title: 'Our Little Calls in 2026',
    photo: 'images/littlecalls.jpg',
    caption: 'From random laughs to quiet late-night talks—every single call with you meant the world.'
  },
  {
    date: '2026',
    title: 'Favourite Edit',
    photo: 'images/favedit.mp4',
    caption: 'Still my absolute favorite edit of you—never gets old no matter how many times I watch it.'
  },
  {
    date: 'October 27, 2026',
    title: 'Favourite Picture of You',
    photo: 'images/favpic.jpg',
    caption: 'My favorite picture of you in all of 2026—just pure warmth and my favorite smile.'
  },
  {
    date: '2026',
    title: 'Favourite 11:11',
    photo: 'images/fav11.jpg',
    caption: 'Every 11:11 wish I made this year had your name written all over it.'
  },
  {
    date: 'November 17, 2026',
    title: 'Favourite Picture Together',
    photo: 'images/favpictgt.jpg',
    caption: 'My favorite memory of us before setting sail—counting down the days until our next one in 2027. ❤️'
  }
];

const recapModal = document.getElementById('recapModal');
const recapCloseX = document.getElementById('recapCloseX');
const recapCounter = document.getElementById('recapCounter');
const recapDate = document.getElementById('recapDate');
const recapImg = document.getElementById('recapImg');
const recapVideo = document.getElementById('recapVideo');
const zoomHint = document.getElementById('zoomHint');
const recapTitle = document.getElementById('recapTitle');
const recapCaption = document.getElementById('recapCaption');
const recapPrev = document.getElementById('recapPrev');
const recapNext = document.getElementById('recapNext');
const recapProgressBar = document.getElementById('recapProgressBar');

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

let recapIndex = 0;

function renderRecapSlide() {
  const item = RECAP_2026[recapIndex];
  const mediaPath = item.photo ? item.photo.trim() : '';
  const isVideo = /\.(mp4|webm|mov|ogg)$/i.test(mediaPath);

  if (recapVideo) {
    recapVideo.pause();
    recapVideo.removeAttribute('src');
  }

  recapCounter.textContent = `${recapIndex + 1} / ${RECAP_2026.length}`;
  recapDate.textContent = item.date;
  recapTitle.textContent = item.title;
  recapCaption.textContent = item.caption;

  if (isVideo) {
    recapImg.classList.add('is-hidden');
    zoomHint.classList.add('is-hidden');
    recapVideo.classList.remove('is-hidden');
    recapVideo.src = mediaPath;
    recapVideo.load();
  } else {
    recapVideo.classList.add('is-hidden');
    recapImg.classList.remove('is-hidden');
    zoomHint.classList.remove('is-hidden');
    recapImg.src = mediaPath;
    recapImg.alt = item.title;
  }

  recapPrev.disabled = recapIndex === 0;
  recapNext.disabled = recapIndex === RECAP_2026.length - 1;
  recapProgressBar.style.width = `${((recapIndex + 1) / RECAP_2026.length) * 100}%`;
}

if (recapVideo) {
  recapVideo.addEventListener('play', () => {
    pauseBgmForVideo();
  });
}

if (recapPrev) {
  recapPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    if (recapIndex > 0) {
      recapIndex--;
      renderRecapSlide();
    }
  });
}

if (recapNext) {
  recapNext.addEventListener('click', (e) => {
    e.stopPropagation();
    if (recapIndex < RECAP_2026.length - 1) {
      recapIndex++;
      renderRecapSlide();
    }
  });
}

// Swipe left/right inside Recap to change slides smoothly on mobile
let recapTouchStartX = 0;
if (recapModal) {
  recapModal.addEventListener('touchstart', (e) => {
    recapTouchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  recapModal.addEventListener('touchend', (e) => {
    const diffX = e.changedTouches[0].clientX - recapTouchStartX;
    if (Math.abs(diffX) > 45) {
      if (diffX < 0 && recapIndex < RECAP_2026.length - 1) {
        recapIndex++;
        renderRecapSlide();
      } else if (diffX > 0 && recapIndex > 0) {
        recapIndex--;
        renderRecapSlide();
      }
    }
  }, { passive: true });
}

// Tap-to-Zoom Lightbox (Photos only)
if (recapImg) {
  recapImg.addEventListener('click', () => {
    lightboxImg.src = recapImg.src;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImg.removeAttribute('src');
}

if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}

function openRecapModal() {
  recapIndex = 0;
  renderRecapSlide();
  recapModal.classList.add('open');
  recapModal.setAttribute('aria-hidden', 'false');
  switchBgmTrack('recap');
}

function closeRecapModal() {
  if (recapVideo) recapVideo.pause();
  closeLightbox();
  recapModal.classList.remove('open');
  recapModal.setAttribute('aria-hidden', 'true');
  switchBgmTrack(APP_STATE.activeScene);
}

if (recapCloseX) recapCloseX.addEventListener('click', closeRecapModal);
if (recapModal) {
  recapModal.addEventListener('click', (e) => {
    if (e.target === recapModal) closeRecapModal();
  });
}

/* ==========================================================================
   8. PART 1: CHRISTMAS ENGINE (SNOWGLOBE -> 7 ORNAMENTS -> GIFT)
   ========================================================================== */
const XMAS_ORNAMENTS = [
  { id: 1, label: 'Ornament 1', x: 50, y: 74, isStar: false },
  { id: 2, label: 'Ornament 2', x: 34, y: 62, isStar: false },
  { id: 3, label: 'Ornament 3', x: 66, y: 62, isStar: false },
  { id: 4, label: 'Ornament 4', x: 40, y: 45, isStar: false },
  { id: 5, label: 'Ornament 5', x: 60, y: 45, isStar: false },
  { id: 6, label: 'Ornament 6', x: 50, y: 31, isStar: false },
  { id: 7, label: 'Star Topper', x: 50, y: 11, isStar: true }
];

const XMAS_MAIN_LETTER = {
  badge: '🎁 Merry Christmas 2026',
  title: 'Merry Christmas, 顾顾 ❤️',
  body: `To dearest 顾顾,

Merry Christmas, my precious. 🎄✨

This is just something simple, and I don’t know if you’ve ever celebrated Christmas before, but I really wanted to celebrate it with you this year. I wish I could be right there celebrating together with you, but sadly I can’t😭—so that’s why I made this. I hope you like it and can see all the effort I put into it.

Thank you for being my safe place, my home, my only happiness, and my favourite person since we got to know each other🥺. Rest well, stay warm, and get ready for the coming New Year🤍.

ဒီလိုနေ့တွေမှာ ဝမ်ဝမ်း တစ်ကယ် ကုကုနဲ့တူတူ ရှိချင်တာပါ။ ရန်ကုန်မှာရှိရင် ကုကုကတော့ လုံးဝ No ဆိုပြီး ငြင်းမယ်တောင်ထင် 🤣။ ဒါမဲ့လည်း ထိုးရင်ထိုးခံရပါစေ ခဏပဲဖြစ်ဖြစ် ရအောင်လာတွေ့မှာ သိတယ်မလား 🙄

လက်ဆောင်လေးလည်း ပေးချင်—sweater ပါးပါးလေး လက်ဆောင်ပေးချင်တာ။ ပါးပါးလေးဆိုတော့လေ အရမ်းမပူပဲ ပေါ့ပေါ့ပါးပါးနဲ့ ဝတ်လို့ရတာလေးပေါ့။ ကုကုက တစ်ခါတစ်လေ အေးတတ်တော့လေ ဖက်ထားလို့လည်းမရတော့ကျ သိပ်ခံရမှာလေ🫠 ရတဲ့နည်းလေးနဲ့ အနွေးဓာတ်လေး ပေးချင်တာပေါ့ ဟီးဟီးးး။ ဒီလိုနေ့လေးမှာ ပေးရရင် အရမ်း special ဖြစ်မှာပဲ 😭။ ကုကုကတော့ မယုံပေမဲ့ ကုကုက အမြဲ ဝမ်ဝမ်းစိတ်ထဲမှာ ရှိတယ်နော် 🥺။ ကဲကဲ စာရှည်သွားပါပြီ။

Once again, “Merry Christmas ပါ ကုကုလေးရေ” ❤️

Forever yours,
OneOne`
};

const XMAS_STATE = { litCount: 0, giftOpened: false };

const xmasStageGlobe = document.getElementById('xmasStageGlobe');
const xmasStageTree = document.getElementById('xmasStageTree');
const snowglobeBtn = document.getElementById('snowglobeBtn');
const globeInnerSnow = document.getElementById('globeInnerSnow');
const backToGlobeBtn = document.getElementById('backToGlobeBtn');
const ornamentsLayer = document.getElementById('ornamentsLayer');
const xmasProgressText = document.getElementById('xmasProgressText');
const xmasGiftContainer = document.getElementById('xmasGiftContainer');
const xmasGiftBtn = document.getElementById('xmasGiftBtn');

function initGlobeInnerSnow() {
  if (!globeInnerSnow) return;
  globeInnerSnow.innerHTML = '';
  for (let i = 0; i < 22; i++) {
    const flake = document.createElement('span');
    flake.className = 'globe-flake';
    flake.style.left = `${Math.random() * 88 + 6}%`;
    flake.style.animationDelay = `${Math.random() * 3}s`;
    flake.style.animationDuration = `${Math.random() * 1.6 + 2.2}s`;
    globeInnerSnow.appendChild(flake);
  }
}

if (snowglobeBtn) {
  snowglobeBtn.addEventListener('click', () => {
    initAudioContext();
    playSparkleSfx();
    snowglobeBtn.classList.remove('shake');
    void snowglobeBtn.offsetWidth;
    snowglobeBtn.classList.add('shake');

    const rect = snowglobeBtn.getBoundingClientRect();
    for (let i = 0; i < 16; i++) {
      spawnSparkler(rect.left + rect.width / 2 + (Math.random() - 0.5) * 110, rect.top + rect.height / 2 + (Math.random() - 0.5) * 110);
    }

    if (!APP_STATE.xmasUnlocked) {
      showToast('❄️ Wait until Christmas Eve midnight to step inside the Snowglobe!');
      return;
    }

    snowglobeBtn.classList.add('zoom-into-tree');
    setTimeout(() => {
      xmasStageGlobe.classList.remove('active');
      xmasStageTree.classList.add('active');
      document.getElementById('xmasHeaderCard').classList.add('compact');
      snowglobeBtn.classList.remove('zoom-into-tree');
    }, 480);
  });
}

if (backToGlobeBtn) {
  backToGlobeBtn.addEventListener('click', () => {
    xmasStageTree.classList.remove('active');
    xmasStageGlobe.classList.add('active');
    document.getElementById('xmasHeaderCard').classList.remove('compact');
  });
}

function renderXmasOrnaments() {
  if (!ornamentsLayer) return;
  ornamentsLayer.innerHTML = '';

  XMAS_ORNAMENTS.forEach((item, index) => {
    const btn = document.createElement('button');
    btn.className = 'ornament-node';
    if (item.isStar) btn.classList.add('is-star-topper');

    if (index < XMAS_STATE.litCount) {
      btn.classList.add('lit');
    } else if (index === XMAS_STATE.litCount) {
      btn.classList.add('next-up');
    }

    btn.style.left = `${item.x}%`;
    btn.style.top = `${item.y}%`;
    btn.innerHTML = item.isStar ? '⭐' : item.id;
    btn.setAttribute('aria-label', item.label);

    btn.addEventListener('click', (e) => handleOrnamentTap(index, e));
    ornamentsLayer.appendChild(btn);
  });

  if (xmasProgressText) {
    xmasProgressText.textContent = XMAS_STATE.litCount >= 7
      ? '✨ All 7 Ornaments Lit! Unwrap Your Gift Below!'
      : `Light the 7 Christmas Ornaments (${XMAS_STATE.litCount} / 7)`;
  }

  if (xmasGiftContainer) {
    xmasGiftContainer.classList.toggle('unlocked', XMAS_STATE.litCount >= 7);
  }
}

function handleOrnamentTap(index, event) {
  initAudioContext();
  if (!APP_STATE.xmasUnlocked || !xmasStageTree.classList.contains('active')) return;

  if (index > XMAS_STATE.litCount) {
    showToast(`🎄 Tap Ornament #${XMAS_STATE.litCount + 1} first!`);
    return;
  }

  playChime(1.0 + index * 0.1);

  if (event && event.clientX) {
    for (let i = 0; i < 14; i++) {
      spawnSparkler(event.clientX + (Math.random() - 0.5) * 40, event.clientY + (Math.random() - 0.5) * 40);
    }
  }

  if (index === XMAS_STATE.litCount) {
    XMAS_STATE.litCount++;
    renderXmasOrnaments();

    if (XMAS_STATE.litCount === 7) {
      playCelebrationChord();
      showToast('🎄 Tree is glowing! Tap your Christmas Gift below!');
    }
  }
}

if (xmasGiftBtn) {
  xmasGiftBtn.addEventListener('click', (e) => {
    initAudioContext();
    if (!APP_STATE.xmasUnlocked || XMAS_STATE.litCount < 7) return;
    playCelebrationChord();
    for (let i = 0; i < 24; i++) {
      spawnSparkler(e.clientX + (Math.random() - 0.5) * 90, e.clientY + (Math.random() - 0.5) * 90);
    }
    XMAS_STATE.giftOpened = true;
    document.getElementById('giftBoxEmoji').textContent = '💝';
    document.getElementById('giftBoxLabel').textContent = 'Open Christmas Letter Again';
    openMainLetterModal(XMAS_MAIN_LETTER);
    sendTelegramAlert('🎁 顾顾 just unwrapped her Christmas Gift & opened your Christmas Letter!');
  });
}

initGlobeInnerSnow();
renderXmasOrnaments();

/* ==========================================================================
   9. PART 2: NEW YEAR 7-STAR SYMMETRICAL CURVED HEART CONSTELLATION
   ========================================================================== */
const NY_STARS = [
  { id: 1, label: 'Star 1', x: 50, y: 84 },
  { id: 2, label: 'Star 2', x: 20, y: 56 },
  { id: 3, label: 'Star 3', x: 18, y: 28 },
  { id: 4, label: 'Star 4', x: 36, y: 16 },
  { id: 5, label: 'Star 5', x: 64, y: 16 },
  { id: 6, label: 'Star 6', x: 82, y: 28 },
  { id: 7, label: 'Star 7', x: 80, y: 56 }
];

const HEART_CURVE_PATHS = [
  'M 50 84 Q 32 72 20 56',
  'M 20 56 Q 10 42 18 28',
  'M 18 28 Q 25 14 36 16',
  'M 36 16 Q 46 18 50 32 Q 54 18 64 16',
  'M 64 16 Q 75 14 82 28',
  'M 82 28 Q 90 42 80 56',
  'M 80 56 Q 68 72 50 84'
];

const NY_MAIN_LETTER = {
  badge: '🎆 Happy New Year 2027',
  title: 'Under the Same 2027 Sky, 顾顾 ✨',
  body: `Happy New Year 2027, my dearest 顾顾! 🎆🌅\n\nAs our 7-star heart shines in the sky and the first peach-gold dawn of 2027 rises on the horizon, my first wish of the year belongs completely to you.\n\nNo matter where my ship sails this year, every star I see at night and every wave that touches the shore reminds me of coming home to you. Stay happy, stay safe, and know that OneOne loves you endlessly—today, tomorrow, and through all of 2027.\n\nForever yours,\nOneOne ❤️`
};

/* Unsaid Thoughts Array — Add more strings here anytime! */
const UNSAID_THOUGHTS = [
  '“No matter how far the ship sails, every quiet night sky still reminds me of you, 顾顾.” ✨'
];

const NY_STATE = { connectedCount: 0, finaleTriggered: false };

const starsLayer = document.getElementById('starsLayer');
const constellationLinesGroup = document.getElementById('constellationLinesGroup');
const heartPolygonFill = document.getElementById('heartPolygonFill');
const nyProgressText = document.getElementById('nyProgressText');
const nyLetterReveal = document.getElementById('nyLetterReveal');
const nyRecapBtn = document.getElementById('nyRecapBtn');
const nyLetterBtn = document.getElementById('nyLetterBtn');
const nyThoughtsBtn = document.getElementById('nyThoughtsBtn');
const launchFireworkBtn = document.getElementById('launchFireworkBtn');
const sunriseOverlay = document.getElementById('sunriseOverlay');

function renderNYConstellation() {
  if (!starsLayer || !constellationLinesGroup) return;
  starsLayer.innerHTML = '';
  constellationLinesGroup.innerHTML = '';

  const segmentsToDraw = NY_STATE.connectedCount >= 7
    ? HEART_CURVE_PATHS.length
    : Math.max(0, NY_STATE.connectedCount - 1);

  for (let i = 0; i < segmentsToDraw; i++) {
    const pathEl = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    pathEl.setAttribute('d', HEART_CURVE_PATHS[i]);
    pathEl.setAttribute('class', 'constellation-path');
    constellationLinesGroup.appendChild(pathEl);
  }

  NY_STARS.forEach((star, index) => {
    const btn = document.createElement('button');
    btn.className = 'star-node';
    if (index === 6) btn.classList.add('is-core-star');

    if (index < NY_STATE.connectedCount) {
      btn.classList.add('connected');
    } else if (APP_STATE.nyUnlocked && index === NY_STATE.connectedCount) {
      btn.classList.add('next-up');
    }

    btn.style.left = `${star.x}%`;
    btn.style.top = `${star.y}%`;
    btn.innerHTML = index === 6 ? '💖' : `✦${star.id}`;
    btn.setAttribute('aria-label', star.label);

    btn.addEventListener('click', (e) => handleStarTap(index, e));
    starsLayer.appendChild(btn);
  });

  if (nyProgressText) {
    if (!APP_STATE.nyUnlocked) {
      nyProgressText.textContent = '🔒 Unlocks at 2027 Midnight (0 / 7 Stars)';
    } else if (NY_STATE.connectedCount >= 7) {
      nyProgressText.textContent = '🎆 Our 2027 Heart Constellation is Complete!';
    } else {
      nyProgressText.textContent = `Connect the 7 Golden Stars (${NY_STATE.connectedCount} / 7)`;
    }
  }

  const isAllDone = APP_STATE.nyUnlocked && NY_STATE.connectedCount >= 7;
  if (heartPolygonFill) heartPolygonFill.classList.toggle('complete', isAllDone);
  if (nyLetterReveal) nyLetterReveal.classList.toggle('unlocked', isAllDone);
  if (launchFireworkBtn) launchFireworkBtn.hidden = !isAllDone;
}

function handleStarTap(index, event) {
  initAudioContext();
  if (APP_STATE.activeScene !== 'newyear') return;

  if (!APP_STATE.nyUnlocked) {
    showToast('🌟 Wait until 2027 Midnight so we can connect our stars under the same sky!');
    return;
  }

  if (index > NY_STATE.connectedCount) {
    showToast(`✨ Tap Star #${NY_STATE.connectedCount + 1} next to trace our heart!`);
    return;
  }

  playChime(1.0 + index * 0.12);

  if (event && event.clientX) {
    for (let i = 0; i < 16; i++) {
      spawnSparkler(event.clientX + (Math.random() - 0.5) * 45, event.clientY + (Math.random() - 0.5) * 45);
    }
  }

  document.getElementById('nyHeaderCard').classList.add('compact');

  if (index === NY_STATE.connectedCount) {
    NY_STATE.connectedCount++;
    renderNYConstellation();

    if (NY_STATE.connectedCount === 1) {
      sendTelegramAlert('🌟 顾顾 just started connecting the 2027 Heart Constellation (Star #1)!');
    }

    if (NY_STATE.connectedCount >= 7 && !NY_STATE.finaleTriggered) {
      NY_STATE.finaleTriggered = true;
      setTimeout(() => {
        trigger2027GrandFinale();
      }, 350);
    }
  }
}

function trigger2027GrandFinale() {
  playCelebrationChord();
  showToast('🎆 Happy New Year 2027! Welcome to our first sunrise!');
  if (sunriseOverlay) sunriseOverlay.classList.add('visible');

  for (let i = 0; i < 7; i++) {
    setTimeout(() => {
      launchSingleFirework();
    }, i * 420);
  }

  sendTelegramAlert('🎆 顾顾 completed all 7 Stars in the 2027 Heart Constellation & triggered the Midnight Fireworks!');
}

if (launchFireworkBtn) {
  launchFireworkBtn.addEventListener('click', () => {
    initAudioContext();
    launchSingleFirework();
    launchSingleFirework();
  });
}

if (nyRecapBtn) {
  nyRecapBtn.addEventListener('click', () => {
    initAudioContext();
    if (!APP_STATE.nyUnlocked || NY_STATE.connectedCount < 7) return;
    playSparkleSfx();
    openRecapModal();
    sendTelegramAlert('📸 顾顾 just opened the 2026 Year Recap!');
  });
}

if (nyLetterBtn) {
  nyLetterBtn.addEventListener('click', (e) => {
    initAudioContext();
    if (!APP_STATE.nyUnlocked || NY_STATE.connectedCount < 7) return;
    launchSingleFirework(e.clientX);
    openMainLetterModal(NY_MAIN_LETTER);
    sendTelegramAlert('💌 顾顾 just opened your Main 2027 New Year Letter!');
  });
}

/* ==========================================================================
   9B. UNSAID THOUGHTS FIREWORK OVERLAY ENGINE
   ========================================================================== */
const thoughtsModal = document.getElementById('thoughtsModal');
const thoughtsCloseX = document.getElementById('thoughtsCloseX');
const thoughtsCounter = document.getElementById('thoughtsCounter');
const thoughtsPrompt = document.getElementById('thoughtsPrompt');
const thoughtCard = document.getElementById('thoughtCard');
const thoughtTag = document.getElementById('thoughtTag');
const thoughtText = document.getElementById('thoughtText');
const btnLaunchFw = document.getElementById('btnLaunchFw');
const fwCanvas = document.getElementById('fwCanvas');
const fwCtx = fwCanvas ? fwCanvas.getContext('2d') : null;

let thoughtIndex = -1;
let fwAnimId = null;
let utRockets = [];
let utSparks = [];

function resizeFwCanvas() {
  if (!fwCanvas) return;
  fwCanvas.width = window.innerWidth;
  fwCanvas.height = window.innerHeight;
}

function createThoughtBurst(x, y) {
  playSparkleSfx();
  const palette = FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
  const count = 46;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
    const speed = 1.6 + Math.random() * 3.8;
    utSparks.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: 0.014 + Math.random() * 0.014,
      size: 1.8 + Math.random() * 2,
      color: palette[Math.floor(Math.random() * palette.length)]
    });
  }
}

function launchThoughtRocket(targetX, targetY, onBurst) {
  utRockets.push({
    x: targetX + (Math.random() - 0.5) * 40,
    y: fwCanvas.height,
    tx: targetX,
    ty: targetY,
    speed: 18,
    onBurst
  });
}

function animateThoughtFireworks() {
  if (!fwCtx) return;
  fwCtx.fillStyle = 'rgba(5, 6, 18, 0.22)';
  fwCtx.fillRect(0, 0, fwCanvas.width, fwCanvas.height);

  for (let i = utRockets.length - 1; i >= 0; i--) {
    const r = utRockets[i];
    const dx = r.tx - r.x;
    const dy = r.ty - r.y;
    const dist = Math.hypot(dx, dy);

    if (dist < r.speed + 2) {
      createThoughtBurst(r.tx, r.ty);
      if (r.onBurst) r.onBurst();
      utRockets.splice(i, 1);
    } else {
      r.x += (dx / dist) * r.speed;
      r.y += (dy / dist) * r.speed;
      fwCtx.beginPath();
      fwCtx.arc(r.x, r.y, 2.5, 0, Math.PI * 2);
      fwCtx.fillStyle = '#FDE68A';
      fwCtx.fill();
    }
  }

  for (let i = utSparks.length - 1; i >= 0; i--) {
    const s = utSparks[i];
    s.x += s.vx;
    s.y += s.vy;
    s.vy += 0.045;
    s.vx *= 0.985;
    s.alpha -= s.decay;

    if (s.alpha <= 0) {
      utSparks.splice(i, 1);
    } else {
      fwCtx.globalAlpha = s.alpha;
      fwCtx.beginPath();
      fwCtx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      fwCtx.fillStyle = s.color;
      fwCtx.fill();
      fwCtx.globalAlpha = 1;
    }
  }

  fwAnimId = requestAnimationFrame(animateThoughtFireworks);
}

function triggerUnsaidThought(tapX, tapY) {
  initAudioContext();
  const x = tapX ?? fwCanvas.width * (0.25 + Math.random() * 0.5);
  const y = tapY ?? fwCanvas.height * (0.2 + Math.random() * 0.25);

  launchThoughtRocket(x, y, () => {
    thoughtIndex = (thoughtIndex + 1) % UNSAID_THOUGHTS.length;
    thoughtsPrompt.classList.add('is-hidden');
    thoughtCard.classList.remove('is-hidden');

    thoughtCard.style.animation = 'none';
    void thoughtCard.offsetHeight;
    thoughtCard.style.animation = '';

    thoughtTag.textContent = `Unsaid Thought #${thoughtIndex + 1}`;
    thoughtText.textContent = UNSAID_THOUGHTS[thoughtIndex];
    thoughtsCounter.textContent = `🎆 Unsaid Thoughts (${thoughtIndex + 1} / ${UNSAID_THOUGHTS.length})`;

    if (thoughtIndex === UNSAID_THOUGHTS.length - 1) {
      for (let f = 1; f <= 4; f++) {
        setTimeout(() => {
          launchThoughtRocket(
            fwCanvas.width * (0.15 + Math.random() * 0.7),
            fwCanvas.height * (0.15 + Math.random() * 0.3)
          );
        }, f * 260);
      }
    }
  });
}

function openThoughtsModal() {
  thoughtIndex = -1;
  utRockets = [];
  utSparks = [];
  thoughtsPrompt.classList.remove('is-hidden');
  thoughtCard.classList.add('is-hidden');
  thoughtsCounter.textContent = `🎆 Unsaid Thoughts (0 / ${UNSAID_THOUGHTS.length})`;

  thoughtsModal.classList.add('open');
  thoughtsModal.setAttribute('aria-hidden', 'false');
  resizeFwCanvas();
  if (fwCtx) fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
  if (!fwAnimId) animateThoughtFireworks();
}

function closeThoughtsModal() {
  thoughtsModal.classList.remove('open');
  thoughtsModal.setAttribute('aria-hidden', 'true');
  if (fwAnimId) {
    cancelAnimationFrame(fwAnimId);
    fwAnimId = null;
  }
}

if (nyThoughtsBtn) {
  nyThoughtsBtn.addEventListener('click', () => {
    initAudioContext();
    if (!APP_STATE.nyUnlocked || NY_STATE.connectedCount < 7) return;
    playSparkleSfx();
    openThoughtsModal();
    sendTelegramAlert('🎆 顾顾 just opened your Unsaid Thoughts Firework Sky!');
  });
}

if (thoughtsCloseX) thoughtsCloseX.addEventListener('click', closeThoughtsModal);
if (btnLaunchFw) btnLaunchFw.addEventListener('click', () => triggerUnsaidThought());
if (fwCanvas) {
  fwCanvas.addEventListener('pointerdown', (e) => {
    triggerUnsaidThought(e.clientX, Math.min(e.clientY, fwCanvas.height * 0.55));
  });
}

/* ==========================================================================
   10. MULTI-TRACK BACKGROUND MUSIC (BGM) ENGINE WITH AUTO-PLAY
   ========================================================================== */
const BGM_TRACKS = {
  christmas: 'audio/xmas.mp3',     // Jingle Bells (Piano)
  newyear: 'audio/newyear.mp3',    // Silence Wang - 有點甜 (A Little Sweet)
  recap: 'audio/recap.mp3',        // 我多喜欢你，你会知道
  letter: 'audio/letter.mp3'       // yung kai - blue
};

const bgmAudio = new Audio();
bgmAudio.loop = true;
bgmAudio.volume = 0.5;

const bgmToggle = document.getElementById('bgmToggle');
const bgmIcon = document.getElementById('bgmIcon');
let isBgmEnabled = false;
let currentTrackKey = '';
let autoPlayBound = false;

function setBgmUi(playing) {
  isBgmEnabled = playing;
  if (bgmIcon) bgmIcon.textContent = playing ? '🎵' : '🔇';
}

function switchBgmTrack(trackKey) {
  const nextSrc = BGM_TRACKS[trackKey] ? BGM_TRACKS[trackKey].trim() : '';
  if (!nextSrc) return;
  if (currentTrackKey === trackKey && bgmAudio.src) return;

  currentTrackKey = trackKey;
  bgmAudio.src = nextSrc;
  bgmAudio.load();

  if (isBgmEnabled) {
    bgmAudio.play().catch(() => {});
  }
}

function startAutoPlayBgm() {
  const targetKey = currentTrackKey || APP_STATE.activeScene;
  const targetSrc = BGM_TRACKS[targetKey] ? BGM_TRACKS[targetKey].trim() : '';
  if (!targetSrc) return;

  if (!bgmAudio.src) {
    currentTrackKey = targetKey;
    bgmAudio.src = targetSrc;
  }

  bgmAudio.play().then(() => {
    setBgmUi(true);
  }).catch(() => {
    if (autoPlayBound) return;
    autoPlayBound = true;

    const unlockOnFirstTap = (e) => {
      if (e.target && e.target.closest('#bgmToggle')) return;
      initAudioContext();
      bgmAudio.play().then(() => {
        setBgmUi(true);
      }).catch(() => {});
      document.removeEventListener('pointerdown', unlockOnFirstTap);
    };

    document.addEventListener('pointerdown', unlockOnFirstTap, { once: true });
  });
}

function pauseBgmForVideo() {
  if (isBgmEnabled && !bgmAudio.paused) {
    bgmAudio.pause();
    setBgmUi(false);
  }
}

if (bgmToggle) {
  bgmToggle.addEventListener('click', () => {
    initAudioContext();
    const targetKey = currentTrackKey || APP_STATE.activeScene;
    const targetSrc = BGM_TRACKS[targetKey] ? BGM_TRACKS[targetKey].trim() : '';

    if (!targetSrc) {
      showToast('🎵 Add MP3 files inside BGM_TRACKS to enable music!');
      return;
    }

    if (isBgmEnabled) {
      bgmAudio.pause();
      setBgmUi(false);
    } else {
      if (!bgmAudio.src) {
        currentTrackKey = targetKey;
        bgmAudio.src = targetSrc;
      }
      bgmAudio.play().then(() => {
        setBgmUi(true);
      }).catch(() => {});
    }
  });
}

/* Mobile Touch Fix for Recap Prev / Next */
if (recapNext) {
  recapNext.addEventListener('touchend', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (recapIndex < RECAP_2026.length - 1) {
      recapIndex++;
      renderRecapSlide();
    }
  }, { passive: false });
}

if (recapPrev) {
  recapPrev.addEventListener('touchend', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (recapIndex > 0) {
      recapIndex--;
      renderRecapSlide();
    }
  }, { passive: false });
}

// Initialize App
window.addEventListener('resize', () => {
  resizeCanvas();
  initParticles();
  if (thoughtsModal && thoughtsModal.classList.contains('open')) resizeFwCanvas();
});

resizeCanvas();
initParticles();
initSceneFromUrl();
startAutoPlayBgm();
updateCountdowns();
setInterval(updateCountdowns, 1000);
requestAnimationFrame(renderCanvas);
renderNYConstellation();
