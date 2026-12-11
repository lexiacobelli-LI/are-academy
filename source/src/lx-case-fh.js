/* ============================================================
   CE case study: Westgate Fire Hall (case-firehall), expanded 2026-12-11 (P1-4).
   Same case id; cs-fh-1..5 unchanged apart from added exhibit references. Adds a construction-phase
   record (EX-03..EX-11) from mid-construction to the correction period, and cs-fh-6..21, each tied to
   the exhibits it needs. All names, figures and documents are fictional and original; the forms are
   described in the style of AIA documents, not reproduced.
   Source checks: every A201 section cited below was found in the A201–2017 text supplied by the owner
   (Drive folder) on 2026-12-11: 3.4.2, 3.12.5, 3.12.8, 4.2.2, 4.2.3, 7.3.9, 9.3.2, 9.4.1, 9.5.1,
   9.8.1, 9.8.3, 9.8.4, 9.8.5, 9.10.2, 12.2.2.1, 12.2.5, 13.4.3. Contract terms that A201 leaves to the
   parties (retainage, markups, liquidated damages, punch-list holdback) are stated in EX-03.
   Arithmetic (recomputed): roofing reduction $97,200; markup $16,968; liquidated damages $16,800;
   retainage release $436,000; concrete averages 3,803 and 3,780 psi.
   ============================================================ */
(function () {
const c = (ARE.CASES || []).find(x => x.id === "case-firehall"); if (!c) return;
const D = "2026-12-11", BY = "Claude (AI), case authoring review";
const SRC = (loc, n) => ({ s: "source", src: "AIA A201–2017", loc: "A201 " + loc, note: "Key checked against the document text. " + n, by: BY, d: D });
const CALC = (n) => ({ s: "calc-checked", by: BY, d: D, note: "Key reviewed; arithmetic recomputed from the exhibits: " + n });
const INT = (n) => ({ s: "internal", by: BY, d: D, note: n });
const H = [{ d: D, n: "Authored with the expanded case package" }];
const [pay6, log] = c.resources;
pay6.id = "EX-01"; pay6.name = "Application for Payment No. 6 (summary)";
log.id = "EX-02"; log.name = "Change and RFI log (excerpt, early October)";
const exAdd = { "cs-fh-1": ["EX-01"], "cs-fh-2": ["EX-02"], "cs-fh-3": ["EX-02"], "cs-fh-4": ["EX-02"], "cs-fh-5": ["EX-02", "EX-01"] };
c.questions.forEach(q => { if (exAdd[q.id] && !q.ex) q.ex = exAdd[q.id]; });

const contract = { id: "EX-03", name: "Contract information (Owner–Contractor agreement, summary)", html: `<table class="tbl"><tbody>
<tr><th>Owner</th><td>Town of Westgate (fictional)</td></tr>
<tr><th>Agreement</th><td>Stipulated sum, in the form of AIA A101–2017, with A201–2017 General Conditions; design-bid-build</td></tr>
<tr><th>Original contract sum</th><td>$4,850,000</td></tr>
<tr><th>Date of commencement</th><td>March 2, 2026</td></tr>
<tr><th>Substantial Completion required by</th><td>April 30, 2027</td></tr>
<tr><th>Liquidated damages</th><td>$1,200 per calendar day after the required date until Substantial Completion</td></tr>
<tr><th>Retainage</th><td>10% of work completed and stored until Substantial Completion. At Substantial Completion, retainage is released except 150% of the architect’s value of incomplete or uncorrected punch-list items.</td></tr>
<tr><th>Markups on changes</th><td>Contractor’s own work: 10% overhead and profit. Subcontracted work: the subcontractor’s price (including its own markup) plus 5% for the contractor. Bond: 1% of the total of the change.</td></tr>
<tr><th>Surety</th><td>Performance and payment bonds furnished</td></tr>
</tbody></table>` };

const subs = { id: "EX-04", name: "Submittal log and Section 01 33 00 / 01 25 00 excerpts", html: `<table class="tbl"><thead><tr><th>No.</th><th>Item</th><th>Received</th><th>Notes</th></tr></thead><tbody>
<tr><td>S-12</td><td>Overhead doors, shop drawings</td><td>Sep 8</td><td>Contractor’s review stamp. Architect: “No exceptions taken” Sep 15.</td></tr>
<tr><td>S-18</td><td>Hollow metal frames, shop drawings</td><td>Oct 20</td><td>Sent directly by the supplier. No contractor review stamp.</td></tr>
<tr><td>S-22</td><td>Roof membrane, product data</td><td>Oct 22</td><td>Contractor’s stamp. Product is from manufacturer B; the specification lists manufacturer A only. Sent as an ordinary product-data submittal.</td></tr>
<tr><td>S-25</td><td>Apparatus bay epoxy flooring, product data</td><td>Oct 24</td><td>Contractor’s stamp. Product slip resistance is below the value in Section 09 67 23. The transmittal does not mention it. Architect: “No exceptions taken” Oct 28. Installed Nov 18.</td></tr>
</tbody></table>
<p><b>01 33 00, 1.4</b>: Submittals received without the Contractor’s review and approval stamp will be returned without review.<br>
<b>01 33 00, 1.6</b>: Identify any deviation from the Contract Documents in writing on the transmittal.<br>
<b>01 25 00, 1.3</b>: Request substitutions on the substitution request form with comparison data. Product submittals are not substitution requests.</p>` };

const field = { id: "EX-05", name: "Architect’s field report No. 14 (site visit Nov 27, 2026)", html: `<ul>
<li><b>Weather</b>: rain, 6 °C. No roofing in progress.</li>
<li><b>Roofing</b>: membrane complete on the apparatus bay roof. Living quarters roof has insulation only, no membrane. Estimate: about <b>40%</b> of the roofing line complete.</li>
<li><b>Masonry</b>: hose tower courses 12–18 rebuilt with joint reinforcement. Structural engineer’s letter of Nov 20 accepts the work.</li>
<li><b>Overhead doors</b>: delivered to site Nov 24, stored in a locked container on site. Contractor has provided an insurance certificate naming the owner and a bill of sale.</li>
<li><b>Safety</b>: two workers at the living quarters roof edge with no guardrail or fall arrest.</li>
<li><b>Testing</b>: apparatus bay slab test report received (EX-06).</li></ul>` };

const tests = { id: "EX-06", name: "Concrete test report and Section 03 30 00 excerpt", html: `<p><b>03 30 00, 3.12 Acceptance</b>: specified strength f′c = 4,000 psi at 28 days. A strength test is the average of two cylinders. Strength is acceptable when both: (a) every average of three consecutive strength tests is at least f′c; (b) no strength test is more than 500 psi below f′c.</p>
<table class="tbl"><thead><tr><th>Test</th><th>Placement</th><th>28-day strength</th><th>Slump</th><th>Air</th></tr></thead><tbody>
<tr><td>1</td><td>Bay slab, pour 1</td><td>4,120 psi</td><td>4 in</td><td>6.0%</td></tr>
<tr><td>2</td><td>Bay slab, pour 2</td><td>3,880 psi</td><td>4½ in</td><td>5.5%</td></tr>
<tr><td>3</td><td>Bay slab, pour 3</td><td>3,410 psi</td><td>4 in</td><td>6.0%</td></tr>
<tr><td>4</td><td>Bay slab, pour 4</td><td>4,050 psi</td><td>3½ in</td><td>6.5%</td></tr></tbody></table>
<p style="font-size:.85rem">Specified slump 3–5 in; specified air 5–7%. Testing agency retained by the owner.</p>` };

const rows = [["03", "Concrete", "620,000", "620,000", "0", "0", "620,000", "100%"], ["04", "Masonry", "410,000", "360,000", "30,000", "0", "390,000", "95%"],
  ["07", "Roofing", "240,000", "60,000", "144,000", "0", "204,000", "85%"], ["08", "Overhead doors", "180,000", "0", "0", "85,000", "85,000", "47%"], ["09", "Painting", "95,000", "0", "0", "0", "0", "0%"]];
const hsKey = { "03": "conc", "04": "mas", "07": "roof", "08": "doors", "09": "paint" };
const g703Svg = `<svg viewBox="0 0 720 230" role="img" aria-label="Continuation sheet for application 7, five selectable line items">
<g class="dg-text" font-size="11.5"><g font-weight="700">${["Line", "Description", "Scheduled", "Previous", "This period", "Stored", "Total to date", "%"].map((h, i) => `<text x="${[10, 52, 210, 300, 390, 480, 560, 668][i]}" y="22">${h}</text>`).join("")}</g>
<line x1="6" y1="30" x2="714" y2="30" stroke="currentColor"/>
${rows.map((r, j) => `<g class="hs" data-hs="${hsKey[r[0]]}" tabindex="0" role="button" aria-label="Line ${r[0]}, ${r[1]}: ${r[7]} complete as applied for"><rect class="hs-r" x="6" y="${36 + j * 36}" width="708" height="30" rx="3" fill="transparent" stroke="currentColor" stroke-opacity=".25"/>
${r.map((v, i) => `<text x="${[10, 52, 210, 300, 390, 480, 560, 668][i]}" y="${56 + j * 36}">${i >= 2 && i <= 6 ? "$" + v : v}</text>`).join("")}</g>`).join("")}
</g></svg>`;
const g703 = { id: "EX-07", name: "Application No. 7, continuation sheet (selected lines, period ending Nov 30, 2026)", html: `<div class="figure" style="overflow-x:auto">${g703Svg}</div>
<p style="font-size:.85rem">Laid out in the style of a G703 continuation sheet (original, simplified). Totals for all lines: work completed $3,320,000, stored materials $85,000. Contract sum to date $4,912,000.</p>` };

const pco = { id: "EX-08", name: "Proposed change order PCO-9 (from the contractor, Dec 3)", html: `<p>Fire department plan review requires two added fire alarm devices in each bunk room. The change is agreed; this is the pricing.</p>
<table class="tbl"><tbody><tr><td>Electrical subcontractor’s price, including its markup</td><td>$16,000</td></tr><tr><td>Contractor overhead and profit, 15%</td><td>$2,400</td></tr>
<tr><td>Subtotal</td><td>$18,400</td></tr><tr><td>Bond, 1%</td><td>$184</td></tr><tr><th>Total requested</th><th>$18,584</th></tr><tr><td>Time requested</td><td>0 days</td></tr></tbody></table>` };

const colog = { id: "EX-09", name: "Change order and directive log (as of Dec 10)", html: `<table class="tbl"><thead><tr><th>No.</th><th>Description</th><th>Amount</th><th>Status</th></tr></thead><tbody>
<tr><td>CO-1</td><td>Added storm sewer manhole</td><td>+$24,000</td><td>Executed</td></tr><tr><td>CO-2</td><td>Hose tower stair revision</td><td>+$31,000</td><td>Executed</td></tr><tr><td>CO-3</td><td>Owner-requested hose rack</td><td>+$7,000</td><td>Executed</td></tr>
<tr><td>CCD-1</td><td>Heavier trench drain grates (RFI 41)</td><td>Contractor $7,400; owner $4,000</td><td>Signed by owner and architect Oct 6; contractor has not signed. Grates installed. Contractor includes $7,400 in Application No. 7 under “changes”.</td></tr>
<tr><td>PCO-9</td><td>Bunk room fire alarm devices</td><td>$18,584 requested</td><td>Under review (EX-08)</td></tr></tbody></table>` };

const sc = { id: "EX-10", name: "Substantial Completion record (May 2027)", html: `<ul>
<li><b>May 10</b>: contractor notifies the architect that the work is substantially complete and sends a 38-item list.</li>
<li><b>May 11</b>, architect’s inspection: two of the four apparatus bay overhead doors cannot be operated (operators not wired). Fire alarm system not yet accepted by the fire department. No occupancy permit. 57 items added to the list.</li>
<li><b>May 13</b>: fire department accepts the fire alarm system.</li>
<li><b>May 14</b>, reinspection: all doors operate; building department issues a temporary occupancy permit. 41 items remain, valued by the architect at <b>$24,000</b>.</li>
<li>Application No. 12 at that date: work completed and stored <b>$4,720,000</b>.</li></ul>` };

const closeout = { id: "EX-11", name: "Closeout status (June 20, 2027) and Section 01 77 00 excerpt", html: `<p><b>01 77 00, 1.5 Final application</b>: submit with the final application the record drawings, operation and maintenance manuals, warranties, and the documents required by the General Conditions for final payment.</p>
<table class="tbl"><thead><tr><th>Item</th><th>Status</th></tr></thead><tbody>
<tr><td>Operation and maintenance manuals</td><td>Received</td></tr><tr><td>Warranties, including 20-year roof manufacturer’s warranty</td><td>Received</td></tr>
<tr><td>Record drawings</td><td>Not received</td></tr><tr><td>Affidavit that payrolls, bills and other indebtedness are paid</td><td>Not received</td></tr>
<tr><td>Consent of surety to final payment</td><td>Not received</td></tr><tr><td>Certificate of insurance required to remain in force after final payment</td><td>Received</td></tr>
<tr><td>Punch list</td><td>39 of 41 complete; 2 waiting for parts</td></tr></tbody></table>
<p><b>Dec 3, 2027</b>: owner reports a roof leak over bunk room 2. The roofer finds membrane seams that were not welded as specified.</p>` };

c.resources = [pay6, log, contract, subs, field, tests, g703, pco, colog, sc, closeout];
c.brief = "A municipal fire hall built under a stipulated-sum contract (design-bid-build, AIA A101/A201–2017). You are the architect administering the contract, from mid-construction through Substantial Completion, closeout and the correction period. The record is in EX-01 to EX-11.";
c.meta = Object.assign({}, c.meta || {}, { type: "Municipal fire hall, about 14,000 gsf", location: "Fictional town", phase: "Construction administration through closeout", owner: "Town of Westgate (fictional)", budget: "Contract sum $4,850,000 before changes", schedule: "Substantial Completion required by April 30, 2027" });

const mc = (o) => Object.assign({ type: "mc", fmt: "Case study", hist: H }, o);
c.questions.push(
  mc({ id: "cs-fh-6", diff: 1, lvl: 2, obj: "ce-3.2", ex: ["EX-04"], lesson: "ce-admin",
    q: "How should the architect handle submittal S-18 (EX-04)?",
    opts: ["Review it, because the frames are needed soon", "Return it without review: the contractor must review and approve submittals before sending them to the architect", "Review it and send the comments directly to the supplier", "Approve it on the condition that the contractor stamps it later"], ans: 1,
    why: ["Schedule pressure does not remove the contractor’s review step.", "Correct. A201 §3.12.5 makes the contractor review, approve and submit; Section 01 33 00 1.4 says unstamped submittals are returned without review.", "The architect deals with the contractor, not the contractor’s suppliers.", "A conditional approval skips the contractor’s check the contract requires."],
    explain: "The contractor’s review comes first and is the contractor’s representation that it has checked field measurements, materials and coordination. The project specification states the consequence.", verify: SRC("§3.12.5", "Contractor reviews, approves and submits; return without review comes from the project specification in the exhibit.") }),
  mc({ id: "cs-fh-7", diff: 3, lvl: 3, obj: "ce-3.2", ex: ["EX-04"], lesson: "ce-admin",
    q: "The epoxy flooring from S-25 is installed and does not meet the specified slip resistance (EX-04). Who is responsible?",
    opts: ["The owner, because the architect approved the submittal", "The architect, whose stamp approved the product", "The contractor: the deviation was not identified at the time of submittal, so approval does not relieve the contractor", "The cost is shared, because both missed the deviation"], ans: 2,
    why: ["Approval of a submittal does not change the contract unless the deviation was disclosed and approved.", "The architect’s review is for general conformance with the design concept; it does not shift the contractor’s duty.", "Correct. A201 §3.12.8: the contractor is not relieved unless it specifically notified the architect of the deviation and the architect approved it in writing (or a change order or CCD was issued).", "There is no sharing rule; §3.12.8 decides it."],
    explain: "Disclosure is the key fact. Section 01 33 00 1.6 also required the deviation to be identified on the transmittal. The owner may still choose to accept the work with an adjustment, but the responsibility stays with the contractor.", verify: SRC("§3.12.8", "Deviation not specifically notified at submittal; approval does not relieve the contractor.") }),
  mc({ id: "cs-fh-8", diff: 2, lvl: 3, obj: "ce-3.2", ex: ["EX-04"], lesson: "ce-admin",
    q: "What should the architect do with S-22, the roof membrane from manufacturer B (EX-04)?",
    opts: ["Approve it if the product data looks equivalent", "Return it and tell the contractor to use the substitution procedure; a substitution needs the owner’s consent, after the architect’s evaluation, by change order or CCD", "Approve it as a minor change, since there is no cost change", "Forward it to the roofing manufacturer A for comment"], ans: 1,
    why: ["Equivalence alone does not authorize a substitution through the submittal process.", "Correct. A201 §3.4.2; Section 01 25 00 1.3 sets the form and comparison data.", "§3.4.2 requires a change order or CCD, not a minor change.", "The specified manufacturer has no role in evaluating a competitor’s product."],
    explain: "A product the specification does not list is a substitution, whatever it is called on the transmittal.", verify: SRC("§3.4.2", "Substitutions only with owner consent, after architect evaluation, by change order or CCD.") }),
  { id: "cs-fh-9", type: "hot", diff: 2, lvl: 3, obj: "ce-2.3", ex: ["EX-07", "EX-05"], fmt: "Case study", lesson: "ce-payapps",
    q: "Compare Application No. 7 (EX-07) with field report No. 14 (EX-05). Click the line item the architect should not certify as applied for.",
    svg: g703Svg, ans: "roof",
    explain: "Roofing is claimed at 85% ($204,000), but the field report puts it at about 40%. Masonry (95%) matches the report, and the rebuilt courses were accepted. The overhead doors are now delivered and suitably stored on site with insurance and a bill of sale, so they may be included (A201 §9.3.2). Concrete is complete; painting claims nothing.",
    verify: INT("Key follows from comparing two exhibits; the stored-materials point is checked against A201 §9.3.2 in cs-fh-11."), hist: H },
  mc({ id: "cs-fh-10", diff: 3, lvl: 3, obj: "ce-3.3", ex: ["EX-07", "EX-05", "EX-03"], lesson: "ce-payapps",
    q: "Considering only the roofing line, by how much should the amount certified for Application No. 7 be less than the amount applied for?",
    opts: ["$86,400", "$97,200", "$108,000", "$129,600"], ans: 1,
    why: ["This is the value of the roofing actually in place, net of retainage ($96,000 × 0.90), not the reduction.", "Correct. Claimed $204,000 − observed 40% × $240,000 = $96,000 → $108,000 overstated; less 10% retainage, the payment difference is $97,200.", "This is the reduction in work completed before retainage; the payment is net of retainage.", "This removes the whole amount for this period ($144,000 × 0.90)."],
    steps: ["Observed = 40% × $240,000 = $96,000", "Overstated = $204,000 − $96,000 = $108,000", "Net of 10% retainage: $108,000 × 0.90 = <b>$97,200</b>"],
    explain: "Certify what the architect determines is properly due, and notify the owner and contractor of the reasons for the reduction (A201 §9.4.1 and §9.5.1).", verify: CALC("(204,000 − 0.40 × 240,000) × 0.90 = 97,200. Withholding grounds checked in A201 §9.4.1 and §9.5.1.") }),
  mc({ id: "cs-fh-11", diff: 2, lvl: 3, obj: "ce-3.3", ex: ["EX-07", "EX-05", "EX-01"], lesson: "ce-payapps",
    q: "In Application No. 6 the architect excluded the $85,000 of overhead doors (EX-01). In Application No. 7 they appear again as stored materials (EX-07). What is the right treatment now?",
    opts: ["Exclude them again, because they were excluded before", "Include them, less retainage: they are delivered and suitably stored on site, with insurance and a bill of sale", "Include them only after they are installed", "Include them without retainage, since they are stored, not installed"], ans: 1,
    why: ["The earlier reason (off site, not approved, no insurance or title) no longer applies.", "Correct. A201 §9.3.2 allows payment for materials delivered and suitably stored at the site, conditioned on procedures that protect the owner’s title and insure the materials.", "Payment for suitably stored materials does not wait for installation.", "Retainage in EX-03 applies to work completed and stored."],
    explain: "Read the stored-materials facts each month; the answer depends on location, protection, insurance and title.", verify: SRC("§9.3.2", "Delivered and suitably stored at the site; insurance and title procedures.") }),
  { id: "cs-fh-12", type: "ms", pick: 2, diff: 2, lvl: 3, obj: "ce-2.2", ex: ["EX-06"], fmt: "Case study", lesson: "ce-observation",
    q: "Which acceptance requirements in EX-06 do the slab test results fail? Select two.",
    opts: ["The average of three consecutive tests is below 4,000 psi", "A test is more than 500 psi below 4,000 psi", "Slump is outside 3–5 in", "Air content is outside 5–7%", "Test 1 is below the specified strength"],
    ans: [0, 1],
    why: ["Correct. Tests 1–3 average 3,803 psi; tests 2–4 average 3,780 psi.", "Correct. Test 3 is 3,410 psi, 590 psi below f′c.", "All slumps are 3½–4½ in.", "All air contents are 5.5–6.5%.", "Test 1 is 4,120 psi, above f′c."],
    steps: ["(4,120 + 3,880 + 3,410) ÷ 3 = 3,803 psi < 4,000", "(3,880 + 3,410 + 4,050) ÷ 3 = 3,780 psi < 4,000", "4,000 − 3,410 = 590 psi > 500"],
    explain: "Apply both criteria exactly as the specification states them.", verify: CALC("Averages 11,410 ÷ 3 = 3,803.3 and 11,340 ÷ 3 = 3,780; 4,000 − 3,410 = 590."), hist: H },
  mc({ id: "cs-fh-13", diff: 3, lvl: 3, obj: "ce-3.4", ex: ["EX-06", "EX-05"], lesson: "ce-observation",
    q: "The slab fails acceptance (EX-06). The structural engineer asks for cores from pour 3. Who pays for the coring and testing, and the related architect and engineer services, if the cores also fail?",
    opts: ["The owner, because the owner retained the testing agency", "The contractor, because tests revealed work not in accordance with the Contract Documents", "The architect, because the field reports did not catch it earlier", "The ready-mix supplier, directly to the owner"], ans: 1,
    why: ["Who retains the agency does not decide who pays for failures.", "Correct. A201 §13.4.3: when tests reveal failure to comply, the costs made necessary by the failure, including repeated procedures and the architect’s services and expenses, are at the contractor’s expense.", "Site visits are not exhaustive inspections (A201 §4.2.2).", "The supplier is the contractor’s concern; the owner’s contract is with the contractor."],
    explain: "Report the failure to the owner (A201 §4.2.3), get the engineer’s evaluation, and let the contract assign the cost.", verify: SRC("§13.4.3", "Costs made necessary by failure, including repeated procedures and architect’s services, at contractor’s expense.") }),
  mc({ id: "cs-fh-14", diff: 2, lvl: 3, obj: "ce-3.1", ex: ["EX-08", "EX-03"], lesson: "ce-changes",
    q: "Using the markups in the contract (EX-03), what amount should the architect recommend for PCO-9 (EX-08)?",
    opts: ["$16,800", "$16,968", "$17,776", "$18,584"], ans: 1,
    why: ["This leaves out the 1% bond the contract allows.", "Correct. $16,000 × 1.05 = $16,800; plus 1% bond = $16,968.", "This applies the 10% rate for the contractor’s own work, plus bond.", "This is the amount requested, with 15% markup on subcontracted work."],
    steps: ["Subcontract price $16,000 + 5% = $16,800", "Bond 1%: $16,800 × 1.01 = <b>$16,968</b>"],
    explain: "Check each markup against the agreement, not against what is customary.", verify: CALC("16,000 × 1.05 × 1.01 = 16,968; distractor 16,000 × 1.10 × 1.01 = 17,776.") }),
  mc({ id: "cs-fh-15", diff: 3, lvl: 3, obj: "ce-3.1", ex: ["EX-09", "EX-02", "EX-07"], lesson: "ce-changes",
    q: "The contractor includes $7,400 for CCD-1 in Application No. 7, and the price is still disputed (EX-09). What should the architect certify for that work?",
    opts: ["Nothing until a change order is signed", "$7,400, because the contractor has done the work", "The amount the architect determines, in professional judgment, to be reasonably justified, as an interim determination", "$4,000, the owner’s figure"], ans: 2,
    why: ["Payment for work under a CCD does not wait for agreement on price.", "The architect does not simply accept the contractor’s figure.", "Correct. A201 §7.3.9: the architect makes an interim determination for monthly certification; either party may still assert a claim.", "The architect judges the amount independently; it is not the owner’s figure by default."],
    explain: "A CCD keeps the work moving; the interim determination keeps the money moving while the price is settled.", verify: SRC("§7.3.9", "Interim determination of CCD cost for monthly certification.") }),
  mc({ id: "cs-fh-16", diff: 2, lvl: 3, obj: "ce-2.1", ex: ["EX-05"], lesson: "ce-observation",
    q: "What should the architect do about the safety observation in field report No. 14 (EX-05)?",
    opts: ["Nothing; safety is solely the contractor’s responsibility", "Tell the workers to come down and stop work at the roof edge", "Point out the hazard to the contractor’s superintendent at once, confirm it in writing, and tell the owner", "Direct the contractor on how to install guardrails"], ans: 2,
    why: ["Having no contractual control over safety does not mean ignoring a hazard the architect has seen.", "Directing the contractor’s workers is control of means and methods, which A201 leaves to the contractor.", "Correct. A201 §4.2.2 leaves safety precautions solely to the contractor, so the architect reports the hazard rather than directing the work.", "How to protect the edge is a means and method."],
    explain: "The architect reports the hazard and records it without taking control of the work. The duty to speak up comes from professional ethics and judgment rather than from A201.", verify: INT("A201 §4.2.2 checked for the limits of the architect’s role. The duty to notify the contractor and owner is professional practice and ethics, not A201 text, so the record stays internal.") }),
  mc({ id: "cs-fh-17", diff: 2, lvl: 3, obj: "ce-4.1", ex: ["EX-10"], lesson: "ce-payapps",
    q: "After the May 11 inspection (EX-10), what should the architect do?",
    opts: ["Issue the certificate of Substantial Completion dated May 10, with the doors on the punch list", "Notify the contractor that the work is not substantially complete; the contractor completes the work and requests another inspection", "Issue the certificate dated May 11, since most items are minor", "Tell the owner to take occupancy so the warranties can start"], ans: 1,
    why: ["The work cannot yet be used for its intended purpose: engines cannot leave through two doors and there is no occupancy permit.", "Correct. A201 §9.8.1 (occupy or use for its intended use) and §9.8.3 (architect’s inspection; contractor completes and requests reinspection).", "The test is usability for the intended purpose, not the count of items.", "Occupancy is not a device to start warranties; it needs its own agreement."],
    explain: "For a fire hall, working apparatus doors and occupancy approval are part of “intended use”.", verify: SRC("§9.8.1 and §9.8.3", "Definition of Substantial Completion; architect inspects and contractor completes before reinspection.") }),
  mc({ id: "cs-fh-18", diff: 3, lvl: 3, obj: "ce-4.1", ex: ["EX-10", "EX-03"], lesson: "ce-payapps",
    q: "At Substantial Completion on May 14, how much retainage should be released, before any other adjustment (EX-10, EX-03)?",
    opts: ["$236,000", "$436,000", "$448,000", "$472,000"], ans: 1,
    why: ["This halves the retainage; the contract does not say that.", "Correct. Retainage 10% × $4,720,000 = $472,000; hold 150% × $24,000 = $36,000; release $436,000.", "This holds only 100% of the punch-list value.", "This releases all retainage with work still incomplete."],
    steps: ["Retainage = 10% × $4,720,000 = $472,000", "Holdback = 150% × $24,000 = $36,000", "Release = $472,000 − $36,000 = <b>$436,000</b>"],
    explain: "A201 §9.8.5 releases retainage at Substantial Completion, adjusted for work that is incomplete or not in accordance; the agreement sets the holdback rate.", verify: CALC("0.10 × 4,720,000 = 472,000; 1.5 × 24,000 = 36,000; 472,000 − 36,000 = 436,000. Release principle checked in A201 §9.8.5.") }),
  mc({ id: "cs-fh-19", diff: 2, lvl: 3, obj: "ce-4.1", ex: ["EX-10", "EX-03"], lesson: "ce-payapps",
    q: "What date of Substantial Completion should the certificate establish, and what liquidated damages follow from it (EX-10, EX-03)?",
    opts: ["May 10; $12,000", "May 11; $13,200", "May 14; $16,800", "April 30; $0"], ans: 2,
    why: ["May 10 is the contractor’s notice, not the date the work was substantially complete.", "On May 11 the work did not meet the definition.", "Correct. The architect’s certificate establishes the date (A201 §9.8.4): May 14. May 1 to May 14 is 14 days × $1,200 = $16,800.", "The work was not substantially complete on April 30."],
    steps: ["Required by April 30; achieved May 14", "Days late = 14 (May 1–14)", "14 × $1,200 = <b>$16,800</b>"],
    explain: "The date decides liquidated damages, the start of warranties and the shift of insurance and utilities responsibilities.", verify: CALC("May 14 − April 30 = 14 days; 14 × 1,200 = 16,800. Date-setting role checked in A201 §9.8.4.") }),
  { id: "cs-fh-20", type: "ms", pick: 3, diff: 2, lvl: 3, obj: "ce-4.2", ex: ["EX-11", "EX-03"], fmt: "Case study", lesson: "ce-payapps",
    q: "Which items must the architect still receive before final payment can become due (EX-11)? Select three.",
    opts: ["Consent of surety to final payment", "Affidavit that payrolls, bills and other indebtedness have been paid", "Record drawings", "An updated construction schedule", "The contractor’s internal job-cost report"],
    ans: [0, 1, 2],
    why: ["Correct. A201 §9.10.2(4); EX-03 shows bonds were furnished.", "Correct. A201 §9.10.2(1).", "Correct. Section 01 77 00 1.5 requires them with the final application.", "A schedule has no purpose at closeout.", "The contractor’s internal costs are not a closeout requirement in a stipulated-sum contract."],
    explain: "Check the General Conditions list and the Division 01 closeout section together. The two open punch items also need to be finished or valued.", verify: SRC("§9.10.2", "Affidavit, insurance certificate and statement, consent of surety, special warranties; record drawings from the project specification in the exhibit."), hist: H },
  mc({ id: "cs-fh-21", diff: 2, lvl: 3, obj: "ce-4.2", ex: ["EX-11", "EX-10"], lesson: "ce-payapps",
    q: "On December 3, 2027, the owner reports the roof leak described in EX-11. What applies?",
    opts: ["The owner must claim under the manufacturer’s roof warranty only", "The contractor must correct the nonconforming seams promptly after written notice from the owner, because the defect was found within one year of Substantial Completion", "The architect issues a CCD so the contractor is paid to repair it", "Final payment ended the contractor’s responsibility"], ans: 1,
    why: ["The manufacturer’s warranty is in addition to the contractor’s obligations.", "Correct. A201 §12.2.2.1: within one year after Substantial Completion (May 14, 2027), the contractor corrects nonconforming work promptly after the owner’s written notice.", "Correcting its own nonconforming work is at the contractor’s cost.", "A201 §12.2.5: the one-year period does not limit the contractor’s other obligations, and final payment does not cancel the correction duty."],
    explain: "Two separate protections apply: the contractor’s correction duty and the manufacturer’s warranty. Neither replaces the other.", verify: SRC("§12.2.2.1 and §12.2.5", "One-year correction period from Substantial Completion after written notice; not a limitation of other obligations.") })
);
c.questions.forEach(q => { if (!q.ref && q.ex) q.ref = "Case exhibits " + q.ex.join(", ") + (q.verify && q.verify.loc ? "; " + q.verify.loc : ""); });
ARE.QLEVEL = ARE.QLEVEL || {};
Object.assign(ARE.QLEVEL, { "cs-fh-6": "apply", "cs-fh-7": "judge", "cs-fh-8": "apply", "cs-fh-9": "analyze", "cs-fh-10": "apply", "cs-fh-11": "analyze", "cs-fh-12": "analyze", "cs-fh-13": "judge", "cs-fh-14": "apply", "cs-fh-15": "judge", "cs-fh-16": "judge", "cs-fh-17": "judge", "cs-fh-18": "apply", "cs-fh-19": "analyze", "cs-fh-20": "apply", "cs-fh-21": "judge" });
})();
