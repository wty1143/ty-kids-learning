(() => {
  "use strict";

  const DATA = window.FRICTION_GRAVITY_DATA;
  if (!DATA) return;

  const STORAGE_KEY = "ty_friction_gravity_state_v1";

  const SUBMODES = {
    vocab: [
      { id: "match", label: "🎯 定義配對快答" },
      { id: "tiles", label: "🧩 字母磚拼字王" },
      { id: "study", label: "📖 12 詞科學圖鑑" }
    ],
    "vs-gravity": [
      { id: "speed", label: "⚡ 摩擦力 vs 重力極速分類" },
      { id: "careful", label: "🔍 讀完再選 (Both A and B)" }
    ],
    helpful: [
      { id: "sort", label: "⚖️ Helpful vs Not Helpful" },
      { id: "lab", label: "🧪 斜坡與測力計模擬器" }
    ]
  };

  const saved = loadState();
  const state = {
    mission: getInitialMission(),
    submode: "",
    masteryOnly: false,
    slowSpeech: Boolean(saved.slowSpeech),
    sfxEnabled: saved.sfxEnabled !== undefined ? Boolean(saved.sfxEnabled) : true,
    score: Number(saved.score) || 0,
    combo: 0,
    missed: saved.missed || { vocab: [], "vs-gravity": [], helpful: [] },
    deck: [],
    index: 0,
    answered: false,
    roundCorrect: 0,
    tileState: { target: "", slots: [], bank: [] },
    labSurface: "plastic",
    labSandMass: 100,
    labTested: false
  };
  state.submode = SUBMODES[state.mission][0].id;

  const els = {
    stageContent: document.getElementById("stage-content"),
    submodePills: document.getElementById("submode-pills"),
    btnMastery: document.getElementById("btn-mastery"),
    masteryLabel: document.getElementById("mastery-label"),
    labMeter: document.getElementById("lab-meter"),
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
    if (mode === "vocab" || mode === "vs-gravity" || mode === "helpful") {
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
    const colors = ["#2563eb", "#10b981", "#f59e0b", "#ec4899", "#7c3aed"];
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
    els.statProgress.textContent = total > 0 ? `${cur} / ${total}` : "互動";
    const pct = total > 0 ? Math.round((state.index / total) * 100) : 100;
    els.labMeter.value = pct;
    els.meterPercent.textContent = `${pct}%`;

    const missedCount = (state.missed[state.mission] || []).length;
    els.masteryLabel.textContent = `錯題複習 (${missedCount})`;
    els.btnMastery.disabled = missedCount === 0 && !state.masteryOnly;
    els.btnMastery.setAttribute("aria-pressed", String(state.masteryOnly));
  }

  function buildDeck() {
    const missedIds = new Set(state.missed[state.mission] || []);
    let base = [];
    if (state.mission === "vocab") {
      base = DATA.vocab;
    } else if (state.mission === "vs-gravity") {
      base = state.submode === "careful" ? DATA.carefulQuiz : DATA.vsGravity;
    } else if (state.mission === "helpful") {
      base = state.submode === "sort" ? DATA.helpfulItems : [];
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
    if (state.mission === "vs-gravity") {
      if (state.index >= state.deck.length) return renderRoundComplete();
      if (state.submode === "careful") return renderCarefulQuiz();
      return renderVsGravitySort();
    }
    if (state.mission === "helpful") {
      if (state.submode === "lab") return renderPhysicsLab();
      if (state.index >= state.deck.length) return renderRoundComplete();
      return renderHelpfulSort();
    }
  }

  function renderRoundComplete() {
    launchConfetti(55);
    const total = state.deck.length || 1;
    const pct = Math.round((state.roundCorrect / total) * 100);
    els.labMeter.value = 100;
    els.meterPercent.textContent = "100%";
    els.stageContent.innerHTML = `
      <div class="prompt-box">
        <div class="prompt-icon">🏆</div>
        <h2 class="prompt-main">回合完成！正確率 ${pct}% (${state.roundCorrect} / ${total})</h2>
        <p class="prompt-sub">${pct === 100 ? "太厲害了！這關全部答對滿分過關！" : "答錯的題目已自動存進「錯題複習」，按上方按鈕就能專門重練！"}</p>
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
      const order = ["vocab", "vs-gravity", "helpful"];
      const next = order[(order.indexOf(state.mission) + 1) % order.length];
      state.mission = next;
      state.submode = SUBMODES[next][0].id;
      state.masteryOnly = false;
      startRound();
    });
  }

  // ==================== MISSION 1: VOCAB ====================
  function renderVocabMatch() {
    const item = state.deck[state.index];
    const distractors = shuffle(DATA.vocab.filter((v) => v.id !== item.id)).slice(0, 3);
    const choices = shuffle([item, ...distractors]);

    els.stageContent.innerHTML = `
      <div class="question-head">
        <span class="badge">Wordwall #1 強化版 • 看定義選科學單字</span>
        <button type="button" class="tts-btn" id="btn-tts">🔊 朗讀英文定義</button>
      </div>
      <div class="prompt-box">
        <div class="prompt-icon">${item.icon}</div>
        <p class="prompt-main" lang="en">${escapeHtml(item.definition)}</p>
        <p class="prompt-sub">中文提示：${escapeHtml(item.zh)}</p>
      </div>
      <div class="options-grid">
        ${choices
          .map(
            (c) => `
          <button type="button" class="choice-btn" data-id="${c.id}">
            <span lang="en">${escapeHtml(c.word)}</span>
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
        showFeedback(ok, `<strong>${escapeHtml(item.word)}</strong>：${escapeHtml(item.tip)}`);
      });
    });
  }

  function renderVocabTiles() {
    const item = state.deck[state.index];
    const target = item.word.toLowerCase();
    const letters = target.split("");
    const extraPool = "aeiourstlnmp".split("");
    const extras = shuffle(extraPool.filter((ch) => !letters.includes(ch))).slice(0, 2);
    const bank = shuffle([...letters, ...extras]).map((ch, idx) => ({ id: idx, ch, used: false }));
    state.tileState = { target, slots: Array(letters.length).fill(null), bank };

    els.stageContent.innerHTML = `
      <div class="question-head">
        <span class="badge">拼字特訓 • 考卷拼錯扣 1 分必練！</span>
        <button type="button" class="tts-btn" id="btn-tts">🔊 聽發音拼寫</button>
      </div>
      <div class="prompt-box">
        <div class="prompt-icon">${item.icon}</div>
        <p class="prompt-main" lang="en">${escapeHtml(item.definition)}</p>
        <p class="prompt-sub">${escapeHtml(item.zh)}（共 ${letters.length} 個字母）</p>
      </div>
      <div class="tile-slots" id="tile-slots"></div>
      <div class="tile-bank" id="tile-bank"></div>
      <div style="display:flex; justify-content:center; gap:0.6rem; flex-wrap:wrap;">
        <button type="button" class="secondary-btn" id="btn-tile-back">⌫ 退一格</button>
        <button type="button" class="secondary-btn" id="btn-tile-clear">🔄 清空重拼</button>
        <button type="button" class="primary-btn" id="btn-tile-check">檢查拼字 ✓</button>
      </div>
      <div id="feedback-area"></div>
    `;

    const drawTiles = () => {
      document.getElementById("tile-slots").innerHTML = state.tileState.slots
        .map((slot) => `<div class="tile-slot ${slot ? "filled" : ""}">${slot ? escapeHtml(slot.ch) : ""}</div>`)
        .join("");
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
      if (guess.length < target.length) {
        announce("請先把所有字母格子填滿！");
        return;
      }
      state.answered = true;
      const ok = guess === target;
      recordResult(item.id, ok);
      drawTiles();
      speak(item.word);
      showFeedback(
        ok,
        ok
          ? `拼對了！<strong>${escapeHtml(item.word)}</strong> — ${escapeHtml(item.tip)}`
          : `正確拼法是 <strong>${escapeHtml(item.word)}</strong>（你拼成 ${escapeHtml(guess)}）。${escapeHtml(item.tip)}`
      );
    });
  }

  function renderVocabStudy() {
    els.statProgress.textContent = "12 詞總覽";
    els.stageContent.innerHTML = `
      <div class="question-head">
        <span class="badge">Wordwall #1 全 12 詞科學圖鑑（點擊可聽發音）</span>
      </div>
      <div class="study-grid">
        ${DATA.vocab
          .map(
            (v) => `
          <article class="study-card">
            <div class="study-top">
              <span class="study-word" lang="en">${escapeHtml(v.word)}</span>
              <button type="button" class="tts-btn" data-say="${escapeHtml(v.word)}" aria-label="朗讀 ${escapeHtml(v.word)}">🔊 ${v.icon}</button>
            </div>
            <div style="font-weight:700; font-size:0.92rem;">${escapeHtml(v.zh)}</div>
            <div style="font-size:0.88rem;" lang="en">${escapeHtml(v.definition)}</div>
            <div style="font-size:0.82rem; color:var(--text-muted);">${escapeHtml(v.tip)}</div>
          </article>`
          )
          .join("")}
      </div>
    `;
    els.stageContent.querySelectorAll("[data-say]").forEach((btn) => {
      btn.addEventListener("click", () => speak(btn.dataset.say));
    });
  }

  // ==================== MISSION 2: FRICTION VS GRAVITY ====================
  function renderVsGravitySort() {
    const item = state.deck[state.index];
    els.stageContent.innerHTML = `
      <div class="question-head">
        <span class="badge ${item.isTrap ? "trap-badge" : ""}">
          ${item.isTrap ? "🎯 考卷原題必殺區" : "⚡ 真正的 Friction vs Gravity 對決（修正原版誤植）"}
        </span>
        <button type="button" class="tts-btn" id="btn-tts">🔊 朗讀情境</button>
      </div>
      <div class="prompt-box">
        <div class="prompt-icon">${item.icon}</div>
        <p class="prompt-main" lang="en">${escapeHtml(item.text)}</p>
        <p class="prompt-sub">${escapeHtml(item.zh)}（提示：可使用鍵盤 ← / → 快速選擇）</p>
      </div>
      <div class="battle-grid">
        <button type="button" class="battle-btn left-theme" data-ans="friction">
          <span style="font-size:1.7rem;" aria-hidden="true">🧲</span>
          <span lang="en">Friction</span>
          <span style="font-size:0.84rem; font-weight:600;">摩擦力（接觸摩擦）</span>
        </button>
        <button type="button" class="battle-btn right-theme" data-ans="gravity">
          <span style="font-size:1.7rem;" aria-hidden="true">🌍</span>
          <span lang="en">Gravity</span>
          <span style="font-size:0.84rem; font-weight:600;">地心引力（往下拉向地球）</span>
        </button>
      </div>
      <div id="feedback-area"></div>
    `;
    document.getElementById("btn-tts").addEventListener("click", () => speak(item.text));
    els.stageContent.querySelectorAll(".battle-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.answered) return;
        state.answered = true;
        const ok = btn.dataset.ans === item.answer;
        recordResult(item.id, ok);
        els.stageContent.querySelectorAll(".battle-btn").forEach((b) => {
          b.disabled = true;
          if (b.dataset.ans === item.answer) b.classList.add("is-correct");
          else if (b === btn && !ok) b.classList.add("is-wrong");
        });
        showFeedback(ok, escapeHtml(item.explain));
      });
    });
  }

  function renderCarefulQuiz() {
    const item = state.deck[state.index];
    els.stageContent.innerHTML = `
      <div class="question-head">
        <span class="badge trap-badge">🔍 讀完再選特訓：小心 Both A and B 陷阱！</span>
        <button type="button" class="tts-btn" id="btn-tts">🔊 朗讀題目</button>
      </div>
      <div class="prompt-box">
        <p class="prompt-main" lang="en">${escapeHtml(item.q)}</p>
        <p class="prompt-sub">請把 A、B、C 三個選項都看清楚再決定喔！</p>
      </div>
      <div class="options-grid single-col">
        ${item.options
          .map(
            (opt, idx) => `
          <button type="button" class="choice-btn" data-idx="${idx}">
            <span lang="en">${escapeHtml(opt)}</span>
          </button>`
          )
          .join("")}
      </div>
      <div id="feedback-area"></div>
    `;
    document.getElementById("btn-tts").addEventListener("click", () => speak(item.q));
    els.stageContent.querySelectorAll(".choice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.answered) return;
        state.answered = true;
        const chosen = Number(btn.dataset.idx);
        const ok = chosen === item.correctIndex;
        recordResult(item.id, ok);
        els.stageContent.querySelectorAll(".choice-btn").forEach((b) => {
          b.disabled = true;
          const idx = Number(b.dataset.idx);
          if (idx === item.correctIndex) b.classList.add("is-correct");
          else if (b === btn && !ok) b.classList.add("is-wrong");
        });
        showFeedback(ok, escapeHtml(item.explain));
      });
    });
  }

  // ==================== MISSION 3: HELPFUL VS NOT HELPFUL + LAB ====================
  function renderHelpfulSort() {
    const item = state.deck[state.index];
    els.stageContent.innerHTML = `
      <div class="question-head">
        <span class="badge ${item.isTrap ? "trap-badge" : ""}">
          ${item.isTrap ? "⚠️ 考卷錯題地雷區：看清楚詞義！" : "Wordwall #2/#3 強化版 • 生活摩擦力分類"}
        </span>
        <button type="button" class="tts-btn" id="btn-tts">🔊 朗讀英文</button>
      </div>
      <div class="prompt-box">
        <div class="prompt-icon">${item.icon}</div>
        <p class="prompt-main" lang="en">${escapeHtml(item.text)}</p>
        <p class="prompt-sub">（先想想這個英文片語是什麼意思，再分類！）</p>
      </div>
      <div class="battle-grid">
        <button type="button" class="battle-btn left-theme" data-ans="helpful">
          <span style="font-size:1.7rem;" aria-hidden="true">👍</span>
          <span lang="en">Friction is Helpful</span>
          <span style="font-size:0.84rem; font-weight:600;">神隊友（幫忙我們安全／拿穩）</span>
        </button>
        <button type="button" class="battle-btn right-theme" data-ans="not_helpful">
          <span style="font-size:1.7rem;" aria-hidden="true">👎</span>
          <span lang="en">Friction is Not Helpful</span>
          <span style="font-size:0.84rem; font-weight:600;">搗蛋鬼（磨損／變慢／費力）</span>
        </button>
      </div>
      <div id="feedback-area"></div>
    `;
    document.getElementById("btn-tts").addEventListener("click", () => speak(item.text));
    els.stageContent.querySelectorAll(".battle-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.answered) return;
        state.answered = true;
        const ok = btn.dataset.ans === item.answer;
        recordResult(item.id, ok);
        els.stageContent.querySelectorAll(".battle-btn").forEach((b) => {
          b.disabled = true;
          if (b.dataset.ans === item.answer) b.classList.add("is-correct");
          else if (b === btn && !ok) b.classList.add("is-wrong");
        });
        showFeedback(ok, `<strong>${escapeHtml(item.zh)}</strong> — ${escapeHtml(item.explain)}`);
      });
    });
  }

  function renderPhysicsLab() {
    els.statProgress.textContent = "模擬實驗";
    const surf = DATA.labSurfaces.find((s) => s.id === state.labSurface) || DATA.labSurfaces[0];
    const newtons = Math.round((surf.forcePer100g * state.labSandMass) / 100);
    const maxNewtons = 30;
    const meterScale = Math.min(newtons / maxNewtons, 1);

    els.stageContent.innerHTML = `
      <div class="question-head">
        <span class="badge">🧪 課本 p.91–98 互動斜坡與彈簧秤實驗室</span>
      </div>
      <div class="lab-controls">
        <div class="control-group">
          <div class="control-title">1. Change（改變表面材質 Type of Surface）：</div>
          <div class="chip-group">
            ${DATA.labSurfaces
              .map(
                (s) => `<button type="button" class="lab-chip" data-surf="${s.id}" aria-pressed="${state.labSurface === s.id}">${escapeHtml(s.name)}</button>`
              )
              .join("")}
          </div>
        </div>
        <div class="control-group">
          <div class="control-title">2. Keep the same / Control（設定沙子重量 Mass of Sand）：</div>
          <div class="chip-group">
            ${[100, 200, 300]
              .map(
                (g) => `<button type="button" class="lab-chip" data-mass="${g}" aria-pressed="${state.labSandMass === g}">${g} g</button>`
              )
              .join("")}
          </div>
        </div>
      </div>

      <div class="track-box">
        <div style="display:flex; justify-content:space-between; font-weight:800; font-size:0.92rem; margin-bottom:0.45rem;">
          <span>小車滑行跑道：${escapeHtml(surf.zh)}</span>
          <span>摩擦力等級：${escapeHtml(surf.frictionLevel)}</span>
        </div>
        <div class="surface-strip" style="background:${surf.pattern}; background-size: 16px 16px;">
          <span class="toy-car" id="lab-car" aria-hidden="true">🚗</span>
        </div>
        <div class="forcemeter-bar-wrap">
          <strong style="min-inline-size:150px; font-size:0.92rem;">📏 Forcemeter 拉力讀數：</strong>
          <div class="forcemeter-tube">
            <div class="forcemeter-fill" id="lab-force-fill"></div>
          </div>
          <strong id="lab-newton-readout" style="min-inline-size:65px; text-align:right;">0 N</strong>
        </div>
      </div>

      <div style="display:flex; gap:0.75rem; align-items:center; flex-wrap:wrap;">
        <button type="button" class="primary-btn" id="btn-run-lab">🚀 開始實驗（放開小車＋拉測力計）</button>
        <span id="lab-note" style="font-size:0.92rem; color:var(--text-muted);">${escapeHtml(surf.note)}</span>
      </div>
    `;

    els.stageContent.querySelectorAll("[data-surf]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.labSurface = btn.dataset.surf;
        renderPhysicsLab();
      });
    });
    els.stageContent.querySelectorAll("[data-mass]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.labSandMass = Number(btn.dataset.mass);
        renderPhysicsLab();
      });
    });
    document.getElementById("btn-run-lab").addEventListener("click", () => {
      const car = document.getElementById("lab-car");
      const fill = document.getElementById("lab-force-fill");
      const readout = document.getElementById("lab-newton-readout");
      const strip = car.parentElement;
      const maxTravel = Math.max(strip.clientWidth - 68, 80);
      const targetX = Math.round((maxTravel * surf.carDistancePct) / 100);

      car.style.transitionDuration = "0ms";
      car.style.transform = "translateX(0)";
      fill.style.transform = "scaleX(0)";

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          car.style.transitionDuration = `${surf.carDurationMs}ms`;
          car.style.transform = `translateX(${targetX}px)`;
          fill.style.transform = `scaleX(${meterScale})`;
          readout.textContent = `${newtons} N`;
          playTone("ok");
          announce(`${surf.name} 實驗完成：拉力 ${newtons} 牛頓，滑行距離 ${surf.carDistancePct}%`);
        });
      });
    });
  }

  function showFeedback(ok, htmlMessage) {
    const area = document.getElementById("feedback-area");
    if (!area) return;
    announce(ok ? "答對了！" : "再看一次解析！");
    area.innerHTML = `
      <div class="feedback-banner ${ok ? "ok" : "err"}">
        <div>
          <strong>${ok ? "✅ 太棒了！" : "❌ 沒關係，記住這個關鍵："}</strong>
          <span>${htmlMessage}</span>
        </div>
        <button type="button" class="primary-btn" id="btn-next-q">
          ${state.index + 1 < state.deck.length ? "下一題 ➜" : "看本回合結果 🏆"}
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

  // Global Listeners
  document.querySelectorAll(".mission-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.mission = tab.dataset.mission;
      state.submode = SUBMODES[state.mission][0].id;
      state.masteryOnly = false;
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

  // Native Dialog + closedby fallback for Safari
  els.btnInfo.addEventListener("click", () => els.infoDialog.showModal());
  els.btnCloseDialog.addEventListener("click", () => els.infoDialog.close());
  els.btnOkDialog.addEventListener("click", () => els.infoDialog.close());
  els.btnResetStats.addEventListener("click", () => {
    state.score = 0;
    state.combo = 0;
    state.missed = { vocab: [], "vs-gravity": [], helpful: [] };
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

  // Keyboard shortcuts for binary battle
  document.addEventListener("keydown", (e) => {
    if (els.infoDialog.open) return;
    const isBinary =
      (state.mission === "vs-gravity" && state.submode === "speed") ||
      (state.mission === "helpful" && state.submode === "sort");
    if (!isBinary) return;
    if (e.key === "ArrowLeft") {
      const first = els.stageContent.querySelector(".battle-btn.left-theme");
      if (first && !first.disabled) first.click();
    } else if (e.key === "ArrowRight") {
      const second = els.stageContent.querySelector(".battle-btn.right-theme");
      if (second && !second.disabled) second.click();
    } else if (e.key === "Enter" && state.answered) {
      const nextBtn = document.getElementById("btn-next-q");
      if (nextBtn) nextBtn.click();
    }
  });

  // Init
  els.btnSpeed.setAttribute("aria-pressed", String(state.slowSpeech));
  els.speedLabel.textContent = state.slowSpeech ? "慢速清晰" : "正常語速";
  els.btnSfx.setAttribute("aria-pressed", String(state.sfxEnabled));
  els.sfxLabel.textContent = state.sfxEnabled ? "音效開" : "音效關";
  startRound();
})();
