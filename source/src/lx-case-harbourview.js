/* ============================================================
   PjM COMPLETION SPRINT: Harbourview Clinic fit-out, 12 coordinated exhibits (Claude, 2026-12-10)
   Extends the existing case (same id, same five questions cs-cl-1..5, same figures) and adds
   cs-cl-6..12. Every figure reconciles with the PjM lessons and tools (lx-pjm-b1/b2):
     fee $240,000 = architect's own $180,000 + consultants $60,000 (MEP $42,000 + structural $18,000)
     labor after 15% profit $153,000; CD 40% = $61,200 = 510 h × $120 blended cost rate
     staffing 30×200 + 160×140 + 200×110 + 120×90 = $61,200 (PJ.STAFF)
     network A..I weeks 9–20 (PJ.NET); critical path A–B–F–G
     week 14: PV 0.55×61,200 = 33,660; EV 0.45×61,200 = 27,540; AC 306 h = $36,720
       (18×200 + 96×140 + 120×110 + 72×90); about 60 h ($7,200) of it on pharmacy options
     pharmacy: 120 h × $120/0.85 = $16,941; MEP $6,000 × 1.10 = $6,600; total $23,541; B +2 weeks
   The agreement excerpts are a fictional project summary written in plain language, not AIA text.
   All names, places and figures are fictional.
   ============================================================ */
(function () {
const c = (ARE.CASES || []).find(x => x.id === "case-clinic"); if (!c) return;
const money = (n) => "$" + n.toLocaleString("en-US");
const R = c.resources;
const fee = R[0], status = R[1];
fee.id = "EX-07"; fee.name = "Fee and labor budget";
fee.html += `<table class="tbl"><thead><tr><th>Consultant (architect's)</th><th>Fee</th></tr></thead><tbody>
<tr><td>MEP engineer</td><td>${money(42000)}</td></tr><tr><td>Structural engineer</td><td>${money(18000)}</td></tr><tr><th>Total</th><th>${money(60000)}</th></tr></tbody></table>
<p style="font-size:.85rem">Reimbursable expenses are billed separately at cost and are not part of the stipulated sum (EX-02).</p>`;
status.id = "EX-04"; status.name = "Schedule and week-14 status report";
status.html = `<table class="tbl"><thead><tr><th>Phase</th><th>Weeks</th></tr></thead><tbody>
<tr><td>Schematic design</td><td>1–4 (complete)</td></tr><tr><td>Design development</td><td>5–8 (complete, signed off by the owner)</td></tr>
<tr><td>Construction documents, permit and bidding</td><td>9–20 (network in EX-05)</td></tr><tr><td>Contract award</td><td>21</td></tr><tr><td>Construction (CA)</td><td>from week 22, about 26 weeks</td></tr></tbody></table>` + status.html + `
<table class="tbl"><thead><tr><th>CD labor to date, by role</th><th>Hours</th><th>Cost rate</th><th>Cost</th></tr></thead><tbody>
<tr><td>Principal</td><td>18</td><td>$200</td><td>${money(3600)}</td></tr><tr><td>Project architect</td><td>96</td><td>$140</td><td>${money(13440)}</td></tr>
<tr><td>Architect</td><td>120</td><td>$110</td><td>${money(13200)}</td></tr><tr><td>Designer</td><td>72</td><td>$90</td><td>${money(6480)}</td></tr>
<tr><th>Total</th><th>306</th><th></th><th>${money(36720)}</th></tr></tbody></table>
<p style="font-size:.85rem">Reported % complete measures the base CD scope only. Activity status: A complete; B, C and E in progress.</p>`;

const overview = { id: "EX-01", name: "Project overview", html: `<table class="tbl"><tbody>
<tr><th>Project</th><td>Harbourview Clinic: interior fit-out of 9,000 sf on the second floor of an existing two-storey building (fictional)</td></tr>
<tr><th>Owner</th><td>Harbourview Health Partners (a private clinic group)</td></tr>
<tr><th>Program</th><td>12 exam rooms, 2 procedure rooms, reception and waiting, staff areas. No pharmacy in the signed program.</td></tr>
<tr><th>Delivery</th><td>Design-bid-build, one general contractor, stipulated-sum construction contract</td></tr>
<tr><th>Construction budget</th><td>${money(2400000)} (owner's figure)</td></tr>
<tr><th>Architect's agreement</th><td>Stipulated sum ${money(240000)} for basic services (EX-02, EX-07)</td></tr>
<tr><th>Today</th><td>End of week 14. You are the project manager; the principal has asked for a status review.</td></tr></tbody></table>` };
const agreement = { id: "EX-02", name: "Owner–architect agreement: summary of key terms", html: `<p style="font-size:.85rem">Plain-language summary of this project's agreement prepared for the case. It is not the text of any standard form.</p>
<ol>
<li><b>Basic services.</b> Schematic design through construction administration for the program in EX-01, including the architect's MEP and structural engineering (EX-08).</li>
<li><b>Compensation.</b> Stipulated sum of ${money(240000)} for basic services. Reimbursable expenses at cost, billed separately.</li>
<li><b>Additional services.</b> Services not in the basic services, including program changes after design development sign-off, require the owner's written authorization before the architect performs them. They are paid at the architect's billing rates (blended labor cost rate ÷ (1 − 0.15)) plus consultant fees with a 10% markup.</li>
<li><b>Notice.</b> The architect shall notify the owner in writing promptly when it believes a request is an additional service, stating the expected fee and schedule effect.</li>
<li><b>Owner's information.</b> The owner provides the existing-conditions survey and a hazardous-materials report through its own consultants. The architect may rely on them but shall report errors it notices.</li>
<li><b>Schedule.</b> The architect performs to the schedule in EX-04, adjusted for authorized changes and delays it does not cause.</li>
</ol>` };
const scope = { id: "EX-03", name: "Scope of services", html: `<table class="tbl"><thead><tr><th>Included</th><th>Excluded (additional services if requested)</th></tr></thead><tbody>
<tr><td>Program in EX-01; one layout option in SD, refined in DD</td><td>Program changes after DD sign-off</td></tr>
<tr><td>MEP and structural engineering by the architect's consultants</td><td>Hazardous-materials abatement design (owner's consultant)</td></tr>
<tr><td>Permit drawings and specifications; one bid package</td><td>Multiple bid packages or phased permits</td></tr>
<tr><td>Bidding assistance; CA for 26 weeks, one site visit a week</td><td>Furniture selection; LEED certification; CA beyond 26 weeks</td></tr></tbody></table>` };
const net = { id: "EX-05", name: "CD, permit and bid network", html: `<table class="tbl"><thead><tr><th>Activity</th><th>Description</th><th>Weeks</th><th>Predecessors</th></tr></thead><tbody>
${(ARE.PJ && ARE.PJ.NET || []).map(a => `<tr><td>${a.id}</td><td>${a.t}</td><td>${a.d}</td><td>${a.p.join(", ") || "—"}</td></tr>`).join("")}</tbody></table>
<p style="font-size:.85rem">Week 1 of the network is project week 9. The plan finishes permit review and bidding at the end of week 20.</p>` };
const staff = { id: "EX-06", name: "CD staffing plan", html: `<table class="tbl"><thead><tr><th>Role</th><th>Planned hours</th><th>Cost rate</th><th>Labor cost</th></tr></thead><tbody>
${(ARE.PJ && ARE.PJ.STAFF || []).map(([t, h, r]) => `<tr><td>${t}</td><td>${h}</td><td>$${r}</td><td>${money(h * r)}</td></tr>`).join("")}
<tr><th>Total</th><th>510</th><th>$120 blended</th><th>${money(61200)}</th></tr></tbody></table>
<p style="font-size:.85rem">Cost rates are salary plus overhead, with no profit. Billing rates for additional services follow EX-02, item 3.</p>` };
const consult = { id: "EX-08", name: "Consultant responsibilities", html: `<table class="tbl"><thead><tr><th>Consultant</th><th>Hired by</th><th>Responsible for</th><th>Coordinates with</th></tr></thead><tbody>
<tr><td>MEP engineer</td><td>Architect</td><td>HVAC, plumbing, electrical design; rooftop-unit selection and locations</td><td>Architect; structural engineer</td></tr>
<tr><td>Structural engineer</td><td>Architect</td><td>Supports for new rooftop units; floor openings</td><td>Architect; MEP engineer</td></tr>
<tr><td>Land surveyor</td><td>Owner</td><td>Existing-conditions survey (delivered week 2)</td><td>Architect, through the owner</td></tr>
<tr><td>Hazardous-materials consultant</td><td>Owner</td><td>Hazardous-materials report; any abatement scope and design</td><td>Owner; architect for coordination</td></tr></tbody></table>` };
const corr = { id: "EX-09", name: "Correspondence and notes", html: `<div class="stack" style="gap:.6rem;font-size:.9rem">
<div><b>Week 10, site walk notes (project architect).</b> Owner's operations lead asked to "add a small pharmacy near reception" and to see two layout options. PA said the team would "take a look". No follow-up letter sent.</div>
<div><b>Week 12, owner email.</b> "Thanks for the pharmacy sketches. Please keep going with option 2. Also, would CM at risk get us an earlier price and an earlier start? The pharmacy may slow things down."</div>
<div><b>Week 13, MEP engineer email.</b> "The pharmacy needs a separate exhaust and a dedicated circuit. Our fee to add it is ${money(6000)}. It will add 2 weeks to our design and coordination (activity B)."</div>
<div><b>Week 14, timesheet note (PA).</b> "About 60 of the CD hours to date were spent on the pharmacy options, charged to the base CD code."</div>
<div><b>Week 14, hazardous-materials report (owner's consultant).</b> "Floor tile in the area proposed for the pharmacy contains asbestos."</div></div>` };
const change = { id: "EX-10", name: "Proposed scope change: pharmacy (draft inputs)", html: `<table class="tbl"><tbody>
<tr><th>Description</th><td>Add a pharmacy near reception (layout option 2), with separate exhaust and a dedicated circuit</td></tr>
<tr><th>Architect effort (estimate)</th><td>120 hours at the blended labor cost rate (EX-06)</td></tr>
<tr><th>MEP engineer</th><td>${money(6000)} quote (EX-09)</td></tr>
<tr><th>Schedule</th><td>MEP design and coordination (activity B) grows from 5 to 7 weeks (EX-09)</td></tr>
<tr><th>Status</th><td>Draft. Fee not yet calculated; not yet sent to the owner.</td></tr></tbody></table>` };
const risk = { id: "EX-11", name: "Risk register (updated week 8)", html: `<table class="tbl"><thead><tr><th>ID</th><th>Risk</th><th>Likelihood / impact</th><th>Response</th><th>Owner</th></tr></thead><tbody>
<tr><td>R-01</td><td>Permit review takes longer than 4 weeks</td><td>Medium / high</td><td>Pre-application meeting with the building department in week 9 (mitigate)</td><td>PM</td></tr>
<tr><td>R-02</td><td>Hidden conditions in the existing building</td><td>Medium / medium</td><td>Owner carries a construction contingency (accept, owner)</td><td>Owner</td></tr>
<tr><td>R-03</td><td>Owner requests changes without authorization</td><td>High / high</td><td>Confirm every request in writing within 2 business days and track it under its own code (mitigate)</td><td>PM</td></tr>
<tr><td>R-04</td><td>Errors in consultant drawings</td><td>Medium / high</td><td>Consultant agreements require professional liability insurance of ${money(1000000)} per claim (transfer)</td><td>Principal</td></tr>
<tr><td>R-05</td><td>Rooftop-unit supports not coordinated with ductwork</td><td>Medium / medium</td><td>Coordination check at 50% CD and the QC review set (mitigate)</td><td>PA</td></tr></tbody></table>` };
const qa = { id: "EX-12", name: "Quality documents: QC plan and log", html: `<table class="tbl"><thead><tr><th>Check</th><th>When</th><th>Reviewer</th></tr></thead><tbody>
<tr><td>DD sign-off review</td><td>Week 8 (done)</td><td>Principal</td></tr><tr><td>50% CD coordination check</td><td>Week 13 (done)</td><td>PA, both engineers</td></tr>
<tr><td>QC review set (activity F)</td><td>Week 16 as planned</td><td>Principal (not on the team)</td></tr></tbody></table>
<table class="tbl"><thead><tr><th>Log item</th><th>Found</th><th>Finding</th><th>Status</th></tr></thead><tbody>
<tr><td>QC-07</td><td>Week 13</td><td>Structural drawings show supports for two rooftop units 1.2 m south of where the MEP drawings place them</td><td>Open: no action assigned</td></tr>
<tr><td>QC-08</td><td>Week 13</td><td>Door hardware groups missing for 4 doors</td><td>Closed week 14</td></tr></tbody></table>` };

c.resources = [overview, agreement, scope, status, net, staff, fee, consult, corr, change, risk, qa];
Object.assign(c, {
  title: "Harbourview Clinic fit-out: project ledger",
  brief: "You are project manager on a 9,000 sf clinic interior fit-out under a stipulated-sum agreement. It is the end of week 14. The principal has asked for a status review covering budget, schedule, scope, consultants, risk and quality.",
  meta: { type: "Interior fit-out, existing building", location: "Fictional", phase: "Construction documents (week 14)", owner: "Harbourview Health Partners", budget: "Fee " + money(240000) + "; construction " + money(2400000), schedule: "CDs, permit and bidding weeks 9–20",
    objectives: ["pjm-2.1", "pjm-2.2", "pjm-3.1", "pjm-3.4", "pjm-4.1", "pjm-4.2", "pjm-5.2", "pjm-5.3"], concepts: ["earned-value", "critical-path", "scope-change"],
    verify: { s: "internal", d: "2026-12-10", note: "every figure recomputed across all exhibits and against the PjM tools; fictional data" }, hist: [{ d: "2026-12-10", n: "PjM sprint: 12 coordinated exhibits and questions 6–12 added; questions 1–5 and their figures kept" }] }
});
const EX = { "cs-cl-1": ["EX-07"], "cs-cl-2": ["EX-07", "EX-06"], "cs-cl-3": ["EX-04", "EX-07"], "cs-cl-4": ["EX-04"], "cs-cl-5": ["EX-09", "EX-02", "EX-03"] };
c.questions.forEach(q => { if (EX[q.id]) q.ex = EX[q.id]; });

const REV = { s: "internal", by: "Claude (AI), PjM completion sprint", d: "2026-12-10", note: "figures recomputed from the exhibits; fictional case" };
const H = [{ d: "2026-12-10", n: "Written for the PjM completion sprint" }];
c.questions.push(
  { id: "cs-cl-6", type: "mc", diff: 3, lvl: 3, obj: "pjm-2.2", ex: ["EX-05", "EX-09", "EX-04"], fmt: "Case study",
    q: "If the pharmacy is authorized as the MEP engineer describes, when will permit review be complete?",
    opts: ["End of week 22", "End of week 20, because B has float", "End of week 21", "End of week 24"], ans: 0,
    why: ["Correct. B is on the critical path A–B–F–G with zero float, so its 2 added weeks move the finish from week 20 to week 22.", "B has no float; C, E, H and I do.", "The whole 2 weeks pass through: no other activity absorbs them.", "This adds the 2 weeks twice."],
    explain: "Find the critical path before judging a delay. Only delays beyond an activity's total float move the finish.",
    steps: ["Forward pass (EX-05): A 0–2, B 2–7, F 7–8, G 8–12: 12 weeks, ending week 20", "B is critical (total float 0)", "B = 7 weeks: finish 14 network weeks = <b>end of week 22</b>"], principle: "A delay to a critical activity delays the project by the same amount.", verify: REV, hist: H },
  { id: "cs-cl-7", type: "mc", diff: 3, lvl: 2, obj: "pjm-4.2", ex: ["EX-10", "EX-02", "EX-06"], fmt: "Case study",
    q: "Using the agreement's terms, what additional-service fee should the change proposal state for the pharmacy?",
    opts: ["About $23,541", "About $20,400", "About $22,941", "About $16,941"], ans: 0,
    why: ["Correct. 120 h × ($120 ÷ 0.85 = $141.18) = $16,941, plus MEP $6,000 × 1.10 = $6,600.", "This prices the hours at cost, with no profit and no consultant markup.", "This leaves out the 10% consultant markup.", "This is the architect's labor only, with no consultant fee."],
    explain: "Additional services are charged at billing rates, which include profit, plus consultant fees with the agreed markup (EX-02, item 3).",
    steps: ["Billing rate = $120 ÷ (1 − 0.15) = $141.18/h", "Labor = 120 × 141.18 = $16,941", "MEP = 6,000 × 1.10 = $6,600", "Fee = <b>$23,541</b>, with 2 weeks of schedule effect"], principle: "Price added scope at billing rates, not cost rates.", verify: REV, hist: H },
  { id: "cs-cl-8", type: "mc", diff: 3, lvl: 3, obj: "pjm-4.1", ex: ["EX-04", "EX-09"], fmt: "Case study",
    q: "About 60 of the hours to date were pharmacy work charged to the base CD code. If those hours are taken out, what is the CPI for the base CD scope, and what does it show?",
    opts: ["About 0.93: most of the overrun comes from unauthorized scope, not from the base work", "0.75: moving the hours changes nothing", "About 1.07: the base work is under budget", "About 0.82: the same as the schedule performance index"], ans: 0,
    why: ["Correct. 60 h × $120 = $7,200; base AC = 36,720 − 7,200 = 29,520; CPI = 27,540 ÷ 29,520 ≈ 0.93.", "The 0.75 mixes pharmacy hours into base-scope cost.", "This divides AC by EV instead of EV by AC.", "SPI (0.82) measures schedule, not cost."],
    explain: "Earned value is only as good as the cost coding. Charging out-of-scope work to the base code makes the base work look worse and hides the scope change.",
    steps: ["Pharmacy cost = 60 × $120 = $7,200", "Base AC = 36,720 − 7,200 = $29,520", "EV = 0.45 × 61,200 = $27,540", "CPI = 27,540 ÷ 29,520 = <b>0.93</b>"], principle: "Track changed scope under its own code from the first hour.", verify: REV, hist: H },
  { id: "cs-cl-9", type: "mc", diff: 2, lvl: 2, obj: "pjm-3.4", ex: ["EX-09", "EX-08", "EX-02", "EX-03"], fmt: "Case study",
    q: "The owner's hazardous-materials report finds asbestos in the floor tile where the pharmacy would go. What should the architect do?",
    opts: ["Tell the owner in writing, note that abatement scope and design belong to the owner's consultant, and coordinate the pharmacy layout with its findings", "Have the MEP engineer design the abatement, since the pharmacy affects its systems", "Design the abatement in the architect's own drawings as part of basic services", "Ignore it until construction, when the contractor will handle it"], ans: 0,
    why: ["Correct. The owner retained the hazardous-materials consultant (EX-08); abatement design is excluded from the architect's scope (EX-03). The architect reports and coordinates.", "The MEP engineer is the architect's consultant and abatement is outside both their scopes.", "Abatement design is excluded from the basic services (EX-03).", "Known hazardous materials must be dealt with before bidding, not left to the contractor."],
    explain: "Who hired a consultant decides who manages it. The architect coordinates with the owner's consultants' information but does not take over their scope.",
    principle: "Follow the contracts: owner-retained consultants answer to the owner.", verify: REV, hist: H },
  { id: "cs-cl-10", type: "mc", diff: 2, lvl: 2, obj: "pjm-5.2", ex: ["EX-11"], fmt: "Case study",
    q: "Which entry in the risk register is a risk transfer?",
    opts: ["R-04: consultants must carry professional liability insurance", "R-01: pre-application meeting with the building department", "R-02: the owner carries a construction contingency", "R-05: coordination checks at 50% CD and the QC review set"], ans: 0,
    why: ["Correct. Insurance moves the financial consequence of the risk to another party.", "This reduces the likelihood or impact: mitigation.", "The owner accepts the risk and plans for it: acceptance.", "Checks reduce the chance of the error: mitigation."],
    explain: "The four common responses are avoid, transfer, mitigate and accept. Insurance and contract terms that shift consequences are transfers.",
    principle: "Name the response type before judging whether it fits the risk.", verify: REV, hist: H },
  { id: "cs-cl-11", type: "mc", diff: 3, lvl: 3, obj: "pjm-5.3", ex: ["EX-12", "EX-08", "EX-11", "EX-05"], fmt: "Case study",
    q: "QC-07, the rooftop-unit support conflict found at the 50% CD check, is still open with no action assigned. What should the project manager do?",
    opts: ["Assign it now: have the MEP and structural engineers agree one location, update the drawings, record it in the log and re-check before the QC review set", "Leave it for the QC review set in week 16, which is planned for this", "Let the contractor resolve it through an RFI during construction", "Ask the owner to choose between the two locations"], ans: 0,
    why: ["Correct. Both engineers are the architect's consultants (EX-08), so the architect must coordinate them. Fixing it now keeps the critical QC review set (F) to its one week.", "Deferring a known issue loads the one-week critical activity F and risks the permit date.", "Known coordination errors should not go to bid; RFIs cost the owner time and money.", "This is a technical coordination issue within the architect's team, not an owner decision."],
    explain: "The 50% CD check found the problem, as R-05 planned. Quality control only works if findings are assigned and closed.",
    principle: "A QC finding is not handled until someone owns it and it is closed.", verify: REV, hist: H },
  { id: "cs-cl-12", type: "mc", diff: 3, lvl: 3, obj: "pjm-3.1", ex: ["EX-09", "EX-01", "EX-02", "EX-03"], fmt: "Case study",
    q: "The owner asks whether switching to CM at risk would give an earlier price and start. What is the most appropriate response?",
    opts: ["Explain the trade-offs: an earlier guaranteed maximum price is possible, but it needs a new owner–CM agreement, changes to the architect's services and fee, and a price set on incomplete documents. The decision is the owner's", "Recommend the switch, because CM at risk is always faster and cheaper", "Say it is not possible once the CD phase has started", "Offer to hire the construction manager under the architect's agreement"], ans: 0,
    why: ["Correct. The architect advises on the trade-offs and the changes to its own agreement; the owner chooses the delivery method.", "No delivery method is better in general; CM at risk trades price certainty and overlap for other risks.", "Owners do change methods during design, with amended agreements.", "The construction manager contracts with the owner, not the architect."],
    explain: "A change of delivery method changes the contracts. The architect's role is to advise on consequences, including its own added services (EX-03 excludes multiple bid packages).",
    principle: "Advise on delivery methods by trade-offs, not by rank.", verify: REV, hist: H }
);
c.questions.forEach(q => { if (!q.ref && q.ex) q.ref = "Case exhibits " + q.ex.join(", ") + " (all figures come from the case)";
  if (!q.verify) q.verify = REV; if (!q.lvl) q.lvl = q.type === "calc" ? 2 : q.diff >= 3 ? 3 : 2; });
ARE.QLEVEL = ARE.QLEVEL || {};
Object.assign(ARE.QLEVEL, { "cs-cl-6": "analyze", "cs-cl-7": "apply", "cs-cl-8": "analyze", "cs-cl-9": "apply", "cs-cl-10": "apply", "cs-cl-11": "judge", "cs-cl-12": "judge" });
})();
