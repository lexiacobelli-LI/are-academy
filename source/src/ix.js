/* ============================================================
   IX: reusable instructional components for lessons (Phase 2)
   A lesson places <div class="ix" data-ix="TYPE" data-key="KEY"></div> inside its body;
   the component's content lives in ARE.IXDATA[KEY]. Every component has a written
   equivalent, works by keyboard, and has a specific teaching job:
     relations  contractual relationship diagram with method tabs and toggleable layers
     decision   scenario exercise with feedback on every choice
     steps      worked example revealed one step at a time
     calc       calculator registered in ARE.IXCALC (outputs validated by tests)
   ============================================================ */
(function () {
const E = ARE.E;
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const IX = ARE.IX = {}; ARE.IXDATA = ARE.IXDATA || {}; ARE.IXCALC = ARE.IXCALC || {};
const lessonId = () => (location.hash.match(/^#lesson-(.+)$/) || [])[1] || null;
const memory = (key) => { const id = lessonId(); if (!id) return {}; const st = E.S.lessons[id] = E.S.lessons[id] || {}; st.ix = st.ix || {}; return st.ix; };

/* ---------- relations: who contracts with whom, who advises, who carries which risk ---------- */
const LAYERS = [["contract", "Contracts"], ["advice", "Advice & communication"], ["price", "Construction price risk"], ["design", "Design responsibility to the owner"]];
function relSvg(m, on) {
  const W = 560, H = 304, bw = 150, bh = 40;
  const N = {}; m.nodes.forEach(n => N[n.id] = n);
  const c = (n) => [n.x + bw / 2, n.y + bh / 2];
  const edge = (e, i) => {
    if (!on[e.kind === "contract" ? "contract" : "advice"]) return "";
    const [x1, y1] = c(N[e.a]), [x2, y2] = c(N[e.b]);
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    return `<g class="rx-e rx-${e.kind}" tabindex="0" role="button" data-rx="e${i}" aria-label="${esc(e.label || (N[e.a].label + " to " + N[e.b].label))}">
<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="rx-hit"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="rx-ln"/>
${e.label ? `<rect x="${mx - e.label.length * 3.4 - 6}" y="${my - 10}" width="${e.label.length * 6.8 + 12}" height="20" rx="3" class="rx-lb"/><text x="${mx}" y="${my + 4}" text-anchor="middle" class="rx-lt">${esc(e.label)}</text>` : ""}</g>`;
  };
  const node = (n) => {
    const price = on.price && (m.price || []).includes(n.id), design = on.design && (m.design || []).includes(n.id);
    return `<g class="rx-n ${n.main ? "main" : ""} ${price ? "has-price" : ""} ${design ? "has-design" : ""} ${n.opt ? "opt" : ""}" tabindex="0" role="button" data-rx="${n.id}" aria-label="${esc(n.label)}">
<rect x="${n.x}" y="${n.y}" width="${bw}" height="${bh}" rx="4"/><text x="${n.x + bw / 2}" y="${n.y + (n.sub ? 17 : 25)}" text-anchor="middle">${esc(n.label)}</text>${n.sub ? `<text x="${n.x + bw / 2}" y="${n.y + 32}" text-anchor="middle" class="rx-sub">${esc(n.sub)}</text>` : ""}
${price ? `<g class="rx-tag price"><rect x="${n.x + bw - 54}" y="${n.y - 19}" width="58" height="18" rx="9"/><text x="${n.x + bw - 25}" y="${n.y - 6}" text-anchor="middle">$ risk</text></g>` : ""}
${design ? `<g class="rx-tag design"><rect x="${n.x - 4}" y="${n.y - 19}" width="58" height="18" rx="9"/><text x="${n.x + 25}" y="${n.y - 6}" text-anchor="middle">design</text></g>` : ""}</g>`;
  };
  return `<svg viewBox="0 0 ${W} ${H}" class="rx-svg" role="group" aria-label="${esc(m.label)}: contract relationships. Select a party or a line for details.">${m.edges.map(edge).join("")}${m.nodes.map(node).join("")}</svg>`;
}
function relations(el, d, key) {
  const mem = memory(key);
  let cur = mem.rel && d.methods.some(x => x.id === mem.rel) ? mem.rel : d.methods[0].id;
  const on = { contract: true, advice: true, price: false, design: false };
  const draw = () => {
    const m = d.methods.find(x => x.id === cur);
    el.innerHTML = `<div class="ix-head"><span class="eyebrow">${esc(d.eyebrow || "Interactive diagram")}</span><b>${esc(d.title)}</b></div>
<div class="rx-tabs" role="tablist" aria-label="Delivery method">${d.methods.map(x => `<button role="tab" aria-selected="${x.id === cur}" class="chip ${x.id === cur ? "on" : ""}" data-rxm="${x.id}">${esc(x.label)}</button>`).join("")}</div>
<div class="rx-layers" role="group" aria-label="Layers">${LAYERS.map(([k, t]) => `<label class="rx-l rx-l-${k}"><input type="checkbox" data-rxl="${k}" ${on[k] ? "checked" : ""}> ${t}</label>`).join("")}</div>
<div class="rx-fig">${relSvg(m, on)}</div><p class="rx-hint muted">Scroll sideways to see the whole diagram.</p>
<div class="rx-info" aria-live="polite"><span class="muted">Select a party or a line to see what it means.</span></div>
<div class="rx-words"><span class="eyebrow">In words</span><p>${m.words}</p></div>`;
    el.querySelectorAll("[data-rxm]").forEach(b => b.addEventListener("click", () => { cur = b.dataset.rxm; mem.rel = cur; draw(); }));
    el.querySelectorAll("[data-rxl]").forEach(i => i.addEventListener("change", () => { on[i.dataset.rxl] = i.checked; draw(); }));
    const info = el.querySelector(".rx-info");
    el.querySelectorAll("[data-rx]").forEach(g => {
      const show = () => {
        el.querySelectorAll("[data-rx]").forEach(x => x.classList.toggle("on", x === g));
        const id = g.dataset.rx, item = id[0] === "e" && /^e\d+$/.test(id) ? m.edges[+id.slice(1)] : m.nodes.find(n => n.id === id);
        if (!item) return;
        const title = item.label && item.a ? item.label : item.label + (item.sub ? " · " + item.sub : "");
        const extra = [];
        if (!item.a && (m.price || []).includes(item.id)) extra.push("<b>$ risk:</b> " + esc(m.priceWhy || ""));
        if (!item.a && (m.design || []).includes(item.id)) extra.push("<b>Design:</b> " + esc(m.designWhy || ""));
        info.innerHTML = `<b>${esc(title)}</b><p>${item.tip}</p>${extra.length ? `<p class="muted" style="font-size:var(--t-sm)">${extra.join("<br>")}</p>` : ""}`;
      };
      g.addEventListener("click", show);
      g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(); } });
    });
  };
  draw();
}

/* ---------- decision: a realistic scenario with feedback on every choice ---------- */
function decision(el, d, key) {
  const mem = memory(key);
  const draw = (pick) => {
    const done = pick !== undefined && pick !== null;
    el.innerHTML = `<div class="ix-head"><span class="eyebrow">${esc(d.eyebrow || "Scenario")}</span><b>${esc(d.title)}</b></div>
<p class="dx-prompt">${d.prompt}</p>
<div class="dx-opts" role="group" aria-label="Choices">${d.options.map((o, i) => `<button class="dx-o ${done ? (o.best ? "best" : i === pick ? "miss" : "") : ""} ${i === pick ? "me" : ""}" data-dx="${i}" ${done ? "aria-disabled=\"true\"" : ""}><span class="dx-k">${String.fromCharCode(65 + i)}</span><span>${o.t}</span></button>`).join("")}</div>
${done ? `<div class="dx-fb ${d.options[pick].best ? "good" : "bad"}" role="status"><b>${d.options[pick].best ? "Best choice." : "Not the best choice."}</b> ${d.options[pick].fb}</div>
<details class="dx-all"><summary>Why each choice is right or wrong</summary><ul>${d.options.map((o, i) => `<li><b>${String.fromCharCode(65 + i)}${o.best ? " (best)" : ""}.</b> ${o.fb}</li>`).join("")}</ul></details>
${d.takeaway ? `<p class="dx-take"><b>Principle:</b> ${d.takeaway}</p>` : ""}<button class="btn small ghost" data-dxr>Try again</button>` : ""}`;
    if (!done) el.querySelectorAll("[data-dx]").forEach(b => b.addEventListener("click", () => { const i = +b.dataset.dx; mem[key] = i; E.save(); draw(i); }));
    const r = el.querySelector("[data-dxr]"); if (r) r.addEventListener("click", () => { delete mem[key]; E.save(); draw(null); });
  };
  draw(mem[key]);
}

/* ---------- steps: a worked example revealed one step at a time ---------- */
function steps(el, d) {
  let n = 0;
  const draw = () => {
    el.innerHTML = `<div class="ix-head"><span class="eyebrow">${esc(d.eyebrow || "Worked example")}</span><b>${esc(d.title)}</b></div>
<p>${d.setup}</p><ol class="st-list">${d.steps.slice(0, n).map(s => `<li><b>${s.t}</b><div>${s.html}</div></li>`).join("")}</ol>
${n < d.steps.length ? `<div class="row"><button class="btn small primary" data-stn>${n ? "Next step" : "Start: step 1"}</button><button class="btn small ghost" data-sta>Show all steps</button><span class="muted" style="font-size:var(--t-xs)">Try each step yourself before revealing it.</span></div>` : (d.result ? `<p class="st-res"><b>Result:</b> ${d.result}</p>` : "")}`;
    const a = el.querySelector("[data-stn]"); if (a) a.addEventListener("click", () => { n++; draw(); });
    const b = el.querySelector("[data-sta]"); if (b) b.addEventListener("click", () => { n = d.steps.length; draw(); });
  };
  draw();
}

/* ---------- calc: sliders feeding a validated calculation ---------- */
const fmt = (v, d = 0) => (Math.round(v * 10 ** d) / 10 ** d).toLocaleString(undefined, { minimumFractionDigits: d, maximumFractionDigits: d });
function calc(el, d, key) {
  const C = ARE.IXCALC[d.calc]; if (!C) return;
  const v = {}; C.inputs.forEach(i => v[i.k] = i.v);
  el.innerHTML = `<div class="ix-head"><span class="eyebrow">${esc(d.eyebrow || "Interactive calculation")}</span><b>${esc(d.title)}</b></div>${d.intro ? `<p>${d.intro}</p>` : ""}
<div class="cx-in">${C.inputs.map(i => `<label class="slider"><span>${esc(i.t)} <b class="mono" data-cv="${i.k}"></b></span><input type="range" min="${i.min}" max="${i.max}" step="${i.step}" value="${i.v}" data-ck="${i.k}" aria-label="${esc(i.t)}"></label>`).join("")}</div>
<div class="cx-out" aria-live="polite"></div>`;
  const run = () => {
    C.inputs.forEach(i => { const b = el.querySelector(`[data-cv="${i.k}"]`); if (b) b.textContent = i.show ? i.show(v[i.k]) : fmt(v[i.k], i.dec || 0); });
    el.querySelector(".cx-out").innerHTML = C.render(C.compute(v), v, fmt);
  };
  el.querySelectorAll("[data-ck]").forEach(i => i.addEventListener("input", () => { v[i.dataset.ck] = +i.value; run(); }));
  run();
}

IX.types = { relations, decision, steps, calc };
IX.mount = (root) => {
  (root || document).querySelectorAll(".ix[data-ix]:not([data-ready])").forEach(el => {
    const t = IX.types[el.dataset.ix], d = ARE.IXDATA[el.dataset.key];
    el.setAttribute("data-ready", "1");
    if (!t || !d) { el.innerHTML = ""; return; }
    try { t(el, d, el.dataset.key); } catch (e) { console.warn("ix", e); }
  });
};

/* ---------- fee and profitability: the same project under three compensation methods ---------- */
ARE.IXCALC.feeprofit = {
  inputs: [
    { k: "h", t: "Hours in the work plan", min: 200, max: 3000, step: 50, v: 1000 },
    { k: "o", t: "Actual hours vs. plan", min: -30, max: 60, step: 5, v: 0, show: (x) => (x > 0 ? "+" : "") + x + "%" },
    { k: "s", t: "Average direct salary ($/h)", min: 25, max: 80, step: 1, v: 40, show: (x) => "$" + x },
    { k: "oh", t: "Overhead rate", min: 1, max: 2.5, step: 0.05, v: 1.6, dec: 2 },
    { k: "m", t: "Hourly billing multiplier on salary", min: 2, max: 4, step: 0.05, v: 3, dec: 2 },
    { k: "f", t: "Stipulated sum, also used as the hourly cap ($)", min: 20000, max: 500000, step: 5000, v: 120000, show: (x) => "$" + fmt(x) }
  ],
  compute: (v) => {
    const hours = v.h * (1 + v.o / 100), dl = hours * v.s, oh = dl * v.oh, cost = dl + oh;
    const col = (rev) => ({ rev, dl, oh, profit: rev - cost, pct: rev ? (rev - cost) / rev : 0, mult: dl ? rev / dl : 0 });
    return { hours, dl, oh, cost, be: 1 + v.oh, lump: col(v.f), hourly: col(dl * v.m), capped: col(Math.min(dl * v.m, v.f)), capHit: dl * v.m > v.f };
  },
  render: (r, v, fmt) => {
    const $ = (x) => (x < 0 ? "−$" : "$") + fmt(Math.abs(x));
    const cols = [["Stipulated sum", r.lump], ["Hourly (multiple of salary)", r.hourly], ["Hourly with a not-to-exceed cap", r.capped]];
    const row = (t, f, cls) => `<tr><th scope="row">${t}</th>${cols.map(([, c]) => `<td class="mono ${cls ? cls(c) : ""}">${f(c)}</td>`).join("")}</tr>`;
    const loss = (c) => c.profit < 0 ? "neg" : "";
    const verdict = v.o > 0
      ? `The plan ran ${v.o}% over. Under the stipulated sum the firm absorbs the extra hours${r.lump.profit < 0 ? " and loses money" : ""}. Billed hourly, the owner pays for them${r.capHit ? `; with the cap, billing stops at ${$(v.f)} and the firm absorbs the rest unless the owner authorizes more` : ""}.`
      : v.o < 0 ? `The plan ran ${-v.o}% under. The stipulated sum keeps the savings as profit; hourly billing passes them to the owner.`
      : `On plan. Compare the effective multiplier with the break-even multiplier of ${fmt(r.be, 2)}: below it, the firm loses money even before profit.`;
    return `<div class="scroll"><table class="tbl cx-tbl"><thead><tr><th></th>${cols.map(([t]) => `<th scope="col">${t}</th>`).join("")}</tr></thead><tbody>
${row("Revenue (fee billed)", c => $(c.rev))}
${row("Direct labor (" + fmt(r.hours) + " h × $" + v.s + ")", c => $(c.dl))}
${row("Overhead (× " + fmt(v.oh, 2) + ")", c => $(c.oh))}
${row("Profit or loss", c => $(c.profit), loss)}
${row("Profit as % of revenue", c => fmt(c.pct * 100, 1) + "%", loss)}
${row("Effective multiplier", c => fmt(c.mult, 2))}
</tbody></table></div>
<p class="cx-note"><b>Break-even multiplier</b> = 1 + overhead rate = <b>${fmt(r.be, 2)}</b>. ${verdict}</p>`;
  }
};

const prevAfter = ARE.AFTER;
ARE.AFTER = (h) => { if (prevAfter) prevAfter(h); if (h && h.startsWith("lesson-")) IX.mount(document.getElementById("main")); };
})();
