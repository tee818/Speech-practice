# Speech practice

A small daily practice app for speaking under live load. Seven drills, about twenty minutes:

1. **Retrieval sprints**: three 60-second rounds (a category, a letter, feeling words only). Words are written down and counted, and the best count per round is charted each day.
2. **The sixty-second answer**: a random question, one minute, don't stop. Recorded and written down, with words and fillers counted.
3. **The transcript loop**: play back the answer, tap the sentence where the bridge gave out, say just that sentence again better, and keep the pair.
4. **Pause drill**: a minute of speech with a breathing cue for silent beats at phrase boundaries; fillers are counted.
5. **One word loaded**: one feeling word a day to use aloud in a real sentence.
6. **Line loaded**: one line a day from the library, said aloud and then answered or used in three of your own sentences, recorded.
7. **Say it hotter**: a flat sentence, said with heat in thirty seconds; then the library shows lines that carry the same feeling.

The **Gestalts** tab (the living library) also has four 60-second games that pull from the library (Finish the line, Say it hotter, Feeling to line, Rapid heat), and the library itself with shelves, feeling tags, search, and a form to add your own lines.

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

## The Book

A tab of its own. Every line in the library is sorted into the moments you'd reach for it (when someone crosses you, when you're in love, when you're hurting, when you're rising back up, and eleven more), with a plain sentence on what each line means and, for living phrases, when you'd say it. Your own lines join the moments that match their feelings. The meanings live in `book.js`, keyed by the same line ids as `phrases.js`; new lines get their entry added at the end.

## Add yours, and Hear it
The **Add yours** tab (inside Gestalts) is where your own lines go: pick Gestalt, Phrase, Insult or Quote, type the line or tap **Say it** and talk it in, add what it means if you like, and save. **Hear it** reads a line aloud with the voices already on your phone (free, no account); choose the voice and speed under "The reading voice". Every line in Gestalts, the Book and today's line has its own Hear it button. Your lines can be changed or removed from the Yours list, and they go into backups like everything else.

## Your mentor, pictures and Say it everywhere

- **Gestalts → Your mentor:** someone to talk lines through with. Witty, with real emotional depth, there for comparisons, turns of phrase and what a line stirs in you. Every line in Gestalts, the Book and today's line has a **Talk about it** button that brings it into the chat. Conversations save on this phone; New conversation starts fresh, and the list keeps the earlier ones.
- **Pictures:** tap **Add a picture** in the mentor chat (a page, a screenshot, a note). It's shrunk on the phone and sent with your words, so the mentor can read it. GPT-4o is the starting model because it can see pictures.
- **Say it:** a microphone on every box you type in, including searches. Tap it, talk, tap again to stop.
- **Connecting the AI:** the same way as Hold the Line and Bloodink. Open **Connect your AI** at the bottom of the mentor page, paste your OpenRouter key (or set up Azure, Featherless or Tinker) and press Save and test. If you already saved a key in Hold the Line in the same browser, this app uses it. Keys stay on the phone only: they aren't in this code and they don't go into backups. Each reply is billed by the provider you picked.

`ai.js` holds the AI connection.

## Home page: catch a line, and the art

- The home page opens with your domme and today's line in a speech bubble. Tap the bubble to open the line.
- Catch a line: type it, say it or paste it into the big box, pick Gestalt, Phrase, Insult or Quote, add what it means if you like, and tap Keep it. A pasted list keeps each line on its own. Lines already in Gestalts aren't doubled.
- Copy buttons sit on today's line, every list in Gestalts and the Book, your own lines and the mentor's replies. If the phone blocks the quick copy, the app falls back to the older way, and you can always hold the words to select them.
- The mentor is a black cat in round glasses. All the art is drawn for this app, in art/.

## When Say it doesn't write your words

- Your words now land in the box while you talk, and if the browser fails, the app tells you why and keeps the message on screen instead of clearing it.
- If the browser's own speech service doesn't answer (some phones, home-screen apps and browsers like Brave never do), and your OpenRouter key is in Connect your AI, the app records you and writes your words with OpenRouter's speech-to-text. OpenRouter bills a small amount per minute of talk. After the first time, that phone uses your key straight away. "Try the browser's own again" in Connect your AI switches back.
- The drills do the same: if a drill ends with your recording but no words, your key writes them in.
- You can turn this off with the box in Connect your AI. Your keyboard's microphone key always works too.

## Feeling words, and your lines in the games

- Gestalts has a Feeling words tab: 225 feelings in 16 families, each with what it means, running from soft to strong. Search, Hear it, Copy.
- The games now show lines from your Gestalts right on the card, your own lines first. Feeling to line uses the feeling words with their meanings.

## Lee and Vuong, and the daily widget

- Gestalts has a Lee and Vuong tab: poems and interviews by Li-Young Lee and Ocean Vuong that are free to read on pages with the right to share them. Their poems are in copyright, so no lines from the poems are copied into the app. What they said aloud in interviews is in the library (`phrases.js`, at the end), a few short quotes from any one interview, each with where it was said. **Read it** opens the page; **Add a line from it** opens Add yours with the poet and title filled in. The list lives in `poets.js`; new finds go at the end of a poet's list.
- **Send to my widget**, on each line in Yours, hands the line to the phone's share sheet so it can go to the Daily Epigraph widget. The widget reads the deep lines in `phrases.js` from the live site, so keep that file's name and format.
