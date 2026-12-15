// Сховище прогресу. Працює без входу й без мережі: дані лежать у localStorage.
// sync.js зливає ці дані з хмарою через merge() і snapshot().
(function () {
  const KEY = "sp_grammar_progress_v1";
  const LEARNED_STREAK = 3;
  const listeners = new Set();

  let state = load();

  function empty() {
    return { best: {}, answers: {}, vocabWords: {}, updatedAt: 0 };
  }

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY));
      if (raw && typeof raw === "object") {
        return {
          best: raw.best || {},
          answers: raw.answers || {},
          vocabWords: raw.vocabWords || {},
          updatedAt: raw.updatedAt || 0,
        };
      }
    } catch (err) {
      // Пошкоджені дані ігноруємо.
    }
    return empty();
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (err) {
      // localStorage може бути недоступним (приватний режим). Дані лишаються в пам'яті.
    }
  }

  function emit(local) {
    listeners.forEach((fn) => fn(local));
  }

  function touch() {
    state.updatedAt = Date.now();
    save();
    emit(true);
  }

  function statusOf(entry) {
    if (!entry) return "new";
    if ((entry.streak || 0) >= LEARNED_STREAK) return "learned";
    return "learning";
  }

  // Правило злиття: для best береться максимум, для answers і vocabWords запис із новішим ts.
  // Результат не залежить від порядку злиття, тому його безпечно виконувати на кожному пристрої.
  function mergeStates(a, b) {
    const out = empty();
    [a, b].forEach((src) => {
      Object.keys(src.best || {}).forEach((k) => {
        if (out.best[k] === undefined || src.best[k] > out.best[k]) out.best[k] = src.best[k];
      });
      Object.keys(src.answers || {}).forEach((k) => {
        const cur = out.answers[k];
        if (!cur || (src.answers[k].ts || 0) > (cur.ts || 0)) out.answers[k] = src.answers[k];
      });
      Object.keys(src.vocabWords || {}).forEach((k) => {
        const cur = out.vocabWords[k];
        if (!cur || (src.vocabWords[k].ts || 0) > (cur.ts || 0)) out.vocabWords[k] = src.vocabWords[k];
      });
    });
    out.updatedAt = Math.max(a.updatedAt || 0, b.updatedAt || 0);
    return out;
  }

  function same(a, b) {
    return JSON.stringify(a.best) === JSON.stringify(b.best) &&
      JSON.stringify(a.answers) === JSON.stringify(b.answers) &&
      JSON.stringify(a.vocabWords) === JSON.stringify(b.vocabWords);
  }

  window.Progress = {
    getBest(lesson) {
      return state.best[lesson];
    },
    recordAnswer(lesson, step, ok, picked) {
      state.answers[lesson + ":" + step] = { ok: Boolean(ok), picked: String(picked), ts: Date.now() };
      touch();
    },
    recordLesson(lesson, score) {
      if (state.best[lesson] === undefined || score > state.best[lesson]) {
        state.best[lesson] = score;
        touch();
      }
    },
    recordVocabWord(es, ok) {
      const key = String(es);
      const prev = state.vocabWords[key] || { streak: 0, seen: 0, ok: 0, ts: 0 };
      const correct = Boolean(ok);
      state.vocabWords[key] = {
        streak: correct ? (prev.streak || 0) + 1 : 0,
        seen: (prev.seen || 0) + 1,
        ok: (prev.ok || 0) + (correct ? 1 : 0),
        ts: Date.now(),
      };
      touch();
    },
    getVocabWord(es) {
      const entry = state.vocabWords[String(es)];
      return entry ? JSON.parse(JSON.stringify(entry)) : null;
    },
    vocabStatus(es) {
      return statusOf(state.vocabWords[String(es)]);
    },
    vocabWordsByStatus(status) {
      return Object.keys(state.vocabWords).filter((es) => statusOf(state.vocabWords[es]) === status);
    },
    resetVocabWords(ess) {
      let n = 0;
      (ess || []).forEach((es) => {
        const k = String(es);
        if (state.vocabWords[k]) {
          delete state.vocabWords[k];
          n++;
        }
      });
      if (n) touch();
      return n;
    },
    resetVocabByStatus(status) {
      if (status === "new") return 0;
      const keys = Object.keys(state.vocabWords).filter((es) => statusOf(state.vocabWords[es]) === status);
      keys.forEach((k) => delete state.vocabWords[k]);
      if (keys.length) touch();
      return keys.length;
    },
    resetAllVocabWords() {
      const n = Object.keys(state.vocabWords).length;
      state.vocabWords = {};
      if (n) touch();
      return n;
    },
    // Ключі вправ, де остання відповідь хибна. Дані для майбутнього режиму повторення.
    mistakes() {
      return Object.keys(state.answers).filter((k) => !state.answers[k].ok);
    },
    snapshot() {
      return JSON.parse(JSON.stringify(state));
    },
    // Зливає віддалені дані з локальними. Повертає true, якщо локальні дані змінилися.
    merge(remote) {
      const merged = mergeStates(state, remote || empty());
      const changed = !same(merged, state);
      state = merged;
      if (changed) {
        save();
        emit(false);
      }
      return changed;
    },
    // fn(local): local === true, якщо зміна зроблена на цьому пристрої.
    onChange(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
})();
