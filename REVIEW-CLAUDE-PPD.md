# Claude's review of flagged PPD items and related findings

Reviewer: Claude (AI). Date: 2026-12-13. Branch `phases-1-6-qa`, started from bd7304c.

This is Claude's own review. It is **not** an independent ChatGPT verification, and it does not change ChatGPT's reports. Any change to an item in ChatGPT's batch 1 (x01–x34) is logged in REVIEW-INTEGRATION-LOG.md and flagged for ChatGPT re-review.

## Why these items

ChatGPT's PPD review stopped after 34 committed items (x01–x34). The owner asked Claude to investigate ten concerns independently: y02, y03, y04, y09, y14, y16, y17, y18, x22 and x34. The rule was to correct only where the item content and the evidence justify it.

## Sources consulted, and what could not be reached

| Source | Access | Used for |
|---|---|---|
| ICC, *2021 IBC, IRC and IFC Update* (ICC Spring Interchange slides, 2023), iccsafe.org PDF | Fetched and read | Table 506.3.3 replacing the frontage equation; interpolation permitted; worked example: 50% open perimeter with the smallest open space over 30 ft gives 0.50 |
| ICC, *2021 IBC Means of Egress* training slides | Read in an earlier session (record kept) | §1007.1.1 exception 2 |
| codes.iccsafe.org pages for the 2021 IBC/IFC (Chapters 5, 6, 10; §1007.1.1, §1014.2, §1015.3, §1020.3, Table 601) | **Could not be fetched.** Every attempt returned client_error. Only search-result excerpts of these pages were available. | Corroboration only; recorded as such |
| Search excerpts of adopted editions on codes.iccsafe.org (2024 IBC; 2021 South Carolina, Ohio 2024, Massachusetts, New Jersey, Houston and Dallas editions based on the 2021 I-codes) | Excerpts only | Table 506.3.3 values; §706.6 termination; §1007.1.1 exceptions; §1030 numbering |
| CSI MasterFormat 2016 Numbers & Titles (copy posted by the State of Vermont BGS) | Fetched and read | MasterFormat division and section numbers (PDD) |
| Google Drive "ARE Prep" folder | Searched | Holds no IBC, NFPA or CSI document. OBC volumes are Ontario's code, not the ARE reference. NCARB practice exams are **not used**. |

Copyrighted texts are not copied into the repository. Only the section numbers and the specific values checked are recorded here.

## A wrong key, found while checking q-ppd-y04

The bank named the **2021 IBC** but calculated the frontage increase with the **pre-2021 equation**, I<sub>f</sub> = [F/P − 0.25] × W/30. The 2021 edition replaced that equation with **Table 506.3.3**. The table is read with two inputs: the percentage of the perimeter on a qualifying public way or open space, and the width of the smallest qualifying space. ICC's own update slides say so and include a worked example matching q-ppd-y04's numbers. The table usually gives a larger factor than the old equation.

| Where | Before | After | Key |
|---|---|---|---|
| q-ppd-y04 | 300/600 with W ≥ 30 → [0.50 − 0.25] × 1 = **0.25** | 50% in the 50 to <75% row, 30 ft or more → **0.50**. The stem gives the table excerpt; the 0.25 distractor now explains the old equation. | **Changed 0.25 → 0.50.** Recorded in ARE.KEYREV, so earlier answers are kept but no longer count as evidence. |
| case-cedar resources and cs-ch-1 | The old equation gave 0.25, with two street sides (400/800) | The case data was changed so only the south side qualifies (220/800 = 27.5%; the other yards are 10–12 ft). The table gives 0.25. The case adds a table excerpt and says not to interpolate. | Unchanged (0.25; cs-ch-2 38,250 sf; cs-ch-3 response unchanged) |
| Lessons ppd-heightarea and ppd-integration | Taught the equation as 2021 | Teach Table 506.3.3, the 25% minimum and the 20 ft minimum width; the old equation is labelled as editions through 2018. Worked examples recomputed (38,250 and 42,750 sf, unchanged). | — |
| Deep-dive worked check (deep-extra.js) | 160/400 → 0.15 → 113,400 sf | 40% → 0.25 → 39,000 sf per story → 117,000 sf | — |
| Calculator card "Allowable area with frontage" | Equation; practice key 0.15 | Table method; practice key 0.25, noting that the old equation would give 0.15 | Practice key 0.15 → 0.25 |
| Interactive tool `allow` and generated item `ifront` | Equation | Table lookup (`ARE.FRONT`; tabulated value, no interpolation); the generated stem includes the table excerpt | — |
| Glossary entry | Equation | Table method, with the old equation labelled by edition | — |

**Remaining limitation.** The values in Table 506.3.3 were confirmed only from excerpts of the 2024 IBC and of the 2021 South Carolina Building Code (based on the 2021 IBC). The model 2021 page could not be fetched. All three rows match ICC's worked example and update slides, so the items are recorded as `issuer-pub`, not `source`.

**Regression test.** browser-ppd now fails if any item or lesson uses the old equation without an edition label. It also checks the table lookup, the y04 key and its revision record, and the Cedar exhibit.

## The ten flagged items

| ID | Concern | Finding | Decision and change | Class after |
|---|---|---|---|---|
| q-ppd-y02 | Fire-wall roof termination exceptions | Key correct. The explanation "runs from foundation through the roof" ignored §706.6: walls extend 30 in above both roofs, with exceptions (stepped buildings; termination at the underside of a qualifying roof deck). | Explanation corrected; key unchanged | internal (30 in and the exceptions seen only in adopted-edition excerpts) |
| q-ppd-y03 | Type B overgeneralization | Key correct (II-B frame 0 h). The rationale "'B' subtypes are unprotected" is too broad: III-B exterior bearing walls are rated, and II-B exterior walls can need ratings under Table 602. | Rationale and explanation corrected | internal (Table 601 could not be fetched) |
| q-ppd-y04 | Frontage eligibility and assumptions | Concern justified, and more serious than raised: the key was wrong for the stated edition (see the section above). The 25% minimum and the 20 ft minimum width are now stated. | Stem, rationales and explanation rewritten; **key changed** | issuer-pub |
| q-ppd-y09 | Qualifying sprinkler systems; how separation is measured | Key correct. The stem said only "an automatic sprinkler system", but the exception requires §903.3.1.1 or §903.3.1.2 systems (NFPA 13 or 13R), and the distance is measured in a straight line. | Stem names the systems; the explanation adds the measurement, says NFPA 13D does not qualify, and gives the 1-hour corridor exception | issuer-pub (ICC training slides; wording corroborated by an excerpt of IBC2021P1 §1007.1.1) |
| q-ppd-y14 | Single versus double interlock | Key (preaction) correct. The interlock distinction is worth teaching: double interlock best limits accidental discharge but responds more slowly. | Explanation expanded | internal (NFPA 13 not on hand) |
| q-ppd-y16 | Daylight and ventilation oversimplified | Key correct. The explanation gave no basis. | Explanation adds daylight depth (1.5–2.5 × head height) and natural-ventilation depths (about 2 × ceiling height single-sided, 5 × cross), and says these are rules of thumb, not code limits | internal |
| q-ppd-y17 | Assembly-egress section reference | The source file cited §1029, which is the 2018 number. The effective reference was already §1030 (2021) through qfix-data.js, and excerpts of adopted 2021 IFC/state editions confirm §1030. | Source reference corrected to §1030. The explanation adds the §1030.2 main-exit rule: at least one-half of the occupant load for assembly spaces over 300. | internal |
| q-ppd-y18 | Lightweight cladding and acoustics | Key correct. "Lightweight cladding: weak sound isolation" is true of single-layer light cladding, but multi-layer decoupled lightweight walls can perform well. | Rationale refined (mass law, with decoupled assemblies as the exception); explanation adds glazing and airtightness | internal |
| q-ppd-x22 | Qualifying sprinkler systems | Key correct. The explanation said "a fully sprinklered building" without naming the systems, and said "from professional knowledge". | Explanation names §903.3.1.1/903.3.1.2 and the straight-line measurement. **ChatGPT-reviewed item: re-review requested.** | internal |
| q-ppd-x34 | Life-cycle cost and disposal costs | Key correct, but the keyed option did not show that disposal is counted, and it was a length cue (117 characters against a longest distractor of 87). | Keyed option shortened to "Present values of all owning and operating costs over one study period, less residual value" (key position unchanged). The explanation says residual value is net of disposal cost. **ChatGPT-reviewed item: re-review requested.** | internal |

## Other PDD and edition checks this session

**Edition scan.** Every IBC section number cited in the bank was listed (46 distinct numbers) and checked for numbers that moved between 2018 and 2021: §1006.3.3, the §1020.3 and §1020.5 corridor rules, §1029 → §1030 and Table 506.3.3. Apart from the frontage method and the y17 source line, every citation matches the 2021 numbering.

**Corroborated by excerpts of ICC's 2021 code pages** (recorded as `issuer-pub`, not as full source reads; keys unchanged):
- q-pdd-z13: handrails 34–38 in, §1014.2.
- q-pdd-w18: guards 42 in, §1015.3.
- q-pdd-v13: corridors 44 in, Table 1020.3.
- q-pdd-u11: headroom 80 in, [BE] §1011.3.
- q-pdd-x30: risers 7 in maximum, [BE] §1011.5.2.

q-pdd-w19 (11 in treads) stays internal: no 2021 excerpt of the rectangular-tread sentence was seen.

**Checked against CSI MasterFormat 2016 Numbers & Titles** (recorded as `source`, with the 2016 edition noted):
- q-pdd-05: all five pairs.
- q-pdd-u10: Division 23 HVAC, plus 21, 22 and 26.
- q-pdd-x25: Division 01, 01 33 00 and 01 50 00.
- q-pdd-x26: Division 00, 00 21 00 and 00 41 00.
- q-pdd-y15: Division 08, 08 51 13 and 08 71 00.

Section numbers were also confirmed for q-pdd-a11, e01, e02 and e03, and for cs-rec-3, 4, 5, 10, 14 and cs-xbr-1. Their keyed judgments stay internal.

## Counts for this batch

| Measure | Count | IDs |
|---|---|---|
| Items reviewed | 34 | the 10 flagged; cs-ch-1, 2, 3 (frontage propagation); q-pdd-z13, w18, v13, u11, x30, w19; q-pdd-05, u10, x25, x26, y15, a11, e01, e02, e03; cs-rec-3, 4, 5, 10, 14; cs-xbr-1. Twelve more items were read only to check their edition numbering (q-ppd-12, y05, 10, w13, 03, w12 among them); no changes. |
| Corrected (text) | 11 | y02, y03, y04, y09, y14, y16, y17, y18, x22, x34, cs-ch-1 (case data) |
| Answer key changed | 1 | q-ppd-y04 (0.25 → 0.50) |
| Recalculated | 4 | y04, cs-ch-1, cs-ch-2, plus the deep-dive and calculator worked examples |
| Moved to `source` | 5 | q-pdd-05, u10, x25, x26, y15 |
| Moved to `issuer-pub` | 7 | q-pdd-z13, w18, v13, u11, x30; q-ppd-y04; cs-ch-1 (y09 stays issuer-pub) |
| Quarantined | 0 | none: every defect found could be corrected with evidence |

Implementation: `source/src/review-src2.js` holds the records, the x22 and x34 text changes and the notes. In-place edits were made to `qy-ppd.js` (y02–y18 and the KEYREV entry), `cases-b.js`, `lessons-d.js`, `lessons-h.js`, `deep-extra.js`, `calcs.js`, `views.js`, `gen.js` and `reference.js`.
