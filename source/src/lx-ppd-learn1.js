/* ============================================================
   PPD instruction, batch 1 (Claude, 2026-12-12, personal study readiness sprint).
     ppd-siting      : constraints mapping and buildable area, zoning bulk and bonuses, mixed-use
                       parking, stormwater (rational method), configuration for daylight, context
                       (ppd-1.1, 1.3, 2.1, 4.1, 4.4)
     ppd-integration : reviewing cost estimates (normalizing benchmarks for location and time),
                       value engineering judged on life-cycle cost, cost-influence curve (ppd-5.1–5.3)
   Zoning, runoff coefficients, rainfall and cost indexes are fictional teaching values; the adopted
   ordinance, the civil engineer and the cost consultant decide on a project. Every number was
   recomputed before writing (buildable 38,700 sf; GFA 70,000 sf; 121 spaces; 2.4 → 6.4 cfs; daylit
   30 of 60 ft; $424/sf benchmark, estimate 8.5% above; PV of $4,500/yr for 30 yr at 5% = $69,176).
   ============================================================ */
(function () {
const L = (id) => (ARE.LESSONS || []).find(l => l.id === id);
const WX = (o) => `<div class="wx"><div class="wx-h"><span class="eyebrow">Worked example</span><b>${o.title}</b></div>
<dl class="wx-g"><dt>Problem</dt><dd>${o.problem}</dd><dt>Given</dt><dd>${o.given}</dd>${o.assume ? `<dt>Assumptions</dt><dd>${o.assume}</dd>` : ""}</dl>
<ol class="wx-steps">${o.steps.map(s => `<li>${s}</li>`).join("")}</ol>
<dl class="wx-g"><dt>Result</dt><dd>${o.result}</dd><dt>What it means</dt><dd>${o.interpret}</dd><dt>Common errors</dt><dd>${o.errors}</dd></dl></div>`;
const TRAPS = (items) => `<div class="callout"><b>Misconceptions and exam traps</b><ul>${items.map(t => `<li>${t}</li>`).join("")}</ul></div>`;
const ONEXAM = (t) => `<p class="muted"><b>On the ARE:</b> ${t}</p>`;
const LINKS = (items) => `<p class="muted"><b>Connects to:</b> ${items.map(([h, t]) => `<a href="#lesson-${h}">${t}</a>`).join(" · ")}</p>`;
const FIG = (svg, cap) => `<figure class="figure">${svg}<figcaption>${cap}</figcaption></figure>`;

const siteSvg = `<svg viewBox="0 0 700 360" role="img" aria-label="Site plan 200 by 300 feet with setbacks of 25 feet front, 10 feet sides and 30 feet rear, a floodplain covering the rear 60 feet, and the remaining buildable area of 180 by 215 feet">
<g class="dg-text" font-size="11">
<rect x="60" y="30" width="200" height="300" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="60" y="270" width="200" height="60" class="dg-hatch"/><text x="160" y="320" text-anchor="middle">floodplain (rear 60 ft)</text>
<rect x="70" y="55" width="180" height="215" class="dg-accent2" opacity=".6"/><text x="160" y="150" text-anchor="middle" font-weight="700">buildable</text><text x="160" y="166" text-anchor="middle">180 × 215 ft</text><text x="160" y="182" text-anchor="middle">= 38,700 sf</text>
<rect x="70" y="55" width="180" height="245" fill="none" stroke="currentColor" stroke-dasharray="5 4"/>
<text x="160" y="22" text-anchor="middle">street (front)</text><text x="160" y="48" text-anchor="middle" font-size="10">25 ft setback</text>
<text x="160" y="346" text-anchor="middle" font-size="10">30 ft rear setback lies inside the floodplain</text>
<text x="20" y="180" font-size="10">10 ft</text><text x="266" y="180" font-size="10">10 ft</text>
<text x="300" y="50" font-weight="700">Constraints mapping, in order</text>
${["1. Lot lines and easements", "2. Setbacks (zoning)", "3. Floodplain, wetlands, stream buffers", "4. Steep slopes, poor soils", "5. Assets to keep: trees, views", "6. Access: curb cuts, fire lanes, accessible route", "7. What remains = where to build"].map((t, i) => `<text x="300" y="${76 + i * 22}">${t}</text>`).join("")}
<text x="300" y="250" font-size="10">The governing limit is whichever cuts deepest:</text><text x="300" y="264" font-size="10">here the floodplain (60 ft), not the rear setback (30 ft).</text></g></svg>`;
const bulkSvg = `<svg viewBox="0 0 700 260" role="img" aria-label="Zoning bulk section: front setback, street-wall height, upper-story step-back, maximum height and a stepped massing toward a residential neighbor">
<g class="dg-text" font-size="11">
<line x1="20" y1="230" x2="680" y2="230" stroke="currentColor" stroke-width="2"/>
<rect x="110" y="110" width="260" height="120" class="dg-soft" stroke="currentColor"/><rect x="150" y="50" width="180" height="60" class="dg-accent2" stroke="currentColor"/>
<line x1="20" y1="50" x2="500" y2="50" stroke="currentColor" stroke-dasharray="6 3"/><text x="24" y="44">maximum height</text>
<line x1="20" y1="110" x2="110" y2="110" stroke="currentColor" stroke-dasharray="3 3"/><text x="24" y="104">street-wall height</text>
<line x1="60" y1="60" x2="60" y2="230" stroke="currentColor" stroke-dasharray="2 4"/><text x="64" y="74" font-size="10">lot line</text><line x1="60" y1="242" x2="110" y2="242" stroke="currentColor"/><text x="66" y="256" font-size="10">setback</text>
<text x="150" y="44" font-size="10">step-back above the street wall</text>
<rect x="520" y="160" width="110" height="70" fill="none" stroke="currentColor" stroke-dasharray="4 3"/><text x="575" y="200" text-anchor="middle">residential</text><text x="575" y="214" text-anchor="middle">neighbor</text>
<path d="M370 230 V140 H430 V230" fill="none" stroke="currentColor"/><text x="400" y="134" text-anchor="middle" font-size="10">lower wing</text><text x="440" y="132" font-size="10">steps down toward houses</text>
<text x="20" y="20" font-weight="700">Bulk controls shape the building, FAR controls how much of it</text></g></svg>`;
const runoffSvg = `<svg viewBox="0 0 700 220" role="img" aria-label="Runoff before and after development: pre-development 2.4 cubic feet per second, post-development 6.4, with detention releasing at the pre-development rate">
<g class="dg-text" font-size="11">
<text x="20" y="20" font-weight="700">Q = C × i × A (rational method, cfs; A in acres, i in in/hr)</text>
${[["Before (meadow, C = 0.3)", 2.4, 60], ["After (roofs, paving, C = 0.8)", 6.4, 260]].map(([t, q, x]) => `<rect x="${x}" y="${190 - q * 22}" width="120" height="${q * 22}" class="${q > 3 ? "dg-accent2" : "dg-soft"}" stroke="currentColor"/><text x="${x + 60}" y="${184 - q * 22}" text-anchor="middle" font-weight="700">${q} cfs</text><text x="${x + 60}" y="208" text-anchor="middle" font-size="10">${t}</text>`).join("")}
<line x1="40" y1="${190 - 2.4 * 22}" x2="420" y2="${190 - 2.4 * 22}" stroke="currentColor" stroke-dasharray="6 3"/><text x="390" y="${184 - 2.4 * 22}" text-anchor="end" font-size="10">allowed release (pre-development)</text>
<text x="450" y="70">Detention: store the difference</text><text x="450" y="86">and release it slowly.</text><text x="450" y="114">Retention: keep it on site</text><text x="450" y="130">(infiltrate or reuse).</text><text x="450" y="158">Reduce C first: green roof,</text><text x="450" y="174">permeable paving, bioswales.</text></g></svg>`;
const daySvg = `<svg viewBox="0 0 700 200" role="img" aria-label="Section through a 60 foot deep floor plate with 10 foot window heads: about 15 feet of useful daylight from each side, leaving a 30 foot core without useful daylight">
<g class="dg-text" font-size="11">
<rect x="60" y="60" width="480" height="100" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="60" y="60" width="120" height="100" class="dg-accent2" opacity=".55"/><rect x="420" y="60" width="120" height="100" class="dg-accent2" opacity=".55"/>
<text x="120" y="115" text-anchor="middle">15 ft</text><text x="480" y="115" text-anchor="middle">15 ft</text><text x="300" y="115" text-anchor="middle">30 ft core: electric light</text>
<path d="M30 70 L120 150" stroke="currentColor" stroke-dasharray="3 3"/><path d="M570 70 L480 150" stroke="currentColor" stroke-dasharray="3 3"/>
<text x="60" y="186">60 ft floor plate, window head 10 ft; useful side daylight ≈ 1.5 × head height (rule of thumb)</text>
<text x="60" y="48">Narrower plates, courtyards or atria bring daylight to more of the floor.</text></g></svg>`;
const siting = L("ppd-siting");
if (siting) siting.body += `
<h3 id="ppx-constraints">From site analysis to building location</h3>
<p>Placing a building is a process of elimination followed by optimization. First map what <em>cannot</em> be built on (legal and physical constraints). What remains is the buildable area. Then place the building inside it to make the most of sun, access, views and existing assets. The order matters: the deepest constraint governs, and it is easy to waste design effort on an area a floodplain or easement already excludes.</p>
${FIG(siteSvg, "Constraints mapping: the floodplain, not the rear setback, governs the depth of the buildable area.")}
${WX({ title: "Buildable area after setbacks and a floodplain", problem: "How much of the lot can the building footprint occupy?", given: "Lot 200 ft wide × 300 ft deep (60,000 sf). Setbacks: front 25 ft, sides 10 ft each, rear 30 ft. The rear 60 ft lies in the floodplain, where the ordinance prohibits building.", assume: "Rectangular lot; constraints measured from the lot lines.",
  steps: ["Width = 200 − 10 − 10 = <b>180 ft</b>.", "Depth limits from the rear: setback 30 ft, floodplain 60 ft. The larger governs: <b>60 ft</b>.", "Depth = 300 − 25 − 60 = <b>215 ft</b>.", "Buildable area = 180 × 215 = <b>38,700 sf</b> (setbacks alone would allow 180 × 245 = 44,100 sf)."],
  result: "38,700 sf of buildable area: 65% of the lot.", interpret: "Lot coverage limits, parking and stormwater facilities must also fit within the site, so the actual footprint is usually smaller still.",
  errors: "Adding the rear setback and the floodplain (90 ft) when they overlap; subtracting a side setback only once." })}

<h3 id="ppx-zoning">Zoning: how much, how tall, and what shape</h3>
<p>Zoning controls <strong>use</strong> (what may be built), <strong>intensity</strong> (FAR, density, lot coverage) and <strong>form</strong> (height, setbacks, step-backs, street walls). Intensity tells you how much floor area you may build; form tells you the envelope it must fit in. Many codes add <strong>bonuses</strong>: extra floor area in exchange for a public benefit such as a plaza or affordable units.</p>
${FIG(bulkSvg, "Form controls in section: setback, street-wall height, step-back and a maximum height, with massing stepped toward a residential neighbor.")}
${WX({ title: "Mixed-use floor area and parking", problem: "Find the allowable floor area and required parking.", given: "Lot 20,000 sf; base FAR 3.0; plaza bonus +0.5 FAR; ground-floor retail 15,000 sf; the rest residential at an average of 900 gross sf per unit; parking: retail 1 per 250 sf, residential 1 per unit.", assume: "Fictional ordinance. Parking counted per use; partial units are not built (round down).",
  steps: ["Allowable floor area = (3.0 + 0.5) × 20,000 = <b>70,000 sf</b>.", "Residential area = 70,000 − 15,000 = 55,000 sf → 55,000 ÷ 900 = 61.1 → <b>61 units</b>.", "Retail parking = 15,000 ÷ 250 = <b>60</b>.", "Residential parking = <b>61</b>.", "Total = <b>121 spaces</b>."],
  result: "70,000 sf with the plaza bonus; 61 units; 121 parking spaces.", interpret: "Parking often limits development more than FAR: 121 surface spaces need roughly 40,000 sf of lot, so structured or shared parking may be needed.",
  errors: "Forgetting the bonus; rounding units up; applying one parking ratio to the whole building." })}

<h3 id="ppx-storm">Environmental regulations: stormwater</h3>
<p>Development replaces soil and vegetation with roofs and paving, so more rain runs off, faster. Most jurisdictions require the post-development peak flow not to exceed the pre-development peak. The <strong>rational method</strong> estimates peak flow for small sites: Q = C × i × A, where C is the runoff coefficient (0 = all soaks in, 1 = all runs off), i is the rainfall intensity and A the area.</p>
${FIG(runoffSvg, "Peak runoff before and after development, and the two ways to manage the difference.")}
${WX({ title: "How much does development increase runoff?", problem: "Compare peak runoff before and after development.", given: "Site 2 acres; design rainfall intensity 4 in/hr; C = 0.3 for the existing meadow and 0.8 for the developed site.", assume: "Rational method; Q in cubic feet per second when i is in in/hr and A in acres.",
  steps: ["Before: Q = 0.3 × 4 × 2 = <b>2.4 cfs</b>.", "After: Q = 0.8 × 4 × 2 = <b>6.4 cfs</b>.", "Increase = 4.0 cfs, which detention must hold back so the release does not exceed 2.4 cfs."],
  result: "Peak runoff more than doubles; detention (or less impervious surface) is required.", interpret: "Lowering C reduces the detention volume needed: green roofs, permeable paving and bioswales are design moves, not just engineering.",
  errors: "Mixing up detention (temporary storage) and retention (permanent storage or infiltration); using C for the whole site when only part is developed (use an area-weighted C)." })}

<h3 id="ppx-config">Configuration: shaping the building to its program and daylight</h3>
<table class="tbl"><thead><tr><th>Form</th><th>Strengths</th><th>Weaknesses</th><th>Suits</th></tr></thead><tbody>
<tr><td>Bar (double-loaded)</td><td>Efficient circulation; daylight on both long sides</td><td>Long corridors; limited depth</td><td>Classrooms, housing, offices</td></tr>
<tr><td>Courtyard</td><td>Daylight and protected outdoor space inside the block</td><td>More envelope area; inner rooms face each other</td><td>Schools, housing, cloister-type programs</td></tr>
<tr><td>Compact block / deep plate</td><td>Least envelope per floor area; efficient structure</td><td>Large interior zone without daylight</td><td>Labs, retail, data and storage spaces</td></tr>
<tr><td>Podium and tower</td><td>Active ground floor; tower set back for light</td><td>Structural transfer at the podium</td><td>Urban mixed use</td></tr>
</tbody></table>
${FIG(daySvg, "Side daylight reaches only so far: a 60 ft plate with 10 ft heads leaves half the floor without useful daylight.")}
${TRAPS(["The most restrictive zoning limit governs; meeting FAR does not mean the floor area fits within height and setbacks.", "Bonuses are optional trades, not rights: the public benefit must actually be provided.", "Stormwater is a peak-flow problem: detention controls the rate; retention controls the volume.", "Compact forms save energy on envelope but lose daylight; the best form depends on the program."])}
${ONEXAM("Expect zoning exhibits (FAR, height, setbacks, parking, bonuses), site plans for hotspot placement of a building or entry, runoff and detention reasoning, and choosing a configuration that balances daylight, circulation and context.")}
${LINKS([["pa-site", "PA: site analysis"], ["pa-zoning", "PA: zoning"], ["pdd-docs", "PDD: grading documentation"], ["ppd-envelope", "PPD: envelope and energy"]])}`;

/* ---------------- ppd-integration ---------------- */
const curveSvg = `<svg viewBox="0 0 700 240" role="img" aria-label="Curves over project phases: the ability to influence cost falls steeply after schematic design while the cost of making changes rises">
<g class="dg-text" font-size="11">
<line x1="60" y1="200" x2="660" y2="200" stroke="currentColor"/><line x1="60" y1="30" x2="60" y2="200" stroke="currentColor"/>
${["Programming", "SD", "DD", "CD", "Bidding", "Construction"].map((t, i) => `<text x="${100 + i * 100}" y="218" text-anchor="middle">${t}</text>`).join("")}
<path d="M70 40 C 200 50, 260 150, 640 190" fill="none" stroke="currentColor" stroke-width="2.4"/><text x="110" y="38" font-weight="700">ability to influence cost</text>
<path d="M70 190 C 300 185, 420 140, 640 40" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="7 4"/><text x="520" y="38">cost of changes</text>
<text x="70" y="236" font-size="10">The cheapest time to change a design is before it is drawn in detail.</text></g></svg>`;
const integ = L("ppd-integration");
if (integ) integ.body += `
<h3 id="ppx-estimate">Evaluating cost estimates</h3>
<p>The PPD objective is to <em>evaluate</em> an estimate, not to produce one. That means testing whether its basis matches the design, whether its numbers are comparable with benchmarks, and whether it is accurate enough for the decision being made. Estimates become more accurate as the design develops.</p>
<table class="tbl"><thead><tr><th>Phase</th><th>Typical method</th><th>Typical accuracy (teaching range)</th></tr></thead><tbody>
<tr><td>Programming</td><td>Cost per sf or per unit (bed, seat, student) from comparable projects</td><td>±20–30%</td></tr>
<tr><td>Schematic design</td><td>Systems (assemblies) estimate: cost per sf of wall, roof, floor</td><td>±15–20%</td></tr>
<tr><td>Design development</td><td>Detailed systems and major quantities</td><td>±10–15%</td></tr>
<tr><td>Construction documents</td><td>Quantity takeoff priced by trade</td><td>±5–10%</td></tr>
</tbody></table>
${WX({ title: "Normalizing a benchmark before comparing", problem: "The SD estimate is $460/sf. Is that reasonable?", given: "A comparable building cost $350/sf two years ago in a city with cost index 1.00. This project’s city index is 1.12. Escalation 4% per year.", assume: "Adjust the benchmark for location and time; fictional indexes.",
  steps: ["Location: 350 × 1.12 = $392/sf.", "Time: 392 × 1.04² = 392 × 1.0816 = <b>$424/sf</b>.", "Compare: 460 ÷ 424 = 1.085, about <b>8.5% above</b> the adjusted benchmark."],
  result: "The estimate is about 8.5% above an adjusted benchmark: within SD accuracy, but worth asking which systems drive the difference.", interpret: "Comparing raw $/sf from another city and year is meaningless; normalize first. Then look for scope differences (site work, quality level, building type).",
  errors: "Comparing unadjusted numbers; adjusting for location but not time; treating an SD estimate as precise to the dollar." })}

<h3 id="ppx-ve">Value engineering and cost-based evaluation</h3>
<p>Value engineering (VE) seeks the lowest life-cycle cost for the required function, not simply the lowest first cost. A VE proposal is acceptable only if it keeps the program’s functions and performance; anything else is scope reduction, which the owner must decide knowingly.</p>
${FIG(curveSvg, "The cost-influence curve: decisions early in design have the most effect on cost; changes later cost more.")}
${WX({ title: "A VE proposal judged on life-cycle cost", problem: "Should the owner accept a cheaper glazing system?", given: "Alternative glazing saves $120,000 in first cost but adds $4,500 per year in energy cost. Study period 30 years; discount rate 5%.", assume: "Present value of a uniform annual cost: PV = A × [1 − (1 + r)^−n] ÷ r. Same appearance and code compliance; glare and comfort to be checked separately.",
  steps: ["Annuity factor = [1 − 1.05^−30] ÷ 0.05 = 15.37.", "PV of extra energy = 4,500 × 15.37 = <b>$69,176</b>.", "Net life-cycle saving = 120,000 − 69,176 = <b>$50,824</b>."],
  result: "On life-cycle cost the proposal still saves about $51,000.", interpret: "It passes the cost test. Before accepting, confirm it keeps the required performance (thermal comfort, glare, energy-code compliance) and the owner’s sustainability goals; VE must not quietly reduce function.",
  errors: "Comparing first cost with 30 years of undiscounted energy (30 × 4,500 = $135,000) and rejecting a proposal that actually saves money; ignoring non-cost performance." })}
${TRAPS(["An estimate’s accuracy depends on the phase; a CD estimate should be much tighter than an SD estimate.", "VE is not cost cutting: it keeps function and lowers life-cycle cost.", "Discount future costs before comparing them with first costs.", "When an estimate exceeds the budget, the architect recommends adjustments and the owner decides (B101 §6.5)."])}
${ONEXAM("Expect an estimate exhibit to evaluate against a budget or benchmark, a VE proposal to accept or reject, and questions on when design decisions most affect cost.")}
${LINKS([["pdd-docs", "PDD: reviewing a CD estimate"], ["pa-budget", "PA: budgets"], ["pcm-finance", "PcM: present value and finance"]])}`;

/* ---------------- ppd-egress: exit layout diagram ---------------- */
const exitSvg = `<svg viewBox="0 0 700 300" role="img" aria-label="Plan of an 80 by 60 foot room drawn at 4 pixels per foot: diagonal 100 feet; exits about 60 feet apart; two exits at least one-third of the diagonal apart (33.3 feet) in a sprinklered building or one-half (50 feet) otherwise; travel distance measured along the walking path to the nearest exit">
<g class="dg-text" font-size="11">
<rect x="60" y="40" width="320" height="240" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="60" y1="280" x2="380" y2="40" stroke="currentColor" stroke-dasharray="6 4"/><text x="110" y="236" transform="rotate(-37 110 236)">diagonal √(80² + 60²) = 100 ft</text>
<rect x="203" y="34" width="34" height="12" class="dg-accent2" stroke="currentColor"/><text x="220" y="28" text-anchor="middle" font-weight="700">exit 1</text>
<rect x="374" y="203" width="12" height="34" class="dg-accent2" stroke="currentColor"/><text x="392" y="224" font-weight="700">exit 2</text>
<line x1="220" y1="46" x2="374" y2="220" stroke="currentColor" stroke-width="1.6"/><text x="290" y="100" font-weight="700">≈ 60 ft</text><text x="290" y="114" font-size="10">separation</text>
<circle cx="90" cy="250" r="5" fill="currentColor"/><path d="M90 250 L90 120 L210 52" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2 3"/><text x="96" y="268" font-size="10">most remote point</text><text x="96" y="140" font-size="10">travel path</text>
<text x="420" y="60" font-weight="700">Rules to apply (adopted code)</text>
<text x="420" y="84">• Exits needed by occupant load</text><text x="420" y="104">• Separation ≥ ½ of the diagonal;</text><text x="432" y="118">≥ ⅓ if fully sprinklered</text><text x="432" y="132" font-size="10">(IBC §1007.1.1; confirm the edition)</text>
<text x="420" y="156">• Here: ½ × 100 = 50 ft; ⅓ × 100 = 33.3 ft</text>
<text x="420" y="180">• Travel distance along the walking path,</text><text x="432" y="194">not a straight line, within the limit</text>
<text x="420" y="218">• Common path and dead ends limited</text>
<text x="60" y="298" font-size="10">Exits placed at opposite ends of the room meet separation easily; exits in one corner do not.</text></g></svg>`;
const egress = L("ppd-egress");
if (egress) egress.body += `
<h3 id="ppx-exits">Laying out exits: number, separation and travel</h3>
<p>Egress design runs in a fixed order: occupant load → number of exits → total width → where the exits go → how far people walk. The layout step is the one most often failed: two exits that are too close together can both be blocked by the same fire, so codes require them to be separated by a fraction of the room’s (or building’s) longest diagonal.</p>
${FIG(exitSvg, "Exit separation and travel distance in plan. Separation is measured in a straight line between exits; travel distance along the path a person walks.")}
${WX({ title: "Checking exit separation", problem: "Do two exits in an 80 ft × 60 ft hall meet the separation rule?", given: "Exit 1 at the middle of the north wall (40 ft from the west wall); exit 2 on the east wall, 45 ft from the north wall. The building is fully sprinklered.", assume: "Separation ≥ one-third of the maximum diagonal for sprinklered buildings, one-half otherwise (the common IBC rule; confirm the adopted edition).",
  steps: ["Diagonal = √(80² + 60²) = <b>100 ft</b>.", "Required separation (sprinklered) = 100 ÷ 3 = <b>33.3 ft</b> (50 ft if not sprinklered).", "Exit 1 is at (40, 0); exit 2 at (80, 45). Distance = √(40² + 45²) = <b>60.2 ft</b>.", "60.2 ≥ 33.3 (and ≥ 50) → complies either way."],
  result: "The exits are about 60 ft apart and comply.", interpret: "Moving exit 2 to the north end of the east wall (80, 5) would cut the separation to about 40 ft: still fine if sprinklered, but not without sprinklers.",
  errors: "Measuring along the wall instead of in a straight line; using the room’s length instead of its diagonal; forgetting the sprinkler reduction (or applying it to an unsprinklered building)." })}
${TRAPS(["Separation is a straight-line distance between exit doors; travel distance follows the walking path.", "The sprinkler reduction applies only when the building is fully sprinklered.", "Adding a third exit does not fix two exits that are too close; their placement must still meet the rule."])}
${ONEXAM("Hotspot and multiple-choice items show a plan and ask where to place a second exit, whether two exits are far enough apart, or which path is the travel distance.")}
${LINKS([["ppd-heightarea", "PPD: construction type and sprinklers"], ["pdd-firerated", "PDD: rated assemblies"], ["ppd-access", "PPD: accessible means of egress"]])}`;

ARE.LEARN_BATCHES = (ARE.LEARN_BATCHES || []).concat([{ id: "ppd-learn1", d: "2026-12-12", lessons: ["ppd-siting", "ppd-integration"] }]);
})();
