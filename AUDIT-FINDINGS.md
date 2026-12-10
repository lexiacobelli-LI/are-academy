# ARE Academy technical audit record

One row per confirmed finding. Severity: critical (teaches something wrong that changes an answer or a professional decision), high (wrong or outdated statement a candidate could rely on), medium (unsupported, ambiguous or misleading), low (presentation). Evidence names what was checked; "AI review" means a reasoned review without a source being inspected.

| ID | Content | Issue | Severity | Correction | Evidence | Remaining uncertainty | Commit |
|---|---|---|---|---|---|---|---|
| F-001 | Lesson pcm-finance, exam note | Told candidates to expect "quantitative fill-in-the-blank" items; NCARB retired that item type in February 2024 | high | Exam note now describes calculation items as multiple choice and states the retirement | NCARB item-type update pages (checked earlier this session, cited in the Phase 5 report) | None | this batch |
| F-002 | Lesson pcm-fees, worked example | Added a 12% profit line on top of billing rates, which already include overhead and profit (double count; fee $227,520) | high | Example rewritten: billing rate includes profit; 10% scope contingency instead; fee $224,400 (7.0% of $3.2M); explanation added | Arithmetic recomputed; billing-rate composition as taught in the same lesson | None | this batch |
| F-003 | Lesson pcm-finance, utilization and receivables ranges | Benchmark ranges (principals 40–60%, production 85–95%, firm 60–70%; 60–90 days) stated without a source | medium | Replaced with unsourced-free guidance (use the figures given; collection well beyond terms is the warning sign) | No source cited in the lesson; AIA Firm Survey not inspected | Survey benchmarks could be added once a source is inspected | this batch |
| F-004 | Lesson pdd-specs, exam note | Said drag-and-place items test MasterFormat placement; NCARB retired drag-and-place on 28 April 2025 | high | Exam note now names multiple-choice and check-all-that-apply items and the retirement | NCARB item-type update pages (as F-001) | None | this batch |
| F-005 | Questions q-pdd-04, q-pdd-05 | Format labelled "Drag and place", implying an ARE format | medium | Relabelled "Matching drill (supplemental, not an ARE format)"; they were already excluded from exam forms | Question type is "match"; forms exclude match/order | None | this batch |
| F-006 | All lessons with go-deeper folds | "Save to notes" button injected inside <summary> (nested interactive control; WCAG 4.1.2) | medium | Button placed at the top of the fold content; save still captures that fold's text | axe-core nested-interactive on #lesson-pcm-finance; tests/browser-curriculum.cjs | None | this batch |

## Reviewed without findings (AI review, no source inspected)
- pcm-finance: all formulas and the example ratios (NOR $1,950,000; overhead 1.70; break-even 2.70; net multiplier 3.48; profit $438,000, 22.5% of NOR) recomputed.
- pcm-firm: FLSA, Title VII (15+), ADA Title I (15+), ADEA (20+), FMLA (50+), OSHA; Brooks Act 40 U.S.C. §§1101–1104 and QBS; contractor vs employee test.
- pcm-ethics: three layers of rules; NCARB duty to report when overruled on life safety; AIA supplanting rule history; responsible control; NCARB Certificate is not a license; B101–2017 §2.2 standard of care.
- pcm-risk: standard of care; contractual warranties and insurance exclusions; claims-made, tail and prior acts; statutes of limitations and repose; entity liability table; mediation as condition precedent and litigation as the default when no method is selected (B101–2017 Art. 8).
- Overlap noted (not an error): pcm-risk repeats the ethics material taught in pcm-ethics.

## PcM coverage classification (after batch 1)
Scale: missing, introduced, insufficient, adequate, comprehensive. Based on what the lessons teach and what the questions assess, not on counts alone.

| Objective | Class | Reasoning |
|---|---|---|
| 1.1 Assess resources within the practice | adequate (batch 2) | Financial resources taught in depth; staffing capacity now a concept with a calculation item (available hours, not paid hours) and the pipeline/backlog model; 10 stand-alone questions plus 2 case items. |
| 1.2 Regulations governing the work environment | adequate (batch 2) | Employment-law table plus new teaching on firm registration, title and ownership rules, federal floors and stricter state law, site-visit safety versus the contractor's safety duty, and a structured overtime example; 10 questions including a level-3 scenario. |
| 1.3 Ethical standards | adequate | Two lessons cover the three rule layers and common scenarios with a worked example; 12 questions, 5 at level 3. |
| 1.4 Standard of care | adequate | Taught in two lessons with a contract-clause example; 11 questions including a new level-3 clause evaluation. |
| 2.1 Financial well-being of the practice | adequate | Two expanded lessons with a revenue diagram, two calculators and two structured worked examples; 22 questions plus 5 Fieldstone case items. Level-3 stand-alone items are few (1). |
| 2.2 Risk, legal exposure and resolution | adequate | Insurance, entities, time limits and dispute resolution taught; 20 questions, but 11 are recall. |
| 2.3 Practice strategies for a business situation | adequate (batch 2) | Strategy now linked to the pipeline: backlog, win rate and average fee, with a diagram, a calculator and a structured example; 14 questions including a level-3 strategy item. |
| 3.1 Response to client service requests | adequate | Fee building, billing rates and top-down checks taught with worked examples and a calculator; 14 questions. |
| 3.2 Contract types and delivery methods | comprehensive | Pilot lesson with seven interactive tools, nine concepts and verified pilot questions; 22 questions. |
| 3.3 Project risks and mitigation | adequate | Pilot lesson risk sections plus Fieldstone case items (survey risk, below-break-even project); 15 questions, 6 at level 3. |
| 4.1 Practice and business structures | adequate | Entity table with liability and tax, ownership restrictions; 11 questions including a new level-3 item. |
| 4.2 Processes for different project types | adequate (batch 2) | New section and table on how renovation, health care, public, design-build and preservation work change the process, consultants and documents; 13 questions including a level-3 go/no-go item. |

## PcM batch 2 notes
- No technical errors found in pcm-firm on re-read; the lesson was expanded, not corrected.
- New concept staffing-capacity (pcm-1.1): objective 1.1 previously had only utilization.
- Three distractor sets lengthened (q-pcm-b102, b106, b107) after the QA length-cue check; references added to b105–b107 as "reference identified, not inspected".
