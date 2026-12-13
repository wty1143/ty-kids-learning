/**
 * Tyson's Learning Games Database
 * 隨時可以在此檔案中新增、修改遊戲資料
 */
const initialGames = [
  // ===== Energy Island (內建升級互動版) =====
  {
    id: 40,
    title: "Energy Island - Vocabulary 單字大冒險",
    url: "games/energy-island/index.html?mode=vocab",
    fallbackUrl: "https://wordwall.net/resource/124812648/energy-island-vocabulary",
    category: "vocab",
    categoryName: "🔤 單字與拼字",
    type: "Interactive Suite",
    unit: "Unit 4 • Energy Island",
    icon: "🔋",
    isUpgraded: true
  },
  {
    id: 41,
    title: "Energy Island - Spelling 不規則複數拼字王",
    url: "games/energy-island/index.html?mode=spelling",
    fallbackUrl: "https://wordwall.net/resource/124812460/energy-island-spelling",
    category: "vocab",
    categoryName: "🔤 單字與拼字",
    type: "Interactive Suite",
    unit: "Unit 4 • Energy Island",
    icon: "🌬️",
    isUpgraded: true
  },
  {
    id: 42,
    title: "Energy Island - Story Challenge 課文理解挑戰",
    url: "games/energy-island/index.html?mode=story",
    category: "reading",
    categoryName: "📖 閱讀與故事",
    type: "Story Quiz",
    unit: "Unit 4 • Energy Island",
    icon: "⚡",
    isUpgraded: true
  },

  // ===== IS Ch6 Friction & Gravity (內建升級物理實驗室) =====
  {
    id: 43,
    title: "CH6 Forces & Friction - 科學單字拼字王",
    url: "games/friction-gravity/index.html?mode=vocab",
    fallbackUrl: "https://wordwall.net/resource/122910521/ch6-forces-and-friction",
    category: "science",
    categoryName: "🌿 自然科學 IS",
    type: "Interactive Suite",
    unit: "IS Ch6",
    icon: "🔤",
    isUpgraded: true
  },
  {
    id: 44,
    title: "CH6 Friction vs Gravity - 力學大對決 (修復強化版)",
    url: "games/friction-gravity/index.html?mode=vs-gravity",
    fallbackUrl: "https://wordwall.net/resource/124309250/friction-vs-gravity",
    category: "science",
    categoryName: "🌿 自然科學 IS",
    type: "Physics Battle",
    unit: "IS Ch6",
    icon: "🌍",
    isUpgraded: true
  },
  {
    id: 45,
    title: "CH6 Helpful or Not & Ramp Lab - 好壞分類與斜坡實驗室",
    url: "games/friction-gravity/index.html?mode=helpful",
    fallbackUrl: "https://wordwall.net/resource/124117586/friction-is-helpful-or-not",
    category: "science",
    categoryName: "🌿 自然科學 IS",
    type: "Lab & Sort",
    unit: "IS Ch6",
    icon: "🧪",
    isUpgraded: true
  },

  // ===== DE Unit 4: Getting Together (內建升級互動版) =====
  {
    id: 46,
    title: "DE Unit 4 Getting Together - 23詞單字與拼字王",
    url: "games/de-unit4/index.html?mode=vocab",
    fallbackUrl: "https://wordwall.net/resource/125642691/de-unit-4-getting-together-vocab",
    category: "vocab",
    categoryName: "🔤 單字與拼字",
    type: "Interactive Suite",
    unit: "Unit 4 • DE",
    icon: "🍽️",
    isUpgraded: true
  },
  {
    id: 47,
    title: "DE Unit 4 Sentences - 家族樹・餐具與國旗挑戰",
    url: "games/de-unit4/index.html?mode=sentences",
    fallbackUrl: "https://wordwall.net/resource/125647040/de-unit-4-sentences",
    category: "grammar",
    categoryName: "✍️ 文法與句型",
    type: "Interactive Suite",
    unit: "Unit 4 • DE",
    icon: "🌳",
    isUpgraded: true
  },
  {
    id: 48,
    title: "DE Unit 4 Grammar - 所有格代名詞特訓",
    url: "games/de-unit4/index.html?mode=grammar",
    fallbackUrl: "https://wordwall.net/resource/125647040/de-unit-4-sentences",
    category: "grammar",
    categoryName: "✍️ 文法與句型",
    type: "Quiz",
    unit: "Unit 4 • DE",
    icon: "✍️",
    isUpgraded: true
  }
];
