// Друкує JSON зі списком фраз для озвучення. Викликається зі скрипта generate_audio.py.
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const lessonsSource = fs.readFileSync(path.join(root, "lessons.js"), "utf8");
const vocabSource = fs.readFileSync(path.join(root, "vocab.js"), "utf8");
const teoriaLessonsSource = fs.readFileSync(path.join(root, "teoria-lessons.js"), "utf8");
const teoriaVocabSource = fs.readFileSync(path.join(root, "teoria-vocab.js"), "utf8");
const { collectPhrases, collectVocabPhrases, mergePhrases } = require(path.join(root, "speech-text.js"));
const LESSONS = new Function(lessonsSource + "\nreturn LESSONS;")();
const VOCABULARY = new Function(vocabSource + "\nreturn VOCABULARY;")();
const TEORIA_LESSONS = new Function("const window = {};\n" + teoriaLessonsSource + "\nreturn window.TEORIA_LESSONS;")();
const TEORIA_VOCABULARY = new Function(teoriaVocabSource + "\nreturn TEORIA_VOCABULARY;")();

const phrases = mergePhrases([
  collectPhrases(LESSONS),
  collectVocabPhrases(VOCABULARY),
  collectPhrases(TEORIA_LESSONS),
  collectVocabPhrases(TEORIA_VOCABULARY),
]);

process.stdout.write(JSON.stringify(phrases));
