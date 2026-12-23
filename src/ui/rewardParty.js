import { ANIMALS, OBJECTS } from '../data/lexicon.js';
import { renderAnimalImg, renderObjectImg } from '../engine/art.js';

export function renderRewardModal(state) {
  if (!state.rewardOpen) return '';
  const foodChoices = ['apple', 'banana', 'fish', 'carrot'];
  const animalBtns = ['cat', 'dog', 'rabbit', 'panda', 'elephant', 'monkey'].map((id) => `
    <button type="button" class="st-pill-tab !min-h-[42px] !px-2.5 ${state.rewardAnimalId === id ? 'active' : ''}" data-action="reward-animal" data-id="${id}">
      ${renderAnimalImg(id, 'w-7 h-7')}
      <span class="text-xs">${ANIMALS[id].name}</span>
    </button>
  `).join('');

  let body = '';
  if (state.rewardMode === 'feed') {
    body = `
      <div class="flex flex-wrap justify-center gap-1.5 mb-3">${animalBtns}</div>
      <div class="relative rounded-3xl p-4 flex flex-col items-center justify-center mb-3" style="background:linear-gradient(180deg,#FEF3C7 0%,#FFFBEB 100%);border:3px solid #FDE68A;min-height:200px;">
        <div class="${state.rewardFlyingFood ? 'anim-bounce' : ''}">
          ${renderAnimalImg(state.rewardAnimalId, 'w-36 h-36 sm:w-40 sm:h-40')}
        </div>
        ${state.rewardFlyingFood ? `<div class="anim-fly-food">${renderObjectImg(state.rewardFlyingFood, 'w-20 h-20')}</div>` : ''}
        <div class="mt-2 px-3 py-1 rounded-full text-xs font-extrabold" style="background:#FFFFFF;color:#92400E;border:2px solid #FDE68A;">
          已餵食 ${state.rewardFeedCount} 次！點下面食物餵佢食啦
        </div>
      </div>
      <div class="st-choice-grid-4">
        ${foodChoices.map((fid) => `
          <button type="button" class="st-choice-card !min-h-[100px]" data-action="reward-feed" data-id="${fid}">
            ${renderObjectImg(fid, 'w-16 h-16')}
            <span class="text-sm font-black">${OBJECTS[fid].name}</span>
          </button>
        `).join('')}
      </div>
    `;
  } else {
    body = `
      <div class="text-center text-sm font-extrabold mb-2" style="color:#1E40AF;">
        篤咗 <span class="text-xl font-black">${state.rewardBubblePops}</span> 個泡泡！快啲用手指篤爆佢哋
      </div>
      <div class="st-bubble-arena">
        ${state.bubbles.map((b) => `
          <button type="button" class="st-bubble" data-action="reward-pop" data-id="${b.id}" aria-label="篤泡泡"
            style="left:${b.left}%;top:${state.settings.lowMotion ? b.topOffset + 'px' : '0'};width:${b.size}px;height:${b.size}px;background:${b.color};animation-duration:${b.dur}s;animation-delay:${b.delay}s;">
          </button>
        `).join('')}
      </div>
    `;
  }

  return `
    <div class="st-modal-backdrop" role="dialog" aria-modal="true" aria-label="動物獎勵小派對">
      <div class="st-modal-panel">
        <div class="text-center mb-3">
          <div class="text-2xl sm:text-3xl font-black" style="color:#B45309;">🎉 儲滿 5 粒星！獎勵小派對 🎉</div>
          <div class="text-sm font-bold" style="color:#6E5C4E;">揀一個遊戲輕鬆玩一陣</div>
        </div>
        <div class="flex justify-center gap-2 mb-4">
          <button type="button" class="st-pill-tab ${state.rewardMode === 'feed' ? 'active' : ''}" data-action="reward-mode" data-mode="feed">🍎 餵動物食大餐</button>
          <button type="button" class="st-pill-tab ${state.rewardMode === 'bubbles' ? 'active' : ''}" data-action="reward-mode" data-mode="bubbles">🫧 動物篤泡泡</button>
        </div>
        ${body}
        <div class="text-center mt-5">
          <button type="button" class="st-btn st-btn-green !px-8 ${state.rewardCtaHighlight ? 'anim-pulse-cta' : ''}" data-action="reward-close">
            <span>繼續儲星星 ✨</span>
          </button>
        </div>
      </div>
    </div>
  `;
}
