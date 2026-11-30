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
      { id: "pair", label: "⚡ 單複數變身" },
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

  // Load persisted progress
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

  // DOM References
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

  // Speech Synthesis (Web Speech API)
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

  // Gentle Web Audio SFX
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

  // Lightweight Confetti (respects prefers-reduced-motion)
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

  // Build Spelling Items (splits each pair into singular or plural targets, prioritizing plurals + tricky singulars)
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
      // Plural card (primary transformation)
      cards.push({
        id: `${p.id}-pl`,
        pairId: p.id,
        form: "plural",
        target: p.plural,
        cueWord: p.singular,
        cueLabel: "1️⃣ Singular",
        targetLabel: "🔢 Plural (2+)",
        hint: p.plurHint,
        visual: p.plurVisual,
        ruleTip: p.ruleTip,
        groupLabel: p.groupLabel,
        zh: p.zh
      });
      // Include singular card when singular != plural (to match Wordwall's full 39-item coverage!)
      if (p.singular !== p.plural) {
        cards.push({
          id: `${p.id}-sg`,
          pairId: p.id,
          form: "singular",
          target: p.singular,
          cueWord: p.plural,
          cueLabel: "🔢 Plural (2+)",
          targetLabel: "1️⃣ Singular",
          hint: p.singHint,
          visual: p.singVisual,
          ruleTip: p.ruleTip,
          groupLabel: p.groupLabel,
          zh: p.zh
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
    // Energy & stats
    const pct = Math.min(100, state.energy);
    els.energyMeter.value = pct;
    els.energyPercent.textContent = `${pct}%`;
    els.statCombo.textContent = String(state.combo);
    els.statScore.textContent = String(state.score);

    // Turbine speed reacts to combo!
    const speed = Math.max(0.7, 6 - state.combo * 0.65);
    els.turbineSvg.style.setProperty("--turbine-speed", `${speed.toFixed(2)}s`);

    // Progress
    if (state.submode === "study") {
      els.statProgress.textContent = `圖鑑 (${state.deck.length})`;
    } else if (state.deck.length === 0) {
      els.statProgress.textContent = "0 / 0";
    } else {
      const done = Math.min(state.index + (state.answered ? 1 : 0), state.deck.length);
      els.statProgress.textContent = `${done} / ${state.deck.length}`;
    }

    // Mastery button
    const missedCount = (state.missed[state.mission] || []).length;
    els.masteryLabel.textContent = `錯題複習 (${missedCount})`;
    els.btnMastery.disabled = missedCount === 0;
    els.btnMastery.setAttribute("aria-pressed", String(state.masteryOnly && missedCount > 0));
    if (missedCount === 0 && state.masteryOnly) {
      state.masteryOnly = false;
    }

    // Speech & SFX buttons
    els.btnSpeed.setAttribute("aria-pressed", String(state.slowSpeech));
    els.speedLabel.textContent = state.slowSpeech ? "慢速清晰" : "正常語速";
    els.btnSfx.setAttribute("aria-pressed", String(state.sfxEnabled));
    els.sfxLabel.textContent = state.sfxEnabled ? "音效開" : "靜音";

    // Mission tabs
    document.querySelectorAll(".mission-tab").forEach((btn) => {
      btn.setAttribute("aria-selected", String(btn.dataset.mission === state.mission));
    });

    // Spelling filter visibility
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
          <h2>目前沒有需要重練的錯題！</h2>
          <p class="prompt-sub">所有題目都已經精熟囉，切換回完整題庫繼續挑戰吧！</p>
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
      else if (state.submode === "pair") renderSpellingPairQuiz(item);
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
        <h2>本回合挑戰完成！</h2>
        <p class="prompt-sub">
          <span lang="en">Samsø</span> 電力網目前電量：<strong>${state.energy}%</strong> ｜ 累積總分：<strong>${state.score}</strong>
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

  // ===== VOCABULARY MODES =====
  function renderVocabStudy() {
    const cardsHtml = DATA.vocab
      .map(
        (v) => `
      <article class="study-card">
        <div class="study-card-head">
          <div>
            <h2 class="study-word" lang="en">${escapeHtml(v.word)}</h2>
            <span class="study-zh">${escapeHtml(v.pos)} • ${escapeHtml(v.zh)}</span>
          </div>
          <button type="button" class="icon-btn speak-word-btn" data-say="${escapeHtml(v.word)}" aria-label="朗讀 ${escapeHtml(v.word)}">
            <span aria-hidden="true">🔊</span>
          </button>
        </div>
        <p class="prompt-sub" lang="en"><strong>Meaning:</strong> ${escapeHtml(v.definition)}</p>
        <p class="prompt-sub" lang="en"><strong>Story (${escapeHtml(v.pageRef)}):</strong> ${escapeHtml(v.clozeSentence.replace("_____", v.clozeAnswer))}</p>
        <span class="badge badge-sky">💡 ${escapeHtml(v.wordwallNote)}</span>
      </article>`
      )
      .join("");

    els.stageContent.innerHTML = `
      <div class="stage-top">
        <span class="badge badge-sky">📖 <span lang="en">Energy Island</span> 核心 10 單字預習圖鑑</span>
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
        <span class="badge badge-sky">🎯 定義配對 • 第 ${state.index + 1} / ${state.deck.length} 題 (${escapeHtml(item.pageRef)})</span>
        <button type="button" class="tts-btn" id="btn-speak-prompt">
          <span aria-hidden="true">🔊</span>
          <span>朗讀題目</span>
        </button>
      </div>
      <div class="prompt-box">
        <div class="visual-hero" aria-hidden="true">${escapeHtml(item.icon)}</div>
        <p class="prompt-text" lang="en">${escapeHtml(item.definition)}</p>
        <p class="prompt-sub">請選出最符合這段英文解釋的單字：</p>
      </div>
      <div class="options-grid" role="group" aria-label="單字選項">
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
    attachMcqHandlers(item.id, item.word, item.word, `${item.zh} — ${item.example}`);
  }

  function renderVocabCloze(item) {
    const choices = shuffle([item.clozeAnswer, ...item.distractors]);
    const parts = item.clozeSentence.split("_____");
    els.stageContent.innerHTML = `
      <div class="stage-top">
        <span class="badge badge-sky">📝 課文情境克漏字 • 第 ${state.index + 1} / ${state.deck.length} 題 (${escapeHtml(item.pageRef)})</span>
        <button type="button" class="tts-btn" id="btn-speak-prompt">
          <span aria-hidden="true">🔊</span>
          <span>朗讀例句</span>
        </button>
      </div>
      <div class="prompt-box">
        <div class="visual-hero" aria-hidden="true">${escapeHtml(item.icon)}</div>
        <p class="prompt-text" lang="en">
          ${escapeHtml(parts[0])}<span class="cloze-blank" id="cloze-blank">_____</span>${escapeHtml(parts[1] || "")}
        </p>
        <p class="prompt-sub">提示：${escapeHtml(item.zh)} (${escapeHtml(item.pos)})</p>
      </div>
      <div class="options-grid" role="group" aria-label="克漏字選項">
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
        <span class="badge badge-sky">⌨️ 單字拼寫挑戰 • 第 ${state.index + 1} / ${state.deck.length} 題</span>
        <button type="button" class="tts-btn" id="btn-speak-prompt">
          <span aria-hidden="true">🔊</span>
          <span>聽單字發音</span>
        </button>
      </div>
      <div class="prompt-box">
        <div class="visual-hero" aria-hidden="true">${escapeHtml(item.icon)}</div>
        <p class="prompt-text" lang="en">${escapeHtml(item.definition)}</p>
        <p class="prompt-sub">提示：${escapeHtml(item.zh)} • 共 ${item.word.length} 個字元（首字母：<strong>${escapeHtml(item.word[0])}</strong>）</p>
      </div>
      <form class="spell-form" id="spell-form">
        <label for="spell-input" class="visually-hidden">輸入英文單字</label>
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
          <button type="submit" class="primary-btn" id="btn-check-spell">送出檢查 ✓</button>
        </div>
      </form>
      <div id="feedback-slot"></div>
    `;

    document.getElementById("btn-speak-prompt")?.addEventListener("click", () => speak(item.word));
    speak(item.word);
    attachSpellFormHandler(item.id, item.word, `${item.zh} — ${item.clozeSentence.replace("_____", item.clozeAnswer)}`);
  }

  // ===== SPELLING (IRREGULAR PLURALS) MODES =====
  function renderSpellingStudy() {
    const pairs = getFilteredSpellingPairs();
    const cardsHtml = pairs
      .map(
        (p) => `
      <article class="study-card">
        <div class="study-card-head">
          <span class="badge">${escapeHtml(p.groupLabel)}</span>
          <button type="button" class="icon-btn speak-pair-btn" data-say="One ${escapeHtml(p.singular)}. Many ${escapeHtml(p.plural)}." aria-label="朗讀 ${escapeHtml(p.singular)} 和 ${escapeHtml(p.plural)}">
            <span aria-hidden="true">🔊</span>
          </button>
        </div>
        <div class="plural-compare">
          <div class="plural-box">
            <div>${escapeHtml(p.singVisual)}</div>
            <strong lang="en">${escapeHtml(p.singular)}</strong>
            <span>1️⃣ 單數</span>
          </div>
          <div class="plural-box">
            <div>${escapeHtml(p.plurVisual)}</div>
            <strong lang="en">${escapeHtml(p.plural)}</strong>
            <span>🔢 複數 (2+)</span>
          </div>
        </div>
        <p class="prompt-sub"><strong>${escapeHtml(p.zh)}</strong> • ${escapeHtml(p.ruleTip)}</p>
      </article>`
      )
      .join("");

    els.stageContent.innerHTML = `
      <div class="stage-top">
        <span class="badge badge-sky">📖 不規則複數變化對照表（共 ${pairs.length} 組）</span>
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
        <span class="badge badge-sky">🧩 升級版拼字磚 • 第 ${state.index + 1} / ${state.deck.length} 題</span>
        <span class="badge badge-amber">${escapeHtml(item.groupLabel)}</span>
      </div>
      <div class="prompt-box">
        <div class="visual-hero" aria-hidden="true">${escapeHtml(item.visual)}</div>
        <p class="prompt-text">
          請拼出 <strong>${escapeHtml(item.targetLabel)}</strong>：<span lang="en">${escapeHtml(item.hint)}</span>
        </p>
        <p class="prompt-sub">
          中文：${escapeHtml(item.zh)} ｜ 對應${escapeHtml(item.cueLabel)}：<strong lang="en">${escapeHtml(item.cueWord)}</strong>
          <button type="button" class="icon-btn" id="btn-speak-target" style="min-block-size:36px;padding-inline:0.6rem;margin-inline-start:0.4rem;">🔊 聽目標字</button>
        </p>
      </div>
      <div class="answer-slots" id="answer-slots" aria-label="拼字答案格"></div>
      <div class="letter-bank" id="letter-bank" aria-label="可用字母磚"></div>
      <div style="display:flex;justify-content:center;gap:0.65rem;flex-wrap:wrap;">
        <button type="button" class="secondary-btn" id="btn-clear-tiles">清除重排 ↺</button>
        <button type="button" class="primary-btn" id="btn-check-tiles">送出檢查 ✓</button>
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
        announce("請先把所有空格都填入字母");
        return;
      }
      state.answered = true;
      const ok = guess.toLowerCase() === item.target.toLowerCase();
      recordResult(item.id, ok);
      speak(item.target);
      showFeedback(
        ok,
        ok ? "拼對了！太棒了！" : `正確拼法是：${item.target}`,
        `${item.ruleTip}（${item.zh}）`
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
        return `<button type="button" class="slot-tile ${bankIdx !== null ? "filled" : ""}" data-slot="${slotIdx}" aria-label="第 ${slotIdx + 1} 格 ${ch || "空白"}">${escapeHtml(ch)}</button>`;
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
        <span class="badge badge-sky">⌨️ 拼字聽寫測驗 • 第 ${state.index + 1} / ${state.deck.length} 題</span>
        <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
          <button type="button" class="icon-btn" id="btn-toggle-listen" aria-pressed="${state.listenOnly}">
            <span aria-hidden="true">🎧</span>
            <span>${state.listenOnly ? "純聽力模式中" : "切換純聽力"}</span>
          </button>
          <button type="button" class="tts-btn" id="btn-speak-prompt">
            <span aria-hidden="true">🔊</span>
            <span>聽發音</span>
          </button>
        </div>
      </div>
      <div class="prompt-box">
        <div class="visual-hero" aria-hidden="true">${hideText ? "🎧" : escapeHtml(item.visual)}</div>
        <p class="prompt-text">
          ${
            hideText
              ? "請仔細聽語音，拼出你聽到的英文單字！"
              : `請寫出 <strong>${escapeHtml(item.targetLabel)}</strong>：<span lang="en">${escapeHtml(item.hint)}</span>`
          }
        </p>
        <p class="prompt-sub">
          ${hideText ? `提示：${escapeHtml(item.targetLabel)} • 共 ${item.target.length} 個字母` : `中文：${escapeHtml(item.zh)} ｜ ${escapeHtml(item.cueLabel)}：<strong lang="en">${escapeHtml(item.cueWord)}</strong> • 共 ${item.target.length} 個字母`}
        </p>
      </div>
      <form class="spell-form" id="spell-form">
        <label for="spell-input" class="visually-hidden">輸入聽到的英文拼字</label>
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
          <button type="submit" class="primary-btn" id="btn-check-spell">送出檢查 ✓</button>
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
    attachSpellFormHandler(item.id, item.target, `${item.ruleTip}（${item.zh}）`);
  }

  function makePluralTrapDistractors(item) {
    const t = item.target;
    const candidates = new Set();
    if (item.form === "plural") {
      candidates.add(`${item.cueWord}s`);
      candidates.add(`${item.cueWord}es`);
      if (item.cueWord.endsWith("f")) candidates.add(`${item.cueWord}s`);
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
      candidates.add(`${t}s`);
    } else {
      candidates.add(item.cueWord);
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

  function renderSpellingPairQuiz(item) {
    const distractors = makePluralTrapDistractors(item);
    const choices = shuffle([item.target, ...distractors]);
    els.stageContent.innerHTML = `
      <div class="stage-top">
        <span class="badge badge-sky">⚡ 單複數變身快答 • 第 ${state.index + 1} / ${state.deck.length} 題</span>
        <button type="button" class="tts-btn" id="btn-speak-prompt">
          <span aria-hidden="true">🔊</span>
          <span>朗讀題目</span>
        </button>
      </div>
      <div class="prompt-box">
        <div class="visual-hero" aria-hidden="true">${escapeHtml(item.visual)}</div>
        <p class="prompt-text">
          ${escapeHtml(item.cueLabel)} <strong lang="en">${escapeHtml(item.cueWord)}</strong>
          <span aria-hidden="true">→</span>
          ${escapeHtml(item.targetLabel)} <span class="cloze-blank">?</span>
        </p>
        <p class="prompt-sub">${escapeHtml(item.zh)} • ${escapeHtml(item.hint)}</p>
      </div>
      <div class="options-grid" role="group" aria-label="單複數選項">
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
      speak(`${item.cueWord}. What is the ${item.form} form?`);
    });
    attachMcqHandlers(item.id, item.target, item.target, `${item.ruleTip}（${item.zh}）`);
  }

  // ===== STORY COMPREHENSION MODE =====
  function renderStoryQuiz(item) {
    const indexedOptions = item.options.map((text, idx) => ({ text, isCorrect: idx === item.answerIndex }));
    const shuffledOptions = shuffle(indexedOptions);
    const correctText = item.options[item.answerIndex];

    els.stageContent.innerHTML = `
      <div class="stage-top">
        <span class="badge badge-sky">📖 課文理解挑戰 • 第 ${state.index + 1} / ${state.deck.length} 題 (${escapeHtml(item.pageRef)})</span>
        <button type="button" class="tts-btn" id="btn-speak-prompt">
          <span aria-hidden="true">🔊</span>
          <span>朗讀題目</span>
        </button>
      </div>
      <div class="prompt-box">
        <p class="prompt-text" lang="en">${escapeHtml(item.prompt)}</p>
        <p class="prompt-sub">根據課本《<span lang="en">Energy Island</span>》內容選出正確答案</p>
      </div>
      <div class="options-grid" role="group" aria-label="課文問答選項">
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
          isCorrect ? "答對了！風力發電加速中！⚡" : `差一點！正確答案是：${correctAnswer}`,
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
        isCorrect ? `拼寫完全正確：「${expectedWord}」！🎉` : `正確拼法是：「${expectedWord}」`,
        detailText
      );
    });
  }

  function showFeedback(isCorrect, title, detail) {
    const slot = document.getElementById("feedback-slot");
    if (!slot) return;
    const isLast = state.index + 1 >= state.deck.length;
    slot.innerHTML = `
      <div class="feedback-banner ${isCorrect ? "is-ok" : "is-err"}">
        <div class="feedback-text">
          <p class="feedback-title">${isCorrect ? "✅" : "❌"} ${escapeHtml(title)}</p>
          <p class="feedback-detail">${escapeHtml(detail)}</p>
        </div>
        <button type="button" class="primary-btn" id="btn-next-q">
          ${isLast ? "查看本輪成績 🏆" : "下一題 →"}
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

  // Native Dialog Handling + closedby fallback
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

  // Initialize
  buildDeck();
})();
