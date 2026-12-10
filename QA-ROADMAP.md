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
