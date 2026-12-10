/* ============================================================
   PjM curriculum batch 1 (Claude, 2026-12-10): scheduling, earned value, budgeting and staffing.
   All examples use one coordinated fictional project, the Harbourview Clinic fit-out (also the
   PjM case study): stipulated sum $240,000, consultants $60,000, target profit 15% of the
   architect's own fee, blended rate $120/h, CD labor budget $61,200 (510 h).
   Interactive tools (checked in tests/browser-pjm.cjs against hand-computed results):
     · CPM simulator: edit durations → ES, EF, LS, LF, total and free float, critical path,
       live network and Gantt chart, and an explanation of what changed
     · Earned value calculator with three forecasting methods and their assumptions
     · Project budget simulator: staff hours and billing rates, consultants, reimbursables,
       contingency and fee
   Existing lesson text, IDs and ChatGPT's CPM worked example are left as they are; new sections
   are appended with new IDs.
   ============================================================ */
(function () {
const H = ARE.H, esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const L = (id) => (ARE.LESSONS || []).find(l => l.id === id);
const money = (n) => (n < 0 ? "−$" : "$") + Math.round(Math.abs(n)).toLocaleString("en-US");
const PJ = ARE.PJ = ARE.PJ || {};

/* ---------- coordinated project data (Harbourview Clinic) ---------- */
PJ.NET = [ // CD, permit and bid network; durations in weeks, starting week 9 of the project
  { id: "A", t: "CD kickoff and base drawings", d: 2, p: [] },
  { id: "B", t: "MEP design and coordination (consultant)", d: 5, p: ["A"] },
  { id: "C", t: "Architectural details and specifications", d: 4, p: ["A"] },
  { id: "E", t: "Structural supports for rooftop units", d: 2, p: ["A"] },
  { id: "F", t: "Coordination and QC review set", d: 1, p: ["B", "C", "E"] },
  { id: "G", t: "Permit submission and review", d: 4, p: ["F"] },
  { id: "H", t: "Issue bid documents", d: 1, p: ["F"] },
  { id: "I", t: "Bidding", d: 2, p: ["H"] }
];
PJ.START_WEEK = 9;
PJ.STAFF = [ ["Principal", 30, 200], ["Project architect", 160, 140], ["Architect", 200, 110], ["Designer", 120, 90] ]; // CD phase: 510 h, $61,200

/* ---------- CPM engine (pure, tested) ---------- */
PJ.cpm = (acts) => {
  const order = [], seen = new Set(), by = Object.fromEntries(acts.map(a => [a.id, a]));
  const visit = (a) => { if (seen.has(a.id)) return; a.p.forEach(x => visit(by[x])); seen.add(a.id); order.push(a); };
  acts.forEach(visit);
  const r = {}; order.forEach(a => { const es = Math.max(0, ...a.p.map(x => r[x].ef)); r[a.id] = { es, ef: es + a.d }; });
  const T = Math.max(...Object.values(r).map(x => x.ef));
  const succ = Object.fromEntries(acts.map(a => [a.id, acts.filter(b => b.p.includes(a.id)).map(b => b.id)]));
  [...order].reverse().forEach(a => { const lf = succ[a.id].length ? Math.min(...succ[a.id].map(s => r[s].ls)) : T; r[a.id].lf = lf; r[a.id].ls = lf - a.d; });
  acts.forEach(a => { const x = r[a.id]; x.tf = x.ls - x.es; x.ff = (succ[a.id].length ? Math.min(...succ[a.id].map(s => r[s].es)) : T) - x.ef; x.crit = x.tf === 0; });
  const paths = []; const walk = (id, acc) => { const s = succ[id]; if (!s.length) { paths.push(acc); return; } s.forEach(n => walk(n, acc.concat(n))); };
  acts.filter(a => !a.p.length).forEach(a => walk(a.id, [a.id]));
  const len = (p) => p.reduce((t, id) => t + by[id].d, 0);
  return { r, T, paths: paths.map(p => ({ p, len: len(p) })).sort((a, b) => b.len - a.len), critical: paths.filter(p => len(p) === T).map(p => p.join("–")) };
};

/* ---------- CPM simulator widget ---------- */
const NODE_POS = { A: [40, 110], B: [190, 30], C: [190, 110], E: [190, 190], F: [340, 110], G: [490, 50], H: [490, 170], I: [620, 170] };
const netSvg = (acts, c) => {
  const by = Object.fromEntries(acts.map(a => [a.id, a]));
  const edges = acts.flatMap(a => a.p.map(p => { const [x1, y1] = NODE_POS[p], [x2, y2] = NODE_POS[a.id]; const crit = c.r[p].crit && c.r[a.id].crit && c.r[a.id].es === c.r[p].ef;
    return `<line x1="${x1 + 46}" y1="${y1}" x2="${x2 - 46}" y2="${y2}" class="${crit ? "pj-crit-e" : "dg-leader"}" marker-end="url(#pjArr${crit ? "C" : ""})"/>`; })).join("");
  const nodes = acts.map(a => { const [x, y] = NODE_POS[a.id], q = c.r[a.id];
    return `<g class="pj-node ${q.crit ? "crit" : ""}"><rect x="${x - 46}" y="${y - 30}" width="92" height="60" rx="4"/><text x="${x}" y="${y - 14}" text-anchor="middle" font-weight="700">${a.id} · ${a.d} wk</text>
<text x="${x - 40}" y="${y + 2}" font-size="10">ES ${q.es}</text><text x="${x + 40}" y="${y + 2}" font-size="10" text-anchor="end">EF ${q.ef}</text><text x="${x - 40}" y="${y + 16}" font-size="10">LS ${q.ls}</text><text x="${x + 40}" y="${y + 16}" font-size="10" text-anchor="end">LF ${q.lf}</text><text x="${x}" y="${y + 27}" font-size="10" text-anchor="middle">TF ${q.tf} · FF ${q.ff}</text></g>`; }).join("");
  return `<svg viewBox="0 0 680 230" role="img" aria-label="Activity-on-node network. Critical path ${c.critical.join(" and ")}, ${c.T} weeks." class="pj-net"><defs><marker id="pjArr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="currentColor"/></marker><marker id="pjArrC" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="pj-crit-f"/></marker></defs><g class="dg-text" font-size="12">${edges}${nodes}</g></svg>`;
};
const ganttSvg = (acts, c) => {
  const W = 640, x0 = 210, wk = (W - x0 - 10) / Math.max(c.T, 12), row = 24, h = acts.length * row + 34;
  const grid = Array.from({ length: Math.max(c.T, 12) + 1 }, (_, i) => `<line x1="${x0 + i * wk}" y1="20" x2="${x0 + i * wk}" y2="${h - 10}" class="pj-grid"/>${i < Math.max(c.T, 12) ? `<text x="${x0 + i * wk + wk / 2}" y="14" font-size="9" text-anchor="middle">${PJ.START_WEEK + i}</text>` : ""}`).join("");
  const bars = acts.map((a, i) => { const q = c.r[a.id], y = 24 + i * row;
    return `<text x="4" y="${y + 13}" font-size="11">${a.id} ${esc(a.t.length > 30 ? a.t.slice(0, 29) + "…" : a.t)}</text><rect x="${x0 + q.es * wk}" y="${y + 2}" width="${Math.max(1, a.d * wk)}" height="14" class="${q.crit ? "pj-bar crit" : "pj-bar"}"/>${q.tf ? `<rect x="${x0 + q.ef * wk}" y="${y + 6}" width="${q.tf * wk}" height="6" class="pj-float"/>` : ""}`; }).join("");
  return `<svg viewBox="0 0 ${W} ${h}" role="img" aria-label="Gantt chart from the same network, project weeks ${PJ.START_WEEK} to ${PJ.START_WEEK + c.T - 1}; critical activities filled dark, float shown as a thin bar." class="pj-gantt"><g class="dg-text">${grid}${bars}</g></svg>`;
};
const cpmState = { d: Object.fromEntries(PJ.NET.map(a => [a.id, a.d])), prev: null };
PJ.renderCpm = (el) => {
  const acts = PJ.NET.map(a => Object.assign({}, a, { d: cpmState.d[a.id] })), c = PJ.cpm(acts), base = PJ.cpm(PJ.NET);
  let why = `Critical path: <b>${c.critical.join(" and ")}</b>, ${c.T} weeks (project weeks ${PJ.START_WEEK}–${PJ.START_WEEK + c.T - 1}).`;
  if (cpmState.prev) { const p = cpmState.prev;
    if (p.T !== c.T) why += ` The project ${c.T > p.T ? "grew" : "shrank"} by ${Math.abs(c.T - p.T)} week${Math.abs(c.T - p.T) === 1 ? "" : "s"} because the change was on the longest path.`;
    else if (p.critical.join() !== c.critical.join()) why += " The duration did not change, but a different path is now (also) critical: an activity that had float used it all up.";
    else why += " The duration did not change: the activity you changed had enough float to absorb it, or it was shortened while another path still governs."; }
  if (c.critical.length > 1) why += " More than one path is critical, so shortening only one of them will not shorten the project.";
  const nearC = c.paths.find(p => p.len < c.T && p.len >= c.T - 1); if (nearC) why += ` Watch ${nearC.p.join("–")} (${nearC.len} weeks): it is one week from becoming critical.`;
  el.innerHTML = `<div class="ix-h"><span class="eyebrow">Interactive · critical path</span><h4>Harbourview Clinic: CD, permit and bid network</h4><p class="muted">Change any duration (weeks). The forward pass gives early start and finish; the backward pass gives late start and finish. Total float = LS − ES; free float = the earliest ES of the successors − EF.</p></div>
<div class="scroll" tabindex="0" role="region" aria-label="Activity table"><table class="tbl pj-tbl"><thead><tr><th scope="col">Activity</th><th scope="col">Predecessors</th><th scope="col">Weeks</th><th scope="col">ES</th><th scope="col">EF</th><th scope="col">LS</th><th scope="col">LF</th><th scope="col">Total float</th><th scope="col">Free float</th></tr></thead><tbody>
${acts.map(a => { const q = c.r[a.id]; return `<tr class="${q.crit ? "crit" : ""}"><th scope="row">${a.id} ${esc(a.t)}${q.crit ? ' <span class="chip">critical</span>' : ""}</th><td>${a.p.join(", ") || "—"}</td><td><input type="number" min="0" max="20" step="1" value="${a.d}" data-pjd="${a.id}" aria-label="Duration of ${a.id} in weeks" style="width:4.5em"></td><td class="mono">${q.es}</td><td class="mono">${q.ef}</td><td class="mono">${q.ls}</td><td class="mono">${q.lf}</td><td class="mono">${q.tf}</td><td class="mono">${q.ff}</td></tr>`; }).join("")}</tbody></table></div>
<p class="cx-verdict" aria-live="polite">${why}</p>
<figure class="figure">${netSvg(acts, c)}<figcaption class="muted">Network (activity on node). Critical activities and links are drawn in the accent colour. Weeks are counted from the start of CDs (week ${PJ.START_WEEK}).</figcaption></figure>
<figure class="figure">${ganttSvg(acts, c)}<figcaption class="muted">The same schedule as a Gantt chart. A Gantt chart shows timing and float but hides why an activity waits; the network shows the logic.</figcaption></figure>
<div class="row"><button class="btn small ghost" data-pjreset="cpm">Reset to the case durations</button>${c.T !== base.T ? `<span class="muted">Case schedule: ${base.T} weeks.</span>` : ""}</div>
<p class="muted" style="font-size:var(--t-xs)">A teaching model: finish-to-start links, no lags, no resource limits, no calendars. Real schedules also need those.</p>`;
};
/* ---------- earned value calculator ---------- */
const evState = { bac: 61200, pp: 55, ep: 45, ac: 36720 };
PJ.ev = (s) => { const pv = s.bac * s.pp / 100, ev = s.bac * s.ep / 100, cpi = s.ac ? ev / s.ac : null, spi = pv ? ev / pv : null;
  return { pv, ev, cv: ev - s.ac, sv: ev - pv, cpi, spi, eacCpi: cpi ? s.bac / cpi : null, eacBudget: s.ac + (s.bac - ev), eacBoth: cpi && spi ? s.ac + (s.bac - ev) / (cpi * spi) : null }; };
const evSvg = (s, r) => { // planned value S-curve (straight-line by week for the CD phase), EV and AC at the status date
  const W = 600, Hh = 200, x0 = 50, y0 = 170, wks = 10, wx = (W - x0 - 20) / wks, ky = 140 / Math.max(s.bac, s.ac, r.eacCpi || 0, 1) ;
  const planned = Array.from({ length: wks + 1 }, (_, i) => { const f = i / wks, sc = f * f * (3 - 2 * f); return [x0 + i * wx, y0 - s.bac * sc * ky]; });
  const statusI = Math.max(0, Math.min(wks, Math.round(s.pp / 100 * wks))), sx = x0 + 6 * wx;
  return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Planned value curve for the CD phase with earned value ${money(r.ev)} and actual cost ${money(s.ac)} at the status date; budget at completion ${money(s.bac)}."><g class="dg-text" font-size="11">
<line x1="${x0}" y1="${y0}" x2="${W - 10}" y2="${y0}" class="dg-leader"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="20" class="dg-leader"/>
<polyline points="${planned.map(p => p.map(v => v.toFixed(1)).join(",")).join(" ")}" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="${x0}" y1="${(y0 - s.bac * ky).toFixed(1)}" x2="${W - 10}" y2="${(y0 - s.bac * ky).toFixed(1)}" class="pj-grid"/><text x="${W - 12}" y="${(y0 - s.bac * ky - 4).toFixed(1)}" text-anchor="end">BAC ${money(s.bac)}</text>
<line x1="${sx}" y1="20" x2="${sx}" y2="${y0}" class="pj-grid" stroke-dasharray="4 3"/><text x="${sx + 4}" y="32">status date (week 14)</text>
<circle cx="${sx}" cy="${(y0 - r.pv * ky).toFixed(1)}" r="5" class="pj-pv"/><text x="${sx + 8}" y="${(y0 - r.pv * ky + 4).toFixed(1)}">PV ${money(r.pv)}</text>
<circle cx="${sx}" cy="${(y0 - r.ev * ky).toFixed(1)}" r="5" class="pj-ev"/><text x="${sx - 8}" y="${(y0 - r.ev * ky + 4).toFixed(1)}" text-anchor="end">EV ${money(r.ev)}</text>
<rect x="${sx - 5}" y="${(y0 - s.ac * ky - 5).toFixed(1)}" width="10" height="10" class="pj-ac"/><text x="${sx + 8}" y="${(y0 - s.ac * ky - 6).toFixed(1)}">AC ${money(s.ac)}</text>
<text x="${x0}" y="${y0 + 16}">week 9</text><text x="${W - 12}" y="${y0 + 16}" text-anchor="end">week 18</text></g></svg>`; };
PJ.renderEv = (el) => {
  const s = evState, r = PJ.ev(s), f2 = (x) => x == null ? "—" : x.toFixed(2);
  const inp = (k, t, step, suf) => `<label>${t}<input type="number" data-pjev="${k}" value="${s[k]}" min="0" step="${step}" ${suf === "%" ? 'max="100"' : ""}></label>`;
  el.innerHTML = `<div class="ix-h"><span class="eyebrow">Interactive · earned value</span><h4>Where does the CD phase stand?</h4><p class="muted">Starts with Harbourview Clinic at week 14. Enter the planned and reported percent complete and the labor cost to date.</p></div>
<div class="r6-form">${inp("bac", "Budget at completion, BAC ($)", 100)}${inp("pp", "Planned % complete", 1, "%")}${inp("ep", "Reported % complete", 1, "%")}${inp("ac", "Actual cost to date, AC ($)", 100)}</div>
<table class="tbl cx-tbl"><tbody>
<tr><th scope="row">Planned value, PV = BAC × planned %</th><td class="mono">${money(r.pv)}</td></tr>
<tr><th scope="row">Earned value, EV = BAC × reported %</th><td class="mono">${money(r.ev)}</td></tr>
<tr><th scope="row">Cost variance, CV = EV − AC</th><td class="mono ${r.cv < 0 ? "neg" : ""}">${money(r.cv)}</td></tr>
<tr><th scope="row">Schedule variance, SV = EV − PV</th><td class="mono ${r.sv < 0 ? "neg" : ""}">${money(r.sv)}</td></tr>
<tr><th scope="row">Cost performance index, CPI = EV ÷ AC</th><td class="mono">${f2(r.cpi)}</td></tr>
<tr><th scope="row">Schedule performance index, SPI = EV ÷ PV</th><td class="mono">${f2(r.spi)}</td></tr></tbody></table>
<table class="tbl cx-tbl"><thead><tr><th scope="col">Estimate at completion</th><th scope="col">Result</th><th scope="col">Assumes</th></tr></thead><tbody>
<tr><th scope="row">BAC ÷ CPI</th><td class="mono">${r.eacCpi == null ? "—" : money(r.eacCpi)}</td><td>The remaining work will run at the same efficiency as the work so far.</td></tr>
<tr><th scope="row">AC + (BAC − EV)</th><td class="mono">${money(r.eacBudget)}</td><td>The overrun so far was a one-off; the rest of the work will cost what was budgeted.</td></tr>
<tr><th scope="row">AC + (BAC − EV) ÷ (CPI × SPI)</th><td class="mono">${r.eacBoth == null ? "—" : money(r.eacBoth)}</td><td>Both cost and schedule pressure continue, for example catching up by adding staff.</td></tr></tbody></table>
<figure class="figure">${evSvg(s, r)}</figure>
<p class="cx-verdict" aria-live="polite">${r.cpi == null ? "Enter a cost to date." : r.cpi < 1 ? `Each labor dollar is producing ${f2(r.cpi)} dollars of planned work, so the phase is over budget${r.spi < 1 ? " and behind schedule" : ""}. Which forecast to use depends on the cause: a one-off problem (for example rework that is now finished) supports AC + (BAC − EV); a continuing cause, such as unpriced scope, supports BAC ÷ CPI or worse.` : r.spi != null && r.spi < 1 ? "On or under budget for the work done, but behind the plan." : "On or ahead of budget and schedule."} Percent complete is a judgment: if it is overstated, every figure here is too optimistic.</p>
<div class="row"><button class="btn small ghost" data-pjreset="ev">Reset to the case figures</button></div>`;
};
/* ---------- project budget simulator ---------- */
const bState = { fee: 240000, cons: 60000, reimb: 0, profit: 15, share: 40, cont: 0, staff: PJ.STAFF.map(([t, h, r]) => ({ t, h, r })) };
PJ.budget = (s) => { const labor = s.staff.reduce((a, x) => a + x.h * x.r, 0), hours = s.staff.reduce((a, x) => a + x.h, 0), contingency = s.cont / 100 * labor, own = s.fee - s.cons - s.reimb, afterProfit = own * (1 - s.profit / 100), avail = afterProfit * s.share / 100;
  return { labor, hours, contingency, own, afterProfit, avail, margin: avail - labor - contingency, blended: hours ? labor / hours : 0 }; };
PJ.renderBudget = (el) => {
  const s = bState, r = PJ.budget(s);
  el.innerHTML = `<div class="ix-h"><span class="eyebrow">Interactive · project budget</span><h4>Does the work plan fit the fee?</h4><p class="muted">Starts with the Harbourview Clinic fee and its CD phase staffing (510 hours). Change hours and cost rates, or the fee, consultants, reimbursables, profit, phase share and contingency.</p></div>
<div class="scroll" tabindex="0" role="region" aria-label="Staffing table"><table class="tbl pj-tbl"><thead><tr><th scope="col">Role</th><th scope="col">Hours</th><th scope="col">Cost rate ($/h)</th><th scope="col">Labor cost</th></tr></thead><tbody>
${s.staff.map((x, i) => `<tr><th scope="row">${esc(x.t)}</th><td><input type="number" min="0" step="5" value="${x.h}" data-pjsh="${i}" aria-label="${esc(x.t)} hours" style="width:6em"></td><td><input type="number" min="0" step="5" value="${x.r}" data-pjsr="${i}" aria-label="${esc(x.t)} cost rate" style="width:6em"></td><td class="mono">${money(x.h * x.r)}</td></tr>`).join("")}
<tr><th scope="row">Total</th><td class="mono">${r.hours} h</td><td class="mono">${money(r.blended)} blended</td><td class="mono">${money(r.labor)}</td></tr></tbody></table></div>
<div class="r6-form"><label>Total fee ($)<input type="number" step="1000" min="0" value="${s.fee}" data-pjb="fee"></label><label>Consultant fees inside the fee ($)<input type="number" step="1000" min="0" value="${s.cons}" data-pjb="cons"></label><label>Reimbursables inside the fee ($)<input type="number" step="500" min="0" value="${s.reimb}" data-pjb="reimb"></label><label>Target profit (% of the architect's own fee)<input type="number" step="1" min="0" max="50" value="${s.profit}" data-pjb="profit"></label><label>This phase's share of labor (%)<input type="number" step="1" min="0" max="100" value="${s.share}" data-pjb="share"></label><label>Contingency on planned labor (%)<input type="number" step="1" min="0" max="50" value="${s.cont}" data-pjb="cont"></label></div>
<table class="tbl cx-tbl"><tbody><tr><th scope="row">Architect's own fee (fee − consultants − reimbursables)</th><td class="mono">${money(r.own)}</td></tr><tr><th scope="row">After target profit</th><td class="mono">${money(r.afterProfit)}</td></tr><tr><th scope="row">This phase's labor budget</th><td class="mono">${money(r.avail)}</td></tr><tr><th scope="row">Planned labor at cost rates</th><td class="mono">${money(r.labor)}</td></tr><tr><th scope="row">Contingency</th><td class="mono">${money(r.contingency)}</td></tr><tr><th scope="row">Difference</th><td class="mono ${r.margin < 0 ? "neg" : ""}"><b>${money(r.margin)}</b></td></tr></tbody></table>
<p class="cx-verdict" aria-live="polite">${r.margin >= 0 ? "The plan fits the phase budget. Profit was taken out first, so a positive difference is margin on top of the target profit." : "The plan does not fit the fee. Options, in order: check the scope and the hours; change the staffing mix (senior hours cost more); negotiate the fee or scope before work starts. Cutting hours without cutting scope only moves the overrun later."}</p>
<p class="muted" style="font-size:var(--t-xs)">Assumptions: the fee is a stipulated sum; consultant fees and any reimbursables listed are paid out of it; target profit is removed before labor is budgeted, so the rates here are cost rates (direct salary plus overhead, no profit). Using billing rates, which include profit, would count profit twice. Contingency is a share of planned labor.</p>
<div class="row"><button class="btn small ghost" data-pjreset="budget">Reset to the case figures</button></div>`;
};
/* ---------- binding: mount widgets after each render, update on input ---------- */
const mount = () => document.querySelectorAll("[data-pjx]").forEach(el => { const k = el.dataset.pjx; if (k === "cpm") PJ.renderCpm(el); if (k === "ev") PJ.renderEv(el); if (k === "budget") PJ.renderBudget(el); });
const prevAfter = ARE.AFTER; ARE.AFTER = (h) => { if (prevAfter) prevAfter(h); mount(); };
const refocus = (sel) => setTimeout(() => { const n = document.querySelector(sel); if (n) { n.focus(); if (n.select) n.select(); } }, 0);
document.addEventListener("change", (e) => { const t = e.target; if (!t.closest) return;
  if (!t.dataset || !(t.dataset.pjd || t.dataset.pjev || t.dataset.pjsh || t.dataset.pjsr || t.dataset.pjb)) return;
  const host = t.closest("[data-pjx]"); if (!host) return; const v = Number(t.value); if (!Number.isFinite(v) || v < 0) { t.value = 0; }
  const n = Math.max(0, Number(t.value) || 0);
  if (t.dataset.pjd) { cpmState.prev = PJ.cpm(PJ.NET.map(a => Object.assign({}, a, { d: cpmState.d[a.id] }))); cpmState.d[t.dataset.pjd] = Math.min(20, Math.round(n)); PJ.renderCpm(host); refocus(`[data-pjd="${t.dataset.pjd}"]`); }
  if (t.dataset.pjev) { evState[t.dataset.pjev] = /p$/.test(t.dataset.pjev) ? Math.min(100, n) : n; PJ.renderEv(host); refocus(`[data-pjev="${t.dataset.pjev}"]`); }
  if (t.dataset.pjsh) { bState.staff[+t.dataset.pjsh].h = n; PJ.renderBudget(host); refocus(`[data-pjsh="${t.dataset.pjsh}"]`); }
  if (t.dataset.pjsr) { bState.staff[+t.dataset.pjsr].r = n; PJ.renderBudget(host); refocus(`[data-pjsr="${t.dataset.pjsr}"]`); }
  if (t.dataset.pjb) { bState[t.dataset.pjb] = ["cont", "profit"].includes(t.dataset.pjb) ? Math.min(50, n) : t.dataset.pjb === "share" ? Math.min(100, n) : n; PJ.renderBudget(host); refocus(`[data-pjb="${t.dataset.pjb}"]`); } });
document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-pjreset]"); if (!b) return; const k = b.dataset.pjreset, host = b.closest("[data-pjx]");
  if (k === "cpm") { PJ.NET.forEach(a => cpmState.d[a.id] = a.d); cpmState.prev = null; PJ.renderCpm(host); }
  if (k === "ev") { Object.assign(evState, { bac: 61200, pp: 55, ep: 45, ac: 36720 }); PJ.renderEv(host); }
  if (k === "budget") { Object.assign(bState, { fee: 240000, cons: 60000, reimb: 0, profit: 15, share: 40, cont: 0, staff: PJ.STAFF.map(([t, h, r]) => ({ t, h, r })) }); PJ.renderBudget(host); } });

/* ---------- lesson content ---------- */
const WX = (o) => `<div class="wx"><div class="wx-h"><span class="eyebrow">Worked example</span><b>${o.title}</b></div>
<dl class="wx-g"><dt>Problem</dt><dd>${o.problem}</dd><dt>Given</dt><dd>${o.given}</dd><dt>Required</dt><dd>${o.required}</dd><dt>Assumptions</dt><dd>${o.assume}</dd><dt>Method</dt><dd>${o.method}</dd></dl>
<ol class="wx-steps">${o.steps.map(s => `<li>${s}</li>`).join("")}</ol>
<dl class="wx-g"><dt>Result</dt><dd>${o.result}</dd><dt>What it means</dt><dd>${o.interpret}</dd><dt>Common errors</dt><dd>${o.errors}</dd><dt>In practice</dt><dd>${o.practice}</dd></dl></div>`;
const sch = L("pjm-schedule");
if (sch) {
  sch.body += `
<h3 id="pjs-network">Reading a network, not just a bar chart</h3>
<p>A schedule has two jobs: to show when things happen and to show why. The Gantt chart answers the first; the network answers the second. On the Harbourview Clinic fit-out, the architect cannot finish the coordination set until the MEP engineer's design, the architectural details and the rooftop-unit supports are all done. On a bar chart those three look independent. On a network it is obvious that the slowest of them sets the date for everything after it.</p>
<p>The two kinds of float answer different questions. <b>Total float</b> (LS − ES) is how long an activity can slip without delaying the project. <b>Free float</b> (the earliest ES of its successors − its EF) is how long it can slip without delaying <i>any other activity</i>. An activity can have total float but no free float: if it slips, the next activity starts late, though the project still finishes on time. That matters when the next activity belongs to someone else, such as a consultant who has booked staff for a set week.</p>
<div class="pjx ix" data-pjx="cpm"></div>
<h3 id="pjs-change">When a change hits the critical path</h3>
${WX({ title: "A scope change and the critical path", problem: "In week 10 the owner asks to add a pharmacy. The MEP engineer says the pharmacy adds 2 weeks to their design (activity B). The architectural details (C) would also take 1 more week. What happens to the CD, permit and bid schedule?",
  given: "Network above: A 2, B 5, C 4, E 2, F 1, G 4, H 1, I 2 weeks. B goes to 7 weeks, C to 5.", required: "New project duration, the new critical path, and which activity lost its float.",
  assume: "Finish-to-start logic as shown; no extra staff; the permit review period does not change.", method: "List the paths and add durations (or do the forward pass). The longest path sets the duration.",
  steps: ["Before: A–B–F–G = 2+5+1+4 = <b>12</b> weeks (critical); A–C–F–G = 11; A–B–F–H–I = 11; A–E–F–G = 9.", "After: A–B–F–G = 2+7+1+4 = <b>14</b> weeks; A–C–F–G = 2+5+1+4 = 12; A–B–F–H–I = 2+7+1+1+2 = 13.", "The project grows by 2 weeks. The critical path is still A–B–F–G, because B (on it) grew by 2.", "C grew by 1 week but had 1 week of total float, so it used its float and is now 2 weeks from being critical (B governs)."],
  result: "14 weeks instead of 12; completion moves from week 20 to week 22.", interpret: "Only the change to a critical activity moved the date. C's change was absorbed by float, but the project lost a safety margin there.",
  errors: "Adding every change together (3 weeks); assuming float belongs to whoever reaches it first without saying so in the agreement; forgetting that a shorter path can become critical.",
  practice: "Tell the owner in writing, before proceeding, what the change does to the schedule and the fee (see Scope Changes, Additional Services & Approvals). The schedule effect is part of the Additional Service request, not something to absorb." })}
<h3 id="pjs-ev">Earned value: three numbers, three questions</h3>
<p>Planned value (PV) asks how much work should be done by now. Earned value (EV) asks how much is actually done, valued at its budget. Actual cost (AC) asks what it cost. Every earned-value measure compares two of the three: EV against AC is about cost (CV, CPI); EV against PV is about schedule (SV, SPI). The weak point is EV itself: it depends on an honest percent complete. A team that reports 45% when the drawings are really 35% done hides an overrun until the end of the phase.</p>
<p>Forecasting is a judgment about the future, which is why there is more than one formula. The calculator below shows all three with their assumptions. In the Harbourview case the overrun comes from unpriced scope (the pharmacy and layout options), a cause that continues until the scope is priced, so the CPI-based forecast is the more realistic one.</p>
<div class="pjx ix" data-pjx="ev"></div>
${WX({ title: "Harbourview Clinic CD phase at week 14", problem: "The principal wants to know where the CD phase stands and what it will cost to finish.",
  given: "CD labor budget (BAC) $61,200. Planned 55% complete at week 14; reported 45%. Labor cost to date $36,720.", required: "PV, EV, CV, SV, CPI, SPI and estimates at completion.",
  assume: "Reported percent complete is accurate; costs are labor at billing rates.", method: "PV = BAC × planned %; EV = BAC × reported %; CV = EV − AC; SV = EV − PV; CPI = EV ÷ AC; SPI = EV ÷ PV.",
  steps: ["PV = 0.55 × $61,200 = <b>$33,660</b>; EV = 0.45 × $61,200 = <b>$27,540</b>.", "CV = $27,540 − $36,720 = <b>−$9,180</b>; SV = $27,540 − $33,660 = <b>−$6,120</b>.", "CPI = $27,540 ÷ $36,720 = <b>0.75</b>; SPI = $27,540 ÷ $33,660 = <b>0.82</b>.", "EAC: BAC ÷ CPI = <b>$81,600</b>; AC + (BAC − EV) = <b>$70,380</b>; AC + (BAC − EV) ÷ (CPI × SPI) = <b>$91,573</b>."],
  result: "Over budget and behind schedule; between $70,380 and $91,573 to finish, against a $61,200 budget.", interpret: "With the cause still active, plan on about $81,600: a $20,400 overrun in this phase alone.",
  errors: "Using percent of hours spent as percent complete (that makes CPI look like 1.0); comparing EV with PV to judge cost; choosing the most optimistic forecast without a reason.",
  practice: "Report the figures with the cause and the action: written notice of the scope change, a fee request, and a revised work plan." })}`;
  sch.mistakes = (sch.mistakes || []).concat(["Reading total float as free float: an activity with total float can still delay the activity after it.", "Assuming a change of any size delays the project; only changes beyond an activity's float move the end date.", "Using hours spent as percent complete, which hides overruns."]);
  sch.minutes = Math.max(sch.minutes || 0, 45);
}
const dd = L("pjm-delivery-docs");
if (dd) {
  dd.body += `
<h3 id="pjd-staff">Building a staffing plan that fits the fee</h3>
<p>Staffing starts from the money, not from the people available. The phase budget (here the CD share of the architect's own fee) caps the labor the project can afford. The staffing mix then decides how many hours that buys: every hour moved from a principal to a designer buys more than two hours of drawing time. Too lean a mix risks quality (no senior review); too rich a mix overruns the budget even when every hour is well spent.</p>
<p>A good plan also respects the schedule. The Harbourview CD phase has 510 hours over the 7 weeks before the coordination review: about 73 hours a week, roughly two full-time people with part-time senior oversight. If the owner adds scope without adding time, the plan needs more people at once, which is where coordination errors multiply.</p>
<div class="pjx ix" data-pjx="budget"></div>
${WX({ title: "Checking the CD staffing plan", problem: "Does the proposed Harbourview CD staffing fit the CD labor budget?",
  given: "Cost rates (salary plus overhead): principal 30 h at $200; project architect 160 h at $140; architect 200 h at $110; designer 120 h at $90. CD labor budget $61,200: ($240,000 − $60,000 consultants) × 0.85 after 15% profit × 40% CD share.", required: "Total hours, labor cost, blended cost rate and the difference from the budget.",
  assume: "Rates are cost rates (no profit), because profit was removed from the fee first; no contingency.", method: "Σ(hours × rate); blended rate = labor cost ÷ hours.",
  steps: ["Labor cost = 30×200 + 160×140 + 200×110 + 120×90 = 6,000 + 22,400 + 22,000 + 10,800 = <b>$61,200</b>.", "Hours = 30 + 160 + 200 + 120 = <b>510</b>.", "Blended cost rate = $61,200 ÷ 510 = <b>$120/h</b>, the rate the case uses.", "Difference = $61,200 − $61,200 = <b>$0</b>."],
  result: "The plan exactly uses the budget: no margin for the unpriced pharmacy work.", interpret: "Any extra scope must be priced as an Additional Service or it will come out of profit.",
  errors: "Dividing an after-profit budget by billing rates (profit counted twice); comparing hours with the budget without rates; forgetting consultants are paid from the same fee.",
  practice: "Track hours weekly by role against this plan; a shift toward senior hours is an early warning of overrun even when total hours look fine." })}`;
  dd.mistakes = (dd.mistakes || []).concat(["Staffing from who is available instead of from the phase budget.", "Assuming more people always shortens a phase; added people need coordination time."]);
  dd.minutes = Math.max(dd.minutes || 0, 35);
}
})();
