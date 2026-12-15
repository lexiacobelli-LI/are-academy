/* ============================================================
   Integrated student journey (2026-12-11)
   1. Diagnostic samples every section of a division (it used to stop after 12 picks,
      so PjM section 5 was never sampled and PPD/PDD section 5 only sometimes).
   2. Diagnostic report: what appears understood, what needs learning, what was not
      assessed, why lessons are recommended. A diagnostic never awards more than Introduced.
   3. Today's Plan for a student with no evidence in the division: a short diagnostic
      replaces empty flashcard and retention steps. Every step states its expected outcome.
   4. First-run setup on the dashboard: divisions, exam date, study days and minutes.
      Optional, skippable, editable later in the Study Planner.
   ============================================================ */
(function () {
const E = ARE.E, H = ARE.H, P4 = ARE.P4, L = ARE.L, C9 = ARE.C9, esc = H.esc;
const J = ARE.JOURNEY = {};
const MINQ = 2;

/* ---------- 1. diagnostic sampling ---------- */
const lvOf = (q) => (ARE.A && ARE.A.lv ? ARE.A.lv(q) : (q.lvl || 1));
J.diagPool = (div) => { const d = ARE.DIV[div];
  return d.sections.map(sec => { const objs = d.objectives.filter(o => o.sec === sec.n).map(o => o.key);
    return E.questions.filter(q => objs.includes(q.obj) && !q.case && (q.type === "mc" || q.type === "ms") && !E.generated(q) && !E.quarantined(q.id)); }); };
P4.diagnostic = (div, n) => {
  n = Math.max(1, +n || 12);
  const pools = J.diagPool(div).map(p => E.shuffle(p.map(q => q.id)));
  const order = [2, 1, 3]; // application first, then recall, then analysis
  const ids = [], used = new Set(), objSeen = new Set();
  for (let round = 0; ids.length < n && round < 12; round++) {
    let added = false;
    pools.forEach(pool => { if (ids.length >= n) return;
      const want = order[round % 3];
      // prefer an objective not yet sampled, at the wanted level
      const pick = pool.find(id => !used.has(id) && lvOf(E.QMAP[id]) === want && !objSeen.has(E.QMAP[id].obj)) || pool.find(id => !used.has(id) && !objSeen.has(E.QMAP[id].obj)) || pool.find(id => !used.has(id));
      if (pick) { ids.push(pick); used.add(pick); objSeen.add(E.QMAP[pick].obj); added = true; } });
    if (!added) break;
  }
  return E.shuffle(ids);
};
ARE.ACTS.diagnostic = (t) => { const div = t.dataset.div, n = +t.dataset.n || 12, ids = P4.diagnostic(div, n);
  if (!ids.length) return H.toast("No questions available.");
  H.startSession({ qids: ids, mode: "practice", title: `${ARE.DIV[div].code} diagnostic`, div, diag: div, back: "#dashboard",
    why: Object.fromEntries(ids.map(id => [id, "Diagnostic: sampling every section of " + ARE.DIV[div].code])) }); };

/* ---------- 2. diagnostic report ---------- */
J.diagResult = (s) => {
  const div = s.diag, d = ARE.DIV[div], assist = s.assist || {};
  const rows = s.qids.map(id => E.QMAP[id]).filter(Boolean).map(q => ({ q, ok: !!(s.checked || {})[q.id] && !assist[q.id] && E.grade(q, s.resp[q.id]), answered: !!(s.checked || {})[q.id], assisted: !!assist[q.id] }));
  const byObj = {}; rows.forEach(r => { const o = byObj[r.q.obj] = byObj[r.q.obj] || { n: 0, ok: 0 }; o.n++; if (r.ok) o.ok++; });
  const objs = d.objectives.map(o => o.key);
  const understood = objs.filter(k => byObj[k] && byObj[k].ok === byObj[k].n);
  const needs = objs.filter(k => byObj[k] && byObj[k].ok < byObj[k].n).sort((a, b) => ARE.OBJ[b].w - ARE.OBJ[a].w);
  const notAssessed = objs.filter(k => !byObj[k]);
  const lessonsFor = needs.map(k => (E.objLessons[k] || [])[0]).filter((v, i, a) => v && a.indexOf(v) === i);
  const sections = d.sections.map(sec => { const ks = d.objectives.filter(o => o.sec === sec.n).map(o => o.key); const r = rows.filter(x => ks.includes(x.q.obj)); return { sec, n: r.length, ok: r.filter(x => x.ok).length }; });
  return { div, rows, understood, needs, notAssessed, lessonsFor, sections };
};
J.diagReport = (s) => {
  const R = J.diagResult(s), d = ARE.DIV[R.div], lab = (k) => H.objLabel(k) + " " + esc(ARE.OBJ[k].title);
  const li = (ks, f) => ks.length ? `<ul>${ks.map(f).join("")}</ul>` : `<p class="muted" style="margin:0">None.</p>`;
  return `<section class="panel stack jr-diag" id="jrdiag"><h2>What the ${esc(d.code)} diagnostic shows</h2>
<p class="muted" style="margin:0">${R.rows.length} questions sampled every section of ${esc(d.code)}. One question per objective is a first look, not a measure: nothing here sets an objective above <b>Introduced</b>, and none of it predicts an exam result.</p>
<table class="tbl"><thead><tr><th>Section</th><th>Correct without help</th></tr></thead><tbody>${R.sections.map(x => `<tr><td>${x.sec.n}. ${esc(x.sec.name)}</td><td class="mono">${x.n ? x.ok + " of " + x.n : "not sampled"}</td></tr>`).join("")}</tbody></table>
<div class="grid g2" style="gap:var(--s4)"><div><h3>Appears understood</h3>${li(R.understood, k => `<li>${lab(k)}</li>`)}</div>
<div><h3>Needs learning</h3>${li(R.needs, k => { const lid = (E.objLessons[k] || [])[0]; return `<li>${lab(k)}${lid ? ` · <a href="#lesson-${lid}">${esc(E.LMAP[lid].title)}</a>` : ""}</li>`; })}</div></div>
<div><h3>Not yet assessed (${R.notAssessed.length} of ${d.objectives.length} objectives)</h3><p class="muted" style="margin:0">${R.notAssessed.map(k => H.objLabel(k)).join(" · ") || "Every objective had a question."} These need their own practice before the plan can judge them.</p></div>
<div><h3>Why these lessons</h3><p style="margin:0">${R.lessonsFor.length ? `The plan starts with ${R.lessonsFor.slice(0, 3).map(id => `<a href="#lesson-${id}">${esc(E.LMAP[id].title)}</a>`).join(", ")}: they teach the objectives you missed, heaviest exam weighting first. Objectives you answered correctly are not skipped; they come back as practice to confirm the answer was not a guess.` : "You answered every sampled question correctly. Start with practice on the objectives not yet assessed, and use lessons where practice shows a gap."}</p></div>
<div class="row"><button class="btn primary" data-act="dashplan" data-m="${J.sessMin()}">Build today's plan from this</button><a class="btn ghost" href="#div-${R.div}">Open ${esc(d.code)}</a></div></section>`;
};
if (C9 && C9.summary) { const base = C9.summary; C9.summary = (s) => (s && s.done && s.diag ? J.diagReport(s) : "") + base(s); }

/* ---------- 3. Today's Plan ---------- */
J.sessMin = () => Math.min(180, E.weekly().mins);
/* session lengths offered on Home and Today: the usual four plus your configured length, so the default always matches the planner */
J.sessChoices = () => [...new Set([15, 30, 45, 60, J.sessMin()])].sort((a, b) => a - b);
J.indepInDiv = (div) => ARE.DIV[div].objectives.reduce((n, o) => n + E.objAttempts(o.key).length, 0);
J.planDiv = (plan) => (plan && plan.focus && plan.focus.div) || ((E.S.planner.divs || [])[0]) || ((P4.recommend() || []).find(r => r.kind === "diagnostic") || {}).div || null;
const OUT = {
  recall: "Terms and formulas recalled from memory; the ones you miss come back sooner.",
  missed: "Each missed question answered again after reading why every option is right or wrong.",
  learn: "You can explain the section's key idea and follow its worked example.",
  deep: "You can work the example without looking at the solution.",
  practice: "Independent answers that count as evidence for these objectives.",
  weak: "New independent evidence on objectives that are still Developing.",
  retain: "Evidence that earlier learning has lasted; due items are rescheduled.",
  diag: "A first picture of each section. Nothing above Introduced is awarded from it.",
  fix: "The misconception corrected, then checked with two different questions."
};
if (L && L.buildToday) {
  const base = L.buildToday;
  L.buildToday = (minutes) => {
    const plan = base(minutes); if (!plan || !plan.steps) return plan;
    const div = J.planDiv(plan);
    if (div && J.indepInDiv(div) < 6) {
      const n = minutes >= 45 ? 12 : minutes >= 30 ? 8 : 6, code = ARE.DIV[div].code;
      const fc = H.fcDue ? H.fcDue().length : 0, due = E.dueIds().length + (P4.dueConcepts ? P4.dueConcepts().length : 0);
      plan.steps = plan.steps.filter(s => !(s.k === "recall" && !fc) && !(s.k === "retain" && !due));
      plan.steps.unshift({ k: "rec", t: `Short diagnostic: ${code}`, cycle: "diagnose", min: n * MINQ,
        d: `There are fewer than 6 independent answers in ${code} yet, so the plan can't tell what you already know. ${n} questions sample every section; the next steps adjust to the result.`,
        rec: { id: "diag-" + div, act: { a: "diagnostic", div, n } }, items: [{ t: `${n} questions across all ${ARE.DIV[div].sections.length} sections of ${code}` }] });
      plan.diagFirst = div;
      // fit the time: shorten the other steps, never below 2 minutes; then drop optional ones
      const total = () => plan.steps.reduce((a, s) => a + s.min, 0);
      ["deep", "weak", "practice", "learn", "missed"].forEach(k => { const s = plan.steps.find(x => x.k === k); if (s && total() > minutes) { s.min = Math.max(2, s.min - (total() - minutes)); if (s.n) s.n = Math.max(2, Math.min(s.n, Math.round(s.min / MINQ))); } });
      ["deep", "weak"].forEach(k => { if (total() > minutes) { const i = plan.steps.findIndex(x => x.k === k); if (i >= 0) plan.steps.splice(i, 1); } });
    }
    /* final fit, whatever earlier steps inserted (for example a misconception step added after the base trim):
       shorten the flexible steps to no less than 2 minutes, then drop the optional ones */
    { const total = () => plan.steps.reduce((a, s) => a + s.min, 0);
      ["deep", "weak", "practice", "retain", "recall", "missed", "learn", "rec"].forEach(k => { const s = plan.steps.find(x => x.k === k && !(x.k === "rec" && x.cycle === "diagnose")); if (s && total() > minutes) { s.min = Math.max(2, s.min - (total() - minutes)); if (s.n) s.n = Math.max(2, Math.min(s.n, Math.round(s.min / MINQ))); } });
      ["deep", "weak", "recall"].forEach(k => { if (total() > minutes) { const i = plan.steps.findIndex(x => x.k === k); if (i >= 0) plan.steps.splice(i, 1); } }); }
    plan.steps.forEach((s, i) => { s.i = i; s.done = false;
      s.out = s.out || (s.k === "rec" ? (s.cycle === "diagnose" ? OUT.diag : OUT.fix) : OUT[s.k] || "");
      if (!s.why) s.why = s.k === "rec" ? "" : s.k === "retain" ? "Spaced review keeps earlier learning available on exam day." : s.k === "recall" ? "Retrieval before reading builds stronger memory." : ""; });
    E.S.today = plan;
    return plan;
  };
}

/* ---------- 5. exam preparation: case studies and timed forms enter the recommendations ---------- */
J.foundation = (div) => { const o = ARE.DIV[div].objectives; return o.filter(x => E.comp(x.key).level >= 2).length / o.length; };
J.formsTaken = (div, sinceDays) => (E.S.results || []).filter(r => r.div === div && r.form && (!sinceDays || Date.now() - r.t < sinceDays * 864e5));
if (P4.recommend) { const base = P4.recommend;
  P4.recommend = (opts) => { const list = base(opts) || [];
    const ex = (E.examDates ? E.examDates() : []).find(x => x.days >= 0 && x.days <= 60);
    if (ex) { const d = ex.div, code = ARE.DIV[d].code, f = J.foundation(d), answered = new Set(E.S.attempts.map(a => a.q));
      const cs = (ARE.CASES || []).filter(c => c.divs[0] === d || c.divs.includes(d)).map(c => ({ c, done: c.questions.filter(q => answered.has(q.id)).length }));
      const nextCase = cs.find(x => !x.done) || null;
      if (nextCase && f >= 0.25) list.push({ id: "case-" + nextCase.c.id, kind: "case", pri: 58, title: `Case study: ${nextCase.c.title || nextCase.c.id}`, div: d, mins: nextCase.c.questions.length * MINQ + 10, href: "#case-" + nextCase.c.id,
        why: `Your ${code} exam is in ${ex.days} days. A case study asks several questions against one set of drawings and documents, as the exam's case items do.`, evidence: `${cs.filter(x => x.done).length} of ${cs.length} ${code} case studies started.` });
      const recent = J.formsTaken(d, 7).length, taken = new Set(J.formsTaken(d).map(r => r.form)), form = ["A", "B", "C"].find(x => !taken.has(x)) || "R";
      if (!recent && (f >= 0.5 || ex.days <= 14)) list.push({ id: "exam-" + d, kind: "exam", pri: 60, title: `Timed ${code} practice exam (Form ${form === "R" ? "randomized" : form})`, div: d, mins: ARE.durMin(ARE.DIV[d].time) || 180, act: { a: "form", div: d, form },
        why: `Your exam is in ${ex.days} days and ${Math.round(f * 100)}% of ${code} objectives are Developing or better. A timed form shows pacing and which objectives hold up without help.`, evidence: `${J.formsTaken(d).length} timed ${code} form${J.formsTaken(d).length === 1 ? "" : "s"} taken; none in the last 7 days.` });
      J.examDeferred = !recent && f < 0.5 && ex.days > 14 ? { div: d, f } : null;
    } else J.examDeferred = null;
    /* spaced review: due questions and objectives not practised for weeks (a returning student saw only "study a lesson") */
    const due = E.dueIds().length, stale = ARE.R ? Object.keys(ARE.OBJ).filter(k => ARE.R.obj(k).stale) : [];
    if ((due >= 3 || stale.length) && !list.some(r => r.kind === "retention" && r.id === "ret-due")) list.push({ id: "ret-due", kind: "retention", pri: stale.length ? 92 : 60,
      title: `Review ${Math.min(due, 20) || "earlier"} question${due === 1 ? "" : "s"} due for spaced review`, obj: stale[0] || null, mins: Math.max(6, Math.min(due, 20)) * MINQ, act: { a: "review-due" },
      why: stale.length ? `${stale.length} objective${stale.length === 1 ? " hasn't" : "s haven't"} been practised for over three weeks. Their levels are kept, but retention isn't confirmed until you answer again.` : "These questions are scheduled for review now, while recall still takes effort.",
      evidence: `${due} question${due === 1 ? "" : "s"} due; ${stale.length} objective${stale.length === 1 ? "" : "s"} not practised in 21+ days.` });
    return list.sort((a, b) => b.pri - a.pri); };
}

/* ---------- 6. remediation after a timed exam ---------- */
J.remediation = (s) => {
  const by = {}; s.qids.forEach(id => { const q = E.QMAP[id]; if (!q) return; const o = by[q.obj] = by[q.obj] || { n: 0, ok: 0 }; o.n++; if (E.answered(q, s.resp[id]) && E.grade(q, s.resp[id])) o.ok++; });
  return Object.entries(by).filter(([, v]) => v.n >= 2 && v.ok / v.n < 0.7).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n || ARE.OBJ[b[0]].w - ARE.OBJ[a[0]].w).slice(0, 4).map(([k, v]) => ({ k, n: v.n, ok: v.ok, lesson: (E.objLessons[k] || [])[0] }));
};
if (ARE.P5 && ARE.P5.report) { const base = ARE.P5.report;
  ARE.P5.report = (s) => { const html = base(s); if (!html || !s || s.mode !== "exam") return html; const R = J.remediation(s);
    return html + `<section class="panel stack" id="jrrem"><h2>Remediation plan</h2>${R.length ? `<p class="muted" style="margin:0">The objectives below were under 70% on this form (two or more items each), weakest first. For each: re-study the lesson section, then answer new questions without help. Reviewing the explanations here is not evidence; the new answers are.</p>
<ol>${R.map(r => `<li><b>${H.objLabel(r.k)}</b> ${esc(ARE.OBJ[r.k].title)} · ${r.ok} of ${r.n}${r.lesson ? ` · <a href="#lesson-${r.lesson}">${esc(E.LMAP[r.lesson].title)}</a>` : ""} · <button class="btn small" data-act="jrfix" data-obj="${r.k}">Practise this objective</button></li>`).join("")}</ol>` : `<p class="muted" style="margin:0">No objective with two or more items fell under 70% on this form.</p>`}
<p class="muted" style="margin:0;font-size:var(--t-xs)">Today's Plan and the recommendations already use this result. A different form is the fairer re-test than this one again: you have now seen these items.</p></section>`; }; }
ARE.ACTS.jrfix = (t) => { const k = t.dataset.obj, seen = new Set(E.S.attempts.map(a => a.q));
  let ids = E.questions.filter(q => q.obj === k && !q.case && E.examEligible(q) && !seen.has(q.id)).map(q => q.id);
  if (ids.length < 4) ids = ids.concat(E.questions.filter(q => q.obj === k && !q.case && !E.generated(q) && !ids.includes(q.id)).map(q => q.id));
  ids = E.shuffle(ids).slice(0, 6); if (!ids.length) return H.toast("No other questions on this objective yet.");
  H.startSession({ qids: ids, mode: "practice", title: "Remediation · " + H.objLabel(k), back: "#exams", why: Object.fromEntries(ids.map(id => [id, "Remediation after a timed exam: questions you haven't seen first"])) }); };

/* ---------- 7. concept pages link the interactive tools in their lessons ---------- */
J.TOOLS = { firm: "Firm finance simulator", cash: "Cash-flow simulator", pay: "Payment application calculator", chg: "Change-mechanism tool", viewer: "Control-layer detail viewer",
  dm: "Delivery-method comparison", ev: "Earned-value calculator", cpm: "CPM schedule exercise", budget: "Budget and staffing tool", zone: "Zoning capacity calculator", grade: "Grading exercise",
  site: "Site-analysis explorer", prog: "Programming calculator", cmp: "Site comparison", adj: "Adjacency exercise", trib: "Tributary-area calculator", shade: "Shading simulator",
  sel: "Structural system selector", lp: "Load-path explorer", env: "Envelope calculator", calc: "Calculator" };
J.toolsFor = (cid) => { const c = ARE.CONCEPTS[cid]; if (!c) return []; const out = [], seen = new Set();
  [...new Set((c.lessons || []).map(x => x[0]))].forEach(lid => { const l = E.LMAP[lid]; if (!l) return;
    const re = /data-(pcx|cex|pdx|pjx|pax|ppx|ix)="([a-z0-9-]+)"/g; let m; const body = String(l.body || "");
    while ((m = re.exec(body))) { const key = m[1] + ":" + m[2]; if (seen.has(key)) continue; seen.add(key); out.push({ lid, attr: m[1], v: m[2], name: J.TOOLS[m[2]] || "Interactive tool" }); } });
  return out; };
ARE.ACTS.jrtool = (t) => { J.pendingTool = `[data-${t.dataset.attr}="${t.dataset.v}"]`; location.hash = "#lesson-" + t.dataset.lesson; };

/* ---------- 4. first-run setup on the dashboard ---------- */
J.needsSetup = () => !E.S.attempts.length && !((E.S.planner.divs || []).length) && !(E.S.onboard && E.S.onboard.t);
J.setupCard = () => { const sel = J.UIdivs || [];
  return `<section class="panel stack jr-setup" id="jrsetup" aria-labelledby="jrsetupH"><div class="row between"><h2 id="jrsetupH">Set up your study (optional, about a minute)</h2><button class="btn ghost small" data-act="jrskip">Skip for now</button></div>
<p class="muted" style="margin:0">These answers set which division the plan leans toward, how long each session is and how the weeks are spread before your exam. They stay in this browser, and you can change them any time in the Study Planner. They are not evidence of what you know: only your own answers count toward competency.</p>
<div class="f"><span>Divisions you plan to take, in order (tap to add)</span><div class="row">${ARE.DIVISIONS.map(d => `<button class="chip ${sel.includes(d.id) ? "on" : ""}" data-act="jrdiv" data-div="${d.id}" aria-pressed="${sel.includes(d.id)}">${sel.includes(d.id) ? sel.indexOf(d.id) + 1 + ". " : ""}${esc(d.code)}</button>`).join("")}</div></div>
<div class="row" style="align-items:flex-end"><label class="f">First exam date (if booked)<input type="date" id="jrDate"></label>
<label class="f">Study days per week<input type="number" id="jrDays" min="1" max="7" value="5" style="width:90px"></label>
<label class="f">Minutes per session<select id="jrMins">${[15, 30, 45, 60].map(m => `<option value="${m}" ${m === 30 ? "selected" : ""}>${m}</option>`).join("")}</select></label></div>
<div class="row"><button class="btn primary" data-act="jrsave">Save and start with a diagnostic</button></div></section>`; };
Object.assign(ARE.ACTS, {
  jrdiv: (t) => { const a = J.UIdivs = J.UIdivs || [], d = t.dataset.div, i = a.indexOf(d); if (i >= 0) a.splice(i, 1); else a.push(d); H.rerender(); },
  jrskip: () => { E.S.onboard = { t: Date.now(), skipped: true }; E.save(); H.rerender(); },
  jrsave: () => {
    const P = E.S.planner, divs = (J.UIdivs || []).slice();
    if (!divs.length) return H.toast("Pick at least one division, or use Skip for now.");
    const date = (document.getElementById("jrDate") || {}).value || "", days = Math.min(7, Math.max(1, +(document.getElementById("jrDays") || {}).value || 5)), mins = +(document.getElementById("jrMins") || {}).value || 30;
    P.divs = divs; P.examDates = Object.assign({}, P.examDates || {}); if (date) P.examDates[divs[0]] = date;
    P.days = days; P.mins = mins; E.normPlanner(P);
    E.S.onboard = { t: Date.now(), skipped: false }; J.UIdivs = null; E.save();
    if (L && L.buildToday) { L.buildToday(mins); E.save(); }
    location.hash = "#today";
  }
});
const prevAfter = ARE.AFTER;
ARE.AFTER = (h) => { if (prevAfter) prevAfter(h);
  const cm = /^concept-([a-z0-9-]+)/.exec(h || ""); if (cm && !document.getElementById("jrtools")) { const T = J.toolsFor(cm[1]), main = document.getElementById("main");
    if (T.length && main) { const el = document.createElement("section"); el.className = "panel stack"; el.id = "jrtools";
      el.innerHTML = `<h2>Try it: interactive tools</h2><p class="muted" style="margin:0">Change the inputs and watch the result. Working a tool is practice, not evidence; the questions afterwards are.</p><ul class="c9-list">${T.map(x => `<li><button class="btn small" data-act="jrtool" data-lesson="${x.lid}" data-attr="${x.attr}" data-v="${x.v}">${esc(x.name)}</button> <span class="muted">in ${esc(E.LMAP[x.lid].title)}</span></li>`).join("")}</ul>`;
      const learn = [...main.querySelectorAll("section h2")].find(x => /^Learn/.test(x.textContent)); (learn ? learn.closest("section") : main.lastElementChild).after(el); } }
  const lm = /^lesson-([a-z0-9-]+)/.exec(h || ""); if (lm && E.LMAP[lm[1]] && !document.getElementById("jrreview")) { const main = document.getElementById("main"), h1 = main && main.querySelector("h1");
    if (h1) { const n = document.createElement("p"); n.id = "jrreview"; n.className = "muted"; n.style.cssText = "font-size:var(--t-xs);margin:4px 0 0;max-width:75ch";
      n.textContent = "Review status: written and checked for internal consistency; not yet checked line by line against primary sources. Confirm code values and contract terms against the edition that applies to you."; h1.after(n); } }
  if (/^lesson-/.test(h || "") && J.pendingTool) { const sel = J.pendingTool; J.pendingTool = null; setTimeout(() => { const t = document.querySelector(sel); if (t) { t.scrollIntoView({ block: "start" }); t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); } }, 60); }
  if (h === "dashboard" && J.needsSetup() && !document.getElementById("jrsetup")) { const main = document.getElementById("main"), hd = main && main.querySelector("header, .dash-h, h1");
    const box = document.createElement("div"); box.innerHTML = J.setupCard(); const el = box.firstElementChild;
    const anchor = hd ? (hd.closest("header") || hd.parentElement) : null; if (anchor && anchor.parentElement === main) anchor.after(el); else if (main) main.prepend(el); } };
})();
