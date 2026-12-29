import { renderStarSvg, renderHomeSvg, renderLockSvg } from '../engine/art.js';

export function renderTopBar(state) {
  const lvShort = `Lv ${state.settings.level}`;
  const lvAge = state.settings.level === 1 ? ' (2–3歲)' : state.settings.level === 2 ? ' (3–4歲)' : ' (4–6歲)';
  const r = 24;
  const c = 2 * Math.PI * r;
  const starsHtml = [0, 1, 2, 3, 4].map((i) => `
    <div class="st-star-slot ${i < state.stars ? 'filled' : ''}" data-slot="${i}" aria-label="星星 ${i + 1}">
      ${renderStarSvg(i < state.stars, 'w-4 h-4 sm:w-5 sm:h-5')}
    </div>
  `).join('');

  const mode = state.settings.textMode;
  const modeShort = mode === 'none' ? '圖' : (mode === 'text' ? '字' : '拼');
  const modeLong = mode === 'none' ? '🖼️ 純圖' : (mode === 'text' ? '字 繁體' : '拼 粵拼');

  return `
    <header class="st-topbar">
      <div class="st-topbar-inner">
        <div class="flex items-center gap-1 sm:gap-2 shrink-0">
          ${state.screen !== 'home' ? `
            <button type="button" class="st-btn !min-h-[38px] !w-[38px] sm:!w-auto sm:!min-h-[42px] !p-0 sm:!px-3 !rounded-full !text-sm" data-action="go-home" aria-label="返回主頁">
              ${renderHomeSvg('w-4 h-4 sm:w-5 sm:h-5')}
              <span class="hidden sm:inline">主頁</span>
            </button>
          ` : ''}
          <span class="inline-flex items-center px-1.5 sm:px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-extrabold whitespace-nowrap" style="background:#FEF3C7;color:#92400E;border:2px solid #FDE68A;">
            ${lvShort}<span class="hidden md:inline">${lvAge}</span>
          </span>
          ${(() => {
            const prof = state.activeProfileId && (state.profiles || []).find((p) => p.id === state.activeProfileId);
            if (!prof) return '';
            const safeName = String(prof.name || '').replace(/[<>&"']/g, '').slice(0, 10);
            return `<button type="button" class="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-black whitespace-nowrap cursor-pointer" style="background:#F0FDFA;color:#115E59;border:2px solid #5EEAD4;" data-action="open-console-profiles" title="切換小朋友檔案"><span>${prof.avatar || '🐾'}</span><span>${safeName}</span></button>`;
          })()}
        </div>

        <div class="st-token-board" title="儲滿 5 粒星開派對！">
          ${starsHtml}
          <span class="hidden sm:inline text-xs font-extrabold ml-1 tabular-nums" style="color:#92400E;">${state.stars}/5</span>
        </div>

        <div class="flex items-center gap-1 sm:gap-1.5 shrink-0">
          ${!(state.settings.kidFocusMode && state.screen !== 'home') ? `
            <button type="button" class="st-btn !min-h-[38px] !px-2 sm:!px-3 !py-0 !rounded-full !text-xs font-black whitespace-nowrap" data-action="cycle-text-mode" title="切換純圖卡 / 繁體字 / 粵拼" aria-label="切換文字顯示模式" style="background:#FFF7ED;border-color:#FDBA74;color:#9A3412;">
              <span class="sm:hidden">${modeShort}</span>
              <span class="hidden sm:inline">${modeLong}</span>
            </button>
          ` : ''}
          <div class="st-lock-wrap">
            <svg class="st-lock-ring" viewBox="0 0 54 54" aria-hidden="true">
              <circle cx="27" cy="27" r="${r}" fill="none" stroke="rgba(180,83,9,0.16)" stroke-width="4"/>
              <circle id="lock-progress-circle" cx="27" cy="27" r="${r}" fill="none" stroke="#F97316" stroke-width="4" stroke-linecap="round"
                style="stroke-dasharray:${c};stroke-dashoffset:${c};"/>
            </svg>
            <button type="button" id="lock-btn" class="st-lock-btn" aria-label="長按 1.5 秒開啟治療師控制台" title="長按 1.5 秒開啟治療師控制台">
              ${renderLockSvg('w-4 h-4 sm:w-5 sm:h-5')}
            </button>
          </div>
        </div>
      </div>
    </header>
  `;
}

export function renderScoringBar() {
  return `
    <div class="st-scoring-bar" role="region" aria-label="治療師記分欄">
      <span class="text-xs font-extrabold whitespace-nowrap px-0.5 text-center sm:text-left" style="color:#6E5C4E;">治療師記分<span class="hidden sm:inline">：</span></span>
      <div class="st-score-grid">
        <button type="button" class="st-score-pill" data-action="score" data-outcome="ind" style="background:#DCFCE7;border-color:#22C55E;color:#14532D;">✅ 獨立</button>
        <button type="button" class="st-score-pill" data-action="score" data-outcome="prompt" style="background:#FEF9C3;border-color:#EAB308;color:#713F12;">🟡 提示</button>
        <button type="button" class="st-score-pill" data-action="score" data-outcome="retry" style="background:#FFE4E6;border-color:#FB7185;color:#881337;">🔁 重試</button>
      </div>
    </div>
  `;
}
