/* ============================================================
   XV: reusable exhibit viewer for case studies (practice and exam screens)
   Documents: a case's resources [{ id?, name, kind?, html | svg | src(pdf) }].
   Controls: document tabs, thumbnails, zoom (− / + / fit width / 100%), drag to pan,
   full screen, text search with next/previous, a draggable divider between exhibit and question.
   Zoom and scroll position are remembered per document for the session; the divider width
   is remembered as a preference. Keyboard (when the viewer has focus): + − 0, F, / to search.
   ============================================================ */
(function () {
const E = ARE.E, H = ARE.H, esc = H.esc;
const XV = ARE.XV = {};
let DRAG = null;
window.addEventListener("pointermove", (e) => { if (!DRAG) return; DRAG.cv.scrollLeft = DRAG.l - (e.clientX - DRAG.x); DRAG.cv.scrollTop = DRAG.t - (e.clientY - DRAG.y); });
window.addEventListener("pointerup", () => { if (DRAG) DRAG.cv.classList.remove("panning"); DRAG = null; });
const kindOf = (r) => r.kind || (r.src && /\.pdf/i.test(r.src) ? "pdf" : r.svg || /<svg/i.test(r.html || "") ? "drawing" : /<table/i.test(r.html || "") ? "table" : "text");
const ICON = { drawing: "▱", table: "▦", text: "≡", pdf: "⎙" };
XV.label = (c, i) => { const r = c.resources[i]; return (r.id || "EX-" + String(i + 1).padStart(2, "0")); };
const st = (s) => { s.xv = s.xv || { tab: s.resTab || 0, z: {}, y: {}, x: {}, thumbs: false, q: "" }; return s.xv; };

XV.render = (c, s) => {
  const v = st(s), i = Math.min(v.tab, c.resources.length - 1), r = c.resources[i], k = kindOf(r), z = v.z[i] || 1;
  const body = k === "pdf" ? `<object data="${esc(r.src)}" type="application/pdf" class="xv-pdf" aria-label="${esc(r.name)}"><p><a href="${esc(r.src)}" target="_blank" rel="noopener">Open ${esc(r.name)}</a></p></object>` : (r.svg || r.html);
  return `<aside class="panel case-res xv ${v.full ? "xv-full" : ""}" aria-label="Case exhibits" tabindex="-1" data-xv>
<div class="xv-head"><span class="eyebrow">Case study</span><h3>${esc(c.title)}</h3>${v.full ? "" : `<p class="muted xv-brief">${esc(c.brief)}</p>`}</div>
<div class="xv-tabs" role="tablist" aria-label="Exhibits">${c.resources.map((x, j) => `<button role="tab" aria-selected="${j === i}" class="${j === i ? "on" : ""}" data-act="xvtab" data-i="${j}" title="${esc(x.name)}"><span class="xv-id">${esc(XV.label(c, j))}</span> ${esc(x.name)}</button>`).join("")}</div>
${v.thumbs ? `<div class="xv-thumbs" role="list">${c.resources.map((x, j) => `<button role="listitem" class="xv-th ${j === i ? "on" : ""}" data-act="xvtab" data-i="${j}" aria-label="${esc(XV.label(c, j) + " " + x.name)}"><span class="xv-ti">${ICON[kindOf(x)]}</span><span class="xv-tn">${esc(XV.label(c, j))}</span><span class="xv-tt">${esc(x.name)}</span></button>`).join("")}</div>` : ""}
<div class="xv-tools" role="toolbar" aria-label="Exhibit tools">
<button class="xv-b" data-act="xvzoom" data-d="-1" aria-label="Zoom out">−</button><span class="xv-z mono" aria-live="polite">${Math.round(z * 100)}%</span><button class="xv-b" data-act="xvzoom" data-d="1" aria-label="Zoom in">+</button>
<button class="xv-b" data-act="xvzoom" data-d="fit" title="Fit width">Fit</button><button class="xv-b" data-act="xvzoom" data-d="1to1" title="Actual size">100%</button>
<button class="xv-b ${v.thumbs ? "on" : ""}" data-act="xvthumbs" aria-pressed="${!!v.thumbs}" title="Thumbnails">▦</button>
<button class="xv-b" data-act="xvfull" aria-pressed="${!!v.full}" title="Full screen">${v.full ? "Exit full screen" : "⤢"}</button>
${k !== "pdf" ? `<span class="xv-search"><input type="search" id="xvq" value="${esc(v.q || "")}" placeholder="Search exhibit" aria-label="Search this exhibit"><button class="xv-b" data-act="xvfind" data-d="-1" aria-label="Previous match">‹</button><button class="xv-b" data-act="xvfind" data-d="1" aria-label="Next match">›</button><span class="xv-hits muted mono" aria-live="polite"></span></span>` : ""}
</div>
<div class="xv-canvas" data-xvc data-i="${i}" tabindex="0" aria-label="${esc(XV.label(c, i) + " " + r.name)}"><div class="xv-page xv-${k}" style="transform:scale(${z});transform-origin:0 0;width:${100 / z}%">${body}</div></div>
<div class="xv-foot muted">${esc(XV.label(c, i))} · ${esc(r.name)} · ${k}${r.note ? " · " + esc(r.note) : ""}</div></aside>`;
};

/* restore position, search marks, pan and divider after each render */
XV.bind = (root) => {
  const box = (root || document).querySelector("[data-xv]"); if (!box) return;
  const s = H.session(); if (!s) return; const v = st(s), cv = box.querySelector("[data-xvc]"), i = +cv.dataset.i;
  cv.scrollTop = v.y[i] || 0; cv.scrollLeft = v.x[i] || 0;
  let t = null; cv.addEventListener("scroll", () => { clearTimeout(t); t = setTimeout(() => { v.y[i] = cv.scrollTop; v.x[i] = cv.scrollLeft; E.saveSession(s); }, 250); }, { passive: true });
  // drag to pan (one set of window listeners for the whole app, see below)
  cv.addEventListener("pointerdown", (e) => { if (e.button !== 0 || e.target.closest("a,button,input,.hs")) return; DRAG = { cv, x: e.clientX, y: e.clientY, l: cv.scrollLeft, t: cv.scrollTop }; cv.classList.add("panning"); });
  // keyboard
  box.addEventListener("keydown", (e) => { if (e.target.id === "xvq") { if (e.key === "Enter") { e.preventDefault(); XV.find(e.shiftKey ? -1 : 1); } return; }
    if (e.key === "+" || e.key === "=") { e.preventDefault(); XV.zoom(1); } else if (e.key === "-") { e.preventDefault(); XV.zoom(-1); } else if (e.key === "0") { e.preventDefault(); XV.zoom("1to1"); } else if (e.key === "f" || e.key === "F") { e.preventDefault(); XV.full(); } else if (e.key === "/") { e.preventDefault(); const q = box.querySelector("#xvq"); if (q) q.focus(); } });
  const q = box.querySelector("#xvq"); if (q) q.addEventListener("input", () => { v.q = q.value; v.hit = 0; XV.mark(box); });
  XV.mark(box);
  // resizable divider between exhibit and question (desktop)
  const quiz = box.closest(".quiz, .ex-split"); if (quiz && !quiz.querySelector(".xv-split") && window.innerWidth > 980) {
    const w = (E.S.ui && E.S.ui.xvW) || 46; quiz.style.setProperty("--xv-w", w + "%");
    const hnd = document.createElement("div"); hnd.className = "xv-split"; hnd.setAttribute("role", "separator"); hnd.setAttribute("aria-orientation", "vertical"); hnd.setAttribute("aria-label", "Resize exhibit panel"); hnd.setAttribute("aria-valuemin", "25"); hnd.setAttribute("aria-valuemax", "70"); hnd.setAttribute("aria-valuenow", String(Math.round(w))); hnd.setAttribute("aria-valuetext", "Exhibit panel " + Math.round(w) + "% of width"); hnd.tabIndex = 0;
    const setV = (v) => { hnd.setAttribute("aria-valuenow", String(Math.round(v))); hnd.setAttribute("aria-valuetext", "Exhibit panel " + Math.round(v) + "% of width"); };
    box.after(hnd);
    let d0 = null;
    hnd.addEventListener("pointerdown", (e) => { d0 = { x: e.clientX, w: box.getBoundingClientRect().width, W: quiz.getBoundingClientRect().width }; hnd.setPointerCapture(e.pointerId); });
    hnd.addEventListener("pointermove", (e) => { if (!d0) return; const nw = Math.max(25, Math.min(70, (d0.w + e.clientX - d0.x) / d0.W * 100)); quiz.style.setProperty("--xv-w", nw + "%"); setV(nw); });
    hnd.addEventListener("pointerup", () => { if (!d0) return; d0 = null; E.S.ui = E.S.ui || {}; E.S.ui.xvW = parseFloat(quiz.style.getPropertyValue("--xv-w")); E.save(); });
    hnd.addEventListener("keydown", (e) => { if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return; const cur = parseFloat(quiz.style.getPropertyValue("--xv-w")) || 46; const nw = Math.max(25, Math.min(70, cur + (e.key === "ArrowRight" ? 3 : -3))); quiz.style.setProperty("--xv-w", nw + "%"); setV(nw); E.S.ui = E.S.ui || {}; E.S.ui.xvW = nw; E.save(); });
  }
};
/* search: highlight matches in text nodes of the current exhibit */
XV.mark = (box) => {
  const s = H.session(); const v = st(s); const page = box.querySelector(".xv-page"); if (!page) return;
  page.querySelectorAll("mark.xv-hit").forEach(m => m.replaceWith(document.createTextNode(m.textContent))); page.normalize();
  const hits = box.querySelector(".xv-hits"); const q = (v.q || "").trim();
  if (!q) { if (hits) hits.textContent = ""; return; }
  const rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), nodes = [];
  const w = document.createTreeWalker(page, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (rx.test(n.nodeValue)) nodes.push(n), rx.lastIndex = 0;
  nodes.forEach(node => { const f = document.createDocumentFragment(); let last = 0, m; rx.lastIndex = 0; const tx = node.nodeValue;
    while ((m = rx.exec(tx))) { f.appendChild(document.createTextNode(tx.slice(last, m.index))); const mk = document.createElement("mark"); mk.className = "xv-hit"; mk.textContent = m[0]; f.appendChild(mk); last = m.index + m[0].length; }
    f.appendChild(document.createTextNode(tx.slice(last))); node.replaceWith(f); });
  const all = page.querySelectorAll("mark.xv-hit"); v.hit = Math.min(v.hit || 0, Math.max(0, all.length - 1));
  if (hits) hits.textContent = all.length ? `${v.hit + 1} of ${all.length}` : "no matches";
  if (all.length) { all[v.hit].classList.add("cur"); all[v.hit].scrollIntoView({ block: "nearest", inline: "nearest" }); }
};
XV.find = (d) => { const s = H.session(), v = st(s), box = document.querySelector("[data-xv]"); const n = box ? box.querySelectorAll("mark.xv-hit").length : 0; if (!n) return; v.hit = ((v.hit || 0) + d + n) % n; XV.mark(box); };
XV.zoom = (d) => {
  const s = H.session(), v = st(s), i = v.tab, cur = v.z[i] || 1;
  const steps = [0.5, 0.67, 0.8, 1, 1.25, 1.5, 2, 2.5, 3];
  let nz = cur;
  if (d === "fit" || d === "1to1") nz = 1;
  else { const k = steps.findIndex(x => x >= cur - 0.001); nz = steps[Math.max(0, Math.min(steps.length - 1, k + (+d)))]; }
  v.z[i] = nz; E.saveSession(s); H.rerender();
};
XV.full = () => { const s = H.session(), v = st(s); v.full = !v.full; E.saveSession(s); H.rerender(); };
Object.assign(ARE.ACTS, {
  xvtab: (t) => { const s = H.session(), v = st(s); v.tab = +t.dataset.i; s.resTab = v.tab; E.saveSession(s); H.rerender(); },
  xvzoom: (t) => XV.zoom(t.dataset.d === "fit" || t.dataset.d === "1to1" ? t.dataset.d : +t.dataset.d),
  xvthumbs: () => { const s = H.session(), v = st(s); v.thumbs = !v.thumbs; E.saveSession(s); H.rerender(); },
  xvfull: () => XV.full(),
  xvfind: (t) => XV.find(+t.dataset.d),
  xvopen: (t) => { const s = H.session(), v = st(s); v.tab = +t.dataset.i; s.resTab = v.tab; E.saveSession(s); H.rerender(); }
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { const s = H.session && H.session(); if (s && s.xv && s.xv.full) XV.full(); } });
const prevAfter = ARE.AFTER;
ARE.AFTER = (h) => { if (prevAfter) prevAfter(h); if (h === "quiz") XV.bind(document.getElementById("main")); };
})();
