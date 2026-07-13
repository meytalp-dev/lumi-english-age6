# Lumi — English-as-a-second-language for age 6 (oral-first)

> **Lumi** is a small glowing creature who drifted far from home — a place where English is spoken — and needs the child to get back. Every word the child learns lights a lantern on the path, and Lumi glows closer to home. *"Every word lights the way."*

A consumer (parent + child, no teacher) product that teaches **English to Hebrew-speaking 6-year-olds**, built on a proven Hebrew reading-engine ("Avnei Yesod"). Official English in Israel starts at grade 3 / age 8 — Lumi fills a real, documented gap.

**Status (13 July 2026):** item bank built (Animals pilot, 85 items) + a first playable engine that consumes it. A visual/UX polish revision is **in progress** — the first cut looked too basic ("just audio + cards"); we are moving each dimension to its own distinct, polished mini-game world. **The mechanics on disk are still the basic version.**

---

## 🧭 For an external reviewer (e.g. GPT)
Start here → **[`docs/GPT-consult-packet.md`](docs/GPT-consult-packet.md)** — a self-contained review packet: the locked pedagogy, the item-bank approach, what was built, the open design problem, and 8 focused questions. The full engine source is in **[`docs/code-appendix.md`](docs/code-appendix.md)**.

## 📂 What's here
| Path | What |
|---|---|
| `_handoff/2026-07-12-lumi-learning-model.md` | 🔒 **Locked pedagogy** — the single source of truth. |
| `_handoff/2026-07-12-lumi-vocab-curriculum-draft.md` | Vocabulary curriculum (topics/subtopics, ~200 words). |
| `_handoff/2026-07-12-lumi-question-bank-agent-brief.md` | The brief used to build the item bank. |
| `_handoff/2026-07-12-lumi-minigames-agent-brief.md` | The brief used to build the minigames/engine. |
| `lumi/items/*.json` | The item bank (Animals pilot, 85 items) + instruction dictionary. |
| `lumi/qa-lumi-items-review.html` | Visual QA/review page for the item bank (open in a browser). |
| `lumi/app/` | The playable engine + 6 mechanics + the journey. Open `lumi/app/journey.html`. |
| `docs/` | The GPT consult packet + full code appendix. |

## ▶️ Running it
Everything is static and opens from `file://` — no build step. Open `lumi/app/journey.html` in a browser and press start. Audio uses the browser's English text-to-speech (a placeholder for recorded character voice). QA hooks: `?autoplay=1`, `?peek=1`.

## 🔒 The locked principles (do not re-open — review only)
Oral-first · **`no_read`** (no English or Hebrew content text is ever shown to the child — meaning comes through English audio + picture + Lumi's gesture) · comprehensible input, no translation · Meet-before-Recognize · **speech is celebrated, never scored** (ASR = engagement flag only) · **zero punishment**.

---

*Independent project. Content shown here uses demo vocabulary (animals); no child data is included.*
