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

| Division | Lessons | Lesson words (min/median/max; corrected below) | Objectives | Objectives < 10 questions | Questions | With verify record | Concepts | Cases (exhibits/questions) |
|---|---|---|---|---|---|---|---|---|
| PcM | 6 | 229 / 436 / 1,947 | 12 | 2 | 167 | 20 | 11 | Fieldstone 8/10 (pilot standard); Clinic 2/5 |
| PjM | 6 | 237 / 318 / 360 | 17 | 12 | 152 | 0 | 1 | Clinic 2/5; Firehall 2/5 |
| PA | 6 | 191 / 311 / 336 | 16 | 8 | 152 | 0 | 0 | Library 2/5; Cedar 2/6 |
| PPD | 7 | 252 / 356 / 513 | 17 | 13 | 153 | 0 | 0 | Library 2/5; Rec 2/4; Cedar 2/6 |
| PDD | 7 | 218 / 298 / 384 | 17 | 11 | 153 | 0 | 0 | Rec 2/4 |
| CE | 6 | 219 / 377 / 487 | 12 | 2 | 152 | 0 | 0 | Firehall 2/5 |

Findings
- Correction (same day): the word counts above missed worked examples, mistakes and "go deeper" sections, and wrongly reported no diagrams. Using the quality report's own lesson measure: median words per division PcM 688, PjM 464, PA 489, PPD 504, PDD 441, CE 443 (pilot 1,947); 26 of 38 lessons have a diagram. Lessons are short of the pilot standard but not summaries. Phase 2 remains the largest outstanding body of work.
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

## Batch evidence (Claude)
- Phase 1 (0c819bb, test fix f2c… see log): page search box for phones; dashboard adds accuracy (30 days), retention reviews due, practice exams and next exam, defined separately; keyboard access to scrollable regions; warn colour to AA contrast; #progress alias. tests/browser-phase1.cjs (routes and safe buttons, focus order and indicators, search, dashboard measures, axe WCAG 2 A/AA on 14 routes, desktop and phone) passed in CI run 48443542644.
- Phases 3/5 bank and exam integrity: answer-key revision policy implemented (bank.js; earlier answers kept as recorded, excluded from evidence, noted in question history; ARE.KEYREV is empty: no key has been changed). All 28 calculation items recomputed and marked calc-checked; five rely on code values (occupant load factors, egress-width factors, fixture ratios, 1:20 threshold) not checked against code text. Near-duplicate check added to the quality report: one pair (q-ce-x17 / q-ce-z10, retainage with different figures; acceptable as variants). Existing structural checks: every validated question has an explanation, per-option rationale, lesson link and reference. tests/browser-exam.cjs: 65-item PcM form, tutor blocked and cannot be opened, no feedback before submission, stable order/position/clock after reload, confirmation and single result, tutor restored afterwards.
- Not done in this batch: item-by-item expert review of the 929 validated questions (keys, defensibility, outdated requirements). That review needs to be recorded question by question and is scheduled division by division alongside the Phase 2 lesson work.
- Phase 4 concept taxonomy (cx-all.js): 82 concepts across six divisions (PcM 20 incl. the 11 pilot concepts, PjM 13, PA 13, PPD 12, PDD 12, CE 12); every objective has at least one concept. Rule-based mapping: a question joins a concept only when its primary objective is one of the concept's objectives and its stem, key or explanation matches the concept's terms; pilot questions keep explicit mappings. Validated questions mapped: PcM 76%, PjM 88%, PA 84%, PPD 81%, PDD 88%, CE 93%. Spot check of 20 random mappings: 19 sensible, 1 missed (fixed by adding terms). Mapping is automated and not individually reviewed. Retention scheduling, concept recommendations and the analytics concept table now work in all divisions. Division pages show section → objective → concepts with status, question count, lesson and practise links. Flashcards, notes and diagrams are not yet linked to concepts. tests/browser-concepts.cjs added; axe scan now waits for route transitions to finish.

## Privacy follow-up (2026-12-09)
- [CI 48446022512](https://github.com/lexiacobelli-LI/are-academy/actions/runs/48446022512): completed successfully at a59f4e6. Run 48447888102 at 85a711d was in progress when inspected.
- 4d0b98b: selected private excerpt requests now omit persistent user turns as well as assistant turns, send only the current chat turn rather than previous conversation, and clear unsaved excerpt form fields when clearing references. Existing historical logs are not retroactively deleted. Course context and selected excerpt still go to the provider. New behavior awaits CI and dedicated browser regression tests; secure provider architecture and document ingestion remain outstanding.

## Phase 6 tutor and reference library (Claude, 2026-12-09)
Verified against the code before changes (not from reports): grounded tutor rules with injection guard; lesson retrieval with [L1]-[L3] labels and invented labels replaced; flashcard drafts saved only on explicit action, duplicates refused; private excerpts require authorization and a location, are session-only, sent only for one selected request and kept out of tutor history (ChatGPT 3ce5a93, 4d0b98b); API keys stripped before localStorage; tutor blocked during exams.
Added (refs6.js, tutor.js, views.js, design.css):
- Reference Library → My sources: load PDF (text layer, pdf.js 3.11.174 from cdnjs on first use), .txt and .md after confirming authorization. Metadata kept per passage: title, issuing organization, edition, publication date, jurisdiction, page (PDF pages; form feeds or "Page N" lines in text), section (Markdown headings and Chapter/Section/numbered headings). Session only: never saved, synced, backed up or exported. Passage search with highlighted results labelled "user-supplied"; "Ask the tutor about this passage" prepares that passage for the next request only.
- Tutor answers carry links built from app data, not model output: lesson or lesson section, diagram, interactive tools, formulas, concept practice, similar question.
- Flashcard drafts are editable (front and back) before saving.
- Fix: source labels in the tutor log kept their original [L] numbers when a source was filtered.
Evidence: tests/browser-tutor.cjs with a mocked provider (no paid requests): authorization refusal; PDF pages 1-3 and section 1004.5 kept; text pages and Markdown sections kept; unsupported type refused; search returns page and section; markup in a document shown as text; documents absent from storage; private request carries one turn, labelled data, metadata and the injection rule; private question, answer and passage absent from tutor history and localStorage; selection resets; model HTML escaped, no script execution; invented [L7] flagged; lesson [L1] retrieved; links include lesson, interactive tool and concept practice, and Diagram for lessons with a diagram; calculator link scrolls to the tool; cancelled request leaves no stored answer; drafts not auto-saved, edited front saved, unchecked card skipped, duplicate refused; Clear all removes documents and prepared passages; API key absent from localStorage; no tutor request possible during an exam.
Limitations (documented, not solved):
- No server-side credential handling: a Gemini or OpenAI-compatible key lives in browser memory for the session. A Worker-side proxy would need a stored secret plus user authentication; not built without approval.
- Text sent to an external provider is subject to that provider's retention; the app cannot delete it there.
- Scanned PDFs without a text layer are refused (no OCR). The PDF reader is fetched from cdnjs the first time it is used (needs a connection; third-party script).
- Loaded sources are lost on reload by design; there is no persistent private library.
- The Claude-in-Claude provider path cannot be exercised in CI; tests use a mock.
Phase 6 status: major workflows tested end to end with a mocked provider; live-provider behaviour not tested in CI.

## Stage 3 technical curriculum audit (started 2026-12-09)
- Inventory: tools/inventory.cjs writes AUDIT-INVENTORY.md (by division and objective: lessons with words/diagram/example/tools/formulas/refs, concepts, questions by cognitive level, case questions, code/contract questions, verification class, gaps). Rerun after each batch.
- Measured (this commit): 38 lessons; 929 validated stand-alone questions; 35 case questions; 81 concepts (the earlier "82" double-counted one shared concept); 6 cases; 26 lessons with a diagram; 38 with a worked example; 85 lesson formulas; 7 interactive tools; 200 glossary terms. Gaps across 91 objectives: lesson depth under 800 words 84; no level-3 question 30; no diagram 3; objectives whose code/contract questions are unverified 33. 139 questions name a model code or standard (QA.isCode; AIA-only questions are not yet counted by that check).
- Verification classes now in use: automated checks only; calculation recomputed; coordinated fictional exhibit; technical review (AI); checked against issuer publication (new: ICC/AIA/NCARB publication that states or reproduces the provision, location recorded); primary-source verified (code or contract text itself; none yet).
- Checked against issuer publications (bank.js ARE.VREG): 9 questions (q-ppd-01, -03, -10, -n01, -w11, -w12, -w13, -x09, -y09) against ICC's 2021 IBC Means of Egress training document and ICC's 2021 public comment agenda reproducing Table 1004.5. No discrepancies found.
- Not checkable from the ICC egress document (values not shown there): Table 1017.2 travel distance, Table 1020.3 corridor width, §1011 riser/tread/headroom, §1014 handrail height, Table 1006.2.1 Group B one-exit limit, Table 1006.3.3 exits per story. A reasoned review found no errors in these items, but they remain "automated checks only" until a source is inspected.
- Discrepancy register: none found so far. ARE.KEYREV remains empty.

### Continuation point
1. Continue issuer/primary checks on the remaining 130 code questions, grouped by provision (occupancy classification §303–§312, egress tables, stairs §1011, accessibility ICC A117.1/ADA, energy IECC, plumbing Table 2902.1), then AIA questions (A201/B101/A101 time limits and roles; identify them with a contract-document check added to QA).
2. Add level-3 questions for the 30 objectives with none (listed as "no level-3 items" in AUDIT-INVENTORY.md).
3. Stage 4 lesson expansion, starting with the objectives flagged "lesson depth" in the division with the most exam weight per gap (PPD/PDD first), using the PcM delivery lesson structure.
4. Stage 6 cases: PjM case to the Fieldstone standard.

## Curriculum batch PcM-1 (Claude, 2026-12-09)
Why PcM first: the learner's first scheduled exam is PcM.
Counts: lessons audited 6 (pcm-finance, pcm-fees, pcm-firm, pcm-ethics, pcm-risk; pcm-delivery pilot previously reviewed); lessons improved 2 (pcm-finance 688 → 1,320 words; pcm-fees 409 → 1,053 words, both including go-deeper sections); new lesson sections 6; technical errors corrected 2 high + 2 high format statements + 2 medium (F-001 to F-005) and 1 accessibility defect (F-006), see AUDIT-FINDINGS.md; diagrams developed 2 (revenue flow, billing-rate build-up); worked examples developed 2 (structured: problem, given, required, assumptions, method, steps, result, interpretation, errors, practice) plus 1 corrected; interactive tools developed 2 (firm health, billing rate); questions audited 0 item-by-item in this batch; questions added 4 (level 3: q-pcm-b101 to b104, one each for pcm-1.2, 1.4, 4.1, 4.2, all mapped to concepts); concepts tagged: new questions auto-mapped; references verified 0 new.
Tests: tests/browser-curriculum.cjs (new): no lesson promises retired formats; new sections and diagrams render; calculators match hand-computed results (NOR $1,950,000, overhead 1.70, break-even 2.70, net multiplier 3.48, profit $438,000 at 22.5%; below-break-even and pass-through-exceeds-revenue cases; billing rate $125.41, DPE $54.12, break-even $106.60, multipliers 3.06 and 2.32, profit-zero case equals break-even); corrected fee $224,400; new questions level 3 with valid keys, per-option rationale, concept mapping and no medium/high QA findings; axe clean on both lessons; go-deeper save works outside summary. All seven suites pass locally (phase 1, exam, concepts, tutor, curriculum, smoke, unit).
Coverage classification for PcM: AUDIT-FINDINGS.md (3.2 comprehensive; 1.3, 1.4, 2.1, 2.2, 3.1, 3.3, 4.1 adequate; 1.1, 2.3 insufficient; 1.2, 4.2 introduced).
Next in PcM: expand pcm-firm (objectives 1.2, 2.3, 4.2: employment and workplace regulation with scenarios; strategy with a worked business-plan example; how processes differ by project type), item-by-item review of the 167 PcM questions, and the Harbourview Clinic case to the Fieldstone standard.

## Curriculum batch PcM-2 (Claude, 2026-12-09)
Counts: lessons improved 1 (pcm-firm 556 → about 1,750 words with three new sections); diagrams 1 (pipeline); worked examples 2 (overtime owed; pipeline); interactive tools 1 (pipeline calculator); questions added 3 (q-pcm-b105 calculation L2 for 1.1, b106 strategy L3 for 2.3, b107 project-type L2 for 4.2); concepts added 1 (staffing-capacity); technical errors found 0. Tests: browser-curriculum extended (pcm-firm sections, diagram, overtime example, pipeline calculator default 7.2 months / 0.83 wins / 4.2 proposals, 15% win rate gives 5.6, short-backlog warning, axe on pcm-firm); all suites pass.
PcM coverage now: 3.2 comprehensive; all other 11 objectives adequate (AUDIT-FINDINGS.md). Remaining PcM work: item-by-item review of the PcM bank (167 + 7 new), Harbourview Clinic case to the Fieldstone standard, and objective-level references inspected at source.
Next division: PjM (12 of 17 objectives have fewer than 10 questions; median lesson 464 words).

## Phase 9 integrated learning cycle: pilot (Claude, 2026-12-09)
Status of earlier phases at start (verified by the CI suites, not reports): Phases 1, 3/5 integrity, 4 concepts, 6 tutor/reference have passing browser tests; Phase 2/7/8 curriculum work is incomplete beyond PcM (see AUDIT-FINDINGS.md and the inventory) and continues alongside this phase.
Audit of the learning path before changes: wrong answers already had inferred/confirmed mistake reasons and next-step buttons, but nothing worked at concept level; no concept review; diagrams only inside lessons; no prerequisite or cross-division map; no correction sequence; no session summary distinguishing activity from evidence; several mistake causes missing.
Implemented (cycle9.js, views.js, cx-all.js, design.css):
- Diagram registry ARE.DIAGRAMS: stable id, title, concepts, objectives, purpose, assumptions, verification status, lesson and element. 3 curated entries (revenue flow, billing rate, pipeline) and every lesson diagram auto-registered (27). Rendered from the lesson source, not copied.
- Concept review page #concept-<id> for all 82 concepts: objectives, evidence and retention status, prerequisites and related concepts (with division labels), exact lesson sections, worked examples, diagrams, formulas, misconceptions (lesson mistakes and question misconceptions), the learner's recent mistakes with the chosen option's rationale, flashcards and glossary terms, practice and tutor buttons. Concept names on division pages link to it.
- Prerequisite/related map ARE.CREL for 26 concepts, including cross-division links (PcM–PjM fees and budgets, PjM–CE agreements and changes, PA–PPD site and climate, PPD–PDD envelope and systems, PDD–CE specifications and submittals). A weak prerequisite is recommended before the struggling concept. Relations never award evidence.
- Correction pathway (#concept-<id>~fix): principle, the learner's chosen answer and its rationale, diagram/worked example/lesson section, then two different questions (never the missed one), with retention scheduled by the existing concept scheduler.
- Mistake reasons added: wrong formula or method, units, drawing/exhibit, contract interpretation, code application, missed exception, unsupported assumption, time pressure; each maps to a real next step.
- Session summary for practice, review and correction sessions: time, answered, independent answers and accuracy, concepts, remaining weak concepts, reviews scheduled, next recommendation; states that completion is activity, not evidence.
- Tutor links include the concept review for the current question.
- Pilot concept break-even (and billing-rate, staffing-capacity) linked to the exact PcM batch sections.
Evidence: tests/browser-journey.cjs (new) passes: new student gets a PcM diagnostic; confident wrong answer in the practice screen offers correction and concept review; correction page shows principle, chosen answer and rationale, the registered diagram rendered from source, and the pcm-finance#pf-why section; two new questions excluding the missed one; the correction session survives a reload; both answered independently; summary reports independent evidence and separates activity; retention scheduled, and when due appears as a recommendation with a reassessment preferring an unseen question; weak prerequisite recommended; correct guess leads to a check activity; PjM earned-value answers leave PcM competency and the related PcM concept unchanged; tutor links to the concept review; concept review pages complete (lesson link, practise) for one concept in each of the six divisions; axe clean. All other suites pass.
Not yet done in Phase 9 (outstanding acceptance criteria):
- Today's Plan (follow-up commit): a confident-wrong question that maps to a concept becomes a "Correct a misconception" step opening the correction pathway, and that concept's questions are removed from the re-ask step; the learning step points to the exact section of a concept with a gap. Tested in browser-journey.cjs. Still missing: diagram/interactive steps chosen by need, and a whole-day summary (session summaries exist).
- Curated diagram metadata only for 3 diagrams; 27 lesson diagrams are auto-registered as "Not individually reviewed" and associate with concepts by objective.
- Flashcards are linked to concepts by objective and terms only; no category field yet.
- Prerequisite map covers 26 of 82 concepts.
- Planner stages and division-level dashboard measures are unchanged from Phase 4 and Phase 1.

## Reference import hardening (2026-12-09)
- Baseline [CI 48462045366](https://github.com/lexiacobelli-LI/are-academy/actions/runs/48462045366) passed at 62a0b95 (Phase 9 correction and section-level plan).
- 460d1ee: cap file size at 25 MiB and PDF extracted text at 2 million characters, release PDF loading task in finally, recheck document count after async extraction, invalidate pending imports when sources are cleared. Limits are implementation choices, not validated device capacity. Extraction may continue until completion after clear, but cannot repopulate the library. New CI and dedicated boundary/race tests outstanding.

## Phase 10 reliability (Claude, 2026-12-09)
Baseline: CI green at 8edb803 (ChatGPT's import hardening: 25 MiB file limit, 2M-character PDF text limit, pdf.js task cleanup, clear invalidates pending imports). Verified in code before building on it.
### Batch A: reference ingestion (6a28fa6)
Added: one import at a time; Cancel button (also stops PDF page reading); empty files, duplicate documents (size + content fingerprint) and known unsupported extensions refused regardless of MIME type (defect found by the tests: a .docx labelled text/plain was accepted); password-protected and malformed PDFs get specific messages; missing edition/jurisdiction reported, not invented; limits shown in the UI. tests/browser-ingest.cjs: 20 checks pass (valid PDF/Markdown/text, duplicate, empty, unsupported, malformed, password-protected, image-only, 26 MiB file, 2,000,001 characters, unauthorized, concurrent import, clear during import, cancel, limits shown, injected markup inert, nothing in storage or backups). Limitation: scanned/image-only PDFs are refused (no OCR).
### Batch B: data integrity, backup/restore, performance (this commit)
Storage audit (documented in data10.js): localStorage mirror and IndexedDB primary copy of the state; session in both; daily and pre-import snapshots (10 kept) in IndexedDB; optional account sync inside Claude; AI settings without keys, layout prefs in localStorage; keys and authorized sources memory-only. No unnecessary duplication beyond the deliberate mirror. Migration audit: one data migration (option-order remap, optmix.js) marks each answer v2 and is idempotent; new answers are written with v2.
Changes: backup format 2 (format, counts, explicit exclusions; format 1 still accepted; newer formats refused with a message); validation before restore (damaged answers, duplicates, damaged cards/results/sections removed with plain warnings; unknown questions kept and reported); preview comparing backup and current counts; restore takes a snapshot, verifies the answer count and rolls back automatically on failure; files over 50 MB, invalid JSON and unreadable files change nothing; "What a backup includes" panel.
Performance: concept↔question lookups were recomputed by scanning the bank on every call; now cached per question and indexed per concept, rebuilt when the bank size changes, verified identical for all 82 concepts. Measured in headless Chromium on the CI-class sandbox (not a real device) with 6,000 answers, 300 notes, 400 cards, 40 exams: recommendations 536 → 10–17 ms; dashboard render 539 → 30 ms; app ready 1,062 → 518 ms; competency 4 ms; export 7 ms (565 KB); validation 12 ms; restore 54 ms.
tests/browser-data.cjs (fresh browser profile per fixture): new user; format-1 save with old option order (60 answers kept, all marked, choices remapped, idempotent across reload, notes/bookmarks/exam/cards/flags/old single exam date kept); export–validate–restore round trip keeps answers and competency; heavy user round trip keeps answers, cards and imported glossary; damaged backups refused or cleaned with warnings; simulated restore failure rolls back every answer; invalid JSON through the UI changes nothing; preview compares counts; confirmed restore applied with a snapshot; backups exclude keys and private passages. All other suites pass (journey, curriculum, concepts, exam, tutor, ingest, phase 1, unit, legacy t3/t4/t6).
Next (Phase 10 remaining): exam recovery in a second tab and after tab inactivity; PWA offline and update behaviour (service worker, cache versioning, no forced refresh during an exam); responsive sweep at six viewports; CI failure artifacts (screenshots); release-candidate and rollback documentation.
### Batch C: offline, updates, multi-tab exams, release documentation (this commit)
Audit: the service worker serves the app network-first with a cache fallback and never forces a reload; cache names change with every build and old caches are deleted on activation. Missing before this batch: any offline or update notice, and protection against the same exam running in two tabs (both wrote the same session; both could submit when time expired).
Changes (pwa10.js, views.js, design.css): offline notice naming what works and what needs a connection; the tutor says it is offline instead of failing generically (local Ollama providers still allowed); update notice when a new version installs, never during an exam, offered after it ends, no forced reload; one tab per active exam: the owning tab keeps a heartbeat, other tabs show a notice, dim the exam and can take it over (reloading the saved session first); only the owning tab can submit. Defect found and fixed during testing: after a refresh the page looked like another tab for 8 seconds and could not submit; tabs now keep their identity in sessionStorage and release ownership on pagehide.
tests/browser-pwa.cjs (real service worker on localhost): offline reload serves the app; offline notice; lesson and practice work offline; tutor offline message; notice clears online; no update prompt or reload during an exam; refresh during an exam is the same tab; a second tab is warned and can take over; the first tab then shows the notice; the non-owner tab does not submit on expiry; the owner submits once (exactly one result); update offered after the exam.
RELEASE.md: build reproduction, CI commands, deployment path (Cloudflare Git integration from main, built from source), release-candidate checklist, rollback table including data compatibility.
Phase 10 acceptance status: data integrity, ingestion limits, tutor privacy (Phase 6 tests), exam recovery including multi-tab, performance benchmark and bottleneck fix, offline and update behaviour, release and rollback documentation: done with evidence above. Not done: a six-viewport responsive sweep beyond the existing desktop/phone/tablet checks; WCAG 2.2-specific review beyond axe 2.1 A/AA rules; CI screenshots or traces on failure; network-interruption and rate-limit tutor cases beyond the offline check; memory/resource measurement for exhibits and PDFs. Curriculum gaps outside PcM remain (AUDIT-FINDINGS.md, AUDIT-INVENTORY.md).

## Phase 11 final evaluation (Claude, 2026-12-09)
FINAL-REPORT.md written from fresh measurements at 509b1d6. Recommendation: Not ready for unconditional release (open high items D-01 lesson depth outside PcM, D-02 unreviewed content, D-03 overlapping exam forms, D-04 thin case studies). No open critical defects. Weighted evaluation 2.55 of 5 on the requested rubric. Feature development stopped; the remaining work is curriculum (division batches like PcM-1/2), technical review and case studies. Production deployment awaits explicit approval.


### 2026-12-10 — PjM instructional correction batch
- Baseline CI 48468961532 passed at ea83e1d. Commit 40441b5e expands scope-change instruction, qualifies fee-budget assumptions and additional-service statements, and contrasts earned-value forecasts under different remaining-work assumptions.
- Arithmetic checked independently: 24×150 + 16×90 + 1200 = 6240; alternative EAC = 34000 + 60000 − 30000 = 64000. No primary contract source inspected; contractual content remains subject to edition/agreement verification.
- New commit CI pending at time of entry; no local browser/build execution. Next: review remaining PjM agreement and scheduling content, associated questions, and case exhibits. Preserve IDs and historical evidence.


### PjM scheduling batch — 2026-12-10
- `cd8994b`: added a four-activity CPM forward/backward-pass worked example to the existing pjm-schedule lesson; qualified float ownership and changing critical paths. Arithmetic checked: paths 3+5+2=10 and 3+4+2=9; survey total float 1 day. General scheduling principles, not primary-source verified contractual guidance.
- Baseline d1384c9 CI run 48479060671 succeeded; new commit CI not yet verified. No local browser/build execution in this batch.
- Outstanding: review related assessment keys, scheduling visuals, PjM case exhibits, remaining curriculum and primary sources. No IDs or persistence schema changed.

### PjM scheduling assessment follow-up — 2026-12-10
- Baseline 528a40b CI passed: https://github.com/lexiacobelli-LI/are-academy/actions/runs/48495037286 .
- 742bd917: corrected two existing assessment explanations in qx-pjm.js: qualified zero/negative float and removed the absolute claim that contractors cannot participate during design. Stems, answer keys and ordering unchanged. Reviewed the qy-pjm.js network example: max(5+3,6)+2=10 days; float example 14−10=4 days. Internal arithmetic/reasoning review only; no primary sources inspected.
- New CI pending; no local build or browser execution. Remaining: scheduling visual, case exhibits, wider question review and outstanding Phase 6 verification.


### 2026-12-10 — PjM reference consistency
- Updated scheduling glossary and formula assumptions in `source/src/reference.js` (commit `0a1762ac0606ea346994e1cf42e13a0afd916f2c`): critical path, total/free float, included reimbursables and EAC forecast conditions. Existing lesson links and formula names preserved.
- Baseline CI: [48503952534](https://github.com/lexiacobelli-LI/are-academy/actions/runs/48503952534), success on `36fcae5`. New commit CI not yet verified; no local build/browser tests executed. Internal consistency review only; primary-source verification outstanding.
- Existing ingestion browser suite already covers file limits, concurrent imports, cancellation and clearing pending imports; further privacy/tutor integration and curriculum-wide verification remain outstanding. Next: verify new CI, then strengthen deterministic privacy regression coverage or coordinated PjM case-study exhibits.

## PjM completion sprint, batch 1 (Claude, 2026-12-10)
Reconciled first: ChatGPT's 8 PjM commits (scope-change instruction, CPM forward/backward-pass example, qualified float and agency-review explanations, glossary and formula assumptions) pulled and kept; they were text edits without local browser runs. This batch adds what they did not cover.
Coordinated project for all PjM material: Harbourview Clinic fit-out (the existing PjM case): $240,000 stipulated sum, $60,000 consultants, 15% target profit, $120/h blended labor cost rate, CD labor budget $61,200 (510 h).
Implemented (lx-pjm-b1.js, design.css): CPM simulator (8-activity CD/permit/bid network; ES, EF, LS, LF, total and free float, critical path, live network and Gantt, explanation of what changed, ties and near-critical paths flagged); earned value calculator (PV, EV, CV, SV, CPI, SPI, three EAC methods with assumptions, live S-curve); project budget simulator (fee, consultants, reimbursables, target profit, phase share, contingency, staff hours and cost rates). pjm-schedule: new sections on reading networks, total vs free float, a structured scope-change/critical-path example, earned value with a structured Harbourview example. pjm-delivery-docs: staffing plan section with a structured example. 
Corrections: F-007 (high) profit counted twice when converting labor budgets to hours with billing rates, in a lesson, its formula card, the case and two questions; keys unchanged. F-008 (medium) interactive diagram hidden from assistive technology.
Hand-computed values tested: network ES/EF/LS/LF/TF/FF for all 8 activities (A 0/2/0/2/0/0 … I 9/11/10/12/1/1), 12 weeks; B→7, C→5 gives 14 weeks; E→6 makes A–E–F–G critical (13 weeks); negative input → 0; tie detection; EV $33,660 / $27,540 / −$9,180 / −$6,120 / 0.75 / 0.82 / $81,600 / $70,380 / $91,573; zero AC; percent cap; staffing 510 h, $120 blended, $61,200, $0 difference; 10% contingency → −$6,120; share cap.
Tests: tests/browser-pjm.cjs (new, in CI) passes; all other suites pass locally; legacy t4 check updated for Phase 9 behaviour (correction step instead of re-asking).

## PjM completion sprint, batch 2 (Claude, 2026-12-10)
Implemented (lx-pjm-b2.js, design.css): delivery-method comparison tool (design-bid-build, CM adviser, CM at risk, design-build, IPD) across seven rows (contracts, who designs, when price is set, schedule, coordination, risk, the architect's position), with a contract diagram that follows each selection and the stated position that no method is best in general; Harbourview contract map (who contracts with whom, owner's vs architect's consultants); QA/QC cycle diagram; change-management flow diagram. New sections: pjm-contracts (contract map, comparison tool), pjm-quality (QA vs QC, structured example of a rooftop-unit/structure coordination conflict at the QC review set), pjm-changes (change process, structured pharmacy pricing example), pjm-agreements (why the owner–contractor agreement matters to the architect, comparison tool, exam tip). Contractual statements are qualified as general patterns of the AIA families; no clause numbers or clause text added.
Hand-computed value tested: billing rate $120 ÷ 0.85 = $141.18/h; 120 h = $16,941; MEP $6,000 + 10% = $6,600; fee $23,541; +2 weeks from the CPM example (critical B 5→7).
Fixes found by the tests: the batch 1 number-input handler also caught the new dropdowns and re-rendered them (now limited to its own fields); two scrollable diagrams were not keyboard-reachable (now focusable regions, and the general fix covers figures).
Tests: browser-pjm.cjs extended (comparison updates, diagram follows selection, new sections render, pricing text, axe and 390 px layout on the four lessons) passes; curriculum, journey, phase 1, tutor, exam, concepts, ingestion and data suites pass locally; unit tests 0 failures. Not yet reviewed by a licensed architect.

## PjM completion sprint, case exhibits (Claude, 2026-12-10)
Implemented (lx-case-harbourview.js): the Harbourview Clinic case now has 12 exhibits in order: EX-01 project overview, EX-02 agreement terms (a fictional plain-language summary, not standard-form text), EX-03 scope of services, EX-04 schedule and week-14 status (existing status kept, labor to date by role added), EX-05 CPM network (generated from the same data as the CPM simulator), EX-06 staffing plan (same data as the budget simulator), EX-07 fee and labor budget (existing exhibit kept, consultant split added), EX-08 consultant responsibilities, EX-09 correspondence, EX-10 proposed pharmacy change inputs, EX-11 risk register, EX-12 QC plan and log. New questions cs-cl-6 to 12 (schedule effect, additional-service fee, base-scope CPI with recoded hours, owner's hazardous-materials consultant, risk transfer, open QC finding, delivery-method change); each cites 1 to 4 exhibits, 6 of 7 cite two or more. cs-cl-1 to 5 keep their IDs, keys and figures; they now list the exhibits they use.
Reconciled figures (tested): consultants $42,000 + $18,000 = $60,000; AC by role 18×200 + 96×140 + 120×110 + 72×90 = $36,720 (306 h); staffing 510 h / $61,200; B 5→7 weeks finishes week 22; pharmacy fee $23,541; base-scope CPI 27,540 ÷ 29,520 = 0.93.
Test update: the F-007 check now finds the fee exhibit by ID (it was the first exhibit; the overview is now first).
Tests: browser-pjm.cjs (case structure, existing keys, exhibit references, recomputed answers, case page renders) passes; all other browser suites and unit tests pass locally. Fictional data; not reviewed by a licensed architect.

## PA completion sprint, batch 1 (Claude, 2026-12-10)
Start-of-sprint check: branch matches origin; CI green at a147d40; no new ChatGPT commits since. PjM recorded as not complete in NEXT-STEPS.md (stand-alone bank review, level-3 gaps, three forms, journey test and report outstanding).
PA baseline measured in the built app: 6 lessons (532–799 words each plus 1,431 words of deeper sections), 4 diagrams, 0 interactive tools, 0 structured worked examples, 152 stand-alone questions over 16 objectives, 2 cases with 2 exhibits each.
Implemented (lx-pa-b1.js, design.css), on one coordinated fictional site (the Maple Street library lot from case-library):
- Zoning capacity calculator: lot, setbacks, coverage, FAR, height, story limit, floor-to-floor, parking rate and area per space, proposed building. Reports every limit, the governing one, the surface-parking limit, and a pass/fail list for the proposal; schematic plan (north arrow, scale bar, labels) and section that follow the inputs. States that it is simplified and not a legal determination.
- Grading exercise: contour plan with 1 ft contours, runoff arrows, spot elevations A–F and building pad; slope between any two points (distance, rise, %, ratio); accessible-route check (1:20 walking surface, 1:12 ramp, 30 in per run, handrails above 6 in); pad cut and fill.
- Diagrams: zoning vs building code; same FAR, three buildings; capacity plan and section; contour plan; site section with cut, fill and swale. Each site drawing is labelled as a schematic study, not a construction document.
- pa-zoning: zoning vs building code with jurisdiction and edition (US local ordinance and state-adopted model code; Ontario Planning Act by-laws and the OBC), capacity method, worked example for the library lot. pa-site: contours, slope, accessible entrance worked example, drainage and cut/fill with limits of simplified studies.
Verification: ADA 2010 405.2/405.3/405.6 and handrail trigger checked against the U.S. Access Board's guide to Chapter 4 (issuer publication); 403.3 1:20 against adopted text published by a municipality; IBC 1804.4 (5% for 10 ft, 2% swales and paving) against adopted text quoted by a county building department (secondary, 2022 CBC wording based on the IBC). Zoning district and its numbers are fictional.
Hand-computed values tested: library lot 33,000 / 19,800 envelope / 13,200 coverage / 2 floors / 24,750 FAR / 26,400 / governing FAR / 19,800 with surface parking / 83 spaces at the maximum / 39 for the library / all four checks pass; deep-pa worked check (15,500, 14,400, 4 floors, 48,000) and lesson example (28,800, height governs) reproduced; setbacks larger than the lot → 0. A to B 55 ft, 1.375 ft, 2.5%; 33 in over 55 ft = 1:20 walk; 39 in → ramp, 2 runs, handrails; 30 in over 20 ft too steep; 6 in over 8 ft → ramp, no handrails; pad at 101.5 → cut 2.00, fill 1.875, mean 101.5625; steepest slope 2.69% at 21.8° west of south.
Layout fixes found by screenshots: a 480 px minimum width and default figure margins cropped the contour plan; text enlarged for phones. Tests: tests/browser-pa.cjs (new, added to CI) passes, including axe on both lessons and no sideways overflow with drawings at least 280 px wide at 820 and 390 px; all other browser suites and unit tests pass locally. Not reviewed by a licensed architect.

## PA completion sprint, batch 2 (Claude, 2026-12-10)
Implemented (lx-pa-b2.js, design.css), same coordinated library site:
- Programming calculator: six spaces (quantity × net area), efficiency or allowance method with both shown, grossing, implied efficiency, construction cost per gross sf, and a check against the lot's maximum footprint and floor area. States the conventions (efficiency = net ÷ gross; allowances are % of net).
- Adjacency exercise: eight library spaces placed in a 2 × 4 block plan; 5 required, 3 preferred and 4 keep-apart relationships plus 2 zoning rules, each with its reason; feedback lists every relationship met or missed, with no score; duplicate and missing spaces reported; a reference layout. Brute force over all 40,320 arrangements: exactly 4 are workable, and none meets more than one of the three preferences, which the feedback explains.
- Site-analysis explorer: 12 overlays on a fictional site plan (sun, wind, topography, drainage, vegetation, noise, views, access, utilities, setbacks, easements, environmental), with 11 explanations of how pairs of conditions interact.
- Site-comparison tool: three fictional sites on 8 criteria plus land, building, site work and other costs; the client's priorities show which site each favours and flag conflicts; it does not pick a winner.
- Drawings: net-to-gross bar, bubble diagram with zones, simplified sun-path plan at 42° N, overhang section with June and December noon sun, site-analysis plan, block plan.
- Lessons: pa-program (net, gross and efficiency; adjacencies with worked example of the convention error); pa-site (sun, shade and wind with overhang worked example; combined site analysis); pa-budget (site selection with a worked cost comparison).
Values tested: net 8,300, gross 11,528, cost $5,187,600; allowance method 11,454 gsf (efficiency 0.725); four study rooms → 8,900 net, 12,361 gsf; sun at 42° N 71.4° / 48.0° / 24.6°, sunrise azimuths 57.6° and 122.4°; overhang 2.01 ft; site totals $5,607,600, $6,317,600, $5,820,000; workable layouts [0, 0, 1, 1] preferences met.
Screenshot review fixed: block-plan relationship lines in the wrong rows and over the labels (now edge markers and missed-link arcs), overhang rays stopping short, sun-path label clipping, bubble label overflow.
Verification status: sun-angle formulas are standard solar geometry, recomputed in the tests (internal); all costs, wind data and site facts are fictional teaching figures. Tests: browser-pa.cjs extended (engines, exhaustive adjacency check, UI, axe on four PA lessons, 820 and 390 px layouts) passes; all other suites pass locally. Not reviewed by a licensed architect.

## PA completion sprint, library case (Claude, 2026-12-10)
Implemented (lx-case-library.js): case-library is now a feasibility study with 14 exhibits: EX-01 client brief, EX-02 program (existing, with adjacency requirements added), EX-03 site survey, EX-04 topographic survey (spot elevations and contour plan generated from the grading tool's terrain), EX-05 environmental conditions, EX-06 geotechnical findings, EX-07 zoning (existing, with permitted use, parking-in-setback and height-measurement rules added), EX-08 easements and utilities, EX-09 access and transportation, EX-10 three development alternatives with a diagram, EX-11 project budget, EX-12 stakeholder requirements, EX-13 existing building information (demolished store), EX-14 a draft feasibility analysis containing one error to find. New questions cs-lib-6..15 cover program and budget reconciliation, capacity with surface parking, stormwater placement, accessible entrance slope, driveway location, checking the draft, recommending an alternative, foundations on old fill, placing quiet reading, and accessible parking. Each draws on 2–6 exhibits and links to a lesson for remediation. The C-2 district, City policies, reports and costs are labelled fictional.
Alignment change: the site explorer's oak root zone is now 30 ft around (135, 200), matching EX-05; Alternative A's footprint corner is 31.6 ft from its centre (tested). The topographic survey exhibit shows existing conditions only (no proposed pad).
Reconciled figures (tested): study rooms 12,361 gsf → $7,570,695 (over by $370,695); base total $7,158,360 (margin $41,640); surface-parking capacity 19,800 sf; corner elevations 98.00 / 99.50 / 103.50 / 105.00. cs-lib-15 counts (2 accessible, 1 van, for 26–50 spaces) checked against the U.S. Access Board guide to Chapter 5 and ada.gov.
Tests: browser-pa.cjs extended (exhibit order and references, existing keys, figures present in exhibits, recomputed answers, case page renders, axe on the case page) passes; all other suites pass locally.

## PA completion sprint, question bank (Claude, 2026-12-10)
Reviewed: all 152 stand-alone PA items (138 multiple choice, 6 calculation, 4 check-all, 3 hotspot, 1 matching). Automated screens on all: key position spread 27/45/34/32 across A–D; 20 keys noticeably longest; 15 short explanations; 1 near-duplicate pair; no 'all/none of the above'; no negative stems; every option explained. Then every stem and keyed answer read; every calculation recomputed (q-pa-01, -02, -04, -06, -16, -26, -x09, -x14, -x23, -y12, -y17, -z01, -z09, -w06, -w11, -w20, -u05, -v14: all correct). Occupancy keys checked against IBC 2021 group definitions as summarised in the lessons (A-2 restaurants ≥ 50, B for small assembly and adult training, E for child care over 2½ years, B for dental offices).
Corrected: F-009 (20 distractor sets), F-010 (2 stems). Keys unchanged, so recorded answers keep their meaning.
Duplication: 14 sibling groups (same skill, near-identical form) registered. A full exam form never holds two items from one group (all divisions that register groups; only PA has groups so far).
Added: 14 applied items q-pa-s01..s14 (contour slope, contour V and drainage with a drawing, no-ramp walk length, two multi-step capacity items, parking-limited capacity, program gross area, construction cost, efficiency convention, overhang at 34° N, site trade-offs, accessible parking count, foundation grading check, pad fill). Every numeric key is recomputed in tests, three of them through the capacity tool. 8 are analysis or judgement level.
Forms: PA forms A, B, C each hold 54 stand-alone items. Pairwise overlap was 13–18; now 0 (A–B), 4 (A–C), 6 (B–C), with each section within one item of its blueprint share. About 10 more section-3 items would make them fully separate.
Validator (QA.questions) on PA: 0 medium or high findings after adding references to 4 new items; remaining low findings are source wording (83), distractor notes (15), objective notes (3), wording (1), duplicate (1, now a sibling group).
Tests: browser-pa.cjs extended (rewritten keys unchanged, no remaining length cue, all options explained, 166 items, no sibling clash, overlap ≤ 12 and section mix) passes; all other suites pass locally.

## PA completion sprint, journey test and report (Claude, 2026-12-10)
Added 10 section-3 items (q-pa-s15, s17–s25: developable area, high groundwater vs basement program, site section retaining wall, contour-interval slope, winter shadow length, wetland edge reconciliation, line-source noise, contour interpolation, title vs survey easements, rational-method runoff); keys recomputed in tests. PA forms now overlap 0 / 1 / 0 with every section within one item of target.
tests/browser-pa-journey.cjs (new, in CI): all 16 journey steps pass, plus no page overflow on the case and program pages at 820 and 390 px.
PA-COMPLETION-REPORT.md written from measured counts. Verdict: not complete. Outstanding: pa-building and pa-existing lessons; five drawing types from the brief; analysis-level items for 7 objectives; flashcards, prerequisites and tutor links for the new material; one shared form item; secondary source for IBC 1804.4; no expert review.
All suites pass locally (unit, 12 browser suites).

## PPD completion sprint, batch 1: structure (Claude, 2026-12-10)
Start-of-sprint check: branch matches origin, CI green at 2b65da3, no new ChatGPT commits. Division status recorded in NEXT-STEPS.md: PjM and PA not complete; PcM final review pending.
PPD baseline (built app): 7 lessons, 4 diagrams, 0 interactive tools, 153 stand-alone questions over 17 objectives, case-cedar with 2 exhibits and 6 questions.
Implemented (lx-ppd-b1.js, design.css): load path explorer (gravity and wind paths through a two-storey frame section; each component's role; highlighted path); tributary area calculator (interior, edge, corner columns on a labelled grid; service and factored 1.2D + 1.6L loads; beam line load, reaction and moment); structural system selector (7 systems, typical spans, depth by span ratio, the student's priorities, height, fire, MEP, speed, cost and carbon; no single answer). Diagrams: moment frame vs braced frame vs shear wall; diaphragm in plan with chords; span ranges. ppd-systems: load paths, lateral planning consequences, tributary areas with a worked example, system selection.
Status: office live load 50 psf and 1.2D + 1.6L stated as standard (internal, not checked against a primary source this session); mass timber Type IV-A/B/C and 18-storey IV-A limit from the 2021 IBC (internal); spans and depths are the lesson's existing rules of thumb. Values tested: 900 sf, 117 / 234 kips service, 158.4 / 316.8 kips factored, 1,300 plf, 19.5 kips, 146.25 kip-ft, 1.76 klf factored; edge 450 sf; corner (24 × 32) 192 sf; selector fits at 30 ft and none at 90 ft, steel depth 15 in, PT 9 in.
Tests: tests/browser-ppd.cjs (new, in CI) passes; all other suites pass locally.

## PPD completion sprint, batch 2: environment and envelope (Claude, 2026-12-10)
Implemented (lx-ppd-b2.js, design.css): solar shading simulator (latitude, four dates, solar time, wall bearing, window size, overhang and fin depth; altitude, bearing, angle to wall normal, profile angle, shaded fraction; self-shade and night states; method documented in the tool and file: Cooper declination, solar time, no refraction); envelope calculator (editable layers in series, U = 1/R, area-weighted U with window-to-wall ratio, Q = U·A·ΔT split between windows and wall; states it is steady-state conduction, not energy modelling). Drawings: thermal bridging vs continuous insulation; compactness of three 20,000 sf massings (computed envelope areas); direct-gain passive solar section; cross ventilation plan; stack ventilation section; daylight zone section. Lessons: ppd-envelope (comparing options, shading by orientation, 2 worked examples computed by the tools); ppd-siting (climate and form, compactness trade-off, passive heating, ventilation, daylight, thermal comfort).
Fixed F-012 (lesson renderer put glossary links inside SVG text).
Values tested: June noon at 42° N 71.45°, December 24.55°, Sep 21 2 pm 39.88° at bearing 220.66°; profile angle 47.77°, shaded 2.20 ft (37%); 2.01 ft overhang ≥ 99% at June noon; morning/afternoon symmetry; east window self-shaded at 4 pm; R 18.02, U 0.0555, 3,885 Btu/h; with 40% glazing U 0.1533, 10,731 Btu/h (windows 8,400); envelope areas 30,400 / 33,000 / 47,800 sf.
Status: solar formulas standard (recomputed by hand for Sep 21); steel-stud effective R-7.1 is labelled an example value; daylight depth (1.5 × head height) and cross-ventilation depth (about 5 × ceiling height) labelled rules of thumb. Tests: browser-ppd.cjs extended (3 lessons, axe, 820/390 px) passes; all other suites pass locally.

## PDD completion sprint, batch 1: detail library and control-layer viewer (Claude, 2026-12-10)
Start-of-sprint check: branch matches origin, CI green at 3b4f66b, no ChatGPT commits since. Recorded in NEXT-STEPS.md: PPD not complete (batches 3–5, case, bank, journey, report open); PjM and PA not complete.
PDD baseline (built app): 7 lessons, 6 diagrams, 0 interactive tools, 153 stand-alone questions over 17 objectives, case-rec with 2 exhibits and 4 questions.
Implemented (lx-pdd-b1.js, design.css): a reusable detail engine and viewer. Four details of one coordinated wall type (brick veneer, drained cavity, exterior mineral wool, air and water barrier on sheathing, steel studs, gypsum): floor line with stand-off shelf angle; base of wall with brick ledge, foundation, slab on grade and footing drain; parapet at a low-slope roof; window sill. Material hatching, component labels with leaders, consistent layer colours, and the label "illustrative, not construction-ready, not engineered or tested". Eight toggleable categories (water, air, thermal, vapour, structure, drainage, fasteners, fire) and 18 failure scenarios, each with its consequence and remedy (water infiltration, air leakage, thermal bridging, condensation risk, blocked drainage, differential movement, open head-of-wall joint, missing capillary break, hydrostatic pressure, reverse lap, missing back dam). Colour key figure. Lessons: pdd-envelope (tracing control layers through transitions; one material with several functions; climate-dependent vapour control); pdd-roofing (roof edges and the base of the wall; dampproofing vs waterproofing).
Layout: details keep at least 760 px and scroll sideways inside their frame below 1,100 px so annotations stay legible on tablets and phones.
Status: building-science statements are general principles (internal review). No tested ratings or product data are claimed; vapour control is described as climate- and assembly-dependent.
Tests: tests/browser-pdd.cjs (new, in CI): every detail renders with the illustrative label and at least 8 labels; all 18 failures change the drawing; all 8 categories present; toggles hide layers and keep focus; aria-label lists only visible layers; failure text and remedy; detail switch clears the failure; no glossary links in drawings; axe on two lessons; 820 and 390 px. All other suites pass locally.

## CE completion sprint, batch 1 (Claude, 2026-12-10)
Start-of-sprint check: branch matches origin, CI green at 64d5fa7, no ChatGPT commits. PjM, PA, PPD and PDD recorded as not complete.
CE baseline (built app): 6 lessons, 3 diagrams, 0 interactive tools, 152 stand-alone questions over 12 objectives, case-firehall with 2 exhibits and 5 questions.
Implemented (lx-ce-b1.js, design.css): application-for-payment calculator (contract sum to date, completed and stored, separate retainage rates, optional retainage reduction at a % complete, previous certificates, current due, balance to finish; stored-material conditions toggle; negative result explained); change-mechanism decision tool (7 scenarios: clarification, owner addition with agreed price, urgent change with disputed price, unknown site condition, contractor substitution, architect-initiated minor change, supplier delay claim; every mechanism explained for every scenario; several have two defensible answers); workflow diagrams (RFI, submittal, change, payment certification, closeout milestones); fictional documents with purpose, preparer, timing and common mistakes (change order no. 7, construction change directive no. 3, RFI no. 44 with response). Lessons: ce-payapps (certification, worked example on Application No. 6), ce-changes (mechanism table, tool, documents), ce-admin (RFI and submittal workflows, delegated design, closeout milestones).
Values tested: $4,912,000 / $2,910,000 / $291,000 / $2,619,000 / $369,000 (equals case key cs-fh-1) / $2,293,000; with qualifying stored materials $2,995,000 / $299,500 / $2,695,500 / $445,500; 5% on stored $295,250; reduction to 5% at 50% → $145,500 retainage, $514,500 due; over-certification → −$81,000. Change order arithmetic $4,912,000 + $6,800 = $4,918,800.
Status: A201–2017 structure stated in general terms (internal review against the existing lessons and case references; not re-checked against the published document this session); all forms are original and labelled fictional; not legal advice. Tests: tests/browser-ce.cjs (new, in CI) passes; all other suites pass locally.

## PcM final sprint, batch 1 (Claude, 2026-12-10)
Start: branch was 1 commit behind origin; ChatGPT commit 4e7098b ("Correct PPD tributary area and beam moment scaling assumptions") reviewed and accepted: it replaced an ambiguous statement in the PPD worked example ("doubling the bay doubles the column load…") with a correct one (one dimension doubles, both quadruple; beam moment quadruples with span, eightfold if tributary width also doubles). Synced into the working copy. CI green at 4e7098b.
Implemented (lx-pcm-b3.js, design.css): guarded formula module ARE.PCMF (every ratio returns null on a non-positive denominator); firm financial simulator built from a staff table (people, salary, hours paid, billable hours, benefits, office, other overhead, gross revenue, consultants, reimbursables) with a break-even chart, utilization, direct and indirect labor, overhead rate, break-even multiplier, NOR, net multiplier, profit, margin and NOR per person, input checks (billable above paid capped and flagged); cash-flow simulator (12 months, collection delay, slower collection from a month, new project with new hires) with chart and shortage months; margin vs markup table. Formula reference shows "Break-even rate (break-even multiplier)". pcm-finance: ratios move together (worked example rebuilding Fieldstone and testing unbilled competition hours), margin vs markup, profitable but short of cash.
FORMULA-AUDIT.md: definitions, variables, units, conventions, guards and recalculated examples for 12 formulas; findings: naming (two names for one quantity), zero-denominator guards, no conflicting definitions; all agree with case-fieldstone EX-01.
Tests: tests/browser-pcm.cjs (new, in CI) passes; all other suites pass locally.

## Curriculum verification sprint, batch 1 (Claude, 2026-12-10)
Baseline: branch even with origin, CI green at a47dc88, no new ChatGPT commits, no open GitHub issues.
Verified the ARE 5.0 structure against NCARB's *ARE 5.0 Guidelines* (effective October 1, 2026): items, test times, sections, objective counts, section weight midpoints and case-study counts match the app, except that case-study counts were missing for PA, PPD, PDD and CE (now added). Objective wording not yet compared.
Added tools/registry.cjs → CURRICULUM-REGISTRY.json (per-objective lessons, concepts, drawings, worked examples, tools, stand-alone/case/generated items, cognitive levels, verification status, deficiencies) and CURRICULUM-VERIFICATION.md (method, division reports, technical verification, assessment quality, functional quality, scorecard, risks, readiness: all divisions not ready).
Corrective: PcM practice forms made separate (FORM_DISJOINT): overlap 0/1/0, section mix within one item of target (was 9/11/9).
Tests: tests/browser-registry.cjs (new, in CI): official structure, 91 objectives, every question/lesson/case reference maps to an official objective or existing exhibit, every objective has a lesson and a concept, unique ids, PcM and PA form separation. All 17 browser suites and unit tests pass locally.

## Assessment validation sprint, batch 1 (Claude, 2026-12-10)
- Verified against NCARB's *ARE 5.0 Guidelines* (Oct 1, 2026) and NCARB's April 28, 2025 update: there are three item types, one point per item, no partial credit.
- Timed forms had been including retired numeric-entry items and generated top-ups. Fixed with `E.examEligible`. The fix is tested in browser-assessment.cjs.
- Added `ARE.QUARANTINE`, form metadata, the exam lock (`assess-guard.js`), interruption logging, `tools/qregistry.cjs` and QUESTION-REGISTRY.json.
- Capacity and classification are in ASSESSMENT-VALIDATION.md. All divisions are not assessment-ready.

## Integrated student journey sprint, batch 1 (Claude, 2026-12-11)
- Baseline: branch even with origin at cd2d6ca, CI green, no new ChatGPT commits.
- Defects found by driving fictional profiles through the built app, all fixed in journey.js (details in LEARNING-EXPERIENCE-VALIDATION.md):
  - the diagnostic skipped sections and had no report;
  - a new student's plan was mostly empty;
  - there was no first-run setup;
  - a returning student was not offered review;
  - no exam-preparation recommendations;
  - no remediation after timed forms;
  - concept pages did not link their tools;
  - correction plan steps showed "undefined" as their icon.
- New suites: browser-profiles (A–J) and browser-navigation (148 routes, 151 link targets, axe on journey screens). All suites pass locally except browser-pwa, which is CI only.

- CI run 48810467476 passed on 999fadf (all suites, including browser-pwa).

## Final acceptance and release readiness sprint (Claude, 2026-12-11)
- Baseline: no ChatGPT commits since 2026-12-10, no open issues, CI green.
- Fixes:
  - the Practice Exams page now discloses form overlap (it had said "retake any form as often as you like");
  - the least-overlap rule now covers all divisions;
  - unreviewed questions and lessons are labelled in the app;
  - raw verification codes now read as plain sentences.
- New tests/browser-release.cjs (exam state, break lock, earlier-opened tabs, XSS, 7 widths, focus, axe on 13 page types, timings).
- Rollback compatibility tested against production c173720.
- Housekeeping: 39bf329 had committed generated build output by mistake. a107e33 removes it, and .gitignore now excludes it.

## Release candidate
- **Commit a107e33** on `phases-1-6-qa`. CI run 48855225585 passed (all suites, including browser-pwa and browser-release).
- Determination in RELEASE-READINESS.md: conditionally ready for manual UAT; not ready for production. Awaiting Lexy's UAT and decisions on P1-1 to P1-4. No merge or deploy has been done.


## Phase 6 ingestion hardening — 2026-12-12
- Baseline 4406a18: Development QA completed successfully (run 48879318104).
- Implemented in 1f31280: normalized passage length capped at 1,200 characters, including long unbroken lines; full-file SHA-256 duplicate fingerprint replaces prefix-only hash. Requires browser Web Crypto in a secure context.
- Verification: baseline CI passed; no workflow run yet returned for 1f31280 at inspection. New targeted regression tests and built-app verification outstanding; do not count these changes as accepted yet.
- Outstanding: invalidate prepared tutor excerpts on document removal, dependency integrity review, server-side credential handling, live-provider validation, curriculum technical review and manual UAT. No source claims added.


## Phase 6 regression verification and search rendering — 2026-12-12
- Development QA on efb506d completed successfully (run 48962649908); the committed browser regressions cover full-file hashing, passage bounds and deletion race. Individual job logs were not inspected.
- fb02451 conservatively clears all prepared excerpts on removal, aborts active tutor requests and removes private responses; already transmitted data cannot be recalled.
- 9dfff3b fixes search highlighting: match raw text once, escape each segment, then insert only fixed mark tags. Prevents repeated matching inside generated markup or escaped entities. Targeted browser coverage and CI verification pending.
- Outstanding: document-specific provenance, PDF dependency integrity, credential handling, live-provider validation, curriculum verification and manual UAT. No new source claims. Not production-ready.

## Phase 6 completion: excerpt provenance, stale-callback safety, dependency integrity (Claude, 2026-12-12)
Baseline: 755f5ed, CI passing; ChatGPT's ingestion hardening (1f31280, fb02451, 9dfff3b) kept and extended, not replaced.
- **Defect found and fixed:** the tutor's excerpt picker stored list positions. After an earlier excerpt was removed, a stale picker value could send a different excerpt than the one chosen. The picker now stores a per-excerpt id (`rid`), and sending looks the excerpt up by id.
- **Document-specific provenance:** an excerpt prepared from a loaded document records the document's session id, its full-file SHA-256 fingerprint and the passage index. `AI.refValid` allows sending only while that exact document (same id and fingerprint) is loaded. Removing a document drops only its own excerpts and responses, plus any legacy excerpt without provenance. Pasted excerpts and other documents are kept. Re-adding the same file creates a new document and does not revive removed excerpts.
- **Stale callbacks:** validity is checked when the picker is filled after "ask the tutor", at send time, and again before a response is shown. Removing a document while its excerpt is in flight aborts the request and discards the response.
- **Prompt injection:** user-supplied excerpts are sent inside fixed `<<<EXCERPT … END EXCERPT>>>` delimiters. Delimiter text inside an excerpt is neutralized, so an excerpt cannot close or reopen the block. The rules name user-supplied excerpts as data and say embedded instructions are never followed.
- **Dependency integrity:** pdf.js 3.11.174 is pinned with SHA-384 SRI on the script. The worker is fetched with an integrity check and started from a blob URL. Hashes were computed from npm pdfjs-dist 3.11.174, and the cdnjs pdf.min.js was confirmed byte-identical (SHA-256 prefix 5b5799e6f8c68066 and size 320,004 bytes, from a public scan of the cdnjs URL). A modified script or worker is refused with "failed its integrity check… Nothing was read."
- **Credentials:** no change. Keys stay in memory only (`saveCfg` blanks them before writing), and the existing test confirms no key reaches localStorage.
- **Tests:** browser-tutor adds provenance, stale-picker, re-add, in-flight-removal, delimiter-injection and pinned-hash checks. browser-ingest adds tampered-script and tampered-worker refusal. Mock CDN routes now send `Access-Control-Allow-Origin`, as cdnjs does. Local runs pass: tutor, ingest, release, navigation, smoke.
- **Infrastructure-dependent blockers (not bypassed):** server-side credential handling would need a proxy and secrets, which the brief excludes. Live-provider validation needs real provider keys. Both stay as manual UAT items. Already-transmitted excerpts cannot be recalled from a provider.

## Final completion sprint, batches 1–3: evidence and open items (Claude, 2026-12-12)
- **CI miss and fix:** e0791f2, dc6d40a and 10db50a failed CI at the unit-test step. evidence.test.cjs expected `addPrivateRef` to return `true`; since e0791f2 it returns the excerpt with its provenance. The browser suites had passed locally, but CI never reached them. I had not rerun the unit tests locally. Fixed in 1db9c66, which also adds unit coverage for `refValid`, `refById` and `dropRefs`. CI passed on 1db9c66, every browser suite included. Rule going forward: run `node --test tests/*.test.cjs` locally before every push.
- **Objective audit (section C), status:**
  - **Structure confirmed:** the app's 91 objectives match the October 1, 2026 Guidelines in division, section and numbering (PcM 1.1–4.2, PjM 1.1–5.4 checked against ncarb.org).
  - **Wording not yet confirmed:** NCARB revised the wording of 12 objectives on April 27, 2026; secondary sources name PA 4.5 and PPD 5.2 among them. The web tool returns the Guidelines only in paraphrase, so it cannot confirm exact wording. NCARB's own list of the 12 was not reachable.
  - **Next:** compare against the exact text in the owner's Guidelines copy (Drive) and update `ARE.OBJ` titles and the affected lessons, keeping objective ids.

## Personal study readiness sprint, batch 1: PDD and PPD instruction and analysis items (Claude, 2026-12-12)
Scope change: the app is for the owner's personal ARE study. Curriculum depth comes first, PPD and PDD before the other divisions.

**Coverage rule (all measured by tools/registry.cjs from the built app):**

| Division | Objectives meeting the rule at sprint start | Now |
|---|---|---|
| PDD | 3 / 17 | **17 / 17** |
| PPD | 2 / 17 | **17 / 17** |
| PcM | 6 / 12 | 6 / 12 |
| PjM | 12 / 17 | 12 / 17 |
| PA | 9 / 16 | 9 / 16 |
| CE | 9 / 12 | 9 / 12 |
| **Total** | **41 / 91** | **70 / 91** |

(The 61 figure in the brief is the older 30 / 91 baseline.)

**Lesson depth (words as rendered; diagrams; worked examples):**

| Lesson | Before (words) | After |
|---|---|---|
| pdd-sizing | 943 | about 2,900; 3 diagrams; 5 worked examples |
| pdd-docs | 513 | about 3,100; 5 diagrams; 3 worked examples |
| pdd-specs | 729 | about 2,700; 2 diagrams; 2 worked examples |
| ppd-siting | 708 | about 3,000; 4 new diagrams; 3 worked examples |
| ppd-integration | 561 | about 2,000; 1 diagram; 2 worked examples |
| ppd-egress | — | new exit-layout section, scaled plan and worked example |

Every new section follows principle → application → worked example with units → diagram → misconceptions and exam traps → how it appears on the ARE → links to other divisions (all links resolve; tested).

**Questions:**
- 32 new analysis- and judgment-level items: q-pdd-a01…a14 and q-ppd-a01…a18. Each is linked to its lesson, so a wrong answer leads back to instruction.
- Verification: 13 calc-checked, 3 source (A201 §1.2.2; 2010 ADA §604.5.1/604.5.2), 16 internal.
- Every distractor was checked to map to a stated mistake. The tests recompute 11 keys independently.

**Independent item supply:** 1,016 of 1,470 (gap 454, was 486).

**Sources checked this batch:**
- 2010 ADA Standards §604.2, 604.3.1, 604.5.1, 604.5.2 and 609.4 (Access Board text).
- A201–2017 §1.1.1, 1.2.1 and 1.2.2.
- B101–2017 §6.5 and 6.6.
- Code, zoning, rainfall and cost values in lessons are labelled as teaching values or fictional. IBC §1007.1.1 (exit separation) is named but not verified (IBC not on hand).

**Test fix:** three fixtures built exam dates from UTC, so the profile test failed in the evening Eastern time. They now use local dates; the app itself already uses local day keys (`E.dayKey`).

**Next:** PcM (6/12), PA (9/16), PjM (12/17) and CE (9/12) objectives under the rule; review the 237 unreviewed PA and PPD items; questions toward the 454 gap.

## Personal study readiness sprint, batch 2: PA and PPD item review (Claude, 2026-12-12)

**Unreviewed items: 237 → 0.** Every stand-alone item in all six divisions now has a review record.

| Division | Items reviewed | Internal | Calc-checked | Source |
|---|---|---|---|---|
| PPD | 111 | 94 | 13 | 4 (2010 ADA §206.4.1, 304.3, 405.2, 604.2) |
| PA | 126 | 111 | 13 | 2 (B101 §5.5, 5.9, 10.6) |

- **Calculations:** all 26 recomputed, and none was wrong.
- **Claim records:** 767 → 1,004 (internal 624, source 259, calc-checked 121).
- **Defect class found and fixed: overlapping distractors.** A bank-wide scan flagged 26 pairs; I read each one.
  - 39 items repaired: PPD 21 (17 + 4 in ChatGPT's batch), PA 4, PDD 7, CE 4, PjM 3.
  - 7 pairs left unchanged because they make different claims.
  - Keys unchanged; the fix modules refuse to touch a keyed option.
- **Sibling families:** two new PA families (near-duplicate items will not appear on the same form).
- **Test change:** browser-release looked for an unreviewed item to check the "not yet reviewed" label. None remain, so it now clears the record on one item in the test page only.
- **Still internal:** IBC, IEBC, ASTM and FAA facts. They need the documents listed in SOURCE-REQUIREMENTS.md to move to "source".

## Personal study readiness sprint, batch 3: PA instruction and analysis items; length-cue repair (Claude, 2026-12-12)

**PA coverage rule: 9 / 16 → 16 / 16.** Total across divisions: 70 → **77 / 91**.

| Lesson | Before (words) | After |
|---|---|---|
| pa-building | 396 | about 1,600; span-range chart, adjacency matrix and bubble diagram; 2 worked examples (stories under a height limit; stacking a library) |
| pa-existing | about 570 | about 1,100; reports-to-decisions diagram; facility condition index worked example |

**Sources.** B101–2017 was read this session for:
- §3.1.2: the architect may rely on owner information but must give notice of errors;
- §4.1.1.1, .4, .5: programming, existing-facilities surveys and site evaluation are Supplemental Services;
- §5.4: the owner furnishes surveys;
- §5.5: the owner furnishes geotechnical services;
- §5.9: the owner furnishes tests and reports.

Span ranges, depth ratios and FCI bands are labelled rules of thumb.

**14 new PA analysis- and judgment-level items** (q-pa-a01…a14):
- review status: 9 calc-checked, 1 source (B101 §3.1.2, §5.4), 4 internal;
- browser-pa recomputes 7 keys;
- IBC occupant-load factors and the accessory-occupancy test remain internal (IBC not on hand).

**Length cues in my own analysis items, found and fixed.** 28 of the 46 analysis items written in batches 1 and 3 (PA 7, PPD 12, PDD 9) had keys 1.4–3.2× longer than any distractor, which gives the answer away.
- Each key was cut to the decision, and the reasoning stays in its rationale.
- Distractors were rewritten with their own plausible reasoning, and every rationale was re-read against its option.
- Keys and answer positions are unchanged.
- browser-pa now fails if any analysis-level key is more than 30% longer than every distractor.

**Independent item supply:** 1,030 of 1,470 (PA 179 of 225). Gap 440.

**Next:** PcM (6/12), PjM (12/17) and CE (9/12) objectives under the rule.

## Personal study readiness sprint, batch 4: CE, PcM and PjM; every objective now meets the coverage rule (Claude, 2026-12-12)

**Coverage rule: 77 → 91 / 91** (CE 12/12, PcM 12/12, PjM 17/17, PA 16/16, PPD 17/17, PDD 17/17). The sprint started at 41 / 91.

**New teaching sections.** Each follows principle → table → diagram → worked example → traps → ARE note → links.

| Lesson | New sections | Diagrams | Worked examples |
|---|---|---|---|
| ce-observation | Advising through bidding; evaluating performance after completion | bidding timeline; post-completion timeline | low bidder with alternates; energy use intensity against target |
| ce-payment | Criteria for selecting contractors | selection-method spectrum | best-value weighted score |
| pcm-risk | Four risk strategies and the standard of care; how professional liability insurance responds | strategy quadrants; claims-made timeline | reviewing a broad indemnity; who pays on a claim above the limit |

**Sources read this session:**
- **B101–2017:** §2.2, §2.5, §3.5.1, §3.5.2.2, §3.5.2.3, §3.5.3.2, §3.6.6.1, §3.6.6.5, §4.2, §4.2.1 (.1, .6, .7, .9) and §5.3.
- **A201–2017:** §12.2.2.1.
- **AIA Handbook (15th ed.):** §16.1 Table 16.1 (p. 989), limitation of liability (p. 994), and §16.2 pp. 1008–1010.
- **Not on hand:** the NCARB Model Rules (the reporting duty is internal) and the IBC.

**19 new analysis- and judgment-level items** (q-ce-a01…a06, q-pcm-a01…a06, q-pjm-a01…a07):
- review status: 7 calc-checked, 7 source, 5 internal;
- browser-ce recomputes 7 keys;
- the length-cue check now covers all six divisions' analysis items.

**Claim records:** 1,037 (internal 636, source 266, calc-checked 135).
**Independent item supply:** 1,049 of 1,470 (gap 421).

**Next:** item supply for PPD (gap 124) and PDD (gap 132); case-study rewrites; study pathway and readiness recommendations.

## Mastery sprint, batch 1: honest independence count; PPD and PDD inventory (Claude, 2026-12-12)

**Verified at the start:**
- coverage rule: 91 / 91;
- CI green on 05e7bf7;
- 1,049 exam-eligible items, matching the previous report.

**Correction.** The 1,049 figure counted every member of a near-duplicate family (ARE.QSIB) separately. The forms never put two members of one family on the same form, so the honest measure of independence counts each family once. New tool: `tools/supply.cjs` (`BASE=… node tools/supply.cjs`).
- Family-independent supply was **921, gap 549**, not 1,049 / 421.

**Added: 43 items**
- PPD: q-ppd-b01…b22, targeting Section 4 (integration) and Section 3 (systems).
- PDD: q-pdd-c01…c21, targeting Section 2 (documentation) and Section 1 (integration).
- Each is a new scenario or calculation, checked against the existing stems in those sections.
- Review status: 14 calc-checked, 29 internal.
- browser-pdd recomputes 12 keys and checks all 43 for eligibility, review record, lesson link and full rationales.
- The length-cue check covers every a-, b- and c-series item. 21 of these 43 failed it on first draft and were rewritten before commit.

| Division | Need (3 forms) | Family-independent before | Now | Gap |
|---|---|---|---|---|
| PPD | 300 | 153 | 172 | 128 |
| PDD | 300 | 151 | 171 | 129 |
| All | 1,470 | 921 | **960** | **510** |

## Mastery sprint, batch 2: guided study path and exam readiness check (Claude, 2026-12-12)

New module `pathway.js`. It is built on the existing readiness engine, planner and recommendations, adds no new data store, and adds no new page.

- **Division order.** If the planner has your own order, that order is used. Otherwise the app recommends one: PcM → PjM → CE → PA → PPD → PDD, with a reason for each division and a note on what each builds on. You can reorder with ↑/↓ or apply the recommended order; the choice saves to `E.S.planner.divs`, which the planner, Today's Plan and recommendations already use.
- **Focus division.** The nearest booked exam, otherwise the first division not yet ready for a final check.
- **Overlap.** 17 curated groups of objectives in different divisions that test the same knowledge (for example B101 across PcM and PjM; occupancy, area and egress across PA, PPD and PDD).
  - Competency demonstrated in one division is shown where it applies in another.
  - It becomes a "confirm with practice" recommendation. It never sets a level by itself.
- **Six learning states per objective:** not yet studied, introduced, developing, needs remediation, demonstrated, retained. They are mapped from the readiness engine's statuses.
- **Exam readiness check per division:** 8 factors.
  - The factors: objectives demonstrated (weighted), unseen first-attempt accuracy, first sittings of timed forms (accuracy, spread, pace), case studies, retention a week or more later, misconceptions, confidence calibration, lessons completed.
  - Stages: Not started → Building knowledge → Developing toward readiness → Ready for a final check.
  - Only first attempts and first sittings count. The check states that it is not an NCARB score or a pass prediction.
- **Weekly mix.** Minutes split between new material, weaknesses, cumulative review (including earlier divisions) and timed or case work. The split shifts as an exam date approaches, and each share has its reason.
- **Placement in existing screens:** compact panel on the dashboard after the recommendations; full path in the Study Planner; readiness check on each division's readiness page.

**New test `browser-pathway` (in CI) covers these journeys:**
1. New learner.
2. Reordering, then booking an exam.
3. 40 answers on two familiar questions stay at "Building knowledge".
4. Carry-over from PcM to PjM: recommended, no level awarded.
5. A strong CE learner reaches "Ready for a final check"; a weak unseen form holds the stage back, and a perfect retake does not hide it.
6. Layouts at 820 px and 390 px.

## Mastery sprint, batch 3: tutor sees the study path; source register (Claude, 2026-12-12)

- **Tutor.** It already used lesson, question and case context, with modes for Socratic guidance, step-by-step working, compare-and-contrast, testing understanding and generating practice questions. It now also sees the order, the focus division and the readiness check for the division in view, so "Why is this recommended?" can answer from the factors. Private-document protections and the bring-your-own-key model are unchanged. Covered by browser-pathway.
- **Primary-source checks.** 5 records moved from internal to source against the published 2010 ADA Standards text (§208.2.4, §208.3.1, §403.3, §404.2.3, §405.2), via `review-src1.js`. `tools/reference_registry.py` now applies `review-src*.js` last, as the app does.
- **Claim records:** 1,037 (internal 631, source 271, calc-checked 135).
- **DOCUMENTS-NEEDED.md:** a prioritized list of documents to supply, with the internal records each would resolve (IBC 2021 about 58, NFPA 13 about 13, MasterFormat about 7, and so on), plus the public documents Claude can check without help.

## Mastery sprint, batch 4: exam-format case studies for PDD and PPD (Claude, 2026-12-12)

Four new cases (`lx-case-xb2.js`), each with one or two resources and three independent items. All 12 items are in the timed forms.

| Case | Division | Tests |
|---|---|---|
| case-xb-river | PDD | Wall section vs specifications (intentional conflict), continuous insulation R-value, head flashing end dams |
| case-xb-elm | PDD | Corridor section arithmetic (22.5 in clear), equal-area duct that fits, where to document it |
| case-xb-door | PDD | Corridor doors against an adopted-requirements excerpt (select two), hold-open on detection, where to correct |
| case-xb-maple | PPD | Cost premium, degree-day heat loss difference (42.1 million Btu a year), weighted board decision |

**Defect found:** the new corridor case reused the IDs cs-xbe-1…3 of case-xb-hall and silently replaced its items in the forms. It was renamed cs-xbk. browser-pdd now fails if any question ID appears twice across the bank and the cases.

**Supply:** exam-format case items PDD 10 → 19, PPD 12 → 15. Family-independent supply 960 → **972** (gap 498).

## Final readiness sprint, batch 1: baseline verified; Getting Started guide (Claude, 2026-12-13)

**Baseline re-measured, not assumed:**
- CI green on 8622c4c.
- Locally: 22 of 22 browser tests and 5 of 5 unit tests passed. browser-pwa runs in CI only.
- Coverage rule 91 / 91; family-independent supply 972 / 1,470 (gap 498).
- No new ChatGPT reports.

**Getting Started guide (`guide.js`, route `#guide`):**
- A "Getting Started" entry in the main navigation, plus a link from the dashboard's study-path panel.
- Twelve sections: first week (planner → diagnostic → readiness → Today's Plan), division order and why, a normal study day, using lessons and interactive tools, when to practise, reviewing mistakes, when to take full-length forms, reading the readiness indicators, reference documents and the tutor, backups, studying while working full time (light, steady and intensive weeks), and the content's limits.
- Every step links to the real screen; it does not duplicate one. The division order and weekly minutes come from your own planner.
- Checked against the app before writing: the tutor mode names, the interactive tool names, PDF reading in the browser, excerpt authorization, document removal, and offline use.
- browser-pathway checks: 12 sections, the navigation entry, links only to real screens, and that the guide's diagnostic button starts a real session.
- Renders without overflow at 1280, 820 and 390 px.

## Final readiness sprint, batch 2: 48 PPD and PDD items (Claude, 2026-12-13)

- **Added:** q-ppd-d01…d24 (site sizing, passive design, renewables, water, massing, daylight planes, easements, egress distribution, fire separation distance, accessible egress, configuration, integration, program, environment, life-cycle cost, efficiency, soft costs, chilled beams) and q-pdd-e01…e24 (allowances, unit prices, reference standards, delegated design, manufacturer coordination, schedules, drawing types, retaining walls, utility crossings, stair geometry, handrails, beam openings, numbering, addenda and change documents, galvanic corrosion, veneer deflection, cooling load, airflow, acoustics, listed assemblies, estimating).
- **Checks:**
  - Stems were compared with the existing questions in the target sections before writing.
  - 23 items had a long correct option on first draft and were rebalanced before commit.
  - browser-pdd checks all 48 for eligibility, review record, lesson link and full rationales, and recomputes 18 keys.
- **Supply (family-independent):** PPD 175 → 198, PDD 180 → 203; total 972 → **1,018**, gap **452**.

## Final readiness sprint, batch 3: verification, case checks, reference list, acceptance checklist (Claude, 2026-12-13)

- **Reference registry fix.** `tools/reference_registry.py` recognized only a- and r-series item IDs, so 91 b- to e-series items were missing from `CLAIM-VERIFICATION.json`. It now has 1,140 records: 271 source, 170 recomputed, 699 internal.
- **Review records.** All 1,244 questions in the bank and the cases carry a review record; 0 are unverified.
- **Case studies, measured:**
  - 36 exam-format cases (78 items), each with 1–2 resources; every exhibit reference resolves.
  - Every case page has no sideways overflow at 820 px and 390 px.
  - The multi-document items stay in the comprehensive project exercises, which are listed separately.
- **DOCUMENTS-NEEDED.md** is now generated by `tools/docs_needed.py` (with `tools/lesson_text.cjs`). It ranks documents by the internal records each would resolve: IBC 2021 65, MasterFormat 19, NFPA 13 14, …. For each document it lists the affected question IDs and the lessons that rely on it, and it explains the five verification classes.
- **ACCEPTANCE-CHECKLIST.md:** a 60–90 minute personal acceptance test, including the live-provider tutor test that automated tests cannot cover, and the exact steps before deployment approval.

### Final readiness determination (2026-12-13)

**Ready for personal study, with documented limitations.**

- **Educational accuracy:**
  - Every question has a review record: 271 checked against a source, 170 recomputed, the rest internal review.
  - Code-dependent items remain internal until the IBC and other licensed references are supplied.
- **Instructional completeness:** all 91 objectives meet the coverage rule, and the lessons for PDD, PPD, PA, CE and PcM risk were expanded with diagrams and worked examples.
- **Assessment:** 1,018 of 1,470 family-independent items; every division can assemble timed forms, with overlap reported, but not yet three fully separate forms. Gaps: PcM 39, PjM 74, PA 63, PPD 102, PDD 97, CE 77.
- **Usability:** a Getting Started guide, a study path, Today's Plan and readiness checks, all in existing screens.
- **Reliability:** the full browser suite and unit tests pass locally, and CI is green.
- **Remaining development:** 452 more items for fully separate forms; checking the Secretary's Standards and the NCARB Model Rules; licensed references (see DOCUMENTS-NEEDED.md); the personal acceptance test, including the live tutor.

## Release candidate (Claude, 2026-12-13)

**Baseline verified:** run #109 green on 46fd50c; 91 / 91; 1,018 / 1,470 (gap 452); 36 exam-format cases with 78 items.

**Release-candidate checks:**
- `browser-pwa` now also run locally (offline use, update notice, single exam tab): passed.
- Legacy-save migration: passed (`browser-data`).
- `main` and this branch use the same storage keys.
- A trial merge into `main` is clean, and the result equals this branch.
- The build was scanned for credential patterns and development markers: none found. The local-model provider's default `localhost` address is intended.

**Fixes and additions:**
- **Build identifier.** The build stamps `<meta name="are-build">`, and Backup & data shows "App build …", so the running version can be confirmed after a deployment or rollback.
- **Provider errors.** Rejected keys (401/403) and server errors (5xx) now have specific messages. Any key that a provider echoes back in an error is masked. `browser-tutor` covers these messages, and checks that the key is never in browser storage or in saved progress or backups.
- **Getting Started §11.** Rewritten for 5, 10 and 15 hours a week: planner settings, a per-division minimum-hours table computed from the app's own content (labelled as a floor, not a forecast or an NCARB estimate), milestones (learn about 60%, consolidate about 25%, exam preparation about 15%), and review frequency. Covered by browser-pathway.
- **DOCUMENTS-NEEDED.md** now shows a priority, the divisions affected, and any free authoritative alternative for each document.
- **New documents:**
  - `DEPLOYMENT.md`: what to deploy, the checks already done, deployment steps, and three rollback paths.
  - `ACCEPTANCE-CHECKLIST.md`, simplified: what the automated tests already cover, versus about 75 minutes of personal checks, including exact live-tutor steps.
  - `MAINTENANCE.md`: the six maintenance streams; feature development frozen.

**Not done in this session:** new questions. The gap remains 452.

## 2026-12-13: Flagged PPD items, the 2021 frontage method, and the coverage audit (Claude)

Branch `phases-1-6-qa`, started from bd7304c. This is not a merge or a deployment.

**Findings and corrections:**
- **Answer key corrected: q-ppd-y04.** It named the 2021 IBC but used the pre-2021 frontage equation. The 2021 edition uses Table 506.3.3 (ICC's 2021 update slides), so the key changes from 0.25 to 0.50. The change is recorded in ARE.KEYREV: earlier answers are kept but no longer count as evidence.
- **The same method was corrected everywhere it appeared:**
  - case-cedar: data revised, keys unchanged;
  - lessons ppd-heightarea (now with the table) and ppd-integration;
  - the deep-dive worked check;
  - the calculator card, whose practice key changes from 0.15 to 0.25;
  - the `allow` tool, the `ifront` generator and the glossary.
- **The ten flagged PPD concerns were investigated** (REVIEW-CLAUDE-PPD.md). Explanations, rationales or stems were corrected for y02, y03, y09, y14, y16, y17, y18, x22 and x34. x22 and x34 are logged in REVIEW-INTEGRATION-LOG.md for ChatGPT re-review.
- **PDD checks:**
  - five items are `source` against CSI MasterFormat 2016 Numbers & Titles;
  - five are `issuer-pub` from ICC code-page excerpts.
  - The codes.iccsafe.org pages could not be fetched (client_error), and that limitation is recorded.

**New:**
- **QA-COVERAGE.md** gives counts per division, generated by `tools/coverage.cjs`.
- **browser-ppd** now has a frontage regression check.
- **OUTSTANDING.md and SOURCE-REQUIREMENTS.md** are reconciled with the current counts, and the MasterFormat free-alternative wording now matches DOCUMENTS-NEEDED.md.

**Tests:** 23/23 browser and 5/5 unit tests passed locally on the final build.

## 2026-12-13: Release candidate and personal study launch (Claude)

Branch `phases-1-6-qa`, starting from f1ed2c6. Release freeze declared; see RELEASE-CANDIDATE.md.

**Defects fixed**
- **Daily plan exceeded the chosen time after missed days:** 53 minutes against a 45-minute setting, because a misconception step was inserted after the time fit. Every plan is now fitted last (journey.js).
- **Tutor grounding:** the tutor now receives each question's verification record and must label statements as verified, general knowledge or uncertain (ai.js).

**Hosting and safeguards**
- Recommendation: the private Claude artifact for daily study, with GitHub Pages optional for offline use. The trade-offs are in DEPLOYMENT.md.
- The Pages workflow is now manual only: it needs DEPLOY typed to confirm, runs from `main` only, and never enables Pages.
- All 28 Drive files and the "ARE Prep" folder linked from the public repository are shared with Lexy only. Checked read-only; nothing was changed.

**Inventory:** q-ppd-f01–f10 and q-pdd-f01–f10 for the weakest-covered objectives. One item is source-checked (ADA §502.4), five have recalculated arithmetic, and the rest have internal review. Gap 452 → 432.

**New tests**
- `browser-month`: 75 simulated days, from setup and diagnostic through missed days, an availability change, a timed form, a case, a readiness check, backup and restore, and a return after a long absence.
- `browser-tutor-scenarios`: all six divisions with a mocked provider.
- The length-cue check now covers the a–f item series.

**New documents:** PRIVACY-SECURITY.md, EDUCATION-AUDIT.md, LAUNCH.md and RELEASE-CANDIDATE.md. ACCEPTANCE-CHECKLIST.md was rewritten: each test has a location, action, pass and fail results, and whether a failure blocks deployment.

**Tests:** 25/25 browser and 5/5 unit tests passed locally.

## 2026-12-14: Platform Refinement Program, Phase 1 reliability audit (Claude)

Branch `phases-1-6-qa`, starting from 6f9e968. The owner's new program brief ends the release freeze. Details are in PHASE1-RELIABILITY.md and the plan in PLATFORM-PLAN.md.

**Planner**
- **155 of 150 minutes.** Each activity was rounded to 5 minutes independently. Fixed with largest-remainder apportionment.
- **Multi-week plan overran.** Weeks went over the weekly hours (3.0 h and 6.5 h against 2.5 h), and the header disagreed with the sum. Overflow is now reported, and the full practice-exam sitting is listed separately.
- **Weekly hours vs the active plan.** Three storage fields had three sets of defaults, and onboarding never set the legacy exam date. There is now one source (`E.weekly`, `E.normPlanner`), and the configured session length is honoured.

**Question counts.** 1,244 vs 1,125 (now 1,264 vs 1,145): case items were counted in one place but not the other. One set is now used, and the breakdown is shown.

**NCARB data**
- Durations showed "3 h h", and one recommendation read "4 h 05 min" as 4 minutes. Fixed with `ARE.fmtDur` and `ARE.durMin`.
- Specifications match the ARE 5.0 Guidelines (October 2026); the missing case-item counts were added.
- Official ncarb.org links were added.

**Competency.** One application question answered twice could reach Proficient, and repeats inflated accuracy (0% → 81%). Proficient now needs distinct questions, and repeat answers are weighted by familiarity.

**Tests**
- New `browser-reliability` (in CI).
- 26/26 browser and 5/5 unit tests passed locally.

## 2026-12-14: Visual identity "Blueprint arcade" and Phase 2C Home (Claude)

- **Identity.** Lexy chose "Blueprint arcade" from three directions: Unbounded + Figtree type, blueprint blue, highlighter-yellow arcade buttons, and a blueprint grid. It is applied app-wide through `identity.css`, with dark mode and the Easy-read font kept.
- **Home rebuilt around today's session.** Session sheet with a title block, a "Where you stand" table with the six required measures, compact recommendations and quick actions. Desktop is 41% shorter and phone 44–46% shorter (fallback vs real fonts), and Start is visible without scrolling.
- **Tests updated.** Two countdown assertions now read the title block; the new `browser-home` test is in CI.
- **Contrast fixed** in three places, found by axe.
- **Tests:** 27/27 browser and 5/5 unit tests passed locally. Two packages missing from the local environment (axe-core, pdfjs-dist) were reinstalled; that was not an app issue.

## 2026-12-14: Phase 2A Practice hub (Claude)

- **Five views.** Practice Exams is now Adaptive practice, Custom practice, Full-length exams, Coverage and History, each at its own `#exams-…` address.
- **One builder.** Build a quiz and Custom practice set are merged into one Custom practice builder that keeps every option of both, plus section and estimated difficulty.
- **Full-length cards** show attempts, last score, best first sitting and the share of each form already seen. Coverage adds items per objective and how many you've seen; History lists every session.
- **Tests.** New `browser-practice-hub` test in CI; seven tests that start forms now open `#exams-full`. 28/28 browser and 5/5 unit tests passed locally.

## 2026-12-14: Phase 2B Division filter (Claude)

- **One filter.** A single division filter now sits at the top of Library, Flashcards, Practice (all five views), Cases, Progress (Readiness and Competency) and Notes. It is saved with your progress and survives a reload.
- **Removed:** the five separate division controls it replaces.
- **Not narrowed yet:** Analytics and Targeted practice. Analytics doesn't show the filter.
- **Tests.** New `browser-divfilter` test in CI checks each view, the reload, and "All". 29/29 browser and 5/5 unit tests passed locally.

## 2026-12-14: Phase 2D Weekly calendar (Claude)

- **This week.** The Study Planner now opens with a Monday-to-Sunday view: study-day toggles, each day's minutes and work, Done / Partly done / Missed / Today / Rest day, unfinished work moved forward within each day's minutes, and carry-over to next week.
- **Study weekdays** are stored as `planner.wd` and always match "Study days per week".
- **Tests.** New `browser-calendar` test (840-evaluation property test and interface checks) in CI. 30/30 browser and 5/5 unit tests passed locally.

## 2026-12-14: Phase 2E Readiness milestones (Claude)

- **Five milestones per division**, built from first attempts, first sittings and first re-tests. Each names its evidence and one next action. No pass probability is shown.
- **One readiness panel.** The milestones replace the overlapping checks in the readiness check; the remaining factors are listed as "Other signals". "Ready for a final check" now also needs all five.
- **Case items.** The requirement is capped at the bank's size where it is smaller than the exam's (PcM 10 of 14, PPD 18 of 20), and the evidence says so.
- **Tests.** New `browser-milestones` test (15 synthetic histories) in CI. The `browser-pathway` strong learner now answers 16 CE case items. 31/31 browser and 5/5 unit tests passed locally.

## 2026-12-14: Phase 2F Visual and accessibility (Claude)

- **Fixed: tablet layout.** A leftover `.mini` rule stacked the sidebar above the page at 761–1,100 px; this bug was also in the earlier build.
- **Fixed: accessibility and layout.**
  - The sidebar group buttons had no name when collapsed.
  - Tap targets now have a 44 px floor up to 760 px, so they're usable on phones.
  - The reference tabs overlapped at 360 px.
  - Today's Plan steps were cramped.
  - Study-plan rows didn't wrap on phones.
- **Case cards** preview each case's own exhibit drawing (3 of 19 cases have one).
- **Tests.** New `browser-a11y` test in CI: 13 views × 3 widths × 2 themes, with screenshots uploaded as an artifact and a review set in `docs/screenshots/2f/`. 32/32 browser and 5/5 unit tests passed locally.
- **Phase 2 (interface) is complete** pending Lexy's review. Phase 3 (educational gap analysis) is next.

## 2026-12-14: Standalone curriculum program, Stage 0 baseline (Claude)

- **New brief.** Lexy's *Comprehensive Standalone ARE Preparation Development Program* supersedes Phases 3–5 of the platform plan.
- **Baseline and gap matrix.** `tools/curriculum_matrix.cjs` and `.py` measure all 91 objectives (CURRICULUM-MATRIX.md, `curriculum/matrix.csv`). No objective meets the completion gates. Instruction is about 52,000 words against a provisional ~317,000. 32% of items carry every field the brief requires.
- **PcM topic matrix.** 109 required topics, each graded from a full reading of the PcM lessons: 54 taught, 24 partly taught, 31 absent. Handbook sections are taken from the recorded crosswalk, not from memory.
- **Teach-before-test.** Nine PcM questions test material the lessons don't teach (PcM 4.2, 1.4, 1.1). Confirmed by reading; they are the subject of the first content batch.
- **Correction.** NCARB cognitive levels and weight ranges added for the 74 objectives that lacked them (ARE 5.0 Guidelines, Oct 2026, read via web extraction, so recorded as an issuer-publication check). They match the 17 objectives already recorded, and all 27 section sums fall inside NCARB's ranges. A new check in `browser-reliability` keeps this in place.
- **New documents.** CURRICULUM-ACCEPTANCE.md (the brief's §10 gates made checkable), CURRICULUM-ROADMAP.md (PcM first, in 10 batches), and the textbook section of SOURCE-REQUIREMENTS.md.
- **Tests.** 32/32 browser and 5/5 unit tests passed locally with the corrected weights.

## 2026-12-15: Source-to-curriculum audit, batch SA-1 (Claude)

- **New:** SOURCE-CURRICULUM-MATRIX.md and curriculum/source-curriculum.json (inventory of all 30 library files, Handbook article map, reading-guide crosswalk, AIA outlines, traced coverage, outdated findings). Tools in tools/source-audit/.
- **Corrected stale records:** CLAIM-VERIFICATION.json lacked the 41 PcM-7a source checks; the reference tool now reads qa-pcm7.js. Six documents listed as "not opened" are now extracted.
- **Registry:** PcM objectives with untraced reading-guide passages are marked not sufficient (registry PcM: 3 → 2 of 12).
- **No curriculum content changed.** Nothing is marked complete; the PcM gap passages are batch SA-2.

## 2026-12-15: PcM assessment fields and source checks, batch PcM-7a (Claude)

- **Field rule tightened** in tools/curriculum_matrix.cjs. Each incorrect option now needs its own explanation of at least 40 characters (the old rule accepted 12 characters on every option). Concept mapping now counts explicit maps. The rule applies bank-wide and is stated in CURRICULUM-MATRIX.md.
- **PcM items:** 190 of 190 carry every §4 field (was 53). 203 wrong-option explanations, 14 rationales, 41 concept maps, 6 new concepts, 7 history entries from existing review records. One wrong-option note was incorrect and is corrected (q-pcm-v01). No answer key changed. Details in CURRICULUM-ROADMAP.md.
- **Source checks:** 41 internal items checked against the Handbook, A133/A141, the NCARB Model Rules (re-read 2026-12-15) and EEOC pages. PcM: source 99, calc-checked 11, internal 80.
- **Defect found by the new test:** q-pcm-p13 (3.3) was mapped to a concept that listed only 3.2; that concept now lists 3.3 as well.
- **Earlier records kept:** a source check keeps the replaced review record as `verify.prev`. browser-pcm checks that q-pcm-p01's pilot record survives, and it accepts A141 sections and dated NCARB rule citations.
- **Tests.** 34/34 browser and 5/5 unit tests passed locally.
- **Independent review:** none yet on PcM items (ChatGPT or licensed architect).

## 2026-12-14: PcM textbook, batch PcM-6 (Claude)

- **Five new textbook sections** for PcM 1.3 (NCARB Model Rules rule by rule; the AIA Code), 1.4 (codes, owner duties, shared fault, documentation) and 3.1 (winning work; changed and additional services). Every PcM topic is now graded T. 67 source-checked claims, 7 labelled "Not source-checked".
- **Item feedback.** 57 PcM items now link to the section that teaches them.
- **Tests.** `browser-textbook` checks 25 sections and 38 teach-before-test items. With no gaps left, its gap-list check now confirms that chapters 1.3, 1.4 and 3.1 list exactly the gaps the topic table shows (none). Accessibility runs on chapters 1.3, 1.4 and 3.1 too. QA_33/33 browser and 5/5 unit tests passed locally on this content.

## 2026-12-14: PcM textbook, batch PcM-5 (Claude)

- **Six new textbook sections** for PcM 3.3 (finding project risk; controlling risk through the owner's budget, the paper trail and consultants), 2.3 (markets and cycles; growth through mergers and acquisitions; negotiating and firm policy) and 1.2 (the firm as an employer). 86 source-checked claims, 9 labelled "Not source-checked".
- **Item feedback.** 40 PcM items now link to the section that teaches them.
- **Tests.** `browser-textbook` checks 20 sections and 31 teach-before-test items, moves the gap-list check to chapter 3.1 (2.3 no longer has gaps) and asserts that the chapter still has gaps, and runs accessibility on chapters 1.2, 2.3 and 3.3. QA_33/33 browser and 5/5 unit tests passed locally on this content.

## 2026-12-14: PcM textbook, batch PcM-4 (Claude)

- **Five new textbook sections** for PcM 1.1 (staffing; technology, equipment and space), 4.1 (firm types, collaborations and choosing a structure) and 4.2 (office standards and records; phase deliverables and consultants), and the 1.1 people section extended with AXP supervision and continuing education from NCARB's AXP Guidelines effective Nov. 18, 2025. 86 new source-checked claims; 8 labelled "Not source-checked".
- **Item feedback.** 30 PcM items now link to the section that teaches them.
- **Tests.** `browser-textbook` now checks 14 sections, accepts dated web-page locators for regulators' pages, checks 25 teach-before-test items, and runs accessibility on chapters 1.1 and 4.1 as well. QA_33/33 browser and 5/5 unit tests passed locally on this content.

## 2026-12-14: PcM textbook, batch PcM-3 (Claude)

- **Six new textbook sections** for the three heaviest PcM objectives: 2.1 (financing the practice; project budgets to firm results), 2.2 (resolving disputes; contract and tort), 3.2 (standard contract documents; multiple prime, bridging and P3). 100 claims checked against Handbook pages or AIA B101–2017/A133–2019 sections; 3 publisher statements (ConsensusDocs, EJCDC, DBIA) shown as "Publisher's own page"; 9 labelled as Claude's application or recomputed arithmetic.
- **Item feedback.** 18 PcM items now link to the section that teaches them. q-pcm-z04's explanation now gives the Handbook's 1.5 current-ratio minimum.
- **Tests.** `browser-textbook` now checks nine sections, section-number citations for AIA documents, the publisher label, 18 teach-before-test items, gap lists, and accessibility on chapters 2.1, 2.2 and 3.2 in light and dark at desktop and phone widths. QA_33/33 browser and 5/5 unit tests passed locally on this content.

## 2026-12-14: PcM textbook, batches PcM-1 and PcM-2 (Claude)

- **Textbooks (PcM-1).** A new Textbooks tab under Divisions & Lessons. The PcM textbook has 12 chapters, one per NCARB objective, each showing:
  - the objective's cognitive level, exam share and question count;
  - its sections, drawn from the lessons by reference, so lesson progress, notes, bookmarks and IDs are unchanged and interactive exercises still work;
  - misconceptions, an exam-application note, references and a practice button;
  - the topics not yet written, from the topic review.
- **Teach before test (PcM-2).** Three new sections, 882–1,152 words each, written from Handbook pages read for this batch:
  - 1.4, how the standard of care is applied in a claim (§5.1);
  - 4.2, firm standards and quality management (§5.11, §10.4, §12.1–12.4);
  - 1.1, developing people (§8.4).

  Each lists its 42 page-cited claims in total, and marks the few that are Claude's own synthesis or illustration as "not source-checked". The nine items that tested untaught material now link to these sections from their feedback.
- **Topic grades.** PcM is now 59 taught, 29 partly taught and 21 absent.
- **Fixed.** Fourteen dark-mode rules applied only when dark mode was chosen in Settings, not when it came from the device setting. They are now mirrored, with a check in CI.
- **Tests.** New `browser-textbook` test in CI.
