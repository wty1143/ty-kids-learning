(() => {
  "use strict";

  const DATA = window.ENERGY_ISLAND_DATA;
  if (!DATA) return;

  const STORAGE_KEY = "ty_energy_island_state_v1";

  const SUBMODES = {
    vocab: [
      { id: "match", label: "🎯 定義配對" },
      { id: "cloze", label: "📝 課文克漏字" },
      { id: "spell", label: "⌨️ 單字拼寫" },
      { id: "study", label: "📖 單字圖鑑" }
    ],
    spelling: [
      { id: "tiles", label: "🧩 字母磚拼字" },
      { id: "dictation", label: "⌨️ 拼字聽寫" },
      { id: "pair", label: "⚡ 句子實戰" },
      { id: "study", label: "📖 複數對照表" }
    ],
    story: [
      { id: "quiz", label: "📖 課文問答挑戰" }
    ]
  };

  const TRAP_IDS = new Set([
    "p-quiz", "p-hoof", "p-half", "p-loaf", "p-scarf",
    "p-cactus", "p-woman", "p-ox", "p-species", "p-series",
    "p-offspring", "p-aircraft"
  ]);

  const saved = loadState();
  const state = {
    mission: getInitialMission(),
    submode: "",
    spellingFilter: "all",
    masteryOnly: false,
    slowSpeech: Boolean(saved.slowSpeech),
    sfxEnabled: saved.sfxEnabled !== undefined ? Boolean(saved.sfxEnabled) : true,
    listenOnly: false,
    score: Number(saved.score) || 0,
    combo: 0,
    energy: Number(saved.energy) || 0,
    missed: saved.missed || { vocab: [], spelling: [], story: [] },
    deck: [],
    index: 0,
    answered: false,
    tileState: { target: "", slots: [], bank: [] }
  };
  state.submode = SUBMODES[state.mission][0].id;

  const els = {
    stageContent: document.getElementById("stage-content"),
    submodePills: document.getElementById("submode-pills"),
    spellingFilters: document.getElementById("spelling-filters"),
    btnMastery: document.getElementById("btn-mastery"),
    masteryLabel: document.getElementById("mastery-label"),
    energyMeter: document.getElementById("energy-meter"),
    energyPercent: document.getElementById("energy-percent"),
    statCombo: document.getElementById("stat-combo"),
    statScore: document.getElementById("stat-score"),
    statProgress: document.getElementById("stat-progress"),
    turbineSvg: document.getElementById("turbine-svg"),
    btnSpeed: document.getElementById("btn-speed"),
    speedLabel: document.getElementById("speed-label"),
    btnSfx: document.getElementById("btn-sfx"),
    sfxLabel: document.getElementById("sfx-label"),
    btnInfo: document.getElementById("btn-info"),
    infoDialog: document.getElementById("info-dialog"),
    btnCloseDialog: document.getElementById("btn-close-dialog"),
    btnOkDialog: document.getElementById("btn-ok-dialog"),
    btnResetStats: document.getElementById("btn-reset-stats"),
    announcer: document.getElementById("live-announcer"),
    confettiCanvas: document.getElementById("confetti-canvas")
  };

  function getInitialMission() {
    const param = new URLSearchParams(window.location.search).get("mode");
    if (param === "vocab" || param === "spelling" || param === "story") {
      return param;
    }
    return "vocab";
  }

  function loadState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          score: state.score,
          energy: state.energy,
          slowSpeech: state.slowSpeech,
          sfxEnabled: state.sfxEnabled,
          missed: state.missed
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function announce(msg) {
    els.announcer.textContent = "";
    requestAnimationFrame(() => {
      els.announcer.textContent = msg;
    });
  }

  function speak(text) {
    if (!("speechSynthesis" in window) || !text) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = state.slowSpeech ? 0.76 : 0.96;
    utter.pitch = 1.02;

    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => v.lang === "en-US" && /Samantha|Alex|Google US|Natural/i.test(v.name)) ||
      voices.find((v) => v.lang.startsWith("en"));
    if (preferred) utter.voice = preferred;
    window.speechSynthesis.speak(utter);
  }

  let audioCtx = null;
  function playTone(kind) {
    if (!state.sfxEnabled) return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});

    const now = audioCtx.currentTime;
    const notes = kind === "ok" ? [523.25, 659.25, 783.99] : [260, 210];
    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = kind === "ok" ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.11, now + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.22);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.24);
    });
  }

  function launchConfetti(count = 42) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = els.confettiCanvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#0284c7", "#10b981", "#f59e0b", "#ec4899", "#6366f1"];
    const particles = Array.from({ length: count }, () => ({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.45,
      vx: (Math.random() - 0.5) * 11,
      vy: -Math.random() * 11 - 4,
      size: 6 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 65 + Math.random() * 30
    }));

    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of particles) {
        if (p.life <= 0) continue;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.36;
        p.life -= 1;
        ctx.globalAlpha = Math.max(0, p.life / 80);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size * 0.7);
      }
      if (alive) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(frame);
  }

  function getFilteredSpellingPairs() {
    if (state.spellingFilter === "all") return DATA.spellingPairs;
    if (state.spellingFilter === "traps") {
      return DATA.spellingPairs.filter((p) => TRAP_IDS.has(p.id));
    }
    return DATA.spellingPairs.filter((p) => p.group === state.spellingFilter);
  }

  function buildSpellingCards() {
    const pairs = getFilteredSpellingPairs();
    const cards = [];
    pairs.forEach((p) => {
      cards.push({
        id: `${p.id}-pl`,
        pairId: p.id,
        form: "plural",
        target: p.plural,
        otherForm: p.singular,
        targetLabel: "Plural (2+)",
        hint: p.plurHint,
        sentence: p.plurSentence,
        visual: p.plurVisual,
        ruleTip: p.ruleTip,
        groupLabel: p.groupLabel
      });
      if (p.singular !== p.plural) {
        cards.push({
          id: `${p.id}-sg`,
          pairId: p.id,
          form: "singular",
          target: p.singular,
          otherForm: p.plural,
          targetLabel: "Singular (One)",
          hint: p.singHint,
          sentence: p.singSentence,
          visual: p.singVisual,
          ruleTip: p.ruleTip,
          groupLabel: p.groupLabel
        });
      }
    });
    return cards;
  }

  function buildDeck() {
    state.index = 0;
    state.answered = false;
    const missedSet = new Set(state.missed[state.mission] || []);

    if (state.mission === "vocab") {
      let items = [...DATA.vocab];
      if (state.masteryOnly && missedSet.size > 0) {
        items = items.filter((item) => missedSet.has(item.id));
      }
      state.deck = state.submode === "study" ? items : shuffle(items);
    } else if (state.mission === "spelling") {
      let items = buildSpellingCards();
      if (state.masteryOnly && missedSet.size > 0) {
        items = items.filter((item) => missedSet.has(item.id));
      }
      if (state.submode === "study") {
        state.deck = getFilteredSpellingPairs();
      } else {
        state.deck = shuffle(items).slice(0, state.masteryOnly ? items.length : 15);
      }
    } else if (state.mission === "story") {
      let items = [...DATA.storyQuestions];
      if (state.masteryOnly && missedSet.size > 0) {
        items = items.filter((item) => missedSet.has(item.id));
      }
      state.deck = state.masteryOnly ? shuffle(items) : items;
    }

    updateHeaderControls();
    renderSubmodes();
    renderStage();
  }

  function updateHeaderControls() {
    const pct = Math.min(100, state.energy);
    els.energyMeter.value = pct;
    els.energyPercent.textContent = `${pct}%`;
    els.statCombo.textContent = String(state.combo);
    els.statScore.textContent = String(state.score);

    const speed = Math.max(0.7, 6 - state.combo * 0.65);
    els.turbineSvg.style.setProperty("--turbine-speed", `${speed.toFixed(2)}s`);

    if (state.submode === "study") {
      els.statProgress.textContent = `圖鑑 (${state.deck.length})`;
    } else if (state.deck.length === 0) {
      els.statProgress.textContent = "0 / 0";
    } else {
      const done = Math.min(state.index + (state.answered ? 1 : 0), state.deck.length);
      els.statProgress.textContent = `${done} / ${state.deck.length}`;
    }

    const missedCount = (state.missed[state.mission] || []).length;
    els.masteryLabel.textContent = `錯題複習 (${missedCount})`;
    els.btnMastery.disabled = missedCount === 0;
    els.btnMastery.setAttribute("aria-pressed", String(state.masteryOnly && missedCount > 0));
    if (missedCount === 0 && state.masteryOnly) {
      state.masteryOnly = false;
    }

    els.btnSpeed.setAttribute("aria-pressed", String(state.slowSpeech));
    els.speedLabel.textContent = state.slowSpeech ? "慢速清晰" : "正常語速";
    els.btnSfx.setAttribute("aria-pressed", String(state.sfxEnabled));
    els.sfxLabel.textContent = state.sfxEnabled ? "音效開" : "靜音";

    document.querySelectorAll(".mission-tab").forEach((btn) => {
      btn.setAttribute("aria-selected", String(btn.dataset.mission === state.mission));
    });

    els.spellingFilters.hidden = state.mission !== "spelling";
    document.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.setAttribute("aria-pressed", String(chip.dataset.filter === state.spellingFilter));
    });
  }

  function renderSubmodes() {
    const list = SUBMODES[state.mission];
    els.submodePills.innerHTML = list
      .map(
        (m) => `
        <button type="button" class="sub-pill" data-submode="${escapeHtml(m.id)}" aria-pressed="${state.submode === m.id}">
          ${escapeHtml(m.label)}
        </button>`
      )
      .join("");
  }

  function recordResult(itemId, isCorrect) {
    const bucket = new Set(state.missed[state.mission] || []);
    if (isCorrect) {
      bucket.delete(itemId);
      state.combo += 1;
      state.score += 10 + Math.min(state.combo * 2, 20);
      state.energy = Math.min(100, state.energy + 5);
      playTone("ok");
      if (state.combo > 0 && state.combo % 5 === 0) launchConfetti(32);
    } else {
      bucket.add(itemId);
      state.combo = 0;
      playTone("err");
    }
    state.missed[state.mission] = [...bucket];
    saveState();
    updateHeaderControls();
  }

  function renderStage() {
    updateHeaderControls();

    if (state.submode === "study") {
      if (state.mission === "vocab") renderVocabStudy();
      else renderSpellingStudy();
      return;
    }

    if (state.deck.length === 0) {
      els.stageContent.innerHTML = `
        <div class="summary-box">
          <div class="visual-hero" aria-hidden="true">🎉</div>
          <h2 lang="en">All Clear! No missed items left!</h2>
          <p class="prompt-sub" lang="en">You have mastered every item in this mission.</p>
          <button type="button" class="primary-btn" id="btn-exit-mastery">回到完整題庫</button>
        </div>
      `;
      document.getElementById("btn-exit-mastery")?.addEventListener("click", () => {
        state.masteryOnly = false;
        buildDeck();
      });
      return;
    }

    if (state.index >= state.deck.length) {
      renderRoundComplete();
      return;
    }

    const item = state.deck[state.index];
    if (state.mission === "vocab") {
      if (state.submode === "match") renderVocabMatch(item);
      else if (state.submode === "cloze") renderVocabCloze(item);
      else if (state.submode === "spell") renderVocabSpell(item);
    } else if (state.mission === "spelling") {
      if (state.submode === "tiles") renderSpellingTiles(item);
      else if (state.submode === "dictation") renderSpellingDictation(item);
      else if (state.submode === "pair") renderSpellingSentenceCloze(item);
    } else if (state.mission === "story") {
      renderStoryQuiz(item);
    }
  }

  function renderRoundComplete() {
    launchConfetti(60);
    const missedCount = (state.missed[state.mission] || []).length;
    els.stageContent.innerHTML = `
      <div class="summary-box">
        <div class="visual-hero" aria-hidden="true">🌬️⚡🏆</div>
        <h2 lang="en">Round Complete!</h2>
        <p class="prompt-sub" lang="en">
          Samsø Grid Power: <strong>${state.energy}%</strong> &bull; Total Score: <strong>${state.score}</strong>
        </p>
        <div class="summary-actions">
          <button type="button" class="primary-btn" id="btn-play-again">再玩一輪 🔄</button>
          ${
            missedCount > 0
              ? `<button type="button" class="secondary-btn" id="btn-drill-missed">🔁 馬上重練錯題 (${missedCount})</button>`
              : ""
          }
        </div>
      </div>
    `;
    document.getElementById("btn-play-again")?.addEventListener("click", () => buildDeck());
    document.getElementById("btn-drill-missed")?.addEventListener("click", () => {
      state.masteryOnly = true;
      buildDeck();
    });
  }

  // ===== VOCABULARY MODES (100% English Questions & Hints) =====
  function renderVocabStudy() {
    const cardsHtml = DATA.vocab
      .map(
        (v) => `
      <article class="study-card" lang="en">
        <div class="study-card-head">
          <div>
            <h2 class="study-word">${escapeHtml(v.word)}</h2>
            <span class="study-zh">${escapeHtml(v.pos)} &bull; ${escapeHtml(v.pageRef)}</span>
          </div>
          <button type="button" class="icon-btn speak-word-btn" data-say="${escapeHtml(v.word)}" aria-label="Pronounce ${escapeHtml(v.word)}">
            <span aria-hidden="true">🔊</span>
          </button>
        </div>
        <p class="prompt-sub"><strong>Meaning:</strong> ${escapeHtml(v.definition)}</p>
        <p class="prompt-sub"><strong>Story:</strong> ${escapeHtml(v.clozeSentence.replace("_____", v.clozeAnswer))}</p>
      </article>`
      )
      .join("");

    els.stageContent.innerHTML = `
      <div class="stage-top">
        <span class="badge badge-sky" lang="en">Energy Island Vocabulary (10 Words)</span>
        <button type="button" class="primary-btn" id="btn-start-match">開始測驗 🎯</button>
      </div>
      <div class="study-grid">${cardsHtml}</div>
    `;

    els.stageContent.querySelectorAll(".speak-word-btn").forEach((btn) => {
      btn.addEventListener("click", () => speak(btn.dataset.say));
    });
    document.getElementById("btn-start-match")?.addEventListener("click", () => {
      state.submode = "match";
      buildDeck();
    });
  }

  function renderVocabMatch(item) {
    const choices = shuffle([item.word, ...item.distractors]);
    els.stageContent.innerHTML = `
      <div class="stage-top">
        <span class="badge badge-sky" lang="en">Definition Match &bull; Q${state.index + 1} / ${state.deck.length} (${escapeHtml(item.pageRef)})</span>
        <button type="button" class="tts-btn" id="btn-speak-prompt" lang="en">
          <span aria-hidden="true">🔊</span>
          <span>Listen</span>
        </button>
      </div>
      <div class="prompt-box" lang="en">
        <div class="visual-hero" aria-hidden="true">${escapeHtml(item.icon)}</div>
        <p class="prompt-text">${escapeHtml(item.definition)}</p>
        <p class="prompt-sub">Choose the vocabulary word that matches this meaning.</p>
      </div>
      <div class="options-grid" role="group" aria-label="Vocabulary choices">
        ${choices
          .map(
            (opt) => `
          <button type="button" class="option-btn" data-choice="${escapeHtml(opt)}" lang="en">
            <span>${escapeHtml(opt)}</span>
            <span class="opt-mark" aria-hidden="true"></span>
          </button>`
          )
          .join("")}
      </div>
      <div id="feedback-slot"></div>
    `;

    document.getElementById("btn-speak-prompt")?.addEventListener("click", () => speak(item.definition));
    attachMcqHandlers(item.id, item.word, item.word, `Example: ${item.example}`);
  }

  function renderVocabCloze(item) {
    const choices = shuffle([item.clozeAnswer, ...item.distractors]);
    const parts = item.clozeSentence.split("_____");
    els.stageContent.innerHTML = `
      <div class="stage-top">
        <span class="badge badge-sky" lang="en">Story Cloze &bull; Q${state.index + 1} / ${state.deck.length} (${escapeHtml(item.pageRef)})</span>
        <button type="button" class="tts-btn" id="btn-speak-prompt" lang="en">
          <span aria-hidden="true">🔊</span>
          <span>Listen</span>
        </button>
      </div>
      <div class="prompt-box" lang="en">
        <div class="visual-hero" aria-hidden="true">${escapeHtml(item.icon)}</div>
        <p class="prompt-text">
          ${escapeHtml(parts[0])}<span class="cloze-blank" id="cloze-blank">_____</span>${escapeHtml(parts[1] || "")}
        </p>
        <p class="prompt-sub">Choose the best word to complete the sentence (${escapeHtml(item.pos)}).</p>
      </div>
      <div class="options-grid" role="group" aria-label="Cloze choices">
        ${choices
          .map(
            (opt) => `
          <button type="button" class="option-btn" data-choice="${escapeHtml(opt)}" lang="en">
            <span>${escapeHtml(opt)}</span>
            <span class="opt-mark" aria-hidden="true"></span>
          </button>`
          )
          .join("")}
      </div>
      <div id="feedback-slot"></div>
    `;

    document.getElementById("btn-speak-prompt")?.addEventListener("click", () => {
      speak(item.clozeSentence.replace("_____", "blank"));
    });
    attachMcqHandlers(
      item.id,
      item.clozeAnswer,
      item.clozeSentence.replace("_____", item.clozeAnswer),
      item.definition,
      (chosen) => {
        const blank = document.getElementById("cloze-blank");
        if (blank) blank.textContent = chosen;
      }
    );
  }

  function renderVocabSpell(item) {
    els.stageContent.innerHTML = `
      <div class="stage-top">
        <span class="badge badge-sky" lang="en">Word Spelling &bull; Q${state.index + 1} / ${state.deck.length}</span>
        <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
          <button type="button" class="icon-btn" id="btn-letter-hint" lang="en">
            <span aria-hidden="true">💡</span>
            <span>First Letter</span>
          </button>
          <button type="button" class="tts-btn" id="btn-speak-prompt" lang="en">
            <span aria-hidden="true">🔊</span>
            <span>Listen</span>
          </button>
        </div>
      </div>
      <div class="prompt-box" lang="en">
        <div class="visual-hero" aria-hidden="true">${escapeHtml(item.icon)}</div>
        <p class="prompt-text">${escapeHtml(item.definition)}</p>
        <p class="prompt-sub" id="spell-clue-sub">${escapeHtml(item.pos)} &bull; ${item.word.length} characters</p>
      </div>
      <form class="spell-form" id="spell-form">
        <label for="spell-input" class="visually-hidden">Type the English vocabulary word</label>
        <div class="spell-input-row">
          <input
            type="text"
            id="spell-input"
            class="spell-input"
            lang="en"
            autocomplete="off"
            autocorrect="off"
            autocapitalize="none"
            spellcheck="false"
            enterkeyhint="done"
            placeholder="Type the word..."
            required
          >
          <button type="submit" class="primary-btn" id="btn-check-spell">Check ✓</button>
        </div>
      </form>
      <div id="feedback-slot"></div>
    `;

    document.getElementById("btn-letter-hint")?.addEventListener("click", (e) => {
      const sub = document.getElementById("spell-clue-sub");
      if (sub) {
        sub.textContent = `${item.pos} • ${item.word.length} characters • Starts with "${item.word[0]}"`;
      }
      e.currentTarget.disabled = true;
    });
    document.getElementById("btn-speak-prompt")?.addEventListener("click", () => speak(item.word));
    speak(item.word);
    attachSpellFormHandler(item.id, item.word, `Story (${item.pageRef}): ${item.clozeSentence.replace("_____", item.clozeAnswer)}`);
  }

  // ===== SPELLING (IRREGULAR PLURALS) MODES — NO OPPOSITE-FORM GIVEAWAYS & NO CHINESE =====
  function renderSpellingStudy() {
    const pairs = getFilteredSpellingPairs();
    const cardsHtml = pairs
      .map(
        (p) => `
      <article class="study-card" lang="en">
        <div class="study-card-head">
          <span class="badge">${escapeHtml(p.groupLabel)}</span>
          <button type="button" class="icon-btn speak-pair-btn" data-say="One ${escapeHtml(p.singular)}. Many ${escapeHtml(p.plural)}." aria-label="Pronounce ${escapeHtml(p.singular)} and ${escapeHtml(p.plural)}">
            <span aria-hidden="true">🔊</span>
          </button>
        </div>
        <div class="plural-compare">
          <div class="plural-box">
            <div>${escapeHtml(p.singVisual)}</div>
            <strong>${escapeHtml(p.singular)}</strong>
            <span>Singular (1)</span>
          </div>
          <div class="plural-box">
            <div>${escapeHtml(p.plurVisual)}</div>
            <strong>${escapeHtml(p.plural)}</strong>
            <span>Plural (2+)</span>
          </div>
        </div>
        <p class="prompt-sub">${escapeHtml(p.ruleTip)}</p>
      </article>`
      )
      .join("");

    els.stageContent.innerHTML = `
      <div class="stage-top">
        <span class="badge badge-sky" lang="en">Irregular Plurals Reference (${pairs.length} pairs)</span>
        <button type="button" class="primary-btn" id="btn-start-tiles">開始字母磚挑戰 🧩</button>
      </div>
      <div class="study-grid">${cardsHtml}</div>
    `;

    els.stageContent.querySelectorAll(".speak-pair-btn").forEach((btn) => {
      btn.addEventListener("click", () => speak(btn.dataset.say));
    });
    document.getElementById("btn-start-tiles")?.addEventListener("click", () => {
      state.submode = "tiles";
      buildDeck();
    });
  }

  function renderSpellingTiles(item) {
    const letters = item.target.split("");
    let scrambled = shuffle(letters);
    if (scrambled.join("") === item.target && letters.length > 2) {
      scrambled = shuffle(letters);
    }
    state.tileState = {
      target: item.target,
      slots: Array(letters.length).fill(null),
      bank: scrambled.map((ch, idx) => ({ id: idx, ch, used: false }))
    };

    els.stageContent.innerHTML = `
      <div class="stage-top">
        <span class="badge badge-sky" lang="en">Tile Builder &bull; Q${state.index + 1} / ${state.deck.length}</span>
        <button type="button" class="tts-btn" id="btn-speak-target" lang="en">
          <span aria-hidden="true">🔊</span>
          <span>Listen</span>
        </button>
      </div>
      <div class="prompt-box" lang="en">
        <div class="visual-hero" aria-hidden="true">${escapeHtml(item.visual)}</div>
        <p class="prompt-text">${escapeHtml(item.hint)}</p>
        <p class="prompt-sub">
          <span class="badge badge-amber">${escapeHtml(item.targetLabel)}</span>
          Unscramble the letters to spell the matching word.
        </p>
      </div>
      <div class="answer-slots" id="answer-slots" aria-label="Answer letter slots"></div>
      <div class="letter-bank" id="letter-bank" aria-label="Letter tiles"></div>
      <div style="display:flex;justify-content:center;gap:0.65rem;flex-wrap:wrap;">
        <button type="button" class="secondary-btn" id="btn-clear-tiles">Reset ↺</button>
        <button type="button" class="primary-btn" id="btn-check-tiles">Check ✓</button>
      </div>
      <div id="feedback-slot"></div>
    `;

    document.getElementById("btn-speak-target")?.addEventListener("click", () => speak(item.target));
    renderTilesView();

    document.getElementById("btn-clear-tiles")?.addEventListener("click", () => {
      if (state.answered) return;
      state.tileState.slots.fill(null);
      state.tileState.bank.forEach((b) => (b.used = false));
      renderTilesView();
    });

    document.getElementById("btn-check-tiles")?.addEventListener("click", () => {
      if (state.answered) return;
      const guess = state.tileState.slots.map((bIdx) => (bIdx === null ? "" : state.tileState.bank[bIdx].ch)).join("");
      if (guess.length < item.target.length) {
        announce("Please fill every letter slot before checking.");
        return;
      }
      state.answered = true;
      const ok = guess.toLowerCase() === item.target.toLowerCase();
      recordResult(item.id, ok);
      speak(item.target);
      showFeedback(
        ok,
        ok ? `Correct! "${item.target}"` : `Correct spelling: "${item.target}"`,
        item.ruleTip
      );
    });
  }

  function renderTilesView() {
    const slotsEl = document.getElementById("answer-slots");
    const bankEl = document.getElementById("letter-bank");
    if (!slotsEl || !bankEl) return;

    slotsEl.innerHTML = state.tileState.slots
      .map((bankIdx, slotIdx) => {
        const ch = bankIdx !== null ? state.tileState.bank[bankIdx].ch : "";
        return `<button type="button" class="slot-tile ${bankIdx !== null ? "filled" : ""}" data-slot="${slotIdx}" aria-label="Slot ${slotIdx + 1} ${ch || "empty"}">${escapeHtml(ch)}</button>`;
      })
      .join("");

    bankEl.innerHTML = state.tileState.bank
      .map(
        (b, idx) =>
          `<button type="button" class="letter-tile" data-bank="${idx}" ${b.used ? "disabled" : ""}>${escapeHtml(b.ch)}</button>`
      )
      .join("");

    slotsEl.querySelectorAll(".slot-tile").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.answered) return;
        const sIdx = Number(btn.dataset.slot);
        const bIdx = state.tileState.slots[sIdx];
        if (bIdx !== null) {
          state.tileState.bank[bIdx].used = false;
          state.tileState.slots[sIdx] = null;
          renderTilesView();
        }
      });
    });

    bankEl.querySelectorAll(".letter-tile").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.answered) return;
        const bIdx = Number(btn.dataset.bank);
        const emptySlot = state.tileState.slots.indexOf(null);
        if (emptySlot !== -1 && !state.tileState.bank[bIdx].used) {
          state.tileState.bank[bIdx].used = true;
          state.tileState.slots[emptySlot] = bIdx;
          renderTilesView();
        }
      });
    });
  }

  function renderSpellingDictation(item) {
    const hideText = state.listenOnly;
    els.stageContent.innerHTML = `
      <div class="stage-top">
        <span class="badge badge-sky" lang="en">Spelling Test &bull; Q${state.index + 1} / ${state.deck.length}</span>
        <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
          <button type="button" class="icon-btn" id="btn-toggle-listen" aria-pressed="${state.listenOnly}">
            <span aria-hidden="true">🎧</span>
            <span>${state.listenOnly ? "純聽力模式中" : "切換純聽力"}</span>
          </button>
          <button type="button" class="tts-btn" id="btn-speak-prompt" lang="en">
            <span aria-hidden="true">🔊</span>
            <span>Listen</span>
          </button>
        </div>
      </div>
      <div class="prompt-box" lang="en">
        <div class="visual-hero" aria-hidden="true">${hideText ? "🎧" : escapeHtml(item.visual)}</div>
        <p class="prompt-text">
          ${hideText ? "Listen carefully and spell the word you hear." : escapeHtml(item.hint)}
        </p>
        <p class="prompt-sub">
          <span class="badge badge-amber">${escapeHtml(item.targetLabel)}</span>
          ${item.target.length} letters
        </p>
      </div>
      <form class="spell-form" id="spell-form">
        <label for="spell-input" class="visually-hidden">Type the spelling</label>
        <div class="spell-input-row">
          <input
            type="text"
            id="spell-input"
            class="spell-input"
            lang="en"
            autocomplete="off"
            autocorrect="off"
            autocapitalize="none"
            spellcheck="false"
            enterkeyhint="done"
            placeholder="Type the spelling..."
            required
          >
          <button type="submit" class="primary-btn" id="btn-check-spell">Check ✓</button>
        </div>
      </form>
      <div id="feedback-slot"></div>
    `;

    document.getElementById("btn-toggle-listen")?.addEventListener("click", () => {
      state.listenOnly = !state.listenOnly;
      renderSpellingDictation(item);
    });
    document.getElementById("btn-speak-prompt")?.addEventListener("click", () => speak(item.target));
    speak(item.target);
    attachSpellFormHandler(item.id, item.target, item.ruleTip);
  }

  function makePluralTrapDistractors(item) {
    const t = item.target;
    const other = item.otherForm;
    const candidates = new Set();

    // Always include the opposite number form as a real grammar/number trap when distinct!
    if (other && other !== t) {
      candidates.add(other);
    }

    if (item.form === "plural") {
      candidates.add(`${other}s`);
      candidates.add(`${other}es`);
      if (t === "quizzes") candidates.add("quizes");
      if (t === "children") candidates.add("childrens");
      if (t === "women") candidates.add("womans");
      if (t === "men") candidates.add("mans");
      if (t === "cacti") candidates.add("cactuses");
      if (t === "geese") candidates.add("gooses");
      if (t === "teeth") candidates.add("tooths");
      if (t === "feet") candidates.add("foots");
      if (t === "oxen") candidates.add("oxes");
      if (t === "people") candidates.add("persons");
      if (t === "halves") candidates.add("halfs");
      if (t === "loaves") candidates.add("loafs");
      if (t === "hooves") candidates.add("hoofs");
      if (t === "scarves") candidates.add("scarfs");
      candidates.add(`${t}s`);
      candidates.add(`${t}es`);
    } else {
      candidates.add(`${t}s`);
      candidates.add(`${t}es`);
    }

    candidates.delete(t);
    const pool = [...candidates].filter(Boolean);
    const fallbackPool = ["mans", "foots", "sheeps", "deers", "childs", "quizes", "cactuses", "gooses"];
    for (const f of fallbackPool) {
      if (pool.length >= 3) break;
      if (f !== t && !pool.includes(f)) pool.push(f);
    }
    return shuffle(pool).slice(0, 3);
  }

  function renderSpellingSentenceCloze(item) {
    const distractors = makePluralTrapDistractors(item);
    const choices = shuffle([item.target, ...distractors]);
    const parts = item.sentence.split("_____");
    const fullSentence = item.sentence.replace("_____", item.target);

    els.stageContent.innerHTML = `
      <div class="stage-top">
        <span class="badge badge-sky" lang="en">Sentence Cloze &bull; Q${state.index + 1} / ${state.deck.length}</span>
        <button type="button" class="tts-btn" id="btn-speak-prompt" lang="en">
          <span aria-hidden="true">🔊</span>
          <span>Listen</span>
        </button>
      </div>
      <div class="prompt-box" lang="en">
        <div class="visual-hero" aria-hidden="true">${escapeHtml(item.visual)}</div>
        <p class="prompt-text">
          ${escapeHtml(parts[0])}<span class="cloze-blank" id="cloze-blank">_____</span>${escapeHtml(parts[1] || "")}
        </p>
        <p class="prompt-sub">Choose the correct singular or plural noun for this sentence.</p>
      </div>
      <div class="options-grid" role="group" aria-label="Noun form choices">
        ${choices
          .map(
            (opt) => `
          <button type="button" class="option-btn" data-choice="${escapeHtml(opt)}" lang="en">
            <span>${escapeHtml(opt)}</span>
            <span class="opt-mark" aria-hidden="true"></span>
          </button>`
          )
          .join("")}
      </div>
      <div id="feedback-slot"></div>
    `;

    document.getElementById("btn-speak-prompt")?.addEventListener("click", () => {
      speak(item.sentence.replace("_____", "blank"));
    });
    attachMcqHandlers(
      item.id,
      item.target,
      fullSentence,
      item.ruleTip,
      (chosen) => {
        const blank = document.getElementById("cloze-blank");
        if (blank) blank.textContent = chosen;
      }
    );
  }

  // ===== STORY COMPREHENSION MODE =====
  function renderStoryQuiz(item) {
    const indexedOptions = item.options.map((text, idx) => ({ text, isCorrect: idx === item.answerIndex }));
    const shuffledOptions = shuffle(indexedOptions);
    const correctText = item.options[item.answerIndex];

    els.stageContent.innerHTML = `
      <div class="stage-top">
        <span class="badge badge-sky" lang="en">Story Challenge &bull; Q${state.index + 1} / ${state.deck.length} (${escapeHtml(item.pageRef)})</span>
        <button type="button" class="tts-btn" id="btn-speak-prompt" lang="en">
          <span aria-hidden="true">🔊</span>
          <span>Listen</span>
        </button>
      </div>
      <div class="prompt-box" lang="en">
        <p class="prompt-text">${escapeHtml(item.prompt)}</p>
        <p class="prompt-sub">Choose the best answer based on <em>Energy Island</em>.</p>
      </div>
      <div class="options-grid" role="group" aria-label="Story question choices">
        ${shuffledOptions
          .map(
            (opt) => `
          <button type="button" class="option-btn" data-choice="${escapeHtml(opt.text)}" lang="en">
            <span>${escapeHtml(opt.text)}</span>
            <span class="opt-mark" aria-hidden="true"></span>
          </button>`
          )
          .join("")}
      </div>
      <div id="feedback-slot"></div>
    `;

    document.getElementById("btn-speak-prompt")?.addEventListener("click", () => speak(item.prompt));
    attachMcqHandlers(item.id, correctText, correctText, item.explanation);
  }

  // ===== SHARED HANDLERS =====
  function attachMcqHandlers(itemId, correctAnswer, speechOnReveal, detailText, onChoose) {
    const buttons = els.stageContent.querySelectorAll(".option-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.answered) return;
        state.answered = true;
        const chosen = btn.dataset.choice;
        const isCorrect = chosen === correctAnswer;
        if (onChoose) onChoose(chosen);

        buttons.forEach((b) => {
          b.disabled = true;
          const mark = b.querySelector(".opt-mark");
          if (b.dataset.choice === correctAnswer) {
            b.classList.add("is-correct");
            if (mark) mark.textContent = "✅";
          } else if (b === btn && !isCorrect) {
            b.classList.add("is-wrong");
            if (mark) mark.textContent = "❌";
          }
        });

        recordResult(itemId, isCorrect);
        speak(speechOnReveal);
        showFeedback(
          isCorrect,
          isCorrect ? "Correct! Powering up Samsø!" : `Correct answer: ${correctAnswer}`,
          detailText
        );
      });
    });
  }

  function attachSpellFormHandler(itemId, expectedWord, detailText) {
    const form = document.getElementById("spell-form");
    const input = document.getElementById("spell-input");
    if (!form || !input) return;

    input.focus();
    input.addEventListener("input", () => {
      input.removeAttribute("aria-invalid");
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.isComposing) {
        e.preventDefault();
      }
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (state.answered) return;
      const raw = input.value.trim().replace(/\s+/g, " ");
      if (!raw) {
        input.setAttribute("aria-invalid", "true");
        input.focus();
        return;
      }
      state.answered = true;
      const isCorrect = raw.toLowerCase() === expectedWord.toLowerCase();
      input.readOnly = true;
      if (!isCorrect) input.setAttribute("aria-invalid", "true");
      const submitBtn = document.getElementById("btn-check-spell");
      if (submitBtn) submitBtn.disabled = true;

      recordResult(itemId, isCorrect);
      speak(expectedWord);
      showFeedback(
        isCorrect,
        isCorrect ? `Correct spelling: "${expectedWord}"!` : `Correct spelling: "${expectedWord}"`,
        detailText
      );
    });
  }

  function showFeedback(isCorrect, title, detail) {
    const slot = document.getElementById("feedback-slot");
    if (!slot) return;
    const isLast = state.index + 1 >= state.deck.length;
    slot.innerHTML = `
      <div class="feedback-banner ${isCorrect ? "is-ok" : "is-err"}" lang="en">
        <div class="feedback-text">
          <p class="feedback-title">${isCorrect ? "✅" : "❌"} ${escapeHtml(title)}</p>
          <p class="feedback-detail">${escapeHtml(detail)}</p>
        </div>
        <button type="button" class="primary-btn" id="btn-next-q">
          ${isLast ? "See Results 🏆" : "Next →"}
        </button>
      </div>
    `;
    announce(`${title}. ${detail}`);

    const nextBtn = document.getElementById("btn-next-q");
    nextBtn?.addEventListener("click", () => {
      state.index += 1;
      state.answered = false;
      renderStage();
    });
    nextBtn?.focus();
  }

  // ===== GLOBAL EVENT BINDINGS =====
  document.querySelectorAll(".mission-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const nextMission = tab.dataset.mission;
      if (nextMission === state.mission) return;
      state.mission = nextMission;
      state.submode = SUBMODES[nextMission][0].id;
      state.masteryOnly = false;
      buildDeck();
    });
  });

  els.submodePills.addEventListener("click", (e) => {
    const btn = e.target.closest(".sub-pill");
    if (!btn) return;
    state.submode = btn.dataset.submode;
    buildDeck();
  });

  els.spellingFilters.addEventListener("click", (e) => {
    const chip = e.target.closest(".filter-chip");
    if (!chip) return;
    state.spellingFilter = chip.dataset.filter;
    buildDeck();
  });

  els.btnMastery.addEventListener("click", () => {
    if (els.btnMastery.disabled) return;
    state.masteryOnly = !state.masteryOnly;
    if (state.submode === "study") {
      state.submode = SUBMODES[state.mission][0].id;
    }
    buildDeck();
  });

  els.btnSpeed.addEventListener("click", () => {
    state.slowSpeech = !state.slowSpeech;
    saveState();
    updateHeaderControls();
  });

  els.btnSfx.addEventListener("click", () => {
    state.sfxEnabled = !state.sfxEnabled;
    saveState();
    updateHeaderControls();
  });

  els.btnInfo.addEventListener("click", () => els.infoDialog.showModal());
  els.btnCloseDialog.addEventListener("click", () => els.infoDialog.close());
  els.btnOkDialog.addEventListener("click", () => els.infoDialog.close());

  els.btnResetStats.addEventListener("click", () => {
    state.score = 0;
    state.combo = 0;
    state.energy = 0;
    state.masteryOnly = false;
    state.missed = { vocab: [], spelling: [], story: [] };
    saveState();
    els.infoDialog.close();
    buildDeck();
  });

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e, dlg) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    els.infoDialog.addEventListener("pointerdown", (e) => {
      pressedOutside = outside(e, els.infoDialog);
    });
    els.infoDialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && outside(e, els.infoDialog)) els.infoDialog.close();
    });
  }

  buildDeck();
})();
