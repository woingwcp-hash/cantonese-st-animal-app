/* =========================================================================
   Module 4: 排程序圖卡（日常程序 & 故事排序） — v3.0
   Supports:
   - 2 sub-categories: 日常程序 (5 routines) & 故事排序 (4 stories)
   - True pointer-event drag-and-drop into ANY empty slot + tap fallback
   - 2 / 3 / 4 / 5-step clinical scaling with authentic HK connectives
   - EDB-inspired 5-badge Story Grammar retell coach + Voice Self-Recorder
   ========================================================================= */

import { SEQ_CATEGORIES, SEQUENCING_STORIES, CONNECTIVES_BY_LEN } from '../data/sequencingItems.js';
import { assetUrl, renderSpeakerSvg } from '../engine/art.js';
import { renderScoringBar } from './topBar.js';
import {
  renderRecorderWidget,
  renderPromptBanner,
  renderFocusAdjustButton,
  renderFocusDrawer
} from './clinicalWidgets.js';

export function buildSeqNarrative(story, stepList, connectives) {
  return stepList.map((st, idx) => `${connectives[idx].label}，${st.narrative}`).join('');
}

export function renderSequencing(state, renderTextLabel) {
  const story = state.seqCurrent;
  const steps = state.seqSteps;
  const len = steps.length;
  const activeCat = state.settings.seqCategory === 'story' ? 'story' : 'routine';
  const catStories = SEQUENCING_STORIES.filter((s) => s.category === activeCat);
  const maxLenForStory = Math.min(5, story.steps.length);
  const connectives = CONNECTIVES_BY_LEN[len] || CONNECTIVES_BY_LEN[3];

  const placedIds = new Set(state.seqPlaced.filter(Boolean).map((s) => s.id));
  const remaining = state.seqPool.filter((s) => !placedIds.has(s.id));
  const nextEmptyIdx = state.seqPlaced.findIndex((s) => s === null);
  const expectedStep = nextEmptyIdx >= 0 ? steps[nextEmptyIdx] : null;
  const showHint = !state.seqCompleted && (state.seqMistakesOnSlot >= 2 || state.promptLevel >= 1);
  const clueText = expectedStep && state.promptLevel >= 2
    ? (state.promptLevel >= 3
      ? `呢格（${connectives[nextEmptyIdx].label}）要放：「${expectedStep.caption}」`
      : `諗吓「${connectives[nextEmptyIdx].label}」會發生咩事？提示：「${expectedStep.caption.slice(0, 2)}…」`)
    : '';

  const gridCls = len === 2
    ? 'st-seq-grid-2'
    : (len === 3 ? 'st-seq-grid-3' : (len === 4 ? 'st-seq-grid-4' : 'st-seq-grid-5'));

  const categoryBar = `
    <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
      <div class="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="排序類別">
        ${SEQ_CATEGORIES.map((cat) => `
          <button type="button" role="tab" aria-selected="${activeCat === cat.id}" class="st-pill-tab !min-h-[38px] !px-3 !text-xs sm:!text-sm ${activeCat === cat.id ? 'active' : ''}" data-action="set-seq-cat" data-cat="${cat.id}">
            ${cat.label}
          </button>
        `).join('')}
        ${!state.seqCompleted ? `
          <button type="button" class="st-pill-tab !min-h-[38px] !px-3 !text-xs sm:!text-sm ${state.promptLevel > 0 ? '!bg-[#FEF3C7] !border-[#F59E0B] !text-[#78350F]' : ''}" data-action="clinical-prompt">
            💡 提示${state.promptLevel > 0 ? ` ${state.promptLevel}/3` : ''}
          </button>
        ` : ''}
      </div>
      <div class="flex items-center gap-1">
        ${[2, 3, 4, 5].map((n) => `
          <button type="button" class="st-pill-tab !min-h-[34px] !px-2 sm:!px-2.5 !py-0.5 !text-xs ${state.settings.sequencingSteps === n ? '!bg-[#FEF3C7] !border-[#F59E0B] !text-[#78350F]' : ''} ${n > maxLenForStory ? 'opacity-45' : ''}" data-action="set-seq-steps" data-steps="${n}" title="${n > maxLenForStory ? '此故事共有 4 步，會自動顯示 4 步' : `${n} 步`}">
            ${n} 步
          </button>
        `).join('')}
      </div>
    </div>
    <div class="flex flex-wrap items-center gap-1.5 mb-3">
      ${catStories.map((st) => `
        <button type="button" class="st-check-chip !min-h-[36px] !py-1 !px-2.5 sm:!px-3 !text-xs sm:!text-sm !rounded-full ${story && story.id === st.id ? 'checked' : ''}" data-action="seq-pick-story" data-id="${st.id}">
          ${st.title}${st.steps.length === 5 ? '<span class="ml-1 px-1.5 rounded-full text-[10px] font-black" style="background:#EDE9FE;color:#5B21B6;">5步</span>' : ''}
        </button>
      `).join('')}
    </div>
  `;

  const slotCards = connectives.map((conn, idx) => {
    const placed = state.seqPlaced[idx];
    const isSpeaking = state.seqSpeakingIdx === idx;
    const isWrongDrop = state.seqWrongSlotIdx === idx;
    const isNextTarget = !state.seqCompleted && idx === nextEmptyIdx;
    if (placed) {
      return `
        <button type="button" class="st-seq-slot filled ${conn.roleClass} ${isSpeaking ? 'speaking-slot' : ''}" data-slot-idx="${idx}" data-action="seq-speak-step" data-idx="${idx}" aria-label="讀出第 ${conn.num} 張">
          <span class="st-slot-speak-chip">${renderSpeakerSvg('w-3.5 h-3.5')}</span>
          <div class="st-seq-badge" style="background:${conn.color};color:#FFFFFF;">
            <span>${conn.num}</span><span>${conn.label}</span>
          </div>
          <div class="st-seq-img-wrap">
            <img src="${assetUrl(placed.img)}" alt="${placed.caption}" class="w-full h-full object-cover block" draggable="false" />
          </div>
          ${renderTextLabel(placed.caption, placed.jyutping, 'text-xs sm:text-sm font-black mt-1')}
        </button>
      `;
    }
    return `
      <div class="st-seq-slot ${conn.roleClass} ${isNextTarget ? 'active-slot' : ''} ${isWrongDrop ? 'wrong-drop' : ''}" data-slot-idx="${idx}" aria-label="第 ${conn.num} 格 ${conn.label}">
        <div class="st-seq-badge" style="background:${conn.color};color:#FFFFFF;">
          <span>${conn.num}</span><span>${conn.label}</span>
        </div>
        <div class="st-seq-empty">
          <span class="text-3xl font-black opacity-35">?</span>
          <span class="text-xs font-extrabold opacity-75">拖放到呢格</span>
        </div>
      </div>
    `;
  }).join('');

  let bottomHtml = '';
  if (!state.seqCompleted) {
    const nextConn = nextEmptyIdx >= 0 ? connectives[nextEmptyIdx] : null;
    bottomHtml = `
      <div class="flex flex-wrap items-center justify-between gap-2 mb-2 mt-4">
        <span class="px-3 py-1 rounded-full text-xs sm:text-sm font-black ${nextConn ? nextConn.roleClass : 'cs-who'}" style="border:2.5px solid;">
          拖放圖卡入去正確嘅格仔！（亦可輕撳圖卡）
        </span>
        ${showHint ? `<span class="text-xs font-extrabold" style="color:#B45309;">✨ 睇吓發光嗰張圖</span>` : ''}
      </div>
      <div class="${gridCls}">
        ${remaining.map((step) => {
          const isHint = showHint && expectedStep && step.id === expectedStep.id;
          const isWig = state.seqWiggleId === step.id;
          return `
            <div role="button" tabindex="0" class="st-seq-choice ${isHint ? 'anim-hint-glow' : ''} ${isWig ? 'anim-wiggle' : ''}" data-seq-drag-id="${step.id}" data-action="seq-card-tap" data-id="${step.id}">
              <button type="button" class="st-card-zoom-btn" data-no-drag="true" data-action="zoom-open" data-src="${assetUrl(step.img)}" data-title="${step.caption}" aria-label="放大${step.caption}" title="放大細睇">
                <span aria-hidden="true">🔍</span>
              </button>
              <button type="button" class="st-card-speak-btn" data-no-drag="true" data-action="seq-speak-card" data-id="${step.id}" aria-label="讀出${step.caption}">
                ${renderSpeakerSvg('w-4 h-4')}
              </button>
              <div class="st-seq-img-wrap pointer-events-none">
                <img src="${assetUrl(step.img)}" alt="${step.caption}" class="w-full h-full object-cover block" draggable="false" />
              </div>
              <div class="pointer-events-none">
                ${renderTextLabel(step.caption, step.jyutping, 'text-xs sm:text-sm font-black mt-1.5')}
              </div>
              <span class="st-drag-cue pointer-events-none">⠿ 拖入格仔</span>
            </div>
          `;
        }).join('')}
      </div>
    `;
  } else {
    const fullStory = buildSeqNarrative(story, steps, connectives);
    const nextLabel = activeCat === 'routine' ? '下一個日常程序 →' : '下一個故事 →';
    const grammarList = story.storyGrammar || [];
    const activeG = grammarList.find((g) => g.key === state.seqActiveGrammarKey) || null;

    bottomHtml = `
      <div class="st-card p-4 mt-4 text-center space-y-3" style="background:#F0FDF4;border-color:#22C55E;">
        <div class="text-xs font-extrabold" style="color:#166534;">排好晒喇！按製聽完整表達，再做「故事小記者」覆述一次</div>
        <div class="text-sm sm:text-base font-black leading-relaxed" style="color:#14532D;">${fullStory}</div>

        ${grammarList.length ? `
          <div class="p-3 rounded-2xl border-2 text-left space-y-2" style="background:#FFFFFF;border-color:#BBF7D0;">
            <div class="text-xs sm:text-sm font-black text-center" style="color:#166534;">🎤 故事小記者：逐粒撳問答覆述故事</div>
            <div class="flex flex-wrap items-center justify-center gap-1.5">
              ${grammarList.map((g) => `
                <button type="button" class="st-pill-tab !min-h-[36px] !px-2.5 !py-1 !text-xs ${g.roleClass} ${activeG && activeG.key === g.key ? 'ring-2 ring-offset-1 ring-[#16A34A] font-black' : ''}" data-action="seq-grammar" data-key="${g.key}" style="border-width:2px;">
                  ${g.badge}
                </button>
              `).join('')}
            </div>
            ${activeG ? `
              <div class="p-2.5 rounded-xl border ${activeG.roleClass} space-y-1.5" style="border-width:2px;">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="text-sm font-black">問題：${activeG.q}</span>
                  <button type="button" class="st-btn !min-h-[32px] !px-2.5 !py-0 !rounded-full !text-xs st-btn-amber" data-action="seq-grammar-speak">
                    ${renderSpeakerSvg('w-3.5 h-3.5')}<span>再讀</span>
                  </button>
                </div>
                ${state.seqGrammarShowAns ? `
                  <div class="text-xs sm:text-sm font-extrabold" style="color:#14532D;">參考句：${activeG.a}</div>
                ` : `
                  <button type="button" class="st-btn !min-h-[32px] !px-3 !py-0 !rounded-full !text-xs" data-action="seq-grammar-reveal">👀 睇參考句</button>
                `}
              </div>
            ` : ''}
          </div>
        ` : ''}

        <div class="flex flex-wrap items-center justify-center gap-2.5">
          <button type="button" class="st-btn st-btn-amber" data-action="seq-replay-story">
            ${renderSpeakerSvg('w-5 h-5')}
            <span>聽完整${activeCat === 'routine' ? '程序' : '故事'}</span>
          </button>
          ${renderRecorderWidget(state.recStatus)}
          <button type="button" class="st-btn st-btn-green" data-action="seq-next">
            <span>${nextLabel}</span>
          </button>
        </div>
      </div>
    `;
  }

  const kidFocus = !!state.settings.kidFocusMode;
  const hasActiveBadge = state.promptLevel > 0;

  return `
    <div class="st-container">
      ${kidFocus ? `
        <div class="st-focus-header mb-2.5">
          <div class="min-w-0 flex flex-wrap items-center gap-1.5">
            <span class="text-lg sm:text-xl font-black shrink-0" style="color:#2B231D;">排程序圖卡</span>
            <span class="px-2 py-0.5 rounded-full text-[11px] sm:text-xs font-extrabold whitespace-nowrap" style="background:#FCE7F3;color:#9D174D;border:2px solid #F9A8D4;">${story.title}（${len} 步）</span>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            ${renderFocusAdjustButton(state.focusTrayOpen, hasActiveBadge)}
            <button type="button" class="st-btn !min-h-[38px] sm:!min-h-[40px] !px-3 sm:!px-3.5 !rounded-full !text-xs sm:!text-sm st-btn-amber shrink-0" data-action="seq-replay-q">
              ${renderSpeakerSvg('w-4 h-4')}
              <span>讀提示</span>
            </button>
          </div>
        </div>
        ${renderFocusDrawer(state, categoryBar)}
      ` : `
        <div class="flex items-center justify-between gap-2 mb-2.5">
          <div class="min-w-0 flex flex-wrap items-center gap-1.5">
            <span class="text-xl font-black shrink-0" style="color:#2B231D;">排程序圖卡</span>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold whitespace-nowrap" style="background:#FCE7F3;color:#9D174D;border:2px solid #F9A8D4;">${story.title}（${len} 步）</span>
          </div>
          <button type="button" class="st-btn !min-h-[40px] !px-3.5 !rounded-full !text-xs sm:!text-sm st-btn-amber shrink-0" data-action="seq-replay-q">
            ${renderSpeakerSvg('w-4 h-4')}
            <span>讀提示</span>
          </button>
        </div>
        ${categoryBar}
      `}
      ${renderPromptBanner(state.promptLevel, clueText)}

      <div class="st-card p-3 sm:p-4">
        <div class="${gridCls}">
          ${slotCards}
        </div>
      </div>

      ${bottomHtml}
      ${state.settings.scoringBar ? renderScoringBar() : ''}
    </div>
  `;
}
