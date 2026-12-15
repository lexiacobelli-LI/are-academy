# Release candidate and release freeze

**Release candidate commit:** see the "Release candidate" line at the bottom of this file. It was recorded after CI passed. Later commits that change only documents do not change the built app.
**Freeze from 2026-12-13.** No new features, interface redesigns or broad development phases. Changes until deployment are limited to fixes for failures in ACCEPTANCE-CHECKLIST.md.

## State of the candidate (measured in the built app)

**Question inventory and family-independent supply** (`tools/supply.cjs`)

| Division | Target | Family-independent now | Gap |
|---|---|---|---|
| PcM | 195 | 156 | 39 |
| PjM | 225 | 151 | 74 |
| PA | 225 | 162 | 63 |
| PPD | 300 | 208 | 92 |
| PDD | 300 | 213 | 87 |
| CE | 225 | 148 | 77 |
| **Total** | **1,470** | **1,038** | **432** |

- **Authored items:** 1,264 in total (1,145 stand-alone, 119 case items). Of these, 1,197 are exam-eligible.
- **Independent exam capacity:**
  - Each division can assemble two fully disjoint timed forms.
  - From the third form on, some overlap is forced: PcM 14 items, PjM 31, PA 26, PPD 36, PDD 30, CE 32.
  - The Practice Exams page reports that overlap.
  - Sibling question families are never placed on the same form (QUESTION-REGISTRY.json, `capacity`).
- **Cases:** 19 case packages give 36 exam-format cases with 78 eligible items. Another 25 items are practice-only.
- **Verification:** 277 items checked against a source, 19 against an issuer publication, 185 recalculated and 783 internal review. No item lacks a review record. ChatGPT has independently reviewed PPD x01–x34 (QA-COVERAGE.md).
- **Curriculum:** 38 lessons cover all 91 objectives (coverage rule 91/91).

**Tests on the candidate**
- **Local:** 25 of 25 browser tests and 5 of 5 unit tests passed. The browser tests include the new `browser-month` (a 75-day study simulation) and `browser-tutor-scenarios` (all six divisions).
- **CI:** see the link at the bottom.

## Remaining work, classified

**1. Critical deployment blockers**
- None known. Your personal acceptance checklist (sections A, C5, C6 and D1) is the remaining gate.

**2. Educational accuracy issues**
- None open with a known error.
- q-ppd-x10 has a deferred quarantine question, awaiting the IBC 2021 text.
- ChatGPT re-review was requested for q-ppd-x04, x11, x15, x22, x24, x25, x26, x28 and x34.

**3. Question inventory expansion** (ongoing; not a blocker)
- 432 family-independent items short of the targets: PPD 92, PDD 87, CE 77, PjM 74, PA 63, PcM 39.
- Priorities:
  - PPD Section 4 and PDD Sections 1–2;
  - CE stand-alone document items (payment applications, submittal logs);
  - PcM document-based items.

**4. Reference verification requirements**
- 783 items have internal review only.
- The most useful single step is the IBC 2021 text for Chapters 5, 6, 7 and 10. PDF or printed excerpts would resolve most of the 74 PPD and PDD items that wait on documents.
- Then NFPA 13, IEBC 2021 and the ASTM E1527/E1903 standards (DOCUMENTS-NEEDED.md).
- Twenty-four items rely on public documents Claude can check directly: 14 ADA, 7 Secretary of the Interior's Standards, 3 NCARB Model Rules.

**5. Non-critical maintenance**
- **Pages workflow on `main`:** it keeps the older push trigger until your next approved merge. It cannot publish while Pages is disabled.
- **Live tutor providers:** tested only through your checklist section C.
- **Content-security policy:** none. This is a documented limitation (PRIVACY-SECURITY.md).
- **Assessment-validation items still open in OUTSTANDING.md:** cognitive-level classification is heuristic, and 94 explanations are short.

**6. Future improvements, to decide from actual study experience**
- Anything you find while studying: timing of the daily plan, difficulty, missing topics, tutor usefulness.
- Collect these for one to two weeks before deciding on any further development.

## Deployment and rollback
See DEPLOYMENT.md for the hosting recommendation, the steps and the rollback paths. Nothing has been merged or deployed for this candidate.

## Record
- **Release candidate: `9e31fd4`** (https://github.com/lexiacobelli-LI/are-academy/commit/9e31fd4). CI "Development QA" run 49211165444 passed: https://github.com/lexiacobelli-LI/are-academy/actions/runs/49211165444. Recorded 2026-12-13.
- **Build:** `python3 source/build.py` at that commit. The app build ID is shown under Backup & data.
- **Not merged, not deployed.** The live private artifact still serves the earlier build, 8d970b5. That build does not include the q-ppd-y04 key correction or the plan-time fix.
- **Acceptance preview (2026-12-14, approved by Lexy):** a separate private artifact, "ARE Academy — release candidate preview" (https://claude.ai/artifact/PtFcaQwn2BpQc3g9ZsyDgU). It is owner-only and serves this candidate (app build ID 21319b1ea3), with the same capabilities as the main app: private storage, Claude tutor, sign-in identity and downloads. The main artifact is unchanged and still serves 8d970b5.
