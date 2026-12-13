/* ---------- PA distractor repairs from the 2026-12-12 item review ----------
   Same defect and method as qfix-ppd2.js: an overlapping distractor is replaced by a distinct one,
   matched by exact option text; keyed options are never changed. */
(() => {
  const FIX = {
    "q-pa-x11": [["It only affects landscaping and paving, so the building can be built over it as long as access is kept at grade", "It expires when the property is sold, so a new owner can build over it", "Recorded easements usually run with the land and survive a sale."]],
    "q-pa-u06": [["The project specifications and the building code", "The geotechnical report and the boring logs", "Geotechnical reports describe soil, not recorded restrictions."]],
    "q-pa-u01": [["Sealed, paved courtyards with dark surfaces and no openings", "Heavy masonry walls with small, closed windows", "Mass and closed openings trap heat and humidity; humid climates need air movement."]],
    "q-pa-w23": [["Only zoning", "The landscape plan and planting schedule", "Planting does not resolve a utility depth conflict."]],
  };
  const map = {}; (ARE.Q || []).forEach(q => { map[q.id] = q; });
  ARE.QFIX_PA2 = { applied: 0, missed: [] };
  Object.entries(FIX).forEach(([id, list]) => {
    const q = map[id];
    list.forEach(([from, to, why]) => {
      const i = q && Array.isArray(q.opts) ? q.opts.indexOf(from) : -1;
      if (i < 0) { ARE.QFIX_PA2.missed.push(id); return; }
      const key = Array.isArray(q.ans) ? q.ans.includes(i) : q.ans === i;
      if (key) { ARE.QFIX_PA2.missed.push(id); return; }   // never touch a keyed option
      q.opts[i] = to; if (Array.isArray(q.why)) q.why[i] = why;
      ARE.QFIX_PA2.applied++;
    });
  });
})();
