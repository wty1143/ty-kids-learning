/**
 * Tyson's Learning Games Database
 * 隨時可以在此檔案中新增、修改遊戲資料
 */
const initialGames = [
  // ===== 期末考教師精選 Wordwall 連結 (2026/12/26) =====
  {
    id: 49,
    title: "⭐ Possessive Adjectives & Pronouns 句型轉換 (Wordwall #1)",
    url: "https://wordwall.net/resource/39497339?wwmethod=link&wwref=wyhajfxbq00mv8moesx2",
    category: "grammar",
    categoryName: "✍️ 文法與句型",
    type: "Quiz",
    unit: "Final Exam • 必玩 ⭐",
    icon: "🔥"
  },
  {
    id: 50,
    title: "⭐ Possessive Pronoun 拖曳填空 yours vs your (Wordwall #5)",
    url: "https://wordwall.net/resource/19453161?wwmethod=link&wwref=04bhasjfpaaa21rp1dty",
    category: "grammar",
    categoryName: "✍️ 文法與句型",
    type: "Complete the sentence",
    unit: "Final Exam • 必玩 ⭐",
    icon: "🔥"
  },
  {
    id: 51,
    title: "⭐ Possessive Pronoun 形容詞 vs 代名詞混考 (Wordwall #6)",
    url: "https://wordwall.net/resource/19579792?wwmethod=link&wwref=wulvsgbco2ab5xxthnk4",
    category: "grammar",
    categoryName: "✍️ 文法與句型",
    type: "Quiz",
    unit: "Final Exam • 必玩 ⭐",
    icon: "🔥"
  },
  {
    id: 52,
    title: "⭐ Possessive vs Possessive Pronouns 高階陷阱賽 (Wordwall #8)",
    url: "https://wordwall.net/resource/78045311?wwmethod=link&wwref=lntptbk0ycmyyhylbd04",
    category: "grammar",
    categoryName: "✍️ 文法與句型",
    type: "Gameshow quiz",
    unit: "Final Exam • 必玩 ⭐",
    icon: "🔥"
  },
  {
    id: 53,
    title: "⭐ Energy Island 課文細節理解 Quiz (Wordwall #9)",
    url: "https://wordwall.net/resource/114778251?wwmethod=link&wwref=cg4osy4x1alqb5gkbjox",
    category: "reading",
    categoryName: "📖 閱讀與故事",
    type: "Quiz",
    unit: "Final Exam • Energy Island ⭐",
    icon: "⚡"
  },
  {
    id: 54,
    title: "⭐ Energy Island 故事背景大挑戰 (Wordwall #10)",
    url: "https://wordwall.net/resource/126308046?wwmethod=link&wwref=8km0abs0f4sixk8gonhv",
    category: "reading",
    categoryName: "📖 閱讀與故事",
    type: "Gameshow quiz",
    unit: "Final Exam • Energy Island ⭐",
    icon: "⚡"
  },
  {
    id: 55,
    title: "Possessive Adjectives! 基礎搶答賽 (Wordwall #2)",
    url: "https://wordwall.net/resource/21206278?wwmethod=link&wwref=p2pxda3ajnnx7zilwutx",
    category: "grammar",
    categoryName: "✍️ 文法與句型",
    type: "Gameshow quiz",
    unit: "Final Exam • 熱身",
    icon: "🎯"
  },
  {
    id: 56,
    title: "Possessive Pronouns 基礎練習 (Wordwall #3)",
    url: "https://wordwall.net/resource/17815676?wwmethod=link&wwref=rm3mhggga6b7nvnh6dyo",
    category: "grammar",
    categoryName: "✍️ 文法與句型",
    type: "Quiz",
    unit: "Final Exam • 熱身",
    icon: "🎯"
  },
  {
    id: 57,
    title: "Possessive Adjectives 人物動物配對 (Wordwall #4)",
    url: "https://wordwall.net/resource/24319112?wwmethod=link&wwref=jm3yq6hojxrdikg5naa6",
    category: "grammar",
    categoryName: "✍️ 文法與句型",
    type: "Quiz",
    unit: "Final Exam • 熱身",
    icon: "🎯"
  },
  {
    id: 58,
    title: "Possessive Quiz 卡通人物配對 (Wordwall #7)",
    url: "https://wordwall.net/resource/32632376?wwmethod=link&wwref=qot1tzyvofmhi0ywqekl",
    category: "grammar",
    categoryName: "✍️ 文法與句型",
    type: "Quiz",
    unit: "Final Exam • 熱身",
    icon: "🎯"
  },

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
