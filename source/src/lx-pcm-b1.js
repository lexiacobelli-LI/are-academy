/* ============================================================
   PcM curriculum batch 1 (Stage 3/4 audit, 2026-12-09)
   Audit corrections (recorded in AUDIT-FINDINGS.md):
     F-001 pcm-finance: exam note named "quantitative fill-in-the-blank" items, a format NCARB retired in 2024
     F-002 pcm-fees: worked example added profit on top of billing rates (rates already include profit)
     F-003 pcm-finance: utilization and receivables ranges stated without a source; now labelled illustrative
   Lesson expansion: pcm-finance, pcm-fees (teaching sections, two diagrams, two calculators, two structured
   worked examples). Level-3 questions for pcm-1.2, pcm-1.4, pcm-4.1, pcm-4.2.
   Lesson IDs, section IDs and question IDs are unchanged; new sections get new IDs.
   ============================================================ */
(function () {
const L = (id) => (ARE.LESSONS || []).find(l => l.id === id);
const D = ARE.IXDATA = ARE.IXDATA || {};
const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
const fin = L("pcm-finance"), fees = L("pcm-fees");

/* ---------- reusable worked-example layout ---------- */
const WX = (o) => `<div class="wx"><div class="wx-h"><span class="eyebrow">Worked example</span><b>${o.title}</b></div>
<dl class="wx-g"><dt>Problem</dt><dd>${o.problem}</dd><dt>Given</dt><dd>${o.given}</dd><dt>Required</dt><dd>${o.required}</dd><dt>Assumptions</dt><dd>${o.assume}</dd><dt>Method</dt><dd>${o.method}</dd></dl>
<ol class="wx-steps">${o.steps.map(s => `<li>${s}</li>`).join("")}</ol>
<dl class="wx-g"><dt>Result</dt><dd>${o.result}</dd><dt>What it means</dt><dd>${o.interpret}</dd><dt>Common errors</dt><dd>${o.errors}</dd><dt>In practice</dt><dd>${o.practice}</dd></dl></div>`;

/* ---------- diagram: where each dollar of gross revenue goes (pcm-finance example figures) ---------- */
const flowSvg = (() => {
  const G = 2400000, parts1 = [["Consultants", 380000, "dg-soft"], ["Reimbursables", 70000, "dg-soft"], ["Net operating revenue (NOR)", 1950000, "dg-accent2"]],
    parts2 = [["Direct labor", 560000, "dg-accent"], ["Overhead (indirect expenses)", 952000, "dg-soft"], ["Profit", 438000, "dg-accent2"]];
  const W = 600, x0 = 20, bar = (y, parts, total, w) => { let x = x0; return parts.map(([t, v, c]) => { const ww = v / total * w; const g = `<rect x="${x.toFixed(1)}" y="${y}" width="${ww.toFixed(1)}" height="34" class="${c}" stroke="currentColor" stroke-width="0.8"/>`; const lbl = `<text x="${(x + ww / 2).toFixed(1)}" y="${y + 52}" text-anchor="middle" font-size="11">${t}</text><text x="${(x + ww / 2).toFixed(1)}" y="${y + 66}" text-anchor="middle" font-size="11" class="mono">${money(v)}</text>`; x += ww; return g + lbl; }).join(""); };
  const norW = 1950000 / G * W, norX = x0 + (450000 / G) * W;
  return `<svg viewBox="0 0 640 250" role="img" aria-label="Gross revenue of 2.4 million splits into consultants 380 thousand, reimbursables 70 thousand and net operating revenue 1.95 million. Net operating revenue splits into direct labor 560 thousand, overhead 952 thousand and profit 438 thousand."><g class="dg-text" font-size="12">
<text x="${x0}" y="16" font-weight="700">Gross revenue ${money(G)}</text>${bar(24, parts1, G, W)}
<path d="M${norX.toFixed(1)} 60 L${x0} 128 M${(norX + norW).toFixed(1)} 60 L${x0 + W} 128" class="dg-leader" fill="none" stroke-dasharray="4 3"/>
<text x="${x0}" y="122" font-weight="700">NOR ${money(1950000)}: what the firm earns with its own people</text>${bar(130, parts2, 1950000, W)}
<text x="${x0}" y="242" font-size="11">Net multiplier = NOR ÷ direct labor = 3.48. Break-even = 1 + overhead ÷ direct labor = 2.70.</text></g></svg>`;
})();

/* ---------- diagram: from salary to billing rate (pcm-fees worked example figures) ---------- */
const rateSvg = (() => {
  const s = 41, ben = s * 0.32, ohOther = s * 1.6 - ben, cost = s * 2.6, rate = cost / 0.85, prof = rate - cost;
  const H = 180, k = H / rate, base = 210, x = 120, w = 120;
  const seg = (y0, v, cls, t) => { const h = v * k, y = base - y0 * k - h; return `<rect x="${x}" y="${y.toFixed(1)}" width="${w}" height="${h.toFixed(1)}" class="${cls}" stroke="currentColor" stroke-width="0.8"/><text x="${x + w + 12}" y="${(y + h / 2 + 4).toFixed(1)}" font-size="11">${t}</text>`; };
  return `<svg viewBox="0 0 520 240" role="img" aria-label="Stacked column: direct salary 41 dollars, benefits 13.12, other overhead 52.48, profit 18.81, totalling a billing rate of 125.41 dollars per hour."><g class="dg-text" font-size="12">
${seg(0, s, "dg-accent", "Direct salary $41.00 (DSE)")}${seg(s, ben, "dg-soft", "Benefits $13.12 (salary + benefits = DPE $54.12)")}${seg(s + ben, ohOther, "dg-soft", "Other overhead $52.48")}${seg(cost, prof, "dg-accent2", "Profit $18.81 (15% of the rate)")}
<line x1="${x - 10}" y1="${(base - cost * k).toFixed(1)}" x2="${x + w + 6}" y2="${(base - cost * k).toFixed(1)}" class="dg-leader" stroke-dasharray="5 3"/><text x="${x - 14}" y="${(base - cost * k + 4).toFixed(1)}" text-anchor="end" font-size="11">break-even $106.60</text>
<text x="${x - 14}" y="${(base - rate * k + 4).toFixed(1)}" text-anchor="end" font-size="11" font-weight="700">rate $125.41</text>
<text x="20" y="232" font-size="11">Overhead rate 1.60 on direct salary includes benefits. Multiplier: 3.06 × DSE or 2.32 × DPE.</text></g></svg>`;
})();

/* ---------- calculators (outputs checked in tests/browser-curriculum.cjs) ---------- */
ARE.IXCALC.firmhealth = {
  inputs: [
    { k: "g", t: "Gross revenue ($)", min: 500000, max: 6000000, step: 50000, v: 2400000, show: (x) => money(x) },
    { k: "c", t: "Consultant costs ($)", min: 0, max: 2000000, step: 10000, v: 380000, show: (x) => money(x) },
    { k: "r", t: "Reimbursable expenses ($)", min: 0, max: 500000, step: 10000, v: 70000, show: (x) => money(x) },
    { k: "dl", t: "Direct labor ($)", min: 100000, max: 2000000, step: 10000, v: 560000, show: (x) => money(x) },
    { k: "ie", t: "Indirect expenses ($)", min: 100000, max: 3000000, step: 2000, v: 952000, show: (x) => money(x) }
  ],
  compute: (v) => { const nor = v.g - v.c - v.r, oh = v.ie / v.dl, be = 1 + oh, nm = nor / v.dl, profit = nor - v.dl - v.ie; return { nor, oh, be, nm, profit, pct: nor > 0 ? profit / nor : 0 }; },
  render: (r, v, fmt) => {
    const $ = (x) => (x < 0 ? "−$" : "$") + fmt(Math.abs(x));
    const verdict = r.nor <= 0 ? "Pass-through costs exceed gross revenue; the firm earns nothing with its own staff." : r.nm >= r.be
      ? `The net multiplier (${fmt(r.nm, 2)}) is above break-even (${fmt(r.be, 2)}): operations are profitable. Profit says nothing about cash; check receivables too.`
      : `The net multiplier (${fmt(r.nm, 2)}) is below break-even (${fmt(r.be, 2)}): the firm loses money on operations. Look first at pricing and project overruns, then at utilization (low utilization moves salary into overhead).`;
    return `<table class="tbl cx-tbl"><tbody><tr><th scope="row">Net operating revenue</th><td class="mono">${$(r.nor)}</td></tr><tr><th scope="row">Overhead rate</th><td class="mono">${fmt(r.oh, 2)}</td></tr><tr><th scope="row">Break-even multiplier</th><td class="mono">${fmt(r.be, 2)}</td></tr><tr><th scope="row">Net multiplier</th><td class="mono">${fmt(r.nm, 2)}</td></tr><tr><th scope="row">Profit</th><td class="mono ${r.profit < 0 ? "neg" : ""}">${$(r.profit)} (${fmt(r.pct * 100, 1)}% of NOR)</td></tr></tbody></table><p class="cx-verdict">${verdict}</p><p class="muted" style="font-size:var(--t-xs)">A teaching model of the ratios in the lesson. It is not an accounting tool.</p>`;
  }
};
ARE.IXCALC.billrate = {
  inputs: [
    { k: "s", t: "Direct salary ($/h)", min: 20, max: 120, step: 0.5, v: 41, show: (x) => "$" + x.toFixed(2) },
    { k: "b", t: "Benefits (% of salary)", min: 10, max: 50, step: 1, v: 32, show: (x) => x + "%" },
    { k: "oh", t: "Overhead rate on direct salary (benefits included)", min: 1, max: 2.5, step: 0.05, v: 1.6, dec: 2 },
    { k: "p", t: "Target profit (% of the billing rate)", min: 0, max: 30, step: 1, v: 15, show: (x) => x + "%" }
  ],
  compute: (v) => { const dpe = v.s * (1 + v.b / 100), cost = v.s * (1 + v.oh), rate = cost / (1 - v.p / 100); return { dpe, cost, rate, mDse: rate / v.s, mDpe: rate / dpe, be: 1 + v.oh, profit: rate - cost }; },
  render: (r, v, fmt) => `<table class="tbl cx-tbl"><tbody><tr><th scope="row">Direct personnel expense (DPE)</th><td class="mono">$${fmt(r.dpe, 2)}/h</td></tr><tr><th scope="row">Break-even cost per billable hour</th><td class="mono">$${fmt(r.cost, 2)}/h (× ${fmt(r.be, 2)})</td></tr><tr><th scope="row">Billing rate</th><td class="mono"><b>$${fmt(r.rate, 2)}/h</b></td></tr><tr><th scope="row">Multiplier on direct salary</th><td class="mono">${fmt(r.mDse, 2)}</td></tr><tr><th scope="row">Multiplier on DPE</th><td class="mono">${fmt(r.mDpe, 2)}</td></tr><tr><th scope="row">Profit per hour</th><td class="mono">$${fmt(r.profit, 2)}</td></tr></tbody></table>
<p class="cx-verdict">The same rate can be quoted as ${fmt(r.mDse, 2)} × salary or ${fmt(r.mDpe, 2)} × DPE. Compare multipliers only on the same base: a DPE multiplier always looks smaller.</p><p class="muted" style="font-size:var(--t-xs)">Assumes every hour priced is billable and that benefits are part of the overhead rate. Real rates also respond to the market.</p>`
};
D["pf-health"] = { calc: "firmhealth", eyebrow: "Interactive · firm finances", title: "Change the numbers, watch the ratios",
  intro: "Starts with the lesson's example firm. Try raising consultant costs (NOR falls but the multiplier test is unchanged), or moving salary from direct labor to overhead (what low utilization does)." };
D["pf-rate"] = { calc: "billrate", eyebrow: "Interactive · billing rate", title: "Build a billing rate from salary",
  intro: "Starts with the worked example. Change the overhead rate and the profit target to see how far the rate must move." };

/* ---------- pcm-finance ---------- */
if (fin) {
  fin.exam = "Calculation items give a short data table and ask for one ratio; they appear as multiple-choice items (NCARB retired the fill-in-the-blank format in 2024). Analyze/evaluate items ask which action would MOST improve profitability or cash. Watch for distractors that use gross revenue where net operating revenue is required.";
  fin.body = fin.body.replace("Principals often run 40–60%, production staff 85–95%. A firm-wide rate in the 60–70% range is common.", "Principals usually bill far less of their time than production staff, because they run the firm and win work. Ranges quoted in firm surveys vary by firm size and year; on the exam, use the figures the question gives.")
    .replace("(how long clients take to pay; 60–90 days is a warning sign)", "(how long clients take to pay; collection periods well beyond the firm's payment terms are a warning sign)");
  fin.body += `
<h3 id="pf-why">Why the multiplier has to beat break-even</h3>
<p>Every billable hour carries more than its own salary. The firm also pays for the hours nobody bills (marketing, administration, leave), the office, the software and the insurance. The overhead rate spreads all of that across billable salary. That is why break-even is <b>1 + overhead rate</b>: at a net multiplier of exactly that number, each billable dollar of salary returns just enough to pay itself and its share of overhead, with nothing left over.</p>
<p>Two consequences follow. First, a firm can be busy and still lose money: if fees are set below break-even, more work only means larger losses. Second, the cure depends on the cause. A low net multiplier with normal utilization points to pricing or project overruns. A high overhead rate with low utilization points to too much unbilled time, which moves salary out of direct labor and into overhead and raises break-even even though nothing in the office got more expensive.</p>
<figure class="figure lfig" id="pf-fig">${flowSvg}<figcaption>Where each dollar goes, using the example firm below. Consultant fees and reimbursables pass through; only NOR pays the firm's own labor, overhead and profit.</figcaption></figure>
<div class="ix" data-ix="calc" data-key="pf-health"></div>
<h3 id="pf-mislead">When the ratios mislead</h3>
<ul><li><b>Cash and profit are different questions.</b> An accrual-basis profit can sit in unpaid invoices. A firm can be profitable and still unable to meet payroll.</li>
<li><b>One large project can distort a year.</b> A single big fee, or a single write-off, swings the net multiplier without saying much about how the firm normally prices work.</li>
<li><b>Owner salaries move the numbers.</b> In small firms, how principals pay themselves (salary versus distributions) changes direct labor, overhead and profit on paper.</li>
<li><b>Markups on pass-through costs are real income</b> but are excluded from the NOR test; a firm that relies on consultant markups to look profitable is not pricing its own work well.</li></ul>
${WX({ title: "Profitable on paper, short of cash", problem: "A firm earns NOR evenly through the year and is profitable, yet the bank balance keeps falling. How much cash is tied up in receivables, and what would faster collection free?",
  given: "Annual NOR $1,200,000. Accounts receivable at year end $300,000. Payment terms 30 days.", required: "Days sales outstanding (DSO), and the cash released if DSO fell to 45 days.",
  assume: "Billings equal NOR (consultant pass-throughs ignored for simplicity). A 365-day year. Work is billed evenly.", method: "DSO = accounts receivable ÷ average daily billing. Cash released = current receivables − receivables at the target DSO.",
  steps: ["Average daily billing = $1,200,000 ÷ 365 = $3,287.67 per day.", "DSO = $300,000 ÷ $3,287.67 = <b>91.3 days</b>, three times the 30-day terms.", "Receivables at 45 days = 45 × $3,287.67 = $147,945.", "Cash released = $300,000 − $147,945 = <b>$152,055</b>."],
  result: "DSO is about 91 days. Collecting in 45 days would free about $152,000.", interpret: "The firm's problem is collection, not pricing. Its profit is real but sitting with its clients.",
  errors: "Dividing by monthly instead of daily billing; using gross revenue on one side and NOR on the other; treating a profit figure as available cash.",
  practice: "Invoice promptly and monthly, follow up overdue accounts early, ask for retainers on new clients, and set payment terms in the agreement. A pattern of slow payment from one client is also a risk signal for the next project with that client." })}`;
  fin.mistakes = (fin.mistakes || []).concat(["Treating a busy office as a profitable one. If fees are below break-even, more work means larger losses.", "Comparing a firm's ratios with a benchmark from a different firm size or year."]);
  fin.minutes = Math.max(fin.minutes || 0, 40);
}

/* ---------- pcm-fees ---------- */
if (fees) {
  fees.example = { title: (fees.example && fees.example.title) || "Applying it", html: `<p>A clinic fit-out needs 1,200 architect hours. Priced at a blended billing rate of $130/h, that is <b>$156,000</b>. The billing rate already includes the firm's overhead and profit, so no separate profit line is added. MEP and structural consultants quote $48,000, marked up 10% for coordination and risk: <b>$52,800</b>. Expenses are billed separately. Because the existing conditions are not yet surveyed, the architect adds a 10% contingency on its own labor for scope uncertainty: <b>$15,600</b>. Proposed fee: <b>$224,400</b>.</p><p>Top-down check: on a $3.2 million construction cost that is 7.0%, within the range the firm has seen on similar fit-outs. The two methods agree, so the proposal holds up. If they had disagreed badly, the scope or the hours would need another look.</p>` };
  fees.body += `
<h3 id="pf-cover">What a billing rate has to pay for</h3>
<p>A billing rate is not a salary. Every hour billed has to carry its own salary, the benefits on that salary, a share of everything the firm spends that no client is billed for directly, and a margin of profit. That is why rates are quoted as a <b>multiplier</b> of salary. The multiplier is a summary of the firm's cost structure: an office with high overhead needs a high multiplier just to break even.</p>
<p>Two bases are in use. A multiplier on <b>direct salary (DSE)</b> must cover benefits inside overhead. A multiplier on <b>direct personnel expense (DPE)</b> starts from salary plus benefits, so the same rate gives a smaller number. Compare multipliers only on the same base.</p>
<figure class="figure lfig" id="pf-rate-fig">${rateSvg}<figcaption>The worked example below as a stacked rate. The dashed line is break-even: below it, every hour billed loses money.</figcaption></figure>
<div class="ix" data-ix="calc" data-key="pf-rate"></div>
${WX({ title: "Setting an hourly rate", problem: "Set an hourly billing rate for a project architect that covers the firm's costs and earns a 15% profit on the rate.",
  given: "Direct salary $41.00/h. Benefits 32% of salary. Overhead rate 1.60, measured on direct salary with benefits counted as overhead. Target profit 15% of the billing rate.", required: "The billing rate, and the multiplier on DSE and on DPE.",
  assume: "Every hour priced is billable. The overhead rate already reflects the firm's expected utilization.", method: "Cost per billable hour = salary × (1 + overhead rate). Rate = cost ÷ (1 − profit share).",
  steps: ["Cost per billable hour = $41.00 × 2.60 = <b>$106.60</b> (break-even).", "Rate = $106.60 ÷ (1 − 0.15) = <b>$125.41/h</b>.", "Multiplier on DSE = $125.41 ÷ $41.00 = <b>3.06</b>.", "DPE = $41.00 × 1.32 = $54.12; multiplier on DPE = $125.41 ÷ $54.12 = <b>2.32</b>."],
  result: "$125.41 per hour: 3.06 × direct salary, or 2.32 × DPE.", interpret: "Both multipliers describe the same rate. The DSE multiplier must exceed 2.60 (break-even) for the firm to make any profit at all.",
  errors: "Adding profit as a percentage of cost when the target is a percentage of the rate (that would give $122.59); comparing a DPE multiplier with a DSE break-even; adding benefits twice when the overhead rate already includes them.",
  practice: "Rates are also a market decision. If the rate needed to reach the target is above what clients will pay, the firm has a cost problem, not a pricing one: utilization, overhead or staffing mix." })}
<h3 id="pf-topdown">Top-down checks, and why they can mislead</h3>
<p>A percentage of construction cost, or fees on similar past projects, is a quick sense check on a bottom-up fee. It is only as good as the comparison. Renovations, small projects and complex building types need more effort per dollar of construction than new, simple or large buildings, so a "normal" percentage can hide an underpriced job. When the two methods disagree, check the scope and the hours first; do not simply adjust the fee to match the percentage.</p>
<h3 id="pf-misfit">When a compensation method does not fit</h3>
<ul><li><b>Stipulated sum</b> fails when the scope is undefined (an unsurveyed existing building, an owner who has not settled the program). The architect carries every unknown.</li>
<li><b>Percentage of construction cost</b> fails when the fee should not move with cost: value engineering then cuts the architect's fee for extra work, and cost overruns raise it for no extra service.</li>
<li><b>Hourly without a cap</b> leaves the owner with no budget certainty; hourly <b>with</b> a not-to-exceed cap behaves like a stipulated sum once the cap is reached.</li>
<li><b>Unit cost</b> only works when units are truly repetitive; it misprices the first prototype and one-off spaces.</li></ul>`;
  fees.mistakes = (fees.mistakes || []).concat(["Adding a profit line on top of billing rates that already include profit.", "Comparing a multiplier on DPE with a break-even rate calculated on direct salary."]);
  fees.minutes = Math.max(fees.minutes || 0, 40);
}

/* ---------- level-3 questions for objectives that had none ---------- */
const REV = { s: "internal", by: "Claude (AI), PcM batch 1 technical review", d: "2026-12-09", note: "Reasoned review against the lesson; no primary source inspected" };
const H1 = [{ d: "2026-12-09", n: "Written in PcM curriculum batch 1 (level-3 coverage)" }];
const Q = (o) => ARE.Q.push(Object.assign({ div: "pcm", type: "mc", diff: 3, lvl: 3, verify: REV, hist: H1 }, o));
Q({ id: "q-pcm-b101", obj: "pcm-1.2", lesson: "pcm-firm", fmt: "Scenario",
  q: "A 30-person firm pays a new graduate designer a salary and asks the whole studio to work late for a competition deadline. The designer logs 52 hours that week. The firm's handbook says salaried staff do not receive overtime. What is the firm's best course of action?",
  opts: ["Check whether the position meets both the salary-level and duties tests for exemption, and pay overtime for hours over 40 if it does not", "No action is needed, because the designer is paid a salary and the handbook says salaried staff are exempt", "Offer the designer compensatory time off later in the year instead of overtime pay", "Reclassify the designer as an independent contractor for competition work so overtime rules do not apply"],
  ans: 0,
  why: ["Correct. Under the FLSA, exemption depends on salary level and job duties, not on being paid a salary or on a handbook. Junior design staff often do not meet the duties test, so the firm should check and pay overtime if they are non-exempt.", "Being salaried does not make an employee exempt; the handbook cannot override federal law.", "Private employers generally cannot substitute later time off for overtime pay owed to non-exempt employees.", "The firm controls the work, schedule and tools, so the worker is an employee whatever the label; relabelling adds misclassification exposure."],
  explain: "The exam tests the difference between how someone is paid and whether they are exempt. Analyze the facts (duties, salary level, control of the work) before relying on a policy.", ref: "US Department of Labor, FLSA overtime and exemption guidance (see lesson references)", principle: "Duties and salary level decide exemption; titles and handbooks do not." });
Q({ id: "q-pcm-b102", obj: "pcm-1.4", lesson: "pcm-risk", fmt: "Contract evaluation",
  q: "A hospital client's draft agreement says the architect \"shall perform its services to the highest professional standards and warrants that the design will meet all applicable codes and the owner's operational requirements.\" Which revision best protects both the project and the firm?",
  opts: ["Replace the clause with the ordinary standard of care and a duty to use reasonable care to comply with codes as interpreted at the time of submission, and list the operational requirements in the program", "Accept the clause as written, because hospital clients expect the highest standard and asking for changes could cost the firm the project", "Delete every reference to codes from the agreement, so that the architect has no stated code obligation that the owner could enforce", "Accept the clause but raise the professional liability policy limit, so that any claim under the warranty would be covered by insurance"],
  ans: 0,
  why: ["Correct. It keeps a meaningful duty (reasonable care, code compliance as interpreted) and turns open-ended expectations into a defined program, without an express warranty that exceeds the standard of care.", "\"Highest standards\" and \"warrants\" raise the duty above the standard of care; the risk does not disappear because the client is important.", "Removing code obligations is neither realistic nor ethical; the architect has a professional duty to design to code.", "Professional liability policies generally exclude liability assumed by contract beyond the standard of care, so a higher limit does not cover the warranty."],
  explain: "Evaluate what each wording promises. Warranties and \"highest\" standards create obligations that insurance may not cover; the fix is to define the duty, not to drop it.", ref: "AIA B101–2017 standard of care (see lesson references)", principle: "Promise reasonable care, not results." });
Q({ id: "q-pcm-b103", obj: "pcm-4.1", lesson: "pcm-risk", fmt: "Scenario",
  q: "Two architects are forming a firm. Their main concern is that a large lease and loans could be collected from their personal assets if the business fails, and they want profits taxed once, at the owner level. Which choice best fits, and what does it not do?",
  opts: ["A professional LLC (PLLC); it shields personal assets from business debts but not from each owner's own professional negligence", "A general partnership; it shields personal assets and is taxed once", "A sole proprietorship for each architect; it limits liability because each owns separate work", "A PLLC; it protects each owner from all professional liability claims, including their own design errors"],
  ans: 0,
  why: ["Correct. An LLC or PLLC shields owners from business debts and is pass-through by default; no entity protects an architect from liability for their own negligent work.", "General partners have unlimited, joint and several liability for business debts.", "A sole proprietor has unlimited personal liability, and two proprietors are not one firm.", "The entity does not protect owners from their own professional negligence; that needs insurance and good practice."],
  explain: "Separate three questions: liability for business debts, liability for your own negligence, and taxation. Entity choice answers the first and third only.", ref: "The Architect's Handbook of Professional Practice, 15th ed. (see lesson references); state entity and ownership rules vary", principle: "Entities shield business debts, not your own negligence." });
Q({ id: "q-pcm-b104", obj: "pcm-4.2", lesson: "pcm-firm", fmt: "Scenario",
  q: "A 12-person firm that designs schools is invited to propose on a design-build data center with a fixed fee and a 10-week design schedule. Its two senior architects are committed to school projects for the next four months. What is the most appropriate response?",
  opts: ["Decline, or propose only with a partner experienced in data centers and a staffing plan that does not take people off committed school work", "Propose alone at a low fee to enter a new market quickly", "Propose, then hire temporary staff after award to cover the schedule", "Propose and plan to move the senior architects off the school projects if the firm wins"],
  ans: 0,
  why: ["Correct. A go/no-go review weighs fit with the firm's expertise and processes, available staff and risk. Without data-center experience or free senior staff, the firm should decline or team with an experienced partner.", "A low fixed fee on unfamiliar work, with no capacity, combines pricing risk with performance risk.", "Hiring after award leaves the proposal's promises unsupported and the schedule at risk.", "Pulling staff from committed projects breaches commitments to existing clients and raises risk on both projects."],
  explain: "Different project types need different processes, consultants and documentation. Evaluate fit, capacity and risk before pursuing work.", ref: "The Architect's Handbook of Professional Practice, 15th ed. (see lesson references)", principle: "Pursue work you can staff and deliver." });
ARE.QLEVEL = ARE.QLEVEL || {};
["q-pcm-b101", "q-pcm-b102", "q-pcm-b103", "q-pcm-b104"].forEach(id => ARE.QLEVEL[id] = id === "q-pcm-b102" ? "judge" : "analyze");
})();
