// Розділ «Ігри»: каталог, сім ігор і спільний екран результату.
// Дані для раундів дає games-data.js. Допоміжні функції інтерфейсу передає app.js через Games.init(ui).
(function () {
  const D = window.GamesData;
  const SPRINT_SEC = 60;
  const MIN_ITEMS = 5;
  let ui = null;
  let grammarLevel = "all";

  const el = (...args) => ui.el(...args);
  const prefix = () => ui.subject().progressPrefix || "";
  const bestKey = (run) =>
    prefix() + "game:" + run.game.id + (run.ctx.lessonIndex !== undefined ? ":l" + run.ctx.lessonIndex : "");
  const gameById = (id) => D.GAMES.find((g) => g.id === id);

  function grammarItems(ctx) {
    return D.sentenceItems(ui.lessons(), {
      level: ctx && ctx.level,
      lessonIndex: ctx && ctx.lessonIndex,
    });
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
    ui.detachKeys();
    ui.setView("games");
    ui.setTopNav("games");
    const subj = ui.subject();
    const levels = Object.keys(typeof LEVELS !== "undefined" ? LEVELS : {}).filter((k) => ui.lessons().some((l) => l.level === k));
    if (grammarLevel !== "all" && !levels.includes(grammarLevel)) grammarLevel = "all";
    const vocabAvail = D.availability(subj, []);
    const gramItems = grammarItems({ level: grammarLevel });
    const gramAvail = D.availability(subj, gramItems);

    const tile = (game, count) => {
      const card = el("button", "card game-card");
      card.type = "button";
      card.append(el("div", "num", game.kind === "vocab" ? "Лексика" : "Граматика"));
      card.append(el("div", "name", game.title));
      const best = Progress.getBest(prefix() + "game:" + game.id);
      let line = game.hint;
      if (count < MIN_ITEMS) {
        line = "Замало матеріалу";
        card.disabled = true;
      } else if (best !== undefined) {
        line = "Рекорд: " + best + " · " + game.hint;
        card.classList.add("done");
      }
      card.append(el("div", "score", line));
      card.addEventListener("click", () => start(game.id, { level: grammarLevel }));
      return card;
    };

    const nodes = [ui.renderSubjectBar(), el("h1", null, "Ігри · " + subj.shortTitle), xpPanel()];
    nodes.push(el("h2", null, "Лексика"));
    const vGrid = el("div", "grid");
    D.GAMES.filter((g) => g.kind === "vocab").forEach((g) => vGrid.append(tile(g, vocabAvail[g.id])));
    nodes.push(vGrid);

    nodes.push(el("h2", null, "Граматика"));
    const chips = el("div", "chip-row game-levels");
    [["all", "Усі рівні"], ...levels.map((k) => [k, LEVELS[k]])].forEach(([id, label]) => {
      const chip = el("button", "chip" + (grammarLevel === id ? " active" : ""), label);
      chip.type = "button";
      chip.addEventListener("click", () => {
        grammarLevel = id;
        renderHub();
      });
      chips.append(chip);
    });
    nodes.push(chips);
    const gGrid = el("div", "grid");
    D.GAMES.filter((g) => g.kind === "grammar").forEach((g) => gGrid.append(tile(g, gramAvail[g.id])));
    nodes.push(gGrid);
    ui.show(...nodes);
  }

  // Ігри, доступні для окремого уроку (кнопки на екрані результату).
  function lessonGames(lessonIndex) {
    const items = grammarItems({ lessonIndex });
    const avail = D.availability({ vocabulary: [], lessons: [] }, items);
    return ["order", "fill"].filter((id) => avail[id] >= MIN_ITEMS).map(gameById);
  }

  function startLessonGame(gameId, lessonIndex) {
    start(gameId, { lessonIndex });
  }

  function start(id, ctx) {
    ctx = ctx || {};
    const game = gameById(id);
    ui.setView("games-play");
    ui.setTopNav("games");
    const run = { game, ctx, xp: 0, score: 0, total: 0, correct: 0, mistakes: [] };
    if (id === "word-sprint") runWordSprint(run);
    else if (id === "gram-sprint") runGramSprint(run);
    else if (id === "match") runMatch(run);
    else if (id === "spell") runSpell(run);
    else if (id === "cloze") runCloze(run);
    else if (id === "order") runOrder(run);
    else if (id === "fill") runFill(run);
  }

  // ---------- Спільні помічники ----------
  const award = (run, n) => {
    if (n > 0) {
      run.xp += n;
      Progress.addXp(n);
    }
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
    const btn = ui.toolButton(ui.ICON_SPEAK, "Прослухати");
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
    ui.detachKeys();
    ui.setView("games-result");
    const key = bestKey(run);
    const prev = Progress.getBest(key);
    Progress.recordLesson(key, run.score);
    const panel = el("div", "panel");
    panel.append(el("div", "kind", "Результат"), el("div", "big", big));
    (lines || []).forEach((t) => panel.append(el("p", null, t)));
    panel.append(el("p", "game-xp", "+" + run.xp + " XP"));
    if (run.score > 0 && (prev === undefined || run.score > prev)) {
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
      button("Ще раз", "btn", () => start(run.game.id, run.ctx)),
      button("До ігор", "btn secondary", renderHub),
      button("До каталогу", "btn secondary", ui.goCatalog)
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
      return queue.pop();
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
      speakBtn = ui.toolButton(ui.ICON_SPEAK, "Прослухати");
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
    panel.append(list, feedback, ui.hotkeyLegend([["1", cfg.labels[0]], ["2", cfg.labels[1]]]));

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
        run.mistakes.push(m);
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
    ui.attachKeys((e) => {
      if (e.key === "1") answer(true);
      else if (e.key === "2") answer(false);
      else if (e.key.toLowerCase() === "r" && speakBtn) ui.speakSpanish(cfg.speak(round));
    });
  }

  function runWordSprint(run) {
    const vocab = ui.vocab();
    runSprint(run, {
      labels: ["Так", "Ні"],
      refill: () => D.shuffle(vocab).map((w) => D.wordSprintRound(w, vocab)),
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
      mistake: (r) => ({
        title: r.text,
        sub: r.isCorrect ? "Це було правильно" : "Правильно: " + r.correctText,
        note: firstLines(r.item.e, 2),
      }),
    });
  }

  // ---------- Знайди пару ----------
  function runMatch(run) {
    const boards = D.matchBoards(ui.vocab(), 2, 6);
    const totalPairs = boards.reduce((n, b) => n + b.length, 0);
    let boardIdx = 0;
    let errors = 0;
    let alive = true;
    const startedAt = Date.now();
    const timerEl = el("span", "review-timer", "0 с");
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
          run.mistakes.push({ title: board[a].es, sub: board[a].uk });
          const x = find(btnsL, a);
          const y = find(btnsR, b);
          [x, y].forEach((n) => n.classList.add("wrong"));
          setTimeout(() => {
            [x, y].forEach((n) => n.classList.remove("wrong", "sel"));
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
      meta.append(timerEl, el("span", "streak-stat", "Помилок: " + errors));
      ui.showKeep(el("div", "kind", "Гра · Лексика"), meta, panel);
      ui.attachKeys(() => {});
    };

    const complete = () => {
      clearInterval(timerId);
      const sec = Math.floor((Date.now() - startedAt) / 1000);
      run.score = Math.max(0, totalPairs - errors);
      finish(run, totalPairs - errors < 0 ? "0" : run.score + " з " + totalPairs, [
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
    const btn = ui.withEnterHint(el("button", "btn", label));
    btn.type = "button";
    btn.addEventListener("click", go);
    return btn;
  }

  // ---------- Збери слово ----------
  function runSpell(run) {
    const rounds = D.spellRounds(ui.vocab(), 8);
    stepper(run, rounds, (r, i, advance) => {
      let answered = false;
      const chosen = [];
      const last = i === rounds.length - 1;
      const { meta, bar } = quizFrame(run, i, rounds.length);
      const panel = el("div", "panel");
      panel.append(el("div", "kind", "Складіть слово іспанською"));
      const row = el("div", "vocab-prompt");
      const pm = el("div", "vocab-prompt-main");
      pm.append(el("div", "question phrase-text", r.word.uk));
      row.append(pm, speakButton(() => r.word.es));
      panel.append(row);
      if (r.word.ctx) panel.append(el("div", "dict-ctx vocab-ctx", r.word.ctx.replace(new RegExp(r.target, "i"), "___")));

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
        Progress.recordVocabWord(r.word.es, ok);
        if (ok) {
          run.score++;
          award(run, 10);
        } else {
          run.mistakes.push({ title: r.word.es, sub: r.word.uk });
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
      const clear = button("Скинути", "btn secondary", () => { if (!answered) { chosen.length = 0; paint(); } });
      const unknown = button("Я не знаю цього слова", "btn secondary", () => { if (!answered) reveal(false); });
      footer.append(clear, unknown);
      panel.append(slots, pool, feedback, footer, ui.hotkeyLegend([["a-z", "літера"], ["Backspace", "стерти"], ["Esc", "не знаю"], ["R", "прослухати"], ["Enter", "далі"]]));
      ui.showKeep(el("div", "kind", "Гра · Лексика"), meta, bar, panel);
      paint();
      ui.attachKeys((e) => {
        if (e.key === "Enter") {
          if (answered) advance();
        } else if (e.key === "Backspace") {
          if (!answered) { chosen.pop(); paint(); }
        } else if (e.key === "Escape") {
          if (!answered) reveal(false);
        } else if (e.key.length === 1 && e.key.toLowerCase() === "r" && answered) {
          ui.speakSpanish(r.word.es);
        } else if (e.key.length === 1 && !answered) {
          const key = D.strip(e.key);
          const free = r.letters.map((ch, idx) => idx).filter((idx) => !chosen.includes(idx));
          const hit = free.find((idx) => r.letters[idx].toLowerCase() === e.key.toLowerCase()) ||
            free.find((idx) => D.strip(r.letters[idx]) === key);
          if (hit !== undefined) add(hit);
        }
      });
    });
  }

  // ---------- Слово в контексті ----------
  function runCloze(run) {
    const rounds = D.clozeRounds(ui.vocab(), 10);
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
          run.mistakes.push({ title: r.word.es, sub: r.word.uk, note: r.word.ctx });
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
        list.append(b);
      });
      panel.append(list, feedback, footer, ui.hotkeyLegend([["1-4", "вибір"], ["Esc", "не знаю"], ["R", "прослухати"], ["Enter", "далі"]]));
      ui.showKeep(el("div", "kind", "Гра · Лексика"), meta, bar, panel);
      ui.attachKeys((e) => {
        if (["1", "2", "3", "4"].includes(e.key)) {
          const k = parseInt(e.key, 10) - 1;
          if (!answered && buttons[k]) buttons[k].click();
        } else if (e.key === "Enter") {
          if (answered) advance();
        } else if (e.key === "Escape") {
          reveal(false, -1);
        } else if (e.key.toLowerCase() === "r") {
          ui.speakSpanish(r.word.es);
        }
      });
    });
  }

  // ---------- Збери речення ----------
  function runOrder(run) {
    const rounds = D.orderRounds(grammarItems(run.ctx), run.ctx.lessonIndex !== undefined ? 6 : 8);
    stepper(run, rounds, (r, i, advance) => {
      let answered = false;
      let attempt = 1;
      let placed = [];
      const last = i === rounds.length - 1;
      const { meta, bar } = quizFrame(run, i, rounds.length);
      const panel = el("div", "panel");
      panel.append(el("div", "kind", "Складіть речення іспанською"));
      panel.append(el("div", "question", r.item.tr));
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
          run.mistakes.push({ title: r.item.es, sub: r.item.tr, note: firstLines(r.item.e, 2) });
          feedback.textContent = "Правильно: " + r.item.es;
        }
        feedback.className = "feedback " + (ok ? "ok" : "bad");
        feedback.hidden = false;
        ui.speak([ui.cleanSpeech(r.item.es)]);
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
        button("Скинути", "btn secondary", () => { if (!answered) { placed = placed.slice(0, locked); paint(); } }),
        button("Я не знаю", "btn secondary", () => { if (!answered) reveal(false); })
      );
      panel.append(slots, pool, feedback, footer, ui.hotkeyLegend([["Backspace", "стерти"], ["Esc", "не знаю"], ["R", "прослухати"], ["Enter", "далі"]]));
      ui.showKeep(el("div", "kind", "Гра · Граматика"), meta, bar, panel);
      paint();
      ui.attachKeys((e) => {
        if (e.key === "Enter") {
          if (answered) advance();
        } else if (e.key === "Backspace") {
          if (!answered && placed.length > locked) { placed.pop(); paint(); }
        } else if (e.key === "Escape") {
          if (!answered) reveal(false);
        } else if (e.key.toLowerCase() === "r" && answered) {
          ui.speak([ui.cleanSpeech(r.item.es)]);
        }
      });
    });
  }

  // ---------- Впиши форму ----------
  function runFill(run) {
    const rounds = D.fillRounds(grammarItems(run.ctx), run.ctx.lessonIndex !== undefined ? 8 : 10);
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
      const submit = ui.withEnterHint(el("button", "btn", "Перевірити"));
      submit.type = "button";
      form.append(input, submit);
      const hintBtn = button("Підказка (-5 XP)", "btn secondary", () => {
        if (answered || hinted) return;
        hinted = true;
        hintBtn.disabled = true;
        hintLine.textContent = "Підказка: " + it.a[0] + "… (" + it.a.length + " символів)";
        input.focus();
      });
      const hintLine = el("p", "muted");
      const feedback = el("div", "feedback");
      feedback.hidden = true;
      const footer = el("div", "actions");

      const reveal = (res, typed) => {
        answered = true;
        input.disabled = true;
        submit.disabled = true;
        hintBtn.disabled = true;
        q.textContent = it.es;
        if (res.ok) {
          run.score++;
          const gain = hinted ? 5 : 10;
          award(run, gain);
          feedback.textContent =
            (res.accentOnly ? "Правильно, але пишіть з наголосом: «" + it.a + "». " : "Правильно! ") + "+" + gain + " XP";
        } else {
          run.mistakes.push({ title: it.es, sub: it.tr, note: firstLines(it.e, 2) });
          feedback.textContent = (typed ? "Неправильно. " : "") + "Правильно: «" + it.a + "». " + firstLines(it.e, 1);
        }
        feedback.className = "feedback " + (res.ok ? "ok" : "bad");
        feedback.hidden = false;
        ui.speak([ui.cleanSpeech(it.es)]);
        footer.replaceChildren(nextControl(last ? "Показати результат" : "Далі", advance));
        footer.firstChild.focus();
      };
      const check = () => {
        if (answered || !input.value.trim()) return;
        reveal(D.checkTyped(input.value, it), input.value);
      };
      submit.addEventListener("click", check);
      footer.append(hintBtn, button("Я не знаю", "btn secondary", () => { if (!answered) reveal({ ok: false }, ""); }));
      panel.append(form, hintLine, feedback, footer, ui.hotkeyLegend([["Enter", "перевірити / далі"], ["Esc", "не знаю"]]));
      ui.showKeep(el("div", "kind", "Гра · Граматика"), meta, bar, panel);
      input.focus();
      ui.attachKeys((e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          if (answered) advance();
          else check();
        } else if (e.key === "Escape") {
          if (!answered) reveal({ ok: false }, "");
        }
      });
    });
  }

  window.Games = {
    init(u) {
      ui = u;
      return { renderHub, lessonGames, startLessonGame };
    },
  };
})();
