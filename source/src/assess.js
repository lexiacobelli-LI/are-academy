/* ============================================================
   ASSESS (Phase 3): learning support around the existing question bank
     · assisted answers: hints, worked solutions, tutor help and retries are recorded (a.as)
       and excluded from competency evidence (see engine memo)
     · mistake analysis: inferred category, the learner can correct it; recommendations
     · targeted practice: one session drawn from every weak signal, with a reason per question
     · similar questions: same objective, different question, variants preferred
     · session analysis: by objective, cognitive level, confidence vs. correctness, assistance
   Question schema extensions (all optional, backward compatible):
     lvl 1|2|3 · sec (lesson anchor) · obj2 [secondary objectives] · tags [] · hint · steps [] (calculation)
     principle · misc [common misconceptions] · vg (variant group) · verify {s, by, d, note} · hist [{d, n}]
   ============================================================ */
(function () {
const E = ARE.E, H = ARE.H, L = ARE.L, R = ARE.R, A = ARE.A = {};
const esc = H.esc, DAY = 864e5;
const strip = (t) => String(t || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

/* ---------- mistake analysis ---------- */
A.MK = {
  gap: ["Knowledge gap", "I didn't know this"],
  concept: ["Conceptual misunderstanding", "I thought it worked differently"],
  calc: ["Calculation error", "I made an arithmetic or units mistake"],
  misread: ["Misread the question", "I missed a key word or detail"],
  term: ["Terminology confusion", "I mixed up two terms"],
  judgment: ["Professional judgment", "I chose a defensible action, but not the best one"],
  guess: ["Low-confidence response", "I was guessing"],
  repeat: ["Repeated misconception", "I've missed this the same way before"]
};
const TRIGFOR = { calc: "calc", term: "confuse_pair", concept: "confused", repeat: "repeat", gap: "wrong", misread: "wrong", judgment: "wrong", guess: "wrong" };
A.last = (qid) => { for (let i = E.S.attempts.length - 1; i >= 0; i--) if (E.S.attempts[i].q === qid) return E.S.attempts[i]; return null; };
A.isCalc = (q) => q.type === "calc" || /Calculation/.test(q.fmt || "") || !!(q.steps && q.steps.length);
A.infer = (q, a) => {
  if (!a || a.ok) return null;
  const prev = E.S.attempts.filter(x => x.q === q.id && x !== a && !x.ok);
  if (a.ch !== undefined && prev.some(x => x.ch === a.ch)) return { k: "repeat", why: "you chose this same answer before" };
  if (a.c === 3) return { k: "concept", why: "you were very sure, which usually points to a misconception" };
  if (A.isCalc(q)) return { k: "calc", why: "this is a calculation question" };
  if (a.c === 1) return { k: "guess", why: "you marked yourself as guessing" };
  if (q.lvl === 3 || (R && R.level(q) === "judge")) return { k: "judgment", why: "this question asks for the best professional action" };
  return { k: "gap", why: "no other signal, so this is a best guess" };
};
A.setMistake = (qid, k) => {
  const a = A.last(qid), q = E.QMAP[qid]; if (!a || !q || a.ok) return;
  a.mk = k;
  try { L.addTrigger(q.obj, TRIGFOR[k] || "wrong", { q: qid, mk: k, via: "self" }); } catch (e) {}
  E.save();
};
/* what to do next for each kind of mistake; every item is a real destination in the app */
A.recs = (q, k) => {
  const l = q.lesson && E.LMAP[q.lesson];
  const secName = l && q.sec && (ARE.LSEC || {})[l.id] && ARE.LSEC[l.id][q.sec];
  const sec = l ? `<button class="btn small" data-act="gosec" data-lesson="${l.id}" data-sec="${esc(q.sec || "s-content")}">Re-read: ${esc(secName || l.title)}</button>` : "";
  const sim = `<button class="btn small" data-act="similar" data-id="${q.id}">Practice a similar question</button>`;
  const tutor = (m, t) => `<button class="btn small ghost" data-act="tutor" data-m="${m}">✦ ${t}</button>`;
  const cards = l ? `<button class="btn small ghost" data-act="fcdeck" data-lesson="${l.id}">Flashcards for this lesson</button>` : "";
  const out = {
    gap: [sec, cards, sim],
    concept: [sec, tutor("compare", "Explain it a different way"), sim],
    calc: [q.steps ? `<span class="muted" style="font-size:var(--t-sm)">The worked steps are shown above. Redo them on paper before moving on.</span>` : "", sec, sim],
    misread: [`<span class="muted" style="font-size:var(--t-sm)">Before choosing next time, underline the priority words (best, first, most, except) and the numbers you're given.</span>`, sim],
    term: [cards, `<a class="btn small ghost" href="#reference">Look it up in the glossary</a>`, sim],
    judgment: [l && /pd-/.test(q.sec || "") ? `<button class="btn small" data-act="gosec" data-lesson="${l.id}" data-sec="pd-choose">Work the scenario exercises</button>` : sec, tutor("why", "Why is the other answer better?"), sim],
    guess: [sec, `<span class="muted" style="font-size:var(--t-sm)">It will come back sooner in your spaced reviews.</span>`],
    repeat: [sec, tutor("compare", "Explain it a different way"), `<a class="btn small ghost" href="#note-${q.obj}">Open the learning note</a>`, sim]
  }[k] || [sec, sim];
  return out.filter(Boolean);
};
A.mistakeBox = (q) => {
  const a = A.last(q.id); if (!a || a.ok) return "";
  const inf = A.infer(q, a), k = a.mk || (inf && inf.k);
  return `<div class="mk-box"><span class="eyebrow">Why did you miss it?</span>
${!a.mk && inf ? `<p class="muted" style="font-size:var(--t-sm);margin:2px 0 6px">Inferred: <b>${esc(A.MK[inf.k][0])}</b>, because ${esc(inf.why)}. Change it if that's not right.</p>` : ""}
<div class="mk-chips" role="group" aria-label="Reason for the mistake">${Object.entries(A.MK).map(([key, [t, d]]) => `<button class="chip ${a.mk === key ? "on" : ""}" data-act="mk" data-id="${q.id}" data-k="${key}" title="${esc(d)}">${esc(t)}</button>`).join("")}</div>
${k ? `<div class="mk-recs"><span class="eyebrow">Recommended next</span><div class="row">${A.recs(q, k).join("")}</div></div>` : ""}</div>`;
};

/* ---------- similar questions: same objective, a different question; another variant first ---------- */
A.similar = (q, n) => {
  const recent = new Set(E.S.attempts.filter(a => Date.now() - a.t < 3 * DAY).map(a => a.q));
  const ok = (x) => x.id !== q.id && !x.case && x.type !== "order" && x.type !== "match";
  const pool = E.questions.filter(x => ok(x) && (x.obj === q.obj || (x.obj2 || []).includes(q.obj) || (q.obj2 || []).includes(x.obj)));
  const score = (x) => (q.vg && x.vg === q.vg ? 4 : 0) + (q.sec && x.sec === q.sec ? 2 : 0) + ((x.tags || []).filter(t => (q.tags || []).includes(t)).length) - (recent.has(x.id) ? 5 : 0) + Math.random();
  return pool.sort((a, b) => score(b) - score(a)).slice(0, n || 3).map(x => x.id);
};

/* ---------- targeted practice: weak signals → one session, each question with its reason ---------- */
A.targeted = (n) => {
  n = n || 10;
  const now = Date.now(), pick = [], why = {};
  const latest = {}; E.S.attempts.forEach(a => { if (E.QMAP[a.q]) latest[a.q] = a; });
  const recentQ = new Set(E.S.attempts.filter(a => now - a.t < 2 * DAY).map(a => a.q));
  const ex = (E.examDates ? E.examDates() : [])[0];
  const focus = (q) => ex && ex.days <= 90 && q.div === ex.div ? 1 : 0;
  const ok = (q) => q && !q.case && q.type !== "order" && q.type !== "match";
  const add = (id, reason) => { const q = E.QMAP[id]; if (!ok(q) || pick.includes(id) || pick.length >= n) return false; pick.push(id); why[id] = reason; return true; };
  // a question answered in the last two days is swapped for a different one on the same objective
  const addFresh = (id, reason) => { if (!recentQ.has(id)) return add(id, reason); const alt = A.similar(E.QMAP[id], 4).find(x => !recentQ.has(x) && !pick.includes(x)); return alt ? add(alt, reason + " (a different question on the same objective)") : false; };
  const wrong = Object.values(latest).filter(a => !a.ok).map(a => ({ a, q: E.QMAP[a.q] }));
  // 1 confident and wrong: likely misconceptions
  wrong.filter(x => x.a.c === 3 || x.a.mk === "concept" || x.a.mk === "repeat").sort((x, y) => focus(y.q) - focus(x.q)).slice(0, Math.ceil(n * 0.3)).forEach(x => addFresh(x.q.id, "Likely misconception: you were sure but wrong"));
  // 2 other wrong answers
  wrong.sort((x, y) => focus(y.q) - focus(x.q) || y.a.t - x.a.t).slice(0, Math.ceil(n * 0.3)).forEach(x => addFresh(x.q.id, "You answered this incorrectly last time"));
  // 3 correct but guessing
  Object.values(latest).filter(a => a.ok && a.c === 1).slice(-3).forEach(a => addFresh(a.q, "Correct last time, but you were guessing"));
  // 4 due for spaced review
  E.dueIds().slice(0, Math.ceil(n * 0.2)).forEach(id => add(id, "Due for spaced review"));
  // 5 flagged
  Object.keys(E.S.flags || {}).filter(k => E.S.flags[k]).slice(0, 2).forEach(id => addFresh(id, "You flagged this question"));
  // 6 objectives with too little evidence: unseen questions, nearest exam's division first
  if (R && pick.length < n) {
    const thin = Object.keys(ARE.OBJ).filter(k => ["none", "thin"].includes(R.obj(k).status) && (E.objQAll[k] || []).length).sort((a, b) => (ex && ARE.OBJ[b].div === ex.div) - (ex && ARE.OBJ[a].div === ex.div) || ARE.OBJ[b].w - ARE.OBJ[a].w);
    const seen = new Set(Object.keys(latest));
    for (const k of thin) { if (pick.length >= n) break; const id = (E.objQAll[k] || []).find(x => !seen.has(x) && ok(E.QMAP[x]) && !pick.includes(x)); if (id) add(id, "Not enough evidence yet on " + ARE.DIV[ARE.OBJ[k].div].code + " " + ARE.OBJ[k].code); }
  }
  return { ids: pick, why };
};
A.targetedSummary = () => { const t = A.targeted(10); const c = {}; Object.values(t.why).forEach(r => { const k = r.replace(/ \(.*\)$/, "").replace(/ on [A-Za-z]+ [\d.]+$/, ""); c[k] = (c[k] || 0) + 1; }); return { n: t.ids.length, c }; };

/* ---------- session analysis for the results screen ---------- */
A.analysis = (s) => {
  const rows = s.qids.map(id => { const q = E.QMAP[id]; return { id, q, ok: E.grade(q, s.resp[id]), conf: (s.conf || {})[id] || 0, as: (s.assist || {})[id] || null, lv: R ? R.level(q) : "recall", flag: !!(E.S.flags || {})[id] }; });
  const LV = { recall: "Level 1 · recall", apply: "Level 2 · application", analyze: "Level 3 · analysis", judge: "Level 3 · judgment" };
  const byLv = {}; rows.forEach(r => { const k = LV[r.lv]; byLv[k] = byLv[k] || [0, 0]; byLv[k][0]++; if (r.ok) byLv[k][1]++; });
  const cell = (c, ok) => rows.filter(r => r.conf === c && r.ok === ok).length;
  const anyConf = rows.some(r => r.conf);
  const assisted = rows.filter(r => r.as).length, flagged = rows.filter(r => r.flag);
  const conceptsToReview = Array.from(new Set(rows.filter(r => !r.ok || (r.ok && r.conf === 1)).map(r => r.q.obj)));
  const pc = (a, b) => b ? Math.round(a / b * 100) + "%" : "—";
  return `<section class="panel stack sess-an"><h2>Session analysis</h2>
<div class="grid g2" style="gap:var(--s4)">
<div><span class="eyebrow">By cognitive demand</span><table class="tbl"><tbody>${Object.entries(byLv).map(([k, [n, ok]]) => `<tr><td>${k}</td><td class="mono">${ok}/${n}</td><td class="mono">${pc(ok, n)}</td></tr>`).join("")}</tbody></table></div>
<div><span class="eyebrow">Confidence vs. correctness</span>${anyConf ? `<table class="tbl conf-grid"><thead><tr><th></th><th>Correct</th><th>Incorrect</th></tr></thead><tbody>
<tr><th scope="row">Very sure</th><td>${cell(3, true)} <small class="muted">solid</small></td><td class="${cell(3, false) ? "bad" : ""}">${cell(3, false)} <small class="muted">likely misconception</small></td></tr>
<tr><th scope="row">Somewhat sure</th><td>${cell(2, true)}</td><td>${cell(2, false)}</td></tr>
<tr><th scope="row">Guessing</th><td>${cell(1, true)} <small class="muted">lucky? review</small></td><td>${cell(1, false)} <small class="muted">needs teaching</small></td></tr></tbody></table>
<p class="muted" style="font-size:var(--t-xs);margin:4px 0 0">Confidence never changes your score. ${rows.filter(r => !r.conf).length ? rows.filter(r => !r.conf).length + " answer(s) had no confidence marked." : ""}</p>` : `<p class="muted" style="font-size:var(--t-sm)">You didn't mark confidence this time. Marking it before answering helps separate guesses from understanding.</p>`}</div></div>
<p style="font-size:var(--t-sm);margin:0">${assisted ? `<b>${assisted}</b> answer${assisted === 1 ? " was" : "s were"} given with help (hint, worked solution, tutor or retry). ${assisted === 1 ? "It's" : "They're"} saved in your history but don't count toward competency. ` : "All answers were independent. "}${flagged.length ? `<b>${flagged.length}</b> flagged: ${flagged.map(r => `<span class="chip code">${H.objLabel(r.q.obj)}</span>`).join(" ")}` : ""}</p>
${conceptsToReview.length ? `<div><span class="eyebrow">Concepts to review</span><div class="list">${conceptsToReview.slice(0, 6).map(k => { const lid = (E.objLessons[k] || [])[0]; return `<div class="row between" style="flex-wrap:nowrap;gap:8px"><span style="min-width:0"><span class="chip code">${H.objLabel(k)}</span> ${esc(ARE.OBJ[k].title)}</span><span class="row" style="flex-wrap:nowrap">${lid ? `<a class="btn small ghost" href="#lesson-${lid}">Lesson</a>` : ""}<button class="btn small" data-act="quiz" data-obj="${k}">Practice</button></span></div>`; }).join("")}</div></div>` : ""}
<div class="row"><span class="eyebrow" style="width:100%">Recommended next</span><button class="btn primary" data-act="targeted">Targeted practice</button>${s.qids.some(id => !E.grade(E.QMAP[id], s.resp[id])) ? `<button class="btn" data-act="practicemissed">Retry the missed questions</button>` : ""}<a class="btn ghost" href="#today">Today's plan</a></div></section>`;
};

/* ---------- actions ---------- */
Object.assign(ARE.ACTS, {
  mk: (t) => { A.setMistake(t.dataset.id, t.dataset.k); H.rerender(); },
  similar: (t) => { const q = E.QMAP[t.dataset.id]; const ids = A.similar(q, 3); if (!ids.length) { H.toast("No other questions on this objective yet."); return; } H.startSession({ qids: ids, mode: "practice", title: "Similar questions · " + H.objLabel(q.obj) }); },
  targeted: () => { const t = A.targeted(10); if (!t.ids.length) { H.toast("Nothing to target yet. Answer some questions first."); return; } H.startSession({ qids: t.ids, mode: "practice", title: "Targeted practice", why: t.why }); },
  qhint: () => { const s = H.session(); const id = s.qids[s.i], q = E.QMAP[id]; s.assist = s.assist || {}; s.assist[id] = s.assist[id] || "hint"; s.hint = s.hint || {}; s.hint[id] = 1;
    if (!q.hint && (q.type === "mc" || q.type === "ms") && Array.isArray(q.opts)) { const keys = Array.isArray(q.ans) ? q.ans : [q.ans]; s.strike = s.strike || {}; const cur = s.strike[id] = s.strike[id] || []; const w = q.opts.map((_, i) => i).filter(i => !keys.includes(i) && !cur.includes(i)); if (w.length > 1) cur.push(w[Math.floor(Math.random() * w.length)]); }
    E.saveSession(s); H.rerender(); },
  qsteps: () => { const s = H.session(); const id = s.qids[s.i]; s.assist = s.assist || {}; s.assist[id] = s.assist[id] || "solution"; s.showSteps = s.showSteps || {}; s.showSteps[id] = 1; E.saveSession(s); H.rerender(); },
  qretry: () => { const s = H.session(); const id = s.qids[s.i]; s.assist = s.assist || {}; s.assist[id] = "retry"; delete s.checked[id]; delete s.resp[id]; if (s.strike) delete s.strike[id]; E.saveSession(s); H.rerender(); }
});

/* hint / worked-solution controls shown before answering in learning practice */
A.helpRow = (q, s) => {
  const id = q.id, used = (s.assist || {})[id];
  const hint = (s.hint || {})[id] ? (q.hint ? `<div class="q-hint"><b>Hint:</b> ${q.hint}</div>` : `<div class="q-hint">One wrong answer has been struck out.</div>`) : "";
  const steps = (s.showSteps || {})[id] && q.steps ? `<div class="q-steps"><b>Worked solution</b><ol>${q.steps.map(x => `<li>${x}</li>`).join("")}</ol></div>` : "";
  const canHint = q.hint || q.type === "mc" || q.type === "ms";
  return `${hint}${steps}<div class="help-row">${canHint && !(s.hint || {})[id] ? `<button class="btn small ghost" data-act="qhint">Hint</button>` : ""}${q.steps && !(s.showSteps || {})[id] ? `<button class="btn small ghost" data-act="qsteps">Show worked solution</button>` : ""}<span class="muted">${used ? "Help used: this answer won't count toward competency." : "Help is available, but answers given with help don't count toward competency."}</span></div>`;
};
/* extra explanation blocks for questions with the extended schema */
A.explainPlus = (q) => {
  const out = [];
  if (q.steps && q.steps.length) out.push(`<div class="fb-steps"><span class="eyebrow">Calculation, step by step</span><ol>${q.steps.map(x => `<li>${x}</li>`).join("")}</ol></div>`);
  if (q.principle) out.push(`<div class="fb-prin"><span class="eyebrow">Underlying principle</span><p>${q.principle}</p></div>`);
  if ((q.misc || []).length) out.push(`<div class="fb-misc"><span class="eyebrow">Common misconception${q.misc.length > 1 ? "s" : ""} this targets</span><ul>${q.misc.map(m => `<li>${m}</li>`).join("")}</ul></div>`);
  if ((q.obj2 || []).length) out.push(`<p class="muted" style="font-size:var(--t-sm);margin:0">Also relates to: ${q.obj2.filter(k => ARE.OBJ[k]).map(k => `<span class="chip code">${H.objLabel(k)}</span>`).join(" ")} <span class="muted">(evidence is recorded on the primary objective)</span></p>`);
  if (q.verify) out.push(`<p class="muted" style="font-size:var(--t-xs);margin:0">Content status: ${esc(A.VS[q.verify.s] || q.verify.s)}${q.verify.src ? " · " + esc(q.verify.src) + (q.verify.loc ? " " + esc(q.verify.loc) : "") : ""}${q.verify.d ? " · " + esc(q.verify.d) : ""}${q.verify.note ? " · " + esc(q.verify.note) : ""}</p>`);
  else out.push(`<p class="muted" style="font-size:var(--t-xs);margin:0">Content status: not yet reviewed against a source. Automated checks only (key, options, duplicates); treat the key as provisional and report anything that looks wrong.</p>`);
  return out.join("");
};
A.VS = { source: "Answer key checked against the source document text", internal: "Internally reviewed (key, wording, distractors, arithmetic, objective fit); not checked against a primary source", unreviewed: "Not yet reviewed", flagged: "Flagged for technical review",
  "calc-checked": "Calculation recomputed from the stated data and method; inputs not checked against a source", "issuer-pub": "Compared with a publication of the issuing body, not the code book or contract itself" };
/* ---------- question bank report (content administration; Settings → Content quality) ---------- */
A.lv = (q) => q.lvl || (R ? ({ recall: 1, apply: 2, analyze: 3, judge: 3 })[R.level(q)] : 1);
A.vs = (q) => (q.verify && q.verify.s) || "unreviewed";
A.complete = (q) => { const ex = strip(q.explain).length >= 60; if ((q.type === "mc" || q.type === "ms") && Array.isArray(q.opts)) return ex && Array.isArray(q.why) && q.why.length === q.opts.length && q.why.every(w => strip(w).length > 0); return ex; };
A.bankReport = () => {
  const UI = H.UI, f = UI.qbf = UI.qbf || { div: "", obj: "", lvl: "", vs: "" };
  const QA = ARE.QA, all = QA.all(), S = QA.summary();
  const dup = new Set(S.findings.filter(x => x.check === "duplicate").map(x => x.id));
  const review = new Set(S.findings.filter(x => x.sev === "high" || x.sev === "medium").map(x => x.id));
  const qs = all.filter(q => (!f.div || q.div === f.div) && (!f.obj || q.obj === f.obj) && (!f.lvl || String(A.lv(q)) === f.lvl) && (!f.vs || A.vs(q) === f.vs));
  const cnt = (arr, fn) => { const c = {}; arr.forEach(x => { const k = fn(x); c[k] = (c[k] || 0) + 1; }); return c; };
  const lvC = cnt(qs, A.lv), fmtC = cnt(qs, q => q.case ? "Case study item" : (q.fmt || q.type)), vsC = cnt(qs, A.vs);
  const objs = Object.values(ARE.OBJ).filter(o => (!f.div || o.div === f.div) && (!f.obj || o.key === f.obj));
  const objRows = objs.map(o => { const list = all.filter(q => q.obj === o.key); const hi = list.filter(q => A.lv(q) >= 2).length; return { o, n: list.length, hi, l3: list.filter(q => A.lv(q) === 3).length, thin: list.length < 6 || hi < 2 }; });
  const missingMap = all.filter(q => !ARE.OBJ[q.obj] || ARE.OBJ[q.obj].div !== q.div);
  const bar = (n, tot) => `<span class="qb-bar"><i style="width:${tot ? Math.round(n / tot * 100) : 0}%"></i></span>`;
  const sel = (id, opts, cur, label) => `<label class="f"><span>${label}</span><select id="${id}"><option value="">All</option>${opts.map(([v, t]) => `<option value="${esc(v)}" ${cur === v ? "selected" : ""}>${esc(t)}</option>`).join("")}</select></label>`;
  const T = qs.length;
  return `<section class="panel stack qbank" id="qbank"><h2>Question bank</h2>
<p class="muted" style="font-size:var(--t-sm);margin:0">Counts come straight from the bank (${all.length} questions including case-study items). Coverage thresholds are this app's own working rule: an objective is flagged when it has fewer than 6 questions or fewer than 2 above Level 1.</p>
<div class="row qb-f">${sel("qbDiv", ARE.DIVISIONS.map(d => [d.id, d.code + " " + d.name]), f.div, "Division")}${sel("qbObj", Object.values(ARE.OBJ).filter(o => !f.div || o.div === f.div).map(o => [o.key, ARE.DIV[o.div].code + " " + o.code + " " + o.title.slice(0, 48)]), f.obj, "Objective")}${sel("qbLvl", [["1", "Level 1 · recall"], ["2", "Level 2 · application"], ["3", "Level 3 · analysis/judgment"]], f.lvl, "Cognitive demand")}${sel("qbVs", Object.entries(A.VS).map(([k, t]) => [k, t.split(";")[0]]), f.vs, "Verification")}</div>
<div class="kv qb-kpi"><div><b>${T}</b><span>questions shown</span></div><div><b>${qs.filter(A.complete).length}</b><span>complete explanations</span></div><div><b>${qs.filter(q => q.ref).length}</b><span>cite a reference</span></div><div><b>${qs.filter(q => A.vs(q) === "source").length}</b><span>verified against source</span></div><div><b>${qs.filter(q => review.has(q.id)).length}</b><span>need technical review</span></div><div><b>${qs.filter(q => dup.has(q.id)).length}</b><span>possible duplicates</span></div></div>
<div class="grid g3" style="gap:var(--s4)">
<div><span class="eyebrow">Cognitive demand</span><table class="tbl"><tbody>${[1, 2, 3].map(l => `<tr><td>Level ${l}</td><td class="mono">${lvC[l] || 0}</td><td>${bar(lvC[l] || 0, T)}</td></tr>`).join("")}</tbody></table></div>
<div><span class="eyebrow">Format</span><table class="tbl"><tbody>${Object.entries(fmtC).sort((a, b) => b[1] - a[1]).map(([k, n]) => `<tr><td>${esc(k)}</td><td class="mono">${n}</td></tr>`).join("")}</tbody></table></div>
<div><span class="eyebrow">Verification status</span><table class="tbl"><tbody>${Object.keys(A.VS).map(k => `<tr><td title="${esc(A.VS[k])}">${esc(A.VS[k].split(";")[0])}</td><td class="mono">${vsC[k] || 0}</td></tr>`).join("")}</tbody></table>
<p class="muted" style="font-size:var(--t-xs);margin:4px 0 0">No question is marked verified against its source yet: that needs a person with the cited documents.</p></div></div>
${!f.obj ? `<details ${f.div ? "open" : ""}><summary><b>Coverage by objective</b> · <span class="muted">${objRows.filter(r => r.thin).length} of ${objRows.length} flagged as insufficient</span></summary><div class="scroll"><table class="tbl"><thead><tr><th>Objective</th><th>Questions</th><th>Level 2+</th><th>Level 3</th><th></th></tr></thead><tbody>${objRows.sort((a, b) => a.n - b.n).map(r => `<tr><td><span class="chip code">${ARE.DIV[r.o.div].code} ${r.o.code}</span> ${esc(r.o.title)}</td><td class="mono">${r.n}</td><td class="mono">${r.hi}</td><td class="mono">${r.l3}</td><td>${r.thin ? `<span class="st-pill st-weak">insufficient</span>` : ""}</td></tr>`).join("")}</tbody></table></div></details>` : ""}
${missingMap.length ? `<p><b>${missingMap.length}</b> questions have a missing or mismatched objective mapping: ${missingMap.slice(0, 12).map(q => `<span class="chip code">${esc(q.id)}</span>`).join(" ")}</p>` : `<p class="muted" style="font-size:var(--t-sm);margin:0">Every question maps to an objective in its own division.</p>`}
<details><summary><b>Pilot set</b> · <span class="muted">${(ARE.PILOT || []).length} questions with the full Phase 3 schema</span></summary><div class="scroll"><table class="tbl"><thead><tr><th>Question</th><th>Level</th><th>Format</th><th>Section</th><th>Hint</th><th>Steps</th><th>Principle</th><th>Status</th></tr></thead><tbody>${(ARE.PILOT || []).map(id => { const q = E.QMAP[id]; if (!q) return ""; return `<tr><td class="mono">${esc(id)}</td><td>${A.lv(q)}</td><td>${esc(q.fmt || q.type)}</td><td>${esc(q.sec || "—")}</td><td>${q.hint ? "✓" : "—"}</td><td>${q.steps ? "✓" : "—"}</td><td>${q.principle ? "✓" : "—"}</td><td>${esc(A.vs(q))}</td></tr>`; }).join("")}</tbody></table></div></details></section>`;
};
document.addEventListener("change", (e) => {
  const t = e.target, map = { qbDiv: "div", qbObj: "obj", qbLvl: "lvl", qbVs: "vs" }; if (!map[t.id]) return;
  const f = H.UI.qbf = H.UI.qbf || {}; f[map[t.id]] = t.value; if (t.id === "qbDiv") f.obj = ""; H.rerender();
});

})();
