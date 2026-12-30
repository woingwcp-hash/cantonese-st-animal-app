/* =========================================================================
   A4 Printable Flashcard Sheet (Quick Fix 2)
   Opens a clean preview sheet from the Therapist Console and prints cleanly
   via @media print CSS (dashed cut borders, hidden chrome).
   ========================================================================= */

import { ANIMAL_LIST, PEOPLE_LIST, GIVE_PUT_VERBS, VERBS, WHENS, DESCRIBES, HELPERS, OBJECTS, ANIMALS } from '../data/lexicon.js';
import { SEQUENCING_STORIES } from '../data/sequencingItems.js';
import { STORY4_ITEMS, STORY4_WHENS, STORY4_PLACES, STORY4_EVENTS } from '../data/story4Items.js';
import { SPOT_DIFF_ITEMS } from '../data/spotDiffItems.js';
import { SOCIAL_ITEMS } from '../data/socialItems.js';
import { CONCEPT_NEGATION_ITEMS, CONCEPT_CONJUNCTION_ITEMS } from '../data/conceptItems.js';
import { GIVE_PUT_ITEMS, buildGivePutParts } from '../data/givePutItems.js';
import { ASSET_URLS, assetUrl } from '../engine/art.js';

export const PRINT_DECKS = [
  { id: 'animals_verbs', label: '動物＋動詞卡' },
  { id: 'giveput',       label: '屋企人物＋俾擺句卡' },
  { id: 'semantics',     label: '時間＋感受＋推論卡' },
  { id: 'sequencing',    label: '排程序故事卡' },
  { id: 'story4',        label: '時地人事故事卡' },
  { id: 'spotdiff',      label: '動物找不同圖卡' },
  { id: 'social',        label: '社交情緒解難卡' },
  { id: 'concept',       label: '概念對比複句卡' },
  { id: 'objects',       label: '量詞物件卡' }
];

function esc(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildCardsForDeck(deckId, customCards = []) {
  if (deckId === 'animals_verbs') {
    const animals = ANIMAL_LIST.map((a) => ({
      img: ASSET_URLS.animal(a.id),
      title: a.name,
      sub: a.jyutping,
      tag: '邊個 (Who)',
      bd: '#F97316',
      square: true
    }));
    const verbs = Object.values(VERBS).map((v) => ({
      img: ASSET_URLS.verb(v.id),
      title: v.sv,
      sub: v.svJyut,
      tag: '做緊咩 (Doing)',
      bd: '#EAB308',
      square: true
    }));
    return animals.concat(verbs);
  }
  if (deckId === 'semantics') {
    const whens = Object.values(WHENS).map((w) => ({
      img: ASSET_URLS.icon(w.icon),
      title: w.label,
      sub: w.jyutping,
      tag: '幾時 (When)',
      bd: '#92400E',
      square: true
    }));
    const descs = Object.values(DESCRIBES).map((d) => ({
      img: ASSET_URLS.icon(d.icon),
      title: d.label,
      sub: d.jyutping,
      tag: '感受／形容 (Describe)',
      bd: '#64748B',
      square: true
    }));
    const helpers = Object.values(HELPERS).map((h) => ({
      img: ASSET_URLS.icon(h.icon),
      title: h.name,
      sub: h.jyutping,
      tag: '幫手人物 (Infer)',
      bd: '#0D9488',
      square: true
    }));
    return whens.concat(descs, helpers);
  }
  if (deckId === 'sequencing') {
    const out = [];
    for (const story of SEQUENCING_STORIES) {
      story.steps.forEach((st, idx) => {
        out.push({
          img: assetUrl(st.img),
          title: st.caption,
          sub: st.jyutping,
          tag: `${story.title}・${idx + 1}/${story.steps.length}`,
          bd: '#EC4899',
          square: false
        });
      });
    }
    return out;
  }
  if (deckId === 'story4') {
    const customList = (customCards || [])
      .filter((c) => c && typeof c.imgDataUrl === 'string' && c.imgDataUrl.startsWith('data:image/'))
      .map((c) => ({
        img: c.imgDataUrl,
        title: c.sentence,
        sub: `${c.when ? '時:' + c.when + ' ' : ''}${c.placeLabel ? '地:' + c.placeLabel : ''}`,
        tag: '📸 我的專屬相片故事卡',
        bd: '#10B981',
        square: false
      }));
    const builtIn = STORY4_ITEMS.map((item) => ({
      img: assetUrl(item.img),
      title: item.sentence,
      sub: item.sentenceJyut,
      tag: `時:${STORY4_WHENS[item.when].label}｜地:${STORY4_PLACES[item.place].label}｜人:${ANIMALS[item.who].name}｜事:${STORY4_EVENTS[item.event].label}`,
      bd: '#8B5CF6',
      square: false
    }));
    return customList.concat(builtIn);
  }
  if (deckId === 'social') {
    return SOCIAL_ITEMS.map((item) => ({
      img: assetUrl(item.img),
      title: item.modelSentence,
      sub: item.title,
      tag: `社交情緒 Lv ${item.level}・${item.title}`,
      bd: '#EA580C',
      square: false
    }));
  }
  if (deckId === 'concept') {
    const negs = CONCEPT_NEGATION_ITEMS.map((it) => {
      const target = it.choices.find((c) => c.id === it.targetId) || it.choices[0];
      const img = target.kind === 'object' ? ASSET_URLS.object(target.img) : (target.kind === 'seq' ? ASSET_URLS.sequencing(target.img) : ASSET_URLS.action(target.img));
      return { img, title: it.model, sub: it.prompt, tag: '🚫 否定句', bd: '#0D9488', square: target.kind === 'object' };
    });
    const conjs = CONCEPT_CONJUNCTION_ITEMS.map((it) => {
      const target = it.choices.find((c) => c.id === it.targetId) || it.choices[0];
      const img = target.kind === 'object' ? ASSET_URLS.object(target.img) : (target.kind === 'icon' ? ASSET_URLS.icon(target.img) : ASSET_URLS.action(target.img));
      return { img, title: it.model, sub: `${it.connLeft}…${it.connRight}…`, tag: '🔗 複句連詞', bd: '#2563EB', square: target.kind !== 'action' };
    });
    return negs.concat(conjs);
  }
  if (deckId === 'spotdiff') {
    const out = [];
    for (const item of SPOT_DIFF_ITEMS) {
      out.push({
        img: assetUrl(item.imgA),
        title: `${item.title}（圖一）`,
        sub: `共 ${item.diffs.length} 處不同・配對圖二`,
        tag: `找不同 Lv ${item.level}・圖一`,
        bd: '#D97706',
        square: false
      });
      out.push({
        img: assetUrl(item.imgB),
        title: `${item.title}（圖二）`,
        sub: item.diffs.map((d) => d.tag).join('・'),
        tag: `找不同 Lv ${item.level}・圖二`,
        bd: '#EA580C',
        square: false
      });
    }
    return out;
  }
  if (deckId === 'giveput') {
    const peopleCards = PEOPLE_LIST.map((p) => ({
      img: ASSET_URLS.person(p.id),
      title: p.name,
      sub: p.jyutping,
      tag: '屋企人物',
      bd: p.accent,
      square: true
    }));
    const verbCards = Object.values(GIVE_PUT_VERBS).map((v) => ({
      img: ASSET_URLS.verb(v.icon),
      title: v.label,
      sub: v.jyutping,
      tag: `動作：${v.hint}`,
      bd: '#EAB308',
      square: true
    }));
    const pickedItems = [
      ...GIVE_PUT_ITEMS.filter((x) => x.group === 'family' && x.verb === 'give').slice(0, 3),
      ...GIVE_PUT_ITEMS.filter((x) => x.group === 'family' && x.verb === 'put').slice(0, 3),
      ...GIVE_PUT_ITEMS.filter((x) => x.group === 'animal' && x.verb === 'give').slice(0, 3),
      ...GIVE_PUT_ITEMS.filter((x) => x.group === 'animal' && x.verb === 'put').slice(0, 3)
    ];
    const sentenceCards = pickedItems.map((it) => {
      const parts = buildGivePutParts(it, true);
      return {
        img: ASSET_URLS.object(it.object),
        title: parts.fullSentence,
        sub: parts.fullJyut,
        tag: `${it.verb === 'give' ? '👐 俾句式' : '📍 擺句式'}・Lv ${it.level}`,
        bd: it.verb === 'give' ? '#EC4899' : '#0284C7',
        square: true
      };
    });
    return peopleCards.concat(verbCards, sentenceCards);
  }
  return Object.values(OBJECTS).map((o) => ({
    img: ASSET_URLS.object(o.id),
    title: `一${o.classifier}${o.name}`,
    sub: o.jyutping,
    tag: `量詞：${o.classifier}`,
    bd: '#22C55E',
    square: true
  }));
}

export function renderPrintModal(state) {
  if (!state.printOpen) return '';
  const deckId = state.printDeck || 'animals_verbs';
  const showText = state.printShowText !== false;
  const showJyut = Boolean(state.printShowJyut);
  const deckMeta = PRINT_DECKS.find((d) => d.id === deckId) || PRINT_DECKS[0];
  const cards = buildCardsForDeck(deckId, state.customCards || []);

  return `
    <div class="st-print-overlay" role="dialog" aria-modal="true" aria-label="列印實體圖卡">
      <div class="st-print-controls">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h2 class="text-xl font-black m-0" style="color:#2B231D;">🖨️ 列印實體圖卡（A4 剪貼版）</h2>
            <p class="text-xs font-bold m-0" style="color:#6E5C4E;">揀好牌組後按「列印 / 儲存 PDF」，虛線框方便剪開做桌面配對</p>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" class="st-btn !min-h-[40px] !px-4 !text-sm st-btn-green" data-action="print-now">🖨️ 列印 / PDF</button>
            <button type="button" class="st-btn !min-h-[40px] !px-4 !text-sm" data-action="print-close">關閉</button>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-1.5 mb-2">
          ${PRINT_DECKS.map((d) => `
            <button type="button" class="st-pill-tab !min-h-[36px] !px-3 !text-xs sm:!text-sm ${deckId === d.id ? 'active' : ''}" data-action="print-deck" data-deck="${d.id}">${d.label}</button>
          `).join('')}
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <button type="button" class="st-check-chip !min-h-[36px] !py-1 !text-xs ${showText ? 'checked' : ''}" data-action="print-toggle-text">
            ${showText ? '☑' : '☐'} 顯示繁體字
          </button>
          <button type="button" class="st-check-chip !min-h-[36px] !py-1 !text-xs ${showJyut ? 'checked' : ''}" data-action="print-toggle-jyut">
            ${showJyut ? '☑' : '☐'} 顯示粵拼
          </button>
        </div>
      </div>

      <div class="st-print-sheet">
        <div class="st-print-header">
          <span>《粵語動物說話樂園》實體圖卡 — ${esc(deckMeta.label)}（共 ${cards.length} 張）</span>
          <span>A4 剪貼版</span>
        </div>
        <div class="st-print-grid">
          ${cards.map((c) => `
            <div class="st-print-card" style="border-color:${c.bd};">
              <div class="st-print-tag" style="color:${c.bd};">${esc(c.tag)}</div>
              <img src="${esc(c.img)}" alt="${esc(c.title)}" class="${c.square ? 'st-print-img-sq' : 'st-print-img-43'}" />
              ${showText ? `<div class="st-print-title">${esc(c.title)}</div>` : ''}
              ${showText && showJyut ? `<div class="st-print-sub">${esc(c.sub)}</div>` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}
