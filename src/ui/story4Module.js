/* =========================================================================
   Module 6: 時地人事故事屋（四素句故事圖卡） — v3.2
   Two modes:
   - Sub-mode A (guided): 🧩 四素講故事 — match 🟤時 → 🔵地 → 🟠人 → 🟡事
     from a rich 4:3 storybook picture card with full Kid Focus Mode,
     Expressive "先講後睇", 3-tier prompts, Fade Colors & Voice Recorder.
   - Sub-mode B (mix):    🎲 故事萬花筒 — tap/randomize 时・地・人・事 flip
     cards to compose a live visual story stage & tell your own story!
   ========================================================================= */

import { ANIMALS } from '../data/lexicon.js';
import {
  STORY4_SLOTS,
  STORY4_WHENS,
  STORY4_PLACES,
  STORY4_EVENTS,
  STORY4_ITEMS
} from '../data/story4Items.js';
import {
  ASSET_URLS,
  assetUrl,
  renderAnimalImg,
  renderObjectImg,
  renderVerbImg,
  renderIconImg,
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
  renderZoomTriggerBtn
} from './clinicalWidgets.js';

function renderEventThumb(eventObj, sizeClass = 'w-16 h-16 sm:w-20 sm:h-20') {
  if (!eventObj) return '';
  if (eventObj.thumbKind === 'seq') {
    return `<div class="overflow-hidden rounded-xl border-2 border-[#FDE68A] bg-white ${sizeClass} !aspect-[4/3]"><img src="${ASSET_URLS.sequencing(eventObj.thumbId)}" alt="${eventObj.label}" class="w-full h-full object-cover block pointer-events-none" draggable="false" /></div>`;
  }
  if (eventObj.thumbKind === 'object') {
    return renderObjectImg(eventObj.thumbId, sizeClass);
  }
  return renderVerbImg(eventObj.thumbId, sizeClass);
}

function renderPlaceThumb(placeObj, sizeClass = 'w-full max-w-[100px] aspect-[4/3] sm:w-32 sm:h-24 sm:max-w-none') {
  if (!placeObj) return '';
  return `
    <div class="relative overflow-hidden rounded-xl border-2 border-[#BFDBFE] bg-[#E8F6FF] shadow-sm ${sizeClass}">
      <img src="${ASSET_URLS.scene(placeObj.scene)}" alt="${placeObj.label}" class="w-full h-full object-cover block pointer-events-none" draggable="false" />
    </div>
  `;
}

export function getStory4MixSentence(mix) {
  const w = STORY4_WHENS[mix.when];
  const p = STORY4_PLACES[mix.place];
  const a = ANIMALS[mix.who];
  const ev = STORY4_EVENTS[mix.event];
  return `${w.label}，${a.name}${p.slotText}${ev.label}！`;
}

export function getStory4MixJyut(mix) {
  const w = STORY4_WHENS[mix.when];
  const p = STORY4_PLACES[mix.place];
  const a = ANIMALS[mix.who];
  const ev = STORY4_EVENTS[mix.event];
  return `${w.jyutping}, ${a.jyutping} ${p.jyutping} ${ev.jyutping}!`;
}

function getTargetIdForSlot(item, slotKey) {
  return item[slotKey] || '';
}

function getWordForSlot(item, slotKey) {
  if (slotKey === 'when') return STORY4_WHENS[item.when]?.label || '';
  if (slotKey === 'place') return STORY4_PLACES[item.place]?.label || '';
  if (slotKey === 'who') return ANIMALS[item.who]?.name || '';
  if (slotKey === 'event') return STORY4_EVENTS[item.event]?.label || '';
  return '';
}

export function renderStory4(state, renderTextLabel) {
  const subMode = state.story4SubMode === 'mix'
    ? 'mix'
    : (state.story4SubMode === 'custom' ? 'custom' : 'guided');
  const kidFocus = !!state.settings.kidFocusMode;
  const fadeCls = state.settings.fadeColors ? 'st-fade-colors' : '';

  const subModeTabsHtml = `
    <div class="flex flex-wrap items-center gap-2 mb-2" role="tablist" aria-label="故事屋模式">
      <button type="button" role="tab" aria-selected="${subMode === 'guided'}" class="st-pill-tab !min-h-[38px] !px-3.5 !text-xs sm:!text-sm ${subMode === 'guided' ? 'active' : ''}" data-action="story4-submode" data-mode="guided">
        🧩 四素講故事
      </button>
      <button type="button" role="tab" aria-selected="${subMode === 'mix'}" class="st-pill-tab !min-h-[38px] !px-3.5 !text-xs sm:!text-sm ${subMode === 'mix' ? 'active' : ''}" data-action="story4-submode" data-mode="mix">
        🎲 故事萬花筒
      </button>
      <button type="button" role="tab" aria-selected="${subMode === 'custom'}" class="st-pill-tab !min-h-[38px] !px-3.5 !text-xs sm:!text-sm ${subMode === 'custom' ? 'active' : ''}" data-action="story4-submode" data-mode="custom">
        📸 自製相片卡
      </button>
    </div>
  `;

  const renderHeader = ({ extraBadgeHtml = '', hasActiveBadge = false, drawerInner = '', speakAction = 'story4-replay-q', speakLabel = '讀提示', inlineControls = '' }) => kidFocus
    ? `
      <div class="st-focus-header mb-2.5">
        <div class="min-w-0 flex flex-wrap items-center gap-1.5">
          <span class="text-lg sm:text-xl font-black shrink-0" style="color:#581C87;">時地人事故事屋</span>
          ${extraBadgeHtml}
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          ${renderFocusAdjustButton(state.focusTrayOpen, hasActiveBadge)}
          <button type="button" class="st-btn !min-h-[38px] sm:!min-h-[40px] !px-3 sm:!px-3.5 !rounded-full !text-xs sm:!text-sm st-btn-amber" data-action="${speakAction}">
            ${renderSpeakerSvg('w-4 h-4')}
            <span>${speakLabel}</span>
          </button>
        </div>
      </div>
      ${renderFocusDrawer(state, `${subModeTabsHtml}${drawerInner}`)}
    `
    : `
      <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
        <div class="min-w-0 flex flex-wrap items-center gap-1.5">
          <span class="text-xl font-black shrink-0" style="color:#581C87;">時地人事故事屋</span>
          ${extraBadgeHtml}
        </div>
        <button type="button" class="st-btn !min-h-[40px] !px-3.5 !rounded-full !text-xs sm:!text-sm st-btn-amber" data-action="${speakAction}">
          ${renderSpeakerSvg('w-4 h-4')}
          <span>${speakLabel}</span>
        </button>
      </div>
      ${subModeTabsHtml}
      ${inlineControls}
    `;

  /* ======================= Sub-mode C: 📸 自製相片卡 ======================= */
  if (subMode === 'custom') {
    const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const draft = state.customCardDraft || { imgDataUrl: '', when: '朝早', placeLabel: '', whoName: '', eventLabel: '', sentence: '' };
    const cards = state.customCards || [];
    const autoSent = draft.sentence || (
      (draft.when || draft.placeLabel || draft.whoName || draft.eventLabel)
        ? `${draft.when ? draft.when + '，' : ''}${draft.whoName || ''}${draft.placeLabel ? '喺' + draft.placeLabel : ''}${draft.eventLabel || ''}！`
        : ''
    );

    return `
      <div class="st-container ${fadeCls}">
        ${renderHeader({
          extraBadgeHtml: `<span class="px-2 py-0.5 rounded-full text-[11px] sm:text-xs font-extrabold whitespace-nowrap" style="background:#ECFDF5;color:#065F46;border:2px solid #6EE7B7;">本機私隱保存</span>`,
          hasActiveBadge: false,
          drawerInner: '',
          speakAction: 'story4-custom-speak-draft',
          speakLabel: '試讀故事'
        })}

        <div class="st-card p-4 sm:p-5 max-w-[820px] mx-auto mb-4 space-y-3" style="background:#FAF5FF;border-color:#C4B5FD;">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-base sm:text-lg font-black m-0" style="color:#4C1D95;">📸 用真實生活相片自製專屬故事卡</h3>
            <span class="text-[11px] font-bold px-2 py-0.5 rounded-full" style="background:#DCFCE7;color:#14532D;">🔒 相片只存於本機 iPad</span>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <label class="st-btn st-btn-blue !min-h-[42px] !px-4 !text-sm cursor-pointer">
              <span>📷 影相／揀相簿</span>
              <input id="st-photo-input" type="file" accept="image/*" capture="environment" class="sr-only" />
            </label>
            ${draft.imgDataUrl ? `<img src="${draft.imgDataUrl}" alt="預覽" class="w-28 h-[84px] rounded-xl object-cover border-2 border-[#A78BFA]" />` : `<span class="text-xs font-bold" style="color:#6E5C4E;">揀一張小朋友或屋企人嘅生活照</span>`}
          </div>

          <div class="grid gap-2 sm:grid-cols-2">
            <label class="block text-xs font-extrabold" style="color:#78350F;">
              🟤 幾時（時）
              <input id="cc-when" type="text" maxlength="20" value="${esc(draft.when)}" placeholder="例：朝早 / 放學後" class="mt-1 w-full p-2 rounded-xl border-2 text-sm font-bold" style="border-color:#E5D5BF;background:#FFF;" />
            </label>
            <label class="block text-xs font-extrabold" style="color:#1E3A8A;">
              🔵 喺邊度（地）
              <input id="cc-place" type="text" maxlength="24" value="${esc(draft.placeLabel)}" placeholder="例：客廳 / 公園" class="mt-1 w-full p-2 rounded-xl border-2 text-sm font-bold" style="border-color:#E5D5BF;background:#FFF;" />
            </label>
            <label class="block text-xs font-extrabold" style="color:#9A3412;">
              🟠 邊個（人）
              <input id="cc-who" type="text" maxlength="24" value="${esc(draft.whoName)}" placeholder="例：哥哥 / 仔仔" class="mt-1 w-full p-2 rounded-xl border-2 text-sm font-bold" style="border-color:#E5D5BF;background:#FFF;" />
            </label>
            <label class="block text-xs font-extrabold" style="color:#854D0E;">
              🟡 做緊咩（事）
              <input id="cc-event" type="text" maxlength="40" value="${esc(draft.eventLabel)}" placeholder="例：砌緊積木" class="mt-1 w-full p-2 rounded-xl border-2 text-sm font-bold" style="border-color:#E5D5BF;background:#FFF;" />
            </label>
          </div>

          <label class="block text-xs font-extrabold" style="color:#4C1D95;">
            完整故事句（留空會自動拼好）
            <input id="cc-sentence" type="text" maxlength="120" value="${esc(draft.sentence)}" placeholder="${esc(autoSent || '例：朝早，哥哥喺客廳砌緊積木！')}" class="mt-1 w-full p-2 rounded-xl border-2 text-sm font-bold" style="border-color:#C4B5FD;background:#FFF;" />
          </label>

          <div class="flex flex-wrap items-center gap-2">
            <button type="button" class="st-btn st-btn-green !min-h-[42px] !px-5 !text-sm" data-action="story4-custom-save">💾 儲存專屬圖卡</button>
            <button type="button" class="st-btn !min-h-[42px] !px-4 !text-sm" data-action="story4-custom-clear">清空</button>
          </div>
        </div>

        <div class="max-w-[960px] mx-auto">
          <div class="text-sm font-black mb-2" style="color:#2B231D;">已儲存嘅專屬相片卡（${cards.length} 張）</div>
          ${cards.length ? `
            <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              ${cards.map((c) => `
                <div class="st-card p-3 flex flex-col gap-2" style="border-color:#C4B5FD;">
                  <div class="relative overflow-hidden rounded-xl aspect-[4/3] bg-[#F3E8FF]">
                    ${renderZoomTriggerBtn({ title: c.title, src: c.imgDataUrl, posClass: 'st-zoom-fab-sm' })}
                    <img src="${c.imgDataUrl}" alt="${esc(c.title)}" class="w-full h-full object-cover block" />
                  </div>
                  <div class="flex flex-wrap gap-1 text-[10px] font-black">
                    ${c.when ? `<span class="px-1.5 py-0.5 rounded-full cs-when">${esc(c.when)}</span>` : ''}
                    ${c.placeLabel ? `<span class="px-1.5 py-0.5 rounded-full cs-where">${esc(c.placeLabel)}</span>` : ''}
                    ${c.whoName ? `<span class="px-1.5 py-0.5 rounded-full cs-who">${esc(c.whoName)}</span>` : ''}
                    ${c.eventLabel ? `<span class="px-1.5 py-0.5 rounded-full cs-verb">${esc(c.eventLabel)}</span>` : ''}
                  </div>
                  <div class="text-sm font-black leading-snug" style="color:#2B231D;">${esc(c.sentence)}</div>
                  <div class="flex flex-wrap items-center gap-1.5 mt-auto">
                    <button type="button" class="st-btn !min-h-[34px] !px-2.5 !py-0 !rounded-full !text-xs st-btn-amber" data-action="story4-custom-speak" data-id="${esc(c.id)}">
                      ${renderSpeakerSvg('w-3.5 h-3.5')}<span>讀故事</span>
                    </button>
                    <button type="button" class="st-btn !min-h-[34px] !px-2.5 !py-0 !rounded-full !text-xs" data-action="story4-custom-voice" data-id="${esc(c.id)}">🎙️ 錄家長聲</button>
                    <button type="button" class="px-2 py-1 rounded-full text-[11px] font-black ml-auto cursor-pointer" style="background:#FFF1F2;color:#9F1239;border:1.5px solid #FECDD3;" data-action="story4-custom-del" data-id="${esc(c.id)}">刪</button>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : `<div class="st-card p-5 text-center text-xs sm:text-sm font-bold" style="color:#6E5C4E;">未有自製相片卡！影張日常生活照，套入「時地人事」幫小朋友類化到屋企對話。</div>`}
        </div>
      </div>
    `;
  }

  /* ======================= Sub-mode B: 故事萬花筒 ======================= */
  if (subMode === 'mix') {
    const mix = state.story4Mix;
    const w = STORY4_WHENS[mix.when];
    const p = STORY4_PLACES[mix.place];
    const a = ANIMALS[mix.who];
    const ev = STORY4_EVENTS[mix.event];
    const sentence = getStory4MixSentence(mix);
    const jyut = getStory4MixJyut(mix);

    const mixToolbarHtml = `
      <div class="flex flex-wrap items-center gap-1.5">
        <button type="button" class="st-pill-tab !min-h-[36px] !px-3 !py-1 !text-xs sm:!text-sm ${mix.hideText ? '!bg-[#EDE9FE] !border-[#8B5CF6] !text-[#4C1D95]' : ''}" data-action="story4-mix-toggle-text">
          ${mix.hideText ? '👀 顯示參考句' : '🙈 隱藏參考句（自己講）'}
        </button>
        <button type="button" class="st-pill-tab !min-h-[36px] !px-3 !py-1 !text-xs sm:!text-sm ${state.settings.fadeColors ? '!bg-[#E2E8F0] !border-[#475569] !text-[#0F172A]' : ''}" data-action="toggle-fade-colors">
          ${state.settings.fadeColors ? '🎨 褪色類化：開' : '🎨 褪色類化'}
        </button>
      </div>
    `;

    return `
      <div class="st-container ${fadeCls}">
        ${renderHeader({
          extraBadgeHtml: `<span class="px-2 py-0.5 rounded-full text-[11px] sm:text-xs font-extrabold whitespace-nowrap" style="background:#F3E8FF;color:#6B21A8;border:2px solid #D8B4FE;">自由創作</span>`,
          hasActiveBadge: !!(mix.hideText || state.settings.fadeColors),
          drawerInner: mixToolbarHtml,
          inlineControls: `<div class="mb-2.5">${mixToolbarHtml}</div>`,
          speakAction: 'story4-mix-speak',
          speakLabel: '讀故事'
        })}

        <div class="st-split-work">
          <div class="st-split-media">
            <div class="st-stage max-w-[620px] mx-auto mb-3">
              ${renderZoomTriggerBtn({ title: sentence, posClass: 'st-zoom-fab-bl' })}
              <div class="st-story4-mix-stage">
                <img src="${ASSET_URLS.scene(p.scene)}" alt="${p.label}" class="w-full h-full object-cover block select-none pointer-events-none" draggable="false" />
                <div class="st-story4-mix-when">
                  ${renderIconImg(w.icon, 'w-10 h-10 sm:w-12 sm:h-12 !rounded-xl')}
                  ${state.settings.textMode !== 'none' ? `<span class="text-xs sm:text-sm font-black" style="color:#78350F;">${w.label}</span>` : ''}
                </div>
                <div class="st-story4-mix-place-badge">
                  <span>${p.label}</span>
                </div>
                <div class="st-story4-mix-actor">
                  ${renderAnimalImg(a.id, 'w-28 h-28 sm:w-36 sm:h-36')}
                </div>
                <div class="st-story4-mix-event">
                  ${renderEventThumb(ev, 'w-16 h-16 sm:w-20 sm:h-20')}
                  ${state.settings.textMode !== 'none' ? `<span class="text-[11px] sm:text-xs font-black text-center leading-tight" style="color:#713F12;">${ev.label}</span>` : ''}
                </div>
              </div>
            </div>
          </div>

          <div class="st-split-panel">
            <div class="text-center text-xs sm:text-sm font-extrabold mb-1.5" style="color:#6E5C4E;">
              撳下面任何一張「時・地・人・事」卡就可以轉新元素，試吓自己講個故事啦！
            </div>

            <div class="cs-slot-grid-4 max-w-[860px] mx-auto mb-2.5">
              <button type="button" class="st-story4-mix-card cs-when" data-action="story4-mix-cycle" data-part="when" aria-label="轉換時間">
                <span class="st-story4-badge-sm" style="background:#92400E;color:#FFF;">時</span>
                ${renderIconImg(w.icon, 'w-12 h-12 sm:w-14 sm:h-14')}
                ${renderTextLabel(w.label, w.jyutping, 'text-xs sm:text-sm font-black')}
                <span class="text-[10px] font-bold opacity-65">↻ 撳轉</span>
              </button>

              <button type="button" class="st-story4-mix-card cs-where" data-action="story4-mix-cycle" data-part="place" aria-label="轉換地點">
                <span class="st-story4-badge-sm" style="background:#2563EB;color:#FFF;">地</span>
                ${renderPlaceThumb(p, 'w-[70px] h-[52px] sm:w-[80px] sm:h-[60px]')}
                ${renderTextLabel(p.label, p.jyutping, 'text-xs sm:text-sm font-black')}
                <span class="text-[10px] font-bold opacity-65">↻ 撳轉</span>
              </button>

              <button type="button" class="st-story4-mix-card cs-who" data-action="story4-mix-cycle" data-part="who" aria-label="轉換人物">
                <span class="st-story4-badge-sm" style="background:#EA580C;color:#FFF;">人</span>
                ${renderAnimalImg(a.id, 'w-12 h-12 sm:w-14 sm:h-14')}
                ${renderTextLabel(a.name, a.jyutping, 'text-xs sm:text-sm font-black')}
                <span class="text-[10px] font-bold opacity-65">↻ 撳轉</span>
              </button>

              <button type="button" class="st-story4-mix-card cs-verb" data-action="story4-mix-cycle" data-part="event" aria-label="轉換事件">
                <span class="st-story4-badge-sm" style="background:#CA8A04;color:#FFF;">事</span>
                ${renderEventThumb(ev, 'w-12 h-12 sm:w-14 sm:h-14')}
                ${renderTextLabel(ev.label, ev.jyutping, 'text-xs font-black leading-tight')}
                <span class="text-[10px] font-bold opacity-65">↻ 撳轉</span>
              </button>
            </div>

            <div class="st-card p-3 sm:p-3.5 max-w-[860px] mx-auto text-center space-y-2.5" style="background:linear-gradient(180deg,#FAF5FF 0%,#FFFFFF 100%);border-color:#D8B4FE;">
              ${mix.hideText ? `
                <div class="text-sm sm:text-base font-black" style="color:#6B21A8;">🎤 望住幅圖，試吓按「時 → 地 → 人 → 事」自己講成句！</div>
              ` : `
                <div class="text-base sm:text-lg font-black leading-relaxed" style="color:#2B231D;">${sentence}</div>
                ${state.settings.textMode === 'jyutping' ? `<div class="st-jyutping">${jyut}</div>` : ''}
              `}
              <div class="flex flex-wrap items-center justify-center gap-2">
                <button type="button" class="st-btn st-btn-primary !min-h-[42px] !px-3.5 !text-xs sm:!text-sm" data-action="story4-mix-random">
                  <span>🎲 隨機抽故事卡</span>
                </button>
                <button type="button" class="st-btn st-btn-amber !min-h-[42px] !px-3.5 !text-xs sm:!text-sm" data-action="story4-mix-speak">
                  ${renderSpeakerSvg('w-4 h-4')}
                  <span>讀出故事</span>
                </button>
                ${renderRecorderWidget(state.recStatus)}
                <button type="button" class="st-btn !min-h-[42px] !px-3 !text-xs" data-action="story4-mix-toggle-text">
                  <span>${mix.hideText ? '👀 顯示參考句' : '🙈 隱藏句'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ======================= Sub-mode A: 四素講故事 ======================= */
  const item = state.story4Current;
  const currentSlot = STORY4_SLOTS[state.story4Step] || null;
  const showExpressiveCover = state.settings.expressiveMode && !state.choicesRevealed && !state.story4Completed;
  const hasActiveBadge = !!(state.settings.expressiveMode || state.settings.fadeColors || state.promptLevel > 0);
  const clueWord = currentSlot ? getWordForSlot(item, currentSlot.key) : '';
  const clueText = state.promptLevel >= 3
    ? `完整故事：「${item.sentence}」`
    : (currentSlot
      ? `${item.clues?.[currentSlot.key] || ''}${state.promptLevel >= 2 && clueWord ? `（開頭：「${clueWord.slice(0, 1)}…」）` : ''}`
      : '');

  const toolbarHtml = renderClinicalToolbar({
    expressiveMode: state.settings.expressiveMode,
    promptLevel: state.promptLevel,
    showPrompt: !state.story4Completed,
    extraHtml: `<button type="button" class="st-pill-tab !min-h-[36px] !px-3 !py-1 !text-xs sm:!text-sm ${state.settings.fadeColors ? '!bg-[#E2E8F0] !border-[#475569] !text-[#0F172A]' : ''}" data-action="toggle-fade-colors">${state.settings.fadeColors ? '🎨 褪色類化：開' : '🎨 褪色類化'}</button>`
  });

  const storyPickerHtml = `
    <div class="flex flex-wrap items-center gap-1.5 mt-2">
      ${STORY4_ITEMS.map((st) => `
        <button type="button" class="st-check-chip !min-h-[32px] !py-0.5 !px-2.5 !text-xs !rounded-full ${item && item.id === st.id ? 'checked' : ''}" data-action="story4-pick" data-id="${st.id}">
          ${st.title}
        </button>
      `).join('')}
    </div>
  `;

  const slotBoxes = STORY4_SLOTS.map((slot, idx) => {
    const val = state.story4Selected[slot.key];
    const isCurrent = !state.story4Completed && idx === state.story4Step;
    const isSpeaking = state.story4SpeakingSlot === idx;
    if (val) {
      let inner = '';
      if (slot.key === 'when') {
        const w = STORY4_WHENS[val];
        inner = `${renderIconImg(w.icon, 'w-14 h-14 sm:w-16 sm:h-16')}${renderTextLabel(w.label, w.jyutping, 'text-xs sm:text-sm font-black')}`;
      } else if (slot.key === 'place') {
        const p = STORY4_PLACES[val];
        inner = `${renderPlaceThumb(p, 'w-[76px] h-[57px] sm:w-[92px] sm:h-[69px]')}${renderTextLabel(p.label, p.jyutping, 'text-xs sm:text-sm font-black')}`;
      } else if (slot.key === 'who') {
        const a = ANIMALS[val];
        inner = `${renderAnimalImg(a.id, 'w-14 h-14 sm:w-16 sm:h-16')}${renderTextLabel(a.name, a.jyutping, 'text-xs sm:text-sm font-black')}`;
      } else if (slot.key === 'event') {
        const ev = STORY4_EVENTS[val];
        inner = `${renderEventThumb(ev, 'w-14 h-14 sm:w-16 sm:h-16')}${renderTextLabel(ev.label, ev.jyutping, 'text-xs sm:text-sm font-black leading-tight')}`;
      }
      return `
        <button type="button" class="cs-slot ${slot.roleClass} filled cursor-pointer relative ${isSpeaking ? 'speaking-slot' : ''}" data-action="story4-speak-slot" data-idx="${idx}" aria-label="讀出${slot.short}">
          <span class="st-story4-badge-sm" style="background:${slot.color};color:#FFF;">${slot.short}</span>
          <span class="st-slot-speak-chip">${renderSpeakerSvg('w-3.5 h-3.5')}</span>
          ${inner}
        </button>
      `;
    }
    return `
      <div class="cs-slot ${slot.roleClass} relative ${isCurrent ? 'active-slot' : ''} ${isSpeaking ? 'speaking-slot' : ''}">
        <span class="st-story4-badge-sm" style="background:${slot.color};color:#FFF;">${slot.short}</span>
        <span class="text-xs sm:text-sm font-extrabold opacity-85 mt-1">${slot.label}</span>
        <span class="text-2xl sm:text-3xl font-black opacity-35">?</span>
      </div>
    `;
  }).join('');

  let bottomHtml = '';
  if (state.story4Completed) {
    const w = STORY4_WHENS[item.when];
    const p = STORY4_PLACES[item.place];
    const a = ANIMALS[item.who];
    const ev = STORY4_EVENTS[item.event];
    bottomHtml = `
      <div class="st-card p-4 sm:p-5 text-center max-w-[860px] mx-auto space-y-3" style="background:#F0FDF4;border-color:#22C55E;">
        <div class="flex flex-wrap items-center justify-center gap-1.5 text-xs sm:text-sm font-black">
          <span class="px-2.5 py-0.5 rounded-full cs-when" style="border:2px solid #92400E;">時：${w.label}</span>
          <span class="px-2.5 py-0.5 rounded-full cs-where" style="border:2px solid #3B82F6;">地：${p.label}</span>
          <span class="px-2.5 py-0.5 rounded-full cs-who" style="border:2px solid #F97316;">人：${a.name}</span>
          <span class="px-2.5 py-0.5 rounded-full cs-verb" style="border:2px solid #EAB308;">事：${ev.label}</span>
        </div>
        <div class="text-lg sm:text-2xl font-black leading-relaxed" style="color:#14532D;">${item.sentence}</div>
        ${state.settings.textMode === 'jyutping' ? `<div class="st-jyutping">${item.sentenceJyut}</div>` : ''}
        <div class="flex flex-wrap items-center justify-center gap-2.5">
          <button type="button" class="st-btn st-btn-amber" data-action="story4-replay">
            ${renderSpeakerSvg('w-5 h-5')}
            <span>逐格讀時地人事＋成句</span>
          </button>
          ${renderRecorderWidget(state.recStatus)}
          <button type="button" class="st-btn st-btn-green" data-action="story4-next">
            <span>下一張故事卡 →</span>
          </button>
        </div>
      </div>
    `;
  } else if (showExpressiveCover) {
    bottomHtml = renderExpressiveCover({
      recStatus: state.recStatus,
      promptText: '先望住張故事圖卡，按「時・地・人・事」自己講一次！',
      speakAction: 'story4-replay-q'
    });
  } else if (currentSlot) {
    const ids = state.story4SlotChoices[currentSlot.key] || [];
    const expected = getTargetIdForSlot(item, currentSlot.key);
    const showHint = state.story4MistakesOnStep >= 2 || state.promptLevel >= 1;
    const gridCls = ids.length === 2 ? 'st-choice-grid-2' : 'st-choice-grid-3';

    bottomHtml = `
      <div class="max-w-[860px] mx-auto">
        <div class="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span class="px-3 py-1 rounded-full text-xs sm:text-sm font-black ${currentSlot.roleClass}" style="border:2.5px solid;">
            ${currentSlot.badge}｜請揀：${currentSlot.label}
          </span>
          ${showHint ? `<span class="text-xs font-extrabold" style="color:#B45309;">✨ 睇吓發光嗰張卡</span>` : ''}
        </div>
        <div class="${gridCls}">
          ${ids.map((cid) => {
            const isHint = showHint && cid === expected;
            const isWig = state.story4WiggleId === `${currentSlot.key}:${cid}`;
            let cardInner = '';
            if (currentSlot.key === 'when') {
              const w = STORY4_WHENS[cid];
              cardInner = `${renderIconImg(w.icon, 'w-full max-w-[92px] aspect-square sm:w-28 sm:h-28 sm:max-w-none')}${renderTextLabel(w.label, w.jyutping)}`;
            } else if (currentSlot.key === 'place') {
              const p = STORY4_PLACES[cid];
              cardInner = `${renderPlaceThumb(p, 'w-full max-w-[104px] aspect-[4/3] sm:w-40 sm:h-[120px] sm:max-w-none')}${renderTextLabel(p.label, p.jyutping)}`;
            } else if (currentSlot.key === 'who') {
              const a = ANIMALS[cid];
              cardInner = `${renderAnimalImg(a.id, 'w-full max-w-[92px] aspect-square sm:w-28 sm:h-28 sm:max-w-none')}${renderTextLabel(a.name, a.jyutping)}`;
            } else if (currentSlot.key === 'event') {
              const ev = STORY4_EVENTS[cid];
              cardInner = `${renderEventThumb(ev, 'w-full max-w-[92px] aspect-square sm:w-28 sm:h-28 sm:max-w-none')}${renderTextLabel(ev.label, ev.jyutping, 'text-xs sm:text-sm font-black leading-tight text-center')}`;
            }
            return `
              <button type="button" class="st-choice-card ${currentSlot.roleClass} ${isHint ? 'anim-hint-glow' : ''} ${isWig ? 'anim-wiggle' : ''}" data-action="story4-choice" data-slot="${currentSlot.key}" data-id="${cid}">
                ${cardInner}
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  return `
    <div class="st-container ${fadeCls}">
      ${renderHeader({
        extraBadgeHtml: `<span class="px-2 py-0.5 rounded-full text-[11px] sm:text-xs font-extrabold whitespace-nowrap" style="background:#F3E8FF;color:#6B21A8;border:2px solid #D8B4FE;">${item.title}</span>`,
        hasActiveBadge,
        drawerInner: `${toolbarHtml}${storyPickerHtml}`,
        inlineControls: `${toolbarHtml}<div class="mb-2.5">${storyPickerHtml}</div>`,
        speakAction: 'story4-replay-q',
        speakLabel: '讀提示'
      })}
      ${renderPromptBanner(state.promptLevel, clueText)}

      <div class="st-split-work">
        <div class="st-split-media">
          <div class="st-stage max-w-[560px] mx-auto mb-3">
            ${renderZoomTriggerBtn({ title: item.title, src: assetUrl(item.img) })}
            <div class="st-scene-composer">
              <img src="${assetUrl(item.img)}" alt="${item.title}" class="w-full h-full object-cover block select-none pointer-events-none" draggable="false" />
            </div>
          </div>
        </div>

        <div class="st-split-panel">
          <div class="cs-slot-grid-4 max-w-[860px] mx-auto mb-3">
            ${slotBoxes}
          </div>
          ${bottomHtml}
        </div>
      </div>
      ${state.settings.scoringBar ? renderScoringBar() : ''}
    </div>
  `;
}
