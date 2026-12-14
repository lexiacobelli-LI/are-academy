/* ============================================================
   PPD review batch 1, 2026-12-11: q-ppd-x01..x34.
   Independent review by ChatGPT (REVIEW-CHATGPT-PPD.md, commit 0d16531), each verdict checked by Claude
   against the item text. Agreed fixes applied below; key positions unchanged, so earlier answers keep
   their meaning. No primary source was read for this batch: all records are "internal" (or
   "calc-checked" where the item is arithmetic). Disagreements are recorded in the notes.
   ============================================================ */
(function () {
const D = "2026-12-11", BY = "ChatGPT independent review, checked by Claude";
const all = {}; (ARE.Q || []).forEach(q => { all[q.id] = q; });
const NOTE = {
  "q-ppd-x02": "OK. ChatGPT flagged the explanation as excluding primary frontage; it does not, so no change.",
  "q-ppd-x10": "Kept in the exam pool. ChatGPT proposed quarantine because the IBC was not checked; the 49-occupant single-exit limit for Group B (IBC 2021 Table 1006.2.1) is correct as known, and unchecked is not unreliable. Waits on the IBC (SOURCE-REQUIREMENTS.md).",
  "q-ppd-x16": "OK. ChatGPT noted core shear walls restrict less; the key already specifies walls distributed through the floor plate.",
  "q-ppd-x19": "OK. ChatGPT suggested a fuller statement; the keyed answer is not wrong.",
  "q-ppd-x07": "Arithmetic recomputed: 100 × 150 × 0.45 = 6,750 sf.", "q-ppd-x09": "Arithmetic recomputed: 7,500 ÷ 150 = 50.",
  "q-ppd-x24": "Arithmetic recomputed: 108 + 2 + 20 + 30 + 4 = 164 in = 13 ft 8 in."
};
const FIX = {
  "q-ppd-x04": { o: [3, "The greenhouse gas emissions from a building’s materials over their life cycle: extraction, manufacture, transport, construction, maintenance and replacement, and end of life"],
    x: "Embodied carbon counts the emissions tied to materials over the life cycle in the study boundary, as distinct from operational carbon from energy use. The share emitted before the building is occupied (materials, transport and construction) is called upfront carbon. Reusing structures and choosing lower-carbon materials reduce it." },
  "q-ppd-x11": { x: "Meet every applicable requirement. Within the IBC, where sections conflict, the most restrictive governs; between separately adopted codes and standards, precedence follows the jurisdiction’s adoption and the codes’ own provisions, and the authority having jurisdiction decides. Coordinate the codes early so the design does not have to change late." },
  "q-ppd-x12": { x: "A 30 in rise at 1:20 (5%) needs about 50 ft of walk with no ramp features; at 1:12 it needs a 30 ft ramp run plus landings, handrails and edge protection (2010 ADA Standards §405.2, §405.6: 30 in is the maximum rise for one run). Grading is often simpler where the site has the length; otherwise use a compliant ramp." },
  "q-ppd-x15": { q: "Which listed system most readily spans a regular 30 ft office column grid on a three-story building without transfer structures or very close column spacing?",
    x: "Steel with composite deck spans 30 ft bays routinely. Relative cost depends on local labor, fire rating and market, so economy is judged per project." },
  "q-ppd-x22": { o: [0, "Separated by at least the required remoteness distance, often toward opposite ends of the floor"],
    x: "Exits must be separated by at least one-half of the overall diagonal of the area served, or one-third in a fully sprinklered building (IBC 2021 §1007.1.1, from professional knowledge; IBC not on hand). Opposite ends is a common way to achieve it, not a requirement." },
  "q-ppd-x24": { q: "The owner wants 9 ft ceilings. Light fixtures need 2 in, ducts need 20 in, the steel structure is 30 in deep and the slab is 4 in. Assume the depths stack with no overlap and no other clearance. What is the minimum floor-to-floor height?" },
  "q-ppd-x26": { q: "During schematic design, which document confirms that the planned areas meet the program’s area requirements?" },
  "q-ppd-x27": { x: "Hot, humid climates call for shading and lightweight construction that does not store heat. Ventilate naturally when outdoor air is cool and dry enough; when the building is closed, control ventilation and dehumidify. The two are used at different times, not together." },
  "q-ppd-x34": { o: [0, "Present values of first, operating, maintenance and replacement costs, less residual value, over a common study period"],
    x: "Life-cycle cost converts all costs over the study period to present value (discounting) and credits residual value, so options with different cost timing can be compared. It can justify a higher first cost when operating savings are large." }
};
for (let n = 1; n <= 34; n++) {
  const id = "q-ppd-x" + String(n).padStart(2, "0"), q = all[id]; if (!q) continue;
  const f = FIX[id], calc = /^Arithmetic/.test(NOTE[id] || "");
  if (f) { if (f.q) q.q = f.q; if (f.o) q.opts[f.o[0]] = f.o[1]; if (f.x) q.explain = f.x; }
  if (q.verify && ["source", "issuer-pub"].includes(q.verify.s)) { q.verify.note = (q.verify.note || "") + " Also reviewed independently (ChatGPT, checked by Claude) 2026-12-11."; q.hist = (q.hist || []).concat([{ d: D, n: f ? "Corrected after independent review" : "Independent review" }]); continue; } // never downgrade a stronger record
  q.verify = { s: calc ? "calc-checked" : "internal", by: BY, d: D,
    note: (calc ? "Key reviewed; " + NOTE[id].charAt(0).toLowerCase() + NOTE[id].slice(1) : "Key, wording, distractors and objective fit reviewed; no primary source read for this batch. " + (f ? "Corrected per the review (stem, keyed text or explanation; key position unchanged). " : "") + (NOTE[id] || "")).trim() };
  q.hist = (q.hist || []).concat([{ d: D, n: f ? "Corrected after independent review" : "Independent review" }]);
}
})();
