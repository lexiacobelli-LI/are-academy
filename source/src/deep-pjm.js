/* ---------- Deeper lesson content: Project Management (v19) ---------- */
ARE.DEEP = ARE.DEEP || {};
ARE.DEEP_TERMS = ARE.DEEP_TERMS || [];

ARE.DEEP["pjm-schedule"] = {
  sections: [
    { h: "Building the work plan step by step", html: `
<ol>
<li><b>Start from the fee.</b> For a fixed total fee that includes consultant costs and reimbursable expenses, subtract those costs and target profit to obtain the internal labor cost budget. Do not subtract separately reimbursed expenses from a fee that excludes them.</li>
<li><b>Split by phase.</b> Apply the phase percentages the parties entered in B101 §11.5 (the form leaves them blank; a typical split is SD 15%, DD 20%, CD 40%, bidding 5%, CA 20%).</li>
<li><b>Convert dollars to hours.</b> Because profit is already deducted, divide phase labor by the average cost rate: salary rate × (1 + overhead rate). (If you skipped the profit deduction, divide the fee amount by the blended billing rate instead.)</li>
<li><b>List tasks and deliverables</b> for each phase and assign hours, staff and dates.</li>
<li><b>Set milestones</b> for owner reviews, consultant coordination, internal QC and agency submissions.</li>
</ol>
<p>B101 §3.1.3 requires the architect to submit a schedule of its services for the owner's approval soon after signing; the work plan is the internal version that makes that schedule achievable.</p>` },
    { h: "Earned value worked example", html: `
<p>CD labor budget (BAC) $60,000. At week 12 the plan called for 60% complete; the team reports 50% complete and has spent $34,000.</p>
<table class="tbl"><thead><tr><th>Measure</th><th>Formula</th><th>Value</th></tr></thead><tbody>
<tr><td>Planned value (PV)</td><td>Planned % × BAC</td><td>$36,000</td></tr>
<tr><td>Earned value (EV)</td><td>Actual % × BAC</td><td>$30,000</td></tr>
<tr><td>Actual cost (AC)</td><td>Spent to date</td><td>$34,000</td></tr>
<tr><td>Cost performance index (CPI)</td><td>EV ÷ AC = 30,000 ÷ 34,000</td><td>0.88 (over budget)</td></tr>
<tr><td>Schedule performance index (SPI)</td><td>EV ÷ PV = 30,000 ÷ 36,000</td><td>0.83 (behind schedule)</td></tr>
<tr><td>Estimate at completion (EAC)</td><td>BAC ÷ CPI = 60,000 ÷ 0.882</td><td>$68,000</td></tr>
</tbody></table>
<p>An index below 1.0 is unfavorable. This forecast assumes the cumulative cost efficiency continues for the remaining work. If the remaining work instead proceeds at its original budgeted efficiency, EAC = AC + (BAC − EV) = $64,000. Neither forecast is a guarantee; investigate the cause and remaining scope before revising the plan.</p>` },
    { h: "Critical path and float — worked network", html: `
<p>Critical path method (CPM) models activities and their dependencies. In this simplified finish-to-start network, all durations are working days, there are no lags or resource constraints, and day zero is the start. A is programming (3 days); B is design (5 days) and C is survey (4 days), both following A; D is coordination (2 days) and requires both B and C.</p>
<p><b>Forward pass:</b> earliest start (ES) is the maximum earliest finish of predecessors; earliest finish (EF) = ES + duration. <b>Backward pass:</b> latest finish (LF) is the minimum latest start of successors; latest start (LS) = LF − duration. Set the final latest finish to the earliest project finish for this example.</p>
<table class="tbl"><thead><tr><th>Activity</th><th>Duration</th><th>ES</th><th>EF</th><th>LS</th><th>LF</th><th>Total float</th></tr></thead><tbody>
<tr><td>A</td><td>3</td><td>0</td><td>3</td><td>0</td><td>3</td><td>0</td></tr>
<tr><td>B</td><td>5</td><td>3</td><td>8</td><td>3</td><td>8</td><td>0</td></tr>
<tr><td>C</td><td>4</td><td>3</td><td>7</td><td>4</td><td>8</td><td>1</td></tr>
<tr><td>D</td><td>2</td><td>8</td><td>10</td><td>8</td><td>10</td><td>0</td></tr>
</tbody></table>
<p>A–B–D is the critical path (10 days); A–C–D takes 9 days. Total float = LS − ES (or LF − EF). A two-day survey delay consumes its one day of float and delays completion by one day if nothing else changes. A one-day delay to B delays completion by one day under the same assumptions.</p>
<p>In practice, update dependencies, actual progress, calendars and staffing before forecasting. Multiple critical paths can exist, and imposed deadlines can produce negative float. Free float is the time an activity can slip without delaying the earliest start of a successor; it is not always equal to total float. Do not assume contractual ownership of float without reviewing the agreement.</p>` },
    { h: "Responding when the project slips", html: `
<p>Find the cause before choosing the fix. If the owner requests work outside the agreed scope, evaluate the executed agreement, notify the owner and obtain authorization where required before proceeding. If the team underestimated, options are re-sequencing, adding experienced staff to critical tasks, cutting non-essential internal effort, or accepting a lower profit; reducing quality control or construction administration is not an acceptable fix. On a CPM schedule, delays beyond available total float can move the end date if other conditions remain unchanged; the critical path can shift as progress and dependencies change.</p>` }
  ],
  tips: [
    "CPI uses actual cost; SPI uses planned value. Both put earned value on top.",
    "If the stem asks \"what should the PM do first\", choose the step that finds the cause or notifies the owner, not one that silently absorbs the overrun.",
    "Float can be shared by activities on a path; consuming it can reduce flexibility elsewhere. Contractual allocation depends on the agreement."
  ]
};
ARE.DEEP_TERMS.push(
  ["Planned value", "Project management", "The budgeted cost of the work scheduled to be done by a given date (planned % complete × budget).", "pjm-schedule"],
  ["Cost performance index", "Project management", "Earned value ÷ actual cost; below 1.0 means the work is costing more than budgeted.", "pjm-schedule"],
  ["Schedule performance index", "Project management", "Earned value ÷ planned value; below 1.0 means the work is behind schedule.", "pjm-schedule"]
);

ARE.DEEP["pjm-contracts"] = {
  sections: [
    { h: "What B101 expects in each design phase", html: `
<table class="tbl"><thead><tr><th>Phase</th><th>Architect's key obligations (B101–2017)</th></tr></thead><tbody>
<tr><td>Schematic Design</td><td>Evaluate the owner's program, schedule, budget, site and delivery method against each other (§3.2.2); agree on requirements; present a preliminary design; prepare SD documents and a cost estimate (§3.2.6); request approval.</td></tr>
<tr><td>Design Development</td><td>Develop systems, materials and dimensions; update the estimate (§3.3.2); advise of adjustments; request approval (§3.3.3).</td></tr>
<tr><td>Construction Documents</td><td>Incorporate the requirements of authorities having jurisdiction (§3.4.2); help prepare procurement information and the project manual (§3.4.3); update the estimate (§3.4.4); request approval (§3.4.5).</td></tr>
<tr><td>Procurement</td><td>Help the owner obtain bids or proposals; issue addenda and respond to questions.</td></tr>
<tr><td>Construction</td><td>Administer the contract: site visits, certificates for payment, submittal review, interpretations, rejecting nonconforming work, substantial and final completion.</td></tr>
</tbody></table>
<p>Throughout, the architect coordinates with the owner's consultants and may rely on the information they provide (§3.1.2), contacts the governmental authorities and utilities that must approve the work (§3.1.5), and is not responsible for owner directives or acceptance of nonconforming work given without its written approval (§3.1.4).</p>` },
    { h: "Owner responsibilities", html: `
<p>Article 5 of B101–2017 assigns the owner duties that the architect relies on: provide a program (§5.1) and the owner's budget (§5.2), designate a representative, furnish site surveys and geotechnical information, coordinate the owner's own consultants, and respond to submittals promptly. Late or inaccurate owner information may lead to compensable additional work, depending on the agreement, causation and notice requirements.</p>` }
  ],
  tips: [
    "\"Who provides the survey / geotechnical report?\" The owner, under B101 Article 5.",
    "Distinguish the agreed basic cost-estimating services from supplemental or additional estimating services; check the executed agreement.",
    "A material change may justify additional compensation; check the agreement, cause of redesign and applicable notice or authorization requirements."
  ]
};
ARE.DEEP_TERMS.push(
  ["Initial Information", "Contracts", "Facts about the project recorded in B101 Article 1 (program, site, budget, schedule, delivery method); changes to it may trigger Additional Services under the executed agreement.", "pjm-contracts"],
  ["Instruments of Service", "Contracts", "The drawings, specifications, models and other documents the architect prepares; the architect owns their copyright.", "pjm-contracts"]
);

ARE.DEEP["pjm-quality"] = {
  sections: [
    { h: "A practical QC program", html: `
<table class="tbl"><thead><tr><th>When</th><th>Review</th><th>Who</th></tr></thead><tbody>
<tr><td>End of SD</td><td>Program compliance, code strategy, budget fit</td><td>Principal or senior reviewer not on the team</td></tr>
<tr><td>Mid-DD</td><td>System selection and coordination; constructability</td><td>Team with consultants</td></tr>
<tr><td>50–75% CD</td><td>Cross-discipline coordination; drawings vs. specs; code check</td><td>Independent reviewer; clash detection in BIM</td></tr>
<tr><td>Before issue</td><td>Final check, completeness, sealing requirements</td><td>Project architect and principal in charge</td></tr>
</tbody></table>
<p>Record each review: what was checked, by whom, the comments and how each was resolved. That record is evidence of the standard of care if a claim arises.</p>` },
    ],
  tips: [
    "QA is the process that prevents errors; QC is the checking that finds them.",
    "The best reviewer for an independent QC check is someone not on the project team.",
    "Minutes record decisions and actions, not a transcript."
  ]
};

ARE.DEEP["pjm-delivery-docs"] = {
  sections: [
    { h: "Staffing a project over its life", html: `
<p>Staffing follows the work plan's hour curve: a small senior team in SD, the largest team in CD, and a small team for bidding and CA. Assign people by skill to the critical tasks first, keep continuity (the same project architect from DD through CA where possible), and check firm-wide capacity across projects so one project's peak does not starve another. When the plan exceeds capacity, the options are re-sequencing, overtime for a short peak, adding staff, or using consultants; each costs money or risk that should be weighed against the schedule.</p>` },
    { h: "Approvals beyond the building permit", html: `
<ul>
<li><b>Zoning and planning:</b> site plan review, variances, conditional uses, design review boards.</li>
<li><b>Utilities:</b> service capacity, connections, easements.</li>
<li><b>Fire department:</b> access, hydrants, fire alarm and sprinkler review.</li>
<li><b>Health department:</b> food service, pools, health care.</li>
<li><b>Environmental:</b> stormwater, wetlands, floodplain.</li>
<li><b>Historic commissions:</b> work on designated buildings or districts.</li>
</ul>
<p>B101 §3.1.5 makes contacting these authorities part of Basic Services, and §3.1.6 has the architect assist the owner with required filings. Build review time into the schedule; agency reviews often control the critical path.</p>` }
  ],
  tips: [
    "Bridging documents are prepared for the owner before a design-build contract; the design-builder's architect completes the design.",
    "The certificate of occupancy comes from the building official, not the architect.",
    "When an agency's interpretation changes after permit and contradicts an earlier ruling, the resulting redesign is an Additional Service (B101 §4.2.1.3)."
  ]
};

ARE.DEEP["pjm-changes"] = {
  sections: [
    { h: "Evaluating a scope change", html: `<p>Compare the request with the executed agreement, approved deliverables and documented assumptions. Identify the reason for the change: new owner requirements, unforeseen conditions, a regulatory change, or correction of an error. These causes do not necessarily have the same compensation consequences.</p><p>Estimate additional staff hours, consultant effort, schedule impacts and dependencies. Communicate the proposed scope, fee and schedule in writing and follow the agreement’s authorization procedure. Track the decision and revise the work plan only when appropriate.</p><p><b>Worked example:</b> A requested redesign requires 24 architect hours at $150/hour and 16 technician hours at $90/hour, plus a $1,200 consultant fee. The proposed incremental fee is $3,600 + $1,440 + $1,200 = $6,240, assuming no consultant markup or other expenses. This is a fee proposal, not automatic entitlement to payment.</p>` }
    ],
  tips: [
    "Watch the verb in the stem: \"before proceeding\" signals §4.2.1; \"to avoid delay in construction\" signals §4.2.2.",
    "Billing for an Additional Service after the fact without notice is the classic wrong answer.",
    "An owner-requested change to approved work may qualify as an Additional Service; distinguish changed scope from correction of the architect's own errors."
  ]
};
ARE.DEEP_TERMS.push(
  ["Scope creep", "Project management", "Gradual growth of the work through small requests that are not tied to added fee or schedule.", "pjm-changes"],
  ["Basic services", "Contracts", "The services in B101 Article 3 included in the base fee: SD, DD, CD, procurement and construction phase services.", "pjm-changes"],
  ["Written authorization", "Contracts", "The owner's written approval required before the architect performs §4.2.1 Additional Services.", "pjm-changes"]
);

ARE.DEEP["pjm-agreements"] = {
  sections: [
    ],
  tips: [
    "Liquidated damages are stated in the owner–contractor agreement, not in A201 or B101.",
    "The contract documents are the agreement, the conditions, the drawings, the specifications, addenda issued before signing and modifications issued after.",
    "Bidding requirements (invitation, instructions to bidders, bid forms) are not contract documents unless enumerated."
  ]
};
ARE.DEEP_TERMS.push(
  ["Guaranteed maximum price", "Contracts", "A ceiling on the owner's cost under a cost-plus-fee contract; the contractor pays costs above it except for approved changes.", "pjm-agreements"],
  ["Contract documents", "Contracts", "The agreement, general and supplementary conditions, drawings, specifications, addenda issued before execution and later modifications.", "pjm-agreements"],
  ["Liquidated damages", "Contracts", "A pre-agreed daily amount the contractor pays for late completion, set in the owner–contractor agreement.", "pjm-agreements"],
  ["Supplementary conditions", "Contracts", "Project-specific changes and additions to the general conditions.", "pjm-agreements"]
);
