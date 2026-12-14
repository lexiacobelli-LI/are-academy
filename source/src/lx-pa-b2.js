/* ============================================================
   PA curriculum batch 2 (Claude, 2026-12-10): programming, adjacency planning, climate and
   site analysis, site selection. Same coordinated fictional site as batch 1: the Maple Street
   library lot (corner of Maple Street, an arterial, to the south and Elm Avenue to the west).
   Sun angles are computed for latitude 42° N (noon altitude = 90° − latitude ± 23.44°; sunrise
   azimuth from cos A = sin δ ÷ cos φ). Costs, wind data and site facts are fictional teaching
   figures, not estimates or data for any real place.
   ============================================================ */
(function () {
const L = (id) => (ARE.LESSONS || []).find(l => l.id === id);
const PA = ARE.PA = ARE.PA || {};
const n0 = (v) => Math.round(v).toLocaleString("en-US");
const n1 = (v) => (Math.round(v * 10) / 10).toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const n2 = (v) => (Math.round(v * 100) / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const $ = (v) => "$" + n0(v);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const WX = (o) => `<div class="wx"><div class="wx-h"><span class="eyebrow">Worked example</span><b>${o.title}</b></div>
<dl class="wx-g"><dt>Problem</dt><dd>${o.problem}</dd><dt>Given</dt><dd>${o.given}</dd><dt>Required</dt><dd>${o.required}</dd><dt>Assumptions</dt><dd>${o.assume}</dd><dt>Method</dt><dd>${o.method}</dd></dl>
<ol class="wx-steps">${o.steps.map(s => `<li>${s}</li>`).join("")}</ol>
<dl class="wx-g"><dt>Result</dt><dd>${o.result}</dd><dt>What it means</dt><dd>${o.interpret}</dd><dt>Common errors</dt><dd>${o.errors}</dd><dt>In practice</dt><dd>${o.practice}</dd></dl></div>`;
const SCHEM = `<text class="pa-schem" x="8" y="14">Schematic study: not a construction document</text>`;
const north = (x, y) => `<g transform="translate(${x},${y})" aria-hidden="true"><circle r="13" class="pa-na"/><path d="M0,-11 L5,6 L0,2 L-5,6 z" fill="currentColor"/><text y="-16" text-anchor="middle" font-size="10" font-weight="700">N</text></g>`;
const refocus = (host, attr, key) => setTimeout(() => { const n = host && host.querySelector(`[${attr}="${key}"]`); if (n) n.focus(); }, 0);

/* ---------- programming calculator (pure, tested) ---------- */
PA.PDEF = { rows: [["Adult collection and reading", 1, 4200], ["Children's area", 1, 1800], ["Community meeting room", 1, 1400], ["Staff work and offices", 1, 900], ["Group study rooms", 0, 150], ["Local history room", 0, 400]], method: "eff", eff: 0.72, circ: 20, sup: 10, walls: 8, rate: 450 };
PA.program = (s) => { const net = s.rows.reduce((a, [, q, ar]) => a + q * ar, 0), allow = (s.circ + s.sup + s.walls) / 100;
  const gEff = s.eff > 0 ? net / s.eff : 0, gAllow = net * (1 + allow), gross = Math.round(s.method === "eff" ? gEff : gAllow);
  return { net, gEff, gAllow, gross, effOut: gross > 0 ? net / gross : 0, factor: 1 + allow, cost: gross * s.rate, grossing: gross - net }; };
const pState = JSON.parse(JSON.stringify(PA.PDEF));
PA.renderProg = (el) => { const s = pState, r = PA.program(s);
  const lot = PA.zone ? PA.zone(PA.ZDEF) : null;
  el.innerHTML = `<div class="ix-h"><span class="eyebrow">Interactive · programming</span><h4>Programming calculator</h4><p class="muted">Defaults are the Maple Street library program. Change quantities and areas, and choose how gross area is found.</p></div>
<div class="scroll" tabindex="0" role="region" aria-label="Program spaces"><table class="tbl pa-tbl"><thead><tr><th scope="col">Space</th><th scope="col">Quantity</th><th scope="col">Net sf each</th><th scope="col">Net sf</th></tr></thead><tbody>
${s.rows.map(([t, q, a], i) => `<tr><th scope="row">${esc(t)}</th><td><input type="number" min="0" step="1" value="${q}" data-pap="q${i}" aria-label="${esc(t)} quantity"></td><td><input type="number" min="0" step="10" value="${a}" data-pap="a${i}" aria-label="${esc(t)} net area each"></td><td>${n0(q * a)}</td></tr>`).join("")}
<tr><th scope="row">Net assignable area</th><td></td><td></td><td><b>${n0(r.net)}</b></td></tr></tbody></table></div>
<fieldset class="pa-meth"><legend>How gross area is found</legend>
<label><input type="radio" name="pam" value="eff" data-pap="method" ${s.method === "eff" ? "checked" : ""}> Efficiency: gross = net ÷ efficiency</label>
<label><input type="radio" name="pam" value="allow" data-pap="method" ${s.method === "allow" ? "checked" : ""}> Allowances: gross = net × (1 + allowances)</label></fieldset>
<div class="ix-grid"><label class="ix-f"><span>Efficiency (net ÷ gross)</span><input type="number" min="0.3" max="1" step="0.01" value="${s.eff}" data-pap="eff"><em>ratio</em></label>
<label class="ix-f"><span>Circulation allowance</span><input type="number" min="0" step="1" value="${s.circ}" data-pap="circ"><em>% of net</em></label>
<label class="ix-f"><span>Building support (toilets, mechanical, janitor, stairs)</span><input type="number" min="0" step="1" value="${s.sup}" data-pap="sup"><em>% of net</em></label>
<label class="ix-f"><span>Walls and structure</span><input type="number" min="0" step="1" value="${s.walls}" data-pap="walls"><em>% of net</em></label>
<label class="ix-f"><span>Construction cost</span><input type="number" min="0" step="10" value="${s.rate}" data-pap="rate"><em>$ per gross sf (fictional)</em></label></div>
<table class="tbl pa-tbl"><tbody>
<tr><th scope="row">By efficiency</th><td>${n0(r.net)} ÷ ${s.eff} = ${n0(r.gEff)} gsf</td></tr>
<tr><th scope="row">By allowances</th><td>${n0(r.net)} × ${n2(r.factor)} = ${n0(r.gAllow)} gsf (efficiency ${n2(1 / r.factor)})</td></tr>
<tr><th scope="row">Gross area carried</th><td><b>${n0(r.gross)} gsf</b> (${n0(r.grossing)} sf of circulation, support, walls and structure; efficiency ${n2(r.effOut)})</td></tr>
<tr><th scope="row">Preliminary construction cost</th><td>${n0(r.gross)} × $${n0(s.rate)} = <b>${$(r.cost)}</b> (building only; site work, fees, furniture and contingency are separate)</td></tr>
${lot ? `<tr><th scope="row">Fits the library lot?</th><td>${r.gross <= lot.fpMax ? `Yes on one storey: ${n0(r.gross)} ≤ ${n0(lot.fpMax)} sf maximum footprint` : r.gross <= lot.gfaMax ? `Not on one storey (footprint over ${n0(lot.fpMax)} sf); two storeys needed` : `No: over the ${n0(lot.gfaMax)} sf zoning maximum`}</td></tr>` : ""}</tbody></table>
<p class="muted" style="font-size:var(--t-xs)">Conventions differ. Efficiency is net ÷ gross. Allowances are percentages added to net, so 38% of allowances is an efficiency of 1 ÷ 1.38 = 0.72, not 0.62. Some owners also count "usable" or "rentable" areas; state the convention with every number.</p>`; };

/* ---------- adjacency exercise (pure evaluator, tested) ---------- */
PA.SP = { E: "Entry and lobby", D: "Circulation desk", A: "Adult collection and reading", C: "Children's area", M: "Community meeting room", S: "Staff workroom", L: "Loading and receiving", W: "Public restrooms" };
PA.REL = [
  ["E", "D", "req", "Staff at the desk must see everyone who enters and leaves, for welcome and for security of the collection."],
  ["D", "C", "req", "The children's area needs direct supervision from staff."],
  ["S", "D", "req", "Staff move constantly between the workroom and the desk, carrying returns and holds."],
  ["L", "S", "req", "Deliveries and new books go straight to the workroom without crossing public space."],
  ["E", "M", "req", "The meeting room is used after hours, so it must open off the entry while the library is locked."],
  ["E", "W", "pref", "Restrooms near the entry serve visitors and after-hours meeting users without opening the library."],
  ["A", "D", "pref", "Readers ask staff for help, so the adult collection benefits from being near the desk."],
  ["M", "W", "pref", "Meeting users need restrooms, especially after hours."],
  ["L", "E", "avoid", "Service traffic should stay apart from the public entrance."],
  ["C", "A", "avoid", "Noise from the children's area disturbs quiet reading."],
  ["M", "A", "avoid", "Events and crowds next to the reading area disturb readers."],
  ["L", "C", "avoid", "Deliveries and vehicles near the children's area are a safety concern."]];
PA.SHORT = { E: "Entry", D: "Desk", A: "Adult", C: "Children", M: "Meeting", S: "Workroom", L: "Loading", W: "Restrooms" };
PA.ZONES = [["E", 0, "The entry belongs on the street side, where the public arrives."], ["L", 1, "Loading belongs on the rear, served from the lane, away from the public front."]];
PA.SLOTS = ["f0", "f1", "f2", "f3", "r0", "r1", "r2", "r3"]; // f = street side, r = rear
PA.ADJ_GOOD = ["M", "E", "W", "A", "C", "D", "S", "L"];
const sxy = (sl) => [sl[0] === "f" ? 0 : 1, Number(sl[1])];
const touch = (a, b) => { const [r1, c1] = sxy(a), [r2, c2] = sxy(b); return Math.abs(r1 - r2) + Math.abs(c1 - c2) === 1; };
PA.adj = (lay) => { const pos = {}; lay.forEach((k, i) => { if (k) (pos[k] = pos[k] || []).push(PA.SLOTS[i]); });
  const dup = Object.keys(pos).filter(k => pos[k].length > 1), miss = Object.keys(PA.SP).filter(k => !pos[k]);
  if (dup.length || miss.length) return { valid: false, dup, miss };
  const P = Object.fromEntries(Object.entries(pos).map(([k, v]) => [k, v[0]]));
  const rel = PA.REL.map(([a, b, t, why]) => { const near = touch(P[a], P[b]); return { a, b, t, why, near, ok: t === "avoid" ? !near : near }; });
  const zones = PA.ZONES.map(([k, row, why]) => ({ k, why, ok: sxy(P[k])[0] === row }));
  const req = rel.filter(x => x.t === "req"), av = rel.filter(x => x.t === "avoid"), pr = rel.filter(x => x.t === "pref");
  return { valid: true, rel, zones, reqMet: req.filter(x => x.ok).length, reqN: req.length, avMet: av.filter(x => x.ok).length, avN: av.length, prMet: pr.filter(x => x.ok).length, prN: pr.length,
    workable: req.every(x => x.ok) && av.every(x => x.ok) && zones.every(z => z.ok) };
};
const aState = { lay: ["E", "D", "A", "C", "M", "S", "L", "W"] };
PA.adjSvg = (lay, ev) => { const cw = 140, ch = 80, x0 = 30, y0 = 40, ctr = (sl) => { const [r, c] = sxy(sl); return [x0 + c * cw + cw / 2, y0 + (1 - r) * ch + ch / 2]; };
  const P = {}; lay.forEach((k, i) => { if (k && !P[k]) P[k] = PA.SLOTS[i]; });
  const marks = ev.valid ? ev.rel.map(x => { const [x1, y1] = ctr(P[x.a]), [x2, y2] = ctr(P[x.b]);
    if (x.near) { if (x.t === "avoid") return `<g class="pa-mk no"><circle cx="${(x1 + x2) / 2}" cy="${(y1 + y2) / 2}" r="9"/><path d="M${(x1 + x2) / 2 - 4},${(y1 + y2) / 2 - 4} l8,8 m0,-8 l-8,8"/></g>`;
      return `<g class="pa-mk ${x.t}"><circle cx="${(x1 + x2) / 2}" cy="${(y1 + y2) / 2}" r="${x.t === "req" ? 8 : 6}"/></g>`; }
    if (x.t === "avoid") return ""; const my = Math.min(y1, y2) - 26;
    return `<path d="M${x1},${y1 - 14} Q${(x1 + x2) / 2},${my} ${x2},${y2 - 14}" class="pa-miss ${x.t}"/>`; }).join("") : "";
  return `<svg viewBox="0 0 620 262" role="img" aria-label="Block plan, street side in the lower row: ${PA.SLOTS.map((sl, i) => `${sl[0] === "f" ? "front" : "rear"} ${Number(sl[1]) + 1}: ${lay[i] ? PA.SP[lay[i]] : "empty"}`).join("; ")}.${ev.valid ? ` Required relationships met ${ev.reqMet} of ${ev.reqN}; relationships to avoid kept apart ${ev.avMet} of ${ev.avN}.` : ""}"><g class="dg-text" font-size="12">
<text x="${x0}" y="${y0 - 10}" font-size="10">Rear lane (service)</text>
${PA.SLOTS.map((sl, i) => { const [r, c] = sxy(sl); return `<rect x="${x0 + c * cw + 4}" y="${y0 + (1 - r) * ch + 4}" width="${cw - 8}" height="${ch - 8}" rx="6" class="pa-blk"/><text x="${x0 + c * cw + cw / 2}" y="${y0 + (1 - r) * ch + ch / 2 + 4}" text-anchor="middle">${lay[i] ? PA.SHORT[lay[i]] : "—"}</text>`; }).join("")}
${marks}
<text x="${x0}" y="${y0 + 2 * ch + 18}" font-size="10">Street (Maple Street, public front)</text>
<g transform="translate(${x0},${y0 + 2 * ch + 40})" font-size="10"><circle cx="6" cy="-4" r="7" class="pa-mk-l req"/><text x="18" y="0">required, touching</text><circle cx="146" cy="-4" r="5" class="pa-mk-l pref"/><text x="156" y="0">preferred, touching</text><circle cx="290" cy="-4" r="7" class="pa-mk-l no"/><text x="302" y="0">keep apart, touching</text><path d="M440,-4 h28" class="pa-miss req"/><text x="474" y="0">required, missed</text></g></g></svg>`; };
PA.renderAdj = (el) => { const ev = PA.adj(aState.lay);
  const sel = (i) => `<select data-paa="${i}" aria-label="${PA.SLOTS[i][0] === "f" ? "Front" : "Rear"} position ${Number(PA.SLOTS[i][1]) + 1}">${Object.entries(PA.SP).map(([k, t]) => `<option value="${k}" ${aState.lay[i] === k ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>`;
  const item = (x) => `<li class="${x.ok ? "ok" : "no"}"><b>${x.t === "req" ? "Required" : x.t === "pref" ? "Preferred" : "Keep apart"}: ${esc(PA.SP[x.a])} and ${esc(PA.SP[x.b])}</b> — ${x.ok ? (x.t === "avoid" ? "kept apart" : "next to each other") : (x.t === "avoid" ? "touching" : "not next to each other")}. <span class="muted">${esc(x.why)}</span></li>`;
  el.innerHTML = `<div class="ix-h"><span class="eyebrow">Interactive · adjacency planning</span><h4>Arrange the library's spaces</h4><p class="muted">Eight spaces, eight equal blocks: four on the street side, four on the rear lane. Blocks touch when they share a side. The feedback explains each relationship; there is no score.</p></div>
<div class="pa-slots"><div><span class="eyebrow">Rear (lane)</span>${[4, 5, 6, 7].map(sel).join("")}</div><div><span class="eyebrow">Front (street)</span>${[0, 1, 2, 3].map(sel).join("")}</div></div>
<div class="row"><button class="btn ghost sm" data-paareset="start">Start again</button><button class="btn ghost sm" data-paareset="good">Show a layout that works</button></div>
<figure class="figure" tabindex="0" role="region" aria-label="Block plan">${PA.adjSvg(aState.lay, ev)}</figure>
${ev.valid ? `<p class="pa-route ${ev.workable ? "walk" : "steep"}"><b>${ev.workable ? "Workable." : "Not yet workable."}</b> Required ${ev.reqMet} of ${ev.reqN}; kept apart ${ev.avMet} of ${ev.avN}; preferred ${ev.prMet} of ${ev.prN}; ${ev.zones.filter(z => z.ok).length} of 2 zoning rules. ${ev.workable && ev.prMet < ev.prN ? "No arrangement of these blocks meets every preferred relationship: the required ones and the ones to keep apart leave only four workable layouts, each giving up at least two preferences. That is normal; say which ones you gave up and why." : ""}</p>
<ul class="pa-checks">${ev.zones.map(z => `<li class="${z.ok ? "ok" : "no"}"><b>Zone: ${esc(PA.SP[z.k])}</b> — ${z.ok ? "in place" : "in the wrong row"}. <span class="muted">${esc(z.why)}</span></li>`).join("")}${ev.rel.map(item).join("")}</ul>`
  : `<p class="pa-route steep">Each space must be used once. ${ev.dup.length ? "Used twice: " + ev.dup.map(k => PA.SP[k]).join(", ") + ". " : ""}${ev.miss.length ? "Missing: " + ev.miss.map(k => PA.SP[k]).join(", ") + "." : ""}</p>`}`; };

/* ---------- sun angles (pure, tested) ---------- */
PA.sun = (lat) => { const d = 23.44, r = Math.PI / 180, az = (dec) => { const c = Math.sin(dec * r) / Math.cos(lat * r); return Math.abs(c) > 1 ? null : Math.acos(c) / r; };
  return { summer: 90 - lat + d, equinox: 90 - lat, winter: 90 - lat - d, riseSummer: az(d), riseWinter: az(-d) }; };
PA.overhang = (winH, alt) => winH / Math.tan(alt * Math.PI / 180);

/* ---------- site analysis explorer ---------- */
PA.OVL = [
  ["sun", "Solar exposure", "South face gets the most winter sun; the 3-storey office east of the lot shades the eastern 30 ft of the site on winter mornings."],
  ["wind", "Prevailing winds", "Fictional site data: winter winds from the northwest, summer breezes from the southwest."],
  ["topo", "Topography", "1 ft contours; the ground rises about 7 ft from the southwest corner to the northeast."],
  ["drain", "Drainage", "Runoff flows to the southwest corner and the street catch basin at Maple and Elm."],
  ["veg", "Vegetation", "Two mature oaks at the northeast corner, with a 30 ft root protection zone around their centre."],
  ["noise", "Noise", "Maple Street (south) is a busy arterial with buses; Elm Avenue (west) is quiet; houses to the north."],
  ["views", "Views", "Best view is west across Elm Avenue to Riverside Park."],
  ["access", "Access", "Vehicle entry only from Elm Avenue (no new driveways on the arterial); bus stop and main pedestrian approach on Maple."],
  ["util", "Utilities", "Water and sanitary sewer in Maple Street; overhead power on Elm Avenue."],
  ["setback", "Setbacks", "Buildable envelope 120 × 165 ft (front 30, sides 15, rear 25 ft)."],
  ["ease", "Easements", "20 ft storm sewer easement along the rear lot line, inside the rear setback."],
  ["env", "Environmental constraints", "Phase I environmental assessment found no recognized environmental conditions; the lot is outside the mapped floodplain."]];
PA.INSIGHTS = [
  [["sun", "noise"], "The south face gets the best winter sun but faces the noisy arterial. Glaze the south for daylight with good sound insulation, and put quiet reading on the west or north."],
  [["views", "sun"], "Afternoon sun comes from the west, where the park view is. West glazing needs vertical shading or fins; overhangs alone do not stop low western sun."],
  [["access", "noise"], "Pedestrians and buses arrive on Maple, but cars enter from Elm. An entry at the corner can serve both, with parking reached from Elm."],
  [["access", "veg"], "The oaks sit near the northeast corner; keep the Elm Avenue driveway and parking to the west and north-west so construction stays out of the root zone."],
  [["drain", "access"], "The low corner is where people arrive. Grade the entry plaza to drain away from the door, and keep a catch basin out of the walking path."],
  [["drain", "topo"], "With the low point at the southwest, place the stormwater feature (for example a bioretention area) there, outside the easement unless its terms allow it."],
  [["ease", "setback"], "The easement lies inside the rear setback, so it costs no building area, but it limits rear parking, trees and grading there."],
  [["wind", "access"], "Winter winds from the northwest hit the rear parking and any north-west entrance; a vestibule and planting help, or orient the main entrance away from the northwest."],
  [["util", "access"], "Water and sewer are in Maple, so service connections run from the south. Keep the building's service room near the south or plan the run across the site."],
  [["sun", "veg"], "Deciduous oaks shade in summer and let sun through in winter; they help the east and north-east of the building but must be protected during construction."],
  [["env"], "No recognized environmental conditions were found, which lowers risk and cost compared with a brownfield site. A Phase I is not a guarantee: unexpected conditions can still appear during excavation."]];
const xState = new Set(["setback", "access"]);
PA.siteSvg = (on) => { const sc = 1.3, x0 = 60, y0 = 36, W = 150 * sc, D = 220 * sc, X = (x) => x0 + x * sc, Y = (y) => y0 + D - y * sc, has = (k) => on.has(k);
  const T = PA.TERRAIN; const cont = []; if (has("topo") && T) for (let c = 99; c <= 104; c++) { const k = c - T.z0; const y1 = k / T.gy, y2 = (k - T.gx * 150) / T.gy; const p1 = y1 <= 220 ? [0, y1] : [(k - T.gy * 220) / T.gx, 220], p2 = y2 >= 0 ? [150, y2] : [k / T.gx, 0]; cont.push(`<line x1="${X(p1[0])}" y1="${Y(p1[1])}" x2="${X(p2[0])}" y2="${Y(p2[1])}" class="pa-c"/>`); }
  return `<svg viewBox="0 0 420 400" class="pa-fit" role="img" aria-label="Site analysis plan of the library lot, overlays shown: ${[...on].map(k => (PA.OVL.find(o => o[0] === k) || [])[1]).filter(Boolean).join(", ") || "none"}."><g class="dg-text" font-size="11">${SCHEM}
<rect x="${X(0)}" y="${Y(220)}" width="${W}" height="${D}" class="dg-soft"/>
<rect x="${X(-40)}" y="${Y(-8)}" width="${W + 80 * sc}" height="${26 * sc}" class="pa-road"/><text x="${X(75)}" y="${Y(-24)}" text-anchor="middle">Maple Street (arterial)</text>
<rect x="${X(-40)}" y="${Y(220)}" width="${26 * sc}" height="${D + 8 * sc}" class="pa-road"/><text x="${X(-27)}" y="${Y(110)}" text-anchor="middle" transform="rotate(-90 ${X(-27)} ${Y(110)})">Elm Avenue</text>
${cont.join("")}
${has("setback") ? `<rect x="${X(15)}" y="${Y(195)}" width="${120 * sc}" height="${165 * sc}" class="pa-env"/><text x="${X(75)}" y="${Y(190)}" text-anchor="middle" font-size="10">buildable envelope</text>` : ""}
${has("ease") ? `<rect x="${X(0)}" y="${Y(220)}" width="${W}" height="${20 * sc}" class="dg-hatch"/><text x="${X(75)}" y="${Y(207)}" text-anchor="middle" font-size="10" class="pa-lbl">storm sewer easement 20 ft</text>` : ""}
${has("veg") ? `<circle cx="${X(135)}" cy="${Y(200)}" r="${30 * sc}" class="pa-root"/><circle cx="${X(130)}" cy="${Y(206)}" r="9" class="pa-tree"/><circle cx="${X(141)}" cy="${Y(194)}" r="8" class="pa-tree"/><text x="${X(120)}" y="${Y(160)}" text-anchor="middle" font-size="10" class="pa-lbl">oaks, root zone</text>` : ""}
${has("drain") ? `<path d="M${X(110)},${Y(160)} L${X(40)},${Y(30)}" class="dg-leader" marker-end="url(#paF2)"/><path d="M${X(140)},${Y(80)} L${X(20)},${Y(8)}" class="dg-leader" marker-end="url(#paF2)"/><circle cx="${X(-4)}" cy="${Y(-4)}" r="5" class="pa-cb"/><text x="${X(4)}" y="${Y(10)}" font-size="10" class="pa-lbl">low point 98.0</text>` : ""}
${has("sun") ? `<path d="M${X(-10)},${Y(-40)} Q${X(75)},${Y(-75)} ${X(160)},${Y(-40)}" class="pa-sunarc"/><text x="${X(160)}" y="${Y(-50)}" font-size="10">winter sun (south)</text><rect x="${X(120)}" y="${Y(220)}" width="${30 * sc}" height="${D}" class="pa-shade"/><text x="${X(135)}" y="${Y(100)}" text-anchor="middle" font-size="9" transform="rotate(-90 ${X(135)} ${Y(100)})">morning shade (winter)</text>` : ""}
${has("wind") ? `<path d="M${X(-20)},${Y(232)} l40,30" class="pa-wind" marker-end="url(#paF2)"/><text x="${X(-20) + 44}" y="${Y(232) + 40}" font-size="10" class="pa-lbl">winter wind NW</text><path d="M${X(-30)},${Y(-30)} l34,-26" class="pa-wind" marker-end="url(#paF2)"/><text x="${X(-38)}" y="${Y(-40)}" font-size="10">summer SW</text>` : ""}
${has("noise") ? `<path d="M${X(10)},${Y(-2)} q10,-8 20,0 q10,8 20,0 q10,-8 20,0 q10,8 20,0 q10,-8 20,0 q10,8 20,0 q10,-8 20,0 q10,8 20,0 q10,-8 20,0" class="pa-noise"/><text x="${X(150)}" y="${Y(12)}" text-anchor="end" font-size="10" class="pa-lbl">traffic noise</text>` : ""}
${has("views") ? `<path d="M${X(20)},${Y(120)} l-42,-16 M${X(20)},${Y(120)} l-42,16" class="pa-view"/><text x="${X(22)}" y="${Y(128)}" font-size="10" class="pa-lbl">park views west</text>` : ""}
${has("access") ? `<path d="M${X(-30)},${Y(170)} H${X(10)}" class="pa-car" marker-end="url(#paF2)"/><text x="${X(12)}" y="${Y(174)}" font-size="10" class="pa-lbl">driveway (Elm)</text><path d="M${X(20)},${Y(-30)} L${X(20)},${Y(8)}" class="pa-ped" marker-end="url(#paF2)"/><rect x="${X(60)}" y="${Y(-14)}" width="22" height="10" class="pa-bus"/><text x="${X(85)}" y="${Y(-12)}" font-size="9">bus stop</text>` : ""}
${has("util") ? `<line x1="${X(-40)}" y1="${Y(-16)}" x2="${X(190)}" y2="${Y(-16)}" class="pa-util"/><text x="${X(160)}" y="${Y(-20)}" font-size="9">water, sewer</text><line x1="${X(-36)}" y1="${Y(230)}" x2="${X(-36)}" y2="${Y(-30)}" class="pa-pow"/><text x="${X(-36) + 4}" y="${Y(225)}" font-size="9" class="pa-lbl">power</text>` : ""}
${has("env") ? `<text x="${X(75)}" y="${Y(110)}" text-anchor="middle" font-size="10" class="pa-lbl">no recognized environmental conditions</text><text x="${X(75)}" y="${Y(98)}" text-anchor="middle" font-size="10" class="pa-lbl">outside floodplain</text>` : ""}
<defs><marker id="paF2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="currentColor"/></marker></defs>
${north(X(150) + 40, Y(220) + 4)}
<g transform="translate(${X(150) + 10},${Y(0) - 6})"><line x1="0" y1="0" x2="${50 * sc}" y2="0" class="dg-line"/><text x="0" y="12" font-size="9">50 ft</text></g></g></svg>`; };
PA.renderSite = (el) => { const on = xState;
  const ins = PA.INSIGHTS.filter(([ks]) => ks.every(k => on.has(k)));
  el.innerHTML = `<div class="ix-h"><span class="eyebrow">Interactive · site analysis</span><h4>Site analysis explorer</h4><p class="muted">Turn overlays on and off. When two conditions pull in different directions, the explorer explains how that shapes the design. Fictional site and data.</p></div>
<div class="pa-ovl">${PA.OVL.map(([k, t]) => `<label><input type="checkbox" data-pax2="${k}" ${on.has(k) ? "checked" : ""}> ${t}</label>`).join("")}</div>
<figure class="figure" tabindex="0" role="region" aria-label="Site analysis plan">${PA.siteSvg(on)}</figure>
<div class="grid g2" style="gap:var(--s3)"><div><h5>What the overlays show</h5><ul>${PA.OVL.filter(([k]) => on.has(k)).map(([, t, d]) => `<li><b>${t}:</b> ${d}</li>`).join("") || "<li>Choose overlays above.</li>"}</ul></div>
<div><h5>How they interact</h5><ul class="pa-ins">${ins.map(([, d]) => `<li>${d}</li>`).join("") || "<li class=\"muted\">Turn on two related overlays (for example sun and noise) to see how they affect each other.</li>"}</ul></div></div>`; };

/* ---------- site comparison (tested arithmetic; no ranking) ---------- */
PA.SITES = [
  { id: "maple", n: "Maple Street lot", area: 33000, land: 0, bld: 11528 * 450, site: 420000, other: 0, otherT: "",
    f: { env: "No recognized environmental conditions; outside floodplain; two oaks to protect.", access: "Bus stop on Maple; quiet side street for cars; walkable from two schools.", capacity: "FAR 0.75 allows 24,750 sf; one storey fits.", infra: "Water and sewer at the street.", build: "Simple new construction on a gentle slope.", reg: "Library is a permitted use in C-2.", prog: "Fits on one storey with surface parking and room to expand.", sched: "Permit-ready after site plan approval." } },
  { id: "river", n: "Riverside parcel", area: 52000, land: 350000, bld: 11528 * 450, site: 780000, other: 0, otherT: "",
    f: { env: "One third of the parcel is in the 100-year floodplain; the building must sit on fill above the base flood elevation.", access: "Scenic, but 0.8 mi from the nearest bus route; most visitors would drive.", capacity: "Plenty of land outside the floodplain for the building, parking and expansion.", infra: "Sewer and water must be extended 400 ft.", build: "Fill, flood-resistant design and a longer utility run.", reg: "Needs a floodplain development permit and conservation authority review.", prog: "Room for a larger future library and outdoor programs.", sched: "Several months longer for floodplain approvals." } },
  { id: "down", n: "Downtown infill (former bank)", area: 18000, land: 900000, bld: 12000 * 390, site: 90000, other: 150000, otherT: "hazardous materials abatement allowance",
    f: { env: "Existing building with asbestos-containing materials to abate.", access: "Best transit and walking access; no on-site parking (downtown district exempts it).", capacity: "The 12,000 sf two-storey building holds the 11,528 gsf program; no room to expand.", infra: "All utilities in place.", build: "Adaptive reuse: new elevator, accessibility upgrades and systems replacement in an existing structure.", reg: "Listed on the municipal heritage register: exterior changes need heritage review.", prog: "Two floors split staff and supervision; tight for the children's area.", sched: "Unknowns in the existing building add schedule risk." } }];
PA.siteCost = (s) => s.land + s.bld + s.site + s.other;
PA.CRIT = [["env", "Environmental conditions"], ["access", "Accessibility and transit"], ["capacity", "Development capacity"], ["infra", "Infrastructure"], ["build", "Construction implications"], ["reg", "Regulatory constraints"], ["prog", "Program compatibility"], ["sched", "Schedule"]];
PA.PRIO = { cost: ["Lowest preliminary cost", (S) => S.reduce((a, b) => PA.siteCost(a) <= PA.siteCost(b) ? a : b).n], transit: ["Best walking and transit access", () => "Downtown infill (former bank)"], grow: ["Room to expand", () => "Riverside parcel"], risk: ["Fewest environmental and approval risks", () => "Maple Street lot"], reuse: ["Reuse an existing building", () => "Downtown infill (former bank)"] };
const cState = new Set(["cost", "transit"]);
PA.renderCmp = (el) => { const S = PA.SITES;
  const picks = [...cState].map(k => [k, PA.PRIO[k][0], PA.PRIO[k][1](S)]); const leaders = new Set(picks.map(p => p[2]));
  el.innerHTML = `<div class="ix-h"><span class="eyebrow">Interactive · site selection</span><h4>Compare three candidate sites</h4><p class="muted">Three fictional sites for the same 11,528 gsf library. Choose what matters most to the client; the tool shows which site each priority favours and where priorities conflict. It does not pick a winner.</p></div>
<div class="pa-ovl">${Object.entries(PA.PRIO).map(([k, [t]]) => `<label><input type="checkbox" data-pacmp="${k}" ${cState.has(k) ? "checked" : ""}> ${t}</label>`).join("")}</div>
<div class="scroll" tabindex="0" role="region" aria-label="Site comparison"><table class="tbl pa-tbl pa-cmp"><thead><tr><th scope="col">Criterion</th>${S.map(s => `<th scope="col">${s.n}</th>`).join("")}</tr></thead><tbody>
<tr><th scope="row">Lot area</th>${S.map(s => `<td>${n0(s.area)} sf</td>`).join("")}</tr>
${PA.CRIT.map(([k, t]) => `<tr><th scope="row">${t}</th>${S.map(s => `<td>${esc(s.f[k])}</td>`).join("")}</tr>`).join("")}
<tr><th scope="row">Land</th>${S.map(s => `<td>${$(s.land)}</td>`).join("")}</tr>
<tr><th scope="row">Building</th>${S.map(s => `<td>${$(s.bld)}${s.id === "down" ? " (12,000 sf reuse at $390)" : " (11,528 sf at $450)"}</td>`).join("")}</tr>
<tr><th scope="row">Site development</th>${S.map(s => `<td>${$(s.site)}</td>`).join("")}</tr>
<tr><th scope="row">Other</th>${S.map(s => `<td>${s.other ? $(s.other) + " " + s.otherT : "—"}</td>`).join("")}</tr>
<tr><th scope="row">Preliminary total</th>${S.map(s => `<td><b>${$(PA.siteCost(s))}</b></td>`).join("")}</tr></tbody></table></div>
<h5>What your priorities point to</h5><ul>${picks.map(([, t, s]) => `<li><b>${t}:</b> ${s}</li>`).join("") || "<li>Choose at least one priority.</li>"}</ul>
<p class="pa-route ${leaders.size > 1 ? "ramp" : "walk"}">${leaders.size > 1 ? "Your priorities favour different sites. That is the real decision: the client must decide which priority to give up, and the report should say what each choice costs." : picks.length ? "Your priorities point to one site, but check what it gives up on the other rows before recommending it." : ""}</p>
<p class="muted" style="font-size:var(--t-xs)">Costs are fictional, order-of-magnitude teaching figures for comparison only; a real study would use a cost consultant's estimate with soft costs and contingency.</p>`; };

/* ---------- events ---------- */
document.addEventListener("change", (e) => { const t = e.target; if (!t.dataset) return; const host = t.closest("[data-pax]");
  if (t.dataset.pap) { const k = t.dataset.pap;
    if (k === "method") pState.method = t.value;
    else if (/^[qa]\d$/.test(k)) { const i = Number(k[1]); pState.rows[i][k[0] === "q" ? 1 : 2] = Math.max(0, Number(t.value) || 0); }
    else if (["eff", "circ", "sup", "walls", "rate"].includes(k)) pState[k] = Math.max(0, Number(t.value) || 0);
    else return; PA.renderProg(host); refocus(host, "data-pap", k === "method" ? "method" : k); }
  else if (t.dataset.paa != null && t.dataset.paa !== "") { aState.lay[Number(t.dataset.paa)] = t.value; PA.renderAdj(host); refocus(host, "data-paa", t.dataset.paa); }
  else if (t.dataset.pax2) { if (t.checked) xState.add(t.dataset.pax2); else xState.delete(t.dataset.pax2); PA.renderSite(host); refocus(host, "data-pax2", t.dataset.pax2); }
  else if (t.dataset.pacmp) { if (t.checked) cState.add(t.dataset.pacmp); else cState.delete(t.dataset.pacmp); PA.renderCmp(host); refocus(host, "data-pacmp", t.dataset.pacmp); } });
document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-paareset],[data-papreset]"); if (!b) return; const host = b.closest("[data-pax]");
  if (b.dataset.paareset) { aState.lay = b.dataset.paareset === "good" ? PA.ADJ_GOOD.slice() : ["E", "D", "A", "C", "M", "S", "L", "W"]; PA.renderAdj(host); } });
const prevAfter = ARE.AFTER; ARE.AFTER = (h) => { if (prevAfter) prevAfter(h);
  [["prog", PA.renderProg], ["adj", PA.renderAdj], ["site", PA.renderSite], ["cmp", PA.renderCmp]].forEach(([k, f]) => document.querySelectorAll(`[data-pax="${k}"]`).forEach(f)); };

/* ---------- static diagrams ---------- */
const sun = PA.sun(42);
const sunSvg = (() => { const cx = 320, cy = 200, R = 150, r = Math.PI / 180;
  const arc = (alt, azr, label) => { const pts = []; for (let A = azr; A <= 360 - azr + 0.01; A += (360 - 2 * azr) / 24) { const t = (A - azr) / (360 - 2 * azr), h = Math.sin(t * Math.PI) * alt, rad = R * (1 - h / 90); pts.push([cx + rad * Math.sin(A * r), cy - rad * Math.cos(A * r)]); }
    return `<path d="M${pts.map(p => p.map(v => v.toFixed(1)).join(",")).join(" L")}" class="pa-sunarc"/><text x="${cx}" y="${(cy + R * (1 - alt / 90) + 14).toFixed(1)}" text-anchor="middle" font-size="10" class="pa-lbl">${label} noon ${n1(alt)}°</text>`; };
  return `<svg viewBox="0 0 640 384" role="img" aria-label="Simplified sun-path plan for latitude 42 degrees north. Noon sun altitude: about ${n1(sun.summer)} degrees at the June solstice, ${n1(sun.equinox)} at the equinoxes and ${n1(sun.winter)} in December. In June the sun rises about ${n0(sun.riseSummer)} degrees east of north; in December about ${n0(sun.riseWinter)} degrees, south of east."><g class="dg-text" font-size="11">
${[0, 30, 60].map(a => `<circle cx="${cx}" cy="${cy}" r="${R * (1 - a / 90)}" class="pa-c" fill="none"/><text x="${cx + 3}" y="${cy - R * (1 - a / 90) - 2}" font-size="9">${a}°</text>`).join("")}
<line x1="${cx - R - 10}" y1="${cy}" x2="${cx + R + 10}" y2="${cy}" class="pa-c"/><line x1="${cx}" y1="${cy - R - 10}" x2="${cx}" y2="${cy + R + 10}" class="pa-c"/>
<text x="${cx}" y="${cy - R - 14}" text-anchor="middle" font-weight="700">N</text><text x="${cx}" y="${cy + R + 22}" text-anchor="middle" font-weight="700">S</text><text x="${cx + R + 14}" y="${cy + 4}">E</text><text x="${cx - R - 24}" y="${cy + 4}">W</text>
${arc(sun.summer, sun.riseSummer, "June")}${arc(sun.equinox, 90, "March / Sept")}${arc(sun.winter, sun.riseWinter, "December")}
<text x="20" y="40" font-size="11">Latitude 42° N (simplified)</text><text x="20" y="58" font-size="10">Rings: sun altitude</text><text x="20" y="74" font-size="10">Arcs: sun's path, rising east, setting west</text>
<text x="20" y="330" font-size="10">June sunrise ${n0(sun.riseSummer)}° from north (northeast)</text><text x="20" y="346" font-size="10">December sunrise ${n0(sun.riseWinter)}° from north (southeast)</text>
<text x="620" y="346" text-anchor="end" font-size="9">Use a published sun chart for design</text></g></svg>`; })();
const shadeSvg = (() => { const winH = 6, oh = PA.overhang(winH, sun.summer), s = 22, x0 = 300, top = 150, r = Math.PI / 180;
  const ray = (alt, cls, lab) => { const xt = x0 - oh * s, c = Math.cos(alt * r), sn = Math.sin(alt * r), t = winH * s / sn, L = 200;
    return `<line x1="${xt - L * c}" y1="${top - L * sn}" x2="${xt + t * c}" y2="${top + t * sn}" class="${cls}"/><text x="${xt - L * c * 0.5 - 6}" y="${top - L * sn * 0.5}" text-anchor="end" font-size="11" class="pa-lbl">${lab}</text>`; };
  return `<svg viewBox="0 0 640 320" role="img" aria-label="Section through a south window 6 feet high under an overhang ${n2(oh)} feet deep. The June noon sun at ${n1(sun.summer)} degrees is blocked from the whole window; the December noon sun at ${n1(sun.winter)} degrees passes under the overhang and reaches deep into the room."><g class="dg-text" font-size="11">${SCHEM}
<rect x="${x0}" y="${top - 20}" width="14" height="${winH * s + 60}" class="dg-soft" stroke="currentColor" stroke-width="1"/>
<rect x="${x0}" y="${top}" width="14" height="${winH * s}" class="pa-glass"/>
<rect x="${x0 - oh * s}" y="${top - 8}" width="${oh * s + 14}" height="8" fill="currentColor"/>
${ray(sun.summer, "pa-ray-s", `June noon ${n1(sun.summer)}°`)}${ray(sun.winter, "pa-ray-w", `December noon ${n1(sun.winter)}°`)}
<line x1="${x0 + 14}" y1="${top + winH * s}" x2="620" y2="${top + winH * s}" class="dg-line"/>
<text x="${x0 + 24}" y="${top + 4}" font-size="10">overhang ${n2(oh)} ft</text><text x="${x0 + 24}" y="${top + winH * s / 2}" font-size="10">window 6 ft high</text>
<text x="${x0 + 24}" y="${top + winH * s + 18}" font-size="10">room (inside)</text><text x="60" y="${top + winH * s + 18}" font-size="10">south (outside)</text></g></svg>`; })();
const bubbleSvg = `<svg viewBox="0 0 640 300" role="img" aria-label="Bubble diagram of the library: entry at the centre front, linked by required relationships to the circulation desk and the meeting room; the desk linked to the children's area and the staff workroom; the workroom linked to loading at the rear; the adult collection kept apart from the meeting room and the children's area; public zone at the front, staff and service zone at the rear."><g class="dg-text" font-size="11">
<rect x="20" y="20" width="600" height="120" rx="10" class="pa-zone-p"/><text x="30" y="38" font-size="10">public zone</text><rect x="20" y="150" width="600" height="130" rx="10" class="pa-zone-s"/><text x="30" y="272" font-size="10">staff and service zone</text>
${[["E", 320, 90, 46], ["M", 150, 80, 44], ["W", 224, 48, 32], ["A", 500, 80, 54], ["D", 320, 190, 36], ["C", 180, 200, 44], ["S", 450, 200, 38], ["L", 560, 245, 26]].map(([k, x, y, rr]) => `<circle cx="${x}" cy="${y}" r="${rr}" class="pa-bub"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="10">${PA.SHORT[k]}</text>`).join("")}
<line x1="320" y1="136" x2="320" y2="154" class="pa-rel req ok"/><line x1="274" y1="90" x2="194" y2="82" class="pa-rel req ok"/><line x1="290" y1="200" x2="224" y2="202" class="pa-rel req ok"/><line x1="356" y1="194" x2="412" y2="198" class="pa-rel req ok"/><line x1="480" y1="222" x2="540" y2="236" class="pa-rel req ok"/>
<line x1="276" y1="74" x2="255" y2="58" class="pa-rel pref ok"/><line x1="458" y1="118" x2="350" y2="168" class="pa-rel pref ok"/>
<path d="M150,36 Q320,4 500,26" fill="none" class="pa-rel avoid no"/></g></svg>`;
const ntgSvg = `<svg viewBox="0 0 640 170" role="img" aria-label="Net to gross: 8,300 net square feet of program plus 3,228 square feet of circulation, building support, walls and structure gives 11,528 gross square feet, an efficiency of 0.72."><g class="dg-text" font-size="11">
<rect x="30" y="50" width="${580 * 8300 / 11528}" height="50" class="dg-accent" opacity=".8"/><rect x="${30 + 580 * 8300 / 11528}" y="50" width="${580 * 3228 / 11528}" height="50" class="dg-hatch" stroke="currentColor" stroke-width=".8"/>
<text x="${30 + 290 * 8300 / 11528}" y="80" text-anchor="middle" class="dg-ontint">net 8,300 sf (72%)</text><text x="${30 + 580 * 8300 / 11528 + 290 * 3228 / 11528}" y="122" text-anchor="middle" font-size="10">grossing 3,228 sf (28%)</text>
<line x1="30" y1="140" x2="610" y2="140" class="dg-line"/><text x="320" y="158" text-anchor="middle">gross 11,528 sf · efficiency = net ÷ gross = 0.72</text>
<text x="30" y="36" font-weight="700">Net to gross for the library</text></g></svg>`;

/* ---------- lessons ---------- */
const pg = L("pa-program");
if (pg) { pg.body += `
<h3 id="pap-ntg">Net, gross and efficiency</h3>
<p><b>Net assignable area</b> is the floor area of the program's rooms: what the owner asked for. <b>Gross area</b> is the whole building measured to the outside of the exterior walls, including corridors, stairs, toilets, mechanical rooms, walls and structure. <b>Efficiency</b> is net ÷ gross. Libraries and offices often run around 0.70 to 0.80; buildings with many small rooms or heavy services run lower. Cost estimates are priced on gross area, so the grossing assumption drives the budget as much as the program does.</p>
<figure class="figure lfig" id="pap-ntg-fig">${ntgSvg}<figcaption>Net to gross for the library program.</figcaption></figure>
<div class="pax ix" data-pax="prog"></div>
${WX({ title: "From program to budget for the library", problem: "The city's program lists 8,300 net sf. What gross area and construction cost should the feasibility study carry?", given: "Adult 4,200; children 1,800; meeting 1,400; staff 900 net sf. Target efficiency 0.72. Construction $450 per gross sf (fictional).", required: "Gross area, grossing, cost, and the gross area if the same allowances are added to net instead.", assume: "Efficiency applies to the whole building; one storey; building cost only.", method: "Gross = net ÷ efficiency; cost = gross × unit cost.",
  steps: ["Net = 4,200 + 1,800 + 1,400 + 900 = <b>8,300 sf</b>", "Gross = 8,300 ÷ 0.72 = 11,527.8, carried as <b>11,528 gsf</b>", "Grossing = 11,528 − 8,300 = 3,228 sf (28% of gross, 39% of net)", "Cost = 11,528 × $450 = <b>$5,187,600</b>", "If 28% were wrongly added to net: 8,300 × 1.28 = 10,624 gsf, 904 sf short, about $407,000 under budget"],
  result: "11,528 gsf and about $5.19 million for the building.", interpret: "A 28% grossing share of gross is a 39% addition to net. Mixing the two conventions underestimates the building by about 8%.",
  errors: "Multiplying net by the efficiency; adding the grossing percentage of gross to net; pricing on net area.",
  practice: "State the convention and the efficiency with the area, and check the efficiency against comparable buildings of the same type." })}
<h3 id="pap-adj">Adjacencies: from matrix to bubbles to blocks</h3>
<p>Programming records which spaces must be near each other, which should be, and which should be kept apart, with a reason for each. An adjacency matrix lists every pair; a bubble diagram shows the strong links and the zones (public, staff, service); a block plan tests whether the links fit on a real site with a front and a back. Security and circulation drive many of the links: who must supervise whom, which spaces open after hours, how service reaches the building without crossing public paths.</p>
<figure class="figure lfig" id="pap-bub">${bubbleSvg}<figcaption>Bubble diagram: solid lines are required or preferred links, the dashed line a relationship to keep apart.</figcaption></figure>
<div class="pax ix" data-pax="adj"></div>`;
  pg.mistakes = (pg.mistakes || []).concat(["Multiplying net by the efficiency instead of dividing.", "Treating an adjacency diagram as a floor plan: it shows relationships, not sizes or shapes.", "Expecting a layout to satisfy every preference; required links and separations come first."]);
  pg.minutes = Math.max(pg.minutes || 0, 50); }
const st = L("pa-site");
if (st) { st.body += `
<h3 id="pas-sun">Sun, shade and wind</h3>
<p>In the northern hemisphere the sun is due south at solar noon. Its noon altitude is 90° − latitude + 23.44° at the June solstice, 90° − latitude at the equinoxes, and 90° − latitude − 23.44° in December. At 42° N that is about ${n1(sun.summer)}°, ${n1(sun.equinox)}° and ${n1(sun.winter)}°. In summer the sun rises north of east and sets north of west, so east and west walls get low, hard-to-shade sun; in winter it rises and sets south of east and west and stays low in the south.</p>
<figure class="figure lfig" id="pas-sunpath">${sunSvg}<figcaption>Simplified sun-path plan at 42° N.</figcaption></figure>
<figure class="figure lfig" id="pas-shade">${shadeSvg}<figcaption>A south overhang sized to block June noon sun admits December sun.</figcaption></figure>
${WX({ title: "Sizing a south overhang", problem: "How deep should a horizontal overhang at the head of a 6 ft high south window be to shade the whole window at noon in June?", given: "Latitude 42° N; overhang at the window head; window 6 ft high.", required: "Overhang depth, and how much of the window it shades at December noon.", assume: "Window faces due south; noon sun; infinitely long overhang (no side gaps).", method: "Depth = window height ÷ tan(sun altitude).",
  steps: [`June noon altitude = 90 − 42 + 23.44 = <b>${n2(sun.summer)}°</b>`, `Depth = 6 ÷ tan ${n2(sun.summer)}° = 6 ÷ ${n2(Math.tan(sun.summer * Math.PI / 180))} = <b>${n2(PA.overhang(6, sun.summer))} ft</b>`, `December noon altitude = 90 − 42 − 23.44 = ${n2(sun.winter)}°`, `Shaded height in December = ${n2(PA.overhang(6, sun.summer))} × tan ${n2(sun.winter)}° = <b>${n2(PA.overhang(6, sun.summer) * Math.tan(sun.winter * Math.PI / 180))} ft</b>, so about 5 ft of the window still receives sun`],
  result: `About ${n1(PA.overhang(6, sun.summer))} ft deep; it lets most December sun in.`, interpret: "South overhangs work because summer and winter sun angles differ a lot. On east and west walls the sun is low in every season, so vertical fins or planting work better.",
  errors: "Using the latitude as the sun's altitude; using tangent the wrong way round; assuming the overhang shades all day (it does not: morning and afternoon sun comes in at an angle).",
  practice: "Check overhangs with a sun-path tool for the real site and the hours that matter, not only noon." })}
<p><b>Wind.</b> Local wind data (a wind rose from the nearest weather station) shows where winter winds and summer breezes come from. Shelter entrances and outdoor spaces from winter winds with landforms, planting or the building itself; open the building to summer breezes for natural ventilation. Wind also drives snow drifting and the spread of noise and odours.</p>
<h3 id="pas-explore">Putting the site analysis together</h3>
<p>Each condition is easy to read on its own. The design decisions come from how they combine: the sunniest face may be the noisiest, the best view may bring the hardest sun, the low corner where water collects may be where people arrive.</p>
<div class="pax ix" data-pax="site"></div>`;
  st.mistakes = (st.mistakes || []).concat(["Treating the sun's noon altitude as the angle all day.", "Assuming overhangs work on east and west walls.", "Reading each site condition alone instead of how they combine."]); }
const bd = L("pa-budget");
if (bd) { bd.body += `
<h3 id="pab-select">Choosing between sites</h3>
<p>Site selection compares candidates on the same criteria: environment, access, capacity, infrastructure, construction, regulation, program fit, schedule and cost. Each site wins on something. The architect's job is to make the trade-offs visible, with the cost of each, so the owner can decide. A single score hides the decision; a cheap site with poor transit access, or an attractive site that needs floodplain approvals, is a different project, not just a different number.</p>
<div class="pax ix" data-pax="cmp"></div>
${WX({ title: "Comparing preliminary site costs", problem: "The city wants the preliminary total for each candidate site for the 11,528 gsf library.", given: "Maple: land $0 (city-owned), building 11,528 × $450, site work $420,000. Riverside: land $350,000, same building, site work $780,000 (fill above the flood elevation, 400 ft utility extension). Downtown: land $900,000, reuse of a 12,000 sf building at $390/sf, site work $90,000, abatement allowance $150,000.", required: "Preliminary total for each site.", assume: "Fictional order-of-magnitude figures; no soft costs or contingency; same program at each site.", method: "Land + building + site work + other.",
  steps: ["Building (new) = 11,528 × $450 = $5,187,600", "Maple = 0 + 5,187,600 + 420,000 = <b>$5,607,600</b>", "Riverside = 350,000 + 5,187,600 + 780,000 = <b>$6,317,600</b>", "Downtown = 900,000 + (12,000 × 390 = 4,680,000) + 90,000 + 150,000 = <b>$5,820,000</b>"],
  result: "Maple $5.61 M; downtown $5.82 M; riverside $6.32 M.", interpret: "Maple is cheapest, but downtown is only about 4% more and gives the best transit access and reuses a heritage building, with more risk from existing conditions. Riverside costs most but leaves room to grow. The cost difference is one input to the decision, not the decision.",
  errors: "Comparing building costs only and leaving out land, site work and abatement; comparing a reuse at $/sf of the existing building with new construction at $/sf of program without saying so.",
  practice: "Present costs with the same exclusions for every site, and get a cost consultant's estimate before the owner commits." })}`;
  bd.minutes = Math.max(bd.minutes || 0, 40); }
})();
