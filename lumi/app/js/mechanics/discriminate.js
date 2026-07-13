// ============================================================
// mechanics/discriminate.js — 🔀 same as recognize, but HARD distractors
// (confusable_with; within-category near-pairs). Lumi listens "carefully".
// Still MEASURED into the same WORD KC of target[0] (a tougher exposure that
// consolidates mastery). Two-tap + zero-punishment via LumiChoice.
// ============================================================
window.LumiDiscriminate = (function () {
  'use strict';

  function present(root, opts) {
    var item = opts.item;
    LumiChoice.present(root, {
      item: item,
      lumi: opts.lumi,
      emoji: opts.emoji,
      help_he: item.help_he,
      promptAudio: item.prompt && item.prompt.audio_en,
      gestureMood: 'listen',
      instructionHe: opts.instructionHe,
      showInstruction: opts.showInstruction,
      measured: true,
      celebrate: 'happy',
      onResolve: function (r) {
        opts.onMeasured({ dimension: 'discriminate', word: item.target[0], firstCorrect: r.firstCorrect });
      },
      onDone: opts.onDone,
    });
  }

  return { present: present };
})();
