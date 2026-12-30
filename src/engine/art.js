/* =========================================================================
   Kawaii Cartoon Art Renderer & Layered Die-Cut Scene Compositor
   Uses WebP picture-book illustrations + spatial CSS/HTML compositing.
   Tiny crisp inline SVG icons only for UI controls (star/speaker/lock/home)
   and abstract classifier shape hints (隻/條/個/本/杯/粒).
   ========================================================================= */

import { ANIMALS, PEOPLE, OBJECTS, PLACES, GO_PLACES } from '../data/lexicon.js';

export const ASSET_VERSION = '4.2';

export function assetUrl(relPath) {
  if (!relPath || relPath.startsWith('data:')) return relPath;
  if (typeof window !== 'undefined' && window.__ST_INLINE_ASSETS && window.__ST_INLINE_ASSETS[relPath]) {
    return window.__ST_INLINE_ASSETS[relPath];
  }
  return `${relPath}?v=${ASSET_VERSION}`;
}

export const ASSET_URLS = {
  animal: (id) => assetUrl(`./assets/images/animals/${id}.webp`),
  person: (id) => assetUrl(`./assets/images/people/${id}.webp`),
  object: (id) => assetUrl(`./assets/images/objects/${id}.webp`),
  verb: (id) => assetUrl(`./assets/images/verbs/${id}.webp`),
  scene: (id) => assetUrl(`./assets/images/scenes/${id}.webp`),
  action: (id) => assetUrl(`./assets/images/actions/${id}.webp`),
  sequencing: (id) => assetUrl(`./assets/images/sequencing/${id}.webp`),
  story4: (id) => assetUrl(`./assets/images/story4/${id}.webp`),
  spotdiff: (id) => assetUrl(`./assets/images/spotdiff/${id}.webp`),
  social: (id) => assetUrl(`./assets/images/social/${id}.webp`),
  icon: (id) => assetUrl(`./assets/images/icons/${id}.webp`)
};

/* Maps animal_verb(_object) to dedicated full-bleed cartoon action illustrations */
const ACTION_SCENE_MAP = {
  dog_eat_bread:          { dir: 'action',     id: 'dog_eat_bread',          fx: 'eat' },
  cat_eat_fish:           { dir: 'action',     id: 'cat_eat_fish',           fx: 'eat' },
  rabbit_eat_carrot:      { dir: 'sequencing', id: 'carrot_4',               fx: 'eat' },
  panda_eat_bamboo:       { dir: 'action',     id: 'panda_eat_bamboo',       fx: 'eat' },
  monkey_eat_banana:      { dir: 'sequencing', id: 'banana_3',               fx: 'eat' },
  monkey_eat_apple:       { dir: 'action',     id: 'monkey_eat_apple',       fx: 'eat' },
  dog_drink_water:        { dir: 'action',     id: 'dog_drink_water',        fx: 'drink' },
  penguin_drink_milk:     { dir: 'action',     id: 'penguin_drink_milk',     fx: 'drink' },
  elephant_kick_ball:     { dir: 'action',     id: 'elephant_kick_ball',     fx: 'kick' },
  cat_kick_ball:          { dir: 'action',     id: 'cat_kick_ball',          fx: 'kick' },
  duck_read_storybook:    { dir: 'action',     id: 'duck_read_storybook',    fx: 'read' },
  rabbit_draw_sketchbook: { dir: 'action',     id: 'rabbit_draw_sketchbook', fx: 'draw' },
  rabbit_read_storybook:  { dir: 'action',     id: 'rabbit_read_storybook',  fx: 'read' },
  monkey_draw_sketchbook: { dir: 'action',     id: 'monkey_draw_sketchbook', fx: 'draw' },
  cat_sleep:              { dir: 'action',     id: 'cat_sleep',              fx: 'sleep' },
  penguin_sleep:          { dir: 'action',     id: 'penguin_sleep',          fx: 'sleep' },
  panda_sleep:            { dir: 'sequencing', id: 'bedtime_4',              fx: 'sleep' },
  dog_bath:               { dir: 'sequencing', id: 'bath_2',                 fx: 'bath' },
  duck_bath:              { dir: 'action',     id: 'duck_bath',              fx: 'bath' },
  dog_blow_bubbles:       { dir: 'action',     id: 'dog_blow_bubbles',       fx: 'bath' },
  rabbit_blow_candle:     { dir: 'action',     id: 'rabbit_blow_candle',     fx: 'read' },
  panda_cut_apple:        { dir: 'action',     id: 'panda_cut_apple',        fx: 'eat' },
  cat_wipe_table:         { dir: 'action',     id: 'cat_wipe_table',         fx: 'bath' },
  cat_wipe:               { dir: 'action',     id: 'cat_wipe_table',         fx: 'bath' },
  rabbit_open_box:        { dir: 'action',     id: 'rabbit_open_box',        fx: 'read' },
  rabbit_open:            { dir: 'action',     id: 'rabbit_open_box',        fx: 'read' },
  elephant_push_cart:     { dir: 'action',     id: 'elephant_push_cart',     fx: 'kick' },
  rabbit_jump:            { dir: 'action',     id: 'rabbit_jump',            fx: 'kick' },
  panda_hug_teddy:        { dir: 'action',     id: 'panda_hug_bear',         fx: 'read' },
  panda_hug:              { dir: 'action',     id: 'panda_hug_bear',         fx: 'read' },
  desc_cat_scared:        { dir: 'action',     id: 'desc_cat_scared',        fx: 'read' },
  desc_panda_angry:       { dir: 'action',     id: 'desc_panda_angry',       fx: 'read' },
  when_rainy_duck_umbrella:{ dir: 'action',    id: 'when_rainy_duck_umbrella', fx: 'drink' }
};

function renderActionFxOverlay(fxType, activeAnim = false) {
  let html = '';
  if (fxType === 'eat' || fxType === 'eat_noodles') {
    html += `
      <div class="st-action-fx" aria-hidden="true">
        <span class="st-fx-crumb" style="left:44%;top:48%;background:#FBBF24;"></span>
        <span class="st-fx-crumb" style="left:58%;top:45%;background:#FDBA74;animation-delay:0.28s;"></span>
        <span class="st-fx-crumb" style="left:36%;top:53%;background:#FEF08A;animation-delay:0.55s;"></span>
        <span class="st-fx-spark" style="left:22%;top:22%;color:#F59E0B;">✦</span>
        <span class="st-fx-spark" style="left:78%;top:24%;color:#FB7185;animation-delay:0.4s;">✦</span>
      </div>
    `;
  } else if (fxType === 'drink') {
    html += `
      <div class="st-action-fx" aria-hidden="true">
        <span class="st-fx-drop" style="left:54%;top:26%;"></span>
        <span class="st-fx-drop" style="left:60%;top:32%;animation-delay:0.35s;"></span>
        <span class="st-fx-spark" style="left:24%;top:24%;color:#38BDF8;">✦</span>
      </div>
    `;
  } else if (fxType === 'kick' || fxType === 'slide') {
    html += `
      <div class="st-action-fx" aria-hidden="true">
        <span class="st-fx-swoosh" style="left:68%;top:24%;">»</span>
        <span class="st-fx-spark" style="left:74%;top:18%;color:#FACC15;">★</span>
        <span class="st-fx-spark" style="left:22%;top:22%;color:#38BDF8;animation-delay:0.3s;">✦</span>
      </div>
    `;
  } else if (fxType === 'sleep') {
    html += `
      <div class="st-sleep-badge" aria-hidden="true">
        <span class="st-zzz">Z</span>
        <span class="st-zzz st-zzz-2">z</span>
      </div>
    `;
  } else if (fxType === 'bath' || fxType === 'swim') {
    html += `
      <div class="st-action-fx" aria-hidden="true">
        <span class="st-fx-bubble" style="left:20%;bottom:18%;width:18px;height:18px;"></span>
        <span class="st-fx-bubble" style="left:76%;bottom:24%;width:24px;height:24px;animation-delay:0.5s;"></span>
        <span class="st-fx-bubble" style="left:32%;bottom:12%;width:14px;height:14px;animation-delay:0.95s;"></span>
        <span class="st-fx-bubble" style="left:64%;bottom:16%;width:16px;height:16px;animation-delay:1.3s;"></span>
      </div>
    `;
  } else {
    html += `
      <div class="st-action-fx" aria-hidden="true">
        <span class="st-fx-spark" style="left:20%;top:24%;color:#FACC15;">✦</span>
        <span class="st-fx-spark" style="left:78%;top:22%;color:#F472B6;animation-delay:0.35s;">✦</span>
        <span class="st-fx-spark" style="left:50%;top:14%;color:#38BDF8;animation-delay:0.7s;">★</span>
      </div>
    `;
  }

  if (activeAnim) {
    html += `
      <div class="st-stage-sparkles" aria-hidden="true">
        <span class="st-spark" style="left:16%;top:18%;">✦</span>
        <span class="st-spark" style="left:82%;top:16%;animation-delay:0.25s;color:#F472B6;">✦</span>
        <span class="st-spark" style="left:22%;top:64%;animation-delay:0.45s;color:#38BDF8;">★</span>
        <span class="st-spark" style="left:80%;top:58%;animation-delay:0.15s;color:#FACC15;">★</span>
      </div>
    `;
  }
  return html;
}

export function renderAnimalImg(id, sizeClass = 'w-16 h-16', extraClass = '') {
  const name = ANIMALS[id]?.name || id;
  return `<img src="${ASSET_URLS.animal(id)}" alt="${name}" class="st-sticker-img object-contain select-none pointer-events-none ${sizeClass} ${extraClass}" draggable="false" />`;
}

export function renderPersonImg(id, sizeClass = 'w-24 h-24', extraClass = '') {
  const name = PEOPLE[id]?.name || id;
  return `<img src="${ASSET_URLS.person(id)}" alt="${name}" class="st-sticker-img object-contain select-none pointer-events-none ${sizeClass} ${extraClass}" draggable="false" />`;
}

export function renderCharacterImg(id, sizeClass = 'w-24 h-24', extraClass = '') {
  if (PEOPLE[id]) return renderPersonImg(id, sizeClass, extraClass);
  return renderAnimalImg(id, sizeClass, extraClass);
}

export function renderObjectImg(id, sizeClass = 'w-14 h-14', extraClass = '') {
  const name = OBJECTS[id]?.name || id;
  return `<img src="${ASSET_URLS.object(id)}" alt="${name}" class="st-sticker-img object-contain select-none pointer-events-none ${sizeClass} ${extraClass}" draggable="false" />`;
}

export function renderVerbImg(id, sizeClass = 'w-16 h-16', extraClass = '') {
  return `<img src="${ASSET_URLS.verb(id)}" alt="${id}" class="rounded-2xl object-cover select-none pointer-events-none shadow-sm border-2 border-[#EFE4D2] ${sizeClass} ${extraClass}" draggable="false" />`;
}

export function renderIconImg(id, sizeClass = 'w-20 h-20', extraClass = '') {
  return `<img src="${ASSET_URLS.icon(id)}" alt="${id}" class="rounded-2xl object-cover select-none pointer-events-none shadow-sm border-2 border-[#EFE4D2] bg-white ${sizeClass} ${extraClass}" draggable="false" />`;
}

export function renderPlaceCard(goPlaceId, sizeClass = 'w-24 h-16') {
  const p = GO_PLACES[goPlaceId];
  const sceneKey = p?.scene || 'park';
  return `
    <div class="relative overflow-hidden rounded-xl border-2 border-[#BFDBFE] bg-[#E8F6FF] shadow-sm ${sizeClass}">
      <img src="${ASSET_URLS.scene(sceneKey)}" alt="${p?.name || ''}" class="w-full h-full object-cover block" draggable="false" />
    </div>
  `;
}

export function renderShopItemImgs(item, count = 1) {
  const renderOne = (cls) => item.kind === 'animal' ? renderAnimalImg(item.id, cls) : renderObjectImg(item.id, cls);
  if (count === 1) return `<div class="flex items-center justify-center">${renderOne('w-36 h-36 sm:w-44 sm:h-44')}</div>`;
  if (count === 2) return `<div class="flex items-center justify-center gap-3">${renderOne('w-28 h-28 sm:w-32 sm:h-32')}${renderOne('w-28 h-28 sm:w-32 sm:h-32')}</div>`;
  return `<div class="flex items-center justify-center gap-2">${renderOne('w-24 h-24 sm:w-28 sm:h-28')}${renderOne('w-24 h-24 sm:w-28 sm:h-28')}${renderOne('w-24 h-24 sm:w-28 sm:h-28')}</div>`;
}

/* Spatial Diagram Thumbnail for Module 3 "Where" Choice Cards */
export function renderSpatialBadge(placeId, sizeClass = 'w-20 h-14') {
  const p = PLACES[placeId];
  const sceneKey = p?.scene || 'grass';
  let dotStyle = 'left:50%;top:55%;';
  if (placeId === 'house_in') dotStyle = 'left:53%;top:66%;';
  else if (placeId === 'house_on') dotStyle = 'left:50%;top:22%;';
  else if (placeId === 'box_in') dotStyle = 'left:48%;top:54%;';
  else if (placeId === 'tree_under') dotStyle = 'left:50%;top:74%;';
  else if (placeId === 'grass_on') dotStyle = 'left:50%;top:62%;';
  else if (placeId === 'table_front') dotStyle = 'left:50%;top:74%;';
  else if (placeId === 'bathtub') dotStyle = 'left:46%;top:50%;';
  else if (placeId === 'park') dotStyle = 'left:38%;top:60%;';

  return `
    <div class="relative overflow-hidden rounded-xl border-2 border-[#E5D5BF] bg-[#E8F6FF] ${sizeClass}">
      <img src="${ASSET_URLS.scene(sceneKey)}" alt="${p?.name || ''}" class="w-full h-full object-cover block" draggable="false" />
      <span class="st-spatial-dot" style="${dotStyle}"></span>
    </div>
  `;
}

/* Classifier abstract visual shape hints (always clear for pre-readers) */
export function renderClassifierIconSvg(cls, sizeClass = 'w-12 h-12') {
  const s = '#5C4332';
  let inner = '';
  if (cls === '隻') {
    inner = `
      <ellipse cx="50" cy="60" rx="18" ry="15" fill="#FDBA74" stroke="${s}" stroke-width="3.2"/>
      <circle cx="29" cy="40" r="8" fill="#FDBA74" stroke="${s}" stroke-width="3"/>
      <circle cx="43" cy="29" r="8" fill="#FDBA74" stroke="${s}" stroke-width="3"/>
      <circle cx="58" cy="29" r="8" fill="#FDBA74" stroke="${s}" stroke-width="3"/>
      <circle cx="72" cy="40" r="8" fill="#FDBA74" stroke="${s}" stroke-width="3"/>
    `;
  } else if (cls === '條') {
    inner = `
      <path d="M16 62 Q40 24 84 48" fill="none" stroke="#38BDF8" stroke-width="18" stroke-linecap="round"/>
      <path d="M16 62 Q40 24 84 48" fill="none" stroke="${s}" stroke-width="2.5" stroke-linecap="round" opacity="0.32"/>
      <circle cx="24" cy="53" r="3.5" fill="#FFFFFF" opacity="0.88"/>
    `;
  } else if (cls === '個') {
    inner = `
      <circle cx="50" cy="50" r="28" fill="#FB7185" stroke="${s}" stroke-width="3.2"/>
      <ellipse cx="40" cy="39" rx="6" ry="9" transform="rotate(26 40 39)" fill="#FFFFFF" opacity="0.55"/>
    `;
  } else if (cls === '本') {
    inner = `
      <path d="M18 32 L50 24 L82 32 L82 74 L50 82 L18 74 Z" fill="#60A5FA" stroke="${s}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M24 34 L49 29 L49 74 L24 69 Z" fill="#FFFFFF"/>
      <path d="M51 29 L76 34 L76 69 L51 74 Z" fill="#FFFBEB"/>
    `;
  } else if (cls === '杯') {
    inner = `
      <polygon points="28,28 72,28 65,80 35,80" fill="#BAE6FD" stroke="${s}" stroke-width="3.2" stroke-linejoin="round"/>
      <polygon points="32,46 68,46 64,77 36,77" fill="#38BDF8"/>
      <ellipse cx="50" cy="28" rx="22" ry="5" fill="#F0F9FF" stroke="${s}" stroke-width="2.6"/>
    `;
  } else if (cls === '粒') {
    inner = `
      <circle cx="50" cy="56" r="14" fill="#F43F5E" stroke="${s}" stroke-width="3.2"/>
      <circle cx="45" cy="51" r="3.5" fill="#FFFFFF" opacity="0.7"/>
      <circle cx="32" cy="34" r="5" fill="#FDE047"/>
      <circle cx="68" cy="36" r="5" fill="#FDE047"/>
    `;
  }
  return `<svg viewBox="0 0 100 100" class="${sizeClass}" aria-hidden="true">${inner}</svg>`;
}

/* Dual-Path Storybook Action Stage Composer (4:3 responsive container)
   Path A: Dedicated full-bleed cartoon action illustration + lively verb FX
   Path B: Verb-animated layered spatial compositor (for free combos) */
export function renderScene({ animalId, verbId, objectId, placeId, actionImg = null, seqImg = null, clueImg = null, objClue = null, activityId = null, activeAnim = false }) {
  // Clean pure-white clue card stage for Twinkl-style Wh- inference questions
  if (clueImg) {
    return `
      <div class="st-scene-composer flex items-center justify-center bg-white">
        <img src="${ASSET_URLS.icon(clueImg)}" alt="線索圖卡" class="w-[74%] h-[74%] max-w-[300px] max-h-[300px] object-contain block" draggable="false" />
        ${activeAnim ? renderActionFxOverlay('read', true) : ''}
      </div>
    `;
  }
  if (objClue && OBJECTS[objClue]) {
    return `
      <div class="st-scene-composer flex items-center justify-center bg-white">
        <img src="${ASSET_URLS.object(objClue)}" alt="${OBJECTS[objClue].name}" class="w-[68%] h-[68%] max-w-[280px] max-h-[280px] object-contain block st-sticker-img" draggable="false" />
        ${activeAnim ? renderActionFxOverlay('read', true) : ''}
      </div>
    `;
  }
  if (seqImg) {
    const fxKey = verbId || 'read';
    return `
      <div class="st-scene-composer st-action-stage st-action-${fxKey}">
        <img src="${ASSET_URLS.sequencing(seqImg)}" alt="情境示範圖" class="st-action-img" draggable="false" />
        ${renderActionFxOverlay(fxKey, activeAnim)}
      </div>
    `;
  }
  // Path A1: Explicit go_place_act / spvo dedicated scene
  if (actionImg) {
    const fxKey = activityId || verbId || 'read';
    return `
      <div class="st-scene-composer st-action-stage st-action-${fxKey}">
        <img src="${ASSET_URLS.action(actionImg)}" alt="動作示範圖" class="st-action-img" draggable="false" />
        ${renderActionFxOverlay(fxKey, activeAnim)}
      </div>
    `;
  }

  // Path A2: Dedicated SV/SVO/Wh action scene when no non-bathtub spatial preposition overrides it
  if (!placeId || placeId === 'bathtub') {
    const keyFull = `${animalId}_${verbId}_${objectId || ''}`;
    const keyShort = `${animalId}_${verbId}`;
    const match = ACTION_SCENE_MAP[keyFull] || ACTION_SCENE_MAP[keyShort];
    if (match) {
      const src = match.dir === 'action' ? ASSET_URLS.action(match.id) : ASSET_URLS.sequencing(match.id);
      return `
        <div class="st-scene-composer st-action-stage st-action-${match.fx}">
          <img src="${src}" alt="${ANIMALS[animalId]?.name || ''}動作圖" class="st-action-img" draggable="false" />
          ${renderActionFxOverlay(match.fx, activeAnim)}
        </div>
      `;
    }
  }

  // Path B: Verb-animated layered spatial compositor
  const effectivePlace = placeId || (verbId === 'bath' ? 'bathtub' : 'grass');
  const sceneKey = PLACES[effectivePlace]?.scene || 'grass';

  let animalPos = 'left:39%;bottom:10%;width:38%;';
  let propPos = 'left:69%;bottom:14%;width:24%;';
  let overlayHtml = '';

  if (effectivePlace === 'park') {
    animalPos = 'left:34%;bottom:10%;width:39%;';
    propPos = 'left:60%;bottom:12%;width:23%;';
  } else if (effectivePlace === 'house_in') {
    animalPos = 'left:53%;bottom:17%;width:22%;';
    propPos = 'left:67%;bottom:15%;width:16%;';
  } else if (effectivePlace === 'house_on') {
    animalPos = 'left:48%;top:2%;width:27%;';
    propPos = 'left:70%;top:12%;width:18%;';
  } else if (effectivePlace === 'box_in') {
    animalPos = 'left:46%;bottom:30%;width:31%;';
    propPos = 'left:66%;bottom:31%;width:18%;';
    overlayHtml += `<div class="st-box-lip" aria-hidden="true"></div>`;
  } else if (effectivePlace === 'tree_under') {
    animalPos = 'left:44%;bottom:7%;width:31%;';
    propPos = 'left:68%;bottom:9%;width:20%;';
  } else if (effectivePlace === 'table_front') {
    animalPos = 'left:45%;bottom:5%;width:38%;';
    propPos = 'left:71%;bottom:10%;width:21%;';
  } else if (effectivePlace === 'bathtub' || verbId === 'bath') {
    animalPos = 'left:44%;bottom:30%;width:34%;';
    propPos = 'left:70%;bottom:36%;width:18%;';
    overlayHtml += `
      <div class="st-tub-bubbles" aria-hidden="true">
        <span class="st-foam-puff" style="left:28%;bottom:24%;width:18%;height:14%;"></span>
        <span class="st-foam-puff" style="left:41%;bottom:22%;width:22%;height:16%;"></span>
        <span class="st-foam-puff" style="left:56%;bottom:25%;width:19%;height:15%;"></span>
        <span class="st-foam-puff" style="left:36%;bottom:31%;width:15%;height:11%;"></span>
        <span class="st-foam-puff" style="left:50%;bottom:30%;width:14%;height:10%;"></span>
      </div>
    `;
  }

  let propId = objectId || null;
  if (!propId && verbId && verbId !== 'bath' && verbId !== 'sleep') {
    const defaults = { eat: 'apple', drink: 'water', kick: 'ball', read: 'storybook', draw: 'sketchbook' };
    propId = defaults[verbId] || null;
  }

  // Always add subtle verb-specific ambient FX so the verb reads instantly
  if (verbId) {
    overlayHtml += renderActionFxOverlay(verbId, activeAnim);
  } else if (activeAnim) {
    overlayHtml += `
      <div class="st-stage-sparkles" aria-hidden="true">
        <span class="st-spark" style="left:16%;top:18%;">✦</span>
        <span class="st-spark" style="left:82%;top:16%;animation-delay:0.25s;color:#F472B6;">✦</span>
        <span class="st-spark" style="left:22%;top:64%;animation-delay:0.45s;color:#38BDF8;">★</span>
        <span class="st-spark" style="left:80%;top:58%;animation-delay:0.15s;color:#FACC15;">★</span>
      </div>
    `;
  }

  const verbCls = verbId ? `st-layer-verb-${verbId}` : '';

  return `
    <div class="st-scene-composer ${verbCls}">
      <img src="${ASSET_URLS.scene(sceneKey)}" alt="場景背景" class="st-scene-bg" draggable="false" />
      ${animalId ? `
        <div class="st-scene-animal ${activeAnim ? 'anim-happy-pop' : ''}" style="${animalPos}">
          <img src="${ASSET_URLS.animal(animalId)}" alt="${ANIMALS[animalId]?.name || ''}" class="w-full h-auto block st-sticker-img st-layer-animal-img" draggable="false" />
        </div>
      ` : ''}
      ${propId && OBJECTS[propId] ? `
        <div class="st-scene-prop ${activeAnim ? 'anim-happy-pop' : ''}" style="${propPos}">
          <img src="${ASSET_URLS.object(propId)}" alt="${OBJECTS[propId]?.name || ''}" class="w-full h-auto block st-sticker-img st-layer-prop-img" draggable="false" />
        </div>
      ` : ''}
      ${overlayHtml}
    </div>
  `;
}

/* Crisp compact UI icons */
export function renderStarSvg(filled, sizeClass = 'w-5 h-5') {
  if (filled) {
    return `<svg viewBox="0 0 24 24" class="${sizeClass}" aria-hidden="true"><path d="M12 2.4l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.2l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.4z" fill="#F59E0B" stroke="#B45309" stroke-width="1.4" stroke-linejoin="round"/></svg>`;
  }
  return `<svg viewBox="0 0 24 24" class="${sizeClass}" aria-hidden="true"><path d="M12 3l2.7 5.5 6 .9-4.3 4.2 1 6-5.4-2.8-5.4 2.8 1-6-4.3-4.2 6-.9L12 3z" fill="none" stroke="#CBB597" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
}

export function renderSpeakerSvg(sizeClass = 'w-5 h-5') {
  return `<svg viewBox="0 0 24 24" class="${sizeClass}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.2a9 9 0 0 1 0 13.6"/></svg>`;
}

export function renderLockSvg(sizeClass = 'w-5 h-5') {
  return `<svg viewBox="0 0 24 24" class="${sizeClass}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="3"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;
}

export function renderHomeSvg(sizeClass = 'w-5 h-5') {
  return `<svg viewBox="0 0 24 24" class="${sizeClass}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 10v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10"/></svg>`;
}
