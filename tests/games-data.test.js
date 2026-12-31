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
      assert.strictEqual(r.text === r.correctText, r.isCorrect, r.text);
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

for (const s of c.SUBJECTS) {
  const items = G.sentenceItems(s.lessons);
  test(s.id + ": topic filter returns only the selected lessons", () => {
    const some = G.sentenceItems(s.lessons, { lessonIndices: [1, 3] });
    assert.deepStrictEqual([...new Set(some.map((it) => it.lessonIndex))], [1, 3]);
    assert.strictEqual(G.sentenceItems(s.lessons, { lessonIndices: [] }).length, 0);
  });
  test(s.id + ": every topic has material", () => {
    s.lessons.forEach((l, i) => {
      const a = G.availability({ vocabulary: [] }, G.sentenceItems(s.lessons, { lessonIndices: [i] }));
      ["fill", "gram-sprint", "find-error", "survive"].forEach((id) => assert.ok(a[id] >= 5, l.title + " " + id + " " + a[id]));
      assert.ok(a.dialog >= 2, l.title + " dialog " + a.dialog);
    });
  });
  test(s.id + ": sentences have no hints or arrows", () => {
    items.forEach((it) => assert.ok(!/[→()_]/.test(it.es), it.es));
  });
  test(s.id + ": order tokens do not show the first or last word", () => {
    G.orderRounds(items, 1000).forEach((r) => {
      assert.ok(!/[.,?!¿¡]$/.test(r.tokens.join("")), r.item.es);
      assert.ok(r.tokens.every(Boolean));
    });
  });
  test(s.id + ": spaces rounds restore the words", () => {
    G.spacesRounds(items, 1000).forEach((r) => {
      const text = r.letters.map((ch, i) => (r.breaks.includes(i) ? " " : "") + ch).join("");
      assert.strictEqual(text, r.words.join(" "));
      assert.strictEqual(r.breaks.length, r.words.length - 1);
    });
  });
  test(s.id + ": error rounds mark the wrong form", () => {
    G.errorRounds(items, 1000).forEach((r) => {
      assert.ok(r.bad.length >= 1, r.item.q + " / " + r.wrong);
      assert.notStrictEqual(r.tokens.join(" "), r.item.es);
    });
  });
  test(s.id + ": choices have one correct option", () => {
    G.dialogRounds(items, 1000).forEach((r) => {
      assert.strictEqual(r.options.filter((o) => o === r.item.a).length, 1);
      assert.ok(r.options.length >= 2);
    });
    G.translationRounds(s.vocabulary, 1000, 5).forEach((r) => {
      assert.strictEqual(new Set(r.options).size, 5);
      assert.ok(r.options.includes(r.answer));
    });
  });
  test(s.id + ": dictation accepts the word", () => {
    G.dictationWords(s.vocabulary).forEach((w) => assert.ok(G.checkTyped(w.es, { a: w.es }).ok, w.es));
  });
  test(s.id + ": crossword crossings match", () => {
    for (let n = 0; n < 40; n++) {
      const cw = G.crossword(s.vocabulary, 8);
      assert.ok(cw && cw.words.length >= 6, "words: " + (cw && cw.words.length));
      const grid = {};
      let total = 0;
      cw.words.forEach((w) => w.letters.forEach((ch, i) => {
        const r = w.row + (w.dir === "down" ? i : 0);
        const col = w.col + (w.dir === "across" ? i : 0);
        assert.ok(r >= 0 && col >= 0 && r < cw.rows && col < cw.cols);
        const key = r + "," + col;
        if (grid[key]) assert.strictEqual(grid[key], ch);
        grid[key] = ch;
        total++;
      }));
      assert.ok(total - Object.keys(grid).length >= cw.words.length - 1);
      // Кожен ряд літер у сітці є словом кросворда.
      const runs = (dir) => {
        const found = [];
        for (let a = 0; a < (dir === "across" ? cw.rows : cw.cols); a++) {
          let run = "";
          for (let b = 0; b <= (dir === "across" ? cw.cols : cw.rows); b++) {
            const ch = grid[dir === "across" ? a + "," + b : b + "," + a];
            if (ch) run += ch;
            else { if (run.length > 1) found.push(run); run = ""; }
          }
        }
        return found.sort();
      };
      ["across", "down"].forEach((dir) => assert.deepStrictEqual(runs(dir), cw.words.filter((w) => w.dir === dir).map((w) => w.letters.join("")).sort()));
    }
  });
  test(s.id + ": learning words go first, learned words go last", () => {
    const v = s.vocabulary;
    const status = (es) => (es === v[5].es ? "learning" : es === v[0].es ? "learned" : "new");
    const order = G.prioritize(v, undefined, status);
    assert.strictEqual(order[0].es, v[5].es);
    assert.strictEqual(order[order.length - 1].es, v[0].es);
  });
}

test("every game has an availability counter", () => {
  const a = G.availability(c.SUBJECTS[0]);
  assert.deepStrictEqual(G.GAMES.map((g) => g.id).sort(), Object.keys(a).sort());
});

test("hints: infinitive is dropped, person is kept", () => {
  const items = G.sentenceItems([{ level: "b", title: "t", ex: [
    { type: "gap", q: "Ayer yo ___ (ir) a la pista.", a: "fui", wrong: ["voy"] },
    { type: "gap", q: "No ___ aquí. (ustedes, abrir)", a: "abran", wrong: ["abra"] },
    { type: "gap", q: "una luz → dos ___", a: "luces", wrong: ["luzes"] },
  ] }]);
  assert.deepStrictEqual(items.map((i) => [i.es, i.hint, i.full]), [
    ["Ayer yo fui a la pista.", "", "Ayer yo fui a la pista."],
    ["No abran aquí.", "ustedes, abrir", "No abran aquí."],
    ["dos luces", "", "una luz → dos luces"],
  ]);
});

test("maskWord hides every occurrence", () => {
  assert.strictEqual(G.maskWord("Es apto o no Apto.", "apto"), "Es ___ o no ___.");
});

test("accent-only answer", () => {
  const it = { a: "practicó", wrong: ["practico", "practicaré"] };
  assert.deepStrictEqual(G.checkTyped("practico", it), { ok: false, accentOnly: false });
  const it2 = { a: "está", wrong: ["es", "son"] };
  assert.deepStrictEqual(G.checkTyped("esta", it2), { ok: true, accentOnly: true });
});
