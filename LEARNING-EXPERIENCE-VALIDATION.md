# Integrated learning experience validation

Started 2026-12-11 by Claude on branch `phases-1-6-qa`. The student profiles are deterministic fictional data written for automated tests, not real users. No real student testing has been done.

## Executive summary

The core learning cycle now works end to end in automated browser tests for ten fictional student types: diagnose, learn, apply, evaluate, correct, retain and reassess. This batch found and fixed seven defects on the student path:

1. **The diagnostic skipped part of the exam.** PjM's section 5 was never sampled, and PPD/PDD section 5 only sometimes, because the old sampler stopped at 12 picks. It now covers every section every time.
2. **Nothing explained the diagnostic result.** It ended like an ordinary practice set. There is now a report showing what appears understood, what needs learning, what was not assessed and why each lesson is recommended. A diagnostic never sets anything above *Introduced*.
3. **A new student's plan was mostly empty.** Today's Plan opened with "Quick recall (none are due yet)" and an empty retention check, with no diagnostic or lesson. For a student with fewer than 6 independent answers in the division, the plan now starts with a short diagnostic, and the empty steps are removed.
4. **There was no first-run setup.** It is now an optional card on the dashboard (divisions, exam date, study days, session length) that can be skipped and edited later. It states that self-report is not evidence. The dashboard no longer says "built from your record" when there is no record.
5. **A returning student saw only "study a lesson".** After 75 days away, the fictional student had 40 reviews due and 7 objectives unpractised for weeks, but no review was recommended. A spaced-review recommendation now appears.
6. **Exam preparation never appeared in the recommendations.** Within 60 days of an exam, a case study is now recommended once at least 25% of the division's objectives are Developing or better. A timed form is recommended once at least 50% are, or within the last 14 days before the exam, and not again within 7 days of the last one.
   - The thresholds are new rules, not changes to existing ones, and they are stated in the recommendation text.
   - Students can still start any exam themselves.
7. **Remediation and calculators were hard to reach.**
   - After a timed form there was no remediation step. The report now lists objectives under 70% (two or more items each) with the lesson link and a practice set that prefers questions the student hasn't seen.
   - Concept pages did not link their calculators or simulators. 58 of 82 concepts now link the interactive tools found in their own lessons.

Also fixed: plan steps showed the text "undefined" as their icon when the step was a correction step. Every plan step now states its expected outcome.

**Readiness determination: Not ready for final user acceptance testing.** The integrated journeys work, but two blockers remain. The assessment content is not verified (ASSESSMENT-VALIDATION.md: all six divisions not assessment-ready). Several Phase 6 privacy and security items are documented but unresolved (see Remaining risks).

## Student journey validation (tests/browser-profiles.cjs)

| Profile | Result | What is checked |
|---|---|---|
| A New candidate | Pass | Setup card and its explanation → saved plan → diagnostic opens the plan → every PjM section sampled → diagnostic report → max level Introduced → plan rebuilt with a PjM lesson and no repeat diagnostic |
| B Experienced professional | Pass | Skip setup → 11 of 12 correct still stays Introduced → the one miss named under "Needs learning" → advanced lesson opens directly, with no prerequisite lock |
| C Financial misconception | Pass | Confident wrong break-even answer → concept fix (principle) → firm finance simulator opens in its lesson → two different questions → retention scheduled. The deeper path is in browser-journey.cjs |
| D Construction detailing | Pass | PDD miss → feedback links to instruction → PDD lesson with control-layer viewer → drawing-based (hotspot) item renders its drawing |
| E Approaching exam | Pass | Countdown on dashboard → case and timed form recommended → timed form → remediation plan → targeted practice → no second form within 7 days |
| F Several divisions | Pass | PcM answers leave PjM levels unchanged → nearest exam leads the plan → time check lists both exams in order → cross-division concept links exist |
| G Returning after 75 days | Pass after fix 5 | Progress kept → 40 reviews due → spaced review recommended → "Retention reviews due" on dashboard |
| H Mobile (390 px) | Pass | Dashboard, Today, Divisions, two lessons (incl. PDD detail viewer), flashcards, notes, planner, exams and progress pages: no horizontal page overflow |
| I 15 minutes a day | Pass | 15-minute plan fits, every step ≥ 2 min → planner warns the workload doesn't fit → session-length preference used |
| J Restore a backup | Pass | Wipe, then restore → answers, lesson, note, bookmark, card and exam history back → competency levels and recommendations identical |

## Learning pathway validation

| Pathway | Status |
|---|---|
| Onboarding → diagnostic → plan → first lesson | **Complete** (corrected this batch) |
| Wrong answer → misconception fix → tool → different questions → retention | **Complete** for concepts with registered diagrams and tools. **Partial** for 24 concepts with no linked interactive tool |
| Timed exam → report → remediation → reassessment | **Complete** (remediation added). A fresh form is the fair re-test, and forms overlap (see ASSESSMENT-VALIDATION.md) |
| Returning student → retention → updated plan | **Complete** (corrected) |
| Case-study preparation | **Partial**: recommended near the exam. PDD and CE cases are thin (3–4 eligible items) |
| Cross-division pathway (PcM opportunity → CE contract administration) | **Partial**: concepts link across divisions, but there is no guided six-division pathway yet |
| Backup → restore → same recommendations | **Complete** |

## Feature integration

| Area | Assessment |
|---|---|
| Dashboard | Four measures stay separate (lessons, objectives introduced, competency, evidence coverage), plus accuracy, retention, exams and countdown. The first-run card is optional |
| Today's Plan | Built from evidence. The diagnostic comes first when evidence is thin. Every step states its duration, outcome and links. Skip, replace, change time and resume already existed |
| Lessons, concepts, diagrams, tools | Concept pages link lesson sections, worked examples, diagrams and (new) tools. 24 concepts have no tool |
| Assessments, competency, retention | Diagnostics and tools never award competency. Assisted, repeated and AI answers excluded (existing rules, retested) |
| Study planner | Time check warns when the workload doesn't fit. The weekly plan recalculates from evidence |
| Case studies and exam simulations | Exam restrictions from the assessment sprint. Recommendations now point to them near the exam |
| Flashcards, notes, bookmarks | Persist and restore (profile J). AI flashcards stay drafts until approved (existing test) |
| AI tutor and references | Mocked provider tests only (browser-tutor, browser-ingest). Live provider untested |

## Functional validation (local run, 2026-12-11, before commit)

- Unit tests: 5 passed, 0 failed.
- Browser suites, all passed locally: smoke, phase1 (1440 and 390 px), exam, concepts, tutor, ingest, curriculum, journey, data, pjm, pa, pa-journey, ppd, pdd, ce, pcm, registry, assessment, **profiles (new)**, **navigation (new)**.
- Not run locally: browser-pwa (needs a service worker on localhost, which hangs in this workspace). It runs in CI.
- Navigation: 148 routes and 151 link targets, no dead ends or broken links. `#progress` is a deliberate alias of `#readiness`.
- Accessibility: axe finds no critical or serious violations on the dashboard (with setup card), Today's Plan or a concept page with tools. No full keyboard or screen-reader walkthrough has been done.
- Performance (existing data suite, headless Chromium, not a real device): 6,000 answers / 300 notes / 400 cards / 40 exams load in about 0.5 s; competency 3 ms, recommendations 8 ms, dashboard 20 ms, restore 40 ms.
- CI: run 48810467476 passed on 999fadf, including browser-pwa.

## Remaining risks

- **Educational:**
  - 869 of 1,012 items have no recorded verification.
  - 1–3 non-overlapping exam forms per division.
  - No guided six-division pathway.
  - 24 concepts have no interactive tool.
  - The cognitive-level classification is a heuristic.
- **Privacy and security (Phase 6):**
  - AI keys stay in browser memory, with no server-side proxy (needs approval).
  - Provider-side retention is outside the app's control.
  - No OCR.
  - The PDF reader loads from a CDN.
  - Live-provider tutor behaviour is untested.
- **Functional:** the exam lock is client-side only. The PWA test runs only in CI.
- **Accessibility:** automated scans only.
- **Real users:** none. Every profile is fictional.

## Release gates (none relaxed)

| Gate | Status |
|---|---|
| Critical student journeys function | Met in automated tests (10 profiles) |
| Core resources connected | Mostly met (24 concepts without tools) |
| Recommendations meaningful and transparent | Met: each carries why and evidence |
| Competency evidence accurate | Met for the rules tested. Item correctness is unverified for 869 items, so not fully met |
| Exam restrictions as documented | Met (client-side, documented as such) |
| Progress preserved; backup and restore | Met |
| Critical privacy and security resolved or blocking | Blocking: Phase 6 items above |
| Critical accessibility resolved | Not shown: automated scan only |
| Critical end-to-end tests pass | Met: CI run 48810467476 on 999fadf |
