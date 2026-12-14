/* ============================================================
   PjM curriculum batch 2 (Claude, 2026-12-10): delivery methods, contractual relationships,
   quality management, change management.
   Contractual content describes the general structure of the AIA document families and common
   practice. It is qualified ("typically", "under the AIA forms") because obligations depend on the
   actual agreement and its edition; no clause text is reproduced and no clause numbers are added.
   ============================================================ */
(function () {
const L = (id) => (ARE.LESSONS || []).find(l => l.id === id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const PJ = ARE.PJ = ARE.PJ || {};
const WX = (o) => `<div class="wx"><div class="wx-h"><span class="eyebrow">Worked example</span><b>${o.title}</b></div>
<dl class="wx-g"><dt>Problem</dt><dd>${o.problem}</dd><dt>Given</dt><dd>${o.given}</dd><dt>Required</dt><dd>${o.required}</dd><dt>Assumptions</dt><dd>${o.assume}</dd><dt>Method</dt><dd>${o.method}</dd></dl>
<ol class="wx-steps">${o.steps.map(s => `<li>${s}</li>`).join("")}</ol>
<dl class="wx-g"><dt>Result</dt><dd>${o.result}</dd><dt>What it means</dt><dd>${o.interpret}</dd><dt>Common errors</dt><dd>${o.errors}</dd><dt>In practice</dt><dd>${o.practice}</dd></dl></div>`;

/* ---------- delivery-method comparison (no method is ranked) ---------- */
PJ.DM = {
  dbb: { n: "Design-bid-build", c: [["O", "A"], ["O", "C"]], adv: [],
    r: { contracts: "Two: owner–architect and owner–contractor.", design: "Architect's team completes the documents before bidding.", price: "Fixed when bids are received, after documents are complete.", schedule: "Sequential: design, then bid, then build. The longest overall, but each step is clear.", coordination: "Contractor input arrives late (at bidding or construction), so constructability questions surface as RFIs.", risk: "Owner holds the design risk toward the contractor; price competition is strong; changes after bidding are costly.", architect: "Architect is the owner's agent during construction (as the agreements define), separate from the builder." } },
  cma: { n: "CM as adviser", c: [["O", "A"], ["O", "CM"], ["O", "C"]], adv: [["CM", "A"], ["CM", "C"]],
    r: { contracts: "Owner–architect, owner–construction manager (advisory) and one or more owner–contractor agreements.", design: "Architect's team designs; the CM advises on cost, schedule and constructability.", price: "Set by each prime contract when bid; the CM does not guarantee price.", schedule: "Can be phased with multiple bid packages.", coordination: "CM coordinates trade contractors and schedules for the owner.", risk: "Owner keeps the cost risk; the CM's duty is advice and management.", architect: "Architect coordinates with the CM, whose role must be defined in both agreements to avoid overlap." } },
  cmar: { n: "CM at risk", c: [["O", "A"], ["O", "CM"]], adv: [["CM", "A"]],
    r: { contracts: "Owner–architect and owner–CM (who then holds the trade subcontracts).", design: "Architect's team designs; the CM gives preconstruction input during design.", price: "Typically a guaranteed maximum price (GMP), often set before documents are complete.", schedule: "Phased or fast-tracked work is common.", coordination: "Early contractor input on cost and constructability; packages are issued as the design develops.", risk: "Cost risk above the GMP moves to the CM within the GMP's scope; incomplete documents at GMP time lead to allowances, contingencies and later disputes over scope.", architect: "Architect must document for packages and for a GMP based on incomplete drawings, with clear assumptions." } },
  db: { n: "Design-build", c: [["O", "DB"]], adv: [["DB", "A"]],
    r: { contracts: "One owner–design-builder agreement; the architect is often the design-builder's consultant (or a partner).", design: "Design develops inside the design-builder's team, usually from the owner's criteria.", price: "Often set early, against the owner's criteria; adjusted through the agreement's change process.", schedule: "Usually the shortest overall; design and construction overlap.", coordination: "Design and construction are coordinated inside one team.", risk: "Single point of responsibility for the owner; less owner control over design detail unless the criteria are thorough.", architect: "The architect's client is usually the design-builder, not the owner; duties to the owner come through that arrangement." } },
  ipd: { n: "Integrated project delivery", c: [["O", "A"], ["O", "C"], ["A", "C"]], adv: [],
    r: { contracts: "A multi-party agreement (or closely linked agreements) among owner, architect and builder.", design: "Shared from the start by the core team.", price: "Target cost set jointly; shared savings or overruns as the agreement defines.", schedule: "Collaborative; overlap is planned.", coordination: "Highest early involvement of all parties.", risk: "Risk and reward shared; requires trust, experienced parties and a well-drafted agreement.", architect: "The architect is one of several parties with shared goals, which changes the usual lines of responsibility." } }
};
PJ.DM_ROWS = [["contracts", "Contracts the owner holds"], ["design", "Who designs, and how"], ["price", "When price is set"], ["schedule", "Schedule"], ["coordination", "Coordination and constructability"], ["risk", "Who carries which risk"], ["architect", "The architect's position"]];
const POS = { O: [80, 40], A: [80, 150], C: [300, 40], CM: [300, 95], DB: [300, 40] };
const NAME = { O: "Owner", A: "Architect", C: "Contractor", CM: "CM", DB: "Design-builder" };
PJ.dmSvg = (k) => { const m = PJ.DM[k]; const parties = [...new Set(m.c.flat().concat(m.adv.flat()))];
  const pos = Object.assign({}, POS, k === "ipd" ? { C: [300, 150] } : {}, k === "cmar" ? { CM: [300, 40] } : {});
  const ln = (a, b, cls) => { const [x1, y1] = pos[a], [x2, y2] = pos[b]; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}"/>`; };
  return `<svg viewBox="0 0 380 190" role="img" aria-label="${esc(m.n)}: contracts ${m.c.map(([a, b]) => NAME[a] + "–" + NAME[b]).join(", ")}${m.adv.length ? "; working relationships " + m.adv.map(([a, b]) => NAME[a] + "–" + NAME[b]).join(", ") : ""}."><g class="dg-text" font-size="12">
${m.c.map(([a, b]) => ln(a, b, "pj-k")).join("")}${m.adv.map(([a, b]) => ln(a, b, "pj-adv")).join("")}
${parties.map(p => { const [x, y] = pos[p]; return `<rect x="${x - 55}" y="${y - 16}" width="110" height="32" rx="4" class="pj-party"/><text x="${x}" y="${y + 4}" text-anchor="middle">${NAME[p]}</text>`; }).join("")}
<line x1="200" y1="176" x2="226" y2="176" class="pj-k"/><text x="232" y="180" font-size="10">contract</text><line x1="290" y1="176" x2="316" y2="176" class="pj-adv"/><text x="320" y="180" font-size="10">working link</text></g></svg>`; };
const dmState = { a: "dbb", b: "cmar" };
PJ.renderDm = (el) => { const A = PJ.DM[dmState.a], B = PJ.DM[dmState.b];
  const sel = (k) => `<select data-pjdm="${k}" aria-label="Delivery method ${k === "a" ? "1" : "2"}">${Object.entries(PJ.DM).map(([id, m]) => `<option value="${id}" ${dmState[k] === id ? "selected" : ""}>${esc(m.n)}</option>`).join("")}</select>`;
  el.innerHTML = `<div class="ix-h"><span class="eyebrow">Interactive · delivery methods</span><h4>Compare two delivery methods</h4><p class="muted">No method is best in general. Each trades schedule, price certainty, owner control and risk differently; the right one depends on the owner and the project.</p></div>
<div class="row">${sel("a")} <span class="muted">compared with</span> ${sel("b")}</div>
<div class="grid g2" style="gap:var(--s3)"><figure class="figure" tabindex="0" role="region" aria-label="${esc(A.n)} relationships">${PJ.dmSvg(dmState.a)}<figcaption class="muted">${esc(A.n)}</figcaption></figure><figure class="figure" tabindex="0" role="region" aria-label="${esc(B.n)} relationships">${PJ.dmSvg(dmState.b)}<figcaption class="muted">${esc(B.n)}</figcaption></figure></div>
<div class="scroll" tabindex="0" role="region" aria-label="Comparison table"><table class="tbl pj-tbl"><thead><tr><th scope="col"></th><th scope="col">${esc(A.n)}</th><th scope="col">${esc(B.n)}</th></tr></thead><tbody>${PJ.DM_ROWS.map(([k, t]) => `<tr><th scope="row">${t}</th><td>${esc(A.r[k])}</td><td>${esc(B.r[k])}</td></tr>`).join("")}</tbody></table></div>
<p class="muted" style="font-size:var(--t-xs)">General patterns under the AIA document families and common practice. The actual agreement and its edition decide each party's obligations.</p>`; };
document.addEventListener("change", (e) => { const t = e.target; if (!t.dataset || !t.dataset.pjdm) return; dmState[t.dataset.pjdm] = t.value; const host = t.closest("[data-pjx]"); PJ.renderDm(host); setTimeout(() => { const n = host.querySelector(`[data-pjdm="${t.dataset.pjdm}"]`); if (n) n.focus(); }, 0); });
const prevAfter = ARE.AFTER; ARE.AFTER = (h) => { if (prevAfter) prevAfter(h); document.querySelectorAll('[data-pjx="dm"]').forEach(PJ.renderDm); };

/* ---------- static teaching diagrams ---------- */
const teamSvg = `<svg viewBox="0 0 640 260" role="img" aria-label="Design-bid-build contract map for Harbourview Clinic: the owner holds agreements with the architect and with the contractor, and separately hires a surveyor and a hazardous-materials consultant. The architect holds agreements with the MEP and structural engineers. The contractor holds subcontracts. There is no contract between the architect and the contractor."><g class="dg-text" font-size="12">
<rect x="250" y="14" width="140" height="34" rx="4" class="pj-party"/><text x="320" y="36" text-anchor="middle" font-weight="700">Owner</text>
<rect x="60" y="110" width="150" height="34" rx="4" class="pj-party"/><text x="135" y="132" text-anchor="middle">Architect</text>
<rect x="430" y="110" width="150" height="34" rx="4" class="pj-party"/><text x="505" y="132" text-anchor="middle">Contractor</text>
<rect x="250" y="70" width="140" height="28" rx="4" class="pj-party"/><text x="320" y="89" text-anchor="middle" font-size="11">Owner's consultants</text>
<rect x="10" y="205" width="110" height="30" rx="4" class="pj-party"/><text x="65" y="224" text-anchor="middle" font-size="11">MEP engineer</text>
<rect x="140" y="205" width="110" height="30" rx="4" class="pj-party"/><text x="195" y="224" text-anchor="middle" font-size="11">Structural eng.</text>
<rect x="450" y="205" width="110" height="30" rx="4" class="pj-party"/><text x="505" y="224" text-anchor="middle" font-size="11">Subcontractors</text>
<line x1="290" y1="48" x2="160" y2="110" class="pj-k"/><line x1="350" y1="48" x2="480" y2="110" class="pj-k"/><line x1="320" y1="48" x2="320" y2="70" class="pj-k"/>
<line x1="110" y1="144" x2="65" y2="205" class="pj-k"/><line x1="160" y1="144" x2="195" y2="205" class="pj-k"/><line x1="505" y1="144" x2="505" y2="205" class="pj-k"/>
<line x1="210" y1="127" x2="430" y2="127" class="pj-adv"/><text x="320" y="122" text-anchor="middle" font-size="10">no contract: duties run through each one's agreement with the owner</text>
<text x="320" y="112" text-anchor="middle" font-size="10">(surveyor, hazardous materials)</text></g></svg>`;
const qaSvg = `<svg viewBox="0 0 640 200" role="img" aria-label="Quality assurance sets the process before work starts: standards, checklists, staffing and review schedule. Quality control checks the work at milestones: DD review, 50 percent CD coordination check, the QC review set and constructability review. Findings feed back to the team and update the standards."><g class="dg-text" font-size="12">
<rect x="20" y="30" width="250" height="120" rx="6" class="dg-soft"/><text x="145" y="52" text-anchor="middle" font-weight="700">Quality assurance (the process)</text>
<text x="34" y="78">• Office standards and checklists</text><text x="34" y="98">• Right people on the team</text><text x="34" y="118">• Review dates in the work plan</text><text x="34" y="138">• Who checks what</text>
<rect x="370" y="30" width="250" height="120" rx="6" class="dg-accent2"/><text x="495" y="52" text-anchor="middle" font-weight="700">Quality control (the checks)</text>
<text x="384" y="78">• DD sign-off review</text><text x="384" y="98">• 50% CD coordination check</text><text x="384" y="118">• QC review set (activity F)</text><text x="384" y="138">• Constructability review</text>
<path d="M270 70 H370" class="dg-leader" marker-end="url(#qaA)"/><path d="M370 120 C320 180 300 180 270 120" class="dg-leader" fill="none" marker-end="url(#qaA)"/>
<defs><marker id="qaA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="currentColor"/></marker></defs>
<text x="320" y="62" text-anchor="middle" font-size="11">plans the checks</text><text x="320" y="190" text-anchor="middle" font-size="11">findings improve the process</text></g></svg>`;
const chgSvg = `<svg viewBox="0 0 660 210" role="img" aria-label="Change management: a request arrives; decide whether it changes scope; if not, proceed within the agreement; if it does, notify the owner in writing with fee and schedule effects before doing the work; on written authorization, revise the work plan and schedule and track the hours separately; without authorization, do not proceed and record the decision."><g class="dg-text" font-size="11">
<defs><marker id="chA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="currentColor"/></marker></defs>
<rect x="10" y="80" width="100" height="44" rx="4" class="pj-party"/><text x="60" y="100" text-anchor="middle">Request</text><text x="60" y="114" text-anchor="middle" font-size="10">(owner, consultant, AHJ)</text>
<polygon points="190,60 250,102 190,144 130,102" class="dg-soft" stroke="currentColor" stroke-width=".8"/><text x="190" y="99" text-anchor="middle">Changes</text><text x="190" y="112" text-anchor="middle">scope?</text>
<rect x="140" y="166" width="100" height="34" rx="4" class="pj-party"/><text x="190" y="187" text-anchor="middle" font-size="10">No: proceed</text>
<rect x="280" y="74" width="130" height="56" rx="4" class="dg-accent2"/><text x="345" y="96" text-anchor="middle">Written notice:</text><text x="345" y="110" text-anchor="middle" font-size="10">scope, fee, schedule</text><text x="345" y="122" text-anchor="middle" font-size="10">before doing the work</text>
<polygon points="470,60 530,102 470,144 410,102" class="dg-soft" stroke="currentColor" stroke-width=".8"/><text x="470" y="99" text-anchor="middle">Owner</text><text x="470" y="112" text-anchor="middle">authorizes?</text>
<rect x="550" y="40" width="104" height="56" rx="4" class="pj-party"/><text x="602" y="60" text-anchor="middle" font-size="10">Yes: revise work</text><text x="602" y="73" text-anchor="middle" font-size="10">plan and schedule;</text><text x="602" y="86" text-anchor="middle" font-size="10">track hours apart</text>
<rect x="550" y="120" width="104" height="44" rx="4" class="pj-party"/><text x="602" y="138" text-anchor="middle" font-size="10">No: don't proceed;</text><text x="602" y="151" text-anchor="middle" font-size="10">record the decision</text>
<path d="M110 102 H130" class="dg-leader" marker-end="url(#chA)"/><path d="M190 144 V166" class="dg-leader" marker-end="url(#chA)"/><path d="M250 102 H280" class="dg-leader" marker-end="url(#chA)"/><path d="M410 102 H410" class="dg-leader"/><path d="M530 90 L550 72" class="dg-leader" marker-end="url(#chA)"/><path d="M530 114 L550 136" class="dg-leader" marker-end="url(#chA)"/>
<text x="263" y="96" font-size="9">yes</text><text x="196" y="160" font-size="9">no</text></g></svg>`;

/* ---------- lessons ---------- */
const con = L("pjm-contracts");
if (con) { con.body += `
<h3 id="pjc-map">Who is in contract with whom</h3>
<p>Most project-management questions about agreements come down to one question: who owes what to whom? The answer follows the contracts. On a design-bid-build project like Harbourview Clinic, the architect's consultants (MEP and structural) contract with the architect, so the architect manages and pays them and answers to the owner for their work. Consultants the owner hires directly, such as a land surveyor or a hazardous-materials consultant, contract with the owner: the architect coordinates with their information but does not manage them or vouch for it. The contractor contracts with the owner. The architect and the contractor have no contract with each other, yet the owner–contractor general conditions give the architect defined roles during construction. Those roles exist only as far as the agreements say.</p>
<figure class="figure lfig" id="pjc-fig">${teamSvg}<figcaption>Harbourview Clinic contract map (design-bid-build). Solid lines are contracts.</figcaption></figure>
<p>Why it matters in practice: when the MEP engineer is late, it is the architect's problem with the owner, because the engineer is the architect's consultant. When the owner's surveyor is wrong, the architect is generally entitled to rely on information the owner provides, though it should still raise errors it notices. When the contractor asks for direction, the architect answers within its role under the agreements, for example by interpreting the documents, not by directing means and methods.</p>
<div class="pjx ix" data-pjx="dm"></div>`;
  con.mistakes = (con.mistakes || []).concat(["Assuming the architect manages consultants the owner hired directly.", "Treating the architect and contractor as contract partners; their duties run through their separate agreements with the owner."]);
  con.minutes = Math.max(con.minutes || 0, 35); }
const qm = L("pjm-quality");
if (qm) { qm.body += `
<h3 id="pjq-cycle">Quality is planned before it is checked</h3>
<p>Quality assurance and quality control are easy to mix up because both aim at good documents. The difference is timing and target. Quality assurance shapes the process before and during the work: office standards, checklists, the right people, and review dates written into the work plan. Quality control checks the product at set points and catches what the process missed. A firm with only QC finds errors late and fixes them expensively; a firm with only QA trusts its process without checking it worked.</p>
<figure class="figure lfig" id="pjq-fig">${qaSvg}<figcaption>QA plans the checks; QC carries them out; findings improve the process.</figcaption></figure>
<p>On Harbourview Clinic the QC review set is a scheduled activity (F in the network): one week between the end of the MEP, architectural and structural work and the permit and bid issues. Treating it as a schedule activity, not as something that happens if there is time, is itself a QA decision. Because F is on the critical path, cutting it to recover time moves the risk straight into the permit review and bidding, where errors cost more.</p>
${WX({ title: "A coordination conflict at the QC review set", problem: "At the QC review set, the reviewer finds that the structural drawings show new steel supports for two rooftop units where the MEP drawings show the units 1.2 m (4 ft) further north, over an existing beam that the structural engineer has not checked.", given: "Activity F (1 week) is critical. The permit set is due at the end of F. MEP and structural engineers are the architect's consultants.", required: "What to do, and what it says about the process.", assume: "No change in the owner's program; both consultants can respond within the week.", method: "Treat it as a QC finding: identify the governing discipline, coordinate a single solution, document it, and trace why it was missed.",
  steps: ["Hold a coordination call with both engineers: the unit location follows the mechanical layout unless there is a structural reason against it.", "The structural engineer checks the existing beam or moves the supports; the architect updates the roof plan so all three disciplines show one location.", "Record the resolution in the QC log and the meeting minutes; re-check the affected sheets before issue.", "Trace the cause: the units moved after the structural drawings were issued for coordination, and no one re-checked. Add a rule to the checklist: equipment relocations trigger a structural re-check."],
  result: "The conflict is fixed before the permit set, within activity F.", interpret: "The QC check worked; the QA process had a gap (no trigger for re-checks after relocations), which the finding closes.",
  errors: "Picking one consultant's drawing and issuing anyway; leaving the fix to an RFI during construction; fixing the drawing without changing the process.",
  practice: "Because the consultants work for the architect, coordinating them is the architect's responsibility to the owner." })}`;
  qm.mistakes = (qm.mistakes || []).concat(["Calling a drawing check \"quality assurance\": checking the product is quality control.", "Cutting a scheduled review to recover time; on the critical path, it moves risk into permitting and bidding."]);
  qm.minutes = Math.max(qm.minutes || 0, 35); }
const ch = L("pjm-changes");
if (ch) { ch.body += `
<h3 id="pjch-flow">A change process that protects the owner and the firm</h3>
<p>Scope creep rarely arrives as a formal request. It comes as "while you're at it" at a site walk, an extra option in a meeting, a consultant's design change. The process below turns each of those into a decision the owner makes knowingly, before the work is done. Under the AIA owner–architect agreements, services beyond the basic services are handled as supplemental or additional services, with notice and owner authorization; the exact steps and any time limits depend on the agreement and its edition.</p>
<figure class="figure lfig" id="pjch-fig">${chgSvg}<figcaption>Change management: decide whether it is a scope change, then give written notice before doing the work.</figcaption></figure>
${WX({ title: "Pricing the Harbourview pharmacy request", problem: "In week 10 the owner asks, at a site walk, to add a pharmacy and to see two layout options. Price the change and state its schedule effect so the owner can decide.", given: "Estimated added architect effort 120 h. Blended cost rate $120/h; target profit 15% of the fee for this work. MEP engineer quotes $6,000; the architect marks up consultant fees 10%. Schedule: the MEP design (activity B) grows from 5 to 7 weeks.", required: "Additional service fee and schedule effect.",
  assume: "Fee charged at billing rates (cost rate ÷ (1 − profit share)); no reimbursables; the owner's program does not change otherwise.", method: "Labor fee = hours × billing rate; consultant fee = quote × 1.10; schedule effect from the CPM network.",
  steps: ["Billing rate = $120 ÷ 0.85 = <b>$141.18/h</b> (this time profit is added, because it is a fee to be charged).", "Architect labor = 120 × $141.18 = <b>$16,941</b>.", "MEP = $6,000 × 1.10 = <b>$6,600</b>.", "Fee = $16,941 + $6,600 = <b>$23,541</b>.", "Schedule: B is critical, so 2 more weeks on B moves the CD, permit and bid completion from week 20 to week 22 (see the critical path section)."],
  result: "About $23,500 and 2 weeks, to be authorized in writing before the work proceeds.", interpret: "The week-14 overrun in the case (CPI 0.75) shows what happens when this step is skipped: the work gets done anyway and comes out of the base fee.",
  errors: "Pricing at the cost rate (no profit on extra work); leaving out the consultant; reporting the fee but not the schedule effect; waiting until the end of the phase to raise it.",
  practice: "Confirm the request in writing the same day, even if pricing takes longer, and track the work separately from the base scope from the start." })}`;
  ch.mistakes = (ch.mistakes || []).concat(["Doing requested work first and asking for the fee later.", "Treating every change as additional services: some are within the basic services or the project's design development."]);
  ch.minutes = Math.max(ch.minutes || 0, 35); }
const ag = L("pjm-agreements");
if (ag) { ag.body += `
<h3 id="pjag-why">Why the owner–contractor agreement matters to the architect</h3>
<p>The architect does not sign the owner–contractor agreement, but the architect's construction-phase duties are written into it and its general conditions: reviewing submittals, answering requests for information, evaluating applications for payment, observing the work, certifying completion. Under the AIA families those documents are coordinated with the owner–architect agreement, so a change to one (for example, an owner who edits the general conditions) can give the architect duties its own agreement does not cover, or remove ones it expects to perform. Reading both together is part of project management.</p>
<p>The delivery method changes the agreement the owner signs with the builder, and with it the architect's position. The comparison below shows the differences side by side.</p>
<div class="pjx ix" data-pjx="dm"></div>
<p>Exam tip: questions often describe a situation (an owner wants an early price on incomplete drawings, or a single point of responsibility) and ask for the delivery method or agreement that fits. Look for the deciding fact: price certainty early, overlap of design and construction, owner control of design, or who the architect works for.</p>`;
  ag.mistakes = (ag.mistakes || []).concat(["Treating one delivery method as best for every project.", "Ignoring edits to the general conditions that change the architect's construction-phase role."]);
  ag.minutes = Math.max(ag.minutes || 0, 30); }
})();
