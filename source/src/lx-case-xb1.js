/* ============================================================
   Exam-format case studies, batch 1 (2026-12-12): nine short cases in NCARB's April 2026 format
   (one or two resources each, independent items), for the divisions whose timed forms had the fewest
   case items: PjM, PA and PPD. Everything is fictional and original.
   Code and zoning values are given in the exhibits as the fictional jurisdiction's adopted text, as
   NCARB resources do. They are illustrative: students answer from the exhibit, and nothing here
   asserts what the IBC or any real ordinance says.
   Arithmetic (recomputed before writing): 36,000 sf; 12,000 sf; 120 spaces; 7,028 gsf; $154,560 over;
   24.55°; 2.0 ft; 480 h; CPI 0.82; EAC $32,267; 24 in; 14 ft 10½ in; 200 occupants; 40 in; 26.0 ft;
   R-19.7; U 0.051; 3,046 Btu/h; 3 in insulation (U 0.040).
   ============================================================ */
(function () {
const D = "2026-12-12", BY = "Claude (AI), case authoring review";
const CALC = (n) => ({ s: "calc-checked", by: BY, d: D, note: "Key reviewed; arithmetic recomputed from the exhibits: " + n });
const INT = (n) => ({ s: "internal", by: BY, d: D, note: n });
const SRCD = (src, loc, n) => ({ s: "source", src, loc, note: "Key checked against the document text. " + n, by: BY, d: D });
const H = [{ d: D, n: "Authored as an exam-format case (one or two resources)" }];
const T = (rows, head) => `<table class="tbl">${head ? `<thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead>` : ""}<tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const mc = (o) => Object.assign({ type: "mc", fmt: "Case study", hist: H }, o);
const C = [];

/* ---------- PA: zoning envelope ---------- */
C.push({ id: "case-xb-harbour", title: "Harbour Street Offices — Zoning Envelope", divs: ["pa"], level: 2,
  brief: "A developer is testing how much office space a corner lot can hold before buying it. You are preparing the zoning analysis from the ordinance excerpt and the survey.",
  meta: { type: "Speculative office building", location: "Fictional Town of Westgate, C-2 district", phase: "Pre-design feasibility", owner: "Private developer (fictional)" },
  resources: [
    { id: "EX-01", name: "Zoning ordinance excerpt, C-2 district (fictional Town of Westgate)", html: T([["Maximum floor area ratio (FAR)", "2.0"], ["Maximum height", "45 ft"], ["Front setback", "10 ft"], ["Side setback", "0 ft; 20 ft along any lot line abutting a residential district"], ["Rear setback", "20 ft"], ["Maximum lot coverage", "70%"], ["Parking, office use", "1 space per 300 sf of gross floor area"]]) + `<p style="font-size:.85rem">Illustrative values for this case. Gross floor area excludes parking structures.</p>` },
    { id: "EX-02", name: "Survey summary", html: `<ul><li>Lot: 120 ft street frontage (west) × 150 ft deep; rectangular; 18,000 sf.</li><li>North: C-2 commercial. East (side): R-2 residential district. South (rear): public lane.</li><li>No easements recorded. Site is level.</li></ul>` }],
  questions: [
    mc({ id: "cs-xbh-1", obj: "pa-2.2", diff: 1, lvl: 2, ex: ["EX-01", "EX-02"], q: "What is the maximum gross floor area the zoning allows on this lot?",
      opts: ["18,000 sf", "25,200 sf", "36,000 sf", "43,200 sf"], ans: 2,
      why: ["That is the lot area, a FAR of 1.0.", "That is the coverage limit applied twice; coverage limits footprint, not floor area.", "Correct. FAR 2.0 × 18,000 sf = 36,000 sf.", "This applies a FAR of 2.4."],
      steps: ["Lot area = 120 × 150 = 18,000 sf", "GFA = 2.0 × 18,000 = <b>36,000 sf</b>"], explain: "Floor area ratio caps total floor area across all stories.", verify: CALC("2.0 × 18,000 = 36,000.") }),
    mc({ id: "cs-xbh-2", obj: "pa-2.2", diff: 2, lvl: 3, ex: ["EX-01", "EX-02"], q: "What is the largest building footprint allowed?",
      opts: ["9,600 sf", "12,000 sf", "12,600 sf", "14,400 sf"], ans: 1,
      why: ["This applies the 20 ft side setback on both sides (80 × 120); only the east side abuts the residential district.", "Correct. The setbacks leave 100 ft × 120 ft = 12,000 sf, which is less than the 70% coverage limit of 12,600 sf, so the setbacks govern.", "This is the coverage limit; the setbacks are tighter.", "This leaves out the 20 ft side setback along the residential district."],
      steps: ["Width = 120 − 0 (north side) − 20 (east, abuts R-2) = 100 ft", "Depth = 150 − 10 (front) − 20 (rear) = 120 ft", "Setback area = 12,000 sf; coverage limit = 0.70 × 18,000 = 12,600 sf", "Smaller governs: <b>12,000 sf</b>"],
      explain: "Check every limit and use the one that governs.", verify: CALC("(120 − 20) × (150 − 10 − 20) = 12,000 < 0.70 × 18,000 = 12,600.") }),
    mc({ id: "cs-xbh-3", obj: "pa-2.3", diff: 1, lvl: 2, ex: ["EX-01"], q: "If the developer builds the full 36,000 sf of office space, how many parking spaces does the ordinance require?",
      opts: ["60", "90", "120", "144"], ans: 2,
      why: ["This uses 1 per 600 sf.", "This uses 1 per 400 sf.", "Correct. 36,000 ÷ 300 = 120 spaces.", "This uses 1 per 250 sf."],
      steps: ["36,000 ÷ 300 = <b>120 spaces</b>"], explain: "Parking ratios usually count gross floor area; read the ordinance's basis.", verify: CALC("36,000 ÷ 300 = 120.") })]
});

/* ---------- PA: clinic program and budget ---------- */
C.push({ id: "case-xb-clinic", title: "Northside Community Clinic — Program and Budget", divs: ["pa"], level: 2,
  brief: "A non-profit is planning a small clinic. You are checking the draft program against its construction budget before schematic design starts.",
  meta: { type: "Outpatient clinic, single story", location: "Fictional city", phase: "Programming", owner: "Non-profit health provider (fictional)" },
  resources: [
    { id: "EX-01", name: "Draft space program (net areas)", html: T([["Reception and waiting", "1", "900", "900"], ["Exam rooms", "16", "120", "1,920"], ["Provider offices", "6", "110", "660"], ["Staff workroom", "1", "400", "400"], ["Laboratory", "1", "300", "300"], ["Conference room", "1", "350", "350"], ["Storage", "1", "250", "250"], ["Patient toilets", "4", "60", "240"], ["<b>Total net</b>", "", "", "<b>5,020</b>"]], ["Space", "No.", "Net sf each", "Net sf"]) + `<p>Net-to-gross factor for this building type: <b>1.40</b>.</p>` },
    { id: "EX-02", name: "Owner’s budget memo", html: `<ul><li>Construction budget: <b>$3,500,000</b>, fixed by the grant.</li><li>Cost consultant’s planning rate for this building: <b>$520 per gross sf</b>.</li><li>Exam rooms and the laboratory are fixed by the grant and cannot be reduced.</li><li>A conference room in the library next door can be booked by the clinic at no cost.</li></ul>` }],
  questions: [
    mc({ id: "cs-xbc-1", obj: "pa-4.3", diff: 1, lvl: 2, ex: ["EX-01"], q: "What gross area does the draft program need?",
      opts: ["5,020 gsf", "6,526 gsf", "7,028 gsf", "7,530 gsf"], ans: 2,
      why: ["This is the net area.", "This uses a 1.30 factor.", "Correct. 5,020 × 1.40 = 7,028 gsf.", "This uses a 1.50 factor."],
      steps: ["Net = 5,020 sf", "Gross = 5,020 × 1.40 = <b>7,028 gsf</b>"], explain: "Gross area adds walls, circulation, mechanical space and other non-assignable area to the program.", verify: CALC("5,020 × 1.40 = 7,028.") }),
    mc({ id: "cs-xbc-2", obj: "pa-4.5", diff: 2, lvl: 3, ex: ["EX-01", "EX-02"], q: "How does the draft program compare with the budget?",
      opts: ["It fits, with about $150,000 to spare", "It is over budget by about $155,000", "It is over budget by about $416,000", "It cannot be judged until schematic design"], ans: 1,
      why: ["The cost exceeds the budget.", "Correct. 7,028 gsf × $520 = $3,654,560, which is $154,560 over $3,500,000.", "This uses a 1.50 factor (7,530 gsf × $520 = $3,915,600).", "Programming is exactly when to test feasibility; the planning rate is given."],
      steps: ["Cost = 7,028 × $520 = $3,654,560", "Over budget by $3,654,560 − $3,500,000 = <b>$154,560</b>"], explain: "Test the program against the budget before design; it is cheaper to fix scope now.", verify: CALC("7,028 × 520 = 3,654,560; − 3,500,000 = 154,560.") }),
    mc({ id: "cs-xbc-3", obj: "pa-4.3", diff: 2, lvl: 3, ex: ["EX-01", "EX-02"], q: "Which change brings the program within budget while keeping the owner’s fixed requirements?",
      opts: ["Remove two exam rooms", "Delete the conference room and use the library’s room", "Lower the net-to-gross factor to 1.30 by narrowing corridors", "Delete the laboratory"], ans: 1,
      why: ["Exam rooms are fixed by the grant.", "Correct. Net 5,020 − 350 = 4,670 sf; the budget allows 3,500,000 ÷ 520 ÷ 1.40 ≈ 4,808 net sf.", "The factor reflects the building type; changing it does not change what the building needs.", "The laboratory is fixed by the grant."],
      steps: ["Allowed gross = 3,500,000 ÷ 520 = 6,731 gsf", "Allowed net = 6,731 ÷ 1.40 ≈ 4,808 sf", "Net after deleting the conference room = 4,670 sf ≤ 4,808"],
      explain: "Cut what the owner can get elsewhere before what the mission depends on.", verify: CALC("3,500,000 ÷ 520 ÷ 1.40 = 4,807.7; 5,020 − 350 = 4,670.") })]
});

/* ---------- PA: solar access ---------- */
C.push({ id: "case-xb-solar", title: "Ridgeview Townhouses — Solar Access", divs: ["pa"], level: 2,
  brief: "A row of townhouses will face south on a sloping site in a cold climate. You are checking sun angles and siting before massing begins.",
  meta: { type: "Townhouses, 2 stories", location: "Fictional site at latitude 42° N", phase: "Site analysis", owner: "Housing co-operative (fictional)" },
  resources: [
    { id: "EX-01", name: "Site climate summary", html: `<ul><li>Latitude <b>42° N</b>. Heating-dominated climate.</li><li>Earth’s tilt for solstice calculations: <b>23.45°</b>.</li><li>Prevailing winter wind: from the northwest. Summer breezes: from the southwest.</li><li>Sun altitude at solar noon = 90° − latitude + declination (declination +23.45° at the summer solstice, −23.45° at the winter solstice).</li></ul>` },
    { id: "EX-02", name: "South wall section (typical unit)", html: `<p>South-facing living room window: <b>6 ft 0 in</b> tall, from sill to head. A horizontal overhang will be fixed at the window head. Goal: fully shade the window at solar noon on the summer solstice and admit low winter sun.</p>` }],
  questions: [
    mc({ id: "cs-xbs-1", obj: "pa-1.3", diff: 2, lvl: 2, ex: ["EX-01"], q: "What is the sun’s altitude at solar noon on the winter solstice?",
      opts: ["24.55°", "48.00°", "66.55°", "71.45°"], ans: 0,
      why: ["Correct. 90 − 42 − 23.45 = 24.55°.", "This is 90 − 42, the equinox altitude.", "This is 90 − 23.45; it leaves out the latitude.", "This is the summer solstice altitude."],
      steps: ["90° − 42° − 23.45° = <b>24.55°</b>"], explain: "Low winter sun reaches deep into south rooms; that is the passive-solar opportunity.", verify: CALC("90 − 42 − 23.45 = 24.55.") }),
    mc({ id: "cs-xbs-2", obj: "pa-4.7", diff: 3, lvl: 3, ex: ["EX-01", "EX-02"], q: "About how far must the overhang project to fully shade the window at solar noon on the summer solstice?",
      opts: ["1 ft 0 in", "2 ft 0 in", "3 ft 6 in", "6 ft 0 in"], ans: 1,
      why: ["Too short; the lower part of the window would get sun.", "Correct. Summer altitude 90 − 42 + 23.45 = 71.45°; projection = 6 ÷ tan 71.45° ≈ 2.0 ft.", "This is more than needed and would also block more winter sun.", "This equals the window height, which would shade it at a 45° altitude."],
      steps: ["Summer altitude = 90 − 42 + 23.45 = 71.45°", "Projection = 6 ft ÷ tan 71.45° = 6 ÷ 2.98 ≈ <b>2.0 ft</b>"], explain: "A south overhang sized for summer noon still admits low winter sun.", verify: CALC("tan(71.45°) = 2.983; 6 ÷ 2.983 = 2.01 ft.") }),
    mc({ id: "cs-xbs-3", obj: "pa-1.1", diff: 2, lvl: 2, ex: ["EX-01"], q: "Which siting decision best uses the climate data?",
      opts: ["Long axis east–west, main glazing south, evergreen windbreak to the northwest", "Long axis north–south so each unit gets morning and evening sun", "Main glazing north to avoid glare, with deciduous trees to the south", "Windbreak to the southwest to block summer breezes"], ans: 0,
      why: ["Correct. South glazing collects winter sun; a northwest evergreen screen cuts winter wind.", "East and west glazing is hard to shade and gains little in winter.", "North glazing gives up the winter gain the climate rewards.", "Summer breezes from the southwest are useful for cooling."],
      explain: "Orient for the sun, screen the winter wind, and keep the summer breeze.", verify: INT("Siting principles reviewed against the exhibit’s climate data; general passive-design practice.") })]
});

/* ---------- PjM: work plan and earned value ---------- */
C.push({ id: "case-xb-transit", title: "Riverside Transit Shelters — Work Plan", divs: ["pjm"], level: 2,
  brief: "You are the project manager for a set of transit shelters. You built the work plan from the fee and now have the first month-end cost report for design development.",
  meta: { type: "Transit shelters (8 sites)", location: "Fictional city", phase: "Design development", owner: "Municipal transit agency (fictional)" },
  resources: [
    { id: "EX-01", name: "Fee and work plan basis", html: T([["Architecture fee (net of consultants)", "$150,000"], ["Phase split", "SD 15%, DD 20%, CD 40%, bidding 5%, CA 20%"], ["Target profit", "12% of each phase’s fee; the rest is the labor budget"], ["Blended labor cost rate (salary + overhead)", "$110 per hour"]]) },
    { id: "EX-02", name: "Month-end cost report: design development", html: T([["DD labor budget", "$26,400"], ["Labor cost to date", "$24,200"], ["Work complete (PM’s estimate)", "75%"]]) }],
  questions: [
    mc({ id: "cs-xbt-1", obj: "pjm-2.1", diff: 2, lvl: 2, ex: ["EX-01"], q: "How many labor hours does the work plan allow for construction documents?",
      opts: ["400 hours", "480 hours", "545 hours", "600 hours"], ans: 1,
      why: ["This takes out a 26.7% profit.", "Correct. 40% × $150,000 = $60,000; less 12% profit = $52,800; ÷ $110 = 480 hours.", "This leaves out the profit.", "This divides the CD fee by $100 and leaves out the profit."],
      steps: ["CD fee = 0.40 × 150,000 = $60,000", "Labor budget = 60,000 × 0.88 = $52,800", "Hours = 52,800 ÷ 110 = <b>480</b>"], explain: "Take profit out first, then convert the labor budget to hours.", verify: CALC("0.40 × 150,000 × 0.88 ÷ 110 = 480.") }),
    mc({ id: "cs-xbt-2", obj: "pjm-4.1", diff: 2, lvl: 3, ex: ["EX-02"], q: "What is the cost performance index (CPI) for design development, and what does it mean?",
      opts: ["1.09: under budget", "1.00: on budget", "0.92: slightly over budget", "0.82: over budget; each dollar spent earns about 82 cents of planned work"], ans: 3,
      why: ["This divides the full budget by the cost to date, ignoring how much work is done.", "The work earned is less than the cost spent.", "This divides the cost to date by the full budget.", "Correct. Earned value = 0.75 × 26,400 = 19,800; CPI = 19,800 ÷ 24,200 = 0.82."],
      steps: ["EV = 0.75 × 26,400 = $19,800", "CPI = EV ÷ actual cost = 19,800 ÷ 24,200 = <b>0.82</b>"], explain: "CPI below 1.0 means the work is costing more than planned.", verify: CALC("0.75 × 26,400 = 19,800; 19,800 ÷ 24,200 = 0.818.") }),
    mc({ id: "cs-xbt-3", obj: "pjm-2.2", diff: 3, lvl: 3, ex: ["EX-02"], q: "If performance stays the same, what will design development cost at completion?",
      opts: ["$26,400", "$30,800", "$32,300", "$35,200"], ans: 2,
      why: ["That is the budget, which performance shows will not hold.", "This adds the remaining planned cost (25% × 26,400) to the cost so far, as if performance returned to plan.", "Correct. EAC = budget ÷ CPI = 26,400 ÷ 0.818 ≈ $32,300.", "This assumes CPI 0.75."],
      steps: ["EAC = BAC ÷ CPI = 26,400 ÷ (19,800 ÷ 24,200) ≈ <b>$32,267</b>"], explain: "Report the forecast early and decide: recover efficiency, adjust staffing, or talk to the owner if scope grew.", verify: CALC("26,400 × 24,200 ÷ 19,800 = 32,266.7.") })]
});

/* ---------- PjM: additional services ---------- */
C.push({ id: "case-xb-library", title: "Elm Grove Library Renovation — Owner Requests", divs: ["pjm"], level: 2,
  brief: "You manage the renovation under an owner–architect agreement based on AIA B101–2017. Several owner requests arrived this month.",
  meta: { type: "Library renovation", location: "Fictional town", phase: "Design development", owner: "Town library board (fictional)" },
  resources: [
    { id: "EX-01", name: "Agreement summary (based on B101–2017)", html: `<ul><li>Initial Information: 18,000 sf renovation; budget for the Cost of the Work $4.2 million.</li><li>Owner decisions on submitted design material: within 10 business days.</li><li>Additional Services are compensated hourly; Article 4 of B101 governs how they are authorized.</li><li>Schematic design was approved by the owner in writing on March 3.</li></ul>` },
    { id: "EX-02", name: "Request log", html: T([["Apr 2", "Board adds a 2,000 sf children’s wing to the project", "Email from the director"], ["Apr 9", "Finish selections returned 25 business days after submittal; CD start slipped 3 weeks", "Meeting minutes"], ["Apr 16", "Owner asks for the Revit model to be prepared and sent to its furniture consultant", "Phone call"]], ["Date", "Request or event", "Source"]) }],
  questions: [
    mc({ id: "cs-xbl-1", obj: "pjm-4.2", diff: 2, lvl: 3, ex: ["EX-01", "EX-02"], q: "How should the architect respond to the April 2 request?",
      opts: ["Start the wing design so the schedule holds, and bill it later", "Notify the owner promptly that it is an Additional Service, explain why, and wait for written authorization before proceeding", "Absorb it, since the board is the client", "Refuse, because schematic design is already approved"], ans: 1,
      why: ["B101 bars proceeding before written authorization.", "Correct. A material change in size after approval is an Additional Service under B101 §4.2.1.1.", "Absorbing a 2,000 sf addition harms the project fee and invites more scope creep.", "Owners may change the project; it changes the services and compensation."],
      explain: "Name the change, say what it costs in fee and time, and get it in writing first.", verify: SRCD("AIA B101–2017", "B101 §4.2.1.1", "Material change in size, or change in previous approvals; written authorization before proceeding.") }),
    mc({ id: "cs-xbl-2", obj: "pjm-3.1", diff: 2, lvl: 3, ex: ["EX-01", "EX-02"], q: "What does the agreement provide for the work caused by the late finish decisions logged April 9?",
      opts: ["Nothing; delays are the architect’s risk", "It is an Additional Service, because it is necessitated by owner decisions not rendered in a timely manner; notify and get written authorization", "The contractor pays for the delay", "The architect may stop work until the owner pays"], ans: 1,
      why: ["B101 lists this as an Additional Service.", "Correct. B101 §4.2.1.4; the 10-day decision period in the agreement sets the benchmark.", "There is no contractor yet.", "Suspension is for nonpayment (§9.1), not late decisions."],
      explain: "Track decision dates against the agreement; it is the evidence for schedule and fee adjustments.", verify: SRCD("AIA B101–2017", "B101 §4.2.1.4", "Services necessitated by owner decisions not rendered in a timely manner.") }),
    mc({ id: "cs-xbl-3", obj: "pjm-3.4", diff: 2, lvl: 2, ex: ["EX-01", "EX-02"], q: "How should the architect handle the April 16 request?",
      opts: ["Send the model at once; it already exists", "Treat preparing the model for the owner’s furniture consultant as an Additional Service and get written authorization first", "Decline, since models are never shared", "Ask the furniture consultant to pay"], ans: 1,
      why: ["Preparing the model for transmission is work beyond basic services.", "Correct. B101 §4.2.1.5 covers preparing digital models for the owner’s consultants.", "Models can be shared on the agreed terms.", "The consultant works for the owner; the architect’s agreement is with the owner."],
      explain: "Requests by phone still need written authorization when they are Additional Services.", verify: SRCD("AIA B101–2017", "B101 §4.2.1.5", "Preparing digital models for transmission to the owner’s consultants.") })]
});

/* ---------- PjM: permit review ---------- */
C.push({ id: "case-xb-permit", title: "Maple Court Apartments — Permit Review", divs: ["pjm"], level: 2,
  brief: "Plan review comments are back from the building department. Bids must go out with a permit in hand.",
  meta: { type: "Four-story apartments", location: "Fictional city", phase: "Permitting", owner: "Private developer (fictional)" },
  resources: [
    { id: "EX-01", name: "Plan review comments (fictional building department)", html: T([["1", "Corridor walls on level 2 must be shown as 1-hour rated, or the code basis for not rating them stated.", "Architectural"], ["2", "Provide stair pressurization calculations or the basis for exemption.", "Mechanical"], ["3", "Show accessible route from the public sidewalk to the main entrance.", "Architectural / civil"], ["4", "Provide special inspection schedule for structural steel.", "Structural"], ["5", "Fire alarm shop drawings to be submitted before installation.", "Deferred submittal"]], ["No.", "Comment", "Discipline"]) },
    { id: "EX-02", name: "Schedule excerpt (working days)", html: `<ul><li>Team time to revise and resubmit: <b>8</b> working days.</li><li>Department re-review: <b>10</b> working days.</li><li>Bid issue needs the permit within <b>20</b> working days of receiving the comments.</li></ul>` }],
  questions: [
    { id: "cs-xbp-1", type: "ms", pick: 2, fmt: "Case study", hist: H, obj: "pjm-4.4", diff: 2, lvl: 3, ex: ["EX-01"], q: "Which comments need a consultant’s work before the architect can respond? Select two.",
      opts: ["Comment 1", "Comment 2", "Comment 3", "Comment 4", "Comment 5"], ans: [1, 3],
      why: ["The architect answers this; it is the architect’s wall rating and code basis.", "Correct. The mechanical engineer provides the calculations or exemption basis.", "The architect leads this, coordinating with civil drawings it already has.", "Correct. The structural engineer prepares the special inspection schedule.", "This is a deferred submittal; it is noted, not answered now."],
      explain: "Sort comments by who must act, issue them to consultants at once, and coordinate one resubmittal.", verify: INT("Responsibility split by discipline from the exhibit; general practice.") },
    mc({ id: "cs-xbp-2", obj: "pjm-2.2", diff: 1, lvl: 2, ex: ["EX-02"], q: "If everything goes to plan, how much float does the team have before bid issue?",
      opts: ["None; it is exactly on time", "2 working days", "8 working days", "It is 2 working days late"], ans: 1,
      why: ["8 + 10 = 18, not 20.", "Correct. 8 + 10 = 18 working days, 2 less than the 20 available.", "This forgets the re-review time.", "18 is within 20."],
      steps: ["8 + 10 = 18 working days", "20 − 18 = <b>2 days of float</b>"], explain: "With only two days of float, one more review cycle would miss the bid date: tell the owner now.", verify: CALC("8 + 10 = 18; 20 − 18 = 2.") }),
    mc({ id: "cs-xbp-3", obj: "pjm-5.1", diff: 2, lvl: 3, ex: ["EX-01"], q: "The architect believes comment 1 is wrong because the building is sprinklered throughout. What should the architect do?",
      opts: ["Ignore the comment, since the reviewer made a mistake", "Rate the walls anyway without discussion", "Respond in writing citing the code section and edition relied on, and offer to discuss it with the reviewer", "Ask the contractor to decide during construction"], ans: 2,
      why: ["Unanswered comments stop the permit.", "This may be unnecessary cost; the comment invites the code basis.", "Correct. The comment allows either rating or stating the basis; a cited response resolves it on the record.", "Permit questions are resolved before construction."],
      explain: "Answer every comment, with the code basis, in writing.", verify: INT("Response approach; the comment itself invites a stated code basis. No code value is asserted.") })]
});

/* ---------- PPD: structure and floor-to-floor ---------- */
C.push({ id: "case-xb-flex", title: "Eastgate Flex Building — Structure and Floor Height", divs: ["ppd"], level: 2,
  brief: "A two-story flex office building with a steel frame. You are setting the floor-to-floor height in schematic design.",
  meta: { type: "Two-story flex office", location: "Fictional business park", phase: "Schematic design", owner: "Developer (fictional)" },
  resources: [
    { id: "EX-01", name: "Structural engineer’s preliminary sizing memo", html: `<ul><li>Grid: 30 ft (girders) × 40 ft (joists).</li><li>Open-web steel joists span 40 ft; preliminary depth = span ÷ 20.</li><li>Girders span 30 ft; preliminary depth = span ÷ 15.</li><li>Slab on composite deck: 4½ in total.</li><li>Ducts may not pass through the joists.</li></ul>` },
    { id: "EX-02", name: "Ceiling and services requirements (second floor)", html: `<ul><li>Finished ceiling height: <b>10 ft 0 in</b>.</li><li>Below the joists, stacked with no overlap: supply ducts 20 in; sprinkler branch lines 4 in; recessed lights 6 in.</li><li>Ceiling and joist zones may not overlap.</li></ul>` }],
  questions: [
    mc({ id: "cs-xbf-1", obj: "ppd-3.2", diff: 1, lvl: 2, ex: ["EX-01"], q: "What preliminary joist depth should the design assume?",
      opts: ["18 in", "24 in", "32 in", "40 in"], ans: 1,
      why: ["That is the depth for a 30 ft span.", "Correct. 40 ft × 12 ÷ 20 = 24 in.", "That is the girder ratio (span ÷ 15) applied to 40 ft.", "This takes span ÷ 12."],
      steps: ["40 ft = 480 in", "480 ÷ 20 = <b>24 in</b>"], explain: "Rules of thumb set the zone early; the engineer confirms it.", verify: CALC("40 × 12 ÷ 20 = 24.") }),
    mc({ id: "cs-xbf-2", obj: "ppd-4.2", diff: 2, lvl: 3, ex: ["EX-01", "EX-02"], q: "What is the minimum floor-to-floor height from the second floor to the roof?",
      opts: ["12 ft 4½ in", "13 ft 2½ in", "14 ft 10½ in", "15 ft 4½ in"], ans: 2,
      why: ["This leaves out the services zone (120 + 24 + 4.5 in).", "This leaves out the 20 in ducts, as if they passed through the joists.", "Correct. 120 + 30 + 24 + 4.5 = 178.5 in = 14 ft 10½ in.", "This adds a 6 in allowance the exhibits do not call for."],
      steps: ["Ceiling 120 in", "Services below joists 20 + 4 + 6 = 30 in", "Joist 24 in; slab 4.5 in", "Total 178.5 in = <b>14 ft 10½ in</b>"], explain: "Stack every zone: ceiling, services, structure, slab.", verify: CALC("120 + 30 + 24 + 4.5 = 178.5 in = 14 ft 10.5 in.") }),
    mc({ id: "cs-xbf-3", obj: "ppd-5.1", diff: 2, lvl: 3, ex: ["EX-01", "EX-02"], q: "The owner wants to lower the building height. Which change saves the most height without lowering the ceiling?",
      opts: ["Recess the lights into the duct zone where they do not overlap ducts", "Let the engineer use joists with openings that ducts can pass through, so the 20 in duct zone sits inside the joist depth", "Use a 3½ in slab", "Reduce the sprinkler zone to 2 in"], ans: 1,
      why: ["The exhibit stacks the zones with no overlap; saving here is uncertain and small.", "Correct. Running ducts through the 24 in joists removes up to 20 in from the stack, far more than the other options.", "A slab change saves only 1 in and may not meet fire or deflection needs.", "Saves 2 in at most and may conflict with sprinkler layout."],
      explain: "Integrate systems where the biggest zones overlap; it needs coordination with the structural and mechanical engineers.", verify: INT("Comparison of savings from the exhibit’s zone depths; integration principle.") })]
});

/* ---------- PPD: egress from an assembly room ---------- */
C.push({ id: "case-xb-hall", title: "Westgate Community Hall — Egress", divs: ["ppd"], level: 2,
  brief: "A community hall in a sprinklered building will be used for banquets with tables and chairs. You are checking egress in schematic design.",
  meta: { type: "Community hall", location: "Fictional Town of Westgate", phase: "Schematic design", owner: "Town of Westgate (fictional)" },
  resources: [
    { id: "EX-01", name: "Building code excerpt as adopted by the fictional Town of Westgate", html: T([["Occupant load factor, assembly with tables and chairs", "15 net sf per occupant"], ["Occupant load factor, assembly with chairs only", "7 net sf per occupant"], ["Exits required, 50–500 occupants", "2"], ["Egress width, other than stairs (sprinklered building)", "0.2 in per occupant"], ["Exit separation (sprinklered building)", "At least one-third of the room’s maximum diagonal"]]) + `<p style="font-size:.85rem">Illustrative adopted values for this case; check the code in force on a real project.</p>` },
    { id: "EX-02", name: "Hall plan data", html: `<p>Main hall: <b>60 ft × 50 ft</b>, 3,000 net sf, rectangular. Two exits proposed: a pair of doors at the middle of the west wall and a single door at the middle of the north wall.</p>` }],
  questions: [
    mc({ id: "cs-xbe-1", obj: "ppd-2.2", diff: 1, lvl: 2, ex: ["EX-01", "EX-02"], q: "What is the occupant load of the hall for banquets?",
      opts: ["100", "200", "300", "429"], ans: 1,
      why: ["This uses 30 sf per occupant.", "Correct. 3,000 ÷ 15 = 200.", "This uses 10 sf per occupant.", "This uses the chairs-only factor (3,000 ÷ 7)."],
      steps: ["3,000 ÷ 15 = <b>200 occupants</b>"], explain: "Use the factor for the actual use; the chairs-only layout would raise the load.", verify: CALC("3,000 ÷ 15 = 200.") }),
    mc({ id: "cs-xbe-2", obj: "ppd-2.3", diff: 2, lvl: 2, ex: ["EX-01", "EX-02"], q: "What minimum total egress width do the hall’s exit doors need?",
      opts: ["32 in", "40 in", "60 in", "86 in"], ans: 1,
      why: ["That is a typical single-door clear width, not the calculated total.", "Correct. 200 × 0.2 = 40 in.", "This uses 0.3 in per occupant.", "This uses the chairs-only load at 0.2 in."],
      steps: ["200 × 0.2 in = <b>40 in</b> total"], explain: "Width is distributed among exits; door minimums still apply to each door.", verify: CALC("200 × 0.2 = 40.") }),
    mc({ id: "cs-xbe-3", obj: "ppd-1.1", diff: 3, lvl: 3, ex: ["EX-01", "EX-02"], q: "Do the proposed exit locations meet the separation rule?",
      opts: ["No; they must be at least 39 ft apart", "Yes; they are about 39 ft apart and the rule needs at least 26 ft", "No; they must be at opposite corners", "Yes; any two exits in different walls comply"], ans: 1,
      why: ["39 ft is half the diagonal; the excerpt requires one-third for a sprinklered building.", "Correct. Diagonal = √(60² + 50²) = 78.1 ft; one-third = 26.0 ft. Mid-west to mid-north is √(30² + 25²) = 39.1 ft.", "Corners are not required; the distance is what counts.", "Exits on different walls can still be too close."],
      steps: ["Diagonal = √(60² + 50²) = 78.1 ft → one-third = 26.0 ft", "Distance between mid-west and mid-north = √(30² + 25²) = <b>39.1 ft</b> ≥ 26.0 ft"], explain: "Measure exit separation in a straight line between the exits and compare it with the fraction of the diagonal.", verify: CALC("√(3600 + 2500) = 78.10; ÷ 3 = 26.03; √(900 + 625) = 39.05.") })]
});

/* ---------- PPD: wall assembly and energy target ---------- */
C.push({ id: "case-xb-wall", title: "Pine Ridge School Addition — Wall U-Factor", divs: ["ppd"], level: 2,
  brief: "The energy consultant has set a wall U-factor target. You are checking the proposed brick veneer wall in schematic design.",
  meta: { type: "School addition", location: "Fictional, cold climate", phase: "Schematic design", owner: "School district (fictional)" },
  resources: [
    { id: "EX-01", name: "Proposed wall assembly (outside to inside)", html: T([["Outside air film", "0.17"], ["Brick veneer", "0.80"], ["Air space, 1 in", "1.00"], ["Rigid insulation, 2 in at R-5 per in", "10.00"], ["Sheathing", "0.60"], ["Steel stud cavity, effective value", "6.00"], ["Gypsum board", "0.45"], ["Inside air film", "0.68"]], ["Layer", "R-value (h·ft²·°F/Btu)"]) },
    { id: "EX-02", name: "Energy consultant’s memo", html: `<ul><li>Wall U-factor target: <b>0.045 or lower</b>.</li><li>For comparison: 1,000 sf of this wall, design temperature difference 60 °F.</li></ul>` }],
  questions: [
    mc({ id: "cs-xbw-1", obj: "ppd-3.4", diff: 2, lvl: 2, ex: ["EX-01"], q: "What is the U-factor of the proposed wall?",
      opts: ["0.040", "0.045", "0.051", "0.100"], ans: 2,
      why: ["That would need R-24.7 total.", "That would need R-22.2 total.", "Correct. Total R = 19.7; U = 1 ÷ 19.7 = 0.051.", "This counts only the 2 in of insulation (1 ÷ 10)."],
      steps: ["R = 0.17 + 0.80 + 1.00 + 10.00 + 0.60 + 6.00 + 0.45 + 0.68 = 19.7", "U = 1 ÷ 19.7 = <b>0.051</b>"], explain: "Add R-values in series; U is the inverse of the total.", verify: CALC("Sum = 19.70; 1 ÷ 19.70 = 0.0508.") }),
    mc({ id: "cs-xbw-2", obj: "ppd-5.3", diff: 2, lvl: 2, ex: ["EX-01", "EX-02"], q: "What is the heat loss through 1,000 sf of the proposed wall at the design condition?",
      opts: ["About 1,520 Btu/h", "About 3,050 Btu/h", "About 6,100 Btu/h", "About 1,182,000 Btu/h"], ans: 1,
      why: ["This uses half the temperature difference.", "Correct. Q = U × A × ΔT = 0.0508 × 1,000 × 60 ≈ 3,046 Btu/h.", "This doubles the U-factor.", "This multiplies by R instead of U."],
      steps: ["Q = 0.0508 × 1,000 × 60 ≈ <b>3,046 Btu/h</b>"], explain: "Heat loss scales with U, area and temperature difference.", verify: CALC("1000 × 60 ÷ 19.7 = 3,045.7.") }),
    mc({ id: "cs-xbw-3", obj: "ppd-5.1", diff: 3, lvl: 3, ex: ["EX-01", "EX-02"], q: "Which single change meets the U-factor target?",
      opts: ["Increase the rigid insulation to 2½ in", "Increase the rigid insulation to 3 in", "Add a second layer of gypsum board", "Replace the brick with fiber-cement panels of negligible R-value"], ans: 1,
      why: ["R = 22.2, U = 0.04505: just over the 0.045 target.", "Correct. R = 24.7, U = 0.040, which meets the target.", "R = 20.15, U = 0.050: not enough.", "Removing the brick lowers the total R-value."],
      steps: ["2½ in: R = 19.7 + 2.5 = 22.2 → U = 0.04505 (fails)", "3 in: R = 19.7 + 5.0 = 24.7 → U = <b>0.040</b> (meets)"], explain: "Check the result against the target to the stated precision; ‘just over’ fails.", verify: CALC("1 ÷ 22.2 = 0.04505; 1 ÷ 24.7 = 0.04049; 1 ÷ 20.15 = 0.0496; 1 ÷ 18.9 = 0.0529.") })]
});

ARE.CASES = ARE.CASES || [];
C.forEach(c => { if (!ARE.CASES.find(x => x.id === c.id)) { c.questions.forEach(q => { if (!q.ref) q.ref = "Case exhibits " + q.ex.join(", ") + (q.verify && q.verify.loc ? "; " + q.verify.loc : ""); }); ARE.CASES.push(c); } });
ARE.QLEVEL = ARE.QLEVEL || {};
C.forEach(c => c.questions.forEach(q => { ARE.QLEVEL[q.id] = q.lvl >= 3 ? (q.type === "ms" ? "analyze" : "judge") : "apply"; }));
})();
