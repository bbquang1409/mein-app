// Mein App · Shared Google Sign-In & Cloud Firestore Sync (Methodik + C1)
// Dùng trực tiếp Firebase Modular SDK qua CDN, không cần build step.
// Tự động fallback an toàn sang chế độ offline (localStorage) khi không có mạng hoặc mở qua file://.
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.3.1/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut as fbSignOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.3.1/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc
} from "https://www.gstatic.com/firebasejs/11.3.1/firebase-firestore.js";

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
let syncStatus = isSupportedOrigin ? "idle" : "local-only"; // idle | syncing | synced | offline | error | local-only
let syncMessage = isSupportedOrigin ? "" : "Mở qua GitHub Pages để bật đồng bộ Google";
const listeners = new Set();
const timers = {};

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

    getRedirectResult(auth).catch(() => {});

    onAuthStateChanged(auth, user => {
      currentUser = user || null;
      if (user) {
        syncStatus = "synced";
        syncMessage = `Đã đăng nhập · ${user.email}`;
      } else {
        syncStatus = "idle";
        syncMessage = "";
      }
      emit();
    });
  } catch (err) {
    syncStatus = "error";
    syncMessage = "Không khởi tạo được đồng bộ đám mây.";
    emit();
  }
}

async function signIn() {
  if (!isSupportedOrigin || !auth || !provider) {
    alert("Đồng bộ Google chỉ hoạt động khi mở qua web (GitHub Pages hoặc localhost). Hiện tại app vẫn lưu bình thường trên trình duyệt này.");
    return null;
  }
  try {
    syncStatus = "syncing";
    syncMessage = "Đang đăng nhập Google…";
    emit();
    const res = await signInWithPopup(auth, provider);
    return res.user;
  } catch (err) {
    if (err?.code === "auth/popup-blocked" || err?.code === "auth/operation-not-supported-in-this-environment") {
      await signInWithRedirect(auth, provider);
      return null;
    }
    syncStatus = "error";
    syncMessage = err?.code === "auth/popup-closed-by-user"
      ? "Đã hủy đăng nhập."
      : "Đăng nhập thất bại (" + (err?.code || "lỗi mạng") + ").";
    emit();
    return null;
  }
}

async function signOut() {
  if (!auth) return;
  try {
    await fbSignOut(auth);
  } catch {}
}

async function pull(namespace) {
  if (!currentUser || !db) return null;
  try {
    syncStatus = "syncing";
    syncMessage = "Đang tải tiến độ từ Google Cloud…";
    emit();
    const ref = doc(db, "users", currentUser.uid, "apps", namespace);
    const snap = await getDoc(ref);
    syncStatus = "synced";
    syncMessage = "Đã đồng bộ với Google Cloud";
    emit();
    return snap.exists() ? snap.data() : null;
  } catch (err) {
    syncStatus = navigator.onLine ? "error" : "offline";
    syncMessage = navigator.onLine ? "Không tải được dữ liệu cloud." : "Đang ngoại tuyến · Lưu cục bộ.";
    emit();
    return null;
  }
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
    syncMessage = navigator.onLine ? "Lỗi ghi cloud · Đã lưu cục bộ." : "Ngoại tuyến · Đã lưu cục bộ.";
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
