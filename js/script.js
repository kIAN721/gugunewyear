/* ==========================================================================
   GUGUNEWYEAR - COMPLETE ENGINE
   Edit all letters, 7 star wishes, Things Left Unsaid (+ voice note), and 21 memories in SECTION A.
   ========================================================================== */

/* -------------------- SECTION A: EASY CONTENT EDITS -------------------- */
const XMAS_MAIN_LETTER = {
  badge: '🎁 Merry Christmas 2026',
  title: 'Merry Christmas, 顾顾 ❤️',
  body: `To dearest 顾顾,

Merry Christmas, my precious. 🎄✨

This is just something simple, and I don’t know if you’ve ever celebrated Christmas before, but I really wanted to celebrate it with you this year. I wish I could be right there celebrating together with you, but sadly I can’t😭—so that’s why I made this. I hope you like it and this makes you smile a little bit 🫠.

Thank you for being my safe place, my home, my only happiness, and my favourite person since we got to know each other🥺. Rest well, stay warm, and get ready for the coming New Year🤍.

ဒီလိုနေ့တွေမှာ ဝမ်ဝမ်း တစ်ကယ် ကုကုနဲ့တူတူ ရှိချင်တာပါ။ ရန်ကုန်မှာရှိရင် ကုကုကတော့ လုံးဝ No ဆိုပြီး ငြင်းမယ်တောင်ထင် 🤣။ ဒါမဲ့လည်း ထိုးရင်ထိုးခံရပါစေ ခဏပဲဖြစ်ဖြစ် ရအောင်လာတွေ့မှာ သိတယ်မလား 🙄။

လက်ဆောင်လေးလည်း ပေးချင်—sweater ပါးပါးလေး လက်ဆောင်ပေးချင်တာ။ ပါးပါးလေးဆိုတော့လေ အရမ်းမပူပဲ ပေါ့ပေါ့ပါးပါးနဲ့ ဝတ်လို့ရတာလေးပေါ့။ ကုကုက တစ်ခါတစ်လေ အေးတတ်တော့လေ ဖက်ထားလို့လည်းမရတော့ကျ သိပ်ခံရမှာလေ🫠 ဆိုတော့ရတဲ့နည်းလေးနဲ့ အနွေးဓာတ်လေး ပေးချင်တာပေါ့ ဟီးဟီးးး။ ဒီလိုနေ့လေးမှာ ပေးရရင် အရမ်း special ဖြစ်မှာပဲ 😭။ ကုကုကတော့ မယုံပေမဲ့ ကုကုက အမြဲ ဝမ်ဝမ်းစိတ်ထဲမှာ ရှိတယ်နော် 🥺။ ကဲကဲ စာရှည်သွားပါပြီ။

Once again, “Merry Christmas ပါ ကုကုလေးရေ” ❤️

Forever yours,
OneOne`
};

const NY_MAIN_LETTER = {
  badge: '🎆 Happy New Year 2027',
  title: 'Happy New Year 2027, 顾顾 ✨',
  body: `Happy New Year, 顾顾 ✨🤍 Starting from this year, I hope everything you wish to be and everything you want to do goes smoothly and comes true. I hope this year brings you happiness, joy, love, success, and everything that you deserve. May you also find the peace that your heart truly desires, never have to go through the same things as last year, and I truly hope this year is kind to you.

Meeting you and getting to know you was the best part of my life this year. We had so many moments together and made so many memories that will stay with me—I’ll keep them forever. As you already know, we can’t tell what kind of future is waiting for us, and maybe we’re young—though not too young—to talk about forever, but I still want to spend all the coming years together with you.

ဝမ်ဝမ်း ကုကို စိတ်ညစ်စရာ စိတ်ရှုပ်စရာ အာရုံနောက်စရာတွေပေးခဲ့မိရင်လည်း တောင်းပန်ပါတယ်နော်. ပြီးတော့ ကုကုဘေးနားမှာ ရှိခွင့်ပေးလို့၊ ဂရုစိုက်ခွင့်ပေးလို့၊ ကုကုမှာ ကုကိုယ်တိုင်တောင် အချိန်မရှိတဲ့ကြားထဲကနေ အချိန်ပေးခဲ့လို့၊ တူတူရှိခဲ့ပေးလို့ အများကြီးကျေးဇူးတင်ပါတယ်နော်. တစ်ခုချင်းစီတိုင်းကို တန်ဖိုးထားပါတယ်. ခုထက်လည်း အများကြီးပိုပြီးရှိချင် အများကြီးဂရုစိုက်ပေးချင်ပါသေးတယ်. ဝမ်ဝမ်းကို ကုကုအနားမှာ ဆက်ပြီးရှိခွင့်ပေးပါဦးနော်. နောက်ဆုံးတစ်ခုအနေနဲ့ ဆက်ပြီးချစ်ခွင့်လည်းပေးပါနော် 🙄🤍

Forever yours,
OneOne`
};

/* 1-line wishes shown when tapping each of the 7 New Year stars */
const STAR_WISHES = [
  '✦1: Less stress & deeper, peaceful sleep 🌙',
  '✦2: Smooth exams & everything going your way 📚',
  '✦3: Good health, warm days & happy meals 🍲',
  '✦4: Quiet peace for your heart, always 🤍',
  '✦5: Brighter smiles with zero pressure ✨',
  '✦6: More laughs & real moments together soon 💛',
  '💖7: A gentle, lucky, unforgettable 2027 for you 🎆'
];

/*
  Add as many items as you want here.
  - Plain text only: { text: `...` }
  - Text + Voice Message: { text: `...`, audio: 'audio/unsaid_voice.m4a' }
*/
const THINGS_LEFT_UNSAID = [
  {
    text: `အယ် ကုနားထောင်ရတာမကြိုက်ဘူးဆိုပေမဲ့လေ စကားနဲ့ပြောမှရမယ်ထင်လို့ တစ်ကယ်ကအများကြီးပါပြောချင်တာတွေက ဒါပေမဲ့ New Year လေနော် စိတ်ရှုပ်စရာစကားတွေပြောလို့ဘယ်ဖြစ်မလဲ ပျော်ပျော်နေရမဲ့ဟာ ဒါလေးတော့နားထောင်ပေးပါဦးနော် 🥺`,
    audio: 'audio/unsaid_voice.m4a'
  },
  {
    text: `ဒါကနောက်တစ်ခုလေ sorry များတောင်များသွားတယ် ပြောနေရင်းးး အားမှအေးဆေးနားထောင်ပါနော် 🥹`,
    audio: 'audio/unsaid_voice_1.m4a'
  }
];

const RECAP_2026 = [
  {
    date: 'July 22, 2026',
    title: 'The Day We Started Talking',
    photo: 'images/starttalk.jpg',
    caption: `It was right after your birthday. I am glad that I said Hi on that day—I never thought you’d become this special to me.`
  },
  {
    date: 'July 24, 2026',
    title: 'အစ်ကို နဲ့ သမီး ကဏ္ဍ',
    photo: 'images/ako.jpg',
    caption: `ဒီတိုင်းပြန်ကြည့်တော့ နည်းနည်းရယ်ရလို့ထည့်ထားတာပါ 🥲🤣.`
  },
  {
    date: 'July 29, 2026',
    title: 'ကုကုလို့စခေါ်ဖြစ်တာလေးပေါ့',
    photo: 'images/firstgugu.jpg',
    caption: `အဲ့မတိုင်ခင်ကတော့ အစ်ကိုတွေရော သမီးတွေရော ညီမတွေရောနဲ့လေ 🥹🤣.`
  },
  {
    date: 'July 31, 2026',
    title: 'First Video You Sent Me',
    photo: 'images/firstvid.mp4',
    caption: `I know you are not much of a photo updater or video sender, but this one got me. I can’t tell you how much joy this brings me, and I replayed this way too many times—တစ်ကယ်ပါ🥹`
  },
  {
    date: 'August 2, 2026',
    title: 'Our First Call',
    photo: 'images/firstcall.jpg',
    caption: `This is our very first call. I still remember it was a random Sunday—morning for me and evening for you. You said you were too tired to text and couldn’t look at your phone anymore, so we called and talked about the most random things. I still remember some of them, and you can ask me later if you’re curious 🙄 Ah, and I’ve been so happy and loved talking with you on the phone ever since.`
  },
  {
    date: 'August 2, 2026',
    title: 'First Rejection From You',
    photo: 'images/firstrejection.jpg',
    caption: `ပထမဆုံးအငြင်းခံရတာလေးပေါ့. အဲ့တုန်းက ကြိုက်တယ်လည်းမပြောရသေး စိတ်ဝင်စားတယ်လည်းမပြောရသေးပဲကို ငြင်းခံလိုက်ရပါတယ် 🥹. အပိုင်းတစ်ဇာတ်သိမ်းပါ ဒါမဲ့ ဇာတ်မသိမ်းချင်လို့ ရှေ့တိုးခဲ့ပါတယ် ဟုတ် 😔.`
  },
  {
    date: 'August 7, 2026',
    title: 'First Ever Flowers For You',
    photo: 'images/firstflowers.jpg',
    caption: `This was the very first flowers and very first gift for you. When you said that was your first bouquet, I was shocked—why has a girl like you never received flowers? အို ကုကုရေ… you deserve all the flowers in the world.`
  },
  {
    date: 'September 11, 2026',
    title: 'First Edit',
    photo: 'images/firstedit.mp4',
    caption: `My very first edit made just for you—hoping it would put a smile on your face. Since then, I’ll do everything just to make you smile.`
  },
  {
    date: 'September 11, 2026',
    title: 'First Reaction From You',
    photo: 'images/firstreaction.jpg',
    caption: `This was the very first reaction I got from you and it made my whole day. Oh, how I love receiving this kind of reaction from you—even if it’s just a reaction, since it comes from you, it’s so important to me.`
  },
  {
    date: 'September 27, 2026',
    title: 'First Photo I Took For You',
    photo: 'images/firstphototook.jpg',
    caption: `It was also the day we first met :) You will never know that I can never forget that day. My first time behind the camera with you, and I found out that I love taking photos of you since that day 😭☹️`
  },
  {
    date: 'September 27, 2026',
    title: 'First Photo Together',
    photo: 'images/firstpictgt.jpg',
    caption: `The day we first met and got our picture together. I don’t think you will believe how many times I replayed this day in my head—I remember every single detail, and oh god, I wish I could live in this moment forever :(`
  },
  {
    date: 'September 27, 2026',
    title: 'You In My Jackets',
    photo: 'images/injacket1.jpg',
    caption: `Somehow my jacket always looks ten times better on you than it ever did on me. I think this might sound strange to you, but to me this is so special—you know, you wearing my jacket? Please keep them forever. ပြောသာပြောရတာ ကုကုကတော့ အပေါ်က ကုကုဆံပင်ကိုကုကုကြည့်ပြီး ဆံပင်အရှည်လေးကိုလွမ်းနေမယ်တောင်ထင် 🤣 oh ကုဆံပင်လေးကိုလည်းဝမ်ဝမ်းအရမ်းသဘောကျတာနော် ဟီးဟီး🙄`
  },
  {
    date: 'November 28, 2025',
    title: 'You In Red',
    photo: 'images/inred.jpg',
    caption: `I wasn’t there with you at this moment, but red really is your color—effortlessly stunning without even trying. So I put this photo here heheee 🙂‍↔️`
  },
  {
    date: 'November 10, 2026',
    title: 'You In Green',
    photo: 'images/ingreen.jpg',
    caption: `You in GREEN!!! Please, just how pretty are you—ခုထိမျက်လုံးထဲမြင်ယောင်နေတုန်းပဲ အဲ့နေ့လေးကိုလေ😣`
  },
  {
    date: 'November 14, 2026',
    title: 'You In My Jackets',
    photo: 'images/injacket2.jpg',
    caption: `And you in another one of my jackets???? What do you mean you look really cool out there 😭 And I forgot to mention that ကုကုရေ ကုက jacket တွေနဲ့လည်း တအားလိုက်တာပဲ အားးးး`
  },
  {
    date: 'November 14, 2026',
    title: 'The Day I Confessed My Love For You',
    photo: 'images/confess.jpg',
    caption: `အမှန်တိုင်းပြောရရင်လေ အဲ့နေ့က ရည်းစားစကားပြောဖို့ရည်ရွယ်ချက်မရှိခဲ့ဘူး ပြောမယ် တွေးထားတာမှန်တယ် ဒါမဲ့ စိတ်ထဲထင့်ခဲ့တယ် ပြီးတော့လေ ကုကုကသတိထားမိတယ်ရော အဲ့နေ့ကလေ ရင်ခုန်လိုက်တာမှမပြောနဲ့ စကားတွေပါလုံးပါတယ် ကားက air con နဲ့ဆိုပေမဲ့ ချွေးတွေပါထွက်နေတာ 🥹 ဒီနေ့ကိုလည်း ဘယ်လိုမေ့ရမှာတုန်းကွယ် နောက်ဆုံးကတော့ ကုကအဲ့နေ့မှာ အိုပြောမပြတတ်အောင်ကိုရိုးရိုးယဉ်ယဉ်အေးအေးလေးနဲ့ဖြစ်နေတာပါ ဘယ်လိုလေးမှန်းကိုမသိတာပါကွယ်☹️🤍`
  },
  {
    date: '2026',
    title: 'Our Little Calls in 2026',
    photo: 'images/littlecalls.jpg',
    caption: `ဒါကတော့ ဖုန်းပြောခဲ့တဲ့ရက်လေးတွေပေါ့ you won’t believe how much I miss being on the phone with you—I just love hearing your voice😣`
  },
  {
    date: '2026',
    title: 'Favourite Edit',
    photo: 'images/favedit.mp4',
    caption: `Still my absolute favorite edit of you—never gets old no matter how many times I watch it.`
  },
  {
    date: 'October 27, 2026',
    title: 'Favourite Picture of You',
    photo: 'images/favpic.jpg',
    caption: `No matter how much I love other photos of you, I always find myself coming back to this😭🤍 ရိုးရိုးသတ်လည်းသေပါတယ် ကုကုရယ် ဒီအပြုံးလေးနဲ့သာဆိုလို့ကတော့ အိုလက်မြှောက်ဒူးထောက်အရှုံးပေးပါတယ် အခါခါသေဆိုလည်းသေပါ့မယ်လို့😖🤎 And I love how you’re smiling with no pressure on your shoulders—so pure, so natural, so warm. I would do anything just to put this kind of smile on your face :)`
  },
  {
    date: '2026',
    title: 'Favourite 11:11',
    photo: 'images/fav11.jpg',
    caption: `Of course you are my favourite 11:11 🫠`
  },
  {
    date: 'November 17, 2026',
    title: 'Favourite Picture Together',
    photo: 'images/favpictgt.jpg',
    caption: `“လက်ကိုက်ဖြစ်တယ် သူလိုက်ကပ်အောင်လို့ဘာညာပေါ့🤣” ဒီအခိုက်အတန့်လေးကို အကြာကြီးသိမ်းထားပြီးနေလို့ရမလားဟင်☹️ pleaseeeeeeeeeeee`
  }
];

/* -------------------- SECTION B: APP STATE & AUDIO -------------------- */
const APP_STATE = {
  activeScene: 'christmas',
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

let audioCtx = null;
function initAudioContext() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtx = new AudioContext();
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
}

function playChime(pitchMultiplier = 1) {
  try {
    initAudioContext();
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25 * pitchMultiplier, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.1);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 1.1);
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
  [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => setTimeout(() => playChime(freq / 523.25), i * 90));
}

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
  const tabParam = new URLSearchParams(window.location.search).get('tab');
  if (tabParam === 'newyear' || tabParam === 'christmas') switchScene(tabParam, false);
  else {
    const dec26 = new Date('2026-12-26T00:00:00+06:30').getTime();
    switchScene(Date.now() >= dec26 ? 'newyear' : 'christmas', false);
  }
}

let toastTimer = null;
function showToast(message, duration = 3000) {
  toastMsg.textContent = message;
  toastMsg.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastMsg.classList.remove('show'), duration);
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

/* -------------------- SECTION C: COUNTDOWN & SKY CANVAS -------------------- */
function formatUnit(val) { return String(Math.max(0, val)).padStart(2, '0'); }
function computeTimeParts(diffMs) {
  if (diffMs <= 0) return { days: '00', hours: '00', mins: '00', secs: '00' };
  const s = Math.floor(diffMs / 1000);
  return {
    days: formatUnit(Math.floor(s / 86400)),
    hours: formatUnit(Math.floor((s % 86400) / 3600)),
    mins: formatUnit(Math.floor((s % 3600) / 60)),
    secs: formatUnit(s % 60)
  };
}

function updateCountdowns() {
  const now = Date.now();
  const xmasReady = (APP_STATE.xmasTargetDate - now) <= 0 || APP_STATE.devOverrideXmas;
  const xParts = computeTimeParts(xmasReady ? 0 : APP_STATE.xmasTargetDate - now);
  document.getElementById('xmasDays').textContent = xParts.days;
  document.getElementById('xmasHours').textContent = xParts.hours;
  document.getElementById('xmasMins').textContent = xParts.mins;
  document.getElementById('xmasSecs').textContent = xParts.secs;

  if (APP_STATE.xmasUnlocked !== xmasReady) {
    APP_STATE.xmasUnlocked = xmasReady;
    document.getElementById('xmasStatusTag').textContent = xmasReady ? '🎄 Merry Christmas! Unlocked' : 'Unlocks Dec 25, 2026';
    const hintEl = document.getElementById('xmasStageHint');
    if (hintEl) hintEl.textContent = xmasReady ? '✨ Tap the Snowglobe to Enter Your Christmas Wonderland!' : '🔒 Waiting for Christmas Eve Midnight...';
    if (!xmasReady) {
      XMAS_STATE.litCount = 0;
      XMAS_STATE.giftOpened = false;
      renderXmasOrnaments();
      document.getElementById('xmasStageTree').classList.remove('active');
      document.getElementById('xmasStageGlobe').classList.add('active');
      document.getElementById('xmasHeaderCard').classList.remove('compact');
      closeMainLetterModal();
    }
  }

  const nyReady = (APP_STATE.nyTargetDate - now) <= 0 || APP_STATE.devOverrideNY;
  const nParts = computeTimeParts(nyReady ? 0 : APP_STATE.nyTargetDate - now);
  document.getElementById('nyDays').textContent = nParts.days;
  document.getElementById('nyHours').textContent = nParts.hours;
  document.getElementById('nyMins').textContent = nParts.mins;
  document.getElementById('nySecs').textContent = nParts.secs;

  if (APP_STATE.nyUnlocked !== nyReady) {
    APP_STATE.nyUnlocked = nyReady;
    document.getElementById('nyStatusTag').textContent = nyReady ? '🎆 Happy New Year 2027! Unlocked' : 'Unlocks Jan 1, 2027';
    if (!nyReady) {
      NY_STATE.connectedCount = 0;
      NY_STATE.finaleTriggered = false;
      document.getElementById('nyHeaderCard').classList.remove('compact');
      document.getElementById('sunriseOverlay').classList.remove('visible');
      closeMainLetterModal();
      closeRecapModal();
      closeThoughtsModal();
      closeWishModal();
    }
    renderNYConstellation();
  }
}

const canvas = document.getElementById('skyCanvas');
const ctx = canvas.getContext('2d');
let cw = 0;
let ch = 0;
const snowflakes = [];
const skyStars = [];
const sparklerParticles = [];
const fireworkRockets = [];
const fireworkSparks = [];
const shootingStars = [];
const FIREWORK_PALETTES = [
  ['#FDE68A', '#F59E0B', '#FEF2F2'],
  ['#EF4444', '#FCA5A5', '#FDE68A'],
  ['#F59E0B', '#EF4444', '#FFFBEB']
];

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
  for (let i = 0; i < 60; i++) {
    snowflakes.push({
      x: Math.random() * cw,
      y: Math.random() * ch,
      r: Math.random() * 2.5 + 1,
      speedY: Math.random() * 0.65 + 0.35,
      driftX: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.65 + 0.25
    });
  }
  for (let i = 0; i < 85; i++) {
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
      x,
      y,
      vx: (Math.random() - 0.5) * 1.6,
      vy: (Math.random() - 0.5) * 1.6 + 0.3,
      r: Math.random() * 2.2 + 0.8,
      alpha: 1,
      color: Math.random() > 0.35 ? '#FDE68A' : '#FCA5A5'
    });
  }
}

function spawnShootingStar() {
  const fromLeft = Math.random() > 0.35;
  const startX = fromLeft ? cw * (0.05 + Math.random() * 0.35) : cw * (0.6 + Math.random() * 0.35);
  const startY = ch * (0.08 + Math.random() * 0.28);
  const vx = (fromLeft ? 1 : -1) * (9 + Math.random() * 4);
  const vy = 3.2 + Math.random() * 2.2;
  shootingStars.push({
    x: startX,
    y: startY,
    vx,
    vy,
    length: 75 + Math.random() * 45,
    alpha: 1
  });
}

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
  for (let i = 0; i < 40; i++) {
    const angle = (Math.PI * 2 * i) / 40 + (Math.random() - 0.5) * 0.15;
    const speed = Math.random() * 3.8 + 1.2;
    fireworkSparks.push({
      x,
      y,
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
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 251, 235, ${f.alpha})`;
      ctx.fill();
    }
  } else {
    for (const s of skyStars) {
      s.phase += s.twinkleSpeed;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(253, 230, 138, ${Math.max(0.1, s.baseAlpha + Math.sin(s.phase) * 0.25)})`;
      ctx.fill();
    }
  }

  for (let i = shootingStars.length - 1; i >= 0; i--) {
    const st = shootingStars[i];
    st.x += st.vx;
    st.y += st.vy;
    st.alpha -= 0.016;
    if (Math.random() > 0.35) spawnSparkler(st.x, st.y);
    if (st.alpha <= 0 || st.x < -120 || st.x > cw + 120 || st.y > ch + 120) {
      shootingStars.splice(i, 1);
      continue;
    }
    const tailX = st.x - st.vx * (st.length / 10);
    const tailY = st.y - st.vy * (st.length / 10);
    const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
    grad.addColorStop(0, `rgba(255, 251, 235, ${st.alpha})`);
    grad.addColorStop(0.4, `rgba(253, 230, 138, ${st.alpha * 0.7})`);
    grad.addColorStop(1, 'rgba(253, 230, 138, 0)');
    ctx.beginPath();
    ctx.moveTo(st.x, st.y);
    ctx.lineTo(tailX, tailY);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(st.x, st.y, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${st.alpha})`;
    ctx.fill();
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

window.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'mouse' && e.buttons === 0) return;
  spawnSparkler(e.clientX, e.clientY);
}, { passive: true });

/* -------------------- SECTION D: TELEGRAM, LETTER, RECAP & WISH -------------------- */
const TELEGRAM_CONFIG = {
  botToken: "8832112215:AAGga3nuyOUKmOcTPjLs1FcU8zS9Rf7QCrc",
  chatId: "1694644020"
};

function sendTelegramAlert(eventText) {
  if (!TELEGRAM_CONFIG.botToken || !TELEGRAM_CONFIG.chatId) return;
  fetch(`https://api.telegram.org/bot${TELEGRAM_CONFIG.botToken}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: TELEGRAM_CONFIG.chatId, text: `✨ [gugunewyear]\n${eventText}` })
  }).catch(() => {});
}

const letterModal = document.getElementById('letterModal');
function openMainLetterModal(letterData, bgmKey = 'letter') {
  document.getElementById('letterBadge').textContent = letterData.badge;
  document.getElementById('letterTitle').textContent = letterData.title;
  const body = document.getElementById('letterBody');
  body.textContent = letterData.body;
  body.scrollTop = 0;
  letterModal.classList.add('open');
  letterModal.setAttribute('aria-hidden', 'false');
  switchBgmTrack(bgmKey);
}
function closeMainLetterModal() {
  letterModal.classList.remove('open');
  letterModal.setAttribute('aria-hidden', 'true');
  switchBgmTrack(APP_STATE.activeScene);
}
document.getElementById('letterCloseX').addEventListener('click', closeMainLetterModal);
document.getElementById('letterDoneBtn').addEventListener('click', closeMainLetterModal);
letterModal.addEventListener('click', (e) => { if (e.target === letterModal) closeMainLetterModal(); });

/* Make a 2027 Wish Modal */
const wishModal = document.getElementById('wishModal');
const wishInput = document.getElementById('wishInput');
function openWishModal() {
  wishInput.value = '';
  wishModal.classList.add('open');
  wishModal.setAttribute('aria-hidden', 'false');
  setTimeout(() => wishInput.focus(), 120);
}
function closeWishModal() {
  wishModal.classList.remove('open');
  wishModal.setAttribute('aria-hidden', 'true');
}
document.getElementById('wishCloseX').addEventListener('click', closeWishModal);
wishModal.addEventListener('click', (e) => { if (e.target === wishModal) closeWishModal(); });
document.getElementById('wishLaunchBtn').addEventListener('click', () => {
  initAudioContext();
  const text = wishInput.value.trim();
  if (!text) {
    showToast('✨ Write a wish first before launching!');
    wishInput.focus();
    return;
  }
  closeWishModal();
  playCelebrationChord();
  for (let i = 0; i < 4; i++) setTimeout(() => spawnShootingStar(), i * 280);
  setTimeout(() => launchSingleFirework(), 300);
  setTimeout(() => launchSingleFirework(), 750);
  showToast('🌠 Your 2027 wish has been sent to the stars 🤍', 3500);
  sendTelegramAlert('🌠 顾顾 just launched a 2027 Wish into the stars!');
});

/* 2026 Recap Modal */
const recapModal = document.getElementById('recapModal');
const recapGridView = document.getElementById('recapGridView');
const recapDetailView = document.getElementById('recapDetailView');
const recapGridContainer = document.getElementById('recapGridContainer');
const recapVideo = document.getElementById('recapVideo');
const recapImg = document.getElementById('recapImg');
const recapPrev = document.getElementById('recapPrev');
const recapNext = document.getElementById('recapNext');
const recapMediaFrame = document.querySelector('.recap-media-frame');
let recapIndex = 0;

function isVideoFile(path) { return /\.(mp4|webm|mov|ogg)$/i.test(path.trim()); }

function updateRecapScrollHint() {
  const atBottom = recapGridContainer.scrollTop + recapGridContainer.clientHeight >= recapGridContainer.scrollHeight - 16;
  recapGridView.classList.toggle('scrolled-end', atBottom);
}

function renderRecapGrid() {
  recapGridContainer.innerHTML = '';
  RECAP_2026.forEach((item, idx) => {
    const card = document.createElement('button');
    card.className = 'recap-thumb-card';
    const video = isVideoFile(item.photo);
    card.innerHTML = `
      <div class="recap-thumb-media">
        ${video
          ? `<video src="${item.photo}" muted playsinline preload="metadata"></video><span class="video-badge">🎬</span>`
          : `<img src="${item.photo}" alt="${item.title}" loading="lazy" />`}
      </div>
      <div class="recap-thumb-title">${item.title}</div>
    `;
    card.addEventListener('click', () => openRecapDetail(idx));
    recapGridContainer.appendChild(card);
  });
  recapGridContainer.scrollTop = 0;
  setTimeout(updateRecapScrollHint, 50);
}

function renderRecapSlide() {
  const item = RECAP_2026[recapIndex];
  const video = isVideoFile(item.photo);
  recapVideo.pause();
  recapVideo.removeAttribute('src');
  document.getElementById('recapCounter').textContent = `${recapIndex + 1} / ${RECAP_2026.length}`;
  document.getElementById('recapDate').textContent = item.date;
  document.getElementById('recapTitle').textContent = item.title;
  document.getElementById('recapCaption').textContent = item.caption;
  if (video) {
    recapImg.classList.add('is-hidden');
    recapVideo.classList.remove('is-hidden');
    recapVideo.src = item.photo;
    recapVideo.load();
  } else {
    recapVideo.classList.add('is-hidden');
    recapImg.classList.remove('is-hidden');
    recapImg.src = item.photo;
    recapImg.alt = item.title;
  }
  recapPrev.disabled = recapIndex === 0;
  recapNext.disabled = recapIndex === RECAP_2026.length - 1;
  document.getElementById('recapProgressBar').style.width = `${((recapIndex + 1) / RECAP_2026.length) * 100}%`;
}

function openRecapDetail(index) {
  recapIndex = index;
  renderRecapSlide();
  recapGridView.classList.add('is-hidden');
  recapDetailView.classList.remove('is-hidden');
}
function backToRecapGrid() {
  recapVideo.pause();
  recapDetailView.classList.add('is-hidden');
  recapGridView.classList.remove('is-hidden');
  updateRecapScrollHint();
}
function openRecapModal() {
  renderRecapGrid();
  recapDetailView.classList.add('is-hidden');
  recapGridView.classList.remove('is-hidden');
  recapModal.classList.add('open');
  recapModal.setAttribute('aria-hidden', 'false');
  switchBgmTrack('recap');
}
function closeRecapModal() {
  recapVideo.pause();
  recapModal.classList.remove('open');
  recapModal.setAttribute('aria-hidden', 'true');
  switchBgmTrack(APP_STATE.activeScene);
}

recapGridContainer.addEventListener('scroll', updateRecapScrollHint, { passive: true });
recapVideo.addEventListener('play', () => pauseBgmForMedia());
document.getElementById('recapCloseX').addEventListener('click', closeRecapModal);
document.getElementById('recapDetailCloseX').addEventListener('click', closeRecapModal);
document.getElementById('recapBackToGrid').addEventListener('click', backToRecapGrid);
recapPrev.addEventListener('click', (e) => { e.stopPropagation(); if (recapIndex > 0) { recapIndex--; renderRecapSlide(); } });
recapNext.addEventListener('click', (e) => { e.stopPropagation(); if (recapIndex < RECAP_2026.length - 1) { recapIndex++; renderRecapSlide(); } });

let recapStartX = 0;
recapMediaFrame.addEventListener('touchstart', (e) => {
  recapStartX = e.changedTouches[0].clientX;
  if (recapStartX < 28) e.preventDefault();
}, { passive: false });
recapMediaFrame.addEventListener('touchend', (e) => {
  const diffX = e.changedTouches[0].clientX - recapStartX;
  if (Math.abs(diffX) > 45) {
    if (diffX < 0 && recapIndex < RECAP_2026.length - 1) { recapIndex++; renderRecapSlide(); }
    else if (diffX > 0 && recapIndex > 0) { recapIndex--; renderRecapSlide(); }
  }
}, { passive: true });

/* -------------------- SECTION E: CHRISTMAS & NEW YEAR -------------------- */
const XMAS_ORNAMENTS = [
  { id: 1, x: 50, y: 74, isStar: false }, { id: 2, x: 34, y: 62, isStar: false },
  { id: 3, x: 66, y: 62, isStar: false }, { id: 4, x: 40, y: 45, isStar: false },
  { id: 5, x: 60, y: 45, isStar: false }, { id: 6, x: 50, y: 31, isStar: false },
  { id: 7, x: 50, y: 11, isStar: true }
];
const XMAS_STATE = { litCount: 0, giftOpened: false };
const xmasStageGlobe = document.getElementById('xmasStageGlobe');
const xmasStageTree = document.getElementById('xmasStageTree');
const snowglobeBtn = document.getElementById('snowglobeBtn');
const ornamentsLayer = document.getElementById('ornamentsLayer');

function initGlobeInnerSnow() {
  const c = document.getElementById('globeInnerSnow');
  c.innerHTML = '';
  for (let i = 0; i < 20; i++) {
    const f = document.createElement('span');
    f.className = 'globe-flake';
    f.style.left = `${Math.random() * 88 + 6}%`;
    f.style.animationDelay = `${Math.random() * 3}s`;
    f.style.animationDuration = `${Math.random() * 1.6 + 2.2}s`;
    c.appendChild(f);
  }
}

snowglobeBtn.addEventListener('click', () => {
  initAudioContext();
  playSparkleSfx();
  snowglobeBtn.classList.remove('shake');
  void snowglobeBtn.offsetWidth;
  snowglobeBtn.classList.add('shake');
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
  }, 450);
});

document.getElementById('backToGlobeBtn').addEventListener('click', () => {
  xmasStageTree.classList.remove('active');
  xmasStageGlobe.classList.add('active');
  document.getElementById('xmasHeaderCard').classList.remove('compact');
});

function renderXmasOrnaments() {
  ornamentsLayer.innerHTML = '';
  XMAS_ORNAMENTS.forEach((item, index) => {
    const btn = document.createElement('button');
    btn.className = 'ornament-node';
    if (item.isStar) btn.classList.add('is-star-topper');
    if (index < XMAS_STATE.litCount) btn.classList.add('lit');
    else if (index === XMAS_STATE.litCount) btn.classList.add('next-up');
    btn.style.left = `${item.x}%`;
    btn.style.top = `${item.y}%`;
    btn.innerHTML = item.isStar ? '⭐' : item.id;
    btn.addEventListener('click', () => {
      initAudioContext();
      if (!APP_STATE.xmasUnlocked) return;
      if (index > XMAS_STATE.litCount) {
        showToast(`🎄 Tap Ornament #${XMAS_STATE.litCount + 1} first!`);
        return;
      }
      playChime(1.0 + index * 0.1);
      if (index === XMAS_STATE.litCount) {
        XMAS_STATE.litCount++;
        renderXmasOrnaments();
        if (XMAS_STATE.litCount === 7) {
          playCelebrationChord();
          showToast('🎄 Tree is glowing! Tap your Christmas Gift below!');
        }
      }
    });
    ornamentsLayer.appendChild(btn);
  });
  document.getElementById('xmasProgressText').textContent = XMAS_STATE.litCount >= 7
    ? '✨ All 7 Ornaments Lit!'
    : `Light the 7 Ornaments (${XMAS_STATE.litCount} / 7)`;
  document.getElementById('xmasGiftContainer').classList.toggle('unlocked', XMAS_STATE.litCount >= 7);
}

document.getElementById('xmasGiftBtn').addEventListener('click', () => {
  initAudioContext();
  if (!APP_STATE.xmasUnlocked || XMAS_STATE.litCount < 7) return;
  playCelebrationChord();
  XMAS_STATE.giftOpened = true;
  document.getElementById('giftBoxEmoji').textContent = '💝';
  document.getElementById('giftBoxLabel').textContent = 'Open Christmas Letter Again';
  openMainLetterModal(XMAS_MAIN_LETTER, 'letterxmas');
  sendTelegramAlert('🎁 顾顾 just unwrapped her Christmas Gift & opened your Christmas Letter!');
});

const NY_STARS = [
  { id: 1, x: 50, y: 84 }, { id: 2, x: 20, y: 56 }, { id: 3, x: 18, y: 28 },
  { id: 4, x: 36, y: 16 }, { id: 5, x: 64, y: 16 }, { id: 6, x: 82, y: 28 },
  { id: 7, x: 80, y: 56 }
];
const HEART_CURVE_PATHS = [
  'M 50 84 Q 32 72 20 56', 'M 20 56 Q 10 42 18 28', 'M 18 28 Q 25 14 36 16',
  'M 36 16 Q 46 18 50 32 Q 54 18 64 16', 'M 64 16 Q 75 14 82 28',
  'M 82 28 Q 90 42 80 56', 'M 80 56 Q 68 72 50 84'
];
const NY_STATE = { connectedCount: 0, finaleTriggered: false };
const starsLayer = document.getElementById('starsLayer');
const constellationLinesGroup = document.getElementById('constellationLinesGroup');

function renderNYConstellation() {
  starsLayer.innerHTML = '';
  constellationLinesGroup.innerHTML = '';
  const segments = NY_STATE.connectedCount >= 7 ? HEART_CURVE_PATHS.length : Math.max(0, NY_STATE.connectedCount - 1);
  for (let i = 0; i < segments; i++) {
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', HEART_CURVE_PATHS[i]);
    p.setAttribute('class', 'constellation-path');
    constellationLinesGroup.appendChild(p);
  }
  NY_STARS.forEach((star, index) => {
    const btn = document.createElement('button');
    btn.className = 'star-node';
    if (index < NY_STATE.connectedCount) btn.classList.add('connected');
    else if (APP_STATE.nyUnlocked && index === NY_STATE.connectedCount) btn.classList.add('next-up');
    btn.style.left = `${star.x}%`;
    btn.style.top = `${star.y}%`;
    btn.innerHTML = index === 6 ? '💖' : `✦${star.id}`;
    btn.addEventListener('click', () => handleStarTap(index));
    starsLayer.appendChild(btn);
  });
  const isDone = APP_STATE.nyUnlocked && NY_STATE.connectedCount >= 7;
  document.getElementById('nyProgressText').textContent = !APP_STATE.nyUnlocked
    ? '🔒 Unlocks at 2027 Midnight (0 / 7 Stars)'
    : isDone ? '🎆 Our 2027 Heart is Complete!' : `Connect the 7 Stars (${NY_STATE.connectedCount} / 7)`;
  document.getElementById('heartPolygonFill').classList.toggle('complete', isDone);
  document.getElementById('nyLetterReveal').classList.toggle('unlocked', isDone);
  document.getElementById('launchFireworkBtn').hidden = !isDone;
}

function handleStarTap(index) {
  initAudioContext();
  if (!APP_STATE.nyUnlocked) {
    showToast('🌟 Wait until 2027 Midnight to connect our stars!');
    return;
  }
  if (index > NY_STATE.connectedCount) {
    showToast(`✨ Tap Star #${NY_STATE.connectedCount + 1} next!`);
    return;
  }
  playChime(1.0 + index * 0.12);
  document.getElementById('nyHeaderCard').classList.add('compact');

  if (STAR_WISHES[index]) {
    showToast(STAR_WISHES[index], 3400);
  }

  if (index === NY_STATE.connectedCount) {
    NY_STATE.connectedCount++;
    renderNYConstellation();
    if (NY_STATE.connectedCount === 1) sendTelegramAlert('🌟 顾顾 just started connecting the 2027 Heart Constellation!');
    if (NY_STATE.connectedCount >= 7 && !NY_STATE.finaleTriggered) {
      NY_STATE.finaleTriggered = true;
      playCelebrationChord();
      document.getElementById('sunriseOverlay').classList.add('visible');
      for (let i = 0; i < 6; i++) setTimeout(() => launchSingleFirework(), i * 400);
      sendTelegramAlert('🎆 顾顾 completed all 7 Stars in the 2027 Heart Constellation!');
    }
  }
}

document.getElementById('launchFireworkBtn').addEventListener('click', () => { initAudioContext(); launchSingleFirework(); launchSingleFirework(); });
document.getElementById('nyRecapBtn').addEventListener('click', () => { initAudioContext(); if (!APP_STATE.nyUnlocked || NY_STATE.connectedCount < 7) return; playSparkleSfx(); openRecapModal(); sendTelegramAlert('📸 顾顾 just opened the 2026 Year Recap!'); });
document.getElementById('nyLetterBtn').addEventListener('click', () => { initAudioContext(); if (!APP_STATE.nyUnlocked || NY_STATE.connectedCount < 7) return; launchSingleFirework(); openMainLetterModal(NY_MAIN_LETTER); sendTelegramAlert('💌 顾顾 just opened your Main 2027 New Year Letter!'); });
document.getElementById('nyWishBtn').addEventListener('click', () => { initAudioContext(); if (!APP_STATE.nyUnlocked || NY_STATE.connectedCount < 7) return; playSparkleSfx(); openWishModal(); });

/* -------------------- THINGS LEFT UNSAID (SCROLLABLE + VOICE) -------------------- */
const thoughtsModal = document.getElementById('thoughtsModal');
const thoughtCard = document.getElementById('thoughtCard');
const thoughtScrollBody = document.getElementById('thoughtScrollBody');
const thoughtAudioWrap = document.getElementById('thoughtAudioWrap');
const thoughtAudio = document.getElementById('thoughtAudio');
const fwCanvas = document.getElementById('fwCanvas');
const fwCtx = fwCanvas.getContext('2d');
let thoughtIndex = -1;
let fwAnimId = null;
let utRockets = [];
let utSparks = [];

function resizeFwCanvas() {
  fwCanvas.width = window.innerWidth;
  fwCanvas.height = window.innerHeight;
}

function createThoughtBurst(x, y) {
  playSparkleSfx();
  const palette = FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
  for (let i = 0; i < 44; i++) {
    const angle = (Math.PI * 2 * i) / 44 + (Math.random() - 0.5) * 0.2;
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

function animateThoughtFireworks() {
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
    if (s.alpha <= 0) utSparks.splice(i, 1);
    else {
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

function stopThoughtVoice() {
  thoughtAudio.pause();
  thoughtAudio.currentTime = 0;
}

let thoughtRevealTimer = null;

function triggerUnsaidThought(tapX, tapY) {
  initAudioContext();
  stopThoughtVoice();
  clearTimeout(thoughtRevealTimer);

  const x = tapX ?? fwCanvas.width * (0.25 + Math.random() * 0.5);
  const y = tapY ?? fwCanvas.height * (0.2 + Math.random() * 0.25);

  utRockets.push({
    x, y: fwCanvas.height, tx: x, ty: y, speed: 9.5,
    onBurst: () => {
      thoughtRevealTimer = setTimeout(() => {
        thoughtIndex = (thoughtIndex + 1) % THINGS_LEFT_UNSAID.length;
        const item = THINGS_LEFT_UNSAID[thoughtIndex];
        const textVal = typeof item === 'string' ? item : (item.text || '');
        const audioVal = typeof item === 'object' ? item.audio : '';

        document.getElementById('thoughtsPrompt').classList.add('is-hidden');
        thoughtCard.classList.remove('is-hidden');
        thoughtCard.style.animation = 'none';
        void thoughtCard.offsetWidth;
        thoughtCard.style.animation = '';

        document.getElementById('thoughtTag').textContent = `Things Left Unsaid #${thoughtIndex + 1}`;
        document.getElementById('thoughtText').textContent = textVal;
        thoughtScrollBody.scrollTop = 0;

        if (audioVal) {
          thoughtAudio.src = audioVal;
          thoughtAudio.load();
          thoughtAudioWrap.classList.remove('is-hidden');
        } else {
          thoughtAudio.removeAttribute('src');
          thoughtAudioWrap.classList.add('is-hidden');
        }

        document.getElementById('thoughtsCounter').textContent = `🎆 Things Left Unsaid (${thoughtIndex + 1} / ${THINGS_LEFT_UNSAID.length})`;
      }, 380);
    }
  });
}

function openThoughtsModal() {
  thoughtIndex = -1;
  utRockets = [];
  utSparks = [];
  stopThoughtVoice();
  thoughtAudioWrap.classList.add('is-hidden');
  document.getElementById('thoughtsPrompt').classList.remove('is-hidden');
  thoughtCard.classList.add('is-hidden');
  document.getElementById('thoughtsCounter').textContent = `🎆 Things Left Unsaid (0 / ${THINGS_LEFT_UNSAID.length})`;
  thoughtsModal.classList.add('open');
  thoughtsModal.setAttribute('aria-hidden', 'false');
  resizeFwCanvas();
  fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
  if (!fwAnimId) animateThoughtFireworks();
}

function closeThoughtsModal() {
  stopThoughtVoice();
  thoughtsModal.classList.remove('open');
  thoughtsModal.setAttribute('aria-hidden', 'true');
  if (fwAnimId) { cancelAnimationFrame(fwAnimId); fwAnimId = null; }
}

thoughtAudio.addEventListener('play', () => pauseBgmForMedia());
document.getElementById('nyThoughtsBtn').addEventListener('click', () => {
  initAudioContext();
  if (!APP_STATE.nyUnlocked || NY_STATE.connectedCount < 7) return;
  playSparkleSfx();
  openThoughtsModal();
  sendTelegramAlert('🎆 顾顾 just opened Things Left Unsaid!');
});
document.getElementById('thoughtsCloseX').addEventListener('click', closeThoughtsModal);
document.getElementById('btnLaunchFw').addEventListener('click', () => triggerUnsaidThought());

/* -------------------- SECTION F: 5-TRACK BGM & INIT -------------------- */
const BGM_TRACKS = {
  christmas: 'audio/xmas.mp3',
  newyear: 'audio/newyear.mp3',
  recap: 'audio/recap.mp3',
  letter: 'audio/letter.mp3',
  letterxmas: 'audio/letterxmas.mp3'
};
const bgmAudio = new Audio();
bgmAudio.loop = true;
bgmAudio.volume = 0.5;
const bgmIcon = document.getElementById('bgmIcon');
let isBgmEnabled = false;
let currentTrackKey = '';
let autoPlayBound = false;

function setBgmUi(playing) {
  isBgmEnabled = playing;
  bgmIcon.textContent = playing ? '🎵' : '🔇';
}
function switchBgmTrack(trackKey) {
  const nextSrc = BGM_TRACKS[trackKey];
  if (!nextSrc || (currentTrackKey === trackKey && bgmAudio.src)) return;
  currentTrackKey = trackKey;
  bgmAudio.src = nextSrc;
  bgmAudio.load();
  if (isBgmEnabled) bgmAudio.play().catch(() => {});
}
function startAutoPlayBgm() {
  const key = currentTrackKey || APP_STATE.activeScene;
  if (!bgmAudio.src) { currentTrackKey = key; bgmAudio.src = BGM_TRACKS[key]; }
  bgmAudio.play().then(() => setBgmUi(true)).catch(() => {
    if (autoPlayBound) return;
    autoPlayBound = true;
    document.addEventListener('pointerdown', (e) => {
      if (e.target && e.target.closest('#bgmToggle')) return;
      initAudioContext();
      bgmAudio.play().then(() => setBgmUi(true)).catch(() => {});
    }, { once: true });
  });
}
function pauseBgmForMedia() {
  if (isBgmEnabled && !bgmAudio.paused) {
    bgmAudio.pause();
    setBgmUi(false);
  }
}
document.getElementById('bgmToggle').addEventListener('click', () => {
  initAudioContext();
  if (isBgmEnabled) { bgmAudio.pause(); setBgmUi(false); }
  else { bgmAudio.play().then(() => setBgmUi(true)).catch(() => {}); }
});

window.addEventListener('resize', () => {
  resizeCanvas();
  initParticles();
  if (thoughtsModal.classList.contains('open')) resizeFwCanvas();
});

initGlobeInnerSnow();
renderXmasOrnaments();
resizeCanvas();
initParticles();
initSceneFromUrl();
startAutoPlayBgm();
updateCountdowns();
setInterval(updateCountdowns, 1000);
requestAnimationFrame(renderCanvas);
renderNYConstellation();
