# Phase 1: reliability audit

Platform Refinement Program, Phase 1. Claude, 2026-12-14, branch `phases-1-6-qa`, starting from 6f9e968.

For each issue below: how it was reproduced, the root cause, the fix, and the test that now guards it. "Verified" means a test ran and passed. It does not mean a feature exists.

## 1. Planner showed 155 minutes against a 150-minute target

- **Reproduced:** 5 days × 30 min gave activities of 75 + 40 + 25 + 15 = 155 min.
- **Cause:** each activity's share was rounded to 5 minutes on its own (37.5 → 40, 22.5 → 25), with no step making the rounded parts add up.
- **Fix:** `PW.split` uses largest-remainder apportionment in 5-minute units. The parts always equal the total; every activity gets at least 5 minutes when the week allows; zero-minute activities are hidden. 150 min now splits 75 / 40 / 20 / 15.
- **Found while fixing:**
  - The multi-week schedule had the same class of fault. Every objective got at least half an hour, rounded, so the study items exceeded the budget, and the excess landed in the last study week (3.0 h against 2.5 h).
  - The final week added a full NCARB practice-exam sitting on top of the weekly hours (6.5 h).
  - The header reported weeks × hours (40 h) while the weeks added to 44.5 h.
- **Scheduler fix:**
  - Weeks fill to the weekly limit and no further. Work that doesn't fit is listed as unscheduled, with a prompt to add time or move the date.
  - The practice-exam sitting is listed as a separate, longer sitting outside the weekly hours.
  - The header now reads "N-week plan · X of Y h scheduled".
- **Verified:** `browser-reliability` covers 120 configurations: 1, 2, 3 or 6 divisions; 1 to 40 weeks; from 1 day × 15 min up to 7 days × 240 min. No week exceeds the weekly hours, scheduled time is never above available time, and every weekly split adds up exactly.

## 2. Configured weekly hours differed from the active plan

- **Cause 1: weekly time was stored three ways** (`hours`, `days`, `mins`), and different screens fell back to different defaults:
  - the multi-week plan to 8 h;
  - the weekly split and Getting Started to 5 days × 30 min;
  - the time check and the planner inputs to 60 minutes a day.
  With older or partly migrated data, each screen could show a different week.
- **Cause 2: exam dates.** Onboarding saved dates only per division. The multi-week plan and the "exam within 21 days" recommendation read the older single-date field, which onboarding never filled. A new user saw "Choose a target date…" when a date was set, and never got exam-proximity recommendations from that path.
- **Cause 3: session length.** It snapped to 15, 30, 45 or 60 minutes, so 90 minutes a day in the planner produced 60-minute daily plans.
- **Fix:**
  - `E.weekly()` and `E.normPlanner()` are now the single source. They are applied on load, on restore, at onboarding and on every planner edit, and every reader uses them: planner, weekly split, time check, multi-week plan, Getting Started, Today, Home.
  - The single exam date is derived from the nearest booked division.
  - The configured session length is always offered and is the default.
- **Verified:** `browser-reliability` checks that onboarding-style data gets its exam date and that days × minutes = hours. The 75-day simulation (`browser-month`) passes with the shared source.

## 3. 1,244 items reported, 1,125 in the division readiness counts

- **Cause:** two counts. Practice Exams counted stand-alone plus case-study items (1,244 in the older build; 1,264 now). The readiness pages counted stand-alone questions only (1,125 then; 1,145 now), but their "seen" count included case-study answers. So "seen" could exceed the total.
- **Fix:** both counts use one set: original stand-alone plus case-study items, never generated practice. Practice Exams shows the breakdown: "1,264 original items in the bank (1,145 stand-alone + 119 in case studies)".
- **Verified:** `browser-reliability` checks that the six readiness totals add up to the bank figure, and that the label shows it.

## 4. NCARB links, exam specifications and duration formatting

- **Specifications.** These were compared with NCARB's *ARE 5.0 Guidelines* (October 2026 edition) and the division pages, on 2026-12-14:
  - items, scored and pretest items;
  - up to N case studies and case items;
  - test time, break and appointment.
  All matched, except that PA, PPD, PDD and CE lacked the case-item limit, which is now added.
- **Display bug.** Cards showed "3 h h", because a text replacement turned "3 h 00 min" into "3 h h".
- **Parsing bug.** A recommendation read "4 h 05 min" with `parseInt` and got **4 minutes** instead of 245.
- **Fix:**
  - `ARE.durMin` and `ARE.fmtDur` are used at every site, in NCARB's style ("3 hr", "2 hr 40 min", "4 hr 5 min").
  - Official links (`ARE.NCARB_LINKS`) now appear on the format table, each division page and each practice-exam card. They cover the Guidelines, the six division pages, practice exams and scheduling; the addresses were read from ncarb.org on 2026-12-14.
  - Practice-exam cards say the scored version is in the NCARB Record.
- **Verified:** `browser-reliability` checks the formatter output, the minutes for all six divisions, that no "h h" appears, and that the official links are present.

## 5. Competency, coverage, readiness, misconception and retention calculations

| Calculation | Finding | Action |
|---|---|---|
| Competency: Proficient | **Fault.** It required 2 correct *answers* at application level, so one question answered correctly on two days qualified (reproduced). | Now requires 2 *different* application-level questions. Reason text updated. |
| Competency: accuracy | **Fault.** The latest answer always counted in full, so answering the same two missed questions three more times raised accuracy from 0% to 81% (reproduced). | Familiarity weighting: first answer 1; repeat after a wrong answer 0.6; repeat of a correctly answered question 0.25. The same history now shows 56% and Developing: gaps. |
| Evidence coverage and readiness | Weighted by objective exam weight and status points; consistent. | No change. |
| Readiness check | Uses first attempts and first sittings only. | No change. |
| Misconceptions | Inferred from a confident wrong answer, or the same wrong choice twice, until a later correct answer 24 hours or more afterwards. The calculation is sound, but the app calls these "misconceptions" when they are **inferences**, not observed facts. | Wording moved to Phase 4, which separates observed errors from inferred misconceptions. |
| Retention | Due reviews follow the spaced-repetition schedule; Mastered needs a correct re-test 7 days or more later. The 75-day simulation confirmed the reviews come back. | No change. |

**Verified:** `browser-reliability` covers one application question answered twice (not Proficient), two different questions (Proficient), and two missed questions repeated (accuracy under 60%, Developing: gaps). All other browser tests still pass after the change, including the 10 learner profiles.

## 6. Repeated-question exposure

- **Safeguards that already existed:**
  - An answer within 24 hours of the previous try on the same question counts once.
  - Assisted answers (hint, worked solution, tutor, retry) don't count.
  - The readiness check uses first attempts only.
  - Timed forms keep sibling question families off the same form.
- **Added:** familiarity weighting, and distinct questions for Proficient (section 5).
- **Remaining limit:** each division supports two fully disjoint timed forms. From the third form, some items repeat: PcM 14, PjM 31, PA 26, PPD 36, PDD 30, CE 32 (QUESTION-REGISTRY.json). The Practice Exams page reports this overlap. Expanding the inventory (gap: 432) is the real cure.

## 7. Release blockers and source verification

- **Release blockers:** none known.
- **Source verification is incomplete:** 783 of 1,264 items are reviewed internally without the primary source; 277 are source-checked, 19 checked against issuer publications and 185 recalculated (QA-COVERAGE.md). The main gap is IBC 2021 text for PPD and PDD.
- **Independent review:** ChatGPT has reviewed PPD x01–x34; its PA report has not arrived.

## Tests at the end of Phase 1

- 26/26 browser tests passed locally, including the new `browser-reliability`.
- 5/5 unit tests passed.
- CI result: see QA-ROADMAP.md.
