/* ============================================================
   P1 (Phase 1 QA fixes): in-page search action; keyboard access to scrollable regions.
   ============================================================ */
(function () {
const H = ARE.H;
ARE.ACTS = ARE.ACTS || {};
ARE.ACTS.psearch = () => { const i = document.getElementById("psearch"); H.UI.gs = i ? i.value : ""; H.rerender(); };
/* WCAG 2.1.1: a scrollable region with no focusable content must itself be focusable */
const prevAfter = ARE.AFTER;
ARE.AFTER = (h) => {
  if (prevAfter) prevAfter(h);
  requestAnimationFrame(() => Array.from(document.querySelectorAll("#main .scroll, #main .xv-canvas, #main table, #main pre, #main figure, #main .figure")).filter(el => el.matches(".scroll, .xv-canvas") || (/(auto|scroll)/.test(getComputedStyle(el).overflowX + getComputedStyle(el).overflowY) && (el.scrollWidth > el.clientWidth + 2 || el.scrollHeight > el.clientHeight + 2))).forEach(el => {
    if (el.hasAttribute("tabindex")) return;
    {
      if (!el.querySelector("a[href],button,input,select,textarea,[tabindex]")) { el.tabIndex = 0; if (!el.getAttribute("role")) el.setAttribute("role", "region"); if (!el.getAttribute("aria-label")) { const t = el.closest("section,details,.panel"); const hh = t && t.querySelector("h2,h3,summary"); el.setAttribute("aria-label", (hh ? hh.textContent.trim().slice(0, 60) + ": " : "") + "scrollable content"); } }
    }
  }));
};
})();
/* ---------- dashboard: accuracy, retention, exam practice (kept separate from competency) ---------- */
(function () {
const E = ARE.E, H = ARE.H, esc = H.esc;
const P1 = ARE.P1 = ARE.P1 || {};
const DAY = 864e5;
P1.accuracy = (days) => { const from = Date.now() - (days || 30) * DAY; const a = E.S.attempts.filter(x => x.t >= from && !x.as && !x.dup && E.QMAP[x.q] && !E.QMAP[x.q].ai && !String(x.q).startsWith("ai-")); return { n: a.length, ok: a.filter(x => x.ok).length }; };
P1.retention = () => { const c = E.S.cret || {}, k = Object.keys(c).filter(id => ARE.CONCEPTS && ARE.CONCEPTS[id]); const due = k.filter(id => c[id].due <= Date.now()).length; return { tracked: k.length, due }; };
P1.exams = () => { const r = E.S.results.filter(x => x.mode === "exam" || x.form || x.mode === "official"); const last = r[r.length - 1]; return { n: r.length, last }; };
P1.measures = () => {
  const a = P1.accuracy(30), rt = P1.retention(), ex = P1.exams(), ed = (E.examDates ? E.examDates() : [])[0];
  const box = (v, t, sub, href) => `<a class="pm-sub" href="${href}"><b>${v}</b><span>${t}</span><small class="muted">${sub}</small></a>`;
  return `<div class="pm-row" aria-label="Other measures">
${box(a.n ? Math.round(a.ok / a.n * 100) + "%" : "—", "Accuracy, last 30 days", a.n ? `${a.ok} of ${a.n} independent answers` : "No independent answers yet", "#analytics")}
${box(rt.tracked ? rt.due : "—", "Retention reviews due", rt.tracked ? `${rt.tracked} concept${rt.tracked === 1 ? "" : "s"} tracked` : "Starts after concept questions", "#today")}
${box(ex.n, "Practice exams taken", ex.last ? `Last: ${ex.last.correct}/${ex.last.n} raw, ${H.fmtDate(ex.last.t)}` : "None yet", "#exams")}
${box(ed ? ed.days + " d" : "—", "Next exam", ed ? `${ARE.DIV[ed.div].code} on ${esc(ed.date)}` : "No exam date set", "#planner")}
</div>`;
};
})();
/* WCAG 4.1.2: an <svg role="img"> hides its children from assistive technology, so a diagram with
   focusable steps inside must be a labelled group instead (found on the PjM approvals timeline). */
(function () {
const prev = ARE.AFTER;
ARE.AFTER = (h) => { if (prev) prev(h); requestAnimationFrame(() => document.querySelectorAll('#main svg[role="img"]').forEach(svg => { if (svg.querySelector('a[href], button, [tabindex]:not([tabindex="-1"])')) svg.setAttribute("role", "group"); })); };
})();
