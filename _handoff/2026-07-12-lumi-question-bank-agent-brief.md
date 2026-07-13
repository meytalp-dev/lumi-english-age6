# בריף לסוכן · בניית בנק-שאלות ל-Lumi (אנגלית גיל 6)

**תאריך:** 2026-07-12 · **מיועד ל:** סוכן חדש שיבנה את בנק-הפריטים באופן עצמאי.
**המשימה בשורה:** לכל תת-נושא בתוכנית השנתית, לייצר **פריטי-הערכה (שאלות)** לפי חמשת ממדי-המאפיינים — עקביים, מוכנים-למנוע, ונאמנים למודל-הלמידה הנעול.

## 0. קרא/י קודם (מקורות-אמת — חובה)
1. `_handoff/2026-07-12-lumi-learning-model.md` — 🔒 מודל-הלמידה הנעול. **אל תסטה ממנו.**
2. `_handoff/2026-07-12-lumi-vocab-curriculum-draft.md` + הדף `scratchpad/lumi-yearly-plan.html` — הנושאים/תתי-נושאים/מאפיינים = **מקור-האמת לתוכן**.
3. `_handoff/2026-07-11-english-product-strategy-MASTER.md` — הרקע האסטרטגי.
4. זיכרון: `project-self-directed-consumer-mode` (קונספט Lumi, כפול-מצב).

---

## 1. עקרונות-על שאסור להפר (מהמודל הנעול)
- **אוראלי-קודם, receptive-מוביל.** אין קריאה/אותיות/פוניקס ב-MVP. שום טקסט-אנגלי מוצג לילד (`no_read:true`).
- **קלט-מובן, בלי תרגום.** תוכן = **אנגלית בלבד**. המשמעות מועברת דרך אודיו-אנגלי + תמונה + מחווה של לומי. **אסור לתרגם את משפט/מילת-המטרה לעברית.**
- **עברית מותרת רק ב-3 מקומות:** (א) הנחיה פרוצדורלית פעם-ראשונה ("הקשיבו ובחרו"); (ב) כפתור 🆘 עזרה לפי-דרישה; (ג) רגע-הורה. **אף פעם לא כתרגום-תוכן.**
- **Meet קודם ל-Recognize.** כל מילה חדשה מקבלת פריט-Meet (הצגה) לפני שהיא נמדדת.
- **אין ניקוד-הגייה.** פריטי-Produce נחגגים, **לא מנוקדים**, ולא מזינים BKT (ASR אנגלית-ילדים WER 33-43%).
- **אפס-ענישה.** תשובה שגויה → משוב סבלני, בלי X/צליל-כישלון.
- **מוכר-לגיל.** רק לקסיקון גן/א'. כל מילה מסופקת עם **קונספט-תמונה** (ניתנת-להמחשה). מילה מסופקת ב-YLE אך נדירה לגן ישראלי → **סמן `age_flag:true`** לאישור מיטל, אל תשמיט.
- **כפול-מצב:** הפריטים **זהים** לבית ולכיתה. רק השכבה-המבוגרת שונה (לא באחריותך).

---

## 2. חמשת הממדים → פורמט-פריט לכל אחד
לכל מאפיין בתוכנית יש ממד. זה מה שכל ממד מייצר:

| ממד | מה הילד עושה | נמדד ל-BKT? |
|---|---|---|
| **meet** (הצגה) | צופה: לומי פוגש את המילה בהקשר, שומע ×2-3. בלי אינטראקציה. | לא (חשיפה) |
| 🎧 **recognize** | שומע מילת-מטרה → בוחר תמונה מ-3 | ✅ **כן — הליבה** |
| 🔀 **discriminate** | שומע מילה מזוג-מבלבל → בוחר נכון | ✅ כן (אותו KC, קשה יותר) |
| 🧩 **comprehend** | שומע צ'אנק/הנחיה שמכיל את המטרה → מגיב | ✅ רק אם מסומן ★ (KC-הבנה) |
| 💬 **function** | מגיב לתרחיש תקשורתי של לומי | לא (איתות-מעורבות) |
| 🗣️ **produce** | מוזמן לומר — נחגג | לא (דגל בלבד) |

---

## 3. סכמת-הפריט (JSON — הפלט)
פורמט אחיד לכל הפריטים:
```json
{
  "id": "animals.pets.recognize.dog.01",
  "topic": "animals", "subtopic": "pets",
  "dimension": "recognize",
  "target": ["dog"],
  "measured": true,
  "prompt": {
    "audio_en": "dog",                 // האודיו האנגלי (טקסט להקלטה/TTS) — שפת-התוכן היחידה
    "gesture": "lumi looks around",    // תמיכת קלט-מובן (מחווה/הנפשה)
    "instruction_key": "listen_and_choose"  // הנחיה פרוצדורלית (מתורגמת פעם-ראשונה בלבד)
  },
  "options": [
    {"img": "dog",  "correct": true},
    {"img": "cat",  "correct": false},
    {"img": "ball", "correct": false}
  ],
  "distractor_rationale": "cross-category; all words already MET",
  "help_he": "לומי מחפש כלב",          // 🆘 בלחיצה בלבד — לא תרגום המשפט, רמז-משמעות עדין
  "no_read": true,
  "age_flag": false
}
```
**וריאציות פר-ממד:**
- **meet:** `"dimension":"meet"`, בלי `options`; במקום — `"media":{"img":"dog","animation":"a dog appears and barks","audio_en":["dog","dog","A dog!"]}`, `"interaction":"none"`.
- **discriminate:** אותה סכמה, `options` כוללות את הזוג-המבלבל + `"confusable_with":"duck"`.
- **comprehend:** `prompt.audio_en` = צ'אנק שלם ("Where is the cat?"); `target` = המילה בתוכו. TPR: options = אזורים על תמונה (למשל אברי-גוף), לא 3 כרטיסים.
- **function:** `prompt.audio_en` = תרחיש ("I want an apple."), + `"task_audio":"Give Lumi the fruit"`; options = תמונות; `measured:false`.
- **produce:** בלי `options`/`correct`; `"record":true`, `"scored":false`, `"feedback_en":"Lumi heard you!"`.

**פלט:** קובץ JSON פר-נושא (`items/animals.json` וכו') + מערך שטוח. כל פריט תקף לבד.

---

## 4. כמות וכיסוי (פר תת-נושא)
- **meet:** 1 פר מילה חדשה.
- **recognize:** **≥3 פר מילה** (מסיחים ומיקום משתנים) — כדי לאפשר שליטה-מרווחת (BKT דורש ×N על-פני חשיפות).
- **discriminate:** ≥1 פר זוג-מבלבל בתת-הנושא.
- **comprehend:** 1-2 פר תת-נושא (הצ'אנק).
- **function:** 1 פר תת-נושא (הצ'אנק).
- **produce:** 1 פר מילה (אופציונלי).

## 5. חוקי-מסיחים (קריטי לתקינות המדידה)
1. **כל תמונת-מסיח = מילה שכבר נלמדה (MET).** אסור להכניס משמעות דרך מסיח.
2. **מיקום התשובה הנכונה מוגרל** בין הפריטים (אין ניחוש-מיקום).
3. **דירוג-קושי:** recognize מוקדם = מסיחים חוצי-קטגוריה (קל: dog מול ball). retrieve/discriminate = תוך-קטגוריה/זוג-מבלבל (קשה: dog מול duck).
4. **3 אפשרויות** ברירת-מחדל (אפשר 2 בהתחלה מאוד).
5. **אין הישענות על עברית** בשום מסיח.
6. זוגות-מבלבלים לשקול לפי **צליל-פתיחה/דמיון פונטי** — וסמן מילים עם צלילים-שאין-בעברית (/θ/,/ð/,/w/) בשדה `"en_only_phoneme":true` (לתרגול-יתר עתידי; **לא** מלמדים פוניקס עכשיו).

## 6. מיפוי ל-BKT (רכיבי-ידע)
- **KC ראשי = שליטה-קליטה פר-מילה.** פריטי `recognize` + `discriminate` מעדכנים את ה-KC של המילה.
- `comprehend` מסומן ★ → KC-הבנה משני (פר-צ'אנק/פונקציה).
- `function`/`produce` → **לא** מזינים BKT (איתות-מעורבות בלבד).
- **שליטה למילה:** נכון על-פני חשיפות מרווחות, מסיחים מגוונים, לא סמוך למיקום-קבוע. ערכים מדויקים = כיול אחרי ילדים אמיתיים.

---

## 7. דוגמה עובדת — "dog" (תת-נושא Animals/Pets)
```json
[
 {"id":"animals.pets.meet.dog.01","topic":"animals","subtopic":"pets","dimension":"meet",
  "target":["dog"],"measured":false,
  "media":{"img":"dog","animation":"lumi meets a happy dog, it barks","audio_en":["dog","dog","A dog! Woof!"]},
  "interaction":"none","no_read":true},

 {"id":"animals.pets.recognize.dog.01","topic":"animals","subtopic":"pets","dimension":"recognize",
  "target":["dog"],"measured":true,
  "prompt":{"audio_en":"dog","gesture":"lumi listens","instruction_key":"listen_and_choose"},
  "options":[{"img":"dog","correct":true},{"img":"apple","correct":false},{"img":"car","correct":false}],
  "distractor_rationale":"cross-category, easy","help_he":"לומי מחפש כלב","no_read":true},

 {"id":"animals.pets.discriminate.dog.01","topic":"animals","subtopic":"pets","dimension":"discriminate",
  "target":["dog"],"measured":true,"confusable_with":"duck",
  "prompt":{"audio_en":"dog","gesture":"lumi listens carefully","instruction_key":"listen_and_choose"},
  "options":[{"img":"dog","correct":true},{"img":"duck","correct":false},{"img":"cat","correct":false}],
  "distractor_rationale":"within-category + phonetic near-pair dog/duck","no_read":true},

 {"id":"animals.pets.comprehend.dog.01","topic":"animals","subtopic":"pets","dimension":"comprehend",
  "target":["dog"],"measured":true,
  "prompt":{"audio_en":"Where is the dog?","gesture":"lumi points and asks","instruction_key":"find_it"},
  "options":[{"img":"dog","correct":true},{"img":"cat","correct":false},{"img":"fish","correct":false}],
  "no_read":true},

 {"id":"animals.pets.produce.dog.01","topic":"animals","subtopic":"pets","dimension":"produce",
  "target":["dog"],"measured":false,
  "prompt":{"audio_en":"Can you say… dog?","gesture":"lumi leans in, excited"},
  "record":true,"scored":false,"feedback_en":"Lumi heard you!","no_read":true}
]
```

---

## 8. תמונות ואודיו
- **תמונה פר מילה/אפשרות:** ספק/י `img` = מזהה-קונספט (מילה). לפרוטוטיפ — אמוג'י/placeholder מותר; לייצור — איור בסגנון Lumi. **כל אפשרות חייבת תמונה.**
- **אודיו:** ספק/י `audio_en` כטקסט אנגלי להקלטה. במוצר = מוקלט (קול-דמות); בפרוטוטיפ = TTS. **בלי ניקוד/עברית באודיו-התוכן.**
- **הנחיות פרוצדורליות** (`instruction_key`) = מפתחות ממילון נפרד (`listen_and_choose`, `find_it`, `say_it`), מתורגמות פעם-ראשונה בלבד.

## 9. QA לפני מסירה
- [ ] כל מילה עברה Meet לפני Recognize.
- [ ] אין תרגום-עברי של מילת/משפט-מטרה בשום שדה (רק `help_he` עדין + `instruction_key`).
- [ ] כל מסיח = מילה שכבר נלמדה; מיקום-תשובה מוגרל.
- [ ] כל אפשרות עם `img`; מילים מסומנות `age_flag` איפה שספק.
- [ ] recognize ≥3 פר מילה; דירוג-קושי קל→קשה.
- [ ] produce לא מנוקד/לא-מדד; function לא-מדד.
- [ ] דף-סקירה קריא (בסגנון QA של אבני-יסוד) לאישור מיטל.

## 10. סדר-עבודה
1. **פיילוט:** בנה/י את בנק-הפריטים המלא ל**נושא Animals בלבד** (3 תתי-נושאים) + דף-סקירה. **עצור/י לאישור מיטל.**
2. אחרי אישור הסכמה והטון — פרוס/י לשאר 9 הנושאים + 5 רכיבי-הליבה.
3. סמן/י `age_flag` על כל מילה מסופקת → מיטל/vocab-bank מכריעות.
4. עדכון זיכרון + פלט: `items/*.json` + דף-סקירה.

**אל תבנה/י מנוע/UI.** רק בנק-פריטים + דף-סקירה. חיווט למנוע = שלב נפרד.
