# Curriculum acceptance criteria

Maintained by Claude. First version 2026-12-14, for the *Comprehensive Standalone ARE Preparation Development Program*. These criteria turn §10 of that brief into checks someone can run or sign. The provisional targets are planning tools; Lexy can change them. A change is recorded here with its date.

**The rule.** A division is *educationally complete* only when every gate below is met **and signed by the person named**. Lesson counts, question counts and passing automated tests are evidence for some gates. They never decide completion alone. Claude cannot sign gates 9 and 10.

## A. Gates for each division

| # | Gate (brief §10) | How it is checked | Signed by |
|---|---|---|---|
| 1 | **Every current objective is comprehensively taught** | (a) The division's topic matrix exists and has been reviewed by a licensed architect (gate 9). (b) Every topic is graded **T**: an unfamiliar exam-level question on it can be answered from the lessons alone. (c) Every objective has a chapter section, at least one worked example, a misconceptions part, an exam-application part, references and a knowledge check. (d) Instruction length meets the provisional target in §B; this is a signal, not a test of quality. | Claude for (b)–(d); the reviewer for (a) |
| 2 | **Material technical claims are authoritatively verified** | Each lesson has a claim register: every number, code value, contract clause, legal rule and named standard is recorded with its source, edition, section and class. 100% of material claims are `source`, `issuer-pub` or `calc-checked`. A claim resting only on `internal` or `secondary` review is not allowed for codes, contracts or law. | Claim register; spot-checked by the reviewer |
| 3 | **Questions and explanations are independently reviewed** | Every scored item has a second review by a reviewer independent of its author (ChatGPT lane, REVIEW-CHATGPT-<DIV>.md, or a human), with disagreements resolved and logged in REVIEW-INTEGRATION-LOG.md. Items still unresolved are removed from scored forms (quarantine). | Second reviewer; log kept by Claude |
| 4 | **Technical calculations are independently recomputed** | Every calculation item, worked example and formula is recomputed by a script or a second reviewer; the record is `calc-checked` with the method. Inputs that come from codes or tables also need gate 2. | Script output or second reviewer |
| 5 | **Architectural diagrams are technically accurate** | Every diagram is in the diagram registry with its purpose, objective, assumptions, source and a reviewer's sign-off. Diagrams with dimensions or code values meet gate 2. | Reviewer (gate 9) |
| 6 | **Lessons provide the knowledge assessments require** | Teach-before-test audit: for every scored item, the concept it tests is taught in a lesson section linked to its objective. Zero exceptions (the first PcM audit found 9; CURRICULUM-MATRIX.md §4). | Claude (audit), spot-checked by the reviewer |
| 7 | **Multiple independent examination forms are available** | At least three fixed forms at the real item count and section weights. Two forms share at most 10% of their stand-alone items. The blueprint coverage view shows "Enough for three forms without repeats" in every section. Items in forms meet gates 3, 4 and 6. | Automated check (tests) plus Claude |
| 8 | **Remediation and retention pathways are validated** | For every objective, a missed item leads to the matching lesson section, an unseen alternative item on the same concept, and a retention check 7+ days later that uses a different item. A browser test walks this path for each objective. | Automated test |
| 9 | **Qualified architectural professionals have reviewed the material** | A licensed architect reviews the division's topic matrix, its lessons, its diagrams, and a sample of items: all calculation items, all case studies, and at least 20% of the rest chosen at random. Findings are recorded, fixed and re-checked. | **The reviewer. Lexy arranges this; Claude cannot.** |
| 10 | **Real student learning journeys have been completed** | At least two real candidates (Lexy can be one) complete the division's path: diagnostic, lessons, practice, retention checks and a full form. Their time, results, sticking points and feedback are recorded, and the defects found are fixed. | The candidates; record kept by Claude |
| 11 | **Educational outcomes and remaining limitations are documented** | A division completion report: results of gates 1–10, what is still weak, the sources not yet obtained, and what the division does not claim (no pass prediction, no equivalence to NCARB scoring or difficulty). | Claude, reviewed by Lexy |

## B. Provisional measurable targets (used by CURRICULUM-MATRIX.md)

| Target | Value | Why |
|---|---|---|
| Instruction per objective | 1,500 words + 300 words per percentage point of NCARB weight (midpoint). A 13% objective therefore needs about 5,400 words; a 3% objective about 2,400. | Scales effort to exam weight while keeping a floor for small objectives. Division totals come to about 48,000–55,500 words, a textbook rather than a summary. |
| Items per objective | 3,500 × (division exam items ÷ 490) × objective weight, at least 10 | Spreads the brief's 3,000–4,000 planning range by exam size and weight. **A planning number, not a completion criterion.** |
| Higher-order items | Analysis and judgment at least 40% of an objective's items where NCARB rates it A/E; at least 20% where U/A | Matches assessment to NCARB's cognitive level for the objective. |
| Verification | At least 80% of items `source`, `issuer-pub` or `calc-checked` now; 100% of *scored* items meeting gate 2 at completion | Internal review alone is not independent. |
| Item fields | 100% of scored items carry every field in brief §4: answer; full rationale; an explanation for each wrong option; objective and concept mapping; cognitive level; references; review status; revision history | Measured today at 32% bank-wide. |
| Diagrams | At least one registered, reviewed diagram per objective; more where the objective is visual (PA 3.3, 4.7; PPD; PDD; CE 2.x) | Brief §3. |
| Case-study items | Each objective appears in at least one case study, where NCARB's case format suits it | Brief §5. |

## C. What will not be claimed

- That ARE Academy predicts passing, or matches NCARB's scoring, difficulty or passing standard.
- That a division is complete because its counts meet §B.
- That AI review (Claude or ChatGPT) substitutes for gates 9 and 10.
