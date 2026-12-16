const DL_BASE = 'https://bbquang1409.github.io/Deutsch-Lernen/';
const TOPICS = (window.GRAMMATIK_DATA && window.GRAMMATIK_DATA.topics) || [];
const WS_ORDER = ['c1-kapitel-a-c1', 'c1-kapitel-b-c1', 'c1-kapitel-c-c1', 'c1-kapitel-d-c1', 'c1-kapitel-e-c1'];
const WS_CHAPTERS = ((window.DL_WORTSCHATZ && window.DL_WORTSCHATZ.C1) || []).slice().sort((a, b) => WS_ORDER.indexOf(a.id) - WS_ORDER.indexOf(b.id));
const WS_UEBUNGEN = window.C1_WORTSCHATZ_UEBUNGEN || {};
const LEITER = (window.C1Data && window.C1Data.get('wortschatz-leiter')?.items) || [];
const UMGANG = (window.C1Data && window.C1Data.get('umgangssprache')?.items) || [];
const REDEMITTEL = (window.C1Data && window.C1Data.get('redemittel')?.items) || [];

const $ = id => document.getElementById(id);
const STORAGE_KEY = 'c1-quang-v4';
const THEME_KEY = 'methodik-theme-v3';
const FONT_KEY = 'methodik-font-v4';
const esc = s => String(s ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const norm = s => String(s ?? '').trim().toLowerCase().replace(/\s+/g, ' ').replace(/[.,!?„“"']/g, '');
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

let db = { gram: {}, cards: {}, vquiz: {}, updatedAt: 0 };
let view = 'gram';      // gram | topic | drill | vocab | vocab-group | flash | profil
let curTopicId = TOPICS[0]?.id || '';
let curVocabMod = null; // ws | rw | umg | leiter | rede
let curGroupKey = null;
let sess = null;
let fontSize = 15;

// Cloud sync
let cloudState = { user: null, status: 'idle', message: '', supported: true };
let cloudPullDoneForUid = null;
let isApplyingRemote = false;

try {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    const p = JSON.parse(raw);
    if (p && typeof p === 'object') {
      db = { gram: p.gram || {}, cards: p.cards || p.vocab || {}, vquiz: p.vquiz || {}, updatedAt: Number(p.updatedAt) || 0 };
    }
  }
} catch {}

// Shared Theme & Font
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
  const mc = { ...(db.cards || {}) };
  for (const [k, v] of Object.entries(remote.cards || remote.vocab || {})) {
    if (!mc[k] || (v.box || 1) >= (mc[k].box || 1)) mc[k] = v;
  }
  const mv = { ...(db.vquiz || {}) };
  for (const [k, v] of Object.entries(remote.vquiz || {})) {
    if (!mv[k] || (v.correct || 0) >= (mv[k].correct || 0)) mv[k] = v;
  }
  db = { gram: mg, cards: mc, vquiz: mv, updatedAt: Math.max(Number(db.updatedAt) || 0, Number(remote.updatedAt) || 0) };
  save(true);
  isApplyingRemote = false;
  render();
}
async function handleCloudAction() {
  if (!window.MEIN_CLOUD) return;
  if (cloudState.user) { view = 'profil'; render(); }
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
      else if (Object.keys(db.gram).length || Object.keys(db.cards).length) await window.MEIN_CLOUD.pushNow('c1', db);
    }
    if (!st.user) cloudPullDoneForUid = null;
    render();
  });
}
window.addEventListener('mein-cloud-ready', bindCloud);
if (window.MEIN_CLOUD) bindCloud();

// Helpers
function goView(v) { view = v; sess = null; render(); scrollTo(0, 0); }
function openTopic(id) { curTopicId = id; view = 'topic'; render(); scrollTo(0, 0); }

// Grammatik Drill
function startDrill(topicId, lvl) {
  const topic = TOPICS.find(t => t.id === topicId);
  const items = topic?.levels?.[String(lvl)] || [];
  if (!items.length) return;
  sess = {
    topic, level: String(lvl), items, idx: 0,
    picked: null, input: '', checked: false, isRight: false, showHint: false,
    correct: 0, done: false
  };
  view = 'drill';
  render();
  scrollTo(0, 0);
}
function pickMc(oi) {
  if (!sess || sess.checked) return;
  const q = sess.items[sess.idx];
  sess.picked = oi; sess.checked = true; sess.isRight = oi === q.answer;
  if (sess.isRight) sess.correct++;
  else if (window.AN_COACH) {
    window.AN_COACH.recordMistake({
      app: 'c1',
      topicId: sess.isVocabQuiz ? sess.quizKey : sess.topic.id,
      topicTitle: sess.isVocabQuiz ? sess.title : `${sess.topic.title} · Stufe ${sess.level}`,
      href: sess.isVocabQuiz ? 'c1/index.html' : `c1/index.html?topic=${encodeURIComponent(sess.topic.id)}&lvl=${sess.level}`,
      q: q.prompt || q.question || q.task || '',
      correct: q.options[q.answer],
      hint: q.hint || q.question || q.task || ''
    });
  }
  render();
}
function checkFill() {
  if (!sess || sess.checked) return;
  const q = sess.items[sess.idx];
  const val = $('fillIn') ? $('fillIn').value : sess.input;
  sess.input = val; sess.checked = true; sess.isRight = norm(val) === norm(q.answer);
  if (sess.isRight) sess.correct++;
  else if (window.AN_COACH) {
    window.AN_COACH.recordMistake({
      app: 'c1',
      topicId: sess.topic.id,
      topicTitle: `${sess.topic.title} · Stufe ${sess.level}`,
      href: `c1/index.html?topic=${encodeURIComponent(sess.topic.id)}&lvl=${sess.level}`,
      q: q.prompt || '',
      correct: q.answer,
      hint: q.hint || q.task || ''
    });
  }
  render();
}
function nextDrill() {
  if (!sess) return;
  if (sess.idx + 1 < sess.items.length) {
    sess.idx++; sess.picked = null; sess.input = ''; sess.checked = false; sess.isRight = false; sess.showHint = false;
    render();
  } else {
    sess.done = true;
    if (sess.isVocabQuiz) {
      db.vquiz ??= {};
      const prev = db.vquiz[sess.quizKey] || { correct: 0 };
      db.vquiz[sess.quizKey] = { correct: Math.max(prev.correct || 0, sess.correct), total: sess.items.length };
      save();
      if (window.AN_COACH) {
        window.AN_COACH.recordResult({
          key: 'c1v:' + sess.quizKey,
          app: 'c1',
          title: sess.title,
          sub: 'Wortschatz C1',
          href: 'c1/index.html',
          score: sess.correct,
          total: sess.items.length
        });
      }
      render();
      return;
    }
    const k = `${sess.topic.id}:${sess.level}`;
    const prev = db.gram[k] || { correct: 0 };
    db.gram[k] = { correct: Math.max(prev.correct || 0, sess.correct), total: sess.items.length };
    save();
    if (window.AN_COACH) {
      window.AN_COACH.recordResult({
        key: 'c1:' + k,
        app: 'c1',
        title: `${sess.topic.title} · Stufe ${sess.level}`,
        sub: sess.topic.tag || 'Deutsch C1',
        href: `c1/index.html?topic=${encodeURIComponent(sess.topic.id)}&lvl=${sess.level}`,
        score: sess.correct,
        total: sess.items.length
      });
    }
    render();
  }
}

function buildShuffledMc(prompt, opts, correctIdx, hint, extra = {}) {
  const indexed = opts.map((text, idx) => ({ text, isCorrect: idx === correctIdx }));
  const mixed = shuffle(indexed);
  return {
    type: 'mc',
    prompt,
    options: mixed.map(x => x.text),
    answer: mixed.findIndex(x => x.isCorrect),
    hint,
    ...extra
  };
}

function startVocabQuiz(mod, groupKey) {
  curGroupKey = groupKey;
  let title = '', items = [], backView = 'vocab-group';

  if (mod === 'ws') {
    const pack = WS_UEBUNGEN[groupKey];
    if (!pack || !pack.items?.length) return;
    title = `${pack.title} · Übung`;
    items = pack.items.map(it => buildShuffledMc(esc(it.q), it.opts, it.ans, it.hint));
  } else if (mod === 'rw') {
    const rwTopics = window.DL_REDEWENDUNGEN_TOPICS || [];
    const rwAll = window.DL_REDEWENDUNGEN || [];
    const tp = rwTopics.find(t => t.id === groupKey);
    const pool = rwAll.filter(x => x.topic === groupKey && x.defDe && x.term);
    if (pool.length < 4) return;
    title = `${tp ? tp.title : groupKey} · Übung`;
    const picked = shuffle(pool).slice(0, Math.min(12, pool.length));
    items = picked.map((entry, idx) => {
      const distractors = shuffle(pool.filter(x => x.id !== entry.id)).slice(0, 3);
      const exDe = entry.examples?.[0]?.de || '';
      const imgUrl = entry.img ? DL_BASE + entry.img : '';
      if (idx % 2 === 0) {
        return buildShuffledMc(
          `Was bedeutet <em>„${esc(entry.term)}“</em>?`,
          [entry.defDe, ...distractors.map(d => d.defDe)],
          0,
          exDe ? `Beispiel: ${exDe}` : entry.defDe,
          { img: imgUrl }
        );
      }
      return buildShuffledMc(
        `Welcher Ausdruck passt zu: <em>„${esc(entry.defDe)}“</em>?`,
        [entry.term, ...distractors.map(d => d.term)],
        0,
        exDe ? `Beispiel: ${exDe}` : `${entry.term} — ${entry.defDe}`,
        { img: imgUrl }
      );
    });
  } else if (mod === 'umg') {
    const pool = UMGANG.filter(x => x.theme === groupKey);
    if (pool.length < 4) return;
    title = `${groupKey} · Übung`;
    const picked = shuffle(pool).slice(0, Math.min(8, pool.length));
    items = picked.map(entry => {
      const distractors = shuffle(pool.filter(x => x !== entry)).slice(0, 3);
      return buildShuffledMc(
        `Gehobene C1-Form für: <em>„${esc(entry.casual)}“</em>`,
        [entry.formal, ...distractors.map(d => d.formal)],
        0,
        entry.note || ''
      );
    });
  } else if (mod === 'rede') {
    const pool = REDEMITTEL.filter(x => x.func === groupKey);
    const otherPool = REDEMITTEL.filter(x => x.func !== groupKey);
    if (!pool.length || otherPool.length < 3) return;
    title = `${groupKey} · Übung`;
    const picked = shuffle(pool).slice(0, Math.min(8, pool.length));
    items = picked.map(entry => {
      const distractors = shuffle(otherPool).slice(0, 3);
      return buildShuffledMc(
        `Welche Wendung passt für: <em>${esc(entry.func)}</em>?${entry.note ? `<br><span class="meta">${esc(entry.note)}</span>` : ''}`,
        [entry.phrase, ...distractors.map(d => d.phrase)],
        0,
        entry.examples?.[0] || entry.note || ''
      );
    });
  } else if (mod === 'leiter') {
    if (LEITER.length < 4) return;
    title = 'Wortschatz-Leiter (B1 → C1) · Übung';
    backView = 'vocab';
    const picked = shuffle(LEITER).slice(0, Math.min(12, LEITER.length));
    items = picked.map(entry => {
      const distractors = shuffle(LEITER.filter(x => x !== entry)).slice(0, 3);
      return buildShuffledMc(
        `C1-Entsprechung für (B1): <em>„${esc(entry.b1)}“</em>`,
        [entry.c1, ...distractors.map(d => d.c1)],
        0,
        `B1: ${entry.b1} → B2: ${entry.b2} → C1: ${entry.c1}${entry.def ? ' · ' + entry.def : ''}`
      );
    });
  }

  if (!items.length) return;
  sess = {
    isVocabQuiz: true,
    quizKey: `${mod}:${groupKey}`,
    mod,
    groupKey,
    title,
    backView,
    items,
    idx: 0,
    picked: null,
    input: '',
    checked: false,
    isRight: false,
    showHint: false,
    correct: 0,
    done: false
  };
  view = 'drill';
  render();
  scrollTo(0, 0);
}

function openVocabMod(mod) {
  curVocabMod = mod;
  if (mod === 'leiter') {
    const cards = LEITER.map((it, idx) => ({
      id: 'lt:' + idx,
      tag: 'Wortschatz-Leiter · B1 → C1',
      front: it.b1,
      subFront: 'Wie lautet die C1-Form?',
      backMain: `B1: ${it.b1}\nB2: ${it.b2}\nC1: ${it.c1}`,
      def: it.def,
      examples: it.examples || [],
      vn: it.vn || ''
    }));
    startFlash('Wortschatz-Leiter (B1 → C1)', cards, 'vocab');
    return;
  }
  view = 'vocab-group';
  render();
  scrollTo(0, 0);
}

function startGroupFlash(mod, groupKey) {
  curGroupKey = groupKey;
  let title = '', cards = [];
  if (mod === 'ws') {
    const ch = WS_CHAPTERS.find(c => c.id === groupKey);
    if (!ch) return;
    title = ch.title;
    cards = ch.words.map((w, idx) => ({
      id: `${ch.id}:${idx}`,
      tag: `Wortschatz C1 · ${ch.title}`,
      front: (w.art ? w.art + ' ' : '') + w.word,
      subFront: 'Bedeutung im Kopf formulieren',
      def: w.def,
      vn: w.vn || ''
    }));
  } else if (mod === 'rw') {
    const rwTopics = window.DL_REDEWENDUNGEN_TOPICS || [];
    const rwAll = window.DL_REDEWENDUNGEN || [];
    const tp = rwTopics.find(t => t.id === groupKey);
    const list = rwAll.filter(x => x.topic === groupKey);
    title = tp ? tp.title : groupKey;
    cards = list.map(x => ({
      id: 'rw:' + x.id,
      tag: `${x.level || 'C1'} · ${x.register || 'ugs.'}`,
      front: x.term,
      img: x.img ? DL_BASE + x.img : '',
      def: x.defDe,
      examples: (x.examples || []).map(e => e.de),
      vn: x.meaningVi || ''
    }));
  } else if (mod === 'umg') {
    title = groupKey;
    cards = UMGANG.filter(x => x.theme === groupKey).map((x, idx) => ({
      id: `umg:${groupKey}:${idx}`,
      tag: `Umgangssprache → Gehoben`,
      front: `„${x.casual}“`,
      subFront: 'Wie formuliert man das gehoben / formell?',
      backMain: x.formal,
      def: x.note,
      vn: x.vn || ''
    }));
  } else if (mod === 'rede') {
    title = groupKey;
    cards = REDEMITTEL.filter(x => x.func === groupKey).map((x, idx) => ({
      id: `rm:${groupKey}:${idx}`,
      tag: `Redemittel · ${x.register || 'neutral'}`,
      front: x.phrase,
      subFront: 'Wann und wie setzt man diese Wendung ein?',
      def: x.note,
      examples: x.examples || [],
      vn: x.vn || ''
    }));
  }
  startFlash(title, cards, 'vocab-group');
}

function startFlash(title, cards, backView) {
  if (!cards.length) return;
  sess = { title, cards, idx: 0, flipped: false, showVn: false, known: 0, done: false, backView };
  view = 'flash';
  render();
  scrollTo(0, 0);
}
function rateFlash(knew) {
  if (!sess) return;
  const c = sess.cards[sess.idx];
  const cur = db.cards[c.id] || { box: 1 };
  db.cards[c.id] = { box: knew ? Math.min(3, (cur.box || 1) + 1) : 1 };
  if (knew) sess.known++;
  save();
  if (sess.idx + 1 < sess.cards.length) {
    sess.idx++; sess.flipped = false; sess.showVn = false;
  } else {
    sess.done = true;
  }
  render();
  scrollTo(0, 0);
}

const SVG_IC = {
  gram: '<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  vocab: '<svg viewBox="0 0 24 24"><rect x="2" y="6" width="16" height="14" rx="2"/><path d="M6 6V4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-2"/></svg>',
  profil: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 14.5-4 16 0"/></svg>'
};

function renderChrome(active) {
  const tabs = [['gram', SVG_IC.gram, 'Grammatik'], ['vocab', SVG_IC.vocab, 'Wortschatz'], ['profil', SVG_IC.profil, 'Profil']];
  const isAuth = !!(cloudState && cloudState.user);
  return {
    top: `<header class="top"><div class="top-in">
      <a class="hub-back" href="../index.html" aria-label="Start">MC</a>
      <div class="seg-branch">
        <a href="../methodik/index.html">Methodik</a>
        <span class="on">Deutsch C1</span>
      </div>
      <nav class="top-nav-desk">${tabs.map(([k, , lbl]) => `<button class="${active === k ? 'on' : ''}" onclick="goView('${k}')">${lbl}</button>`).join('')}</nav>
      <button class="cloud-mini" onclick="goView('profil')"><i class="${isAuth ? 'on' : ''}"></i><span>Cloud</span></button>
    </div></header>`,
    bottom: `<nav class="bottom" aria-label="Navigation">${tabs.map(([k, ic, lbl]) => `<button class="${active === k ? 'on' : ''}" ${active === k ? 'aria-current="page"' : ''} onclick="goView('${k}')">${ic}<span>${lbl}</span></button>`).join('')}</nav>`
  };
}

function render() {
  const root = $('root');
  document.body.classList.toggle('in-focus-mode', view === 'drill' || view === 'flash');
  if (window.AN_COACH) window.AN_COACH.refresh();

  // 1. FOCUS MODE: GRAMMATIK DRILL
  if (view === 'drill' && sess) {
    const closeTarget = sess.isVocabQuiz ? (sess.backView || 'vocab-group') : 'topic';
    const topLabel = sess.isVocabQuiz ? sess.title : `${sess.topic.title} · Stufe ${sess.level}`;
    if (sess.done) {
      const pct = Math.round((sess.correct / sess.items.length) * 100);
      root.innerHTML = `
        <header class="top"><div class="top-in">
          <button class="icon-btn" onclick="goView('${closeTarget}')" aria-label="Schließen">✕</button>
          <div class="prog-track"><div class="prog-fill" style="width:100%"></div></div>
          <span class="counter">${sess.items.length}/${sess.items.length}</span>
        </div></header>
        <main class="stage focus"><div class="inner">
          <div class="label">${esc(topLabel)}</div>
          <h1 class="h1">${sess.isVocabQuiz ? 'Übung abgeschlossen' : 'Stufe abgeschlossen'}</h1>
          <div class="stat-grid">
            <div class="stat-box"><div class="stat-num">${sess.correct}/${sess.items.length}</div><div class="meta">Richtig</div></div>
            <div class="stat-box"><div class="stat-num">${pct} %</div><div class="meta">Quote</div></div>
          </div>
          ${sess.isVocabQuiz
            ? `<button class="unit-card" onclick="startVocabQuiz('${sess.mod}','${String(sess.groupKey).replace(/'/g, "\\'")}')"><div class="unit-head"><span class="unit-title">Neue Runde starten</span><span>↻</span></div></button>`
            : (Number(sess.level) < 5 && sess.topic.levels[String(Number(sess.level) + 1)]
              ? `<button class="unit-card" onclick="startDrill('${sess.topic.id}',${Number(sess.level) + 1})"><div class="unit-head"><span class="unit-title">Weiter mit Stufe ${Number(sess.level) + 1}</span><span>→</span></div></button>` : '')}
        </div></main>
        <div class="dock"><div class="dock-in"><button class="cta" onclick="goView('${closeTarget}')">Zurück</button></div></div>`;
      return;
    }

    const q = sess.items[sess.idx];
    const pct = Math.round(((sess.idx + 1) / sess.items.length) * 100);
    const subQ = q.question || q.task || '';
    const dockCls = !sess.checked ? 'dock' : sess.isRight ? 'dock good' : 'dock bad';
    let body = '';
    if (q.type === 'mc') {
      body = `<div class="opt-list">${q.options.map((o, oi) => {
        let c = 'opt';
        if (sess.checked) {
          if (oi === q.answer) c += ' good';
          else if (oi === sess.picked) c += ' bad';
        }
        return `<button class="${c}" onclick="pickMc(${oi})">${esc(o)}</button>`;
      }).join('')}</div>`;
    } else {
      body = `<input id="fillIn" class="fill-input" type="text" value="${esc(sess.input)}" placeholder="Antwort eingeben …" oninput="sess.input=this.value" onkeydown="if(event.key==='Enter')checkFill()" ${sess.checked ? 'disabled' : ''}>
        ${q.hint && !sess.checked ? `<button class="vn-toggle" onclick="sess.showHint=!sess.showHint;render()">${sess.showHint ? 'Hinweis ausblenden' : 'Hinweis'}</button>` : ''}
        ${sess.showHint && q.hint && !sess.checked ? `<p class="meta" style="margin-top:8px">${esc(q.hint)}</p>` : ''}`;
    }

    const dockBtn = q.type === 'fill' && !sess.checked
      ? `<button class="cta" onclick="checkFill()">Prüfen</button>`
      : `<button class="cta" ${sess.checked ? '' : 'disabled'} onclick="nextDrill()">${sess.idx + 1 < sess.items.length ? 'Weiter' : 'Ergebnis anzeigen'}</button>`;

    root.innerHTML = `
      <header class="top"><div class="top-in">
        <button class="icon-btn" onclick="goView('${closeTarget}')" aria-label="Abbrechen">✕</button>
        <div class="prog-track"><div class="prog-fill" style="width:${pct}%"></div></div>
        <span class="counter">${sess.idx + 1}/${sess.items.length}</span>
      </div></header>
      <main class="stage focus"><div class="inner">
        <div class="label">${esc(topLabel)}</div>
        <div class="prompt-card">${q.img ? `<img class="drill-img" src="${q.img}" alt="">` : ''}${q.prompt}</div>
        ${subQ ? `<h1 class="h1">${esc(subQ)}</h1>` : ''}
        ${body}
      </div></main>
      <div class="${dockCls}"><div class="dock-in">
        ${sess.checked ? `<div class="dock-msg">${sess.isRight ? '✓ Richtig' : 'Nicht ganz'}${q.type === 'fill' && !sess.isRight ? ` — Lösung: ${esc(q.answer)}` : ''}${q.hint ? ` · ${esc(q.hint)}` : ''}</div>` : ''}
        ${dockBtn}
      </div></div>`;
    window.INLINE_GLOSS?.enhance(root.querySelector('.prompt-card'));
    return;
  }

  // 2. FOCUS MODE: FLASHCARD (Wortschatz / Redewendungen + Bilder / Umgangssprache / Leiter / Redemittel)
  if (view === 'flash' && sess) {
    if (sess.done) {
      root.innerHTML = `
        <header class="top"><div class="top-in">
          <button class="icon-btn" onclick="goView('${sess.backView}')">✕</button>
          <div class="prog-track"><div class="prog-fill" style="width:100%"></div></div>
          <span class="counter">${sess.cards.length}/${sess.cards.length}</span>
        </div></header>
        <main class="stage focus"><div class="inner">
          <div class="label">${esc(sess.title)}</div>
          <h1 class="h1">Durchgang beendet</h1>
          <div class="stat-grid">
            <div class="stat-box"><div class="stat-num">${sess.known}/${sess.cards.length}</div><div class="meta">Gewusst</div></div>
            <div class="stat-box"><div class="stat-num">${Math.round((sess.known / sess.cards.length) * 100)} %</div><div class="meta">Quote</div></div>
          </div>
        </div></main>
        <div class="dock"><div class="dock-in"><button class="cta" onclick="goView('${sess.backView}')">Zurück</button></div></div>`;
      return;
    }

    const c = sess.cards[sess.idx];
    const pct = Math.round(((sess.idx + 1) / sess.cards.length) * 100);
    const box = db.cards[c.id]?.box || 1;

    root.innerHTML = `
      <header class="top"><div class="top-in">
        <button class="icon-btn" onclick="goView('${sess.backView}')">✕</button>
        <div class="prog-track"><div class="prog-fill" style="width:${pct}%"></div></div>
        <span class="counter">${sess.idx + 1}/${sess.cards.length}</span>
      </div></header>
      <main class="stage focus"><div class="inner">
        <div class="label">${esc(c.tag)} · Box ${box}/3</div>
        <div class="flash-card" onclick="if(!sess.flipped){sess.flipped=true;render()}">
          ${c.img ? `<img class="flash-img" src="${c.img}" alt="${esc(c.front)}" loading="eager">` : ''}
          <div class="flash-word">${esc(c.front)}</div>
          ${!sess.flipped ? `<div class="meta">${esc(c.subFront || 'Antippen zum Aufdecken')}</div>` : `
            ${c.backMain ? `<div class="flash-box" style="white-space:pre-line"><strong>${esc(c.backMain)}</strong></div>` : ''}
            ${c.def ? `<p class="txt" style="margin:0">${esc(c.def)}</p>` : ''}
            ${c.examples?.length ? `<div class="flash-box">${c.examples.map(ex => `<div>• ${esc(ex)}</div>`).join('')}</div>` : ''}
            ${c.vn ? `<button class="vn-toggle" onclick="event.stopPropagation();sess.showVn=!sess.showVn;render()">${sess.showVn ? 'Übersetzung ausblenden' : 'Übersetzung einblenden'}</button>${sess.showVn ? `<div class="meta">${esc(c.vn)}</div>` : ''}` : ''}
          `}
        </div>
      </div></main>
      <div class="dock"><div class="dock-in">
        ${sess.flipped
          ? `<div class="cta-row"><button class="cta-sec" onclick="rateFlash(false)">Nochmals</button><button class="cta" onclick="rateFlash(true)">Gewusst ✓</button></div>`
          : `<button class="cta" onclick="sess.flipped=true;render()">Antwort zeigen</button>`}
      </div></div>`;
    return;
  }

  // 3. TOPIC DETAIL (Stufe 1–5)
  if (view === 'topic') {
    const tp = TOPICS.find(t => t.id === curTopicId) || TOPICS[0];
    const nav = renderChrome('gram');
    const stufenMeta = [
      'Stufe 1 · Erkennen',
      'Stufe 2 · Anwenden',
      'Stufe 3 · Lückentext',
      'Stufe 4 · Komplexe Strukturen',
      'Stufe 5 · C1-Schreibstil'
    ];
    root.innerHTML = `
      <header class="top"><div class="top-in">
        <button class="icon-btn" onclick="goView('gram')" aria-label="Zurück">←</button>
        <span class="top-title">${esc(tp.title)}</span>
      </div></header>
      <main class="stage"><div class="inner">
        <p class="meta" style="margin:0 0 14px">${esc(tp.desc)}</p>
        <div class="unit-list">
          ${['1', '2', '3', '4', '5'].map((lv, idx) => {
            const count = (tp.levels[lv] || []).length;
            const rec = db.gram[`${tp.id}:${lv}`];
            return `<button class="unit-card" onclick="startDrill('${tp.id}',${lv})">
              <div class="unit-head"><span class="unit-title">${stufenMeta[idx]}</span><span class="counter">${rec ? `✓ ${rec.correct}/${rec.total}` : '→'}</span></div>
              <div class="meta">${count} Aufgaben</div>
            </button>`;
          }).join('')}
        </div>
      </div></main>
      ${nav.bottom}`;
    return;
  }

  if (view === 'vocab-group') {
    const nav = renderChrome('vocab');
    let heading = '', listHtml = '';
    if (curVocabMod === 'ws') {
      heading = 'Wortschatz C1 · Kapitel A–E & K';
      const kapCards = WS_CHAPTERS.map(ch => {
        const pack = WS_UEBUNGEN[ch.id];
        const rec = db.vquiz?.[`ws:${ch.id}`];
        return `<div class="unit-card static">
          <div class="unit-head"><span class="unit-title">${esc(pack ? pack.title : ch.title)}</span><span class="counter">${rec ? `✓ ${rec.correct}/${rec.total}` : `${ch.words.length} Wörter`}</span></div>
          ${pack ? `<div class="meta">${esc(pack.desc)}</div>` : ''}
          <div class="unit-actions">
            <button class="act-btn" onclick="startGroupFlash('ws','${ch.id}')">Karten (${ch.words.length})</button>
            <button class="act-btn pri" onclick="startVocabQuiz('ws','${ch.id}')">Übung (${pack ? pack.items.length : 0}) →</button>
          </div>
        </div>`;
      }).join('');
      const packK = WS_UEBUNGEN['c1-kapitel-k-c1'];
      const recK = db.vquiz?.['ws:c1-kapitel-k-c1'];
      const cardK = packK ? `<div class="unit-card static">
        <div class="unit-head"><span class="unit-title">${esc(packK.title)}</span><span class="counter">${recK ? `✓ ${recK.correct}/${recK.total}` : `${packK.items.length} Aufgaben`}</span></div>
        <div class="meta">${esc(packK.desc)}</div>
        <div class="unit-actions single">
          <button class="act-btn pri" onclick="startVocabQuiz('ws','c1-kapitel-k-c1')">Übung (${packK.items.length}) →</button>
        </div>
      </div>` : '';
      listHtml = kapCards + cardK;
    } else if (curVocabMod === 'rw') {
      heading = 'Redewendungen & Umgangssprache (539)';
      const rwTopics = window.DL_REDEWENDUNGEN_TOPICS || [];
      const rwAll = window.DL_REDEWENDUNGEN || [];
      listHtml = rwTopics.length
        ? rwTopics.map(t => {
            const cnt = rwAll.filter(x => x.topic === t.id).length;
            const rec = db.vquiz?.[`rw:${t.id}`];
            return `<div class="unit-card static">
              <div class="unit-head"><span class="unit-title">${t.num}. ${esc(t.title)}</span><span class="counter">${rec ? `✓ ${rec.correct}/${rec.total}` : `${cnt} Einträge`}</span></div>
              <div class="meta">Mit Illustrationen, Erklärungen &amp; Kontextbeispielen</div>
              <div class="unit-actions">
                <button class="act-btn" onclick="startGroupFlash('rw','${t.id}')">Karten (${cnt})</button>
                <button class="act-btn pri" onclick="startVocabQuiz('rw','${t.id}')">Übung (12) →</button>
              </div>
            </div>`;
          }).join('')
        : `<div class="unit-card static"><div class="unit-title">Daten werden geladen …</div><div class="meta">Internetverbindung erforderlich.</div></div>`;
    } else if (curVocabMod === 'umg') {
      heading = 'Umgangssprache → Gehoben';
      const themes = [...new Set(UMGANG.map(x => x.theme))];
      listHtml = themes.map(th => {
        const cnt = UMGANG.filter(x => x.theme === th).length;
        const safeTh = th.replace(/'/g, "\\'");
        const rec = db.vquiz?.[`umg:${th}`];
        return `<div class="unit-card static">
          <div class="unit-head"><span class="unit-title">${esc(th)}</span><span class="counter">${rec ? `✓ ${rec.correct}/${rec.total}` : `${cnt} Paare`}</span></div>
          <div class="unit-actions">
            <button class="act-btn" onclick="startGroupFlash('umg','${safeTh}')">Karten (${cnt})</button>
            <button class="act-btn pri" onclick="startVocabQuiz('umg','${safeTh}')">Übung →</button>
          </div>
        </div>`;
      }).join('');
    } else if (curVocabMod === 'rede') {
      heading = 'Redemittel für Diskussionen';
      const funcs = [...new Set(REDEMITTEL.map(x => x.func))];
      listHtml = funcs.map(fn => {
        const cnt = REDEMITTEL.filter(x => x.func === fn).length;
        const safeFn = fn.replace(/'/g, "\\'");
        const rec = db.vquiz?.[`rede:${fn}`];
        return `<div class="unit-card static">
          <div class="unit-head"><span class="unit-title">${esc(fn)}</span><span class="counter">${rec ? `✓ ${rec.correct}/${rec.total}` : `${cnt} Phrasen`}</span></div>
          <div class="unit-actions">
            <button class="act-btn" onclick="startGroupFlash('rede','${safeFn}')">Karten (${cnt})</button>
            <button class="act-btn pri" onclick="startVocabQuiz('rede','${safeFn}')">Übung →</button>
          </div>
        </div>`;
      }).join('');
    }

    root.innerHTML = `
      <header class="top"><div class="top-in">
        <button class="icon-btn" onclick="goView('vocab')" aria-label="Zurück">←</button>
        <span class="top-title">${esc(heading)}</span>
      </div></header>
      <main class="stage"><div class="inner"><div class="unit-list">${listHtml}</div></div></main>
      ${nav.bottom}`;
    return;
  }

  // 5. MAIN TABS (Grammatik · Wortschatz · Profil)
  const nav = renderChrome(view);
  let mainHtml = '';

  if (view === 'gram') {
    mainHtml = `
      <div class="label">Grammatik C1 · ${TOPICS.length} Themen</div>
      <div class="unit-list">
        ${TOPICS.map(tp => {
          const done = ['1', '2', '3', '4', '5'].filter(lv => db.gram[`${tp.id}:${lv}`]).length;
          return `<button class="unit-card" onclick="openTopic('${tp.id}')">
            <div class="unit-head"><span class="unit-title">${esc(tp.title)}</span><span class="counter">${done}/5</span></div>
            <div class="meta">${esc(tp.desc)}</div>
            <div class="unit-bar"><i style="width:${done * 20}%"></i></div>
          </button>`;
        }).join('')}
      </div>`;
  } else if (view === 'vocab') {
    const wsTotal = WS_CHAPTERS.reduce((s, c) => s + c.words.length, 0);
    const wsExTotal = Object.values(WS_UEBUNGEN).reduce((s, p) => s + (p.items?.length || 0), 0);
    const rwCount = (window.DL_REDEWENDUNGEN || []).length || 539;
    const mods = [
      ['ws', 'Wortschatz C1 · Kapitel A–E & K', `${wsTotal} Wörter · ${wsExTotal} Übungen (Kollokationen, Redewendungen & Wortbildung)`, '6 Kapitel'],
      ['rw', 'Redewendungen & Umgangssprache', `${rwCount} Wendungen mit Illustrationen, Erklärungen & Übungen`, '9 Themen'],
      ['umg', 'Umgangssprache → Gehoben', 'Alltagsdeutsch in formelles C1-Deutsch umwandeln (Karten & Übung)', `${UMGANG.length} Paare`],
      ['rede', 'Redemittel für Diskussionen', 'Strukturierte Wendungen für mündliche Prüfungen (Karten & Übung)', `${REDEMITTEL.length} Phrasen`]
    ];
    const recLt = db.vquiz?.['leiter:all'];
    mainHtml = `
      <div class="label">Wortschatz &amp; Ausdruck · C1</div>
      <div class="unit-list">
        ${mods.map(([id, t, sub, cnt]) => `<button class="unit-card" onclick="openVocabMod('${id}')">
          <div class="unit-head"><span class="unit-title">${t}</span><span class="counter">${cnt}</span></div>
          <div class="meta">${sub}</div>
        </button>`).join('')}
        <div class="unit-card static">
          <div class="unit-head"><span class="unit-title">Wortschatz-Leiter (B1 → B2 → C1)</span><span class="counter">${recLt ? `✓ ${recLt.correct}/${recLt.total}` : `${LEITER.length} Stufen`}</span></div>
          <div class="meta">Ausdrucksweise gezielt auf C1-Niveau heben</div>
          <div class="unit-actions">
            <button class="act-btn" onclick="openVocabMod('leiter')">Karten (${LEITER.length})</button>
            <button class="act-btn pri" onclick="startVocabQuiz('leiter','all')">Übung (12) →</button>
          </div>
        </div>
      </div>`;
  } else {
    const gDone = Object.keys(db.gram).length;
    const cSafe = Object.values(db.cards).filter(x => (x.box || 1) >= 3).length;
    mainHtml = `
      <div class="label">Fortschritt &amp; Einstellungen</div>
      <div class="stat-grid">
        <div class="stat-box"><div class="stat-num">${gDone}/${TOPICS.length * 5}</div><div class="meta">Grammatik-Stufen</div></div>
        <div class="stat-box"><div class="stat-num">${cSafe}</div><div class="meta">Karten sicher (Box 3)</div></div>
      </div>
      <div class="unit-card" style="cursor:default;margin-bottom:10px">
        <div class="unit-head"><span class="unit-title">Google-Synchronisierung</span><span class="counter">${cloudState.user ? 'Aktiv' : 'Aus'}</span></div>
        <div class="meta">${cloudState.user ? esc(cloudState.user.email) : 'Desktop, iPad und iPhone automatisch abgleichen'}</div>
        <div class="cta-row" style="margin-top:8px">
          ${cloudState.user
            ? `<button class="cta" onclick="syncCloudNow()">Jetzt abgleichen</button><button class="cta-sec" onclick="window.MEIN_CLOUD.signOut()">Abmelden</button>`
            : `<button class="cta" onclick="handleCloudAction()">Mit Google anmelden</button><button class="cta-sec" onclick="toggleTheme()">${document.documentElement.dataset.theme === 'night' ? 'Hellmodus' : 'Dunkelmodus'}</button>`}
        </div>
      </div>
      <div class="unit-card" style="cursor:default">
        <div class="unit-title" style="margin-bottom:6px">Darstellung</div>
        <div class="cta-row" style="grid-template-columns:repeat(4,1fr)">
          ${[15, 17, 19].map(px => `<button class="${fontSize === px ? 'cta' : 'cta-sec'}" style="min-height:42px;font-size:13.5px" onclick="setFontSize(${px})">${px} px</button>`).join('')}
          <button class="cta-sec" style="min-height:42px;font-size:13.5px" onclick="toggleTheme()">${document.documentElement.dataset.theme === 'night' ? 'Hell' : 'Dunkel'}</button>
        </div>
      </div>`;
  }

  root.innerHTML = `${nav.top}<main class="stage"><div class="inner">${mainHtml}</div></main>${nav.bottom}`;
}

(function initFromQuery() {
  const qs = new URLSearchParams(location.search);
  const t = qs.get('topic');
  const lvl = qs.get('lvl');
  if (t && TOPICS.some(x => x.id === t)) {
    curTopicId = t;
    if (lvl) startDrill(t, Number(lvl));
    else openTopic(t);
    return;
  }
  render();
})();
window.addEventListener('load', () => { if (view === 'vocab' || view === 'vocab-group') render(); });
