/**
 * Energy Island Learning Suite — Curated Dataset
 * Sources:
 *  - Textbook: "Energy Island: How One Community Harnessed the Wind and Changed Their World" by Allan Drummond (pp. 142–158)
 *  - Teacher Wordwall #1: Energy Island - Vocabulary (124812648) — 10 core words (grammar & ambiguity fixed)
 *  - Teacher Wordwall #2: Energy Island - Spelling (124812460) — 39 items / 20 irregular singular-plural pairs
 */

window.ENERGY_ISLAND_DATA = {
  vocab: [
    {
      id: "v-environmental",
      word: "environmental",
      pos: "adjective",
      zh: "環境的；環保的",
      icon: "🌍",
      pageRef: "p. 146",
      definition: "Connected to protecting Earth's land, water, animals, and air.",
      wordwallNote: "與課本 p.146 定義一致，搭配課文情境例句。",
      clozeSentence: "Søren Hermansen's favorite subject at school was _____ studies.",
      clozeAnswer: "environmental",
      distractors: ["renewable", "willing", "converted"],
      example: "Picking up litter and saving energy are environmental actions."
    },
    {
      id: "v-renewable",
      word: "renewable",
      pos: "adjective",
      zh: "可再生的；用不完的",
      icon: "♻️",
      pageRef: "p. 147",
      definition: "Able to be replaced naturally and always available so it will never run out.",
      wordwallNote: "修正原題幹語法斷裂（補齊形容詞結構與課本 p.147 核心概念）。",
      clozeSentence: "Wind and sunlight are _____ energy sources because they never run out.",
      clozeAnswer: "renewable",
      distractors: ["environmental", "converted", "oil"],
      example: "Solar power is a clean, renewable way to make electricity."
    },
    {
      id: "v-energy",
      word: "energy",
      pos: "noun",
      zh: "能源；能量",
      icon: "⚡",
      pageRef: "p. 144, 148",
      definition: "Power used to run machines, turn on lights, heat homes, and power cities.",
      wordwallNote: "保留原意並區分「能源本身 (energy)」與「材料資源 (resources)」。",
      clozeSentence: "The islanders learned how to make their own _____ from wind and sun.",
      clozeAnswer: "energy",
      distractors: ["cable", "Denmark", "willing"],
      example: "Turning off unused lights helps us save energy at home."
    },
    {
      id: "v-wind-turbine",
      word: "wind turbine",
      pos: "noun",
      zh: "風力發電機",
      icon: "🌬️",
      pageRef: "p. 152, 155",
      definition: "A modern type of windmill whose spinning blades turn a generator to make electricity.",
      wordwallNote: "結合課本 p.155「Wind Energy」說明：用葉片轉動發電機產生電力。",
      clozeSentence: "Electrician Brian Kjær put up a secondhand _____ next to his house.",
      clozeAnswer: "wind turbine",
      distractors: ["cable", "oil", "resources"],
      example: "The huge blades of the wind turbine spun fast in the sea breeze."
    },
    {
      id: "v-resources",
      word: "resources",
      pos: "noun (plural)",
      zh: "資源；物資",
      icon: "🪵",
      pageRef: "p. 148",
      definition: "The materials or things that people can use to get a job done.",
      wordwallNote: "補全完整句子與大小寫，並對應課本 p.148 定義。",
      clozeSentence: "Renewable _____ like wind, sunlight, and crops are much cleaner.",
      clozeAnswer: "resources",
      distractors: ["cable", "Denmark", "willing"],
      example: "Trees, water, and wind are important natural resources."
    },
    {
      id: "v-converted",
      word: "converted",
      pos: "verb (past)",
      zh: "轉換；改變形式",
      icon: "🔄",
      pageRef: "p. 147",
      definition: "Changed into a different form or changed in some important way.",
      wordwallNote: "搭配課本 p.147「sunlight converted into solar power」加深理解。",
      clozeSentence: "Sunlight can be _____ into solar power, and plants into biofuels.",
      clozeAnswer: "converted",
      distractors: ["willing", "renewable", "environmental"],
      example: "The old barn was converted into a bright classroom."
    },
    {
      id: "v-willing",
      word: "willing",
      pos: "adjective",
      zh: "願意的；準備好去做的",
      icon: "🙋",
      pageRef: "p. 151",
      definition: "Ready and happy to do something or help make a change.",
      wordwallNote: "對應課本 p.151「Was anyone willing to make a change?」。",
      clozeSentence: "People listened to Søren for years, but nobody was _____ to make a change at first.",
      clozeAnswer: "willing",
      distractors: ["converted", "renewable", "environmental"],
      example: "Are you willing to ride a bike to school instead of going by car?"
    },
    {
      id: "v-denmark",
      word: "Denmark",
      pos: "proper noun",
      zh: "丹麥",
      icon: "🇩🇰",
      pageRef: "p. 142–143",
      definition: "A country in northern Europe, near Sweden and Germany, where Samsø Island is located.",
      wordwallNote: "修正原題幹文法錯誤（補上關係代名詞 that，移除多餘 is）。",
      clozeSentence: "Samsø is a small, windy island right in the middle of _____.",
      clozeAnswer: "Denmark",
      distractors: ["oil", "cable", "wind turbine"],
      example: "Samsø sends extra electricity to other towns in Denmark."
    },
    {
      id: "v-cable",
      word: "cable",
      pos: "noun",
      zh: "電纜；粗電線束",
      icon: "🔌",
      pageRef: "p. 144, 157",
      definition: "A bundle of wires with a thick protective covering used to carry electricity.",
      wordwallNote: "還原課本 p.144 原句與 p.157 海底電纜回輸電力的情節。",
      clozeSentence: "Electricity used to arrive from the mainland through a _____ under the sea.",
      clozeAnswer: "cable",
      distractors: ["oil", "wind turbine", "Denmark"],
      example: "A thick undersea cable carries power between the island and the mainland."
    },
    {
      id: "v-oil",
      word: "oil",
      pos: "noun",
      zh: "石油；燃油",
      icon: "🛢️",
      pageRef: "p. 144, 154, 157",
      definition: "A dark liquid fossil fuel brought by tanker ships and trucks to run cars and heat homes.",
      wordwallNote: "修復原 Wordwall「oil vs coal」多義陷阱！明確指出液態燃料與油輪運輸。",
      clozeSentence: "Before wind power, _____ arrived by tanker ship and truck for cars and heaters.",
      clozeAnswer: "oil",
      distractors: ["cable", "wind turbine", "Denmark"],
      example: "Ingvar's furnace burns straw instead of oil to keep houses warm."
    }
  ],

  /**
   * 20 Irregular Plural Pairs (covers all 39 items from Wordwall 124812460 + "ox" to complete the ox/oxen pair)
   */
  spellingPairs: [
    // Group 1: Vowel Change
    {
      id: "p-man",
      group: "vowel",
      groupLabel: "母音變化 Vowel Change",
      singular: "man",
      plural: "men",
      singHint: "One adult male person",
      plurHint: "Two or more adult male people",
      singVisual: "👨",
      plurVisual: "👨👨👨👨",
      ruleTip: "Change 'a' to 'e': man → men",
      zh: "男人"
    },
    {
      id: "p-woman",
      group: "vowel",
      groupLabel: "母音變化 Vowel Change",
      singular: "woman",
      plural: "women",
      singHint: "One adult female person",
      plurHint: "Two or more adult female people",
      singVisual: "👩",
      plurVisual: "👩👩👩👩👩",
      ruleTip: "Change 'a' to 'e' (pronounce 'WI-min'): woman → women",
      zh: "女人"
    },
    {
      id: "p-foot",
      group: "vowel",
      groupLabel: "母音變化 Vowel Change",
      singular: "foot",
      plural: "feet",
      singHint: "One part at the bottom of your leg",
      plurHint: "Both parts at the bottom of your legs",
      singVisual: "🦶",
      plurVisual: "🦶🦶",
      ruleTip: "Change 'oo' to 'ee': foot → feet",
      zh: "腳"
    },
    {
      id: "p-tooth",
      group: "vowel",
      groupLabel: "母音變化 Vowel Change",
      singular: "tooth",
      plural: "teeth",
      singHint: "One hard white bone in your mouth",
      plurHint: "All the hard white bones in your mouth for chewing",
      singVisual: "🦷",
      plurVisual: "🦷🦷🦷",
      ruleTip: "Change 'oo' to 'ee': tooth → teeth",
      zh: "牙齒"
    },
    {
      id: "p-goose",
      group: "vowel",
      groupLabel: "母音變化 Vowel Change",
      singular: "goose",
      plural: "geese",
      singHint: "One large water bird with a long neck",
      plurHint: "A whole flock of large water birds",
      singVisual: "🪿",
      plurVisual: "🪿🪿🪿",
      ruleTip: "Change 'oo' to 'ee': goose → geese",
      zh: "鵝"
    },

    // Group 2: -f to -ves
    {
      id: "p-half",
      group: "f_ves",
      groupLabel: "字尾 f 變 ves",
      singular: "half",
      plural: "halves",
      singHint: "One equal part (1/2) of a whole apple",
      plurHint: "Two equal parts (1/2 + 1/2) of an apple",
      singVisual: "🌗 1/2",
      plurVisual: "🌗 + 🌓",
      ruleTip: "Drop 'f', add 'ves': half → halves",
      zh: "一半"
    },
    {
      id: "p-loaf",
      group: "f_ves",
      groupLabel: "字尾 f 變 ves",
      singular: "loaf",
      plural: "loaves",
      singHint: "One whole baked bread before slicing",
      plurHint: "Two whole baked breads from the bakery",
      singVisual: "🍞",
      plurVisual: "🍞🍞",
      ruleTip: "Drop 'f', add 'ves': loaf → loaves",
      zh: "一條麵包"
    },
    {
      id: "p-hoof",
      group: "f_ves",
      groupLabel: "字尾 f 變 ves",
      singular: "hoof",
      plural: "hooves",
      singHint: "One hard foot of a horse or cow",
      plurHint: "Two or four hard feet of a horse",
      singVisual: "🐎 1",
      plurVisual: "🐎 2+",
      ruleTip: "Drop 'f', add 'ves': hoof → hooves",
      zh: "蹄"
    },
    {
      id: "p-scarf",
      group: "f_ves",
      groupLabel: "字尾 f 變 ves",
      singular: "scarf",
      plural: "scarves",
      singHint: "One warm cloth worn around the neck in winter",
      plurHint: "Many colorful neck cloths for winter",
      singVisual: "🧣",
      plurVisual: "🧣🧣🧣",
      ruleTip: "Drop 'f', add 'ves': scarf → scarves",
      zh: "圍巾"
    },

    // Group 3: Special Irregulars
    {
      id: "p-child",
      group: "special",
      groupLabel: "特殊變化 Special Plurals",
      singular: "child",
      plural: "children",
      singHint: "One young boy or girl",
      plurHint: "A group of young boys and girls",
      singVisual: "🧒",
      plurVisual: "🧒👧👦",
      ruleTip: "Add '-ren' (and vowel shifts): child → children",
      zh: "小孩"
    },
    {
      id: "p-ox",
      group: "special",
      groupLabel: "特殊變化 Special Plurals",
      singular: "ox",
      plural: "oxen",
      singHint: "One large farm animal like a bull",
      plurHint: "Two large farm animals pulling a cart",
      singVisual: "🐂",
      plurVisual: "🐂🐂",
      ruleTip: "Add '-en': ox → oxen",
      zh: "公牛"
    },
    {
      id: "p-person",
      group: "special",
      groupLabel: "特殊變化 Special Plurals",
      singular: "person",
      plural: "people",
      singHint: "One single human being",
      plurHint: "A crowd or group of human beings",
      singVisual: "🧑",
      plurVisual: "🧑‍🤝‍🧑👥",
      ruleTip: "Totally different word: person → people",
      zh: "人；人們"
    },
    {
      id: "p-cactus",
      group: "special",
      groupLabel: "特殊變化 Special Plurals",
      singular: "cactus",
      plural: "cacti",
      singHint: "One prickly desert plant",
      plurHint: "Several prickly desert plants",
      singVisual: "🌵",
      plurVisual: "🌵🌵🌵",
      ruleTip: "Latin '-us' becomes '-i': cactus → cacti",
      zh: "仙人掌"
    },
    {
      id: "p-quiz",
      group: "special",
      groupLabel: "特殊變化 Special Plurals",
      singular: "quiz",
      plural: "quizzes",
      singHint: "One short test in class",
      plurHint: "Two or more short tests in class",
      singVisual: "📝",
      plurVisual: "📝📝📝",
      ruleTip: "Double the 'z' and add '-es': quiz → quizzes",
      zh: "小考；測驗"
    },

    // Group 4: Same Singular & Plural
    {
      id: "p-sheep",
      group: "same",
      groupLabel: "單複數同形 No Change",
      singular: "sheep",
      plural: "sheep",
      singHint: "One woolly farm animal eating grass under solar panels",
      plurHint: "A whole flock of woolly farm animals",
      singVisual: "🐑",
      plurVisual: "🐑🐑🐑",
      ruleTip: "Never add 's'! 1 sheep, 10 sheep",
      zh: "綿羊"
    },
    {
      id: "p-deer",
      group: "same",
      groupLabel: "單複數同形 No Change",
      singular: "deer",
      plural: "deer",
      singHint: "One wild forest animal with antlers",
      plurHint: "A whole herd of wild forest animals",
      singVisual: "🦌",
      plurVisual: "🦌🦌🦌",
      ruleTip: "Never add 's'! 1 deer, 5 deer",
      zh: "鹿"
    },
    {
      id: "p-aircraft",
      group: "same",
      groupLabel: "單複數同形 No Change",
      singular: "aircraft",
      plural: "aircraft",
      singHint: "One flying vehicle such as an airplane",
      plurHint: "Two or more flying vehicles in the sky",
      singVisual: "✈️",
      plurVisual: "✈️✈️",
      ruleTip: "No change! 1 aircraft, 2 aircraft",
      zh: "飛行器；飛機"
    },
    {
      id: "p-offspring",
      group: "same",
      groupLabel: "單複數同形 No Change",
      singular: "offspring",
      plural: "offspring",
      singHint: "One baby animal born to a parent",
      plurHint: "Multiple babies born to a parent animal",
      singVisual: "🐘🐾",
      plurVisual: "🐾🐾🐾",
      ruleTip: "No change! 1 offspring, many offspring",
      zh: "後代；幼獸"
    },
    {
      id: "p-species",
      group: "same",
      groupLabel: "單複數同形 No Change",
      singular: "species",
      plural: "species",
      singHint: "One group of animals or plants that share similar features",
      plurHint: "Many different kinds of animals or plants",
      singVisual: "🐞",
      plurVisual: "🐞🦋🐝",
      ruleTip: "Already ends in '-s' in BOTH singular & plural!",
      zh: "物種"
    },
    {
      id: "p-series",
      group: "same",
      groupLabel: "單複數同形 No Change",
      singular: "series",
      plural: "series",
      singHint: "One group of related things that come one after another",
      plurHint: "Two or more groups of related things in order",
      singVisual: "📚",
      plurVisual: "📚📚",
      ruleTip: "Already ends in '-s' in BOTH singular & plural!",
      zh: "系列；一連串"
    }
  ],

  /**
   * 12 Story Comprehension Questions directly grounded in Energy Island (pp. 142–158)
   */
  storyQuestions: [
    {
      id: "s1",
      pageRef: "p. 142–143",
      prompt: "What is the real name of 'Energy Island', and which country is it in?",
      options: [
        "Samsø, in Denmark",
        "Greenland, in Sweden",
        "Samsø, in Germany",
        "Bornholm, in Norway"
      ],
      answerIndex: 0,
      explanation: "On p. 142–143, the narrator says: 'The real name of our island is Samsø... in the middle of Denmark.'"
    },
    {
      id: "s2",
      pageRef: "p. 143",
      prompt: "Why is Samsø always so windy?",
      options: [
        "It sits right in the middle of the sea.",
        "People keep giant fans on their farms.",
        "It is on top of a tall snowy mountain.",
        "Tanker ships blow wind as they pass by."
      ],
      answerIndex: 0,
      explanation: "On p. 143: 'Our island is in the middle of Denmark, and it's in the middle of the sea. That's why it's always very windy here!'"
    },
    {
      id: "s3",
      pageRef: "p. 144",
      prompt: "Before Energy Island changed, how did electricity reach Samsø?",
      options: [
        "Through an undersea cable from the mainland",
        "From solar panels on every school roof",
        "From windmills built by the kids",
        "From batteries brought on fishing boats"
      ],
      answerIndex: 0,
      explanation: "On p. 144: 'Our oil arrived by tanker ship and truck... And our electricity came from the mainland by cable under the sea.'"
    },
    {
      id: "s4",
      pageRef: "p. 145–146",
      prompt: "Who was selected to lead Samsø's energy independence project?",
      options: [
        "Søren Hermansen, a teacher who loved environmental studies",
        "Brian Kjær, a fisherman at the harbor",
        "Jørgen Tranberg, the town dentist",
        "Erik Andersen, the police officer"
      ],
      answerIndex: 0,
      explanation: "On p. 145–146: A teacher named Søren Hermansen (who also played bass guitar in a band!) was selected to lead the project."
    },
    {
      id: "s5",
      pageRef: "p. 149",
      prompt: "How did most grownups react at first to the idea of renewable energy?",
      options: [
        "They made excuses and didn't want to change.",
        "They immediately built wind turbines the next day.",
        "They sold all their trucks and tractors right away.",
        "They asked the kids to stop going to school."
      ],
      answerIndex: 0,
      explanation: "On p. 149, grownups gave excuses like 'It will cost millions!', 'I love my truck!', and 'I'm too old for all that.'"
    },
    {
      id: "s6",
      pageRef: "p. 152–153",
      prompt: "What happened during the dark winter storm when all the island's electricity went out?",
      options: [
        "Only Brian Kjær's house still had lights because of his wind turbine!",
        "The tanker ships brought extra cables to fix the power.",
        "Everyone moved to the mainland until spring.",
        "Solar panels lit up the whole island in the snow."
      ],
      answerIndex: 0,
      explanation: "On p. 153: 'Everything, that is, except Brian Kjær's house. \"Free electricity!\" shouted Mr. Kjær. \"My turbine works!\"'"
    },
    {
      id: "s7",
      pageRef: "p. 154",
      prompt: "What did the Holm family install on their farm where sheep munch grass?",
      options: [
        "Solar panels",
        "A biomass furnace",
        "Canola fuel tanks",
        "An undersea cable"
      ],
      answerIndex: 0,
      explanation: "On p. 154: 'The Holm family installed solar panels on their farm. Today their sheep are munching grass while the panels soak up energy from the sun.'"
    },
    {
      id: "s8",
      pageRef: "p. 154",
      prompt: "How does Ingvar Jørgensen's biomass furnace heat his house and neighbors' houses?",
      options: [
        "By burning straw instead of oil",
        "By capturing lightning from winter storms",
        "By pumping hot water from under the sea",
        "By spinning bicycle wheels all night"
      ],
      answerIndex: 0,
      explanation: "On p. 154: 'Ingvar Jørgensen built a biomass furnace. It burns straw instead of oil, and now heats his house and his neighbors' houses, too.'"
    },
    {
      id: "s9",
      pageRef: "p. 154",
      prompt: "What does Erik Andersen make from his canola crop?",
      options: [
        "Tractor fuel oil",
        "Electric bicycle batteries",
        "Solar panel glass",
        "Wind turbine blades"
      ],
      answerIndex: 0,
      explanation: "On p. 154: 'Erik Andersen makes tractor fuel oil from his canola crop.'"
    },
    {
      id: "s10",
      pageRef: "p. 155",
      prompt: "How does a wind turbine make electric power?",
      options: [
        "Wind turns the blades, which spin a shaft and a generator.",
        "Wind pushes oil through pipes inside the tower.",
        "Sunlight heats the blades until they glow.",
        "The blades pull electricity up from under the ocean."
      ],
      answerIndex: 0,
      explanation: "On p. 155 ('Wind Energy'): 'When wind blows across a wind turbine's blade, the blade turns and causes the main shaft to spin a generator, which makes electric power.'"
    },
    {
      id: "s11",
      pageRef: "p. 156–157",
      prompt: "What is the 'Energy Academy' on Samsø?",
      options: [
        "A learning center where visitors from all over the world study clean energy",
        "A factory that builds tanker ships for oil",
        "A soccer stadium powered by diesel engines",
        "A grocery store that only sells potatoes and peas"
      ],
      answerIndex: 0,
      explanation: "On p. 156–157: The Energy Academy is a learning center directed by Søren Hermansen where kids and grownups from all over the world come to learn."
    },
    {
      id: "s12",
      pageRef: "p. 157",
      prompt: "By how much did Samsø reduce its carbon emissions in ten years—and what happens on very windy days?",
      options: [
        "Reduced by 140%, and they send extra electricity back through the sea cable!",
        "Reduced by 40%, and they still buy all electricity from the mainland.",
        "Reduced by 10%, and they closed all farms.",
        "Reduced by 100%, and they cut the undersea cable."
      ],
      answerIndex: 0,
      explanation: "On p. 157: Samsø reduced carbon emissions by 140 percent in just ten years and sends extra power back through the cable under the sea for other people in Denmark!"
    }
  ]
};
