// Інтервальне повторення слів (модель Lingualeo). Без DOM.
(function () {
  const LEARNED_STREAK = 3;
  const REVIEW_WRONG_RESET_MS = 8 * 60 * 60 * 1000;

  const MIN = 60 * 1000;
  const HOUR = 60 * MIN;
  const DAY = 24 * HOUR;

  const INTERVALS_MS = [
    5 * MIN,
    2 * HOUR,
    1 * DAY,
    2 * DAY,
    5 * DAY,
    10 * DAY,
    21 * DAY,
    42 * DAY,
    90 * DAY,
    240 * DAY,
    364 * DAY,
  ];

  function maxIntervalLevel() {
    return INTERVALS_MS.length - 1;
  }

  function isLearned(entry) {
    return entry && (entry.streak || 0) >= LEARNED_STREAK;
  }

  function scheduleAt(level, now) {
    const idx = Math.min(Math.max(0, level), maxIntervalLevel());
    return now + INTERVALS_MS[idx];
  }

  function normalizeEntry(entry, now) {
    now = now || Date.now();
    const out = {
      streak: entry.streak || 0,
      seen: entry.seen || 0,
      ok: entry.ok || 0,
      ts: entry.ts || 0,
      intervalLevel: entry.intervalLevel !== undefined ? entry.intervalLevel : 0,
      nextReviewAt: entry.nextReviewAt,
    };
    if (isLearned(out)) {
      if (out.nextReviewAt === undefined || out.nextReviewAt === null) {
        out.nextReviewAt = now;
      }
      if (out.intervalLevel === undefined) out.intervalLevel = 0;
    } else {
      if (out.nextReviewAt === undefined) out.nextReviewAt = null;
    }
    return out;
  }

  function applyQuizResult(entry, ok, now) {
    now = now || Date.now();
    const prev = normalizeEntry(entry || { streak: 0, seen: 0, ok: 0, ts: 0 }, now);
    const correct = Boolean(ok);
    const wasLearned = isLearned(prev);
    const streak = correct ? (prev.streak || 0) + 1 : 0;
    const out = {
      streak,
      seen: (prev.seen || 0) + 1,
      ok: (prev.ok || 0) + (correct ? 1 : 0),
      ts: now,
      intervalLevel: prev.intervalLevel !== undefined ? prev.intervalLevel : 0,
      nextReviewAt: prev.nextReviewAt,
    };
    if (!wasLearned && isLearned(out)) {
      out.intervalLevel = 0;
      out.nextReviewAt = now;
    }
    return out;
  }

  function applyReviewResult(entry, outcome, now) {
    now = now || Date.now();
    const prev = normalizeEntry(entry || { streak: LEARNED_STREAK, seen: 0, ok: 0, ts: 0 }, now);
    let intervalLevel = prev.intervalLevel !== undefined ? prev.intervalLevel : 0;
    let streak = prev.streak || 0;
    let nextReviewAt = prev.nextReviewAt;

    if (outcome === "success") {
      intervalLevel = Math.min(intervalLevel + 1, maxIntervalLevel());
      nextReviewAt = scheduleAt(intervalLevel, now);
    } else if (outcome === "onceWrong") {
      intervalLevel = 0;
      nextReviewAt = now + REVIEW_WRONG_RESET_MS;
    } else if (outcome === "failed") {
      streak = 0;
      intervalLevel = 0;
      nextReviewAt = null;
    }

    return {
      streak,
      seen: (prev.seen || 0) + 1,
      ok: prev.ok || 0,
      ts: now,
      intervalLevel,
      nextReviewAt,
    };
  }

  function mergeVocabEntry(a, b) {
    if (!a) return b ? normalizeEntry(b) : null;
    if (!b) return normalizeEntry(a);
    const na = normalizeEntry(a);
    const nb = normalizeEntry(b);
    const streak = Math.max(na.streak || 0, nb.streak || 0);
    const seen = Math.max(na.seen || 0, nb.seen || 0);
    const ok = Math.max(na.ok || 0, nb.ok || 0);
    const ts = Math.max(na.ts || 0, nb.ts || 0);
    let intervalLevel = Math.max(na.intervalLevel || 0, nb.intervalLevel || 0);
    let nextReviewAt = na.nextReviewAt;
    if (nb.nextReviewAt !== undefined && nb.nextReviewAt !== null) {
      if (nextReviewAt === undefined || nextReviewAt === null || nb.nextReviewAt < nextReviewAt) {
        nextReviewAt = nb.nextReviewAt;
      }
    }
    const merged = { streak, seen, ok, ts, intervalLevel, nextReviewAt };
    if (!isLearned(merged)) {
      merged.intervalLevel = Math.max(na.intervalLevel || 0, nb.intervalLevel || 0);
      if (!isLearned(na) && !isLearned(nb)) merged.nextReviewAt = null;
    }
    return normalizeEntry(merged, ts);
  }

  function buildReviewQueue(words, vocabWords, now, dailyCap, alreadyDoneToday) {
    now = now || Date.now();
    dailyCap = dailyCap || 128;
    alreadyDoneToday = alreadyDoneToday || 0;
    const remaining = Math.max(0, dailyCap - alreadyDoneToday);
    if (remaining === 0) return [];

    const due = [];
    (words || []).forEach((w) => {
      const entry = vocabWords[w.es];
      if (!entry || !isLearned(entry)) return;
      const norm = normalizeEntry(entry, now);
      if (norm.nextReviewAt !== null && norm.nextReviewAt !== undefined && norm.nextReviewAt <= now) {
        due.push({ word: w, entry: norm });
      }
    });

    due.sort((a, b) => {
      const tsDiff = (b.entry.ts || 0) - (a.entry.ts || 0);
      if (tsDiff !== 0) return tsDiff;
      return (a.entry.nextReviewAt || 0) - (b.entry.nextReviewAt || 0);
    });

    return due.slice(0, remaining).map((d) => d.word);
  }

  window.VocabSrs = {
    LEARNED_STREAK,
    INTERVALS_MS,
    REVIEW_DAILY_CAP: 128,
    REVIEW_TIMER_SEC: 8,
    maxIntervalLevel,
    isLearned,
    normalizeEntry,
    applyQuizResult,
    applyReviewResult,
    mergeVocabEntry,
    buildReviewQueue,
    scheduleAt,
  };
})();