/**
 * Grade 3 IS Chapter 6: Friction & Gravity Learning Suite (English-only prompts, clues & explanations)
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
      pos: "noun",
      icon: "💪",
      definition: "A push or a pull that can move something.",
      example: "We measure force in the standard unit Newton (N).",
      tip: "Both a push and a pull are forces, and the standard unit is Newton (N)."
    },
    {
      id: "v-forcemeter",
      word: "forcemeter",
      pos: "noun",
      icon: "📏",
      definition: "A tool with a spring and a hook used to measure pushes or pulls.",
      example: "Pull the forcemeter gently to read the measurement in Newtons.",
      tip: "Always PULL a forcemeter to measure force — never push it!"
    },
    {
      id: "v-spring",
      word: "spring",
      pos: "noun",
      icon: "🌀",
      definition: "A stretchy metal coil that can pull back after you stretch it.",
      example: "The spring stretches longer when you attach a heavier object.",
      tip: "A forcemeter has three main parts: a spring, scales, and a hook."
    },
    {
      id: "v-scales",
      word: "scales",
      pos: "noun (plural)",
      icon: "🔢",
      definition: "The lines and numbers on a measuring tool that show how much force is used.",
      example: "Read the scales carefully to see how many Newtons are used.",
      tip: "Remember the plural spelling s-c-a-l-e-s! It shows Newton (N) and kg markings."
    },
    {
      id: "v-friction",
      word: "friction",
      pos: "noun",
      icon: "🛑",
      definition: "A force that opposes movement between two surfaces.",
      example: "Friction always acts in the opposite direction of motion.",
      tip: "Key rule: Friction always acts in the opposite direction of movement!"
    },
    {
      id: "v-gravity",
      word: "gravity",
      pos: "noun",
      icon: "🌍",
      definition: "A force that pulls all objects towards the centre of the Earth.",
      example: "Gravity makes water flow downwards and keeps satellites in orbit.",
      tip: "Watch out: Gravity is a PULLING force, never a pushing force!"
    },
    {
      id: "v-surface",
      word: "surface",
      pos: "noun",
      icon: "🪵",
      definition: "The outside or top part of something.",
      example: "Different surfaces create different amounts of friction.",
      tip: "In a fair test, the type of surface is the variable you change."
    },
    {
      id: "v-rough",
      word: "rough",
      pos: "adjective",
      icon: "🪨",
      definition: "Not smooth; it feels bumpy or uneven.",
      example: "Sandpaper is rough, so it creates more friction.",
      tip: "Rough surfaces create MORE friction, so objects move a shorter distance and need more force."
    },
    {
      id: "v-smooth",
      word: "smooth",
      pos: "adjective",
      icon: "🧊",
      definition: "Even and flat to touch.",
      example: "A plastic sheet is smooth, so objects move farther and faster on it.",
      tip: "Big trap: Smooth surfaces have LESS friction, NOT zero friction!"
    },
    {
      id: "v-grooves",
      word: "grooves",
      pos: "noun (plural)",
      icon: "🛞",
      definition: "Small lines or cuts on a surface that help things grip.",
      example: "Car tyres and shoe soles have grooves to increase friction.",
      tip: "Spelling check: g-r-o-o-v-e-s (double o). Grooves increase friction to prevent slipping."
    },
    {
      id: "v-grip",
      word: "grip",
      pos: "verb / noun",
      icon: "✊",
      definition: "To hold something tightly or to stop it from slipping.",
      example: "Friction helps our hands grip a pencil or cup without dropping it.",
      tip: "Holding a pencil or a cup without slipping depends on friction and grip."
    },
    {
      id: "v-soles",
      word: "soles",
      pos: "noun (plural)",
      icon: "👟",
      definition: "The bottom part of a shoe that touches the ground.",
      example: "Wearing shoes with worn-out soles is dangerous because you can slip.",
      tip: "Worn-out soles have less friction, which makes it easy to slip and fall."
    }
  ],

  vsGravity: [
    {
      id: "vg-pen",
      text: "Holding a pen to write",
      icon: "✏️",
      answer: "friction",
      isTrap: true,
      explain: "Your fingers rely on friction against the pen so it stays in your hand and writes cleanly instead of slipping."
    },
    {
      id: "vg-cup",
      text: "Holding a cup without dropping it",
      icon: "🥤",
      answer: "friction",
      isTrap: true,
      explain: "Friction between your hand and the cup gives you grip so the cup does not slide out of your fingers."
    },
    {
      id: "vg-apple",
      text: "An apple falling from a tree",
      icon: "🍎",
      answer: "gravity",
      isTrap: false,
      explain: "Earth pulls all objects downward towards its centre. That pulling force is gravity."
    },
    {
      id: "vg-water",
      text: "Pouring water into a glass (water flows downwards)",
      icon: "💧",
      answer: "gravity",
      isTrap: false,
      explain: "Water in a waterfall or poured from a bottle always flows downwards because of gravity."
    },
    {
      id: "vg-brakes",
      text: "Bicycle brakes slowing down the wheel",
      icon: "🚲",
      answer: "friction",
      isTrap: false,
      explain: "Bicycle brakes press against the wheel rim to create friction, which slows down and stops the bike."
    },
    {
      id: "vg-satellite",
      text: "Keeping satellites in orbit around Earth",
      icon: "🛰️",
      answer: "gravity",
      isTrap: false,
      explain: "Earth's gravity pulls on satellites to keep them moving in orbit around Earth."
    },
    {
      id: "vg-ball-up",
      text: "A shuttlecock or ball thrown upwards falls back down",
      icon: "🏸",
      answer: "gravity",
      isTrap: false,
      explain: "Anything thrown upwards always falls back down to the ground because gravity pulls it towards Earth."
    },
    {
      id: "vg-box",
      text: "Feeling resistance when pushing a heavy box on the floor",
      icon: "📦",
      answer: "friction",
      isTrap: false,
      explain: "When the box rubs against the floor, friction acts in the opposite direction and makes it harder to push."
    },
    {
      id: "vg-match",
      text: "Lighting a match by striking it on the box",
      icon: "🔥",
      answer: "friction",
      isTrap: false,
      explain: "Rubbing the match head against the rough strip creates friction and heat that ignites the match."
    },
    {
      id: "vg-stairs",
      text: "Walking down stairs towards the ground",
      icon: "🪜",
      answer: "gravity",
      isTrap: false,
      explain: "We can walk down stairs because gravity pulls us downwards towards the Earth."
    },
    {
      id: "vg-walk",
      text: "Shoes gripping the ground so you walk without slipping",
      icon: "👟",
      answer: "friction",
      isTrap: false,
      explain: "Friction between the soles of your shoes and the ground lets you push off and walk safely."
    },
    {
      id: "vg-rubhands",
      text: "Rubbing your hands together to keep warm",
      icon: "🤲",
      answer: "friction",
      isTrap: false,
      explain: "Friction between your rubbing hands creates heat to keep you warm."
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
      explain: "Both holding a pen to write (A) and braking a vehicle (B) use friction. Always read all three options before choosing!"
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
      explain: "Only A is caused by gravity. Worn-out shoe soles (B) are caused by friction, so do not pick C!"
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
      explain: "Smooth surfaces create less friction (B), which lets objects move farther and faster (A). Both A and B are true!"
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
      explain: "Watch out! Smooth surfaces still have some friction — just LESS friction (A), not zero friction at all (B is false)."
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
      explain: "Preventing car skidding (A) and helping shoes grip the ground (B) are both ways friction helps us outdoors."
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
      explain: "You pull the block with a forcemeter (A) and read the standard unit in Newtons, N (B). Both A and B are correct!"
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
      explain: "Spilt water makes the floor smooth, so there is less friction between her shoes and the floor (B)."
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
      explain: "Having almost no gravity weakens muscles, bones, and the heart (A), so astronauts wear a gravity suit (B) to stay healthy."
    }
  ],

  helpfulItems: [
    {
      id: "h-wearsout",
      text: "wears out shoes",
      icon: "🥾",
      answer: "not_helpful",
      isTrap: true,
      explain: "\"Wear out\" means damaged or rubbed smooth from use. Worn-out soles reduce friction and make people slip, so friction is NOT helpful here!"
    },
    {
      id: "h-grooves",
      text: "grooves prevent slipping",
      icon: "🛞",
      answer: "helpful",
      isTrap: false,
      explain: "Grooves on tyres and shoe soles increase friction to keep us safe and prevent slipping. That is helpful!"
    },
    {
      id: "h-pencils",
      text: "holding pencils",
      icon: "✏️",
      answer: "helpful",
      isTrap: false,
      explain: "Friction helps our fingers grip pencils so we can write without the pencil sliding away."
    },
    {
      id: "h-cup",
      text: "holding a cup",
      icon: "☕",
      answer: "helpful",
      isTrap: false,
      explain: "Without friction between your hand and the cup, the cup would slip and drop!"
    },
    {
      id: "h-cars",
      text: "cars move without skidding",
      icon: "🚗",
      answer: "helpful",
      isTrap: false,
      explain: "Friction between car tyres and the road keeps cars moving safely without skidding."
    },
    {
      id: "h-walking",
      text: "walking without slipping",
      icon: "🚶",
      answer: "helpful",
      isTrap: false,
      explain: "Friction between your shoe soles and the ground helps you walk steadily without slipping."
    },
    {
      id: "h-brakes",
      text: "brakes on cars or bicycles",
      icon: "🚲",
      answer: "helpful",
      isTrap: false,
      explain: "Cars and bicycles have brakes that use friction to slow down and stop safely."
    },
    {
      id: "h-skiing",
      text: "makes skiing slower",
      icon: "⛷️",
      answer: "not_helpful",
      isTrap: false,
      explain: "Friction between the skis and the snow slows skiers down when they want to glide fast."
    },
    {
      id: "h-boxes",
      text: "pushing boxes across the room",
      icon: "📦",
      answer: "not_helpful",
      isTrap: false,
      explain: "Friction resists motion and makes it much harder to push heavy boxes across the floor."
    },
    {
      id: "h-board",
      text: "writing on the board",
      icon: "🧑‍🏫",
      answer: "helpful",
      isTrap: false,
      explain: "Friction between the chalk or marker and the board lets letters appear clearly."
    },
    {
      id: "h-match",
      text: "lighting a match",
      icon: "🔥",
      answer: "helpful",
      isTrap: false,
      explain: "Friction creates the heat needed to ignite a match when you strike it."
    },
    {
      id: "h-slide",
      text: "slowing you down on a slide",
      icon: "🛝",
      answer: "not_helpful",
      isTrap: false,
      explain: "Too much friction between your clothes and the slide slows you down and stops you from sliding smoothly."
    }
  ],

  labSurfaces: [
    {
      id: "plastic",
      name: "Plastic Sheet",
      label: "Plastic Sheet (Smooth)",
      frictionLevel: "Lowest Friction",
      carDistancePct: 92,
      carDurationMs: 900,
      forcePer100g: 2,
      pattern: "linear-gradient(90deg, #bae6fd, #e0f2fe)",
      note: "A plastic sheet is smooth, so it creates less friction. The car moves farther and faster, and less force (N) is needed!"
    },
    {
      id: "wood",
      name: "Wood Plank",
      label: "Wood Plank (Slightly Rough)",
      frictionLevel: "Low–Medium Friction",
      carDistancePct: 72,
      carDurationMs: 1150,
      forcePer100g: 4,
      pattern: "repeating-linear-gradient(90deg, #fde68a 0 18px, #fcd34d 18px 20px)",
      note: "Wood has slightly more texture than plastic, creating a little more friction."
    },
    {
      id: "carpet",
      name: "Carpet",
      label: "Carpet (Rough)",
      frictionLevel: "High Friction",
      carDistancePct: 45,
      carDurationMs: 1450,
      forcePer100g: 7,
      pattern: "radial-gradient(#c4b5fd 1.5px, #ede9fe 1.5px)",
      note: "Carpet is rough and uneven, creating high friction that slows the car down quickly."
    },
    {
      id: "sandpaper",
      name: "Sandpaper",
      label: "Sandpaper (Very Rough)",
      frictionLevel: "Most Friction",
      carDistancePct: 24,
      carDurationMs: 1700,
      forcePer100g: 10,
      pattern: "radial-gradient(#78350f 1.5px, #d97706 1.5px)",
      note: "Sandpaper is very rough, so it creates the most friction! The car moves a shorter distance and needs the most Newtons (N) to pull."
    }
  ]
};
