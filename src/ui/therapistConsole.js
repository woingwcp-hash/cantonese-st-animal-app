import { CLASSIFIERS } from '../data/lexicon.js';
import { AUDIO } from '../engine/audio.js';
import { renderSpeakerSvg } from '../engine/art.js';

export function buildSessionReportText(state) {
  const m = state.stats;
  const fmt = (label, s) => {
    const tot = s.ind + s.prompt + s.retry;
    const pct = tot ? Math.round((s.ind / tot) * 100) : 0;
    return `• ${label}：共 ${tot} 題｜獨立 ${s.ind}｜提示 ${s.prompt}｜重試 ${s.retry}（獨立率 ${pct}%）`;
  };
  const allInd = m.svo.ind + m.classifier.ind + m.wh.ind + m.sequencing.ind;
  const allPro = m.svo.prompt + m.classifier.prompt + m.wh.prompt + m.sequencing.prompt;
  const allRet = m.svo.retry + m.classifier.retry + m.wh.retry + m.sequencing.retry;
  const allTot = allInd + allPro + allRet;
  const allPct = allTot ? Math.round((allInd / allTot) * 100) : 0;
  const nowStr = new Date().toLocaleString('zh-HK');
  return [
    `《粵語動物說話樂園》言語治療訓練簡報`,
    `日期時間：${nowStr}`,
    `目前級別：Lv ${state.settings.level}（${state.settings.level === 1 ? '2–3歲' : state.settings.level === 2 ? '3–4歲' : '4–6歲'}）`,
    fmt('彩色拼句工場 (SVO)', m.svo),
    fmt('動物量詞小商店', m.classifier),
    fmt('動物偵探問答屋 (Wh-)', m.wh),
    fmt('排程序圖卡 (故事排序)', m.sequencing),
    `總計：共 ${allTot} 題｜獨立 ${allInd}｜提示 ${allPro}｜重試 ${allRet}（總獨立率 ${allPct}%）`
  ].join('\n');
}

export function renderConsoleModal(state) {
  if (!state.consoleOpen) return '';
  const voices = AUDIO.getVoices();
  const hasHK = AUDIO.hasCantoneseVoice();
  const st = state.stats;
  const totInd = st.svo.ind + st.classifier.ind + st.wh.ind + st.sequencing.ind;
  const totAll = (st.svo.ind + st.svo.prompt + st.svo.retry) +
                 (st.classifier.ind + st.classifier.prompt + st.classifier.retry) +
                 (st.wh.ind + st.wh.prompt + st.wh.retry) +
                 (st.sequencing.ind + st.sequencing.prompt + st.sequencing.retry);
  const totPct = totAll ? Math.round((totInd / totAll) * 100) : 0;

  const statRow = (title, s) => {
    const t = s.ind + s.prompt + s.retry;
    const p = t ? Math.round((s.ind / t) * 100) : 0;
    return `
      <div class="flex flex-wrap items-center justify-between gap-2 py-1.5 border-b text-xs sm:text-sm font-bold" style="border-color:#F2E8D8;">
        <span style="color:#2B231D;">${title}</span>
        <span class="tabular-nums" style="color:#6E5C4E;">共 ${t} ｜ ✅${s.ind} 🟡${s.prompt} 🔁${s.retry}（${p}%）</span>
      </div>
    `;
  };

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
            <div class="text-xs font-extrabold mb-1.5" style="color:#6E5C4E;">拼句工場句型</div>
            <div class="flex flex-wrap gap-1.5">
              ${[
                { id: 'sv', label: 'S+V (兩詞)' },
                { id: 'svo', label: 'S+V+O (三詞)' },
                { id: 'spvo', label: 'S+地點+V+O (四詞)' },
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
                { id: 'where', label: '喺邊度 (Where)' }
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

          <div>
            <div class="text-xs font-extrabold mb-1.5" style="color:#6E5C4E;">排程序圖卡步數</div>
            <div class="flex flex-wrap gap-1.5">
              ${[2, 3, 4].map((n) => `
                <button type="button" class="st-check-chip ${state.settings.sequencingSteps === n ? 'checked' : ''}" data-action="set-seq-steps" data-steps="${n}">
                  ${n} 步（${n === 2 ? '首先・之後' : n === 3 ? '首先・然後・最後' : '首先・跟住・然後・最後'}）
                </button>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- 3. Audio & Display -->
        <div class="st-console-section space-y-3">
          <div class="text-sm font-black" style="color:#2B231D;">3. 廣東話語音與視覺支援</div>
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-2.5 py-1 rounded-full text-xs font-extrabold" style="${hasHK ? 'background:#DCFCE7;color:#14532D;' : 'background:#FEF3C7;color:#92400E;'}">
              ${hasHK ? '✅ 已偵測香港廣東話語音' : '⚠️ 未偵測專屬 zh-HK 語音（將使用系統備用語音）'}
            </span>
            <button type="button" class="st-btn !min-h-[38px] !px-3 !text-xs !rounded-full st-btn-amber" data-action="test-voice">
              ${renderSpeakerSvg('w-4 h-4')}<span>試聽廣東話</span>
            </button>
          </div>
          <select id="voice-select" class="w-full p-2.5 rounded-xl border-2 text-sm font-bold" style="border-color:#E5D5BF;background:#FFFBF2;color:#2B231D;">
            ${voices.length ? voices.map((v) => `<option value="${v.voiceURI}" ${v.voiceURI === AUDIO.getSelectedURI() ? 'selected' : ''}>${v.name} (${v.lang})</option>`).join('') : `<option value="">系統預設 (zh-HK)</option>`}
          </select>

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
            <button type="button" class="st-check-chip ${state.settings.lowMotion ? 'checked' : ''}" data-action="toggle-low-motion">
              ${state.settings.lowMotion ? '☑' : '☐'} 低干擾感官友善模式
            </button>
            <button type="button" class="st-check-chip ${state.settings.scoringBar ? 'checked' : ''}" data-action="toggle-scoring">
              ${state.settings.scoringBar ? '☑' : '☐'} 開啟底部治療師記分欄
            </button>
          </div>

          <div class="flex flex-wrap gap-2 pt-1">
            <button type="button" class="st-btn !min-h-[42px] !text-sm st-btn-primary" data-action="open-reward-now">🎉 立即開獎勵派對</button>
            <button type="button" class="st-btn !min-h-[42px] !text-sm" data-action="reset-stars">🔄 重設星星 (0/5)</button>
          </div>
        </div>

        <!-- 4. Session Report -->
        <div class="st-console-section">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div class="text-sm font-black" style="color:#2B231D;">4. 本節訓練小結</div>
            <span class="text-xs font-extrabold px-2.5 py-0.5 rounded-full" style="background:#EFF6FF;color:#1E3A8A;">總獨立率 ${totPct}%（共 ${totAll} 題）</span>
          </div>
          <div class="mb-3">
            ${statRow('彩色拼句工場 (SVO)', st.svo)}
            ${statRow('動物量詞小商店', st.classifier)}
            ${statRow('動物偵探問答屋 (Wh-)', st.wh)}
            ${statRow('排程序圖卡 (故事排序)', st.sequencing)}
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" class="st-btn !min-h-[42px] !text-sm st-btn-blue" data-action="copy-report">📋 複製文字簡報</button>
            <button type="button" class="st-btn !min-h-[42px] !text-sm" data-action="reset-stats">🗑️ 重設本節記錄</button>
            ${state.copyStatus ? `<span class="text-xs font-extrabold" style="color:#15803D;">${state.copyStatus}</span>` : ''}
          </div>
        </div>
      </div>
    </div>
  `;
}
