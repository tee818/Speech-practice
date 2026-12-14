# Speech practice

A small daily practice app for speaking under live load. Seven drills, about twenty minutes:

1. **Retrieval sprints**: three 60-second rounds (a category, a letter, feeling words only). Words are written down and counted, and the best count per round is charted each day.
2. **The sixty-second answer**: a random question, one minute, don't stop. Recorded and written down, with words and fillers counted.
3. **The transcript loop**: play back the answer, tap the sentence where the bridge gave out, say just that sentence again better, and keep the pair.
4. **Pause drill**: a minute of speech with a breathing cue for silent beats at phrase boundaries; fillers are counted.
5. **One word loaded**: one feeling word a day to use aloud in a real sentence.
6. **Line loaded**: one line a day from the library, said aloud and then answered or used in three of your own sentences, recorded.
7. **Register shift**: a stiff, formal sentence comes up; say it the way you'd say it to someone close. Recorded, then one everyday version from the bank is shown.

7. **Say it hotter**: a flat sentence, said with heat in thirty seconds; then the library shows lines that carry the same feeling.

The **Library** tab also has four 60-second games that pull from the library (Finish the line, Say it hotter, Feeling to line, Rapid heat), and the library itself with shelves, feeling tags, search, and a form to add your own lines.

## The living library

`phrases.js` holds the seed library: one entry per line, `line | who | shelf | feelings | when you'd say it`. Shelf `L` is a living phrase (how people really talk), `D` is a deep line (poems, novels, letters). Each entry's id is made from its text, so new finds go at the end of the list and nothing saved is disturbed.

Lines added in the app are kept on the phone with everything else, and go into backups. "Not for me" hides a seed line without deleting it; "Bring them back" undoes that.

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
