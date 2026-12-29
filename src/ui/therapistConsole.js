import { CLASSIFIERS } from '../data/lexicon.js';
import { AUDIO } from '../engine/audio.js';
import { renderSpeakerSvg } from '../engine/art.js';
import { getStandaloneUrl } from '../engine/firebase.js';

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

export function buildSessionReportText(state) {
  const m = state.stats;
  const fmt = (label, s) => {
    const safe = s || { ind: 0, prompt: 0, retry: 0 };
    const tot = safe.ind + safe.prompt + safe.retry;
    const pct = tot ? Math.round((safe.ind / tot) * 100) : 0;
    return `• ${label}：共 ${tot} 題｜獨立 ${safe.ind}｜提示 ${safe.prompt}｜重試 ${safe.retry}（獨立率 ${pct}%）`;
  };
  const l = m.listen || { ind: 0, prompt: 0, retry: 0 };
  const s4 = m.story4 || { ind: 0, prompt: 0, retry: 0 };
  const sd = m.spotdiff || { ind: 0, prompt: 0, retry: 0 };
  const allInd = m.svo.ind + m.classifier.ind + m.wh.ind + m.sequencing.ind + l.ind + s4.ind + sd.ind;
  const allPro = m.svo.prompt + m.classifier.prompt + m.wh.prompt + m.sequencing.prompt + l.prompt + s4.prompt + sd.prompt;
  const allRet = m.svo.retry + m.classifier.retry + m.wh.retry + m.sequencing.retry + l.retry + s4.retry + sd.retry;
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
    fmt('彩色拼句工場 (SVO)', m.svo),
    fmt('動物量詞小商店', m.classifier),
    fmt('動物偵探問答屋 (Wh-)', m.wh),
    fmt('排程序圖卡 (故事排序)', m.sequencing),
    fmt('童聽同貼・猜謎屋', l),
    fmt('時地人事故事屋 (四素句)', s4),
    fmt('動物找不同 (視覺搜尋)', sd),
    `總計：共 ${allTot} 題｜獨立 ${allInd}｜提示 ${allPro}｜重試 ${allRet}（總獨立率 ${allPct}%）`,
    notesLine
  ].filter(Boolean).join('\n');
}

export function renderConsoleModal(state) {
  if (!state.consoleOpen) return '';
  const voices = AUDIO.getVoices();
  const hasHK = AUDIO.hasCantoneseVoice();
  const st = state.stats;
  const listenStat = st.listen || { ind: 0, prompt: 0, retry: 0 };
  const story4Stat = st.story4 || { ind: 0, prompt: 0, retry: 0 };
  const spotdiffStat = st.spotdiff || { ind: 0, prompt: 0, retry: 0 };
  const totInd = st.svo.ind + st.classifier.ind + st.wh.ind + st.sequencing.ind + listenStat.ind + story4Stat.ind + spotdiffStat.ind;
  const totAll = (st.svo.ind + st.svo.prompt + st.svo.retry) +
                 (st.classifier.ind + st.classifier.prompt + st.classifier.retry) +
                 (st.wh.ind + st.wh.prompt + st.wh.retry) +
                 (st.sequencing.ind + st.sequencing.prompt + st.sequencing.retry) +
                 (listenStat.ind + listenStat.prompt + listenStat.retry) +
                 (story4Stat.ind + story4Stat.prompt + story4Stat.retry) +
                 (spotdiffStat.ind + spotdiffStat.prompt + spotdiffStat.retry);
  const totPct = totAll ? Math.round((totInd / totAll) * 100) : 0;

  const user = state.authUser;
  const externalUrl = state.authExternalUrl || getStandaloneUrl();

  const statRow = (title, s) => {
    const safe = s || { ind: 0, prompt: 0, retry: 0 };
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
          const lInd = Number(rec.listenInd) || 0;
          const lTot = lInd + (Number(rec.listenPrompt) || 0) + (Number(rec.listenRetry) || 0);
          const s4Ind = Number(rec.story4Ind) || 0;
          const s4Tot = s4Ind + (Number(rec.story4Prompt) || 0) + (Number(rec.story4Retry) || 0);
          const sdInd = Number(rec.spotdiffInd) || 0;
          const sdTot = sdInd + (Number(rec.spotdiffPrompt) || 0) + (Number(rec.spotdiffRetry) || 0);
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
                （拼句 ${esc(rec.svoInd)}/${esc(rec.svoInd + rec.svoPrompt + rec.svoRetry)}・量詞 ${esc(rec.clfInd)}/${esc(rec.clfInd + rec.clfPrompt + rec.clfRetry)}・問答 ${esc(rec.whInd)}/${esc(rec.whInd + rec.whPrompt + rec.whRetry)}・排序 ${esc(rec.seqInd)}/${esc(rec.seqInd + rec.seqPrompt + rec.seqRetry)}・聽貼 ${lInd}/${lTot}・四素 ${s4Ind}/${s4Tot}・找不同 ${sdInd}/${sdTot}）
              </div>
              ${rec.notes ? `<div class="break-words" style="color:#5E4C3E;">備註：${esc(rec.notes)}</div>` : ''}
            </div>
            <button type="button" class="px-2 py-1 rounded-lg border shrink-0 text-xs font-extrabold cursor-pointer" data-action="delete-record" data-id="${esc(rec.id)}" style="background:#FFF1F2;border-color:#FECDD3;color:#9F1239;" aria-label="刪除記錄">刪除</button>
          </div>
        `;
        }).join('')
      : `<div class="text-xs font-bold py-2" style="color:#6E5C4E;">暫未有已儲存嘅訓練記錄。完成練習後按「儲存本節訓練記錄」即可同步到雲端。</div>`)
    : `<div class="text-xs font-bold py-2" style="color:#6E5C4E;">登入 Google 帳號後，設定、星星同歷史訓練記錄會自動跨裝置同步。</div>`;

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
              <span class="text-xs font-bold" style="color:#6E5C4E;">小朋友照常可免登入即玩；登入後可跨裝置保存設定與訓練記錄</span>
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

        <!-- 1. Level Presets -->
        <div class="st-console-section">
          <div class="text-sm font-black mb-2" style="color:#2B231D;">1. 年齡與難度預設</div>
          <div class="flex flex-wrap gap-2">
            ${[1, 2, 3].map((lv) => `
              <button type="button" class="st-pill-tab ${state.settings.level === lv ? 'active' : ''}" data-action="set-level" data-lv="${lv}">
                Lv ${lv}（${lv === 1 ? '2–3歲' : lv === 2 ? '3–4歲' : '4–6歲'}）
              </button>
            `).join('')}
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
              ${[
                { id: 'routine', label: '🪥 日常程序' },
                { id: 'story', label: '📖 故事排序' }
              ].map((cat) => `
                <button type="button" class="st-check-chip ${state.settings.seqCategory === cat.id ? 'checked' : ''}" data-action="set-seq-cat" data-cat="${cat.id}">
                  ${cat.label}
                </button>
              `).join('')}
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${[2, 3, 4, 5].map((n) => `
                <button type="button" class="st-check-chip ${state.settings.sequencingSteps === n ? 'checked' : ''}" data-action="set-seq-steps" data-steps="${n}">
                  ${n} 步
                </button>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- 3. Audio, Teaching Modes & Printable Cards -->
        <div class="st-console-section space-y-3">
          <div class="text-sm font-black" style="color:#2B231D;">3. 廣東話語音、教學模式與實體圖卡</div>
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-2.5 py-1 rounded-full text-xs font-extrabold" style="${hasHK ? 'background:#DCFCE7;color:#14532D;' : 'background:#FEF3C7;color:#92400E;'}">
              ${hasHK ? '✅ 已偵測香港廣東話語音' : '⚠️ 未偵測專屬 zh-HK 語音（將使用系統備用語音）'}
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
          </div>

          <div class="flex flex-wrap gap-2 items-center">
            <span class="text-xs font-extrabold" style="color:#6E5C4E;">語速：</span>
            <button type="button" class="st-check-chip ${state.settings.rate < 0.8 ? 'checked' : ''}" data-action="set-rate" data-rate="0.72">慢速清晰 0.72x</button>
            <button type="button" class="st-check-chip ${state.settings.rate >= 0.8 ? 'checked' : ''}" data-action="set-rate" data-rate="0.92">正常語速 0.92x</button>
          </div>

          <div class="flex flex-wrap gap-2 items-center">
            <span class="text-xs font-extrabold" style="color:#6E5C4E;">文字顯示：</span>
            <button type="button" class="st-check-chip ${state.settings.textMode === 'none' ? 'checked' : ''}" data-action="set-text" data-mode="none">純圖卡</button>
            <button type="button" class="st-check-chip ${state.settings.textMode === 'text' ? 'checked' : ''}" data-action="set-text" data-mode="text">圖卡＋繁體字</button>
            <button type="button" class="st-check-chip ${state.settings.textMode === 'jyutping' ? 'checked' : ''}" data-action="set-text" data-mode="jyutping">圖卡＋字＋粵拼</button>
          </div>

          <div class="flex flex-wrap gap-2">
            <button type="button" class="st-check-chip ${state.settings.kidFocusMode ? 'checked' : ''}" data-action="toggle-kid-focus">
              ${state.settings.kidFocusMode ? '☑' : '☐'} 🎯 小朋友專注模式（摺疊上方按鈕・放大圖卡）
            </button>
            <button type="button" class="st-check-chip ${state.settings.expressiveMode ? 'checked' : ''}" data-action="toggle-expressive">
              ${state.settings.expressiveMode ? '☑' : '☐'} 🎤 先講後睇（口語表達模式）
            </button>
            <button type="button" class="st-check-chip ${state.settings.fadeColors ? 'checked' : ''}" data-action="toggle-fade-colors">
              ${state.settings.fadeColors ? '☑' : '☐'} 🎨 褪色類化（隱藏句式顏色）
            </button>
            <button type="button" class="st-check-chip ${state.settings.lowMotion ? 'checked' : ''}" data-action="toggle-low-motion">
              ${state.settings.lowMotion ? '☑' : '☐'} 低干擾感官友善模式
            </button>
            <button type="button" class="st-check-chip ${state.settings.scoringBar ? 'checked' : ''}" data-action="toggle-scoring">
              ${state.settings.scoringBar ? '☑' : '☐'} 開啟底部治療師記分欄
            </button>
          </div>

          <div class="flex flex-wrap gap-2 pt-1">
            <button type="button" class="st-btn !min-h-[42px] !text-sm st-btn-blue" data-action="open-print">🖨️ 列印實體圖卡（A4 剪貼版）</button>
            <button type="button" class="st-btn !min-h-[42px] !text-sm st-btn-primary" data-action="open-reward-now">🎉 立即開獎勵派對</button>
            <button type="button" class="st-btn !min-h-[42px] !text-sm" data-action="reset-stars">🔄 重設星星 (0/5)</button>
          </div>
        </div>

        <!-- 4. Session Report & Cloud Save -->
        <div class="st-console-section space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="text-sm font-black" style="color:#2B231D;">4. 本節訓練小結與紀錄儲存</div>
            <span class="text-xs font-extrabold px-2.5 py-0.5 rounded-full" style="background:#EFF6FF;color:#1E3A8A;">總獨立率 ${totPct}%（共 ${totAll} 題）</span>
          </div>
          <div>
            ${statRow('彩色拼句工場 (SVO)', st.svo)}
            ${statRow('動物量詞小商店', st.classifier)}
            ${statRow('動物偵探問答屋 (Wh-)', st.wh)}
            ${statRow('排程序圖卡 (故事排序)', st.sequencing)}
            ${statRow('童聽同貼・猜謎屋', listenStat)}
            ${statRow('時地人事故事屋 (四素句)', story4Stat)}
            ${statRow('動物找不同 (視覺搜尋)', spotdiffStat)}
          </div>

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
