/* ============================================================
   PDD case study: Lakeshore Recreation Centre (case-rec), expanded 2026-12-11 (P1-4).
   Same case id; cs-rec-1..4 unchanged. Adds a coordinated 90% construction documents package
   (EX-01..EX-12) and cs-rec-5..16, each needing more than one exhibit.
   Everything is fictional and original. The package contains five INTENTIONAL discrepancies
   for students to find, listed here so reviewers do not "fix" them:
     D1 parapet 4/A-501: wall air barrier stops at the deck; roof air/vapor membrane stops at the deck edge (gap).
     D2 roof drainage 6/A-501: overflow scupper inlet set level with the drain rim; Section 07 54 23 requires 2 in above.
     D3 structural EX-09 frames RTU-1 for 2,400 lb at D–E/1.5; mechanical rev 2 (EX-10) moved it to E/1.5 at 3,100 lb.
     D4 door 104 in the 1-hour mechanical room wall W4 is scheduled with no fire-protection rating.
     D5 base of wall 2/A-501: exterior insulation stops at the slab top; the slab edge and foundation wall are uninsulated.
   Arithmetic (recomputed): window perimeter tape 410 lf; multipurpose ceiling 11 ft 2 in max; north walk 4.4%.
   ============================================================ */
(function () {
const c = (ARE.CASES || []).find(x => x.id === "case-rec"); if (!c) return;
const REV = { s: "internal", by: "Claude (AI), case authoring review", d: "2026-12-11", note: "Fictional coordinated exhibits; every figure, dimension and cross-reference checked against the other exhibits. Code values cited from professional knowledge are marked; the IBC was not on hand." };
const CALC = (n) => ({ s: "calc-checked", by: "Claude (AI), case authoring review", d: "2026-12-11", note: "Key reviewed; arithmetic recomputed from the exhibits: " + n });
const H = [{ d: "2026-12-11", n: "Authored with the expanded case package" }];
const [w3, spec] = c.resources;
w3.id = "EX-04"; w3.name = "Wall section W3 (interior → exterior), detail 8/A-521";
spec.id = "EX-08"; spec.name = "Specification excerpts: 07 21 00 and 07 27 00";

const info = { id: "EX-01", name: "Project data and code summary (sheet G-001)", html: `<table class="tbl"><tbody>
<tr><th>Project</th><td>Lakeshore Recreation Centre (fictional), single story, steel frame</td></tr>
<tr><th>Climate</th><td>Heating climate, similar to US climate zone 5A</td></tr>
<tr><th>Building area</th><td>18,000 gsf (150 ft × 120 ft; grids A–F at 30 ft, 1–5 at 30 ft)</td></tr>
<tr><th>Occupancy</th><td>Assembly (gymnasium, multipurpose room) with accessory offices</td></tr>
<tr><th>Construction type / sprinklers</th><td>Type IIB; fully sprinklered (NFPA 13)</td></tr>
<tr><th>Rated assemblies</th><td>Mechanical room 107 enclosure: wall type W4, 1-hour, per the owner’s insurer requirement</td></tr>
<tr><th>Roof R1</th><td>TPO membrane on cover board on tapered polyiso (2 in min.) on self-adhered air/vapor membrane on 1½ in steel deck on joists</td></tr>
<tr><th>Exterior wall</th><td>W3 (EX-04) throughout; parapet 24 in above the roof low point</td></tr>
<tr><th>Finished floor</th><td>100.00 ft (project datum)</td></tr>
</tbody></table>` };

const plan = { id: "EX-02", name: "Floor plan (sheet A-101, simplified)", html: `<div class="figure"><svg viewBox="0 0 560 420" role="img" aria-label="Floor plan, grids A to F and 1 to 5, rooms, window and door tags">
<g class="dg-text" font-size="11" fill="none" stroke="currentColor">
<rect x="40" y="40" width="450" height="360" stroke-width="3"/>
${["A","B","C","D","E","F"].map((g, i) => `<line x1="${40 + i * 90}" y1="22" x2="${40 + i * 90}" y2="410" stroke-dasharray="6 4" stroke-width=".6"/><text x="${40 + i * 90}" y="16" text-anchor="middle" stroke="none" fill="currentColor">${g}</text>`).join("")}
${[1,2,3,4,5].map((g, i) => `<line x1="24" y1="${40 + i * 90}" x2="500" y2="${40 + i * 90}" stroke-dasharray="6 4" stroke-width=".6"/><text x="12" y="${44 + i * 90}" stroke="none" fill="currentColor">${g}</text>`).join("")}
<line x1="310" y1="40" x2="310" y2="220" stroke-width="2"/><line x1="40" y1="220" x2="490" y2="220" stroke-width="2"/><line x1="400" y1="310" x2="490" y2="310" stroke-width="2.5"/><line x1="400" y1="310" x2="400" y2="400" stroke-width="2.5"/>
<g stroke="none" fill="currentColor">
<text x="175" y="125" text-anchor="middle" font-size="13">101 GYMNASIUM</text><text x="175" y="141" text-anchor="middle">5,400 sf</text>
<text x="400" y="120" text-anchor="middle" font-size="13">102 MULTIPURPOSE</text><text x="400" y="138" text-anchor="middle">ceiling: see EX-11</text>
<text x="220" y="300" text-anchor="middle" font-size="13">103 LOBBY / 105–106 LOCKER ROOMS</text>
<text x="445" y="350" text-anchor="middle" font-size="12">107 MECH.</text><text x="445" y="366" text-anchor="middle">W4 (1-hour)</text>
<text x="400" y="306" text-anchor="middle">⟂ 104</text>
<text x="175" y="34" text-anchor="middle">W-2 ×6 (south wall)</text><text x="400" y="34" text-anchor="middle">W-2 ×4</text><text x="250" y="416" text-anchor="middle">W-2 ×4 · W-3 ×4 (north wall) · Main entry 101 at B/5</text>
<text x="355" y="190" text-anchor="middle">RTU-1 above</text><text x="355" y="204" text-anchor="middle">(EX-09, EX-10)</text>
</g></g></svg></div><p style="font-size:.85rem">Exterior walls are type W3. North is at the bottom of the sheet. Dimensions and window positions are not to scale.</p>` };

const section = { id: "EX-03", name: "Building section A/A-301 (summary)", html: `<ul>
<li>Roof slopes ¼ in per ft to interior drains on the low side; parapet 24 in above the roof at the low point (details 4/A-501 and 6/A-501, EX-05 and EX-12).</li>
<li>Gymnasium 101: exposed structure; bottom of joists 22 ft 0 in above finished floor.</li>
<li>Multipurpose room 102: lower roof bay; bottom of joists 14 ft 0 in above finished floor (S-201, EX-09); suspended ceiling, height to be set (EX-11).</li>
<li>Finished floor 100.00 (EX-01); slab on grade per detail 2/A-501.</li></ul>` };
const parapetSvg = `<svg viewBox="0 0 560 310" role="img" aria-label="Parapet detail 4/A-501 with five selectable areas labelled A to E">
<g class="dg-text" font-size="10.5">
<rect x="250" y="30" width="18" height="240" class="dg-soft"/><text x="259" y="292" text-anchor="middle">studs</text>
<rect x="268" y="30" width="6" height="240" class="dg-soft"/>
<rect x="281" y="30" width="26" height="240" class="dg-hatch"/><rect x="307" y="30" width="8" height="240" class="dg-air"/><rect x="315" y="30" width="8" height="240" class="dg-soft"/>
<rect x="40" y="150" width="210" height="8" class="dg-soft"/>
<rect x="40" y="100" width="200" height="44" class="dg-hatch"/><text x="140" y="126" text-anchor="middle">tapered polyiso + cover board</text>
<text x="150" y="176" text-anchor="middle">steel deck on joists</text>
<path d="M240 22 H330 V40" fill="none" stroke="currentColor" stroke-width="2"/><text x="285" y="16" text-anchor="middle">metal coping</text>
<g class="hs" data-hs="wallab" tabindex="0" role="button" aria-label="Area A: exterior membrane on wall sheathing"><rect x="274" y="150" width="7" height="120" class="dg-accent2 hs-r"/></g>
<g class="hs" data-hs="parab" tabindex="0" role="button" aria-label="Area B: membrane on parapet sheathing"><rect x="274" y="30" width="7" height="110" class="dg-accent2 hs-r"/></g>
<g class="hs" data-hs="roofvr" tabindex="0" role="button" aria-label="Area C: roof air and vapor membrane on deck"><rect x="40" y="144" width="204" height="6" class="dg-accent2 hs-r"/></g>
<g class="hs" data-hs="tpo" tabindex="0" role="button" aria-label="Area E: TPO base flashing up the parapet"><path d="M40 98 H244 V30 H252" fill="none" stroke="currentColor" stroke-width="3" class="hs-r"/></g>
<g class="hs" data-hs="gap" tabindex="0" role="button" aria-label="Area D: joint where deck meets wall"><rect x="236" y="134" width="44" height="30" fill="transparent" stroke="currentColor" stroke-dasharray="3 2" class="hs-r"/></g>
<g stroke="currentColor" stroke-width=".8"><line x1="281" y1="215" x2="345" y2="215"/><line x1="281" y1="85" x2="345" y2="85"/><line x1="70" y1="147" x2="70" y2="196"/><line x1="258" y1="164" x2="230" y2="206"/><line x1="200" y1="98" x2="200" y2="70"/></g>
<g font-weight="700" font-size="13"><text x="350" y="219">A</text><text x="350" y="89">B</text><text x="66" y="210">C</text><text x="222" y="220">D</text><text x="196" y="64">E</text></g>
<text x="372" y="70">outboard of B and A: mineral</text><text x="372" y="84">wool, cavity, cladding (as W3)</text>
<text x="372" y="200">wall membrane ends at the</text><text x="372" y="214">top of the wall track</text>
</g></svg>`;
const details = { id: "EX-05", name: "Details 4/A-501 (parapet) and 2/A-501 (base of wall)", html: `<p><b>4/A-501 Parapet</b> (not to scale). Areas A–E can be selected in question 5.</p><div class="figure">${parapetSvg}</div>
<p style="font-size:.85rem">Notes on sheet: (1) Wall membrane per Section 07 27 00, terminated at the top track of the wall framing. (2) Roof air/vapor membrane per Section 07 54 23, turned down to the deck edge. (3) Parapet framed after roof deck is installed.</p>
<p><b>2/A-501 Base of wall</b>: 6 in slab on grade at 100.00 bears on the 10 in concrete foundation wall. Track anchored to the slab; wall membrane laps over the galvanized base flashing, which laps over the foundation wall. Exterior mineral wool (2 in) stops at the top of the slab. Below that, the slab edge and foundation wall have no insulation. Under-slab insulation: none shown.</p>` };

const sched = { id: "EX-06", name: "Window and door schedules (sheet A-601)", html: `<table class="tbl"><thead><tr><th>Window type</th><th>Size (w × h)</th><th>Qty</th><th>Frame</th></tr></thead><tbody>
<tr><td>W-2</td><td>6 ft 0 in × 5 ft 0 in</td><td>14</td><td>Thermally broken aluminum</td></tr><tr><td>W-3</td><td>3 ft 0 in × 5 ft 0 in</td><td>4</td><td>Thermally broken aluminum</td></tr></tbody></table>
<table class="tbl"><thead><tr><th>Door</th><th>Location</th><th>Size</th><th>Type</th><th>Fire rating</th></tr></thead><tbody>
<tr><td>101</td><td>Main entry</td><td>Pair, 6 ft 0 in × 7 ft 0 in</td><td>Aluminum storefront</td><td>—</td></tr>
<tr><td>103</td><td>Lobby to gym</td><td>Pair, 6 ft 0 in × 7 ft 0 in</td><td>Hollow metal</td><td>—</td></tr>
<tr><td>104</td><td>Corridor to mechanical room 107</td><td>3 ft 0 in × 7 ft 0 in</td><td>Hollow metal</td><td>—</td></tr></tbody></table>
<p style="font-size:.85rem">Sill detail 9/A-521 (typical W-2, W-3): preformed sill pan sloped to the exterior, with end dams, lapped over the WRB below. No back dam. Interior perimeter: open gap, “finish trim by others”.</p>` };

const roofspec = { id: "EX-07", name: "Specification excerpts: 07 54 23 and 08 51 13", html: `<p><b>Section 07 54 23 — TPO Roofing</b><br>2.3 Air/vapor membrane: self-adhered, on deck, continuous with the wall air barrier at all perimeters.<br>
3.6 Secondary drainage: set the inlet of each overflow scupper 2 in above the rim of the adjacent primary drain.</p>
<p><b>Section 08 51 13 — Aluminum Windows</b><br>1.5 Performance: water penetration resistance at the test pressure stated in 2.2.<br>
3.5 Field quality control: the owner’s testing agency will field-test two installed windows of each type for water penetration (AAMA 502) after the perimeter seals are complete.</p>` };

const struct = { id: "EX-09", name: "Roof framing plan and notes (sheet S-201, issued for coordination 2026-10-02)", html: `<ul>
<li>Roof joists span north–south 30 ft between girders, at 6 ft o.c.</li>
<li>RTU-1 support frame: two steel angles spanning between joists, centred between grids D and E at line 1.5, designed for RTU-1 operating weight <b>2,400 lb</b> (mechanical schedule rev 1).</li>
<li>Bottom of joists at the multipurpose room: 14 ft 0 in above finished floor.</li>
<li>General note 7: “Any equipment heavier than shown, or relocated, shall be reviewed by the structural engineer before issue.”</li></ul>` };

const mech = { id: "EX-10", name: "Mechanical roof plan and schedule (sheet M-301, rev 2, 2026-11-20)", html: `<ul>
<li>RTU-1 relocated to <b>grid E at line 1.5</b> to shorten duct runs. Larger unit selected: operating weight <b>3,100 lb</b>, curb 8 ft × 5 ft.</li>
<li>Supply duct main in room 102: 24 in overall depth including insulation, hung tight to the underside of the joists.</li>
<li>Rev 2 issued to the architect only. Distribution to the structural engineer “by the architect”.</li></ul>` };

const coord = { id: "EX-11", name: "Ceiling coordination memo for room 102", html: `<p>Owner’s request: “Set the multipurpose room ceiling as high as possible.” Vertical space needed above the finished ceiling, stacked with no overlap (from the consultants):</p>
<table class="tbl"><tbody><tr><td>Supply duct (EX-10), overall</td><td>24 in</td></tr><tr><td>Sprinkler branch line below the duct, with hangers</td><td>4 in</td></tr><tr><td>Recessed light fixtures above the ceiling</td><td>6 in</td></tr></tbody></table>
<p>Bottom of joists: EX-09.</p>` };

const drain = { id: "EX-12", name: "Roof drainage detail 6/A-501 and site grading note", html: `<p><b>6/A-501</b>: primary roof drain at the low point, rim at the top of the membrane. The overflow scupper through the parapet beside it has its inlet <b>level with the drain rim</b>, sized by the plumbing engineer.</p>
<p><b>Grading note (sheet C-101):</b> the north entry walk falls from the door threshold at 100.00 to a spot grade of 99.20 at 18 ft from the door. No handrails are shown, and the walk is not labelled as a ramp.</p>` };

c.resources = [info, plan, section, w3, details, sched, roofspec, spec, struct, mech, coord, drain].map(r => r);
c.brief = "A single-story recreation centre in a heating climate (similar to US climate zone 5). You are the project architect checking the coordinated 90% construction documents before issue: drawings, schedules, specifications and consultants’ sheets (EX-01 to EX-12).";

c.meta = Object.assign({}, c.meta || {}, { type: "Recreation centre, single story, about 18,000 gsf", location: "Fictional lakeshore town, heating climate (similar to US climate zone 5A)", phase: "Construction documents, 90% check before issue", owner: "Town recreation department (fictional)", schedule: "Issue for bidding in four weeks" });
c.questions.push(
  { id: "cs-rec-5", type: "hot", diff: 2, lvl: 3, obj: "pdd-2.3", ex: ["EX-05", "EX-07", "EX-04"], fmt: "Case study", lesson: "pdd-envelope",
    q: "In parapet detail 4/A-501 (EX-05), click the location where the building’s air barrier is not continuous, given the requirement in Section 07 54 23 (EX-07).",
    svg: parapetSvg, ans: "gap",
    explain: "D is the break: the wall membrane (A) stops at the top track and the roof air/vapor membrane (C) stops at the deck edge, so nothing joins them at the deck-to-wall joint. B is on the parapet above the roof line, and E is the TPO water layer, not the air barrier. Section 07 54 23 requires the roof membrane to be continuous with the wall air barrier at every perimeter.", verify: REV, hist: H },
  { id: "cs-rec-6", type: "mc", diff: 3, lvl: 3, obj: "pdd-1.5", ex: ["EX-05", "EX-07"], fmt: "Case study", lesson: "pdd-envelope",
    q: "How should detail 4/A-501 be revised to make the air barrier continuous, given that the parapet is framed after the roof deck is installed?",
    opts: ["Add sealant between the metal coping and the parapet face", "Rely on the TPO base flashing, which runs up the parapet and is airtight", "Before the parapet is framed, run a transition membrane from the wall membrane over the top track and lap and seal it to the roof air/vapor membrane on the deck", "Add spray foam inside the stud cavity at the parapet"],
    ans: 2,
    why: ["The coping is the top of the water-shedding system; sealing it does not join the two air barriers at the deck.", "The base flashing is above the insulation and outside the roof air barrier; using it leaves the deck joint open behind it.", "Correct. The joint is accessible only before the parapet is framed, so the sequence note matters as much as the material.", "Foam in one cavity does not connect two membranes, and it may trap moisture."],
    explain: "Detail the transition with its sequence: wall membrane, transition strip across the top of the wall, lapped and sealed to the deck membrane, then frame the parapet.", verify: REV, hist: H },
  { id: "cs-rec-7", type: "mc", diff: 2, lvl: 2, obj: "pdd-5.1", ex: ["EX-06"], fmt: "Case study",
    q: "For the cost estimate, how many linear feet of window perimeter flashing tape are needed for all W-2 and W-3 windows (EX-06), with 10% added for laps and waste, rounded up to the next foot?",
    opts: ["372 lf", "391 lf", "410 lf", "452 lf"], ans: 2,
    why: ["This is the net perimeter with no allowance for laps and waste.", "This adds only 5%.", "Correct. W-2: 14 × 2 × (6 + 5) = 308 lf; W-3: 4 × 2 × (3 + 5) = 64 lf; 372 × 1.10 = 409.2, rounded up to 410 lf.", "This adds about 21%, roughly double the stated allowance."],
    steps: ["W-2 perimeter = 2 × (6 + 5) = 22 ft × 14 = 308 lf", "W-3 perimeter = 2 × (3 + 5) = 16 ft × 4 = 64 lf", "Net = 372 lf; × 1.10 = 409.2 → <b>410 lf</b>"],
    explain: "Quantity takeoffs start from the schedules; state the waste allowance so the estimate can be checked.", verify: CALC("2 × (6 + 5) × 14 + 2 × (3 + 5) × 4 = 372; × 1.10 = 409.2 → 410."), hist: H },
  { id: "cs-rec-8", type: "mc", diff: 3, lvl: 3, obj: "pdd-1.6", ex: ["EX-09", "EX-10", "EX-02"], fmt: "Case study",
    q: "Comparing the structural roof framing (EX-09) with mechanical rev 2 (EX-10), what should the architect do before the set is issued?",
    opts: ["Issue as is; the contractor will coordinate the curb in shop drawings", "Send rev 2 to the structural engineer to recheck and redesign the RTU-1 frame for the new location and 3,100 lb, then coordinate the architectural roof plan and curb flashing details", "Ask the mechanical engineer to return to the rev 1 unit so the structure need not change", "Add a note that the contractor shall verify all equipment weights in the field"],
    ans: 1,
    why: ["Coordination of the design team’s own documents cannot be passed to the contractor.", "Correct. The frame was designed for 2,400 lb between D and E; rev 2 moved the unit and added 700 lb. Structural note 7 requires review. The architect, who received rev 2, coordinates.", "The unit was changed for a reason; the architect coordinates, the engineers decide.", "Field verification of weights does not fix a frame in the wrong place."],
    explain: "The architect is the coordinator of the consultants’ work. A change issued to the architect only must reach every affected discipline before issue.", verify: REV, hist: H },
  { id: "cs-rec-9", type: "mc", diff: 2, lvl: 2, obj: "pdd-1.6", ex: ["EX-11", "EX-09", "EX-10"], fmt: "Case study",
    q: "What is the highest finished ceiling height attainable in room 102 (EX-11)?",
    opts: ["10 ft 0 in", "10 ft 10 in", "11 ft 2 in", "11 ft 8 in"], ans: 2,
    why: ["This leaves unused space; the owner asked for the highest ceiling.", "This subtracts an extra 4 in, double-counting the sprinkler line.", "Correct. 14 ft 0 in = 168 in; 168 − (24 + 4 + 6) = 134 in = 11 ft 2 in.", "This leaves out the 6 in for recessed fixtures."],
    steps: ["Bottom of joists = 14 ft 0 in = 168 in (EX-09)", "Stack above ceiling = 24 + 4 + 6 = 34 in (EX-11)", "Ceiling = 168 − 34 = 134 in = <b>11 ft 2 in</b>"],
    explain: "Work down from the underside of structure, adding each system that must pass above the ceiling.", verify: CALC("168 − (24 + 4 + 6) = 134 in = 11 ft 2 in."), hist: H },
  { id: "cs-rec-10", type: "mc", diff: 2, lvl: 3, obj: "pdd-3.3", ex: ["EX-12", "EX-07"], fmt: "Case study",
    q: "What is wrong with roof drainage detail 6/A-501 (EX-12)?",
    opts: ["Nothing; the overflow should work at the same time as the drain", "The overflow scupper inlet is level with the drain rim, but Section 07 54 23 requires it 2 in above, so the overflow would carry routine flow and the drawings and specification conflict", "The scupper should be inside the parapet wall cavity", "The drain should be higher than the scupper"],
    ans: 1,
    why: ["Secondary drainage should flow only when the primary drain is blocked.", "Correct. The detail contradicts the specification and defeats the purpose of secondary drainage. Revise the detail (or the spec) so they agree.", "A scupper passes through the parapet; it is not concealed in the wall cavity.", "Raising the drain above the scupper would make the scupper the primary drain."],
    explain: "When a detail and a specification disagree, fix the documents before issue; do not leave it to the contractor’s interpretation.", verify: REV, hist: H },
  { id: "cs-rec-11", type: "mc", diff: 2, lvl: 3, obj: "pdd-4.1", ex: ["EX-06", "EX-01", "EX-02"], fmt: "Case study",
    q: "What should change on the door schedule (EX-06) before issue?",
    opts: ["Door 101 needs a fire rating because it is the main entry", "Door 104 opens into the 1-hour mechanical room enclosure (W4) and must be a fire door assembly with the rating the code requires for that wall, with closer and positive latching", "Door 103 needs a 1-hour rating because the gym is an assembly space", "No change; doors into mechanical rooms are exempt"],
    ans: 1,
    why: ["Exterior entry doors are not part of the rated enclosure.", "Correct. An opening in a rated wall needs an opening protective; the schedule shows none. (Required rating and hardware come from the IBC, which was not on hand for this case.)", "The lobby–gym wall is not rated in this project (EX-01).", "No such general exemption applies to an opening in a rated wall."],
    explain: "Check every opening in a rated wall against the door schedule and hardware sets.", verify: REV, hist: H },
  { id: "cs-rec-12", type: "ms", diff: 3, lvl: 3, obj: "pdd-1.5", ex: ["EX-05", "EX-04"], fmt: "Case study",
    q: "Base-of-wall detail 2/A-501 (EX-05) leaves the slab edge and foundation wall uninsulated in a heating climate. Which two revisions address the thermal bridge? Select two.",
    opts: ["Continue continuous insulation down the outside of the foundation wall to below the slab, protected above grade", "Add slab-edge (perimeter) insulation where the slab meets the foundation wall", "Add a second polyethylene sheet under the slab", "Paint the foundation wall with elastomeric coating", "Increase the stud depth to 8 in"],
    ans: [0, 1],
    why: ["Correct. This keeps the insulation line continuous past the slab.", "Correct. This breaks the path from the warm slab to the cold foundation wall.", "Polyethylene is a vapor control, not insulation.", "A coating does not insulate.", "Deeper studs add cavity insulation above the slab only; the bridge is below."],
    explain: "Follow the thermal control layer around the base of the wall: wall insulation, across the slab edge, and down the foundation without a gap.", verify: REV, hist: H },
  { id: "cs-rec-13", type: "ms", diff: 2, lvl: 3, obj: "pdd-2.3", ex: ["EX-06", "EX-04"], fmt: "Case study",
    q: "Sill detail 9/A-521 (described in EX-06) has two deficiencies. Select the two.",
    opts: ["No back dam on the sill pan, so wind-driven water can pass into the wall", "No interior air seal (backer rod and sealant) between the window frame and the rough opening", "The sill pan slopes to the exterior", "The sill pan has end dams", "The sill pan laps over the WRB below"],
    ans: [0, 1],
    why: ["Correct. A back dam stops water from being pushed inward past the pan.", "Correct. The interior perimeter is the air seal; ‘trim by others’ leaves the air barrier open.", "Sloping to the exterior is correct.", "End dams are correct.", "Lapping over the WRB below is correct shingle lapping."],
    explain: "A sill pan needs slope out, end dams and a back dam; the window perimeter also needs a continuous interior air seal tied to the wall air barrier.", verify: REV, hist: H },
  { id: "cs-rec-14", type: "mc", diff: 2, lvl: 2, obj: "pdd-3.1", ex: ["EX-07"], fmt: "Case study",
    q: "Section 08 51 13 (EX-07) calls for field water testing of installed windows. Where does this requirement belong, and what does it check?",
    opts: ["Part 1, as a submittal of the manufacturer’s lab test report", "Part 3 Execution (field quality control): it checks the installed window and its perimeter seals in place", "Part 2 Products: it checks the window design in the laboratory", "Division 00, because the owner’s agency performs it"],
    ans: 1,
    why: ["Lab reports are Part 1 submittals; a field test is not.", "Correct. Field tests verify installation, so they belong with execution.", "Laboratory performance is a Part 2 product requirement; this is a field test.", "Division 00 covers procurement and contracting, not technical testing."],
    explain: "SectionFormat: Part 1 administrative and submittals, Part 2 products, Part 3 execution including field quality control.", verify: REV, hist: H },
  { id: "cs-rec-15", type: "mc", diff: 2, lvl: 3, obj: "pdd-2.5", ex: ["EX-10", "EX-09", "EX-02"], fmt: "Case study",
    q: "The RTU-1 change (EX-10) arrives before the set is issued for bidding. How should it be handled in the documents?",
    opts: ["Issue an addendum after bidding starts", "Revise all affected sheets (structural framing, mechanical and architectural roof plans, curb details) in the set before issue, record the change in the coordination log, and notify the owner if cost or schedule is affected", "Issue a change order to the contractor", "Leave the sheets and add a general note that mechanical governs"],
    ans: 1,
    why: ["Bidding has not started; fix the set itself.", "Correct. Before issue, changes are made in the documents; addenda, ASIs and change orders come later.", "There is no contractor yet.", "A ‘governs’ note does not coordinate the structure."],
    explain: "Pick the instrument by timing: revise before issue; addendum during bidding; ASI, CCD or change order during construction.", verify: REV, hist: H },
  { id: "cs-rec-16", type: "mc", diff: 2, lvl: 2, obj: "pdd-2.2", ex: ["EX-12", "EX-01"], fmt: "Case study",
    q: "What is the running slope of the north entry walk (EX-12), and how should it be documented?",
    opts: ["4.4%; it is a walking surface no steeper than 1:20, so it needs no ramp features; show spot grades and the slope on the grading plan", "5.0%; it is a ramp and needs handrails", "8.3%; it is a ramp at the 1:12 limit", "0.8%; it is effectively level"],
    ans: 0,
    why: ["Correct. (100.00 − 99.20) ÷ 18 = 0.044 = 4.4%, flatter than 1:20, so not a ramp. Label slopes on the grading plan so the contractor can build and the official can check them.", "The slope is 4.4%, not 5%.", "8.3% is 1:12, the ramp maximum; this walk is much flatter.", "0.8 is the drop in feet, not the slope."],
    steps: ["Drop = 100.00 − 99.20 = 0.80 ft", "Slope = 0.80 ÷ 18 = 0.044 = <b>4.4%</b>"],
    explain: "Site documents should show spot grades and running and cross slopes along accessible routes. The 1:20 threshold between walk and ramp is from the accessibility standards (professional knowledge; the 2010 ADA Standards ramp provisions §405.2 were checked).", verify: CALC("(100.00 − 99.20) ÷ 18 = 4.4%."), hist: H }
);
c.questions.forEach(q => { if (!q.ref && q.ex) q.ref = "Case exhibits " + q.ex.join(", ") + " (all figures come from the case)"; });
ARE.QLEVEL = ARE.QLEVEL || {};
Object.assign(ARE.QLEVEL, { "cs-rec-5": "analyze", "cs-rec-6": "judge", "cs-rec-7": "apply", "cs-rec-8": "judge", "cs-rec-9": "apply", "cs-rec-10": "analyze", "cs-rec-11": "analyze", "cs-rec-12": "judge", "cs-rec-13": "analyze", "cs-rec-14": "apply", "cs-rec-15": "judge", "cs-rec-16": "apply" });
})();
