# Phase 2F review screenshots (2026-12-14)

Taken by `tests/browser-a11y.cjs` from build `570da8b183`. The state is fictional: a new learner who chose PPD with an exam on 2027-03-15 and has no other records.

There are 13 views:
- Home
- Today's Plan
- Divisions
- a lesson (Construction Types, Allowable Height & Area)
- a practice question
- Flashcards
- Practice Exams: Adaptive practice
- Practice Exams: Full-length exams
- Case Studies
- the PPD readiness report
- the Study Planner
- My Notes
- the Reference Library

Each view has three files:
- `<view>-360-light.jpg`: phone width.
- `<view>-1280-light.jpg`: desktop.
- `<view>-1280-dark.jpg`: desktop, dark mode.

Every CI run also uploads the full set (360, 768 and 1280 px in light, plus 1280 dark) as the `screenshots-2f` artifact.

The previews on the case cards are the cases' own exhibit drawings: case-library EX-04, case-rec EX-02 and case-firehall EX-07. The test checks that each preview matches its exhibit.
