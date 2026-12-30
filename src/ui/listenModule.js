/* =========================================================================
   Module 5: 童聽同貼・猜謎屋
   Sub-mode A (stick): Pointer-event drag-and-drop OR tap-to-place stickers
     into empty scene zones (playroom / picnic_park / dining_table).
   Sub-mode B (riddle): 3 progressive feature clues -> same-category picture
     choices -> Cantonese word-definition model + voice self-recorder.
   ========================================================================= */

import { ANIMALS, OBJECTS } from '../data/lexicon.js';
import { LISTEN_SCENES } from '../data/listenItems.js';
import { ASSET_URLS, renderAnimalImg, renderObjectImg, renderSpeakerSvg } from '../engine/art.js';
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

function renderStickerImg(kind, itemId, sizeClass = 'w-14 h-14') {
  return kind === 'animal' ? renderAnimalImg(itemId, sizeClass) : renderObjectImg(itemId, sizeClass);
}

function stickerName(kind, itemId) {
  return kind === 'animal' ? (ANIMALS[itemId]?.name || itemId) : (OBJECTS[itemId]?.name || itemId);
}

export function renderListen(state, renderTextLabel) {
  const subMode = state.listenSubMode === 'riddle' ? 'riddle' : 'stick';
  const kidFocus = !!state.settings.kidFocusMode;

  const subModeTabsHtml = `
    <div class="flex flex-wrap items-center gap-2 mb-2" role="tablist" aria-label="遊戲模式">
      <button type="button" role="tab" aria-selected="${subMode === 'stick'}" class="st-pill-tab !min-h-[38px] !px-3.5 !text-xs sm:!text-sm ${subMode === 'stick' ? 'active' : ''}" data-action="listen-submode" data-mode="stick">
        🧲 童聽同貼（聽指令）
      </button>
      <button type="button" role="tab" aria-selected="${subMode === 'riddle'}" class="st-pill-tab !min-h-[38px] !px-3.5 !text-xs sm:!text-sm ${subMode === 'riddle' ? 'active' : ''}" data-action="listen-submode" data-mode="riddle">
        🔍 特徵猜謎（估物件）
      </button>
    </div>
  `;

  const renderListenHeader = ({ extraBadgeHtml = '', hasActiveBadge = false, toolbarHtml = '' }) => kidFocus
    ? `
      <div class="st-focus-header mb-2.5">
        <div class="min-w-0 flex flex-wrap items-center gap-1.5">
          <span class="text-lg sm:text-xl font-black shrink-0" style="color:#115E59;">${subMode === 'stick' ? '🧲 童聽同貼' : '🔍 特徵猜謎'}</span>
          ${extraBadgeHtml}
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          ${renderFocusAdjustButton(state.focusTrayOpen, hasActiveBadge)}
          <button type="button" class="st-btn !min-h-[38px] sm:!min-h-[40px] !px-3 sm:!px-3.5 !rounded-full !text-xs sm:!text-sm st-btn-amber" data-action="listen-replay-q">
            ${renderSpeakerSvg('w-4 h-4')}
            <span>${subMode === 'stick' ? '讀指令' : '讀線索'}</span>
          </button>
        </div>
      </div>
      ${renderFocusDrawer(state, `${subModeTabsHtml}${toolbarHtml}`)}
    `
    : `
      <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <span class="text-xl font-black" style="color:#115E59;">童聽同貼・猜謎屋</span>
        <button type="button" class="st-btn !min-h-[40px] !px-3.5 !rounded-full !text-xs sm:!text-sm st-btn-amber" data-action="listen-replay-q">
          ${renderSpeakerSvg('w-4 h-4')}
          <span>${subMode === 'stick' ? '讀指令' : '讀線索'}</span>
        </button>
      </div>
      ${subModeTabsHtml}
      ${toolbarHtml}
    `;

  if (subMode === 'stick') {
    const item = state.listenStickCurrent;
    const scene = LISTEN_SCENES[item.sceneId] || LISTEN_SCENES.playroom;
    const totalNeeded = item.targets.reduce((sum, t) => sum + t.qty, 0);
    const placedCount = state.listenPlaced.length;
    const selectedIdx = state.listenSelectedTrayIdx;

    // Identify next pending target for tier-1/2 hint glow
    const remainingTargets = item.targets.map((t) => {
      const done = state.listenPlaced.filter((p) => p.itemId === t.itemId && p.zoneId === t.zoneId && (t.size ? p.size === t.size : true)).length;
      return { ...t, left: Math.max(0, t.qty - done) };
    }).filter((t) => t.left > 0);
    const hintTarget = remainingTargets[0] || null;
    const showHint = !state.listenCompleted && (state.listenMistakes >= 2 || state.promptLevel >= 1);

    const progressBadge = `<span class="px-2 py-0.5 rounded-full text-[11px] sm:text-xs font-extrabold whitespace-nowrap" style="background:#CCFBF1;color:#115E59;border:2px solid #5EEAD4;">${scene.name} ${placedCount}/${totalNeeded}</span>`;
    const stickToolbarHtml = renderClinicalToolbar({
      expressiveMode: false,
      showExpressive: false,
      promptLevel: state.promptLevel,
      showPrompt: !state.listenCompleted,
      extraHtml: kidFocus ? '' : `<span class="px-2.5 py-1 rounded-full text-xs font-extrabold" style="background:#CCFBF1;color:#115E59;border:2px solid #5EEAD4;">${scene.name}・進度 ${placedCount}/${totalNeeded}</span>`
    });

    const zonesHtml = scene.zones.map((z) => {
      const placedHere = state.listenPlaced.filter((p) => p.zoneId === z.id);
      const isHintZone = showHint && hintTarget && hintTarget.zoneId === z.id;
      const isActiveTarget = selectedIdx >= 0;
      const isWrong = state.listenWrongZoneId === z.id;
      return `
        <div role="button" tabindex="0"
          class="st-listen-zone ${isHintZone ? 'hint-zone' : ''} ${isActiveTarget ? 'ready-zone' : ''} ${isWrong ? 'wrong-drop' : ''}"
          data-listen-zone-id="${z.id}"
          data-action="listen-zone-tap"
          data-zone="${z.id}"
          style="left:${z.left}%;top:${z.top}%;width:${z.w}%;height:${z.h}%;"
          aria-label="${z.label}">
          <div class="flex items-center justify-center gap-0.5 flex-wrap">
            ${placedHere.map((p) => {
              const szCls = p.size === 'big' ? 'w-14 h-14 sm:w-16 sm:h-16' : (p.size === 'small' ? 'w-8 h-8 sm:w-9 sm:h-9' : 'w-11 h-11 sm:w-13 sm:h-13');
              return renderStickerImg(p.kind, p.itemId, szCls);
            }).join('')}
          </div>
          ${state.settings.textMode !== 'none' ? `<span class="st-listen-zone-label">${z.label}</span>` : ''}
        </div>
      `;
    }).join('');

    const trayHtml = item.tray.map((tr, idx) => {
      if (state.listenUsedTrayIdxs.includes(idx)) return '';
      const isSelected = selectedIdx === idx;
      const isHintSticker = showHint && hintTarget && tr.itemId === hintTarget.itemId && (hintTarget.size ? tr.size === hintTarget.size : true);
      const isWig = state.listenWiggleTrayIdx === idx;
      const szCls = tr.size === 'big' ? 'w-16 h-16 sm:w-20 sm:h-20' : (tr.size === 'small' ? 'w-10 h-10 sm:w-11 sm:h-11' : 'w-14 h-14 sm:w-16 sm:h-16');
      const sizeTag = tr.size === 'big' ? '大' : (tr.size === 'small' ? '細' : '');
      const label = `${sizeTag}${stickerName(tr.kind, tr.itemId)}`;
      return `
        <div role="button" tabindex="0"
          class="st-listen-sticker ${isSelected ? 'is-selected' : ''} ${isHintSticker ? 'anim-hint-glow' : ''} ${isWig ? 'anim-wiggle' : ''}"
          data-listen-drag-idx="${idx}"
          data-action="listen-tray-tap"
          data-idx="${idx}"
          aria-label="${label}">
          <div class="pointer-events-none flex items-center justify-center min-h-[56px] sm:min-h-[72px]">
            ${renderStickerImg(tr.kind, tr.itemId, szCls)}
          </div>
          ${state.settings.textMode !== 'none' ? `<span class="pointer-events-none text-xs sm:text-sm font-black" style="color:#2B231D;">${label}</span>` : ''}
        </div>
      `;
    }).join('');

    return `
      <div class="st-container">
        ${renderListenHeader({
          extraBadgeHtml: progressBadge,
          hasActiveBadge: state.promptLevel > 0,
          toolbarHtml: stickToolbarHtml
        })}
        ${renderPromptBanner(state.promptLevel, item.clueHint)}

        <div class="st-split-work is-media-wide">
          <div class="st-split-media">
            <div class="st-stage st-stage-listen max-w-[640px] mx-auto mb-3">
              ${renderZoomTriggerBtn({ title: scene.name || '放大細睇場景' })}
              <div class="st-listen-stage">
                <img src="${ASSET_URLS.scene(scene.sceneKey)}" alt="${scene.name}" class="w-full h-full object-cover block select-none pointer-events-none" draggable="false" />
                ${zonesHtml}
              </div>
            </div>
          </div>

          <div class="st-split-panel">
            <div class="st-card p-3 mb-2.5 text-center max-w-[860px] mx-auto" style="border-color:#5EEAD4;background:#F0FDFA;">
              <div class="text-base sm:text-lg font-black" style="color:#134E4A;">
                ${state.settings.textMode === 'none' ? '🔊 按上面「讀指令」聽吓要擺乜嘢！' : item.prompt}
              </div>
            </div>

            ${!state.listenCompleted ? `
              <div class="max-w-[860px] mx-auto">
                <div class="text-xs sm:text-sm font-extrabold text-center mb-1.5" style="color:#6E5C4E;">
                  ${selectedIdx >= 0 ? '✨ 撳左邊場景嘅位置放入去！' : '拖放貼紙入去場景（亦可先撳貼紙再撳位置）'}
                </div>
                <div class="st-listen-tray">
                  ${trayHtml}
                </div>
              </div>
            ` : `
              <div class="st-card p-4 text-center max-w-[860px] mx-auto space-y-2.5" style="background:#F0FDF4;border-color:#22C55E;">
                <div class="text-lg sm:text-xl font-black" style="color:#14532D;">好叻呀！全部貼紙都擺啱晒！</div>
                <div class="flex flex-wrap items-center justify-center gap-2">
                  ${renderRecorderWidget(state.recStatus)}
                  <button type="button" class="st-btn !min-h-[44px] !px-4 !text-sm st-btn-green" data-action="listen-next">
                    <span>下一題 →</span>
                  </button>
                </div>
              </div>
            `}
          </div>
        </div>

        ${state.settings.scoringBar ? renderScoringBar() : ''}
      </div>
    `;
  }

  /* ======================= Sub-mode B: Feature Riddles ======================= */
  const riddle = state.riddleCurrent;
  const cluesShown = Math.min(3, Math.max(1, state.riddleCluesShown));
  const showHint = !state.listenCompleted && (state.listenMistakes >= 2 || state.promptLevel >= 1);
  const gridCls = state.riddleChoices.length === 2 ? 'st-choice-grid-2' : (state.riddleChoices.length === 3 ? 'st-choice-grid-3' : 'st-choice-grid-4');
  const showExpressiveCover = state.settings.expressiveMode && !state.choicesRevealed && !state.listenCompleted;
  const targetName = stickerName(riddle.kind, riddle.targetId);

  const clueCardsHtml = riddle.clues.map((clue, i) => {
    const unlocked = i < cluesShown || state.listenCompleted;
    if (unlocked) {
      return `
        <button type="button" class="st-riddle-clue unlocked" data-action="riddle-speak-clue" data-idx="${i}">
          <span class="px-2 py-0.5 rounded-full text-[11px] font-black" style="background:#FEF3C7;color:#92400E;">線索 ${i + 1}・${clue.tag}</span>
          <span class="text-sm sm:text-base font-black text-left" style="color:#2B231D;">${clue.text}</span>
          <span class="ml-auto shrink-0 opacity-70">${renderSpeakerSvg('w-4 h-4')}</span>
        </button>
      `;
    }
    return `
      <button type="button" class="st-riddle-clue locked" data-action="riddle-next-clue">
        <span class="text-sm font-black" style="color:#6E5C4E;">🔒 撳呢度睇線索 ${i + 1}（${clue.tag}）</span>
      </button>
    `;
  }).join('');

  const riddleToolbarHtml = renderClinicalToolbar({
    expressiveMode: state.settings.expressiveMode,
    promptLevel: state.promptLevel,
    showPrompt: !state.listenCompleted
  });

  return `
    <div class="st-container">
      ${renderListenHeader({
        hasActiveBadge: !!(state.promptLevel > 0 || state.settings.expressiveMode),
        toolbarHtml: riddleToolbarHtml
      })}
      ${renderPromptBanner(state.promptLevel, state.promptLevel >= 3 ? `答案係「${targetName}」：${riddle.definition}` : `試吓睇全部線索！係「${targetName.slice(0, 1)}…」`)}

      <div class="max-w-[760px] mx-auto space-y-2 mb-4">
        ${clueCardsHtml}
      </div>

      ${state.listenCompleted ? `
        <div class="st-card p-4 sm:p-5 text-center max-w-[860px] mx-auto space-y-3" style="background:#F0FDF4;border-color:#22C55E;">
          <div class="flex items-center justify-center">
            ${renderStickerImg(riddle.kind, riddle.targetId, 'w-24 h-24 sm:w-28 sm:h-28')}
          </div>
          <div class="text-xl sm:text-2xl font-black" style="color:#14532D;">估啱喇！係「${targetName}」！</div>
          <div class="text-sm sm:text-base font-extrabold" style="color:#166534;">詞彙定義：${riddle.definition}</div>
          <div class="flex flex-wrap items-center justify-center gap-2.5">
            <button type="button" class="st-btn st-btn-amber" data-action="listen-replay-ans">
              ${renderSpeakerSvg('w-5 h-5')}
              <span>跟我講一次定義</span>
            </button>
            ${renderRecorderWidget(state.recStatus)}
            <button type="button" class="st-btn st-btn-green" data-action="listen-next">
              <span>下一條猜謎 →</span>
            </button>
          </div>
        </div>
      ` : (showExpressiveCover ? renderExpressiveCover({
        recStatus: state.recStatus,
        promptText: '聽完線索，先試吓講出答案同形容一下佢！',
        speakAction: 'listen-replay-q'
      }) : `
        <div class="max-w-[860px] mx-auto">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span class="text-sm font-black" style="color:#6E5C4E;">你估下講緊邊個呀？</span>
            ${cluesShown < 3 ? `<button type="button" class="st-pill-tab !min-h-[36px] !px-3 !text-xs !bg-[#FEF3C7] !border-[#F59E0B] !text-[#78350F]" data-action="riddle-next-clue">✨ 開多一條線索</button>` : ''}
          </div>
          <div class="${gridCls}">
            ${state.riddleChoices.map((cid) => {
              const isHint = showHint && cid === riddle.targetId;
              const isWig = state.listenWiggleId === cid;
              const name = stickerName(riddle.kind, cid);
              const jyut = riddle.kind === 'animal' ? ANIMALS[cid]?.jyutping : OBJECTS[cid]?.jyutping;
              return `
                <button type="button" class="st-choice-card ${isHint ? 'anim-hint-glow' : ''} ${isWig ? 'anim-wiggle' : ''}" data-action="riddle-choice" data-id="${cid}">
                  ${renderStickerImg(riddle.kind, cid, 'w-full max-w-[92px] aspect-square sm:w-32 sm:h-32 sm:max-w-none')}
                  ${renderTextLabel(name, jyut)}
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `)}

      ${state.settings.scoringBar ? renderScoringBar() : ''}
    </div>
  `;
}
