import { ANIMAL_LIST, CLASSIFIERS } from '../data/lexicon.js';
import { ASSET_URLS, renderAnimalImg, renderPersonImg, renderObjectImg, renderVerbImg, renderIconImg, renderSpatialBadge } from '../engine/art.js';

export function renderHome(state) {
  const greetingBtns = ANIMAL_LIST.map((a) => `
    <button type="button" class="st-choice-card !min-h-[104px] !p-2 !rounded-2xl ${state.greetingActiveId === a.id ? 'anim-bounce' : ''}" data-action="greet-animal" data-id="${a.id}" style="border-color:${state.greetingActiveId === a.id ? a.accent : '#E7D8C3'};">
      ${renderAnimalImg(a.id, 'w-14 h-14 sm:w-16 sm:h-16')}
      <span class="text-xs sm:text-sm font-extrabold" style="color:#2B231D;">${a.name}</span>
    </button>
  `).join('');

  return `
    <div class="st-container">
      <section class="text-center mb-5 pt-1">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-extrabold mb-2" style="background:#FFF7ED;color:#9A3412;border:2px solid #FDBA74;">
          廣東話兒科言語治療・2–6 歲卡通繪本版
        </div>
        <h1 class="text-3xl sm:text-4xl font-black tracking-tight m-0" style="color:#2B231D;">
          粵語動物說話樂園
        </h1>
        <p class="mt-2 mb-0 text-sm sm:text-base font-bold" style="color:#6E5C4E;">
          揀一個樂園練習講句子，儲滿 5 粒星星開動物獎勵小派對！
        </p>
        <div class="mt-3 flex flex-wrap items-center justify-center gap-2">
          <button type="button" class="st-focus-home-pill ${state.settings.kidFocusMode ? 'is-on' : ''}" data-action="toggle-kid-focus" aria-pressed="${!!state.settings.kidFocusMode}">
            ${state.settings.kidFocusMode
              ? `<span>🎯 專注模式：開</span>`
              : `<span>🎯 專注模式：關</span>`}
          </button>
          <button type="button" class="st-focus-home-pill ${state.schedule?.active ? 'is-on' : ''}" data-action="open-schedule-modal" style="${state.schedule?.active ? 'background:#FFFBEB;border-color:#F59E0B;color:#92400E;' : ''}">
            <span>📅 ${state.schedule?.active ? '課堂流程：進行中' : '今日課堂流程'}</span>
          </button>
          <button type="button" class="st-focus-home-pill ${state.activeProfileId ? 'is-on' : ''}" data-action="open-console-profiles">
            ${(() => {
              const p = state.activeProfileId && (state.profiles || []).find((x) => x.id === state.activeProfileId);
              if (!p) return '<span>👤 小朋友檔案</span>';
              const safe = String(p.name || '').replace(/[<>&"']/g, '').slice(0, 10);
              return `<span>${p.avatar || '🐾'} 檔案：${safe}</span>`;
            })()}
          </button>
        </div>
      </section>

      <section class="st-home-grid-9 mb-6">
        <button type="button" class="st-module-card" data-action="nav" data-screen="svo" style="border-color:#FDBA74;background:linear-gradient(180deg,#FFFFFF 0%,#FFF9F2 100%);">
          <div class="flex items-center justify-center gap-1 h-24">
            <img src="${ASSET_URLS.action('dog_eat_bread')}" alt="狗狗食麵包" class="w-[96px] h-[72px] rounded-2xl object-cover border-2 border-white shadow-md" draggable="false" />
          </div>
          <div class="text-xl font-black" style="color:#2B231D;">彩色拼句工場</div>
          <div class="text-sm font-bold" style="color:#6E5C4E;">7 種句式・感受白雲卡・褪色類化</div>
          <div class="flex flex-wrap justify-center gap-1.5 mt-1">
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-who" style="border:2px solid #F97316;">人物＋動作</span>
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-when" style="border:2px solid #92400E;">幾時</span>
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-describe" style="border:2px dashed #64748B;">感受</span>
          </div>
        </button>

        <button type="button" class="st-module-card" data-action="nav" data-screen="classifier" style="border-color:#86EFAC;background:linear-gradient(180deg,#FFFFFF 0%,#F4FFF7 100%);">
          <div class="flex items-center justify-center gap-1.5 h-24">
            ${renderObjectImg('banana', 'w-16 h-16')}
            ${renderObjectImg('apple', 'w-16 h-16')}
            ${renderObjectImg('milk', 'w-14 h-14')}
          </div>
          <div class="text-xl font-black" style="color:#2B231D;">動物量詞小商店</div>
          <div class="text-sm font-bold" style="color:#6E5C4E;">唔再萬能「個」！視覺配對量詞</div>
          <div class="flex flex-wrap justify-center gap-1.5 mt-1">
            ${CLASSIFIERS.map((c) => `<span class="px-2 py-0.5 rounded-full text-xs font-extrabold" style="background:#F0FDF4;color:#14532D;border:2px solid #22C55E;">${c.id}</span>`).join('')}
          </div>
        </button>

        <button type="button" class="st-module-card" data-action="nav" data-screen="wh" style="border-color:#93C5FD;background:linear-gradient(180deg,#FFFFFF 0%,#F3F8FF 100%);">
          <div class="flex items-center justify-center gap-2 h-24">
            ${renderAnimalImg('dog', 'w-20 h-20')}
            ${renderSpatialBadge('house_in', 'w-20 h-16')}
          </div>
          <div class="text-xl font-black" style="color:#2B231D;">動物偵探問答屋</div>
          <div class="text-sm font-bold" style="color:#6E5C4E;">Wh- 疑問句＋因果「點解」＋情境推論</div>
          <div class="flex flex-wrap justify-center gap-1.5 mt-1">
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-when" style="border:2px solid #92400E;">幾時</span>
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-why" style="border:2px solid #A855F7;">點解</span>
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-infer" style="border:2px solid #0D9488;">推論</span>
          </div>
        </button>

        <button type="button" class="st-module-card" data-action="nav" data-screen="sequencing" style="border-color:#F9A8D4;background:linear-gradient(180deg,#FFFFFF 0%,#FFF5FA 100%);">
          <div class="flex items-center justify-center gap-1.5 h-24">
            <img src="${ASSET_URLS.sequencing('dimsum_3')}" alt="飲茶" class="w-[74px] h-[56px] rounded-xl object-cover border-2 border-white shadow-md -rotate-3" draggable="false" />
            <img src="${ASSET_URLS.sequencing('rainy_3')}" alt="落雨擔遮" class="w-[74px] h-[56px] rounded-xl object-cover border-2 border-white shadow-md rotate-3" draggable="false" />
          </div>
          <div class="text-xl font-black" style="color:#2B231D;">排程序圖卡</div>
          <div class="text-sm font-bold" style="color:#6E5C4E;">日常程序・飲茶返學・故事小記者覆述</div>
          <div class="flex flex-wrap justify-center gap-1.5 mt-1">
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-who" style="border:2px solid #F97316;">2–5 步</span>
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-where" style="border:2px solid #3B82F6;">香港生活</span>
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-why" style="border:2px solid #A855F7;">故事覆述</span>
          </div>
        </button>

        <button type="button" class="st-module-card" data-action="nav" data-screen="listen" style="border-color:#5EEAD4;background:linear-gradient(135deg,#F0FDFA 0%,#FFFFFF 55%,#FFF7ED 100%);">
          <div class="flex items-center justify-center gap-2 h-24">
            <img src="${ASSET_URLS.scene('playroom')}" alt="玩具房" class="w-[88px] h-[66px] rounded-2xl object-cover border-2 border-white shadow-md -rotate-2" draggable="false" />
            ${renderAnimalImg('cat', 'w-14 h-14')}
          </div>
          <div class="text-xl font-black" style="color:#115E59;">🧲 童聽同貼・猜謎屋</div>
          <div class="text-sm font-bold" style="color:#4B5563;">聽指令拖放貼紙＆特徵猜謎學定義</div>
          <div class="flex flex-wrap justify-center gap-1.5 mt-1">
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-infer" style="border:2px solid #0D9488;">量詞＋空間</span>
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-where" style="border:2px solid #3B82F6;">雙步驟</span>
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-when" style="border:2px solid #92400E;">猜謎</span>
          </div>
        </button>

        <button type="button" class="st-module-card" data-action="nav" data-screen="story4" style="border-color:#C4B5FD;background:linear-gradient(135deg,#FAF5FF 0%,#FFFFFF 58%,#FFFBEB 100%);">
          <div class="flex items-center justify-center gap-1.5 h-24">
            <img src="${ASSET_URLS.story4('morning_cat_dimsum')}" alt="朝早貓貓飲茶" class="w-[74px] h-[56px] rounded-xl object-cover border-2 border-white shadow-md -rotate-3" draggable="false" />
            <img src="${ASSET_URLS.story4('afternoon_dog_bubbles')}" alt="下晝狗狗吹波" class="w-[74px] h-[56px] rounded-xl object-cover border-2 border-white shadow-md rotate-3" draggable="false" />
          </div>
          <div class="text-xl font-black" style="color:#581C87;">📚 時地人事故事屋</div>
          <div class="text-sm font-bold" style="color:#4B5563;">四素配對・故事萬花筒・影相自製卡</div>
          <div class="flex flex-wrap justify-center gap-1.5 mt-1">
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-when" style="border:2px solid #92400E;">時地人事</span>
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-why" style="border:2px solid #A855F7;">📸 相片卡</span>
          </div>
        </button>

        <button type="button" class="st-module-card" data-action="nav" data-screen="spotdiff" style="border-color:#FCD34D;background:linear-gradient(135deg,#FFFBEB 0%,#FFFFFF 55%,#FEF3C7 100%);">
          <div class="flex items-center justify-center gap-1.5 h-24">
            <img src="${ASSET_URLS.spotdiff('sd_picnic_a')}" alt="公園野餐找不同" class="w-[74px] h-[56px] rounded-xl object-cover border-2 border-white shadow-md -rotate-2" draggable="false" />
            <img src="${ASSET_URLS.spotdiff('sd_teahouse_a')}" alt="茶樓飲茶找不同" class="w-[74px] h-[56px] rounded-xl object-cover border-2 border-white shadow-md rotate-2" draggable="false" />
          </div>
          <div class="text-xl font-black" style="color:#9A3412;">🔎 動物找不同</div>
          <div class="text-sm font-bold" style="color:#5E4C3E;">10 大香港場景・放大鏡・對比詞彙</div>
          <div class="flex flex-wrap justify-center gap-1.5 mt-1">
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold" style="background:#FEF3C7;color:#92400E;border:2px solid #F59E0B;">🔬 放大鏡</span>
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-object" style="border:2px solid #22C55E;">10 關</span>
          </div>
        </button>

        <button type="button" class="st-module-card" data-action="nav" data-screen="social" style="border-color:#FDBA74;background:linear-gradient(135deg,#FFF7ED 0%,#FFFFFF 55%,#FEF2F2 100%);">
          <div class="flex items-center justify-center gap-1.5 h-24">
            <img src="${ASSET_URLS.social('fall_park')}" alt="公園跌親關心朋友" class="w-[74px] h-[56px] rounded-xl object-cover border-2 border-white shadow-md -rotate-2" draggable="false" />
            <img src="${ASSET_URLS.social('share_slide')}" alt="排隊玩滑梯" class="w-[74px] h-[56px] rounded-xl object-cover border-2 border-white shadow-md rotate-2" draggable="false" />
          </div>
          <div class="text-xl font-black" style="color:#9A3412;">💛 社交情緒解難屋</div>
          <div class="text-sm font-bold" style="color:#5E4C3E;">辨認情緒・禮貌應對・升小社交情境</div>
          <div class="flex flex-wrap justify-center gap-1.5 mt-1">
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-who" style="border:2px solid #F97316;">心智理論</span>
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-describe" style="border:2px dashed #64748B;">情緒詞</span>
          </div>
        </button>

        <button type="button" class="st-module-card" data-action="nav" data-screen="concept" style="border-color:#5EEAD4;background:linear-gradient(135deg,#F0FDFA 0%,#FFFFFF 55%,#EFF6FF 100%);">
          <div class="flex items-center justify-center gap-1.5 h-24">
            ${renderIconImg('when_rainy', 'w-14 h-14')}
            <span class="text-lg font-black" style="color:#0D9488;">➜</span>
            ${renderObjectImg('umbrella', 'w-14 h-14')}
          </div>
          <div class="text-xl font-black" style="color:#0F766E;">⚖️ 概念對比・複句</div>
          <div class="text-sm font-bold" style="color:#4B5563;">否定句・比較級・雖然但係／如果就會</div>
          <div class="flex flex-wrap justify-center gap-1.5 mt-1">
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-infer" style="border:2px solid #0D9488;">唔係／大啲</span>
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-where" style="border:2px solid #3B82F6;">複句連詞</span>
          </div>
        </button>

        <button type="button" class="st-module-card st-module-card-featured" data-action="nav" data-screen="giveput" style="border-color:#F9A8D4;background:linear-gradient(135deg,#FDF2F8 0%,#FFFFFF 48%,#FFF7ED 100%);">
          <div class="flex items-center justify-center gap-2 shrink-0 h-24">
            ${renderPersonImg('mom', 'w-16 h-16 sm:w-20 sm:h-20')}
            ${renderVerbImg('give', 'w-14 h-14 sm:w-16 sm:h-16')}
            ${renderObjectImg('apple', 'w-12 h-12 sm:w-14 sm:h-14')}
            ${renderVerbImg('put', 'w-14 h-14 sm:w-16 sm:h-16')}
          </div>
          <div class="st-module-card-featured-meta">
            <div class="flex flex-wrap items-center justify-center md:justify-start gap-2">
              <span class="text-xl font-black" style="color:#9D174D;">🎁 俾／擺句式屋</span>
              <span class="px-2 py-0.5 rounded-full text-[11px] font-black" style="background:#FCE7F3;color:#9D174D;border:1.5px solid #F472B6;">NEW v4.2</span>
            </div>
            <div class="text-sm font-bold" style="color:#5E4C3E;">先聽指令親手拖放，再拼出「俾／擺＋物件＋人物／位置」！支援屋企人物＋動物朋友同量詞切換</div>
            <div class="st-module-card-featured-badges">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold cs-verb" style="border:2px solid #EAB308;">俾＋物件＋人物</span>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold cs-where" style="border:2px solid #3B82F6;">擺＋物件＋位置</span>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold cs-who" style="border:2px solid #F97316;">屋企人物＋動物</span>
            </div>
          </div>
        </button>
      </section>

      <section class="st-card p-4 sm:p-5">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div class="text-base sm:text-lg font-black" style="color:#2B231D;">動物打招呼（熱身探索）</div>
          <span class="text-xs font-bold" style="color:#6E5C4E;">撳一撳聽廣東話名同叫聲</span>
        </div>
        <div class="st-greeting-strip">
          ${greetingBtns}
        </div>
      </section>
    </div>
  `;
}
