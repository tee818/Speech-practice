# Speech practice

A small daily practice app for speaking under live load. Seven drills, about twenty minutes:

1. **Retrieval sprints**: three 60-second rounds (a category, a letter, feeling words only). Words are written down and counted, and the best count per round is charted each day.
2. **The sixty-second answer**: a random question, one minute, don't stop. Recorded and written down, with words and fillers counted.
3. **The transcript loop**: play back the answer, tap the sentence where the bridge gave out, say just that sentence again better, and keep the pair.
4. **Pause drill**: a minute of speech with a breathing cue for silent beats at phrase boundaries; fillers are counted.
5. **One word loaded**: one feeling word a day to use aloud in a real sentence.
6. **Phrase loaded**: one everyday phrase a day (idiom, AAVE, current slang or a feeling phrase), said in three of your own sentences, recorded.
7. **Register shift**: a stiff, formal sentence comes up; say it the way you'd say it to someone close. Recorded, then one everyday version from the bank is shown.

The **Phrases** tab also has four 60-second games that pull from the bank (Finish it, Say it plainer, Feeling to phrase, Rapid swap), and the bank itself with search and feeling tags.

## The phrase bank

`phrases.js` holds about 285 phrases, each with a meaning, an example sentence, feeling tags, a plain formal version and where it comes from (AAVE, drag and ballroom, current slang, everyday). AAVE and slang meanings were checked against references read in full: Wikipedia's articles on African American Vernacular English, Drag Race terminology and 2020s slang, dictionary.com's AAVE guide, the ORAAL glossary, and Merriam-Webster's recent additions. Phrases whose meaning or use couldn't be confirmed are listed separately under "Check these" and kept out of the drills and games. X and TikTok comment sections need a sign-in, so they weren't used.

## How it works

- One `index.html`, no build step, no server code.
- Every drill records your voice with the browser's `MediaRecorder` and writes your words with the browser's speech recognition (Chrome on Android, Safari on iPhone). Each attempt is saved when its timer ends.
- Everything is kept on the device: attempts and repairs in `localStorage`, recordings in IndexedDB. Nothing is uploaded. Note that the browser's speech recognition may use the phone maker's own speech service to turn speech into text.
- **Log** tab, under *Your data*: choose how drills listen on this device, save a backup (with or without recordings) and restore one.
- Installable as an app (`manifest.webmanifest`, `sw.js` for offline use). On iPhone, add it to the Home Screen so Safari doesn't clear its data after a week away.

## Sync later

All changes already pass through `Sync.push(path, object)` and `Sync.remove(path)` in `index.html`, with stable paths (`d<YYYY-MM-DD>`, `lists/attempts/<id>`, `lists/repairs/<id>`). Account sync (for example Firebase) can be added there without touching the drills.

## Hosting

Any static host works. With GitHub Pages: Settings → Pages → Deploy from branch → `main` / root.
