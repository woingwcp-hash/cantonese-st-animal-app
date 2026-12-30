/* =========================================================================
   First-Then Visual Schedule ("先做…再玩…" 課堂視覺時間表) — v4.0
   Reduces transition anxiety for 2–6yo / SEN learners by showing exact
   ordered mini-tasks ending with 🎉 Reward Party.
   ========================================================================= */

export const SCHEDULE_MODULES = [
  { id: 'svo',        icon: '🧩', label: '拼句工場' },
  { id: 'classifier', icon: '🛒', label: '量詞商店' },
  { id: 'wh',         icon: '🕵️', label: '偵探問答' },
  { id: 'sequencing', icon: '🗂️', label: '排程序' },
  { id: 'listen',     icon: '🧲', label: '童聽同貼' },
  { id: 'story4',     icon: '📚', label: '時地人事' },
  { id: 'spotdiff',   icon: '🔎', label: '找不同' },
  { id: 'social',     icon: '💛', label: '社交情緒' },
  { id: 'concept',    icon: '⚖️', label: '概念複句' },
  { id: 'giveput',    icon: '🎁', label: '俾擺句式' }
];

export const SCHEDULE_PRESETS = [
  {
    id: 'warmup_2_3',
    label: '🌱 2–3歲 熱身（輕鬆）',
    steps: [
      { module: 'classifier', target: 2 },
      { module: 'spotdiff', target: 1 }
    ]
  },
  {
    id: 'balanced_3_4',
    label: '⭐ 3–4歲 平衡訓練',
    steps: [
      { module: 'classifier', target: 2 },
      { module: 'story4', target: 2 },
      { module: 'spotdiff', target: 1 }
    ]
  },
  {
    id: 'prep_4_6',
    label: '🚀 4–6歲 升小挑戰',
    steps: [
      { module: 'social', target: 2 },
      { module: 'concept', target: 2 },
      { module: 'sequencing', target: 1 }
    ]
  }
];

function modMeta(id) {
  return SCHEDULE_MODULES.find((m) => m.id === id) || SCHEDULE_MODULES[0];
}

export function renderScheduleBar(state) {
  const sch = state.schedule;
  if (!sch || !sch.active || !sch.steps || !sch.steps.length) return '';
  const curIdx = sch.currentIdx;
  const curStep = sch.steps[curIdx];
  const allDone = curIdx >= sch.steps.length;
  const stepReadyNext = curStep && curStep.done >= curStep.target;

  return `
    <div class="st-schedule-bar" role="region" aria-label="今日課堂流程">
      <div class="st-schedule-track">
        ${sch.steps.map((st, idx) => {
          const m = modMeta(st.module);
          const isDone = idx < curIdx || st.done >= st.target;
          const isActive = idx === curIdx && !allDone;
          return `
            <button type="button" class="st-schedule-step ${isDone ? 'is-done' : ''} ${isActive ? 'is-active' : ''}" data-action="schedule-jump" data-idx="${idx}">
              <span>${isDone ? '✅' : m.icon}</span>
              <span class="hidden sm:inline">${m.label}</span>
              <span class="tabular-nums text-[11px] opacity-85">${Math.min(st.done, st.target)}/${st.target}</span>
            </button>
            <span class="text-xs opacity-40" aria-hidden="true">›</span>
          `;
        }).join('')}
        <span class="st-schedule-step ${allDone ? 'is-active is-party' : 'is-party'}">
          <span>🎉</span><span class="hidden sm:inline">派對</span>
        </span>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        ${allDone ? `
          <button type="button" class="st-btn !min-h-[32px] !px-3 !py-0 !rounded-full !text-xs st-btn-green" data-action="schedule-finish-party">🎉 開派對！</button>
        ` : (stepReadyNext ? `
          <button type="button" class="st-btn !min-h-[32px] !px-3 !py-0 !rounded-full !text-xs st-btn-amber anim-pulse-cta" data-action="schedule-next-step">下一關 →</button>
        ` : '')}
        <button type="button" class="px-2 py-1 rounded-full text-[11px] font-black cursor-pointer" style="background:#FFF1F2;color:#9F1239;border:1.5px solid #FECDD3;" data-action="schedule-stop" aria-label="結束課堂流程">✕</button>
      </div>
    </div>
  `;
}

export function renderScheduleModal(state) {
  if (!state.scheduleModalOpen) return '';
  const draft = state.scheduleDraft || [
    { module: 'classifier', target: 2 },
    { module: 'story4', target: 2 },
    { module: 'spotdiff', target: 1 }
  ];

  return `
    <div class="st-modal-backdrop" role="dialog" aria-modal="true" aria-label="編排今日課堂流程">
      <div class="st-modal-panel">
        <div class="flex items-center justify-between gap-2 mb-3 pb-2 border-b-2" style="border-color:#EFE4D2;">
          <div>
            <h2 class="text-xl font-black m-0" style="color:#2B231D;">📅 視覺時間表（先做…再玩…）</h2>
            <p class="text-xs font-bold m-0" style="color:#6E5C4E;">預先排好今日任務格仔，完成就自動開 🎉 獎勵派對，減少轉堂抗拒</p>
          </div>
          <button type="button" class="st-btn !min-h-[40px] !px-3.5 !rounded-full !text-sm" data-action="schedule-modal-close">關閉</button>
        </div>

        <div class="st-console-section">
          <div class="text-sm font-black mb-2" style="color:#2B231D;">快速套用推薦組合</div>
          <div class="flex flex-wrap gap-2">
            ${SCHEDULE_PRESETS.map((p) => `
              <button type="button" class="st-pill-tab !min-h-[40px] !text-xs sm:!text-sm" data-action="schedule-apply-preset" data-id="${p.id}">
                ${p.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="st-console-section space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <div class="text-sm font-black" style="color:#2B231D;">自訂任務步驟（2–4 關）</div>
            ${draft.length < 4 ? `<button type="button" class="st-check-chip !min-h-[34px] !py-0.5 !text-xs" data-action="schedule-draft-add">＋ 加一關</button>` : ''}
          </div>
          <div class="space-y-2">
            ${draft.map((st, idx) => `
              <div class="flex flex-wrap items-center gap-2 p-2.5 rounded-2xl border-2" style="background:#FFFBF2;border-color:#EFE4D2;">
                <span class="w-6 h-6 rounded-full text-xs font-black flex items-center justify-center shrink-0" style="background:#F97316;color:#FFF;">${idx + 1}</span>
                <select class="flex-1 min-w-[130px] p-2 rounded-xl border-2 text-sm font-bold" style="border-color:#E5D5BF;background:#FFF;" data-schedule-mod-idx="${idx}">
                  ${SCHEDULE_MODULES.map((m) => `<option value="${m.id}" ${st.module === m.id ? 'selected' : ''}>${m.icon} ${m.label}</option>`).join('')}
                </select>
                <div class="flex items-center gap-1">
                  <button type="button" class="st-sd-zoom-btn !min-w-[32px] !min-h-[32px]" data-action="schedule-draft-dec" data-idx="${idx}" aria-label="減少題數">−</button>
                  <span class="px-2 text-xs sm:text-sm font-black tabular-nums">${st.target} 題</span>
                  <button type="button" class="st-sd-zoom-btn !min-w-[32px] !min-h-[32px]" data-action="schedule-draft-inc" data-idx="${idx}" aria-label="增加題數">＋</button>
                </div>
                ${draft.length > 2 ? `<button type="button" class="px-2 py-1 rounded-lg text-xs font-black cursor-pointer" style="background:#FFF1F2;color:#9F1239;border:1.5px solid #FECDD3;" data-action="schedule-draft-del" data-idx="${idx}">刪</button>` : ''}
              </div>
            `).join('')}
          </div>
          <div class="text-center text-xs font-extrabold pt-1" style="color:#166534;">最後一站：🎉 動物獎勵小派對！</div>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-2.5">
          <button type="button" class="st-btn st-btn-green !px-7" data-action="schedule-start">🚀 開始今日課堂流程</button>
          ${state.schedule?.active ? `<button type="button" class="st-btn !text-sm" data-action="schedule-stop">結束目前流程</button>` : ''}
        </div>
      </div>
    </div>
  `;
}
