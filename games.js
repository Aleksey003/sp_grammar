// Розділ «Ігри»: каталог, вибір тем граматики, сім перших ігор і спільний екран результату.
// Решту ігор додає games-more.js через Games.register і Games.kit.
// Дані для раундів дає games-data.js. Допоміжні функції інтерфейсу передає app.js через Games.init(ui).
(function () {
  const D = window.GamesData;
  const SPRINT_SEC = 60;
  const MIN_ITEMS = 5;
  const keys = window.Hotkeys;
  const RIGHT_KEYS = ["q", "w", "e", "a", "s", "d"];
  // Клавіші слів у «Збери речення». R залишається для прослуховування.
  const WORD_KEYS = "1234567890qwetyuiopasdfghjkl";
  // Клавіші карток каталогу: спершу цифри, потім літери.
  const TILE_KEYS = "123456789qweasdfgzxc";
  const TOPICS_KEY = "sp_grammar_game_topics_v1";
  const RUNNERS = {};
  let ui = null;
  let topicsOpen = false;

  const el = (...args) => ui.el(...args);
  const prefix = () => ui.subject().progressPrefix || "";
  const minItems = (game) => game.min || MIN_ITEMS;
  const wordStatus = (es) => Progress.vocabStatus(es);

  // Рекорд для однієї теми, для рівня і для всіх тем зберігається окремо.
  // Для довільного набору тем рекорду немає: такі результати не можна порівняти.
  function bestKey(game, ctx) {
    const base = prefix() + "game:" + game.id;
    if (game.kind !== "grammar") return base;
    if (ctx.lessonIndices) return ctx.lessonIndices.length === 1 ? base + ":l" + ctx.lessonIndices[0] : null;
    return ctx.level && ctx.level !== "all" ? base + ":lv-" + ctx.level : base;
  }
  const gameById = (id) => D.GAMES.find((g) => g.id === id);

  function grammarItems(ctx) {
    return D.sentenceItems(ui.lessons(), {
      level: ctx && ctx.level,
      lessonIndices: ctx && ctx.lessonIndices,
    });
  }

  // ---------- Вибір тем граматики ----------
  // Вибір: { level } або { lessonIndices }. Для кожного предмета він свій.
  function loadTopics() {
    try {
      return JSON.parse(localStorage.getItem(TOPICS_KEY)) || {};
    } catch (err) {
      return {};
    }
  }
  let topicsStore = loadTopics();

  const subjectLevels = () => Object.keys(LEVELS).filter((k) => ui.lessons().some((l) => l.level === k));

  function selection() {
    const saved = topicsStore[ui.subject().id] || {};
    if (Array.isArray(saved.lessonIndices)) {
      const valid = saved.lessonIndices.filter((i) => Number.isInteger(i) && ui.lessons()[i]);
      if (valid.length) return { lessonIndices: valid };
    }
    return { level: subjectLevels().includes(saved.level) ? saved.level : "all" };
  }

  function setSelection(next) {
    topicsStore = { ...topicsStore, [ui.subject().id]: next };
    try {
      localStorage.setItem(TOPICS_KEY, JSON.stringify(topicsStore));
    } catch (err) {
      // Без localStorage вибір діє до закриття сторінки.
    }
  }

  function selectionLabel(ctx) {
    if (!ctx.lessonIndices) return ctx.level && ctx.level !== "all" ? LEVELS[ctx.level] : "Усі теми";
    const names = ctx.lessonIndices.map((i) => ui.lessons()[i].title);
    return names.length > 3 ? names.slice(0, 3).join(", ") + " і ще " + (names.length - 3) : names.join(", ");
  }

  function topicPanel(onChange) {
    const panel = el("div", "panel topic-panel");
    const summary = el("p", "topic-summary");
    const chips = el("div", "chip-row");
    const boxes = [];
    const chipNodes = [["all", "Усі теми"], ...subjectLevels().map((k) => [k, LEVELS[k]])].map(([id, label], i) => {
      const chip = button(label, "chip", () => change({ level: id }));
      keys.bind(chip, "shift+" + (i + 1), "рівень");
      chips.append(chip);
      return [id, chip];
    });

    const body = el("div", "topic-body");
    const search = el("input", "search-input");
    search.type = "search";
    search.placeholder = "Пошук теми…";
    search.setAttribute("aria-label", "Пошук теми");
    keys.bind(search, "/", "пошук теми", { badge: false });
    const list = el("div", "topic-list");
    const groups = subjectLevels().map((level) => {
      const group = el("div", "topic-group");
      group.append(el("div", "field-label", LEVELS[level]));
      ui.lessons().forEach((lesson, index) => {
        if (lesson.level !== level) return;
        const row = el("label", "topic-row");
        const box = el("input");
        box.type = "checkbox";
        box.addEventListener("change", () => {
          const picked = boxes.filter((b) => b.box.checked).map((b) => b.index).sort((a, b) => a - b);
          change(picked.length ? { lessonIndices: picked } : { level: "all" });
        });
        row.append(box, el("span", "topic-num", String(index + 1)), el("span", null, lesson.title));
        boxes.push({ box, index, row, text: D.strip(index + 1 + " " + lesson.title) });
        group.append(row);
      });
      list.append(group);
      return group;
    });
    const none = el("p", "muted", "Тем не знайдено.");
    none.hidden = true;
    search.addEventListener("input", () => {
      const q = D.strip(search.value);
      boxes.forEach((b) => { b.row.hidden = !b.text.includes(q); });
      groups.forEach((g) => { g.hidden = !g.querySelector(".topic-row:not([hidden])"); });
      none.hidden = groups.some((g) => !g.hidden);
    });
    body.append(search, list, none);

    const toggle = button("", "btn secondary", () => {
      topicsOpen = !topicsOpen;
      paint();
      if (topicsOpen) search.focus();
    });

    const paint = () => {
      const sel = selection();
      summary.textContent = "Обрано: " + selectionLabel(sel);
      chipNodes.forEach(([id, chip]) => {
        const active = !sel.lessonIndices && sel.level === id;
        chip.classList.toggle("active", active);
        chip.setAttribute("aria-pressed", String(active));
      });
      boxes.forEach((b) => { b.box.checked = Boolean(sel.lessonIndices && sel.lessonIndices.includes(b.index)); });
      body.hidden = !topicsOpen;
      toggle.textContent = topicsOpen ? "Згорнути список" : "Вибрати теми (" + boxes.length + ")";
      toggle.setAttribute("aria-expanded", String(topicsOpen));
      keys.bind(toggle, "t", "вибір тем");
    };
    const change = (next) => {
      setSelection(next);
      paint();
      onChange();
    };
    const actions = el("div", "actions");
    actions.append(toggle);
    panel.append(el("div", "kind", "Теми граматики"), summary, chips, actions, body);
    paint();
    return panel;
  }

  // ---------- Каталог ----------
  function xpPanel() {
    const s = Progress.xpStats();
    const panel = el("div", "panel xp-panel");
    panel.append(el("div", "kind", "Ваш прогрес"));
    panel.append(el("div", "xp-level", "Рівень " + s.level));
    const bar = el("div", "progress");
    const fill = el("div");
    fill.style.width = Math.min(100, (s.levelXp / s.levelSize) * 100) + "%";
    bar.append(fill);
    panel.append(bar);
    panel.append(el("p", "muted", "До наступного рівня: " + (s.levelSize - s.levelXp) + " XP · Усього: " + s.total + " XP"));
    const goalDone = s.today >= s.goal;
    panel.append(
      el(
        "p",
        goalDone ? "vocab-notice" : "muted",
        "Денна ціль: " + Math.min(s.today, s.goal) + " / " + s.goal + " XP" + (goalDone ? " — виконано" : "") +
          " · Серія: " + s.streak + " д."
      )
    );
    return panel;
  }

  function renderHub() {
    ui.setView("games");
    ui.setTopNav("games");
    const subj = ui.subject();

    const tile = (game, count, ctx) => {
      const card = el("button", "card game-card");
      card.type = "button";
      card.append(el("div", "num", game.kind === "vocab" ? "Лексика · Слів: " + count : "Граматика · Вправ: " + count));
      card.append(el("div", "name", game.title));
      const key = bestKey(game, ctx);
      const best = key === null ? undefined : Progress.getBest(key);
      let line = game.hint;
      if (count < minItems(game)) {
        line = "Замало матеріалу";
        card.disabled = true;
      } else if (game.audio && !ui.canSpeak()) {
        line = "Потрібен звук";
        card.disabled = true;
      } else if (best !== undefined) {
        line = "Рекорд: " + best + " · " + game.hint;
        card.classList.add("done");
      }
      card.append(el("div", "score", line));
      card.addEventListener("click", () => start(game.id, ctx));
      keys.bind(card, TILE_KEYS[D.GAMES.indexOf(game)], "гра");
      return card;
    };

    const vocabAvail = D.availability(subj, []);
    const vGrid = el("div", "grid");
    vGrid.append(...D.GAMES.filter((g) => g.kind === "vocab").map((g) => tile(g, vocabAvail[g.id], {})));

    const gGrid = el("div", "grid");
    const paintGrammar = () => {
      const ctx = selection();
      const avail = D.availability({ vocabulary: [] }, grammarItems(ctx));
      gGrid.replaceChildren(...D.GAMES.filter((g) => g.kind === "grammar").map((g) => tile(g, avail[g.id], ctx)));
    };
    paintGrammar();

    ui.show(
      ui.renderSubjectBar(), el("h1", null, "Ігри · " + subj.shortTitle), xpPanel(),
      el("h2", null, "Лексика"), vGrid,
      el("h2", null, "Граматика"), topicPanel(paintGrammar), gGrid
    );
  }

  // Ігри, доступні для окремого уроку (кнопки на екрані результату).
  function lessonGames(lessonIndex) {
    const items = grammarItems({ lessonIndices: [lessonIndex] });
    const avail = D.availability({ vocabulary: [], lessons: [] }, items);
    return ["order", "fill", "find-error", "survive"].map(gameById).filter((g) => avail[g.id] >= minItems(g));
  }

  function startLessonGame(gameId, lessonIndex) {
    start(gameId, { lessonIndices: [lessonIndex] });
  }

  function start(id, ctx) {
    const game = gameById(id);
    ui.setView("games-play");
    ui.setTopNav("games");
    RUNNERS[id]({ game, ctx: ctx || {}, xp: 0, score: 0, total: 0, correct: 0, mistakes: [] });
  }

  const singleTopic = (run) => Boolean(run.ctx.lessonIndices && run.ctx.lessonIndices.length === 1);

  // ---------- Спільні помічники ----------
  const award = (run, n) => {
    if (n > 0) {
      run.xp += n;
      Progress.addXp(n);
    }
  };

  // Одна й та сама помилка потрапляє в список один раз.
  const addMistake = (run, m) => {
    if (!run.mistakes.some((x) => x.title === m.title)) run.mistakes.push(m);
  };

  function button(label, cls, onClick) {
    const btn = el("button", cls, label);
    btn.type = "button";
    if (onClick) btn.addEventListener("click", onClick);
    return btn;
  }

  function optionButton(num, text) {
    const btn = el("button", "opt");
    btn.type = "button";
    btn.append(el("span", "opt-num", String(num)), el("span", "opt-text", text));
    return btn;
  }

  function speakButton(getText) {
    const btn = ui.toolButton(ui.ICON_SPEAK, "Прослухати", "r");
    btn.hidden = !ui.canSpeak();
    ui.speakButtons.add(btn);
    btn.addEventListener("click", () => ui.speakSpanish(getText()));
    return btn;
  }

  function progressBar() {
    const bar = el("div", "progress");
    const fill = el("div");
    bar.append(fill);
    return { bar, set: (frac) => { fill.style.width = frac * 100 + "%"; } };
  }

  function finish(run, big, lines) {
    ui.setView("games-result");
    const key = bestKey(run.game, run.ctx);
    const prev = key === null ? undefined : Progress.getBest(key);
    if (key !== null) Progress.recordLesson(key, run.score);
    const panel = el("div", "panel");
    panel.append(el("div", "kind", "Результат"), el("div", "big", big));
    (lines || []).forEach((t) => panel.append(el("p", null, t)));
    panel.append(el("p", "game-xp", "+" + run.xp + " XP"));
    if (run.game.kind === "grammar") panel.append(el("p", "muted", "Теми: " + selectionLabel(run.ctx)));
    if (key === null) panel.append(el("p", "muted", "Для набору з кількох тем рекорд не зберігається."));
    else if (run.score > 0 && (prev === undefined || run.score > prev)) {
      panel.append(el("p", "vocab-notice", prev === undefined ? "Перший результат записано." : "Новий рекорд!"));
    }
    if (run.mistakes.length) {
      panel.append(el("h2", "vocab-heading", "Помилки (" + run.mistakes.length + ")"));
      const list = el("div", "dict-list");
      run.mistakes.forEach((m) => {
        const card = el("div", "dict-card");
        const info = el("div");
        info.append(el("div", "dict-es", m.title));
        if (m.sub) info.append(el("div", "dict-uk", m.sub));
        if (m.note) info.append(el("div", "dict-ctx", m.note));
        card.append(info);
        list.append(card);
      });
      panel.append(list);
    }
    const actions = el("div", "actions");
    actions.append(
      keys.bind(button("Ще раз", "btn", () => start(run.game.id, run.ctx)), "enter", "ще раз"),
      keys.bind(button("До ігор", "btn secondary", renderHub), "esc", "до ігор"),
      keys.bind(button("До каталогу", "btn secondary", ui.goCatalog), "h", "до каталогу")
    );
    panel.append(actions);
    ui.show(el("h1", null, run.game.title), panel);
  }

  const firstLines = (text, n) => String(text || "").split("\n").filter(Boolean).slice(0, n).join(" ");

  // ---------- Спринти ----------
  function runSprint(run, cfg) {
    const queue = [];
    const nextRound = () => {
      if (!queue.length) cfg.refill().forEach((r) => queue.push(r));
      return queue.shift();
    };
    let round = nextRound();
    let streak = 0;
    let mult = 1;
    let over = false;
    const deadline = Date.now() + SPRINT_SEC * 1000;

    const timerEl = el("span", "review-timer", String(SPRINT_SEC));
    const scoreEl = el("span", "ok-stat", "Очки: 0");
    const streakEl = el("span", "streak-stat", "Серія 0 · x1");
    const meta = el("div", "vocab-meta");
    meta.append(timerEl, scoreEl, streakEl);

    const panel = el("div", "panel");
    panel.append(el("div", "kind", run.game.title));
    const promptRow = el("div", "vocab-prompt");
    const main = el("div", "question phrase-text");
    const sub = el("div", "muted sprint-sub");
    const promptMain = el("div", "vocab-prompt-main");
    promptMain.append(main, sub);
    promptRow.append(promptMain);
    let speakBtn = null;
    if (cfg.speak) {
      speakBtn = ui.toolButton(ui.ICON_SPEAK, "Прослухати", "r");
      speakBtn.hidden = !ui.canSpeak();
      ui.speakButtons.add(speakBtn);
      speakBtn.addEventListener("click", () => ui.speakSpanish(cfg.speak(round)));
      promptRow.append(speakBtn);
    }
    panel.append(promptRow);

    const feedback = el("div", "feedback");
    feedback.hidden = true;
    const list = el("div", "options options-two");
    const yes = optionButton(1, cfg.labels[0]);
    const no = optionButton(2, cfg.labels[1]);
    list.append(yes, no);
    keys.bind(yes, "1", cfg.labels[0].toLowerCase(), { badge: false });
    keys.bind(no, "2", cfg.labels[1].toLowerCase(), { badge: false });
    panel.append(list, feedback);

    const paint = () => {
      main.textContent = cfg.main(round);
      sub.textContent = cfg.sub ? cfg.sub(round) : "";
    };
    const answer = (value) => {
      if (over) return;
      const ok = value === round.isCorrect;
      run.total++;
      if (ok) {
        run.correct++;
        streak++;
        mult = Math.min(4, 1 + Math.floor(streak / 3));
        run.score += mult;
        award(run, 1);
        feedback.hidden = true;
      } else {
        streak = 0;
        mult = 1;
        const m = cfg.mistake(round);
        addMistake(run, m);
        feedback.className = "feedback bad";
        feedback.textContent = m.title + (m.sub ? " — " + m.sub : "");
        feedback.hidden = false;
      }
      scoreEl.textContent = "Очки: " + run.score;
      streakEl.textContent = "Серія " + streak + " · x" + mult;
      round = nextRound();
      paint();
    };
    yes.addEventListener("click", () => answer(true));
    no.addEventListener("click", () => answer(false));

    const end = () => {
      if (over) return;
      over = true;
      clearInterval(timerId);
      finish(run, run.score + " очок", [
        "Правильно: " + run.correct + " з " + run.total + " · За " + SPRINT_SEC + " с",
      ]);
    };
    const tick = () => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      timerEl.textContent = String(left);
      timerEl.classList.toggle("review-timer-low", left <= 10);
      if (Date.now() >= deadline) end();
    };
    ui.showKeep(el("div", "kind", "Гра · " + (run.game.kind === "vocab" ? "Лексика" : "Граматика")), meta, panel);
    const timerId = setInterval(tick, 200);
    ui.onLeave(() => {
      over = true;
      clearInterval(timerId);
    });
    paint();
  }

  function runWordSprint(run) {
    const vocab = ui.vocab();
    runSprint(run, {
      labels: ["Так", "Ні"],
      refill: () => D.prioritize(vocab, undefined, wordStatus).map((w) => D.wordSprintRound(w, vocab)),
      main: (r) => r.word.es,
      sub: (r) => "= " + r.shown + " ?",
      speak: (r) => r.word.es,
      mistake: (r) => ({ title: r.word.es, sub: r.word.uk }),
    });
  }

  function runGramSprint(run) {
    const items = D.sprintItems(grammarItems(run.ctx));
    runSprint(run, {
      labels: ["Правильно", "Помилка"],
      refill: () => D.shuffle(items).map((it) => D.gramSprintRound(it)),
      main: (r) => r.text,
      // Тема й особа потрібні: без них кілька форм можуть бути правильними.
      sub: (r) => "Тема: " + r.item.topic + (r.item.hint ? " · " + r.item.hint : ""),
      mistake: (r) => ({
        title: r.text,
        sub: r.isCorrect ? "Це було правильно" : "Правильно: " + r.correctText,
        note: firstLines(r.item.e, 2),
      }),
    });
  }

  // ---------- Знайди пару ----------
  function runMatch(run) {
    const boards = D.matchBoards(ui.vocab(), 2, 6, undefined, wordStatus);
    const totalPairs = boards.reduce((n, b) => n + b.length, 0);
    let boardIdx = 0;
    let errors = 0;
    let alive = true;
    const startedAt = Date.now();
    const timerEl = el("span", "review-timer", "0 с");
    const errorsEl = el("span", "streak-stat", "Помилок: 0");
    const timerId = setInterval(() => {
      timerEl.textContent = Math.floor((Date.now() - startedAt) / 1000) + " с";
    }, 500);
    ui.onLeave(() => {
      alive = false;
      clearInterval(timerId);
    });

    const renderBoard = () => {
      const board = boards[boardIdx];
      const left = D.shuffle(board.map((_, i) => i));
      const right = D.shuffle(board.map((_, i) => i));
      let selL = null;
      let selR = null;
      let done = 0;
      const btnsL = [];
      const btnsR = [];
      const mk = (idx, text, side) => {
        const btn = el("button", "opt match-btn", text);
        btn.type = "button";
        btn.addEventListener("click", () => pick(side, idx));
        const pos = (side === "l" ? btnsL : btnsR).length;
        if (side === "l") keys.bind(btn, String(pos + 1), "ліва колонка");
        else keys.bind(btn, RIGHT_KEYS[pos], "права колонка");
        (side === "l" ? btnsL : btnsR).push([idx, btn]);
        return btn;
      };
      const colL = el("div", "options");
      const colR = el("div", "options");
      left.forEach((i) => colL.append(mk(i, board[i].es, "l")));
      right.forEach((i) => colR.append(mk(i, board[i].uk, "r")));
      const find = (list, idx) => list.find((p) => p[0] === idx)[1];
      const mark = () => {
        btnsL.forEach(([i, b]) => b.classList.toggle("sel", i === selL));
        btnsR.forEach(([i, b]) => b.classList.toggle("sel", i === selR));
      };
      function pick(side, idx) {
        const list = side === "l" ? btnsL : btnsR;
        if (find(list, idx).disabled) return;
        if (side === "l") selL = idx;
        else selR = idx;
        mark();
        if (selL === null || selR === null) return;
        const a = selL;
        const b = selR;
        selL = selR = null;
        if (a === b) {
          [find(btnsL, a), find(btnsR, b)].forEach((x) => {
            x.disabled = true;
            x.classList.remove("sel");
            x.classList.add("correct");
          });
          award(run, 2);
          run.correct++;
          ui.speakSpanish(board[a].es);
          done++;
          if (done === board.length) {
            setTimeout(() => {
              if (!alive) return;
              boardIdx++;
              if (boardIdx < boards.length) renderBoard();
              else complete();
            }, 700);
          }
        } else {
          errors++;
          errorsEl.textContent = "Помилок: " + errors;
          addMistake(run, { title: board[a].es, sub: board[a].uk });
          const x = find(btnsL, a);
          const y = find(btnsR, b);
          [x, y].forEach((n) => n.classList.add("wrong"));
          setTimeout(() => {
            [x, y].forEach((n) => n.classList.remove("wrong"));
          }, 450);
        }
        mark();
      }
      const cols = el("div", "match-cols");
      cols.append(colL, colR);
      const panel = el("div", "panel");
      panel.append(
        el("div", "kind", "Дошка " + (boardIdx + 1) + " з " + boards.length),
        cols
      );
      const meta = el("div", "vocab-meta");
      meta.append(timerEl, errorsEl);
      ui.showKeep(el("div", "kind", "Гра · Лексика"), meta, panel);
    };

    const complete = () => {
      clearInterval(timerId);
      const sec = Math.floor((Date.now() - startedAt) / 1000);
      run.score = Math.max(0, totalPairs - errors);
      finish(run, run.score + " з " + totalPairs, [
        "Час: " + sec + " с · Помилок: " + errors,
      ]);
    };
    renderBoard();
  }

  // ---------- Квіз з кроками (збери слово, контекст, збери речення, впиши форму) ----------
  function stepper(run, rounds, renderRound) {
    let i = 0;
    const step = () => {
      if (i >= rounds.length) return;
      renderRound(rounds[i], i, () => {
        i++;
        if (i < rounds.length) step();
        else finish(run, run.score + " з " + rounds.length, ["Нараховано XP: " + run.xp]);
      });
    };
    ui.onLeave(() => { i = rounds.length; });
    step();
  }

  function quizFrame(run, i, total) {
    const pb = progressBar();
    pb.set(i / total);
    const meta = el("div", "vocab-meta");
    meta.append(
      el("span", null, "Питання " + (i + 1) + "/" + total),
      el("span", "ok-stat", "✓ " + run.score),
      el("span", "ok-stat", "+" + run.xp + " XP")
    );
    return { meta, bar: pb.bar };
  }

  function nextControl(label, go) {
    const btn = keys.bind(el("button", "btn", label), "enter", "далі");
    btn.type = "button";
    btn.addEventListener("click", go);
    return btn;
  }

  // ---------- Збери слово ----------
  function runSpell(run) {
    const rounds = D.spellRounds(ui.vocab(), 8, undefined, wordStatus);
    stepper(run, rounds, (r, i, advance) => {
      spellRound(run, r, i, rounds.length, advance, (ok) => {
        Progress.recordVocabWord(r.word.es, ok);
        if (ok) run.score++;
      });
    });
  }

  // Екран «скласти слово з літер». Його використовує і «Брейншторм».
  function spellRound(run, r, i, total, advance, onResult) {
    let answered = false;
    const chosen = [];
    const last = i === total - 1;
    const { meta, bar } = quizFrame(run, i, total);
    const panel = el("div", "panel");
    panel.append(el("div", "kind", "Складіть слово іспанською"));
    const row = el("div", "vocab-prompt");
    const pm = el("div", "vocab-prompt-main");
    pm.append(el("div", "question phrase-text", r.word.uk));
    // Поки слово не складене, літера R належить набору, тому прослуховування на Alt+R.
    const speak = keys.bind(speakButton(() => r.word.es), "alt+r", "прослухати", { badge: false });
    row.append(pm, speak);
    panel.append(row);
    if (r.word.ctx) panel.append(el("div", "dict-ctx vocab-ctx", D.maskWord(r.word.ctx, r.target)));

    const slots = el("div", "tile-row slots");
    const pool = el("div", "tile-row");
    const feedback = el("div", "feedback");
    feedback.hidden = true;
    const footer = el("div", "actions");

    const paint = () => {
      slots.replaceChildren();
      r.letters.forEach((_, p) => {
        const idx = chosen[p];
        const b = el("button", "tile slot" + (idx === undefined ? " empty" : ""), idx === undefined ? "" : r.letters[idx]);
        b.type = "button";
        if (idx !== undefined && !answered) b.addEventListener("click", () => { chosen.splice(p, 1); paint(); });
        slots.append(b);
      });
      pool.replaceChildren();
      r.letters.forEach((ch, idx) => {
        const b = el("button", "tile", ch);
        b.type = "button";
        b.disabled = answered || chosen.includes(idx);
        b.addEventListener("click", () => add(idx));
        pool.append(b);
      });
    };
    const reveal = (ok) => {
      answered = true;
      keys.bind(speak, "r", "прослухати", { badge: false });
      onResult(ok);
      if (ok) {
        award(run, 10);
      } else {
        addMistake(run, { title: r.word.es, sub: r.word.uk });
      }
      slots.classList.add(ok ? "ok" : "bad");
      feedback.className = "feedback " + (ok ? "ok" : "bad");
      feedback.textContent = ok ? "Правильно! +10 XP" : "Правильно: " + r.target + " — " + r.word.uk;
      feedback.hidden = false;
      ui.speakSpanish(r.word.es);
      footer.replaceChildren(nextControl(last ? "Показати результат" : "Далі", advance));
      paint();
    };
    const add = (idx) => {
      if (answered || chosen.includes(idx)) return;
      chosen.push(idx);
      paint();
      if (chosen.length === r.letters.length) {
        reveal(chosen.map((c) => r.letters[c]).join("") === r.target);
      }
    };
    const clear = keys.bind(button("Скинути", "btn secondary", () => { if (!answered) { chosen.length = 0; paint(); } }), "delete", "скинути");
    const unknown = keys.bind(button("Я не знаю цього слова", "btn secondary", () => { if (!answered) reveal(false); }), "esc", "не знаю");
    footer.append(clear, unknown);
    panel.append(slots, pool, feedback, footer);
    ui.showKeep(el("div", "kind", "Гра · Лексика"), meta, bar, panel);
    paint();
    // Тут важливий сам символ (e.key), а не фізична клавіша: користувач набирає слово.
    keys.screen({
      actions: [
        { key: "a–z", label: "літера", run: () => {}, when: () => !answered },
        { key: "backspace", label: "стерти", run: () => { chosen.pop(); paint(); }, when: () => !answered },
      ],
      onKey: (combo, e) => {
        if (answered || e.altKey || e.key.length !== 1) return false;
        const key = D.strip(e.key);
        const free = r.letters.map((ch, idx) => idx).filter((idx) => !chosen.includes(idx));
        const hit = free.find((idx) => r.letters[idx].toLowerCase() === e.key.toLowerCase()) ||
          free.find((idx) => D.strip(r.letters[idx]) === key);
        if (hit !== undefined) add(hit);
        return true;
      },
    });
  }

  // ---------- Слово в контексті ----------
  function runCloze(run) {
    const rounds = D.clozeRounds(ui.vocab(), 10, undefined, wordStatus);
    stepper(run, rounds, (r, i, advance) => {
      let answered = false;
      const last = i === rounds.length - 1;
      const { meta, bar } = quizFrame(run, i, rounds.length);
      const panel = el("div", "panel");
      panel.append(el("div", "kind", "Яке слово пропущено?"));
      const sentence = el("div", "question cloze-sentence");
      const blank = el("span", "blank", "_____");
      sentence.append(document.createTextNode(r.before), blank, document.createTextNode(r.after));
      panel.append(sentence, el("p", "muted", "Підказка: " + r.word.uk));

      const list = el("div", "options");
      const feedback = el("div", "feedback");
      feedback.hidden = true;
      const footer = el("div", "actions");
      const buttons = [];
      const reveal = (ok, pickedIdx) => {
        if (answered) return;
        answered = true;
        Progress.recordVocabWord(r.word.es, ok);
        buttons.forEach((b, k) => {
          b.disabled = true;
          if (r.options[k] === r.answer) b.classList.add("correct");
          else if (k === pickedIdx) b.classList.add("wrong");
          else b.classList.add("dim");
        });
        blank.textContent = r.answer;
        blank.classList.add(ok ? "ok" : "bad");
        if (ok) {
          run.score++;
          award(run, 5);
        } else {
          addMistake(run, { title: r.word.es, sub: r.word.uk, note: r.word.ctx });
        }
        feedback.className = "feedback " + (ok ? "ok" : "bad");
        feedback.textContent = ok ? "Правильно! +5 XP" : "Правильно: " + r.answer + " — " + r.word.uk;
        feedback.hidden = false;
        ui.speakSpanish(r.word.es);
        footer.replaceChildren(nextControl(last ? "Показати результат" : "Далі", advance));
      };
      r.options.forEach((opt, k) => {
        const b = optionButton(k + 1, opt);
        b.addEventListener("click", () => reveal(opt === r.answer, k));
        buttons.push(b);
        list.append(keys.bind(b, String(k + 1), "вибір", { badge: false }));
      });
      panel.append(list, feedback, footer);
      ui.showKeep(el("div", "kind", "Гра · Лексика"), meta, bar, panel);
      keys.screen({
        actions: [
          { key: "esc", label: "не знаю", run: () => reveal(false, -1), when: () => !answered },
          { key: "r", label: "прослухати", run: () => ui.speakSpanish(r.word.es) },
        ],
      });
    });
  }

  // ---------- Збери речення ----------
  // listen: true — речення звучить, а переклад відкривається лише за потреби.
  function runOrder(run, listen) {
    const rounds = D.orderRounds(grammarItems(run.ctx), singleTopic(run) ? 6 : 8);
    stepper(run, rounds, (r, i, advance) => {
      let answered = false;
      let attempt = 1;
      let placed = [];
      const last = i === rounds.length - 1;
      const { meta, bar } = quizFrame(run, i, rounds.length);
      const panel = el("div", "panel");
      const say = () => ui.speak([ui.cleanSpeech(r.item.full)]);
      panel.append(el("div", "kind", listen ? "Прослухайте й складіть речення" : "Складіть речення іспанською"));
      const question = el("div", "question", r.item.tr);
      if (listen) {
        const row = el("div", "vocab-prompt");
        const main = el("div", "vocab-prompt-main");
        const showTr = button("Показати переклад", "linkish", () => {
          question.hidden = false;
          showTr.hidden = true;
        });
        keys.bind(showTr, "alt+h", "переклад", { badge: false });
        question.hidden = true;
        main.append(el("div", "listen-prompt", "Слухайте речення"), question, showTr);
        const play = ui.toolButton(ui.ICON_SPEAK, "Прослухати", "r");
        play.addEventListener("click", say);
        row.append(main, play);
        panel.append(row);
      } else panel.append(question);
      const slots = el("div", "tile-row slots words");
      const pool = el("div", "tile-row words");
      const feedback = el("div", "feedback");
      feedback.hidden = true;
      const footer = el("div", "actions");
      let locked = 0;

      const paint = () => {
        slots.replaceChildren();
        if (!placed.length) slots.append(el("span", "muted", "Натискайте слова по порядку"));
        placed.forEach((idx, p) => {
          const b = el("button", "tile word" + (p < locked ? " locked" : ""), r.shuffled[idx]);
          b.type = "button";
          if (!answered && p >= locked) b.addEventListener("click", () => { placed.splice(p, 1); paint(); });
          slots.append(b);
        });
        pool.replaceChildren();
        r.shuffled.forEach((tok, idx) => {
          const b = el("button", "tile word", tok);
          b.type = "button";
          b.disabled = answered || placed.includes(idx);
          b.addEventListener("click", () => add(idx));
          if (WORD_KEYS[idx]) keys.bind(b, WORD_KEYS[idx], "слово");
          pool.append(b);
        });
      };
      const reveal = (ok) => {
        answered = true;
        slots.classList.add(ok ? "ok" : "bad");
        if (ok) {
          run.score++;
          const gain = attempt === 1 ? 10 : 5;
          award(run, gain);
          feedback.textContent = "Правильно! +" + gain + " XP";
        } else {
          addMistake(run, { title: r.item.es, sub: r.item.tr, note: firstLines(r.item.e, 2) });
          feedback.textContent = "Правильно: " + r.item.es;
        }
        feedback.className = "feedback " + (ok ? "ok" : "bad");
        feedback.hidden = false;
        question.hidden = false;
        say();
        footer.replaceChildren(nextControl(last ? "Показати результат" : "Далі", advance));
        paint();
      };
      const check = () => {
        if (answered || placed.length !== r.shuffled.length) return;
        const ok = placed.map((p) => r.shuffled[p]).join(" ") === r.tokens.join(" ");
        if (ok) return reveal(true);
        if (attempt === 1) {
          attempt = 2;
          const first = r.shuffled.findIndex((t) => t === r.tokens[0]);
          placed = [first];
          locked = 1;
          feedback.className = "feedback bad";
          feedback.textContent = "Не зовсім. Спробуйте ще раз: перше слово вже на місці.";
          feedback.hidden = false;
          paint();
        } else {
          reveal(false);
        }
      };
      const add = (idx) => {
        if (answered || placed.includes(idx)) return;
        placed.push(idx);
        paint();
        if (placed.length === r.shuffled.length) check();
      };
      footer.append(
        keys.bind(button("Скинути", "btn secondary", () => { if (!answered) { placed = placed.slice(0, locked); paint(); } }), "delete", "скинути"),
        keys.bind(button("Я не знаю", "btn secondary", () => { if (!answered) reveal(false); }), "esc", "не знаю")
      );
      panel.append(slots, pool, feedback, footer);
      ui.showKeep(el("div", "kind", "Гра · Граматика"), meta, bar, panel);
      paint();
      keys.screen({
        actions: [
          { key: "backspace", label: "стерти", run: () => { placed.pop(); paint(); }, when: () => !answered && placed.length > locked },
          { key: "r", label: "прослухати", run: say, when: () => answered },
        ],
      });
      if (listen) say();
    });
  }

  // ---------- Впиши форму ----------
  function runFill(run) {
    const rounds = D.fillRounds(grammarItems(run.ctx), singleTopic(run) ? 8 : 10);
    stepper(run, rounds, (r, i, advance) => {
      let answered = false;
      let hinted = false;
      const it = r.item;
      const last = i === rounds.length - 1;
      const { meta, bar } = quizFrame(run, i, rounds.length);
      const panel = el("div", "panel");
      panel.append(el("div", "kind", "Впишіть форму замість пропуску"));
      const q = el("div", "question", it.q);
      panel.append(q, el("p", "translation", it.tr));

      const form = el("div", "type-form");
      const input = el("input", "type-input");
      input.type = "text";
      input.autocomplete = "off";
      input.spellcheck = false;
      input.placeholder = "Введіть форму…";
      const submit = keys.bind(el("button", "btn", "Перевірити"), "enter", "перевірити");
      submit.type = "button";
      form.append(input, submit);
      const hintBtn = button("Підказка (-5 XP)", "btn secondary", () => {
        if (answered || hinted) return;
        hinted = true;
        hintBtn.disabled = true;
        hintLine.textContent = "Підказка: " + it.a[0] + "… (" + it.a.length + " символів)";
        input.focus();
      });
      keys.bind(hintBtn, "alt+h", "підказка");
      const hintLine = el("p", "muted");
      const feedback = el("div", "feedback");
      feedback.hidden = true;
      const footer = el("div", "actions");

      const reveal = (res, typed) => {
        answered = true;
        input.disabled = true;
        submit.disabled = true;
        hintBtn.disabled = true;
        q.textContent = it.full;
        if (res.ok) {
          run.score++;
          const gain = hinted ? 5 : 10;
          award(run, gain);
          feedback.textContent =
            (res.accentOnly ? "Правильно, але пишіть з наголосом: «" + it.a + "». " : "Правильно! ") + "+" + gain + " XP";
        } else {
          addMistake(run, { title: it.full, sub: it.tr, note: firstLines(it.e, 2) });
          feedback.textContent = (typed ? "Неправильно. " : "") + "Правильно: «" + it.a + "». " + firstLines(it.e, 1);
        }
        feedback.className = "feedback " + (res.ok ? "ok" : "bad");
        feedback.hidden = false;
        ui.speak([ui.cleanSpeech(it.full)]);
        footer.replaceChildren(nextControl(last ? "Показати результат" : "Далі", advance));
        footer.firstChild.focus();
      };
      const check = () => {
        if (answered || !input.value.trim()) return;
        reveal(D.checkTyped(input.value, it), input.value);
      };
      submit.addEventListener("click", check);
      footer.append(hintBtn, keys.bind(button("Я не знаю", "btn secondary", () => { if (!answered) reveal({ ok: false }, ""); }), "esc", "не знаю"));
      panel.append(form, hintLine, feedback, footer);
      ui.showKeep(el("div", "kind", "Гра · Граматика"), meta, bar, panel);
      input.focus();
    });
  }

  Object.assign(RUNNERS, {
    "word-sprint": runWordSprint,
    "gram-sprint": runGramSprint,
    match: runMatch,
    spell: runSpell,
    cloze: runCloze,
    order: (run) => runOrder(run, false),
    "listen-order": (run) => runOrder(run, true),
    fill: runFill,
  });

  window.Games = {
    init(u) {
      ui = u;
      return { renderHub, lessonGames, startLessonGame };
    },
    register: (id, runner) => { RUNNERS[id] = runner; },
    // Спільні частини для games-more.js.
    kit: {
      ui: () => ui,
      el, grammarItems, singleTopic, wordStatus, award, addMistake, button, optionButton, speakButton,
      finish, firstLines, stepper, quizFrame, nextControl, spellRound,
    },
  };
})();
