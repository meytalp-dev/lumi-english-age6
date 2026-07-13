// ============================================================
// bkt.js — Lumi's mastery engine. Fresh, language-agnostic, Lumi-only.
// Replicates the Avnei-Yesod BKT PATTERN (Corbett & Anderson 1995 update),
// but keyed PER WORD (the receptive-mastery KC), plus a secondary
// comprehension KC per word. Nothing here is imported from Avnei-Yesod.
//
// Wiring contract (learning-model §4 + brief §6):
//   recognize  (measured:true)                 → updates word KC of target[0]
//   discriminate (measured:true)               → updates word KC of target[0]
//   comprehend (measured:true, kc_comprehension)→ updates comprehension KC of target[0]
//   meet / function / produce (measured:false) → NEVER feed BKT
//
// Persistence: localStorage 'lumi-bkt-v1' (offline-first). Works from file://.
// Mastery thresholds are DEFAULTS to be calibrated after real children (§6).
// ============================================================
window.LumiBKT = (function () {
  'use strict';

  var STORAGE_KEY = 'lumi-bkt-v1';

  // BKT params. pG (guess) is high-ish: 3-choice picture item ≈ 1/3 chance,
  // but two-tap + varied distractors curb position-guessing (learning-model §4).
  var P = {
    word:          { pL0: 0.18, pT: 0.14, pG: 0.30, pS: 0.08 },
    comprehension: { pL0: 0.20, pT: 0.12, pG: 0.30, pS: 0.10 },
  };

  var MASTERY = 0.85;         // "the word is receptively known" — a lantern shines
  var LIGHT_ON = 0.45;        // lantern flickers to life (learning is visible early)
  var MIN_CORRECT_FOR_MASTERY = 2;  // spaced correctness, not one lucky tap (§4)

  // ---- storage ----
  function load() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
    catch (e) { return {}; }
  }
  function save(state) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch (e) { /* private mode / file:// quota — engine still runs in-memory */ }
  }

  function learnerRoot(state, learnerId) {
    if (!state[learnerId]) state[learnerId] = { words: {}, comp: {}, met: {} };
    if (!state[learnerId].words) state[learnerId].words = {};
    if (!state[learnerId].comp)  state[learnerId].comp = {};
    if (!state[learnerId].met)   state[learnerId].met = {};
    return state[learnerId];
  }

  function emptyWord(kind) {
    var p = P[kind] || P.word;
    return { pKnown: p.pL0, attempts: 0, correct: 0, wrong: 0, exposures: 0, masteredAt: null };
  }

  // ---- the Corbett & Anderson update ----
  function bktUpdate(pKnown, isCorrect, p) {
    var post;
    if (isCorrect) {
      var nC = pKnown * (1 - p.pS);
      var dC = nC + (1 - pKnown) * p.pG;
      post = dC > 0 ? nC / dC : pKnown;
    } else {
      var nW = pKnown * p.pS;
      var dW = nW + (1 - pKnown) * (1 - p.pG);
      post = dW > 0 ? nW / dW : pKnown;
    }
    return post + (1 - post) * p.pT;   // transit toward learned
  }

  // ---- Meet guard bookkeeping (engine calls markMet on a Meet scene) ----
  function markMet(learnerId, word) {
    var state = load();
    var root = learnerRoot(state, learnerId);
    root.met[word] = (root.met[word] || 0) + 1;
    save(state);
  }
  function hasMet(learnerId, word) {
    var state = load();
    var root = learnerRoot(state, learnerId);
    return (root.met[word] || 0) > 0;
  }

  // ---- the ONE ingest point measured mechanics call ----
  // evt: { learnerId, word, dimension, kc_comprehension, is_correct }
  // Returns a small result for UI (pKnown, lantern level, mastered) — or null
  // if the event must not feed BKT (meet/function/produce or bad payload).
  function ingest(evt) {
    if (!evt || !evt.word) return null;
    var dim = evt.dimension;
    var learnerId = evt.learnerId || 'local';

    var isMeasuredMastery = (dim === 'recognize' || dim === 'discriminate');
    var isComprehension   = (dim === 'comprehend' && evt.kc_comprehension === true);
    if (!isMeasuredMastery && !isComprehension) return null; // function/produce/meet → no BKT

    var state = load();
    var root = learnerRoot(state, learnerId);
    var bucket = isComprehension ? root.comp : root.words;
    var kind = isComprehension ? 'comprehension' : 'word';
    if (!bucket[evt.word]) bucket[evt.word] = emptyWord(kind);
    var rec = bucket[evt.word];
    var p = P[kind];

    rec.attempts++;
    if (evt.is_correct) rec.correct++; else rec.wrong++;
    rec.pKnown = bktUpdate(rec.pKnown, evt.is_correct === true, p);

    if (!rec.masteredAt && rec.pKnown >= MASTERY && rec.correct >= MIN_CORRECT_FOR_MASTERY) {
      rec.masteredAt = Date.now();
    }
    save(state);

    return {
      word: evt.word,
      kc: kind,
      pKnown: rec.pKnown,
      correct: rec.correct,
      attempts: rec.attempts,
      lantern: lanternLevel(rec.pKnown),
      mastered: !!rec.masteredAt,
    };
  }

  function lanternLevel(pKnown) {
    if (pKnown >= MASTERY) return 'lit';
    if (pKnown >= LIGHT_ON) return 'dim';
    return 'off';
  }

  // ---- reads for resolve-practice & the path UI ----
  function getWord(learnerId, word) {
    var root = learnerRoot(load(), learnerId);
    return root.words[word] || emptyWord('word');
  }
  function getComprehension(learnerId, word) {
    var root = learnerRoot(load(), learnerId);
    return root.comp[word] || emptyWord('comprehension');
  }
  function snapshot(learnerId) {
    var root = learnerRoot(load(), learnerId);
    return JSON.parse(JSON.stringify({ words: root.words, comp: root.comp, met: root.met }));
  }
  function reset(learnerId) {
    var state = load();
    delete state[learnerId];
    save(state);
  }

  return {
    ingest: ingest,
    markMet: markMet,
    hasMet: hasMet,
    getWord: getWord,
    getComprehension: getComprehension,
    lanternLevel: lanternLevel,
    snapshot: snapshot,
    reset: reset,
    MASTERY: MASTERY,
    LIGHT_ON: LIGHT_ON,
  };
})();
