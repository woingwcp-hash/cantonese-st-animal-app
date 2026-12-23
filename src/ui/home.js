import { ANIMAL_LIST, CLASSIFIERS } from '../data/lexicon.js';
import { renderAnimalImg, renderObjectImg, renderSpatialBadge } from '../engine/art.js';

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
      </section>

      <section class="st-home-grid-4 mb-6">
        <button type="button" class="st-module-card" data-action="nav" data-screen="svo" style="border-color:#FDBA74;background:linear-gradient(180deg,#FFFFFF 0%,#FFF9F2 100%);">
          <div class="flex items-center justify-center gap-1 h-24">
            ${renderAnimalImg('cat', 'w-20 h-20')}
            ${renderObjectImg('fish', 'w-16 h-16')}
          </div>
          <div class="text-xl font-black" style="color:#2B231D;">彩色拼句工場</div>
          <div class="text-sm font-bold" style="color:#6E5C4E;">SVO 句子結構・色彩語意法</div>
          <div class="flex flex-wrap justify-center gap-1.5 mt-1">
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-who" style="border:2px solid #F97316;">邊個</span>
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-verb" style="border:2px solid #EAB308;">做緊咩</span>
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-object" style="border:2px solid #22C55E;">咩嘢</span>
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-where" style="border:2px solid #3B82F6;">喺邊度</span>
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
          <div class="text-sm font-bold" style="color:#6E5C4E;">Wh- 疑問句理解・完整句示範</div>
          <div class="flex flex-wrap justify-center gap-1.5 mt-1">
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-who" style="border:2px solid #F97316;">邊個</span>
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-verb" style="border:2px solid #EAB308;">做緊咩</span>
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-where" style="border:2px solid #3B82F6;">喺邊度</span>
          </div>
        </button>

        <button type="button" class="st-module-card" data-action="nav" data-screen="sequencing" style="border-color:#F9A8D4;background:linear-gradient(180deg,#FFFFFF 0%,#FFF5FA 100%);">
          <div class="flex items-center justify-center gap-1.5 h-24">
            <img src="./assets/images/sequencing/carrot_1.webp" alt="淋水" class="w-[74px] h-[56px] rounded-xl object-cover border-2 border-white shadow-md -rotate-3" draggable="false" />
            <img src="./assets/images/sequencing/carrot_3.webp" alt="掹紅蘿蔔" class="w-[74px] h-[56px] rounded-xl object-cover border-2 border-white shadow-md rotate-3" draggable="false" />
          </div>
          <div class="text-xl font-black" style="color:#2B231D;">排程序圖卡</div>
          <div class="text-sm font-bold" style="color:#6E5C4E;">故事先後排序・講連接詞表達</div>
          <div class="flex flex-wrap justify-center gap-1.5 mt-1">
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-who" style="border:2px solid #F97316;">首先</span>
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-where" style="border:2px solid #3B82F6;">跟住</span>
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-verb" style="border:2px solid #EAB308;">然後</span>
            <span class="px-2 py-0.5 rounded-full text-xs font-extrabold cs-object" style="border:2px solid #22C55E;">最後</span>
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
