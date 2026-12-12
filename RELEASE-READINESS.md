# ARE Academy: release readiness

Prepared 2026-12-11 by Claude on branch `phases-1-6-qa`. Every figure here was measured from the built app or the test suite. Profile tests use fictional students only; no real user has tested this build yet (see USER-ACCEPTANCE-TESTING.md).

## Executive summary

ARE Academy works reliably as a study platform. Lessons, concept pages, tools, adaptive plans, competency evidence, retention, timed exams, case studies, tutor, notes, backups and offline use all pass automated tests: 23 browser suites, ten fictional student journeys, a crawl of every route and link, and accessibility, layout, security and rollback checks.

Its weakness is content verification, not function:
- 869 of 1,012 questions have only automated checks.
- Most lesson text is internally reviewed only, not checked against primary sources.
- 61 of 91 objectives miss the coverage rule.
- PDD and CE case studies are thin.

**Determination: conditionally ready for manual user acceptance testing; not ready for production release.**
- There are no P0 blockers and no known incorrect answers or calculations.
- Four P1 content blockers stand between this build and a production release. They need either authoring and verification work or your explicit decision to release with the content labelled as provisional. This sprint added in-app labels so that choice is available.

## Changes in this sprint (all tested)
1. **Form overlap disclosed.** The Practice Exams page said "Retake any form as often as you like" while forms shared up to 70 questions. It now states the overlap for each division and advises taking an unseen form.
2. **Form overlap reduced.** The least-overlap form rule now applies to every division, not just PA and PcM. Overlap fell in PjM (93 → 62 shared items across the three pairs), PPD (192 → 176), PDD (202 → 187) and CE (115 → 76). Forms are still full length, with no duplicates and no ineligible items.
3. **Unreviewed content labelled.**
   - Questions with no recorded verification now say so after answering. Before, they showed nothing, so they looked the same as verified ones.
   - Two verification codes were shown raw ("calc-checked", "issuer-pub") and now read as plain sentences.
   - Every lesson states its review status under the title.
4. **New release acceptance suite** (tests/browser-release.cjs). It covers:
   - exam state across a refresh and a break;
   - a learning tab opened before the exam;
   - flashcard drafting during an exam;
   - XSS through notes, cards and search;
   - 19 pages and the exam screen at 7 widths, including 200% zoom;
   - keyboard focus visibility;
   - axe on 13 page types;
   - timings.

## Development completion (original phases)

| Phase | Status | Evidence |
|---|---|---|
| 1 Dashboard and navigation | Met | phase1, navigation (148 routes, 151 link targets, no dead ends), release (7 widths) |
| 2 Lessons and interactive learning | Partly met: functional; depth and verification uneven | 38 lessons, 21 interactive tools across all six divisions; CURRICULUM-VERIFICATION.md |
| 3 Question bank and assessment | Partly met: structure sound, content mostly unverified | QUESTION-REGISTRY.json; 143 of 1,012 with recorded verification; quarantine 0 |
| 4 Adaptive learning and competency | Met | journey, profiles A–J, concepts |
| 5 Exams and case studies | Exam engine met; cases partly | exam, assessment, release, pwa; PDD and CE cases have 3–4 eligible items |
| 6 Tutor and references | Met with documented limits | tutor, ingest (mocked providers); live providers untested |
| 7 Technical audit | Partly met | AUDIT-FINDINGS F-001..F-012 fixed; FORMULA-AUDIT; most text internal review only |
| 8 Curriculum expansion | Partly met | 30 of 91 objectives meet the coverage rule |
| 9 Integrated learning | Met for core pathways | LEARNING-EXPERIENCE-VALIDATION.md |
| 10 Performance, persistence, deployment | Met | data, pwa, release timings; rollback compatibility test (below) |
| 11 Final acceptance | In progress | This report; manual UAT not yet run |

## Division completion

Every division has lessons, concepts, tools, timed forms, a diagnostic and remediation. None meets the release-quality content bar.

| Division | Exam-eligible stand-alone items | Recorded verification | Non-overlapping forms (internal target 3; not an NCARB requirement) | Case items eligible | Notes |
|---|---|---|---|---|---|
| PcM | 169 | 26 | 3 | 8 of 12, 7 of 10 | Strongest division |
| PjM | 146 | 0 | 2 | 8 of 12, 4 of 5, 7 of 10 (shared with PcM and CE) | Shallow lessons for 1.1, 1.2, 4.x |
| PA | 155 | 30 | 2 | 11 of 15, 3 of 6 | |
| PPD | 146 | 7 | 1 | 11 of 15, 3 of 4, 3 of 6 (shared) | Six objectives under 8 items |
| PDD | 144 | 0 | 1 | 3 of 4 | **Materially weaker**: one thin case, five objectives under 8 items |
| CE | 149 | 0 | 2 | 4 of 5 | **Materially weaker** in case content |

## Curriculum verification
- **Coverage:** all 91 current NCARB objectives are evaluated. 30 meet the internal coverage rule (CURRICULUM-REGISTRY.json).
- **Known errors:** none uncorrected. Twelve audit findings were corrected, and ChatGPT's PPD tributary-area correction was accepted.
- **Unverified material** (CURRICULUM-VERIFICATION.md):
  - AIA A101/A201–2017 structure statements (PjM, CE);
  - structural loads, spans and construction-type statements (PPD);
  - building-science statements (PDD);
  - most lesson text.
- **Labelling:** in-app status labels now identify unverified lessons and questions.
- **Why sources are inaccessible:** the code books and AIA documents are licensed and were not available. Claims that depend on them are marked internally reviewed or unverified, and no external verification has been claimed.

## Assessment verification
- **Items:** 1,012 authored items (960 stand-alone, 52 case). Of these, 143 have a recorded verification (26 calculation recomputed, 12 issuer publication, 105 internal technical review); 869 have automated checks only.
- **Exam eligibility:**
  - Timed forms use only NCARB's three current item types, with no generated items and no quarantined items.
  - 909 stand-alone items are eligible.
  - The quarantine list is empty: no item failed the structural lint, and no answer is known to be wrong.
- **Capacity:** see the table above and ASSESSMENT-VALIDATION.md. The internal three-form target is met only by PcM. The shortfall is disclosed in the app.

## Integrated learning verification
- **Complete:** onboarding to diagnostic to plan; misconception fix to tool to new questions to retention; exam to remediation; returning student; backup round trip.
- **Partial:** case-study preparation (thin PDD and CE cases); 24 concepts without a tool; no guided six-division pathway.

## Functional testing (2026-12-11, workspace: Linux, headless Chromium, Node 22)

Command per suite: `node tests/<suite>.cjs` against `python3 -m http.server` serving the production build (`source/pwa`).

| Result | Suites |
|---|---|
| Passed locally | unit tests (5 of 5) and 22 browser suites: smoke, phase1, exam, concepts, tutor, ingest, curriculum, journey, data, pjm, pa, pa-journey, ppd, pdd, ce, pcm, registry, assessment, profiles, navigation, release (first run of each fix) |
| Not run locally | browser-pwa: needs a service worker on localhost, which hangs in this workspace. It runs in CI |
| CI | Run 48855225585 on a107e33: passed, all suites including browser-pwa |
| Skipped | None |
| Not executed anywhere | Live AI providers (no authorized credentials), screen readers, real devices, real-user testing |

## Accessibility
- **Verified:**
  - axe reports no critical or serious violations on 16 page types (dashboard, Today, concept, lessons, case, reference, library, planner, flashcards, notes, settings, data, readiness, exams, exam item, journey screens);
  - the skip link comes first;
  - all 40 keyboard focus stops sampled on the dashboard show a focus indicator;
  - focus stops have accessible names (phase1);
  - no horizontal overflow at 320–1920 px or at 200% zoom.
- **Not verified:**
  - screen-reader use;
  - manual WCAG 2.2 AA review (contrast beyond axe, target sizes, error and loading announcements, diagram text alternatives);
  - drawing usability at high zoom.
- WCAG compliance is not claimed.

## Security and privacy
- **Verified:**
  - no secrets in the source tree or git history (pattern scan for common key formats);
  - API keys held in memory only, never in localStorage or backups (tutor, data);
  - private documents and passages are not stored or exported (ingest, data);
  - imported and user text is rendered as text (XSS checks on notes, cards, search, imported documents);
  - private tutor requests carry no earlier history;
  - injection guard in tutor rules;
  - file type, size, malformed and concurrent-import handling (ingest).
- **Unresolved:**
  - the tutor calls providers directly from the browser with the learner's own key (there is no server proxy, which would need approval);
  - the provider's own data retention is outside the app's control;
  - the PDF reader loads from a public CDN;
  - no independent security review.
- Production security is not claimed.

## Performance (headless Chromium, workspace machine, not a real device)
- **Bundle:** single-file app 2,613,462 bytes (795,237 gzip). PWA directory 2.6 MB.
- **New student:**
  - load to ready: 446 ms;
  - start a timed exam: 312 ms;
  - submit and render report: 481 ms;
  - build all 18 fixed forms: 22 ms;
  - Today's Plan: 2 ms.
- **Heavy fixture** (6,000 answers, 300 notes, 400 cards, 40 exams; data suite):
  - load: 510 ms;
  - competency: 4 ms;
  - recommendations: 10 ms;
  - dashboard: 22 ms;
  - restore: 39 ms.
- No regression against earlier data-suite baselines (load 496 ms on 2026-12-11).

## Data integrity
- **Covered by tests:**
  - refresh recovery of answers, flags, position, order and clock;
  - break lock;
  - single submission;
  - multi-tab ownership;
  - migration idempotence;
  - damaged records dropped with warnings;
  - invalid JSON changes nothing;
  - preview before restore and snapshot kept before restore;
  - rollback restore;
  - round trip keeps competency;
  - backup excludes keys and private passages;
  - restore keeps the same recommendations (profile J).
- **Rollback compatibility, tested this sprint.** The current production build (c173720) was built and given data saved by this release candidate. It loaded every answer, result and note with identical competency levels and no errors. Data it then wrote loaded back into the release candidate. The only effect is that production drops the new `onboard` flag, so the optional setup card would show once more. No migration is irreversible.

## Release blockers

### P0: none

### Live P1 resolution table (updated 2026-12-11, batch 1)

Lexy's decision (12-11): no provisional release and no scope exclusion. All four P1s must be resolved by development and verification.

| P1 | Baseline (12-11 a.m.) | Now | Done | Remaining | Evidence | Limits | Status |
|---|---|---|---|---|---|---|---|
| P1-1 Items unverified | 869 automated-only of 1,012 | **237** automated-only of 1,049, all PA (126) and PPD (111). Reviewed: 248 source, 77 calc, 475 internal, 12 issuer (QUESTION-REGISTRY.json, 12-12; includes 9 new contract-library items) | Every CE, PDD, PjM and PcM item read and judged. PcM (12-12): 145 items reviewed; 55 keys checked (46 against the Architect’s Handbook 15e with page, 9 against B101, A201 and A133), 7 calculations recomputed, 83 internal; one broken distractor restored (q-pcm-v25); 20 duplicate families. Earlier: 57 PjM, 101 CE and 17 PDD keys source-checked; 8 explanations corrected; 0 quarantined (no wrong key found) | PPD and PA (ChatGPT lane): 237 items | review-ce/pdd/pjm/pcm.js; tools/review/*_spec.py and run_review.py | Code items wait for IBC and others (SOURCE-REQUIREMENTS.md) | **Open (Claude lanes complete)** |
| P1-2 Lessons unverified | Most lesson text internal only | Unchanged | Source register created | Expand and verify lessons, PDD and CE first | — | IBC, building-science texts | **Open** |
| P1-3 Coverage | 30 of 91 objectives | 30 of 91 | — | Deficiency matrix; items for objectives under 8 | — | — | **Open** |
| P1-4 PDD and CE cases | PDD 3 eligible items, CE 4 | **PDD case-rec 15 eligible** (12 exhibits); **CE case-firehall 20 eligible** (11 exhibits) | case-rec: coordinated 90% CD check (code summary, plan, section, wall, parapet and base details, schedules, four spec sections, structural, mechanical rev 2, ceiling memo, drainage and grading); 12 new items, 10 multi-exhibit, 5 intentional discrepancies documented. case-firehall: contract terms, submittal log with Division 01 excerpts, field report, concrete test report, G703-style continuation sheet (hotspot), PCO, CO/CCD log, Substantial Completion record, closeout status and correction-period event; 16 new items, 11 multi-exhibit. Exhibit viewer fixed on phones (panel no longer covers the question) and its resize handle given required ARIA values | Independent review of the 28 new items | browser-pdd and browser-ce (structure, references, arithmetic recomputed, keyboard hotspot in a live run, axe on a case run, phone layout); QUESTION-REGISTRY.json; CLAIM-VERIFICATION.json | case-rec items are `internal` (9) and `calc-checked` (3): IBC not on hand. case-firehall: 9 `source` (A201–2017 sections read 12-11), 5 `calc-checked`, 2 `internal`. cs-fh-1 stays practice-only (numeric entry is not an official format) | **Done, pending independent review** |

### P1 (block a production release unless you approve labelled provisional content)

| ID | Issue | Options |
|---|---|---|
| P1-1 | 237 of 1,040 questions (PA 126, PPD 111) have no review beyond automated checks; answer keys there are provisional. All other divisions reviewed item by item | Verify (PDD and CE first), or release with the new in-app label as an approved limitation |
| P1-2 | Most lesson text is not checked against primary sources (codes, AIA documents) | Verify progressively, or release with the lesson review label |
| P1-3 | Coverage: 61 of 91 objectives miss the coverage rule; PDD has five and PPD six objectives under 8 eligible items | Author content, or approve release with coverage gaps disclosed |
| P1-4 | Resolved by authoring on 12-11: PDD case-rec 15 eligible items (12 exhibits), CE case-firehall 20 (11 exhibits). Remaining: independent review of the 28 new items | Author case content, or exclude PDD and CE case preparation from the claimed scope |

Any of these options reduces scope or standards and needs your explicit approval. None has been applied silently.

### P2 (document and decide before release)
- Tutor uses the learner's own key from the browser; no server proxy (needs approval).
- Accessibility verified by automated checks and keyboard focus only; no screen reader test.
- Forms still overlap more than the pool forces in PPD and PDD.
- One optional break per exam; NCARB allows break time to be split.
- 24 concepts have no interactive tool; no guided six-division pathway.
- Cognitive level is a heuristic.
- PWA test runs only in CI.
- No real-user testing yet.

### P3 (post-release backlog)
- Setup card sits above the greeting on mobile.
- The diagnostic report lists one-question objectives as "appears understood" (worded as a first look).

## Scorecard (internal product measure; not NCARB readiness)

| Category | Weight | Previous (FINAL-REPORT §16, rated 1–5) | Now (0–5) | Evidence |
|---|---|---|---|---|
| Curriculum completeness | 20% | 2 | 2 | 30 of 91 objectives meet the coverage rule; thin PDD and CE cases |
| Technical accuracy | 20% | 2 | 2 | No known errors; 14% of items and little lesson text source-verified |
| Written lesson quality | 15% | 2 | 2 | Sprint expansions, but most divisions still short summaries outside PcM, PA and PjM |
| Question bank quality | 10% | 2 | 2 | Official formats only, quarantine, rationales; mostly unverified; overlapping forms |
| Visual and interactive learning | 10% | 3 | 4 | 21 tools across all divisions; detail viewer; 58 of 82 concepts link tools; diagrams not individually reviewed |
| Adaptive learning and competency | 5% | 4 | 4 | Ten-profile journeys; diagnostic report; remediation |
| AI tutor and references | 5% | 4 | 4 | Grounding, privacy and failure tests; live provider untested |
| Exams and case studies | 5% | 3 | 3 | Engine strong, integrity tested; cases thin |
| Security and privacy | 5% | 4 | 4 | Scans, exclusions, XSS; browser-held keys; no external review |
| Performance and reliability | 5% | 4 | 4 | Timings, rollback compatibility, offline, multi-tab |
| **Weighted** | | **2.55** | **2.65** | Sum of weight × score |

The score does not override the P1 blockers.

## Release candidate
- **Branch:** `phases-1-6-qa`.
- **Commit:** a107e33. CI run 48855225585 passed every suite, including browser-pwa and browser-release. Later documentation-only commits do not change the build.
- **Build:** `python3 source/build.py`. The service-worker cache name comes from the build hash.
- **Version:** builds are identified by build hash (pwa line printed by the build) and commit; there is no separate semantic version.
- **Changes since production** (`main` at c173720, 2026-12-09): 54 commits, including this sprint. Covered:
  - division sprints in all six divisions;
  - curriculum and assessment registries;
  - official item types only in exams;
  - quarantine;
  - exam lock across routes and tabs;
  - diagnostic, setup, remediation and review recommendations;
  - concept-tool links;
  - overlap disclosure;
  - review labels;
  - new tests.
- **Data and migration:** new data is additive (onboard flag, exam form metadata and interruption log on results). No migration is required, and none is irreversible.
- **Deployment (requires your approval; not done):** merge `phases-1-6-qa` into `main`. Cloudflare's Git integration then builds and deploys Worker `fragrant-dew-8189` (RELEASE.md).
- **Rollback:**
  - Roll the Worker back to the previous deployment in Cloudflare, or revert the merge on `main`.
  - Student data stays in each browser and remains readable by the previous version (tested above).
  - The service worker picks up the restored build on the next load, because the cache name changes.
  - Export a backup before and after the release as a precaution.

## Next steps
1. You run USER-ACCEPTANCE-TESTING.md (39 tests) in the development preview.
2. You decide on P1-1 to P1-4: verify and author content first, or approve a release with labelled provisional content and disclosed gaps.
3. You decide on the P2 tutor credential model (keep bring-your-own-key, or approve a proxy).
4. Only after that, approve the merge and deployment.

## Final curriculum completion sprint: baseline 2026-12-12

### Case-study format (corrected)
NCARB's ARE 5.0 Guidelines (effective October 1, 2026, read 2026-12-12 from ncarb.org) set these rules:
- each case study has one or two resources;
- its items are independent;
- per division at most: PcM 6 cases / 14 items, PjM 7 / 16, PA 7 / 16, PPD 9 / 20, PDD 9 / 20, CE 7 / 16.

The Case Studies page claimed every case already used one or two resources. That was not true: five of six projects carry 8 to 14 exhibits.

Now (case-format.js):
- **Exam-format cases:** each project is divided into exam-format cases. Each uses the one or two exhibits its items cite, giving 23 cases from 6 projects.
- **Timed forms:** forms draw only those cases, with this division's items, within the caps.
- **Exam viewer:** in a timed form it shows only that case's resources.
- **Project pages:** each keeps its full document set for study and lists its exam-format cases, each with its own start.
- **Practice-only items:** 25 items need three or more exhibits and stay practice-only (library 10, clinic 6, rec 5, firehall 3, fieldstone 1). They need rewriting to two exhibits or new cases.
- **Evidence:** browser-exam checks resources per case, division, caps, form length, the viewer in a timed form and an exam-format run.

**Form builder:** the overlap bound now counts sibling families correctly. A sibling may replace its own family member. In form C, items already in both A and B are swapped for single-overlap items. PA pairwise overlap is 68, the per-section minimum (was 73).

### Item supply for 18 independent forms (1,470 items)
Independent = eligible stand-alone items plus distinct exam-format case items (official types, not generated, not quarantined). Measured in the built app on 2026-12-12.

| Division | Items per form | Needed for 3 disjoint forms | Stand-alone eligible | Exam-format case items | Independent supply | Gap |
|---|---|---|---|---|---|---|
| PCM | 65 | 195 | 169 (169 reviewed) | 6 | 175 | 20 |
| PJM | 75 | 225 | 155 (155 reviewed) | 11 | 166 | 59 |
| PA | 75 | 225 | 155 (30 reviewed) | 10 | 165 | 60 |
| PPD | 100 | 300 | 146 (40 reviewed) | 12 | 158 | 142 |
| PDD | 100 | 300 | 144 (144 reviewed) | 10 | 154 | 146 |
| CE | 75 | 225 | 149 (149 reviewed) | 17 | 166 | 59 |
| **Total** | | **1,470** | 918 | 66 | **984** | **486** |

Updated after exam-format batch 1: nine new cases, 27 items, all with review records (19 calc-checked, 3 source against B101 §4.2.1, 5 internal). At the baseline the gap was 513.

Forms are always full length. Where the supply is short, forms share items, the overlap is the least the pool allows, and the practice-exam page discloses it. Closing the gap means writing about 513 new items with explanations and verification records. Generated or superficial variants will not be counted. Work order:
1. exam-format cases (they count toward both the case caps and the supply), PjM, PA and PPD first;
2. PPD and PDD stand-alone items for the thinnest objectives;
3. PA, PjM and CE.
