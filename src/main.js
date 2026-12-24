import './styles/app.css';

import { ANIMALS, VERBS, OBJECTS, PLACES, QTY_WORDS, GO_PLACES, GO_ACTIVITIES } from './data/lexicon.js';
import { SVO_LV1_ITEMS, SVO_LV2_ITEMS, SVO_GO_ITEMS, SVO_LV3_ITEMS } from './data/svoItems.js';
import { SHOP_ITEMS } from './data/classifierItems.js';
import { WH_ITEMS } from './data/whItems.js';
import { SEQUENCING_STORIES, CONNECTIVES_BY_LEN } from './data/sequencingItems.js';

import { SFX } from './engine/sfx.js';
import { AUDIO } from './engine/audio.js';
import { defaultSettings, emptyStats } from './engine/storage.js';
import { signInWithGoogle, signOutAccount } from './engine/firebase.js';
import {
  subscribeAuthAndCloudData,
  saveTherapistConfig,
  saveSessionRecord,
  deleteSessionRecord
} from './engine/cloudSync.js';
import { renderStarSvg } from './engine/art.js';

import { renderTopBar } from './ui/topBar.js';
import { renderHome } from './ui/home.js';
import { renderSvo, getSvoSlotsDef, getSvoSentenceParts } from './ui/svoModule.js';
import { renderClassifier } from './ui/classifierModule.js';
import { renderWh, getWhModelParts } from './ui/whModule.js';
import { renderSequencing } from './ui/sequencingModule.js';
import { renderRewardModal } from './ui/rewardParty.js';
import { renderConsoleModal, buildSessionReportText } from './ui/therapistConsole.js';

/* =========================================================================
   App State (In-Memory defaults; synced to Firestore when signed in)
   ========================================================================= */
const state = {
  screen: 'home', // 'home' | 'svo' | 'classifier' | 'wh' | 'sequencing'
  settings: defaultSettings(),
  stars: 0,
  stats: emptyStats(),

  /* Cloud Auth & Session Sync */
  authUser: null,
  authBusy: false,
  authNeedsExternalBrowser: false,
  authExternalUrl: '',
  saveBusy: false,
  cloudError: '',
  childLabel: '',
  sessionNotes: '',
  savedRecords: [],

  consoleOpen: false,
  rewardOpen: false,
  rewardMode: 'feed',
  rewardAnimalId: 'cat',
  rewardFeedCount: 0,
  rewardFlyingFood: null,
  rewardBubblePops: 0,
  rewardCtaHighlight: false,
  bubbles: [],

  toastText: '',
  toastTimer: null,
  greetingActiveId: null,
  holdProgress: 0,
  holdingLock: false,

  /* Module 1: SVO */
  svoQueue: [],
  svoCurrent: null,
  svoStep: 0,
  svoSelected: {},
  svoSlotChoices: {},
  svoMistakesOnStep: 0,
  svoHadMistakeInTrial: false,
  svoCompleted: false,
  svoSpeakingSlot: -1,
  svoWiggleId: null,
  svoScoredThisTrial: false,
  freeSelection: { animal: 'cat', verb: 'eat', object: 'fish', place: 'park', usePlace: false },
  freeAnimating: false,

  /* Module 2: Classifier */
  clfQueue: [],
  clfCurrent: null,
  clfChoices: [],
  clfMistakes: 0,
  clfCompleted: false,
  clfPicked: null,
  clfWiggleId: null,
  clfScoredThisTrial: false,

  /* Module 3: Wh-Questions */
  whQueue: [],
  whCurrent: null,
  whChoices: [],
  whMistakes: 0,
  whCompleted: false,
  whPicked: null,
  whWiggleId: null,
  whScoredThisTrial: false,

  /* Module 4: Sequencing Picture Cards */
  seqQueue: [],
  seqCurrent: null,
  seqSteps: [],
  seqPool: [],
  seqPlaced: [],
  seqMistakesOnSlot: 0,
  seqHadMistakeInTrial: false,
  seqCompleted: false,
  seqSpeakingIdx: -1,
  seqWiggleId: null,
  seqWrongSlotIdx: -1,
  seqScoredThisTrial: false,

  copyStatus: ''
};

let syncingFromCloud = false;

function friendlyCloudError(err) {
  const raw = err instanceof Error ? err.message : String(err || '');
  if (/permission|insufficient/i.test(raw)) return '雲端權限不足，請重新登入 Google 帳號後再試。';
  if (/network|offline|unavailable/i.test(raw)) return '暫時未能連接雲端，請檢查網絡後再試。';
  if (/auth|popup|credential/i.test(raw)) return '登入未完成，請再試一次或於瀏覽器開啟頁面登入。';
  return '雲端同步暫時未能完成，請稍後再試。';
}

function speakIfAuto(text) {
  if (state.settings.autoSpeak && text) {
    AUDIO.speak(text, state.settings.rate);
  }
}

function persistCloudConfig() {
  if (!state.authUser || syncingFromCloud) return;
  saveTherapistConfig(state.authUser, state.settings, state.stars).catch((err) => {
    state.cloudError = friendlyCloudError(err);
    render();
  });
}

/* =========================================================================
   Helpers
   ========================================================================= */
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickDistractors(pool, excludeId, count) {
  return shuffle(pool.filter((x) => x !== excludeId)).slice(0, count);
}

function showToast(msg, ms = 1700) {
  state.toastText = msg;
  if (state.toastTimer) clearTimeout(state.toastTimer);
  render();
  state.toastTimer = setTimeout(() => {
    state.toastText = '';
    render();
  }, ms);
}

function spawnMiniBurst(x, y, colors = ['#FACC15', '#F472B6', '#38BDF8', '#4ADE80']) {
  if (state.settings.lowMotion) return;
  for (let i = 0; i < 8; i++) {
    const el = document.createElement('div');
    el.className = 'st-burst-dot';
    const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.35;
    const dist = 30 + Math.random() * 34;
    const size = 9 + Math.random() * 7;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    el.style.borderRadius = '999px';
    el.style.background = colors[i % colors.length];
    el.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    el.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 700);
  }
}

function renderTextLabel(label, jyutping, cls = 'st-label-lg') {
  if (state.settings.textMode === 'none') return '';
  return `
    <div class="text-center leading-tight">
      <div class="${cls}">${label}</div>
      ${state.settings.textMode === 'jyutping' && jyutping ? `<div class="st-jyutping">${jyutping}</div>` : ''}
    </div>
  `;
}

function recordTrial(mod, outcome) {
  if (!state.stats[mod]) return;
  state.stats[mod][outcome] += 1;
}

function awardStar(originEl) {
  if (state.stars >= 5) {
    openRewardParty();
    return;
  }
  const nextStar = state.stars + 1;
  const finish = () => {
    state.stars = Math.min(5, nextStar);
    SFX.star(state.stars);
    persistCloudConfig();
    render();
    if (state.stars >= 5) setTimeout(() => openRewardParty(), 650);
  };

  if (originEl && !state.settings.lowMotion) {
    const startRect = typeof originEl.getBoundingClientRect === 'function' ? originEl.getBoundingClientRect() : originEl;
    const targetEl = document.querySelector(`.st-star-slot[data-slot="${nextStar - 1}"]`);
    if (targetEl && startRect && startRect.width > 0) {
      const endRect = targetEl.getBoundingClientRect();
      const flyer = document.createElement('div');
      flyer.className = 'st-flying-star';
      flyer.style.left = `${startRect.left + startRect.width / 2 - 17}px`;
      flyer.style.top = `${startRect.top + startRect.height / 2 - 17}px`;
      flyer.innerHTML = renderStarSvg(true, 'w-8 h-8');
      document.body.appendChild(flyer);
      requestAnimationFrame(() => {
        const dx = (endRect.left + endRect.width / 2) - (startRect.left + startRect.width / 2);
        const dy = (endRect.top + endRect.height / 2) - (startRect.top + startRect.height / 2);
        flyer.style.transform = `translate(${dx}px, ${dy}px) scale(0.95) rotate(360deg)`;
        flyer.style.opacity = '0.9';
      });
      setTimeout(() => {
        flyer.remove();
        finish();
      }, 610);
      return;
    }
  }
  finish();
}

/* =========================================================================
   Level Presets & Module Generators
   ========================================================================= */
function applyLevelPreset(level) {
  state.settings.level = level;
  if (level === 1) {
    state.settings.svoStructure = 'sv';
    state.settings.activeClassifiers = ['隻', '條', '個'];
    state.settings.activeWhTypes = ['who', 'what_doing'];
    state.settings.sequencingSteps = 2;
    state.settings.rate = 0.72;
  } else if (level === 2) {
    state.settings.svoStructure = 'svo';
    state.settings.activeClassifiers = ['隻', '條', '個', '本', '杯'];
    state.settings.activeWhTypes = ['who', 'what_doing', 'where'];
    state.settings.sequencingSteps = 3;
    state.settings.rate = 0.72;
  } else {
    state.settings.svoStructure = 'spvo';
    state.settings.activeClassifiers = ['隻', '條', '個', '本', '杯', '粒'];
    state.settings.activeWhTypes = ['who', 'what_doing', 'where'];
    state.settings.sequencingSteps = 4;
    state.settings.rate = 0.92;
  }
  persistCloudConfig();
  if (state.screen === 'svo') setupSvoRound();
  if (state.screen === 'classifier') setupClfRound();
  if (state.screen === 'wh') setupWhRound();
  if (state.screen === 'sequencing') setupSeqRound();
  render();
}

function getSvoPromptText(structure) {
  if (structure === 'sv') return '睇吓圖片，邊個做緊咩呀？';
  if (structure === 'go_place_act') return '睇吓圖片，動物去邊度做咩活動呀？';
  if (structure === 'svo') return '睇吓圖片，一齊拼一句完整嘅句子啦！';
  return '睇吓圖片，一齊拼一句有地點嘅長句子啦！';
}

function setupSvoRound() {
  const structure = state.settings.svoStructure;
  if (structure === 'free') {
    state.freeAnimating = false;
    return;
  }
  const bank = structure === 'sv'
    ? SVO_LV1_ITEMS
    : (structure === 'go_place_act'
      ? SVO_GO_ITEMS
      : (structure === 'svo' ? SVO_LV2_ITEMS : SVO_LV3_ITEMS));
  if (!state.svoQueue.length || state.svoQueue._struct !== structure) {
    state.svoQueue = shuffle(bank);
    state.svoQueue._struct = structure;
  }
  const item = state.svoQueue.shift();
  state.svoCurrent = item;
  state.svoStep = 0;
  state.svoSelected = {};
  state.svoMistakesOnStep = 0;
  state.svoHadMistakeInTrial = false;
  state.svoCompleted = false;
  state.svoSpeakingSlot = -1;
  state.svoWiggleId = null;
  state.svoScoredThisTrial = false;

  const numChoices = structure === 'sv' ? 2 : 3;
  const placePool = ['park', 'house_in', 'grass_on', 'tree_under'];
  const slotChoices = {};
  slotChoices.who = shuffle([item.animal, ...pickDistractors(Object.keys(ANIMALS), item.animal, numChoices - 1)]);
  if (structure === 'go_place_act') {
    slotChoices.goPlace = shuffle([item.goPlace, ...pickDistractors(Object.keys(GO_PLACES), item.goPlace, numChoices - 1)]);
    slotChoices.activity = shuffle([item.activity, ...pickDistractors(Object.keys(GO_ACTIVITIES), item.activity, numChoices - 1)]);
  } else {
    slotChoices.verb = shuffle([item.verb, ...pickDistractors(Object.keys(VERBS), item.verb, numChoices - 1)]);
    if (item.object) slotChoices.object = shuffle([item.object, ...pickDistractors(Object.keys(OBJECTS), item.object, numChoices - 1)]);
    if (item.place) slotChoices.where = shuffle([item.place, ...pickDistractors(placePool, item.place, numChoices - 1)]);
  }
  state.svoSlotChoices = slotChoices;

  if (state.settings.autoSpeak) {
    setTimeout(() => speakIfAuto(getSvoPromptText(structure)), 220);
  }
}

function setupClfRound() {
  const active = state.settings.activeClassifiers.length >= 2 ? state.settings.activeClassifiers : ['隻', '條', '個'];
  const eligible = SHOP_ITEMS.filter((it) => active.includes(it.classifier));
  if (!state.clfQueue.length || state.clfQueue._key !== active.join(',')) {
    state.clfQueue = shuffle(eligible);
    state.clfQueue._key = active.join(',');
  }
  const item = state.clfQueue.shift();
  const lv = state.settings.level;
  const qty = lv === 3 ? [1, 2, 3][Math.floor(Math.random() * 3)] : 1;
  const choiceCount = lv === 1 ? 2 : (lv === 2 ? Math.min(3, active.length) : Math.min(4, active.length));
  const distractors = pickDistractors(active, item.classifier, choiceCount - 1);
  const customerIds = Object.keys(ANIMALS).filter((id) => id !== item.id);
  const customerId = customerIds[Math.floor(Math.random() * customerIds.length)];

  state.clfCurrent = { item, qty, customerId };
  state.clfChoices = shuffle([item.classifier, ...distractors]);
  state.clfMistakes = 0;
  state.clfCompleted = false;
  state.clfPicked = null;
  state.clfWiggleId = null;
  state.clfScoredThisTrial = false;

  if (state.settings.autoSpeak) {
    setTimeout(() => speakIfAuto(`我想買${QTY_WORDS[qty].word}咩${item.name}呀？`), 220);
  }
}

function setupWhRound() {
  const types = state.settings.activeWhTypes.length >= 1 ? state.settings.activeWhTypes : ['who', 'what_doing'];
  const eligible = WH_ITEMS.filter((it) => types.includes(it.type));
  if (!state.whQueue.length || state.whQueue._key !== types.join(',')) {
    state.whQueue = shuffle(eligible);
    state.whQueue._key = types.join(',');
  }
  const item = state.whQueue.shift();
  const numChoices = state.settings.level === 1 ? 2 : (state.settings.level === 2 ? 3 : 4);
  const targetId = item.type === 'who' ? item.animal : (item.type === 'what_doing' ? item.verb : item.place);

  state.whCurrent = item;
  state.whChoices = shuffle([targetId, ...item.distractors.slice(0, numChoices - 1)]);
  state.whMistakes = 0;
  state.whCompleted = false;
  state.whPicked = null;
  state.whWiggleId = null;
  state.whScoredThisTrial = false;

  if (state.settings.autoSpeak) {
    setTimeout(() => speakIfAuto(item.prompt), 220);
  }
}

function setupSeqRound(forcedStoryId = null) {
  const cat = state.settings.seqCategory === 'story' ? 'story' : 'routine';
  const catStories = SEQUENCING_STORIES.filter((s) => s.category === cat);
  let story = forcedStoryId ? catStories.find((s) => s.id === forcedStoryId) : null;
  if (!story) {
    if (!state.seqQueue.length || state.seqQueue._cat !== cat) {
      state.seqQueue = shuffle(catStories);
      state.seqQueue._cat = cat;
    }
    story = state.seqQueue.shift();
  }
  const len = [2, 3, 4].includes(state.settings.sequencingSteps) ? state.settings.sequencingSteps : 3;
  const indices = story.slices[len] || [0, 1, 2];
  const steps = indices.map((i) => story.steps[i]);
  let pool = shuffle(steps);
  if (pool.length >= 2 && pool.every((s, idx) => s.id === steps[idx].id)) {
    pool = pool.slice(1).concat(pool[0]);
  }

  state.seqCurrent = story;
  state.seqSteps = steps;
  state.seqPool = pool;
  state.seqPlaced = Array(steps.length).fill(null);
  state.seqMistakesOnSlot = 0;
  state.seqHadMistakeInTrial = false;
  state.seqCompleted = false;
  state.seqSpeakingIdx = -1;
  state.seqWiggleId = null;
  state.seqWrongSlotIdx = -1;
  state.seqScoredThisTrial = false;

  if (state.settings.autoSpeak) {
    setTimeout(() => speakIfAuto(story.prompt), 220);
  }
}

/* =========================================================================
   Reward Party
   ========================================================================= */
let rewardCtaTimer = null;
function generateBubbles() {
  const palette = [
    'rgba(125, 211, 252, 0.72)',
    'rgba(249, 168, 212, 0.72)',
    'rgba(253, 224, 71, 0.72)',
    'rgba(134, 239, 172, 0.72)',
    'rgba(196, 181, 253, 0.72)'
  ];
  state.bubbles = Array.from({ length: 8 }, (_, i) => ({
    id: `b_${Date.now()}_${i}`,
    left: 6 + ((i * 11.5) % 80),
    size: 56 + (i % 3) * 14,
    dur: 5.5 + (i % 4) * 1.1,
    delay: -(i * 0.8),
    color: palette[i % palette.length],
    topOffset: 24 + ((i * 47) % 180)
  }));
}

function openRewardParty() {
  state.rewardOpen = true;
  state.rewardMode = 'feed';
  state.rewardFeedCount = 0;
  state.rewardBubblePops = 0;
  state.rewardFlyingFood = null;
  state.rewardCtaHighlight = false;
  generateBubbles();
  SFX.rewardFanfare();
  speakIfAuto('好叻呀！儲滿五粒星星喇！一齊開動物獎勵小派對！');
  if (rewardCtaTimer) clearTimeout(rewardCtaTimer);
  rewardCtaTimer = setTimeout(() => {
    state.rewardCtaHighlight = true;
    render();
  }, 15000);
  render();
}

function closeRewardAndReset() {
  if (rewardCtaTimer) clearTimeout(rewardCtaTimer);
  state.rewardOpen = false;
  state.stars = 0;
  persistCloudConfig();
  if (state.screen === 'svo') setupSvoRound();
  if (state.screen === 'classifier') setupClfRound();
  if (state.screen === 'wh') setupWhRound();
  if (state.screen === 'sequencing') setupSeqRound();
  render();
}

/* =========================================================================
   Long-Press Lock Mechanism (1.5s continuous hold)
   ========================================================================= */
let holdRaf = null;
let holdStartTime = 0;
let unlockedDuringHold = false;
const HOLD_DURATION_MS = 1500;

function updateLockRingDOM(progress) {
  const circle = document.getElementById('lock-progress-circle');
  if (circle) {
    const r = 24;
    const c = 2 * Math.PI * r;
    circle.style.strokeDasharray = `${c}`;
    circle.style.strokeDashoffset = `${c * (1 - progress)}`;
  }
}

function startLockHold(e) {
  if (e.button && e.button !== 0) return;
  e.preventDefault();
  SFX.unlockAudio();
  state.holdingLock = true;
  unlockedDuringHold = false;
  holdStartTime = performance.now();
  const btn = document.getElementById('lock-btn');
  if (btn) btn.classList.add('holding');

  const tick = (now) => {
    if (!state.holdingLock) return;
    const p = Math.min(1, (now - holdStartTime) / HOLD_DURATION_MS);
    state.holdProgress = p;
    updateLockRingDOM(p);
    if (p >= 1) {
      state.holdingLock = false;
      state.holdProgress = 0;
      unlockedDuringHold = true;
      updateLockRingDOM(0);
      SFX.unlock();
      AUDIO.loadVoices();
      state.consoleOpen = true;
      render();
    } else {
      holdRaf = requestAnimationFrame(tick);
    }
  };
  holdRaf = requestAnimationFrame(tick);
}

function cancelLockHold(showShortHint) {
  if (holdRaf) cancelAnimationFrame(holdRaf);
  const wasHolding = state.holdingLock;
  const elapsed = performance.now() - holdStartTime;
  state.holdingLock = false;
  state.holdProgress = 0;
  updateLockRingDOM(0);
  const btn = document.getElementById('lock-btn');
  if (btn) btn.classList.remove('holding');
  if (wasHolding && !unlockedDuringHold && showShortHint && elapsed < 1200) {
    showToast('🔒 長按 1.5 秒開啟治療師控制台', 1500);
  }
}

/* =========================================================================
   Interaction Handlers
   ========================================================================= */
function navigateTo(screen) {
  SFX.unlockAudio();
  SFX.tap();
  AUDIO.cancel();
  state.screen = screen;
  if (screen === 'svo') setupSvoRound();
  if (screen === 'classifier') setupClfRound();
  if (screen === 'wh') setupWhRound();
  if (screen === 'sequencing') setupSeqRound();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleSvoChoice(slotKey, pickedId, ev, originBtn) {
  SFX.unlockAudio();
  if (state.svoCompleted) return;
  const originRect = originBtn ? originBtn.getBoundingClientRect() : null;
  const structure = state.settings.svoStructure;
  const slotsDef = getSvoSlotsDef(structure);
  const currentSlot = slotsDef[state.svoStep];
  if (!currentSlot || currentSlot.key !== slotKey) return;

  const targetMap = {
    who: state.svoCurrent.animal,
    where: state.svoCurrent.place,
    goPlace: state.svoCurrent.goPlace,
    activity: state.svoCurrent.activity,
    verb: state.svoCurrent.verb,
    object: state.svoCurrent.object
  };
  const expected = targetMap[slotKey];
  let spoken = '';
  if (slotKey === 'who') spoken = ANIMALS[pickedId].name;
  else if (slotKey === 'where') spoken = PLACES[pickedId].slotText;
  else if (slotKey === 'goPlace') spoken = GO_PLACES[pickedId].slotText;
  else if (slotKey === 'activity') spoken = GO_ACTIVITIES[pickedId].label;
  else if (slotKey === 'verb') spoken = structure === 'sv' ? VERBS[pickedId].sv : VERBS[pickedId].svo;
  else if (slotKey === 'object') spoken = OBJECTS[pickedId].name;

  if (pickedId === expected) {
    SFX.tap();
    state.svoSelected[slotKey] = pickedId;
    state.svoStep += 1;
    state.svoMistakesOnStep = 0;
    state.svoWiggleId = null;
    if (ev && ev.clientX) spawnMiniBurst(ev.clientX, ev.clientY);

    if (state.svoStep >= slotsDef.length) {
      state.svoCompleted = true;
      const parts = getSvoSentenceParts(state.svoCurrent, structure);
      SFX.success();
      if (!state.settings.scoringBar && !state.svoScoredThisTrial) {
        recordTrial('svo', state.svoHadMistakeInTrial ? 'prompt' : 'ind');
        state.svoScoredThisTrial = true;
      }
      render();
      if (state.settings.autoSpeak) {
        AUDIO.speakSentenceSequence(
          parts,
          `${parts.join('')}！`,
          state.settings.rate,
          (hi) => { state.svoSpeakingSlot = hi; render(); },
          () => { state.svoSpeakingSlot = -1; render(); }
        );
      }
      awardStar(originRect);
    } else {
      speakIfAuto(spoken);
      render();
    }
  } else {
    SFX.gentleRetry();
    state.svoMistakesOnStep += 1;
    state.svoHadMistakeInTrial = true;
    state.svoWiggleId = `${slotKey}:${pickedId}`;
    speakIfAuto(`${spoken}。唔啱喎，再試一次呀！`);
    render();
    setTimeout(() => { state.svoWiggleId = null; render(); }, 520);
  }
}

function handleClfChoice(cls, ev, originBtn) {
  SFX.unlockAudio();
  if (state.clfCompleted || !state.clfCurrent) return;
  const originRect = originBtn ? originBtn.getBoundingClientRect() : null;
  const { item, qty } = state.clfCurrent;
  const qtyWord = QTY_WORDS[qty].word;
  if (cls === item.classifier) {
    state.clfCompleted = true;
    state.clfPicked = cls;
    state.clfWiggleId = null;
    SFX.success();
    if (ev && ev.clientX) spawnMiniBurst(ev.clientX, ev.clientY);
    speakIfAuto(`係喇！${qtyWord}${cls}${item.name}！`);
    if (!state.settings.scoringBar && !state.clfScoredThisTrial) {
      recordTrial('classifier', state.clfMistakes > 0 ? 'prompt' : 'ind');
      state.clfScoredThisTrial = true;
    }
    render();
    awardStar(originRect);
  } else {
    state.clfMistakes += 1;
    state.clfWiggleId = cls;
    SFX.gentleRetry();
    speakIfAuto(`唔係${cls}喎，再試一次呀！`);
    render();
    setTimeout(() => { state.clfWiggleId = null; render(); }, 520);
  }
}

function handleWhChoice(choiceId, ev, originBtn) {
  SFX.unlockAudio();
  if (state.whCompleted || !state.whCurrent) return;
  const originRect = originBtn ? originBtn.getBoundingClientRect() : null;
  const item = state.whCurrent;
  const targetId = item.type === 'who' ? item.animal : (item.type === 'what_doing' ? item.verb : item.place);

  if (choiceId === targetId) {
    state.whCompleted = true;
    state.whPicked = choiceId;
    state.whWiggleId = null;
    SFX.success();
    if (ev && ev.clientX) spawnMiniBurst(ev.clientX, ev.clientY);
    const sentence = `${getWhModelParts(item).map((p) => p.text).join('')}！`;
    speakIfAuto(`答啱喇！${sentence}`);
    if (!state.settings.scoringBar && !state.whScoredThisTrial) {
      recordTrial('wh', state.whMistakes > 0 ? 'prompt' : 'ind');
      state.whScoredThisTrial = true;
    }
    render();
    awardStar(originRect);
  } else {
    state.whMistakes += 1;
    state.whWiggleId = choiceId;
    SFX.gentleRetry();
    speakIfAuto('再睇清楚，再試一次呀！');
    render();
    setTimeout(() => { state.whWiggleId = null; render(); }, 520);
  }
}

function replaySeqNarration() {
  if (!state.seqCurrent || !state.seqSteps.length) return;
  const connectives = CONNECTIVES_BY_LEN[state.seqSteps.length] || CONNECTIVES_BY_LEN[3];
  const chunks = state.seqSteps.map((st, idx) => `${connectives[idx].label}，${st.narrative}`);
  AUDIO.speakSentenceSequence(
    chunks,
    '',
    state.settings.rate,
    (hi) => { state.seqSpeakingIdx = hi; render(); },
    () => { state.seqSpeakingIdx = -1; render(); },
    false
  );
}

function handleSeqPlace(stepId, targetSlotIdx, pt, originRect) {
  SFX.unlockAudio();
  if (state.seqCompleted || !state.seqCurrent) return;
  if (targetSlotIdx < 0 || targetSlotIdx >= state.seqSteps.length) return;
  if (state.seqPlaced[targetSlotIdx]) return;
  const expected = state.seqSteps[targetSlotIdx];
  const picked = state.seqSteps.find((s) => s.id === stepId);
  if (!expected || !picked) return;

  if (stepId === expected.id) {
    SFX.tap();
    state.seqPlaced[targetSlotIdx] = picked;
    state.seqMistakesOnSlot = 0;
    state.seqWiggleId = null;
    state.seqWrongSlotIdx = -1;
    if (pt && pt.clientX) spawnMiniBurst(pt.clientX, pt.clientY);

    if (state.seqPlaced.every(Boolean)) {
      state.seqCompleted = true;
      SFX.success();
      if (!state.settings.scoringBar && !state.seqScoredThisTrial) {
        recordTrial('sequencing', state.seqHadMistakeInTrial ? 'prompt' : 'ind');
        state.seqScoredThisTrial = true;
      }
      render();
      if (state.settings.autoSpeak) replaySeqNarration();
      awardStar(originRect);
    } else {
      const connectives = CONNECTIVES_BY_LEN[state.seqSteps.length] || CONNECTIVES_BY_LEN[3];
      const conn = connectives[targetSlotIdx];
      speakIfAuto(`${conn.label}，${picked.caption}！`);
      render();
    }
  } else {
    state.seqMistakesOnSlot += 1;
    state.seqHadMistakeInTrial = true;
    state.seqWiggleId = stepId;
    state.seqWrongSlotIdx = targetSlotIdx;
    SFX.gentleRetry();
    speakIfAuto('呢格唔係呢張圖喎，再諗一諗，試吓放第格呀！');
    render();
    setTimeout(() => {
      state.seqWiggleId = null;
      state.seqWrongSlotIdx = -1;
      render();
    }, 520);
  }
}

function handleClinicalScore(outcome) {
  SFX.unlockAudio();
  const mod = state.screen;
  if (!['svo', 'classifier', 'wh', 'sequencing'].includes(mod)) return;
  recordTrial(mod, outcome);
  if (outcome === 'ind') showToast('✅ 已記錄：獨立完成');
  else if (outcome === 'prompt') showToast('🟡 已記錄：提示後完成');
  else showToast('🔁 已記錄：需重試');
  SFX.tap();

  if (outcome === 'retry') {
    if (mod === 'svo') { state.svoStep = 0; state.svoSelected = {}; state.svoCompleted = false; state.svoMistakesOnStep = 0; }
    if (mod === 'classifier') { state.clfCompleted = false; state.clfPicked = null; state.clfMistakes = 0; }
    if (mod === 'wh') { state.whCompleted = false; state.whPicked = null; state.whMistakes = 0; }
    if (mod === 'sequencing') { state.seqPlaced = Array(state.seqSteps.length).fill(null); state.seqCompleted = false; state.seqMistakesOnSlot = 0; state.seqWrongSlotIdx = -1; }
  } else {
    if (mod === 'svo') { state.svoScoredThisTrial = true; setupSvoRound(); }
    if (mod === 'classifier') { state.clfScoredThisTrial = true; setupClfRound(); }
    if (mod === 'wh') { state.whScoredThisTrial = true; setupWhRound(); }
    if (mod === 'sequencing') { state.seqScoredThisTrial = true; setupSeqRound(); }
  }
  render();
}

async function handleSignIn() {
  state.authBusy = true;
  state.cloudError = '';
  state.authNeedsExternalBrowser = false;
  render();
  try {
    const res = await signInWithGoogle();
    if (res.redirected) return;
    if (res.needsExternalBrowser) {
      state.authNeedsExternalBrowser = true;
      state.authExternalUrl = res.standaloneUrl || '';
    } else if (res.user) {
      showToast('✅ 已登入 Google 帳號');
    }
  } catch (err) {
    state.cloudError = friendlyCloudError(err);
  } finally {
    state.authBusy = false;
    render();
  }
}

async function handleSaveSession() {
  state.saveBusy = true;
  state.cloudError = '';
  state.authNeedsExternalBrowser = false;
  render();
  try {
    const res = await saveSessionRecord({
      childLabel: state.childLabel,
      level: state.settings.level,
      stats: state.stats,
      notes: state.sessionNotes
    });
    if (res.redirected) return;
    if (res.needsExternalBrowser) {
      state.authNeedsExternalBrowser = true;
      state.authExternalUrl = res.standaloneUrl || '';
    } else if (res.saved) {
      state.copyStatus = '已儲存本節記錄到雲端！';
      showToast('💾 已儲存本節訓練記錄');
      setTimeout(() => { state.copyStatus = ''; render(); }, 2500);
    }
  } catch (err) {
    state.cloudError = friendlyCloudError(err);
  } finally {
    state.saveBusy = false;
    render();
  }
}

function copyReport() {
  const text = buildSessionReportText(state);
  const ok = () => {
    state.copyStatus = '已複製簡報文字！';
    render();
    setTimeout(() => { state.copyStatus = ''; render(); }, 2200);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(ok).catch(() => fallbackCopy(text, ok));
  } else {
    fallbackCopy(text, ok);
  }
}

function fallbackCopy(text, cb) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    document.execCommand('copy');
    ta.remove();
    cb();
  } catch (e) {
    state.copyStatus = '未能自動複製，請手動選取';
    render();
  }
}

/* =========================================================================
   Render & Event Binding
   ========================================================================= */
function render() {
  const root = document.getElementById('app');
  if (!root) return;
  root.classList.toggle('low-motion', !!state.settings.lowMotion);

  if (state.screen === 'svo' && state.settings.svoStructure !== 'free' && !state.svoCurrent) setupSvoRound();
  if (state.screen === 'classifier' && !state.clfCurrent) setupClfRound();
  if (state.screen === 'wh' && !state.whCurrent) setupWhRound();
  if (state.screen === 'sequencing' && !state.seqCurrent) setupSeqRound();

  let main = '';
  if (state.screen === 'home') main = renderHome(state);
  else if (state.screen === 'svo') main = renderSvo(state, renderTextLabel);
  else if (state.screen === 'classifier') main = renderClassifier(state);
  else if (state.screen === 'wh') main = renderWh(state, renderTextLabel);
  else if (state.screen === 'sequencing') main = renderSequencing(state, renderTextLabel);

  root.innerHTML = `
    ${renderTopBar(state)}
    <main class="flex-1 flex flex-col">${main}</main>
    ${state.toastText ? `<div class="st-toast">${state.toastText}</div>` : ''}
    ${renderRewardModal(state)}
    ${renderConsoleModal(state)}
  `;

  const lockBtn = document.getElementById('lock-btn');
  if (lockBtn) {
    lockBtn.addEventListener('pointerdown', startLockHold);
    lockBtn.addEventListener('pointerup', () => cancelLockHold(true));
    lockBtn.addEventListener('pointerleave', () => cancelLockHold(false));
    lockBtn.addEventListener('pointercancel', () => cancelLockHold(false));
    lockBtn.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  const voiceSelect = document.getElementById('voice-select');
  if (voiceSelect) {
    voiceSelect.addEventListener('change', (e) => {
      AUDIO.setSelectedURI(e.target.value);
      state.settings.voiceURI = e.target.value;
    });
  }

  const childInput = document.getElementById('child-label-input');
  if (childInput) {
    childInput.addEventListener('input', (e) => {
      state.childLabel = e.target.value.slice(0, 60);
    });
  }

  const notesInput = document.getElementById('session-notes-input');
  if (notesInput) {
    notesInput.addEventListener('input', (e) => {
      state.sessionNotes = e.target.value.slice(0, 500);
    });
  }
}

/* =========================================================================
   Module 4 Pointer Events Drag-and-Drop Controller (Bound ONCE globally)
   Works seamlessly on iPad/iOS Safari touch, Android touch, and desktop mouse.
   ========================================================================= */
const seqDrag = {
  pointerId: null,
  cardEl: null,
  stepId: null,
  startX: 0,
  startY: 0,
  offsetX: 0,
  offsetY: 0,
  width: 0,
  height: 0,
  moved: false,
  ghostEl: null,
  hoverSlotIdx: -1,
  hoverRect: null
};
let suppressNextSeqClick = false;

function clearDropHover() {
  document.querySelectorAll('.st-seq-slot.drop-hover').forEach((el) => el.classList.remove('drop-hover'));
  seqDrag.hoverSlotIdx = -1;
  seqDrag.hoverRect = null;
}

function findDropSlot(clientX, clientY) {
  const slots = Array.from(document.querySelectorAll('.st-seq-slot[data-slot-idx]:not(.filled)'));
  const margin = 16;
  let best = null;
  let bestDist = Infinity;
  for (const el of slots) {
    const r = el.getBoundingClientRect();
    if (
      clientX >= r.left - margin &&
      clientX <= r.right + margin &&
      clientY >= r.top - margin &&
      clientY <= r.bottom + margin
    ) {
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dist = Math.hypot(clientX - cx, clientY - cy);
      if (dist < bestDist) {
        bestDist = dist;
        best = { el, idx: Number(el.dataset.slotIdx), rect: r };
      }
    }
  }
  return best;
}

function cleanupSeqDrag() {
  clearDropHover();
  if (seqDrag.ghostEl) {
    seqDrag.ghostEl.remove();
    seqDrag.ghostEl = null;
  }
  if (seqDrag.cardEl) {
    seqDrag.cardEl.classList.remove('is-dragging-source');
    seqDrag.cardEl = null;
  }
  seqDrag.pointerId = null;
  seqDrag.stepId = null;
  seqDrag.moved = false;
}

const appRoot = document.getElementById('app');

appRoot.addEventListener('pointerdown', (e) => {
  if (state.screen !== 'sequencing' || state.seqCompleted || state.consoleOpen || state.rewardOpen) return;
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  if (e.target.closest('[data-no-drag]')) return;
  const card = e.target.closest('[data-seq-drag-id]');
  if (!card) return;

  const rect = card.getBoundingClientRect();
  seqDrag.pointerId = e.pointerId;
  seqDrag.cardEl = card;
  seqDrag.stepId = card.dataset.seqDragId;
  seqDrag.startX = e.clientX;
  seqDrag.startY = e.clientY;
  seqDrag.offsetX = e.clientX - rect.left;
  seqDrag.offsetY = e.clientY - rect.top;
  seqDrag.width = rect.width;
  seqDrag.height = rect.height;
  seqDrag.moved = false;
  seqDrag.hoverSlotIdx = -1;
  seqDrag.hoverRect = null;
});

window.addEventListener('pointermove', (e) => {
  if (!seqDrag.cardEl || e.pointerId !== seqDrag.pointerId) return;
  const dx = e.clientX - seqDrag.startX;
  const dy = e.clientY - seqDrag.startY;
  if (!seqDrag.moved && Math.hypot(dx, dy) > 8) {
    seqDrag.moved = true;
    const ghost = seqDrag.cardEl.cloneNode(true);
    ghost.removeAttribute('data-seq-drag-id');
    ghost.removeAttribute('data-action');
    ghost.querySelectorAll('[data-no-drag], .st-drag-cue').forEach((n) => n.remove());
    ghost.className = 'st-seq-drag-ghost flex flex-col items-center text-center';
    ghost.style.width = `${seqDrag.width}px`;
    ghost.style.left = `${e.clientX - seqDrag.offsetX}px`;
    ghost.style.top = `${e.clientY - seqDrag.offsetY}px`;
    ghost.style.transform = 'scale(1.05) rotate(-2deg)';
    document.body.appendChild(ghost);
    seqDrag.ghostEl = ghost;
    seqDrag.cardEl.classList.add('is-dragging-source');
  }
  if (!seqDrag.moved) return;
  e.preventDefault();
  if (seqDrag.ghostEl) {
    seqDrag.ghostEl.style.left = `${e.clientX - seqDrag.offsetX}px`;
    seqDrag.ghostEl.style.top = `${e.clientY - seqDrag.offsetY}px`;
  }
  const hit = findDropSlot(e.clientX, e.clientY);
  if (hit) {
    if (seqDrag.hoverSlotIdx !== hit.idx) {
      clearDropHover();
      hit.el.classList.add('drop-hover');
      seqDrag.hoverSlotIdx = hit.idx;
      seqDrag.hoverRect = hit.rect;
    }
  } else {
    clearDropHover();
  }
}, { passive: false });

function finishSeqDrag(e, cancelled = false) {
  if (!seqDrag.cardEl || e.pointerId !== seqDrag.pointerId) return;
  const wasMoved = seqDrag.moved;
  const stepId = seqDrag.stepId;
  const dropIdx = seqDrag.hoverSlotIdx;
  const dropRect = seqDrag.hoverRect;
  cleanupSeqDrag();

  if (wasMoved) {
    suppressNextSeqClick = true;
    setTimeout(() => { suppressNextSeqClick = false; }, 120);
    if (!cancelled && dropIdx >= 0 && stepId) {
      handleSeqPlace(stepId, dropIdx, { clientX: e.clientX, clientY: e.clientY }, dropRect);
    }
  }
}

window.addEventListener('pointerup', (e) => finishSeqDrag(e, false));
window.addEventListener('pointercancel', (e) => finishSeqDrag(e, true));

appRoot.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const act = btn.dataset.action;

  if (act === 'go-home') return navigateTo('home');
  if (act === 'nav') return navigateTo(btn.dataset.screen);

  if (act === 'greet-animal') {
    SFX.unlockAudio();
    SFX.tap();
    const id = btn.dataset.id;
    const a = ANIMALS[id];
    state.greetingActiveId = id;
    if (e.clientX) spawnMiniBurst(e.clientX, e.clientY, [a.accent, '#FACC15', '#FFFFFF']);
    AUDIO.speak(`${a.name}，${a.soundWord}！`, state.settings.rate);
    render();
    setTimeout(() => { if (state.greetingActiveId === id) { state.greetingActiveId = null; render(); } }, 700);
    return;
  }

  if (act === 'svo-mode') {
    SFX.tap();
    if (btn.dataset.mode === 'free') state.settings.svoStructure = 'free';
    else {
      state.settings.svoStructure = state.settings.level === 1 ? 'sv' : (state.settings.level === 2 ? 'svo' : 'spvo');
      setupSvoRound();
    }
    persistCloudConfig();
    return render();
  }
  if (act === 'svo-choice') return handleSvoChoice(btn.dataset.slot, btn.dataset.id, e, btn);
  if (act === 'svo-replay-q') {
    SFX.unlockAudio();
    AUDIO.speak(getSvoPromptText(state.settings.svoStructure), state.settings.rate);
    return;
  }
  if (act === 'svo-speak-slot') {
    SFX.unlockAudio();
    if (!state.svoCurrent) return;
    const idx = Number(btn.dataset.idx);
    const parts = getSvoSentenceParts(state.svoCurrent, state.settings.svoStructure);
    if (parts[idx]) AUDIO.speak(parts[idx], state.settings.rate);
    return;
  }
  if (act === 'svo-replay') {
    if (!state.svoCurrent) return;
    const parts = getSvoSentenceParts(state.svoCurrent, state.settings.svoStructure);
    AUDIO.speakSentenceSequence(
      parts,
      `${parts.join('')}！`,
      state.settings.rate,
      (hi) => { state.svoSpeakingSlot = hi; render(); },
      () => { state.svoSpeakingSlot = -1; render(); }
    );
    return;
  }
  if (act === 'svo-next') { SFX.tap(); setupSvoRound(); return render(); }

  if (act === 'free-pick') {
    SFX.tap();
    const part = btn.dataset.part;
    state.freeSelection[part] = btn.dataset.id;
    const spoken = part === 'animal' ? ANIMALS[btn.dataset.id].name
      : part === 'verb' ? VERBS[btn.dataset.id].svo
      : part === 'object' ? OBJECTS[btn.dataset.id].name
      : PLACES[btn.dataset.id].slotText;
    speakIfAuto(spoken);
    return render();
  }
  if (act === 'free-toggle-place') {
    SFX.tap();
    state.freeSelection.usePlace = !state.freeSelection.usePlace;
    return render();
  }
  if (act === 'free-play') {
    const fs = state.freeSelection;
    const sentence = fs.usePlace
      ? `${ANIMALS[fs.animal].name}${PLACES[fs.place].slotText}${VERBS[fs.verb].svo}${OBJECTS[fs.object].name}！`
      : `${ANIMALS[fs.animal].name}${VERBS[fs.verb].svo}${OBJECTS[fs.object].name}！`;
    state.freeAnimating = true;
    SFX.success();
    AUDIO.speak(sentence, state.settings.rate);
    render();
    setTimeout(() => { state.freeAnimating = false; render(); }, 1800);
    return;
  }

  if (act === 'clf-choice') return handleClfChoice(btn.dataset.cls, e, btn);
  if (act === 'clf-replay-q' && state.clfCurrent) return AUDIO.speak(`我想買${QTY_WORDS[state.clfCurrent.qty].word}咩${state.clfCurrent.item.name}呀？`, state.settings.rate);
  if (act === 'clf-replay-ans' && state.clfCurrent) return AUDIO.speak(`${QTY_WORDS[state.clfCurrent.qty].word}${state.clfCurrent.item.classifier}${state.clfCurrent.item.name}！`, state.settings.rate);
  if (act === 'clf-next') { SFX.tap(); setupClfRound(); return render(); }

  if (act === 'wh-choice') return handleWhChoice(btn.dataset.id, e, btn);
  if (act === 'wh-replay-q' && state.whCurrent) return AUDIO.speak(state.whCurrent.prompt, state.settings.rate);
  if (act === 'wh-replay-ans' && state.whCurrent) return AUDIO.speak(`${getWhModelParts(state.whCurrent).map((p) => p.text).join('')}！`, state.settings.rate);
  if (act === 'wh-next') { SFX.tap(); setupWhRound(); return render(); }

  if (act === 'seq-speak-card') {
    e.stopPropagation();
    SFX.unlockAudio();
    const st = state.seqSteps.find((s) => s.id === btn.dataset.id);
    if (st) AUDIO.speak(st.caption, state.settings.rate);
    return;
  }
  if (act === 'seq-card-tap') {
    if (suppressNextSeqClick || e.target.closest('[data-no-drag]')) return;
    const firstEmpty = state.seqPlaced.findIndex((s) => s === null);
    if (firstEmpty >= 0) {
      const slotEl = document.querySelector(`.st-seq-slot[data-slot-idx="${firstEmpty}"]`);
      const rect = slotEl ? slotEl.getBoundingClientRect() : btn.getBoundingClientRect();
      handleSeqPlace(btn.dataset.id, firstEmpty, { clientX: e.clientX, clientY: e.clientY }, rect);
    }
    return;
  }
  if (act === 'seq-speak-step') {
    SFX.unlockAudio();
    const idx = Number(btn.dataset.idx);
    const placed = state.seqPlaced[idx];
    if (placed) {
      const connectives = CONNECTIVES_BY_LEN[state.seqSteps.length] || CONNECTIVES_BY_LEN[3];
      AUDIO.speak(`${connectives[idx].label}，${placed.narrative}`, state.settings.rate);
    }
    return;
  }
  if (act === 'seq-pick-story') {
    SFX.tap();
    AUDIO.cancel();
    setupSeqRound(btn.dataset.id);
    return render();
  }
  if (act === 'set-seq-cat') {
    SFX.tap();
    AUDIO.cancel();
    state.settings.seqCategory = btn.dataset.cat === 'story' ? 'story' : 'routine';
    state.seqQueue = [];
    persistCloudConfig();
    setupSeqRound();
    return render();
  }
  if (act === 'seq-replay-q' && state.seqCurrent) return AUDIO.speak(state.seqCurrent.prompt, state.settings.rate);
  if (act === 'seq-replay-story') return replaySeqNarration();
  if (act === 'seq-next') { SFX.tap(); AUDIO.cancel(); setupSeqRound(); return render(); }

  if (act === 'score') return handleClinicalScore(btn.dataset.outcome);

  if (act === 'reward-mode') {
    SFX.tap();
    state.rewardMode = btn.dataset.mode;
    if (state.rewardMode === 'bubbles' && state.bubbles.length < 4) generateBubbles();
    return render();
  }
  if (act === 'reward-animal') { SFX.tap(); state.rewardAnimalId = btn.dataset.id; return render(); }
  if (act === 'reward-feed') {
    SFX.unlockAudio();
    SFX.munch();
    state.rewardFlyingFood = btn.dataset.id;
    state.rewardFeedCount += 1;
    const praises = ['好好味呀！多謝你！', '啅啅啅！真係叻！', '好開心呀！仲想食！'];
    speakIfAuto(praises[state.rewardFeedCount % praises.length]);
    if (e.clientX) spawnMiniBurst(e.clientX, e.clientY, ['#F472B6', '#FACC15', '#FB7185', '#FFFFFF']);
    render();
    setTimeout(() => { state.rewardFlyingFood = null; render(); }, 650);
    return;
  }
  if (act === 'reward-pop') {
    SFX.unlockAudio();
    SFX.pop();
    state.rewardBubblePops += 1;
    if (e.clientX) spawnMiniBurst(e.clientX, e.clientY, ['#7DD3FC', '#F9A8D4', '#FDE047', '#FFFFFF']);
    state.bubbles = state.bubbles.filter((b) => b.id !== btn.dataset.id);
    setTimeout(() => {
      if (state.rewardOpen && state.bubbles.length < 8) {
        const palette = ['rgba(125,211,252,0.74)','rgba(249,168,212,0.74)','rgba(253,224,71,0.74)','rgba(134,239,172,0.74)','rgba(196,181,253,0.74)'];
        state.bubbles.push({
          id: `b_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          left: 8 + Math.random() * 76,
          size: 56 + Math.floor(Math.random() * 24),
          dur: 5.2 + Math.random() * 3,
          delay: 0,
          color: palette[Math.floor(Math.random() * palette.length)],
          topOffset: 40 + Math.random() * 160
        });
        render();
      }
    }, 550);
    return render();
  }
  if (act === 'reward-close') return closeRewardAndReset();

  /* Cloud Auth & Session Records */
  if (act === 'auth-signin') return handleSignIn();
  if (act === 'auth-signout') {
    signOutAccount().then(() => {
      state.cloudError = '';
      state.authNeedsExternalBrowser = false;
      showToast('已登出帳號');
    }).catch((err) => {
      state.cloudError = friendlyCloudError(err);
      render();
    });
    return;
  }
  if (act === 'save-session') return handleSaveSession();
  if (act === 'delete-record') {
    const recId = btn.dataset.id;
    deleteSessionRecord(recId).then(() => {
      showToast('已刪除該筆記錄');
    }).catch((err) => {
      state.cloudError = friendlyCloudError(err);
      render();
    });
    return;
  }

  /* Therapist Console */
  if (act === 'console-close') { state.consoleOpen = false; return render(); }
  if (act === 'set-level') { SFX.tap(); return applyLevelPreset(Number(btn.dataset.lv)); }
  if (act === 'set-svo-struct') {
    SFX.tap();
    AUDIO.cancel();
    state.settings.svoStructure = btn.dataset.id;
    persistCloudConfig();
    if (state.screen === 'svo') setupSvoRound();
    return render();
  }
  if (act === 'toggle-clf') {
    SFX.tap();
    const cid = btn.dataset.id;
    const cur = state.settings.activeClassifiers.slice();
    if (cur.includes(cid)) {
      if (cur.length <= 2) return showToast('最少要保留 2 個量詞作配對');
      state.settings.activeClassifiers = cur.filter((x) => x !== cid);
    } else {
      cur.push(cid);
      state.settings.activeClassifiers = cur;
    }
    persistCloudConfig();
    if (state.screen === 'classifier') setupClfRound();
    return render();
  }
  if (act === 'toggle-wh') {
    SFX.tap();
    const wid = btn.dataset.id;
    const cur = state.settings.activeWhTypes.slice();
    if (cur.includes(wid)) {
      if (cur.length <= 1) return showToast('最少要保留 1 種疑問句類型');
      state.settings.activeWhTypes = cur.filter((x) => x !== wid);
    } else {
      cur.push(wid);
      state.settings.activeWhTypes = cur;
    }
    persistCloudConfig();
    if (state.screen === 'wh') setupWhRound();
    return render();
  }
  if (act === 'set-seq-steps') {
    SFX.tap();
    AUDIO.cancel();
    state.settings.sequencingSteps = Number(btn.dataset.steps);
    persistCloudConfig();
    if (state.screen === 'sequencing') setupSeqRound(state.seqCurrent ? state.seqCurrent.id : null);
    return render();
  }
  if (act === 'set-auto-speak') {
    SFX.tap();
    state.settings.autoSpeak = btn.dataset.val === 'true';
    persistCloudConfig();
    return render();
  }
  if (act === 'test-voice') {
    SFX.unlockAudio();
    return AUDIO.speak('你好呀！歡迎嚟到粵語動物說話樂園，一齊講廣東話啦！', state.settings.rate);
  }
  if (act === 'set-rate') { SFX.tap(); state.settings.rate = Number(btn.dataset.rate); persistCloudConfig(); return render(); }
  if (act === 'set-text') { SFX.tap(); state.settings.textMode = btn.dataset.mode; persistCloudConfig(); return render(); }
  if (act === 'toggle-low-motion') { SFX.tap(); state.settings.lowMotion = !state.settings.lowMotion; persistCloudConfig(); return render(); }
  if (act === 'toggle-scoring') { SFX.tap(); state.settings.scoringBar = !state.settings.scoringBar; persistCloudConfig(); return render(); }
  if (act === 'open-reward-now') { state.consoleOpen = false; return openRewardParty(); }
  if (act === 'reset-stars') { SFX.tap(); state.stars = 0; persistCloudConfig(); showToast('已重設星星為 0/5'); return render(); }
  if (act === 'copy-report') return copyReport();
  if (act === 'reset-stats') { SFX.tap(); state.stats = emptyStats(); showToast('已重設本節訓練記錄'); return render(); }
});

window.__onStVoicesUpdated = () => {
  if (state.consoleOpen) render();
};

/* Auth-gated Firestore live subscriptions */
subscribeAuthAndCloudData({
  onAuthUser: (user) => {
    state.authUser = user || null;
    if (user) {
      state.authNeedsExternalBrowser = false;
      state.cloudError = '';
    }
    render();
  },
  onConfig: (data) => {
    if (!data) return;
    syncingFromCloud = true;
    state.settings = {
      ...state.settings,
      level: [1, 2, 3].includes(data.level) ? data.level : state.settings.level,
      svoStructure: data.svoStructure || state.settings.svoStructure,
      activeClassifiers: Array.isArray(data.activeClassifiers) && data.activeClassifiers.length >= 2
        ? data.activeClassifiers
        : state.settings.activeClassifiers,
      activeWhTypes: Array.isArray(data.activeWhTypes) && data.activeWhTypes.length >= 1
        ? data.activeWhTypes
        : state.settings.activeWhTypes,
      seqCategory: data.seqCategory === 'story' || data.seqCategory === 'routine'
        ? data.seqCategory
        : state.settings.seqCategory,
      sequencingSteps: [2, 3, 4].includes(data.sequencingSteps) ? data.sequencingSteps : state.settings.sequencingSteps,
      autoSpeak: typeof data.autoSpeak === 'boolean' ? data.autoSpeak : state.settings.autoSpeak,
      rate: typeof data.rate === 'number' ? data.rate : state.settings.rate,
      textMode: data.textMode || state.settings.textMode,
      lowMotion: typeof data.lowMotion === 'boolean' ? data.lowMotion : state.settings.lowMotion,
      scoringBar: typeof data.scoringBar === 'boolean' ? data.scoringBar : state.settings.scoringBar
    };
    if (typeof data.stars === 'number') {
      state.stars = Math.max(0, Math.min(5, data.stars));
    }
    syncingFromCloud = false;
    render();
  },
  onRecords: (list) => {
    state.savedRecords = list || [];
    render();
  },
  onError: (err) => {
    state.cloudError = friendlyCloudError(err);
    render();
  }
});

/* Register PWA service worker cleanly over HTTPS production origins */
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(() => {});
  });
}

render();
