/* ============================================================
   PDD instruction, batch 1 (Claude, 2026-12-12, personal study readiness sprint).
   Expands the three thinnest PDD lessons with teaching sections: principle → application → worked
   example with units → diagram → misconceptions → how it appears on the ARE → links to other divisions.
     pdd-sizing : structural load path and tributary areas, column load takedown, joist sizing;
                  MEP sizing (duct, electrical current, lighting lumen method)          (pdd-1.2, 1.3, 1.4, 1.6)
     pdd-docs   : site documentation (grading, slopes, pipe inverts), changes after issue, accessibility
                  at detail level, construction cost estimate review                    (pdd-2.1, 2.2, 2.5, 4.2, 5.1)
   Sources: toilet-room dimensions checked 2026-12-12 against the 2010 ADA Standards (§604.2, 604.3.1,
   604.5.1, 604.5.2; Access Board text). Load values, load factors and sizing ratios are typical teaching
   values and are labelled as such; the governing code and the engineer of record decide on a project.
   Every number was recomputed before writing.
   ============================================================ */
(function () {
const L = (id) => (ARE.LESSONS || []).find(l => l.id === id);
const WX = (o) => `<div class="wx"><div class="wx-h"><span class="eyebrow">Worked example</span><b>${o.title}</b></div>
<dl class="wx-g"><dt>Problem</dt><dd>${o.problem}</dd><dt>Given</dt><dd>${o.given}</dd><dt>Assumptions</dt><dd>${o.assume}</dd></dl>
<ol class="wx-steps">${o.steps.map(s => `<li>${s}</li>`).join("")}</ol>
<dl class="wx-g"><dt>Result</dt><dd>${o.result}</dd><dt>What it means</dt><dd>${o.interpret}</dd><dt>Common errors</dt><dd>${o.errors}</dd></dl></div>`;
const TRAPS = (items) => `<div class="callout"><b>Misconceptions and exam traps</b><ul>${items.map(t => `<li>${t}</li>`).join("")}</ul></div>`;
const ONEXAM = (t) => `<p class="muted"><b>On the ARE:</b> ${t}</p>`;
const LINKS = (items) => `<p class="muted"><b>Connects to:</b> ${items.map(([h, t]) => `<a href="#lesson-${h}">${t}</a>`).join(" · ")}</p>`;
const FIG = (svg, cap) => `<figure class="figure">${svg}<figcaption>${cap}</figcaption></figure>`;

/* ---------------- pdd-sizing: structure ---------------- */
const tribSvg = `<svg viewBox="0 0 520 330" role="img" aria-label="Floor framing plan with column grid 30 by 25 feet; tributary areas for an interior, edge and corner column shaded">
<g class="dg-text" font-size="11">
${[0, 1, 2, 3].map(i => `<line x1="${40 + i * 140}" y1="30" x2="${40 + i * 140}" y2="290" stroke="currentColor" stroke-dasharray="6 4" stroke-width=".7"/>`).join("")}
${[0, 1, 2].map(j => `<line x1="30" y1="${40 + j * 116}" x2="470" y2="${40 + j * 116}" stroke="currentColor" stroke-dasharray="6 4" stroke-width=".7"/>`).join("")}
<rect x="250" y="98" width="140" height="116" class="dg-accent2" opacity=".55"/><text x="320" y="182" text-anchor="middle" font-weight="700">interior</text><text x="320" y="196" text-anchor="middle">30 × 25 = 750 sf</text>
<rect x="110" y="40" width="140" height="58" class="dg-soft" opacity=".9"/><text x="180" y="66" text-anchor="middle" font-weight="700">edge</text><text x="180" y="80" text-anchor="middle">30 × 12.5 = 375 sf</text>
<rect x="390" y="40" width="70" height="58" class="dg-hatch"/><text x="425" y="112" text-anchor="middle" font-weight="700">corner</text><text x="425" y="126" text-anchor="middle">15 × 12.5</text>
${[0, 1, 2, 3].map(i => [0, 1, 2].map(j => `<rect x="${36 + i * 140}" y="${36 + j * 116}" width="8" height="8" fill="currentColor"/>`).join("")).join("")}
<text x="110" y="310" text-anchor="middle">30 ft</text><text x="250" y="310" text-anchor="middle">30 ft</text><text x="390" y="310" text-anchor="middle">30 ft</text>
<text x="482" y="102" >25 ft</text><text x="482" y="218">25 ft</text>
<text x="40" y="20">Tributary area ends halfway to the next support in each direction.</text></g></svg>`;
const pathSvg = `<svg viewBox="0 0 600 250" role="img" aria-label="Section showing the gravity load path from slab to deck, joist, girder, column, footing and soil">
<g class="dg-text" font-size="11">
<rect x="40" y="40" width="420" height="10" class="dg-soft"/><text x="472" y="49">slab on deck</text>
<rect x="60" y="50" width="380" height="16" class="dg-hatch"/><text x="472" y="64">joist</text>
<rect x="250" y="66" width="20" height="22" fill="currentColor" opacity=".7"/><text x="280" y="82">girder (end view)</text>
<rect x="250" y="88" width="20" height="112" class="dg-accent2"/><text x="280" y="150">column</text>
<rect x="215" y="200" width="90" height="20" class="dg-soft" stroke="currentColor"/><text x="315" y="214">footing</text>
<line x1="40" y1="226" x2="460" y2="226" stroke="currentColor" stroke-dasharray="3 3"/><text x="472" y="230">soil</text>
${[90, 150, 210, 330, 390].map(x => `<path d="M${x} 18 v18 l-4 -6 m4 6 l4 -6" fill="none" stroke="currentColor"/>`).join("")}<text x="40" y="14">floor load (psf)</text>
<path d="M150 104 h88 l-6 -4 m6 4 l-6 4" fill="none" stroke="currentColor"/><text x="60" y="100">joist reaction</text><text x="60" y="113">to girder</text>
<path d="M260 120 v68 l-4 -6 m4 6 l4 -6" fill="none" stroke="currentColor" stroke-width="1.6"/></g></svg>`;
const sizing = L("pdd-sizing");
if (sizing) sizing.body += `
<h3 id="pdx-loadpath">The load path: where every pound goes</h3>
<p>Gravity load travels from the surface it lands on to the ground through members that each <em>collect</em> load from an area and <em>deliver</em> it to the next support: slab → deck → joist → girder → column → footing → soil. Sizing at the PDD stage means following that chain and checking that each member is deep or strong enough for what it collects. The architect does not design the members, but must reserve the right depth, know when a change (a heavier unit, a removed column, a longer span) breaks the chain, and coordinate the engineer’s sizes with ceilings, ducts and fire protection.</p>
${FIG(pathSvg, "Gravity load path. Each member’s reaction becomes the next member’s load.")}
<h3>Tributary area</h3>
<p>A member supports the area that is closer to it than to any other support: its <strong>tributary area</strong>. On a regular grid, the line between two supports falls halfway. So an interior column on a 30 ft × 25 ft grid collects a full bay of 750 sf, an edge column half of that, and a corner column a quarter. A joist collects a strip as wide as its spacing.</p>
${FIG(tribSvg, "Tributary areas on a 30 ft × 25 ft grid: interior 750 sf, edge 375 sf, corner 187.5 sf.")}
${WX({ title: "Column load takedown", problem: "Find the factored gravity load on an interior column that supports three office floors.",
  given: "Grid 30 ft × 25 ft; dead load 80 psf (slab, deck, framing, ceiling, services); live load 50 psf (office).", assume: "Strength design load combination 1.2D + 1.6L; no live-load reduction (a conservative first pass); roof and self-weight of the column ignored. These are typical teaching values; the engineer uses the adopted code and ASCE 7.",
  steps: ["Tributary area = 30 × 25 = <b>750 sf</b>.", "Factored floor load = 1.2(80) + 1.6(50) = 96 + 80 = <b>176 psf</b>.", "Load per floor = 750 × 176 = 132,000 lb = <b>132 kips</b>.", "Three floors = 3 × 132 = <b>396 kips</b>."],
  result: "About 396 kips at the base of the column, before live-load reduction.", interpret: "Edge columns carry about half (66 kips per floor) and corner columns about a quarter (33 kips per floor). Removing an interior column doubles the span of the beams around it and moves its load to four neighbours: a big structural change, not a planning tweak.",
  errors: "Using the full bay for an edge column; adding dead and live load without factors when the question asks for factored load; forgetting that each floor adds its own load." })}
${WX({ title: "Joist sizing check", problem: "Check the strength required of a steel floor joist.", given: "Span 30 ft; spacing 6 ft; factored floor load 176 psf (above); steel yield strength Fy = 50 ksi.",
  assume: "Simple span, uniform load; strength reduction φ = 0.9 for flexure; plastic section modulus Z governs (compact section).",
  steps: ["Load per foot = 176 psf × 6 ft = 1,056 lb/ft = <b>1.056 kips/ft</b>.", "Maximum moment M = wL²/8 = 1.056 × 30² ÷ 8 = <b>118.8 kip-ft</b>.", "Required Z = M ÷ (φFy) = 118.8 × 12 ÷ (0.9 × 50) = <b>31.7 in³</b>."],
  result: "Choose a section with Z of at least 31.7 in³ from the AISC tables; check deflection separately.", interpret: "Moment grows with the square of the span: a 40 ft span at the same spacing needs about 1.8 times the strength (40² ÷ 30²). That is why long spans cost depth.",
  errors: "Using the span in feet with Z in in³ without converting kip-ft to kip-in (× 12); doubling the span and doubling the moment (it quadruples)." })}
<h3>Preliminary depth rules of thumb</h3>
<table class="tbl"><thead><tr><th>System</th><th>Typical span</th><th>Preliminary depth</th><th>Why it matters to the architect</th></tr></thead><tbody>
<tr><td>Open-web steel joists</td><td>20–60 ft</td><td>span ÷ 20 to ÷ 24</td><td>Ducts and pipes can pass through the webs if coordinated</td></tr>
<tr><td>Steel wide-flange beams</td><td>15–40 ft</td><td>span ÷ 20 to ÷ 24</td><td>Solid web: services run below or through planned openings</td></tr>
<tr><td>Steel girders</td><td>20–40 ft</td><td>span ÷ 15 to ÷ 20</td><td>Often the deepest member; sets the ceiling clearance at the grid lines</td></tr>
<tr><td>Cast-in-place flat plate</td><td>15–25 ft</td><td>span ÷ 30 to ÷ 33</td><td>Thin floor, flat soffit, easy services routing; punching shear at columns</td></tr>
<tr><td>Wood floor joists</td><td>10–20 ft</td><td>span ÷ 16 to ÷ 20</td><td>Deflection and vibration often govern before strength</td></tr>
</tbody></table>
<p class="muted">Teaching ranges for early planning, not design values; the engineer of record sizes the members.</p>
${TRAPS(["A beam that is “strong enough” can still fail the deflection limit; floors with brittle finishes and long spans are often deflection-controlled.",
  "Tributary width for a joist is its spacing, not its span.",
  "Live load and dead load are factored differently; read whether a question wants service (unfactored) or factored load.",
  "Doubling a span roughly quadruples moment and needs much more depth; rotating framing so the long members span the short way often saves floor height."])}
${ONEXAM("Expect tributary-area and load-takedown arithmetic, choosing which direction joists should span, spotting that a moved or heavier piece of equipment needs the structural engineer, and floor-to-floor stacking problems that combine structure depth with ducts and ceilings.")}
${LINKS([["ppd-systems", "PPD: choosing structural systems"], ["pdd-mepsizing", "PDD: MEP sizing"], ["ce-observation", "CE: reviewing field changes"]])}

<h3 id="pdx-mep">Sizing MEP components: three formulas worth knowing</h3>
<p>MEP engineers size the systems, but the architect must check that the spaces, shafts and ceiling zones they need actually fit. Three relationships cover most exam questions.</p>
${FIG(`<svg viewBox="0 0 640 230" role="img" aria-label="Section through a ceiling zone below a joist: a 24 by 12 inch rectangular duct or a 20 inch round duct, plus insulation, sprinkler branch and recessed light above the ceiling">
<g class="dg-text" font-size="11">
<rect x="20" y="20" width="600" height="14" class="dg-hatch"/><text x="24" y="15">bottom of joists</text>
<rect x="60" y="44" width="192" height="96" class="dg-soft" stroke="currentColor"/><rect x="54" y="38" width="204" height="108" fill="none" stroke="currentColor" stroke-dasharray="3 3"/>
<text x="156" y="96" text-anchor="middle" font-weight="700">24 × 12 in</text><text x="156" y="112" text-anchor="middle">2.0 sf at 1,200 fpm</text><text x="60" y="160" font-size="10">dashed: insulation adds to the zone</text>
<circle cx="380" cy="104" r="64" class="dg-soft" stroke="currentColor"/><text x="380" y="100" text-anchor="middle" font-weight="700">20 in round</text><text x="380" y="116" text-anchor="middle">(19.1 in required)</text>
<line x1="480" y1="150" x2="600" y2="150" stroke="currentColor" stroke-width="3"/><text x="486" y="144" font-size="10">sprinkler branch</text>
<rect x="490" y="166" width="70" height="20" class="dg-accent2"/><text x="566" y="181" font-size="10">light</text>
<line x1="20" y1="196" x2="620" y2="196" stroke="currentColor" stroke-width="2"/><text x="24" y="214">finished ceiling</text>
<text x="330" y="214" font-size="10">zone = duct + insulation + sprinkler + light, stacked unless the engineer coordinates overlap</text></g></svg>`, "Sizing sets the duct; coordination decides whether it fits. Compare the duct depth with the space between the joists and the ceiling.")}
${WX({ title: "Duct size from airflow and velocity", problem: "How big a duct does 2,400 cfm need?", given: "Airflow Q = 2,400 cfm; design velocity V = 1,200 fpm (a typical low-velocity supply main).", assume: "Q = A × V. Velocity limits come from noise and pressure-drop criteria set by the engineer.",
  steps: ["Area A = Q ÷ V = 2,400 ÷ 1,200 = <b>2.0 sf</b> = 288 in².", "Rectangular option: 24 in × 12 in = 288 in² (aspect ratio 2:1, within the usual 4:1 limit).", "Round option: D = √(4A/π) = √(4 × 2.0 ÷ 3.1416) = 1.60 ft = <b>19.1 in</b>, so a 20 in round duct."],
  result: "About 24 × 12 in rectangular or 20 in round, plus insulation and hangers in the ceiling zone.", interpret: "Halving the velocity to reduce noise doubles the duct area. A quiet room (a library or studio) needs a bigger duct zone.",
  errors: "Mixing feet and inches in the area; forgetting insulation thickness when checking the ceiling zone." })}
${WX({ title: "Electrical current for a three-phase load", problem: "What current does a 150 kW three-phase load draw?", given: "P = 150 kW; 480 V three-phase; power factor 0.9.", assume: "I = P ÷ (√3 × V × PF).",
  steps: ["√3 × 480 × 0.9 = 1.732 × 480 × 0.9 = 748.2.", "I = 150,000 ÷ 748.2 = <b>200 A</b>."],
  result: "About 200 A; the engineer then applies the electrical code’s rules for continuous loads and conductor sizing.", interpret: "Higher voltage means lower current and smaller conductors: that is why large buildings distribute at 480 V and step down to 208/120 V near the loads.",
  errors: "Leaving out √3 for three-phase; using kW as watts without the × 1,000." })}
${WX({ title: "How many light fixtures? (lumen method)", problem: "Estimate the fixtures for an open office.", given: "Room 30 ft × 40 ft = 1,200 sf; target 40 footcandles; each fixture 5,000 lumens; coefficient of utilization (CU) 0.6; light loss factor (LLF) 0.8.", assume: "N = (E × A) ÷ (lumens × CU × LLF).",
  steps: ["E × A = 40 × 1,200 = 48,000.", "Lumens delivered per fixture = 5,000 × 0.6 × 0.8 = 2,400.", "N = 48,000 ÷ 2,400 = <b>20 fixtures</b>."],
  result: "20 fixtures, laid out on a regular grid (for example 4 rows of 5).", interpret: "Dark finishes lower CU; dirty or aging lamps lower LLF. Both increase the fixture count, and the electrical load.",
  errors: "Leaving out CU or LLF; using footcandles × square feet as the fixture count." })}
${TRAPS(["Bigger ducts are not always better: they cost ceiling height. Fix the velocity first, then the size.",
  "A shaft must hold the duct plus insulation, clearance for installation and fire-rated enclosure; the duct size alone understates it.",
  "Footcandles measure light on a surface; lumens measure what the lamp emits."])}
${ONEXAM("Questions give airflow and velocity, wattage and voltage, or a target light level, and ask for a size or count; others ask what to coordinate when a duct and a beam occupy the same zone.")}
${LINKS([["ppd-systems", "PPD: MEP system selection"], ["pdd-mepsizing", "PDD: MEP sizing detail"], ["pa-site", "PA: site utilities"]])}`;

/* ---------------- pdd-docs: site, changes, accessibility, estimates ---------------- */
const gradeSvg = `<svg viewBox="0 0 720 260" role="img" aria-label="Left: section through the ground beside a building, finished floor 100.00, grade 99.50 at the wall falling 5 percent to 99.00 at 10 feet. Right: grading plan conventions: existing contour dashed, proposed contour solid, spot elevation, slope arrow">
<g class="dg-text" font-size="11">
<text x="20" y="20" font-weight="700">Section at the foundation</text>
<rect x="20" y="50" width="70" height="120" class="dg-soft" stroke="currentColor"/><text x="55" y="100" text-anchor="middle">building</text>
<line x1="20" y1="150" x2="90" y2="150" stroke="currentColor" stroke-width="2"/><text x="24" y="145" font-size="10">FF 100.00</text>
<path d="M90 162 L290 182 L380 186" fill="none" stroke="currentColor" stroke-width="2"/>
<circle cx="90" cy="162" r="3" fill="currentColor"/><text x="96" y="158" font-weight="700">+99.50</text>
<circle cx="290" cy="182" r="3" fill="currentColor"/><text x="268" y="176" font-weight="700">+99.00</text>
<line x1="90" y1="205" x2="290" y2="205" stroke="currentColor"/><line x1="90" y1="200" x2="90" y2="210" stroke="currentColor"/><line x1="290" y1="200" x2="290" y2="210" stroke="currentColor"/><text x="190" y="220" text-anchor="middle">10 ft</text>
<text x="190" y="236" text-anchor="middle">fall 0.50 ft = 5% (check the adopted code)</text>
<text x="300" y="206" font-size="10">to swale or drain</text>
<text x="420" y="20" font-weight="700">Grading plan conventions</text>
<line x1="420" y1="50" x2="490" y2="50" stroke="currentColor" stroke-dasharray="6 4"/><text x="500" y="54">existing contour</text>
<line x1="420" y1="80" x2="490" y2="80" stroke="currentColor" stroke-width="1.8"/><text x="500" y="84">proposed contour</text>
<circle cx="430" cy="110" r="3" fill="currentColor"/><text x="440" y="114" font-weight="700">+99.50</text><text x="500" y="114">spot elevation</text>
<path d="M420 140 h60 l-7 -5 m7 5 l-7 5" fill="none" stroke="currentColor" stroke-width="1.4"/><text x="430" y="134">2.0%</text><text x="500" y="144">slope arrow (downhill)</text>
<text x="420" y="176" font-size="10">Proposed contours tie back into</text><text x="420" y="190" font-size="10">existing contours of the same</text><text x="420" y="204" font-size="10">elevation at the limit of grading.</text>
</g></svg>`;
const changeSvg = `<svg viewBox="0 0 540 190" role="img" aria-label="Sheet showing a revision cloud with a delta tag and the revision block in the title block">
<g class="dg-text" font-size="11">
<rect x="20" y="20" width="500" height="160" fill="none" stroke="currentColor"/><rect x="380" y="20" width="140" height="160" fill="none" stroke="currentColor"/>
<path d="M90 70 q10 -14 20 0 q10 -14 20 0 q10 -14 20 0 q10 -14 20 0 q14 10 0 20 q14 10 0 20 q-10 14 -20 0 q-10 14 -20 0 q-10 14 -20 0 q-10 14 -20 0 q-14 -10 0 -20 q-14 -10 0 -20z" fill="none" stroke="currentColor" stroke-width="1.6"/>
<text x="130" y="96" text-anchor="middle">changed door</text><path d="M196 74 l12 -20 l12 20z" fill="none" stroke="currentColor" stroke-width="1.4"/><text x="208" y="70" text-anchor="middle" font-weight="700">2</text>
<text x="390" y="40" font-weight="700">REVISIONS</text>
<text x="390" y="60">△1  Addendum 1   05/04</text><text x="390" y="78" font-weight="700">△2  ASI 3         07/12</text>
<line x1="380" y1="90" x2="520" y2="90" stroke="currentColor"/><text x="390" y="110">Sheet A-201</text><text x="390" y="128">Issued for Construction</text>
<text x="20" y="196" font-size="10">Cloud the change, tag it with the revision number, and log it in the title block.</text></g></svg>`;
const wcSvg = `<svg viewBox="0 0 720 330" role="img" aria-label="Accessible water closet plan at one scale: clearance 60 inches from the side wall by 56 inches from the rear wall, centerline 16 to 18 inches from the side wall, side grab bar 42 inches long starting 12 inches maximum from the rear wall and extending at least 54 inches, rear grab bar 36 inches with 12 inches toward the side wall and 24 inches toward the transfer side">
<g class="dg-text" font-size="11">
<line x1="40" y1="40" x2="330" y2="40" stroke="currentColor" stroke-width="5"/><text x="200" y="30" text-anchor="middle">rear wall</text>
<line x1="40" y1="40" x2="40" y2="300" stroke="currentColor" stroke-width="5"/><text x="30" y="318">side wall</text>
<rect x="42" y="42" width="240" height="224" fill="none" stroke="currentColor" stroke-dasharray="5 4"/>
<text x="162" y="252" text-anchor="middle" font-size="10">clearance 60 in × 56 in (min.)</text>
<rect x="114" y="44" width="36" height="16" class="dg-soft" stroke="currentColor"/><ellipse cx="132" cy="88" rx="20" ry="26" class="dg-soft" stroke="currentColor"/>
<line x1="132" y1="40" x2="132" y2="140" stroke="currentColor" stroke-dasharray="2 3"/>
<line x1="42" y1="150" x2="132" y2="150" stroke="currentColor"/><text x="138" y="154" font-size="10">16–18 in</text>
<rect x="43" y="88" width="6" height="168" class="dg-accent2"/>
<rect x="84" y="45" width="144" height="6" class="dg-accent2"/>
<g font-size="10"><line x1="30" y1="40" x2="30" y2="88" stroke="currentColor"/><text x="2" y="68">≤12</text>
<line x1="20" y1="40" x2="20" y2="256" stroke="currentColor"/><text x="-4" y="200" transform="rotate(-90 8 200)">≥ 54 in</text></g>
<text x="350" y="64" font-weight="700">Requirements (2010 ADA Standards)</text>
<text x="350" y="86">• Centerline 16–18 in from side wall (§604.2)</text>
<text x="350" y="106">• Clearance 60 in from side wall ×</text><text x="362" y="120">56 in from rear wall (§604.3.1)</text>
<text x="350" y="140">• Side bar 42 in min.; starts ≤ 12 in from</text><text x="362" y="154">rear wall; extends ≥ 54 in (§604.5.1)</text>
<text x="350" y="174">• Rear bar 36 in min.: 12 in toward side wall,</text><text x="362" y="188">24 in toward transfer side (§604.5.2)</text>
<text x="350" y="208">• Bars 33–36 in to top of gripping</text><text x="362" y="222">surface (§609.4)</text>
<text x="350" y="252" font-size="10">Drawn at one scale (4 px = 1 in). Checked 2026-12-12.</text></g></svg>`;
const estSvg = `<svg viewBox="0 0 640 280" role="img" aria-label="Bar chart building an estimate from 7.20 million dollars direct cost through general conditions, overhead and profit, contingency and escalation to 9.62 million dollars, above a 9.20 million dollar budget line">
<g class="dg-text" font-size="11">
${[["Direct cost", "", 0, 7.2], ["General", "conditions 8%", 7.2, 0.576], ["Overhead &", "profit 6%", 7.776, 0.467], ["Design", "contingency 10%", 8.243, 0.824], ["Escalation", "18 mo @ 4%/yr", 9.067, 0.549]].map(([t1, t2, b, h], i) => { const y = (v) => 230 - v * 20, x = 60 + i * 110; return `<rect x="${x}" y="${y(b + h)}" width="78" height="${h * 20}" class="${i ? "dg-accent2" : "dg-soft"}" stroke="currentColor"/><text x="${x + 39}" y="248" text-anchor="middle" font-size="10">${t1}</text><text x="${x + 39}" y="261" text-anchor="middle" font-size="10">${t2}</text><text x="${x + 39}" y="${y(b + h) - 5}" text-anchor="middle">${i ? "+" : ""}${h.toFixed(2)}</text>`; }).join("")}
<line x1="50" y1="${230 - 9.2 * 20}" x2="620" y2="${230 - 9.2 * 20}" stroke="currentColor" stroke-dasharray="6 3"/><text x="60" y="${230 - 9.2 * 20 - 5}">budget $9.20M</text>
<text x="620" y="20" text-anchor="end" font-weight="700">estimate $9.62M (4.5% over)</text><text x="20" y="20">$ millions</text></g></svg>`;
const docs = L("pdd-docs");
if (docs) docs.body += `
<h3 id="pdx-site">Site documentation in depth</h3>
<p>Site drawings tell the contractor how the ground will change. The <strong>grading plan</strong> overlays proposed contours (solid) on existing contours (dashed), with <strong>spot elevations</strong> wherever a contour cannot be precise enough: door thresholds, top and bottom of ramps and curbs, drain rims, high and low points. Slopes are shown with an arrow and a percentage. The <strong>utility plan</strong> shows each line’s size, material, slope and <strong>invert</strong> (the inside bottom of the pipe) at every structure.</p>
${FIG(gradeSvg, "Grading plan conventions: existing contours dashed, proposed solid, spot elevations at critical points, slope arrows draining away from the building.")}
${WX({ title: "Spot elevations, slope away from the building and a sewer invert", problem: "Set grades next to the building and the invert of a sanitary line.",
  given: "Finished floor 100.00; finish grade at the wall 6 in below the floor; required fall away from the foundation 5% for the first 10 ft (check the adopted code); a 6 in sanitary pipe leaves the building at invert 96.20 and runs 120 ft at 2% to a manhole; contours 102 and 104 are 40 ft apart.",
  assume: "Elevations in feet. Slope = rise ÷ run. Linear interpolation between contours.",
  steps: ["Grade at the wall = 100.00 − 0.50 = <b>99.50</b>.", "Fall over 10 ft at 5% = 0.05 × 10 = 0.50 ft, so grade 10 ft out must be <b>99.00 or lower</b>.", "Pipe drop = 0.02 × 120 = 2.40 ft; invert at the manhole = 96.20 − 2.40 = <b>93.80</b>.", "A point 10 ft from contour 102 toward 104: 102 + 2 × (10 ÷ 40) = <b>102.50</b>."],
  result: "Grade 99.50 at the wall and 99.00 or lower 10 ft out; manhole invert 93.80; interpolated spot 102.50.", interpret: "The manhole invert must be below the building invert by at least the drop, or the line cannot drain by gravity: check it before the site plan is fixed.",
  errors: "Measuring slope along the contour instead of across it; giving the pipe’s top elevation as the invert; reading a dashed contour as proposed." })}
${TRAPS(["Existing contours are dashed and proposed are solid; a contour that moves shows where cut or fill happens.", "Contours never cross; where they bunch together the ground is steep.", "Contour Vs point uphill in a swale or valley and downhill on a ridge.", "An invert is the inside bottom of the pipe, the elevation that controls flow."])}
${ONEXAM("Grading items ask for a slope or a spot elevation, whether a sidewalk exceeds accessible slopes, which sheet carries an invert, or how a proposed contour should be drawn to drain water away from an entrance.")}
${LINKS([["pa-site", "PA: reading topography"], ["ppd-siting", "PPD: siting and drainage"], ["pdd-docs", "PDD: drawing set organization"]])}

<h3 id="pdx-changes">Documenting changes: which instrument, when</h3>
<p>Once documents are issued, every change needs a record that says what changed, why, who authorized it and how it affects cost and time. The instrument depends on the phase.</p>
<table class="tbl"><thead><tr><th>Phase</th><th>Instrument</th><th>Prepared by</th><th>Changes cost or time?</th><th>Becomes part of</th></tr></thead><tbody>
<tr><td>Before issue</td><td>Revised sheets; log in the drawing list</td><td>Architect</td><td>No contract yet</td><td>The set being issued</td></tr>
<tr><td>Bidding</td><td>Addendum</td><td>Architect</td><td>Bidders price it</td><td>The bidding documents, then the contract</td></tr>
<tr><td>Construction, no cost or time change</td><td>Architect’s supplemental instructions (ASI) / order for a minor change</td><td>Architect</td><td>No (if it does, the contractor must say so before proceeding)</td><td>The contract record</td></tr>
<tr><td>Construction, agreed change</td><td>Change order</td><td>Architect; signed by owner, contractor and architect (A201 §7.2.1)</td><td>Yes</td><td>The contract</td></tr>
<tr><td>Construction, not yet agreed</td><td>Construction change directive</td><td>Architect; signed by owner and architect</td><td>Determined later</td><td>The contract</td></tr>
</tbody></table>
${FIG(changeSvg, "On the drawings: cloud the change, tag it with a delta number, and log it in the title block’s revision list.")}
${TRAPS(["An addendum is issued during bidding; after the contract, the same change needs a change order, CCD or minor change.", "Do not erase an old revision cloud’s record from the revision block; issue logs are the audit trail if a claim arises.", "A late addendum that bidders cannot price may justify extending the bid date; the specification or the owner’s procurement rules set the minimum lead time."])}
${ONEXAM("Questions describe a change at a stated phase and ask for the instrument, who signs it, how to mark the drawings, or what to do when a change arrives too close to bid day.")}
${LINKS([["ce-admin", "CE: change orders and CCDs"], ["pjm-contracts", "PjM: contract family"], ["ce-changes", "CE: changes in the work"]])}

<h3 id="pdx-access">Accessibility at the detail level: the toilet room</h3>
<p>Accessible design is checked at plan scale (routes, door clearances, turning space) and again at detail scale, where an inch matters. The water closet is the classic detail: its position, clear floor space and grab bars are fixed by the 2010 ADA Standards, and a single misplaced fixture can fail the room.</p>
${FIG(wcSvg, "Accessible water closet: clearance, centerline and grab bars (2010 ADA Standards §604).")}
<table class="tbl"><thead><tr><th>Element</th><th>Requirement</th><th>2010 ADA Standards</th></tr></thead><tbody>
<tr><td>Water closet centerline</td><td>16–18 in from the side wall or partition</td><td>§604.2</td></tr>
<tr><td>Clearance</td><td>60 in min. from the side wall × 56 in min. from the rear wall</td><td>§604.3.1</td></tr>
<tr><td>Side-wall grab bar</td><td>42 in min. long; starts 12 in max. from the rear wall; extends 54 in min. from the rear wall</td><td>§604.5.1</td></tr>
<tr><td>Rear-wall grab bar</td><td>36 in min. long; 12 in min. toward the side wall, 24 in min. toward the transfer side</td><td>§604.5.2</td></tr>
<tr><td>Grab bar height</td><td>33–36 in to the top of the gripping surface</td><td>§609.4</td></tr>
</tbody></table>
${WX({ title: "Checking a single-user toilet room plan", problem: "Does the plan comply?", given: "Room 5 ft 0 in wide × 7 ft 0 in deep (inside faces); water closet centerline 18 in from the side wall; lavatory placed on the side wall opposite the water closet, 40 in from the rear wall.",
  assume: "Single-user public toilet room; the 2010 ADA Standards apply. (A lavatory may overlap the clearance only in residential dwelling units.)",
  steps: ["Width available = 60 in → meets the 60 in clearance width exactly.", "Centerline 18 in → within 16–18 in.", "Clearance depth required = 56 in from the rear wall; the lavatory sits 40 in from the rear wall, so it is <b>inside</b> the 60 × 56 in clearance.", "Fixtures may not be within the required water closet clearance outside residential units → <b>fails</b>."],
  result: "Move the lavatory beyond 56 in from the rear wall, or lengthen the room, so the clearance is unobstructed.", interpret: "Detail-level checks need the actual dimensions; a plan that “looks big enough” can fail by one fixture.",
  errors: "Measuring clearance from the fixture rather than from the walls; accepting a lavatory overlap that is allowed only in residential units." })}
${TRAPS(["Grab bar height is measured to the top of the gripping surface, not the centerline.", "The rear bar is offset: more of its length goes toward the open (transfer) side.", "State and local accessibility codes can be stricter than the federal standard; check both."])}
${ONEXAM("Detail items give a dimensioned plan or elevation and ask which element fails, or ask for a mounting height or clearance.")}
${LINKS([["ppd-access", "PPD: accessible design"], ["pdd-firerated", "PDD: detailing to code"]])}

<h3 id="pdx-estimate">Reviewing a construction cost estimate</h3>
<p>At construction documents the estimate is detailed: quantities measured from the drawings, priced by trade, then marked up. The architect’s job is not to re-estimate but to check that the estimate matches the documents and the budget, and to act when it does not. Read an estimate as a stack of layers, and question each.</p>
${FIG(estSvg, "Estimate build-up (example below): direct cost, general conditions, overhead and profit, design contingency and escalation, against the owner’s budget.")}
${WX({ title: "Is the CD estimate within budget?", problem: "Reconcile a CD estimate with the owner’s construction budget.", given: "Direct trade cost $7,200,000; general conditions 8%; contractor overhead and profit 6%; design contingency 10%; escalation 4% per year to the midpoint of construction, 18 months away; budget $9,200,000.",
  assume: "Each markup applies to the running subtotal, in the order listed; escalation is compounded: 1.04^1.5.",
  steps: ["General conditions: 7,200,000 × 0.08 = 576,000 → 7,776,000.", "Overhead and profit: 7,776,000 × 0.06 = 466,560 → 8,242,560.", "Design contingency: 8,242,560 × 0.10 = 824,256 → 9,066,816.", "Escalation: 1.04^1.5 = 1.0606 → 9,066,816 × 0.0606 = 549,413 → <b>$9,616,229</b>.", "Over budget by 9,616,229 − 9,200,000 = <b>$416,229</b> (4.5%)."],
  result: "About $416,000 over the $9.2M budget.", interpret: "Under B101 §6.5, when the architect’s estimate exceeds the owner’s budget, the architect recommends adjustments to size, quality or budget and the owner cooperates in making them. Options include value engineering, bid alternates, phasing or a budget increase; the owner decides, and the architect does not simply cut scope. (If bids exceed the budget at the end of construction documents, §6.6 lists the owner’s choices.)",
  errors: "Adding the percentages together (8 + 6 + 10 = 24%) instead of compounding; escalating only to the start of construction rather than the midpoint; treating contingency as savings to spend." })}
<table class="tbl"><thead><tr><th>Check</th><th>Question to ask</th></tr></thead><tbody>
<tr><td>Quantities</td><td>Do areas, counts and lengths match the current drawings (latest revisions)?</td></tr>
<tr><td>Unit costs</td><td>Are $/sf and unit prices reasonable for the region, market and quality specified?</td></tr>
<tr><td>Scope</td><td>Is anything in the drawings missing (site work, FF&amp;E by others, allowances)?</td></tr>
<tr><td>Markups</td><td>Are general conditions, overhead, profit and bonds stated and plausible?</td></tr>
<tr><td>Contingency and escalation</td><td>Does design contingency shrink as documents mature? Is escalation carried to the construction midpoint?</td></tr>
</tbody></table>
${TRAPS(["Design contingency is for unknowns in the design, not for owner changes in construction (that is the owner’s construction contingency).", "Escalation is carried to the midpoint of construction, when most money is spent.", "A lower estimate is not good news if it leaves out scope."])}
${ONEXAM("Expect an estimate summary exhibit with a budget, asking whether it aligns, which line is suspect, or which action is appropriate when it is over budget.")}
${LINKS([["ppd-integration", "PPD: evaluating cost"], ["pa-budget", "PA: budget and cost"], ["pjm-schedule", "PjM: budget tracking"]])}`;

ARE.LEARN_BATCHES = (ARE.LEARN_BATCHES || []).concat([{ id: "pdd-learn1", d: "2026-12-12", lessons: ["pdd-sizing", "pdd-docs"] }]);
})();
