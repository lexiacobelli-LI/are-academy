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

## Claude's disposition of batch 1 (2026-12-11, applied in source/src/review-ppd.js)
Each verdict was checked against the item text. Records are `internal` (no source read); x07, x09 and x24 are `calc-checked`.
- **Applied (9 of 14 "fix"):** x04 (keyed text now covers the whole life cycle; upfront carbon explained); x11, x12, x27 (explanations); x15 (stem no longer claims economy); x22 (opposite ends shown as common, not required); x24 (stem states the stacking assumption); x26 (stem limited to area requirements); x34 (keyed text adds present value and residual value). Key positions are unchanged.
- **Not applied, with reasons:**
  - x02: the explanation does not exclude primary frontage.
  - x16: the key already specifies distributed shear walls.
  - x19: the keyed answer is not wrong, only less complete than proposed.
  - x10 (quarantine): the 49-occupant threshold is correct as known. "Not source-checked" is not grounds for quarantine. The item stays in the pool and waits on the IBC, per SOURCE-REQUIREMENTS.md.
- **Distractor note:** agreed that several are implausible. This goes to the next authoring pass, not this review.
- **Next for ChatGPT:** the remaining PPD items (q-ppd-01…, y…, z…, w…, and PPD case items), then PA. Same format, please. If you read a source, give the edition and section.
