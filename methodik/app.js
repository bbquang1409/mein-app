// Mein App · Methodik 3.0 Application Logic
const WEEKS = window.METHODIK_WEEKS;
const DAYS = window.METHODIK_DAYS;
const REFS = window.METHODIK_REFS;
const QUIZ = window.METHODIK_QUIZ;
const ACTS = window.METHODIK_ACTIVITIES;
const KOFFER = window.METHODIK_KOFFER;
const TRACKS = window.METHODIK_TRACKS;
const PILOTS = window.METHODIK_PILOTS || {};
const TOTAL_DAYS = WEEKS.length * 7; // 126 buổi

const $ = id => document.getElementById(id);
const STORAGE_KEY = 'methodik-quang-v3';
const THEME_KEY = 'methodik-theme-v3';
const esc = s => String(s ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const pad = x => String(x).padStart(2, '0');

let db = { i: 0, logs: {}, lehr: {}, updatedAt: 0 };
let warn = '', backMsg = '', view = 0, run = 0, path = 0;
let handle = null, writeChain = Promise.resolve();
let cloudState = { user: null, status: 'idle', message: '', supported: true };
let cloudPullDoneForUid = null;
let isApplyingRemote = false;

// Audio / Sleep state
let audioWeek = 0, audioRate = 0.88, autoNext = true, sleepMinutes = 0, sleepEndAt = 0;
let speakingSeg = -1, isSpeaking = false;
let mp3Src = '';

// Load saved progress (backward-compatible with v1 & v2)
try {
  const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('methodik-quang-v2') || localStorage.getItem('methodik-quang-v1');
  if (saved) {
    const parsed = JSON.parse(saved);
    if (parsed && typeof parsed === 'object') {
      db = {
        i: Number.isInteger(parsed.i) && parsed.i >= 0 && parsed.i < TOTAL_DAYS ? parsed.i : 0,
        logs: parsed.logs || {},
        lehr: parsed.lehr || {},
        updatedAt: Number(parsed.updatedAt) || 0
      };
    }
  }
} catch {
  warn = 'Không đọc được bộ nhớ trình duyệt. Hãy xuất sao lưu JSON.';
}

// Theme initialization
function applyTheme(t) {
  document.documentElement.dataset.theme = t === 'night' ? 'night' : 'day';
  const btnEl = $('themeBtn');
  if (btnEl) btnEl.textContent = t === 'night' ? '☀ Sáng' : '☾ Đêm';
  try { localStorage.setItem(THEME_KEY, t); } catch {}
}
function toggleTheme() {
  applyTheme(document.documentElement.dataset.theme === 'night' ? 'day' : 'night');
}
try {
  if (localStorage.getItem(THEME_KEY) === 'night') applyTheme('night');
} catch {}

function save(skipCloud = false) {
  if (!isApplyingRemote) db.updatedAt = Date.now();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    warn = 'Không lưu được vào trình duyệt. Hãy xuất sao lưu JSON.';
  }
  if (!skipCloud && !isApplyingRemote && window.MEIN_CLOUD?.getState().user) {
    window.MEIN_CLOUD.pushDebounced('methodik', db);
  }
  const el = $('statusMsg');
  if (el) {
    const cloudTxt = cloudState.user ? ` · ${cloudState.message || 'Đã kết nối Google Cloud'}` : '';
    el.textContent = (warn || backMsg || 'Đã lưu cục bộ trên trình duyệt') + cloudTxt;
  }
}

function mergeDayLog(localLog, remoteLog) {
  if (!localLog) return remoteLog;
  if (!remoteLog) return localLog;
  const merged = { ...localLog, ...remoteLog };
  if (localLog.done && !remoteLog.done) merged.done = localLog.done;
  for (const k of ['start', 'read', 'work', 'next']) {
    if ((localLog[k] || '').length > (remoteLog[k] || '').length) merged[k] = localLog[k];
  }
  if (localLog.answers && !remoteLog.answers) merged.answers = localLog.answers;
  if (localLog.act && !remoteLog.act) merged.act = localLog.act;
  return merged;
}

function mergeCloudData(remote) {
  if (!remote || typeof remote !== 'object') return;
  isApplyingRemote = true;
  const mergedLogs = { ...(db.logs || {}) };
  for (const [k, v] of Object.entries(remote.logs || {})) {
    mergedLogs[k] = mergeDayLog(mergedLogs[k], v);
  }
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

function updateCloudUi() {
  const b = $('cloudBtn');
  if (!b) return;
  if (cloudState.user) {
    const label = cloudState.user.displayName ? cloudState.user.displayName.split(' ').slice(-1)[0] : 'Google';
    b.textContent = cloudState.status === 'syncing' ? '☁ Đang đồng bộ…' : `☁ ${label} ✓`;
    b.title = `${cloudState.user.email} · Bấm để quản lý đồng bộ trong Sổ tay`;
  } else {
    b.textContent = '☁ Đồng bộ Google';
    b.title = 'Đăng nhập Google để đồng bộ tiến độ giữa Desktop, iPad và Handy';
  }
  const el = $('statusMsg');
  if (el && cloudState.user) {
    el.textContent = (warn || backMsg || 'Đã lưu cục bộ') + ' · ' + (cloudState.message || 'Đã kết nối Google Cloud');
  }
}

async function handleCloudBtn() {
  if (!window.MEIN_CLOUD) {
    alert('Đang tải mô-đun đồng bộ Google, thử lại sau 1 giây nhé.');
    return;
  }
  if (cloudState.user) {
    page(4);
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

function bindCloudListener() {
  if (!window.MEIN_CLOUD) return;
  window.MEIN_CLOUD.onState(async st => {
    cloudState = st;
    updateCloudUi();
    if (st.user && cloudPullDoneForUid !== st.user.uid) {
      cloudPullDoneForUid = st.user.uid;
      const remote = await window.MEIN_CLOUD.pull('methodik');
      if (remote) {
        mergeCloudData(remote);
      } else if (Object.keys(db.logs || {}).length > 0) {
        await window.MEIN_CLOUD.pushNow('methodik', db);
      }
    }
    if (!st.user) cloudPullDoneForUid = null;
    if (view === 4) render();
  });
}
window.addEventListener('mein-cloud-ready', bindCloudListener);
if (window.MEIN_CLOUD) bindCloudListener();

const log = () => (db.logs[db.i] ??= { stage: 0, sec: 1800 });
const btn = (t, c, k = '') => `<button class="${k}" onclick="${c}">${t}</button>`;

// 30-minute study timer + Sleep timer check
function tick() {
  const l = log();
  if (run) {
    l.sec = Math.max(0, Math.ceil((run - Date.now()) / 1000));
    if (!l.sec) run = 0;
    save();
  }
  if ($('clock')) {
    $('clock').textContent = pad(Math.floor(l.sec / 60)) + ':' + pad(l.sec % 60);
    $('timerBtn').textContent = run ? 'Tạm dừng' : l.sec === 1800 ? 'Bắt đầu 30′' : l.sec ? 'Tiếp tục' : 'Học lại 30′';
  }
  // Sleep timer countdown
  if (sleepEndAt > 0) {
    const left = Math.max(0, Math.ceil((sleepEndAt - Date.now()) / 1000));
    if ($('sleepLeft')) {
      $('sleepLeft').textContent = left > 0 ? `Tự tắt sau ${pad(Math.floor(left / 60))}:${pad(left % 60)}` : 'Đã tắt theo hẹn giờ ngủ.';
    }
    if (left === 0) {
      sleepEndAt = 0;
      stopRead();
      const p = $('mpPlayer');
      if (p) p.pause();
    }
  }
}
setInterval(tick, 1000);

function toggleTimer() {
  tick();
  if (run) run = 0;
  else {
    if (!log().sec) log().sec = 1800;
    run = Date.now() + log().sec * 1000;
  }
  tick();
}
function resetTime() { run = 0; log().sec = 1800; save(); tick(); }

function openDay(i) {
  path = 0; tick(); run = 0; db.i = i; audioWeek = Math.floor(i / 7); view = 0;
  render(); scrollTo(0, 0);
}
function page(n) {
  tick(); run = 0; view = n;
  if (n === 3) audioWeek = Math.floor(db.i / 7);
  render(); scrollTo(0, 0);
}
function openSleep(w) {
  audioWeek = w; view = 3; tick(); run = 0; render(); scrollTo(0, 0);
}
function field(k, v) { log()[k] = v; save(); }
function stage(n) {
  field('stage', n); render();
  const t = $('stageTabs');
  if (t) t.scrollIntoView({ block: 'nearest' });
}

// Quiz helpers (3 questions per day: 1 main + 2 rotating within same week)
function qIndices(i) {
  const b = i - (i % 7);
  return [i, b + (i + 3) % 7, b + (i + 5) % 7];
}
function qPos(j) { return ((j + 11) * 7919 % 103) % 2; }
function chooseQuiz(m, v) {
  const l = log();
  l.answers ??= {};
  const x = (l.answers[m] ??= { first: v });
  x.last = v;
  save(); render();
}
function qScore(i, l) {
  return qIndices(i).filter((j, m) => l.answers?.[m]?.first === qPos(j)).length;
}
function qPassed(i, l) {
  return qIndices(i).every((j, m) => l.answers?.[m]?.last === qPos(j));
}

// Interactive Activity helpers (spot / sort / order)
function initOrderState(w) {
  const act = ACTS[w];
  const n = act.steps.length;
  // Deterministic non-trivial shuffle
  const arr = Array.from({ length: n }, (_, k) => k);
  arr.reverse();
  if (n >= 4) { const tmp = arr[0]; arr[0] = arr[1]; arr[1] = tmp; }
  return arr;
}
function getActState(w) {
  const l = log();
  l.act ??= {};
  if (ACTS[w].type === 'order' && !Array.isArray(l.act.order)) {
    l.act.order = initOrderState(w);
  }
  if (ACTS[w].type === 'sort' && !l.act.picks) {
    l.act.picks = {};
  }
  return l.act;
}
function spotPick(idx) {
  const st = getActState(Math.floor(db.i / 7));
  st.spot = idx;
  save(); render();
}
function sortPick(itemIdx, groupIdx) {
  const st = getActState(Math.floor(db.i / 7));
  st.picks[itemIdx] = groupIdx;
  st.checked = false;
  save(); render();
}
function checkSort() {
  const st = getActState(Math.floor(db.i / 7));
  st.checked = true;
  save(); render();
}
function moveOrder(pos, dir) {
  const st = getActState(Math.floor(db.i / 7));
  const next = pos + dir;
  if (next < 0 || next >= st.order.length) return;
  const tmp = st.order[pos]; st.order[pos] = st.order[next]; st.order[next] = tmp;
  st.checked = false;
  save(); render();
}
function checkOrder() {
  const st = getActState(Math.floor(db.i / 7));
  st.checked = true;
  save(); render();
}

function renderActivity(w) {
  const act = ACTS[w];
  const st = getActState(w);
  const typeLabel = act.type === 'spot' ? 'Soi lỗi lớp học · Goethe' : act.type === 'sort' ? 'Phân loại nhanh' : 'Sắp xếp quy trình';
  let html = `<div class="act-head"><span class="pill">${typeLabel}</span><small style="color:var(--ink-secondary)">Khởi động phản xạ trước trắc nghiệm</small></div>
    <h3>${act.title}</h3><p>${act.instruction}</p>`;

  if (act.type === 'spot') {
    html += act.lines.map((ln, idx) => {
      const cls = st.spot === idx ? (idx === act.target ? 'good' : 'bad') : '';
      return `<button class="spot-line ${cls}" onclick="spotPick(${idx})"><span class="spot-role">${esc(ln.role)}</span><span>${esc(ln.text)}</span></button>`;
    }).join('');
    if (st.spot != null) {
      const ok = st.spot === act.target;
      html += `<div class="callout ${ok ? 'callout--good' : 'callout--warn'}" role="status"><strong>${ok ? '✓ Chính xác.' : 'Chưa đúng dòng lỗi chính.'}</strong> ${esc(act.feedback)}</div>`;
    }
  } else if (act.type === 'sort') {
    let allDone = true, correctCount = 0;
    html += act.items.map(([txt, ans], idx) => {
      const picked = st.picks[idx];
      if (picked == null) allDone = false;
      if (picked === ans) correctCount++;
      return `<div class="sort-row"><div><strong>${idx + 1}.</strong> ${esc(txt)}</div><div class="sort-btns">` +
        act.groups.map((g, gi) => {
          let cls = 'btn-sm';
          if (st.checked && picked === gi) cls += picked === ans ? ' good' : ' bad';
          else if (picked === gi) cls += ' on';
          return `<button class="${cls}" onclick="sortPick(${idx},${gi})">${esc(g)}</button>`;
        }).join('') + `</div></div>`;
    }).join('');
    html += `<div class="actions">${btn('Kiểm tra phân loại', 'checkSort()', 'btn-soft')}</div>`;
    if (st.checked) {
      const ok = allDone && correctCount === act.items.length;
      html += `<div class="callout ${ok ? 'callout--good' : 'callout--warn'}" role="status"><strong>Đúng ${correctCount}/${act.items.length}.</strong> ${esc(act.feedback)}</div>`;
    }
  } else if (act.type === 'order') {
    let correctCount = 0;
    html += st.order.map((stepIdx, pos) => {
      const isRight = stepIdx === pos;
      if (isRight) correctCount++;
      const cls = st.checked ? (isRight ? 'good' : 'bad') : '';
      return `<div class="order-item ${cls}"><div><strong>Bước ${pos + 1}.</strong> ${esc(act.steps[stepIdx])}</div>
        <div class="order-ctrl">
          <button class="btn-sm" onclick="moveOrder(${pos},-1)" ${pos === 0 ? 'disabled' : ''} aria-label="Lên">↑</button>
          <button class="btn-sm" onclick="moveOrder(${pos},1)" ${pos === st.order.length - 1 ? 'disabled' : ''} aria-label="Xuống">↓</button>
        </div></div>`;
    }).join('');
    html += `<div class="actions">${btn('Kiểm tra thứ tự', 'checkOrder()', 'btn-soft')}</div>`;
    if (st.checked) {
      const ok = correctCount === act.steps.length;
      html += `<div class="callout ${ok ? 'callout--good' : 'callout--warn'}" role="status"><strong>${ok ? '✓ Đúng trọn quy trình.' : `Đúng ${correctCount}/${act.steps.length} vị trí — thử đảo lại các bước đỏ.`}</strong> ${esc(act.feedback)}</div>`;
    }
  }
  return html;
}

// Sleep Audio Engine (Web Speech API bilingual VI–DE + MP3 chapter support)
function setSleepTimer(mins) {
  sleepMinutes = Number(mins);
  sleepEndAt = sleepMinutes > 0 ? Date.now() + sleepMinutes * 60000 : 0;
  if ($('sleepLeft')) $('sleepLeft').textContent = sleepMinutes > 0 ? `Hẹn tắt sau ${sleepMinutes} phút` : 'Không hẹn giờ tắt';
}
function setAudioRate(r) { audioRate = Number(r); }
function stopRead() {
  isSpeaking = false;
  speakingSeg = -1;
  window.speechSynthesis?.cancel();
  if ($('soundMsg')) $('soundMsg').textContent = '';
  highlightSeg(-1);
}
function highlightSeg(idx) {
  document.querySelectorAll('.script-seg').forEach((el, j) => el.classList.toggle('speaking', j === idx));
}
function readVoice(startWeek = audioWeek) {
  stopRead();
  const p = $('mpPlayer'); if (p) p.pause();
  const api = window.speechSynthesis;
  const voices = api?.getVoices() || [];
  const pick = lang => voices.find(v => v.lang.toLowerCase().startsWith(lang));
  const vVi = pick('vi'), vDe = pick('de');
  if (!vVi || !vDe) {
    if ($('soundMsg')) $('soundMsg').textContent = 'Thiết bị thiếu giọng Việt hoặc Đức. Hãy mở bằng Edge có mạng, hoặc dùng tệp MP3 tạo từ Tao-MP3.cmd để nghe nền cả khi khóa màn hình.';
    return;
  }
  audioWeek = startWeek;
  isSpeaking = true;
  if ($('soundMsg')) $('soundMsg').textContent = `Đang đọc Tuần ${audioWeek + 1} (${audioRate}×) · Giữ màn hình mở cho giọng thiết bị.`;
  const segs = TRACKS[audioWeek];
  let idx = 0;
  const next = () => {
    if (!isSpeaking) return;
    if (idx >= segs.length) {
      highlightSeg(-1);
      if (autoNext && audioWeek + 1 < WEEKS.length && sleepMinutes !== -1) {
        audioWeek++;
        render();
        setTimeout(() => readVoice(audioWeek), 1200);
      } else {
        isSpeaking = false;
        if ($('soundMsg')) $('soundMsg').textContent = 'Đã nghe xong chương này.';
      }
      return;
    }
    speakingSeg = idx;
    highlightSeg(idx);
    const [lang, text] = segs[idx];
    const u = new SpeechSynthesisUtterance(text);
    u.voice = lang === 'de' ? vDe : vVi;
    u.lang = u.voice.lang;
    u.rate = lang === 'de' ? Math.max(0.75, audioRate - 0.05) : audioRate;
    u.onend = () => { idx++; setTimeout(next, lang === 'de' ? 950 : 450); };
    u.onerror = () => { isSpeaking = false; if ($('soundMsg')) $('soundMsg').textContent = 'Giọng đọc bị ngắt. Thử lại hoặc phát tệp MP3.'; };
    api.speak(u);
  };
  next();
}
function playMp3Chapter(w = audioWeek) {
  stopRead();
  audioWeek = w;
  const p = $('mpPlayer');
  if (!p) return;
  if (!p.getAttribute('src')) p.src = mp3Src || 'Methodik-VI-DE.mp3';
  p.playbackRate = audioRate;
  const cue = window.cues?.[w];
  if (cue != null) p.currentTime = cue;
  p.play().then(() => {
    if ($('soundMsg')) $('soundMsg').textContent = cue != null ? `Đang phát MP3 · Tuần ${w + 1}` : 'Đang phát MP3 (chưa có mốc chapters.js).';
    if ('mediaSession' in navigator && window.MediaMetadata) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: `Tuần ${w + 1} · ${WEEKS[w].title}`, artist: 'Mein App · Methodik' });
    }
  }).catch(() => {
    if ($('soundMsg')) $('soundMsg').textContent = 'Chưa thấy tệp Methodik-VI-DE.mp3. Chạy Tao-MP3.cmd hoặc chọn tệp MP3 có sẵn bên dưới.';
  });
}
function loadLocalMp3(input) {
  if (!input.files?.[0]) return;
  mp3Src = URL.createObjectURL(input.files[0]);
  const p = $('mpPlayer');
  if (p) { p.src = mp3Src; p.playbackRate = audioRate; }
  if ($('soundMsg')) $('soundMsg').textContent = 'Đã nạp tệp MP3: ' + input.files[0].name;
}
window.speechSynthesis?.getVoices();

// Lehrskizze interactive builder
function setLehr(key, val) {
  db.lehr ??= {};
  db.lehr[key] = val;
  save();
}
function exportLehrMd() {
  const L = db.lehr || {};
  const phases = [
    ['Einstieg', '10–15′'], ['Erarbeitung', '20′'], ['Übung', '25′'], ['Transfer', '20′'], ['Sicherung', '10′']
  ];
  let md = `# Lehrskizze · ${L.topic || 'Chủ đề giờ dạy'}\n- **Trình độ:** ${L.level || 'A2'} · **Mục tiêu (Kann-Beschreibung):** ${L.goal || '…'}\n\n| Pha | Thời gian | Hoạt động GV | Hoạt động HV | Sozialform / Học liệu |\n|---|---|---|---|---|\n`;
  phases.forEach(([name, defT], idx) => {
    md += `| ${name} | ${L['t' + idx] || defT} | ${L['l' + idx] || ''} | ${L['s' + idx] || ''} | ${L['m' + idx] || ''} |\n`;
  });
  downloadText('Lehrskizze-Goethe.md', md, 'text/markdown');
}

// Backup / Restore
function backupNow() {
  if (!handle) return;
  const h = handle, data = JSON.stringify(db);
  writeChain = writeChain.then(async () => {
    const out = await h.createWritable();
    await out.write(data);
    await out.close();
    backMsg = 'Đã tự ghi vào tệp ' + h.name;
    save();
  }).catch(() => {
    handle = null; backMsg = 'Không ghi được tệp. Hãy sao lưu JSON thủ công.'; save();
  });
}
async function bindBackupFile() {
  if (!window.showSaveFilePicker) { downloadBackup(true); return; }
  try {
    handle = await showSaveFilePicker({ suggestedName: 'Tien-do-Methodik.json', types: [{ description: 'JSON', accept: { 'application/json': ['.json'] } }] });
    backupNow();
  } catch (e) {
    if (e.name !== 'AbortError') downloadBackup(true);
  }
}
function resetDay() {
  if (!confirm('Đặt lại đồng hồ, hoạt động, điểm và trạng thái hoàn thành của buổi này? Ghi chú vẫn được giữ.')) return;
  run = 0;
  const l = log();
  for (const k of ['answers', 'answer', 'act', 'p', 'ev', 'warmup', 'done', 'c0', 'c1', 't0', 't1', 't2', 'savedMerk']) delete l[k];
  l.sec = 1800; l.stage = 0;
  render(); backupNow();
}
function finishDay() {
  const l = log(), i = db.i;
  if (!l.done && !qPassed(i, l)) return;
  l.done = l.done || new Date().toLocaleDateString('vi-VN');
  save();
  const next = Array.from({ length: TOTAL_DAYS }, (_, k) => (i + 1 + k) % TOTAL_DAYS).find(k => !db.logs[k]?.done);
  if (next == null) page(4); else openDay(next);
  backupNow();
}
function entries() {
  return Object.entries(db.logs).filter(([, l]) => l && (l.work || l.start || l.next || l.read || l.done || l.answers || l.savedMerk || l.t0 || l.t1 || l.t2 || l.p || l.ev));
}
function formatNote(j, x) {
  const w = WEEKS[Math.floor(j / 7)], d = DAYS[j % 7];
  const ev = x.ev || {};
  const evList = [
    ev.heard ? '♫ Đã nghe' : '',
    ev.recognized ? '✓ Đã nhận diện' : '',
    ev.rehearsed ? '▶ Đã diễn tập' : '',
    ev.classroom ? '★ Đã thử trên lớp' : ''
  ].filter(Boolean);
  const tags = [
    evList.length ? `Bằng chứng: ${evList.join(' · ')}` : '',
    x.savedMerk ? `★ Merksatz: ${w.merksatz}` : '',
    x.t0 ? '✓ Đã nắm chắc ý chính' : '',
    x.t1 ? '✓ Sẽ thử áp dụng trên lớp / DL' : '',
    x.t2 ? '♫ Đánh dấu nghe lại audio tối nay' : ''
  ].filter(Boolean);
  return [
    x.answers ? `Trắc nghiệm lần đầu · ${qScore(j, x)}/3` : '',
    `Buổi ${pad(j + 1)} · ${d[0]} · ${x.done || 'Đang học'}`,
    w.tasks[j % 7],
    ...tags,
    ...['start', 'read', 'work', 'next'].map((k, m) => x[k] ? `${['Dự đoán', 'Ghi chú lý thuyết', 'Bài làm', 'Áp dụng'][m]} — ${x[k]}` : '')
  ].filter(Boolean).join('\n\n');
}
function downloadText(filename, text, mime) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: mime }));
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
function downloadBackup(isJson) {
  if (isJson) {
    downloadText('Methodik-Quang-v3.json', JSON.stringify(db), 'application/json');
  } else {
    const md = '# Methodik · Quang (Chuẩn Goethe DLL 1–7)\n\n' +
      entries().map(([j, x]) => `## Buổi ${+j + 1} · ${WEEKS[Math.floor(j / 7)].title}\n\n${formatNote(+j, x)}`).join('\n\n');
    downloadText('Methodik-Quang.md', md, 'text/markdown');
  }
}
async function restoreBackup(el) {
  try {
    const o = JSON.parse(await el.files[0].text());
    const valid = idx => Number.isInteger(idx) && idx >= 0 && idx < TOTAL_DAYS;
    if (!valid(o.i) || !o.logs || Array.isArray(o.logs) || typeof o.logs !== 'object') throw Error();
    const okLogs = Object.entries(o.logs).every(([j, x]) =>
      valid(+j) && String(+j) === j &&
      [0, 1, 2, 3].includes(x.stage) &&
      Number.isInteger(x.sec) && x.sec >= 0 && x.sec <= 1800 &&
      ['work', 'next', 'start', 'read', 'done'].every(k => x[k] == null || typeof x[k] === 'string')
    );
    if (!okLogs) throw Error();
    if (confirm('Thay tiến độ hiện tại bằng bản sao đã chọn?')) {
      handle = null; backMsg = '';
      db = { i: o.i, logs: o.logs, lehr: o.lehr || {} };
      openDay(o.i);
    }
  } catch {
    alert('Tệp JSON không hợp lệ. Tiến độ hiện tại vẫn được giữ nguyên.');
  }
  el.value = '';
}

function area(k, label) {
  return `<label><strong>${label}</strong><textarea oninput="field('${k}',this.value)" placeholder="Ghi nhanh cách Quang sẽ áp dụng…">${esc(log()[k])}</textarea></label>`;
}

function toggleCheck(key) {
  const l = log();
  l[key] = !l[key];
  save();
  render();
}
function pickWarmup(v) {
  const l = log();
  l.warmup = v;
  save();
  render();
}
function warmupIndex(i) {
  const b = i - (i % 7);
  return b + ((i % 7) + 1) % 7;
}

function pilotSet(k, v) {
  const l = log();
  l.p ??= {};
  l.p[k] = v;
  save(); render();
}
function pilotEv(k) {
  const l = log();
  l.ev ??= {};
  l.ev[k] = !l.ev[k];
  if (k === 'rehearsed' || k === 'classroom') {
    l.done = l.done || new Date().toLocaleDateString('vi-VN');
  }
  save(); render();
}
function pilotClassify(idx, g) {
  const l = log();
  l.p ??= {};
  l.p.cls ??= {};
  l.p.cls[idx] = g;
  l.p.clsChecked = false;
  save(); render();
}
function pilotCheckClassify() {
  const l = log();
  l.p ??= {};
  l.p.clsChecked = true;
  l.ev ??= {};
  l.ev.recognized = true;
  save(); render();
}
function pilotPhonetikPick(slotIdx, choiceText) {
  const l = log();
  l.p ??= {};
  l.p.slots ??= {};
  l.p.slots[slotIdx] = choiceText;
  l.p.slotsChecked = false;
  save(); render();
}
function pilotCheckPhonetik() {
  const l = log();
  l.p ??= {};
  l.p.slotsChecked = true;
  l.ev ??= {};
  l.ev.rehearsed = true;
  save(); render();
}
function pilotPortfolioStatus(itemId, st) {
  const l = log();
  l.p ??= {};
  l.p.pf ??= {};
  l.p.pf[itemId] = st;
  save(); render();
}
function pilotLoadSamplePlan() {
  const sample = PILOTS[125]?.samplePlan;
  if (!sample) return;
  db.lehr = {
    topic: sample.topic,
    level: 'A1 · 90 phút',
    goal: sample.goal,
    t0: '10′', l0: 'Đưa ảnh lịch gạch thứ Hai', s0: 'Đoán chủ đề gọi điện', m0: 'Plenum / Tranh',
    t1: '20′', l1: 'Phát đoạn nghe mẫu 2 lượt', s1: 'Rút ra 3 cụm Termin', m1: 'EA → PA',
    t2: '15′', l2: 'Giao bài điền 8 câu (có thể cắt khi còn 60′)', s2: 'Điền ô trống & luyện Hilfekarte', m2: 'PA + Hilfekarte',
    t3: '20′', l3: 'Phát phiếu lịch A/B có ràng buộc khác nhau', s3: 'Đóng vai gọi điện chốt ngày mới', m3: 'PA · Information Gap',
    t4: '10′', l4: 'Gợi tự sửa 2 lỗi chung', s4: 'Chốt câu & hẹn ôn sau 3 buổi', m4: 'Plenum'
  };
  save(); render();
}

// SVG công viên chỉ làm nổi ĐÚNG 1 quỹ đạo mỗi lần (không hiện 2 đường cùng lúc, không lộ nhãn đáp án trước khi đoán)
function parkSingleTrack(mode) {
  const inside = mode === 0;
  const line = inside
    ? 'M185 148 C132 76 368 62 384 134 S232 204 185 148'
    : 'M24 198 Q112 198 156 154 T312 116';
  const start = inside ? [185, 148] : [24, 198];
  const end = inside ? [185, 148] : [312, 116];
  return `<svg viewBox="0 0 480 236" role="img" aria-label="${inside ? 'Quỹ đạo chạy vòng khép kín bên trong công viên' : 'Quỹ đạo chạy từ ngoài đi qua cổng vào bên trong công viên'}" style="width:100%;max-width:520px;border-radius:12px;display:block;background:#edf3fc">
    <rect width="480" height="236" fill="#edf3fc"/>
    <ellipse cx="276" cy="134" rx="172" ry="82" fill="#dce8f8" stroke="#294e91" stroke-width="4" stroke-dasharray="10 6"/>
    <!-- Cổng công viên bên trái -->
    <rect x="98" y="136" width="18" height="34" fill="#edf3fc"/>
    <circle cx="107" cy="136" r="5" fill="#294e91"/><circle cx="107" cy="170" r="5" fill="#294e91"/>
    <!-- Cây tối giản -->
    ${[[166,92],[232,72],[374,98],[402,148],[318,186]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="16" fill="#8dc4ff" opacity=".7"/><circle r="7" fill="#3b6dbb"/></g>`).join('')}
    <!-- Quỹ đạo duy nhất đang được chọn -->
    <path d="${line}" stroke="#ffffff" stroke-width="11" fill="none" stroke-linecap="round"/>
    <path d="${line}" stroke="#f59e0b" stroke-width="5" stroke-dasharray="10 8" fill="none" stroke-linecap="round"/>
    <circle cx="${start[0]}" cy="${start[1]}" r="8" fill="#294e91" stroke="#ffffff" stroke-width="3"/>
    <circle cx="${end[0]}" cy="${end[1]}" r="9" fill="#f59e0b" stroke="#ffffff" stroke-width="3"/>
  </svg>`;
}

function renderEvidenceBar(l, noteExtra = '') {
  const ev = l.ev || {};
  const items = [
    ['heard', '♫ Đã nghe'],
    ['recognized', '✓ Đã nhận diện'],
    ['rehearsed', '▶ Đã diễn tập'],
    ['classroom', '★ Đã thử trên lớp (Quang tự xác nhận)']
  ];
  return `<hr class="divider">
    <div class="eyebrow">Bằng chứng của buổi này (tách rõ 4 mức)</div>
    <p style="font-size:var(--text-xs);color:var(--ink-secondary);margin:4px 0 10px">Điểm nhận diện hay lượt nghe không thay thế bằng chứng dạy thử trên lớp. ${noteExtra}</p>
    <div class="sort-btns">${items.map(([k, lbl]) =>
      `<button class="btn-sm ${ev[k] ? 'good' : ''}" onclick="pilotEv('${k}')">${ev[k] ? '☑ ' : '☐ '}${lbl}</button>`
    ).join('')}</div>`;
}

function renderPilotSession(i, w, d, l) {
  const cfg = PILOTS[i];
  const p = l.p || {};
  let html = `<div class="act-head" style="margin-bottom:8px">
    <span class="pill">${cfg.badge} · Buổi ${pad(i + 1)} / ${TOTAL_DAYS}</span>
    <button class="btn-soft btn-sm" onclick="openSleep(${Math.floor(i / 7)})">♫ Nghe audio Tuần ${Math.floor(i / 7) + 1}</button>
  </div>
  <p style="font-size:var(--text-xs);color:var(--ink-secondary);margin:0 0 12px">${cfg.sourceNote}</p>`;

  if (cfg.kind === 'pilot-diagnose') {
    // BUỔI 1: 1 tình huống -> 1 câu hỏi A/B/C -> hình 1 quỹ đạo -> phân loại 3 nhóm -> lưu phiếu Tuần 1
    const pickedOpt = cfg.options.find(o => o.key === p.choice);
    html += `<div class="callout" style="margin-top:4px"><strong>Tình huống:</strong> ${cfg.situation}</div>
      <h2>${cfg.prompt}</h2>
      <p style="font-size:var(--text-xs);color:var(--ink-secondary)">Chạm chọn 1 hướng xử lý (không hiện màu hay nhãn đáp án trước khi chọn):</p>
      ${cfg.options.map(o => {
        const cls = p.choice === o.key ? (o.quality === 'good' ? 'good' : 'bad') : '';
        return `<button class="choice-btn ${cls}" onclick="pilotSet('choice','${o.key}')"><strong>${o.key}.</strong>&nbsp;<span>${o.text}</span></button>`;
      }).join('')}
      ${pickedOpt ? `<div class="callout ${pickedOpt.quality === 'good' ? 'callout--good' : 'callout--warn'}" role="status">
        <strong>Phân tích lựa chọn ${pickedOpt.key}:</strong> ${pickedOpt.feedback}<br>
        <strong>Bước tiếp:</strong> ${pickedOpt.next}
      </div>
      <div class="callout callout--merk"><strong>Mẫu suy luận sau khi thử:</strong> ${cfg.reasoning}</div>` : ''}

      <hr class="divider">
      <h3>Đối chiếu 2 quỹ đạo (mỗi lần chỉ nổi 1 đường — tắt nhãn đáp án)</h3>
      <div class="scene-toggle" style="margin-bottom:10px">
        <button class="${path === 0 ? 'on' : ''}" onclick="path=0;render()">Cảnh 1 (Trong vùng)</button>
        <button class="${path === 1 ? 'on' : ''}" onclick="path=1;render()">Cảnh 2 (Qua cổng vào)</button>
      </div>
      ${parkSingleTrack(path)}
      <p style="font-size:var(--text-xs);color:var(--ink-secondary);margin-top:8px">${cfg.limitNote}</p>

      <hr class="divider">
      <h3>${cfg.classifyTitle}</h3>
      ${cfg.classifyItems.map(([txt, ans], idx) => {
        const pk = p.cls?.[idx];
        return `<div class="sort-row"><div><strong>${idx + 1}.</strong> ${esc(txt)}</div><div class="sort-btns">` +
          cfg.classifyGroups.map((g, gi) => {
            let cls = 'btn-sm';
            if (p.clsChecked && pk === gi) cls += pk === ans ? ' good' : ' bad';
            else if (pk === gi) cls += ' on';
            return `<button class="${cls}" onclick="pilotClassify(${idx},${gi})">${g}</button>`;
          }).join('') + `</div></div>`;
      }).join('')}
      <div class="actions">${btn('Kiểm tra phân loại', 'pilotCheckClassify()', 'btn-soft')}</div>
      ${p.clsChecked ? `<div class="callout callout--merk" role="status">${cfg.classifyFeedback}</div>` : ''}

      <hr class="divider">
      <h3>Đầu ra lưu vào Phiếu Tuần 1 (Buổi 5 sẽ dùng lại)</h3>
      <p style="font-size:var(--text-sm);color:var(--ink-secondary)">${cfg.outputPrompt}</p>
      <div><strong>1. Câu hỏi làm rõ ý định:</strong></div>
      ${cfg.intentQs.map((q, qi) => `<button class="choice-btn ${p.intentQ === qi ? 'good' : ''}" onclick="pilotSet('intentQ',${qi})">${p.intentQ === qi ? '✓ ' : ''}${q}</button>`).join('')}
      <div style="margin-top:10px"><strong>2. Câu hỏi kiểm tra hình thức:</strong></div>
      ${cfg.formQs.map((q, qi) => `<button class="choice-btn ${p.formQ === qi ? 'good' : ''}" onclick="pilotSet('formQ',${qi})">${p.formQ === qi ? '✓ ' : ''}${q}</button>`).join('')}
      ${renderEvidenceBar(l)}`;
  } else if (cfg.kind === 'pilot-rehearse') {
    // BUỔI 5: Diễn tập 2 lượt (nối phiếu Buổi 1)
    const d1 = db.logs[0]?.p || {};
    const d1Intent = d1.intentQ != null ? PILOTS[0].intentQs[d1.intentQ] : null;
    const cmpPick = cfg.compareOpts.find(o => o.key === p.cmp);
    const r1Pick = cfg.round1.opts.find(o => o.key === p.r1);
    const r2Pick = cfg.round2.opts.find(o => o.key === p.r2);
    const trPick = cfg.transfer.opts.find(o => o.key === p.tr);

    html += `${d1Intent ? `<div class="callout callout--merk"><strong>Phiếu từ Buổi 1 đã lưu:</strong> “${esc(d1Intent)}”</div>` : ''}
      <h2>${cfg.compareTitle}</h2>
      <p>${cfg.comparePrompt}</p>
      ${cfg.compareOpts.map(o => `<button class="choice-btn ${p.cmp === o.key ? (o.quality === 'good' ? 'good' : 'bad') : ''}" onclick="pilotSet('cmp','${o.key}')"><strong>${o.key}.</strong>&nbsp;<span>${o.text}</span></button>`).join('')}
      ${cmpPick ? `<div class="callout ${cmpPick.quality === 'good' ? 'callout--good' : 'callout--warn'}">${cmpPick.feedback}</div>` : ''}

      <hr class="divider">
      <h3>${cfg.round1.title}</h3>
      <div class="callout">${cfg.round1.studentReply}</div>
      <p>${cfg.round1.prompt}</p>
      ${cfg.round1.opts.map(o => `<button class="choice-btn ${p.r1 === o.key ? (o.quality === 'good' ? 'good' : 'bad') : ''}" onclick="pilotSet('r1','${o.key}')"><strong>${o.key}.</strong>&nbsp;<span>${o.text}</span></button>`).join('')}
      ${r1Pick ? `<div class="callout ${r1Pick.quality === 'good' ? 'callout--good' : 'callout--warn'}">${r1Pick.feedback}</div>` : ''}

      <hr class="divider">
      <h3>${cfg.round2.title}</h3>
      <div class="callout">${cfg.round2.studentReply}</div>
      <p>${cfg.round2.prompt}</p>
      ${cfg.round2.opts.map(o => `<button class="choice-btn ${p.r2 === o.key ? (o.quality === 'good' ? 'good' : 'bad') : ''}" onclick="pilotSet('r2','${o.key}')"><strong>${o.key}.</strong>&nbsp;<span>${o.text}</span></button>`).join('')}
      ${r2Pick ? `<div class="callout ${r2Pick.quality === 'good' ? 'callout--good' : 'callout--warn'}">${r2Pick.feedback}</div>` : ''}

      <hr class="divider">
      <h3>${cfg.transfer.title}</h3>
      <p>${cfg.transfer.prompt}</p>
      ${cfg.transfer.opts.map(o => `<button class="choice-btn ${p.tr === o.key ? (o.quality === 'good' ? 'good' : 'bad') : ''}" onclick="pilotSet('tr','${o.key}')"><strong>${o.key}.</strong>&nbsp;<span>${o.text}</span></button>`).join('')}
      ${trPick ? `<div class="callout ${trPick.quality === 'good' ? 'callout--good' : 'callout--warn'}">${trPick.feedback}</div>` : ''}
      ${renderEvidenceBar(l, 'Hoàn thành 2 lượt giả lập = Đã diễn tập (chưa phải đã thử trên lớp).')}`;
  } else if (cfg.kind === 'pilot-phonetik') {
    // BUỔI 112: Thiết kế hoạt động khởi động ngữ âm 5 phút (Laute(r) bitte!)
    const targetObj = cfg.targets.find(t => t.id === p.target) || cfg.targets[0];
    const fixPick = cfg.fixOpts.find(o => o.key === p.fix);
    let slotRight = 0;

    html += `<h2>Thiết kế hoạt động ngữ âm 5 phút (Laute(r) bitte!)</h2>
      <p style="color:var(--ink-secondary)">Bước 1 · Chọn 1 mục tiêu ngữ âm cụ thể cho lớp học viên Việt Nam:</p>
      ${cfg.targets.map(t => `<button class="choice-btn ${(p.target || 'vokal') === t.id ? 'good' : ''}" onclick="pilotSet('target','${t.id}')"><strong>${t.label}</strong></button>`).join('')}
      <div class="callout callout--merk"><strong>Tín hiệu vận động gợi ý:</strong> ${targetObj.cue}</div>

      <hr class="divider">
      <h3>Bước 2 · Ghép đúng thao tác cho từng phút (5 phút trọn vẹn)</h3>
      ${cfg.slots.map((sl, si) => {
        // Sắp xếp ổn định nhưng không luôn đặt đáp án đúng ở đầu
        const opts = si % 2 === 0 ? [sl.distractors[0], sl.correct, sl.distractors[1]] : [sl.correct, sl.distractors[0], sl.distractors[1]];
        const chosen = p.slots?.[si];
        if (chosen === sl.correct) slotRight++;
        return `<div class="sort-row"><strong>${sl.min}</strong><div class="sort-btns" style="flex-direction:column;align-items:stretch">` +
          opts.map(txt => {
            let cls = 'choice-btn';
            if (p.slotsChecked && chosen === txt) cls += txt === sl.correct ? ' good' : ' bad';
            else if (chosen === txt) cls += ' on';
            return `<button class="${cls}" style="margin:3px 0;padding:10px 12px;font-size:var(--text-sm)" onclick="pilotPhonetikPick(${si},'${txt.replace(/'/g, "\\'")}')">${txt}</button>`;
          }).join('') + `</div></div>`;
      }).join('')}
      <div class="actions">${btn('Kiểm tra chuỗi 5 phút', 'pilotCheckPhonetik()', 'btn-primary')}</div>
      ${p.slotsChecked ? `<div class="callout ${slotRight === 5 ? 'callout--good' : 'callout--warn'}" role="status"><strong>Khớp ${slotRight}/5 phút.</strong> Chuỗi chuẩn: Nghe không nhìn chữ → Chọn tín hiệu nghe → Đối chiếu &amp; đồng thanh → Nói trong cụm → Kiểm tra cặp mới.</div>` : ''}

      <hr class="divider">
      <h3>Bước 3 · Dấu hiệu sửa lỗi đúng nguyên tắc</h3>
      <p>${cfg.fixPrompt}</p>
      ${cfg.fixOpts.map(o => `<button class="choice-btn ${p.fix === o.key ? (o.quality === 'good' ? 'good' : 'bad') : ''}" onclick="pilotSet('fix','${o.key}')"><strong>${o.key}.</strong>&nbsp;<span>${o.text}</span></button>`).join('')}
      ${fixPick ? `<div class="callout ${fixPick.quality === 'good' ? 'callout--good' : 'callout--warn'}">${fixPick.feedback}</div>` : ''}
      <p style="font-size:var(--text-xs);color:var(--ink-secondary);margin-top:10px">${cfg.audioFallbackNote}</p>
      ${renderEvidenceBar(l)}`;
  } else if (cfg.kind === 'pilot-capstone') {
    // BUỔI 126: Rà soát hồ sơ & xử lý biến cố 60 phút
    const L = db.lehr || {};
    const hasPlan = Boolean(L.topic || L.goal || L.s3);
    const cutPick = cfg.cutOpts.find(o => o.key === p.cut);

    html += `<h2>Rà soát hồ sơ &amp; Biến cố giáo án 60 phút</h2>
      <div class="callout">
        <strong>Bản nháp giáo án hiện có của Quang:</strong><br>
        ${hasPlan
          ? `<span><strong>${esc(L.topic || 'Chưa đặt tên')}</strong> (${esc(L.level || 'A1–B1')}) — Mục tiêu: ${esc(L.goal || 'Chưa ghi')}</span>`
          : `<span>Chưa thấy giáo án lưu trong Khung mẫu. Quang có thể nạp nhanh giáo án mẫu (do Mein App biên soạn) để thực hành xử lý biến cố ngay:</span><div class="actions" style="margin-top:8px">${btn('Nạp giáo án mẫu (Termin verschieben)', 'pilotLoadSamplePlan()', 'btn-soft btn-sm')}</div>`}
      </div>

      <h3>Bước 1 · Xử lý biến cố rút gọn 90′ → 60′</h3>
      <p>${cfg.constraintPrompt}</p>
      ${cfg.cutOpts.map(o => `<button class="choice-btn ${p.cut === o.key ? (o.quality === 'good' ? 'good' : 'bad') : ''}" onclick="pilotSet('cut','${o.key}')"><strong>${o.key}.</strong>&nbsp;<span>${o.text}</span></button>`).join('')}
      ${cutPick ? `<div class="callout ${cutPick.quality === 'good' ? 'callout--good' : 'callout--warn'}">${cutPick.feedback}</div>` : ''}

      <hr class="divider">
      <h3>Bước 2 · Ba câu hỏi kiểm chứng Alignment</h3>
      ${cfg.checkQuestions.map((q, qi) => `<button class="choice-btn ${p['cq' + qi] ? 'good' : ''}" onclick="pilotSet('cq${qi}',${!p['cq' + qi]})">${p['cq' + qi] ? '☑ ' : '☐ '}${q}</button>`).join('')}

      <hr class="divider">
      <h3>Bước 3 · Đánh dấu trạng thái thực tế của 5 sản phẩm hồ sơ</h3>
      <p style="font-size:var(--text-xs);color:var(--ink-secondary)">Tách rõ sản phẩm nào mới soạn, sản phẩm nào đã thử thật trên lớp, sản phẩm nào còn thiếu:</p>
      ${cfg.portfolioItems.map(it => {
        const cur = p.pf?.[it.id] || 'Còn thiếu';
        return `<div class="sort-row"><div><strong>${it.label}</strong></div><div class="sort-btns">` +
          cfg.statuses.map(st => `<button class="btn-sm ${cur === st ? 'on' : ''}" onclick="pilotPortfolioStatus('${it.id}','${st}')">${st}</button>`).join('') +
          `</div></div>`;
      }).join('')}
      ${renderEvidenceBar(l, 'Chỉ đánh dấu “Đã thử trên lớp” khi Quang đã dạy thật và quan sát phản ứng học viên.')}`;
  }

  return `<section class="sheet">${html}
    <div class="actions">
      ${btn('← Về Lộ trình', 'page(1)')}
      ${btn('Đặt lại buổi này', 'resetDay()', 'btn-sm')}
    </div>
  </section>`;
}

function renderNav() {
  const navItems = [
    ['Buổi học', '📖'], ['Lộ trình', '🗺'], ['Khung mẫu', '🧰'], ['Nghe ngủ', '♫'], ['Sổ tay', '✎']
  ];
  $('topNav').innerHTML = navItems.map(([t], j) => btn(t, `page(${j})`, 'btn-ghost' + (view === j ? ' on' : ''))).join('');
  $('bottomNav').innerHTML = navItems.map(([t, ic], j) =>
    `<button class="${view === j ? 'on' : ''}" onclick="page(${j})"><span aria-hidden="true">${ic}</span><span>${t}</span></button>`
  ).join('');
}

function render() {
  renderNav();
  const i = db.i, wIdx = Math.floor(i / 7), dIdx = i % 7;
  const w = WEEKS[wIdx], d = DAYS[dIdx], l = log(), s = l.stage, ref = REFS[w.ref];
  const doneCount = Object.values(db.logs).filter(x => x && x.done).length;

  const statusStrip = `<div class="status-strip">
    <div class="prog-wrap tabular-nums"><progress max="${TOTAL_DAYS}" value="${doneCount}"></progress><span>${doneCount} / ${TOTAL_DAYS} buổi</span></div>
    ${view === 0 ? `<div class="timer-row"><span id="clock" class="tabular-nums"></span><button id="timerBtn" class="btn-soft btn-sm" onclick="toggleTimer()"></button><button class="btn-sm" onclick="resetTime()">Đặt lại 30′</button></div>` : ''}
  </div>`;

  let body = '';

  if (view === 1) {
    // Lộ trình tổ chức theo 4 câu hỏi nghề nghiệp (giữ nguyên mã tuần 0..17 & mã buổi 0..125)
    const groups = [
      {
        title: "1. Vì sao học viên trả lời như vậy?",
        desc: "Phiếu chẩn đoán và cặp ví dụ đối chứng · Tách hiểu sai nghĩa khỏi nhớ sai mẫu.",
        ids: [0, 1, 2, 3]
      },
      {
        title: "2. Làm sao để người học tự xử lý thông tin?",
        desc: "Hình có mục tiêu, lịch hai vai, lời nghe có đính chính và động từ lệnh đọc đề.",
        ids: [4, 5, 6, 7, 9]
      },
      {
        title: "3. Tôi nên can thiệp thế nào?",
        desc: "Câu sửa lỗi đúng lúc, giảm Redeanteil, Hilfekarte, SOS-Modell và ngữ âm 5 phút.",
        ids: [8, 12, 13, 14, 15]
      },
      {
        title: "4. Cách dạy này có đáng giữ?",
        desc: "Giáo án rút gọn theo mục tiêu, biến tấu giáo trình, phiếu chấm và kế hoạch tự quan sát.",
        ids: [10, 11, 16, 17]
      }
    ];
    const renderWeek = j => {
      const wk = WEEKS[j];
      const wkDone = DAYS.filter((_, k) => db.logs[j * 7 + k]?.done).length;
      return `<details class="list-row" ${wIdx === j ? 'open' : ''}>
        <summary>Tuần ${j + 1} · ${wk.title} <small style="font-weight:400;color:var(--ink-secondary)">(${wk.dll} · ${wkDone}/7)</small></summary>
        <p style="color:var(--ink-secondary);margin:8px 0"><strong>Đầu ra:</strong> ${wk.product}</p>
        ${DAYS.map((dy, k) => {
          const idx = j * 7 + k;
          const isDone = db.logs[idx]?.done;
          const isPilot = Boolean(PILOTS[idx]);
          return `<button class="day-btn" onclick="openDay(${idx})">${isDone ? '✓ ' : ''}Buổi ${pad(idx + 1)} · ${dy[0]}${isPilot ? ' · ★ Buổi mẫu chiều sâu' : ''}<small>${wk.tasks[k]}</small></button>`;
        }).join('')}
      </details>`;
    };

    body = `<section class="sheet">
      <div class="eyebrow">Lộ trình Methodik · 4 câu hỏi nghề nghiệp · Giữ nguyên mã buổi 01–126</div>
      <h1>Học để thay đổi cách dạy trên lớp</h1>
      <div class="callout callout--merk">
        <strong>4 buổi mẫu chiều sâu để kiểm thử trước (khác nhau hoàn toàn về kỹ năng):</strong>
        <div class="actions" style="margin-top:8px">
          ${btn('Buổi 01 · Chẩn đoán', 'openDay(0)', 'btn-soft btn-sm')}
          ${btn('Buổi 05 · Diễn tập 2 lượt', 'openDay(4)', 'btn-soft btn-sm')}
          ${btn('Buổi 112 · Ngữ âm 5′', 'openDay(111)', 'btn-soft btn-sm')}
          ${btn('Buổi 126 · Rà soát 60′', 'openDay(125)', 'btn-soft btn-sm')}
        </div>
      </div>
      ${groups.map(g => `<hr class="divider"><h2>${g.title}</h2><p style="color:var(--ink-secondary)">${g.desc}</p>${g.ids.map(renderWeek).join('')}`).join('')}
    </section>`;
  } else if (view === 2) {
    // Methoden-Koffer + Lehrskizze Builder + Nguồn tham khảo
    const L = db.lehr || {};
    const phases = [
      ['1. Einstieg', '10–15′'], ['2. Erarbeitung', '20′'], ['3. Übung', '25′'], ['4. Transfer', '20′'], ['5. Sicherung', '10′']
    ];
    body = `<section class="sheet">
      <div class="eyebrow">Methoden-Koffer · Tra nhanh trước khi lên lớp</div>
      <h1>Khung chuẩn Goethe DLL 1–7</h1>
      <p style="color:var(--ink-secondary)">6 công cụ xương sống dùng trực tiếp khi soạn giáo án, đứng lớp và tự quan sát giảng dạy thay cho lớp offline.</p>
      <div class="koffer-grid">
        ${KOFFER.map(k => `<article class="koffer-item">
          <span class="pill">${k.tag}</span>
          <h3>${k.title}</h3>
          <p style="color:var(--ink-secondary);font-size:var(--text-sm)">${k.lead}</p>
          <dl>${k.items.map(([dt, dd]) => `<dt>${dt}</dt><dd>${dd}</dd>`).join('')}</dl>
        </article>`).join('')}
      </div>

      <hr class="divider">
      <div class="eyebrow">Công cụ thực hành · DLL 6</div>
      <h2>Mẫu giáo án Lehrskizze 90 phút tương tác</h2>
      <p style="color:var(--ink-secondary)">Điền trực tiếp theo chuẩn 5 pha Goethe (tự động lưu), sau đó xuất tệp Markdown để in A4 hoặc mang lên lớp.</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px">
        <label>Chủ đề buổi học<input type="text" value="${esc(L.topic || '')}" oninput="setLehr('topic',this.value)" placeholder="VD: Termin vereinbaren & verschieben"></label>
        <label>Trình độ &amp; Thời lượng<input type="text" value="${esc(L.level || '')}" oninput="setLehr('level',this.value)" placeholder="VD: A1 · 90 phút"></label>
      </div>
      <label>Mục tiêu đầu ra (Kann-Beschreibung)<input type="text" value="${esc(L.goal || '')}" oninput="setLehr('goal',this.value)" placeholder="VD: Học viên tự gọi điện dời lịch hẹn và chốt ngày mới với đồng nghiệp."></label>
      <div class="table-scroll">
        <table class="lehr-table">
          <thead><tr><th>Pha</th><th>Phút</th><th>Hoạt động GV</th><th>Hoạt động HV</th><th>Sozialform / Học liệu</th></tr></thead>
          <tbody>
            ${phases.map(([name, defT], idx) => `<tr>
              <td><strong>${name}</strong></td>
              <td style="width:82px"><input type="text" value="${esc(L['t' + idx] ?? defT)}" oninput="setLehr('t${idx}',this.value)"></td>
              <td><input type="text" value="${esc(L['l' + idx] || '')}" oninput="setLehr('l${idx}',this.value)" placeholder="GV dẫn / làm mẫu…"></td>
              <td><input type="text" value="${esc(L['s' + idx] || '')}" oninput="setLehr('s${idx}',this.value)" placeholder="HV thảo luận / đóng vai…"></td>
              <td><input type="text" value="${esc(L['m' + idx] || '')}" oninput="setLehr('m${idx}',this.value)" placeholder="PA / Kugellager / Thẻ…"></td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
      <div class="actions">${btn('Xuất Lehrskizze (.md)', 'exportLehrMd()', 'btn-primary')}</div>

      <hr class="divider">
      <div class="eyebrow">Tài liệu mở chính chủ</div>
      <h2>Bàn đọc Goethe &amp; CEFR</h2>
      ${Object.values(REFS).map(([name, url, note]) => `<div class="list-row"><a target="_blank" rel="noopener" href="${url}"><strong>${name} ↗</strong></a><p style="margin:4px 0 0;color:var(--ink-secondary);font-size:var(--text-sm)">${note}</p></div>`).join('')}
    </section>`;
  } else if (view === 3) {
    // Sleep Audio Player (Nghe trước khi ngủ)
    const wk = WEEKS[audioWeek];
    const segs = TRACKS[audioWeek] || [];
    body = `<section class="sleep-panel">
      <div class="act-head">
        <div>
          <div class="eyebrow">Podcast song ngữ Việt – Đức · Chế độ nghe trước khi ngủ</div>
          <h1 style="font-family:var(--font-display);font-size:var(--text-xl);margin:6px 0">Tuần ${audioWeek + 1} · ${wk.title}</h1>
        </div>
        <button class="btn-soft btn-sm" onclick="toggleTheme()">${document.documentElement.dataset.theme === 'night' ? '☀ Chế độ sáng' : '☾ Bật nền tối êm mắt'}</button>
      </div>
      <p style="color:var(--ink-secondary);margin-top:4px">${wk.dll} · Mỗi chương ~3–4 phút: kể tình huống lớp học, phân tích lỗi, đọc chậm câu ví dụ tiếng Đức 2 lần và chốt nguyên tắc Goethe.</p>

      <div class="sleep-controls">
        <button class="btn-primary" onclick="readVoice(${audioWeek})">▶ Nghe giọng thiết bị (Việt – Đức)</button>
        <button onclick="stopRead()">■ Dừng</button>
        <button class="btn-soft" onclick="playMp3Chapter(${audioWeek})">♫ Phát chương MP3</button>
      </div>

      <div class="sleep-controls">
        <label style="display:inline-flex;align-items:center;gap:6px;font-size:var(--text-sm)">Tốc độ:
          <select class="sleep-select" onchange="setAudioRate(this.value)">
            <option value="0.82" ${audioRate === 0.82 ? 'selected' : ''}>0.82× (Rất êm để ngủ)</option>
            <option value="0.88" ${audioRate === 0.88 ? 'selected' : ''}>0.88× (Thư giãn)</option>
            <option value="0.96" ${audioRate === 0.96 ? 'selected' : ''}>0.96× (Tự nhiên)</option>
            <option value="1.05" ${audioRate === 1.05 ? 'selected' : ''}>1.05× (Nhanh nhẹ)</option>
          </select>
        </label>
        <label style="display:inline-flex;align-items:center;gap:6px;font-size:var(--text-sm)">Hẹn tắt (Sleep Timer):
          <select class="sleep-select" onchange="setSleepTimer(this.value)">
            <option value="0" ${sleepMinutes === 0 ? 'selected' : ''}>Không hẹn</option>
            <option value="-1" ${sleepMinutes === -1 ? 'selected' : ''}>Hết chương này</option>
            <option value="15" ${sleepMinutes === 15 ? 'selected' : ''}>Sau 15 phút</option>
            <option value="30" ${sleepMinutes === 30 ? 'selected' : ''}>Sau 30 phút</option>
          </select>
        </label>
        <label style="display:inline-flex;align-items:center;gap:6px;font-size:var(--text-sm);cursor:pointer">
          <input type="checkbox" style="width:18px;height:18px" ${autoNext ? 'checked' : ''} onchange="autoNext=this.checked"> Tự chuyển chương tiếp
        </label>
      </div>

      <div id="soundMsg" class="callout" role="status" style="margin:12px 0">Sẵn sàng. Để nghe nền khi khóa màn hình điện thoại, hãy tạo <strong>Methodik-VI-DE.mp3</strong> bằng <code>Tao-MP3.cmd</code> rồi phát bằng trình phát nhạc.</div>
      <div id="sleepLeft" class="tabular-nums" style="font-size:var(--text-xs);color:var(--ink-secondary);margin-bottom:10px"></div>

      <audio controls id="mpPlayer" style="width:100%;margin:8px 0" ${mp3Src ? `src="${mp3Src}"` : ''}></audio>
      <label style="display:block;font-size:var(--text-xs);color:var(--ink-secondary);margin-bottom:12px">Hoặc chọn tệp MP3 có sẵn trên máy: <input type="file" accept="audio/*" onchange="loadLocalMp3(this)"></label>

      <details open>
        <summary>Lời bài nghe (Transkript song ngữ Tuần ${audioWeek + 1})</summary>
        <div style="margin-top:10px">
          ${segs.map(([lang, txt], idx) => `<div class="script-seg ${lang} ${speakingSeg === idx ? 'speaking' : ''}" lang="${lang}">${esc(txt)}</div>`).join('')}
        </div>
      </details>

      <hr class="divider">
      <h3>Chọn chương trong 18 tuần</h3>
      <div class="chapter-grid">
        ${WEEKS.map((item, j) => `<button class="chap-btn ${j === audioWeek ? 'on' : ''}" onclick="audioWeek=${j};stopRead();render()">${pad(j + 1)}. ${item.title}</button>`).join('')}
      </div>
    </section>`;
  } else if (view === 4) {
    // Sổ tay & Sao lưu
    const list = entries();
    const cloudBox = cloudState.user
      ? `<div class="callout callout--good"><strong>☁ Đang đồng bộ Google Cloud</strong> (${esc(cloudState.user.email)})<br><span style="font-size:var(--text-sm)">${esc(cloudState.message || 'Tiến độ tự động đồng bộ giữa Desktop, iPad và Handy.')}</span><div class="actions" style="margin-top:10px">${btn('Đồng bộ ngay', 'syncCloudNow()', 'btn-soft btn-sm')}${btn('Đăng xuất Google', 'window.MEIN_CLOUD.signOut()', 'btn-sm')}</div></div>`
      : `<div class="callout"><strong>☁ Đồng bộ đa thiết bị (Desktop · iPad · Handy)</strong><br><span style="font-size:var(--text-sm);color:var(--ink-secondary)">${cloudState.supported ? 'Đăng nhập bằng tài khoản Google của Quang để tự động đồng bộ tiến độ, điểm và bảng Lehrskizze giữa mọi thiết bị.' : 'Đang mở bằng tệp nội bộ (file://). Khi mở qua GitHub Pages, Quang có thể đăng nhập Google để đồng bộ tự động.'}</span><div class="actions" style="margin-top:10px">${btn('Đăng nhập Google để đồng bộ', 'handleCloudBtn()', 'btn-primary btn-sm')}</div></div>`;
    body = `<section class="sheet">
      <div class="eyebrow">Sổ tay cá nhân · Bảo toàn tiến độ</div>
      <h1>Nhật ký &amp; Sao lưu</h1>
      ${cloudBox}
      <p style="color:var(--ink-secondary)">Dữ liệu cũng luôn được lưu cục bộ trên trình duyệt và hỗ trợ nhập trực tiếp tệp JSON từ bản v1, v2 hoặc v3.</p>
      <div class="actions">
        ${btn('Lưu tự động ra tệp JSON', 'bindBackupFile()', 'btn-soft')}
        ${btn('Xuất Markdown', 'downloadBackup(false)', 'btn-primary')}
        ${btn('Sao lưu JSON', 'downloadBackup(true)')}
        ${btn('Nhập bản sao (v1/v2/v3)', "$('restoreFile').click()")}
        <input hidden type="file" id="restoreFile" accept=".json" onchange="restoreBackup(this)">
      </div>
      <hr class="divider">
      ${list.length ? list.map(([j, x]) => `<article class="list-row">
        <div class="act-head"><h3>Buổi ${+j + 1} · ${WEEKS[Math.floor(j / 7)].title}</h3>${btn('Mở lại buổi', `openDay(${j})`, 'btn-sm')}</div>
        <div class="text-pre" style="color:var(--ink-secondary);font-size:var(--text-sm);margin-top:6px">${esc(formatNote(+j, x))}</div>
      </article>`).join('') : '<p style="color:var(--ink-secondary)">Ghi chú và điểm trắc nghiệm đầu tiên sẽ hiển thị tại đây sau khi Quang học buổi đầu.</p>'}
    </section>`;
  } else if (PILOTS[i]) {
    // 4 buổi mẫu chiều sâu (1, 5, 112, 126): vào thẳng 1 tình huống & 1 quyết định, không banner/tab lồng nhau
    body = renderPilotSession(i, w, d, l);
  } else {
    // View 0: Các buổi còn lại trong thư viện 126 buổi
    const old = [i - 1, i - 3, i - 7].filter(j => j >= 0 && db.logs[j]?.work);
    const recallHtml = old.length ? `<details class="list-row"><summary>Ôn cách quãng (1–3–7 buổi) · Thử nhớ trước khi mở</summary>${old.map(j => `<details style="margin:8px 0 8px 12px"><summary>Buổi ${j + 1}: ${WEEKS[Math.floor(j / 7)].tasks[j % 7]}</summary><p class="text-pre">${esc(db.logs[j].work)}</p></details>`).join('')}</details>` : '';

    const hero = `<section class="hero">
      <div class="hero-copy">
        <div class="hero-eyebrow">Tuần ${pad(wIdx + 1)} / ${WEEKS.length} · ${w.dll}</div>
        <h1>${w.title}</h1>
        <p>${w.hook}</p>
      </div>
      <div class="hero-media">
        <img src="${w.img}" alt="Minh họa ${esc(w.title)}" loading="eager">
      </div>
    </section>
    <div class="scene-bar">
      <div class="scene-toggle" role="tablist" aria-label="Đối chiếu hai trạng thái">
        <button class="${path === 0 ? 'on' : ''}" onclick="path=0;render()">${w.scene[0]}</button>
        <button class="${path === 1 ? 'on' : ''}" onclick="path=1;render()">${w.scene[1]}</button>
      </div>
      <button class="btn-soft btn-sm" onclick="openSleep(${wIdx})">♫ Nghe lý thuyết tuần ${wIdx + 1}</button>
    </div>
    <p class="scene-caption" aria-live="polite"><strong>${w.scene[2 + path]}</strong> — ${w.scene[4 + path]}</p>`;

    const tabs = `<div id="stageTabs" class="stage-tabs">
      ${[['Quan sát', '3′'], ['Lý thuyết', '8′'], ['Luyện phản xạ', '14′'], ['Áp dụng', '5′']].map(([t, tm], j) =>
        `<button class="${s === j ? 'on' : ''}" onclick="stage(${j})"><span>${j + 1}. ${t}</span><small>${tm}</small></button>`
      ).join('')}
    </div>`;

    let inner = `<div class="eyebrow">Buổi ${pad(i + 1)} / ${TOTAL_DAYS} · ${d[0]}${l.done ? ' · ✓ Đã hoàn thành' : ''}</div>`;

    if (s === 0) {
      const wqIdx = warmupIndex(i), wq = QUIZ[wqIdx], wPos = qPos(wqIdx);
      inner += `<h2>${d[1]}</h2>
        <p style="color:var(--ink-secondary)"><strong>Chạm để suy luận (không cần gõ):</strong> Đổi 2 trạng thái phía trên, rồi thử đoán nhanh tình huống khởi động dưới đây trước khi mở Lý thuyết.</p>
        <div class="q-block" style="border-bottom:0;padding-top:6px">
          <span class="pill">Khởi động suy luận · Không tính điểm</span>
          <h3>${wq[0]}</h3>
          ${[0, 1].map(v => {
            const cls = l.warmup === v ? (v === wPos ? 'good' : 'bad') : '';
            return `<button class="choice-btn ${cls}" onclick="pickWarmup(${v})"><strong>${v ? 'B.' : 'A.'}</strong>&nbsp;<span>${wq[v === wPos ? 1 : 2]}</span></button>`;
          }).join('')}
          ${l.warmup != null ? `<div class="callout ${l.warmup === wPos ? 'callout--good' : 'callout--warn'}" role="status"><strong>${l.warmup === wPos ? '✓ Đúng hướng suy luận.' : 'Gợi mở cho phần Lý thuyết:'}</strong> ${wq[3]}</div>` : ''}
        </div>
        ${recallHtml}`;
    } else if (s === 1) {
      inner += `<h2>${w.title} · Góc nhìn ${d[0]}</h2>
        <div class="callout">${w.examples.map(ex => `<div class="de-line" lang="de">${ex}</div>`).join('')}</div>
        <p>${w.theory}</p>
        <div class="callout callout--merk">
          <strong>Merksatz (Chốt nhớ chuẩn Goethe):</strong> ${w.merksatz}
          <div class="actions" style="margin-top:10px">
            <button class="btn-sm ${l.savedMerk ? 'btn-primary' : 'btn-soft'}" onclick="toggleCheck('savedMerk')">${l.savedMerk ? '★ Đã lưu Merksatz vào Sổ tay' : '☆ Lưu Merksatz vào Sổ tay (1 chạm)'}</button>
          </div>
        </div>
        <hr class="divider">
        <h3>Trọng tâm kỹ năng hôm nay (${d[0]})</h3>
        <p>${d[2]}</p>
        <div class="callout"><a target="_blank" rel="noopener" href="${ref[1]}"><strong>${ref[0]} ↗</strong></a><br><span style="font-size:var(--text-sm);color:var(--ink-secondary)">${ref[2]}</span></div>`;
    } else if (s === 2) {
      inner += renderActivity(wIdx) + `<hr class="divider">
        <div class="act-head"><span class="pill">Trắc nghiệm tình huống · 3 câu</span><span class="tabular-nums" style="font-size:var(--text-sm);color:var(--ink-secondary)">Đúng lần đầu: ${qScore(i, l)}/3</span></div>
        <p style="color:var(--ink-secondary);font-size:var(--text-sm)">Chọn A hoặc B cho từng câu. Nếu chọn sai, đọc lời giải chuẩn Goethe và sửa lại để mở nút hoàn thành.</p>` +
        qIndices(i).map((qIdx, m) => {
          const q = QUIZ[qIdx], ans = l.answers?.[m], correctPos = qPos(qIdx);
          return `<div class="q-block"><small style="color:var(--ink-secondary)">Câu ${m + 1}/3 · ${m === 0 ? 'Trọng tâm hôm nay' : 'Mở rộng cùng tuần'}</small>
            <h3>${q[0]}</h3>
            ${[0, 1].map(v => {
              const cls = ans?.last === v ? (v === correctPos ? 'good' : 'bad') : '';
              return `<button class="choice-btn ${cls}" onclick="chooseQuiz(${m},${v})"><strong>${v ? 'B.' : 'A.'}</strong>&nbsp;<span>${q[v === correctPos ? 1 : 2]}</span></button>`;
            }).join('')}
            ${ans ? `<div class="callout ${ans.last === correctPos ? 'callout--good' : 'callout--warn'}" role="status"><strong>${ans.last === correctPos ? '✓ Đúng.' : 'Thử chọn lại.'}</strong> ${q[3]}</div>` : ''}
          </div>`;
        }).join('');
    } else {
      const ok = qPassed(i, l);
      const commits = [
        ['t0', '✓ Đã nắm chắc ý chính hôm nay'],
        ['t1', '✓ Sẽ thử áp dụng trên lớp / DL tuần này'],
        ['t2', '♫ Đánh dấu nghe lại audio chương này tối nay']
      ];
      inner += `<h2>${ok ? 'Tuyệt vời — đã giải đúng cả 3 câu!' : 'Hoàn tất 3 câu trắc nghiệm để chốt buổi'}</h2>
        <p class="tabular-nums">Điểm lần đầu: <strong>${qScore(i, l)} / 3</strong>${ok ? '' : ' · Quay lại chặng 3 để sửa các câu còn thiếu.'}</p>
        ${!ok ? `<div class="actions">${btn('Quay lại Luyện phản xạ', 'stage(2)', 'btn-primary')}</div>` : ''}
        <div class="callout">
          <strong>Gợi ý áp dụng trên lớp / DL (Chỉ cần đọc &amp; ngẫm)</strong>
          <p style="margin:6px 0">${w.tasks[dIdx]}</p>
          <small style="color:var(--ink-secondary)">Tiêu chí tự kiểm: ${d[3]} · ${d[4]}.</small>
        </div>
        <h3>Chốt nhanh bằng 1 chạm (không cần gõ)</h3>
        <div>${commits.map(([k, label]) => `<button class="choice-btn ${l[k] ? 'good' : ''}" onclick="toggleCheck('${k}')">${l[k] ? '☑ ' : '☐ '}${label}</button>`).join('')}</div>
        <details class="list-row" ${l.work || l.next ? 'open' : ''}><summary style="font-size:var(--text-sm);color:var(--ink-secondary)">Ghi chú riêng (chỉ dùng nếu đang ngồi máy tính)</summary>${area('work', 'Ghi chú thêm')}</details>`;
    }

    const navBtns = `<div class="actions">
      ${s > 0 ? btn('← Quay lại', `stage(${s - 1})`) : ''}
      ${s === 0 ? btn('Đọc Lý thuyết →', 'stage(1)', 'btn-primary') + btn('Vào thẳng Luyện phản xạ', 'stage(2)', 'btn-soft') : ''}
      ${s === 1 ? btn('Sang Luyện phản xạ →', 'stage(2)', 'btn-primary') : ''}
      ${s === 2 ? btn('Xem kết quả & Áp dụng →', 'stage(3)', 'btn-primary') : ''}
      ${s === 3 && (qPassed(i, l) || l.done) ? btn(l.done ? 'Sang buổi tiếp theo →' : '✓ Hoàn thành buổi học', 'finishDay()', 'btn-primary') : ''}
    </div>`;

    body = hero + tabs + `<section class="sheet">${inner}${navBtns}</section>
      <div class="actions">${btn('Đặt lại buổi này', 'resetDay()', 'btn-sm')}${btn('Sao lưu JSON', 'downloadBackup(true)', 'btn-sm')}</div>`;
  }

  $('app').innerHTML = statusStrip + body + `<p id="statusMsg" style="font-size:var(--text-xs);color:var(--ink-secondary);margin-top:18px"></p>`;
  save(true);
  tick();
}

render();
