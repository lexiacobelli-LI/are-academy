# Curriculum gap matrix

Measured 2026-12-15 by `tools/curriculum_matrix.cjs` from the built app, then written by `tools/curriculum_matrix.py`. Maintained by Claude.
The full data, one row per objective with every measured field, is in `curriculum/matrix.csv`; the raw measurements are in `curriculum/matrix.json`.

**What this is.** A measured baseline of what each NCARB objective has today, compared with the provisional targets in CURRICULUM-ACCEPTANCE.md.
**What it is not.** A judgment that anything is taught well. Counts of words, questions and diagrams are necessary signals, not evidence of quality.
Under the program brief, no objective is complete until the reviews in CURRICULUM-ACCEPTANCE.md are done: professional review, independent question review and real learners. **Today no objective in any division meets the completion criteria.**

## 1. Baseline

| Measure | Today |
|---|---|
| NCARB objectives | 91 |
| Lessons | 38 (PcM 6, PjM 6, PA 6, PPD 7, PDD 7, CE 6) |
| Instruction | 45,433 words in lessons + 6,897 in deeper sections = 52,330 words |
| Registered technical diagrams | 29 (plus diagrams drawn inside lessons, counted per objective below) |
| Concepts / glossary terms | 88 / 200 |
| Original assessment items | 1,264 (1,145 stand-alone + 119 case-study items in 19 cases) |
| Project simulations | 3 |
| Item verification class | source 318, issuer publication 19, calculation recomputed 185, internal review only 742 |
| Items reviewed independently by ChatGPT | 30 (PPD only; PA report not yet received) |
| Items with every field the brief requires (§4) | 399 of 1,264 (32%) |
| …missing an explanation (40+ characters) for each wrong option | 801 |
| …missing concept mapping | 158 |
| …rationale under 40 characters | 79 |
| …no source reference / no revision history | 12 / 15 |

Field rule since PcM-7a (2026-12-15): each incorrect option needs its own explanation of at least 40 characters (the keyed option is explained by the rationale); concept mapping counts explicit maps as well as rule-based ones. The stricter wrong-option rule raised the bank-wide gap count; the other divisions' items have not yet been brought up to it.

Per division:

| Division | Objectives | Lessons | Instruction words | Words target (sum) | Items | Items target (sum) | Non-internal verification | Items with all fields |
|---|---|---|---|---|---|---|---|---|
| PcM | 12 | 6 | 10,981 | 48,000 | 190 | 463 | 58% | 100% |
| PjM | 17 | 6 | 7,839 | 55,500 | 189 | 533 | 50% | 25% |
| PA | 16 | 6 | 8,330 | 54,300 | 213 | 540 | 19% | 23% |
| PPD | 17 | 7 | 9,331 | 55,500 | 245 | 715 | 29% | 16% |
| PDD | 17 | 7 | 9,685 | 55,500 | 248 | 715 | 31% | 18% |
| CE | 12 | 6 | 6,164 | 48,000 | 179 | 538 | 72% | 15% |

Item counts per objective include case items and any item whose secondary objective is the objective, so division sums can exceed the bank figure.
Instruction words are apportioned: a lesson mapped to three objectives gives a third of its words to each. New textbook sections (PcM so far) count in full toward their own objective.

## 2. Objective matrix

Gap codes, each measured against CURRICULUM-ACCEPTANCE.md:
- **W**: instruction words below target.
- **L**: no lesson has this as its primary objective.
- **Q**: fewer items than the planning target.
- **H**: share of analysis and judgment items below the target for the objective's NCARB level.
- **V**: under 80% of items checked against a source, an issuer publication or a recomputation.
- **F**: some items missing a required field.
- **G**: no registered technical diagram.
- **X**: no worked example.
- **C**: no case-study items.
- **S**: a Handbook reading-guide passage with nothing in the curriculum traced to it (SOURCE-CURRICULUM-MATRIX.md; PcM audited so far).

### PcM

| Objective | NCARB level · weight | Words / target | Primary lesson | Diagrams (reg. / in lessons) | Items / target | Analysis + judgment | Drawing · calc · case items | Non-internal verif. | All fields | Gaps |
|---|---|---|---|---|---|---|---|---|---|---|
| **PCM 1.1** Assess resources within the practice | A/E · 8–12% | 4,467 / 4,500 | pcm-firm | 3 / 4 | 13 / 46 | 23% (target 40%) | 0 · 4 · 2 | 23% | 13/13 | WQHVS |
| **PCM 1.2** Apply the regulations and requirements governing the work environment | U/A · 4–8% | 1,767 / 3,300 | pcm-ethics | 1 / 2 | 10 / 28 | 10% (target 20%) | 0 · 0 · 0 | 80% | 10/10 | WQHCS |
| **PCM 1.3** Apply ethical standards to comply with accepted principles within a given situation | U/A · 2–6% | 2,676 / 2,700 | pcm-risk | 1 / 3 | 13 / 19 | 46% (target 20%) | 0 · 0 · 0 | 69% | 13/13 | WQVCS |
| **PCM 1.4** Apply appropriate Standard of Care within a given situation | U/A · 1–5% | 3,073 / 2,400 | — | 1 / 3 | 11 / 14 | 9% (target 20%) | 0 · 0 · 0 | 82% | 11/11 | LQHCS |
| **PCM 2.1** Evaluate the financial well-being of the practice | A/E · 11–15% | 3,327 / 5,400 | pcm-finance | 3 / 3 | 27 / 60 | 7% (target 40%) | 0 · 6 · 5 | 63% | 27/27 | WQHV |
| **PCM 2.2** Identify practice policies and methodologies for risk, legal exposures, and resolutions | U/A · 10–14% | 2,730 / 5,100 | — | 1 / 3 | 22 / 56 | 23% (target 20%) | 0 · 1 · 0 | 91% | 22/22 | WLQCS |
| **PCM 2.3** Select and apply practice strategies for a given business situation and policy | U/A · 5–9% | 3,027 / 3,600 | — | 2 / 2 | 14 / 32 | 29% (target 20%) | 0 · 1 · 0 | 21% | 14/14 | WLQVC |
| **PCM 3.1** Analyze and determine response for client services requests | A/E · 3–7% | 2,704 / 3,000 | pcm-fees | 1 / 1 | 17 / 23 | 29% (target 40%) | 2 · 3 · 1 | 29% | 17/17 | WQHVS |
| **PCM 3.2** Analyze applicability of contract types and delivery methods | A/E · 10–14% | 2,760 / 5,100 | pcm-delivery | 0 / 1 | 22 / 56 | 9% (target 40%) | 9 · 1 · 0 | 77% | 22/22 | WQHVGCS |
| **PCM 3.3** Understand potential project risks and how a practice can mitigate those risks | A/E · 6–10% | 2,398 / 3,900 | — | 0 / 0 | 17 / 37 | 47% (target 40%) | 4 · 3 · 2 | 29% | 17/17 | WLQVGS |
| **PCM 4.1** Identify and compare practice and business structures relevant to an architectural practice | A/E · 8–12% | 1,735 / 4,500 | — | 1 / 3 | 11 / 46 | 9% (target 40%) | 0 · 0 · 0 | 100% | 11/11 | WLQHCS |
| **PCM 4.2** Identify and compare processes, policies, and resources used in the design, coordination, and documentation of different project types | A/E · 8–12% | 3,301 / 4,500 | — | 1 / 2 | 13 / 46 | 8% (target 40%) | 0 · 0 · 0 | 23% | 13/13 | WLQHVCS |

### PjM

| Objective | NCARB level · weight | Words / target | Primary lesson | Diagrams (reg. / in lessons) | Items / target | Analysis + judgment | Drawing · calc · case items | Non-internal verif. | All fields | Gaps |
|---|---|---|---|---|---|---|---|---|---|---|
| **PJM 1.1** Determine criteria required to assemble team | U/A · 3–7% | 194 / 3,000 | pjm-quality | 1 / 2 | 9 / 27 | 33% (target 20%) | 0 · 0 · 0 | 22% | 6/9 | WQVFC |
| **PJM 1.2** Assess criteria required to allocate and manage project resources | A/E · 3–7% | 194 / 3,000 | pjm-delivery-docs | 1 / 1 | 8 / 27 | 50% (target 40%) | 0 · 3 · 0 | 62% | 3/8 | WQVFC |
| **PJM 2.1** Develop and maintain project work plan | U/A · 5–9% | 870 / 3,600 | pjm-schedule | 1 / 1 | 13 / 37 | 31% (target 20%) | 0 · 4 · 3 | 69% | 2/13 | WQVF |
| **PJM 2.2** Determine criteria required to develop and maintain project schedule | A/E · 5–9% | 870 / 3,600 | — | 1 / 1 | 15 / 37 | 27% (target 40%) | 1 · 5 · 3 | 53% | 2/15 | WLQHVF |
| **PJM 2.3** Determine appropriate communication to project team – owner, contractor, consultants and internal staff | U/A · 4–8% | 194 / 3,300 | — | 1 / 2 | 10 / 32 | 30% (target 20%) | 0 · 0 · 0 | 40% | 2/10 | WLQVFC |
| **PJM 3.1** Evaluate and verify adherence to owner/architect agreement | A/E · 10–14% | 984 / 5,100 | pjm-contracts, pjm-changes | 1 / 3 | 18 / 64 | 22% (target 40%) | 1 · 0 · 2 | 83% | 7/18 | WQHF |
| **PJM 3.2** Interpret key elements of, and verify adherence to architect/consultant agreement | U/A · 5–9% | 556 / 3,600 | — | 1 / 2 | 9 / 37 | 44% (target 20%) | 0 · 0 · 0 | 89% | 1/9 | WLQFC |
| **PJM 3.3** Interpret key elements of the owner/contractor agreement | U/A · 4–8% | 556 / 3,300 | pjm-agreements | 1 / 2 | 15 / 32 | 7% (target 20%) | 1 · 0 · 0 | 93% | 2/15 | WQHFC |
| **PJM 3.4** Interpret key elements of the owner/architect agreement to integrate an owner's consultant's work into the project | U/A · 1–5% | 194 / 2,400 | — | 1 / 1 | 12 / 16 | 8% (target 20%) | 0 · 0 · 2 | 92% | 3/12 | WLQHF |
| **PJM 4.1** Monitor the project throughout its design and documentation for compliance with the construction budget | A/E · 3–7% | 870 / 3,000 | — | 1 / 1 | 12 / 27 | 67% (target 40%) | 0 · 5 · 4 | 33% | 4/12 | WLQVF |
| **PJM 4.2** Evaluate and address changes in scope of work and scope creep | A/E · 3–7% | 765 / 3,000 | — | 1 / 3 | 11 / 27 | 55% (target 40%) | 0 · 1 · 3 | 64% | 6/11 | WLQVF |
| **PJM 4.3** Implement appropriate policies and procedures to document a project for a specified delivery method | A/E · 5–9% | 194 / 3,600 | — | 1 / 1 | 10 / 37 | 40% (target 40%) | 0 · 0 · 0 | 20% | 1/10 | WLQVFC |
| **PJM 4.4** Identify and conform with the requirements set forth by authorities having jurisdiction in order to obtain approvals for the project | U/A · 1–5% | 623 / 2,400 | — | 1 / 2 | 11 / 16 | 36% (target 20%) | 0 · 0 · 1 | 18% | 2/11 | WLQVF |
| **PJM 5.1** Apply procedures required for adherence to laws and regulations relating to the project | U/A · 2–6% | 194 / 2,700 | — | 1 / 1 | 9 / 21 | 11% (target 20%) | 0 · 0 · 1 | 33% | 0/9 | WLQHVF |
| **PJM 5.2** Identify processes, policies, and resources for quality control and risk reduction in the project | A/E · 4–8% | 194 / 3,300 | — | 1 / 2 | 10 / 32 | 10% (target 40%) | 0 · 0 · 1 | 0% | 2/10 | WLQHVF |
| **PJM 5.3** Implement quality control processes to ensure project coordination and constructability | A/E · 5–9% | 194 / 3,600 | — | 1 / 2 | 9 / 37 | 11% (target 40%) | 0 · 0 · 1 | 0% | 2/9 | WLQHVF |
| **PJM 5.4** Implement quality control processes to maintain integrity of design objectives | A/E · 3–7% | 194 / 3,000 | — | 1 / 2 | 8 / 27 | 38% (target 40%) | 0 · 0 · 0 | 0% | 2/8 | WLQHVFC |

### PA

| Objective | NCARB level · weight | Words / target | Primary lesson | Diagrams (reg. / in lessons) | Items / target | Analysis + judgment | Drawing · calc · case items | Non-internal verif. | All fields | Gaps |
|---|---|---|---|---|---|---|---|---|---|---|
| **PA 1.1** Evaluate site-specific environmental and socio-cultural opportunities | A/E · 2–6% | 190 / 2,700 | — | 1 / 3 | 12 / 21 | 8% (target 40%) | 0 · 1 · 2 | 0% | 4/12 | WLQHVF |
| **PA 1.2** Evaluate site-specific environmental constraints | A/E · 7–11% | 190 / 4,200 | — | 1 / 3 | 10 / 48 | 30% (target 40%) | 1 · 1 · 0 | 10% | 1/10 | WLQHVFC |
| **PA 1.3** Determine optimal use of onsite resources by incorporating sustainability principles | U/A · 2–6% | 454 / 2,700 | pa-site | 1 / 4 | 10 / 21 | 10% (target 20%) | 0 · 1 · 2 | 10% | 2/10 | WQHVF |
| **PA 2.1** Identify relevant code requirements for building and site types | U/A · 5–9% | 380 / 3,600 | — | 1 / 3 | 11 / 37 | 45% (target 20%) | 0 · 2 · 0 | 9% | 1/11 | WLQVFC |
| **PA 2.2** Identify relevant zoning and land use requirements | U/A · 5–9% | 380 / 3,600 | pa-zoning | 1 / 3 | 20 / 37 | 45% (target 20%) | 1 · 10 · 6 | 40% | 6/20 | WQVF |
| **PA 2.3** Identify relevant local and site-specific requirements | U/A · 3–7% | 822 / 3,000 | — | 1 / 4 | 15 / 27 | 27% (target 20%) | 0 · 2 · 3 | 13% | 3/15 | WLQVF |
| **PA 3.1** Evaluate relevant qualitative and quantitative attributes of a site as they relate to a program | A/E · 6–10% | 834 / 3,900 | — | 2 / 7 | 19 / 43 | 11% (target 40%) | 0 · 8 · 2 | 42% | 7/19 | WLQHVF |
| **PA 3.2** Synthesize site reports with other documentation and analysis | A/E · 8–12% | 644 / 4,500 | — | 2 / 7 | 14 / 54 | 71% (target 40%) | 0 · 0 · 1 | 0% | 6/14 | WLQVF |
| **PA 3.3** Analyze graphical representations regarding site analysis and site programming | A/E · 4–8% | 454 / 3,300 | — | 1 / 4 | 15 / 32 | 33% (target 40%) | 2 · 4 · 0 | 7% | 8/15 | WLQHVFC |
| **PA 4.1** Evaluate relevant qualitative and quantitative attributes of a new or existing building as they relate to the program | A/E · 3–7% | 928 / 3,000 | pa-building, pa-existing | 2 / 7 | 13 / 27 | 15% (target 40%) | 0 · 0 · 1 | 8% | 2/13 | WQHVF |
| **PA 4.2** Evaluate documentation, reports, assessments, and analyses to inform the building program | A/E · 3–7% | 738 / 3,000 | — | 1 / 4 | 12 / 27 | 58% (target 40%) | 0 · 1 · 0 | 33% | 1/12 | WLQVFC |
| **PA 4.3** Identify and prioritize components of the building program | A/E · 8–12% | 567 / 4,500 | pa-program | 1 / 3 | 15 / 54 | 33% (target 40%) | 0 · 5 · 3 | 40% | 3/15 | WQHVF |
| **PA 4.4** Assess spatial and functional relationships for the building program | A/E · 8–12% | 486 / 4,500 | — | 2 / 6 | 12 / 54 | 25% (target 40%) | 0 · 0 · 0 | 0% | 2/12 | WLQHVFC |
| **PA 4.5** Review and assess the feasibility of the project budget and schedule to meet the project scope | U/A · 2–6% | 673 / 2,700 | pa-budget | 1 / 3 | 14 / 21 | 36% (target 20%) | 0 · 4 · 2 | 29% | 2/14 | WQVF |
| **PA 4.6** Identify alternatives for building and structural systems for given programmatic requirements, preliminary budget, and schedule | U/A · 1–5% | 296 / 2,400 | — | 1 / 3 | 12 / 16 | 25% (target 20%) | 0 · 1 · 0 | 8% | 1/12 | WLQVFC |
| **PA 4.7** Analyze graphical representations regarding building analysis and building programming | A/E · 2–6% | 296 / 2,700 | — | 1 / 3 | 9 / 21 | 56% (target 40%) | 0 · 3 · 1 | 33% | 1/9 | WLQVF |

### PPD

| Objective | NCARB level · weight | Words / target | Primary lesson | Diagrams (reg. / in lessons) | Items / target | Analysis + judgment | Drawing · calc · case items | Non-internal verif. | All fields | Gaps |
|---|---|---|---|---|---|---|---|---|---|---|
| **PPD 1.1** Determine location of building and site improvements based on site analysis | A/E · 4–8% | 423 / 3,300 | ppd-siting | 1 / 10 | 12 / 43 | 50% (target 40%) | 1 · 3 · 1 | 33% | 4/12 | WQVF |
| **PPD 1.2** Determine sustainable principles to apply to design | A/E · 2–6% | 572 / 2,700 | — | 2 / 4 | 11 / 29 | 36% (target 40%) | 0 · 3 · 0 | 27% | 1/11 | WLQHVFC |
| **PPD 1.3** Determine impact of neighborhood context on the project design | U/A · 1–5% | 423 / 2,400 | — | 1 / 10 | 10 / 21 | 30% (target 20%) | 0 · 0 · 0 | 0% | 3/10 | WLQVFC |
| **PPD 2.1** Apply zoning and environmental regulations to site and building design | U/A · 3–7% | 423 / 3,000 | — | 1 / 10 | 11 / 36 | 27% (target 20%) | 0 · 3 · 0 | 45% | 1/11 | WLQVFC |
| **PPD 2.2** Apply building codes to building design | U/A · 8–12% | 1,279 / 4,500 | ppd-egress, ppd-heightarea, ppd-access | 1 / 2 | 28 / 71 | 32% (target 20%) | 2 · 7 · 4 | 68% | 6/28 | WQVF |
| **PPD 2.3** Integrate multiple codes to a project design | A/E · 2–6% | 1,495 / 2,700 | ppd-integration | 2 / 4 | 16 / 29 | 38% (target 40%) | 1 · 1 · 2 | 38% | 4/16 | WQHVF |
| **PPD 3.1** Determine mechanical, electrical, and plumbing systems | A/E · 5–9% | 347 / 3,600 | ppd-systems | 1 / 4 | 12 / 50 | 42% (target 40%) | 0 · 0 · 1 | 0% | 3/12 | WQVF |
| **PPD 3.2** Determine structural systems | A/E · 4–8% | 703 / 3,300 | — | 2 / 6 | 12 / 43 | 17% (target 40%) | 0 · 2 · 1 | 17% | 2/12 | WLQHVF |
| **PPD 3.3** Determine special systems such as acoustics, communications, lighting, security, conveying, and fire suppression | A/E · 1–5% | 347 / 2,400 | — | 1 / 4 | 12 / 21 | 17% (target 40%) | 0 · 0 · 0 | 0% | 1/12 | WLQHVFC |
| **PPD 3.4** Determine materials and assemblies to meet programmatic, budgetary, and regulatory requirements | A/E · 4–8% | 700 / 3,300 | ppd-envelope | 1 / 2 | 16 / 43 | 31% (target 40%) | 0 · 4 · 2 | 25% | 1/16 | WQHVF |
| **PPD 4.1** Determine building configuration | A/E · 8–12% | 423 / 4,500 | — | 1 / 10 | 18 / 71 | 39% (target 40%) | 0 · 4 · 0 | 28% | 3/18 | WLQHVFC |
| **PPD 4.2** Integrate building systems in the project design | A/E · 10–14% | 347 / 5,100 | — | 1 / 4 | 17 / 86 | 41% (target 40%) | 0 · 2 · 1 | 18% | 4/17 | WLQVF |
| **PPD 4.3** Integrate program requirements into a project design | A/E · 6–10% | 427 / 3,900 | — | 1 / 2 | 18 / 57 | 44% (target 40%) | 0 · 3 · 0 | 28% | 4/18 | WLQVFC |
| **PPD 4.4** Integrate environmental and contextual conditions in the project design | A/E · 3–7% | 423 / 3,000 | — | 1 / 10 | 18 / 36 | 44% (target 40%) | 0 · 1 · 0 | 6% | 1/18 | WLQVFC |
| **PPD 5.1** Evaluate design alternatives based on the program | A/E · 2–6% | 216 / 2,700 | — | 1 / 2 | 12 / 29 | 58% (target 40%) | 0 · 4 · 3 | 50% | 1/12 | WLQVF |
| **PPD 5.2** Evaluate cost estimates based on the project design | A/E · 1–5% | 216 / 2,400 | — | 1 / 2 | 10 / 21 | 50% (target 40%) | 0 · 2 · 1 | 30% | 1/10 | WLQVF |
| **PPD 5.3** Evaluate the project design based on cost considerations | A/E · 2–6% | 572 / 2,700 | — | 2 / 4 | 12 / 29 | 33% (target 40%) | 0 · 5 · 2 | 50% | 0/12 | WLQHVF |

### PDD

| Objective | NCARB level · weight | Words / target | Primary lesson | Diagrams (reg. / in lessons) | Items / target | Analysis + judgment | Drawing · calc · case items | Non-internal verif. | All fields | Gaps |
|---|---|---|---|---|---|---|---|---|---|---|
| **PDD 1.1** Analyze the integration of architectural systems and technologies to meet project goals | A/E · 5–9% | 654 / 3,600 | pdd-sizing | 2 / 5 | 12 / 50 | 25% (target 40%) | 0 · 1 · 0 | 8% | 0/12 | WQHVFC |
| **PDD 1.2** Determine the size of mechanical, electrical, and plumbing systems and components to meet project goals | U/A · 5–9% | 605 / 3,600 | pdd-mepsizing | 1 / 4 | 17 / 50 | 35% (target 20%) | 0 · 8 · 2 | 94% | 3/17 | WQF |
| **PDD 1.3** Determine the size of structural systems to meet project goals | U/A · 5–9% | 423 / 3,600 | — | 1 / 4 | 15 / 50 | 33% (target 20%) | 1 · 6 · 0 | 73% | 2/15 | WLQVFC |
| **PDD 1.4** Integrate specialty systems such as acoustics, lighting, fire suppression, conveying, security, and communications to meet project goals | U/A · 1–5% | 605 / 2,400 | — | 1 / 4 | 12 / 21 | 25% (target 20%) | 0 · 2 · 0 | 25% | 2/12 | WLQVFC |
| **PDD 1.5** Determine how to detail the integration of multiple building systems and technologies | U/A · 3–7% | 792 / 3,000 | pdd-roofing | 3 / 4 | 17 / 36 | 53% (target 20%) | 1 · 1 · 4 | 6% | 4/17 | WQVF |
| **PDD 1.6** Coordinate mechanical, electrical, plumbing, structural, and specialty systems and technologies | U/A · 3–7% | 605 / 3,000 | — | 1 / 4 | 15 / 36 | 40% (target 20%) | 1 · 2 · 3 | 13% | 4/15 | WLQVF |
| **PDD 2.1** Determine appropriate documentation of building design | A/E · 7–11% | 493 / 4,200 | pdd-docs | 1 / 5 | 18 / 64 | 28% (target 40%) | 0 · 1 · 2 | 6% | 3/18 | WQHVF |
| **PDD 2.2** Determine appropriate documentation of site features | A/E · 2–6% | 493 / 2,700 | — | 1 / 5 | 17 / 29 | 41% (target 40%) | 0 · 6 · 1 | 47% | 3/17 | WLQVF |
| **PDD 2.3** Determine appropriate documentation of detailed building drawings within individual architectural systems | A/E · 8–12% | 792 / 4,500 | pdd-envelope | 3 / 4 | 19 / 71 | 47% (target 40%) | 1 · 1 · 4 | 5% | 4/19 | WQVF |
| **PDD 2.4** Apply standards required to assemble a set of clear and coordinated construction documentation | U/A · 5–9% | 546 / 3,600 | — | 1 / 3 | 14 / 50 | 29% (target 20%) | 0 · 0 · 0 | 0% | 2/14 | WLQVFC |
| **PDD 2.5** Determine impact of project changes on documentation requirements and methods to communicate those changes to owner and design team | U/A · 3–7% | 493 / 3,000 | — | 1 / 5 | 14 / 36 | 21% (target 20%) | 0 · 0 · 1 | 36% | 4/14 | WLQVF |
| **PDD 3.1** Identify and prioritize components required to write, maintain, and refine project manual | U/A · 1–5% | 546 / 2,400 | pdd-specs | 1 / 3 | 13 / 21 | 23% (target 20%) | 0 · 0 · 2 | 8% | 5/13 | WQVF |
| **PDD 3.2** Identify and prioritize components required to write, maintain, and refine project specifications | U/A · 6–10% | 546 / 3,900 | — | 1 / 3 | 11 / 57 | 27% (target 20%) | 0 · 0 · 0 | 36% | 2/11 | WLQVFC |
| **PDD 3.3** Coordinate specifications with construction documentation | U/A · 2–6% | 546 / 2,700 | — | 1 / 3 | 13 / 29 | 62% (target 20%) | 0 · 0 · 3 | 8% | 3/13 | WLQVF |
| **PDD 4.1** Determine adherence to building regulatory requirements (IBC) at detail level | U/A · 4–8% | 561 / 3,300 | pdd-firerated | 2 / 3 | 16 / 43 | 31% (target 20%) | 0 · 0 · 2 | 31% | 2/16 | WQVF |
| **PDD 4.2** Determine adherence with specialty regulatory requirements at the detail level | U/A · 3–7% | 493 / 3,000 | — | 1 / 5 | 12 / 36 | 25% (target 20%) | 0 · 1 · 1 | 83% | 0/12 | WLQF |
| **PDD 5.1** Analyze construction cost estimates to confirm alignment with project design | A/E · 2–8% | 493 / 3,000 | — | 1 / 5 | 13 / 36 | 54% (target 40%) | 0 · 5 · 1 | 54% | 2/13 | WLQVF |

### CE

| Objective | NCARB level · weight | Words / target | Primary lesson | Diagrams (reg. / in lessons) | Items / target | Analysis + judgment | Drawing · calc · case items | Non-internal verif. | All fields | Gaps |
|---|---|---|---|---|---|---|---|---|---|---|
| **CE 1.1** Understand the architect's role and responsibilities in advising the client during the bidding process based on project delivery method | U/A · 8–12% | 414 / 4,500 | ce-observation | 1 / 3 | 10 / 54 | 60% (target 20%) | 0 · 1 · 0 | 80% | 2/10 | WQFC |
| **CE 1.2** Analyze criteria for selecting contractors | A/E · 3–7% | 258 / 3,000 | — | 1 / 2 | 11 / 27 | 18% (target 40%) | 0 · 1 · 0 | 36% | 2/11 | WLQHVFC |
| **CE 1.3** Analyze aspects of the contract or design to adjust project costs | A/E · 3–7% | 528 / 3,000 | — | 1 / 3 | 11 / 27 | 18% (target 40%) | 0 · 0 · 0 | 82% | 0/11 | WLQHFC |
| **CE 2.1** Evaluate the architect's role during construction activities | A/E · 13–17% | 428 / 6,000 | ce-claims | 2 / 5 | 16 / 80 | 31% (target 40%) | 0 · 0 · 1 | 75% | 4/16 | WQHVF |
| **CE 2.2** Evaluate construction conformance with contract documents, codes, regulations, and sustainability requirements | A/E · 13–17% | 636 / 6,000 | — | 2 / 7 | 12 / 80 | 50% (target 40%) | 0 · 1 · 1 | 50% | 0/12 | WLQVF |
| **CE 2.3** Determine construction progress | U/A · 3–7% | 708 / 3,000 | — | 1 / 4 | 11 / 27 | 45% (target 20%) | 0 · 1 · 1 | 45% | 1/11 | WLQVF |
| **CE 3.1** Determine appropriate additional information to supplement contract documents | U/A · 8–12% | 493 / 4,500 | ce-admin, ce-changes | 1 / 5 | 16 / 54 | 31% (target 20%) | 0 · 1 · 4 | 81% | 3/16 | WQF |
| **CE 3.2** Evaluate submittals including shop drawings, samples, mock-ups, product data, and test results | A/E · 8–12% | 223 / 4,500 | — | 1 / 4 | 18 / 54 | 11% (target 40%) | 0 · 0 · 3 | 78% | 3/18 | WLQHVF |
| **CE 3.3** Evaluate the contractor's application for payment | A/E · 3–7% | 823 / 3,000 | ce-payment, ce-payapps | 1 / 4 | 26 / 27 | 15% (target 40%) | 0 · 3 · 4 | 92% | 6/26 | WQHF |
| **CE 3.4** Evaluate responses to non-conformance with contract documents | A/E · 8–12% | 428 / 4,500 | — | 2 / 5 | 17 / 54 | 29% (target 40%) | 0 · 0 · 2 | 88% | 2/17 | WLQHF |
| **CE 4.1** Apply procedural concepts to complete close-out activities | U/A · 3–7% | 553 / 3,000 | — | 1 / 3 | 17 / 27 | 12% (target 20%) | 0 · 2 · 3 | 82% | 4/17 | WLQHF |
| **CE 4.2** Evaluate building design and performance | A/E · 3–7% | 672 / 3,000 | — | 2 / 5 | 14 / 27 | 29% (target 40%) | 0 · 1 · 2 | 29% | 0/14 | WLQHVF |

## 3. PcM topic matrix (model division)

Required topics for each PcM objective, drafted from the NCARB objective statement and the Handbook sections the app's NCARB crosswalk maps to it.
Each topic is graded on how well the PcM lessons teach it, from Claude's reading of every PcM lesson in full on 2026-12-15:
- **T**: taught well enough to answer an unfamiliar question.
- **P**: partly taught.
- **A**: absent.

"Items" is a keyword screen of the question bank: it finds questions that mention the topic, not proof that they test it.
The "Dimensions" column uses these codes: F foundational, X advanced technical, T terminology, P principles, C codes and regulations, R professional responsibility, K calculations, D drawing interpretation, I system integration, J decision-making, M misconceptions, E exam application.
This list needs review by a licensed architect before it is used to declare coverage.

**109 topics: 109 taught, 0 partly taught, 0 absent.** 19 topics have no item in their objective that even mentions them.

**PCM 1.1 Assess resources within the practice** (A/E, 8–12%)

| Topic | Dimensions | Taught | Items mentioning it (objective / division) | Source needed | On hand |
|---|---|---|---|---|---|
| Staffing capacity and resource planning against backlog | F J K | T | 11 / 24 | AHPP 15th §7.2 (p. 413); §10.3 (p. 621, 627–628) | on hand |
| Staff roles and organizational structures (departmental, studio, matrix) | F T | T | 1 / 2 | AHPP 15th §5.4 (p. 216) | on hand |
| Recruiting, retention, compensation and benefits programs | F R | T | 0 / 6 | AHPP 15th §8.2 (p. 462–472); §8.3 (p. 475–481) | on hand |
| Professional development, mentoring, AXP supervision and continuing education | F R | T | 1 / 3 | AHPP 15th §8.4 (p. 488–500); NCARB AXP Guidelines, eff. Nov. 18, 2025 (p. 17–20); AIA CE requirements (aia.org) | on hand; NCARB and AIA free online |
| Performance appraisal and staff evaluation | F | T | 0 / 3 | AHPP 15th §8.4 (p. 498) | on hand |
| Technology resources: software, BIM and CAD licensing, IT security, data backup | F X | T | 8 / 124 | AHPP 15th §11.5 (p. 785–796); §5.12 (p. 325); §5.10 (p. 300–301) | on hand |
| Capital spending: equipment, space, lease versus buy, payback | F K J | T | 1 / 12 | AHPP 15th §11.5 (p. 788–790); §5.10 (p. 298) | on hand |
| Office facilities as a practice resource | F | T | 5 / 15 | AHPP 15th §5.10 (p. 297–301) | on hand |
| In-house staff versus consultants and outsourcing | J | T | 2 / 27 | AHPP 15th §5.7 (p. 253–255); §10.2 (p. 605); §2.2 (p. 38) | on hand |
| Annual budget and resource allocation | F K | T | 3 / 14 | AHPP 15th §7.4 (p. 428) | on hand |

**PCM 1.2 Apply the regulations and requirements governing the work environment** (U/A, 4–8%)

| Topic | Dimensions | Taught | Items mentioning it (objective / division) | Source needed | On hand |
|---|---|---|---|---|---|
| Federal employment law (FLSA, Title VII, ADA Title I, ADEA, FMLA, OSH Act) | F C | T | 7 / 8 | US DOL, EEOC and OSHA publications; AHPP 15th §8.1 (p. 444) | on hand |
| Exempt and non-exempt classification; overtime | F C K | T | 6 / 8 | US DOL FLSA fact sheets | free online; not yet read for this program |
| Employee versus independent contractor | F C M | T | 4 / 4 | US DOL and IRS guidance on worker classification | free online; not yet read for this program |
| State law and the more-protective-standard rule | P C | T | 0 / 3 | U.S. DOL minimum wage FAQ and FLSA Advisor (read 2026-12-14); AHPP 15th §8.1 (p. 460) | free online; read for this program |
| Firm registration, certificate of authorization, title use, ownership rules | C R | T | 3 / 8 | AHPP 15th §3.1 (p. 52); NCARB Model Law | on hand |
| Required business insurance: workers' compensation, unemployment, disability | F C | T | 0 / 4 | AHPP 15th §16.2 (p. 1018); §8.1 (p. 459–460); IRS Pub. 15 (2026) | on hand; IRS free online |
| Workplace and site-visit safety for the firm's staff | C R | T | 1 / 17 | OSHA publications; AIA A201–2017 Art. 10 | A201 on hand; OSHA free online |
| Harassment and discrimination prevention, employee handbook, recordkeeping | C R | T | 1 / 2 | AHPP 15th §8.1 (p. 451–461); EEOC harassment pages (read 2026-12-14) | on hand; EEOC free online |
| Payroll taxes and withholding obligations | C K | T | 4 / 26 | IRS Publication 15 (2026), §§ 9, 11, 14 (read 2026-12-14); AHPP 15th §8.1 (p. 459) | free online; read for this program |

**PCM 1.3 Apply ethical standards to comply with accepted principles within a given situation** (U/A, 2–6%)

| Topic | Dimensions | Taught | Items mentioning it (objective / division) | Source needed | On hand |
|---|---|---|---|---|---|
| Layers of rules: state law, NCARB Model Rules, AIA Code | F T | T | 5 / 11 | AHPP 15th §1.1 (p. 2); NCARB Model Rules of Conduct; AIA Code of Ethics | on hand |
| NCARB Model Rules rule by rule (competence, conflicts, full disclosure, compliance with laws, conduct, seals) | F C R | T | 0 / 0 | NCARB Model Rules of Conduct (July 2023), Rules 1–6 (read 2026-12-14) | free online; read for this program |
| AIA Code canons I–VI and how rules differ from ethical standards | F T | T | 8 / 18 | AIA Code of Ethics and Professional Conduct (2026), Preamble and Canons (read 2026-12-14) | free online; read for this program |
| Conflicts of interest and written disclosure | R J | T | 4 / 5 | NCARB Model Rules; AIA Code | free online; not yet read for this program |
| Gifts and compensation from suppliers or contractors | R M | T | 1 / 2 | AIA Code of Ethics; NCARB Model Rules | free online; not yet read for this program |
| Public safety duty; refusing and reporting to the building official | R J | T | 6 / 18 | NCARB Model Rules of Conduct | free online; not yet read for this program |
| Honest representation of qualifications, credit for work and marketing claims | R | T | 2 / 10 | AIA Code of Ethics | free online; not yet read for this program |
| Obligations to colleagues, employees and the environment | R | T | 2 / 20 | AIA Code (2026) Rules 5.101, 5.301, 6.501, E.S. 5.1, 6.1–6.5; NCARB Model Rule 4.6 | free online; read for this program |
| Reporting misconduct by other architects | R J | T | 4 / 6 | NCARB Model Rules 3.5, 3.9; AIA Code (2026) Rule 4.101 | free online; read for this program |
| Dealing with public officials and political contributions | R | T | 0 / 0 | NCARB Model Rules 2.6, 4.5; AIA Code (2026) Rules 2.102, 2.103 and commentary | free online; read for this program |

**PCM 1.4 Apply appropriate Standard of Care within a given situation** (U/A, 1–5%)

| Topic | Dimensions | Taught | Items mentioning it (objective / division) | Source needed | On hand |
|---|---|---|---|---|---|
| Definition of the standard of care (B101–2017 §2.2) | F T | T | 9 / 16 | AIA B101–2017 §2.2; AHPP 15th §17.1 (p. 1041–1043) | on hand |
| Contract language that raises the standard (warrant, guarantee, highest standard) | R M J | T | 5 / 21 | AHPP 15th §16.1 (p. 990–992) | on hand |
| Elements of negligence: duty, breach, causation, damages | F P | T | 5 / 23 | AHPP 15th §5.1 (p. 168) | on hand |
| How the standard is proved in a dispute (expert testimony, similar circumstances) | F P | T | 5 / 8 | AHPP 15th §5.1 or §17.1 (section to be located) | on hand |
| Betterment, owner's responsibilities and comparative fault | P M | T | 0 / 0 | AIA B101–2017 §3.1.2, §3.1.4, Art. 5; AHPP 15th glossary (p. 1121, 1123, 1128); §5.1 (p. 173–175) | on hand |
| Practicing within competence; using consultants | R J | T | 1 / 26 | NCARB Model Rules; AIA Code | free online; not yet read for this program |
| Documentation practices that show care was taken | R | T | 3 / 35 | AHPP 15th §5.1 (p. 173, 177–180) | on hand |
| Standard of care and code compliance (codes as a minimum, AHJ interpretation) | C M | T | 5 / 18 | AIA B101–2017 §2.2, §3.1.5, §3.2.1, §3.4.2, §4.2.1; AHPP 15th (p. 140, 169, 857); NCARB Model Rule 1.2 | on hand |

**PCM 2.1 Evaluate the financial well-being of the practice** (A/E, 11–15%)

| Topic | Dimensions | Taught | Items mentioning it (objective / division) | Source needed | On hand |
|---|---|---|---|---|---|
| Revenue layers: gross revenue, net operating revenue, pass-through costs | F T K | T | 10 / 32 | AHPP 15th §7.2 (p. 409) | on hand |
| Utilization, overhead rate, break-even, net multiplier, profit | F K | T | 18 / 35 | AHPP 15th §7.2 (p. 409) | on hand |
| Income statement, balance sheet, cash and accrual bases | F T | T | 3 / 4 | AHPP 15th §7.3 (p. 418) | on hand |
| Liquidity: receivables aging, DSO, current ratio, cash flow | F K J | T | 8 / 12 | AHPP 15th §7.2–7.3 | on hand |
| Work in progress and backlog | F K | T | 2 / 9 | AHPP 15th §7.2 (p. 409) | on hand |
| Annual budgeting and profit planning | F K | T | 2 / 14 | AHPP 15th §7.4 (p. 428) | on hand |
| Margin versus markup | K M | T | 3 / 7 | Independent calculation | recompute |
| Financing: lines of credit, capital, debt, profit distribution | F J | T | 0 / 8 | AHPP 15th §7.1 (p. 402–406); §7.2 (p. 410–418) | on hand |
| Project budget-versus-actual tracking feeding firm results | K I | T | 3 / 7 | AHPP 15th §10.3 (p. 623, 636–638) | on hand |
| Benchmarks and their limits | M J | T | 3 / 7 | AHPP 15th §7.2 (p. 409) | on hand |

**PCM 2.2 Identify practice policies and methodologies for risk, legal exposures, and resolutions** (U/A, 10–14%)

| Topic | Dimensions | Taught | Items mentioning it (objective / division) | Source needed | On hand |
|---|---|---|---|---|---|
| Professional liability insurance (claims-made, retro date, tail, limits, deductible, defense) | F T K | T | 14 / 26 | AHPP 15th §16.2 (p. 1007–1010) | on hand |
| Other firm insurance (GL, auto, workers' compensation, umbrella, valuable papers) | F T | T | 9 / 11 | AHPP 15th §16.2 (p. 1007) | on hand |
| Indemnification forms | F R M | T | 2 / 8 | AHPP 15th §16.2 (p. 1008) | on hand |
| Limitation of liability and waiver of consequential damages | F R | T | 1 / 2 | AHPP 15th §16.1 (p. 994); AIA B101–2017 §8.1.3 | on hand |
| Statutes of limitation and repose | F C T | T | 3 / 4 | AHPP 15th §5.1 (p. 168); AIA B101–2017 §8.1.1 | on hand |
| Dispute resolution process: negotiation, mediation, arbitration, litigation | F T J | T | 2 / 9 | AHPP 15th §16.4 (p. 1030–1039); AIA B101–2017 Art. 8, §13.1 | on hand |
| Contract law basics: offer, acceptance, consideration, privity, breach, third-party beneficiaries | F P T | T | 0 / 0 | AHPP 15th §17.1 (p. 1041–1043); §5.1 (p. 171–175); AIA B101–2017 §10.5 | on hand |
| Tort and contract liability; vicarious liability | F P | T | 1 / 2 | AHPP 15th §5.1 (p. 169–176) | on hand |
| Copyright and instruments of service | F R | T | 0 / 14 | AIA B101–2017 Art. 7; AHPP 15th §5.1 (p. 180); 17 U.S.C. §102(a)(8) | on hand |
| Claims handling: notice, documentation, not admitting liability | R J | T | 17 / 37 | AHPP 15th §16.1–16.2 | on hand |
| Risk management strategies: avoid, transfer, assume, control | P J | T | 1 / 27 | AHPP 15th §16.1 (Table 16.1) | on hand |

**PCM 2.3 Select and apply practice strategies for a given business situation and policy** (U/A, 5–9%)

| Topic | Dimensions | Taught | Items mentioning it (objective / division) | Source needed | On hand |
|---|---|---|---|---|---|
| Strategic planning and SWOT analysis | F J | T | 5 / 5 | AHPP 15th §5.3 (p. 203) | on hand |
| Business plan and marketing plan | F | T | 2 / 2 | AHPP 15th §6.2 (p. 342) | on hand |
| Market selection, specialization and diversification | J | T | 12 / 18 | AHPP 15th §6.2 (p. 342–348); §7.1 (p. 403–406); §16.1 (p. 997) | on hand |
| Go/no-go decisions | J | T | 4 / 13 | AHPP 15th §6.1 (p. 332); §6.5 (p. 381) | on hand |
| Negotiating fees, scope and contract terms | J R | T | 2 / 10 | AHPP 15th §15.3 (p. 975–986) | on hand |
| Growth: mergers, acquisitions, joint ventures, teaming | F J | T | 2 / 3 | AHPP 15th §5.6 (p. 238–248); §17.2 (p. 1060–1063) | on hand |
| Ownership transition and succession | F J | T | 1 / 1 | AHPP 15th §5.6 (p. 237) | on hand |
| Responding to a downturn: reserves, staffing, diversification | J | T | 0 / 2 | AHPP 15th §7.1 (p. 402–408) | on hand |
| Firm policies: policy manual, quality, HR | F | T | 0 / 23 | AHPP 15th §16.1 (p. 995–997); §8.1 (p. 455); §5.10 (p. 291–303) | on hand |

**PCM 3.1 Analyze and determine response for client services requests** (A/E, 3–7%)

| Topic | Dimensions | Taught | Items mentioning it (objective / division) | Source needed | On hand |
|---|---|---|---|---|---|
| RFQ, RFP, qualifications-based selection, Brooks Act | F T C | T | 3 / 5 | AHPP 15th §6.5 (p. 381); Brooks Act, 40 U.S.C. §§1101–1104 | on hand |
| Evaluating a request: fit, capacity, client, risk | J | T | 7 / 46 | AHPP 15th §6.1 (p. 332); §6.5 (p. 381) | on hand |
| Building a fee: bottom-up work plan and top-down checks | K J | T | 15 / 63 | AHPP 15th §15.2 (p. 961); §10.3 (p. 621) | on hand |
| Defining scope: basic, supplemental and additional services (B101 Art. 3–4) | F T | T | 9 / 28 | AIA B101–2017 Art. 3–4; AHPP 15th §15.1 (p. 952) | on hand |
| Proposal and interview content | F | T | 5 / 14 | AHPP 15th §6.5 (p. 381–394) | on hand |
| Responding to requests for changed or extra services during a project | J R | T | 5 / 11 | AIA B101–2017 §4.1, §4.2; AHPP 15th §15.1 (p. 958–960) | on hand |
| Client due diligence: funding, authority, decision-making | J R | T | 0 / 5 | AHPP 15th §16.1 (p. 997–998); §6.5 (p. 382); AIA B101–2017 §5.3 | on hand |
| Requests for free or speculative work; design competitions | R J | T | 1 / 8 | AIA Code (2026) Preamble antitrust statement; AIA 'Code of Ethics and ethical practice' (read 2026-12-14) | free online; read for this program |

**PCM 3.2 Analyze applicability of contract types and delivery methods** (A/E, 10–14%)

| Topic | Dimensions | Taught | Items mentioning it (objective / division) | Source needed | On hand |
|---|---|---|---|---|---|
| Compensation methods and who carries the risk | F J | T | 8 / 21 | AIA B101–2017 Art. 11; AHPP 15th §15.2 (p. 961) | on hand |
| DPE and direct-salary multipliers | K T | T | 2 / 19 | AHPP 15th §15.2 (p. 961) | on hand |
| Delivery methods: DBB, CM adviser, CM at risk, design-build, IPD | F J | T | 15 / 19 | AHPP 15th §9.1–9.5 (p. 508–562); AIA A133, A141, B133, B143, C191 | AHPP, A133, A141 on hand; B133, B143, C191 not on hand |
| Owner–contractor pricing: stipulated sum, cost plus fee, GMP, unit prices | F T | T | 13 / 20 | AIA A101, A102, A133; AHPP 15th §17.4 (p. 1083) | A101, A133, AHPP on hand; A102 not on hand |
| AIA document families (A, B, C, D, E, G series) and which fits which relationship | F T | T | 3 / 12 | AHPP 15th §17.5 (p. 1093–1100) | on hand |
| Multiple prime contracts, bridging, public–private partnerships | F J | T | 3 / 3 | AHPP 15th §10.8 (p. 702–707); §9.4 (p. 547); §9.7 (p. 579); §17.5 (p. 1097) | on hand |
| Public procurement constraints on delivery | C J | T | 3 / 18 | AHPP 15th §9.1 (p. 508) | on hand |
| Fast-track scheduling | F M | T | 2 / 3 | AHPP 15th §9.1 (p. 508) | on hand |
| Other standard forms: ConsensusDocs, EJCDC, DBIA | F | T | 0 / 0 | Publishers' pages read 2026-12-14: consensusdocs.org/about, ejcdc.org/faqs, dbia.org/contracts; AHPP 15th §16.4 (p. 1035–1036) | free online |
| Selecting a method from the owner's priorities | J E | T | 3 / 13 | AHPP 15th §9.1 (p. 508) | on hand |

**PCM 3.3 Understand potential project risks and how a practice can mitigate those risks** (A/E, 6–10%)

| Topic | Dimensions | Taught | Items mentioning it (objective / division) | Source needed | On hand |
|---|---|---|---|---|---|
| Risk by delivery and compensation method | J | T | 14 / 56 | AHPP 15th §9.1; §16.1 (p. 989) | on hand |
| Identifying project risk factors (client, site, program, budget, schedule, codes, unfamiliar type) | J F | T | 5 / 34 | AHPP 15th §16.1 (p. 989–1002) | on hand |
| Scope definition, assumptions and exclusions as risk control | R J | T | 7 / 22 | AIA B101–2017 Art. 4; AHPP 15th §15.1 (p. 952) | on hand |
| Project-specific insurance | F | T | 0 / 1 | AHPP 15th §16.2 (p. 1007) | on hand |
| Project risk register and contingency planning | F K J | T | 1 / 2 | AHPP 15th §16.1 (p. 989–991); register format is Claude's application | on hand |
| Owner budget risk: estimates, contingencies, design to budget | K J | T | 5 / 21 | AIA B101–2017 §5.2, Art. 6 | on hand |
| Project documentation and communication to control risk | R | T | 9 / 41 | AHPP 15th §16.1 (p. 1002–1005) | on hand |
| Consultant risk: coordination and flow-down provisions | R I | T | 2 / 26 | AHPP 15th §16.1 (p. 993–997); §17.2 (p. 1058); C401 not on hand | AHPP on hand; C401 not on hand (described in AHPP) |

**PCM 4.1 Identify and compare practice and business structures relevant to an architectural practice** (A/E, 8–12%)

| Topic | Dimensions | Taught | Items mentioning it (objective / division) | Source needed | On hand |
|---|---|---|---|---|---|
| Legal entities and owner liability | F T | T | 11 / 12 | AHPP 15th §5.2 (p. 199, Table 5.1) | on hand |
| Tax treatment of entities | F K | T | 6 / 10 | AHPP 15th §5.2 (p. 200–202, Table 5.1) | on hand |
| Ownership and licensure restrictions on firms | C | T | 2 / 4 | AHPP 15th §3.1 (p. 52); NCARB Model Law | on hand |
| Organizational structures (departmental, studio, matrix) | F J | T | 0 / 2 | AHPP 15th §5.4 (p. 216) | on hand |
| Firm types: sole practitioner, small and large firms, A/E, design-build, in-house practice | F | T | 0 / 1 | AHPP 15th §5.2 (p. 187–189); §2.2 (p. 40); §10.2 (p. 604–605) | on hand |
| Joint ventures, associations and associate-architect arrangements | F J | T | 0 / 0 | AHPP 15th §17.2 (p. 1060–1063); §5.7 (p. 253); §10.2 (p. 604–605) | AHPP on hand; C101 not on hand (described in AHPP) |
| Ownership transition models | F J | T | 0 / 0 | AHPP 15th §5.6 (p. 237) | on hand |
| Choosing a structure for a given situation | J E | T | 1 / 5 | AHPP 15th §5.2 (p. 199–202) | on hand |

**PCM 4.2 Identify and compare processes, policies, and resources used in the design, coordination, and documentation of different project types** (A/E, 8–12%)

| Topic | Dimensions | Taught | Items mentioning it (objective / division) | Source needed | On hand |
|---|---|---|---|---|---|
| How the process changes by project type | F J | T | 3 / 19 | AHPP 15th §10.5 (p. 654); §12.1 (p. 810) | on hand |
| Office standards: CAD and BIM standards, US National CAD Standard, templates | F T | T | 3 / 3 | AHPP 15th §5.12 (p. 322–326); §5.10 (p. 297) | AHPP on hand; NIBS standard not on hand (described in AHPP) |
| Quality management: QA/QC procedures, checklists, peer review | F R | T | 6 / 7 | AHPP 15th §12.1 (p. 810); §12.3 (p. 833) | on hand |
| BIM execution planning, levels of development, collaboration platforms | F X | T | 3 / 3 | AHPP 15th §10.4 (p. 641–644); §10.2 (p. 607–608); AIA B101–2017 §1.3 | on hand |
| Knowledge management: master specifications, lessons learned, standard details | F | T | 5 / 5 | AHPP 15th §5.11 (p. 308) | on hand |
| Consultant selection and coordination by project type | I J | T | 4 / 26 | AHPP 15th §10.2 (p. 605–608); §17.2 (p. 1060); §10.3 (p. 626) | on hand |
| Phase deliverables and project delivery policies | F | T | 1 / 7 | AIA B101–2017 Art. 3; AHPP 15th §10.5 (p. 661–663) | on hand |
| Document control and records retention | F R | T | 1 / 1 | AHPP 15th §5.10 (p. 296–303); §8.1 (p. 461); AIA B101–2017 §8.1.1 | on hand |

## 4. Questions that test material the lessons do not teach

The brief requires that lessons provide the knowledge the assessments need. The first PcM audit, done by reading the items the keyword screen linked to absent topics, found nine. **All nine were resolved on 2026-12-14 (PcM-2)** by writing the missing instruction, not by removing the items:

| Items | What they test | Now taught in |
|---|---|---|
| q-pcm-27, q-pcm-28, q-pcm-x24, q-pcm-y20, q-pcm-w22, q-pcm-v29 | Firm standards, QA/QC, BIM execution plans, lessons learned, quality management plans | PcM textbook 4.2, *Firm standards and quality management* (14 statements checked against AHPP §5.11, §10.4, §12.1–12.4) |
| q-pcm-y06, q-pcm-w21 | How a court decides the standard of care; expert witnesses | PcM textbook 1.4, *When a claim is made: how the standard of care is applied* (15 statements checked against AHPP §5.1) |
| q-pcm-17 | Developing staff before key people leave | PcM textbook 1.1, *Developing people: training, mentoring, appraisal and succession* (13 statements checked against AHPP §8.4) |

A missed answer on any of these items now links straight to its section. `tests/browser-textbook.cjs` checks that each section teaches what its items test.

**Still to do.** The other five divisions have not been screened this way yet (CURRICULUM-ROADMAP.md, X3). Three of the nine PcM items also have implausible wrong options, such as "Only staff photos" in q-pcm-v29 and "Individual preferences" in q-pcm-w22. They are listed for revision in PcM-7.

## 5. What this matrix cannot tell you

- **Quality.** Word counts don't measure clarity or accuracy. A long lesson can be wrong, and a short one can be enough for a 1–5% objective.
- **Required topics outside PcM.** The other five divisions have measured signals only. Their topic matrices are written as each division is developed (see CURRICULUM-ROADMAP.md).
- **Item levels.** Cognitive levels come from the app's classifier and from case-item tags. They are a heuristic, not an independent rating.
- **"Internal" verification.** It means Claude read and judged the item. It is not a second, independent review.
- **Weights.** NCARB publishes weight ranges, not exact values. This matrix uses the midpoints.

