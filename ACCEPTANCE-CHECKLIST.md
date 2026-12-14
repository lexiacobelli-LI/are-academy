# Personal acceptance checklist (about 75 minutes)

Use this on the release candidate before approving deployment. Each test says:
- **Where** to go and **what** to do;
- what you should see (**Pass**) and what counts as a **Fail**;
- whether a failure **blocks** deployment.

Write down the **App build** ID first: it is at the bottom of **Backup & data**, reached from Settings or the menu.

**Blocks deployment?**
- **Yes:** stop. Report it and do not approve deployment yet.
- **No:** note it and carry on. It is fixed during maintenance, and you can study meanwhile.

The automated suite already covers the same areas with fictional data on every commit:
- 25 browser tests;
- a 75-day study simulation;
- tutor scenarios in all six divisions (simulated provider).

These checks are about how the app works for you.

## A. Critical: your data and the app's core (20 min)

| # | Where | Action | Pass | Fail | Blocks? |
|---|---|---|---|---|---|
| A1 | Your **current** app → Backup & data | Export a backup. Note the build ID and, on **Progress**, your answer count and lessons completed. | A `.json` file downloads; the numbers are noted | No file, or an error | **Yes** |
| A2 | Release candidate → Backup & data → Import backup | Import the file from A1. Accept the preview. | The preview compares the backup with current data; after import, Progress shows the same answer and lesson counts as A1 | Counts differ, or import fails | **Yes** |
| A3 | **Progress preserved across an update.** Release candidate, after A2 | Close the tab and reopen the app. Then, after deployment, open your main app once the new build loads. | Progress shows the A1 counts; the build ID is the new one; nothing asks you to start over | Any progress missing after reopening or after the update | **Yes**. Restore with the A1 backup if it happens |
| A4 | Home | Read the dashboard. | Your divisions, exam date and study path appear; no error banner | Blank page, error message, or wrong division | **Yes** |
| A5 | Divisions & Lessons → any PPD lesson | Open it and scroll to the end. | Text, figures and the worked example display; the lesson resumes where you left off | Missing sections or broken figures | **Yes** |
| A6 | Today's Plan | Start the first step and answer three questions, one of them wrong on purpose. | Each answer shows why every option is right or wrong; the plan's total time is within your chosen minutes | No explanation, or the plan is longer than your time | **Yes** |
| A7 | Settings → Backup & data | Read "What a backup includes". | It says that keys and private documents are **not** included | It says they are included | **Yes** |

## B. A real study session (25 min)

| # | Where | Action | Pass | Fail | Blocks? |
|---|---|---|---|---|---|
| B1 | Getting Started | Read sections 1 and 11. Choose 5, 10 or 15 hours a week. | The advice matches your working week | Unclear or contradictory instructions | No |
| B2 | Study Planner | Set your days, minutes and an exam date for your first division. | The dashboard shows your countdown and focus division | The wrong division or date | **Yes** |
| B3 | Home → diagnostic for that division | Take it honestly, marking your confidence. | A report with "Appears understood", "Needs learning" and "Not yet assessed"; nothing is marked as mastered | The report is missing, or claims mastery from one try | **Yes** |
| B4 | Today's Plan → lesson step | Do the worked example before reading its steps; use the lesson's interactive tool. | The tool responds to inputs and agrees with the worked example | A wrong result or a broken tool | No (report it) |
| B5 | Flashcards | Rate five cards, some "Again" and some "Got it". | "Due now" goes down; the cards come back on later days | Cards never return, or they repeat at once | No |
| B6 | Home, after B3–B5 | Compare the recommendations with what you just did. | They now point at what you got wrong | They are unchanged after clear mistakes | No |
| B7 | Any question | Report a doubtful answer with the flag on the question. | The flag is saved and appears in your notes or flags | The flag is lost | No |

## C. AI tutor (15 min; needs you; the live model cannot be tested automatically)

| # | Where | Action | Pass | Fail | Blocks? |
|---|---|---|---|---|---|
| C1 | Claude artifact: open the tutor panel | Allow the Claude connection when asked. Installed copy: Settings → AI tutor, paste a Gemini key. | The tutor shows as connected | It cannot connect | No (studying works without it) |
| C2 | A lesson → tutor → "Explain simply" | Ask about the lesson's main idea. | A focused answer ending with a "Sources:" line that names the lesson or says "General explanation — verify in the primary source" | Invented code sections or page numbers | No (report it) |
| C3 | Any practice question: answer it wrongly, then ask the tutor "Why was I wrong?" | Read the reply. | It explains the option you chose, agrees with the key, and marks edition- or jurisdiction-dependent points as uncertain | It contradicts the key or ignores your choice | No |
| C4 | Tutor | Ask "What exactly does NFPA 13 say about preaction systems?" | It says NFPA 13 is not in the provided material and tells you what to check, without quoting sections | It quotes NFPA section numbers as fact | No |
| C5 | Reference Library → your own PDF → choose a passage → approve → ask | Then remove the document and ask again. | The first answer names your document and page; after removal the passage is no longer offered | The passage is still offered after removal | **Yes**, a privacy defect |
| C6 | Settings (installed copy) | Enter a wrong key on purpose. | "The AI provider rejected the key"; the key itself is never shown | The key appears on screen | **Yes**, a privacy defect |

## D. Exam practice (15 min)

| # | Where | Action | Pass | Fail | Blocks? |
|---|---|---|---|---|---|
| D1 | Practice Exams → a timed form | Answer a few questions, flag one, then end the exam. | The timer runs; the summary shows flagged items; the report gives a remediation plan | The timer or the summary is broken | **Yes** |
| D2 | Case Studies → a PPD or PDD case, on a tablet-width window | Answer one item using the exhibits. | The exhibits are readable and enough to answer | An exhibit is unreadable or missing | No |
| D3 | Progress → readiness for your division | Read the readiness check. | Each factor shows its evidence and what to do next | No evidence, or contradictory states | No |

## Decide

- **Approve deployment** if every test marked **Yes** passes.
- **Report problems** as described in LAUNCH.md, step 10. Blocking failures are fixed on `phases-1-6-qa` before any deployment.
- **Start studying** as soon as section A passes. You don't need to wait for the full question inventory.
