// Синхронізація прогресу з Firebase (Google-вхід і Firestore).
// Firebase підключається з CDN. Конфіг веб-застосунку публічний за задумом.
// Дані захищають правила Firestore (див. firestore.rules).
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  getFirestore,
  doc,
  onSnapshot,
  runTransaction,
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

// Вставте сюди конфіг із Firebase Console (Project settings -> Your apps -> Web).
const firebaseConfig = {
  apiKey: "AIzaSyBvz1xQK4xU0ErzuHLQ5LBBlLTm2vpBMco",
  authDomain: "sp-grammar.firebaseapp.com",
  projectId: "sp-grammar",
  storageBucket: "sp-grammar.firebasestorage.app",
  messagingSenderId: "740126700254",
  appId: "1:740126700254:web:9ada97eb53776fe2ce884f",
};

const box = document.getElementById("sync-box");
const progress = window.Progress;
const configured = !Object.values(firebaseConfig).some((v) => String(v).includes("REPLACE_ME"));

if (box && progress && configured) {
  start();
}

function start() {
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);

  const status = document.createElement("span");
  status.className = "sync-status";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "sync-btn";
  box.replaceChildren(status, button);

  let unsubSnapshot = null;
  let unsubLocal = null;
  let timer = null;
  let ref = null;

  const setStatus = (text) => { status.textContent = text; };

  // Читає хмарні дані, зливає з локальними й записує результат в одній транзакції.
  async function push() {
    if (!ref) return;
    setStatus("Синхронізація…");
    try {
      await runTransaction(db, async (tx) => {
        const snap = await tx.get(ref);
        const remote = snap.exists() ? snap.data() : null;
        if (remote) {
          progress.merge({
            best: remote.best,
            answers: remote.answers,
            xpDays: remote.xpDays,
            vocabWords: remote.vocabWords,
            reviewDayKey: remote.reviewDayKey,
            reviewDayCount: remote.reviewDayCount,
            updatedAt: remote.updatedAt,
          });
        }
        const local = progress.snapshot();
        tx.set(ref, {
          best: local.best,
          answers: local.answers,
          xpDays: local.xpDays || {},
          vocabWords: local.vocabWords || {},
          reviewDayKey: local.reviewDayKey,
          reviewDayCount: local.reviewDayCount,
          updatedAt: local.updatedAt,
        });
      });
      setStatus("Синхронізовано");
    } catch (err) {
      setStatus("Не вдалося синхронізувати");
    }
  }

  function schedulePush() {
    clearTimeout(timer);
    timer = setTimeout(push, 800);
  }

  function attach(user) {
    ref = doc(db, "users", user.uid);
    let first = true;
    // Зміни з іншого пристрою зливаються з локальними даними.
    unsubSnapshot = onSnapshot(
      ref,
      (snap) => {
        if (snap.metadata.hasPendingWrites) return;
        const remote = snap.exists() ? snap.data() : null;
        if (remote) {
          progress.merge({
            best: remote.best,
            answers: remote.answers,
            xpDays: remote.xpDays,
            vocabWords: remote.vocabWords,
            reviewDayKey: remote.reviewDayKey,
            reviewDayCount: remote.reviewDayCount,
            updatedAt: remote.updatedAt,
          });
        }
        // Перший знімок: відправляємо локальні дані, яких ще немає в хмарі.
        if (first) {
          first = false;
          push();
        }
      },
      () => setStatus("Немає доступу до хмари")
    );
    // Зміни з цього пристрою відправляються з затримкою.
    unsubLocal = progress.onChange((local) => { if (local) schedulePush(); });
  }

  function detach() {
    clearTimeout(timer);
    if (unsubSnapshot) unsubSnapshot();
    if (unsubLocal) unsubLocal();
    unsubSnapshot = unsubLocal = ref = null;
  }

  button.addEventListener("click", async () => {
    if (auth.currentUser) {
      await signOut(auth);
    } else {
      try {
        await signInWithPopup(auth, new GoogleAuthProvider());
      } catch (err) {
        setStatus("Вхід скасовано");
      }
    }
  });

  onAuthStateChanged(auth, (user) => {
    detach();
    if (user) {
      button.textContent = "Вийти";
      window.Hotkeys.bind(button, "alt+s", "вийти");
      button.title = user.displayName || user.email || "";
      setStatus("Синхронізація…");
      attach(user);
    } else {
      button.textContent = "Увійти для синхронізації";
      window.Hotkeys.bind(button, "alt+s", "увійти");
      button.title = "";
      setStatus("");
    }
  });
}
