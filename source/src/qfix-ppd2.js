/* ---------- PPD distractor repairs from the 2026-12-12 item review ----------
   An earlier length-balancing pass made one distractor in each of these items a near-copy of another
   ("Using more concrete" beside "Using more cast-in-place concrete…"). Overlapping options can be
   eliminated together, which weakens the item. Each overlapping option is replaced with a distinct,
   plausible distractor, together with its rationale. Matching is by exact option text, so the fix does
   not depend on letter order; an entry that does not match changes nothing. Keys are unchanged. */
(() => {
  const FIX = {
    "q-ppd-y16": [["A deep, square plan", "A large sealed floor plate with mechanical ventilation only", "A sealed envelope gives no natural ventilation, and a large plate leaves interior rooms dark."]],
    "q-ppd-z08": [["Central VAV", "A dual-duct system with separate hot and cold supply ducts", "Two supply ducts need even more ceiling space than single-duct VAV."]],
    "q-ppd-w15": [["The IBC and the energy code, through their site provisions", "The fire code's fire apparatus access road and hydrant provisions", "Fire access rules set road widths and hydrant spacing, not runoff rates."]],
    "q-ppd-w16": [["Using more concrete", "Specifying higher-efficiency HVAC equipment", "That cuts operational carbon, not the embodied carbon in materials."]],
    "q-ppd-w20": [["Higher light levels everywhere, with all of the lights controlled from one switch", "Replacing LED fixtures with fluorescent fixtures at the same light level", "Fluorescent sources use more energy than LED for the same light."]],
    "q-ppd-w25": [["Remove required exits", "Delay the bid date in the hope that market prices fall", "Waiting is speculation, and escalation usually raises cost."]],
    "q-ppd-v02": [["Larger HVAC equipment and more unshaded glazing on every side", "Oversizing the cooling equipment to handle the hottest days", "Larger equipment raises peak demand and cycles inefficiently."]],
    "q-ppd-v03": [["Parking ratio and lot coverage", "Minimum parking ratio", "Parking ratios set the number of spaces, not building height."]],
    "q-ppd-v12": [["Poor natural ventilation and daylight to the rooms", "Higher floor-to-floor heights on every story", "Plan shape does not set floor-to-floor height."]],
    "q-ppd-v14": [["Only renderings and the total floor area of each option, shown side by side for the owner", "The design team's own preference between the two options, with reasons", "The owner's criteria, not the team's preference, should drive the comparison."]],
    "q-ppd-v11": [["Natural stone tile with deep grout joints, or broadloom carpet", "Polished natural stone tile with wide grout joints", "Grout joints trap soil, and polished stone can be slippery when wet."]],
    "q-ppd-y10": [["More west glass", "Larger rooftop air-conditioning units", "Bigger equipment meets the load; it does not reduce it."]],
    "q-ppd-y07": [["Sprinklers increase the building's frontage and reduce the occupant load, which raises the allowable area", "Sprinklers raise the fire-resistance rating of the structural frame and floors", "Ratings come from the tested assemblies, not from sprinklers."]],
    "q-ppd-y13": [["Shallow spread footings only", "A slab-on-grade with thickened edges", "A thickened slab also relies on good soil near the surface."]],
    "q-ppd-y20": [["Eliminating code-required exits and using cheaper roofing materials", "Deleting the design contingency from the cost estimate", "Removing contingency hides risk; it does not lower the cost of the building."]],
    "q-ppd-z12": [["Large unprotected glazing with a lightweight ballasted roof membrane", "A reflective cool-roof membrane to reduce solar heat gain", "A cool roof reduces heat gain but does not resist wind uplift or debris."]],
    "q-ppd-w08": [["The finish schedule and the door hardware schedule for each floor", "A room finish schedule listing each space's floor, wall and ceiling", "A finish schedule lists materials, not areas against the program."]],
  };
  const map = {}; (ARE.Q || []).forEach(q => { map[q.id] = q; });
  ARE.QFIX_PPD2 = { applied: 0, missed: [] };
  Object.entries(FIX).forEach(([id, list]) => {
    const q = map[id];
    list.forEach(([from, to, why]) => {
      const i = q && Array.isArray(q.opts) ? q.opts.indexOf(from) : -1;
      if (i < 0) { ARE.QFIX_PPD2.missed.push(id); return; }
      const key = Array.isArray(q.ans) ? q.ans.includes(i) : q.ans === i;
      if (key) { ARE.QFIX_PPD2.missed.push(id); return; }   // never touch a keyed option
      q.opts[i] = to; if (Array.isArray(q.why)) q.why[i] = why;
      ARE.QFIX_PPD2.applied++;
    });
  });
})();
