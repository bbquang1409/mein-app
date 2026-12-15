// Mein App · Deutsch C1 (v4 UI: 15px default, 3 bottom tabs, Focus Mode, Google Cloud Sync)
const TOPICS = (window.GRAMMATIK_DATA && window.GRAMMATIK_DATA.topics) || [];
const VOCAB_DECK = window.DECK || [];

const $ = id => document.getElementById(id);
const STORAGE_KEY = 'c1-quang-v4';
const THEME_KEY = 'methodik-theme-v3';
const FONT_KEY = 'methodik-font-v4';
const esc = s => String(s ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const norm = s => String(s ?? '').trim().toLowerCase().replace(/\s+/g, ' ').replace(/[.,!?„“"']/g, '');

// Persistent progress
let db = {
  gram: {},   // key: `${topicId}:${level}` -> { done: number, correct: number, total: number }
  vocab: {},  // key: card.id -> { box: 1..3, seen: number }
  updatedAt: 0
};

let tab = 'gram';        // gram | vocab | stats | session-gram | session-vocab
let selectedTopic = TOPICS[0]?.id || '';
let selectedLevel = '1';
let vocabFilter = 'all'; // all | wort | redewendung | funktionsverb
let fontSize = 15;

// Active Focus Session state
let sess = null;

// Cloud sync state
let cloudState = { user: null, status: 'idle', message: '', supported: true };
let cloudPullDoneForUid = null;
let isApplyingRemote = false;

try {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    const p = JSON.parse(raw);
    if (p && typeof p === 'object') {
      db = { gram: p.gram || {}, vocab: p.vocab || {}, updatedAt: Number(p.updatedAt) || 0 };
    }
  }
} catch {}

// Shared Theme & Font size with Methodik
function applyTheme(t) {
  document.documentElement.dataset.theme = t === 'night' ? 'night' : 'day';
  try { localStorage.setItem(THEME_KEY, t); } catch {}
}
function toggleTheme() {
  applyTheme(document.documentElement.dataset.theme === 'night' ? 'day' : 'night');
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

function save(skipCloud = false) {
  if (!isApplyingRemote) db.updatedAt = Date.now();
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(db)); } catch {}
  if (!skipCloud && !isApplyingRemote && window.MEIN_CLOUD?.getState().user) {
    window.MEIN_CLOUD.pushDebounced('c1', db);
  }
}

function mergeCloud(remote) {
  if (!remote || typeof remote !== 'object') return;
  isApplyingRemote = true;
  const mg = { ...(db.gram || {}) };
  for (const [k, v] of Object.entries(remote.gram || {})) {
    if (!mg[k] || (v.correct || 0) >= (mg[k].correct || 0)) mg[k] = v;
  }
  const mv = { ...(db.vocab || {}) };
  for (const [k, v] of Object.entries(remote.vocab || {})) {
    if (!mv[k] || (v.box || 1) >= (mv[k].box || 1)) mv[k] = v;
  }
  db = { gram: mg, vocab: mv, updatedAt: Math.max(Number(db.updatedAt) || 0, Number(remote.updatedAt) || 0) };
  save(true);
  isApplyingRemote = false;
  render();
}

async function handleCloudAction() {
  if (!window.MEIN_CLOUD) return;
  if (cloudState.user) { tab = 'stats'; render(); }
  else { await window.MEIN_CLOUD.signIn(); }
}
async function syncCloudNow() {
  if (!window.MEIN_CLOUD || !cloudState.user) return;
  const remote = await window.MEIN_CLOUD.pull('c1');
  if (remote) mergeCloud(remote);
  await window.MEIN_CLOUD.pushNow('c1', db);
  render();
}
function bindCloud() {
  if (!window.MEIN_CLOUD) return;
  window.MEIN_CLOUD.onState(async st => {
    cloudState = st;
    if (st.user && cloudPullDoneForUid !== st.user.uid) {
      cloudPullDoneForUid = st.user.uid;
      const remote = await window.MEIN_CLOUD.pull('c1');
      if (remote) mergeCloud(remote);
      else if (Object.keys(db.gram).length || Object.keys(db.vocab).length) await window.MEIN_CLOUD.pushNow('c1', db);
    }
    if (!st.user) cloudPullDoneForUid = null;
    render();
  });
}
window.addEventListener('mein-cloud-ready', bindCloud);
if (window.MEIN_CLOUD) bindCloud();

// Navigation & Sessions
function goTab(t) { tab = t; sess = null; render(); scrollTo(0, 0); }

function startGram(topicId, lvl) {
  const topic = TOPICS.find(t => t.id === topicId);
  const items = topic?.levels?.[String(lvl)] || [];
  if (!items.length) return;
  selectedTopic = topicId;
  selectedLevel = String(lvl);
  sess = {
    mode: 'gram',
    topic,
    level: String(lvl),
    items,
    idx: 0,
    picked: null,
    input: '',
    checked: false,
    isRight: false,
    showHint: false,
    correctCount: 0,
    finished: false
  };
  tab = 'session-gram';
  render();
  scrollTo(0, 0);
}

function answerGramMc(optIdx) {
  if (!sess || sess.checked) return;
  const q = sess.items[sess.idx];
  sess.picked = optIdx;
  sess.checked = true;
  sess.isRight = optIdx === q.answer;
  if (sess.isRight) sess.correctCount++;
  render();
}

function checkGramFill() {
  if (!sess || sess.checked) return;
  const q = sess.items[sess.idx];
  const val = $('fillInput') ? $('fillInput').value : sess.input;
  sess.input = val;
  sess.checked = true;
  sess.isRight = norm(val) === norm(q.answer);
  if (sess.isRight) sess.correctCount++;
  render();
}

function nextGram() {
  if (!sess) return;
  if (sess.idx + 1 < sess.items.length) {
    sess.idx++;
    sess.picked = null;
    sess.input = '';
    sess.checked = false;
    sess.isRight = false;
    sess.showHint = false;
    render();
    scrollTo(0, 0);
  } else {
    sess.finished = true;
    const key = `${sess.topic.id}:${sess.level}`;
    const prev = db.gram[key] || { correct: 0, total: sess.items.length };
    db.gram[key] = {
      correct: Math.max(prev.correct || 0, sess.correctCount),
      lastScore: sess.correctCount,
      total: sess.items.length,
      doneAt: new Date().toLocaleDateString('vi-VN')
    };
    save();
    render();
    scrollTo(0, 0);
  }
}

// Wortschatz Sessions (Quiz Stufe 1 or Flashcard)
function filteredDeck() {
  if (vocabFilter === 'all') return VOCAB_DECK;
  return VOCAB_DECK.filter(c => c.type === vocabFilter);
}

function startVocab(mode) {
  const cards = filteredDeck();
  if (!cards.length) return;
  sess = {
    mode: mode === 'card' ? 'vocab-card' : 'vocab-quiz',
    items: cards,
    idx: 0,
    picked: null,
    checked: false,
    flipped: false,
    correctCount: 0,
    finished: false
  };
  tab = 'session-vocab';
  render();
  scrollTo(0, 0);
}

function answerVocabQuiz(optIdx) {
  if (!sess || sess.checked) return;
  const card = sess.items[sess.idx];
  sess.picked = optIdx;
  sess.checked = true;
  const ok = optIdx === card.stufe1.korrekt;
  if (ok) sess.correctCount++;
  const cur = db.vocab[card.id] || { box: 1, seen: 0 };
  db.vocab[card.id] = { box: ok ? Math.min(3, (cur.box || 1) + 1) : 1, seen: (cur.seen || 0) + 1 };
  save();
  render();
}

function rateVocabCard(knew) {
  if (!sess) return;
  const card = sess.items[sess.idx];
  const cur = db.vocab[card.id] || { box: 1, seen: 0 };
  db.vocab[card.id] = { box: knew ? Math.min(3, (cur.box || 1) + 1) : 1, seen: (cur.seen || 0) + 1 };
  if (knew) sess.correctCount++;
  save();
  nextVocab();
}

function nextVocab() {
  if (!sess) return;
  if (sess.idx + 1 < sess.items.length) {
    sess.idx++;
    sess.picked = null;
    sess.checked = false;
    sess.flipped = false;
    render();
    scrollTo(0, 0);
  } else {
    sess.finished = true;
    render();
    scrollTo(0, 0);
  }
}

function renderNav(active) {
  const items = [['gram', '📘', 'Grammatik'], ['vocab', '🗂', 'Wortschatz'], ['stats', '☰', 'Tiến độ']];
  const cloudLbl = cloudState.user ? `☁ ${cloudState.user.displayName ? cloudState.user.displayName.split(' ').slice(-1)[0] : 'Google'} ✓` : '☁ Đồng bộ';
  return {
    top: `<header class="app-top"><div class="app-top-in">
      <a class="app-brand" href="../index.html"><img src="../assets/icon-192.png?v=5" alt="" width="28" height="28" style="border-radius:7px"><span>Deutsch C1</span></a>
      <nav class="top-nav-desktop">${items.map(([k, , lbl]) => `<button class="${active === k ? 'on' : ''}" onclick="goTab('${k}')">${lbl}</button>`).join('')}</nav>
      <button class="top-pill" onclick="handleCloudAction()">${cloudLbl}</button>
    </div></header>`,
    bottom: `<nav class="bottom-3" aria-label="Điều hướng C1">${items.map(([k, ic, lbl]) => `<button class="${active === k ? 'on' : ''}" onclick="goTab('${k}')"><span>${ic}</span><span>${lbl}</span></button>`).join('')}</nav>`
  };
}

function render() {
  const root = $('root');

  // FOCUS MODE: GRAMMATIK
  if (tab === 'session-gram' && sess) {
    if (sess.finished) {
      const pct = Math.round((sess.correctCount / sess.items.length) * 100);
      root.innerHTML = `
        <header class="app-top"><div class="app-top-in">
          <button class="icon-btn" onclick="goTab('gram')" aria-label="Đóng">✕</button>
          <div class="prog-track"><div class="prog-fill" style="width:100%"></div></div>
          <span class="step-num">${sess.items.length}/${sess.items.length}</span>
        </div></header>
        <main class="stage in-lesson"><div class="stage-inner">
          <div class="kicker">${esc(sess.topic.title)} · Stufe ${sess.level}</div>
          <h1 class="title">Hoàn thành chặng luyện tập!</h1>
          <div class="quote-box"><strong>Kết quả: ${sess.correctCount} / ${sess.items.length} (${pct}%)</strong><br><span class="muted">Đã lưu tiến độ và tự đồng bộ Google Cloud.</span></div>
          ${Number(sess.level) < 5 && sess.topic.levels[String(Number(sess.level) + 1)]
            ? `<button class="opt-btn good" onclick="startGram('${sess.topic.id}',${Number(sess.level) + 1})"><span>→</span><span>Lên tiếp Stufe ${Number(sess.level) + 1}</span></button>` : ''}
        </div></main>
        <div class="dock"><div class="dock-in"><button class="cta-main" onclick="goTab('gram')">Về danh sách Grammatik</button></div></div>`;
      return;
    }

    const q = sess.items[sess.idx];
    const pct = Math.round(((sess.idx + 1) / sess.items.length) * 100);
    const subPrompt = q.question || q.task || '';
    let qBody = '';

    if (q.type === 'mc') {
      qBody = `<div class="opt-list">${q.options.map((opt, oi) => {
        let cls = 'opt-btn';
        if (sess.checked) {
          if (oi === q.answer) cls += ' good';
          else if (oi === sess.picked) cls += ' bad';
        }
        return `<button class="${cls}" onclick="answerGramMc(${oi})"><span class="opt-key">${['A', 'B', 'C', 'D'][oi]}.</span><span>${esc(opt)}</span></button>`;
      }).join('')}</div>`;
    } else {
      qBody = `<input id="fillInput" type="text" value="${esc(sess.input)}" placeholder="Nhập đáp án tiếng Đức…" oninput="sess.input=this.value" onkeydown="if(event.key==='Enter')checkGramFill()" ${sess.checked ? 'disabled' : ''}>
        <div class="chip-row">
          ${!sess.checked ? `<button class="chip on" onclick="checkGramFill()">Kiểm tra</button>` : ''}
          ${q.hint && !sess.checked ? `<button class="chip" onclick="sess.showHint=!sess.showHint;render()">${sess.showHint ? 'Ẩn gợi ý' : 'Gợi ý'}</button>` : ''}
        </div>
        ${sess.showHint && q.hint ? `<div class="fb-card warn">${esc(q.hint)}</div>` : ''}`;
    }

    const fb = sess.checked
      ? `<div class="fb-card ${sess.isRight ? 'good' : 'warn'}"><strong>${sess.isRight ? '✓ Richtig!' : 'Chưa khớp.'}</strong> ${q.type === 'fill' ? `Đáp án chuẩn: <strong>${esc(q.answer)}</strong>` : ''}${q.hint ? `<br>${esc(q.hint)}` : ''}</div>`
      : '';

    root.innerHTML = `
      <header class="app-top"><div class="app-top-in">
        <button class="icon-btn" onclick="goTab('gram')" aria-label="Thoát">✕</button>
        <div class="prog-track"><div class="prog-fill" style="width:${pct}%"></div></div>
        <span class="step-num">${sess.idx + 1}/${sess.items.length}</span>
      </div></header>
      <main class="stage in-lesson"><div class="stage-inner">
        <div class="kicker">${esc(sess.topic.title)} · Stufe ${sess.level}</div>
        <div class="quote-box">${q.prompt}</div>
        ${subPrompt ? `<h1 class="title">${esc(subPrompt)}</h1>` : ''}
        ${qBody}
        ${fb}
      </div></main>
      <div class="dock"><div class="dock-in">
        <button class="cta-main" ${sess.checked ? '' : 'disabled'} onclick="nextGram()">${sess.idx + 1 < sess.items.length ? 'Câu tiếp theo →' : 'Xem kết quả ✓'}</button>
      </div></div>`;
    return;
  }

  // FOCUS MODE: WORTSCHATZ (Quiz or Flashcard)
  if (tab === 'session-vocab' && sess) {
    if (sess.finished) {
      root.innerHTML = `
        <header class="app-top"><div class="app-top-in">
          <button class="icon-btn" onclick="goTab('vocab')" aria-label="Đóng">✕</button>
          <div class="prog-track"><div class="prog-fill" style="width:100%"></div></div>
          <span class="step-num">${sess.items.length}/${sess.items.length}</span>
        </div></header>
        <main class="stage in-lesson"><div class="stage-inner">
          <div class="kicker">Wortschatz C1</div>
          <h1 class="title">Xong lượt ôn ${sess.items.length} thẻ!</h1>
          <div class="quote-box"><strong>Đạt: ${sess.correctCount} / ${sess.items.length} thẻ</strong><br><span class="muted">Mức Leitner (Box 1–3) đã được cập nhật và đồng bộ.</span></div>
        </div></main>
        <div class="dock"><div class="dock-in"><button class="cta-main" onclick="goTab('vocab')">Về Wortschatz</button></div></div>`;
      return;
    }

    const card = sess.items[sess.idx];
    const pct = Math.round(((sess.idx + 1) / sess.items.length) * 100);
    const box = db.vocab[card.id]?.box || 1;
    let body = '', dock = '';

    if (sess.mode === 'vocab-quiz') {
      const ok = sess.picked === card.stufe1.korrekt;
      body = `<div class="kicker">Wortschatz · Box ${box}/3 · ${esc(card.stilebene || '')}</div>
        <h1 class="title">${esc(card.lemma)}</h1>
        ${card.leiter ? `<div class="quote-box"><strong>Wortschatzleiter:</strong><br>B1: ${esc(card.leiter.B1)} → B2: ${esc(card.leiter.B2)} → <strong>C1: ${esc(card.leiter.C1)}</strong></div>` : ''}
        <p class="body-txt">${esc(card.stufe1.frage)}</p>
        <div class="opt-list">${card.stufe1.optionen.map((o, oi) => {
          let cls = 'opt-btn';
          if (sess.checked) {
            if (oi === card.stufe1.korrekt) cls += ' good';
            else if (oi === sess.picked) cls += ' bad';
          }
          return `<button class="${cls}" onclick="answerVocabQuiz(${oi})"><span class="opt-key">${['A', 'B', 'C', 'D'][oi]}.</span><span>${esc(o)}</span></button>`;
        }).join('')}</div>
        ${sess.checked ? `<div class="fb-card ${ok ? 'good' : 'warn'}"><strong>Beispiel:</strong> ${esc(card.beispiel)}</div>` : ''}`;
      dock = `<button class="cta-main" ${sess.checked ? '' : 'disabled'} onclick="nextVocab()">${sess.idx + 1 < sess.items.length ? 'Thẻ tiếp theo →' : 'Hoàn thành ✓'}</button>`;
    } else {
      body = `<div class="kicker">Flashcard · Box ${box}/3 · ${esc(card.stilebene || '')}</div>
        <div class="hero-card" style="cursor:pointer" onclick="sess.flipped=!sess.flipped;render()">
          <div style="font-size:var(--fs-meta);opacity:.85">Chạm vào thẻ để lật</div>
          <h2>${esc(card.lemma)}</h2>
          ${card.bildhinweis ? `<p style="margin:0;opacity:.9">Gợi hình: ${esc(card.bildhinweis)}</p>` : ''}
        </div>
        ${sess.flipped ? `
          <div class="quote-box"><strong>Nghĩa / C1:</strong> ${esc(card.stufe1.optionen[card.stufe1.korrekt])}<br><br><strong>Beispiel:</strong> ${esc(card.beispiel)}</div>
          ${card.leiter ? `<div class="fb-card good">B1: ${esc(card.leiter.B1)} → B2: ${esc(card.leiter.B2)} → <strong>C1: ${esc(card.leiter.C1)}</strong></div>` : ''}
        ` : `<p class="muted">Thử nhớ nghĩa và đặt 1 câu trong đầu trước khi chạm lật thẻ.</p>`}`;
      dock = sess.flipped
        ? `<button class="cta-back" style="flex:1;font-size:var(--fs-body)" onclick="rateVocabCard(false)">Ôn lại (Box 1)</button><button class="cta-main" onclick="rateVocabCard(true)">Đã nhớ ✓</button>`
        : `<button class="cta-main" onclick="sess.flipped=true;render()">Lật thẻ xem đáp án</button>`;
    }

    root.innerHTML = `
      <header class="app-top"><div class="app-top-in">
        <button class="icon-btn" onclick="goTab('vocab')" aria-label="Thoát">✕</button>
        <div class="prog-track"><div class="prog-fill" style="width:${pct}%"></div></div>
        <span class="step-num">${sess.idx + 1}/${sess.items.length}</span>
      </div></header>
      <main class="stage in-lesson"><div class="stage-inner">${body}</div></main>
      <div class="dock"><div class="dock-in">${dock}</div></div>`;
    return;
  }

  // MAIN TABS: GRAMMATIK | WORTSCHATZ | TIẾN ĐỘ
  const nav = renderNav(tab);
  let mainHtml = '';

  if (tab === 'gram') {
    const curTopic = TOPICS.find(t => t.id === selectedTopic) || TOPICS[0];
    mainHtml = `
      <section class="hero-card">
        <div style="font-size:var(--fs-meta);opacity:.9;font-weight:600">Deutsch C1 · ${TOPICS.length} chủ đề · 5 bậc mỗi chủ đề</div>
        <h2>${esc(curTopic.title)}</h2>
        <p>${esc(curTopic.desc)}</p>
        <button class="hero-cta" onclick="startGram('${curTopic.id}',${selectedLevel})">Luyện Stufe ${selectedLevel} (${(curTopic.levels[selectedLevel] || []).length} câu) →</button>
      </section>

      <div class="kicker">Chọn bậc (Stufe 1 → 5) cho ${esc(curTopic.title)}</div>
      <div class="chip-row" style="margin-bottom:16px">
        ${['1', '2', '3', '4', '5'].map(lv => {
          const rec = db.gram[`${curTopic.id}:${lv}`];
          const doneTxt = rec ? ` · ${rec.correct}/${rec.total}` : '';
          return `<button class="chip ${selectedLevel === lv ? 'on' : rec ? 'good' : ''}" onclick="selectedLevel='${lv}';render()">Stufe ${lv}${doneTxt}</button>`;
        }).join('')}
      </div>

      ${curTopic.examples?.length ? `<details class="more-box" style="margin-bottom:16px">
        <summary>Xem ${curTopic.examples.length} câu ví dụ mẫu (C1)</summary>
        ${curTopic.examples.map(ex => `<div class="quote-box" style="margin:8px 0"><strong>${esc(ex.de)}</strong>${ex.note ? `<br><span class="muted">${esc(ex.note)}</span>` : ''}${ex.vi ? `<details class="more-box" style="margin-top:4px"><summary>Bedeutung einblenden</summary><p>${esc(ex.vi)}</p></details>` : ''}</div>`).join('')}
      </details>` : ''}

      <hr class="divider">
      <div class="kicker">8 chủ đề Grammatik C1</div>
      ${TOPICS.map(tp => {
        const doneLevels = ['1', '2', '3', '4', '5'].filter(lv => db.gram[`${tp.id}:${lv}`]).length;
        return `<button class="row-item" onclick="selectedTopic='${tp.id}';selectedLevel='1';render();scrollTo(0,0)">
          <div><strong>${tp.id === curTopic.id ? '● ' : ''}${esc(tp.title)}</strong><span class="muted">${esc(tp.desc)} · ${doneLevels}/5 bậc</span></div>
          <span style="color:var(--brand2);font-weight:700">→</span>
        </button>`;
      }).join('')}`;
  } else if (tab === 'vocab') {
    const cards = filteredDeck();
    const mastered = cards.filter(c => (db.vocab[c.id]?.box || 1) >= 3).length;
    mainHtml = `
      <section class="hero-card">
        <div style="font-size:var(--fs-meta);opacity:.9;font-weight:600">Wortschatz C1 · ${cards.length} thẻ (${mastered} thẻ Box 3)</div>
        <h2>Redewendungen &amp; C1-Ausdrücke</h2>
        <p>Luyện chạm 1 tay trên điện thoại: trắc nghiệm nhận diện nhanh hoặc lật Flashcard theo thang B1 → B2 → C1.</p>
        <div style="display:flex;gap:8px">
          <button class="hero-cta" onclick="startVocab('quiz')">Trắc nghiệm nhanh →</button>
          <button class="hero-cta" style="background:rgba(255,255,255,.18);color:#fff" onclick="startVocab('card')">Lật Flashcard</button>
        </div>
      </section>

      <div class="kicker">Lọc nhóm từ</div>
      <div class="chip-row" style="margin-bottom:14px">
        ${[['all', 'Tất cả (25)'], ['wort', 'Wortschatzleiter'], ['funktionsverb', 'Funktionsverben'], ['redewendung', 'Redewendungen']].map(([k, lbl]) =>
          `<button class="chip ${vocabFilter === k ? 'on' : ''}" onclick="vocabFilter='${k}';render()">${lbl}</button>`
        ).join('')}
      </div>

      ${cards.map(c => {
        const bx = db.vocab[c.id]?.box || 1;
        return `<div class="row-item" style="cursor:default">
          <div><strong>${esc(c.lemma)} <span class="muted">(${esc(c.stilebene || '')})</span></strong><span class="muted">${esc(c.beispiel)}</span></div>
          <span class="chip ${bx >= 3 ? 'good' : ''}" style="min-height:30px;padding:4px 9px">Box ${bx}</span>
        </div>`;
      }).join('')}`;
  } else {
    const gramDone = Object.keys(db.gram).length;
    const vocabMastered = Object.values(db.vocab).filter(v => (v.box || 1) >= 3).length;
    mainHtml = `
      <div class="quote-box">
        ${cloudState.user
          ? `<strong>☁ Đang đồng bộ Google Cloud (C1)</strong><br><span class="muted">${esc(cloudState.user.email)} · ${esc(cloudState.message || 'Đã đồng bộ')}</span><div class="chip-row"><button class="chip on" onclick="syncCloudNow()">Đồng bộ ngay</button><button class="chip" onclick="window.MEIN_CLOUD.signOut()">Đăng xuất</button></div>`
          : `<strong>☁ Đồng bộ đa thiết bị</strong><br><span class="muted">${cloudState.message || 'Đăng nhập Google để đồng bộ tiến độ C1 giữa Desktop, iPad và iPhone.'}</span><div class="chip-row"><button class="chip on" onclick="handleCloudAction()">Đăng nhập Google</button></div>`}
      </div>

      <div class="subhead">Tổng quan tiến độ C1</div>
      <div class="quote-box">
        <strong>Grammatik:</strong> Đã luyện ${gramDone} / ${TOPICS.length * 5} bậc (8 chủ đề)<br>
        <strong>Wortschatz:</strong> Đã thuộc vững (Box 3) ${vocabMastered} / ${VOCAB_DECK.length} thẻ
      </div>

      <div class="subhead">Cỡ chữ đọc &amp; Giao diện (dùng chung với Methodik)</div>
      <div class="chip-row">
        ${[15, 17, 19].map(px => `<button class="chip ${fontSize === px ? 'on' : ''}" onclick="setFontSize(${px})">${px}px</button>`).join('')}
        <button class="chip" onclick="toggleTheme()">${document.documentElement.dataset.theme === 'night' ? '☀ Nền sáng' : '☾ Nền tối'}</button>
      </div>`;
  }

  root.innerHTML = `${nav.top}<main class="stage"><div class="stage-inner">${mainHtml}</div></main>${nav.bottom}`;
}

render();
