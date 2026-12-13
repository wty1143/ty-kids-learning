(() => {
  "use strict";

  const DATA = window.DE_UNIT4_DATA;
  if (!DATA) return;

  const STORAGE_KEY = "ty_de_unit4_state_v1";

  const SUBMODES = {
    vocab: [
      { id: "match", label: "🎯 定義配對快答" },
      { id: "tiles", label: "🧩 字母磚拼字王" },
      { id: "study", label: "📖 23 詞單字圖鑑" }
    ],
    sentences: [
      { id: "all", label: "🌟 綜合 24 題挑戰" },
      { id: "family", label: "🌳 家族樹" },
      { id: "objects", label: "🍽️ 餐具與日常對話" },
      { id: "flags", label: "🚩 國家與國旗" }
    ],
    grammar: [
      { id: "quiz", label: "✍️ 所有格 vs 代名詞特訓" }
    ]
  };

  const saved = loadState();
  const state = {
    mission: getInitialMission(),
    submode: "",
    vocabFilter: "all",
    masteryOnly: false,
    slowSpeech: Boolean(saved.slowSpeech),
    sfxEnabled: saved.sfxEnabled !== undefined ? Boolean(saved.sfxEnabled) : true,
    score: Number(saved.score) || 0,
    combo: 0,
    missed: saved.missed || { vocab: [], sentences: [], grammar: [] },
    deck: [],
    index: 0,
    answered: false,
    roundCorrect: 0,
    tileState: { target: "", lettersOnly: "", slots: [], bank: [] }
  };
  state.submode = SUBMODES[state.mission][0].id;

  const els = {
    stageContent: document.getElementById("stage-content"),
    submodePills: document.getElementById("submode-pills"),
    vocabFilters: document.getElementById("vocab-filters"),
    btnMastery: document.getElementById("btn-mastery"),
    masteryLabel: document.getElementById("mastery-label"),
    unitMeter: document.getElementById("unit-meter"),
    meterPercent: document.getElementById("meter-percent"),
    statCombo: document.getElementById("stat-combo"),
    statScore: document.getElementById("stat-score"),
    statProgress: document.getElementById("stat-progress"),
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
    const mode = new URLSearchParams(window.location.search).get("mode");
    if (mode === "vocab" || mode === "sentences" || mode === "grammar") {
      return mode;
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
          slowSpeech: state.slowSpeech,
          sfxEnabled: state.sfxEnabled,
          missed: state.missed
        })
      );
    } catch {
      // ignore storage errors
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
    const notes = kind === "ok" ? [523.25, 659.25, 783.99] : [250, 195];
    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = kind === "ok" ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.11, now + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.2);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.22);
    });
  }

  function launchConfetti(count = 40) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = els.confettiCanvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#4f46e5", "#10b981", "#f59e0b", "#ec4899", "#0ea5e9"];
    const particles = Array.from({ length: count }, () => ({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.45,
      vx: (Math.random() - 0.5) * 11,
      vy: -Math.random() * 11 - 4,
      size: 6 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 60 + Math.random() * 25
    }));
    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of particles) {
        if (p.life <= 0) continue;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.32;
        p.life -= 1;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
      if (alive) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(frame);
  }

  function recordResult(id, isCorrect) {
    const bucket = state.mission;
    const list = state.missed[bucket] || [];
    if (isCorrect) {
      state.combo += 1;
      state.roundCorrect += 1;
      state.score += 10 + Math.min(state.combo * 2, 10);
      state.missed[bucket] = list.filter((x) => x !== id);
      playTone("ok");
      if (state.combo > 0 && state.combo % 5 === 0) launchConfetti(28);
    } else {
      state.combo = 0;
      if (!list.includes(id)) state.missed[bucket] = [...list, id];
      playTone("err");
    }
    saveState();
    updateHud();
  }

  function updateHud() {
    els.statCombo.textContent = String(state.combo);
    els.statScore.textContent = String(state.score);
    const total = state.deck.length;
    const cur = total > 0 ? Math.min(state.index + 1, total) : 0;
    els.statProgress.textContent = total > 0 ? `${cur} / ${total}` : "Study";
    const pct = total > 0 ? Math.round((state.index / total) * 100) : 100;
    els.unitMeter.value = pct;
    els.meterPercent.textContent = `${pct}%`;

    const missedCount = (state.missed[state.mission] || []).length;
    els.masteryLabel.textContent = `錯題複習 (${missedCount})`;
    els.btnMastery.disabled = missedCount === 0 && !state.masteryOnly;
    els.btnMastery.setAttribute("aria-pressed", String(state.masteryOnly));
  }

  function getFilteredVocab() {
    if (state.vocabFilter === "all") return DATA.vocab;
    return DATA.vocab.filter((v) => v.group === state.vocabFilter);
  }

  function buildDeck() {
    const missedIds = new Set(state.missed[state.mission] || []);
    let base = [];
    if (state.mission === "vocab") {
      base = getFilteredVocab();
    } else if (state.mission === "sentences") {
      base = state.submode === "all" ? DATA.sentences : DATA.sentences.filter((s) => s.category === state.submode);
    } else {
      base = DATA.grammar;
    }
    if (state.masteryOnly && missedIds.size > 0) {
      const filtered = base.filter((item) => missedIds.has(item.id));
      if (filtered.length > 0) base = filtered;
    }
    state.deck = shuffle(base);
    state.index = 0;
    state.answered = false;
    state.roundCorrect = 0;
  }

  function renderTabsAndSubmodes() {
    document.querySelectorAll(".mission-tab").forEach((tab) => {
      tab.setAttribute("aria-selected", String(tab.dataset.mission === state.mission));
    });
    els.vocabFilters.hidden = state.mission !== "vocab";
    els.vocabFilters.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.setAttribute("aria-pressed", String(chip.dataset.filter === state.vocabFilter));
    });

    const list = SUBMODES[state.mission];
    els.submodePills.innerHTML = list
      .map(
        (m) => `
        <button type="button" class="submode-pill" data-submode="${m.id}" aria-pressed="${state.submode === m.id}">
          ${escapeHtml(m.label)}
        </button>`
      )
      .join("");
    els.submodePills.querySelectorAll(".submode-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.submode = btn.dataset.submode;
        startRound();
      });
    });
  }

  function startRound() {
    renderTabsAndSubmodes();
    buildDeck();
    updateHud();
    renderStage();
  }

  function renderStage() {
    if (state.mission === "vocab") {
      if (state.submode === "study") return renderVocabStudy();
      if (state.index >= state.deck.length) return renderRoundComplete();
      if (state.submode === "tiles") return renderVocabTiles();
      return renderVocabMatch();
    }
    if (state.index >= state.deck.length) return renderRoundComplete();
    if (state.mission === "sentences") return renderSentenceQuestion();
    return renderGrammarQuestion();
  }

  function renderRoundComplete() {
    launchConfetti(55);
    const total = state.deck.length || 1;
    const pct = Math.round((state.roundCorrect / total) * 100);
    els.unitMeter.value = 100;
    els.meterPercent.textContent = "100%";
    els.stageContent.innerHTML = `
      <div class="prompt-box" lang="en">
        <div class="prompt-icon">🏆</div>
        <h2 class="prompt-main">Round Complete! Score: ${pct}% (${state.roundCorrect} / ${total})</h2>
        <p class="prompt-sub">${pct === 100 ? "Awesome! 100% correct!" : "Any missed items were saved to your Review list so you can try them again."}</p>
      </div>
      <div style="display:flex; gap:0.75rem; justify-content:center; flex-wrap:wrap;">
        <button type="button" class="primary-btn" id="btn-replay">再玩一輪 🔄</button>
        <button type="button" class="secondary-btn" id="btn-next-mission">切換下一個挑戰 ➜</button>
      </div>
    `;
    document.getElementById("btn-replay").addEventListener("click", () => {
      state.masteryOnly = false;
      startRound();
    });
    document.getElementById("btn-next-mission").addEventListener("click", () => {
      const order = ["vocab", "sentences", "grammar"];
      const next = order[(order.indexOf(state.mission) + 1) % order.length];
      state.mission = next;
      state.submode = SUBMODES[next][0].id;
      state.masteryOnly = false;
      startRound();
    });
  }

  // ==================== VISUAL HELPERS (100% English SVGs) ====================
  function renderFamilyTreeSvg(owner, highlight) {
    const isGirl = owner === "girl";
    const meLabel = isGirl ? "Me (Girl)" : "Me (Boy)";
    const hl = (key) => (highlight === key ? 'stroke="#db2777" stroke-width="3.2" fill="#fce7f3"' : 'stroke="#64748b" stroke-width="1.5" fill="#ffffff"');
    const txt = (key) => (highlight === key ? "#9d174d" : "#0f172a");

    return `
      <svg width="330" height="162" viewBox="0 0 330 162" role="img" aria-label="Family tree diagram with ${escapeHtml(highlight)} highlighted">
        <!-- Connectors -->
        <line x1="165" y1="36" x2="165" y2="54" stroke="#64748b" stroke-width="1.6"/>
        <line x1="95" y1="54" x2="245" y2="54" stroke="#64748b" stroke-width="1.6"/>
        <line x1="95" y1="54" x2="95" y2="66" stroke="#64748b" stroke-width="1.6"/>
        <line x1="245" y1="54" x2="245" y2="66" stroke="#64748b" stroke-width="1.6"/>
        <line x1="95" y1="100" x2="95" y2="112" stroke="#64748b" stroke-width="1.6"/>
        <line x1="55" y1="112" x2="135" y2="112" stroke="#64748b" stroke-width="1.6"/>
        <line x1="55" y1="112" x2="55" y2="122" stroke="#64748b" stroke-width="1.6"/>
        <line x1="135" y1="112" x2="135" y2="122" stroke="#64748b" stroke-width="1.6"/>
        <line x1="245" y1="100" x2="245" y2="122" stroke="#64748b" stroke-width="1.6"/>

        <!-- Grandparents -->
        <rect x="95" y="4" width="140" height="32" rx="8" ${hl("grandparents")}/>
        <text x="165" y="24" font-size="13" font-weight="bold" text-anchor="middle" fill="${txt("grandparents")}">👴 👵 ${highlight === "grandparents" ? "★ ?" : "Elder Couple"}</text>

        <!-- Parents -->
        <rect x="35" y="66" width="120" height="34" rx="8" ${hl("parents")}/>
        <text x="95" y="87" font-size="12.5" font-weight="bold" text-anchor="middle" fill="${txt("parents")}">👨 👩 ${highlight === "parents" ? "★ ?" : "Parents"}</text>

        <!-- Uncle & Aunt -->
        <rect x="172" y="66" width="70" height="34" rx="8" ${hl("uncle")}/>
        <text x="207" y="87" font-size="12" font-weight="bold" text-anchor="middle" fill="${txt("uncle")}">👨 ${highlight === "uncle" ? "★ ?" : "Uncle"}</text>
        <rect x="248" y="66" width="70" height="34" rx="8" ${hl("aunt")}/>
        <text x="283" y="87" font-size="12" font-weight="bold" text-anchor="middle" fill="${txt("aunt")}">👩 ${highlight === "aunt" ? "★ ?" : "Aunt"}</text>

        <!-- Me, Sister, Cousins -->
        <rect x="12" y="122" width="84" height="32" rx="8" stroke="#4f46e5" stroke-width="2" fill="#e0e7ff"/>
        <text x="54" y="142" font-size="12" font-weight="bold" text-anchor="middle" fill="#312e81">${isGirl ? "👧" : "👦"} ${meLabel}</text>

        <rect x="102" y="122" width="72" height="32" rx="8" ${hl("sister")}/>
        <text x="138" y="142" font-size="12" font-weight="bold" text-anchor="middle" fill="${txt("sister")}">👧 ${highlight === "sister" ? "★ ?" : "Sister"}</text>

        <rect x="195" y="122" width="106" height="32" rx="8" ${hl("cousins")}/>
        <text x="248" y="142" font-size="12" font-weight="bold" text-anchor="middle" fill="${txt("cousins")}">🧒🧒 ${highlight === "cousins" ? "★ ?" : "Kids"}</text>
      </svg>
    `;
  }

  function renderFlagSvg(country) {
    if (country === "japan") {
      return `<svg width="120" height="78" viewBox="0 0 120 78" role="img" aria-label="National flag"><rect width="120" height="78" rx="6" fill="#fff" stroke="#94a3b8" stroke-width="2"/><circle cx="60" cy="39" r="22" fill="#bc002d"/></svg>`;
    }
    if (country === "mexico") {
      return `<svg width="120" height="78" viewBox="0 0 120 78" role="img" aria-label="National flag"><rect width="40" height="78" fill="#006847"/><rect x="40" width="40" height="78" fill="#fff"/><rect x="80" width="40" height="78" fill="#ce1126"/><circle cx="60" cy="39" r="9" fill="#8b5a2b"/><rect width="120" height="78" rx="6" fill="none" stroke="#94a3b8" stroke-width="2"/></svg>`;
    }
    if (country === "russia") {
      return `<svg width="120" height="78" viewBox="0 0 120 78" role="img" aria-label="National flag"><rect width="120" height="26" fill="#fff"/><rect y="26" width="120" height="26" fill="#0039a6"/><rect y="52" width="120" height="26" fill="#d52b1e"/><rect width="120" height="78" rx="6" fill="none" stroke="#94a3b8" stroke-width="2"/></svg>`;
    }
    return `<svg width="120" height="78" viewBox="0 0 120 78" role="img" aria-label="National flag"><rect width="120" height="78" rx="6" fill="#e30a17" stroke="#94a3b8" stroke-width="2"/><circle cx="48" cy="39" r="18" fill="#fff"/><circle cx="53" cy="39" r="14.5" fill="#e30a17"/><polygon points="75,32 77,37 82,37 78,40 79,45 75,42 71,45 72,40 68,37 73,37" fill="#fff"/></svg>`;
  }

  // ==================== MISSION 1: VOCAB ====================
  function renderVocabMatch() {
    const item = state.deck[state.index];
    const distractors = shuffle(DATA.vocab.filter((v) => v.id !== item.id)).slice(0, 3);
    const choices = shuffle([item, ...distractors]);

    els.stageContent.innerHTML = `
      <div class="question-head">
        <span class="badge" lang="en">Definition Match &bull; Q${state.index + 1} / ${state.deck.length}</span>
        <button type="button" class="tts-btn" id="btn-tts" lang="en">🔊 Listen</button>
      </div>
      <div class="prompt-box" lang="en">
        <div class="prompt-icon">${item.icon}</div>
        <p class="prompt-main">${escapeHtml(item.definition)}</p>
        <p class="prompt-sub">Choose the Unit 4 word that matches this meaning (${escapeHtml(item.pos)}).</p>
      </div>
      <div class="options-grid" lang="en">
        ${choices
          .map(
            (c) => `
          <button type="button" class="choice-btn" data-id="${c.id}">
            <span>${escapeHtml(c.word)}</span>
            <span aria-hidden="true">${c.icon}</span>
          </button>`
          )
          .join("")}
      </div>
      <div id="feedback-area"></div>
    `;
    document.getElementById("btn-tts").addEventListener("click", () => speak(item.definition));
    els.stageContent.querySelectorAll(".choice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.answered) return;
        state.answered = true;
        const ok = btn.dataset.id === item.id;
        recordResult(item.id, ok);
        els.stageContent.querySelectorAll(".choice-btn").forEach((b) => {
          b.disabled = true;
          if (b.dataset.id === item.id) b.classList.add("is-correct");
          else if (b === btn && !ok) b.classList.add("is-wrong");
        });
        speak(item.word);
        showFeedback(ok, `<strong>${escapeHtml(item.word)}</strong>: ${escapeHtml(item.tip)}`);
      });
    });
  }

  function renderVocabTiles() {
    const item = state.deck[state.index];
    const rawTarget = item.word;
    const lettersOnly = rawTarget.replace(/\s+/g, "").split("");
    const extraPool = "aeiourstlnmp".split("");
    const extras = shuffle(extraPool.filter((ch) => !lettersOnly.includes(ch.toLowerCase()))).slice(0, 2);
    const bank = shuffle([...lettersOnly, ...extras]).map((ch, idx) => ({ id: idx, ch, used: false }));
    state.tileState = { target: rawTarget, lettersOnly: lettersOnly.join(""), slots: Array(lettersOnly.length).fill(null), bank };

    els.stageContent.innerHTML = `
      <div class="question-head">
        <span class="badge" lang="en">Tile Spelling &bull; Q${state.index + 1} / ${state.deck.length}</span>
        <button type="button" class="tts-btn" id="btn-tts" lang="en">🔊 Listen</button>
      </div>
      <div class="prompt-box" lang="en">
        <div class="prompt-icon">${item.icon}</div>
        <p class="prompt-main">${escapeHtml(item.definition)}</p>
        <p class="prompt-sub">${escapeHtml(item.pos)} &bull; ${lettersOnly.length} letters</p>
      </div>
      <div class="tile-slots" id="tile-slots"></div>
      <div class="tile-bank" id="tile-bank"></div>
      <div style="display:flex; justify-content:center; gap:0.6rem; flex-wrap:wrap;" lang="en">
        <button type="button" class="secondary-btn" id="btn-tile-back">⌫ Backspace</button>
        <button type="button" class="secondary-btn" id="btn-tile-clear">🔄 Clear</button>
        <button type="button" class="primary-btn" id="btn-tile-check">Check Spelling ✓</button>
      </div>
      <div id="feedback-area"></div>
    `;

    const drawTiles = () => {
      let slotIdx = 0;
      const slotHtml = [];
      for (const ch of rawTarget) {
        if (ch === " ") {
          slotHtml.push(`<div style="width:16px;"></div>`);
        } else {
          const s = state.tileState.slots[slotIdx++];
          slotHtml.push(`<div class="tile-slot ${s ? "filled" : ""}">${s ? escapeHtml(s.ch) : ""}</div>`);
        }
      }
      document.getElementById("tile-slots").innerHTML = slotHtml.join("");
      document.getElementById("tile-bank").innerHTML = state.tileState.bank
        .map(
          (b) => `<button type="button" class="letter-tile" data-bid="${b.id}" ${b.used || state.answered ? "disabled" : ""}>${escapeHtml(b.ch)}</button>`
        )
        .join("");
      document.querySelectorAll(".letter-tile").forEach((btn) => {
        btn.addEventListener("click", () => {
          const bid = Number(btn.dataset.bid);
          const emptyIdx = state.tileState.slots.findIndex((s) => s === null);
          if (emptyIdx === -1) return;
          const tileObj = state.tileState.bank.find((b) => b.id === bid);
          if (!tileObj || tileObj.used) return;
          tileObj.used = true;
          state.tileState.slots[emptyIdx] = tileObj;
          drawTiles();
        });
      });
    };

    drawTiles();
    speak(item.word);

    document.getElementById("btn-tts").addEventListener("click", () => speak(item.word));
    document.getElementById("btn-tile-back").addEventListener("click", () => {
      if (state.answered) return;
      for (let i = state.tileState.slots.length - 1; i >= 0; i--) {
        if (state.tileState.slots[i] !== null) {
          state.tileState.slots[i].used = false;
          state.tileState.slots[i] = null;
          drawTiles();
          break;
        }
      }
    });
    document.getElementById("btn-tile-clear").addEventListener("click", () => {
      if (state.answered) return;
      state.tileState.slots.fill(null);
      state.tileState.bank.forEach((b) => (b.used = false));
      drawTiles();
    });
    document.getElementById("btn-tile-check").addEventListener("click", () => {
      if (state.answered) return;
      const guess = state.tileState.slots.map((s) => (s ? s.ch : "")).join("");
      if (guess.length < state.tileState.lettersOnly.length) {
        announce("Please fill in all letter slots first.");
        return;
      }
      state.answered = true;
      const ok = guess.toLowerCase() === state.tileState.lettersOnly.toLowerCase();
      recordResult(item.id, ok);
      drawTiles();
      speak(item.word);
      showFeedback(
        ok,
        ok
          ? `Exact spelling: <strong>${escapeHtml(item.word)}</strong>. ${escapeHtml(item.tip)}`
          : `Correct spelling is <strong>${escapeHtml(item.word)}</strong>. ${escapeHtml(item.tip)}`
      );
    });
  }

  function renderVocabStudy() {
    const items = getFilteredVocab();
    els.statProgress.textContent = `${items.length} Words`;
    els.stageContent.innerHTML = `
      <div class="question-head">
        <span class="badge" lang="en">DE Unit 4 Word Deck (${items.length} Words &bull; Tap 🔊 to Listen)</span>
      </div>
      <div class="study-grid" lang="en">
        ${items
          .map(
            (v) => `
          <article class="study-card">
            <div class="study-top">
              <span class="study-word">${escapeHtml(v.word)}</span>
              <button type="button" class="tts-btn" data-say="${escapeHtml(v.word)}" aria-label="Pronounce ${escapeHtml(v.word)}">🔊 ${v.icon}</button>
            </div>
            <div style="font-weight:700; font-size:0.86rem; color:var(--text-muted);">${escapeHtml(v.pos)}</div>
            <div style="font-size:0.92rem;"><strong>Meaning:</strong> ${escapeHtml(v.definition)}</div>
            <div style="font-size:0.86rem; color:var(--text-muted);"><strong>Tip:</strong> ${escapeHtml(v.tip)}</div>
          </article>`
          )
          .join("")}
      </div>
    `;
    els.stageContent.querySelectorAll("[data-say]").forEach((btn) => {
      btn.addEventListener("click", () => speak(btn.dataset.say));
    });
  }

  // ==================== MISSION 2: SENTENCES ====================
  function renderSentenceQuestion() {
    const item = state.deck[state.index];
    let visualHtml = "";
    if (item.visualType === "familyTree") {
      visualHtml = `<div class="visual-stage">${renderFamilyTreeSvg(item.treeOwner, item.highlight)}</div>`;
    } else if (item.visualType === "ownerItem") {
      visualHtml = `
        <div class="visual-stage">
          <div class="owner-pill">
            <span>${item.ownerIcon} ${escapeHtml(item.ownerLabel)}</span>
            <span aria-hidden="true">➡️</span>
            <span>${item.itemIcon} ${escapeHtml(item.itemName)}</span>
          </div>
        </div>
      `;
    } else if (item.visualType === "flag") {
      visualHtml = `
        <div class="visual-stage" style="flex-direction:column; align-items:center; gap:0.4rem;">
          ${renderFlagSvg(item.country)}
          <span style="font-weight:800; font-size:1rem;">${escapeHtml(item.speakers)}</span>
        </div>
      `;
    } else {
      visualHtml = `<div class="prompt-icon">${item.heroIcon || "💬"}</div>`;
    }

    els.stageContent.innerHTML = `
      <div class="question-head">
        <span class="badge" lang="en">Sentence Challenge &bull; Q${state.index + 1} / ${state.deck.length}</span>
        <button type="button" class="tts-btn" id="btn-tts" lang="en">🔊 Listen</button>
      </div>
      <div class="prompt-box" lang="en">
        ${visualHtml}
        <p class="prompt-main">${escapeHtml(item.prompt)}</p>
      </div>
      <div class="options-grid single-col" lang="en">
        ${item.options
          .map(
            (opt, idx) => `
          <button type="button" class="choice-btn" data-idx="${idx}">
            <span>${escapeHtml(opt)}</span>
          </button>`
          )
          .join("")}
      </div>
      <div id="feedback-area"></div>
    `;
    document.getElementById("btn-tts").addEventListener("click", () => speak(item.prompt));
    els.stageContent.querySelectorAll(".choice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.answered) return;
        state.answered = true;
        const chosen = Number(btn.dataset.idx);
        const ok = chosen === item.answerIndex;
        recordResult(item.id, ok);
        els.stageContent.querySelectorAll(".choice-btn").forEach((b) => {
          b.disabled = true;
          const idx = Number(b.dataset.idx);
          if (idx === item.answerIndex) b.classList.add("is-correct");
          else if (b === btn && !ok) b.classList.add("is-wrong");
        });
        speak(item.options[item.answerIndex]);
        showFeedback(ok, escapeHtml(item.explain));
      });
    });
  }

  // ==================== MISSION 3: GRAMMAR ====================
  function renderGrammarQuestion() {
    const item = state.deck[state.index];
    els.stageContent.innerHTML = `
      <div class="question-head">
        <span class="badge" lang="en">Possessives Grammar Arena &bull; Q${state.index + 1} / ${state.deck.length}</span>
        <button type="button" class="tts-btn" id="btn-tts" lang="en">🔊 Listen</button>
      </div>
      <div class="prompt-box" lang="en">
        <div class="prompt-icon">✍️</div>
        <p class="prompt-main">${escapeHtml(item.prompt)}</p>
        <p class="prompt-sub">Watch closely: possessive adjective + noun vs. possessive pronoun alone!</p>
      </div>
      <div class="options-grid single-col" lang="en">
        ${item.options
          .map(
            (opt, idx) => `
          <button type="button" class="choice-btn" data-idx="${idx}">
            <span>${escapeHtml(opt)}</span>
          </button>`
          )
          .join("")}
      </div>
      <div id="feedback-area"></div>
    `;
    document.getElementById("btn-tts").addEventListener("click", () => speak(item.prompt));
    els.stageContent.querySelectorAll(".choice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.answered) return;
        state.answered = true;
        const chosen = Number(btn.dataset.idx);
        const ok = chosen === item.answerIndex;
        recordResult(item.id, ok);
        els.stageContent.querySelectorAll(".choice-btn").forEach((b) => {
          b.disabled = true;
          const idx = Number(b.dataset.idx);
          if (idx === item.answerIndex) b.classList.add("is-correct");
          else if (b === btn && !ok) b.classList.add("is-wrong");
        });
        speak(item.options[item.answerIndex]);
        showFeedback(ok, escapeHtml(item.explain));
      });
    });
  }

  function showFeedback(ok, htmlMessage) {
    const area = document.getElementById("feedback-area");
    if (!area) return;
    announce(ok ? "Correct!" : "Review the explanation.");
    area.innerHTML = `
      <div class="feedback-banner ${ok ? "ok" : "err"}" lang="en">
        <div>
          <strong>${ok ? "✅ Correct!" : "❌ Not quite — remember:"}</strong>
          <span>${htmlMessage}</span>
        </div>
        <button type="button" class="primary-btn" id="btn-next-q">
          ${state.index + 1 < state.deck.length ? "Next ➜" : "See Results 🏆"}
        </button>
      </div>
    `;
    document.getElementById("btn-next-q").addEventListener("click", () => {
      state.index += 1;
      state.answered = false;
      updateHud();
      renderStage();
    });
  }

  // Global listeners
  document.querySelectorAll(".mission-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.mission = tab.dataset.mission;
      state.submode = SUBMODES[state.mission][0].id;
      state.masteryOnly = false;
      startRound();
    });
  });

  els.vocabFilters.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.vocabFilter = chip.dataset.filter;
      startRound();
    });
  });

  els.btnMastery.addEventListener("click", () => {
    state.masteryOnly = !state.masteryOnly;
    startRound();
  });

  els.btnSpeed.addEventListener("click", () => {
    state.slowSpeech = !state.slowSpeech;
    els.btnSpeed.setAttribute("aria-pressed", String(state.slowSpeech));
    els.speedLabel.textContent = state.slowSpeech ? "慢速清晰" : "正常語速";
    saveState();
  });

  els.btnSfx.addEventListener("click", () => {
    state.sfxEnabled = !state.sfxEnabled;
    els.btnSfx.setAttribute("aria-pressed", String(state.sfxEnabled));
    els.sfxLabel.textContent = state.sfxEnabled ? "音效開" : "音效關";
    saveState();
  });

  els.btnInfo.addEventListener("click", () => els.infoDialog.showModal());
  els.btnCloseDialog.addEventListener("click", () => els.infoDialog.close());
  els.btnOkDialog.addEventListener("click", () => els.infoDialog.close());
  els.btnResetStats.addEventListener("click", () => {
    state.score = 0;
    state.combo = 0;
    state.missed = { vocab: [], sentences: [], grammar: [] };
    state.masteryOnly = false;
    saveState();
    els.infoDialog.close();
    startRound();
  });

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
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

  els.btnSpeed.setAttribute("aria-pressed", String(state.slowSpeech));
  els.speedLabel.textContent = state.slowSpeech ? "慢速清晰" : "正常語速";
  els.btnSfx.setAttribute("aria-pressed", String(state.sfxEnabled));
  els.sfxLabel.textContent = state.sfxEnabled ? "音效開" : "音效關";
  startRound();
})();
