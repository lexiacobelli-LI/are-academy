# Assessment and examination validation

Started 2026-12-10 by Claude on branch `phases-1-6-qa`. All figures below come from the built app (`tools/qregistry.cjs` writes `QUESTION-REGISTRY.json`) or from the test suite. Nothing is estimated or entered by hand.

## 1. Official requirements (verified 2026-12-10)

| Requirement | NCARB position | Source |
|---|---|---|
| Item types | Only multiple choice, check-all-that-apply and hotspot. Quantitative fill-in-the-blank was retired February 27, 2024; drag-and-place was retired April 28, 2025. | NCARB, *ARE 5.0 Guidelines* (effective Oct 1, 2026); NCARB, "ARE Update: Exam Changes Go Into Effect Today" (Apr 28, 2025) |
| Scoring | Each item is worth one point with no partial credit. Unanswered items count as incorrect. Pretest items (6–9 per division) are not scored. The result is pass/fail, and a failing report includes a scaled score. | *ARE 5.0 Guidelines* |
| Tools | An on-screen calculator and whiteboard are provided. Personal calculators and scratch paper are not allowed. | *ARE 5.0 Guidelines* |
| Breaks | Break time comes out of the appointment and can be split. After a break, items already viewed are locked, including marked ones. | *ARE 5.0 Guidelines* |
| Case studies | Case items appear at the end of the exam, and items within a case are independent of each other. | *ARE 5.0 Guidelines* |

Guidelines: https://www.ncarb.org/sites/default/files/ARE-5-Guidelines.pdf (retrieved 2026-12-10).

ARE Academy reports raw accuracy on original practice items. It does not replicate NCARB's scaling, does not predict passing, and does not use NCARB items.

## 2. What changed in this sprint

### Correctness
- **Retired formats removed from timed exams.** Timed practice forms (Forms A/B/C and randomized) had included numeric-entry items, which is the retired QFIB format. They also topped up thin sections with generated items. The bank's numeric-entry counts understated this, because generated numeric items were part of the top-up. Forms now use only authored MC, check-all-that-apply and hotspot items (`E.examEligible`).
  - The generated top-up is gone. If the bank runs short, the form is shorter and says so (`shortage`, toast, report note), and time is scaled to match. No division is short at present.
  - Numeric-entry, sequencing and matching items stay in practice. They are labelled "not a current ARE item type".
- **Quarantine.** Added `ARE.QUARANTINE` (id → reason, date). A quarantined item is excluded from every form, and earlier answers to it no longer count as competency evidence. Tests cover both.
  - The list is empty today. A structural lint of all 1,012 authored items (key in range, no duplicate or empty options, no "all/none of the above", check-all items have a key and an instruction) found no item that fails.
- **Form metadata.** Every timed form now stores its division, form, seed, item count, official count, shortage, eligible pool and eligibility rule. These are saved on the session and on the result.

### Exam integrity (client-side only)
- While a timed exam is unfinished, every tab blocks lessons, references, the library and the tutor. Only `#quiz` and `#exams` (resume or discard) open. This covers direct URLs, back navigation and a second tab.
- Each departure from the exam screen, and time with the window in the background, is logged on the attempt (`integ`). The clock keeps running while the student is away. The post-exam report marks such an attempt as interrupted.
- Already covered before this sprint and still passing: no feedback or rationale during the exam, the tutor blocked, a stable order and clock across a refresh, confirmed single submission, and one owning tab with a single submission.
- These restrictions are not exam security. A student can clear storage or open developer tools. They are there to keep honest practice honest.

## 3. Capacity against the internal 18-form target

The 18-form target is an internal ARE Academy goal, not an NCARB requirement. "Eligible" means an authored item in an official format that is not quarantined.

| Division | Official items | Stand-alone + case per form | Eligible stand-alone | With recorded verification | Non-overlapping forms | Shortfall for 18 | Least overlap 3 forms must share | Form A shortage |
|---|---|---|---|---|---|---|---|---|
| PCM | 65 | 50 + 15 | 169 | 26 | 3 | 731 | 6 | 0 |
| PJM | 75 | 67 + 8 | 146 | 0 | 2 | 1060 | 55 | 0 |
| PA | 75 | 61 + 14 | 155 | 30 | 2 | 943 | 31 | 0 |
| PPD | 100 | 89 + 11 | 146 | 7 | 1 | 1456 | 124 | 0 |
| PDD | 100 | 97 + 3 | 144 | 0 | 1 | 1602 | 150 | 0 |
| CE | 75 | 71 + 4 | 149 | 0 | 2 | 1129 | 66 | 0 |

### Shortfall by section (18-form target)

| Division | Section | Items per form | Eligible | Non-overlapping forms | Shortfall for 18 | Thinnest objectives (eligible items) |
|---|---|---|---|---|---|---|
| PCM | 1. Business Operations | 12 | 43 | 3 | 173 | pcm-1.1 (10), pcm-1.2 (10), pcm-1.4 (11) |
| PCM | 2. Finances, Risk & Development of Practice | 16 | 53 | 3 | 235 | pcm-2.3 (14), pcm-2.2 (19), pcm-2.1 (20) |
| PCM | 3. Practice-Wide Delivery of Services | 13 | 49 | 3 | 185 | pcm-3.1 (14), pcm-3.3 (15), pcm-3.2 (20) |
| PCM | 4. Practice Methodologies | 10 | 24 | 2 | 156 | pcm-4.1 (11), pcm-4.2 (13) |
| PJM | 1. Resource Management | 7 | 11 | 1 | 115 | pjm-1.2 (5), pjm-1.1 (6) |
| PJM | 2. Project Work Planning | 13 | 28 | 2 | 206 | pjm-2.1 (9), pjm-2.3 (9), pjm-2.2 (10) |
| PJM | 3. Contracts | 19 | 44 | 2 | 298 | pjm-3.2 (9), pjm-3.4 (9), pjm-3.1 (13) |
| PJM | 4. Project Execution | 13 | 32 | 2 | 202 | pjm-4.1 (7), pjm-4.2 (7), pjm-4.3 (8) |
| PJM | 5. Project Quality Control | 15 | 31 | 2 | 239 | pjm-5.4 (7), pjm-5.1 (8), pjm-5.2 (8) |
| PA | 1. Environmental & Contextual Conditions | 11 | 26 | 2 | 172 | pa-1.3 (8), pa-1.1 (9), pa-1.2 (9) |
| PA | 2. Codes & Regulations | 12 | 28 | 2 | 188 | pa-2.1 (9), pa-2.3 (9), pa-2.2 (10) |
| PA | 3. Site Analysis & Programming | 15 | 33 | 2 | 237 | pa-3.1 (9), pa-3.3 (11), pa-3.2 (13) |
| PA | 4. Building Analysis & Programming | 24 | 68 | 2 | 364 | pa-4.7 (6), pa-4.2 (10), pa-4.3 (10) |
| PPD | 1. Environmental Conditions & Context | 12 | 20 | 1 | 196 | ppd-1.1 (6), ppd-1.2 (7), ppd-1.3 (7) |
| PPD | 2. Codes & Regulations | 17 | 39 | 2 | 267 | ppd-2.1 (7), ppd-2.3 (13), ppd-2.2 (19) |
| PPD | 3. Building Systems, Materials & Assemblies | 20 | 32 | 1 | 328 | ppd-3.2 (7), ppd-3.1 (8), ppd-3.4 (8) |
| PPD | 4. Project Integration of Program & Systems | 31 | 36 | 1 | 522 | ppd-4.2 (8), ppd-4.3 (9), ppd-4.4 (9) |
| PPD | 5. Project Costs & Budgeting | 10 | 19 | 1 | 161 | ppd-5.1 (6), ppd-5.3 (6), ppd-5.2 (7) |
| PDD | 1. Integration of Building Materials & Systems | 33 | 55 | 1 | 539 | pdd-1.1 (9), pdd-1.2 (9), pdd-1.3 (9) |
| PDD | 2. Construction Documentation | 34 | 39 | 1 | 573 | pdd-2.2 (6), pdd-2.4 (7), pdd-2.5 (8) |
| PDD | 3. Project Manual & Specifications | 15 | 20 | 1 | 250 | pdd-3.1 (6), pdd-3.3 (6), pdd-3.2 (8) |
| PDD | 4. Codes & Regulations | 11 | 23 | 2 | 175 | pdd-4.2 (10), pdd-4.1 (13) |
| PDD | 5. Construction Cost Estimates | 5 | 7 | 1 | 83 | pdd-5.1 (7) |
| CE | 1. Preconstruction Activities | 14 | 28 | 2 | 224 | ce-1.1 (8), ce-1.2 (9), ce-1.3 (11) |
| CE | 2. Construction Observation | 25 | 35 | 1 | 415 | ce-2.3 (9), ce-2.2 (11), ce-2.1 (15) |
| CE | 3. Administrative Procedures & Protocols | 25 | 63 | 2 | 387 | ce-3.1 (12), ce-3.2 (15), ce-3.4 (15) |
| CE | 4. Project Closeout & Evaluation | 7 | 23 | 3 | 103 | ce-4.2 (10), ce-4.1 (13) |

### Case studies

| Case | Divisions | Items | Eligible for timed forms |
|---|---|---|---|
| case-clinic | PCM, PJM | 12 | 8 |
| case-fieldstone | PCM, PJM | 10 | 7 |
| case-firehall | PJM, CE | 5 | 4 |
| case-library | PA, PPD | 15 | 11 |
| case-cedar | PA, PPD | 6 | 3 |
| case-rec | PPD, PDD | 4 | 3 |

### Item formats and levels (authored items, stand-alone and case)

| Division | MC | Check-all | Hotspot | Numeric entry (retired QFIB) | Sequencing / matching (retired drag-and-place) | Graphic stem | Analysis-level (heuristic) | Option-by-option rationale | Recorded verification |
|---|---|---|---|---|---|---|---|---|---|
| PCM | 166 | 9 | 1 | 5 | 3 | 1 | 21 | 175 | 39 |
| PJM | 148 | 6 | 0 | 9 | 1 | 0 | 15 | 154 | 17 |
| PA | 159 | 4 | 3 | 23 | 1 | 3 | 21 | 163 | 64 |
| PPD | 140 | 6 | 3 | 10 | 0 | 3 | 11 | 146 | 15 |
| PDD | 142 | 3 | 2 | 7 | 4 | 2 | 6 | 145 | 6 |
| CE | 145 | 8 | 0 | 3 | 1 | 0 | 6 | 153 | 2 |

Per-objective eligible counts for every objective are in `QUESTION-REGISTRY.json` → `capacity[].sections[].objectives`. Section shortfalls use the form's section weights (midpoint of NCARB's percentage range × items per form).

Reading the numbers:
- Each division can make one to three full forms with no shared stand-alone items. The internal target of 18 would need between 731 (PcM) and 1,602 (PDD) more eligible, verified stand-alone items. That cannot be met by honest authoring in one sprint, and we will not fill it with unverified generated items.
- Forms A/B/C overlap by about the minimum the pool forces. The tests hold the total pairwise overlap within 3 of that minimum.
- Most items (869 of 1,012) still have no recorded verification. For PjM, PDD and CE, no eligible stand-alone item has a recorded verification status.
- Cognitive level is a heuristic: an explicit tag first, then the difficulty field. 894 items land in "application" only because most carry the default difficulty of 2. A real classification is still open work.
- PDD's only case is case-rec (3 of 4 items eligible). NCARB's PDD has more case content than that.

## 4. Classification

The criteria are fixed in advance, and none of them is relaxed to make a division pass:
- **Assessment-ready** needs all of the following:
  - at least 3 non-overlapping full forms from eligible items;
  - at least 80% of eligible items with a recorded verification;
  - every objective with at least 8 eligible items;
  - at least one eligible case study of 8 or more items;
  - all regression tests green.
- **Conditionally ready** needs at least 2 non-overlapping forms and at least 50% verified, with the gaps listed.
- **Not assessment-ready** is anything below that.

| Division | Classification | Deciding gaps |
|---|---|---|
| PcM | Not assessment-ready | 3 non-overlapping forms, but only 26 of 169 eligible items verified (15%) |
| PjM | Not assessment-ready | 2 forms; 0% verified; pjm-1.1, pjm-1.2 and pjm-4.x under 8 |
| PA | Not assessment-ready | 2 forms; 30 of 155 verified (19%); pa-4.7 has 6 items |
| PPD | Not assessment-ready | 1 form; 7 of 146 verified; five objectives under 8 |
| PDD | Not assessment-ready | 1 form; 0% verified; one case with 3 eligible items |
| CE | Not assessment-ready | 2 forms; 0% verified; case-firehall has 4 eligible items |

Every division's forms remain usable as labelled practice: official formats, full length, raw scores only.

## 5. Test inventory (assessment)
- `tests/browser-assessment.cjs` (new) checks:
  - every form in every division contains only official types, no generated items and no repeats, and is deterministic;
  - length plus reported shortage equals the official count;
  - quarantine is excluded from forms and from evidence;
  - retired formats are never eligible;
  - form metadata is stored and survives a refresh;
  - direct URL, back navigation and a second tab return to the exam;
  - the tutor is blocked and no rationale is shown;
  - departures are logged and reported;
  - one result is recorded per submission, and restrictions lift after it.
- `tests/browser-exam.cjs`, `tests/browser-pwa.cjs`: unchanged, still cover refresh, confirmation, single submission and tab ownership.
- `tests/browser-pa.cjs`, `tests/browser-registry.cjs`: the PcM/PA "overlap ≤ 1" checks became "within 3 of the forced minimum". Removing numeric-entry items from forms left PA with 155 eligible items for 3 × 61 slots, so full separation is no longer possible. That is a measured consequence, not a relaxed standard.

## 6. Release gates (none met yet)
1. At least 3 non-overlapping forms per division from verified, eligible items.
2. At least 80% of eligible items with a recorded verification and review history.
3. Every objective with at least 8 eligible items, including at least one analysis-level item with a real (not heuristic) classification.
4. One eligible case of 8 or more items per division.
5. All CI suites green, including the assessment suite.

## 7. Next, in priority order
1. Item-by-item verification of unrecorded items, PDD and CE first. Record status and history on each item, and quarantine any item that fails.
2. Convert strong numeric-entry items to four-option MC with distractors drawn from documented errors (each one checked by hand, never auto-generated). This raises PA, PPD and PcM capacity.
3. New authored items for objectives under 8 (listed above).
4. A real cognitive-level classification to replace the heuristic.
5. PDD and CE case content.

## Update 2026-12-11 (release sprint)
- The least-overlap form rule now applies to all six divisions. Pairwise shared stand-alone items:
  - PcM 0/1/4;
  - PjM 3/31/28;
  - PA 0/17/16;
  - PPD 45/61/70;
  - PDD 51/69/67;
  - CE 15/31/30.
- The Practice Exams page now shows these figures for each division.
- After-answer feedback now labels items with no recorded verification. Regenerated registry: 909 eligible stand-alone items.

