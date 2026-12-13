# Personal acceptance checklist

About 60–90 minutes in total. Use the development preview, or a local build (`python3 source/build.py`, then open `source/are-academy.html`). Tick each item; note anything that fails, with the screen and what you did.

## 1. First day (15 min)
- [ ] Open **Getting Started** in the sidebar and read sections 1 and 11.
- [ ] In the **Study Planner**, set your days per week, minutes per day and any booked exam dates.
- [ ] On the dashboard, check the **Your study path** panel: the order and focus division make sense, and ↑/↓ reorders it.
- [ ] From the guide, start the **diagnostic** for your first division and answer it honestly, marking confidence.
- [ ] Open that division's **readiness** page. The exam readiness check shows "Building knowledge", and the objective states reflect the diagnostic.

## 2. A normal study session (20 min)
- [ ] Open **Today's Plan**. Each step shows the time it takes and why it is there.
- [ ] Do one lesson section. Try a worked example before reading its steps; use one interactive tool.
- [ ] Answer that section's questions. For a wrong answer, read every option's explanation, then follow the link back to the lesson.
- [ ] Open **Flashcards** and review the cards due.
- [ ] Return to the dashboard. Recommendations and the path panel have updated.

## 3. Tutor and references (15 min; needs your own AI provider key)
This is the one part the automated tests cannot cover, because they use a simulated provider.
- [ ] In **Settings**, add your provider key.
- [ ] In a lesson, ask the tutor for "Explain simply" and then "Step-by-step" on a calculation.
- [ ] After answering a question, use "Why are the others wrong?" and check that it uses your choice.
- [ ] Add a PDF you own in the **Reference Library**, choose an excerpt, approve sending it, and check that the answer names the document and page you chose.
- [ ] Remove the document. It and its prepared excerpts disappear.
- [ ] Ask "Why is this recommended?" on a readiness page. The answer refers to the readiness factors, not a pass probability.

## 4. Practice exams and cases (20 min, or a full sitting later)
- [ ] Start a timed form. Check that the timer, question flagging, the form-overlap note on the Practice Exams page and the end-of-exam summary with remediation all work.
- [ ] Open an exam-format **case study** on a tablet-sized window. Exhibits are readable, and each question names the exhibits it uses.
- [ ] Open a comprehensive project exercise. It is listed separately from the exam-format cases.

## 5. Safety of your progress (5 min)
- [ ] In **Backup & data**, export a backup and keep the file.
- [ ] Close and reopen the browser. Your progress is still there.
- [ ] Optional: import the backup into another browser or device and confirm your progress appears.
- [ ] Optional: install the app, go offline, and confirm lessons and questions still open.

## 6. Decide
- [ ] If sections 1, 2 and 5 work, **start studying**. Problems in sections 3 and 4 do not block daily study.
- [ ] Note any defects for the next session.

## Before you approve deployment (merging into main)
1. Complete this checklist and record any defects. Significant defects get fixed on `phases-1-6-qa` first.
2. Confirm the CI run on the final `phases-1-6-qa` commit is green.
3. Decide where the app should be hosted (for example GitHub Pages, or keeping the private Claude preview). The repository has no deploy workflow, so this needs your decision.
4. Approve a pull request from `phases-1-6-qa` into `main`. Nothing will be merged or deployed without that approval.
