const test = require("node:test");
const assert = require("node:assert");
const { comboFromEvent, formatKeys, pushDigit } = require("../hotkeys.js");

test("letters follow the physical key, also on a Ukrainian layout", () => {
  assert.strictEqual(comboFromEvent({ code: "KeyR", key: "к" }), "r");
  assert.strictEqual(comboFromEvent({ code: "KeyT", key: "†", altKey: true }), "alt+t");
});

test("digits, shift and system shortcuts", () => {
  assert.strictEqual(comboFromEvent({ code: "Digit1", key: "!", shiftKey: true }), "shift+1");
  assert.strictEqual(comboFromEvent({ code: "Numpad3", key: "3" }), "3");
  assert.strictEqual(comboFromEvent({ code: "KeyC", key: "c", metaKey: true }), null);
  assert.strictEqual(comboFromEvent({ code: "Escape", key: "Escape" }), "esc");
});

test("legend joins consecutive keys", () => {
  assert.strictEqual(formatKeys(["1", "2", "3", "4"]), "1–4");
  assert.strictEqual(formatKeys(["shift+1", "shift+2", "shift+3"]), "Shift+1–3");
  assert.strictEqual(formatKeys(["q", "w"]), "Q W");
});

test("lesson number is typed digit by digit", () => {
  assert.strictEqual(pushDigit("", "5", 54), "5");
  assert.strictEqual(pushDigit("5", "4", 54), "54");
  assert.strictEqual(pushDigit("54", "7", 54), "7");
  assert.strictEqual(pushDigit("", "0", 54), "");
});
