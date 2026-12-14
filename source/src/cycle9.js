/* ============================================================
   CYCLE9 (Phase 9): Diagnose → Learn → Understand → Apply → Evaluate → Correct → Retain → Reassess
   1. Diagram registry: every diagram has a stable id, title, concepts, objectives, purpose,
      assumptions, verification status and source location; reused in concept review,
      correction pathways and tutor links (rendered from one source, never copied).
   2. Concept review page (#concept-<id>): one place for explanation links, evidence, diagrams,
      formulas, misconceptions, recent mistakes, flashcards, practice and retention.
   3. Prerequisites and related concepts (including across divisions). Shown and used for
      recommendations only; never award competency.
   4. Correction pathway after a wrong answer: principle → likely misunderstanding → diagram or
      worked example → two different questions (not the missed one) → retention scheduled.
   5. More mistake reasons the learner can confirm (formula, units, drawing, contract, code,
      exception, assumption, time pressure).
   ============================================================ */
(function () {
const E = ARE.E, H = ARE.H, A = ARE.A, P4 = ARE.P4, esc = H.esc;
const strip = (t) => String(t || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const DAY = 864e5;
const C9 = ARE.C9 = {};

/* ---------- 1. diagram registry ---------- */
ARE.DIAGRAMS = ARE.DIAGRAMS || {};
C9.reg = (d) => { ARE.DIAGRAMS[d.id] = Object.assign({ verify: "Not reviewed", assumptions: "", concepts: [], objectives: [] }, ARE.DIAGRAMS[d.id] || {}, d); };
/* curated entries for diagrams written in curriculum batches; the svg is read from the lesson at render time */
C9.reg({ id: "dg-pcm-revenue-flow", title: "Where each dollar of gross revenue goes", lesson: "pcm-finance", el: "pf-fig", concepts: ["firm-finance-stmt", "break-even"], objectives: ["pcm-2.1"], purpose: "Separates pass-through costs from net operating revenue, then splits NOR into direct labor, overhead and profit.", assumptions: "Figures are the lesson's example firm; proportions are drawn to scale.", verify: "Figures recomputed (PcM batch 1)" });
C9.reg({ id: "dg-pcm-billing-rate", title: "From direct salary to a billing rate", lesson: "pcm-fees", el: "pf-rate-fig", concepts: ["billing-rate", "break-even"], objectives: ["pcm-3.1", "pcm-2.1"], purpose: "Shows salary, benefits, other overhead and profit stacking into one hourly rate, with break-even marked.", assumptions: "Overhead rate 1.60 measured on direct salary with benefits included; 15% profit on the rate.", verify: "Figures recomputed (PcM batch 1)" });
C9.reg({ id: "dg-pcm-pipeline", title: "Proposals, wins and backlog", lesson: "pcm-firm", el: "pfirm-fig", concepts: ["practice-strategy", "staffing-capacity"], objectives: ["pcm-2.3", "pcm-1.1"], purpose: "Links proposal volume and win rate to the backlog that keeps staff busy.", assumptions: "Steady state: fees earned evenly; won fees become backlog.", verify: "Figures recomputed (PcM batch 2)" });
/* every lesson's own diagram is registered automatically under its lesson's objectives */
(ARE.LESSONS || []).forEach(l => { if (!l.diagram) return; const id = "dg-lesson-" + l.id;
  if (!ARE.DIAGRAMS[id]) C9.reg({ id, title: (l.title || l.id) + " — lesson diagram", lesson: l.id, el: "s-fig", objectives: l.obj || [], purpose: "The lesson's main diagram.", verify: "Not individually reviewed", auto: true }); });
C9.diagramsFor = (cid) => { const c = ARE.CONCEPTS[cid]; if (!c) return [];
  const explicit = Object.values(ARE.DIAGRAMS).filter(d => d.concepts.includes(cid));
  return explicit.length ? explicit : Object.values(ARE.DIAGRAMS).filter(d => d.auto && d.objectives.some(o => c.objs.includes(o))).slice(0, 2); };
C9.svgOf = (d) => { const l = E.LMAP[d.lesson]; if (!l) return "";
  if (d.el === "s-fig") return l.diagram || "";
  const m = String(l.body || "").match(new RegExp(`<figure[^>]*id="${d.el}"[^>]*>([\\s\\S]*?)</figure>`)); return m ? m[1].replace(/<figcaption[\s\S]*?<\/figcaption>/, "") : ""; };
C9.diagramCard = (d) => `<figure class="panel dg-card" data-dg="${d.id}"><div class="dg-card-h"><b>${esc(d.title)}</b><span class="chip">${esc(d.verify)}</span></div><div class="figure">${C9.svgOf(d)}</div>
<figcaption class="muted" style="font-size:var(--t-sm)">${esc(d.purpose)}${d.assumptions ? " Assumptions: " + esc(d.assumptions) : ""} <button class="btn small ghost" data-act="gosec" data-lesson="${d.lesson}" data-sec="${d.el}">Open in the lesson</button></figcaption></figure>`;

/* pilot concept: point to the exact teaching sections written in PcM batch 1 */
if (ARE.CONCEPTS["break-even"]) ARE.CONCEPTS["break-even"].lessons = [["pcm-finance", "pf-why"], ["pcm-delivery", "pd-rate"], ["pcm-fees", "pf-cover"]];
if (ARE.CONCEPTS["billing-rate"]) ARE.CONCEPTS["billing-rate"].lessons = [["pcm-fees", "pf-cover"], ["pcm-delivery", "pd-rate"]];
if (ARE.CONCEPTS["staffing-capacity"]) ARE.CONCEPTS["staffing-capacity"].lessons = [["pcm-firm", "pfirm-strategy"], ["pcm-finance", "pf-why"]];
/* ---------- 2. prerequisites and related concepts ---------- */
ARE.CREL = ARE.CREL || {};
const rel = (id, pre, related) => ARE.CREL[id] = { pre: pre || [], rel: related || [] };
rel("break-even", ["firm-finance-stmt", "utilization"], ["billing-rate", "stipulated-sum", "hourly-cap", "earned-value", "cost-control"]);
rel("billing-rate", ["break-even"], ["hourly-cap", "work-plan"]);
rel("stipulated-sum", ["break-even"], ["scope-change", "oa-agreement"]);
rel("hourly-cap", ["billing-rate"], ["stipulated-sum", "earned-value"]);
rel("percentage-fee", [], ["cost-control", "budget-feasibility"]);
rel("utilization", [], ["staffing-capacity", "break-even"]);
rel("staffing-capacity", ["utilization"], ["work-plan", "practice-strategy"]);
rel("earned-value", ["work-plan"], ["break-even", "cost-control"]);
rel("work-plan", [], ["staffing-capacity", "critical-path", "earned-value"]);
rel("cm-types", [], ["gmp", "delivery-docs", "oc-agreement"]);
rel("gmp", ["cm-types"], ["oc-agreement", "cost-control"]);
rel("oc-agreement", [], ["payment", "changes-in-work", "claims-disputes", "ca-role"]);
rel("changes-in-work", ["oc-agreement"], ["scope-change", "cost-adjustment"]);
rel("payment", ["oc-agreement"], ["progress", "closeout"]);
rel("zoning-envelope", [], ["site-planning", "program-areas"]);
rel("site-climate", [], ["passive-strategies", "site-planning"]);
rel("passive-strategies", ["site-climate"], ["envelope-thermal"]);
rel("envelope-thermal", [], ["control-layers", "passive-strategies"]);
rel("control-layers", ["envelope-thermal"], ["roofing-waterproofing", "fire-rated-detailing", "conformance"]);
rel("structural-selection", [], ["structural-sizing", "system-alternatives"]);
rel("mep-selection", [], ["mep-sizing", "systems-coordination"]);
rel("occupant-load", [], ["egress"]);
rel("egress", ["occupant-load"], ["construction-type", "accessibility-design"]);
rel("project-manual", [], ["drawing-set", "submittals", "bidding"]);
rel("submittals", ["project-manual"], ["rfi-asi", "conformance"]);
C9.related = (cid) => { const r = ARE.CREL[cid] || { pre: [], rel: [] }; const back = Object.entries(ARE.CREL).filter(([k, v]) => v.rel.includes(cid) && !r.rel.includes(k)).map(([k]) => k);
  return { pre: r.pre.filter(x => ARE.CONCEPTS[x]), rel: r.rel.concat(back).filter(x => ARE.CONCEPTS[x] && x !== cid) }; };
const divOfC = (cid) => { const c = ARE.CONCEPTS[cid]; return c ? ARE.OBJ[c.objs[0]] && ARE.OBJ[c.objs[0]].div : null; };
/* weak prerequisite: assessed and showing a gap, or never assessed while the concept itself has a gap */
C9.weakPre = (cid) => { const s = P4.concept(cid); if (!s || s.status !== "gap") return null;
  return C9.related(cid).pre.find(p => { const ps = P4.concept(p); return ps && (ps.status === "gap" || ps.status === "none"); }) || null; };

/* ---------- 3. concept content gathered from existing lessons and questions ---------- */
C9.sections = (cid) => { const c = ARE.CONCEPTS[cid]; if (!c) return [];
  const out = []; (c.lessons || []).forEach(([lid, sec]) => { const l = E.LMAP[lid]; if (!l) return;
    let title = sec ? ((ARE.LSEC || {})[lid] || {})[sec] || "" : ""; if (!title && sec) { const m = String(l.body || "").match(new RegExp(`id="${sec}"[^>]*>([^<]+)`)); if (m) title = m[1]; }
    out.push({ lid, sec, title: title || l.title, lesson: l.title }); });
  return out; };
const kwTest = (c, t) => c.kw ? c.kw.test(t) : (c.tags || []).some(x => t.toLowerCase().includes(x.replace(/-/g, " ")));
C9.formulas = (cid) => { const c = ARE.CONCEPTS[cid]; if (!c) return []; const seen = new Set();
  return C9.sections(cid).flatMap(s => (E.LMAP[s.lid].formulas || []).map(f => ({ f, l: s.lid }))).filter(x => !seen.has(x.f.f) && seen.add(x.f.f) && (c.kw ? c.kw.test(x.f.name + " " + x.f.f) : true)).slice(0, 6); };
C9.misconceptions = (cid) => { const c = ARE.CONCEPTS[cid]; if (!c) return []; const seen = new Set();
  const fromLessons = C9.sections(cid).flatMap(s => E.LMAP[s.lid].mistakes || []).filter(m => c.kw ? c.kw.test(m) : true);
  const fromQ = P4.conceptQs(cid).flatMap(id => E.QMAP[id].misc || []);
  return fromLessons.concat(fromQ).filter(m => !seen.has(m) && seen.add(m)).slice(0, 6); };
C9.examples = (cid) => C9.sections(cid).filter(s => /class="wx"/.test(E.LMAP[s.lid].body || "") || (E.LMAP[s.lid].example && E.LMAP[s.lid].example.html)).map(s => s.lid).filter((v, i, a) => a.indexOf(v) === i);
C9.recentMistakes = (cid, n) => { const ids = new Set(P4.conceptQs(cid)); const latest = {};
  E.S.attempts.forEach(a => { if (ids.has(a.q)) latest[a.q] = a; });
  return Object.values(latest).filter(a => !a.ok).sort((x, y) => y.t - x.t).slice(0, n || 3).map(a => { const q = E.QMAP[a.q]; return { a, q, chosen: a.ch != null && q.opts ? q.opts[a.ch] : null, why: a.ch != null && Array.isArray(q.why) ? q.why[a.ch] : null }; }); };
C9.cards = (cid) => { const c = ARE.CONCEPTS[cid]; if (!c) return [];
  const own = (E.S.cards || []).filter(x => c.objs.includes(x.obj) && (c.kw ? c.kw.test(x.front + " " + x.back) : true));
  const gl = (E.glossary || []).filter(g => c.kw ? c.kw.test(g.term) : false).slice(0, 6).map(g => ({ front: g.term, back: g.def, gl: true }));
  return own.concat(gl).slice(0, 8); };

/* ---------- 4. concept review page ---------- */
C9.view = (cid, mode) => {
  const c = ARE.CONCEPTS[cid]; if (!c) return `<h1>Concept not found</h1><p><a href="#divisions">Back to divisions</a></p>`;
  const s = P4.concept(cid), st = P4.CSTATUS[s.status] || [s.status, ""], r = C9.related(cid), ret = (E.S.cret || {})[cid];
  const secs = C9.sections(cid), dgs = C9.diagramsFor(cid), fx = C9.formulas(cid), mis = C9.misconceptions(cid), rm = C9.recentMistakes(cid), cards = C9.cards(cid), ex = C9.examples(cid);
  const fix = mode === "fix" && H.UI.fix && H.UI.fix.c === cid ? H.UI.fix : null, fq = fix && E.QMAP[fix.q];
  const chip = (id) => { const x = ARE.CONCEPTS[id], xs = P4.concept(id), d = divOfC(id); return `<a class="chip" href="#concept-${id}">${esc(x.name)}${d && d !== divOfC(cid) ? ` <small>(${ARE.DIV[d].code})</small>` : ""} · ${esc((P4.CSTATUS[xs.status] || [xs.status])[0])}</a>`; };
  const weakPre = C9.weakPre(cid);
  return `<div class="stack c9">
<div><span class="eyebrow">Concept review · ${c.objs.map(k => H.objLabel(k)).join(", ")}</span><h1>${esc(c.name)}</h1>
<p class="muted" style="max-width:75ch">${c.objs.map(k => esc(ARE.OBJ[k].title)).join(" · ")}</p></div>
${fix && fq ? `<section class="panel c9-fix" aria-labelledby="fixH"><h2 id="fixH">Correcting a missed question</h2>
<ol class="c9-steps"><li><b>The principle.</b> ${fq.principle ? esc(fq.principle) + " " : ""}${strip(fq.explain)}</li>
${fix.why ? `<li><b>The likely misunderstanding.</b> You chose “${esc(strip(fix.chosen))}”. ${esc(strip(fix.why))}</li>` : `<li><b>The likely misunderstanding.</b> ${esc((A.MK[fix.k] || ["Not identified"])[0])}${fix.k ? "" : ": tell the app why you chose your answer to make the next step more useful."}</li>`}
<li><b>See it.</b> ${dgs.length ? "Study the diagram below" : ex.length ? "Work through the worked example linked below" : "Re-read the lesson section linked below"}, then come back.</li>
<li><b>Apply it to a different question.</b> <button class="btn small primary" data-act="c9apply" data-c="${cid}" data-q="${fq.id}">Two new questions on this concept</button></li>
<li><b>Retain it.</b> After you answer, a review of this concept is scheduled automatically; it will use a question you have not just seen.</li></ol></section>` : ""}
<section class="panel c9-ev"><h2>Your evidence</h2><p><span class="cx-st cx-${s.status}">${esc(st[0])}</span> ${esc(st[1])}</p>
<p class="muted" style="font-size:var(--t-sm)">${s.n ? `${s.n} independent answer${s.n === 1 ? "" : "s"} on ${s.distinct} question${s.distinct === 1 ? "" : "s"}${s.recentAcc != null ? `, ${Math.round(s.recentAcc * 100)}% recent accuracy` : ""}. ` : "No independent answers yet. "}${ret ? `Retention review ${ret.due <= Date.now() ? "<b>due now</b>" : "due " + H.fmtDate(ret.due)}.` : "No retention review scheduled yet."} Concept status guides study only; objective competency comes from objective-level evidence.</p>
<div class="row"><button class="btn primary" data-act="conceptset" data-c="${cid}" ${P4.conceptQs(cid).length ? "" : "disabled"}>Practise (${P4.conceptQs(cid).length} questions)</button>${ret && ret.due <= Date.now() ? `<button class="btn" data-act="retention">Retention review</button>` : ""}<button class="btn ghost" data-act="c9tutor" data-c="${cid}">✦ Ask the tutor about this concept</button></div></section>
${r.pre.length || r.rel.length ? `<section class="panel"><h2>Connections</h2>${weakPre ? `<p class="cap-warn">Your evidence on <b>${esc(ARE.CONCEPTS[weakPre].name)}</b>, which this concept builds on, is ${P4.concept(weakPre).status === "none" ? "missing" : "weak"}. Start there.</p>` : ""}
${r.pre.length ? `<p><b>Builds on:</b> ${r.pre.map(chip).join(" ")}</p>` : ""}${r.rel.length ? `<p><b>Related:</b> ${r.rel.map(chip).join(" ")}</p>` : ""}<p class="muted" style="font-size:var(--t-xs)">Studying a related concept, even in another division, does not count as evidence for this one.</p></section>` : ""}
<section class="panel"><h2>Learn</h2>${secs.length ? `<ul class="c9-list">${secs.map(x => `<li>${x.sec ? `<button class="btn small" data-act="gosec" data-lesson="${x.lid}" data-sec="${x.sec}">Read: ${esc(x.title)}</button>` : `<a class="btn small" href="#lesson-${x.lid}">Read: ${esc(x.lesson)}</a>`} <span class="muted">${esc(x.lesson)}</span></li>`).join("")}</ul>` : `<p class="muted">No lesson linked yet.</p>`}
${ex.length ? `<p><b>Worked examples:</b> ${ex.map(lid => `<button class="btn small ghost" data-act="r6go" data-lesson="${lid}" data-sel=".wx, #s-example">${esc(E.LMAP[lid].title)}</button>`).join(" ")}</p>` : ""}</section>
${dgs.length ? `<section class="stack"><h2>Diagrams</h2>${dgs.map(C9.diagramCard).join("")}</section>` : ""}
${fx.length ? `<section class="panel"><h2>Formulas</h2><ul class="c9-list">${fx.map(x => `<li><b>${esc(x.f.name)}:</b> <span class="mono">${esc(x.f.f)}</span>${x.f.note ? ` <span class="muted">${esc(x.f.note)}</span>` : ""}</li>`).join("")}</ul></section>` : ""}
${mis.length ? `<section class="panel"><h2>Common misconceptions</h2><ul class="c9-list">${mis.map(m => `<li>${esc(m)}</li>`).join("")}</ul></section>` : ""}
${rm.length ? `<section class="panel"><h2>Your recent mistakes</h2><ul class="c9-list">${rm.map(x => `<li><span>${esc(strip(x.q.q).slice(0, 140))}…</span>${x.chosen ? `<br><small>You chose: ${esc(strip(x.chosen))}${x.why ? " — " + esc(strip(x.why)) : ""}</small>` : ""}<br><button class="btn small ghost" data-act="c9fix" data-q="${x.q.id}">Correct this</button></li>`).join("")}</ul></section>` : ""}
${cards.length ? `<section class="panel"><h2>Flashcards and terms</h2><dl class="c9-cards">${cards.map(k => `<dt>${esc(k.front)}${k.gl ? " <small class=\"muted\">glossary</small>" : ""}</dt><dd>${esc(strip(k.back))}</dd>`).join("")}</dl></section>` : ""}
</div>`;
};

/* ---------- 5. correction pathway ---------- */
C9.fixFor = (qid) => { const q = E.QMAP[qid]; if (!q) return null; const cid = P4.conceptsOf(q)[0]; if (!cid) return null;
  const a = A.last(qid); const k = a && (a.mk || (A.infer(q, a) || {}).k);
  return { c: cid, q: qid, k, chosen: a && a.ch != null && q.opts ? q.opts[a.ch] : null, why: a && a.ch != null && Array.isArray(q.why) ? q.why[a.ch] : null }; };
C9.applyIds = (cid, missed) => { const used = [missed]; const ids = [];
  for (let i = 0; i < 2; i++) { const id = P4.reviewQ(cid, used.concat(ids)); if (id && id !== missed) ids.push(id); }
  if (ids.length < 2) A.similar(E.QMAP[missed], 4).filter(x => x !== missed && !ids.includes(x)).slice(0, 2 - ids.length).forEach(x => ids.push(x));
  return ids; };
Object.assign(ARE.ACTS, {
  c9fix: (t) => { const f = C9.fixFor(t.dataset.q); if (!f) return H.toast("This question is not linked to a concept yet; use the lesson link instead."); H.UI.fix = f; location.hash = "#concept-" + f.c + "~fix"; },
  c9apply: (t) => { const cid = t.dataset.c, ids = C9.applyIds(cid, t.dataset.q); if (!ids.length) return H.toast("No other questions on this concept yet.");
    const why = {}; ids.forEach(id => why[id] = "Correction: a different question on " + ARE.CONCEPTS[cid].name);
    H.startSession({ qids: ids, mode: "practice", title: "Correction · " + ARE.CONCEPTS[cid].name, why, correction: { c: cid, from: t.dataset.q } }); },
  c9tutor: (t) => { if (ARE.TUTOR && !ARE.TUTOR.blocked()) ARE.TUTOR.ask(`Explain the concept "${ARE.CONCEPTS[t.dataset.c].name}" and how it is tested, then ask me one question about it.`); }
});
/* route: #concept-<id> or #concept-<id>~fix */
const prevAfter = ARE.AFTER;
C9.route = (h) => { const m = /^concept-([a-z0-9-]+)(~fix)?$/.exec(h || ""); return m ? C9.view(m[1], m[2] ? "fix" : null) : null; };
ARE.AFTER = (h) => { if (prevAfter) prevAfter(h); };

/* ---------- 6. more mistake reasons ---------- */
Object.assign(A.MK, {
  formula: ["Wrong formula or method", "I used the wrong relationship or method"],
  units: ["Units or conversion", "I mixed units or converted wrongly"],
  drawing: ["Misread the drawing or exhibit", "I misread what the drawing or exhibit shows"],
  contract: ["Contract interpretation", "I misread who is responsible under the agreement"],
  code: ["Code application", "I applied the wrong code requirement or table"],
  exception: ["Missed an exception", "I applied the general rule where an exception applied"],
  assume: ["Unsupported assumption", "I assumed something the question didn't say"],
  time: ["Time pressure", "I rushed"]
});
/* recommendations for the new reasons: every item is a real destination */
const baseRecs = A.recs;
A.recs = (q, k) => { const out = baseRecs(q, k); const f = C9.fixFor(q.id);
  const review = f ? `<a class="btn small ghost" href="#concept-${f.c}">Concept review: ${esc(ARE.CONCEPTS[f.c].name)}</a>` : "";
  const fixBtn = f ? `<button class="btn small" data-act="c9fix" data-q="${q.id}">Correct this step by step</button>` : "";
  const extra = { formula: fixBtn, units: `<span class="muted" style="font-size:var(--t-sm)">Write the units next to every number in the worked steps above; most unit errors show up at once.</span>`, drawing: (q.lesson && E.LMAP[q.lesson] && E.LMAP[q.lesson].diagram) ? `<button class="btn small" data-act="gosec" data-lesson="${q.lesson}" data-sec="s-fig">Study the lesson diagram</button>` : "", contract: fixBtn, code: fixBtn, exception: `<span class="muted" style="font-size:var(--t-sm)">Re-read the rule and list its exceptions before choosing; the question likely turned on one.</span>`, assume: `<span class="muted" style="font-size:var(--t-sm)">Answer only from what the question states; if a fact is missing, the right answer usually doesn't need it.</span>`, time: `<button class="btn small ghost" data-act="pacedset" data-div="${q.div}">Timed set at exam pace</button>` }[k] || "";
  return [extra, ["concept", "repeat", "gap", "judgment"].includes(k) ? fixBtn : "", review].concat(out).filter(Boolean).filter((v, i, a) => a.indexOf(v) === i); };
/* tutor: concept review link (built from app data) */
if (ARE.R6) { const baseLinks = ARE.R6.links; ARE.R6.links = (ctx) => { const L = baseLinks(ctx); const q = ctx && ctx.q ? E.QMAP[ctx.q] : null; const cid = q ? P4.conceptsOf(q)[0] : null;
  if (cid) L.unshift({ t: "Concept review: " + ARE.CONCEPTS[cid].name, href: "#concept-" + cid }); return L.slice(0, 6); }; }
/* recommendations: a weak prerequisite comes first */
const baseRec = P4.recommend;
P4.recommend = (opts) => { const list = baseRec(opts); const seen = new Set();
  list.filter(r => r.concept && r.kind === "concept").forEach(r => { const p = C9.weakPre(r.concept); if (!p || seen.has(p)) return; seen.add(p);
    list.push({ id: "pre-" + p, kind: "prerequisite", pri: (r.pri || 60) + 2, title: `Start with ${ARE.CONCEPTS[p].name}`, concept: p, obj: ARE.CONCEPTS[p].objs[0], mins: 10,
      why: `You are struggling with ${ARE.CONCEPTS[r.concept].name}, which builds on ${ARE.CONCEPTS[p].name}, where your evidence is ${P4.concept(p).status === "none" ? "missing" : "weak"}.`,
      evidence: r.evidence, href: "#concept-" + p }); });
  return list.sort((a, b) => b.pri - a.pri).filter(r => !opts || !opts.maxMins || r.mins <= opts.maxMins); };
})();
/* ---------- 7. session summary (practice, review and correction sessions) ---------- */
(function () {
const E = ARE.E, H = ARE.H, P4 = ARE.P4, C9 = ARE.C9, esc = H.esc;
C9.summary = (s) => {
  if (!s || !s.done || s.mode === "exam" || s.mode === "case" || s.mode === "official") return "";
  const ids = s.qids.filter(id => E.QMAP[id]), assist = s.assist || {};
  const ind = ids.filter(id => !assist[id] && (s.checked || {})[id]), ok = ind.filter(id => E.grade(E.QMAP[id], s.resp[id]));
  const concepts = [...new Set(ids.flatMap(id => P4.conceptsOf(E.QMAP[id])))].filter(c => ARE.CONCEPTS[c]);
  const mins = Math.max(1, Math.round(((s.end || Date.now()) - s.start) / 60000));
  const ret = concepts.map(c => [c, (E.S.cret || {})[c]]).filter(([, r]) => r && r.due > Date.now());
  const weak = concepts.filter(c => ["gap", "limited"].includes(P4.concept(c).status));
  const next = (P4.recommend({}) || [])[0];
  const corr = s.correction && ARE.CONCEPTS[s.correction.c];
  return `<section class="panel stack c9-sum" id="c9sum"><h2>${corr ? "Correction result" : "Session summary"}</h2>
<div class="p5-kpis"><div><small>Time</small><b>${mins} min</b></div><div><small>Questions answered</small><b>${ids.filter(id => (s.checked || {})[id]).length}</b></div><div><small>Independent</small><b>${ind.length}</b><span class="muted">no hint, tutor or retry</span></div><div><small>Independent accuracy</small><b>${ind.length ? Math.round(ok.length / ind.length * 100) + "%" : "—"}</b></div></div>
${corr ? `<p>${ok.length === ind.length && ind.length ? `You answered ${ind.length === 1 ? "the new question" : "both new questions"} on <b>${esc(corr.name)}</b> correctly without help. That is new evidence; it will be checked again at the scheduled review.` : `<b>${esc(corr.name)}</b> still needs work: ${ind.length - ok.length} of ${ind.length} new question${ind.length === 1 ? "" : "s"} missed. <a href="#concept-${s.correction.c}">Review the concept</a> before trying again.`}</p>` : ""}
${concepts.length ? `<p><b>Concepts practised:</b> ${concepts.map(c => `<a href="#concept-${c}">${esc(ARE.CONCEPTS[c].name)}</a>`).join(", ")}</p>` : ""}
${weak.length ? `<p><b>Still weak or thin:</b> ${weak.map(c => esc(ARE.CONCEPTS[c].name)).join(", ")}</p>` : ""}
${ret.length ? `<p><b>Reviews scheduled:</b> ${ret.slice(0, 4).map(([c, r]) => `${esc(ARE.CONCEPTS[c].name)} on ${H.fmtDate(r.due)}`).join("; ")}</p>` : ""}
<p class="muted" style="font-size:var(--t-sm)">Finishing a session is activity, not evidence. Only independent answers count toward concept status and objective competency.</p>
${next ? `<div class="row"><span><b>Next:</b> ${esc(next.title)}</span>${P4.recBtn(next)}</div>` : ""}</section>`;
};
})();
/* ---------- 8. Today's Plan uses the cycle: correction step, section-level learning ---------- */
(function () {
const E = ARE.E, H = ARE.H, L = ARE.L, P4 = ARE.P4, C9 = ARE.C9, A = ARE.A;
/* a fix page opened from a link (no in-memory context) uses the learner's most recent miss on that concept */
const baseView = C9.view;
C9.view = (cid, mode) => { if (mode === "fix" && !(H.UI.fix && H.UI.fix.c === cid)) { const m = C9.recentMistakes(cid, 1)[0]; if (m) H.UI.fix = C9.fixFor(m.q.id); } return baseView(cid, mode); };
if (!L || !L.buildToday) return;
const base = L.buildToday;
L.buildToday = (minutes) => {
  const plan = base(minutes); if (!plan || !plan.steps) return plan;
  const mi = plan.steps.findIndex(s => s.k === "missed");
  if (mi >= 0) {
    const ms = plan.steps[mi];
    const first = (ms.qids || []).find(id => { const q = E.QMAP[id], a = A.last(id); return q && P4.conceptsOf(q).length && a && (a.c === 3 || ["concept", "repeat", "formula", "contract", "code", "exception"].includes(a.mk)); });
    if (first) {
      const cid = P4.conceptsOf(E.QMAP[first])[0], c = ARE.CONCEPTS[cid];
      plan.steps.splice(mi, 0, { k: "rec", t: "Correct a misconception: " + c.name, d: "You were sure of a wrong answer here. Work through the principle, the diagram or section, then two different questions.", min: 8,
        rec: { id: "fix-" + cid, href: "#concept-" + cid + "~fix" }, items: [{ t: "Concept review and correction", href: "#concept-" + cid + "~fix" }], cycle: "correct" });
      ms.qids = ms.qids.filter(id => id !== first && !P4.conceptsOf(E.QMAP[id]).includes(cid)); ms.n = ms.qids.length;
      if (!ms.n) plan.steps.splice(plan.steps.indexOf(ms), 1); else ms.d = ms.d.replace(/^\d+ question/, ms.n + " question");
    }
  }
  /* learning step: the exact section of the weakest concept in that lesson, when the evidence shows one */
  const ls = plan.steps.find(s => s.k === "learn");
  if (ls) { const weak = Object.values(ARE.CONCEPTS).filter(c => (c.lessons || []).some(([lid, sec]) => lid === ls.lesson && sec)).map(c => [c, P4.concept(c.id)]).filter(([, s]) => s.status === "gap").sort((a, b) => (a[1].recentAcc || 0) - (b[1].recentAcc || 0))[0];
    if (weak) { const [c] = weak, sec = c.lessons.find(([lid, s]) => lid === ls.lesson && s)[1], t = (C9.sections(c.id).find(x => x.sec === sec) || {}).title || c.name;
      ls.sec = sec; ls.d = "Study: " + t + " (" + E.LMAP[ls.lesson].title + "), where your answers on " + c.name + " show a gap."; } }
  return plan;
};
})();
