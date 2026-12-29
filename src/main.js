import './styles/app.css';

import {
  ANIMALS, VERBS, OBJECTS, PLACES, QTY_WORDS,
  GO_PLACES, GO_ACTIVITIES, DESCRIBES, WHENS, HELPERS
} from './data/lexicon.js';
import {
  SVO_LV1_ITEMS, SVO_LV2_ITEMS, SVO_GO_ITEMS,
  SVO_DESC_ITEMS, SVO_WHEN_ITEMS, SVO_LV3_ITEMS
} from './data/svoItems.js';
import { SHOP_ITEMS } from './data/classifierItems.js';
import { WH_ITEMS, WHY_CAUSES } from './data/whItems.js';
import { SEQUENCING_STORIES, CONNECTIVES_BY_LEN } from './data/sequencingItems.js';
import { LISTEN_SCENES, LISTEN_STICK_ITEMS, RIDDLE_ITEMS } from './data/listenItems.js';
import {
  STORY4_SLOTS,
  STORY4_WHENS,
  STORY4_PLACES,
  STORY4_EVENTS,
  STORY4_ITEMS
} from './data/story4Items.js';
import { SPOT_DIFF_ITEMS } from './data/spotDiffItems.js';

import { SFX } from './engine/sfx.js';
import { AUDIO } from './engine/audio.js';
import { RECORDER } from './engine/recorder.js';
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
import { renderWh, getWhModelParts, getWhTargetId } from './ui/whModule.js';
import { renderSequencing } from './ui/sequencingModule.js';
import { renderListen } from './ui/listenModule.js';
import { renderStory4, getStory4MixSentence } from './ui/story4Module.js';
import { renderSpotDiff } from './ui/spotDiffModule.js';
import { ZOOM_VIEWER } from './ui/zoomViewer.js';
import { renderPrintModal } from './ui/printCards.js';
import { renderRewardModal } from './ui/rewardParty.js';
import { renderConsoleModal, buildSessionReportText } from './ui/therapistConsole.js';

/* =========================================================================
   App State (In-Memory defaults; synced to Firestore when signed in)
   ========================================================================= */
const state = {
  screen: 'home', // 'home' | 'svo' | 'classifier' | 'wh' | 'sequencing' | 'listen' | 'story4' | 'spotdiff'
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
  printOpen: false,
  printDeck: 'animals_verbs',
  printShowText: true,
  printShowJyut: false,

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

  /* Direction 1 Shared Clinical Teaching Controls */
  promptLevel: 0, // 0..3
  choicesRevealed: false,
  recStatus: 'idle', // 'idle' | 'recording' | 'ready' | 'playing' | 'denied'
  focusTrayOpen: false, // adult adjustment drawer state while Kid Focus Mode is ON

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
  whQuickFilter: 'all',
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
  seqActiveGrammarKey: null,
  seqGrammarShowAns: false,

  /* Module 5: Listen & Stick + Feature Riddles */
  listenSubMode: 'stick', // 'stick' | 'riddle'
  listenStickQueue: [],
  listenStickCurrent: null,
  listenPlaced: [],
  listenUsedTrayIdxs: [],
  listenSelectedTrayIdx: -1,
  listenWiggleTrayIdx: -1,
  listenWrongZoneId: '',
  listenMistakes: 0,
  listenCompleted: false,
  listenScoredThisTrial: false,
  riddleQueue: [],
  riddleCurrent: null,
  riddleCluesShown: 1,
  riddleChoices: [],
  listenWiggleId: null,

  /* Module 6: Story4 (時地人事故事屋) */
  story4SubMode: 'guided', // 'guided' | 'mix'
  story4Queue: [],
  story4Current: null,
  story4Step: 0,
  story4Selected: {},
  story4SlotChoices: {},
  story4MistakesOnStep: 0,
  story4HadMistakeInTrial: false,
  story4Completed: false,
  story4SpeakingSlot: -1,
  story4WiggleId: null,
  story4ScoredThisTrial: false,
  story4Mix: { when: 'morning', place: 'teahouse', who: 'cat', event: 'eat_dimsum', hideText: false },

  /* Module 7: Spot the Difference (動物找不同) */
  spotDiffQueue: [],
  spotDiffCurrent: null,
  spotDiffFoundIds: [],
  spotDiffLastFoundId: '',
  spotDiffRevealed: false,
  spotDiffMistakes: 0,
  spotDiffCompleted: false,
  spotDiffScoredThisTrial: false,
  spotDiffZoom: 1,
  spotDiffPanX: 0,
  spotDiffPanY: 0,
  spotDiffMissPos: null,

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

function resetTrialHelpers() {
  state.promptLevel = 0;
  state.choicesRevealed = false;
  RECORDER.reset();
  state.recStatus = 'idle';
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
    state.settings.activeWhTypes = ['who', 'what_doing', 'where', 'when'];
    state.settings.sequencingSteps = 3;
    state.settings.rate = 0.72;
  } else {
    state.settings.svoStructure = 'spvo';
    state.settings.activeClassifiers = ['隻', '條', '個', '本', '杯', '粒'];
    state.settings.activeWhTypes = ['who', 'what_doing', 'where', 'when', 'why', 'infer'];
    state.settings.sequencingSteps = 5;
    state.settings.rate = 0.92;
  }
  persistCloudConfig();
  if (state.screen === 'svo') setupSvoRound();
  if (state.screen === 'classifier') setupClfRound();
  if (state.screen === 'wh') setupWhRound();
  if (state.screen === 'sequencing') setupSeqRound();
  if (state.screen === 'listen') setupListenRound();
  state.story4Queue = [];
  if (state.screen === 'story4') setupStory4Round();
  state.spotDiffQueue = [];
  if (state.screen === 'spotdiff') setupSpotDiffRound();
  render();
}

function getSvoPromptText(structure) {
  if (structure === 'sv') return '睇吓圖片，邊個做緊咩呀？';
  if (structure === 's_desc') return '睇吓圖片，動物嘅感受點樣呀？';
  if (structure === 'when_svo') return '睇吓圖片，幾時會做呢件事呀？';
  if (structure === 'go_place_act') return '睇吓圖片，動物去邊度做咩活動呀？';
  if (structure === 'svo') return '睇吓圖片，一齊拼一句完整嘅句子啦！';
  return '睇吓圖片，一齊拼一句有地點嘅長句子啦！';
}

function setupSvoRound() {
  resetTrialHelpers();
  const structure = state.settings.svoStructure;
  if (structure === 'free') {
    state.freeAnimating = false;
    return;
  }
  const bank = structure === 'sv'
    ? SVO_LV1_ITEMS
    : (structure === 's_desc'
      ? SVO_DESC_ITEMS
      : (structure === 'when_svo'
        ? SVO_WHEN_ITEMS
        : (structure === 'go_place_act'
          ? SVO_GO_ITEMS
          : (structure === 'svo' ? SVO_LV2_ITEMS : SVO_LV3_ITEMS))));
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
  } else if (structure === 's_desc') {
    slotChoices.describe = shuffle([item.describe, ...pickDistractors(Object.keys(DESCRIBES), item.describe, numChoices - 1)]);
  } else if (structure === 'when_svo') {
    slotChoices.when = shuffle([item.when, ...pickDistractors(Object.keys(WHENS), item.when, numChoices - 1)]);
    slotChoices.verb = shuffle([item.verb, ...pickDistractors(Object.keys(VERBS), item.verb, numChoices - 1)]);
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
  resetTrialHelpers();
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
  resetTrialHelpers();
  const qFilter = state.whQuickFilter && state.whQuickFilter !== 'all' ? state.whQuickFilter : null;
  const types = qFilter
    ? [qFilter]
    : (state.settings.activeWhTypes.length >= 1 ? state.settings.activeWhTypes : ['who', 'what_doing', 'where']);
  const eligible = WH_ITEMS.filter((it) => types.includes(it.type));
  const key = types.join(',');
  if (!state.whQueue.length || state.whQueue._key !== key) {
    state.whQueue = shuffle(eligible.length ? eligible : WH_ITEMS);
    state.whQueue._key = key;
  }
  const item = state.whQueue.shift();
  const numChoices = state.settings.level === 1 ? 2 : (state.settings.level === 2 ? 3 : Math.min(4, item.distractors.length + 1));
  const targetId = getWhTargetId(item);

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
  resetTrialHelpers();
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
  const requestedLen = [2, 3, 4, 5].includes(state.settings.sequencingSteps) ? state.settings.sequencingSteps : 3;
  const effectiveLen = Math.min(requestedLen, story.steps.length);
  const indices = story.slices[effectiveLen] || story.slices[4] || [0, 1, 2];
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
  state.seqActiveGrammarKey = null;
  state.seqGrammarShowAns = false;

  if (state.settings.autoSpeak) {
    setTimeout(() => speakIfAuto(story.prompt), 220);
  }
}

function setupListenRound() {
  resetTrialHelpers();
  state.listenCompleted = false;
  state.listenScoredThisTrial = false;
  state.listenMistakes = 0;
  state.listenWiggleId = null;
  state.listenSelectedTrayIdx = -1;
  state.listenWiggleTrayIdx = -1;
  state.listenWrongZoneId = '';

  if (state.listenSubMode === 'riddle') {
    if (!state.riddleQueue.length) {
      state.riddleQueue = shuffle(RIDDLE_ITEMS);
    }
    const r = state.riddleQueue.shift();
    state.riddleCurrent = r;
    state.riddleCluesShown = 1;
    const count = state.settings.level === 1 ? 2 : (state.settings.level === 2 ? 3 : 4);
    state.riddleChoices = shuffle([r.targetId, ...r.distractors.slice(0, count - 1)]);
    if (state.settings.autoSpeak) {
      setTimeout(() => speakIfAuto(r.clues[0].text), 220);
    }
  } else {
    const lv = state.settings.level;
    const pool = LISTEN_STICK_ITEMS.filter((it) => it.level <= lv);
    const preferred = LISTEN_STICK_ITEMS.filter((it) => it.level === lv);
    const key = `lv${lv}`;
    if (!state.listenStickQueue.length || state.listenStickQueue._key !== key) {
      state.listenStickQueue = shuffle(preferred.length ? preferred : pool);
      state.listenStickQueue._key = key;
    }
    const item = state.listenStickQueue.shift();
    state.listenStickCurrent = item;
    state.listenPlaced = [];
    state.listenUsedTrayIdxs = [];
    if (state.settings.autoSpeak) {
      setTimeout(() => speakIfAuto(item.prompt), 220);
    }
  }
}

/* =========================================================================
   Module 6: 時地人事故事屋 (Story4) Helpers
   ========================================================================= */
function setupStory4Round(forcedId = null) {
  resetTrialHelpers();
  let item = forcedId ? STORY4_ITEMS.find((x) => x.id === forcedId) : null;
  if (!item) {
    const lv = state.settings.level;
    if (!state.story4Queue.length || state.story4Queue._lv !== lv) {
      const preferred = STORY4_ITEMS.filter((it) => it.level === lv);
      const rest = STORY4_ITEMS.filter((it) => it.level !== lv);
      state.story4Queue = [...shuffle(preferred), ...shuffle(rest)];
      state.story4Queue._lv = lv;
    }
    item = state.story4Queue.shift();
  }
  state.story4Current = item;
  state.story4Step = 0;
  state.story4Selected = {};
  state.story4MistakesOnStep = 0;
  state.story4HadMistakeInTrial = false;
  state.story4Completed = false;
  state.story4SpeakingSlot = -1;
  state.story4WiggleId = null;
  state.story4ScoredThisTrial = false;

  const numChoices = state.settings.level === 1 ? 2 : 3;
  state.story4SlotChoices = {
    when:  shuffle([item.when,  ...pickDistractors(Object.keys(STORY4_WHENS),  item.when,  numChoices - 1)]),
    place: shuffle([item.place, ...pickDistractors(Object.keys(STORY4_PLACES), item.place, numChoices - 1)]),
    who:   shuffle([item.who,   ...pickDistractors(Object.keys(ANIMALS),       item.who,   numChoices - 1)]),
    event: shuffle([item.event, ...pickDistractors(Object.keys(STORY4_EVENTS), item.event, numChoices - 1)])
  };

  if (state.story4SubMode === 'guided' && state.settings.autoSpeak) {
    setTimeout(() => speakIfAuto('睇吓張故事圖卡，搵出時、地、人、事啦！'), 220);
  }
}

function getStory4SlotWord(item, slotKey) {
  if (!item) return '';
  if (slotKey === 'when') return STORY4_WHENS[item.when]?.label || '';
  if (slotKey === 'place') return STORY4_PLACES[item.place]?.slotText || '';
  if (slotKey === 'who') return ANIMALS[item.who]?.name || '';
  if (slotKey === 'event') return STORY4_EVENTS[item.event]?.label || '';
  return '';
}

function replayStory4Sentence() {
  if (!state.story4Current) return;
  const item = state.story4Current;
  const chunks = [
    STORY4_WHENS[item.when].label,
    STORY4_PLACES[item.place].slotText,
    ANIMALS[item.who].name,
    STORY4_EVENTS[item.event].label
  ];
  AUDIO.speakSentenceSequence(
    chunks,
    item.sentence,
    state.settings.rate,
    (hi) => { state.story4SpeakingSlot = hi; render(); },
    () => { state.story4SpeakingSlot = -1; render(); }
  );
}

function handleStory4Choice(slotKey, pickedId, ev, originBtn) {
  SFX.unlockAudio();
  if (state.story4Completed || !state.story4Current) return;
  const currentSlot = STORY4_SLOTS[state.story4Step];
  if (!currentSlot || currentSlot.key !== slotKey) return;
  const originRect = originBtn ? originBtn.getBoundingClientRect() : null;
  const expected = state.story4Current[slotKey];

  if (pickedId === expected) {
    SFX.pop();
    state.story4Selected[slotKey] = pickedId;
    state.story4MistakesOnStep = 0;
    state.story4WiggleId = null;
    state.promptLevel = 0;
    if (ev && ev.clientX) spawnMiniBurst(ev.clientX, ev.clientY, ['#8B5CF6', '#FACC15', '#FFFFFF']);
    state.story4Step += 1;

    if (state.story4Step >= STORY4_SLOTS.length) {
      state.story4Completed = true;
      SFX.success();
      if (!state.settings.scoringBar && !state.story4ScoredThisTrial) {
        recordTrial('story4', state.story4HadMistakeInTrial ? 'prompt' : 'ind');
        state.story4ScoredThisTrial = true;
      }
      render();
      if (state.settings.autoSpeak) replayStory4Sentence();
      awardStar(originRect);
    } else {
      speakIfAuto(getStory4SlotWord(state.story4Current, slotKey));
      render();
    }
  } else {
    state.story4MistakesOnStep += 1;
    state.story4HadMistakeInTrial = true;
    state.story4WiggleId = `${slotKey}:${pickedId}`;
    SFX.gentleRetry();
    speakIfAuto('再睇清楚張圖卡，試多一次呀！');
    render();
    setTimeout(() => { state.story4WiggleId = null; render(); }, 520);
  }
}

/* =========================================================================
   Module 7: 動物找不同 (Spot the Difference) Helpers
   ========================================================================= */
let spotDiffMissTimer = null;

function setupSpotDiffRound(forcedId = null) {
  resetTrialHelpers();
  if (spotDiffMissTimer) { clearTimeout(spotDiffMissTimer); spotDiffMissTimer = null; }
  let item = forcedId ? SPOT_DIFF_ITEMS.find((x) => x.id === forcedId) : null;
  if (!item) {
    const lv = state.settings.level;
    if (!state.spotDiffQueue.length || state.spotDiffQueue._lv !== lv) {
      const preferred = SPOT_DIFF_ITEMS.filter((it) => it.level === lv);
      const rest = SPOT_DIFF_ITEMS.filter((it) => it.level !== lv);
      state.spotDiffQueue = [...shuffle(preferred), ...shuffle(rest)];
      state.spotDiffQueue._lv = lv;
    }
    item = state.spotDiffQueue.shift();
  }
  state.spotDiffCurrent = item;
  state.spotDiffFoundIds = [];
  state.spotDiffLastFoundId = '';
  state.spotDiffRevealed = false;
  state.spotDiffMistakes = 0;
  state.spotDiffCompleted = false;
  state.spotDiffScoredThisTrial = false;
  state.spotDiffZoom = 1;
  state.spotDiffPanX = 0;
  state.spotDiffPanY = 0;
  state.spotDiffMissPos = null;

  if (state.settings.autoSpeak) {
    setTimeout(() => speakIfAuto(item.prompt), 220);
  }
}

function clampSpotDiffPan(frameEl) {
  const z = state.spotDiffZoom || 1;
  if (z <= 1.01) {
    state.spotDiffPanX = 0;
    state.spotDiffPanY = 0;
    return;
  }
  const ref = frameEl || document.querySelector('.st-spotdiff-frame');
  const vw = ref ? (ref.clientWidth || 320) : 320;
  const vh = ref ? (ref.clientHeight || 240) : 240;
  const maxX = Math.max(0, (vw * (z - 1)) / 2);
  const maxY = Math.max(0, (vh * (z - 1)) / 2);
  state.spotDiffPanX = Math.min(maxX, Math.max(-maxX, state.spotDiffPanX));
  state.spotDiffPanY = Math.min(maxY, Math.max(-maxY, state.spotDiffPanY));
}

function applySpotDiffTransform(smooth = false) {
  const z = state.spotDiffZoom || 1;
  const px = state.spotDiffPanX || 0;
  const py = state.spotDiffPanY || 0;
  const tf = `translate3d(${px.toFixed(1)}px,${py.toFixed(1)}px,0) scale(${z.toFixed(3)})`;
  const tr = smooth ? 'transform 0.18s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
  document.querySelectorAll('.st-spotdiff-canvas').forEach((c) => {
    c.style.transition = tr;
    c.style.transform = tf;
  });
  document.querySelectorAll('.st-spotdiff-frame').forEach((f) => {
    f.classList.toggle('is-zoomed', z > 1.01);
  });
  const pctEl = document.getElementById('st-sd-zoom-pct');
  if (pctEl) pctEl.textContent = `${Math.round(z * 100)}%`;
  const outBtn = document.querySelector('[data-action="spotdiff-zoom-out"]');
  if (outBtn) outBtn.disabled = z <= 1.01;
  const inBtn = document.querySelector('[data-action="spotdiff-zoom-in"]');
  if (inBtn) inBtn.disabled = z >= 2.99;
}

function setSpotDiffZoom(nextZoom, smooth = true, frameEl = null) {
  state.spotDiffZoom = Math.min(3.0, Math.max(1.0, Number(nextZoom) || 1));
  clampSpotDiffPan(frameEl);
  applySpotDiffTransform(smooth);
}

function handleSpotDiffTap(frameEl, clientX, clientY) {
  SFX.unlockAudio();
  const item = state.spotDiffCurrent;
  if (!item || state.spotDiffCompleted) return;
  const canvasEl = frameEl.querySelector('.st-spotdiff-canvas');
  if (!canvasEl) return;
  const r = canvasEl.getBoundingClientRect();
  if (!r.width || !r.height) return;

  const pctX = ((clientX - r.left) / r.width) * 100;
  const pctY = ((clientY - r.top) / r.height) * 100;
  if (pctX < 0 || pctX > 100 || pctY < 0 || pctY > 100) return;

  const aspect = r.height / r.width;
  const paneKey = frameEl.dataset.spotdiffPane || 'a';

  const hit = item.diffs.find((d) => {
    if (state.spotDiffFoundIds.includes(d.id)) return false;
    const dx = pctX - d.x;
    const dy = (pctY - d.y) * aspect;
    return Math.hypot(dx, dy) <= d.r + 3.5;
  });

  if (hit) {
    if (spotDiffMissTimer) { clearTimeout(spotDiffMissTimer); spotDiffMissTimer = null; }
    state.spotDiffMissPos = null;
    state.spotDiffFoundIds = [...state.spotDiffFoundIds, hit.id];
    state.spotDiffLastFoundId = hit.id;
    state.spotDiffRevealed = false;
    state.promptLevel = 0;
    spawnMiniBurst(clientX, clientY, ['#22C55E', '#FACC15', '#FFFFFF']);

    if (state.spotDiffFoundIds.length >= item.diffs.length) {
      state.spotDiffCompleted = true;
      SFX.success();
      if (!state.settings.scoringBar && !state.spotDiffScoredThisTrial) {
        recordTrial('spotdiff', state.spotDiffMistakes > 0 ? 'prompt' : 'ind');
        state.spotDiffScoredThisTrial = true;
      }
      render();
      speakIfAuto(`好眼力呀！${item.diffs.length} 個唔同全部搵晒！${hit.sentence}`);
      awardStar(frameEl);
    } else {
      SFX.pop();
      if (state.settings.autoSpeak && !state.settings.expressiveMode) {
        speakIfAuto(hit.sentence);
      }
      render();
    }
  } else {
    // Check if tapping an already-found diff -> replay its sentence warmly
    const already = item.diffs.find((d) => {
      if (!state.spotDiffFoundIds.includes(d.id)) return false;
      const dx = pctX - d.x;
      const dy = (pctY - d.y) * aspect;
      return Math.hypot(dx, dy) <= d.r + 2.5;
    });
    if (already) {
      AUDIO.speak(already.sentence, state.settings.rate);
      return;
    }
    state.spotDiffMistakes += 1;
    SFX.gentleRetry();
    state.spotDiffMissPos = { pane: paneKey, x: pctX, y: pctY };
    if (spotDiffMissTimer) clearTimeout(spotDiffMissTimer);
    render();
    spotDiffMissTimer = setTimeout(() => {
      state.spotDiffMissPos = null;
      spotDiffMissTimer = null;
      if (state.screen === 'spotdiff') render();
    }, 620);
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
  RECORDER.reset();
  state.recStatus = 'idle';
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
  if (state.screen === 'listen') setupListenRound();
  if (state.screen === 'story4' && state.story4SubMode === 'guided') setupStory4Round();
  if (state.screen === 'spotdiff') setupSpotDiffRound();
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
  RECORDER.reset();
  ZOOM_VIEWER.close();
  state.recStatus = 'idle';
  state.focusTrayOpen = false;
  state.screen = screen;
  if (screen === 'svo') setupSvoRound();
  if (screen === 'classifier') setupClfRound();
  if (screen === 'wh') setupWhRound();
  if (screen === 'sequencing') setupSeqRound();
  if (screen === 'listen') setupListenRound();
  if (screen === 'story4' && state.story4SubMode === 'guided') setupStory4Round();
  if (screen === 'spotdiff') setupSpotDiffRound();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleClinicalPrompt() {
  SFX.unlockAudio();
  SFX.tap();
  state.promptLevel = state.promptLevel >= 3 ? 0 : state.promptLevel + 1;
  if (state.promptLevel >= 1) {
    // Flag trial as prompted for auto-scoring
    if (state.screen === 'svo') state.svoHadMistakeInTrial = true;
    if (state.screen === 'classifier') state.clfMistakes = Math.max(state.clfMistakes, 1);
    if (state.screen === 'wh') state.whMistakes = Math.max(state.whMistakes, 1);
    if (state.screen === 'sequencing') state.seqHadMistakeInTrial = true;
    if (state.screen === 'listen') state.listenMistakes = Math.max(state.listenMistakes, 1);
    if (state.screen === 'story4') state.story4HadMistakeInTrial = true;
    if (state.screen === 'spotdiff') state.spotDiffMistakes = Math.max(state.spotDiffMistakes, 1);
  }
  if (state.promptLevel === 1 && state.screen === 'spotdiff' && state.spotDiffCurrent) {
    const nextDiff = state.spotDiffCurrent.diffs.find((d) => !state.spotDiffFoundIds.includes(d.id));
    if (nextDiff?.regionHint) AUDIO.speak(nextDiff.regionHint, state.settings.rate);
  } else if (state.promptLevel === 2) {
    let spoken = '';
    if (state.screen === 'wh' && state.whCurrent) spoken = state.whCurrent.clueHint || '';
    if (state.screen === 'listen' && state.listenSubMode === 'stick' && state.listenStickCurrent) spoken = state.listenStickCurrent.clueHint || '';
    if (state.screen === 'listen' && state.listenSubMode === 'riddle' && state.riddleCurrent) {
      state.riddleCluesShown = Math.min(3, Math.max(state.riddleCluesShown, 2));
      spoken = state.riddleCurrent.clues[1]?.text || '';
    }
    if (state.screen === 'story4' && state.story4Current) {
      const slot = STORY4_SLOTS[state.story4Step];
      if (slot) spoken = state.story4Current.clues?.[slot.key] || '';
    }
    if (state.screen === 'spotdiff' && state.spotDiffCurrent) {
      const nextDiff = state.spotDiffCurrent.diffs.find((d) => !state.spotDiffFoundIds.includes(d.id));
      if (nextDiff) spoken = `${nextDiff.regionHint} ${nextDiff.clueHint}`;
    }
    if (spoken) AUDIO.speak(spoken, state.settings.rate);
  } else if (state.promptLevel === 3) {
    let spoken = '';
    if (state.screen === 'svo' && state.svoCurrent) spoken = getSvoSentenceParts(state.svoCurrent, state.settings.svoStructure).join('');
    if (state.screen === 'classifier' && state.clfCurrent) spoken = `${QTY_WORDS[state.clfCurrent.qty].word}${state.clfCurrent.item.classifier}${state.clfCurrent.item.name}`;
    if (state.screen === 'wh' && state.whCurrent) spoken = getWhModelParts(state.whCurrent).map((p) => p.text).join('');
    if (state.screen === 'sequencing' && state.seqCurrent) {
      const nextIdx = state.seqPlaced.findIndex((s) => s === null);
      if (nextIdx >= 0 && state.seqSteps[nextIdx]) spoken = state.seqSteps[nextIdx].caption;
    }
    if (state.screen === 'listen' && state.listenSubMode === 'riddle' && state.riddleCurrent) {
      state.riddleCluesShown = 3;
      spoken = state.riddleCurrent.definition;
    }
    if (state.screen === 'story4' && state.story4Current) {
      spoken = state.story4Current.sentence;
    }
    if (state.screen === 'spotdiff' && state.spotDiffCurrent) {
      const nextDiff = state.spotDiffCurrent.diffs.find((d) => !state.spotDiffFoundIds.includes(d.id));
      if (nextDiff) spoken = `睇吓閃緊嘅黃圈！${nextDiff.clueHint}`;
    }
    if (spoken) AUDIO.speak(spoken, state.settings.rate);
  }
  render();
}

function handleExpressivePass(originBtn) {
  SFX.unlockAudio();
  SFX.success();
  const rect = originBtn ? originBtn.getBoundingClientRect() : null;
  const mod = state.screen;
  if (mod === 'svo' && state.svoCurrent) {
    state.svoCompleted = true;
    const slotsDef = getSvoSlotsDef(state.settings.svoStructure);
    slotsDef.forEach((sl) => {
      if (sl.key === 'who') state.svoSelected.who = state.svoCurrent.animal;
      if (sl.key === 'where') state.svoSelected.where = state.svoCurrent.place;
      if (sl.key === 'goPlace') state.svoSelected.goPlace = state.svoCurrent.goPlace;
      if (sl.key === 'activity') state.svoSelected.activity = state.svoCurrent.activity;
      if (sl.key === 'describe') state.svoSelected.describe = state.svoCurrent.describe;
      if (sl.key === 'when') state.svoSelected.when = state.svoCurrent.when;
      if (sl.key === 'verb') state.svoSelected.verb = state.svoCurrent.verb;
      if (sl.key === 'object') state.svoSelected.object = state.svoCurrent.object;
    });
    if (!state.settings.scoringBar && !state.svoScoredThisTrial) { recordTrial('svo', state.promptLevel > 0 ? 'prompt' : 'ind'); state.svoScoredThisTrial = true; }
  } else if (mod === 'classifier' && state.clfCurrent) {
    state.clfCompleted = true;
    state.clfPicked = state.clfCurrent.item.classifier;
    if (!state.settings.scoringBar && !state.clfScoredThisTrial) { recordTrial('classifier', state.promptLevel > 0 ? 'prompt' : 'ind'); state.clfScoredThisTrial = true; }
  } else if (mod === 'wh' && state.whCurrent) {
    state.whCompleted = true;
    state.whPicked = getWhTargetId(state.whCurrent);
    if (!state.settings.scoringBar && !state.whScoredThisTrial) { recordTrial('wh', state.promptLevel > 0 ? 'prompt' : 'ind'); state.whScoredThisTrial = true; }
  } else if (mod === 'listen' && state.listenSubMode === 'riddle' && state.riddleCurrent) {
    state.listenCompleted = true;
    state.riddleCluesShown = 3;
    if (!state.settings.scoringBar && !state.listenScoredThisTrial) { recordTrial('listen', state.promptLevel > 0 ? 'prompt' : 'ind'); state.listenScoredThisTrial = true; }
  } else if (mod === 'story4' && state.story4SubMode === 'guided' && state.story4Current) {
    state.story4Completed = true;
    state.story4Step = STORY4_SLOTS.length;
    state.story4Selected = {
      when: state.story4Current.when,
      place: state.story4Current.place,
      who: state.story4Current.who,
      event: state.story4Current.event
    };
    if (!state.settings.scoringBar && !state.story4ScoredThisTrial) { recordTrial('story4', state.promptLevel > 0 ? 'prompt' : 'ind'); state.story4ScoredThisTrial = true; }
  } else {
    return;
  }
  render();
  awardStar(rect);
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
    describe: state.svoCurrent.describe,
    when: state.svoCurrent.when,
    verb: state.svoCurrent.verb,
    object: state.svoCurrent.object
  };
  const expected = targetMap[slotKey];
  let spoken = '';
  if (slotKey === 'who') spoken = ANIMALS[pickedId].name;
  else if (slotKey === 'where') spoken = PLACES[pickedId].slotText;
  else if (slotKey === 'goPlace') spoken = GO_PLACES[pickedId].slotText;
  else if (slotKey === 'activity') spoken = GO_ACTIVITIES[pickedId].label;
  else if (slotKey === 'describe') spoken = DESCRIBES[pickedId].label;
  else if (slotKey === 'when') spoken = WHENS[pickedId].label;
  else if (slotKey === 'verb') spoken = (structure === 'sv' || structure === 'when_svo') ? VERBS[pickedId].sv : VERBS[pickedId].svo;
  else if (slotKey === 'object') spoken = OBJECTS[pickedId].name;

  if (pickedId === expected) {
    SFX.tap();
    state.svoSelected[slotKey] = pickedId;
    state.svoStep += 1;
    state.svoMistakesOnStep = 0;
    state.promptLevel = 0;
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
  const targetId = getWhTargetId(item);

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
    state.promptLevel = 0;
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

function handleListenDrop(trayIdx, zoneId, pt, originRect) {
  SFX.unlockAudio();
  if (state.listenCompleted || !state.listenStickCurrent) return;
  if (state.listenUsedTrayIdxs.includes(trayIdx)) return;
  const item = state.listenStickCurrent;
  const tr = item.tray[trayIdx];
  if (!tr) return;

  const matchedTarget = item.targets.find((t) => {
    if (t.zoneId !== zoneId || t.itemId !== tr.itemId || t.kind !== tr.kind) return false;
    if (t.size && tr.size !== t.size) return false;
    const placedForTarget = state.listenPlaced.filter(
      (p) => p.zoneId === t.zoneId && p.itemId === t.itemId && (t.size ? p.size === t.size : true)
    ).length;
    return placedForTarget < t.qty;
  });

  state.listenSelectedTrayIdx = -1;

  if (matchedTarget) {
    SFX.tap();
    state.listenUsedTrayIdxs.push(trayIdx);
    state.listenPlaced.push({ kind: tr.kind, itemId: tr.itemId, zoneId, size: tr.size || '' });
    state.promptLevel = 0;
    state.listenWrongZoneId = '';
    if (pt && pt.clientX) spawnMiniBurst(pt.clientX, pt.clientY, ['#14B8A6', '#FACC15', '#FFFFFF']);

    const totalNeeded = item.targets.reduce((sum, t) => sum + t.qty, 0);
    if (state.listenPlaced.length >= totalNeeded) {
      state.listenCompleted = true;
      SFX.success();
      speakIfAuto('好叻呀！全部貼紙都擺啱晒！');
      if (!state.settings.scoringBar && !state.listenScoredThisTrial) {
        recordTrial('listen', state.listenMistakes > 0 ? 'prompt' : 'ind');
        state.listenScoredThisTrial = true;
      }
      render();
      awardStar(originRect);
    } else {
      speakIfAuto('擺啱喇！仲有一張貼紙呀！');
      render();
    }
  } else {
    state.listenMistakes += 1;
    state.listenWiggleTrayIdx = trayIdx;
    state.listenWrongZoneId = zoneId;
    SFX.gentleRetry();
    speakIfAuto('唔係呢度喎，再聽多次指令呀！');
    render();
    setTimeout(() => {
      state.listenWiggleTrayIdx = -1;
      state.listenWrongZoneId = '';
      render();
    }, 520);
  }
}

function handleRiddleChoice(choiceId, ev, originBtn) {
  SFX.unlockAudio();
  if (state.listenCompleted || !state.riddleCurrent) return;
  const originRect = originBtn ? originBtn.getBoundingClientRect() : null;
  const r = state.riddleCurrent;
  if (choiceId === r.targetId) {
    state.listenCompleted = true;
    state.riddleCluesShown = 3;
    state.listenWiggleId = null;
    SFX.success();
    if (ev && ev.clientX) spawnMiniBurst(ev.clientX, ev.clientY);
    speakIfAuto(`估啱喇！${r.definition}`);
    if (!state.settings.scoringBar && !state.listenScoredThisTrial) {
      recordTrial('listen', state.listenMistakes > 0 ? 'prompt' : 'ind');
      state.listenScoredThisTrial = true;
    }
    render();
    awardStar(originRect);
  } else {
    state.listenMistakes += 1;
    state.listenWiggleId = choiceId;
    SFX.gentleRetry();
    speakIfAuto('再聽清楚啲線索，試多一次呀！');
    render();
    setTimeout(() => { state.listenWiggleId = null; render(); }, 520);
  }
}

function handleClinicalScore(outcome) {
  SFX.unlockAudio();
  const mod = state.screen;
  if (!['svo', 'classifier', 'wh', 'sequencing', 'listen', 'story4', 'spotdiff'].includes(mod)) return;
  recordTrial(mod, outcome);
  if (outcome === 'ind') showToast('✅ 已記錄：獨立完成');
  else if (outcome === 'prompt') showToast('🟡 已記錄：提示後完成');
  else showToast('🔁 已記錄：需重試');
  SFX.tap();

  if (outcome === 'retry') {
    resetTrialHelpers();
    if (mod === 'svo') { state.svoStep = 0; state.svoSelected = {}; state.svoCompleted = false; state.svoMistakesOnStep = 0; }
    if (mod === 'classifier') { state.clfCompleted = false; state.clfPicked = null; state.clfMistakes = 0; }
    if (mod === 'wh') { state.whCompleted = false; state.whPicked = null; state.whMistakes = 0; }
    if (mod === 'sequencing') { state.seqPlaced = Array(state.seqSteps.length).fill(null); state.seqCompleted = false; state.seqMistakesOnSlot = 0; state.seqWrongSlotIdx = -1; }
    if (mod === 'listen') {
      state.listenCompleted = false;
      state.listenPlaced = [];
      state.listenUsedTrayIdxs = [];
      state.listenSelectedTrayIdx = -1;
      state.listenMistakes = 0;
    }
    if (mod === 'story4') {
      state.story4Step = 0;
      state.story4Selected = {};
      state.story4Completed = false;
      state.story4MistakesOnStep = 0;
    }
    if (mod === 'spotdiff') {
      state.spotDiffFoundIds = [];
      state.spotDiffLastFoundId = '';
      state.spotDiffRevealed = false;
      state.spotDiffCompleted = false;
      state.spotDiffMistakes = 0;
      state.spotDiffMissPos = null;
    }
  } else {
    if (mod === 'svo') { state.svoScoredThisTrial = true; setupSvoRound(); }
    if (mod === 'classifier') { state.clfScoredThisTrial = true; setupClfRound(); }
    if (mod === 'wh') { state.whScoredThisTrial = true; setupWhRound(); }
    if (mod === 'sequencing') { state.seqScoredThisTrial = true; setupSeqRound(); }
    if (mod === 'listen') { state.listenScoredThisTrial = true; setupListenRound(); }
    if (mod === 'story4') { state.story4ScoredThisTrial = true; setupStory4Round(); }
    if (mod === 'spotdiff') { state.spotDiffScoredThisTrial = true; setupSpotDiffRound(); }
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
  root.classList.toggle('kid-focus', !!state.settings.kidFocusMode);

  if (state.screen === 'svo' && state.settings.svoStructure !== 'free' && !state.svoCurrent) setupSvoRound();
  if (state.screen === 'classifier' && !state.clfCurrent) setupClfRound();
  if (state.screen === 'wh' && !state.whCurrent) setupWhRound();
  if (state.screen === 'sequencing' && !state.seqCurrent) setupSeqRound();
  if (state.screen === 'listen') {
    if (state.listenSubMode === 'stick' && !state.listenStickCurrent) setupListenRound();
    if (state.listenSubMode === 'riddle' && !state.riddleCurrent) setupListenRound();
  }
  if (state.screen === 'story4' && state.story4SubMode === 'guided' && !state.story4Current) setupStory4Round();
  if (state.screen === 'spotdiff' && !state.spotDiffCurrent) setupSpotDiffRound();

  let main = '';
  if (state.screen === 'home') main = renderHome(state);
  else if (state.screen === 'svo') main = renderSvo(state, renderTextLabel);
  else if (state.screen === 'classifier') main = renderClassifier(state);
  else if (state.screen === 'wh') main = renderWh(state, renderTextLabel);
  else if (state.screen === 'sequencing') main = renderSequencing(state, renderTextLabel);
  else if (state.screen === 'listen') main = renderListen(state, renderTextLabel);
  else if (state.screen === 'story4') main = renderStory4(state, renderTextLabel);
  else if (state.screen === 'spotdiff') main = renderSpotDiff(state);

  const activeZoomOverlay = root.querySelector('.st-zoom-overlay');
  root.innerHTML = `
    ${renderTopBar(state)}
    <main class="flex-1 flex flex-col">${main}</main>
    ${state.toastText ? `<div class="st-toast">${state.toastText}</div>` : ''}
    ${renderRewardModal(state)}
    ${renderConsoleModal(state)}
    ${renderPrintModal(state)}
  `;
  if (activeZoomOverlay) root.appendChild(activeZoomOverlay);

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
   Module 4 & Module 5 Pointer Events Drag-and-Drop Controllers
   ========================================================================= */
const seqDrag = {
  pointerId: null, cardEl: null, stepId: null,
  startX: 0, startY: 0, offsetX: 0, offsetY: 0, width: 0,
  moved: false, ghostEl: null, hoverSlotIdx: -1, hoverRect: null
};
let suppressNextSeqClick = false;

const listenDrag = {
  pointerId: null, cardEl: null, trayIdx: -1,
  startX: 0, startY: 0,
  moved: false, ghostEl: null, hoverZoneId: '', hoverRect: null
};
let suppressNextListenClick = false;

function clearDropHover() {
  document.querySelectorAll('.st-seq-slot.drop-hover').forEach((el) => el.classList.remove('drop-hover'));
  seqDrag.hoverSlotIdx = -1;
  seqDrag.hoverRect = null;
}

function clearListenHover() {
  document.querySelectorAll('.st-listen-zone.drop-hover').forEach((el) => el.classList.remove('drop-hover'));
  listenDrag.hoverZoneId = '';
  listenDrag.hoverRect = null;
}

function findDropSlot(clientX, clientY) {
  const slots = Array.from(document.querySelectorAll('.st-seq-slot[data-slot-idx]:not(.filled)'));
  const margin = 16;
  let best = null;
  let bestDist = Infinity;
  for (const el of slots) {
    const r = el.getBoundingClientRect();
    if (clientX >= r.left - margin && clientX <= r.right + margin && clientY >= r.top - margin && clientY <= r.bottom + margin) {
      const dist = Math.hypot(clientX - (r.left + r.width / 2), clientY - (r.top + r.height / 2));
      if (dist < bestDist) { bestDist = dist; best = { el, idx: Number(el.dataset.slotIdx), rect: r }; }
    }
  }
  return best;
}

function findListenZone(clientX, clientY) {
  const zones = Array.from(document.querySelectorAll('.st-listen-zone[data-listen-zone-id]'));
  const margin = 14;
  let best = null;
  let bestDist = Infinity;
  for (const el of zones) {
    const r = el.getBoundingClientRect();
    if (clientX >= r.left - margin && clientX <= r.right + margin && clientY >= r.top - margin && clientY <= r.bottom + margin) {
      const dist = Math.hypot(clientX - (r.left + r.width / 2), clientY - (r.top + r.height / 2));
      if (dist < bestDist) { bestDist = dist; best = { el, id: el.dataset.listenZoneId, rect: r }; }
    }
  }
  return best;
}

function cleanupSeqDrag() {
  clearDropHover();
  if (seqDrag.ghostEl) { seqDrag.ghostEl.remove(); seqDrag.ghostEl = null; }
  if (seqDrag.cardEl) { seqDrag.cardEl.classList.remove('is-dragging-source'); seqDrag.cardEl = null; }
  seqDrag.pointerId = null;
  seqDrag.stepId = null;
  seqDrag.moved = false;
}

function cleanupListenDrag() {
  clearListenHover();
  if (listenDrag.ghostEl) { listenDrag.ghostEl.remove(); listenDrag.ghostEl = null; }
  if (listenDrag.cardEl) { listenDrag.cardEl.classList.remove('is-dragging-source'); listenDrag.cardEl = null; }
  listenDrag.pointerId = null;
  listenDrag.trayIdx = -1;
  listenDrag.moved = false;
}

const sdCtrl = {
  pointers: new Map(), // pointerId -> { x, y }
  frameEl: null,
  startX: 0, startY: 0,
  startPanX: 0, startPanY: 0,
  moved: false,
  pinchStartDist: 0,
  pinchStartZoom: 1,
  pinching: false
};

function clearSpotDiffPointers() {
  sdCtrl.pointers.clear();
  sdCtrl.frameEl = null;
  sdCtrl.moved = false;
  sdCtrl.pinching = false;
}

function getSdPinchDist() {
  const pts = Array.from(sdCtrl.pointers.values());
  if (pts.length < 2) return 0;
  return Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
}

const appRoot = document.getElementById('app');

appRoot.addEventListener('wheel', (e) => {
  if (state.screen !== 'spotdiff' || state.consoleOpen || state.rewardOpen || state.printOpen || ZOOM_VIEWER.isOpen()) return;
  const frame = e.target.closest('.st-spotdiff-frame');
  if (!frame) return;
  e.preventDefault();
  const delta = e.deltaY < 0 ? 0.25 : -0.25;
  setSpotDiffZoom((state.spotDiffZoom || 1) + delta, false, frame);
}, { passive: false });

appRoot.addEventListener('pointerdown', (e) => {
  if (state.consoleOpen || state.rewardOpen || state.printOpen || ZOOM_VIEWER.isOpen()) return;
  if (e.pointerType === 'mouse' && e.button !== 0) return;

  if (state.screen === 'spotdiff') {
    if (e.target.closest('[data-no-drag]')) return;
    const frame = e.target.closest('.st-spotdiff-frame');
    if (!frame) return;
    sdCtrl.frameEl = frame;
    sdCtrl.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (sdCtrl.pointers.size === 2) {
      sdCtrl.pinching = true;
      sdCtrl.moved = true;
      sdCtrl.pinchStartDist = Math.max(10, getSdPinchDist());
      sdCtrl.pinchStartZoom = state.spotDiffZoom || 1;
    } else if (sdCtrl.pointers.size === 1) {
      sdCtrl.pinching = false;
      sdCtrl.moved = false;
      sdCtrl.startX = e.clientX;
      sdCtrl.startY = e.clientY;
      sdCtrl.startPanX = state.spotDiffPanX || 0;
      sdCtrl.startPanY = state.spotDiffPanY || 0;
    }
    return;
  }

  if (state.screen === 'sequencing' && !state.seqCompleted) {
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
    seqDrag.moved = false;
    return;
  }

  if (state.screen === 'listen' && state.listenSubMode === 'stick' && !state.listenCompleted) {
    const sticker = e.target.closest('[data-listen-drag-idx]');
    if (!sticker) return;
    listenDrag.pointerId = e.pointerId;
    listenDrag.cardEl = sticker;
    listenDrag.trayIdx = Number(sticker.dataset.listenDragIdx);
    listenDrag.startX = e.clientX;
    listenDrag.startY = e.clientY;
    listenDrag.moved = false;
  }
});

window.addEventListener('pointermove', (e) => {
  if (sdCtrl.pointers.has(e.pointerId)) {
    sdCtrl.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (sdCtrl.pointers.size >= 2 && sdCtrl.pinching) {
      e.preventDefault();
      const d = getSdPinchDist();
      if (d > 5) {
        setSpotDiffZoom(sdCtrl.pinchStartZoom * (d / sdCtrl.pinchStartDist), false, sdCtrl.frameEl);
      }
      return;
    }
    if (sdCtrl.pointers.size === 1) {
      const dx = e.clientX - sdCtrl.startX;
      const dy = e.clientY - sdCtrl.startY;
      if (!sdCtrl.moved && Math.hypot(dx, dy) >= 8) {
        sdCtrl.moved = true;
      }
      if (sdCtrl.moved && (state.spotDiffZoom || 1) > 1.01) {
        e.preventDefault();
        state.spotDiffPanX = sdCtrl.startPanX + dx;
        state.spotDiffPanY = sdCtrl.startPanY + dy;
        clampSpotDiffPan(sdCtrl.frameEl);
        applySpotDiffTransform(false);
      }
    }
    return;
  }

  if (seqDrag.cardEl && e.pointerId === seqDrag.pointerId) {
    if (!seqDrag.moved && Math.hypot(e.clientX - seqDrag.startX, e.clientY - seqDrag.startY) > 8) {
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
    } else clearDropHover();
    return;
  }

  if (listenDrag.cardEl && e.pointerId === listenDrag.pointerId) {
    if (!listenDrag.moved && Math.hypot(e.clientX - listenDrag.startX, e.clientY - listenDrag.startY) > 8) {
      listenDrag.moved = true;
      const img = listenDrag.cardEl.querySelector('img');
      const ghost = document.createElement('div');
      ghost.className = 'st-listen-drag-ghost';
      if (img) {
        const clone = img.cloneNode(true);
        clone.className = 'w-20 h-20 object-contain st-sticker-img';
        ghost.appendChild(clone);
      }
      ghost.style.left = `${e.clientX - 40}px`;
      ghost.style.top = `${e.clientY - 40}px`;
      document.body.appendChild(ghost);
      listenDrag.ghostEl = ghost;
      listenDrag.cardEl.classList.add('is-dragging-source');
    }
    if (!listenDrag.moved) return;
    e.preventDefault();
    if (listenDrag.ghostEl) {
      listenDrag.ghostEl.style.left = `${e.clientX - 40}px`;
      listenDrag.ghostEl.style.top = `${e.clientY - 40}px`;
    }
    const hit = findListenZone(e.clientX, e.clientY);
    if (hit) {
      if (listenDrag.hoverZoneId !== hit.id) {
        clearListenHover();
        hit.el.classList.add('drop-hover');
        listenDrag.hoverZoneId = hit.id;
        listenDrag.hoverRect = hit.rect;
      }
    } else clearListenHover();
  }
}, { passive: false });

function finishAnyDrag(e, cancelled = false) {
  if (sdCtrl.pointers.has(e.pointerId)) {
    const wasSingle = sdCtrl.pointers.size === 1 && !sdCtrl.pinching;
    const wasTap = wasSingle && !sdCtrl.moved && !cancelled;
    const frameEl = sdCtrl.frameEl;
    sdCtrl.pointers.delete(e.pointerId);
    if (sdCtrl.pointers.size < 2) sdCtrl.pinching = false;
    if (sdCtrl.pointers.size === 1) {
      const rem = Array.from(sdCtrl.pointers.values())[0];
      sdCtrl.startX = rem.x;
      sdCtrl.startY = rem.y;
      sdCtrl.startPanX = state.spotDiffPanX || 0;
      sdCtrl.startPanY = state.spotDiffPanY || 0;
    } else if (sdCtrl.pointers.size === 0) {
      clearSpotDiffPointers();
      if (wasTap && frameEl) {
        handleSpotDiffTap(frameEl, e.clientX, e.clientY);
      }
    }
    return;
  }

  if (seqDrag.cardEl && e.pointerId === seqDrag.pointerId) {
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
    return;
  }
  if (listenDrag.cardEl && e.pointerId === listenDrag.pointerId) {
    const wasMoved = listenDrag.moved;
    const trayIdx = listenDrag.trayIdx;
    const zoneId = listenDrag.hoverZoneId;
    const dropRect = listenDrag.hoverRect;
    cleanupListenDrag();
    if (wasMoved) {
      suppressNextListenClick = true;
      setTimeout(() => { suppressNextListenClick = false; }, 120);
      if (!cancelled && zoneId && trayIdx >= 0) {
        handleListenDrop(trayIdx, zoneId, { clientX: e.clientX, clientY: e.clientY }, dropRect);
      }
    }
  }
}

window.addEventListener('pointerup', (e) => finishAnyDrag(e, false));
window.addEventListener('pointercancel', (e) => finishAnyDrag(e, true));

appRoot.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const act = btn.dataset.action;

  if (act === 'go-home') return navigateTo('home');
  if (act === 'nav') return navigateTo(btn.dataset.screen);

  if (act === 'cycle-text-mode') {
    SFX.tap();
    const order = ['none', 'text', 'jyutping'];
    const next = order[(order.indexOf(state.settings.textMode) + 1) % order.length];
    state.settings.textMode = next;
    persistCloudConfig();
    showToast(next === 'none' ? '🖼️ 已切換：純圖卡模式' : (next === 'text' ? '字 已切換：圖卡＋繁體字' : '拼 已切換：圖卡＋字＋粵拼'), 1200);
    return;
  }

  /* Direction 1 Shared Clinical Actions */
  if (act === 'toggle-expressive') {
    SFX.tap();
    state.settings.expressiveMode = !state.settings.expressiveMode;
    state.choicesRevealed = false;
    persistCloudConfig();
    return render();
  }
  if (act === 'toggle-fade-colors') {
    SFX.tap();
    state.settings.fadeColors = !state.settings.fadeColors;
    persistCloudConfig();
    return render();
  }
  if (act === 'toggle-kid-focus') {
    SFX.tap();
    state.settings.kidFocusMode = !state.settings.kidFocusMode;
    state.focusTrayOpen = false;
    persistCloudConfig();
    showToast(state.settings.kidFocusMode ? '🎯 已開啟：小朋友專注模式' : '⚙️ 已切換：完整控制列模式', 1300);
    return;
  }
  if (act === 'toggle-focus-tray') {
    SFX.tap();
    state.focusTrayOpen = !state.focusTrayOpen;
    return render();
  }
  if (act === 'clinical-prompt') return handleClinicalPrompt();
  if (act === 'reveal-choices') { SFX.tap(); state.choicesRevealed = true; return render(); }
  if (act === 'expressive-pass') return handleExpressivePass(btn);

  if (act === 'rec-start') {
    SFX.unlockAudio();
    AUDIO.cancel();
    RECORDER.start((st) => { state.recStatus = st; render(); });
    return;
  }
  if (act === 'rec-stop') { RECORDER.stop(); return; }
  if (act === 'rec-play') { AUDIO.cancel(); RECORDER.play((st) => { state.recStatus = st; render(); }); return; }

  /* Home Greeting */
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

  /* Module 1: SVO */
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
  if (act === 'free-toggle-place') { SFX.tap(); state.freeSelection.usePlace = !state.freeSelection.usePlace; return render(); }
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

  /* Module 2: Classifier */
  if (act === 'clf-choice') return handleClfChoice(btn.dataset.cls, e, btn);
  if (act === 'clf-replay-q' && state.clfCurrent) return AUDIO.speak(`我想買${QTY_WORDS[state.clfCurrent.qty].word}咩${state.clfCurrent.item.name}呀？`, state.settings.rate);
  if (act === 'clf-replay-ans' && state.clfCurrent) return AUDIO.speak(`${QTY_WORDS[state.clfCurrent.qty].word}${state.clfCurrent.item.classifier}${state.clfCurrent.item.name}！`, state.settings.rate);
  if (act === 'clf-next') { SFX.tap(); setupClfRound(); return render(); }

  /* Module 3: Wh-Questions */
  if (act === 'wh-choice') return handleWhChoice(btn.dataset.id, e, btn);
  if (act === 'wh-quick-filter') {
    SFX.tap();
    AUDIO.cancel();
    state.whQuickFilter = btn.dataset.type;
    state.whQueue = [];
    setupWhRound();
    return render();
  }
  if (act === 'wh-replay-q' && state.whCurrent) return AUDIO.speak(state.whCurrent.prompt, state.settings.rate);
  if (act === 'wh-replay-ans' && state.whCurrent) return AUDIO.speak(`${getWhModelParts(state.whCurrent).map((p) => p.text).join('')}！`, state.settings.rate);
  if (act === 'wh-next') { SFX.tap(); setupWhRound(); return render(); }

  /* Module 4: Sequencing & Story Grammar */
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
  if (act === 'seq-pick-story') { SFX.tap(); AUDIO.cancel(); setupSeqRound(btn.dataset.id); return render(); }
  if (act === 'set-seq-cat') {
    SFX.tap();
    AUDIO.cancel();
    state.settings.seqCategory = btn.dataset.cat === 'story' ? 'story' : 'routine';
    state.seqQueue = [];
    persistCloudConfig();
    setupSeqRound();
    return render();
  }
  if (act === 'seq-grammar') {
    SFX.tap();
    const key = btn.dataset.key;
    state.seqActiveGrammarKey = key;
    state.seqGrammarShowAns = false;
    const g = (state.seqCurrent?.storyGrammar || []).find((x) => x.key === key);
    if (g) AUDIO.speak(g.q, state.settings.rate);
    return render();
  }
  if (act === 'seq-grammar-speak') {
    const g = (state.seqCurrent?.storyGrammar || []).find((x) => x.key === state.seqActiveGrammarKey);
    if (g) AUDIO.speak(g.q, state.settings.rate);
    return;
  }
  if (act === 'seq-grammar-reveal') {
    SFX.tap();
    state.seqGrammarShowAns = true;
    const g = (state.seqCurrent?.storyGrammar || []).find((x) => x.key === state.seqActiveGrammarKey);
    if (g) AUDIO.speak(g.a, state.settings.rate);
    return render();
  }
  if (act === 'seq-replay-q' && state.seqCurrent) return AUDIO.speak(state.seqCurrent.prompt, state.settings.rate);
  if (act === 'seq-replay-story') return replaySeqNarration();
  if (act === 'seq-next') { SFX.tap(); AUDIO.cancel(); setupSeqRound(); return render(); }

  /* Module 5: Listen & Stick + Feature Riddles */
  if (act === 'listen-submode') {
    SFX.tap();
    AUDIO.cancel();
    state.listenSubMode = btn.dataset.mode === 'riddle' ? 'riddle' : 'stick';
    setupListenRound();
    return render();
  }
  if (act === 'listen-replay-q') {
    SFX.unlockAudio();
    if (state.listenSubMode === 'stick' && state.listenStickCurrent) {
      return AUDIO.speak(state.listenStickCurrent.prompt, state.settings.rate);
    }
    if (state.listenSubMode === 'riddle' && state.riddleCurrent) {
      const unlocked = state.riddleCurrent.clues.slice(0, state.riddleCluesShown).map((c) => c.text).join(' ');
      return AUDIO.speak(unlocked, state.settings.rate);
    }
    return;
  }
  if (act === 'listen-replay-ans' && state.riddleCurrent) {
    return AUDIO.speak(state.riddleCurrent.definition, state.settings.rate);
  }
  if (act === 'listen-tray-tap') {
    if (suppressNextListenClick) return;
    SFX.tap();
    const idx = Number(btn.dataset.idx);
    state.listenSelectedTrayIdx = state.listenSelectedTrayIdx === idx ? -1 : idx;
    return render();
  }
  if (act === 'listen-zone-tap') {
    if (state.listenSelectedTrayIdx < 0) return;
    const rect = btn.getBoundingClientRect();
    handleListenDrop(state.listenSelectedTrayIdx, btn.dataset.zone, { clientX: e.clientX, clientY: e.clientY }, rect);
    return;
  }
  if (act === 'riddle-next-clue' && state.riddleCurrent) {
    SFX.tap();
    if (state.riddleCluesShown < 3) {
      state.riddleCluesShown += 1;
      const clue = state.riddleCurrent.clues[state.riddleCluesShown - 1];
      if (clue) AUDIO.speak(clue.text, state.settings.rate);
    }
    return render();
  }
  if (act === 'riddle-speak-clue' && state.riddleCurrent) {
    const clue = state.riddleCurrent.clues[Number(btn.dataset.idx)];
    if (clue) AUDIO.speak(clue.text, state.settings.rate);
    return;
  }
  if (act === 'riddle-choice') return handleRiddleChoice(btn.dataset.id, e, btn);
  if (act === 'listen-next') { SFX.tap(); AUDIO.cancel(); setupListenRound(); return render(); }

  /* Module 6: Story4 (時地人事故事屋) */
  if (act === 'story4-submode') {
    SFX.tap();
    AUDIO.cancel();
    RECORDER.reset();
    state.recStatus = 'idle';
    state.story4SubMode = btn.dataset.mode === 'mix' ? 'mix' : 'guided';
    if (state.story4SubMode === 'guided' && !state.story4Current) setupStory4Round();
    return render();
  }
  if (act === 'story4-pick') {
    SFX.tap();
    AUDIO.cancel();
    state.focusTrayOpen = false;
    setupStory4Round(btn.dataset.id);
    return render();
  }
  if (act === 'story4-choice') return handleStory4Choice(btn.dataset.slot, btn.dataset.id, e, btn);
  if (act === 'story4-speak-slot' && state.story4Current) {
    SFX.unlockAudio();
    const slot = STORY4_SLOTS[Number(btn.dataset.idx)];
    if (slot) {
      AUDIO.speak(getStory4SlotWord(state.story4Current, slot.key), state.settings.rate);
    }
    return;
  }
  if (act === 'story4-replay-q' && state.story4Current) {
    SFX.unlockAudio();
    const slot = STORY4_SLOTS[state.story4Step];
    const spoken = slot && !state.story4Completed
      ? (state.story4Current.clues?.[slot.key] || `請搵出${slot.label}`)
      : state.story4Current.sentence;
    return AUDIO.speak(spoken, state.settings.rate);
  }
  if (act === 'story4-replay') { SFX.unlockAudio(); return replayStory4Sentence(); }
  if (act === 'story4-next') { SFX.tap(); AUDIO.cancel(); setupStory4Round(); return render(); }
  if (act === 'story4-mix-cycle') {
    SFX.unlockAudio();
    SFX.tap();
    const part = btn.dataset.part;
    const maps = {
      when: Object.keys(STORY4_WHENS),
      place: Object.keys(STORY4_PLACES),
      who: Object.keys(ANIMALS),
      event: Object.keys(STORY4_EVENTS)
    };
    const keys = maps[part];
    if (keys && keys.length) {
      const curIdx = keys.indexOf(state.story4Mix[part]);
      const nextKey = keys[(curIdx + 1) % keys.length];
      state.story4Mix[part] = nextKey;
      const word = part === 'when'
        ? STORY4_WHENS[nextKey].label
        : (part === 'place' ? STORY4_PLACES[nextKey].slotText : (part === 'who' ? ANIMALS[nextKey].name : STORY4_EVENTS[nextKey].label));
      speakIfAuto(word);
    }
    return render();
  }
  if (act === 'story4-mix-random') {
    SFX.unlockAudio();
    SFX.pop();
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    state.story4Mix.when = pick(Object.keys(STORY4_WHENS));
    state.story4Mix.place = pick(Object.keys(STORY4_PLACES));
    state.story4Mix.who = pick(Object.keys(ANIMALS));
    state.story4Mix.event = pick(Object.keys(STORY4_EVENTS));
    speakIfAuto(getStory4MixSentence(state.story4Mix));
    return render();
  }
  if (act === 'story4-mix-speak') {
    SFX.unlockAudio();
    return AUDIO.speak(getStory4MixSentence(state.story4Mix), state.settings.rate);
  }
  if (act === 'story4-mix-toggle-text') {
    SFX.tap();
    state.story4Mix.hideText = !state.story4Mix.hideText;
    return render();
  }

  /* Universal Zoom Lightbox Trigger */
  if (act === 'zoom-open') {
    e.stopPropagation();
    SFX.unlockAudio();
    SFX.tap();
    const title = btn.dataset.title || '放大細睇圖卡';
    if (btn.dataset.src) {
      ZOOM_VIEWER.open({ title, src: btn.dataset.src });
    } else {
      const stage = btn.closest('.st-stage');
      const inner = stage ? stage.querySelector('.st-scene-composer, .st-listen-stage, .st-story4-mix-stage') : null;
      if (inner) {
        const clone = inner.cloneNode(true);
        clone.querySelectorAll('.st-zoom-fab').forEach((n) => n.remove());
        ZOOM_VIEWER.open({ title, stageHtml: clone.outerHTML });
      }
    }
    return;
  }

  /* Module 7: Spot the Difference (動物找不同) */
  if (act === 'spotdiff-pick') {
    SFX.tap();
    AUDIO.cancel();
    state.focusTrayOpen = false;
    setupSpotDiffRound(btn.dataset.id);
    return render();
  }
  if (act === 'spotdiff-zoom-in') {
    SFX.tap();
    setSpotDiffZoom((state.spotDiffZoom || 1) + 0.5, true);
    return;
  }
  if (act === 'spotdiff-zoom-out') {
    SFX.tap();
    setSpotDiffZoom((state.spotDiffZoom || 1) - 0.5, true);
    return;
  }
  if (act === 'spotdiff-zoom-reset') {
    SFX.tap();
    state.spotDiffPanX = 0;
    state.spotDiffPanY = 0;
    setSpotDiffZoom(1, true);
    return;
  }
  if (act === 'spotdiff-replay-q' && state.spotDiffCurrent) {
    SFX.unlockAudio();
    const rem = state.spotDiffCurrent.diffs.find((d) => !state.spotDiffFoundIds.includes(d.id));
    const spoken = state.promptLevel >= 2 && rem
      ? `${rem.regionHint} ${rem.clueHint}`
      : (state.promptLevel === 1 && rem ? rem.regionHint : state.spotDiffCurrent.prompt);
    return AUDIO.speak(spoken, state.settings.rate);
  }
  if (act === 'spotdiff-speak-diff' && state.spotDiffCurrent) {
    SFX.unlockAudio();
    const d = state.spotDiffCurrent.diffs.find((x) => x.id === btn.dataset.id);
    if (d) AUDIO.speak(d.sentence, state.settings.rate);
    return;
  }
  if (act === 'spotdiff-speak-all' && state.spotDiffCurrent) {
    SFX.unlockAudio();
    const all = state.spotDiffCurrent.diffs.map((d, i) => `第${i + 1}個：${d.sentence}`).join(' ');
    return AUDIO.speak(all, state.settings.rate);
  }
  if (act === 'spotdiff-reveal-diff') {
    SFX.tap();
    state.spotDiffRevealed = true;
    const d = state.spotDiffCurrent?.diffs.find((x) => x.id === state.spotDiffLastFoundId);
    if (d) speakIfAuto(d.sentence);
    return render();
  }
  if (act === 'spotdiff-next') {
    SFX.tap();
    AUDIO.cancel();
    setupSpotDiffRound();
    return render();
  }

  /* Therapist Scoring */
  if (act === 'score') return handleClinicalScore(btn.dataset.outcome);

  /* Reward Party */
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
    deleteSessionRecord(btn.dataset.id).then(() => {
      showToast('已刪除該筆記錄');
    }).catch((err) => {
      state.cloudError = friendlyCloudError(err);
      render();
    });
    return;
  }

  /* A4 Printable Cards Modal */
  if (act === 'open-print') { SFX.tap(); state.consoleOpen = false; state.printOpen = true; return render(); }
  if (act === 'print-close') { SFX.tap(); state.printOpen = false; return render(); }
  if (act === 'print-deck') { SFX.tap(); state.printDeck = btn.dataset.deck; return render(); }
  if (act === 'print-toggle-text') { SFX.tap(); state.printShowText = !state.printShowText; return render(); }
  if (act === 'print-toggle-jyut') { SFX.tap(); state.printShowJyut = !state.printShowJyut; return render(); }
  if (act === 'print-now') { window.print(); return; }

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
      sequencingSteps: [2, 3, 4, 5].includes(data.sequencingSteps) ? data.sequencingSteps : state.settings.sequencingSteps,
      autoSpeak: typeof data.autoSpeak === 'boolean' ? data.autoSpeak : state.settings.autoSpeak,
      expressiveMode: typeof data.expressiveMode === 'boolean' ? data.expressiveMode : state.settings.expressiveMode,
      fadeColors: typeof data.fadeColors === 'boolean' ? data.fadeColors : state.settings.fadeColors,
      kidFocusMode: typeof data.kidFocusMode === 'boolean' ? data.kidFocusMode : state.settings.kidFocusMode,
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
