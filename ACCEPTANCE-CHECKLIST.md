# Personal acceptance checklist (about 60–90 minutes)

## Already covered by automated tests (you do not need to repeat these)

Each item below is run by the browser test suite on every commit:
- Navigation to every screen, and layouts at desktop, tablet (820 px) and mobile (390 px).
- New-learner setup, the study path, reordering, exam dates, the weekly time split, and carry-over between divisions.
- Lessons, concept pages and interactive tools in every division; question keys recomputed for calculation items.
- Practice questions, remediation, flashcards and spaced review; readiness states and the readiness check, including that memorized retakes do not raise readiness.
- Timed forms (format, timing, overlap reporting, one exam tab at a time); exam-format cases (one or two resources, exhibit references).
- The tutor's context and modes, using a simulated provider; private-excerpt authorization; stale excerpts after a document is removed; provider error messages; the key never stored.
- Reference upload and removal; saving, older saves migrating, backup export and import; offline use and update notices.

## What only you can check

Use the development preview, or the built `pwa/` folder served locally.

### 1. Start (15 min)
- [ ] Open **Getting Started** and read sections 1 and 11. Pick 5, 10 or 15 hours a week.
- [ ] In the **Study Planner**, set days, minutes and any exam date. Check that the dashboard's **Your study path** names the focus division you expect.
- [ ] Take that division's **diagnostic** honestly, marking confidence. Its **readiness** page should look right to you.

### 2. One real study session (25 min)
- [ ] Follow **Today's Plan** step by step. Does each step's reason make sense?
- [ ] In the lesson: try a worked example before reading its steps; use one interactive tool. Is anything unclear or wrong? Note it.
- [ ] Answer the questions. For one you get wrong, read every option's explanation and the linked lesson section.
- [ ] Afterwards, check that the dashboard's recommendations changed in a way that fits what you just did.

### 3. Tutor with your own key (15 min; the only part automation cannot test)
1. In **Settings → AI tutor**, choose your provider and paste your key. It is kept only for this browser session.
2. In a lesson, open the tutor and ask "Explain simply", then "Step-by-step" on a calculation.
3. After answering a question, use "Why are the others wrong?". The reply should match your choice.
4. In the **Reference Library**, add a PDF you own, choose a passage, approve sending it, and ask about it. The reply should name that document and page, and not invent sections or page numbers.
5. Remove the document, then ask again: the excerpt is no longer offered.
6. To see the error message, deliberately enter a wrong key. You should see "The AI provider rejected the key" and never the key itself.

Note the provider, the model and anything that seemed wrong.

### 4. Practice exam and case (15 min, or a full sitting later)
- [ ] Start a timed form. The timer, question flagging and the end-of-exam summary with remediation should work. The Practice Exams page shows any overlap between forms.
- [ ] Open an exam-format case on a tablet-sized window. The exhibits should be readable and enough to answer.

### 5. Your progress (5 min)
- [ ] **Backup & data:** export a backup and note the **App build** ID at the bottom.
- [ ] Close and reopen the browser; your progress should remain.

## Decide
- [ ] If sections 1, 2 and 5 pass: **start studying.** Problems in sections 3 and 4 do not block daily study.
- [ ] Report any defects (screen, what you did, what happened). They are fixed on `phases-1-6-qa` before deployment.
- [ ] To deploy, give explicit approval; `DEPLOYMENT.md` lists the steps and how to roll back.
