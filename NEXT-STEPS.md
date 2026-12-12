# Next steps (kept current by each contributor)

Updated 2026-12-10 by Claude. See QA-ROADMAP.md for evidence and AUDIT-FINDINGS.md for corrections.

## Plan from 2026-12-12 (final completion sprint), in order
Baseline: 1cfff8a, CI passing. No new ChatGPT findings since PPD batch 1 (34 items); no PA report yet.
1. **Objective wording audit.** Read the Guidelines copy in the owner's Drive folder. Compare all 91 objective titles, the 12 revised on April 27, 2026 in particular. Update `ARE.OBJ` titles and the affected lesson text, keeping ids. Small; blocks the curriculum audit.
2. **Rewrite the 25 practice-only case items** so each needs at most two exhibits (library 10, clinic 6, rec 5, firehall 3, fieldstone 1). This is the cheapest way to add exam-format case items: already written and reviewed, only the exhibit dependency changes. Flag each rewritten item for re-review.
3. **Item supply, in batches of about 30 reviewed items.** Gap 486: PPD 142, PDD 146, PA 60, PjM 59, CE 59, PcM 20. Order: PDD and PPD thinnest objectives first (ppd-1.1, 5.1, 5.3; pdd-2.2, 2.4, 3.1, 3.3, 5.1), exam-format cases up to each division's NCARB cap, then stand-alone items. At about 30 items a batch, closing the gap takes about 16 batches.
4. **Per-objective curriculum matrix (91 rows):** lesson, diagram, worked calculation, misconception/trap, interactive tool, practice items, sources and verification. Measured from the app, not hand-filled. Then fill the gaps it shows, lessons and diagrams first.
5. **CA document exercises (sprint §6):** original fictional RFIs, submittals, pay applications, change orders and certificates, built on the firehall record.
6. **Student journey pass and acceptance matrix:** diagnostic → plan → lesson → exercise → review → practice → exam → remediation, on phone and desktop, with keyboard and recovery. Evidence goes into RELEASE-READINESS.
7. **Release candidate and manual UAT checklist** once the achievable criteria are met. Stop at the review gate.

Decisions needed from the owner:
- **PPD and PA review lane (237 items unreviewed):** ChatGPT has delivered 34. Keep the lane with ChatGPT, or let Claude review them?
- **The 1,470-item target:** release requirement, or a target with disclosed overlap meanwhile? Two disjoint forms per division need 980 items; the app has 984 overall but is short in PPD and PDD.
- **Sources:** the IBC 2021 chapters listed in SOURCE-REQUIREMENTS.md would let code-dependent items move from `internal` to `source`.

## CHECKPOINT: release-blocker program (resume here)
Last batch: 2026-12-11. CE, PDD and PjM items reviewed item by item; PDD and CE cases expanded (P1-4). Final completion sprint started 12-12: Phase 6 provenance/integrity done (e0791f2); case studies moved to the NCARB 2026 format (one or two resources). Exam-format batch 1 done (9 cases, 27 items; gap 486). **Next: PDD and PPD stand-alone items for the thinnest objectives (ppd-1.1, 5.1, 5.3 at 6; pdd-5.1, 4.x), then rewrite the 25 practice-only case items to two exhibits where possible.** Records are in source/src/review-ce.js and review-pdd.js; specs are in tools/review/.
**Next tasks, in order:**
1. ~~PjM item review~~ **Done 12-11**; ~~PcM item review~~ **Done 12-12** (review-pcm.js from tools/review/pcm_spec.py via run_review.py; Handbook printed page = PDF page − 20 throughout). Claude’s P1-1 lanes are complete. The 237 remaining items are PPD and PA, ChatGPT’s lane: at each sync, process new rows in REVIEW-CHATGPT-*.md into REVIEW-INTEGRATION-LOG.md before other work.
1a. ~~Contract relationship library~~ **Done 12-12** (src/lx-contract-lib.js): three-panel diagram (design-bid-build, CM at risk, design-build) in the pjm-contracts lesson with the AIA form on each line and tap-to-read clause notes; a “The AIA document on each line” section citing A201 §§1.1.2, 4.2.4, 5.3, 7.2.1, B101 §3.1.2, A133 §§3.1.3.2, 3.2.1, 3.2.8 and A141 §§3.1.4, 3.1.11.5; 9 scenario items q-pjm-r01..r09 (2 hotspots on the diagram), all source-checked. B133, B143 and A401 are named, not cited (texts not on hand). Next: CA document exercises (sprint §6), then coverage (3).
2. ~~PDD and CE case expansion~~ **Done 12-11** (src/lx-case-rec.js: 12 exhibits, 15 eligible; src/lx-case-fh.js: 11 exhibits, 20 eligible; tested in browser-pdd and browser-ce). Remaining for P1-4: independent review of cs-rec-5..16 and cs-fh-6..21 (listed in REVIEW-INTEGRATION-LOG.md).
3. **Coverage**, P1-3: build the deficiency matrix and author items for objectives under 8 eligible items: pdd-2.2, 2.4, 3.1, 3.3, 5.1; ppd-1.1, 1.2, 1.3, 3.2, 5.1, 5.3; pjm-1.1, 1.2, 4.1, 4.2; pa-4.7.
4. **Lessons**, P1-2: expand the PDD envelope and detailing lessons and the CE construction administration lessons, and record each lesson's review state.
5. ~~Exam breaks~~ **Done 12-11**: split breaks per the NCARB Guidelines (Oct 2026). A break after the allotment is used keeps the clock running; viewed items lock after every break. Tested in browser-release.

Do not repeat the audits. Measured state is in SOURCE-REQUIREMENTS.md and the RELEASE-READINESS.md blocker table.

## Final acceptance and release readiness sprint (2026-12-11)
Report: RELEASE-READINESS.md. Manual guide: USER-ACCEPTANCE-TESTING.md (39 tests, for Lexy). New suite: tests/browser-release.cjs.
Determination: conditionally ready for manual UAT; not ready for production. No P0; four P1 content blockers (unverified questions, unverified lesson text, coverage, thin PDD and CE cases) need verification work or Lexy's explicit approval to release as labelled provisional content.
Waiting on Lexy:
1. Run the UAT.
2. Decide P1-1 to P1-4 and the tutor credential model.
3. Approve the merge and deploy, or don't.

## Integrated student journey sprint (started 2026-12-11)
Report: LEARNING-EXPERIENCE-VALIDATION.md. Tests: tests/browser-profiles.cjs (10 fictional profiles), tests/browser-navigation.cjs.
Done in batch 1 (source/src/journey.js):
- diagnostic covers every section, with a report;
- a new student's plan starts with a diagnostic, and every step states its outcome;
- optional first-run setup;
- spaced review recommended after time away;
- case study and timed form recommended near the exam;
- remediation plan after timed forms;
- concept pages link their interactive tools.
Verdict: not ready for user acceptance testing (unverified items; Phase 6 privacy items).
Next:
1. Guided six-division pathway reusing existing cases.
2. Tools or exercises for the 24 concepts without one.
3. Keyboard and screen-reader walkthrough.
4. Items from OUTSTANDING.md §1–2.

## Assessment validation sprint (started 2026-12-10)
Details in ASSESSMENT-VALIDATION.md; per-item and capacity data in QUESTION-REGISTRY.json (regenerate with `BASE=… node tools/qregistry.cjs`).
Done in batch 1:
- Timed forms now use only official ARE 5.0 item types (MC, check-all-that-apply, hotspot), with no generated top-up and an explicit shortage.
- Quarantine mechanism, with quarantined items excluded from forms and from evidence.
- Form metadata stored on each attempt.
- Cross-route, history and cross-tab exam lock, with an interruption log and report note.
- New assessment test suite.
Measured: 1–3 non-overlapping forms per division; shortfall for the internal 18-form target is 731–1,602 eligible items per division; all six divisions are not assessment-ready.
Next: (1) verify unrecorded items, PDD and CE first; (2) hand-convert strong numeric items to MC; (3) author items for objectives under 8; (4) a real cognitive-level classification; (5) PDD and CE case content.

## Curriculum verification sprint (started 2026-12-10)
Baseline and method in CURRICULUM-VERIFICATION.md; per-objective data in CURRICULUM-REGISTRY.json (regenerate with `BASE=… node tools/registry.cjs`).
Verified: ARE 5.0 structure against NCARB's Guidelines (effective Oct 1, 2026). Fixed: case-study counts for PA, PPD, PDD, CE; PcM practice forms now separate (overlap 0/1/0, was 9/11/9).
Measured: 30/91 objectives meet the minimum coverage rule; 869/1,012 questions without a recorded verification status; PjM/PPD/PDD/CE forms overlap 24–67 items per pair.
Next, in priority order: (1) item-by-item review of unrecorded items, PDD and CE first; (2) analysis-level items for 51 objectives and items for 15 objectives under 8; (3) reviewed items to separate PjM/PPD/PDD/CE forms; (4) visuals for 28 objectives; (5) compare the 91 objective statements with the Guidelines.

## Six-division status (checked 2026-12-10, start of the final PcM sprint)
| Division | Status | Built in the sprints | Main open items |
|---|---|---|---|
| PcM | NOT complete | Pilot content; finance/fee/firm sections (earlier); final-sprint batch 1: guarded formula module, firm and cash simulators, margin vs markup, FORMULA-AUDIT.md | Organization, ethics, HR, marketing, contracts, risk/insurance and quality lessons; billing-rate/fee/staffing/profitability tools; go/no-go, contract-review, ethics, insurance and management exercises; Fieldstone EX expansion; bank audit; journey test; report |
| PjM | NOT complete | Tools, 6 lesson expansions, Harbourview 12 exhibits | Bank review (151), analysis items, separate forms, journey test, report |
| PA | NOT complete | 6 tools, 13 drawings, library case 14 exhibits, bank audit, journey test, report | Existing-building lessons, 5 drawing types, analysis items for 7 objectives, flashcards/tutor links |
| PPD | NOT complete | Batches 1–2 (structure; environment/envelope) | MEP, life safety, lighting/acoustics/LCC, case, bank, journey, report |
| PDD | NOT complete | Batch 1 (detail library and viewer) | Thermal tools, assembly builder, flashing/coordination/takeoff/sequencing/spec exercises, more details, drawing-set case, bank, journey, report |
| CE | NOT complete | Batch 1 (payment calculator, change tool, workflows, 3 documents) | Simulators, document library, case, progressive simulation, bank, journey, report |
Concurrent contribution reconciled: ChatGPT commit 4e7098b corrected the PPD worked example's scaling statement (tributary dimensions and beam moment); accepted and synced into the working copy.

## Division status (checked 2026-12-10, start of the CE sprint)
- PjM, PA, PPD and PDD are all NOT complete (open items listed in their sections below). PDD has batch 1 only (detail library and viewer).
- CE baseline (built app): 6 lessons (ce-admin, -payment, -observation, -claims, -changes, -payapps), 3 diagrams, 0 interactive tools, 152 stand-alone questions over 12 objectives, case-firehall with 2 exhibits and 5 questions; forms need 70 stand-alone items each. No elementary-school case exists; case-firehall will be expanded.
- CE batch 1 done: payment application calculator (matches cs-fh-1), change-mechanism decision tool (7 scenarios), 5 workflow diagrams, 3 fictional documents (change order, directive, RFI with response).
- CE next: RFI and submittal simulators, bid evaluation, observation simulator with PDD details, testing exercise, punch list and closeout simulator, document library (bid form, minutes, submittal log, field report, nonconforming work notice, test reports, punch list, closeout checklist, warranty log), procurement and contractual-relationship diagrams, case-firehall exhibits, progressive simulation, bank audit, 19-step journey, report.

## Division status (checked 2026-12-10, start of the PDD sprint)
- PPD: NOT complete. Done: batches 1–2 (structure; environment and envelope). Open: batch 3 MEP (mechanical comparison, HVAC/electrical/plumbing diagrams), batch 4 life safety (egress exercise), batch 5 lighting/acoustics/life-cycle cost, case-cedar expansion, bank audit, 17-step journey test, completion report.
- PDD batch 1 done: control-layer detail viewer with 4 coordinated details (floor line/shelf angle, base of wall, parapet, window sill), 8 toggleable categories, 18 failure scenarios; sections in pdd-envelope and pdd-roofing.
- PDD next: temperature-profile and parallel-path thermal calculator, thermal bridge explorer, assembly builder, flashing exercise, drawing coordination exercise, takeoff calculator, sequencing and specification exercises; more details (curtain wall, metal panel, roof drain, foundation waterproofing, interior rated/acoustic partitions, firestopping); case-rec drawing set; bank audit; journey test; report.
- PDD baseline (built app): 7 lessons (pdd-envelope, -specs, -sizing, -docs, -firerated, -roofing, -mepsizing), 6 diagrams, 0 interactive tools, 153 stand-alone questions over 17 objectives, case-rec with 2 exhibits and 4 questions; forms need 97 stand-alone items each.

## Division status (checked 2026-12-10, start of the PPD sprint)
- PcM: item-by-item review done 12-12 (55 source, 7 calc-checked, 83 internal; 39 earlier records kept).
- PjM: NOT complete (see below).
- PA: NOT complete (see PA-COMPLETION-REPORT.md: existing-building lessons, 5 drawing types, analysis items for 7 objectives, flashcards/prerequisites/tutor links).
- CI green at 2b65da3; no ChatGPT commits since.

## PPD completion sprint (started 2026-12-10)
Baseline measured in the built app: 7 lessons (ppd-egress, -envelope, -siting, -systems, -integration, -heightarea, -access), 4 diagrams, 0 interactive tools, 153 stand-alone questions over 17 objectives (6–22 each), case-cedar with 2 exhibits and 6 questions; full forms need 85–97 stand-alone items each.
Done (batch 1): load path explorer, tributary area calculator, structural system selector; lateral systems, diaphragm and span diagrams; ppd-systems sections with a worked example.
Done (batch 2): solar shading simulator, envelope calculator; thermal bridging, compactness, passive solar, cross and stack ventilation, daylight drawings; ppd-envelope and ppd-siting sections with 2 worked examples; F-012 fixed.
Next: batch 3 MEP (mechanical comparison, HVAC, electrical, plumbing diagrams); batch 4 life safety (egress exercise, separation and travel-distance diagrams); batch 5 lighting, acoustics, life-cycle cost; case-cedar expansion; bank audit; journey test; report.

## PjM status (checked 2026-12-10, start of the PA sprint): NOT complete
Done and tested: tools (CPM, earned value, budget/staffing, delivery comparison), 6 lesson expansions, 5 diagrams, Harbourview case with 12 exhibits and 12 questions. CI green at a147d40.
Outstanding, in priority order: (a) item-by-item review of the 151 stand-alone PjM questions, with findings recorded; (b) level-3 items for the 5 objectives without one; (c) three non-overlapping forms (current forms share 24–34 items); (d) PjM 16-step journey test; (e) PjM completion report. PjM must not be reported complete until these are closed.

## PA completion sprint (started 2026-12-10)
Baseline measured in the built app: 6 lessons (pa-zoning, pa-program, pa-site, pa-building, pa-existing, pa-budget), 532–799 words each plus 1,431 words of deeper sections in deep-pa.js; 4 diagrams; 0 interactive tools; 0 structured worked examples; 152 stand-alone questions across 16 objectives (6–12 each); 2 cases (case-library, case-cedar) with 2 exhibits each.
Done (batch 1): zoning capacity calculator, grading exercise, zoning-vs-code, FAR, capacity plan/section, contour plan and site section drawings; sections in pa-zoning and pa-site with 2 worked examples.
Done (batch 2): programming calculator, adjacency exercise, site-analysis explorer, site comparison; net-to-gross, bubble, sun-path, shading and site-analysis drawings; 3 worked examples.
Done (case): case-library expanded to 14 coordinated exhibits (EX-01..EX-14) and 10 multi-exhibit questions (cs-lib-6..15); cs-lib-1..5 ids and keys kept.
Done (bank): all 152 stand-alone PA items read and screened; 20 distractor sets rewritten, 2 stems clarified (F-009, F-010); 14 sibling groups; 14 new applied items (166 total); PA forms overlap 0/4/6 (F-011).
Done: 10 section-3 items (forms overlap 0/1/0); PA 16-step journey test (tests/browser-pa-journey.cjs, in CI); PA-COMPLETION-REPORT.md.
PA status: NOT complete (see the report). Next, in order: (1) expand pa-building and pa-existing (existing conditions, adaptive reuse, structure and systems, accessibility deficiencies, hazardous materials, historic, feasibility) with worked examples; (2) floodplain, watershed, accessibility route, existing-building and comparative site drawings; (3) analysis/judgement items for pa-1.3, 2.1, 2.3, 4.2, 4.4, 4.6, 4.7 (4.7 to 9+ items); (4) flashcards, concept prerequisites and tutor-link checks for the new PA material. Then re-run the report and move to PPD.
Earlier plan (done): programming calculator, adjacency exercise, site-analysis explorer, site comparison, sun/wind/drainage diagrams; case-library expanded to EX-01..EX-14; question audit and applied items; PA journey test; PA completion report.

## PjM completion sprint (history)
1. Done: scheduling, earned value, budget/staffing tools and lesson sections (batch 1).
2. Done: delivery-method comparison tool; contract map, QA/QC and change-management diagrams; new sections in pjm-contracts, pjm-quality, pjm-changes, pjm-agreements (batch 2).
3. Done: Harbourview Clinic case has 12 coordinated exhibits (EX-01 to EX-12) and 7 new multi-document questions (cs-cl-6 to 12); cs-cl-1 to 5, their IDs and keys kept.
4. Next: item-by-item review of the PjM bank (151 stand-alone items), corrections recorded, level-3 items for the 5 objectives without one, new applied items toward three forms (75-item forms need about 225 reviewed non-case items).
5. Then: PjM journey test (diagnostic → lesson → tools → correction → reassessment → retention → case → timed exam → plan → backup) and the PjM completion report.

## Coordination
ChatGPT has been editing lesson text and explanations in lessons-*.js, deep-pjm.js, qx-pjm.js and reference.js. Claude adds new material in separate files (lx-pjm-*.js, cases) and edits shared files only for recorded corrections. Pull before every commit.
