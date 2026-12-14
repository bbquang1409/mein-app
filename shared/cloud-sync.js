// Mein App · Shared Google Sign-In & Cloud Firestore Sync (Methodik + C1)
// Dùng Firebase Modular SDK v10.14.1 (ổn định trên Chrome, Safari iOS/iPadOS và Edge).
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  browserLocalPersistence,
  setPersistence,
  signInWithPopup,
  signOut as fbSignOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDNbheiHAPiMfw0NSlamt8wlu0PgPRZhQo",
  authDomain: "mein-app-quang.firebaseapp.com",
  projectId: "mein-app-quang",
  storageBucket: "mein-app-quang.firebasestorage.app",
  messagingSenderId: "215855240355",
  appId: "1:215855240355:web:90ccbd1a6f6796b6005b16",
  measurementId: "G-8V1SEDSLFT"
};

const isSupportedOrigin = location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";

let app = null, auth = null, db = null, provider = null;
let currentUser = null;
let syncStatus = isSupportedOrigin ? "idle" : "local-only";
let syncMessage = isSupportedOrigin ? "" : "Mở qua GitHub Pages để bật đồng bộ Google";
const listeners = new Set();
const timers = {};
let signingIn = false;

function emit() {
  const payload = { user: currentUser, status: syncStatus, message: syncMessage, supported: isSupportedOrigin };
  listeners.forEach(fn => { try { fn(payload); } catch {} });
}

if (isSupportedOrigin) {
  try {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
    provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });

    setPersistence(auth, browserLocalPersistence).catch(() => {});

    onAuthStateChanged(auth, user => {
      currentUser = user || null;
      signingIn = false;
      if (user) {
        syncStatus = "synced";
        syncMessage = `Đã đăng nhập · ${user.email}`;
      } else if (syncStatus !== "error") {
        syncStatus = "idle";
        syncMessage = "";
      }
      emit();
    });
  } catch (err) {
    syncStatus = "error";
    syncMessage = "Lỗi khởi tạo Firebase: " + (err?.message || err);
    emit();
  }
}

async function signIn() {
  if (!isSupportedOrigin || !auth || !provider) {
    alert("Đồng bộ Google chỉ hoạt động khi mở qua web (GitHub Pages hoặc localhost).");
    return null;
  }
  if (signingIn) {
    // Cho phép thử lại nếu lần trước bị kẹt
    signingIn = false;
  }
  signingIn = true;
  syncStatus = "syncing";
  syncMessage = "Đang mở cửa sổ đăng nhập Google… (kiểm tra nếu trình duyệt chặn popup)";
  emit();

  // Tránh treo vĩnh viễn nếu popup bị chặn ngầm
  const guard = setTimeout(() => {
    if (signingIn && !currentUser) {
      signingIn = false;
      syncStatus = "error";
      syncMessage = "Cửa sổ đăng nhập Google không phản hồi. Hãy cho phép Popup cho trang này rồi bấm thử lại.";
      emit();
    }
  }, 25000);

  try {
    const res = await signInWithPopup(auth, provider);
    clearTimeout(guard);
    signingIn = false;
    currentUser = res.user;
    syncStatus = "synced";
    syncMessage = `Đã đăng nhập · ${res.user.email}`;
    emit();
    return res.user;
  } catch (err) {
    clearTimeout(guard);
    signingIn = false;
    syncStatus = "error";
    const code = err?.code || "unknown";
    if (code === "auth/popup-closed-by-user") {
      syncMessage = "Quang vừa đóng cửa sổ đăng nhập Google. Bấm lại khi sẵn sàng.";
    } else if (code === "auth/popup-blocked") {
      syncMessage = "Trình duyệt đang chặn cửa sổ bật lên (Popup). Hãy bấm biểu tượng chặn popup trên thanh địa chỉ để cho phép.";
    } else if (code === "auth/unauthorized-domain") {
      syncMessage = "Tên miền chưa được cấp phép trong Firebase Authorized domains (" + location.hostname + ").";
    } else {
      syncMessage = "Lỗi đăng nhập (" + code + "): " + (err?.message || "");
    }
    emit();
    return null;
  }
}

async function signOut() {
  if (!auth) return;
  try {
    await fbSignOut(auth);
    currentUser = null;
    syncStatus = "idle";
    syncMessage = "Đã đăng xuất.";
    emit();
  } catch {}
}

const inFlightPulls = {};
async function pull(namespace) {
  if (!currentUser || !db) return null;
  if (inFlightPulls[namespace]) return inFlightPulls[namespace];
  inFlightPulls[namespace] = (async () => {
    try {
      const ref = doc(db, "users", currentUser.uid, "apps", namespace);
      const snap = await getDoc(ref);
      syncStatus = "synced";
      syncMessage = "Đã đồng bộ với Google Cloud";
      emit();
      return snap.exists() ? snap.data() : null;
    } catch (err) {
      syncStatus = navigator.onLine ? "error" : "offline";
      syncMessage = navigator.onLine ? "Lỗi đọc Firestore (" + (err?.code || "lỗi") + ")." : "Đang ngoại tuyến · Lưu cục bộ.";
      emit();
      return null;
    } finally {
      delete inFlightPulls[namespace];
    }
  })();
  return inFlightPulls[namespace];
}

async function pushNow(namespace, payload) {
  if (!currentUser || !db) return false;
  try {
    syncStatus = "syncing";
    syncMessage = "Đang đồng bộ lên Google Cloud…";
    emit();
    const ref = doc(db, "users", currentUser.uid, "apps", namespace);
    await setDoc(ref, {
      ...payload,
      updatedAt: Date.now()
    }, { merge: true });
    syncStatus = "synced";
    syncMessage = "Đã đồng bộ lúc " + new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
    emit();
    return true;
  } catch (err) {
    syncStatus = navigator.onLine ? "error" : "offline";
    syncMessage = navigator.onLine ? "Lỗi ghi Firestore (" + (err?.code || "lỗi") + ")." : "Ngoại tuyến · Đã lưu cục bộ.";
    emit();
    return false;
  }
}

function pushDebounced(namespace, payload, delayMs = 1200) {
  if (!currentUser || !db) return;
  clearTimeout(timers[namespace]);
  timers[namespace] = setTimeout(() => { pushNow(namespace, payload); }, delayMs);
}

window.MEIN_CLOUD = {
  signIn,
  signOut,
  pull,
  pushNow,
  pushDebounced,
  getState: () => ({ user: currentUser, status: syncStatus, message: syncMessage, supported: isSupportedOrigin }),
  onState: fn => {
    listeners.add(fn);
    fn({ user: currentUser, status: syncStatus, message: syncMessage, supported: isSupportedOrigin });
    return () => listeners.delete(fn);
  }
};

window.dispatchEvent(new CustomEvent("mein-cloud-ready"));
