# Lumi — נספח קוד (v2, מעודכן 13.7.2026)

כל הקבצים תחת `lumi/app/`. זו גרסת-ה-v2 (אחרי כל התיקונים מסקירת-GPT). ראו `v2-changes-after-GPT-review.md`.

## מבנה
```
css/components.css
css/tokens.css
journey.html
js/_build-data.js
js/audio.js
js/bkt.js
js/data.js
js/engine.js
js/lumi-character.js
js/mechanics/_choice.js
js/mechanics/_measured-core.js
js/mechanics/comprehend.js
js/mechanics/discriminate.js
js/mechanics/function.js
js/mechanics/light-beam.js
js/mechanics/meet.js
js/mechanics/path-choice.js
js/mechanics/produce.js
js/mechanics/recognize.js
js/mechanics/scene-hide.js
js/resolve-practice.js
js/scene.js
```

---

## `lumi/app/css/components.css`
```css
/* ============================================================
   Lumi · components.css — the SCENE + interaction design layer.
   Each dimension is its OWN full-screen sunset world (not cards on a gradient).
   Pure CSS/SVG — no external images, file:// friendly. Uses tokens.css only.
   ============================================================ */

/* ---------- full-screen world & scene ---------- */
.world { position: fixed; inset: 0; overflow: hidden; }
.scene { position: absolute; inset: 0; overflow: hidden; }
.scene-bg { position: absolute; inset: 0; z-index: 0; }
.scene-bg svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.scene-layer { position: absolute; inset: 0; z-index: 10; }

/* drifting warm light motes over every scene */
.motes { position: absolute; inset: 0; z-index: 5; pointer-events: none; }
.mote { position: absolute; width: 6px; height: 6px; border-radius: 50%;
  background: radial-gradient(circle, rgba(255,240,190,.9), rgba(255,210,120,0));
  animation: moteFloat var(--md, 9s) ease-in-out infinite; }
@keyframes moteFloat {
  0%,100% { transform: translate(0,0) scale(1); opacity: .5; }
  50% { transform: translate(var(--mx,14px), var(--my,-24px)) scale(1.3); opacity: 1; }
}

/* ---------- HUD (slim, persistent journey-home progress) ---------- */
.hud { position: absolute; top: 0; inset-inline: 0; z-index: 40;
  display: flex; align-items: center; gap: 10px; padding: 10px 14px; }
.beat-chip { display: flex; align-items: center; gap: 8px;
  background: rgba(46,36,64,.42); backdrop-filter: blur(6px);
  color: #fff6ec; font-weight: 800; font-size: 14px; padding: 7px 15px; border-radius: 999px; }
.pathbar { flex: 1; display: flex; align-items: center; justify-content: center; gap: 7px;
  min-height: 40px; }
.pathbar-home { font-size: 24px; filter: drop-shadow(0 0 8px var(--lantern-glow)); margin-inline-start: 4px; }
.pathbar-lumi { font-size: 18px; }
.peek-toggle { background: rgba(46,36,64,.42); backdrop-filter: blur(6px);
  color: #fff6ec; font-weight: 700; font-size: 12px; padding: 7px 12px; border-radius: 999px; }

/* mini progress lantern in the HUD pathbar */
.plantern { position: relative; width: 22px; height: 26px; display: grid; place-items: end center; }
.plantern .pl-glow { position: absolute; top: 0; width: 18px; height: 20px; border-radius: 50% 50% 46% 46%;
  background: radial-gradient(circle at 50% 40%, var(--lantern-glow), var(--lantern-lit) 60%, var(--amber));
  box-shadow: 0 0 10px 2px var(--lantern-lit); opacity: 0; transform: scale(.4);
  transition: opacity .5s, transform .5s var(--ease); }
.plantern .pl-emoji { font-size: 13px; position: relative; z-index: 2; filter: grayscale(.7) brightness(.7); transition: filter .5s; }
.plantern.is-dim  .pl-glow { opacity: .45; transform: scale(.8); }
.plantern.is-lit  .pl-glow { opacity: 1; transform: scale(1); animation: flicker 2.6s ease-in-out infinite; }
.plantern.is-lit  .pl-emoji { filter: none; }
@keyframes flicker { 0%,100%{opacity:1} 45%{opacity:.82} 72%{opacity:.95} }

/* ---------- Lumi in-scene positioning ---------- */
.lumi-in-scene { position: absolute; z-index: 30; width: 120px; height: 130px; }
.lumi-in-scene.at-left   { inset-inline-start: 4%; bottom: 16%; }
.lumi-in-scene.at-center { inset-inline-start: 50%; transform: translateX(50%); bottom: 20%; }
.lumi-in-scene.at-hero   { inset-inline-start: 50%; transform: translateX(50%); top: 18%; width: 150px; height: 160px; }

/* speech ribbon (procedural Hebrew / gesture glyphs only — never English words) */
.say-ribbon { position: absolute; z-index: 45; inset-inline: 0; top: 62px;
  display: flex; justify-content: center; pointer-events: none; }
.say-ribbon span { background: rgba(255,246,236,.94); color: var(--ink);
  font-weight: 800; font-size: clamp(15px, 4vw, 19px); padding: 9px 20px; border-radius: 999px;
  box-shadow: var(--shadow-soft); }

/* big round replay/speaker button */
.speaker {
  position: absolute; z-index: 45; width: var(--touch); height: var(--touch); border-radius: 50%;
  background: linear-gradient(160deg, var(--gold), var(--amber));
  box-shadow: var(--shadow-card); display: grid; place-items: center; color: var(--dusk-deep);
}
.speaker svg { width: 32px; height: 32px; }
.speaker:active { transform: scale(.92); }
.speaker.top-center { top: 108px; inset-inline-start: 50%; transform: translateX(50%); }

/* help + skip */
.help-fab { position: absolute; z-index: 45; inset-inline-end: 14px; bottom: 16px;
  width: 54px; height: 54px; border-radius: 50%; font-size: 22px;
  background: rgba(255,246,236,.92); box-shadow: var(--shadow-soft); }
.skip-fab { position: absolute; z-index: 45; inset-inline-start: 50%; transform: translateX(50%); bottom: 20px;
  font-size: 15px; font-weight: 700; color: #fff6ec; background: rgba(46,36,64,.4);
  padding: 11px 24px; border-radius: 999px; min-height: 44px; }

/* ============================================================
   PAPER LANTERN (recognize grove + meet) — unlit → lit → rises
   ============================================================ */
.lantern-node { position: absolute; z-index: 20; width: clamp(92px, 22vw, 128px); height: clamp(120px, 29vw, 168px);
  display: flex; flex-direction: column; align-items: center; will-change: transform;
  animation: hang var(--sway, 4s) ease-in-out infinite; }
.lantern-node .cord { width: 2px; height: 14px; background: rgba(255,246,236,.5); }
.paper-lantern { position: relative; width: 100%; flex: 1; border-radius: 40% 40% 46% 46% / 30% 30% 60% 60%;
  background: linear-gradient(180deg, var(--coral) 0%, var(--coral-deep) 100%);
  box-shadow: inset 0 -10px 22px rgba(46,36,64,.35), var(--shadow-soft);
  display: grid; place-items: center; overflow: hidden; transition: filter .4s, box-shadow .5s, transform .3s var(--ease); }
.paper-lantern::before { /* paper ribs */ content: ""; position: absolute; inset: 0;
  background: repeating-linear-gradient(90deg, rgba(46,36,64,.10) 0 1px, transparent 1px 15px); }
.paper-lantern::after { /* top & bottom caps */ content: ""; position: absolute; inset-inline: 22%;
  top: -3px; height: 8px; border-radius: 4px; background: var(--dusk-soft); }
.paper-lantern .inner-emoji { font-size: clamp(44px, 11vw, 66px); opacity: 0; transform: scale(.5);
  transition: opacity .45s, transform .5s var(--ease); z-index: 2; filter: drop-shadow(0 3px 5px rgba(46,36,64,.4)); }
.paper-lantern .glow-core { position: absolute; inset: 0; opacity: 0;
  background: radial-gradient(circle at 50% 45%, var(--lantern-glow), rgba(255,210,120,.2) 55%, transparent 72%);
  transition: opacity .5s; }

.lantern-node.lit .paper-lantern { background: linear-gradient(180deg, var(--lantern-lit), var(--amber));
  box-shadow: 0 0 26px 6px rgba(255,210,120,.6), 0 0 60px 16px rgba(255,210,120,.35); transform: translateY(-4px); }
.lantern-node.lit .paper-lantern .inner-emoji { opacity: 1; transform: scale(1); }
.lantern-node.lit .paper-lantern .glow-core { opacity: 1; }
.lantern-node.armed .paper-lantern { transform: translateY(-8px) scale(1.05); }
.lantern-node.rise { animation: lanternRise 1s var(--ease) forwards; }
@keyframes lanternRise {
  0% { transform: translateY(-4px) scale(1); }
  35% { transform: translateY(-30px) scale(1.14); }
  100% { transform: translateY(-120px) scale(.5); opacity: 0; }
}
.lantern-node.settle .paper-lantern { animation: settle .5s var(--ease); }
.lantern-node.faded { opacity: .3; filter: grayscale(.6); pointer-events: none; }
.lantern-node.beckon .paper-lantern { animation: beckon 1.1s ease-in-out infinite; }
@keyframes hang { 0%,100%{ transform: rotate(-2.5deg) translateY(0);} 50%{ transform: rotate(2.5deg) translateY(-6px);} }
@keyframes settle { 0%{transform:scale(1)} 45%{transform:scale(1.14)} 100%{transform:scale(1)} }
@keyframes beckon { 0%,100%{transform:translateY(-4px)} 50%{transform:translateY(-16px) scale(1.06)} }

/* ============================================================
   MEET vignette — a single lantern you tap to WAKE the animal
   ============================================================ */
.meet-vignette { position: absolute; inset-inline-start: 50%; transform: translateX(50%); bottom: 20%;
  width: clamp(150px, 40vw, 220px); z-index: 20; text-align: center; }
.wake-hint { position: absolute; inset-inline: 0; top: -46px; color: #fff6ec; font-weight: 800; font-size: 16px;
  text-shadow: 0 2px 6px rgba(46,36,64,.6); animation: bobText 1.6s ease-in-out infinite; }
@keyframes bobText { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
.meet-lantern .paper-lantern { height: clamp(150px,40vw,210px); cursor: pointer; }
.meet-emerge { position: absolute; inset-inline-start: 50%; top: 8%; transform: translateX(50%) scale(.2);
  font-size: clamp(90px, 24vw, 150px); opacity: 0; z-index: 25; filter: drop-shadow(0 10px 20px rgba(46,36,64,.5)); }
.meet-emerge.out { animation: wakeBloom 1s var(--ease) forwards; }
@keyframes wakeBloom {
  0% { transform: translateX(50%) scale(.2) translateY(30px); opacity: 0; }
  55% { transform: translateX(50%) scale(1.18) translateY(-14px); opacity: 1; }
  100% { transform: translateX(50%) scale(1) translateY(0); opacity: 1; }
}
.meet-emerge.bob { animation: emojiBob 3s ease-in-out infinite; }
@keyframes emojiBob { 0%,100%{transform:translateX(50%) translateY(0) rotate(-3deg)} 50%{transform:translateX(50%) translateY(-12px) rotate(3deg)} }

/* ============================================================
   HIDE & SEEK peekers (comprehend) — animals peeking from scene objects
   ============================================================ */
.peeker { position: absolute; z-index: 22; width: clamp(64px, 16vw, 92px); height: clamp(64px, 16vw, 92px);
  display: grid; place-items: center; font-size: clamp(40px, 10vw, 62px); cursor: pointer;
  filter: drop-shadow(0 4px 8px rgba(46,36,64,.45)); will-change: transform;
  transition: transform .3s var(--ease); }
.peeker .p-emoji { transform: translateY(6px) scale(.9); animation: peek var(--pk, 3.2s) ease-in-out infinite; }
@keyframes peek { 0%,100%{ transform: translateY(14px) scale(.9);} 50%{ transform: translateY(-2px) scale(1);} }
.peeker.armed { transform: scale(1.12); }
.peeker.chosen { animation: hopOut .7s var(--ease) forwards; z-index: 26; }
@keyframes hopOut { 0%{transform:translateY(0) scale(1)} 40%{transform:translateY(-40px) scale(1.25)} 100%{transform:translateY(-18px) scale(1.1)} }
.peeker.startle-soft { animation: startleSoft .55s ease; }
@keyframes startleSoft { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-7px) rotate(-6deg)} 60%{transform:translateX(7px) rotate(6deg)} }
.peeker.beckon .p-emoji { animation: peekBeckon 1s ease-in-out infinite; }
@keyframes peekBeckon { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-14px) scale(1.12)} }
.peeker.faded { opacity: .28; filter: grayscale(.6); pointer-events: none; }

/* ============================================================
   WIND WHISPER swayers (discriminate)
   ============================================================ */
.swayer { position: absolute; z-index: 22; width: clamp(96px, 24vw, 140px); height: clamp(120px, 30vw, 168px);
  display: flex; flex-direction: column; align-items: center; justify-content: flex-end; cursor: pointer;
  transform-origin: 50% 100%; animation: sway var(--sw, 3.6s) ease-in-out infinite; will-change: transform; }
.swayer .stalk { width: 4px; flex: 1; background: linear-gradient(180deg, var(--sage), var(--sage-deep)); border-radius: 3px; }
.swayer .bloom { width: 100%; aspect-ratio: 1; border-radius: 50%; background: var(--card);
  border: 3px solid var(--card-edge); box-shadow: var(--shadow-soft); display: grid; place-items: center;
  font-size: clamp(46px, 12vw, 66px); margin-top: -6px; transition: transform .3s var(--ease), box-shadow .4s; }
@keyframes sway { 0%,100%{transform:rotate(-7deg)} 50%{transform:rotate(7deg)} }
.swayer.armed .bloom { transform: scale(1.1); box-shadow: 0 0 20px 4px rgba(255,210,120,.55); }
.swayer.chosen .bloom { animation: settle .5s var(--ease); box-shadow: 0 0 26px 8px rgba(255,210,120,.7); }
.swayer.chosen { animation: none; }
.swayer.blowaway { animation: blowAway .8s ease forwards; }
@keyframes blowAway { 0%{opacity:1} 100%{opacity:0; transform: translateX(120px) rotate(30deg) scale(.6)} }
.swayer.faded { opacity: .3; filter: grayscale(.6); pointer-events: none; }
.wind-streak { position: absolute; z-index: 15; height: 2px; border-radius: 2px;
  background: linear-gradient(90deg, transparent, rgba(255,246,236,.7), transparent);
  animation: windBlow var(--wd, 3s) linear infinite; }
@keyframes windBlow { 0%{transform:translateX(-30vw) scaleX(.6); opacity:0} 40%{opacity:1} 100%{transform:translateX(120vw) scaleX(1.4); opacity:0} }

/* ============================================================
   GIFT pedestals (function) — tap an animal, it flies to Lumi
   ============================================================ */
.gift-tray { position: absolute; z-index: 22; inset-inline: 0; bottom: 8%;
  display: flex; justify-content: center; gap: clamp(12px, 5vw, 30px); }
.gift { width: clamp(88px, 22vw, 120px); height: clamp(100px, 25vw, 132px);
  display: flex; flex-direction: column; align-items: center; cursor: pointer; }
.gift .pedestal { width: 78%; height: 14px; border-radius: 50%; background: rgba(46,36,64,.3); margin-top: 6px;
  filter: blur(2px); }
.gift .g-emoji { font-size: clamp(50px, 13vw, 72px); filter: drop-shadow(0 5px 9px rgba(46,36,64,.45));
  animation: giftBob var(--gb, 3s) ease-in-out infinite; }
@keyframes giftBob { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
.gift.armed .g-emoji { transform: scale(1.12); }
.gift.fly { position: fixed; z-index: 55; pointer-events: none; transition: all .8s var(--ease); }
.gift.faded { opacity: .3; filter: grayscale(.6); pointer-events: none; }

/* ============================================================
   PRODUCE glow mic (produce)
   ============================================================ */
.glow-mic { position: absolute; inset-inline-start: 50%; transform: translateX(50%); bottom: 22%;
  width: 108px; height: 108px; border-radius: 50%; z-index: 30;
  background: linear-gradient(160deg, var(--coral), var(--coral-deep));
  box-shadow: var(--shadow-card), 0 0 0 0 rgba(244,120,95,.6); display: grid; place-items: center; font-size: 50px; }
.glow-mic .ring { position: absolute; inset: -8px; border-radius: 50%; border: 4px solid var(--coral); opacity: 0; }
.glow-mic.live .ring { opacity: 1; animation: micRing 1s ease-out infinite; }
.glow-mic.heard { background: linear-gradient(160deg, var(--gold), var(--amber)); }
@keyframes micRing { 0%{transform:scale(1);opacity:.8} 100%{transform:scale(1.6);opacity:0} }

/* rays burst (produce success + finale) */
.rays { position: absolute; inset: 0; z-index: 20; pointer-events: none; opacity: 0; }
.rays.on { animation: raysOn 1.4s ease-out forwards; }
.rays::before { content: ""; position: absolute; inset-inline-start: 50%; top: 40%; width: 200vmax; height: 200vmax;
  transform: translate(-50%,-50%); background: repeating-conic-gradient(from 0deg,
    rgba(255,231,168,.0) 0deg 8deg, rgba(255,231,168,.28) 8deg 16deg); animation: spin 9s linear infinite; }
@keyframes raysOn { 0%{opacity:0} 30%{opacity:.9} 100%{opacity:0} }
@keyframes spin { to { transform: translate(-50%,-50%) rotate(360deg); } }

/* ---------- name / reward burst ---------- */
.burst-star { position: fixed; z-index: 60; font-size: 22px; pointer-events: none;
  transform: translate(-50%,-50%); animation: burstFly .8s ease-out forwards; }
@keyframes burstFly { 0%{opacity:1; transform:translate(-50%,-50%) scale(.4)}
  100%{opacity:0; transform: translate(calc(-50% + var(--bx)), calc(-50% + var(--by))) scale(1.1) rotate(var(--br,40deg))} }

/* ---------- overlays (intro / finale) ---------- */
.overlay { position: absolute; inset: 0; z-index: 70; display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: 20px; text-align: center; padding: 26px;
  background: radial-gradient(120% 90% at 50% 30%, rgba(74,58,92,.55), rgba(46,36,64,.82)); }
.overlay.hidden { display: none; }
.overlay h2 { margin: 0; font-size: clamp(26px, 7vw, 40px); color: #fff6ec; text-shadow: 0 3px 12px rgba(46,36,64,.7); }
.overlay p { margin: 0; font-size: clamp(15px, 4.4vw, 19px); color: var(--ink); line-height: 1.55; max-width: 460px;
  background: var(--panel); padding: 14px 20px; border-radius: var(--radius); box-shadow: var(--shadow-soft); }
.overlay .en { display: block; opacity: .85; font-size: .82em; margin-top: 6px; }
.btn-big { font-size: 20px; font-weight: 800; color: var(--dusk-deep);
  background: linear-gradient(160deg, var(--gold), var(--amber)); padding: 15px 42px; border-radius: 999px;
  box-shadow: var(--shadow-card); min-height: var(--touch); }
.btn-big:active { transform: scale(.96); }

/* BKT peek panel (grown-ups) */
.peek { position: absolute; inset-inline-end: 12px; bottom: 82px; width: 236px; z-index: 65;
  background: var(--panel); border-radius: var(--radius); padding: 12px 14px; box-shadow: var(--shadow-card); display: none; }
.peek.peek--open { display: block; }
.peek h4 { margin: 0 0 8px; font-size: 13px; color: var(--dusk-deep); }
.peek-row { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; font-size: 12px; }
.peek-emoji { font-size: 18px; }
.peek-bar { flex: 1; height: 8px; background: #eadfce; border-radius: 999px; overflow: hidden; }
.peek-bar i { display: block; height: 100%; background: linear-gradient(90deg, var(--sage), var(--gold)); }
.peek-num { min-width: 76px; text-align: end; color: var(--ink-soft); }
```

---

## `lumi/app/css/tokens.css`
```css
/* ============================================================
   Lumi · tokens.css — the WARM SUNSET DNA (locked, brief §5)
   Palette: peach / gold / amber / coral / sage / dusk.
   NOT underwater, NOT blue-tech. Own tokens — never Avnei-Yesod's.
   Metaphor: journey home; every learned word lights a lantern.
   ============================================================ */

:root {
  /* --- sunset palette --- */
  --peach:      #ffd8b0;
  --peach-soft: #ffe8d2;
  --gold:       #ffc35c;
  --amber:      #f5972b;
  --coral:      #f4785f;
  --coral-deep: #e05a4a;
  --sage:       #8fb89a;
  --sage-deep:  #5e8f72;
  --dusk:       #4a3a5c;
  --dusk-deep:  #2e2440;
  --dusk-soft:  #6b5680;

  /* --- sky gradient (dusk sky over a warm horizon) --- */
  --sky-top:    #3a2c50;
  --sky-mid:    #8a5a7a;
  --sky-low:    #f0955a;
  --sky-glow:   #ffd98a;

  /* --- surfaces --- */
  --card:        #fff6ec;
  --card-edge:   #ffe3c4;
  --ink:         #3a2b2b;      /* warm near-black for Hebrew UI text */
  --ink-soft:    #7a6a68;
  --panel:       rgba(255, 246, 236, 0.92);

  /* --- lantern states --- */
  --lantern-off:  #6b5680;
  --lantern-dim:  #b98a5a;
  --lantern-lit:  #ffd257;
  --lantern-glow: #fff0b0;

  /* --- semantic (no punishment: there is NO "wrong" red anywhere) --- */
  --joy:        #ffcf5c;
  --calm:       #8fb89a;       /* gentle "let's listen again" tone */
  --lumi-body:  #ffe38a;
  --lumi-core:  #fff4c2;
  --lumi-aura:  rgba(255, 210, 120, 0.55);

  /* --- geometry --- */
  --touch:      64px;          /* ≥ 56px minimum, generous for age 6 */
  --radius:     22px;
  --radius-lg:  34px;
  --gap:        18px;

  /* --- type --- */
  --font-ui:    'Heebo', 'Rubik', system-ui, sans-serif;
  --shadow-card: 0 10px 30px rgba(46, 36, 64, 0.28);
  --shadow-soft: 0 4px 14px rgba(46, 36, 64, 0.18);

  /* --- motion --- */
  --ease: cubic-bezier(0.34, 1.3, 0.5, 1);
}

* { box-sizing: border-box; }

html, body {
  margin: 0;
  padding: 0;
  height: 100%;
  font-family: var(--font-ui);
  -webkit-tap-highlight-color: transparent;
  overscroll-behavior: none;
}

body {
  direction: rtl;              /* interface is RTL Hebrew; English is audio-only */
  color: var(--ink);
  background: var(--dusk-deep);
  user-select: none;
}

/* English never appears as text to the child; if we ever must show a latin glyph
   (we don't in the child loop), it would be LTR: */
[lang="en"] { direction: ltr; unicode-bidi: isolate; }

button {
  font-family: inherit;
  cursor: pointer;
  border: none;
  background: none;
  color: inherit;
}

img { max-width: 100%; }
```

---

## `lumi/app/journey.html`
```html
<!doctype html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
<title>Lumi · מסע החיות</title>
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/components.css">
<style>
/* ============================================================
   journey.html — the Animals lantern-path. Sunset DNA (tokens.css).
   Component styles live here to keep the pilot self-contained.
   ============================================================ */

/* ---- the dusk sky over a warm horizon (journey home) ---- */
.sky {
  position: fixed; inset: 0;
  background:
    radial-gradient(120% 80% at 50% 108%, var(--sky-glow) 0%, var(--sky-low) 22%, var(--sky-mid) 55%, var(--sky-top) 100%);
  overflow: hidden;
}
.sky::after { /* soft stars up high */
  content: ""; position: absolute; inset: 0;
  background-image:
    radial-gradient(2px 2px at 20% 15%, rgba(255,255,255,.7), transparent),
    radial-gradient(1.5px 1.5px at 68% 10%, rgba(255,255,255,.6), transparent),
    radial-gradient(1.5px 1.5px at 82% 22%, rgba(255,255,255,.5), transparent),
    radial-gradient(2px 2px at 42% 8%, rgba(255,255,255,.55), transparent);
}

.app {
  position: relative; z-index: 1;
  height: 100%; display: flex; flex-direction: column;
  max-width: 640px; margin: 0 auto; padding: 14px 16px 18px;
}

/* ---- header: beat label + lantern path ---- */
.journey-top { display: flex; align-items: center; gap: 12px; }
.beat-label {
  font-size: 15px; font-weight: 800; color: #fff6ec;
  background: rgba(46,36,64,.32); padding: 6px 14px; border-radius: 999px;
  min-width: 74px; text-align: center; backdrop-filter: blur(4px);
}
.peek-toggle {
  margin-inline-start: auto; font-size: 13px; font-weight: 700;
  color: #fff6ec; background: rgba(46,36,64,.32); border-radius: 999px;
  padding: 6px 12px;
}

/* ---- the path of lanterns ---- */
.path {
  display: flex; justify-content: center; align-items: flex-end;
  gap: 10px; padding: 14px 4px 6px; min-height: 66px;
}
.lantern {
  position: relative; width: 46px; height: 58px;
  display: flex; flex-direction: column; align-items: center; justify-content: flex-end;
  transition: transform .4s var(--ease);
}
.lantern-flame {
  position: absolute; top: 4px; width: 30px; height: 34px; border-radius: 50% 50% 46% 46%;
  background: radial-gradient(circle at 50% 40%, var(--lantern-glow), var(--lantern-lit) 55%, var(--amber) 100%);
  box-shadow: 0 0 18px 4px var(--lantern-lit), 0 0 40px 10px var(--lantern-glow);
  opacity: 0; transform: scale(.5); transition: opacity .5s, transform .5s var(--ease);
}
.lantern-emoji {
  font-size: 22px; filter: grayscale(.6) brightness(.7); transition: filter .5s;
  position: relative; z-index: 2;
}
.lantern--unmet { opacity: .45; }
.lantern--unmet .lantern-emoji { filter: grayscale(1) brightness(.55); }
.lantern--dim  .lantern-flame { opacity: .4; transform: scale(.8); }
.lantern--dim  .lantern-emoji { filter: grayscale(.3) brightness(.9); }
.lantern--lit  .lantern-flame { opacity: 1; transform: scale(1); animation: flicker 2.4s ease-in-out infinite; }
.lantern--lit  .lantern-emoji { filter: none; }
.lantern--lit  { transform: translateY(-4px); }
@keyframes flicker { 0%,100%{opacity:1} 45%{opacity:.82} 70%{opacity:.95} }

/* ---- Lumi ---- */
.lumi-zone { display: flex; justify-content: center; padding: 6px 0 2px; }
.lumi { position: relative; }
.lumi-stage { width: 128px; height: 138px; position: relative; }
.lumi-svg { width: 100%; height: 100%; overflow: visible; }
.lumi-aura { transform-origin: 60px 60px; animation: breathe 3.4s ease-in-out infinite; }
.lumi-core { transform-origin: 60px 58px; }
.lumi-eye  { fill: var(--dusk-deep); transition: all .25s; }
.lumi-spark{ fill: #fff; }
.lumi-smile{ fill: none; stroke: var(--dusk-deep); stroke-width: 3.4; stroke-linecap: round; transition: d .25s; }
.lumi-cheek{ fill: var(--coral); opacity: .5; }
.lumi-arm  { fill: none; stroke: var(--gold); stroke-width: 6; stroke-linecap: round; opacity: .85; transition: all .3s var(--ease); }
.lumi-point{ fill: var(--gold); opacity: 0; transition: opacity .25s; }
@keyframes breathe { 0%,100%{opacity:.55; transform:scale(1)} 50%{opacity:.8; transform:scale(1.08)} }

.lumi-stage { animation: float 4s ease-in-out infinite; }
@keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-7px)} }

/* mood variants */
.lumi-stage[data-mood="listen"] .lumi-arm-l { d: path("M28 74 q-20 -4 -22 -20"); }
.lumi-stage[data-mood="listen"] .lumi-arm-r { d: path("M92 74 q20 -4 22 -20"); }
.lumi-stage[data-mood="points"] .lumi-point { opacity: 1; animation: pointBob 1s ease-in-out infinite; }
.lumi-stage[data-mood="points"] { transform: rotate(-4deg); }
@keyframes pointBob { 0%,100%{transform:translateX(0)} 50%{transform:translateX(5px)} }
.lumi-stage[data-mood="hug"]   .lumi-arm-l { d: path("M28 74 q18 14 30 6"); }
.lumi-stage[data-mood="hug"]   .lumi-arm-r { d: path("M92 74 q-18 14 -30 6"); }
.lumi-stage[data-mood="hug"]   .lumi-aura  { opacity: .9 !important; transform: scale(1.15) !important; }
.lumi-stage[data-mood="lean"]  { transform: rotate(6deg) translateY(-2px); }
.lumi-stage[data-mood="dim"]   .lumi-aura  { opacity: .3 !important; animation: none; }
.lumi-stage[data-mood="dim"]   .lumi-core  { filter: saturate(.7) brightness(.92); }
.lumi-stage[data-mood="dim"]   .lumi-smile { d: path("M50 72 q10 4 20 0"); }
.lumi-stage[data-mood="glow"]  .lumi-aura  { opacity: 1 !important; transform: scale(1.3) !important; }
.lumi-stage[data-mood="glow"]  .lumi-core  { filter: brightness(1.12); }
.lumi-stage[data-mood="happy"] .lumi-smile { d: path("M48 68 q12 12 24 0"); }

.lumi-stage.lumi-pulse { animation: lumiPulse .7s var(--ease); }
@keyframes lumiPulse { 0%{transform:scale(1)} 40%{transform:scale(1.14)} 100%{transform:scale(1)} }

.lumi-bubble {
  position: absolute; top: -6px; inset-inline-start: 100%;
  background: var(--card); border-radius: 16px; padding: 8px 12px;
  box-shadow: var(--shadow-soft); font-size: 22px;
}

/* ---- stage (mechanics mount) ---- */
.stage { flex: 1; display: flex; flex-direction: column; justify-content: center; min-height: 0; }

/* ---- choice mechanic ---- */
.choice { display: flex; flex-direction: column; align-items: center; gap: 18px; }
.choice-prompt { display: flex; flex-direction: column; align-items: center; gap: 10px; }
.prompt-replay {
  width: var(--touch); height: var(--touch); border-radius: 50%;
  background: linear-gradient(160deg, var(--gold), var(--amber));
  box-shadow: var(--shadow-card); display: grid; place-items: center;
  font-size: 30px; transition: transform .15s var(--ease);
}
.prompt-replay:active { transform: scale(.92); }
.choice-instr {
  font-size: 17px; font-weight: 700; color: #fff6ec; text-shadow: 0 1px 4px rgba(46,36,64,.5);
}
.choice-cards { display: flex; gap: var(--gap); flex-wrap: wrap; justify-content: center; }
.card {
  width: 108px; height: 118px; border-radius: var(--radius);
  background: var(--card); border: 3px solid var(--card-edge);
  box-shadow: var(--shadow-card); display: grid; place-items: center;
  transition: transform .18s var(--ease), border-color .2s, box-shadow .2s, opacity .3s;
}
.card:active { transform: scale(.95); }
.card-emoji { font-size: 56px; line-height: 1; }
.card--armed { border-color: var(--gold); transform: translateY(-6px) scale(1.03); box-shadow: 0 14px 30px rgba(245,151,43,.4); }
.card--correct { border-color: var(--sage); background: #f0f8f0; animation: pop .5s var(--ease); }
.card--soft { border-color: var(--peach); opacity: .9; } /* gentle, never red */
.card--faded { opacity: .28; filter: grayscale(.6); }
.card--beckon { animation: beckon 1s ease-in-out infinite; border-color: var(--gold); }
@keyframes pop { 0%{transform:scale(1)} 45%{transform:scale(1.12)} 100%{transform:scale(1)} }
@keyframes beckon { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px) scale(1.04)} }

.help-btn {
  width: 52px; height: 52px; border-radius: 50%; font-size: 22px;
  background: rgba(255,246,236,.9); box-shadow: var(--shadow-soft);
  align-self: center;
}

/* ---- meet ---- */
.meet { display: flex; justify-content: center; align-items: center; }
.meet-scene { position: relative; width: 200px; height: 200px; display: grid; place-items: center;
  opacity: 0; transform: scale(.6); transition: opacity .6s, transform .7s var(--ease); }
.meet-scene.meet-in { opacity: 1; transform: scale(1); }
.meet-halo { position: absolute; inset: 0; border-radius: 50%;
  background: radial-gradient(circle, var(--lumi-aura), transparent 70%);
  animation: breathe 3s ease-in-out infinite; }
.meet-emoji { font-size: 116px; position: relative; z-index: 2; filter: drop-shadow(0 8px 18px rgba(46,36,64,.4)); }

/* ---- produce ---- */
.produce { display: flex; flex-direction: column; align-items: center; gap: 20px; }
.mic-btn { position: relative; width: 96px; height: 96px; border-radius: 50%;
  background: linear-gradient(160deg, var(--coral), var(--coral-deep));
  box-shadow: var(--shadow-card); display: grid; place-items: center; font-size: 44px; }
.mic-ring { position: absolute; inset: -6px; border-radius: 50%; border: 4px solid var(--coral);
  opacity: 0; }
.mic-btn.mic--live .mic-ring { opacity: 1; animation: ring 1s ease-out infinite; }
.mic-btn.mic--heard { background: linear-gradient(160deg, var(--gold), var(--amber)); }
@keyframes ring { 0%{transform:scale(1); opacity:.8} 100%{transform:scale(1.5); opacity:0} }
.skip-btn { font-size: 15px; font-weight: 700; color: #fff6ec; background: rgba(46,36,64,.3);
  padding: 10px 20px; border-radius: 999px; }

/* ---- finale ---- */
.finale { display: flex; flex-direction: column; align-items: center; gap: 16px; text-align: center; position: relative; }
.finale-glow { position: absolute; top: -30px; width: 260px; height: 260px; border-radius: 50%;
  background: radial-gradient(circle, var(--lumi-aura), transparent 68%); animation: breathe 3s ease-in-out infinite; }
.finale-lanterns { display: flex; gap: 8px; z-index: 2; }
.finale-tagline { font-size: 22px; font-weight: 800; color: #fff6ec; text-shadow: 0 2px 8px rgba(46,36,64,.6); z-index: 2; }
.finale-parent { background: var(--panel); border-radius: var(--radius); padding: 14px 18px; max-width: 420px;
  font-size: 14px; line-height: 1.6; color: var(--ink); box-shadow: var(--shadow-soft); z-index: 2; }
.finale-again { font-size: 16px; font-weight: 800; color: var(--dusk-deep);
  background: linear-gradient(160deg, var(--gold), var(--amber)); padding: 12px 28px; border-radius: 999px;
  box-shadow: var(--shadow-card); z-index: 2; }

/* ---- BKT peek (grown-ups only) ---- */
.peek { position: fixed; inset-inline-end: 12px; bottom: 12px; width: 240px; z-index: 20;
  background: var(--panel); border-radius: var(--radius); padding: 12px 14px; box-shadow: var(--shadow-card);
  display: none; }
.peek.peek--open { display: block; }
.peek h4 { margin: 0 0 8px; font-size: 13px; color: var(--dusk-deep); }
.peek-row { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; font-size: 12px; }
.peek-emoji { font-size: 18px; }
.peek-bar { flex: 1; height: 8px; background: #eadfce; border-radius: 999px; overflow: hidden; }
.peek-bar i { display: block; height: 100%; background: linear-gradient(90deg, var(--sage), var(--gold)); }
.peek-num { min-width: 74px; text-align: end; color: var(--ink-soft); }

/* ---- intro overlay ---- */
.intro { position: fixed; inset: 0; z-index: 30; display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: 22px; text-align: center; padding: 24px;
  background: radial-gradient(120% 80% at 50% 108%, var(--sky-glow) 0%, var(--sky-low) 24%, var(--sky-mid) 58%, var(--sky-top) 100%); }
.intro-lumi { width: 150px; height: 160px; }
.intro-title { font-size: 30px; font-weight: 800; color: #fff6ec; text-shadow: 0 2px 10px rgba(46,36,64,.6); }
.intro-tag { font-size: 18px; color: #ffe8d2; max-width: 360px; line-height: 1.5; }
.intro-tag .en { display: block; opacity: .8; font-size: 15px; margin-top: 4px; }
.intro-parent { max-width: 380px; font-size: 13.5px; line-height: 1.6; color: var(--ink);
  background: var(--panel); border-radius: var(--radius); padding: 12px 16px; box-shadow: var(--shadow-soft); }
.intro-start { font-size: 20px; font-weight: 800; color: var(--dusk-deep);
  background: linear-gradient(160deg, var(--gold), var(--amber)); padding: 16px 44px; border-radius: 999px;
  box-shadow: var(--shadow-card); min-height: var(--touch); }
.intro--hidden { display: none; }

/* ---- sparkles ---- */
.spark { position: fixed; width: 10px; height: 10px; border-radius: 50%; z-index: 40; pointer-events: none;
  background: radial-gradient(circle, var(--lantern-glow), var(--gold)); transform: translate(-50%,-50%);
  animation: sparkFly .72s ease-out forwards; }
@keyframes sparkFly { 0%{opacity:1; transform:translate(-50%,-50%) scale(1)}
  100%{opacity:0; transform:translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(.3)} }

/* ============================================================
   v2 MEASURED-MECHANIC CHROME (shared by path-choice / light-beam / scene-hide)
   The CENTRAL TARGET button replays the target word/chunk — options never speak
   during measurement. First tap on an option SELECTS (the two-tap fix, §1).
   ============================================================ */
.measure { position: relative; flex: 1; width: 100%; display: flex; flex-direction: column; gap: 10px; min-height: 0; }
.measure-top { display: flex; flex-direction: column; align-items: center; gap: 8px; z-index: 6; }
.measure-instr { font-size: 16px; font-weight: 700; color: #fff6ec; text-shadow: 0 1px 4px rgba(46,36,64,.55); }
.target-btn { position: relative; min-width: 128px; height: 74px; padding: 0 28px; border-radius: 999px;
  background: linear-gradient(160deg, var(--gold), var(--amber)); box-shadow: var(--shadow-card);
  display: grid; place-items: center; color: var(--dusk-deep); }
.target-ic { font-size: 38px; position: relative; z-index: 2; }
.target-btn:active { transform: scale(.94); }
.target-btn::after { content: ""; position: absolute; inset: -6px; border-radius: 999px;
  border: 3px solid var(--lantern-glow); opacity: 0; }
.target-btn.pinging::after { animation: tping .75s ease-out; }
@keyframes tping { 0%{opacity:.85; transform:scale(1)} 100%{opacity:0; transform:scale(1.4)} }
.measure-scene { position: relative; flex: 1; min-height: 0; }

/* ---- path-choice: trails fork away, lead Lumi to the animal ---- */
.paths { position: absolute; inset: 0; display: flex; align-items: flex-end; justify-content: center;
  gap: clamp(10px, 5vw, 30px); padding-bottom: 6px; }
.paths .fork { position: absolute; bottom: -2px; inset-inline-start: 50%; transform: translateX(50%);
  font-size: 26px; z-index: 4; filter: drop-shadow(0 0 12px var(--lantern-glow)); }
.trail { position: relative; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: flex-end;
  transition: opacity .4s; }
.trail-line { width: 6px; flex: 1; min-height: 34px; margin-bottom: 8px; border-radius: 6px; opacity: .5;
  background: repeating-linear-gradient(180deg, var(--lantern-glow) 0 7px, transparent 7px 17px); }
.trail-animal { width: clamp(84px, 22vw, 116px); height: clamp(84px, 22vw, 116px); border-radius: 26px;
  background: var(--card); border: 3px solid var(--card-edge); box-shadow: var(--shadow-card);
  display: grid; place-items: center; transition: transform .18s var(--ease), border-color .2s, box-shadow .3s; }
.trail-animal:active { transform: scale(.95); }
.ta-emoji { font-size: clamp(46px, 12vw, 64px); line-height: 1; }
.trail-animal.armed { transform: translateY(-6px) scale(1.05); border-color: var(--gold); box-shadow: 0 0 22px 5px rgba(255,210,120,.5); }
.trail-animal.soft { border-color: var(--peach); }
.trail.chosen .trail-line { opacity: 1; }
.trail.chosen .trail-animal { border-color: var(--sage); background: #f1faf1; }
.paths.leading .trail:not(.chosen) { opacity: .45; }
.trail.beckon .trail-animal { animation: beckon 1s ease-in-out infinite; border-color: var(--gold); }
.trail.faded { opacity: .3; filter: grayscale(.6); pointer-events: none; }

/* ---- light-beam: a night field of silhouettes; sweep a beam to find one ---- */
.beam-scene { position: absolute; inset: 0; border-radius: 20px; overflow: hidden; touch-action: none;
  background: radial-gradient(120% 100% at 50% 120%, #2c2244 0%, #1d1730 70%, #171225 100%); }
.beam { position: absolute; width: 190px; height: 190px; transform: translate(-50%,-50%); pointer-events: none;
  border-radius: 50%; mix-blend-mode: screen;
  background: radial-gradient(circle, rgba(255,240,190,.55), rgba(255,240,190,.14) 45%, transparent 70%); }
.beam-animal { position: absolute; transform: translate(50%,-50%); width: clamp(64px,16vw,92px); height: clamp(64px,16vw,92px);
  border-radius: 50%; display: grid; place-items: center; font-size: clamp(40px,10vw,58px);
  opacity: .3; filter: grayscale(.75) brightness(.55); transition: opacity .25s, filter .25s, transform .2s; }
.beam-animal.found { opacity: 1; filter: none; }
.beam-animal.armed { transform: translate(50%,-50%) scale(1.14); }
.beam-animal.chosen { opacity: 1; filter: none; }
.beam-animal.soft { filter: none; opacity: 1; }
.beam-animal.beckon { animation: beckon 1s ease-in-out infinite; }
.beam-animal.faded { opacity: .1; }

/* ---- scene-hide: peekers sit in a world (peeker styles from components.css) ---- */
.hide-scene { position: absolute; inset: 0; border-radius: 20px; overflow: hidden; }
.hide-scene .scene-bg { border-radius: 20px; }

/* ---- woven parent moment (§7) ---- */
.parent-moment { display: flex; flex-direction: column; align-items: center; gap: 16px; text-align: center; padding: 8px; }
.pm-badge { font-weight: 800; color: var(--dusk-deep); background: var(--gold); padding: 6px 16px; border-radius: 999px; }
.pm-body { background: var(--panel); border-radius: var(--radius); padding: 14px 18px; max-width: 430px;
  font-size: 15px; line-height: 1.65; color: var(--ink); box-shadow: var(--shadow-soft); }
.pm-body b[lang="en"] { direction: ltr; unicode-bidi: isolate; }

/* ---- produce self-listening loop (§6) ---- */
.produce-loop { display: flex; gap: 16px; }
.loop-btn { width: 74px; height: 74px; border-radius: 50%; font-size: 34px;
  background: var(--card); box-shadow: var(--shadow-card); display: grid; place-items: center; }
.loop-btn:disabled { opacity: .4; }
.produce-actions { display: flex; gap: 14px; }
.again-btn, .continue-btn { font-size: 16px; font-weight: 800; padding: 12px 22px; border-radius: 999px;
  box-shadow: var(--shadow-card); min-height: 48px; }
.again-btn { background: var(--card); color: var(--dusk-deep); }
.continue-btn { background: linear-gradient(160deg, var(--gold), var(--amber)); color: var(--dusk-deep); }

/* ---- transparent grown-ups evidence panel (§5) ---- */
.peek-legend { font-size: 10px; color: var(--ink-soft); margin-bottom: 8px; line-height: 1.45; }
.peek-word { display: flex; align-items: center; gap: 5px; margin-bottom: 6px; font-size: 13px; }
.pw-emoji { font-size: 18px; }
.ev { font-size: 14px; filter: grayscale(1); opacity: .28; }
.ev.on { filter: none; opacity: 1; }
.pw-ctx { font-size: 11px; color: var(--ink-soft); margin-inline-start: auto; }
.peek-foot { font-size: 10px; color: var(--ink-soft); margin-top: 8px; line-height: 1.45;
  border-top: 1px solid #eadfce; padding-top: 6px; }

/* ---- finale: a gate of light (§8) ---- */
.finale-gate { font-size: 64px; z-index: 2; filter: drop-shadow(0 0 22px var(--lantern-glow)); animation: breathe 3s ease-in-out infinite; }
.finale-map { font-size: 14px; color: #ffe8d2; z-index: 2; }
.finale-parent b[lang="en"] { direction: ltr; unicode-bidi: isolate; }
</style>
</head>
<body>
<div class="sky"></div>

<div class="app">
  <div class="journey-top">
    <div class="beat-label" id="beatLabel">מסע</div>
    <button class="peek-toggle" id="peekToggle" type="button">לַמְּבֻגָּרִים</button>
  </div>
  <div class="path" id="path" aria-hidden="true"></div>
  <div class="lumi-zone"><div id="lumi"></div></div>
  <div class="stage" id="stage"></div>
</div>

<aside class="peek" id="peek"><h4>מה לומי יודע על כל מילה</h4><div id="peekBody"></div></aside>

<!-- intro -->
<div class="intro" id="intro">
  <div class="intro-lumi" id="introLumi"></div>
  <div class="intro-title">לוּמִי</div>
  <div class="intro-tag">
    לוּמִי מְחַפֵּשׂ שַׁעֲרֵי־אוֹר בְּעוֹלָם שֶׁל חַיּוֹת. כָּל מִלָּה שֶׁתְּגַלּוּ מְאִירָה פָּנָס וּפוֹתַחַת אֶת הַדֶּרֶךְ הָלְאָה.
    <span class="en" lang="en">Every word opens the way</span>
  </div>
  <div class="intro-parent" lang="he">
    <strong>לַהוֹרֶה (10 שְׁנִיּוֹת):</strong> הַיּוֹם לוּמִי יִפְגּוֹשׁ חַיּוֹת. אֵין צֹרֶךְ לְתַרְגֵּם —
    תְּנוּ לַיֶּלֶד.ה לְהַקְשִׁיב לָאַנְגְּלִית, לְהַבִּיט בַּתְּמוּנָה וּלְנַסּוֹת.
  </div>
  <button class="intro-start" id="startBtn" type="button">▶ בּוֹאוּ נַתְחִיל</button>
</div>

<!-- data + engine (order matters) -->
<script src="js/data.js"></script>
<script src="js/audio.js"></script>
<script src="js/lumi-character.js"></script>
<script src="js/bkt.js"></script>
<script src="js/resolve-practice.js"></script>
<script src="js/scene.js"></script>
<script src="js/mechanics/_measured-core.js"></script>
<script src="js/mechanics/_choice.js"></script>
<script src="js/mechanics/meet.js"></script>
<script src="js/mechanics/path-choice.js"></script>
<script src="js/mechanics/light-beam.js"></script>
<script src="js/mechanics/scene-hide.js"></script>
<script src="js/mechanics/function.js"></script>
<script src="js/mechanics/produce.js"></script>
<script src="js/engine.js"></script>
<script>
(function () {
  'use strict';
  var LEARNER = 'pilot-child';
  // Persist across sittings (Meytal 13.7): BKT, contexts, reps & discriminate wins
  // accrue day to day. A lantern in-progress resumes next session. ?reset=1 clears.
  if (/[?&]reset=1/.test(location.search)) {
    try { localStorage.removeItem('lumi-bkt-v1'); localStorage.removeItem('lumi-history-v1'); } catch (e) {}
  }

  // QA-only: ?autoplay=1 auto-answers so the whole journey renders for review.
  if (/[?&]autoplay=1/.test(location.search)) window.LUMI_AUTOPLAY = true;

  var lumiCtrl = LumiCharacter.mount(document.getElementById('lumi'));
  var introCtrl = LumiCharacter.mount(document.getElementById('introLumi'));
  introCtrl.setMood('glow');

  // peek panel toggle (grown-ups only)
  var peek = document.getElementById('peek');
  document.getElementById('peekToggle').addEventListener('click', function () {
    peek.classList.toggle('peek--open');
  });
  if (/[?&]peek=1/.test(location.search)) peek.classList.add('peek--open');

  function boot() {
    document.getElementById('intro').classList.add('intro--hidden');
    LumiEngine.start({
      learnerId: LEARNER,
      subtopic: 'pets',
      lumi: lumiCtrl,
      stageRoot: document.getElementById('stage'),
      pathRoot: document.getElementById('path'),
      headerRoot: document.getElementById('beatLabel'),
      peekRoot: document.getElementById('peekBody'),
    });
  }

  document.getElementById('startBtn').addEventListener('click', boot);

  // ---- QA harness (?qa=path|beam|scene|produce|parent|finale) — render ONE
  //      screen in isolation for headless screenshot verification. Not a child path.
  function qaRender(which) {
    document.getElementById('intro').classList.add('intro--hidden');
    var D = window.LUMI_DATA, stage = document.getElementById('stage');
    function find(dim, word) {
      return D.items.filter(function (it) {
        return it.subtopic === 'pets' && it.dimension === dim && it.target[0] === word;
      })[0];
    }
    var reps = (D.reps || {});
    lumiCtrl.setMood('listen');
    if (which === 'path') {
      LumiPathChoice.present(stage, { item: find('recognize','dog'), lumi: lumiCtrl, emoji: D.emoji,
        reps: reps, targetRep: reps.dog[0], instructionHe: D.instructions.listen_and_choose.he, showInstruction: true,
        onMeasured: function(){}, onDone: function(){} });
    } else if (which === 'beam') {
      LumiLightBeam.present(stage, { item: find('recognize','dog'), lumi: lumiCtrl, emoji: D.emoji,
        reps: reps, targetRep: reps.dog[1], instructionHe: D.instructions.listen_and_choose.he, showInstruction: true,
        onMeasured: function(){}, onDone: function(){} });
    } else if (which === 'careful') {
      LumiLightBeam.present(stage, { item: find('discriminate','dog'), lumi: lumiCtrl, emoji: D.emoji,
        reps: reps, targetRep: reps.dog[2] || reps.dog[1], instructionHe: D.instructions.listen_and_choose.he, showInstruction: true,
        onMeasured: function(){}, onDone: function(){} });
    } else if (which === 'scene') {
      LumiSceneHide.present(stage, { item: find('comprehend','dog'), lumi: lumiCtrl, emoji: D.emoji,
        reps: reps, targetRep: reps.dog[0], instructionHe: D.instructions.find_it.he, showInstruction: true,
        onMeasured: function(){}, onDone: function(){} });
    } else if (which === 'produce') {
      LumiProduce.present(stage, { item: find('produce','dog'), lumi: lumiCtrl, emoji: D.emoji, learnerId: LEARNER, onDone: function(){} });
    } else if (which === 'parent') {
      stage.innerHTML = '<div class="parent-moment" lang="he"><div class="pm-badge">רֶגַע לַהוֹרֶה</div>' +
        '<p class="pm-body">בַּדֶּרֶךְ לַמִּטְבָּח שַׁאֲלוּ: <b lang="en">Where is the dog?</b> אֶפְשָׁר לְהַצְבִּיעַ עַל צַעֲצוּעַ.</p>' +
        '<button class="btn-big">הַמְשִׁיכוּ ➜</button></div>';
    }
  }
  var qa = (location.search.match(/[?&]qa=([a-z]+)/) || [])[1];
  if (qa) { setTimeout(function () { qaRender(qa); }, 200); return; }

  // auto-boot when opened headless (?auto=1) for screenshot verification.
  if (/[?&]auto=1/.test(location.search)) setTimeout(boot, 300);
})();
</script>
</body>
</html>
```

---

## `lumi/app/js/_build-data.js`
```javascript
// _build-data.js — embeds the item bank into data.js so journey.html opens from file://
// Run from repo root:  node lumi/app/js/_build-data.js
// (Avnei-Yesod uses the same "embedded-data" trick; Lumi keeps its own, self-contained.)
const fs = require('fs');
const path = require('path');

const itemsDir = path.join(__dirname, '..', '..', 'items');
const items = JSON.parse(fs.readFileSync(path.join(itemsDir, 'animals.json'), 'utf8'));
const emoji = JSON.parse(fs.readFileSync(path.join(itemsDir, '_emoji.json'), 'utf8'));
const instructions = JSON.parse(fs.readFileSync(path.join(itemsDir, 'instructions-he.json'), 'utf8'));
// v2 §4: multi-representation glyphs per word (additive; does not touch item fields).
const repsRaw = JSON.parse(fs.readFileSync(path.join(itemsDir, '_reps.json'), 'utf8'));
const reps = {};
Object.keys(repsRaw).forEach((k) => { if (k[0] !== '_') reps[k] = repsRaw[k]; });

const banner =
  '// AUTO-GENERATED from lumi/items/*.json — do not edit by hand.\n' +
  '// Regenerate: node lumi/app/js/_build-data.js\n';
const body = 'window.LUMI_DATA = ' + JSON.stringify({ items, emoji, instructions, reps }) + ';\n';

fs.writeFileSync(path.join(__dirname, 'data.js'), banner + body);
console.log('data.js written:', items.length, 'items,', Object.keys(emoji).length, 'emoji,', Object.keys(reps).length, 'rep-sets');
```

---

## `lumi/app/js/audio.js`
```javascript
// ============================================================
// audio.js — Lumi's abstract audio layer.
// Pilot backend = English browser TTS (Web Speech). The mechanics NEVER call
// speechSynthesis directly; they call LumiAudio.speak(text) / .sequence([...]).
// Later, a recorded-character-voice backend can be dropped in behind the same
// API (a clip map keyed by text/id) without touching a single mechanic.
//
// Design notes:
//  - English only for content audio (audio_en). Hebrew is UI/help, spoken via
//    a separate he-IL utterance so the accent is right.
//  - Every call returns a Promise that resolves when the utterance ENDS, so
//    mechanics can await ×2-3 repeats (Meet) or gate the next beat.
//  - "two-tap" relies on playing a single word on demand — that is just speak().
// ============================================================
window.LumiAudio = (function () {
  'use strict';

  var RATE_EN = 0.82;   // slow & clear for a 6-year-old L2 listener
  var RATE_HE = 0.9;
  var PITCH   = 1.06;   // a hair bright — Lumi is a warm little creature

  // ---- future recorded-clip backend hook (empty in pilot) --------------------
  // If LumiAudio.clipMap[text] exists (an <audio> src / id), playClip() would be
  // used instead of TTS. Kept as a seam so recorded voice is a config swap.
  var clipMap = {};

  var voicesReady = false;
  function primeVoices() {
    if (typeof speechSynthesis === 'undefined') return;
    try {
      speechSynthesis.getVoices();
      speechSynthesis.onvoiceschanged = function () { voicesReady = true; };
    } catch (e) {}
  }
  primeVoices();

  function pickVoice(lang) {
    if (typeof speechSynthesis === 'undefined') return null;
    var voices = [];
    try { voices = speechSynthesis.getVoices() || []; } catch (e) { return null; }
    var pref = voices.filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf(lang) === 0; });
    // prefer a female/child-ish voice when available (heuristic on name)
    var nice = pref.find(function (v) { return /female|samantha|zira|google/i.test(v.name); });
    return nice || pref[0] || null;
  }

  function stop() {
    if (typeof speechSynthesis === 'undefined') return;
    try { speechSynthesis.cancel(); } catch (e) {}
  }

  // Core speak — lang: 'en' | 'he'. Resolves on end (or immediately if no TTS).
  function speak(text, opts) {
    opts = opts || {};
    var lang = opts.lang === 'he' ? 'he-IL' : 'en-US';
    return new Promise(function (resolve) {
      if (!text) { resolve(false); return; }

      // recorded-clip seam (pilot: never taken)
      if (clipMap[text]) { return playClip(clipMap[text], resolve); }

      if (typeof speechSynthesis === 'undefined') {
        // No TTS (some headless contexts). Resolve after a readable beat so the
        // visual flow still paces correctly.
        setTimeout(function () { resolve(false); }, Math.min(1400, 350 + text.length * 55));
        return;
      }
      try {
        stop();
        var u = new SpeechSynthesisUtterance(text);
        u.lang = lang;
        u.rate = lang === 'he-IL' ? RATE_HE : RATE_EN;
        u.pitch = PITCH;
        var v = pickVoice(lang === 'he-IL' ? 'he' : 'en');
        if (v) u.voice = v;
        var done = false;
        u.onend = function () { if (!done) { done = true; resolve(true); } };
        u.onerror = function () { if (!done) { done = true; resolve(false); } };
        speechSynthesis.speak(u);
        // safety timeout — some browsers drop onend
        setTimeout(function () { if (!done) { done = true; resolve(true); } }, 400 + text.length * 130);
      } catch (e) { resolve(false); }
    });
  }

  function playClip(src, resolve) {
    try {
      var a = new Audio(src);
      a.onended = function () { resolve(true); };
      a.onerror = function () { resolve(false); };
      a.play();
    } catch (e) { resolve(false); }
  }

  // speak English (content). audio_en is a string or array; array → sequence.
  function english(textOrArr, gapMs) {
    if (Array.isArray(textOrArr)) return sequence(textOrArr, gapMs, 'en');
    return speak(textOrArr, { lang: 'en' });
  }

  function hebrew(text) { return speak(text, { lang: 'he' }); }

  // sequence — play items back-to-back with a small gap. Used by Meet (×2-3).
  function sequence(list, gapMs, lang) {
    gapMs = gapMs == null ? 420 : gapMs;
    var i = 0;
    function next() {
      if (i >= list.length) return Promise.resolve(true);
      var t = list[i++];
      return speak(t, { lang: lang === 'he' ? 'he' : 'en' }).then(function () {
        return new Promise(function (r) { setTimeout(r, gapMs); }).then(next);
      });
    }
    return next();
  }

  return {
    speak: speak,
    english: english,
    hebrew: hebrew,
    sequence: sequence,
    stop: stop,
    clipMap: clipMap,     // exposed so a recorded-voice backend can register clips
  };
})();
```

---

## `lumi/app/js/bkt.js`
```javascript
// ============================================================
// bkt.js — Lumi's evidence engine (v2). BKT stays BEHIND THE SCENES for item
// selection; grown-ups see TRANSPARENT EVIDENCE, never "87% mastery" (v2 §5).
//
// Exactly THREE knowledge components (v2 §5):
//   • word_receptive       — "heard the word → found it"      (words bucket)
//   • chunk_comprehension   — "understood a whole instruction" (comp bucket)
//   • engagement/production — EVIDENCE ONLY, never mastery     (prod bucket)
//
// 🔒 Multi-context mastery gate (v2 §4): a word is NEVER "mastered" on a number
// alone. It also needs INDEPENDENT first-try success across ≥2 representation
// TYPES and ≥2 CONTEXTS (mechanics). pKnown feeds selection; the gate lights
// the lantern.
//
// Transparent evidence tracked per word (shown to grown-ups, v2 §5):
//   firstSuccess · successNoHelp · successNewImage · successInSentence ·
//   successNextSession
//
// Wiring contract:
//   path-choice / light-beam (measured, first attempt) → word_receptive
//   scene-hide  (measured, first attempt, chunk)        → chunk_comprehension
//   meet / function / produce                           → NEVER feed BKT
//
// Persistence: localStorage 'lumi-bkt-v1' (offline-first, file://-safe). A tiny
// separate 'lumi-history-v1' survives reset() so "success next session" is real.
// ============================================================
window.LumiBKT = (function () {
  'use strict';

  var STORAGE_KEY = 'lumi-bkt-v1';
  var HISTORY_KEY = 'lumi-history-v1';   // cross-session; NOT cleared by reset()

  var P = {
    word:          { pL0: 0.14, pT: 0.14, pG: 0.30, pS: 0.08 },
    comprehension: { pL0: 0.16, pT: 0.12, pG: 0.30, pS: 0.10 },
  };

  var MASTERY  = 0.82;   // v2 §5: starting threshold ~0.80–0.85 …
  var LIGHT_ON = 0.42;   // … gated by the multi-context rule below.
  var MIN_CORRECT_FOR_MASTERY = 2;
  var MIN_REPTYPES = 2;  // 🔒 v2 §4: independent success across ≥2 representations …
  var MIN_CONTEXTS = 2;  // 🔒 v2 §4: … AND ≥2 contexts (mechanics).

  // ---- storage ----
  function loadRaw(key) { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch (e) { return {}; } }
  function saveRaw(key, s) { try { localStorage.setItem(key, JSON.stringify(s)); } catch (e) {} }
  function load() { return loadRaw(STORAGE_KEY); }
  function save(s) { saveRaw(STORAGE_KEY, s); }

  function learnerRoot(state, learnerId) {
    var r = state[learnerId] || (state[learnerId] = {});
    r.words = r.words || {};
    r.comp  = r.comp  || {};
    r.prod  = r.prod  || {};
    r.met   = r.met   || {};
    if (r.session == null) r.session = 0;
    return r;
  }

  function emptyWord(kind) {
    var p = P[kind] || P.word;
    return {
      pKnown: p.pL0, attempts: 0, correct: 0, wrong: 0, masteredAt: null,
      repTypes: [], contexts: [],                    // multi-context gate evidence
      discriminateSuccess: false,                    // 🔒 a REAL confusable-pair win (Meytal 13.7)
      firstSuccess: false, successNoHelp: false,     // transparent evidence flags
      successNewImage: false, successInSentence: false, successNextSession: false,
    };
  }
  function emptyProd() { return { attempts: 0, spoke: 0 }; }

  function bktUpdate(pKnown, isCorrect, p) {
    var post;
    if (isCorrect) {
      var nC = pKnown * (1 - p.pS), dC = nC + (1 - pKnown) * p.pG;
      post = dC > 0 ? nC / dC : pKnown;
    } else {
      var nW = pKnown * p.pS, dW = nW + (1 - pKnown) * (1 - p.pG);
      post = dW > 0 ? nW / dW : pKnown;
    }
    return post + (1 - post) * p.pT;
  }

  function pushUnique(arr, v) { if (v && arr.indexOf(v) === -1) arr.push(v); }

  // ---- session bookkeeping — each play sitting ADVANCES the session counter, so
  //      state accrues across days and "next session" evidence is genuine. ----
  function beginSession(learnerId) {
    var state = load();
    var root = learnerRoot(state, learnerId);
    root.session = (root.session || 0) + 1;
    save(state);
    return root.session;
  }

  // ---- Meet guard ----
  function markMet(learnerId, word) {
    var s = load(), r = learnerRoot(s, learnerId);
    r.met[word] = (r.met[word] || 0) + 1; save(s);
  }
  function hasMet(learnerId, word) {
    var r = learnerRoot(load(), learnerId); return (r.met[word] || 0) > 0;
  }

  // ---- the ONE measured-ingest point ----
  // evt: { learnerId, word, dimension, kc_comprehension, is_correct,
  //        repType, context, usedHelp, newImage }
  function ingest(evt) {
    if (!evt || !evt.word) return null;
    var dim = evt.dimension;
    var learnerId = evt.learnerId || 'local';
    var isWord = (dim === 'path' || dim === 'beam' || dim === 'careful' || dim === 'recognize' || dim === 'discriminate');
    var isComp = (dim === 'scene' || dim === 'comprehend') && evt.kc_comprehension !== false;
    if (!isWord && !isComp) return null;   // meet/function/produce never reach here

    var state = load();
    var root = learnerRoot(state, learnerId);
    var bucket = isComp ? root.comp : root.words;
    var kind = isComp ? 'comprehension' : 'word';
    var rec = bucket[evt.word] || (bucket[evt.word] = emptyWord(kind));
    var p = P[kind];

    rec.attempts++;
    if (evt.is_correct) rec.correct++; else rec.wrong++;
    rec.pKnown = bktUpdate(rec.pKnown, evt.is_correct === true, p);

    if (evt.is_correct) {
      pushUnique(rec.repTypes, evt.repType);
      pushUnique(rec.contexts, evt.context || dim);
      if (evt.isDiscriminate) rec.discriminateSuccess = true;  // a real confusable-pair win
      if (!rec.firstSuccess) rec.firstSuccess = true;
      if (!evt.usedHelp) rec.successNoHelp = true;
      if (evt.newImage) rec.successNewImage = true;
      if (isComp) rec.successInSentence = true;   // a chunk IS a sentence context
      // cross-session evidence (survives reset via HISTORY_KEY)
      if (recordHistorySuccess(learnerId, evt.word, root.session)) rec.successNextSession = true;
    }

    // 🔒 the gate: number AND breadth of evidence. For the WORD KC the context set
    // must include a REAL discriminate (confusable-pair) success — recognize
    // contexts alone can NEVER light the lantern (Meytal 13.7).
    if (!rec.masteredAt &&
        rec.pKnown >= MASTERY &&
        rec.correct >= MIN_CORRECT_FOR_MASTERY &&
        rec.repTypes.length >= (isComp ? 1 : MIN_REPTYPES) &&
        rec.contexts.length >= (isComp ? 1 : MIN_CONTEXTS) &&
        (isComp || rec.discriminateSuccess === true)) {
      rec.masteredAt = Date.now();
    }
    save(state);

    return {
      word: evt.word, kc: kind, pKnown: rec.pKnown, correct: rec.correct,
      contexts: rec.contexts.length, repTypes: rec.repTypes.length,
      lantern: wordLevel(rec), mastered: !!rec.masteredAt,
    };
  }

  // production evidence (engagement) — NEVER mastery, NEVER lanterns.
  function recordProduction(learnerId, word, spoke) {
    var s = load(), r = learnerRoot(s, learnerId);
    var rec = r.prod[word] || (r.prod[word] = emptyProd());
    rec.attempts++; if (spoke) rec.spoke++; save(s);
  }

  // history store (cross-session). Returns true if this word already had a
  // success in an EARLIER session (=> "success next session" evidence).
  function recordHistorySuccess(learnerId, word, session) {
    var h = loadRaw(HISTORY_KEY);
    var lr = h[learnerId] || (h[learnerId] = {});
    var w = lr[word] || (lr[word] = { sessions: [] });
    var earlier = w.sessions.some(function (s) { return s < session; });
    pushUnique(w.sessions, session);
    saveRaw(HISTORY_KEY, h);
    return earlier;
  }

  // ---- lantern level (v2 §8: lit = the multi-context gate is met) ----
  function wordLevel(rec) {
    if (rec && rec.masteredAt) return 'lit';
    if (rec && (rec.pKnown >= LIGHT_ON || rec.firstSuccess)) return 'dim';
    return 'off';
  }
  function lanternLevel(learnerId, word) {   // (learnerId, word) OR legacy (pKnown)
    if (typeof learnerId === 'number') { return learnerId >= MASTERY ? 'lit' : (learnerId >= LIGHT_ON ? 'dim' : 'off'); }
    return wordLevel(getWord(learnerId, word));
  }

  // ---- reads ----
  function getWord(learnerId, word) { return learnerRoot(load(), learnerId).words[word] || emptyWord('word'); }
  function getComprehension(learnerId, word) { return learnerRoot(load(), learnerId).comp[word] || emptyWord('comprehension'); }
  function isMastered(learnerId, word) { return !!getWord(learnerId, word).masteredAt; }
  function coveredContexts(learnerId, word) { return (getWord(learnerId, word).contexts || []).slice(); }
  function snapshot(learnerId) {
    var r = learnerRoot(load(), learnerId);
    return JSON.parse(JSON.stringify({ words: r.words, comp: r.comp, prod: r.prod, met: r.met }));
  }
  function reset(learnerId) {
    var s = load();
    var r = s[learnerId];
    if (!r) { r = s[learnerId] = { session: 0 }; }
    r.session = (r.session || 0) + 1;   // advance session (keep the counter for "next session")
    r.words = {}; r.comp = {}; r.prod = {}; r.met = {};
    save(s);
  }

  return {
    beginSession: beginSession,
    ingest: ingest,
    recordProduction: recordProduction,
    markMet: markMet, hasMet: hasMet,
    getWord: getWord, getComprehension: getComprehension,
    isMastered: isMastered, coveredContexts: coveredContexts,
    lanternLevel: lanternLevel, wordLevel: wordLevel,
    snapshot: snapshot, reset: reset,
    MASTERY: MASTERY, LIGHT_ON: LIGHT_ON,
    MIN_REPTYPES: MIN_REPTYPES, MIN_CONTEXTS: MIN_CONTEXTS,
  };
})();
```

---

## `lumi/app/js/data.js`
```javascript
// AUTO-GENERATED from lumi/items/*.json — do not edit by hand.
// Regenerate: node lumi/app/js/_build-data.js
window.LUMI_DATA = {"items":[{"id":"animals.pets.meet.dog.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"meet","target":["dog"],"measured":false,"media":{"img":"dog","animation":"lumi meets a dog","audio_en":["dog","dog","A dog!"]},"interaction":"none"},{"id":"animals.pets.recognize.dog.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["dog"],"measured":true,"prompt":{"audio_en":"dog","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"dog","correct":true},{"img":"star","correct":false},{"img":"cup","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש כלב"},{"id":"animals.pets.recognize.dog.02","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["dog"],"measured":true,"prompt":{"audio_en":"dog","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"flower","correct":false},{"img":"dog","correct":true},{"img":"shoe","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש כלב"},{"id":"animals.pets.recognize.dog.03","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["dog"],"measured":true,"prompt":{"audio_en":"dog","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"moon","correct":false},{"img":"apple","correct":false},{"img":"dog","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש כלב"},{"id":"animals.pets.produce.dog.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"produce","target":["dog"],"measured":false,"prompt":{"audio_en":"Can you say… dog?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!"},{"id":"animals.pets.meet.cat.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"meet","target":["cat"],"measured":false,"media":{"img":"cat","animation":"lumi meets a cat","audio_en":["cat","cat","A cat!"]},"interaction":"none"},{"id":"animals.pets.recognize.cat.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["cat"],"measured":true,"prompt":{"audio_en":"cat","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"cat","correct":true},{"img":"sun","correct":false},{"img":"hat","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש חתול"},{"id":"animals.pets.recognize.cat.02","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["cat"],"measured":true,"prompt":{"audio_en":"cat","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"book","correct":false},{"img":"cat","correct":true},{"img":"bus","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש חתול"},{"id":"animals.pets.recognize.cat.03","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["cat"],"measured":true,"prompt":{"audio_en":"cat","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"tree","correct":false},{"img":"ball","correct":false},{"img":"cat","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש חתול"},{"id":"animals.pets.produce.cat.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"produce","target":["cat"],"measured":false,"prompt":{"audio_en":"Can you say… cat?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!"},{"id":"animals.pets.meet.fish.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"meet","target":["fish"],"measured":false,"media":{"img":"fish","animation":"lumi meets a fish","audio_en":["fish","fish","A fish!"]},"interaction":"none"},{"id":"animals.pets.recognize.fish.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["fish"],"measured":true,"prompt":{"audio_en":"fish","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"fish","correct":true},{"img":"book","correct":false},{"img":"bus","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש דג"},{"id":"animals.pets.recognize.fish.02","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["fish"],"measured":true,"prompt":{"audio_en":"fish","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"tree","correct":false},{"img":"fish","correct":true},{"img":"ball","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש דג"},{"id":"animals.pets.recognize.fish.03","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["fish"],"measured":true,"prompt":{"audio_en":"fish","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"banana","correct":false},{"img":"sun","correct":false},{"img":"fish","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש דג"},{"id":"animals.pets.produce.fish.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"produce","target":["fish"],"measured":false,"prompt":{"audio_en":"Can you say… fish?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!"},{"id":"animals.pets.meet.bird.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"meet","target":["bird"],"measured":false,"media":{"img":"bird","animation":"lumi meets a bird","audio_en":["bird","bird","A bird!"]},"interaction":"none"},{"id":"animals.pets.recognize.bird.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["bird"],"measured":true,"prompt":{"audio_en":"bird","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"bird","correct":true},{"img":"sun","correct":false},{"img":"hat","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש ציפור"},{"id":"animals.pets.recognize.bird.02","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["bird"],"measured":true,"prompt":{"audio_en":"bird","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"book","correct":false},{"img":"bird","correct":true},{"img":"bus","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש ציפור"},{"id":"animals.pets.recognize.bird.03","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["bird"],"measured":true,"prompt":{"audio_en":"bird","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"tree","correct":false},{"img":"ball","correct":false},{"img":"bird","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש ציפור"},{"id":"animals.pets.produce.bird.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"produce","target":["bird"],"measured":false,"prompt":{"audio_en":"Can you say… bird?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!"},{"id":"animals.pets.meet.rabbit.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"meet","target":["rabbit"],"measured":false,"media":{"img":"rabbit","animation":"lumi meets a rabbit","audio_en":["rabbit","rabbit","A rabbit!"]},"interaction":"none"},{"id":"animals.pets.recognize.rabbit.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["rabbit"],"measured":true,"prompt":{"audio_en":"rabbit","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"rabbit","correct":true},{"img":"book","correct":false},{"img":"bus","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש ארנב"},{"id":"animals.pets.recognize.rabbit.02","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["rabbit"],"measured":true,"prompt":{"audio_en":"rabbit","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"tree","correct":false},{"img":"rabbit","correct":true},{"img":"ball","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש ארנב"},{"id":"animals.pets.recognize.rabbit.03","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["rabbit"],"measured":true,"prompt":{"audio_en":"rabbit","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"banana","correct":false},{"img":"sun","correct":false},{"img":"rabbit","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש ארנב"},{"id":"animals.pets.produce.rabbit.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"produce","target":["rabbit"],"measured":false,"prompt":{"audio_en":"Can you say… rabbit?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!"},{"id":"animals.farm.meet.cow.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"meet","target":["cow"],"measured":false,"media":{"img":"cow","animation":"lumi meets a cow","audio_en":["cow","cow","A cow!"]},"interaction":"none"},{"id":"animals.farm.recognize.cow.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["cow"],"measured":true,"prompt":{"audio_en":"cow","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"cow","correct":true},{"img":"sun","correct":false},{"img":"hat","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש פרה"},{"id":"animals.farm.recognize.cow.02","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["cow"],"measured":true,"prompt":{"audio_en":"cow","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"book","correct":false},{"img":"cow","correct":true},{"img":"bus","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש פרה"},{"id":"animals.farm.recognize.cow.03","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["cow"],"measured":true,"prompt":{"audio_en":"cow","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"tree","correct":false},{"img":"ball","correct":false},{"img":"cow","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש פרה"},{"id":"animals.farm.produce.cow.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"produce","target":["cow"],"measured":false,"prompt":{"audio_en":"Can you say… cow?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!"},{"id":"animals.farm.meet.horse.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"meet","target":["horse"],"measured":false,"media":{"img":"horse","animation":"lumi meets a horse","audio_en":["horse","horse","A horse!"]},"interaction":"none"},{"id":"animals.farm.recognize.horse.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["horse"],"measured":true,"prompt":{"audio_en":"horse","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"horse","correct":true},{"img":"shoe","correct":false},{"img":"moon","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש סוס"},{"id":"animals.farm.recognize.horse.02","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["horse"],"measured":true,"prompt":{"audio_en":"horse","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"apple","correct":false},{"img":"horse","correct":true},{"img":"car","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש סוס"},{"id":"animals.farm.recognize.horse.03","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["horse"],"measured":true,"prompt":{"audio_en":"horse","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"star","correct":false},{"img":"cup","correct":false},{"img":"horse","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש סוס"},{"id":"animals.farm.produce.horse.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"produce","target":["horse"],"measured":false,"prompt":{"audio_en":"Can you say… horse?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!"},{"id":"animals.farm.meet.duck.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"meet","target":["duck"],"measured":false,"media":{"img":"duck","animation":"lumi meets a duck","audio_en":["duck","duck","A duck!"]},"interaction":"none"},{"id":"animals.farm.recognize.duck.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["duck"],"measured":true,"prompt":{"audio_en":"duck","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"duck","correct":true},{"img":"hat","correct":false},{"img":"book","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש ברווז"},{"id":"animals.farm.recognize.duck.02","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["duck"],"measured":true,"prompt":{"audio_en":"duck","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"bus","correct":false},{"img":"duck","correct":true},{"img":"tree","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש ברווז"},{"id":"animals.farm.recognize.duck.03","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["duck"],"measured":true,"prompt":{"audio_en":"duck","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"ball","correct":false},{"img":"banana","correct":false},{"img":"duck","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש ברווז"},{"id":"animals.farm.produce.duck.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"produce","target":["duck"],"measured":false,"prompt":{"audio_en":"Can you say… duck?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!"},{"id":"animals.farm.meet.pig.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"meet","target":["pig"],"measured":false,"media":{"img":"pig","animation":"lumi meets a pig","audio_en":["pig","pig","A pig!"]},"interaction":"none"},{"id":"animals.farm.recognize.pig.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["pig"],"measured":true,"prompt":{"audio_en":"pig","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"pig","correct":true},{"img":"car","correct":false},{"img":"star","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש חזיר"},{"id":"animals.farm.recognize.pig.02","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["pig"],"measured":true,"prompt":{"audio_en":"pig","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"cup","correct":false},{"img":"pig","correct":true},{"img":"flower","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש חזיר"},{"id":"animals.farm.recognize.pig.03","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["pig"],"measured":true,"prompt":{"audio_en":"pig","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"shoe","correct":false},{"img":"moon","correct":false},{"img":"pig","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש חזיר"},{"id":"animals.farm.produce.pig.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"produce","target":["pig"],"measured":false,"prompt":{"audio_en":"Can you say… pig?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!"},{"id":"animals.farm.meet.sheep.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"meet","target":["sheep"],"measured":false,"media":{"img":"sheep","animation":"lumi meets a sheep","audio_en":["sheep","sheep","A sheep!"]},"interaction":"none","age_flag":true},{"id":"animals.farm.recognize.sheep.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["sheep"],"measured":true,"prompt":{"audio_en":"sheep","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"sheep","correct":true},{"img":"book","correct":false},{"img":"bus","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש כבשה","age_flag":true},{"id":"animals.farm.recognize.sheep.02","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["sheep"],"measured":true,"prompt":{"audio_en":"sheep","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"tree","correct":false},{"img":"sheep","correct":true},{"img":"ball","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש כבשה","age_flag":true},{"id":"animals.farm.recognize.sheep.03","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["sheep"],"measured":true,"prompt":{"audio_en":"sheep","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"banana","correct":false},{"img":"sun","correct":false},{"img":"sheep","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש כבשה","age_flag":true},{"id":"animals.farm.produce.sheep.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"produce","target":["sheep"],"measured":false,"prompt":{"audio_en":"Can you say… sheep?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!","age_flag":true},{"id":"animals.wild.meet.lion.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"meet","target":["lion"],"measured":false,"media":{"img":"lion","animation":"lumi meets a lion","audio_en":["lion","lion","A lion!"]},"interaction":"none"},{"id":"animals.wild.recognize.lion.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"recognize","target":["lion"],"measured":true,"prompt":{"audio_en":"lion","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"lion","correct":true},{"img":"ball","correct":false},{"img":"banana","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש אריה"},{"id":"animals.wild.recognize.lion.02","topic":"animals","subtopic":"wild","no_read":true,"dimension":"recognize","target":["lion"],"measured":true,"prompt":{"audio_en":"lion","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"sun","correct":false},{"img":"lion","correct":true},{"img":"hat","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש אריה"},{"id":"animals.wild.recognize.lion.03","topic":"animals","subtopic":"wild","no_read":true,"dimension":"recognize","target":["lion"],"measured":true,"prompt":{"audio_en":"lion","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"book","correct":false},{"img":"bus","correct":false},{"img":"lion","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש אריה"},{"id":"animals.wild.produce.lion.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"produce","target":["lion"],"measured":false,"prompt":{"audio_en":"Can you say… lion?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!"},{"id":"animals.wild.meet.elephant.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"meet","target":["elephant"],"measured":false,"media":{"img":"elephant","animation":"lumi meets a elephant","audio_en":["elephant","elephant","A elephant!"]},"interaction":"none"},{"id":"animals.wild.recognize.elephant.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"recognize","target":["elephant"],"measured":true,"prompt":{"audio_en":"elephant","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"elephant","correct":true},{"img":"shoe","correct":false},{"img":"moon","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש פיל"},{"id":"animals.wild.recognize.elephant.02","topic":"animals","subtopic":"wild","no_read":true,"dimension":"recognize","target":["elephant"],"measured":true,"prompt":{"audio_en":"elephant","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"apple","correct":false},{"img":"elephant","correct":true},{"img":"car","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש פיל"},{"id":"animals.wild.recognize.elephant.03","topic":"animals","subtopic":"wild","no_read":true,"dimension":"recognize","target":["elephant"],"measured":true,"prompt":{"audio_en":"elephant","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"star","correct":false},{"img":"cup","correct":false},{"img":"elephant","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש פיל"},{"id":"animals.wild.produce.elephant.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"produce","target":["elephant"],"measured":false,"prompt":{"audio_en":"Can you say… elephant?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!"},{"id":"animals.wild.meet.monkey.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"meet","target":["monkey"],"measured":false,"media":{"img":"monkey","animation":"lumi meets a monkey","audio_en":["monkey","monkey","A monkey!"]},"interaction":"none"},{"id":"animals.wild.recognize.monkey.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"recognize","target":["monkey"],"measured":true,"prompt":{"audio_en":"monkey","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"monkey","correct":true},{"img":"car","correct":false},{"img":"star","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש קוף"},{"id":"animals.wild.recognize.monkey.02","topic":"animals","subtopic":"wild","no_read":true,"dimension":"recognize","target":["monkey"],"measured":true,"prompt":{"audio_en":"monkey","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"cup","correct":false},{"img":"monkey","correct":true},{"img":"flower","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש קוף"},{"id":"animals.wild.recognize.monkey.03","topic":"animals","subtopic":"wild","no_read":true,"dimension":"recognize","target":["monkey"],"measured":true,"prompt":{"audio_en":"monkey","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"shoe","correct":false},{"img":"moon","correct":false},{"img":"monkey","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש קוף"},{"id":"animals.wild.produce.monkey.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"produce","target":["monkey"],"measured":false,"prompt":{"audio_en":"Can you say… monkey?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!"},{"id":"animals.wild.meet.bear.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"meet","target":["bear"],"measured":false,"media":{"img":"bear","animation":"lumi meets a bear","audio_en":["bear","bear","A bear!"]},"interaction":"none"},{"id":"animals.wild.recognize.bear.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"recognize","target":["bear"],"measured":true,"prompt":{"audio_en":"bear","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"bear","correct":true},{"img":"sun","correct":false},{"img":"hat","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש דוב"},{"id":"animals.wild.recognize.bear.02","topic":"animals","subtopic":"wild","no_read":true,"dimension":"recognize","target":["bear"],"measured":true,"prompt":{"audio_en":"bear","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"book","correct":false},{"img":"bear","correct":true},{"img":"bus","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש דוב"},{"id":"animals.wild.recognize.bear.03","topic":"animals","subtopic":"wild","no_read":true,"dimension":"recognize","target":["bear"],"measured":true,"prompt":{"audio_en":"bear","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"tree","correct":false},{"img":"ball","correct":false},{"img":"bear","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש דוב"},{"id":"animals.wild.produce.bear.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"produce","target":["bear"],"measured":false,"prompt":{"audio_en":"Can you say… bear?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!"},{"id":"animals.pets.discriminate.dog.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"discriminate","target":["dog"],"measured":true,"confusable_with":"cat","prompt":{"audio_en":"dog","gesture":"lumi listens carefully","instruction_key":"listen_and_choose"},"options":[{"img":"dog","correct":true},{"img":"cat","correct":false},{"img":"fish","correct":false}],"distractor_rationale":"within-category; prototypical-pet visual confusion","help_he":"לומי מחפש כלב"},{"id":"animals.pets.discriminate.rabbit.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"discriminate","target":["rabbit"],"measured":true,"confusable_with":"cat","prompt":{"audio_en":"rabbit","gesture":"lumi listens carefully","instruction_key":"listen_and_choose"},"options":[{"img":"cat","correct":false},{"img":"rabbit","correct":true},{"img":"bird","correct":false}],"distractor_rationale":"within-category; furry+ears visual near-pair","help_he":"לומי מחפש ארנב"},{"id":"animals.farm.discriminate.duck.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"discriminate","target":["duck"],"measured":true,"confusable_with":"dog","prompt":{"audio_en":"duck","gesture":"lumi listens carefully","instruction_key":"listen_and_choose"},"options":[{"img":"dog","correct":false},{"img":"cow","correct":false},{"img":"duck","correct":true}],"distractor_rationale":"phonetic /d/ onset near-pair (dog MET in pets)","help_he":"לומי מחפש ברווז"},{"id":"animals.farm.discriminate.horse.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"discriminate","target":["horse"],"measured":true,"confusable_with":"cow","prompt":{"audio_en":"horse","gesture":"lumi listens carefully","instruction_key":"listen_and_choose"},"options":[{"img":"horse","correct":true},{"img":"cow","correct":false},{"img":"pig","correct":false}],"distractor_rationale":"within-category; big-farm-animal visual confusion","help_he":"לומי מחפש סוס"},{"id":"animals.wild.discriminate.bear.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"discriminate","target":["bear"],"measured":true,"confusable_with":"bird","prompt":{"audio_en":"bear","gesture":"lumi listens carefully","instruction_key":"listen_and_choose"},"options":[{"img":"bird","correct":false},{"img":"bear","correct":true},{"img":"lion","correct":false}],"distractor_rationale":"phonetic /b/ onset near-pair (bird MET in pets)","help_he":"לומי מחפש דוב"},{"id":"animals.wild.discriminate.lion.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"discriminate","target":["lion"],"measured":true,"confusable_with":"bear","prompt":{"audio_en":"lion","gesture":"lumi listens carefully","instruction_key":"listen_and_choose"},"options":[{"img":"bear","correct":false},{"img":"monkey","correct":false},{"img":"lion","correct":true}],"distractor_rationale":"within-category; big-predator visual confusion","help_he":"לומי מחפש אריה"},{"id":"animals.pets.discriminate.cat.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"discriminate","target":["cat"],"measured":true,"confusable_with":"cow","prompt":{"audio_en":"cat","gesture":"lumi listens carefully","instruction_key":"listen_and_choose"},"options":[{"img":"cow","correct":false},{"img":"cat","correct":true},{"img":"dog","correct":false}],"distractor_rationale":"phonetic /k/ onset near-pair (cow MET in farm)","help_he":"לומי מחפש חתול"},{"id":"animals.pets.discriminate.fish.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"discriminate","target":["fish"],"measured":true,"confusable_with":"bird","prompt":{"audio_en":"fish","gesture":"lumi listens carefully","instruction_key":"listen_and_choose"},"options":[{"img":"bird","correct":false},{"img":"cat","correct":false},{"img":"fish","correct":true}],"distractor_rationale":"within-category; small-pet visual near-pair","help_he":"לומי מחפש דג"},{"id":"animals.pets.discriminate.bird.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"discriminate","target":["bird"],"measured":true,"confusable_with":"bear","prompt":{"audio_en":"bird","gesture":"lumi listens carefully","instruction_key":"listen_and_choose"},"options":[{"img":"bird","correct":true},{"img":"bear","correct":false},{"img":"fish","correct":false}],"distractor_rationale":"phonetic /b/ onset near-pair (bear MET in wild)","help_he":"לומי מחפש ציפור"},{"id":"animals.farm.discriminate.cow.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"discriminate","target":["cow"],"measured":true,"confusable_with":"pig","prompt":{"audio_en":"cow","gesture":"lumi listens carefully","instruction_key":"listen_and_choose"},"options":[{"img":"pig","correct":false},{"img":"cow","correct":true},{"img":"horse","correct":false}],"distractor_rationale":"within-category; farm-animal visual confusion","help_he":"לומי מחפש פרה"},{"id":"animals.farm.discriminate.pig.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"discriminate","target":["pig"],"measured":true,"confusable_with":"sheep","prompt":{"audio_en":"pig","gesture":"lumi listens carefully","instruction_key":"listen_and_choose"},"options":[{"img":"pig","correct":true},{"img":"sheep","correct":false},{"img":"cow","correct":false}],"distractor_rationale":"within-category; farm-animal visual confusion","help_he":"לומי מחפש חזיר"},{"id":"animals.farm.discriminate.sheep.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"discriminate","target":["sheep"],"measured":true,"confusable_with":"horse","prompt":{"audio_en":"sheep","gesture":"lumi listens carefully","instruction_key":"listen_and_choose"},"options":[{"img":"horse","correct":false},{"img":"cow","correct":false},{"img":"sheep","correct":true}],"distractor_rationale":"within-category; farm-animal visual confusion","help_he":"לומי מחפש כבשה","age_flag":true},{"id":"animals.wild.discriminate.elephant.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"discriminate","target":["elephant"],"measured":true,"confusable_with":"bear","prompt":{"audio_en":"elephant","gesture":"lumi listens carefully","instruction_key":"listen_and_choose"},"options":[{"img":"bear","correct":false},{"img":"elephant","correct":true},{"img":"lion","correct":false}],"distractor_rationale":"within-category; big-wild-animal visual confusion","help_he":"לומי מחפש פיל"},{"id":"animals.wild.discriminate.monkey.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"discriminate","target":["monkey"],"measured":true,"confusable_with":"lion","prompt":{"audio_en":"monkey","gesture":"lumi listens carefully","instruction_key":"listen_and_choose"},"options":[{"img":"monkey","correct":true},{"img":"lion","correct":false},{"img":"elephant","correct":false}],"distractor_rationale":"within-category; wild-animal visual confusion","help_he":"לומי מחפש קוף"},{"id":"animals.pets.comprehend.dog.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"comprehend","target":["dog"],"measured":true,"kc_comprehension":true,"prompt":{"audio_en":"Where is the dog?","gesture":"lumi points and asks","instruction_key":"find_it"},"options":[{"img":"dog","correct":true},{"img":"cat","correct":false},{"img":"bird","correct":false}],"distractor_rationale":"within-topic; chunk carries the instruction"},{"id":"animals.pets.comprehend.cat.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"comprehend","target":["cat"],"measured":true,"kc_comprehension":true,"prompt":{"audio_en":"Where is the cat?","gesture":"lumi points and asks","instruction_key":"find_it"},"options":[{"img":"fish","correct":false},{"img":"cat","correct":true},{"img":"rabbit","correct":false}],"distractor_rationale":"within-topic; chunk carries the instruction"},{"id":"animals.farm.comprehend.cow.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"comprehend","target":["cow"],"measured":true,"kc_comprehension":true,"prompt":{"audio_en":"Where is the cow?","gesture":"lumi points and asks","instruction_key":"find_it"},"options":[{"img":"duck","correct":false},{"img":"pig","correct":false},{"img":"cow","correct":true}],"distractor_rationale":"within-topic; chunk carries the instruction"},{"id":"animals.farm.comprehend.duck.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"comprehend","target":["duck"],"measured":true,"kc_comprehension":true,"prompt":{"audio_en":"Find the duck.","gesture":"lumi points and asks","instruction_key":"find_it"},"options":[{"img":"duck","correct":true},{"img":"horse","correct":false},{"img":"sheep","correct":false}],"distractor_rationale":"within-topic; chunk carries the instruction"},{"id":"animals.wild.comprehend.lion.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"comprehend","target":["lion"],"measured":true,"kc_comprehension":true,"prompt":{"audio_en":"Where is the lion?","gesture":"lumi points and asks","instruction_key":"find_it"},"options":[{"img":"monkey","correct":false},{"img":"lion","correct":true},{"img":"bear","correct":false}],"distractor_rationale":"within-topic; chunk carries the instruction"},{"id":"animals.wild.comprehend.monkey.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"comprehend","target":["monkey"],"measured":true,"kc_comprehension":true,"prompt":{"audio_en":"Find the monkey.","gesture":"lumi points and asks","instruction_key":"find_it"},"options":[{"img":"elephant","correct":false},{"img":"lion","correct":false},{"img":"monkey","correct":true}],"distractor_rationale":"within-topic; chunk carries the instruction"},{"id":"animals.pets.function.dog.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"function","target":["dog"],"measured":false,"prompt":{"audio_en":"I like dogs!","gesture":"lumi hugs and smiles"},"task_audio":"Give Lumi the animal.","task_key":"give_it","options":[{"img":"dog","correct":true},{"img":"cat","correct":false},{"img":"fish","correct":false}],"distractor_rationale":"engagement scenario; not measured"},{"id":"animals.farm.function.duck.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"function","target":["duck"],"measured":false,"prompt":{"audio_en":"I like ducks!","gesture":"lumi hugs and smiles"},"task_audio":"Give Lumi the animal.","task_key":"give_it","options":[{"img":"cow","correct":false},{"img":"duck","correct":true},{"img":"pig","correct":false}],"distractor_rationale":"engagement scenario; not measured"},{"id":"animals.wild.function.monkey.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"function","target":["monkey"],"measured":false,"prompt":{"audio_en":"I like monkeys!","gesture":"lumi hugs and smiles"},"task_audio":"Give Lumi the animal.","task_key":"give_it","options":[{"img":"lion","correct":false},{"img":"bear","correct":false},{"img":"monkey","correct":true}],"distractor_rationale":"engagement scenario; not measured"}],"emoji":{"dog":"🐶","cat":"🐱","fish":"🐟","bird":"🐦","rabbit":"🐰","cow":"🐮","horse":"🐴","duck":"🦆","pig":"🐷","sheep":"🐑","lion":"🦁","elephant":"🐘","monkey":"🐵","bear":"🐻","ball":"⚽","apple":"🍎","banana":"🍌","car":"🚗","sun":"☀️","star":"⭐","hat":"🎩","cup":"🥤","book":"📚","flower":"🌸","bus":"🚌","shoe":"👟","tree":"🌳","moon":"🌙"},"instructions":{"listen_and_choose":{"he":"הַקְשִׁיבוּ וּבְחֲרוּ","en_hint":"listen and choose"},"find_it":{"he":"מִצְאוּ אֶת הַתְּמוּנָה","en_hint":"find it"},"give_it":{"he":"תְּנוּ לְלוּמִי","en_hint":"give it to Lumi"},"say_it":{"he":"רוֹצִים לוֹמַר?","en_hint":"want to say it?"}},"reps":{"dog":[{"glyph":"🐶","type":"face"},{"glyph":"🐕","type":"full"},{"glyph":"🦮","type":"side"}],"cat":[{"glyph":"🐱","type":"face"},{"glyph":"🐈","type":"full"},{"glyph":"🐈‍⬛","type":"side"}],"fish":[{"glyph":"🐟","type":"side"},{"glyph":"🐠","type":"full"},{"glyph":"🐡","type":"round"}],"bird":[{"glyph":"🐦","type":"side"},{"glyph":"🐤","type":"chick"},{"glyph":"🦜","type":"parrot"}],"rabbit":[{"glyph":"🐰","type":"face"},{"glyph":"🐇","type":"full"}],"cow":[{"glyph":"🐮","type":"face"},{"glyph":"🐄","type":"full"}],"horse":[{"glyph":"🐴","type":"face"},{"glyph":"🐎","type":"full"}],"duck":[{"glyph":"🦆","type":"full"},{"glyph":"🦆","type":"big","scale":1.28}],"pig":[{"glyph":"🐷","type":"face"},{"glyph":"🐖","type":"full"}],"sheep":[{"glyph":"🐑","type":"full"},{"glyph":"🐑","type":"big","scale":1.28}],"lion":[{"glyph":"🦁","type":"face"},{"glyph":"🦁","type":"big","scale":1.28}],"elephant":[{"glyph":"🐘","type":"side"},{"glyph":"🐘","type":"big","scale":1.28}],"monkey":[{"glyph":"🐵","type":"face"},{"glyph":"🐒","type":"full"}],"bear":[{"glyph":"🐻","type":"face"},{"glyph":"🐻‍❄️","type":"polar"}]}};
/* … 93 items + reps embedded — truncated. Source: lumi/items/*.json … */
```

---

## `lumi/app/js/engine.js`
```javascript
// ============================================================
// engine.js — Lumi's game loop (v2 redirect). The spine that turns the item bank
// into an INTERLEAVED journey where the child ACTS IN THE WORLD and English is
// the tool that moves them forward — not a quiz that lights lanterns.
//
// v2 changes vs v1:
//   §2 INTERLEAVED flow — woven per-word mini-arcs + spacing + context-switching
//       (meet → small action → next word → spaced retrieval in a NEW context …),
//       replacing the old all-Meet → all-Recognize → … dimension blocks.
//   §3 THREE genuinely-different MEASURED mechanics: path-choice · light-beam ·
//       scene-hide (routed by "context"), each measurement-clean.
//   §4 MULTI-REPRESENTATION + MULTI-CONTEXT: path shows one representation, beam
//       shows another; the BKT gate needs success across ≥2 reps AND ≥2 contexts
//       before a word (lantern) is "mastered". Light distractor anti-leakage.
//   §5 Transparent grown-ups panel (evidence, not %); 3 KCs.
//   §7 Parent moments woven through (pre = intro, mid = card, end = summary).
//   §8 Finale = a gate of light / a piece of the map — the journey continues.
// ============================================================
window.LumiEngine = (function () {
  'use strict';

  // neutral objects used to relieve an over-used, not-yet-known animal distractor
  // (v2 §4 anti-leakage: don't keep testing an unmastered animal AS a distractor).
  var OBJECT_POOL = ['ball','apple','banana','car','sun','star','hat','cup','book','flower','bus','shoe','tree','moon'];
  var DISTRACTOR_CAP = 2;

  function unique(a) { return a.filter(function (v, i) { return a.indexOf(v) === i; }); }

  function start(opts) {
    var data = window.LUMI_DATA || { items: [], emoji: {}, instructions: {}, reps: {} };
    var learnerId = opts.learnerId || 'local';
    var subtopic = opts.subtopic || 'pets';
    var stageEl = opts.stageRoot;
    var lumi = opts.lumi;
    var reps = data.reps || {};

    LumiBKT.beginSession(learnerId);

    var segItems = data.items.filter(function (it) {
      return it.topic === 'animals' && it.subtopic === subtopic;
    });
    var words = unique(segItems
      .filter(function (it) { return it.dimension === 'meet'; })
      .map(function (it) { return it.target[0]; }));

    var byDim = LumiResolve.index(segItems);

    var run = {
      seen: {}, shownInstr: {}, distractorCount: {},
      stats: { measured: 0, correct: 0, comp: 0, produced: 0, skipped: 0 },
    };

    var plan = assembleSession();
    var pi = 0;

    renderPath();
    flashPeek();
    next();
    return { restart: function () { start(opts); } };

    // ---------------------------------------------------------------
    // §2 + Meytal 13.7 — a SHORT session (~10 min / ~10–14 beats). Core learning
    // beats come from the budgeted, cross-session planner (resolve-practice); we
    // weave a parent moment, one comprehension, one self-listening produce, and
    // always end on the gate-of-light finale so the sitting feels complete.
    // Mastery accrues over several sittings (spaced practice) — not in one run.
    // ---------------------------------------------------------------
    function assembleSession() {
      var core = LumiResolve.sessionPlan(learnerId, words, byDim, { budget: 8, newPerSession: 3 });
      var plan = core.slice();
      var sessionWords = {};
      core.forEach(function (b) { if (b.word) sessionWords[b.word] = true; });

      // a woven mid parent moment
      if (plan.length >= 4) plan.splice(Math.floor(plan.length / 2), 0, { t: 'parent', kind: 'mid' });
      // one comprehension (secondary KC) for a word in this sitting
      var compWord = words.filter(function (w) { return sessionWords[w] && (byDim.comprehend || {})[w]; })[0];
      if (compWord) plan.push({ t: 'comprehend', word: compWord });
      // one self-listening produce (engagement, unmeasured)
      var prodWord = words.filter(function (w) { return sessionWords[w] && (byDim.produce || {})[w]; })[0];
      if (prodWord) plan.push({ t: 'produce', word: prodWord });
      // the sitting always ends on a satisfying gate-of-light beat
      plan.push({ t: 'finale' });
      return plan;
    }

    // ---------------------------------------------------------------
    // instruction (first-time-only Hebrew procedural line)
    // ---------------------------------------------------------------
    function instrFor(item) {
      var key = (item.prompt && item.prompt.instruction_key) || item.task_key;
      if (!key) return { he: null, show: false };
      var he = (data.instructions[key] && data.instructions[key].he) || null;
      var show = !run.shownInstr[key];
      run.shownInstr[key] = true;
      return { he: he, show: show };
    }

    // §4 — representation for the correct option, chosen by context so path & beam
    // show DIFFERENT representations (guaranteeing rep-variety for the gate).
    function repFor(word, context) {
      var set = reps[word] || [];
      if (!set.length) return { glyph: (data.emoji[word] || '❔'), type: 'default', _new: false };
      var idx = context === 'beam' ? 1 : (context === 'careful' ? (set[2] ? 2 : 1) : 0); // path=0, beam=1, careful=2/1
      var r = set[idx] || set[0];
      var covered = LumiBKT.getWord(learnerId, word).repTypes || [];
      return { glyph: r.glyph, type: r.type, scale: r.scale || 1, _new: covered.indexOf(r.type) === -1 };
    }

    // §4 — light anti-leakage: relieve an unmastered animal that has appeared as a
    // distractor too many times (swap it for a neutral object). Never touches the
    // correct option; keeps 3 options.
    function sanitize(item) {
      var used = (item.options || []).map(function (o) { return o.img; });
      var out = (item.options || []).map(function (o) {
        if (o.correct) return { img: o.img, correct: true };
        run.distractorCount[o.img] = (run.distractorCount[o.img] || 0) + 1;
        var isAnimal = !!reps[o.img];
        var overused = run.distractorCount[o.img] > DISTRACTOR_CAP;
        if (isAnimal && overused && !LumiBKT.isMastered(learnerId, o.img)) {
          var swap = OBJECT_POOL.filter(function (g) { return used.indexOf(g) === -1; })[0];
          if (swap) { used.push(swap); return { img: swap, correct: false, _swapped: true }; }
        }
        return { img: o.img, correct: false };
      });
      return Object.assign({}, item, { options: out });
    }

    // ---------------------------------------------------------------
    // the ONE measured ingest — feeds BKT with rep/context/help evidence
    // ---------------------------------------------------------------
    function onMeasured(beat, rep, payload, isDiscriminate) {
      run.stats.measured++;
      if (payload.firstCorrect) run.stats.correct++;
      var dim = beat.context === 'comprehend' ? 'scene' : beat.context; // 'path'|'beam'|'scene'
      var res = LumiBKT.ingest({
        learnerId: learnerId,
        word: beat.word,
        dimension: dim,
        kc_comprehension: beat.context === 'comprehend',
        is_correct: payload.firstCorrect,
        repType: rep.type,
        context: beat.context,
        usedHelp: !!payload.usedHelp,
        newImage: !!rep._new,
        isDiscriminate: !!isDiscriminate,   // 🔒 only a REAL discriminate item can complete the gate
      });
      if (beat.context === 'comprehend') run.stats.comp++;
      if (res) { renderPath(); flashPeek(); }
    }

    // ---------------------------------------------------------------
    // the beat runner
    // ---------------------------------------------------------------
    function next() {
      if (lumi) lumi.say('');
      if (pi >= plan.length) return finale();
      var beat = plan[pi++];

      if (beat.t === 'meet') return runMeet(beat);
      if (beat.t === 'measure') return runMeasure(beat);
      if (beat.t === 'comprehend') return runComprehend(beat);
      if (beat.t === 'function') return runFunction(beat);
      if (beat.t === 'produce') return runProduce(beat);
      if (beat.t === 'parent') return runParent(beat);
      if (beat.t === 'finale') return finale();
      return next();
    }

    function runMeet(beat) {
      var meetItem = (byDim.meet[beat.word] || [])[0];
      setHeader('meet', beat.word);
      return LumiMeet.present(stageEl, {
        item: meetItem, lumi: lumi, emoji: data.emoji, learnerId: learnerId,
        onDone: function () { renderPath(); next(); },
      });
    }

    function runMeasure(beat) {
      var item = LumiResolve.pickForContext(byDim, beat.word, beat.context, run.seen);
      if (!item) return next();
      run.seen[item.id] = true;
      var isDisc = item.dimension === 'discriminate';   // only the 'careful' beat serves the confusable-pair item
      item = sanitize(item);
      var rep = repFor(beat.word, beat.context);
      var ins = instrFor(item);
      // path → PathChoice; beam & careful (careful listen) → LightBeam
      var Mech = (beat.context === 'beam' || beat.context === 'careful') ? LumiLightBeam : LumiPathChoice;
      setHeader(beat.context, beat.word);
      return Mech.present(stageEl, {
        item: item, lumi: lumi, emoji: data.emoji, reps: reps, targetRep: rep,
        instructionHe: ins.he, showInstruction: ins.show,
        onMeasured: function (payload) { onMeasured(beat, rep, payload, isDisc); },
        onDone: function () { next(); },
      });
    }

    function runComprehend(beat) {
      var item = LumiResolve.pickForContext(byDim, beat.word, 'comprehend', run.seen);
      if (!item) return next();
      run.seen[item.id] = true;
      item = sanitize(item);
      var rep = repFor(beat.word, 'comprehend');
      var ins = instrFor(item);
      setHeader('comprehend', beat.word);
      return LumiSceneHide.present(stageEl, {
        item: item, lumi: lumi, emoji: data.emoji, reps: reps, targetRep: rep,
        instructionHe: ins.he, showInstruction: ins.show,
        onMeasured: function (payload) { onMeasured(beat, rep, payload); },
        onDone: function () { next(); },
      });
    }

    function runFunction(beat) {
      var fi = (byDim['function'][beat.word] || [])[0];
      if (!fi) return next();
      var ins = instrFor(fi);
      setHeader('function', beat.word);
      return LumiFunction.present(stageEl, {
        item: fi, lumi: lumi, emoji: data.emoji,
        instructionHe: ins.he, showInstruction: ins.show,
        onEngagement: function () {},   // engagement only — never BKT
        onDone: function () { next(); },
      });
    }

    function runProduce(beat) {
      var pItem = (byDim.produce[beat.word] || [])[0];
      if (!pItem) return next();
      setHeader('produce', beat.word);
      return LumiProduce.present(stageEl, {
        item: pItem, lumi: lumi, emoji: data.emoji, learnerId: learnerId,
        onDone: function (r) { if (r && r.spoke) run.stats.produced++; if (r && r.skipped) run.stats.skipped++; next(); },
      });
    }

    // §7 — a woven mid-journey parent moment (concrete, non-judgmental, ~a beat).
    function runParent(beat) {
      setHeader('', '');
      if (lumi) lumi.setMood('glow');
      stageEl.innerHTML =
        '<div class="parent-moment" lang="he">' +
          '<div class="pm-badge">רֶגַע לַהוֹרֶה</div>' +
          '<p class="pm-body">בַּדֶּרֶךְ לַמִּטְבָּח שַׁאֲלוּ: <b lang="en">Where is the dog?</b> ' +
          'אֶפְשָׁר לְהַצְבִּיעַ עַל צַעֲצוּעַ אוֹ תְּמוּנָה. אֵין צֹרֶךְ לְתַרְגֵּם.</p>' +
          '<button class="btn-big pm-go" type="button">הַמְשִׁיכוּ ➜</button>' +
        '</div>';
      var go = stageEl.querySelector('.pm-go');
      if (go) go.addEventListener('click', next);
      if (window.LUMI_AUTOPLAY) setTimeout(next, 1200);
    }

    // ---------------------------------------------------------------
    // header + lantern path + transparent peek
    // ---------------------------------------------------------------
    function setHeader(kind, word) {
      if (!opts.headerRoot) return;
      var labels = {
        meet: 'פְּגִישָׁה', path: 'הַקְשָׁבָה', beam: 'חִפּוּשׂ בְּאוֹר', careful: 'הַקְשָׁבָה מְדֻיֶּקֶת',
        comprehend: 'הֲבָנָה', 'function': 'שִׂיחָה', produce: 'אֲמִירָה',
      };
      opts.headerRoot.textContent = labels[kind] || 'מַסָּע';
    }

    function renderPath() {
      var pathEl = opts.pathRoot;
      if (!pathEl) return;
      pathEl.innerHTML = '';
      words.forEach(function (w, i) {
        var lvl = LumiBKT.hasMet(learnerId, w) ? LumiBKT.wordLevel(LumiBKT.getWord(learnerId, w)) : 'unmet';
        var node = document.createElement('div');
        node.className = 'lantern lantern--' + lvl;
        node.style.setProperty('--i', i);
        node.innerHTML =
          '<span class="lantern-flame"></span>' +
          '<span class="lantern-emoji" aria-hidden="true">' + (data.emoji[w] || '•') + '</span>';
        pathEl.appendChild(node);
      });
    }

    // §5 — grown-ups see EVIDENCE, never a percentage.
    function flashPeek() {
      if (!opts.peekRoot) return;
      var snap = LumiBKT.snapshot(learnerId);
      function chip(on, glyph, title) {
        return '<span class="ev ' + (on ? 'on' : 'off') + '" title="' + title + '">' + glyph + '</span>';
      }
      var rows = words.map(function (w) {
        var wd = snap.words[w] || {};
        var cd = snap.comp[w] || {};
        var lit = wd.masteredAt ? '<span class="pw-lit" title="נדלק">🏮</span>' : '';
        return '<div class="peek-word">' +
          '<span class="pw-emoji">' + (data.emoji[w] || '•') + '</span>' +
          chip(wd.firstSuccess, '🎯', 'הצלחה ראשונה') +
          chip(wd.successNoHelp, '🙌', 'בלי עזרה') +
          chip(wd.successNewImage, '🖼️', 'בתמונה חדשה') +
          chip(wd.discriminateSuccess, '🎧', 'הבחין בין דומים (הכרחי לפנס)') +
          chip(cd.successInSentence, '💬', 'בתוך משפט') +
          chip(wd.successNextSession, '🔁', 'במפגש הבא') +
          '<span class="pw-ctx" title="הקשרים">' + ((wd.contexts || []).length) + '</span>' +
          lit +
        '</div>';
      }).join('');
      opts.peekRoot.innerHTML =
        '<div class="peek-legend">🎯 ראשונה · 🙌 בלי עזרה · 🖼️ תמונה חדשה · 🎧 הבחנה · 💬 במשפט · 🔁 מפגש הבא</div>' +
        rows +
        '<div class="peek-foot">המספרים (BKT) נשארים מאחורי הקלעים. פנס נדלק רק אחרי ' + LumiBKT.MIN_REPTYPES +
          ' ייצוגים, ' + LumiBKT.MIN_CONTEXTS + ' הקשרים, <b>וגם</b> הצלחה אמיתית בהבחנה בין־דומים 🎧.</div>';
    }

    // ---------------------------------------------------------------
    // §8 — finale: a gate of light opens; the journey continues.
    // ---------------------------------------------------------------
    function finale() {
      setHeader('', '');
      if (lumi) { lumi.setMood('glow'); lumi.pulse(); }

      var independent = words.filter(function (w) {
        var wd = LumiBKT.getWord(learnerId, w); return wd.masteredAt || (wd.firstSuccess && wd.successNoHelp);
      });
      var leaning = words.filter(function (w) { return independent.indexOf(w) === -1 && LumiBKT.hasMet(learnerId, w); });

      stageEl.innerHTML =
        '<div class="finale">' +
          '<div class="finale-glow"></div>' +
          '<div class="finale-gate" aria-hidden="true">🌟</div>' +
          '<div class="finale-lanterns"></div>' +
          '<div class="finale-tagline" lang="he">שַׁעַר שֶׁל אוֹר נִפְתַּח — הַמַּסָּע נִמְשָׁךְ</div>' +
          '<div class="finale-map" lang="he">אָסַפְנוּ חֵלֶק מֵהַמַּפָּה ✦ עוֹד עוֹלָם מְחַכֶּה</div>' +
          '<div class="finale-parent" lang="he">' +
            '<strong>רֶגַע לַהוֹרֶה:</strong> <span class="finale-parent-body"></span>' +
          '</div>' +
          '<button class="finale-again" type="button">שׁוּב ➜</button>' +
        '</div>';

      var lanternWrap = stageEl.querySelector('.finale-lanterns');
      words.forEach(function (w, i) {
        var lvl = LumiBKT.wordLevel(LumiBKT.getWord(learnerId, w));
        var n = document.createElement('div');
        n.className = 'lantern lantern--' + (lvl === 'off' ? 'dim' : lvl) + ' finale-lantern';
        n.style.setProperty('--i', i);
        n.innerHTML = '<span class="lantern-flame"></span><span class="lantern-emoji">' + (data.emoji[w] || '•') + '</span>';
        lanternWrap.appendChild(n);
      });

      // concrete, non-judgmental (v2 §7). English animal-names are fine in the
      // GROWN-UP summary (the parent mediates); the child sees only Hebrew/visual.
      var body = '';
      if (independent.length) body += 'זִהָה עַצְמָאִית: <b lang="en">' + independent.join(', ') + '</b>. ';
      if (leaning.length) body += 'עֲדַיִן נֶעֱזָר בְּהַשְׁמָעָה: <b lang="en">' + leaning.join(', ') + '</b>. ';
      body += 'שַׂחֲקוּ מָחָר: אִמְרוּ <b lang="en">' + (words[0] || 'dog') + '</b> וּבַקְּשׁוּ לְהַצְבִּיעַ.';
      stageEl.querySelector('.finale-parent-body').innerHTML = body;

      LumiAudio.english('A gate of light! The journey goes on.');
      renderPath(); flashPeek();

      // "again" = a NEW sitting that CONTINUES progress (does not wipe state);
      // lanterns still in-progress resume and can light on a later session.
      var again = stageEl.querySelector('.finale-again');
      if (again) again.addEventListener('click', function () { start(opts); });
      if (typeof opts.onFinale === 'function') opts.onFinale(run.stats);
    }
  }

  return { start: start };
})();

// ---- tiny FX shared by mechanics (sparkle bloom on a lit moment) ----
window.LumiFx = (function () {
  'use strict';
  function sparkle(anchor) {
    if (!anchor || !anchor.getBoundingClientRect) return;
    var r = anchor.getBoundingClientRect();
    var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    for (var i = 0; i < 10; i++) {
      var s = document.createElement('span');
      s.className = 'spark';
      var ang = (Math.PI * 2 * i) / 10 + Math.random() * 0.5;
      var dist = 40 + Math.random() * 40;
      s.style.left = cx + 'px'; s.style.top = cy + 'px';
      s.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
      s.style.setProperty('--dy', Math.sin(ang) * dist + 'px');
      document.body.appendChild(s);
      (function (el) { setTimeout(function () { el.remove(); }, 750); })(s);
    }
  }
  return { sparkle: sparkle };
})();
```

---

## `lumi/app/js/lumi-character.js`
```javascript
// ============================================================
// lumi-character.js — Lumi, a small GLOWING creature (not an octopus, not a
// fish, not Noni). Rendered as inline SVG so it is crisp, themeable, and can
// carry MEANING through gesture (comprehensible input, learning-model §2):
//   points  → "where?"          (comprehend / find-it)
//   listen  → cups toward ear   (recognize / discriminate)
//   hug     → arms in, big glow (function / celebration)
//   lean    → tips forward      (produce invitation)
//   dim     → low glow          (drifted, patient "let's listen again")
//   glow    → radiant           (a lantern just lit / home)
//
// API: LumiCharacter.mount(el) → controller with .setMood(name) and .say(html).
// No word-text ever rendered inside Lumi's bubble in the child loop; the bubble
// shows only gesture dots / Hebrew procedural UI when explicitly asked.
// ============================================================
window.LumiCharacter = (function () {
  'use strict';

  var SVG = [
    '<svg class="lumi-svg" viewBox="0 0 120 130" aria-hidden="true">',
      '<defs>',
        '<radialGradient id="lumiBody" cx="50%" cy="42%" r="62%">',
          '<stop offset="0%" stop-color="var(--lumi-core)"/>',
          '<stop offset="60%" stop-color="var(--lumi-body)"/>',
          '<stop offset="100%" stop-color="var(--amber)"/>',
        '</radialGradient>',
        '<radialGradient id="lumiAura" cx="50%" cy="50%" r="50%">',
          '<stop offset="0%" stop-color="var(--lumi-aura)"/>',
          '<stop offset="100%" stop-color="rgba(255,210,120,0)"/>',
        '</radialGradient>',
      '</defs>',
      '<circle class="lumi-aura" cx="60" cy="60" r="58" fill="url(#lumiAura)"/>',
      // little floaty tendrils of light
      '<g class="lumi-arms">',
        '<path class="lumi-arm lumi-arm-l" d="M28 74 q-16 6 -18 22" />',
        '<path class="lumi-arm lumi-arm-r" d="M92 74 q16 6 18 22" />',
      '</g>',
      '<circle class="lumi-core" cx="60" cy="58" r="40" fill="url(#lumiBody)"/>',
      // face
      '<g class="lumi-face">',
        '<circle class="lumi-eye lumi-eye-l" cx="48" cy="54" r="5.4"/>',
        '<circle class="lumi-eye lumi-eye-r" cx="72" cy="54" r="5.4"/>',
        '<circle class="lumi-spark lumi-spark-l" cx="49.6" cy="52" r="1.7"/>',
        '<circle class="lumi-spark lumi-spark-r" cx="73.6" cy="52" r="1.7"/>',
        '<path class="lumi-smile" d="M50 70 q10 10 20 0"/>',
        '<ellipse class="lumi-cheek lumi-cheek-l" cx="40" cy="65" rx="5" ry="3.2"/>',
        '<ellipse class="lumi-cheek lumi-cheek-r" cx="80" cy="65" rx="5" ry="3.2"/>',
      '</g>',
      // pointing hand (shown only in "points" mood)
      '<circle class="lumi-point" cx="104" cy="60" r="6"/>',
    '</svg>'
  ].join('');

  var MOODS = ['idle', 'listen', 'points', 'hug', 'lean', 'dim', 'glow', 'happy'];

  function mount(el) {
    el.classList.add('lumi');
    el.innerHTML =
      '<div class="lumi-stage" data-mood="idle">' + SVG + '</div>' +
      '<div class="lumi-bubble" hidden></div>';
    var stage  = el.querySelector('.lumi-stage');
    var bubble = el.querySelector('.lumi-bubble');

    function setMood(name) {
      if (MOODS.indexOf(name) === -1) name = 'idle';
      stage.setAttribute('data-mood', name);
    }

    // say — bubble content is HTML (gesture glyphs / Hebrew UI only). Pass ''
    // to hide. NEVER used to show English word-text in the child loop.
    function say(html) {
      if (!html) { bubble.hidden = true; bubble.innerHTML = ''; return; }
      bubble.hidden = false;
      bubble.innerHTML = html;
    }

    // pulse — a quick celebratory bloom (a lantern lit / correct answer).
    function pulse() {
      stage.classList.remove('lumi-pulse');
      // force reflow to restart the animation
      void stage.offsetWidth;
      stage.classList.add('lumi-pulse');
    }

    return { setMood: setMood, say: say, pulse: pulse, el: el };
  }

  return { mount: mount, MOODS: MOODS };
})();
```

---

## `lumi/app/js/mechanics/_choice.js`
```javascript
// ============================================================
// mechanics/_choice.js — the EXPLORE-ONLY picture-choice variant (v2 §1 split).
// ⚠️ NOT for measured items. Measured recognize/discriminate/comprehend now use
//    _measured-core.js (first-tap-selects + central target button) via
//    path-choice / light-beam / scene-hide. Using two-tap on a MEASURED item is
//    the exact validity bug the v2 redirect fixes (pre-hearing every option).
//
// This variant is used ONLY by UNMEASURED interactions (function / meet-explore),
// where letting a tap play a picture's own name is legitimate — nothing is scored.
//   • two-tap: tap1 on a card = play THAT picture's English audio (explore);
//              tap2 on the same card = commit.
//   • no_read: cards show a picture only — never the word as text.
//   • zero punishment: wrong → Lumi patient/curious, correct stays available.
//   • 🆘 help button → speaks help_he (a gentle meaning hint, not a translation).
//
// Config (opts): { item, lumi, emoji, help_he, promptAudio, gestureMood,
//                  instructionHe, showInstruction, taskAudio, measured:false,
//                  celebrate, onResolve(result), onDone }
// The host owns any ingest via onResolve; this file never touches BKT.
// ============================================================
window.LumiChoice = (function () {
  'use strict';

  function emojiFor(emoji, img) { return emoji[img] || '❔'; }

  // Present one choice item. Returns nothing; calls opts.onResolve once, with
  // { firstCorrect } on the first committed selection (that is the measured one).
  function present(root, opts) {
    var item = opts.item;
    var lumi = opts.lumi;
    var emoji = opts.emoji || {};
    var options = item.options || [];
    var stage = { armed: null, measured: false, help: 0, resolved: false };

    root.innerHTML = '';
    var wrap = document.createElement('div');
    wrap.className = 'choice';
    wrap.innerHTML =
      '<div class="choice-prompt">' +
        '<button class="prompt-replay" type="button" aria-label="שמעו שוב">' +
          '<span class="prompt-replay-ic">🔊</span>' +
        '</button>' +
        '<div class="choice-instr" hidden></div>' +
      '</div>' +
      '<div class="choice-cards"></div>' +
      '<button class="help-btn" type="button" aria-label="עזרה">🆘</button>';
    root.appendChild(wrap);

    var replayBtn = wrap.querySelector('.prompt-replay');
    var cardsEl   = wrap.querySelector('.choice-cards');
    var instrEl   = wrap.querySelector('.choice-instr');
    var helpBtn   = wrap.querySelector('.help-btn');

    // first-time-only procedural instruction (Hebrew, from the dictionary).
    if (opts.instructionHe && opts.showInstruction) {
      instrEl.hidden = false;
      instrEl.textContent = opts.instructionHe;
    }

    function playPrompt() {
      // full chunk (comprehend/function) or single word (recognize/discriminate).
      if (Array.isArray(opts.promptAudio)) return LumiAudio.sequence(opts.promptAudio);
      var p = LumiAudio.english(opts.promptAudio);
      if (opts.taskAudio) return p.then(function () { return LumiAudio.english(opts.taskAudio); });
      return p;
    }

    replayBtn.addEventListener('click', function () {
      if (lumi) lumi.setMood(opts.gestureMood || 'listen');
      playPrompt();
    });

    helpBtn.addEventListener('click', function () {
      // 🆘 = gentle Hebrew meaning-hint on demand. Not always-on, not a sentence
      // translation. Also nudges scaffolding one notch.
      if (opts.help_he) { if (lumi) lumi.say('<span class="bubble-hint">🆘</span>'); LumiAudio.hebrew(opts.help_he); }
      escalateHelp();
    });

    function buildCards() {
      cardsEl.innerHTML = '';
      options.forEach(function (opt, i) {
        var card = document.createElement('button');
        card.type = 'button';
        card.className = 'card';
        card.dataset.idx = String(i);
        card.dataset.correct = opt.correct ? '1' : '0';
        card.innerHTML = '<span class="card-emoji" aria-hidden="true">' +
          emojiFor(emoji, opt.img) + '</span>';
        // accessible label in Hebrew UI terms only ("picture"), never the English word.
        card.setAttribute('aria-label', 'תמונה ' + (i + 1));
        card.addEventListener('click', function () { onCardTap(i, card, opt); });
        cardsEl.appendChild(card);
      });
    }

    function clearArmed() {
      cardsEl.querySelectorAll('.card').forEach(function (c) { c.classList.remove('card--armed'); });
    }

    function onCardTap(idx, card, opt) {
      if (stage.resolved && !stage.retryOpen) return;

      // TWO-TAP:
      if (stage.armed !== idx) {
        // tap1 → play this picture's English audio (the img name). NOT measured.
        stage.armed = idx;
        clearArmed();
        card.classList.add('card--armed');
        LumiAudio.english(opt.img);
        return;
      }
      // tap2 on the same card → SELECT.
      commit(idx, card, opt);
    }

    function commit(idx, card, opt) {
      var isCorrect = !!opt.correct;

      if (!stage.measured) {
        // the FIRST committed selection is the measured one (two-tap contract).
        stage.measured = true;
        if (typeof opts.onResolve === 'function') {
          try { opts.onResolve({ firstCorrect: isCorrect }); } catch (e) {}
        }
      }

      if (isCorrect) {
        // celebrate — NO audio repeat after correct.
        stage.resolved = true; stage.retryOpen = false;
        card.classList.add('card--correct');
        clearArmed();
        cardsEl.querySelectorAll('.card').forEach(function (c) { c.disabled = true; });
        if (lumi) { lumi.setMood(opts.celebrate === 'hug' ? 'hug' : 'happy'); lumi.pulse(); }
        LumiFx.sparkle(card);
        setTimeout(function () {
          if (typeof opts.onDone === 'function') opts.onDone({ correct: true });
        }, 850);
      } else {
        // ZERO PUNISHMENT — patient Lumi, listen again, correct stays available.
        stage.retryOpen = true;
        stage.armed = null; clearArmed();
        if (lumi) lumi.setMood('dim');
        card.classList.add('card--soft'); // a soft dim, never red
        LumiAudio.english('Let’s listen again').then(playPrompt);
        setTimeout(function () { if (lumi) lumi.setMood(opts.gestureMood || 'listen'); }, 400);
        escalateHelp();
      }
    }

    // graded help: 1 replay → 2 gesture + drop a distractor → 3 point to correct.
    function escalateHelp() {
      stage.help++;
      if (stage.help >= 2) {
        // reduce to 2 options: dim one wrong card (keep correct + one distractor).
        var wrongs = Array.prototype.filter.call(cardsEl.querySelectorAll('.card'),
          function (c) { return c.dataset.correct === '0' && !c.classList.contains('card--faded'); });
        if (wrongs.length > 1) { wrongs[0].classList.add('card--faded'); wrongs[0].disabled = true; }
      }
      if (stage.help >= 3) {
        // demonstrate: Lumi points, correct card beckons.
        if (lumi) lumi.setMood('points');
        var correct = cardsEl.querySelector('.card[data-correct="1"]');
        if (correct) correct.classList.add('card--beckon');
      }
    }

    buildCards();
    // open: gesture + play the prompt once.
    if (lumi) lumi.setMood(opts.gestureMood || 'listen');
    setTimeout(playPrompt, 250);

    // ---- QA autoplay (?autoplay=1) — simulates a child two-tapping the correct
    //      card, so the full journey can be screenshot-verified. No effect on the
    //      real child loop (flag is off by default). ----
    if (window.LUMI_AUTOPLAY) {
      var ci = -1;
      options.forEach(function (o, i) { if (o.correct) ci = i; });
      if (ci >= 0) setTimeout(function () {
        var c = cardsEl.querySelector('.card[data-correct="1"]');
        if (!c) return;
        onCardTap(ci, c, options[ci]);                 // tap1 = listen
        setTimeout(function () { onCardTap(ci, c, options[ci]); }, 520); // tap2 = select
      }, 1100);
    }
  }

  return { present: present, emojiFor: emojiFor };
})();
```

---

## `lumi/app/js/mechanics/_measured-core.js`
```javascript
// ============================================================
// mechanics/_measured-core.js — THE MEASUREMENT CONTRACT (v2 §1).
// Shared by every MEASURED mechanic (path-choice, light-beam, scene-hide) so they
// all behave identically where it matters for validity. This is the fix for the
// critical two-tap bug.
//
//   🔴 BEFORE (bug): tap-1 on an option played THAT option's name → the child
//      could pre-hear every picture and match sounds. Recognition collapsed into
//      audio-matching (false positives).
//
//   ✅ AFTER: in a MEASURED item the FIRST tap on an option = SELECTION. Options
//      never say their own names during measurement. A prominent CENTRAL TARGET
//      button replays the target WORD/CHUNK (never an option). Only the FIRST
//      attempt is measured. A wrong first answer drops into a LEARNING MODE that
//      is instruction, not assessment (two-tap allowed, pictures may say their
//      names, Lumi demonstrates) — and is NEVER fed to BKT.
//
// The mechanic owns the SCENE and the option visuals; it calls ctl.pick(opt) when
// the child activates an option. The core owns the contract.
//
// mount(root, opts) → { sceneEl, ctl }
//   opts: { lumi, targetAudio(str|arr), gestureMood, help_he,
//           instructionHe, showInstruction,
//           onMeasured({firstCorrect, usedHelp}),  // fires EXACTLY once
//           onDone({correct}) }
//   ctl:  { pick(opt), isLearning(), playTarget(), enterLearning(), finish(res),
//           options:[], registerOption(opt) }
//   opt:  { isCorrect, img, key, onArm(), onCorrect(), onWrong(), beckon(), fade() }
// ============================================================
window.LumiMeasured = (function () {
  'use strict';

  function mount(root, opts) {
    var lumi = opts.lumi;
    var st = {
      measured: false, resolved: false, learning: false,
      armedKey: null, help: 0, helpBeforeFirst: false, options: [],
    };

    root.innerHTML = '';
    var wrap = document.createElement('div');
    wrap.className = 'measure';
    wrap.innerHTML =
      '<div class="measure-top">' +
        '<button class="target-btn" type="button" aria-label="שמעו את המילה">' +
          '<span class="target-ic">👂</span>' +
          '<span class="target-wave"></span>' +
        '</button>' +
        '<div class="measure-instr" hidden></div>' +
      '</div>' +
      '<div class="measure-scene"></div>' +
      '<button class="help-fab" type="button" aria-label="עזרה">🆘</button>';
    root.appendChild(wrap);

    var targetBtn = wrap.querySelector('.target-btn');
    var sceneEl   = wrap.querySelector('.measure-scene');
    var instrEl   = wrap.querySelector('.measure-instr');
    var helpBtn   = wrap.querySelector('.help-fab');

    if (opts.instructionHe && opts.showInstruction) {
      instrEl.hidden = false;
      instrEl.textContent = opts.instructionHe;
    }

    function playTarget() {
      if (lumi) lumi.setMood(opts.gestureMood || 'listen');
      targetBtn.classList.remove('pinging'); void targetBtn.offsetWidth; targetBtn.classList.add('pinging');
      if (Array.isArray(opts.targetAudio)) return LumiAudio.sequence(opts.targetAudio);
      return LumiAudio.english(opts.targetAudio);
    }
    targetBtn.addEventListener('click', playTarget);

    helpBtn.addEventListener('click', function () {
      if (!st.measured) st.helpBeforeFirst = true;
      if (opts.help_he) { if (lumi) lumi.say('<span>🆘</span>'); LumiAudio.hebrew(opts.help_he); }
      escalateHelp();
    });

    function registerOption(opt) { st.options.push(opt); return opt; }

    // ---- the state machine ----
    function pick(opt) {
      if (st.resolved) return;

      if (!st.measured) {
        // MEASURED PHASE — first tap SELECTS. No pre-hearing of options.
        st.measured = true;
        var usedHelp = st.helpBeforeFirst;
        if (typeof opts.onMeasured === 'function') {
          try { opts.onMeasured({ firstCorrect: !!opt.isCorrect, usedHelp: usedHelp }); } catch (e) {}
        }
        if (opt.isCorrect) return commitCorrect(opt);
        return enterLearning(opt);   // wrong first answer → teach, don't grade
      }

      // LEARNING PHASE — two-tap explore (NOT measured). Pictures say their names.
      if (opt.isCorrect && st.armedKey === opt.key) return commitCorrect(opt);
      if (st.armedKey !== opt.key) {
        st.armedKey = opt.key;
        clearArms();
        if (opt.onArm) opt.onArm();
        LumiAudio.english(opt.img);        // legitimate here: this is instruction
        return;
      }
      // second tap on a wrong card in learning → gentle, keep exploring
      if (opt.onWrong) opt.onWrong();
      LumiAudio.english(opt.img);
    }

    function clearArms() { st.options.forEach(function (o) { if (o.disarm) o.disarm(); }); }

    function commitCorrect(opt) {
      st.resolved = true;
      clearArms();
      if (lumi) { lumi.setMood('happy'); lumi.pulse(); }
      if (opt.onCorrect) opt.onCorrect();
      setTimeout(function () {
        if (typeof opts.onDone === 'function') opts.onDone({ correct: true });
      }, 900);
    }

    function enterLearning(opt) {
      st.learning = true;
      if (opt && opt.onWrong) opt.onWrong();       // soft — never red / never an X
      if (lumi) lumi.setMood('dim');
      // demonstrate: patient Lumi, replay the target, point to the answer.
      LumiAudio.english('Let’s listen again').then(function () {
        return playTarget();
      }).then(function () {
        if (lumi) lumi.setMood('points');
        // reveal the answer gently — the correct option beckons.
        var correct = st.options.filter(function (o) { return o.isCorrect; })[0];
        if (correct && correct.beckon) correct.beckon();
      });
    }

    function escalateHelp() {
      st.help++;
      if (st.help === 1) { playTarget(); }
      if (st.help === 2) {
        // drop one distractor (keep correct + one other).
        var wrongs = st.options.filter(function (o) { return !o.isCorrect && !o._faded; });
        if (wrongs.length > 1 && wrongs[0].fade) { wrongs[0].fade(); wrongs[0]._faded = true; }
      }
      if (st.help >= 3) {
        if (lumi) lumi.setMood('points');
        var correct = st.options.filter(function (o) { return o.isCorrect; })[0];
        if (correct && correct.beckon) correct.beckon();
      }
    }

    function finish(res) { if (typeof opts.onDone === 'function') opts.onDone(res || {}); }

    // open: gesture + play the target once (no option ever speaks first).
    if (lumi) lumi.setMood(opts.gestureMood || 'listen');
    setTimeout(playTarget, 260);

    var ctl = {
      pick: pick,
      registerOption: registerOption,
      isLearning: function () { return st.learning; },
      isResolved: function () { return st.resolved; },
      playTarget: playTarget,
      enterLearning: enterLearning,
      finish: finish,
      options: st.options,
      targetBtn: targetBtn, helpBtn: helpBtn,
    };
    return { sceneEl: sceneEl, ctl: ctl };
  }

  return { mount: mount };
})();
```

---

## `lumi/app/js/mechanics/comprehend.js`
```javascript
// ============================================================
// mechanics/comprehend.js — DEPRECATED shim (v2 redirect).
// "Comprehend" (whole-chunk "Where is the dog?") is now delivered as the MEASURED
// scene-hide mechanic (§3.3) — a 3rd context — carrying the two-tap fix. This shim
// keeps the old name working; the engine calls LumiSceneHide directly.
// ============================================================
window.LumiComprehend = { present: function (root, opts) { return LumiSceneHide.present(root, opts); } };
```

---

## `lumi/app/js/mechanics/discriminate.js`
```javascript
// ============================================================
// mechanics/discriminate.js — DEPRECATED shim (v2 redirect).
// "Discriminate" (hard distractors) is now delivered as the MEASURED light-beam
// mechanic (§3.2) — a 2nd visual context — carrying the two-tap fix. This shim
// keeps the old name working; the engine calls LumiLightBeam directly.
// ============================================================
window.LumiDiscriminate = { present: function (root, opts) { return LumiLightBeam.present(root, opts); } };
```

---

## `lumi/app/js/mechanics/function.js`
```javascript
// ============================================================
// mechanics/function.js — 💬 a little communicative scenario. Lumi expresses
// itself ("I like dogs!") + a task ("Give Lumi the animal"), the child "gives"
// Lumi the picture. Pure ENGAGEMENT — measured:false, NEVER feeds BKT. Every
// tap is a warm hug from Lumi. Uses LumiChoice but resolves without ingest.
// ============================================================
window.LumiFunction = (function () {
  'use strict';

  function present(root, opts) {
    var item = opts.item;
    LumiChoice.present(root, {
      item: item,
      lumi: opts.lumi,
      emoji: opts.emoji,
      help_he: item.help_he,
      // say the feeling first, then the task ("Give Lumi the animal").
      promptAudio: item.prompt && item.prompt.audio_en,
      taskAudio: item.task_audio,
      gestureMood: 'hug',
      instructionHe: opts.instructionHe,                        // "תְּנוּ לְלוּמִי"
      showInstruction: opts.showInstruction,
      measured: false,
      celebrate: 'hug',
      // engagement flag only — explicitly NOT sent to BKT.
      onResolve: function (r) {
        if (typeof opts.onEngagement === 'function') {
          opts.onEngagement({ dimension: 'function', word: item.target[0], correct: r.firstCorrect });
        }
      },
      onDone: opts.onDone,
    });
  }

  return { present: present };
})();
```

---

## `lumi/app/js/mechanics/light-beam.js`
```javascript
// ============================================================
// mechanics/light-beam.js — MEASURED mechanic #2 (v2 §3.2).
// A dusky scene where animals rest as faint silhouettes. The child SWEEPS a beam
// of light across the space; whatever the beam falls on brightens. When they find
// the animal Lumi named, they tap it.
//   • Physical action  : move a light through 2-D space (a search sweep).
//   • Cognitive action : hold the target word while visually scanning; match.
//   • 2nd VISUAL CONTEXT (v2 §4): a night scene + silhouettes — different from the
//     bright trails of path-choice, so success here is real transfer.
// Kept GENTLE: the animal is findable (always faintly visible), never a reflex or
// a timed catch — so game-load never confounds the English measure.
// Uses LumiMeasured. Context id: "beam".
// ============================================================
window.LumiLightBeam = (function () {
  'use strict';

  // spread positions (percent) so the search covers real space, not a row.
  var SPOTS = [
    [24, 34], [70, 30], [48, 64], [20, 70], [78, 66], [50, 26],
  ];

  function present(root, opts) {
    var item = opts.item;
    var emoji = opts.emoji || {};
    var options = item.options || [];
    var targetRep = opts.targetRep || null;

    var m = LumiMeasured.mount(root, {
      lumi: opts.lumi,
      targetAudio: (item.prompt && item.prompt.audio_en),
      gestureMood: 'listen',
      help_he: item.help_he,
      instructionHe: opts.instructionHe, showInstruction: opts.showInstruction,
      onMeasured: opts.onMeasured,
      onDone: opts.onDone,
    });
    var scene = m.sceneEl, ctl = m.ctl;

    var field = document.createElement('div');
    field.className = 'beam-scene';
    field.innerHTML = '<div class="beam" hidden></div>';
    scene.appendChild(field);
    var beam = field.querySelector('.beam');

    var animals = [];
    var correctOpt = null;
    options.forEach(function (o, i) {
      var glyph = o.correct && targetRep ? targetRep.glyph : (emoji[o.img] || '❔');
      var pos = SPOTS[i % SPOTS.length];
      var a = document.createElement('button');
      a.type = 'button';
      a.className = 'beam-animal';
      a.style.insetInlineStart = pos[0] + '%';
      a.style.top = pos[1] + '%';
      a.setAttribute('aria-label', 'חיה ' + (i + 1));
      a.innerHTML = '<span class="ba-emoji">' + glyph + '</span>';
      field.appendChild(a);

      var opt = ctl.registerOption({
        isCorrect: !!o.correct, img: o.img, key: i,
        onArm: function () { a.classList.add('armed'); },
        disarm: function () { a.classList.remove('armed'); },
        onCorrect: function () { a.classList.add('found', 'chosen'); LumiFx.sparkle(a); },
        onWrong: function () { a.classList.add('soft'); setTimeout(function () { a.classList.remove('soft'); }, 700); },
        beckon: function () { a.classList.add('found', 'beckon'); },
        fade: function () { a.classList.add('faded'); },
      });
      if (o.correct) correctOpt = opt;
      animals.push({ el: a, opt: opt });
      a.addEventListener('click', function (e) { e.stopPropagation(); ctl.pick(opt); });
    });

    // ---- the beam follows the finger/pointer; nearest animal brightens ----
    function moveBeamTo(clientX, clientY) {
      var r = field.getBoundingClientRect();
      var x = clientX - r.left, y = clientY - r.top;
      beam.hidden = false;
      beam.style.left = x + 'px';
      beam.style.top = y + 'px';
      var best = null, bestD = 1e9;
      animals.forEach(function (a) {
        var ar = a.el.getBoundingClientRect();
        var dx = (ar.left + ar.width / 2) - clientX, dy = (ar.top + ar.height / 2) - clientY;
        var d = Math.sqrt(dx * dx + dy * dy);
        if (d < bestD) { bestD = d; best = a; }
      });
      animals.forEach(function (a) { a.el.classList.toggle('found', a === best && bestD < 90); });
    }
    field.addEventListener('pointermove', function (e) { moveBeamTo(e.clientX, e.clientY); });
    field.addEventListener('pointerdown', function (e) { moveBeamTo(e.clientX, e.clientY); });

    // QA autoplay — reveal the field, then one deliberate pick of the correct animal.
    if (window.LUMI_AUTOPLAY && correctOpt) {
      animals.forEach(function (a) { a.el.classList.add('found'); });
      setTimeout(function () { ctl.pick(correctOpt); }, 1300);
    }
  }

  return { present: present };
})();
```

---

## `lumi/app/js/mechanics/meet.js`
```javascript
// ============================================================
// mechanics/meet.js — the cinematic FIRST MEETING with a word (not measured).
// Lumi meets the animal: big picture blooms in, media.audio_en is spoken ×2-3,
// Lumi reacts. No interaction. Then the word's lantern is lit (dim) and we move
// on. This is the gate every measured item depends on (Meet-before-Recognize).
// ============================================================
window.LumiMeet = (function () {
  'use strict';

  function present(root, opts) {
    var item = opts.item;
    var lumi = opts.lumi;
    var emoji = opts.emoji || {};
    var word = (item.target && item.target[0]) || '';
    var glyph = emoji[(item.media && item.media.img) || word] || '❔';

    root.innerHTML = '';
    var wrap = document.createElement('div');
    wrap.className = 'meet';
    wrap.innerHTML =
      '<div class="meet-scene">' +
        '<div class="meet-halo"></div>' +
        '<div class="meet-emoji" aria-hidden="true">' + glyph + '</div>' +
      '</div>';
    root.appendChild(wrap);

    if (lumi) { lumi.setMood('happy'); lumi.say(''); }

    // bloom in, then speak the audio_en sequence (e.g. ["dog","dog","A dog!"]).
    requestAnimationFrame(function () { wrap.querySelector('.meet-scene').classList.add('meet-in'); });

    var seq = (item.media && item.media.audio_en) || [word];
    setTimeout(function () {
      LumiAudio.sequence(seq, 480).then(function () {
        // record the Meet so the guard unlocks this word for measured items.
        if (opts.learnerId) LumiBKT.markMet(opts.learnerId, word);
        if (lumi) { lumi.setMood('glow'); lumi.pulse(); }
        LumiFx.sparkle(wrap.querySelector('.meet-emoji'));
        setTimeout(function () {
          if (typeof opts.onDone === 'function') opts.onDone({ met: word });
        }, 900);
      });
    }, 500);
  }

  return { present: present };
})();
```

---

## `lumi/app/js/mechanics/path-choice.js`
```javascript
// ============================================================
// mechanics/path-choice.js — MEASURED mechanic #1 (v2 §3.1).
// Several glowing trails fork away from Lumi, each ending at a different animal.
// The child LEADS LUMI down the trail to the animal he named. The choice is the
// DIRECTION (a spatial commitment), not a tap on an abstract card.
//   • Physical action  : pick a path / send Lumi along it.
//   • Cognitive action : map heard word → destination, hold it across the fork.
// Clean-measurement: one deliberate decision, no dexterity, no timing.
// Uses LumiMeasured (first-tap-selects · central target button · learning mode).
// Context id: "path".
// ============================================================
window.LumiPathChoice = (function () {
  'use strict';

  function present(root, opts) {
    var item = opts.item;
    var emoji = opts.emoji || {};
    var options = item.options || [];
    var targetRep = opts.targetRep || null;

    var m = LumiMeasured.mount(root, {
      lumi: opts.lumi,
      targetAudio: (item.prompt && item.prompt.audio_en),   // the WORD, e.g. "dog"
      gestureMood: 'listen',
      help_he: item.help_he,
      instructionHe: opts.instructionHe, showInstruction: opts.showInstruction,
      onMeasured: opts.onMeasured,
      onDone: opts.onDone,
    });
    var scene = m.sceneEl, ctl = m.ctl;

    var paths = document.createElement('div');
    paths.className = 'paths';
    paths.innerHTML = '<div class="fork"><span class="fork-lumi">🔆</span></div>';
    scene.appendChild(paths);

    var correctOpt = null;
    options.forEach(function (o, i) {
      var glyph = o.correct && targetRep ? targetRep.glyph : (emoji[o.img] || '❔');
      var trail = document.createElement('div');
      trail.className = 'trail';
      trail.style.setProperty('--ti', i);
      trail.innerHTML =
        '<div class="trail-line"></div>' +
        '<button class="trail-animal" type="button" aria-label="שביל ' + (i + 1) + '">' +
          '<span class="ta-emoji">' + glyph + '</span>' +
        '</button>';
      paths.appendChild(trail);
      var btn = trail.querySelector('.trail-animal');

      var opt = ctl.registerOption({
        isCorrect: !!o.correct, img: o.img, key: i,
        onArm: function () { btn.classList.add('armed'); },
        disarm: function () { btn.classList.remove('armed'); },
        onCorrect: function () {
          trail.classList.add('chosen');
          paths.classList.add('leading');
          LumiFx.sparkle(btn);
        },
        onWrong: function () { btn.classList.add('soft'); setTimeout(function () { btn.classList.remove('soft'); }, 700); },
        beckon: function () { trail.classList.add('beckon'); },
        fade: function () { trail.classList.add('faded'); },
      });
      if (o.correct) correctOpt = opt;
      btn.addEventListener('click', function () { ctl.pick(opt); });
    });

    // QA autoplay — one deliberate pick of the correct path (measured = one tap).
    if (window.LUMI_AUTOPLAY && correctOpt) setTimeout(function () { ctl.pick(correctOpt); }, 1200);
  }

  return { present: present };
})();
```

---

## `lumi/app/js/mechanics/produce.js`
```javascript
// ============================================================
// mechanics/produce.js — 🗣️ the SELF-LISTENING loop (v2 §6).
// "Lumi heard you!" alone is an empty celebration (a child can mumble anything).
// Instead we build a self-listening loop that develops the child's own ear:
//   1. Lumi says the word           (👂 target)
//   2. the child records            (🎤)
//   3. the child hears THEMSELVES   (🧒 — the point of the whole thing)
//   4. the child hears Lumi again   (🔆)
//   5. the child chooses "again" or "continue"
// Lumi reacts to the ATTEMPT, never to quality. NEVER scored, NEVER fed to BKT
// (records an engagement flag only). Speaking stays optional (skip always there).
// receptive-before-productive (learning-model §3).
// ============================================================
window.LumiProduce = (function () {
  'use strict';

  function present(root, opts) {
    var item = opts.item;
    var lumi = opts.lumi;
    var word = (item.target && item.target[0]) || '';
    var learnerId = opts.learnerId;
    var done = false, spoke = false;
    var rec = { recorder: null, chunks: [], url: null, stream: null };

    root.innerHTML = '';
    var wrap = document.createElement('div');
    wrap.className = 'produce';
    wrap.innerHTML =
      '<button class="prompt-replay produce-replay" type="button" aria-label="שמעו את לומי">' +
        '<span aria-hidden="true">👂</span></button>' +
      '<button class="mic-btn" type="button" aria-label="דברו">' +
        '<span class="mic-ic" aria-hidden="true">🎤</span><span class="mic-ring"></span></button>' +
      '<div class="produce-loop" hidden>' +
        '<button class="loop-btn loop-me" type="button" aria-label="שמעו את עצמכם">🧒</button>' +
        '<button class="loop-btn loop-lumi" type="button" aria-label="שמעו את לומי">🔆</button>' +
      '</div>' +
      '<div class="produce-actions" hidden>' +
        '<button class="again-btn" type="button">🎤 שׁוּב</button>' +
        '<button class="continue-btn" type="button">הַמְשִׁיכוּ ➜</button>' +
      '</div>' +
      '<button class="skip-btn" type="button">דַּלְּגוּ ➜</button>';
    root.appendChild(wrap);

    var replay   = wrap.querySelector('.produce-replay');
    var mic      = wrap.querySelector('.mic-btn');
    var loop     = wrap.querySelector('.produce-loop');
    var actions  = wrap.querySelector('.produce-actions');
    var loopMe   = wrap.querySelector('.loop-me');
    var loopLumi = wrap.querySelector('.loop-lumi');
    var againBtn = wrap.querySelector('.again-btn');
    var contBtn  = wrap.querySelector('.continue-btn');
    var skip     = wrap.querySelector('.skip-btn');

    function sayLumiWord() {
      if (lumi) lumi.setMood('lean');
      return LumiAudio.english(word);   // Lumi models the target word itself
    }
    replay.addEventListener('click', sayLumiWord);
    loopLumi.addEventListener('click', sayLumiWord);

    // ---- hear yourself ----
    function hearMyself() {
      if (rec.url) { try { var a = new Audio(rec.url); a.play(); return; } catch (e) {} }
      // no recording available (no mic / headless): a gentle non-lying beat — we
      // simply cannot replay, so nudge back to trying rather than faking audio.
      if (lumi) lumi.pulse();
    }
    loopMe.addEventListener('click', hearMyself);

    // ---- recording (best-effort; degrades gracefully with no mic) ----
    function startRecording() {
      if (lumi) { mic.classList.add('mic--live'); }
      var got = navigator.mediaDevices && navigator.mediaDevices.getUserMedia;
      if (!got) { setTimeout(function () { finishRecording(false); }, 1100); return; }
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
        rec.stream = stream;
        try {
          rec.recorder = new MediaRecorder(stream);
          rec.chunks = [];
          rec.recorder.ondataavailable = function (e) { if (e.data && e.data.size) rec.chunks.push(e.data); };
          rec.recorder.onstop = function () {
            try {
              var blob = new Blob(rec.chunks, { type: 'audio/webm' });
              if (rec.url) URL.revokeObjectURL(rec.url);
              rec.url = URL.createObjectURL(blob);
            } catch (e) {}
            stream.getTracks().forEach(function (t) { t.stop(); });
            finishRecording(true);
          };
          rec.recorder.start();
          setTimeout(function () { try { rec.recorder.stop(); } catch (e) { finishRecording(true); } }, 1600);
        } catch (e) { stream.getTracks().forEach(function (t) { t.stop(); }); finishRecording(false); }
      }).catch(function () { setTimeout(function () { finishRecording(false); }, 900); });
    }

    function finishRecording(hasAudio) {
      mic.classList.remove('mic--live');
      mic.classList.add('mic--heard');
      spoke = true;
      if (learnerId) { try { LumiBKT.recordProduction(learnerId, word, true); } catch (e) {} }
      // Lumi reacts to the ATTEMPT — warm, never a verdict.
      if (lumi) { lumi.setMood('hug'); lumi.pulse(); }
      LumiFx.sparkle(mic);
      LumiAudio.english(item.feedback_en || 'You tried! Listen…').then(function () {
        loop.hidden = false; actions.hidden = false; loopMe.disabled = !hasAudio;
        // walk the child through: hear yourself → hear Lumi.
        setTimeout(function () {
          hearMyself();
          setTimeout(sayLumiWord, hasAudio ? 1900 : 300);
        }, 250);
      });
    }

    mic.addEventListener('click', function () { if (!done) startRecording(); });

    againBtn.addEventListener('click', function () {
      loop.hidden = true; actions.hidden = true;
      mic.classList.remove('mic--heard');
      startRecording();
    });
    contBtn.addEventListener('click', function () { finish({ spoke: spoke }); });
    skip.addEventListener('click', function () { if (lumi) lumi.setMood('happy'); finish({ spoke: false, skipped: true }); });

    function finish(res) {
      if (done) return; done = true;
      try { if (rec.stream) rec.stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
      if (typeof opts.onDone === 'function') opts.onDone(res);
    }

    setTimeout(sayLumiWord, 260);

    // QA autoplay — run the loop end-to-end, then continue.
    if (window.LUMI_AUTOPLAY) setTimeout(function () {
      mic.click();
      setTimeout(function () { if (!done) contBtn.click(); }, 2600);
    }, 900);
  }

  return { present: present };
})();
```

---

## `lumi/app/js/mechanics/recognize.js`
```javascript
// ============================================================
// mechanics/recognize.js — DEPRECATED shim (v2 redirect).
// "Recognize" is now delivered as the MEASURED path-choice mechanic (§3.1), which
// carries the two-tap fix (first-tap-selects + central target button). This shim
// keeps the old name working; the engine calls LumiPathChoice directly.
// ============================================================
window.LumiRecognize = { present: function (root, opts) { return LumiPathChoice.present(root, opts); } };
```

---

## `lumi/app/js/mechanics/scene-hide.js`
```javascript
// ============================================================
// mechanics/scene-hide.js — MEASURED mechanic #3 (v2 §3.3).
// A little world (tree, bushes, cottage). Animals PEEK from behind the objects.
// Lumi asks a whole CHUNK — "Where is the dog?" / "Find the duck." — and the child
// finds the peeking animal and taps it.
//   • Physical action  : search a populated scene for a half-hidden animal.
//   • Cognitive action : COMPREHEND a whole instruction (not a bare word) → locate
//     its referent. This is why it feeds the SEPARATE chunk-comprehension KC.
//   • 3rd CONTEXT (v2 §4): in-world, occluded — different again from path & beam.
// Uses LumiMeasured. Context id: "scene".
// ============================================================
window.LumiSceneHide = (function () {
  'use strict';

  // peek anchor points (percent) tucked against scene objects.
  var SPOTS = [
    [16, 52], [52, 60], [82, 54], [34, 68], [68, 66],
  ];

  function present(root, opts) {
    var item = opts.item;
    var emoji = opts.emoji || {};
    var options = item.options || [];
    var targetRep = opts.targetRep || null;

    var m = LumiMeasured.mount(root, {
      lumi: opts.lumi,
      targetAudio: (item.prompt && item.prompt.audio_en),   // the CHUNK
      gestureMood: 'points',
      help_he: item.help_he,
      instructionHe: opts.instructionHe, showInstruction: opts.showInstruction,
      onMeasured: opts.onMeasured,
      onDone: opts.onDone,
    });
    var scene = m.sceneEl, ctl = m.ctl;

    var world = document.createElement('div');
    world.className = 'hide-scene';
    scene.appendChild(world);
    try { world.appendChild(LumiScene.backdropScene()); } catch (e) {}

    var correctOpt = null;
    options.forEach(function (o, i) {
      var glyph = o.correct && targetRep ? targetRep.glyph : (emoji[o.img] || '❔');
      var pos = SPOTS[i % SPOTS.length];
      var pk = document.createElement('button');
      pk.type = 'button';
      pk.className = 'peeker';
      pk.style.insetInlineStart = pos[0] + '%';
      pk.style.top = pos[1] + '%';
      pk.style.setProperty('--pk', (2.6 + Math.random() * 1.4).toFixed(1) + 's');
      pk.setAttribute('aria-label', 'חיה ' + (i + 1));
      pk.innerHTML = '<span class="p-emoji">' + glyph + '</span>';
      world.appendChild(pk);

      var opt = ctl.registerOption({
        isCorrect: !!o.correct, img: o.img, key: i,
        onArm: function () { pk.classList.add('armed'); },
        disarm: function () { pk.classList.remove('armed'); },
        onCorrect: function () { pk.classList.add('chosen'); LumiFx.sparkle(pk); },
        onWrong: function () { pk.classList.add('startle-soft'); setTimeout(function () { pk.classList.remove('startle-soft'); }, 600); },
        beckon: function () { pk.classList.add('beckon'); },
        fade: function () { pk.classList.add('faded'); },
      });
      if (o.correct) correctOpt = opt;
      pk.addEventListener('click', function () { ctl.pick(opt); });
    });

    if (window.LUMI_AUTOPLAY && correctOpt) setTimeout(function () { ctl.pick(correctOpt); }, 1300);
  }

  return { present: present };
})();
```

---

## `lumi/app/js/resolve-practice.js`
```javascript
// ============================================================
// resolve-practice.js — weakness-targeted item selection + Meet-first guard.
// Mirrors Avnei-Yesod's resolvePractice PATTERN, Lumi-clean.
//
// Rules (brief §6, learning-model §1):
//   • Never serve a MEASURED item for a word that has not passed its Meet scene.
//   • Pick the WEAKEST not-yet-mastered word (lowest pKnown) for the round.
//   • recognize first; once a word's mastery consolidates, prefer discriminate.
//   • Rotate items for a word so the correct position/distractors vary.
//   • Do NOT re-order an item's options — positions are pre-randomized in the bank.
// ============================================================
window.LumiResolve = (function () {
  'use strict';

  // group the bank once, by dimension → word → [items]
  function index(items) {
    var byDim = {};
    items.forEach(function (it) {
      var dim = it.dimension;
      var word = (it.target && it.target[0]) || '_';
      if (!byDim[dim]) byDim[dim] = {};
      if (!byDim[dim][word]) byDim[dim][word] = [];
      byDim[dim][word].push(it);
    });
    return byDim;
  }

  // pick the weakest eligible word among `words` for a measured dimension.
  // eligible = has Met, has at least one item in that dimension, not mastered.
  function weakestWord(learnerId, words, byDim, dimension, comprehension) {
    var pool = byDim[dimension] || {};
    var best = null, bestP = Infinity;
    words.forEach(function (w) {
      if (!pool[w] || !pool[w].length) return;              // no item of this kind
      if (!LumiBKT.hasMet(learnerId, w)) return;            // Meet-first guard
      var rec = comprehension ? LumiBKT.getComprehension(learnerId, w)
                              : LumiBKT.getWord(learnerId, w);
      if (rec.masteredAt) return;                            // already lit — skip
      if (rec.pKnown < bestP) { bestP = rec.pKnown; best = w; }
    });
    return best;
  }

  // choose a specific item for a word+dimension, rotating through variants and
  // avoiding an immediate repeat of the last item id served.
  function pickItem(pool, word, seen) {
    var variants = (pool[word] || []).slice();
    if (!variants.length) return null;
    var fresh = variants.filter(function (it) { return !seen[it.id]; });
    var chosen = (fresh.length ? fresh : variants)[Math.floor(Math.random() * (fresh.length ? fresh.length : variants.length))];
    return chosen;
  }

  // High-level: given the learner + bank + the segment's word list, return the
  // next MEASURED item, preferring discriminate for words whose recognition is
  // consolidating. Returns null when the measured pool for this segment is done.
  function nextMeasured(learnerId, items, words, seen) {
    var byDim = index(items);

    // 1) any word whose recognition is consolidating (pKnown high but not yet
    //    mastered, and a discriminate item exists) → serve the harder item.
    var discWord = null, discP = Infinity;
    words.forEach(function (w) {
      if (!(byDim.discriminate && byDim.discriminate[w])) return;
      if (!LumiBKT.hasMet(learnerId, w)) return;
      var rec = LumiBKT.getWord(learnerId, w);
      if (rec.masteredAt) return;
      if (rec.pKnown >= LumiBKT.LIGHT_ON && rec.pKnown < discP) { discP = rec.pKnown; discWord = w; }
    });
    if (discWord) {
      var di = pickItem(byDim.discriminate, discWord, seen);
      if (di) return di;
    }

    // 2) otherwise recognize the weakest met, unmastered word.
    var recWord = weakestWord(learnerId, words, byDim, 'recognize', false);
    if (recWord) {
      var ri = pickItem(byDim.recognize, recWord, seen);
      if (ri) return ri;
    }
    return null;
  }

  // v2 §3 + Meytal 13.7: pick a concrete item for a word given the CONTEXT.
  //   'path'       → a recognize item (single word, easy distractors)
  //   'beam'       → a recognize item (a 2nd, spaced, DIFFERENT-visual recognize)
  //   'careful'    → a DISCRIMINATE item (the confusable pair) — the required
  //                  discriminate context; recognize path+beam alone can't master.
  //   'comprehend' → a comprehend item (whole chunk)
  // Rotates variants (via `seen`) so distractors/positions differ across contexts.
  function pickForContext(byDim, word, context, seen) {
    if (context === 'comprehend') return pickItem(byDim.comprehend || {}, word, seen);
    if (context === 'careful') return pickItem(byDim.discriminate || {}, word, seen);
    return pickItem(byDim.recognize || {}, word, seen);   // 'path' and 'beam'
  }

  // ---- SHORT-SESSION planner (Meytal 13.7: ~10 min sittings; mastery accrues
  //      across days via spaced practice). Returns a budgeted, prioritized list of
  //      core beats ({t:'meet'|'measure', word, context}). Priorities:
  //        (a) unmet NEW words → meet + a first small action (path)
  //        (b) met words CLOSEST to mastery that still need one more context
  //        (c) spaced retrieval of prior words in a NOT-yet-seen context
  //      A word earns at most ONE new context per session, so path → beam →
  //      careful (the discriminate win) spreads over ~3 sittings. ----
  var CTX_ORDER = ['path', 'beam', 'careful'];

  function hasItemFor(byDim, word, context) {
    if (context === 'careful') return !!((byDim.discriminate || {})[word]);
    return !!((byDim.recognize || {})[word]);
  }
  function nextContextFor(learnerId, byDim, word) {
    var cov = LumiBKT.coveredContexts(learnerId, word);
    for (var i = 0; i < CTX_ORDER.length; i++) {
      var c = CTX_ORDER[i];
      if (cov.indexOf(c) === -1 && hasItemFor(byDim, word, c)) return c;
    }
    return null;
  }

  function sessionPlan(learnerId, words, byDim, cfg) {
    cfg = cfg || {};
    var budget = cfg.budget || 8;
    var newPer = cfg.newPerSession || 3;

    var beats = [];
    // (a) brand-new words → meet + first (path) context (a small action right away)
    var newWords = words.filter(function (w) { return !LumiBKT.hasMet(learnerId, w); }).slice(0, newPer);
    newWords.forEach(function (w) {
      beats.push({ t: 'meet', word: w });
      beats.push({ t: 'measure', word: w, context: nextContextFor(learnerId, byDim, w) || 'path' });
    });

    // (b)+(c) prior met, not-yet-mastered words that still need a context.
    var needers = words.filter(function (w) {
      return LumiBKT.hasMet(learnerId, w) && !LumiBKT.isMastered(learnerId, w) &&
             nextContextFor(learnerId, byDim, w) && newWords.indexOf(w) === -1;
    });
    needers.sort(function (a, b) {
      var ca = LumiBKT.coveredContexts(learnerId, a).length;
      var cb = LumiBKT.coveredContexts(learnerId, b).length;
      if (cb !== ca) return cb - ca;                       // closest-to-mastery first
      return LumiBKT.getWord(learnerId, b).pKnown - LumiBKT.getWord(learnerId, a).pKnown;
    });
    needers.forEach(function (w) { beats.push({ t: 'measure', word: w, context: nextContextFor(learnerId, byDim, w) }); });

    return beats.slice(0, budget);
  }

  return {
    index: index,
    weakestWord: weakestWord,
    pickItem: pickItem,
    pickForContext: pickForContext,
    nextContextFor: nextContextFor,
    sessionPlan: sessionPlan,
    nextMeasured: nextMeasured,
  };
})();
```

---

## `lumi/app/js/scene.js`
```javascript
// ============================================================
// scene.js — reusable sunset-landscape backdrops (pure SVG, file://-safe) and
// small scene helpers shared by every mechanic. No external images.
// Two backdrops:
//   backdropPath()  — winding path toward a glowing home (grove / meet / wind / gift / produce)
//   backdropScene() — a richer world with a tree, bushes, home (hide & seek)
// Helpers: motes(), speakerSVG(), rewardBurst(), homeGlow tweaks.
// ============================================================
window.LumiScene = (function () {
  'use strict';

  // shared sky/hills/sun defs + a cozy home on the horizon.
  function skyAndHills() {
    return (
      '<defs>' +
        '<radialGradient id="sunGlow" cx="50%" cy="86%" r="60%">' +
          '<stop offset="0%" stop-color="#fff2c4"/><stop offset="35%" stop-color="#ffcf7a"/>' +
          '<stop offset="70%" stop-color="#f0955a" stop-opacity="0"/></radialGradient>' +
        '<linearGradient id="hillFar" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#6b5680"/><stop offset="100%" stop-color="#584a72"/></linearGradient>' +
        '<linearGradient id="hillMid" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#b5637a"/><stop offset="100%" stop-color="#8a4f6e"/></linearGradient>' +
        '<linearGradient id="hillNear" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#5e8f72"/><stop offset="100%" stop-color="#3f6d55"/></linearGradient>' +
      '</defs>' +
      '<ellipse cx="400" cy="470" rx="520" ry="360" fill="url(#sunGlow)"/>' +
      '<circle cx="400" cy="452" r="66" fill="#fff0be" opacity="0.85"/>' +
      '<path d="M0,360 Q200,300 400,352 T800,336 V600 H0 Z" fill="url(#hillFar)"/>' +
      '<path d="M0,430 Q160,372 360,420 T800,408 V600 H0 Z" fill="url(#hillMid)" opacity="0.96"/>'
    );
  }

  // a small cottage with a warm glowing window, sitting at (cx,cy).
  function home(cx, cy, s) {
    s = s || 1;
    var w = 54 * s, h = 40 * s;
    return (
      '<g transform="translate(' + cx + ',' + cy + ')">' +
        '<rect x="' + (-w/2) + '" y="' + (-h/2) + '" width="' + w + '" height="' + h + '" rx="4" fill="#4a3a5c"/>' +
        '<path d="M' + (-w/2-6) + ',' + (-h/2) + ' L0,' + (-h/2-26*s) + ' L' + (w/2+6) + ',' + (-h/2) + ' Z" fill="#3a2c50"/>' +
        '<rect x="' + (-9*s) + '" y="' + (-6*s) + '" width="' + (18*s) + '" height="' + (18*s) + '" rx="2" fill="#ffd98a">' +
          '<animate attributeName="opacity" values="0.75;1;0.75" dur="3s" repeatCount="indefinite"/></rect>' +
        '<circle cx="0" cy="' + (2*s) + '" r="' + (40*s) + '" fill="#ffd98a" opacity="0.16"/>' +
      '</g>'
    );
  }

  function backdropPath() {
    var el = document.createElement('div');
    el.className = 'scene-bg';
    el.innerHTML =
      '<svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        skyAndHills() +
        // winding lantern path leading to the home
        '<path d="M400,600 Q470,520 430,470 Q390,420 470,388 Q540,362 560,360" ' +
          'fill="none" stroke="#f6c98a" stroke-width="30" stroke-linecap="round" opacity="0.5"/>' +
        '<path d="M400,600 Q470,520 430,470 Q390,420 470,388 Q540,362 560,360" ' +
          'fill="none" stroke="#fff0c8" stroke-width="10" stroke-linecap="round" opacity="0.6" stroke-dasharray="2 26"/>' +
        '<path d="M0,452 Q220,398 460,440 T800,430 V600 H0 Z" fill="url(#hillNear)"/>' +
        home(560, 352, 1.1) +
      '</svg>';
    return el;
  }

  function backdropScene() {
    var el = document.createElement('div');
    el.className = 'scene-bg';
    el.innerHTML =
      '<svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        skyAndHills() +
        '<path d="M0,452 Q220,398 460,440 T800,430 V600 H0 Z" fill="url(#hillNear)"/>' +
        // path
        '<path d="M420,600 Q380,520 430,470 Q480,430 470,392" fill="none" stroke="#f6c98a" stroke-width="30" stroke-linecap="round" opacity="0.45"/>' +
        // home upper-right
        home(650, 372, 1.0) +
        // big tree left
        '<g transform="translate(150,470)">' +
          '<rect x="-12" y="-70" width="24" height="90" rx="8" fill="#5a4636"/>' +
          '<circle cx="0" cy="-90" r="72" fill="#4f7d5e"/>' +
          '<circle cx="-46" cy="-64" r="46" fill="#5e8f72"/>' +
          '<circle cx="44" cy="-66" r="50" fill="#456b53"/>' +
        '</g>' +
        // bushes
        '<g transform="translate(430,520)"><ellipse cx="0" cy="0" rx="72" ry="40" fill="#3f6d55"/>' +
          '<ellipse cx="-40" cy="6" rx="40" ry="26" fill="#4f7d5e"/><ellipse cx="42" cy="8" rx="42" ry="26" fill="#38614a"/></g>' +
        '<g transform="translate(720,540)"><ellipse cx="0" cy="0" rx="64" ry="36" fill="#3f6d55"/></g>' +
      '</svg>';
    return el;
  }

  // floating warm light motes
  function motes(n) {
    n = n || 10;
    var d = document.createElement('div'); d.className = 'motes';
    for (var i = 0; i < n; i++) {
      var m = document.createElement('span'); m.className = 'mote';
      m.style.left = Math.round(Math.random() * 100) + '%';
      m.style.top = Math.round(20 + Math.random() * 70) + '%';
      m.style.setProperty('--md', (7 + Math.random() * 6).toFixed(1) + 's');
      m.style.setProperty('--mx', (Math.random() * 30 - 15).toFixed(0) + 'px');
      m.style.setProperty('--my', (-15 - Math.random() * 25).toFixed(0) + 'px');
      m.style.animationDelay = (Math.random() * 5).toFixed(1) + 's';
      d.appendChild(m);
    }
    return d;
  }

  var SPEAKER_SVG =
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<path d="M11 5L6 9H3v6h3l5 4V5z" fill="currentColor"/>' +
      '<path d="M15.5 8.5a4 4 0 0 1 0 7M18 6a7 7 0 0 1 0 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
    '</svg>';

  // reward burst of little stars from a screen point (cx,cy in px).
  function rewardBurst(cx, cy, glyphs) {
    glyphs = glyphs || ['✨', '⭐', '🌟', '✨', '💫'];
    for (var i = 0; i < 12; i++) {
      var s = document.createElement('span');
      s.className = 'burst-star';
      s.textContent = glyphs[i % glyphs.length];
      var ang = (Math.PI * 2 * i) / 12 + Math.random() * 0.4;
      var dist = 60 + Math.random() * 70;
      s.style.left = cx + 'px'; s.style.top = cy + 'px';
      s.style.setProperty('--bx', Math.cos(ang) * dist + 'px');
      s.style.setProperty('--by', Math.sin(ang) * dist + 'px');
      s.style.setProperty('--br', Math.round(Math.random() * 80 - 40) + 'deg');
      document.body.appendChild(s);
      (function (el) { setTimeout(function () { el.remove(); }, 820); })(s);
    }
  }

  function centerOf(el) {
    var r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  return {
    backdropPath: backdropPath,
    backdropScene: backdropScene,
    motes: motes,
    home: home,
    SPEAKER_SVG: SPEAKER_SVG,
    rewardBurst: rewardBurst,
    centerOf: centerOf,
  };
})();
```
