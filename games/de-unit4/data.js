/**
 * DE Unit 4: Getting Together — Curated English-Only Dataset
 * Sources:
 *  - Teacher Wordwall #1: DE Unit 4 Getting Together Vocab (125642691) — 23 terms
 *  - Teacher Wordwall #2: DE Unit 4 Sentences (125647040) — 35 items
 * All prompts, clues, options, and explanations are 100% English.
 */

window.DE_UNIT4_DATA = {
  vocab: [
    // Family (5)
    { id: "v-parents", word: "parents", group: "family", pos: "noun (plural)", icon: "👨‍👩", definition: "Your mother and father.", tip: "Parents = mother + father (plural, so use 'They are...')." },
    { id: "v-grandparents", word: "grandparents", group: "family", pos: "noun (plural)", icon: "👴👵", definition: "The parents of your parents.", tip: "Grandparents = grandmother + grandfather." },
    { id: "v-aunt", word: "aunt", group: "family", pos: "noun", icon: "👩", definition: "The sister of your mum or dad.", tip: "Use 'she' for an aunt: She is her aunt." },
    { id: "v-uncle", word: "uncle", group: "family", pos: "noun", icon: "👨", definition: "The brother of your mum or dad.", tip: "Use 'he' for an uncle: He is his uncle." },
    { id: "v-cousin", word: "cousin", group: "family", pos: "noun", icon: "🧒", definition: "The child of your aunt or uncle.", tip: "Cousins are the children of your aunt and uncle." },

    // Tableware & Food (9)
    { id: "v-plate", word: "plate", group: "tableware", pos: "noun", icon: "🍽️", definition: "A flat dish used for serving food.", tip: "A plate is flat; a bowl is deep and round." },
    { id: "v-bowl", word: "bowl", group: "tableware", pos: "noun", icon: "🥣", definition: "A deep, round dish used for soup, rice, or noodles.", tip: "We eat soup and noodles from a deep round bowl." },
    { id: "v-cup", word: "cup", group: "tableware", pos: "noun", icon: "🥤", definition: "A small container used for holding drinks.", tip: "Whose cup is this? It's hers." },
    { id: "v-spoon", word: "spoon", group: "tableware", pos: "noun", icon: "🥄", definition: "A utensil with a small rounded bowl used for soup or cereal.", tip: "Use a spoon for soup or cereal." },
    { id: "v-fork", word: "fork", group: "tableware", pos: "noun", icon: "🍴", definition: "A utensil with prongs used for picking up food.", tip: "Pick up pasta or fruit with a fork." },
    { id: "v-knife", word: "knife", group: "tableware", pos: "noun", icon: "🔪", definition: "A sharp utensil used for cutting food.", tip: "Watch the silent 'k' in k-n-i-f-e!" },
    { id: "v-chopsticks", word: "chopsticks", group: "tableware", pos: "noun (plural)", icon: "🥢", definition: "A pair of thin sticks used together for eating food.", tip: "Always plural when talking about a pair: They are chopsticks." },
    { id: "v-noodles", word: "noodles", group: "noun (plural)", icon: "🍜", definition: "Long, thin strands of pasta or dough cooked in soup or sauce.", tip: "Noodles is plural: Whose noodles are these? They're mine." },
    { id: "v-noproblem", word: "no problem", group: "tableware", pos: "phrase", icon: "👌", definition: "A polite reply meaning 'it is okay' or 'you are welcome'.", tip: "When someone says 'Thanks!', you can reply 'No problem.'" },

    // Possessives (5)
    { id: "v-whose", word: "whose", group: "possessives", pos: "question word", icon: "❓", definition: "Question word used to ask who owns something.", tip: "Example: Whose plate is this? (Not 'Who's'!)" },
    { id: "v-mine", word: "mine", group: "possessives", pos: "possessive pronoun", icon: "🙋", definition: "Belonging to me (used without a noun after it).", tip: "Say 'The knife is mine' — never 'It is mine knife'!" },
    { id: "v-yours", word: "yours", group: "possessives", pos: "possessive pronoun", icon: "👉", definition: "Belonging to you (used without a noun after it).", tip: "Say 'The plate is yours' — never add a noun right after 'yours'." },
    { id: "v-his", word: "his", group: "possessives", pos: "possessive", icon: "👦", definition: "Belonging to him (can stand alone or before a noun).", tip: "'His' works both ways: 'This is his fork' AND 'The fork is his.'" },
    { id: "v-hers", word: "hers", group: "possessives", pos: "possessive pronoun", icon: "👧", definition: "Belonging to her (used without a noun after it).", tip: "Say 'It's hers' or 'The spoon is hers' — never 'hers spoon'!" },

    // Countries (4)
    { id: "v-japan", word: "Japan", group: "countries", pos: "country", icon: "🇯🇵", definition: "An island nation in East Asia.", tip: "Capital J! Flag: white with a red circle in the centre." },
    { id: "v-mexico", word: "Mexico", group: "countries", pos: "country", icon: "🇲🇽", definition: "A country located south of the United States.", tip: "Capital M! Flag: green, white, and red vertical stripes." },
    { id: "v-russia", word: "Russia", group: "countries", pos: "country", icon: "🇷🇺", definition: "The largest country in the world by area.", tip: "Capital R! Flag: white, blue, and red horizontal stripes." },
    { id: "v-turkiye", word: "Turkiye", group: "countries", pos: "country", icon: "🇹🇷", definition: "A country bridging Europe and Asia.", tip: "Capital T! Flag: red with a white crescent moon and star." }
  ],

  sentences: [
    // Family Tree — Girl's tree (Me = Girl)
    {
      id: "s-1",
      category: "family",
      visualType: "familyTree",
      treeOwner: "girl",
      highlight: "grandparents",
      prompt: "Look at the girl's family tree. Who are they?",
      options: ["They're her grandparents.", "They're her parents.", "They're her cousins."],
      answerIndex: 0,
      explain: "The highlighted couple at the top are the parents of her parents, so they're her grandparents."
    },
    {
      id: "s-2",
      category: "family",
      visualType: "familyTree",
      treeOwner: "girl",
      highlight: "parents",
      prompt: "Look at the girl's family tree. Who are they?",
      options: ["They're her grandparents.", "They're her parents.", "They're her cousins."],
      answerIndex: 1,
      explain: "The couple directly above 'Me (Girl)' are her mother and father — her parents."
    },
    {
      id: "s-3",
      category: "family",
      visualType: "familyTree",
      treeOwner: "girl",
      highlight: "uncle",
      prompt: "Look at the girl's family tree. Who is he?",
      options: ["He is her aunt.", "He is her cousin.", "He is her uncle."],
      answerIndex: 2,
      explain: "He is her parent's brother, so he is her uncle."
    },
    {
      id: "s-4",
      category: "family",
      visualType: "familyTree",
      treeOwner: "girl",
      highlight: "aunt",
      prompt: "Look at the girl's family tree. Who is she?",
      options: ["She is her aunt.", "She is her parent.", "She is her uncle."],
      answerIndex: 0,
      explain: "She is married to her uncle (or is her parent's sister), so she is her aunt."
    },
    {
      id: "s-5",
      category: "family",
      visualType: "familyTree",
      treeOwner: "girl",
      highlight: "cousins",
      prompt: "Look at the girl's family tree. Who are they?",
      options: ["They are her parents.", "They are her uncle and aunt.", "They are her cousins."],
      answerIndex: 2,
      explain: "The children of her aunt and uncle are her cousins."
    },
    // Family Tree — Boy's tree (Me = Boy)
    {
      id: "s-6",
      category: "family",
      visualType: "familyTree",
      treeOwner: "boy",
      highlight: "grandparents",
      prompt: "Look at the boy's family tree. Who are they?",
      options: ["They're his parents.", "They're his grandparents.", "They're his cousins."],
      answerIndex: 1,
      explain: "For the boy ('his'), the couple at the top are his grandparents."
    },
    {
      id: "s-7",
      category: "family",
      visualType: "familyTree",
      treeOwner: "boy",
      highlight: "sister",
      prompt: "Look at the boy's family tree. Who is she?",
      options: ["She is his cousin.", "She is his parent.", "She is his sister."],
      answerIndex: 2,
      explain: "She has the same parents as the boy, so she is his sister."
    },
    {
      id: "s-8",
      category: "family",
      visualType: "familyTree",
      treeOwner: "boy",
      highlight: "uncle",
      prompt: "Look at the boy's family tree. Who is he?",
      options: ["He is his aunt.", "He is his cousin.", "He is his uncle."],
      answerIndex: 2,
      explain: "He is the boy's parent's brother — he is his uncle."
    },
    {
      id: "s-9",
      category: "family",
      visualType: "familyTree",
      treeOwner: "boy",
      highlight: "aunt",
      prompt: "Look at the boy's family tree. Who is she?",
      options: ["She is his aunt.", "She is his cousin.", "She is his uncle."],
      answerIndex: 0,
      explain: "She is the boy's aunt."
    },

    // Tableware & Ownership (Whose ... is this / are these?)
    {
      id: "s-10",
      category: "objects",
      visualType: "ownerItem",
      ownerIcon: "👦",
      ownerLabel: "Boy (He)",
      itemIcon: "🍴",
      itemName: "fork",
      prompt: "Whose fork is this?",
      options: ["It's his.", "It's hers.", "It's theirs."],
      answerIndex: 0,
      explain: "The fork belongs to the boy, so say 'It's his.' or 'The fork is his.'"
    },
    {
      id: "s-11",
      category: "objects",
      visualType: "ownerItem",
      ownerIcon: "👧",
      ownerLabel: "Girl (She)",
      itemIcon: "🍽️",
      itemName: "plate",
      prompt: "Whose plate is this?",
      options: ["It's his.", "It's hers.", "It's mine."],
      answerIndex: 1,
      explain: "The plate belongs to the girl, so say 'It's hers.' (not 'hers plate')."
    },
    {
      id: "s-12",
      category: "objects",
      visualType: "ownerItem",
      ownerIcon: "👨",
      ownerLabel: "Man (He)",
      itemIcon: "🥣",
      itemName: "bowl",
      prompt: "Whose bowl is this?",
      options: ["It's hers.", "It's yours.", "It's his."],
      answerIndex: 2,
      explain: "The bowl belongs to the man, so 'It's his.' is correct."
    },
    {
      id: "s-13",
      category: "objects",
      visualType: "ownerItem",
      ownerIcon: "👩",
      ownerLabel: "Woman (She)",
      itemIcon: "🥤",
      itemName: "cup",
      prompt: "Whose cup is this?",
      options: ["The cup is his.", "It's hers.", "It's hers cup."],
      answerIndex: 1,
      explain: "The cup belongs to the woman, so 'It's hers.' is correct. Never put a noun after 'hers'!"
    },
    {
      id: "s-14",
      category: "objects",
      visualType: "ownerItem",
      ownerIcon: "🙋",
      ownerLabel: "Me (I)",
      itemIcon: "🔪",
      itemName: "knife",
      prompt: "Whose knife is this?",
      options: ["It is hers knife.", "It is mine knife.", "The knife is mine."],
      answerIndex: 2,
      explain: "Use 'mine' without a noun after it: 'The knife is mine.'"
    },
    {
      id: "s-15",
      category: "objects",
      visualType: "ownerItem",
      ownerIcon: "👩",
      ownerLabel: "Girl (She)",
      itemIcon: "🥄",
      itemName: "spoon",
      prompt: "Whose spoon is this?",
      options: ["It's her spoon.", "It's hers spoon.", "The spoon is his."],
      answerIndex: 0,
      explain: "When the noun 'spoon' comes after it, use 'her': 'It's her spoon.'"
    },
    {
      id: "s-16",
      category: "objects",
      visualType: "ownerItem",
      ownerIcon: "👉",
      ownerLabel: "You",
      itemIcon: "🍽️",
      itemName: "plate",
      prompt: "Whose plate is this?",
      options: ["The plate is yours.", "The plate is your.", "This is yours plate."],
      answerIndex: 0,
      explain: "At the end of a sentence with no noun after it, use 'yours': 'The plate is yours.'"
    },
    {
      id: "s-17",
      category: "objects",
      visualType: "ownerItem",
      ownerIcon: "🙋",
      ownerLabel: "Me (I)",
      itemIcon: "🍜",
      itemName: "noodles",
      prompt: "Whose noodles are these?",
      options: ["They're my.", "They're her.", "They're mine."],
      answerIndex: 2,
      explain: "Use the possessive pronoun 'mine' at the end: 'They're mine.'"
    },

    // Everyday Expressions
    {
      id: "s-18",
      category: "objects",
      visualType: "iconPrompt",
      heroIcon: "🥢",
      prompt: "What are these?",
      options: ["They're are chopsticks.", "They are chopsticks.", "They are chopstick."],
      answerIndex: 1,
      explain: "Use 'They are' (not 'They're are') and plural 'chopsticks'."
    },
    {
      id: "s-19",
      category: "objects",
      visualType: "iconPrompt",
      heroIcon: "💻",
      prompt: "How do you use a computer?",
      options: ["This like.", "Like these.", "Like this."],
      answerIndex: 2,
      explain: "To demonstrate one action, say 'Like this.'"
    },
    {
      id: "s-20",
      category: "objects",
      visualType: "iconPrompt",
      heroIcon: "🤝",
      prompt: "This is fun! Thanks, Mike.",
      options: ["No problem.", "You, too.", "Thanks you."],
      answerIndex: 0,
      explain: "'No problem.' is the natural polite response to 'Thanks!'"
    },

    // Countries & Flags
    {
      id: "s-21",
      category: "flags",
      visualType: "flag",
      country: "mexico",
      speakers: "👧👧 (We)",
      prompt: "Look at the flag. What do the two girls say?",
      options: ["We're from Japan.", "We're from Russia.", "We're from Turkiye.", "We're from Mexico."],
      answerIndex: 3,
      explain: "Green, white, and red vertical stripes with the eagle emblem is the flag of Mexico."
    },
    {
      id: "s-22",
      category: "flags",
      visualType: "flag",
      country: "turkiye",
      speakers: "👦👧 (We)",
      prompt: "Look at the flag. What do they say?",
      options: ["We're from Turkiye.", "We're from Russia.", "We're from Japan.", "We're from Mexico."],
      answerIndex: 0,
      explain: "A red flag with a white crescent moon and star is the flag of Turkiye."
    },
    {
      id: "s-23",
      category: "flags",
      visualType: "flag",
      country: "russia",
      speakers: "👦👦 (We)",
      prompt: "Look at the flag. What do the two boys say?",
      options: ["We're from Japan.", "We're from Russia.", "We're from Turkiye.", "We're from Mexico."],
      answerIndex: 1,
      explain: "White, blue, and red horizontal stripes is the flag of Russia."
    },
    {
      id: "s-24",
      category: "flags",
      visualType: "flag",
      country: "japan",
      speakers: "👧👦 (We)",
      prompt: "Look at the flag. What do they say?",
      options: ["We're from Turkiye.", "We're from Russia.", "We're from Japan.", "We're from Mexico."],
      answerIndex: 2,
      explain: "A white flag with a red circle in the middle is the flag of Japan."
    }
  ],

  grammar: [
    {
      id: "g-1",
      prompt: "They're from Turkiye. Choose the correct sentence.",
      options: ["This is their flag.", "This is theirs flag.", "This is our flag.", "This is ours flag."],
      answerIndex: 0,
      explain: "Before the noun 'flag', use the possessive adjective 'their' (never 'theirs flag'). Because the sentence says 'They're', use 'their'."
    },
    {
      id: "g-2",
      prompt: "They're from Japan. Choose the correct sentence.",
      options: ["This is your flag.", "This is theirs flag.", "This is our flag.", "This is their flag."],
      answerIndex: 3,
      explain: "'They're' matches 'their' + noun ('This is their flag.')."
    },
    {
      id: "g-3",
      prompt: "We're from Mexico. Choose the correct sentence.",
      options: ["This is their flag.", "This is theirs flag.", "This is our flag.", "This is ours flag."],
      answerIndex: 2,
      explain: "'We're' matches 'our' before the noun 'flag' ('This is our flag.'). Never say 'ours flag'!"
    },
    {
      id: "g-4",
      prompt: "We're from Russia. Choose the correct sentence.",
      options: ["The flag is theirs.", "The flag is their.", "The flag is ours.", "The flag is our."],
      answerIndex: 2,
      explain: "When there is NO noun after it, use 'ours' ('The flag is ours.')."
    },
    {
      id: "g-5",
      prompt: "They're from Japan. Choose the correct sentence.",
      options: ["The flag is their.", "The flag is theirs.", "The flag is ours.", "The flag is our."],
      answerIndex: 1,
      explain: "When there is NO noun at the end, 'They're' matches 'theirs': 'The flag is theirs.'"
    },
    {
      id: "g-6",
      prompt: "Whose cup is this? (It belongs to the boy.) Choose the BEST sentence.",
      options: ["This is hes cup.", "It's is his.", "The cup is his.", "The cup is him."],
      answerIndex: 2,
      explain: "'hes' and 'It's is' are spelling/grammar mistakes. 'The cup is his.' is clean and correct."
    },
    {
      id: "g-7",
      prompt: "Whose spoon is this? (It belongs to the girl.) Which TWO sentences are BOTH correct?",
      options: [
        "It's her spoon. / The spoon is hers.",
        "It's hers spoon. / The spoon is her.",
        "It's she spoon. / The spoon is hers."
      ],
      answerIndex: 0,
      explain: "Rule: 'her' + noun ('her spoon'), OR 'hers' alone ('The spoon is hers.')."
    },
    {
      id: "g-8",
      prompt: "Whose fork is this? (It belongs to me.) Choose the ONLY correct sentence.",
      options: ["This is mine fork.", "It is my.", "This is my fork."],
      answerIndex: 2,
      explain: "Use 'my' before a noun ('This is my fork.'), or 'mine' alone ('This fork is mine.')."
    }
  ]
};
