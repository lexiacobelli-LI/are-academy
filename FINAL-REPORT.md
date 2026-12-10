# ARE Academy: Phase 11 final quality evaluation and release readiness

Evaluated 2026-12-09 on branch `phases-1-6-qa` at 509b1d6 (CI run 48466896433, all suites passed). Production is `main` at c173720. All counts below were measured from the built app with `tools/inventory.cjs` and a measurement script, not taken from earlier reports. Ratings are internal review judgments by an AI reviewer, not independent or professional certification.

## 1. Executive summary
The application and its learning system are in good shape: the exam engine, adaptive evidence rules, concept-level correction, tutor and reference handling, backups, offline use and data migration are implemented and covered by 10 browser suites and unit tests that pass in CI. The curriculum is not. Practice Management has been expanded and audited; the other five divisions still have short lessons, mostly unreviewed questions, thin case studies and question banks too small for independent practice exams. **Recommendation: Not ready** for an unconditional production release under the Phase 11 gates (section 24). No critical defect (data loss, scoring error, credential exposure) is open.

## 2. Repository and release candidate
| Item | Value |
|---|---|
| Candidate commit | 509b1d6 (plus this report commit) on `phases-1-6-qa` |
| Production | `main` c173720, deployed 2026-12-09 21:30 UTC (previous stable release) |
| Build | `python3 source/build.py` → bundle hash bdd229a526; service-worker cache `are-academy-<hash>` |
| Data schema | saved state top-level shape unchanged since c173720; answers carry migration mark v2; backup format 2 (format 1 accepted) |
| Curriculum version | AUDIT-INVENTORY.md generated 2026-12-10 (UTC) |
| Preview | CI artifact `qa-preview` (built `source/pwa`) for each run; private development preview artifact in Claude |

## 3. Phase-by-phase status
| Phase | Status | Evidence / gap |
|---|---|---|
| 1 Dashboard, navigation | Complete and verified | browser-phase1 (routes, buttons, focus, axe A/AA on 14 routes, desktop and phone); measures defined separately |
| 2 Lessons and interactive learning | Partially implemented | PcM expanded (5 of 6 lessons ≥ 800 words); 32 of 38 lessons still under 800 words; interactive tools only in PcM (10) |
| 3 Question bank and assessment | Partially implemented | Structure complete (per-option rationale, keys valid, near-duplicate check); 899 of 971 validated items have automated checks only; banks below the three-form target |
| 4 Adaptive learning | Complete and verified | 82 concepts, all objectives mapped; evidence rules exclude assisted, repeated, AI items; browser-concepts, browser-journey |
| 5 Exams and case studies | Exam engine complete and verified; case studies partially implemented | browser-exam, browser-pwa (timer, recovery, single submission, tabs); 1 of 6 cases at the pilot standard |
| 6 Tutor and references | Complete and verified within documented limits | browser-tutor, browser-ingest (mocked provider); credential architecture limited (D-09) |
| 7 Technical audit | Partially implemented | Audit record (6 PcM findings corrected); 28 calculations recomputed; 9 code items checked against ICC publications; 5 divisions not reviewed |
| 8 Curriculum expansion | Partially implemented | PcM batches 1–2 only |
| 9 Integrated learning | Implemented, verified for the pilot; partially expanded | browser-journey (pilot journey + concept pages in all 6 divisions); gaps listed in QA-ROADMAP |
| 10 Reliability | Complete and verified except listed items | browser-data, browser-pwa, browser-ingest; not done: six-viewport sweep, WCAG 2.2 review, CI failure screenshots |

## 4. Division reports (measured)
Denominators: lessons = lessons in the division; questions = validated stand-alone items excluding drills and case items; forms = the app's fixed forms A, B, C at NCARB item counts.
| | PcM | PjM | PA | PPD | PDD | CE |
|---|---|---|---|---|---|---|
| Objectives | 12 | 17 | 16 | 17 | 17 | 12 |
| Lessons (under 800 words) | 6 (1) | 6 (6) | 6 (6) | 7 (7) | 7 (7) | 6 (6) |
| Median lesson words | 1,320 | 464 | 489 | 504 | 441 | 443 |
| Lessons with diagram | 4 | 4 | 4 | 5 | 6 | 4 |
| Interactive tools | 10 | 0 | 0 | 0 | 0 | 0 |
| Worked examples | 10 | 6 | 6 | 7 | 7 | 6 |
| Questions (L1 / L2 / L3) | 171 (50/91/30) | 151 (58/65/28) | 151 (71/48/32) | 153 (80/58/15) | 150 (96/38/16) | 151 (49/75/27) |
| Objectives with no L3 item | 0 | 5 | 3 | 9 | 8 | 2 |
| Questions beyond automated checks | 28 | 5 | 6 | 14 | 6 | 2 |
| Non-case items per form | 50 | 65–70 | 64 | 94–97 | 97 | 70 |
| Shared items between forms (A/B, A/C, B/C) | 30, 29, 29 | 33, 34, 24 | 36, 42, 42 | 63, 65, 61 | 68, 66, 70 | 42, 40, 39 |
| Case studies (exhibits/questions) | Fieldstone 8/10 (standard), Clinic 2/5 | Clinic 2/5, Firehall 2/5, Fieldstone | Library 2/5, Cedar 2/6 | Library, Rec 2/4, Cedar | Rec 2/4 | Firehall 2/5 |
| Coverage classification | 3.2 comprehensive; 11 adequate | not classified (lessons introduce every objective; depth insufficient) | as PjM | as PjM | as PjM | as PjM |
Three independent forms are not available in any division: forms share 24–70 items, most in PPD and PDD, where the bank (about 150) is half of what three 100-item forms need.

## 5. Lesson quality (rubric 1–5: insufficient, requires improvement, adequate, strong, comprehensive)
- PcM lessons (pcm-finance, pcm-fees, pcm-firm, pcm-delivery): accuracy 4, depth 4, visuals 4, application 4, assessment alignment 4, references 3, integration 4. pcm-ethics and pcm-risk: accuracy 4, depth 3 (overlapping ethics content).
- Other 32 lessons: accuracy not reviewed in this programme (not rated); depth 2 (summaries with one worked example and a go-deeper fold, about 450 words); visuals 2–3 (one diagram in most); application 2 (one example each, no interactive work); integration 3 (concepts, tutor links and concept pages apply to all lessons).

## 6. Diagrams, worked examples and calculators
30 diagrams registered: 3 curated with recomputed figures; 27 lesson diagrams not individually reviewed (D-08). Calculators: 10 tools in PcM lessons; the 3 written in this programme are tested against hand-computed results including boundary cases (browser-curriculum); the pilot's 7 tools are tested in earlier suites. Worked examples: PcM examples recomputed; other divisions' examples not recomputed (D-02).

## 7. Question bank
Structural checks pass for all 971 validated items (valid keys, a rationale per option, lesson and objective links, references present). Near-duplicates: 1 pair (acceptable variants). Calculation keys: all 28 recomputed. Verification: issuer-checked 9, calculation recomputed 26, technical review (AI) 37, automated only 899. Recall share: PDD 64%, PPD 52%, PA 47% of items are level 1. AI-generated items are excluded from competency and from forms (tested). Answer-key revisions: none needed so far; the revision policy is implemented.

## 8. Exam blueprint and simulations
Forms match NCARB item counts for all six divisions (forms test); item types used are those NCARB lists (multiple choice, check-all-that-apply, hotspot); matching and sequencing are labelled supplemental and excluded; timers, breaks with locking, flags, calculator, whiteboard, highlight and strike-through, recovery after refresh and in a second tab, single submission and post-exam analysis are tested automatically. Not done: a human run of a full-length form; NCARB section weights are applied by section, but small banks force repeats (section 4).

## 9. Adaptive learning
Competency counts only independent, non-repeated, non-AI answers; concept status never changes objective competency; retention is concept-scheduled; the correction path never re-asks the missed question; prerequisites are recommended first (26 of 82 concepts mapped). Tested in browser-journey and browser-concepts, plus simulated profiles: new student, persistent weakness, correct guess, returning student with due reviews, approaching exam, multi-division (cross-division answers do not move other objectives), heavy long-term user (browser-data).

## 10. Tutor and references
Grounded rules; invented lesson labels flagged; links built from app data; private passages sent only for one request and never stored; authorized documents session-only with limits; cancellation, offline and exam restrictions tested with a mocked provider. Limits: browser-held keys (no server-side secret store); provider-side retention outside the app's control; no OCR; live providers not tested in CI. References: 109 lesson references; 63 name an edition or year; 5 cite Handbook pages taken from the Handbook contents of the learner's copy (D-07); no reference is marked primary-source verified.

## 11. Security, privacy and persistence
Untrusted content (model output, imported documents, backups, notes) is rendered as text or escaped and tested with injected markup; backups are validated before restore and exclude keys and private passages; restore snapshots and rolls back; migration is idempotent; credentials are not in the repository, storage, backups or logs (tested for storage and backups). Not done: an external security review.

## 12. Performance (headless Chromium in CI, not a real device)
6,000 answers, 300 notes, 400 cards, 40 exams: app ready 407–518 ms; dashboard render 30 ms; recommendations 9–17 ms; export 7 ms (565 KB); validation 12 ms; restore 54 ms.

## 13. Testing evidence
CI (Ubuntu 24.04, Playwright 1.51.1): unit tests (5); browser suites smoke, phase1, exam, concepts, tutor, ingest, curriculum, journey, data, pwa: all passed at 509b1d6 (run 48466896433). Legacy local suites t3, t4, t6 pass.

## 14. Accessibility and usability
axe-core WCAG 2.0/2.1 A and AA: no violations on 14 routes at desktop and phone widths, the expanded lessons and the concept page; keyboard focus order and indicators tested; scrollable regions focusable; contrast fixes made. Not manually verified: screen-reader announcements, WCAG 2.2-specific criteria (target size, focus not obscured), tablet landscape and laptop widths.

## 15. Defect register (open)
| ID | Phase | Area | Description | Severity | Status / next step |
|---|---|---|---|---|---|
| D-01 | 2, 8 | Lessons | 32 of 38 lessons under 800 words; five divisions not expanded to the PcM standard; no interactive tools outside PcM | High | Open: division batches as done for PcM |
| D-02 | 3, 7 | Accuracy | 899 of 971 validated questions and the lessons of five divisions have no technical review; worked examples outside PcM not recomputed | High | Open: review per division with findings recorded |
| D-03 | 3, 5 | Exams | Forms overlap heavily (up to 70 of 97 items shared in PDD); three independent forms unavailable in every division | High | Open: expand banks with reviewed items; disclosed in the Blueprint coverage panel |
| D-04 | 5 | Case studies | Five of six cases have two exhibits and no project facts; PA, PPD, PDD and CE have no case at the pilot standard | High | Open |
| D-05 | 3 | Assessment | Recall-heavy banks (PDD 64% level 1); 27 objectives without a level-3 item | Medium | Open |
| D-06 | 7 | Codes, contracts | 139 code questions: 9 checked against ICC publications, none against the code text; AIA-only questions not yet counted by the audit tool | Medium | Open |
| D-07 | 7 | References | Handbook page citations in 5 lessons come from the contents of the learner's copy; one description (pa-building §12.2 as "programming") does not match the contents entry ("Quality Management in Schematic Design") | Medium | Open: re-inspect pages |
| D-08 | 7, 9 | Diagrams | 27 lesson diagrams not individually reviewed | Medium | Open |
| D-09 | 6, 10 | Security | API keys held in the browser for the session; no server-side proxy | Medium | Blocked: needs approval for a Worker secret and user authentication |
| D-10 | 10 | Accessibility, CI | No six-viewport sweep, WCAG 2.2 review or CI failure screenshots | Low | Open |
| D-11 | 9 | Learning system | Prerequisite map 26/82 concepts; no flashcard categories; planner stages unchanged | Low | Open |
| D-12 | 2 | PcM | pcm-risk repeats ethics content from pcm-ethics | Low | Open |
Closed in this programme with tests: F-001 to F-006 (AUDIT-FINDINGS.md); search unusable on phones; contrast and keyboard defects; refresh treated as another tab; unsupported files accepted by MIME type; slow recommendations with large histories.

## 16. Weighted evaluation (requested rubric, 1–5)
| Area | Weight | Rating | Reasoning |
|---|---|---|---|
| Curriculum completeness | 20% | 2 | Every objective has a lesson, questions and concepts, but only PcM is taught in depth; no standard cases outside PcM; banks below form needs (D-01, D-03, D-04) |
| Technical accuracy | 20% | 2 | No known uncorrected errors, and PcM plus all calculations were checked, but 93% of questions and five divisions of lessons are unreviewed; accuracy cannot be rated higher without that review (D-02, D-06) |
| Written lesson quality | 15% | 2 | PcM 4; other divisions 2 (short summaries) |
| Question bank and assessments | 10% | 2 | Strong structure and explanations; recall-heavy in PDD/PPD, overlapping forms, mostly unreviewed |
| Technical diagrams and interactive learning | 10% | 3 | 27 lessons have a diagram and PcM has 10 tested tools, but diagrams are unreviewed and other divisions have no tools |
| Adaptive learning and retention | 5% | 4 | Evidence rules, concept pages, correction path, retention and planning tested end to end; prerequisite map partial |
| AI tutor and reference library | 5% | 4 | Grounding, privacy, ingestion and failures tested; credential and provider limits documented |
| Examination simulations and case studies | 5% | 3 | Exam engine 5; case studies 2 |
| Security, privacy and persistence | 5% | 4 | Validation, rollback, migration, exclusions tested; no external review; browser-held keys |
| Performance, usability and reliability | 5% | 4 | Benchmarks and fix, offline, updates, multi-tab, accessibility checks; sweep incomplete |
**Weighted score: 2.55 of 5** (sum of weight × rating). The score is weighted towards content; it reflects that the platform is ahead of the curriculum it delivers.

## 17. Release gates (Phase 11 §38)
| Gate group | Result |
|---|---|
| Curriculum | Not met: instructional depth (D-01), unreviewed content (D-02) |
| Assessment | Partly met: keys structurally valid and calculations correct; independence of forms not met (D-03); case coordination met only for Fieldstone (D-04) |
| Adaptive learning | Met |
| Tutor and references | Met within documented limits (D-09) |
| Application reliability | Met (tests, build, data preservation, backup, recovery, PWA) |
| Security and usability | Met for critical/high security; accessibility checks automated; limits documented |
| Release preparation | Met: candidate identified, RELEASE.md (deploy, rollback), this report; approval outstanding |

## 18. Recommendation
**Not ready** for an unconditional production release: four high-severity curriculum and assessment items remain (D-01 to D-04). The candidate is nevertheless better than production c173720 in every measured respect (corrections F-001 to F-006, reliability, data safety). Releasing it as an interim update would be a decision to accept D-01 to D-08 explicitly; it does not meet the "ready" or "conditionally ready" definitions on its own merits.

## 19. Deployment and rollback
See RELEASE.md: build commands, Cloudflare Git deployment from `main`, release checks (CI green, preview opened, approval), rollback by Worker deployment rollback or revert, service-worker cache behaviour, snapshot and backup restore, schema compatibility in both directions.

## 20. Maintenance plan
- NCARB changes: re-check the ARE 5.0 Guidelines and item-type pages each time NCARB publishes an update; update objective text, weights and the exam-format notes; rerun `tools/inventory.cjs`.
- Codes and AIA documents: record the edition on every code or contract item (verify field); when an edition changes, list affected items with the audit tool and revise through ARE.KEYREV so earlier answers stop counting rather than being re-scored.
- Corrections: every finding goes into AUDIT-FINDINGS.md with evidence and commit; questions keep their IDs.
- Dependencies: Playwright, axe-core and pdfjs-dist are pinned in CI; update deliberately and rerun all suites.
- Data: never change the saved-state shape without a migration that is marked per record and tested in browser-data with an older fixture.
- Scope: after release, prefer accuracy and depth over new features.

## 21. Commits and CI
Programme commits on `phases-1-6-qa` include 0c819bb, a59f4e6, 85a711d, 252e252, 22d9e3a, ea150ba, 8631ed6, f33157c, 62a0b95, 6a28fa6, f98ed57, 509b1d6, alongside ChatGPT's 3ce5a93, 4d0b98b, 460d1ee, 8edb803. CI: https://github.com/lexiacobelli-LI/are-academy/actions/runs/48466896433
