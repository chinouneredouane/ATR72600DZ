# ATR 72-600 STATION

Offline study app for the ATR 72-600 type rating. No password, nothing to unlock.

**Open the app:** https://chinouneredouane.github.io/ATR72600DZ/

- **Course**: 19 summarized chapters, each with its own diagram, 129 check questions, and a final exam of 40 random questions (pass mark 75 %).
- **Failures**: 67 cards. Each one gives what the failure means, what you do and what it costs you, with a *Test me* mode.
- **Memory drills**: 20 drills, *Recall* and *Put in order*.
- **Revision sheet**: every key point on one page, printable.

Everything is written in our own words and every diagram is drawn for this course. The app contains no manual pages and no copied checklists. On the aircraft, always use the current approved AFM, FCOM, QRH, MEL and company manuals.

## First use
1. Open the link, then **Save offline** and wait for **Offline ready**.
2. iPhone or iPad (Safari): Share, then Add to Home Screen. Android (Chrome): menu, then Install app.

On a PC without internet, open `index.html` from this folder with Chrome or Edge.

## Edit the content
- Chapters: one file per chapter in `data/`. In a question, `a` is the position of the right answer, starting at 0.
- Failure cards: `data/failures.js`. Memory drills: `data/memory.js`. Diagrams: `diagrams.js`.
- After any change, increase `VERSION` in `sw.js` so installed copies update.

For training only. Not for operational use.
