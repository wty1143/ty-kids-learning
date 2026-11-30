/**
 * Grade 3 IS Chapter 6: Friction & Gravity Learning Suite
 * Sources:
 *  - Yuteh G3 IS CoursePack (pp. 30–36) & Textbook "IS_Gravity" (pp. 87–107)
 *  - Tyson's Graded Quiz "IS-Ch6-Quiz.pdf" (43/50 — targeted error reinforcement)
 *  - Teacher Wordwall #1: CH6 Forces and Friction (122910521) — 12 core terms
 *  - Teacher Wordwall #2: Friction VS Gravity (124309250) — fixed duplicate bug with real Friction vs Gravity battles
 *  - Teacher Wordwall #3: Friction is helpful or not (124117586) — 9 sorting items + extensions
 */

window.FRICTION_GRAVITY_DATA = {
  vocab: [
    {
      id: "v-force",
      word: "force",
      zh: "力（推力或拉力）",
      icon: "💪",
      definition: "A push or a pull that can move something.",
      example: "We measure force in the standard unit Newton (N).",
      tip: "口訣：推 (push) 和拉 (pull) 都是 force，標準單位是 Newton (N)！"
    },
    {
      id: "v-forcemeter",
      word: "forcemeter",
      zh: "測力計（彈簧秤）",
      icon: "📏",
      definition: "A tool used to measure force.",
      example: "Pull the forcemeter gently to measure the force in Newtons.",
      tip: "大陷阱：測力計只能用 PULL（拉），絕對不能用 push（推）！"
    },
    {
      id: "v-spring",
      word: "spring",
      zh: "彈簧（測力計內）",
      icon: "🌀",
      definition: "A stretchy metal coil that can pull back after you stretch it.",
      example: "The spring stretches longer when you attach a heavier object.",
      tip: "構造三寶之一：spring（彈簧）、scales（刻度）、hook（掛鉤）。"
    },
    {
      id: "v-scales",
      word: "scales",
      zh: "刻度（測力計上的線與數字）",
      icon: "🔢",
      definition: "The lines and numbers on a force meter that help us measure force.",
      example: "Read the scales carefully to see how many Newtons are used.",
      tip: "注意複數拼字 s-c-a-l-e-s，上面有 Newton (N) 與 kg 兩種刻度。"
    },
    {
      id: "v-friction",
      word: "friction",
      zh: "摩擦力",
      icon: "🛑",
      definition: "A force that opposes movement between two surfaces.",
      example: "Friction always acts in the opposite direction of motion.",
      tip: "核心口訣：摩擦力永遠往「反方向 (opposite direction)」阻礙移動！"
    },
    {
      id: "v-gravity",
      word: "gravity",
      zh: "重力／地心引力",
      icon: "🌍",
      definition: "A force that pulls all objects towards the centre of the Earth.",
      example: "Gravity makes water flow downwards and keeps satellites in orbit.",
      tip: "大陷阱：Gravity 是 PULLING force（拉力），不是 pushing force！"
    },
    {
      id: "v-surface",
      word: "surface",
      zh: "表面",
      icon: "🪵",
      definition: "The outside or top part of something.",
      example: "Different surfaces create different amounts of friction.",
      tip: "公平測試中，我們改變的變因就是 type of surface（表面材質）。"
    },
    {
      id: "v-rough",
      word: "rough",
      zh: "粗糙的",
      icon: "🪨",
      definition: "Not smooth; it feels bumpy or uneven.",
      example: "Sandpaper is rough, so it creates more friction.",
      tip: "Rough = 凹凸不平 = 更多摩擦力 (more friction) = 滾得較短、需較多力。"
    },
    {
      id: "v-smooth",
      word: "smooth",
      zh: "光滑的",
      icon: "🧊",
      definition: "Even and flat to touch.",
      example: "A plastic sheet is smooth, so objects move farther and faster on it.",
      tip: "大魔王陷阱：Smooth 只是 less friction（摩擦力較小），絕對不是 0 摩擦力！"
    },
    {
      id: "v-grooves",
      word: "grooves",
      zh: "紋路／溝槽",
      icon: "🛞",
      definition: "Small lines or cuts on a surface that help things grip.",
      example: "Car tyres and shoe soles have grooves to increase friction.",
      tip: "拼字提醒：g-r-o-o-v-e-s（兩個 o），用來防滑 prevent slipping！"
    },
    {
      id: "v-grip",
      word: "grip",
      zh: "抓緊／抓地力",
      icon: "✊",
      definition: "To hold something tightly or to stop it from slipping.",
      example: "Friction helps our hands grip a pencil or cup without dropping it.",
      tip: "手握筆寫字不會滑掉，靠的就是手指與筆之間的 friction & grip！"
    },
    {
      id: "v-soles",
      word: "soles",
      zh: "鞋底",
      icon: "👟",
      definition: "The bottom part of a shoe that touches the ground.",
      example: "Wearing shoes with worn-out soles is dangerous because you can slip.",
      tip: "区分：soles（鞋底）磨平 worn-out soles 會讓摩擦力變小，容易跌倒。"
    }
  ],

  vsGravity: [
    {
      id: "vg-pen",
      text: "Holding a pen to write",
      zh: "握筆寫字",
      icon: "✏️",
      answer: "friction",
      isTrap: true,
      explain: "上次考卷大陷阱！手指必須靠「摩擦力 (Friction)」才能握穩筆桿、筆尖也能在紙上寫字；沒有摩擦力的話筆會直接滑掉！"
    },
    {
      id: "vg-cup",
      text: "Holding a cup without dropping it",
      zh: "手拿水杯不掉落",
      icon: "🥤",
      answer: "friction",
      isTrap: true,
      explain: "跟握筆一樣！手掌與杯身之間的「摩擦力 (Friction)」幫我們抓緊杯子。"
    },
    {
      id: "vg-apple",
      text: "An apple falling from a tree",
      zh: "蘋果從樹上掉下來",
      icon: "🍎",
      answer: "gravity",
      isTrap: false,
      explain: "地球把所有物體往下拉向地心，這就是「地心引力 (Gravity)」。"
    },
    {
      id: "vg-water",
      text: "Pouring water into a glass (water flows downwards)",
      zh: "倒水進杯子（水往下流）",
      icon: "💧",
      answer: "gravity",
      isTrap: false,
      explain: "瀑布與倒水永遠「往下流 (flows downwards)」，因為地球的 Gravity 往下拉。"
    },
    {
      id: "vg-brakes",
      text: "Bicycle brakes slowing down the wheel",
      zh: "腳踏車剎車讓輪子停下",
      icon: "🚲",
      answer: "friction",
      isTrap: false,
      explain: "剎車皮緊緊夾住輪框產生大量「摩擦力 (Friction)」，讓車子減速停下。"
    },
    {
      id: "vg-satellite",
      text: "Keeping satellites in orbit around Earth",
      zh: "讓衛星保持在繞地球的軌道上",
      icon: "🛰️",
      answer: "gravity",
      isTrap: false,
      explain: "課本 p.36 重點！地球的 Gravity 拉住衛星，才不會飛走。"
    },
    {
      id: "vg-ball-up",
      text: "A shuttlecock or ball thrown upwards falls back down",
      zh: "往上丟的羽毛球或球落回地面",
      icon: "🏸",
      answer: "gravity",
      isTrap: false,
      explain: "不管丟得多高，Gravity 都會把物體拉回地面。"
    },
    {
      id: "vg-box",
      text: "Feeling resistance when pushing a heavy box on the floor",
      zh: "在地板推重箱子覺得卡卡的推不動",
      icon: "📦",
      answer: "friction",
      isTrap: false,
      explain: "箱子底部與地板互相摩擦，產生反方向的「摩擦力 (Friction)」阻礙移動。"
    },
    {
      id: "vg-match",
      text: "Lighting a match by striking it on the box",
      zh: "劃火柴摩擦生熱點火",
      icon: "🔥",
      answer: "friction",
      isTrap: false,
      explain: "火柴頭與砂紙面摩擦生熱，這是課本 p.33 的 Friction 經典例子！"
    },
    {
      id: "vg-stairs",
      text: "Walking down stairs towards the ground",
      zh: "沿著樓梯往下走",
      icon: "🪜",
      answer: "gravity",
      isTrap: false,
      explain: "課本 p.36 例子：We can walk down stairs because gravity pulls us down."
    },
    {
      id: "vg-walk",
      text: "Shoes gripping the ground so you walk without slipping",
      zh: "鞋底抓緊地面、走路不滑倒",
      icon: "👟",
      answer: "friction",
      isTrap: false,
      explain: "鞋底的紋路 (grooves) 與地面之間產生摩擦力，幫助我們穩穩走路。"
    },
    {
      id: "vg-rubhands",
      text: "Rubbing your hands together to keep warm",
      zh: "冬天搓手取暖",
      icon: "🤲",
      answer: "friction",
      isTrap: false,
      explain: "雙手互相摩擦產生熱能，這是課本 p.33 的 Friction 例子。"
    }
  ],

  carefulQuiz: [
    {
      id: "cq-1",
      q: "Which of the following uses the force of friction?",
      options: [
        "A. Holding a pen to write",
        "B. Cars and bicycles using brakes to slow down",
        "C. Both A and B"
      ],
      correctIndex: 2,
      explain: "上次考卷 Part A Q6 原題！握筆寫字 (A) 與剎車 (B) 都靠摩擦力，看到選項 B 對了別停，要檢查 C (Both A and B)！"
    },
    {
      id: "cq-2",
      q: "Which of the following happens because of gravity?",
      options: [
        "A. Water in a waterfall flows downwards",
        "B. Soles of shoes get worn out",
        "C. Both A and B"
      ],
      correctIndex: 0,
      explain: "反考測試！不能看到 Both A and B 就盲選 C！水往下流 (A) 是 Gravity，但磨損鞋底 (B) 是 Friction，所以這題只選 A！"
    },
    {
      id: "cq-3",
      q: "Which statement is TRUE about smooth surfaces?",
      options: [
        "A. Objects move farther and faster on smooth surfaces",
        "B. Smooth surfaces create less friction than rough surfaces",
        "C. Both A and B"
      ],
      correctIndex: 2,
      explain: "光滑表面摩擦力較小 (B)，所以物體移動較快較遠 (A)，兩者都對，選 C！"
    },
    {
      id: "cq-4",
      q: "Which statement is TRUE about smooth surfaces and friction?",
      options: [
        "A. Smooth surfaces have less friction",
        "B. Smooth surfaces have no friction at all",
        "C. Both A and B"
      ],
      correctIndex: 0,
      explain: "大魔王陷阱！光滑表面「不是零摩擦力 (no friction at all)」，只是比較小 (less friction)，所以 B 錯、只選 A！"
    },
    {
      id: "cq-5",
      q: "Why is friction helpful when we are outdoors?",
      options: [
        "A. It helps car tyres move without skidding",
        "B. It helps our shoes grip the ground when walking",
        "C. Both A and B"
      ],
      correctIndex: 2,
      explain: "汽車不打滑 (A) 與走路不滑倒 (B) 都是有益摩擦力，選 C (Both A and B)！"
    },
    {
      id: "cq-6",
      q: "How should you measure the force needed to move a wooden block?",
      options: [
        "A. Pull the block using a forcemeter",
        "B. Read the force in the unit Newton (N)",
        "C. Both A and B"
      ],
      correctIndex: 2,
      explain: "測力計必須用拉的 (Pull)，且讀數單位是牛頓 Newton (N)，A 與 B 都對，選 C！"
    },
    {
      id: "cq-7",
      q: "Why did Menaz slip and fall on a floor with spilt water?",
      options: [
        "A. The water made a rough surface with more friction",
        "B. The water made a smooth surface with less friction",
        "C. Both A and B"
      ],
      correctIndex: 1,
      explain: "水讓地板變光滑 (smooth)，摩擦力變小 (less friction) 才滑倒，只選 B！"
    },
    {
      id: "cq-8",
      q: "What happens in space where there is almost no gravity?",
      options: [
        "A. Astronauts can get weak muscles, bones, and heart",
        "B. Scientists designed a gravity suit to help astronauts stay healthy",
        "C. Both A and B"
      ],
      correctIndex: 2,
      explain: "課本 p.104 Tech Talk！太空無重力會讓身體變弱 (A)，因此需要穿重力衣 (B)，選 C (Both A and B)！"
    }
  ],

  helpfulItems: [
    {
      id: "h-wearsout",
      text: "wears out shoes",
      zh: "磨損鞋底",
      icon: "🥾",
      answer: "not_helpful",
      isTrap: true,
      explain: "上次考卷 Part C 錯題！注意「wear」是穿，但「wear OUT」是磨壞、磨損！鞋底磨平會讓人滑倒，所以是 Not helpful！"
    },
    {
      id: "h-grooves",
      text: "grooves prevent slipping",
      zh: "鞋底與輪胎紋路防止滑倒",
      icon: "🛞",
      answer: "helpful",
      isTrap: false,
      explain: "紋路 (grooves) 可以增加摩擦力，防止打滑跌倒，超 Helpful！"
    },
    {
      id: "h-pencils",
      text: "holding pencils",
      zh: "握住鉛筆寫字",
      icon: "✏️",
      answer: "helpful",
      isTrap: false,
      explain: "摩擦力讓我們的手指抓緊鉛筆、順利寫字，是 Helpful！"
    },
    {
      id: "h-cup",
      text: "holding a cup",
      zh: "拿穩水杯",
      icon: "☕",
      answer: "helpful",
      isTrap: false,
      explain: "沒有摩擦力，杯子會從手心滑落摔破，所以這是 Helpful！"
    },
    {
      id: "h-cars",
      text: "cars move without skidding",
      zh: "汽車行駛不打滑",
      icon: "🚗",
      answer: "helpful",
      isTrap: false,
      explain: "輪胎與路面的摩擦力讓車子抓緊地面不會打滑，Helpful！"
    },
    {
      id: "h-walking",
      text: "walking without slipping",
      zh: "走路不會滑倒",
      icon: "🚶",
      answer: "helpful",
      isTrap: false,
      explain: "走路每一步都需要鞋底與地面之間的摩擦力才能往前推，Helpful！"
    },
    {
      id: "h-brakes",
      text: "brakes on cars or bicycles",
      zh: "汽車或腳踏車的剎車",
      icon: "🚲",
      answer: "helpful",
      isTrap: false,
      explain: "剎車靠摩擦力幫車子減速停下來保護安全，Helpful！"
    },
    {
      id: "h-skiing",
      text: "makes skiing slower",
      zh: "讓滑雪速度變慢",
      icon: "⛷️",
      answer: "not_helpful",
      isTrap: false,
      explain: "滑雪時我們想滑快一點，雪板和雪之間的摩擦力會阻礙滑行，所以是 Not helpful。"
    },
    {
      id: "h-boxes",
      text: "pushing boxes across the room",
      zh: "在房間推動重箱子（越推越費力）",
      icon: "📦",
      answer: "not_helpful",
      isTrap: false,
      explain: "摩擦力會阻礙我們推動地板上的重箱子，讓工作變費力，所以是 Not helpful。"
    },
    {
      id: "h-board",
      text: "writing on the board",
      zh: "用粉筆／白板筆在黑板上寫字",
      icon: "🧑‍🏫",
      answer: "helpful",
      isTrap: false,
      explain: "原卷 Part C 考題！筆尖與板面需要摩擦力才能留下字跡，Helpful！"
    },
    {
      id: "h-match",
      text: "lighting a match",
      zh: "劃火柴生火",
      icon: "🔥",
      answer: "helpful",
      isTrap: false,
      explain: "課本 p.33：摩擦生熱幫我們點燃火柴，Helpful！"
    },
    {
      id: "h-slide",
      text: "slowing you down on a slide",
      zh: "溜滑梯時摩擦力把你卡住變慢",
      icon: "🛝",
      answer: "not_helpful",
      isTrap: false,
      explain: "衣服和滑梯之間的摩擦力太強時會卡住溜不順，屬於 Not helpful。"
    }
  ],

  labSurfaces: [
    {
      id: "plastic",
      name: "Plastic Sheet",
      zh: "塑膠片 (Smooth)",
      texture: "Smooth",
      frictionLevel: "Lowest Friction",
      carDistancePct: 92,
      carDurationMs: 900,
      forcePer100g: 2,
      color: "#38bdf8",
      pattern: "linear-gradient(90deg, #bae6fd, #e0f2fe)",
      note: "塑膠片非常光滑，摩擦力最小，小車滾得最快最遠，拉動時只需要最小的力 (N)！"
    },
    {
      id: "wood",
      name: "Wood Plank",
      zh: "木板 (Medium-Smooth)",
      texture: "Slightly Rough",
      frictionLevel: "Low-Medium Friction",
      carDistancePct: 72,
      carDurationMs: 1150,
      forcePer100g: 4,
      color: "#d97706",
      pattern: "repeating-linear-gradient(90deg, #fde68a 0 18px, #fcd34d 18px 20px)",
      note: "木板有一點點紋路，摩擦力比塑膠片大一些。"
    },
    {
      id: "carpet",
      name: "Carpet",
      zh: "地毯 (Rough)",
      texture: "Rough",
      frictionLevel: "High Friction",
      carDistancePct: 45,
      carDurationMs: 1450,
      forcePer100g: 7,
      color: "#8b5cf6",
      pattern: "radial-gradient(#c4b5fd 1.5px, #ede9fe 1.5px)",
      note: "地毯毛茸茸、凹凸不平，會產生很大的摩擦力讓車子很快減速。"
    },
    {
      id: "sandpaper",
      name: "Sandpaper",
      zh: "砂紙 (Very Rough)",
      texture: "Very Rough",
      frictionLevel: "Most Friction",
      carDistancePct: 24,
      carDurationMs: 1700,
      forcePer100g: 10,
      color: "#b45309",
      pattern: "radial-gradient(#78350f 1.5px, #d97706 1.5px)",
      note: "砂紙表面最粗糙！摩擦力最大，小車滾最短的距離就停下來，測力計拉動也需要最多牛頓 (N)！"
    }
  ]
};
