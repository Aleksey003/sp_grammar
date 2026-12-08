// Спільна логіка підготовки тексту для озвучення.
// Використовують і браузер (app.js), і скрипт генерації (tools/generate_audio.py через Node).
(function (root) {
  const MALE = "male"; // репліки інструктора
  const FEMALE = "female"; // все інше

  // Прибирає з тексту те, що не треба читати вголос.
  function cleanSpeech(text) {
    return text
      .replace(/^Instructor:\s*/, "")
      .replace(/\s*\([^)]*\)/g, "")
      .replace(/\s*→\s*/g, ". ")
      .replace(/\s+/g, " ")
      .trim();
  }

  // Фрагмент без літер (наприклад, ".") не озвучуємо.
  const hasWords = (text) => /\p{L}/u.test(text);

  // Усі фрази, що потребують аудіо: { text, voice }.
  function collectPhrases(lessons) {
    const map = new Map();
    const add = (text, voice) => {
      const t = text.trim();
      if (hasWords(t) && !map.has(t)) map.set(t, voice);
    };
    lessons.forEach((lesson) => {
      add(cleanSpeech(lesson.example), FEMALE);
      (lesson.examples || []).forEach((item) => add(cleanSpeech(item), FEMALE));
      lesson.ex.forEach((ex) => {
        const question = cleanSpeech(ex.q);
        const voice = ex.type === "dialog" ? MALE : FEMALE;
        if (ex.type === "gap") {
          question.split("___").forEach((part) => add(part, FEMALE));
          add(question.replace("___", ex.a), FEMALE);
        } else {
          add(question, voice);
        }
        [ex.a, ...ex.wrong].forEach((opt) => add(cleanSpeech(opt), FEMALE));
      });
    });
    return Array.from(map, ([text, voice]) => ({ text, voice }));
  }

  const api = { cleanSpeech, collectPhrases, hasWords };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.SpeechText = api;
})(typeof window !== "undefined" ? window : globalThis);
