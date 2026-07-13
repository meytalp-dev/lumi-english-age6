# Lumi — English-as-a-second-language for age 6 (oral-first)

> **Lumi** is a small glowing creature who drifted far from home — a place where English is spoken — and needs the child to get back. Every word the child learns lights a lantern on the path, and Lumi glows closer to home. *"Every word lights the way."*

A consumer (parent + child, no teacher) product that teaches **English to Hebrew-speaking 6-year-olds**, built on a proven Hebrew reading-engine ("Avnei Yesod"). Official English in Israel starts at grade 3 / age 8 — Lumi fills a real, documented gap.

**Status (13 July 2026 · v2):** item bank built (Animals pilot, **93 items**, 14 discriminate) + a playable engine, now revised end-to-end after an expert review. Fixed a critical measurement-validity bug (two-tap), rebuilt the flow into short interleaved sessions with mastery accruing across days, and replaced the uniform 3-cards layout with **three genuinely-different measured mechanics**. **Visual polish is intentionally not done yet** (validity before polish), so some screens are still schematic.

---

## 🧭 For an external reviewer (e.g. GPT)
Re-reviewing after the first round? Start with **[`docs/v2-changes-after-GPT-review.md`](docs/v2-changes-after-GPT-review.md)** — maps every review point to how it was addressed. Background: the original **[`docs/GPT-consult-packet.md`](docs/GPT-consult-packet.md)** (locked pedagogy, item-bank approach, 8 questions) and the full engine source in **[`docs/code-appendix.md`](docs/code-appendix.md)** (v2).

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
