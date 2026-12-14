# Starting your ARE study with ARE Academy

No programming needed. Each step says where to click.

## 1. How to open the app
- **Main app:** your private Claude artifact, *ARE Academy*. Open it from your list of artifacts in Claude on your computer, tablet or phone. Only you can open it, and your progress syncs between your devices while you are signed in to Claude.
- **Optional offline copy:** if you later enable GitHub Pages (see DEPLOYMENT.md), the app also runs at `https://lexiacobelli-li.github.io/are-academy/`. You can install it from the browser's menu ("Install app" or "Add to Home Screen") and study offline. That copy keeps its own progress; move progress between the two with a backup (step 8).

## 2. Setting up the AI tutor
- **In the Claude artifact:** open the tutor panel (the chat button). Allow the connection to Claude when asked, once. It uses your Claude plan, and no key is needed.
- **In the offline copy:** go to Settings → AI tutor, choose Gemini and paste a free key from Google AI Studio. Ollama, on your own computer, is the other option.
  - The key stays in the page only, so you enter it again each time you open the app.
  - Give the key a spending limit in your Google account.
- Everything else works without the tutor. The tutor marks what is verified, what is general knowledge and what is uncertain. Check anything it marks uncertain against the source.

## 3. Reference documents to get first
In this order; DOCUMENTS-NEEDED.md has the full list:
1. **2021 IBC**: Chapters 5, 6, 7 and 10 (free to read at codes.iccsafe.org). These help most with PPD and PDD.
2. **AIA A201–2017 and B101–2017**: you already have these in your Drive. They are needed for CE and PjM.
3. **NFPA 13** (free read-only after registering with NFPA) and the **2021 IPC** Chapter 29.

To ask the tutor about a passage, open Reference Library → My documents and add your own PDF. The app reads it only while the page is open, and sends a passage to the tutor only after you approve it.

## 4. Setting your study schedule
1. Open **Getting Started** and read section 11. It gives plans for 5, 10 or 15 hours a week, alongside full-time work.
2. Open **Study Planner**. Choose your study days, the minutes per session and your exam dates.
3. **Today's Plan** then always fits the minutes you chose, even after missed days. If your week changes, change it in the Planner; the plan adjusts.

## 5. Choosing your first division
- The Planner suggests this order: PcM → PjM → CE → PA → PPD → PDD. Practice and project management come first, and they share content with CE.
- You can drag the divisions into any order. Pick the one with your earliest exam date, or the one closest to your daily work.

## 6. Your first diagnostic
1. On **Home**, start the short diagnostic for your first division.
2. Answer honestly and mark your confidence ("Guessing", "Somewhat sure", "Very sure"). A confident wrong answer tells the app most about what to fix.
3. The report sorts the objectives into "Appears understood", "Needs learning" and "Not yet assessed". Nothing counts as mastered from a diagnostic.

## 7. Reading your readiness
Open **Progress**, then your division. Each objective moves through these levels:

| Level | What it means |
|---|---|
| Not started | No answers yet |
| Introduced | Fewer than four answers; too early to judge |
| Developing | Gaps, or only recall-level questions correct |
| Proficient | Applied questions right across sessions |
| Mastered | Proficient, and still right a week or more later |

The **readiness check** lists each factor with its evidence and what to do next, such as unseen-question accuracy, timed forms and case studies. Only first attempts count, so repeating questions you have memorized does not raise readiness. Book an exam when the check says you are ready, not by the percentage alone.

## 8. Backing up your progress
- Go to **Settings → Backup & data → Export backup**, once a week and before any update.
- Keep the file somewhere safe, such as your Google Drive.
- To restore, choose **Import backup** in the same place. It shows a comparison before replacing anything.
- Backups never contain AI keys or your documents.

## 9. How updates work
1. Claude prepares and tests a new version on the development branch.
2. You approve it.
3. Claude republishes the artifact (or the offline copy is published).

The next time you open the app it loads the new version, and the build ID at the bottom of Backup & data changes. Your progress stays. Still, export a backup before each update, as acceptance test A3 describes.

## 10. Reporting an error or a problem
- **A question or explanation looks wrong:** use the flag on that question, and add a note on what is wrong and, if you know it, the source and section.
- **Something doesn't work:** note the screen, what you clicked, what happened and the build ID. Send both kinds of report to Claude in this chat, or open an issue in the GitHub repository.
- Corrections are reviewed against sources and recorded in the QA documents. Your past answers on a corrected question no longer count as evidence.
