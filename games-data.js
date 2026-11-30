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
    unit: "Energy Island",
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
    unit: "Energy Island",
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
    unit: "Energy Island",
    icon: "⚡",
    isUpgraded: true
  }
];
