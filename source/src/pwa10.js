/* ============================================================
   PWA10 (Phase 10): offline notice, update notice (never forced during an exam),
   one tab per active exam.
   ============================================================ */
(function () {
const E = ARE.E, H = ARE.H, esc = H.esc;
/* a tab keeps its identity across reloads (sessionStorage is per tab), so a refresh is not "another tab" */
const tabId = (() => { try { let t = sessionStorage.getItem("are-tab"); if (!t) { t = Math.random().toString(36).slice(2); sessionStorage.setItem("are-tab", t); } return t; } catch (e) { return Math.random().toString(36).slice(2); } })();
const P = ARE.PWA = { tab: tabId, update: false };
const inExam = () => { const s = H.session && H.session(); return !!(s && s.mode === "exam" && !s.done); };
const bar = (id, html, cls) => { let el = document.getElementById(id); if (!html) { if (el) el.remove(); return; }
  if (!el) { el = document.createElement("div"); el.id = id; el.className = "pwa-bar " + (cls || ""); el.setAttribute("role", "status"); document.body.appendChild(el); } el.innerHTML = html; };

/* offline: say what still works and what needs a connection */
P.offlineText = "You're offline. Lessons, questions, practice exams, case studies, flashcards, notes and your progress all work. The AI tutor and loading PDFs for the first time need a connection.";
const net = () => { document.body.classList.toggle("is-offline", !navigator.onLine); bar("pwaNet", navigator.onLine ? "" : esc(P.offlineText), "warn"); };
window.addEventListener("online", net); window.addEventListener("offline", net);
if (ARE.AI && ARE.AI.call) { const base = ARE.AI.call; ARE.AI.call = (rules, turns, opt) => {
  const local = ARE.AI.active && ARE.AI.active() === "openai" && /localhost|127\.0\.0\.1/.test((ARE.AI.cfg.openai || {}).base || "");
  if (!navigator.onLine && !local) return Promise.reject({ code: "offline", message: "You're offline, so the AI tutor can't reach its provider. Everything else in the app works offline." });
  return base(rules, turns, opt); }; }
if (ARE.AI && ARE.AI.errText) { const be = ARE.AI.errText; ARE.AI.errText = (e) => e && e.code === "offline" ? e.message : be(e); }

/* update available: shown when a new version has installed; never during an exam */
P.showUpdate = () => { P.update = true; if (inExam()) return; bar("pwaUpd", `A new version of ARE Academy is ready. <button class="btn small" data-act="pwareload">Reload now</button> <button class="btn small ghost" data-act="pwalater">Later</button>`); };
ARE.ACTS = ARE.ACTS || {};
ARE.ACTS.pwareload = () => { if (inExam()) return H.toast("Finish or submit the exam first; your answers are saved either way."); location.reload(); };
ARE.ACTS.pwalater = () => bar("pwaUpd", "");
if ("serviceWorker" in navigator) navigator.serviceWorker.getRegistration().then(reg => { if (!reg) return;
  reg.addEventListener("updatefound", () => { const w = reg.installing; if (w) w.addEventListener("statechange", () => { if (w.state === "installed" && navigator.serviceWorker.controller) P.showUpdate(); }); }); }).catch(() => {});

/* one tab per active exam: the tab that last took the exam owns it; others show a notice */
const OWN = "are-exam-owner";
const readOwner = () => { try { return JSON.parse(localStorage.getItem(OWN) || "null"); } catch (e) { return null; } };
P.claim = () => { const s = H.session(); if (!s) return; try { localStorage.setItem(OWN, JSON.stringify({ tab: P.tab, sid: s.id, t: Date.now() })); } catch (e) {} bar("pwaTab", ""); };
P.notOwner = () => { if (!inExam()) return false; const s = H.session(), o = readOwner(); return !!(o && o.sid === s.id && o.tab !== P.tab && Date.now() - o.t < 8000); };
P.check = () => {
  if (!inExam()) { bar("pwaTab", ""); return; }
  const s = H.session(), o = readOwner();
  if (o && o.sid === s.id && o.tab !== P.tab && Date.now() - o.t < 8000) {
    bar("pwaTab", `This exam is open in another tab or window. Answers are saved from one place only. <button class="btn small" data-act="pwaclaim">Continue in this tab</button>`, "block");
    document.body.classList.add("exam-elsewhere");
  } else { document.body.classList.remove("exam-elsewhere"); if (document.visibilityState !== "hidden") P.claim(); }
};
ARE.ACTS.pwaclaim = () => { const raw = localStorage.getItem("are-academy-session"); if (raw && E.loadSession) { const s = H.session(); const fresh = E.loadSession(); if (fresh && s && fresh.id === s.id) Object.assign(s, fresh); }
  P.claim(); document.body.classList.remove("exam-elsewhere"); H.rerender(); };
setInterval(P.check, 3000);
window.addEventListener("pagehide", () => { const o = readOwner(); if (o && o.tab === P.tab) { try { localStorage.setItem(OWN, JSON.stringify(Object.assign(o, { t: 0 }))); } catch (e) {} } });
document.addEventListener("visibilitychange", P.check);
window.addEventListener("storage", (e) => { if (e.key === OWN) P.check(); });
const prevAfter = ARE.AFTER;
ARE.AFTER = (h) => { if (prevAfter) prevAfter(h); P.check(); if (!inExam() && P.update) P.showUpdate(); };
setTimeout(net, 0);
})();
