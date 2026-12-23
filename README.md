# 粵語動物說話樂園（廣東話言語治療互動 App）

專為 **香港 2–6 歲幼兒**設計的廣東話兒科言語治療（ST）訓練互動網頁 / PWA App。全套採用**原創日系繪本水彩卡通插畫**，支援離線遊玩、iPad／手機「加入主畫面」全螢幕 App 模式，以及未來以 **Capacitor** 打包發佈至 iOS App Store / Google Play。

---

## 四大核心訓練模組

1. **彩色拼句工場（SVO 句子結構）**
   - 採用言語治療常用的**色彩語意法（Colourful Semantics）**：🟠 邊個／🟡 做緊咩／🟢 咩嘢／🔵 喺邊度
   - 支援 **Lv 1（兩詞）**、**Lv 2（三詞）**、**Lv 3（四詞自然粵語語序，如「大笨象 喺公園 踢 波波」）** 及 **自由造句小劇場**
   - 拼完逐格亮燈連讀，引導小朋友完整複述句子

2. **動物量詞小商店（廣東話量詞）**
   - 針對幼兒常見「萬能『個』」，涵蓋 **隻、條、個、本、杯、粒** 共 6 組量詞、20 項卡通物品
   - 每張量詞卡附抽象形狀視覺提示，Lv 3 加入「一／兩／三」數量變化（嚴格採用「兩」，絕不用「二」）

3. **動物偵探問答屋（Wh- 疑問句）**
   - 涵蓋 **邊個（Who）**、**做緊咩（What doing）**、**喺邊度（Where）** 共 22 題
   - 配合多層次手繪場景（屋仔入面／上面、箱仔入面、大樹下面、草地上面、枱前面、浴缸入面），答對後彈出彩色完整句示範條

4. **排程序圖卡（故事排序小劇場）** *(v2 新增)*
   - 內置 4 套角色連貫的 4 格水彩故事卡：**狗狗沖泡泡涼**、**兔仔種紅蘿蔔**、**馬騮食香蕉**、**熊貓刷牙瞓覺**
   - 支援治療師切換 **2 步（首先／之後）**、**3 步（首先／然後／最後）**、**4 步（首先／跟住／然後／最後）**
   - 排好後自動逐張亮燈＋廣東話連接詞串連朗讀完整故事

---

## 言語治療專屬設計
- **⭐ 5 格代幣獎勵板（Token Board）**：儲滿 5 粒星解鎖 **動物獎勵小派對**（🍎 餵動物食大餐／🫧 動物篤泡泡）
- **✨ 溫柔無挫折引導（Scaffolding）**：點錯不扣分、輕晃鼓勵重試，連錯 2 次自動亮起黃色發光視覺提示
- **🔒 治療師／家長控制台**：**長按右上角鎖頭 1.5 秒**解鎖（輕觸只出提示，防幼兒誤觸），可切換：
  - 難度預設（Lv 1 / Lv 2 / Lv 3）及各模組訓練目標（句型、量詞、疑問句類型、排序步數）
  - 香港廣東話（`zh-HK`）語音選擇、試聽與語速（慢速 `0.72x`／正常 `0.92x`）
  - 文字顯示（純圖卡／繁體字／繁體字＋粵拼）與**低干擾感官友善模式**
  - 底部**治療師記分欄**（`✅ 獨立`／`🟡 提示`／`🔁 重試`）及**一鍵複製 4 模組本節訓練簡報**

---

## 專案結構

```text
cantonese-st-animal-app/
├── public/
│   ├── assets/images/        # 53 張優化 WebP 繪本卡通圖（animals/objects/verbs/scenes/sequencing）
│   ├── assets/icons/         # PWA 與 iOS 主畫面圖示
│   ├── manifest.webmanifest  # Standalone PWA 設定
│   └── sw.js                 # 離線快取 Service Worker
├── src/
│   ├── data/                 # 詞庫與四模組題庫
│   ├── engine/               # 粵語語音引擎、Web Audio 音效、localStorage 記錄、圖卡合成引擎
│   ├── ui/                   # 主頁、四大模組、獎勵派對及治療師控制台
│   ├── styles/app.css        # 繪本主題樣式與響應式排版
│   └── main.js               # 狀態管理與互動事件入口
├── scripts/
│   ├── process_assets.py     # Pillow 自動去背白邊貼紙與 WebP 壓縮腳本
│   └── build_standalone.mjs  # 打包單一離線 HTML 檔腳本
└── .github/workflows/
    └── deploy-pages.yml      # GitHub Pages 自動建置與發佈流程
```

---

## 本地開發

```bash
npm install
npm run dev
```

建置正式版本（輸出至 `dist/`）：

```bash
npm run build
```

建置單一離線預覽 HTML 檔：

```bash
npm run build:standalone
```

---

## 發佈為線上 App（Vercel 一鍵部署・自動同步 GitHub）

本專案已內置 `vercel.json`（Vite 建置設定與 PWA `sw.js`／WebP 圖片快取標頭）：

- [在 Vercel 匯入並部署 `cantonese-st-animal-app`](https://vercel.com/new/import?s=https://github.com/woingwcp-hash/cantonese-st-animal-app)
- 匯入時 Vercel 會自動偵測 **Vite** 與輸出目錄 `dist`，按一下 **Deploy** 即可獲得 `.vercel.app` 網址。
- 之後每次推送更新至 GitHub `main` 分支，Vercel 都會自動重新建置並發佈！
- 在 **iPad / iPhone Safari** 打開 `.vercel.app` 網址，點「分享 → **加入主畫面**」，即可變成全螢幕離線 App 使用。

---

## 發佈為線上 App（GitHub Pages 備選）

1. 到 GitHub Repository **Settings → Pages**
2. Source 選擇 **GitHub Actions**
3. 推送至 `main` 分支後會自動建置並發佈線上網址
4. 在 **iPad / iPhone Safari** 打開網址，點「分享 → **加入主畫面**」，即可變成全螢幕離線 App 使用！

---

## 長遠打包原生 iOS / Android App（Capacitor）

本專案已使用相對路徑 (`base: './'`) 及標準 Vite `dist/` 結構，未來可直接安裝 Capacitor 打包：

```bash
npm install @capacitor/core @capacitor/cli @capacitor/ios @capacitor/android
npx cap init "粵語動物說話樂園" "com.example.cantonesest" --web-dir=dist
npm run build
npx cap add ios     # 需 macOS + Xcode
npx cap add android # 需 Android Studio
npx cap sync
```

*(提示：若日後想加強廣東話發音穩定度，可在 Capacitor 階段接入原生 TTS 插件或自錄真人廣東話音檔。)*
