/* ============================================================
   Guided study pathway and exam readiness check (Claude, 2026-12-12, mastery sprint)
   Built on the existing engines, with no new data store:
   - order: the planner's division order (E.S.planner.divs) when set, otherwise a recommended order
     with reasons; the student can apply or reorder it, and the planner, Today's Plan and the
     recommendations all follow that same list.
   - overlap: curated groups of objectives in different divisions that test the same knowledge.
     Competency demonstrated in one division is shown where it applies in another and becomes a
     "confirm with practice" recommendation, never an automatic level (only answers count).
   - readiness check per division: nine factors from the readiness engine and the attempt history.
     Only first attempts count as unseen performance, and only the first sitting of each timed form,
     so repeating familiar questions cannot raise readiness. It is guidance, not an NCARB score or a
     pass probability.
   - weekly mix: how the week's minutes split between learning, weaknesses, cumulative review and
     timed or case practice, with the reason for each share.
   ============================================================ */
(function () {
const E = ARE.E, H = ARE.H, R = ARE.R, P4 = ARE.P4, esc = H.esc, DAY = 864e5;
const PW = ARE.PATH = {};

/* ---------- recommended order and prerequisites ---------- */
PW.DEFAULT = ["pcm", "pjm", "ce", "pa", "ppd", "pdd"];
PW.WHY = {
  pcm: "Practice, ethics, risk and the owner–architect agreement: the vocabulary the other divisions assume.",
  pjm: "Builds on PcM's agreements and delivery methods, adding teams, schedules, quality and consultant coordination.",
  ce: "Applies PjM's knowledge of B101 and A201 to bidding, submittals, payment and closeout.",
  pa: "Starts the design sequence: site, zoning, codes, existing buildings and programming.",
  ppd: "Takes PA's site, code and program analysis into configuration, systems, materials and cost.",
  pdd: "Sizes, details and documents what PPD designs; the most technical division, best taken last."
};
PW.PREREQ = { pjm: ["pcm"], ce: ["pjm", "pcm"], ppd: ["pa"], pdd: ["ppd", "pa"] };
/* objectives in different divisions that test the same knowledge */
PW.OVERLAP = [
  ["Owner–architect agreement (B101)", ["pcm-3.1", "pcm-3.2", "pjm-3.1", "pjm-3.4"]],
  ["Delivery methods and contract types", ["pcm-3.2", "pjm-3.3", "pjm-4.3", "ce-1.1"]],
  ["Owner–contractor agreement and general conditions (A201)", ["pjm-3.3", "ce-2.1", "ce-3.1", "ce-3.4"]],
  ["Risk, insurance and the standard of care", ["pcm-1.4", "pcm-2.2", "pcm-3.3", "pjm-5.2"]],
  ["Quality control and coordination", ["pjm-5.3", "pjm-5.4", "pdd-1.6", "pdd-2.4"]],
  ["Cost estimating and the budget", ["pa-4.5", "ppd-5.2", "ppd-5.3", "pdd-5.1", "ce-1.3"]],
  ["Scope changes and change documentation", ["pjm-4.2", "pdd-2.5", "ce-3.1"]],
  ["Occupancy, height and area, egress", ["pa-2.1", "ppd-2.2", "ppd-2.3", "pdd-4.1"]],
  ["Zoning and site regulations", ["pa-2.2", "pa-2.3", "ppd-2.1"]],
  ["Site analysis and building placement", ["pa-1.1", "pa-3.1", "pa-3.3", "ppd-1.1", "ppd-4.4"]],
  ["Sustainability and climate response", ["pa-1.3", "ppd-1.2", "ppd-4.4", "ce-4.2"]],
  ["Programming and adjacencies", ["pa-4.3", "pa-4.4", "ppd-4.3"]],
  ["Structural systems and sizing", ["pa-4.6", "ppd-3.2", "pdd-1.3"]],
  ["MEP systems and sizing", ["ppd-3.1", "ppd-4.2", "pdd-1.2"]],
  ["Envelope assemblies and control layers", ["ppd-3.4", "pdd-1.5", "pdd-2.3"]],
  ["Specifications and the project manual", ["pdd-3.1", "pdd-3.2", "pdd-3.3", "ce-3.2"]],
  ["Authorities having jurisdiction and approvals", ["pjm-4.4", "pjm-5.1", "pa-2.3"]]
].map(([name, objs]) => ({ name, objs: objs.filter(k => ARE.OBJ[k]) }));
const divOf = (k) => k.split("-")[0];
const demonstrated = (k) => ["applied", "retained"].includes(R.obj(k).status);

PW.order = () => { const P = E.S.planner || {}; const chosen = (P.divs || []).filter(d => ARE.DIV[d]);
  return { list: chosen.concat(PW.DEFAULT.filter(d => !chosen.includes(d))), custom: chosen.length > 0, chosen }; };
/* what another division has already demonstrated that applies here */
PW.carry = (div) => PW.OVERLAP.map(g => { const here = g.objs.filter(k => divOf(k) === div), there = g.objs.filter(k => divOf(k) !== div && demonstrated(k));
  return here.length && there.length ? { name: g.name, here, there, open: here.filter(k => !demonstrated(k)) } : null; }).filter(Boolean);

/* ---------- six learning states for each objective ---------- */
PW.STATES = [["notStudied", "Not yet studied"], ["introduced", "Introduced"], ["developing", "Developing"], ["remediate", "Needs remediation"], ["demonstrated", "Demonstrated"], ["retained", "Retained"]];
PW.state = (k) => { const e = R.obj(k);
  if (e.status === "none") return e.lessonDone ? "introduced" : "notStudied";
  if (e.status === "thin") return "introduced";
  if (e.status === "weak" && e.misconceptions.length) return "remediate";
  if (e.status === "weak" || e.status === "recall") return "developing";
  if (e.status === "applied") return e.stale ? "developing" : "demonstrated";
  return e.stale ? "demonstrated" : "retained"; };

/* ---------- readiness check ---------- */
const mins = (t) => { const m = /(\d+)\s*h\s*(\d+)?/.exec(String(t || "")); return m ? +m[1] * 60 + (+m[2] || 0) : 180; };
PW.CFG = { coverage: 0.75, unseenN: 25, unseenAcc: 0.7, forms: 2, formAcc: 0.65, formSpread: 0.15, caseN: 8, caseAcc: 0.65, retestN: 5, retestRatio: 0.75, maxMis: 2, confN: 10, confAcc: 0.75 };
PW.check = (div) => {
  const C = PW.CFG, d = ARE.DIV[div], rep = R.div(div);
  const inDiv = (a) => E.QMAP[a.q] && E.QMAP[a.q].div === div;
  const at = E.S.attempts.filter(a => inDiv(a) && !a.as);
  const first = {}; at.forEach(a => { if (!first[a.q]) first[a.q] = a; });
  const firsts = Object.values(first).sort((a, b) => a.t - b.t).slice(-60);
  const w = rep.objs.reduce((s, x) => s + x.o.w, 0) || 1;
  const covered = rep.objs.reduce((s, x) => s + (["applied", "retained"].includes(x.e.status) ? x.o.w : 0), 0) / w;
  const caseAt = at.filter(a => E.QMAP[a.q].case), conf = at.filter(a => a.c === 3);
  const retest = rep.objs.reduce((s, x) => [s[0] + x.e.retest[0], s[1] + x.e.retest[1]], [0, 0]);
  const formRes = (E.S.results || []).filter(r => r.div === div && r.n >= 20 && ((r.mode === "exam" && r.form) || r.mode === "official")).sort((a, b) => a.t - b.t);
  const firstForm = {}; formRes.forEach(r => { const k = r.mode === "official" ? "NCARB" : r.form; if (!firstForm[k]) firstForm[k] = r; });
  const forms = Object.values(firstForm).map(r => ({ acc: r.correct / r.n, paced: !r.dur || r.dur <= mins(d.time) * 60000 * 1.02, t: r.t, official: r.mode === "official" }));
  const acc = (list) => list.length ? list.filter(a => a.ok).length / list.length : null;
  const pct = (x) => x === null ? "—" : Math.round(x * 100) + "%";
  const F = [];
  const add = (id, name, state, detail, action) => F.push({ id, name, state, detail, action });
  add("coverage", "Objectives demonstrated", covered >= C.coverage && !rep.dist.none ? "met" : "open",
    `${pct(covered)} of the exam weighting is at Proficient or Mastered; ${rep.dist.none} objective${rep.dist.none === 1 ? "" : "s"} not started.`,
    `Bring the weakest heavily weighted objectives to Proficient: ${rep.gaps.slice(0, 3).map(x => H.objLabel(x.o.key)).join(", ") || "none"}.`);
  const ua = acc(firsts);
  add("unseen", "Performance on unseen questions", firsts.length < C.unseenN ? "thin" : ua >= C.unseenAcc ? "met" : "open",
    `${firsts.length} first attempts counted (the latest 60 at most); ${pct(ua)} correct. Repeat attempts are excluded.`,
    firsts.length < C.unseenN ? `Answer at least ${C.unseenN - firsts.length} more questions you haven't seen.` : `Raise first-attempt accuracy to ${pct(C.unseenAcc)} with new questions after studying the gaps.`);
  const fa = forms.map(f => f.acc), spread = fa.length > 1 ? Math.max(...fa) - Math.min(...fa) : null;
  add("timed", "Timed forms, first sittings", forms.length < C.forms ? "thin" : fa.every(x => x >= C.formAcc) && spread <= C.formSpread && forms.every(f => f.paced) ? "met" : "open",
    forms.length ? `${forms.length} first sitting${forms.length === 1 ? "" : "s"}: ${fa.map(pct).join(", ")}${spread !== null ? `; spread ${pct(spread)}` : ""}; ${forms.filter(f => !f.paced).length} over time.` : "No timed form taken yet.",
    forms.length < C.forms ? `Take ${C.forms - forms.length} more unseen timed form${C.forms - forms.length === 1 ? "" : "s"} under exam conditions.` : "Study the objectives that fell short, then sit a different unseen form; retakes do not count.");
  const ca = acc(caseAt);
  add("cases", "Case studies", caseAt.length < C.caseN ? "thin" : ca >= C.caseAcc ? "met" : "open",
    `${caseAt.length} case-study answers; ${pct(ca)} correct.`, caseAt.length < C.caseN ? "Work a case study against its exhibits." : "Review the case items missed, then try another case.");
  add("retention", "Retention a week or more later", retest[0] < C.retestN ? "thin" : retest[1] / retest[0] >= C.retestRatio ? "met" : "open",
    `${retest[0]} re-tests 7+ days after a correct answer; ${retest[0] ? pct(retest[1] / retest[0]) : "—"} still correct. ${rep.stale.length} objective${rep.stale.length === 1 ? "" : "s"} not practised in 21+ days.`,
    "Do the spaced-review sessions the plan schedules; they are the only source of retention evidence.");
  add("misconceptions", "Repeated misconceptions", at.length < 10 ? "thin" : rep.misconceptions.length <= C.maxMis ? "met" : "open",
    `${rep.misconceptions.length} unresolved (wrong when confident, or the same wrong choice twice).`, "Read each explanation, then answer two different questions on the same idea correctly.");
  const cacc = acc(conf);
  add("calibration", "Confidence calibration", conf.length < C.confN ? "thin" : cacc >= C.confAcc ? "met" : "open",
    `${conf.length} answers marked confident; ${pct(cacc)} of them correct.`, conf.length < C.confN ? "Mark your confidence when answering; it shows whether you know what you know." : "You are often confidently wrong; slow down on those topics and check reasoning against the explanations.");
  add("lessons", "Curriculum covered", rep.progress.lessons[0] === rep.progress.lessons[1] ? "met" : "open",
    `${rep.progress.lessons[0]} of ${rep.progress.lessons[1]} lessons completed.`, "Finish the remaining lessons; each objective has instruction to work through.");
  const met = F.filter(f => f.state === "met").length, thin = F.filter(f => f.state === "thin").length;
  const states = {}; PW.STATES.forEach(([k]) => states[k] = []); d.objectives.forEach(o => states[PW.state(o.key)].push(o.key));
  let stage;
  if (!at.length) stage = { k: "none", t: "Not started", d: "No answers in this division yet. Start with the short diagnostic, then the first lesson." };
  else if (covered < 0.4 || firsts.length < C.unseenN) stage = { k: "build", t: "Building knowledge", d: "Too early to judge exam readiness. Work through lessons and practise new questions in every section." };
  else if (met >= F.length - 1 && F.find(f => f.id === "timed").state === "met" && F.find(f => f.id === "coverage").state === "met" && (!R.milestones || R.milestones(div).every(m => m.met))) stage = { k: "check", t: "Ready for a final check", d: "The evidence is consistent. Confirm with the NCARB practice exam or another unseen form under exam conditions before you book or sit the exam." };
  else stage = { k: "develop", t: "Developing toward readiness", d: R.milestones ? `${R.milestones(div).filter(m => m.met).length} of 5 milestones reached. Each one below says what to do next.` : `${met} of ${F.length} factors are met. The list below says what to do next, most important first.` };
  return { div, stage, factors: F, met, thin, states, covered, firsts: firsts.length, forms };
};

/* ---------- weekly mix ---------- */
/* Split the weekly minutes so the rows add up exactly to the total (reliability audit, 2026-12-14).
   Rounding each share to 5 minutes on its own made 150 min show as 155. Largest-remainder apportionment in
   5-minute units, at least 5 minutes per activity when the week allows it, with any odd minutes on the first row. */
PW.split = (total, shares) => { const unit = 5, units = Math.floor(total / unit), raw = shares.map(s => s * units);
  const got = raw.map(Math.floor); let left = units - got.reduce((a, b) => a + b, 0);
  raw.map((x, i) => [x - Math.floor(x), i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).forEach(([, i]) => { if (left > 0) { got[i]++; left--; } });
  if (units >= shares.length) got.forEach((g, i) => { if (g === 0) { const j = got.indexOf(Math.max(...got)); got[j]--; got[i] = 1; } });
  const mins = got.map(g => g * unit); mins[0] += total - units * unit; return mins; };
PW.week = () => { const w = E.weekly(), days = w.days, m = w.mins, total = w.total;
  const O = PW.order(), focus = PW.focus(), ex = (E.examDates() || []).find(x => x.div === focus && x.days >= 0);
  const near = ex && ex.days <= 21 ? "near" : ex && ex.days <= 60 ? "mid" : "far";
  const share = { far: [0.5, 0.25, 0.15, 0.1], mid: [0.35, 0.3, 0.15, 0.2], near: [0.25, 0.25, 0.15, 0.35] }[near];
  const earlier = O.list.slice(0, O.list.indexOf(focus)).filter(d => ARE.DIV[d].objectives.some(o => demonstrated(o.key)));
  const code = ARE.DIV[focus].code, split = PW.split(total, share);
  return { total, days, m, near, ex, focus, rows: [
    ["Learn and practise new material", split[0], `New lessons and first-attempt questions in ${code}, in section order, heaviest exam weighting first.`],
    ["Close weaknesses", split[1], "Objectives at Developing or Needs remediation: re-study the section, then answer different questions on it."],
    ["Cumulative spaced review", split[2], `Questions and concepts due for review${earlier.length ? `, including earlier divisions (${earlier.map(d => ARE.DIV[d].code).join(", ")}) so they are kept, not re-learned` : ""}.`],
    [near === "far" ? "Case studies" : "Timed forms and case studies", split[3], near === "far" ? "One case study a week builds exhibit-reading skill early." : `Your ${code} exam is in ${ex.days} days: pacing and unseen performance now matter most.`]].filter(r => r[1] > 0) }; };
PW.focus = () => { const ex = (E.examDates() || []).filter(x => x.days >= 0).sort((a, b) => a.days - b.days)[0]; if (ex) return ex.div;
  const O = PW.order(); return O.list.find(d => PW.check(d).stage.k !== "check") || O.list[0]; };

/* ---------- views ---------- */
const pill = (k) => ({ met: ["st-applied", "Met"], open: ["st-weak", "Not yet"], thin: ["st-thin", "Not enough evidence"] })[k];
PW.checkPanel = (div) => { const c = PW.check(div), d = ARE.DIV[div];
  /* the milestones (2E) cover objective coverage, timed forms, case studies and retention; the table keeps the rest */
  const MSC = R.milestonesView ? ["coverage", "timed", "cases", "retention"] : [];
  const rows = c.factors.filter(f => !MSC.includes(f.id)).sort((a, b) => (a.state === "met") - (b.state === "met"));
  return `<section class="panel stack" id="pwcheck" aria-labelledby="pwcheckH"><h2 id="pwcheckH">Exam readiness: ${esc(d.code)}</h2>
<p style="margin:0"><span class="st-pill ${c.stage.k === "check" ? "st-applied" : c.stage.k === "develop" ? "st-recall" : "st-thin"}">${esc(c.stage.t)}</span> ${esc(c.stage.d)}</p>
${R.milestonesView ? R.milestonesView(div) : ""}
<h3>Other signals</h3>
<div class="scroll"><table class="tbl"><thead><tr><th>Signal</th><th>Status</th><th>Evidence</th><th>What to do</th></tr></thead><tbody>${rows.map(f => { const [cls, t] = pill(f.state);
  return `<tr><td><b>${esc(f.name)}</b></td><td><span class="st-pill ${cls}">${t}</span></td><td>${esc(f.detail)}</td><td>${f.state === "met" ? "—" : esc(f.action)}</td></tr>`; }).join("")}</tbody></table></div>
<h3>Objectives by learning state</h3><div class="row" style="gap:6px">${PW.STATES.map(([k, t]) => `<span class="chip">${esc(t)}: <b>${c.states[k].length}</b></span>`).join("")}</div>
${c.states.remediate.length ? `<p style="margin:0"><b>Needs remediation:</b> ${c.states.remediate.map(k => `<button class="btn small" data-act="jrfix" data-obj="${k}">${H.objLabel(k)}</button>`).join(" ")}</p>` : ""}
<p class="muted" style="margin:0;font-size:var(--t-xs)">This check is guidance for your own study, built only from your answers in this app. It is not an NCARB score and does not predict whether you will pass. Only first attempts and first sittings of each form count, so practising familiar questions cannot raise it.</p></section>`; };

PW.pathPanel = () => { const O = PW.order(), focus = PW.focus();
  const rows = O.list.map((div, i) => { const d = ARE.DIV[div], c = PW.check(div), pre = (PW.PREREQ[div] || []).filter(p => O.list.indexOf(p) > i), carry = PW.carry(div);
    return `<li class="pw-row${div === focus ? " pw-focus" : ""}"><div class="row between"><span><b>${i + 1}. ${esc(d.code)}</b>${div === focus ? ` <span class="chip code">focus now</span>` : ""}</span>
<span class="row" style="gap:6px"><span class="st-pill ${c.stage.k === "check" ? "st-applied" : c.stage.k === "develop" ? "st-recall" : "st-thin"}">${esc(c.stage.t)}</span>
<button class="btn ghost small" data-act="pwmove" data-div="${div}" data-dir="-1" ${i ? "" : "disabled"} aria-label="Move ${esc(d.code)} earlier">↑</button><button class="btn ghost small" data-act="pwmove" data-div="${div}" data-dir="1" ${i < O.list.length - 1 ? "" : "disabled"} aria-label="Move ${esc(d.code)} later">↓</button><a class="btn small" href="#readiness-${div}">Readiness check</a></span></div>
<p class="muted" style="margin:2px 0 0;font-size:var(--t-sm)">${esc(PW.WHY[div])}${pre.length ? ` <b>Note:</b> it builds on ${pre.map(p => ARE.DIV[p].code).join(" and ")}, which comes later in your order.` : ""}</p>
${carry.length ? `<p style="margin:2px 0 0;font-size:var(--t-sm)"><b>Already demonstrated elsewhere:</b> ${carry.map(g => `${esc(g.name)} (${g.there.map(k => H.objLabel(k)).join(", ")})`).join("; ")}. Confirm these here with practice rather than starting from the lesson.</p>` : ""}</li>`; }).join("");
  const W = PW.week();
  return `<section class="panel stack" id="pwpath" aria-labelledby="pwpathH"><div class="row between"><h2 id="pwpathH">Your study path</h2>${O.custom ? `<span class="muted" style="font-size:var(--t-sm)">Your order (from the planner)</span>` : `<button class="btn small" data-act="pwapply">Use this order</button>`}</div>
<p class="muted" style="margin:0">${O.custom ? "This is the order you chose. Reorder it here or in the Study Planner; the plan follows it." : "A recommended order: the practice divisions share contract knowledge, and the design divisions follow a project from site to details. You can reorder it."} The focus division is your nearest booked exam, or the first one not yet ready for a final check.</p>
<ol class="pw-list">${rows}</ol>
<h3>This week: ${W.total} minutes (${W.days} days × ${W.m} min)</h3>
<div class="scroll"><table class="tbl"><thead><tr><th>Activity</th><th>Minutes</th><th>Why</th></tr></thead><tbody>${W.rows.map(([a, m, why]) => `<tr><td><b>${esc(a)}</b></td><td class="mono">${m}</td><td>${esc(why)}</td></tr>`).join("")}</tbody></table></div>
<div class="row"><a class="btn primary" href="#today">Open today's plan</a><a class="btn ghost" href="#planner">Change days, minutes or exam dates</a></div></section>`; };

/* "Where you stand" on Home (2026-12-14): one table replaces the study-path chips and the old "Six divisions" and
   "Your ARE preparation" panels. Rows follow your study order; each shows its stage, objectives by level,
   evidence coverage and exam date. */
/* the six progress measures (kept on Home since Phase 1 of the original program), as one compact strip */
PW.measures = () => { const P1 = ARE.P1, all = Object.keys(ARE.OBJ).map(k => E.comp(k));
  const lDone = E.lessons.filter(l => E.S.lessons[l.id] && E.S.lessons[l.id].done).length;
  const comp = ARE.DIVISIONS.reduce((s, d) => { let w = 0, v = 0; d.objectives.forEach(o => { w += o.w; if (E.comp(o.key).level >= 3) v += o.w; }); return s + (w ? v / w : 0); }, 0) / ARE.DIVISIONS.length;
  const ov = E.overall(), a = P1 ? P1.accuracy(30) : { n: 0 }, rt = P1 ? P1.retention() : { tracked: 0 }, ex = P1 ? P1.exams() : { n: 0 };
  const m = (v, t, href) => `<a class="ws-m" href="${href}"><b>${v}</b><span>${t}</span></a>`;
  return `<div class="ws-measures" aria-label="Your measures">${m(`${lDone}/${E.lessons.length}`, "Lessons completed", "#divisions")}${m(Math.round(comp * 100) + "%", "Competency shown", "#tracker")}${m(Math.round((ov.readiness || 0) * 100) + "%", "Evidence coverage", "#readiness")}${m(a.n ? Math.round(a.ok / a.n * 100) + "%" : "—", "Accuracy, last 30 days", "#analytics")}${m(rt.tracked ? rt.due : "—", "Retention reviews due", "#today")}${m(ex.n, "Practice exams taken", "#exams")}</div>`; };
PW.compactPanel = () => { const O = PW.order(), focus = PW.focus(), carry = PW.carry(focus), cls = (k) => k === "check" ? "st-applied" : k === "develop" ? "st-recall" : "st-thin";
  const exd = E.examDates ? E.examDates() : [], LV = ["var(--l0)", "var(--l1)", "var(--l2)", "var(--l3)", "var(--l4)"];
  return `<section class="panel d-path" id="pwpath" aria-labelledby="pwpathH"><div class="sec-h"><h2 id="pwpathH">Where you stand</h2><span class="row" style="gap:4px"><a class="btn ghost small" href="#planner">Reorder or change time</a><a class="btn ghost small" href="#tracker">By objective</a></span></div>
<div class="ws-head" aria-hidden="true"><span></span><span>Division</span><span>Stage</span><span>Objectives by level</span><span>Coverage</span><span>Exam</span></div>
<ol class="ws-list">${O.list.map((d, i) => { const c = PW.check(d), D = ARE.DIV[d], ds = E.divStats(d), tot = ds.dist.reduce((a, b) => a + b, 0) || 1, ex = exd.find(x => x.div === d);
  return `<li class="${d === focus ? "focus" : ""}"><a href="#readiness-${d}"><span class="ws-n">${i + 1}</span><span class="ws-d" title="${esc(D.name)}"><b>${esc(D.code)}</b><span>${esc(D.name)}</span></span>
<span class="ws-st"><span class="st-pill ${cls(c.stage.k)}">${esc(c.stage.t)}</span>${d === focus ? `<span class="ws-focus">Focus</span>` : ""}</span>
<span class="ws-bar" role="img" aria-label="Objectives by level: ${[4, 3, 2, 1, 0].map(k => ds.dist[k] + " " + E.LV[k]).join(", ")}">${[4, 3, 2, 1, 0].map(k => ds.dist[k] ? `<i style="flex:${ds.dist[k]};background:${LV[k]}"></i>` : "").join("")}</span>
<span class="ws-cov" aria-label="Evidence coverage ${Math.round((ds.readiness || 0) * 100)}%"><b>${Math.round((ds.readiness || 0) * 100)}%</b></span><span class="ws-ex"${ex ? ` title="${esc(ex.date)}"` : ""}>${ex ? (ex.days >= 0 ? ex.days + " days" : "Past") : `<small>No date</small>`}</span></a></li>`; }).join("")}</ol>
${PW.measures ? PW.measures() : ""}
${carry.length ? `<p class="muted ws-note">Already demonstrated in another division: ${carry.map(g => esc(g.name)).join("; ")}. The recommendations confirm these with practice instead of re-teaching them.</p>` : ""}</section>`; };

Object.assign(ARE.ACTS, {
  pwapply: () => { E.S.planner.divs = PW.order().list.slice(); E.save(); H.rerender(); H.toast && H.toast("Order saved to your planner"); },
  pwmove: (t) => { const L = PW.order().list.slice(), i = L.indexOf(t.dataset.div), j = i + (+t.dataset.dir); if (i < 0 || j < 0 || j >= L.length) return; [L[i], L[j]] = [L[j], L[i]]; E.S.planner.divs = L; E.save(); H.rerender(); }
});

/* overlap carry-over enters the recommendations as a short confirmation session */
if (P4 && P4.recommend) { const base = P4.recommend;
  P4.recommend = (opts) => { const list = base(opts) || []; let f; try { f = PW.focus(); } catch (e) { return list; }
    const g = PW.carry(f).find(x => x.open.length);
    if (g && !list.some(r => r.id === "carry-" + f)) { const k = g.open[0];
      list.push({ id: "carry-" + f, kind: "practice", pri: 55, title: `Confirm ${g.name} in ${ARE.DIV[f].code}`, obj: k, mins: 12, act: { a: "jrfix", obj: k },
        why: `You have already demonstrated this in ${[...new Set(g.there.map(divOf))].map(d => ARE.DIV[d].code).join(" and ")}. A few questions here can confirm it without re-learning it from the start.`,
        evidence: `${g.there.map(x => H.objLabel(x)).join(", ")} at Proficient or better; ${H.objLabel(k)} not yet.` }); }
    return list.sort((a, b) => b.pri - a.pri); }; }

/* the tutor sees the study path and the readiness check when a division is in context (no new data leaves
   the browser beyond what the tutor already sends; the learner's own provider key is used as before) */
if (ARE.AI && ARE.AI.context) { const base = ARE.AI.context;
  ARE.AI.context = () => { const out = base(); try {
    const hm = /^#readiness-([a-z]+)$/.exec(location.hash || ""), div = out.div || (hm && hm[1]) || PW.focus(); if (!div || !ARE.DIV[div]) return out;
    const c = PW.check(div), O = PW.order();
    out.parts.push("STUDY PATH AND READINESS (computed by the app from the learner's own answers; not an NCARB score):\nOrder: " + O.list.map(d => ARE.DIV[d].code).join(" → ") + (O.custom ? " (learner's order)" : " (recommended order)") +
      "\nFocus division: " + ARE.DIV[PW.focus()].code + "\n" + ARE.DIV[div].code + " stage: " + c.stage.t + ". " + c.factors.map(f => f.name + ": " + ({ met: "met", open: "not yet", thin: "not enough evidence" })[f.state] + " (" + f.detail + ")").join("; ") +
      "\nObjectives needing remediation: " + (c.states.remediate.map(k => ARE.DIV[ARE.OBJ[k].div].code + " " + ARE.OBJ[k].code).join(", ") || "none") +
      "\nWhen asked what to study, ground the answer in these factors and the recommendations; never present them as a pass probability.");
  } catch (e) {} return out; }; }

/* place the panels inside existing screens */
const prevAfter = ARE.AFTER;
ARE.AFTER = (h) => { if (prevAfter) prevAfter(h);
  const main = document.getElementById("main"); if (!main) return;
  const put = (html, after) => { const box = document.createElement("div"); box.innerHTML = html; const el = box.firstElementChild; if (after) after.after(el); else main.prepend(el); };
  if (h === "dashboard" && !document.getElementById("pwpath") && !(ARE.JOURNEY && ARE.JOURNEY.needsSetup && ARE.JOURNEY.needsSetup())) {
    const recs = main.querySelector(".dash > .d-sheet") || main.querySelector(".dash > .d-next");
    if (recs) put(PW.compactPanel(), recs); else put(PW.compactPanel(), null); }
  if (h === "planner" && !document.getElementById("pwpath")) { const hd = main.querySelector("h1"); put(PW.pathPanel(), hd ? hd.parentElement : null); }
  const m = /^readiness-([a-z]+)$/.exec(h || ""); if (m && ARE.DIV[m[1]] && !document.getElementById("pwcheck")) { const hd = main.querySelector("h1"); put(PW.checkPanel(m[1]), hd ? hd.parentElement : null); }
};
})();
