/* ============================================================
   ADAPT (Phase 4): one evidence model feeding competency, retention, recommendations and plans.
   Data (all in the existing saved state; older saves simply start empty):
     attempts[]   question answers (existing) + n (attempt number), seen, lv (level at the time), cn (concepts), dup
     events[]     other learning events: lesson_open, section, ix, flashcard, note, check, exam, hint, reveal
     cret{}       concept retention schedule: { iv days, due, last, n, lapses }
   Rules:
     · competency (readiness.js) uses only independent, non-duplicate answers; thresholds in R.CFG
     · concepts sit under objectives; concept results never award objective competency
     · an overdue review means "retention unconfirmed", never a lower level
   ============================================================ */
(function () {
const E = ARE.E, H = ARE.H, L = ARE.L, R = ARE.R;
const esc = H.esc, DAY = 864e5;
const strip = (t) => String(t || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const P4 = ARE.P4 = {};

/* ---------- 1. learning events ---------- */
P4.EVENT_TYPES = { lesson_open: "Lesson opened", section: "Lesson section studied", ix: "Interactive exercise completed", flashcard: "Flashcard reviewed", note: "Note written", check: "Knowledge check completed", exam: "Practice exam completed", hint: "Hint requested", reveal: "Worked solution revealed" };
/* the same event for the same thing within the window is merged, so refreshes and double taps don't multiply */
P4.log = (type, data, windowMin) => {
  const S = E.S; S.events = S.events || [];
  const key = type + "|" + (data && (data.key || data.lesson || data.q || data.obj) || "");
  const now = Date.now(), w = (windowMin == null ? 10 : windowMin) * 60000;
  for (let i = S.events.length - 1; i >= 0 && i >= S.events.length - 60; i--) { const e = S.events[i]; if (e.k === key && now - e.t < w) { e.t2 = now; return e; } }
  const q = data && data.q ? E.QMAP[data.q] : null, l = data && data.lesson ? E.LMAP[data.lesson] : null;
  const ev = Object.assign({ id: now.toString(36) + Math.random().toString(36).slice(2, 6), type, t: now, k: key, div: (q && q.div) || (l && l.div) || (data && data.div) || null, obj: (q && q.obj) || (data && data.obj) || (l && (l.obj || [])[0]) || null }, data || {});
  S.events.push(ev); if (S.events.length > 3000) S.events.splice(0, S.events.length - 3000);
  E.save(); return ev;
};

/* answers: attempt number, previously seen, level and concepts at the time; duplicates marked */
E.hooks.record.push((q, a) => {
  const prior = E.S.attempts.filter(x => x.q === q.id && x !== a);
  a.n = prior.length + 1; a.seen = prior.length > 0;
  a.lv = ARE.A ? ARE.A.lv(q) : undefined;
  const cn = P4.conceptsOf(q); if (cn.length) a.cn = cn;
  const last = prior[prior.length - 1];
  if (last && last.ok === a.ok && last.m === a.m && a.t - last.t < 5000) a.dup = 1; // same submission twice
  if (!q.ai && !String(q.id).startsWith("ai-") && !a.as && !a.dup) cn.forEach(c => P4.schedule(c, a));
});

/* ---------- 2. concepts beneath objectives ---------- */
/* Each concept names the objectives it informs and the lesson sections that teach it. Concept results
   are shown on their own; they never raise or lower objective competency. */
ARE.CONCEPTS = ARE.CONCEPTS || {};
const C = (id, name, objs, lessons, tags) => ARE.CONCEPTS[id] = { id, name, objs, lessons, tags };
C("stipulated-sum", "Stipulated sum compensation", ["pcm-3.2", "pcm-3.3"], [["pcm-delivery", "pd-comp"]], ["stip"]);
C("hourly-cap", "Hourly compensation and not-to-exceed caps", ["pcm-3.2", "pcm-3.3"], [["pcm-delivery", "pd-comp"]], ["nte"]);
C("percentage-fee", "Percentage of construction cost", ["pcm-3.1", "pcm-3.2"], [["pcm-delivery", "pd-comp"]], ["pct"]);
C("unit-fee", "Unit cost compensation", ["pcm-3.1"], [["pcm-delivery", "pd-comp"]], ["unit-fee"]);
C("billing-rate", "Billing rates and DPE multipliers", ["pcm-3.1", "pcm-3.2"], [["pcm-delivery", "pd-rate"]], ["billing-rate"]);
C("break-even", "Break-even and effective multipliers", ["pcm-3.1", "pcm-2.1"], [["pcm-delivery", "pd-rate"], ["pcm-finance", null]], ["multiplier", "firm-finance"]);
C("cm-types", "CM as adviser vs. CM at risk", ["pcm-3.2"], [["pcm-delivery", "pd-delivery"]], ["cm"]);
C("gmp", "Guaranteed maximum price", ["pcm-3.2", "pcm-3.3", "pjm-3.3"], [["pcm-delivery", "pd-delivery"], ["pcm-delivery", "pd-price"]], ["gmp"]);
C("design-build", "Design-build roles and bridging", ["pcm-3.2"], [["pcm-delivery", "pd-delivery"]], ["design-build"]);
C("ipd", "Integrated project delivery", ["pcm-3.2"], [["pcm-delivery", "pd-delivery"]], ["ipd"]);
C("delivery-choice", "Choosing a delivery method from owner priorities", ["pcm-3.2"], [["pcm-delivery", "pd-choose"]], ["owner-priorities"]);
/* explicit question → concept mapping for the pilot; other questions fall back to tags */
P4.QCN = {
  "q-pcm-p01": ["cm-types"], "q-pcm-p02": ["billing-rate"], "q-pcm-p03": ["stipulated-sum"], "q-pcm-p04": ["delivery-choice", "cm-types"], "q-pcm-p05": ["gmp"],
  "q-pcm-p06": ["percentage-fee"], "q-pcm-p07": ["design-build"], "q-pcm-p08": ["gmp", "cm-types"], "q-pcm-p09": ["hourly-cap"], "q-pcm-p10": ["unit-fee"],
  "q-pcm-p11": ["ipd"], "q-pcm-p12": ["cm-types"], "q-pcm-p13": ["cm-types"], "q-pcm-p14": ["break-even"], "q-pcm-p15": ["hourly-cap"], "q-pcm-p16": ["gmp", "cm-types"],
  "q-pcm-08": ["hourly-cap"], "q-pcm-09": ["cm-types"], "q-pcm-x17": ["delivery-choice", "design-build"], "q-pcm-v30": ["design-build"],
  "q-pcm-x18": ["hourly-cap"], "q-pcm-y18": ["stipulated-sum"], "q-pcm-z03": ["percentage-fee"], "q-pcm-v14": ["delivery-choice"], "q-pcm-v15": ["design-build"],
  "q-pcm-w16": ["ipd"], "q-pcm-y17": ["gmp"], "q-pcm-u07": ["hourly-cap"], "q-pcm-z01": ["billing-rate"], "q-pcm-02": ["break-even"], "q-pcm-x09": ["break-even"], "q-pcm-w02": ["break-even"], "q-pcm-v05": ["break-even"], "q-pcm-z02": ["billing-rate"]
};
P4.conceptsOf = (q) => {
  if (!q) return [];
  if (q.cn) return q.cn;
  if (P4.QCN[q.id]) return P4.QCN[q.id];
  const tags = q.tags || [];
  return Object.values(ARE.CONCEPTS).filter(c => c.tags.some(t => tags.includes(t))).map(c => c.id);
};
P4.conceptQs = (cid) => E.questions.filter(q => !q.case && !q.ai && !String(q.id).startsWith("ai-") && P4.conceptsOf(q).includes(cid)).map(q => q.id);
/* concept status from independent answers; "limited evidence" is never read as poor performance */
P4.concept = (cid) => {
  const c = ARE.CONCEPTS[cid]; if (!c) return null;
  const ids = new Set(P4.conceptQs(cid));
  const at = E.S.attempts.filter(a => ids.has(a.q) && !a.as && !a.dup);
  const latest = {}; at.forEach(a => latest[a.q] = a);
  const recent = at.slice(-8), n = at.length, ok = at.filter(a => a.ok).length, rok = recent.filter(a => a.ok).length;
  const distinct = new Set(at.map(a => a.q)).size;
  const confWrong = Object.values(latest).filter(a => !a.ok && (a.c === 3 || a.mk === "concept" || a.mk === "repeat")).length;
  const guesses = Object.values(latest).filter(a => a.ok && a.c === 1).length;
  const ret = (E.S.cret || {})[cid];
  let status = "none";
  if (!n) status = "none";
  else if (n < 3 || distinct < 2) status = "limited";
  else if (rok / recent.length < 0.6 || confWrong) status = "gap";
  else if (rok / recent.length >= 0.8 && distinct >= 3) status = "secure";
  else status = "mixed";
  return { c, n, ok, acc: n ? ok / n : null, recentAcc: recent.length ? rok / recent.length : null, distinct, bank: ids.size, confWrong, guesses, status, last: n ? at[at.length - 1].t : 0, due: ret ? ret.due : null, overdue: ret && ret.due < Date.now() };
};
P4.CSTATUS = { none: ["Not assessed", "No independent answers yet; this is not a sign of weak understanding."], limited: ["Limited evidence", "Fewer than 3 answers, or only one question: too early to judge."], gap: ["Needs work", "Recent accuracy under 60%, or a likely misconception not yet corrected."], mixed: ["Mixed", "Some correct, some not; more practice will clarify."], secure: ["Secure", "80%+ recent accuracy on 3 or more different questions."] };

/* ---------- 3. retention scheduling by concept ---------- */
/* Simple expanding intervals: correct and sure → interval × 2.2 (first review after 3 days);
   correct but guessing → 2 days; wrong → 1 day. Only independent answers move the schedule. */
P4.schedule = (cid, a) => {
  const S = E.S; S.cret = S.cret || {};
  const r = S.cret[cid] = S.cret[cid] || { iv: 0, due: 0, last: 0, n: 0, lapses: 0 };
  if (a.ok && a.c !== 1) r.iv = r.iv ? Math.min(120, r.iv * 2.2) : 3;
  else if (a.ok) r.iv = 2;
  else { r.iv = 1; r.lapses++; if (a.c === 3) r.mis = a.t; }
  r.last = a.t; r.n++; r.due = a.t + r.iv * DAY;
};
P4.dueConcepts = () => Object.entries(E.S.cret || {}).filter(([k, r]) => ARE.CONCEPTS[k] && r.due <= Date.now()).sort((a, b) => (b[1].mis || 0) - (a[1].mis || 0) || a[1].due - b[1].due).map(([k, r]) => ({ id: k, r, days: Math.floor((Date.now() - r.due) / DAY) }));
/* a review question: same concept, preferring one not answered in the last 7 days (a different variant) */
P4.reviewQ = (cid, used) => {
  const recent = new Set(E.S.attempts.filter(a => Date.now() - a.t < 7 * DAY).map(a => a.q));
  const pool = P4.conceptQs(cid).filter(id => !(used || []).includes(id) && E.QMAP[id].type !== "order" && E.QMAP[id].type !== "match");
  return pool.find(id => !recent.has(id)) || pool[0] || null;
};
P4.retentionSet = (n) => { const out = [], why = {}; P4.dueConcepts().forEach(d => { if (out.length >= n) return; const id = P4.reviewQ(d.id, out); if (id) { out.push(id); why[id] = `Retention review: ${ARE.CONCEPTS[d.id].name}${d.days > 0 ? ` (due ${d.days} day${d.days === 1 ? "" : "s"} ago)` : ""}`; } }); return { ids: out, why }; };

/* ---------- 4. recommendations ---------- */
/* Every recommendation names the activity, the concept/objective, a time estimate, the reason and the
   evidence behind it, and links straight to the activity. Sources are only data the app holds. */
const MINQ = 2; // minutes per question, close to the exam's own pace
const objName = (k) => ARE.DIV[ARE.OBJ[k].div].code + " " + ARE.OBJ[k].code;
P4.recommend = (opts) => {
  opts = opts || {};
  const now = Date.now(), out = [];
  const ex = (E.examDates ? E.examDates() : [])[0];
  const exDiv = ex && ex.days <= 120 ? ex.div : null;
  const boost = (div) => div && div === exDiv ? 1.5 : 1;
  const indep = E.S.attempts.filter(a => !a.as && !a.dup && E.QMAP[a.q]);
  const today = E.dayKey(now);
  const doneToday = new Set((E.S.events || []).filter(e => E.dayKey(e.t) === today).map(e => e.k));
  // a new student: a diagnostic first, then the first lesson
  if (indep.length < 5) {
    const d = exDiv || (E.S.planner.divs || [])[0] || ARE.DIVISIONS[0].id;
    out.push({ id: "diag-" + d, kind: "diagnostic", pri: 100, title: `Take a ${ARE.DIV[d].code} diagnostic`, obj: null, div: d, mins: 12 * MINQ,
      why: "There isn't enough answer history yet to tell what you know.", evidence: `${indep.length} independent answers so far.`, act: { a: "diagnostic", div: d } });
    const l = E.lessons.find(x => x.div === d && !(E.S.lessons[x.id] && E.S.lessons[x.id].done));
    if (l) out.push({ id: "lesson-" + l.id, kind: "lesson", pri: 90, title: `Study “${l.title}”`, obj: (l.obj || [])[0], div: d, mins: l.minutes, why: "First lesson not yet completed in this division.", evidence: "Lesson not completed.", href: "#lesson-" + l.id });
  }
  // possible misconceptions: sure-but-wrong or the same wrong choice twice, not since corrected
  Object.keys(ARE.OBJ).forEach(k => {
    const ev = R.obj(k); if (!ev.misconceptions.length) return;
    const m = ev.misconceptions[0], q = E.QMAP[m.q]; if (!q) return;
    const cn = P4.conceptsOf(q)[0], cname = cn ? ARE.CONCEPTS[cn].name : ARE.OBJ[k].title;
    out.push({ id: "mis-" + m.q, kind: "misconception", pri: 80 * boost(q.div), title: `Re-study ${cname}, then try a different question`, concept: cn, obj: k, div: q.div, mins: 8,
      why: "A likely misconception: " + (m.confident ? "you were very sure but chose a wrong answer" : "you chose the same wrong answer twice") + ".",
      evidence: `${objName(k)} · “${strip(m.stem).slice(0, 90)}…”${m.chosen ? ` → you chose “${strip(m.chosen).slice(0, 60)}”` : ""}`,
      act: q.lesson && q.sec ? { a: "gosec", lesson: q.lesson, sec: q.sec } : { a: "similar", id: q.id }, then: { a: "similar", id: q.id } });
  });
  // weak concepts with enough evidence
  Object.keys(ARE.CONCEPTS).forEach(cid => {
    const s = P4.concept(cid); if (!s || s.status !== "gap" || s.confWrong) return;
    out.push({ id: "con-" + cid, kind: "concept", pri: 70 * boost(ARE.OBJ[s.c.objs[0]] && ARE.OBJ[s.c.objs[0]].div), title: `Practise ${s.c.name}`, concept: cid, obj: s.c.objs[0], mins: 5 * MINQ,
      why: "Recent accuracy on this concept is low.", evidence: `${Math.round(s.recentAcc * 100)}% on your last ${Math.min(8, s.n)} independent answers across ${s.distinct} questions.`, act: { a: "conceptset", c: cid } });
  });
  // retention reviews due
  P4.dueConcepts().slice(0, 3).forEach(d => {
    const c = ARE.CONCEPTS[d.id];
    out.push({ id: "ret-" + d.id, kind: "retention", pri: (d.r.mis ? 65 : 50) + Math.min(10, d.days), title: `Retention review: ${c.name}`, concept: d.id, obj: c.objs[0], mins: 3 * MINQ,
      why: d.days > 0 ? `Due ${d.days} day${d.days === 1 ? "" : "s"} ago; your retention isn't confirmed until you answer again.` : "Due today.",
      evidence: `Last answered ${H.fmtDate(d.r.last)}; review interval ${Math.round(d.r.iv)} day${Math.round(d.r.iv) === 1 ? "" : "s"}.`, act: { a: "retention" } });
  });
  // correct guesses
  const lastByQ = {}; indep.forEach(a => lastByQ[a.q] = a);
  const guesses = Object.values(lastByQ).filter(a => a.ok && a.c === 1);
  if (guesses.length) out.push({ id: "guess", kind: "guess", pri: 45, title: `Check ${guesses.length} answer${guesses.length === 1 ? "" : "s"} you guessed right`, obj: E.QMAP[guesses[0].q].obj, mins: Math.min(6, guesses.length) * MINQ,
    why: "A correct guess isn't evidence of understanding.", evidence: `${guesses.length} question${guesses.length === 1 ? "" : "s"} answered correctly while marked "Guessing".`, act: { a: "targeted" } });
  // unassessed objectives in the exam division (or the first planned)
  const d2 = exDiv || (E.S.planner.divs || [])[0];
  if (d2) {
    const none = ARE.DIV[d2].objectives.filter(o => R.obj(o.key).status === "none" && (E.objQAll[o.key] || []).length).sort((a, b) => b.w - a.w);
    none.slice(0, 2).forEach(o => out.push({ id: "un-" + o.key, kind: "unassessed", pri: 40 * boost(d2), title: `First questions on ${objName(o.key)}`, obj: o.key, div: d2, mins: 5 * MINQ,
      why: "No evidence yet on this objective. That isn't the same as not knowing it.", evidence: `${o.title}. Exam weight ${Math.round(o.w * 100) / 100}.`, act: { a: "quiz", obj: o.key } }));
  }
  // next incomplete lesson (curriculum order is the prerequisite order)
  const ld = d2 || (indep.length ? E.QMAP[indep[indep.length - 1].q].div : ARE.DIVISIONS[0].id);
  const nl = E.lessons.find(x => x.div === ld && !(E.S.lessons[x.id] && E.S.lessons[x.id].done));
  if (nl && !out.some(r => r.id === "lesson-" + nl.id)) out.push({ id: "lesson-" + nl.id, kind: "lesson", pri: 35 * boost(ld), title: `Study “${nl.title}”`, obj: (nl.obj || [])[0], div: ld, mins: nl.minutes,
    why: "Next lesson in curriculum order that isn't complete.", evidence: E.S.lessons[nl.id] ? "Opened but the knowledge check isn't passed yet." : "Not opened yet.", href: "#lesson-" + nl.id });
  // don't repeat what was just done today
  out.forEach(r => { if (r.href && doneToday.has("lesson_open|" + r.href.slice(8))) r.pri -= 20; });
  const list = out.sort((a, b) => b.pri - a.pri);
  if (opts.maxMins) return list.filter(r => r.mins <= opts.maxMins);
  return list;
};
P4.recBtn = (r, cls) => r.href ? `<a class="btn ${cls || "small"}" href="${r.href}">Start</a>` : `<button class="btn ${cls || "small"}" data-act="${r.act.a}" ${Object.entries(r.act).filter(([k]) => k !== "a").map(([k, v]) => `data-${k}="${esc(v)}"`).join(" ")}>Start</button>`;
P4.recCard = (r) => `<div class="rec"><div class="rec-main"><b>${esc(r.title)}</b><span class="rec-meta">${r.obj && ARE.OBJ[r.obj] ? `<span class="chip code">${objName(r.obj)}</span>` : ""}${r.concept && ARE.CONCEPTS[r.concept] ? `<span class="chip">${esc(ARE.CONCEPTS[r.concept].name)}</span>` : ""}<span class="muted">~${r.mins} min</span></span>
<details class="rec-why"><summary>Why this?</summary><p>${esc(r.why)}</p><p class="muted">Evidence: ${esc(r.evidence)}</p></details></div>${P4.recBtn(r)}</div>`;

/* ---------- 5. diagnostic for new students: one question per section of a division, mixed levels ---------- */
P4.diagnostic = (div) => {
  const d = ARE.DIV[div], ids = [];
  d.sections.forEach(sec => {
    const objs = d.objectives.filter(o => o.sec === sec.n).map(o => o.key);
    const pool = E.questions.filter(q => objs.includes(q.obj) && !q.case && (q.type === "mc" || q.type === "ms"));
    const lv = [1, 2, 3].map(l => pool.filter(q => ARE.A.lv(q) === l));
    lv.forEach(arr => { if (arr.length && ids.length < 12) ids.push(arr[Math.floor(Math.random() * arr.length)].id); });
  });
  return E.shuffle(ids).slice(0, 12);
};

/* ---------- 6. exam-date planning: estimated need vs. time available ---------- */
/* Estimates (documented working assumptions, shown to the student):
     lessons not completed: their stated minutes
     each objective below Proficient: 0.6 h of practice; Proficient: 0.25 h upkeep; Mastered: 0
     retention reviews: +15% of the above
     two full timed practice exams per division, each at the real test time plus 1 h to review
     final review: 4 h per division
   The plan is recalculated every time it is shown, from the current answers, dates and settings. */
const hrs = (t) => { const m = /(\d+)\s*h\s*(\d+)?/.exec(t || ""); return m ? (+m[1]) + (+(m[2] || 0)) / 60 : 3; };
P4.need = (div) => {
  const d = ARE.DIV[div];
  const lessons = E.lessons.filter(l => l.div === div && !(E.S.lessons[l.id] && E.S.lessons[l.id].done)).reduce((a, l) => a + (l.minutes || 30), 0) / 60;
  let practice = 0; d.objectives.forEach(o => { const lv = E.comp(o.key).level; practice += lv >= 4 ? 0 : lv === 3 ? 0.25 : 0.6; });
  const retention = (lessons + practice) * 0.15, exams = 2 * (hrs(d.time) + 1), final = 4;
  return { lessons, practice, retention, exams, final, total: lessons + practice + retention + exams + final };
};
P4.capacity = () => {
  const P = E.S.planner, perWeek = (P.days || 5) * (P.mins || 60) / 60, perDay = perWeek / 7;
  const ex = E.examDates ? E.examDates() : [];
  let cumNeed = 0;
  return ex.map(x => { const n = P4.need(x.div); cumNeed += n.total; const avail = x.days * perDay; return Object.assign({}, x, { need: n, cumNeed, avail, short: Math.max(0, cumNeed - avail), perWeek }); });
};
P4.capacityView = () => {
  const P = E.S.planner, rows = P4.capacity();
  if (!rows.length) return `<section class="panel stack"><h2>Time check</h2><p class="muted" style="margin:0">Add an exam date above to see whether your weekly study time covers what's left before it.</p></section>`;
  const f1 = (v) => (Math.round(v * 10) / 10).toFixed(1);
  const seg = (r) => { const n = r.need, tot = n.total || 1, parts = [["Learning", n.lessons], ["Applied practice", n.practice], ["Retention reviews", n.retention], ["Timed exams", n.exams], ["Final review", n.final]]; const start = Date.now(), end = new Date(r.date + "T00:00").getTime(); let acc = 0;
    return `<div class="ph-bar" role="img" aria-label="Phases before the ${ARE.DIV[r.div].code} exam">${parts.map(([t, h], i) => { const from = start + (end - start) * acc / tot; acc += h; return h > 0.05 ? `<span class="ph ph${i}" style="flex:${h}" title="${t}: about ${f1(h)} h, from ${H.fmtDate(from)}"><b>${t}</b><small>${f1(h)} h</small></span>` : ""; }).join("")}</div>`; };
  return `<section class="panel stack"><h2>Time check</h2>
<p class="muted" style="margin:0;font-size:var(--t-sm)">Your settings give about <b>${f1(rows[0].perWeek)} h a week</b>. The estimate below is recalculated from your current answers each time you open this page, so missed days, early finishes and new gaps all show up. The rules are listed underneath.</p>
<div class="scroll"><table class="tbl"><thead><tr><th>Exam</th><th>Date</th><th>Time available</th><th>Estimated need (cumulative)</th><th></th></tr></thead><tbody>${rows.map(r => `<tr><td><b>${ARE.DIV[r.div].code}</b></td><td>${esc(r.date)} · ${r.days} days</td><td class="mono">${f1(r.avail)} h</td><td class="mono">${f1(r.cumNeed)} h</td><td>${r.short > 0.5 ? `<span class="st-pill st-weak">short by ${f1(r.short)} h</span>` : `<span class="st-pill st-applied">fits</span>`}</td></tr>`).join("")}</tbody></table></div>
${rows.filter(r => r.short > 0.5).map(r => { const extraPerWeek = r.short / Math.max(1, r.days / 7); return `<p class="cap-warn"><b>${ARE.DIV[r.div].code} doesn't fit as planned.</b> You'd need about ${f1(extraPerWeek)} more hours a week, a later exam date, or to accept less practice in some areas. This plan won't squeeze the work into time that isn't there.</p>`; }).join("")}
${rows.map(r => `<div class="ph-wrap"><span class="eyebrow">${ARE.DIV[r.div].code} · phases until ${esc(r.date)}</span>${seg(r)}</div>`).join("")}
<details><summary class="muted">How the estimate is made</summary><ul class="prose" style="font-size:var(--t-sm);margin-top:6px"><li>Lessons not yet completed count at their stated length.</li><li>Each objective below Proficient adds 0.6 h of practice; Proficient objectives add 0.25 h of upkeep; Mastered add nothing.</li><li>Retention reviews add 15% on top.</li><li>Two full timed practice exams per division, at the real test time plus an hour each to review.</li><li>Four hours of final review per division.</li><li>Divisions are taken in date order, so time before an earlier exam goes to that division first.</li></ul><p class="muted" style="font-size:var(--t-xs)">These are planning estimates, not a prediction of your result. No plan can guarantee passing.</p></details></section>`;
};
document.addEventListener("change", (e) => {
  const t = e.target; if (t.id !== "plDays" && t.id !== "plMins") return;
  const P = E.S.planner;
  if (t.id === "plDays") P.days = Math.max(1, Math.min(7, +t.value || 5));
  if (t.id === "plMins") P.mins = Math.max(15, Math.min(480, +t.value || 60));
  P.days = P.days || 5; P.mins = P.mins || 60;
  P.hours = Math.round(P.days * P.mins / 60 * 10) / 10;
  E.save(); H.rerender();
});

/* ---------- 7. Progress → Analytics: the evidence itself, filterable ---------- */
P4.analyticsView = () => {
  const UI = H.UI, f = UI.af = UI.af || { div: "", obj: "", cn: "", range: "", mode: "", fmt: "", lvl: "" };
  const now = Date.now(), from = f.range ? now - (+f.range) * DAY : 0;
  const fmtOf = (q) => q.case ? "Case study item" : (q.fmt || q.type);
  const all = E.S.attempts.filter(a => E.QMAP[a.q]);
  const at = all.filter(a => { const q = E.QMAP[a.q]; return a.t >= from && (!f.div || q.div === f.div) && (!f.obj || q.obj === f.obj) && (!f.cn || P4.conceptsOf(q).includes(f.cn)) && (!f.mode || a.m === f.mode) && (!f.fmt || fmtOf(q) === f.fmt) && (!f.lvl || String(ARE.A.lv(q)) === f.lvl); });
  const ind = at.filter(a => !a.as && !a.dup), asd = at.filter(a => a.as);
  const pc = (n, d) => d ? Math.round(n / d * 100) + "%" : "—";
  const uniq = new Set(at.map(a => a.q)).size;
  const sel = (id, opts, cur, label) => `<label class="f"><span>${label}</span><select id="${id}"><option value="">All</option>${opts.map(([v, t]) => `<option value="${esc(v)}" ${String(cur) === String(v) ? "selected" : ""}>${esc(t)}</option>`).join("")}</select></label>`;
  const modes = Array.from(new Set(all.map(a => a.m).filter(Boolean)));
  const fmts = Array.from(new Set(all.map(a => fmtOf(E.QMAP[a.q]))));
  const filters = `<div class="row af-f">${sel("afDiv", ARE.DIVISIONS.map(d => [d.id, d.code]), f.div, "Division")}${sel("afObj", Object.values(ARE.OBJ).filter(o => !f.div || o.div === f.div).map(o => [o.key, objName(o.key) + " " + o.title.slice(0, 40)]), f.obj, "Objective")}${sel("afCn", Object.values(ARE.CONCEPTS).map(c => [c.id, c.name]), f.cn, "Concept")}${sel("afRange", [["7", "Last 7 days"], ["30", "Last 30 days"], ["90", "Last 90 days"]], f.range, "Dates")}${sel("afMode", modes.map(m => [m, m]), f.mode, "Mode")}${sel("afFmt", fmts.map(x => [x, x]), f.fmt, "Format")}${sel("afLvl", [["1", "Level 1"], ["2", "Level 2"], ["3", "Level 3"]], f.lvl, "Cognitive demand")}</div>`;
  if (!at.length) return `<section class="panel stack" id="evidence"><h2>Learning evidence</h2>${filters}<div class="empty"><span>${all.length ? "No answers match these filters." : "No answers yet. Evidence appears here as soon as you answer questions; nothing is estimated or filled in."}</span>${all.length ? "" : `<button class="btn small primary" data-act="diagnostic" data-div="${(E.examDates()[0] || {}).div || (E.S.planner.divs || [])[0] || "pcm"}">Take a diagnostic</button>`}</div></section>`;
  const lvT = [1, 2, 3].map(l => { const x = ind.filter(a => (a.lv || ARE.A.lv(E.QMAP[a.q])) === l); return [l, x.length, x.filter(a => a.ok).length]; });
  const cc = (c, ok) => ind.filter(a => a.c === c && a.ok === ok).length;
  // retention: a later independent answer 7+ days after a correct one on the same question
  const byQ = {}; ind.forEach(a => (byQ[a.q] = byQ[a.q] || []).push(a)); let rt = 0, rok = 0;
  Object.values(byQ).forEach(list => { for (let i = 0; i < list.length; i++) if (list[i].ok) { const later = list.slice(i + 1).find(b => b.t - list[i].t >= 7 * DAY); if (later) { rt++; if (later.ok) rok++; } break; } });
  const concepts = Object.values(ARE.CONCEPTS).filter(c => (!f.cn || c.id === f.cn) && (!f.div || c.objs.some(k => ARE.OBJ[k] && ARE.OBJ[k].div === f.div)) && (!f.obj || c.objs.includes(f.obj))).map(c => P4.concept(c.id));
  const lessonLink = (c) => { const [lid, sec] = c.lessons[0] || []; return lid && E.LMAP[lid] ? (sec ? `<button class="btn small ghost" data-act="gosec" data-lesson="${lid}" data-sec="${sec}">Lesson section</button>` : `<a class="btn small ghost" href="#lesson-${lid}">Lesson</a>`) : ""; };
  const exams = E.S.results.filter(r => (r.mode === "exam" || r.mode === "official" || r.form) && (!f.div || r.div === f.div) && r.t >= from).slice(-10).reverse();
  const divL = f.div ? E.lessons.filter(l => l.div === f.div) : E.lessons, lDone = divL.filter(l => E.S.lessons[l.id] && E.S.lessons[l.id].done).length;
  return `<section class="panel stack" id="evidence"><h2>Learning evidence</h2>
<p class="muted" style="margin:0;font-size:var(--t-sm)">Every figure below is counted from your saved answers. <b>Independent</b> means no hint, worked solution, tutor help or retry; only those count toward competency.</p>
${filters}
<div class="kv qb-kpi"><div><b>${at.length}</b><span>answers</span></div><div><b>${uniq}</b><span>different questions</span></div><div><b>${(at.length / (uniq || 1)).toFixed(1)}</b><span>answers per question (exposure)</span></div><div><b>${pc(ind.filter(a => a.ok).length, ind.length)}</b><span>independent accuracy (${ind.length})</span></div><div><b>${pc(asd.filter(a => a.ok).length, asd.length)}</b><span>assisted accuracy (${asd.length})</span></div><div><b>${rt ? pc(rok, rt) : "—"}</b><span>retention re-tests (${rt})</span></div><div><b>${lDone}/${divL.length}</b><span>lessons completed</span></div></div>
<div class="grid g2" style="gap:var(--s4)">
<div><span class="eyebrow">By cognitive demand (independent)</span><table class="tbl"><tbody>${lvT.map(([l, n, ok]) => `<tr><td>Level ${l}</td><td class="mono">${ok}/${n}</td><td class="mono">${pc(ok, n)}</td></tr>`).join("")}</tbody></table></div>
<div><span class="eyebrow">Confidence vs. correctness (independent)</span>${ind.some(a => a.c) ? `<table class="tbl conf-grid"><thead><tr><th></th><th>Correct</th><th>Incorrect</th></tr></thead><tbody><tr><th scope="row">Very sure</th><td>${cc(3, true)}</td><td class="${cc(3, false) ? "bad" : ""}">${cc(3, false)}</td></tr><tr><th scope="row">Somewhat sure</th><td>${cc(2, true)}</td><td>${cc(2, false)}</td></tr><tr><th scope="row">Guessing</th><td>${cc(1, true)}</td><td>${cc(1, false)}</td></tr></tbody></table>` : `<p class="muted" style="font-size:var(--t-sm)">No confidence marked on these answers.</p>`}</div></div>
<div><span class="eyebrow">Concepts</span>${concepts.length ? `<div class="scroll"><table class="tbl"><thead><tr><th>Concept</th><th>Status</th><th>Answers</th><th>Different questions</th><th>Recent accuracy</th><th>Next review</th><th></th></tr></thead><tbody>${concepts.map(s => `<tr><td>${esc(s.c.name)}<br><span class="muted" style="font-size:var(--t-xs)">${s.c.objs.filter(k => ARE.OBJ[k]).map(objName).join(", ")}</span></td><td><span class="st-pill ${({ none: "st-none", limited: "st-thin", gap: "st-weak", mixed: "st-recall", secure: "st-applied" })[s.status]}" title="${esc(P4.CSTATUS[s.status][1])}">${P4.CSTATUS[s.status][0]}</span></td><td class="mono">${s.n}</td><td class="mono">${s.distinct}/${s.bank}</td><td class="mono">${s.recentAcc === null ? "—" : pc(s.recentAcc * 100, 100)}</td><td>${s.due ? (s.overdue ? `<span class="st-pill st-thin">due</span>` : H.fmtDate(s.due)) : "—"}</td><td class="row" style="flex-wrap:nowrap;gap:4px">${lessonLink(s.c)}<button class="btn small" data-act="conceptset" data-c="${s.c.id}">Practise</button></td></tr>`).join("")}</tbody></table></div><p class="muted" style="font-size:var(--t-xs);margin:4px 0 0">Concepts are tagged so far for the Compensation & Project Delivery pilot. A concept's status describes that idea only; it doesn't change objective competency.</p>` : `<p class="muted" style="font-size:var(--t-sm)">No tagged concepts match these filters yet.</p>`}</div>
${exams.length ? `<div><span class="eyebrow">Practice exam history</span><table class="tbl"><tbody>${exams.map(r => `<tr><td class="mono">${H.fmtDate(r.t)}</td><td>${esc(r.title)}</td><td class="mono">${r.correct}/${r.n}</td><td class="mono">${pc(r.correct, r.n)}</td></tr>`).join("")}</tbody></table></div>` : ""}</section>`;
};
document.addEventListener("change", (e) => {
  const t = e.target, map = { afDiv: "div", afObj: "obj", afCn: "cn", afRange: "range", afMode: "mode", afFmt: "fmt", afLvl: "lvl" }; if (!map[t.id]) return;
  const f = H.UI.af = H.UI.af || {}; f[map[t.id]] = t.value; if (t.id === "afDiv") f.obj = ""; H.rerender();
});

/* ---------- actions ---------- */
Object.assign(ARE.ACTS, {
  diagnostic: (t) => { const div = t.dataset.div; const ids = P4.diagnostic(div); if (!ids.length) return H.toast("No questions available."); H.startSession({ qids: ids, mode: "practice", title: `${ARE.DIV[div].code} diagnostic`, div, why: Object.fromEntries(ids.map(id => [id, "Diagnostic: sampling every section of " + ARE.DIV[div].code])) }); },
  conceptset: (t) => { const cid = t.dataset.c; const recent = new Set(E.S.attempts.filter(a => Date.now() - a.t < 2 * DAY).map(a => a.q)); const ids = E.shuffle(P4.conceptQs(cid).filter(id => E.QMAP[id].type !== "order")).sort((a, b) => recent.has(a) - recent.has(b)).slice(0, 5); if (!ids.length) return H.toast("No questions on this concept yet."); H.startSession({ qids: ids, mode: "practice", title: "Concept · " + ARE.CONCEPTS[cid].name, why: Object.fromEntries(ids.map(id => [id, "Concept practice: " + ARE.CONCEPTS[cid].name])) }); },
  retention: () => { const r = P4.retentionSet(6); if (!r.ids.length) return H.toast("No retention reviews are due."); H.startSession({ qids: r.ids, mode: "review", title: "Retention review", why: r.why }); }
});

/* ---------- event hooks into existing features ---------- */
E.hooks.finish.push((x) => { if (x.mode === "check") P4.log("check", { key: x.title, n: x.n, ok: x.correct }, 0); else if (x.form || x.mode === "exam") P4.log("exam", { key: x.title, div: x.div, n: x.n, ok: x.correct }, 0); });
const prevAfter = ARE.AFTER;
ARE.AFTER = (h) => { if (prevAfter) prevAfter(h); if (h && h.startsWith("lesson-") && E.LMAP[h.slice(7)]) P4.log("lesson_open", { lesson: h.slice(7) }, 60); };
document.addEventListener("click", (e) => {
  const t = e.target.closest && e.target.closest("[data-act]"); if (!t) return;
  const s = H.session && H.session(), id = s && s.qids ? s.qids[s.i] : null;
  if (t.dataset.act === "qhint" && id) P4.log("hint", { q: id }, 30);
  if (t.dataset.act === "qsteps" && id) P4.log("reveal", { q: id }, 30);
}, true);
document.addEventListener("click", (e) => {
  const d = e.target.closest && e.target.closest(".ix [data-dx], .ix [data-sta]"); if (!d) return;
  const box = d.closest(".ix"), lid = (location.hash.match(/^#lesson-(.+)$/) || [])[1];
  if (box && lid) P4.log("ix", { key: box.dataset.key, lesson: lid, kind: box.dataset.ix }, 60);
});
document.addEventListener("change", (e) => { const n = e.target.closest && e.target.closest("textarea[data-note]"); if (n && n.value.trim().length > 20) P4.log("note", { key: n.dataset.note }, 60); });
})();
