# QA coverage audit

Measured 2026-12-13 (updated after inventory batch 4: q-ppd-f01–f10, q-pdd-f01–f10) in the built app (branch `phases-1-6-qa`). Each item is counted once, by its effective ID, whether it stands alone or belongs to a case. Generated practice items (g-, ai-) are excluded. Regenerate with `tools/coverage.cjs`; do not edit counts by hand.

## Effective items and verification class

| Division | Total items | Stand-alone | Case items | `source` | `issuer-pub` | `calc-checked` | `internal` | Exam-eligible |
|---|---|---|---|---|---|---|---|---|
| PcM | 190 | 180 | 10 | 58 | 0 | 11 | 121 | 182 |
| PjM | 189 | 168 | 21 | 70 | 0 | 24 | 95 | 179 |
| PA | 213 | 190 | 23 | 4 | 3 | 34 | 172 | 189 |
| PPD | 245 | 227 | 18 | 8 | 11 | 53 | 173 | 235 |
| PDD | 248 | 222 | 26 | 25 | 5 | 47 | 171 | 237 |
| CE | 179 | 158 | 21 | 112 | 0 | 16 | 51 | 175 |
| **Total** | **1,264** | 1,145 | 119 | 277 | 19 | 185 | 783 | 1,197 |

What the classes mean:
- **`source`:** the key was checked against the named document and section.
- **`issuer-pub`:** checked against a publication of the issuing body, or against verbatim code text seen only as a search excerpt of ICC's free pages.
- **`calc-checked`:** the arithmetic was recomputed.
- **`internal`:** Claude reviewed the key, wording, distractors and objective fit without the primary text.

"Source-verified" in the strict sense means the `source` column only.

## Review coverage

| Division | Reviewed by Claude | Independently reviewed by ChatGPT | Unreviewed | Corrections recorded in item history | Answer keys revised | Corrections pending | Needs re-review | Quarantined |
|---|---|---|---|---|---|---|---|---|
| PcM | 190 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| PjM | 189 | 0 | 0 | 4 | 0 | 0 | 0 | 0 |
| PA | 213 | 0 | 0 | 26 | 0 | 0 | 0 | 0 |
| PPD | 245 | 34 (x01–x34) | 0 | 32 | 1 (y04) | 1 (x10, deferred) | 9 | 0 |
| PDD | 248 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| CE | 179 | 0 | 0 | 4 | 0 | 0 | 0 | 0 |

**How to read the review columns:**
- **Reviewed by Claude** counts items with a Claude review record. Every item has one, but most are `internal`. A Claude review is not independent verification.
- **ChatGPT** has reviewed only PPD batch 1. Its PA report (REVIEW-CHATGPT-PA.md) has not been received.
- **Corrections recorded in item history** undercounts. Repairs made by correction modules are recorded in the logs rather than in each item's history. These are 17 PPD distractor repairs (qfix-ppd2.js), 4 PA (qfix-pa2.js) and 19 across CE, PDD, PjM and PPD (qfix-overlap.js). Earlier length-balancing passes (optfix-*.js) are format edits, not review corrections, and are not counted.
- **Corrections pending:** q-ppd-x10. ChatGPT proposed quarantine; it was deferred until the IBC 2021 text is available (REVIEW-INTEGRATION-LOG.md).
- **Needs re-review** lists PPD items changed after ChatGPT reviewed them: x04, x11, x15, x22, x24, x25, x26, x28 and x34.
- **Quarantined:** none. The engine supports quarantine (`ARE.QUARANTINE`), and no item currently has a known, uncorrected error.

## Case coverage

The app holds 19 case packages. They yield 36 exam-format cases with 78 exam-eligible items.

| Division | Exam-format cases with items in the division | Exam-eligible case items |
|---|---|---|
| PcM | 5 | 6 |
| PjM | 5 | 11 |
| PA | 4 | 10 |
| PPD | 5 | 15 |
| PDD | 9 | 19 |
| CE | 8 | 17 |

These packages also hold items that can't be used in the exam format. They stay available as practice: case-library 10, case-clinic 6, case-rec 5, case-firehall 3, case-fieldstone 1.

## Unresolved source requirements

Items whose internal record names a document that is not on hand. One item can depend on more than one document. The source is DOCUMENTS-NEEDED.md, generated from CLAIM-VERIFICATION.json.

| Division | Items waiting on a document | Main documents |
|---|---|---|
| PcM | 3 | IBC 2021, NFPA 13 |
| PjM | 7 | IBC 2021, NFPA 13, AIA C401/A401/B133/B143 |
| PA | 16 | IBC 2021, IEBC 2021, ASTM E1527/E1903, NFPA 13 |
| PPD | 30 | IBC 2021, NFPA 13, IECC/90.1, IPC |
| PDD | 44 | IBC 2021, CSI SectionFormat and MasterFormat 2020, NFPA 13, NCS, NEC |
| CE | 1 | IBC 2021 |

The ICC code pages (codes.iccsafe.org) cannot be fetched by Claude's tools; every request is refused with client_error. PDF or printed excerpts of IBC 2021 Chapters 5, 6, 7 and 10 would resolve most of the PPD and PDD rows.

## Change log
- **2026-12-13:** first version. Measured after the flagged-item investigation (REVIEW-CLAUDE-PPD.md), the q-ppd-y04 key revision, five MasterFormat source checks and five ICC-excerpt corroborations.
- **Method:** `tools/coverage.cjs` (BASE=… node tools/coverage.cjs). The per-division counts come from a Playwright script run against the built app. It walks ARE.E.questions and ARE.CASES, deduplicates by ID and excludes E.generated. For each item it reads verify.s, verify.by, the hist notes, ARE.KEYREV_T, ARE.QUARANTINE and E.examEligible. Case figures come from ARE.examCases().
