# Intensive development plan (internal targets; not NCARB requirements)

Started 2026-12-11. Internal quality target: 95/100, minimum 90/100. The current figure is in RELEASE-READINESS.md, and an aggregate never overrides a blocker. Checkpoints are in NEXT-STEPS.md. Each batch: review sources → correct or build → recompute → registries → tests → commit → checkpoint.

| Stream | Baseline (12-11) | Target | Done | Next batch | Depends on | Acceptance |
|---|---|---|---|---|---|---|
| A Curriculum architecture | 91 objectives mapped; 30 meet the coverage rule | 91 of 91 | — | Deficiency matrix from CURRICULUM-REGISTRY.json; PDD and PPD first | — | Coverage rule unchanged, met for every objective |
| B Written lessons | 38 lessons, depth uneven | 90–120 substantial lessons where the subject warrants | — | PDD envelope and detailing; CE construction administration | Sources (C) | Each lesson: what, why, how, when, use, misconceptions, limits, exam use |
| C Technical verification | Items: 118 source, 12 issuer, 47 calc, 273 internal, 562 automated only | Every scored item reviewed; code items source-checked | CE 157 and PDD 158 items reviewed (12-11) | PjM (AIA + Handbook), then PPD, PA, PcM | SOURCE-REQUIREMENTS.md | No unreviewed scored item; no known error |
| D Visual library | 27 lesson diagrams + tool drawings | ~200 reviewed illustrations | — | PDD detail set (head, sill, jamb, parapet, shelf angle, base) | B | Each figure reviewed, labelled, assumptions stated |
| E Interactive tools | 21 | 40–60 with feedback | — | PDD wall assembly / R-value; CE RFI and submittal review | B | Purpose stated; logic verified; tested |
| F Assessment | 1,012 authored; 909 eligible | ≥ 3,000 where justified; 3 (aim 5) disjoint forms per division | 39 near-duplicate families registered | New PDD and PPD items for objectives under 8 eligible | C | Every scored item reviewed; rationale per option |
| G Case studies | 6 cases; PDD 1 (3 eligible), CE 1 (4 eligible) | 3 per division | — | Expand case-rec (PDD) and case-firehall (CE) into full document packages | D | Coordinated exhibits; ≥ 10 multi-exhibit items each |
| H Exam preparation | PcM 3 forms; PjM, PA, CE 2; PPD, PDD 1 | ≥ 3 per division | Overlap disclosed and reduced | Driven by F | F | Disjoint forms from reviewed items |
| I Adaptive integration | Ten-profile journeys pass | Every new resource connected | — | Link new lessons, tools and cases to concepts | B, E, G | Profile tests stay green |
| J Reference acquisition | AIA set, Handbook 15e, ADA on hand | Smallest set in SOURCE-REQUIREMENTS.md | Register created | IBC 2021 chapters, IPC Ch. 29, MasterFormat | Lexy | — |
| K Usability | Release suite green | — | — | — | — | Suites green each batch |
| L Final verification | Not ready (four P1 blockers) | UAT-ready, then production | — | After A–H | all | Release gates in RELEASE-READINESS.md |
