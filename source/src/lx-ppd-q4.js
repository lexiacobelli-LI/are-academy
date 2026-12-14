/* ============================================================
   PPD inventory batch 4 (Claude, 2026-12-13, release-candidate sprint). Ten stand-alone items for the
   objectives with the least coverage relative to exam weight: Section 4 (project integration) and 3.2.
   Each stem was compared with every existing item for the same objective to avoid near-duplicates.
   Rules of thumb used in calculations are given in the stem. Code-related facts are from professional
   knowledge and marked internal, because the codes were not on hand. Every number was recomputed.
   ============================================================ */
(function () {
const D = "2026-12-13", BY = "Claude (AI), item authoring review";
const CALC = (n) => ({ s: "calc-checked", by: BY, d: D, note: "Key reviewed; arithmetic recomputed: " + n });
const INT = (n) => ({ s: "internal", by: BY, d: D, note: n });
const H = [{ d: D, n: "Authored (inventory batch 4)" }];
const Q = [
{ id: "q-ppd-f01", obj: "ppd-4.1", lesson: "ppd-integration", fmt: "Calculation", diff: 2,
  q: "A parking structure uses 90° stalls 18 ft deep on both sides of a 24 ft two-way drive aisle. What clear span lets one module of stalls and aisle be free of columns?",
  opts: ["42 ft", "48 ft", "60 ft", "66 ft"], ans: 2,
  why: ["That covers one row of stalls and the aisle, so columns would land in the other row.", "That doubles the aisle and leaves out the stalls.", "Correct. 18 + 24 + 18 = 60 ft, the classic long-span parking module.", "That adds an extra 6 ft the layout does not need."],
  steps: ["Stall + aisle + stall = 18 + 24 + 18", "= <b>60 ft</b> clear span"], explain: "Long-span parking framing places columns at the ends of each module, which frees the stalls and makes the layout efficient and flexible.", ref: "Parking structure planning",
  verify: CALC("18 + 24 + 18 = 60; 18 + 24 = 42; 24 × 2 = 48.") },
{ id: "q-ppd-f02", obj: "ppd-4.1", lesson: "ppd-integration", fmt: "Scenario", diff: 2,
  q: "A two-story community center sits on a site whose grade drops about 12 ft across the footprint. How should the building configuration respond?",
  opts: ["Level the whole site with retaining walls and fill", "Step the floors with the slope, with an entry at each level", "Raise the building on columns above the high side", "Build at the low side and fill under the floor slab"], ans: 1,
  why: ["Heavy earthwork and tall walls add cost and drainage problems.", "Correct. Stepping the building uses the grade, giving direct, at-grade access to both floors.", "This leaves a tall, exposed underside and long ramps or stairs.", "Deep fill under a slab risks settlement and needs costly compaction."],
  explain: "Fit the building to the land: a sloping site can give two ground floors, reduce earthwork and simplify accessible entries.", ref: "Site and building integration",
  verify: INT("Site-responsive configuration principle.") },
{ id: "q-ppd-f03", obj: "ppd-4.2", lesson: "ppd-integration", fmt: "Multiple choice", diff: 2,
  q: "The owner wants no elevator machine room or rooftop overrun penthouse in a five-story office. Which elevator type best meets this?",
  opts: ["Hydraulic elevator", "Machine-room-less traction elevator", "Geared traction elevator", "Holeless hydraulic elevator system"], ans: 1,
  why: ["Hydraulic units need a machine room near the pit and suit low rises.", "Correct. The machine sits in the hoistway, so no separate machine room is needed.", "Conventional geared traction uses a machine room above or beside the hoistway.", "Holeless hydraulics serve only two or three stops."],
  explain: "The elevator type changes the core, the roof and the budget, so it is chosen in schematic design.", ref: "Vertical transportation",
  verify: INT("Elevator system characteristics.") },
{ id: "q-ppd-f04", obj: "ppd-4.2", lesson: "ppd-integration", fmt: "Scenario", diff: 3,
  q: "A restaurant with a commercial cooking hood will occupy the ground floor under four floors of apartments. What must the schematic design provide?",
  opts: ["A grease duct that exits through the ground-floor rear wall", "A rated shaft for the grease duct continuous up to the roof", "A recirculating hood, so that no duct is needed at all", "A grease duct in the apartment ceiling spaces, sprinklered"], ans: 1,
  why: ["Discharge at a low wall beside the homes above is usually not acceptable and must meet separation rules.", "Correct. The grease duct needs its own rated enclosure stacked through every floor, which takes space in each apartment plan.", "Recirculating hoods suit only some appliances and cannot be assumed.", "Grease ducts may not run through concealed spaces of other occupancies without a rated enclosure."],
  explain: "Plan the shaft early: it fixes a location on every floor above. Mechanical code requirements for grease ducts are from professional knowledge here.", ref: "IMC §506 (grease ducts); IBC §713 (shafts)",
  verify: INT("Grease-duct enclosure from professional knowledge of the IMC and IBC; neither code was on hand.") },
{ id: "q-ppd-f05", obj: "ppd-4.2", lesson: "ppd-integration", fmt: "Multiple choice", diff: 2,
  q: "Where should the diesel emergency generator for a clinic be placed on the site?",
  opts: ["Beside the main outdoor-air intake, for a short fuel run", "Away from and downwind of air intakes, with truck access for fuel", "In the basement mechanical room with no exhaust provisions", "Next to the main entrance, where staff can monitor it"], ans: 1,
  why: ["Exhaust drawn into the intake would contaminate the building air.", "Correct. Separate it from intakes and openings, and allow access for refueling and service.", "Generators need combustion air, exhaust and often fuel separation.", "Noise and exhaust do not belong at the entrance."],
  explain: "Equipment placement is a planning decision: noise, exhaust, access and screening all affect the site plan.", ref: "Building systems integration",
  verify: INT("Equipment siting principle.") },
{ id: "q-ppd-f06", obj: "ppd-4.3", lesson: "ppd-integration", fmt: "Scenario", diff: 2,
  q: "In a hospital program, which pair of departments most needs to be adjacent?",
  opts: ["Emergency department and diagnostic imaging", "Emergency department and administrative offices", "Diagnostic imaging and the main cafeteria", "Main lobby and central sterile processing"], ans: 0,
  why: ["Correct. Trauma patients need CT and X-ray within minutes, so imaging sits beside or within the ED.", "Administration has no time-critical link to the ED.", "The cafeteria has no clinical relationship with imaging.", "Sterile processing belongs near surgery, away from public areas."],
  explain: "Adjacency priorities come from the program: time-critical clinical links come first.", ref: "Programming and adjacency",
  verify: INT("Healthcare planning adjacency principle.") },
{ id: "q-ppd-f07", obj: "ppd-4.3", lesson: "ppd-integration", fmt: "Scenario", diff: 2,
  q: "An elementary school program requires that every visitor be screened before entering the building. Which entry arrangement meets this best?",
  opts: ["Several unlocked entries, each with a visitor sign-in sheet", "One secured vestibule leading into the main office", "A main entrance with a reception desk deep in the corridor", "Entries locked during the day with a doorbell at each door"], ans: 1,
  why: ["Multiple open entries cannot be supervised.", "Correct. Visitors enter a vestibule and must pass through the office before reaching the school.", "Visitors would already be inside before anyone sees them.", "Several doorbells spread supervision across the building."],
  explain: "Security requirements in a program shape the plan: one controlled point of entry with direct sight lines from the office.", ref: "School planning",
  verify: INT("School security planning principle.") },
{ id: "q-ppd-f08", obj: "ppd-4.4", lesson: "ppd-integration", fmt: "Multiple choice", diff: 2,
  q: "A downtown site is in a dense urban heat island. Which design response most reduces the building's contribution to local heat?",
  opts: ["Dark roofing and a large paved plaza", "A vegetated or high-reflectance roof and shaded paving", "Larger cooling equipment sized for the hotter air", "More west glazing to brighten the street"], ans: 1,
  why: ["Dark surfaces absorb sun and raise surface temperatures.", "Correct. Reflective or planted surfaces and shade keep surfaces cooler.", "Bigger equipment treats the symptom and rejects more heat.", "West glass adds cooling load and glare."],
  explain: "Surfaces that reflect or evaporate heat reduce both the heat island and the building's own cooling load.", ref: "Site design and sustainability",
  verify: INT("Heat island mitigation principle.") },
{ id: "q-ppd-f09", obj: "ppd-4.4", lesson: "ppd-integration", fmt: "Scenario", diff: 3,
  q: "The geotechnical report shows dense clay and groundwater 3 ft below grade. The town requires that runoff from the new site be controlled. Which strategy fits?",
  opts: ["Infiltration trenches under the parking area", "Slow-release detention, such as a pond or green roof", "Dry wells at each roof downspout", "Porous paving that drains into the clay below"], ans: 1,
  why: ["Water cannot soak into dense clay over a high water table.", "Correct. Detention stores runoff and releases it at a controlled rate without relying on infiltration.", "Dry wells also depend on infiltration.", "Porous paving needs a draining subgrade or an underdrain to a detention system."],
  explain: "Soil and groundwater decide which stormwater strategies can work; read the geotechnical report before choosing.", ref: "Stormwater management",
  verify: INT("Stormwater strategy selection from soil conditions.") },
{ id: "q-ppd-f10", obj: "ppd-3.2", lesson: "ppd-systems", fmt: "Multiple choice", diff: 2,
  q: "A one-story warehouse will be about 600 ft long. What should the structural design provide for temperature movement?",
  opts: ["Nothing; steel frames absorb the movement", "Expansion joints that divide the structure into segments", "Heavier columns at each end of the building", "A thicker slab on grade along the full length"], ans: 1,
  why: ["Long frames build up large thermal movement and cracking.", "Correct. Joints separate the structure so each segment can move independently.", "Stiffer ends restrain movement and attract more force.", "Slab thickness does not address frame movement."],
  explain: "Joint spacing depends on the system and climate; plan joints with the roof, walls and finishes.", ref: "Structural systems",
  verify: INT("Expansion joint principle; spacing varies with system and climate.") },
];
ARE.Q = ARE.Q || [];
Q.forEach(q => { if (ARE.Q.find(x => x.id === q.id)) return; q.div = "ppd"; q.type = "mc"; q.hist = H; ARE.Q.push(q); });
ARE.QLEVEL = ARE.QLEVEL || {};
Q.forEach(q => { ARE.QLEVEL[q.id] = q.fmt === "Calculation" ? "analyze" : (q.diff >= 3 ? "judge" : "apply"); });
})();
