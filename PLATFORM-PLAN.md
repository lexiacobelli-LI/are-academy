# Platform Refinement Program: plan and acceptance criteria

Owner's brief: "ARE Academy — Platform Refinement and Educational Integration Program" (2026-12-14).

**Rules for every batch**
- Work on `phases-1-6-qa`, in bounded batches.
- Refresh the branch before each commit; never edit ChatGPT's review files.
- Keep IDs, progress, notes and visual identity.
- No AI-generated video; no fabricated sources or statistics.
- No merge or deployment without approval.
- A batch is complete only when its acceptance tests pass and its results are written down.

| Phase | Status |
|---|---|
| 1. Reliability audit | **Done 2026-12-14.** See PHASE1-RELIABILITY.md. |
| 2. Interface and information architecture | **Interface work done (2A–2F, 2026-12-14)**, pending Lexy's review of the preview. Next: Phase 3 gap analysis of the 91 objectives. |
| 3. Educational quality | Planned |
| 4. Learning integration | Planned |
| 5. Project-based learning | Planned |

## Phase 2: Interface and information architecture

**Existing features to reuse, not rebuild**
- Home: Today's Plan, study path, recommendations.
- Practice Exams: timed forms A/B/R, NCARB practice-exam cards, simulated exams.
- Two separate custom-question builders: "Build a Quiz" (views.js) and "Custom Practice Set" (exam5.js).
- Progress and readiness pages, the planner, and 19 case packages with exhibits.

| Batch | Work | Acceptance criteria (measured, with tests) |
|---|---|---|
| **2A Practice hub** | Practice Exams becomes one hub with five views: Adaptive practice, Custom practice, Full-length exams, Coverage, History. "Build a Quiz" and "Custom Practice Set" merge into one Custom practice workflow: division, sections or objectives, count, difficulty, unseen-only, timed or untimed. | One custom builder remains, and every option of both old builders is available. Old links open the new view. Each full-length exam card shows attempts, last and best first-sitting score, and the share of its items you have already seen. Coverage shows items per objective and how many you have seen. History lists every session with its score. A browser test exercises each view. |
| **2B Division filter** | One division filter in the header. It is remembered and applies to Library, Flashcards, Practice, Cases, Progress and Notes. | Choosing a division filters all six views; "All" restores them; the choice survives a reload. Tested per view. |
| **2C Home dashboard** | Home leads with the recommended session (one primary action). Secondary information is reduced to at most three panels; the rest stays reachable by links. | The first screen at 1280 × 900 and 390 × 844 shows the session and its Start button with no scrolling. Page height drops by at least 40%. Every destination that was reachable from Home still is (link check). |
| **2D Weekly calendar** | A seven-day calendar built from the weekly split and the multi-week plan: what to do each study day, how long, done or missed, with rescheduling. | The days sum to the configured weekly minutes. Missed days move forward without exceeding a day's minutes. Changing days or minutes updates it at once. Property test over the Phase 1 configurations. |
| **2E Readiness milestones** | Readiness shown as evidence milestones, each with its evidence and next action:<br>• every objective introduced<br>• Proficient on half the exam weight<br>• two timed forms at 70% or more on first sittings<br>• case items at 70% or more<br>• retention re-tests at 75% or more | Each milestone is computed from first attempts and named evidence. No pass probability is shown. Tested with synthetic histories at each milestone. |
| **2F Visual and accessibility** | Typography scale, spacing, contrast and button hierarchy. Responsive layouts at 360, 768 and 1280 px. Case-study cards show a preview of the case's own exhibit drawing where one exists. | An accessibility checker (axe-core) finds no serious or critical violations on 12 main views. Tap targets are at least 44 px and nothing scrolls sideways at 360 px. Case previews come only from existing exhibits. Screenshots are kept for review. |

## Phase 3: Educational quality

| Batch | Work | Acceptance criteria |
|---|---|---|
| **3A Gap analysis first** | Score all 91 objectives on nine criteria:<br>• written lesson depth<br>• accurate diagram<br>• worked calculation (where the objective calls for one)<br>• interactive exercise<br>• drawing interpretation<br>• code application<br>• systems integration<br>• scenario judgment<br>• primary reference with edition and section | CURRICULUM-GAPS.md has a 91 × 9 matrix with evidence for each cell (lesson ID, figure, item IDs) and a ranked gap list. No authoring starts before it exists. |
| **3B onwards: Authoring batches** | Fill the top-ranked gaps, about 6 objectives per batch, with PPD and PDD first. | Each new lesson section, diagram or item carries a source record (edition, section) or an honest `internal` class. Diagrams are checked against the cited dimensions and rules. No length cues; near-duplicate check passes. The gap matrix is updated each batch. |

## Phase 4: Learning integration

| Batch | Work | Acceptance criteria |
|---|---|---|
| **4A The missed-question loop** | A wrong answer leads to:<br>• the concept explanation<br>• the exact lesson section<br>• one alternative question on the same concept, from a different question family<br>• a scheduled retention check 3–7 days later | A browser test misses a question and confirms each step and its timing. The alternative is never a sibling of the missed item. |
| **4B Observed or inferred** | Show observed errors ("you chose X on question Q on date D") apart from inferred misconceptions ("possible misconception, inferred from a confident wrong answer and a repeated choice"), with the evidence behind each. | Every misconception display gives its evidence type. Test cases cover a single error, a confident error and a repeated choice. |
| **4C Familiarity** | Mark familiar items in practice. Proficient and Mastered need unseen evidence (partly done in Phase 1). Notes, flashcards and the tutor share the same objective and concept context. | Proficient cannot be reached from repeated items alone; tested. A note or flashcard created from a question links back to its objective and concept. |

## Phase 5: Project-based learning

| Batch | Work | Acceptance criteria |
|---|---|---|
| **5A Project map** | Map the existing fictional projects (19 case packages, including Cedar, Fieldstone and Firehall) by phase and division; pick one or two anchor projects. | A map shows each project's phases and exhibits; reused resources are named. |
| **5B Connected project** | One anchor project runs through PcM → PjM → PA → PPD → PDD → CE, with decisions carried between phases. Example: a configuration choice in PPD changes PDD details and a CE change order. | At least 3 carried decisions, each with a verified consequence later on. Items follow the exam format and are reviewed like the rest of the bank. |

## Order and reporting
- Phase 2 starts with batch 2A, then 2B, 2C, 2D, 2E and 2F.
- After each batch: run the tests (regression, accessibility, responsive and the 75-day journey), commit, check CI, update the private preview, and report what was done, the test results and the limitations.

## Visual identity: "Blueprint arcade" (chosen by Lexy, 2026-12-14)

Lexy asked for a fun, engaging identity and new fonts, and chose this direction from three proposals. It replaces the earlier warm-paper look across the whole app.

**Colours**
- **Blueprint blue** `#2346D6`: the navigation rail and the session sheet.
- **Navy** `#14205E`: text.
- **Highlighter yellow** `#FFD84D`: primary buttons, which have a pressable navy edge.
- **Markup red** `#FF5B3A`, shown as `#AE2C12` where it is text: the current step and alerts.
- **Grid**: a faint blueprint grid on the page.
- **Dark mode**: a navy night version of the same palette.

**Type**
- **Unbounded** for page and section titles and key figures.
- **Figtree** for everything else, including lessons.
- The Easy-read option (Atkinson Hyperlegible) is unchanged.
- Labels are in sentence case; the all-caps monospace labels are gone.

**Implementation**
- A new last style layer, `source/src/identity.css`. The older `style.css` and `design.css` stay underneath for layout.
- The fonts are loaded from Google Fonts in `build.py`.

### 2C Home: done (2026-12-14)

**New layout**
- **Session sheet:** today's steps, numbered, each with its minutes, and one primary Start or Continue button.
- **Title block:** focus division, exam countdown, session length, this week's minutes against the target, and reviews due.
- **Where you stand:** one table of the six divisions in study order, each with its stage, objectives by level, coverage and exam date. The six required measures sit beneath it.
- **Also worth doing:** three recommendations, one line each.
- **Quick actions:** 5-minute review, due questions, notes, exam history and the readiness report.

**Removed from Home (still one click away)**
- The study-path chips.
- The "Six divisions" and "Your ARE preparation" panels, now merged into Where you stand.
- The mini-stat tiles and the "Needs review" list.
- The recent-exam bars (on Practice Exams → History).
- The separate countdown chip (now in the title block).

**Acceptance results (`tests/browser-home.cjs`, in CI)**
- **Start without scrolling:** visible at 1280 × 900 and 390 × 844, in light and dark.
- **Height:** 1,446 px desktop (was 2,442, 41% shorter) and 1,970 px phone with the real fonts (was 3,652, 46% shorter); 2,035 px phone in CI, where web fonts are blocked and fallback fonts are used (44% shorter).
- **Steps** add up to the session minutes.
- **Measures:** all required measures present.
- **Contrast:** no axe violations.
- **Navigation:** every link that was on Home is still reachable.

**Contrast fixes found along the way**
- The markup red was darkened so it reaches 4.5:1 on its tint.
- The page title in the phone top bar is now white.
- The minutes on the current step stay dark in dark mode.

### 2A Practice hub: done (2026-12-14)

Practice Exams is now one hub with five views, each with its own address, shown as tabs:

| View | Address | What it holds |
|---|---|---|
| Adaptive practice | `#exams` | Targeted, due, missed and flagged sets; a one-click adaptive set of 10 or 25 in a chosen division |
| Custom practice | `#exams-custom` | The single builder (below) |
| Full-length exams | `#exams-full` | A card per division; the testing-screen tutorial; NCARB official practice exams |
| Coverage | `#exams-coverage` | Bank against NCARB section weights; items per objective and how many you have seen |
| History | `#exams-history` | Every session with its score, and accuracy by question type |

**One builder.** "Build a quiz" and "Custom practice set" are merged. Every option of both is kept:
- division, including all divisions mixed;
- objective;
- any count from 3 to 100;
- adaptive or random order;
- not yet answered, previously missed, or flagged;
- cognitive level;
- feedback after each question, or at the end, timed at NCARB pace;
- matching and sequencing drills in practice.

Two options are new: a whole NCARB section, and estimated difficulty. The choices are remembered; an older saved custom-set choice is carried over. Timed sets never include drills or generated items.

**Full-length cards** show attempts, last score, best first-sitting score and, for each of Forms A to C, the share of its questions already answered. A first sitting is the first attempt at Forms A, B or C; retakes and randomized forms are excluded because they repeat questions. Each card still states how much the forms overlap.

**Links.** Home's "Exam history" opens History. An unknown or older view address opens the hub. During a timed exam only the first view stays open, to resume or discard, as before.

**Acceptance results (`tests/browser-practice-hub.cjs`, in CI)**
- **Views:** five views, each with its tab marked current.
- **Builder:** exactly one, and the old builders are gone. Every option is checked against the questions it selects. Timed and practice sessions start from the interface (a 12-item timed section set, a 37-item mixed adaptive set).
- **Adaptive set:** starts in the chosen division.
- **Card figures:** checked against seeded attempts, which confirms that a retake doesn't count as a first sitting.
- **Coverage:** one row per objective, with seen items counted.
- **History:** all 40 seeded sessions listed.
- **Contrast and layout:** no axe contrast violations in any view at 1280 and 390, light and dark; no sideways scrolling on a phone.
- **Existing tests:** seven that start full-length forms now open `#exams-full`.

### 2B Division filter: done (2026-12-14)

**One filter.** A single row of division buttons (All, PcM, PjM, PA, PPD, PDD, CE) sits at the top of every view it narrows. The choice is saved with your progress, so it survives a reload and carries from one view to the next.

**Filters that were removed.** The separate filters it replaces are gone:
- the Library division chips;
- the Flashcards division chips;
- the Learning Notes division menu;
- the Readiness division chips;
- the Custom practice division menu, which now changes the shared filter.

**What it narrows**

| View | Effect of choosing a division |
|---|---|
| Library | Lessons and the curriculum coverage table |
| Flashcards | The deck; the All / Due / Missed choices still apply within it |
| Practice | Due, missed and flagged sets; the adaptive set; the custom builder's division; full-length cards; NCARB official cards; coverage; history. History says how many sessions in other divisions or mixed are hidden. |
| Cases | Cases that include the division |
| Progress | Readiness opens that division's report, and opening a division report sets the filter. Competency lists that division. |
| Notes | Learning notes and their section menu; lesson notes; bookmarks to lessons and questions. Bookmarks with no division, such as glossary terms and handbook topics, stay visible. |

**Not filtered, and the filter is not shown there**
- Home, the planner and the reference library cover all divisions.
- Analytics is not narrowed yet, so it doesn't show the filter rather than suggest otherwise.
- Targeted practice still draws from all divisions.

**Acceptance results (`tests/browser-divfilter.cjs`, in CI)**
- **Each view:** checked separately against fictional records in two divisions.
- **Persistence:** the choice survives a reload and carries across views.
- **All:** restores Library, Flashcards, Readiness and Notes.
- **Shared filter:** the builder's division and the shared filter stay the same; opening a division report sets the filter, and its "All divisions" link clears it.
- **Absent where it doesn't apply:** no filter on Home, the planner, the reference library or Analytics.
- **Accessibility:** contrast and button names pass axe in light and dark, and the row fits a phone.

### 2D Weekly calendar: done (2026-12-14)

**Where it is.** "This week" is at the top of the Study Planner and shows Monday to Sunday.

**Study days**
- **Which days.** You choose them with seven day buttons. The choice is saved as `planner.wd`, and the number of days always equals "Study days per week".
- **Defaults.** Changing the number of days resets them to a default pattern: 3 days is Monday, Wednesday and Friday; 5 is weekdays; and so on.
- **Minutes.** Every study day is planned at the configured minutes, so the week always adds up to days × minutes.

**What fills the days**
- **Source.** The work is the multi-week plan's current week. A snapshot is taken when the week starts or when the days, minutes, divisions or exam dates change, and it is trimmed to the study time left in the week.
- **Labels.** Each item reads as a lesson then practice, practice on an objective, a timed simulation, or the review queue, with its minutes.
- **Separate sitting.** The NCARB practice exam's separate sitting is noted below the week rather than squeezed into a day.

**Status of each day**
- **Past study days** are Done when the minutes studied reach the plan, Partly done when some time was logged, and Missed when none was.
- **Today** links to Today's plan.
- **Non-study days** show Rest day, or Extra study if you studied anyway.
- Minutes come from the time logged in lessons and quizzes plus sessions you log yourself.

**Rescheduling**
- **Moving forward.** Work not done on a past day moves to the next study days with room, marked "moved from <day>".
- **Limits.** No day goes over its minutes.
- **Carry-over.** Work that still doesn't fit is listed as carrying over to next week.

**Acceptance results (`tests/browser-calendar.cjs`, in CI)**
- **Property test:** the 120 Phase 1 configurations, each evaluated on all seven days of one week with randomly done, partly done and missed days (840 evaluations, 503 with moved work and 449 with carry-over). It checks that:
  - the days sum to the weekly minutes;
  - no day goes over its minutes;
  - no work is lost (done + ahead + carried = the week's work);
  - moved work only goes forward;
  - nothing carries over while a day has room;
  - the status of each past day is correct;
  - changing minutes or days updates the week at once.
- **Interface:** checked on a simulated Thursday after a done, a short and a missed day. It covers statuses, moved items, carry-over, today's link, day toggles, the inputs, the 3-day default, and keeping at least one day.
- **Accessibility:** no axe contrast, list or button-name violations in light and dark at 1280 and 390, and no sideways scrolling on a phone.

### 2E Readiness milestones: done (2026-12-14)

**Where they are.** Each division's readiness report opens with "Exam readiness": the stage, then five milestones. The readiness overview has a "Milestones" column ("n of 5").

**How they're counted.** Every milestone is worked out from first attempts, first sittings or first re-tests, so repeating familiar questions can't reach it. Each one names the evidence it used and, until reached, one next action that does something (opens a lesson, starts practice on an objective, starts the next form, opens a case study, or starts due reviews). No pass probability is shown, and the panel says the milestones are not a pass prediction.

| Milestone | Reached when |
|---|---|
| Every objective introduced | Each objective has a passed lesson or at least one answered question |
| Proficient on half the exam weight | Objectives carrying at least 50% of the division's exam weight each have first attempts on 5+ different questions at 70%+, including 2 different application-level questions answered correctly |
| Two timed forms at 70% or more | The first sitting of two of Forms A, B and C scored 70%+; retakes and randomized forms don't count |
| Case-study items at 70% or more | First attempts on as many case items as the division's exam can have (PcM 14, PjM, PA and CE 16, PPD and PDD 20), at 70%+. Where the bank has fewer (PcM has 10, PPD 18), all of the bank's items are needed, and the evidence says so. |
| Retention re-tests at 75% or more | 10+ re-tests, at 75%+. A re-test is the first time a question is answered again 7+ days after a correct answer. |

**Changes to the readiness check**
- **One panel.** The milestones replace the four checks they overlapped (objective coverage, timed forms, case studies and retention). The rest stay beneath as "Other signals": unseen-question performance, misconceptions, confidence and lessons. This means the page no longer shows two sets of thresholds.
- **Stricter final check.** The "Ready for a final check" stage now also needs all five milestones. The pathway test's strong learner was raised to 16 CE case items to meet it; the standard was raised, not lowered.

**Acceptance results (`tests/browser-milestones.cjs`, in CI)**
- **Synthetic histories:** 15 in all. Each milestone is tested reached and missed. Five histories only repeat familiar questions or retake forms:
  - repeats after a wrong first attempt;
  - one question answered right 12 times;
  - a form retake and a randomized form;
  - case items retried;
  - repeats within a week.
- **Report:** five milestones, named evidence, working next actions (the "Sit Form B" button opens Form B), and no pass-probability wording.
- **Overview and accessibility:** the overview counts milestones for all six divisions, and axe finds no contrast or list violations in light and dark.

### 2F Visual and accessibility: done (2026-12-14)

**What the audit found and what was fixed**
- **Tablet layout broken (761–1,100 px).** An old Home stat-tile rule (`.mini`) also matched the collapsed sidebar shell (`.app.mini`). It turned the shell into a column, so the sidebar stacked above the page on tablets. The rule now applies only to the tiles. This bug was also in the earlier build.
- **Unnamed buttons.** The sidebar group buttons ("Learn", "Practice", "Review") had no accessible name when the sidebar was collapsed to icons. They now carry the group name.
- **Tap targets.** Buttons, chips, the division filter, tabs, form fields, summaries and top-bar icons were 32–40 px on phones. There is now a 44 × 44 px floor up to 760 px wide. Links inside sentences are exempt, as in WCAG 2.5.5, and a checkbox's target is its label. Tab strips no longer shrink below their text; the reference library's tabs had been overlapping at 360 px.
- **Today's Plan.** Each step is now a two-column grid: icon, then content with its items and buttons underneath. Before, steps were squeezed into a one-word-wide column at 768 px and wasted space at 1280 px.
- **Study plan rows** wrap on phones instead of crushing the text.
- **Button hierarchy.** Each view has one primary (yellow) button. The calendar's "Open today's plan" is now secondary because the study path above it already has the primary one. The lesson page repeats its single action ("Knowledge check") at the top and bottom.

**Case previews.** A case card shows the case's own first drawn exhibit, as an inert, hidden-from-assistive-technology copy with its exhibit number and name. Three cases have one: case-library EX-04, case-rec EX-02 and case-firehall EX-07. The other 16 have no drawing, and nothing is drawn for them.

**Acceptance results (`tests/browser-a11y.cjs`, in CI)**
- **Coverage:** 13 views at 360, 768 and 1280 px, in light and dark (78 page checks).
- **axe:** no serious or critical violations.
- **At 360 px:** every tap target is at least 44 × 44 px, and no controls overlap.
- **Sideways scrolling:** none at 360 or 768 px.
- **Case previews:** each one, parsed by the browser, matches its exhibit drawing and is captioned with that exhibit.
- **Screenshots:** CI uploads the full set as the `screenshots-2f` artifact; a reviewed set of 39 is in `docs/screenshots/2f/`.

The test waits for transitions and the short celebration popup to clear before measuring colour, so contrast is measured on the settled page.

## Superseded by the standalone curriculum program (2026-12-14)

Lexy's brief *Comprehensive Standalone ARE Preparation Development Program* supersedes this plan's Phases 3–5. The interface work above (Phases 1–2) stands. Curriculum work now follows:
- CURRICULUM-ROADMAP.md (the plan);
- CURRICULUM-MATRIX.md (the measured gaps);
- CURRICULUM-ACCEPTANCE.md (the gates);
- the textbook section of SOURCE-REQUIREMENTS.md.
