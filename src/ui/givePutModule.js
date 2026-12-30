/* =========================================================================
   Module 10: 俾／擺句式屋 (Give / Put + Object + Person/Location) — v4.1
   Dual-mode interactive Cantonese sentence training:
     - Sub-mode A (act):   ✋ 聽指令拖放 (Receptive comprehension via drag or tap)
     - Sub-mode B (build): 🧩 彩色三格拼句 (Expressive Colourful Semantics 3-slot builder)
   Natural Cantonese contrast:
     - 俾 ＋ (量詞)物件 ＋ 人物     (hand directly to character's hands)
     - 擺 ＋ (量詞)物件 ＋ 喺人物前面／隔離／頭上
   ========================================================================= */

import { OBJECTS, GIVE_PUT_VERBS, GIVE_PUT_POSITIONS } from '../data/lexicon.js';
import { getCharacterInfo, buildGivePutParts } from '../data/givePutItems.js';
import {
  ASSET_URLS,
  renderCharacterImg,
  renderObjectImg,
  renderVerbImg,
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
  renderEmphasisBtn,
  renderZoomTriggerBtn
} from './clinicalWidgets.js';

export function renderGivePut(state, renderTextLabel) {
  const item = state.gpCurrent;
  if (!item) return '';
  const subMode = state.gpSubMode === 'build' ? 'build' : 'act';
  const group = state.gpGroup || 'mixed';
  const useClf = Boolean(state.gpUseClassifier);
  const kidFocus = Boolean(state.settings.kidFocusMode);
  const fadeCls = state.settings.fadeColors ? 'st-fade-colors' : '';
  const parts = buildGivePutParts(item, useClf);
  const targetChar = getCharacterInfo(item.person);
  const targetObj = OBJECTS[item.object] || { name: item.object, jyutping: '' };
  const targetPos = item.pos ? GIVE_PUT_POSITIONS[item.pos] : null;
  const showHint = !state.gpCompleted && (state.gpMistakes >= 2 || state.promptLevel >= 1);
  const showExpressiveCover = subMode === 'build' && state.settings.expressiveMode && !state.choicesRevealed && !state.gpCompleted;
  const hasActiveBadge = Boolean((subMode === 'build' && state.settings.expressiveMode) || useClf || state.settings.fadeColors || state.promptLevel > 0);

  const subTabsHtml = `
    <div class="flex flex-wrap items-center gap-1.5 mb-2" role="tablist" aria-label="俾擺練習模式">
      <button type="button" role="tab" aria-selected="${subMode === 'act'}" class="st-pill-tab !min-h-[36px] !px-3 !py-1 !text-xs sm:!text-sm ${subMode === 'act' ? 'active' : ''}" data-action="gp-submode" data-mode="act">
        ✋ 聽指令拖放
      </button>
      <button type="button" role="tab" aria-selected="${subMode === 'build'}" class="st-pill-tab !min-h-[36px] !px-3 !py-1 !text-xs sm:!text-sm ${subMode === 'build' ? 'active' : ''}" data-action="gp-submode" data-mode="build">
        🧩 彩色三格拼句
      </button>
    </div>
  `;

  const groupChipsHtml = `
    <div class="flex flex-wrap items-center gap-1.5 mb-2">
      <button type="button" class="st-check-chip !min-h-[34px] !py-0.5 !px-2.5 !text-xs !rounded-full ${group === 'family' ? 'checked' : ''}" data-action="gp-group" data-group="family">👨‍👩‍👧‍👦 屋企人物</button>
      <button type="button" class="st-check-chip !min-h-[34px] !py-0.5 !px-2.5 !text-xs !rounded-full ${group === 'animal' ? 'checked' : ''}" data-action="gp-group" data-group="animal">🐾 動物朋友</button>
      <button type="button" class="st-check-chip !min-h-[34px] !py-0.5 !px-2.5 !text-xs !rounded-full ${group === 'mixed' ? 'checked' : ''}" data-action="gp-group" data-group="mixed">🌈 全部混合</button>
      <button type="button" class="st-check-chip !min-h-[34px] !py-0.5 !px-2.5 !text-xs !rounded-full ${useClf ? 'checked' : ''}" data-action="gp-toggle-clf">🏷️ 加量詞：${useClf ? '開' : '關'}</button>
    </div>
  `;

  const toolbarHtml = renderClinicalToolbar({
    expressiveMode: state.settings.expressiveMode,
    showExpressive: subMode === 'build',
    promptLevel: state.promptLevel,
    showPrompt: !state.gpCompleted,
    extraHtml: subMode === 'build'
      ? `<button type="button" class="st-pill-tab !min-h-[36px] !px-3 !py-1 !text-xs sm:!text-sm ${state.settings.fadeColors ? '!bg-[#E2E8F0] !border-[#475569] !text-[#0F172A]' : ''}" data-action="toggle-fade-colors">${state.settings.fadeColors ? '🎨 褪色類化：開' : '🎨 褪色類化'}</button>`
      : ''
  });

  const modePill = `<button type="button" class="st-gp-mode-pill-btn px-2 py-0.5 rounded-full text-[11px] sm:text-xs font-extrabold whitespace-nowrap" style="background:#FCE7F3;color:#9D174D;border:2px solid #F9A8D4;" data-action="toggle-focus-tray" title="撳呢度快速切換模式或量詞">${subMode === 'act' ? '聽指令拖放' : '三格拼句'}・${useClf ? '含量詞' : '精簡'} ▾</button>`;

  const headerHtml = kidFocus
    ? `
      <div class="st-focus-header mb-2.5">
        <div class="min-w-0 flex flex-wrap items-center gap-1.5">
          <span class="text-lg sm:text-xl font-black shrink-0" style="color:#9D174D;">🎁 俾／擺句式屋</span>
          ${modePill}
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          ${renderFocusAdjustButton(state.focusTrayOpen, hasActiveBadge)}
          <button type="button" class="st-btn !min-h-[38px] sm:!min-h-[40px] !px-3 sm:!px-3.5 !rounded-full !text-xs sm:!text-sm st-btn-amber" data-action="gp-replay-q">
            ${renderSpeakerSvg('w-4 h-4')}
            <span>${subMode === 'act' ? '讀指令' : '讀題目'}</span>
          </button>
        </div>
      </div>
      ${renderFocusDrawer(state, `${subTabsHtml}${groupChipsHtml}${toolbarHtml}`)}
    `
    : `
      <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
        <div class="min-w-0 flex flex-wrap items-center gap-1.5">
          <span class="text-xl font-black shrink-0" style="color:#9D174D;">🎁 俾／擺句式屋</span>
          ${modePill}
        </div>
        <button type="button" class="st-btn !min-h-[40px] !px-3.5 !rounded-full !text-xs sm:!text-sm st-btn-amber" data-action="gp-replay-q">
          ${renderSpeakerSvg('w-4 h-4')}
          <span>${subMode === 'act' ? '讀指令' : '讀題目'}</span>
        </button>
      </div>
      ${subTabsHtml}
      ${groupChipsHtml}
      ${toolbarHtml}
    `;

  /* ======================= Sub-mode A: ✋ 聽指令拖放 ======================= */
  if (subMode === 'act') {
    const stageChars = state.gpStageChars || [item.person];
    const stagePos = item.pos || item.altPos || 'front';
    const posObj = GIVE_PUT_POSITIONS[stagePos] || GIVE_PUT_POSITIONS.front;
    const trayObjs = state.gpTrayObjs || [item.object];
    const selObj = state.gpSelectedObj || '';
    const clueText = state.promptLevel >= 3 ? `答案：「${parts.fullSentence}」` : parts.clueHint;
    const cols = stageChars.length >= 3 ? 3 : 2;
    const sceneBg = ASSET_URLS.scene(item.scene || 'playroom');

    const baysHtml = stageChars.map((cid) => {
      const ch = getCharacterInfo(cid);
      const isTargetChar = cid === item.person;
      const isGiveDone = state.gpCompleted && isTargetChar && item.verb === 'give';
      const isPutDone = state.gpCompleted && isTargetChar && item.verb === 'put';
      const giveKey = `${cid}:give`;
      const putKey = `${cid}:put:${stagePos}`;
      const isGiveHint = showHint && isTargetChar && item.verb === 'give';
      const isPutHint = showHint && isTargetChar && item.verb === 'put';
      const isGiveWrong = state.gpWrongZone === giveKey;
      const isPutWrong = state.gpWrongZone === putKey;

      return `
        <div class="st-gp-bay ${isGiveDone || isPutDone ? 'is-target-done' : ''}" style="border-color:${isGiveDone || isPutDone ? '#22C55E' : ch.accent}44;">
          <div class="st-gp-bay-body">
            ${stagePos === 'top' ? `
              <button type="button"
                class="st-gp-drop-put pos-top ${isPutHint ? 'hint-zone anim-hint-glow' : ''} ${selObj && !state.gpCompleted ? 'ready-zone' : ''} ${isPutWrong ? 'wrong-drop' : ''} ${isPutDone ? 'is-done' : ''}"
                data-gp-zone="${putKey}"
                data-action="gp-zone-tap"
                data-zone="${putKey}"
                aria-label="擺${ch.name}頭頂">
                ${isPutDone
                  ? `${renderObjectImg(item.object, 'w-11 h-11 sm:w-14 sm:h-14 anim-bounce')}`
                  : `<span class="text-[11px] font-black leading-none">📍 擺${posObj.label}</span>`}
              </button>
            ` : ''}

            <div class="st-gp-char-row ${stagePos === 'beside' ? 'has-beside' : ''}">
              <div role="button" tabindex="0"
                class="st-gp-char-wrap ${selObj && !state.gpCompleted ? 'ready-zone' : ''} ${isGiveDone || isPutDone ? 'anim-bounce' : ''}"
                data-gp-zone="${giveKey}"
                data-action="gp-zone-tap"
                data-zone="${giveKey}"
                aria-label="直接交俾${ch.name}">
                ${renderCharacterImg(cid, stageChars.length >= 3 ? 'w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 pointer-events-none' : 'w-24 h-24 sm:w-28 sm:h-28 pointer-events-none')}
                ${isGiveDone ? `<span class="st-gp-sparkle-pop" aria-hidden="true">💖</span>` : ''}
                ${state.settings.textMode !== 'none' ? `<div class="st-gp-char-name pointer-events-none" style="color:#2B231D;">${ch.name}</div>` : ''}
              </div>

              ${stagePos === 'beside' ? `
                <button type="button"
                  class="st-gp-drop-put pos-beside ${isPutHint ? 'hint-zone anim-hint-glow' : ''} ${selObj && !state.gpCompleted ? 'ready-zone' : ''} ${isPutWrong ? 'wrong-drop' : ''} ${isPutDone ? 'is-done' : ''}"
                  data-gp-zone="${putKey}"
                  data-action="gp-zone-tap"
                  data-zone="${putKey}"
                  aria-label="擺${ch.name}隔離">
                  ${isPutDone
                    ? `${renderObjectImg(item.object, 'w-11 h-11 sm:w-14 sm:h-14 anim-bounce')}`
                    : `<span class="text-[11px] font-black leading-tight text-center">📍<br/>擺${posObj.label}</span>`}
                </button>
              ` : ''}
            </div>

            <div class="st-gp-zone-row">
              <button type="button"
                class="st-gp-drop-give ${isGiveHint ? 'hint-zone anim-hint-glow' : ''} ${selObj && !state.gpCompleted ? 'ready-zone' : ''} ${isGiveWrong ? 'wrong-drop' : ''} ${isGiveDone ? 'is-done' : ''}"
                data-gp-zone="${giveKey}"
                data-action="gp-zone-tap"
                data-zone="${giveKey}"
                aria-label="俾${ch.name}">
                ${isGiveDone
                  ? `${renderObjectImg(item.object, 'w-10 h-10 sm:w-12 sm:h-12')}<span class="text-[11px] font-black">✅ 收到！</span>`
                  : `<span class="text-[11px] sm:text-xs font-black">👐 俾${ch.name}</span>`}
              </button>

              ${stagePos === 'front' ? `
                <button type="button"
                  class="st-gp-drop-put pos-front ${isPutHint ? 'hint-zone anim-hint-glow' : ''} ${selObj && !state.gpCompleted ? 'ready-zone' : ''} ${isPutWrong ? 'wrong-drop' : ''} ${isPutDone ? 'is-done' : ''}"
                  data-gp-zone="${putKey}"
                  data-action="gp-zone-tap"
                  data-zone="${putKey}"
                  aria-label="擺${ch.name}前面">
                  ${isPutDone
                    ? `${renderObjectImg(item.object, 'w-10 h-10 sm:w-12 sm:h-12')}<span class="text-[11px] font-black">✅ 擺好！</span>`
                    : `<span class="text-[11px] sm:text-xs font-black">📍 擺${posObj.label}</span>`}
                </button>
              ` : ''}
            </div>
          </div>
        </div>
      `;
    }).join('');

    const trayHtml = trayObjs.map((oid) => {
      const o = OBJECTS[oid] || { name: oid, jyutping: '' };
      const isSelected = selObj === oid;
      const isHintObj = showHint && oid === item.object;
      const isWig = state.gpWiggleId === `obj:${oid}`;
      return `
        <button type="button"
          class="st-gp-sticker ${isSelected ? 'is-selected' : ''} ${isHintObj ? 'anim-hint-glow' : ''} ${isWig ? 'anim-wiggle' : ''}"
          data-gp-drag-obj="${oid}"
          data-action="gp-tray-tap"
          data-obj="${oid}"
          aria-label="${o.name}">
          ${renderObjectImg(oid, 'w-14 h-14 sm:w-16 sm:h-16 pointer-events-none')}
          ${state.settings.textMode !== 'none' ? `<span class="pointer-events-none text-xs sm:text-sm font-black" style="color:#2B231D;">${o.name}</span>` : ''}
        </button>
      `;
    }).join('');

    return `
      <div class="st-container ${fadeCls}">
        ${headerHtml}
        ${renderPromptBanner(state.promptLevel, clueText)}

        <div class="st-card st-inline-prompt p-3 sm:p-3.5 mb-2.5 text-center max-w-[1060px] mx-auto" style="background:#FDF2F8;border-color:#F9A8D4;">
          <div class="st-inline-prompt-main">
            <div class="text-lg sm:text-xl font-black" style="color:#831843;">
              ${state.settings.textMode === 'none' ? '🔊 按「讀指令」聽吓要俾／擺邊樣嘢！' : parts.actPrompt}
            </div>
            ${state.settings.textMode === 'jyutping' ? `<div class="st-jyutping">${parts.fullJyut}</div>` : ''}
          </div>
          <div class="flex flex-wrap items-center justify-center gap-2 shrink-0">
            ${renderEmphasisBtn('gp-replay-emph', '🎯 重讀關鍵詞')}
          </div>
        </div>

        ${state.gpFeedback ? `
          <div class="max-w-[900px] mx-auto mb-2 text-center text-xs sm:text-sm font-extrabold px-3 py-1.5 rounded-xl" style="background:#FFFBEB;color:#92400E;border:2px solid #FCD34D;">
            ${state.gpFeedback}
          </div>
        ` : ''}

        <div class="st-gp-work ${state.gpCompleted ? 'is-done' : ''}">
          <div class="st-gp-stage max-w-[900px] mx-auto mb-3" style="background-image:linear-gradient(180deg, rgba(255,253,247,0.82), rgba(255,247,237,0.92)), url('${sceneBg}');">
            <div class="st-gp-bays" style="--gp-cols:${cols};">
              ${baysHtml}
            </div>
          </div>

          ${!state.gpCompleted ? `
            <div class="max-w-[860px] mx-auto w-full">
              <div class="text-xs sm:text-sm font-extrabold text-center mb-1.5" style="color:#6E5C4E;">
                ${selObj ? '✨ 再撳人物（俾）或者「📍 擺」格仔！' : '拖動物件去人物度（亦可先撳物件，再撳目標）'}
              </div>
              <div class="st-gp-tray">${trayHtml}</div>
            </div>
          ` : `
            <div class="st-card p-3.5 sm:p-4 text-center max-w-[860px] mx-auto w-full space-y-2.5" style="background:#F0FDF4;border-color:#22C55E;">
              <div class="text-lg sm:text-xl font-black" style="color:#14532D;">🎉 做啱喇！${parts.fullSentence}</div>
              ${state.settings.textMode === 'jyutping' ? `<div class="st-jyutping">${parts.fullJyut}</div>` : ''}
              <div class="flex flex-wrap items-center justify-center gap-2">
                <button type="button" class="st-btn !min-h-[44px] !px-3.5 !text-sm st-btn-amber" data-action="gp-replay-ans">
                  ${renderSpeakerSvg('w-4 h-4')}
                  <span>跟我講一次</span>
                </button>
                ${renderEmphasisBtn('gp-replay-emph', '🎯 重讀關鍵詞')}
                ${renderRecorderWidget(state.recStatus, item.person && !getCharacterInfo(item.person).isPerson ? item.person : 'rabbit')}
                <button type="button" class="st-btn !min-h-[44px] !px-3.5 !text-sm st-btn-blue" data-action="gp-bridge-build">
                  <span>🧩 拼出呢句話 →</span>
                </button>
                <button type="button" class="st-btn !min-h-[44px] !px-4 !text-sm st-btn-green" data-action="gp-next">
                  <span>下一題 →</span>
                </button>
              </div>
            </div>
          `}
        </div>

        ${state.settings.scoringBar ? renderScoringBar() : ''}
      </div>
    `;
  }

  /* ======================= Sub-mode B: 🧩 彩色三格拼句 ======================= */
  const slotsDef = [
    { key: 'verb',   label: '動作（俾／擺）', roleClass: 'cs-verb' },
    { key: 'object', label: '咩嘢（物件）',   roleClass: 'cs-object' },
    { key: 'person', label: item.verb === 'put' ? '邊個＋位置' : '邊個（人物）', roleClass: 'cs-who' }
  ];
  const currentSlot = slotsDef[state.gpStep] || null;
  const clueTargetMap = {
    verb: parts.verbPart,
    object: parts.objPart,
    person: parts.personPart
  };
  const clueWord = currentSlot ? clueTargetMap[currentSlot.key] : '';
  const clueText = state.promptLevel >= 3
    ? `完整句子：「${parts.fullSentence}」`
    : (clueWord ? `呢格試吓諗：「${clueWord.slice(0, 1)}…」` : '');

  const sceneTitle = state.gpCompleted ? parts.fullSentence : '睇圖拼出「俾／擺＋物件＋人物」';
  const sceneBg = ASSET_URLS.scene(item.scene || 'playroom');

  const visualSceneHtml = item.verb === 'give'
    ? `
      <div class="st-stage max-w-[600px] mx-auto mb-3">
        ${renderZoomTriggerBtn({ title: sceneTitle })}
        <div class="st-gp-scene-card" style="background-image:linear-gradient(180deg, rgba(255,253,247,0.78), rgba(255,241,242,0.88)), url('${sceneBg}');">
          <div class="st-gp-give-obj ${state.gpCompleted ? 'anim-bounce' : ''}">
            ${renderObjectImg(item.object, 'w-20 h-20 sm:w-28 sm:h-28')}
            ${state.settings.textMode !== 'none' ? `<span class="text-xs sm:text-sm font-black px-2 py-0.5 rounded-full bg-white/90" style="color:#166534;">${parts.objPart}</span>` : ''}
          </div>
          <div class="st-gp-give-arc" aria-hidden="true">
            <span class="st-gp-arc-badge">👐 俾</span>
            <span class="text-3xl sm:text-4xl font-black" style="color:#EA580C;">➜</span>
          </div>
          <div class="st-gp-give-target ${state.gpCompleted ? 'anim-bounce' : ''}">
            ${renderCharacterImg(item.person, 'w-24 h-24 sm:w-32 sm:h-32')}
            ${state.settings.textMode !== 'none' ? `<span class="text-xs sm:text-sm font-black px-2 py-0.5 rounded-full bg-white/90" style="color:#9A3412;">${targetChar.name}</span>` : ''}
          </div>
        </div>
      </div>
    `
    : `
      <div class="st-stage max-w-[600px] mx-auto mb-3">
        ${renderZoomTriggerBtn({ title: sceneTitle })}
        <div class="st-gp-scene-card is-put" style="background-image:linear-gradient(180deg, rgba(240,253,250,0.8), rgba(239,246,255,0.88)), url('${sceneBg}');">
          <div class="st-gp-put-preview is-pos-${item.pos || 'front'}">
            ${item.pos === 'top' ? `
              <div class="st-gp-put-obj-spot ${state.gpCompleted ? 'anim-bounce' : ''}">
                ${renderObjectImg(item.object, 'w-16 h-16 sm:w-20 sm:h-20')}
                <span class="st-gp-put-badge">${targetPos ? targetPos.badge : '⬆️ 頭頂'}</span>
              </div>
              ${renderCharacterImg(item.person, 'w-24 h-24 sm:w-32 sm:h-32')}
            ` : item.pos === 'beside' ? `
              <div class="flex items-end justify-center gap-3 sm:gap-5">
                ${renderCharacterImg(item.person, 'w-24 h-24 sm:w-32 sm:h-32')}
                <div class="st-gp-put-obj-spot ${state.gpCompleted ? 'anim-bounce' : ''}">
                  ${renderObjectImg(item.object, 'w-16 h-16 sm:w-22 sm:h-22')}
                  <span class="st-gp-put-badge">${targetPos ? targetPos.badge : '↔️ 隔離'}</span>
                </div>
              </div>
            ` : `
              <div class="flex flex-col items-center gap-1">
                ${renderCharacterImg(item.person, 'w-24 h-24 sm:w-28 sm:h-28')}
                <div class="st-gp-put-obj-spot is-front ${state.gpCompleted ? 'anim-bounce' : ''}">
                  ${renderObjectImg(item.object, 'w-16 h-16 sm:w-20 sm:h-20')}
                  <span class="st-gp-put-badge">${targetPos ? targetPos.badge : '⬇️ 前面'}</span>
                </div>
              </div>
            `}
          </div>
          <div class="text-xs sm:text-sm font-black px-3 py-1 rounded-full bg-white/92 border-2 border-[#7DD3FC]" style="color:#0C4A6E;">
            📍 擺喺${targetChar.name}${targetPos ? targetPos.label : ''}
          </div>
        </div>
      </div>
    `;

  const slotBoxes = slotsDef.map((slot, idx) => {
    const val = state.gpSelected[slot.key];
    const isCurrent = !state.gpCompleted && idx === state.gpStep;
    const isSpeaking = state.gpSpeakingSlot === idx;
    if (val) {
      let inner = '';
      if (slot.key === 'verb') {
        const vObj = GIVE_PUT_VERBS[val] || GIVE_PUT_VERBS.give;
        inner = `${renderVerbImg(vObj.icon, 'w-14 h-14 sm:w-16 sm:h-16')}${renderTextLabel(vObj.label, vObj.jyutping, 'text-sm sm:text-base font-black')}`;
      } else if (slot.key === 'object') {
        inner = `${renderObjectImg(val, 'w-14 h-14 sm:w-16 sm:h-16')}${renderTextLabel(parts.objPart, parts.objJyut, 'text-sm sm:text-base font-black')}`;
      } else {
        const charId = String(val).split(':')[0];
        inner = `${renderCharacterImg(charId, 'w-14 h-14 sm:w-16 sm:h-16')}${renderTextLabel(parts.personPart, parts.personJyut, 'text-sm sm:text-base font-black')}`;
      }
      return `
        <button type="button" class="cs-slot ${slot.roleClass} filled cursor-pointer relative ${isSpeaking ? 'speaking-slot' : ''}" data-action="gp-speak-slot" data-idx="${idx}" aria-label="讀出詞語">
          <span class="st-slot-speak-chip">${renderSpeakerSvg('w-3.5 h-3.5')}</span>
          ${inner}
        </button>
      `;
    }
    return `
      <div class="cs-slot ${slot.roleClass} ${isCurrent ? 'active-slot' : ''} ${isSpeaking ? 'speaking-slot' : ''}">
        <span class="text-xs sm:text-sm font-extrabold opacity-80">${slot.label}</span>
        <span class="text-3xl font-black opacity-40">?</span>
      </div>
    `;
  }).join('');

  let choiceHtml = '';
  if (state.gpCompleted) {
    choiceHtml = `
      <div class="st-card p-4 text-center max-w-[860px] mx-auto space-y-2.5" style="background:#F0FDF4;border-color:#22C55E;">
        <div class="text-xl sm:text-2xl font-black" style="color:#14532D;">${parts.fullSentence}</div>
        ${state.settings.textMode === 'jyutping' ? `<div class="st-jyutping">${parts.fullJyut}</div>` : ''}
        <div class="flex flex-wrap items-center justify-center gap-2">
          <button type="button" class="st-btn !min-h-[44px] !px-3.5 !text-sm st-btn-amber" data-action="gp-replay-ans">
            ${renderSpeakerSvg('w-4 h-4')}
            <span>跟我講一次</span>
          </button>
          ${renderEmphasisBtn('gp-replay-emph', '🎯 重讀關鍵詞')}
          ${renderRecorderWidget(state.recStatus, !targetChar.isPerson ? item.person : 'panda')}
          <button type="button" class="st-btn !min-h-[44px] !px-3.5 !text-sm st-btn-blue" data-action="gp-bridge-act">
            <span>✋ 親手拖放一次</span>
          </button>
          <button type="button" class="st-btn !min-h-[44px] !px-4 !text-sm st-btn-green" data-action="gp-next">
            <span>下一題 →</span>
          </button>
        </div>
      </div>
    `;
  } else if (showExpressiveCover) {
    choiceHtml = renderExpressiveCover({
      recStatus: state.recStatus,
      promptText: '望住幅圖，先自己講一次「俾／擺＋物件＋人物」！',
      speakAction: 'gp-replay-q'
    });
  } else if (currentSlot) {
    const ids = state.gpSlotChoices[currentSlot.key] || [];
    const expected = currentSlot.key === 'verb'
      ? item.verb
      : (currentSlot.key === 'object' ? item.object : (item.verb === 'put' && item.pos ? `${item.person}:${item.pos}` : item.person));
    const gridCls = ids.length === 2 ? 'st-choice-grid-2' : 'st-choice-grid-3';

    choiceHtml = `
      <div class="max-w-[860px] mx-auto">
        <div class="mb-2 flex items-center justify-between gap-2">
          <span class="px-3 py-1 rounded-full text-sm font-black ${currentSlot.roleClass}" style="border:2.5px solid;">
            請揀：${currentSlot.label}
          </span>
          ${showHint ? `<span class="text-xs font-extrabold" style="color:#B45309;">✨ 睇吓發光嗰張卡</span>` : ''}
        </div>
        <div class="${gridCls}">
          ${ids.map((cid) => {
            const isHint = showHint && cid === expected;
            const isWig = state.gpWiggleId === `${currentSlot.key}:${cid}`;
            let cardContent = '';
            if (currentSlot.key === 'verb') {
              const vObj = GIVE_PUT_VERBS[cid] || GIVE_PUT_VERBS.give;
              cardContent = `
                ${renderVerbImg(vObj.icon, 'w-full max-w-[116px] aspect-square sm:w-28 sm:h-28 sm:max-w-none')}
                ${renderTextLabel(vObj.label, vObj.jyutping, 'text-xl sm:text-2xl font-black')}
                ${state.settings.textMode !== 'none' ? `<span class="text-[11px] font-bold" style="color:#6E5C4E;">${vObj.hint}</span>` : ''}
              `;
            } else if (currentSlot.key === 'object') {
              const oObj = OBJECTS[cid] || { name: cid, jyutping: '', classifier: '個' };
              const lbl = useClf ? `${cid === item.object ? item.clf : oObj.classifier}${oObj.name}` : oObj.name;
              cardContent = `${renderObjectImg(cid, 'w-full max-w-[96px] aspect-square sm:w-24 sm:h-24 sm:max-w-none')}${renderTextLabel(lbl, oObj.jyutping)}`;
            } else {
              const [charKey, posKey] = String(cid).split(':');
              const cObj = getCharacterInfo(charKey);
              const posMeta = posKey ? GIVE_PUT_POSITIONS[posKey] : targetPos;
              const lbl = item.verb === 'put' && posMeta ? `喺${cObj.name}${posMeta.label}` : cObj.name;
              const jyut = item.verb === 'put' && posMeta ? `hai2 ${cObj.jyutping} ${posMeta.jyutping}` : cObj.jyutping;
              cardContent = `
                ${renderCharacterImg(charKey, 'w-full max-w-[92px] aspect-square sm:w-24 sm:h-24 sm:max-w-none')}
                ${item.verb === 'put' && posMeta ? `<span class="st-gp-put-badge">${posMeta.badge}</span>` : ''}
                ${renderTextLabel(lbl, jyut, 'text-sm sm:text-base font-black')}
              `;
            }
            return `
              <button type="button" class="st-choice-card ${currentSlot.roleClass} ${isHint ? 'anim-hint-glow' : ''} ${isWig ? 'anim-wiggle' : ''}" data-action="gp-choice" data-slot="${currentSlot.key}" data-id="${cid}">
                ${cardContent}
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  return `
    <div class="st-container ${fadeCls}">
      ${headerHtml}
      ${renderPromptBanner(state.promptLevel, clueText)}
      <div class="st-split-work">
        <div class="st-split-media">
          ${visualSceneHtml}
        </div>
        <div class="st-split-panel">
          <div class="cs-slot-grid-3 max-w-[860px] mx-auto mb-3">
            ${slotBoxes}
          </div>
          ${choiceHtml}
        </div>
      </div>
      ${state.settings.scoringBar ? renderScoringBar() : ''}
    </div>
  `;
}
