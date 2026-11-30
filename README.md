# Tyson's Learning Hub 🚀 泰森的學習遊樂園

專為國小三年級課堂作業設計的 **Wordwall 線上互動遊戲入口網站**。
告別繁瑣的 Google Classroom 翻找，在 iPad 或平板上一鍵直達所有學習遊戲！

👉 **線上網站 (GitHub Pages)**: [https://wty1143.github.io/ty-kids-learning/](https://wty1143.github.io/ty-kids-learning/)

---

## 🌟 特色功能

- **📱 iPad 觸控優化**：超大按鈕、清晰卡片設計，點擊舒適不誤觸。
- **📚 42 款精選課堂遊戲**：
  - 🌬️ **Energy Island 升級互動套件（內建 3 合 1 網頁遊戲）**：
    - 單字大冒險（10 核心單字：語音朗讀 TTS、修正多義陷阱、課文克漏字、拼寫挑戰）
    - 不規則複數拼字王（完整涵蓋 20 組單複數對照、觸控字母磚、純聽寫測驗、錯題重練）
    - 課文理解挑戰（12 題 Samsø 故事閱讀測驗＋課本頁碼詳解）
  - 🌿 **自然科學 IS Ch4**：植物構造、功能、人體結構等（6 款）
  - 🎈 **英語教材 Everybody Up 3**：單字重組、氣球遊戲、問答、重組句（10 款）
  - 📖 **閱讀理解與寓言故事**：Fables、作者觀點、預測與文章結構（11 款）
  - 🔤 **每週單字與拼字**：Energy Island、Farmer Will Allen、Life Cycle 系列（10 款）
  - ✍️ **英文文法與句型**：主詞動詞一致、代名詞、複合句（5 款）
- **⭐ 過關打卡系統**：點擊打卡標記已完成，自動計算過關進度條與彩帶慶祝特效。
- **🎲 幸運抽籤機**：不知道要玩什麼時，一鍵隨機抽出今日挑戰遊戲！
- **🔍 即時關鍵字搜尋**：支援快速搜尋單元名稱、遊戲類型或英文關鍵字。
- **➕ 擴充更新**：可在瀏覽器直接新增遊戲，或直接修改 `games-data.js`。

---

## 📲 如何在 iPad 上加入主畫面（當作 App 使用）

1. 用 iPad 的 **Safari 瀏覽器** 打開：`https://wty1143.github.io/ty-kids-learning/`
2. 點擊 Safari 右上角（或下方）的 **分享按鈕**（向上箭頭 ⎋ 圖示）。
3. 往下滾動，點選 **「加入主畫面」（Add to Home Screen）**。
4. 點擊右上角「新增」，iPad 桌面上就會出現一個名為 **「TY Learning」** 的專屬遊戲 App 圖示！

---

## 🛠️ 未來如何更新遊戲？

### 方法 1：直接在網頁上按「➕ 新增遊戲」
- 在網站右上角點擊「新增遊戲」，填入遊戲名稱與 Wordwall 網址，即可直接存入當前 iPad 中。

### 方法 2：更新 GitHub 程式碼（永久同步）
- 打開本專案的 `games-data.js` 檔案。
- 複製貼上新增一筆遊戲資料：
  ```javascript
  {
    id: 40,
    title: "Unit 3 Vocabulary Quiz",
    url: "https://wordwall.net/resource/xxxxxx",
    category: "vocab", // science, everybody_up, reading, vocab, grammar
    categoryName: "🔤 單字與拼字",
    type: "Quiz",
    unit: "Unit 3",
    icon: "🎯"
  }
  ```
- 執行 `git commit -am "add new games"` 和 `git push`，GitHub Pages 就會在一分鐘內自動更新！
