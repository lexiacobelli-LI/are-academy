/* ============================================================
   PcM instruction, batch 1 (Claude, 2026-12-12): pcm-risk → pcm-1.3, 1.4, 2.2, 4.1.
   Adds two teaching sections: (1) risk strategies and the standard of care; (2) how professional
   liability insurance actually responds (claims-made trigger, retroactive date, tail, limits and
   deductibles) and how contract language changes coverage.
   Sources read this session (printed page numbers):
   - AIA, Architect's Handbook of Professional Practice, 15th ed. (2014): §16.1 Table 16.1 (avoid,
     transfer, assume, control), p. 989; limitation of liability, p. 994; §16.2 claims-made, retroactive
     date, deductible per claim, hold-harmless forms (limited, intermediate, broad) and contractual
     promises that may not be insured, p. 1008; tail coverage, p. 1009; first-dollar defense, p. 1010.
   - B101–2017 §2.2 (standard of care) and §2.5 (insurance the owner requires beyond the architect's
     normal coverage is paid by the owner).
   Policy limits, deductibles and claim amounts are fictional teaching values. Whether claim expenses
   reduce the limit depends on the policy; the worked example states its assumption.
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

const Q4 = [["Avoid", ["Decline project types or clients", "outside your experience;", "screen clients before you sign"]], ["Transfer", ["Insurance; fair contract terms;", "consultants carry their share;", "owner furnishes surveys, geotech"]],
  ["Assume", ["Accept appropriate work, but", "keep cash for deductibles", "and uninsured costs"]], ["Control", ["QA/QC, checklists, training;", "document decisions;", "early counsel when claims arise"]]];
const stratSvg = `<svg viewBox="0 0 720 250" role="img" aria-label="Four strategies for managing practice risk: avoid, transfer, assume and control, with examples of each">
<g class="dg-text" font-size="11">
<text x="10" y="18" font-weight="700">Four strategies to manage risk (after AIA Handbook, Table 16.1)</text>
${Q4.map(([h, ls], i) => { const x = 10 + (i % 2) * 355, y = 30 + Math.floor(i / 2) * 108; return `<rect x="${x}" y="${y}" width="345" height="98" rx="6" class="${i === 1 ? "dg-accent2" : "dg-soft"}" stroke="currentColor"/><text x="${x + 10}" y="${y + 20}" font-weight="700" font-size="13">${h}</text>${ls.map((l, k) => `<text x="${x + 10}" y="${y + 42 + k * 16}">${l}</text>`).join("")}`; }).join("")}
<text x="10" y="246" font-size="10">Most firms use all four. Insurance is only one form of transfer, and it covers only what the policy covers.</text></g></svg>`;

const yx = (yr) => 70 + (yr - 2015) * 50;        // 2015 → 70 px, 50 px per year to 2027
const cmSvg = `<svg viewBox="0 0 720 230" role="img" aria-label="Claims-made timeline: retroactive date 2015, project designed in 2019, claim made in 2026; the policy in force in 2026 responds if the act is after the retroactive date; a lapse without tail coverage leaves no coverage">
<g class="dg-text" font-size="11">
<text x="10" y="18" font-weight="700">Claims-made: the policy in force when the claim is made responds</text>
<line x1="${yx(2015)}" y1="120" x2="${yx(2027) + 10}" y2="120" stroke="currentColor" stroke-width="2"/>
${[2015, 2017, 2019, 2021, 2023, 2025, 2027].map(y => `<line x1="${yx(y)}" y1="114" x2="${yx(y)}" y2="126" stroke="currentColor"/><text x="${yx(y)}" y="142" text-anchor="middle">${y}</text>`).join("")}
${Array.from({ length: 12 }, (_, i) => `<rect x="${yx(2015 + i) + 2}" y="88" width="46" height="20" rx="3" class="dg-soft" stroke="currentColor" stroke-opacity="0.5"/>`).join("")}
<text x="${yx(2016) + 10}" y="80">Annual claims-made policies, renewed each year since 2015</text>
<path d="M${yx(2015)} 44 v66" stroke="currentColor" stroke-width="2" stroke-dasharray="3 3"/><text x="${yx(2015) + 6}" y="50" font-weight="700">Retro date 2015</text>
<circle cx="${yx(2019)}" cy="120" r="6" class="dg-accent2" stroke="currentColor"/><text x="${yx(2019) - 40}" y="164">Design error (2019)</text>
<circle cx="${yx(2026) + 15}" cy="120" r="6" class="dg-accent2" stroke="currentColor"/><text x="${yx(2026) - 85}" y="164">Claim made (2026)</text>
<text x="10" y="192">Covered by the 2026–27 policy: the act (2019) is after the retro date, and the claim arrives while insured.</text>
<text x="10" y="208">Not covered: coverage lapsed in 2025 with no tail, or a new policy with a 2022 retro date (no prior acts).</text>
<text x="10" y="224">The year the error was made does not decide coverage; the year the claim is made does.</text></g></svg>`;

const risk = L("pcm-risk");
if (risk) risk.body += `
<h3 id="pcx-strategies">Managing practice risk: four strategies and the standard of care</h3>
<p>Risk in practice is managed in four ways (AIA Handbook, §16.1, Table 16.1):</p>
<ul>
<li><strong>Avoid:</strong> choose suitable projects and clients.</li>
<li><strong>Transfer:</strong> use contracts and insurance.</li>
<li><strong>Assume:</strong> accept the risk, with cash to cover deductibles.</li>
<li><strong>Control:</strong> use good practice, education and early counsel.</li>
</ul>
<p>The yardstick for negligence does not change. Under B101–2017 §2.2 the architect performs "consistent with the professional skill and care ordinarily provided by architects practicing in the same or similar locality under the same or similar circumstances." That is a standard of reasonable care, not perfection.</p>
${FIG(stratSvg, "Choosing the client is risk management too. Insurance transfers only the risks the policy covers.")}
<p><strong>Contract language moves you off the standard of care.</strong> Words like <em>guarantee</em>, <em>warrant</em> or <em>ensure</em>, or a promise to meet "the highest standard", create obligations beyond negligence. The Handbook warns that a promise made only by contract "may not be covered by insurance" (p. 1008).</p>
<p>The same applies to hold-harmless (indemnity) clauses. The Handbook describes three forms:</p>
<table class="tbl"><thead><tr><th>Indemnity form (AIA Handbook p. 1008)</th><th>What the architect accepts</th><th>Typical response</th></tr></thead><tbody>
<tr><td>Limited</td><td>Responsibility for its own negligence, protecting the other party from vicarious liability</td><td>Generally acceptable and insurable</td></tr>
<tr><td>Intermediate</td><td>Its own negligence plus a share of joint and concurrent negligence</td><td>Negotiate to "to the extent caused by" the architect's negligence</td></tr>
<tr><td>Broad</td><td>All liability, including the other party's sole negligence</td><td>Strike; often unenforceable and uninsurable</td></tr>
</tbody></table>
<p><strong>Limitation of liability.</strong> Without one, liability has no cap. A claim above the policy limit is the firm's own loss. A limitation of liability is an agreement not to seek damages above an agreed amount. Courts have struck down limits that are unreasonably low compared with the value of the services (Handbook p. 994).</p>
${WX({ title: "Reviewing an owner-drafted indemnity clause", problem: "A client's agreement says: \"Architect shall indemnify and hold Owner harmless from all claims arising out of the Project.\" What should the architect do before signing?",
  given: "The firm carries professional liability insurance. The rest of the agreement uses the B101 standard of care.",
  steps: ["Classify the clause: \"all claims arising out of the Project\" includes claims caused by the owner or the contractor. That is the broad form.", "Coverage: the policy responds to the architect's negligence. Liability assumed only by contract may not be covered (Handbook p. 1008).", "Propose a limited form: indemnify \"to the extent caused by the negligent acts, errors or omissions of the Architect\".", "Have the insurer or broker and counsel review the change; record the negotiation."],
  result: "Do not sign the broad form. Negotiate a limited, negligence-based indemnity that matches the standard of care and the insurance.",
  interpret: "Contract review is risk transfer done correctly: the firm accepts the risks it controls and can insure, and declines the rest.",
  errors: "Assuming insurance covers anything the contract says; signing because the client is valued; treating the clause as boilerplate." })}
${TRAPS(["The standard of care is reasonable care under similar circumstances, not the best possible result.", "\"Certify\" in a contract can mean warranting facts; read what is being certified.", "No business entity protects an architect from liability for their own negligence.", "Insurance the owner requires beyond the firm's normal coverage is an owner cost under B101 §2.5."])}
${ONEXAM("Scenario items quote contract language or describe a client request and ask which response manages risk. Look for words that raise the standard of care, and for broad indemnities.")}
${LINKS([["pcm-ethics", "PcM: ethics and conduct"], ["pcm-firm", "PcM: firm structure"], ["pjm-agreements", "PjM: agreements"]])}

<h3 id="pcx-claimsmade">How professional liability insurance responds</h3>
<p>Professional liability (errors and omissions) policies are written on a <strong>claims-made</strong> basis. The claim must be made while the policy is in force, and a claims-made policy without retroactive coverage does not cover services performed before the date the policy states (Handbook p. 1008). The <strong>retroactive date</strong> sets how far back covered work may go; "full prior acts" means no restriction. A firm that stops buying coverage, or a retiring architect, needs an extended reporting endorsement (<strong>"tail"</strong>) for claims made later about earlier work (p. 1009).</p>
${FIG(cmSvg, "The design error (2019) and the claim (2026) are seven years apart. Coverage depends on the policy in force in 2026 and its retroactive date.")}
<p><strong>Limits and deductibles.</strong> A policy has a per-claim limit and an aggregate limit for the policy period. The deductible is paid <em>on each claim</em> (p. 1008). Some policies offer first-dollar defense, where the deductible applies only to damages and not to defense costs (p. 1010). Whether defense costs reduce the limit depends on the policy; read the declarations.</p>
${WX({ title: "Who pays what on a large claim?", problem: "A claim settles above the policy limit. How much does the insurer pay, and how much does the firm pay?",
  given: "Per-claim limit $1,000,000; aggregate $2,000,000; deductible $50,000 per claim. Assume defense costs are paid within the limit (as this policy's declarations state). Settlement $1,150,000; defense costs $210,000.",
  steps: ["Total loss = 1,150,000 + 210,000 = $1,360,000", "Firm pays the deductible: $50,000", "Insurer pays the lesser of the remaining loss ($1,310,000) and the per-claim limit ($1,000,000) = $1,000,000", "Firm pays the excess: 1,360,000 − 50,000 − 1,000,000 = $310,000", "Aggregate left for other claims this period: 2,000,000 − 1,000,000 = $1,000,000"],
  result: "Insurer <b>$1,000,000</b>; firm <b>$360,000</b> ($50,000 deductible + $310,000 above the limit).",
  interpret: "Limits must fit the firm's exposure. Defense inside the limit can exhaust coverage quickly, and a limitation of liability in the contract can cap the client's recovery. All of these are set before the project starts.",
  errors: "Subtracting the deductible from the limit; forgetting defense costs when they erode the limit; assuming the aggregate resets with each claim." })}
${TRAPS(["The policy in force when the claim is made responds, not the one in force when the work was done.", "Changing insurers with a later retroactive date silently removes coverage for older work.", "General liability covers bodily injury and property damage from operations, not design negligence.", "The deductible applies to each claim, not once a year."])}
${ONEXAM("Expect a timeline (design year, claim year, policy changes) or a loss with limits and a deductible. Check the claim date against continuous coverage and the retroactive date, then do the arithmetic.")}
${LINKS([["pcm-finance", "PcM: firm finances"], ["ce-payment", "CE: closeout and warranties"]])}
`;
})();
