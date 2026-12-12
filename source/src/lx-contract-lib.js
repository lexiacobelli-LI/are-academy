/* ============================================================
   Contract relationship library (sprint §5, NEXT-STEPS 1a), 2026-12-12.
   One original three-panel diagram (design-bid-build, CM at risk, design-build) of who contracts with whom,
   placed in the PjM lesson "The AIA Contract Family on a Project", with a section on reading it and
   nine scenario questions (two hotspots on the diagram).
   Clauses cited were read in the AIA texts supplied by the owner on 2026-12-12: A201–2017 §§1.1.2, 4.2.4,
   5.3, 7.2.1; B101–2017 §3.1.2; A133–2019 §§3.1.3.2, 3.1.4, 3.2.1, 3.2.8; A141–2014 §§3.1.4, 3.1.11.5.
   B133, B143 and A401 are named as the usual AIA forms for those relationships; their texts were not on hand,
   so nothing here quotes or cites their sections.
   ============================================================ */
(function () {
const D = "2026-12-12", BY = "Claude (AI), contract library authoring review";
const SRCD = (src, loc, n) => ({ s: "source", src, loc, note: "Key checked against the document text. " + n, by: BY, d: D });
const H = [{ d: D, n: "Authored with the contract relationship library" }];

/* ---------- diagram ---------- */
const W = 320, BOX = [100, 34];
const node = (x, y, label, sub) => `<g><rect x="${x - BOX[0] / 2}" y="${y - BOX[1] / 2}" width="${BOX[0]}" height="${BOX[1]}" rx="6" class="dg-soft" stroke="currentColor" stroke-width="1.2"/><text x="${x}" y="${y + (sub ? -2 : 4)}" text-anchor="middle" font-weight="700">${label}</text>${sub ? `<text x="${x}" y="${y + 11}" text-anchor="middle" font-size="9.5">${sub}</text>` : ""}</g>`;
// a relationship line: solid = contract, dashed = no contract
const rel = (mode, key, a, b, label, lx, ly, contract, tip) => {
  const line = `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="currentColor" stroke-width="${contract ? 2.2 : 1.4}" ${contract ? "" : 'stroke-dasharray="5 4"'}/>`;
  const hit = `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="transparent" stroke-width="18"/>`;
  const txt = label.split("\n").map((t, i) => `<text x="${lx}" y="${ly + i * 11}" text-anchor="middle" font-size="10">${t}</text>`).join("");
  if (mode === "hot") return `<g class="hs" data-hs="${key}" tabindex="0" role="button" aria-label="${tip.split("|")[0]}">${hit}<g class="hs-r">${line}</g>${txt}</g>`;
  return `<g class="tip" data-tip="${tip}">${hit}${line}${txt}</g>`;
};
const panel = (kind, x0, mode) => {
  const c = (dx, y) => [x0 + dx, y], o = c(160, 58);
  let s = `<text x="${x0 + 160}" y="22" text-anchor="middle" font-weight="700" font-size="13">${{ dbb: "Design-bid-build", cmar: "CM at risk", db: "Design-build" }[kind]}</text>`;
  if (kind === "db") {
    const dbx = c(160, 160), ar = c(70, 262), sb = c(250, 262), cn = c(70, 340);
    s += rel(mode, "db-own-db", [o[0], o[1] + 17], [dbx[0], dbx[1] - 17], "A141", o[0] + 18, 112, true, "Owner–Design-builder (A141)|One contract for design and construction. The design-builder is responsible to the owner for its architect’s acts and omissions (A141 §3.1.4).")
      + rel(mode, "db-db-arch", [dbx[0] - 30, dbx[1] + 17], [ar[0] + 20, ar[1] - 17], "B143", x0 + 80, 212, true, "Design-builder–Architect (B143)|The architect is usually the design-builder’s consultant and is paid by it.")
      + rel(mode, "db-db-sub", [dbx[0] + 30, dbx[1] + 17], [sb[0] - 20, sb[1] - 17], "subcontracts", x0 + 264, 212, true, "Design-builder–Subcontractors|The design-builder holds the trade contracts.")
      + rel(mode, "db-own-arch", [o[0] - 56, o[1] + 6], [ar[0] - 30, ar[1] - 17], "no contract", x0 + 34, 132, false, "Owner–Architect: no contract|The owner’s rights run to the design-builder, which answers for the architect. Owner and its consultants may rely on sealed design documents (A141 §3.1.11.5).")
      + rel(mode, "db-arch-cons", [ar[0], ar[1] + 17], [cn[0], cn[1] - 17], "C401", ar[0] + 22, 304, true, "Architect–Consultants (C401)|Engineers are usually the architect’s consultants, as on other projects.")
      + node(o[0], o[1], "Owner") + node(dbx[0], dbx[1], "Design-builder") + node(ar[0], ar[1], "Architect") + node(sb[0], sb[1], "Subcontractors") + node(cn[0], cn[1], "Consultants");
    return s;
  }
  const ar = c(56, 172), gc = c(264, 172), cn = c(56, 290), sb = c(264, 290);
  const cm = kind === "cmar";
  s += rel(mode, kind + "-own-arch", [o[0] - 30, o[1] + 17], [ar[0] + 10, ar[1] - 17], cm ? "B133" : "B101", x0 + 72, 110, true, cm ? "Owner–Architect (B133)|AIA’s owner–architect form for CM at risk; the architect remains the owner’s designer." : "Owner–Architect (B101)|The architect’s services, including construction-phase administration under A201.")
    + rel(mode, kind + "-own-gc", [o[0] + 30, o[1] + 17], [gc[0] - 10, gc[1] - 17], cm ? "A133 + A201" : "A101 + A201", x0 + 262, 110, true, cm ? "Owner–CM as constructor (A133)|CM advises during design (A133 §3.1.3.2), then gives a GMP proposal for owner and architect review (§3.2.1)." : "Owner–Contractor (A101 + A201)|The construction contract. The architect is named in it but is not a party.")
    + rel(mode, kind + "-arch-gc", [ar[0] + 50, ar[1]], [gc[0] - 50, gc[1]], "no contract", x0 + 160, 190, false, cm ? "Architect–CM: no contract|They work together under their separate contracts with the owner; the CM schedules meetings with the architect and owner (A133 §3.1.3.1)." : "Architect–Contractor: no contract|A201 §1.1.2: the Contract Documents create no contractual relationship between them, but A201 gives the architect its administrative role.")
    + rel(mode, kind + "-arch-cons", [ar[0], ar[1] + 17], [cn[0], cn[1] - 17], "C401", ar[0] + 22, 236, true, "Architect–Consultants (C401)|Terms flow down from the owner–architect agreement.")
    + rel(mode, kind + "-gc-sub", [gc[0], gc[1] + 17], [sb[0], sb[1] - 17], "A401", gc[0] + 22, 236, true, "Contractor–Subcontractors (A401)|A201 §5.3: subcontractors are bound to the contractor by the Contract Documents. No contract between owner and subcontractors (§1.1.2).")
    + node(o[0], o[1], "Owner") + node(ar[0], ar[1], "Architect") + node(gc[0], gc[1], cm ? "CM" : "Contractor", cm ? "at risk" : "") + node(cn[0], cn[1], "Consultants") + node(sb[0], sb[1], "Subcontractors");
  return s;
};
const svg = (kinds, mode, label) => { const w = kinds.length * W, h = kinds.includes("db") ? 365 : 315;
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}"><g class="dg-text" font-size="11">${kinds.map((k, i) => panel(k, i * W, mode)).join("")}${kinds.length > 1 ? kinds.slice(1).map((_, i) => `<line x1="${(i + 1) * W}" y1="8" x2="${(i + 1) * W}" y2="${h - 8}" stroke="currentColor" stroke-opacity=".2"/>`).join("") : ""}</g>
<g font-size="10" class="dg-text"><line x1="10" y1="${h - 8}" x2="34" y2="${h - 8}" stroke="currentColor" stroke-width="2.2"/><text x="40" y="${h - 4}">contract</text><line x1="100" y1="${h - 8}" x2="124" y2="${h - 8}" stroke="currentColor" stroke-dasharray="5 4"/><text x="130" y="${h - 4}">no contract</text></g></svg>`; };
ARE.CONTRACT_LIB = { svg };

/* ---------- lesson ---------- */
const L = (ARE.LESSONS || []).find(l => l.id === "pjm-contracts");
if (L) {
  L.diagram = svg(["dbb", "cmar", "db"], "tip", "Who contracts with whom under design-bid-build, CM at risk and design-build. Solid lines are contracts; dashed lines mean no contract.");
  L.body += `
<h3 id="pjc-docs">The AIA document on each line</h3>
<p>The lesson diagram extends the contract map above to the three main delivery methods and labels each line with the usual AIA form. Solid lines are contracts; dashed lines are working relationships with no contract. Tap a line for the clause behind it. Most exam questions about “who must do what” are answered by finding the line first.</p>
<table class="tbl"><thead><tr><th>Relationship</th><th>Design-bid-build</th><th>CM at risk</th><th>Design-build</th></tr></thead><tbody>
<tr><td>Owner–designer</td><td>B101</td><td>B133</td><td>none: the design-builder answers for the design (A141 §3.1.4)</td></tr>
<tr><td>Owner–builder</td><td>A101 with A201</td><td>A133 with A201</td><td>A141 (design and construction in one contract)</td></tr>
<tr><td>Designer–builder</td><td>none (A201 §1.1.2)</td><td>none; the CM advises during design (A133 §3.1.3.2)</td><td>B143: the architect is the design-builder’s consultant</td></tr>
<tr><td>Architect–engineers</td><td>C401</td><td>C401</td><td>C401</td></tr>
<tr><td>Builder–trades</td><td>A401; owner has no contract with subcontractors (A201 §1.1.2, §5.3)</td><td>A401</td><td>subcontracts held by the design-builder</td></tr>
</tbody></table>
<h3>Reading the lines</h3>
<ul>
<li><strong>No line, no claim.</strong> A subcontractor’s request for payment goes to the contractor, and the contractor’s to the owner. The architect has no contract with either (A201 §1.1.2) but administers A201 for the owner.</li>
<li><strong>Change orders</strong> are prepared by the architect and signed by the owner, contractor and architect (A201 §7.2.1). The architect cannot change the contract sum alone.</li>
<li><strong>Communication</strong>: the owner and contractor include the architect in communications that affect its services (A201 §4.2.4).</li>
<li><strong>CM at risk</strong>: the CM advises the owner and architect on constructability, materials and systems during design (A133 §3.1.3.2). Its GMP proposal comes at a time the owner and CM agree, for the owner’s and architect’s review (§3.2.1). The owner then authorizes revisions to the documents to match the agreed assumptions and clarifications (§3.2.8).</li>
<li><strong>Design-build</strong>: the owner’s single point of responsibility is the design-builder, which is responsible for its architect’s acts and omissions (A141 §3.1.4). Design documents still carry the seal of the licensed design professional who prepared them (§3.1.11.5).</li>
<li><strong>Owner’s own consultants</strong> (for example, a geotechnical engineer on a design-bid-build project) contract with the owner. The architect coordinates with them, may rely on their information, and gives prompt written notice of errors it notices (B101 §3.1.2).</li>
</ul>`;
  L.refs = (L.refs || []).concat([
    { t: "AIA A133–2019 (Owner–CM as Constructor, GMP)", a: "Purchase; text supplied by the owner was used for this lesson" },
    { t: "AIA A141–2014 (Owner–Design-Builder)", a: "Purchase; text supplied by the owner was used for this lesson" },
    { t: "AIA B133 and B143 (owner–architect for CM at risk; design-builder–architect)", a: "Purchase; named only, not quoted" }]);
  L.check = (L.check || []).concat(["q-pjm-r02", "q-pjm-r05"]);
}

/* ---------- questions ---------- */
const mc = (o) => Object.assign({ type: "mc", div: "pjm", fmt: "Multiple choice", lesson: "pjm-contracts", hist: H }, o);
const Q = [
  { id: "q-pjm-r01", type: "hot", div: "pjm", obj: "pjm-3.3", diff: 2, fmt: "Hotspot", lesson: "pjm-contracts",
    q: "On a design-bid-build project, an electrical subcontractor wants to be paid for extra work it says the drawings required. Click the agreement under which the subcontractor must make its request.",
    svg: svg(["dbb"], "hot", "Design-bid-build relationships; each line can be selected"), ans: "dbb-gc-sub",
    explain: "The subcontractor’s contract is with the contractor (A401), and A201 §5.3 binds it to the contractor by the Contract Documents. A201 §1.1.2 creates no contract between the owner and a subcontractor, or between the architect and the contractor. The contractor may then pursue the matter with the owner under A101/A201.",
    verify: SRCD("AIA A201–2017", "A201 §1.1.2, §5.3", "No owner–subcontractor relationship; subcontractors bound to the contractor."), hist: H },
  mc({ id: "q-pjm-r02", obj: "pjm-3.3", diff: 2,
    q: "During construction the contractor emails the architect: “Please confirm the added $14,000 for the canopy so we can bill it this month.” The owner has agreed to the change. What should the architect do?",
    opts: ["Reply confirming the amount, since the owner agreed", "Prepare a change order stating the change, the amount and any time adjustment, for signature by the owner, contractor and architect", "Tell the contractor to bill it and sort out the paperwork at closeout", "Ask the owner to pay the contractor directly outside the contract"], ans: 1,
    why: ["An email from the architect does not modify the contract; the architect is not a party to it.", "Correct. A201 §7.2.1: a change order is prepared by the architect and signed by the owner, contractor and architect.", "Billing for unexecuted changes leads to payment disputes; the change must be documented first.", "Payments outside the contract undermine the contract sum and the architect’s certification."],
    explain: "Changes to the contract sum go through a change order (or a CCD if there is no agreement).", verify: SRCD("AIA A201–2017", "A201 §7.2.1", "Change order prepared by the architect, signed by owner, contractor and architect.") }),
  mc({ id: "q-pjm-r03", obj: "pjm-4.3", diff: 3,
    q: "On a CM-at-risk project, the CM’s GMP proposal lists 22 assumptions and clarifications, such as “roof drains assumed cast iron, not shown.” The owner accepts the GMP. What comes next for the documents?",
    opts: ["Nothing; the GMP amendment overrides the drawings automatically", "The owner authorizes revisions to the Contract Documents that incorporate the agreed assumptions and clarifications, and the CM notifies the owner and architect of any inconsistencies", "The CM revises and seals the drawings to match its assumptions", "The architect rejects the assumptions, because only complete documents can be priced"], ans: 1,
    why: ["The assumptions must be carried into the documents, or the drawings and the GMP will disagree.", "Correct. A133 §3.2.8.", "The CM does not take over the design; the architect prepares the revisions the owner authorizes.", "A133 allows a GMP on documents still being developed (§3.2.1–3.2.2)."],
    explain: "In CM at risk the price is often fixed before the design is finished. Reconcile the documents with the GMP basis right away.", verify: SRCD("AIA A133–2019", "A133 §3.2.8", "Owner authorizes revisions incorporating the agreed assumptions; CM flags inconsistencies.") }),
  mc({ id: "q-pjm-r04", obj: "pjm-2.3", diff: 2,
    q: "During design development on a CM-at-risk project, the CM recommends replacing the specified curtain wall with a unitized system to shorten the schedule. What is the architect’s role?",
    opts: ["Adopt it, because the CM is responsible for the schedule", "Evaluate the recommendation against the design and performance requirements, advise the owner, and revise the design if the owner accepts it", "Reject it, because the CM has no role until the GMP is set", "Ask the CM to redesign the curtain wall"], ans: 1,
    why: ["The CM advises; design decisions remain with the owner and its architect.", "Correct. A133 §3.1.3.2 has the CM advise the owner and architect; the architect remains the designer under its own agreement.", "Preconstruction advice before the GMP is exactly the CM’s role.", "The CM does not take on design responsibility."],
    explain: "The CM brings cost, schedule and constructability input during design. Treat it as advice to evaluate, not as a design change.", verify: SRCD("AIA A133–2019", "A133 §3.1.3.2", "CM advises the owner and architect on materials, systems and constructability.") }),
  mc({ id: "q-pjm-r05", obj: "pjm-3.1", diff: 2,
    q: "On a design-build project, the architect is retained by the design-builder. The owner calls the architect directly and asks for a larger lobby “at no change in price.” What should the architect do?",
    opts: ["Revise the lobby, since the owner is the ultimate client", "Refer the request to the design-builder, which holds the contract with the owner and is responsible to it for the design", "Refuse to talk to the owner at all", "Agree, and bill the owner directly for the extra design work"], ans: 1,
    why: ["Changing the work on the owner’s instruction bypasses the contract that governs scope and price.", "Correct. A141 §3.1.4 makes the design-builder responsible to the owner for its architect; scope changes go through the owner–design-builder agreement.", "Communication is fine; acting on it is the problem.", "The architect has no contract with the owner to bill under."],
    explain: "In design-build the architect’s client is usually the design-builder. Owner requests travel through the owner–design-builder contract.", verify: SRCD("AIA A141–2014", "A141 §3.1.4", "Design-builder responsible to the owner for the acts and omissions of its architect.") }),
  mc({ id: "q-pjm-r06", obj: "pjm-1.1", diff: 2,
    q: "A contractor-led design-builder is assembling its team under A141. Which statement about the design documents is correct?",
    opts: ["The design-builder may seal them, since it holds the contract", "They must carry the seal of the licensed design professional who prepared them, and the owner may rely on them", "No seal is needed, because the owner approves them", "Only the owner’s consultant may seal them"], ans: 1,
    why: ["A contract does not license a builder to seal design.", "Correct. A141 §3.1.11.5.", "Licensing law still requires sealed documents; owner review does not replace it.", "The owner’s consultant does not prepare the design."],
    explain: "When assembling a design-build team, confirm the architect and engineers are licensed where the project is located, since they seal the work.", verify: SRCD("AIA A141–2014", "A141 §3.1.11.5", "Seal of the licensed design professional preparing the documents; owner may rely on them.") }),
  mc({ id: "q-pjm-r07", obj: "pjm-3.4", diff: 2,
    q: "On a design-bid-build project, the owner hired the geotechnical engineer directly. Reviewing the report, the architect notices that the recommended bearing pressure is twice the value the boring logs in the same report support. What should the architect do?",
    opts: ["Use the recommended value; the architect may rely on the owner’s consultant", "Give the owner prompt written notice of the apparent error", "Recalculate the bearing value and use its own figure", "Ask the contractor to verify it during excavation"], ans: 1,
    why: ["The right to rely does not extend to ignoring an error the architect has noticed.", "Correct. B101 §3.1.2: the architect may rely on the owner’s consultants but must give prompt written notice of any error it becomes aware of.", "The architect is not a geotechnical engineer, and substituting its own value creates liability.", "Discovering it in the field is too late and shifts a design question to the contractor."],
    explain: "Reliance and notice go together: rely on the owner’s consultants, but speak up in writing when something is plainly wrong.", verify: SRCD("AIA B101–2017", "B101 §3.1.2", "Architect relies on owner’s consultants and gives prompt written notice of errors it becomes aware of.") }),
  { id: "q-pjm-r08", type: "ms", pick: 2, div: "pjm", obj: "pjm-4.3", diff: 2, fmt: "Check all that apply", lesson: "pjm-contracts",
    q: "Which two statements about delivery-method contracts are correct? Select two.",
    opts: ["In design-bid-build, A201 creates a contract between the architect and the contractor", "In CM at risk, the CM’s GMP proposal is reviewed by the owner and architect and accepted by the owner", "In design-build, the design-builder is responsible to the owner for its architect’s acts and omissions", "In CM at risk, the GMP can be given only on complete construction documents", "In design-build, the owner holds a separate contract with the architect for design"],
    ans: [1, 2],
    why: ["A201 §1.1.2 says the opposite.", "Correct. A133 §3.2.1.", "Correct. A141 §3.1.4.", "A133 lets the owner and CM agree when; documents may still be developing.", "The architect usually contracts with the design-builder."],
    explain: "Find the contract line first; it tells you who answers to whom.", verify: SRCD("AIA A201–2017 + A133–2019 + A141–2014", "A201 §1.1.2; A133 §3.2.1; A141 §3.1.4", "Each keyed statement and each false distractor checked against the cited section."), hist: H },
  { id: "q-pjm-r09", type: "hot", div: "pjm", obj: "pjm-3.1", diff: 2, fmt: "Hotspot", lesson: "pjm-contracts",
    q: "On a design-build project, the owner finds a design error after construction. Click the agreement under which the owner looks for a remedy.",
    svg: svg(["db"], "hot", "Design-build relationships; each line can be selected"), ans: "db-own-db",
    explain: "The owner’s contract is with the design-builder (A141), which is responsible to the owner for its architect’s acts and omissions (§3.1.4). The owner has no contract with the architect; the architect answers to the design-builder under their own agreement.",
    verify: SRCD("AIA A141–2014", "A141 §3.1.4", "Design-builder responsible to the owner for its architect."), hist: H }
];
ARE.Q = ARE.Q || [];
Q.forEach(q => { if (!ARE.Q.find(x => x.id === q.id)) ARE.Q.push(Object.assign({ ref: q.verify.loc ? "AIA " + q.verify.loc : "" }, q)); });
ARE.QLEVEL = ARE.QLEVEL || {};
Object.assign(ARE.QLEVEL, { "q-pjm-r01": "analyze", "q-pjm-r02": "apply", "q-pjm-r03": "judge", "q-pjm-r04": "judge", "q-pjm-r05": "apply", "q-pjm-r06": "apply", "q-pjm-r07": "judge", "q-pjm-r08": "analyze", "q-pjm-r09": "analyze" });
})();
