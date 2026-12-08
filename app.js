(function () {
  const app = document.getElementById("app");
  // Результати зберігає Progress (localStorage і синхронізація з хмарою).
  let session = null;
  let view = "catalog";

  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const shuffle = (list) => {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  // ---------- Звук і копіювання ----------
  const ICON_SPEAK =
    '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
  const ICON_COPY =
    '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h11v14z"/></svg>';
  const ICON_TRANSLATE =
    '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="m12.9 15.1-2.5-2.5.03-.03A17.5 17.5 0 0 0 14.1 6H17V4h-7V2H8v2H1v2h11.2A15.7 15.7 0 0 1 9 11.4 15.6 15.6 0 0 1 6.7 8h-2a17.6 17.6 0 0 0 3 4.6l-5.1 5L4 19l5-5 3.1 3.1.8-2zM18.5 10h-2L12 22h2l1.1-3h4.8l1.1 3h2l-4.5-12zm-2.6 7 1.6-4.3 1.6 4.3h-3.2z"/></svg>';
  const ICON_OK =
    '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg>';

  const synth = "speechSynthesis" in window ? window.speechSynthesis : null;
  let voice = null;
  const speakButtons = new Set();

  function pickVoice() {
    if (!synth) return;
    const voices = synth.getVoices().filter((v) => v.lang.toLowerCase().startsWith("es"));
    // Запасний голос: якісні назви першими, жартівливі системні голоси останніми.
    const good = /premium|enhanced|natural|google|m[oó]nica|paulina|jorge|diego|juan/i;
    const novelty = /eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|albert|bad|bells|boing|bubbles|cellos|zarvox/i;
    const rank = (v) => {
      const lang = v.lang.replace("_", "-").toLowerCase();
      return (
        (lang === "es-es" ? 0 : lang === "es-mx" ? 1 : 2) +
        (good.test(v.name) ? -10 : 0) +
        (novelty.test(v.name) ? 10 : 0)
      );
    };
    voices.sort((a, b) => rank(a) - rank(b));
    voice = voices[0] || null;
    updateSpeakButtons();
  }
  const { cleanSpeech, hasWords } = window.SpeechText;
  const manifest = window.AUDIO_MANIFEST || {};
  const GAP_MS = 350; // пауза на місці пропуску
  let playToken = 0;
  let currentAudio = null;

  const canSpeak = () => Object.keys(manifest).length > 0 || Boolean(voice);

  function updateSpeakButtons() {
    speakButtons.forEach((btn) => { btn.hidden = !canSpeak(); });
  }

  function stopSpeaking() {
    playToken++;
    if (currentAudio) {
      currentAudio.pause();
      currentAudio = null;
    }
    if (synth) synth.cancel();
  }

  function playFile(url, token) {
    return new Promise((resolve, reject) => {
      const audio = new Audio(url);
      currentAudio = audio;
      audio.addEventListener("ended", () => resolve());
      audio.addEventListener("error", () => reject(new Error("audio error")));
      audio.play().catch(reject);
    }).finally(() => {
      if (token === playToken) currentAudio = null;
    });
  }

  function speakWithVoice(parts) {
    if (!synth || !voice) return;
    parts.forEach((part) => {
      const utter = new SpeechSynthesisUtterance(part);
      utter.voice = voice;
      utter.lang = voice.lang;
      utter.rate = 0.9;
      synth.speak(utter);
    });
  }

  // parts — масив фрагментів. Між фрагментами звучить пауза (місце пропуску).
  // Спершу граємо готові mp3. Якщо файлу немає або відтворення не вдалося,
  // читаємо через голос браузера.
  async function speak(parts) {
    stopSpeaking();
    const token = playToken;
    const texts = parts.map((p) => p.trim()).filter(hasWords);
    const urls = texts.map((t) => manifest[t]);
    if (urls.length && urls.every(Boolean)) {
      try {
        for (let i = 0; i < urls.length; i++) {
          if (token !== playToken) return;
          await playFile(urls[i], token);
          if (i < urls.length - 1) await new Promise((r) => setTimeout(r, GAP_MS));
        }
        return;
      } catch (err) {
        if (token !== playToken) return;
      }
    }
    if (token === playToken) speakWithVoice(texts);
  }

  if (synth) {
    pickVoice();
    synth.addEventListener("voiceschanged", pickVoice);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.append(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
  }

  function toolButton(icon, label) {
    const btn = el("button", "tool");
    btn.type = "button";
    btn.title = label;
    btn.setAttribute("aria-label", label);
    btn.innerHTML = icon;
    return btn;
  }

  // getCopy() повертає текст для копіювання. getSpeak() повертає масив фрагментів.
  // Якщо передано trEl, додаємо кнопку, яка показує або ховає переклад.
  function tools(getCopy, getSpeak, trEl) {
    const box = el("span", "tools");
    const play = toolButton(ICON_SPEAK, "Прослухати");
    play.hidden = !canSpeak();
    speakButtons.add(play);
    play.addEventListener("click", () => speak(getSpeak().map(cleanSpeech)));
    const copy = toolButton(ICON_COPY, "Копіювати");
    copy.addEventListener("click", async () => {
      await copyText(getCopy());
      copy.innerHTML = ICON_OK;
      copy.classList.add("copied");
      setTimeout(() => {
        copy.innerHTML = ICON_COPY;
        copy.classList.remove("copied");
      }, 1200);
    });
    box.append(play, copy);
    if (trEl) {
      const tr = toolButton(ICON_TRANSLATE, "Переклад");
      tr.setAttribute("aria-pressed", "false");
      tr.addEventListener("click", () => {
        const open = trEl.hidden;
        trEl.hidden = !open;
        tr.classList.toggle("active", open);
        tr.setAttribute("aria-pressed", String(open));
      });
      box.append(tr);
      box.trButton = tr;
    }
    return box;
  }

  // Показує переклад і вмикає кнопку. Викликається, коли відповідь уже дана.
  function revealTranslation(trEl, box) {
    trEl.hidden = false;
    if (box && box.trButton) {
      box.trButton.hidden = false;
      box.trButton.classList.add("active");
      box.trButton.setAttribute("aria-pressed", "true");
    }
  }

  function translationEl(text) {
    const node = el("div", "translation", text);
    node.hidden = true;
    return node;
  }

  const show = (...nodes) => {
    stopSpeaking();
    speakButtons.forEach((btn) => {
      if (!btn.isConnected) speakButtons.delete(btn);
    });
    app.replaceChildren(...nodes);
    window.scrollTo(0, 0);
    app.focus();
  };

  function renderCatalog() {
    session = null;
    view = "catalog";
    const nodes = [el("h1", null, "Граматика")];
    Object.keys(LEVELS).forEach((key) => {
      nodes.push(el("h2", null, LEVELS[key]));
      const grid = el("div", "grid");
      LESSONS.forEach((lesson, index) => {
        if (lesson.level !== key) return;
        const card = el("button", "card");
        card.type = "button";
        card.append(el("div", "num", "Урок " + (index + 1)));
        card.append(el("div", "name", lesson.title));
        const score = el("div", "score", "Вправ: " + lesson.ex.length + " · Ще не пройдено");
        const saved = Progress.getBest(index);
        if (saved !== undefined) {
          score.textContent = "Найкращий результат: " + saved + " з " + lesson.ex.length;
          card.classList.add("done");
        }
        card.append(score);
        card.addEventListener("click", () => renderIntro(index));
        grid.append(card);
      });
      nodes.push(grid);
    });
    show(...nodes);
  }

  function renderIntro(index) {
    view = "other";
    const lesson = LESSONS[index];
    const rule = el("div", "panel rule");
    rule.append(el("strong", null, "Правило"));
    (lesson.rules || [lesson.rule]).forEach((text) => rule.append(el("p", null, text)));

    if (lesson.forms) {
      const [head, ...rows] = lesson.forms.map((line) => line.split("|"));
      const table = el("table", "forms");
      const thead = el("thead");
      const headRow = el("tr");
      head.forEach((cell) => headRow.append(el("th", null, cell)));
      thead.append(headRow);
      const tbody = el("tbody");
      rows.forEach((cells) => {
        const row = el("tr");
        cells.forEach((cell, i) => row.append(el(i === 0 ? "th" : "td", null, cell)));
        tbody.append(row);
      });
      table.append(thead, tbody);
      const wrap = el("div", "table-wrap");
      wrap.append(table);
      rule.append(wrap);
    }

    if (lesson.compare && lesson.compare.length) {
      rule.append(el("strong", "subhead", "Порівняння з українською та англійською"));
      const compareList = el("ul", "compare");
      lesson.compare.forEach((text) => compareList.append(el("li", null, text)));
      rule.append(compareList);
    }

    const allExamples = [
      [lesson.example, lesson.exampleTr],
      ...(lesson.examples || []).map((text, i) => [text, (lesson.examplesTr || [])[i]]),
    ];
    rule.append(el("strong", "subhead", allExamples.length > 1 ? "Приклади" : "Приклад"));
    allExamples.forEach(([esText, ukText]) => {
      const exampleRow = el("p", "phrase example");
      exampleRow.append(
        el("span", "phrase-text", esText),
        tools(() => esText, () => [esText])
      );
      rule.append(exampleRow);
      if (ukText) rule.append(el("p", "translation", ukText));
    });

    if (lesson.mistakes && lesson.mistakes.length) {
      rule.append(el("strong", "subhead", "Типові помилки"));
      const list = el("ul", "mistakes");
      lesson.mistakes.forEach((text) => list.append(el("li", null, text)));
      rule.append(list);
    }

    const start = el("button", "btn", "Почати вправи");
    start.type = "button";
    start.addEventListener("click", () => startLesson(index));
    const back = el("button", "btn secondary", "До списку тем");
    back.type = "button";
    back.addEventListener("click", renderCatalog);
    const actions = el("div", "actions");
    actions.append(start, back);

    show(
      el("div", "kind", LEVELS[lesson.level] + " · Урок " + (index + 1)),
      el("h1", null, lesson.title),
      rule,
      actions
    );
  }

  function startLesson(index) {
    view = "other";
    session = { index, step: 0, score: 0 };
    renderExercise();
  }

  function renderExercise() {
    const lesson = LESSONS[session.index];
    const ex = lesson.ex[session.step];
    const options = shuffle([ex.a, ...ex.wrong]);
    let answered = false;

    const bar = el("div", "progress");
    const fill = el("div");
    fill.style.width = (session.step / lesson.ex.length) * 100 + "%";
    bar.append(fill);

    const panel = el("div", "panel");
    // Текст питання. Для діалогу прибираємо підпис «Instructor:» перед озвучуванням.
    // Для озвучення прибираємо підпис «Instructor:», дужки й стрілки (cleanSpeech).
    const spoken = cleanSpeech(ex.q);
    const questionText = el("span", "phrase-text", ex.q);
    const questionRow = el("div", "question phrase");
    // Переклад питання. Для пропуску він містить відповідь, тому з'являється лише після неї.
    const questionTr = ex.tr ? translationEl(ex.tr) : null;
    const questionTools = tools(
      () => (answered && ex.type === "gap" ? ex.q.replace("___", ex.a) : ex.q),
      () => (answered ? [spoken.replace("___", ex.a)] : spoken.split("___")),
      questionTr
    );
    if (questionTr && ex.type === "gap") questionTools.trButton.hidden = true;
    questionRow.append(questionText, questionTools);
    panel.append(
      el("div", "kind", ex.type === "gap" ? "Заповніть пропуск" : "Виберіть репліку"),
      questionRow
    );
    if (questionTr) panel.append(questionTr);

    // Переклад варіантів відповіді: [правильний, хибний 1, хибний 2].
    const optionTr = {};
    if (ex.optionsTr) [ex.a, ...ex.wrong].forEach((opt, i) => { optionTr[opt] = ex.optionsTr[i]; });
    const optionTranslations = [];
    const list = el("div", "options");
    const feedback = el("div");
    const buttons = [];

    options.forEach((text) => {
      const btn = el("button", "opt", text);
      btn.type = "button";
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const ok = text === ex.a;
        if (ok) session.score++;
        Progress.recordAnswer(session.index, session.step, ok, text);
        if (ex.type === "gap") questionText.textContent = ex.q.replace("___", ex.a);
        if (questionTr) revealTranslation(questionTr, questionTools);
        optionTranslations.forEach(([node]) => { node.hidden = false; });
        buttons.forEach((b) => {
          b.disabled = true;
          if (b.textContent === ex.a) b.classList.add("correct");
        });
        if (!ok) btn.classList.add("wrong");
        feedback.className = "feedback " + (ok ? "ok" : "bad");
        const prefix = ok ? "Правильно. " : "Неправильно. Правильно: «" + ex.a + "». ";
        const lines = String(ex.e || "").split("\n").filter(Boolean);
        feedback.replaceChildren(
          ...(lines.length ? lines : [""]).map((line, idx) =>
            el(
              "p",
              idx > 0 && /^(УКР\s*\/\s*ENG|Порівняння)/i.test(line) ? "compare-note" : null,
              (idx === 0 ? prefix : "") + line
            )
          )
        );
        const last = session.step === lesson.ex.length - 1;
        const next = el("button", "btn", last ? "Показати результат" : "Далі");
        next.type = "button";
        next.addEventListener("click", () => {
          if (last) return renderResult();
          session.step++;
          renderExercise();
        });
        const actions = el("div", "actions");
        actions.append(next);
        panel.append(actions);
        next.focus();
      });
      buttons.push(btn);
      const row = el("div", "opt-row");
      row.append(btn, tools(() => text, () => [text]));
      const block = el("div", "opt-block");
      block.append(row);
      if (optionTr[text]) {
        // Переклад варіантів видно лише після відповіді, бо він показує, що в хибних варіантах не так.
        const trNode = translationEl(optionTr[text]);
        block.append(trNode);
        optionTranslations.push([trNode]);
      }
      list.append(block);
    });

    panel.append(list, feedback);
    show(
      el("div", "kind", lesson.title + " · " + (session.step + 1) + " з " + lesson.ex.length),
      bar,
      panel
    );
  }

  function renderResult() {
    const { index, score } = session;
    const lesson = LESSONS[index];
    Progress.recordLesson(index, score);

    const panel = el("div", "panel");
    panel.append(
      el("div", "kind", "Результат"),
      el("div", "big", score + " з " + lesson.ex.length),
      el("p", null, score === lesson.ex.length ? "Усі відповіді правильні." : "Повторіть урок, щоб закріпити правило.")
    );
    const again = el("button", "btn", "Повторити урок");
    again.type = "button";
    again.addEventListener("click", () => startLesson(index));
    const list = el("button", "btn secondary", "До списку тем");
    list.type = "button";
    list.addEventListener("click", renderCatalog);
    const actions = el("div", "actions");
    actions.append(again, list);
    if (index < LESSONS.length - 1) {
      const next = el("button", "btn secondary", "Наступний урок");
      next.type = "button";
      next.addEventListener("click", () => renderIntro(index + 1));
      actions.append(next);
    }
    panel.append(actions);
    show(el("h1", null, lesson.title), panel);
  }

  document.getElementById("home-link").addEventListener("click", (event) => {
    event.preventDefault();
    renderCatalog();
  });

  // Зміна з іншого пристрою оновлює каталог, якщо він відкритий.
  Progress.onChange((local) => {
    if (!local && view === "catalog") renderCatalog();
  });

  renderCatalog();
})();
