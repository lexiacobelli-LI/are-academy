/* ============================================================
   CE curriculum batch 1 (Claude, 2026-12-10): payment certification, change mechanisms,
   construction administration workflows and the first fictional document examples.
   Coordinated with case-firehall (Westgate Fire Hall, Application No. 6). Contract statements
   describe how the AIA A101/A201–2017 family is generally structured (change orders signed by owner,
   contractor and architect; construction change directives signed by owner and architect; minor
   changes ordered by the architect without adjustment of sum or time; certification within seven days;
   conditions for stored materials); every tool and lesson states that the actual agreement governs.
   All forms shown here are original fictional documents, not AIA forms. Internal review; not legal advice.
   ============================================================ */
(function () {
const L = (id) => (ARE.LESSONS || []).find(l => l.id === id);
const CE = ARE.CEX = ARE.CEX || {};
const $ = (v) => (v < 0 ? "−$" : "$") + Math.abs(Math.round(v)).toLocaleString("en-US");
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const WX = (o) => `<div class="wx"><div class="wx-h"><span class="eyebrow">Worked example</span><b>${o.title}</b></div>
<dl class="wx-g"><dt>Problem</dt><dd>${o.problem}</dd><dt>Given</dt><dd>${o.given}</dd><dt>Required</dt><dd>${o.required}</dd><dt>Assumptions</dt><dd>${o.assume}</dd><dt>Method</dt><dd>${o.method}</dd></dl>
<ol class="wx-steps">${o.steps.map(s => `<li>${s}</li>`).join("")}</ol>
<dl class="wx-g"><dt>Result</dt><dd>${o.result}</dd><dt>What it means</dt><dd>${o.interpret}</dd><dt>Common errors</dt><dd>${o.errors}</dd><dt>In practice</dt><dd>${o.practice}</dd></dl></div>`;
const refocus = (host, attr, key) => setTimeout(() => { const n = host && host.querySelector(`[${attr}="${key}"]`); if (n) n.focus(); }, 0);

/* ---------- payment application (pure, tested) ---------- */
CE.PDEF = { orig: 4850000, co: 62000, done: 2910000, stored: 85000, storedOk: false, rW: 10, rS: 10, redAt: 0, redTo: 5, prev: 2250000 };
CE.pay = (s) => { const rev = s.orig + s.co, st = s.storedOk ? s.stored : 0, total = s.done + st, pct = rev > 0 ? total / rev : 0;
  const reduced = s.redAt > 0 && pct * 100 >= s.redAt; const rw = reduced ? s.redTo : s.rW, rs = reduced ? s.redTo : s.rS;
  const ret = s.done * rw / 100 + st * rs / 100, earned = total - ret, due = earned - s.prev, bal = rev - earned;
  return { rev, st, total, pct, reduced, rw, rs, ret, earned, due, bal, excluded: s.storedOk ? 0 : s.stored }; };
const pState = Object.assign({}, CE.PDEF);
CE.renderPay = (el) => { const s = pState, r = CE.pay(s);
  const f = (k, t, step, u) => `<label class="ix-f"><span>${t}</span><input type="number" step="${step}" value="${s[k]}" data-cep="${k}"><em>${u}</em></label>`;
  el.innerHTML = `<div class="ix-h"><span class="eyebrow">Interactive · payment certification</span><h4>Application for payment calculator</h4><p class="muted">Defaults are the Westgate Fire Hall, Application No. 6. Retainage rates and any reduction come from the owner–contractor agreement (and sometimes state law); the rules here are examples, not universal terms.</p></div>
<div class="ix-grid">${f("orig", "Original contract sum", 1000, "$")}${f("co", "Net change by change orders", 1000, "$")}${f("done", "Work completed to date", 1000, "$")}${f("stored", "Materials presently stored", 1000, "$")}${f("rW", "Retainage on completed work", 1, "%")}${f("rS", "Retainage on stored materials", 1, "%")}${f("redAt", "Reduce retainage at % complete (0 = never)", 5, "%")}${f("redTo", "Reduced retainage rate", 1, "%")}${f("prev", "Previous certificates for payment", 1000, "$")}</div>
<label class="pd-tg"><input type="checkbox" data-cep="storedOk" ${s.storedOk ? "checked" : ""}> Stored materials meet the agreement's conditions (for off-site storage: approved in advance, title to the owner documented, insured)</label>
<div class="scroll" tabindex="0" role="region" aria-label="Certificate calculation"><table class="tbl pa-tbl ce-pay"><tbody>
<tr><th scope="row">1. Original contract sum</th><td>${$(s.orig)}</td></tr>
<tr><th scope="row">2. Net change by change orders</th><td>${$(s.co)}</td></tr>
<tr><th scope="row">3. Contract sum to date (1 + 2)</th><td><b>${$(r.rev)}</b></td></tr>
<tr><th scope="row">4. Total completed and stored to date</th><td>${$(s.done)} + ${$(r.st)}${r.excluded ? ` (stored materials of ${$(r.excluded)} excluded)` : ""} = <b>${$(r.total)}</b> (${(r.pct * 100).toFixed(1)}% of line 3)</td></tr>
<tr><th scope="row">5. Retainage</th><td>${r.rw}% × ${$(s.done)} + ${r.rs}% × ${$(r.st)} = <b>${$(r.ret)}</b>${r.reduced ? ` (reduced rate applies at ${s.redAt}% complete)` : ""}</td></tr>
<tr><th scope="row">6. Total earned less retainage (4 − 5)</th><td><b>${$(r.earned)}</b></td></tr>
<tr><th scope="row">7. Less previous certificates</th><td>${$(s.prev)}</td></tr>
<tr><th scope="row">8. Current payment due (6 − 7)</th><td><b>${$(r.due)}</b>${r.due < 0 ? " — negative: previous certificates exceed what is now earned; correct earlier certificates (the architect may nullify or modify them)" : ""}</td></tr>
<tr><th scope="row">9. Balance to finish, including retainage (3 − 6)</th><td>${$(r.bal)}</td></tr></tbody></table></div>
<p class="muted" style="font-size:var(--t-xs)">Certifying payment states the architect's opinion, from site observations and the application, that the work has progressed as indicated and, to the best of the architect's knowledge, conforms to the documents. It is not an exhaustive inspection, a review of means and methods, or a check on how the contractor used earlier payments.</p>`; };

/* ---------- change mechanism decision tool ---------- */
CE.MECH = { rfi: "RFI response only (clarification)", minor: "Architect's supplemental instruction / minor change", co: "Change order", ccd: "Construction change directive", claim: "Claim (contractor's written notice)" };
CE.SCEN = [
  { id: "s1", t: "The finish schedule omits the paint colour for the bunk room. The contractor asks which colour to use. No cost or time effect.", ok: ["rfi", "minor"],
    why: { rfi: "Correct: an RFI answer that clarifies the documents, with no change in sum or time, is enough.", minor: "Also acceptable: if the selection changes what the documents show, record it as a minor change (supplemental instruction), still with no change in sum or time.", co: "Nothing to agree on price or time.", ccd: "A directive is for changes in the work whose price is not yet agreed; there is none here.", claim: "No dispute exists." } },
  { id: "s2", t: "The owner asks to add card readers at two doors. The contractor's price of $6,800 and no extra time are accepted by the owner.", ok: ["co"],
    why: { co: "Correct: owner, contractor and architect agree on the change, the price and the time, and sign a change order.", rfi: "An RFI answer cannot add scope or money.", minor: "Minor changes cannot change the contract sum.", ccd: "Not needed: the price is agreed.", claim: "No dispute exists." } },
  { id: "s3", t: "The specified trench drain grate is not rated for fire engines. The owner agrees to the heavier grate, but disputes the contractor's $7,400 price. Grates are needed in five days.", ok: ["ccd"],
    why: { ccd: "Correct: owner and architect sign a directive so the work proceeds now; the adjustment is determined later by the agreed methods.", co: "A change order needs agreement on price, which does not exist yet.", minor: "This changes the contract sum.", rfi: "The answer changes scope and cost.", claim: "A claim may follow if the parties cannot agree, but the work must not wait for it." } },
  { id: "s4", t: "Excavation finds an abandoned fuel tank not shown in the geotechnical report. The contractor stops work in that area and reports it.", ok: ["ccd", "co"],
    why: { ccd: "Usually appropriate: the owner decides how to proceed and directs the work while cost and time are evaluated; concealed or unknown conditions can justify an adjustment if they differ materially from those indicated.", co: "Appropriate once scope, cost and time are agreed.", rfi: "The condition needs a decision, not only a clarification.", minor: "Removal and remediation change cost and time.", claim: "If the parties cannot agree, the contractor gives written notice of a claim within the time the agreement requires; a directive keeps the work moving first." } },
  { id: "s5", t: "The contractor proposes a different but equal window manufacturer to save four weeks, at no cost change.", ok: ["minor", "co"],
    why: { minor: "Possible if the substitution is accepted through the specification's substitution procedure and involves no change in sum or time and no conflict with the design intent.", co: "Use a change order if the substitution changes the contract sum or time (here, a shorter schedule could be recorded).", rfi: "Substitutions follow the specified substitution procedure, not an RFI.", ccd: "No directed change is needed; it is the contractor's proposal.", claim: "No dispute exists." } },
  { id: "s6", t: "The architect wants a small revision to a ceiling height in a closet to clear a duct, consistent with the design intent and with no cost or time effect.", ok: ["minor"],
    why: { minor: "Correct: the architect may order minor changes that do not change sum or time and are consistent with the intent of the documents.", co: "No agreement on price or time is needed.", ccd: "No price to resolve.", rfi: "The architect is initiating the change, not answering a question.", claim: "No dispute." } },
  { id: "s7", t: "A steel delivery is late because of the supplier's backlog. The contractor asks for 15 more days and $22,000 in extended general conditions. The owner refuses both.", ok: ["claim"],
    why: { claim: "Correct: the contractor must give written notice of the claim within the agreement's time limit, with support; the initial decision maker then evaluates it. Whether delay from a supplier is excusable depends on the agreement.", co: "A change order needs agreement, which the owner has refused.", ccd: "A directive changes the work; it is not a way to settle a delay dispute.", rfi: "Not a question about the documents.", minor: "Minor changes cannot change time or cost." } }];
const cState = {};
CE.renderChg = (el) => { el.innerHTML = `<div class="ix-h"><span class="eyebrow">Interactive · changes in the work</span><h4>Which change mechanism fits?</h4><p class="muted">For each situation, choose the mechanism. Explanations follow the AIA A201–2017 structure in general terms; the project's actual agreement governs. Some situations have more than one defensible answer.</p></div>
${CE.SCEN.map(sc => { const ch = cState[sc.id]; return `<div class="ce-scen"><p><b>${sc.id.slice(1)}.</b> ${esc(sc.t)}</p><div class="row" role="group" aria-label="Mechanism for situation ${sc.id.slice(1)}">${Object.entries(CE.MECH).map(([k, t]) => `<button class="chip ${ch === k ? (sc.ok.includes(k) ? "on ok" : "on no") : ""}" data-cec="${sc.id}" data-v="${k}" aria-pressed="${ch === k}">${t}</button>`).join("")}</div>${ch ? `<p class="pa-route ${sc.ok.includes(ch) ? "walk" : "steep"}">${sc.ok.includes(ch) ? "Defensible. " : "Not the best fit. "}${esc(sc.why[ch])}${sc.ok.includes(ch) ? "" : ` Better: ${sc.ok.map(k => CE.MECH[k]).join(" or ")}.`}</p>` : ""}</div>`; }).join("")}`; };

/* ---------- events ---------- */
document.addEventListener("change", (e) => { const t = e.target; if (!t.dataset || !t.dataset.cep) return; const k = t.dataset.cep, host = t.closest("[data-cex]");
  pState[k] = k === "storedOk" ? t.checked : (Number(t.value) || 0); CE.renderPay(host); refocus(host, "data-cep", k); });
document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-cec]"); if (!b) return; const host = b.closest("[data-cex]"); cState[b.dataset.cec] = b.dataset.v; CE.renderChg(host);
  setTimeout(() => { const n = host.querySelector(`[data-cec="${b.dataset.cec}"][data-v="${b.dataset.v}"]`); if (n) n.focus(); }, 0); });
const prevAfter = ARE.AFTER; ARE.AFTER = (h) => { if (prevAfter) prevAfter(h); [["pay", CE.renderPay], ["chg", CE.renderChg]].forEach(([k, f]) => document.querySelectorAll(`[data-cex="${k}"]`).forEach(f)); };

/* ---------- workflow diagrams ---------- */
const wrap2 = (t) => { if (t.length <= 84) return [t]; let i = t.lastIndexOf(" ", Math.floor(t.length / 2) + 10); if (i < 0) i = t.indexOf(" "); return [t.slice(0, i), t.slice(i + 1)]; };
const flow = (id, label, steps, foot) => { const w = 640 / steps.length, fl = foot ? wrap2(foot) : [];
  return `<svg viewBox="0 0 660 ${170 + fl.length * 16}" role="img" aria-label="${label}: ${steps.map(s => s[0] + " (" + s[1] + ")").join(", then ")}.${foot ? " " + foot : ""}"><g class="dg-text" font-size="11">
<defs><marker id="${id}A" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="currentColor"/></marker></defs>
${steps.map(([t, who, note], i) => { const x = 10 + i * w; return `<rect x="${x}" y="30" width="${w - 22}" height="70" rx="6" class="ce-step ${who.split(" ")[0].toLowerCase()}"/><text x="${x + (w - 22) / 2}" y="54" text-anchor="middle" font-weight="700">${t}</text><text x="${x + (w - 22) / 2}" y="72" text-anchor="middle" font-size="10">${who}</text>${note ? `<text x="${x + (w - 22) / 2}" y="88" text-anchor="middle" font-size="9">${note}</text>` : ""}${i < steps.length - 1 ? `<path d="M${x + w - 20},65 h16" class="pp-arrow" marker-end="url(#${id}A)"/>` : ""}`; }).join("")}
<text x="10" y="128" font-size="10">Colours: contractor, architect, owner, consultant</text>${fl.map((l, i) => `<text x="10" y="${150 + i * 15}" font-size="10">${l}</text>`).join("")}</g></svg>`; };
const rfiFlow = flow("ceR", "RFI workflow", [["Question", "Contractor", "after own review"], ["Log and route", "Architect", "to consultant if needed"], ["Review", "Consultant", "technical answer"], ["Respond", "Architect", "in writing"], ["Change?", "Architect", "if sum/time affected"]], "An RFI answer interprets the documents; it does not by itself change the contract sum or time.");
const subFlow = flow("ceS", "Submittal workflow", [["Prepare", "Contractor", "shop drawings, data"], ["Review, approve", "Contractor", "coordinates, stamps"], ["Review", "Architect", "design intent only"], ["Engineer review", "Consultant", "its discipline"], ["Return", "Architect", "with disposition"]], "Review is for conformance with the design intent, not for quantities, dimensions or means and methods.");
const chgFlow = flow("ceC", "Change workflow", [["Need for change", "Owner", "or condition found"], ["Proposal request", "Architect", "describes change"], ["Price and time", "Contractor", "proposal"], ["Agree?", "Owner", "yes: change order"], ["Not yet", "Architect", "directive, price later"]], "Minor changes with no change in sum or time can be ordered by the architect.");
const payFlow = flow("ceP", "Payment certification workflow", [["Application", "Contractor", "schedule of values"], ["Evaluate", "Architect", "observations, data"], ["Certify", "Architect", "within 7 days"], ["Pay", "Owner", "per agreement"], ["Pay subs", "Contractor", "from amounts paid"]], "Certification is an opinion on progress and conformance, not a guarantee of quality or of payment to subcontractors.");
const closeFlow = flow("ceZ", "Closeout milestones", [["Punch list", "Contractor", "lists incomplete work"], ["Inspection", "Architect", "adds items"], ["Substantial completion", "Architect", "certificate"], ["Final completion", "Architect", "punch list done"], ["Final payment", "Owner", "retainage released"]], "Occupancy is authorised by the building official, separately from substantial completion.");

/* ---------- fictional documents ---------- */
const doc = (title, meta, body, teach) => `<figure class="figure ce-doc"><div class="ce-paper"><div class="ce-dochead"><b>${title}</b><span class="ce-fic">Fictional document for instruction</span></div><div class="ce-meta">${meta}</div>${body}</div>
<figcaption><dl class="wx-g">${teach.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl></figcaption></figure>`;
const coDoc = doc("Change Order No. 7", "Westgate Fire Hall · Contract dated (fictional) · Prepared by the architect", `<table class="tbl"><tbody><tr><th>Change</th><td>Add card readers at doors 104 and 118, per supplemental drawing E-7</td></tr><tr><th>Original contract sum</th><td>$4,850,000</td></tr><tr><th>Net change by previous change orders</th><td>$62,000</td></tr><tr><th>Contract sum before this change order</th><td>$4,912,000</td></tr><tr><th>This change order</th><td>+$6,800</td></tr><tr><th>New contract sum</th><td>$4,918,800</td></tr><tr><th>Contract time</th><td>Unchanged</td></tr><tr><th>Signatures</th><td>Owner · Contractor · Architect</td></tr></tbody></table>`,
  [["Purpose", "Records an agreed change in the work, the contract sum and the contract time."], ["Prepared by / signed by", "Prepared by the architect; signed by owner, contractor and architect (under A201–2017 as generally structured)."], ["When", "After the owner and contractor agree on scope, price and time."], ["Common mistakes", "Leaving the time line blank (the contractor may later claim time); not tracking the running contract sum."]]);
const ccdDoc = doc("Construction Change Directive No. 3", "Westgate Fire Hall · Prepared by the architect", `<table class="tbl"><tbody><tr><th>Directed change</th><td>Replace the trench drain grates in the apparatus bay with heavy-duty grates rated for fire apparatus (RFI 41)</td></tr><tr><th>Proposed basis of adjustment</th><td>Cost of the work plus the agreed markup, documented by the contractor's invoices</td></tr><tr><th>Contractor's proposal</th><td>+$7,400 (not accepted by the owner)</td></tr><tr><th>Contract time</th><td>No change proposed</td></tr><tr><th>Signatures</th><td>Owner · Architect (contractor's signature indicates agreement only if given)</td></tr></tbody></table>`,
  [["Purpose", "Directs a change before the owner and contractor agree on its cost or time, so the work is not delayed."], ["Prepared by / signed by", "Prepared by the architect; signed by owner and architect."], ["When", "When the change is needed now but price or time is not agreed."], ["What follows", "The contractor proceeds; the adjustment is set by agreement or by the methods the agreement provides, then recorded in a change order."]]);
const rfiDoc = doc("Request for Information No. 44 and response", "Westgate Fire Hall · From the contractor to the architect", `<table class="tbl"><tbody><tr><th>Question</th><td>Finish schedule A-602 lists no paint colour for Bunk Room 207. Please advise.</td></tr><tr><th>Documents reviewed by contractor</th><td>A-602, Section 09 91 23</td></tr><tr><th>Cost or time effect claimed</th><td>None</td></tr><tr><th>Architect's response</th><td>Use paint colour PT-3 as scheduled for Bunk Rooms 205 and 206. No change in contract sum or time is intended.</td></tr></tbody></table>`,
  [["Purpose", "Asks the architect to interpret or clarify the documents."], ["Prepared by / answered by", "The contractor, after its own review; answered in writing by the architect with consultants as needed."], ["Contractual effect", "An answer interprets the documents. If it would change the sum or time, a change order or directive is needed; the response says when none is intended."], ["Common mistakes", "Using RFIs to request approval of substitutions; answering by phone without a written record."]]);

/* ---------- lessons ---------- */
const ex = CE.pay(CE.PDEF), exS = CE.pay({ ...CE.PDEF, storedOk: true });
const pa = L("ce-payapps");
if (pa) { pa.body += `
<h3 id="cep-cert">Certifying an application for payment</h3>
<figure class="figure lfig" id="cep-flow">${payFlow}<figcaption>From application to payment.</figcaption></figure>
<p>The contractor applies for payment against the schedule of values. The architect evaluates the application against what was seen on site and the supporting data, then certifies the amount it judges due, in whole or in part, or explains in writing why it will not. Under A201–2017 as generally structured this happens within seven days of receiving the application. Retainage, stored-material conditions and any retainage reduction are set by the owner–contractor agreement, and some states regulate retainage on public work.</p>
<div class="cex ix" data-cex="pay"></div>
${WX({ title: "Westgate Fire Hall, Application No. 6", problem: "Determine the maximum the architect could certify, and what changes if the stored materials were properly documented.", given: "Original sum $4,850,000; change orders +$62,000; work completed $2,910,000; stored overhead doors $85,000 off site, with no advance approval, insurance certificate or bill of sale; retainage 10%; previous certificates $2,250,000.", required: "Contract sum to date, earned less retainage, current payment due, balance to finish.", assume: "Retainage 10% on both work and stored materials; no other withholding.", method: "Lines 3 to 9 of the calculator.",
  steps: [`Contract sum to date = 4,850,000 + 62,000 = <b>${$(ex.rev)}</b>`, `Exclude the stored doors (conditions not met): completed and stored = <b>${$(ex.total)}</b>`, `Retainage 10% = ${$(ex.ret)}; earned less retainage = <b>${$(ex.earned)}</b>`, `Current payment due = ${$(ex.earned)} − 2,250,000 = <b>${$(ex.due)}</b>`, `Balance to finish including retainage = ${$(ex.rev)} − ${$(ex.earned)} = ${$(ex.bal)}`, `If the stored doors met the conditions: total ${$(exS.total)}, retainage ${$(exS.ret)}, due <b>${$(exS.due)}</b>`],
  result: `${$(ex.due)} certified now; ${$(exS.due - ex.due)} more once the stored-material conditions are met.`, interpret: "The architect does not reject the doors; it certifies what the agreement supports now and tells the contractor in writing what is needed for the rest.",
  errors: "Taking retainage on the contract sum instead of on work completed; adding stored materials without checking the conditions; subtracting previous payments instead of previous certificates.",
  practice: "Explain any amount withheld in writing, with the reason, to both owner and contractor." })}`;
  pa.mistakes = (pa.mistakes || []).concat(["Treating certification as a guarantee of quality or of payment to subcontractors.", "Including off-site stored materials without the agreement's documentation."]);
  pa.minutes = Math.max(pa.minutes || 0, 45); }
const ch = L("ce-changes");
if (ch) { ch.body += `
<h3 id="cec-mech">Choosing the change mechanism</h3>
<figure class="figure lfig" id="cec-flow">${chgFlow}<figcaption>How a change moves from need to contract document.</figcaption></figure>
<table class="tbl"><thead><tr><th>Mechanism</th><th>Changes sum or time?</th><th>Signed by (A201–2017 as generally structured)</th><th>Use when</th></tr></thead><tbody>
<tr><td>RFI response</td><td>No</td><td>Architect (response)</td><td>The documents need interpretation or clarification</td></tr>
<tr><td>Minor change (supplemental instruction)</td><td>No</td><td>Architect; binding on owner and contractor</td><td>A small change consistent with the design intent</td></tr>
<tr><td>Change order</td><td>Yes, agreed</td><td>Owner, contractor, architect</td><td>Scope, price and time are agreed</td></tr>
<tr><td>Construction change directive</td><td>Yes, to be determined</td><td>Owner and architect</td><td>The change must proceed before price or time is agreed</td></tr>
<tr><td>Claim</td><td>Sought by one party</td><td>Written notice by the claimant</td><td>The parties disagree about an adjustment or other relief</td></tr></tbody></table>
<div class="cex ix" data-cex="chg"></div>
${coDoc}${ccdDoc}`;
  ch.mistakes = (ch.mistakes || []).concat(["Using a supplemental instruction to change the contract sum.", "Waiting for price agreement before directing urgent changed work.", "Treating an RFI answer as authorising extra cost."]);
  ch.minutes = Math.max(ch.minutes || 0, 45); }
const ad = L("ce-admin");
if (ad) { ad.body += `
<h3 id="cea-flows">RFIs and submittals in practice</h3>
<figure class="figure lfig" id="cea-rfi">${rfiFlow}<figcaption>RFI workflow.</figcaption></figure>
${rfiDoc}
<figure class="figure lfig" id="cea-sub">${subFlow}<figcaption>Submittal workflow.</figcaption></figure>
<p>The contractor reviews, coordinates and approves each submittal before sending it; the architect reviews it only for conformance with the information given and the design concept. The architect's review does not cover the accuracy of dimensions and quantities, construction means and methods, or safety, and it does not approve deviations unless the contractor has identified them in writing and the architect has specifically accepted them. Where the documents delegate design (for example, curtain wall anchors or fire sprinkler layouts), the submittal carries the delegated designer's seal and the architect reviews it for conformance with the performance criteria.</p>
<figure class="figure lfig" id="cea-close">${closeFlow}<figcaption>Closeout milestones: substantial completion, final completion and final payment are separate events.</figcaption></figure>`;
  ad.mistakes = (ad.mistakes || []).concat(["Approving a submittal as if it changed the contract documents.", "Treating substantial completion, occupancy, final completion and final payment as one event."]);
  ad.minutes = Math.max(ad.minutes || 0, 50); }
})();
