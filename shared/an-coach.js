(function () {
  'use strict';

  const STORE_KEY = 'mc_an_coach_v1';
  const W = [0.4072, 1.1829, 3.1262, 15.4722, 7.2102, 0.5316, 1.0651, 0.0234, 1.616, 0.1544, 1.0824, 1.9813, 0.0953, 0.2975, 2.2042, 0.2407, 2.9466, 0.5034, 0.6567];
  const DECAY = -0.5;
  const FACTOR = 19 / 81;
  const RETENTION = 0.88;
  const DAY_MS = 86400000;

  const isSubDir = /\/(methodik|c1)\//i.test(location.pathname.replace(/\\/g, '/'));
  const BASE = isSubDir ? '../' : './';
  const APP_ID = /\/c1\//i.test(location.pathname) ? 'c1' : (/\/methodik\//i.test(location.pathname) ? 'methodik' : 'hub');

  const C1_INDEX = [
    ['relativsaetze-satzbau-c1', 'Kap. 1–8 · 70–72', 'Relativsätze & Satzbau C1'],
    ['konjunktiv2-c1', 'Kap. 9–13', 'Konjunktiv II · C1'],
    ['passiv-ersatzformen', 'Kap. 14–19', 'Passiv & Passiversatzformen'],
    ['ergaenzungen-genitiv-praep', 'Kap. 31–35', 'Verben, Nomen & Adjektive · Ergänzungen'],
    ['zeiten-futur-ersatzinfinitiv', 'Kap. 36–40', 'Zeiten, Ersatzinfinitiv & Futur I/II'],
    ['subjektive-modalverben', 'Kap. 41–43', 'Subjektive Modalverben'],
    ['lassen-und-untrennbare-verben', 'Kap. 44–46', '„lassen“ & (un)trennbare Verben'],
    ['nomen-deklination-pronomen', 'Kap. 47–54', 'Nomen, n-Deklination & Pronomen'],
    ['partizipialattribute-saetze', 'Kap. 58 · 83', 'Partizipialattribute & -sätze'],
    ['konjunktiv1-indirekte-rede', 'Kap. 59–61', 'Konjunktiv I · Indirekte Rede'],
    ['konnektoren-genitivpraepositionen', 'Kap. 25–28 · 62–66', 'Konnektoren & Präpositionen C1'],
    ['infinitivkonstruktionen-c1', 'Kap. 67–69', 'Infinitivkonstruktionen'],
    ['funktionsverbgefuege-c1', 'Kap. 78–79', 'Funktionsverbgefüge'],
    ['modalpartikeln', 'Kap. 81', 'Modalpartikeln'],
    ['nominalisierung-verbalisierung', 'Kap. 82 · 84–86', 'Nominalisierung & Verbalisierung'],
    ['modales-partizip', 'Kap. 17 · 83', 'Modales Partizip'],
    ['wortbildung', 'C1', 'Wortbildung'],
    ['grafik-beschreiben', 'C1', 'Grafik beschreiben']
  ];

  const esc = s => String(s ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  function retrievability(elapsedDays, stability) {
    if (!stability || stability <= 0) return 0;
    return Math.pow(1 + FACTOR * (Math.max(0, elapsedDays) / stability), DECAY);
  }
  function nextIntervalDays(stability) {
    const raw = (stability / FACTOR) * (Math.pow(RETENTION, 1 / DECAY) - 1);
    return clamp(Math.round(raw), 1, 90);
  }
  function fsrsReview(card, rating, now) {
    if (!card || !card.s) {
      const s0 = W[rating - 1];
      const d0 = clamp(W[4] - Math.exp(W[5] * (rating - 1)) + 1, 1, 10);
      const ivl = rating === 1 ? 1 : nextIntervalDays(s0);
      return { s: +s0.toFixed(3), d: +d0.toFixed(3), reps: 1, lapses: rating === 1 ? 1 : 0, lastAt: now, dueAt: now + ivl * DAY_MS };
    }
    const elapsed = Math.max(0, (now - (card.lastAt || now)) / DAY_MS);
    const r = retrievability(elapsed, card.s);
    let d = card.d - W[6] * (rating - 3);
    d = clamp(W[7] * W[4] + (1 - W[7]) * d, 1, 10);
    let s;
    let lapses = card.lapses || 0;
    if (rating === 1) {
      lapses += 1;
      s = W[11] * Math.pow(d, -W[12]) * (Math.pow(card.s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r));
      s = Math.max(0.25, Math.min(s, card.s));
    } else {
      const hardP = rating === 2 ? W[15] : 1;
      const easyB = rating === 4 ? W[16] : 1;
      s = card.s * (Math.exp(W[8]) * (11 - d) * Math.pow(card.s, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) * hardP * easyB + 1);
    }
    const ivl = rating === 1 ? 1 : nextIntervalDays(s);
    return { s: +s.toFixed(3), d: +d.toFixed(3), reps: (card.reps || 0) + 1, lapses, lastAt: now, dueAt: now + ivl * DAY_MS };
  }

  let state = { items: {}, mistakes: [], streak: { count: 0, lastDay: '' }, updatedAt: 0 };
  let isOpen = false;
  let activeTab = 'heute';
  let mood = 'neutral';
  let query = '';
  let toastTimer = null;
  let cloudPulledUid = null;

  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (p && typeof p === 'object') {
          state = {
            items: p.items && typeof p.items === 'object' ? p.items : {},
            mistakes: Array.isArray(p.mistakes) ? p.mistakes : [],
            streak: p.streak && typeof p.streak === 'object' ? p.streak : { count: 0, lastDay: '' },
            updatedAt: Number(p.updatedAt) || 0
          };
        }
      }
    } catch {}
  }

  function save(skipCloud) {
    if (!skipCloud) state.updatedAt = Date.now();
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch {}
    if (!skipCloud && window.MEIN_CLOUD?.getState().user) {
      window.MEIN_CLOUD.pushDebounced('an', state);
    }
    window.dispatchEvent(new CustomEvent('an-coach-updated', { detail: getSummary() }));
  }

  function mergeRemote(remote) {
    if (!remote || typeof remote !== 'object') return;
    const mergedItems = { ...(state.items || {}) };
    for (const [k, v] of Object.entries(remote.items || {})) {
      const cur = mergedItems[k];
      if (!cur || (v.lastAt || 0) > (cur.lastAt || 0)) mergedItems[k] = v;
    }
    const mMap = new Map();
    [...(remote.mistakes || []), ...(state.mistakes || [])].forEach(m => {
      if (m && m.key && !mMap.has(m.key)) mMap.set(m.key, m);
    });
    const st = (remote.streak?.lastDay || '') >= (state.streak?.lastDay || '') ? (remote.streak || state.streak) : state.streak;
    state = {
      items: mergedItems,
      mistakes: Array.from(mMap.values()).sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0)).slice(0, 120),
      streak: st,
      updatedAt: Math.max(state.updatedAt || 0, Number(remote.updatedAt) || 0)
    };
    save(true);
    renderFab();
    if (isOpen) renderSheet();
  }

  function touchStreak() {
    const today = new Date().toISOString().slice(0, 10);
    const yesterday = new Date(Date.now() - DAY_MS).toISOString().slice(0, 10);
    if (state.streak.lastDay === today) return;
    state.streak = {
      count: state.streak.lastDay === yesterday ? (state.streak.count || 0) + 1 : 1,
      lastDay: today
    };
  }

  function getStreak() {
    const today = new Date().toISOString().slice(0, 10);
    const yesterday = new Date(Date.now() - DAY_MS).toISOString().slice(0, 10);
    if (state.streak.lastDay === today || state.streak.lastDay === yesterday) return state.streak.count || 0;
    return 0;
  }

  function getSummary() {
    const now = Date.now();
    const dueList = [];
    const weakList = [];
    Object.entries(state.items || {}).forEach(([key, it]) => {
      if (!it || !it.fsrs) return;
      const elapsed = Math.max(0, (now - (it.fsrs.lastAt || now)) / DAY_MS);
      const ret = Math.round(retrievability(elapsed, it.fsrs.s) * 100);
      const row = { key, ...it, ret };
      if (it.fsrs.dueAt <= now) dueList.push(row);
      else if (it.lastPct < 75) weakList.push(row);
    });
    dueList.sort((a, b) => a.ret - b.ret);
    weakList.sort((a, b) => a.lastPct - b.lastPct);
    return {
      streak: getStreak(),
      dueCount: dueList.length,
      weakCount: weakList.length,
      mistakeCount: state.mistakes.length,
      dueList,
      weakList,
      mistakes: state.mistakes
    };
  }

  function avatarUrl(m) {
    const map = {
      neutral: 'coach-an.jpg',
      happy: 'coach-an-happy.jpg',
      sad: 'coach-an-sad.jpg',
      surprised: 'coach-an-surprised.jpg',
      thinking: 'coach-an-thinking.jpg',
      thumbsup: 'coach-an-thumbsup.jpg'
    };
    return BASE + 'assets/an/' + (map[m] || 'coach-an.jpg');
  }

  function showToast(m, text) {
    mood = m;
    renderFab();
    let el = document.getElementById('anToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'anToast';
      el.className = 'an-toast';
      el.onclick = () => { el.remove(); open('heute'); };
      document.body.appendChild(el);
    }
    el.innerHTML = `<img src="${avatarUrl(m)}" alt="An"><span>${esc(text)}</span>`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { if (el) el.remove(); }, 5200);
  }

  function recordResult(opts) {
    if (!opts || !opts.key) return;
    const now = Date.now();
    const score = Number(opts.score) || 0;
    const total = Math.max(1, Number(opts.total) || 1);
    const pct = clamp(Math.round((score / total) * 100), 0, 100);
    const rating = pct >= 95 ? 4 : pct >= 80 ? 3 : pct >= 60 ? 2 : 1;
    const prev = state.items[opts.key];
    const fsrs = fsrsReview(prev?.fsrs, rating, now);
    state.items[opts.key] = {
      app: opts.app || APP_ID,
      title: opts.title || opts.key,
      sub: opts.sub || '',
      href: opts.href || '',
      attempts: (prev?.attempts || 0) + 1,
      bestPct: Math.max(prev?.bestPct || 0, pct),
      lastPct: pct,
      lastAt: now,
      fsrs
    };
    touchStreak();
    save();
    renderFab();
    const days = Math.max(1, Math.round((fsrs.dueAt - now) / DAY_MS));
    if (pct >= 85) showToast('happy', `${pct} % — stark! Wiederholung in ${days} T.`);
    else if (pct >= 65) showToast('thumbsup', `${pct} % — gut gemacht. Nächste Wiederholung in ${days} T.`);
    else showToast('sad', `${pct} % — ich habe die Fehler für morgen vorgemerkt.`);
  }

  function recordMistake(item) {
    if (!item || !item.q) return;
    const cleanQ = String(item.q).replace(/<[^>]+>/g, '').trim();
    const key = (item.app || APP_ID) + '|' + (item.topicId || '') + '|' + cleanQ.slice(0, 70);
    state.mistakes = state.mistakes.filter(m => m.key !== key);
    state.mistakes.unshift({
      key,
      app: item.app || APP_ID,
      topicTitle: item.topicTitle || '',
      href: item.href || '',
      q: cleanQ,
      correct: String(item.correct || '').trim(),
      hint: String(item.hint || '').replace(/<[^>]+>/g, '').trim(),
      addedAt: Date.now()
    });
    state.mistakes = state.mistakes.slice(0, 120);
    save();
    renderFab();
  }

  function removeMistake(key) {
    state.mistakes = state.mistakes.filter(m => m.key !== key);
    save();
    renderFab();
    if (isOpen) renderSheet();
  }

  function resolveLink(href) {
    if (!href) return '#';
    if (href.startsWith('http')) return href;
    return BASE + href.replace(/^\.?\//, '');
  }

  function searchAll(q) {
    const term = String(q || '').trim();
    if (!term) return '';
    const low = term.toLowerCase();
    let html = '';

    if (window.DLV3_KNOWLEDGE) {
      const K = window.DLV3_KNOWLEDGE;
      const v = K.lookupVerb ? K.lookupVerb(term) : null;
      if (v) {
        html += `<div class="an-card good">
          <strong>Verb · ${esc(v.inf)}</strong>
          <span>Präsens: du ${esc(v.du)} · er/sie ${esc(v.er)}</span>
          <span>Präteritum: ${esc(v.praet)} · Perfekt: ${v.aux === 's' ? 'ist' : 'hat'} ${esc(v.perf)}</span>
          <span>Konjunktiv II: ${esc(v.k2)}</span>
        </div>`;
      }
      const n = K.lookupNoun ? K.lookupNoun(term) : null;
      if (n) {
        html += `<div class="an-card good">
          <strong>${esc(n.art)} ${esc(n.word)}${n.pl ? ' · Pl. ' + esc(n.pl) : ''}</strong>
          <span>${esc(n.rule || n.level || '')}</span>
        </div>`;
      }
      const fq = K.matchFaq ? K.matchFaq(term) : null;
      if (fq) {
        html += `<div class="an-card">
          <strong>${esc(fq.title || fq.q || '')}</strong>
          <span>${esc(fq.de || fq.answer || '')}</span>
        </div>`;
      }
    }

    const c1Hits = C1_INDEX.filter(([, kap, title]) => (kap + ' ' + title).toLowerCase().includes(low));
    c1Hits.slice(0, 6).forEach(([id, kap, title]) => {
      html += `<a class="an-card" href="${resolveLink('c1/index.html?topic=' + encodeURIComponent(id))}">
        <div class="an-card-top"><strong>${esc(title)}</strong><small>${esc(kap)}</small></div>
        <span>Deutsch C1 · 5 Stufen</span>
      </a>`;
    });

    if (window.METHODIK_WEEKS) {
      window.METHODIK_WEEKS.filter(w => (w.title + ' ' + w.dll + ' ' + w.hook).toLowerCase().includes(low)).slice(0, 4).forEach(w => {
        html += `<a class="an-card" href="${resolveLink('methodik/index.html?day=' + (w.id * 7))}">
          <div class="an-card-top"><strong>${esc(w.title)}</strong><small>Woche ${w.id + 1}</small></div>
          <span>${esc(w.dll)}</span>
        </a>`;
      });
    }

    return html || '<div class="an-empty">Keine Treffer. Probiere ein Verb, ein Nomen oder ein Thema (z. B. Passiv, wissen, Konjunktiv).</div>';
  }

  function renderFab() {
    let fab = document.getElementById('anFab');
    if (!fab) {
      fab = document.createElement('button');
      fab.id = 'anFab';
      fab.type = 'button';
      fab.setAttribute('aria-label', 'An öffnen');
      fab.onclick = () => open(activeTab);
      document.body.appendChild(fab);
    }
    const sum = getSummary();
    const count = sum.dueCount + sum.mistakeCount;
    const hide = document.body.classList.contains('in-focus-mode');
    fab.className = 'an-fab' + (APP_ID === 'hub' ? ' an-hub' : '') + (hide ? ' an-hidden' : '');
    const face = mood !== 'neutral' ? mood : (sum.dueCount > 0 ? 'surprised' : (sum.streak >= 3 ? 'happy' : 'neutral'));
    fab.innerHTML = `<img src="${avatarUrl(face)}" alt="An">${count > 0 ? `<span class="an-badge">${count > 99 ? '99+' : count}</span>` : ''}`;
  }

  function renderSheet() {
    let bg = document.getElementById('anSheetBg');
    if (!isOpen) {
      if (bg) bg.remove();
      return;
    }
    if (!bg) {
      bg = document.createElement('div');
      bg.id = 'anSheetBg';
      bg.className = 'an-sheet-bg';
      bg.onclick = e => { if (e.target === bg) close(); };
      document.body.appendChild(bg);
    }
    const sum = getSummary();
    const face = sum.dueCount > 0 ? 'thinking' : (sum.streak > 0 ? 'happy' : 'neutral');

    let bodyHtml = '';
    if (activeTab === 'heute') {
      if (sum.dueList.length) {
        bodyHtml += sum.dueList.slice(0, 6).map(it => `<a class="an-card due" href="${resolveLink(it.href)}">
          <div class="an-card-top"><strong>${esc(it.title)}</strong><small>${it.ret} %</small></div>
          <span>${esc(it.sub || 'Wiederholung fällig')} · Zuletzt ${it.lastPct} %</span>
        </a>`).join('');
      }
      if (sum.weakList.length) {
        bodyHtml += sum.weakList.slice(0, 4).map(it => `<a class="an-card" href="${resolveLink(it.href)}">
          <div class="an-card-top"><strong>${esc(it.title)}</strong><small>${it.lastPct} %</small></div>
          <span>Vertiefen empfohlen</span>
        </a>`).join('');
      }
      if (sum.mistakeCount > 0) {
        bodyHtml += `<div class="an-card">
          <strong>Fehlerbox · ${sum.mistakeCount} offen</strong>
          <span>Fehler gezielt wiederholen, bevor neue Themen starten.</span>
          <div class="an-row-actions"><button class="an-mini-btn pri" onclick="window.AN_COACH.tab('fehler')">Fehler ansehen →</button></div>
        </div>`;
      }
      if (!bodyHtml) {
        bodyHtml = `<div class="an-empty">Alles im grünen Bereich. Starte eine Einheit oder Stufe — ich merke mir Fehler und plane deine Wiederholung automatisch.</div>`;
      }
    } else if (activeTab === 'fehler') {
      if (!sum.mistakes.length) {
        bodyHtml = `<div class="an-empty">Keine offenen Fehler.</div>`;
      } else {
        bodyHtml = sum.mistakes.map(m => `<div class="an-card">
          <div class="an-card-top"><strong>${esc(m.topicTitle || m.app.toUpperCase())}</strong></div>
          <span>${esc(m.q)}</span>
          ${m.correct ? `<div class="an-ans">✓ ${esc(m.correct)}</div>` : ''}
          ${m.hint ? `<small>${esc(m.hint)}</small>` : ''}
          <div class="an-row-actions">
            ${m.href ? `<a class="an-mini-btn" href="${resolveLink(m.href)}">Übung öffnen</a>` : ''}
            <button class="an-mini-btn pri" data-rm="${esc(m.key)}">Gelernt ✓</button>
          </div>
        </div>`).join('');
      }
    } else {
      bodyHtml = `<input id="anSearchIn" class="an-search" type="search" value="${esc(query)}" placeholder="Thema, Verb oder Nomen suchen…">
        <div id="anSearchRes">${query ? searchAll(query) : '<div class="an-empty">Gib ein Thema (z. B. Passiv, Konjunktiv), ein Verb (z. B. wissen) oder ein Nomen ein.</div>'}</div>`;
    }

    bg.innerHTML = `<div class="an-sheet" role="dialog" aria-label="An">
      <div class="an-head">
        <div class="an-who">
          <img src="${avatarUrl(face)}" alt="An">
          <div>
            <strong>An</strong>
            <span>${sum.streak} T. Serie · ${sum.dueCount} fällig · ${sum.mistakeCount} Fehler</span>
          </div>
        </div>
        <button class="an-close" onclick="window.AN_COACH.close()" aria-label="Schließen">✕</button>
      </div>
      <div class="an-tabs">
        <button class="${activeTab === 'heute' ? 'on' : ''}" onclick="window.AN_COACH.tab('heute')">Heute (${sum.dueCount})</button>
        <button class="${activeTab === 'fehler' ? 'on' : ''}" onclick="window.AN_COACH.tab('fehler')">Fehler (${sum.mistakeCount})</button>
        <button class="${activeTab === 'suche' ? 'on' : ''}" onclick="window.AN_COACH.tab('suche')">Suche</button>
      </div>
      <div class="an-scroll" id="anScroll">${bodyHtml}</div>
    </div>`;

    bg.querySelectorAll('[data-rm]').forEach(btn => {
      btn.onclick = () => removeMistake(btn.getAttribute('data-rm'));
    });
    const inp = document.getElementById('anSearchIn');
    if (inp) {
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
      inp.oninput = () => {
        query = inp.value;
        const res = document.getElementById('anSearchRes');
        if (res) res.innerHTML = query.trim() ? searchAll(query) : '<div class="an-empty">Gib ein Thema, ein Verb oder ein Nomen ein.</div>';
      };
    }
  }

  function open(t) {
    if (t) activeTab = t;
    isOpen = true;
    renderSheet();
  }
  function close() {
    isOpen = false;
    renderSheet();
  }
  function tab(t) {
    activeTab = t;
    renderSheet();
  }

  function bindCloud() {
    if (!window.MEIN_CLOUD) return;
    window.MEIN_CLOUD.onState(async st => {
      if (st.user && cloudPulledUid !== st.user.uid) {
        cloudPulledUid = st.user.uid;
        const remote = await window.MEIN_CLOUD.pull('an');
        if (remote) mergeRemote(remote);
        else if (Object.keys(state.items).length || state.mistakes.length) await window.MEIN_CLOUD.pushNow('an', state);
      }
      if (!st.user) cloudPulledUid = null;
    });
  }

  load();
  window.AN_COACH = { open, close, tab, recordResult, recordMistake, removeMistake, getSummary, refresh: renderFab };
  window.addEventListener('mein-cloud-ready', bindCloud);
  if (window.MEIN_CLOUD) bindCloud();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', renderFab);
  else renderFab();
})();
