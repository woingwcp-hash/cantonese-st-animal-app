/* =========================================================================
   Module 8: 社交情緒解難屋 (Social Pragmatics & Theory of Mind) — v4.0
   2-step guided social reasoning:
     Step 0: Emotion recognition (DESCRIBES icons)
     Step 1: Best social response (polite HK Cantonese script)
   ========================================================================= */

import { DESCRIBES } from '../data/lexicon.js';
import { SOCIAL_ITEMS } from '../data/socialItems.js';
import { assetUrl, renderIconImg, renderSpeakerSvg } from '../engine/art.js';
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

export function renderSocial(state, renderTextLabel) {
  const item = state.socialCurrent || SOCIAL_ITEMS[0];
  const step = state.socialStep || 0; // 0: feeling, 1: action
  const kidFocus = !!state.settings.kidFocusMode;
  const hasActiveBadge = !!(state.settings.expressiveMode || state.promptLevel > 0);
  const showExpressiveCover = state.settings.expressiveMode && !state.choicesRevealed && !state.socialCompleted;

  const toolbarHtml = renderClinicalToolbar({
    expressiveMode: state.settings.expressiveMode,
    promptLevel: state.promptLevel,
    showPrompt: !state.socialCompleted
  });

  const pickerHtml = `
    <div class="flex flex-wrap items-center gap-1.5 mt-2">
      ${SOCIAL_ITEMS.map((sc) => `
        <button type="button" class="st-check-chip !min-h-[32px] !py-0.5 !px-2.5 !text-xs !rounded-full ${item.id === sc.id ? 'checked' : ''}" data-action="social-pick" data-id="${sc.id}">
          ${sc.title}
        </button>
      `).join('')}
    </div>
  `;

  const clueText = state.promptLevel >= 3
    ? `參考句：「${item.modelSentence}」`
    : (step === 0 ? item.clueHint : `諗吓邊句說話最有禮貌同可以幫到朋友？`);

  const titlePill = `<span class="px-2 py-0.5 rounded-full text-[11px] sm:text-xs font-extrabold whitespace-nowrap" style="background:#FEF3C7;color:#92400E;border:2px solid #FCD34D;">${item.title}・第 ${state.socialCompleted ? 2 : step + 1}/2 步</span>`;

  const headerHtml = kidFocus
    ? `
      <div class="st-focus-header mb-2.5">
        <div class="min-w-0 flex flex-wrap items-center gap-1.5">
          <span class="text-lg sm:text-xl font-black shrink-0" style="color:#9A3412;">💛 社交情緒解難屋</span>
          ${titlePill}
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          ${renderFocusAdjustButton(state.focusTrayOpen, hasActiveBadge)}
          <button type="button" class="st-btn !min-h-[38px] sm:!min-h-[40px] !px-3 sm:!px-3.5 !rounded-full !text-xs sm:!text-sm st-btn-amber" data-action="social-replay-q">
            ${renderSpeakerSvg('w-4 h-4')}
            <span>讀情境</span>
          </button>
        </div>
      </div>
      ${renderFocusDrawer(state, `${toolbarHtml}${pickerHtml}`)}
    `
    : `
      <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
        <div class="min-w-0 flex flex-wrap items-center gap-1.5">
          <span class="text-xl font-black shrink-0" style="color:#9A3412;">💛 社交情緒解難屋</span>
          ${titlePill}
        </div>
        <button type="button" class="st-btn !min-h-[40px] !px-3.5 !rounded-full !text-xs sm:!text-sm st-btn-amber" data-action="social-replay-q">
          ${renderSpeakerSvg('w-4 h-4')}
          <span>讀情境</span>
        </button>
      </div>
      ${toolbarHtml}
      <div class="mb-2.5">${pickerHtml}</div>
    `;

  const imgSrc = assetUrl(item.img);
  let interactionHtml = '';

  if (state.socialCompleted) {
    interactionHtml = `
      <div class="st-card p-4 sm:p-5 text-center max-w-[860px] mx-auto space-y-3" style="background:#F0FDF4;border-color:#22C55E;">
        <div class="text-xs sm:text-sm font-extrabold" style="color:#166534;">${item.feelingWhy}</div>
        <div class="text-lg sm:text-2xl font-black leading-relaxed" style="color:#14532D;">${item.modelSentence}</div>
        ${state.settings.textMode === 'jyutping' ? `<div class="st-jyutping">${item.modelJyut}</div>` : ''}
        <div class="flex flex-wrap items-center justify-center gap-2.5">
          <button type="button" class="st-btn st-btn-amber" data-action="social-replay-ans">
            ${renderSpeakerSvg('w-5 h-5')}
            <span>跟我講一次</span>
          </button>
          ${renderRecorderWidget(state.recStatus, 'rabbit')}
          <button type="button" class="st-btn st-btn-green" data-action="social-next">
            <span>下一個情境 →</span>
          </button>
        </div>
      </div>
    `;
  } else if (showExpressiveCover) {
    interactionHtml = renderExpressiveCover({
      recStatus: state.recStatus,
      promptText: '望住幅圖，先自己講出「佢咩感受」同「你會點講／點做」！',
      speakAction: 'social-replay-q'
    });
  } else if (step === 0) {
    const showHint = state.socialMistakes >= 2 || state.promptLevel >= 1;
    const choices = state.socialFeelingChoices || [item.feelingTarget, ...item.feelingDistractors];
    interactionHtml = `
      <div class="max-w-[860px] mx-auto">
        <div class="st-card p-3 mb-3 text-center" style="background:#FFFBEB;border-color:#FCD34D;">
          <div class="text-sm sm:text-base font-bold mb-1" style="color:#6E5C4E;">${state.settings.textMode === 'none' ? '🔊 按「讀情境」聽故仔！' : item.situation}</div>
          <div class="text-lg sm:text-xl font-black" style="color:#92400E;">第一步：${item.feelingQ}</div>
        </div>
        ${showHint ? `<div class="text-center text-xs font-extrabold mb-2" style="color:#B45309;">✨ 睇吓發光嗰個感受表情</div>` : ''}
        <div class="st-choice-grid-3">
          ${choices.map((fid) => {
            const ds = DESCRIBES[fid] || DESCRIBES.happy;
            const isHint = showHint && fid === item.feelingTarget;
            const isWig = state.socialWiggleId === fid;
            return `
              <button type="button" class="st-choice-card cs-describe ${isHint ? 'anim-hint-glow' : ''} ${isWig ? 'anim-wiggle' : ''}" data-action="social-feeling" data-id="${fid}">
                ${renderIconImg(ds.icon, 'w-full max-w-[92px] aspect-square sm:w-28 sm:h-28 sm:max-w-none')}
                ${renderTextLabel(ds.label, ds.jyutping)}
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  } else {
    const showHint = state.socialMistakes >= 2 || state.promptLevel >= 1;
    const choices = state.socialActionChoices || item.actionChoices;
    interactionHtml = `
      <div class="max-w-[860px] mx-auto">
        <div class="st-card p-3 mb-3 text-center space-y-1" style="background:#F0FDFA;border-color:#5EEAD4;">
          <div class="text-xs sm:text-sm font-extrabold" style="color:#115E59;">✅ 搵啱感受！${item.feelingWhy}</div>
          <div class="text-lg sm:text-xl font-black" style="color:#134E4A;">第二步：${item.actionQ}</div>
        </div>
        ${state.socialFeedback ? `<div class="mb-2 text-center text-xs sm:text-sm font-extrabold px-3 py-1.5 rounded-xl" style="background:#FFFBEB;color:#92400E;border:2px solid #FCD34D;">${state.socialFeedback}</div>` : ''}
        <div class="st-social-actions">
          ${choices.map((ch) => {
            const isHint = showHint && ch.isBest;
            const isWig = state.socialWiggleId === ch.id;
            return `
              <button type="button" class="st-social-action-card ${isHint ? 'anim-hint-glow' : ''} ${isWig ? 'anim-wiggle' : ''}" data-action="social-action" data-id="${ch.id}">
                <div class="text-base sm:text-lg font-black text-left" style="color:#2B231D;">${ch.label}</div>
                ${state.settings.textMode === 'jyutping' ? `<div class="st-jyutping text-left">${ch.jyutping}</div>` : ''}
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

      <div class="st-split-work">
        <div class="st-split-media">
          <div class="st-stage max-w-[580px] mx-auto mb-3">
            ${renderZoomTriggerBtn({ title: item.title, src: imgSrc })}
            <div class="st-scene-composer">
              <img src="${imgSrc}" alt="${item.title}" class="w-full h-full object-cover block select-none pointer-events-none" draggable="false" />
            </div>
          </div>
        </div>

        <div class="st-split-panel">
          ${interactionHtml}
        </div>
      </div>
      ${state.settings.scoringBar ? renderScoringBar() : ''}
    </div>
  `;
}
