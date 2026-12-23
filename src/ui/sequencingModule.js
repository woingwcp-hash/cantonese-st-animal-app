/* =========================================================================
   Module 4: 排程序圖卡（故事排序小劇場）
   Supports 2 / 3 / 4-step clinical scaling with Cantonese connectives
   (首先 / 跟住 / 然後 / 最後), visual scaffolding glow, and story narration.
   ========================================================================= */

import { CONNECTIVES_BY_LEN } from '../data/sequencingItems.js';
import { renderSpeakerSvg } from '../engine/art.js';
import { renderScoringBar } from './topBar.js';

export function buildSeqNarrative(story, stepList, connectives) {
  return stepList.map((st, idx) => `${connectives[idx].label}，${st.narrative}`).join('');
}

export function renderSequencing(state, renderTextLabel) {
  const story = state.seqCurrent;
  const steps = state.seqSteps;
  const len = steps.length;
  const connectives = CONNECTIVES_BY_LEN[len] || CONNECTIVES_BY_LEN[3];
  const currentConn = connectives[state.seqPlaced.length] || null;
  const placedIds = new Set(state.seqPlaced.map((s) => s.id));
  const remaining = state.seqPool.filter((s) => !placedIds.has(s.id));
  const expectedStep = steps[state.seqPlaced.length] || null;
  const showHint = !state.seqCompleted && state.seqMistakesOnSlot >= 2;

  const gridCls = len === 2 ? 'st-seq-grid-2' : (len === 3 ? 'st-seq-grid-3' : 'st-seq-grid-4');

  const slotCards = connectives.map((conn, idx) => {
    const placed = state.seqPlaced[idx];
    const isActive = !state.seqCompleted && idx === state.seqPlaced.length;
    const isSpeaking = state.seqSpeakingIdx === idx;
    if (placed) {
      return `
        <button type="button" class="st-seq-slot filled ${conn.roleClass} ${isSpeaking ? 'speaking-slot' : ''}" data-action="seq-speak-step" data-idx="${idx}">
          <div class="st-seq-badge" style="background:${conn.color};color:#FFFFFF;">
            <span>${conn.num}</span><span>${conn.label}</span>
          </div>
          <div class="st-seq-img-wrap">
            <img src="${placed.img}" alt="${placed.caption}" class="w-full h-full object-cover block" draggable="false" />
          </div>
          ${renderTextLabel(placed.caption, placed.jyutping, 'text-xs sm:text-sm font-black mt-1')}
        </button>
      `;
    }
    return `
      <div class="st-seq-slot ${conn.roleClass} ${isActive ? 'active-slot' : ''}">
        <div class="st-seq-badge" style="background:${conn.color};color:#FFFFFF;">
          <span>${conn.num}</span><span>${conn.label}</span>
        </div>
        <div class="st-seq-empty">
          <span class="text-3xl font-black opacity-35">?</span>
          <span class="text-xs font-extrabold opacity-75">第 ${conn.num} 張</span>
        </div>
      </div>
    `;
  }).join('');

  let bottomHtml = '';
  if (!state.seqCompleted && currentConn) {
    bottomHtml = `
      <div class="flex flex-wrap items-center justify-between gap-2 mb-2 mt-4">
        <span class="px-3 py-1 rounded-full text-sm font-black ${currentConn.roleClass}" style="border:2.5px solid;">
          邊張圖排第 ${currentConn.num}（${currentConn.label}）呀？
        </span>
        ${showHint ? `<span class="text-xs font-extrabold" style="color:#B45309;">✨ 睇吓發光嗰張圖</span>` : ''}
      </div>
      <div class="${gridCls}">
        ${remaining.map((step) => {
          const isHint = showHint && expectedStep && step.id === expectedStep.id;
          const isWig = state.seqWiggleId === step.id;
          return `
            <button type="button" class="st-seq-choice ${isHint ? 'anim-hint-glow' : ''} ${isWig ? 'anim-wiggle' : ''}" data-action="seq-pick" data-id="${step.id}">
              <div class="st-seq-img-wrap">
                <img src="${step.img}" alt="${step.caption}" class="w-full h-full object-cover block" draggable="false" />
              </div>
              ${renderTextLabel(step.caption, step.jyutping, 'text-xs sm:text-sm font-black mt-1.5')}
            </button>
          `;
        }).join('')}
      </div>
    `;
  } else if (state.seqCompleted) {
    const fullStory = buildSeqNarrative(story, steps, connectives);
    bottomHtml = `
      <div class="st-card p-4 mt-4 text-center" style="background:#F0FDF4;border-color:#22C55E;">
        <div class="text-xs font-extrabold mb-1" style="color:#166534;">排好晒喇！聽下成個故事再講一次呀</div>
        <div class="text-sm sm:text-base font-black mb-3 leading-relaxed" style="color:#14532D;">${fullStory}</div>
        <div class="flex flex-wrap items-center justify-center gap-3">
          <button type="button" class="st-btn st-btn-amber" data-action="seq-replay-story">
            ${renderSpeakerSvg('w-5 h-5')}
            <span>聽完整故事</span>
          </button>
          <button type="button" class="st-btn st-btn-green" data-action="seq-next">
            <span>下一個故事 →</span>
          </button>
        </div>
      </div>
    `;
  }

  return `
    <div class="st-container">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <span class="text-xl font-black" style="color:#2B231D;">排程序圖卡</span>
          <span class="ml-2 px-2.5 py-0.5 rounded-full text-xs font-extrabold" style="background:#FCE7F3;color:#9D174D;border:2px solid #F9A8D4;">${story.title}（${len} 步）</span>
        </div>
        <button type="button" class="st-btn !min-h-[42px] !px-4 !rounded-full !text-sm st-btn-amber" data-action="seq-replay-q">
          ${renderSpeakerSvg('w-4 h-4')}
          <span>再聽提示</span>
        </button>
      </div>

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
