// ============================================================
// mechanics/comprehend.js — 🧩 "find it" / TPR. Lumi says a whole CHUNK
// ("Where is the dog?" / "Find the duck.") and points; the child responds by
// choosing the right picture. MEASURED into a SECONDARY comprehension KC
// (only when kc_comprehension:true) — never the word KC. Two-tap via LumiChoice.
// ============================================================
window.LumiComprehend = (function () {
  'use strict';

  function present(root, opts) {
    var item = opts.item;
    LumiChoice.present(root, {
      item: item,
      lumi: opts.lumi,
      emoji: opts.emoji,
      help_he: item.help_he,
      promptAudio: item.prompt && item.prompt.audio_en,        // full chunk
      gestureMood: 'points',                                    // "where?" gesture
      instructionHe: opts.instructionHe,                        // "מִצְאוּ אֶת הַתְּמוּנָה"
      showInstruction: opts.showInstruction,
      measured: true,
      celebrate: 'happy',
      onResolve: function (r) {
        opts.onMeasured({
          dimension: 'comprehend',
          word: item.target[0],
          kc_comprehension: item.kc_comprehension === true,
          firstCorrect: r.firstCorrect,
        });
      },
      onDone: opts.onDone,
    });
  }

  return { present: present };
})();
