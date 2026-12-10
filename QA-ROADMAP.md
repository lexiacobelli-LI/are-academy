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
