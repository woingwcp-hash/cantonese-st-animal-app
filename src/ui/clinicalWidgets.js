/* =========================================================================
   Shared Clinical Teaching Widgets (Direction 1)
   - Expressive "先講後睇" toggle & cover panel
   - 3-Tier Prompting Hierarchy button & clue banner
   - Voice Self-Recorder ("錄自己把聲" / "聽返自己講")
   ========================================================================= */

import { renderSpeakerSvg, renderAnimalImg } from '../engine/art.js';

export function renderEmphasisBtn(action, label = '🎯 重讀關鍵詞') {
  return `
    <button type="button" class="st-btn !min-h-[38px] !px-3.5 !rounded-full !text-xs sm:!text-sm" style="background:#FFF7ED;border-color:#FB923C;color:#9A3412;" data-action="${action}">
      <span>${label}</span>
    </button>
  `;
}

export function renderRecorderWidget(recStatus = 'idle', petAnimalId = 'dog') {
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
      ${isRec ? `
        <div class="st-voice-pet-wrap" role="status" aria-live="polite">
          <div id="st-voice-pet" class="st-voice-pet">${renderAnimalImg(petAnimalId, 'w-10 h-10')}</div>
          <div class="flex flex-col gap-1 min-w-[96px]">
            <div class="st-voice-meter"><div id="st-voice-meter-fill" class="st-voice-meter-fill" style="width:6%;"></div></div>
            <span id="st-voice-status" class="text-[11px] font-black leading-none" style="color:#9A3412;">開聲講嘢呀！</span>
          </div>
        </div>
      ` : ''}
      ${(isReady || isPlaying) ? `
        <button type="button" class="st-btn !min-h-[40px] !px-3.5 !rounded-full !text-xs sm:!text-sm st-btn-blue" data-action="rec-play" ${isPlaying ? 'disabled' : ''}>
          <span>${isPlaying ? '🔊 播放緊…' : '▶️ 聽返自己講'}</span>
        </button>
      ` : ''}
    </div>
  `;
}

export function renderClinicalToolbar({ expressiveMode, promptLevel = 0, showPrompt = true, showExpressive = true, extraHtml = '' }) {
  return `
    <div class="flex flex-wrap items-center gap-1.5 mb-2.5">
      ${showExpressive ? `
        <button type="button" class="st-pill-tab !min-h-[36px] !px-3 !py-1 !text-xs sm:!text-sm ${expressiveMode ? '!bg-[#EDE9FE] !border-[#8B5CF6] !text-[#4C1D95]' : ''}" data-action="toggle-expressive" aria-pressed="${expressiveMode}">
          <span>${expressiveMode ? '🎤 先講後睇：開' : '🎤 先講後睇'}</span>
        </button>
      ` : ''}
      ${showPrompt ? `
        <button type="button" class="st-pill-tab !min-h-[36px] !px-3 !py-1 !text-xs sm:!text-sm ${promptLevel > 0 ? '!bg-[#FEF3C7] !border-[#F59E0B] !text-[#78350F]' : ''}" data-action="clinical-prompt">
          <span>💡 提示${promptLevel > 0 ? ` ${promptLevel}/3` : ''}</span>
        </button>
      ` : ''}
      ${extraHtml}
    </div>
  `;
}

export function renderFocusAdjustButton(focusTrayOpen, hasActiveBadge = false) {
  return `
    <button type="button" class="st-focus-adjust-btn ${focusTrayOpen ? 'is-open' : ''}" data-action="toggle-focus-tray" aria-expanded="${!!focusTrayOpen}" aria-label="${focusTrayOpen ? '收起本題調整' : '展開本題調整'}">
      <span>${focusTrayOpen ? '✕ 收起' : '⚙️ 調整'}</span>
      ${!focusTrayOpen && hasActiveBadge ? '<span class="st-focus-dot" aria-hidden="true"></span>' : ''}
    </button>
  `;
}

export function renderFocusDrawer(state, innerHtml) {
  if (!state.settings.kidFocusMode || !state.focusTrayOpen) return '';
  const mode = state.settings.textMode;
  const modeLabel = mode === 'none' ? '🖼️ 純圖' : (mode === 'text' ? '字 繁體' : '拼 粵拼');
  return `
    <div class="st-focus-drawer" role="region" aria-label="大人本題調整">
      <div class="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2.5 border-b" style="border-color:#EFE4D2;">
        <span class="text-xs sm:text-sm font-black" style="color:#5E4C3E;">⚙️ 大人本題調整</span>
        <div class="flex flex-wrap items-center gap-1.5">
          <button type="button" class="st-pill-tab !min-h-[32px] !px-2.5 !py-0.5 !text-xs" data-action="cycle-text-mode" aria-label="切換文字顯示模式" style="background:#FFF7ED;border-color:#FDBA74;color:#9A3412;">
            ${modeLabel}
          </button>
          <button type="button" class="st-pill-tab !min-h-[32px] !px-2.5 !py-0.5 !text-xs" data-action="toggle-kid-focus">
            🔓 展開全部控制列
          </button>
        </div>
      </div>
      ${innerHtml}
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

function escAttr(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function renderZoomTriggerBtn({ title = '放大細睇圖卡', src = '', posClass = '' } = {}) {
  return `
    <button type="button" class="st-zoom-fab ${posClass}" data-no-drag="true" data-action="zoom-open" ${src ? `data-src="${escAttr(src)}"` : 'data-zoom-stage="true"'} data-title="${escAttr(title)}" aria-label="放大細睇圖片" title="放大細睇（支援拖放移動）">
      <span aria-hidden="true">🔍</span><span class="hidden sm:inline">放大</span>
    </button>
  `;
}
