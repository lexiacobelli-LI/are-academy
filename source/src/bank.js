/* ============================================================
   BANK (Phase 3): answer-key revisions, calculation checks, near-duplicate detection.
   Answer-key revision policy (no silent reinterpretation of history):
     · a revision is recorded in ARE.KEYREV with the date, old key, new key and reason
     · the question's hist gets the same entry
     · answers given BEFORE the revision are kept as recorded (never re-scored) but are
       excluded from competency evidence, and are labelled "answered under a revised key"
   ============================================================ */
(function () {
const E = ARE.E, QA = ARE.QA;
const strip = (t) => String(t || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
ARE.KEYREV = ARE.KEYREV || []; // { id, d: "YYYY-MM-DD", from, to, why }
ARE.KEYREV_T = {};
/* the question index (E.QMAP) is built at startup, so look questions up in the source arrays here */
const QBY = {}; (ARE.Q || []).forEach(q => QBY[q.id] = q); (ARE.CASES || []).forEach(c => (c.questions || []).forEach(q => QBY[q.id] = q));
ARE.KEYREV.forEach(r => { const q = QBY[r.id]; if (!q) return; const t = Date.parse(r.d + "T00:00:00"); ARE.KEYREV_T[r.id] = Math.max(ARE.KEYREV_T[r.id] || 0, t);
  q.hist = (q.hist || []).concat([{ d: r.d, n: `Answer key revised (${JSON.stringify(r.from)} → ${JSON.stringify(r.to)}): ${r.why}. Earlier answers are kept but no longer count as evidence.` }]); });
E.keyRevised = (a) => !!(ARE.KEYREV_T[a.q] && a.t < ARE.KEYREV_T[a.q]);

/* calculation keys recomputed 2026-12-09 (arithmetic and stated method only) */
const CALC_OK = ["q-pcm-01", "q-pcm-02", "q-pjm-01", "q-pjm-02", "q-pjm-03", "q-pjm-07", "q-pjm-20", "q-pa-01", "q-pa-02", "q-pa-04", "q-pa-06", "q-pa-16", "q-pa-26",
  "q-ppd-01", "q-ppd-02", "q-ppd-03", "q-ppd-04", "q-ppd-05", "q-ppd-11", "q-ppd-26", "q-pdd-11", "q-pdd-15", "q-pdd-16", "q-pdd-17", "q-pdd-18", "q-pdd-26", "q-ce-04", "q-ce-18"];
const CODE_VALUES = { "q-ppd-01": "IBC 2021 Table 1004.5 load factor", "q-ppd-02": "IBC 2021 Table 1004.5 load factors", "q-ppd-03": "IBC egress-width factors (1005.3.1)", "q-pdd-16": "plumbing fixture ratios", "q-pa-06": "the 1:20 ramp threshold" };
CALC_OK.forEach(id => { const q = QBY[id]; if (!q || q.verify) return;
  q.verify = { s: "calc-checked", by: "Claude (AI), Phase 3 bank audit", d: "2026-12-09", note: "Answer recomputed from the stated data and method" + (CODE_VALUES[id] ? `. The ${CODE_VALUES[id]} used in the question were not checked against the code text in this audit` : "") }; });

/* near-duplicates: stem + key bigram overlap within a division */
const STOP = new Set("the a an of to and or in on for is are which what with by be as that this it from at most best following should would architect".split(" "));
const shingles = (q) => { const w = strip((q.q || "") + " " + ((q.opts || [])[Array.isArray(q.ans) ? q.ans[0] : q.ans] || "")).toLowerCase().replace(/[^a-z0-9$%. ]/g, " ").split(/\s+/).filter(x => x && !STOP.has(x)); const s = new Set(); for (let i = 0; i < w.length - 1; i++) s.add(w[i] + " " + w[i + 1]); return s; };
QA.nearDup = (thr) => {
  thr = thr || 0.3; const qs = E.questions.filter(q => !q.ai && !String(q.id).startsWith("ai-") && !q.case), S = qs.map(shingles), out = [];
  for (let i = 0; i < qs.length; i++) for (let j = i + 1; j < qs.length; j++) { if (qs[i].div !== qs[j].div) continue; const a = S[i], b = S[j]; let n = 0; a.forEach(x => { if (b.has(x)) n++; }); const jac = n / (a.size + b.size - n || 1); if (jac > thr) out.push({ a: qs[i].id, b: qs[j].id, sim: jac }); }
  return out;
};
const base = QA.questions;
QA.questions = () => {
  const out = base();
  QA.nearDup().forEach(p => out.push({ id: p.a, div: E.QMAP[p.a].div, obj: E.QMAP[p.a].obj, check: "duplicate", sev: "low", msg: `Similar to ${p.b} (${Math.round(p.sim * 100)}% shared wording). Keep both only if they test different reasoning or are labelled as variants.` }));
  E.questions.filter(q => q.type === "calc" && !q.ai && !String(q.id).startsWith("ai-") && !q.verify).forEach(q => out.push({ id: q.id, div: q.div, obj: q.obj, check: "calculation", sev: "medium", msg: "Calculation answer not yet recomputed in a bank audit." }));
  return out;
};
})();
/* ---------- verification register: checked against a publication of the issuing body ----------
   Class "issuer-pub": the claim in the question was compared with an ICC/AIA/NCARB publication that
   states or reproduces the provision (not the code or contract book itself). Each entry names the
   document and location. Questions are only listed when every code value they rely on was found. */
(function () {
const QBY = {}; (ARE.Q || []).forEach(q => QBY[q.id] = q); (ARE.CASES || []).forEach(c => (c.questions || []).forEach(q => QBY[q.id] = q));
const EGRESS = "ICC, “2021 IBC Means of Egress” (training document, International Code Council, 2023), https://iccsafe.org/wp-content/uploads/2021-IBC-Means-of-Egress.pdf";
const T1004 = "ICC, 2021 Group A Proposed Changes to the I-Codes, IBC Egress, public comment agenda pp. 1169–1170 (reproduces 2021 IBC Table 1004.5), https://www.iccsafe.org/wp-content/uploads/IBC-Egress-2021-Group-A-2021-Group-A-Aug-13.pdf";
ARE.VREG = [
  ["q-ppd-03", EGRESS, "slide 33: §1005.3.1 stairways 0.3 in per occupant; 0.2 in only with an automatic sprinkler system and an emergency voice/alarm communication system"],
  ["q-ppd-w12", EGRESS, "slide 32: §1005.3.2 other components 0.2 in per occupant (0.15 in with sprinklers and emergency voice/alarm)"],
  ["q-ppd-y09", EGRESS, "slides 55, 58: §1007.1.1 exception 2, one-third of the maximum overall diagonal in a fully sprinklered building"],
  ["q-ppd-n01", EGRESS, "slides 55, 58: §1007.1.1, one-half of the maximum overall diagonal without sprinklers"],
  ["q-ppd-10", EGRESS, "slides 71–72: §1020.5 dead ends 20 ft; up to 50 ft in Group B (among others) with NFPA 13 sprinklers"],
  ["q-ppd-w13", EGRESS, "slides 71–72: §1020.5 dead ends up to 50 ft in a sprinklered Group B building"],
  ["q-ppd-01", T1004, "Table 1004.5: Business areas 150 gross"],
  ["q-ppd-x09", T1004, "Table 1004.5: Business areas 150 gross"],
  ["q-ppd-w11", T1004, "Table 1004.5: Business areas 150 gross"]
];
ARE.VREG.forEach(([id, src, loc]) => { const q = QBY[id]; if (!q) return;
  q.verify = { s: "issuer-pub", by: "Claude (AI), Stage 3 audit", d: "2026-12-09", src, loc, note: "Compared with a publication of the issuing body, not the code book itself" + (q.verify && q.verify.s === "calc-checked" ? "; answer also recomputed" : "") };
  q.hist = (q.hist || []).concat([{ d: "2026-12-09", n: "Code value checked against " + src.split(",")[0] + " (" + loc.split(":")[0] + ")" }]); });
})();
