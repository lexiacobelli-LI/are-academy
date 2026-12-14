/* ---------- Overlapping-distractor repairs, all divisions (2026-12-12) ----------
   A bank-wide scan found items where one distractor restated another ("Only first cost" beside
   "Only the first cost of construction and the design fees…"). Each overlap was read and judged; the 18
   true overlaps below are replaced by distinct distractors with rationales. Seven flagged pairs that make
   different claims were left alone. Matching is by exact option text; keyed options are never changed. */
(() => {
  const FIX = {
    "q-pjm-v06": [["A guaranteed price", "A detailed quantity takeoff for each trade", "B101 §6.3 bases the estimate on area, volume or similar conceptual methods; a detailed estimate is a Supplemental Service."]],
    "q-pjm-u05": [["Only the topic", "The total project cost to date", "Cost reports track cost; a decision log tracks decisions."], ["Only the date", "A list of open RFIs and submittals", "Those belong in the RFI and submittal logs."]],
    "q-pjm-u13": [["Ask the supplier only", "Rely on the door manufacturer's catalog", "Catalogs show products, not the project's ratings and egress paths."]],
    "q-ppd-x11": [["Follow only the IBC", "Follow whichever code was adopted most recently", "Adoption date does not resolve conflicts; every adopted code applies."]],
    "q-ppd-x25": [["Children's area on a separate floor", "Children's area in an enclosed room near the entrance", "Enclosing walls block the sightlines from the desk."]],
    "q-ppd-x28": [["Block winter sun", "Reduce glare from the north sky", "North light is diffuse, and an overhang over south glazing does not address it."]],
    "q-ppd-x34": [["Only first cost", "Only the payback period of the most expensive option", "Payback ignores costs after the payback year and residual value."]],
    "q-pdd-28": [["A verbal instruction to the superintendent, confirmed later with an addendum to the bidding documents", "An RFI response from the architect directing the contractor to add the door", "An RFI response clarifies the documents; it cannot change the Contract Sum or Time."]],
    "q-pdd-32": [["Caulk only", "Wrapping the duct in insulation", "Insulation is not a listed opening protective."]],
    "q-pdd-x10": [["A solid mortar joint", "A sealant joint above the angle instead of below it", "The soft joint goes below the angle, so the frame can deflect without loading the brick below."]],
    "q-pdd-x16": [["The architect", "The civil engineer, as part of the grading design", "The civil engineer uses the survey; a licensed surveyor prepares it."]],
    "q-pdd-z04": [["Under the membrane", "Inside the parapet cavity, behind the sheathing", "Counterflashing is exposed; it laps over the base flashing."]],
    "q-pdd-w10": [["A paint color", "The door type in that wall", "Doors are tagged separately and keyed to the door schedule."]],
    "q-pdd-u08": [["Only the finish", "The stair's structural steel shop drawings", "Shop drawings are the contractor's submittals, not the architect's detail."]],
    "q-ce-x03": [["Office location only", "The bidder's low price on its most recent project", "A past low price says nothing about capacity or performance."]],
    "q-ce-w07": [["Take over the work", "Approve overtime at the owner's expense", "The architect cannot commit the owner to added cost; recovery is the contractor's obligation."]],
    "q-ce-v27": [["Require the architect to pay", "Call the low bidder's bid bond", "A bid bond secures a bidder's offer; it does not address the budget."]],
    "q-ce-u13": [["Releases the bond immediately", "Transfers the bond to the owner's insurer", "Consent of surety confirms the surety agrees to final payment; it does not transfer the bond."]],
  };
  const map = {}; (ARE.Q || []).forEach(q => { map[q.id] = q; });
  ARE.QFIX_OVERLAP = { applied: 0, missed: [] };
  Object.entries(FIX).forEach(([id, list]) => {
    const q = map[id];
    list.forEach(([from, to, why]) => {
      const i = q && Array.isArray(q.opts) ? q.opts.indexOf(from) : -1;
      if (i < 0) { ARE.QFIX_OVERLAP.missed.push(id); return; }
      const key = Array.isArray(q.ans) ? q.ans.includes(i) : q.ans === i;
      if (key) { ARE.QFIX_OVERLAP.missed.push(id); return; }   // never touch a keyed option
      q.opts[i] = to; if (Array.isArray(q.why)) q.why[i] = why;
      ARE.QFIX_OVERLAP.applied++;
    });
  });
})();
