const test = require("node:test");
const assert = require("node:assert");
const vm = require("node:vm");
const fs = require("node:fs");

function load(initial) {
  const store = new Map(Object.entries(initial || {}));
  const ctx = {
    console,
    localStorage: {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
    },
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync("vocab-srs.js", "utf8"), ctx);
  vm.runInContext(fs.readFileSync("progress.js", "utf8"), ctx);
  return { P: ctx.Progress, store };
}
const today = () => {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
};

test("old data without xpDays loads", () => {
  const { P } = load({ sp_grammar_progress_v1: JSON.stringify({ best: { 1: 3 } }) });
  assert.strictEqual(P.xpStats().total, 0);
  assert.strictEqual(P.getBest(1), 3);
});

test("two devices add up and merge is idempotent", () => {
  const { P } = load();
  P.addXp(30);
  const t = today();
  const remote = { xpDays: { [t]: { other: 20 } } };
  P.merge(remote);
  assert.strictEqual(P.xpStats().total, 50);
  P.merge(remote);
  P.merge(P.snapshot());
  assert.strictEqual(P.xpStats().total, 50);
  assert.strictEqual(P.xpStats().streak, 1);
});

test("level thresholds and streak", () => {
  const { P } = load();
  P.addXp(100);
  assert.strictEqual(P.xpStats().level, 2);
  P.addXp(200);
  assert.strictEqual(P.xpStats().level, 3);
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  P.merge({ xpDays: { [y]: { z: 60 } } });
  assert.strictEqual(P.xpStats().streak, 2);
});
