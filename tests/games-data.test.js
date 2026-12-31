const test = require("node:test");
const assert = require("node:assert");
const vm = require("node:vm");
const fs = require("node:fs");
const G = require("../games-data.js");

const c = { console };
c.window = c;
vm.createContext(c);
const html = fs.readFileSync("index.html", "utf8");
const files = [...html.matchAll(/script src="([^"?]+)/g)].map((m) => m[1]).filter((f) => !/progress|app\.js|sync|games/.test(f));
vm.runInContext(files.map((f) => fs.readFileSync(f, "utf8")).join("\n;\n"), c);

for (const s of c.SUBJECTS) {
  const items = G.sentenceItems(s.lessons);
  test(s.id + ": availability", () => {
    const a = G.availability(s, items);
    console.log(s.id, JSON.stringify(a));
    Object.values(a).forEach((n) => assert.ok(n >= 5));
  });
  test(s.id + ": order rounds", () => {
    G.orderRounds(items, 500).forEach((r) => {
      assert.strictEqual(r.tokens.length, r.shuffled.length);
      assert.deepStrictEqual(r.tokens.slice().sort(), r.shuffled.slice().sort());
    });
  });
  test(s.id + ": fill answers accepted, wrong rejected", () => {
    G.fillRounds(items, 1000).forEach(({ item }) => {
      assert.ok(G.checkTyped(item.a, item).ok, item.es);
      item.wrong.forEach((w) => assert.ok(!G.checkTyped(w, item).ok, item.q + " / " + w));
    });
  });
  test(s.id + ": sprint rounds", () => {
    G.sprintItems(items).forEach((it) => {
      const r = G.gramSprintRound(it);
      assert.strictEqual(r.text === it.es, r.isCorrect);
      assert.ok(!r.text.includes("___"));
    });
  });
  test(s.id + ": cloze has one correct unique option", () => {
    G.clozeRounds(s.vocabulary, 1000).forEach((r) => {
      assert.strictEqual(r.options.length, 4);
      assert.strictEqual(new Set(r.options.map((o) => o.toLowerCase())).size, 4);
      assert.strictEqual(r.options.filter((o) => o === r.answer).length, 1);
    });
  });
  test(s.id + ": match boards have unique sides", () => {
    G.matchBoards(s.vocabulary, 50, 6).forEach((b) => {
      assert.strictEqual(new Set(b.map((p) => p.es)).size, b.length);
      assert.strictEqual(new Set(b.map((p) => p.uk)).size, b.length);
    });
  });
  test(s.id + ": word sprint false rounds differ", () => {
    s.vocabulary.forEach((w) => {
      const r = G.wordSprintRound(w, s.vocabulary);
      assert.strictEqual(r.shown === w.uk, r.isCorrect);
    });
  });
}

test("accent-only answer", () => {
  const it = { a: "practicó", wrong: ["practico", "practicaré"] };
  assert.deepStrictEqual(G.checkTyped("practico", it), { ok: false, accentOnly: false });
  const it2 = { a: "está", wrong: ["es", "son"] };
  assert.deepStrictEqual(G.checkTyped("esta", it2), { ok: true, accentOnly: true });
});
