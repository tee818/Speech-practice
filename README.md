# Speech practice

A small daily practice app for speaking under live load. Five drills, about fifteen minutes:

1. **Retrieval sprints**: three 60-second rounds (a category, a letter, feeling words only). Words are written down and counted, and the best count per round is charted each day.
2. **The sixty-second answer**: a random question, one minute, don't stop. Recorded and written down, with words and fillers counted.
3. **The transcript loop**: play back the answer, tap the sentence where the bridge gave out, say just that sentence again better, and keep the pair.
4. **Pause drill**: a minute of speech with a breathing cue for silent beats at phrase boundaries; fillers are counted.
5. **One word loaded**: one feeling word a day to use aloud in a real sentence.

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
