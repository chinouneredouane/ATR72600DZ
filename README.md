# ATR 72-600 STATION

Offline study app for the ATR 72-600 type rating. No password, nothing to unlock.

**Open the app:** https://chinouneredouane.github.io/ATR72600DZ/

- **Course**: 22 summarized chapters with 42 original schematics, 169 check questions, and a final exam of 40 random questions (pass mark 75 %). New in v6: system descriptions from the FCOM, and chapters on the MEL, weight and balance, and flying technique (FCTM).
- **Failures**: 67 cards. Each one gives what the failure means, what you do and what it costs you, with a *Test me* mode.
- **FCTM guide**: the Flight Crew Training Manual (September 2025) summarized in 42 topics, from crew method to emergency handling, with 10 schematics. Where it differs from the company SOP, the SOP applies.
- **MEL guide**: all 385 items and sub-items of MEL rev 17.0. Each item is a tick-list for the pilot: tech log, every dispatch condition, placard, maintenance (M) steps and crew (O) procedure steps. When everything is ticked the card shows **GO**. Also: summaries for 84 key items, the alerts-at-the-gate list, and a dispatch practice drill.
- **Memory drills**: 20 drills, *Recall* and *Put in order*.
- **Loading trainer**: practise the weight chain and the CG in % MAC.
- **Revision sheet**: every key point on one page, printable.

Written from: FCOM and AFM rev 82 (June 2026), QRH rev 82, FCTM September 2025, MEL rev 17.0, WBM rev 14, SOP edition 03 and CCOM rev 7.1.

Everything is written in our own words and every diagram is drawn for this course. The app contains no manual pages and no copied checklists. On the aircraft, always use the current approved AFM, FCOM, QRH, MEL and company manuals.

## First use
1. Open the link, then **Save offline** and wait for **Offline ready**.
2. iPhone or iPad (Safari): Share, then Add to Home Screen. Android (Chrome): menu, then Install app.

On a PC without internet, open `index.html` from this folder with Chrome or Edge.

## Edit the content
- Chapters: one file per chapter in `data/`. In a question, `a` is the position of the right answer, starting at 0.
- Failure cards: `data/failures.js`. Memory drills: `data/memory.js`. Diagrams: `diagrams.js` and `diagrams2.js`. FCOM system sections: `data/fcom.js`. FCTM guide: `data/fctm.js` and `diagrams3.js`. MEL guide: `data/mel.js`.
- After any change, increase `VERSION` in `sw.js` so installed copies update.

For training only. Not for operational use.
