// Гарячі клавіші та легенда. Клавіша записана в data-hk кнопки, тому легенда
// будується з самих кнопок. Кнопки біля фраз працюють лише у вибраній фразі (scope).
(function () {
  const NAMES = {
    enter: "Enter", esc: "Esc", backspace: "Backspace", delete: "Delete",
    up: "↑", down: "↓", "/": "/",
  };
  const SPECIAL = {
    Enter: "enter", Escape: "esc", Backspace: "backspace", Delete: "delete",
    ArrowUp: "up", ArrowDown: "down",
  };
  const TEXT_TYPES = ["text", "search", "email", "number", "password", "url", "tel"];

  // Літери й цифри беремо з e.code, щоб клавіші працювали на будь-якій розкладці.
  function comboFromEvent(e) {
    if (e.ctrlKey || e.metaKey) return null;
    const code = e.code || "";
    let base = null;
    let digit = false;
    if (/^Key[A-Z]$/.test(code)) base = code.slice(3).toLowerCase();
    else if (/^(Digit|Numpad)\d$/.test(code)) {
      base = code.slice(-1);
      digit = true;
    } else if (code === "Slash") base = "/";
    else base = SPECIAL[e.key] || null;
    if (!base) return null;
    if (e.altKey) return "alt+" + base;
    if (e.shiftKey && digit) return "shift+" + base;
    return base;
  }

  function keyName(combo) {
    const parts = combo.split("+");
    const base = parts.pop();
    const name = NAMES[base] || base.toUpperCase();
    return parts.map((p) => p[0].toUpperCase() + p.slice(1) + "+").join("") + name;
  }

  // Послідовні цифри згортаються в діапазон: 1, 2, 3, 4 -> «1–4».
  function formatKeys(combos) {
    const out = [];
    const split = (c) => /^(.*?)(\d)$/.exec(c);
    for (let i = 0; i < combos.length; ) {
      const first = split(combos[i]);
      let j = i;
      while (first && j + 1 < combos.length) {
        const next = split(combos[j + 1]);
        if (!next || next[1] !== first[1] || Number(next[2]) !== Number(split(combos[j])[2]) + 1) break;
        j++;
      }
      if (j - i >= 2) {
        out.push(keyName(combos[i]) + "–" + split(combos[j])[2]);
        i = j + 1;
      } else {
        out.push(keyName(combos[i]));
        i++;
      }
    }
    return out.join(" ");
  }

  // Набір номера з кількох цифр. Якщо номер завеликий, починаємо з нової цифри.
  function pushDigit(buffer, digit, max) {
    const joined = Number(buffer + digit);
    if (joined >= 1 && joined <= max) return String(joined);
    const single = Number(digit);
    return single >= 1 && single <= max ? digit : "";
  }

  const api = { comboFromEvent, keyName, formatKeys, pushDigit };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof window === "undefined" || typeof document === "undefined") return;

  // ---------- Прив'язка ----------
  const globals = new Map();
  let screen = { actions: [], onKey: null };
  let current = null;
  let signature = "";

  // opts.badge: false — без значка на кнопці. opts.into — куди поставити значок.
  function bind(node, key, label, opts) {
    opts = opts || {};
    node.dataset.hk = key;
    node.dataset.hkLabel = label;
    node.setAttribute("aria-keyshortcuts", keyName(key));
    const host = opts.into || node;
    const old = host.querySelector(":scope > .hk-badge");
    if (old) old.remove();
    if (opts.badge !== false) {
      const badge = document.createElement("kbd");
      badge.className = "hk-badge";
      badge.textContent = keyName(key);
      host.append(badge);
    }
    return node;
  }

  function scope(node) {
    node.dataset.hkScope = "";
    return node;
  }

  // Дії екрана: actions — клавіші без кнопки, onKey(combo, event) повертає true, якщо обробив.
  function setScreen(next) {
    screen = { actions: (next && next.actions) || [], onKey: (next && next.onKey) || null };
    schedule();
  }

  const clear = () => setScreen(null);

  function global(key, label, run) {
    globals.set(key, { key, label, run });
    schedule();
  }

  // ---------- Видимі кнопки та вибрана фраза ----------
  const usable = (node) => node.isConnected && !node.disabled && !node.closest("[hidden]");
  const isPhraseTool = (node) => node.classList.contains("tool");
  const boundIn = (root) => Array.from(root.querySelectorAll("[data-hk]")).filter(usable);
  const scopes = () =>
    Array.from(document.querySelectorAll("[data-hk-scope]")).filter(
      (s) => !s.closest("[hidden]") && boundIn(s).some(isPhraseTool)
    );

  function mark(node, list) {
    document.querySelectorAll(".hk-current").forEach((n) => n !== node && n.classList.remove("hk-current"));
    current = node;
    if (node) node.classList.toggle("hk-current", list.length > 1);
  }

  function syncScope() {
    const list = scopes();
    mark(list.includes(current) ? current : list[0] || null, list);
    return list;
  }

  function move(step) {
    const list = syncScope();
    if (list.length < 2) return false;
    const next = list[(list.indexOf(current) + step + list.length) % list.length];
    mark(next, list);
    next.scrollIntoView({ block: "nearest" });
    schedule();
    return true;
  }

  function activeButtons() {
    syncScope();
    return boundIn(document).filter((node) => {
      // Обмеження вибраною фразою стосується лише кнопок біля фраз, а не варіантів відповіді.
      const owner = isPhraseTool(node) && node.closest("[data-hk-scope]");
      return !owner || owner === current;
    });
  }

  function find(combo) {
    const node = activeButtons().find((n) => n.dataset.hk === combo);
    if (node) {
      return () => {
        if (node.tagName === "INPUT" && TEXT_TYPES.includes(node.type)) node.focus();
        else node.click();
      };
    }
    const action = screen.actions.find((a) => a.key === combo && (!a.when || a.when()));
    if (action) return action.run;
    const fallback = globals.get(combo);
    return fallback ? fallback.run : null;
  }

  // ---------- Клавіатура ----------
  const isTyping = (node) =>
    Boolean(node) && (node.tagName === "TEXTAREA" || (node.tagName === "INPUT" && TEXT_TYPES.includes(node.type)));

  function onKeyDown(e) {
    let combo = comboFromEvent(e);
    const target = e.target || document.body;
    const tag = target.tagName || "";
    const typing = isTyping(target);
    const alt = e.altKey;
    const arrow = combo === "up" || combo === "down";
    if (e.repeat && !arrow && combo !== "backspace" && !typing) return;

    if (combo === "esc" && typing && target.type === "search") {
      e.preventDefault();
      if (target.value) {
        target.value = "";
        target.dispatchEvent(new Event("input", { bubbles: true }));
      } else target.blur();
      return;
    }
    // У полі вводу та в списку вибору одиночні клавіші належать самому елементу.
    if (typing && !alt && !arrow && combo !== "enter" && combo !== "esc") return;
    if (tag === "SELECT" && !alt && combo !== "esc") return;

    if (!typing && screen.onKey && screen.onKey(combo, e)) {
      e.preventDefault();
      schedule();
      return;
    }
    if (!combo) return;
    // Кнопку, вибрану клавішею Tab, натискає сам браузер.
    if (combo === "enter" && (tag === "BUTTON" || tag === "A") && target.matches(":focus-visible")) return;
    if (arrow) {
      if (move(combo === "up" ? -1 : 1)) e.preventDefault();
      return;
    }
    let run = find(combo);
    // Alt+літера дублює літеру, коли курсор у полі вводу або літери зайняті грою.
    if (!run && alt) run = find(combo.slice(4));
    if (!run) return;
    e.preventDefault();
    run();
    schedule();
  }

  // ---------- Легенда ----------
  function legendItems() {
    const groups = new Map();
    const add = (key, label) => {
      if (!groups.has(label)) groups.set(label, []);
      const keys = groups.get(label);
      if (!keys.includes(key)) keys.push(key);
    };
    const buttons = activeButtons();
    const inHeader = (n) => Boolean(n.closest("header"));
    buttons.filter((n) => !inHeader(n)).forEach((n) => add(n.dataset.hk, n.dataset.hkLabel));
    screen.actions.filter((a) => !a.when || a.when()).forEach((a) => add(a.key, a.label));
    if (scopes().length > 1) {
      add("up", "вибір фрази");
      add("down", "вибір фрази");
    }
    buttons.filter(inHeader).forEach((n) => add(n.dataset.hk, n.dataset.hkLabel));
    globals.forEach((g) => add(g.key, g.label));
    let entries = Array.from(groups, ([label, keys]) => [label, keys]);
    // Поки курсор у полі вводу, показуємо лише те, що справді спрацює: Enter, Esc, стрілки, Alt+…
    if (isTyping(document.activeElement)) {
      const taken = new Set(entries.flatMap(([, keys]) => keys));
      const direct = (k) => ["enter", "esc", "up", "down"].includes(k) || k.startsWith("alt+");
      entries = entries
        .map(([label, keys]) => [label, keys.map((k) => (direct(k) ? k : k === "/" || k.startsWith("shift+") || taken.has("alt+" + k) ? null : "alt+" + k)).filter(Boolean)])
        .filter(([, keys]) => keys.length);
    }
    return entries.map(([label, keys]) => [formatKeys(keys), label]);
  }

  function renderLegend() {
    syncScope();
    const box = document.getElementById("hk-legend");
    if (!box) return;
    const items = legendItems();
    const next = JSON.stringify(items);
    if (next === signature) return;
    signature = next;
    box.replaceChildren(
      ...items.map(([keys, label]) => {
        const item = document.createElement("span");
        item.className = "hotkey-item";
        const kbd = document.createElement("kbd");
        kbd.textContent = keys;
        item.append(kbd, document.createTextNode(" " + label));
        return item;
      })
    );
  }

  let pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    queueMicrotask(() => {
      pending = false;
      renderLegend();
    });
  }

  document.addEventListener("keydown", onKeyDown);
  // Клік мишею не залишає фокус на кнопці, тому Enter і далі веде до головної дії.
  document.addEventListener("click", (e) => {
    if (e.detail > 0) {
      const btn = e.target.closest && e.target.closest("button");
      if (btn) btn.blur();
      const owner = e.target.closest && e.target.closest("[data-hk-scope]");
      if (owner && owner.isConnected) mark(owner, scopes());
    }
    schedule();
  });
  document.addEventListener("focusin", schedule);
  document.addEventListener("focusout", schedule);
  new MutationObserver(schedule).observe(document.body, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["hidden", "disabled", "data-hk"],
  });

  window.Hotkeys = Object.assign(api, { bind, scope, screen: setScreen, clear, global });
})();
