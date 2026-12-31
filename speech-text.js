// Спільна логіка підготовки тексту для озвучення.
// Використовують і браузер (app.js), і скрипт генерації (tools/generate_audio.py через Node).
(function (root) {
  const MALE = "male"; // репліки інструктора
  const FEMALE = "female"; // все інше

  // Прибирає з тексту те, що не треба читати вголос.
  function cleanSpeech(text) {
    return text
      .replace(/^(Instructor|Instructora|Profesor|Profesora|Examinador|Examinadora|Funcionario|Funcionaria):\s*/, "")
      .replace(/\s*\([^)]*\)/g, "")
      .replace(/\s*→\s*/g, ". ")
      .replace(/\s*\/\s*/g, ", ")
      .replace(/\s+/g, " ")
      .trim();
  }

  // Фрагмент без літер (наприклад, ".") не озвучуємо.
  const hasWords = (text) => /\p{L}/u.test(text);

  function phraseMap() {
    return new Map();
  }

  function addPhrase(map, text, voice) {
    const t = text.trim();
    if (hasWords(t) && !map.has(t)) map.set(t, voice);
  }

  // Усі фрази, що потребують аудіо: { text, voice }.
  function collectPhrases(lessons) {
    const map = phraseMap();
    lessons.forEach((lesson) => {
      addPhrase(map, cleanSpeech(lesson.example), FEMALE);
      (lesson.examples || []).forEach((item) => addPhrase(map, cleanSpeech(item), FEMALE));
      lesson.ex.forEach((ex) => {
        const question = cleanSpeech(ex.q);
        const voice = ex.type === "dialog" ? MALE : FEMALE;
        if (ex.type === "gap") {
          question.split("___").forEach((part) => addPhrase(map, part, FEMALE));
          addPhrase(map, question.replace("___", ex.a), FEMALE);
        } else {
          addPhrase(map, question, voice);
        }
        [ex.a, ...ex.wrong].forEach((opt) => addPhrase(map, cleanSpeech(opt), FEMALE));
      });
    });
    return Array.from(map, ([text, voice]) => ({ text, voice }));
  }

  // Іспанські слова зі словника A2. Голос female (як не-інструкторські фрази).
  function collectVocabPhrases(vocabulary) {
    const map = phraseMap();
    (vocabulary || []).forEach((word) => {
      if (word && word.es) addPhrase(map, cleanSpeech(word.es), FEMALE);
    });
    return Array.from(map, ([text, voice]) => ({ text, voice }));
  }

  function mergePhrases(lists) {
    const map = phraseMap();
    lists.forEach((list) => {
      list.forEach((item) => addPhrase(map, item.text, item.voice));
    });
    return Array.from(map, ([text, voice]) => ({ text, voice }));
  }

  const api = { cleanSpeech, collectPhrases, collectVocabPhrases, mergePhrases, hasWords };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.SpeechText = api;
})(typeof window !== "undefined" ? window : globalThis);
