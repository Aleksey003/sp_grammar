// Екрани 10 ігор: Саванна, Аудіовиклик, Диктант, Картки, Кросворд, Брейншторм,
// Розстав пробіли, Знайди помилку, Виживання, Діалог. «Речення на слух» лежить у games.js.
// Раунди дає games-data.js, спільні частини екрана дає Games.kit.
(function () {
  const D = window.GamesData;
  const keys = window.Hotkeys;
  const {
    ui, el, grammarItems, singleTopic, wordStatus, award, addMistake, button, optionButton, speakButton,
    finish, firstLines, stepper, quizFrame, nextControl, spellRound,
  } = window.Games.kit;
  const LIVES = 3;

  const kindLine = (run) => el("div", "kind", "Гра · " + (run.game.kind === "vocab" ? "Лексика" : "Граматика"));
  const nextLabel = (last) => (last ? "Показати результат" : "Далі");
  const topicLine = (item) => "Тема: " + item.topic + (item.hint ? " · " + item.hint : "");
  const say = (item) => ui().speak([ui().cleanSpeech(item.full)]);

  function hearts(lives) {
    const node = el("span", "hearts", "♥".repeat(lives) + "♡".repeat(LIVES - lives));
    node.setAttribute("aria-label", "Життя: " + lives);
    return node;
  }

  function feedbackBox() {
    const box = el("div", "feedback");
    box.hidden = true;
    return {
      box,
      set(ok, text) {
        box.className = "feedback " + (ok ? "ok" : "bad");
        box.textContent = text;
        box.hidden = false;
      },
    };
  }

  // Екран з варіантами відповіді. cfg:
  // top — вузли над панеллю, head — вузли питання, options — тексти, answer — правильний текст,
  // onAnswer(ok, picked) повертає текст пояснення, next — перехід далі, label() — напис кнопки,
  // auto — після правильної відповіді перейти далі без натискання.
  function choiceScreen(run, cfg) {
    let answered = false;
    const panel = el("div", "panel");
    const list = el("div", "options");
    const feedback = feedbackBox();
    const footer = el("div", "actions");
    const buttons = [];
    const reveal = (picked) => {
      if (answered) return;
      answered = true;
      const ok = picked === cfg.answer;
      buttons.forEach((b, k) => {
        b.disabled = true;
        const text = cfg.options[k];
        b.classList.add(text === cfg.answer ? "correct" : text === picked ? "wrong" : "dim");
      });
      feedback.set(ok, cfg.onAnswer(ok, picked));
      if (cfg.auto && ok) setTimeout(cfg.next, 700);
      else footer.replaceChildren(nextControl(cfg.label(), cfg.next));
    };
    cfg.options.forEach((text, k) => {
      const b = optionButton(k + 1, text);
      b.addEventListener("click", () => reveal(text));
      buttons.push(b);
      list.append(keys.bind(b, String(k + 1), "вибір", { badge: false }));
    });
    footer.append(keys.bind(button("Я не знаю", "btn secondary", () => reveal(null)), "esc", "не знаю"));
    panel.append(...cfg.head, list, feedback.box, footer);
    ui().showKeep(kindLine(run), ...cfg.top, panel);
  }

  function listenPrompt(text, getText) {
    const row = el("div", "vocab-prompt");
    const main = el("div", "vocab-prompt-main");
    const title = el("div", "question listen-prompt", text);
    main.append(title);
    row.append(main, speakButton(getText));
    return { row, title, main };
  }

  // ---------- Саванна ----------
  function runSavanna(run) {
    const vocab = ui().vocab();
    const queue = D.prioritize(vocab, undefined, wordStatus);
    let lives = LIVES;
    let over = false;
    let frame = 0;
    let timer = 0;
    ui().onLeave(() => {
      over = true;
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    });
    const end = () => finish(run, String(run.score), [
      (lives > 0 ? "Ви пройшли всі слова. " : "") + "Правильно: " + run.score + " з " + run.total,
    ]);

    const step = () => {
      if (over) return;
      const word = queue.shift();
      if (!word || lives <= 0) return end();
      const round = D.translationRound(word, vocab, 4);
      // Слово падає 7 с, після кожної правильної відповіді швидше. Найменше — 2,5 с.
      const duration = Math.max(2500, 7000 - run.score * 150);
      let answered = false;
      let elapsed = 0;
      let prevTime = null;

      const meta = el("div", "vocab-meta");
      meta.append(hearts(lives), el("span", "ok-stat", "Очки: " + run.score));
      const field = el("div", "savanna-field");
      const falling = el("div", "savanna-word", word.es);
      field.append(falling);
      const list = el("div", "options savanna-options");
      const buttons = round.options.map((text, k) => {
        const b = optionButton(k + 1, text);
        b.addEventListener("click", () => answer(text));
        list.append(keys.bind(b, String(k + 1), "вибір", { badge: false }));
        return b;
      });

      const answer = (picked) => {
        if (answered || over) return;
        answered = true;
        cancelAnimationFrame(frame);
        const ok = picked === round.answer;
        run.total++;
        if (ok) {
          run.score++;
          award(run, 1);
        } else {
          lives--;
          addMistake(run, { title: word.es, sub: word.uk });
          meta.replaceChild(hearts(lives), meta.firstChild);
        }
        falling.classList.add(ok ? "ok" : "bad");
        buttons.forEach((b, k) => {
          b.disabled = true;
          const text = round.options[k];
          b.classList.add(text === round.answer ? "correct" : text === picked ? "wrong" : "dim");
        });
        timer = setTimeout(step, ok ? 450 : 1600);
      };

      const fall = (now) => {
        if (over || answered) return;
        // У схованій вкладці кадрів немає, тому великий проміжок не рахуємо: гра стоїть на паузі.
        if (prevTime !== null) elapsed += Math.min(100, now - prevTime);
        prevTime = now;
        const part = Math.min(1, elapsed / duration);
        falling.style.top = part * (field.clientHeight - falling.offsetHeight) + "px";
        if (part >= 1) answer(null);
        else frame = requestAnimationFrame(fall);
      };
      ui().showKeep(kindLine(run), meta, field, list);
      frame = requestAnimationFrame(fall);
    };
    step();
  }

  // ---------- Аудіовиклик ----------
  function runAudio(run) {
    const rounds = D.translationRounds(ui().vocab(), 10, 5, undefined, wordStatus);
    stepper(run, rounds, (r, i, advance) => {
      const { meta, bar } = quizFrame(run, i, rounds.length);
      const prompt = listenPrompt("Слухайте слово", () => r.word.es);
      choiceScreen(run, {
        top: [meta, bar],
        head: [el("div", "kind", "Оберіть переклад"), prompt.row],
        options: r.options,
        answer: r.answer,
        label: () => nextLabel(i === rounds.length - 1),
        next: advance,
        onAnswer: (ok) => {
          prompt.title.textContent = r.word.es;
          prompt.title.classList.remove("listen-prompt");
          Progress.recordVocabWord(r.word.es, ok);
          if (ok) {
            run.score++;
            award(run, 5);
            return "Правильно! +5 XP";
          }
          addMistake(run, { title: r.word.es, sub: r.word.uk, note: r.word.ctx });
          return "Правильно: " + r.word.es + " — " + r.word.uk;
        },
      });
      ui().speakSpanish(r.word.es);
    });
  }

  // ---------- Диктант слів ----------
  function runDictation(run) {
    const rounds = D.pickWords(D.dictationWords(ui().vocab()), 10, undefined, wordStatus);
    stepper(run, rounds, (word, i, advance) => {
      let answered = false;
      let hinted = false;
      const { meta, bar } = quizFrame(run, i, rounds.length);
      const prompt = listenPrompt("Слухайте слово", () => word.es);
      const hintLine = el("p", "muted", "Переклад: " + word.uk);
      hintLine.hidden = true;

      const form = el("div", "type-form");
      const input = el("input", "type-input");
      input.type = "text";
      input.autocomplete = "off";
      input.autocapitalize = "off";
      input.spellcheck = false;
      input.placeholder = "Напишіть, що чуєте…";
      const submit = keys.bind(button("Перевірити", "btn", () => {
        if (!answered && input.value.trim()) reveal(D.checkTyped(input.value, { a: word.es }));
      }), "enter", "перевірити");
      form.append(input, submit);

      const feedback = feedbackBox();
      const footer = el("div", "actions");
      const hint = keys.bind(button("Показати переклад (-5 XP)", "btn secondary", () => {
        hinted = true;
        hint.disabled = true;
        hintLine.hidden = false;
        input.focus();
      }), "alt+h", "переклад");
      const skip = keys.bind(button("Я не знаю", "btn secondary", () => {
        if (!answered) reveal({ ok: false });
      }), "esc", "не знаю");
      footer.append(hint, skip);

      const reveal = (res) => {
        answered = true;
        input.disabled = submit.disabled = true;
        prompt.title.textContent = word.es;
        prompt.title.classList.remove("listen-prompt");
        hintLine.hidden = false;
        Progress.recordVocabWord(word.es, res.ok);
        if (res.ok) {
          const gain = hinted ? 5 : 10;
          run.score++;
          award(run, gain);
          feedback.set(true, (res.accentOnly ? "Правильно, але пишіть з наголосом: «" + word.es + "». " : "Правильно! ") + "+" + gain + " XP");
        } else {
          addMistake(run, { title: word.es, sub: word.uk, note: word.ctx });
          feedback.set(false, "Правильно: «" + word.es + "»");
        }
        ui().speakSpanish(word.es);
        footer.replaceChildren(nextControl(nextLabel(i === rounds.length - 1), advance));
        footer.firstChild.focus();
      };

      const panel = el("div", "panel");
      panel.append(el("div", "kind", "Напишіть слово іспанською"), prompt.row, form, hintLine, feedback.box, footer);
      ui().showKeep(kindLine(run), meta, bar, panel);
      input.focus();
      ui().speakSpanish(word.es);
    });
  }

  // ---------- Словникові картки ----------
  function runCards(run) {
    const rounds = D.pickWords(ui().vocab(), 12, undefined, wordStatus);
    stepper(run, rounds, (word, i, advance) => {
      const { meta, bar } = quizFrame(run, i, rounds.length);
      const card = el("div", "flashcard");
      const back = el("div", "flashcard-back");
      back.append(el("div", "flashcard-uk", word.uk));
      if (word.ctx) back.append(el("div", "dict-ctx", word.ctx));
      back.hidden = true;
      card.append(el("div", "flashcard-es", word.es), speakButton(() => word.es), back);

      const rate = (known) => {
        Progress.recordVocabWord(word.es, known);
        if (known) {
          run.score++;
          award(run, 2);
        } else addMistake(run, { title: word.es, sub: word.uk, note: word.ctx });
        advance();
      };
      const footer = el("div", "actions");
      footer.append(keys.bind(button("Перевернути", "btn", () => {
        back.hidden = false;
        footer.replaceChildren(
          keys.bind(button("Знаю", "btn", () => rate(true)), "1", "знаю"),
          keys.bind(button("Не знаю", "btn secondary", () => rate(false)), "2", "не знаю")
        );
      }), "enter", "перевернути"));
      const panel = el("div", "panel");
      panel.append(el("div", "kind", "Згадайте переклад"), card, footer);
      ui().showKeep(kindLine(run), meta, bar, panel);
      ui().speakSpanish(word.es);
    });
  }

  // ---------- Кросворд ----------
  function runCrossword(run) {
    const cw = D.crossword(ui().vocab(), 8, undefined, wordStatus);
    if (!cw) return finish(run, "0", ["Не вдалося скласти кросворд. Спробуйте ще раз."]);
    const words = cw.words.map((w) => ({ ...w, solved: false, revealed: false }));
    const cells = new Map();
    const keyAt = (w, i) => (w.row + (w.dir === "down" ? i : 0)) + "," + (w.col + (w.dir === "across" ? i : 0));
    let current = words[0];
    let done = false;
    let timer = 0;
    ui().onLeave(() => {
      done = true;
      clearTimeout(timer);
    });

    const grid = el("div", "cross-grid");
    grid.style.setProperty("--cols", cw.cols);
    const clueNow = el("p", "cross-now");
    const scoreEl = el("span", "ok-stat");
    const feedback = feedbackBox();
    const clues = new Map();

    words.forEach((w) => w.letters.forEach((ch, i) => {
      const key = keyAt(w, i);
      if (!cells.has(key)) cells.set(key, { ch, words: [], input: null, num: 0 });
      const cell = cells.get(key);
      cell.words.push(w);
      if (i === 0) cell.num = w.num;
    }));

    const paint = () => {
      const active = new Set(current.letters.map((_, i) => keyAt(current, i)));
      cells.forEach((cell, key) => {
        cell.box.classList.toggle("active", active.has(key));
        cell.box.classList.toggle("ok", cell.words.some((w) => w.solved));
        cell.box.classList.toggle("shown", cell.words.some((w) => w.revealed) && !cell.words.some((w) => w.solved && !w.revealed));
        cell.input.readOnly = cell.words.some((w) => w.solved);
      });
      clues.forEach((node, w) => {
        node.classList.toggle("active", w === current);
        node.classList.toggle("done", w.solved);
      });
      clueNow.textContent = current.num + (current.dir === "across" ? " → " : " ↓ ") + current.word.uk + " (" + current.letters.length + ")";
      scoreEl.textContent = "Слів: " + words.filter((w) => w.solved).length + " з " + words.length;
    };
    const valueAt = (w, i) => D.foldLetters(cells.get(keyAt(w, i)).input.value);
    // Літеру n приймаємо замість ñ: такої клавіші може не бути.
    const same = (typed, ch) => typed === ch || (typed === "n" && ch === "ñ");
    const isRight = (w) => w.letters.every((ch, i) => same(valueAt(w, i), ch));
    const focusCell = (w, i) => {
      current = w;
      paint();
      const input = cells.get(keyAt(w, i)).input;
      input.focus();
      input.select();
    };
    const focusWord = (w) => {
      const empty = w.letters.findIndex((_, i) => !cells.get(keyAt(w, i)).input.value);
      focusCell(w, Math.max(0, empty));
    };

    const settle = () => {
      if (done) return;
      const fresh = words.filter((w) => !w.solved && isRight(w));
      fresh.forEach((w) => {
        w.solved = true;
        w.letters.forEach((ch, i) => { cells.get(keyAt(w, i)).input.value = ch; });
        Progress.recordVocabWord(w.word.es, !w.revealed);
        if (w.revealed) addMistake(run, { title: w.word.es, sub: w.word.uk, note: w.word.ctx });
        else {
          run.score++;
          award(run, 10);
        }
        feedback.set(!w.revealed, w.target + " — " + w.word.uk + (w.revealed ? "" : " · +10 XP"));
      });
      if (fresh.length) ui().speakSpanish(fresh[fresh.length - 1].word.es);
      paint();
      if (words.every((w) => w.solved)) {
        done = true;
        timer = setTimeout(() => finish(run, run.score + " з " + words.length, ["Слів без підказки: " + run.score]), 1400);
      } else if (fresh.includes(current)) focusWord(words.find((w) => !w.solved));
    };

    const indexIn = (w, key) => w.letters.findIndex((_, i) => keyAt(w, i) === key);
    cells.forEach((cell, key) => {
      const [r, c] = key.split(",").map(Number);
      const box = el("div", "cross-cell");
      box.style.gridRow = r + 1;
      box.style.gridColumn = c + 1;
      if (cell.num) box.append(el("span", "cross-num", String(cell.num)));
      const input = el("input");
      input.type = "text";
      input.autocomplete = "off";
      input.autocapitalize = "off";
      input.spellcheck = false;
      input.setAttribute("aria-label", "Рядок " + (r + 1) + ", стовпець " + (c + 1));
      cell.box = box;
      cell.input = input;
      input.addEventListener("mousedown", () => {
        // Другий клік по тій самій клітинці змінює напрямок.
        const other = cell.words.find((w) => w !== current);
        if (!cell.words.includes(current) || (document.activeElement === input && other)) current = other || cell.words[0];
        paint();
      });
      input.addEventListener("focus", () => {
        if (!cell.words.includes(current)) current = cell.words[0];
        input.select();
        paint();
      });
      input.addEventListener("input", () => {
        const letters = input.value.match(/\p{L}/gu);
        input.value = letters ? letters[letters.length - 1].toLowerCase() : "";
        box.classList.remove("bad");
        const w = current;
        const i = indexIn(w, key);
        settle();
        if (input.value && current === w && !w.solved && i < w.letters.length - 1) focusCell(w, i + 1);
      });
      input.addEventListener("keydown", (e) => {
        const move = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[e.key];
        if (move) {
          const next = cells.get(r + move[0] + "," + (c + move[1]));
          e.preventDefault();
          e.stopPropagation();
          if (!next) return;
          const dir = move[0] ? "down" : "across";
          current = next.words.find((w) => w.dir === dir) || next.words[0];
          next.input.focus();
          paint();
        } else if (e.key === "Backspace" && (!input.value || input.readOnly)) {
          const i = indexIn(current, key);
          if (i > 0) {
            e.preventDefault();
            const prev = cells.get(keyAt(current, i - 1)).input;
            if (!prev.readOnly) prev.value = "";
            focusCell(current, i - 1);
          }
        }
      });
      box.append(input);
      grid.append(box);
    });

    const clueCols = el("div", "cross-clues");
    [["across", "По горизонталі"], ["down", "По вертикалі"]].forEach(([dir, title]) => {
      const col = el("div");
      col.append(el("div", "field-label", title));
      words.filter((w) => w.dir === dir).forEach((w) => {
        const b = button(w.num + ". " + w.word.uk + " (" + w.letters.length + ")", "cross-clue", () => focusWord(w));
        clues.set(w, b);
        col.append(b);
      });
      clueCols.append(col);
    });

    const footer = el("div", "actions");
    footer.append(
      keys.bind(button("Перевірити", "btn", () => {
        let wrong = 0;
        cells.forEach((cell) => {
          const bad = Boolean(cell.input.value) && !same(D.foldLetters(cell.input.value), cell.ch);
          cell.box.classList.toggle("bad", bad);
          if (bad) wrong++;
        });
        feedback.set(!wrong, wrong ? "Неправильних літер: " + wrong : "Помилок немає. Продовжуйте.");
      }), "enter", "перевірити"),
      keys.bind(button("Відкрити слово", "btn secondary", () => {
        if (done || current.solved) return;
        current.revealed = true;
        current.letters.forEach((ch, i) => {
          const cell = cells.get(keyAt(current, i));
          cell.input.value = ch;
          cell.box.classList.remove("bad");
        });
        settle();
      }), "esc", "відкрити слово")
    );
    const meta = el("div", "vocab-meta");
    meta.append(scoreEl);
    const panel = el("div", "panel");
    panel.append(el("div", "kind", "Впишіть слова іспанською"), clueNow, grid, feedback.box, footer, clueCols);
    ui().showKeep(kindLine(run), meta, panel);
    focusWord(current);
  }

  // ---------- Брейншторм ----------
  function runBrainstorm(run) {
    const GOAL = 5;
    const vocab = ui().vocab();
    const pool = D.prioritize(D.spellWords(vocab), undefined, wordStatus).slice(0, 20);
    const chosen = [];
    const results = new Map();
    let shown = 0;
    let over = false;
    ui().onLeave(() => { over = true; });

    const stageMeta = (stage, text) => {
      const meta = el("div", "vocab-meta");
      meta.append(el("span", null, "Крок " + stage + " з 3"), el("span", "ok-stat", text));
      return meta;
    };

    const sift = () => {
      if (over) return;
      if (chosen.length >= GOAL || shown >= pool.length) return chosen.length ? translate(0) : nothing();
      const word = pool[shown++];
      const next = (learn) => {
        if (learn) chosen.push(word);
        sift();
      };
      const row = el("div", "vocab-prompt");
      const main = el("div", "vocab-prompt-main");
      main.append(el("div", "question phrase-text", word.es));
      row.append(main, speakButton(() => word.es));
      const footer = el("div", "actions");
      footer.append(
        keys.bind(button("Вчити", "btn", () => next(true)), "1", "вчити"),
        keys.bind(button("Знаю", "btn secondary", () => next(false)), "2", "знаю")
      );
      if (chosen.length) footer.append(keys.bind(button("Почати з " + chosen.length, "btn secondary", () => translate(0)), "enter", "почати"));
      const panel = el("div", "panel");
      panel.append(el("div", "kind", "Чи знаєте ви це слово?"), row, footer);
      ui().showKeep(kindLine(run), stageMeta(1, "Вибрано: " + chosen.length + " з " + GOAL), panel);
      ui().speakSpanish(word.es);
    };
    const nothing = () => finish(run, "0", ["Ви знаєте всі показані слова. Зіграйте ще раз, щоб побачити інші."]);

    const translate = (i) => {
      if (over) return;
      if (i >= chosen.length) return spell();
      const r = D.translationRound(chosen[i], vocab, 4);
      const row = el("div", "vocab-prompt");
      const main = el("div", "vocab-prompt-main");
      main.append(el("div", "question phrase-text", r.word.es));
      row.append(main, speakButton(() => r.word.es));
      choiceScreen(run, {
        top: [stageMeta(2, "Слово " + (i + 1) + " з " + chosen.length)],
        head: [el("div", "kind", "Оберіть переклад"), row],
        options: r.options,
        answer: r.answer,
        label: () => "Далі",
        next: () => translate(i + 1),
        onAnswer: (ok) => {
          results.set(r.word, ok);
          if (ok) award(run, 5);
          else addMistake(run, { title: r.word.es, sub: r.word.uk, note: r.word.ctx });
          return (ok ? "Правильно! +5 XP" : "Правильно: " + r.word.uk) + (r.word.ctx ? " · " + r.word.ctx : "");
        },
      });
      ui().speakSpanish(r.word.es);
    };

    const spell = () => {
      const rounds = D.spellRounds(chosen, chosen.length);
      const step = (i) => {
        if (over) return;
        if (i >= rounds.length) {
          return finish(run, run.score + " з " + chosen.length, ["Слів без помилок у двох кроках: " + run.score]);
        }
        spellRound(run, rounds[i], i, rounds.length, () => step(i + 1), (ok) => {
          const both = ok && results.get(rounds[i].word);
          Progress.recordVocabWord(rounds[i].word.es, both);
          if (both) run.score++;
        });
      };
      step(0);
    };
    sift();
  }

  // ---------- Розстав пробіли ----------
  function runSpaces(run) {
    const rounds = D.spacesRounds(grammarItems(run.ctx), singleTopic(run) ? 5 : 8);
    stepper(run, rounds, (r, i, advance) => {
      let answered = false;
      let cursor = 1;
      const breaks = new Set();
      const { meta, bar } = quizFrame(run, i, rounds.length);
      const line = el("div", "spaces-line");
      const feedback = feedbackBox();
      const footer = el("div", "actions");
      const letters = r.letters.map((ch, idx) => {
        const b = button(ch, "space-letter", () => toggle(idx));
        b.tabIndex = -1;
        line.append(b);
        return b;
      });
      const paint = () => letters.forEach((b, idx) => {
        b.classList.toggle("gap", breaks.has(idx));
        b.classList.toggle("cursor", !answered && idx === cursor);
        b.disabled = answered || idx === 0;
        if (answered) {
          b.classList.toggle("missed", r.breaks.includes(idx) && !breaks.has(idx));
          b.classList.toggle("extra", breaks.has(idx) && !r.breaks.includes(idx));
        }
      });
      const toggle = (idx) => {
        if (answered || idx === 0) return;
        cursor = idx;
        if (breaks.has(idx)) breaks.delete(idx);
        else breaks.add(idx);
        paint();
      };
      const reveal = (ok) => {
        answered = true;
        paint();
        if (ok) {
          run.score++;
          award(run, 10);
          feedback.set(true, "Правильно! +10 XP · " + r.item.full);
        } else {
          addMistake(run, { title: r.item.full, sub: r.item.tr });
          feedback.set(false, "Правильно: " + r.item.full);
        }
        say(r.item);
        footer.replaceChildren(nextControl(nextLabel(i === rounds.length - 1), advance));
      };
      const check = () => {
        if (answered) return;
        if (!breaks.size) return feedback.set(false, "Спершу поставте пробіли.");
        reveal(breaks.size === r.breaks.length && r.breaks.every((b) => breaks.has(b)));
      };
      footer.append(
        keys.bind(button("Перевірити", "btn", check), "enter", "перевірити"),
        keys.bind(button("Скинути", "btn secondary", () => { breaks.clear(); paint(); }), "delete", "скинути"),
        keys.bind(button("Я не знаю", "btn secondary", () => { if (!answered) reveal(false); }), "esc", "не знаю")
      );
      const panel = el("div", "panel");
      panel.append(
        el("div", "kind", "Натисніть першу літеру кожного нового слова"),
        el("div", "question", r.item.tr), line, feedback.box, footer
      );
      ui().showKeep(kindLine(run), meta, bar, panel);
      paint();
      keys.screen({
        actions: [
          { key: "← →", label: "літера", run: () => {}, when: () => !answered },
          { key: "пробіл", label: "пробіл", run: () => {}, when: () => !answered },
          { key: "r", label: "прослухати", run: () => say(r.item), when: () => answered },
        ],
        onKey: (combo, e) => {
          if (answered) return false;
          if (e.key === "ArrowLeft") cursor = Math.max(1, cursor - 1);
          else if (e.key === "ArrowRight") cursor = Math.min(letters.length - 1, cursor + 1);
          else if (e.key === " ") toggle(cursor);
          else return false;
          paint();
          return true;
        },
      });
    });
  }

  // ---------- Знайди помилку ----------
  function runFindError(run) {
    const WORD_KEYS = "1234567890qwetyuiop";
    const rounds = D.errorRounds(grammarItems(run.ctx), singleTopic(run) ? 6 : 10);
    stepper(run, rounds, (r, i, advance) => {
      let answered = false;
      const { meta, bar } = quizFrame(run, i, rounds.length);
      const row = el("div", "tile-row words");
      const feedback = feedbackBox();
      const footer = el("div", "actions");
      const tiles = r.tokens.map((tok, idx) => {
        const b = button(tok, "tile word", () => reveal(idx));
        if (WORD_KEYS[idx]) keys.bind(b, WORD_KEYS[idx], "слово");
        row.append(b);
        return b;
      });
      const reveal = (idx) => {
        if (answered) return;
        answered = true;
        const ok = r.bad.includes(idx);
        tiles.forEach((b, k) => {
          b.disabled = true;
          if (r.bad.includes(k)) b.classList.add("bad");
          else if (k === idx) b.classList.add("picked");
        });
        if (ok) {
          run.score++;
          award(run, 5);
        } else addMistake(run, { title: r.item.full, sub: r.item.tr, note: firstLines(r.item.e, 2) });
        feedback.set(ok, (ok ? "Правильно! +5 XP. " : "") + "«" + r.wrong + "» → «" + r.item.a + "». " + firstLines(r.item.e, 1));
        say(r.item);
        footer.replaceChildren(nextControl(nextLabel(i === rounds.length - 1), advance));
      };
      footer.append(keys.bind(button("Я не знаю", "btn secondary", () => reveal(-1)), "esc", "не знаю"));
      const panel = el("div", "panel");
      panel.append(el("div", "kind", "Натисніть слово з помилкою"), el("p", "muted", topicLine(r.item)));
      if (r.item.context) panel.append(el("div", "question", r.item.context + " →"));
      panel.append(row, feedback.box, footer);
      ui().showKeep(kindLine(run), meta, bar, panel);
      keys.screen({ actions: [{ key: "r", label: "прослухати", run: () => say(r.item), when: () => answered }] });
    });
  }

  // ---------- Виживання ----------
  function runSurvive(run) {
    const items = D.sprintItems(grammarItems(run.ctx));
    let queue = [];
    let prev = null;
    let lives = LIVES;
    let over = false;
    ui().onLeave(() => { over = true; });
    const end = () => finish(run, String(run.score), ["Правильно: " + run.score + " з " + run.total]);

    const step = () => {
      if (over) return;
      if (lives <= 0) return end();
      if (!queue.length) {
        queue = D.shuffle(items);
        // Нове коло не починається з вправи, яка щойно була.
        if (queue.length > 1 && queue[0] === prev) queue.push(queue.shift());
      }
      const item = queue.shift();
      prev = item;
      const meta = el("div", "vocab-meta");
      const scoreEl = el("span", "ok-stat", "Очки: " + run.score);
      const stop = keys.bind(button("Завершити гру", "linkish", end), "alt+q", "завершити", { badge: false });
      meta.append(hearts(lives), scoreEl, stop);
      const question = el("div", "question", item.q);
      choiceScreen(run, {
        top: [meta],
        head: [el("div", "kind", "Оберіть форму"), question, el("p", "muted", "Тема: " + item.topic)],
        options: D.choiceOptions(item),
        answer: item.a,
        auto: true,
        label: () => nextLabel(lives <= 0),
        next: step,
        onAnswer: (ok) => {
          run.total++;
          question.textContent = item.full;
          if (ok) {
            run.score++;
            award(run, 2);
            scoreEl.textContent = "Очки: " + run.score;
            return "Правильно! +2 XP";
          }
          lives--;
          meta.replaceChild(hearts(lives), meta.firstChild);
          addMistake(run, { title: item.full, sub: item.tr, note: firstLines(item.e, 2) });
          say(item);
          return "Правильно: «" + item.a + "». " + firstLines(item.e, 1);
        },
      });
    };
    step();
  }

  // ---------- Діалог з інструктором ----------
  function runDialog(run) {
    const rounds = D.dialogRounds(grammarItems(run.ctx), 8);
    stepper(run, rounds, (r, i, advance) => {
      const { item } = r;
      const ask = () => ui().speak([ui().cleanSpeech(item.prompt)]);
      const { meta, bar } = quizFrame(run, i, rounds.length);
      const row = el("div", "vocab-prompt");
      const main = el("div", "vocab-prompt-main");
      const tr = el("p", "translation", item.promptTr);
      tr.hidden = true;
      const bubble = el("div", "dialog-bubble", item.prompt);
      main.append(bubble);
      if (item.promptTr) {
        const showTr = button("Показати переклад", "linkish", () => {
          tr.hidden = false;
          showTr.hidden = true;
        });
        main.append(tr, keys.bind(showTr, "t", "переклад", { badge: false }));
      }
      const play = ui().toolButton(ui().ICON_SPEAK, "Прослухати", "r");
      play.hidden = !ui().canSpeak();
      play.addEventListener("click", ask);
      row.append(main, play);
      choiceScreen(run, {
        top: [meta, bar],
        head: [el("div", "kind", "Оберіть відповідь"), row],
        options: r.options,
        answer: item.a,
        label: () => nextLabel(i === rounds.length - 1),
        next: advance,
        onAnswer: (ok) => {
          say(item);
          if (ok) {
            run.score++;
            award(run, 5);
            return "Правильно! +5 XP. " + item.tr;
          }
          addMistake(run, { title: item.prompt + " — " + item.a, sub: item.tr, note: firstLines(item.e, 2) });
          return "Правильно: «" + item.a + "». " + firstLines(item.e, 1);
        },
      });
      ask();
    });
  }

  const register = window.Games.register;
  register("savanna", runSavanna);
  register("audio", runAudio);
  register("dictation", runDictation);
  register("cards", runCards);
  register("crossword", runCrossword);
  register("brainstorm", runBrainstorm);
  register("spaces", runSpaces);
  register("find-error", runFindError);
  register("survive", runSurvive);
  register("dialog", runDialog);
})();
