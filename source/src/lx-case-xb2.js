/* ============================================================
   Exam-format case studies, batch 2 (Claude, 2026-12-12, mastery sprint): four short cases in NCARB's
   current format (one or two resources, independent items), for the divisions with the fewest
   exam-format case items: PDD (10 before this batch) and PPD. Everything is fictional and original.
   Code text in exhibits is the fictional jurisdiction's adopted text, given so students answer from
   the exhibit; nothing here asserts what the IBC says. The wall-section/specification mismatch in
   case-xb-river is intentional and is what its first item tests.
   Arithmetic (recomputed before writing): R-12.6 vs R-8.4; 22.5 in clear; 40 × 15 = 600 sq in,
   18 in with wrap; $108,000 premium; 42.1 MMBtu/yr; weighted 4.2 vs 3.4.
   ============================================================ */
(function () {
const D = "2026-12-12", BY = "Claude (AI), case authoring review";
const CALC = (n) => ({ s: "calc-checked", by: BY, d: D, note: "Key reviewed; arithmetic recomputed from the exhibits: " + n });
const INT = (n) => ({ s: "internal", by: BY, d: D, note: n });
const SRCD = (src, loc, n) => ({ s: "source", src, loc, note: "Key checked against the document text. " + n, by: BY, d: D });
const H = [{ d: D, n: "Authored as an exam-format case (one or two resources)" }];
const T = (rows, head) => `<table class="tbl">${head ? `<thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead>` : ""}<tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const mc = (o) => Object.assign({ type: "mc", fmt: "Case study", hist: H }, o);
const C = [];

/* ---------- PDD: wall section vs specification ---------- */
C.push({ id: "case-xb-river", title: "Riverside Branch Library — Wall Section and Specifications", divs: ["pdd"], level: 2,
  brief: "The construction documents for a one-story library are at 95%. You are doing the final coordination check between the typical wall section and the specifications.",
  meta: { type: "Public library, one story, steel stud and brick veneer", location: "Fictional city, cold climate", phase: "Construction documents (95%)", owner: "City library board (fictional)" },
  resources: [
    { id: "EX-01", name: "Typical wall section W1, notes (sheet A-501)", html: T([["1", "Brick veneer, 3-5/8 in, with ties to studs"], ["2", "Air space, 2 in"], ["3", "Continuous insulation: mineral wool board, <b>2 in</b> — see 07 21 00"], ["4", "Fluid-applied air and water-resistive barrier on 5/8 in exterior gypsum sheathing"], ["5", "6 in steel studs at 16 in on center, no cavity insulation"], ["6", "5/8 in gypsum board, painted"], ["Window head", "Steel lintel; through-wall flashing — see 07 62 00; flashing ends cut flush with the opening"]], ["Mark", "Note"]) },
    { id: "EX-02", name: "Specification excerpts", html: `<p><b>Section 07 21 00 Thermal Insulation, 2.1.A:</b> Exterior continuous insulation: mineral wool board, <b>3 in</b> thick, thermal resistance R-4.2 per inch, mechanically fastened through the air barrier with sealed fasteners.</p><p><b>Section 07 62 00 Sheet Metal Flashing, 3.2.C:</b> Through-wall flashing at heads and sills: extend 1/4 in beyond the face of the veneer and form a drip; at each end, turn up 1 in to form an <b>end dam</b>; lap joints 4 in and seal.</p>` }],
  questions: [
    mc({ id: "cs-xbr-1", obj: "pdd-3.3", diff: 2, lvl: 3, ex: ["EX-01", "EX-02"], q: "The wall section shows 2 in of continuous insulation; Section 07 21 00 requires 3 in. What should the architect do before the documents are issued for bidding?",
      opts: ["Nothing; the specifications govern over the drawings", "Correct one document so both state the same thickness", "Let bidders price the thinner option and decide after award", "Add a note that the contractor must resolve conflicts"], ans: 1,
      why: ["Precedence rules settle conflicts that slip through; they are not a substitute for fixing a known conflict.", "Correct. The documents are complementary; a known conflict is corrected (in the set, or by addendum once bidding starts) so all bidders price the same wall.", "Bids would no longer be comparable, and the energy design would be uncertain.", "Coordinating the documents is the architect's job."],
      explain: "Coordination catches conflicts before they reach bidders; precedence clauses are the fallback, not the method.", verify: INT("Coordination practice; A201–2017 §1.2.1 (documents complementary) read earlier in the sprint.") }),
    mc({ id: "cs-xbr-2", obj: "pdd-1.5", diff: 1, lvl: 2, ex: ["EX-02"], q: "What thermal resistance does the specified continuous insulation provide?",
      opts: ["R-4.2", "R-8.4", "R-12.6", "R-25.2"], ans: 2,
      why: ["That is the value per inch.", "That is the 2 in shown on the drawing.", "Correct. 3 in × R-4.2 per inch = R-12.6.", "This doubles the thickness to 6 in."],
      steps: ["3 × 4.2 = <b>R-12.6</b>"], explain: "With no cavity insulation, the continuous layer carries the wall's thermal performance, so the thickness matters.", verify: CALC("3 × 4.2 = 12.6; 2 × 4.2 = 8.4.") }),
    mc({ id: "cs-xbr-3", obj: "pdd-2.3", diff: 2, lvl: 3, ex: ["EX-01", "EX-02"], q: "Which correction does the window head detail need?",
      opts: ["Delete the flashing; the air barrier stops water", "Show end dams at the flashing ends, as 07 62 00 requires", "Stop the flashing behind the veneer face", "Add sealant across the weep openings"], ans: 1,
      why: ["The barrier sheds water to the flashing, which must carry it out.", "Correct. Flashing cut flush lets water run off its ends into the wall; end dams turn it up so water drains out through the weeps.", "The spec extends it 1/4 in beyond the face with a drip.", "Sealing weeps traps water in the cavity."],
      explain: "Water control depends on transitions and ends; draw them as the specification describes.", verify: INT("Masonry flashing practice; requirement stated in the exhibit.") })]
});

/* ---------- PDD: corridor ceiling coordination ---------- */
C.push({ id: "case-xb-elm", title: "Elm Street Clinic — Corridor Ceiling Coordination", divs: ["pdd"], level: 2,
  brief: "In a two-story clinic, the main supply duct must cross the corridor under the steel beams. The program requires a 9 ft 0 in ceiling in the corridor.",
  meta: { type: "Outpatient clinic, steel frame", location: "Fictional city", phase: "Design development coordination", owner: "Health system (fictional)" },
  resources: [
    { id: "EX-01", name: "Corridor section data", html: T([["Floor-to-floor height", "13 ft 0 in (156 in)"], ["Slab: metal deck and concrete topping", "5.5 in total"], ["Steel beams crossing the corridor", "18 in deep, below the deck"], ["Required ceiling height", "9 ft 0 in (108 in)"], ["Ceiling assembly (grid and tile)", "2 in"]], ["Item", "Dimension"]) },
    { id: "EX-02", name: "Mechanical engineer's note", html: `<p>Main supply duct as designed: <b>30 in wide × 20 in deep</b> (600 sq in), with 1.5 in external insulation on all sides. It runs perpendicular to the beams, so it must pass below them. The airflow and velocity require at least the same cross-sectional area.</p>` }],
  questions: [
    mc({ id: "cs-xbk-1", obj: "pdd-1.6", diff: 2, lvl: 3, ex: ["EX-01"], q: "How much vertical space is there between the top of the ceiling and the bottom of the beams?",
      opts: ["20.5 in", "22.5 in", "28.0 in", "46.0 in"], ans: 1,
      why: ["This subtracts the ceiling assembly twice.", "Correct. 156 − 5.5 − 18 − 108 − 2 = 22.5 in.", "This ignores the 5.5 in slab (156 − 18 − 108 − 2).", "This ignores the beams."],
      steps: ["Structure depth = 5.5 + 18 = 23.5 in", "Space = 156 − 23.5 − 108 − 2 = <b>22.5 in</b>"], explain: "Section arithmetic shows early whether systems fit or the floor-to-floor must change.", verify: CALC("156 − 23.5 − 110 = 22.5; − 2 more = 20.5; 156 − 18 − 110 = 28; 156 − 108 − 2 = 46.") }),
    mc({ id: "cs-xbk-2", obj: "pdd-1.2", diff: 3, lvl: 3, ex: ["EX-01", "EX-02"], q: "Which duct size keeps the same 600 sq in area and fits below the beams with its insulation?",
      opts: ["30 in × 20 in", "40 in × 15 in", "36 in × 18 in", "24 in × 25 in"], ans: 1,
      why: ["20 + 3 = 23 in of depth, more than the 22.5 in available.", "Correct. 40 × 15 = 600 sq in; 15 + 3 = 18 in, which fits in 22.5 in.", "This fits (21 in) but is 648 sq in, not the stated 600.", "25 + 3 = 28 in; it is deeper still."],
      steps: ["Depth with insulation = duct depth + 2 × 1.5 in", "40 × 15 = 600 sq in; 15 + 3 = <b>18 in ≤ 22.5 in</b>"], explain: "A flatter duct of equal area often resolves a crossing; the engineer confirms pressure loss and aspect ratio.", verify: CALC("40 × 15 = 600; 15 + 3 = 18; 30 × 20 = 600, 23 in; 36 × 18 = 648; 24 × 25 = 600, 28 in.") }),
    mc({ id: "cs-xbk-3", obj: "pdd-2.1", diff: 2, lvl: 2, ex: ["EX-01"], q: "Once resolved, where should this condition be documented so all trades build it the same way?",
      opts: ["In a general note on the cover sheet listing clear heights", "On a coordinated corridor section with every system's zone", "Only on the mechanical plan, where the duct is drawn", "In the RFI log, as questions arise during construction"], ans: 1,
      why: ["A note cannot show the vertical relationships.", "Correct. A coordinated section shows each system's zone and dimension, which is what each trade needs.", "The structure and ceiling would not be shown.", "The conflict should be resolved in the documents, not during construction."],
      explain: "Congested conditions are documented in coordinated sections that every discipline references.", verify: INT("Documentation practice.") })]
});

/* ---------- PDD: corridor doors against a code excerpt ---------- */
C.push({ id: "case-xb-door", title: "Oak Hall Offices — Corridor Door Review", divs: ["pdd"], level: 2,
  brief: "You are reviewing the door schedule for a renovated office floor whose corridor walls are rated. The jurisdiction's adopted requirements for this building are excerpted below.",
  meta: { type: "Office renovation, Group B", location: "Fictional jurisdiction", phase: "Construction documents", owner: "Private owner (fictional)" },
  resources: [
    { id: "EX-01", name: "Adopted requirements excerpt (fictional jurisdiction)", html: `<ol><li>Corridor walls on this floor are 1-hour fire partitions.</li><li>Doors in 1-hour corridor walls shall have a fire protection rating of at least 20 minutes, shall be smoke- and draft-control assemblies, and shall be self-closing or automatic-closing.</li><li>Doors with a higher rating than required are permitted.</li></ol>` },
    { id: "EX-02", name: "Door schedule excerpt", html: T([["D11", "Office to corridor", "20 min, S label", "Closer", "Set 4"], ["D12", "Conference to corridor", "45 min, S label", "None (hinges and lever only)", "Set 2"], ["D14", "Office to corridor", "20 min, S label", "Closer", "Set 4"], ["D15", "Workroom to corridor", "Not rated", "Closer", "Set 5"]], ["Door", "Location", "Rating", "Closing device", "Hardware set"]) }],
  questions: [
    { id: "cs-xbd-1", type: "ms", pick: 2, fmt: "Case study", hist: H, obj: "pdd-4.1", diff: 2, lvl: 3, ex: ["EX-01", "EX-02"], q: "Which two doors do not comply with the adopted requirements? Select two.",
      opts: ["D11", "D12", "D14", "D15"], ans: [1, 3],
      why: ["Rated 20 minutes, labelled for smoke, with a closer: compliant.", "Correct. Its 45-minute rating is permitted, but it has no closing device.", "Same as D11: compliant.", "Correct. It is not rated, and corridor doors need at least 20 minutes."],
      explain: "Check every requirement for each door: rating, smoke and draft label, and closing.", verify: INT("Answer follows from the fictional exhibit; no real code text asserted.") },
    mc({ id: "cs-xbd-2", obj: "pdd-4.2", diff: 2, lvl: 3, ex: ["EX-01", "EX-02"], q: "The owner wants D12 to stay open during meetings without a closer. Which approach meets the requirements?",
      opts: ["Remove the label so the door is no longer a rated door", "A hold-open that releases on smoke detection (automatic-closing)", "Prop the door open with a wedge during meetings", "Keep the door as scheduled, with no closing device"], ans: 1,
      why: ["The corridor wall still requires a rated door.", "Correct. Automatic-closing means it is held open but closes on detection, which the excerpt allows.", "A wedge defeats the closing requirement.", "The excerpt requires self- or automatic-closing."],
      explain: "Hold-open devices tied to detection reconcile owner use with closing requirements.", verify: INT("Answer follows from the fictional exhibit.") }),
    mc({ id: "cs-xbd-3", obj: "pdd-2.1", diff: 1, lvl: 2, ex: ["EX-02"], q: "Where are the corrections for D12 and D15 made in the documents?",
      opts: ["In the door schedule and the hardware sets", "Only in a general note on the door types", "On the reflected ceiling plan", "In the room finish schedule"], ans: 0,
      why: ["Correct. The schedule carries the rating and the hardware set carries the closer or hold-open.", "A note would conflict with the schedule.", "Ceiling plans do not cover doors.", "Finishes do not govern ratings or closing."],
      explain: "Fix requirements where they are scheduled, so the schedule and hardware sets agree.", verify: INT("Documentation practice.") })]
});

/* ---------- PPD: envelope options ---------- */
C.push({ id: "case-xb-maple", title: "Maple Middle School — Exterior Wall Options", divs: ["ppd"], level: 2,
  brief: "The district is choosing between two exterior wall systems for an 18,000 sf wall area. You are preparing the comparison the board will see.",
  meta: { type: "Middle school, two stories", location: "Fictional district, heating-dominated climate", phase: "Schematic design", owner: "School district (fictional)" },
  resources: [
    { id: "EX-01", name: "Wall options and energy data", html: T([["A: brick cavity wall", "0.060", "$58"], ["B: metal panel rainscreen", "0.045", "$64"]], ["Option", "U-factor (Btu/h·sf·°F)", "Installed cost per sf of wall"]) + `<p>Wall area: <b>18,000 sf</b>. Heating degree days: <b>6,500</b> (°F·day). Delivered heating cost: <b>$12 per million Btu</b> (fictional).</p>` },
    { id: "EX-02", name: "Board's evaluation criteria", html: T([["Durability", "40%", "5", "3"], ["First cost", "30%", "4", "3"], ["Energy", "20%", "3", "4"], ["Appearance", "10%", "4", "5"]], ["Criterion", "Weight", "Score A (1–5)", "Score B (1–5)"]) }],
  questions: [
    mc({ id: "cs-xbm-1", obj: "ppd-5.3", diff: 1, lvl: 2, ex: ["EX-01"], q: "How much more does option B cost to install?",
      opts: ["$6,000", "$108,000", "$1,044,000", "$1,152,000"], ans: 1,
      why: ["This is the difference per sf times 1,000.", "Correct. ($64 − $58) × 18,000 = $108,000.", "This is the total cost of option A.", "This is the total cost of option B."],
      steps: ["(64 − 58) × 18,000 = <b>$108,000</b>"], explain: "Compare alternatives on their difference, then weigh it against what the difference buys.", verify: CALC("6 × 18,000 = 108,000; 58 × 18,000 = 1,044,000; 64 × 18,000 = 1,152,000.") }),
    mc({ id: "cs-xbm-2", obj: "ppd-3.4", diff: 3, lvl: 3, ex: ["EX-01"], q: "About how much less heat per year is lost through option B's walls? (Annual loss = U × A × HDD × 24.)",
      opts: ["270 Btu per hour per °F", "6.5 million Btu", "42.1 million Btu", "126.4 million Btu"], ans: 2,
      why: ["That is the hourly difference per °F (0.015 × 18,000).", "This omits the 24 hours per day.", "Correct. 0.015 × 18,000 × 6,500 × 24 = 42,120,000 Btu ≈ 42.1 million Btu.", "That is option B's total annual loss, not the difference."],
      steps: ["ΔU = 0.060 − 0.045 = 0.015", "0.015 × 18,000 × 6,500 × 24 = <b>42.1 million Btu</b>"], explain: "Degree-day calculations show the size of an envelope saving; at $12 per million Btu this is about $505 a year.", verify: CALC("0.015 × 18,000 = 270; × 6,500 × 24 = 42,120,000; 0.045 × 18,000 × 6,500 × 24 = 126,360,000; 42.12 × 12 = 505.") }),
    mc({ id: "cs-xbm-3", obj: "ppd-5.1", diff: 2, lvl: 3, ex: ["EX-02"], q: "Using the board's weighted criteria, which option scores higher?",
      opts: ["A, 4.2 against 3.4", "B, 3.8 against 3.6", "A, 3.6 against 3.4", "They tie at 3.8"], ans: 0,
      why: ["Correct. A = 0.4 × 5 + 0.3 × 4 + 0.2 × 3 + 0.1 × 4 = 4.2; B = 0.4 × 3 + 0.3 × 3 + 0.2 × 4 + 0.1 × 5 = 3.4.", "These are not the weighted totals.", "A's total is 4.2.", "The weighted totals differ."],
      steps: ["A = 2.0 + 1.2 + 0.6 + 0.4 = <b>4.2</b>", "B = 1.2 + 0.9 + 0.8 + 0.5 = 3.4"], explain: "The board's weights decide; B's better energy and appearance do not outweigh durability and first cost here.", verify: CALC("2.0 + 1.2 + 0.6 + 0.4 = 4.2; 1.2 + 0.9 + 0.8 + 0.5 = 3.4.") })]
});

ARE.CASES = ARE.CASES || [];
C.forEach(c => { if (!ARE.CASES.find(x => x.id === c.id)) ARE.CASES.push(c); });
})();
