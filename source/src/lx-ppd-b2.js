/* ============================================================
   PPD curriculum batch 2 (Claude, 2026-12-10): environment and envelope.
   Solar shading simulator, envelope performance calculator, ventilation, daylight, passive solar,
   thermal bridging and compactness drawings.
   Solar method (documented in the tool): declination by Cooper's equation
   δ = 23.45° · sin(360° · (284 + n) / 365); hour angle ω = 15° × (solar time − 12);
   sin α = sin φ sin δ + cos φ cos δ cos ω; azimuth from south by cos A = (sin α sin φ − sin δ) / (cos α cos φ);
   profile angle tan p = tan α / cos γ (γ = sun azimuth − wall azimuth). Solar time, no refraction,
   no clock-time or longitude correction. Envelope values follow the existing lesson (air films 0.68
   and 0.17, gypsum 0.45, sheathing 0.62, cladding 0.6); the steel-stud effective R is an example
   value, and every layer is editable.
   ============================================================ */
(function () {
const L = (id) => (ARE.LESSONS || []).find(l => l.id === id);
const PP = ARE.PPD = ARE.PPD || {};
const n0 = (v) => Math.round(v).toLocaleString("en-US");
const n1 = (v) => (Math.round(v * 10) / 10).toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const n2 = (v) => (Math.round(v * 100) / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const n3 = (v) => (Math.round(v * 1000) / 1000).toFixed(3);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const R = Math.PI / 180;
const WX = (o) => `<div class="wx"><div class="wx-h"><span class="eyebrow">Worked example</span><b>${o.title}</b></div>
<dl class="wx-g"><dt>Problem</dt><dd>${o.problem}</dd><dt>Given</dt><dd>${o.given}</dd><dt>Required</dt><dd>${o.required}</dd><dt>Assumptions</dt><dd>${o.assume}</dd><dt>Method</dt><dd>${o.method}</dd></dl>
<ol class="wx-steps">${o.steps.map(s => `<li>${s}</li>`).join("")}</ol>
<dl class="wx-g"><dt>Result</dt><dd>${o.result}</dd><dt>What it means</dt><dd>${o.interpret}</dd><dt>Common errors</dt><dd>${o.errors}</dd><dt>In practice</dt><dd>${o.practice}</dd></dl></div>`;
const refocus = (host, attr, key) => setTimeout(() => { const n = host && host.querySelector(`[${attr}="${key}"]`); if (n) n.focus(); }, 0);
const SCHEM = `<text class="pa-schem" x="8" y="14">Schematic: not to scale</text>`;

/* ---------- solar geometry and shading (pure, tested) ---------- */
PP.DAYS = { "Mar 21": 80, "Jun 21": 172, "Sep 21": 264, "Dec 21": 355 };
PP.solar = (lat, n, hour) => { const d = 23.45 * Math.sin(360 * (284 + n) / 365 * R), w = 15 * (hour - 12);
  const sa = Math.sin(lat * R) * Math.sin(d * R) + Math.cos(lat * R) * Math.cos(d * R) * Math.cos(w * R), alt = Math.asin(sa) / R;
  let ca = (Math.sin(alt * R) * Math.sin(lat * R) - Math.sin(d * R)) / (Math.cos(alt * R) * Math.cos(lat * R)); ca = Math.max(-1, Math.min(1, ca));
  const azS = Math.acos(ca) / R * (w < 0 ? -1 : 1); // degrees from south; negative = east (morning)
  return { decl: d, alt, azS, az: (180 + azS + 360) % 360 }; }; // az = compass bearing (0 = north, 90 = east)
PP.shade = (s) => { const sun = PP.solar(s.lat, PP.DAYS[s.day], s.hour), wallAz = s.orient, g = ((sun.az - wallAz + 540) % 360) - 180;
  if (sun.alt <= 0) return { sun, g, state: "night", frac: 1, hSh: s.h, wSh: s.w };
  if (Math.abs(g) >= 90) return { sun, g, state: "behind", frac: 1, hSh: s.h, wSh: s.w };
  const prof = Math.atan(Math.tan(sun.alt * R) / Math.cos(g * R)) / R, hSh = Math.min(s.h, s.oh * Math.tan(prof * R)), wSh = Math.min(s.w, s.fin * Math.abs(Math.tan(g * R)));
  const frac = 1 - (1 - hSh / s.h) * (1 - (s.fin > 0 ? wSh / s.w : 0));
  return { sun, g, prof, hSh, wSh, frac, state: "lit" }; };
PP.SHDEF = { lat: 42, day: "Jun 21", hour: 12, orient: 180, h: 6, w: 8, oh: 2.01, fin: 0 };
const shState = Object.assign({}, PP.SHDEF);
PP.shadeSvg = (s, r) => { const k = 20, x0 = 250, y0 = 80, H = s.h * k, W = s.w * k;
  const lit = r.state === "lit"; const shH = lit ? r.hSh * k : H, shW = lit && s.fin > 0 ? r.wSh * k : 0; const finSide = r.g > 0 ? "right" : "left";
  return `<svg viewBox="0 0 620 300" role="img" aria-label="Elevation of a ${s.w} by ${s.h} foot window facing ${s.orient} degrees with a ${s.oh} foot overhang${s.fin ? ` and ${s.fin} foot fins` : ""}. ${r.state === "night" ? "The sun is below the horizon." : r.state === "behind" ? "The sun is behind the wall, so the window is in its own shade." : `Shaded fraction ${Math.round(r.frac * 100)} percent.`}"><g class="dg-text" font-size="11">${SCHEM}
<rect x="${x0 - 40}" y="${y0 - 40}" width="${W + 80}" height="${H + 80}" class="dg-soft"/>
<rect x="${x0}" y="${y0}" width="${W}" height="${H}" class="pa-glass"/>
${lit ? `<rect x="${x0}" y="${y0}" width="${W}" height="${shH}" class="pp-shadow"/>${shW ? `<rect x="${finSide === "right" ? x0 + W - shW : x0}" y="${y0}" width="${shW}" height="${H}" class="pp-shadow"/>` : ""}` : `<rect x="${x0}" y="${y0}" width="${W}" height="${H}" class="pp-shadow"/>`}
<rect x="${x0 - 6}" y="${y0 - 8}" width="${W + 12}" height="8" fill="currentColor"/>${s.fin ? `<rect x="${x0 - 8}" y="${y0 - 8}" width="6" height="${H + 8}" fill="currentColor"/><rect x="${x0 + W + 2}" y="${y0 - 8}" width="6" height="${H + 8}" fill="currentColor"/>` : ""}
<text x="${x0 + W / 2}" y="${y0 + H + 58}" text-anchor="middle">${r.state === "night" ? "Sun below the horizon" : r.state === "behind" ? "Sun behind this wall: window self-shaded" : `${Math.round(r.frac * 100)}% of the window shaded`}</text>
<text x="20" y="60">Sun altitude ${n1(r.sun.alt)}°</text><text x="20" y="78">Sun bearing ${n0(r.sun.az)}°</text><text x="20" y="96">Wall faces ${s.orient}°</text>${lit ? `<text x="20" y="114">Angle to wall normal ${n1(r.g)}°</text><text x="20" y="132">Profile angle ${n1(r.prof)}°</text>` : ""}</g></svg>`; };
PP.renderShade = (el) => { const s = shState, r = PP.shade(s);
  const f = (k, t, step, u, min = 0, max = 99) => `<label class="ix-f"><span>${t}</span><input type="number" min="${min}" max="${max}" step="${step}" value="${s[k]}" data-ppsh="${k}"><em>${u}</em></label>`;
  el.innerHTML = `<div class="ix-h"><span class="eyebrow">Interactive · solar shading</span><h4>Solar shading simulator</h4><p class="muted">Simplified: solar time, a clear sky, an overhang and fins as long as needed, no reflected or diffuse light. Use a sun-path tool for design.</p></div>
<div class="ix-grid">${f("lat", "Latitude (north)", 1, "°", 0, 66)}<label class="ix-f"><span>Date</span><select data-ppsh="day">${Object.keys(PP.DAYS).map(d => `<option ${s.day === d ? "selected" : ""}>${d}</option>`).join("")}</select></label>${f("hour", "Solar time", 0.5, "h", 0, 24)}${f("orient", "Window faces (bearing)", 15, "° (180 = south)", 0, 359)}${f("h", "Window height", 0.5, "ft")}${f("w", "Window width", 0.5, "ft")}${f("oh", "Overhang depth", 0.25, "ft")}${f("fin", "Fin depth (each side)", 0.25, "ft")}</div>
<figure class="figure" tabindex="0" role="region" aria-label="Window shading">${PP.shadeSvg(s, r)}</figure>
<p class="pp-role">${r.state === "lit" ? `Overhang shades the top <b>${n2(r.hSh)} ft</b> (depth × tan profile angle = ${s.oh} × tan ${n1(r.prof)}°).${s.fin ? ` Each fin shades <b>${n2(r.wSh)} ft</b> of width on the sun side (fin × tan ${n1(Math.abs(r.g))}°).` : ""} Shaded fraction <b>${Math.round(r.frac * 100)}%</b>.` : r.state === "behind" ? "The sun is behind the wall plane: no direct sun reaches this window." : "Night."}</p>`; };

/* ---------- envelope calculator (pure, tested) ---------- */
PP.EDEF = { layers: [["Outside air film", 0.17], ["Cladding", 0.6], ["Continuous mineral wool, 2 in", 8.4], ["Exterior sheathing", 0.62], ["Steel stud cavity with R-19 batt (effective, example)", 7.1], ["Gypsum board", 0.45], ["Inside air film", 0.68]], winU: 0.30, wwr: 40, area: 1000, dT: 70 };
PP.env = (s) => { const Rt = s.layers.reduce((a, [, r]) => a + Number(r || 0), 0), Uw = Rt > 0 ? 1 / Rt : 0, f = s.wwr / 100, Uavg = (1 - f) * Uw + f * s.winU;
  return { Rt, Uw, Uavg, Qwall: Uw * s.area * s.dT, Qmix: Uavg * s.area * s.dT, Qwin: f * s.area * s.winU * s.dT, Qop: (1 - f) * s.area * Uw * s.dT, Reff: Uavg > 0 ? 1 / Uavg : 0 }; };
const eState = JSON.parse(JSON.stringify(PP.EDEF));
PP.renderEnv = (el) => { const s = eState, r = PP.env(s);
  el.innerHTML = `<div class="ix-h"><span class="eyebrow">Interactive · envelope</span><h4>Envelope performance calculator</h4><p class="muted">Steady-state conduction only (Q = U × A × ΔT). It ignores solar gain, air leakage, thermal mass and hourly weather, which energy modelling includes.</p></div>
<div class="scroll" tabindex="0" role="region" aria-label="Assembly layers"><table class="tbl pa-tbl"><thead><tr><th scope="col">Layer (outside to inside)</th><th scope="col">R (ft²·°F·h/Btu)</th></tr></thead><tbody>
${s.layers.map(([t, v], i) => `<tr><th scope="row">${esc(t)}</th><td><input type="number" min="0" step="0.1" value="${v}" data-ppe="r${i}" aria-label="${esc(t)} R-value"></td></tr>`).join("")}
<tr><th scope="row">Total R</th><td><b>${n2(r.Rt)}</b> → U = 1 ÷ R = <b>${n3(r.Uw)}</b> Btu/h·ft²·°F</td></tr></tbody></table></div>
<div class="ix-grid"><label class="ix-f"><span>Window U-factor</span><input type="number" min="0" step="0.01" value="${s.winU}" data-ppe="winU"><em>Btu/h·ft²·°F</em></label><label class="ix-f"><span>Window-to-wall ratio</span><input type="number" min="0" max="100" step="5" value="${s.wwr}" data-ppe="wwr"><em>%</em></label><label class="ix-f"><span>Gross wall area</span><input type="number" min="0" step="100" value="${s.area}" data-ppe="area"><em>sf</em></label><label class="ix-f"><span>Temperature difference</span><input type="number" min="0" step="5" value="${s.dT}" data-ppe="dT"><em>°F</em></label></div>
<table class="tbl pa-tbl"><tbody>
<tr><th scope="row">Opaque wall only</th><td>${n3(r.Uw)} × ${n0(s.area)} × ${s.dT} = <b>${n0(r.Qwall)} Btu/h</b></td></tr>
<tr><th scope="row">Area-weighted U with windows</th><td>${n2(1 - s.wwr / 100)} × ${n3(r.Uw)} + ${n2(s.wwr / 100)} × ${s.winU} = <b>${n3(r.Uavg)}</b> (effective R ${n1(r.Reff)})</td></tr>
<tr><th scope="row">Wall with windows</th><td><b>${n0(r.Qmix)} Btu/h</b>: windows ${n0(r.Qwin)} (${r.Qmix > 0 ? Math.round(r.Qwin / r.Qmix * 100) : 0}%), opaque wall ${n0(r.Qop)}</td></tr></tbody></table>
<p class="muted" style="font-size:var(--t-xs)">The steel-stud value is an example of an effective (derated) R-value: steel studs conduct heat around the batts, so a nominal R-19 performs far worse. Use published effective values or a thermal-bridging calculation for real assemblies.</p>`; };

/* ---------- events ---------- */
document.addEventListener("change", (e) => { const t = e.target; if (!t.dataset) return; const host = t.closest("[data-ppx]");
  if (t.dataset.ppsh) { const k = t.dataset.ppsh; shState[k] = k === "day" ? t.value : Math.max(0, Number(t.value) || 0); PP.renderShade(host); refocus(host, "data-ppsh", k); }
  else if (t.dataset.ppe) { const k = t.dataset.ppe; if (/^r\d$/.test(k)) eState.layers[Number(k.slice(1))][1] = Math.max(0, Number(t.value) || 0); else eState[k] = Math.max(0, Number(t.value) || 0); PP.renderEnv(host); refocus(host, "data-ppe", k); } });
const prevAfter = ARE.AFTER; ARE.AFTER = (h) => { if (prevAfter) prevAfter(h); [["shade", PP.renderShade], ["env", PP.renderEnv]].forEach(([k, f]) => document.querySelectorAll(`[data-ppx="${k}"]`).forEach(f)); };

/* ---------- drawings ---------- */
PP.sv = (w, d, h, fl) => { const A = w * d * fl, V = A * h, S = 2 * w * d + 2 * (w + d) * h * fl; return { A, S, V, ratio: S / V }; };
const cmp = [["Compact: 100 × 100 ft, 2 storeys", PP.sv(100, 100, 13, 2)], ["Long bar: 200 × 50 ft, 2 storeys", PP.sv(200, 50, 13, 2)], ["Spread: 200 × 100 ft, 1 storey", PP.sv(200, 100, 13, 1)]];
const compSvg = `<svg viewBox="0 0 660 230" role="img" aria-label="Three buildings of 20,000 square feet: ${cmp.map(([t, c]) => `${t}, envelope ${n0(c.S)} square feet, surface-to-volume ${c.ratio.toFixed(3)}`).join("; ")}."><g class="dg-text" font-size="11">
<rect x="40" y="60" width="100" height="100" class="dg-accent" opacity=".7"/><rect x="240" y="85" width="200" height="50" class="dg-accent" opacity=".7"/><rect x="470" y="60" width="160" height="80" class="dg-accent2"/>
${cmp.map(([t, c], i) => `<text x="${[90, 340, 550][i]}" y="185" text-anchor="middle">${t}</text><text x="${[90, 340, 550][i]}" y="203" text-anchor="middle" font-size="10">envelope ${n0(c.S)} sf · S/V ${c.ratio.toFixed(3)}</text>`).join("")}
<text x="20" y="34" font-weight="700">Same floor area, different envelope (roof + floor + walls, 13 ft floor-to-floor; plans, not to scale)</text></g></svg>`;
const crossSvg = `<svg viewBox="0 0 660 230" role="img" aria-label="Plan of a narrow room with windows on opposite walls, the inlet facing the prevailing breeze and a larger outlet on the leeward side; air crosses the room. Effective cross ventilation needs openings on two sides and a room depth of roughly five times the ceiling height or less."><g class="dg-text" font-size="11">${SCHEM}
<rect x="180" y="60" width="300" height="120" class="dg-soft" stroke="currentColor"/><rect x="176" y="100" width="8" height="40" class="pa-glass"/><rect x="476" y="90" width="8" height="60" class="pa-glass"/>
${[105, 120, 135].map(y => `<path d="M60,${y} H170" class="pp-arrow" marker-end="url(#ppB)"/><path d="M200,${y} C300,${y - 20} 380,${y + 20} 470,${y}" class="pp-arrow" fill="none" marker-end="url(#ppB)"/><path d="M490,${y} H600" class="pp-arrow" marker-end="url(#ppB)"/>`).join("")}
<text x="60" y="90">prevailing breeze</text><text x="180" y="200">inlet (windward)</text><text x="400" y="200">larger outlet (leeward)</text><text x="330" y="52" text-anchor="middle">room depth ≤ about 5 × ceiling height</text>
<defs><marker id="ppB" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="currentColor"/></marker></defs></g></svg>`;
const stackSvg = `<svg viewBox="0 0 660 270" role="img" aria-label="Section of a three-storey building with a central atrium. Cooler air enters low openings, is warmed, rises through the atrium and leaves through high vents. Flow grows with the height between inlets and outlets and with the inside-outside temperature difference."><g class="dg-text" font-size="11">${SCHEM}
<rect x="120" y="40" width="420" height="200" class="dg-soft" stroke="currentColor"/>${[107, 173].map(y => `<line x1="120" y1="${y}" x2="280" y2="${y}" class="dg-line"/><line x1="380" y1="${y}" x2="540" y2="${y}" class="dg-line"/>`).join("")}
<rect x="300" y="34" width="60" height="8" fill="currentColor"/><text x="370" y="30" font-size="10">high vents</text>
${[[80, 225, 200, 225, 300, 200, 320, 60], [580, 225, 460, 225, 360, 200, 340, 60]].map(([a, b, c, d, e, f, g, h]) => `<path d="M${a},${b} L${c},${d} Q${e},${f} ${g},${h}" class="pp-arrow" fill="none" marker-end="url(#ppC)"/>`).join("")}
<path d="M330,40 v-20" class="pp-arrow" marker-end="url(#ppC)"/><text x="40" y="220" font-size="10">cool air in</text><text x="560" y="220" font-size="10">cool air in</text><text x="330" y="140" text-anchor="middle">warm air rises in the atrium</text><text x="330" y="262" text-anchor="middle" font-size="10">taller stack and larger temperature difference → stronger flow</text>
<defs><marker id="ppC" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="currentColor"/></marker></defs></g></svg>`;
const daySvg = `<svg viewBox="0 0 660 252" role="img" aria-label="Section of a perimeter room with a 10 foot window head. Useful sidelight reaches about 15 feet into the room (1.5 times the head height); with a light shelf and high ceiling it can reach about 20 to 25 feet. Deeper zones need toplighting or electric light."><g class="dg-text" font-size="11">${SCHEM}
<line x1="60" y1="210" x2="620" y2="210" class="dg-line"/><line x1="60" y1="60" x2="620" y2="60" class="dg-line"/><rect x="56" y="70" width="8" height="140" class="pa-glass"/>
<rect x="64" y="110" width="60" height="5" fill="currentColor"/><text x="70" y="104" font-size="10">light shelf</text>
<rect x="64" y="200" width="${15 * 14}" height="10" class="pp-dz1"/><rect x="${64 + 15 * 14}" y="200" width="${10 * 14}" height="10" class="pp-dz2"/>
<text x="${64 + 7.5 * 14}" y="226" text-anchor="middle" font-size="10">daylight zone ≈ 1.5 × head height (15 ft)</text><text x="${64 + 20 * 14}" y="242" text-anchor="middle" font-size="10">to about 2–2.5 × with a light shelf</text>
${[[20, 80, 130, 210], [20, 95, 210, 210], [20, 70, 124, 113]].map(([a, b, c, d]) => `<path d="M${a},${b} L${c},${d}" class="pa-ray-s"/>`).join("")}<path d="M124,113 L330,60" class="pa-ray-s"/>
<text x="620" y="40" text-anchor="end" font-size="10">window head 10 ft above floor; rule of thumb</text></g></svg>`;
const bridgeSvg = `<svg viewBox="0 0 660 230" role="img" aria-label="Two wall sections compared. Left: insulation only between steel studs; each stud is a thermal bridge, and heat flows around the insulation, so a nominal R-19 behaves like about R-7. Right: the same wall with continuous insulation outside the studs; the bridges are covered and the effective R is close to the sum of the layers."><g class="dg-text" font-size="11">${SCHEM}
${[[60, false], [360, true]].map(([x, ci]) => `<rect x="${x}" y="40" width="${ci ? 40 : 0}" height="150" class="pp-ins"/>${[0, 1, 2].map(i => `<rect x="${x + (ci ? 44 : 0)}" y="${40 + i * 50}" width="90" height="46" class="pp-ins"/><rect x="${x + (ci ? 44 : 0)}" y="${86 + i * 50}" width="90" height="4" fill="currentColor"/>`).join("")}
${[60, 110, 160].map(y => `<path d="M${x + 200},${y + 28} H${x + (ci ? 140 : 96)}" class="pp-heat${ci ? " low" : ""}" marker-end="url(#ppD)"/>`).join("")}
<text x="${x + 80}" y="212" text-anchor="middle">${ci ? "Continuous insulation covers the studs" : "Insulation between studs only"}</text>`).join("")}
<text x="150" y="30" text-anchor="middle" font-size="10">studs bypass the batts: effective R falls sharply</text><text x="450" y="30" text-anchor="middle" font-size="10">effective R close to the sum of layers</text>
<defs><marker id="ppD" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="currentColor"/></marker></defs></g></svg>`;
const passSvg = `<svg viewBox="0 0 660 250" role="img" aria-label="Section of a direct-gain passive solar room at about 42 degrees north. South glazing under an overhang: low December sun (about 24.6 degrees at noon) passes under the overhang and warms a concrete floor that stores heat; high June sun (about 71.4 degrees) is blocked. Insulation and night shading keep the heat in."><g class="dg-text" font-size="11">${SCHEM}
<line x1="120" y1="200" x2="560" y2="200" class="dg-line"/><rect x="120" y="200" width="300" height="14" class="dg-hatch"/><text x="270" y="228" text-anchor="middle" font-size="10">thermal mass floor (stores heat)</text>
<rect x="414" y="80" width="8" height="120" class="pa-glass"/><rect x="414" y="74" width="80" height="6" fill="currentColor"/><rect x="120" y="74" width="300" height="6" fill="currentColor"/>
<path d="M640,${Math.round(90 - 146 * Math.tan(24.6 * R))} L${Math.round(494 - 110 / Math.tan(24.6 * R))},200" class="pa-ray-w"/><path d="M${494 + 60 / Math.tan(71.4 * R)},20 L494,80" class="pa-ray-s"/>
<text x="640" y="40" text-anchor="end" font-size="10">June noon 71.4°: blocked</text><text x="640" y="150" text-anchor="end" font-size="10">December noon 24.6°: admitted</text><text x="440" y="96" font-size="10">south</text></g></svg>`;

/* ---------- lessons ---------- */
const ex = PP.shade({ ...PP.SHDEF, day: "Sep 21", hour: 14, orient: 180, oh: 2, fin: 0 });
const ev = PP.env(PP.EDEF);
const en = L("ppd-envelope");
if (en) { en.body += `
<h3 id="ppe-calc">Comparing envelope options</h3>
<p>The opaque wall is rarely the weak point. Windows typically have U-factors five to ten times those of a well-insulated wall, so the window-to-wall ratio often decides conductive heat loss more than the wall insulation does. Thermal bridges, studs, slab edges, balconies and shelf angles, can halve the effective value of cavity insulation; continuous insulation outside the structure is the usual remedy.</p>
<figure class="figure lfig" id="ppe-bridge">${bridgeSvg}<figcaption>Thermal bridging through steel studs, and continuous insulation as the remedy.</figcaption></figure>
<div class="ppx ix" data-ppx="env"></div>
${WX({ title: "How much do the windows matter?", problem: "Compare conductive heat loss through 1,000 sf of wall with and without 40% glazing.", given: `Layers (R): air films 0.17 and 0.68; cladding 0.6; 2 in continuous mineral wool 8.4; sheathing 0.62; steel stud cavity with R-19 batt, effective 7.1 (example value); gypsum 0.45. Windows U 0.30. ΔT 70°F.`, required: "Total R, wall U, area-weighted U and heat loss in both cases.", assume: "Steady state; conduction only; no solar gain or air leakage.", method: "R in series adds; U = 1 ÷ R; area-weighted U = Σ(U × area share); Q = U × A × ΔT.",
  steps: [`R<sub>T</sub> = 0.17 + 0.6 + 8.4 + 0.62 + 7.1 + 0.45 + 0.68 = <b>${n2(ev.Rt)}</b>`, `U<sub>wall</sub> = 1 ÷ ${n2(ev.Rt)} = <b>${n3(ev.Uw)}</b>`, `Wall only: ${n3(ev.Uw)} × 1,000 × 70 = <b>${n0(ev.Qwall)} Btu/h</b>`, `With 40% glazing: U = 0.6 × ${n3(ev.Uw)} + 0.4 × 0.30 = <b>${n3(ev.Uavg)}</b>`, `Q = ${n3(ev.Uavg)} × 1,000 × 70 = <b>${n0(ev.Qmix)} Btu/h</b>, of which the windows carry ${n0(ev.Qwin)} (${Math.round(ev.Qwin / ev.Qmix * 100)}%)`],
  result: `About ${n0(ev.Qwall)} Btu/h for the solid wall and ${n0(ev.Qmix)} Btu/h with 40% glazing.`, interpret: "Forty percent glazing nearly triples conductive loss and the windows carry more than three quarters of it. Better glazing or less of it usually beats more wall insulation.",
  errors: "Adding U-factors instead of R-values; leaving out air films; using nominal instead of effective R for steel studs; area-weighting R-values instead of U-factors.",
  practice: "Energy codes set limits on both assembly U-factors and window area; trade-offs between them are tested with energy modelling, not this hand calculation." })}
<h3 id="ppe-shade">Shading by orientation</h3>
<p>An overhang's shading depends on the <b>profile angle</b>: the sun's altitude projected onto a plane square to the wall. On a south wall near noon the profile angle is close to the altitude and overhangs work well. As the sun moves round to the east or west the profile angle drops, and low morning and afternoon sun gets under the overhang; vertical fins or exterior blinds work better there.</p>
<div class="ppx ix" data-ppx="shade"></div>
${WX({ title: "A south overhang on a September afternoon", problem: "The 2 ft overhang over a 6 ft south window shades it fully at June noon. How much of the window does it shade on September 21 at 2 p.m. solar time?", given: "Latitude 42° N; window faces due south (180°); 6 ft high; 2 ft overhang at the head.", required: "Sun position, profile angle and shaded height.", assume: "Method in the tool: Cooper declination, solar time, no refraction.", method: "Compute altitude and azimuth; γ = sun azimuth − wall azimuth; tan p = tan α ÷ cos γ; shaded height = depth × tan p.",
  steps: [`Declination on Sep 21 (day 264) ≈ ${n1(ex.sun.decl)}°; hour angle = 15 × 2 = 30°`, `Altitude ≈ <b>${n1(ex.sun.alt)}°</b>; bearing ≈ ${n0(ex.sun.az)}° (γ = ${n1(ex.g)}° west of the wall normal)`, `Profile angle: tan p = tan ${n1(ex.sun.alt)}° ÷ cos ${n1(ex.g)}° → p ≈ <b>${n1(ex.prof)}°</b>`, `Shaded height = 2 × tan ${n1(ex.prof)}° ≈ <b>${n2(ex.hSh)} ft</b> of 6 ft`],
  result: `About ${Math.round(ex.frac * 100)}% of the window is shaded; the lower part receives direct sun.`, interpret: "An overhang sized for June noon lets in September afternoon sun, when cooling may still be needed. That is a design choice to make knowingly, and on west-facing glass the effect is much stronger.",
  errors: "Using the altitude instead of the profile angle; forgetting that solar time differs from clock time; assuming the overhang shades all day.",
  practice: "Check critical hours and months with a sun-path or energy tool for the real latitude, orientation and obstructions." })}`;
  en.mistakes = (en.mistakes || []).concat(["Adding U-factors in series instead of R-values.", "Ignoring thermal bridging when quoting a cavity insulation R-value.", "Using the sun's altitude where the profile angle is needed."]);
  en.minutes = Math.max(en.minutes || 0, 60); }
const si = L("ppd-siting");
if (si) { si.body += `
<h3 id="ppsi-climate">How climate shapes form</h3>
<p>Climate sets the first design moves. In cold climates, compact forms with less envelope per unit of floor area, south glazing with thermal mass, and shelter from winter winds reduce heating. In hot-dry climates, compact shaded forms, thermal mass and small openings help. In hot-humid climates, narrow plans open to breezes, deep shading and light construction help. Temperate climates allow most of these and need balance. These are tendencies, and the program, site and budget still decide.</p>
<figure class="figure lfig" id="ppsi-comp">${compSvg}<figcaption>Compactness: the same 20,000 sf with very different envelope areas.</figcaption></figure>
<p>The compact two-storey block has ${n0(cmp[0][1].S)} sf of envelope; the single-storey spread plan has ${n0(cmp[2][1].S)} sf, about ${Math.round((cmp[2][1].S / cmp[0][1].S - 1) * 100)}% more to insulate, build and maintain. Compactness is not the only goal: narrow plans give better daylight and natural ventilation. That trade-off, daylight and air against envelope area, is a classic PPD question.</p>
<figure class="figure lfig" id="ppsi-pass">${passSvg}<figcaption>Direct-gain passive solar heating: admit low winter sun, store it, block high summer sun.</figcaption></figure>
<figure class="figure lfig" id="ppsi-cross">${crossSvg}<figcaption>Cross ventilation: openings on two sides, a shallow plan.</figcaption></figure>
<figure class="figure lfig" id="ppsi-stack">${stackSvg}<figcaption>Stack ventilation: warm air rises and leaves high; height and temperature difference drive it.</figcaption></figure>
<figure class="figure lfig" id="ppsi-day">${daySvg}<figcaption>Sidelighting reaches about 1.5 times the window head height.</figcaption></figure>
<p><b>Thermal comfort</b> depends on air temperature, radiant temperature, humidity and air speed, and on people's activity and clothing (as in ASHRAE Standard 55). A cold window makes a warm room uncomfortable through radiant loss; a breeze makes a warm room comfortable. Passive design aims at comfort, not only at temperature.</p>`;
  si.mistakes = (si.mistakes || []).concat(["Treating compactness as always better: it reduces envelope but also daylight and natural ventilation.", "Expecting cross ventilation in deep plans or with openings on one side only."]);
  si.minutes = Math.max(si.minutes || 0, 50); }
})();
