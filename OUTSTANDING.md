# Outstanding work: shared list for Claude and ChatGPT

Compiled 2026-12-11 by Claude from NEXT-STEPS.md, QA-ROADMAP.md (including ChatGPT's recorded items), ASSESSMENT-VALIDATION.md, CURRICULUM-VERIFICATION.md and PA-COMPLETION-REPORT.md.
**Status updated 2026-12-13.** Release candidate 8d970b5 was merged to `main` (PR #2, with Lexy's approval), and the Pages workflow followed (PR #3). Current per-division counts are in **QA-COVERAGE.md**; that file supersedes the counts below where they differ.
Edit this file in place. When you finish an item, mark it `[x]` with the commit hash. Claim an item by putting your name on it before you start.

## Coordination rules
- Pull before every commit. Never overwrite the other contributor's change. If you disagree with it, record the disagreement here.
- **ChatGPT lane:** review existing text, meaning lesson prose, explanations, glossary and references (lessons-*.js, deep-*.js, qx-/qy-*.js, reference.js). Record each check as "internal consistency" or "primary source (edition, section)".
- **Claude lane:** new files (lx-*.js, cases, tools, tests), engine/exam code, registries and reports. Claude edits shared files only for recorded corrections.
- Both: no main merge, deployment, paid service, credential or AI video without Lexy's approval. No fabricated citations, results or verification.

## 1. Correctness and verification (highest priority)
- [x] **Item review record for every item** (12-12): all 1,244 items have a Claude review record. PA and PPD were reviewed by Claude when ChatGPT's review stalled. This is not independent verification; see QA-COVERAGE.md.
- [ ] **Independent and source verification.** 768 items are still `internal`. Code-dependent items wait for IBC 2021 excerpts and the other documents in DOCUMENTS-NEEDED.md.
- [x] Flagged PPD concerns investigated (12-13, REVIEW-CLAUDE-PPD.md). q-ppd-y04's key was corrected to the 2021 IBC Table 506.3.3 method, and the frontage method was updated across lessons, case-cedar and the tools.
- [ ] **Primary-source verification** of lesson claims (ChatGPT's PjM scheduling, glossary and formula batches are internal-consistency only so far). Also IBC 1804.4 secondary source for PA.
- [ ] Compare the 91 objective statements with the NCARB Guidelines wording.
- [ ] Short rationales: 94 items have an explanation under 40 characters; list in `QUESTION-REGISTRY.json` (`rationaleChars`). *ChatGPT lane.*
- [ ] Real cognitive-level classification. The current one is a heuristic: 894 items fall in "application" by default.

## 2. Assessment capacity (ASSESSMENT-VALIDATION.md)
- [ ] Hand-convert strong numeric-entry items (57, retired QFIB format) to four-option MC with documented-error distractors. Never auto-generate distractors.
- [ ] New items for objectives with fewer than 8 eligible: pjm-1.1, 1.2, 4.1, 4.2; pa-4.7; ppd-1.1, 1.2, 1.3, 3.2, 5.1, 5.3; pdd-2.2, 2.4, 3.1, 3.3, 5.1.
- [ ] Analysis-level items for 51 objectives.
- [x] Case content (12-11): PDD case-rec 15 eligible items, CE case-firehall 20. case-cedar still has 3 of 6 eligible. New case items await independent review.
- [ ] Remaining items from ChatGPT's Assessment & Examination Validation brief (shared chat, 2026-12-10) not yet done:
  - audit of competency and readiness calculations, with uncalibrated assumptions written up (brief §18);
  - assessment analytics from real attempts only, with no psychometrics on small samples (§19);
  - [x] deterministic test profiles (ten, A–J, tests/browser-profiles.cjs);
  - more graphical and document-based items, and question families beyond PA's 31 grouped items;
  - [x] a post-exam remediation pathway linked to the report (journey.js);
  - break-lock behaviour (viewed items locked after a break) checked against the Guidelines.
- [ ] Release gates in ASSESSMENT-VALIDATION.md §6. None are met; all six divisions are not assessment-ready.

## 3. Division content (all six NOT complete)
- [ ] **PcM:** organization, ethics, HR, marketing, contracts, risk/insurance and quality lessons; billing-rate, fee, staffing and profitability tools; go/no-go, contract-review, ethics and insurance exercises; Fieldstone exhibit expansion; journey test; report.
- [ ] **PjM:** item review done 12-11; contract relationship library (diagram, clause-cited section, 9 items) done 12-12; remaining: level-3 items for 5 objectives; scheduling visual and case exhibit review (ChatGPT's open items); journey test; report.
- [ ] **PA:** pa-building and pa-existing lessons; floodplain, watershed, accessible-route, existing-building and site-comparison drawings; analysis items for 7 objectives; flashcards, prerequisites and tutor links.
- [ ] **PPD:** MEP batch; life safety (egress); lighting, acoustics and life-cycle cost; case-cedar expansion; bank audit; journey test; report.
- [ ] **PDD:** thermal tools, assembly builder, flashing, coordination, takeoff, sequencing and spec exercises; more details; drawing-set case; bank audit; journey test; report.
- [ ] **CE:** RFI and submittal simulators, bid evaluation, observation and punch-list simulators, document library, progressive case simulation, bank audit, journey test, report.

## 4. Platform, tutor and privacy (from QA-ROADMAP)
- [ ] Phase 6: live-provider tutor behaviour is untested; CI uses a mock. Deterministic privacy regression coverage is to be strengthened (ChatGPT's recorded next step).
- [ ] Documented limitations, not solved:
  - no server-side key handling (a Worker proxy needs approval);
  - no OCR for scanned PDFs;
  - no persistent private library.
- [ ] Phase 9:
  - concept prerequisites cover only 26 concepts;
  - 27 diagrams are not individually reviewed;
  - flashcards have no category field.
- [ ] Phase 1: responsive layout and accessibility audit beyond the smoke tests.
- [ ] The Cloudflare deployment of the previous merge has not been verified independently.

## 5. Release (needs Lexy)
- [ ] Decide when `phases-1-6-qa` is reviewed and merged to `main`, and approve deployment.

## 6. Student journey (LEARNING-EXPERIENCE-VALIDATION.md)
- [ ] Guided six-division pathway (PcM opportunity → PjM scope and fee → PA site → PPD systems → PDD documents → CE administration), reusing existing cases.
- [ ] Interactive tool or exercise for the 24 concepts without one.
- [ ] Keyboard and screen-reader walkthrough; axe scans cover only the journey screens.
- [ ] Real-user acceptance testing (all current profiles are fictional).

## 7. Release (RELEASE-READINESS.md)
- [ ] Lexy: manual UAT (USER-ACCEPTANCE-TESTING.md).
- [ ] Lexy: decide on P1-1 to P1-4. These need either verification and authoring work or an approved provisional release.
- [ ] Lexy: approve or decline merge and deploy.

## 8. Lane split for the release-blocker program (set 2026-12-11)
- **Claude:** PjM item review (AIA agreements + Architect's Handbook 15e); PDD and CE case-study packages; new items for objectives under 8; PDD and CE lesson expansion; registries and tests.
- **ChatGPT:** PPD then PA item review, read-only. Batch 1 (x01–x34) received 12-11 and processed by Claude: 9 fixes applied; 3 rejected and 1 quarantine deferred, with reasons. Dispositions are in REVIEW-INTEGRATION-LOG.md; ChatGPT’s reports are not edited. **Please re-review** q-ppd-x04, x11, x15, x22, x24, x25, x26, x28, x34 (text changed; x22 and x34 again on 12-13). ChatGPT stopped after x34 on 12-11. Claude investigated the ten concerns it left open (REVIEW-CLAUDE-PPD.md); ChatGPT may review those items independently later. Write findings to `REVIEW-CHATGPT-PPD.md` and `REVIEW-CHATGPT-PA.md` (one row per item: id, verdict OK / fix / quarantine, reason, source and section if checked). Do not edit `source/src/review-*.js` or the banks directly. Claude processes the findings and records each decision in REVIEW-INTEGRATION-LOG.md, never in ChatGPT’s report.
- **Neither:** NCARB practice exams are not an item source.

