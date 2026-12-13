/* ============================================================
   PA instruction, batch 1 (Claude, 2026-12-12). Expands the two thinnest PA lessons:
   - pa-building → pa-4.6 (system alternatives for program, budget and schedule) and pa-4.7 (reading
     programming graphics).
   - pa-existing → pa-4.2 (using reports, assessments and analyses to inform the program).
   Sources read this session: B101–2017 §3.1.2 (architect may rely on owner-furnished information),
   §4.1.1.1, .4 and .5 (programming, existing facilities surveys and site evaluation are Supplemental
   Services), §5.4 (owner furnishes surveys), §5.5 (owner furnishes geotechnical services) and §5.9 (owner
   furnishes tests and reports, including hazardous-materials tests).
   Span ranges, depth ratios and FCI thresholds are rules of thumb for preliminary comparison, labelled
   as such (internal review). Every number in the worked examples was recomputed.
   ============================================================ */
(function () {
const L = (id) => (ARE.LESSONS || []).find(l => l.id === id);
const WX = (o) => `<div class="wx"><div class="wx-h"><span class="eyebrow">Worked example</span><b>${o.title}</b></div>
<dl class="wx-g"><dt>Problem</dt><dd>${o.problem}</dd><dt>Given</dt><dd>${o.given}</dd></dl>
<ol class="wx-steps">${o.steps.map(s => `<li>${s}</li>`).join("")}</ol>
<dl class="wx-g"><dt>Result</dt><dd>${o.result}</dd><dt>What it means</dt><dd>${o.interpret}</dd><dt>Common errors</dt><dd>${o.errors}</dd></dl></div>`;
const TRAPS = (items) => `<div class="callout"><b>Misconceptions and exam traps</b><ul>${items.map(t => `<li>${t}</li>`).join("")}</ul></div>`;
const ONEXAM = (t) => `<p class="muted"><b>On the ARE:</b> ${t}</p>`;
const LINKS = (items) => `<p class="muted"><b>Connects to:</b> ${items.map(([h, t]) => `<a href="#lesson-${h}">${t}</a>`).join(" · ")}</p>`;
const FIG = (svg, cap) => `<figure class="figure">${svg}<figcaption>${cap}</figcaption></figure>`;

/* ---------- span ranges (rules of thumb) ---------- */
const SPANS = [
  ["Wood joists or I-joists", 10, 24, "≈ L/20"],
  ["Concrete flat plate", 15, 30, "≈ L/30 (PT ≈ L/40)"],
  ["Steel composite beams", 20, 45, "≈ L/20–L/24"],
  ["Glulam beams", 20, 60, "≈ L/20"],
  ["Open-web steel joists", 20, 60, "≈ L/20"],
  ["Long-span joists, trusses", 60, 150, "≈ L/10–L/15"],
];
const sx = (ft) => 200 + ft * 3;               // 3 px per ft from x = 200
const spanSvg = `<svg viewBox="0 0 700 290" role="img" aria-label="Typical economical span ranges for six framing systems, from wood joists at 10 to 24 feet up to long-span joists and trusses at 60 to 150 feet, with approximate depth-to-span ratios">
<g class="dg-text" font-size="11">
<text x="10" y="18" font-weight="700">Typical economical spans and depths (rules of thumb for early comparison)</text>
${[0, 30, 60, 90, 120, 150].map(f => `<line x1="${sx(f)}" y1="32" x2="${sx(f)}" y2="232" stroke="currentColor" stroke-opacity="0.18"/><text x="${sx(f)}" y="248" text-anchor="middle">${f} ft</text>`).join("")}
${SPANS.map(([n, a, b, r], i) => { const y = 40 + i * 32; return `<text x="10" y="${y + 14}">${n}</text><rect x="${sx(a)}" y="${y}" width="${(b - a) * 3}" height="20" rx="4" class="${i === 5 ? "dg-accent2" : "dg-soft"}" stroke="currentColor"/><text x="${b > 100 ? sx(a) + 8 : sx(b) + 6}" y="${y + 14}">${a}–${b} ft · depth ${r}</text>`; }).join("")}
<text x="10" y="270" font-size="10">Depth = member or slab depth; L = span. Varies with load, spacing, fire rating.</text>
<text x="10" y="284" font-size="10">Use to compare options in programming; the engineer sizes members.</text></g></svg>`;

/* ---------- adjacency matrix and bubble diagram ---------- */
const SP = [["W", "Waiting", 800], ["R", "Reception", 200], ["E", "Exam rooms", 1200], ["S", "Staff work", 400], ["B", "Lab", 300]];
const REL = { "W-R": "●", "R-E": "○", "E-S": "●", "E-B": "●", "W-S": "×", "R-S": "○", "W-B": "×" };
const cell = 34, mx = 120, my = 48;
const matrix = SP.map(([k, n, a], i) => `<text x="10" y="${my + i * cell + 22}">${k} ${n}</text><text x="${mx + i * cell + cell / 2}" y="${my - 8}" text-anchor="middle" font-weight="700">${k}</text>` +
  SP.map(([k2], j) => { const x = mx + j * cell, y = my + i * cell; if (j <= i) return `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.25"/>`;
    const r = REL[k + "-" + k2] || REL[k2 + "-" + k] || ""; return `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" fill="none" stroke="currentColor" stroke-opacity="0.45"/><text x="${x + cell / 2}" y="${y + 22}" text-anchor="middle" font-size="15">${r}</text>`; }).join("")).join("");
const BUB = { W: [430, 150, 25], R: [500, 85, 13], E: [590, 150, 31], S: [650, 62, 18], B: [670, 228, 16] };
const link = (a, b, k) => { const [x1, y1] = BUB[a], [x2, y2] = BUB[b]; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="${k === "●" ? 5 : k === "○" ? 1.5 : 1.5}" ${k === "×" ? 'stroke-dasharray="4 4" stroke-opacity="0.6"' : ""}/>`; };
const bubbles = Object.entries(REL).map(([p, k]) => link(...p.split("-"), k)).join("") +
  Object.entries(BUB).map(([k, [x, y, r]]) => `<circle cx="${x}" cy="${y}" r="${r}" class="dg-soft" stroke="currentColor"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-weight="700">${k}</text>`).join("");
const adjSvg = `<svg viewBox="0 0 720 300" role="img" aria-label="Adjacency matrix for a five-space clinic and the bubble diagram drawn from it: thick lines for required adjacencies, thin lines for desirable ones and dashed lines for separations">
<g class="dg-text" font-size="11">
<text x="10" y="18" font-weight="700">1 · Adjacency matrix</text><text x="400" y="18" font-weight="700">2 · Bubble diagram drawn from it</text>
${matrix}
<text x="10" y="236">● required  ○ desirable  × keep apart  (blank: no requirement)</text>
<text x="10" y="254">Areas (nsf): W 800 · R 200 · E 1,200 · S 400 · B 300</text>
${bubbles}
<text x="400" y="272">Circle size ∝ area · thick = required</text>
<text x="400" y="286">thin = desirable · dashed = keep apart</text></g></svg>`;

/* ---------- reports to decisions ---------- */
const RPT = [
  ["Boundary and topographic survey", "Owner furnishes (B101 §5.4)", "Buildable area, grading, utilities"],
  ["Geotechnical report", "Owner furnishes (B101 §5.5)", "Foundation type, cost, basement"],
  ["Phase I / Phase II ESA", "Owner + env. consultant", "Buy the site? Remediation cost, time"],
  ["Hazardous materials survey", "Owner (B101 §5.9 tests)", "Abatement scope, cost, sequence"],
  ["Facility condition assessment", "Owner or consultant", "Renovate or replace; base scope"],
  ["Code and zoning analysis", "Architect", "Occupancy, type, upgrades, area"],
];
const rptSvg = `<svg viewBox="0 0 720 300" role="img" aria-label="Six reports and who furnishes them, each feeding a programming decision: survey, geotechnical report, environmental site assessment, hazardous materials survey, facility condition assessment, and code and zoning analysis">
<g class="dg-text" font-size="11">
<text x="10" y="18" font-weight="700">Report</text><text x="250" y="18" font-weight="700">Who provides it</text><text x="470" y="18" font-weight="700">Programming decision it informs</text>
${RPT.map(([a, b, c], i) => { const y = 30 + i * 42; return `<rect x="10" y="${y}" width="225" height="32" rx="5" class="${i === 5 ? "dg-accent2" : "dg-soft"}" stroke="currentColor"/><text x="18" y="${y + 20}" font-weight="700">${a}</text>
<text x="250" y="${y + 20}">${b}</text><line x1="440" y1="${y + 16}" x2="462" y2="${y + 16}" stroke="currentColor" marker-end="url(#pax-ar)"/><text x="470" y="${y + 20}">${c}</text>`; }).join("")}
<defs><marker id="pax-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
<text x="10" y="290" font-size="10">Architect may rely on owner data (B101 §3.1.2) but must report errors it finds.</text></g></svg>`;

/* ================= pa-building ================= */
const bld = L("pa-building");
if (bld) bld.body += `
<h3 id="pax-systems">Choosing system alternatives for the program, budget and schedule</h3>
<p>In programming you do not design the structure. You identify which <strong>families of systems</strong> fit the program, then compare them on the owner's priorities. The question is never "what is best?" but "what is best <em>for this program, budget and schedule</em>?"</p>
<p><strong>Start with what the program demands.</strong></p>
<ul>
<li><strong>Clear span:</strong> gyms, assembly halls and warehouses need long spans; offices need moderate, regular bays; housing tolerates short spans.</li>
<li><strong>Floor-to-floor height:</strong> a height limit or a tight cladding budget favours thin floor systems.</li>
<li><strong>Flexibility:</strong> labs and offices that change often favour steel, where new openings are easier than in post-tensioned slabs.</li>
<li><strong>Schedule:</strong> steel needs shop drawings and fabrication before erection; concrete can start on site sooner but cures floor by floor; prefabricated wood and panel systems close in quickly.</li>
<li><strong>Construction type and fire rating:</strong> combustible systems are limited in height and area by the building code; noncombustible systems cost more but allow larger buildings.</li>
<li><strong>Site:</strong> poor soil favours light framing; a congested urban site may favour precast or steel to shorten on-site work.</li>
</ul>
${FIG(spanSvg, "Typical span ranges. In programming, the span tells you which family to study; the depth tells you what it does to floor-to-floor height.")}
<table class="tbl"><thead><tr><th>Program</th><th>Systems usually studied first</th><th>Why</th></tr></thead><tbody>
<tr><td>Gymnasium, 100 ft clear</td><td>Long-span steel joists or trusses; glulam arches</td><td>Only long-span systems reach 100 ft economically</td></tr>
<tr><td>Mid-rise apartments</td><td>Light wood frame over a concrete podium; concrete flat plate</td><td>Short spans, thin floors, low cost; wood limited by construction type</td></tr>
<tr><td>Speculative office</td><td>Steel composite frame, 30–45 ft bays</td><td>Open, flexible floors; fast erection; easy future openings</td></tr>
<tr><td>Hospital or lab</td><td>Steel or concrete frame with generous floor-to-floor</td><td>Heavy MEP, vibration limits, frequent change</td></tr>
<tr><td>One-story retail</td><td>Steel joists and joist girders on steel columns, metal deck</td><td>Long, light roof spans at the lowest cost</td></tr>
</tbody></table>
${WX({ title: "Height limit: which floor system fits more stories?", problem: "An office building with 30 ft × 30 ft bays faces a 75 ft zoning height limit. Compare a steel composite frame with a post-tensioned (PT) flat plate.",
  given: "Ceiling height 9 ft 0 in (108 in); ceiling assembly 2 in; MEP zone below the structure 24 in; steel framing depth (beam plus slab) 24 in; PT flat plate about L/40. Assume equal floor-to-floor heights and ignore the parapet.",
  steps: ["PT slab thickness ≈ 30 ft × 12 ÷ 40 = 9 in", "Steel floor-to-floor = 108 + 2 + 24 + 24 = 158 in (13 ft 2 in)", "PT floor-to-floor = 108 + 2 + 24 + 9 = 143 in (11 ft 11 in)", "Height limit = 75 × 12 = 900 in", "Steel: 900 ÷ 158 = 5.7 → 5 stories; PT: 900 ÷ 143 = 6.3 → 6 stories"],
  result: "The PT flat plate fits <b>6 stories</b>, the steel frame <b>5</b>. At 18,000 gsf per floor that is 108,000 gsf against 90,000 gsf.",
  interpret: "Under a height limit, structural depth becomes rentable area. Even without a limit, 15 in less per floor means less cladding, less stair and shaft height, and lower energy loss. The trade-off: PT slabs are harder to penetrate later, and steel erects faster.",
  errors: "Rounding stories up (you cannot build 0.7 of a floor); comparing structure depth alone and forgetting the MEP zone; assuming the cheapest frame is the cheapest building." })}
${TRAPS(["\"Steel is always faster.\" Erection is fast, but shop drawings and fabrication take weeks before anything arrives on site.", "\"Pick the system with the lowest first cost.\" The owner's priorities may be schedule, flexibility or floor-to-floor height. Compare on the criteria the program sets.", "Wood framing is not only a cost decision; construction type limits its height and area.", "A 100 ft span is not reached by 'bigger joists'. It changes the system family."])}
${ONEXAM("Expect a program with a span, height limit, schedule or budget constraint and four systems. Eliminate those that cannot reach the span, then choose on the stated priority.")}
${LINKS([["ppd-systems", "PPD: building systems"], ["ppd-heightarea", "PPD: height and area"], ["pa-budget", "PA: budget"], ["pdd-sizing", "PDD: preliminary sizing"]])}

<h3 id="pax-graphics">Reading programming graphics</h3>
<p>Programming graphics turn a list of spaces into relationships the design can respect. Each graphic answers a different question. Read them in sequence:</p>
<table class="tbl"><thead><tr><th>Graphic</th><th>Question it answers</th><th>How to read it</th></tr></thead><tbody>
<tr><td>Adjacency matrix</td><td>How close must each pair of spaces be?</td><td>Each cell at the intersection of two rows gives the relationship: required, desirable, none, or keep apart</td></tr>
<tr><td>Bubble diagram</td><td>What clusters and sequences follow?</td><td>Circle size ∝ area; line weight = strength of relationship; dashed or crossed lines = separation</td></tr>
<tr><td>Blocking diagram</td><td>Does it fit a floor plate?</td><td>Rectangles at true area on an outline of the floor plate</td></tr>
<tr><td>Stacking diagram</td><td>Which department goes on which floor?</td><td>Floors in section, departments as bands of true area per floor</td></tr>
<tr><td>Flow diagram or process map</td><td>How do people, goods or patients move?</td><td>Arrows by sequence; separate lines for staff, public, clean and soiled</td></tr>
</tbody></table>
${FIG(adjSvg, "The matrix is the data; the bubble diagram is a first spatial reading of it. Exam rooms (E) sit between staff work (S) and the lab (B); waiting (W) is kept apart from staff and lab spaces.")}
${WX({ title: "Stacking a library on two floors", problem: "A two-story library has 12,000 gsf floor plates at 80% efficiency. Which departments go on the ground floor?",
  given: "Children's 3,800 nsf (ground floor, near entry); community room 1,800 nsf (ground floor, after-hours access); staff workroom 1,400 nsf (beside the circulation desk on the ground floor); adult collection 5,200 nsf; quiet study 2,400 nsf (away from children).",
  steps: ["Net capacity per floor = 12,000 × 0.80 = 9,600 nsf", "Ground floor must take children's + community + staff = 3,800 + 1,800 + 1,400 = 7,000 nsf ≤ 9,600 ✓", "Test adding the adult collection: 7,000 + 5,200 = 12,200 > 9,600 ✗", "Upper floor: adult + quiet study = 5,200 + 2,400 = 7,600 nsf ≤ 9,600 ✓"],
  result: "Ground: children's, community room, staff workroom (7,000 nsf). Upper: adult collection and quiet study (7,600 nsf). Total 14,600 of 19,200 nsf available.",
  interpret: "Fixed requirements place departments first; area then confirms or rejects. Putting quiet study upstairs also separates it from the children's area. The 4,600 nsf of slack is room for growth or a smaller floor plate.",
  errors: "Comparing net program area with gross floor plate (forgetting efficiency); placing by area alone and breaking a stated adjacency; ignoring after-hours access." })}
${TRAPS(["A bubble's size shows area; its position is a first guess, not a plan.", "A dashed or crossed line means \"keep apart\". Reading it as a weak adjacency reverses the requirement.", "Blocking is horizontal (on one floor); stacking is vertical (across floors).", "Stacking must use net capacity: gross floor area × efficiency."])}
${ONEXAM("Graphic items show a matrix, bubble or stacking diagram and ask which plan respects it, or which requirement a proposed layout violates. Check the 'required' and 'keep apart' relationships first.")}
${LINKS([["pa-program", "PA: programming and area"], ["ppd-integration", "PPD: integrating program and systems"]])}
`;

/* ================= pa-existing ================= */
const ex = L("pa-existing");
if (ex) ex.body += `
<h3 id="pax-reports">Turning reports and assessments into program decisions</h3>
<p>Reports are only useful when they change a decision. For each one, ask three things: <strong>who provides it, what it tells you, and which decision it should change</strong>. Under B101–2017 the owner furnishes the site survey (§5.4), geotechnical services (§5.5) and tests and reports such as hazardous-materials tests (§5.9). The architect may rely on that information (§3.1.2) but must tell the owner promptly about errors or inconsistencies it finds. Programming, existing-facilities surveys and site evaluation are <em>Supplemental Services</em> (§4.1.1.1, .4, .5): they are part of the architect's scope only if the agreement assigns them.</p>
${FIG(rptSvg, "Each report changes a specific decision. Read them together: conflicts between reports are often the most important finding.")}
<p><strong>Read reports together, not one at a time.</strong></p>
<ul>
<li><strong>A survey and a geotechnical report that disagree on grades</strong> must be reconciled by the consultants before foundations are priced.</li>
<li><strong>A facility condition assessment that rates the roof at end of life</strong>, combined with an energy goal, makes roof replacement plus insulation part of the base scope rather than a maintenance item.</li>
<li><strong>A hazardous-materials survey that finds asbestos in floor tile</strong> adds abatement cost and time before any demolition in those areas. That can change phasing if the building stays occupied.</li>
<li><strong>A change of occupancy in the code analysis</strong> can add structural and fire-protection upgrades that dwarf the planned interior work.</li>
</ul>
<p><strong>Facility condition index (FCI).</strong> Many owners summarize a condition assessment as FCI = cost of deferred maintenance and renewal ÷ current replacement value. Commonly used bands are below 0.05 good, 0.05–0.10 fair and above 0.10 poor. Owners set their own thresholds.</p>
${WX({ title: "Renovate or replace? Using the condition assessment", problem: "A school district asks whether to renovate a 1965 school for a new program or replace it.",
  given: "Deferred maintenance and renewal (from the FCA) $3.2M; current replacement value $16.0M; program alterations $4.1M; code upgrades triggered by the work $1.5M.",
  steps: ["FCI = 3.2 ÷ 16.0 = 0.20 → poor by common bands", "Total renovation = 3.2 + 4.1 + 1.5 = $8.8M", "Renovation ÷ replacement = 8.8 ÷ 16.0 = 55%"],
  result: "FCI 0.20; renovation at about <b>55%</b> of replacement value.",
  interpret: "That figure does not decide the question by itself. Present both options with what the renovation still cannot fix (floor-to-floor height, site, program fit), the life-cycle costs, the disruption, any historic value, and the embodied carbon kept by reuse. The owner decides.",
  errors: "Comparing only deferred maintenance with replacement (it omits program and code costs); treating a rule-of-thumb threshold as a rule; leaving out code upgrades the work itself triggers." })}
${TRAPS(["The architect does not commission the geotechnical report or the hazardous-materials survey under B101; the owner furnishes them.", "Relying on owner information is allowed, but ignoring an obvious error is not: B101 §3.1.2 requires prompt notice.", "Record drawings are not verified conditions. Field-verify before relying on them.", "A Phase I ESA reviews records and site history; sampling is Phase II."])}
${ONEXAM("Expect two or three report excerpts that point different ways, and a question about what to do first. The usual answer resolves the largest unknown (contamination, soil, structure) before design depends on it.")}
${LINKS([["pa-site", "PA: site analysis"], ["pa-budget", "PA: budget"], ["pcm-risk", "PcM: risk and responsibility"]])}
`;
})();
