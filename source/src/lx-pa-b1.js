/* ============================================================
   PA curriculum batch 1 (Claude, 2026-12-10): development capacity, zoning vs building code,
   contours, slope, drainage and preliminary grading.
   Coordinated fictional site: the Maple Street Branch Library lot used by case-library
   (150 ft frontage × 220 ft deep, C-2 district, FAR 0.75, coverage 40%, setbacks F30/S15/R25,
   35 ft / 2 stories, 1 space per 300 sf). The zoning district and its rules are fictional.
   Accessibility figures: 2010 ADA Standards 403.3 (walking surface 1:20), 405.2 (ramp 1:12),
   405.3 (cross slope 1:48), 405.6 (30 in rise per run), 405.8 (handrails above 6 in rise),
   checked against the U.S. Access Board guide to Chapter 4, 2026-12-10.
   Grading figures: IBC 1804.4 (5% fall for 10 ft; swales and impervious surfaces 2%), checked
   against adopted text quoted by a county building department, 2026-12-10.
   ============================================================ */
(function () {
const L = (id) => (ARE.LESSONS || []).find(l => l.id === id);
const PA = ARE.PA = ARE.PA || {};
const n0 = (v) => Math.round(v).toLocaleString("en-US");
const n2 = (v) => (Math.round(v * 100) / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const WX = (o) => `<div class="wx"><div class="wx-h"><span class="eyebrow">Worked example</span><b>${o.title}</b></div>
<dl class="wx-g"><dt>Problem</dt><dd>${o.problem}</dd><dt>Given</dt><dd>${o.given}</dd><dt>Required</dt><dd>${o.required}</dd><dt>Assumptions</dt><dd>${o.assume}</dd><dt>Method</dt><dd>${o.method}</dd></dl>
<ol class="wx-steps">${o.steps.map(s => `<li>${s}</li>`).join("")}</ol>
<dl class="wx-g"><dt>Result</dt><dd>${o.result}</dd><dt>What it means</dt><dd>${o.interpret}</dd><dt>Common errors</dt><dd>${o.errors}</dd><dt>In practice</dt><dd>${o.practice}</dd></dl></div>`;
const SCHEM = `<text class="pa-schem" x="8" y="14">Schematic study: not a construction document</text>`;
const north = (x, y) => `<g transform="translate(${x},${y})" aria-hidden="true"><circle r="13" class="pa-na"/><path d="M0,-11 L5,6 L0,2 L-5,6 z" fill="currentColor"/><text y="-16" text-anchor="middle" font-size="10" font-weight="700">N</text></g>`;

/* ---------- development capacity (pure, tested) ---------- */
PA.ZDEF = { w: 150, d: 220, front: 30, side: 15, rear: 25, cov: 40, far: 0.75, hft: 35, stories: 2, ftf: 15, park: 300, psf: 350, gfa: 11528, pst: 1 };
PA.zone = (s) => {
  const lot = s.w * s.d, envW = Math.max(0, s.w - 2 * s.side), envD = Math.max(0, s.d - s.front - s.rear), env = envW * envD;
  const covMax = s.cov / 100 * lot, fpMax = Math.min(env, covMax);
  const byH = s.ftf > 0 ? Math.floor(s.hft / s.ftf + 1e-9) : 0, floors = s.stories > 0 ? Math.min(s.stories, byH) : byH;
  const farMax = s.far * lot, bulkMax = floors * fpMax, gfaMax = Math.min(farMax, bulkMax);
  const gov = gfaMax <= 0 ? "nothing can be built" : farMax <= bulkMax ? "floor area ratio" : (env <= covMax ? "setbacks × stories" : "lot coverage × stories");
  const spaces = (G) => s.park > 0 ? Math.ceil(G / s.park - 1e-9) : 0;
  const fits = (G, fl) => fl > 0 && lot - G / fl >= spaces(G) * s.psf;
  let lo = 0, hi = Math.floor(gfaMax);
  if (floors > 0 && fits(hi, floors)) lo = hi; else { while (lo < hi) { const m = Math.ceil((lo + hi) / 2); if (fits(m, floors)) lo = m; else hi = m - 1; } }
  const gfaPark = floors > 0 ? lo : 0;
  const pfp = s.pst > 0 ? s.gfa / s.pst : Infinity, pSp = spaces(s.gfa);
  const checks = [
    ["Floor area within FAR", s.gfa <= farMax + 1e-6, `${n0(s.gfa)} ≤ ${n0(farMax)} sf`],
    ["Footprint within coverage and setbacks", pfp <= fpMax + 1e-6, `${n0(pfp)} ≤ ${n0(fpMax)} sf`],
    ["Stories within height limit", s.pst <= floors, `${s.pst} ≤ ${floors}`],
    ["Surface parking fits on the rest of the lot", lot - pfp >= pSp * s.psf, `${pSp} spaces × ${s.psf} sf = ${n0(pSp * s.psf)} ≤ ${n0(Math.max(0, lot - pfp))} sf open`]
  ];
  return { lot, envW, envD, env, covMax, fpMax, byH, floors, farMax, bulkMax, gfaMax, gov, gfaPark, parkGov: gfaPark < Math.floor(gfaMax), spacesMax: spaces(gfaMax), pfp, pSp, checks };
};
const zState = Object.assign({}, PA.ZDEF);
PA.zoneSvg = (s, r) => {
  const sc = Math.min(290 / s.w, 290 / s.d), W = s.w * sc, D = s.d * sc, x0 = 60, y0 = 34;
  const fpD = r.envW > 0 ? Math.min(r.envD, r.fpMax / r.envW) : 0;
  const ex = x0 + s.side * sc, ey = y0 + s.rear * sc, fy = y0 + D - s.front * sc - fpD * sc;
  const sec = (() => { const X = 400, base = 300, hs = Math.min(5, 220 / Math.max(s.hft, 1)), dw = 210 / Math.max(s.d, 1);
    const fl = Array.from({ length: r.floors }, (_, i) => `<rect x="${X + s.front * dw}" y="${base - (i + 1) * s.ftf * hs}" width="${Math.max(0, fpD) * dw}" height="${s.ftf * hs}" class="dg-accent" opacity=".75"/>`).join("");
    return `<line x1="${X}" y1="${base}" x2="${X + s.d * dw}" y2="${base}" class="dg-line"/>${fl}
<line x1="${X}" y1="${base - s.hft * hs}" x2="${X + s.d * dw}" y2="${base - s.hft * hs}" class="pa-limit"/><text x="${X + s.d * dw}" y="${base - s.hft * hs - 4}" text-anchor="end" font-size="10">height limit ${s.hft} ft</text>
<text x="${X}" y="${base + 16}" font-size="10">street</text><text x="${X + s.d * dw}" y="${base + 16}" text-anchor="end" font-size="10">rear</text>
<text x="${X + s.d * dw / 2}" y="${base + 30}" text-anchor="middle" font-size="11" font-weight="700">Section (not to scale vertically)</text>
<text x="${X + s.front * dw + 4}" y="${base - 6}" font-size="10" class="dg-ontint">${r.floors} × ${s.ftf} ft</text>`; })();
  return `<svg viewBox="0 0 640 380" role="img" aria-label="Schematic plan and section of the lot: ${s.w} by ${s.d} feet; setback envelope ${n0(r.envW)} by ${n0(r.envD)} feet; maximum footprint ${n0(r.fpMax)} square feet drawn at the front setback line; ${r.floors} floors fit under the ${s.hft} foot height limit."><g class="dg-text" font-size="11">${SCHEM}
<rect x="${x0}" y="${y0}" width="${W}" height="${D}" class="dg-soft"/>
<rect x="${ex}" y="${ey}" width="${r.envW * sc}" height="${r.envD * sc}" class="pa-env"/>
<rect x="${ex}" y="${fy}" width="${r.envW * sc}" height="${fpD * sc}" class="dg-accent" opacity=".8"/>
<text x="${x0 + W / 2}" y="${fy + fpD * sc / 2 + 4}" text-anchor="middle" class="dg-ontint">max footprint ${n0(r.fpMax)} sf</text>
<text x="${x0 + W / 2}" y="${ey + 14}" text-anchor="middle" font-size="10">envelope ${n0(r.envW)} × ${n0(r.envD)}</text>
<text x="${x0 + W / 2}" y="${y0 + D + 16}" text-anchor="middle">Street (front lot line) · ${s.w} ft</text>
<text x="${x0 - 6}" y="${y0 + D / 2}" text-anchor="end" font-size="10">${s.d} ft</text>
<text x="${x0 + W / 2}" y="${y0 - 4}" text-anchor="middle" font-size="10">rear ${s.rear} ft</text>
<text x="${x0 + 2}" y="${y0 + D - 4}" font-size="10">front ${s.front} ft</text>
${north(x0 + W + 24, y0 + 16)}
<g transform="translate(${x0},${y0 + D + 26})"><line x1="0" y1="0" x2="${50 * sc}" y2="0" class="dg-line"/><line x1="0" y1="-3" x2="0" y2="3" class="dg-line"/><line x1="${50 * sc}" y1="-3" x2="${50 * sc}" y2="3" class="dg-line"/><text x="${50 * sc + 4}" y="4" font-size="10">50 ft</text></g>
${sec}</g></svg>`;
};
PA.renderZone = (el) => { const s = zState, r = PA.zone(s);
  const f = (k, t, step, u) => `<label class="ix-f"><span>${t}</span><input type="number" min="0" step="${step}" value="${s[k]}" data-paz="${k}" aria-label="${t}"><em>${u || ""}</em></label>`;
  el.innerHTML = `<div class="ix-h"><span class="eyebrow">Interactive · development capacity</span><h4>Zoning capacity calculator</h4><p class="muted">Defaults are the Maple Street library lot (fictional C-2 district). Simplified: real ordinances add rules this tool ignores, and only the governing jurisdiction's ordinance decides what may be built.</p></div>
<div class="ix-grid">${f("w", "Lot frontage", 1, "ft")}${f("d", "Lot depth", 1, "ft")}${f("front", "Front setback", 1, "ft")}${f("side", "Each side setback", 1, "ft")}${f("rear", "Rear setback", 1, "ft")}${f("cov", "Maximum lot coverage", 1, "%")}${f("far", "Floor area ratio", 0.05, "")}${f("hft", "Height limit", 1, "ft")}${f("stories", "Story limit (0 = none)", 1, "")}${f("ftf", "Floor-to-floor height", 0.5, "ft")}${f("park", "Parking: 1 space per", 10, "sf GFA")}${f("psf", "Area per space incl. aisles", 10, "sf")}${f("gfa", "Proposed gross floor area", 100, "sf")}${f("pst", "Proposed stories", 1, "")}</div>
<button class="btn ghost sm" data-pazreset>Reset to library lot</button>
<figure class="figure" tabindex="0" role="region" aria-label="Capacity drawing">${PA.zoneSvg(s, r)}</figure>
<div class="scroll" tabindex="0" role="region" aria-label="Capacity results"><table class="tbl pa-tbl"><tbody>
<tr><th scope="row">Lot area</th><td>${n0(s.w)} × ${n0(s.d)} = <b>${n0(r.lot)} sf</b></td></tr>
<tr><th scope="row">Setback envelope</th><td>(${s.w} − 2 × ${s.side}) × (${s.d} − ${s.front} − ${s.rear}) = ${n0(r.envW)} × ${n0(r.envD)} = <b>${n0(r.env)} sf</b></td></tr>
<tr><th scope="row">Coverage limit</th><td>${s.cov}% × ${n0(r.lot)} = <b>${n0(r.covMax)} sf</b></td></tr>
<tr><th scope="row">Maximum footprint</th><td>lesser of the two = <b>${n0(r.fpMax)} sf</b> (${r.env <= r.covMax ? "setbacks govern" : "coverage governs"})</td></tr>
<tr><th scope="row">Floors under the height limit</th><td>⌊${s.hft} ÷ ${s.ftf}⌋ = ${r.byH}${s.stories > 0 ? `; story limit ${s.stories}` : ""} → <b>${r.floors}</b></td></tr>
<tr><th scope="row">FAR limit</th><td>${s.far} × ${n0(r.lot)} = <b>${n0(r.farMax)} sf</b></td></tr>
<tr><th scope="row">Footprint × floors</th><td>${n0(r.fpMax)} × ${r.floors} = <b>${n0(r.bulkMax)} sf</b></td></tr>
<tr><th scope="row">Maximum gross floor area</th><td><b>${n0(r.gfaMax)} sf</b>, governed by ${r.gov}</td></tr>
<tr><th scope="row">With surface parking on site</th><td><b>${n0(r.gfaPark)} sf</b>${r.parkGov ? ": parking governs. Structured parking, shared parking or a variance would be needed to reach the zoning maximum." : ": parking fits at the zoning maximum."}</td></tr>
</tbody></table></div>
<h5>Proposed building: ${n0(s.gfa)} sf on ${s.pst} ${s.pst === 1 ? "story" : "stories"}</h5>
<ul class="pa-checks">${r.checks.map(([t, ok, d]) => `<li class="${ok ? "ok" : "no"}"><b>${ok ? "Meets" : "Does not meet"}:</b> ${t} <span class="muted">(${d})</span></li>`).join("")}</ul>
<p class="muted" style="font-size:var(--t-xs)">Assumptions: rectangular lot; setbacks measured to the building face; height measured as one number (ordinances define the measuring point); one parking rate for the whole building; surface parking only.</p>`; };

/* ---------- terrain, slope, ramps and grading (pure, tested) ---------- */
PA.TERRAIN = { w: 150, d: 220, z0: 98, gx: 0.01, gy: 0.025 }; // elevation = 98 + 0.01·x + 0.025·y (ft); x east from the west lot line, y north from the street
PA.z = (x, y) => PA.TERRAIN.z0 + PA.TERRAIN.gx * x + PA.TERRAIN.gy * y;
PA.POINTS = { A: [75, 0, "Sidewalk at the main walk"], B: [75, 55, "Building entrance (front face)"], C: [40, 190, "Rear parking, west"], D: [130, 200, "Northeast corner"], E: [20, 30, "Southwest lawn"], F: [140, 40, "Southeast corner"] };
PA.slope = (a, b) => { const [x1, y1] = PA.POINTS[a], [x2, y2] = PA.POINTS[b], run = Math.hypot(x2 - x1, y2 - y1), rise = PA.z(x2, y2) - PA.z(x1, y1);
  return { run, rise, pct: run > 0 ? Math.abs(rise) / run * 100 : 0, ratio: rise !== 0 ? run / Math.abs(rise) : Infinity }; };
PA.route = (riseIn, runFt) => { const runIn = runFt * 12, s = runIn > 0 ? riseIn / runIn : Infinity;
  if (riseIn <= 0) return { s: 0, cls: "level", note: "No change in level." };
  if (s <= 1 / 20 + 1e-9) return { s, cls: "walk", note: "Walking surface (1:20 or flatter): no ramp, landings or handrails needed for slope." };
  if (s <= 1 / 12 + 1e-9) { const runs = Math.ceil(riseIn / 30 - 1e-9); return { s, cls: "ramp", runs, rails: riseIn > 6, note: `Ramp (steeper than 1:20, not steeper than 1:12): ${runs} run${runs > 1 ? "s" : ""} (30 in maximum rise each) with landings at top and bottom of each${riseIn > 6 ? "; handrails on both sides (rise over 6 in)" : ""}.` }; }
  return { s, cls: "steep", note: `Steeper than 1:12: not usable as an accessible route. At 1:12 the rise needs at least ${n2(riseIn * 12 / 12)} ft of ramp run plus landings; at 1:20, ${n2(riseIn * 20 / 12)} ft of walk.` };
};
PA.PAD = { x: 25, y: 55, w: 100, d: 115 };
PA.pad = (elev) => { const P = PA.PAD, c = [[P.x, P.y], [P.x + P.w, P.y], [P.x, P.y + P.d], [P.x + P.w, P.y + P.d]].map(([x, y]) => PA.z(x, y));
  return { corners: c, cut: Math.max(0, ...c.map(z => z - elev)), fill: Math.max(0, ...c.map(z => elev - z)), mean: c.reduce((a, b) => a + b, 0) / 4 }; };
PA.grade = () => { const T = PA.TERRAIN, m = Math.hypot(T.gx, T.gy); return { pct: m * 100, deg: Math.atan(T.gx / T.gy) * 180 / Math.PI }; };
const gState = { a: "A", b: "B", rise: 33, run: 55, pad: 101.5 };
PA.contourSvg = (st) => { const T = PA.TERRAIN, sc = 1.3, x0 = 40, y0 = 30, H = T.d * sc;
  const X = (x) => x0 + x * sc, Y = (y) => y0 + H - y * sc;
  const lines = []; for (let c = 98; c <= 105; c++) { const pts = [];
    const k = c - T.z0; [[0, (k) / T.gy], [T.w, (k - T.gx * T.w) / T.gy]].forEach(([x, y]) => { if (y >= 0 && y <= T.d) pts.push([x, y]); });
    [[(k) / T.gx, 0], [(k - T.gy * T.d) / T.gx, T.d]].forEach(([x, y]) => { if (x > 0 && x < T.w) pts.push([x, y]); });
    if (pts.length >= 2) lines.push(`<line x1="${X(pts[0][0])}" y1="${Y(pts[0][1])}" x2="${X(pts[1][0])}" y2="${Y(pts[1][1])}" class="${c % 5 === 0 ? "pa-ci" : "pa-c"}"/><text x="${X(pts[1][0]) + 3}" y="${Y(pts[1][1]) - 2}" font-size="11">${c}</text>`); }
  const P = PA.PAD, sel = st.pad != null ? [st.a, st.b] : [];
  return `<svg viewBox="0 0 320 365" class="pa-fit" role="img" aria-label="Contour plan of the library lot: contours at 1 foot intervals from 98 at the southwest corner of the street edge to 105 at the northeast corner; the ground falls about ${n2(PA.grade().pct)} percent toward the street and slightly west; building pad ${P.w} by ${P.d} feet; points A to F with spot elevations."><g class="dg-text" font-size="12">${SCHEM}
<rect x="${X(0)}" y="${Y(T.d)}" width="${T.w * sc}" height="${H}" class="dg-soft"/>${lines.join("")}
${st.pad != null ? `<rect x="${X(P.x)}" y="${Y(P.y + P.d)}" width="${P.w * sc}" height="${P.d * sc}" class="pa-pad"/><text x="${X(P.x + P.w / 2)}" y="${Y(P.y + P.d / 2)}" text-anchor="middle" font-size="12">pad ${n2(st.pad)}</text>` : ""}
${(st.pad != null ? [[30, 120], [120, 150], [75, 25]] : [[30, 120], [120, 150], [75, 25], [60, 80]]).map(([x, y]) => `<path d="M${X(x)},${Y(y)} l${-0.37 * 26},${0.93 * 26}" class="dg-leader" marker-end="url(#paFlow)"/>`).join("")}
${Object.entries(PA.POINTS).map(([k, [x, y]]) => { const left = x > 100 || k === "A"; return `<circle cx="${X(x)}" cy="${Y(y)}" r="${sel.includes(k) ? 4.5 : 3}" class="${sel.includes(k) ? "pa-pt on" : "pa-pt"}"/><text x="${X(x) + (left ? -6 : 6)}" y="${Y(y) - 5}" text-anchor="${left ? "end" : "start"}" font-size="12" font-weight="700" class="pa-lbl">${k} ${n2(PA.z(x, y))}</text>`; }).join("")}
${st.pad != null ? `<line x1="${X(PA.POINTS[st.a][0])}" y1="${Y(PA.POINTS[st.a][1])}" x2="${X(PA.POINTS[st.b][0])}" y2="${Y(PA.POINTS[st.b][1])}" class="pa-path"/>` : ""}
<defs><marker id="paFlow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="currentColor"/></marker></defs>
<text x="${X(T.w / 2) + 30}" y="${Y(0) + 14}" text-anchor="middle">Street</text>${north(X(T.w) + 22, Y(T.d) + 14)}
<text x="${X(0)}" y="${Y(0) + 28}" font-size="11">1 ft contours · arrows show runoff</text></g></svg>`; };
PA.renderGrade = (el) => { const st = gState, s = PA.slope(st.a, st.b), rt = PA.route(st.rise, st.run), pd = PA.pad(st.pad), g = PA.grade();
  const opt = (k) => Object.entries(PA.POINTS).map(([id, [, , t]]) => `<option value="${id}" ${st[k] === id ? "selected" : ""}>${id}: ${t}</option>`).join("");
  el.innerHTML = `<div class="ix-h"><span class="eyebrow">Interactive · grading</span><h4>Site grading exercise</h4><p class="muted">A simplified, uniformly sloping version of the library lot. Real sites need a survey and a civil engineer's grading plan.</p></div>
<div class="pa-split">
<figure class="figure" tabindex="0" role="region" aria-label="Contour plan">${PA.contourSvg(st)}</figure>
<div class="stack" style="gap:var(--s2)">
<div class="row"><label class="ix-f"><span>From</span><select data-pag="a" aria-label="From point">${opt("a")}</select></label><label class="ix-f"><span>To</span><select data-pag="b" aria-label="To point">${opt("b")}</select></label></div>
<table class="tbl pa-tbl"><tbody>
<tr><th scope="row">Elevations</th><td>${st.a} ${n2(PA.z(...PA.POINTS[st.a].slice(0, 2)))} → ${st.b} ${n2(PA.z(...PA.POINTS[st.b].slice(0, 2)))} ft</td></tr>
<tr><th scope="row">Horizontal distance</th><td>${n2(s.run)} ft</td></tr>
<tr><th scope="row">Change in elevation</th><td>${s.rise >= 0 ? "+" : "−"}${n2(Math.abs(s.rise))} ft</td></tr>
<tr><th scope="row">Slope</th><td><b>${n2(s.pct)}%</b>${isFinite(s.ratio) ? ` (about 1:${n2(s.ratio)})` : ""}</td></tr>
<tr><th scope="row">Steepest slope on this lot</th><td>${n2(g.pct)}%, falling toward the street and ${n2(g.deg)}° west of due south</td></tr></tbody></table>
<h5>Check an accessible route</h5>
<div class="row"><label class="ix-f"><span>Rise</span><input type="number" min="0" step="1" value="${st.rise}" data-pag="rise" aria-label="Rise in inches"><em>in</em></label><label class="ix-f"><span>Run</span><input type="number" min="0" step="1" value="${st.run}" data-pag="run" aria-label="Run in feet"><em>ft</em></label></div>
<p class="pa-route ${rt.cls}"><b>${isFinite(rt.s) ? `Slope ${n2(rt.s * 100)}%` : "No horizontal run"}.</b> ${rt.note}</p>
<h5>Building pad</h5>
<label class="ix-f"><span>Finished floor / pad elevation</span><input type="number" step="0.25" value="${st.pad}" data-pag="pad" aria-label="Pad elevation in feet"><em>ft</em></label>
<p>Existing grade at the pad corners: ${pd.corners.map(n2).join(", ")} ft (average ${n2(pd.mean)}). Deepest cut <b>${n2(pd.cut)} ft</b>; deepest fill <b>${n2(pd.fill)} ft</b>.</p>
<p class="muted" style="font-size:var(--t-xs)">The natural slope (${n2(g.pct)}%) is flatter than the 5% fall for 10 ft that IBC 1804.4 asks for next to foundations, so grade must be shaped away from the walls. On the uphill (north) side a swale of at least 2% is needed to carry water around the building.</p></div></div>`; };

const zFields = new Set(Object.keys(PA.ZDEF));
document.addEventListener("change", (e) => { const t = e.target; if (!t.dataset) return;
  if (t.dataset.paz && zFields.has(t.dataset.paz)) { const v = Math.max(0, Number(t.value) || 0); zState[t.dataset.paz] = v; const host = t.closest("[data-pax]"); PA.renderZone(host); setTimeout(() => { const n = host.querySelector(`[data-paz="${t.dataset.paz}"]`); if (n) n.focus(); }, 0); }
  else if (t.dataset.pag) { const k = t.dataset.pag; gState[k] = (k === "a" || k === "b") ? t.value : (k === "pad" ? Number(t.value) || 0 : Math.max(0, Number(t.value) || 0)); const host = t.closest("[data-pax]"); PA.renderGrade(host); setTimeout(() => { const n = host.querySelector(`[data-pag="${k}"]`); if (n) n.focus(); }, 0); }
});
document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-pazreset]"); if (!b) return; Object.assign(zState, PA.ZDEF); PA.renderZone(b.closest("[data-pax]")); });
const prevAfter = ARE.AFTER; ARE.AFTER = (h) => { if (prevAfter) prevAfter(h); document.querySelectorAll('[data-pax="zone"]').forEach(PA.renderZone); document.querySelectorAll('[data-pax="grade"]').forEach(PA.renderGrade); };

/* ---------- static diagrams ---------- */
const farSvg = `<svg viewBox="0 0 640 230" role="img" aria-label="Three ways to build FAR 1.0 on a 10,000 square foot lot: one story covering the whole lot, two stories covering half, or four stories covering a quarter. Each has 10,000 square feet of floor area; coverage, setbacks and height decide which is allowed."><g class="dg-text" font-size="11">${SCHEM}
${[[30, 1, 1], [240, 2, 0.5], [450, 4, 0.25]].map(([x, fl, cv]) => `<line x1="${x}" y1="190" x2="${x + 160}" y2="190" class="dg-line"/>${Array.from({ length: fl }, (_, i) => `<rect x="${x}" y="${190 - (i + 1) * 30}" width="${160 * cv}" height="30" class="dg-accent" opacity=".75" stroke="currentColor" stroke-width=".6"/>`).join("")}<text x="${x + 80}" y="208" text-anchor="middle">${fl} ${fl > 1 ? "stories" : "story"} × ${n0(10000 * cv)} sf</text><text x="${x + 80}" y="222" text-anchor="middle" font-size="10">coverage ${cv * 100}% · FAR 1.0</text>`).join("")}
<text x="320" y="36" text-anchor="middle" font-weight="700">Same floor area ratio, different buildings (lot 10,000 sf, shown in section)</text></g></svg>`;
const ruleSvg = `<svg viewBox="0 0 640 220" role="img" aria-label="Zoning and building code compared. Zoning is a local land-use law: where and how much may be built, use, density, setbacks, height and parking, enforced by the planning or zoning office. The building code is a construction safety law adopted by the state or province: how it is built, occupancy, construction type, egress, fire protection and accessibility, enforced by the building official."><g class="dg-text" font-size="11">
<rect x="20" y="20" width="290" height="185" rx="6" class="dg-soft"/><text x="165" y="42" text-anchor="middle" font-weight="700">Zoning (land use)</text>
<text x="34" y="66">Asks: what, where and how much?</text><text x="34" y="88">• Permitted uses, density (FAR)</text><text x="34" y="106">• Setbacks, coverage, height</text><text x="34" y="124">• Parking, loading, signs</text><text x="34" y="146">Source: local ordinance or by-law</text><text x="34" y="164">Enforced by: planning / zoning office</text><text x="34" y="182">Relief: variance, rezoning, special use</text>
<rect x="330" y="20" width="290" height="185" rx="6" class="dg-accent2"/><text x="475" y="42" text-anchor="middle" font-weight="700">Building code (construction)</text>
<text x="344" y="66">Asks: how is it built safely?</text><text x="344" y="88">• Occupancy, construction type</text><text x="344" y="106">• Allowable area and height by type</text><text x="344" y="124">• Egress, fire, accessibility</text><text x="344" y="146">Source: state or provincial adoption</text><text x="344" y="164">Enforced by: building official</text><text x="344" y="182">Relief: alternative compliance, appeal</text></g></svg>`;
const sectionSvg = `<svg viewBox="0 0 640 200" role="img" aria-label="Site section through the library lot from the street at elevation 98.75 to the rear at 104.25 along the centre line; the building pad at 101.5 is cut into the slope at the rear and filled at the front; a swale on the uphill side carries runoff around the building."><g class="dg-text" font-size="11">${SCHEM}
<line x1="40" y1="160" x2="600" y2="96" class="pa-exist"/><text x="600" y="90" text-anchor="end" font-size="10">existing grade</text>
<rect x="183" y="110" width="292" height="40" class="dg-accent" opacity=".35"/><line x1="183" y1="128" x2="475" y2="128" class="dg-line"/><text x="329" y="124" text-anchor="middle" font-size="10">finished floor 101.50</text>
<path d="M183 128 L183 141.6 L40 160" class="pa-fill" fill="none"/><text x="120" y="176" font-size="10">fill at the front (up to 1.88 ft)</text>
<path d="M475 128 L505 128 L515 136 L525 104" class="pa-cut" fill="none"/><text x="480" y="160" font-size="10">cut and swale at the rear (up to 2.00 ft)</text>
<text x="40" y="186" font-size="10">Street 98.75</text><text x="600" y="186" text-anchor="end" font-size="10">Rear lot line 104.25</text>
<text x="320" y="196" text-anchor="middle" font-size="10">Vertical scale exaggerated</text></g></svg>`;

/* ---------- lessons ---------- */
const zn = L("pa-zoning");
if (zn) { zn.body += `
<h3 id="paz-rules">Zoning and the building code are different laws</h3>
<p>Both limit what an architect can design, and both come up in the first weeks of a project, so they are easy to merge. They answer different questions. Zoning is land-use law, written and enforced locally: it decides what may be built on this lot and how much. The building code is construction law: it decides how a building of that use and size must be built to be safe. A project can satisfy one and fail the other. A two-storey library may be within the zoning height limit and still need a different construction type to meet the building code's allowable area.</p>
<figure class="figure lfig" id="paz-fig">${ruleSvg}<figcaption>Zoning and the building code compared.</figcaption></figure>
<p><b>Jurisdiction and edition matter.</b> In the United States, the zoning ordinance is the city's or county's, and the building code is usually a state adoption of a model code (for example, a state edition based on the 2021 IBC, with local amendments). The ARE uses the IBC and ICC A117.1 and the ADA Standards as its reference points. In Ontario, zoning by-laws are made by municipalities under the Planning Act and buildings follow the Ontario Building Code, a different document with its own requirements. On a real project, confirm which ordinance and which code edition apply before any number is used.</p>
<h3 id="paz-capacity">How much can be built: run every control</h3>
<p>Development capacity is the smallest of several independent limits. FAR caps the total floor area. Coverage and setbacks cap the footprint. Height caps the number of floors. Parking, often forgotten, caps how much of the lot is left for the building. The governing limit is whichever gives the smallest building, and it changes as the inputs change.</p>
<figure class="figure lfig" id="paz-far">${farSvg}<figcaption>FAR controls floor area, not building shape.</figcaption></figure>
<div class="pax ix" data-pax="zone"></div>
${WX({ title: "Capacity of the Maple Street library lot", problem: "The city asks how much floor area the library lot could hold, and whether the proposed one-storey library fits.", given: "Lot 150 ft × 220 ft. Fictional C-2 district: FAR 0.75; coverage 40%; setbacks front 30, sides 15, rear 25 ft; 35 ft and 2 stories; 1 space per 300 sf. Proposed library 11,528 gsf on one storey. Floor-to-floor 15 ft; 350 sf per parking space including aisles.", required: "Maximum floor area, the governing control, and a check of the proposal.", assume: "Surface parking only; height measured as one number; rectangular footprint.", method: "Compute every limit, take the smallest, then check parking against the land left over.",
  steps: ["Lot = 150 × 220 = <b>33,000 sf</b>", "Setback envelope = (150 − 30) × (220 − 30 − 25) = 120 × 165 = 19,800 sf", "Coverage = 0.40 × 33,000 = 13,200 sf, so the footprint is capped at <b>13,200 sf</b> (coverage governs)", "Floors: ⌊35 ÷ 15⌋ = 2, and the story limit is 2", "FAR = 0.75 × 33,000 = <b>24,750 sf</b>; footprint × floors = 26,400 sf, so FAR governs at 24,750 sf", "Parking at 24,750 sf: 83 spaces × 350 = 29,050 sf, but only 33,000 − 12,375 = 20,625 sf is left. Surface parking caps the building near <b>19,800 sf</b> (66 spaces, 23,100 sf, with a 9,900 sf footprint)", "Proposal: 11,528 sf ≤ 24,750; footprint 11,528 ≤ 13,200; 1 storey ≤ 2; 39 spaces × 350 = 13,650 sf ≤ 21,472 sf left. It fits."],
  result: "Zoning allows 24,750 sf, but with surface parking about 19,800 sf is practical. The 11,528 sf library fits with room to spare.", interpret: "The answer to 'how much can we build?' depends on which limits are in play. Here FAR sets the legal ceiling and parking sets the practical one.",
  errors: "Stopping at FAR; using lot area instead of the setback envelope for the footprint; forgetting that parking consumes lot area; rounding parking spaces down.",
  practice: "Report capacity with its assumptions and the governing control, and confirm the numbers with the zoning office before the owner relies on them." })}`;
  zn.mistakes = (zn.mistakes || []).concat(["Treating zoning approval as building-code approval, or the reverse.", "Forgetting that surface parking takes lot area and can govern before FAR does."]);
  zn.minutes = Math.max(zn.minutes || 0, 50); }
const st = L("pa-site");
if (st) { st.body += `
<h3 id="pas-contours">Reading contours</h3>
<p>A contour line joins points of equal elevation. Water runs downhill square to the contours. Closely spaced contours mean a steep slope; widely spaced ones mean a gentle slope. Contours that point uphill (a V aimed at higher numbers) mark a valley or swale where water collects; contours that point downhill mark a ridge that sheds water. Contours never cross, and they close on themselves at a hilltop or a depression.</p>
<p><b>Slope</b> = rise ÷ horizontal run. As a percentage, multiply by 100; as a ratio, write 1:(run ÷ rise). A 2 ft rise over 50 ft is 2 ÷ 50 = 4%, or 1:25. On a contour plan, the run is measured on the plan, not along the ground.</p>
<div class="pax ix" data-pax="grade"></div>
<h3 id="pas-grading">From site slope to an accessible entrance</h3>
<p>Accessibility depends on slope. Under the 2010 ADA Standards (and ICC A117.1, which the IBC references), a walking surface may be no steeper than 1:20 (5%). Anything steeper is a ramp, limited to 1:12 (8.33%), with a cross slope no steeper than 1:48, a rise of no more than 30 in per run, landings at each end of each run, and handrails on both sides when the rise is more than 6 in. Placing the floor level well is the cheapest way to avoid ramps.</p>
${WX({ title: "Setting the library floor so the entrance needs no ramp", problem: "The main walk runs from the sidewalk (point A) 55 ft north to the entrance (point B). Where should the finished floor go, and does the walk need a ramp?", given: "Sidewalk at A: 98.75 ft. Walk length A to B: 55 ft. Pad balances cut and fill near 101.5 ft (average existing grade at the pad corners is 101.56).", required: "Slope of the walk for a floor at 101.5, and the effect of raising the floor to 102.0.", assume: "Walk graded to a uniform slope; cross slope 2% or less; no steps.", method: "Rise ÷ run, then compare with 1:20 and 1:12.",
  steps: ["Rise at 101.5: 101.50 − 98.75 = 2.75 ft = <b>33 in</b>", "Run = 55 ft = 660 in; slope = 33 ÷ 660 = <b>5.0% (1:20)</b>: a walking surface, no ramp", "At 102.0: rise 3.25 ft = 39 in; 39 ÷ 660 = 5.9% (about 1:17): now a ramp", "A ramp rising 39 in needs 2 runs (30 in maximum each), landings and handrails"],
  result: "A floor at 101.5 keeps the walk at exactly 1:20; raising it 6 in turns the walk into a two-run ramp.", interpret: "Six inches of floor elevation changes the entrance design, its cost and how people arrive. Floor level is a site decision, not only a building one.",
  errors: "Measuring along the ground instead of horizontally; mixing inches and feet; treating 1:20 as a ramp; forgetting that a walk at the limit leaves no construction tolerance.",
  practice: "Designers usually aim a little flatter than 1:20 (for example 1:22) to allow for construction tolerance, and confirm the floor level with the civil engineer." })}
<h3 id="pas-drainage">Drainage, cut and fill</h3>
<p>Setting a level pad on a slope means cutting the high side and filling the low side. Balancing cut and fill on site saves trucking, but the pad must also drain. IBC 1804.4 asks for the ground next to a foundation to fall at least 5% for 10 ft, or for swales of at least 2% where that is not possible; paved surfaces within 10 ft fall at least 2%. On the library lot the natural slope is only about 2.7%, so grading has to create the fall, and the uphill side needs a swale to carry water around the building.</p>
<figure class="figure lfig" id="pas-sec">${sectionSvg}<figcaption>Site section: pad cut into the slope with fill at the front and a swale at the rear.</figcaption></figure>
<p><b>Limits of this kind of study.</b> A uniform slope and four corner elevations give a first estimate only. Real grading needs a topographic survey, soil information (fill must be placed and compacted to suit the foundations), stormwater design and the civil engineer's plan.</p>`;
  st.mistakes = (st.mistakes || []).concat(["Measuring slope along the ground surface instead of on the plan.", "Assuming the natural slope already drains a building pad.", "Treating any slope under 1:12 as needing no ramp; 1:20 is the walking-surface limit."]);
  st.minutes = Math.max(st.minutes || 0, 50); }
})();
