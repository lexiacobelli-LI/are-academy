/* ============================================================
   PDD analysis- and judgement-level questions, batch 1 (Claude, 2026-12-12).
   Fourteen stand-alone items for the PDD objectives that had no analysis-level item or fewer than
   8 stand-alone items (2.2, 2.4, 3.3). Each item links to the lesson section that teaches it, so a
   wrong answer leads back to instruction. Numbers recomputed before writing.
   Sources: A201–2017 §1.2.1, §1.2.2 and 2010 ADA Standards §604.5.1, 604.5.2 (read 2026-12-12).
   ============================================================ */
(function () {
const D = "2026-12-12", BY = "Claude (AI), item authoring review";
const CALC = (n) => ({ s: "calc-checked", by: BY, d: D, note: "Key reviewed; arithmetic recomputed: " + n });
const INT = (n) => ({ s: "internal", by: BY, d: D, note: n });
const SRCD = (src, loc, n) => ({ s: "source", src, loc, note: "Key checked against the document text. " + n, by: BY, d: D });
const H = [{ d: D, n: "Authored (analysis-level coverage batch)" }];
const Q = [
{ id: "q-pdd-a01", obj: "pdd-1.1", lesson: "pdd-sizing", type: "ms", pick: 2, diff: 3, fmt: "Check all that apply",
  q: "To reduce floor-to-floor height, the owner asks whether the office floors could change from steel joists and deck to a cast-in-place concrete flat plate on the same 30 ft × 25 ft grid. Which two consequences should the architect raise? Select two.",
  opts: ["A flat soffit makes ducts and sprinklers easier to route, which can save ceiling depth", "The heavier floor raises column and foundation loads", "A flat plate spans 30 ft more efficiently than steel joists, with no added depth", "The ceiling zone is no longer needed", "The floor becomes lighter, so foundations can shrink"], ans: [0, 1],
  why: ["Correct. No joist webs or beam drops to work around.", "Correct. Concrete floors weigh much more than steel joist and deck floors.", "Flat plates are efficient at shorter spans (about 15–25 ft); 30 ft usually needs a thicker slab, drop panels or post-tensioning.", "Services and lights still need a zone unless left exposed.", "The opposite: concrete adds dead load."],
  explain: "Every structural change has system-wide effects: depth, weight, services routing and foundations. Ask the structural engineer early.", ref: "Systems integration; preliminary span ranges (teaching values)", verify: INT("Comparison of structural systems from the lesson’s span-depth table; general engineering knowledge.") },
{ id: "q-pdd-a02", obj: "pdd-1.4", lesson: "pdd-sizing", type: "mc", diff: 3, fmt: "Calculation",
  q: "An open office (1,200 sf) was laid out for 20 fixtures of 5,000 lumens to give 40 footcandles with a coefficient of utilization of 0.6 and light loss factor 0.8. The interior designer then selects dark walls and ceiling, lowering the coefficient of utilization to 0.45. How many fixtures are now needed for the same light level?",
  opts: ["15", "20", "26", "27"], ans: 3,
  why: ["Fewer fixtures would give less light; lower CU needs more.", "The original count ignores the change in finishes.", "26.7 must be rounded up; 26 fixtures would fall short of 40 footcandles.", "Correct. N = 40 × 1,200 ÷ (5,000 × 0.45 × 0.8) = 48,000 ÷ 1,800 = 26.7 → 27."],
  steps: ["E × A = 40 × 1,200 = 48,000", "Lumens per fixture delivered = 5,000 × 0.45 × 0.8 = 1,800", "N = 48,000 ÷ 1,800 = 26.7 → <b>27</b>"],
  explain: "Finish choices change lighting loads: coordinate interior selections with the electrical engineer.", ref: "Lumen method", verify: CALC("40 × 1200 ÷ (5000 × 0.45 × 0.8) = 26.67 → 27.") },
{ id: "q-pdd-a03", obj: "pdd-2.1", lesson: "pdd-docs", type: "mc", diff: 3, fmt: "Scenario",
  q: "A 1-hour wall must run from the floor to the underside of the roof deck, sealed at the top with a listed head-of-wall joint. Where should this be documented so it is built and coordinated?",
  opts: ["Only in the gypsum board specification section", "On the wall-type schedule and in wall sections or details at the head, keyed to the specification sections for the board and the joint system", "In a general note on the cover sheet", "In the RFI log during construction"], ans: 1,
  why: ["Specifications state quality and installation; they cannot show where the wall goes or how its head is built.", "Correct. Drawings show extent and the connection; the specifications govern products and installation.", "General notes are easily missed and cannot show the condition.", "An RFI log records questions; it is not where requirements are documented."],
  explain: "Show location, extent and the connection on drawings; keep products and installation in the specifications.", ref: "Drawings vs specifications", verify: INT("Documentation practice; consistent with the lesson’s drawings/specifications table.") },
{ id: "q-pdd-a04", obj: "pdd-2.2", lesson: "pdd-docs", type: "mc", diff: 2, fmt: "Calculation",
  q: "A new walk runs from an entrance at elevation 100.00 to a sidewalk at 98.80, a horizontal distance of 30 ft. What is its running slope, and how should it be documented?",
  opts: ["4.0%; document spot elevations at both ends and the slope with an arrow", "4.0%; it is a ramp and needs handrails", "1.2%; it is nearly level", "8.3%; it is at the steepest allowed ramp slope"], ans: 0,
  why: ["Correct. 1.20 ft ÷ 30 ft = 4.0%, flatter than 1:20 (5%), so it is a walk, not a ramp.", "Slopes no steeper than 1:20 are not ramps.", "1.2 is the change in elevation in feet, not the slope.", "8.3% is 1:12; this walk is much flatter."],
  steps: ["Rise = 100.00 − 98.80 = 1.20 ft", "Slope = 1.20 ÷ 30 = <b>4.0%</b>"],
  explain: "Grading plans show the spot elevations that define a slope and the slope itself; the contractor builds to them and the official checks them.", ref: "Grading documentation; walk/ramp threshold 1:20", verify: CALC("1.20 ÷ 30 = 0.040.") },
{ id: "q-pdd-a05", obj: "pdd-2.2", lesson: "pdd-docs", type: "mc", diff: 3, fmt: "Scenario",
  q: "The building’s sanitary line leaves the foundation at invert 96.20 and must run 120 ft to an existing manhole whose invert is 94.50. The plumbing engineer requires a minimum slope of 2%. What should the architect do?",
  opts: ["Nothing; gravity flow works whenever the manhole is lower", "Show the line at 1.4% on the utility plan", "Coordinate with the civil and plumbing engineers: at 2% the line needs a manhole invert of 93.80 or lower, so the connection, the building invert or a pumped system must change", "Lower the manhole invert on the drawings to 93.80"], ans: 2,
  why: ["A line must also meet its minimum slope.", "1.4% is below the engineer’s 2% minimum.", "Correct. Available slope = (96.20 − 94.50) ÷ 120 = 1.4%; at 2% the drop is 2.40 ft, needing 93.80.", "An existing public manhole cannot simply be redrawn; changing it needs the utility’s approval."],
  steps: ["Available fall = 96.20 − 94.50 = 1.70 ft", "Available slope = 1.70 ÷ 120 = 1.4% < 2%", "Required manhole invert at 2% = 96.20 − 2.40 = 93.80"],
  explain: "Check utility connections against existing inverts early; a failed gravity connection changes foundations or adds a pump.", ref: "Utility plan, inverts", verify: CALC("(96.20 − 94.50) ÷ 120 = 1.417%; 96.20 − 0.02 × 120 = 93.80.") },
{ id: "q-pdd-a06", obj: "pdd-2.4", lesson: "pdd-specs", type: "mc", diff: 3, fmt: "Scenario",
  q: "On the last project, many RFIs came from drawing notes that named products and thicknesses different from the specifications. Which standard practice best prevents this on the next set?",
  opts: ["Repeat every product requirement on both the drawings and the specifications", "Use generic names on drawings keyed to specification section numbers, and keep product and installation requirements only in the specifications", "Delete the specifications and put everything on the drawings", "Let the contractor decide which document governs"], ans: 1,
  why: ["Repeating a requirement invites the two to drift apart.", "Correct. Say it once in the right place; keynotes point each note to its governing section.", "Drawings cannot carry quality and installation requirements well, and the conditions of the contract expect a project manual.", "The architect interprets the documents; leaving it to the contractor creates disputes."],
  explain: "Coordination standards (keynoting, consistent terms, one requirement in one place) cut conflicts at the source.", ref: "Coordinating specifications with drawings", verify: INT("Coordination practice taught in the lesson.") },
{ id: "q-pdd-a07", obj: "pdd-2.4", lesson: "pdd-docs", type: "mc", diff: 2, fmt: "Multiple choice",
  q: "A set is organized by the US National CAD Standard sheet identification (discipline, sheet type, sequence). Sheet A-501 holds details. Where should the architectural door schedule appear?",
  opts: ["A-101", "A-301", "A-601", "S-501"], ans: 2,
  why: ["Sheet type 1 is plans.", "Sheet type 3 is sections.", "Correct. Sheet type 6 is schedules and diagrams.", "S is the structural discipline."],
  explain: "Sheet identification lets everyone find information predictably: discipline letter, sheet-type digit, then sequence.", ref: "US National CAD Standard, Uniform Drawing System sheet types", verify: INT("UDS sheet types (0 general, 1 plans, 2 elevations, 3 sections, 4 large-scale views, 5 details, 6 schedules and diagrams) from professional knowledge; standard not on hand.") },
{ id: "q-pdd-a08", obj: "pdd-3.1", lesson: "pdd-specs", type: "mc", diff: 3, fmt: "Scenario",
  q: "Late in documentation the owner decides to require liquidated damages for late completion. Where in the construction documents does this belong?",
  opts: ["In each technical section’s Part 1", "In Division 01, Section 01 77 00 Closeout Procedures", "In the agreement or the conditions of the contract (procurement and contracting requirements, Division 00)", "As a note on the cover sheet"], ans: 2,
  why: ["Technical sections cover products and installation, not commercial terms.", "Division 01 covers procedures; damages for delay are a contract term.", "Correct. Liquidated damages are a commercial term of the contract between owner and contractor.", "Drawing notes are not the place for contract terms."],
  explain: "Know which part of the project manual each kind of requirement belongs to: commercial terms in Division 00, procedures in Division 01, the work in the technical divisions.", ref: "Project manual organization", verify: INT("Placement of contract terms; the owner–contractor agreement form carries the liquidated damages amount (A101 not on hand).") },
{ id: "q-pdd-a09", obj: "pdd-3.2", lesson: "pdd-specs", type: "mc", diff: 3, fmt: "Scenario",
  q: "A public school district requires new door locks to fit its existing master-key system, which only one manufacturer’s cylinders can join. How should the cylinders be specified?",
  opts: ["A performance specification so that any manufacturer can bid", "A proprietary specification naming that manufacturer’s cylinders, with the owner’s written justification for a single source, as the district’s procurement rules require", "“Or equal”, letting the contractor choose", "Leave cylinders out and let the district buy them later without telling bidders"], ans: 1,
  why: ["Other manufacturers cannot join the existing keying system, so performance language would invite non-compliant bids.", "Correct. Matching existing systems is the classic justified use of a closed proprietary specification; public owners usually need a documented sole-source justification.", "No other product is equal for this purpose.", "Owner-furnished items must still be identified so bidders know what to exclude and coordinate."],
  explain: "Choose the method that controls the real risk. Here compatibility is the risk, so name the product and document why.", ref: "Specification methods", verify: INT("Specification method choice; public procurement rules vary by jurisdiction.") },
{ id: "q-pdd-a10", obj: "pdd-3.3", lesson: "pdd-specs", type: "mc", diff: 3, fmt: "Scenario",
  q: "An electrical subcontractor refuses to install fire alarm wiring because it is specified in Division 28 rather than Division 26, and its subcontract covers “Division 26 work.” How do the contract documents treat this?",
  opts: ["The owner must hire a separate fire alarm contractor", "The architect must move the section into Division 26 by change order", "How the specifications are organized does not control how the contractor divides the work among subcontractors; the contractor must provide the work", "The work is deleted from the contract"], ans: 2,
  why: ["The work is in the contractor’s scope regardless of how it buys it.", "No change is needed; the work is already required.", "Correct. A201–2017 §1.2.2.", "Nothing was deleted; the documents require it."],
  explain: "Divisions organize information, not trade contracts. Assigning work to subcontractors is the contractor’s job.", ref: "AIA A201–2017 §1.2.2", verify: SRCD("AIA A201–2017", "A201 §1.2.2", "Organization of the specifications does not control the division of work among subcontractors.") },
{ id: "q-pdd-a11", obj: "pdd-3.3", lesson: "pdd-specs", type: "mc", diff: 3, fmt: "Scenario",
  q: "Bid Alternate 2 (deduct the entrance canopy) is described in Section 01 23 00, but the drawings show the canopy with no reference to the alternate. What is the coordination problem, and the fix?",
  opts: ["None; Division 01 alone defines alternates", "Bidders may price the canopy inconsistently; note the alternate on the affected drawings and reference Section 01 23 00", "Delete the canopy from the drawings", "Move the alternate description to the canopy’s technical section"], ans: 1,
  why: ["Alternates must be identifiable where the work is shown, or bidders cannot see what the deduction covers.", "Correct. Drawings show the extent of the alternate; Division 01 states how it is priced and accepted.", "The canopy is still in the base bid; deleting it changes the design.", "Alternates are administered in Division 01, not in technical sections."],
  explain: "Every alternate needs both: the procedure in Division 01 and its extent marked on the drawings.", ref: "Coordinating specifications with drawings", verify: INT("Documentation coordination practice.") },
{ id: "q-pdd-a12", obj: "pdd-4.2", lesson: "pdd-docs", type: "ms", pick: 2, diff: 3, fmt: "Check all that apply",
  q: "A toilet room elevation shows: a side-wall grab bar 36 in long, starting 12 in from the rear wall; a rear-wall grab bar 36 in long with 24 in toward the open side; both bars at 34 in to the top of the gripping surface; water closet centerline 17 in from the side wall. Which two items fail the 2010 ADA Standards? Select two.",
  opts: ["Side-wall grab bar length", "Side-wall grab bar does not reach 54 in from the rear wall", "Rear-wall grab bar", "Grab bar height", "Water closet centerline"], ans: [0, 1],
  why: ["Correct. The side bar must be 42 in minimum (§604.5.1).", "Correct. Starting at 12 in, a 36 in bar ends 48 in from the rear wall; it must extend at least 54 in (§604.5.1).", "36 in with 24 in to the open side meets §604.5.2.", "34 in is within 33–36 in (§609.4).", "17 in is within 16–18 in (§604.2)."],
  steps: ["Side bar end = 12 + 36 = 48 in from the rear wall < 54 in"],
  explain: "Check each dimension against the requirement; two failures can come from one short bar.", ref: "2010 ADA Standards §604.2, 604.5.1, 604.5.2, 609.4", verify: SRCD("2010 ADA Standards for Accessible Design", "ADA §604.5.1, 604.5.2", "Side bar 42 in min., 12 in max. from rear wall, extends 54 in min.; rear bar 36 in min. with 24 in toward the transfer side.") },
{ id: "q-pdd-a13", obj: "pdd-5.1", lesson: "pdd-docs", type: "mc", diff: 3, fmt: "Calculation",
  q: "A cost consultant escalated a $9,066,816 estimate (before escalation) by one year at 4% to the start of construction. Construction starts in 12 months and lasts 18 months. If escalation should run to the midpoint of construction, by how much is the estimate understated?",
  opts: ["About $0", "About $181,000", "About $281,000", "About $363,000"], ans: 2,
  why: ["Escalation to the start understates cost spent later.", "This adds only six months of simple escalation (9,066,816 × 0.04 × 0.5); the midpoint is nine months after the start.", "Correct. Midpoint = 12 + 9 = 21 months; 1.04^1.75 = 1.0710 vs 1.04 used: 9,066,816 × (1.0710 − 1.04) ≈ $281,000.", "This escalates a full extra year."],
  steps: ["Midpoint = 12 + 18 ÷ 2 = 21 months = 1.75 years", "Factor = 1.04^1.75 = 1.0710", "Understatement = 9,066,816 × (1.0710 − 1.0400) ≈ <b>$281,000</b>"],
  explain: "Carry escalation to when the money is spent, roughly the midpoint of construction.", ref: "Estimate review", verify: CALC("9,066,816 × (1.04^1.75 − 1.04) = 281,493.") },
{ id: "q-pdd-a14", obj: "pdd-5.1", lesson: "pdd-docs", type: "mc", diff: 3, fmt: "Scenario",
  q: "The CD estimate comes in 6% under budget. Reviewing it, the architect finds that the site work on the civil drawings (paving, utilities, storm detention) is not in it. What should the architect conclude and do?",
  opts: ["The project is under budget; proceed to bidding", "The estimate is incomplete: have the cost consultant add the site work before comparing with the budget, and tell the owner", "Delete the site work to stay under budget", "Add 6% contingency and proceed"], ans: 1,
  why: ["An estimate that omits shown scope is not evidence of being under budget.", "Correct. Check scope completeness before conclusions; site work often runs 10–20% of a building budget.", "The site work is required for the project to function and be permitted.", "Contingency does not replace missing scope."],
  explain: "Review quantities and scope against the current drawings first; a low number is only good news if it is complete.", ref: "Estimate review checklist", verify: INT("Estimate review practice; the site-work share is a general range, not a rule.") }
];
ARE.Q = ARE.Q || [];
Q.forEach(q => { if (ARE.Q.find(x => x.id === q.id)) return; q.div = "pdd"; q.hist = H; ARE.Q.push(q); });
ARE.QLEVEL = ARE.QLEVEL || {};
Q.forEach(q => { ARE.QLEVEL[q.id] = /Scenario|Check all/.test(q.fmt) ? "judge" : "analyze"; });
ARE.QSIB = ARE.QSIB || []; ARE.QSIB.push(["q-pdd-a13", "q-pdd-a14"]);
})();
