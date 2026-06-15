const ALL_THEMES_KEY = "todos";

const STORAGE_KEYS = {
  stats: "termoPlusStats",
  themeMode: "termoPlusThemeMode"
};

const GAME_STATE = {
  selectedThemeKey: null,
  actualThemeKey: null,
  selectedLength: 5,
  maxAttempts: 6,
  answer: "",
  hint: "",
  guesses: [],
  finished: false,
  usedHint: false,
  keyboardStatus: {}
};

const STATUS_PRIORITY = {
  absent: 1,
  present: 2,
  correct: 3
};

const elements = {
  homeScreen: document.getElementById("homeScreen"),
  gameScreen: document.getElementById("gameScreen"),
  startForm: document.getElementById("startForm"),
  themeSelect: document.getElementById("themeSelect"),
  lengthSelect: document.getElementById("lengthSelect"),
  attemptsSelect: document.getElementById("attemptsSelect"),
  currentTheme: document.getElementById("currentTheme"),
  message: document.getElementById("message"),
  board: document.getElementById("board"),
  guessForm: document.getElementById("guessForm"),
  guessInput: document.getElementById("guessInput"),
  keyboard: document.getElementById("keyboard"),
  newGameBtn: document.getElementById("newGameBtn"),
  homeBtn: document.getElementById("homeBtn"),
  hintBtn: document.getElementById("hintBtn"),
  giveUpBtn: document.getElementById("giveUpBtn"),
  howToPlayBtn: document.getElementById("howToPlayBtn"),
  howToPlayDialog: document.getElementById("howToPlayDialog"),
  closeHowToPlay: document.getElementById("closeHowToPlay"),
  resultDialog: document.getElementById("resultDialog"),
  resultTitle: document.getElementById("resultTitle"),
  resultText: document.getElementById("resultText"),
  closeResult: document.getElementById("closeResult"),
  playAgainBtn: document.getElementById("playAgainBtn"),
  resultHomeBtn: document.getElementById("resultHomeBtn"),
  playedStat: document.getElementById("playedStat"),
  winsStat: document.getElementById("winsStat"),
  streakStat: document.getElementById("streakStat"),
  bestStreakStat: document.getElementById("bestStreakStat"),
  themeToggle: document.getElementById("themeToggle"),
  installBtn: document.getElementById("installBtn")
};

let deferredInstallPrompt = null;

function normalizeText(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/Ç/g, "C")
    .replace(/ç/g, "c")
    .replace(/[^a-zA-Z]/g, "")
    .toUpperCase();
}

function getStats() {
  const defaultStats = {
    played: 0,
    wins: 0,
    losses: 0,
    streak: 0,
    bestStreak: 0
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.stats));
    return { ...defaultStats, ...saved };
  } catch {
    return defaultStats;
  }
}

function saveStats(stats) {
  localStorage.setItem(STORAGE_KEYS.stats, JSON.stringify(stats));
}

function renderStats() {
  const stats = getStats();
  elements.playedStat.textContent = stats.played;
  elements.winsStat.textContent = stats.wins;
  elements.streakStat.textContent = stats.streak;
  elements.bestStreakStat.textContent = stats.bestStreak;
}

function updateStats(won) {
  const stats = getStats();
  stats.played += 1;

  if (won) {
    stats.wins += 1;
    stats.streak += 1;
    stats.bestStreak = Math.max(stats.bestStreak, stats.streak);
  } else {
    stats.losses += 1;
    stats.streak = 0;
  }

  saveStats(stats);
  renderStats();
}

function getThemeEntries(themeKey) {
  if (themeKey === ALL_THEMES_KEY) {
    return Object.entries(WORD_THEMES);
  }

  const selectedTheme = WORD_THEMES[themeKey];
  return selectedTheme ? [[themeKey, selectedTheme]] : [];
}

function getAvailableLengths(themeKey) {
  const lengths = getThemeEntries(themeKey).flatMap(([, theme]) =>
    theme.words.map((item) => normalizeText(item.word).length)
  );

  return [...new Set(lengths)].sort((a, b) => a - b);
}

function populateThemeSelect() {
  const themeOptions = Object.entries(WORD_THEMES)
    .map(([key, theme]) => `<option value="${key}">${theme.name}</option>`)
    .join("");

  elements.themeSelect.innerHTML = `
    <option value="${ALL_THEMES_KEY}">Todos os temas — escolher aleatório</option>
    ${themeOptions}
  `;
}

function populateLengthSelect() {
  const themeKey = elements.themeSelect.value;
  const lengths = getAvailableLengths(themeKey);
  elements.lengthSelect.innerHTML = lengths
    .map((length) => `<option value="${length}">${length} letras</option>`)
    .join("");

  const preferredLength = lengths.includes(5) ? 5 : lengths[0];
  elements.lengthSelect.value = String(preferredLength);
}

function pickWord(themeKey, length) {
  const candidates = getThemeEntries(themeKey).flatMap(([key, theme]) =>
    theme.words
      .map((item) => ({
        word: normalizeText(item.word),
        hint: item.hint,
        themeKey: key,
        themeName: theme.name
      }))
      .filter((item) => item.word.length === Number(length))
  );

  if (candidates.length === 0) {
    throw new Error("Nenhuma palavra encontrada para esse tema e tamanho.");
  }

  const randomIndex = Math.floor(Math.random() * candidates.length);
  return candidates[randomIndex];
}

function showScreen(screenName) {
  const showHome = screenName === "home";
  elements.homeScreen.classList.toggle("active", showHome);
  elements.gameScreen.classList.toggle("active", !showHome);
}

function startGame(options = {}) {
  const themeKey = options.themeKey || elements.themeSelect.value;
  const length = Number(options.length || elements.lengthSelect.value);
  const attempts = Number(options.attempts || elements.attemptsSelect.value);
  const selected = pickWord(themeKey, length);

  GAME_STATE.selectedThemeKey = themeKey;
  GAME_STATE.actualThemeKey = selected.themeKey;
  GAME_STATE.selectedLength = length;
  GAME_STATE.maxAttempts = attempts;
  GAME_STATE.answer = selected.word;
  GAME_STATE.hint = selected.hint;
  GAME_STATE.guesses = [];
  GAME_STATE.finished = false;
  GAME_STATE.usedHint = false;
  GAME_STATE.keyboardStatus = {};

  elements.currentTheme.textContent = themeKey === ALL_THEMES_KEY
    ? `Todos os temas · ${selected.themeName}`
    : selected.themeName;
  elements.guessInput.value = "";
  elements.guessInput.maxLength = length;
  elements.guessInput.placeholder = `${length} letras`;
  elements.guessInput.disabled = false;
  elements.hintBtn.disabled = false;
  elements.giveUpBtn.disabled = false;
  setMessage(`Digite uma palavra com ${length} letras.`, "neutral");

  renderBoard();
  renderKeyboard();
  showScreen("game");
  elements.guessInput.focus();
}

function setMessage(text, type = "neutral") {
  elements.message.textContent = text;
  elements.message.className = `message ${type}`;
}

function renderBoard() {
  elements.board.innerHTML = "";
  elements.board.style.setProperty("--word-length", GAME_STATE.selectedLength);

  for (let row = 0; row < GAME_STATE.maxAttempts; row += 1) {
    const rowElement = document.createElement("div");
    rowElement.className = "board-row";

    const guess = GAME_STATE.guesses[row];

    for (let col = 0; col < GAME_STATE.selectedLength; col += 1) {
      const tile = document.createElement("div");
      tile.className = "tile";
      tile.textContent = guess ? guess.word[col] : "";
      tile.setAttribute("aria-label", guess ? `Letra ${guess.word[col]}` : "Letra vazia");

      if (guess) {
        tile.classList.add(guess.result[col]);
      }

      rowElement.appendChild(tile);
    }

    elements.board.appendChild(rowElement);
  }
}

function evaluateGuess(guess, answer) {
  const result = Array(guess.length).fill("absent");
  const answerLetters = answer.split("");

  for (let index = 0; index < guess.length; index += 1) {
    if (guess[index] === answer[index]) {
      result[index] = "correct";
      answerLetters[index] = null;
    }
  }

  for (let index = 0; index < guess.length; index += 1) {
    if (result[index] === "correct") continue;

    const foundIndex = answerLetters.indexOf(guess[index]);
    if (foundIndex !== -1) {
      result[index] = "present";
      answerLetters[foundIndex] = null;
    }
  }

  return result;
}

function updateKeyboardStatus(guess, result) {
  guess.split("").forEach((letter, index) => {
    const currentStatus = GAME_STATE.keyboardStatus[letter];
    const newStatus = result[index];

    if (!currentStatus || STATUS_PRIORITY[newStatus] > STATUS_PRIORITY[currentStatus]) {
      GAME_STATE.keyboardStatus[letter] = newStatus;
    }
  });
}

function renderKeyboard() {
  const rows = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
  elements.keyboard.innerHTML = "";

  rows.forEach((row) => {
    const rowElement = document.createElement("div");
    rowElement.className = "keyboard-row";

    row.split("").forEach((letter) => {
      const keyButton = document.createElement("button");
      keyButton.type = "button";
      keyButton.textContent = letter;
      keyButton.className = `key ${GAME_STATE.keyboardStatus[letter] || ""}`;
      keyButton.addEventListener("click", () => addLetterToInput(letter));
      rowElement.appendChild(keyButton);
    });

    elements.keyboard.appendChild(rowElement);
  });
}

function addLetterToInput(letter) {
  if (GAME_STATE.finished) return;
  if (elements.guessInput.value.length >= GAME_STATE.selectedLength) return;
  elements.guessInput.value = normalizeText(elements.guessInput.value + letter);
  elements.guessInput.focus();
}

function submitGuess(rawGuess) {
  if (GAME_STATE.finished) return;

  const guess = normalizeText(rawGuess);

  if (guess.length !== GAME_STATE.selectedLength) {
    setMessage(`A palavra precisa ter exatamente ${GAME_STATE.selectedLength} letras.`, "error");
    return;
  }

  const result = evaluateGuess(guess, GAME_STATE.answer);
  GAME_STATE.guesses.push({ word: guess, result });
  updateKeyboardStatus(guess, result);
  renderBoard();
  renderKeyboard();
  elements.guessInput.value = "";

  if (guess === GAME_STATE.answer) {
    endGame(true);
    return;
  }

  if (GAME_STATE.guesses.length >= GAME_STATE.maxAttempts) {
    endGame(false);
    return;
  }

  const remaining = GAME_STATE.maxAttempts - GAME_STATE.guesses.length;
  setMessage(`Boa tentativa. Restam ${remaining} tentativa(s).`, "neutral");
}

function endGame(won) {
  GAME_STATE.finished = true;
  elements.guessInput.disabled = true;
  elements.hintBtn.disabled = true;
  elements.giveUpBtn.disabled = true;
  updateStats(won);

  if (won) {
    setMessage("Parabéns! Você acertou a palavra.", "success");
    showResult("Vitória!", `Você acertou: ${GAME_STATE.answer}.`);
  } else {
    setMessage(`Fim de jogo. A palavra era ${GAME_STATE.answer}.`, "error");
    showResult("Fim de jogo", `A palavra correta era: ${GAME_STATE.answer}.`);
  }
}

function showResult(title, text) {
  elements.resultTitle.textContent = title;
  elements.resultText.textContent = text;
  elements.resultDialog.showModal();
}

function closeDialog(dialog) {
  if (dialog.open) dialog.close();
}

function applyThemeMode(mode) {
  document.documentElement.dataset.theme = mode;
  elements.themeToggle.textContent = mode === "dark" ? "☀️" : "🌙";
  localStorage.setItem(STORAGE_KEYS.themeMode, mode);
}

function loadThemeMode() {
  const saved = localStorage.getItem(STORAGE_KEYS.themeMode);
  if (saved === "dark" || saved === "light") {
    applyThemeMode(saved);
    return;
  }

  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyThemeMode(prefersDark ? "dark" : "light");
}

function setupPwaInstall() {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    elements.installBtn.classList.remove("hidden");
  });

  elements.installBtn.addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    elements.installBtn.classList.add("hidden");
  });

  window.addEventListener("appinstalled", () => {
    elements.installBtn.classList.add("hidden");
    deferredInstallPrompt = null;
  });
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/service-worker.js").catch((error) => {
        console.warn("Service worker não registrado:", error);
      });
    });
  }
}

function bindEvents() {
  elements.themeSelect.addEventListener("change", populateLengthSelect);

  elements.startForm.addEventListener("submit", (event) => {
    event.preventDefault();
    startGame();
  });

  elements.guessInput.addEventListener("input", () => {
    elements.guessInput.value = normalizeText(elements.guessInput.value).slice(0, GAME_STATE.selectedLength);
  });

  elements.guessForm.addEventListener("submit", (event) => {
    event.preventDefault();
    submitGuess(elements.guessInput.value);
  });

  elements.newGameBtn.addEventListener("click", () => {
    startGame({
      themeKey: GAME_STATE.selectedThemeKey,
      length: GAME_STATE.selectedLength,
      attempts: GAME_STATE.maxAttempts
    });
  });

  elements.homeBtn.addEventListener("click", () => {
    showScreen("home");
    renderStats();
  });

  elements.hintBtn.addEventListener("click", () => {
    if (GAME_STATE.usedHint) return;
    GAME_STATE.usedHint = true;
    elements.hintBtn.disabled = true;
    setMessage(`Dica: ${GAME_STATE.hint}`, "hint");
  });

  elements.giveUpBtn.addEventListener("click", () => {
    if (!GAME_STATE.finished && confirm("Deseja realmente desistir da partida?")) {
      endGame(false);
    }
  });

  elements.howToPlayBtn.addEventListener("click", () => elements.howToPlayDialog.showModal());
  elements.closeHowToPlay.addEventListener("click", () => closeDialog(elements.howToPlayDialog));
  elements.closeResult.addEventListener("click", () => closeDialog(elements.resultDialog));

  elements.playAgainBtn.addEventListener("click", () => {
    closeDialog(elements.resultDialog);
    startGame({
      themeKey: GAME_STATE.selectedThemeKey,
      length: GAME_STATE.selectedLength,
      attempts: GAME_STATE.maxAttempts
    });
  });

  elements.resultHomeBtn.addEventListener("click", () => {
    closeDialog(elements.resultDialog);
    showScreen("home");
    renderStats();
  });

  elements.themeToggle.addEventListener("click", () => {
    const current = document.documentElement.dataset.theme;
    applyThemeMode(current === "dark" ? "light" : "dark");
  });
}

function init() {
  populateThemeSelect();
  populateLengthSelect();
  renderStats();
  loadThemeMode();
  bindEvents();
  setupPwaInstall();
  registerServiceWorker();
}

init();
