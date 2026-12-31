(function () {
  const app = document.getElementById("app");
  // Результати зберігає Progress (localStorage і синхронізація з хмарою).
  let session = null;
  let view = "catalog";

  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const shuffle = (list) => {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  // ---------- Звук і копіювання ----------
  const ICON_SPEAK =
    '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
  const ICON_COPY =
    '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h11v14z"/></svg>';
  const ICON_TRANSLATE =
    '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="m12.9 15.1-2.5-2.5.03-.03A17.5 17.5 0 0 0 14.1 6H17V4h-7V2H8v2H1v2h11.2A15.7 15.7 0 0 1 9 11.4 15.6 15.6 0 0 1 6.7 8h-2a17.6 17.6 0 0 0 3 4.6l-5.1 5L4 19l5-5 3.1 3.1.8-2zM18.5 10h-2L12 22h2l1.1-3h4.8l1.1 3h2l-4.5-12zm-2.6 7 1.6-4.3 1.6 4.3h-3.2z"/></svg>';
  const ICON_OK =
    '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg>';

  const synth = "speechSynthesis" in window ? window.speechSynthesis : null;
  let voice = null;
  const speakButtons = new Set();

  function pickVoice() {
    if (!synth) return;
    const voices = synth.getVoices().filter((v) => v.lang.toLowerCase().startsWith("es"));
    // Запасний голос: якісні назви першими, жартівливі системні голоси останніми.
    const good = /premium|enhanced|natural|google|m[oó]nica|paulina|jorge|diego|juan/i;
    const novelty = /eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|albert|bad|bells|boing|bubbles|cellos|zarvox/i;
    const rank = (v) => {
      const lang = v.lang.replace("_", "-").toLowerCase();
      return (
        (lang === "es-es" ? 0 : lang === "es-mx" ? 1 : 2) +
        (good.test(v.name) ? -10 : 0) +
        (novelty.test(v.name) ? 10 : 0)
      );
    };
    voices.sort((a, b) => rank(a) - rank(b));
    voice = voices[0] || null;
    updateSpeakButtons();
  }
  const { cleanSpeech, hasWords } = window.SpeechText;
  const manifest = window.AUDIO_MANIFEST || {};
  const GAP_MS = 350; // пауза на місці пропуску
  let playToken = 0;
  let currentAudio = null;
  let playbackRate = 1; // 0.75 у повільному режимі лексики

  const canSpeak = () => Object.keys(manifest).length > 0 || Boolean(voice);

  function updateSpeakButtons() {
    speakButtons.forEach((btn) => { btn.hidden = !canSpeak(); });
  }

  function stopSpeaking() {
    playToken++;
    if (currentAudio) {
      currentAudio.pause();
      currentAudio = null;
    }
    if (synth) synth.cancel();
  }

  function playFile(url, token) {
    return new Promise((resolve, reject) => {
      const audio = new Audio(url);
      audio.playbackRate = playbackRate;
      currentAudio = audio;
      audio.addEventListener("ended", () => resolve());
      audio.addEventListener("error", () => reject(new Error("audio error")));
      audio.play().catch(reject);
    }).finally(() => {
      if (token === playToken) currentAudio = null;
    });
  }

  function speakWithVoice(parts) {
    if (!synth || !voice) return;
    parts.forEach((part) => {
      const utter = new SpeechSynthesisUtterance(part);
      utter.voice = voice;
      utter.lang = voice.lang;
      utter.rate = playbackRate < 1 ? 0.75 : 0.9;
      synth.speak(utter);
    });
  }

  // parts — масив фрагментів. Між фрагментами звучить пауза (місце пропуску).
  // Спершу граємо готові mp3. Якщо файлу немає або відтворення не вдалося,
  // читаємо через голос браузера.
  async function speak(parts) {
    stopSpeaking();
    const token = playToken;
    const texts = parts.map((p) => p.trim()).filter(hasWords);
    const urls = texts.map((t) => manifest[t]);
    if (urls.length && urls.every(Boolean)) {
      try {
        for (let i = 0; i < urls.length; i++) {
          if (token !== playToken) return;
          await playFile(urls[i], token);
          if (i < urls.length - 1) await new Promise((r) => setTimeout(r, GAP_MS));
        }
        return;
      } catch (err) {
        if (token !== playToken) return;
      }
    }
    if (token === playToken) speakWithVoice(texts);
  }

  if (synth) {
    pickVoice();
    synth.addEventListener("voiceschanged", pickVoice);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.append(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
  }

  function toolButton(icon, label, key) {
    const btn = el("button", "tool");
    btn.type = "button";
    btn.title = label;
    btn.setAttribute("aria-label", label);
    btn.innerHTML = icon;
    if (key) {
      window.Hotkeys.bind(btn, key, label.toLowerCase(), { badge: false });
      btn.title = label + " (" + window.Hotkeys.keyName(key) + ")";
    }
    return btn;
  }

  // getCopy() повертає текст для копіювання. getSpeak() повертає масив фрагментів.
  // Якщо передано trEl, додаємо кнопку, яка показує або ховає переклад.
  function tools(getCopy, getSpeak, trEl) {
    const box = el("span", "tools");
    const play = toolButton(ICON_SPEAK, "Прослухати", "r");
    play.hidden = !canSpeak();
    speakButtons.add(play);
    play.addEventListener("click", () => speak(getSpeak().map(cleanSpeech)));
    const copy = toolButton(ICON_COPY, "Копіювати", "c");
    copy.addEventListener("click", async () => {
      await copyText(getCopy());
      copy.innerHTML = ICON_OK;
      copy.classList.add("copied");
      setTimeout(() => {
        copy.innerHTML = ICON_COPY;
        copy.classList.remove("copied");
      }, 1200);
    });
    box.append(play, copy);
    if (trEl) {
      const tr = toolButton(ICON_TRANSLATE, "Переклад", "t");
      tr.setAttribute("aria-pressed", "false");
      tr.addEventListener("click", () => {
        const open = trEl.hidden;
        trEl.hidden = !open;
        tr.classList.toggle("active", open);
        tr.setAttribute("aria-pressed", String(open));
      });
      box.append(tr);
      box.trButton = tr;
    }
    return box;
  }

  // Показує переклад і вмикає кнопку. Викликається, коли відповідь уже дана.
  function revealTranslation(trEl, box) {
    trEl.hidden = false;
    if (box && box.trButton) {
      box.trButton.hidden = false;
      box.trButton.classList.add("active");
      box.trButton.setAttribute("aria-pressed", "true");
    }
  }

  function translationEl(text) {
    const node = el("div", "translation", text);
    node.hidden = true;
    return node;
  }

  // Хук виходу: ігри ставлять сюди зупинку таймера. show() викликає його, showKeep() ні.
  let leaveHook = null;
  const runLeave = () => {
    if (leaveHook) {
      const fn = leaveHook;
      leaveHook = null;
      fn();
    }
  };
  const showKeep = (...nodes) => {
    stopSpeaking();
    keys.clear();
    speakButtons.forEach((btn) => {
      if (!btn.isConnected) speakButtons.delete(btn);
    });
    app.replaceChildren(...nodes);
    window.scrollTo(0, 0);
    app.focus();
  };
  const show = (...nodes) => {
    runLeave();
    showKeep(...nodes);
  };

  // ---------- Гарячі клавіші (hotkeys.js) ----------
  const keys = window.Hotkeys;
  const bind = keys.bind;

  const SUBJECT_STORAGE_KEY = "sp_grammar_subject_v1";
  const SUBJECTS_LIST =
    Array.isArray(window.SUBJECTS) && window.SUBJECTS.length
      ? window.SUBJECTS
      : [
          {
            id: "pista",
            title: "DGT · Pista (A2)",
            shortTitle: "DGT Pista",
            brand: "Gramática · DGT Pista",
            tagline: "Іспанська для уроків із інструктором мотошколи",
            vocabKind: "Лексика · Іспит A2",
            vocabHeading: "Слова для pista",
            vocabHint: "Натисніть динамік, щоб прослухати іспанську вимову. Під перекладом — приклад із майданчика.",
            progressPrefix: "",
            lessons: typeof LESSONS !== "undefined" ? LESSONS : [],
            vocabulary: typeof VOCABULARY !== "undefined" ? VOCABULARY : [],
          },
        ];

  function loadInitialSubjectId() {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = params.get("subject");
      if (fromUrl && SUBJECTS_LIST.some((s) => s.id === fromUrl)) return fromUrl;
    } catch (err) {
      // Ігноруємо помилки URLSearchParams.
    }
    try {
      const saved = localStorage.getItem(SUBJECT_STORAGE_KEY);
      if (saved && SUBJECTS_LIST.some((s) => s.id === saved)) return saved;
    } catch (err) {
      // localStorage може бути недоступним.
    }
    return SUBJECTS_LIST[0].id;
  }

  let activeSubjectId = loadInitialSubjectId();

  function currentSubject() {
    return SUBJECTS_LIST.find((s) => s.id === activeSubjectId) || SUBJECTS_LIST[0];
  }

  function currentLessons() {
    return currentSubject().lessons || [];
  }

  function currentVocab() {
    return currentSubject().vocabulary || [];
  }

  function lessonProgressKey(index) {
    const prefix = currentSubject().progressPrefix || "";
    return prefix ? prefix + index : index;
  }

  function vocabProgressKey() {
    const prefix = currentSubject().progressPrefix || "";
    return prefix + "vocab";
  }

  function applySubjectHeader() {
    const subj = currentSubject();
    document.title = subj.brand;
    const brand = document.getElementById("home-link");
    if (brand) brand.textContent = subj.brand;
    const tagline = document.getElementById("tagline");
    if (tagline) tagline.textContent = subj.tagline;
    const select = document.getElementById("subject-select");
    if (select && select.value !== subj.id) select.value = subj.id;
  }

  function selectSubject(id) {
    if (!SUBJECTS_LIST.some((s) => s.id === id)) return;
    activeSubjectId = id;
    try {
      localStorage.setItem(SUBJECT_STORAGE_KEY, id);
    } catch (err) {
      // Ігноруємо недоступний localStorage.
    }
    applySubjectHeader();
    const inVocab = view.startsWith("vocab");
    if (view.startsWith("games")) renderGames();
    else if (view === "vocab-dict") renderVocabDictionary();
    else if (inVocab) renderVocabSetup();
    else renderCatalog();
  }

  function nextSubject() {
    const i = SUBJECTS_LIST.findIndex((s) => s.id === activeSubjectId);
    return SUBJECTS_LIST[(i + 1) % SUBJECTS_LIST.length];
  }

  function renderSubjectBar() {
    const bar = el("div", "subject-bar");
    bar.setAttribute("role", "tablist");
    bar.setAttribute("aria-label", "Вибір теми");
    SUBJECTS_LIST.forEach((subj) => {
      const btn = el("button", "subject-chip" + (subj.id === activeSubjectId ? " active" : ""), subj.title);
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", subj.id === activeSubjectId ? "true" : "false");
      btn.addEventListener("click", () => {
        if (subj.id !== activeSubjectId) selectSubject(subj.id);
      });
      if (subj === nextSubject()) bind(btn, "alt+t", "наступна тема");
      bar.append(btn);
    });
    return bar;
  }

  const VOCAB_TYPES = [
    { id: "es-uk", title: "Іспанська → Українська", hint: "Бачите іспанське слово, обираєте переклад" },
    { id: "uk-es", title: "Українська → Іспанська", hint: "Обираєте іспанський переклад" },
    { id: "listen-uk", title: "Аудіювання", hint: "Чуєте слово без тексту, обираєте переклад" },
    { id: "type-es", title: "Написати іспанською", hint: "Бачите українське слово, вводите іспанське" },
  ];

  let vocabSettings = {
    types: { "es-uk": true, "uk-es": true, "listen-uk": true, "type-es": true },
    count: 20,
    slowSpeech: false,
    autoPlay: true,
  };
  let vocabSession = null;
  let reviewSession = null;
  let reviewTimerId = null;
  let vocabNotice = "";

  const SRS = window.VocabSrs;

  function clearReviewTimer() {
    if (reviewTimerId !== null) {
      clearInterval(reviewTimerId);
      reviewTimerId = null;
    }
  }

  function formatReviewWhen(ts) {
    if (ts === null || ts === undefined) return "";
    const now = Date.now();
    const diff = ts - now;
    if (diff <= 0) return "можна повторити зараз";
    const min = 60 * 1000;
    const hour = 60 * min;
    const day = 24 * hour;
    if (diff < hour) return "через " + Math.max(1, Math.ceil(diff / min)) + " хв";
    if (diff < day) return "через " + Math.max(1, Math.ceil(diff / hour)) + " год";
    return "через " + Math.max(1, Math.ceil(diff / day)) + " д";
  }

  function vocabQuizPool() {
    return currentVocab().filter((w) => Progress.vocabStatus(w.es) !== "learned");
  }

  function appendVocabResetControls(panel, options) {
    options = options || {};
    panel.append(el("div", "field-label", "Скинути прогрес"));
    const row = el("div", "chip-row");
    let resetNumber = 0;
    const addBtn = (label, confirmText, run) => {
      const btn = el("button", "chip chip-reset", label);
      btn.type = "button";
      bind(btn, "shift+" + ++resetNumber, "скинути прогрес");
      btn.addEventListener("click", () => {
        if (!confirm(confirmText)) return;
        const n = run();
        vocabNotice = n ? "Скинуто записів: " + n : "Немає записів для скидання.";
        if (options.onDone) options.onDone();
        else renderVocabSetup();
      });
      row.append(btn);
    };
    const subjectWordsByStatus = (status) =>
      currentVocab()
        .filter((w) => Progress.vocabStatus(w.es) === status)
        .map((w) => w.es);
    addBtn(
      "На стадії",
      "Скинути прогрес для всіх слів «На стадії» у цій темі?",
      () => Progress.resetVocabWords(subjectWordsByStatus("learning"))
    );
    addBtn(
      "Вивчені",
      "Скинути прогрес для всіх вивчених слів у цій темі?",
      () => Progress.resetVocabWords(subjectWordsByStatus("learned"))
    );
    if (options.getShownWords) {
      addBtn(
        "Показані зараз",
        "Скинути прогрес для слів у поточному списку?",
        () => Progress.resetVocabWords(options.getShownWords())
      );
    }
    addBtn(
      "Усі слова теми",
      "Скинути прогрес вивчення для всіх слів цієї теми?",
      () => Progress.resetVocabWords(currentVocab().map((w) => w.es))
    );
    panel.append(row);
  }

  function applyVocabSpeechRate() {
    playbackRate = vocabSettings.slowSpeech ? 0.75 : 1;
  }

  function speakSpanish(text) {
    applyVocabSpeechRate();
    speak([cleanSpeech(text)]);
  }

  function normalizeEs(text) {
    return String(text || "")
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[¿?¡!.,;:]/g, "")
      .replace(/\s*\/\s*/g, "/")
      .replace(/\s+/g, " ")
      .trim();
  }

  // Приймаємо повний рядок, будь-який варіант через «/», а також текст без дужок.
  function matchesEsAnswer(typed, target) {
    const n = normalizeEs(typed);
    if (!n) return false;
    const raw = String(target || "");
    const variants = new Set();
    const addVariants = (text) => {
      const t = normalizeEs(text);
      variants.add(t);
      t.split("/").map((p) => p.trim()).filter(Boolean).forEach((p) => variants.add(p));
    };
    addVariants(raw);
    const stripped = raw.replace(/\s*\([^)]*\)/g, "");
    addVariants(stripped);
    (raw.match(/\(([^)]*)\)/g) || []).forEach((m) => addVariants(m.slice(1, -1)));
    return variants.has(n);
  }

  function setTopNav(section) {
    const grammarBtn = document.getElementById("nav-grammar");
    const vocabBtn = document.getElementById("nav-vocab");
    const gamesBtn = document.getElementById("nav-games");
    if (!grammarBtn || !vocabBtn) return;
    grammarBtn.classList.toggle("active", section === "grammar");
    vocabBtn.classList.toggle("active", section === "vocab");
    if (gamesBtn) gamesBtn.classList.toggle("active", section === "games");
  }

  // ---------- Ігри та XP ----------
  function renderGames() {
    clearReviewTimer();
    session = null;
    vocabSession = null;
    reviewSession = null;
    playbackRate = 1;
    applySubjectHeader();
    gamesApi.renderHub();
  }

  function updateXpBox() {
    const box = document.getElementById("xp-box");
    if (!box) return;
    const s = Progress.xpStats();
    box.textContent = "Рів. " + s.level + " · Серія " + s.streak + " д. · " + Math.min(s.today, s.goal) + "/" + s.goal + " XP";
    box.title = "Усього XP: " + s.total;
    box.classList.toggle("goal", s.today >= s.goal);
  }

  function renderCatalog() {
    clearReviewTimer();
    session = null;
    vocabSession = null;
    reviewSession = null;
    view = "catalog";
    playbackRate = 1;
    setTopNav("grammar");
    applySubjectHeader();
    const subj = currentSubject();
    const lessons = currentLessons();
    const vocab = currentVocab();
    const nodes = [renderSubjectBar()];

    const vocabPromo = el("button", "card vocab-promo");
    vocabPromo.type = "button";
    vocabPromo.append(el("div", "num", subj.shortTitle));
    vocabPromo.append(el("div", "name", subj.vocabKind));
    const vocabScore = el("div", "score", "Слів: " + vocab.length + " · Тест, аудіювання, словник");
    const vocabBest = Progress.getBest(vocabProgressKey());
    if (vocabBest !== undefined) {
      vocabScore.textContent = "Найкращий результат: " + vocabBest + " · Слів: " + vocab.length;
      vocabPromo.classList.add("done");
    }
    vocabPromo.append(vocabScore);
    vocabPromo.addEventListener("click", renderVocabSetup);
    bind(vocabPromo, "v", "лексика теми");
    nodes.push(vocabPromo);
    const lessonCards = new Map();

    nodes.push(el("h1", null, "Граматика · " + subj.shortTitle));
    Object.keys(LEVELS).forEach((key) => {
      const grid = el("div", "grid");
      lessons.forEach((lesson, index) => {
        if (lesson.level !== key) return;
        const card = el("button", "card");
        card.type = "button";
        card.append(el("div", "num", "Урок " + (index + 1)));
        card.append(el("div", "name", lesson.title));
        const score = el("div", "score", "Вправ: " + lesson.ex.length + " · Ще не пройдено");
        const saved = Progress.getBest(lessonProgressKey(index));
        if (saved !== undefined) {
          score.textContent = "Найкращий результат: " + saved + " з " + lesson.ex.length;
          card.classList.add("done");
        }
        card.append(score);
        card.addEventListener("click", () => renderIntro(index));
        lessonCards.set(index + 1, card);
        grid.append(card);
      });
      if (grid.children.length) {
        nodes.push(el("h2", null, LEVELS[key]));
        nodes.push(grid);
      }
    });
    show(...nodes);
    pickByNumber(lessonCards);
  }

  // Номер уроку набирається цифрами, Enter відкриває вибрану картку.
  function pickByNumber(cards) {
    const max = Math.max(0, ...cards.keys());
    let buffer = "";
    let timer = null;
    const select = (value) => {
      clearTimeout(timer);
      cards.forEach((card) => card.classList.remove("hk-picked"));
      buffer = value;
      const card = cards.get(Number(buffer));
      if (!card) return;
      card.classList.add("hk-picked");
      card.scrollIntoView({ block: "center" });
      timer = setTimeout(() => select(""), 4000);
    };
    keys.screen({
      actions: [{ key: "enter", label: "урок за номером (набрати 1–" + max + ")", run: () => {} }],
      onKey: (combo) => {
        if (/^\d$/.test(combo || "")) select(keys.pushDigit(buffer, combo, max));
        else if (buffer && combo === "enter") cards.get(Number(buffer)).click();
        else if (buffer && combo === "esc") select("");
        else return false;
        return true;
      },
    });
  }

  function renderIntro(index) {
    view = "other";
    setTopNav("grammar");
    const lesson = currentLessons()[index];
    const rule = el("div", "panel rule");
    rule.append(el("strong", null, "Правило"));
    (lesson.rules || [lesson.rule]).forEach((text) => rule.append(el("p", null, text)));

    if (lesson.forms) {
      const [head, ...rows] = lesson.forms.map((line) => line.split("|"));
      const table = el("table", "forms");
      const thead = el("thead");
      const headRow = el("tr");
      head.forEach((cell) => headRow.append(el("th", null, cell)));
      thead.append(headRow);
      const tbody = el("tbody");
      rows.forEach((cells) => {
        const row = el("tr");
        cells.forEach((cell, i) => row.append(el(i === 0 ? "th" : "td", null, cell)));
        tbody.append(row);
      });
      table.append(thead, tbody);
      const wrap = el("div", "table-wrap");
      wrap.append(table);
      rule.append(wrap);
    }

    if (lesson.compare && lesson.compare.length) {
      rule.append(el("strong", "subhead", "Порівняння з українською та англійською"));
      const compareList = el("ul", "compare");
      lesson.compare.forEach((text) => compareList.append(el("li", null, text)));
      rule.append(compareList);
    }

    const allExamples = [
      [lesson.example, lesson.exampleTr],
      ...(lesson.examples || []).map((text, i) => [text, (lesson.examplesTr || [])[i]]),
    ];
    rule.append(el("strong", "subhead", allExamples.length > 1 ? "Приклади" : "Приклад"));
    allExamples.forEach(([esText, ukText]) => {
      const exampleRow = el("p", "phrase example");
      exampleRow.append(
        el("span", "phrase-text", esText),
        tools(() => esText, () => [esText])
      );
      rule.append(keys.scope(exampleRow));
      if (ukText) rule.append(el("p", "translation", ukText));
    });

    if (lesson.mistakes && lesson.mistakes.length) {
      rule.append(el("strong", "subhead", "Типові помилки"));
      const list = el("ul", "mistakes");
      lesson.mistakes.forEach((text) => list.append(el("li", null, text)));
      rule.append(list);
    }

    const start = el("button", "btn", "Почати вправи");
    start.type = "button";
    start.addEventListener("click", () => startLesson(index));
    bind(start, "enter", "почати вправи");
    const back = el("button", "btn secondary", "До списку тем");
    back.type = "button";
    back.addEventListener("click", renderCatalog);
    bind(back, "esc", "до списку тем");
    const actions = el("div", "actions");
    actions.append(start, back);

    show(
      el("div", "kind", LEVELS[lesson.level] + " · Урок " + (index + 1)),
      el("h1", null, lesson.title),
      rule,
      actions
    );
  }

  function startLesson(index) {
    view = "other";
    setTopNav("grammar");
    session = { index, step: 0, score: 0 };
    renderExercise();
  }

  function renderExercise() {
    const lesson = currentLessons()[session.index];
    const ex = lesson.ex[session.step];
    const options = shuffle([ex.a, ...ex.wrong]);
    let answered = false;
    let goNext = null;

    const bar = el("div", "progress");
    const fill = el("div");
    fill.style.width = (session.step / lesson.ex.length) * 100 + "%";
    bar.append(fill);

    const panel = el("div", "panel");
    // Текст питання. Для діалогу прибираємо підпис «Instructor:» перед озвучуванням.
    // Для озвучення прибираємо підпис «Instructor:», дужки й стрілки (cleanSpeech).
    const spoken = cleanSpeech(ex.q);
    const questionText = el("span", "phrase-text", ex.q);
    const questionRow = el("div", "question phrase");
    // Переклад питання. Для пропуску він містить відповідь, тому з'являється лише після неї.
    const questionTr = ex.tr ? translationEl(ex.tr) : null;
    const questionTools = tools(
      () => (answered && ex.type === "gap" ? ex.q.replace("___", ex.a) : ex.q),
      () => (answered ? [spoken.replace("___", ex.a)] : spoken.split("___")),
      questionTr
    );
    if (questionTr && ex.type === "gap") questionTools.trButton.hidden = true;
    questionRow.append(questionText, questionTools);
    keys.scope(questionRow);
    panel.append(
      el("div", "kind", ex.type === "gap" ? "Заповніть пропуск" : "Виберіть репліку"),
      questionRow
    );
    if (questionTr) panel.append(questionTr);

    // Переклад варіантів відповіді: [правильний, хибний 1, хибний 2].
    const optionTr = {};
    if (ex.optionsTr) [ex.a, ...ex.wrong].forEach((opt, i) => { optionTr[opt] = ex.optionsTr[i]; });
    const optionTranslations = [];
    const list = el("div", "options");
    const feedback = el("div");
    const buttons = [];

    options.forEach((text, idx) => {
      const btn = el("button", "opt");
      btn.type = "button";
      btn.dataset.answer = text;
      btn.append(el("span", "opt-num", String(idx + 1)), el("span", "opt-text", text));
      bind(btn, String(idx + 1), "вибір", { badge: false });
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const ok = text === ex.a;
        if (ok) {
          session.score++;
          Progress.addXp(5);
        }
        Progress.recordAnswer(lessonProgressKey(session.index), session.step, ok, text);
        if (ex.type === "gap") questionText.textContent = ex.q.replace("___", ex.a);
        if (questionTr) revealTranslation(questionTr, questionTools);
        optionTranslations.forEach(([node]) => { node.hidden = false; });
        buttons.forEach((b) => {
          b.disabled = true;
          if (b.dataset.answer === ex.a) b.classList.add("correct");
          else if (b === btn && !ok) b.classList.add("wrong");
          else b.classList.add("dim");
        });
        feedback.className = "feedback " + (ok ? "ok" : "bad");
        const prefix = ok ? "Правильно. " : "Неправильно. Правильно: «" + ex.a + "». ";
        const lines = String(ex.e || "").split("\n").filter(Boolean);
        feedback.replaceChildren(
          ...(lines.length ? lines : [""]).map((line, lineIdx) =>
            el(
              "p",
              lineIdx > 0 && /^(УКР\s*\/\s*ENG|Порівняння)/i.test(line) ? "compare-note" : null,
              (lineIdx === 0 ? prefix : "") + line
            )
          )
        );
        const last = session.step === lesson.ex.length - 1;
        const next = bind(el("button", "btn", last ? "Показати результат" : "Далі"), "enter", "далі");
        next.type = "button";
        goNext = () => {
          if (!answered) return;
          if (last) return renderResult();
          session.step++;
          renderExercise();
        };
        next.addEventListener("click", goNext);
        const actions = el("div", "actions");
        actions.append(next);
        panel.append(actions);
        next.focus();
      });
      buttons.push(btn);
      const row = el("div", "opt-row");
      row.append(btn, tools(() => text, () => [text]));
      keys.scope(row);
      const block = el("div", "opt-block");
      block.append(row);
      if (optionTr[text]) {
        // Переклад варіантів видно лише після відповіді, бо він показує, що в хибних варіантах не так.
        const trNode = translationEl(optionTr[text]);
        block.append(trNode);
        optionTranslations.push([trNode]);
      }
      list.append(block);
    });

    panel.append(list, feedback);
    show(
      el("div", "kind", lesson.title + " · " + (session.step + 1) + " з " + lesson.ex.length),
      bar,
      panel
    );

  }

  function renderResult() {
    const { index, score } = session;
    const lessons = currentLessons();
    const lesson = lessons[index];
    setTopNav("grammar");
    Progress.recordLesson(lessonProgressKey(index), score);

    const panel = el("div", "panel");
    panel.append(
      el("div", "kind", "Результат"),
      el("div", "big", score + " з " + lesson.ex.length),
      el("p", null, score === lesson.ex.length ? "Усі відповіді правильні." : "Повторіть урок, щоб закріпити правило.")
    );
    const again = el("button", "btn", "Повторити урок");
    again.type = "button";
    again.addEventListener("click", () => startLesson(index));
    bind(again, "enter", "повторити урок");
    const list = el("button", "btn secondary", "До списку тем");
    list.type = "button";
    list.addEventListener("click", renderCatalog);
    bind(list, "esc", "до списку тем");
    const actions = el("div", "actions");
    actions.append(again, list);
    gamesApi.lessonGames(index).forEach((game, i) => {
      const btn = el("button", "btn secondary", "Гра за цим уроком: " + game.title);
      btn.type = "button";
      btn.addEventListener("click", () => gamesApi.startLessonGame(game.id, index));
      bind(btn, String(i + 1), "гра за уроком");
      actions.append(btn);
    });
    if (index < lessons.length - 1) {
      const next = el("button", "btn secondary", "Наступний урок");
      next.type = "button";
      next.addEventListener("click", () => renderIntro(index + 1));
      bind(next, "n", "наступний урок");
      actions.append(next);
    }
    panel.append(actions);
    show(el("h1", null, lesson.title), panel);
  }

  // ---------- Лексика ----------
  function enabledVocabTypes() {
    return VOCAB_TYPES.map((t) => t.id).filter((id) => vocabSettings.types[id]);
  }

  function buildVocabQuestions(sourceList) {
    const types = enabledVocabTypes();
    const pool = types.length ? types : ["es-uk"];
    const vocab = currentVocab();
    const shuffled = shuffle(sourceList);
    const limit = vocabSession && vocabSession.isMistakes
      ? shuffled.length
      : (vocabSettings.count === "all"
        ? shuffled.length
        : Math.min(vocabSettings.count, shuffled.length));
    return shuffled.slice(0, limit).map((word) => {
      const type = pool[Math.floor(Math.random() * pool.length)];
      const distractors = shuffle(vocab.filter((w) => w.es !== word.es)).slice(0, 3);
      const options = shuffle([word, ...distractors]);
      return { word, type, options };
    });
  }

  function renderVocabSetup() {
    clearReviewTimer();
    vocabSession = null;
    reviewSession = null;
    view = "vocab-setup";
    playbackRate = 1;
    setTopNav("vocab");

    const quizPoolSize = vocabQuizPool().length;
    const panel = el("div", "panel");
    panel.append(el("h2", "vocab-heading", "Налаштування тесту лексики"));
    if (vocabNotice) {
      panel.append(el("p", "vocab-notice", vocabNotice));
      vocabNotice = "";
    }
    panel.append(el("p", "muted", "Оберіть типи вправ, кількість питань і параметри озвучення."));
    panel.append(
      el("p", "muted", "Тест не включає вивчені слова. Доступно для тесту: " + quizPoolSize + ".")
    );

    panel.append(el("div", "field-label", "Типи вправ"));
    const typeGrid = el("div", "choice-grid");
    VOCAB_TYPES.forEach((item, i) => {
      const label = el("label", "choice");
      const input = el("input");
      input.type = "checkbox";
      input.checked = Boolean(vocabSettings.types[item.id]);
      input.addEventListener("change", () => {
        vocabSettings.types[item.id] = input.checked;
      });
      label.append(input);
      const text = el("span");
      text.append(el("strong", null, item.title), el("span", "choice-hint", item.hint));
      label.append(text);
      bind(input, "qwea"[i], "типи вправ", { into: label });
      typeGrid.append(label);
    });
    panel.append(typeGrid);

    panel.append(el("div", "field-label", "Кількість питань"));
    const countRow = el("div", "chip-row");
    [10, 20, 50, "all"].forEach((n, i) => {
      const btn = el(
        "button",
        "chip" + (vocabSettings.count === n ? " active" : ""),
        n === "all" ? "Усі (" + quizPoolSize + ")" : String(n)
      );
      btn.type = "button";
      btn.addEventListener("click", () => {
        vocabSettings.count = n;
        renderVocabSetup();
      });
      bind(btn, String(i + 1), "кількість питань");
      countRow.append(btn);
    });
    panel.append(countRow);

    const toggles = el("div", "toggle-grid");
    const slowLabel = el("label", "toggle");
    const slow = el("input");
    slow.type = "checkbox";
    slow.checked = vocabSettings.slowSpeech;
    slow.addEventListener("change", () => { vocabSettings.slowSpeech = slow.checked; });
    slowLabel.append(slow, el("span", null, "Повільна вимова (0.75x)"));
    const autoLabel = el("label", "toggle");
    const auto = el("input");
    auto.type = "checkbox";
    auto.checked = vocabSettings.autoPlay;
    auto.addEventListener("change", () => { vocabSettings.autoPlay = auto.checked; });
    autoLabel.append(auto, el("span", null, "Автоозвучення іспанських слів"));
    bind(slow, "s", "повільна вимова", { into: slowLabel });
    bind(auto, "p", "автоозвучення", { into: autoLabel });
    toggles.append(slowLabel, autoLabel);
    panel.append(toggles);

    const reviewCap = Progress.vocabReviewDailyCap();
    const reviewDone = Progress.vocabReviewDoneToday();
    const reviewDue = Progress.vocabDueCount(currentVocab());
    const timerSec = SRS ? SRS.REVIEW_TIMER_SEC : 8;
    panel.append(el("h2", "vocab-heading", "Повторення"));
    panel.append(
      el(
        "p",
        "muted",
        "Інтервальне повторення вивчених слів: 2 варіанти, таймер " +
          timerSec +
          " с. Готово сьогодні: " +
          reviewDone +
          " / " +
          reviewCap +
          " · Доступно зараз: " +
          reviewDue +
          "."
      )
    );
    const reviewStart = el("button", "btn", "Почати повторення");
    reviewStart.type = "button";
    reviewStart.disabled = reviewDue === 0;
    reviewStart.addEventListener("click", () => startVocabReview());
    bind(reviewStart, "v", "повторення");
    panel.append(reviewStart);

    appendVocabResetControls(panel);

    const start = el("button", "btn", "Почати тест");
    start.type = "button";
    start.addEventListener("click", () => startVocabQuiz());
    bind(start, "enter", "почати тест");
    const dict = el("button", "btn secondary", "Словник");
    dict.type = "button";
    dict.addEventListener("click", renderVocabDictionary);
    bind(dict, "d", "словник");
    const back = el("button", "btn secondary", "До каталогу");
    back.type = "button";
    back.addEventListener("click", renderCatalog);
    bind(back, "esc", "до каталогу");
    const actions = el("div", "actions");
    actions.append(start, dict, back);
    panel.append(actions);

    const subj = currentSubject();
    show(renderSubjectBar(), el("div", "kind", subj.vocabKind), el("h1", null, subj.vocabHeading), panel);
  }

  function startVocabReview() {
    clearReviewTimer();
    vocabSession = null;
    setTopNav("vocab");
    const queue = Progress.vocabDueForReview(currentVocab());
    if (!queue.length) {
      vocabNotice = "Немає слів для повторення зараз або денний ліміт вичерпано.";
      renderVocabSetup();
      return;
    }
    reviewSession = {
      queue,
      index: 0,
      microWrong: 0,
      answered: false,
      success: 0,
      onceWrong: 0,
      failed: 0,
    };
    view = "vocab-review";
    renderVocabReviewQuestion();
  }

  function finishReviewWord(outcome) {
    const word = reviewSession.queue[reviewSession.index];
    Progress.recordVocabReview(word.es, outcome);
    if (outcome === "success") reviewSession.success++;
    else if (outcome === "onceWrong") reviewSession.onceWrong++;
    else reviewSession.failed++;
    reviewSession.index++;
    reviewSession.microWrong = 0;
    reviewSession.answered = false;
    if (reviewSession.index >= reviewSession.queue.length) {
      renderVocabReviewResults();
    } else {
      renderVocabReviewQuestion();
    }
  }

  function renderVocabReviewQuestion() {
    clearReviewTimer();
    reviewSession.answered = false;
    applyVocabSpeechRate();
    const word = reviewSession.queue[reviewSession.index];
    const distractor = shuffle(currentVocab().filter((w) => w.es !== word.es))[0];
    const options = shuffle([word, distractor]);
    const timerSec = SRS ? SRS.REVIEW_TIMER_SEC : 8;
    let deadline = Date.now() + timerSec * 1000;

    const bar = el("div", "progress");
    const fill = el("div");
    fill.style.width = (reviewSession.index / reviewSession.queue.length) * 100 + "%";
    bar.append(fill);

    const timerEl = el("span", "review-timer", String(timerSec));
    const meta = el("div", "vocab-meta");
    meta.append(
      el("span", null, "Слово " + (reviewSession.index + 1) + "/" + reviewSession.queue.length),
      timerEl,
      el("span", "ok-stat", "✓ " + reviewSession.success)
    );

    const panel = el("div", "panel");
    panel.append(el("div", "kind", "Повторення · Іспанська → Українська"));

    const promptRow = el("div", "vocab-prompt");
    const promptWord = el("div", "question phrase-text", word.es);
    const speakBtn = toolButton(ICON_SPEAK, "Прослухати", "r");
    speakBtn.hidden = !canSpeak();
    speakButtons.add(speakBtn);
    const doSpeak = () => speakSpanish(word.es);
    speakBtn.addEventListener("click", doSpeak);
    promptRow.append(el("div", "vocab-prompt-main", promptWord), speakBtn);
    panel.append(promptRow);
    if (word.ctx) panel.append(el("div", "dict-ctx vocab-ctx", word.ctx));

    const feedback = el("div", "feedback");
    feedback.hidden = true;
    const list = el("div", "options options-two");
    const buttons = [];

    const lockAll = () => {
      buttons.forEach((b) => { b.disabled = true; });
    };

    const handleAnswer = (ok, idx) => {
      if (reviewSession.answered) return;
      reviewSession.answered = true;
      clearReviewTimer();
      lockAll();
      if (ok) {
        Progress.addXp(5);
        buttons.forEach((b, i) => {
          if (options[i].es === word.es) b.classList.add("correct");
          else b.classList.add("dim");
        });
        const outcome = reviewSession.microWrong === 0 ? "success" : "onceWrong";
        feedback.className = "feedback " + (outcome === "success" ? "ok" : "bad");
        feedback.textContent =
          outcome === "success"
            ? "Правильно!"
            : "Правильно, але була одна помилка — повтор через 8 год.";
        feedback.hidden = false;
        speakSpanish(word.es);
        setTimeout(() => finishReviewWord(outcome), 900);
      } else {
        reviewSession.microWrong++;
        buttons.forEach((b, i) => {
          if (options[i].es === word.es) b.classList.add("correct");
          else if (i === idx) b.classList.add("wrong");
          else b.classList.add("dim");
        });
        feedback.className = "feedback bad";
        if (reviewSession.microWrong >= 2) {
          feedback.textContent =
            "Слово повертається «На стадії»: " + word.es + " — " + word.uk;
          feedback.hidden = false;
          speakSpanish(word.es);
          setTimeout(() => finishReviewWord("failed"), 1200);
        } else {
          feedback.textContent = "Спробуйте ще раз (" + (2 - reviewSession.microWrong) + " спроба).";
          feedback.hidden = false;
          speakSpanish(word.es);
          setTimeout(() => {
            reviewSession.answered = false;
            renderVocabReviewQuestion();
          }, 900);
        }
      }
    };

    options.forEach((opt, idx) => {
      const btn = el("button", "opt");
      btn.type = "button";
      btn.append(el("span", "opt-num", String(idx + 1)), el("span", "opt-text", opt.uk));
      btn.addEventListener("click", () => handleAnswer(opt.es === word.es, idx));
      bind(btn, String(idx + 1), "вибір", { badge: false });
      buttons.push(btn);
      list.append(btn);
    });

    const onTimeout = () => handleAnswer(false, -1);
    const tickTimer = () => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      timerEl.textContent = String(left);
      timerEl.classList.toggle("review-timer-low", left <= 3);
      if (Date.now() >= deadline) {
        clearReviewTimer();
        onTimeout();
      }
    };
    tickTimer();
    reviewTimerId = setInterval(tickTimer, 200);

    panel.append(list, feedback);

    show(el("div", "kind", "Лексика · Повторення"), meta, bar, panel);


    if (vocabSettings.autoPlay) speakSpanish(word.es);
  }

  function renderVocabReviewResults() {
    clearReviewTimer();
    view = "vocab-review-results";
    setTopNav("vocab");
    const total = reviewSession.queue.length;
    const panel = el("div", "panel");
    panel.append(el("div", "kind", "Результат повторення"));
    panel.append(
      el("div", "big", reviewSession.success + " без помилок · " + reviewSession.onceWrong + " з виправленням")
    );
    if (reviewSession.failed) {
      panel.append(el("p", null, "Повернулись «На стадії»: " + reviewSession.failed + "."));
    }
    panel.append(el("p", "muted", "Пройдено слів: " + total + "."));
    const again = el("button", "btn", "Ще повторення");
    again.type = "button";
    again.addEventListener("click", () => startVocabReview());
    bind(again, "enter", "ще повторення");
    const setup = el("button", "btn secondary", "До налаштувань");
    setup.type = "button";
    setup.addEventListener("click", renderVocabSetup);
    bind(setup, "esc", "до налаштувань");
    const actions = el("div", "actions");
    actions.append(again, setup);
    panel.append(actions);
    show(el("h1", null, "Повторення завершено"), panel);
    reviewSession = null;
  }

  function startVocabQuiz(customList) {
    setTopNav("vocab");
    clearReviewTimer();
    reviewSession = null;
    const source = customList || vocabQuizPool();
    if (!enabledVocabTypes().length) {
      vocabSettings.types["es-uk"] = true;
    }
    vocabSession = {
      questions: [],
      currentIndex: 0,
      correctCount: 0,
      streak: 0,
      bestStreak: 0,
      mistakes: [],
      answered: false,
      isMistakes: Boolean(customList),
    };
    vocabSession.questions = buildVocabQuestions(source);
    if (!vocabSession.questions.length) {
      vocabNotice = customList
        ? "Немає слів для цього тесту."
        : "Усі слова вже вивчені. Скиньте прогрес, якщо хочете їх повторити.";
      renderVocabSetup();
      return;
    }
    view = "vocab-quiz";
    renderVocabQuestion();
  }

  function startVocabMistakes() {
    if (!vocabSession || !vocabSession.mistakes.length) return;
    const seen = new Set();
    const words = [];
    vocabSession.mistakes.forEach((m) => {
      if (!seen.has(m.word.es)) {
        seen.add(m.word.es);
        words.push(m.word);
      }
    });
    startVocabQuiz(words);
  }

  function typeLabel(type) {
    const found = VOCAB_TYPES.find((t) => t.id === type);
    return found ? found.title : type;
  }

  function renderVocabQuestion() {
    const q = vocabSession.questions[vocabSession.currentIndex];
    vocabSession.answered = false;
    applyVocabSpeechRate();

    const bar = el("div", "progress");
    const fill = el("div");
    fill.style.width = (vocabSession.currentIndex / vocabSession.questions.length) * 100 + "%";
    bar.append(fill);

    const meta = el("div", "vocab-meta");
    meta.append(
      el("span", null, "Питання " + (vocabSession.currentIndex + 1) + "/" + vocabSession.questions.length),
      el("span", "ok-stat", "✓ " + vocabSession.correctCount),
      el("span", "streak-stat", "Серія " + vocabSession.streak)
    );

    const panel = el("div", "panel");
    panel.append(el("div", "kind", typeLabel(q.type)));

    const promptRow = el("div", "vocab-prompt");
    const promptMain = el("div", "vocab-prompt-main");
    const promptWord = el("div", "question phrase-text");
    const pronWrap = el("div", "vocab-pron");
    const showPronBtn = el("button", "linkish", "Показати вимову");
    showPronBtn.type = "button";
    const pronText = el("div", "pron-pill");
    pronText.hidden = true;
    pronText.append(el("span", null, "Вимова: "), el("strong", null, q.word.pron));
    showPronBtn.addEventListener("click", () => {
      showPronBtn.hidden = true;
      pronText.hidden = false;
    });
    bind(showPronBtn, "v", "показати вимову");
    pronWrap.append(showPronBtn, pronText);

    if (q.type === "listen-uk") {
      promptWord.textContent = "▶ Прослухайте слово";
      promptWord.classList.add("listen-prompt");
      pronWrap.hidden = true;
    } else if (q.type === "es-uk") {
      promptWord.textContent = q.word.es;
    } else {
      promptWord.textContent = q.word.uk;
      pronWrap.hidden = true;
    }
    promptMain.append(promptWord, pronWrap);

    const speakBtn = toolButton(ICON_SPEAK, "Прослухати", "r");
    speakBtn.hidden = !canSpeak();
    speakButtons.add(speakBtn);
    const doSpeak = () => speakSpanish(q.word.es);
    speakBtn.addEventListener("click", doSpeak);
    if (q.type === "uk-es" || q.type === "type-es") speakBtn.hidden = true;
    promptRow.append(promptMain, speakBtn);
    panel.append(keys.scope(promptRow));
    if (q.word.ctx) {
      panel.append(el("div", "dict-ctx vocab-ctx", q.word.ctx));
    }

    const feedback = el("div", "feedback");
    feedback.hidden = true;
    const footer = el("div", "vocab-footer");
    footer.hidden = true;
    const nextBtn = el("button", "btn", "Далі");
    nextBtn.type = "button";
    const goNext = () => {
      if (!vocabSession.answered) return;
      if (vocabSession.currentIndex < vocabSession.questions.length - 1) {
        vocabSession.currentIndex++;
        renderVocabQuestion();
      } else {
        renderVocabResults();
      }
    };
    bind(nextBtn, "enter", "далі");
    nextBtn.addEventListener("click", goNext);
    footer.append(feedback, nextBtn);

    const unknownBtn = el("button", "btn secondary unknown-btn", "Я не знаю цього слова");
    unknownBtn.type = "button";
    bind(unknownBtn, "esc", "не знаю");

    const revealAnswer = (ok, detail) => {
      if (vocabSession.answered) return;
      vocabSession.answered = true;
      unknownBtn.hidden = true;
      showPronBtn.hidden = true;
      pronText.hidden = false;
      pronWrap.hidden = false;
      if (q.type === "listen-uk") promptWord.textContent = q.word.es;
      if (q.type === "uk-es" || q.type === "type-es") speakBtn.hidden = !canSpeak();

      Progress.recordVocabWord(q.word.es, ok);
      if (ok) Progress.addXp(5);

      if (ok) {
        vocabSession.correctCount++;
        vocabSession.streak++;
        if (vocabSession.streak > vocabSession.bestStreak) vocabSession.bestStreak = vocabSession.streak;
        feedback.className = "feedback ok";
        feedback.textContent = "Правильно!";
      } else {
        vocabSession.streak = 0;
        vocabSession.mistakes.push({ word: q.word, detail: detail || "" });
        feedback.className = "feedback bad";
        feedback.textContent = "Правильно: " + q.word.es + " — " + q.word.uk;
      }
      feedback.hidden = false;
      footer.hidden = false;
      const last = vocabSession.currentIndex === vocabSession.questions.length - 1;
      nextBtn.textContent = last ? "Завершити тест" : "Далі";
      bind(nextBtn, "enter", "далі");
      if (vocabSettings.autoPlay || !ok) speakSpanish(q.word.es);
      nextBtn.focus();
    };

    let onUnknown = null;

    if (q.type === "type-es") {
      const form = el("div", "type-form");
      const input = el("input", "type-input");
      input.type = "text";
      input.autocomplete = "off";
      input.spellcheck = false;
      input.placeholder = "Введіть іспанською…";
      const submit = bind(el("button", "btn", "Перевірити"), "enter", "перевірити");
      submit.type = "button";
      const lockType = () => {
        input.disabled = true;
        submit.disabled = true;
      };
      const check = () => {
        if (vocabSession.answered) return;
        const typed = input.value;
        lockType();
        revealAnswer(matchesEsAnswer(typed, q.word.es), typed);
      };
      submit.addEventListener("click", check);
      onUnknown = () => {
        if (vocabSession.answered) return;
        lockType();
        revealAnswer(false, "unknown");
      };
      unknownBtn.addEventListener("click", onUnknown);
      form.append(input, submit);
      panel.append(form, unknownBtn, footer);
      show(
        el("div", "kind", (vocabSession.isMistakes ? "Робота над помилками · " : "") + "Лексика"),
        meta,
        bar,
        panel
      );
      input.focus();
    } else {
      const list = el("div", "options");
      const buttons = [];
      q.options.forEach((opt, idx) => {
        const label = q.type === "uk-es" ? opt.es : opt.uk;
        const btn = el("button", "opt");
        btn.type = "button";
        btn.append(el("span", "opt-num", String(idx + 1)), el("span", "opt-text", label));
        bind(btn, String(idx + 1), "вибір", { badge: false });
        if (q.type === "uk-es") {
          const optSpeak = toolButton(ICON_SPEAK, "Прослухати варіант", "r");
          optSpeak.hidden = !canSpeak();
          speakButtons.add(optSpeak);
          optSpeak.addEventListener("click", (ev) => {
            ev.stopPropagation();
            speakSpanish(opt.es);
          });
          const row = el("div", "opt-row");
          row.append(btn, optSpeak);
          keys.scope(row);
          list.append(row);
        } else {
          list.append(btn);
        }
        btn.addEventListener("click", () => {
          if (vocabSession.answered) return;
          const ok = opt.es === q.word.es;
          buttons.forEach((b, i) => {
            b.disabled = true;
            if (q.options[i].es === q.word.es) b.classList.add("correct");
            else if (i === idx && !ok) b.classList.add("wrong");
            else b.classList.add("dim");
          });
          revealAnswer(ok, label);
        });
        buttons.push(btn);
      });
      onUnknown = () => {
        if (vocabSession.answered) return;
        buttons.forEach((b, i) => {
          b.disabled = true;
          if (q.options[i].es === q.word.es) b.classList.add("correct");
          else b.classList.add("dim");
        });
        revealAnswer(false, "unknown");
      };
      unknownBtn.addEventListener("click", onUnknown);
      panel.append(list, unknownBtn, footer);
      show(
        el("div", "kind", (vocabSession.isMistakes ? "Робота над помилками · " : "") + "Лексика"),
        meta,
        bar,
        panel
      );
    }

    if (vocabSettings.autoPlay && (q.type === "es-uk" || q.type === "listen-uk")) {
      speakSpanish(q.word.es);
    }
  }

  function renderVocabResults() {
    view = "vocab-results";
    playbackRate = 1;
    setTopNav("vocab");
    const total = vocabSession.questions.length;
    const score = vocabSession.correctCount;
    Progress.recordLesson(vocabProgressKey(), score);
    const pct = total ? Math.round((score / total) * 100) : 0;

    const panel = el("div", "panel");
    panel.append(el("div", "kind", "Результат"));
    panel.append(el("div", "big", score + " з " + total));
    panel.append(el("p", null, "Точність: " + pct + "% · Найкраща серія: " + vocabSession.bestStreak));

    if (vocabSession.mistakes.length) {
      panel.append(el("h2", "vocab-heading", "Слова з помилками (" + vocabSession.mistakes.length + ")"));
      const list = el("div", "dict-list");
      const seen = new Set();
      vocabSession.mistakes.forEach(({ word }) => {
        if (seen.has(word.es)) return;
        seen.add(word.es);
        const card = el("div", "dict-card");
        const info = el("div");
        info.append(el("div", "dict-es", word.es));
        info.append(el("div", "dict-pron", word.pron));
        info.append(el("div", "dict-uk", word.uk));
        if (word.ctx) {
          info.append(el("div", "dict-ctx", word.ctx));
        }
        const play = toolButton(ICON_SPEAK, "Прослухати", "r");
        play.hidden = !canSpeak();
        speakButtons.add(play);
        play.addEventListener("click", () => speakSpanish(word.es));
        card.append(info, play);
        list.append(keys.scope(card));
      });
      panel.append(list);
    }

    const actions = el("div", "actions");
    if (vocabSession.mistakes.length) {
      const retry = el("button", "btn", "Робота над помилками");
      retry.type = "button";
      retry.addEventListener("click", startVocabMistakes);
      bind(retry, "enter", "робота над помилками");
      actions.append(retry);
    }
    const again = el("button", "btn secondary", "Новий тест");
    again.type = "button";
    again.addEventListener("click", () => startVocabQuiz());
    bind(again, vocabSession.mistakes.length ? "n" : "enter", "новий тест");
    const setup = el("button", "btn secondary", "До налаштувань");
    setup.type = "button";
    setup.addEventListener("click", renderVocabSetup);
    bind(setup, "esc", "до налаштувань");
    const home = el("button", "btn secondary", "До каталогу");
    home.type = "button";
    home.addEventListener("click", renderCatalog);
    bind(home, "h", "до каталогу");
    actions.append(again, setup, home);
    panel.append(actions);

    show(el("h1", null, "Тест завершено"), panel);
  }

  function renderVocabDictionary() {
    view = "vocab-dict";
    playbackRate = vocabSettings.slowSpeech ? 0.75 : 1;
    setTopNav("vocab");

    const STATUS_FILTERS = [
      { id: "all", label: "Усі" },
      { id: "new", label: "Нові" },
      { id: "learning", label: "На стадії" },
      { id: "learned", label: "Вивчені" },
    ];
    const STATUS_LABELS = { new: "Нове", learning: "На стадії", learned: "Вивчене" };
    let statusFilter = "all";

    const subj = currentSubject();
    const vocab = currentVocab();
    const panel = el("div", "panel");
    panel.append(el("h2", "vocab-heading", "Словник усіх слів"));
    if (vocabNotice) {
      panel.append(el("p", "vocab-notice", vocabNotice));
      vocabNotice = "";
    }
    panel.append(el("p", "muted", subj.vocabHint));

    panel.append(el("div", "field-label", "Статус вивчення"));
    const filterRow = el("div", "chip-row");
    const filterButtons = [];
    STATUS_FILTERS.forEach((item, i) => {
      const btn = el("button", "chip" + (statusFilter === item.id ? " active" : ""), item.label);
      btn.type = "button";
      btn.addEventListener("click", () => {
        statusFilter = item.id;
        filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
        paint();
      });
      bind(btn, String(i + 1), "фільтр");
      filterButtons.push(btn);
      filterRow.append(btn);
    });
    panel.append(filterRow);

    const search = el("input", "search-input");
    search.type = "search";
    search.placeholder = "Пошук іспанською або українською…";
    const count = el("div", "muted dict-count");
    const list = el("div", "dict-list");

    function wordsMatchingView() {
      const q = search.value.trim().toLowerCase();
      return vocab.filter((w) => {
        if (
          q &&
          !w.es.toLowerCase().includes(q) &&
          !w.uk.toLowerCase().includes(q) &&
          !w.pron.toLowerCase().includes(q) &&
          !(w.ctx && w.ctx.toLowerCase().includes(q))
        ) {
          return false;
        }
        const status = Progress.vocabStatus(w.es);
        return statusFilter === "all" || status === statusFilter;
      });
    }

    appendVocabResetControls(panel, {
      getShownWords: () => wordsMatchingView().map((w) => w.es),
      onDone: () => paint(),
    });

    const paint = () => {
      const q = search.value.trim().toLowerCase();
      list.replaceChildren();
      let newCount = 0;
      let learningCount = 0;
      let learnedCount = 0;
      const filtered = vocab.filter((w) => {
        if (
          q &&
          !w.es.toLowerCase().includes(q) &&
          !w.uk.toLowerCase().includes(q) &&
          !w.pron.toLowerCase().includes(q) &&
          !(w.ctx && w.ctx.toLowerCase().includes(q))
        ) {
          return false;
        }
        const status = Progress.vocabStatus(w.es);
        if (status === "new") newCount++;
        else if (status === "learning") learningCount++;
        else learnedCount++;
        return statusFilter === "all" || status === statusFilter;
      });
      count.textContent =
        "Показано слів: " + filtered.length +
        " · Нові: " + newCount +
        " · На стадії: " + learningCount +
        " · Вивчені: " + learnedCount;
      if (!filtered.length) {
        list.append(el("p", "muted", "Нічого не знайдено."));
        return;
      }
      filtered.forEach((word) => {
        const status = Progress.vocabStatus(word.es);
        const card = el("div", "dict-card");
        const info = el("div");
        info.append(el("div", "dict-es", word.es));
        info.append(el("div", "dict-pron", word.pron));
        info.append(el("div", "dict-uk", word.uk));
        if (word.ctx) {
          info.append(el("div", "dict-ctx", word.ctx));
        }
        info.append(el("div", "dict-status " + status, STATUS_LABELS[status]));
        if (status === "learned") {
          const nextAt = Progress.vocabNextReview(word.es);
          if (nextAt !== null) {
            info.append(el("div", "dict-next-review", "Повторення: " + formatReviewWhen(nextAt)));
          }
        }
        const play = toolButton(ICON_SPEAK, "Прослухати", "r");
        play.hidden = !canSpeak();
        speakButtons.add(play);
        play.addEventListener("click", () => {
          applyVocabSpeechRate();
          speakSpanish(word.es);
        });
        card.append(info, play);
        list.append(keys.scope(card));
      });
    };
    search.addEventListener("input", paint);
    paint();

    const back = el("button", "btn secondary", "Назад до налаштувань");
    back.type = "button";
    back.addEventListener("click", renderVocabSetup);
    bind(back, "esc", "назад");
    const actions = el("div", "actions");
    actions.append(back);
    bind(search, "/", "пошук", { badge: false });

    panel.append(search, count, list, actions);
    show(renderSubjectBar(), el("div", "kind", subj.vocabKind), el("h1", null, "Словник"), panel);
  }

  function initSubjectSelect() {
    const select = document.getElementById("subject-select");
    if (!select) return;
    select.replaceChildren();
    SUBJECTS_LIST.forEach((subj) => {
      const opt = document.createElement("option");
      opt.value = subj.id;
      opt.textContent = subj.title;
      select.append(opt);
    });
    select.value = activeSubjectId;
    select.addEventListener("change", () => {
      select.blur();
      selectSubject(select.value);
    });
  }

  function goNav(section) {
    if (section === "vocab") renderVocabSetup();
    else if (section === "games") renderGames();
    else renderCatalog();
  }

  document.getElementById("home-link").addEventListener("click", (event) => {
    event.preventDefault();
    goNav("grammar");
  });

  document.querySelector(".top-nav").addEventListener("click", (event) => {
    const btn = event.target.closest("[data-nav]");
    if (!btn) return;
    event.preventDefault();
    goNav(btn.getAttribute("data-nav"));
  });

  // Зміна з іншого пристрою оновлює каталог, якщо він відкритий.
  Progress.onChange((local) => {
    updateXpBox();
    if (!local && view === "catalog") renderCatalog();
  });

  const gamesApi = window.Games.init({
    el,
    show,
    showKeep,
    onLeave: (fn) => { leaveHook = fn; },
    leave: runLeave,
    toolButton,
    ICON_SPEAK,
    canSpeak,
    speakButtons,
    speak,
    cleanSpeech,
    speakSpanish: (text) => {
      applyVocabSpeechRate();
      speak([cleanSpeech(text)]);
    },
    subject: currentSubject,
    lessons: currentLessons,
    vocab: currentVocab,
    renderSubjectBar,
    setView: (v) => { view = v; },
    setTopNav,
    goCatalog: renderCatalog,
  });

  document.querySelectorAll(".top-nav-btn").forEach((btn, i) => {
    bind(btn, "alt+" + (i + 1), btn.textContent.toLowerCase());
  });
  // Коли панелі тем немає на екрані, Alt+T все одно перемикає тему.
  keys.global("alt+t", "наступна тема", () => selectSubject(nextSubject().id));

  updateXpBox();
  initSubjectSelect();
  applySubjectHeader();
  renderCatalog();
})();
