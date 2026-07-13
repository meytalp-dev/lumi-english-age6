// ============================================================
// engine.js — Lumi's game loop for ONE Animals journey segment (a lantern-path).
// Reads the item bank, routes each beat by `dimension`, wires measured beats to
// LumiBKT, and lights a lantern for every word learned. This is the pilot's
// spine (brief §2: a real playable segment, not isolated mechanic demos).
//
// Session shape (all 6 dimensions, end-to-end):
//   A · MEET every word (guard-unlock)            → lanterns appear, dim
//   B · RECOGNIZE / DISCRIMINATE  (resolvePractice, weakest-first, Meet-guarded)
//       → WORD KC; lanterns brighten to "lit" on mastery
//   C · COMPREHEND  ("Where is the dog?")         → secondary comprehension KC
//   D · FUNCTION    ("I like dogs! Give Lumi…")   → engagement, no BKT
//   E · PRODUCE     ("Can you say… dog?")         → celebrated, no BKT, skippable
//   F · FINALE      → all lanterns lit, Lumi home, parent moment
// ============================================================
window.LumiEngine = (function () {
  'use strict';

  var MEASURED_CAP = 22;   // safety cap so the path always reaches C–F even if a
                           // child keeps missing (zero-punishment never blocks).

  function unique(arr) { return arr.filter(function (v, i) { return arr.indexOf(v) === i; }); }

  function start(opts) {
    var data = window.LUMI_DATA || { items: [], emoji: {}, instructions: {} };
    var learnerId = opts.learnerId || 'local';
    var subtopic = opts.subtopic || 'pets';
    var stageEl = opts.stageRoot;
    var pathEl = opts.pathRoot;
    var lumi = opts.lumi;

    // scope the bank to this journey segment.
    var segItems = data.items.filter(function (it) {
      return it.topic === 'animals' && it.subtopic === subtopic;
    });
    // word order = order of first appearance (meet items lead).
    var words = unique(segItems
      .filter(function (it) { return it.dimension === 'meet'; })
      .map(function (it) { return it.target[0]; }));

    var byDim = LumiResolve.index(segItems);

    var run = {
      meetQ: words.slice(),
      measuredCount: 0,
      comprehendQ: pickOnePerWord(byDim.comprehend, words),
      functionQ: flattenPool(byDim.function, words),
      produceQ: words.slice(),
      seen: {},
      shownInstr: {},
      stats: { measured: 0, correct: 0, comp: 0, produced: 0, skipped: 0 },
    };

    renderPath();

    function pickOnePerWord(pool, wordList) {
      var out = [];
      wordList.forEach(function (w) { if (pool && pool[w] && pool[w].length) out.push(pool[w][0]); });
      return out;
    }
    function flattenPool(pool, wordList) {
      var out = [];
      wordList.forEach(function (w) { if (pool && pool[w]) out = out.concat(pool[w]); });
      return out;
    }

    // ---- lantern-path rendering (reads BKT; every learned word = a lantern) ----
    function renderPath() {
      if (!pathEl) return;
      pathEl.innerHTML = '';
      words.forEach(function (w, i) {
        var lvl = LumiBKT.lanternLevel(LumiBKT.getWord(learnerId, w).pKnown);
        if (!LumiBKT.hasMet(learnerId, w)) lvl = 'unmet';
        var node = document.createElement('div');
        node.className = 'lantern lantern--' + lvl;
        node.style.setProperty('--i', i);
        node.innerHTML =
          '<span class="lantern-flame"></span>' +
          '<span class="lantern-emoji" aria-hidden="true">' + (data.emoji[w] || '•') + '</span>';
        pathEl.appendChild(node);
      });
    }

    function instrFor(item) {
      var key = (item.prompt && item.prompt.instruction_key) || item.task_key;
      if (!key) return { he: null, show: false };
      var he = (data.instructions[key] && data.instructions[key].he) || null;
      var show = !run.shownInstr[key];       // first-time-only (learning-model §2)
      run.shownInstr[key] = true;
      return { he: he, show: show };
    }

    // ---- measured ingest — the SINGLE place BKT is fed ----
    function onMeasured(m) {
      run.stats.measured++;
      if (m.firstCorrect) run.stats.correct++;
      var res = LumiBKT.ingest({
        learnerId: learnerId,
        word: m.word,
        dimension: m.dimension,
        kc_comprehension: m.kc_comprehension,
        is_correct: m.firstCorrect,
      });
      if (m.dimension === 'comprehend') run.stats.comp++;
      if (res) { renderPath(); flashPeek(); }
    }

    // ---- the beat runner ----
    function next() {
      lumi && lumi.say('');
      // A · MEET
      if (run.meetQ.length) {
        var w = run.meetQ.shift();
        var meetItem = (byDim.meet[w] || [])[0];
        setHeader('meet', w);
        return LumiMeet.present(stageEl, {
          item: meetItem, lumi: lumi, emoji: data.emoji, learnerId: learnerId,
          onDone: function () { renderPath(); next(); },
        });
      }
      // B · RECOGNIZE / DISCRIMINATE (resolvePractice)
      if (run.measuredCount < MEASURED_CAP) {
        var item = LumiResolve.nextMeasured(learnerId, segItems, words, run.seen);
        if (item) {
          run.seen[item.id] = true;
          run.measuredCount++;
          var mech = item.dimension === 'discriminate' ? LumiDiscriminate : LumiRecognize;
          var ins = instrFor(item);
          setHeader(item.dimension, item.target[0]);
          return mech.present(stageEl, {
            item: item, lumi: lumi, emoji: data.emoji,
            instructionHe: ins.he, showInstruction: ins.show,
            onMeasured: onMeasured,
            onDone: function () { next(); },
          });
        }
      }
      // C · COMPREHEND
      if (run.comprehendQ.length) {
        var ci = run.comprehendQ.shift();
        run.seen[ci.id] = true;
        var cins = instrFor(ci);
        setHeader('comprehend', ci.target[0]);
        return LumiComprehend.present(stageEl, {
          item: ci, lumi: lumi, emoji: data.emoji,
          instructionHe: cins.he, showInstruction: cins.show,
          onMeasured: onMeasured,
          onDone: function () { next(); },
        });
      }
      // D · FUNCTION
      if (run.functionQ.length) {
        var fi = run.functionQ.shift();
        var fins = instrFor(fi);
        setHeader('function', fi.target[0]);
        return LumiFunction.present(stageEl, {
          item: fi, lumi: lumi, emoji: data.emoji,
          instructionHe: fins.he, showInstruction: fins.show,
          onEngagement: function () { /* engagement only — never BKT */ },
          onDone: function () { next(); },
        });
      }
      // E · PRODUCE
      if (run.produceQ.length) {
        var pw = run.produceQ.shift();
        var pItem = (byDim.produce[pw] || [])[0];
        if (pItem) {
          setHeader('produce', pw);
          return LumiProduce.present(stageEl, {
            item: pItem, lumi: lumi, emoji: data.emoji, learnerId: learnerId,
            onDone: function (r) { if (r && r.spoke) run.stats.produced++; if (r && r.skipped) run.stats.skipped++; next(); },
          });
        }
      }
      // F · FINALE
      return finale();
    }

    // ---- header (Hebrew UI label of the current beat — for grown-ups/orientation) ----
    function setHeader(dim, word) {
      if (!opts.headerRoot) return;
      var labels = {
        meet: 'פְּגִישָׁה', recognize: 'הַקְשָׁבָה', discriminate: 'הַקְשָׁבָה מְדֻיֶּקֶת',
        comprehend: 'הֲבָנָה', 'function': 'שִׂיחָה', produce: 'אֲמִירָה',
      };
      opts.headerRoot.textContent = labels[dim] || '';
    }

    // ---- finale: home, all lanterns lit, a quiet parent moment ----
    function finale() {
      setHeader('', '');
      lumi && lumi.setMood('glow');
      lumi && lumi.pulse();
      stageEl.innerHTML =
        '<div class="finale">' +
          '<div class="finale-glow"></div>' +
          '<div class="finale-lanterns"></div>' +
          '<div class="finale-tagline" lang="he">כָּל מִלָּה מְאִירָה אֶת הַדֶּרֶךְ</div>' +
          '<div class="finale-parent" lang="he">' +
            '<strong>רֶגַע לַהוֹרֶה:</strong> ' +
            '<span class="finale-parent-body"></span>' +
          '</div>' +
          '<button class="finale-again" type="button">שׁוּב ➜</button>' +
        '</div>';
      var lanternWrap = stageEl.querySelector('.finale-lanterns');
      words.forEach(function (w, i) {
        var lvl = LumiBKT.lanternLevel(LumiBKT.getWord(learnerId, w).pKnown);
        var n = document.createElement('div');
        n.className = 'lantern lantern--' + (lvl === 'off' ? 'dim' : lvl) + ' finale-lantern';
        n.style.setProperty('--i', i);
        n.innerHTML = '<span class="lantern-flame"></span><span class="lantern-emoji">' + (data.emoji[w] || '•') + '</span>';
        lanternWrap.appendChild(n);
      });
      // parent moment is the only place a Hebrew SUMMARY of meaning is allowed.
      var lit = words.filter(function (w) { return !!LumiBKT.getWord(learnerId, w).masteredAt; }).length;
      stageEl.querySelector('.finale-parent-body').textContent =
        'לוּמִי הִדְלִיק ' + words.length + ' פָּנָסִים בַּדֶּרֶךְ הַבַּיְתָה. אֶפְשָׁר לְבַקֵּשׁ מֵהַיֶּלֶד.ה לוֹמַר אֶת שְׁמוֹת הַחַיּוֹת בְּאַנְגְּלִית.';
      LumiAudio.english('You lit the way home. Thank you!');
      renderPath();
      var again = stageEl.querySelector('.finale-again');
      if (again) again.addEventListener('click', function () {
        LumiBKT.reset(learnerId);
        start(opts);
      });
      if (typeof opts.onFinale === 'function') opts.onFinale(run.stats);
    }

    // ---- BKT peek (for teacher/Meytal — NOT the child; QA §10) ----
    function flashPeek() {
      if (!opts.peekRoot) return;
      var snap = LumiBKT.snapshot(learnerId);
      var rows = words.map(function (w) {
        var wd = snap.words[w] || { pKnown: 0, correct: 0, attempts: 0 };
        var cd = snap.comp[w];
        var pct = Math.round(wd.pKnown * 100);
        var comp = cd ? (' · הבנה ' + Math.round(cd.pKnown * 100) + '%') : '';
        var lit = wd.masteredAt ? ' 🏮' : '';
        return '<div class="peek-row"><span class="peek-emoji">' + (data.emoji[w] || '•') +
          '</span><span class="peek-bar"><i style="width:' + pct + '%"></i></span>' +
          '<span class="peek-num">' + pct + '%' + comp + lit + '</span></div>';
      }).join('');
      opts.peekRoot.innerHTML = rows;
    }

    flashPeek();
    // kick off
    next();
    return { restart: function () { start(opts); } };
  }

  return { start: start };
})();

// ---- tiny FX shared by mechanics (sparkle bloom on a correct/lit moment) ----
window.LumiFx = (function () {
  'use strict';
  function sparkle(anchor) {
    if (!anchor) return;
    var host = anchor.getBoundingClientRect ? document.body : null;
    if (!host) return;
    var r = anchor.getBoundingClientRect();
    var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    for (var i = 0; i < 10; i++) {
      var s = document.createElement('span');
      s.className = 'spark';
      var ang = (Math.PI * 2 * i) / 10 + Math.random() * 0.5;
      var dist = 40 + Math.random() * 40;
      s.style.left = cx + 'px';
      s.style.top = cy + 'px';
      s.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
      s.style.setProperty('--dy', Math.sin(ang) * dist + 'px');
      document.body.appendChild(s);
      (function (el) { setTimeout(function () { el.remove(); }, 750); })(s);
    }
  }
  return { sparkle: sparkle };
})();
