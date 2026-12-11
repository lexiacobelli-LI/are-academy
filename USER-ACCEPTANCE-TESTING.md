# ARE Academy: manual user acceptance test guide

For Lexy, the application owner. No technical knowledge is needed. Fill in the **Pass / Fail** and **Notes** columns yourself. Nothing here has been marked on your behalf. Automated tests used fictional students only; this guide is the first real-user test.

**Where to test:** the development preview, *ARE Academy — development preview* (https://claude.ai/artifact/5H6VoFGfcrTnbEMyW6Nb6F). It runs the release candidate build. Its saved data is separate from the live site at fragrant-dew-8189, so testing there cannot change your real study history.

**Before you start:** use a desktop browser for sections 1–7 and a phone for section 8. In section 7, export a backup *before* testing restore.

**How to report a problem:** write what you did, what you expected and what happened in the Notes column. A screenshot helps.

## 1. Initial experience

| ID | Do this | You should see | Pass / Fail | Notes |
|---|---|---|---|---|
| U-01 | Open the preview. | A dashboard with an optional "Set up your study" card. It says your answers are not evidence of what you know. | | |
| U-02 | In the card, tap two divisions, enter an exam date about 3 months out, 4 study days and 30 minutes. Choose **Save and start with a diagnostic**. | Today's Plan opens. Step 1 is a short diagnostic for the first division you picked. Each step shows a time, an **Outcome** line and buttons. | | |
| U-03 | Go back to Home. | The countdown to your exam date appears near the top. The setup card is gone. | | |
| U-04 | Open **Study Planner** in the sidebar. | Your divisions, date, days and minutes are filled in. You can change them. | | |
| U-05 | Start step 1 of Today's Plan and answer all the diagnostic questions, getting a few wrong on purpose. Finish. | A report titled "What the … diagnostic shows": a table by section, plus "Appears understood", "Needs learning", "Not yet assessed" and "Why these lessons". It says nothing goes above *Introduced*. | | |
| U-06 | Choose **Build today's plan from this**. | A new plan without a second diagnostic, starting with a lesson linked to something you missed. | | |

## 2. Learning experience

| ID | Do this | You should see | Pass / Fail | Notes |
|---|---|---|---|---|
| U-07 | Open **Divisions & Lessons** and open one lesson in each of the six divisions. | Each lesson opens with its objectives. Under the title is a line saying it hasn't been checked line by line against primary sources. | | |
| U-08 | In PcM *Firm Financial Health* (pcm-finance), find the diagram and the firm finance simulator. Change an input. | The diagram shows. The simulator's numbers update as you type. | | |
| U-09 | In a PDD enclosure lesson, use the detail viewer and switch control layers on and off. | The drawing changes and labels stay readable. | | |
| U-10 | In CE, open the payment application calculator and change the retainage. | The amounts recalculate. | | |
| U-11 | Do the knowledge check at the end of any lesson. | Feedback after each answer. The lesson is marked studied, but the objective level does not jump to Proficient. | | |
| U-12 | Open any topic page (for example *Break-even*). | Sections for lessons, examples and diagrams, and a **Try it: interactive tools** list. Each tool opens in its lesson. | | |

## 3. Assessment experience

| ID | Do this | You should see | Pass / Fail | Notes |
|---|---|---|---|---|
| U-13 | Start a practice set from a lesson or the Practice page. Answer one question wrong on purpose and mark yourself confident. | An explanation of why each option is right or wrong. A "Content status" line under it. A way to fix the misconception. | | |
| U-14 | Follow the fix link. | A page explaining the principle, with links to the lesson section and a tool, and a button to answer new questions. | | |
| U-15 | Answer the new questions. | They are different questions from the one you missed. | | |
| U-16 | Return to Home and Progress. | Lessons studied, accuracy, competency and retention are shown as separate measures, not one readiness percentage. | | |

## 4. Case-study experience

| ID | Do this | You should see | Pass / Fail | Notes |
|---|---|---|---|---|
| U-17 | Open **Case Studies** and pick one. | Project facts and a list of exhibits. | | |
| U-18 | Open at least three exhibits and zoom into a drawing. | Drawings stay sharp, and you can move around them. Text is readable. | | |
| U-19 | Answer the case questions and finish. | A score and feedback for each question. | | |

## 5. Examination experience

| ID | Do this | You should see | Pass / Fail | Notes |
|---|---|---|---|---|
| U-20 | Open **Practice Exams**. Read the Full-length practice exams section. | It says forms share some questions, and each division card shows how many. | | |
| U-21 | Start Form A of any division. Answer a few, flag one, go forward and back. | A testing screen with timer, calculator, whiteboard, flag and review screen. | | |
| U-22 | Try to open a lesson from the address bar, and try the AI Tutor button. | You are returned to the exam, and the tutor is unavailable. | | |
| U-23 | Refresh the browser. | Same question, same answers and flag, and the clock did not restart. | | |
| U-24 | From the review screen, take a break, resume, and look at the break button again. | Items you viewed before the break are locked. The button shows the break minutes left; when they run out, a further break keeps the exam clock running. | | |
| U-25 | Choose **End exam & score**. | A confirmation first, then one result. The report gives results by objective, notes on timing and a **Remediation plan** with practice buttons. | | |
| U-26 | Choose a **Practise this objective** button. | A short practice set, mostly questions you haven't seen. | | |

## 6. Tutor experience
In the preview (opened inside Claude), the tutor uses your Claude plan and asks once for permission. On the installed site it needs a free Gemini key or Ollama.

| ID | Do this | You should see | Pass / Fail | Notes |
|---|---|---|---|---|
| U-27 | Open the AI Tutor. In the preview, allow it when asked. On the installed site, save a Gemini key in Settings. | The tutor opens. If you saved a key, a message says it is kept only until you reload; it is never written to storage or backups. | | |
| U-28 | From a lesson, ask a question about that lesson. | An answer citing the lesson ([L1] style), with links to the lesson, a calculator or practice where relevant. | | |
| U-29 | Ask for a worked calculation (for example a break-even multiplier). | Steps shown. Uncertainty stated where data is missing. | | |
| U-30 | Ask for a flashcard. | A draft you can edit. Nothing is saved until you approve it. | | |
| U-31 | Start an exam and try the tutor. | Refused until the exam is submitted. | | |

## 7. Data experience

| ID | Do this | You should see | Pass / Fail | Notes |
|---|---|---|---|---|
| U-32 | Write a note in a lesson, bookmark it, and review some flashcards. | Note, bookmark and card progress are kept after a refresh. | | |
| U-33 | Open **Backup & data** and export a backup. | A file downloads. | | |
| U-34 | Answer a few more questions, then restore the backup you exported. | A preview comparing the backup with your current data, then a confirmation. After restoring, the extra answers are gone, everything in the backup is back, and a snapshot of the pre-restore state is offered. | | |
| U-35 | Try restoring a file that is not a backup (any text file). | A clear error, and your data is unchanged. | | |

## 8. Mobile experience (phone)

| ID | Do this | You should see | Pass / Fail | Notes |
|---|---|---|---|---|
| U-36 | Open the preview on your phone. Use the bottom bar to visit Home, Today, Learn and Practice. | No sideways scrolling, and buttons are easy to tap. | | |
| U-37 | Read a lesson and open its drawing. | Text is readable. The drawing scrolls or zooms within its frame. | | |
| U-38 | Answer three practice questions. | Options are easy to tap, and feedback shows. | | |
| U-39 | Open the Study Planner. | It is readable and the fields are usable. | | |

## Sign-off

| Item | Your answer |
|---|---|
| Tests run (of 39) | |
| Failures found | |
| Accept for release? (yes / no / yes with conditions) | |
| Date | |
