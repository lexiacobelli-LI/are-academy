/* ABBREVIATIONS — every abbreviation used in the app, with its meaning.
   On each screen the first use in running text is spelled out ("construction manager (CM)"),
   and every use is marked so a tap or hover shows the meaning. Question stems are left exactly
   as written (the exam highlighter depends on them); each question card lists its abbreviations instead. */
(function () {
const L = [
// [abbreviation, meaning, category, plural meaning (optional)]
// Delivery, phases and project roles
["CM", "construction manager", "Delivery & contracts"],
["CMAR", "construction manager at risk", "Delivery & contracts"],
["CMc", "construction manager as constructor (CM at risk)", "Delivery & contracts"],
["GMP", "guaranteed maximum price", "Delivery & contracts"],
["DBB", "design-bid-build", "Delivery & contracts"],
["IPD", "integrated project delivery", "Delivery & contracts"],
["SD", "schematic design", "Delivery & contracts"],
["DD", "design development", "Delivery & contracts"],
["CD", "construction documents", "Delivery & contracts", "construction documents"],
["CA", "construction administration", "Delivery & contracts"],
["PM", "project manager", "Delivery & contracts"],
["OAC", "owner–architect–contractor", "Delivery & contracts"],
["RFI", "request for information", "Delivery & contracts", "requests for information"],
["ASI", "architect's supplemental instructions", "Delivery & contracts", "architect's supplemental instructions"],
["CCD", "construction change directive", "Delivery & contracts", "construction change directives"],
["IDM", "Initial Decision Maker", "Delivery & contracts"],
["RFP", "request for proposal", "Delivery & contracts", "requests for proposal"],
["RFQ", "request for qualifications", "Delivery & contracts", "requests for qualifications"],
["QBS", "qualifications-based selection", "Delivery & contracts"],
["VE", "value engineering", "Delivery & contracts"],
["QA", "quality assurance", "Delivery & contracts"],
["QC", "quality control", "Delivery & contracts"],
["POE", "post-occupancy evaluation", "Delivery & contracts", "post-occupancy evaluations"],
["O&M", "operations and maintenance", "Delivery & contracts"],
["FF&E", "furniture, fixtures and equipment", "Delivery & contracts"],
["BIM", "building information modeling", "Delivery & contracts"],
["CAD", "computer-aided design", "Delivery & contracts"],
["IT", "information technology", "Delivery & contracts"],
// Organizations, documents and exam
["AIA", "American Institute of Architects", "Organizations & exam"],
["CCDC", "Canadian Construction Documents Committee", "Organizations & exam"],
["NCARB", "National Council of Architectural Registration Boards", "Organizations & exam"],
["ARE", "Architect Registration Examination", "Organizations & exam"],
["AXP", "Architectural Experience Program", "Organizations & exam"],
["PcM", "Practice Management (ARE division)", "Organizations & exam"],
["PjM", "Project Management (ARE division)", "Organizations & exam"],
["PA", "Programming & Analysis (ARE division)", "Organizations & exam"],
["PPD", "Project Planning & Design (ARE division)", "Organizations & exam"],
["PDD", "Project Development & Documentation (ARE division)", "Organizations & exam"],
["CE", "Construction & Evaluation (ARE division)", "Organizations & exam"],
["CSI", "Construction Specifications Institute", "Organizations & exam"],
["AI", "artificial intelligence", "Organizations & exam"],
["CEO", "chief executive officer", "Organizations & exam"],
// Codes, standards and agencies
["IBC", "International Building Code", "Codes & standards"],
["IRC", "International Residential Code", "Codes & standards"],
["IEBC", "International Existing Building Code", "Codes & standards"],
["IECC", "International Energy Conservation Code", "Codes & standards"],
["IFC", "International Fire Code", "Codes & standards"],
["IMC", "International Mechanical Code", "Codes & standards"],
["IPC", "International Plumbing Code", "Codes & standards"],
["ICC", "International Code Council", "Codes & standards"],
["NEC", "National Electrical Code (NFPA 70)", "Codes & standards"],
["NFPA", "National Fire Protection Association", "Codes & standards"],
["ADA", "Americans with Disabilities Act", "Codes & standards"],
["AHJ", "authority having jurisdiction", "Codes & standards", "authorities having jurisdiction"],
["ASHRAE", "American Society of Heating, Refrigerating and Air-Conditioning Engineers", "Codes & standards"],
["ASCE", "American Society of Civil Engineers", "Codes & standards"],
["ASTM", "American Society for Testing and Materials (now ASTM International)", "Codes & standards"],
["ANSI", "American National Standards Institute", "Codes & standards"],
["UL", "Underwriters Laboratories", "Codes & standards"],
["AAMA", "American Architectural Manufacturers Association", "Codes & standards"],
["FGI", "Facility Guidelines Institute", "Codes & standards"],
["LEED", "Leadership in Energy and Environmental Design", "Codes & standards"],
["FEMA", "Federal Emergency Management Agency", "Codes & standards"],
["FAA", "Federal Aviation Administration", "Codes & standards"],
["FHA", "Fair Housing Act", "Codes & standards"],
["DOJ", "U.S. Department of Justice", "Codes & standards"],
["CFR", "Code of Federal Regulations", "Codes & standards"],
["OSHA", "Occupational Safety and Health Administration", "Codes & standards"],
["GSA", "General Services Administration", "Codes & standards"],
["ALTA", "American Land Title Association", "Codes & standards"],
["NSPS", "National Society of Professional Surveyors", "Codes & standards"],
["WUFI", "a hygrothermal (heat and moisture) modeling program", "Codes & standards"],
// Planning, zoning and code calculations
["FAR", "floor area ratio", "Planning & code"],
["GFA", "gross floor area", "Planning & code"],
["PUD", "planned unit development", "Planning & code"],
["ESA", "environmental site assessment", "Planning & code"],
["BFE", "base flood elevation", "Planning & code"],
["DFE", "design flood elevation", "Planning & code"],
["OL", "occupant load", "Planning & code"],
["NS", "nonsprinklered tabular value", "Planning & code"],
["S1", "sprinklered one-story tabular value", "Planning & code"],
["SM", "sprinklered multistory tabular value", "Planning & code"],
["S13R", "sprinklered (NFPA 13R system) tabular value", "Planning & code"],
["HT", "heavy timber", "Planning & code"],
["PCBs", "polychlorinated biphenyls", "Planning & code"],
// Building systems and envelope
["HVAC", "heating, ventilating and air conditioning", "Systems & envelope"],
["MEP", "mechanical, electrical and plumbing", "Systems & envelope"],
["VAV", "variable air volume", "Systems & envelope"],
["VRF", "variable refrigerant flow", "Systems & envelope"],
["DOAS", "dedicated outdoor air system", "Systems & envelope"],
["ACH", "air changes per hour", "Systems & envelope"],
["HDD", "heating degree days", "Systems & envelope"],
["SHGC", "solar heat gain coefficient", "Systems & envelope"],
["VT", "visible transmittance", "Systems & envelope"],
["CU", "coefficient of utilization", "Systems & envelope"],
["LLF", "light loss factor", "Systems & envelope"],
["DF", "daylight factor", "Systems & envelope"],
["LED", "light-emitting diode", "Systems & envelope"],
["STC", "sound transmission class", "Systems & envelope"],
["NRC", "noise reduction coefficient", "Systems & envelope"],
["IIC", "impact insulation class", "Systems & envelope"],
["RT60", "reverberation time (time for sound to drop 60 dB)", "Systems & envelope"],
["WRB", "water-resistive barrier", "Systems & envelope"],
["EIFS", "exterior insulation and finish system", "Systems & envelope"],
["EPDM", "ethylene propylene diene monomer (rubber roofing)", "Systems & envelope"],
["TPO", "thermoplastic polyolefin", "Systems & envelope"],
["PVC", "polyvinyl chloride", "Systems & envelope"],
["BUR", "built-up roofing", "Systems & envelope"],
["XPS", "extruded polystyrene", "Systems & envelope"],
["UV", "ultraviolet", "Systems & envelope"],
// Practice, finance and scheduling
["NOR", "net operating revenue", "Finance & scheduling"],
["DPE", "direct personnel expense", "Finance & scheduling"],
["DSE", "direct salary expense", "Finance & scheduling"],
["OH", "overhead", "Finance & scheduling"],
["WIP", "work in progress", "Finance & scheduling"],
["EV", "earned value", "Finance & scheduling"],
["PV", "planned value (in earned value); present value (in life-cycle cost)", "Finance & scheduling"],
["AC", "actual cost", "Finance & scheduling"],
["BAC", "budget at completion", "Finance & scheduling"],
["EAC", "estimate at completion", "Finance & scheduling"],
["CPI", "cost performance index", "Finance & scheduling"],
["SPI", "schedule performance index", "Finance & scheduling"],
["FV", "future value", "Finance & scheduling"],
["CPM", "critical path method", "Finance & scheduling"],
["ES", "early start", "Finance & scheduling"],
["EF", "early finish", "Finance & scheduling"],
["LS", "late start", "Finance & scheduling"],
["LF", "late finish (scheduling); linear feet (quantities)", "Finance & scheduling"],
["TF", "total float", "Finance & scheduling"],
["SWOT", "strengths, weaknesses, opportunities and threats", "Finance & scheduling"],
["ESOP", "employee stock ownership plan", "Finance & scheduling"],
// Business entities, insurance and employment law
["LLC", "limited liability company", "Business & law", "limited liability companies"],
["PLLC", "professional limited liability company", "Business & law"],
["LLP", "limited liability partnership", "Business & law", "limited liability partnerships"],
["PC", "professional corporation", "Business & law"],
["CGL", "commercial general liability", "Business & law"],
["GL", "general liability", "Business & law"],
["PL", "professional liability", "Business & law"],
["E&O", "errors and omissions", "Business & law"],
["WC", "workers' compensation (insurance); water closet (plumbing)", "Business & law"],
["FLSA", "Fair Labor Standards Act", "Business & law"],
["FMLA", "Family and Medical Leave Act", "Business & law"],
["ADEA", "Age Discrimination in Employment Act", "Business & law"],
["GINA", "Genetic Information Nondiscrimination Act", "Business & law"],
// Canadian practice and other bodies
["OBC", "Ontario Building Code", "Codes & standards"],
["SB", "Supplementary Standard (to the Ontario Building Code)", "Codes & standards"],
["AODA", "Accessibility for Ontarians with Disabilities Act", "Codes & standards"],
["OAA", "Ontario Association of Architects", "Organizations & exam"],
["RAIC", "Royal Architectural Institute of Canada", "Organizations & exam"],
["ExAC", "Examination for Architects in Canada", "Organizations & exam"],
["NMS", "National Master Specification", "Codes & standards"],
["NIBS", "National Institute of Building Sciences", "Codes & standards"],
["NIST", "National Institute of Standards and Technology", "Codes & standards"],
["ACI", "American Concrete Institute", "Codes & standards"],
["IES", "Illuminating Engineering Society", "Codes & standards"],
["NRCA", "National Roofing Contractors Association", "Codes & standards"],
["SPRI", "the single-ply roofing industry association (formerly Single Ply Roofing Institute)", "Codes & standards"],
["BSD", "Building Science Digest", "Codes & standards"],
["EEOC", "Equal Employment Opportunity Commission", "Business & law"],
["DOL", "U.S. Department of Labor", "Business & law"],
["IRS", "Internal Revenue Service", "Business & law"],
["PMI", "Project Management Institute", "Finance & scheduling"],
["PMBOK", "Project Management Body of Knowledge", "Finance & scheduling"],
["DB", "design-build", "Delivery & contracts"],
["CO", "change order (contracts); certificate of occupancy (permits)", "Delivery & contracts"],
["OFCI", "owner-furnished, contractor-installed", "Delivery & contracts"],
["GRUN", "gross, rentable, usable and net (area measurement)", "Planning & code"],
["CLT", "cross-laminated timber", "Systems & envelope"],
["CRI", "color rendering index", "Systems & envelope"],
["MRL", "machine-room-less (elevator)", "Systems & envelope"],
["PDF", "portable document format", "Organizations & exam"],
["QM", "quality management", "Delivery & contracts"],
// Units
["sf", "square feet", "Units"],
["nsf", "net square feet", "Units"],
["gsf", "gross square feet", "Units"],
["psf", "pounds per square foot", "Units"],
["psi", "pounds per square inch", "Units"],
["plf", "pounds per linear foot", "Units"],
["cfm", "cubic feet per minute", "Units"],
["fpm", "feet per minute", "Units"],
["fc", "footcandles", "Units"],
["lm", "lumens", "Units"],
["lbf", "pounds of force", "Units"],
["cf", "cubic feet", "Units"],
["cy", "cubic yards", "Units"],
["Btu/h", "British thermal units per hour", "Units"],
["Btu", "British thermal units", "Units"],
["ft-lb", "foot-pounds", "Units"],
["ft-kips", "foot-kips (1 kip = 1,000 lb)", "Units"],
["o.c.", "on center", "Units"],
];
const M = {}; L.forEach(([a, full, cat, pl]) => (M[a] = { a, full, cat, pl }));
ARE.ABBR = M;

/* The meaning to spell out in running text, chosen from the sentence where it is ambiguous.
   Returning null means "mark it, but don't spell it out here". */
function meaning(a, plural, ctx, before) {
  const e = M[a]; let f = e.full;
  if (a === "PV") f = /\bFV\b|present|discount|life-cycle|interest|\(1 ?\+ ?i\)/i.test(ctx) ? "present value" : "planned value";
  else if (a === "LF") f = /\d\s?$/.test(before) ? "linear feet" : "late finish";
  else if (a === "WC") f = /water closet|fixture|plumbing|lavator|urinal|per \d|women|men\b/i.test(ctx) ? "water closet" : "workers' compensation";
  else if (a === "PA") f = /\bPC\s*\/\s*$/.test(before) || /professional (corporation|association)/i.test(ctx) ? "professional association" : e.full;
  else if (a === "AC") f = /\bEV\b|CPI|earned|budget/i.test(ctx) ? "actual cost" : /HVAC|cool|unit|condition/i.test(ctx) ? "air conditioning" : "actual cost";
  else if (a === "PM" && /\d\s?$/.test(before)) return null;
  else if (a === "CO") f = /occup/i.test(ctx) ? "certificate of occupancy" : "change order";
  if (plural) f = e.pl || (/s$/.test(f) ? f : f + "s");
  return f;
}
function tipFor(a, ctx, before) {
  const f = meaning(a, false, ctx || "", before || "");
  return f && !/;/.test(f) ? f : M[a].full;
}

const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const UNITS = new Set(L.filter(x => x[2] === "Units").map(x => x[0]));
const keys = Object.keys(M).sort((x, y) => y.length - x.length);
const RX = new RegExp("(?<![A-Za-z0-9&])(" + keys.map(reEsc).join("|") + ")(s)?(?![A-Za-z0-9&])", "g");

const SKIP = "script,style,textarea,input,select,option,code,pre,svg,abbr,mark,kbd,.qstem,[data-noabbr],[contenteditable],.abbr-pop";
const MARK_ONLY = "h1,h2,h3,h4,h5,summary,button,a,label,th,.chip,.eyebrow,nav,.opt,.opts,.mono,.qmeta,.lnav,.ptabs,.rtabs,.tabs,.bnav,.toc,.lesson-toc,.p5-kpis,.xv-tabs,.xv-foot,.ex-uses";
const BLOCK = "p,li,td,th,dd,dt,div,section,blockquote,figcaption,summary,h1,h2,h3,h4,h5,label,button";

let defined = new Set();
function process(root) {
  if (!root || !root.querySelectorAll) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: n => (!n.nodeValue.trim() || !n.parentElement || n.parentElement.closest(SKIP)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
  });
  const nodes = []; let n; while ((n = walker.nextNode())) nodes.push(n);
  const seenBlock = new WeakMap();
  nodes.forEach(node => {
    const text = node.nodeValue; const par = node.parentElement;
    const block = par.closest(BLOCK) || par;
    const prev = seenBlock.get(block) || { t: "", node: null };
    const prior = prev.t;
    seenBlock.set(block, { t: prior + text, node });
    RX.lastIndex = 0; if (!RX.test(text)) return; RX.lastIndex = 0;
    const markOnly = !!par.closest(MARK_ONLY);
    const ctx = block.textContent || "";
    let out = "", last = 0, m, changed = false;
    while ((m = RX.exec(text))) {
      const a = m[1], plural = !!m[2] && !/s$/.test(a);
      if (m[2] && /s$/.test(a)) { continue; }
      const before = text.slice(0, m.index), after = text.slice(m.index + m[0].length);
      if (UNITS.has(a) && !(/\d[\d,.]*\s?$/.test(before) || /\(\s*$/.test(before) || /\bper\s$/.test(before) || /^\s*\)/.test(after) && /\(\s*$/.test(before))) continue;
      const word = m[0];
      const inParens = /\(\s*$/.test(before) && /^\s*\)/.test(after);
      const explainedAfter = /^\s*\(/.test(after) && (() => { const w = (M[a].full.split(/[\s,(]/)[0] || "").toLowerCase(); return w && after.replace(/^\s*\(/, "").toLowerCase().startsWith(w); })();
      const fullBefore = (prior + before).toLowerCase().slice(-140).includes(M[a].full.split(" (")[0].split(";")[0].toLowerCase());
      const titled = /\b[A-Z][a-z]+\s$/.test(before) && /^\s[A-Z][a-z]+/.test(after);
      const awkward = titled || /^\s*\(/.test(after) || /[\/-]$/.test(before) || /^[\/-]\w/.test(after) || (UNITS.has(a) && (/\bper\s$/.test(before) || /\(\s*[^)]*$/.test(prior + before)));
      let expand = !markOnly && !awkward && !defined.has(a) && !inParens && !explainedAfter && !fullBefore;
      const f = expand ? meaning(a, plural, ctx, before) : null;
      if (expand && !f) expand = false;
      if (inParens || explainedAfter || fullBefore || expand) defined.add(a);
      let pre = text.slice(last, m.index);
      const tip = esc(tipFor(a, ctx, before));
      const tag = `<abbr data-abbr="${esc(a)}" title="${tip}">${esc(word)}</abbr>`;
      if (expand) {
        // fix "a"/"an" in front, and capitalize at the start of a sentence
        let F = f.replace(/\s*\([^)]*\)/g, "");
        const fixArt = (str) => str.replace(/(^|[\s(])(a|an|A|An)(\s+)$/, (x, s, art, sp) => { const v = /^[aeiou]/i.test(F) ? "an" : "a"; return s + (art[0] === "A" ? v[0].toUpperCase() + v.slice(1) : v) + sp; });
        if (/^\s*$/.test(before) && prev.node && prev.node.isConnected && prev.node.nodeType === 3) prev.node.nodeValue = fixArt(prev.node.nodeValue);
        else pre = fixArt(pre);
        const preTrim = (prior + text.slice(0, m.index)).replace(/\s+$/, "");
        if (preTrim === "" || /[.!?:]$/.test(preTrim)) F = F[0].toUpperCase() + F.slice(1);
        const pp = prior + before, open = (pp.match(/\(/g) || []).length > (pp.match(/\)/g) || []).length;
        out += esc(pre) + (open ? `${esc(F)} [${tag}]` : `${esc(F)} (${tag})`);
      } else out += esc(pre) + tag;
      last = m.index + m[0].length; changed = true;
    }
    if (!changed) return;
    out += esc(text.slice(last));
    const span = document.createElement("span"); span.innerHTML = out;
    // inside flex or grid containers (chips, buttons) keep the text one item, or the container's gap splits it
    if (/flex|grid/.test(getComputedStyle(par).display)) { span.className = "abx"; node.replaceWith(span); return; }
    const frag = document.createDocumentFragment(); while (span.firstChild) frag.appendChild(span.firstChild);
    node.replaceWith(frag);
  });
  // question cards: list the abbreviations used in the stem and choices
  root.querySelectorAll(".qcard").forEach(card => {
    const stem = card.querySelector(".qstem"); if (!stem) return;
    const opts = card.querySelector(".opts");
    const txt = stem.textContent + " " + (opts ? opts.textContent : "");
    const found = []; let k; RX.lastIndex = 0;
    while ((k = RX.exec(txt))) { const a = k[1]; if (k[2] && /s$/.test(a)) continue; if (UNITS.has(a) && !/\d[\d,.]*\s?$/.test(txt.slice(0, k.index))) continue; if (!found.includes(a)) found.push(a); }
    let box = card.querySelector(":scope > .abbr-list");
    if (!found.length) { if (box) box.remove(); return; }
    const html = `<b>Abbreviations:</b> ${found.map(a => `${esc(a)} = ${esc(tipFor(a, txt, ""))}`).join("; ")}`;
    if (!box) { box = document.createElement("p"); box.className = "abbr-list muted"; box.setAttribute("data-noabbr", ""); stem.insertAdjacentElement("afterend", box); }
    if (box.innerHTML !== html) box.innerHTML = html;
  });
}

let obs = null, busy = false;
function run(reset) {
  const main = document.getElementById("main"); if (!main) return;
  if (reset) defined = new Set();
  busy = true; try { process(main); } catch (e) { console.warn("abbr", e); } busy = false;
  if (!obs && window.MutationObserver) {
    obs = new MutationObserver(muts => {
      if (busy) return; busy = true;
      try { muts.forEach(m => m.addedNodes.forEach(x => { if (x.nodeType === 1 && document.contains(x)) process(x); else if (x.nodeType === 3 && x.parentElement) process(x.parentElement); })); } catch (e) { console.warn("abbr", e); }
      obs.takeRecords(); busy = false;
    });
    obs.observe(main, { childList: true, subtree: true });
  }
}
ARE.abbrRun = run;

// tap or click an abbreviation to see its meaning (hover shows it too, through title)
let pop = null;
document.addEventListener("click", e => {
  const ab = e.target.closest && e.target.closest("abbr[data-abbr]");
  if (pop && (!ab || pop._for !== ab)) { pop.remove(); pop = null; }
  if (!ab || ab.closest("a,button")) return;
  pop = document.createElement("div"); pop.className = "abbr-pop"; pop._for = ab; pop.setAttribute("role", "tooltip");
  pop.innerHTML = `<b>${esc(ab.dataset.abbr)}</b> = ${esc(ab.title)}`;
  document.body.appendChild(pop);
  const r = ab.getBoundingClientRect(), w = Math.min(320, window.innerWidth - 16);
  pop.style.maxWidth = w + "px";
  const left = Math.max(8, Math.min(window.innerWidth - pop.offsetWidth - 8, r.left));
  pop.style.left = left + window.scrollX + "px"; pop.style.top = r.bottom + window.scrollY + 6 + "px";
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && pop) { pop.remove(); pop = null; } });
window.addEventListener("scroll", () => { if (pop) { pop.remove(); pop = null; } }, true);

// Reference → Abbreviations tab
ARE.abbrView = function (q) {
  q = (q || "").toLowerCase();
  const cats = Array.from(new Set(L.map(x => x[2])));
  const rows = L.filter(([a, f]) => !q || (a + " " + f).toLowerCase().includes(q));
  return `<div class="row"><input type="search" id="abq" placeholder="Search ${L.length} abbreviations" value="${esc(q)}" aria-label="Search abbreviations" style="min-width:240px" data-noabbr></div>
<p class="muted" style="font-size:.9rem">In lessons and explanations, each abbreviation is spelled out the first time it appears on a screen. After that, tap or hover over an underlined abbreviation to see its meaning. Question cards list the abbreviations they use.</p>
<div data-noabbr>${cats.map(c => { const rs = rows.filter(x => x[2] === c); if (!rs.length) return ""; return `<div class="panel stack"><h3>${esc(c)}</h3><div class="abbr-table">${rs.map(([a, f]) => `<div class="abbr-row"><b class="mono">${esc(a)}</b><span>${esc(f)}</span></div>`).join("")}</div></div>`; }).join("") || '<div class="empty">No abbreviations match.</div>'}</div>`;
};

const prevAfter = ARE.AFTER;
ARE.AFTER = (h) => { if (prevAfter) prevAfter(h); run(true); };
})();
