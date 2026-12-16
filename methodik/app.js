// Mein App · Methodik v4 (Approved UI: 15px default, 3 bottom tabs, 3-step Focus Mode)
const WEEKS = window.METHODIK_WEEKS;
const DAYS = window.METHODIK_DAYS;
const REFS = window.METHODIK_REFS;
const QUIZ = window.METHODIK_QUIZ;
const KOFFER = window.METHODIK_KOFFER;
const TRACKS = window.METHODIK_TRACKS;
const PILOTS = window.METHODIK_PILOTS || {};
const TOTAL_DAYS = WEEKS.length * 7; // 126

const $ = id => document.getElementById(id);
const STORAGE_KEY = 'methodik-quang-v3'; // Giữ nguyên key để tương thích tiến độ cũ & Firestore
const THEME_KEY = 'methodik-theme-v3';
const FONT_KEY = 'methodik-font-v4';
const esc = s => String(s ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const pad = x => String(x).padStart(2, '0');
function sanitizeLogs(obj) {
  const out = {};
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return out;
  for (const [k, v] of Object.entries(obj)) {
    const idx = Number(k);
    if (Number.isInteger(idx) && idx >= 0 && idx < TOTAL_DAYS && v && typeof v === 'object') out[idx] = v;
  }
  return out;
}

let db = { i: 0, logs: {}, lehr: {}, updatedAt: 0 };
let tab = 'home';       // home | listen | library | lesson
let libSub = 'path';    // path | koffer | settings
let step = 0;           // 0 | 1 | 2 (3 bước trong 1 buổi học)
let path = 0;           // 0 | 1 (đối chiếu 2 trạng thái)
let fontSize = 15;

// Cloud sync state
let cloudState = { user: null, status: 'idle', message: '', supported: true };
let cloudPullDoneForUid = null;
let isApplyingRemote = false;

// Audio / Sleep state
let audioWeek = 0, audioRate = 0.88, autoNext = true, sleepMinutes = 0, sleepEndAt = 0;
let speakingSeg = -1, isSpeaking = false, mp3Src = '', ttsSeq = 0;

// Load saved progress
try {
  const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('methodik-quang-v2') || localStorage.getItem('methodik-quang-v1');
  if (raw) {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      db = {
        i: Number.isInteger(parsed.i) && parsed.i >= 0 && parsed.i < TOTAL_DAYS ? parsed.i : 0,
        logs: sanitizeLogs(parsed.logs),
        lehr: parsed.lehr && typeof parsed.lehr === 'object' && !Array.isArray(parsed.lehr) ? parsed.lehr : {},
        updatedAt: Number(parsed.updatedAt) || 0
      };
    }
  }
} catch {}

// Theme & Font size (mặc định 15px theo đúng lựa chọn của Quang)
function applyTheme(t) {
  document.documentElement.dataset.theme = t === 'night' ? 'night' : 'day';
  try { localStorage.setItem(THEME_KEY, t); } catch {}
}
function toggleTheme() {
  applyTheme(document.documentElement.dataset.theme === 'night' ? 'day' : 'night');
  const p = $('mpPlayer');
  if (tab === 'listen' && p && !p.paused) {
    const btn = $('themeListenBtn');
    if (btn) btn.textContent = document.documentElement.dataset.theme === 'night' ? '☀' : '☾';
    return;
  }
  render();
}
function applyFont(px) {
  fontSize = [15, 17, 19].includes(Number(px)) ? Number(px) : 15;
  const r = document.documentElement.style;
  r.setProperty('--fs-body', fontSize + 'px');
  r.setProperty('--fs-title', (fontSize + 5) + 'px');
  r.setProperty('--fs-sub', (fontSize + 1.5) + 'px');
  r.setProperty('--fs-meta', Math.max(13.5, fontSize - 1.5) + 'px');
  try { localStorage.setItem(FONT_KEY, String(fontSize)); } catch {}
}
function setFontSize(px) { applyFont(px); render(); }
try {
  if (localStorage.getItem(THEME_KEY) === 'night') applyTheme('night');
  applyFont(localStorage.getItem(FONT_KEY) || 15);
} catch { applyFont(15); }

const log = (idx = db.i) => (db.logs[idx] ??= { stage: 0, sec: 1800 });

function save(skipCloud = false) {
  if (!isApplyingRemote) db.updatedAt = Date.now();
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(db)); } catch {}
  if (!skipCloud && !isApplyingRemote && window.MEIN_CLOUD?.getState().user) {
    window.MEIN_CLOUD.pushDebounced('methodik', db);
  }
}

// Cloud merge & sync
function mergeDayLog(a, b) {
  if (!a) return b;
  if (!b) return a;
  const m = { ...a, ...b };
  if (a.done && !b.done) m.done = a.done;
  if (a.ev || b.ev) m.ev = { ...(a.ev || {}), ...(b.ev || {}) };
  if (a.p || b.p) m.p = { ...(a.p || {}), ...(b.p || {}) };
  if (a.answers && !b.answers) m.answers = a.answers;
  return m;
}
function mergeCloudData(remote) {
  if (!remote || typeof remote !== 'object') return;
  isApplyingRemote = true;
  const mergedLogs = { ...(db.logs || {}) };
  for (const [k, v] of Object.entries(remote.logs || {})) mergedLogs[k] = mergeDayLog(mergedLogs[k], v);
  const remoteNewer = (Number(remote.updatedAt) || 0) >= (Number(db.updatedAt) || 0);
  db = {
    i: remoteNewer && Number.isInteger(remote.i) && remote.i >= 0 && remote.i < TOTAL_DAYS ? remote.i : db.i,
    logs: mergedLogs,
    lehr: remoteNewer && remote.lehr && Object.keys(remote.lehr).length ? { ...(db.lehr || {}), ...remote.lehr } : { ...(remote.lehr || {}), ...(db.lehr || {}) },
    updatedAt: Math.max(Number(db.updatedAt) || 0, Number(remote.updatedAt) || 0)
  };
  save(true);
  isApplyingRemote = false;
  render();
}
async function handleCloudAction() {
  if (!window.MEIN_CLOUD) return;
  if (cloudState.user) {
    tab = 'library'; libSub = 'settings'; render();
  } else {
    await window.MEIN_CLOUD.signIn();
  }
}
async function syncCloudNow() {
  if (!window.MEIN_CLOUD || !cloudState.user) return;
  const remote = await window.MEIN_CLOUD.pull('methodik');
  if (remote) mergeCloudData(remote);
  await window.MEIN_CLOUD.pushNow('methodik', db);
  render();
}
function bindCloud() {
  if (!window.MEIN_CLOUD) return;
  window.MEIN_CLOUD.onState(async st => {
    cloudState = st;
    if (st.user && cloudPullDoneForUid !== st.user.uid) {
      cloudPullDoneForUid = st.user.uid;
      const remote = await window.MEIN_CLOUD.pull('methodik');
      if (remote) mergeCloudData(remote);
      else if (Object.keys(db.logs || {}).length > 0) await window.MEIN_CLOUD.pushNow('methodik', db);
    }
    if (!st.user) cloudPullDoneForUid = null;
    // Do NOT destroy active MP3 playback or steal focus while typing in Lehrskizze
    const activeEl = document.activeElement;
    const isTyping = activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA');
    const mp = $('mpPlayer');
    const isPlayingMp3 = mp && !mp.paused;
    if (isTyping || isPlayingMp3) {
      const pill = $('cloudPill');
      if (pill) pill.textContent = st.user ? `☁ ${st.user.displayName ? st.user.displayName.split(' ').slice(-1)[0] : 'Google'} ✓` : '☁ Đồng bộ';
      return;
    }
    render();
  });
}
window.addEventListener('mein-cloud-ready', bindCloud);
if (window.MEIN_CLOUD) bindCloud();

// Navigation
function openLesson(idx) {
  db.i = idx;
  step = 0;
  path = 0;
  audioWeek = Math.floor(idx / 7);
  tab = 'lesson';
  save(true);
  render();
  scrollTo(0, 0);
}
function openListen(wIdx) {
  audioWeek = wIdx;
  tab = 'listen';
  render();
  scrollTo(0, 0);
}
function goTab(t) {
  tab = t;
  if (t === 'listen') audioWeek = Math.floor(db.i / 7);
  render();
  scrollTo(0, 0);
}
function goStep(s) {
  step = Math.max(0, Math.min(2, s));
  render();
  scrollTo(0, 0);
}
function finishLesson() {
  const curIdx = db.i;
  const wk = WEEKS[Math.floor(curIdx / 7)];
  const l = log();
  l.done = l.done || new Date().toLocaleDateString('vi-VN');
  if (window.AN_COACH && wk) {
    const sc = PILOTS[curIdx] ? 3 : qScore(curIdx, l);
    window.AN_COACH.recordResult({
      key: 'meth:' + curIdx,
      app: 'methodik',
      title: `Einheit ${pad(curIdx + 1)} · ${wk.title}`,
      sub: wk.dll,
      href: `methodik/index.html?day=${curIdx}`,
      score: sc,
      total: 3
    });
  }
  save();
  const next = Array.from({ length: TOTAL_DAYS }, (_, k) => (db.i + 1 + k) % TOTAL_DAYS).find(k => !db.logs[k]?.done);
  if (next != null) db.i = next;
  tab = 'home';
  save();
  render();
}
function resetCurrentDay() {
  if (!confirm('Đặt lại câu trả lời và trạng thái buổi này?')) return;
  const l = log();
  for (const k of ['answers', 'answer', 'p', 'ev', 'done', 'savedMerk']) delete l[k];
  step = 0;
  save();
  render();
}

// Quiz helpers (cho 122 buổi còn lại)
function qIndices(i) { const b = i - (i % 7); return [i, b + (i + 3) % 7, b + (i + 5) % 7]; }
function qPos(j) { return ((j + 11) * 7919 % 103) % 2; }
function pickQuiz(m, v) {
  const l = log();
  l.answers ??= {};
  const isFirst = !l.answers[m];
  const x = (l.answers[m] ??= { first: v });
  x.last = v;
  const qIdx = qIndices(db.i)[m];
  if (isFirst && v !== qPos(qIdx) && window.AN_COACH && QUIZ[qIdx]) {
    const q = QUIZ[qIdx];
    window.AN_COACH.recordMistake({
      app: 'methodik',
      topicId: 'day-' + db.i,
      topicTitle: `Einheit ${pad(db.i + 1)} · ${WEEKS[Math.floor(db.i / 7)].title}`,
      href: `methodik/index.html?day=${db.i}`,
      q: q[0],
      correct: q[1],
      hint: q[3]
    });
  }
  if (qIndices(db.i).every((j, k) => l.answers?.[k]?.last === qPos(j))) {
    l.ev ??= {};
    l.ev.recognized = true;
  }
  save(); render();
}
function qScore(i, l) { return qIndices(i).filter((j, m) => l.answers?.[m]?.first === qPos(j)).length; }

// Pilot state helpers
function pilotSet(k, v) {
  const l = log();
  l.p ??= {};
  l.p[k] = v;
  save(); render();
}
function toggleEv(k) {
  const l = log();
  l.ev ??= {};
  l.ev[k] = !l.ev[k];
  save(); render();
}
function pilotCls(idx, g) {
  const l = log();
  l.p ??= {};
  l.p.cls ??= {};
  l.p.cls[idx] = g;
  l.p.clsChecked = false;
  save(); render();
}
function pilotCheckCls() {
  const l = log();
  l.p ??= {};
  l.p.clsChecked = true;
  l.ev ??= {};
  l.ev.recognized = true;
  save(); render();
}
function pilotSlotPick(si, txt) {
  const l = log();
  l.p ??= {};
  l.p.slots ??= {};
  l.p.slots[si] = txt;
  l.p.slotsChecked = false;
  save(); render();
}
function pilotCheckSlots() {
  const l = log();
  l.p ??= {};
  l.p.slotsChecked = true;
  l.ev ??= {};
  l.ev.rehearsed = true;
  save(); render();
}
function pilotPf(id, st) {
  const l = log();
  l.p ??= {};
  l.p.pf ??= {};
  l.p.pf[id] = st;
  save(); render();
}
function loadSamplePlan() {
  const sp = PILOTS[125]?.samplePlan;
  if (!sp) return;
  db.lehr = {
    topic: sp.topic, level: 'A1 · 90 phút', goal: sp.goal,
    t0: '10′', l0: 'Đưa ảnh lịch gạch thứ Hai', s0: 'Đoán chủ đề gọi điện', m0: 'Plenum',
    t1: '20′', l1: 'Nghe mẫu 2 lượt', s1: 'Rút ra 3 cụm Termin', m1: 'EA → PA',
    t2: '15′', l2: 'Bài điền 8 câu (cắt khi còn 60′)', s2: 'Luyện Hilfekarte', m2: 'PA',
    t3: '20′', l3: 'Phát phiếu lịch A/B', s3: 'Đóng vai gọi điện chốt ngày mới', m3: 'Information Gap',
    t4: '10′', l4: 'Gợi tự sửa 2 lỗi chung', s4: 'Hẹn ôn sau 3 buổi', m4: 'Plenum'
  };
  save(); render();
}

// SVG công viên 1 quỹ đạo duy nhất mỗi lần (Buổi 01)
function parkSvg(mode) {
  const inside = mode === 0;
  const line = inside
    ? 'M185 148 C132 76 368 62 384 134 S232 204 185 148'
    : 'M24 198 Q112 198 156 154 T312 116';
  const s = inside ? [185, 148] : [24, 198];
  const e = inside ? [185, 148] : [312, 116];
  return `<svg viewBox="0 0 480 220" role="img" aria-label="${inside ? 'Đường chạy vòng bên trong công viên' : 'Đường chạy từ ngoài qua cổng vào công viên'}" style="width:100%;border-radius:12px;display:block;background:#edf3fc;border:1px solid var(--border)">
    <rect width="480" height="220" fill="#edf3fc"/>
    <ellipse cx="276" cy="124" rx="170" ry="78" fill="#dce8f8" stroke="#294e91" stroke-width="4" stroke-dasharray="10 6"/>
    <rect x="98" y="126" width="18" height="34" fill="#edf3fc"/>
    <circle cx="107" cy="126" r="5" fill="#294e91"/><circle cx="107" cy="160" r="5" fill="#294e91"/>
    <path d="${line}" stroke="#ffffff" stroke-width="11" fill="none" stroke-linecap="round"/>
    <path d="${line}" stroke="#f59e0b" stroke-width="5" stroke-dasharray="10 8" fill="none" stroke-linecap="round"/>
    <circle cx="${s[0]}" cy="${s[1]}" r="8" fill="#294e91" stroke="#ffffff" stroke-width="3"/>
    <circle cx="${e[0]}" cy="${e[1]}" r="9" fill="#f59e0b" stroke="#ffffff" stroke-width="3"/>
  </svg>`;
}

// Audio / Sleep Player
function updateListenChipsInPlace() {
  document.querySelectorAll('[data-sleep]').forEach(b => b.classList.toggle('on', Number(b.dataset.sleep) === sleepMinutes));
  document.querySelectorAll('[data-rate]').forEach(b => b.classList.toggle('on', Number(b.dataset.rate) === audioRate));
}
function setSleepTimer(m) {
  sleepMinutes = Number(m);
  sleepEndAt = sleepMinutes > 0 ? Date.now() + sleepMinutes * 60000 : 0;
  const p = $('mpPlayer');
  if (tab === 'listen' && p && !p.paused) { updateListenChipsInPlace(); return; }
  render();
}
function setAudioRate(r) {
  audioRate = Number(r);
  const p = $('mpPlayer');
  if (p) p.playbackRate = audioRate;
  if (tab === 'listen' && p && !p.paused) { updateListenChipsInPlace(); return; }
  render();
}
function stopRead() {
  ttsSeq++;
  isSpeaking = false; speakingSeg = -1;
  window.speechSynthesis?.cancel();
  if ($('soundMsg')) $('soundMsg').textContent = 'Đã dừng phát.';
  document.querySelectorAll('.script-seg').forEach(el => el.classList.remove('speaking'));
}
function readVoice(w = audioWeek) {
  stopRead();
  const mySeq = ttsSeq;
  const p = $('mpPlayer'); if (p) p.pause();
  const api = window.speechSynthesis;
  const voices = api?.getVoices() || [];
  const pick = lang => voices.find(v => v.lang.toLowerCase().startsWith(lang));
  const vVi = pick('vi'), vDe = pick('de');
  if (!vVi || !vDe) {
    if ($('soundMsg')) $('soundMsg').textContent = 'Thiết bị thiếu giọng Việt/Đức. Hãy mở bằng Edge hoặc dùng tệp Methodik-VI-DE.mp3.';
    return;
  }
  audioWeek = w;
  isSpeaking = true;
  // Chỉ ghi nhận bằng chứng "Đã nghe" cho buổi đầu của tuần, không tự đánh dấu hoàn thành
  const l = log(w * 7);
  l.ev ??= {}; l.ev.heard = true; save();
  render();

  const segs = TRACKS[w] || [];
  let idx = 0;
  const next = () => {
    if (!isSpeaking || mySeq !== ttsSeq) return;
    if (idx >= segs.length) {
      speakingSeg = -1;
      if (autoNext && audioWeek + 1 < WEEKS.length && sleepMinutes !== -1) {
        audioWeek++;
        render();
        setTimeout(() => { if (mySeq === ttsSeq) readVoice(audioWeek); }, 1200);
      } else {
        isSpeaking = false;
        render();
      }
      return;
    }
    speakingSeg = idx;
    document.querySelectorAll('.script-seg').forEach((el, j) => el.classList.toggle('speaking', j === idx));
    const [lang, text] = segs[idx];
    const u = new SpeechSynthesisUtterance(text);
    u.voice = lang === 'de' ? vDe : vVi;
    u.lang = u.voice.lang;
    u.rate = lang === 'de' ? Math.max(0.75, audioRate - 0.05) : audioRate;
    u.onend = () => { if (mySeq !== ttsSeq) return; idx++; setTimeout(next, lang === 'de' ? 900 : 450); };
    u.onerror = () => { if (mySeq !== ttsSeq) return; isSpeaking = false; render(); };
    api.speak(u);
  };
  next();
}
function playMp3(w = audioWeek) {
  stopRead();
  const p = $('mpPlayer'); if (!p) return;
  if (!p.getAttribute('src')) p.src = mp3Src || 'Methodik-VI-DE.mp3';
  p.playbackRate = audioRate;
  const cue = window.cues?.[w];
  if (cue != null) p.currentTime = cue;
  p.play().then(() => {
    const l = log(w * 7); l.ev ??= {}; l.ev.heard = true; save();
    if ($('soundMsg')) $('soundMsg').textContent = `Đang phát MP3 · Tuần ${pad(w + 1)}`;
  }).catch(() => {
    if ($('soundMsg')) $('soundMsg').textContent = 'Chưa thấy tệp Methodik-VI-DE.mp3. Chạy Tao-MP3.cmd hoặc chọn tệp MP3 bên dưới.';
  });
}
function loadMp3(el) {
  if (!el.files?.[0]) return;
  if (mp3Src) URL.revokeObjectURL(mp3Src);
  mp3Src = URL.createObjectURL(el.files[0]);
  render();
}
setInterval(() => {
  if (sleepEndAt > 0 && Date.now() >= sleepEndAt) {
    sleepEndAt = 0;
    sleepMinutes = 0;
    stopRead();
    const p = $('mpPlayer'); if (p) p.pause();
    if (tab === 'listen') render();
  }
}, 2000);
window.speechSynthesis?.getVoices();

// Lehrskizze & Backup
function setLehr(k, v) { db.lehr ??= {}; db.lehr[k] = v; save(); }
function downloadText(name, text, mime) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: mime }));
  a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
function exportLehrMd() {
  const L = db.lehr || {};
  const ph = [['Einstieg', '10′'], ['Erarbeitung', '20′'], ['Übung', '25′'], ['Transfer', '20′'], ['Sicherung', '10′']];
  let md = `# Lehrskizze · ${L.topic || 'Chủ đề'}\n- Trình độ: ${L.level || 'A2'}\n- Mục tiêu: ${L.goal || '…'}\n\n| Pha | Phút | GV | HV | Sozialform |\n|---|---|---|---|---|\n`;
  ph.forEach(([n, t], k) => { md += `| ${n} | ${L['t' + k] || t} | ${L['l' + k] || ''} | ${L['s' + k] || ''} | ${L['m' + k] || ''} |\n`; });
  downloadText('Lehrskizze.md', md, 'text/markdown');
}
function entries() {
  return Object.entries(db.logs).filter(([k, l]) => {
    const idx = Number(k);
    return Number.isInteger(idx) && idx >= 0 && idx < TOTAL_DAYS && l && (l.done || l.ev || l.p || l.answers || l.work);
  });
}
function exportBackup(isJson) {
  if (isJson) {
    downloadText('Methodik-Quang-v4.json', JSON.stringify(db), 'application/json');
    return;
  }
  const md = '# Sổ tay Methodik · Quang\n\n' + entries().map(([j, x]) => {
    const idx = +j, wk = WEEKS[Math.floor(idx / 7)], dy = DAYS[idx % 7], ev = x.ev || {};
    if (!wk || !dy) return '';
    const evs = [ev.heard && 'Đã nghe', ev.recognized && 'Đã nhận diện', ev.rehearsed && 'Đã diễn tập', ev.classroom && 'Đã thử trên lớp'].filter(Boolean);
    return `## Buổi ${pad(idx + 1)} · ${wk.title} (${dy[0]})\n- Trạng thái: ${x.done || 'Đang học'}${evs.length ? ' · ' + evs.join(', ') : ''}\n${x.work ? '\n' + x.work : ''}`;
  }).filter(Boolean).join('\n\n');
  downloadText('Methodik-Quang.md', md, 'text/markdown');
}
async function restoreBackup(el) {
  if (!el.files?.[0]) return;
  try {
    const o = JSON.parse(await el.files[0].text());
    if (!Number.isInteger(o.i) || o.i < 0 || o.i >= TOTAL_DAYS || !o.logs || typeof o.logs !== 'object' || Array.isArray(o.logs)) throw Error();
    if (confirm('Thay tiến độ hiện tại bằng bản sao đã chọn?')) {
      db = { i: o.i, logs: sanitizeLogs(o.logs), lehr: o.lehr && typeof o.lehr === 'object' ? o.lehr : {}, updatedAt: Date.now() };
      save(); render();
    }
  } catch { alert('Tệp JSON không hợp lệ.'); }
  el.value = '';
}

function renderEvidenceChips(l) {
  const ev = l.ev || {};
  const list = [
    ['recognized', 'Đã nhận diện'],
    ['rehearsed', 'Đã diễn tập'],
    ['classroom', 'Đã thử trên lớp']
  ];
  return `<div class="subhead">Ghi nhận bằng chứng thực tế</div>
    <p class="muted">Chỉ đánh dấu “Đã thử trên lớp” khi Quang đã dạy thật và quan sát phản ứng học viên:</p>
    <div class="chip-row">${list.map(([k, lbl]) =>
      `<button class="chip ${ev[k] ? 'good' : ''}" onclick="toggleEv('${k}')">${ev[k] ? '☑ ' : '☐ '}${lbl}</button>`
    ).join('')}</div>`;
}

// Render 3 bước cho 4 buổi mẫu chiều sâu (01, 05, 112, 126)
function renderPilotStep(i, l) {
  const cfg = PILOTS[i], p = l.p || {};
  let html = '', canNext = true;

  if (cfg.kind === 'pilot-diagnose') {
    if (step === 0) {
      canNext = Boolean(p.choice);
      const chosen = cfg.options.find(o => o.key === p.choice);
      html = `<div class="kicker">Bước 1 / 3 · Tình huống &amp; Chẩn đoán (Buổi 01)</div>
        <div class="seg" style="margin-bottom:10px">
          <button class="${path === 0 ? 'on' : ''}" onclick="path=0;render()">Cảnh 1 · Trong vùng</button>
          <button class="${path === 1 ? 'on' : ''}" onclick="path=1;render()">Cảnh 2 · Qua cổng vào</button>
        </div>
        ${parkSvg(path)}
        <div class="quote-box" style="margin-top:12px">${cfg.situation}</div>
        <h1 class="title">${cfg.prompt}</h1>
        <div class="opt-list">${cfg.options.map(o => `<button class="opt-btn ${p.choice === o.key ? o.quality : ''}" onclick="pilotSet('choice','${o.key}')"><span class="opt-key">${o.key}.</span><span>${o.text}</span></button>`).join('')}</div>
        ${chosen ? `<div class="fb-card ${chosen.quality}"><strong>Phân tích ${chosen.key}:</strong> ${chosen.feedback}<br><strong>Bước tiếp:</strong> ${chosen.next}</div>` : ''}`;
    } else if (step === 1) {
      html = `<div class="kicker">Bước 2 / 3 · Nguyên tắc &amp; Phản xạ</div>
        <h1 class="title">Tách bước đọc cảnh khỏi bước chọn mạo từ</h1>
        <p class="body-txt">${cfg.reasoning}</p>
        <details class="more-box"><summary>Giới hạn quy tắc &amp; nguồn tham khảo</summary><p>${cfg.limitNote}</p><p>${cfg.sourceNote}</p></details>
        <hr class="divider">
        <div class="subhead">${cfg.classifyTitle}</div>
        ${cfg.classifyItems.map(([txt, ans], idx) => {
          const pk = p.cls?.[idx];
          return `<div style="padding:10px 0;border-bottom:1px solid var(--border)">
            <div class="body-txt" style="margin-bottom:6px"><strong>${idx + 1}.</strong> ${esc(txt)}</div>
            <div class="chip-row">${cfg.classifyGroups.map((g, gi) => {
              let c = 'chip';
              if (p.clsChecked && pk === gi) c += pk === ans ? ' good' : ' bad';
              else if (pk === gi) c += ' on';
              return `<button class="${c}" onclick="pilotCls(${idx},${gi})">${g}</button>`;
            }).join('')}</div>
          </div>`;
        }).join('')}
        <div style="margin-top:12px"><button class="chip on" onclick="pilotCheckCls()">Kiểm tra phân loại</button></div>
        ${p.clsChecked ? `<div class="fb-card good">${cfg.classifyFeedback}</div>` : ''}`;
    } else {
      html = `<div class="kicker">Bước 3 / 3 · Mang lên lớp</div>
        <h1 class="title">Chọn 2 câu lưu vào Phiếu Tuần 1</h1>
        <p class="muted">Câu đã chọn sẽ được kéo sang Buổi 05 (Diễn tập 2 lượt) để dùng lại.</p>
        <div class="subhead">1. Câu hỏi làm rõ ý định</div>
        <div class="opt-list">${cfg.intentQs.map((q, qi) => `<button class="opt-btn ${p.intentQ === qi ? 'good' : ''}" onclick="pilotSet('intentQ',${qi})"><span>${p.intentQ === qi ? '✓' : '○'}</span><span>${q}</span></button>`).join('')}</div>
        <div class="subhead">2. Câu hỏi kiểm tra hình thức</div>
        <div class="opt-list">${cfg.formQs.map((q, qi) => `<button class="opt-btn ${p.formQ === qi ? 'good' : ''}" onclick="pilotSet('formQ',${qi})"><span>${p.formQ === qi ? '✓' : '○'}</span><span>${q}</span></button>`).join('')}</div>
        <hr class="divider">${renderEvidenceChips(l)}`;
    }
  } else if (cfg.kind === 'pilot-rehearse') {
    const d1 = db.logs[0]?.p || {};
    const d1Intent = d1.intentQ != null ? PILOTS[0].intentQs[d1.intentQ] : null;
    if (step === 0) {
      canNext = Boolean(p.cmp);
      const pick = cfg.compareOpts.find(o => o.key === p.cmp);
      html = `<div class="kicker">Bước 1 / 3 · Đối chiếu lời giao việc (Buổi 05)</div>
        ${d1Intent ? `<div class="quote-box"><strong>Phiếu từ Buổi 01:</strong> “${esc(d1Intent)}”</div>` : ''}
        <h1 class="title">${cfg.compareTitle}</h1>
        <p class="body-txt">${cfg.comparePrompt}</p>
        <div class="opt-list">${cfg.compareOpts.map(o => `<button class="opt-btn ${p.cmp === o.key ? o.quality : ''}" onclick="pilotSet('cmp','${o.key}')"><span class="opt-key">${o.key}.</span><span>${o.text}</span></button>`).join('')}</div>
        ${pick ? `<div class="fb-card ${pick.quality === 'good' ? 'good' : 'warn'}">${pick.feedback}</div>` : ''}`;
    } else if (step === 1) {
      const r1 = cfg.round1.opts.find(o => o.key === p.r1);
      const r2 = cfg.round2.opts.find(o => o.key === p.r2);
      html = `<div class="kicker">Bước 2 / 3 · Diễn tập 2 lượt (90 giây)</div>
        <div class="subhead" style="margin-top:4px">${cfg.round1.title}</div>
        <div class="quote-box">${cfg.round1.studentReply}</div>
        <div class="opt-list">${cfg.round1.opts.map(o => `<button class="opt-btn ${p.r1 === o.key ? o.quality : ''}" onclick="pilotSet('r1','${o.key}')"><span class="opt-key">${o.key}.</span><span>${o.text}</span></button>`).join('')}</div>
        ${r1 ? `<div class="fb-card ${r1.quality === 'good' ? 'good' : 'warn'}">${r1.feedback}</div>` : ''}
        <hr class="divider">
        <div class="subhead">${cfg.round2.title}</div>
        <div class="quote-box">${cfg.round2.studentReply}</div>
        <div class="opt-list">${cfg.round2.opts.map(o => `<button class="opt-btn ${p.r2 === o.key ? o.quality : ''}" onclick="pilotSet('r2','${o.key}')"><span class="opt-key">${o.key}.</span><span>${o.text}</span></button>`).join('')}</div>
        ${r2 ? `<div class="fb-card ${r2.quality === 'good' ? 'good' : 'warn'}">${r2.feedback}</div>` : ''}`;
    } else {
      const tr = cfg.transfer.opts.find(o => o.key === p.tr);
      html = `<div class="kicker">Bước 3 / 3 · Chuyển giao sang sân trường (Hof)</div>
        <h1 class="title">${cfg.transfer.title}</h1>
        <p class="body-txt">${cfg.transfer.prompt}</p>
        <div class="opt-list">${cfg.transfer.opts.map(o => `<button class="opt-btn ${p.tr === o.key ? o.quality : ''}" onclick="pilotSet('tr','${o.key}')"><span class="opt-key">${o.key}.</span><span>${o.text}</span></button>`).join('')}</div>
        ${tr ? `<div class="fb-card ${tr.quality === 'good' ? 'good' : 'warn'}">${tr.feedback}</div>` : ''}
        <hr class="divider">${renderEvidenceChips(l)}`;
    }
  } else if (cfg.kind === 'pilot-phonetik') {
    const targetObj = cfg.targets.find(t => t.id === p.target) || cfg.targets[0];
    if (step === 0) {
      html = `<div class="kicker">Bước 1 / 3 · Chọn 1 mục tiêu ngữ âm (Buổi 112)</div>
        <h1 class="title">Hoạt động 5 phút · Laute(r) bitte!</h1>
        <p class="body-txt">Chọn đúng 1 lỗi đặc thù của học viên Việt Nam để thiết kế bài khởi động:</p>
        <div class="opt-list">${cfg.targets.map(t => `<button class="opt-btn ${(p.target || 'vokal') === t.id ? 'good' : ''}" onclick="pilotSet('target','${t.id}')"><span>${t.label}</span></button>`).join('')}</div>
        <div class="quote-box" style="margin-top:14px"><strong>Cử chỉ hỗ trợ:</strong> ${targetObj.cue}</div>
        <details class="more-box"><summary>Nguồn tham khảo</summary><p>${cfg.sourceNote}</p></details>`;
    } else if (step === 1) {
      let okCount = 0;
      html = `<div class="kicker">Bước 2 / 3 · Ghép thao tác từng phút</div>
        <h1 class="title">Hoàn thiện chuỗi 5 phút (Hören vor Sprechen)</h1>
        ${cfg.slots.map((sl, si) => {
          const opts = si % 2 === 0 ? [sl.distractors[0], sl.correct, sl.distractors[1]] : [sl.correct, sl.distractors[0], sl.distractors[1]];
          const ch = p.slots?.[si];
          if (ch === sl.correct) okCount++;
          return `<div style="padding:10px 0;border-bottom:1px solid var(--border)">
            <div class="kicker" style="margin-bottom:6px">${sl.min}</div>
            <div class="opt-list">${opts.map(txt => {
              let c = 'opt-btn';
              if (p.slotsChecked && ch === txt) c += txt === sl.correct ? ' good' : ' bad';
              else if (ch === txt) c += ' on';
              return `<button class="${c}" onclick="pilotSlotPick(${si},'${txt.replace(/'/g, "\\'")}')"><span>${txt}</span></button>`;
            }).join('')}</div>
          </div>`;
        }).join('')}
        <div style="margin-top:12px"><button class="chip on" onclick="pilotCheckSlots()">Kiểm tra chuỗi 5 phút</button></div>
        ${p.slotsChecked ? `<div class="fb-card ${okCount === 5 ? 'good' : 'warn'}">Khớp ${okCount}/5 phút. Chuỗi chuẩn: Nghe không nhìn chữ → Chọn tín hiệu → Đồng thanh → Nói trong cụm → Thử cặp mới.</div>` : ''}`;
    } else {
      const fix = cfg.fixOpts.find(o => o.key === p.fix);
      html = `<div class="kicker">Bước 3 / 3 · Bước sửa lỗi &amp; Bằng chứng</div>
        <h1 class="title">Xử lý khi học viên đọc sai ở Phút 4</h1>
        <p class="body-txt">${cfg.fixPrompt}</p>
        <div class="opt-list">${cfg.fixOpts.map(o => `<button class="opt-btn ${p.fix === o.key ? o.quality : ''}" onclick="pilotSet('fix','${o.key}')"><span class="opt-key">${o.key}.</span><span>${o.text}</span></button>`).join('')}</div>
        ${fix ? `<div class="fb-card ${fix.quality === 'good' ? 'good' : 'warn'}">${fix.feedback}</div>` : ''}
        <p class="muted" style="margin-top:12px">${cfg.audioFallbackNote}</p>
        <hr class="divider">${renderEvidenceChips(l)}`;
    }
  } else {
    // Buổi 126 · Rà soát hồ sơ & Biến cố 60′
    const L = db.lehr || {};
    const hasPlan = Boolean(L.topic || L.goal || L.s3);
    if (step === 0) {
      canNext = Boolean(p.cut);
      const cut = cfg.cutOpts.find(o => o.key === p.cut);
      html = `<div class="kicker">Bước 1 / 3 · Biến cố giáo án 60 phút (Buổi 126)</div>
        <div class="quote-box">${hasPlan ? `<strong>Giáo án hiện có:</strong> ${esc(L.topic || 'Chưa đặt tên')} — ${esc(L.goal || '')}` : `Chưa có giáo án lưu trong Thư viện. <br><button class="chip on" style="margin-top:8px" onclick="loadSamplePlan()">Nạp giáo án mẫu (Termin verschieben)</button>`}</div>
        <h1 class="title">Lớp còn 60 phút &amp; 2 nhóm chênh tốc độ</h1>
        <p class="body-txt">${cfg.constraintPrompt}</p>
        <div class="opt-list">${cfg.cutOpts.map(o => `<button class="opt-btn ${p.cut === o.key ? o.quality : ''}" onclick="pilotSet('cut','${o.key}')"><span class="opt-key">${o.key}.</span><span>${o.text}</span></button>`).join('')}</div>
        ${cut ? `<div class="fb-card ${cut.quality === 'good' ? 'good' : 'warn'}">${cut.feedback}</div>` : ''}`;
    } else if (step === 1) {
      html = `<div class="kicker">Bước 2 / 3 · Kiểm chứng Alignment</div>
        <h1 class="title">Đối chiếu 3 câu hỏi trước khi lên lớp</h1>
        <div class="opt-list">${cfg.checkQuestions.map((q, qi) => `<button class="opt-btn ${p['cq' + qi] ? 'good' : ''}" onclick="pilotSet('cq${qi}',${!p['cq' + qi]})"><span>${p['cq' + qi] ? '☑' : '☐'}</span><span>${q}</span></button>`).join('')}</div>
        <details class="more-box"><summary>Nguồn &amp; lưu ý</summary><p>${cfg.sourceNote}</p></details>`;
    } else {
      html = `<div class="kicker">Bước 3 / 3 · Trạng thái 5 sản phẩm hồ sơ</div>
        <h1 class="title">Đánh dấu đúng thực tế từng sản phẩm</h1>
        ${cfg.portfolioItems.map(it => {
          const cur = p.pf?.[it.id] || 'Còn thiếu';
          return `<div style="padding:10px 0;border-bottom:1px solid var(--border)">
            <div class="body-txt" style="margin-bottom:4px"><strong>${it.label}</strong></div>
            <div class="chip-row">${cfg.statuses.map(st => `<button class="chip ${cur === st ? 'on' : ''}" onclick="pilotPf('${it.id}','${st}')">${st}</button>`).join('')}</div>
          </div>`;
        }).join('')}
        <hr class="divider">${renderEvidenceChips(l)}`;
    }
  }
  return { html, canNext };
}

// Render 3 bước gọn cho 122 buổi còn lại trong thư viện
function renderStandardStep(i, w, d, l) {
  let html = '', canNext = true;
  if (step === 0) {
    html = `<div class="kicker">Bước 1 / 3 · Tình huống &amp; Nguyên tắc (Buổi ${pad(i + 1)})</div>
      <h1 class="title">${w.title}</h1>
      <img class="lesson-img" src="${w.img}" alt="${esc(w.title)}">
      <div class="seg" style="margin-bottom:10px">
        <button class="${path === 0 ? 'on' : ''}" onclick="path=0;render()">${w.scene[0]}</button>
        <button class="${path === 1 ? 'on' : ''}" onclick="path=1;render()">${w.scene[1]}</button>
      </div>
      <div class="quote-box"><strong>${w.scene[2 + path]}</strong><br><span class="muted">${w.scene[4 + path]}</span></div>
      <p class="body-txt">${w.theory}</p>
      <div class="fb-card good"><strong>1 ý chốt:</strong> ${w.merksatz}</div>`;
  } else if (step === 1) {
    const qs = qIndices(i);
    html = `<div class="kicker">Bước 2 / 3 · Luyện phản xạ (3 câu chạm)</div>
      <h1 class="title">${d[0]} · Đúng lần đầu ${qScore(i, l)}/3</h1>
      ${qs.map((qIdx, m) => {
        const q = QUIZ[qIdx], ans = l.answers?.[m], cp = qPos(qIdx);
        return `<div style="padding:12px 0;border-bottom:1px solid var(--border)">
          <div class="kicker">Câu ${m + 1}/3</div>
          <div class="body-txt"><strong>${q[0]}</strong></div>
          <div class="opt-list">${[0, 1].map(v => {
            const cls = ans?.last === v ? (v === cp ? 'good' : 'bad') : '';
            return `<button class="opt-btn ${cls}" onclick="pickQuiz(${m},${v})"><span class="opt-key">${v ? 'B.' : 'A.'}</span><span>${q[v === cp ? 1 : 2]}</span></button>`;
          }).join('')}</div>
          ${ans ? `<div class="fb-card ${ans.last === cp ? 'good' : 'warn'}">${q[3]}</div>` : ''}
        </div>`;
      }).join('')}`;
  } else {
    const ref = REFS[w.ref];
    html = `<div class="kicker">Bước 3 / 3 · Mang lên lớp</div>
      <h1 class="title">Áp dụng cho buổi dạy tới</h1>
      <div class="quote-box"><strong>Gợi ý thực hành (${d[0]}):</strong><br>${w.tasks[i % 7]}</div>
      ${ref ? `<details class="more-box"><summary>Đọc thêm: ${ref[0]}</summary><p><a target="_blank" rel="noopener" href="${ref[1]}">${ref[0]} ↗</a> — ${ref[2]}</p></details>` : ''}
      <hr class="divider">${renderEvidenceChips(l)}`;
  }
  return { html, canNext };
}

const NAV_SVG = {
  home: '<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  listen: '<svg viewBox="0 0 24 24"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>',
  library: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>'
};

function renderNavBar(active) {
  const items = [['home', NAV_SVG.home, 'Học'], ['listen', NAV_SVG.listen, 'Nghe'], ['library', NAV_SVG.library, 'Thư viện']];
  const isAuth = !!(cloudState && cloudState.user);
  return {
    top: `<header class="app-top"><div class="app-top-in">
      <a class="app-brand" href="../index.html" aria-label="Start">MC</a>
      <div class="seg-branch">
        <span class="on">Methodik</span>
        <a href="../c1/index.html">Deutsch C1</a>
      </div>
      <nav class="top-nav-desktop">${items.map(([k, , lbl]) => `<button class="${active === k ? 'on' : ''}" ${active === k ? 'aria-current="page"' : ''} onclick="goTab('${k}')">${lbl}</button>`).join('')}</nav>
      <button id="cloudPill" class="cloud-mini" onclick="handleCloudAction()"><i class="${isAuth ? 'on' : ''}"></i><span>Cloud</span></button>
    </div></header>`,
    bottom: `<nav class="bottom-3" aria-label="Điều hướng chính">${items.map(([k, ic, lbl]) => `<button class="${active === k ? 'on' : ''}" ${active === k ? 'aria-current="page"' : ''} onclick="goTab('${k}')">${ic}<span>${lbl}</span></button>`).join('')}</nav>`
  };
}

function render() {
  const root = $('root');
  document.body.classList.toggle('in-focus-mode', tab === 'lesson');
  if (window.AN_COACH) window.AN_COACH.refresh();
  const i = db.i, w = WEEKS[Math.floor(i / 7)], d = DAYS[i % 7], l = log();

  // CHẾ ĐỘ TẬP TRUNG 3 BƯỚC (Focus Mode)
  if (tab === 'lesson') {
    const res = PILOTS[i] ? renderPilotStep(i, l) : renderStandardStep(i, w, d, l);
    const pct = Math.round(((step + 1) / 3) * 100);
    root.innerHTML = `
      <header class="app-top"><div class="app-top-in">
        <button class="icon-btn" onclick="goTab('home')" aria-label="Thoát buổi học">✕</button>
        <div class="prog-track"><div class="prog-fill" style="width:${pct}%"></div></div>
        <span class="step-num">${step + 1}/3</span>
        <button class="icon-btn" onclick="openListen(${Math.floor(i / 7)})" aria-label="Nghe audio">♫</button>
      </div></header>
      <main class="stage in-lesson"><div class="stage-inner">${res.html}</div></main>
      <div class="dock"><div class="dock-in">
        ${step > 0 ? `<button class="cta-back" onclick="goStep(${step - 1})" aria-label="Quay lại">←</button>` : ''}
        <button class="cta-main" ${res.canNext ? '' : 'disabled'} onclick="${step < 2 ? `goStep(${step + 1})` : 'finishLesson()'}">${step < 2 ? 'Tiếp tục →' : `Hoàn thành Buổi ${pad(i + 1)} ✓`}</button>
      </div></div>`;
    return;
  }

  const nav = renderNavBar(tab);
  let mainHtml = '';

  if (tab === 'home') {
    const done = Object.values(db.logs).filter(x => x && x.done).length;
    mainHtml = `
      <section class="hero-card">
        <div style="font-size:var(--fs-meta);opacity:.9;font-weight:600">Buổi ${pad(i + 1)} / ${TOTAL_DAYS} · Đã xong ${done} buổi</div>
        <h2>${w.title}</h2>
        <p>${w.hook}</p>
        <button class="hero-cta" onclick="openLesson(${i})">Bắt đầu buổi học →</button>
      </section>

      <div class="kicker">4 buổi mẫu thực hành</div>
      <div class="pilot-grid">
        <button class="pilot-tile" onclick="openLesson(0)"><span class="ptag">BUỔI 01</span><strong>Chẩn đoán lỗi</strong><span>Công viên · A/B/C</span></button>
        <button class="pilot-tile" onclick="openLesson(4)"><span class="ptag">BUỔI 05</span><strong>Diễn tập 2 lượt</strong><span>Hộp &amp; đồng xu</span></button>
        <button class="pilot-tile" onclick="openLesson(111)"><span class="ptag">BUỔI 112</span><strong>Ngữ âm 5 phút</strong><span>Laute(r) bitte!</span></button>
        <button class="pilot-tile" onclick="openLesson(125)"><span class="ptag">BUỔI 126</span><strong>Giáo án 60′</strong><span>Rút gọn giờ</span></button>
      </div>
      <button class="row-item" style="background:var(--subtle);border:1px solid var(--border);border-radius:14px;padding:12px 14px" onclick="openListen(${Math.floor(i / 7)})"><div><strong>Audio · 18 chương MP3</strong><span class="muted">21,8 phút</span></div><strong style="color:var(--brand)">▶</strong></button>`;
  } else if (tab === 'listen') {
    const wk = WEEKS[audioWeek], segs = TRACKS[audioWeek] || [];
    mainHtml = `
      <div class="kicker">Tuần ${pad(audioWeek + 1)} / ${WEEKS.length} · Podcast song ngữ Việt – Đức</div>
      <h1 class="title">${wk.title}</h1>
      <p class="muted" style="margin-bottom:14px">Nghe thụ động chỉ ghi nhận “Đã nghe”, không tự đánh dấu hoàn thành bài tập.</p>
      <div style="display:flex;gap:8px;margin-bottom:14px">
        <button class="cta-main" onclick="${isSpeaking ? 'stopRead();render()' : `readVoice(${audioWeek})`}">${isSpeaking ? '■ Dừng đọc' : '▶ Nghe chương này'}</button>
        <button class="top-pill" style="height:48px" onclick="playMp3(${audioWeek})">♫ MP3</button>
        <button id="themeListenBtn" class="top-pill" style="height:48px" onclick="toggleTheme()">${document.documentElement.dataset.theme === 'night' ? '☀' : '☾'}</button>
      </div>
      <div id="soundMsg" class="muted" role="status" style="margin-bottom:10px">${isSpeaking ? `Đang phát Tuần ${pad(audioWeek + 1)} (${audioRate}×)…` : 'Sẵn sàng. Dùng tệp MP3 (Tao-MP3.cmd) để nghe nền khi khóa màn hình.'}</div>

      <div class="kicker">Hẹn giờ tắt &amp; Tốc độ</div>
      <div class="chip-row" style="margin-bottom:14px">
        ${[[-1, 'Hết chương'], [15, '15 phút'], [30, '30 phút'], [0, 'Không hẹn']].map(([m, lbl]) => `<button class="chip ${sleepMinutes === m ? 'on' : ''}" data-sleep="${m}" onclick="setSleepTimer(${m})">${lbl}</button>`).join('')}
        ${[0.82, 0.88, 0.96].map(r => `<button class="chip ${audioRate === r ? 'on' : ''}" data-rate="${r}" onclick="setAudioRate(${r})">${r}×</button>`).join('')}
      </div>

      <audio controls id="mpPlayer" style="width:100%;margin:4px 0 8px" ${mp3Src ? `src="${mp3Src}"` : ''}></audio>
      <details class="more-box"><summary>Chọn tệp MP3 từ máy</summary><input type="file" accept="audio/*" onchange="loadMp3(this)"></details>

      <details class="more-box" open><summary>Lời bài nghe Tuần ${pad(audioWeek + 1)}</summary>
        ${segs.map(([lang, txt], idx) => `<div class="script-seg ${lang} ${speakingSeg === idx ? 'speaking' : ''}" lang="${lang}">${esc(txt)}</div>`).join('')}
      </details>

      <hr class="divider">
      <div class="kicker">Chọn chương (18 tuần)</div>
      <div class="chip-row">${WEEKS.map((wkItem, j) => `<button class="chip ${j === audioWeek ? 'on' : ''}" onclick="audioWeek=${j};stopRead();render()">${pad(j + 1)}. ${wkItem.title}</button>`).join('')}</div>`;
  } else {
    // THƯ VIỆN (3 mục: Lộ trình · Khung mẫu · Sổ tay & Cài đặt)
    let subHtml = '';
    if (libSub === 'path') {
      const groups = [
        ['1. Vì sao học viên trả lời như vậy?', [0, 1, 2, 3]],
        ['2. Làm sao để tự xử lý thông tin?', [4, 5, 6, 7, 9]],
        ['3. Tôi nên can thiệp thế nào?', [8, 12, 13, 14, 15]],
        ['4. Cách dạy này có đáng giữ?', [10, 11, 16, 17]]
      ];
      subHtml = groups.map(([gTitle, ids]) => `<div class="subhead">${gTitle}</div>` + ids.map(j => {
        const wk = WEEKS[j];
        const wkDone = DAYS.filter((_, k) => db.logs[j * 7 + k]?.done).length;
        return `<details class="more-box" style="border-bottom:1px solid var(--border);padding-bottom:6px">
          <summary style="color:var(--ink);font-size:var(--fs-body)">Tuần ${pad(j + 1)} · ${wk.title} <span class="muted">(${wkDone}/7)</span></summary>
          ${DAYS.map((dy, k) => {
            const idx = j * 7 + k;
            return `<button class="row-item" onclick="openLesson(${idx})"><div><strong>${db.logs[idx]?.done ? '✓ ' : ''}Buổi ${pad(idx + 1)} · ${dy[0]}${PILOTS[idx] ? ' ★' : ''}</strong><span class="muted">${wk.tasks[k]}</span></div><span>→</span></button>`;
          }).join('')}
        </details>`;
      }).join('')).join('');
    } else if (libSub === 'koffer') {
      const L = db.lehr || {};
      const ph = [['1. Einstieg', '10′'], ['2. Erarbeitung', '20′'], ['3. Übung', '25′'], ['4. Transfer', '20′'], ['5. Sicherung', '10′']];
      subHtml = KOFFER.map(k => `<details class="more-box" style="border-bottom:1px solid var(--border);padding-bottom:6px">
        <summary style="color:var(--ink);font-size:var(--fs-body)">${k.title} <span class="muted">(${k.tag})</span></summary>
        <p class="muted">${k.lead}</p>
        ${k.items.map(([dt, dd]) => `<p class="body-txt" style="margin:6px 0"><strong>${dt}:</strong> ${dd}</p>`).join('')}
      </details>`).join('') + `
      <hr class="divider">
      <details class="more-box">
        <summary style="font-size:var(--fs-sub)">Mẫu giáo án Lehrskizze 90′ (điền &amp; xuất .md)</summary>
        <input type="text" value="${esc(L.topic || '')}" oninput="setLehr('topic',this.value)" placeholder="Chủ đề buổi học…">
        <input type="text" value="${esc(L.goal || '')}" oninput="setLehr('goal',this.value)" placeholder="Mục tiêu đầu ra (Kann-Beschreibung)…">
        <div class="table-scroll"><table class="lehr-table"><thead><tr><th>Pha</th><th>Phút</th><th>GV</th><th>HV</th><th>Sozialform</th></tr></thead><tbody>
          ${ph.map(([n, t], k) => `<tr><td><strong>${n}</strong></td><td><input type="text" value="${esc(L['t' + k] ?? t)}" oninput="setLehr('t${k}',this.value)"></td><td><input type="text" value="${esc(L['l' + k] || '')}" oninput="setLehr('l${k}',this.value)"></td><td><input type="text" value="${esc(L['s' + k] || '')}" oninput="setLehr('s${k}',this.value)"></td><td><input type="text" value="${esc(L['m' + k] || '')}" oninput="setLehr('m${k}',this.value)"></td></tr>`).join('')}
        </tbody></table></div>
        <div style="margin-top:10px"><button class="chip on" onclick="exportLehrMd()">Xuất Lehrskizze (.md)</button></div>
      </details>
      <details class="more-box"><summary style="font-size:var(--fs-sub)">Nguồn tài liệu mở (Goethe · CEFR · IDS)</summary>
        ${Object.values(REFS).map(([n, u, dsc]) => `<p class="body-txt"><a target="_blank" rel="noopener" href="${u}"><strong>${n} ↗</strong></a><br><span class="muted">${dsc}</span></p>`).join('')}
      </details>`;
    } else {
      const list = entries();
      subHtml = `
        <div class="quote-box">
          ${cloudState.user
            ? `<strong>☁ Đang đồng bộ Google Cloud</strong><br><span class="muted">${esc(cloudState.user.email)} · ${esc(cloudState.message || 'Đã đồng bộ')}</span><div class="chip-row"><button class="chip on" onclick="syncCloudNow()">Đồng bộ ngay</button><button class="chip" onclick="window.MEIN_CLOUD.signOut()">Đăng xuất</button></div>`
            : `<strong>☁ Đồng bộ đa thiết bị</strong><br><span class="muted">${esc(cloudState.message || 'Đăng nhập Google để đồng bộ tiến độ giữa Desktop, iPad và iPhone.')}</span><div class="chip-row"><button class="chip on" onclick="handleCloudAction()">Đăng nhập Google</button></div>`}
        </div>

        <div class="subhead">Cỡ chữ đọc &amp; Giao diện</div>
        <div class="chip-row">
          ${[15, 17, 19].map(px => `<button class="chip ${fontSize === px ? 'on' : ''}" onclick="setFontSize(${px})">${px}px</button>`).join('')}
          <button class="chip" onclick="toggleTheme()">${document.documentElement.dataset.theme === 'night' ? '☀ Nền sáng' : '☾ Nền tối'}</button>
        </div>

        <div class="subhead">Sao lưu &amp; Xuất dữ liệu</div>
        <div class="chip-row">
          <button class="chip on" onclick="exportBackup(false)">Xuất Markdown</button>
          <button class="chip" onclick="exportBackup(true)">Sao lưu JSON</button>
          <button class="chip" onclick="$('restoreIn').click()">Nhập JSON</button>
          <button class="chip" onclick="resetCurrentDay()">Đặt lại buổi đang học</button>
          <input hidden type="file" id="restoreIn" accept=".json" onchange="restoreBackup(this)">
        </div>

        <hr class="divider">
        <div class="subhead">Nhật ký các buổi đã chạm (${list.length})</div>
        ${list.length ? list.map(([j, x]) => {
          const idx = +j, ev = x.ev || {};
          const evs = [ev.heard && 'Nghe', ev.recognized && 'Nhận diện', ev.rehearsed && 'Diễn tập', ev.classroom && 'Trên lớp'].filter(Boolean);
          return `<button class="row-item" onclick="openLesson(${idx})"><div><strong>Buổi ${pad(idx + 1)} · ${WEEKS[Math.floor(idx / 7)].title}</strong><span class="muted">${x.done || 'Đang học'}${evs.length ? ' · ' + evs.join(', ') : ''}</span></div><span>→</span></button>`;
        }).join('') : '<p class="muted">Chưa có buổi nào được ghi nhận.</p>'}`;
    }

    mainHtml = `
      <div class="seg">
        <button class="${libSub === 'path' ? 'on' : ''}" onclick="libSub='path';render()">Lộ trình</button>
        <button class="${libSub === 'koffer' ? 'on' : ''}" onclick="libSub='koffer';render()">Khung mẫu</button>
        <button class="${libSub === 'settings' ? 'on' : ''}" onclick="libSub='settings';render()">Sổ tay &amp; Cài đặt</button>
      </div>
      ${subHtml}`;
  }

  root.innerHTML = `${nav.top}<main class="stage"><div class="stage-inner">${mainHtml}</div></main>${nav.bottom}`;
}

(function initMethodikQuery() {
  const d = new URLSearchParams(location.search).get('day');
  if (d !== null) {
    const idx = Number(d);
    if (Number.isInteger(idx) && idx >= 0 && idx < TOTAL_DAYS) {
      openLesson(idx);
      return;
    }
  }
  render();
})();
