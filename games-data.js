// Дані для ігор: відбір матеріалу й побудова раундів. Без DOM.
// Модуль працює в браузері (window.GamesData) і в Node (require), як speech-text.js.
(function (root) {
  const GAMES = [
    { id: "word-sprint", kind: "vocab", title: "Спринт слів", hint: "60 секунд: чи збігається слово з перекладом?", xp: 1 },
    { id: "match", kind: "vocab", title: "Знайди пару", hint: "З'єднайте іспанські слова з перекладами", xp: 2 },
    { id: "spell", kind: "vocab", title: "Збери слово", hint: "Складіть іспанське слово з літер", xp: 10 },
    { id: "cloze", kind: "vocab", title: "Слово в контексті", hint: "Оберіть слово, якого бракує в реченні", xp: 5 },
    { id: "order", kind: "grammar", title: "Збери речення", hint: "Складіть речення зі слів за перекладом", xp: 10 },
    { id: "fill", kind: "grammar", title: "Впиши форму", hint: "Введіть форму замість пропуску без варіантів", xp: 10 },
    { id: "gram-sprint", kind: "grammar", title: "Граматичний спринт", hint: "60 секунд: речення правильне чи з помилкою?", xp: 1 },
  ];

  const ORDER_MIN_WORDS = 4;
  const ORDER_MAX_WORDS = 12;

  function shuffle(list, rng) {
    rng = rng || Math.random;
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function strip(text) {
    return String(text || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[¿?¡!.,;:]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  // Строге порівняння: з наголосами, без регістру й пунктуації.
  function strict(text) {
    return String(text || "")
      .toLowerCase()
      .normalize("NFC")
      .replace(/[¿?¡!.,;:]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  // Перший варіант запису слова: без «/» і без дужок.
  function plainEs(es) {
    return String(es || "")
      .split("/")[0]
      .replace(/\s*\([^)]*\)/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  const isClean = (text) => !/[→()\/]/.test(text);

  // ---------- Граматика ----------
  // Речення з уроків: { es, tr, type, lessonIndex, level, q, a, wrong, e }.
  function sentenceItems(lessons, opts) {
    opts = opts || {};
    const out = [];
    (lessons || []).forEach((lesson, lessonIndex) => {
      if (opts.level && opts.level !== "all" && lesson.level !== opts.level) return;
      if (opts.lessonIndex !== undefined && opts.lessonIndex !== lessonIndex) return;
      (lesson.ex || []).forEach((ex) => {
        if (ex.type === "gap") {
          if ((ex.q.match(/___/g) || []).length !== 1) return;
          const es = ex.q.replace("___", ex.a);
          if (!isClean(es)) return;
          out.push({ es, tr: ex.tr || "", type: "gap", lessonIndex, level: lesson.level, q: ex.q, a: ex.a, wrong: ex.wrong || [], e: ex.e || "" });
        } else if (ex.type === "dialog") {
          const tr = ex.optionsTr && ex.optionsTr[0];
          if (!tr || !isClean(ex.a)) return;
          out.push({ es: ex.a, tr, type: "dialog", lessonIndex, level: lesson.level, a: ex.a, wrong: ex.wrong || [], e: ex.e || "" });
        }
      });
    });
    return out;
  }

  const wordCount = (text) => text.split(/\s+/).filter(Boolean).length;

  function orderItems(items) {
    return items.filter((it) => it.tr && wordCount(it.es) >= ORDER_MIN_WORDS && wordCount(it.es) <= ORDER_MAX_WORDS);
  }

  function fillItems(items) {
    return items.filter((it) => it.type === "gap" && it.tr && !/\s\//.test(it.a));
  }

  function sprintItems(items) {
    return items.filter((it) => it.type === "gap" && it.wrong.length && it.wrong.every((w) => isClean(w)));
  }

  function pick(list, count, rng) {
    return shuffle(list, rng).slice(0, count);
  }

  function orderRounds(items, count, rng) {
    return pick(orderItems(items), count, rng).map((it) => {
      const tokens = it.es.split(/\s+/).filter(Boolean);
      let mixed = shuffle(tokens, rng);
      for (let i = 0; i < 5 && mixed.join(" ") === tokens.join(" "); i++) mixed = shuffle(tokens, rng);
      return { item: it, tokens, shuffled: mixed };
    });
  }

  function fillRounds(items, count, rng) {
    return pick(fillItems(items), count, rng).map((it) => ({ item: it }));
  }

  // Повертає { ok, accentOnly }. Якщо текст збігається з хибним варіантом, це помилка.
  function checkTyped(typed, item) {
    const t = strict(typed);
    if (!t) return { ok: false, accentOnly: false };
    const answers = String(item.a).split("/").map(strict).filter(Boolean);
    if (answers.includes(t)) return { ok: true, accentOnly: false };
    if ((item.wrong || []).some((w) => strict(w) === t)) return { ok: false, accentOnly: false };
    const s = strip(typed);
    if (answers.some((a) => strip(a) === s)) return { ok: true, accentOnly: true };
    return { ok: false, accentOnly: false };
  }

  function gramSprintRound(item, rng) {
    rng = rng || Math.random;
    const correct = rng() < 0.5;
    const wrong = item.wrong[Math.floor(rng() * item.wrong.length)];
    return {
      item,
      isCorrect: correct,
      text: item.q.replace("___", correct ? item.a : wrong),
      correctText: item.es,
    };
  }

  // ---------- Лексика ----------
  function wordSprintRound(word, vocab, rng) {
    rng = rng || Math.random;
    const correct = rng() < 0.5;
    let uk = word.uk;
    if (!correct) {
      const others = vocab.filter((w) => w.uk !== word.uk);
      uk = others[Math.floor(rng() * others.length)].uk;
    }
    return { word, shown: uk, isCorrect: correct };
  }

  function matchBoards(vocab, boards, size, rng) {
    const seenEs = new Set();
    const seenUk = new Set();
    const usable = shuffle(vocab, rng).filter((w) => {
      const es = plainEs(w.es);
      if (!es || seenEs.has(es) || seenUk.has(w.uk)) return false;
      seenEs.add(es);
      seenUk.add(w.uk);
      return true;
    });
    const out = [];
    for (let i = 0; i + size <= usable.length && out.length < boards; i += size) {
      out.push(usable.slice(i, i + size).map((w) => ({ word: w, es: plainEs(w.es), uk: w.uk })));
    }
    return out;
  }

  function spellWords(vocab) {
    return vocab.filter((w) => {
      const es = plainEs(w.es);
      return !/\s/.test(es) && es.length >= 3 && es.length <= 14 && /^\p{L}+$/u.test(es);
    });
  }

  function spellRounds(vocab, count, rng) {
    return pick(spellWords(vocab), count, rng).map((word) => {
      const target = plainEs(word.es);
      const letters = target.split("");
      let mixed = shuffle(letters, rng);
      for (let i = 0; i < 5 && mixed.join("") === target; i++) mixed = shuffle(letters, rng);
      return { word, target, letters: mixed };
    });
  }

  function escapeRe(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  // Знаходить у ctx форму слова. Повертає { before, form, after } або null.
  function findInCtx(word) {
    if (!word.ctx) return null;
    const variants = String(word.es)
      .split("/")
      .map((v) => v.replace(/\s*\([^)]*\)/g, "").trim())
      .filter(Boolean);
    for (const v of variants) {
      const re = new RegExp("(^|[^\\p{L}])(" + escapeRe(v) + ")(?=$|[^\\p{L}])", "iu");
      const m = re.exec(word.ctx);
      if (m) {
        const start = m.index + m[1].length;
        return { before: word.ctx.slice(0, start), form: m[2], after: word.ctx.slice(start + m[2].length) };
      }
    }
    return null;
  }

  function clozeWords(vocab) {
    return vocab.filter((w) => findInCtx(w));
  }

  function clozeRounds(vocab, count, rng) {
    return pick(clozeWords(vocab), count, rng).map((word) => {
      const found = findInCtx(word);
      const len = wordCount(found.form);
      const lower = found.form.toLowerCase();
      const pool = vocab
        .filter((w) => w.es !== word.es)
        .map((w) => plainEs(w.es))
        .filter((f) => f && f.toLowerCase() !== lower && wordCount(f) === len);
      const fallback = vocab
        .filter((w) => w.es !== word.es)
        .map((w) => plainEs(w.es))
        .filter((f) => f && f.toLowerCase() !== lower);
      const distractors = [];
      shuffle(pool, rng).concat(shuffle(fallback, rng)).forEach((f) => {
        if (distractors.length < 3 && !distractors.includes(f)) distractors.push(f);
      });
      return {
        word,
        before: found.before,
        after: found.after,
        answer: found.form,
        options: shuffle([found.form, ...distractors], rng),
      };
    });
  }

  // Скільки матеріалу є для кожної гри.
  function availability(subject, items) {
    const vocab = subject.vocabulary || [];
    items = items || sentenceItems(subject.lessons || []);
    return {
      "word-sprint": vocab.length >= 4 ? vocab.length : 0,
      match: matchBoards(vocab, 1, 6).length ? vocab.length : 0,
      spell: spellWords(vocab).length,
      cloze: clozeWords(vocab).length,
      order: orderItems(items).length,
      fill: fillItems(items).length,
      "gram-sprint": sprintItems(items).length,
    };
  }

  const api = {
    GAMES, shuffle, strip, strict, plainEs, sentenceItems, orderItems, fillItems, sprintItems,
    orderRounds, fillRounds, checkTyped, gramSprintRound, wordSprintRound, matchBoards,
    spellWords, spellRounds, findInCtx, clozeWords, clozeRounds, availability,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.GamesData = api;
})(typeof window !== "undefined" ? window : globalThis);
