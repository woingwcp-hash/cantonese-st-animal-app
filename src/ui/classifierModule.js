import { CLASSIFIER_MAP, QTY_WORDS } from '../data/lexicon.js';
import {
  renderAnimalImg,
  renderShopItemImgs,
  renderClassifierIconSvg,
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

export function renderClassifier(state) {
  const { item, qty, customerId } = state.clfCurrent;
  const qtyObj = QTY_WORDS[qty];
  const showHint = !state.clfCompleted && (state.clfMistakes >= 2 || state.promptLevel >= 1);
  const gridCls = state.clfChoices.length === 2 ? 'st-choice-grid-2' : (state.clfChoices.length === 3 ? 'st-choice-grid-3' : 'st-choice-grid-4');
  const showExpressiveCover = state.settings.expressiveMode && !state.choicesRevealed && !state.clfCompleted;
  const clueInfo = CLASSIFIER_MAP[item.classifier];
  const clueText = state.promptLevel >= 3
    ? `完整答案：「${qtyObj.word}${item.classifier}${item.name}！」`
    : `佢嘅形狀提示：「${clueInfo?.hint || ''}」嘅量詞！`;
  const kidFocus = !!state.settings.kidFocusMode;
  const hasActiveBadge = !!(state.settings.expressiveMode || state.promptLevel > 0);
  const toolbarHtml = renderClinicalToolbar({
    expressiveMode: state.settings.expressiveMode,
    promptLevel: state.promptLevel,
    showPrompt: !state.clfCompleted
  });

  return `
    <div class="st-container">
      ${kidFocus ? `
        <div class="st-focus-header mb-2.5">
          <span class="text-lg sm:text-xl font-black" style="color:#2B231D;">動物量詞小商店</span>
          <div class="flex items-center gap-1.5 shrink-0">
            ${renderFocusAdjustButton(state.focusTrayOpen, hasActiveBadge)}
            <button type="button" class="st-btn !min-h-[38px] sm:!min-h-[40px] !px-3 sm:!px-3.5 !rounded-full !text-xs sm:!text-sm st-btn-amber" data-action="clf-replay-q">
              ${renderSpeakerSvg('w-4 h-4')}
              <span>讀題目</span>
            </button>
          </div>
        </div>
        ${renderFocusDrawer(state, toolbarHtml)}
      ` : `
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <span class="text-xl font-black" style="color:#2B231D;">動物量詞小商店</span>
          <button type="button" class="st-btn !min-h-[40px] !px-3.5 !rounded-full !text-xs sm:!text-sm st-btn-amber" data-action="clf-replay-q">
            ${renderSpeakerSvg('w-4 h-4')}
            <span>讀題目</span>
          </button>
        </div>
        ${toolbarHtml}
      `}
      ${renderPromptBanner(state.promptLevel, clueText)}

      <div class="st-split-work">
        <div class="st-split-media">
          <div class="st-card p-4 sm:p-5 mb-3 max-w-[860px] mx-auto" style="background:linear-gradient(180deg,#FFFDF7 0%,#FFF5E1 100%);">
            <div class="flex items-center justify-center gap-3 mb-2">
              <div class="shrink-0 hidden sm:block">
                ${renderAnimalImg(customerId, 'w-24 h-24', state.clfCompleted ? 'svg-bob' : '')}
              </div>
              <div class="flex-1 text-center">
                ${renderShopItemImgs(item, qty)}
              </div>
            </div>
            <div class="mt-3 flex flex-wrap items-center justify-center gap-2 text-lg sm:text-2xl font-black">
              <span class="px-3 py-1.5 rounded-2xl" style="background:#FFFFFF;border:2.5px solid #E5D5BF;">
                ${qtyObj.word}${state.settings.textMode === 'jyutping' ? `<span class="block st-jyutping">${qtyObj.jyutping}</span>` : ''}
              </span>
              <span class="px-4 py-1.5 rounded-2xl min-w-[68px] text-center" style="${state.clfCompleted ? 'background:#DCFCE7;border:3px solid #22C55E;color:#14532D;' : 'background:#FEF9C3;border:3px dashed #EAB308;color:#854D0E;'}">
                ${state.clfCompleted ? item.classifier : '？'}
                ${state.clfCompleted && state.settings.textMode === 'jyutping' ? `<span class="block st-jyutping">${CLASSIFIER_MAP[item.classifier].jyutping}</span>` : ''}
              </span>
              <span class="px-3 py-1.5 rounded-2xl" style="background:#FFFFFF;border:2.5px solid #E5D5BF;">
                ${item.name}${state.settings.textMode === 'jyutping' ? `<span class="block st-jyutping">${item.jyutping}</span>` : ''}
              </span>
            </div>
          </div>
        </div>

        <div class="st-split-panel">
          ${state.clfCompleted ? `
            <div class="st-card p-4 text-center max-w-[860px] mx-auto space-y-3" style="background:#F0FDF4;border-color:#22C55E;">
              <div class="text-xl sm:text-2xl font-black" style="color:#14532D;">係喇！${qtyObj.word}${item.classifier}${item.name}！</div>
              <div class="flex flex-wrap items-center justify-center gap-2">
                <button type="button" class="st-btn !min-h-[44px] !px-4 !text-sm st-btn-amber" data-action="clf-replay-ans">
                  ${renderSpeakerSvg('w-4 h-4')}
                  <span>跟我講一次</span>
                </button>
                ${renderEmphasisBtn('clf-replay-emph', '🎯 重讀量詞')}
                ${renderRecorderWidget(state.recStatus, customerId)}
                <button type="button" class="st-btn !min-h-[44px] !px-4 !text-sm st-btn-green" data-action="clf-next">
                  <span>下一題 →</span>
                </button>
              </div>
            </div>
          ` : (showExpressiveCover ? renderExpressiveCover({
            recStatus: state.recStatus,
            promptText: '先自己講出「數量＋量詞＋物件」，再撳下面掣！',
            speakAction: 'clf-replay-q'
          }) : `
            <div class="max-w-[860px] mx-auto">
              <div class="flex items-center justify-between mb-2">
                <span class="text-sm font-black" style="color:#6E5C4E;">${item.kind === 'animal' ? '揀啱嘅量詞數吓動物朋友啦！' : '揀啱嘅量詞幫動物買嘢啦！'}</span>
                ${showHint ? `<span class="text-xs font-extrabold" style="color:#B45309;">✨ 睇吓發光嗰張卡</span>` : ''}
              </div>
              <div class="${gridCls}">
                ${state.clfChoices.map((cls) => {
                  const info = CLASSIFIER_MAP[cls];
                  const isHint = showHint && cls === item.classifier;
                  const isWig = state.clfWiggleId === cls;
                  return `
                    <button type="button" class="st-choice-card ${isHint ? 'anim-hint-glow' : ''} ${isWig ? 'anim-wiggle' : ''}" data-action="clf-choice" data-cls="${cls}">
                      ${renderClassifierIconSvg(cls, 'w-14 h-14 sm:w-16 sm:h-16')}
                      <div class="text-3xl font-black leading-none" style="color:#2B231D;">${cls}</div>
                      ${state.settings.textMode === 'jyutping' ? `<div class="st-jyutping">${info.jyutping}</div>` : ''}
                      ${state.settings.textMode !== 'none' ? `<div class="text-xs sm:text-sm font-bold" style="color:#6E5C4E;">${info.hint}</div>` : ''}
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
