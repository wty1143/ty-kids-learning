/**
 * Tyson's Learning Games Database
 * 隨時可以在此檔案中新增、修改遊戲資料
 */
const initialGames = [
  // ===== 本週新課：Energy Island (內建升級互動版) =====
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
  },

  // ===== 自然科學 IS (Science) =====
  {
    id: 1,
    title: "IS Ch4 Vocabs - Match up",
    url: "https://wordwall.net/resource/119588908?wwmethod=link",
    category: "science",
    categoryName: "🌿 自然科學 IS",
    type: "Match up",
    unit: "Ch4 Plants & Humans",
    icon: "🌱"
  },
  {
    id: 2,
    title: "Plant Parts - Labelled diagram",
    url: "https://wordwall.net/resource/54692182?wwmethod=link",
    category: "science",
    categoryName: "🌿 自然科學 IS",
    type: "Labelled diagram",
    unit: "Ch4 Plants & Humans",
    icon: "🌻"
  },
  {
    id: 3,
    title: "Plant Parts - Find the match",
    url: "https://wordwall.net/resource/32654073?wwmethod=link",
    category: "science",
    categoryName: "🌿 自然科學 IS",
    type: "Find the match",
    unit: "Ch4 Plants & Humans",
    icon: "🌿"
  },
  {
    id: 4,
    title: "Plants - Find the match",
    url: "https://wordwall.net/resource/26873228?wwmethod=link",
    category: "science",
    categoryName: "🌿 自然科學 IS",
    type: "Find the match",
    unit: "Ch4 Plants & Humans",
    icon: "🪴"
  },
  {
    id: 5,
    title: "Ch4 Humans - Quiz",
    url: "https://wordwall.net/resource/119589168?wwmethod=link",
    category: "science",
    categoryName: "🌿 自然科學 IS",
    type: "Quiz",
    unit: "Ch4 Plants & Humans",
    icon: "🧠"
  },
  {
    id: 6,
    title: "Plant part functions - Quiz",
    url: "https://wordwall.net/resource/119589321?wwmethod=link",
    category: "science",
    categoryName: "🌿 自然科學 IS",
    type: "Quiz",
    unit: "Ch4 Plants & Humans",
    icon: "🔬"
  },

  // ===== 英語教材 Everybody Up 3 =====
  {
    id: 7,
    title: "Everybody Up 3 Unit 1 - Anagram",
    url: "https://wordwall.net/resource/118031792?wwmethod=link",
    category: "everybody_up",
    categoryName: "🎈 Everybody Up 3",
    type: "Anagram",
    unit: "Unit 1",
    icon: "🔤"
  },
  {
    id: 8,
    title: "Everybody Up 3 Unit 1 - Crossword",
    url: "https://wordwall.net/resource/98968808?wwmethod=link",
    category: "everybody_up",
    categoryName: "🎈 Everybody Up 3",
    type: "Crossword",
    unit: "Unit 1",
    icon: "🧩"
  },
  {
    id: 9,
    title: "Everybody Up 3 Unit 1 - Spell the word",
    url: "https://wordwall.net/resource/99449421?wwmethod=link",
    category: "everybody_up",
    categoryName: "🎈 Everybody Up 3",
    type: "Spell the word",
    unit: "Unit 1",
    icon: "✍️"
  },
  {
    id: 10,
    title: "Everybody Up 3 Unit 1 Sentences - Quiz",
    url: "https://wordwall.net/resource/118032556?wwmethod=link",
    category: "everybody_up",
    categoryName: "🎈 Everybody Up 3",
    type: "Quiz",
    unit: "Unit 1",
    icon: "🎯"
  },
  {
    id: 11,
    title: "Everybody Up 3 Unit 1 Sentences - Unjumble",
    url: "https://wordwall.net/resource/118032853?wwmethod=link",
    category: "everybody_up",
    categoryName: "🎈 Everybody Up 3",
    type: "Unjumble",
    unit: "Unit 1",
    icon: "🔄"
  },
  {
    id: 12,
    title: "Everybody Up 3 Unit 2 QA - Yes or No - Gameshow",
    url: "https://wordwall.net/resource/66292028?wwmethod=link",
    category: "everybody_up",
    categoryName: "🎈 Everybody Up 3",
    type: "Gameshow quiz",
    unit: "Unit 2",
    icon: "🎪"
  },
  {
    id: 13,
    title: "EVERYBODY UP 3 UNIT 2 - Unjumble",
    url: "https://wordwall.net/resource/103062179?wwmethod=link",
    category: "everybody_up",
    categoryName: "🎈 Everybody Up 3",
    type: "Unjumble",
    unit: "Unit 2",
    icon: "🔀"
  },
  {
    id: 14,
    title: "Everybody Up 3 U2 L4 - Balloon pop",
    url: "https://wordwall.net/resource/104872008?wwmethod=link",
    category: "everybody_up",
    categoryName: "🎈 Everybody Up 3",
    type: "Balloon pop",
    unit: "Unit 2",
    icon: "🎈"
  },
  {
    id: 15,
    title: "Everybody Up 3 Unit 2 Lesson 3 - Unjumble",
    url: "https://wordwall.net/resource/61255774?wwmethod=link",
    category: "everybody_up",
    categoryName: "🎈 Everybody Up 3",
    type: "Unjumble",
    unit: "Unit 2",
    icon: "📝"
  },
  {
    id: 16,
    title: "Everybody Up 3 U2 Vocabs - Anagram",
    url: "https://wordwall.net/resource/119761836?wwmethod=link",
    category: "everybody_up",
    categoryName: "🎈 Everybody Up 3",
    type: "Anagram",
    unit: "Unit 2",
    icon: "🔠"
  },

  // ===== 閱讀與寓言故事 Fables & Reading =====
  {
    id: 17,
    title: "Fables - Match up",
    url: "https://wordwall.net/resource/10993294?wwmethod=link",
    category: "reading",
    categoryName: "📖 閱讀與故事",
    type: "Match up",
    unit: "Fables 寓言故事",
    icon: "🦊"
  },
  {
    id: 18,
    title: "Fables - Quiz",
    url: "https://wordwall.net/resource/70794054?wwmethod=link",
    category: "reading",
    categoryName: "📖 閱讀與故事",
    type: "Quiz",
    unit: "Fables 寓言故事",
    icon: "📜"
  },
  {
    id: 19,
    title: "FABLES - Gameshow quiz (Part 1)",
    url: "https://wordwall.net/resource/47909965?wwmethod=link",
    category: "reading",
    categoryName: "📖 閱讀與故事",
    type: "Gameshow quiz",
    unit: "Fables 寓言故事",
    icon: "🏆"
  },
  {
    id: 20,
    title: "Fables match - Find the match",
    url: "https://wordwall.net/resource/11325510?wwmethod=link",
    category: "reading",
    categoryName: "📖 閱讀與故事",
    type: "Find the match",
    unit: "Fables 寓言故事",
    icon: "🔎"
  },
  {
    id: 21,
    title: "FABLES - Gameshow quiz (Part 2)",
    url: "https://wordwall.net/resource/12042251?wwmethod=link",
    category: "reading",
    categoryName: "📖 閱讀與故事",
    type: "Gameshow quiz",
    unit: "Fables 寓言故事",
    icon: "🎭"
  },
  {
    id: 22,
    title: "Author's Point of View - Open the box",
    url: "https://wordwall.net/resource/120382237?wwmethod=link",
    category: "reading",
    categoryName: "📖 閱讀與故事",
    type: "Open the box",
    unit: "Reading Comprehension",
    icon: "🎁"
  },
  {
    id: 23,
    title: "Author's Purpose - Quiz",
    url: "https://wordwall.net/resource/117209406?wwmethod=link",
    category: "reading",
    categoryName: "📖 閱讀與故事",
    type: "Quiz",
    unit: "Reading Comprehension",
    icon: "💡"
  },
  {
    id: 24,
    title: "Make and Confirm Predictions - True or false",
    url: "https://wordwall.net/resource/117209499?wwmethod=link",
    category: "reading",
    categoryName: "📖 閱讀與故事",
    type: "True or false",
    unit: "Reading Comprehension",
    icon: "🔮"
  },
  {
    id: 25,
    title: "Text Structure - Open the box",
    url: "https://wordwall.net/resource/117210103?wwmethod=link",
    category: "reading",
    categoryName: "📖 閱讀與故事",
    type: "Open the box",
    unit: "Reading Comprehension",
    icon: "📦"
  },
  {
    id: 26,
    title: "U8 Format of a thank-you letter - Group sort",
    url: "https://wordwall.net/resource/34475013?wwmethod=link",
    category: "reading",
    categoryName: "📖 閱讀與故事",
    type: "Group sort",
    unit: "Writing Skills",
    icon: "💌"
  },

  // ===== 單字與拼字 Vocabulary & Spelling =====
  {
    id: 27,
    title: "Farmer Will Allen - Vocabulary Words - Quiz",
    url: "https://wordwall.net/resource/119157960?wwmethod=link",
    category: "vocab",
    categoryName: "🔤 單字與拼字",
    type: "Quiz",
    unit: "Farmer Will Allen",
    icon: "🌾"
  },
  {
    id: 28,
    title: "Farmer Will Allen - Spelling Words - Anagram",
    url: "https://wordwall.net/resource/119157547?wwmethod=link&wwshareintent=student",
    category: "vocab",
    categoryName: "🔤 單字與拼字",
    type: "Anagram",
    unit: "Farmer Will Allen",
    icon: "🚜"
  },
  {
    id: 29,
    title: "RS - Farmer Will Allen and the Growing Table - Quiz",
    url: "https://wordwall.net/resource/79702285?wwmethod=link",
    category: "vocab",
    categoryName: "🔤 單字與拼字",
    type: "Quiz",
    unit: "Farmer Will Allen",
    icon: "🥕"
  },
  {
    id: 30,
    title: "This is Your Life Cycle - Vocabulary Words - Quiz",
    url: "https://wordwall.net/resource/117209242?wwmethod=link",
    category: "vocab",
    categoryName: "🔤 單字與拼字",
    type: "Quiz",
    unit: "Life Cycle",
    icon: "🐛"
  },
  {
    id: 31,
    title: "This is Your Life Cycle - Spelling Words - Anagram",
    url: "https://wordwall.net/resource/117208897?wwmethod=link",
    category: "vocab",
    categoryName: "🔤 單字與拼字",
    type: "Anagram",
    unit: "Life Cycle",
    icon: "🦋"
  },
  {
    id: 32,
    title: "U2 Vocabs - Speaking cards",
    url: "https://wordwall.net/resource/118427082?wwmethod=link",
    category: "vocab",
    categoryName: "🔤 單字與拼字",
    type: "Speaking cards",
    unit: "Unit 2 Vocabs",
    icon: "🗣️"
  },
  {
    id: 33,
    title: "Spelling Words - Unit 2 (#1~#13) - Anagram",
    url: "https://wordwall.net/resource/118426867?wwmethod=link",
    category: "vocab",
    categoryName: "🔤 單字與拼字",
    type: "Anagram",
    unit: "Unit 2 Spelling",
    icon: "🔤"
  },
  {
    id: 34,
    title: "Spelling Words - Unit 2 (#14~#20) - Match up",
    url: "https://wordwall.net/resource/118426938?wwmethod=link",
    category: "vocab",
    categoryName: "🔤 單字與拼字",
    type: "Match up",
    unit: "Unit 2 Spelling",
    icon: "🔗"
  },

  // ===== 文法與句型 Grammar & Sentences =====
  {
    id: 35,
    title: "Subject - Verb Agreement - Gameshow quiz",
    url: "https://wordwall.net/resource/118427318?wwmethod=link",
    category: "grammar",
    categoryName: "✍️ 文法與句型",
    type: "Gameshow quiz",
    unit: "Subject-Verb Agreement",
    icon: "🎪"
  },
  {
    id: 36,
    title: "Subject / Pronoun Verb Agreement - Maze chase",
    url: "https://wordwall.net/resource/80073702?wwmethod=link",
    category: "grammar",
    categoryName: "✍️ 文法與句型",
    type: "Maze chase",
    unit: "Subject-Verb Agreement",
    icon: "🏃"
  },
  {
    id: 37,
    title: "G3 Pronoun Verb Agreement - Quiz",
    url: "https://wordwall.net/resource/120382686?wwmethod=link",
    category: "grammar",
    categoryName: "✍️ 文法與句型",
    type: "Quiz",
    unit: "Pronoun Agreement",
    icon: "⭐"
  },
  {
    id: 38,
    title: "Compound Sentences and Conjunctions - Quiz",
    url: "https://wordwall.net/resource/117211084/compound-sentences-and-conjunctions",
    category: "grammar",
    categoryName: "✍️ 文法與句型",
    type: "Quiz",
    unit: "Compound Sentences",
    icon: "🪢"
  },
  {
    id: 39,
    title: "Kinds of Sentences - Gameshow quiz",
    url: "https://wordwall.net/resource/117210645?wwmethod=link",
    category: "grammar",
    categoryName: "✍️ 文法與句型",
    type: "Gameshow quiz",
    unit: "Sentence Types",
    icon: "✨"
  }
];
