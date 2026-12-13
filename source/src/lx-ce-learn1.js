/* ============================================================
   CE instruction, batch 1 (Claude, 2026-12-12).
   - ce-observation → ce-1.1 (advising the owner through bidding, by delivery method) and ce-4.2
     (evaluating building design and performance after completion).
   - ce-payment → ce-1.2 (criteria for selecting contractors).
   Sources read this session: B101–2017 §3.5.1, §3.5.2.2 (bidding duties), §3.5.3.2 (negotiated proposals),
   §3.6.6.1 and §3.6.6.5 (meeting within one year to review facility operations and performance, without
   additional compensation, on the owner's request), §4.2.1.6 and §4.2.1.9 (alternate bid preparation
   and evaluating bidder qualifications are Additional Services); A201–2017 §12.2.2.1 (one-year
   correction period). Energy conversions (1 kWh = 3.412 kBtu; 1 therm = 100 kBtu) are standard
   values. Bid figures and scores are fictional teaching values; every number was recomputed.
   ============================================================ */
(function () {
const L = (id) => (ARE.LESSONS || []).find(l => l.id === id);
const WX = (o) => `<div class="wx"><div class="wx-h"><span class="eyebrow">Worked example</span><b>${o.title}</b></div>
<dl class="wx-g"><dt>Problem</dt><dd>${o.problem}</dd><dt>Given</dt><dd>${o.given}</dd></dl>
<ol class="wx-steps">${o.steps.map(s => `<li>${s}</li>`).join("")}</ol>
<dl class="wx-g"><dt>Result</dt><dd>${o.result}</dd><dt>What it means</dt><dd>${o.interpret}</dd><dt>Common errors</dt><dd>${o.errors}</dd></dl></div>`;
const TRAPS = (items) => `<div class="callout"><b>Misconceptions and exam traps</b><ul>${items.map(t => `<li>${t}</li>`).join("")}</ul></div>`;
const ONEXAM = (t) => `<p class="muted"><b>On the ARE:</b> ${t}</p>`;
const LINKS = (items) => `<p class="muted"><b>Connects to:</b> ${items.map(([h, t]) => `<a href="#lesson-${h}">${t}</a>`).join(" · ")}</p>`;
const FIG = (svg, cap) => `<figure class="figure">${svg}<figcaption>${cap}</figcaption></figure>`;
const AR = (id) => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>`;

/* ---------- bidding timeline ---------- */
const BT = [[["Issue bidding", "documents"], "B101 §3.5.2.2.1"], [["Pre-bid", "conference"], "§3.5.2.2.2"], [["Questions →", "addenda to all"], "§3.5.2.2.3"], [["Last addendum", "(date per the", "instructions)"], ""], [["Bid opening;", "results sent"], "§3.5.2.2.4"], [["Evaluate:", "responsive?", "responsible?"], "§3.5.1"], [["Owner awards;", "contract signed"], "§3.5.1"]];
const bidSvg = `<svg viewBox="0 0 720 184" role="img" aria-label="Bidding period timeline from issuing bidding documents through the pre-bid conference, addenda, bid opening, evaluation and award, with the B101 sections that assign the architect's role">
<g class="dg-text" font-size="11">${AR("cex-a1")}
<text x="10" y="16" font-weight="700">Design-bid-build: the architect's role through bidding (B101–2017 §3.5)</text>
<line x1="20" y1="100" x2="705" y2="100" stroke="currentColor" stroke-width="2" marker-end="url(#cex-a1)"/>
${BT.map(([ls, s], i) => { const x = 40 + i * 104, up = i % 2 === 0, last = i === BT.length - 1, a = last ? ' text-anchor="end"' : "", tx = last ? x + 8 : x - 6;
  const y0 = up ? 50 : 132; return `<circle cx="${x}" cy="100" r="6" class="${i === 5 ? "dg-accent2" : "dg-soft"}" stroke="currentColor"/><line x1="${x}" y1="${up ? 94 : 106}" x2="${x}" y2="${up ? 76 : 118}" stroke="currentColor" stroke-opacity="0.5"/>
${ls.map((w, k) => `<text x="${tx}" y="${y0 + k * 13}"${a}${k === 0 ? ' font-weight="700"' : ""}>${k === 0 ? (i + 1) + " " : ""}${w}</text>`).join("")}${s ? `<text x="${tx}" y="${up ? 36 : y0 + ls.length * 13 + 2}" font-size="10" opacity="0.8"${a}>${s}</text>` : ""}`; }).join("")}
</g></svg>`;

/* ---------- performance timeline ---------- */
const perfSvg = `<svg viewBox="0 0 720 200" role="img" aria-label="Post-construction timeline: substantial completion starts the one-year correction period and warranties; commissioning, the owner-requested performance meeting before one year, and post-occupancy evaluation follow">
<g class="dg-text" font-size="11">${AR("cex-a2")}
<text x="10" y="18" font-weight="700">After substantial completion: when performance is checked, and under which document</text>
<line x1="40" y1="90" x2="700" y2="90" stroke="currentColor" stroke-width="2" marker-end="url(#cex-a2)"/>
${[["SC", 40], ["6 mo", 260], ["11 mo", 443], ["1 yr", 480]].map(([t, x]) => `<line x1="${x}" y1="84" x2="${x}" y2="96" stroke="currentColor"/><text x="${x}" y="112" text-anchor="middle">${t}</text>`).join("")}
<rect x="40" y="40" width="440" height="22" rx="4" class="dg-accent2" stroke="currentColor"/><text x="48" y="55">One-year correction period (A201 §12.2.2.1); warranties begin</text>
<rect x="40" y="130" width="230" height="22" rx="4" class="dg-soft" stroke="currentColor"/><text x="48" y="145">Seasonal commissioning, trend data</text>
<rect x="380" y="130" width="100" height="22" rx="4" class="dg-soft" stroke="currentColor"/><text x="386" y="145">Walk-through</text><text x="500" y="80">longer warranties continue →</text>
<text x="10" y="176">Before one year, on the owner's request: meeting on operations and performance (B101 §3.6.6.5)</text>
<text x="10" y="192">POE and energy benchmarking need 12+ months of data.</text>
</g></svg>`;

/* ---------- selection spectrum ---------- */
const selSvg = `<svg viewBox="0 0 720 190" role="img" aria-label="Contractor selection methods on a spectrum from lowest responsive responsible bid, through best value, to qualifications-based selection with negotiated price, showing what each weighs">
<g class="dg-text" font-size="11">${AR("cex-a3")}
<text x="10" y="18" font-weight="700">How much does price decide? Contractor selection methods</text>
<line x1="20" y1="60" x2="700" y2="60" stroke="currentColor" stroke-width="2" marker-end="url(#cex-a3)" marker-start="url(#cex-a3)"/>
<text x="20" y="48">Price decides</text><text x="700" y="48" text-anchor="end">Qualifications decide</text>
${[["Low bid", ["Lowest responsive,", "responsible bidder", "Public DBB default"]], ["Prequalified low bid", ["Screen pass/fail,", "then lowest price", "Private; some public"]], ["Best value", ["Weighted price and", "non-price factors", "Stated in the RFP"]], ["Qualifications-based", ["Choose firm first,", "then negotiate price", "CMAR, design-build"]]].map(([h, ls], i) => { const x = 20 + i * 172; return `<rect x="${x}" y="76" width="160" height="100" rx="6" class="${i === 2 ? "dg-accent2" : "dg-soft"}" stroke="currentColor"/><text x="${x + 8}" y="96" font-weight="700">${h}</text>${ls.map((l, k) => `<text x="${x + 8}" y="${116 + k * 16}">${l}</text>`).join("")}`; }).join("")}
</g></svg>`;

/* ================= ce-observation ================= */
const obs = L("ce-observation");
if (obs) obs.body += `
<h3 id="cex-bidding">Advising the owner through bidding</h3>
<p>The architect's job in bidding is to keep the competition <strong>fair and the bids comparable</strong>. Under B101–2017 §3.5.2.2, for competitive bidding the architect:</p>
<ul>
<li>distributes the bidding documents;</li>
<li>runs the pre-bid conference;</li>
<li>answers bidders' questions only through addenda to every bidder;</li>
<li>conducts the bid opening and distributes the results as the owner directs.</li>
</ul>
<p>For negotiated proposals (§3.5.3.2) the architect joins interviews and negotiations and reports the results. Either way the architect <em>assists</em>: the owner decides and awards (§3.5.1).</p>
${FIG(bidSvg, "Every bidder must see the same information at the same time. That is why questions are answered by addendum, and why the last addendum date matters.")}
<table class="tbl"><thead><tr><th>Delivery method</th><th>What is bid or proposed</th><th>The architect's advisory focus</th></tr></thead><tbody>
<tr><td>Design-bid-build (public)</td><td>Lump sum on complete documents</td><td>Clear, complete documents; addenda to all; check responsiveness; the statute usually requires award to the lowest responsive, responsible bidder</td></tr>
<tr><td>Design-bid-build (private)</td><td>Lump sum, often to a prequalified list</td><td>Help set prequalification criteria; compare bids on the same scope</td></tr>
<tr><td>CM at risk</td><td>Fee and general conditions first; GMP later on partial documents</td><td>Review the GMP's assumptions, allowances and exclusions against the design</td></tr>
<tr><td>Design-build</td><td>Price and design together</td><td>On the owner's side: performance criteria that let proposals be compared</td></tr>
</tbody></table>
<p><strong>Alternates</strong> let the owner adjust scope at bid time. Preparing them at the owner's request is an Additional Service (B101 §4.2.1.6). The bidding requirements should say how alternates will be accepted and how the low bidder is determined. Otherwise, choosing alternates after the bids are opened can change who is low, which invites protests.</p>
${WX({ title: "Who is the low bidder once alternates are accepted?", problem: "Three bids come in for a $4.20M budget. The instructions say alternates are accepted in numbered order and the low bidder is determined on base bid plus accepted alternates.",
  given: "Base bids: A $3.95M, B $4.02M, C $3.98M. Alternate 1 (add canopy): A +$0.12M, B +$0.06M, C +$0.10M. Alternate 2 (deduct terrazzo for resilient flooring): A −$0.09M, B −$0.05M, C −$0.11M. The owner accepts Alternates 1 and 2.",
  steps: ["A = 3.95 + 0.12 − 0.09 = $3.98M", "B = 4.02 + 0.06 − 0.05 = $4.03M", "C = 3.98 + 0.10 − 0.11 = $3.97M", "With Alternate 1 only: A 4.07, B 4.08, C 4.08 → A would be low"],
  result: "With both alternates accepted, <b>C is low at $3.97M</b>, within the $4.20M budget, although A had the lowest base bid.",
  interpret: "The low bidder depends on which alternates are taken. Stating the order of acceptance in advance protects the owner from claims of favoritism. The low bid is awarded only if the bidder is also responsive (bid bond, forms, addenda acknowledged) and responsible (able to perform).",
  errors: "Comparing base bids only; accepting alternates out of the stated order; treating a deduct alternate as an add; awarding to a nonresponsive low bid." })}
${TRAPS(["Answering one bidder's phone question privately. Every clarification goes to all bidders by addendum.", "\"Lowest bid wins.\" Only a bid that is both responsive and from a responsible bidder can win.", "The architect awards the contract. The owner awards; the architect assists.", "Evaluating bidders' qualifications is an Additional Service under B101 §4.2.1.9 unless the agreement says otherwise."])}
${ONEXAM("Expect a bid tabulation with alternates, or a bidder question during bidding. Recompute the totals in the stated order, and route every clarification through an addendum.")}
${LINKS([["ce-payment", "CE: contractor selection and payment"], ["pjm-delivery-docs", "PjM: documents for each delivery method"], ["pdd-specs", "PDD: alternates in Division 01"]])}

<h3 id="cex-performance">Evaluating building performance after completion</h3>
<p>Evaluation does not end at substantial completion. Under A201 §12.2.2.1 the contractor must correct nonconforming work found within <strong>one year</strong> of substantial completion. Warranties usually start on the same date. Under B101 §3.6.6.5, if the owner asks, the architect meets with the owner <strong>before that year ends</strong> to review facility operations and performance, at no added fee. Plan the evidence so that the meeting can act on it.</p>
${FIG(perfSvg, "Schedule the walk-through about 11 months after substantial completion, so that defects can be reported while the contractor still must correct them.")}
<table class="tbl"><thead><tr><th>Tool</th><th>What it measures</th><th>Compared against</th></tr></thead><tbody>
<tr><td>Commissioning</td><td>Whether systems work as designed, across seasons</td><td>The owner's project requirements and the design basis</td></tr>
<tr><td>Energy use intensity (EUI)</td><td>Annual site energy per square foot (kBtu/sf·yr)</td><td>The design target and peer buildings (benchmarking)</td></tr>
<tr><td>Post-occupancy evaluation</td><td>Comfort, function, satisfaction, use of space</td><td>The program and the design intent</td></tr>
<tr><td>11-month walk-through</td><td>Defects and failed work</td><td>The contract documents, within the correction period</td></tr>
</tbody></table>
${WX({ title: "Is the building meeting its energy target?", problem: "After a full year of occupancy, compare actual energy use with the design target.",
  given: "48,000 sf office. Annual use: 1,050,000 kWh electricity and 9,000 therms natural gas. Design target EUI 60 kBtu/sf·yr. 1 kWh = 3.412 kBtu; 1 therm = 100 kBtu.",
  steps: ["Electricity = 1,050,000 × 3.412 = 3,582,600 kBtu", "Gas = 9,000 × 100 = 900,000 kBtu", "Total = 4,482,600 kBtu ÷ 48,000 sf = 93.4 kBtu/sf·yr", "93.4 ÷ 60 = 1.56 → 56% above target"],
  result: "Actual EUI ≈ <b>93 kBtu/sf·yr</b>, about 56% above the 60 target.",
  interpret: "A gap this large calls for investigation before the correction period ends: are controls and schedules set as designed (commissioning), are occupancy and hours as assumed, is any equipment failing? Some causes are correctable work; others are operations or changed use.",
  errors: "Adding kWh and therms without converting to a common unit; dividing by the wrong area; comparing a partial year with an annual target; assuming every gap is a construction defect." })}
${TRAPS(["The one-year correction period is not a limit on the contractor's other obligations or on warranties that last longer.", "The performance meeting is at the owner's request (B101 §3.6.6.5); it is not automatic.", "Commissioning checks systems against the owner's requirements; it is not the architect's site observation."])}
${ONEXAM("Questions give a post-occupancy finding (high energy use, comfort complaints, a leak at month 10) and ask what to do or under which provision. Check timing against substantial completion first.")}
${LINKS([["ce-payment", "CE: closeout and completion"], ["ppd-envelope", "PPD: envelope performance"], ["pcm-risk", "PcM: risk and warranties"]])}
`;

/* ================= ce-payment ================= */
const pay = L("ce-payment");
if (pay) pay.body += `
<h3 id="cex-select">Criteria for selecting contractors</h3>
<p>Selection answers two questions. <strong>Is the bid responsive?</strong> Did it follow the bidding requirements: forms, bid security, addenda acknowledged, no unauthorized qualifications? <strong>Is the bidder responsible?</strong> Can it perform: experience, financial capacity, bonding capacity, safety record, workload, key staff, references? Public owners usually must award to the lowest responsive, responsible bidder. Private owners can prequalify, weigh other factors or negotiate. Evaluating bidders' qualifications is an Additional Service under B101 §4.2.1.9.</p>
${FIG(selSvg, "Moving right gives the owner more control over who builds, and less direct price competition.")}
<table class="tbl"><thead><tr><th>Criterion</th><th>Evidence to ask for</th><th>Why it matters</th></tr></thead><tbody>
<tr><td>Similar experience</td><td>Comparable projects, with references</td><td>Predicts quality and schedule on this building type</td></tr>
<tr><td>Bonding capacity</td><td>Surety letter stating single and aggregate limits</td><td>A surety's independent check on capacity</td></tr>
<tr><td>Financial capacity</td><td>Financial statements, current backlog</td><td>Ability to fund work between payments</td></tr>
<tr><td>Safety record</td><td>Experience modification rate, incident history</td><td>Risk to people, schedule and insurance cost</td></tr>
<tr><td>Key personnel</td><td>Named superintendent and project manager</td><td>The team, not the company name, runs the job</td></tr>
</tbody></table>
${WX({ title: "Best-value selection with a weighted score", problem: "A private owner's RFP weights price 50%, experience 25%, schedule 15% and safety 10%. Price points = (lowest price ÷ this price) × 100. Who wins?",
  given: "X: $5.20M; experience 70, schedule 80, safety 90. Y: $5.00M; 60, 70, 60. Z: $5.35M; 95, 90, 95.",
  steps: ["Price points: X = 5.00 ÷ 5.20 × 100 = 96.2; Y = 100; Z = 5.00 ÷ 5.35 × 100 = 93.5", "X = 0.5 × 96.2 + 0.25 × 70 + 0.15 × 80 + 0.10 × 90 = 48.1 + 17.5 + 12.0 + 9.0 = 86.6", "Y = 50.0 + 15.0 + 10.5 + 6.0 = 81.5", "Z = 46.7 + 23.75 + 13.5 + 9.5 = 93.5"],
  result: "<b>Z scores highest (93.5)</b> despite the highest price; Y, the low bidder, scores lowest.",
  interpret: "Best value is defensible only if the weights and scoring method were published in the RFP before proposals arrived. The owner pays $0.35M more than the low price for stronger experience, schedule and safety. That is the owner's decision, which the architect helps document.",
  errors: "Scoring price on a scale where higher price earns more points; changing weights after seeing proposals; using best value where a public statute requires the low responsive, responsible bid." })}
${TRAPS(["Responsive is about the bid; responsible is about the bidder.", "A lower bid with a missing bid bond is nonresponsive; it cannot simply be fixed after the opening.", "Prequalification is set before bidding; it is not a way to reject a low bidder afterwards."])}
${ONEXAM("Expect a bid list with one irregularity (missing bond, an unacknowledged addendum, a qualified bid) or a scoring table. Decide responsiveness first, then responsibility, then price.")}
${LINKS([["ce-observation", "CE: advising through bidding"], ["pcm-delivery", "PcM: delivery methods"]])}
`;
})();
