/* =========================================================================
   Shared Clinical Teaching Widgets (Direction 1)
   - Expressive "先講後睇" toggle & cover panel
   - 3-Tier Prompting Hierarchy button & clue banner
   - Voice Self-Recorder ("錄自己把聲" / "聽返自己講")
   ========================================================================= */

import { renderSpeakerSvg } from '../engine/art.js';

export function renderRecorderWidget(recStatus = 'idle') {
  if (recStatus === 'denied') {
    return `<span class="text-xs font-bold px-2.5 py-1 rounded-full" style="background:#FFF7ED;color:#9A3412;border:1.5px solid #FDBA74;">裝置未開啟咪高峰權限</span>`;
  }
  const isRec = recStatus === 'recording';
  const isReady = recStatus === 'ready';
  const isPlaying = recStatus === 'playing';
  return `
    <div class="st-recorder-bar">
      <button type="button" class="st-btn !min-h-[40px] !px-3.5 !rounded-full !text-xs sm:!text-sm ${isRec ? 'st-rec-active' : ''}" data-action="${isRec ? 'rec-stop' : 'rec-start'}">
        <span>${isRec ? '⏹️' : '🎙️'}</span>
        <span>${isRec ? '停止錄音' : '錄自己把聲'}</span>
      </button>
      ${(isReady || isPlaying) ? `
        <button type="button" class="st-btn !min-h-[40px] !px-3.5 !rounded-full !text-xs sm:!text-sm st-btn-blue" data-action="rec-play" ${isPlaying ? 'disabled' : ''}>
          <span>${isPlaying ? '🔊 播放緊…' : '▶️ 聽返自己講'}</span>
        </button>
      ` : ''}
    </div>
  `;
}

export function renderClinicalToolbar({ expressiveMode, promptLevel = 0, showPrompt = true, extraHtml = '' }) {
  return `
    <div class="flex flex-wrap items-center gap-1.5 mb-2.5">
      <button type="button" class="st-pill-tab !min-h-[36px] !px-3 !py-1 !text-xs sm:!text-sm ${expressiveMode ? '!bg-[#EDE9FE] !border-[#8B5CF6] !text-[#4C1D95]' : ''}" data-action="toggle-expressive" aria-pressed="${expressiveMode}">
        <span>${expressiveMode ? '🎤 先講後睇：開' : '🎤 先講後睇'}</span>
      </button>
      ${showPrompt ? `
        <button type="button" class="st-pill-tab !min-h-[36px] !px-3 !py-1 !text-xs sm:!text-sm ${promptLevel > 0 ? '!bg-[#FEF3C7] !border-[#F59E0B] !text-[#78350F]' : ''}" data-action="clinical-prompt">
          <span>💡 提示${promptLevel > 0 ? ` ${promptLevel}/3` : ''}</span>
        </button>
      ` : ''}
      ${extraHtml}
    </div>
  `;
}

export function renderPromptBanner(promptLevel, clueText = '') {
  if (!promptLevel || promptLevel < 2 || !clueText) return '';
  const tierLabel = promptLevel === 2 ? '提示 2（開頭／線索）' : '提示 3（完整示範）';
  return `
    <div class="max-w-[860px] mx-auto mb-2.5 px-3.5 py-2 rounded-2xl border-2 text-xs sm:text-sm font-extrabold flex flex-wrap items-center gap-2" style="background:#FFFBEB;border-color:#F59E0B;color:#78350F;">
      <span class="px-2 py-0.5 rounded-full text-[11px]" style="background:#FDE68A;">${tierLabel}</span>
      <span>${clueText}</span>
    </div>
  `;
}

export function renderExpressiveCover({ recStatus, promptText = '先望住幅圖自己講一次，再撳下面掣！', speakAction = '' }) {
  return `
    <div class="st-card p-4 sm:p-5 text-center max-w-[860px] mx-auto space-y-3" style="background:linear-gradient(180deg,#FAF5FF 0%,#FFFFFF 100%);border-color:#C4B5FD;">
      <div class="text-base sm:text-lg font-black" style="color:#4C1D95;">🎤 ${promptText}</div>
      <div class="flex flex-wrap items-center justify-center gap-2">
        ${speakAction ? `
          <button type="button" class="st-btn !min-h-[40px] !px-3.5 !rounded-full !text-xs sm:!text-sm st-btn-amber" data-action="${speakAction}">
            ${renderSpeakerSvg('w-4 h-4')}<span>讀題目</span>
          </button>
        ` : ''}
        ${renderRecorderWidget(recStatus)}
      </div>
      <div class="flex flex-wrap items-center justify-center gap-2.5 pt-1">
        <button type="button" class="st-btn st-btn-blue !min-h-[46px] !px-5 !text-sm sm:!text-base" data-action="reveal-choices">
          <span>👀 顯示選項</span>
        </button>
        <button type="button" class="st-btn st-btn-green !min-h-[46px] !px-5 !text-sm sm:!text-base" data-action="expressive-pass">
          <span>✅ 講得啱・直接過關</span>
        </button>
      </div>
    </div>
  `;
}
