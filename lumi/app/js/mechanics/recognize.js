// ============================================================
// mechanics/recognize.js — 🎧 listen → choose the picture (from 3). The MEASURED
// core of Lumi (learning-model §1: "hear apple → pick apple" maps sound→meaning).
// Delegates the interaction to LumiChoice (two-tap, zero-punishment, no re-sort).
// Feeds the WORD KC of target[0] via onResolve → engine → LumiBKT.ingest.
// ============================================================
window.LumiRecognize = (function () {
  'use strict';

  function present(root, opts) {
    var item = opts.item;
    LumiChoice.present(root, {
      item: item,
      lumi: opts.lumi,
      emoji: opts.emoji,
      help_he: item.help_he,
      promptAudio: item.prompt && item.prompt.audio_en,       // the word, e.g. "dog"
      gestureMood: 'listen',
      instructionHe: opts.instructionHe,                       // "הַקְשִׁיבוּ וּבְחֲרוּ"
      showInstruction: opts.showInstruction,
      measured: true,
      celebrate: 'happy',
      onResolve: function (r) {
        opts.onMeasured({ dimension: 'recognize', word: item.target[0], firstCorrect: r.firstCorrect });
      },
      onDone: opts.onDone,
    });
  }

  return { present: present };
})();
