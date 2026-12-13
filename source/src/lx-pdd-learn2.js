/* ============================================================
   PDD instruction, batch 2 (Claude, 2026-12-12): the project manual and specifications
   (pdd-specs → pdd-2.4, 3.1, 3.2, 3.3). Teaches organization (MasterFormat and SectionFormat),
   specification methods, coordination with drawings, and resolving conflicts.
   Sources: A201–2017 §1.1.1 (bidding requirements excluded unless enumerated), §1.2.1 (documents complementary) and §1.2.2 (organization does not control the
   division of work among trades), both read 2026-12-12. MasterFormat and SectionFormat structure is
   described from professional knowledge of CSI's published formats (not on hand): internal review.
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

const box = (x, y, w, h, t, sub, cls) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" class="${cls || "dg-soft"}" stroke="currentColor"/><text x="${x + 8}" y="${y + 16}" font-weight="700">${t}</text>${(sub || []).map((s, i) => `<text x="${x + 8}" y="${y + 34 + i * 17}" font-size="10">${s}</text>`).join("")}`;
const manualSvg = `<svg viewBox="0 0 700 330" role="img" aria-label="Project manual organization: procurement and contracting requirements in Division 00, then the specifications group with general requirements in Division 01 and technical divisions grouped by facility construction, services, site and process">
<g class="dg-text" font-size="11">
<text x="10" y="18" font-weight="700">The project manual</text>
${box(10, 30, 330, 125, "Procurement & contracting requirements", ["Division 00: invitation and instructions to bidders,", "bid form, agreement form, bonds,", "General Conditions (e.g., A201),", "Supplementary Conditions"], "dg-accent2")}
${box(360, 30, 330, 125, "General requirements", ["Division 01: summary, allowances (01 21 00),", "alternates (01 23 00), substitutions (01 25 00),", "submittals (01 33 00), quality (01 40 00),", "closeout (01 77 00) — apply to every section"])}
${box(10, 170, 160, 140, "Facility construction", ["Divisions 02–14", "03 concrete · 04 masonry", "05 metals · 06 wood", "07 thermal & moisture", "08 openings · 09 finishes"])}
${box(185, 170, 160, 140, "Facility services", ["Divisions 21–28", "21 fire suppression", "22 plumbing · 23 HVAC", "26 electrical", "27–28 comms, security"])}
${box(360, 170, 160, 140, "Site & infrastructure", ["Divisions 31–35", "31 earthwork", "32 exterior improvements", "33 utilities"])}
${box(535, 170, 155, 140, "Process equipment", ["Divisions 40–48", "(industrial facilities;", "rare in buildings)"])}
<text x="10" y="326" font-size="10">Organization after CSI MasterFormat. The drawings and the project manual together are the construction documents.</text></g></svg>`;
const sectionSvg = `<svg viewBox="0 0 700 220" role="img" aria-label="A specification section in three parts: Part 1 General, Part 2 Products, Part 3 Execution, with typical articles in each">
<g class="dg-text" font-size="11">
<text x="10" y="18" font-weight="700">Section 09 29 00 Gypsum Board — three parts (SectionFormat)</text>
${box(10, 30, 220, 180, "Part 1 General", ["summary and related sections", "references (ASTM standards)", "submittals", "quality assurance", "delivery, storage, handling", "warranty"], "dg-accent2")}
${box(240, 30, 220, 180, "Part 2 Products", ["manufacturers (or performance)", "materials: board types, Type X", "accessories, fasteners", "fabrication", "source quality control"])}
${box(470, 30, 220, 180, "Part 3 Execution", ["examination of substrates", "preparation", "installation, tolerances", "field quality control", "cleaning and protection"])}
</g></svg>`;

const specs = L("pdd-specs");
if (specs) specs.body += `
<h3 id="pdx-manual">How the project manual is organized, and why it matters</h3>
<p>The drawings show <em>what</em> goes <em>where</em>, and how much of it. The project manual says <em>what quality</em> and <em>how it is installed</em>. Together they are the construction documents; under A201–2017 §1.2.1 they are <strong>complementary</strong>, so a requirement in one binds as if it were in all. The manual has a predictable structure so that bidders, the contractor and the architect can all find the same requirement in the same place.</p>
${FIG(manualSvg, "The project manual: Division 00 sets the procurement and contract terms, Division 01 sets procedures for every section, and the technical divisions describe the work.")}
<table class="tbl"><thead><tr><th>Part of the manual</th><th>Who writes it</th><th>What it controls</th></tr></thead><tbody>
<tr><td>Bidding requirements (instructions, bid form)</td><td>Architect with the owner</td><td>How bids are prepared and submitted; not Contract Documents unless the Agreement lists them (A201 §1.1.1)</td></tr>
<tr><td>Agreement, General and Supplementary Conditions</td><td>Owner’s counsel and the architect</td><td>Rights and duties of owner and contractor; changes, payment, time, claims</td></tr>
<tr><td>Division 01 General Requirements</td><td>Architect</td><td>Procedures that apply to every section: submittals, substitutions, alternates, allowances, quality control, closeout</td></tr>
<tr><td>Technical sections (Divisions 02–49)</td><td>Architect and consultants</td><td>Products, materials and installation for each type of work</td></tr>
</tbody></table>
<p><strong>Why Division 01 matters:</strong> write a procedure once there instead of repeating it in every section. A technical section then says only what is special, for example additional submittals for a roofing system. If a technical section repeats Division 01 differently, the documents conflict.</p>
${FIG(sectionSvg, "Every section uses the same three parts. Part 1 is procedure, Part 2 is the product, Part 3 is how it is installed and checked.")}

<h3 id="pdx-methods">Four ways to specify</h3>
<table class="tbl"><thead><tr><th>Method</th><th>What you write</th><th>Strength</th><th>Risk</th><th>Typical use</th></tr></thead><tbody>
<tr><td>Descriptive</td><td>Materials, thicknesses, composition</td><td>Clear what to build</td><td>Designer owns the outcome; long to write</td><td>Custom work, assemblies the designer controls</td></tr>
<tr><td>Performance</td><td>Required results and how they are tested (e.g., water penetration at a stated pressure)</td><td>Encourages competition and innovation</td><td>Harder to verify; contractor gains design latitude</td><td>Curtain walls, systems with delegated design</td></tr>
<tr><td>Reference standard</td><td>Compliance with a published standard (ASTM, ANSI)</td><td>Short; uses tested industry criteria</td><td>Must know what the standard actually requires and which edition</td><td>Common materials (concrete, gypsum board, steel)</td></tr>
<tr><td>Proprietary</td><td>Named product(s). <em>Closed</em>: one product, no substitutions. <em>Open</em>: named products “or equal” under the substitution procedure</td><td>Precise; easy to verify</td><td>Closed specs limit competition; often not allowed on public work</td><td>Matching existing work; owner standards</td></tr>
</tbody></table>
${WX({ title: "Choosing a method for a public library’s curtain wall", problem: "A city library must be competitively bid. How should the curtain wall be specified?",
  given: "Public owner requires competition; the architect wants a specific appearance and proven water and air performance; the system will be engineered by the manufacturer (delegated design).",
  steps: ["A closed proprietary spec would name one system: it limits competition and is usually not allowed on public work. Rule it out.",
    "Appearance is controlled by the drawings: sightlines, mullion profiles and finishes shown and dimensioned.",
    "Performance governs what the drawings cannot: structural loads, deflection limits, air and water performance with test methods, thermal performance. Delegated design requires the manufacturer’s engineer to seal calculations and shop drawings.",
    "Reference standards define the tests (field water testing in Part 3, laboratory testing in Part 2).",
    "Optionally list three acceptable manufacturers that meet the performance (open proprietary) to set a quality level."],
  result: "A performance specification with reference-standard testing, drawings for appearance, and optionally several named manufacturers: competitive and verifiable.",
  interpret: "Most real sections mix methods. The skill the exam tests is knowing which method controls which risk.",
  errors: "Naming a single product on public work; writing performance criteria without a test method, so compliance cannot be proven." })}

<h3 id="pdx-coord">Coordinating specifications with drawings</h3>
<table class="tbl"><thead><tr><th>Put it on the drawings</th><th>Put it in the specifications</th></tr></thead><tbody>
<tr><td>Location, extent, dimensions, quantities</td><td>Quality, materials, products and standards</td></tr>
<tr><td>Relationships between parts (details)</td><td>Installation methods, tolerances, testing</td></tr>
<tr><td>Generic names keyed to the spec (“gypsum board, Type X”)</td><td>Procedures (submittals, mock-ups, warranties)</td></tr>
</tbody></table>
<ul>
<li><strong>Say it once, in the right place.</strong> Repeating a requirement in both invites them to drift apart. A drawing note that names a product, thickness or manufacturer is a frequent source of conflict.</li>
<li><strong>Use the same words.</strong> If the drawings say “fire-rated gypsum board” and the section says “Type X gypsum board”, make them match.</li>
<li><strong>Keynote to section numbers</strong> (e.g., 09 29 00.A1) so every drawing note points to the governing section.</li>
<li><strong>Organization does not divide the work.</strong> A201–2017 §1.2.2: how the specifications are divided into sections does not control how the contractor divides work among subcontractors.</li>
</ul>
${WX({ title: "A drawing note and a section disagree", problem: "During construction the contractor submits an RFI: wall type W4 (1-hour) on the drawings calls for “5/8 in gypsum board, Type X”, but Section 09 29 00, Part 2 lists only 1/2 in regular gypsum board.",
  given: "W4 is the rated enclosure of a mechanical room; the tested assembly listed on the wall-type schedule uses 5/8 in Type X board.",
  steps: ["A201 §1.2.1: the documents are complementary; the contractor provides what is reasonably inferable to produce the indicated result.",
    "The indicated result is a 1-hour rated wall built to a tested assembly, which requires 5/8 in Type X board.",
    "The architect answers the RFI: provide 5/8 in Type X board at W4 as drawn, and issue a correction to Section 09 29 00 (an ASI or supplemental instruction) adding Type X board.",
    "Check whether the correction affects cost or time; if the contractor says it does, process a change."],
  result: "Build the rated wall as the assembly requires; fix the specification so the documents agree.",
  interpret: "The question to ask is always: what result do the documents indicate, and what is needed to achieve it? Fire-resistance ratings and life safety dominate.",
  errors: "Assuming the specification always governs (A201 sets no general order of precedence; an agreement or Division 01 may); approving the cheaper product because it is listed in the section." })}
${TRAPS(["Part 2 of a section is Products; installation and field testing are Part 3.", "“Or equal” does not let the contractor decide equality: the architect evaluates substitutions under the Division 01 procedure.", "Alternates, allowances and unit prices are administered in Division 01, not scattered through technical sections.", "Bidding requirements guide bidders; under A201–2017 §1.1.1 they are not Contract Documents unless the Agreement lists them.", "Specifications must name the edition of each reference standard; “latest edition” is ambiguous."])}
${ONEXAM("Expect: which part of a section holds a requirement; which specification method suits a situation; where a procedure belongs (Division 01); how to resolve a drawing–specification conflict; and which section number fits a type of work.")}
${LINKS([["ce-admin", "CE: substitutions and submittals"], ["pjm-agreements", "PjM: Division 00 and the agreement"], ["pdd-docs", "PDD: documentation and changes"]])}`;

ARE.LEARN_BATCHES = (ARE.LEARN_BATCHES || []).concat([{ id: "pdd-learn2", d: "2026-12-12", lessons: ["pdd-specs"] }]);
})();
