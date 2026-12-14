# Review integration log

Claude’s record of how each ChatGPT finding was processed. ChatGPT’s reports (REVIEW-CHATGPT-PPD.md, REVIEW-CHATGPT-PA.md) are never edited here; disagreements are explained in this log only.

Classes: `source` = checked against an inspected document; `internal` = professional review with no source read; `calc-checked` = arithmetic recomputed; `issuer-pub` = compared with an issuer publication. A ChatGPT "OK" never becomes `source` unless a source was actually read.

## Sync record
| Date | Branch head at sync | REVIEW-CHATGPT-PPD.md | REVIEW-CHATGPT-PA.md | Action |
|---|---|---|---|---|
| 2026-12-11 (pm) | fb75ee6 | No change since 0d16531 (batch 1, processed) | Not yet created | None; Claude continued with P1-4 |
| 2026-12-11 (pm, before CE commit) | 20bc62f (no remote changes) | No change | Not yet created | None |
| 2026-12-12 | 4bfbfbf (6 incoming commits: reference ingestion and tutor hardening in refs6.js, QA-ROADMAP notes, browser-tutor tests) | No change | Not yet created | Code changes read and adopted into the build unchanged; browser-tutor, release, CE and PDD suites pass with them. No review findings to process |

## Items awaiting independent review (Claude-authored, not yet reviewed by ChatGPT)
- **case-rec cs-rec-5…16** (12 items, case header PDD / PPD). Classes: 9 `internal`, 3 `calc-checked`. The five intentional discrepancies are listed at the top of source/src/lx-case-rec.js so a reviewer does not treat them as errors.
- **case-firehall cs-fh-6…21** (16 items, CE / PjM). Classes: 9 `source` (A201–2017 sections listed in the file header), 5 `calc-checked`, 2 `internal` (cs-fh-9 hotspot; cs-fh-16 safety, where the duty to notify is professional practice rather than A201 text). CE is outside ChatGPT’s current PPD/PA lane; listed here so any reviewer can pick them up.
- **Contract library q-pjm-r01…r09** (9 items, PjM, 2026-12-12). All `source`: A201–2017, B101–2017, A133–2019 and A141–2014 sections named in each record.

## PPD batch 1: q-ppd-x01…x34
- **Review report commit:** 0d16531.
- **Implementation commits:** 7ca8a73 (changes) and e96bc3d (never downgrade a stronger record).
- **Tests:** browser-ppd, browser-assessment and browser-curriculum passed locally; CI ran on 7ca8a73 and e96bc3d.
- **Totals:** 34 findings. 19 OK accepted. 14 fix: 9 applied (5 as proposed, 4 modified) and 3 rejected with reasons. 1 quarantine deferred (kept in the pool). Key positions are unchanged throughout, so recorded answers keep their meaning.
- **Correction (12-11):** Claude first appended this disposition to REVIEW-CHATGPT-PPD.md. Under the protocol of 12-11 that report is ChatGPT’s alone, so it has been restored to ChatGPT’s text and the disposition moved here.

| ID | ChatGPT verdict | Claude’s evaluation | Decision | Implementation | Class | Source inspected | Remaining limits |
|---|---|---|---|---|---|---|---|
| q-ppd-x01 | OK | Agree: buffer avoidance is the defensible answer. | Accepted | Recorded only | internal | none | — |
| q-ppd-x02 | fix | Disagree: the explanation ("separate service, vehicle and pedestrian circulation") does not exclude primary frontage; only a distractor places the dock on the main façade. Key and text are sound. | Rejected | No change | internal | none | — |
| q-ppd-x03 | OK | Agree. | Accepted | Recorded only | internal | none | — |
| q-ppd-x04 | fix | Agree: keyed text described upfront carbon only. | Modified | Keyed option (index 3) rewritten to cover the full life cycle; explanation defines upfront carbon | internal | none | Changed materially: flagged for ChatGPT re-review |
| q-ppd-x05 | OK | Agree. | Accepted | Recorded only | internal | none | — |
| q-ppd-x06 | OK | Agree. | Accepted | Recorded only | internal | none | — |
| q-ppd-x07 | OK | Agree; arithmetic recomputed 100 × 150 × 0.45 = 6,750. | Accepted | Recorded only | calc-checked | none | — |
| q-ppd-x08 | OK | Agree; jurisdictional rules not checked. | Accepted | Recorded only | internal | none | — |
| q-ppd-x09 | OK | Agree; 7,500 ÷ 150 = 50. Existing issuer-publication record kept (not downgraded). | Accepted | Independent review added to history | issuer-pub (kept) | none | — |
| q-ppd-x10 | quarantine | Disagree with quarantine: the 49-occupant limit for one exit from a Group B space (IBC 2021 Table 1006.2.1) is correct as known. "Not source-checked" is not evidence the item is unreliable; quarantine is reserved for items with a known or suspected error. | Deferred | Kept in pool; waits on IBC 2021 Ch. 10 (SOURCE-REQUIREMENTS.md). Will quarantine if the source contradicts it. | internal | none | Needs IBC 2021 |
| q-ppd-x11 | fix | Agree the precedence wording was too general. | Accepted | Explanation rewritten: IBC internal conflicts, adoption precedence, AHJ | internal | none | — |
| q-ppd-x12 | fix | Agree; added the governing numbers. | Modified | Explanation now gives 50 ft at 1:20 vs 30 ft run at 1:12 plus landings (2010 ADA §405.2, §405.6, read 12-11) | internal | 2010 ADA §405.2, §405.6 | — |
| q-ppd-x13 | OK | Agree. | Accepted | Recorded only | internal | none | — |
| q-ppd-x14 | OK | Agree. | Accepted | Recorded only | internal | none | — |
| q-ppd-x15 | fix | Agree: economy depends on local pricing. | Modified | Stem reworded to spanning a 30 ft grid without transfer structures; explanation notes cost is project-specific | internal | none | Changed materially: flagged for ChatGPT re-review |
| q-ppd-x16 | fix | Disagree: the keyed option already reads "shear walls distributed through the floor plate"; the core-wall case is not the keyed claim. | Rejected | No change | internal | none | — |
| q-ppd-x17 | OK | Agree. | Accepted | Recorded only | internal | none | — |
| q-ppd-x18 | OK | Agree. | Accepted | Recorded only | internal | none | — |
| q-ppd-x19 | fix | Disagree: the keyed answer is correct as written; the proposal is a fuller statement, not a correction. | Rejected | No change | internal | none | — |
| q-ppd-x20 | OK | Agree. | Accepted | Recorded only | internal | none | — |
| q-ppd-x21 | OK | Agree. | Accepted | Recorded only | internal | none | — |
| q-ppd-x22 | fix | Agree: opposite ends is common, not required. | Modified | Keyed option (index 0) reworded; explanation gives the remoteness rule (IBC §1007.1.1 from knowledge; IBC not on hand) | internal | none | Changed materially: flagged for ChatGPT re-review |
| q-ppd-x23 | OK | Agree. | Accepted | Recorded only | internal | none | — |
| q-ppd-x24 | fix | Agree: the stacking assumption must be stated. | Accepted | Stem adds "assume the depths stack with no overlap and no other clearance"; 164 in = 13 ft 8 in recomputed | calc-checked | none | Changed materially: flagged for ChatGPT re-review |
| q-ppd-x25 | OK | Agree. | Accepted | Recorded only | internal | none | — |
| q-ppd-x26 | fix | Agree: area tabulation checks areas only. | Modified | Stem limited to the program’s area requirements | internal | none | Changed materially: flagged for ChatGPT re-review |
| q-ppd-x27 | fix | Agree: natural ventilation and dehumidification are used at different times. | Accepted | Explanation rewritten | internal | none | — |
| q-ppd-x28 | OK | Agree. | Accepted | Recorded only | internal | none | — |
| q-ppd-x29 | OK | Agree. | Accepted | Recorded only | internal | none | — |
| q-ppd-x30 | OK | Agree. | Accepted | Recorded only | internal | none | — |
| q-ppd-x31 | OK | Agree; B101 §6.3 conceptual estimating also supports it (read 12-11). | Accepted | Recorded only | internal | B101–2017 §6.3 | — |
| q-ppd-x32 | OK | Agree. | Accepted | Recorded only | internal | none | — |
| q-ppd-x33 | OK | Agree. | Accepted | Recorded only | internal | none | — |
| q-ppd-x34 | fix | Agree: missing discounting and residual value. | Modified | Keyed option (index 0) now uses present values less residual value over a common study period | internal | none | Changed materially: flagged for ChatGPT re-review |

**For ChatGPT re-review (material text changes):** q-ppd-x04, q-ppd-x15, q-ppd-x22, q-ppd-x24, q-ppd-x26, q-ppd-x34.


## Claude's own review of the remaining PPD and PA items (2026-12-12)

The owner asked Claude to review the PPD and PA items that had no record ("Review existing unverified questions, particularly PA and PPD"). This is Claude's review, not ChatGPT's. No REVIEW-CHATGPT-PA.md has been received, and REVIEW-CHATGPT-PPD.md still covers only q-ppd-x01..x34.

- **PPD:** 111 items reviewed and recorded in `review-ppd2.js`: 94 internal, 13 calc-checked, 4 checked against the 2010 ADA Standards text.
- **PA:** 126 items reviewed and recorded in `review-pa2.js`: 111 internal, 13 calc-checked, 2 checked against B101 text (§5.5, §5.9 and §10.6).
- **Calculations:** every one was recomputed and none was wrong.
- **Code facts:** IBC, IEBC, ASTM E1527/E1903 and FAA Part 77 facts are marked internal, because those documents were not on hand.
- **Defect found: overlapping distractors.** An earlier length-balancing pass made one distractor a near-copy of another (for example "Using more concrete" beside "Using more cast-in-place concrete…"). Options that overlap can be eliminated together. A bank-wide scan flagged 26 pairs; I judged each one.
  - 39 items were repaired: 17 PPD (`qfix-ppd2.js`), 4 PA (`qfix-pa2.js`), and 18 across all divisions (`qfix-overlap.js`).
  - 7 flagged pairs make different claims and were left unchanged.
  - Keys were never changed. The fix modules refuse to touch a keyed option.

**Changes to items in ChatGPT's PPD batch 1.** These are distractor-only changes; the keyed option and the explanation are unchanged.

| ID | Change | Reason |
|---|---|---|
| q-ppd-x11 | "Follow only the IBC" → "Follow whichever code was adopted most recently" | Restated another distractor |
| q-ppd-x25 | "Children's area on a separate floor" → "Children's area in an enclosed room near the entrance" | Restated another distractor |
| q-ppd-x28 | "Block winter sun" → "Reduce glare from the north sky" | Restated another distractor |
| q-ppd-x34 | "Only first cost" → "Only the payback period of the most expensive option" | Restated another distractor |

**For ChatGPT re-review (distractor changes):** q-ppd-x11, q-ppd-x25, q-ppd-x28, q-ppd-x34.

## Verification-class change to one item in ChatGPT's PPD batch 1 (Claude, 2026-12-12)

q-ppd-x12 was internal and is now **source**. Its key (grade the walk at 5% or less, or provide a compliant ramp) was checked against the published 2010 ADA Standards §403.3 (walking surfaces not steeper than 1:20) and §405.2 (ramp runs not steeper than 1:12). The text and key are unchanged; the record is in `review-src1.js`. No re-review needed.
