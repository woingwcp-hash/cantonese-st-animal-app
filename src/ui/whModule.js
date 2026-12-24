import { ANIMALS, VERBS, OBJECTS, PLACES } from '../data/lexicon.js';
import {
  renderAnimalImg,
  renderVerbImg,
  renderSpatialBadge,
  renderScene,
  renderSpeakerSvg
} from '../engine/art.js';
import { renderScoringBar } from './topBar.js';

export function getWhModelParts(item) {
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

export function renderWh(state, renderTextLabel) {
  const item = state.whCurrent;
  const roleClass = item.type === 'who' ? 'cs-who' : (item.type === 'what_doing' ? 'cs-verb' : 'cs-where');
  const badgeLabel = item.type === 'who' ? '🟠 邊個？(Who)' : (item.type === 'what_doing' ? '🟡 做緊咩？(What doing)' : '🔵 喺邊度？(Where)');
  const targetId = item.type === 'who' ? item.animal : (item.type === 'what_doing' ? item.verb : item.place);
  const showHint = !state.whCompleted && state.whMistakes >= 2;
  const gridCls = state.whChoices.length === 2 ? 'st-choice-grid-2' : (state.whChoices.length === 3 ? 'st-choice-grid-3' : 'st-choice-grid-4');
  const modelParts = getWhModelParts(item);

  return `
    <div class="st-container">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span class="px-3 py-1 rounded-full text-sm font-black ${roleClass}" style="border:2.5px solid;">
          ${badgeLabel}
        </span>
        <button type="button" class="st-btn !min-h-[44px] !px-4 !rounded-full !text-sm st-btn-amber" data-action="wh-replay-q">
          ${renderSpeakerSvg('w-4 h-4')}
          <span>讀問題</span>
        </button>
      </div>

      <div class="st-stage max-w-[540px] mx-auto mb-3">
        ${renderScene({
          animalId: item.animal,
          verbId: item.verb || null,
          objectId: item.object || null,
          placeId: item.place || null,
          activeAnim: state.whCompleted
        })}
      </div>

      <div class="st-card p-3 mb-3 text-center max-w-[860px] mx-auto">
        <div class="text-xl sm:text-2xl font-black" style="color:#2B231D;">${item.prompt}</div>
      </div>

      ${!state.whCompleted ? `
        <div class="max-w-[860px] mx-auto">
          ${showHint ? `<div class="text-center text-xs font-extrabold mb-2" style="color:#B45309;">✨ 睇吓發光嗰張卡</div>` : ''}
          <div class="${gridCls}">
            ${state.whChoices.map((cid) => {
              const isHint = showHint && cid === targetId;
              const isWig = state.whWiggleId === cid;
              let inner = '';
              if (item.type === 'who') {
                inner = `${renderAnimalImg(cid, 'w-full max-w-[92px] aspect-square sm:w-32 sm:h-32 sm:max-w-none')}${renderTextLabel(ANIMALS[cid].name, ANIMALS[cid].jyutping)}`;
              } else if (item.type === 'what_doing') {
                inner = `${renderVerbImg(cid, 'w-full max-w-[92px] aspect-square sm:w-32 sm:h-32 sm:max-w-none')}${renderTextLabel(VERBS[cid].fullProg, VERBS[cid].fullProgJyut)}`;
              } else {
                inner = `${renderSpatialBadge(cid, 'w-full max-w-[100px] aspect-[4/3] sm:w-44 sm:h-32 sm:max-w-none')}${renderTextLabel(PLACES[cid].name, PLACES[cid].jyutping, 'text-sm sm:text-base font-black')}`;
              }
              return `
                <button type="button" class="st-choice-card ${roleClass} ${isHint ? 'anim-hint-glow' : ''} ${isWig ? 'anim-wiggle' : ''}" data-action="wh-choice" data-id="${cid}">
                  ${inner}
                </button>
              `;
            }).join('')}
          </div>
        </div>
      ` : `
        <div class="st-card p-4 text-center max-w-[860px] mx-auto" style="background:#F0FDF4;border-color:#22C55E;">
          ${state.settings.level === 3 ? `<div class="text-xs font-extrabold mb-2" style="color:#166534;">試下用完整句子答多次！</div>` : ''}
          <div class="flex flex-wrap items-center justify-center gap-2 mb-3">
            ${modelParts.map((mp) => `
              <span class="px-3 py-1.5 rounded-2xl cs-${mp.role}" style="border:2.5px solid;">
                <span class="block text-lg sm:text-xl font-black">${mp.text}</span>
                ${state.settings.textMode === 'jyutping' ? `<span class="block st-jyutping">${mp.jyut}</span>` : ''}
              </span>
            `).join('')}
          </div>
          <div class="flex flex-wrap items-center justify-center gap-3">
            <button type="button" class="st-btn st-btn-amber" data-action="wh-replay-ans">
              ${renderSpeakerSvg('w-5 h-5')}
              <span>跟我講一次</span>
            </button>
            <button type="button" class="st-btn st-btn-green" data-action="wh-next">
              <span>下一題 →</span>
            </button>
          </div>
        </div>
      `}

      ${state.settings.scoringBar ? renderScoringBar() : ''}
    </div>
  `;
}
