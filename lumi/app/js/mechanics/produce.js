// ============================================================
// mechanics/produce.js — 🗣️ the INVITATION to say the word. Lumi leans in,
// excited ("Can you say… dog?"). A big mic button. The child MAY speak — or skip.
// ALWAYS celebrated (feedback_en "Lumi heard you!"), scored:false. ASR is an
// engagement flag ONLY and is NOT run in the pilot (WER 33-43% for kids; never
// feeds BKT). receptive-before-productive: speaking is optional (learning-model §3).
// ============================================================
window.LumiProduce = (function () {
  'use strict';

  function present(root, opts) {
    var item = opts.item;
    var lumi = opts.lumi;
    var word = (item.target && item.target[0]) || '';
    var done = false;

    root.innerHTML = '';
    var wrap = document.createElement('div');
    wrap.className = 'produce';
    wrap.innerHTML =
      '<button class="prompt-replay produce-replay" type="button" aria-label="שמעו שוב">' +
        '<span class="prompt-replay-ic">🔊</span></button>' +
      '<button class="mic-btn" type="button" aria-label="דברו">' +
        '<span class="mic-ic" aria-hidden="true">🎤</span>' +
        '<span class="mic-ring"></span>' +
      '</button>' +
      '<button class="skip-btn" type="button">דלגו ➜</button>';
    root.appendChild(wrap);

    var replay = wrap.querySelector('.produce-replay');
    var mic    = wrap.querySelector('.mic-btn');
    var skip   = wrap.querySelector('.skip-btn');

    function invite() {
      if (lumi) lumi.setMood('lean');
      return LumiAudio.english(item.prompt && item.prompt.audio_en); // "Can you say… dog?"
    }

    replay.addEventListener('click', invite);

    function celebrate() {
      if (done) return; done = true;
      if (lumi) { lumi.setMood('hug'); lumi.pulse(); }
      LumiFx.sparkle(mic);
      mic.classList.add('mic--heard');
      // ASR intentionally NOT invoked — engagement only. Always warm feedback.
      LumiAudio.english(item.feedback_en || 'Lumi heard you!').then(function () {
        setTimeout(function () { if (typeof opts.onDone === 'function') opts.onDone({ spoke: true }); }, 300);
      });
    }

    mic.addEventListener('click', function () {
      // brief "listening" shimmer, then celebrate regardless of what was said.
      mic.classList.add('mic--live');
      setTimeout(celebrate, 1100);
    });

    skip.addEventListener('click', function () {
      if (done) return; done = true;
      if (lumi) lumi.setMood('happy');
      if (typeof opts.onDone === 'function') opts.onDone({ spoke: false, skipped: true });
    });

    setTimeout(invite, 250);

    // QA autoplay — auto-tap the mic so the journey can be screenshot-verified.
    if (window.LUMI_AUTOPLAY) setTimeout(function () { mic.click(); }, 900);
  }

  return { present: present };
})();
