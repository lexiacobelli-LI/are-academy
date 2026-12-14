/* ============================================================
   PcM final sprint, batch 1 (Claude, 2026-12-10): one guarded formula module, firm financial
   simulator with break-even chart, cash-flow simulator, margin vs markup.
   Conventions (also in FORMULA-AUDIT.md): annual, accrual basis for the income statement; dollars;
   net operating revenue (NOR) = gross revenue − consultants − reimbursable expenses;
   direct labor = salary cost of billable hours (no benefits); indirect expenses include non-billable
   salary, benefits, office and other overhead; overhead rate = indirect expenses ÷ direct labor;
   break-even multiplier ("break-even rate") = 1 + overhead rate; net multiplier = NOR ÷ direct labor;
   operating profit = NOR − direct labor − indirect expenses; margin = profit ÷ NOR;
   utilization = billable hours ÷ hours paid. Every ratio returns null when its denominator is not
   positive, and the views say so instead of showing Infinity or NaN.
   Defaults reconcile with case-fieldstone (EX-01, EX-02). The split of the $836,000 non-salary
   overhead (benefits 32% of salary $359,680; office $300,000; other $176,320) is new fictional detail.
   ============================================================ */
(function () {
const L = (id) => (ARE.LESSONS || []).find(l => l.id === id);
const F = ARE.PCMF = ARE.PCMF || {};
const $ = (v) => v == null || !isFinite(v) ? "—" : (v < 0 ? "−$" : "$") + Math.abs(Math.round(v)).toLocaleString("en-US");
const r2 = (v) => v == null || !isFinite(v) ? "—" : (Math.round(v * 100) / 100).toFixed(2);
const pc = (v) => v == null || !isFinite(v) ? "—" : (Math.round(v * 1000) / 10).toFixed(1) + "%";
const num = (v) => { const n = Number(v); return isFinite(n) ? n : 0; };
const WX = (o) => `<div class="wx"><div class="wx-h"><span class="eyebrow">Worked example</span><b>${o.title}</b></div>
<dl class="wx-g"><dt>Problem</dt><dd>${o.problem}</dd><dt>Given</dt><dd>${o.given}</dd><dt>Required</dt><dd>${o.required}</dd><dt>Assumptions</dt><dd>${o.assume}</dd><dt>Method</dt><dd>${o.method}</dd></dl>
<ol class="wx-steps">${o.steps.map(s => `<li>${s}</li>`).join("")}</ol>
<dl class="wx-g"><dt>Result</dt><dd>${o.result}</dd><dt>What it means</dt><dd>${o.interpret}</dd><dt>Common errors</dt><dd>${o.errors}</dd><dt>In practice</dt><dd>${o.practice}</dd></dl></div>`;
const refocus = (host, attr, key) => setTimeout(() => { const n = host && host.querySelector(`[${attr}="${key}"]`); if (n) n.focus(); }, 0);

/* ---------- guarded formulas (pure, tested) ---------- */
F.div = (a, b) => (b > 0 && isFinite(a) && isFinite(b)) ? a / b : null;
F.nor = (gross, cons, reimb) => gross - cons - reimb;
F.util = (billable, paid) => F.div(billable, paid);
F.ohRate = (ie, dl) => F.div(ie, dl);
F.beMult = (ie, dl) => { const o = F.ohRate(ie, dl); return o == null ? null : 1 + o; };
F.netMult = (nor, dl) => F.div(nor, dl);
F.profit = (nor, dl, ie) => nor - dl - ie;
F.margin = (profit, nor) => F.div(profit, nor);
F.markupFromMargin = (m) => m < 1 ? m / (1 - m) : null;
F.marginFromMarkup = (u) => u > -1 ? u / (1 + u) : null;
F.priceForMargin = (cost, m) => m < 1 ? cost / (1 - m) : null;
F.beRevenue = (dl, ie) => dl + ie;

/* ---------- firm simulator ---------- */
F.FDEF = { roles: [["Principals", 2, 70, 2000, 660], ["Project architects", 3, 48, 2000, 1500], ["Architects", 3, 38, 2000, 1760], ["Designers and interns", 4, 28, 2000, 1705], ["Office and finance", 2, 26, 2000, 0]],
  ben: 32, office: 300000, other: 176320, gross: 2850000, cons: 520000, reimb: 80000 };
F.firm = (s) => { let people = 0, paid = 0, bill = 0, sal = 0, dl = 0, issues = [];
  s.roles.forEach(([t, n, rate, ph, bh]) => { n = num(n); rate = num(rate); ph = num(ph); bh = num(bh);
    if (bh > ph) issues.push(`${t}: billable hours exceed hours paid`); if (n < 0 || rate < 0 || ph < 0 || bh < 0) issues.push(`${t}: negative input`);
    people += n; paid += n * ph; bill += n * Math.min(bh, ph); sal += n * rate * ph; dl += n * rate * Math.min(bh, ph); });
  const indLabor = sal - dl, benefits = sal * num(s.ben) / 100, ie = indLabor + benefits + num(s.office) + num(s.other), nor = F.nor(num(s.gross), num(s.cons), num(s.reimb));
  const profit = F.profit(nor, dl, ie);
  return { people, paid, bill, sal, dl, indLabor, benefits, ie, nor, profit, util: F.util(bill, paid), oh: F.ohRate(ie, dl), be: F.beMult(ie, dl), nm: F.netMult(nor, dl), margin: F.margin(profit, nor), beRev: F.beRevenue(dl, ie), revPer: F.div(nor, people), issues }; };
const fState = JSON.parse(JSON.stringify(F.FDEF));
F.beSvg = (r) => { const max = Math.max(r.nor, r.beRev, 1) * 1.1, H = 200, y = (v) => 230 - Math.max(0, v) / max * H, bw = 110;
  return `<svg viewBox="0 0 600 270" role="img" aria-label="Bar chart: net operating revenue ${$(r.nor)} against total operating cost ${$(r.beRev)} (direct labor ${$(r.dl)} plus indirect expenses ${$(r.ie)}); operating ${r.profit >= 0 ? "profit" : "loss"} ${$(Math.abs(r.profit))}."><g class="dg-text" font-size="11">
<line x1="60" y1="230" x2="580" y2="230" class="dg-line"/>
<rect x="110" y="${y(r.nor)}" width="${bw}" height="${230 - y(r.nor)}" class="pcm-rev"/><text x="165" y="${y(r.nor) - 6}" text-anchor="middle">${$(r.nor)}</text><text x="165" y="248" text-anchor="middle">Net operating revenue</text>
<rect x="300" y="${y(r.dl)}" width="${bw}" height="${230 - y(r.dl)}" class="pcm-dl"/><rect x="300" y="${y(r.beRev)}" width="${bw}" height="${y(r.dl) - y(r.beRev)}" class="pcm-ie"/>
<text x="355" y="${(y(r.dl) + 230) / 2 + 4}" text-anchor="middle" class="dg-ontint">direct labor</text><text x="355" y="${(y(r.beRev) + y(r.dl)) / 2 + 4}" text-anchor="middle">indirect</text><text x="355" y="${y(r.beRev) - 6}" text-anchor="middle">${$(r.beRev)}</text><text x="355" y="248" text-anchor="middle">Total operating cost</text>
<line x1="60" y1="${y(r.beRev)}" x2="580" y2="${y(r.beRev)}" class="pcm-be"/><text x="575" y="${y(r.beRev) - 4}" text-anchor="end" font-size="10">break-even revenue</text>
<text x="500" y="${y(r.beRev) + 26}" text-anchor="middle" font-weight="700" class="${r.profit >= 0 ? "pcm-pos" : "pcm-neg"}">${r.profit >= 0 ? "Profit" : "Loss"} ${$(Math.abs(r.profit))}</text></g></svg>`; };
F.renderFirm = (el) => { const s = fState, r = F.firm(s);
  const inp = (k, i, j, step) => `<input type="number" min="0" step="${step}" value="${s.roles[i][j]}" data-pcf="r${i}-${j}" aria-label="${s.roles[i][0]} ${k}">`;
  const f = (k, t, step, u) => `<label class="ix-f"><span>${t}</span><input type="number" min="0" step="${step}" value="${s[k]}" data-pcf="${k}"><em>${u}</em></label>`;
  el.innerHTML = `<div class="ix-h"><span class="eyebrow">Interactive · firm finances</span><h4>Firm financial simulator</h4><p class="muted">Defaults are Fieldstone Studio's last year. Change staffing, hours, salaries or overhead and watch every ratio move together. Annual, accrual-basis figures.</p></div>
<div class="scroll" tabindex="0" role="region" aria-label="Staff"><table class="tbl pa-tbl"><thead><tr><th scope="col">Role</th><th scope="col">People</th><th scope="col">Salary $/h</th><th scope="col">Hours paid each</th><th scope="col">Billable hours each</th></tr></thead><tbody>
${s.roles.map((row, i) => `<tr><th scope="row">${row[0]}</th><td>${inp("people", i, 1, 1)}</td><td>${inp("salary", i, 2, 1)}</td><td>${inp("hours paid", i, 3, 10)}</td><td>${inp("billable hours", i, 4, 10)}</td></tr>`).join("")}</tbody></table></div>
<div class="ix-grid">${f("ben", "Benefits", 1, "% of salary")}${f("office", "Office (rent, utilities, IT)", 1000, "$")}${f("other", "Other overhead", 1000, "$")}${f("gross", "Gross revenue", 10000, "$")}${f("cons", "Consultant costs", 10000, "$")}${f("reimb", "Reimbursable expenses", 1000, "$")}</div>
${r.issues.length ? `<p class="pa-route steep">${r.issues.join("; ")}. Billable hours above hours paid are counted at hours paid.</p>` : ""}
<figure class="figure" tabindex="0" role="region" aria-label="Break-even chart">${F.beSvg(r)}</figure>
<div class="scroll" tabindex="0" role="region" aria-label="Results"><table class="tbl pa-tbl"><tbody>
<tr><th scope="row">Utilization</th><td>${r.bill.toLocaleString("en-US")} billable ÷ ${r.paid.toLocaleString("en-US")} paid hours = <b>${pc(r.util)}</b></td></tr>
<tr><th scope="row">Direct labor</th><td>salary of billable hours = <b>${$(r.dl)}</b> (of ${$(r.sal)} total salary)</td></tr>
<tr><th scope="row">Indirect expenses</th><td>non-billable salary ${$(r.indLabor)} + benefits ${$(r.benefits)} + office ${$(s.office)} + other ${$(s.other)} = <b>${$(r.ie)}</b></td></tr>
<tr><th scope="row">Overhead rate</th><td>${$(r.ie)} ÷ ${$(r.dl)} = <b>${r2(r.oh)}</b></td></tr>
<tr><th scope="row">Break-even multiplier</th><td>1 + overhead rate = <b>${r2(r.be)}</b></td></tr>
<tr><th scope="row">Net operating revenue</th><td>${$(s.gross)} − ${$(s.cons)} − ${$(s.reimb)} = <b>${$(r.nor)}</b></td></tr>
<tr><th scope="row">Net multiplier</th><td>${$(r.nor)} ÷ ${$(r.dl)} = <b>${r2(r.nm)}</b> ${r.nm != null && r.be != null ? (r.nm >= r.be ? "(above break-even)" : "(below break-even)") : ""}</td></tr>
<tr><th scope="row">Operating profit</th><td><b>${$(r.profit)}</b>; margin on NOR <b>${pc(r.margin)}</b></td></tr>
<tr><th scope="row">NOR per person</th><td>${$(r.revPer)}</td></tr></tbody></table></div>
<p class="muted" style="font-size:var(--t-xs)">${r.dl > 0 ? "" : "With no billable hours there is no direct labor, so the overhead rate and multipliers cannot be computed (shown as —). "}Lower utilization moves salary from direct labor into overhead: the overhead rate rises and the break-even multiplier rises with it, even though total cost has not changed.</p>`; };

/* ---------- cash-flow simulator ---------- */
F.CDEF = { open: 150000, inv: 237500, delay: 2, slowFrom: 0, slowDelay: 3, payroll: 123640, cons: 43333, opex: 39693, reimb: 6667, newFrom: 4, newInv: 40000, newPay: 25000, months: 12 };
F.cash = (s) => { const base = num(s.inv), d0 = Math.max(0, Math.round(num(s.delay))), d1 = Math.max(0, Math.round(num(s.slowDelay)));
  const amt = (k) => base + (k >= 1 && s.newFrom > 0 && k >= s.newFrom ? num(s.newInv) : 0); // k <= 0: invoices issued before month 1 at the base rate
  const due = (k) => k + ((s.slowFrom > 0 && k + d0 >= s.slowFrom) ? d1 : d0); // invoices that would fall due from slowFrom on wait the longer delay
  const rows = []; let bal = num(s.open), low = null, outSum = 0, billed = 0;
  for (let m = 1; m <= s.months; m++) {
    let cin = 0; for (let k = m - Math.max(d0, d1) - 1; k <= m; k++) if (due(k) === m) cin += amt(k);
    const out = num(s.payroll) + (s.newFrom > 0 && m >= s.newFrom ? num(s.newPay) : 0) + num(s.cons) + num(s.opex) + num(s.reimb);
    bal += cin - out; outSum += out; billed += amt(m); rows.push({ m, inv: amt(m), cin, out, bal }); if (!low || bal < low.v) low = { m, v: bal }; }
  return { rows, low, short: rows.filter(r => r.bal < 0).map(r => r.m), outSum, billed, profit: billed - outSum, end: bal }; };
const cState = Object.assign({}, F.CDEF);
F.cashSvg = (c) => { const vals = c.rows.map(r => r.bal), mx = Math.max(...vals, 0), mn = Math.min(...vals, 0), H = 180, y = (v) => 20 + (mx - v) / (mx - mn || 1) * H, bw = 520 / c.rows.length;
  return `<svg viewBox="0 0 600 240" role="img" aria-label="Month-end cash balance: ${c.rows.map(r => `month ${r.m} ${$(r.bal)}`).join(", ")}.${c.short.length ? ` Cash is negative in month${c.short.length > 1 ? "s" : ""} ${c.short.join(", ")}.` : ""}"><g class="dg-text" font-size="10">
<line x1="60" y1="${y(0)}" x2="590" y2="${y(0)}" class="dg-line"/><text x="56" y="${y(0) + 3}" text-anchor="end">$0</text><text x="56" y="${y(mx) + 3}" text-anchor="end">${$(mx)}</text>${mn < 0 ? `<text x="56" y="${y(mn) + 3}" text-anchor="end">${$(mn)}</text>` : ""}
${c.rows.map((r, i) => `<rect x="${64 + i * bw}" y="${Math.min(y(r.bal), y(0))}" width="${bw - 6}" height="${Math.abs(y(r.bal) - y(0))}" class="${r.bal < 0 ? "pcm-negbar" : "pcm-rev"}"/><text x="${64 + i * bw + (bw - 6) / 2}" y="${H + 40}" text-anchor="middle">${r.m}</text>`).join("")}
<text x="320" y="236" text-anchor="middle">Month</text></g></svg>`; };
F.renderCash = (el) => { const s = cState, c = F.cash(s);
  const f = (k, t, step, u) => `<label class="ix-f"><span>${t}</span><input type="number" step="${step}" value="${s[k]}" data-pcc="${k}"><em>${u}</em></label>`;
  el.innerHTML = `<div class="ix-h"><span class="eyebrow">Interactive · cash flow</span><h4>Cash-flow simulator</h4><p class="muted">A simplified monthly model of Fieldstone Studio. Invoices are collected after the collection delay; before month 1 the firm is assumed to have invoiced at the base rate every month. Costs are paid in the month incurred. Cash basis: money in and out, not profit.</p></div>
<div class="ix-grid">${f("open", "Opening cash", 10000, "$")}${f("inv", "Monthly invoicing", 1000, "$")}${f("delay", "Collection delay", 1, "months")}${f("slowFrom", "Slower collection from month (0 = never)", 1, "")}${f("slowDelay", "Delay after that", 1, "months")}${f("payroll", "Payroll incl. benefits", 1000, "$/month")}${f("cons", "Consultant payments", 1000, "$/month")}${f("opex", "Office and other overhead", 1000, "$/month")}${f("reimb", "Reimbursable costs", 500, "$/month")}${f("newFrom", "New project starts month (0 = none)", 1, "")}${f("newInv", "New project invoicing", 1000, "$/month")}${f("newPay", "New hires for it", 1000, "$/month")}</div>
<figure class="figure" tabindex="0" role="region" aria-label="Cash chart">${F.cashSvg(c)}</figure>
<div class="scroll" tabindex="0" role="region" aria-label="Monthly cash"><table class="tbl pa-tbl"><thead><tr><th scope="col">Month</th><th scope="col">Invoiced</th><th scope="col">Collected</th><th scope="col">Paid out</th><th scope="col">Month-end cash</th></tr></thead><tbody>
${c.rows.map(r => `<tr class="${r.bal < 0 ? "pcm-shortrow" : ""}"><th scope="row">${r.m}</th><td>${$(r.inv)}</td><td>${$(r.cin)}</td><td>${$(r.out)}</td><td>${$(r.bal)}</td></tr>`).join("")}</tbody></table></div>
<p class="pa-route ${c.short.length ? "steep" : c.low.v < s.payroll ? "ramp" : "walk"}">Over ${s.months} months the firm invoices ${$(c.billed)} and pays ${$(c.outSum)}: an operating result of <b>${$(c.profit)}</b>. ${c.short.length ? `Yet cash runs out in month${c.short.length > 1 ? "s" : ""} ${c.short.join(", ")} (lowest ${$(c.low.v)} in month ${c.low.m}). A line of credit, faster invoicing, or deferring the new hires would be needed.` : c.low.v < s.payroll ? `Cash stays positive but falls to ${$(c.low.v)} in month ${c.low.m}, less than one month of payroll.` : `Lowest cash ${$(c.low.v)} in month ${c.low.m}.`}</p>`; };

/* ---------- events ---------- */
document.addEventListener("change", (e) => { const t = e.target; if (!t.dataset) return; const host = t.closest("[data-pcx]");
  if (t.dataset.pcf) { const k = t.dataset.pcf, m = /^r(\d)-(\d)$/.exec(k); if (m) fState.roles[+m[1]][+m[2]] = Math.max(0, num(t.value)); else fState[k] = Math.max(0, num(t.value)); F.renderFirm(host); refocus(host, "data-pcf", k); }
  else if (t.dataset.pcc) { cState[t.dataset.pcc] = Math.max(0, num(t.value)); F.renderCash(host); refocus(host, "data-pcc", t.dataset.pcc); } });
const prevAfter = ARE.AFTER; ARE.AFTER = (h) => { if (prevAfter) prevAfter(h); [["firm", F.renderFirm], ["cash", F.renderCash]].forEach(([k, fn]) => document.querySelectorAll(`[data-pcx="${k}"]`).forEach(fn)); };

/* ---------- formula reference naming (both names in use) ---------- */
(ARE.FORMULAS || []).forEach(x => { if (x.name === "Break-even rate") x.name = "Break-even rate (break-even multiplier)"; });

/* ---------- lessons ---------- */
const fr = F.firm(F.FDEF), cb = F.cash(F.CDEF);
const fin = L("pcm-finance");
if (fin) { fin.body += `
<h3 id="pcf-sim">The ratios move together</h3>
<p>Firm metrics are not separate scores. Utilization decides how much salary is direct labor; that sets the overhead rate; the overhead rate sets break-even; pricing and project performance set the net multiplier; the gap between the two is profit. Change one input and several ratios move at once, which is why "raise utilization" or "cut overhead" can each help or hurt depending on what else changes.</p>
<div class="pcx ix" data-pcx="firm"></div>
${WX({ title: "Fieldstone Studio's year from its staff table", problem: "Rebuild Fieldstone's ratios from staff and expenses, then test what happens if two designers spend 300 more hours each on a competition the firm does not bill.", given: "14 people, 28,000 hours paid, 17,920 billable; total salary $1,124,000; direct labor $700,000; benefits 32% of salary; office $300,000; other $176,320; gross revenue $2,850,000; consultants $520,000; reimbursables $80,000.", required: "Utilization, overhead rate, break-even multiplier, net multiplier, profit and margin; then the effect of the competition hours.", assume: "Annual, accrual basis; direct labor at salary cost without benefits.", method: "Formulas in the simulator.",
  steps: [`Utilization = 17,920 ÷ 28,000 = <b>${pc(fr.util)}</b>`, `Indirect expenses = 424,000 + 359,680 + 300,000 + 176,320 = <b>${$(fr.ie)}</b>`, `Overhead rate = 1,260,000 ÷ 700,000 = <b>${r2(fr.oh)}</b>; break-even <b>${r2(fr.be)}</b>`, `NOR = 2,850,000 − 520,000 − 80,000 = ${$(fr.nor)}; net multiplier = <b>${r2(fr.nm)}</b>`, `Profit = 2,250,000 − 700,000 − 1,260,000 = <b>${$(fr.profit)}</b> (${pc(fr.margin)} of NOR)`, (() => { const t = JSON.parse(JSON.stringify(F.FDEF)); t.roles[3][4] = 1705 - 150; const x = F.firm(t); return `Competition: 600 hours × $28 = $16,800 move from direct labor to overhead. Direct labor ${$(x.dl)}, overhead rate <b>${r2(x.oh)}</b>, break-even ${r2(x.be)}; with revenue unchanged, net multiplier ${r2(x.nm)} and profit ${$(x.profit)}`; })()],
  result: "Profit is unchanged by moving hours between categories, but every ratio shifts: overhead rate and break-even rise, and the net multiplier rises because the same revenue sits on less direct labor.", interpret: "Ratios describe how costs are classified as much as how the firm performs. Compare them over time, on the same definitions, and always with profit and cash.",
  errors: "Including benefits in direct labor in one year and not the next; reading a higher net multiplier as better without checking profit; treating utilization as the goal rather than a symptom.", practice: "Track the same definitions every period and look at the cause behind a moving ratio." })}
<h3 id="pcf-margin">Margin is not markup</h3>
<p><b>Markup</b> is profit as a share of cost; <b>margin</b> is profit as a share of price. A 15% margin needs a price of cost ÷ 0.85, a markup of about 17.6%. Adding 15% to cost gives only a 13.0% margin. Fee proposals that quote a target margin must divide, not multiply.</p>
<table class="tbl"><thead><tr><th>Target margin</th><th>Price ÷ cost</th><th>Equivalent markup</th><th>If you add the margin % to cost, the real margin is</th></tr></thead><tbody>
${[0.10, 0.15, 0.20, 0.25].map(m => `<tr><td>${pc(m)}</td><td>${r2(1 / (1 - m))}</td><td>${pc(F.markupFromMargin(m))}</td><td>${pc(F.marginFromMarkup(m))}</td></tr>`).join("")}</tbody></table>
<h3 id="pcf-cash">Profitable but short of cash</h3>
<p>The income statement records revenue when it is earned (accrual basis). Cash arrives only when clients pay. A firm that grows, takes on staff before the new work is billed and collected, or has one large client paying late can run out of cash while showing a profit. Accounts receivable, work in progress not yet invoiced, and payroll timing are what to watch.</p>
<div class="pcx ix" data-pcx="cash"></div>
<p class="muted">With the defaults (new project from month 4 with new hires, two-month collection delay), the lowest balance is ${$(cb.low.v)} in month ${cb.low.m} while the 12-month operating result is ${$(cb.profit)}. Set "slower collection from month" to 3 (the $410,000 receivable in EX-01) to see a profitable firm go negative.</p>`;
  fin.mistakes = (fin.mistakes || []).concat(["Adding the target margin to cost instead of dividing by (1 − margin).", "Treating profit as cash.", "Reading a single ratio without the definitions and the other ratios."]);
  fin.minutes = Math.max(fin.minutes || 0, 70); }
})();
