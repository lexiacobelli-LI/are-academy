/* ============================================================
   PPD curriculum batch 1 (Claude, 2026-12-10): structure.
   Load path explorer, tributary area calculator, structural system selector, gravity and lateral
   diagrams, lesson sections in ppd-systems.
   Sources and status: office live load 50 psf (ASCE 7 minimum uniformly distributed live load for
   offices) and the LRFD combination 1.2D + 1.6L are standard and stated as such; spans and depths are
   the rules of thumb already in this lesson (depth in inches ≈ span in feet ÷ 2 for steel beams and
   joists); construction-type statements follow the 2021 IBC (Types I–V, with IV-HT, IV-A, IV-B, IV-C
   for mass timber). Everything here is preliminary architectural selection, not structural design.
   ============================================================ */
(function () {
const L = (id) => (ARE.LESSONS || []).find(l => l.id === id);
const PP = ARE.PPD = ARE.PPD || {};
const n0 = (v) => Math.round(v).toLocaleString("en-US");
const n1 = (v) => (Math.round(v * 10) / 10).toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const WX = (o) => `<div class="wx"><div class="wx-h"><span class="eyebrow">Worked example</span><b>${o.title}</b></div>
<dl class="wx-g"><dt>Problem</dt><dd>${o.problem}</dd><dt>Given</dt><dd>${o.given}</dd><dt>Required</dt><dd>${o.required}</dd><dt>Assumptions</dt><dd>${o.assume}</dd><dt>Method</dt><dd>${o.method}</dd></dl>
<ol class="wx-steps">${o.steps.map(s => `<li>${s}</li>`).join("")}</ol>
<dl class="wx-g"><dt>Result</dt><dd>${o.result}</dd><dt>What it means</dt><dd>${o.interpret}</dd><dt>Common errors</dt><dd>${o.errors}</dd><dt>In practice</dt><dd>${o.practice}</dd></dl></div>`;
const SCHEM = `<text class="pa-schem" x="8" y="14">Schematic: not to scale, not a structural design</text>`;
const refocus = (host, attr, key) => setTimeout(() => { const n = host && host.querySelector(`[${attr}="${key}"]`); if (n) n.focus(); }, 0);

/* ---------- load path explorer ---------- */
PP.LP = {
  deck: ["Floor and roof deck", "Carries load from people, furniture and finishes to the joists. In the lateral system the same deck acts as the diaphragm.", ["g", "l"]],
  joist: ["Joists", "Closely spaced members that collect load from the deck and span to the beams.", ["g"]],
  beam: ["Beams and girders", "Beams collect joist reactions; girders collect beam reactions and span between columns.", ["g"]],
  col: ["Columns", "Carry the accumulated load of every floor above down to the foundation; interior columns carry the most.", ["g"]],
  wall: ["Exterior wall", "Wind pushes on the wall. The wall spans vertically between floors and hands that load to the floor and roof edges.", ["l"]],
  diaph: ["Diaphragms (floor and roof)", "Act like deep horizontal beams, collecting lateral load along the edge and delivering it to the vertical lateral elements.", ["l"]],
  brace: ["Vertical lateral system (braced frame shown)", "Braced frames, moment frames or shear walls carry the lateral load from each diaphragm down to the foundation; overturning adds compression on one side and uplift on the other.", ["l"]],
  found: ["Foundations and soil", "Spread footings, mats, piles or caissons deliver gravity load and lateral shear, uplift and overturning to the soil.", ["g", "l"]]
};
PP.LP_G = ["deck", "joist", "beam", "col", "found"]; PP.LP_L = ["wall", "diaph", "brace", "found"];
const lpState = { mode: "g", sel: "deck" };
PP.lpSvg = (st) => { const on = (k) => (st.mode === "g" ? PP.LP_G : PP.LP_L).includes(k) ? " on" : "", sel = (k) => st.sel === k ? " sel" : "";
  const cols = [100, 250, 400, 550], fl = [110, 210], gr = 310;
  return `<svg viewBox="0 0 660 380" role="img" aria-label="Section through a two-storey steel-framed building, ${st.mode === "g" ? "gravity load path: deck, joists, beams, columns, footings" : "lateral load path: wind on the exterior wall, floor and roof diaphragms, braced frame, foundations"}. Selected: ${PP.LP[st.sel][0]}."><g class="dg-text" font-size="11">${SCHEM}
${fl.map(y => `<line x1="80" y1="${y}" x2="570" y2="${y}" class="pp-c deck${on("deck")}${on("diaph")}${sel("deck")}${sel("diaph")}"/>`).join("")}
${fl.map(y => cols.slice(0, 3).map(x => `<line x1="${x}" y1="${y + 6}" x2="${x + 150}" y2="${y + 6}" class="pp-c beam${on("beam")}${sel("beam")}"/>`).join("")).join("")}
${fl.map(y => [125, 150, 175, 200, 225, 275, 300, 325, 350, 375, 425, 450, 475, 500, 525].map(x => `<circle cx="${x}" cy="${y + 2}" r="2.6" class="pp-c joist${on("joist")}${sel("joist")}"/>`).join("")).join("")}
${cols.map(x => `<line x1="${x}" y1="${fl[0]}" x2="${x}" y2="${gr}" class="pp-c col${on("col")}${sel("col")}"/><rect x="${x - 22}" y="${gr + 4}" width="44" height="14" class="pp-c found${on("found")}${sel("found")}"/>`).join("")}
<path d="M400,${fl[1]} L550,${gr} M550,${fl[1]} L400,${gr} M400,${fl[0]} L550,${fl[1]} M550,${fl[0]} L400,${fl[1]}" class="pp-c brace${on("brace")}${sel("brace")}"/>
<line x1="80" y1="${fl[0] - 10}" x2="80" y2="${gr}" class="pp-c wall${on("wall")}${sel("wall")}"/>
<line x1="40" y1="${gr + 18}" x2="620" y2="${gr + 18}" class="dg-line"/><text x="620" y="${gr + 34}" text-anchor="end" font-size="10">soil</text>
${st.mode === "l" ? `${[130, 170, 230, 270].map(y => `<path d="M20,${y} H72" class="pp-arrow" marker-end="url(#ppA)"/>`).join("")}<text x="10" y="124" font-size="10">wind</text>
<path d="M300,${fl[0] - 18} H420" class="pp-arrow" marker-end="url(#ppA)"/><path d="M300,${fl[1] - 18} H420" class="pp-arrow" marker-end="url(#ppA)"/><text x="300" y="${fl[0] - 24}" font-size="10">diaphragm carries load to the frame</text>
<path d="M410,${gr + 40} v-16" class="pp-arrow" marker-end="url(#ppA)"/><path d="M540,${gr + 20} v20" class="pp-arrow" marker-end="url(#ppA)"/><text x="420" y="${gr + 52}" font-size="10">uplift / compression from overturning</text>`
  : `${[150, 300, 450].map(x => `<path d="M${x},60 v${fl[0] - 70}" class="pp-arrow" marker-end="url(#ppA)"/>`).join("")}<text x="120" y="52" font-size="10">gravity: people, finishes, snow, self-weight</text>
${cols.map(x => `<path d="M${x + 10},${gr - 20} v26" class="pp-arrow" marker-end="url(#ppA)"/>`).join("")}`}
<defs><marker id="ppA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="currentColor"/></marker></defs>
<text x="575" y="${fl[0] + 4}" font-size="10">roof</text><text x="575" y="${fl[1] + 4}" font-size="10">level 2</text><text x="575" y="${gr - 4}" font-size="10">ground</text></g></svg>`; };
PP.renderLp = (el) => { const st = lpState, seq = st.mode === "g" ? PP.LP_G : PP.LP_L;
  el.innerHTML = `<div class="ix-h"><span class="eyebrow">Interactive · load paths</span><h4>Load path explorer</h4><p class="muted">Choose gravity or lateral load, then select a component to see its role. The highlighted parts are the path for the chosen load.</p></div>
<div class="row" role="group" aria-label="Load type"><button class="btn sm ${st.mode === "g" ? "primary" : "ghost"}" data-pplp="mode" data-v="g" aria-pressed="${st.mode === "g"}">Gravity load</button><button class="btn sm ${st.mode === "l" ? "primary" : "ghost"}" data-pplp="mode" data-v="l" aria-pressed="${st.mode === "l"}">Lateral load (wind)</button></div>
<figure class="figure" tabindex="0" role="region" aria-label="Load path section">${PP.lpSvg(st)}</figure>
<ol class="pp-seq">${seq.map(k => `<li><button class="chip ${st.sel === k ? "on" : ""}" data-pplp="sel" data-v="${k}" aria-pressed="${st.sel === k}">${PP.LP[k][0]}</button></li>`).join("")}</ol>
<p class="pp-role"><b>${PP.LP[st.sel][0]}.</b> ${PP.LP[st.sel][1]}${PP.LP[st.sel][2].includes(st.mode) ? "" : " <span class=\"muted\">(Not part of this load path.)</span>"}</p>
<p class="muted" style="font-size:var(--t-xs)">Every load needs a continuous path to the ground. A missing link, such as a diaphragm that is not connected to the braced frame, is a failure point even if every member is strong.</p>`; };

/* ---------- tributary area calculator (pure, tested) ---------- */
PP.TDEF = { bx: 30, by: 30, d: 80, l: 50, floors: 2, pos: "int", span: 30, sp: 10 };
PP.trib = (s) => { const f = s.pos === "int" ? 1 : s.pos === "edge" ? 0.5 : 0.25, A = s.bx * s.by * f;
  const svc = A * (s.d + s.l) / 1000, fac = A * (1.2 * s.d + 1.6 * s.l) / 1000, w = s.sp * (s.d + s.l) / 1000, wu = s.sp * (1.2 * s.d + 1.6 * s.l) / 1000;
  return { f, A, svc, fac, svcT: svc * s.floors, facT: fac * s.floors, w, W: w * s.span, R: w * s.span / 2, M: w * s.span * s.span / 8, wu, Mu: wu * s.span * s.span / 8 }; };
const tState = Object.assign({}, PP.TDEF);
PP.tribSvg = (s) => { const g = 60, x0 = 60, y0 = 40, c = s.pos === "int" ? [2, 2] : s.pos === "edge" ? [2, 1] : [1, 1];
  const hx = c[0] === 1 ? 0 : 0.5, hy = c[1] === 1 ? 0 : 0.5, cx = x0 + (c[0] - 1) * g * 1, cy = y0 + (c[1] - 1) * g;
  const rx = cx - hx * g, ry = cy - hy * g, rw = (c[0] === 1 ? 0.5 : 1) * g, rh = (c[1] === 1 ? 0.5 : 1) * g;
  return `<svg viewBox="0 0 330 270" class="pa-fit" role="img" aria-label="Plan of a structural grid, bays ${s.bx} by ${s.by} feet. The tributary area of the selected ${s.pos === "int" ? "interior" : s.pos === "edge" ? "edge" : "corner"} column is shaded: ${n0(PP.trib(s).A)} square feet."><g class="dg-text" font-size="11">
${[0, 1, 2, 3].map(i => `<line x1="${x0 + i * g}" y1="${y0 - 14}" x2="${x0 + i * g}" y2="${y0 + 3 * g + 10}" class="pp-grid"/><text x="${x0 + i * g}" y="${y0 - 18}" text-anchor="middle" font-size="10">${i + 1}</text><line x1="${x0 - 14}" y1="${y0 + i * g}" x2="${x0 + 3 * g + 10}" y2="${y0 + i * g}" class="pp-grid"/><text x="${x0 - 20}" y="${y0 + i * g + 4}" text-anchor="middle" font-size="10">${"ABCD"[i]}</text>`).join("")}
<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" class="pp-trib"/>
${[0, 1, 2, 3].map(i => [0, 1, 2, 3].map(j => `<rect x="${x0 + i * g - 4}" y="${y0 + j * g - 4}" width="8" height="8" class="pp-colmark${x0 + i * g === cx && y0 + j * g === cy ? " sel" : ""}"/>`).join("")).join("")}
<text x="${x0 + 1.5 * g}" y="${y0 + 3 * g + 30}" text-anchor="middle" font-size="11">bays ${s.bx} × ${s.by} ft · shaded = tributary area</text></g></svg>`; };
PP.renderTrib = (el) => { const s = tState, r = PP.trib(s);
  const f = (k, t, step, u) => `<label class="ix-f"><span>${t}</span><input type="number" min="0" step="${step}" value="${s[k]}" data-ppt="${k}"><em>${u}</em></label>`;
  el.innerHTML = `<div class="ix-h"><span class="eyebrow">Interactive · tributary areas</span><h4>Tributary area calculator</h4><p class="muted">Simplified: uniform loads, regular grid, no live load reduction, no self-weight beyond the dead load entered. A structural engineer sizes the real members.</p></div>
<div class="ix-grid">${f("bx", "Bay, left–right", 1, "ft")}${f("by", "Bay, top–bottom", 1, "ft")}${f("d", "Dead load", 5, "psf")}${f("l", "Live load", 5, "psf")}${f("floors", "Floors supported", 1, "")}
<label class="ix-f"><span>Column</span><select data-ppt="pos"><option value="int" ${s.pos === "int" ? "selected" : ""}>Interior (B2)</option><option value="edge" ${s.pos === "edge" ? "selected" : ""}>Edge (A2)</option><option value="corner" ${s.pos === "corner" ? "selected" : ""}>Corner (A1)</option></select></label>
${f("span", "Beam span", 1, "ft")}${f("sp", "Beam spacing", 1, "ft")}</div>
<figure class="figure" tabindex="0" role="region" aria-label="Tributary plan">${PP.tribSvg(s)}</figure>
<div class="scroll" tabindex="0" role="region" aria-label="Results"><table class="tbl pa-tbl"><tbody>
<tr><th scope="row">Column tributary area</th><td>${s.bx} × ${s.by} × ${r.f} = <b>${n0(r.A)} sf</b></td></tr>
<tr><th scope="row">Service load per floor</th><td>${n0(r.A)} × (${s.d} + ${s.l}) psf = <b>${n1(r.svc)} kips</b></td></tr>
<tr><th scope="row">Factored load per floor (1.2D + 1.6L)</th><td>${n0(r.A)} × (${n1(1.2 * s.d)} + ${n1(1.6 * s.l)}) psf = <b>${n1(r.fac)} kips</b></td></tr>
<tr><th scope="row">Column load, ${s.floors} floor${s.floors === 1 ? "" : "s"}</th><td>service <b>${n1(r.svcT)} kips</b>; factored <b>${n1(r.facT)} kips</b></td></tr>
<tr><th scope="row">Beam line load</th><td>${s.sp} ft × ${s.d + s.l} psf = <b>${n0(r.w * 1000)} plf</b> (${n1(r.wu * 1000 / 1000)} klf factored)</td></tr>
<tr><th scope="row">Beam (simple span)</th><td>reaction wL/2 = <b>${n1(r.R)} kips</b>; moment wL²/8 = <b>${n1(r.M)} kip-ft</b> service, ${n1(r.Mu)} kip-ft factored</td></tr></tbody></table></div>`; };

/* ---------- structural system selector (transparent rules, tested) ---------- */
PP.SYS = [
  { id: "wood", n: "Light wood frame", span: [10, 20], dep: 20, storeys: "Usually up to about 4–6 storeys (Types III and V, depending on occupancy and sprinklers)", fire: "Combustible: Type III or V; ratings come from gypsum protection", speed: "Fast with local trades; weather-sensitive", mep: "Ducts and pipes run between joists or in dropped soffits", cost: "Usually lowest structural cost for small buildings", carbon: "Low embodied carbon; stores carbon", flex: "Many bearing walls limit future change", tags: ["cost", "carbon"] },
  { id: "mt", n: "Mass timber (CLT panels, glulam beams)", span: [15, 30], dep: 18, storeys: "Up to 18 storeys as Type IV-A under the 2021 IBC, fewer for IV-B and IV-C", fire: "Type IV: char layer gives fire resistance; IV-A requires full noncombustible protection", speed: "Very fast erection of prefabricated panels; needs early coordination", mep: "Exposed soffits leave little room to hide services; plan raised floors or bulkheads", cost: "Often higher than steel or concrete today; varies by region", carbon: "Low embodied carbon; stores carbon", flex: "Open grids possible; panel penetrations must be planned", tags: ["carbon", "speed"] },
  { id: "steel", n: "Steel frame with composite deck", span: [25, 45], dep: 24, storeys: "Any height", fire: "Noncombustible; spray or board fireproofing for Types I and II", speed: "Fast erection; long fabrication lead times", mep: "Ducts under beams or through planned web openings; deeper floor-to-floor", cost: "Moderate; competitive for offices and labs", carbon: "Higher embodied carbon than timber; recycled content helps", flex: "Very adaptable: openings and new loads can be added", tags: ["flex", "span"] },
  { id: "owsj", n: "Steel with open-web joists", span: [30, 80], dep: 24, storeys: "Usually low-rise roofs and floors", fire: "Noncombustible; rated assemblies need fireproofing or ceilings", speed: "Fast and light", mep: "Ducts and pipes pass through the joist webs", cost: "Economical for long roof spans", carbon: "Moderate", flex: "Long clear spans; vibration needs checking for floors", tags: ["span", "cost"] },
  { id: "pt", n: "Post-tensioned concrete flat plate", span: [20, 35], dep: 40, storeys: "Any height", fire: "Noncombustible with inherent fire resistance", speed: "Slower: formwork, curing and stressing each floor", mep: "Flat soffit; services run freely below, but coring later must avoid tendons", cost: "Economical for housing and hotels; low floor-to-floor", carbon: "High embodied carbon (cement)", flex: "Hard to cut new openings after construction", tags: ["thin", "fire"] },
  { id: "precast", n: "Precast concrete (double tees, hollow-core)", span: [30, 70], dep: 30, storeys: "Low to mid-rise; parking structures", fire: "Noncombustible with inherent fire resistance", speed: "Fast erection; long lead times", mep: "Openings must be planned before casting", cost: "Economical for repetitive layouts and parking", carbon: "High embodied carbon", flex: "Repetitive grid; little later change", tags: ["span", "fire", "speed"] },
  { id: "masonry", n: "Load-bearing masonry with steel joists", span: [20, 40], dep: 24, storeys: "Usually low-rise", fire: "Noncombustible walls with good fire resistance", speed: "Slower, labour-intensive walls", mep: "Wall chases limited; services in joist space", cost: "Economical for durable low-rise schools and warehouses", carbon: "Moderate to high", flex: "Bearing walls fix the plan", tags: ["fire"] }];
PP.PRI = { span: "Long clear spans", thin: "Low floor-to-floor height", fire: "Noncombustible / inherent fire resistance", carbon: "Low embodied carbon", speed: "Fast construction", flex: "Future flexibility", cost: "Lowest first cost" };
PP.selectSys = (span, priorities) => PP.SYS.map(s => ({ id: s.id, n: s.n, fits: span >= s.span[0] && span <= s.span[1], under: span < s.span[0], over: span > s.span[1], depthIn: span * 12 / s.dep, meets: priorities.filter(p => s.tags.includes(p)) }));
const sState = { span: 30, pri: new Set(["flex"]) };
PP.renderSel = (el) => { const r = PP.selectSys(sState.span, [...sState.pri]), by = Object.fromEntries(PP.SYS.map(s => [s.id, s]));
  el.innerHTML = `<div class="ix-h"><span class="eyebrow">Interactive · structural selection</span><h4>Structural system selector</h4><p class="muted">Enter the clear span and what matters on this project. The table shows where each system fits and what it gives up. It does not choose for you: the right answer depends on the project, and the engineer confirms it.</p></div>
<div class="ix-grid"><label class="ix-f"><span>Required clear span</span><input type="number" min="5" step="1" value="${sState.span}" data-pps="span"><em>ft</em></label></div>
<div class="pa-ovl">${Object.entries(PP.PRI).map(([k, t]) => `<label><input type="checkbox" data-ppsp="${k}" ${sState.pri.has(k) ? "checked" : ""}> ${t}</label>`).join("")}</div>
<div class="scroll" tabindex="0" role="region" aria-label="System comparison"><table class="tbl pa-tbl pp-sel"><thead><tr><th scope="col">System</th><th scope="col">Typical span</th><th scope="col">At ${sState.span} ft</th><th scope="col">Approx. structural depth</th><th scope="col">Your priorities</th><th scope="col">Height</th><th scope="col">Fire</th><th scope="col">MEP coordination</th><th scope="col">Speed · cost · carbon</th></tr></thead><tbody>
${r.map(x => { const s = by[x.id]; return `<tr class="${x.fits ? "fit" : ""}"><th scope="row">${s.n}</th><td>${s.span[0]}–${s.span[1]} ft</td><td>${x.fits ? "Within typical range" : x.under ? "Shorter than typical: may be uneconomical" : "Beyond typical range"}</td><td>about ${n0(x.depthIn)} in (span ÷ ${s.dep})</td><td>${x.meets.length ? x.meets.map(p => PP.PRI[p]).join("; ") : "—"}</td><td>${esc(s.storeys)}</td><td>${esc(s.fire)}</td><td>${esc(s.mep)}</td><td>${esc(s.speed)}. ${esc(s.cost)}. ${esc(s.carbon)}.</td></tr>`; }).join("")}</tbody></table></div>
<p class="pa-route ${r.filter(x => x.fits && x.meets.length).length > 1 ? "ramp" : "walk"}">${(() => { const ok = r.filter(x => x.fits); const best = ok.filter(x => x.meets.length === Math.max(0, ...ok.map(y => y.meets.length)) && x.meets.length);
    return ok.length ? `${ok.length} systems span ${sState.span} ft in their typical range. ${best.length ? `Those that also serve your priorities: ${best.map(b => b.n).join(", ")}.` : "None of them matches your priorities; revisit the priorities or the grid."} Compare what each gives up in the table before recommending one.` : "No system here spans this economically: change the grid, add columns, or study long-span trusses."; })()}</p>
<p class="muted" style="font-size:var(--t-xs)">Depths use span ÷ ratio: about span ÷ 24 for steel beams and joists (depth in inches ≈ span in feet ÷ 2), span ÷ 40 for post-tensioned slabs, span ÷ 30 for precast, span ÷ 20 for wood joists, span ÷ 18 for mass timber floors including beams. Rules of thumb for schematic design only.</p>`; };

/* ---------- events ---------- */
document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-pplp]"); if (!b) return; const host = b.closest("[data-ppx]");
  if (b.dataset.pplp === "mode") { lpState.mode = b.dataset.v; const seq = lpState.mode === "g" ? PP.LP_G : PP.LP_L; if (!seq.includes(lpState.sel)) lpState.sel = seq[0]; } else lpState.sel = b.dataset.v;
  PP.renderLp(host); setTimeout(() => { const n = host.querySelector(`[data-pplp="${b.dataset.pplp}"][data-v="${b.dataset.v}"]`); if (n) n.focus(); }, 0); });
document.addEventListener("change", (e) => { const t = e.target; if (!t.dataset) return; const host = t.closest("[data-ppx]");
  if (t.dataset.ppt) { const k = t.dataset.ppt; tState[k] = k === "pos" ? t.value : Math.max(0, Number(t.value) || 0); PP.renderTrib(host); refocus(host, "data-ppt", k); }
  else if (t.dataset.pps) { sState.span = Math.max(1, Number(t.value) || 1); PP.renderSel(host); refocus(host, "data-pps", "span"); }
  else if (t.dataset.ppsp) { if (t.checked) sState.pri.add(t.dataset.ppsp); else sState.pri.delete(t.dataset.ppsp); PP.renderSel(host); refocus(host, "data-ppsp", t.dataset.ppsp); } });
const prevAfter = ARE.AFTER; ARE.AFTER = (h) => { if (prevAfter) prevAfter(h); [["lp", PP.renderLp], ["trib", PP.renderTrib], ["sel", PP.renderSel]].forEach(([k, f]) => document.querySelectorAll(`[data-ppx="${k}"]`).forEach(f)); };

/* ---------- static diagrams ---------- */
const latSvg = `<svg viewBox="0 0 660 230" role="img" aria-label="Three vertical lateral systems in elevation under the same wind load. Moment frame: rigid beam-column joints, open bays, most flexible, deepest members. Braced frame: diagonal braces, stiff and efficient, braces block openings in that bay. Shear wall: solid wall, stiffest, fixes the plan and limits openings."><g class="dg-text" font-size="11">${SCHEM}
${[["Moment frame", 30, ""], ["Braced frame", 250, "M{x},40 L{x2},180 M{x2},40 L{x},180"], ["Shear wall", 470, "wall"]].map(([t, x, extra]) => `<path d="M${x - 24},70 h18" class="pp-arrow" marker-end="url(#ppA2)"/><path d="M${x - 24},130 h18" class="pp-arrow" marker-end="url(#ppA2)"/>
<line x1="${x}" y1="40" x2="${x}" y2="180" class="pp-mem"/><line x1="${x + 150}" y1="40" x2="${x + 150}" y2="180" class="pp-mem"/><line x1="${x}" y1="40" x2="${x + 150}" y2="40" class="pp-mem"/><line x1="${x}" y1="110" x2="${x + 150}" y2="110" class="pp-mem"/>
${extra === "wall" ? `<rect x="${x}" y="40" width="150" height="140" class="dg-hatch"/>` : extra ? `<path d="${extra.replace(/\{x\}/g, x).replace(/\{x2\}/g, x + 150)}" class="pp-mem thin"/>` : `${[[x, 40], [x + 150, 40], [x, 110], [x + 150, 110]].map(([a, b]) => `<rect x="${a - 5}" y="${b - 5}" width="10" height="10" fill="currentColor"/>`).join("")}`}
<line x1="${x - 10}" y1="182" x2="${x + 160}" y2="182" class="dg-line"/><text x="${x + 75}" y="202" text-anchor="middle" font-weight="700">${t}</text>`).join("")}
<text x="105" y="220" text-anchor="middle" font-size="10">rigid joints; open; flexible</text><text x="325" y="220" text-anchor="middle" font-size="10">stiff; braces block the bay</text><text x="545" y="220" text-anchor="middle" font-size="10">stiffest; fixes the plan</text>
<defs><marker id="ppA2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="currentColor"/></marker></defs></g></svg>`;
const diaSvg = `<svg viewBox="0 0 660 250" role="img" aria-label="Plan of a floor diaphragm under wind from the south. The diaphragm spans like a deep horizontal beam between braced frames at the east and west ends; it bends, with chords along the north and south edges in tension and compression, and the collector delivers the load to each frame."><g class="dg-text" font-size="11">${SCHEM}
<rect x="110" y="60" width="440" height="130" class="dg-soft"/><path d="M110,190 Q330,214 550,190" fill="none" class="pp-mem thin" stroke-dasharray="5 3"/>
${[140, 220, 300, 380, 460, 520].map(x => `<path d="M${x},236 v-36" class="pp-arrow" marker-end="url(#ppA3)"/>`).join("")}<text x="330" y="248" text-anchor="middle" font-size="10">wind from the south</text>
<rect x="100" y="80" width="12" height="90" fill="currentColor"/><rect x="548" y="80" width="12" height="90" fill="currentColor"/><text x="96" y="74" text-anchor="end" font-size="10">braced frame</text><text x="564" y="74" font-size="10">braced frame</text>
<text x="330" y="56" text-anchor="middle" font-size="10">chord (compression)</text><text x="330" y="208" text-anchor="middle" font-size="10">chord (tension); deflected shape dashed</text>
<text x="330" y="130" text-anchor="middle">floor or roof diaphragm acts as a deep horizontal beam</text>
<defs><marker id="ppA3" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="currentColor"/></marker></defs></g></svg>`;
const spanSvg = `<svg viewBox="0 0 660 270" role="img" aria-label="Typical economical span ranges: wood joists 10 to 20 feet; mass timber 15 to 30; post-tensioned flat plate 20 to 35; steel composite 25 to 45; masonry with steel joists 20 to 40; precast 30 to 70; open-web joists 30 to 80; long-span trusses 60 feet and over."><g class="dg-text" font-size="11">
${[0, 20, 40, 60, 80, 100].map(v => `<line x1="${200 + v * 4.2}" y1="30" x2="${200 + v * 4.2}" y2="235" class="pp-grid"/><text x="${200 + v * 4.2}" y="250" text-anchor="middle" font-size="10">${v} ft</text>`).join("")}
${[["Wood joists", 10, 20], ["Mass timber", 15, 30], ["PT flat plate", 20, 35], ["Steel composite", 25, 45], ["Masonry + joists", 20, 40], ["Precast", 30, 70], ["Open-web joists", 30, 80], ["Long-span trusses", 60, 100]].map(([t, a, b], i) => `<text x="190" y="${48 + i * 25}" text-anchor="end">${t}</text><rect x="${200 + a * 4.2}" y="${38 + i * 25}" width="${(b - a) * 4.2}" height="14" rx="3" class="dg-accent" opacity=".75"/>`).join("")}
<text x="200" y="22" font-size="10">Typical economical ranges for preliminary selection (rules of thumb)</text></g></svg>`;

/* ---------- lesson sections ---------- */
const sy = L("ppd-systems");
if (sy) { sy.body += `
<h3 id="pps-paths">Every load needs a path to the ground</h3>
<p>Before choosing members, trace the loads. <b>Gravity loads</b> (the building's own weight, people and furniture, snow) go down: deck to joists, joists to beams, beams to girders, girders to columns or bearing walls, then to foundations and soil. <b>Lateral loads</b> (wind and earthquake) push sideways: the wall carries wind to the floor and roof edges, the floors and roof act as <b>diaphragms</b> that carry it to the vertical lateral system, and that system carries it down to the foundation. A gap anywhere in the chain is a failure point, which is why the architect must keep room for braced bays, shear walls and continuous diaphragms from the first sketches.</p>
<div class="ppx ix" data-ppx="lp"></div>
<figure class="figure lfig" id="pps-lat">${latSvg}<figcaption>Three vertical lateral systems: different stiffness, different planning consequences.</figcaption></figure>
<figure class="figure lfig" id="pps-dia">${diaSvg}<figcaption>A diaphragm spans between the vertical lateral elements like a deep horizontal beam.</figcaption></figure>
<p><b>Planning consequences.</b> Moment frames keep bays open but need deeper members and cost more. Braced frames are efficient but occupy bays, usually around stairs, elevators and service cores where walls are wanted anyway. Shear walls are stiffest and suit housing and hotels, where repeated walls already exist, but they fix the plan. Lateral elements should be spread out and roughly balanced in plan: one stiff wall at one end makes the building twist (torsion).</p>
<h3 id="pps-trib">Tributary areas: how much load each member carries</h3>
<p>A member's <b>tributary area</b> is the floor area whose load it collects. On a regular grid an interior column carries one full bay (half a bay each way), an edge column half of that, and a corner column a quarter. A beam carries a strip as wide as the beam spacing. Multiply by the load per square foot to get the load, and by the number of floors for a column.</p>
<div class="ppx ix" data-ppx="trib"></div>
${WX({ title: "Interior column and beam loads on a 30 ft grid", problem: "Estimate the load on an interior column and on a typical floor beam in a two-storey office, to check whether a steel frame on a 30 ft grid is reasonable.", given: "Grid 30 × 30 ft. Dead load 80 psf (slab on deck, framing, ceiling, MEP and a partition allowance; assumed). Live load 50 psf (office). Columns carry the roof and level 2 as two similar floors. Beams span 30 ft at 10 ft spacing.", required: "Tributary area, service and factored column load, beam line load, reaction and moment.", assume: "Roof load taken equal to floor load for simplicity; no live load reduction; simple spans.", method: "Area × load; beam w = spacing × load; R = wL/2; M = wL²/8.",
  steps: ["Interior column area = 30 × 30 = <b>900 sf</b>", "Service per floor = 900 × (80 + 50) = 117,000 lb = <b>117 kips</b>; two floors = <b>234 kips</b>", "Factored per floor = 900 × (1.2 × 80 + 1.6 × 50) = 900 × 176 = 158.4 kips; two floors = <b>316.8 kips</b>", "Beam w = 10 × 130 = <b>1,300 plf</b>", "R = 1.3 × 30 ÷ 2 = <b>19.5 kips</b>; M = 1.3 × 30² ÷ 8 = <b>146.3 kip-ft</b>"],
  result: "About 234 kips service (317 kips factored) at the interior column; a 30 ft beam carrying 1.3 klf with about 146 kip-ft of moment, roughly a 15–16 in deep steel beam by the span ÷ 2 rule.", interpret: "Edge and corner columns carry about a half and a quarter of this, which is why interior columns and their footings are largest. At constant area loading, doubling one tributary dimension doubles the column load; doubling both dimensions quadruples it. For a simply supported beam under uniform load, doubling the span at unchanged line load quadruples maximum moment (wL²/8); if tributary width also doubles, line load doubles and moment increases eightfold.",
  errors: "Using the full bay for an edge column; forgetting to multiply by floors; mixing pounds and kips; using factored loads for service checks or the reverse.",
  practice: "Use this to compare grids and see where deep members or large footings will be needed; the structural engineer sizes members with the adopted code's loads, combinations and live load reduction." })}
<h3 id="pps-select">Choosing a structural system</h3>
<figure class="figure lfig" id="pps-spans">${spanSvg}<figcaption>Typical economical spans for preliminary selection.</figcaption></figure>
<p>No system is right for every building. Span sets the first filter; then height and construction type, fire resistance, floor-to-floor height, speed, flexibility, MEP coordination, cost and embodied carbon decide among those that remain. A lab building that needs future flexibility and deep services points toward steel; a hotel that needs low floor-to-floor height points toward a flat plate; a school that values carbon and speed may test mass timber.</p>
<div class="ppx ix" data-ppx="sel"></div>`;
  sy.mistakes = (sy.mistakes || []).concat(["Treating the roof and floors only as gravity members: they are also the diaphragms of the lateral system.", "Giving an edge column a full bay of tributary area.", "Placing all lateral elements on one side of the plan, which causes torsion.", "Choosing a system by span alone without checking height, fire, services and cost."]);
  sy.minutes = Math.max(sy.minutes || 0, 70); }
})();
