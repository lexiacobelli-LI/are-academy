# Curriculum development roadmap

Maintained by Claude. First version 2026-12-14, for the *Comprehensive Standalone ARE Preparation Development Program*. That brief supersedes the earlier platform plan's Phases 3–5; finished interface work (PLATFORM-PLAN.md, Phase 2) is kept. Each batch below is bounded, tested, committed on `phases-1-6-qa`, documented in QA-ROADMAP.md and shown in the private preview. Nothing is merged or deployed without Lexy's approval.

## Where things stand (measured 2026-12-14, CURRICULUM-MATRIX.md)

- **Instruction:** about 52,000 words across 38 lessons, against a provisional textbook target of about 317,000.
- **Questions:** 1,264 original items. 32% carry every field the brief requires under the stricter 2026-12-15 rule (PcM: 190 of 190). 41% are checked against a source, an issuer publication or a recomputation; the rest are internal review only. (Updated 2026-12-15.)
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
| **PcM-3. Heaviest objectives** (done 2026-12-14) | Chapters 2.1 (13%), 2.2 (12%) and 3.2 (12%). Fill every P and A topic; record claim registers against the Handbook and B101. | Those topics all graded T; claims 100% `source` or `calc-checked` |
| **PcM-4** (done 2026-12-14) | Chapters 1.1, 4.1 and 4.2 (10% each). | Same |
| **PcM-5** (done 2026-12-14) | Chapters 3.3, 2.3 and 1.2. | Same |
| **PcM-6** (done 2026-12-14) | Chapters 3.1, 1.3 and 1.4. Needs the NCARB Model Rules and the AIA Code read in full (free). | Same |
| **PcM-7. Assessment** (7a done 2026-12-15: fields and source checks; 7b higher-order items and 7c forms next) | Complete every brief §4 field on PcM items; add analysis and judgment items where A/E objectives fall short; source-check internal-only items against the Handbook; grow each section toward forms that don't repeat questions. | Item fields 100%; higher-order targets met; verification target met; coverage view shows enough items for three forms in every PcM section |
| **PcM-8. Diagrams and pathways** | Register and review PcM diagrams (contract relationships, risk transfer, fee build-up, firm structures, the claims-made timeline, the financial flow). Add a browser test for each objective's path: missed item, then lesson section, then alternative item, then a retention check. | Gates 5 and 8 met on Claude's side |
| **PcM-9. Reviews** | Independent question review (ChatGPT lane, REVIEW-CHATGPT-PCM.md, run by Lexy); professional review by a licensed architect, for example an AXP supervisor; and at least two real PcM journeys, which can include Lexy's own study. | Gates 3, 9 and 10 signed |
| **PcM-10. Completion report** | Gate 11. Then decide with Lexy whether the PcM framework is right before replicating it. | Lexy approves the framework |

## Stage 2: the other five divisions

The PcM framework is replicated in this order, adapted to each division:

1. **PjM, then CE.** Most of what they need is on hand (the Handbook and the AIA documents), so they can reach a primary-source standard without new purchases.
2. **PA, PPD and PDD.** These depend on IBC 2021 chapters and a building-systems text (SOURCE-REQUIREMENTS.md). They are ordered by Lexy's exam dates once the sources are in hand.

Each division starts with its own topic matrix and teach-before-test audit, the step that took PcM from counts to a judgment.

## Running alongside: the source-to-curriculum audit (SOURCE-CURRICULUM-MATRIX.md)

The second program brief (2026-12-15) adds a full audit of the authorized library: every Drive file inventoried, the Handbook audited article by article and then subsection by subsection, and every AIA agreement and form audited article by article, each compared with what the curriculum teaches. Results live in `curriculum/source-curriculum.json`, rendered as SOURCE-CURRICULUM-MATRIX.md. The registry and CURRICULUM-MATRIX.md report the gaps (code S).

| Batch | Scope | Done when |
|---|---|---|
| **SA-1** (done 2026-12-15) | Inventory; text extraction; Handbook article map; reading guides transcribed and joined to 2026 objectives; AIA outlines; citation tracing; edition checks; PcM gap list | Matrix and tests in place |
| **SA-2. PcM gaps** | Read the 19 PcM guide passages with nothing traced (§1.2, 1.3, 3.1, 5.4, 6.1, 9.5, 10.9, 11.1, 14.1, 14.3, 14.4, 15.2, 16.3, 17.1); teach what is missing; link or write items; re-check the six A141 items against A141–2024 once supplied | Gap code S clear for PcM |
| **SA-3. PcM subsections** | Subsection-level pass over the PcM-relevant articles, including those already cited; AIA B101, C401, A133, the design-build and IPD documents article by article for PcM | Every PcM-relevant row assessed |
| **SA-4 onward** | Same for PjM, CE, PA, PPD and PDD in the development-sequence order, alongside each division's Stage 2 work | Each division's rows assessed |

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

**2026-12-15, source audit SA-1 done: inventory, structure and PcM gap list (no curriculum content changed).**
- **Inventory.** All 30 files in the Drive folder are recorded: the Handbook (15th ed., 2014); the ARE 5.0 Guidelines (effective 2026-10-01); six reading guides (2017); 16 AIA documents (A101, A133, A141, A195, A201, A295, A701, B101, B143, B195, C401, G701, G702, G703, G704, G709); and the six NCARB practice exams, which stay excluded and were not opened. "untitled.pdf" is B195–2008. Every non-exam file has a text layer and was extracted.
- **Structure.** Handbook: 85 articles in 17 chapters, mapped to printed pages 2–1112. AIA: articles and § numbers for all 11 agreements and general conditions; the five G-forms are single-page forms.
- **Reading guides.** All six transcribed and joined to the 2026 objectives (91). Ten objectives are worded differently now (PcM 3.3, 4.1, 4.2; PjM 3.4, 4.1, 4.3, 5.2–5.4; PPD 5.2–5.3; CE 1.1). PA gained four objectives the guide never listed (4.4–4.7). The guides mark 38 objectives "N/A" (not covered by the Handbook): 7 in PA, 16 in PPD and 15 in PDD. With the four PA objectives the guide never listed, 42 objectives have no Handbook passage and need other technical references (matrix section 7).
- **Traced coverage.** 55 of 85 Handbook articles have at least one curriculum citation. For PcM, 20 guide passages (19 distinct) have nothing traced to them; they are SA-2. Uncited does not prove untaught.
- **Outdated sources.** A141–2014 is superseded by A141–2024 and B143–2014 by B141–2024 (AIA Contract Documents, checked 2026-12-15). Six items cite A141–2014 (q-pcm-p07, q-pcm-v15, q-pjm-r05, r06, r08, r09) and need re-checking. The IPD documents (2008) and G702/G703 (1992) are still listed as current. Handbook passages on IDP, B101–2007, MasterFormat 2012, the 2012 IBC, the 2012 firm survey and 2014 employment law are recorded as outdated (OD-04 to OD-10).
- **Integration.** CLAIM-VERIFICATION.json and REFERENCE-REGISTRY.json now include the PcM-7a source checks (PcM: 99 source, 58 internal, 9 calc-checked among recorded claims), the NCARB Model Rules and EEOC sources, and the documents opened in this batch. The registry adds a `sourceAudit` record to every objective; a PcM objective with untraced guide passages is no longer "sufficient" (PcM 2 of 12). CURRICULUM-MATRIX.md adds gap code S (10 PcM objectives).
- **Tests.** New unit test source-audit (6 checks: inventory, page map continuity, no automatic "complete", crosswalk, registry agreement, edition flags).

**2026-12-15, PcM-7a done. Every PcM item now carries every §4 field (190 of 190, up from 53).**
- **Stricter field rule.** The matrix used to accept any note of 12 characters on every option, so "Correct." on the key passed while "Increases errors." passed for a wrong option. Now each incorrect option needs its own explanation of at least 40 characters, and the keyed option is explained by the rationale. Concept mapping now counts explicit maps (the old check read only rule-based ones).
- **Wrong-option explanations.** 203 written for 111 items, each saying why that option is wrong. They are matched to options by text. One existing note was wrong and is corrected: in q-pcm-v01, $800,000 is the direct labor figure, not the result of leaving out indirect expense. No answer key changed.
- **Rationales.** 14 explanations under 40 characters expanded into full rationales.
- **Concepts.** 41 items had no concept; each now has an explicit, judged map. Six concepts were added where the taxonomy had none: quality management (4.2), dispute resolution (2.2), project risk (3.3), selection methods (2.3, 3.1), licensure (1.2) and firm resources (1.1). Billing rates now also list 2.1, and CM types also list 3.3. The new test found q-pcm-p13 (3.3) mapped to CM types, which listed only 3.2. All 180 stand-alone PcM items map to a concept.
- **History.** 7 items had a dated review record but no history entry; the record is now their first entry.
- **Source checks.** 41 items reviewed "internal" were checked against a passage that states the key:
  - 30 in the Handbook (§5.1, 5.2, 5.7, 7.2, 8.1, 9.1, 9.3, 10.4, 10.7, 12.1, 15.2, 17.3);
  - 3 in AIA A133 §6.1.1 and §9.1 and A141 §1.1.8 and §1.4.10;
  - 8 against the NCARB Model Rules of Conduct (July 2023), re-read on 2026-12-15 (Rules 2.2, 2.3, 3.1, 3.5, 5.1);
  - x04's thresholds against EEOC pages read the same day.
  PcM verification: source 99, calculation recomputed 11, internal 80 (was 58 / 11 / 121). The 80 still internal are judgement items (go/no-go, strategy, staffing) and calculations on the fictional Fieldstone case. No passage states their keys outright, so they stay internal.
- **Bank-wide effect of the rule.** All-field items went 410 → 399 of 1,264: PcM gained 137, and the other divisions lost 148 to the 40-character wrong-option bar. Missing wrong-option explanations: 801 (was 634 under the old bar). Missing concepts: 158 (was 326). Stage 2 will bring the other divisions up to the same rule.
- **Not done here.** No PcM item has been reviewed by ChatGPT or a licensed architect; field completeness is not independent review. Some wrong options are weak (e.g. "Only staff photos" in q-pcm-v29); an explanation does not make them plausible, so they are listed for rewriting in 7b. Higher-order item shares are unchanged (39 against about 67 targeted).
- **Test.** New browser-items-pcm: every PcM item has every field; each concept lists the item's objective; every change found its item and option; and a student who picks a wrong option sees why it is wrong.
- **Tests.** 34/34 browser and 5/5 unit tests passed locally on this content.
- **Earlier records kept.** A source check replaces an item's review record but keeps the earlier one as `verify.prev`. browser-pcm now checks that q-pcm-p01's pilot record survives there. It also accepts two citation forms used here: A141 sections, and NCARB rules cited with the date the page was read.

**2026-12-14, PcM-6 done. Every PcM topic is now graded T (109 of 109).**
- **Five new sections** (813–906 words each):
  - 1.3, the board's rules: NCARB Model Rules of Conduct (July 2023), rule by rule, with NCARB's Professional Conduct Committee and the exam conduct policy;
  - 1.3, the AIA Code (2026): tiers, the six canons, the rules the exam returns to, the antitrust statement on fees, free work and competitions, and the two reporting duties;
  - 1.4, codes, owner duties, shared fault and the record that shows care (B101 §2.2, §3.1–3.4, §4.2.1, Art. 5; Handbook §5.1 and glossary);
  - 3.1, winning the right work: go/no-go, client due diligence, proposals, interviews, free and speculative work (§6.5, §16.1);
  - 3.1, changed and additional services: Supplemental Services, the three B101 §4.2 procedures, and the habits that make them work (§15.1).
- **Claims.** 67 source-checked: NCARB and AIA documents read in full online with the date, B101 sections, Handbook pages. 7 labelled "Not source-checked": the AIA sanctions list and the tortious-interference caution are carried from the existing lesson and not re-checked; the rest are application or recomputed arithmetic.
- **Topics.** PcM: 109 taught, 0 partly taught, 0 absent. Grade T means each topic is taught in the textbook with sources. It does not mean the objective meets its gates (CURRICULUM-ACCEPTANCE.md).
- **Words.** 1.3: 1,015 → 2,676 (target 2,700); 1.4: 2,167 → 3,073 (target 2,400, met); 3.1: 1,060 → 2,704 (target 3,000).
- **Items.** 57 items now link from feedback to the section that teaches them. Three candidate links were rejected after reading the items: q-pcm-x15, v13 and z08 belong to the 3.3 risk section, and nothing new teaches q-pcm-w20.
- **Still open for PcM gates (PcM-7 onward):** 20 topics have no item in their objective that mentions them; higher-order item shares are below target in most objectives; many items lack full §4 fields; word targets are unmet for 2.1, 2.2, 3.2, 4.1, 4.2 and 1.2.
- **Tests.** 33/33 browser and 5/5 unit tests passed locally on this content.

**2026-12-14, PcM-5 done.**
- **Six new sections** (820–1,030 words each):
  - 3.3, finding project risk: the four strategies, the Risk Drivers claim data, warning signs, deal makers and breakers, a risk register (§16.1);
  - 3.3, controlling risk: the owner's budget under B101 §5.2 and Article 6 step by step, the paper trail, handling mistakes, consultant agreements and limitation of liability (§16.1, §17.2; B101);
  - 2.3, choosing markets and riding out the cycle: market, product and service; market research; specialization and diversification; the ABI; downturn responses (§5.6, §6.2, §7.1, §16.1);
  - 2.3, growing the firm: reasons for mergers and acquisitions, internal versus external transitions, the process, due diligence, culture, the small-firm sale (§5.6);
  - 2.3, negotiating and firm policy: principled negotiation, BATNA, concessions, what can be negotiated, and contract-review policy (§15.3, §16.1, §8.1);
  - 1.2, the firm as an employer: the more-protective rule, hiring paperwork, 2026 payroll taxes, required insurance, the handbook, harassment, records (§8.1, §16.2; DOL, IRS Publication 15 for 2026, EEOC).
- **Claims.** 86 source-checked (Handbook pages, B101 sections, and DOL, IRS and EEOC pages with the date read). 9 are labelled "Not source-checked": six are application or recomputed arithmetic, and three are general knowledge (the risk-register format, branch offices and teaming as growth routes, and state disability insurance).
- **Topics.** All 14 P and A topics in 1.2, 2.3 and 3.3 are graded T. PcM: 97 taught, 7 partly taught, 5 absent; the 12 remaining are in 1.3, 1.4 and 3.1 (PcM-6).
- **Words.** 1.2: 737 → 1,767 (target 3,300); 2.3: 466 → 3,027 (target 3,600); 3.3: 649 → 2,398 (target 3,900).
- **Items.** 40 items now link from feedback to the section that teaches them.
- **Source note.** The topic table listed AIA C401 as on hand; it is not. The consultant flow-down content is sourced from the Handbook's description of C401 (§17.2, p. 1058) and §16.1.
- **Payroll figures** are for 2026 and will need updating each year.
- **Tests.** 33/33 browser and 5/5 unit tests passed locally on this content.

**2026-12-14, PcM-4 done.**
- **Five new sections** (804–990 words each) and one extended:
  - 1.1, staffing the work: backlog and weighted proposals against chargeable capacity, contractors, borrowed staff and consultants, recruiting, pay, incentives, benefits and retention (§2.2, §5.7, §7.2, §8.2–8.3, §10.2–10.3);
  - 1.1, technology, equipment and space: technology management, budgets, payback, buy/lease/rent, backup and disaster recovery, the office (§5.10, §5.12, §11.5);
  - 1.1, developing people (extended): AXP hours, settings, supervisors and the one-year reporting rule from NCARB's AXP Guidelines effective Nov. 18, 2025; AIA continuing education;
  - 4.1, firm types, collaborations and choosing a structure: business models, tax treatment by entity, state filings and certificates of authorization, teaming, associations, joint ventures under C101 (§2.2, §5.2, §5.7, §10.2, §17.2);
  - 4.2, office standards, digital collaboration and records: NCS and NBIMS, information structure, B101 §1.3 digital protocols, document control, records retention (§5.10, §5.12, §10.2, §8.1; B101 §1.3, §8.1.1);
  - 4.2, phase deliverables and consultant coordination: B101 Article 3 phase by phase, fast-track and BIM effects, consultant selection, owner-retained consultants (§10.2, §10.3, §10.5, §17.2).
- **Claims.** 86 newly source-checked (Handbook pages, B101 sections, NCARB Guidelines pages, one state board page with its read date), 1 AIA statement labelled as the publisher's own page, and 8 labelled "Not source-checked". Of those 8, five are worked-example arithmetic or application. Three are general knowledge that no source on hand covers: the buy/lease/rent comparison, in-house practice, and the order of factors for choosing an entity. The replaced IDP note in the people section is now sourced from NCARB.
- **Topics.** All 16 P and A topics in 1.1, 4.1 and 4.2 are graded T. PcM: 83 taught, 15 partly taught, 11 absent. The 4.1 tax topic is now sourced from the Handbook's Table 5.1, not IRS pages.
- **Words.** 1.1: 2,421 → 4,467 (target 4,500); 4.1: 745 → 1,735 (target 4,500); 4.2: 1,567 → 3,301 (target 4,500).
- **Items.** Twelve more items link to the section that teaches them (30 in all; the test checks 25 against expected content).
- **Still open (PcM-7):** higher-order items, full §4 fields, and word targets for 4.1 and 4.2. The Handbook gives no retention period for project records; the section ties retention to B101's 10-year claim limit and labels that as application.
- **Tests.** 33/33 browser and 5/5 unit tests passed locally on this content.

**2026-12-14, PcM-3 done.**
- **Six new sections** (828–1,017 words each), each with a worked example, misconceptions, exam application and a claim list:
  - 2.1, financing the practice: cash and accrual reports, receivables, balance-sheet ratios, borrowing, retained earnings, economic cycles (§7.1–7.3);
  - 2.1, from project budgets to firm results: top-down and bottom-up budgets, JTD/ETC/EAC, percent complete, earned revenue, multipliers (§10.3);
  - 2.2, resolving disputes: prevention, the B101–2017 Article 8 sequence, mediation, arbitration versus litigation (§16.4; B101 Art. 8, §13.1);
  - 2.2, contract and tort: formation, express and implied terms, privity and third parties, agency and vicarious liability (§17.1, §5.1, glossary; B101 §10.5);
  - 3.2, standard contract documents: AIA series and families, ConsensusDocs, EJCDC, DBIA, CCDC (§17.5; publishers' pages);
  - 3.2, multiple prime, bridging and P3, with the Spearin doctrine (§9.4, §9.7, §10.8).
- **Claims.** 100 checked against a Handbook page or an AIA section, plus 3 publisher statements labelled "Publisher's own page" with the date read. The 9 claims left as "Not source-checked" are Claude's application of sources, synthesis, or recomputed worked-example arithmetic; no factual claim is unsourced. A new claim class, `issuer`, marks a publisher describing its own documents.
- **Topics.** All eight P and A topics in 2.1, 2.2 and 3.2 are now graded T. PcM: 67 taught, 23 partly taught, 19 absent.
- **Words.** 2.1: 1,484 → 3,327; 2.2: 745 → 2,730; 3.2: 1,060 → 2,760 (provisional targets 5,100–5,400; not met).
- **Items.** Ten more items now link from their feedback to the section that teaches them (18 in all). One explanation corrected: q-pcm-z04 said a current ratio above about 1.0 was healthy; it now gives the Handbook's 1.5 minimum, with the change recorded in the item's history.
- **Matrix fix.** The keyword "handbook" for the 1.2 employee-handbook topic also matched the Architect's Handbook; narrowed to "employee handbook".
- **Still open in these chapters (PcM-7):** higher-order items in 2.1 and 3.2 (7% and 9% against 40%), full §4 fields on items, and the word targets.
- **Tests.** 33/33 browser and 5/5 unit tests passed locally on this content.

**2026-12-14, PcM-1 and PcM-2 done.**
- **Textbook.** Textbooks → PcM has 12 chapters, one per objective. Each assembles the existing lesson sections by reference, so progress, notes and bookmarks are unchanged.
- **Three new sections**, about 900–1,150 words each, with a worked example, misconceptions, exam application and a list of every claim checked against its Handbook page (42 page-cited statements):
  - 1.4, how the standard of care is applied in a claim;
  - 4.2, firm standards and quality management;
  - 1.1, developing people.
- **Teach-before-test.** All nine PcM exceptions are resolved.
- **Topic grades:** 59 taught, 29 partly taught, 21 absent (were 54, 24 and 31).
- **Also fixed:** dark-mode styles added since the new identity did not apply when dark mode came from the device setting.
