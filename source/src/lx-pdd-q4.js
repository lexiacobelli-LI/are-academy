/* ============================================================
   PDD inventory batch 4 (Claude, 2026-12-13, release-candidate sprint). Ten stand-alone items for the
   objectives with the least coverage relative to exam weight (Sections 1, 2 and 5). Each stem was compared
   with every existing item for the same objective. The deflection limit and soil bearing value are given
   in the stems. q-pdd-f07 was checked against the 2010 ADA Standards text (§502.4); other code facts are
   from professional knowledge and marked internal. Every number was recomputed.
   ============================================================ */
(function () {
const D = "2026-12-13", BY = "Claude (AI), item authoring review";
const CALC = (n) => ({ s: "calc-checked", by: BY, d: D, note: "Key reviewed; arithmetic recomputed: " + n });
const INT = (n) => ({ s: "internal", by: BY, d: D, note: n });
const H = [{ d: D, n: "Authored (inventory batch 4)" }];
const Q = [
{ id: "q-pdd-f01", obj: "pdd-1.3", lesson: "pdd-sizing", fmt: "Calculation", diff: 2,
  q: "A column delivers 120 kips to a square spread footing. The allowable soil bearing pressure is 3,000 psf. Ignoring the footing's own weight, which is the smallest of these footings that works?",
  opts: ["4 ft 0 in square", "6 ft 0 in square", "6 ft 6 in square", "8 ft 0 in square"], ans: 2,
  why: ["16 sf × 3,000 psf = 48 kips, far short.", "36 sf × 3,000 psf = 108 kips, still short of 120.", "Correct. 120,000 ÷ 3,000 = 40 sf; √40 ≈ 6.32 ft, so 6 ft 6 in (42.25 sf) is the smallest listed size.", "This works but is larger than needed."],
  steps: ["Area = 120,000 lb ÷ 3,000 psf = 40 sf", "Side = √40 ≈ 6.32 ft", "Round up: <b>6 ft 6 in</b> (42.25 sf)"], explain: "Size footings by dividing the load by the allowable bearing pressure, then round up to a buildable dimension.", ref: "Foundation sizing",
  verify: CALC("120,000 ÷ 3,000 = 40 sf; √40 = 6.325 ft; 6.5² = 42.25 ≥ 40; 6² = 36 < 40; 4² × 3 = 48 kips.") },
{ id: "q-pdd-f02", obj: "pdd-1.3", lesson: "pdd-sizing", fmt: "Calculation", diff: 2,
  q: "A floor beam spans 30 ft. The live-load deflection limit is L/360. What is the maximum allowable live-load deflection?",
  opts: ["0.50 in", "1.00 in", "1.50 in", "0.08 in"], ans: 1,
  why: ["That is L/720.", "Correct. 30 ft × 12 = 360 in; 360 ÷ 360 = 1.00 in.", "That is L/240, a looser limit.", "This divides feet, not inches, by 360."],
  steps: ["L = 30 × 12 = 360 in", "360 ÷ 360 = <b>1.00 in</b>"], explain: "Convert the span to inches before applying a deflection ratio. Stiffness, not strength, often governs long floor spans.", ref: "Structural serviceability",
  verify: CALC("30 × 12 = 360; 360/360 = 1.00; 360/720 = 0.50; 360/240 = 1.50; 30/360 = 0.083.") },
{ id: "q-pdd-f03", obj: "pdd-1.5", lesson: "pdd-firerated", fmt: "Multiple choice", diff: 3,
  q: "A curtain wall is held several inches outboard of the floor slab edges in a building with rated floors. What closes the gap at each slab edge?",
  opts: ["Sealant applied over a backer rod", "A tested perimeter fire-containment system", "A continuous sheet-metal closure plate", "Spray foam insulation fully filling the gap"], ans: 1,
  why: ["Sealant alone is not a fire-resistant joint.", "Correct. A tested system (safing insulation plus smoke seal) keeps fire and smoke from passing floor to floor.", "Thin metal alone transmits heat and is not a tested system.", "Ordinary foam is combustible and not rated."],
  explain: "The slab-edge gap is a vertical path for fire. Specify a tested perimeter joint system that matches the floor rating. The IBC requirement (§715) is from professional knowledge here.", ref: "IBC §715 (joints and voids)",
  verify: INT("Perimeter fire containment from professional knowledge of the 2021 IBC; not on hand.") },
{ id: "q-pdd-f04", obj: "pdd-1.5", lesson: "pdd-envelope", fmt: "Scenario", diff: 3,
  q: "Concrete balcony slabs run straight through the insulated wall of an apartment building in a cold climate. What detail addresses the main problem?",
  opts: ["Thicker interior insulation at the floor line", "A structural thermal break where the slab meets the wall", "A larger floor drain on each balcony", "A vapor retarder on the underside of each balcony"], ans: 1,
  why: ["Interior insulation cannot stop heat flowing through the continuous slab.", "Correct. A load-bearing thermal break connector interrupts the bridge, reducing heat loss and cold interior surfaces.", "Drainage does not affect heat flow through the slab.", "A vapor retarder outdoors does nothing for the bridge."],
  explain: "Continuous structure through insulation is a thermal bridge: heat loss, cold spots and condensation follow. Break the bridge, or support balconies separately.", ref: "Building envelope",
  verify: INT("Thermal bridging principle.") },
{ id: "q-pdd-f05", obj: "pdd-1.6", lesson: "pdd-sizing", fmt: "Multiple choice", diff: 2,
  q: "In a congested ceiling space, which system is usually routed first when coordinating trades?",
  opts: ["Electrical conduit", "Gravity drainage piping", "Fire sprinkler branch lines", "Low-voltage cable trays"], ans: 1,
  why: ["Conduit is small and bends easily, so it is routed last.", "Correct. Its slope is fixed by gravity, so it has the least flexibility.", "Sprinkler lines are small and can be offset around obstacles.", "Cable trays can usually shift."],
  explain: "Route the least flexible systems first (gravity drainage, then large ducts), then pressurized piping and finally conduit and cable.", ref: "MEP coordination",
  verify: INT("Coordination practice; priorities vary by project.") },
{ id: "q-pdd-f06", obj: "pdd-1.6", lesson: "pdd-sizing", fmt: "Scenario", diff: 2,
  q: "A renovation adds a 2,500 lb rooftop unit on an existing roof. What must the architect coordinate before the documents are issued?",
  opts: ["Ask the contractor to add framing in the field as needed", "Have the structural engineer check and detail the roof framing", "Rely on the unit's own curb to spread the load to the roof", "Place the unit by matching the existing rooftop equipment"], ans: 1,
  why: ["Structure cannot be left to field decisions.", "Correct. The engineer checks capacity and details any reinforcement and the curb support.", "A curb does not make an underdesigned roof adequate.", "Existing equipment says nothing about this unit's load."],
  explain: "New equipment loads on existing structure need engineering review, and the result must appear in the structural and mechanical documents.", ref: "Systems coordination",
  verify: INT("Coordination responsibility principle.") },
{ id: "q-pdd-f07", obj: "pdd-2.2", lesson: "pdd-docs", fmt: "Multiple choice", diff: 2,
  q: "The site plan must show grades at the accessible parking spaces and their access aisles. Under the 2010 ADA Standards, what is the steepest slope allowed?",
  opts: ["1:12", "1:20", "1:48", "No limit if striped"], ans: 2,
  why: ["That is the maximum ramp slope.", "That is the limit for a walking surface that is not a ramp.", "Correct. Spaces and aisles must be level with each other, with slopes no steeper than 1:48 (about 2%).", "Striping does not change the slope limit."],
  explain: "Show spot grades so the contractor can build parking within 1:48 in every direction; access aisles must be at the same level as the spaces they serve.", ref: "2010 ADA Standards §502.4",
  verify: { s: "source", src: "2010 ADA Standards for Accessible Design (U.S. Access Board text, read 2026-12-13)", loc: "§502.4 (access aisles at the same level as the spaces; slopes not steeper than 1:48)", note: "Key matches the published text.", by: "Claude (AI), primary-source check", d: D } },
{ id: "q-pdd-f08", obj: "pdd-2.2", lesson: "pdd-docs", fmt: "Multiple choice", diff: 1,
  q: "What does a benchmark shown on the site survey and grading plan provide?",
  opts: ["The legal boundary corner of the property", "A fixed point of known elevation to set all grades from", "The location of the building's main entrance", "The point where utilities connect to the building"], ans: 1,
  why: ["Boundary corners are monuments, not elevation references.", "Correct. All spot grades and floor elevations are tied to it.", "Entrances are located by dimensions, not benchmarks.", "Utility connections are shown on the utility plan."],
  explain: "State the benchmark's elevation and datum on the drawings so field grades match the design.", ref: "Site documentation",
  verify: INT("Surveying convention.") },
{ id: "q-pdd-f09", obj: "pdd-2.5", lesson: "pdd-docs", fmt: "Multiple choice", diff: 2,
  q: "After the contract is awarded, the architect incorporates all addenda into the drawings and specifications. What is this set called?",
  opts: ["Record drawings", "Conformed documents", "Shop drawings", "As-designed set"], ans: 1,
  why: ["Record drawings show what was actually built, at the end of construction.", "Correct. A conformed set merges the bid documents and addenda into one current set.", "Shop drawings come from the contractor and its suppliers.", "This is not a recognized document set."],
  explain: "A conformed set prevents the contractor building from superseded sheets. Changes after award then follow the contract's modification procedures.", ref: "Construction documentation practice",
  verify: INT("Documentation practice.") },
{ id: "q-pdd-f10", obj: "pdd-5.1", lesson: "pdd-docs", fmt: "Calculation", diff: 2,
  q: "Interior partitions total 1,500 sf (measured on one face). Each face gets two layers of gypsum board. The estimate carries 12,000 sf of board. What should the architect conclude?",
  opts: ["The estimate is correct", "The estimate is double the correct 6,000 sf", "The estimate is short; 18,000 sf is needed", "The correct quantity is 3,000 sf"], ans: 1,
  why: ["12,000 sf counts the board twice.", "Correct. 1,500 × 2 faces × 2 layers = 6,000 sf; the estimate doubled it.", "No combination of faces and layers reaches 18,000 sf.", "This counts both faces but only one layer."],
  steps: ["1,500 sf × 2 faces × 2 layers", "= <b>6,000 sf</b> of board", "12,000 ÷ 6,000 = 2: doubled"], explain: "Check estimate quantities against the drawings: units, faces and layers are common sources of error.", ref: "Estimate review",
  verify: CALC("1,500 × 2 × 2 = 6,000; 12,000/6,000 = 2; 1,500 × 2 = 3,000.") },
];
ARE.Q = ARE.Q || [];
Q.forEach(q => { if (ARE.Q.find(x => x.id === q.id)) return; q.div = "pdd"; q.type = "mc"; q.hist = H; ARE.Q.push(q); });
ARE.QLEVEL = ARE.QLEVEL || {};
Q.forEach(q => { ARE.QLEVEL[q.id] = q.fmt === "Calculation" ? "analyze" : (q.diff >= 3 ? "judge" : "apply"); });
})();
