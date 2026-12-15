/* ============================================================
   P5 (Phase 5): practice-exam options, post-exam performance report, blueprint coverage,
   and a pacing recommendation fed back into the Phase 4 recommendations.
   ============================================================ */
(function () {
const E = ARE.E, H = ARE.H, esc = H.esc, R = ARE.R, P4 = ARE.P4;
const P5 = ARE.P5 = {};
const pc = (a, b) => b ? Math.round(a / b * 100) + "%" : "—";
const mmss = (ms) => { const s = Math.round(ms / 1000); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
const parseMin = (s) => { const m = String(s || "").match(/(\d+)\s*h\s*(\d+)?/); return m ? (+m[1]) * 60 + (+(m[2] || 0)) : 180; };
/* NCARB pace for a division: total appointment test time ÷ items, in ms */
P5.pace = (div) => { const d = ARE.DIV[div]; return d ? parseMin(d.time) / d.items * 60000 : 120000; };
const secOf = (obj) => { const m = String(obj || "").match(/-(\d+)\./); return m ? +m[1] : 0; };
const FMT = { mc: "Multiple choice", ms: "Check all that apply", calc: "Numeric entry (practice format)", hot: "Hotspot", order: "Sequencing drill", match: "Matching drill" };
const LV = { recall: "Level 1 · recall", apply: "Level 2 · application", analyze: "Level 3 · analysis", judge: "Level 3 · judgment" };

/* ---------- 1. post-exam performance report ---------- */
P5.report = (s) => {
  if (!s || !s.done || s.qids.length < 5) return "";
  const t0 = s.start || 0;
  const rows = s.qids.map(id => {
    const q = E.QMAP[id]; if (!q) return null;
    const r = s.resp[id], ans = E.answered(q, r);
    const seen = E.S.attempts.some(a => a.q === id && a.t < t0);
    return { id, q, ok: ans && E.grade(q, r), ans, flag: !!(E.S.flags || {})[id], ms: (s.dur || {})[id] || 0, seen, as: !!(s.assist || {})[id],
      fmt: q.case ? "Case study" : (FMT[q.type] || q.type), calc: q.type === "calc" || !!q.steps || /calculat|multiplier|rate|percent|÷|×/i.test(q.q || ""), lv: R ? LV[R.level(q)] || "Level 1 · recall" : "" };
  }).filter(Boolean);
  const N = rows.length, ok = rows.filter(r => r.ok).length, un = rows.filter(r => !r.ans).length, fl = rows.filter(r => r.flag);
  const used = s.end && s.start ? s.end - s.start : rows.reduce((a, r) => a + r.ms, 0);
  const pace = s.div ? P5.pace(s.div) : null, avg = used / N;
  const grp = (key) => { const g = {}; rows.forEach(r => { const k = typeof key === "function" ? key(r) : r[key]; if (k == null) return; g[k] = g[k] || { n: 0, ok: 0, ms: 0 }; g[k].n++; g[k].ms += r.ms; if (r.ok) g[k].ok++; }); return g; };
  const table = (title, g, opt) => { const e = Object.entries(g); if (!e.length) return ""; return `<div><span class="eyebrow">${title}</span><table class="tbl"><tbody>${e.sort((a, b) => (opt && opt.byAcc) ? a[1].ok / a[1].n - b[1].ok / b[1].n : 0).map(([k, v]) => `<tr><td>${esc(k)}</td><td class="mono">${v.ok}/${v.n}</td><td class="mono">${pc(v.ok, v.n)}</td><td class="mono muted">${mmss(v.ms / v.n)}</td></tr>`).join("")}</tbody></table></div>`; };
  const byObj = grp(r => H.objLabel(r.q.obj) + " " + ((ARE.OBJ[r.q.obj] || {}).title || "").slice(0, 46));
  const byConcept = {}; if (P4) rows.forEach(r => P4.conceptsOf(r.q).forEach(c => { const n = (ARE.CONCEPTS[c] || {}).name || c; byConcept[n] = byConcept[n] || { n: 0, ok: 0, ms: 0 }; byConcept[n].n++; byConcept[n].ms += r.ms; if (r.ok) byConcept[n].ok++; }));
  const caseRows = rows.filter(r => r.q.case), calcRows = rows.filter(r => r.calc);
  const slow = pace ? rows.filter(r => r.ms > pace * 2).sort((a, b) => b.ms - a.ms).slice(0, 3) : [];
  const overPace = pace && avg > pace * 1.05;
  const notes = [];
  if (un) notes.push(`<b>${un}</b> item${un === 1 ? " was" : "s were"} left unanswered. On the ARE an unanswered item scores the same as a wrong one, so always mark an answer before time runs out.`);
  if (overPace) notes.push(`You averaged <b>${mmss(avg)}</b> per item against NCARB's pace of about <b>${mmss(pace)}</b> (test time ÷ items for this division). Practise timed sets to bring this down.`);
  else if (pace) notes.push(`Pace: <b>${mmss(avg)}</b> per item, within NCARB's pace of about ${mmss(pace)}.`);
  if (slow.length) notes.push(`Longest items: ${slow.map(r => `<span class="mono">${mmss(r.ms)}</span> on ${H.objLabel(r.q.obj)}${r.ok ? "" : " (missed)"}`).join(", ")}. Long time plus a miss usually means a concept gap, not just speed.`);
  if (s.formMeta && s.formMeta.shortage) notes.push(`This form had <b>${s.formMeta.items}</b> of the ${s.formMeta.official} items on the real exam because the bank has too few eligible items in some sections. Time was scaled to match.`);
  if (s.integ && (s.integ.leaves || s.integ.hidden)) notes.push(`This attempt was interrupted: you left the exam screen ${s.integ.leaves || 0} time${s.integ.leaves === 1 ? "" : "s"} and the window was in the background for ${mmss(s.integ.hiddenMs || 0)}. Treat the score with that in mind.`);
  const seen = rows.filter(r => r.seen), fresh = rows.filter(r => !r.seen);
  if (seen.length && fresh.length && seen.filter(r => r.ok).length / seen.length - fresh.filter(r => r.ok).length / fresh.length > 0.2) notes.push(`You scored much higher on questions you had seen before (${pc(seen.filter(r => r.ok).length, seen.length)}) than on new ones (${pc(fresh.filter(r => r.ok).length, fresh.length)}). Part of this score may be memory of the questions rather than of the material.`);
  return `<section class="panel stack p5-rep" id="p5rep"><h2>Exam performance</h2>
<div class="p5-kpis"><div><small>Raw accuracy</small><b>${pc(ok, N)}</b><span class="muted">${ok} of ${N}</span></div><div><small>Unanswered</small><b>${un}</b></div><div><small>Flagged</small><b>${fl.length}</b><span class="muted">${fl.filter(r => r.ok).length} correct</span></div><div><small>Time used</small><b>${mmss(used)}</b><span class="muted">${s.limit ? "of " + mmss(s.limit) : "untimed"}</span></div><div><small>Average per item</small><b>${mmss(avg)}</b><span class="muted">${pace ? "NCARB pace ≈ " + mmss(pace) : ""}</span></div></div>
${notes.length ? `<ul class="p5-notes">${notes.map(n => `<li>${n}</li>`).join("")}</ul>` : ""}
<div class="grid g2" style="gap:var(--s4)">
${table("By item format", grp("fmt"))}
${table("By cognitive level", grp("lv"))}
${table("Case study vs. stand-alone", grp(r => r.q.case ? "Case-study items" : "Stand-alone items"))}
${calcRows.length ? table("Calculation items", grp(r => r.calc ? "Calculation" : "Non-calculation")) : ""}
${table("Seen before vs. new", grp(r => r.seen ? "Seen before" : "First time"))}
${rows.some(r => r.as) ? table("Independent vs. assisted", grp(r => r.as ? "Assisted" : "Independent")) : ""}
${table("By objective (lowest first)", byObj, { byAcc: true })}
${Object.keys(byConcept).length ? table("By concept", byConcept, { byAcc: true }) : ""}
</div>
<p class="muted" style="font-size:var(--t-xs);margin:0">The right-hand column is average time per item. These are raw scores on original practice questions. NCARB reports scaled scores, so this is not a pass prediction.${caseRows.length ? " Case-study items count once each, like any other item." : ""}</p>
<div class="row">${overPace || un ? `<button class="btn primary" data-act="pacedset" data-div="${esc(s.div || "")}">15-item timed set at NCARB pace</button>` : ""}${fl.length ? `<button class="btn" data-act="p5flagged" data-ids="${fl.map(r => r.id).join(",")}">Review the ${fl.length} flagged item${fl.length === 1 ? "" : "s"}</button>` : ""}</div></section>`;
};

/* ---------- 2. custom practice: one builder (Platform Refinement 2A) ----------
   Merges the former "Build a quiz" (division incl. all, objective, any count 3–100, adaptive or random,
   timed, drills in practice) and "Custom practice set" (level, unseen/missed/flagged, feedback timing).
   Adds sections and estimated difficulty. Timed sets never include drills or generated items. */
const focusDiv = () => (ARE.PATH && ARE.PATH.focus && ARE.PATH.focus()) || (E.S.planner.divs || [])[0] || ARE.DIVISIONS[0].id;
const BO = () => {
  E.S.ui = E.S.ui || {};
  const o = E.S.ui.p5b = Object.assign({ div: focusDiv(), scope: "", sel: "adaptive", lv: "any", diff: "any", n: 10, fb: "now", drills: true }, E.S.ui.p5b || {});
  if (ARE.DF) o.div = ARE.DF.get();   // the builder's division is the page's division filter (2B)
  if ("src" in o) { if (o.src && o.src !== "all") o.sel = o.src; delete o.src; }   // saves from the older custom set
  if (o.div !== "all" && !ARE.DIV[o.div]) o.div = focusDiv();
  if (o.div === "all" || (o.scope && !(/^sec:\d+$/.test(o.scope) ? ARE.DIV[o.div].sections.some(x => "sec:" + x.n === o.scope) : ARE.DIV[o.div].objectives.some(x => x.key === o.scope)))) o.scope = "";
  o.n = Math.max(3, Math.min(100, +o.n || 10));
  return o;
};
const isDrillQ = (q) => q.type === "order" || q.type === "match";
P5.pool = (o) => {
  const timed = o.fb === "end", flags = E.S.flags || {}, seen = new Set(E.S.attempts.map(a => a.q)), missed = new Set(E.missedIds ? E.missedIds() : []);
  return E.questions.filter(q => !q.case && (o.div === "all" || q.div === o.div))
    .filter(q => !o.scope || (o.scope.startsWith("sec:") ? secOf(q.obj) === +o.scope.slice(4) : q.obj === o.scope))
    .filter(q => !isDrillQ(q) || (!timed && o.drills))
    .filter(q => !timed || !E.generated(q))
    .filter(q => o.lv === "any" || (R && (o.lv === "3" ? ["analyze", "judge"].includes(R.level(q)) : R.level(q) === (o.lv === "1" ? "recall" : "apply"))))
    .filter(q => o.diff === "any" || (q.diff || 2) === +o.diff)
    .filter(q => (o.sel !== "unseen" || !seen.has(q.id)) && (o.sel !== "missed" || missed.has(q.id)) && (o.sel !== "flagged" || flags[q.id]))
    .map(q => q.id);
};
P5.builder = () => {
  const o = BO(), n = P5.pool(o).length, k = Math.min(n, o.n), timed = o.fb === "end", d = ARE.DIV[o.div];
  const sel = (key, label, opts, dis) => `<label>${label}<select data-p5="${key}" ${dis ? "disabled" : ""}>${opts.map(x => Array.isArray(x[1]) ? `<optgroup label="${esc(x[0])}">${x[1].map(([v, l]) => `<option value="${v}" ${String(o[key]) === String(v) ? "selected" : ""}>${esc(l)}</option>`).join("")}</optgroup>` : `<option value="${x[0]}" ${String(o[key]) === String(x[0]) ? "selected" : ""}>${esc(x[1])}</option>`).join("")}</select></label>`;
  const scopes = d ? [["", "Whole division"]].concat(d.sections.map(x => [`Section ${x.n}: ${x.name}`, [["sec:" + x.n, `All of section ${x.n}`]].concat(d.objectives.filter(ob => ob.sec === x.n).map(ob => [ob.key, `${ob.code} ${ob.title.slice(0, 56)}`]))])) : [["", "Any (all divisions)"]];
  return `<section class="panel stack p5-build" id="px-custom"><h2>Custom practice</h2><p class="muted" style="max-width:75ch;margin:0">Choose what to practise and how. Case-study items stay in the full-length forms and in Case Studies.</p>
<div class="p5-form">
${sel("div", "Division", [["all", "All divisions (mixed)"]].concat(ARE.DIVISIONS.map(x => [x.id, `${x.code} ${x.name}`])))}
${sel("scope", "Section or objective", scopes, !d)}
${sel("sel", "Questions to use", [["adaptive", "Adaptive: missed and due first"], ["random", "Any, in random order"], ["unseen", "Not yet answered"], ["missed", "Previously missed"], ["flagged", "Flagged"]])}
${sel("lv", "Cognitive level", [["any", "Any"], ["1", "Level 1 · recall"], ["2", "Level 2 · application"], ["3", "Level 3 · analysis and judgment"]])}
${sel("diff", "Estimated difficulty", [["any", "Any"], ["1", "Easier"], ["2", "Moderate"], ["3", "Harder"]])}
<label>Number of questions<input type="number" data-p5="n" min="3" max="100" value="${o.n}" inputmode="numeric"></label>
${sel("fb", "Feedback", [["now", "After each question"], ["end", "At the end: timed, exam screen"]])}
</div>
<label class="p5-chk"><input type="checkbox" data-p5="drills" ${o.drills && !timed ? "checked" : ""} ${timed ? "disabled" : ""}> Include matching and sequencing drills${timed ? " (not in timed sets)" : ""}</label>
<div class="row"><button class="btn primary" data-act="p5start" ${n ? "" : "disabled"}>Start ${k} question${k === 1 ? "" : "s"}</button><span class="muted" id="p5n" aria-live="polite">${n} question${n === 1 ? "" : "s"} in the bank match${n === 1 ? "es" : ""}${n && n < o.n ? `, fewer than ${o.n}` : ""}.</span></div>
<p class="muted" style="font-size:var(--t-sm);margin:0">${timed ? "Timed works like the exam: multiple choice, check-all-that-apply and hotspot items only, calculations shown as multiple choice, no feedback until you submit, and time per item matched to each division's real pace." : "Practice shows the explanation after each answer."}</p></section>`;
};
P5.objCoverage = () => {
  const seen = new Set(E.S.attempts.map(a => a.q));
  const items = (d) => E.questions.filter(q => !q.case && q.div === d.id && !E.generated(q)).concat(ARE.CASES.flatMap(c => c.questions).filter(q => String(q.obj).startsWith(d.id + "-")));
  return `<section class="panel stack p5-cov" id="px-objcov"><h2>Items and what you've seen, by objective</h2><p class="muted" style="max-width:78ch;margin:0">Original items in the bank for each objective, stand-alone and case-study, and how many you have answered at least once.</p>
${ARE.DIVISIONS.filter(d0 => !ARE.DF || ARE.DF.ok(d0.id)).map(d0 => { const d = ARE.DIV[d0.id], all = items(d), sn = all.filter(q => seen.has(q.id)).length;
  return `<details><summary><b>${esc(d.code)}</b> <span class="muted">${sn} of ${all.length} seen</span></summary><div class="scroll"><table class="tbl"><thead><tr><th>Objective</th><th>Items</th><th>Seen</th><th>Share seen</th></tr></thead><tbody>
${d.objectives.map(ob => { const qs = all.filter(q => q.obj === ob.key), s = qs.filter(q => seen.has(q.id)).length; return `<tr><td>${esc(ob.code)} ${esc(ob.title)}</td><td class="mono">${qs.length}</td><td class="mono">${s}</td><td class="mono">${pc(s, qs.length)}</td></tr>`; }).join("")}</tbody></table></div></details>`; }).join("")}</section>`;
};

/* ---------- 3. blueprint coverage: bank size vs. NCARB section weights ---------- */
P5.coverage = () => {
  const rows = ARE.DIVISIONS.filter(d0 => !ARE.DF || ARE.DF.ok(d0.id)).map(d0 => {
    const d = ARE.DIV[d0.id], msum = d.sections.reduce((a, x) => a + (x.mid || (x.w[0] + x.w[1]) / 2), 0);
    const caseQ = ARE.CASES.filter(c => c.divs.includes(d.id)).flatMap(c => c.questions.map(q => Object.assign({ case: c.id }, q))).filter(q => String(q.obj).startsWith(d.id + "-"));
    const qs = E.questions.filter(q => q.div === d.id && !q.case && !q.ai && !String(q.id).startsWith("ai-") && q.type !== "order" && q.type !== "match").concat(caseQ.filter(q => q.type !== "order" && q.type !== "match"));
    const secs = d.sections.map(sec => {
      const want = Math.round(d.items * (sec.mid || (sec.w[0] + sec.w[1]) / 2) / msum);
      const bank = qs.filter(q => !q.case && secOf(q.obj) === sec.n).length, cs = qs.filter(q => q.case && secOf(q.obj) === sec.n).length;
      const st = bank >= want * 3 ? ["ok", "Enough for three forms without repeats"] : bank >= want ? ["mid", "Forms share some questions"] : ["low", `Short by ${want - bank}: forms reuse questions`];
      return { sec, want, bank, cs, st };
    });
    return { d, secs };
  });
  return `<section class="panel stack p5-cov" id="px-coverage"><h2>Blueprint coverage</h2><p class="muted" style="max-width:78ch">How this app's question bank lines up with NCARB's published section weights. “Per form” is the number of items a full-length form draws from each section at the real exam's item count. Where the bank is short, the forms reuse questions rather than filling the gap with unchecked ones, so repeat scores on those sections are less meaningful.</p>
${rows.map(({ d, secs }) => `<details><summary><b>${esc(d.code)}</b> <span class="muted">${secs.filter(x => x.st[0] === "low").length ? secs.filter(x => x.st[0] === "low").length + " section(s) short" : "all sections covered"}</span></summary><div class="scroll"><table class="tbl"><thead><tr><th>Section</th><th>NCARB weight</th><th>Per form</th><th>Bank</th><th>Case items</th><th>Status</th></tr></thead><tbody>
${secs.map(x => `<tr><td>${x.sec.n}. ${esc(x.sec.name)}</td><td class="mono">${x.sec.w[0]}–${x.sec.w[1]}%</td><td class="mono">${x.want}</td><td class="mono">${x.bank}</td><td class="mono">${x.cs}</td><td><span class="p5-st ${x.st[0]}">${x.st[1]}</span></td></tr>`).join("")}</tbody></table></div></details>`).join("")}</section>`;
};

/* ---------- 4. pacing feeds the recommendations ---------- */
P5.lastPace = () => {
  const r = E.S.results.filter(x => x.mode === "exam" && x.n >= 10 && x.div && x.dur).slice(-1)[0]; if (!r) return null;
  const avg = r.dur / r.n, pace = P5.pace(r.div);
  return { r, avg, pace, over: avg > pace * 1.05, un: r.un || 0 };
};
if (P4 && P4.recommend) {
  const base = P4.recommend;
  P4.recommend = (opts) => {
    const list = base(opts), lp = P5.lastPace();
    if (lp && (lp.over || lp.un) && Date.now() - lp.r.t < 21 * 864e5) {
      const item = { id: "pace-" + lp.r.div, kind: "pace", pri: 55, title: `Timed set at exam pace (${ARE.DIV[lp.r.div].code})`, div: lp.r.div, obj: null, mins: Math.round(15 * lp.pace / 60000),
        why: lp.over ? "Your last practice exam ran slower than NCARB's pace." : "Your last practice exam had unanswered items.",
        evidence: `${H.fmtDate(lp.r.t)}: ${mmss(lp.avg)} per item vs. about ${mmss(lp.pace)}${lp.un ? `; ${lp.un} unanswered` : ""}.`, act: { a: "pacedset", div: lp.r.div } };
      if (!opts || !opts.maxMins || item.mins <= opts.maxMins) { list.push(item); list.sort((a, b) => b.pri - a.pri); }
    }
    return list;
  };
}

/* ---------- actions ---------- */
document.addEventListener("change", (e) => { const t = e.target.closest && e.target.closest("[data-p5]"); if (!t) return; const o = BO(), k = t.dataset.p5;
  o[k] = k === "n" ? +t.value : k === "drills" ? t.checked : t.value;
  if (k === "div") { o.scope = ""; if (ARE.DF) { ARE.DF.set(t.value); H.rerender(); const el = document.querySelector('#px-custom [data-p5="div"]'); if (el) el.focus(); return; } }
  E.save();
  const box = document.getElementById("px-custom"); if (box) { box.outerHTML = P5.builder(); const el = document.querySelector(`#px-custom [data-p5="${k}"]`); if (el) el.focus(); } });
Object.assign(ARE.ACTS, {
  p5start: () => {
    const o = BO(), pool = P5.pool(o); if (!pool.length) return H.toast("No questions match those choices.");
    const ids = o.sel === "adaptive" ? E.pick({ ids: pool, n: o.n, adaptive: true }) : E.shuffle(pool).slice(0, o.n);
    const d = ARE.DIV[o.div], timed = o.fb === "end";
    const scope = !o.scope ? "" : o.scope.startsWith("sec:") ? " · section " + o.scope.slice(4) : " · " + H.objLabel(o.scope);
    const title = `${d ? d.code : "Mixed"} ${timed ? "timed set" : "practice set"}${scope}${{ any: "", 1: " · Level 1", 2: " · Level 2", 3: " · Level 3" }[o.lv]}${o.sel !== "adaptive" && o.sel !== "random" ? " · " + { unseen: "new", missed: "missed", flagged: "flagged" }[o.sel] : ""}`;
    if (timed) H.startSession({ qids: ids, mode: "exam", div: d ? o.div : null, title, limit: Math.round(ids.reduce((s, id) => s + P5.pace(E.QMAP[id].div), 0)), breakMin: 0 });
    else H.startSession({ qids: ids, mode: "practice", div: d ? o.div : null, title });
  },
  pacedset: (t) => {
    const div = t.dataset.div || (E.S.planner.divs || [])[0] || ARE.DIVISIONS[0].id;
    const ids = E.shuffle(E.questions.filter(q => q.div === div && !q.case && !q.ai && !String(q.id).startsWith("ai-") && q.type !== "order" && q.type !== "match").map(q => q.id)).slice(0, 15);
    H.startSession({ qids: ids, mode: "exam", div, title: `${ARE.DIV[div].code} timed set at NCARB pace`, limit: Math.round(P5.pace(div) * ids.length), breakMin: 0 });
  },
  p5flagged: (t) => H.startSession({ qids: t.dataset.ids.split(","), mode: "review", title: "Flagged in the last exam" })
});
})();
