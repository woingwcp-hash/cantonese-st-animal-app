/* =========================================================================
   Module 9: 概念對比・複句挑戰 — v4.0
   Sub-modes: negation (🚫 否定句) | compare (📏 比較級) | conjunction (🔗 複句連詞)
   Includes Keyword Emphasis playback ("🎯 重讀關鍵詞") so toddlers catch
   "唔係 / 冇 / 大隻啲 / 雖然…但係… / 如果…就會…"!
   ========================================================================= */

import { CONCEPT_SUBMODES } from '../data/conceptItems.js';
import {
  ASSET_URLS,
  renderAnimalImg,
  renderObjectImg,
  renderIconImg,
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
  renderEmphasisBtn
} from './clinicalWidgets.js';

function renderConceptVisual(card) {
  if (!card) return '';
  if (card.qty && card.qty > 1) {
    const sz = card.qty >= 4 ? 'w-14 h-14 sm:w-16 sm:h-16' : 'w-16 h-16 sm:w-20 sm:h-20';
    return `<div class="flex flex-wrap items-center justify-center gap-1 max-w-[180px]">${Array.from({ length: card.qty }).map(() => renderObjectImg(card.img, sz)).join('')}</div>`;
  }
  const szBig = card.scaleClass === 'is-big'
    ? 'w-28 h-28 sm:w-36 sm:h-36'
    : (card.scaleClass === 'is-small'
      ? 'w-14 h-14 sm:w-16 sm:h-16'
      : (card.scaleClass === 'is-wide'
        ? 'w-28 h-20 sm:w-36 sm:h-28'
        : 'w-24 h-24 sm:w-28 sm:h-28'));

  if (card.kind === 'animal') return renderAnimalImg(card.img, szBig);
  if (card.kind === 'object') return renderObjectImg(card.img, szBig);
  if (card.kind === 'icon') return renderIconImg(card.img, szBig);
  if (card.kind === 'scene') {
    return `<div class="overflow-hidden rounded-2xl border-2 border-[#E5D5BF] ${card.scaleClass === 'is-small' ? 'w-20 h-16 sm:w-24 sm:h-[72px]' : 'w-32 h-24 sm:w-44 sm:h-32'}"><img src="${ASSET_URLS.scene(card.img)}" alt="${card.label}" class="w-full h-full object-cover block pointer-events-none" draggable="false" /></div>`;
  }
  if (card.kind === 'seq') {
    return `<div class="overflow-hidden rounded-2xl border-2 border-[#E5D5BF] w-full max-w-[140px] aspect-[4/3] sm:w-40 sm:h-[120px]"><img src="${ASSET_URLS.sequencing(card.img)}" alt="${card.label}" class="w-full h-full object-cover block pointer-events-none" draggable="false" /></div>`;
  }
  return `<div class="overflow-hidden rounded-2xl border-2 border-[#E5D5BF] w-full max-w-[140px] aspect-[4/3] sm:w-40 sm:h-[120px]"><img src="${ASSET_URLS.action(card.img)}" alt="${card.label}" class="w-full h-full object-cover block pointer-events-none" draggable="false" /></div>`;
}

export function renderConcept(state, renderTextLabel) {
  const subMode = state.conceptSubMode || 'negation';
  const item = state.conceptCurrent;
  if (!item) return '';
  const kidFocus = !!state.settings.kidFocusMode;
  const hasActiveBadge = !!(state.settings.expressiveMode || state.promptLevel > 0);
  const showHint = !state.conceptCompleted && (state.conceptMistakes >= 2 || state.promptLevel >= 1);
  const showExpressiveCover = state.settings.expressiveMode && !state.choicesRevealed && !state.conceptCompleted;

  const subTabsHtml = `
    <div class="flex flex-wrap items-center gap-1.5 mb-2" role="tablist" aria-label="概念題型">
      ${CONCEPT_SUBMODES.map((m) => `
        <button type="button" role="tab" aria-selected="${subMode === m.id}" class="st-pill-tab !min-h-[36px] !px-3 !py-1 !text-xs sm:!text-sm ${subMode === m.id ? 'active' : ''}" data-action="concept-submode" data-mode="${m.id}">
          ${m.label}
        </button>
      `).join('')}
    </div>
  `;

  const toolbarHtml = renderClinicalToolbar({
    expressiveMode: state.settings.expressiveMode,
    promptLevel: state.promptLevel,
    showPrompt: !state.conceptCompleted
  });

  const modeMeta = CONCEPT_SUBMODES.find((m) => m.id === subMode) || CONCEPT_SUBMODES[0];
  const headerHtml = kidFocus
    ? `
      <div class="st-focus-header mb-2.5">
        <div class="min-w-0 flex flex-wrap items-center gap-1.5">
          <span class="text-lg sm:text-xl font-black shrink-0" style="color:#0F766E;">⚖️ 概念對比・複句</span>
          <span class="px-2 py-0.5 rounded-full text-[11px] sm:text-xs font-extrabold whitespace-nowrap" style="background:#CCFBF1;color:#115E59;border:2px solid #5EEAD4;">${modeMeta.label}</span>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          ${renderFocusAdjustButton(state.focusTrayOpen, hasActiveBadge)}
          <button type="button" class="st-btn !min-h-[38px] sm:!min-h-[40px] !px-3 sm:!px-3.5 !rounded-full !text-xs sm:!text-sm st-btn-amber" data-action="concept-replay-q">
            ${renderSpeakerSvg('w-4 h-4')}
            <span>讀問題</span>
          </button>
        </div>
      </div>
      ${renderFocusDrawer(state, `${subTabsHtml}${toolbarHtml}`)}
    `
    : `
      <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
        <span class="text-xl font-black" style="color:#0F766E;">⚖️ 概念對比・複句挑戰</span>
        <button type="button" class="st-btn !min-h-[40px] !px-3.5 !rounded-full !text-xs sm:!text-sm st-btn-amber" data-action="concept-replay-q">
          ${renderSpeakerSvg('w-4 h-4')}
          <span>讀問題</span>
        </button>
      </div>
      ${subTabsHtml}
      ${toolbarHtml}
    `;

  const clueText = state.promptLevel >= 3 ? `答案參考：「${item.model}」` : item.clueHint;

  let bodyHtml = '';
  if (subMode === 'conjunction') {
    const pickedChoice = item.choices.find((c) => c.id === item.targetId);
    bodyHtml += `
      <div class="st-concept-conj-board max-w-[820px] mx-auto mb-3.5">
        <div class="st-concept-panel">
          <span class="st-concept-conn-pill">${item.connLeft}</span>
          ${renderConceptVisual({ kind: item.premiseKind, img: item.premiseImg, label: item.premiseLabel })}
          <div class="text-sm sm:text-base font-black" style="color:#2B231D;">${item.premiseLabel}</div>
        </div>
        <div class="st-concept-arrow" aria-hidden="true">➜</div>
        <div class="st-concept-panel ${state.conceptCompleted ? 'is-done' : 'is-empty'}">
          <span class="st-concept-conn-pill is-right">${item.connRight}</span>
          ${state.conceptCompleted && pickedChoice
            ? `${renderConceptVisual(pickedChoice)}<div class="text-sm sm:text-base font-black" style="color:#14532D;">${pickedChoice.label}</div>`
            : `<span class="text-4xl font-black opacity-30 py-6">？</span><span class="text-xs font-bold opacity-70">揀啱下面張圖</span>`}
        </div>
      </div>
    `;
  }

  const promptCard = `
    <div class="st-card st-inline-prompt p-3 sm:p-3.5 mb-2.5 text-center max-w-[1060px] mx-auto" style="background:#F0FDFA;border-color:#5EEAD4;">
      <div class="st-inline-prompt-main text-lg sm:text-xl font-black" style="color:#134E4A;">${item.prompt}</div>
      <div class="flex flex-wrap items-center justify-center gap-2 shrink-0">
        ${renderEmphasisBtn('concept-replay-q-emph', '🎯 重讀關鍵詞')}
      </div>
    </div>
  `;

  let choiceList = item.choices || item.cards || [];
  const gridCls = choiceList.length === 2 ? 'st-choice-grid-2' : 'st-choice-grid-3';

  let bottomHtml = '';
  if (state.conceptCompleted) {
    bottomHtml = `
      <div class="st-card p-4 text-center max-w-[820px] mx-auto space-y-2.5" style="background:#F0FDF4;border-color:#22C55E;">
        <div class="text-lg sm:text-xl font-black" style="color:#14532D;">${item.model}</div>
        <div class="flex flex-wrap items-center justify-center gap-2">
          <button type="button" class="st-btn !min-h-[44px] !px-4 !text-sm st-btn-amber" data-action="concept-replay-ans">
            ${renderSpeakerSvg('w-4 h-4')}
            <span>跟我講一次</span>
          </button>
          ${renderEmphasisBtn('concept-replay-ans-emph', '🎯 慢讀重點詞')}
          ${renderRecorderWidget(state.recStatus, 'panda')}
          <button type="button" class="st-btn !min-h-[44px] !px-4 !text-sm st-btn-green" data-action="concept-next">
            <span>下一題 →</span>
          </button>
        </div>
      </div>
    `;
  } else if (showExpressiveCover) {
    bottomHtml = renderExpressiveCover({
      recStatus: state.recStatus,
      promptText: '聽完問題先自己用完整句子答，再撳下面掣！',
      speakAction: 'concept-replay-q'
    });
  } else {
    bottomHtml = `
      <div class="max-w-[860px] mx-auto">
        ${showHint ? `<div class="text-center text-xs font-extrabold mb-1.5" style="color:#B45309;">✨ 睇吓發光嗰張卡</div>` : ''}
        <div class="${gridCls}">
          ${choiceList.map((ch) => {
            const isHint = showHint && ch.id === item.targetId;
            const isWig = state.conceptWiggleId === ch.id;
            return `
              <button type="button" class="st-choice-card ${subMode === 'compare' ? 'st-concept-cmp-card' : ''} ${isHint ? 'anim-hint-glow' : ''} ${isWig ? 'anim-wiggle' : ''}" data-action="concept-choice" data-id="${ch.id}">
                <div class="flex-1 flex items-center justify-center min-h-[104px] sm:min-h-[126px]">
                  ${renderConceptVisual(ch)}
                </div>
                ${state.settings.textMode !== 'none' ? `<div class="text-sm sm:text-base font-black text-center" style="color:#2B231D;">${ch.label}</div>` : ''}
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  return `
    <div class="st-container">
      ${headerHtml}
      ${renderPromptBanner(state.promptLevel, clueText)}
      ${promptCard}
      ${subMode === 'conjunction' ? `
        <div class="st-split-work is-equal">
          <div class="st-split-media">${bodyHtml}</div>
          <div class="st-split-panel">${bottomHtml}</div>
        </div>
      ` : `${bodyHtml}${bottomHtml}`}
      ${state.settings.scoringBar ? renderScoringBar() : ''}
    </div>
  `;
}
