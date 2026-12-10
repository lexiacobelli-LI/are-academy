/* ============================================================
   PcM curriculum batch 2 (2026-12-09): pcm-firm expansion for objectives 1.1, 1.2, 2.3, 4.2.
   New teaching sections, a pipeline diagram, a pipeline calculator, two structured worked
   examples, and three questions. Lesson and question IDs unchanged; new IDs only.
   ============================================================ */
(function () {
const l = (ARE.LESSONS || []).find(x => x.id === "pcm-firm"); if (!l) return;
const D = ARE.IXDATA = ARE.IXDATA || {};
const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
const WX = (o) => `<div class="wx"><div class="wx-h"><span class="eyebrow">Worked example</span><b>${o.title}</b></div>
<dl class="wx-g"><dt>Problem</dt><dd>${o.problem}</dd><dt>Given</dt><dd>${o.given}</dd><dt>Required</dt><dd>${o.required}</dd><dt>Assumptions</dt><dd>${o.assume}</dd><dt>Method</dt><dd>${o.method}</dd></dl>
<ol class="wx-steps">${o.steps.map(s => `<li>${s}</li>`).join("")}</ol>
<dl class="wx-g"><dt>Result</dt><dd>${o.result}</dd><dt>What it means</dt><dd>${o.interpret}</dd><dt>Common errors</dt><dd>${o.errors}</dd><dt>In practice</dt><dd>${o.practice}</dd></dl></div>`;

/* pipeline diagram: leads → proposals → wins → backlog → revenue (example figures) */
const pipeSvg = `<svg viewBox="0 0 640 200" role="img" aria-label="Pipeline: 4.2 proposals a month at a 20 percent win rate gives 0.83 wins a month at an average fee of 300 thousand, adding 250 thousand of fee a month to a backlog of 1.8 million, which is worked off at 250 thousand of net operating revenue a month, about 7.2 months."><g class="dg-text" font-size="12">
<polygon points="20,40 170,55 170,145 20,160" class="dg-soft" stroke="currentColor" stroke-width="0.8"/><text x="95" y="96" text-anchor="middle" font-weight="700">Proposals</text><text x="95" y="114" text-anchor="middle" font-size="11">4.2 a month</text>
<polygon points="170,62 280,76 280,124 170,138" class="dg-accent2" stroke="currentColor" stroke-width="0.8"/><text x="225" y="96" text-anchor="middle" font-weight="700">Wins</text><text x="225" y="114" text-anchor="middle" font-size="11">20% → 0.83</text>
<rect x="300" y="70" width="160" height="60" class="dg-accent" stroke="currentColor" stroke-width="0.8"/><text x="380" y="96" text-anchor="middle" font-weight="700">Backlog</text><text x="380" y="114" text-anchor="middle" font-size="11">$1.8M ≈ 7.2 months</text>
<path d="M280 100 H300 M460 100 H500" class="dg-leader" fill="none" marker-end=""/><text x="290" y="60" text-anchor="middle" font-size="11">+$250k fee/month</text>
<rect x="500" y="80" width="120" height="40" class="dg-soft" stroke="currentColor" stroke-width="0.8"/><text x="560" y="104" text-anchor="middle" font-size="11">NOR $250k/month</text>
<text x="20" y="190" font-size="11">Average fee $300,000. To hold backlog steady, new fees must replace what the firm earns each month.</text></g></svg>`;

ARE.IXCALC.pipeline = {
  inputs: [
    { k: "nor", t: "Monthly NOR to sustain ($)", min: 20000, max: 1000000, step: 10000, v: 250000, show: (x) => money(x) },
    { k: "fee", t: "Average fee per project won ($)", min: 10000, max: 2000000, step: 10000, v: 300000, show: (x) => money(x) },
    { k: "w", t: "Win rate (%)", min: 5, max: 80, step: 1, v: 20, show: (x) => x + "%" },
    { k: "bl", t: "Current backlog ($)", min: 0, max: 10000000, step: 50000, v: 1800000, show: (x) => money(x) }
  ],
  compute: (v) => { const wins = v.nor / v.fee, props = wins / (v.w / 100), months = v.bl / v.nor; return { wins, props, months }; },
  render: (r, v, fmt) => `<table class="tbl cx-tbl"><tbody><tr><th scope="row">Backlog</th><td class="mono">${fmt(r.months, 1)} months of work</td></tr><tr><th scope="row">Projects to win each month</th><td class="mono">${fmt(r.wins, 2)}</td></tr><tr><th scope="row">Proposals needed each month</th><td class="mono"><b>${fmt(r.props, 1)}</b></td></tr></tbody></table>
<p class="cx-verdict">${r.months < 3 ? "Less than three months of backlog leaves little time to replace work; pursuit effort has to rise now." : "Backlog gives time, but it only stays level if new fees replace the NOR earned each month."} Raising the win rate (better go/no-go choices, stronger proposals) reduces the proposals needed as much as chasing more work.</p><p class="muted" style="font-size:var(--t-xs)">A steady-state teaching model: it assumes fees are earned evenly and every won fee becomes backlog.</p>`
};
D["pf-pipe"] = { calc: "pipeline", eyebrow: "Interactive · business development", title: "How many proposals keep the firm busy?", intro: "Starts with the worked example below. Change the win rate and the average fee to see how much pursuit effort a revenue target implies." };

l.body += `
<h3 id="pfirm-reg">The firm as a regulated workplace</h3>
<p>Running a practice means obeying two sets of rules at once: the rules for architecture (licensing) and the rules for any employer. On the licensing side, many jurisdictions require the <b>firm</b> itself to register or hold a certificate of authorization, restrict who may use the title "architect", and set ownership or responsible-charge requirements. Licensees also carry continuing-education duties that vary by jurisdiction. On the employer side, federal laws set floors (wages and overtime, discrimination, leave, safety) and states often add stricter rules, such as higher minimum wages or paid leave. Where federal and state law differ, the firm follows the one more protective of the employee.</p>
<p>Workplace safety reaches beyond the office. Staff who visit construction sites are still the firm's employees: the firm should train them and provide protective equipment for site visits. That duty is separate from the contractor's responsibility for safety on the site under the owner–contractor agreement (A201–2017, Article 10). An architect who starts directing site safety can take on the contractor's role and its liability.</p>
${WX({ title: "Overtime owed to a non-exempt salaried designer", problem: "A designer is paid a salary that the firm intended to cover a 40-hour week. During a six-week deadline push the designer worked 52 hours each week. Review shows the role does not meet the duties test for exemption. What does the firm owe?",
  given: "Salary $54,080 a year. 52 hours a week for 6 weeks.", required: "Overtime pay owed for the six weeks.",
  assume: "The salary covers 40 hours a week (no agreement that it covers all hours worked). Federal overtime at 1.5 × the regular rate; state law not stricter.", method: "Regular rate = weekly salary ÷ 40. Overtime hours × 1.5 × regular rate.",
  steps: ["Weekly salary = $54,080 ÷ 52 = $1,040.", "Regular rate = $1,040 ÷ 40 = <b>$26.00/h</b>.", "Overtime hours = (52 − 40) × 6 = <b>72 h</b>.", "Overtime pay = 72 × 1.5 × $26.00 = <b>$2,808</b>."],
  result: "$2,808 in overtime pay for the six weeks, plus correct classification going forward.", interpret: "The firm's handbook rule (\"salaried staff do not get overtime\") did not decide the question; the duties and salary-level tests did.",
  errors: "Paying only the 0.5 × premium ($936) when the salary was meant to cover 40 hours; treating the job title or salary basis as the test; offering time off later instead of pay.",
  practice: "Review classifications when hiring and when roles change, record hours for non-exempt staff, and budget overtime in work plans. The cost of unpaid overtime is usually back pay plus penalties." })}
<h3 id="pfirm-strategy">From strategy to numbers</h3>
<p>A strategic plan is only useful if it changes decisions: which markets to pursue, which to leave, how many people to hire, when to start ownership transition. The link between strategy and the next quarter is the <b>pipeline</b>. Backlog is contracted work not yet done; each month the firm works some of it off and has to win new fees to replace it. Two levers decide how much pursuit that takes: the average size of a project and the win rate. A firm that chases every request for proposal usually lowers its win rate and spends more on marketing for the same revenue; a disciplined go/no-go process raises it.</p>
<figure class="figure lfig" id="pfirm-fig">${pipeSvg}<figcaption>A steady pipeline. New fees each month must at least equal the NOR the firm earns, or backlog shrinks.</figcaption></figure>
<div class="ix" data-ix="calc" data-key="pf-pipe"></div>
${WX({ title: "Is the marketing plan big enough?", problem: "A firm wants to hold revenue steady. How many proposals a month does that take, and how long would current work last if it won nothing?",
  given: "NOR $250,000 a month. Backlog $1,800,000. Average fee $300,000. Win rate 20%.", required: "Backlog in months, and proposals needed per month to replace work.",
  assume: "Fees are earned evenly; a won fee becomes backlog; win rate and average fee stay as they are.", method: "Backlog months = backlog ÷ monthly NOR. Wins needed = monthly NOR ÷ average fee. Proposals = wins ÷ win rate.",
  steps: ["Backlog = $1,800,000 ÷ $250,000 = <b>7.2 months</b>.", "Wins needed = $250,000 ÷ $300,000 = <b>0.83 projects a month</b>.", "Proposals needed = 0.83 ÷ 0.20 = <b>4.2 proposals a month</b>."],
  result: "7.2 months of backlog; about four proposals a month to stay level.", interpret: "If the firm can only produce two good proposals a month, the plan fails unless the win rate rises or the target market has larger projects.",
  errors: "Measuring backlog against gross revenue (inflates it with consultant pass-throughs); counting proposals instead of wins; assuming a high backlog means no marketing is needed.",
  practice: "Strategic plans set markets and targets; marketing plans name clients and activities; the business plan turns both into budgets and staffing. Review the pipeline monthly alongside utilization." })}
<h3 id="pfirm-types">How the process changes with the project type</h3>
<p>Firms often describe their process as if it were the same for every project. It is not. The owner, the regulator and the risks change the consultants needed, the documents produced and where time goes. Recognizing those differences early is part of deciding whether to pursue the work and how to staff and price it.</p>
<table class="tbl"><thead><tr><th>Project type</th><th>What changes in the process</th><th>Typical additions</th></tr></thead><tbody>
<tr><td>Renovation of an existing building</td><td>Investigation comes first; documents describe what to keep, remove and add; more unknowns during construction</td><td>Existing-conditions survey, hazardous materials survey, a larger contingency, more construction-phase time</td></tr>
<tr><td>Health care</td><td>Detailed functional programming with users; specialized code and licensing reviews; infection control during construction in occupied facilities</td><td>Medical planner and equipment consultant, more MEP coordination, phased construction documents</td></tr>
<tr><td>Public or institutional client</td><td>Selection by qualifications; formal approvals and board schedules; public bidding rules shape the documents</td><td>More presentations and approvals, strict specification rules on proprietary products, longer schedules</td></tr>
<tr><td>Design-build (architect on the builder's team)</td><td>The architect's client is the design-builder; documents are developed with pricing and may be issued in packages</td><td>Early cost and constructability input, faster decisions, a different contract and insurance position</td></tr>
<tr><td>Historic preservation</td><td>Treatment standards and review bodies govern what may change; documentation of existing fabric is part of the service</td><td>Preservation consultant, conditions assessment, review by the historic authority</td></tr>
</tbody></table>
<p>The pattern behind the table: before committing to a project type, ask who approves the work, what is unknown at the start, which consultants are needed, and how the documents will be used to price and build. Each answer changes the work plan and the fee.</p>`;
l.mistakes = (l.mistakes || []).concat(["Assuming federal employment law is the whole story; state law often sets higher standards.", "Treating site safety on a construction project as the architect's responsibility because staff visit the site.", "Pricing an unfamiliar project type with the work plan of a familiar one."]);
l.minutes = Math.max(l.minutes || 0, 40);

const REV = { s: "internal", by: "Claude (AI), PcM batch 2 technical review", d: "2026-12-09", note: "Reasoned review against the lesson; arithmetic recomputed; no primary source inspected" };
const H1 = [{ d: "2026-12-09", n: "Written in PcM curriculum batch 2" }];
const Q = (o) => ARE.Q.push(Object.assign({ div: "pcm", type: "mc", verify: REV, hist: H1, lesson: "pcm-firm" }, o));
Q({ id: "q-pcm-b105", ref: "The Architect's Handbook of Professional Practice, 15th ed. (see lesson references; reference identified, not inspected for this item)", obj: "pcm-1.1", diff: 2, lvl: 2, fmt: "Calculation",
  q: "A project needs 3,600 staff hours of construction documents over 12 weeks. Each team member works 40 hours a week and, after internal meetings and other projects, can give 85% of that time to this project. How many team members should the project manager assign?",
  opts: ["9", "8", "7.5", "11"], ans: 0,
  why: ["Correct. Weekly need = 3,600 ÷ 12 = 300 h. Available per person = 40 × 0.85 = 34 h. 300 ÷ 34 = 8.8, so 9 people.", "Rounding 8.8 down leaves the plan about 28 hours a week short.", "This uses a full 40 hours a week per person (300 ÷ 40) and ignores time spent elsewhere.", "This applies 85% twice or rounds up without cause."],
  explain: "Plan staffing from the hours people can actually give the project, then round up: a fraction of a person is still a person assigned.", steps: ["300 h per week needed", "34 h per person per week available", "300 ÷ 34 = 8.8 → 9"], principle: "Staff from available hours, not paid hours." });
Q({ id: "q-pcm-b106", ref: "The Architect's Handbook of Professional Practice, 15th ed. (see lesson references; reference identified, not inspected for this item)", obj: "pcm-2.3", diff: 3, lvl: 3, fmt: "Scenario",
  q: "A firm earns about $250,000 of NOR a month, has 3 months of backlog and wins 15% of the proposals it submits, averaging $300,000 per project. The principals propose answering every request for proposal they receive. Which strategy best addresses the backlog problem?",
  opts: ["Apply a go/no-go review to focus on markets where the firm wins more often, and raise proposal quality, while temporarily increasing pursuit in those markets", "Answer every request for proposal the firm receives, since a larger number of proposals must produce proportionally more wins", "Cut the proposed fee on every pursuit by 15% so the firm becomes the lowest-priced option and its win rate rises", "Pause marketing until the current backlog is finished, so that billable staff are not pulled away and utilization stays high"],
  ans: 0,
  why: ["Correct. At a 15% win rate the firm needs about 5.6 proposals a month (0.83 wins ÷ 0.15) to stay level, and backlog is short. Raising the win rate in target markets reduces the effort needed, while extra pursuit there rebuilds backlog.", "Indiscriminate pursuit usually lowers the win rate and raises marketing cost; it treats a quality problem as a volume problem.", "Lower fees may win some work but push net multipliers toward break-even; they do not fix fit or proposal quality.", "With 3 months of backlog, stopping marketing guarantees a gap in work."],
  explain: "Pipeline arithmetic shows two levers: proposals and win rate. A strategy that raises the win rate in chosen markets is better than more of the same pursuit.", steps: ["Wins needed = 250,000 ÷ 300,000 = 0.83/month", "Proposals at 15% = 0.83 ÷ 0.15 = 5.6/month"], principle: "Strategy should raise the win rate, not just the proposal count." });
Q({ id: "q-pcm-b107", ref: "The Architect's Handbook of Professional Practice, 15th ed. (see lesson references; reference identified, not inspected for this item)", obj: "pcm-4.2", diff: 2, lvl: 2, fmt: "Scenario",
  q: "A firm experienced in new suburban offices is hired to convert a 1920s downtown warehouse into offices. Which change to its usual work plan is most important?",
  opts: ["Add an existing-conditions and hazardous-materials investigation before design, and allow more construction-phase time for unknowns", "Shorten schematic design, because the building's footprint, height and structure are already fixed by the existing shell", "Reuse the firm's standard new-office specification without changes, to save time and keep the documents consistent", "Reduce structural and MEP consultant scope, since the structure and many of the systems already exist in the building"],
  ans: 0,
  why: ["Correct. Renovation work starts with investigation; unknown conditions and possible hazardous materials change the documents, the contingency and the construction-phase effort.", "Existing shells usually need more early study, not less: structure, egress and systems must be evaluated before design.", "New-construction specifications do not address demolition, repair of existing materials or matching existing work.", "Existing structures often need more structural and MEP evaluation, not less."],
  explain: "Processes differ by project type. Recognize what is unknown at the start and adjust the work plan, consultants and fee before committing.", principle: "Renovation starts with investigation." });
ARE.QLEVEL = ARE.QLEVEL || {}; ARE.QLEVEL["q-pcm-b105"] = "apply"; ARE.QLEVEL["q-pcm-b106"] = "judge"; ARE.QLEVEL["q-pcm-b107"] = "apply";
})();
