// Дані для ігор: відбір матеріалу й побудова раундів. Без DOM.
// Модуль працює в браузері (window.GamesData) і в Node (require), як speech-text.js.
(function (root) {
  // min — найменша кількість вправ, з якою гра доступна (без поля — 5). audio — гра потребує звуку.
  const GAMES = [
    { id: "word-sprint", kind: "vocab", title: "Спринт слів", hint: "60 секунд: чи збігається слово з перекладом?" },
    { id: "match", kind: "vocab", title: "Знайди пару", hint: "З'єднайте іспанські слова з перекладами" },
    { id: "spell", kind: "vocab", title: "Збери слово", hint: "Складіть іспанське слово з літер" },
    { id: "cloze", kind: "vocab", title: "Слово в контексті", hint: "Оберіть слово, якого бракує в реченні" },
    { id: "savanna", kind: "vocab", title: "Саванна", hint: "Слово падає: оберіть переклад, поки воно не впало" },
    { id: "audio", kind: "vocab", title: "Аудіовиклик", hint: "Чуєте слово без тексту, обираєте переклад", audio: true },
    { id: "dictation", kind: "vocab", title: "Диктант слів", hint: "Чуєте слово, пишете його іспанською", audio: true },
    { id: "cards", kind: "vocab", title: "Словникові картки", hint: "Згадайте переклад і переверніть картку" },
    { id: "crossword", kind: "vocab", title: "Кросворд", hint: "Впишіть іспанські слова за українськими підказками" },
    { id: "brainstorm", kind: "vocab", title: "Брейншторм", hint: "Відберіть незнайомі слова й вивчіть їх за два кроки" },
    { id: "order", kind: "grammar", title: "Збери речення", hint: "Складіть речення зі слів за перекладом", min: 3 },
    { id: "fill", kind: "grammar", title: "Впиши форму", hint: "Введіть форму замість пропуску без варіантів" },
    { id: "gram-sprint", kind: "grammar", title: "Граматичний спринт", hint: "60 секунд: речення правильне чи з помилкою?" },
    { id: "spaces", kind: "grammar", title: "Розстав пробіли", hint: "Поділіть суцільний рядок на слова", min: 3 },
    { id: "listen-order", kind: "grammar", title: "Речення на слух", hint: "Прослухайте речення й складіть його зі слів", audio: true, min: 3 },
    { id: "find-error", kind: "grammar", title: "Знайди помилку", hint: "Натисніть слово, у якому є помилка" },
    { id: "survive", kind: "grammar", title: "Виживання", hint: "Три життя: обирайте форму, поки не помилитеся тричі" },
    { id: "dialog", kind: "grammar", title: "Діалог з інструктором", hint: "Оберіть правильну відповідь на репліку", min: 2 },
  ];

  const ORDER_MIN_WORDS = 4;
  const ORDER_MAX_WORDS = 12;
  const SPACES_MAX_WORDS = 12;
  const CROSS_SIZE = 11;
  const CROSS_MIN_WORDS = 5;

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
  const hasLetters = (text) => /\p{L}/u.test(text);

  // Розбирає питання з пропуском на речення, контекст до «→» і підказку в дужках.
  // Інфінітив у дужках («frenar») не змінює оцінку речення, тому в hint його немає.
  // Особа («usted, abrir», «a mí») потрібна, щоб відрізнити правильну форму від хибної.
  function parseGap(q) {
    const hint = (q.match(/\(([^)]*)\)/g) || [])
      .map((h) => h.slice(1, -1).trim())
      .filter((h) => /[\s,]/.test(h))
      .join("; ");
    const parts = q.replace(/\s*\([^)]*\)/g, "").split("→").map((p) => p.trim());
    const sentence = parts.pop();
    return { sentence, context: parts.join(" → "), hint };
  }

  // Речення з підставленою формою. Контекст до «→» лишається.
  const withForm = (item, form) => (item.context ? item.context + " → " : "") + item.sentence.replace("___", form);

  // ---------- Граматика ----------
  // Речення з уроків: { es, full, tr, type, lessonIndex, level, topic, q, a, wrong, e }.
  // full — текст для показу й озвучення. Він відрізняється від es лише у вправах зі стрілкою.
  function sentenceItems(lessons, opts) {
    opts = opts || {};
    const out = [];
    (lessons || []).forEach((lesson, lessonIndex) => {
      if (opts.level && opts.level !== "all" && lesson.level !== opts.level) return;
      if (opts.lessonIndices && !opts.lessonIndices.includes(lessonIndex)) return;
      const base = { lessonIndex, level: lesson.level, topic: lesson.title };
      (lesson.ex || []).forEach((ex) => {
        if (ex.type === "gap") {
          if ((ex.q.match(/___/g) || []).length !== 1) return;
          const gap = parseGap(ex.q);
          if (!gap.sentence.includes("___")) return;
          const es = gap.sentence.replace("___", ex.a);
          if (!isClean(es)) return;
          const item = { ...base, ...gap, es, tr: ex.tr || "", type: "gap", q: ex.q, a: ex.a, wrong: ex.wrong || [], e: ex.e || "" };
          item.full = withForm(item, ex.a);
          out.push(item);
        } else if (ex.type === "dialog") {
          const tr = ex.optionsTr && ex.optionsTr[0];
          if (!tr || !isClean(ex.a)) return;
          out.push({
            ...base, es: ex.a, full: ex.a, tr, type: "dialog", a: ex.a, wrong: ex.wrong || [], e: ex.e || "",
            prompt: ex.q, promptTr: ex.tr || "", optionsTr: ex.optionsTr,
          });
        }
      });
    });
    return out;
  }

  const wordCount = (text) => text.split(/\s+/).filter(Boolean).length;

  function orderItems(items) {
    return items.filter((it) => it.tr && !it.context && wordCount(it.es) >= ORDER_MIN_WORDS && wordCount(it.es) <= ORDER_MAX_WORDS);
  }

  function fillItems(items) {
    return items.filter((it) => it.type === "gap" && it.tr && !/\s\//.test(it.a));
  }

  function sprintItems(items) {
    return items.filter((it) => it.type === "gap" && it.wrong.length && it.wrong.every((w) => isClean(w) && hasLetters(w)));
  }

  function dialogItems(items) {
    return items.filter((it) => it.type === "dialog" && it.prompt && it.wrong.length);
  }

  function spacesItems(items) {
    return orderItems(items).filter((it) => wordCount(it.es) <= SPACES_MAX_WORDS);
  }

  // Слова речення без розділових знаків і без великої літери на початку: вони видають місце слова.
  function orderTokens(es) {
    let start = true;
    const out = [];
    es.split(/\s+/).filter(Boolean).forEach((raw) => {
      const bare = raw.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
      if (bare) {
        const acronym = bare.length > 1 && bare === bare.toUpperCase();
        out.push(start && !acronym ? bare[0].toLowerCase() + bare.slice(1) : bare);
      }
      start = /[.?!]$/.test(raw);
    });
    return out;
  }

  function pick(list, count, rng) {
    return shuffle(list, rng).slice(0, count);
  }

  function orderRounds(items, count, rng) {
    return pick(orderItems(items), count, rng).map((it) => {
      const tokens = orderTokens(it.es);
      let mixed = shuffle(tokens, rng);
      for (let i = 0; i < 5 && mixed.join(" ") === tokens.join(" "); i++) mixed = shuffle(tokens, rng);
      return { item: it, tokens, shuffled: mixed };
    });
  }

  function fillRounds(items, count, rng) {
    return pick(fillItems(items), count, rng).map((it) => ({ item: it }));
  }

  // breaks — номери літер, з яких починається нове слово (крім першого).
  function spacesRounds(items, count, rng) {
    return pick(spacesItems(items), count, rng).map((it) => {
      const words = orderTokens(it.es).map((w) => w.toLowerCase());
      const breaks = [];
      let pos = 0;
      words.forEach((w, i) => {
        if (i) breaks.push(pos);
        pos += w.length;
      });
      return { item: it, words, letters: words.join("").split(""), breaks };
    });
  }

  // Речення з однією хибною формою. bad — номери слів, які є помилкою.
  function errorRounds(items, count, rng) {
    rng = rng || Math.random;
    return pick(sprintItems(items), count, rng).map((it) => {
      const wrong = it.wrong[Math.floor(rng() * it.wrong.length)];
      const right = it.a.split(/\s+/).filter(Boolean);
      const form = wrong.split(/\s+/).filter(Boolean);
      const tokens = [];
      const bad = [];
      it.sentence.split(/\s+/).filter(Boolean).forEach((tok) => {
        if (!tok.includes("___")) return tokens.push(tok);
        const [before, after] = tok.split("___");
        form.forEach((w, i) => {
          if (form.length !== right.length || w !== right[i]) bad.push(tokens.length);
          tokens.push((i === 0 ? before : "") + w + (i === form.length - 1 ? after : ""));
        });
      });
      return { item: it, wrong, tokens, bad };
    });
  }

  function choiceOptions(item, rng) {
    return shuffle([item.a, ...item.wrong.filter((w, i, all) => w !== item.a && all.indexOf(w) === i)], rng);
  }

  function dialogRounds(items, count, rng) {
    return pick(dialogItems(items), count, rng).map((it) => ({ item: it, options: choiceOptions(it, rng) }));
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
      text: withForm(item, correct ? item.a : wrong),
      correctText: item.full,
    };
  }

  // ---------- Лексика ----------
  // Порядок слів: «на стадії», нові, вивчені. status(es) дає Progress.vocabStatus.
  const STATUS_ORDER = ["learning", "new", "learned"];
  function prioritize(list, rng, status) {
    const mixed = shuffle(list, rng);
    if (!status) return mixed;
    const groups = STATUS_ORDER.map(() => []);
    mixed.forEach((w) => groups[Math.max(0, STATUS_ORDER.indexOf(status(w.es)))].push(w));
    return [].concat(...groups);
  }

  // Пріоритет визначає, які слова потраплять у гру. Порядок у самій грі випадковий.
  function pickWords(list, count, rng, status) {
    return shuffle(prioritize(list, rng, status).slice(0, count), rng);
  }

  // Переклад слова й хибні переклади без повторів.
  function translationRound(word, vocab, size, rng) {
    const others = [...new Set(vocab.map((w) => w.uk))].filter((uk) => uk !== word.uk);
    return { word, answer: word.uk, options: shuffle([word.uk, ...shuffle(others, rng).slice(0, size - 1)], rng) };
  }

  function translationRounds(vocab, count, size, rng, status) {
    return pickWords(vocab, count, rng, status).map((w) => translationRound(w, vocab, size, rng));
  }

  // Для диктанту потрібен один варіант запису: без «/», дужок і цифр.
  function dictationWords(vocab) {
    return vocab.filter((w) => /^[\p{L}\s.,¿?¡!]+$/u.test(w.es) && wordCount(w.es) <= 3);
  }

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

  function matchBoards(vocab, boards, size, rng, status) {
    const seenEs = new Set();
    const seenUk = new Set();
    const usable = prioritize(vocab, rng, status).filter((w) => {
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

  function spellRounds(vocab, count, rng, status) {
    return pickWords(spellWords(vocab), count, rng, status).map((word) => {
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

  // Приклад, у якому всі входження слова замінено пропуском.
  function maskWord(ctx, target) {
    return String(ctx || "").replace(new RegExp(escapeRe(target), "giu"), "___");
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

  function clozeRounds(vocab, count, rng, status) {
    return pickWords(clozeWords(vocab), count, rng, status).map((word) => {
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

  // ---------- Кросворд ----------
  const FOLD = { á: "a", é: "e", í: "i", ó: "o", ú: "u", ü: "u" };
  // У клітинці літера без наголосу. Ñ лишається окремою літерою.
  const foldLetters = (text) => text.toLowerCase().normalize("NFC").replace(/[áéíóúü]/g, (ch) => FOLD[ch]);

  function buildGrid(words, count, maxSize, rng) {
    const cells = new Map();
    const at = (r, c) => cells.get(r + "," + c);
    const placed = [];
    const box = { r0: 0, r1: 0, c0: 0, c1: 0 };
    const bounds = (p) => ({
      r0: Math.min(box.r0, p.row),
      c0: Math.min(box.c0, p.col),
      r1: Math.max(box.r1, p.row + (p.dir === "down" ? p.letters.length - 1 : 0)),
      c1: Math.max(box.c1, p.col + (p.dir === "across" ? p.letters.length - 1 : 0)),
    });
    const fits = (p) => {
      const b = bounds(p);
      if (b.r1 - b.r0 >= maxSize || b.c1 - b.c0 >= maxSize) return false;
      const dr = p.dir === "down" ? 1 : 0;
      const dc = 1 - dr;
      const n = p.letters.length;
      if (at(p.row - dr, p.col - dc) || at(p.row + dr * n, p.col + dc * n)) return false;
      let crossings = 0;
      for (let i = 0; i < n; i++) {
        const r = p.row + dr * i;
        const c = p.col + dc * i;
        const cur = at(r, c);
        if (cur) {
          if (cur.ch !== p.letters[i] || cur.dirs.includes(p.dir)) return false;
          crossings++;
        } else if (at(r + dc, c + dr) || at(r - dc, c - dr)) return false;
      }
      return crossings > 0;
    };
    const put = (p) => {
      Object.assign(box, placed.length ? bounds(p) : { r0: p.row, c0: p.col, r1: p.row, c1: p.col + p.letters.length - 1 });
      p.letters.forEach((ch, i) => {
        const key = (p.row + (p.dir === "down" ? i : 0)) + "," + (p.col + (p.dir === "across" ? i : 0));
        const cur = cells.get(key);
        if (cur) cur.dirs.push(p.dir);
        else cells.set(key, { ch, dirs: [p.dir] });
      });
      placed.push(p);
    };
    put({ ...words[0], row: 0, col: 0, dir: "across" });
    for (let pass = 0; pass < 2; pass++) {
      for (const w of words) {
        if (placed.length >= count) break;
        if (placed.some((p) => p.word === w.word)) continue;
        const variants = [];
        cells.forEach((cell, key) => {
          const [r, c] = key.split(",").map(Number);
          w.letters.forEach((ch, i) => {
            if (ch !== cell.ch) return;
            ["across", "down"].forEach((dir) => {
              const p = { ...w, dir, row: dir === "down" ? r - i : r, col: dir === "across" ? c - i : c };
              if (fits(p)) variants.push(p);
            });
          });
        });
        if (variants.length) put(variants[Math.floor(rng() * variants.length)]);
      }
    }
    return { placed, box };
  }

  // Повертає { rows, cols, words: [{ word, target, letters, row, col, dir, num }] } або null.
  function crossword(vocab, count, rng, status) {
    rng = rng || Math.random;
    const seen = new Set();
    const pool = prioritize(spellWords(vocab), rng, status)
      .map((word) => ({ word, target: plainEs(word.es), letters: foldLetters(plainEs(word.es)).split("") }))
      .filter((w) => {
        const key = w.letters.join("");
        if (w.letters.length > CROSS_SIZE - 1 || seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .slice(0, 30);
    if (pool.length < CROSS_MIN_WORDS) return null;
    let best = null;
    for (let i = 0; i < 40 && (!best || best.placed.length < count); i++) {
      const grid = buildGrid(i ? shuffle(pool, rng) : pool, count, CROSS_SIZE, rng);
      if (!best || grid.placed.length > best.placed.length) best = grid;
    }
    if (best.placed.length < CROSS_MIN_WORDS) return null;
    const { box } = best;
    const words = best.placed
      .map((p) => ({ ...p, row: p.row - box.r0, col: p.col - box.c0 }))
      .sort((a, b) => a.row - b.row || a.col - b.col);
    let num = 0;
    words.forEach((w, i) => {
      const prev = words[i - 1];
      w.num = prev && prev.row === w.row && prev.col === w.col ? num : ++num;
    });
    return { rows: box.r1 - box.r0 + 1, cols: box.c1 - box.c0 + 1, words };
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
      savanna: vocab.length,
      audio: vocab.length,
      dictation: dictationWords(vocab).length,
      cards: vocab.length,
      crossword: spellWords(vocab).length >= 20 ? spellWords(vocab).length : 0,
      brainstorm: spellWords(vocab).length,
      order: orderItems(items).length,
      fill: fillItems(items).length,
      "gram-sprint": sprintItems(items).length,
      spaces: spacesItems(items).length,
      "listen-order": orderItems(items).length,
      "find-error": sprintItems(items).length,
      survive: sprintItems(items).length,
      dialog: dialogItems(items).length,
    };
  }

  const api = {
    GAMES, shuffle, strip, strict, plainEs, sentenceItems, orderItems, fillItems, sprintItems,
    orderRounds, fillRounds, checkTyped, gramSprintRound, wordSprintRound, matchBoards,
    spellWords, spellRounds, findInCtx, clozeWords, clozeRounds, availability,
    orderTokens, spacesRounds, errorRounds, choiceOptions, dialogRounds, prioritize, pickWords,
    translationRound, translationRounds, dictationWords, maskWord, foldLetters, crossword,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.GamesData = api;
})(typeof window !== "undefined" ? window : globalThis);
