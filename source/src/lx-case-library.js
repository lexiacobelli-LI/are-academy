/* ============================================================
   PA COMPLETION SPRINT: Maple Street Branch Library feasibility study, 14 coordinated exhibits
   (Claude, 2026-12-10). Extends case-library (same id, same questions cs-lib-1..5 and keys) and
   adds cs-lib-6..15. Every figure reconciles with the PA tools (lx-pa-b1/b2):
     lot 150 × 220 = 33,000 sf; C-2 FAR 0.75 → 24,750; coverage 40% → 13,200; envelope 120 × 165
     program 8,300 net ÷ 0.72 = 11,528 gsf; 39 spaces (1 per 300 sf); 350 sf per space
     terrain 98 + 0.01x + 0.025y; sidewalk A 98.75; Alternative A floor 101.5; walk 55 ft (1:20)
     budget: 11,528 × $450 = 5,187,600 + site 420,000 = 5,607,600; +10% = 6,168,360;
             + fees and permits 640,000 + FF&E 350,000 = 7,158,360 ≤ 7,200,000 (margin 41,640)
     4 study rooms: 8,900 net → 12,361 gsf → 5,562,450 + 420,000 = 5,982,450 → 6,580,695 → 7,570,695
   The C-2 district, the City's policies, the reports and all figures are fictional. Accessibility
   figures (ADA 2010 Standards 208.2, 403.3, 405) are real and were checked against the U.S.
   Access Board guides on 2026-12-10.
   ============================================================ */
(function () {
const c = (ARE.CASES || []).find(x => x.id === "case-library"); if (!c) return;
const PA = ARE.PA || {};
const m = (n) => "$" + n.toLocaleString("en-US");
const R = c.resources, zon = R[0], prog = R[1];
zon.id = "EX-07"; zon.name = "Zoning requirements (fictional C-2 district)";
zon.html += `<p style="font-size:.85rem">Also in the C-2 ordinance: a public library is a permitted use. Parking is permitted in side and rear setbacks but not in the front setback. Height is measured to the highest roof surface. This district and its numbers are fictional; they are not taken from any real ordinance.</p>`;
prog.id = "EX-02"; prog.name = "Architectural program";
prog.html += `<p style="font-size:.85rem"><b>Adjacency requirements.</b> Entry next to the circulation desk and the meeting room; desk next to the children's area and the staff workroom; workroom next to loading. Keep apart: loading and entry; children's area and adult reading; meeting room and adult reading. Meeting room and restrooms usable after hours without opening the library.</p>`;

const brief = { id: "EX-01", name: "Client project brief", html: `<p><b>From:</b> City of Lakeport, Facilities Department (fictional) · <b>To:</b> the architect</p>
<ul><li>Replace the leased storefront branch with a new branch library on the city-owned lot at Maple Street and Elm Avenue.</li>
<li>One storey preferred, so that a small staff can supervise the whole library (see EX-12).</li>
<li>Program: about 8,300 net sf (EX-02). Total project budget: ${m(7200000)}, approved by Council; no increase is expected (EX-11).</li>
<li>Open within 30 months. Keep the two oaks at the northeast corner.</li>
<li>Deliverable now: a feasibility study before schematic design, comparing the development alternatives in EX-10.</li></ul>` };
const survey = { id: "EX-03", name: "Existing site survey (summary)", html: `<table class="tbl"><tbody>
<tr><th>Lot</th><td>Rectangular corner lot, 150 ft on Maple Street (south) × 220 ft on Elm Avenue (west); 33,000 sf</td></tr>
<tr><th>Current use</th><td>Vacant and grassed. A one-storey store on the south half was demolished in 1998; its foundations were not recorded as removed.</td></tr>
<tr><th>Trees</th><td>Two mature bur oaks at the northeast corner, trunks about 130 ft and 141 ft east of Elm and 194–206 ft north of Maple</td></tr>
<tr><th>Street features</th><td>Catch basin at the southwest corner (Maple and Elm). No existing driveways.</td></tr>
<tr><th>Neighbours</th><td>Houses to the north; a three-storey office building to the east</td></tr></tbody></table>` };
const topo = { id: "EX-04", name: "Topographic survey", html: `<p style="font-size:.85rem">Spot elevations in feet (fictional datum). The ground is a near-uniform plane rising toward the northeast.</p>
<table class="tbl"><thead><tr><th>Point</th><th>Location (ft east of Elm, ft north of Maple)</th><th>Elevation</th></tr></thead><tbody>
<tr><td>SW corner</td><td>0, 0</td><td>98.00</td></tr><tr><td>SE corner</td><td>150, 0</td><td>99.50</td></tr><tr><td>NW corner</td><td>0, 220</td><td>103.50</td></tr><tr><td>NE corner</td><td>150, 220</td><td>105.00</td></tr>
${Object.entries(PA.POINTS || {}).map(([k, [x, y, t]]) => `<tr><td>${k}: ${t}</td><td>${x}, ${y}</td><td>${PA.z ? PA.z(x, y).toFixed(2) : ""}</td></tr>`).join("")}</tbody></table>
${PA.contourSvg ? `<div style="max-width:420px">${PA.contourSvg({ a: "A", b: "B", pad: null })}</div>` : ""}` };
const env = { id: "EX-05", name: "Environmental conditions report (summary)", html: `<ul>
<li><b>Phase I environmental site assessment:</b> no recognized environmental conditions. The previous use was a hardware store; no fuel storage on record.</li>
<li><b>Flooding:</b> outside the mapped 100-year floodplain.</li>
<li><b>Climate:</b> latitude 42° N. Fictional wind data: winter winds from the northwest, summer breezes from the southwest.</li>
<li><b>Noise:</b> daytime traffic noise about 68 dBA at the Maple Street lot line; about 52 dBA at the north lot line.</li>
<li><b>Trees:</b> the two bur oaks are healthy; the arborist recommends a 30 ft radius root protection zone centred between them (about 135 ft east, 200 ft north), with no grading, paving or storage inside it.</li></ul>` };
const geo = { id: "EX-06", name: "Preliminary geotechnical findings", html: `<table class="tbl"><thead><tr><th>Borehole</th><th>Location</th><th>Findings</th></tr></thead><tbody>
<tr><td>BH-1</td><td>South half, near Maple</td><td>Topsoil 1 ft; old fill with brick and concrete debris to 4 ft; native silty clay below</td></tr>
<tr><td>BH-2</td><td>Centre of lot</td><td>Topsoil 1 ft; old fill to 2 ft; native silty clay</td></tr>
<tr><td>BH-3</td><td>North half</td><td>Topsoil 1 ft; native silty clay</td></tr></tbody></table>
<ul style="font-size:.9rem"><li>Allowable bearing on native clay: 3,000 psf. The old fill is not suitable for footings or slabs: remove it under the building and replace with engineered fill, or carry footings to native clay.</li>
<li>Groundwater about 8 ft below grade. Infiltration in the clay is slow; any infiltration-based stormwater feature needs an underdrain.</li></ul>` };
const util = { id: "EX-08", name: "Easements and utility information", html: `<table class="tbl"><tbody>
<tr><th>Storm sewer easement</th><td>20 ft wide along the entire rear (north) lot line, held by the regional sewer authority. No buildings. Paving, grading or planting inside it only with the authority's written consent.</td></tr>
<tr><th>Water</th><td>8 in main in Maple Street</td></tr><tr><th>Sanitary sewer</th><td>10 in main in Maple Street</td></tr>
<tr><th>Storm</th><td>Catch basin at the southwest corner; City requires post-development peak runoff no greater than pre-development (EX-12)</td></tr>
<tr><th>Power and gas</th><td>Overhead power and a gas main on Elm Avenue</td></tr></tbody></table>` };
const access = { id: "EX-09", name: "Site access and transportation", html: `<ul>
<li><b>Maple Street:</b> arterial with a bus route; stop in front of the lot. City access policy (fictional): no new driveways on an arterial where a lot has frontage on a local street.</li>
<li><b>Elm Avenue:</b> local street. Driveways must be at least 75 ft from the Maple Street property line.</li>
<li><b>Pedestrians:</b> most visitors are expected on foot or by bus from Maple; two schools within 0.4 mi.</li>
<li><b>Parking design standard:</b> 350 sf per space including aisles and drives, for feasibility only. Accessible spaces per the 2010 ADA Standards.</li></ul>` };
const altSvg = `<svg viewBox="0 0 640 250" role="img" aria-label="Three diagrammatic site plans. Alternative A: one-storey library at the front of the lot, parking to the north and west entered from Elm Avenue, oaks kept. Alternative B: two-storey library on half the footprint, larger garden, parking entered from Elm. Alternative C: one-storey library at the rear, over the oak root zone, with parking in the front setback entered from Maple Street."><g class="dg-text" font-size="11"><text x="8" y="14" class="pa-schem">Diagrammatic, not to scale</text>
${[["A", 20, `<rect x="35" y="110" width="110" height="95" class="dg-accent" opacity=".75"/><rect x="30" y="40" width="150" height="55" class="dg-hatch"/>`], ["B", 230, `<rect x="245" y="135" width="85" height="70" class="dg-accent" opacity=".75"/><rect x="240" y="40" width="150" height="55" class="dg-hatch"/>`], ["C", 440, `<rect x="455" y="40" width="110" height="95" class="dg-accent" opacity=".75"/><rect x="450" y="160" width="150" height="45" class="dg-hatch"/>`]].map(([k, x, body]) => `<rect x="${x}" y="30" width="170" height="185" class="dg-soft"/>${body}<circle cx="${x + 150}" cy="52" r="20" class="pa-root"/><text x="${x + 85}" y="232" text-anchor="middle" font-weight="700">Alternative ${k}</text><text x="${x + 85}" y="246" text-anchor="middle" font-size="9">street (Maple) below · Elm at left</text>`).join("")}
<text x="105" y="160" text-anchor="middle" class="dg-ontint">library</text><text x="105" y="70" text-anchor="middle" font-size="10">parking</text><text x="287" y="175" text-anchor="middle" class="dg-ontint">2 storeys</text><text x="315" y="70" text-anchor="middle" font-size="10">parking</text><text x="510" y="90" text-anchor="middle" class="dg-ontint">library</text><text x="525" y="186" text-anchor="middle" font-size="10">parking</text></g></svg>`;
const alts = { id: "EX-10", name: "Preliminary development alternatives", html: `${altSvg}
<table class="tbl"><thead><tr><th></th><th>A: one storey, front</th><th>B: two storeys</th><th>C: one storey, rear</th></tr></thead><tbody>
<tr><th>Gross area</th><td>11,528 sf</td><td>11,528 sf (5,764 per floor)</td><td>11,528 sf</td></tr>
<tr><th>Footprint location</th><td>About 100 × 115 ft, 55 ft back from Maple (x 25–125, y 55–170)</td><td>About 75 × 77 ft near the corner</td><td>Rear half, y 95–210</td></tr>
<tr><th>Finished floor</th><td>101.5</td><td>100.5</td><td>103.5</td></tr>
<tr><th>Parking</th><td>39 spaces north and west of the building; driveway on Elm 150 ft north of Maple; part of the north lot is inside the easement</td><td>39 spaces north; driveway on Elm 150 ft north of Maple</td><td>39 spaces in the front yard; driveway on Maple</td></tr>
<tr><th>Oaks</th><td>Outside the root zone</td><td>Outside the root zone</td><td>Building and grading inside the root zone</td></tr>
<tr><th>Floor-to-floor height</th><td>15 ft</td><td>15 ft</td><td>15 ft</td></tr>
<tr><th>Cost difference</th><td>Base (EX-11)</td><td>+${m(380000)} for elevator and stairs</td><td>+${m(60000)} for more retaining and grading</td></tr></tbody></table>` };
const budget = { id: "EX-11", name: "Project budget (Alternative A)", html: `<table class="tbl"><tbody>
<tr><th>Building: 11,528 gsf × $450 (fictional unit cost)</th><td>${m(5187600)}</td></tr>
<tr><th>Site development (parking, walks, stormwater, utility connections, ${m(60000)} to remove old fill under the building)</th><td>${m(420000)}</td></tr>
<tr><th>Construction subtotal</th><td>${m(5607600)}</td></tr>
<tr><th>Design and construction contingency, 10% of construction</th><td>${m(560760)}</td></tr>
<tr><th>Professional fees and permits</th><td>${m(640000)}</td></tr>
<tr><th>Furniture, fixtures and equipment</th><td>${m(350000)}</td></tr>
<tr><th>Total project cost</th><td><b>${m(7158360)}</b></td></tr>
<tr><th>Approved budget</th><td>${m(7200000)} (margin ${m(41640)})</td></tr></tbody></table>
<p style="font-size:.85rem">Order-of-magnitude figures for feasibility only; a cost consultant's estimate follows at schematic design.</p>` };
const stake = { id: "EX-12", name: "Stakeholder requirements", html: `<ul>
<li><b>Library board:</b> one storey so that two staff can supervise the whole floor; meeting room and restrooms open after hours; quiet reading away from traffic noise.</li>
<li><b>Neighbours to the north:</b> keep the oaks; no parking lights shining into back yards.</li>
<li><b>City engineering:</b> post-development peak runoff no greater than pre-development; treat runoff on site where practical.</li>
<li><b>Accessibility advisory committee:</b> an accessible route from the bus stop to the entrance with no ramps if possible; accessible parking next to the entrance route.</li></ul>` };
const exist = { id: "EX-13", name: "Existing building information", html: `<p>No building stands on the lot. A one-storey store (about 6,000 sf, slab on grade) on the south half was demolished in 1998. Its foundations may remain under the old fill found in BH-1 and BH-2 (EX-06). No hazardous materials survey of the demolished building exists; the Phase I (EX-05) found no recognized environmental conditions.</p>` };
const draft = { id: "EX-14", name: "Draft feasibility analysis (junior staff, for review)", html: `<ol>
<li>Lot area 33,000 sf. Because 3,000 sf of the lot is in the storm sewer easement, the lot area for FAR is 30,000 sf, so the maximum floor area is 0.75 × 30,000 = 22,500 sf.</li>
<li>Maximum footprint: 40% × 33,000 = 13,200 sf, less than the 19,800 sf setback envelope.</li>
<li>Program: 8,300 ÷ 0.72 = 11,528 gsf; one storey fits under the footprint limit.</li>
<li>Parking: 11,528 ÷ 300 = 38.4, so 39 spaces.</li>
<li>Walk from the bus stop to an entrance at 101.5: rise 33 in over 55 ft = 1:20, no ramp.</li></ol>` };
c.resources = [brief, prog, survey, topo, env, geo, zon, util, access, alts, budget, stake, exist, draft];

Object.assign(c, {
  title: "Maple Street Branch Library: feasibility study",
  brief: "The City of Lakeport (fictional) plans a new branch library on a corner lot it owns. You are the architect preparing the feasibility study before schematic design: capacity, program, site, cost and a recommended development alternative.",
  meta: { type: "New branch library, about 11,500 gsf", location: "Fictional corner lot, latitude 42° N", phase: "Feasibility (pre-design)", owner: "City of Lakeport", budget: "Total project " + m(7200000), schedule: "Open within 30 months",
    objectives: ["pa-1.1", "pa-1.3", "pa-2.1", "pa-2.2", "pa-2.3", "pa-3.1", "pa-3.2", "pa-4.3", "pa-4.5"], concepts: ["zoning-envelope", "program-areas", "budget-feasibility", "site-climate", "site-ecology", "site-access"],
    verify: { s: "internal", d: "2026-12-10", note: "every figure recomputed across all exhibits and against the PA tools; fictional data; accessibility figures checked against U.S. Access Board guides" }, hist: [{ d: "2026-12-10", n: "PA sprint: 14 coordinated exhibits and questions 6–15 added; questions 1–5 and their keys kept" }] }
});
const EX = { "cs-lib-1": ["EX-02"], "cs-lib-2": ["EX-07", "EX-03"], "cs-lib-3": ["EX-07", "EX-02"], "cs-lib-4": ["EX-02"], "cs-lib-5": ["EX-08", "EX-07"] };
c.questions.forEach(q => { if (EX[q.id]) q.ex = EX[q.id]; });

const REV = { s: "internal", by: "Claude (AI), PA completion sprint", d: "2026-12-10", note: "figures recomputed from the exhibits; fictional case" };
const H = [{ d: "2026-12-10", n: "Written for the PA completion sprint" }];
c.questions.push(
  { id: "cs-lib-6", type: "mc", diff: 3, lvl: 3, obj: "pa-4.5", ex: ["EX-02", "EX-11", "EX-01"], fmt: "Case study", lesson: "pa-program",
    q: "The library board asks to add four group study rooms of 150 net sf each. Keeping the program's efficiency and the budget's unit costs, contingency and soft costs, what happens to the project budget?",
    opts: ["It goes over the approved budget by about $371,000", "It goes over by about $255,000", "It goes over by about $333,000", "It stays within budget, with about $41,600 to spare"], ans: 0,
    why: ["Correct. Net 8,900 ÷ 0.72 = 12,361 gsf; 12,361 × $450 = $5,562,450; + $420,000 = $5,982,450; + 10% = $6,580,695; + $990,000 soft costs = $7,570,695, about $370,700 over $7,200,000.", "This prices only the 600 added net sf, without grossing them up to gross area.", "This leaves out the 10% contingency on the added construction.", "This is the margin before the change."],
    explain: "Added program grows the gross area by net ÷ efficiency, and every cost that is a percentage of construction grows with it.",
    steps: ["Net = 8,300 + 4 × 150 = 8,900 sf", "Gross = 8,900 ÷ 0.72 = 12,361 gsf", "Construction = 12,361 × 450 + 420,000 = $5,982,450", "With 10% contingency = $6,580,695", "Total = 6,580,695 + 640,000 + 350,000 = <b>$7,570,695</b>, over by $370,695"],
    principle: "Reconcile program and budget at the gross area, with every percentage-based cost.", verify: REV, hist: H },
  { id: "cs-lib-7", type: "mc", diff: 3, lvl: 3, obj: "pa-2.2", ex: ["EX-07", "EX-09", "EX-10"], fmt: "Case study", lesson: "pa-zoning",
    q: "The City asks how large a future library could become on this lot with all parking on the surface. Using the zoning, the parking design standard and 15 ft floors, what is the practical maximum floor area?",
    opts: ["About 19,800 sf", "24,750 sf", "26,400 sf", "13,200 sf"], ans: 0,
    why: ["Correct. At two storeys, floor area G needs G ÷ 300 spaces × 350 sf and leaves 33,000 − G ÷ 2 sf open. They balance at 19,800 sf: 66 spaces need 23,100 sf, exactly the open area left by a 9,900 sf footprint.", "This is the FAR limit, but surface parking for 24,750 sf needs 29,050 sf when only 20,625 sf is left.", "This is footprint × floors, above the FAR limit.", "This is the one-storey footprint limit."],
    explain: "Capacity is the smallest of every limit that applies, and surface parking is often the one that governs.",
    steps: ["FAR limit = 0.75 × 33,000 = 24,750 sf; footprint limit 13,200 sf; 2 floors under 35 ft", "At 24,750 sf: 83 spaces × 350 = 29,050 sf > 33,000 − 12,375 = 20,625 sf open", "At 19,800 sf: 66 spaces × 350 = 23,100 sf = 33,000 − 9,900", "<b>About 19,800 sf</b> with surface parking"],
    principle: "Run every control; the governing one can be outside the zoning table's headline numbers.", verify: REV, hist: H },
  { id: "cs-lib-8", type: "mc", diff: 3, lvl: 3, obj: "pa-1.3", ex: ["EX-04", "EX-06", "EX-08", "EX-12"], fmt: "Case study", lesson: "pa-site",
    q: "City engineering requires post-development peak runoff no greater than pre-development. Which stormwater approach fits the site?",
    opts: ["A bioretention area at the southwest low point, outside the easement, with an underdrain because the clay infiltrates slowly", "An infiltration basin in the rear easement, since nothing can be built there anyway", "An infiltration basin with no underdrain at the northeast corner, where the ground is highest", "No measure: the site is outside the floodplain"], ans: 0,
    why: ["Correct. Water collects at the southwest corner (EX-04); clay needs an underdrain (EX-06); the easement needs the authority's consent (EX-08).", "Work in the easement needs the sewer authority's written consent, and the rear is the high side of the lot.", "Water does not flow to the high corner, the oak root zone is there, and clay will not drain it.", "Runoff control applies whether or not the site floods."],
    explain: "Stormwater features go where water naturally collects, in soils and locations that can take them.",
    principle: "Read topography, soils and legal limits together before placing site systems.", verify: REV, hist: H },
  { id: "cs-lib-9", type: "mc", diff: 2, lvl: 2, obj: "pa-3.1", ex: ["EX-04", "EX-10", "EX-12"], fmt: "Case study", lesson: "pa-site",
    q: "The accessibility committee wants no ramps between the bus stop and the entrance. With Alternative A's finished floor at 101.5 and a straight 55 ft walk from the sidewalk at point A, is a ramp needed?",
    opts: ["No: 33 in over 55 ft is 1:20, a walking surface, although it leaves no tolerance", "Yes: any slope steeper than 2% is a ramp", "Yes: the rise exceeds 30 in, the maximum for any sloped walk", "Cannot be determined without a cross section"], ans: 0,
    why: ["Correct. 101.5 − 98.75 = 2.75 ft = 33 in; 33 ÷ 660 = 0.05. Walking surfaces may be up to 1:20; a slightly lower floor or longer walk adds tolerance.", "2% (1:48) is the cross-slope limit, not the running-slope limit.", "The 30 in limit applies to each ramp run, and this walk is not a ramp.", "The spot elevations and walk length are enough for the running slope."],
    explain: "Under the 2010 ADA Standards, walking surfaces may slope up to 1:20; steeper is a ramp (1:12 maximum, 30 in per run).",
    steps: ["Rise = 101.50 − 98.75 = 2.75 ft = 33 in", "Run = 55 ft = 660 in", "33 ÷ 660 = <b>1:20</b>: a walking surface"], principle: "Floor elevation decides whether an entrance needs a ramp.", verify: REV, hist: H },
  { id: "cs-lib-10", type: "mc", diff: 2, lvl: 2, obj: "pa-2.3", ex: ["EX-09", "EX-03", "EX-07"], fmt: "Case study", lesson: "pa-zoning",
    q: "Where should the parking lot's driveway go?",
    opts: ["On Elm Avenue at least 75 ft north of the Maple Street property line", "On Maple Street, next to the bus stop, for the most visible entrance", "On Elm Avenue 40 ft north of Maple, to keep it near the front door", "One driveway on each street, so traffic can pass through"], ans: 0,
    why: ["Correct. The access policy bars new driveways on the arterial when a local street is available, and Elm driveways must be 75 ft from Maple.", "The policy does not allow a new Maple driveway, and it conflicts with the bus stop.", "40 ft is closer than the 75 ft corner clearance.", "A Maple driveway is not allowed."],
    explain: "Site access follows the jurisdiction's access management rules before design preference.",
    principle: "Check access policy before placing driveways.", verify: REV, hist: H },
  { id: "cs-lib-11", type: "mc", diff: 3, lvl: 3, obj: "pa-2.2", ex: ["EX-14", "EX-07", "EX-08"], fmt: "Case study", lesson: "pa-zoning",
    q: "Which statement in the draft feasibility analysis is incorrect?",
    opts: ["Item 1: the easement does not reduce lot area for FAR unless the ordinance says so; the limit is 24,750 sf", "Item 2: the footprint limit should use the setback envelope, 19,800 sf", "Item 4: parking should round down to 38 spaces", "Item 5: a 1:20 walk is a ramp"], ans: 0,
    why: ["Correct. Nothing in EX-07 excludes easements from lot area, so FAR applies to the full 33,000 sf.", "The footprint limit is the lesser of coverage (13,200) and the envelope (19,800): item 2 is right.", "Required parking rounds up: item 4 is right.", "1:20 is the steepest walking surface, not a ramp: item 5 is right."],
    explain: "Easements limit what can be placed in them; they do not change lot area unless the ordinance defines it that way.",
    principle: "Check each step of a feasibility analysis against the governing text.", verify: REV, hist: H },
  { id: "cs-lib-12", type: "mc", diff: 3, lvl: 3, obj: "pa-3.2", ex: ["EX-10", "EX-12", "EX-07", "EX-09", "EX-05", "EX-11"], fmt: "Case study", lesson: "pa-budget",
    q: "Which alternative should the feasibility study recommend, and why?",
    opts: ["A: it meets zoning and the access policy, keeps the oaks, gives the board one supervisable floor and fits the budget", "B: two storeys leave the most open space, so it is always the better use of land", "C: it puts the parking where drivers see it first", "None can work, so the City should look for another site"], ans: 0,
    why: ["Correct. A meets every requirement in EX-07, EX-09 and EX-12 within the EX-11 budget.", "B is allowed, but the board wants one floor for supervision and B adds $380,000, more than the $41,640 margin.", "C puts parking in the front setback (not permitted), needs a Maple driveway (not allowed) and builds over the root zone.", "A works."],
    explain: "A recommendation weighs every exhibit: zoning, access, environment, stakeholders and budget.",
    principle: "Recommend the alternative that meets the requirements, and state what the others give up.", verify: REV, hist: H },
  { id: "cs-lib-13", type: "mc", diff: 2, lvl: 2, obj: "pa-4.1", ex: ["EX-06", "EX-13", "EX-10", "EX-11"], fmt: "Case study", lesson: "pa-existing",
    q: "Alternative A's footprint crosses the south half of the lot. What does the geotechnical information mean for its foundations?",
    opts: ["Remove the old fill and debris under the building and bear on native clay or engineered fill; the budget carries $60,000 for this", "Bear the footings on the old fill, since it has carried a building before", "Move the building onto the oak root zone to avoid the fill", "Use deep piles throughout, because groundwater is 8 ft down"], ans: 0,
    why: ["Correct. EX-06 calls the old fill unsuitable; EX-11 includes its removal.", "Uncontrolled fill with debris is not a reliable bearing layer.", "The root zone is protected (EX-05).", "The native clay supports 3,000 psf at shallow depth; groundwater at 8 ft does not call for piles."],
    explain: "Old foundations and uncontrolled fill are a common hidden cost on previously developed sites.",
    principle: "Read the site's history into its foundations.", verify: REV, hist: H },
  { id: "cs-lib-14", type: "mc", diff: 2, lvl: 2, obj: "pa-1.1", ex: ["EX-05", "EX-12", "EX-02"], fmt: "Case study", lesson: "pa-site",
    q: "Where should Alternative A place the quiet adult reading area?",
    opts: ["Along the west or north side, away from Maple Street noise, with daylight from the north and shaded west glazing toward the park", "Along Maple Street, for the most winter sun", "Next to the meeting room, so both share the best views", "In the centre, with no windows, to block all noise"], ans: 0,
    why: ["Correct. The north lot line is about 16 dBA quieter than Maple; north light is even; the park view is west.", "The south side has the sun but also the 68 dBA arterial.", "The program keeps the meeting room apart from adult reading.", "A windowless reading room gives up daylight and views without need."],
    explain: "Climate and context data decide where each activity goes when the best sun, the best view and the noise come from different directions.",
    principle: "Place activities by combining site conditions, not by one factor.", verify: REV, hist: H },
  { id: "cs-lib-15", type: "mc", diff: 2, lvl: 2, obj: "pa-3.1", ex: ["EX-09", "EX-12", "EX-10"], fmt: "Case study", lesson: "pa-site",
    q: "Alternative A provides 39 parking spaces. How many accessible spaces does it need under the 2010 ADA Standards, and where?",
    opts: ["2, at least 1 van-accessible, on the shortest accessible route to the accessible entrance", "1, anywhere in the lot", "4 (10% of the total), spread through the lot", "2, at the far end of the lot so they do not block traffic"], ans: 0,
    why: ["Correct. Table 208.2 requires 2 for 26 to 50 spaces; 1 of every 6 accessible spaces must be van-accessible; they go on the shortest accessible route to an accessible entrance.", "1 is for 25 spaces or fewer, and location is not free.", "10% applies to hospital outpatient facilities, not libraries.", "They must be on the shortest accessible route."],
    explain: "Count, van spaces and location all come from the accessibility standard; the advisory committee's request matches it.",
    ref: "2010 ADA Standards for Accessible Design §208.2, §208.2.4, §208.3.1; U.S. Access Board, Guide to the ADA Standards, Chapter 5: Parking",
    principle: "Accessible parking is counted per parking facility and placed by route, not by convenience to traffic.",
    verify: { s: "issuer-pub", by: "Claude (AI)", d: "2026-12-10", note: "Table 208.2 counts and van ratio checked against the U.S. Access Board guide to Chapter 5; location against ada.gov restriping brief" }, hist: H }
);
c.questions.forEach(q => { if (!q.ref && q.ex) q.ref = "Case exhibits " + q.ex.join(", ") + " (all figures come from the case)";
  if (!q.verify) q.verify = REV; if (!q.lvl) q.lvl = q.type === "calc" ? 2 : q.diff >= 3 ? 3 : 2; });
ARE.QLEVEL = ARE.QLEVEL || {};
Object.assign(ARE.QLEVEL, { "cs-lib-6": "analyze", "cs-lib-7": "analyze", "cs-lib-8": "judge", "cs-lib-9": "apply", "cs-lib-10": "apply", "cs-lib-11": "analyze", "cs-lib-12": "judge", "cs-lib-13": "apply", "cs-lib-14": "judge", "cs-lib-15": "apply" });
})();
