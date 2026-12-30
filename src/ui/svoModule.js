import { ANIMALS, ANIMAL_LIST, VERBS, OBJECTS, PLACES, GO_PLACES, GO_ACTIVITIES, DESCRIBES, WHENS } from '../data/lexicon.js';
import { SVO_PATTERNS } from '../data/svoItems.js';
import {
  renderAnimalImg,
  renderObjectImg,
  renderVerbImg,
  renderIconImg,
  renderPlaceCard,
  renderSpatialBadge,
  renderScene,
  renderSpeakerSvg
} from '../engine/art.js';
import { renderScoringBar } from './topBar.js';
import {
  renderClinicalToolbar,
  renderFocusAdjustButton,
  renderFocusDrawer,
  renderPromptBanner,
  renderExpressiveCover,
  renderRecorderWidget,
  renderZoomTriggerBtn
} from './clinicalWidgets.js';

export function getSvoSlotsDef(structure) {
  if (structure === 'sv') {
    return [
      { key: 'who', label: '邊個', roleClass: 'cs-who' },
      { key: 'verb', label: '做緊咩', roleClass: 'cs-verb' }
    ];
  }
  if (structure === 's_desc') {
    return [
      { key: 'who', label: '邊個', roleClass: 'cs-who' },
      { key: 'describe', label: '感受／點樣', roleClass: 'cs-describe' }
    ];
  }
  if (structure === 'when_svo') {
    return [
      { key: 'when', label: '幾時', roleClass: 'cs-when' },
      { key: 'who', label: '邊個', roleClass: 'cs-who' },
      { key: 'verb', label: '做緊咩', roleClass: 'cs-verb' }
    ];
  }
  if (structure === 'go_place_act') {
    return [
      { key: 'who', label: '邊個', roleClass: 'cs-who' },
      { key: 'goPlace', label: '去邊度', roleClass: 'cs-where' },
      { key: 'activity', label: '做咩活動', roleClass: 'cs-verb' }
    ];
  }
  if (structure === 'svo') {
    return [
      { key: 'who', label: '邊個', roleClass: 'cs-who' },
      { key: 'verb', label: '做緊咩', roleClass: 'cs-verb' },
      { key: 'object', label: '咩嘢', roleClass: 'cs-object' }
    ];
  }
  return [
    { key: 'who', label: '邊個', roleClass: 'cs-who' },
    { key: 'where', label: '喺邊度', roleClass: 'cs-where' },
    { key: 'verb', label: '做緊咩', roleClass: 'cs-verb' },
    { key: 'object', label: '咩嘢', roleClass: 'cs-object' }
  ];
}

const INTRANSITIVE_VERBS = new Set(['sleep', 'bath', 'jump']);

export function getSvoSentenceParts(item, structure) {
  const a = ANIMALS[item.animal];
  if (structure === 'sv') {
    return [a.name, item.verbLabel || VERBS[item.verb].sv];
  }
  if (structure === 's_desc') {
    return [a.name, DESCRIBES[item.describe].label];
  }
  if (structure === 'when_svo') {
    return [WHENS[item.when].label, a.name, item.verbLabel || VERBS[item.verb].sv];
  }
  if (structure === 'go_place_act') {
    return [a.name, GO_PLACES[item.goPlace].slotText, GO_ACTIVITIES[item.activity].label];
  }
  const v = VERBS[item.verb];
  const o = item.object ? OBJECTS[item.object] : null;
  const p = item.place ? PLACES[item.place] : null;
  if (structure === 'svo') return [a.name, v.svo, o.name];
  return [a.name, p.slotText, v.svo, o.name];
}

export function formatSvoSentence(parts, structure) {
  if (!Array.isArray(parts) || !parts.length) return '';
  if (structure === 'when_svo' && parts.length >= 2) {
    return `${parts[0]}，${parts.slice(1).join('')}！`;
  }
  return `${parts.join('')}！`;
}

function getTargetWordForSlot(item, slotKey, structure) {
  if (slotKey === 'who') return ANIMALS[item.animal]?.name || '';
  if (slotKey === 'where') return PLACES[item.place]?.slotText || '';
  if (slotKey === 'goPlace') return GO_PLACES[item.goPlace]?.slotText || '';
  if (slotKey === 'activity') return GO_ACTIVITIES[item.activity]?.label || '';
  if (slotKey === 'describe') return DESCRIBES[item.describe]?.label || '';
  if (slotKey === 'when') return WHENS[item.when]?.label || '';
  if (slotKey === 'verb') return (structure === 'sv' || structure === 'when_svo') ? (item.verbLabel || VERBS[item.verb].sv) : VERBS[item.verb].svo;
  if (slotKey === 'object') return OBJECTS[item.object]?.name || '';
  return '';
}

export function renderSvo(state, renderTextLabel) {
  const structure = state.settings.svoStructure;
  const fadeCls = state.settings.fadeColors ? 'st-fade-colors' : '';
  const kidFocus = !!state.settings.kidFocusMode;
  const activePat = SVO_PATTERNS.find((pat) => pat.id === structure) || SVO_PATTERNS[0];
  const hasActiveBadge = !!(state.settings.expressiveMode || state.settings.fadeColors || state.promptLevel > 0);

  const patternBarHtml = `
    <div class="st-pattern-bar mb-2" role="tablist" aria-label="句式組合選擇">
      ${SVO_PATTERNS.map((pat) => `
        <button type="button" role="tab" aria-selected="${structure === pat.id}" class="st-pill-tab !min-h-[36px] !px-2.5 sm:!px-3 !py-1 !text-xs sm:!text-sm ${structure === pat.id ? 'active' : ''}" data-action="set-svo-struct" data-id="${pat.id}">
          ${pat.shortLabel}
        </button>
      `).join('')}
    </div>
  `;

  const clinicalBarHtml = structure === 'free'
    ? `
      <div class="flex flex-wrap items-center gap-1.5">
        <button type="button" class="st-pill-tab !min-h-[36px] !px-3 !py-1 !text-xs sm:!text-sm" data-action="free-toggle-place">
          <span>${state.freeSelection.usePlace ? '隱藏地點' : '＋ 加入地點'}</span>
        </button>
        <button type="button" class="st-pill-tab !min-h-[36px] !px-3 !py-1 !text-xs sm:!text-sm ${state.settings.fadeColors ? '!bg-[#E2E8F0] !border-[#475569] !text-[#0F172A]' : ''}" data-action="toggle-fade-colors">
          <span>${state.settings.fadeColors ? '🎨 褪色類化：開' : '🎨 褪色類化'}</span>
        </button>
      </div>
    `
    : renderClinicalToolbar({
        expressiveMode: state.settings.expressiveMode,
        promptLevel: state.promptLevel,
        showPrompt: !state.svoCompleted,
        extraHtml: `<button type="button" class="st-pill-tab !min-h-[36px] !px-3 !py-1 !text-xs sm:!text-sm ${state.settings.fadeColors ? '!bg-[#E2E8F0] !border-[#475569] !text-[#0F172A]' : ''}" data-action="toggle-fade-colors">${state.settings.fadeColors ? '🎨 褪色類化：開' : '🎨 褪色類化'}</button>`
      });

  const headerAndPatterns = kidFocus
    ? `
      <div class="st-focus-header mb-2.5">
        <div class="min-w-0 flex flex-wrap items-center gap-1.5">
          <span class="text-lg sm:text-xl font-black shrink-0" style="color:#2B231D;">彩色拼句工場</span>
          <button type="button" class="st-gp-mode-pill-btn px-2 py-0.5 rounded-full text-[11px] sm:text-xs font-extrabold whitespace-nowrap" style="background:#FFF7ED;color:#9A3412;border:2px solid #FDBA74;" data-action="toggle-focus-tray">${activePat.shortLabel} ▾</button>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          ${renderFocusAdjustButton(state.focusTrayOpen, hasActiveBadge)}
          ${structure !== 'free' ? `
            <button type="button" class="st-btn !min-h-[38px] sm:!min-h-[40px] !px-3 sm:!px-3.5 !rounded-full !text-xs sm:!text-sm st-btn-amber" data-action="svo-replay-q">
              ${renderSpeakerSvg('w-4 h-4')}
              <span>讀題目</span>
            </button>
          ` : ''}
        </div>
      </div>
      ${renderFocusDrawer(state, `${patternBarHtml}${clinicalBarHtml}`)}
    `
    : `
      <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
        <span class="text-xl font-black" style="color:#2B231D;">彩色拼句工場</span>
        ${structure !== 'free' ? `
          <button type="button" class="st-btn !min-h-[40px] !px-3.5 !rounded-full !text-xs sm:!text-sm st-btn-amber" data-action="svo-replay-q">
            ${renderSpeakerSvg('w-4 h-4')}
            <span>讀題目</span>
          </button>
        ` : ''}
      </div>
      ${patternBarHtml}
    `;

  if (structure === 'free') {
    const fs = state.freeSelection;
    const a = ANIMALS[fs.animal];
    const v = VERBS[fs.verb];
    const o = OBJECTS[fs.object];
    const p = PLACES[fs.place];
    const isIntrans = INTRANSITIVE_VERBS.has(fs.verb);
    const verbDisplay = isIntrans ? v.sv : v.svo;
    const previewSentence = isIntrans
      ? (fs.usePlace ? `${a.name} ${p.slotText} ${v.sv}！` : `${a.name} ${v.sv}！`)
      : (fs.usePlace ? `${a.name} ${p.slotText} ${v.svo} ${o.name}！` : `${a.name} ${v.svo} ${o.name}！`);

    return `
      <div class="st-container ${fadeCls}">
        ${headerAndPatterns}
        <div class="st-split-work">
          <div class="st-split-media space-y-2.5">
            <div class="st-stage max-w-xl mx-auto">
              ${renderZoomTriggerBtn({ title: previewSentence })}
              ${renderScene({
                animalId: fs.animal,
                verbId: fs.verb,
                objectId: isIntrans ? null : fs.object,
                placeId: fs.usePlace ? fs.place : (fs.verb === 'bath' ? 'bathtub' : null),
                activeAnim: state.freeAnimating
              })}
            </div>

            <div class="st-card p-2.5 sm:p-3 flex flex-wrap items-center justify-center gap-1.5">
              <span class="px-2.5 py-1 rounded-xl font-black text-sm sm:text-base cs-who" style="border:2.5px solid #F97316;">${a.name}</span>
              ${fs.usePlace ? `<span class="px-2.5 py-1 rounded-xl font-black text-sm sm:text-base cs-where" style="border:2.5px solid #3B82F6;">${p.slotText}</span>` : ''}
              <span class="px-2.5 py-1 rounded-xl font-black text-sm sm:text-base cs-verb" style="border:2.5px solid #EAB308;">${verbDisplay}</span>
              ${!isIntrans ? `<span class="px-2.5 py-1 rounded-xl font-black text-sm sm:text-base cs-object" style="border:2.5px solid #22C55E;">${o.name}</span>` : ''}
            </div>

            <div class="flex flex-wrap items-center justify-center gap-2">
              <button type="button" class="st-btn st-btn-primary !min-h-[44px] !px-5 !text-sm" data-action="free-play">
                ${renderSpeakerSvg('w-4 h-4')}
                <span>演俾我睇 &amp; 讀出嚟</span>
              </button>
              ${!kidFocus ? `
                <button type="button" class="st-btn !min-h-[44px] !px-3.5 !text-xs" data-action="free-toggle-place">
                  <span>${fs.usePlace ? '隱藏地點' : '＋ 加入地點'}</span>
                </button>
                <button type="button" class="st-btn !min-h-[44px] !px-3.5 !text-xs" data-action="toggle-fade-colors">
                  <span>${state.settings.fadeColors ? '🎨 顯示顏色' : '🎨 褪色類化'}</span>
                </button>
              ` : ''}
            </div>
          </div>

          <div class="st-split-panel space-y-2.5 mt-3 lg:mt-0">
            <div class="st-card p-2.5">
              <div class="text-xs sm:text-sm font-black mb-1.5" style="color:#9A3412;">🟠 邊個（主語）</div>
              <div class="flex flex-wrap gap-1.5">
                ${ANIMAL_LIST.map((it) => `
                  <button type="button" class="st-pill-tab !min-h-[36px] !px-2.5 !py-0.5 !text-xs ${fs.animal === it.id ? '!bg-[#F97316] !text-white !border-[#C2410C]' : ''}" data-action="free-pick" data-part="animal" data-id="${it.id}">
                    ${renderAnimalImg(it.id, 'w-6 h-6')}<span>${it.name}</span>
                  </button>
                `).join('')}
              </div>
            </div>

            ${fs.usePlace ? `
              <div class="st-card p-2.5">
                <div class="text-xs sm:text-sm font-black mb-1.5" style="color:#1E40AF;">🔵 喺邊度（地點）</div>
                <div class="flex flex-wrap gap-1.5">
                  ${['park', 'house_in', 'grass_on', 'tree_under', 'box_in', 'table_front'].map((pid) => `
                    <button type="button" class="st-pill-tab !min-h-[34px] !px-2.5 !py-0.5 !text-xs ${fs.place === pid ? '!bg-[#3B82F6] !text-white !border-[#1D4ED8]' : ''}" data-action="free-pick" data-part="place" data-id="${pid}">
                      <span>${PLACES[pid].slotText}</span>
                    </button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <div class="st-card p-2.5">
              <div class="text-xs sm:text-sm font-black mb-1.5" style="color:#854D0E;">🟡 做緊咩（動詞）</div>
              <div class="flex flex-wrap gap-1.5">
                ${Object.values(VERBS).map((it) => `
                  <button type="button" class="st-pill-tab !min-h-[36px] !px-2.5 !py-0.5 !text-xs ${fs.verb === it.id ? '!bg-[#EAB308] !text-[#422006] !border-[#A16207]' : ''}" data-action="free-pick" data-part="verb" data-id="${it.id}">
                    ${renderVerbImg(it.id, 'w-6 h-6 !rounded-lg')}<span>${INTRANSITIVE_VERBS.has(it.id) ? it.sv : it.svo}</span>
                  </button>
                `).join('')}
              </div>
            </div>

            ${!isIntrans ? `
              <div class="st-card p-2.5">
                <div class="text-xs sm:text-sm font-black mb-1.5" style="color:#166534;">🟢 咩嘢（物件）</div>
                <div class="flex flex-wrap gap-1.5">
                  ${Object.keys(OBJECTS).map((oid) => `
                    <button type="button" class="st-pill-tab !min-h-[36px] !px-2.5 !py-0.5 !text-xs ${fs.object === oid ? '!bg-[#22C55E] !text-white !border-[#15803D]' : ''}" data-action="free-pick" data-part="object" data-id="${oid}">
                      ${renderObjectImg(oid, 'w-6 h-6')}<span>${OBJECTS[oid].name}</span>
                    </button>
                  `).join('')}
                </div>
              </div>
            ` : `
              <div class="st-card p-2.5 text-center text-xs font-bold" style="background:#FFFBEB;border-color:#FDE68A;color:#92400E;">
                💡 「${v.sv}」係完整動作，唔使再加物件已經係啱嘅廣東話句子！
              </div>
            `}
          </div>
        </div>
      </div>
    `;
  }

  const item = state.svoCurrent;
  const slotsDef = getSvoSlotsDef(structure);
  const currentSlot = slotsDef[state.svoStep] || null;
  const showExpressiveCover = state.settings.expressiveMode && !state.choicesRevealed && !state.svoCompleted;
  const fullSentenceParts = getSvoSentenceParts(item, structure);
  const clueWord = currentSlot ? getTargetWordForSlot(item, currentSlot.key, structure) : '';
  const clueText = state.promptLevel >= 3
    ? `完整句子：「${fullSentenceParts.join(' ')}！」`
    : (clueWord ? `呢格試吓諗：「${clueWord.slice(0, 1)}…」` : '');

  const slotBoxes = slotsDef.map((slot, idx) => {
    const val = state.svoSelected[slot.key];
    const isCurrent = !state.svoCompleted && idx === state.svoStep;
    const isSpeaking = state.svoSpeakingSlot === idx;
    if (val) {
      let inner = '';
      if (slot.key === 'who') {
        inner = `${renderAnimalImg(val, 'w-16 h-16 sm:w-20 sm:h-20')}${renderTextLabel(ANIMALS[val].name, ANIMALS[val].jyutping, 'text-sm sm:text-base font-black')}`;
      } else if (slot.key === 'where') {
        inner = `${renderSpatialBadge(val, 'w-full max-w-[92px] aspect-[4/3] sm:w-32 sm:h-24 sm:max-w-none')}${renderTextLabel(PLACES[val].slotText, PLACES[val].jyutping, 'text-sm sm:text-base font-black')}`;
      } else if (slot.key === 'goPlace') {
        inner = `${renderPlaceCard(val, 'w-full max-w-[92px] aspect-[4/3] sm:w-32 sm:h-24 sm:max-w-none')}${renderTextLabel(GO_PLACES[val].slotText, GO_PLACES[val].jyutping, 'text-sm sm:text-base font-black')}`;
      } else if (slot.key === 'activity') {
        const act = GO_ACTIVITIES[val];
        inner = `${renderVerbImg(act.icon, 'w-16 h-16 sm:w-20 sm:h-20')}${renderTextLabel(act.label, act.jyutping, 'text-sm sm:text-base font-black')}`;
      } else if (slot.key === 'describe') {
        const ds = DESCRIBES[val];
        inner = `${renderIconImg(ds.icon, 'w-16 h-16 sm:w-20 sm:h-20')}${renderTextLabel(ds.label, ds.jyutping, 'text-sm sm:text-base font-black')}`;
      } else if (slot.key === 'when') {
        const wh = WHENS[val];
        inner = `${renderIconImg(wh.icon, 'w-16 h-16 sm:w-20 sm:h-20')}${renderTextLabel(wh.label, wh.jyutping, 'text-sm sm:text-base font-black')}`;
      } else if (slot.key === 'verb') {
        const useSv = structure === 'sv' || structure === 'when_svo';
        const isOverride = useSv && val === item.verb && item.verbLabel;
        const vTxt = isOverride ? item.verbLabel : (useSv ? VERBS[val].sv : VERBS[val].svo);
        const vJyt = isOverride ? (item.verbJyut || VERBS[val].svJyut) : (useSv ? VERBS[val].svJyut : VERBS[val].svoJyut);
        inner = `${renderVerbImg(val, 'w-14 h-14 sm:w-16 sm:h-16')}${renderTextLabel(vTxt, vJyt, 'text-sm sm:text-base font-black')}`;
      } else if (slot.key === 'object') {
        inner = `${renderObjectImg(val, 'w-14 h-14 sm:w-16 sm:h-16')}${renderTextLabel(OBJECTS[val].name, OBJECTS[val].jyutping, 'text-sm sm:text-base font-black')}`;
      }
      return `
        <button type="button" class="cs-slot ${slot.roleClass} filled cursor-pointer relative ${isSpeaking ? 'speaking-slot' : ''}" data-action="svo-speak-slot" data-idx="${idx}" aria-label="讀出詞語">
          <span class="st-slot-speak-chip">${renderSpeakerSvg('w-3.5 h-3.5')}</span>
          ${inner}
        </button>
      `;
    }
    return `
      <div class="cs-slot ${slot.roleClass} ${isCurrent ? 'active-slot' : ''} ${isSpeaking ? 'speaking-slot' : ''}">
        <span class="text-xs sm:text-sm font-extrabold opacity-80">${slot.label}</span>
        <span class="text-3xl font-black opacity-40">?</span>
      </div>
    `;
  }).join('');

  let choiceHtml = '';
  if (state.svoCompleted) {
    const sentence = formatSvoSentence(fullSentenceParts, structure);
    choiceHtml = `
      <div class="st-card p-4 text-center max-w-[860px] mx-auto space-y-2.5" style="background:#F0FDF4;border-color:#22C55E;">
        <div class="text-xl sm:text-2xl font-black" style="color:#14532D;">${sentence}</div>
        <div class="flex flex-wrap items-center justify-center gap-2">
          <button type="button" class="st-btn !min-h-[44px] !px-4 !text-sm st-btn-amber" data-action="svo-replay">
            ${renderSpeakerSvg('w-4 h-4')}
            <span>跟我講一次</span>
          </button>
          ${renderRecorderWidget(state.recStatus)}
          <button type="button" class="st-btn !min-h-[44px] !px-4 !text-sm st-btn-green" data-action="svo-next">
            <span>下一題 →</span>
          </button>
        </div>
      </div>
    `;
  } else if (showExpressiveCover) {
    choiceHtml = renderExpressiveCover({
      recStatus: state.recStatus,
      promptText: '先望住幅圖自己講成句，再撳下面掣！',
      speakAction: 'svo-replay-q'
    });
  } else if (currentSlot) {
    const ids = state.svoSlotChoices[currentSlot.key] || [];
    const targetMap = {
      who: item.animal,
      where: item.place,
      goPlace: item.goPlace,
      activity: item.activity,
      describe: item.describe,
      when: item.when,
      verb: item.verb,
      object: item.object
    };
    const expected = targetMap[currentSlot.key];
    const showHint = state.svoMistakesOnStep >= 2 || state.promptLevel >= 1;
    const gridCls = ids.length === 2 ? 'st-choice-grid-2' : 'st-choice-grid-3';

    choiceHtml = `
      <div class="max-w-[860px] mx-auto">
        <div class="mb-2 flex items-center justify-between gap-2">
          <span class="px-3 py-1 rounded-full text-sm font-black ${currentSlot.roleClass}" style="border:2.5px solid;">
            請揀：${currentSlot.label}
          </span>
          ${showHint ? `<span class="text-xs font-extrabold" style="color:#B45309;">✨ 睇吓發光嗰張卡</span>` : ''}
        </div>
        <div class="${gridCls}">
          ${ids.map((cid) => {
            const isHint = showHint && cid === expected;
            const isWig = state.svoWiggleId === `${currentSlot.key}:${cid}`;
            let cardContent = '';
            if (currentSlot.key === 'who') {
              cardContent = `${renderAnimalImg(cid, 'w-full max-w-[92px] aspect-square sm:w-28 sm:h-28 sm:max-w-none')}${renderTextLabel(ANIMALS[cid].name, ANIMALS[cid].jyutping)}`;
            } else if (currentSlot.key === 'where') {
              cardContent = `${renderSpatialBadge(cid, 'w-full max-w-[100px] aspect-[4/3] sm:w-40 sm:h-28 sm:max-w-none')}${renderTextLabel(PLACES[cid].slotText, PLACES[cid].jyutping, 'text-sm sm:text-base font-black')}`;
            } else if (currentSlot.key === 'goPlace') {
              cardContent = `${renderPlaceCard(cid, 'w-full max-w-[100px] aspect-[4/3] sm:w-40 sm:h-28 sm:max-w-none')}${renderTextLabel(GO_PLACES[cid].slotText, GO_PLACES[cid].jyutping, 'text-sm sm:text-base font-black')}`;
            } else if (currentSlot.key === 'activity') {
              const act = GO_ACTIVITIES[cid];
              cardContent = `${renderVerbImg(act.icon, 'w-full max-w-[92px] aspect-square sm:w-28 sm:h-28 sm:max-w-none')}${renderTextLabel(act.label, act.jyutping)}`;
            } else if (currentSlot.key === 'describe') {
              const ds = DESCRIBES[cid];
              cardContent = `${renderIconImg(ds.icon, 'w-full max-w-[92px] aspect-square sm:w-28 sm:h-28 sm:max-w-none')}${renderTextLabel(ds.label, ds.jyutping)}`;
            } else if (currentSlot.key === 'when') {
              const wh = WHENS[cid];
              cardContent = `${renderIconImg(wh.icon, 'w-full max-w-[92px] aspect-square sm:w-28 sm:h-28 sm:max-w-none')}${renderTextLabel(wh.label, wh.jyutping)}`;
            } else if (currentSlot.key === 'verb') {
              const useSv = structure === 'sv' || structure === 'when_svo';
              const isOverride = useSv && cid === item.verb && item.verbLabel;
              const vTxt = isOverride ? item.verbLabel : (useSv ? VERBS[cid].sv : VERBS[cid].svo);
              const vJyt = isOverride ? (item.verbJyut || VERBS[cid].svJyut) : (useSv ? VERBS[cid].svJyut : VERBS[cid].svoJyut);
              cardContent = `${renderVerbImg(cid, 'w-full max-w-[92px] aspect-square sm:w-28 sm:h-28 sm:max-w-none')}${renderTextLabel(vTxt, vJyt)}`;
            } else if (currentSlot.key === 'object') {
              cardContent = `${renderObjectImg(cid, 'w-full max-w-[92px] aspect-square sm:w-28 sm:h-28 sm:max-w-none')}${renderTextLabel(OBJECTS[cid].name, OBJECTS[cid].jyutping)}`;
            }
            return `
              <button type="button" class="st-choice-card ${currentSlot.roleClass} ${isHint ? 'anim-hint-glow' : ''} ${isWig ? 'anim-wiggle' : ''}" data-action="svo-choice" data-slot="${currentSlot.key}" data-id="${cid}">
                ${cardContent}
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  return `
    <div class="st-container ${fadeCls}">
      ${headerAndPatterns}
      ${!kidFocus ? clinicalBarHtml : ''}
      ${renderPromptBanner(state.promptLevel, clueText)}

      <div class="st-split-work">
        <div class="st-split-media">
          <div class="st-stage max-w-[540px] mx-auto mb-3">
            ${renderZoomTriggerBtn({ title: state.svoCompleted ? formatSvoSentence(fullSentenceParts, structure) : '放大細睇圖卡' })}
            ${renderScene({
              animalId: item.animal,
              verbId: item.verb || null,
              objectId: item.object || null,
              placeId: item.place || (item.verb === 'bath' ? 'bathtub' : null),
              actionImg: item.actionImg || null,
              seqImg: item.seqImg || null,
              activityId: item.activity || null,
              activeAnim: state.svoCompleted
            })}
          </div>
        </div>

        <div class="st-split-panel">
          <div class="cs-slot-grid-${slotsDef.length} max-w-[860px] mx-auto mb-3">
            ${slotBoxes}
          </div>
          ${choiceHtml}
        </div>
      </div>
      ${state.settings.scoringBar ? renderScoringBar() : ''}
    </div>
  `;
}
