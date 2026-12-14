# Curriculum development roadmap

Maintained by Claude. First version 2026-12-14, for the *Comprehensive Standalone ARE Preparation Development Program*. That brief supersedes the earlier platform plan's Phases 3–5; finished interface work (PLATFORM-PLAN.md, Phase 2) is kept. Each batch below is bounded, tested, committed on `phases-1-6-qa`, documented in QA-ROADMAP.md and shown in the private preview. Nothing is merged or deployed without Lexy's approval.

## Where things stand (measured 2026-12-14, CURRICULUM-MATRIX.md)

- **Instruction:** about 52,000 words across 38 lessons, against a provisional textbook target of about 317,000.
- **Questions:** 1,264 original items. 32% carry every field the brief requires. 38% are checked against a source, an issuer publication or a recomputation; the rest are internal review only.
- **Objectives:** none meets the completion gates (CURRICULUM-ACCEPTANCE.md).
- **PcM topics:** of 109 required topics, 54 are taught, 24 partly taught and 31 absent. Nine questions test material the PcM lessons do not teach.
- **Corrected today:** NCARB's cognitive level and weight range are now recorded for all 91 objectives; they had been missing for 74.

## Stage 0: baseline (done 2026-12-14)

- **Baseline and gap matrix:** CURRICULUM-MATRIX.md and `curriculum/`, with the PcM topic matrix.
- **Source register:** the textbook section of SOURCE-REQUIREMENTS.md.
- **Acceptance criteria:** CURRICULUM-ACCEPTANCE.md.
- **Correction:** NCARB objective levels and weights recorded for all 91 objectives.

## Stage 1: PcM, the model division

PcM goes first for three reasons: it can be written to a primary-source standard from documents already on hand (the AIA Handbook, 15th ed., and the AIA contract documents); it has the fewest objectives (12); and it carries little code dependence.

| Batch | What it does | Done when |
|---|---|---|
| **PcM-1. Textbook structure** (done 2026-12-14) | Define the chapter template: concept, definitions, principles, worked examples, diagrams, practical scenario, misconceptions, exam application, references, knowledge check and remediation. Build a PcM textbook view with one chapter per objective. Existing lesson sections keep their IDs, so progress, notes and bookmarks carry over. Add a claim-register format to each section. | Every PcM objective has a chapter; a browser test confirms progress and notes survive; a claim-register template exists |
| **PcM-2. Teach before test** (done 2026-12-14) | Write the missing instruction behind the nine items: firm standards, QA/QC, BIM execution plans and lessons-learned reviews (4.2); how the standard of care is applied in a dispute, and expert witnesses (1.4); staff development and succession of key people (1.1). | Teach-before-test audit for PcM: 0 exceptions |
| **PcM-3. Heaviest objectives** | Chapters 2.1 (13%), 2.2 (12%) and 3.2 (12%). Fill every P and A topic; record claim registers against the Handbook and B101. | Those topics all graded T; claims 100% `source` or `calc-checked` |
| **PcM-4** | Chapters 1.1, 4.1 and 4.2 (10% each). | Same |
| **PcM-5** | Chapters 3.3, 2.3 and 1.2. | Same |
| **PcM-6** | Chapters 3.1, 1.3 and 1.4. Needs the NCARB Model Rules and the AIA Code read in full (free). | Same |
| **PcM-7. Assessment** | Complete every brief §4 field on PcM items; add analysis and judgment items where A/E objectives fall short; source-check internal-only items against the Handbook; grow each section toward forms that don't repeat questions. | Item fields 100%; higher-order targets met; verification target met; coverage view shows enough items for three forms in every PcM section |
| **PcM-8. Diagrams and pathways** | Register and review PcM diagrams (contract relationships, risk transfer, fee build-up, firm structures, the claims-made timeline, the financial flow). Add a browser test for each objective's path: missed item, then lesson section, then alternative item, then a retention check. | Gates 5 and 8 met on Claude's side |
| **PcM-9. Reviews** | Independent question review (ChatGPT lane, REVIEW-CHATGPT-PCM.md, run by Lexy); professional review by a licensed architect, for example an AXP supervisor; and at least two real PcM journeys, which can include Lexy's own study. | Gates 3, 9 and 10 signed |
| **PcM-10. Completion report** | Gate 11. Then decide with Lexy whether the PcM framework is right before replicating it. | Lexy approves the framework |

## Stage 2: the other five divisions

The PcM framework is replicated in this order, adapted to each division:

1. **PjM, then CE.** Most of what they need is on hand (the Handbook and the AIA documents), so they can reach a primary-source standard without new purchases.
2. **PA, PPD and PDD.** These depend on IBC 2021 chapters and a building-systems text (SOURCE-REQUIREMENTS.md). They are ordered by Lexy's exam dates once the sources are in hand.

Each division starts with its own topic matrix and teach-before-test audit, the step that took PcM from counts to a judgment.

## Running alongside: essential corrections in every division

| Item | Scope today | Batching |
|---|---|---|
| X1. Explanation for each wrong option | 634 items lack one | By division, 50–80 items per batch, starting with items in scored forms |
| X2. Concept mapping and short rationales | 326 and 93 items | With X1 |
| X3. Teach-before-test screens | Done for PcM only | One division per batch |
| X4. NCARB levels and weights | Recorded from an extraction of the Guidelines | Confirm against the PDF text, one page per division |
| X5. Independent review lanes | PPD has ChatGPT's report; the PA report hasn't arrived | Lexy requests reports; Claude integrates them into REVIEW-INTEGRATION-LOG.md and never edits them |
| X6. Sources | See SOURCE-REQUIREMENTS.md and DOCUMENTS-NEEDED.md | IBC 2021 chapters unblock the most |

## What Lexy decides or supplies

- **Targets.** Approve or change the provisional targets in CURRICULUM-ACCEPTANCE.md §B.
- **Professional reviewer.** Arrange a licensed architect for gate 9.
- **ChatGPT review lanes.** Run them (PA report pending; PcM next).
- **Sources.** Supply IBC 2021 chapters and a building-systems text before PA, PPD and PDD.
- **Approvals.** Approve the PcM framework (PcM-10) before it is replicated, and approve any merge or deployment.

## Progress log

**2026-12-14, PcM-1 and PcM-2 done.**
- **Textbook.** Textbooks → PcM has 12 chapters, one per objective. Each assembles the existing lesson sections by reference, so progress, notes and bookmarks are unchanged.
- **Three new sections**, about 900–1,150 words each, with a worked example, misconceptions, exam application and a list of every claim checked against its Handbook page (42 page-cited statements):
  - 1.4, how the standard of care is applied in a claim;
  - 4.2, firm standards and quality management;
  - 1.1, developing people.
- **Teach-before-test.** All nine PcM exceptions are resolved.
- **Topic grades:** 59 taught, 29 partly taught, 21 absent (were 54, 24 and 31).
- **Also fixed:** dark-mode styles added since the new identity did not apply when dark mode came from the device setting.
