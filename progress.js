// Сховище прогресу. Працює без входу й без мережі: дані лежать у localStorage.
// sync.js зливає ці дані з хмарою через merge() і snapshot().
(function () {
  const KEY = "sp_grammar_progress_v1";
  const SRS = window.VocabSrs;
  const LEARNED_STREAK = SRS ? SRS.LEARNED_STREAK : 3;
  const listeners = new Set();

  let state = load();

  function dayKey(now) {
    now = now || Date.now();
    const d = new Date(now);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  const DEVICE_KEY = "sp_grammar_device_v1";
  const XP_GOAL = 50;

  function deviceId() {
    try {
      let id = localStorage.getItem(DEVICE_KEY);
      if (!id) {
        id = "d" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
        localStorage.setItem(DEVICE_KEY, id);
      }
      return id;
    } catch (err) {
      return "mem";
    }
  }

  // Рівень L починається з 50 * L * (L - 1) XP.
  function levelFor(total) {
    let level = 1;
    while (total >= 50 * (level + 1) * level) level++;
    return level;
  }

  function dayTotal(days, key) {
    const day = (days || {})[key];
    if (!day) return 0;
    return Object.keys(day).reduce((sum, d) => sum + (day[d] || 0), 0);
  }

  function mergeXpDays(a, b) {
    const out = {};
    [a, b].forEach((src) => {
      Object.keys(src || {}).forEach((day) => {
        out[day] = out[day] || {};
        Object.keys(src[day] || {}).forEach((dev) => {
          out[day][dev] = Math.max(out[day][dev] || 0, src[day][dev] || 0);
        });
      });
    });
    return out;
  }

  function computeXpStats(days, now) {
    let total = 0;
    Object.keys(days || {}).forEach((k) => { total += dayTotal(days, k); });
    const level = levelFor(total);
    const base = 50 * level * (level - 1);
    const next = 50 * (level + 1) * level;
    const todayKey = dayKey(now);
    const today = dayTotal(days, todayKey);
    // Серія: послідовні дні з виконаною ціллю. Якщо сьогодні ціль ще не виконана, рахуємо від учора.
    let streak = 0;
    const d = new Date(now || Date.now());
    if (today < XP_GOAL) d.setDate(d.getDate() - 1);
    while (dayTotal(days, dayKey(d.getTime())) >= XP_GOAL) {
      streak++;
      d.setDate(d.getDate() - 1);
    }
    return { total, level, levelXp: total - base, levelSize: next - base, today, goal: XP_GOAL, streak };
  }

  function empty() {
    return {
      best: {},
      answers: {},
      xpDays: {},
      vocabWords: {},
      reviewDayKey: "",
      reviewDayCount: 0,
      updatedAt: 0,
    };
  }

  function normalizeState(raw) {
    const out = {
      best: raw.best || {},
      answers: raw.answers || {},
      xpDays: raw.xpDays || {},
      vocabWords: {},
      reviewDayKey: raw.reviewDayKey || "",
      reviewDayCount: raw.reviewDayCount || 0,
      updatedAt: raw.updatedAt || 0,
    };
    const now = Date.now();
    Object.keys(raw.vocabWords || {}).forEach((k) => {
      if (SRS) {
        out.vocabWords[k] = SRS.normalizeEntry(raw.vocabWords[k], now);
      } else {
        out.vocabWords[k] = raw.vocabWords[k];
      }
    });
    const today = dayKey(now);
    if (out.reviewDayKey !== today) {
      out.reviewDayKey = today;
      out.reviewDayCount = 0;
    }
    return out;
  }

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY));
      if (raw && typeof raw === "object") {
        return normalizeState(raw);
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

  function ensureReviewDay() {
    const today = dayKey();
    if (state.reviewDayKey !== today) {
      state.reviewDayKey = today;
      state.reviewDayCount = 0;
    }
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

  function mergeVocabMaps(mapA, mapB) {
    const out = {};
    const keys = new Set([...Object.keys(mapA || {}), ...Object.keys(mapB || {})]);
    keys.forEach((k) => {
      const a = (mapA || {})[k];
      const b = (mapB || {})[k];
      if (SRS) {
        out[k] = SRS.mergeVocabEntry(a, b);
      } else if (!a) {
        out[k] = b;
      } else if (!b) {
        out[k] = a;
      } else if ((b.ts || 0) > (a.ts || 0)) {
        out[k] = b;
      } else {
        out[k] = a;
      }
    });
    return out;
  }

  // Правило злиття: для best береться максимум, для answers — новіший ts, для vocabWords — mergeVocabEntry.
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
    out.vocabWords = mergeVocabMaps(a.vocabWords, b.vocabWords);
    out.xpDays = mergeXpDays(a.xpDays, b.xpDays);
    out.updatedAt = Math.max(a.updatedAt || 0, b.updatedAt || 0);
    const dayA = a.reviewDayKey || "";
    const dayB = b.reviewDayKey || "";
    const today = dayKey();
    if (dayA === today && dayB === today) {
      out.reviewDayKey = today;
      out.reviewDayCount = Math.max(a.reviewDayCount || 0, b.reviewDayCount || 0);
    } else if (dayA === today) {
      out.reviewDayKey = today;
      out.reviewDayCount = a.reviewDayCount || 0;
    } else if (dayB === today) {
      out.reviewDayKey = today;
      out.reviewDayCount = b.reviewDayCount || 0;
    } else {
      out.reviewDayKey = today;
      out.reviewDayCount = 0;
    }
    return out;
  }

  function same(a, b) {
    return JSON.stringify(a.best) === JSON.stringify(b.best) &&
      JSON.stringify(a.answers) === JSON.stringify(b.answers) &&
      JSON.stringify(a.vocabWords) === JSON.stringify(b.vocabWords) &&
      JSON.stringify(a.xpDays || {}) === JSON.stringify(b.xpDays || {}) &&
      a.reviewDayKey === b.reviewDayKey &&
      a.reviewDayCount === b.reviewDayCount;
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
    addXp(n) {
      n = Math.round(n);
      if (!(n > 0)) return;
      const day = dayKey();
      const dev = deviceId();
      state.xpDays[day] = state.xpDays[day] || {};
      state.xpDays[day][dev] = (state.xpDays[day][dev] || 0) + n;
      touch();
    },
    xpStats() {
      return computeXpStats(state.xpDays, Date.now());
    },
    recordVocabWord(es, ok) {
      const key = String(es);
      const prev = state.vocabWords[key];
      if (SRS) {
        state.vocabWords[key] = SRS.applyQuizResult(prev, ok);
      } else {
        const correct = Boolean(ok);
        state.vocabWords[key] = {
          streak: correct ? ((prev && prev.streak) || 0) + 1 : 0,
          seen: ((prev && prev.seen) || 0) + 1,
          ok: ((prev && prev.ok) || 0) + (correct ? 1 : 0),
          ts: Date.now(),
        };
      }
      touch();
    },
    recordVocabReview(es, outcome) {
      const key = String(es);
      const prev = state.vocabWords[key];
      if (!SRS) return;
      state.vocabWords[key] = SRS.applyReviewResult(prev, outcome);
      ensureReviewDay();
      state.reviewDayCount = (state.reviewDayCount || 0) + 1;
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
    vocabReviewDoneToday() {
      ensureReviewDay();
      return state.reviewDayCount || 0;
    },
    vocabReviewDailyCap() {
      return SRS ? SRS.REVIEW_DAILY_CAP : 128;
    },
    vocabDueForReview(words) {
      if (!SRS || !words || !words.length) return [];
      ensureReviewDay();
      const cap = SRS.REVIEW_DAILY_CAP;
      const done = state.reviewDayCount || 0;
      const remaining = Math.max(0, cap - done);
      if (remaining === 0) return [];
      const queue = SRS.buildReviewQueue(words, state.vocabWords, Date.now(), cap, done);
      return queue.slice(0, remaining);
    },
    vocabDueCount(words) {
      if (!SRS || !words) return 0;
      return SRS.buildReviewQueue(
        words,
        state.vocabWords,
        Date.now(),
        SRS.REVIEW_DAILY_CAP,
        state.reviewDayCount || 0
      ).length;
    },
    vocabNextReview(es) {
      const entry = state.vocabWords[String(es)];
      if (!entry || statusOf(entry) !== "learned") return null;
      if (SRS) {
        const norm = SRS.normalizeEntry(entry);
        return norm.nextReviewAt;
      }
      return entry.nextReviewAt || null;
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
    mistakes() {
      return Object.keys(state.answers).filter((k) => !state.answers[k].ok);
    },
    snapshot() {
      ensureReviewDay();
      return JSON.parse(JSON.stringify(state));
    },
    merge(remote) {
      const merged = mergeStates(state, remote || empty());
      const changed = !same(merged, state);
      state = normalizeState(merged);
      if (changed) {
        save();
        emit(false);
      }
      return changed;
    },
    onChange(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
})();