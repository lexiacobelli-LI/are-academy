/* ============================================================
   PILOT LESSON (Phase 2): Compensation Methods & Project Delivery
   Instructional standard for upgraded lessons:
     · teach from first principles: what, why, how, when, relations, limits, misunderstandings
     · interactive components only where they teach something (ix.js)
     · every claim either general professional knowledge or tied to a named document;
       contract specifics are hedged ("the agreement decides") because terms vary
     · US ARE content kept separate from Canadian practice (labelled, not tested)
   Same lesson id, so progress, notes and bookmarks carry over.
   ============================================================ */
(function () {
const l = ARE.LESSONS.find(x => x.id === "pcm-delivery"); if (!l) return;
const ix = (type, key) => `<div class="ix" data-ix="${type}" data-key="${key}"></div>`;

Object.assign(l, {
  diagram: "", // replaced by the interactive relationship diagram inside the lesson
  minutes: 45, level: "Core", checkMode: "varied", v: 2,
  summary: "How an architect is paid and how a project is delivered are two separate decisions. Together they decide who carries which risk.",
  objectives: [
    "Explain how each compensation method works and who absorbs the cost when the work takes longer than planned.",
    "Calculate a billing rate from salary, benefits and a multiplier, and test a fee against the firm's break-even multiplier.",
    "Describe the contracts, timing and risk allocation of design-bid-build, CM as adviser, CM at risk, design-build and integrated project delivery.",
    "Recommend a compensation method and a delivery method from an owner's stated priorities, and explain what changes for the architect."
  ],
  why: "Most fee losses and many disputes start before any drawing is made, when a firm accepts a fee basis that doesn't fit the scope, or joins a delivery method without understanding whom it works for. Getting these two decisions right protects the firm's profit and its professional judgment.",
  exam: "Items usually describe an owner's priorities (a guaranteed price early, the fastest schedule, one party responsible, an undefined scope, public bidding rules) and ask for the best fit, or describe a contract relationship and ask who is responsible. Calculation items ask for billing rates, multipliers or the effect of extra hours on profit. Learn the trade-offs and the contract relationships, not just the names.",
  body: `
<h3 id="pd-two">Two decisions, not one</h3>
<p>Every commission answers two separate questions:</p>
<ul>
<li><strong>How is the architect paid?</strong> This is the <strong>compensation method</strong> in the owner–architect agreement: a fixed fee, a percentage, hourly rates and so on.</li>
<li><strong>How is the project delivered?</strong> This is the <strong>delivery method</strong>: who contracts with whom, when the builder joins, and who guarantees the construction price.</li>
</ul>
<p>They are independent. A design-bid-build project can be paid as a stipulated sum or hourly; so can a CM at risk project. What links them is <strong>risk</strong>: each choice decides who pays when something takes longer, costs more or turns out to be wrong. Read every option in this lesson by asking <em>who absorbs the surprise?</em></p>

<h3 id="pd-comp">How the architect is paid</h3>
<p>Each method below answers the same question in a different way: if the work takes more hours than planned, who pays for them?</p>
<h4>Stipulated sum (lump sum)</h4>
<p><strong>What:</strong> a fixed fee for a defined scope of services. <strong>How it works:</strong> the firm estimates its hours, prices them, and commits to the total. Hours saved become extra profit; extra hours come out of profit. <strong>When it fits:</strong> the scope and program are clear, the building type is familiar, and the schedule is realistic. <strong>Protect it with:</strong> a precise scope, stated assumptions and exclusions, and an additional-services clause, so that work outside the scope is paid separately once the owner authorizes it in writing.</p>
<h4>Percentage of construction cost</h4>
<p><strong>What:</strong> the fee is a percentage of the construction cost. <strong>How it works:</strong> the fee grows and shrinks with the cost of the building, roughly in proportion to its size and complexity. The agreement should define which cost is used at each stage, usually an estimate during design and the contract price or final cost later, and what it excludes (the architect's own fee, land and financing are normally excluded). <strong>When it fits:</strong> conventional building types where fee and effort scale with cost. <strong>Watch for:</strong> owners may see an incentive for the architect to raise costs, and value engineering that cuts cost also cuts the fee even though it creates more work.</p>
<h4>Hourly (time-based)</h4>
<p><strong>What:</strong> the owner pays for hours actually worked at agreed billing rates, often with a <strong>not-to-exceed</strong> (cap). <strong>How it works:</strong> extra hours are billed, so the owner carries the risk of the scope growing. With a cap, that risk moves back to the architect once the cap is reached, unless the owner authorizes more. <strong>When it fits:</strong> scope that can't yet be defined: feasibility studies, programming, existing buildings with unknown conditions, expert services. <strong>Protect it with:</strong> regular reports of hours against the estimate, and written notice to the owner well before the cap is reached.</p>
<h4>Multiple of direct personnel expense (DPE)</h4>
<p><strong>What:</strong> an hourly method where each person's rate is their <strong>direct personnel expense</strong> (salary plus mandatory and customary benefits such as payroll taxes, insurance, paid leave and retirement) multiplied by a factor. A related method multiplies <strong>direct salary</strong> alone, using a larger multiplier because benefits are then counted in overhead. <strong>How it works:</strong> the multiplier must cover overhead and profit, so it only works if it is set above the firm's break-even point.</p>
<h4>Unit cost</h4>
<p><strong>What:</strong> a fee per unit: per square foot, per apartment, per hotel room, per site. <strong>When it fits:</strong> repetitive work such as prototypes rolled out to many sites, or multi-unit housing with standard units. <strong>Watch for:</strong> site-specific work (unusual soils, zoning variances, extra code review) that a per-unit price never assumed; define it as an additional service.</p>
${ix("calc", "pd-fee")}
<p><strong>Reimbursable expenses</strong> (printing, travel, permit fees paid for the owner) are billed separately, at cost or with the markup the agreement states. <strong>Additional services</strong> are anything outside the agreed scope; the architect should notify the owner and get written authorization before performing them, or the work may go unpaid.</p>

<h3 id="pd-rate">From salary to a billing rate</h3>
<p>Every time-based fee rests on one chain of arithmetic: salary → personnel cost → billing rate. A rate that looks generous can still lose money if the multiplier sits below the firm's <strong>break-even multiplier</strong> (1 + overhead rate, measured on the same salary base).</p>
${ix("steps", "pd-dpe")}

<h3 id="pd-delivery">How the project is delivered</h3>
<p>Every delivery method gives a different answer to three questions:</p>
<ol>
<li><strong>Contracts:</strong> who has an agreement with whom? Duties and payment follow the contract lines.</li>
<li><strong>Timing:</strong> when does the builder's knowledge of cost, sequence and constructability enter the design?</li>
<li><strong>Price risk:</strong> who guarantees the construction price, and from when?</li>
</ol>
<p>Use the diagram to compare the five common methods. Turn on the risk layers to see who carries the construction price and who answers to the owner for the design.</p>
${ix("relations", "pd-rel")}
<h4>Design-bid-build</h4>
<p>The design is completed, bids are taken, and a separate contractor builds. The owner holds two contracts: one with the architect and one with the contractor. The architect and contractor have <em>no contract with each other</em>; during construction the architect administers the owner–contractor contract, typically as the owner's representative under the general conditions (AIA A201). <strong>Price</strong> is fixed when the contract is signed, but only for the work shown: the owner pays for changes and, because the owner supplied the documents, generally carries the risk of gaps and errors as between owner and contractor. It may then look to the architect if the cause was a failure to meet the standard of care. <strong>Strengths:</strong> complete documents, a competitive price, clear roles. <strong>Limits:</strong> the longest sequence, no builder input during design, and a price that is unknown until bid day.</p>
<h4>Construction manager as adviser (agency CM)</h4>
<p>The owner hires a construction manager as a consultant, paid a fee for advice on cost, schedule, constructability, bid packaging and coordination. The CM adviser <em>does not build and does not hold the construction contracts</em>; the owner contracts directly with one contractor or with several prime contractors. <strong>Price risk stays with the owner</strong>, who receives estimates but no guaranteed price. <strong>Fits</strong> owners who want professional construction advice but must, or prefer to, award and hold the construction contracts themselves, for example public owners bound by competitive tendering. AIA publishes a coordinated "CM as Adviser" family (A132, B132, C132).</p>
<h4>Construction manager at risk (CM as constructor)</h4>
<p>The CM joins during design to provide preconstruction services (estimates, constructability reviews, phasing, early bid packages). When the documents are developed enough to price, it commits to a <strong>guaranteed maximum price (GMP)</strong> and becomes the builder, holding the trade contracts. The owner–CM contract is typically the cost of the work plus a fee, capped by the GMP (AIA A133). The architect still contracts with the owner (AIA B133). <strong>Price risk:</strong> costs above the GMP for the work it covers are the CM's, adjusted for owner changes; how savings below it are shared depends on the agreement. <strong>Watch for:</strong> a GMP set on incomplete documents carries contingencies, assumptions and exclusions. The architect should review those against the documents so that scope gaps surface before the GMP is accepted, not during construction.</p>
<h4>Design-build</h4>
<p>One entity, the design-builder, contracts with the owner for both design and construction (AIA A141), giving the owner a <strong>single point of responsibility</strong>. The architect usually works for the design-builder (AIA B143), so the architect's duties, communications and payment run through the design-builder, not the owner. Because the owner loses an independent design adviser, many owners hire their own <strong>criteria (bridging) architect</strong> to set performance requirements and review the design-builder's work. <strong>Fits</strong> owners who value speed and one responsible party over control of design details.</p>
<h4>Integrated project delivery (IPD)</h4>
<p>The owner, architect and contractor (and sometimes key consultants and trades) sign a <strong>single multi-party agreement</strong>, for example AIA C191, or form a single-purpose entity. Decisions are made jointly, and part of each party's profit is tied to shared project outcomes through a risk and reward pool. The agreement may limit claims between the parties. <strong>Fits</strong> complex projects with experienced, collaborative teams and an owner willing to take an active role. Terms vary widely, so the agreement, not the label, decides each party's risk.</p>
<p><strong>Fast-track</strong> is not a delivery method. It is a scheduling technique: early packages (site work, foundations, structure) are released for construction before later documents are finished. It is easiest under CM at risk and design-build, where the builder is already on board.</p>

<h3 id="pd-price">How the builder is paid</h3>
<p>The owner–contractor agreement has its own pricing basis, and it interacts with the delivery method:</p>
<ul>
<li><strong>Stipulated sum:</strong> a fixed price for the work shown. Typical of design-bid-build (AIA A101).</li>
<li><strong>Cost of the work plus a fee</strong>, with or without a GMP: the owner reimburses actual costs and pays a fee; with a GMP, the total is capped. Typical of CM at risk (AIA A133 with a GMP).</li>
<li><strong>Unit prices:</strong> a price per measured quantity (per cubic yard of rock removed, per linear foot of pipe), used where quantities can't be known in advance.</li>
</ul>
<p>Cost-plus arrangements give the owner open books and the ability to start before design is complete, in exchange for less price certainty until the GMP is set.</p>

<h3 id="pd-risk">Who carries which risk</h3>
<p>This table brings the explanations above together. It reinforces them; it doesn't replace them.</p>
<div class="scroll"><table class="tbl stack-sm"><thead><tr><th>Method</th><th>Construction contracts held by</th><th>Price known</th><th>Builder input during design</th><th>Design responsibility to the owner</th><th>Owner's effort</th></tr></thead><tbody>
<tr><td data-label="Method"><b>Design-bid-build</b></td><td data-label="Contracts held by">Owner (one contractor)</td><td data-label="Price known">At bid, for the work shown</td><td data-label="Builder input">None</td><td data-label="Design responsibility">Architect</td><td data-label="Owner's effort">Moderate</td></tr>
<tr><td data-label="Method"><b>CM as adviser</b></td><td data-label="Contracts held by">Owner (one or several primes)</td><td data-label="Price known">As each contract is awarded; no guarantee</td><td data-label="Builder input">Yes, as advice</td><td data-label="Design responsibility">Architect</td><td data-label="Owner's effort">High</td></tr>
<tr><td data-label="Method"><b>CM at risk</b></td><td data-label="Contracts held by">Construction manager</td><td data-label="Price known">When the GMP is set, during design</td><td data-label="Builder input">Yes, from the builder</td><td data-label="Design responsibility">Architect</td><td data-label="Owner's effort">Moderate</td></tr>
<tr><td data-label="Method"><b>Design-build</b></td><td data-label="Contracts held by">Design-builder</td><td data-label="Price known">When the design-build price is agreed</td><td data-label="Builder input">Built in</td><td data-label="Design responsibility">Design-builder</td><td data-label="Owner's effort">Lower, but needs clear criteria</td></tr>
<tr><td data-label="Method"><b>IPD</b></td><td data-label="Contracts held by">Contractor, within the multi-party agreement</td><td data-label="Price known">Target cost set jointly</td><td data-label="Builder input">Built in</td><td data-label="Design responsibility">Architect, with shared decisions</td><td data-label="Owner's effort">High, as an active team member</td></tr>
</tbody></table></div>

<h3 id="pd-choose">Choosing: reading the owner's priorities</h3>
<p>Exam items and real clients describe priorities, not methods. Translate them:</p>
<ul>
<li><em>"Lowest competitive price on complete documents", or a public low-bid requirement</em> → design-bid-build.</li>
<li><em>"Builder advice during design, but we award and hold the construction contracts"</em> → CM as adviser.</li>
<li><em>"Builder input during design <u>and</u> a guaranteed price before construction, while keeping our own architect"</em> → CM at risk.</li>
<li><em>"One contract, one party responsible, speed"</em> → design-build.</li>
<li><em>"Shared goals and shared risk among an experienced team"</em> → IPD.</li>
<li><em>"We don't know the scope yet"</em> → hourly with a cap for the study or programming, then a fixed fee once the scope is defined.</li>
</ul>
<p>Test yourself on four situations. Each choice explains why it is right or wrong.</p>
${ix("decision", "pd-dx1")}
${ix("decision", "pd-dx2")}
${ix("decision", "pd-dx3")}
${ix("decision", "pd-dx4")}

<h3 id="pd-limits">Limits, exceptions and Canadian practice</h3>
<ul>
<li><strong>The agreement decides.</strong> Names like "CM at risk" or "IPD" describe typical arrangements; actual risk follows the signed contract (what the GMP covers, how savings are shared, which cost the percentage fee uses). On the exam, use the standard AIA arrangement unless the item says otherwise.</li>
<li><strong>Public owners</strong> are often bound by procurement law (for example, competitive bidding, or qualifications-based selection of the architect), which can rule out some delivery methods. The rules vary by jurisdiction and owner.</li>
<li><strong>Insurance follows roles.</strong> Professional liability insurance is written around professional services; taking on construction or guarantee obligations (for example, as part of a design-build entity) needs review with the firm's insurer and counsel.</li>
</ul>
<div class="panel canada-note"><span class="eyebrow">Canadian practice · not on the ARE</span><p>The same delivery methods are used in Canada with different standard documents: the Canadian Construction Documents Committee (CCDC) publishes owner–contractor forms such as CCDC 2 (stipulated price) and CCDC 3 (cost plus), construction-management forms (CCDC 5A for services, 5B for services and construction), and design-build forms (CCDC 14, with CCDC 15 for the design-builder's consultant). Architects' client agreements are published by the RAIC and the provincial associations, such as the OAA in Ontario. Answer ARE items from US practice and the AIA documents.</p></div>`
});

/* old supplementary section is now part of the lesson itself */
if (ARE.DEEP && ARE.DEEP["pcm-delivery"]) {
  ARE.DEEP["pcm-delivery"].sections = [];
  ARE.DEEP["pcm-delivery"].tips = [
    "Builder input during design alone doesn't decide it: if the builder also holds the trade contracts and guarantees a price, it is <b>CM at risk</b>; if it only advises and the owner holds the contracts, it is <b>CM as adviser</b>.",
    "\"Single point of responsibility\" signals <b>design-build</b>; the architect then usually works for the design-builder (AIA B143), not the owner.",
    "Fast-track overlaps design and construction. It is a scheduling technique used within a delivery method, not a method itself.",
    "In a compensation item, ask who pays for extra hours: the firm (stipulated sum, or hourly once the cap is reached) or the owner (hourly)."
  ];
}
ARE.TAKEAWAYS = ARE.TAKEAWAYS || {};
ARE.TAKEAWAYS["pcm-delivery"] = [
  "Compensation (how the architect is paid) and delivery (who contracts with whom) are separate decisions; both allocate risk.",
  "Stipulated sum: the firm keeps savings and absorbs overruns. Hourly: the owner pays for extra hours, up to any cap.",
  "Billing rate = DPE × multiplier; the multiplier must exceed the break-even multiplier (1 + overhead rate) to make a profit.",
  "CM as adviser advises; the owner holds the contracts and the price risk. CM at risk holds the trade contracts and gives a GMP.",
  "Design-build gives one responsible party; the architect usually works for the design-builder.",
  "Undefined scope → hourly with a cap first, then a fixed fee once the scope is defined."
];

l.formulas = [
  { name: "Direct personnel expense (DPE)", f: "DPE = direct salary × (1 + benefits rate)", note: "Benefits = mandatory and customary benefits: payroll taxes, insurance, paid leave, retirement." },
  { name: "Billing rate", f: "Billing rate = DPE × DPE multiplier = direct salary × direct-salary multiplier" },
  { name: "Equivalent multipliers", f: "Direct-salary multiplier = DPE multiplier × (1 + benefits rate)" },
  { name: "Break-even multiplier", f: "Break-even = 1 + overhead rate (on the same salary base)", note: "Below it, every billed hour loses money before any profit." },
  { name: "Percentage fee", f: "Fee = construction cost × fee percentage", note: "The agreement defines which cost applies at each stage." }
];

l.example = { title: "Applying it: a school board on a deadline", html: `<p><b>Situation.</b> A school board must open a new wing for the September term. It wants a guaranteed price before construction starts and a builder's advice on phasing around the occupied school. It has its own architect, whom it trusts, and its policy allows a construction manager to be selected on qualifications.</p>
<ol>
<li><b>List the priorities:</b> fixed opening date, price certainty before construction, builder input during design, keep the direct architect relationship.</li>
<li><b>Eliminate.</b> Design-bid-build gives no builder input and a price only at bid day, too late for the schedule. Design-build would put the architect under the design-builder and cut the board's direct relationship. CM as adviser gives advice but no guaranteed price.</li>
<li><b>Choose.</b> <b>CM at risk</b>: the CM joins during design, prices and phases the work, commits to a GMP once documents allow, and can release early packages (fast-track) to protect the opening date.</li>
<li><b>What changes for the architect.</b> Use the owner–architect agreement written for this method (AIA B133). Plan document packages around the release sequence, define redesign caused by later owner changes as an additional service, and review the CM's GMP assumptions and exclusions against the documents before the board accepts the GMP.</li>
</ol>` };

l.mistakes = [
  "Calling fast-track a delivery method. It is a scheduling technique used within several methods.",
  "Treating any builder involvement during design as CM at risk. If the CM only advises and the owner holds the construction contracts, it is CM as adviser.",
  "Assuming the architect manages the trade contractors under CM at risk. The CM holds those contracts.",
  "Agreeing to a stipulated sum for a study of an existing building with unknown conditions. Use hourly with a cap until the scope is known.",
  "Setting a billing multiplier without checking it against the firm's break-even multiplier.",
  "Taking direction from the owner on a design-build project where the architect's client is the design-builder. Changes go through the design-builder."
];

l.scenario = { prompt: "A developer client has a fixed land-closing date and wants one contract and one party responsible for both design and construction. Which delivery method fits, and what changes for you?",
  answer: "Design-build. You will usually contract with the design-builder rather than the owner (AIA B143), so your duties, communications and payment run through the design-builder. Confirm your agreement covers standard of care, payment terms and ownership of the instruments of service, and that the owner's performance criteria are clear." };

l.quick = [
  { q: "Under CM as adviser, who holds the construction contracts?", opts: ["The construction manager", "The owner", "The architect", "The design-builder"], a: 1, why: "The CM adviser is a consultant: it advises on cost, schedule and constructability but builds nothing and holds no construction contracts. The owner contracts directly with the contractor or prime contractors and keeps the price risk." },
  { q: "Salary $40/h, benefits 30%, multiplier on DPE 2.5. What is the billing rate?", opts: ["$100/h", "$130/h", "$104/h", "$156/h"], a: 1, why: "DPE = 40 × 1.30 = $52/h; billing rate = 52 × 2.5 = $130/h. $100 forgets the benefits; $104 doubles DPE; $156 uses a multiplier of 3.0." },
  { q: "A stipulated-sum fee was priced at an effective multiplier of 3.0 with an overhead rate of 1.6. Hours run 20% over plan. What happens to profit?", opts: ["Profit stays about 13% of the fee", "It breaks even exactly", "A loss of about 4% of the fee", "Profit rises, since more work was done"], a: 2, why: "Planned direct labor = fee ÷ 3.0, so actual labor = 1.2 × fee ÷ 3.0 = 0.40 × fee. Cost = 0.40 × 2.6 = 1.04 × fee, a loss of about 4%. On plan, profit would have been 1 − 2.6 ÷ 3.0 ≈ 13%." }
];

l.refs = [
  { t: "AIA, The Architect's Handbook of Professional Practice, 15th ed. — chapters on project delivery and on compensation", a: "Purchase" },
  { t: "AIA Contract Documents: document synopses for B101, A101, A201, A132/B132/C132 (CM as Adviser), A133/B133 (CM as Constructor), A141/B143 (design-build), C191 (multi-party IPD), C401, A401", a: "Free (aiacontracts.com)" },
  { t: "NCARB, ARE 5.0 Guidelines — Practice Management, Section 3: Practice-Wide Delivery of Services (objectives 3.1–3.3)", a: "Free (ncarb.org)" }
];

/* section titles, for "review this section" links from questions */
ARE.LSEC = ARE.LSEC || {};
ARE.LSEC["pcm-delivery"] = { "pd-two": "Two decisions, not one", "pd-comp": "How the architect is paid", "pd-rate": "From salary to a billing rate", "pd-delivery": "How the project is delivered", "pd-price": "How the builder is paid", "pd-risk": "Who carries which risk", "pd-choose": "Choosing: reading the owner's priorities", "pd-limits": "Limits, exceptions and Canadian practice" };

/* ---------- interactive content ---------- */
const D = ARE.IXDATA = ARE.IXDATA || {};
D["pd-fee"] = { calc: "feeprofit", eyebrow: "Interactive · compensation risk", title: "Same project, three ways to be paid",
  intro: "Set a work plan and a firm's costs, then change <b>Actual hours vs. plan</b>. Watch who absorbs the difference under each method. The cap on the hourly agreement is set equal to the stipulated sum so the three are comparable." };

D["pd-dpe"] = { eyebrow: "Worked example · step by step", title: "From salary to a billing rate",
  setup: "A project architect earns <b>$41.00/h</b>. Mandatory and customary benefits add <b>32%</b> of salary. The firm prices hourly work at <b>2.6 × DPE</b>. Its overhead rate, measured on direct salary with benefits counted as overhead, is <b>1.6</b>.",
  steps: [
    { t: "Direct personnel expense", html: "DPE = salary × (1 + benefits) = 41.00 × 1.32 = <b>$54.12/h</b>." },
    { t: "Billing rate", html: "Rate = DPE × multiplier = 54.12 × 2.6 = <b>$140.71/h</b>." },
    { t: "The same rate as a multiple of salary", html: "Direct-salary multiplier = 2.6 × 1.32 = <b>3.432</b>, and 41.00 × 3.432 = $140.71/h. Two firms can quote the same rate with different-looking multipliers depending on which base they use, so always compare like with like." },
    { t: "Check against break-even", html: "Break-even multiplier on salary = 1 + 1.6 = <b>2.6</b>. Each billed hour earns 3.432 × salary and costs 2.6 × salary, so profit is (3.432 − 2.6) ÷ 3.432 ≈ <b>24%</b> of the rate. That holds only if the hours are actually billed; under a stipulated sum, extra hours erode it." }
  ],
  result: "$140.71 per hour, about 24% of which is profit at this overhead rate." };

const node = (id, label, x, y, tip, o) => Object.assign({ id, label, x, y, tip }, o || {});
D["pd-rel"] = { eyebrow: "Interactive diagram · contract relationships", title: "Who contracts with whom, and who carries the risk",
  methods: [
    { id: "dbb", label: "Design-bid-build",
      nodes: [node("own", "Owner", 205, 16, "Holds two separate contracts, one with the architect and one with the contractor, and coordinates between them.", { main: 1 }),
        node("arch", "Architect", 20, 130, "Designs the project under the owner–architect agreement. During construction it administers the owner–contractor contract, typically as the owner's representative (AIA A201)."),
        node("gc", "Contractor", 390, 130, "Selected by bid on complete documents. Builds the work shown for the contract sum."),
        node("cons", "Consultants", 20, 244, "Engineers retained by the architect; their work is coordinated by the architect."),
        node("subs", "Subcontractors", 390, 244, "Retained by the contractor. The owner and architect have no contract with them.")],
      edges: [{ a: "own", b: "arch", kind: "contract", label: "B101", tip: "Owner–architect agreement: scope of services, compensation, standard of care." },
        { a: "own", b: "gc", kind: "contract", label: "A101 + A201", tip: "Owner–contractor agreement (stipulated sum) with the general conditions, which define the architect's construction-phase role." },
        { a: "arch", b: "gc", kind: "advice", label: "no contract", tip: "No contract between architect and contractor. They communicate through the owner–contractor contract, which the architect administers: submittals, RFIs, site visits, payment certification." },
        { a: "arch", b: "cons", kind: "contract", label: "C401", tip: "Architect–consultant agreement; the architect remains responsible to the owner for the consultants' work." },
        { a: "gc", b: "subs", kind: "contract", label: "A401", tip: "Contractor–subcontractor agreements." }],
      price: ["gc"], priceWhy: "The contractor's price is fixed for the work shown in the bid documents; the owner pays for changes and, as between owner and contractor, generally for gaps and errors in the documents it supplied.",
      design: ["arch"], designWhy: "The architect owes the owner design services meeting the standard of care.",
      words: "The owner has a contract with the architect and a separate contract with the contractor; the architect and contractor have no contract with each other. The contractor is chosen by bid after the design is complete and guarantees a price for the work shown. The architect answers to the owner for the design and administers the construction contract." },
    { id: "cma", label: "CM as adviser",
      nodes: [node("own", "Owner", 205, 16, "Holds the architect's contract, the CM adviser's contract and every construction contract, so it carries the price risk.", { main: 1 }),
        node("arch", "Architect", 20, 130, "Designs under an owner–architect agreement coordinated with the CM adviser's role (AIA B132)."),
        node("cm", "CM as adviser", 205, 130, "A consultant paid a fee for advice on cost, schedule, constructability, bid packages and coordination. Holds no construction contracts and gives no price guarantee."),
        node("pr", "Prime contractors", 390, 130, "One contractor or several prime (trade) contractors, each contracting directly with the owner (AIA A132).", { sub: "one or several" }),
        node("cons", "Consultants", 20, 244, "Retained by the architect.")],
      edges: [{ a: "own", b: "arch", kind: "contract", label: "B132", tip: "Owner–architect agreement, CM as Adviser edition." },
        { a: "own", b: "cm", kind: "contract", label: "C132", tip: "Owner–construction manager as adviser agreement: professional services, not construction." },
        { a: "own", b: "pr", kind: "contract", label: "A132", tip: "Owner–contractor agreements, CM as Adviser edition. With several primes, the owner signs several construction contracts." },
        { a: "arch", b: "cm", kind: "advice", label: "advice", tip: "The CM adviser reviews the design for cost and constructability and advises the owner; the architect keeps responsibility for the design." },
        { a: "cm", b: "pr", kind: "advice", label: "coordinates", tip: "The CM adviser schedules and coordinates the contractors on the owner's behalf but is not their contracting party." },
        { a: "arch", b: "cons", kind: "contract", label: "C401", tip: "Architect–consultant agreement." }],
      price: ["own"], priceWhy: "The CM adviser gives estimates but no guarantee; the owner holds the construction contracts and carries the cost risk.",
      design: ["arch"], designWhy: "The architect, not the CM adviser, owes the owner the design.",
      words: "The owner hires the architect, a construction manager as adviser, and the contractor or several prime contractors, all under separate contracts. The CM advises on cost, schedule and constructability and coordinates the contractors, but holds no construction contracts and guarantees no price. The owner carries the price risk; the architect answers for the design." },
    { id: "cmar", label: "CM at risk",
      nodes: [node("own", "Owner", 205, 16, "Holds two contracts: with the architect and with the construction manager.", { main: 1 }),
        node("arch", "Architect", 20, 130, "Contracts with the owner (AIA B133) and works alongside the CM during design."),
        node("cm", "CM constructor", 390, 130, "Provides preconstruction services, then sets a GMP and builds, holding the trade contracts.", { sub: "CM at risk" }),
        node("tr", "Trade contractors", 390, 244, "Subcontract to the CM. The owner has no contract with them."),
        node("cons", "Consultants", 20, 244, "Retained by the architect.")],
      edges: [{ a: "own", b: "arch", kind: "contract", label: "B133", tip: "Owner–architect agreement, CM as Constructor edition." },
        { a: "own", b: "cm", kind: "contract", label: "A133 · GMP", tip: "Owner–CM agreement: cost of the work plus a fee, with a guaranteed maximum price set once the documents allow." },
        { a: "arch", b: "cm", kind: "advice", label: "preconstruction", tip: "No contract between them. The CM gives estimates, constructability and phasing input during design; the architect evaluates it and keeps design responsibility." },
        { a: "cm", b: "tr", kind: "contract", label: "subcontracts", tip: "The CM holds the trade contracts, which is what makes it 'at risk'." },
        { a: "arch", b: "cons", kind: "contract", label: "C401", tip: "Architect–consultant agreement." }],
      price: ["cm"], priceWhy: "Costs above the GMP for the work it covers are the CM's, adjusted for owner changes; how savings below it are shared depends on the agreement.",
      design: ["arch"], designWhy: "The architect still contracts with the owner and answers for the design.",
      words: "The owner contracts with the architect and with a construction manager. The CM advises during design, then commits to a guaranteed maximum price and builds, holding the trade contracts. Costs above the GMP for its scope are the CM's risk. The architect keeps a direct contract with the owner and answers for the design." },
    { id: "db", label: "Design-build",
      nodes: [node("own", "Owner", 205, 16, "Holds one contract for both design and construction.", { main: 1 }),
        node("crit", "Criteria architect", 390, 16, "Optional. Hired by the owner to write performance criteria or partial (bridging) documents and to review the design-builder's work.", { sub: "optional", opt: 1 }),
        node("db", "Design-builder", 205, 130, "One entity responsible to the owner for both design and construction."),
        node("arch", "Architect", 20, 244, "Usually a consultant to the design-builder (AIA B143); duties, communication and payment run through the design-builder."),
        node("tr", "Trade contractors", 390, 244, "Subcontract to the design-builder.")],
      edges: [{ a: "own", b: "db", kind: "contract", label: "A141", tip: "Owner–design-builder agreement covering both design and construction." },
        { a: "own", b: "crit", kind: "contract", label: "own agreement", tip: "A separate owner–architect agreement for criteria or bridging services." },
        { a: "crit", b: "db", kind: "advice", label: "reviews for owner", tip: "The criteria architect checks the design-builder's work against the owner's requirements; it has no contract with the design-builder." },
        { a: "db", b: "arch", kind: "contract", label: "B143", tip: "Design-builder–architect agreement. The architect's client is the design-builder." },
        { a: "db", b: "tr", kind: "contract", label: "subcontracts", tip: "The design-builder holds the trade contracts." }],
      price: ["db"], priceWhy: "The design-builder commits to a price for both design and construction.",
      design: ["db"], designWhy: "The design-builder is responsible to the owner for the design; the architect is responsible to the design-builder.",
      words: "The owner signs one contract with a design-builder for both design and construction. The architect usually works for the design-builder, not the owner. The design-builder carries the price risk and answers to the owner for the design. Many owners also hire their own criteria architect to set requirements and review the work." },
    { id: "ipd", label: "IPD",
      nodes: [node("own", "Owner", 205, 16, "An active member of the team, party to the multi-party agreement.", { main: 1 }),
        node("mpa", "Multi-party agreement", 205, 130, "One agreement signed by the core parties (for example AIA C191), or a single-purpose entity they form together. It sets shared goals, a target cost and a risk/reward pool.", { sub: "e.g. AIA C191" }),
        node("arch", "Architect", 20, 130, "Designs, with decisions made jointly by the core team."),
        node("gc", "Contractor", 390, 130, "Joins at the start; contributes cost and constructability knowledge throughout."),
        node("key", "Key consultants & trades", 205, 244, "May join the agreement as additional parties.", { sub: "may join", opt: 1 })],
      edges: [{ a: "own", b: "mpa", kind: "contract", label: "party", tip: "The owner signs the same agreement as the architect and contractor." },
        { a: "arch", b: "mpa", kind: "contract", label: "party", tip: "The architect signs the same agreement." },
        { a: "gc", b: "mpa", kind: "contract", label: "party", tip: "The contractor signs the same agreement." },
        { a: "key", b: "mpa", kind: "contract", label: "may join", tip: "Key consultants and trade contractors sometimes join as parties." }],
      price: ["own", "arch", "gc"], priceWhy: "Overruns and savings against the target cost are shared through the risk/reward pool; the split is set by the agreement.",
      design: ["arch"], designWhy: "The architect remains responsible for the design; decisions are made jointly, and the agreement may limit claims between the parties.",
      words: "The owner, architect and contractor sign one multi-party agreement, and key consultants and trades may join. Decisions are made jointly, and part of each party's profit depends on shared project results through a risk and reward pool. Cost risk against the target is shared as the agreement sets out; the architect remains responsible for the design." }
  ] };

D["pd-dx1"] = { eyebrow: "Scenario 1 · delivery method", title: "Advice during design, contracts kept by the owner",
  prompt: "A hospital authority wants an experienced builder on the team during design to estimate costs, test constructability and plan phasing around operating wards. Its rules require it to tender and award each construction contract itself, and its board won't accept any contractor's price until those tenders are in. Which delivery method fits best?",
  options: [
    { t: "Design-build", fb: "Design-build puts design and construction in one contract with a design-builder, so the authority couldn't tender and award each construction contract itself." },
    { t: "Construction manager as adviser", best: 1, fb: "The CM adviser gives cost, constructability and phasing advice during design but holds no construction contracts, so the authority still tenders and awards them and accepts prices only as tenders come in." },
    { t: "CM at risk, with a GMP set at design development", fb: "Under CM at risk the CM holds the trade contracts and gives a guaranteed price before tenders are complete, which is exactly what the board's rules exclude." },
    { t: "Design-bid-build, with no builder involved until tender", fb: "This satisfies the tendering rule but gives up the builder input during design that the authority asked for." }],
  takeaway: "Builder input during design points to construction management. Who holds the construction contracts and the price risk tells you which kind." };

D["pd-dx2"] = { eyebrow: "Scenario 2 · compensation", title: "An existing building nobody has measured",
  prompt: "A long-standing client asks your firm to find out whether a 1960s school can be converted to housing, and then to design the conversion if it works. There are no reliable drawings, the condition of the structure is unknown, and nobody yet knows what the building code will require. How should you propose to be paid?",
  options: [
    { t: "One stipulated sum for the study and the full design", fb: "You would be fixing a price for work whose scope nobody can define yet. If conditions are worse than assumed, the extra hours come out of your profit." },
    { t: "A percentage of the eventual construction cost", fb: "There is no construction cost yet, and the study may conclude the conversion shouldn't proceed, leaving no cost to base the fee on." },
    { t: "Hourly with a not-to-exceed for the study, then a stipulated sum for the design once the scope is defined", best: 1, fb: "Hourly pay suits undefined work, and the cap gives the client cost control. Once the study defines the scope, a fixed fee becomes fair to both sides. Report hours against the cap and give notice well before reaching it." },
    { t: "A unit cost per apartment created", fb: "A per-unit fee suits repetitive, well-understood units. Here the number of units is unknown and most of the effort is investigation, not repetition." }],
  takeaway: "Match the compensation method to how well the scope is defined. Fix the fee only once you can describe the work." };

D["pd-dx3"] = { eyebrow: "Scenario 3 · percentage fee", title: "Value engineering on a percentage fee",
  prompt: "Your fee is 6% of the construction cost. Construction documents are nearly complete for a $12,000,000 project when the owner asks for value engineering expected to cut $1,500,000 from the cost. If the fee is simply recalculated on the lower cost, what happens, and what protects the firm?",
  options: [
    { t: "Nothing changes; a percentage fee is fixed once design starts", fb: "Under a percentage basis the fee follows the cost figure the agreement specifies. Unless the agreement fixes an earlier basis, a lower cost means a lower fee." },
    { t: "The fee drops by $90,000 while the redesign adds work. The agreement should fix the cost basis for completed phases and treat owner-requested redesign as an additional service", best: 1, fb: "6% × $1,500,000 = $90,000 less fee, plus the effort of redesigning. Defining which cost applies to which phase, and paying owner-requested redesign as an additional service, protects the firm." },
    { t: "The fee rises because the redesign is extra work", fb: "Extra work is only paid if the agreement provides for it, for example as an additional service authorized in writing. The percentage itself moves with cost, which is falling." },
    { t: "The fee drops by $900,000", fb: "Check the arithmetic: 6% of $1,500,000 is $90,000, not $900,000." }],
  takeaway: "A percentage fee moves with cost, so cost reductions reduce the fee while adding work. Write the cost basis and redesign terms into the agreement." };

D["pd-dx4"] = { eyebrow: "Scenario 4 · design-build role", title: "Who is your client?",
  prompt: "Your firm is the architect for a design-builder on a design-build school. The school district has hired its own criteria architect. During design, a district facilities manager calls you directly and asks you to add two classrooms. What should you do?",
  options: [
    { t: "Add the classrooms; the district is the owner and will be paying for the building", fb: "Your contract is with the design-builder. A change made at the owner's direct request can affect the design-builder's price and schedule, which it hasn't agreed to." },
    { t: "Note the request, tell the manager you'll pass it to the design-builder, and notify the design-builder promptly in writing", best: 1, fb: "The design-builder is your client and holds the contract with the district. Changes in scope, price and time are agreed between them. You record and pass on the request and act on your client's direction." },
    { t: "Refuse to discuss the project with anyone from the district", fb: "Cooperation with the owner's team is normal and useful. The issue is who can authorize a change, not whether you may talk." },
    { t: "Ask the criteria architect to draw the classrooms instead", fb: "The criteria architect works for the district on requirements and review. It doesn't design the design-builder's building, and this doesn't resolve who authorizes the change." }],
  takeaway: "In design-build the architect usually works for the design-builder. Owner requests are routed through that contract." };

/* ---------- new bank questions for this lesson (original; cognitive level 1–3; linked to sections) ---------- */
const Q = (o) => { ARE.Q.push(Object.assign({ div: "pcm", lesson: "pcm-delivery", type: "mc", diff: o.lvl === 3 ? 3 : o.lvl === 2 ? 2 : 1 }, o)); ARE.QLEVEL = ARE.QLEVEL || {}; ARE.QLEVEL[o.id] = o.lvl === 1 ? "recall" : o.lvl === 2 ? "apply" : "judge"; };
Q({ id: "q-pcm-p01", obj: "pcm-3.2", lvl: 1, sec: "pd-delivery", fmt: "Multiple choice",
  q: "Under construction management as adviser, what does the construction manager provide?",
  opts: ["Advice on cost, schedule, constructability and coordination, without holding construction contracts or guaranteeing a price", "A guaranteed maximum price, with the trade contracts held by the CM", "The design of the project, under a single contract that also covers construction", "Inspection services on behalf of the building official"],
  ans: 0, why: ["Correct. The CM adviser is a consultant to the owner; the owner holds the construction contracts and the price risk.", "That describes CM at risk (CM as constructor).", "That describes design-build.", "Code inspections are the authority having jurisdiction's role, not a delivery method."],
  explain: "The distinction between the two CM methods is who holds the construction contracts and who guarantees the price. The CM adviser advises; the owner contracts and carries the cost risk.", ref: "AIA C132 (Owner–CM as Adviser) synopsis; Architect's Handbook of Professional Practice, 15th ed. — project delivery" });
Q({ id: "q-pcm-p02", obj: "pcm-3.2", lvl: 2, sec: "pd-rate", fmt: "Calculation",
  q: "An intern architect earns $36.00 an hour. Mandatory and customary benefits are 35% of salary, and the firm bills at a multiplier of 2.7 on direct personnel expense. What is the billing rate?",
  opts: ["$97.20/h", "$131.22/h", "$145.80/h", "$48.60/h"],
  ans: 1, why: ["This applies the multiplier to salary alone and leaves out benefits (36.00 × 2.7).", "Correct. DPE = 36.00 × 1.35 = $48.60; rate = 48.60 × 2.7 = $131.22.", "This adds the benefit rate to the multiplier (36.00 × 4.05) instead of applying them in turn.", "This is the DPE, before the multiplier."],
  explain: "Build the rate in two steps: DPE = salary × (1 + benefits rate), then rate = DPE × multiplier. Equivalently, the direct-salary multiplier is 2.7 × 1.35 = 3.645.", ref: "Architect's Handbook of Professional Practice, 15th ed. — compensation" });
Q({ id: "q-pcm-p03", obj: "pcm-3.3", lvl: 2, sec: "pd-comp", fmt: "Calculation",
  q: "A firm agrees a stipulated sum of $150,000. Its work plan is 1,200 hours at an average direct salary of $40/h, and its overhead rate is 1.5. The project actually takes 1,350 hours. What is the firm's profit on the project?",
  opts: ["$30,000", "$15,000", "$96,000", "$69,000"],
  ans: 1, why: ["This is the planned profit: 1,200 h × $40 × 2.5 = $120,000 cost.", "Correct. Direct labor = 1,350 × 40 = $54,000; cost = 54,000 × (1 + 1.5) = $135,000; profit = 150,000 − 135,000 = $15,000.", "This subtracts direct labor only and ignores overhead.", "This subtracts overhead only (54,000 × 1.5) and ignores the labor itself."],
  explain: "Under a stipulated sum the fee doesn't move, so extra hours come straight out of profit: 150 extra hours cost $15,000, halving the planned profit.", ref: "Architect's Handbook of Professional Practice, 15th ed. — compensation; financial management" });
Q({ id: "q-pcm-p04", obj: "pcm-3.2", lvl: 3, sec: "pd-choose", fmt: "Scenario",
  q: "A university must open a research building before a grant deadline. It wants a builder's pricing and phasing input during design and a guaranteed price before construction starts, and it wants to keep a direct contract with the architect it has selected. Which delivery method best fits?",
  opts: ["Design-build", "Construction manager as adviser", "Construction manager at risk", "Design-bid-build"],
  ans: 2, why: ["Design-build would put the architect under the design-builder, ending the university's direct contract with its architect.", "A CM adviser gives input during design but no guaranteed price; the university would hold the construction contracts and the cost risk.", "Correct. The CM joins during design, then commits to a GMP and builds, while the architect keeps its own contract with the owner. Early packages can be released to protect the deadline.", "No builder input during design, and the price is known only at bid, late for a fixed deadline."],
  explain: "Three priorities decide it: builder input during design, a guaranteed price before construction, and a direct owner–architect contract. Only CM at risk gives all three.", ref: "AIA A133/B133 synopses; Architect's Handbook of Professional Practice, 15th ed. — project delivery" });
Q({ id: "q-pcm-p05", obj: "pcm-3.3", lvl: 3, sec: "pd-delivery", fmt: "Scenario",
  q: "On a CM at risk project, the construction manager proposes a guaranteed maximum price at 60% construction documents. It comes with several pages of assumptions, allowances and exclusions. What should the architect do first?",
  opts: ["Recommend that the owner accept it promptly, since a GMP transfers the cost risk for the whole project to the CM", "Review the assumptions and exclusions against the documents, identify scope the GMP doesn't cover, and advise the owner before acceptance", "Ask the CM to remove its contingency and assumptions so the owner has a lower, cleaner price to approve", "Stop design until the construction documents are 100% complete, then ask the CM to reprice with no assumptions"],
  ans: 1, why: ["A GMP covers only the scope it describes. Excluded or assumed items stay with the owner, so 'all cost risk' is wrong.", "Correct. Gaps between the documents and the GMP's assumptions become owner change orders later. Surfacing them before acceptance protects the owner and the architect.", "Contingency is the CM's pricing decision and reflects incomplete documents; the architect advises, it doesn't set the CM's price.", "Setting a GMP before documents are complete is normal under CM at risk; stopping design defeats the method's schedule advantage."],
  explain: "A GMP set on incomplete documents is only as good as its qualifications. The architect's value is comparing those qualifications with the design intent so the owner accepts the GMP knowingly.", ref: "AIA A133 synopsis; Architect's Handbook of Professional Practice, 15th ed. — project delivery" });
Q({ id: "q-pcm-p06", obj: "pcm-3.1", lvl: 2, sec: "pd-comp", fmt: "Calculation",
  q: "An architect's fee is 6% of construction cost. The owner asks for value engineering that will reduce the cost of a $12,000,000 project by $1,500,000. If the fee is recalculated on the reduced cost, how does the fee change?",
  opts: ["It decreases by $90,000", "It does not change", "It decreases by $900,000", "It increases by $90,000"],
  ans: 0, why: ["Correct. 6% × $1,500,000 = $90,000 less fee, even though the redesign adds work.", "A percentage fee moves with the cost figure it is based on, unless the agreement fixes an earlier basis.", "6% of $1,500,000 is $90,000; this is off by a factor of ten.", "The cost basis is falling, so the percentage fee falls; extra pay for redesign would need an additional-services provision."],
  explain: "Percentage fees fall when cost falls, even when the reduction creates work. The agreement should define the cost basis by phase and treat owner-requested redesign as an additional service.", ref: "Architect's Handbook of Professional Practice, 15th ed. — compensation" });
Q({ id: "q-pcm-p07", obj: "pcm-3.2", lvl: 2, sec: "pd-delivery", fmt: "Multiple choice",
  q: "A firm that usually works under design-bid-build agrees to be the architect for a design-builder. What is the most significant change in the architect's role?",
  opts: ["The architect takes on the construction price risk, because design and construction are now under one contract", "The architect's client is the design-builder, so its duties, communications and payment run through the design-builder rather than the owner", "The architect holds the trade contracts and coordinates the subcontractors on the design-builder's behalf", "The architect is released from the standard of care, because the design-builder guarantees the result to the owner"],
  ans: 1, why: ["The design-builder carries the price risk under its contract with the owner.", "Correct. Under an agreement such as AIA B143, the architect works for the design-builder; the owner may rely on its own criteria architect for independent review.", "The design-builder holds the trade contracts.", "The standard of care still applies to the architect's professional services."],
  explain: "Changing who the architect contracts with changes whom it serves, whom it takes direction from and who pays it. The design quality obligation stays the same.", ref: "AIA A141/B143 synopses" });
Q({ id: "q-pcm-p08", obj: "pcm-3.2", lvl: 1, sec: "pd-price", fmt: "Multiple choice",
  q: "Under AIA A133, how is the construction manager at risk typically paid?",
  opts: ["A stipulated sum set by competitive bid on complete documents", "The cost of the work plus a fee, capped by a guaranteed maximum price", "Hourly rates for advice only", "A percentage of the architect's fee"],
  ans: 1, why: ["That is the design-bid-build arrangement (AIA A101).", "Correct. The owner reimburses the cost of the work and pays a fee, up to the GMP.", "That describes a CM adviser's compensation.", "The CM's compensation is unrelated to the architect's fee."],
  explain: "Cost-plus with a GMP lets the CM start work before the design is complete while capping the owner's exposure for the scope the GMP covers.", ref: "AIA A133 synopsis" });
Q({ id: "q-pcm-p09", obj: "pcm-3.3", lvl: 3, sec: "pd-comp", fmt: "Scenario",
  q: "An hourly agreement has a not-to-exceed amount. The architect has billed 85% of the cap, and about 30% of the work remains because the owner keeps adding program requests. What is the best action?",
  opts: ["Keep working to finish the design, then bill all hours above the cap at the end, once the full cost is known", "Promptly notify the owner in writing, explain the cause, and request authorization to raise the cap or reduce the scope before exceeding it", "Stop work immediately without telling the owner, so that billing never goes above the not-to-exceed amount", "Stay within the cap by cutting the time spent on the remaining work, even if the documents end up less complete"],
  ans: 1, why: ["Work above the cap without authorization may never be paid, and surprising the owner damages trust.", "Correct. Early written notice lets the owner decide: pay more, cut scope or accept a different approach. It also documents that the owner's requests caused the growth.", "Suspending services without notice can breach the agreement and harm the project.", "Cutting effort below what the work needs risks falling short of the standard of care."],
  explain: "A cap shifts overrun risk back to the architect only if the architect lets it. Track hours against the cap and give notice well before it is reached.", ref: "Architect's Handbook of Professional Practice, 15th ed. — compensation; B101 additional services provisions" });
Q({ id: "q-pcm-p10", obj: "pcm-3.1", lvl: 2, sec: "pd-comp", fmt: "Multiple choice",
  q: "A hotel company asks your firm to adapt its prototype design for 40 similar sites over three years. Which compensation approach fits best?",
  opts: ["A unit fee per site, with site-specific conditions beyond a defined standard billed as additional services", "Hourly billing with no limit for each site, so every hour spent on every site is paid in full", "A single stipulated sum covering all 40 sites, agreed now and paid in equal monthly amounts", "A percentage of the hotel company's annual revenue from the new locations"],
  ans: 0, why: ["Correct. Repetitive work suits a unit fee; defining what a 'standard site' includes protects the firm from unusual soils, zoning or code issues.", "Possible, but it ignores the efficiency of repetitive work that both sides can price.", "Committing one price to 40 unknown sites years ahead carries large scope and escalation risk.", "Compensation is tied to the services, not the client's business revenue."],
  explain: "Unit compensation works when units are alike. The risk sits in the exceptions, so define them.", ref: "Architect's Handbook of Professional Practice, 15th ed. — compensation" });
Q({ id: "q-pcm-p11", obj: "pcm-3.2", lvl: 2, sec: "pd-delivery", type: "ms", pick: 2, fmt: "Check all that apply",
  q: "Which two statements about integrated project delivery (IPD) are accurate? Check the two that apply.",
  opts: ["Key parties sign a single multi-party agreement, or form a single-purpose entity", "Part of each party's profit is tied to shared project outcomes through a risk and reward pool", "The owner holds all cost risk and the other parties are paid hourly", "IPD is a scheduling technique that overlaps design and construction", "The architect works for the contractor under a subcontract"],
  ans: [0, 1], why: ["Correct. For example AIA C191, or a single-purpose entity.", "Correct. Incentives align the parties around project results.", "Risk and reward are shared, not held by the owner alone.", "That describes fast-track, which is not a delivery method.", "In IPD the architect is a party to the same agreement as the contractor, not its subcontractor."],
  explain: "IPD is defined by one agreement among the core parties and shared risk and reward. The specific terms, including any limits on claims between parties, depend on the agreement.", ref: "AIA C191 synopsis; Architect's Handbook of Professional Practice, 15th ed. — project delivery" });

/* ---------- Phase 3 pilot: five more formats ---------- */
const box = (x, y, w, t, cls) => `<rect x="${x}" y="${y}" width="${w}" height="34" rx="3" class="${cls || "dg-soft"}"/><text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" ${cls === "dg-accent" ? 'class="dg-ontint"' : ""}>${t}</text>`;
const exhibit = (svg) => `<div class="figure qfig">${svg}</div>`;
Q({ id: "q-pcm-p12", obj: "pcm-3.2", lvl: 2, sec: "pd-delivery", fmt: "Diagram interpretation",
  q: "Exhibit: the contract relationships on a project. Solid lines are contracts; the dashed line is communication only. Which delivery method does the exhibit show?" + exhibit(`<svg viewBox="0 0 520 250" role="img" aria-label="Owner has contracts with the Architect and with Party X. Party X's contract is cost of the work plus a fee with a guaranteed maximum price. Party X holds contracts with trade contractors. Architect and Party X are linked by a dashed line labelled preconstruction services."><g class="dg-text" font-size="13">
${box(190, 14, 140, "Owner", "dg-accent")}${box(20, 110, 140, "Architect")}${box(360, 110, 140, "Party X")}${box(360, 200, 140, "Trade contractors")}
<line x1="230" y1="48" x2="110" y2="110" class="dg-line"/><line x1="290" y1="48" x2="410" y2="110" class="dg-line"/><line x1="430" y1="144" x2="430" y2="200" class="dg-line"/>
<line x1="160" y1="127" x2="360" y2="127" class="dg-line" stroke-dasharray="5 4"/>
<text x="260" y="120" text-anchor="middle" font-size="11">preconstruction services</text>
<text x="372" y="82" font-size="11">cost of the work + fee,</text><text x="372" y="96" font-size="11">with a GMP</text>
<text x="96" y="74" font-size="11" text-anchor="end">agreement</text></g></svg>`),
  opts: ["Design-bid-build", "Construction manager as adviser", "Construction manager at risk", "Design-build"],
  ans: 2, why: ["In design-bid-build the contractor isn't involved during design and is paid a stipulated sum after bidding, not cost plus a fee with a GMP.", "A CM adviser holds no trade contracts and gives no GMP; the owner would contract with the trade contractors directly.", "Correct. Party X advises during design (preconstruction), is paid the cost of the work plus a fee capped by a GMP, and holds the trade contracts.", "In design-build the owner has one contract covering design and construction; here the architect contracts separately with the owner."],
  explain: "Read the contract lines, not the labels: a separate owner–architect contract, a builder involved during design, a cost-plus-fee contract with a GMP, and trade contracts held by that builder identify CM at risk.", ref: "AIA A133/B133 synopses" });
Q({ id: "q-pcm-p13", obj: "pcm-3.3", lvl: 2, sec: "pd-delivery", type: "hot", fmt: "Hotspot",
  q: "The exhibit shows a project delivered with a construction manager as adviser and several prime contractors. Click the party that carries the risk that the <b>total</b> construction cost exceeds the estimate.",
  svg: `<svg viewBox="0 0 520 240" role="img" aria-label="Owner at top with contracts to the Architect, the CM as adviser and three prime contractors"><g class="dg-text" font-size="13">
<line x1="260" y1="48" x2="90" y2="110" class="dg-line"/><line x1="260" y1="48" x2="260" y2="110" class="dg-line"/><line x1="260" y1="48" x2="110" y2="196" class="dg-line"/><line x1="260" y1="48" x2="260" y2="196" class="dg-line"/><line x1="260" y1="48" x2="410" y2="196" class="dg-line"/>
<line x1="330" y1="127" x2="400" y2="190" class="dg-line" stroke-dasharray="5 4"/>
<g class="hs" data-hs="own" tabindex="0" role="button" aria-label="Owner">${box(190, 14, 140, "Owner", "dg-accent")}</g>
<g class="hs" data-hs="arch" tabindex="0" role="button" aria-label="Architect">${box(20, 110, 140, "Architect")}</g>
<g class="hs" data-hs="cm" tabindex="0" role="button" aria-label="CM as adviser">${box(190, 110, 140, "CM as adviser")}</g>
<g class="hs" data-hs="p1" tabindex="0" role="button" aria-label="Prime contractor, sitework">${box(40, 196, 140, "Prime: sitework")}</g>
<g class="hs" data-hs="p2" tabindex="0" role="button" aria-label="Prime contractor, structure">${box(190, 196, 140, "Prime: structure")}</g>
<g class="hs" data-hs="p3" tabindex="0" role="button" aria-label="Prime contractor, interiors">${box(340, 196, 140, "Prime: interiors")}</g></g></svg>`,
  ans: "own",
  explain: "The owner. Each prime contractor is bound only to its own contract price, and the CM adviser gives estimates but no guarantee. The total (the sum of all prime contracts, plus changes and coordination gaps between them) is the owner's risk.", ref: "AIA C132/A132 synopses; Architect's Handbook of Professional Practice, 15th ed. — project delivery" });
Q({ id: "q-pcm-p14", obj: "pcm-3.1", lvl: 2, sec: "pd-rate", fmt: "Calculation",
  q: "On a finished project, the architect's own fee (excluding consultants and reimbursables) was $210,000. Direct labor charged to the project was $75,000, and the firm's overhead rate is 1.65. What was the project's effective multiplier, and did it make money?",
  opts: ["2.80; yes, it is above the break-even multiplier of 2.65", "2.80; no, it is below the break-even multiplier of 3.65", "2.65; it broke even exactly", "1.80; no, the firm lost money"],
  ans: 0, why: ["Correct. 210,000 ÷ 75,000 = 2.80. Break-even = 1 + 1.65 = 2.65, so the project earned a profit of about 5% of its fee.", "The multiplier is right, but break-even is 1 + overhead rate = 2.65, not 3.65.", "2.65 is the break-even multiplier, not this project's effective multiplier.", "1.80 is (210,000 − 75,000) ÷ 75,000, which subtracts the labor before dividing."],
  explain: "Effective multiplier = fee for the architect's own services ÷ direct labor. Compare it with the break-even multiplier (1 + overhead rate): above it the project made money; below it, it lost money.", ref: "Architect's Handbook of Professional Practice, 15th ed. — financial management" });
Q({ id: "q-pcm-p15", obj: "pcm-3.3", lvl: 3, sec: "pd-comp", fmt: "Exhibit",
  q: `Exhibit (an original sample clause for practice, not an AIA text):<div class="exhibit"><p><b>Compensation.</b> 1. The Owner shall compensate the Architect for Basic Services on an hourly basis at the rates in Exhibit A, not to exceed $48,000 without the Owner's prior written authorization.</p><p>2. The Architect shall notify the Owner in writing when billings reach 80% of the not-to-exceed amount.</p></div>The architect has billed $41,500. It estimates $12,000 more is needed, partly because of program items the owner added. What does the clause require now?`,
  opts: ["No action is needed yet; notice and authorization only matter once billings actually reach the $48,000 limit", "The 80% notice point ($38,400) has passed: notify the owner in writing now, and get written authorization before billing beyond $48,000", "Continue the work, and include the expected $5,500 overrun with the final invoice once the owner sees the finished design", "Stop all work immediately and refuse to continue until the owner signs a new agreement with a higher fee"],
  ans: 1, why: ["The clause sets an earlier notice point: 80% of $48,000 = $38,400, already passed.", "Correct. $41,500 ÷ $48,000 ≈ 86%. Notice was due at $38,400, and the cap can't be exceeded without written authorization. The notice should explain that the owner's added program items drive the increase.", "41,500 + 12,000 = 53,500, which is $5,500 over the cap. Billing it without authorization isn't permitted by the clause.", "Nothing in the clause calls for stopping work; it calls for notice and authorization."],
  explain: "Read caps and notice triggers as numbers: 80% × 48,000 = 38,400; billings of 41,500 have passed it. Early written notice protects both the fee and the relationship, and documents the cause.", ref: "Original sample clause; Architect's Handbook of Professional Practice, 15th ed. — compensation" });
ARE.Q.push({ id: "q-pcm-p16", div: "pcm", obj: "pcm-3.2", lesson: "pcm-delivery", sec: "pd-delivery", type: "order", diff: 2, lvl: 2, fmt: "Drag to sequence",
  q: "Put these milestones of a CM at risk project in their usual order.",
  items: ["The owner selects the construction manager, typically on qualifications and fee", "The CM provides estimates and constructability reviews during design", "The CM proposes a GMP with its assumptions and exclusions", "The owner accepts the GMP by amendment to the owner–CM agreement", "The CM awards the trade subcontracts and builds the project"],
  explain: "The CM joins early as an adviser, prices the design as it develops, then commits to a GMP once documents allow. Only after the owner accepts the GMP does the CM, now at risk, buy out the trades and build.", ref: "AIA A133 synopsis" });
ARE.QLEVEL["q-pcm-p16"] = "apply";

/* ---------- extended schema for the 20-question pilot set ---------- */
const REV = { s: "internal", by: "Claude (AI), Phase 3 pilot review", d: "2026-12-09", note: "logic, objective fit and arithmetic checked; AIA document references not checked against the documents themselves" };
const NEWH = [{ d: "2026-12-09", n: "Written for the Phase 2 pilot lesson" }, { d: "2026-12-09", n: "Phase 3: hint, principle, misconceptions and tags added" }];
const OLDH = [{ d: "2026-12-09", n: "Explanation expanded and linked to a lesson section" }, { d: "2026-12-09", n: "Phase 3: hint, principle, misconceptions and tags added" }];
const META = {
  "q-pcm-p01": { lvl: 1, tags: ["delivery", "contracts"], vg: "cm-types", hint: "Ask who signs the construction contracts and whether anyone guarantees the price.", principle: "A construction manager is either an adviser (a consultant) or a constructor (a builder at risk). Contracts and the price guarantee decide which.", misc: ["Any builder input during design means CM at risk."] },
  "q-pcm-p02": { lvl: 2, tags: ["fee-calc", "billing-rate"], vg: "billing-rate", hint: "Build DPE from salary first, then apply the multiplier.", steps: ["DPE = salary × (1 + benefits) = 36.00 × 1.35 = $48.60/h", "Billing rate = DPE × multiplier = 48.60 × 2.7 = <b>$131.22/h</b>", "Check: direct-salary multiplier = 2.7 × 1.35 = 3.645; 36.00 × 3.645 = $131.22/h"], principle: "A billing rate is a cost (salary plus benefits) times a multiplier that must cover overhead and profit.", misc: ["Applying the multiplier to salary alone when it is quoted on DPE."] },
  "q-pcm-p03": { lvl: 2, tags: ["fee-calc", "compensation", "risk"], vg: "stip-overrun", hint: "The fee doesn't change. Work out the real cost: labor plus overhead.", steps: ["Direct labor = 1,350 h × $40/h = $54,000", "Overhead = 54,000 × 1.5 = $81,000; total cost = $135,000", "Profit = 150,000 − 135,000 = <b>$15,000</b> (planned: 150,000 − 120,000 = $30,000)"], principle: "Under a stipulated sum, the firm keeps savings and absorbs overruns: every extra hour costs salary plus overhead.", misc: ["Forgetting that overhead grows with every extra labor hour."] },
  "q-pcm-p04": { lvl: 3, tags: ["delivery", "owner-priorities", "scenario"], vg: "choose-method", hint: "List the three priorities, then eliminate each method that fails any one of them.", principle: "Choose a delivery method by matching the owner's priorities to who holds the contracts, when the builder joins and when the price is fixed.", misc: ["Assuming design-build is always fastest and therefore always best for a deadline."] },
  "q-pcm-p05": { lvl: 3, tags: ["delivery", "risk", "gmp", "scenario"], obj2: ["pjm-3.3"], hint: "A GMP guarantees only the scope it describes.", principle: "A guaranteed maximum price is only as complete as its assumptions and exclusions; gaps return to the owner as changes.", misc: ["A GMP transfers all cost risk to the CM."] },
  "q-pcm-p06": { lvl: 2, tags: ["fee-calc", "compensation"], vg: "pct-fee", hint: "Apply the fee percentage to the change in cost.", steps: ["Change in fee = fee % × change in cost", "= 0.06 × (−$1,500,000) = <b>−$90,000</b>"], principle: "A percentage fee follows the cost figure the agreement names, so reducing cost reduces the fee even when it adds work.", misc: ["A percentage fee is fixed once design starts."] },
  "q-pcm-p07": { lvl: 2, tags: ["delivery", "contracts", "design-build"], vg: "db-role", hint: "Follow the contract line from the architect: who signs its agreement?", principle: "Duties, direction and payment follow the contract. In design-build the architect's client is usually the design-builder.", misc: ["The owner can still direct the architect, because the owner is paying for the building."] },
  "q-pcm-p08": { lvl: 1, tags: ["contracts", "gmp"], vg: "cm-types", hint: "Think about how a builder can start before the design is complete but still cap the owner's cost.", principle: "Cost of the work plus a fee, capped by a GMP, lets construction start early while limiting the owner's exposure for the scope covered." },
  "q-pcm-p09": { lvl: 3, tags: ["compensation", "risk", "scenario"], vg: "nte-cap", obj2: ["pjm-3.1"], hint: "What does the owner need in order to make a decision before the cap is reached?", principle: "A not-to-exceed amount moves overrun risk to the architect only if the architect keeps working past it without authorization.", misc: ["It's better to keep the client happy by finishing quietly and billing later."] },
  "q-pcm-p10": { lvl: 2, tags: ["compensation", "unit-fee"], hint: "Which method rewards repetition, and what does it need to define?", principle: "Unit compensation fits repetitive work; the risk sits in the exceptions, so define a standard unit and price exceptions separately." },
  "q-pcm-p11": { lvl: 2, tags: ["delivery", "ipd"], hint: "IPD is defined by its agreement and how profit is earned.", principle: "Integrated project delivery binds the core parties in one agreement and ties part of their profit to shared outcomes.", misc: ["IPD and fast-track are the same thing."] },
  "q-pcm-p12": { lvl: 2, tags: ["delivery", "contracts", "diagram"], vg: "cm-types", hint: "Look at what Party X is paid and what it holds.", principle: "Contract lines identify the delivery method: who signs with whom, how the builder is paid, and who holds the trade contracts." },
  "q-pcm-p13": { lvl: 2, tags: ["delivery", "risk", "diagram"], vg: "cm-types", hint: "Which party signed every one of the construction contracts?", principle: "Under CM as adviser the owner holds the construction contracts, so it carries the total construction cost risk.", misc: ["A CM adviser's estimate is a price guarantee."] },
  "q-pcm-p14": { lvl: 2, tags: ["fee-calc", "multiplier", "firm-finance"], vg: "multiplier", hint: "Divide the fee by direct labor, then compare with 1 + overhead rate.", steps: ["Effective multiplier = fee ÷ direct labor = 210,000 ÷ 75,000 = <b>2.80</b>", "Break-even multiplier = 1 + overhead rate = 1 + 1.65 = <b>2.65</b>", "2.80 > 2.65, so the project made money: profit = 210,000 − 75,000 × 2.65 = 210,000 − 198,750 = $11,250 (about 5% of the fee)"], principle: "A project is profitable only if its effective multiplier exceeds the firm's break-even multiplier." },
  "q-pcm-p15": { lvl: 3, tags: ["compensation", "risk", "exhibit"], vg: "nte-cap", obj2: ["pjm-3.1"], hint: "Turn the percentages in the clause into dollar amounts first.", steps: ["Notice point = 80% × $48,000 = $38,400", "Billed so far = $41,500 ÷ $48,000 ≈ 86%, past the notice point", "Projected total = 41,500 + 12,000 = $53,500, which is $5,500 over the cap without authorization"], principle: "Read compensation caps and notice triggers as numbers, and act at the trigger, not at the cap.", misc: ["A cap only matters once it is reached."] },
  "q-pcm-p16": { lvl: 2, tags: ["delivery", "gmp", "sequence"], obj2: ["pjm-4.3"], principle: "Under CM at risk, the CM's role changes from adviser to builder when the owner accepts the GMP." },
  "q-pcm-08": { lvl: 2, tags: ["compensation", "existing-building"], hint: "How well can anyone estimate the hours today?", principle: "Match the compensation method to how well the scope is defined." },
  "q-pcm-09": { lvl: 1, tags: ["delivery", "contracts"], vg: "cm-types", hint: "Which party in CM at risk is the builder?", principle: "Holding the trade contracts is what puts a construction manager 'at risk'." },
  "q-pcm-x17": { lvl: 2, tags: ["delivery", "owner-priorities"], vg: "choose-method", hint: "Which method puts design and construction in one contract?", principle: "A single point of responsibility for design and construction is the defining feature of design-build." },
  "q-pcm-v30": { lvl: 1, tags: ["delivery", "design-build"], vg: "db-role", hint: "Think about what the owner's own architect produces before design-builders take over.", principle: "Bridging keeps owner control over early design within design-build." }
};
ARE.PILOT = Object.keys(META);
ARE.LXFIX = ARE.LXFIX || [];
ARE.LXFIX.push(() => (ARE.Q || []).forEach(q => { const m = META[q.id]; if (!m) return; Object.assign(q, m); q.verify = Object.assign({}, REV); q.hist = /^q-pcm-p/.test(q.id) ? NEWH.slice() : OLDH.slice(); if (m.lvl) ARE.QLEVEL[q.id] = m.lvl === 1 ? "recall" : m.lvl === 2 ? "apply" : "judge"; }));

/* ---------- fuller explanations for existing questions on this lesson ---------- */
const EXPL = {
  "q-pcm-08": "With no drawings and an unknown structure, nobody can estimate the hours reliably. Hourly pay lets the fee follow the actual effort, and the not-to-exceed amount gives the client a cost limit. Fix a fee only after the study defines the scope. Percentage and unit fees need a construction cost or unit count that doesn't exist yet.",
  "q-pcm-09": "Under CM at risk the CM becomes the builder: it holds the trade contracts and commits to a guaranteed maximum price. Under CM as adviser the owner holds the construction contracts and the CM only advises. In neither case does the architect hold construction contracts.",
  "q-pcm-x17": "Two priorities decide it: construction starting before design is complete (fast-track), and one party responsible for both design and construction. Design-build gives both. CM at risk also allows fast-track but keeps design and construction under separate contracts with the owner.",
  "q-pcm-x18": "A not-to-exceed limit pairs time-based pay, which is fair when the scope is uncertain, with a ceiling the owner can budget for. Once the scope is well defined, a stipulated or unit fee usually serves both parties better.",
  "q-pcm-y18": "Under a stipulated sum, hours saved become profit and extra hours reduce it, so the firm is rewarded for working efficiently, provided the scope is well defined. Time-based and cost-plus methods pay for effort, not efficiency.",
  "q-pcm-z03": "Because the fee is a percentage of construction cost, it rises when cost rises, which some owners see as a disincentive to control cost. Many owners prefer stipulated sums for this reason, and percentage agreements should define which cost figure applies at each stage.",
  "q-pcm-v14": "Design-bid-build gives the owner a direct contract with its own architect, complete documents and competitive bids: the most control over design and a fully competitive price. The trade-off is the longest schedule and no builder input during design.",
  "q-pcm-v15": "In design-build, the owner contracts with a design-builder, which usually retains the architect (for example under AIA B143). The architect's duties, communications and payment run through the design-builder; the owner may hire its own criteria architect for independent review.",
  "q-pcm-w16": "IPD brings the owner, architect and contractor (and sometimes key consultants and trades) into one multi-party agreement, and ties part of each party's profit to shared project outcomes. The exact sharing, and any limits on claims between the parties, depend on the agreement.",
  "q-pcm-y17": "The CM provides preconstruction services first and commits to a GMP once the documents are developed enough to price, often before they are complete. That is what allows early construction packages.",
  "q-pcm-u07": "A not-to-exceed is a ceiling on billing without the owner's further authorization. Track hours against it and notify the owner well before reaching it, so the owner can authorize more or reduce the scope.",
  "q-pcm-v30": "In bridging, the owner's own architect develops the design to a defined level (bridging or criteria documents); design-builders then price the work and complete the design. It keeps some owner control over design within design-build."
};
const SEC = { "q-pcm-08": "pd-comp", "q-pcm-09": "pd-delivery", "q-pcm-x17": "pd-choose", "q-pcm-x18": "pd-comp", "q-pcm-y18": "pd-comp", "q-pcm-z03": "pd-comp", "q-pcm-v14": "pd-choose", "q-pcm-v15": "pd-delivery", "q-pcm-w16": "pd-delivery", "q-pcm-y17": "pd-delivery", "q-pcm-u07": "pd-comp", "q-pcm-v30": "pd-delivery", "q-pcm-z01": "pd-rate", "q-pcm-07": "pd-choose" };
ARE.LXFIX = ARE.LXFIX || [];
ARE.LXFIX.push(() => (ARE.Q || []).forEach(q => { if (EXPL[q.id]) q.explain = EXPL[q.id]; if (SEC[q.id]) { q.sec = SEC[q.id]; q.lesson = "pcm-delivery"; } }));
ARE.LXFIX.forEach(f => f());
})();
