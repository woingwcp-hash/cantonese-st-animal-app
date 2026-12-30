import { ANIMALS, VERBS, OBJECTS, PLACES, WHENS, HELPERS, GO_PLACES } from '../data/lexicon.js';
import { WHY_CAUSES } from '../data/whItems.js';
import {
  ASSET_URLS,
  renderAnimalImg,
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

const WH_FILTER_TABS = [
  { id: 'all',        label: '全部' },
  { id: 'who',        label: '邊個' },
  { id: 'what_doing', label: '做緊咩' },
  { id: 'where',      label: '喺邊度' },
  { id: 'when',       label: '幾時' },
  { id: 'why',        label: '點解' },
  { id: 'infer',      label: '推論' }
];

export function getWhTargetId(item) {
  if (item.type === 'who') return item.animal;
  if (item.type === 'what_doing') return item.verb;
  if (item.type === 'where') return item.place;
  return item.target;
}

export function getWhModelParts(item) {
  if (Array.isArray(item.modelParts) && item.modelParts.length) return item.modelParts;
  const a = ANIMALS[item.animal];
  const v = item.verb ? VERBS[item.verb] : null;
  const o = item.object ? OBJECTS[item.object] : null;
  const p = item.place ? PLACES[item.place] : null;
  if (item.type === 'who' || item.type === 'what_doing') {
    const parts = [{ role: 'who', text: a.name, jyut: a.jyutping }];
    if (o) {
      parts.push({ role: 'verb', text: v.prog, jyut: v.progJyut });
      parts.push({ role: 'object', text: o.name, jyut: o.jyutping });
    } else {
      parts.push({ role: 'verb', text: v.fullProg, jyut: v.fullProgJyut });
    }
    return parts;
  }
  return [
    { role: 'who', text: a.name, jyut: a.jyutping },
    { role: 'where', text: p.slotText, jyut: p.jyutping }
  ];
}

function renderCauseThumb(cause) {
  const th = cause?.thumb;
  if (!th) return '';
  if (th.kind === 'seq') {
    return `<div class="w-full max-w-[100px] aspect-[4/3] sm:w-40 sm:h-[120px] sm:max-w-none overflow-hidden rounded-xl border-2 border-[#E9D5FF]"><img src="${ASSET_URLS.sequencing(th.id)}" alt="${cause.label}" class="w-full h-full object-cover block" draggable="false" /></div>`;
  }
  if (th.kind === 'verb') {
    return renderVerbImg(th.id, 'w-full max-w-[92px] aspect-square sm:w-28 sm:h-28 sm:max-w-none');
  }
  return renderIconImg(th.id, 'w-full max-w-[92px] aspect-square sm:w-28 sm:h-28 sm:max-w-none');
}

export function renderWh(state, renderTextLabel) {
  const item = state.whCurrent;
  const roleMap = {
    who:        { cls: 'cs-who',   label: '🟠 邊個？(Who)' },
    what_doing: { cls: 'cs-verb',  label: '🟡 做緊咩？(What doing)' },
    where:      { cls: 'cs-where', label: '🔵 喺邊度？(Where)' },
    when:       { cls: 'cs-when',  label: '🟤 幾時？(When)' },
    why:        { cls: 'cs-why',   label: '🟣 點解？(Why)' },
    infer:      { cls: 'cs-infer', label: '🩵 情境推論 (Inference)' }
  };
  const roleMeta = roleMap[item.type] || roleMap.who;
  const targetId = getWhTargetId(item);
  const showHint = !state.whCompleted && (state.whMistakes >= 2 || state.promptLevel >= 1);
  const gridCls = state.whChoices.length === 2 ? 'st-choice-grid-2' : (state.whChoices.length === 3 ? 'st-choice-grid-3' : 'st-choice-grid-4');
  const modelParts = getWhModelParts(item);
  const showExpressiveCover = state.settings.expressiveMode && !state.choicesRevealed && !state.whCompleted;
  const fullAnswerText = modelParts.map((m) => m.text).join('');
  const clueText = state.promptLevel >= 3
    ? `完整答案：「${fullAnswerText}！」`
    : (item.clueHint || '');
  const activeFilter = state.whQuickFilter || 'all';
  const kidFocus = !!state.settings.kidFocusMode;
  const hasActiveBadge = !!(state.settings.expressiveMode || state.promptLevel > 0 || activeFilter !== 'all');
  const filterTabsHtml = `
    <div class="flex flex-wrap items-center gap-1.5 mb-2" role="tablist" aria-label="問題類型篩選">
      ${WH_FILTER_TABS.map((t) => `
        <button type="button" role="tab" aria-selected="${activeFilter === t.id}" class="st-pill-tab !min-h-[34px] !px-2.5 !py-0.5 !text-xs ${activeFilter === t.id ? 'active' : ''}" data-action="wh-quick-filter" data-type="${t.id}">
          ${t.label}
        </button>
      `).join('')}
    </div>
  `;
  const whToolbarHtml = renderClinicalToolbar({
    expressiveMode: state.settings.expressiveMode,
    promptLevel: state.promptLevel,
    showPrompt: !state.whCompleted
  });

  return `
    <div class="st-container">
      ${kidFocus ? `
        <div class="st-focus-header mb-2.5">
          <span class="px-2.5 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-black ${roleMeta.cls}" style="border:2.5px solid;">
            ${roleMeta.label}
          </span>
          <div class="flex items-center gap-1.5 shrink-0">
            ${renderFocusAdjustButton(state.focusTrayOpen, hasActiveBadge)}
            <button type="button" class="st-btn !min-h-[38px] sm:!min-h-[40px] !px-3 sm:!px-3.5 !rounded-full !text-xs sm:!text-sm st-btn-amber" data-action="wh-replay-q">
              ${renderSpeakerSvg('w-4 h-4')}
              <span>讀問題</span>
            </button>
          </div>
        </div>
        ${renderFocusDrawer(state, `${filterTabsHtml}${whToolbarHtml}`)}
      ` : `
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span class="px-3 py-1 rounded-full text-sm font-black ${roleMeta.cls}" style="border:2.5px solid;">
            ${roleMeta.label}
          </span>
          <button type="button" class="st-btn !min-h-[40px] !px-3.5 !rounded-full !text-xs sm:!text-sm st-btn-amber" data-action="wh-replay-q">
            ${renderSpeakerSvg('w-4 h-4')}
            <span>讀問題</span>
          </button>
        </div>
        ${filterTabsHtml}
        ${whToolbarHtml}
      `}
      ${renderPromptBanner(state.promptLevel, clueText)}

      <div class="st-split-work">
        <div class="st-split-media">
          <div class="st-stage max-w-[540px] mx-auto mb-3">
            ${renderZoomTriggerBtn({ title: item.prompt || '放大細睇圖卡' })}
            ${renderScene({
              animalId: item.animal || null,
              verbId: item.verb || null,
              objectId: item.object || null,
              placeId: item.place || null,
              actionImg: item.actionImg || null,
              seqImg: item.seqImg || null,
              clueImg: item.clueImg || null,
              objClue: item.objClue || null,
              activeAnim: state.whCompleted
            })}
          </div>
        </div>

        <div class="st-split-panel">
          <div class="st-card p-3 mb-3 text-center max-w-[860px] mx-auto">
            ${state.settings.textMode === 'none' ? `
              <button type="button" class="st-btn st-btn-amber !min-h-[44px] !px-5 !text-base" data-action="wh-replay-q">
                ${renderSpeakerSvg('w-5 h-5')}
                <span>按呢度聽問題！</span>
              </button>
            ` : `
              <div class="text-lg sm:text-xl font-black" style="color:#2B231D;">${item.prompt}</div>
            `}
          </div>

          ${state.whCompleted ? `
            <div class="st-card p-4 text-center max-w-[860px] mx-auto space-y-2.5" style="background:#F0FDF4;border-color:#22C55E;">
              ${state.settings.level === 3 ? `<div class="text-xs font-extrabold" style="color:#166534;">試下用完整句子答多次！</div>` : ''}
              <div class="flex flex-wrap items-center justify-center gap-2">
                ${modelParts.map((mp) => `
                  <span class="px-3 py-1 rounded-2xl cs-${mp.role}" style="border:2.5px solid;">
                    <span class="block text-base sm:text-lg font-black">${mp.text}</span>
                    ${state.settings.textMode === 'jyutping' ? `<span class="block st-jyutping">${mp.jyut}</span>` : ''}
                  </span>
                `).join('')}
              </div>
              <div class="flex flex-wrap items-center justify-center gap-2">
                <button type="button" class="st-btn !min-h-[44px] !px-4 !text-sm st-btn-amber" data-action="wh-replay-ans">
                  ${renderSpeakerSvg('w-4 h-4')}
                  <span>跟我講一次</span>
                </button>
                ${renderRecorderWidget(state.recStatus)}
                <button type="button" class="st-btn !min-h-[44px] !px-4 !text-sm st-btn-green" data-action="wh-next">
                  <span>下一題 →</span>
                </button>
              </div>
            </div>
          ` : (showExpressiveCover ? renderExpressiveCover({
            recStatus: state.recStatus,
            promptText: '聽完問題先自己答，再撳下面掣！',
            speakAction: 'wh-replay-q'
          }) : `
            <div class="max-w-[860px] mx-auto">
              ${showHint ? `<div class="text-center text-xs font-extrabold mb-2" style="color:#B45309;">✨ 睇吓發光嗰張卡</div>` : ''}
              <div class="${gridCls}">
                ${state.whChoices.map((cid) => {
                  const isHint = showHint && cid === targetId;
                  const isWig = state.whWiggleId === cid;
                  let inner = '';
                  if (item.type === 'who') {
                    inner = `${renderAnimalImg(cid, 'w-full max-w-[92px] aspect-square sm:w-28 sm:h-28 sm:max-w-none')}${renderTextLabel(ANIMALS[cid].name, ANIMALS[cid].jyutping)}`;
                  } else if (item.type === 'what_doing') {
                    inner = `${renderVerbImg(cid, 'w-full max-w-[92px] aspect-square sm:w-28 sm:h-28 sm:max-w-none')}${renderTextLabel(VERBS[cid].fullProg, VERBS[cid].fullProgJyut)}`;
                  } else if (item.type === 'where') {
                    inner = `${renderSpatialBadge(cid, 'w-full max-w-[100px] aspect-[4/3] sm:w-40 sm:h-28 sm:max-w-none')}${renderTextLabel(PLACES[cid].name, PLACES[cid].jyutping, 'text-sm sm:text-base font-black')}`;
                  } else if (item.type === 'when') {
                    const w = WHENS[cid];
                    inner = `${renderIconImg(w.icon, 'w-full max-w-[92px] aspect-square sm:w-28 sm:h-28 sm:max-w-none')}${renderTextLabel(w.label, w.jyutping)}`;
                  } else if (item.type === 'why') {
                    const cause = WHY_CAUSES[cid];
                    inner = `${renderCauseThumb(cause)}${renderTextLabel(cause.label, cause.jyutping, 'text-xs sm:text-base font-black')}`;
                  } else if (item.type === 'infer') {
                    if (item.choiceKind === 'helper') {
                      const h = HELPERS[cid];
                      inner = `${renderIconImg(h.icon, 'w-full max-w-[92px] aspect-square sm:w-28 sm:h-28 sm:max-w-none')}${renderTextLabel(h.name, h.jyutping)}`;
                    } else {
                      const gp = GO_PLACES[cid];
                      inner = `${renderPlaceCard(cid, 'w-full max-w-[100px] aspect-[4/3] sm:w-40 sm:h-28 sm:max-w-none')}${renderTextLabel(gp.name, gp.jyutping, 'text-sm sm:text-base font-black')}`;
                    }
                  }
                  return `
                    <button type="button" class="st-choice-card ${roleMeta.cls} ${isHint ? 'anim-hint-glow' : ''} ${isWig ? 'anim-wiggle' : ''}" data-action="wh-choice" data-id="${cid}">
                      ${inner}
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          `)}
        </div>
      </div>

      ${state.settings.scoringBar ? renderScoringBar() : ''}
    </div>
  `;
}
