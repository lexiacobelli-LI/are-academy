/* ============================================================
   Assessment validation (2026-12-10): exam-mode restrictions across routes and tabs.
   These are client-side restrictions in a study app, not exam security: anyone can
   clear browser storage or open developer tools. They keep honest practice honest.
   - While a timed exam is unfinished, study pages, references and the tutor are closed
     in every tab; only the exam (#quiz) and the exam list (#exams: resume or discard) open.
   - Leaving the exam screen and time with the window in the background are logged on the
     attempt and shown in its report; the clock keeps running while away.
   ============================================================ */
(function () {
const E = ARE.E, H = ARE.H;
const stored = () => { const s = H.session && H.session(); if (s) return s; try { return E.loadSession(); } catch (e) { return null; } };
const G = ARE.EXAMLOCK = { ALLOW: ["quiz", "exams"] };
G.active = () => { const s = stored(); return !!(s && s.mode === "exam" && !s.done); };
if (ARE.TUTOR && ARE.TUTOR.blocked) { const base = ARE.TUTOR.blocked; ARE.TUTOR.blocked = () => !!(base() || G.active()); }
const log = (k, v) => { const s = stored(); if (!s || s.mode !== "exam" || s.done) return; s.integ = s.integ || { leaves: 0, hidden: 0, hiddenMs: 0 }; if (k === "hiddenMs") s.integ.hiddenMs += v; else s.integ[k] = (s.integ[k] || 0) + 1; E.saveSession(s); };
G.guard = () => {
  const h = (location.hash || "#dashboard").slice(1).split("/")[0] || "dashboard";
  if (!G.active() || G.ALLOW.includes(h)) return false;
  log("leaves"); location.replace("#quiz");
  H.toast("An exam is in progress. Lessons, references and the tutor stay closed until you submit. To stop, use Quit (time keeps running) or discard it from Practice Exams.");
  return true;
};
window.addEventListener("hashchange", G.guard, true);
let hidAt = 0;
document.addEventListener("visibilitychange", () => { if (!G.active()) { hidAt = 0; return; } if (document.hidden) { hidAt = Date.now(); log("hidden"); } else if (hidAt) { log("hiddenMs", Date.now() - hidAt); hidAt = 0; } });
/* another tab started or finished an exam: re-check where this tab is */
window.addEventListener("storage", () => { if (G.active()) G.guard(); if (ARE.TUTOR && ARE.TUTOR.refresh) ARE.TUTOR.refresh(); });
setTimeout(G.guard, 0);
})();
