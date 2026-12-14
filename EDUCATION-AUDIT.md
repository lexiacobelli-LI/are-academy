# Educational experience audit

Done 2026-12-13 from the perspective of an architecture graduate working full time and preparing for all six divisions. The counts were measured in the built app: each lesson was rendered in a browser, and questions were counted from the bank. The judgments are Claude's.

## What each division offers

| Division | Lessons (reading min) | Figures in lessons | Worked examples | Lessons with an interactive tool | Lessons with misconceptions and traps | Calculation items | Document- and drawing-based items | Exam-format cases |
|---|---|---|---|---|---|---|---|---|
| PcM | 6 (265) | 8 | 13 | 4 of 6 | 6 of 6 | 22 | 11 | 5 |
| PjM | 6 (220) | 12 | 11 | 4 of 6 | 6 of 6 | 14 | 22 | 5 |
| PA | 6 (265) | 15 | 14 | 5 of 6 | 6 of 6 | 38 | 26 | 4 |
| PPD | 7 (345) | 20 | 16 | 5 of 7 | 7 of 7 | 44 | 19 | 5 |
| PDD | 7 (295) | 14 | 17 | 4 of 7 | 7 of 7 | 37 | 28 | 9 |
| CE | 6 (245) | 9 | 10 | 3 of 6 | 6 of 6 | 13 | 21 | 8 |

Every division also has:
- **Retention:** spaced review of questions and flashcards, and concept retention checks. The 75-day simulation confirmed that missed items return the next day and that reviews are scheduled after an absence.
- **Exam confidence:** timed forms, a readiness check that counts first attempts only, and a remediation plan after each form.

## Judgment by need

Ratings: **Good** = adequate for self-study now. **Adequate** = works, with a named gap.

| Need | PcM | PjM | PA | PPD | PDD | CE |
|---|---|---|---|---|---|---|
| Learning unfamiliar material | Good | Good | Good | Good | Good | Good |
| Understanding principles | Good | Good | Good | Good | Good | Good |
| Applying to realistic situations | Good | Good | Good | Good | Good | Good |
| Calculations | Good | Good | Good | Good | Good | Adequate (13 items, mostly payment and schedule) |
| Interpreting drawings and documents | Adequate (11 document items) | Good | Good | Good | Good | Adequate (documents only in the case package; no stand-alone drawing items) |
| Identifying misconceptions | Good | Good | Good | Good | Good | Good |
| Retention | Good | Good | Good | Good | Good | Good |
| Exam confidence | Adequate | Adequate | Adequate | Adequate | Adequate | Adequate |

**Why exam confidence is "Adequate" everywhere.** No division yet reaches its family-independent question target; the total gap is 432. Most items are reviewed but not source-verified. Repeated timed forms will therefore start to share items sooner than a full bank would allow. The Practice Exams page reports that overlap.

## Corrected this sprint
- **Daily plan length.** After missed days, the plan could exceed the time you chose: 53 minutes against a 45-minute setting. A misconception step was being added after the time fit. Every plan is now fitted last, and the month simulation checks this.
- **Wrong frontage method.** The 2021 IBC frontage method is now taught with its table in the PPD lesson. It was previously taught with the pre-2021 equation (earlier commit f1ed2c6).
- **Tutor grounding.** The tutor now receives each question's verification record. It is told to label statements as verified, general knowledge or uncertain.
- **New PPD and PDD items.** Twenty items were added for the weakest-covered objectives: PPD project integration and structure, and PDD sizing, detailing, coordination, site documentation and estimates.

## Gaps left for maintenance (not blockers to studying)
- **Question inventory:** below target in every division (see RELEASE-CANDIDATE.md).
- **CE:** no stand-alone drawing-based or payment-document items outside the Firehall case.
- **PcM:** fewer document-based items than other divisions.
- **Source verification:** code-dependent PPD and PDD content still needs IBC 2021 excerpts to move from internal review to source-checked.
