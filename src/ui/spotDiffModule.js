/* =========================================================================
   Module 7: 動物找不同 (Spot the Difference) — v3.3
   Features:
   - Synced zoom & drag-to-pan across Picture A and Picture B (iPad friendly!)
   - Tap either picture to mark a found difference -> mirrored green rings
   - Authentic Cantonese comparison model sentences + Expressive "先講後睇"
   - 3-tier hints, Voice Self-Recorder, Kid Focus Mode & single-image Zoom
   ========================================================================= */

import { SPOT_DIFF_ITEMS } from '../data/spotDiffItems.js';
import { assetUrl, renderSpeakerSvg } from '../engine/art.js';
import { renderScoringBar } from './topBar.js';
import {
  renderClinicalToolbar,
  renderFocusAdjustButton,
  renderFocusDrawer,
  renderPromptBanner,
  renderRecorderWidget,
  renderZoomTriggerBtn
} from './clinicalWidgets.js';

function renderMarkers(item, foundIds, hintDiffId, missPos, paneKey) {
  const foundHtml = item.diffs.map((d, idx) => {
    if (!foundIds.includes(d.id)) return '';
    return `
      <span class="st-spotdiff-ring is-found" style="left:${d.x}%;top:${d.y}%;width:${d.r * 2}%;aspect-ratio:1/1;" aria-label="已搵到第 ${idx + 1} 個唔同">
        <span class="st-spotdiff-num">${idx + 1}</span>
      </span>
    `;
  }).join('');

  const hintDiff = hintDiffId ? item.diffs.find((d) => d.id === hintDiffId) : null;
  const hintHtml = hintDiff
    ? `<span class="st-spotdiff-ring is-hint" style="left:${hintDiff.x}%;top:${hintDiff.y}%;width:${hintDiff.r * 2.15}%;aspect-ratio:1/1;" aria-hidden="true"></span>`
    : '';

  const missHtml = missPos && missPos.pane === paneKey
    ? `<span class="st-spotdiff-miss" style="left:${missPos.x}%;top:${missPos.y}%;" aria-hidden="true"></span>`
    : '';

  return `${foundHtml}${hintHtml}${missHtml}`;
}

export function renderSpotDiff(state) {
  const item = state.spotDiffCurrent || SPOT_DIFF_ITEMS[0];
  const foundIds = state.spotDiffFoundIds || [];
  const total = item.diffs.length;
  const foundCount = foundIds.length;
  const remaining = item.diffs.filter((d) => !foundIds.includes(d.id));
  const nextHint = remaining[0] || null;
  const kidFocus = !!state.settings.kidFocusMode;
  const hasActiveBadge = !!(state.settings.expressiveMode || state.promptLevel > 0);
  const zoom = state.spotDiffZoom || 1;
  const panX = state.spotDiffPanX || 0;
  const panY = state.spotDiffPanY || 0;
  const zoomPct = Math.round(zoom * 100);

  let clueText = '';
  if (nextHint && state.promptLevel === 2) {
    clueText = `${nextHint.regionHint} ${nextHint.clueHint}`;
  } else if (nextHint && state.promptLevel >= 3) {
    clueText = `睇吓閃緊嘅黃圈！${nextHint.clueHint}`;
  } else if (nextHint && state.promptLevel === 1) {
    clueText = nextHint.regionHint;
  }

  const toolbarHtml = renderClinicalToolbar({
    expressiveMode: state.settings.expressiveMode,
    promptLevel: state.promptLevel,
    showPrompt: !state.spotDiffCompleted
  });

  const scenePickerHtml = `
    <div class="flex flex-wrap items-center gap-1.5 mt-2">
      ${SPOT_DIFF_ITEMS.map((pz) => `
        <button type="button" class="st-check-chip !min-h-[32px] !py-0.5 !px-2.5 !text-xs !rounded-full ${item.id === pz.id ? 'checked' : ''}" data-action="spotdiff-pick" data-id="${pz.id}">
          ${pz.title}（${pz.diffs.length}）
        </button>
      `).join('')}
    </div>
  `;

  const progressPill = `<span class="px-2 py-0.5 rounded-full text-[11px] sm:text-xs font-extrabold whitespace-nowrap" style="background:#FEF3C7;color:#92400E;border:2px solid #FCD34D;">${item.title}・${foundCount}/${total}</span>`;

  const headerHtml = kidFocus
    ? `
      <div class="st-focus-header mb-2.5">
        <div class="min-w-0 flex flex-wrap items-center gap-1.5">
          <span class="text-lg sm:text-xl font-black shrink-0" style="color:#9A3412;">🔎 動物找不同</span>
          ${progressPill}
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          ${renderFocusAdjustButton(state.focusTrayOpen, hasActiveBadge)}
          <button type="button" class="st-btn !min-h-[38px] sm:!min-h-[40px] !px-3 sm:!px-3.5 !rounded-full !text-xs sm:!text-sm st-btn-amber" data-action="spotdiff-replay-q">
            ${renderSpeakerSvg('w-4 h-4')}
            <span>讀提示</span>
          </button>
        </div>
      </div>
      ${renderFocusDrawer(state, `${toolbarHtml}${scenePickerHtml}`)}
    `
    : `
      <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
        <div class="min-w-0 flex flex-wrap items-center gap-1.5">
          <span class="text-xl font-black shrink-0" style="color:#9A3412;">🔎 動物找不同</span>
          ${progressPill}
        </div>
        <button type="button" class="st-btn !min-h-[40px] !px-3.5 !rounded-full !text-xs sm:!text-sm st-btn-amber" data-action="spotdiff-replay-q">
          ${renderSpeakerSvg('w-4 h-4')}
          <span>讀提示</span>
        </button>
      </div>
      ${toolbarHtml}
      <div class="mb-2.5">${scenePickerHtml}</div>
    `;

  const lastDiff = state.spotDiffLastFoundId
    ? item.diffs.find((d) => d.id === state.spotDiffLastFoundId)
    : null;
  const lastDiffIdx = lastDiff ? item.diffs.indexOf(lastDiff) + 1 : 0;

  let feedbackHtml = '';
  if (state.spotDiffCompleted) {
    feedbackHtml = `
      <div class="st-card p-4 sm:p-5 text-center max-w-[960px] mx-auto mt-3 space-y-3" style="background:#F0FDF4;border-color:#22C55E;">
        <div class="text-xl sm:text-2xl font-black" style="color:#14532D;">🎉 好眼力呀！${total} 個唔同全部搵晒！</div>
        <div class="text-left space-y-1.5 max-w-[720px] mx-auto">
          ${item.diffs.map((d, idx) => `
            <div class="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl border text-xs sm:text-sm font-bold" style="background:#FFFFFF;border-color:#BBF7D0;color:#14532D;">
              <span><strong class="mr-1 px-1.5 py-0.5 rounded-full text-white" style="background:#16A34A;">${idx + 1}</strong><span class="mr-1.5 text-[11px] opacity-75">(${d.tag})</span>${d.sentence}</span>
              <button type="button" class="st-btn !min-h-[30px] !px-2.5 !py-0 !rounded-full !text-xs st-btn-amber" data-action="spotdiff-speak-diff" data-id="${d.id}">
                ${renderSpeakerSvg('w-3.5 h-3.5')}<span>讀</span>
              </button>
            </div>
          `).join('')}
        </div>
        <div class="flex flex-wrap items-center justify-center gap-2.5 pt-1">
          <button type="button" class="st-btn st-btn-amber" data-action="spotdiff-speak-all">
            ${renderSpeakerSvg('w-5 h-5')}
            <span>讀晒全部唔同</span>
          </button>
          ${renderRecorderWidget(state.recStatus)}
          <button type="button" class="st-btn st-btn-green" data-action="spotdiff-next">
            <span>下一關找不同 →</span>
          </button>
        </div>
      </div>
    `;
  } else if (lastDiff) {
    const hideSentence = state.settings.expressiveMode && !state.spotDiffRevealed;
    const tagChoices = state.spotDiffTagChoices || [];
    const tagStatus = state.spotDiffTagStatus || ''; // '' | 'ok' | 'retry'
    feedbackHtml = `
      <div class="st-card p-3.5 sm:p-4 max-w-[960px] mx-auto mt-3 space-y-2.5" style="background:#F0FDF4;border-color:#22C55E;">
        <div class="flex flex-wrap items-center justify-center gap-2 text-center">
          <span class="px-2.5 py-0.5 rounded-full text-xs font-black text-white" style="background:#16A34A;">✅ 第 ${lastDiffIdx} 個唔同・${hideSentence ? '猜吓邊類' : lastDiff.tag}</span>
          ${hideSentence
            ? `<span class="text-sm sm:text-base font-black" style="color:#4C1D95;">🎤 試吓講出兩幅圖呢度有乜唔同！</span>`
            : `<span class="text-sm sm:text-lg font-black" style="color:#14532D;">${lastDiff.sentence}</span>`}
        </div>
        ${!hideSentence && state.settings.textMode === 'jyutping' ? `<div class="text-center st-jyutping">${lastDiff.jyutping}</div>` : ''}
        ${tagChoices.length ? `
          <div class="flex flex-wrap items-center justify-center gap-1.5 pt-1">
            <span class="text-[11px] sm:text-xs font-black" style="color:#166534;">🏷️ 對比詞彙小挑戰：</span>
            ${tagChoices.map((tg) => {
              const isPickedOk = tagStatus === 'ok' && tg === lastDiff.tag;
              const isWig = state.spotDiffTagWiggle === tg;
              return `
                <button type="button" class="st-pill-tab !min-h-[32px] !px-2.5 !py-0.5 !text-xs ${isPickedOk ? '!bg-[#DCFCE7] !border-[#16A34A] !text-[#14532D]' : ''} ${isWig ? 'anim-wiggle' : ''}" data-action="spotdiff-tag-pick" data-tag="${tg}">
                  ${isPickedOk ? '✅ ' : ''}${tg}
                </button>
              `;
            }).join('')}
          </div>
        ` : ''}
        <div class="flex flex-wrap items-center justify-center gap-2">
          ${hideSentence
            ? `<button type="button" class="st-btn st-btn-blue !min-h-[38px] !px-4 !text-xs sm:!text-sm" data-action="spotdiff-reveal-diff">👀 睇參考句</button>`
            : `<button type="button" class="st-btn st-btn-amber !min-h-[38px] !px-4 !text-xs sm:!text-sm" data-action="spotdiff-speak-diff" data-id="${lastDiff.id}">${renderSpeakerSvg('w-4 h-4')}<span>跟我講一次分別</span></button>`}
          ${renderRecorderWidget(state.recStatus)}
        </div>
      </div>
    `;
  } else {
    feedbackHtml = `
      <div class="text-center text-xs sm:text-sm font-extrabold mt-2.5" style="color:#6E5C4E;">
        ${state.settings.textMode === 'none' ? '🔊 按「讀提示」，然後直接撳兩幅圖唔同嘅地方！' : item.prompt}
      </div>
    `;
  }

  const hintDiffId = !state.spotDiffCompleted && state.promptLevel >= 3 && nextHint ? nextHint.id : null;
  const srcA = assetUrl(item.imgA);
  const srcB = assetUrl(item.imgB);
  const transformStyle = `transform:translate3d(${panX.toFixed(1)}px,${panY.toFixed(1)}px,0) scale(${zoom.toFixed(3)});`;
  const loupeOn = Boolean(state.spotDiffLoupeMode);

  return `
    <div class="st-container st-container-wide">
      ${headerHtml}
      ${state.promptLevel >= 1 && clueText ? `
        <div class="max-w-[960px] mx-auto mb-2.5 px-3.5 py-2 rounded-2xl border-2 text-xs sm:text-sm font-extrabold flex flex-wrap items-center gap-2" style="background:#FFFBEB;border-color:#F59E0B;color:#78350F;">
          <span class="px-2 py-0.5 rounded-full text-[11px]" style="background:#FDE68A;">提示 ${state.promptLevel}/3</span>
          <span>${clueText}</span>
        </div>
      ` : renderPromptBanner(state.promptLevel, clueText)}

      <div class="st-spotdiff-toolbar">
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="text-xs sm:text-sm font-black" style="color:#5E4C3E;">🔍 同步放大：</span>
          <button type="button" class="st-sd-zoom-btn" data-action="spotdiff-zoom-out" aria-label="縮小" ${zoom <= 1.01 ? 'disabled' : ''}>➖</button>
          <span class="st-sd-zoom-pct" id="st-sd-zoom-pct">${zoomPct}%</span>
          <button type="button" class="st-sd-zoom-btn" data-action="spotdiff-zoom-in" aria-label="放大" ${zoom >= 2.99 ? 'disabled' : ''}>➕</button>
          <button type="button" class="st-sd-zoom-btn !px-2.5" data-action="spotdiff-zoom-reset" aria-label="重設大小">↺ 重設</button>
          <button type="button" class="st-sd-zoom-btn !px-3 ${loupeOn ? 'is-loupe-on' : ''}" data-action="spotdiff-toggle-loupe" aria-pressed="${loupeOn}">🔬 放大鏡${loupeOn ? '：開' : ''}</button>
        </div>
        <span class="text-[11px] sm:text-xs font-bold" style="color:#6E5C4E;">
          ${loupeOn ? '🔬 喺圖面移動手指／滑鼠睇雙圖放大鏡，輕撳一樣可以圈選！' : (zoom > 1.01 ? '✋ 拖動兩幅圖同步細睇！輕撳圈出唔同' : '可直接輕撳圈出唔同（支援雙指捏合放大）')}
        </span>
      </div>

      <div class="st-spotdiff-grid">
        <div class="st-spotdiff-card">
          <span class="st-spotdiff-label">圖一</span>
          ${renderZoomTriggerBtn({ title: `${item.title}（圖一）`, src: srcA, posClass: 'st-zoom-fab-sm' })}
          <div class="st-spotdiff-frame ${zoom > 1.01 ? 'is-zoomed' : ''} ${loupeOn ? 'is-loupe-mode' : ''}" data-spotdiff-pane="a">
            <div class="st-spotdiff-canvas" style="${transformStyle}">
              <img src="${srcA}" alt="${item.title} 圖一" class="w-full h-full object-cover block select-none pointer-events-none" draggable="false" />
              ${renderMarkers(item, foundIds, hintDiffId, state.spotDiffMissPos, 'a')}
            </div>
            <div id="st-sd-loupe-a" class="st-sd-loupe" aria-hidden="true" style="background-image:url('${srcA}');"></div>
          </div>
        </div>

        <div class="st-spotdiff-card">
          <span class="st-spotdiff-label st-spotdiff-label-b">圖二</span>
          ${renderZoomTriggerBtn({ title: `${item.title}（圖二）`, src: srcB, posClass: 'st-zoom-fab-sm' })}
          <div class="st-spotdiff-frame ${zoom > 1.01 ? 'is-zoomed' : ''} ${loupeOn ? 'is-loupe-mode' : ''}" data-spotdiff-pane="b">
            <div class="st-spotdiff-canvas" style="${transformStyle}">
              <img src="${srcB}" alt="${item.title} 圖二" class="w-full h-full object-cover block select-none pointer-events-none" draggable="false" />
              ${renderMarkers(item, foundIds, hintDiffId, state.spotDiffMissPos, 'b')}
            </div>
            <div id="st-sd-loupe-b" class="st-sd-loupe" aria-hidden="true" style="background-image:url('${srcB}');"></div>
          </div>
        </div>
      </div>

      ${feedbackHtml}
      ${state.settings.scoringBar ? renderScoringBar() : ''}
    </div>
  `;
}
