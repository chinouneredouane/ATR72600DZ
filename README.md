# ATR 72-600 STATION

Offline study app for the ATR 72-600 type rating.

**Open the app:** https://chinouneredouane.github.io/ATR72600DZ/

- **Course**: 19 chapters, 129 questions, final exam of 40 random questions (pass mark 75 %).
- **QRH**: all emergency and abnormal checklists, tickable, filtered by aircraft (MSN 1223, 1258, 1266).
- **Memory items**: 20 drills, *Recall* and *Put in order*.
- **Normal checklists**, **system tests**, **cockpit panels**.
- **Manuals**: AFM, QRH, SOP and CCOM, searchable.

## First use
1. Open the link. Go to **Unlock manuals** and enter the crew password (once per device).
2. Open **Save offline** and wait for **Offline ready**.
3. iPhone or iPad (Safari): Share, then Add to Home Screen. Android (Chrome): menu, then Install app.

On a PC without internet, open `index.html` from this folder with Chrome or Edge and choose `pack.enc` when unlocking.

The manuals are stored encrypted in `pack.enc`. Share the crew password privately, never in this repository.

## Edit a chapter
One file per chapter in `data/`. In a question, `a` is the position of the right answer, starting at 0. After any change, increase `VERSION` in `sw.js`.

For training only. Not for operational use. The current approved AFM, FCOM, QRH, MEL and company manuals always take precedence.
