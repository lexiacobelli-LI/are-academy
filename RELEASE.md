# ARE Academy: build, release candidate and rollback

## Reproducing the build
Requirements: Python 3.12 (build), Node 22 (tests). No package install is needed to build.
```
python3 source/build.py          # concatenates source/src/*.js and CSS into source/are-academy.html and source/pwa/ (index.html, sw.js, manifest, icons)
node --check source/bundle.js    # syntax check of the generated bundle
```
The service-worker cache name is derived from the build hash, so every build invalidates the previous cache.

Tests (as run in CI, `.github/workflows/qa.yml`, Ubuntu 24.04):
```
node --test tests/*.test.cjs
npm install --no-save --no-package-lock playwright@1.51.1 axe-core@4.10.2 pdfjs-dist@3.11.174
npx playwright install --with-deps chromium
python3 -m http.server 8765 --bind 127.0.0.1 --directory source/pwa &
node tests/browser-smoke.cjs; node tests/browser-phase1.cjs; node tests/browser-exam.cjs; node tests/browser-concepts.cjs
node tests/browser-tutor.cjs; node tests/browser-ingest.cjs; node tests/browser-curriculum.cjs; node tests/browser-journey.cjs
node tests/browser-data.cjs; PWA_BASE=http://localhost:8765/ node tests/browser-pwa.cjs
# added since: pjm, pa, pa-journey, ppd, pdd, ce, pcm, registry, assessment, profiles, navigation, release
# (the full, current list is in .github/workflows/qa.yml)
```
All AI calls in tests are mocked; no paid requests are made.

## Deployment (unchanged; requires explicit approval)
- Cloudflare Worker `fragrant-dew-8189` deploys from the `main` branch through Cloudflare's Git integration. `wrangler.jsonc` runs `python3 source/build.py` and serves `source/pwa` (built from source at deploy time, not from checked-in files).
- Development happens on `phases-1-6-qa`; CI runs there on every push. Merging into `main` is the release step and has not been done since c173720.
- Current production: `main` at c173720 (merge of PR #1), deployed 2026-12-09 21:30 UTC (Cloudflare deployments API). This is the previous stable release for rollback.

## Release candidate checklist
A commit on `phases-1-6-qa` is a release candidate when: CI is green for that commit; the CI `qa-preview` artifact (built `source/pwa`) has been downloaded and opened; QA-ROADMAP.md lists the curriculum audit status, outstanding findings and limitations for that commit; the learner has approved the merge.

## Rollback
| Problem | Action | Data |
|---|---|---|
| Defective release or failed deployment | In Cloudflare, roll the Worker back to the previous deployment (Workers → fragrant-dew-8189 → Deployments → Rollback), or revert the merge commit on `main` and let it redeploy | Study data is in the browser, not on the server; unaffected |
| Service-worker caching problem (old version keeps loading) | Deploy any new build (new cache name). The worker loads the page network-first, so a reload fetches it; the new worker deletes old caches on activation. As a last resort the learner can clear site data after exporting a backup | Export a backup first if clearing site data |
| Failed data migration | Restore an automatic snapshot (Backup & data → Automatic snapshots; one is taken daily and before every restore or reset) or import the latest exported backup | Restores replace the whole state; a snapshot of the current state is taken first |
| Broken exam workflow | Roll back the Worker; an exam in progress is kept in the browser and resumes after reload with the same questions, answers and clock | Exam sessions are stored locally (localStorage and IndexedDB) |
| Performance regression | Roll back the Worker, then compare `tests/browser-data.cjs` timings between the two builds | None |

Schema compatibility: the saved state has kept the same top-level shape (format 1 keys) since the last production release; new data lives in nested fields that older versions ignore when they sanitize the state. Backups use format 2; the production version (c173720) imports them because it reads `state` and ignores the extra fields. Reverting code does not undo the one data migration (option-order remap), which is marked per answer and is safe for both versions.

## Release candidate (2026-12-11)
- See RELEASE-READINESS.md for the determination, blockers, scorecard and rollback evidence, and USER-ACCEPTANCE-TESTING.md for the manual test guide.
- Rollback compatibility is tested: production c173720 loads data saved by the candidate with identical competency levels. The only loss is the optional-setup flag, so the card shows once more.

