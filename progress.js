// Сховище прогресу. Працює без входу й без мережі: дані лежать у localStorage.
// sync.js зливає ці дані з хмарою через merge() і snapshot().
(function () {
  const KEY = "sp_grammar_progress_v1";
  const listeners = new Set();

  let state = load();

  function empty() {
    return { best: {}, answers: {}, updatedAt: 0 };
  }

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY));
      if (raw && typeof raw === "object") {
        return { best: raw.best || {}, answers: raw.answers || {}, updatedAt: raw.updatedAt || 0 };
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

  // Правило злиття: для best береться максимум, для answers запис із новішим ts.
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
    });
    out.updatedAt = Math.max(a.updatedAt || 0, b.updatedAt || 0);
    return out;
  }

  function same(a, b) {
    return JSON.stringify(a.best) === JSON.stringify(b.best) &&
      JSON.stringify(a.answers) === JSON.stringify(b.answers);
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
