# Lumi — נספח קוד (מקורות המנוע והמכניקות)

נוצר 13.7.2026. זה הקוד שנבנה בפועל (הגרסה הבסיסית + תשתית-העיצוב שהתחילה). כל הקבצים תחת `lumi/app/`.

> הערה: המכניקות עדיין בגרסה הבסיסית (3 כרטיסים משותפים דרך _choice.js). components.css + scene.js = תשתית-הפוליש שהתחילה אך טרם חוברה.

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
js/mechanics/comprehend.js
js/mechanics/discriminate.js
js/mechanics/function.js
js/mechanics/meet.js
js/mechanics/produce.js
js/mechanics/recognize.js
js/resolve-practice.js
js/scene.js
```


---

## `lumi/app/js/data.js`
```javascript
// AUTO-GENERATED from lumi/items/*.json — do not edit by hand.
// Regenerate: node lumi/app/js/_build-data.js
window.LUMI_DATA = {"items":[{"id":"animals.pets.meet.dog.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"meet","target":["dog"],"measured":false,"media":{"img":"dog","animation":"lumi meets a dog","audio_en":["dog","dog","A dog!"]},"interaction":"none"},{"id":"animals.pets.recognize.dog.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["dog"],"measured":true,"prompt":{"audio_en":"dog","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"dog","correct":true},{"img":"star","correct":false},{"img":"cup","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש כלב"},{"id":"animals.pets.recognize.dog.02","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["dog"],"measured":true,"prompt":{"audio_en":"dog","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"flower","correct":false},{"img":"dog","correct":true},{"img":"shoe","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש כלב"},{"id":"animals.pets.recognize.dog.03","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["dog"],"measured":true,"prompt":{"audio_en":"dog","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"moon","correct":false},{"img":"apple","correct":false},{"img":"dog","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש כלב"},{"id":"animals.pets.produce.dog.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"produce","target":["dog"],"measured":false,"prompt":{"audio_en":"Can you say… dog?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!"},{"id":"animals.pets.meet.cat.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"meet","target":["cat"],"measured":false,"media":{"img":"cat","animation":"lumi meets a cat","audio_en":["cat","cat","A cat!"]},"interaction":"none"},{"id":"animals.pets.recognize.cat.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["cat"],"measured":true,"prompt":{"audio_en":"cat","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"cat","correct":true},{"img":"sun","correct":false},{"img":"hat","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש חתול"},{"id":"animals.pets.recognize.cat.02","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["cat"],"measured":true,"prompt":{"audio_en":"cat","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"book","correct":false},{"img":"cat","correct":true},{"img":"bus","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש חתול"},{"id":"animals.pets.recognize.cat.03","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["cat"],"measured":true,"prompt":{"audio_en":"cat","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"tree","correct":false},{"img":"ball","correct":false},{"img":"cat","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש חתול"},{"id":"animals.pets.produce.cat.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"produce","target":["cat"],"measured":false,"prompt":{"audio_en":"Can you say… cat?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!"},{"id":"animals.pets.meet.fish.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"meet","target":["fish"],"measured":false,"media":{"img":"fish","animation":"lumi meets a fish","audio_en":["fish","fish","A fish!"]},"interaction":"none"},{"id":"animals.pets.recognize.fish.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["fish"],"measured":true,"prompt":{"audio_en":"fish","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"fish","correct":true},{"img":"book","correct":false},{"img":"bus","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש דג"},{"id":"animals.pets.recognize.fish.02","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["fish"],"measured":true,"prompt":{"audio_en":"fish","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"tree","correct":false},{"img":"fish","correct":true},{"img":"ball","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש דג"},{"id":"animals.pets.recognize.fish.03","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["fish"],"measured":true,"prompt":{"audio_en":"fish","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"banana","correct":false},{"img":"sun","correct":false},{"img":"fish","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש דג"},{"id":"animals.pets.produce.fish.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"produce","target":["fish"],"measured":false,"prompt":{"audio_en":"Can you say… fish?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!"},{"id":"animals.pets.meet.bird.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"meet","target":["bird"],"measured":false,"media":{"img":"bird","animation":"lumi meets a bird","audio_en":["bird","bird","A bird!"]},"interaction":"none"},{"id":"animals.pets.recognize.bird.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["bird"],"measured":true,"prompt":{"audio_en":"bird","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"bird","correct":true},{"img":"sun","correct":false},{"img":"hat","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש ציפור"},{"id":"animals.pets.recognize.bird.02","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["bird"],"measured":true,"prompt":{"audio_en":"bird","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"book","correct":false},{"img":"bird","correct":true},{"img":"bus","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש ציפור"},{"id":"animals.pets.recognize.bird.03","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["bird"],"measured":true,"prompt":{"audio_en":"bird","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"tree","correct":false},{"img":"ball","correct":false},{"img":"bird","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש ציפור"},{"id":"animals.pets.produce.bird.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"produce","target":["bird"],"measured":false,"prompt":{"audio_en":"Can you say… bird?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!"},{"id":"animals.pets.meet.rabbit.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"meet","target":["rabbit"],"measured":false,"media":{"img":"rabbit","animation":"lumi meets a rabbit","audio_en":["rabbit","rabbit","A rabbit!"]},"interaction":"none"},{"id":"animals.pets.recognize.rabbit.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["rabbit"],"measured":true,"prompt":{"audio_en":"rabbit","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"rabbit","correct":true},{"img":"book","correct":false},{"img":"bus","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש ארנב"},{"id":"animals.pets.recognize.rabbit.02","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["rabbit"],"measured":true,"prompt":{"audio_en":"rabbit","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"tree","correct":false},{"img":"rabbit","correct":true},{"img":"ball","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש ארנב"},{"id":"animals.pets.recognize.rabbit.03","topic":"animals","subtopic":"pets","no_read":true,"dimension":"recognize","target":["rabbit"],"measured":true,"prompt":{"audio_en":"rabbit","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"banana","correct":false},{"img":"sun","correct":false},{"img":"rabbit","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש ארנב"},{"id":"animals.pets.produce.rabbit.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"produce","target":["rabbit"],"measured":false,"prompt":{"audio_en":"Can you say… rabbit?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!"},{"id":"animals.farm.meet.cow.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"meet","target":["cow"],"measured":false,"media":{"img":"cow","animation":"lumi meets a cow","audio_en":["cow","cow","A cow!"]},"interaction":"none"},{"id":"animals.farm.recognize.cow.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["cow"],"measured":true,"prompt":{"audio_en":"cow","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"cow","correct":true},{"img":"sun","correct":false},{"img":"hat","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש פרה"},{"id":"animals.farm.recognize.cow.02","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["cow"],"measured":true,"prompt":{"audio_en":"cow","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"book","correct":false},{"img":"cow","correct":true},{"img":"bus","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש פרה"},{"id":"animals.farm.recognize.cow.03","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["cow"],"measured":true,"prompt":{"audio_en":"cow","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"tree","correct":false},{"img":"ball","correct":false},{"img":"cow","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש פרה"},{"id":"animals.farm.produce.cow.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"produce","target":["cow"],"measured":false,"prompt":{"audio_en":"Can you say… cow?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!"},{"id":"animals.farm.meet.horse.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"meet","target":["horse"],"measured":false,"media":{"img":"horse","animation":"lumi meets a horse","audio_en":["horse","horse","A horse!"]},"interaction":"none"},{"id":"animals.farm.recognize.horse.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["horse"],"measured":true,"prompt":{"audio_en":"horse","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"horse","correct":true},{"img":"shoe","correct":false},{"img":"moon","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש סוס"},{"id":"animals.farm.recognize.horse.02","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["horse"],"measured":true,"prompt":{"audio_en":"horse","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"apple","correct":false},{"img":"horse","correct":true},{"img":"car","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש סוס"},{"id":"animals.farm.recognize.horse.03","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["horse"],"measured":true,"prompt":{"audio_en":"horse","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"star","correct":false},{"img":"cup","correct":false},{"img":"horse","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש סוס"},{"id":"animals.farm.produce.horse.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"produce","target":["horse"],"measured":false,"prompt":{"audio_en":"Can you say… horse?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!"},{"id":"animals.farm.meet.duck.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"meet","target":["duck"],"measured":false,"media":{"img":"duck","animation":"lumi meets a duck","audio_en":["duck","duck","A duck!"]},"interaction":"none"},{"id":"animals.farm.recognize.duck.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["duck"],"measured":true,"prompt":{"audio_en":"duck","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"duck","correct":true},{"img":"hat","correct":false},{"img":"book","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש ברווז"},{"id":"animals.farm.recognize.duck.02","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["duck"],"measured":true,"prompt":{"audio_en":"duck","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"bus","correct":false},{"img":"duck","correct":true},{"img":"tree","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש ברווז"},{"id":"animals.farm.recognize.duck.03","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["duck"],"measured":true,"prompt":{"audio_en":"duck","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"ball","correct":false},{"img":"banana","correct":false},{"img":"duck","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש ברווז"},{"id":"animals.farm.produce.duck.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"produce","target":["duck"],"measured":false,"prompt":{"audio_en":"Can you say… duck?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!"},{"id":"animals.farm.meet.pig.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"meet","target":["pig"],"measured":false,"media":{"img":"pig","animation":"lumi meets a pig","audio_en":["pig","pig","A pig!"]},"interaction":"none"},{"id":"animals.farm.recognize.pig.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["pig"],"measured":true,"prompt":{"audio_en":"pig","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"pig","correct":true},{"img":"car","correct":false},{"img":"star","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש חזיר"},{"id":"animals.farm.recognize.pig.02","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["pig"],"measured":true,"prompt":{"audio_en":"pig","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"cup","correct":false},{"img":"pig","correct":true},{"img":"flower","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש חזיר"},{"id":"animals.farm.recognize.pig.03","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["pig"],"measured":true,"prompt":{"audio_en":"pig","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"shoe","correct":false},{"img":"moon","correct":false},{"img":"pig","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש חזיר"},{"id":"animals.farm.produce.pig.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"produce","target":["pig"],"measured":false,"prompt":{"audio_en":"Can you say… pig?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!"},{"id":"animals.farm.meet.sheep.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"meet","target":["sheep"],"measured":false,"media":{"img":"sheep","animation":"lumi meets a sheep","audio_en":["sheep","sheep","A sheep!"]},"interaction":"none","age_flag":true},{"id":"animals.farm.recognize.sheep.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["sheep"],"measured":true,"prompt":{"audio_en":"sheep","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"sheep","correct":true},{"img":"book","correct":false},{"img":"bus","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש כבשה","age_flag":true},{"id":"animals.farm.recognize.sheep.02","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["sheep"],"measured":true,"prompt":{"audio_en":"sheep","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"tree","correct":false},{"img":"sheep","correct":true},{"img":"ball","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש כבשה","age_flag":true},{"id":"animals.farm.recognize.sheep.03","topic":"animals","subtopic":"farm","no_read":true,"dimension":"recognize","target":["sheep"],"measured":true,"prompt":{"audio_en":"sheep","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"banana","correct":false},{"img":"sun","correct":false},{"img":"sheep","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש כבשה","age_flag":true},{"id":"animals.farm.produce.sheep.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"produce","target":["sheep"],"measured":false,"prompt":{"audio_en":"Can you say… sheep?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!","age_flag":true},{"id":"animals.wild.meet.lion.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"meet","target":["lion"],"measured":false,"media":{"img":"lion","animation":"lumi meets a lion","audio_en":["lion","lion","A lion!"]},"interaction":"none"},{"id":"animals.wild.recognize.lion.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"recognize","target":["lion"],"measured":true,"prompt":{"audio_en":"lion","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"lion","correct":true},{"img":"ball","correct":false},{"img":"banana","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש אריה"},{"id":"animals.wild.recognize.lion.02","topic":"animals","subtopic":"wild","no_read":true,"dimension":"recognize","target":["lion"],"measured":true,"prompt":{"audio_en":"lion","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"sun","correct":false},{"img":"lion","correct":true},{"img":"hat","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש אריה"},{"id":"animals.wild.recognize.lion.03","topic":"animals","subtopic":"wild","no_read":true,"dimension":"recognize","target":["lion"],"measured":true,"prompt":{"audio_en":"lion","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"book","correct":false},{"img":"bus","correct":false},{"img":"lion","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש אריה"},{"id":"animals.wild.produce.lion.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"produce","target":["lion"],"measured":false,"prompt":{"audio_en":"Can you say… lion?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!"},{"id":"animals.wild.meet.elephant.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"meet","target":["elephant"],"measured":false,"media":{"img":"elephant","animation":"lumi meets a elephant","audio_en":["elephant","elephant","A elephant!"]},"interaction":"none"},{"id":"animals.wild.recognize.elephant.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"recognize","target":["elephant"],"measured":true,"prompt":{"audio_en":"elephant","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"elephant","correct":true},{"img":"shoe","correct":false},{"img":"moon","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש פיל"},{"id":"animals.wild.recognize.elephant.02","topic":"animals","subtopic":"wild","no_read":true,"dimension":"recognize","target":["elephant"],"measured":true,"prompt":{"audio_en":"elephant","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"apple","correct":false},{"img":"elephant","correct":true},{"img":"car","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש פיל"},{"id":"animals.wild.recognize.elephant.03","topic":"animals","subtopic":"wild","no_read":true,"dimension":"recognize","target":["elephant"],"measured":true,"prompt":{"audio_en":"elephant","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"star","correct":false},{"img":"cup","correct":false},{"img":"elephant","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש פיל"},{"id":"animals.wild.produce.elephant.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"produce","target":["elephant"],"measured":false,"prompt":{"audio_en":"Can you say… elephant?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!"},{"id":"animals.wild.meet.monkey.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"meet","target":["monkey"],"measured":false,"media":{"img":"monkey","animation":"lumi meets a monkey","audio_en":["monkey","monkey","A monkey!"]},"interaction":"none"},{"id":"animals.wild.recognize.monkey.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"recognize","target":["monkey"],"measured":true,"prompt":{"audio_en":"monkey","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"monkey","correct":true},{"img":"car","correct":false},{"img":"star","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש קוף"},{"id":"animals.wild.recognize.monkey.02","topic":"animals","subtopic":"wild","no_read":true,"dimension":"recognize","target":["monkey"],"measured":true,"prompt":{"audio_en":"monkey","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"cup","correct":false},{"img":"monkey","correct":true},{"img":"flower","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש קוף"},{"id":"animals.wild.recognize.monkey.03","topic":"animals","subtopic":"wild","no_read":true,"dimension":"recognize","target":["monkey"],"measured":true,"prompt":{"audio_en":"monkey","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"shoe","correct":false},{"img":"moon","correct":false},{"img":"monkey","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש קוף"},{"id":"animals.wild.produce.monkey.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"produce","target":["monkey"],"measured":false,"prompt":{"audio_en":"Can you say… monkey?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!"},{"id":"animals.wild.meet.bear.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"meet","target":["bear"],"measured":false,"media":{"img":"bear","animation":"lumi meets a bear","audio_en":["bear","bear","A bear!"]},"interaction":"none"},{"id":"animals.wild.recognize.bear.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"recognize","target":["bear"],"measured":true,"prompt":{"audio_en":"bear","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"bear","correct":true},{"img":"sun","correct":false},{"img":"hat","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש דוב"},{"id":"animals.wild.recognize.bear.02","topic":"animals","subtopic":"wild","no_read":true,"dimension":"recognize","target":["bear"],"measured":true,"prompt":{"audio_en":"bear","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"book","correct":false},{"img":"bear","correct":true},{"img":"bus","correct":false}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש דוב"},{"id":"animals.wild.recognize.bear.03","topic":"animals","subtopic":"wild","no_read":true,"dimension":"recognize","target":["bear"],"measured":true,"prompt":{"audio_en":"bear","gesture":"lumi listens","instruction_key":"listen_and_choose"},"options":[{"img":"tree","correct":false},{"img":"ball","correct":false},{"img":"bear","correct":true}],"distractor_rationale":"cross-category, easy; all distractors laterally MET","help_he":"לומי מחפש דוב"},{"id":"animals.wild.produce.bear.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"produce","target":["bear"],"measured":false,"prompt":{"audio_en":"Can you say… bear?","gesture":"lumi leans in, excited"},"record":true,"scored":false,"feedback_en":"Lumi heard you!"},{"id":"animals.pets.discriminate.dog.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"discriminate","target":["dog"],"measured":true,"confusable_with":"cat","prompt":{"audio_en":"dog","gesture":"lumi listens carefully","instruction_key":"listen_and_choose"},"options":[{"img":"dog","correct":true},{"img":"cat","correct":false},{"img":"fish","correct":false}],"distractor_rationale":"within-category; prototypical-pet visual confusion","help_he":"לומי מחפש כלב"},{"id":"animals.pets.discriminate.rabbit.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"discriminate","target":["rabbit"],"measured":true,"confusable_with":"cat","prompt":{"audio_en":"rabbit","gesture":"lumi listens carefully","instruction_key":"listen_and_choose"},"options":[{"img":"cat","correct":false},{"img":"rabbit","correct":true},{"img":"bird","correct":false}],"distractor_rationale":"within-category; furry+ears visual near-pair","help_he":"לומי מחפש ארנב"},{"id":"animals.farm.discriminate.duck.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"discriminate","target":["duck"],"measured":true,"confusable_with":"dog","prompt":{"audio_en":"duck","gesture":"lumi listens carefully","instruction_key":"listen_and_choose"},"options":[{"img":"dog","correct":false},{"img":"cow","correct":false},{"img":"duck","correct":true}],"distractor_rationale":"phonetic /d/ onset near-pair (dog MET in pets)","help_he":"לומי מחפש ברווז"},{"id":"animals.farm.discriminate.horse.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"discriminate","target":["horse"],"measured":true,"confusable_with":"cow","prompt":{"audio_en":"horse","gesture":"lumi listens carefully","instruction_key":"listen_and_choose"},"options":[{"img":"horse","correct":true},{"img":"cow","correct":false},{"img":"pig","correct":false}],"distractor_rationale":"within-category; big-farm-animal visual confusion","help_he":"לומי מחפש סוס"},{"id":"animals.wild.discriminate.bear.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"discriminate","target":["bear"],"measured":true,"confusable_with":"bird","prompt":{"audio_en":"bear","gesture":"lumi listens carefully","instruction_key":"listen_and_choose"},"options":[{"img":"bird","correct":false},{"img":"bear","correct":true},{"img":"lion","correct":false}],"distractor_rationale":"phonetic /b/ onset near-pair (bird MET in pets)","help_he":"לומי מחפש דוב"},{"id":"animals.wild.discriminate.lion.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"discriminate","target":["lion"],"measured":true,"confusable_with":"bear","prompt":{"audio_en":"lion","gesture":"lumi listens carefully","instruction_key":"listen_and_choose"},"options":[{"img":"bear","correct":false},{"img":"monkey","correct":false},{"img":"lion","correct":true}],"distractor_rationale":"within-category; big-predator visual confusion","help_he":"לומי מחפש אריה"},{"id":"animals.pets.comprehend.dog.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"comprehend","target":["dog"],"measured":true,"kc_comprehension":true,"prompt":{"audio_en":"Where is the dog?","gesture":"lumi points and asks","instruction_key":"find_it"},"options":[{"img":"dog","correct":true},{"img":"cat","correct":false},{"img":"bird","correct":false}],"distractor_rationale":"within-topic; chunk carries the instruction"},{"id":"animals.pets.comprehend.cat.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"comprehend","target":["cat"],"measured":true,"kc_comprehension":true,"prompt":{"audio_en":"Where is the cat?","gesture":"lumi points and asks","instruction_key":"find_it"},"options":[{"img":"fish","correct":false},{"img":"cat","correct":true},{"img":"rabbit","correct":false}],"distractor_rationale":"within-topic; chunk carries the instruction"},{"id":"animals.farm.comprehend.cow.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"comprehend","target":["cow"],"measured":true,"kc_comprehension":true,"prompt":{"audio_en":"Where is the cow?","gesture":"lumi points and asks","instruction_key":"find_it"},"options":[{"img":"duck","correct":false},{"img":"pig","correct":false},{"img":"cow","correct":true}],"distractor_rationale":"within-topic; chunk carries the instruction"},{"id":"animals.farm.comprehend.duck.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"comprehend","target":["duck"],"measured":true,"kc_comprehension":true,"prompt":{"audio_en":"Find the duck.","gesture":"lumi points and asks","instruction_key":"find_it"},"options":[{"img":"duck","correct":true},{"img":"horse","correct":false},{"img":"sheep","correct":false}],"distractor_rationale":"within-topic; chunk carries the instruction"},{"id":"animals.wild.comprehend.lion.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"comprehend","target":["lion"],"measured":true,"kc_comprehension":true,"prompt":{"audio_en":"Where is the lion?","gesture":"lumi points and asks","instruction_key":"find_it"},"options":[{"img":"monkey","correct":false},{"img":"lion","correct":true},{"img":"bear","correct":false}],"distractor_rationale":"within-topic; chunk carries the instruction"},{"id":"animals.wild.comprehend.monkey.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"comprehend","target":["monkey"],"measured":true,"kc_comprehension":true,"prompt":{"audio_en":"Find the monkey.","gesture":"lumi points and asks","instruction_key":"find_it"},"options":[{"img":"elephant","correct":false},{"img":"lion","correct":false},{"img":"monkey","correct":true}],"distractor_rationale":"within-topic; chunk carries the instruction"},{"id":"animals.pets.function.dog.01","topic":"animals","subtopic":"pets","no_read":true,"dimension":"function","target":["dog"],"measured":false,"prompt":{"audio_en":"I like dogs!","gesture":"lumi hugs and smiles"},"task_audio":"Give Lumi the animal.","task_key":"give_it","options":[{"img":"dog","correct":true},{"img":"cat","correct":false},{"img":"fish","correct":false}],"distractor_rationale":"engagement scenario; not measured"},{"id":"animals.farm.function.duck.01","topic":"animals","subtopic":"farm","no_read":true,"dimension":"function","target":["duck"],"measured":false,"prompt":{"audio_en":"I like ducks!","gesture":"lumi hugs and smiles"},"task_audio":"Give Lumi the animal.","task_key":"give_it","options":[{"img":"cow","correct":false},{"img":"duck","correct":true},{"img":"pig","correct":false}],"distractor_rationale":"engagement scenario; not measured"},{"id":"animals.wild.function.monkey.01","topic":"animals","subtopic":"wild","no_read":true,"dimension":"function","target":["monkey"],"measured":false,"prompt":{"audio_en":"I like monkeys!","gesture":"lumi hugs and smiles"},"task_audio":"Give Lumi the animal.","task_key":"give_it","options":[{"img":"lion","correct":false},{"img":"bear","correct":false},{"img":"monkey","correct":true}],"distractor_rationale":"engagement scenario; not measured"}],"emoji":{"dog":"🐶","cat":"🐱","fish":"🐟","bird":"🐦","rabbit":"🐰","cow":"🐮","horse":"🐴","duck":"🦆","pig":"🐷","sheep":"🐑","lion":"🦁","elephant":"🐘","monkey":"🐵","bear":"🐻","ball":"⚽","apple":"🍎","banana":"🍌","car":"🚗","sun":"☀️","star":"⭐","hat":"🎩","cup":"🥤","book":"📚","flower":"🌸","bus":"🚌","shoe":"👟","tree":"🌳","moon":"🌙"},"instructions":{"listen_and_choose":{"he":"הַקְשִׁיבוּ וּבְחֲרוּ","en_hint":"listen and choose"},"find_it":{"he":"מִצְאוּ אֶת הַתְּמוּנָה","en_hint":"find it"},"give_it":{"he":"תְּנוּ לְלוּמִי","en_hint":"give it to Lumi"},"say_it":{"he":"רוֹצִים לוֹמַר?","en_hint":"want to say it?"}}};
/* … 85 items embedded — truncated for the appendix. Full JSON available on request … */
```

---

## `lumi/app/js/engine.js`
```javascript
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
```

---

## `lumi/app/js/bkt.js`
```javascript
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

  return {
    index: index,
    weakestWord: weakestWord,
    pickItem: pickItem,
    nextMeasured: nextMeasured,
  };
})();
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

---

## `lumi/app/js/mechanics/_choice.js`
```javascript
// ============================================================
// mechanics/_choice.js — the shared picture-choice core used by recognize,
// discriminate, comprehend and function. Enforces the LOCKED interaction rules
// so every measured mechanic behaves identically:
//   • two-tap: tap1 on a card = play THAT picture's English audio (not measured);
//              tap2 on the same card = select (measured).
//   • options rendered in bank order (NOT re-sorted — positions pre-randomized).
//   • no_read: cards show a picture only — never the word as text.
//   • after a CORRECT answer: no audio-repeat (Avnei-Yesod lesson).
//   • zero punishment: wrong → Lumi patient/curious, "Let's listen again",
//     correct card stays available, graded help. No X, no red, no fail sound.
//   • 🆘 help button → speaks help_he (a gentle meaning hint, not a translation).
//
// Config (opts): { item, lumi, emoji, help_he, promptAudio, gestureMood,
//                  instructionKey, instructionHe, taskAudio, measured, celebrate,
//                  onResolve(result) }
// The host (engine) owns BKT ingest via onResolve; this file never touches BKT.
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

## `lumi/app/js/mechanics/recognize.js`
```javascript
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
```

---

## `lumi/app/js/mechanics/discriminate.js`
```javascript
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
```

---

## `lumi/app/js/mechanics/comprehend.js`
```javascript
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

## `lumi/app/js/mechanics/produce.js`
```javascript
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

## `lumi/app/journey.html`
```html
<!doctype html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
<title>Lumi · מסע החיות</title>
<link rel="stylesheet" href="css/tokens.css">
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
</style>
</head>
<body>
<div class="sky"></div>

<div class="app">
  <div class="journey-top">
    <div class="beat-label" id="beatLabel">מסע</div>
    <button class="peek-toggle" id="peekToggle" type="button">מבט BKT</button>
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
    לוּמִי נִסְחַף רָחוֹק מֵהַבַּיִת. עִזְרוּ לוֹ לְהַדְלִיק אֶת הַפָּנָסִים וְלַחֲזוֹר.
    <span class="en" lang="en">Every word lights the way</span>
  </div>
  <button class="intro-start" id="startBtn" type="button">▶ בּוֹאוּ נַתְחִיל</button>
</div>

<!-- data + engine (order matters) -->
<script src="js/data.js"></script>
<script src="js/audio.js"></script>
<script src="js/lumi-character.js"></script>
<script src="js/bkt.js"></script>
<script src="js/resolve-practice.js"></script>
<script src="js/mechanics/_choice.js"></script>
<script src="js/mechanics/meet.js"></script>
<script src="js/mechanics/recognize.js"></script>
<script src="js/mechanics/discriminate.js"></script>
<script src="js/mechanics/comprehend.js"></script>
<script src="js/mechanics/function.js"></script>
<script src="js/mechanics/produce.js"></script>
<script src="js/engine.js"></script>
<script>
(function () {
  'use strict';
  var LEARNER = 'pilot-child';
  // fresh start each load for the pilot so the whole path is demonstrable.
  try { LumiBKT.reset(LEARNER); } catch (e) {}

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

  // auto-boot when opened headless (?auto=1) for screenshot verification.
  if (/[?&]auto=1/.test(location.search)) setTimeout(boot, 300);
})();
</script>
</body>
</html>
```
