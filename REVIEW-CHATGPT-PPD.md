# Independent PPD review — partial batch 1

Branch head at pre-commit refresh: 60bb28c562c47d09d344b7bd22585e21d4d900de. Reviewed qx-ppd.js (34 rows), ID generation in qbank-x.js and objective descriptions in curriculum.js. OK means internal technical judgment only, not source verification. No external standard read in this batch. All remaining PPD items and cases pending; PA not started. No NCARB practice exams used. Distractors assessed against keyed option; several are conspicuously implausible and should be strengthened in future authoring.

| id | verdict | reason | proposed corrected text | source and section |
|---|---|---|---|---|
| q-ppd-x01 | OK | Higher buildable ground protects creek; alternatives disturb buffer; 1.1 fits. | — | no source |
| q-ppd-x02 | fix | Service separation correct; rationale incorrectly excludes primary frontage categorically; 1.1 fits. | Locate loading to minimize pedestrian conflicts, with truck maneuvering and service access; frontage depends on site constraints. | no source |
| q-ppd-x03 | OK | Form and glazing influence loads more than listed finish choices; 1.2 fits. | — | no source |
| q-ppd-x04 | fix | Key describes upfront carbon only; 1.2 fits. | Embodied carbon includes material-related emissions over the defined life-cycle boundary, including production, construction, replacement and end of life. | no source |
| q-ppd-x05 | OK | Active frontage maintains established street wall; 1.3 fits. | — | no source |
| q-ppd-x06 | OK | Building fronts define street wall, unlike retaining wall or fence; 1.3 fits. | — | no source |
| q-ppd-x07 | OK | 100×150×0.45=6750 sf; distractors incorrect; 2.1 fits. | — | no source |
| q-ppd-x08 | OK | Avoidance and permits are prudent given stated protection; 2.1 fits; actual jurisdiction not checked. | — | no source |
| q-ppd-x09 | OK | 7500/150=50; supplied factor arithmetic only; 2.2 fits. | — | no source |
| q-ppd-x10 | quarantine | Specific IBC threshold not independently checked; room versus story exit rules need distinction; 2.2 fits. | — | no source |
| q-ppd-x11 | fix | IBC internal conflict rule not necessarily governing conflicts between separate adopted codes; 2.3 fits. | Meet all applicable requirements; resolve conflicts using applicable adoption and precedence provisions and consult the authority having jurisdiction. | no source |
| q-ppd-x12 | fix | Efficiency depends on available run; 30 inches at 1:20 needs 50 ft; 1:12 needs 30 ft plus landings; 2.3 fits. | If sufficient site length exists, use a compliant walking surface at 1:20 or flatter; otherwise evaluate a compliant ramp with required landings and other features. | no source |
| q-ppd-x13 | OK | VRF zoning and separate outdoor air suit stated constraints better than alternatives; 3.1 fits; energy performance conditional. | — | no source |
| q-ppd-x14 | OK | Service proximity and replacement access are relevant; flood exposure undesirable; 3.1 fits; NEC not checked. | — | no source |
| q-ppd-x15 | fix | Economy cannot be established without local pricing; 3.2 fits. | Which listed system readily accommodates a regular 30-ft office grid without transfer structures? Steel frame with composite deck. | no source |
| q-ppd-x16 | fix | Shear walls at core may restrict less than distributed bracing; 3.2 fits. | For otherwise identical layouts, which system uses continuous solid vertical wall segments that limit openings? Shear walls. | no source |
| q-ppd-x17 | OK | STC concerns airborne transmission, NRC absorption; 3.3 fits; standards not checked. | — | no source |
| q-ppd-x18 | OK | Dry pipe avoids standing water in exposed piping; alternatives inferior for stated freezing risk; 3.3 fits; NFPA not checked. | — | no source |
| q-ppd-x19 | fix | Exterior insulation thickness and vapor control depend on climate and assembly; 3.4 fits. | Use sufficient continuous exterior insulation to control sheathing temperature, a continuous air barrier, and climate-appropriate vapor control with drying potential. | no source |
| q-ppd-x20 | OK | Impact-resistant finishes suit corridor wear better than alternatives; 3.4 fits. | — | no source |
| q-ppd-x21 | OK | Square minimizes perimeter among rectangles of fixed area; lower wall area assuming equal height; 4.1 fits. | — | no source |
| q-ppd-x22 | fix | Opposite ends not required; numerical code rule not checked; 4.1 fits. | Separate stairs to satisfy applicable exit remoteness and travel-distance requirements; opposite ends may be suitable. | no source |
| q-ppd-x23 | OK | Stacking reduces offsets and coordination conflicts; 4.2 fits. | — | no source |
| q-ppd-x24 | fix | 108+2+20+30+4=164 in=13 ft 8 in; assumes nonoverlapping depths and no other clearance; 4.2 fits. | Assume all listed depths are vertically additive and no extra clearances are needed. What is the resulting minimum theoretical floor-to-floor height? | no source |
| q-ppd-x25 | OK | Adjacent clear sightlines directly satisfy supervision requirement; 4.3 fits. | — | no source |
| q-ppd-x26 | fix | Area tabulation verifies area requirements, not all program criteria; 4.3 fits. | Which document checks whether designed room areas meet the area schedule? Area tabulation. | no source |
| q-ppd-x27 | fix | Natural ventilation and active dehumidification may conflict; 4.4 fits. | Use shading and climate-appropriate lightweight construction; use natural ventilation when outdoor conditions permit and controlled ventilation/dehumidification when enclosed. | no source |
| q-ppd-x28 | OK | High summer versus low winter solar altitude supports horizontal shading at suitable northern latitudes; 4.4 fits. | — | no source |
| q-ppd-x29 | OK | Weighted scores compare alternatives against priorities; other tools do not; 5.1 fits. | — | no source |
| q-ppd-x30 | OK | Disclose both tradeoffs and seek compliant budget solution; 5.1 fits. | — | no source |
| q-ppd-x31 | OK | Parametric estimate fits limited schematic detail; 5.2 fits; B101 not checked. | — | no source |
| q-ppd-x32 | OK | Design contingency covers unresolved design scope, not escalation or profit; 5.2 fits. | — | no source |
| q-ppd-x33 | OK | Standardization preserves program unlike deleting rooms or required access; 5.3 fits. | — | no source |
| q-ppd-x34 | fix | LCC should include discounting and residual value where applicable; 5.3 fits. | Compare present values of initial, operating, maintenance, replacement and disposal costs, less residual value, over a common study period. | no source |


## Batch 2 — Y-series (2026-12-17)

Pre-commit head: d09203ac456d99ba0ae80d273acea8e7cd05f4d9. Read source/src/qy-ppd.js, qbank-x.js, review-ppd.js and curriculum.js; OUTSTANDING §8 and SOURCE-REQUIREMENTS. IDs q-ppd-y01 through y20 generated sequentially; QX preserves numeric order and remaps keyed option and feedback together for other items. review-ppd.js targets x01–x34 only; y04 has an in-bank KEYREV from 0.25 to 0.50. Other possible cross-bank patches not exhaustively reconciled. Reviewed the 20 visible Y rows, including all options and explanations, against repository objective descriptions (not independent NCARB wording verification). Many distractors are obvious rather than diagnostic. OK means no material error found, not primary-source verification. Drive ARE Prep folder listed; no relevant IBC/NFPA/ASHRAE or building systems text identified; no practice exams opened. Source excerpts only, not full primary-source reads. Earlier X re-review remains pending.

| id | verdict | reason | proposed corrected text | source and section |
|---|---|---|---|---|
| q-ppd-y01 | OK | calc-checked: 36000+9000×0.5=40500; alternatives wrong; case inputs assumed; 2.2 fits. | — | no source |
| q-ppd-y02 | OK | Fire wall is the appropriate separate-building element; other barriers do not achieve that status; 2.2 more direct than 2.3 (single code). Construction exceptions not checked. | — | no source |
| q-ppd-y03 | OK | Zero-hour primary frame is consistent with internal knowledge; other ratings distract; 3.4 fits, also 2.2. Table and exterior-wall caveats not verified. | — | no source |
| q-ppd-y04 | OK | calc-checked: 300/600=50%; supplied table yields 0.50, not old equation 0.25; corrected key confirmed; 2.2 fits. | — | issuer-pub: [2021 IBC Table 506.3.3, p.5-9 excerpt](https://core-docs.s3.amazonaws.com/documents/asset/uploaded_file/3836/Lennox/3042180/2021_International_Building_Code.pdf#page=146); [§506.3.1–2 ICC excerpt](https://codes.iccsafe.org/content/IBC2021V2.0/chapter-5-general-building-heights-and-areas) |
| q-ppd-y05 | fix | Fire barrier key correct; rating explanation omits story-count and floor-rating conditions; 2.2 more direct than 2.3. | Count basements but exclude mezzanines. Enclosure rating is at least one hour for fewer than four connected stories and two hours otherwise; also match penetrated floor rating up to two hours, subject to code exceptions. | issuer-pub: [2021 IBC §1023.2 excerpt](https://codes-conv.iccsafe.org/content/IBC2021P2/chapter-10-means-of-egress) |
| q-ppd-y06 | OK | 90-minute door is usual for stated barrier; lower ratings implausible; 2.2 more direct than 2.3; table not checked. | — | no source |
| q-ppd-y07 | OK | Sprinklers limit fire development; frontage and occupant load alternatives irrelevant; 2.2 fits. Benefits conditional on occupancy and system. | — | no source |
| q-ppd-y08 | OK | calc-checked: 2100/7=300; other choices incorrect; factor supplied, table not verified; 2.2 fits. | — | no source |
| q-ppd-y09 | OK | One-third diagonal consistent with internal knowledge and specified 13/13R systems; half is nonsprinkler baseline; corridor exception not independently verified; 2.2 fits. | — | no source |
| q-ppd-y10 | OK | Shading and low SHGC reduce solar gains relative to listed alternatives; magnitude depends on climate and envelope; 1.2 fits. | — | no source |
| q-ppd-y11 | OK | Relating scale/material/rhythm without imitation meets scenario; other choices obvious; 1.3 fits. | — | no source |
| q-ppd-y12 | OK | VAV varies zone air delivery; alternatives do not describe this central-air strategy; 3.1 fits. | — | no source |
| q-ppd-y13 | fix | Deep foundation key best; shallow foundations may be feasible with ground improvement; slab-on-grade feedback overgeneralizes; 3.2 fits. | Piles or drilled shafts can transfer loads by shaft resistance, end bearing or both. Evaluate settlement, loads and ground improvement alternatives using geotechnical recommendations. | no source |
| q-ppd-y14 | fix | Preaction best listed; feedback describes single-interlock only, explanation starts with an overgeneralization; 3.3 fits. | Preaction piping normally contains no water; admission depends on system type. Single-interlock admits water on detection; double-interlock requires detection and sprinkler operation. Select based on discharge risk and fire protection requirements. | no source |
| q-ppd-y15 | OK | Drained ventilated cavity offers drainage and drying compared with face-sealed alternatives; 3.4 fits. | — | no source |
| q-ppd-y16 | fix | Narrow plan/courtyard key best; fixed depth does not guarantee daylight or ventilation; numerical heuristics unverified; 4.1 fits. | Narrow floor plates and courtyards can improve access to daylight and ventilation; evaluate room depth, window geometry, wind, orientation and shading. | no source |
| q-ppd-y17 | fix | Grade-level key best; main-exit rule conditional; stairs not sole possible egress; 4.3 fits. | Grade-level placement can simplify discharge. For assembly loads over 300, a defined main exit must serve at least half the load and meet required capacity; distributed exits may be permitted where no single main exit is defined. Evaluate compliant egress routes for other levels. | issuer-pub: [2021 IBC §1030.2–3 excerpt](https://codes-conv.iccsafe.org/content/IBC2021P2/chapter-10-means-of-egress) |
| q-ppd-y18 | fix | Buffer strategy best; lightweight wall feedback says only decoupled multilayer walls perform well, too categorical; 4.4 fits. | Evaluate tested assembly sound isolation, including mass, airtightness, cavity insulation, decoupling and flanking paths; lightweight construction alone does not establish performance. | no source |
| q-ppd-y19 | OK | calc-checked: 8000000×1.04×1.04=8652800; 8640000 is simple escalation; midpoint supplied; 5.2 fits. | — | no source |
| q-ppd-y20 | OK | Compactness and repeated bays generally reduce cost without sacrificing required functions; actual savings project-specific; other options sacrifice performance or compliance; 5.3 fits. | — | no source |
