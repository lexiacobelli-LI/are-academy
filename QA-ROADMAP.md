# ARE Academy QA roadmap

Updated 2026-12-09. Development branch only. Production merge c173720d was separately authorized; subsequent changes require fresh approval.

| Phase | Current evidence | Outstanding acceptance criteria |
|---|---|---|
| 1 Dashboard/navigation | Existing implementation; historical pilot reports | Browser navigation, responsive layout, accessibility |
| 2 Lessons | PcM delivery pilot | Six-division teaching depth, diagrams, calculations, references |
| 3 Assessments | AI items excluded from competency and forms | Independent key/rationale validation, format and coverage audit |
| 4 Adaptive | Attempt metadata sync regression test | Concept coverage beyond pilot, retention and planner browser checks |
| 5 Exams/cases | Existing Fieldstone pilot | Remaining cases, exhibit consistency, timing and break browser tests |
| 6 Tutor/reference | Course retrieval, bounded citation labels, flashcard draft tests, session-only excerpt storage | End-to-end tutor tests, private response lifecycle, secure provider architecture, document ingestion, source verification |

## Verified CI
- [Run 48409629224](https://github.com/lexiacobelli-LI/are-academy/actions/runs/48409629224): success at 00a16c3; source tests and PWA build. Not a browser or factual-content certification.
- 30cf401: private excerpt responses no longer written to tutor history; verification pending. Questions still saved; provider receives selected excerpt. No claim of provider-side deletion.

## Release gates
- No new paid services, credentials, video lessons, main changes or deployments without approval.
- Preserve historical IDs and progress; distinguish automated checks from source verification.
- Validate source editions and jurisdiction before marking claims verified.
- Browser smoke tests and build required before next release.
- Cloudflare deployment of prior approved merge not independently verified.

## Browser CI follow-up
- [Run 48419963213](https://github.com/lexiacobelli-LI/are-academy/actions/runs/48419963213): successful source regression and PWA build including private response lifecycle changes; not an end-to-end privacy test.
- [Run 48423234039](https://github.com/lexiacobelli-LI/are-academy/actions/runs/48423234039): five unit tests passed, build and bundle syntax passed; browser installation failed because ubuntu-latest resolved to Ubuntu 26.04, unsupported by pinned Playwright 1.51.1. No browser assertions executed.
- c114a0f: pin runner to Ubuntu 24.04; browser result pending. Do not mark browser acceptance complete until successful execution.

## Comprehensive program audit (Claude, 2026-12-09, branch phases-1-6-qa at 4c41208)
Measured from the built app in a browser, not from earlier reports. Validated bank = excludes AI items.

| Division | Lessons | Lesson words (min/median/max) | Objectives | Objectives < 10 questions | Questions | With verify record | Concepts | Cases (exhibits/questions) |
|---|---|---|---|---|---|---|---|---|
| PcM | 6 | 229 / 436 / 1,947 | 12 | 2 | 167 | 20 | 11 | Fieldstone 8/10 (pilot standard); Clinic 2/5 |
| PjM | 6 | 237 / 318 / 360 | 17 | 12 | 152 | 0 | 1 | Clinic 2/5; Firehall 2/5 |
| PA | 6 | 191 / 311 / 336 | 16 | 8 | 152 | 0 | 0 | Library 2/5; Cedar 2/6 |
| PPD | 7 | 252 / 356 / 513 | 17 | 13 | 153 | 0 | 0 | Library 2/5; Rec 2/4; Cedar 2/6 |
| PDD | 7 | 218 / 298 / 384 | 17 | 11 | 153 | 0 | 0 | Rec 2/4 |
| CE | 6 | 219 / 377 / 487 | 12 | 2 | 152 | 0 | 0 | Firehall 2/5 |

Findings
- Lessons outside the PcM pilot are summaries (about 300 words), well below the pilot (about 1,950 words with diagrams, interactive tools and worked examples). Phase 2 is the largest outstanding body of work.
- Three non-overlapping forms per division (internal target) need roughly 3 × form length of reviewed, non-case items: about 195 (PcM), 225 (PjM, PA, CE) and 300 (PPD, PDD). Every division is short; the Blueprint coverage panel (Practice Exams) reports this per section.
- Only the 20 PcM pilot questions carry a verification record; all other items are unreviewed for Phase 3 purposes.
- Concept taxonomy exists only for the PcM pilot (11 concepts).
- Five of six case studies have two exhibits and no exhibit IDs or project facts.
- Verified working: tutor blocked during independent exams (tutor.js T.blocked); explanations shown only after submission; Phase 5 exhibit viewer, report and coverage; production deployment of c173720 confirmed via the Cloudflare deployments API (2026-12-09 21:30 UTC).
- Brief received 2026-12-09 ends partway through Phase 7 ("Insurance"); Phases 8–11 were not included and are not planned until supplied.

Planned batches (development branch only; each batch tested before the next)
1. Phase 1: route and button click-through, keyboard focus, layouts; browser tests in CI.
2. Phases 3/5: automated bank audit (keys, calculations, near-duplicates, mappings) with revision records; exam resume order and restrictions.
3. Phase 4: concept taxonomy for all six divisions.
4. Phase 5: case studies to the Fieldstone standard, one division per batch.
5. Phase 2: lesson depth, one division per batch (largest effort; spans several sessions).
6. Phases 6/7: tutor end-to-end tests, source-type labelling; curriculum verification against NCARB with edition and date.
