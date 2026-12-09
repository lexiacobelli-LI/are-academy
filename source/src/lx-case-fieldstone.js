/* ============================================================
   PHASE 5 PILOT CASE: Fieldstone Studio, a growing 14-person practice (PcM)
   Extends the existing case (same id, same five questions) with coordinated exhibits
   and five more questions. Every figure reconciles across exhibits:
     hours paid 28,000 = 14 people × 2,000 h
     billable 17,920 = 1,320 + 4,500 + 5,280 + 6,820 (by role, EX-02)
     direct labor $700,000 = 92,400 + 216,000 + 200,640 + 190,960 (EX-02 = EX-01)
     total salaries $1,124,000; non-billable salary $424,000 sits inside indirect expenses $1,260,000
     standard billing multiplier 3.2 on direct salary (EX-03); break-even 2.80 (EX-01)
     arena: 6.5% × $9,200,000 = $598,000; consultants $180,000; architect's own $418,000;
            planned direct labor $132,600 (EX-04)
   All names, places and figures are fictional.
   ============================================================ */
(function () {
const c = (ARE.CASES || []).find(x => x.id === "case-fieldstone"); if (!c) return;
const money = (n) => "$" + n.toLocaleString("en-US");
const R = c.resources;
const fin = R[0], agr = R[1];
fin.id = "EX-01"; fin.name = "Financial summary (last fiscal year)";
agr.id = "EX-06"; agr.name = "Offered agreement: Harlow Arena (key clauses)";

const staff = { id: "EX-02", name: "Staff, salaries and hours", html: `
<table class="tbl"><thead><tr><th>Role</th><th>People</th><th>Direct salary ($/h)</th><th>Hours paid</th><th>Billable hours</th><th>Direct labor</th></tr></thead><tbody>
<tr><td>Principals</td><td>2</td><td>70.00</td><td>4,000</td><td>1,320</td><td>${money(92400)}</td></tr>
<tr><td>Project architects</td><td>3</td><td>48.00</td><td>6,000</td><td>4,500</td><td>${money(216000)}</td></tr>
<tr><td>Architects</td><td>3</td><td>38.00</td><td>6,000</td><td>5,280</td><td>${money(200640)}</td></tr>
<tr><td>Designers and interns</td><td>4</td><td>28.00</td><td>8,000</td><td>6,820</td><td>${money(190960)}</td></tr>
<tr><td>Office and finance</td><td>2</td><td>26.00</td><td>4,000</td><td>0</td><td>${money(0)}</td></tr>
<tr><th>Total</th><th>14</th><th></th><th>28,000</th><th>17,920</th><th>${money(700000)}</th></tr>
</tbody></table>
<p style="font-size:.85rem">Direct labor = billable hours × direct salary. Salary for non-billable hours (${money(424000)} in total) is part of indirect expenses in EX-01.</p>` };

const rates = { id: "EX-03", name: "Billing rate policy", html: `
<p><b>Hourly billing.</b> Rates are each person's direct salary × <b>3.2</b>, rounded to the cent. Reimbursable expenses are billed at cost plus 10%.</p>
<table class="tbl"><thead><tr><th>Role</th><th>Direct salary ($/h)</th><th>Billing rate ($/h)</th></tr></thead><tbody>
<tr><td>Principal</td><td>70.00</td><td>224.00</td></tr>
<tr><td>Project architect</td><td>48.00</td><td><i>see policy</i></td></tr>
<tr><td>Architect</td><td>38.00</td><td>121.60</td></tr>
<tr><td>Designer / intern</td><td>28.00</td><td>89.60</td></tr></tbody></table>
<p style="font-size:.85rem">The project architect rate was left off this year's printed schedule; apply the policy.</p>` };

const fee = { id: "EX-04", name: "Fee proposal draft: Harlow Arena", html: `
<p><b>Project:</b> Renovation of the 1970s Harlow Municipal Arena. Construction budget <b>${money(9200000)}</b>.</p>
<p><b>Offered compensation:</b> stipulated sum of 6.5% of the construction budget = <b>${money(598000)}</b>.</p>
<table class="tbl"><tbody><tr><th>Structural and MEP consultants</th><td>${money(180000)}</td></tr><tr><th>Architect's own services</th><td>${money(418000)}</td></tr></tbody></table>
<p><b>Work plan for the architect's own services</b> (draft by the project architect):</p>
<table class="tbl"><thead><tr><th>Role</th><th>Hours</th><th>Direct salary ($/h)</th><th>Direct labor</th></tr></thead><tbody>
<tr><td>Principal</td><td>160</td><td>70.00</td><td>${money(11200)}</td></tr>
<tr><td>Project architect</td><td>900</td><td>48.00</td><td>${money(43200)}</td></tr>
<tr><td>Architect</td><td>1,100</td><td>38.00</td><td>${money(41800)}</td></tr>
<tr><td>Designer / intern</td><td>1,300</td><td>28.00</td><td>${money(36400)}</td></tr>
<tr><th>Total</th><th>3,460</th><th></th><th>${money(132600)}</th></tr></tbody></table>
<p style="font-size:.85rem"><b>Note:</b> this plan does not include the existing-conditions survey required by the offered agreement (EX-06, clause 1). The principals estimate the survey at about 600 additional architect hours, because there are no record drawings (EX-08).</p>` };

const proj = { id: "EX-05", name: "Active projects: profitability report", html: `
<p>Architect's own fee only (consultants and reimbursables excluded). Earned fee = fee × percent complete; hourly work is shown as billed to date.</p>
<table class="tbl"><thead><tr><th>Project</th><th>Compensation</th><th>Architect's fee</th><th>Complete</th><th>Earned or billed</th><th>Direct labor to date</th></tr></thead><tbody>
<tr><td>Riverside Library renovation</td><td>Stipulated sum</td><td>${money(240000)}</td><td>60%</td><td>${money(144000)}</td><td>${money(58000)}</td></tr>
<tr><td>Eastside Clinic fit-out</td><td>Hourly, not to exceed ${money(120000)}</td><td>—</td><td>—</td><td>${money(96000)} billed</td><td>${money(30000)}</td></tr>
<tr><td>Northfield School addition</td><td>Percentage of construction cost</td><td>${money(320000)}</td><td>35%</td><td>${money(112000)}</td><td>${money(34000)}</td></tr></tbody></table>` };

const memo = { id: "EX-07", name: "Principals' memo", html: `
<p><b>To:</b> Associate &nbsp; <b>From:</b> Principals &nbsp; <b>Re:</b> Year-end review and the arena pursuit</p>
<ol>
<li>Professional liability insurance renews next month: ${money(2000000)} per claim, ${money(4000000)} aggregate, ${money(50000)} deductible per claim.</li>
<li>Cobb Development owes ${money(410000)}, all of it more than 90 days past due (EX-01). Cobb has asked us to start design on a second building.</li>
<li>One project architect has resigned, effective in six weeks.</li>
<li>Please tell us whether the Harlow Arena terms (EX-04, EX-06) make sense for the firm, and what to change before we respond.</li>
</ol>` };

const sketch = { id: "EX-08", name: "Harlow Arena: site-visit sketch", note: "not to scale", svg: `<svg viewBox="0 0 640 420" role="img" aria-label="Site-visit sketch of the arena: oval seating bowl around an ice surface, concourse ring, two hatched areas not accessed during the visit, notes that no record drawings exist"><g class="dg-text" font-size="13">
<defs><pattern id="xvh" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" stroke-width="1.4"/></pattern></defs>
<rect x="20" y="20" width="600" height="380" class="dg-soft"/>
<ellipse cx="320" cy="210" rx="250" ry="150" class="dg-line" fill="none"/>
<ellipse cx="320" cy="210" rx="190" ry="105" class="dg-line" fill="none"/>
<rect x="210" y="160" width="220" height="100" rx="40" class="dg-accent2"/><text x="320" y="215" text-anchor="middle">Ice surface</text>
<text x="320" y="88" text-anchor="middle">Seating bowl</text><text x="320" y="390" text-anchor="middle">Concourse</text>
<path d="M 92 150 A 250 150 0 0 1 150 95 L 190 140 A 190 105 0 0 0 150 180 Z" fill="url(#xvh)" class="dg-line"/>
<path d="M 548 270 A 250 150 0 0 1 490 325 L 450 280 A 190 105 0 0 0 490 240 Z" fill="url(#xvh)" class="dg-line"/>
<text x="40" y="60">Hatched: not accessed during visit</text>
<text x="40" y="78">(mechanical rooms below seating)</text>
<text x="400" y="60">No record drawings on file</text>
<text x="400" y="78">Roof structure not observed</text></g></svg>` };

c.resources = [fin, staff, rates, fee, proj, agr, memo, sketch];
Object.assign(c, {
  title: "Fieldstone Studio: a growing practice",
  brief: "You are an associate at Fieldstone Studio, a 14-person firm. The principals ask you to review last year's numbers, the active projects and a contract the firm has been offered for a municipal arena renovation.",
  meta: { type: "Architecture firm, 14 people", location: "United States (fictional)", phase: "Year-end review and a pursuit decision", owner: "Firm principals; City of Harlow (prospective client)", budget: "Arena construction budget " + money(9200000), schedule: "Response to the City due in two weeks",
    objectives: ["pcm-1.1", "pcm-2.1", "pcm-3.1", "pcm-3.3"], concepts: ["break-even", "billing-rate", "stipulated-sum"],
    verify: { s: "internal", d: "2026-12-09", note: "every figure recomputed across all exhibits; fictional data" }, hist: [{ d: "2026-12-09", n: "Phase 5 pilot: exhibits EX-02 to EX-08 and questions 6–10 added; existing items kept" }] }
});

/* exhibits each existing question needs */
const EX = { "cs-fs-1": ["EX-01"], "cs-fs-2": ["EX-01"], "cs-fs-3": ["EX-01"], "cs-fs-4": ["EX-01", "EX-07"], "cs-fs-5": ["EX-06"] };
c.questions.forEach(q => { if (EX[q.id]) q.ex = EX[q.id]; });

const REV = { s: "internal", by: "Claude (AI), Phase 5 pilot review", d: "2026-12-09", note: "figures recomputed from the exhibits; fictional case" };
const H5 = [{ d: "2026-12-09", n: "Written for the Phase 5 case-study pilot" }];
c.questions.push(
  { id: "cs-fs-6", type: "mc", diff: 2, lvl: 2, obj: "pcm-2.1", ex: ["EX-02", "EX-03"], fmt: "Case study",
    q: "Using the firm's billing rate policy, what is the hourly billing rate for a project architect?",
    opts: ["$153.60/h", "$144.00/h", "$134.40/h", "$48.00/h"], ans: 0,
    why: ["Correct. Direct salary $48.00 (EX-02) × the 3.2 policy multiplier (EX-03) = $153.60.", "This uses a multiplier of 3.0, not the firm's 3.2.", "This uses the break-even multiplier of 2.80 (EX-01); billing at break-even earns no profit.", "This is the direct salary, before any multiplier."],
    explain: "Billing rate = direct salary × multiplier. The printed schedule left the project architect rate blank, so it has to be built from EX-02 and the policy in EX-03.",
    steps: ["Direct salary (EX-02): $48.00/h", "Policy multiplier (EX-03): 3.2", "48.00 × 3.2 = <b>$153.60/h</b>"], principle: "A billing rate is a cost times a multiplier that must cover overhead and profit.", verify: REV, hist: H5 },
  { id: "cs-fs-7", type: "mc", diff: 2, lvl: 2, obj: "pcm-3.1", ex: ["EX-04", "EX-01"], fmt: "Case study",
    q: "Based on the draft work plan, what effective multiplier does the arena fee produce for the architect's own services, and how does it compare with the firm's break-even?",
    opts: ["About 3.15, above the 2.80 break-even, so the plan as drafted is profitable", "About 4.51, well above break-even", "About 2.80, exactly at break-even", "About 3.15, below the firm's 3.21 net multiplier, so it loses money"], ans: 0,
    why: ["Correct. $418,000 ÷ $132,600 ≈ 3.15, against a break-even of 2.80 (EX-01).", "This divides the whole $598,000 fee, including $180,000 for consultants, by the architect's own labor.", "2.80 is the break-even multiplier, not this project's multiplier.", "The test for profit is the break-even multiplier, not last year's net multiplier."],
    explain: "Compare like with like: the architect's own fee against the architect's own direct labor, then against break-even (1 + overhead rate).",
    steps: ["Architect's own fee = $598,000 − $180,000 = $418,000 (EX-04)", "Effective multiplier = 418,000 ÷ 132,600 = <b>3.15</b>", "Break-even = 1 + 1.80 = 2.80 (EX-01): 3.15 > 2.80"], principle: "A fee is profitable only if its effective multiplier beats the firm's break-even multiplier.", verify: REV, hist: H5 },
  { id: "cs-fs-8", type: "mc", diff: 3, lvl: 3, obj: "pcm-3.3", ex: ["EX-04", "EX-06", "EX-02", "EX-08"], fmt: "Case study",
    q: "The offered agreement includes an existing-conditions survey that the draft work plan leaves out. The principals estimate it at 600 more architect hours. If the stipulated sum stays at 6.5%, what happens, and what should the firm propose?",
    opts: ["The multiplier falls to about 2.69, below the 2.80 break-even. Propose the survey as a separately compensated hourly service, or define its scope before fixing a fee", "The multiplier stays above break-even, so the firm should accept the clause as written and start the survey right away", "Absorb the survey, then make up the hours by reducing time spent on construction documents for the arena", "Decline the project, since a fixed fee should never be accepted for work on an existing building"], ans: 0,
    why: ["Correct. 600 h × $38 = $22,800 more labor, so 418,000 ÷ 155,400 ≈ 2.69. With no record drawings (EX-08), the survey's scope is unknown, so hourly pay or a defined scope protects the firm.", "Check the arithmetic: the extra labor pushes the multiplier below break-even.", "Cutting documentation effort to fit a fee risks falling short of the standard of care.", "Fixed fees can work for existing buildings once the scope is known; the problem is the undefined survey, not the building type."],
    explain: "An undefined task inside a fixed fee moves all the uncertainty onto the firm. Price undefined work by the hour or define it first, then fix the fee.",
    steps: ["Extra labor = 600 h × $38.00 (EX-02) = $22,800", "New direct labor = 132,600 + 22,800 = $155,400", "Multiplier = 418,000 ÷ 155,400 = <b>2.69</b> < 2.80 break-even", "Cost at break-even = 155,400 × 2.80 = $435,120, so a loss of about $17,120"], principle: "Match compensation to how well the scope is defined.", misc: ["Any fixed fee on an existing building is a mistake.", "A profitable plan stays profitable when the scope grows."], verify: REV, hist: H5 },
  { id: "cs-fs-9", type: "mc", diff: 3, lvl: 3, obj: "pcm-2.1", ex: ["EX-05", "EX-01"], fmt: "Case study",
    q: "Which active project is currently earning below the firm's break-even multiplier?",
    opts: ["Riverside Library renovation", "Eastside Clinic fit-out", "Northfield School addition", "None of them; all are above break-even"], ans: 0,
    why: ["Correct. $144,000 earned ÷ $58,000 labor ≈ 2.48, below 2.80. A stipulated sum absorbs the overrun.", "$96,000 ÷ $30,000 = 3.20, the hourly multiplier, above break-even.", "$112,000 ÷ $34,000 ≈ 3.29, above break-even.", "The library is below break-even."],
    explain: "Earned revenue ÷ direct labor to date gives each project's running multiplier. Compare it with break-even (2.80 from EX-01).",
    steps: ["Library: 240,000 × 60% = 144,000; 144,000 ÷ 58,000 = <b>2.48</b>", "Clinic: 96,000 ÷ 30,000 = 3.20", "School: 320,000 × 35% = 112,000; 112,000 ÷ 34,000 = 3.29", "Break-even = 2.80 (EX-01): only the library is below it"], principle: "Track each project's multiplier while it runs, not only at year-end.", verify: REV, hist: H5 },
  { id: "cs-fs-10", type: "mc", diff: 2, lvl: 2, obj: "pcm-1.1", ex: ["EX-02"], fmt: "Case study",
    q: "What was the principals' utilization rate last year?",
    opts: ["33%", "64%", "66%", "50%"], ans: 0,
    why: ["Correct. 1,320 billable ÷ 4,000 hours paid = 33%.", "64% is the firm-wide rate (17,920 ÷ 28,000).", "This divides 1,320 by 2,000, one principal's hours, though there are two principals.", "Not supported by the exhibit."],
    explain: "Utilization = billable hours ÷ hours paid. Principals usually run lower because of business development and management.",
    steps: ["Principals' billable hours (EX-02): 1,320", "Principals' hours paid: 2 × 2,000 = 4,000", "1,320 ÷ 4,000 = <b>33%</b>"], principle: "Utilization differs by role; firm-wide figures hide that.", verify: REV, hist: H5 }
);
c.questions.forEach(q => { if (!q.ref && q.ex) q.ref = "Case exhibits " + q.ex.join(", ") + " (all figures come from the case)";
  if (!q.verify) q.verify = REV; if (!q.lvl) q.lvl = q.type === "calc" ? 2 : q.diff >= 3 ? 3 : 2; });
ARE.QLEVEL = ARE.QLEVEL || {};
c.questions.forEach(q => { ARE.QLEVEL[q.id] = q.lvl === 1 ? "recall" : q.lvl === 2 ? (q.id === "cs-fs-9" ? "analyze" : "apply") : "judge"; });
ARE.QLEVEL["cs-fs-9"] = "analyze";
})();
