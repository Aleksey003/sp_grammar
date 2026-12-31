// Реєстр тем (subjects) застосунку.
// Кожна тема має власні уроки граматики, словник та ізольований префікс прогресу.
// Для теми "pista" progressPrefix порожній, щоб зберегти існуючий прогрес у localStorage та Firestore.
window.SUBJECTS = [
  {
    id: "pista",
    title: "DGT · Pista (A2)",
    shortTitle: "DGT Pista",
    brand: "Gramática · DGT Pista",
    tagline: "Іспанська для уроків із інструктором мотошколи на pista",
    vocabKind: "Лексика · DGT Pista (A2)",
    vocabHeading: "Слова для pista",
    vocabHint: "Натисніть динамік, щоб прослухати іспанську вимову. Під перекладом — уривок з відео (контекст).",
    progressPrefix: "",
    lessons: typeof LESSONS !== "undefined" ? LESSONS : [],
    vocabulary: typeof VOCABULARY !== "undefined" ? VOCABULARY : [],
  },
  {
    id: "teoria",
    title: "DGT · Теоретичний іспит (письмовий)",
    shortTitle: "DGT Теорія",
    brand: "Gramática · DGT Теорія",
    tagline: "Адміністративна іспанська для письмового іспиту в DGT: документи, анкета, інструкції",
    vocabKind: "Лексика · DGT Теорія",
    vocabHeading: "Слова для теоретичного іспиту DGT",
    vocabHint: "Натисніть динамік, щоб прослухати іспанську вимову. Під перекладом — типова фраза на іспиті в DGT.",
    progressPrefix: "teoria:",
    lessons: typeof TEORIA_LESSONS !== "undefined" ? TEORIA_LESSONS : (window.TEORIA_LESSONS || []),
    vocabulary: typeof TEORIA_VOCABULARY !== "undefined" ? TEORIA_VOCABULARY : (window.TEORIA_VOCABULARY || []),
  },
  {
    id: "circulacion",
    title: "DGT · Circulación (A2, місто)",
    shortTitle: "DGT Circulación",
    brand: "Gramática · DGT Circulación",
    tagline: "Іспанська для їзди на мотоциклі в місті: команди екзаменатора, знаки, розв'язки, пріоритет",
    vocabKind: "Лексика · DGT Circulación (A2)",
    vocabHeading: "Слова для їзди в місті",
    vocabHint: "Натисніть динамік, щоб прослухати іспанську вимову. Під перекладом — приклад речення з дороги.",
    progressPrefix: "circulacion:",
    lessons: window.CIRCULACION_LESSONS || [],
    vocabulary: typeof CIRCULACION_VOCABULARY !== "undefined" ? CIRCULACION_VOCABULARY : (window.CIRCULACION_VOCABULARY || []),
  },
];
