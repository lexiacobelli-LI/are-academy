# Programming & Analysis (PA): division completion report

Prepared by Claude (AI) on 2026-12-10, branch `phases-1-6-qa`. All counts below were measured in the built app or by the tests named. Nothing here has been reviewed by a licensed architect, and automated tests check arithmetic, structure and behaviour, not professional accuracy.

## Verdict: PA is **not complete**

The written lessons for site, zoning, programming and budget, the interactive tools, the case study and the question bank have moved substantially. Material gaps remain (listed at the end), so PA does not yet meet the division completion standard. Work continues on PA before Project Planning & Design.

## Starting point (measured before this sprint)

6 lessons (532–799 words each, plus 1,431 words of deeper sections); 4 diagrams; 0 interactive tools; 0 structured worked examples; 152 stand-alone questions over 16 objectives; 2 cases with 2 exhibits each; practice forms sharing 13–18 items pairwise.

## Results

| Measure | Result |
|---|---|
| Objectives evaluated | 16 of 16 (pa-1.1 to pa-4.7) |
| Objectives with sufficient coverage | 9 of 16: each has 8+ stand-alone items, a lesson section and at least one analysis- or judgement-level item. The 7 short of that are listed under outstanding deficiencies |
| Lessons reviewed | 6 of 6 |
| Lessons substantially improved | 4 (pa-zoning, pa-site, pa-program, pa-budget). pa-building and pa-existing unchanged |
| Architectural drawings completed | 13 new: zoning vs code; FAR in section; capacity plan and section (live); contour plan with spot elevations (live); site section with cut, fill and swale; net-to-gross; bubble diagram with zones; sun-path plan at 42° N; overhang section; site-analysis plan with 12 overlays (live); adjacency block plan (live); development alternatives; contour V for drainage. Site drawings carry north arrow, scale or "not to scale", labels and a "schematic study, not a construction document" note |
| Interactive exercises completed | 6: zoning capacity calculator, site grading exercise, programming calculator, adjacency planning exercise, site-analysis explorer, site-selection comparison |
| Worked examples verified | 5 structured examples (library capacity, accessible entrance, program to budget, south overhang, site cost comparison); every figure recomputed in tests |
| Questions reviewed | 152 of 152 stand-alone items (automated screens on all; every stem and keyed answer read; every calculation recomputed) |
| Questions corrected | 22 (20 distractor sets rewritten, F-009; 2 stems clarified, F-010). Keys unchanged |
| Validated questions added | 24 stand-alone (q-pa-s01–s25, excluding s16) + 10 case questions (cs-lib-6–15). Numeric keys recomputed in tests; 4 checked against U.S. Access Board guides |
| Questions awaiting external verification | All 176 stand-alone PA items and the 21 PA case items (library 15, cedar 6) rest on internal review; none has had expert review |
| Independent examination forms | 3 full-length forms (54 stand-alone items each, plus the two PA cases). Stand-alone overlap 0 (A–B), 1 (A–C), 0 (B–C); each section within one item of its blueprint share. 14 sibling groups never share a form |
| Case-study exhibits completed | 14 (Maple Street library feasibility study, EX-01 to EX-14), all figures reconciled with the tools |
| References verified | 2010 ADA Standards 403.3, 405.2, 405.3, 405.6, 405.8 and 208.2 against U.S. Access Board guides (issuer publication); IBC 1804.4 against adopted text quoted by a county building department (secondary, not primary) |
| Integration tests | tests/browser-pa.cjs (tools, lessons, case, bank, forms, accessibility and layouts at 1280, 820 and 390 px) and tests/browser-pa-journey.cjs (16-step student journey), both in CI |

## Student journey (tests/browser-pa-journey.cjs)

All 16 steps pass: new profile with no PA progress; PA diagnostic; targeted recommendations; zoning lesson; its drawings; capacity calculation; applied practice; confident wrong answer leads to the concept correction with a PA lesson link; independent reassessment on two new questions; evidence reported as independent; retention activity when due; library case started from its real button with exhibits shown; full-length timed form A; stored result and results page; Today's Plan rebuilt; backup exported, validated and restored with identical counts. Case and lesson pages have no sideways overflow at 820 and 390 px. One shortcut: the test opens the exam's summary view directly rather than clicking its button.

## Fictional and verified content

The site, the C-2 district, the City's policies, every report in the case, all costs and the wind data are fictional and labelled so. Sun angles come from standard solar geometry and are recomputed in tests. Zoning and building-code distinctions are general principles; jurisdiction and edition must be confirmed on a real project (US local ordinance and state-adopted model code; Ontario municipal by-laws under the Planning Act and the Ontario Building Code).

## Outstanding deficiencies (why PA is not complete)

1. **Existing buildings and building systems lessons** (pa-building, pa-existing) were not expanded. Missing from the brief: existing-conditions documentation and assessment method, adaptive reuse, existing structural and building systems, accessibility deficiencies, renovation constraints, hazardous materials, historic considerations and a preliminary feasibility method, each with a worked example.
2. **Missing drawings from the brief:** floodplain, watershed, accessibility route, existing building analysis and comparative site development studies (only a diagrammatic set in EX-10), plus a seasonal shading plan.
3. **Analysis- and judgement-level items missing** for pa-1.3, pa-2.1, pa-2.3, pa-4.2, pa-4.4, pa-4.6 and pa-4.7; pa-4.7 has only 6 items.
4. **Integration not yet done for the new material:** flashcards for the new concepts and formulas; concept prerequisite links for zoning-envelope, program-areas and site-climate; checks that the tutor's lesson links reach the new sections.
5. **One stand-alone item still shared** between forms A and C.
6. **Verification:** IBC 1804.4 rests on a secondary source, and no item or lesson has been reviewed by a licensed architect.

Next: items 1–4 in that order, then a re-run of this report.
