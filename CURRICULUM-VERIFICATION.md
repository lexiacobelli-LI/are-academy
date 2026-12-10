# ARE Academy: curriculum verification

Prepared by Claude (AI) on 2026-12-10, branch `phases-1-6-qa`. Every count below was measured in the built app by `tools/registry.cjs` (output: `CURRICULUM-REGISTRY.json`) or by the tests named. Earlier completion reports were not relied on. Automated tests check structure, arithmetic and behaviour; they do not establish professional accuracy, and nothing here has been reviewed by a licensed architect.

## Executive summary

ARE Academy is a working study platform with all six divisions present, a consistent engine (lessons, concepts, adaptive recommendations, competency evidence, exams, cases, tutor, backups, offline use) and a broad automated test suite. It is **not ready** for final acceptance:

- **Coverage.** 30 of 91 official objectives meet the minimum coverage rule below. The main gaps: 51 objectives have no analysis-level item, 28 have no drawing or interactive visual, and 15 have fewer than 8 stand-alone items.
- **Verification.** Of 1,012 questions (960 stand-alone, 52 in cases), 869 have no recorded verification status, 105 are internally reviewed, 26 are calculation-checked and 12 are checked against an issuer publication.
- **Exam capacity.** PA and PcM support three practice forms that share at most one stand-alone item. PjM, PPD, PDD and CE forms overlap heavily (24 to 67 items per pair) because their pools of about 150 items are too small.
- **Division sprints.** All six division sprints were started; none is complete (see NEXT-STEPS.md).

## Official requirements (verified)

Source: NCARB, *Architect Registration Examination 5.0 Guidelines*, effective October 1, 2026 (ncarb.org/sites/default/files/ARE-5-Guidelines.pdf), retrieved 2026-12-10.

| Division | Items (scored + pretest) | Test time | Sections | Objectives | Case studies | Section weights (app midpoints) |
|---|---|---|---|---|---|---|
| PcM | 65 | 2 h 40 min | 4 | 12 | up to 6 | 23 / 32 / 25 / 20 |
| PjM | 75 | 3 h | 5 | 17 | up to 7 | 10 / 20 / 28 / 20 / 22 |
| PA | 75 | 3 h | 4 | 16 | up to 7 | 17.5 / 19 / 24 / 40 |
| PPD | 100 | 4 h 5 min | 5 | 17 | up to 9 | 13 / 19 / 22 / 35 / 11 |
| PDD | 100 | 4 h 5 min | 5 | 17 | up to 9 | 34 / 35 / 15 / 11 / 5 |
| CE | 75 | 3 h | 4 | 12 | up to 7 | 20 / 35 / 35 / 10 |

The app's items, test times, section and objective counts and section midpoints match the Guidelines; CE shows 75 items as 68 scored and 7 pretest. The case-study counts for PA, PPD, PDD and CE were missing from the app and were added. **Not verified this session:** the wording of each of the 91 objective statements (the app's transcription has not been compared line by line with the Guidelines), item types, break procedures and on-screen tools.

## Method: the coverage rule

An objective counts as sufficiently covered only if all of these hold (measured by `tools/registry.cjs`):

1. at least one mapped lesson;
2. at least one drawing or interactive visual in its lessons;
3. at least 8 stand-alone questions (excluding generated practice);
4. at least one analysis- or judgement-level question (explicit tag, or level/difficulty 3; heuristic, not a calibrated classification);
5. at least one concept mapping, which schedules retention reviews.

This is a minimum, not a quality judgement: passing it does not make an objective well taught, and it does not check accuracy.

## Division reports

| Division | Objectives meeting the rule | Stand-alone items | Case items | Objectives with an analysis-level item | Verification status of items |
|---|---|---|---|---|---|
| PcM | 6 / 12 | 174 | 10 | 8 | internal 37 · calc-checked 2 · unrecorded 145 |
| PjM | 8 / 17 | 152 | 12 | 10 | internal 12 · calc-checked 5 · unrecorded 147 |
| PA | 9 / 16 | 176 | 14 | 9 | internal 55 · calc-checked 6 · issuer-pub 3 · unrecorded 126 |
| PPD | 1 / 17 | 153 | 6 | 5 | internal 1 · calc-checked 5 · issuer-pub 9 · unrecorded 144 |
| PDD | 2 / 17 | 153 | 5 | 4 | calc-checked 6 · unrecorded 152 |
| CE | 4 / 12 | 152 | 5 | 4 | calc-checked 2 · unrecorded 155 |

Per-objective detail, including each objective's deficiencies, is in `CURRICULUM-REGISTRY.json`.

## Technical verification

- **Checked against primary or issuer sources (this project):** the ARE 5.0 structure (above); 2010 ADA Standards 403.3, 405.2, 405.3, 405.6, 405.8 and 208.2 (U.S. Access Board guides); IBC 2021 means-of-egress items in the PPD bank (ICC publication); 12 items in all.
- **Secondary source only:** IBC 1804.4 site grading (adopted text quoted by a county building department).
- **Independently recalculated:** every worked example and tool value added in the division sprints (asserted in the division tests), and FORMULA-AUDIT.md (12 PcM formulas).
- **Internally reviewed only:** AIA A101/A201–2017 structure statements in PjM and CE; structural loads, spans and construction-type statements in PPD; building-science statements in PDD; most lesson text.
- **Awaiting verification:** 869 questions without a recorded status; the 91 objective statements; contract statements not re-checked against the published AIA documents.
- **Corrections completed this sprint:** case-study counts added for four divisions.

## Assessment quality

| Measure | Value |
|---|---|
| Total questions | 1,012 (960 stand-alone, 52 case) |
| Reviewed item by item | 152 (PA, F-009/F-010), plus the case questions written in the sprints |
| Corrected | 22 (PA) plus the earlier F-001 to F-008 corrections |
| Retired or quarantined | 0; key revisions are tracked by the existing key-revision policy |
| Generated practice in scored forms | 0 |
| Three-form capacity | PA: overlap 0/1/0. PcM: overlap 0/1/0 after enabling separate forms in this sprint (was 9/11/9). PjM 29/30/24, PPD 57/56/61, PDD 65/63/67, CE 37/35/34 |
| Case studies | 6 (one per division); fully coordinated exhibit sets for PjM (12), PA (14); PcM, PPD, PDD and CE cases still have 2–8 exhibits |

## Functional quality

Browser suites (local, this commit): smoke, phase 1, exam integrity, concepts, tutor, ingestion, curriculum, journey, data, PWA (CI), PjM, PA, PA journey, PPD, PDD, CE, PcM, registry (new). Unit tests: all `tests/*.test.cjs`. Results are recorded in QA-ROADMAP.md with the commit. Not executed: a full student journey for PcM, PjM, PPD, PDD and CE; tutor tests against a live provider (mocked only); manual screen-reader testing.

## Scorecard (0 missing · 1 substantially incomplete · 2 partial · 3 functional, needs improvement · 4 substantially complete · 5 meets criteria)

| Criterion | PcM | PjM | PA | PPD | PDD | CE | Evidence |
|---|---|---|---|---|---|---|---|
| Official objective coverage | 2 | 2 | 3 | 1 | 1 | 2 | objectives meeting the rule: 50% / 47% / 56% / 6% / 12% / 33% |
| Technical accuracy (verified) | 2 | 2 | 2 | 2 | 1 | 1 | share of items with any recorded verification: 21% / 10% / 34% / 9% / 4% / 1% |
| Written lessons | 3 | 3 | 3 | 2 | 2 | 2 | sprint expansions in 1–6 lessons per division; PA, PjM, PcM most complete |
| Diagrams | 2 | 3 | 3 | 3 | 2 | 2 | objectives without any visual: 4 / 0 / 3 / 5 / 13 / 3 |
| Interactive learning | 3 | 3 | 4 | 3 | 2 | 2 | tools: PcM 6, PjM 4, PA 6, PPD 5, PDD 1, CE 2 |
| Question bank | 2 | 2 | 3 | 2 | 2 | 2 | analysis-level gaps, unrecorded verification; PA reviewed item by item |
| Exam coverage | 4 | 2 | 4 | 1 | 1 | 2 | form overlap as above |
| Case study | 3 | 4 | 4 | 2 | 2 | 2 | exhibit sets as above |
| References | 2 | 2 | 2 | 2 | 1 | 1 | see technical verification |
| Adaptive integration | 3 | 3 | 3 | 3 | 3 | 3 | shared engine; evidence rules tested; thresholds uncalibrated |
| Tutor integration | 3 | 3 | 3 | 3 | 3 | 3 | mocked tests only |
| Accessibility | 4 | 4 | 4 | 4 | 4 | 4 | axe (WCAG 2 A/AA) clean on tested pages; no manual screen-reader test |
| Functional reliability | 4 | 4 | 4 | 4 | 4 | 4 | all suites pass; CI green |

No aggregate score is given: the low verification and coverage scores are the deciding factors.

## Remaining risks

- **Technical and educational.** Most items and lesson text are unverified against sources; cognitive levels are inferred by heuristic.
- **Examination integrity.** Four divisions cannot yet offer three separate forms; repeated items across forms let earlier exposure inflate scores.
- **Security and privacy.** Tutor provider tested with mocks only; private references are session-only by design; no external security review.
- **Accessibility.** Automated checks only.
- **Deployment.** Production is still `main` at c173720; nothing from this branch is deployed.

## Readiness

| Division | Determination |
|---|---|
| PcM | Not ready |
| PjM | Not ready |
| PA | Not ready (closest: coverage 9/16, separate forms, full case) |
| PPD | Not ready |
| PDD | Not ready |
| CE | Not ready |
| Platform | Not ready |

## Corrective plan (in the brief's priority order)

1. Incorrect content and answers: item-by-item review of the 869 unrecorded items, division by division, starting with PDD and CE (lowest verified share).
2. Missing objective coverage: analysis-level items for the 51 objectives without one; items for the 15 objectives under 8.
3. Exam capacity: about 50–140 more reviewed stand-alone items each in PjM, PPD, PDD and CE.
4. Visuals for the 28 objectives without one (13 in PDD).
5. Objective statements compared with the Guidelines text.
