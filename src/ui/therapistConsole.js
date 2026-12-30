import { CLASSIFIERS } from '../data/lexicon.js';
import { AUDIO } from '../engine/audio.js';
import { PRESET_VOICE_PHRASES } from '../engine/customVoice.js';
import { renderSpeakerSvg } from '../engine/art.js';
import { getStandaloneUrl } from '../engine/firebase.js';

const PROFILE_AVATARS = ['🐱', '🐶', '🐰', '🐼', '🐘', '🐒', '🐧', '🐤'];

function esc(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatRecordDate(ts) {
  try {
    if (ts && typeof ts.toDate === 'function') {
      return ts.toDate().toLocaleString('zh-HK', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  } catch (e) {}
  return '剛剛';
}

const ZERO = { ind: 0, prompt: 0, retry: 0 };

const MODULE_HOMEWORK_TIPS = {
  svo: '晚飯後用屋企日常情境，同小朋友用「邊個＋做緊咩＋咩嘢」講完整句子（例：爸爸飲緊水、弟弟食緊蘋果）。',
  classifier: '去超市或切生果時一齊數，刻意講慢啲量詞：「兩**條**香蕉」、「一**粒**士多啤梨」、「一**杯**牛奶」。',
  wh: '睇繪本時每頁停一停，輪流問「邊個？做緊咩？喺邊度？點解？」俾小朋友 5 秒自己諗。',
  sequencing: '刷牙或著鞋時一齊用「首先…跟住…最後…」講一次步驟，幫小朋友建立時間順序感。',
  listen: '喺屋企玩「小幫手送貨」：試吓俾雙步驟指令（例：將個波放喺梳化下面，再拎本書俾媽媽）。',
  story4: '睡前翻睇一張今日影嘅相，引導小朋友按「時・地・人・事」講一句完整小故事！',
  spotdiff: '同小朋友睇圖書時比較兩頁：「呢邊有咩、嗰邊冇咩？邊度顏色唔同？」，鼓勵講出對比句。',
  social: '遇到排隊、分享或唔開心時，先幫小朋友講出感受詞（「佢好唔開心」），再一齊練習禮貌句子。',
  concept: '日常對話刻意強調「**唔係**／**冇**／**大啲**／**雖然…但係…**」，示範一次俾小朋友跟講。',
  giveput: '屋企執嘢或派茶點時玩「小小派送員」：輪流練習「**俾**個蘋果媽媽」同「**擺**本故事書喺哥哥前面」，分清楚「俾」同「擺」。'
};

export function buildSessionReportText(state) {
  const m = state.stats;
  const fmt = (label, s) => {
    const safe = s || ZERO;
    const tot = safe.ind + safe.prompt + safe.retry;
    const pct = tot ? Math.round((safe.ind / tot) * 100) : 0;
    return `• ${label}：共 ${tot} 題｜獨立 ${safe.ind}｜提示 ${safe.prompt}｜重試 ${safe.retry}（獨立率 ${pct}%）`;
  };
  const mods = [
    ['彩色拼句工場 (SVO)', m.svo || ZERO],
    ['動物量詞小商店', m.classifier || ZERO],
    ['動物偵探問答屋 (Wh-)', m.wh || ZERO],
    ['排程序圖卡 (故事排序)', m.sequencing || ZERO],
    ['童聽同貼・猜謎屋', m.listen || ZERO],
    ['時地人事故事屋 (四素句)', m.story4 || ZERO],
    ['動物找不同 (視覺搜尋)', m.spotdiff || ZERO],
    ['社交情緒解難屋 (語用)', m.social || ZERO],
    ['概念對比・複句挑戰', m.concept || ZERO],
    ['俾／擺句式屋 (物件＋人物)', m.giveput || ZERO]
  ];
  const allInd = mods.reduce((a, [, s]) => a + s.ind, 0);
  const allPro = mods.reduce((a, [, s]) => a + s.prompt, 0);
  const allRet = mods.reduce((a, [, s]) => a + s.retry, 0);
  const allTot = allInd + allPro + allRet;
  const allPct = allTot ? Math.round((allInd / allTot) * 100) : 0;
  const nowStr = new Date().toLocaleString('zh-HK');
  const labelLine = state.childLabel && state.childLabel.trim() ? `小朋友稱呼：${state.childLabel.trim()}` : '';
  const notesLine = state.sessionNotes && state.sessionNotes.trim() ? `備註：${state.sessionNotes.trim()}` : '';
  return [
    `《粵語動物說話樂園》言語治療訓練簡報`,
    `日期時間：${nowStr}`,
    labelLine,
    `目前級別：Lv ${state.settings.level}（${state.settings.level === 1 ? '2–3歲' : state.settings.level === 2 ? '3–4歲' : '4–6歲'}）`,
    ...mods.map(([lbl, s]) => fmt(lbl, s)),
    `總計：共 ${allTot} 題｜獨立 ${allInd}｜提示 ${allPro}｜重試 ${allRet}（總獨立率 ${allPct}%）`,
    notesLine
  ].filter(Boolean).join('\n');
}

export function buildWhatsAppHomeworkText(state) {
  const m = state.stats;
  const entries = [
    ['svo', '彩色拼句工場', m.svo || ZERO],
    ['classifier', '動物量詞小商店', m.classifier || ZERO],
    ['wh', '動物偵探問答屋', m.wh || ZERO],
    ['sequencing', '排程序圖卡', m.sequencing || ZERO],
    ['listen', '童聽同貼・猜謎屋', m.listen || ZERO],
    ['story4', '時地人事故事屋', m.story4 || ZERO],
    ['spotdiff', '動物找不同', m.spotdiff || ZERO],
    ['social', '社交情緒解難屋', m.social || ZERO],
    ['concept', '概念對比・複句', m.concept || ZERO],
    ['giveput', '俾／擺句式屋', m.giveput || ZERO]
  ];
  const practiced = entries
    .map(([key, label, s]) => {
      const tot = s.ind + s.prompt + s.retry;
      return { key, label, tot, ind: s.ind, needHelp: s.prompt + s.retry, pct: tot ? Math.round((s.ind / tot) * 100) : 0 };
    })
    .filter((x) => x.tot > 0);

  const focusList = practiced.slice().sort((a, b) => a.pct - b.pct || b.needHelp - a.needHelp).slice(0, 2);
  const name = state.childLabel && state.childLabel.trim() ? state.childLabel.trim() : '小朋友';
  const totAll = practiced.reduce((a, x) => a + x.tot, 0);
  const totInd = practiced.reduce((a, x) => a + x.ind, 0);
  const pct = totAll ? Math.round((totInd / totAll) * 100) : 0;

  const lines = [
    `你好呀！今日同 ${name} 喺《粵語動物說話樂園》練習咗好努力 👏`,
    totAll > 0 ? `📊 今日小結：共完成 ${totAll} 題（獨立完成率 ${pct}%）` : `📊 今日級別：Lv ${state.settings.level}`,
    ''
  ];

  if (focusList.length) {
    lines.push('🏠 本星期屋企輕鬆小練習建議：');
    focusList.forEach((f, idx) => {
      lines.push(`${idx + 1}. 【${f.label}】${MODULE_HOMEWORK_TIPS[f.key]}`);
    });
  } else {
    lines.push('🏠 本星期屋企輕鬆小練習建議：');
    lines.push(`1. ${MODULE_HOMEWORK_TIPS.giveput}`);
    lines.push(`2. ${MODULE_HOMEWORK_TIPS.story4}`);
  }

  if (state.sessionNotes && state.sessionNotes.trim()) {
    lines.push('', `📝 備註：${state.sessionNotes.trim()}`);
  }
  lines.push('', '記住多讚賞小朋友開口嘗試，每次玩 5–10 分鐘就最有效！💛');
  return lines.join('\n');
}

function renderProgressSparkline(records, activeChildName = '') {
  const filtered = (records || []).filter((r) => !activeChildName || !r.childLabel || r.childLabel === activeChildName);
  const ordered = filtered.slice(0, 12).reverse();
  if (ordered.length < 2) {
    return `<div class="text-[11px] font-bold py-1" style="color:#6E5C4E;">儲存滿 2 節或以上訓練記錄後，會自動顯示跨課堂獨立率趨勢圖 📈</div>`;
  }
  const w = 280;
  const h = 76;
  const padX = 16;
  const padY = 12;
  const stepX = (w - padX * 2) / Math.max(1, ordered.length - 1);
  const pts = ordered.map((r, i) => {
    const pct = Math.min(100, Math.max(0, Number(r.accuracyPct) || 0));
    const x = padX + i * stepX;
    const y = h - padY - (pct / 100) * (h - padY * 2);
    return { x, y, pct };
  });
  const poly = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const firstPct = pts[0].pct;
  const lastPct = pts[pts.length - 1].pct;
  const diff = lastPct - firstPct;
  return `
    <div class="st-sparkline-box">
      <div class="flex items-center justify-between text-[11px] font-black mb-1">
        <span style="color:#166534;">📈 跨課堂獨立率趨勢（最近 ${ordered.length} 節）</span>
        <span style="color:${diff >= 0 ? '#15803D' : '#B45309'};">${diff >= 0 ? `+${diff}%` : `${diff}%`}（最新 ${lastPct}%）</span>
      </div>
      <svg viewBox="0 0 ${w} ${h}" class="w-full h-[76px]" aria-label="獨立率趨勢折線圖">
        <line x1="${padX}" y1="${padY}" x2="${w - padX}" y2="${padY}" stroke="#DCFCE7" stroke-dasharray="3 3" stroke-width="1"/>
        <line x1="${padX}" y1="${h / 2}" x2="${w - padX}" y2="${h / 2}" stroke="#E5E7EB" stroke-dasharray="3 3" stroke-width="1"/>
        <line x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="#DCFCE7" stroke-width="1"/>
        <polyline fill="none" stroke="#16A34A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${poly}"/>
        ${pts.map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4" fill="#FFFFFF" stroke="#16A34A" stroke-width="2.5"><title>${p.pct}%</title></circle>`).join('')}
      </svg>
    </div>
  `;
}

export function renderConsoleModal(state) {
  if (!state.consoleOpen) return '';
  const voices = AUDIO.getVoices();
  const hasHK = AUDIO.hasCantoneseVoice();
  const st = state.stats;
  const zero = ZERO;
  const modStats = [
    ['彩色拼句工場 (SVO)', st.svo || zero],
    ['動物量詞小商店', st.classifier || zero],
    ['動物偵探問答屋 (Wh-)', st.wh || zero],
    ['排程序圖卡 (故事排序)', st.sequencing || zero],
    ['童聽同貼・猜謎屋', st.listen || zero],
    ['時地人事故事屋 (四素句)', st.story4 || zero],
    ['動物找不同 (視覺搜尋)', st.spotdiff || zero],
    ['社交情緒解難屋 (語用)', st.social || zero],
    ['概念對比・複句挑戰', st.concept || zero],
    ['俾／擺句式屋 (物件＋人物)', st.giveput || zero]
  ];
  const totInd = modStats.reduce((a, [, s]) => a + s.ind, 0);
  const totAll = modStats.reduce((a, [, s]) => a + s.ind + s.prompt + s.retry, 0);
  const totPct = totAll ? Math.round((totInd / totAll) * 100) : 0;

  const user = state.authUser;
  const externalUrl = state.authExternalUrl || getStandaloneUrl();
  const profiles = state.profiles || [];
  const draftAvatar = state.profileDraftAvatar || '🐱';
  const cvClips = state.customVoiceClips || [];
  const cvPhrase = state.cvSelectedPhrase || PRESET_VOICE_PHRASES[0];
  const cvBusy = state.cvRecStatus === 'recording';
  const offProg = state.offlineProgress;

  const statRow = (title, s) => {
    const safe = s || zero;
    const t = safe.ind + safe.prompt + safe.retry;
    const p = t ? Math.round((safe.ind / t) * 100) : 0;
    return `
      <div class="flex flex-wrap items-center justify-between gap-2 py-1.5 border-b text-xs sm:text-sm font-bold" style="border-color:#F2E8D8;">
        <span style="color:#2B231D;">${title}</span>
        <span class="tabular-nums" style="color:#6E5C4E;">共 ${t} ｜ ✅${safe.ind} 🟡${safe.prompt} 🔁${safe.retry}（${p}%）</span>
      </div>
    `;
  };

  const historyHtml = user
    ? (state.savedRecords && state.savedRecords.length > 0
      ? state.savedRecords.map((rec) => {
          const sum = (a, b, c) => (Number(a) || 0) + (Number(b) || 0) + (Number(c) || 0);
          return `
          <div class="flex items-start justify-between gap-2 p-2.5 rounded-xl border text-xs font-bold" style="background:#FFFBF2;border-color:#EFE4D2;">
            <div class="min-w-0 flex-1 space-y-0.5">
              <div class="flex flex-wrap items-center gap-1.5" style="color:#2B231D;">
                <span>${esc(rec.childLabel || '未命名練習')}</span>
                <span class="px-1.5 py-0.5 rounded-full" style="background:#FEF3C7;color:#92400E;">Lv ${esc(rec.level)}</span>
                <span class="px-1.5 py-0.5 rounded-full" style="background:#DCFCE7;color:#14532D;">獨立率 ${esc(rec.accuracyPct)}%</span>
              </div>
              <div class="tabular-nums" style="color:#6E5C4E;">
                ${esc(formatRecordDate(rec.createdAt))}・共 ${esc(rec.totalTrials)} 題
                （拼句 ${esc(rec.svoInd)}/${sum(rec.svoInd, rec.svoPrompt, rec.svoRetry)}・量詞 ${esc(rec.clfInd)}/${sum(rec.clfInd, rec.clfPrompt, rec.clfRetry)}・問答 ${esc(rec.whInd)}/${sum(rec.whInd, rec.whPrompt, rec.whRetry)}・排序 ${esc(rec.seqInd)}/${sum(rec.seqInd, rec.seqPrompt, rec.seqRetry)}・聽貼 ${Number(rec.listenInd) || 0}/${sum(rec.listenInd, rec.listenPrompt, rec.listenRetry)}・四素 ${Number(rec.story4Ind) || 0}/${sum(rec.story4Ind, rec.story4Prompt, rec.story4Retry)}・找不同 ${Number(rec.spotdiffInd) || 0}/${sum(rec.spotdiffInd, rec.spotdiffPrompt, rec.spotdiffRetry)}・社交 ${Number(rec.socialInd) || 0}/${sum(rec.socialInd, rec.socialPrompt, rec.socialRetry)}・概念 ${Number(rec.conceptInd) || 0}/${sum(rec.conceptInd, rec.conceptPrompt, rec.conceptRetry)}・俾擺 ${Number(rec.giveputInd) || 0}/${sum(rec.giveputInd, rec.giveputPrompt, rec.giveputRetry)}）
              </div>
              ${rec.notes ? `<div class="break-words" style="color:#5E4C3E;">備註：${esc(rec.notes)}</div>` : ''}
            </div>
            <button type="button" class="px-2 py-1 rounded-lg border shrink-0 text-xs font-extrabold cursor-pointer" data-action="delete-record" data-id="${esc(rec.id)}" style="background:#FFF1F2;border-color:#FECDD3;color:#9F1239;" aria-label="刪除記錄">刪除</button>
          </div>
        `;
        }).join('')
      : `<div class="text-xs font-bold py-2" style="color:#6E5C4E;">暫未有已儲存嘅訓練記錄。完成練習後按「儲存本節訓練記錄」即可同步到雲端。</div>`)
    : `<div class="text-xs font-bold py-2" style="color:#6E5C4E;">登入 Google 帳號後，設定、星星、小朋友檔案同歷史訓練記錄會自動跨裝置同步。</div>`;

  return `
    <div class="st-modal-backdrop" role="dialog" aria-modal="true" aria-label="治療師與家長控制台">
      <div class="st-modal-panel">
        <div class="flex items-center justify-between gap-2 mb-4 pb-2 border-b-2" style="border-color:#EFE4D2;">
          <div>
            <h2 class="text-xl font-black m-0" style="color:#2B231D;">🔒 治療師／家長控制台</h2>
            <p class="text-xs font-bold m-0" style="color:#6E5C4E;">長按右上角鎖頭 1.5 秒解鎖，防止小朋友誤觸</p>
          </div>
          <button type="button" class="st-btn !min-h-[42px] !px-4 !rounded-full !text-sm" data-action="console-close">關閉</button>
        </div>

        <!-- 0. Account & Cloud Sync -->
        <div class="st-console-section space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="text-sm font-black" style="color:#2B231D;">帳號與進度同步</div>
            ${user
              ? `<span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold" style="background:#DCFCE7;color:#14532D;">已登入・雲端同步中</span>`
              : `<span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold" style="background:#F3F4F6;color:#4B5563;">訪客試玩模式</span>`}
          </div>
          ${user ? `
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="text-xs sm:text-sm font-bold min-w-0 truncate" style="color:#2B231D;">
                ${esc(user.displayName || '')}${user.email ? `（${esc(user.email)}）` : ''}
              </div>
              <button type="button" class="st-btn !min-h-[38px] !px-3 !text-xs !rounded-full" data-action="auth-signout">登出</button>
            </div>
          ` : `
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" class="st-btn !min-h-[42px] !px-4 !text-sm st-btn-blue" data-action="auth-signin" ${state.authBusy ? 'disabled' : ''}>
                ${state.authBusy ? '登入中…' : '使用 Google 帳號登入'}
              </button>
              <span class="text-xs font-bold" style="color:#6E5C4E;">小朋友照常可免登入即玩；登入後可跨裝置保存檔案與記錄</span>
            </div>
          `}
          ${state.authNeedsExternalBrowser ? `
            <div class="p-2.5 rounded-xl border text-xs font-bold" style="background:#FFFBEB;border-color:#FCD34D;color:#92400E;">
              目前嵌入畫面可能無法彈出登入視窗：
              <a href="${esc(externalUrl)}" target="_blank" rel="noopener noreferrer" class="underline font-black" style="color:#1D4ED8;">Open in Browser to Sign In</a>
            </div>
          ` : ''}
          ${state.cloudError ? `
            <div class="p-2.5 rounded-xl border text-xs font-bold break-words" role="alert" style="background:#FFF1F2;border-color:#FECDD3;color:#9F1239;">
              ${esc(state.cloudError)}
            </div>
          ` : ''}
        </div>

        <!-- 0B. Multi-Child Profiles -->
        <div id="console-profiles-section" class="st-console-section space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="text-sm font-black" style="color:#2B231D;">👤 多位小朋友檔案（一撳切換專屬難度）</div>
            <span class="text-[11px] font-bold" style="color:#6E5C4E;">${user ? '已同步雲端' : '訪客模式暫存於本頁'}</span>
          </div>
          ${profiles.length ? `
            <div class="grid gap-2 sm:grid-cols-2">
              ${profiles.map((p) => {
                const isAct = state.activeProfileId === p.id;
                return `
                  <div class="st-profile-card ${isAct ? 'is-active' : ''}">
                    <button type="button" class="flex-1 flex items-center gap-2 text-left bg-transparent border-0 p-0 cursor-pointer min-w-0" data-action="profile-switch" data-id="${esc(p.id)}">
                      <span class="text-2xl shrink-0">${esc(p.avatar || '🐾')}</span>
                      <div class="min-w-0">
                        <div class="text-sm font-black truncate" style="color:#2B231D;">${esc(p.name)} <span class="text-[11px] px-1.5 py-0.5 rounded-full" style="background:#FEF3C7;color:#92400E;">Lv ${esc(p.level)}</span></div>
                        ${p.notes ? `<div class="text-[11px] font-bold truncate" style="color:#6E5C4E;">${esc(p.notes)}</div>` : ''}
                      </div>
                    </button>
                    <button type="button" class="px-2 py-1 rounded-lg text-[11px] font-black shrink-0 cursor-pointer" style="background:#FFF1F2;color:#9F1239;border:1.5px solid #FECDD3;" data-action="profile-delete" data-id="${esc(p.id)}" aria-label="刪除檔案">刪</button>
                  </div>
                `;
              }).join('')}
            </div>
          ` : `<div class="text-xs font-bold" style="color:#6E5C4E;">暫未建立檔案。可以將目前難度與目標句型儲存成個別小朋友檔案！</div>`}
          <div class="pt-2 border-t space-y-2" style="border-color:#F2E8D8;">
            <div class="flex flex-wrap items-center gap-1">
              <span class="text-xs font-extrabold mr-1" style="color:#6E5C4E;">頭像：</span>
              ${PROFILE_AVATARS.map((av) => `
                <button type="button" class="w-8 h-8 rounded-full border-2 text-base cursor-pointer ${draftAvatar === av ? 'border-[#F97316] bg-[#FFF7ED]' : 'border-[#E5D5BF] bg-white'}" data-action="profile-avatar" data-avatar="${av}">${av}</button>
              `).join('')}
            </div>
            <div class="grid gap-2 sm:grid-cols-2">
              <input id="profile-name-input" type="text" maxlength="40" value="${esc(state.profileDraftName || '')}" placeholder="小朋友代號（例：K1-仔仔）" class="p-2 rounded-xl border-2 text-sm font-bold" style="border-color:#E5D5BF;background:#FFFBF2;color:#2B231D;" />
              <input id="profile-notes-input" type="text" maxlength="240" value="${esc(state.profileDraftNotes || '')}" placeholder="重點目標（例：練量詞條、否定句）" class="p-2 rounded-xl border-2 text-sm font-bold" style="border-color:#E5D5BF;background:#FFFBF2;color:#2B231D;" />
            </div>
            <button type="button" class="st-btn !min-h-[38px] !px-4 !text-xs sm:!text-sm st-btn-green" data-action="profile-save">➕ 儲存目前設定為新檔案</button>
          </div>
        </div>

        <!-- 1. Level Presets & Visual Schedule -->
        <div class="st-console-section space-y-2.5">
          <div class="text-sm font-black" style="color:#2B231D;">1. 年齡與難度預設・課堂流程</div>
          <div class="flex flex-wrap gap-2">
            ${[1, 2, 3].map((lv) => `
              <button type="button" class="st-pill-tab ${state.settings.level === lv ? 'active' : ''}" data-action="set-level" data-lv="${lv}">
                Lv ${lv}（${lv === 1 ? '2–3歲' : lv === 2 ? '3–4歲' : '4–6歲'}）
              </button>
            `).join('')}
            <button type="button" class="st-btn !min-h-[42px] !px-4 !rounded-full !text-xs sm:!text-sm st-btn-amber" data-action="open-schedule-modal">
              📅 編排今日課堂流程（視覺時間表）
            </button>
          </div>
        </div>

        <!-- 2. Module Target Controls -->
        <div class="st-console-section space-y-3">
          <div class="text-sm font-black" style="color:#2B231D;">2. 自訂訓練焦點</div>
          <div>
            <div class="text-xs font-extrabold mb-1.5" style="color:#6E5C4E;">拼句工場句型（7 種）</div>
            <div class="flex flex-wrap gap-1.5">
              ${[
                { id: 'sv', label: '人物＋動作' },
                { id: 'svo', label: '人物＋動作＋物件' },
                { id: 'go_place_act', label: '去＋地方＋活動' },
                { id: 's_desc', label: '人物＋感受' },
                { id: 'when_svo', label: '幾時＋做咩' },
                { id: 'spvo', label: '人物＋喺地方＋動作＋物件' },
                { id: 'free', label: '自由造句' }
              ].map((opt) => `
                <button type="button" class="st-check-chip ${state.settings.svoStructure === opt.id ? 'checked' : ''}" data-action="set-svo-struct" data-id="${opt.id}">
                  ${opt.label}
                </button>
              `).join('')}
            </div>
          </div>

          <div>
            <div class="text-xs font-extrabold mb-1.5" style="color:#6E5C4E;">量詞小商店（至少選 2 個）</div>
            <div class="flex flex-wrap gap-1.5">
              ${CLASSIFIERS.map((c) => {
                const checked = state.settings.activeClassifiers.includes(c.id);
                return `
                  <button type="button" class="st-check-chip ${checked ? 'checked' : ''}" data-action="toggle-clf" data-id="${c.id}">
                    <span>${checked ? '☑' : '☐'}</span><span>${c.id}（${c.hint}）</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <div>
            <div class="text-xs font-extrabold mb-1.5" style="color:#6E5C4E;">疑問句類型（至少選 1 個）</div>
            <div class="flex flex-wrap gap-1.5">
              ${[
                { id: 'who', label: '邊個 (Who)' },
                { id: 'what_doing', label: '做緊咩 (What doing)' },
                { id: 'where', label: '喺邊度 (Where)' },
                { id: 'when', label: '幾時 (When)' },
                { id: 'why', label: '點解 (Why)' },
                { id: 'infer', label: '情境推論 (Infer)' }
              ].map((wt) => {
                const checked = state.settings.activeWhTypes.includes(wt.id);
                return `
                  <button type="button" class="st-check-chip ${checked ? 'checked' : ''}" data-action="toggle-wh" data-id="${wt.id}">
                    <span>${checked ? '☑' : '☐'}</span><span>${wt.label}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <div class="space-y-2">
            <div class="text-xs font-extrabold" style="color:#6E5C4E;">排程序圖卡（類別與步數 2–5 步）</div>
            <div class="flex flex-wrap gap-1.5">
              ${[{ id: 'routine', label: '🪥 日常程序' }, { id: 'story', label: '📖 故事排序' }].map((cat) => `
                <button type="button" class="st-check-chip ${state.settings.seqCategory === cat.id ? 'checked' : ''}" data-action="set-seq-cat" data-cat="${cat.id}">${cat.label}</button>
              `).join('')}
              ${[2, 3, 4, 5].map((n) => `
                <button type="button" class="st-check-chip ${state.settings.sequencingSteps === n ? 'checked' : ''}" data-action="set-seq-steps" data-steps="${n}">${n} 步</button>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- 3. Audio, Custom Voice Studio, Offline Precache & Modes -->
        <div class="st-console-section space-y-3">
          <div class="text-sm font-black" style="color:#2B231D;">3. 廣東話語音、真人錄音、離線全下載與模式</div>
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-2.5 py-1 rounded-full text-xs font-extrabold" style="${hasHK ? 'background:#DCFCE7;color:#14532D;' : 'background:#FEF3C7;color:#92400E;'}">
              ${hasHK ? '✅ 已偵測香港廣東話語音' : '⚠️ 未偵測專屬 zh-HK 語音（可使用下面真人錄音）'}
            </span>
            <button type="button" class="st-btn !min-h-[38px] !px-3 !text-xs !rounded-full st-btn-amber" data-action="test-voice">
              ${renderSpeakerSvg('w-4 h-4')}<span>試聽廣東話</span>
            </button>
          </div>
          <select id="voice-select" class="w-full p-2.5 rounded-xl border-2 text-sm font-bold" style="border-color:#E5D5BF;background:#FFFBF2;color:#2B231D;">
            ${voices.length ? voices.map((v) => `<option value="${esc(v.voiceURI)}" ${v.voiceURI === AUDIO.getSelectedURI() ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('') : `<option value="">系統預設 (zh-HK)</option>`}
          </select>

          <div class="flex flex-wrap gap-2 items-center">
            <span class="text-xs font-extrabold" style="color:#6E5C4E;">語音播放：</span>
            <button type="button" class="st-check-chip ${!state.settings.autoSpeak ? 'checked' : ''}" data-action="set-auto-speak" data-val="false">人手按先講（預設）</button>
            <button type="button" class="st-check-chip ${state.settings.autoSpeak ? 'checked' : ''}" data-action="set-auto-speak" data-val="true">自動朗讀</button>
            <button type="button" class="st-check-chip ${state.settings.rate < 0.8 ? 'checked' : ''}" data-action="set-rate" data-rate="0.72">慢速 0.72x</button>
            <button type="button" class="st-check-chip ${state.settings.rate >= 0.8 ? 'checked' : ''}" data-action="set-rate" data-rate="0.92">正常 0.92x</button>
          </div>

          <div class="flex flex-wrap gap-2 items-center">
            <span class="text-xs font-extrabold" style="color:#6E5C4E;">文字顯示：</span>
            <button type="button" class="st-check-chip ${state.settings.textMode === 'none' ? 'checked' : ''}" data-action="set-text" data-mode="none">純圖卡</button>
            <button type="button" class="st-check-chip ${state.settings.textMode === 'text' ? 'checked' : ''}" data-action="set-text" data-mode="text">圖卡＋繁體字</button>
            <button type="button" class="st-check-chip ${state.settings.textMode === 'jyutping' ? 'checked' : ''}" data-action="set-text" data-mode="jyutping">圖卡＋字＋粵拼</button>
          </div>

          <div class="flex flex-wrap gap-2">
            <button type="button" class="st-check-chip ${state.settings.kidFocusMode ? 'checked' : ''}" data-action="toggle-kid-focus">
              ${state.settings.kidFocusMode ? '☑' : '☐'} 🎯 小朋友專注模式
            </button>
            <button type="button" class="st-check-chip ${state.settings.emphasisMode ? 'checked' : ''}" data-action="toggle-emphasis">
              ${state.settings.emphasisMode ? '☑' : '☐'} 🎯 重讀關鍵詞（慢讀量詞／連詞）
            </button>
            <button type="button" class="st-check-chip ${state.settings.expressiveMode ? 'checked' : ''}" data-action="toggle-expressive">
              ${state.settings.expressiveMode ? '☑' : '☐'} 🎤 先講後睇
            </button>
            <button type="button" class="st-check-chip ${state.settings.fadeColors ? 'checked' : ''}" data-action="toggle-fade-colors">
              ${state.settings.fadeColors ? '☑' : '☐'} 🎨 褪色類化
            </button>
            <button type="button" class="st-check-chip ${state.settings.lowMotion ? 'checked' : ''}" data-action="toggle-low-motion">
              ${state.settings.lowMotion ? '☑' : '☐'} 低干擾感官模式
            </button>
            <button type="button" class="st-check-chip ${state.settings.scoringBar ? 'checked' : ''}" data-action="toggle-scoring">
              ${state.settings.scoringBar ? '☑' : '☐'} 底部治療師記分欄
            </button>
          </div>

          <!-- Custom Voice Studio -->
          <div id="console-voice-studio" class="p-3 rounded-2xl border-2 space-y-2" style="background:#FFFBF2;border-color:#FDBA74;">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="text-xs sm:text-sm font-black" style="color:#9A3412;">🎙️ 真人／家長錄音室（已錄 ${cvClips.length} 句）</div>
              <span class="text-[11px] font-bold" style="color:#6E5C4E;">🔒 只存於本機 iPad</span>
            </div>
            <select id="cv-preset-select" class="w-full p-2 rounded-xl border-2 text-xs sm:text-sm font-bold" style="border-color:#E5D5BF;background:#FFF;">
              ${PRESET_VOICE_PHRASES.map((ph) => `<option value="${esc(ph)}" ${ph === cvPhrase ? 'selected' : ''}>${esc(ph)}</option>`).join('')}
            </select>
            <input id="cv-phrase-input" type="text" maxlength="120" value="${esc(cvPhrase)}" placeholder="或者自己輸入想錄嘅句子…" class="w-full p-2 rounded-xl border-2 text-xs sm:text-sm font-bold" style="border-color:#E5D5BF;background:#FFF;" />
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" class="st-btn !min-h-[38px] !px-3.5 !text-xs !rounded-full ${cvBusy ? 'st-rec-active' : 'st-btn-primary'}" data-action="${cvBusy ? 'cv-rec-stop' : 'cv-rec-start'}">
                <span>${cvBusy ? '⏹️ 停止並儲存' : '🔴 開始錄家長聲'}</span>
              </button>
              <button type="button" class="st-btn !min-h-[38px] !px-3 !text-xs !rounded-full st-btn-amber" data-action="cv-play-selected">▶️ 試聽此句</button>
            </div>
            ${cvClips.length ? `
              <div class="space-y-1 max-h-[120px] overflow-y-auto pt-1">
                ${cvClips.slice(0, 8).map((cl) => `
                  <div class="flex items-center justify-between gap-2 text-xs font-bold px-2 py-1 rounded-lg bg-white border" style="border-color:#EFE4D2;">
                    <span class="truncate">${esc(cl.label)}</span>
                    <div class="flex items-center gap-1 shrink-0">
                      <button type="button" class="px-2 py-0.5 rounded bg-[#FEF3C7] text-[#92400E] cursor-pointer border-0 font-black" data-action="cv-play-clip" data-phrase="${esc(cl.label)}">播</button>
                      <button type="button" class="px-2 py-0.5 rounded bg-[#FFF1F2] text-[#9F1239] cursor-pointer border-0 font-black" data-action="cv-del-clip" data-key="${esc(cl.key)}">刪</button>
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </div>

          <!-- Offline Precache -->
          <div class="p-3 rounded-2xl border-2 flex flex-wrap items-center justify-between gap-2" style="background:#F0FDFA;border-color:#5EEAD4;">
            <div class="min-w-0">
              <div class="text-xs sm:text-sm font-black" style="color:#115E59;">⬇️ 一鍵離線全下載（無 Wi-Fi 課室照常流暢）</div>
              <div class="text-[11px] font-bold" style="color:#0F766E;">
                ${offProg ? (offProg.ready ? `✅ 已全部下載完成（${offProg.done}/${offProg.total} 張圖）` : `下載進度：${offProg.done}/${offProg.total}（${offProg.pct}%）`) : '預先下載全套卡通插畫到本機'}
              </div>
            </div>
            <button type="button" class="st-btn !min-h-[38px] !px-3.5 !rounded-full !text-xs st-btn-green" data-action="offline-precache-all" ${offProg && offProg.busy ? 'disabled' : ''}>
              ${offProg && offProg.busy ? '下載中…' : (offProg && offProg.ready ? '✅ 已離線就緒' : '⬇️ 下載全部圖卡')}
            </button>
          </div>

          <div class="flex flex-wrap gap-2 pt-1">
            <button type="button" class="st-btn !min-h-[42px] !text-sm st-btn-blue" data-action="open-print">🖨️ 列印實體圖卡（A4 剪貼版）</button>
            <button type="button" class="st-btn !min-h-[42px] !text-sm st-btn-primary" data-action="open-reward-now">🎉 立即開獎勵派對</button>
            <button type="button" class="st-btn !min-h-[42px] !text-sm" data-action="reset-stars">🔄 重設星星 (0/5)</button>
          </div>
        </div>

        <!-- 4. Session Report, Trend Chart, WhatsApp Homework & Cloud Save -->
        <div class="st-console-section space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="text-sm font-black" style="color:#2B231D;">4. 本節訓練小結・趨勢圖・家長功課</div>
            <span class="text-xs font-extrabold px-2.5 py-0.5 rounded-full" style="background:#EFF6FF;color:#1E3A8A;">總獨立率 ${totPct}%（共 ${totAll} 題）</span>
          </div>
          <div>
            ${modStats.map(([lbl, s]) => statRow(lbl, s)).join('')}
          </div>

          ${renderProgressSparkline(state.savedRecords, state.childLabel)}

          <div class="grid gap-2 sm:grid-cols-2">
            <label class="block text-xs font-extrabold" style="color:#6E5C4E;">
              小朋友稱呼／代號（選填）
              <input id="child-label-input" type="text" maxlength="60" value="${esc(state.childLabel || '')}" placeholder="例：仔仔 / K1-A" class="mt-1 w-full p-2.5 rounded-xl border-2 text-sm font-bold" style="border-color:#E5D5BF;background:#FFFBF2;color:#2B231D;" />
            </label>
            <label class="block text-xs font-extrabold" style="color:#6E5C4E;">
              治療備註（選填）
              <input id="session-notes-input" type="text" maxlength="500" value="${esc(state.sessionNotes || '')}" placeholder="例：今日量詞「條」有進步" class="mt-1 w-full p-2.5 rounded-xl border-2 text-sm font-bold" style="border-color:#E5D5BF;background:#FFFBF2;color:#2B231D;" />
            </label>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <button type="button" class="st-btn !min-h-[42px] !text-sm st-btn-green" data-action="save-session" ${state.saveBusy ? 'disabled' : ''}>
              ${state.saveBusy ? '儲存中…' : '💾 儲存本節訓練記錄'}
            </button>
            <button type="button" class="st-btn !min-h-[42px] !text-sm st-btn-blue" data-action="copy-report">📋 複製文字簡報</button>
            <button type="button" class="st-btn !min-h-[42px] !text-sm" style="background:#DCFCE7;border-color:#22C55E;color:#14532D;" data-action="copy-whatsapp-hw">💬 複製 WhatsApp 家長功課</button>
            <button type="button" class="st-btn !min-h-[42px] !text-sm" data-action="reset-stats">🗑️ 重設本節記錄</button>
            ${state.copyStatus ? `<span class="text-xs font-extrabold" style="color:#15803D;">${esc(state.copyStatus)}</span>` : ''}
          </div>

          <div class="pt-2 border-t" style="border-color:#EFE4D2;">
            <div class="text-xs font-black mb-1.5" style="color:#2B231D;">已儲存歷史記錄（最近 20 筆）</div>
            <div class="space-y-1.5">
              ${historyHtml}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
