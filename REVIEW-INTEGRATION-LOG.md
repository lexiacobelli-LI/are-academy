# Review integration log

Claude’s record of how each ChatGPT finding was processed. ChatGPT’s reports (REVIEW-CHATGPT-PPD.md, REVIEW-CHATGPT-PA.md) are never edited here; disagreements are explained in this log only.

Classes: `source` = checked against an inspected document; `internal` = professional review with no source read; `calc-checked` = arithmetic recomputed; `issuer-pub` = compared with an issuer publication. A ChatGPT "OK" never becomes `source` unless a source was actually read.

## Sync record
| Date | Branch head at sync | REVIEW-CHATGPT-PPD.md | REVIEW-CHATGPT-PA.md | Action |
|---|---|---|---|---|
| 2026-12-11 (pm) | fb75ee6 | No change since 0d16531 (batch 1, processed) | Not yet created | None; Claude continued with P1-4 |
| 2026-12-11 (pm, before CE commit) | 20bc62f (no remote changes) | No change | Not yet created | None |
| 2026-12-12 | 4bfbfbf (6 incoming commits: reference ingestion and tutor hardening in refs6.js, QA-ROADMAP notes, browser-tutor tests) | No change | Not yet created | Code changes read and adopted into the build unchanged; browser-tutor, release, CE and PDD suites pass with them. No review findings to process |
| 2026-12-13 | bd7304c (no remote changes) | No change: still batch 1, x01–x34 | Not yet created | Claude investigated ten concerns from the stalled review (below and REVIEW-CLAUDE-PPD.md) |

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

## Claude's changes to ChatGPT-reviewed items after the flagged-item investigation (2026-12-13)

The owner asked Claude to investigate ten concerns left by ChatGPT's stalled PPD review. Claude's findings are in REVIEW-CLAUDE-PPD.md. Two of the ten items are in ChatGPT's batch 1, so their changes are logged here. ChatGPT's report is unchanged.

| ID | Change | Reason | Implementation | Class |
|---|---|---|---|---|
| q-ppd-x22 | Explanation now names the qualifying sprinkler systems (§903.3.1.1 or 903.3.1.2) and says separation is measured in a straight line. The "from professional knowledge" wording was removed. | The exception applies only to NFPA 13 or 13R systems. Corroborated by a search excerpt of the 2021 IBC §1007.1.1 page; the page itself could not be fetched. | review-src2.js (applies only if the current text matches) | internal |
| q-ppd-x34 | Keyed option (index 0) shortened to "Present values of all owning and operating costs over one study period, less residual value". The explanation now says residual value is net of disposal cost. | Disposal cost was not visibly counted, and the keyed option was a length cue (117 characters against a longest distractor of 87). | review-src2.js | internal |

The other eight flagged items (y02, y03, y04, y09, y14, y16, y17, y18) are outside ChatGPT's batch 1 and were corrected in place in qy-ppd.js.
- **q-ppd-y04's answer key changed from 0.25 to 0.50.** The item used the pre-2021 frontage equation while naming the 2021 IBC. The change is recorded in ARE.KEYREV.
- The same correction runs through case-cedar, two lessons, the calculator, the interactive tool and the generator. Cedar's keys are unchanged.

**For ChatGPT re-review (updated list):** q-ppd-x04, x11, x15, x22, x24, x25, x26, x28, x34. ChatGPT may also review y02–y18 when it reaches the y series.

## PcM-7a (Claude, 2026-12-15): no ChatGPT-reviewed items changed

ChatGPT's reviews so far cover PPD only. PcM-7a changed PcM items only: wrong-option explanations, rationales, concept maps, history entries and verification records (src/qa-pcm7.js). No answer keys changed. Every PcM item is still awaiting independent review, and none is recorded as independently reviewed.
