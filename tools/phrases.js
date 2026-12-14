// Друкує JSON зі списком фраз для озвучення. Викликається зі скрипта generate_audio.py.
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const lessonsSource = fs.readFileSync(path.join(root, "lessons.js"), "utf8");
const vocabSource = fs.readFileSync(path.join(root, "vocab.js"), "utf8");
const { collectPhrases, collectVocabPhrases, mergePhrases } = require(path.join(root, "speech-text.js"));
const LESSONS = new Function(lessonsSource + "\nreturn LESSONS;")();
const VOCABULARY = new Function(vocabSource + "\nreturn VOCABULARY;")();

const phrases = mergePhrases([
  collectPhrases(LESSONS),
  collectVocabPhrases(VOCABULARY),
]);

process.stdout.write(JSON.stringify(phrases));
