/* =========================================================
   1. UNLOCK TIMESTAMPS (UTC +6:30 Myanmar Time)
   ========================================================= */
const XMAS_UNLOCK_TIME = new Date('2026-12-25T00:00:00+06:30').getTime();
const NY_UNLOCK_TIME   = new Date('2027-01-01T00:00:00+06:30').getTime();

let devUnlocked = false;
let activeTab = 'xmas'; // 'xmas' | 'ny'

/* =========================================================
   2. CONTENT DATA (LETTERS, RECAP, UNSAID THOUGHTS)
   ========================================================= */
const XMAS_MAIN_LETTER = {
  badge: '🎁 Merry Christmas 2026',
  title: 'Merry Christmas, 顾顾 ❤️',
  body: `To dearest 顾顾,

Merry Christmas, my precious. 🎄✨

This is just something simple, and I don’t know if you’ve ever celebrated Christmas before, but I really wanted to celebrate it with you this year. I wish I could be right there celebrating together with you, but sadly I can’t🥹😭—so that’s why I made this. I hope you like it and can see all the effort I put into it.

Thank you for being my safe place, my home, my only happiness, and my favourite person since we got to know each other🥺. Rest well, stay warm, and get ready for the coming New Year🤍.

ဒီလိုနေ့တွေမှာ ဝမ်ဝမ်း တစ်ကယ် ကုကုနဲ့တူတူ ရှိချင်တာပါ။ ရန်ကုန်မှာရှိရင် ကုကုကတော့ လုံးဝ No ဆိုပြီး ငြင်းမယ်တောင်ထင် 🤣။ ဒါမဲ့လည်း ထိုးရင်ထိုးခံရပါစေ ခဏပဲဖြစ်ဖြစ် ရအောင်လာတွေ့မှာ သိတယ်မလား 🙄

လက်ဆောင်လေးလည်း ပေးချင်—sweater ပါးပါးလေး လက်ဆောင်ပေးချင်တာ။ ပါးပါးလေးဆိုတော့လေ အရမ်းမပူပဲ ပေါ့ပေါ့ပါးပါးနဲ့ ဝတ်လို့ရတာလေးပေါ့။ ကုကုက တစ်ခါတစ်လေ အေးတတ်တော့လေ ဖက်ထားလို့လည်းမရတော့ကျ ရတဲ့နည်းလေးနဲ့ အနွေးဓာတ်လေး ပေးချင်တာပေါ့ ဟီးဟီးးး။ ဒီလိုနေ့လေးမှာ ပေးရရင် အရမ်း special ဖြစ်မှာပဲ 😭။ ကုကုကတော့ မယုံပေမဲ့ ကုကုက အမြဲ ဝမ်ဝမ်းစိတ်ထဲမှာ ရှိတယ်နော် 🥺။ ကဲကဲ စာရှည်သွားပါပြီ။

Once again, “Merry Christmas ပါ ကုကုလေးရေ” ❤️

Forever yours,
OneOne`
};

// Placeholder — update this whenever your New Year letter is ready
const NY_MAIN_LETTER = {
  badge: '🎆 Happy New Year 2027',
  title: 'Happy New Year, 顾顾 ✨',
  body: `To dearest 顾顾,

[New Year letter placeholder — coming soon ✨]

Forever yours,
OneOne`
};

// Placeholder — add more strings into this array anytime!
const UNSAID_THOUGHTS = [
  '“No matter how far the ship sails, every quiet night sky still reminds me of you, 顾顾.” ✨'
];

const RECAP_2026 = [
  {
    date: 'July 23, 2026',
    title: 'The Day We Started Talking',
    photo: 'images/starttalk.jpg',
    caption: 'ရိုးရိုးရှင်းရှင်းလေး စတင်ခဲ့ပေမယ့် နောက်ပိုင်းမှာ ဝမ်ဝမ်းရဲ့ နေ့ရက်တိုင်းအတွက် အကြိုက်ဆုံး အချိန်လေး ဖြစ်လာခဲ့တဲ့နေ့။'
  },
  {
    date: 'July 31, 2026',
    title: 'First Video You Sent Me',
    photo: 'images/firstvid.mp4',
    caption: 'ကုကု ပို့ပေးတဲ့ ဒီဗီဒီယိုလေးကို ဘယ်နှစ်ခေါက်တောင် ပြန်ကြည့်မိမှန်း မသိတော့ဘူး—တစ်နေ့လုံးကို ချက်ချင်း ပြုံးပျော်သွားစေခဲ့တာ။'
  },
  {
    date: 'August 2, 2026',
    title: 'Our First Call',
    photo: 'images/firstcall.jpg',
    caption: 'ကုကုရဲ့ အသံလေးကို ပထမဆုံး ကြားလိုက်ရတဲ့အချိန် အရာအားလုံးက နွေးထွေးပြီး တကယ်ဖြစ်လာသလို ခံစားခဲ့ရတယ်။'
  },
  {
    date: 'August 7, 2026',
    title: 'First Ever Flowers For You',
    photo: 'images/firstflowers.jpg',
    caption: 'လောကကြီးရဲ့ အလှဆုံးအရာတွေနဲ့ ထိုက်တန်တဲ့ ကုကုအတွက် ပထမဆုံး ပန်းစည်းလေး။'
  },
  {
    date: 'September 11, 2026',
    title: 'First Edit',
    photo: 'images/firstedit.mp4',
    caption: 'ကုကု ပြုံးသွားစေချင်တဲ့စိတ်လေးနဲ့ ဝမ်ဝမ်း ပထမဆုံး သေချာလုပ်ပေးခဲ့တဲ့ edit လေး။'
  },
  {
    date: 'September 11, 2026',
    title: 'First Reaction From You',
    photo: 'images/firstreaction.jpg',
    caption: 'ကုကုရဲ့ reaction လေးကို မြင်လိုက်ရတဲ့အချိန် လုပ်ပေးရကျိုး အရမ်းနပ်သွားခဲ့တယ်။'
  },
  {
    date: 'September 27, 2026',
    title: 'First Photo I Took For You',
    photo: 'images/firstphototook.jpg',
    caption: 'ကုကုကို ပထမဆုံး ရိုက်ပေးခဲ့တဲ့ပုံလေး—ဘယ်လိုနေနေ လှနေတာမို့ ရိုက်ရတာ အရမ်းလွယ်ခဲ့တယ်။'
  },
  {
    date: 'September 27, 2026',
    title: 'First Photo Together',
    photo: 'images/firstpictgt.jpg',
    caption: 'နှစ်ယောက်အတူ ပထမဆုံး တွဲရိုက်ဖြစ်ခဲ့တဲ့ပုံလေး—ဝမ်ဝမ်း အမြဲတမ်း ရင်ထဲသိမ်းထားမယ့် အမှတ်တရပါ။'
  },
  {
    date: 'September 27, 2026',
    title: 'You In My Jackets',
    photo: 'images/injacket1.jpg',
    caption: 'ဝမ်ဝမ်း ဝတ်တာထက် ကုကု ဝတ်ထားတာက ဆယ်ဆလောက် ပိုလိုက်ဖက်နေတာ အမှန်ပဲ။'
  },
  {
    date: 'November 28, 2025',
    title: 'You In Red',
    photo: 'images/inred.jpg',
    caption: 'အနီရောင်က ကုကုအတွက် သီးသန့်ဖြစ်နေသလိုပဲ—ဘာမှမပြင်ဆင်ထားတာတောင် အရမ်းလှနေတာ။'
  },
  {
    date: 'November 10, 2026',
    title: 'You In Green',
    photo: 'images/ingreen.jpg',
    caption: 'အေးချမ်းပြီး ကြည့်လို့ကောင်းနေတာ—ဘယ်အရောင်ပဲဝတ်ဝတ် ကုကုနဲ့ဆို အကုန်လိုက်ဖက်နေတော့တာပဲ။'
  },
  {
    date: 'November 14, 2026',
    title: 'You In My Jackets',
    photo: 'images/injacket2.jpg',
    caption: 'နောက်ထပ်တစ်နေ့၊ နောက်ထပ် အင်္ကျီတစ်ထည်—ဒီတစ်ခါလည်း ပြန်မတောင်းချင်တော့ပါဘူး။'
  },
  {
    date: 'November 14, 2026',
    title: 'The Day I Confessed My Love For You',
    photo: 'images/confess.jpg',
    caption: 'ဝမ်ဝမ်း ရင်ထဲမှာ သိမ်းထားခဲ့သမျှ ခံစားချက်တွေကို သတ္တိမွေးပြီး ကုကုကို ဖွင့်ပြောဖြစ်ခဲ့တဲ့နေ့။'
  },
  {
    date: '2026',
    title: 'Our Little Calls in 2026',
    photo: 'images/littlecalls.jpg',
    caption: 'ရယ်မောခဲ့ကြတာတွေကနေ ညဉ့်နက်ထိ စကားပြောခဲ့ကြတာတွေအထိ—ကုကုနဲ့ ဖုန်းပြောခဲ့ရတဲ့ အချိန်တိုင်းက တန်ဖိုးရှိတယ်။'
  },
  {
    date: '2026',
    title: 'Favourite Edit',
    photo: 'images/favedit.mp4',
    caption: 'ဘယ်နှစ်ခါ ပြန်ကြည့်ကြည့် မရိုးနိုင်တဲ့ ကုကုရဲ့ အကြိုက်ဆုံး edit လေး။'
  },
  {
    date: 'October 27, 2026',
    title: 'Favourite Picture of You',
    photo: 'images/favpic.jpg',
    caption: '၂၀၂၆ တစ်နှစ်လုံးမှာ အကြိုက်ဆုံး ကုကုရဲ့ ပုံလေး—နွေးထွေးပြီး အကြိုက်ဆုံး အပြုံးလေးနဲ့။'
  },
  {
    date: '2026',
    title: 'Favourite 11:11',
    photo: 'images/fav11.jpg',
    caption: 'ဒီနှစ်ထဲမှာ ဝမ်ဝမ်း တောင်းခဲ့သမျှ 11:11 ဆုတောင်းတိုင်းမှာ ကုကု နာမည်လေးပဲ ပါနေခဲ့တာ။'
  },
  {
    date: 'November 17, 2026',
    title: 'Favourite Picture Together',
    photo: 'images/favpictgt.jpg',
    caption: 'သင်္ဘောမထွက်ခင် အကြိုက်ဆုံး နှစ်ယောက်အတူ အမှတ်တရလေး—၂၀၂၇ မှာ နောက်ထပ်ပုံလေးတွေ ထပ်ရိုက်ဖို့ ရက်တွေ ရေတွက်နေမယ်နော်။ ❤️'
  }
];

/* =========================================================
   3. DOM REFERENCES
   ========================================================= */
const tabXmas = document.getElementById('tab-xmas');
const tabNy = document.getElementById('tab-ny');
const viewXmas = document.getElementById('view-xmas');
const viewNy = document.getElementById('view-ny');

const xmasLocked = document.getElementById('xmas-locked');
const xmasUnlocked = document.getElementById('xmas-unlocked');
const nyLocked = document.getElementById('ny-locked');
const nyUnlocked = document.getElementById('ny-unlocked');

const bgmToggle = document.getElementById('bgm-toggle');
const bgmIcon = document.getElementById('bgm-icon');
const audioXmas = document.getElementById('audio-xmas');
const audioNy = document.getElementById('audio-ny');

// Letter Modal
const letterModal = document.getElementById('letter-modal');
const letterBadge = document.getElementById('letter-badge');
const letterTitle = document.getElementById('letter-title');
const letterBody = document.getElementById('letter-body');

// Recap Modal & Lightbox
const recapModal = document.getElementById('recap-modal');
const recapCounter = document.getElementById('recap-counter');
const recapDate = document.getElementById('recap-date');
const recapImg = document.getElementById('recap-img');
const recapVideo = document.getElementById('recap-video');
const zoomHint = document.getElementById('zoom-hint');
const recapTitle = document.getElementById('recap-title');
const recapCaption = document.getElementById('recap-caption');
const recapPrev = document.getElementById('recap-prev');
const recapNext = document.getElementById('recap-next');
const recapProgressBar = document.getElementById('recap-progress-bar');

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');

// Unsaid Thoughts Overlay
const thoughtsModal = document.getElementById('thoughts-modal');
const thoughtsCounter = document.getElementById('thoughts-counter');
const thoughtsPrompt = document.getElementById('thoughts-prompt');
const thoughtCard = document.getElementById('thought-card');
const thoughtTag = document.getElementById('thought-tag');
const thoughtText = document.getElementById('thought-text');
const btnLaunchFw = document.getElementById('btn-launch-fw');
const fwCanvas = document.getElementById('fw-canvas');
const fwCtx = fwCanvas.getContext('2d');

/* =========================================================
   4. BACKGROUND MUSIC CONTROLLER (AUTO-PAUSE ON VIDEO)
   ========================================================= */
let bgmEnabled = false;
let bgmPausedByVideo = false;
audioXmas.volume = 0.45;
audioNy.volume = 0.45;

function getCurrentAudio() {
  return activeTab === 'xmas' ? audioXmas : audioNy;
}

function playActiveBgm() {
  const target = getCurrentAudio();
  const other = activeTab === 'xmas' ? audioNy : audioXmas;
  other.pause();
  if (bgmEnabled && !bgmPausedByVideo) {
    target.play().catch(() => {});
  }
  bgmIcon.textContent = bgmEnabled ? '🔊' : '🔇';
}

// Auto-start BGM on first user tap anywhere
function handleFirstInteraction() {
  if (!bgmEnabled) {
    bgmEnabled = true;
    playActiveBgm();
  }
  window.removeEventListener('pointerdown', handleFirstInteraction);
}
window.addEventListener('pointerdown', handleFirstInteraction);

bgmToggle.addEventListener('click', (e) => {
  e.stopPropagation();
  bgmEnabled = !bgmEnabled;
  if (!bgmEnabled) {
    audioXmas.pause();
    audioNy.pause();
    bgmIcon.textContent = '🔇';
  } else {
    bgmPausedByVideo = false;
    playActiveBgm();
  }
});

// Auto-pause BGM when a recap .mp4 plays, resume when paused/ended
recapVideo.addEventListener('play', () => {
  bgmPausedByVideo = true;
  audioXmas.pause();
  audioNy.pause();
});

function resumeBgmAfterVideo() {
  if (bgmPausedByVideo) {
    bgmPausedByVideo = false;
    playActiveBgm();
  }
}
recapVideo.addEventListener('pause', resumeBgmAfterVideo);
recapVideo.addEventListener('ended', resumeBgmAfterVideo);

/* =========================================================
   5. TAB SWITCHING & DEV UNLOCK (5 FAST TAPS ON 🎄 OR ✨)
   ========================================================= */
function switchTab(tab) {
  activeTab = tab;
  const isXmas = tab === 'xmas';

  document.body.classList.toggle('theme-xmas', isXmas);
  document.body.classList.toggle('theme-ny', !isXmas);

  tabXmas.classList.toggle('active', isXmas);
  tabNy.classList.toggle('active', !isXmas);
  tabXmas.setAttribute('aria-selected', isXmas);
  tabNy.setAttribute('aria-selected', !isXmas);

  viewXmas.classList.toggle('active', isXmas);
  viewNy.classList.toggle('active', !isXmas);

  playActiveBgm();
}

tabXmas.addEventListener('click', () => switchTab('xmas'));
tabNy.addEventListener('click', () => switchTab('ny'));

// 5-tap Dev Unlock
let devTapCount = 0;
let devTapTimer = null;
document.querySelectorAll('.dev-trigger').forEach((el) => {
  el.addEventListener('click', () => {
    devTapCount++;
    clearTimeout(devTapTimer);
    devTapTimer = setTimeout(() => { devTapCount = 0; }, 1200);
    if (devTapCount >= 5) {
      devUnlocked = true;
      devTapCount = 0;
      updateCountdowns();
    }
  });
});

/* =========================================================
   6. COUNTDOWN TIMERS (UTC +6:30)
   ========================================================= */
function renderCountdown(containerId, diffMs) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const totalSec = Math.max(0, Math.floor(diffMs / 1000));
  const d = Math.floor(totalSec / 86400);
  const h = Math.floor((totalSec % 86400) / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;

  el.querySelector('[data-unit="d"]').textContent = String(d).padStart(2, '0');
  el.querySelector('[data-unit="h"]').textContent = String(h).padStart(2, '0');
  el.querySelector('[data-unit="m"]').textContent = String(m).padStart(2, '0');
  el.querySelector('[data-unit="s"]').textContent = String(s).padStart(2, '0');
}

function updateCountdowns() {
  const now = Date.now();

  const xmasDiff = XMAS_UNLOCK_TIME - now;
  const xmasReady = devUnlocked || xmasDiff <= 0;
  xmasLocked.classList.toggle('hidden', xmasReady);
  xmasUnlocked.classList.toggle('hidden', !xmasReady);
  if (!xmasReady) renderCountdown('xmas-countdown', xmasDiff);

  const nyDiff = NY_UNLOCK_TIME - now;
  const nyReady = devUnlocked || nyDiff <= 0;
  nyLocked.classList.toggle('hidden', nyReady);
  nyUnlocked.classList.toggle('hidden', !nyReady);
  if (!nyReady) renderCountdown('ny-countdown', nyDiff);
}

updateCountdowns();
setInterval(updateCountdowns, 1000);

/* =========================================================
   7. LETTER MODAL HANDLER
   ========================================================= */
function openLetter(data) {
  letterBadge.textContent = data.badge;
  letterTitle.textContent = data.title;
  letterBody.textContent = data.body;
  letterBody.scrollTop = 0;
  letterModal.classList.remove('hidden');
}

document.getElementById('btn-open-xmas-letter').addEventListener('click', () => {
  openLetter(XMAS_MAIN_LETTER);
});

document.getElementById('btn-open-ny-letter').addEventListener('click', () => {
  openLetter(NY_MAIN_LETTER);
});

/* =========================================================
   8. 2026 RECAP (GLASS CARD + TAP-TO-ZOOM LIGHTBOX)
   ========================================================= */
let recapIndex = 0;

function renderRecapSlide() {
  const item = RECAP_2026[recapIndex];
  const isVideo = item.photo.toLowerCase().endsWith('.mp4');

  // Stop any playing video before switching
  recapVideo.pause();
  recapVideo.removeAttribute('src');
  resumeBgmAfterVideo();

  recapCounter.textContent = `${recapIndex + 1} / ${RECAP_2026.length}`;
  recapDate.textContent = item.date;
  recapTitle.textContent = item.title;
  recapCaption.textContent = item.caption;

  if (isVideo) {
    recapImg.classList.add('hidden');
    zoomHint.classList.add('hidden');
    recapVideo.classList.remove('hidden');
    recapVideo.src = item.photo;
    recapVideo.load();
  } else {
    recapVideo.classList.add('hidden');
    recapImg.classList.remove('hidden');
    zoomHint.classList.remove('hidden');
    recapImg.src = item.photo;
  }

  recapPrev.disabled = recapIndex === 0;
  recapNext.disabled = recapIndex === RECAP_2026.length - 1;
  recapProgressBar.style.width = `${((recapIndex + 1) / RECAP_2026.length) * 100}%`;
}

document.getElementById('btn-open-recap').addEventListener('click', () => {
  recapIndex = 0;
  renderRecapSlide();
  recapModal.classList.remove('hidden');
});

recapPrev.addEventListener('click', () => {
  if (recapIndex > 0) {
    recapIndex--;
    renderRecapSlide();
  }
});

recapNext.addEventListener('click', () => {
  if (recapIndex < RECAP_2026.length - 1) {
    recapIndex++;
    renderRecapSlide();
  }
});

// Tap-to-Zoom Lightbox (Photos only)
recapImg.addEventListener('click', () => {
  lightboxImg.src = recapImg.src;
  lightbox.classList.remove('hidden');
});

function closeLightbox() {
  lightbox.classList.add('hidden');
  lightboxImg.removeAttribute('src');
}
lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

/* =========================================================
   9. UNSAID THOUGHTS (FIREWORK LAUNCHER OVERLAY)
   ========================================================= */
let thoughtIndex = -1;
let fwAnimId = null;
let rockets = [];
let sparks = [];

const FW_COLORS = ['#fde68a', '#f472b6', '#a78bfa', '#38bdf8', '#fb7185', '#34d399'];

function resizeFwCanvas() {
  fwCanvas.width = window.innerWidth;
  fwCanvas.height = window.innerHeight;
}

function createBurst(x, y) {
  const color = FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)];
  const count = 48;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
    const speed = 1.6 + Math.random() * 3.8;
    sparks.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: 0.014 + Math.random() * 0.015,
      size: 1.8 + Math.random() * 2,
      color
    });
  }
}

function launchRocket(targetX, targetY, onBurst) {
  rockets.push({
    x: targetX + (Math.random() - 0.5) * 40,
    y: fwCanvas.height,
    tx: targetX,
    ty: targetY,
    speed: 11,
    color: '#fde68a',
    onBurst
  });
}

function animateFireworks() {
  fwCtx.fillStyle = 'rgba(5, 7, 18, 0.22)';
  fwCtx.fillRect(0, 0, fwCanvas.width, fwCanvas.height);

  // Update rockets
  for (let i = rockets.length - 1; i >= 0; i--) {
    const r = rockets[i];
    const dx = r.tx - r.x;
    const dy = r.ty - r.y;
    const dist = Math.hypot(dx, dy);

    if (dist < r.speed + 2) {
      createBurst(r.tx, r.ty);
      if (r.onBurst) r.onBurst();
      rockets.splice(i, 1);
    } else {
      r.x += (dx / dist) * r.speed;
      r.y += (dy / dist) * r.speed;
      fwCtx.beginPath();
      fwCtx.arc(r.x, r.y, 2.5, 0, Math.PI * 2);
      fwCtx.fillStyle = r.color;
      fwCtx.fill();
    }
  }

  // Update explosion sparks
  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.x += s.vx;
    s.y += s.vy;
    s.vy += 0.045; // Gentle gravity
    s.vx *= 0.985;
    s.alpha -= s.decay;

    if (s.alpha <= 0) {
      sparks.splice(i, 1);
    } else {
      fwCtx.globalAlpha = s.alpha;
      fwCtx.beginPath();
      fwCtx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      fwCtx.fillStyle = s.color;
      fwCtx.fill();
      fwCtx.globalAlpha = 1;
    }
  }

  fwAnimId = requestAnimationFrame(animateFireworks);
}

function triggerThoughtFirework(tapX, tapY) {
  const x = tapX ?? fwCanvas.width * (0.25 + Math.random() * 0.5);
  const y = tapY ?? fwCanvas.height * (0.2 + Math.random() * 0.25);

  launchRocket(x, y, () => {
    thoughtIndex = (thoughtIndex + 1) % UNSAID_THOUGHTS.length;
    thoughtsPrompt.classList.add('hidden');
    thoughtCard.classList.remove('hidden');

    // Re-trigger pop animation
    thoughtCard.style.animation = 'none';
    thoughtCard.offsetHeight;
    thoughtCard.style.animation = '';

    thoughtTag.textContent = `Unsaid Thought #${thoughtIndex + 1}`;
    thoughtText.textContent = UNSAID_THOUGHTS[thoughtIndex];
    thoughtsCounter.textContent = `🎆 Unsaid Thoughts (${thoughtIndex + 1} / ${UNSAID_THOUGHTS.length})`;

    // Mini finale when reaching the final thought
    if (thoughtIndex === UNSAID_THOUGHTS.length - 1) {
      for (let f = 1; f <= 4; f++) {
        setTimeout(() => {
          launchRocket(
            fwCanvas.width * (0.15 + Math.random() * 0.7),
            fwCanvas.height * (0.15 + Math.random() * 0.3)
          );
        }, f * 260);
      }
    }
  });
}

document.getElementById('btn-open-thoughts').addEventListener('click', () => {
  thoughtIndex = -1;
  rockets = [];
  sparks = [];
  thoughtsPrompt.classList.remove('hidden');
  thoughtCard.classList.add('hidden');
  thoughtsCounter.textContent = `🎆 Unsaid Thoughts (0 / ${UNSAID_THOUGHTS.length})`;

  thoughtsModal.classList.remove('hidden');
  resizeFwCanvas();
  fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
  if (!fwAnimId) animateFireworks();
});

btnLaunchFw.addEventListener('click', () => triggerThoughtFirework());
fwCanvas.addEventListener('pointerdown', (e) => {
  triggerThoughtFirework(e.clientX, Math.min(e.clientY, fwCanvas.height * 0.55));
});

/* =========================================================
   10. CLOSE MODALS HANDLER
   ========================================================= */
function closeModalById(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('hidden');

  if (id === 'recap-modal') {
    recapVideo.pause();
    resumeBgmAfterVideo();
  }
  if (id === 'thoughts-modal' && fwAnimId) {
    cancelAnimationFrame(fwAnimId);
    fwAnimId = null;
  }
}

document.querySelectorAll('[data-close]').forEach((btn) => {
  btn.addEventListener('click', () => closeModalById(btn.dataset.close));
});

/* =========================================================
   11. AMBIENT BACKGROUND PARTICLES (SNOW / STARS)
   ========================================================= */
const ambCanvas = document.getElementById('ambient-canvas');
const ambCtx = ambCanvas.getContext('2d');
let particles = [];

function initAmbient() {
  ambCanvas.width = window.innerWidth;
  ambCanvas.height = window.innerHeight;
  particles = Array.from({ length: 45 }, () => ({
    x: Math.random() * ambCanvas.width,
    y: Math.random() * ambCanvas.height,
    r: 1 + Math.random() * 2.2,
    vy: 0.35 + Math.random() * 0.75,
    vx: (Math.random() - 0.5) * 0.35,
    alpha: 0.25 + Math.random() * 0.65
  }));
}

function drawAmbient() {
  ambCtx.clearRect(0, 0, ambCanvas.width, ambCanvas.height);
  const isXmas = activeTab === 'xmas';

  particles.forEach((p) => {
    if (isXmas) {
      // Gentle falling snow
      p.y += p.vy;
      p.x += p.vx;
      if (p.y > ambCanvas.height) {
        p.y = -4;
        p.x = Math.random() * ambCanvas.width;
      }
      ambCtx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
    } else {
      // Soft twinkling stars
      p.alpha += (Math.random() - 0.5) * 0.04;
      p.alpha = Math.max(0.15, Math.min(0.9, p.alpha));
      ambCtx.fillStyle = `rgba(253, 230, 138, ${p.alpha})`;
    }

    ambCtx.beginPath();
    ambCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ambCtx.fill();
  });

  requestAnimationFrame(drawAmbient);
}

window.addEventListener('resize', () => {
  initAmbient();
  if (!thoughtsModal.classList.contains('hidden')) resizeFwCanvas();
});

initAmbient();
drawAmbient();
