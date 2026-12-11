# Source requirements register

Maintained by Claude. First version 2026-12-11. This register records which authoritative sources are on hand, which are missing, and what each missing source would verify. Copyrighted documents the owner supplied are used to check content; they are never copied into the repository.

## Verification classes (kept separate everywhere)

| Class | Meaning | Count (2026-12-11) |
|---|---|---|
| **source** | Key checked against the text of the named document; the record includes the document and section. | 118 |
| **issuer-pub** | Compared with a publication of the issuing body, not the code or contract itself. | 12 |
| **calc-checked** | Arithmetic and method recomputed; inputs not checked against a source. | 47 |
| **internal** | Read and judged item by item by Claude (key, wording, distractors, objective fit); no primary source on hand. | 273 |
| **unrecorded** | Automated structural checks only. | 562 |

**Reconciling with the 12-11 baseline (143 recorded):** the old total counted every item, case items included. The division figures in RELEASE-READINESS.md (PcM 26, PA 30, PPD 7) counted only eligible stand-alone items. The two numbers measured different things; both are now reported separately in QUESTION-REGISTRY.json.

## On hand (supplied by Lexy in Google Drive, or public)

| Source | Edition | Status | Used for |
|---|---|---|---|
| AIA A201 General Conditions | 2017 | **In use**: 96 CE items source-checked; 4 explanations corrected | CE 2.x–4.x, PjM contract items (next) |
| AIA B101 Owner–Architect | 2017 | In use: CE and PDD fee, estimate and services items | PcM, PjM, CE |
| AIA A701 Instructions to Bidders | 2018 | In use: 14 CE and 2 PDD bidding items | CE 1.x, PDD 2.5 |
| AIA A101 Owner–Contractor (stipulated sum) | 2017 | Read: retainage, payment, IDM | CE 3.3, 4.1 |
| AIA G701, G702, G704 | 2017 / 1992 / 2017 | Read: change order, payment application lines, substantial completion | CE |
| AIA A133, A141, A195, A295, B143, C401, G703, G709 | various | On hand, not yet used | PjM delivery methods, PcM consultant agreements |
| *Architect's Handbook of Professional Practice* | 15th ed. (2014) | **On hand, not yet used** | PcM and PjM practice, finance and risk lessons; NCARB's per-division chapter maps also on hand |
| 2010 ADA Standards for Accessible Design | DOJ, 2010 | **In use**: 9 PDD items source-checked (ada.gov) | PDD 4.2, PA accessibility |
| NCARB ARE 5.0 Guidelines | Oct 2026 | In use: exam structure, item types, breaks | Exam engine |
| NCARB official practice exams (six PDFs) | — | On hand. **Not used as item sources**: protected exam content, consulted for format only | — |

## Needed: the smallest set that resolves the most

Ranked by the number of unverified claims each would resolve.

| # | Publication | Issuer | Edition needed | What it verifies | Lessons | Items (approx.) | Objectives | Authorized free alternative? |
|---|---|---|---|---|---|---|---|---|
| 1 | International Building Code | ICC | 2021 (current ARE reference) | Egress widths and stairs (1005, 1011, 1014–1015, 1020); fire barriers and shafts (707, 713, 716, 717); roof slopes (Ch. 15); STC (1206); grading (1804.4); special inspection (1704.2); occupancy and construction types (Ch. 3, 5, 6) | pdd-codes, ppd-codes, pa-zoning, ce-inspection | PDD ~20, PPD ~25, PA ~10, CE 1 | PPD 2.x, PDD 4.1, PA 2.x | **Yes**: read-only public access on codes.iccsafe.org. If you can save the relevant chapters as PDF (Ch. 3, 5, 6, 7, 10, 12, 15, 17, 18), every code item can be checked. |
| 2 | ASCE/SEI 7 Minimum Design Loads | ASCE | 7-16 (IBC 2021 reference) | Load combinations, live loads, wind and snow concepts | ppd-structure, pdd-structure | ~15 | PPD 3.2, PDD 1.3 | Partial: load tables are often quoted in free university notes (secondary only) |
| 3 | International Plumbing Code | ICC | 2021 | Fixture counts (Table 2902.1), secondary roof drainage | ppd-systems | ~6 | PDD 1.2, PPD 3.3 | **Yes**: codes.iccsafe.org read-only |
| 4 | NFPA 13 / NFPA 72 / NFPA 101 | NFPA | 2022 / 2022 / 2021 | Sprinkler protection areas, alarm notification, life safety | ppd-fire, pdd-specialty | ~8 | PDD 1.4, PPD 2.x | **Yes**: NFPA free read access (account required) |
| 5 | NFPA 70 National Electrical Code | NFPA | 2023 | Working clearances (110.26), service basics | pdd-systems | ~3 | PDD 1.6 | Yes: NFPA free read access |
| 6 | ASHRAE 90.1 / 62.1 | ASHRAE | 2019 or 2022 | Envelope and lighting criteria, ventilation rates | ppd-env, ppd-mep | ~12 | PPD 1.x, 3.3 | Partial: ASHRAE read-only viewer for some editions |
| 7 | *Fundamentals of Building Construction* (Allen & Iano) or *Building Construction Illustrated* (Ching) | Wiley | 7th ed. / 6th ed. | Assemblies, flashing, masonry, curtain wall, roofing details | pdd-envelope, pdd-details | PDD ~40 internal | PDD 1.1, 1.5, 2.3 | Partial: Building Science Corporation digests (free, secondary) |
| 8 | *Mechanical and Electrical Equipment for Buildings* (MEEB) | Wiley | 13th ed. | HVAC types, lighting method, acoustics | ppd-mep, pdd-systems | PPD ~20, PDD ~15 | PPD 3.3, PDD 1.2, 1.4 | No |
| 9 | CSI MasterFormat / SectionFormat; US National CAD Standard | CSI / NIBS | 2020 / v6 | Division numbers, three-part format, sheet types | pdd-docs | PDD ~15 | PDD 2.4, 3.1, 3.2 | **Yes**: CSI publishes MasterFormat numbers and titles free |
| 10 | AIA G707, G710, G714, A310, A312 | AIA | current | Consent of surety, ASI, CCD and bond forms | ce-closeout | CE ~6 | CE 1.2, 3.1, 4.1 | Free AIA sample PDFs (like the ones already supplied) |

**Smallest useful set:** 1 (IBC 2021 chapters), 3 (IPC 2021 Ch. 29) and 9 (MasterFormat list). Together they would move about 60 PDD and PPD items from internal review to source-checked. Items 7 and 8 are textbooks; any edition you own helps.

## Items waiting on a source (examples; full lists in QUESTION-REGISTRY.json, `verification: internal` with the source named in the record's note)
- IBC 2021: q-pdd-20, x30, y05, z01, z13, w18, w19, v13, u11, n03; q-ce-u05.
- NFPA 13: q-pdd-19. NEC: q-pdd-v05. IPC: q-pdd-16.
- ADA §604.2 centerline range: q-pdd-31. The retrieved ADA excerpt did not show it.
