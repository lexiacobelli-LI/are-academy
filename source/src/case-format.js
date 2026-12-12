/* ============================================================
   Exam-format case studies (NCARB ARE 5.0 Guidelines, effective October 1, 2026, read 2026-12-12):
   each case study has one or two resources; its items are independent; per division at most
   PcM 6 cases / 14 items, PjM 7 / 16, PA 7 / 16, PPD 9 / 20, PDD 9 / 20, CE 7 / 16.
   The app's case packages (ARE.CASES) keep every coordinated exhibit together for study. For timed
   forms, each package is divided into exam-format cases: each uses the one or two exhibits that its
   items cite, and only items answerable from those exhibits. Items that need three or more exhibits
   stay in the package for practice and are not used in timed forms. Question ids, case ids and
   progress are unchanged; exam-format case ids are derived (parent id + "/" + exhibit ids).
   ============================================================ */
(function () {
ARE.CASE_CAPS = { pcm: [6, 14], pjm: [7, 16], pa: [7, 16], ppd: [9, 20], pdd: [9, 20], ce: [7, 16] };
// Items whose exhibits were not recorded when they were written (they use the original two resources).
const EX_FILL = { "cs-rec-1": ["EX-04", "EX-08"], "cs-rec-2": ["EX-04"], "cs-rec-3": ["EX-04", "EX-08"] };
let memo = null, memoKey = "";
const resOf = (c, id) => c.resources.find(r => r.id === id);
ARE.examCases = () => {
  const E = ARE.E; const key = (ARE.CASES || []).map(c => c.id + c.questions.length + c.resources.length).join("|") + Object.keys(ARE.QUARANTINE || {}).length;
  if (memo && memoKey === key) return memo;
  const out = [], practiceOnly = {}; ARE.EXAM_CASE_OF = {};
  (ARE.CASES || []).forEach(c => {
    const qs = c.questions.map(q => (E && E.QMAP[q.id]) || q).filter(q => E ? E.examEligible(q) : true);
    qs.forEach(q => { if (!q.ex && EX_FILL[q.id]) q.ex = EX_FILL[q.id].slice(); });
    const base = { parent: c.id, title: c.title, brief: c.brief, meta: c.meta, divs: c.divs, level: c.level };
    if (c.resources.length <= 2) { // already in the 2026 format
      const x = Object.assign({ id: c.id, resources: c.resources, qs }, base); out.push(x); qs.forEach(q => { ARE.EXAM_CASE_OF[q.id] = x.id; }); return;
    }
    const groups = new Map();
    qs.forEach(q => { const ex = [...new Set(q.ex || [])].sort();
      if (!ex.length || ex.length > 2 || !ex.every(id => resOf(c, id))) { (practiceOnly[c.id] = practiceOnly[c.id] || []).push(q.id); return; }
      const k = ex.join("+"); if (!groups.has(k)) groups.set(k, { ex, qs: [] }); groups.get(k).qs.push(q); });
    // a one-exhibit group joins a two-exhibit group that already contains that exhibit (largest first)
    [...groups.entries()].filter(([, g]) => g.ex.length === 1).forEach(([k, g]) => {
      const host = [...groups.values()].filter(h => h.ex.length === 2 && h.ex.includes(g.ex[0])).sort((a, b) => b.qs.length - a.qs.length)[0];
      if (host) { host.qs.push(...g.qs); groups.delete(k); } });
    groups.forEach(g => { const res = g.ex.map(id => resOf(c, id)); const x = Object.assign({}, base, { id: c.id + "/" + g.ex.join("+"), resources: res, qs: g.qs,
      title: c.title + " — " + res.map(r => r.id).join(" and ") });
      out.push(x); g.qs.forEach(q => { ARE.EXAM_CASE_OF[q.id] = x.id; }); });
  });
  ARE.CASE_PRACTICE_ONLY = practiceOnly; memo = out; memoKey = key; return out;
};
ARE.examCase = (id) => ARE.examCases().find(x => x.id === id) || null;
// Deterministic order so forms A, B and C draw different exam cases where the bank allows.
const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
ARE.formCaseItems = (divId, form, r) => {
  const caps = ARE.CASE_CAPS[divId] || [2, 16];
  const pool = ARE.examCases().map(x => ({ x, qs: x.qs.filter(q => q.div === divId) })).filter(o => o.qs.length).sort((a, b) => hash(a.x.id + divId) - hash(b.x.id + divId));
  let order;
  if (form === "R" && r) { order = pool.slice(); for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; } }
  else { const k = Math.max(0, "ABC".indexOf(form)); order = pool.filter((_, i) => i % 3 === k).concat(pool.filter((_, i) => i % 3 !== k)); }
  const ids = [], used = [];
  for (const o of order) { if (used.length >= caps[0] || ids.length >= caps[1]) break;
    const take = o.qs.slice(0, caps[1] - ids.length).map(q => q.id); if (!take.length) continue;
    ids.push(...take); used.push(o.x.id); }
  return { ids, cases: used };
};
})();
