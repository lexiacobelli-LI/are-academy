/* ============================================================
   CX (Phase 4): concept taxonomy for all six divisions.
   Division → NCARB objective → concept → lessons, questions, cases, flashcards.
   A question belongs to a concept only if (1) its primary objective is one of the concept's
   objectives and (2) its stem, correct answer or explanation matches the concept's terms.
   Pilot questions keep their explicit mapping (adapt.js P4.QCN / tags).
   Concept results are reported on their own and never award objective competency.
   ============================================================ */
(function () {
const P4 = ARE.P4; if (!P4) return;
const strip = (t) => String(t || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
const CONC = ARE.CONCEPTS;
const add = (id, name, objs, kw) => {
  const lessons = (ARE.LESSONS || []).filter(l => (l.obj || []).some(o => objs.includes(o))).map(l => [l.id, null]);
  CONC[id] = { id, name, objs, lessons, tags: [], kw: new RegExp(kw, "i"), auto: true };
};
/* PcM (in addition to the 11 pilot concepts) */
add("utilization", "Utilization and chargeable time", ["pcm-1.1", "pcm-2.1"], "utilization|billable|chargeable|non-billable");
add("staffing-capacity", "Staffing capacity and workload planning", ["pcm-1.1"], "staff|team member|hours|capacity|workload|assign|hire|backlog");
add("firm-finance-stmt", "Firm financial statements and ratios", ["pcm-2.1"], "net operating revenue|\\bNOR\\b|overhead rate|cash flow|accounts receivable|aging|profit|balance sheet|income statement|backlog");
add("firm-structure", "Business structures for a practice", ["pcm-4.1"], "\\bLLC\\b|\\bLLP\\b|partnership|corporation|sole proprietor|S corp|C corp|professional corporation|ownership");
add("ethics", "Professional ethics and conduct", ["pcm-1.3"], "ethic|conflict of interest|gift|code of (ethics|professional conduct)|disclos|misrepresent|credit for|NCARB.{0,20}rules");
add("standard-of-care", "Standard of care and negligence", ["pcm-1.4"], "standard of care|negligen|reasonabl|prudent|duty|warrant|guarantee");
add("insurance-liability", "Insurance and liability limits", ["pcm-2.2", "pcm-3.3"], "insurance|professional liability|indemnif|limitation of liability|statute of (limitation|repose)|claims-made|deductible|waiver of subrogation");
add("employment", "Employment law and the workplace", ["pcm-1.2"], "employ|overtime|FLSA|exempt|harass|OSHA|independent contractor|discriminat|ADA|benefit|wage");
add("practice-strategy", "Practice strategy and growth", ["pcm-2.3", "pcm-4.2"], "marketing|strateg|business plan|growth|diversif|niche|project type|succession|branding|market");
add("client-services", "Responding to client service requests", ["pcm-3.1"], "proposal|scope of services|request|client|RFP|qualifications|fee");
/* PjM */
add("critical-path", "Critical path, float and schedule logic", ["pjm-2.2"], "critical path|float|precedence|network|gantt|milestone|fast[- ]?track|duration|predecessor|activit");
add("work-plan", "Work plans, staffing hours and fee allocation", ["pjm-2.1", "pjm-1.2"], "work plan|staff|hours|team member|fee allocat|phase split|percent of (the )?fee|resource|workload");
add("earned-value", "Earned value and design-budget tracking", ["pjm-2.1", "pjm-4.1"], "earned value|\\bCPI\\b|estimate at completion|percent complete|spent|over ?budget|projected overrun|burn");
add("cost-control", "Construction budget control", ["pjm-4.1"], "estimat|budget|cost|value engineering|contingency|escalat|reconcil");
add("scope-change", "Scope changes and additional services", ["pjm-4.2", "pjm-3.1"], "additional service|scope|change|creep|authoriz|out of scope");
add("oa-agreement", "Owner–architect agreement duties", ["pjm-3.1", "pjm-3.4"], "B10[1-9]|owner[–-]architect|owner'?s consultant|owner'?s responsib|basic services|owner'?s (program|budget)|survey");
add("consultant-agreement", "Architect–consultant agreements", ["pjm-3.2"], "C40[1-9]|consultant");
add("oc-agreement", "Owner–contractor agreement terms", ["pjm-3.3"], "A10[1-9]|A201|owner[–-]contractor|contractor|guaranteed maximum|stipulated sum|cost of the work");
add("delivery-docs", "Documenting for a delivery method", ["pjm-4.3"], "design-?build|\\bCM\\b|construction manager|\\bIPD\\b|delivery|bridging|fast-?track|phased|bid package");
add("approvals", "Approvals from authorities having jurisdiction", ["pjm-4.4", "pjm-5.1"], "permit|\\bAHJ\\b|authorit(y|ies) having|building official|plan review|variance|approval|code|regulat|law");
add("quality-control", "Quality control and coordination reviews", ["pjm-5.2", "pjm-5.3", "pjm-5.4"], "quality|\\bQA\\b|\\bQC\\b|peer review|checklist|coordinat|constructab|review|design intent|integrity");
add("team-communication", "Team assembly and communication", ["pjm-1.1", "pjm-2.3"], "team|communicat|meeting|minutes|transmittal|select|qualificat|consultant|inform|notify|document");
/* PA */
add("site-climate", "Climate, sun and wind on a site", ["pa-1.1", "pa-1.2", "pa-3.1"], "\\bsun|solar|wind|climate|microclimate|orientation|prevailing|shade|shadow|daylight");
add("topography-drainage", "Topography, slope and drainage", ["pa-1.2", "pa-3.1", "pa-3.3"], "slope|contour|topograph|drainage|\\bgrade|flood|watershed|runoff|elevation");
add("soils-geotech", "Soils and geotechnical findings", ["pa-1.2", "pa-3.2", "pa-4.2"], "soil|geotech|bearing|boring|water table|expansive|bedrock|\\brock\\b|fill");
add("site-ecology", "Site ecology and sustainable use of site resources", ["pa-1.3", "pa-1.1"], "wetland|habitat|tree|vegetat|stormwater|rainwater|heat island|sustainab|brownfield|ecolog|native|pervious");
add("zoning-envelope", "Zoning: FAR, setbacks, height and coverage", ["pa-2.2", "pa-2.1"], "zoning|\\bFAR\\b|floor area ratio|setback|height limit|coverage|overlay|parking|variance|nonconforming|use permit|density");
add("local-requirements", "Local and site-specific requirements", ["pa-2.3"], "historic|covenant|easement|deed|right[- ]of[- ]way|utilit|local|landmark|design review|restriction");
add("program-areas", "Program areas, net-to-gross and efficiency", ["pa-4.3", "pa-4.1"], "\\bnet\\b|gross|efficiency|assignable|program|square f(ee|oo)t|grossing|area");
add("adjacency", "Adjacencies and functional relationships", ["pa-4.4", "pa-4.7"], "adjacen|bubble|relationship|matrix|stacking|blocking|circulation|zoning diagram|proximity");
add("budget-feasibility", "Project budget, escalation and feasibility", ["pa-4.5"], "budget|escalat|soft cost|feasib|cost per|schedule|contingency|pro forma");
add("existing-buildings", "Existing and historic buildings", ["pa-4.1", "pa-4.2"], "existing|historic|rehabilitat|renovat|adaptive reuse|preservation|hazardous|asbestos|condition|Secretary of the Interior");
add("system-alternatives", "Structural and building system alternatives", ["pa-4.6"], "structural|frame|span|steel|concrete|wood|timber|load-?bearing|system|bay");
add("site-access", "Site access, accessible routes and parking", ["pa-3.1", "pa-2.1", "pa-3.3"], "accessib|ramp|\\bADA\\b|route|parking|entrance|vehicular|pedestrian");
add("site-reports", "Reading site reports and graphics", ["pa-3.2", "pa-3.3", "pa-4.7"], "report|survey|diagram|graphic|plan|map|study|assessment");
/* PPD */
add("occupant-load", "Occupant load", ["ppd-2.2", "ppd-2.3"], "occupant load|load factor|occupants");
add("egress", "Means of egress", ["ppd-2.2", "ppd-2.3"], "egress|exit|stair|corridor|travel distance|dead[- ]end|common path|door swing|separation distance");
add("construction-type", "Construction type, height, area and fire separation", ["ppd-2.2", "ppd-3.4", "ppd-2.3"], "construction type|type (I|II|III|IV|V)[AB]?\\b|allowable (height|area)|fire separation|fire-?resistance|fire wall|frontage|mixed (use|occupanc)");
add("accessibility-design", "Accessibility in building design", ["ppd-2.2", "ppd-2.3", "ppd-4.3"], "accessib|wheelchair|turning|clear floor|grab bar|\\bADA\\b|A117|ramp|reach range");
add("envelope-thermal", "Envelope heat transfer", ["ppd-3.4", "ppd-1.2", "ppd-5.3"], "U-?factor|R-?value|insulat|thermal|heat (loss|gain)|SHGC|glazing|envelope|conduct");
add("passive-strategies", "Passive design strategies", ["ppd-1.2", "ppd-4.4", "ppd-1.1"], "passive|daylight|shading|overhang|orientation|natural ventilation|thermal mass|solar|stack effect|cross[- ]ventilation");
add("structural-selection", "Choosing a structural system", ["ppd-3.2", "ppd-4.2"], "structur|span|beam|column|frame|shear wall|lateral|bearing|truss|deck|joist");
add("mep-selection", "Choosing mechanical, electrical and plumbing systems", ["ppd-3.1", "ppd-4.2"], "HVAC|mechanical|\\bVAV\\b|chiller|boiler|heat pump|duct|electrical|plumbing|air handl|radiant|DOAS");
add("special-systems", "Acoustics, lighting, conveying, fire suppression and security", ["ppd-3.3"], "acoustic|\\bSTC\\b|\\bNRC\\b|reverberat|lighting|security|elevator|conveying|sprinkler|fire suppression|communication");
add("site-planning", "Site planning, context and configuration", ["ppd-1.1", "ppd-1.3", "ppd-2.1", "ppd-4.1"], "\\bsite|context|neighbo|zoning|setback|configuration|massing|parking|orientation");
add("program-integration", "Integrating the program into the design", ["ppd-4.3", "ppd-5.1"], "program|adjacen|alternative|layout|plan|space");
add("cost-evaluation", "Evaluating design cost", ["ppd-5.1", "ppd-5.2", "ppd-5.3"], "cost|estimat|life[- ]cycle|payback|budget|alternative|value");
/* PDD */
add("control-layers", "Water, air, vapor and thermal control layers", ["pdd-2.3", "pdd-1.5", "pdd-1.1"], "air barrier|vapou?r|water[- ]resistive|control layer|dew ?point|condensation|flashing|rainscreen|drainage plane|weep");
add("roofing-waterproofing", "Roofing and below-grade waterproofing", ["pdd-1.5", "pdd-2.3"], "roof|membrane|waterproof|below[- ]grade|parapet|cricket|\\bdrain|scupper|dampproof");
add("fire-rated-detailing", "Fire-rated assemblies, penetrations and joints", ["pdd-4.1", "pdd-1.5"], "fire[- ]?rated|firestop|penetration|rated assembl|joint system|\\bUL\\b|fire damper|smoke|rating");
add("structural-sizing", "Sizing structural members", ["pdd-1.3"], "beam|load|moment|span|tributary|deflect|column|shear|depth|psf|plf");
add("mep-sizing", "Sizing MEP systems", ["pdd-1.2", "pdd-1.6"], "duct|\\bcfm\\b|pipe|fixture|water closet|electrical|panel|\\bamp|load|tonnage|riser|velocity");
add("specialty-integration", "Integrating specialty systems", ["pdd-1.4"], "acoustic|lighting|conveying|elevator|security|sprinkler|fire alarm|communication|audio");
add("systems-coordination", "Coordinating systems in the drawings", ["pdd-1.1", "pdd-1.6"], "coordinat|clash|ceiling|plenum|conflict|integrat|clearance|space for");
add("drawing-set", "Organizing and documenting the drawing set", ["pdd-2.1", "pdd-2.2", "pdd-2.4"], "drawing|sheet|section|detail|schedule|\\bplan|elevation|keynote|scale|site plan|grading|survey|title block|cross[- ]reference");
add("project-manual", "Project manual and specifications", ["pdd-3.1", "pdd-3.2", "pdd-3.3"], "specification|\\bspec|MasterFormat|division \\d|project manual|part [123]|performance|proprietary|descriptive|reference standard|general conditions|section");
add("change-documentation", "Documenting design changes", ["pdd-2.5"], "addend|change|revision|bulletin|cloud|delta|reissue");
add("regulatory-detailing", "Code and accessibility compliance at the detail level", ["pdd-4.1", "pdd-4.2"], "code|IBC|accessib|\\bADA\\b|A117|grab bar|guard|handrail|riser|tread|clear");
add("cost-alignment", "Checking estimates against the design", ["pdd-5.1"], "cost|estimat|takeoff|contingency|unit cost|budget");
/* CE */
add("bidding", "Bidding, bonds and contractor selection", ["ce-1.1", "ce-1.2"], "\\bbid|addend|prequalif|bond|low bidder|negotiat|substitution|selection|qualif");
add("cost-adjustment", "Alternates, allowances and adjusting cost", ["ce-1.3"], "alternate|value engineering|unit price|allowance|cost|deduct");
add("ca-role", "The architect's role during construction", ["ce-2.1"], "site visit|architect'?s role|construction phase|means and methods|safety|observ|interpret|duty|responsib");
add("conformance", "Conformance, testing and nonconforming work", ["ce-2.2", "ce-3.4"], "nonconform|defective|reject|test|inspect|correct|conform|uncover");
add("progress", "Measuring construction progress", ["ce-2.3"], "progress|schedule of values|percent complete|schedule|behind|delay");
add("rfi-asi", "RFIs and supplemental instructions", ["ce-3.1"], "\\bRFI|\\bASI|supplemental instruction|clarif|request for information|interpret");
add("submittals", "Submittal review", ["ce-3.2"], "submittal|shop drawing|sample|product data|mock-?up|test result|approv");
add("payment", "Applications for payment and retainage", ["ce-3.3"], "payment|retainage|G70[23]|certif|stored material|schedule of values");
add("changes-in-work", "Change orders, directives and minor changes", ["ce-3.1", "ce-1.3", "ce-3.3"], "change order|construction change directive|\\bCCD|minor change|G70[149]|adjustment|proposal request|price (for|on) a (proposed )?change");
add("claims-disputes", "Claims and disputes", ["ce-3.4", "ce-2.1"], "claim|dispute|initial decision maker|mediation|arbitrat|litigat");
add("closeout", "Substantial completion and closeout", ["ce-4.1"], "substantial completion|punch ?list|final completion|close-?out|warrant|record drawings|O&M|certificate of occupancy|final payment|G704|G706|G707");
add("performance-eval", "Commissioning and post-occupancy evaluation", ["ce-4.2"], "post[- ]occupancy|commission|performance|evaluat|energy|feedback|survey");

/* mapping: explicit pilot mapping first, then objective + term rule (cached per question) */
const base = P4.conceptsOf;
const textOf = (q) => strip((q.q || "") + " " + (Array.isArray(q.opts) ? [].concat(q.ans).map(i => q.opts[i] || "").join(" ") : "") + " " + (q.explain || ""));
P4.conceptsOf = (q) => {
  if (!q) return [];
  const b = base(q); if (b.length) return b;
  if (q._cx) return q._cx;
  const t = textOf(q);
  q._cx = Object.values(CONC).filter(c => c.auto && c.objs.includes(q.obj) && c.kw.test(t)).map(c => c.id).slice(0, 3);
  return q._cx;
};
/* coverage report for the quality page and tests */
P4.conceptCoverage = () => ARE.DIVISIONS.map(d => {
  const qs = ARE.E.questions.filter(q => q.div === d.id && !q.ai && !String(q.id).startsWith("ai-"));
  const cs = Object.values(CONC).filter(c => c.objs.some(k => k.startsWith(d.id + "-")));
  const objs = ARE.DIV[d.id].objectives.map(o => o.key);
  return { div: d.id, concepts: cs.length, questions: qs.length, mapped: qs.filter(q => P4.conceptsOf(q).length).length,
    objsWithConcept: objs.filter(k => cs.some(c => c.objs.includes(k))).length, objs: objs.length,
    thin: cs.filter(c => P4.conceptQs(c.id).length < 3).map(c => c.id) };
});
})();
/* division page: Division → section → objective → concepts → activities */
(function () {
const P4 = ARE.P4, E = ARE.E, H = ARE.H, esc = H.esc;
P4.conceptMap = (div) => {
  const d = ARE.DIV[div], CONC = ARE.CONCEPTS;
  const row = (c) => { const s = P4.concept(c.id), st = P4.CSTATUS[s.status] || [s.status, ""], n = P4.conceptQs(c.id).length, l = (c.lessons || [])[0];
    return `<li class="cx-c"><a class="cx-n" href="#concept-${c.id}">${esc(c.name)}</a><span class="cx-st cx-${s.status}" title="${esc(st[1])}">${esc(st[0])}</span><span class="muted mono cx-q">${n} q</span>
<span class="cx-a">${l && E.LMAP[l[0]] ? `<a class="btn small ghost" href="#lesson-${l[0]}">Lesson</a>` : ""}${n ? `<button class="btn small" data-act="conceptset" data-c="${c.id}">Practise</button>` : ""}</span></li>`; };
  return `<section class="stack cx-map"><h2>Concepts by objective</h2><p class="muted" style="max-width:75ch;margin:0">Each objective is broken into the concepts it tests. A concept's status comes from your independent answers on questions about it. It is shown for study planning only and never changes an objective's competency level.</p>
${d.sections.map(sec => `<details class="panel"><summary><b>Section ${sec.n}: ${esc(sec.name)}</b></summary>${sec.obj.map(([code]) => { const k = div + "-" + code, cs = Object.values(CONC).filter(c => c.objs.includes(k));
  return `<div class="cx-o"><div><span class="chip code">${code}</span> ${esc(ARE.OBJ[k].title)}</div>${cs.length ? `<ul class="cx-list">${cs.map(row).join("")}</ul>` : `<p class="muted" style="margin:4px 0 0">No concepts defined yet.</p>`}</div>`; }).join("")}</details>`).join("")}</section>`;
};
})();
/* ---------- performance: concept ↔ question index (Phase 10) ----------
   conceptsOf and conceptQs were recomputed by scanning the bank on every call (about 0.5 s per
   dashboard render with 82 concepts). Results are now cached per question and indexed per concept,
   rebuilt whenever the bank changes size (content packs, generated practice). Same results. */
(function () {
const P4 = ARE.P4, E = ARE.E; if (!P4) return;
const baseOf = P4.conceptsOf, baseQs = P4.conceptQs;
let stamp = -1, idx = null; const memo = new WeakMap();
const fresh = () => { const n = (E.questions || []).length; if (n !== stamp) { stamp = n; idx = null; } };
P4.conceptsOf = (q) => { if (!q) return []; fresh(); const m = memo.get(q); if (m && m.s === stamp && m.cn === q.cn) return m.v; const v = baseOf(q); memo.set(q, { s: stamp, cn: q.cn, v }); return v; };
P4.conceptQs = (cid) => { fresh();
  if (!idx) { idx = {}; E.questions.forEach(q => { if (q.case || q.ai || String(q.id).startsWith("ai-")) return; P4.conceptsOf(q).forEach(c => (idx[c] = idx[c] || []).push(q.id)); }); }
  return (idx[cid] || []).slice(); };
P4._conceptIndexCheck = (cid) => JSON.stringify(baseQs(cid)) === JSON.stringify(P4.conceptQs(cid));
})();
