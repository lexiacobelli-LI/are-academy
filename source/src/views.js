/* ============================================================
   VIEWS: routing, rendering, event handling
   ============================================================ */
(function () {
const E = ARE.E;
const DAY = 86400000;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pct = (x, d = 0) => x === null || x === undefined || isNaN(x) ? "—" : (x * 100).toFixed(d) + "%";
const fmtDate = (t) => new Date(t).toLocaleDateString(undefined, { month: "short", day: "numeric" });
const fmtMin = (m) => m >= 60 ? (m / 60).toFixed(1) + " h" : Math.round(m) + " min";
const lvPill = (l, c) => `<span class="lv lv${l}"><i></i>${E.LV[l]}</span>${c && (c.outstanding > 0 || (l >= 1 && c.score !== null && c.score < 0.6)) ? ` <span class="lv lvr" title="Has questions you most recently got wrong, or a score under 60%"><i></i>Needs review</span>` : ""}`;
const divCode = (id) => ARE.DIV[id].code;
const objLabel = (key) => { const o = ARE.OBJ[key]; return o ? divCode(o.div) + " " + o.code : key; };
/* ---------- one division filter (Platform Refinement 2B): remembered, shown at the top of each view it narrows ---------- */
const DF_PAGES = /^(library|flashcards|exams(-[a-z]+)?|cases|readiness(-[a-z]+)?|tracker|lnotes|notes)$/;
const DF = ARE.DF = {
  get: () => { const v = (E.S.ui || {}).divf; return ARE.DIV[v] ? v : "all"; },
  set: (v) => { E.S.ui = E.S.ui || {}; E.S.ui.divf = ARE.DIV[v] ? v : "all"; E.save(); },
  ok: (div) => { const f = DF.get(); return f === "all" || div === f; },
  bar: (h) => { if (!DF_PAGES.test(h)) return ""; const f = DF.get();
    return `<div class="divf" role="group" aria-label="Division filter"><span class="divf-l" aria-hidden="true">Division</span>${[["all", "All"]].concat(ARE.DIVISIONS.map(d => [d.id, d.code])).map(([k, t]) => `<button type="button" class="divf-b${f === k ? " on" : ""}" data-act="divf" data-div="${k}" aria-pressed="${f === k}"${k !== "all" ? ` title="${esc(ARE.DIV[k].name)}"` : ""}>${t}</button>`).join("")}</div>`; }
};
let UI = { libDiv: "all", libQ: "", refTab: "glossary", gq: "", gcat: "all", hbq: "", trackFilter: "all", examDiv: "pcm", examN: 10, examTimed: false, notesQ: "" };
let SESSION = null, timerInt = null, activity = null;

function toast(msg) {
  const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; t.setAttribute("role", "status");
  document.body.appendChild(t); setTimeout(() => t.remove(), 2600);
}

/* ---------- icons ---------- */
const IC = {
  dashboard: '<path d="M3 13h8V3H3zM13 21h8V11h-8zM3 21h8v-6H3zM13 9h8V3h-8z"/>',
  library: '<path d="M4 4h4v16H4zM10 4h4v16h-4zM16 5l3.5-1 3 15.5-3.5 1z"/>',
  divisions: '<path d="M3 3h18v18H3zM3 9h18M9 9v12"/>',
  exams: '<path d="M9 3h6l1 2h3v16H5V5h3zM9 11h6M9 15h4"/>',
  cases: '<path d="M3 7h18v13H3zM8 7V4h8v3M3 12h18"/>',
  tracker: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
  sims: '<path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M3 12l9 4 9-4"/><path d="M3 17l9 4 9-4"/>',
  readiness: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
  reference: '<path d="M5 3h11l3 3v15H5zM9 9h6M9 13h6M9 17h3"/>',
  guide: '<path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01"/>',
  planner: '<path d="M4 5h16v16H4zM4 10h16M9 3v4M15 3v4"/>',
  notes: '<path d="M4 20l4-1 11-11-3-3L5 16zM14 6l3 3"/>',
  data: '<path d="M12 3v12M7 10l5 5 5-5M4 19h16"/>',
  flashcards: '<path d="M3 7h14v12H3zM7 3h14v12"/>',
  today: '<path d="M4 5h16v15H4zM4 10h16M9 3v4M15 3v4M8 14l2.5 2.5L16 13"/>',
  lnotes: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5"/>',
  studio: '<path d="M3 6h13v12H3zM16 10l5-3v10l-5-3z"/>',
  analytics: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  settings: '<path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12l2-1-1-3-2 .3-1.3-1.3L17 5l-3-1-1 2h-2L10 4 7 5l.3 2L6 8.3 4 8l-1 3 2 1v2l-2 1 1 3 2-.3L7.3 17 7 19l3 1 1-2h2l1 2 3-1-.3-2 1.3-1.3 2 .3 1-3-2-1z"/>',
  badge: '<path d="M12 2l3 6 6 .9-4.5 4.3 1 6.3L12 16.6 6.5 19.5l1-6.3L3 8.9 9 8z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  collapse: '<path d="M4 4h16v16H4zM9 4v16M15 10l-2 2 2 2"/>',
  chev: '<path d="M6 9l6 6 6-6"/>',
  podcast: '<path d="M9 3h6v10H9zM5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/>',
  more: '<path d="M5 12h.01M12 12h.01M19 12h.01"/>'
};
const icon = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
const NAV = [["dashboard", "Home"], ["today", "Today's Study Plan"], ["library", "Study Library"], ["flashcards", "Flashcards"], ["lnotes", "My Learning Notes"], ["divisions", "ARE Divisions"], ["exams", "Practice Exams"], ["cases", "Case Studies"], ["tracker", "Competency Tracker"], ["analytics", "Learning Analytics"], ["reference", "Reference Library"], ["planner", "Study Planner"], ["notes", "My Notes"], ["settings", "Settings"]];

/* ---------- shell ---------- */
/* nav groups: [title, [[route, label], ...]] — order = priority */
const NAVG = [
  [null, [["dashboard", "Home"], ["today", "Today's Plan"], ["guide", "Getting Started"]]],
  ["Learn", [["divisions", "Divisions & Lessons"], ["flashcards", "Flashcards"], ["podcast", "Podcast"], ["reference", "Reference Library"]]],
  ["Practice", [["exams", "Practice Exams"], ["sims", "Simulations"], ["cases", "Case Studies"]]],
  ["Review", [["lnotes", "Notes"], ["readiness", "Progress"], ["planner", "Study Planner"]]]
];
const BADGE = { exams: "dueBadge", flashcards: "fcBadge", lnotes: "lnBadge" };
let railPref = (() => { try { return JSON.parse(localStorage.getItem("are-rail") || "{}"); } catch (e) { return {}; } })();
const saveRail = () => { try { localStorage.setItem("are-rail", JSON.stringify(railPref)); } catch (e) {} };
function navLink(k, l, cls = "") { return `<a href="#${k}" data-nav="${k}" class="${cls}" title="${esc(l)}">${icon(k)}<span class="nl">${esc(l)}</span>${BADGE[k] ? `<span class="k" id="${BADGE[k]}"></span>` : ""}</a>`; }
function shell() {
  railPref.closed = railPref.closed || {};
  if (railPref.mini === undefined && window.innerWidth > 760 && window.innerWidth <= 1100) railPref.mini = true;
  document.getElementById("app").innerHTML = `
<a class="skip" href="#main" onclick="event.preventDefault();document.getElementById('main').focus()">Skip to content</a>
<div class="app ${railPref.mini ? "mini" : ""}" id="appShell">
  <aside class="rail" id="rail" aria-label="Main navigation">
    <div class="rail-head"><a class="brand" href="#dashboard" aria-label="ARE Academy home"><span class="brand-mark" aria-hidden="true">A</span><span class="brand-t"><b>ARE Academy</b><small>ARE 5.0 study</small></span></a>
      <button class="icon-btn rail-toggle" id="railToggle" aria-label="${railPref.mini ? "Expand" : "Collapse"} sidebar" aria-expanded="${!railPref.mini}">${icon("collapse")}</button></div>
    <div class="rail-search"><div class="searchbox">${icon("search")}<input id="gsearch" type="search" placeholder="Search" aria-label="Search lessons, terms and questions"></div><button class="rail-tutor" data-tutor-open aria-label="Open AI tutor"><span aria-hidden="true">✦</span><span class="rt-t">AI Tutor</span></button></div>
    <nav class="nav" id="nav">${NAVG.map(([g, items], gi) => g ? `<div class="ngroup ${railPref.closed[g] ? "closed" : ""}" data-g="${g}"><button class="ng-h" data-ng="${g}" aria-expanded="${!railPref.closed[g]}" aria-label="${g}"><span>${g}</span>${icon("chev")}</button><div class="ng-items">${items.map(([k, l]) => navLink(k, l)).join("")}</div></div>` : `<div class="ngroup top">${items.map(([k, l]) => navLink(k, l)).join("")}</div>`).join("")}</nav>
    <div class="rail-foot">${navLink("settings", "Settings")}${navLink("data", "Backup & data")}<div class="sync" id="sync"><i></i><span>Saved on this device</span></div></div>
  </aside>
  <div class="content" id="scroller">
    <header class="topbar"><a class="brand" href="#dashboard"><span class="brand-mark" aria-hidden="true">A</span><b>ARE Academy</b></a><span class="tb-title" id="tbTitle"></span><button class="icon-btn tb-tutor" data-tutor-open aria-label="Open AI tutor"><span aria-hidden="true">✦</span></button><a class="icon-btn" href="#search" aria-label="Search">${icon("search")}</a></header>
    <div class="savebar" id="saveBar" role="alert" hidden></div>
    <main class="main" id="main" tabindex="-1"></main>
  </div>
</div>
<nav class="bottomnav" id="bottomNav" aria-label="Main">${[["dashboard", "Home"], ["today", "Today"], ["library", "Learn"], ["exams", "Practice"], ["more", "More"]].map(([k, l]) => `<a href="#${k === "more" ? "dashboard" : k === "library" ? "divisions" : k}" data-bn="${k}" ${k === "more" ? 'role="button" aria-haspopup="dialog" aria-label="More pages"' : ""}>${icon(k === "more" ? "menu" : k === "library" ? "library" : k)}<span>${l}</span>${k === "exams" ? '<i class="bn-dot" id="bnDue" hidden></i>' : ""}</a>`).join("")}</nav>
<div class="sheet-scrim" id="moreScrim" hidden></div>
<div class="sheet" id="moreSheet" role="dialog" aria-modal="true" aria-label="All pages" hidden><div class="sheet-grab" aria-hidden="true"></div>
${NAVG.slice(1).map(([g, items]) => `<div class="sh-group"><h3>${g}</h3><div class="sh-grid">${items.map(([k, l]) => `<a href="#${k}" data-sheet>${icon(k)}<span>${esc(l)}</span></a>`).join("")}</div></div>`).join("")}
<div class="sh-group"><div class="sh-grid">${[["settings", "Settings"], ["data", "Backup & data"], ["search", "Search"]].map(([k, l]) => `<a href="#${k}" data-sheet>${icon(k === "search" ? "search" : k)}<span>${l}</span></a>`).join("")}</div></div></div>
<div class="celebrate" id="celebrate" aria-live="polite"></div>`;
  const sheet = $("#moreSheet"), scrim = $("#moreScrim");
  const openSheet = (o) => { sheet.hidden = !o; scrim.hidden = !o; document.body.classList.toggle("sheet-open", o); if (o) { const f = sheet.querySelector("a"); f && f.focus(); } };
  ARE.openMore = openSheet;
  $("#bottomNav").addEventListener("click", (e) => { const a = e.target.closest("[data-bn=more]"); if (a) { e.preventDefault(); openSheet(sheet.hidden); } });
  scrim.addEventListener("click", () => openSheet(false));
  sheet.addEventListener("click", (e) => { if (e.target.closest("[data-sheet]")) openSheet(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !sheet.hidden) openSheet(false); });
  // swipe the sheet down to close
  let sy = null; sheet.addEventListener("touchstart", e => { sy = e.touches[0].clientY; }, { passive: true }); sheet.addEventListener("touchend", e => { if (sy !== null && e.changedTouches[0].clientY - sy > 70) openSheet(false); sy = null; });
  $("#railToggle").addEventListener("click", () => { railPref.mini = !railPref.mini; saveRail(); $("#appShell").classList.toggle("mini", railPref.mini); const t = $("#railToggle"); t.setAttribute("aria-expanded", !railPref.mini); t.setAttribute("aria-label", (railPref.mini ? "Expand" : "Collapse") + " sidebar"); });
  $("#nav").addEventListener("click", (e) => { const h = e.target.closest("[data-ng]"); if (!h) return; const g = h.dataset.ng, box = h.parentElement; const closed = !box.classList.contains("closed"); box.classList.toggle("closed", closed); h.setAttribute("aria-expanded", !closed); railPref.closed[g] = closed; saveRail(); });
  // independent scrolling: keep wheel/touch inside the rail when it can scroll
  const rail = $("#rail"); rail.addEventListener("wheel", (e) => { if (rail.scrollHeight > rail.clientHeight) e.stopPropagation(); }, { passive: true });
  // if the host sizes the frame to the content (no fixed viewport), fall back to document scrolling
  const checkShell = () => document.documentElement.classList.toggle("doc-scroll", window.innerHeight > 3000);
  checkShell(); window.addEventListener("resize", checkShell);
  updateSync();
}
function updateSync() {
  const el = $("#sync"); if (!el) return;
  const on = E.sync.status === "synced";
  el.className = "sync" + (on ? " on" : "");
  el.querySelector("span").textContent = on ? "Synced to your account" : "Saved in this browser";
}
E.onSync = (reloaded) => { updateSync(); if (reloaded) { toast("Progress loaded from your account"); route(); } };

/* ---------- routing ---------- */
/* Pages that share one navigation item are shown with tabs. */
const PTABS = { divisions: [["divisions", "By division"], ["library", "All lessons"], ["text", "Textbooks"]], lnotes: [["lnotes", "Learning notes"], ["notes", "My notes & bookmarks"]], readiness: [["readiness", "Readiness"], ["tracker", "Competency"], ["analytics", "Analytics"]],
  exams: [["exams", "Adaptive practice"], ["exams-custom", "Custom practice"], ["exams-full", "Full-length exams"], ["exams-coverage", "Coverage"], ["exams-history", "History"]] };
const PTAB_OF = { divisions: "divisions", library: "divisions", text: "divisions", lnotes: "lnotes", notes: "lnotes", readiness: "readiness", tracker: "readiness", analytics: "readiness", exams: "exams", "exams-custom": "exams", "exams-full": "exams", "exams-coverage": "exams", "exams-history": "exams" };
function ptabs(h) { const g = PTAB_OF[h]; if (!g) return ""; return `<nav class="ptabs" aria-label="Section">${PTABS[g].map(([k, t]) => `<a href="#${k}" class="${k === h ? "on" : ""}" ${k === h ? 'aria-current="page"' : ""}>${t}</a>`).join("")}</nav>`; }
function navKey(h) {
  if (PTAB_OF[h]) return PTAB_OF[h];
  if (h.startsWith("div-")) return "divisions"; if (h.startsWith("lesson-")) return "divisions"; if (h.startsWith("text-")) return "divisions"; if (h.startsWith("note-")) return "lnotes"; if (h.startsWith("readiness-")) return "readiness"; if (h.startsWith("sim-")) return "sims";
  if (h.startsWith("case-")) return "cases"; if (h === "quiz") return SESSION && SESSION.caseId ? "cases" : "exams"; return h;
}
function route() {
  const h = (location.hash || "#dashboard").slice(1) || "dashboard";
  if (!(activity && activity.h === h)) stopActivity();
  const main = $("#main");
  const nk = navKey(h);
  $$("#rail a[data-nav]").forEach(a => { const on = a.dataset.nav === nk; a.classList.toggle("on", on); if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  const og = $(`#rail a[data-nav="${nk}"]`); if (og) { const g = og.closest(".ngroup"); if (g && g.classList.contains("closed")) { g.classList.remove("closed"); } }
  const tt = $("#tbTitle"); if (tt) { const lab = NAVG.flatMap(x => x[1]).concat([["settings", "Settings"], ["data", "Backup & data"], ["search", "Search"]]).find(x => x[0] === nk); tt.textContent = lab && nk !== "dashboard" ? lab[1] : ""; }
  clearInterval(timerInt);
  let html;
  if (h.startsWith("readiness-") && ARE.DIV[h.slice(10)] && DF.get() !== h.slice(10)) DF.set(h.slice(10));
  if (h === "dashboard") html = vDashboard();
  else if (h === "library") html = vLibrary();
  else if (h === "divisions") html = vDivisions();
  else if (h.startsWith("div-") && ARE.DIV[h.slice(4)]) html = vDivision(h.slice(4));
  else if (h.startsWith("lesson-") && E.LMAP[h.slice(7)]) { html = vLesson(h.slice(7)); startActivity("lesson", E.LMAP[h.slice(7)].div); markViewed(h.slice(7)); }
  else if (h === "exams" || h.startsWith("exams-")) { if (h !== "exams" && !PTAB_OF[h]) { location.replace("#exams"); return; } html = vExams(h); }
  else if (h === "quiz") { SESSION = SESSION || E.loadSession(); if (!SESSION) { location.hash = "#exams"; return; } SESSION.qids.forEach(id => E.ensureQ(id)); Object.assign(SESSION, { strike: SESSION.strike || {}, hl: SESSION.hl || {}, view: SESSION.view || "item" }); html = vQuiz(); if (!SESSION.done) startActivity("quiz", SESSION.div); }
  else if (h === "cases") html = vCases();
  else if (h.startsWith("case-") && ARE.CASES.find(c => c.id === h)) { html = vCaseIntro(h); }
  else if (h === "tracker") html = vTracker();
  else if (h === "reference") html = vReference();
  else if (h === "planner") html = vPlanner();
  else if (h === "notes") html = vNotes();
  else if (h === "data") html = vData();
  else if (h === "flashcards") html = vFlashcards();
  else if (h === "search") html = vSearch();
  else if (ARE.ROUTE && (html = ARE.ROUTE(h)) !== null) {}
  else if (h === "progress") { location.replace("#readiness"); return; }
  else if (h.startsWith("concept-") && ARE.C9) html = ARE.C9.route(h) || vDashboard();
  else html = vDashboard();
  ARE.CTX = { page: h.split("-")[0], lesson: h.startsWith("lesson-") ? h.slice(7) : null, div: h.startsWith("div-") ? h.slice(4) : (h.startsWith("lesson-") && E.LMAP[h.slice(7)] ? E.LMAP[h.slice(7)].div : null), caseId: h.startsWith("case-") ? h : null, note: h.startsWith("note-") ? h.slice(5) : null };
  if (h === "quiz" && SESSION && !SESSION.done) { const q = E.QMAP[SESSION.qids[SESSION.i]]; ARE.CTX = { page: "quiz", qid: q.id, answered: !!SESSION.checked[q.id], chosen: typeof SESSION.resp[q.id] === "number" ? SESSION.resp[q.id] : null, div: q.div, caseId: q.case || null }; }
  document.body.classList.toggle("exam-mode", h === "quiz" && !!SESSION && SESSION.mode === "exam" && !SESSION.done);
  { const bk = ["dashboard", "today", "exams"].includes(nk) ? nk : ["divisions", "podcast", "flashcards", "reference"].includes(nk) ? "library" : nk === "cases" ? "exams" : "more"; $$("#bottomNav a").forEach(a => { const on = a.dataset.bn === bk; a.classList.toggle("on", on); if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); }); }
  if (h !== "quiz" && ARE.UI) ARE.UI.hideTools();
  main.innerHTML = `<div class="wrap${h === "quiz" && SESSION && SESSION.mode === "exam" && !SESSION.done ? " wide" : ""}">${DF.bar(h)}${ptabs(h)}${html}</div>`;
  { const pt = main.querySelector(".ptabs"), on = pt && pt.querySelector("a.on"); if (on && pt.scrollWidth > pt.clientWidth) pt.scrollLeft = Math.max(0, on.offsetLeft - pt.offsetLeft - 16); }
  const due = E.dueIds().length; const b = $("#dueBadge"); if (b) b.textContent = due ? String(due) : ""; const bd = $("#bnDue"); if (bd) bd.hidden = !due;
  const fcd = fcDue().length; const fb = $("#fcBadge"); if (fb) fb.textContent = fcd ? String(fcd) : "";
  const lnb = $("#lnBadge"); if (lnb) { const n = ARE.L.activeNotes().length; lnb.textContent = n ? String(n) : ""; }
  afterRender(h);
  ARE.TUTOR && ARE.TUTOR.refresh();
  if (!routeKeepScroll) setScroll(0);
  routeKeepScroll = false;
}
let routeKeepScroll = false;
const scroller = () => document.documentElement.classList.contains("doc-scroll") ? null : $("#scroller");
function getScroll() { const s = scroller(); return s ? s.scrollTop : window.scrollY; }
function setScroll(y) { const s = scroller(); if (s) s.scrollTop = y; else window.scrollTo(0, y); }
function rerender() { routeKeepScroll = true; const y = getScroll(); route(); setScroll(y); }
function afterRender(h) {
  if (ARE.AFTER) try { ARE.AFTER(h); } catch (e) { console.warn(e); }
  if (h === "quiz" && SESSION && !SESSION.done) { bindQuizDom(); applyHighlights(); tick(); timerInt = setInterval(tick, 1000); }
  $$(".calcbox").forEach(runCalc);
  const big = $("#fcBig");
  if (big) { let x0 = null, dx = 0; big.addEventListener("pointerdown", e => { x0 = e.clientX; dx = 0; }); big.addEventListener("pointermove", e => { if (x0 === null) return; dx = e.clientX - x0; if (Math.abs(dx) > 8) big.style.transform = `translateX(${dx}px) rotate(${dx / 30}deg)`; });
    const end = () => { if (x0 === null) return; const d = dx; x0 = null; big.style.transform = ""; if (Math.abs(d) > 90) { big.dataset.swiped = "1"; if (!UI.fcFlip) { UI.fcFlip = true; rerender(); setTimeout(() => fcRate(d > 0), 350); } else fcRate(d > 0); } };
    big.addEventListener("pointerup", end); big.addEventListener("pointercancel", end); big.addEventListener("pointerleave", end); }
  const ti = $("#fcTypeIn"); if (ti) { ti.focus(); ti.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); $("[data-act=fctype]").click(); } }); }
  tocSecs = null; hideTerm();
  if (h.startsWith("lesson-") && UI.pendingSec) setTimeout(goSec, 60);
  if (h.startsWith("lesson-")) trackReading(h.slice(7));
  if (h.startsWith("lesson-")) { tocSecs = $$(".lesson-toc a[data-target]").map(a => ({ a, el: document.getElementById(a.dataset.target) })).filter(x => x.el); setTimeout(updateToc, 0);
    $$(".prose .term").forEach(t => { t.addEventListener("mouseenter", () => showTerm(t)); t.addEventListener("mouseleave", hideTerm); t.addEventListener("focus", () => showTerm(t)); t.addEventListener("blur", hideTerm); t.addEventListener("click", (e) => { e.stopPropagation(); termPop && !termPop.hidden && termPop.innerHTML.includes(esc(t.dataset.term)) ? hideTerm() : showTerm(t); }); });
    bindLessonInteractive(); if (!progBar) { progBar = document.createElement("div"); progBar.className = "readbar"; document.body.appendChild(progBar); } progBar.hidden = false; updateProgress(); }
  else if (progBar) progBar.hidden = true;
}

/* ---------- activity time ---------- */
function startActivity(kind, div) { const h = (location.hash || "").slice(1); if (activity && activity.h === h) return; activity = { kind, div, h, t0: Date.now(), acc: 0 }; }
function stopActivity() {
  if (!activity) return;
  if (!document.hidden) activity.acc += Date.now() - activity.t0;
  E.addTime(activity.acc / 60000, activity.kind, activity.div);
  activity = null;
}
document.addEventListener("visibilitychange", () => {
  if (!activity) return;
  if (document.hidden) activity.acc += Date.now() - activity.t0; else activity.t0 = Date.now();
});
window.addEventListener("pagehide", stopActivity);

function markViewed(id) { if (!E.S.lessons[id]) { E.S.lessons[id] = { viewed: Date.now() }; E.save(); } }

/* ---------- interactive lesson widgets ---------- */
const fmtN = (v, d = 0) => (+v).toLocaleString(undefined, { maximumFractionDigits: d, minimumFractionDigits: d });
const TRY = {
  slope: { t: "Slope", i: [["rise", "Rise (ft)", 0.5, 20, 0.5, 3], ["run", "Run (ft)", 5, 200, 5, 60]], o: v => { const p = v.rise / v.run * 100; return `<b>${fmtN(p, 2)}%</b> (1:${fmtN(v.run / v.rise, 1)}) · ${p <= 5 ? "walkable accessible route" : p <= 8.33 ? "ramp territory (≤ 1:12)" : "too steep for an accessible ramp"}`; } },
  far: { t: "Buildable floor area", i: [["lot", "Lot area (sf)", 5000, 60000, 1000, 24000], ["far", "FAR", 0.25, 5, 0.25, 1.5], ["cov", "Max coverage (%)", 10, 100, 5, 40], ["st", "Max stories", 1, 10, 1, 3]], o: v => { const a = v.lot * v.far, b = v.lot * v.cov / 100 * v.st; return `FAR limit ${fmtN(a)} sf · coverage × stories ${fmtN(b)} sf → <b>${fmtN(Math.min(a, b))} sf</b> (${a <= b ? "FAR" : "coverage and height"} governs)`; } },
  gross: { t: "Net to gross", i: [["net", "Net assignable (sf)", 2000, 60000, 500, 18200], ["eff", "Efficiency", 0.5, 0.9, 0.01, 0.7]], o: v => `<b>${fmtN(v.net / v.eff)} gsf</b> · non-assignable ${fmtN(v.net / v.eff - v.net)} sf` },
  ol: { t: "Occupant load", i: [["a", "Area (sf)", 500, 40000, 100, 6000], ["f", "Load factor (sf/occ)", 5, 300, 1, 50]], o: v => { const n = Math.ceil(v.a / v.f - 1e-9); return `<b>${n} occupants</b> · ${n > 49 ? "two exits or exit access doorways needed" : "one exit may be allowed (check common path)"}`; } },
  width: { t: "Egress width", i: [["n", "Occupants", 10, 1000, 10, 240], ["sp", "Sprinklers + voice alarm (0/1)", 0, 1, 1, 0]], o: v => { const st = v.n * (v.sp ? 0.2 : 0.3), ot = v.n * (v.sp ? 0.15 : 0.2); return `Stairs <b>${fmtN(st, 1)} in</b> · doors/corridors <b>${fmtN(ot, 1)} in</b> · then check code minimums (44 in stairs, 32 in door clear)`; } },
  heat: { t: "Heat loss through a wall", i: [["r", "Total R-value", 2, 50, 0.5, 20], ["a", "Area (sf)", 100, 5000, 50, 1200], ["dt", "ΔT (°F)", 10, 100, 1, 70]], o: v => `U = ${fmtN(1 / v.r, 3)} · <b>Q = ${fmtN(v.a * v.dt / v.r)} Btu/h</b>` },
  beam: { t: "Schematic steel beam depth", i: [["s", "Span (ft)", 10, 60, 1, 30]], o: v => `≈ <b>${fmtN(v.s / 2)} in</b> deep (W${Math.ceil(v.s / 2 / 2) * 2}) · flat plate ≈ ${fmtN(v.s * 12 / 30, 1)} in thick` },
  allow: { t: "Allowable area with frontage", i: [["at", "At (sf)", 5000, 100000, 500, 38000], ["ns", "NS (sf)", 2000, 40000, 500, 9500], ["f", "Frontage F (ft)", 0, 800, 10, 300], ["p", "Perimeter P (ft)", 100, 1000, 10, 400], ["w", "Smallest open-space width W (ft)", 20, 60, 1, 30]], o: v => { const pct = v.p ? v.f / v.p * 100 : 0, ifv = ARE.FRONT(pct, v.w); return `${fmtN(pct, 1)}% of perimeter · I<sub>f</sub> = ${fmtN(ifv, 2)} (2021 IBC Table 506.3.3, tabulated value) · <b>A<sub>a</sub> = ${fmtN(v.at + v.ns * ifv)} sf</b>`; } },
  trib: { t: "Tributary loads", i: [["psf", "Load (psf)", 20, 250, 5, 80], ["tw", "Tributary width (ft)", 2, 40, 1, 10], ["l", "Beam span (ft)", 6, 60, 1, 24]], o: v => { const w = v.psf * v.tw; return `w = <b>${fmtN(w)} plf</b> · M = wL²/8 = <b>${fmtN(w * v.l * v.l / 8)} ft-lb</b> · R = ${fmtN(w * v.l / 2)} lb`; } },
  duct: { t: "Duct size", i: [["q", "Airflow (cfm)", 100, 20000, 100, 2400], ["v", "Velocity (fpm)", 400, 2500, 50, 1200]], o: v => { const a = v.q / v.v; return `<b>${fmtN(a, 2)} sf</b> (${fmtN(a * 144)} sq in) · e.g. ${fmtN(Math.ceil(a * 144 / 12))} × 12 in`; } },
  fixtures: { t: "Water closets (Group B ratios)", i: [["n", "Occupants of one sex", 5, 400, 5, 60]], o: v => { const n = v.n; const wc = Math.ceil(Math.min(n, 50) / 25) + (n > 50 ? Math.ceil((n - 50) / 50) : 0); const lav = Math.ceil(Math.min(n, 80) / 40) + (n > 80 ? Math.ceil((n - 80) / 80) : 0); return `<b>${wc} water closets</b> · ${lav} lavatories (1 per 25 for first 50, 1 per 50 after; lavs 1 per 40 for first 80, 1 per 80 after)`; } },
  budget: { t: "Total project budget", i: [["gsf", "Gross area (sf)", 2000, 100000, 1000, 24000], ["c", "Cost today ($/sf)", 150, 900, 10, 410], ["y", "Years to midpoint", 0, 5, 0.5, 2], ["e", "Escalation (%/yr)", 0, 10, 0.5, 4], ["s", "Soft costs (%)", 10, 45, 1, 25]], o: v => { const cc = v.gsf * v.c * Math.pow(1 + v.e / 100, v.y); return `Construction $${fmtN(cc)} · soft $${fmtN(cc * v.s / 100)} · <b>total $${fmtN(cc * (1 + v.s / 100))}</b>`; } },
  pay: { t: "Current payment due", i: [["c", "Completed ($)", 0, 2000000, 10000, 600000], ["st", "Stored ($)", 0, 200000, 5000, 40000], ["r", "Retainage (%)", 0, 15, 1, 10], ["p", "Previous certificates ($)", 0, 2000000, 10000, 450000]], o: v => { const t = v.c + v.st, ret = t * v.r / 100; return `Retainage $${fmtN(ret)} · <b>due $${fmtN(Math.max(0, t - ret - v.p))}</b>`; } },
  ev: { t: "Earned value", i: [["bac", "Budget BAC ($)", 10000, 200000, 1000, 60000], ["pc", "% complete", 0, 100, 1, 40], ["ac", "Actual cost ($)", 1000, 200000, 1000, 32000], ["pv", "Planned value ($)", 1000, 200000, 1000, 30000]], o: v => { const ev = v.bac * v.pc / 100, cpi = ev / v.ac, spi = ev / v.pv; return `EV $${fmtN(ev)} · CPI <b>${fmtN(cpi, 2)}</b> · SPI <b>${fmtN(spi, 2)}</b> · EAC <b>$${fmtN(cpi ? v.bac / cpi : 0)}</b> ${cpi < 1 ? "(over budget)" : "(on or under budget)"}`; } },
  firm: { t: "Firm financial ratios", i: [["nor", "Net operating revenue ($)", 200000, 5000000, 10000, 1950000], ["dl", "Direct labor ($)", 50000, 2000000, 10000, 560000], ["ie", "Indirect expenses ($)", 50000, 3000000, 10000, 952000]], o: v => { const nm = v.nor / v.dl, oh = v.ie / v.dl; return `Net multiplier <b>${fmtN(nm, 2)}</b> · OH rate ${fmtN(oh, 2)} · break-even <b>${fmtN(1 + oh, 2)}</b> · profit $${fmtN(v.nor - v.dl - v.ie)}`; } },
  util: { t: "Utilization", i: [["b", "Billable hours", 0, 2080, 10, 1560], ["t", "Total hours paid", 1000, 2600, 10, 2080]], o: v => `<b>${fmtN(v.b / v.t * 100, 1)}%</b> utilization` }
};
function tryWidget(k) {
  const T = TRY[k];
  return `<div class="panel stack trybox" data-try="${k}"><h3>${esc(T.t)}</h3>${T.i.map(([key, lab, mn, mx, st, val]) => `<label class="slider"><span>${esc(lab)} <b class="mono" data-val="${key}">${fmtN(val, st < 1 ? 2 : 0)}</b></span><input type="range" min="${mn}" max="${mx}" step="${st}" value="${val}" data-k="${key}" aria-label="${esc(lab)}"></label>`).join("")}<div class="tryout" data-tryout></div></div>`;
}
function runTry(box) {
  const T = TRY[box.dataset.try], v = {};
  $$("input[type=range]", box).forEach(i => { v[i.dataset.k] = +i.value; const st = +i.step; const b = $(`[data-val="${i.dataset.k}"]`, box); if (b) b.textContent = fmtN(+i.value, st < 1 ? 2 : 0); });
  $("[data-tryout]", box).innerHTML = T.o(v);
}
function bindLessonInteractive() {
  $$(".trybox").forEach(runTry);
  const fig = $(".lfig");
  if (fig) $$(".tip", fig).forEach(g => {
    g.setAttribute("tabindex", "0"); g.setAttribute("role", "button");
    const [t, d] = (g.dataset.tip || "").split("|");
    g.setAttribute("aria-label", t);
    const show = () => { $$(".tip", fig).forEach(x => x.classList.toggle("on", x === g)); const box = $("#tipbox"); if (box) box.innerHTML = `<b>${esc(t)}</b><p style="margin-top:4px">${esc(d || "")}</p>`; };
    g.addEventListener("click", show); g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(); } });
  });
}
let progBar = null;
function updateProgress() {
  if (!progBar) return;
  const s = scroller(); const h = s ? s.scrollHeight - s.clientHeight : document.documentElement.scrollHeight - window.innerHeight;
  progBar.style.width = (h > 0 ? Math.min(100, getScroll() / h * 100) : 100) + "%";
}
let tocSecs = null;
/* reading position: remembered per lesson so the reader can resume, and kept apart from competency */
let readHook = null;
function trackReading(id) {
  const sc = scroller() || window, st = E.S.lessons[id] = E.S.lessons[id] || { viewed: Date.now() };
  if (readHook) readHook.t.removeEventListener("scroll", readHook.f);
  let tm = null;
  const f = () => { clearTimeout(tm); tm = setTimeout(() => {
    if (location.hash !== "#lesson-" + id) return;
    const art = $(".lesson-art"); if (!art) return;
    const r = art.getBoundingClientRect(), vh = window.innerHeight;
    const pct = Math.max(0, Math.min(1, (vh - r.top) / (r.height || 1)));
    const heads = $$(".lesson-art h3[id], .lesson-art section.sec[id]").filter(x => x.getBoundingClientRect().top < vh * 0.35);
    const cur = heads[heads.length - 1];
    const title = cur ? (cur.tagName === "H3" ? cur.textContent.replace(/Save to notes|Saved/g, "").replace(/^\d+\s*/, "").trim() : (cur.querySelector("h2") || {}).textContent) : "";
    const prev = st.pos || {};
    st.pos = { sec: cur ? cur.id : prev.sec, title: title || prev.title, pct, max: Math.max(prev.max || 0, pct), t: Date.now() };
    if (cur && cur.id !== prev.sec && ARE.P4) ARE.P4.log("section", { key: id + "#" + cur.id, lesson: id, sec: cur.id }, 24 * 60);
    E.save();
  }, 400); };
  sc.addEventListener("scroll", f, { passive: true }); readHook = { t: sc, f };
}
function updateToc() {
  if (!tocSecs) return; const top = (scroller() ? scroller().getBoundingClientRect().top : 0) + 110;
  let cur = tocSecs[0]; tocSecs.forEach(x => { if (x.el.getBoundingClientRect().top <= top) cur = x; });
  tocSecs.forEach(x => x.a.classList.toggle("on", x === cur));
  const pr = $("#tocProg"); if (pr && progBar) pr.style.width = progBar.style.width;
}
let termPop = null;
function showTerm(el) {
  const g = E.glossary.find(x => x.term === el.dataset.term); if (!g) return;
  if (!termPop) { termPop = document.createElement("div"); termPop.className = "termpop"; termPop.setAttribute("role", "tooltip"); document.body.appendChild(termPop); }
  termPop.innerHTML = `<b>${esc(g.term)}</b>${esc(g.def)}`; termPop.hidden = false;
  const r = el.getBoundingClientRect(), w = Math.min(300, window.innerWidth - 24);
  termPop.style.left = Math.max(12, Math.min(window.innerWidth - w - 12, r.left)) + "px";
  const below = r.bottom + 8, ph = termPop.offsetHeight;
  termPop.style.top = (below + ph > window.innerHeight - 70 ? r.top - ph - 8 : below) + "px";
}
function hideTerm() { if (termPop) termPop.hidden = true; }
const onScroll = () => { hideTerm(); if (progBar) requestAnimationFrame(() => { updateProgress(); updateToc(); }); const y = getScroll(); document.body.classList.toggle("scrolled-down", y > 120 && y > (onScroll.last || 0)); onScroll.last = y; };
window.addEventListener("scroll", onScroll, { passive: true });
document.addEventListener("scroll", (e) => { if (e.target && e.target.id === "scroller") onScroll(); }, { passive: true, capture: true });

/* ---------- shared bits ---------- */
function bar(v, color) { return `<div class="bar"><span style="width:${Math.round(Math.max(0, Math.min(1, v)) * 100)}%;${color ? "background:" + color : ""}"></span></div>`; }
function distBar(dist) {
  const tot = dist.reduce((a, b) => a + b, 0) || 1;
  return `<div class="bar stack" role="img" aria-label="${dist.map((n, i) => n + " " + E.LV[i]).join(", ")}">${dist.map((n, i) => n ? `<span style="width:${n / tot * 100}%;background:var(--l${i})"></span>` : "").join("")}</div>`;
}
function bookmarked(kind, id) { return E.S.bookmarks.some(b => b.kind === kind && b.id === id); }
function bmBtn(kind, id, label) { const on = bookmarked(kind, id); return `<button class="btn small ghost" data-act="bm" data-kind="${kind}" data-id="${esc(id)}" data-label="${esc(label)}" aria-pressed="${on}">${on ? "★ Bookmarked" : "☆ Bookmark"}</button>`; }
function refLink(text) { const u = ARE.IBC.urlFor(text); return esc(text) + (u ? ` <a href="${u}" target="_blank" rel="noopener" title="Open in ICC Digital Codes">ICC ↗</a>` : ""); }
function hbRefs(key) { return (ARE.HB_OBJ[key] || []).map(([sec, pg, t]) => ({ sec, pg, t, s: ARE.HB_SEC[sec] })); }
function hbRefLine(r) { return `<span class="mono">§${r.sec}</span> ${esc(r.s ? r.s.t : "")} · p. ${esc(r.pg)} <span class="muted">· ${esc(r.t)}</span>`; }
function hbTopicsFor(objs) { return ARE.HANDBOOK.topics.filter(t => t.objs.some(o => objs.includes(o))); }

/* ---------- charts ---------- */
function barChart(vals, labels, opts = {}) {
  const W = 560, H = 160, pad = 24, n = vals.length, max = Math.max(opts.target || 0, ...vals, 1);
  const bw = (W - pad * 2) / n;
  const y = (v) => H - 22 - (v / max) * (H - 40);
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.label || "chart")}"><line class="ax" x1="${pad}" y1="${H - 22}" x2="${W - pad}" y2="${H - 22}"/>`;
  vals.forEach((v, i) => {
    const x = pad + i * bw + bw * 0.18, w = bw * 0.64, yy = y(v);
    s += `<rect class="b" x="${x.toFixed(1)}" y="${yy.toFixed(1)}" width="${w.toFixed(1)}" height="${Math.max(0, H - 22 - yy).toFixed(1)}" rx="2"><title>${esc(labels[i])}: ${opts.fmt ? opts.fmt(v) : v}</title></rect>`;
    if (labels[i] && (n <= 14 || i % 2 === 0)) s += `<text class="lbl" x="${(x + w / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle">${esc(labels[i])}</text>`;
  });
  if (opts.target) s += `<line class="tgt" x1="${pad}" x2="${W - pad}" y1="${y(opts.target)}" y2="${y(opts.target)}"/><text class="lbl" x="${W - pad}" y="${y(opts.target) - 4}" text-anchor="end">target ${opts.fmt ? opts.fmt(opts.target) : opts.target}</text>`;
  s += `<text class="lbl" x="${pad}" y="12">${opts.fmt ? opts.fmt(max) : max}</text></svg>`;
  return `<div class="chart">${s}</div>`;
}
function lineChart(pts, labels, label) {
  const W = 560, H = 170, pad = 30;
  if (!pts.length) return `<div class="empty">Answer questions on at least two different weeks to see a trend.</div>`;
  const x = (i) => pad + (pts.length === 1 ? (W - 2 * pad) / 2 : i * (W - 2 * pad) / (pts.length - 1));
  const y = (v) => H - 24 - v * (H - 44);
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}">`;
  [0, 0.5, 1].forEach(g => s += `<line class="ax" x1="${pad}" x2="${W - pad}" y1="${y(g)}" y2="${y(g)}"/><text class="lbl" x="4" y="${y(g) + 3}">${g * 100}%</text>`);
  s += `<polyline class="ln" points="${pts.map((v, i) => x(i).toFixed(1) + "," + y(v).toFixed(1)).join(" ")}"/>`;
  pts.forEach((v, i) => { s += `<circle class="pt" cx="${x(i)}" cy="${y(v)}" r="${i === pts.length - 1 ? 4.5 : 3}"><title>${labels[i]}: ${pct(v)}</title></circle><text class="lbl" x="${x(i)}" y="${H - 6}" text-anchor="middle">${esc(labels[i])}</text>`; });
  return `<div class="chart">${s}</svg></div>`;
}

/* ============================================================
   DASHBOARD
   ============================================================ */
function ring(v, label) {
  const r = 56, c = 2 * Math.PI * r, off = c * (1 - Math.max(0, Math.min(1, v || 0)));
  return `<div class="ring" role="img" aria-label="${label} ${pct(v)}"><svg viewBox="0 0 132 132"><circle class="bg" cx="66" cy="66" r="${r}"/><circle class="fg" cx="66" cy="66" r="${r}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/></svg><b>${pct(v)}<small>${label}</small></b></div>`;
}
function vDashboard() {
  const L = ARE.L, ov = E.overall(), recs = E.recommend(), top = recs[0];
  const st = L.streak(), plan = L.todayPlan(), pdone = plan ? plan.steps.filter(x => x.done).length : 0;
  const dueQ = E.dueIds().length, dueF = fcDue().length, notes = L.activeNotes();
  const exd = E.examDates(), nx = exd[0];
  const all = Object.keys(ARE.OBJ).map(k => E.comp(k)); const dist = [0, 0, 0, 0, 0]; all.forEach(c => dist[c.level]++);
  const exams = E.S.results.filter(r => r.mode === "exam" || r.mode === "case" || r.mode === "official" || r.form).slice(-8);
  const weakObjs = all.filter(c => c.level === 2).sort((x, y) => (x.score || 0) - (y.score || 0));
  const reviewList = notes.slice(0, 4).map(n => ({ k: n.obj, href: "#note-" + n.obj, why: "Learning note" })).concat(weakObjs.filter(c => !notes.some(n => n.obj === c.key)).slice(0, 4 - Math.min(4, notes.length)).map(c => { const lid = (E.objLessons[c.key] || [])[0]; return { k: c.key, href: lid ? "#lesson-" + lid : "#div-" + ARE.OBJ[c.key].div, why: "Developing · " + pct(c.score) }; }));
  const lvCol = ["var(--l0)", "var(--l1)", "var(--l2)", "var(--l3)", "var(--l4)"];
  const g = new Date().getHours(), hello = g < 12 ? "Good morning" : g < 18 ? "Good afternoon" : "Good evening";
  // four separate measures
  const lDone = E.lessons.filter(l => E.S.lessons[l.id] && E.S.lessons[l.id].done).length;
  const intro = all.filter(c => c.level >= 1).length;
  const comp = ARE.DIVISIONS.reduce((s, d) => { let w = 0, v = 0; d.objectives.forEach(o => { w += o.w; if (E.comp(o.key).level >= 3) v += o.w; }); return s + (w ? v / w : 0); }, 0) / ARE.DIVISIONS.length;
  const kpi = (v, label, sub, href) => `<a class="pm" href="${href}"><b>${v}</b><span>${label}</span><small>${sub}</small></a>`;
  // Home, rebuilt 2026-12-14 (Platform Refinement 2C): one session sheet first, then where you stand,
  // three recommendations and the quick actions. Everything removed from Home is one click away (links below).
  const focus = ARE.PATH ? ARE.PATH.focus() : (nx ? nx.div : ARE.DIVISIONS[0].id);
  const wkMin = (E.weeklyMinutes(1)[0] || { min: 0 }).min, W = E.weekly();
  const check = `<svg viewBox="0 0 16 16" aria-hidden="true" width="14" height="14"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  let next, sessMin;
  if (plan && !plan.finished) {
    const i = plan.steps.findIndex(x => !x.done), s = plan.steps[i];
    sessMin = plan.steps.reduce((a, x) => a + (x.min || 0), 0);
    next = `<p class="sh-kick">Today's session: ${pdone} of ${plan.steps.length} steps done</p><h2 id="nbsH">${esc(s.t)}</h2><p class="why">${esc(s.d)}</p>
    <div class="row sh-acts"><button class="btn primary big" data-act="planstep" data-i="${i}">${pdone ? "Continue" : "Start"} step ${i + 1}</button><a class="btn ghost" href="#today">Open today's plan</a></div>
    <ol class="sh-steps" aria-label="Steps in today's session">${plan.steps.map((x, k) => `<li class="${x.done ? "done" : k === i ? "now" : ""}"><span class="n">${x.done ? check : k + 1}</span><span class="t">${esc(x.t)}</span><span class="m">${x.min} min</span></li>`).join("")}</ol>`;
  } else {
    const miss = E.missedIds(q => !q.case).length, nl = E.lessons.find(l => !(E.S.lessons[l.id] && E.S.lessons[l.id].done) && (!nx || l.div === nx.div)) || E.lessons.find(l => !(E.S.lessons[l.id] && E.S.lessons[l.id].done));
    const parts = [miss ? `${miss} missed question${miss === 1 ? "" : "s"}` : "", nl ? `the lesson “${nl.title}”` : "", dueQ ? `${dueQ} review${dueQ === 1 ? "" : "s"} due` : ""].filter(Boolean);
    next = `<p class="sh-kick">${plan && plan.finished ? "Today's session is done ✓ · go again?" : "Recommended next"}</p><h2 id="nbsH">${plan && plan.finished ? "Another short session" : "Start today's study session"}</h2>
    <p class="why">${E.S.attempts.length ? `A guided session built from your record${parts.length ? ": " + esc(parts.join(", ")) : ""}${nx ? `, weighted toward ${ARE.DIV[nx.div].code}` : ""}` : `Nothing is on record yet, so the session starts with a short diagnostic${nx ? ` for ${ARE.DIV[nx.div].code}` : ""}, then a first lesson`}. Pick the time you have.</p>
    <div class="row tchips">${(ARE.JOURNEY ? ARE.JOURNEY.sessChoices() : [15, 30, 45, 60]).map(m => `<button class="btn ${m === (ARE.JOURNEY ? ARE.JOURNEY.sessMin() : 30) ? "primary" : ""}" data-act="dashplan" data-m="${m}">${m} min</button>`).join("")}</div>
    `;
      sessMin = ARE.JOURNEY ? ARE.JOURNEY.sessMin() : 30;
  }
  const tb = (k, v, sub) => `<div><dt>${k}</dt><dd>${v}${sub ? `<small>${sub}</small>` : ""}</dd></div>`;
  const recs3 = ARE.P4 ? ARE.P4.recommend().slice(0, 3) : [];
  return `
<header class="phead"><div class="stack"><span class="eyebrow">${new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}</span><h1>${hello}</h1></div>
${nx ? "" : `<a class="btn small" href="#planner">Set exam dates</a>`}</header>

<div class="dash">
<section class="panel d-sheet d-next" aria-labelledby="nbsH">
<div class="sh-main">${next}</div>
<dl class="sh-block" aria-label="About this session">
${tb("Focus", esc(ARE.DIV[focus].code), esc(ARE.DIV[focus].name))}
${tb("Exam", nx ? `${nx.days} day${nx.days === 1 ? "" : "s"}` : "Not booked", nx ? `to ${esc(ARE.DIV[nx.div].code)}, ${esc(fmtDate(nx.date + "T12:00"))}` : `<a href="#planner">Add a date</a>`)}
${tb("Session", `${sessMin} min`, `${W.days} days a week`)}
${tb("This week", `${wkMin} of ${W.total} min`, `<span class="sh-meter" role="img" aria-label="${Math.round(Math.min(1, wkMin / (W.total || 1)) * 100)}% of this week's study time"><i style="width:${Math.round(Math.min(1, wkMin / (W.total || 1)) * 100)}%"></i></span>`)}
${tb("Reviews due", String(dueQ + dueF), dueQ + dueF ? `<a href="${dueF ? "#flashcards" : "#today"}">Review now</a>` : "All caught up")}
</dl>
</section>

${recs3.length ? `<section class="panel d-recs" aria-labelledby="recH"><div class="sec-h"><h2 id="recH">Also worth doing</h2><span class="muted" style="font-size:var(--t-xs)">from your own answers and dates</span></div>
<ul class="rec-list">${recs3.map(r => `<li><span class="rl-t"><b>${esc(r.title)}</b><details class="rec-why"><summary><span class="muted">About ${r.mins} min${r.obj && ARE.OBJ[r.obj] ? `, ${objLabel(r.obj)}` : ""}.</span> Why this?</summary><p>${esc(r.why)}</p><p class="muted">Evidence: ${esc(r.evidence)}</p></details></span>${ARE.P4.recBtn(r)}</li>`).join("")}</ul></section>` : ""}

<nav class="d-quick" aria-label="Quick actions">
<button class="btn" data-act="quick5">5-minute review</button>
<button class="btn" data-act="review-due" ${dueQ ? "" : "disabled"}>Due questions (${dueQ})</button>
<a class="btn" href="#lnotes">Learning notes (${notes.length})</a>
<a class="btn" href="#exams-history">Exam history (${exams.length})</a>
<a class="btn" href="#readiness">Readiness report</a>
</nav>
</div>`;
}
function objLine(c, act) {
  const o = ARE.OBJ[c.key];
  return `<div class="row between" style="flex-wrap:nowrap"><span style="min-width:0"><span class="chip code">${objLabel(c.key)}</span> <span style="font-size:.9rem">${esc(o.title)}</span></span><span class="row" style="flex-wrap:nowrap;gap:8px"><b class="mono">${pct(c.score)}</b>${act && c.qcount ? `<button class="btn small" data-act="quiz" data-obj="${c.key}">Quiz</button>` : ""}</span></div>`;
}
function actAttrs(a) { return Object.entries(a).map(([k, v]) => `data-${k === "a" ? "act" : k}="${esc(v)}"`).join(" "); }

/* ============================================================
   STUDY LIBRARY
   ============================================================ */
function lessonStatus(id) { const s = E.S.lessons[id]; return s && s.done ? '<span class="status done">Complete</span>' : s ? '<span class="status prog">In progress</span>' : '<span class="status">Not started</span>'; }
function lessonCard(l) {
  return `<a class="lessoncard" href="#lesson-${l.id}"><div class="row between"><span class="chip code">${divCode(l.div)} · ${ARE.DIV[l.div].sheet}</span>${lessonStatus(l.id)}</div><h3>${esc(l.title)}</h3><p class="muted" style="font-size:.9rem">${esc(l.summary)}</p><div class="row" style="gap:6px">${(l.obj || []).map(k => `<span class="chip code">${ARE.OBJ[k] ? ARE.OBJ[k].code : k}</span>`).join("")}<span class="muted mono" style="font-size:0.8125rem;margin-left:auto">${l.minutes} min</span></div></a>`;
}
function vLibrary() {
  const q = UI.libQ.toLowerCase();
  const ls = E.lessons.filter(l => DF.ok(l.div) && (!q || (l.title + " " + l.summary + " " + l.body).toLowerCase().includes(q)));
  const done = E.lessons.filter(l => E.S.lessons[l.id] && E.S.lessons[l.id].done).length;
  return `
<div class="stack" style="gap:6px"><span class="eyebrow">${done} of ${E.lessons.length} lessons complete</span><h1>Study Library</h1><p class="muted" style="max-width:70ch">Lessons teach the concept, show it in practice, and end with a knowledge check. A lesson is complete only after you pass its check, and completing a lesson moves an objective to <i>Introduced</i>, never further. Questions decide the rest.</p></div>
<div class="row"><input type="search" id="libQ" placeholder="Search lesson text" value="${esc(UI.libQ)}" style="min-width:260px" aria-label="Search lessons"><span class="muted" style="font-size:var(--t-sm)">${ls.length} lesson${ls.length === 1 ? "" : "s"}</span></div>
${ls.length ? `<div class="grid g3">${ls.map(lessonCard).join("")}</div>` : '<div class="empty">No lessons match.</div>'}
<section class="panel stack"><h2>Curriculum coverage</h2><p class="muted">Objectives that have a lesson today. The content model accepts new lessons through content packs (Backup &amp; data) without changing the app.</p>
<div class="scroll"><table class="tbl"><thead><tr><th>Division</th><th>Objectives</th><th>With a lesson</th><th>With questions</th><th>Lessons</th></tr></thead><tbody>${ARE.DIVISIONS.filter(d => DF.ok(d.id)).map(d => `<tr><td><a href="#div-${d.id}">${d.code} ${d.name}</a></td><td class="mono">${d.objectives.length}</td><td class="mono">${d.objectives.filter(o => E.objLessons[o.key].length).length}</td><td class="mono">${d.objectives.filter(o => E.objQAll[o.key].length).length}</td><td class="mono">${E.lessons.filter(l => l.div === d.id).length}</td></tr>`).join("")}</tbody></table></div></section>`;
}

/* ============================================================
   DIVISIONS
   ============================================================ */
function vDivisions() {
  return `<div class="stack" style="gap:6px"><span class="eyebrow">${esc(ARE.META.guidelines)}</span><h1>The six ARE divisions</h1></div>
<div class="grid g2">${ARE.DIVISIONS.map(d => { const s = E.divStats(d.id); return `<a class="divcard" href="#div-${d.id}"><div class="dc-main"><h3>${d.n}. ${d.name}</h3><p class="muted" style="font-size:.9rem">${d.blurb}</p><div class="row between"><span class="muted" style="font-size:.85rem">${d.objectives.length} objectives · ${d.sections.length} sections</span><b class="mono">${pct(s.readiness)}</b></div>${distBar(s.dist)}</div><div class="dc-side"><b>${d.code}</b><small>${d.sheet}</small></div></a>`; }).join("")}</div>
<section class="panel stack"><h2>Exam format at a glance</h2><div class="scroll"><table class="tbl"><thead><tr><th>Division</th><th>Items</th><th>Scored</th><th>Pretest</th><th>Test time</th><th>Break</th><th>Appointment</th></tr></thead><tbody>${ARE.DIVISIONS.map(d => `<tr><td>${d.code} ${d.name}</td><td class="mono">${d.items}</td><td class="mono">${d.scored}</td><td class="mono">${d.pretest}</td><td class="mono">${ARE.fmtDur(d.time)}</td><td class="mono">${ARE.fmtDur(d.brk)}</td><td class="mono">${ARE.fmtDur(d.appt)}</td></tr>`).join("")}<tr><th>Total</th><td class="mono">490</td><td class="mono">445</td><td class="mono">45</td><td class="mono">19 h 50 min</td><td></td><td class="mono">24 h 20 min</td></tr></tbody></table></div>
<div class="grid g3">${ARE.META.itemTypes.map(t => `<div class="panel" style="padding:14px">${esc(t)}</div>`).join("")}</div>
<p class="muted" style="font-size:.88rem">${esc(ARE.META.itemNote)} ${esc(ARE.META.caseNote)} Pretest items are unscored and unmarked. Source: NCARB, <a href="${ARE.NCARB_LINKS.guidelines}" target="_blank" rel="noopener">ARE 5.0 Guidelines</a> and the division pages (checked ${ARE.NCARB_LINKS.checked}); <a href="${ARE.DRIVE.guidelines}" target="_blank" rel="noopener">your saved copy</a>. Official pages: ${ARE.DIVISIONS.map(d => `<a href="${ARE.NCARB_LINKS.div[d.id]}" target="_blank" rel="noopener">${d.code}</a>`).join(" · ")} · <a href="${ARE.NCARB_LINKS.scheduling}" target="_blank" rel="noopener">scheduling</a>.</p></section>`;
}
function vDivision(id) {
  const d = ARE.DIV[id], s = E.divStats(id);
  const lessons = E.lessons.filter(l => l.div === id);
  const cases = ARE.CASES.filter(c => c.divs.includes(id));
  const due = E.dueIds(q => q.div === id).length, missed = E.missedIds(q => q.div === id).length;
  return `
<div class="tblock"><div class="tb-main"><span class="eyebrow">Division ${d.n} of 6</span><h1>${d.name}</h1><p class="muted" style="max-width:70ch">${d.blurb}</p>
<div class="row"><button class="btn primary" data-act="quiz" data-div="${id}">Adaptive quiz · 10</button>${formButtons(id)}<button class="btn" data-act="review-due" data-div="${id}" ${due ? "" : "disabled"}>Review due (${due})</button><button class="btn" data-act="review-missed" data-div="${id}" ${missed ? "" : "disabled"}>Missed (${missed})</button></div></div>
<div class="tb-side"><div><small>Sheet</small><b>${d.sheet}</b><small style="margin-top:8px">Evidence</small><b>${pct(s.readiness)}</b><small>${E.readyLabel(s.readiness)}</small></div><div><small>Division</small><b>${d.code}</b></div></div></div>

<div class="grid g4"><div class="panel kpi"><b>${d.items}</b><span>Items (${d.scored} scored, ${d.pretest} pretest)</span></div><div class="panel kpi"><b>${ARE.fmtDur(d.time)}</b><span>Test time · break ${ARE.fmtDur(d.brk)} · appointment ${ARE.fmtDur(d.appt)}</span></div><div class="panel kpi"><b>${s.n}</b><span>Questions answered here</span></div><div class="panel kpi"><b>${pct(s.acc)}</b><span>Accuracy here</span></div></div>
<p class="muted" style="margin:0;font-size:var(--t-xs)">Official: <a href="${ARE.NCARB_LINKS.div[d.id]}" target="_blank" rel="noopener">NCARB ${esc(d.name)} page</a> · <a href="${ARE.NCARB_LINKS.guidelines}" target="_blank" rel="noopener">ARE 5.0 Guidelines</a> (figures checked ${ARE.NCARB_LINKS.checked})</p>

<section class="stack"><h2>Sections and objectives</h2>${d.sections.map(sec => `
<div class="panel stack"><div class="row between"><h3>Section ${sec.n}: ${sec.name}</h3><span class="chip code">${sec.w[0]}–${sec.w[1]}%${sec.approx ? " · verify" : ""}</span></div>${bar(sec.mid / 40, "var(--sand)")}
<div class="list">${sec.obj.map(([code]) => { const k = id + "-" + code, o = ARE.OBJ[k], c = E.comp(k), ls = E.objLessons[k]; return `
<div class="objrow"><span class="chip code">${code}</span><span style="min-width:0"><span>${esc(o.title)}</span>${o.lvl ? ` <span class="chip code" title="${o.lvl === "A/E" ? "Analyze/Evaluate" : "Understand/Apply"}">${o.lvl}</span>` : ""}${o.pct ? ` <span class="chip code">${o.pct[0]}–${o.pct[1]}%</span>` : ""}<br>${hbRefs(k).length ? `<span class="muted" style="font-size:.82rem">AHPP ${hbRefs(k).slice(0, 2).map(r => "§" + r.sec + " p. " + r.pg).join(" · ")}${hbRefs(k).length > 2 ? " · …" : ""}</span><br>` : ""}<span class="muted" style="font-size:.82rem">${ls.length ? ls.map(lid => `<a href="#lesson-${lid}">${esc(E.LMAP[lid].title)}</a>`).join(" · ") : "Lesson not written yet"} · ${c.qcount} question${c.qcount === 1 ? "" : "s"}${c.n ? ` · ${c.n} answered · ${pct(c.score)}` : ""} · ${Math.min(E.reinforce(k), 99)}/${E.REINFORCE_TARGET} reps</span></span><span class="hide-sm">${lvPill(c.level, c)}</span><span class="hide-sm">${c.qcount ? `<button class="btn small" data-act="quiz" data-obj="${k}">Quiz</button>` : ""}</span></div>`; }).join("")}</div></div>`).join("")}
<p class="muted" style="font-size:.85rem">Objective wording and section weights: ${esc(ARE.META.guidelines)} and NCARB's division pages. Objective-level percentages and cognitive levels appear where the Guidelines list them. “AHPP” references point to sections and pages in your Handbook.</p></section>

${ARE.P4 && ARE.P4.conceptMap ? ARE.P4.conceptMap(id) : ""}
<section class="stack"><h2>Lessons</h2>${lessons.length ? `<div class="grid g3">${lessons.map(lessonCard).join("")}</div>` : '<div class="empty">No lessons yet.</div>'}</section>
<section class="stack"><h2>Official practice exam</h2>${officialCard(id, true)}</section>
${cases.length ? `<section class="stack"><h2>Case studies</h2><div class="grid g2">${cases.map(caseCard).join("")}</div></section>` : ""}
${ARE.PODCAST.forDiv(id).length ? `<section class="panel stack"><div class="row between"><h2>Podcast episodes for this division</h2><a class="btn small" href="#podcast" data-act="podfilter" data-v="${id}">See all ${ARE.PODCAST.forDiv(id).length} →</a></div><p class="muted">Free episodes of the ${esc(ARE.PODCAST.show)} that match this division. ${ARE.PODCAST.forDiv(id).filter(e => ARE.PODCAST.heard(e.id)).length} listened.</p></section>` : ""}
<section class="panel stack"><h2>Handbook topics for this division</h2><div class="row">${ARE.HANDBOOK.topics.filter(t => t.objs.some(k => k.startsWith(id + "-"))).map(t => `<button class="chip" data-act="hbopen" data-id="${t.id}">${esc(t.topic)}</button>`).join("")}</div></section>`;
}

/* ============================================================
   LESSON
   ============================================================ */
function reinforceRow(objs) {
  if (!objs.length) return "";
  const T = E.REINFORCE_TARGET;
  return `<div class="reinf" title="Times you've met each objective across lectures, lessons, quick checks, flashcards, quizzes and exams. Aim for ${T}+."><span class="eyebrow">Repetitions</span>${objs.map(k => { const n = E.reinforce(k); return `<span class="rf"><span class="mono">${objLabel(k)}</span>${bar(n / T, n >= T ? "var(--ok)" : "var(--accent)")}<span class="mono muted">${Math.min(n, 99)}/${T}</span></span>`; }).join("")}</div>`;
}
function richBody(l) {
  // number the h3 sections and mark glossary terms (first use only) for hover/tap definitions
  let n = 0; let html = String(l.body).replace(/<h3([^>]*)>/g, (m, at) => `<h3${at}><span class="hn">${String(++n).padStart(2, "0")}</span>`);
  const terms = E.glossary.filter(g => g.term.length > 3).sort((a, b) => b.term.length - a.term.length).slice(0, 400);
  const used = new Set(); let inSvg = false; // never link terms inside drawings: an HTML span inside <svg> text breaks the drawing
  html = html.replace(/(<[^>]+>)|([^<]+)/g, (m, tag, text) => {
    if (tag) { if (/^<svg\b/i.test(tag)) inSvg = true; else if (/^<\/svg>/i.test(tag)) inSvg = false; return tag; } if (inSvg) return text; let t = text;
    for (const g of terms) {
      if (used.has(g.term)) continue;
      const re = new RegExp("(^|[^A-Za-z-])(" + g.term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![A-Za-z-])", "i");
      const mm = t.match(re); if (!mm) continue;
      used.add(g.term);
      const i = mm.index + mm[1].length;
      t = t.slice(0, i) + "\u0001" + g.term + "\u0002" + mm[2] + "\u0003" + t.slice(i + mm[2].length);
    }
    return t.replace(/\u0001([^\u0002]*)\u0002([^\u0003]*)\u0003/g, (x, term, word) => `<span class="term" tabindex="0" data-term="${esc(term)}">${word}</span>`);
  });
  return html;
}
function completeCard(l, st, check) {
  const done = !!st.done, need = Math.ceil(check.length * 2 / 3);
  return `<section class="complete-card ${done ? "done" : ""}"><span class="cc-i" aria-hidden="true">${done ? "✓" : "○"}</span><div style="flex:1;min-width:0"><b>${done ? "Lesson complete" : "Complete this lesson"}</b><p class="muted" style="font-size:var(--t-sm)">${done ? "Completed " + fmtDate(st.done) + (st.check ? " · knowledge check " + st.check.c + "/" + st.check.n : "") + ". Your competency still depends on answering questions over time." : `Pass the knowledge check (${need} of ${check.length} correct). Reading alone doesn't count toward competency.`}</p></div><button class="btn ${done ? "" : "primary"}" data-act="check" data-id="${l.id}" ${check.length ? "" : "disabled"}>${done ? "Retake check" : "Start knowledge check"}</button></section>`;
}
function lessonNav(l) {
  const list = E.lessons.filter(x => x.div === l.div), i = list.indexOf(l);
  const prev = list[i - 1], next = list[i + 1];
  const nextDiv = !next ? E.lessons.find(x => ARE.DIVISIONS.findIndex(d => d.id === x.div) === ARE.DIVISIONS.findIndex(d => d.id === l.div) + 1) : null;
  const n = next || nextDiv;
  return `<nav class="lnav" aria-label="Lesson navigation">${prev ? `<a href="#lesson-${prev.id}"><small>← Previous</small><b>${esc(prev.title)}</b></a>` : `<a href="#div-${l.div}"><small>← Division</small><b>${esc(ARE.DIV[l.div].name)}</b></a>`}${n ? `<a class="next" href="#lesson-${n.id}"><small>Next${nextDiv ? " · " + divCode(n.div) : ""} →</small><b>${esc(n.title)}</b></a>` : `<a class="next" href="#library"><small>Library →</small><b>All lessons</b></a>`}</nav>`;
}
function recallSection(l) {
  const terms = E.glossary.filter(g => g.lesson === l.id).slice(0, 4);
  return `${terms.length ? `<details class="panel recall-wrap" id="s-recall"><summary><b>Recall the terms</b> <span class="muted">· ${terms.length} from memory</span></summary><div class="stack" style="margin-top:10px">${terms.map((g, i) => `<div class="recall" data-term="${esc(g.term)}"><p><b>Term:</b> ${esc(g.def)}</p><div class="row"><input type="text" aria-label="Term" placeholder="Type the term" data-recall="${i}" autocomplete="off" autocapitalize="off"><button class="btn small" data-act="recallchk">Check</button></div><p class="recall-fb" hidden></p></div>`).join("")}</div></details>` : ""}
<details class="panel"><summary><b>Explain it back</b> <span class="muted">· in your own words</span></summary><div class="stack" style="margin-top:10px"><p class="muted" style="margin:0">In 3–4 sentences, explain the main idea of this lesson as if to a junior colleague. Then compare with the summary${ARE.AI.active() ? " or ask the tutor to grade it" : ""}.</p>
<textarea data-note="explain:${l.id}" placeholder="Your explanation">${esc(E.S.notes["explain:" + l.id] || "")}</textarea>
<div class="row"><button class="btn small" data-act="toc" data-target="s-takeaways">Compare with summary</button>${ARE.AI.active() ? `<button class="btn small" data-act="gradeexplain" data-id="${l.id}">Tutor: grade my explanation</button>` : ""}</div></div></details>`;
}
/* cognitive demand on a 3-level scale, from the readiness engine's question levels */
function cogLevel(q) { const L = ARE.R.level(q); return L === "recall" ? "Level 1 · recall and comprehension" : L === "apply" ? "Level 2 · application" : "Level 3 · analysis and judgment"; }
/* knowledge check: lessons marked "varied" draw a fresh set each attempt, one item per objective first,
   at least two above recall level, avoiding questions answered in the last 14 days where possible */
function checkSet(l) {
  const fixed = (l.check || []).filter(q => E.QMAP[q]);
  if (l.checkMode !== "varied") return fixed;
  const pool = E.questions.filter(q => q.lesson === l.id && !q.case && !isDrill(q) && (q.type === "mc" || q.type === "ms" || q.type === "calc"));
  if (pool.length < 6) return fixed;
  const recent = new Set(E.S.attempts.filter(a => Date.now() - a.t < 14 * DAY).map(a => a.q));
  const sh = E.shuffle(pool.slice()).sort((a, b) => recent.has(a.id) - recent.has(b.id));
  const pick = [];
  (l.obj || []).forEach(k => { const q = sh.find(x => x.obj === k && !pick.includes(x)); if (q) pick.push(q); });
  const hi = (q) => ARE.R && ARE.R.level(q) !== "recall";
  while (pick.filter(hi).length < 2) { const q = sh.find(x => hi(x) && !pick.includes(x)); if (!q) break; const lo = pick.findIndex(x => !hi(x)); if (pick.length >= 5 && lo >= 0) pick.splice(lo, 1); pick.push(q); }
  sh.forEach(q => { if (pick.length < 5 && !pick.includes(q)) pick.push(q); });
  return pick.slice(0, 5).map(q => q.id);
}
/* what this lesson has shown so far: reading, completion, initial comprehension, competency, retention */
function lessonProgress(l, st) {
  const read = st.pos ? Math.round((st.pos.max || st.pos.pct || 0) * 100) : 0;
  const objs = (l.obj || []).map(k => ({ k, c: E.comp(k), e: ARE.R ? ARE.R.obj(k) : null }));
  const prof = objs.filter(o => o.c.level >= 3).length, mast = objs.filter(o => o.c.level >= 4).length;
  const row = (t, v, d) => `<div class="lp-row"><span class="lp-t">${t}</span><span class="lp-v">${v}</span><span class="lp-d muted">${d}</span></div>`;
  return `<div class="panel lprog"><span class="eyebrow">Your progress in this lesson</span>
${row("Engagement", read ? read + "% read" : st.viewed ? "Opened" : "Not started", "How far you've read. Reading builds familiarity, not competency.")}
${row("Completion", st.done ? "Complete ✓" : "Not yet", "Pass the knowledge check (two-thirds correct) to complete the lesson.")}
${row("Initial comprehension", st.check ? `${st.check.c} of ${st.check.n} on the last check` : "No check yet", "A short check shows first understanding. It doesn't prove mastery of an objective.")}
${row("Demonstrated competency", `${prof} of ${objs.length} objectives Proficient or better`, "Comes from questions answered correctly across more than one day, including application questions.")}
${row("Long-term retention", `${mast} of ${objs.length} Mastered`, "Needs correct answers again a week or more later.")}
<div class="lp-objs">${objs.map(o => `<div class="row" style="gap:6px;flex-wrap:nowrap"><span class="chip code">${objLabel(o.k)}</span>${lvPill(o.c.level)}<span class="muted" style="font-size:var(--t-xs);min-width:0">${esc(ARE.OBJ[o.k].title)}</span></div>`).join("")}</div></div>`;
}
function goSec() {
  const sec = UI.pendingSec; UI.pendingSec = null; if (!sec) return;
  const el = document.getElementById(sec); if (!el) return;
  const d = el.closest("details"); if (d) d.open = true;
  el.scrollIntoView({ behavior: "smooth", block: "start" }); el.classList.add("sec-flash"); setTimeout(() => el.classList.remove("sec-flash"), 1800);
}
function vLesson(id) {
  const l = E.LMAP[id], d = ARE.DIV[l.div], st = E.S.lessons[id] || {};
  const takeaways = (ARE.TAKEAWAYS[id] || l.takeaways || []);
  const deep = (ARE.DEEP || {})[id] || {};
  const hbs = hbTopicsFor(l.obj || []);
  const check = (l.check || []).filter(q => E.QMAP[q]);
  const lastCheck = st.check;
  const terms = E.glossary.filter(g => g.lesson === id);
  const eps = ARE.PODCAST.forLesson(id);
  const hasTips = l.diagram && /data-tip=/.test(l.diagram);
  const nBody = (l.body.match(/<h3/g) || []).length;
  const deepSecs = (deep.sections || []).map((s, i) => `<details class="godeeper"><summary><h3>${esc(s.h)}</h3><span class="gd-tag">Go deeper</span></summary>${s.html}</details>`).join("");
  const secs = [["obj", "Overview"], ["content", "Lesson"], l.diagram ? ["fig", "Diagram"] : null, terms.length ? ["terms", "Key terms"] : null, (l.formulas || []).length ? ["formulas", "Formulas"] : null, (l.tryit || []).length ? ["try", "Try it"] : null, ["example", "Worked example"], ["exam", "On the exam"], ["practice", "Practice"], ["takeaways", "Summary"], ["check", "Knowledge check"], ["refs", "References"], ["notes", "My notes"]].filter(Boolean);
  const tocLinks = secs.map(([k, t]) => `<a href="#lesson-${id}" data-act="toc" data-target="s-${k}">${t}</a>`).join("");
  return `
<div class="tblock lesson-head"><div class="tb-main"><span class="eyebrow">${d.code} · ${esc(d.name)} · ${l.minutes} min · ${esc(l.level || "Core")}</span><h1>${esc(l.title)}</h1><p class="muted lh-sum">${esc(l.summary)}</p>
<div class="row lh-chips">${(l.obj || []).map(k => `<a class="chip code" href="#div-${l.div}" title="${esc(ARE.OBJ[k].title)}">${objLabel(k)}</a>`).join("")}${bmBtn("lesson", id, l.title)}</div>
<div class="lesson-actions"><button class="btn primary" data-act="check" data-id="${id}" ${check.length ? "" : "disabled"}>${lastCheck ? "Retake check" : "Knowledge check"}</button><button class="btn ghost" data-act="tutor" data-m="simple">✦ Ask tutor</button>
<details class="more-acts"><summary class="btn ghost" aria-label="More study tools">More ▾</summary><div class="more-menu"><button class="btn ghost" data-act="fcdeck" data-lesson="${id}">Flashcards for this lesson</button><button class="btn ghost" data-act="quiz" data-obj="${(l.obj || [])[0] || ""}">Quiz on ${objLabel((l.obj || [])[0] || "")}</button><button class="btn ghost" data-act="confused" data-obj="${(l.obj || [])[0] || ""}">I'm confused: explain simply</button></div></details></div>
<details class="reinf-wrap"><summary class="muted">Repetitions toward each objective</summary>${reinforceRow(l.obj || [])}</details></div>
<div class="tb-side"><div><small>Status</small>${lessonStatus(id)}${lastCheck ? `<small style="margin-top:8px">Last check</small><b>${lastCheck.c}/${lastCheck.n}</b>` : ""}</div><div><small>Sheet</small><b>${d.sheet}</b></div></div></div>
<nav class="lesson-jump" aria-label="Jump to section">${tocLinks}</nav>
${st.pos && st.pos.pct > 0.08 && st.pos.pct < 0.95 && st.pos.sec ? `<div class="resume-bar" role="note"><span>You stopped at <b>${esc(st.pos.title || "a section")}</b> (${Math.round(st.pos.pct * 100)}% through).</span><button class="btn small primary" data-act="gosec" data-lesson="${id}" data-sec="${esc(st.pos.sec)}">Resume reading</button></div>` : ""}
<div class="lesson"><article class="stack lesson-art" style="min-width:0">
<section class="sec" id="s-obj"><h2>Overview</h2>
<div class="intro prose"><p>${esc(l.why)}</p></div>
<div class="panel objbox"><span class="eyebrow">By the end of this lesson you can</span><ul>${l.objectives.map(o => `<li>${esc(o)}</li>`).join("")}</ul></div>
${lessonProgress(l, st)}</section>
<section class="sec" id="s-content"><h2>Lesson</h2><div class="prose" id="lessonBody">${richBody({ ...l, body: l.body + deepSecs })}</div></section>
${l.diagram ? `<section class="sec" id="s-fig"><h2>Diagram ${hasTips ? "<small>Tap the underlined labels</small>" : ""}</h2><div class="figure lfig">${l.diagram}</div>${hasTips ? `<div class="tipbox" id="tipbox" aria-live="polite"><span class="muted">Tap any underlined label in the diagram to see what it is and why it matters.</span></div>` : ""}</section>` : ""}
${terms.length ? `<section class="sec" id="s-terms"><h2>Key terms <small>${terms.length}</small></h2><dl class="terms">${terms.slice(0, 5).map(g => `<div class="term-row"><dt>${esc(g.term)}</dt><dd>${esc(g.def)}</dd></div>`).join("")}</dl>${terms.length > 5 ? `<details class="fold"><summary>Show ${terms.length - 5} more term${terms.length - 5 === 1 ? "" : "s"}</summary><dl class="terms">${terms.slice(5).map(g => `<div class="term-row"><dt>${esc(g.term)}</dt><dd>${esc(g.def)}</dd></div>`).join("")}</dl></details>` : ""}<div class="row"><button class="btn small" data-act="fcdeck" data-lesson="${id}">Study these as flashcards</button></div></section>` : ""}
${(l.formulas || []).length ? `<section class="sec" id="s-formulas"><h2>Formulas</h2><div>${l.formulas.map(f => `<div class="formula"><b>${esc(f.name)}</b><span><code>${esc(f.f)}</code>${f.note ? `<br><span class="muted" style="font-size:.85rem">${esc(f.note)}</span>` : ""}</span></div>`).join("")}</div></section>` : ""}
${(l.tryit || []).length ? `<section class="sec" id="s-try"><h2>Try it <small>Move the sliders</small></h2><div class="grid g2">${l.tryit.filter(k => TRY[k]).map(tryWidget).join("")}</div></section>` : ""}
<section class="sec" id="s-example"><h2>Worked example <small>${esc(l.example.title.replace(/^(Worked example|Applying it)\s*[:·—-]\s*/i, ""))}</small></h2><div class="prose panel">${l.example.html}</div></section>
<section class="sec" id="s-exam"><h2>On the exam</h2>
<div class="panel exambox"><span class="eyebrow">How NCARB tests this</span><p>${esc(l.exam)}</p>${(deep.tips || []).length ? `<ul>${deep.tips.map(t => `<li>${t}</li>`).join("")}</ul>` : ""}</div>
<h3 class="sub">Common mistakes</h3><ul class="traps">${l.mistakes.map(m => `<li>${esc(m)}</li>`).join("")}</ul></section>
<section class="sec" id="s-practice"><h2>Practice <small>Not scored</small></h2>
${(l.quick || []).length ? `<div class="stack">${l.quick.map((qq, qi) => `<div class="panel stack qq" data-qq="${qi}"><b>${esc(qq.q)}</b><div class="opts">${qq.opts.map((o, oi) => `<button class="opt" data-act="qq" data-qi="${qi}" data-oi="${oi}"><span class="mk">${String.fromCharCode(65 + oi)}</span><span>${esc(o)}</span></button>`).join("")}</div><div class="qq-fb" hidden></div></div>`).join("")}</div>` : ""}
<div class="panel stack" id="s-scenario"><span class="eyebrow">Scenario · think first, then reveal</span><p style="margin:0">${esc(l.scenario.prompt)}</p><label class="f">Your answer (saved to your notes)<textarea data-note="scenario:${id}" placeholder="Write your reasoning before revealing">${esc(E.S.notes["scenario:" + id] || "")}</textarea></label>
<details><summary class="btn small" style="width:max-content">Reveal model answer</summary><div class="prose" style="margin-top:10px">${esc(l.scenario.answer)}</div></details></div>
${recallSection(l)}</section>
<section class="sec" id="s-takeaways"><h2>Summary <small>Remember these</small></h2><ul class="takeaways">${takeaways.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
${l.canada ? `<div class="note-canada"><b>Canadian practice note (not on the ARE).</b> ${esc(l.canada)}</div>` : ""}</section>
<section class="sec" id="s-check"><h2>Knowledge check</h2>${completeCard(l, st, check)}
<div class="row" style="margin-top:10px">${(l.obj || []).map(k => E.objQ[k].length ? `<button class="btn small" data-act="quiz" data-obj="${k}">More questions on ${objLabel(k)}</button>` : "").join("")}</div></section>
<section class="sec" id="s-refs"><h2>References <small>${l.refs.length}</small></h2>
<details class="fold"><summary>Show the ${l.refs.length} sources for this lesson, the Handbook pages and podcast episodes</summary>
<div class="scroll"><table class="tbl"><thead><tr><th>Source</th><th>Access</th></tr></thead><tbody>${l.refs.map(r => `<tr><td>${refLink(r.t)}</td><td>${esc(r.a)}</td></tr>`).join("")}</tbody></table></div>
${hbs.length ? `<div class="panel stack"><span class="eyebrow">${esc(ARE.HANDBOOK.title)}, ${esc(ARE.HANDBOOK.edition)}</span>${hbs.map(t => `<div class="row between" style="flex-wrap:nowrap"><span style="min-width:0"><b>${esc(t.topic)}</b><br><span class="muted" style="font-size:.85rem">${t.sections.map(sn => "§" + sn + " p. " + ARE.HB_SEC[sn].p).join(" · ")}${E.S.hbLoc[t.id] ? " · Your note: " + esc(E.S.hbLoc[t.id]) : ""}</span></span><button class="btn small" data-act="hbopen" data-id="${t.id}">Open topic</button></div>`).join("")}
${(l.obj || []).some(k => hbRefs(k).length) ? `<details><summary class="muted">Handbook pages for each objective</summary>${(l.obj || []).filter(k => hbRefs(k).length).map(k => `<div style="margin-top:8px"><span class="chip code">${objLabel(k)}</span><ul style="margin:6px 0 0;padding-left:18px">${hbRefs(k).map(r => `<li style="font-size:.9rem">${hbRefLine(r)}</li>`).join("")}</ul></div>`).join("")}<p style="margin-top:8px"><a href="${ARE.HANDBOOK.fileUrl}" target="_blank" rel="noopener">Open your Handbook PDF in Drive ↗</a></p></details>` : ""}</div>` : ""}
${eps.length ? `<div class="stack" id="s-listen"><h3 class="sub">Listen <span class="muted" style="font-weight:400">· ${esc(ARE.PODCAST.by)}, free</span></h3><div class="pod-list">${eps.map(e => ARE.PODCAST.row(e, { lessons: false })).join("")}</div></div>` : ""}</details></section>
<section class="sec" id="s-notes"><h2>My notes</h2><textarea data-note="lesson:${id}" placeholder="Notes for this lesson save automatically" style="min-height:160px">${esc(E.S.notes["lesson:" + id] || "")}</textarea></section>
${lessonNav(l)}
</article>
<nav class="lesson-toc" aria-label="On this page"><div class="toc-prog"><i id="tocProg"></i></div>${tocLinks}</nav></div>`;
}

/* ============================================================
   PRACTICE EXAMS
   ============================================================ */
/* Practice Exams: one hub with five views (Platform Refinement 2A). The tabs come from PTABS.exams. */
const PX_MODE = { practice: "Practice", exam: "Timed", review: "Review", check: "Knowledge check", case: "Case study", official: "NCARB official", diag: "Diagnostic" };
function vExams(h) {
  const view = (h || "exams").replace(/^exams-?/, "") || "adaptive";
  const resume = E.loadSession();
  const head = `<div class="stack" style="gap:6px"><span class="eyebrow">${(() => { const sa = E.questions.filter(q => !E.generated(q)).length, ci = ARE.CASES.reduce((s, c) => s + c.questions.length, 0); return `${(sa + ci).toLocaleString()} original items in the bank (${sa.toLocaleString()} stand-alone + ${ci} in case studies)`; })()}</span><h1>Practice Exams</h1></div>
${resume && !resume.done ? `<div class="panel row between"><span><b>Unfinished: ${esc(resume.title)}</b><br><span class="muted">${Object.keys(resume.resp).length} of ${resume.qids.length} answered</span></span><span class="row"><a class="btn primary" href="#quiz">Resume</a><button class="btn small" data-act="discard">Discard</button></span></div>` : ""}`;
  const body = view === "custom" ? (ARE.P5 ? ARE.P5.builder() : "")
    : view === "full" ? pxFull()
    : view === "coverage" ? (ARE.P5 ? ARE.P5.coverage() + ARE.P5.objCoverage() : "")
    : view === "history" ? pxHistory()
    : pxAdaptive();
  return head + body;
}
document.addEventListener("change", (e) => { if (e.target && e.target.id === "pxAdaptDiv") UI.adaptDiv = e.target.value; });
function pxAdaptive() {
  const f = DF.get(), inDiv = f === "all" ? null : (q => q.div === f), dv = f === "all" ? "" : ` data-div="${f}"`;
  const due = E.dueIds(inDiv), missed = E.missedIds(inDiv), flagged = Object.keys(E.S.flags).filter(k => E.S.flags[k] && E.QMAP[k] && DF.ok(E.QMAP[k].div));
  const focus = (ARE.PATH && ARE.PATH.focus && ARE.PATH.focus()) || ARE.DIVISIONS[0].id;
  const div = f !== "all" ? f : ARE.DIV[UI.adaptDiv] ? UI.adaptDiv : focus;
  return `<section class="panel stack" id="px-quick"><div class="sec-h"><h2>Start from your record</h2><span class="muted" style="font-size:var(--t-xs)">Original ARE Academy questions</span></div>
<div class="qstart">
  ${(() => { const t = ARE.A ? ARE.A.targetedSummary() : { n: 0, c: {} }; return `<button class="qs on qs-t" data-act="targeted" ${t.n ? "" : "disabled"}><b>${t.n}</b><span>Targeted practice</span><small>${Object.entries(t.c).map(([k, v]) => v + " · " + esc(k.toLowerCase())).join("; ") || "Answer some questions first"}</small></button>`; })()}
  <button class="qs" data-act="review-due"${dv} ${due.length ? "" : "disabled"}><b>${due.length}</b><span>Due for review</span><small>Spaced repetition (SM-2)</small></button>
  <button class="qs" data-act="review-missed"${dv} ${missed.length ? "" : "disabled"}><b>${missed.length}</b><span>Previously missed</span><small>Latest answer was wrong</small></button>
  <button class="qs" data-act="review-flagged"${dv} ${flagged.length ? "" : "disabled"}><b>${flagged.length}</b><span>Flagged</span><small>Flag any question in a quiz</small></button>
</div></section>
<section class="panel stack" id="px-adaptive"><h2>Adaptive set</h2>
<p class="muted" style="max-width:70ch;margin:0">Questions you missed or that are due come first, then ones you haven't answered, at a difficulty matched to your current level in each objective. Feedback after each answer.</p>
<div class="row" style="align-items:flex-end"><label class="f">Division<select id="pxAdaptDiv">${ARE.DIVISIONS.map(d => `<option value="${d.id}" ${d.id === div ? "selected" : ""}>${d.code} ${esc(d.name)}</option>`).join("")}</select></label>
<button class="btn primary" data-act="adaptset" data-n="10">Start 10 questions</button><button class="btn" data-act="adaptset" data-n="25">25 questions</button></div>
<p class="muted" style="margin:0;font-size:var(--t-sm)">To choose sections, objectives, level, difficulty or a timed set, use <a href="#exams-custom">Custom practice</a>.</p></section>`;
}
function pxFull() {
  const seen = new Set(E.S.attempts.map(a => a.q));
  const card = (d) => {
    const logs = E.S.results.filter(r => r.mode === "exam" && r.div === d.id && r.form);
    const firsts = ["A", "B", "C"].map(f => logs.find(r => r.form === f)).filter(Boolean);
    const sc = (r) => r ? `${pct(r.correct / r.n)}` : "—";
    const last = logs[logs.length - 1], best = firsts.slice().sort((a, b) => b.correct / b.n - a.correct / a.n)[0];
    const rows = ["A", "B", "C", "R"].map(f => {
      const n = logs.filter(r => r.form === f).length;
      let sh = "Varies";
      if (f !== "R") { const F = E.buildForm(d.id, f); sh = pct(F.ids.filter(id => seen.has(id)).length / F.ids.length); }
      return `<tr><th scope="row">${f === "R" ? "Randomized" : "Form " + f}</th><td class="mono">${sh}</td><td class="mono">${n || "—"}</td><td><button class="btn small" data-act="form" data-div="${d.id}" data-form="${f}" title="${f === "R" ? "New random form each time" : "Fixed form " + f}">Start</button></td></tr>`; }).join("");
    return `<div class="panel stack fx-card"><div class="row between"><h3>${d.code} <span class="muted" style="font-weight:500;font-size:var(--t-sm)">${esc(d.name)}</span></h3><span class="chip code">real: ${d.items} items · ${ARE.fmtDur(d.time)}</span></div>
<dl class="fx-sum"><div><dt>Attempts</dt><dd>${logs.length}</dd></div><div><dt>Last</dt><dd>${sc(last)}</dd>${last ? `<small>${fmtDate(last.t)}</small>` : ""}</div><div><dt>Best first sitting</dt><dd>${sc(best)}</dd>${best ? `<small>Form ${best.form}</small>` : ""}</div></dl>
<table class="tbl fx-forms"><thead><tr><th scope="col">Form</th><th scope="col">Already seen</th><th scope="col">Attempts</th><th scope="col"><span class="sr-only">Start</span></th></tr></thead><tbody>${rows}</tbody></table>
<p class="muted" style="font-size:var(--t-xs);margin:0">${formOverlapNote(d.id)}</p></div>`;
  };
  return `<section class="stack" id="px-forms"><h2>Full-length practice exams</h2><p class="muted" style="max-width:75ch;margin:0">Three fixed forms (A, B, C) and a randomized form per division, at the real exam's item count, section weights and pace, in the NCARB-style testing screen. Only original multiple-choice, check-all-that-apply and hotspot questions are used. The bank isn't yet large enough for fully separate forms, so forms share some questions.</p>
<p class="muted" style="max-width:75ch;margin:0;font-size:var(--t-sm)"><b>Already seen</b> is the share of a form's questions you have answered before; the higher it is, the more the score measures recall of those questions. <b>Best first sitting</b> counts only your first attempt at Forms A, B and C.</p>
<div class="fx-grid">${ARE.DIVISIONS.filter(d => DF.ok(d.id)).map(card).join("")}</div>
<div class="panel stack"><h3>Learn the testing screen first</h3><p class="muted" style="font-size:.9rem">Open the calculator and whiteboard now to get used to them. In an exam they sit in the top bar. Drag either panel by its title bar.</p><div class="row"><button class="btn" data-act="tool-calc">Open calculator</button><button class="btn" data-act="tool-board">Open whiteboard</button><button class="btn" data-act="tutorial">5-item interface tutorial</button></div></div></section>
<section class="stack" id="px-ncarb"><h2>NCARB official practice exams <small class="muted" style="font-weight:400">kept separate · taken on NCARB's site</small></h2><p class="muted" style="max-width:75ch">${esc(ARE.NCARB_PE.note)} A logged result counts like a timed simulation toward that division's readiness for 30 days.</p>
<div class="grid g3">${ARE.DIVISIONS.filter(d => DF.ok(d.id)).map(d => officialCard(d.id)).join("")}</div></section>`;
}
function pxHistory() {
  const byType = {}; E.S.attempts.forEach(a => { const q = E.QMAP[a.q]; if (!q) return; const t = q.case ? "case" : q.type; byType[t] = byType[t] || [0, 0]; byType[t][0]++; if (a.ok) byType[t][1]++; });
  const typeName = { mc: "Multiple choice", ms: "Check all that apply", calc: "Calculation", order: "Sequencing drill", match: "Matching drill", hot: "Hotspot", case: "Case study items" };
  const f = DF.get(), R = E.S.results.filter(r => f === "all" || r.div === f).reverse(), hid = E.S.results.length - R.length;
  return `<section class="panel stack" id="px-hist"><h2>History <span class="muted" style="font-weight:500;font-size:var(--t-sm)">${R.length} session${R.length === 1 ? "" : "s"}${f !== "all" ? " in " + ARE.DIV[f].code : ""}</span></h2>${hid ? `<p class="muted" style="margin:0;font-size:var(--t-sm)">${hid} session${hid === 1 ? "" : "s"} in other divisions or mixed ${hid === 1 ? "is" : "are"} hidden by the division filter.</p>` : ""}${R.length ? `<div class="scroll"><table class="tbl"><thead><tr><th>Date</th><th>Session</th><th>Mode</th><th>Score</th><th>Time</th></tr></thead><tbody>${R.map(r => `<tr><td class="mono">${fmtDate(r.t)}</td><td>${esc(r.title || "")}</td><td>${PX_MODE[r.mode] || esc(r.mode || "")}</td><td class="mono">${r.n ? `${r.correct}/${r.n} (${pct(r.correct / r.n)})` : "—"}</td><td class="mono">${r.dur ? fmtMin(r.dur / 60000) : "—"}</td></tr>`).join("")}</tbody></table></div>` : '<div class="empty">Completed sessions appear here.</div>'}</section>
<section class="panel stack"><h2>Accuracy by question type</h2>${Object.keys(byType).length ? `<div class="list">${Object.entries(byType).map(([t, [n, ok]]) => `<div class="row between"><span>${typeName[t] || t}</span><span class="row"><span class="muted mono">${ok}/${n}</span><b class="mono" style="width:56px;text-align:right">${pct(ok / n)}</b></span></div>`).join("")}</div>` : '<div class="empty">No answers yet.</div>'}</section>`;
}
function formOverlapNote(div) {
  const F = ["A", "B", "C"].map(f => E.buildForm(div, f)), S = F.map(x => new Set(x.ids.slice(0, x.discrete)));
  const ov = [[0, 1], [0, 2], [1, 2]].map(([a, b]) => [...S[a]].filter(id => S[b].has(id)).length);
  return ov.some(Boolean) ? `Shared stand-alone questions (of ${F[0].discrete} per form): A–B ${ov[0]}, A–C ${ov[1]}, B–C ${ov[2]}.` : "Forms A–C share no stand-alone questions.";
}
function formButtons(div, compact) {
  const done = (f) => E.S.results.filter(r => r.div === div && r.form === f).length;
  return ["A", "B", "C", "R"].map(f => `<button class="btn ${f === "A" && !compact ? "" : ""} small" data-act="form" data-div="${div}" data-form="${f}" title="${f === "R" ? "New random form each time" : "Fixed form " + f}">${f === "R" ? "Randomized" : "Form " + f}${done(f) ? ` <span class="muted">×${done(f)}</span>` : ""}</button>`).join("");
}
function parseMin(s) { const m = s.match(/(\d+)\s*h\s*(\d+)?/); return m ? (+m[1]) * 60 + (+(m[2] || 0)) : 180; }

/* ---------- NCARB official practice exams ---------- */
UI.peFlags = {};
function officialCard(divId, full) {
  const pe = ARE.NCARB_PE.exams[divId]; if (!pe) return "";
  const d = ARE.DIV[divId];
  const logs = E.S.results.filter(r => r.mode === "official" && r.div === divId);
  const last = logs[logs.length - 1];
  const flags = UI.peFlags[divId] || new Set();
  const today = E.dayKey(Date.now());
  return `<div class="panel stack"><div class="row between"><h3>${d.code} · NCARB practice exam</h3><span class="chip code">${pe.n} items · ${ARE.fmtDur(d.time)}</span></div>
<p class="muted" style="font-size:.88rem">${last ? `Last logged: <b class="mono">${last.correct}/${last.n} (${pct(last.correct / last.n)})</b> on ${fmtDate(last.t)}${logs.length > 1 ? ` · ${logs.length} attempts` : ""}` : "Not taken yet. Best used near your exam date, after the division's objectives reach Proficient."}</p>
<div class="row"><a class="btn ${full ? "primary" : ""} small" href="${pe.url}" target="_blank" rel="noopener">Open your saved copy ↗</a><a class="btn ghost small" href="${ARE.NCARB_LINKS.practice}" target="_blank" rel="noopener">NCARB practice exams ↗</a></div>
<p class="muted" style="margin:0;font-size:var(--t-xs)">The official, scored version is in your NCARB Record (Exams → Additional Resources).</p>
<details><summary class="btn small ghost" style="width:max-content;padding-left:0">Log a result</summary><div class="stack" style="margin-top:10px">
<div class="row" style="align-items:flex-end"><label class="f">Date<input type="date" id="pe-date-${divId}" value="${today}"></label><label class="f">Correct<input type="number" id="pe-score-${divId}" min="0" max="${pe.n}" style="width:90px"></label><label class="f">Out of<input type="number" id="pe-n-${divId}" value="${pe.n}" min="1" max="${pe.n}" style="width:80px"></label><label class="f">Minutes used<input type="number" id="pe-min-${divId}" min="1" max="400" style="width:100px"></label></div>
<label class="f">Missed question numbers (optional)<input type="text" id="pe-missed-${divId}" placeholder="e.g. 4, 11, 27–29"></label>
<div class="f"><span>Objectives the misses point to (they get priority in your study plan for 30 days)</span><div class="row" style="gap:6px">${d.objectives.map(o => `<button class="chip code ${flags.has(o.key) ? "on" : ""}" data-act="peflag" data-div="${divId}" data-obj="${o.key}" title="${esc(o.title)}">${o.code}</button>`).join("")}</div></div>
<div><button class="btn primary small" data-act="pelog" data-div="${divId}">Save result</button></div></div></details>
${logs.length ? `<div class="list" style="font-size:.88rem">${logs.slice().reverse().map(r => `<div class="row between" style="flex-wrap:nowrap"><span class="mono">${fmtDate(r.t)}</span><span class="muted" style="min-width:0">${r.missed ? "Missed: " + esc(r.missed) : ""}${r.flags && r.flags.length ? " · " + r.flags.map(objLabel).join(", ") : ""}</span><b class="mono">${r.correct}/${r.n}</b></div>`).join("")}</div>` : ""}</div>`;
}

/* ---------- start sessions ---------- */
function startSession(o) {
  if (o.planStep === undefined && UI.planStepPending !== undefined) o.planStep = UI.planStepPending;
  UI.planStepPending = undefined;
  o.qids = (o.qids || []).filter(id => E.ensureQ(id));
  if (!o.qids.length) { toast("No questions available for that selection yet."); return; }
  const s = { id: Date.now(), v2: true, title: o.title, mode: o.mode, why: o.why || null, qids: o.qids, i: 0, resp: {}, checked: {}, start: Date.now(), limit: o.limit || 0, div: o.div || null, caseId: o.caseId || null, xcase: o.xcase || null, lessonId: o.lessonId || null, back: o.back || "#exams", done: false, meta: {}, form: o.form || null, planStep: o.planStep, conf: {}, strike: {}, hl: {}, view: "item", maxSeen: 0, lockBefore: 0, breakUsed: false, onBreak: null, breakMin: o.breakMin || 0 };
  if (o.correction) s.correction = o.correction; if (o.formMeta) s.formMeta = o.formMeta; if (o.diag) s.diag = o.diag;
  if (ARE.UI) ARE.UI.resetTools();
  s.qids.forEach(id => {
    const q = E.QMAP[id];
    if (q.type === "order") { let p = E.shuffle(q.items.map((_, i) => i)); if (p.every((x, i) => x === i) && p.length > 1) p.reverse(); s.resp[id + "__init"] = p; }
    if (q.type === "match") s.meta[id] = E.shuffle(Array.from(new Set(q.pairs.map(p => p[1]))));
    if (q.type === "calc" && s.mode === "exam") s.meta[id + "__mc"] = calcChoices(q);
  });
  // order items count as unanswered until moved/confirmed; store initial order separately
  SESSION = s; E.saveSession(s);
  if (location.hash === "#quiz") route(); else location.hash = "#quiz";
}
function startQuiz({ div, obj, n = 10, adaptive = true, timed = false, title }) {
  let ids = E.pick({ div: div === "all" ? null : div, obj, n: timed ? n * 2 : n, adaptive });
  if (timed) ids = ids.filter(id => !isDrill(E.QMAP[id])).slice(0, n);
  const d = obj ? ARE.OBJ[obj].div : (div && div !== "all" ? div : null);
  const limit = timed ? Math.round((d ? parseMin(ARE.DIV[d].time) / ARE.DIV[d].items : 2.5) * ids.length * 60000) : 0;
  startSession({ qids: ids, mode: timed ? "exam" : "practice", limit, div: d, title: title || (obj ? "Quiz: " + objLabel(obj) : d ? `${ARE.DIV[d].code} ${timed ? "timed" : "adaptive"} quiz` : "Mixed quiz") });
}
function startForm(div, form) {
  const d = ARE.DIV[div], F = E.buildForm(div, form);
  const name = form === "R" ? "Randomized form" : "Form " + form;
  const meta = { div, form, seed: F.seed, items: F.ids.length, official: d.items, shortage: F.shortage || 0, pool: F.eligiblePool, at: Date.now(), rule: "MC, check-all-that-apply and hotspot only; no generated or quarantined items" };
  startSession({ qids: F.ids, mode: "exam", div, form, formMeta: meta, title: `${d.code} practice exam · ${name}${meta.shortage ? ` · ${F.ids.length} of ${d.items} items` : ""}`, limit: Math.round(parseMin(d.time) / d.items * F.ids.length * 60000), breakMin: ARE.durMin(d.brk) || 30 });
  if (meta.shortage) toast(`This form has ${F.ids.length} of the ${d.items} items on the real exam: the bank has too few eligible items in some sections. Time is scaled to match.`);
}
function startExam(div) {
  return startForm(div, "R");
  const d = ARE.DIV[div];
  const discrete = E.shuffle(E.questions.filter(q => !q.case && q.div === div && !isDrill(q)).map(q => q.id));
  const c = ARE.CASES.filter(x => x.divs[0] === div);
  const caseIds = c.length ? c[0].questions.filter(q => !isDrill(q)).map(q => q.id) : [];
  const ids = discrete.concat(caseIds);
  startSession({ qids: ids, mode: "exam", div, title: `${d.code} simulated exam`, limit: Math.round(parseMin(d.time) / d.items * ids.length * 60000), caseId: c.length ? c[0].id : null });
}

/* ============================================================
   QUIZ SESSION
   ============================================================ */
// Which case a question is shown with: in timed division forms (and in an exam-format case run) the exam-format
// case with one or two resources (case-format.js); in a project run from its case page, the full document set.
function curCase(q, s) { if (!q || !q.case) return null;
  if (s && ARE.examCases && (s.xcase || (s.form && !s.caseId))) { ARE.examCases(); const x = ARE.examCase(s.xcase || ARE.EXAM_CASE_OF[q.id]); if (x && x.qs.some(y => y.id === q.id)) return x; }
  return ARE.CASES.find(c => c.id === q.case) || null; }
function durTick(s, id) { const now = Date.now(); s.dur = s.dur || {}; if (s.cur && s.cur.id) s.dur[s.cur.id] = (s.dur[s.cur.id] || 0) + Math.min(now - s.cur.t, 600000); s.cur = id ? { id, t: now } : null; }
function vQuiz() {
  const s = SESSION;
  if (s.done) return vResults();
  durTick(s, s.qids[s.i]);
  if (s.mode === "exam") return vExamUI();
  const id = s.qids[s.i], q = E.QMAP[id], c = curCase(q, s);
  const instant = s.mode === "practice" || s.mode === "check" || s.mode === "review";
  const checked = !!s.checked[id];
  const answered = Object.keys(s.resp).filter(k => !k.includes("__")).length;
  return `
<div class="qhead"><div class="stack" style="gap:2px"><span class="eyebrow">${esc(s.title)}</span><h2>Question ${s.i + 1} of ${s.qids.length}</h2></div>
<div class="row">${s.limit ? `<span class="timer" id="timer" aria-live="off">--:--</span>` : `<span class="timer" id="timer" data-up="1">0:00</span>`}<button class="btn small" data-act="quit">Save &amp; exit</button></div></div>
<div class="quiz ${c ? "case" : ""}">
${c ? (ARE.XV ? ARE.XV.render(c, s) : `<aside class="panel case-res stack" aria-label="Case resources"><span class="eyebrow">Case study</span><h3>${esc(c.title)}</h3><p class="muted" style="font-size:.9rem">${esc(c.brief)}</p><div class="tabs" role="tablist">${c.resources.map((r, i) => `<button role="tab" class="${(s.resTab || 0) === i ? "on" : ""}" data-act="restab" data-i="${i}">${esc(r.name)}</button>`).join("")}</div><div class="scroll">${c.resources[s.resTab || 0].html}</div></aside>`) : ""}
<div class="stack" style="min-width:0">
<div class="qcard"><div class="qmeta"><span class="chip code">${objLabel(q.obj)}</span><span class="chip">${esc(isDrill(q) || q.type === "calc" ? typeLabel(q) + " · not a current ARE item type" : (q.fmt || typeLabel(q)))}</span>${ARE.A ? `<span class="chip" title="Cognitive demand: what the question asks you to do">L${ARE.A.lv(q)} · ${["", "Recall", "Application", "Analysis & judgment"][ARE.A.lv(q)]}</span><span class="chip ghost-chip" title="Estimated difficulty, set by the author; not measured from candidate data">Est. difficulty ${"●".repeat(q.diff || 1)}${"○".repeat(3 - (q.diff || 1))}</span>` : `<span class="chip">${["", "Foundational", "Applied", "Analytical"][q.diff || 1]}</span>`}
${s.why && s.why[id] ? `<span class="chip why-chip" title="Why this question is in your session">↳ ${esc(s.why[id])}</span>` : ""}<button class="btn small ghost" data-act="flag" style="margin-left:auto" aria-pressed="${!!E.S.flags[id]}">${E.S.flags[id] ? "⚑ Flagged" : "⚐ Flag"}</button></div>
<div class="qstem">${q.q}</div>${c && q.ex && q.ex.length ? `<div class="ex-uses"><span class="muted">Exhibits:</span>${q.ex.map(id => { const j = c.resources.findIndex(r => r.id === id); return j < 0 ? "" : `<button data-act="xvopen" data-i="${j}" title="${esc(c.resources[j].name)}">${esc(id)}</button>`; }).join("")}</div>` : ""}
<div id="qbody">${renderInput(q, s, checked)}</div>
${(s.mode === "practice" || s.mode === "review") && !checked && !isDrill(q) && ARE.A ? ARE.A.helpRow(q, s) : ""}
${instant && !checked && !isDrill(q) ? confRow(s, id) : ""}
${checked ? feedback(q, s.resp[id], s) : ""}
</div>
<div class="row between"><button class="btn" data-act="prev" ${s.i === 0 ? "disabled" : ""}>← Previous</button>
<div class="row">${instant && !checked ? `<button class="btn primary" data-act="checkans">Check answer</button>` : ""}
${s.i < s.qids.length - 1 ? `<button class="btn ${instant && !checked ? "" : "primary"}" data-act="next">Next →</button>` : `<button class="btn primary" data-act="submit">${instant ? "Finish" : "Submit exam"}</button>`}</div></div>
</div>
${c ? "" : `<aside class="panel stack"><span class="eyebrow">${answered} of ${s.qids.length} answered</span><div class="palette">${s.qids.map((qid, i) => `<button data-act="goto" data-i="${i}" class="${i === s.i ? "cur " : ""}${s.resp[qid] !== undefined ? "ans " : ""}${E.S.flags[qid] ? "flag " : ""}${s.checked[qid] ? (E.grade(E.QMAP[qid], s.resp[qid]) ? "good" : "wrong") : ""}" aria-label="Question ${i + 1}">${i + 1}</button>`).join("")}</div>${instant ? "" : `<button class="btn" data-act="submit">Submit exam</button>`}</aside>`}
</div>`;
}
/* ---------- NCARB-style testing interface ---------- */
function fmtClock(ms) { ms = Math.max(0, ms); const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, sec = Math.floor(ms / 1000) % 60; return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(sec).padStart(2, "0"); }
function examItemStatus(s, qid) { const q = E.QMAP[qid]; return E.answered(q, s.resp[qid]) ? "Answered" : "Not answered"; }
function vExamUI() {
  const s = SESSION, d = s.div && ARE.DIV[s.div];
  s.maxSeen = Math.max(s.maxSeen || 0, s.i); durTick(s, s.view === "summary" ? null : s.qids[s.i]);
  const bar = `<div class="ebar"><div class="ebar-l"><b>${esc(s.title)}</b><span class="mono">${s.view === "summary" ? "Exam summary" : `Item ${s.i + 1} of ${s.qids.length}`}</span></div>
<div class="ebar-c"><span class="etimer mono" id="timer" ${s.hideTimer ? "data-hidden=1" : ""}>--:--</span><button class="ebtn" data-act="hidetimer">${s.hideTimer ? "Show time" : "Hide time"}</button></div>
<div class="ebar-r"><button class="ebtn" data-act="tool-calc" title="Calculator">▦ Calculator</button><button class="ebtn" data-act="tool-board" title="Whiteboard">✎ Whiteboard</button>${s.view === "item" ? `<button class="ebtn" data-act="hl" title="Select text in the question, then press">▌ Highlight</button>${(s.hl[s.qids[s.i]] || []).length ? `<button class="ebtn" data-act="hlclear">Clear highlights</button>` : ""}<button class="ebtn ${E.S.flags[s.qids[s.i]] ? "on" : ""}" data-act="flag">⚑ ${E.S.flags[s.qids[s.i]] ? "Flagged" : "Flag for review"}</button>` : ""}<button class="ebtn" data-act="summary">☰ Exam summary</button></div></div>`;
  if (s.onBreak) {
    return `${bar}<div class="panel stack" style="max-width:640px;margin:40px auto;text-align:center"><h2>Break</h2><p class="muted">${s.breakOver ? "Your break time is used up, so the exam clock keeps running, as on the real ARE. Time left on the exam:" : "The exam clock is paused. Break time left (you can split it into several breaks):"} Items you viewed before this break are now locked.</p><p class="etimer mono" id="breakTimer" style="font-size:2rem">--:--</p><div><button class="btn primary" data-act="resumebreak">Resume exam</button></div></div>`;
  }
  if (s.view === "summary") {
    const f = s.sumFilter || "all";
    const rows = s.qids.map((qid, i) => ({ i, qid, st: examItemStatus(s, qid), fl: !!E.S.flags[qid], lk: i < (s.lockBefore || 0), q: E.QMAP[qid] })).filter(x => f === "all" || (f === "flag" && x.fl) || (f === "un" && x.st !== "Answered"));
    const unanswered = s.qids.filter(qid => examItemStatus(s, qid) !== "Answered").length, flagged = s.qids.filter(qid => E.S.flags[qid]).length;
    return `${bar}<div class="stack" style="gap:16px">
<div class="row between"><div class="row"><button class="chip ${f === "all" ? "on" : ""}" data-act="sumf" data-f="all">All (${s.qids.length})</button><button class="chip ${f === "un" ? "on" : ""}" data-act="sumf" data-f="un">Not answered (${unanswered})</button><button class="chip ${f === "flag" ? "on" : ""}" data-act="sumf" data-f="flag">Flagged (${flagged})</button></div>
<div class="row"><button class="btn" data-act="backitem">Return to item ${s.i + 1}</button>${s.breakMin ? `<button class="btn" data-act="takebreak">${breakLeft(s) > 0 ? `Take a break (${Math.ceil(breakLeft(s) / 60000)} of ${s.breakMin} min left)` : "Take a break (break time used; exam clock keeps running)"}</button>` : ""}<button class="btn primary" data-act="endexam">End exam &amp; score</button></div></div>
<div class="scroll"><table class="tbl esum"><thead><tr><th>Item</th><th>Status</th><th>Flagged</th><th>Section</th><th></th></tr></thead><tbody>${rows.map(x => `<tr class="${x.lk ? "locked" : ""}"><td class="mono">${x.i + 1}${x.q.case ? " · case" : ""}</td><td>${x.st === "Answered" ? x.st : `<b style="color:var(--bad)">${x.st}</b>`}</td><td>${x.fl ? "⚑" : ""}</td><td class="muted">${esc(ARE.OBJ[x.q.obj].secName)}</td><td>${x.lk ? `<span class="muted">Locked after break</span>` : `<button class="btn small" data-act="goto" data-i="${x.i}">Go to item</button>`}</td></tr>`).join("") || `<tr><td colspan="5" class="muted">No items in this view.</td></tr>`}</tbody></table></div>
<p class="muted" style="font-size:.85rem">Tools: the calculator accepts keyboard input; the whiteboard keeps your work for the whole exam. Right-click (or use the S̶ button) to strike out an answer option.</p></div>`;
  }
  const id = s.qids[s.i], q = E.QMAP[id], c = curCase(q, s);
  const locked = s.i < (s.lockBefore || 0);
  return `${bar}<div class="quiz ${c ? "case" : "solo"}">
${c ? (ARE.XV ? ARE.XV.render(c, s) : `<aside class="panel case-res stack" aria-label="Case resources"><span class="eyebrow">Case study</span><h3>${esc(c.title)}</h3><p class="muted" style="font-size:.9rem">${esc(c.brief)}</p><div class="tabs" role="tablist">${c.resources.map((r, i) => `<button role="tab" class="${(s.resTab || 0) === i ? "on" : ""}" data-act="restab" data-i="${i}">${esc(r.name)}</button>`).join("")}</div><div class="scroll">${c.resources[s.resTab || 0].html}</div></aside>`) : ""}
<div class="stack" style="min-width:0"><div class="qcard eitem">${locked ? `<p class="muted">This item is locked because you took the break.</p>` : ""}
<div class="qstem" id="qstem">${q.q}</div>${c && q.ex && q.ex.length ? `<div class="ex-uses"><span class="muted">Exhibits:</span>${q.ex.map(id => { const j = c.resources.findIndex(r => r.id === id); return j < 0 ? "" : `<button data-act="xvopen" data-i="${j}" title="${esc(c.resources[j].name)}">${esc(id)}</button>`; }).join("")}</div>` : ""}
<div id="qbody">${renderExamInput(q, s, locked)}</div></div>
<div class="row between"><button class="btn" data-act="prev" ${s.i === 0 || s.i - 1 < (s.lockBefore || 0) ? "disabled" : ""}>← Previous</button>
${s.i < s.qids.length - 1 ? `<button class="btn primary" data-act="next">Next →</button>` : `<button class="btn primary" data-act="summary">Review &amp; end exam</button>`}</div></div></div>`;
}
function renderExamInput(q, s, locked) {
  const r = s.resp[q.id], st = s.strike[q.id] || [];
  const dis = locked ? "disabled" : "";
  const row = (i, inner, act, sel, sq, v) => `<div class="optrow ${st.includes(i) ? "struck" : ""}"><button class="opt ${sq ? "sq" : ""} ${sel ? "sel" : ""}" data-act="${act}" ${v !== undefined ? `data-v="${v}"` : `data-i="${i}"`} data-si="${i}" ${dis} role="${sq ? "checkbox" : "radio"}" aria-checked="${sel}"><span class="mk">${String.fromCharCode(65 + i)}</span><span>${inner}</span></button><button class="strk" data-act="strike" data-i="${i}" ${dis} title="Strike through this option" aria-label="Strike through option ${String.fromCharCode(65 + i)}">S̶</button></div>`;
  if (q.type === "mc") return `<div class="opts">${q.opts.map((o, i) => row(i, o, "choose", r === i)).join("")}</div>`;
  if (q.type === "ms") return `<p style="margin-bottom:8px"><b>Check the ${["", "one", "two", "three", "four"][q.pick || q.ans.length] || q.ans.length} that apply.</b></p><div class="opts">${q.opts.map((o, i) => row(i, o, "toggle", (r || []).includes(i), true)).join("")}</div>`;
  if (q.type === "calc") { const ch = s.meta[q.id + "__mc"] || calcChoices(q); s.meta[q.id + "__mc"] = ch; return `<div class="opts">${ch.map((v, i) => row(i, `<span class="mono">${q.unit === "$" ? "$" : ""}${v.toLocaleString(undefined, { maximumFractionDigits: 6 })}${q.unit && q.unit !== "$" ? " " + esc(q.unit) : ""}</span>`, "choosecalc", r !== undefined && r !== "" && +r === v, false, v)).join("")}</div>`; }
  return renderInput(q, s, locked);
}
function applyHighlights() {
  const s = SESSION; if (!s || s.mode !== "exam") return;
  const stem = $("#qstem"); if (!stem) return;
  (s.hl[s.qids[s.i]] || []).forEach(phrase => {
    const walker = document.createTreeWalker(stem, NodeFilter.SHOW_TEXT);
    let n; while ((n = walker.nextNode())) { const i = n.nodeValue.indexOf(phrase); if (i >= 0 && !(n.parentNode && n.parentNode.tagName === "MARK")) { const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + phrase.length); const m = document.createElement("mark"); r.surroundContents(m); break; } }
  });
}
function typeLabel(q) { return { mc: "Multiple choice", ms: "Check all that apply", calc: "Numeric entry (practice format)", order: "Sequencing drill", match: "Matching drill", hot: "Hotspot" }[q.type]; }
const isDrill = (q) => q.type === "order" || q.type === "match";
function calcChoices(q) {
  const dec = (String(q.ans).split(".")[1] || "").length;
  const f = (v) => +v.toFixed(dec);
  const cands = [q.ans * 1.25, q.ans * 0.8, q.ans * 1.5, q.ans * 0.5, q.ans * 2, q.ans * 0.9, q.ans * 1.1].map(f).filter(v => v > 0 && Math.abs(v - q.ans) > (q.tol || 0) + 1e-9);
  const uniq = [...new Set(cands)].slice(0, 3);
  return E.shuffle([q.ans].concat(uniq));
}
function renderInput(q, s, checked) {
  const r = s.resp[q.id];
  const dis = checked ? "disabled" : "";
  if (q.type === "mc" || q.type === "ms") {
    const multi = q.type === "ms";
    return `${multi ? `<p class="muted" style="font-size:.88rem;margin-bottom:8px">Select ${q.pick || q.ans.length}.</p>` : ""}<div class="opts" role="${multi ? "group" : "radiogroup"}">${q.opts.map((o, i) => {
      const sel = multi ? (r || []).includes(i) : r === i;
      let cls = sel ? "sel" : "";
      if (checked) { const correct = multi ? q.ans.includes(i) : q.ans === i; cls = correct ? "good" : sel ? "wrong" : ""; }
      return `<button class="opt ${multi ? "sq" : ""} ${cls}" data-act="${multi ? "toggle" : "choose"}" data-i="${i}" ${dis} role="${multi ? "checkbox" : "radio"}" aria-checked="${sel}"><span class="mk">${String.fromCharCode(65 + i)}</span><span>${o}${checked && q.why ? `<span class="why">${esc(q.why[i])}</span>` : ""}</span></button>`;
    }).join("")}</div>`;
  }
  if (q.type === "calc" && s.meta && s.meta[q.id + "__mc"]) {
    const ch = s.meta[q.id + "__mc"], fmtv = (v) => v.toLocaleString(undefined, { maximumFractionDigits: 6 }) + (q.unit ? " " + q.unit : "");
    return `<div class="opts" role="radiogroup">${ch.map((v, i) => { const sel = r !== undefined && r !== "" && +r === v; let cls = sel ? "sel" : ""; if (checked) cls = Math.abs(v - q.ans) <= (q.tol || 0) + 1e-9 ? "good" : sel ? "wrong" : ""; return `<button class="opt ${cls}" data-act="choosecalc" data-v="${v}" ${dis} role="radio" aria-checked="${sel}"><span class="mk">${String.fromCharCode(65 + i)}</span><span class="mono">${fmtv(v)}</span></button>`; }).join("")}</div>`;
  }
  if (q.type === "calc") return `<div class="calc-in"><input type="text" inputmode="decimal" id="calcIn" value="${esc(r || "")}" ${dis} aria-label="Your answer"><span class="muted">${esc(q.unit || "")}</span></div>${checked ? `<p class="mono" style="margin-top:8px">Correct answer: ${q.ans.toLocaleString()} ${esc(q.unit || "")}</p>` : ""}`;
  if (q.type === "order") {
    const ord = r || s.resp[q.id + "__init"] || q.items.map((_, i) => i);
    return `<p class="muted" style="font-size:.88rem;margin-bottom:8px">Drag items, or use the arrows, into the correct order.${r ? "" : " Your current order counts once you move an item or press Confirm."}</p><ol class="order-list" id="orderList">${ord.map((ix, pos) => `<li draggable="${!checked}" data-ix="${ix}" style="${checked ? (ix === pos ? "border-color:var(--ok)" : "border-color:var(--bad)") : ""}"><span class="n">${pos + 1}</span><span class="t">${esc(q.items[ix])}</span>${checked ? "" : `<span class="mv"><button data-act="mv" data-pos="${pos}" data-d="-1" aria-label="Move up">↑</button><button data-act="mv" data-pos="${pos}" data-d="1" aria-label="Move down">↓</button></span>`}</li>`).join("")}</ol>${!checked && !r ? `<button class="btn small" data-act="confirmorder" style="margin-top:8px">Confirm this order</button>` : ""}${checked ? `<p class="muted" style="margin-top:8px">Correct order: ${q.items.map((t, i) => (i + 1) + ". " + esc(t)).join(" · ")}</p>` : ""}`;
  }
  if (q.type === "match") {
    const opts = s.meta[q.id] || Array.from(new Set(q.pairs.map(p => p[1])));
    const cur = r || q.pairs.map(() => "");
    return `<div>${q.pairs.map((p, i) => `<div class="match-row ${checked ? (cur[i] === p[1] ? "good" : "wrong") : ""}"><span>${esc(p[0])}</span><span><select data-match="${i}" ${dis} aria-label="Match for ${esc(p[0])}"><option value="">Choose…</option>${opts.map(o => `<option ${cur[i] === o ? "selected" : ""}>${esc(o)}</option>`).join("")}</select>${checked && cur[i] !== p[1] ? `<span class="muted" style="font-size:.85rem">Correct: ${esc(p[1])}</span>` : ""}</span></div>`).join("")}</div>`;
  }
  if (q.type === "hot") return `<div class="figure" id="hotFig">${q.svg}</div>`;
  return "";
}
const ELAB = ["Why is this the right answer? Explain it in one or two sentences, in your own words.", "What would change if the conditions in the question were different?", "Why would someone pick the most tempting wrong answer? What's the misconception?", "How does this connect to another ARE division or to your own project work?", "Why is this approach preferable to the alternatives?"];
function confRow(s, id) {
  const c = (s.conf || {})[id];
  return `<div class="confrow" role="group" aria-label="How sure are you?"><span class="muted">How sure are you?</span>${[[1, "Guessing"], [2, "Somewhat sure"], [3, "Very sure"]].map(([v, t]) => `<button class="chip ${c === v ? "on" : ""}" data-act="conf" data-v="${v}" aria-pressed="${c === v}">${t}</button>`).join("")}</div>`;
}
function feedback(q, r, s) {
  const ok = E.grade(q, r);
  const lesson = q.lesson && E.LMAP[q.lesson];
  const conf = s && s.conf ? s.conf[q.id] : null;
  const elab = ELAB[(q.id.length + (q.diff || 1)) % ELAB.length];
  const cal = conf ? (ok && conf === 1 ? `<p class="cal">You were guessing but got it right. Review the reasoning so you can rely on it next time.</p>` : !ok && conf === 3 ? `<p class="cal bad">You were sure but wrong. That points to a misconception, the most valuable kind of mistake to fix. It's saved to your Learning Notes.</p>` : "") : "";
  const keys = Array.isArray(q.ans) ? q.ans : [q.ans];
  const picked = Array.isArray(r) ? r : typeof r === "number" ? [r] : [];
  const choices = (q.type === "mc" || q.type === "ms") && Array.isArray(q.opts) && q.why ? `<div class="fb-choices"><span class="eyebrow">Why each choice is right or wrong</span>${q.opts.map((o, i) => { const k = keys.includes(i), me = picked.includes(i); return `<div class="fbc ${k ? "is-key" : ""} ${me ? "is-me" : ""}"><span class="fbc-mk">${k ? "✓" : String.fromCharCode(65 + i)}</span><div><b>${String.fromCharCode(65 + i)}. ${o}</b>${k ? ` <span class="fbc-tag">correct answer</span>` : me ? ` <span class="fbc-tag">your answer</span>` : ""}<p>${String(q.why[i] || "").replace(/^Correct\.?\s*/, "")}</p></div></div>`; }).join("")}</div>` : "";
  return `<div class="feedback ${ok ? "good" : "bad"}" role="status"><h3>${ok ? "✓ Correct" : "✕ Not quite"}</h3>${cal}
<div class="fb-key"><span class="eyebrow">Key idea</span><p>${q.explain}</p></div>
${ARE.TX ? ARE.TX.readLink(q) : ""}
${choices}${ARE.A ? ARE.A.explainPlus(q) : ""}
${!ok && s && s.mode !== "exam" && s.mode !== "case" && ARE.A ? ARE.A.mistakeBox(q) : ""}
${!ok && s && (s.mode === "practice" || s.mode === "review") && !s.done && s.qids[s.i] === q.id ? `<div class="row"><button class="btn small" data-act="qretry">Try again</button><span class="muted" style="font-size:var(--t-xs)">A retry is saved as an assisted answer.</span></div>` : ""}
<div class="fb-meta"><span class="eyebrow">What this tests</span><p><span class="chip code">${objLabel(q.obj)}</span> ${esc(ARE.OBJ[q.obj].title)}</p>${ARE.R ? `<p class="muted" style="font-size:var(--t-sm);margin:2px 0 6px">Cognitive demand: <b>${cogLevel(q)}</b></p>` : ""}${lesson ? (q.sec && (ARE.LSEC || {})[lesson.id] && ARE.LSEC[lesson.id][q.sec] ? `<button class="btn small" data-act="gosec" data-lesson="${lesson.id}" data-sec="${esc(q.sec)}">Review this section: ${esc(ARE.LSEC[lesson.id][q.sec])}</button>` : `<a class="btn small" href="#lesson-${lesson.id}">Review the lesson: ${esc(lesson.title)}</a>`) : ""}${q.ref ? `<p class="muted" style="font-size:var(--t-sm);margin-top:6px">Reference: ${refLink(q.ref)}</p>` : ""}${ARE.QA && ARE.QA.isCode(q) ? `<p class="muted" style="font-size:var(--t-sm);margin-top:4px">Code-dependent: the ARE uses the model edition cited; real projects follow the edition and amendments the jurisdiction adopts.</p>` : ""}</div>
<details class="elab"><summary>Think deeper: ${esc(elab)}</summary><textarea data-note="elab:${q.id}" placeholder="Write your explanation before moving on">${esc(E.S.notes["elab:" + q.id] || "")}</textarea></details>
<div class="row fb-acts"><button class="btn small ghost" data-act="saveexpl" data-id="${q.id}">Save explanation to notes</button><button class="btn small ghost" data-act="tutor" data-m="${ok ? "why" : "simple"}">✦ Ask the tutor</button><button class="btn small ghost" data-act="similar" data-id="${q.id}">Practice a similar question</button>${q.lesson && E.LMAP[q.lesson] ? `<button class="btn small ghost" data-act="fcdeck" data-lesson="${q.lesson}">Flashcards</button>` : ""}${bmBtn("question", q.id, q.q.replace(/<[^>]+>/g, "").slice(0, 80))}</div></div>`;
}
function tick() {
  if (SESSION && SESSION.onBreak) {
    const bt = $("#breakTimer"), tt = $("#timer");
    if (SESSION.breakOver) { const examLeft = SESSION.limit ? Math.max(0, SESSION.limit - (Date.now() - SESSION.start)) : 0; if (bt) bt.textContent = fmtClock(examLeft); if (tt) tt.textContent = fmtClock(examLeft);
      if (SESSION.limit && examLeft <= 0 && !SESSION.done) { SESSION.onBreak = null; toast("Time is up. Your exam was submitted."); finishSession(); } return; }
    const left = breakLeft(SESSION) - (Date.now() - SESSION.onBreak);
    if (bt) bt.textContent = fmtClock(left);
    if (tt) tt.textContent = "Paused";
    if (left <= 0) endBreak();
    return;
  }
  const el = $("#timer"); if (!el || !SESSION) return;
  if (el.dataset.hidden) { el.textContent = "—:—"; if (SESSION.limit && Date.now() - SESSION.start >= SESSION.limit && !SESSION.done) { toast("Time is up. Your exam was submitted."); finishSession(); } return; }
  const el2 = Date.now() - SESSION.start;
  if (SESSION.limit) {
    const left = Math.max(0, SESSION.limit - el2);
    el.textContent = fmtClock(left);
    el.classList.toggle("low", left < 5 * 60000);
    if (left <= 0 && !SESSION.done) { toast("Time is up. Your exam was submitted."); finishSession(); }
  } else el.textContent = Math.floor(el2 / 60000) + ":" + String(Math.floor(el2 / 1000) % 60).padStart(2, "0");
}
function bindQuizDom() {
  const s = SESSION, id = s.qids[s.i], q = E.QMAP[id];
  const ci = $("#calcIn"); if (ci) ci.addEventListener("input", () => { s.resp[id] = ci.value; E.saveSession(s); });
  $$("select[data-match]").forEach(sel => sel.addEventListener("change", () => {
    const cur = s.resp[id] || q.pairs.map(() => ""); cur[+sel.dataset.match] = sel.value; s.resp[id] = cur; E.saveSession(s);
  }));
  const fig = $("#hotFig");
  if (fig && !s.checked[id]) {
    const sel = s.resp[id]; if (sel) $$(".hs", fig).forEach(g => g.classList.toggle("sel", g.dataset.hs === sel));
    $$(".hs", fig).forEach(g => {
      const pick = () => { s.resp[id] = g.dataset.hs; E.saveSession(s); $$(".hs", fig).forEach(x => x.classList.toggle("sel", x === g)); };
      g.addEventListener("click", pick); g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
    });
  } else if (fig) $$(".hs", fig).forEach(g => { if (g.dataset.hs === q.ans) g.classList.add("good"); else if (g.dataset.hs === s.resp[id]) g.classList.add("wrong"); });
  const ol = $("#orderList");
  if (ol && !s.checked[id]) {
    let dragEl = null;
    $$("li", ol).forEach(li => {
      li.addEventListener("dragstart", () => { dragEl = li; li.classList.add("drag"); });
      li.addEventListener("dragend", () => { li.classList.remove("drag"); $$("li", ol).forEach(x => x.classList.remove("over")); });
      li.addEventListener("dragover", e => { e.preventDefault(); li.classList.add("over"); });
      li.addEventListener("dragleave", () => li.classList.remove("over"));
      li.addEventListener("drop", e => {
        e.preventDefault(); if (!dragEl || dragEl === li) return;
        const items = $$("li", ol); const from = items.indexOf(dragEl), to = items.indexOf(li);
        const ord = (s.resp[id] || s.resp[id + "__init"]).slice(); const [m] = ord.splice(from, 1); ord.splice(to, 0, m);
        s.resp[id] = ord; E.saveSession(s); rerender();
      });
    });
  }
}
/* NCARB ARE 5.0 Guidelines (Oct 2026): break time may be used at once or split into several breaks until the
   allotment is used; later breaks are allowed but the exam clock keeps running; viewed items lock after every break. */
function breakLeft(s) { const spent = s.breakSpent != null ? s.breakSpent : (s.breakUsed ? (s.breakMin || 0) * 60000 : 0); return Math.max(0, (s.breakMin || 0) * 60000 - spent); }
function endBreak() {
  const s = SESSION; if (!s || !s.onBreak) return;
  if (!s.breakOver) { const used = Math.min(Date.now() - s.onBreak, breakLeft(s)); s.start += used; s.breakSpent = (s.breakSpent != null ? s.breakSpent : 0) + used; }
  s.onBreak = null; s.breakOver = false; s.breakUsed = true; s.breaks = (s.breaks || 0) + 1;
  s.lockBefore = Math.min(s.qids.length - 1, (s.maxSeen || 0) + 1);
  s.i = Math.max(s.i, s.lockBefore); s.view = "item"; E.saveSession(s); rerender();
}
function finishSession() {
  if (ARE.PWA && ARE.PWA.notOwner && ARE.PWA.notOwner()) return; // another tab owns this exam; it submits once there
  const s = SESSION; if (!s || s.done) return;
  let correct = 0; const byObj = {}; durTick(s, null);
  s.qids.forEach(id => {
    const q = E.QMAP[id], r = s.resp[id], ok = E.grade(q, r);
    if (!s.checked[id]) E.record(id, ok, s.mode === "exam" ? (q.case ? "case" : "exam") : s.mode, { conf: (s.conf || {})[id], chosen: typeof r === "number" ? r : null, ms: (s.dur || {})[id], assist: (s.assist || {})[id] || null });
    if (ok) correct++;
    byObj[q.obj] = byObj[q.obj] || [0, 0]; byObj[q.obj][0]++; if (ok) byObj[q.obj][1]++;
  });
  s.done = true; s.end = Date.now(); s.correct = correct; s.byObj = byObj;
  E.S.results.push({ t: s.end, title: s.title, mode: s.caseId && s.mode === "case" ? "case" : s.mode, n: s.qids.length, correct, div: s.div, dur: s.end - s.start, form: s.form || null, meta: s.formMeta || null, integ: s.integ || null, un: s.qids.filter(id => !E.answered(E.QMAP[id], s.resp[id])).length, fl: s.qids.filter(id => E.S.flags[id]).length });
  if (ARE.UI) ARE.UI.hideTools();
  if (E.S.results.length > 300) E.S.results = E.S.results.slice(-300);
  if (s.mode === "check" && s.lessonId) {
    const need = Math.ceil(s.qids.length * 2 / 3);
    const st = E.S.lessons[s.lessonId] = E.S.lessons[s.lessonId] || { viewed: Date.now() };
    st.check = { c: correct, n: s.qids.length, t: s.end };
    if (correct >= need && !st.done) { st.done = s.end; ARE.L.lessonDone(s.lessonId); }
  }
  if (s.planStep !== undefined) ARE.L.completeStep(s.planStep, { n: s.qids.length, ok: correct });
  E.hooks.finish.forEach(f => { try { f({ form: s.form, div: s.div, correct, n: s.qids.length, title: s.title, mode: s.mode }); } catch (x) {} });
  stopActivity();
  E.save(true); E.saveSession(null);
  clearInterval(timerInt);
  rerender();
}
function vResults() {
  const s = SESSION, p = s.correct / s.qids.length;
  const lesson = s.lessonId && E.LMAP[s.lessonId];
  const need = Math.ceil(s.qids.length * 2 / 3);
  const missed = s.qids.filter(id => !E.grade(E.QMAP[id], s.resp[id]));
  return `
<div class="tblock"><div class="tb-main"><span class="eyebrow">${esc(s.title)} · results</span><h1>${s.correct} of ${s.qids.length} correct</h1>
${s.mode === "check" ? `<p>${s.correct >= need ? `Lesson complete. “${esc(lesson.title)}” is now marked complete.` : `You need ${need} correct to complete the lesson. Review the explanations, then retake.`}</p>` : `<p class="muted">Time: ${fmtMin((s.end - s.start) / 60000)}. Each answer has been added to your competency record and review schedule.</p>`}
${s.planStep !== undefined ? `<div class="row"><a class="btn primary" href="#today">Back to Today's Study Plan →</a></div>` : ""}
<div class="row"><button class="btn ${s.planStep !== undefined ? "" : "primary"}" data-act="retake">Retake</button>${missed.length ? `<button class="btn" data-act="practicemissed">Practice the ${missed.length} missed</button>` : ""}${lesson ? `<a class="btn" href="#lesson-${lesson.id}">Back to lesson</a>` : `<a class="btn" href="#exams">Practice exams</a>`}<a class="btn ghost" href="#dashboard">Dashboard</a></div></div>
<div class="tb-side"><div><small>Score</small><b>${pct(p)}</b></div><div><small>Mode</small><b style="font-size:.9rem">${s.mode}</b></div></div></div>
${ARE.A ? ARE.A.analysis(s) : ""}${ARE.C9 && ARE.C9.summary ? ARE.C9.summary(s) : ""}${ARE.P5 ? ARE.P5.report(s) : ""}
${(() => { if (s.mode !== "exam" && s.mode !== "case") return ""; const bySec = {}; s.qids.forEach(id => { const q = E.QMAP[id], o = ARE.OBJ[q.obj], k = o.div + "|" + o.sec; bySec[k] = bySec[k] || [0, 0, o]; bySec[k][0]++; if (E.grade(q, s.resp[id])) bySec[k][1]++; }); return `<section class="panel stack"><h2>Performance by section</h2><p class="muted" style="font-size:.88rem">Like NCARB's score report: how you did in each content section. Focus review where the bar is shortest.</p><div class="list">${Object.values(bySec).map(([n, ok, o]) => `<div class="stack" style="gap:6px"><div class="row between"><span>${divCode(o.div)} · Section ${o.sec}: ${esc(o.secName)}</span><b class="mono">${ok}/${n} · ${pct(ok / n)}</b></div>${bar(ok / n, ok / n >= 0.7 ? "var(--ok)" : ok / n >= 0.5 ? "var(--warn)" : "var(--bad)")}</div>`).join("")}</div></section>`; })()}
${missed.length ? `<section class="panel stack"><h2>Close the gaps</h2><p class="muted" style="font-size:.9rem">Each format reinforces the others: re-read, retest the same topics with different questions, then lock the terms in with flashcards.</p><div class="row"><button class="btn primary" data-act="retest">Quiz me on the missed topics</button><button class="btn" data-act="fcmissed">Flashcards for missed topics</button>${[...new Set(missed.map(id => E.QMAP[id].lesson).filter(Boolean))].slice(0, 4).map(lid => E.LMAP[lid] ? `<a class="btn ghost" href="#lesson-${lid}">Lesson: ${esc(E.LMAP[lid].title)}</a>` : "").join("")}</div></section>` : ""}
<section class="panel stack"><h2>By objective <small class="muted" style="font-weight:400">weakest first</small></h2><div class="list">${Object.entries(s.byObj).sort((a, b) => a[1][1] / a[1][0] - b[1][1] / b[1][0]).map(([k, [n, ok]]) => { const weak = ok / n < 0.7; const ls = E.lessons.filter(x => (x.obj || []).includes(k)); return `<div class="stack" style="gap:6px"><div class="row between"><span style="min-width:0"><span class="chip code">${objLabel(k)}</span> ${esc(ARE.OBJ[k].title)}</span><span class="row">${lvPill(E.comp(k).level)}<b class="mono" style="color:${weak ? "var(--bad)" : "var(--ok)"}">${ok}/${n}</b></span></div>${weak ? `<div class="row" style="gap:6px"><span class="muted" style="font-size:var(--t-sm)">Study next:</span>${ls.slice(0, 2).map(x => `<a class="btn small" href="#lesson-${x.id}">${esc(x.title)}</a>`).join("")}${E.objQ[k].length ? `<button class="btn small ghost" data-act="quiz" data-obj="${k}">Quiz ${objLabel(k)}</button>` : ""}</div>` : ""}</div>`; }).join("")}</div></section>
<section class="stack"><h2>Review every question</h2>${s.qids.map((id, i) => { const q = E.QMAP[id], ok = E.grade(q, s.resp[id]); return `<details class="qrev" ${ok ? "" : "open"}><summary><span class="dot ${ok ? "good" : "bad"}"></span><span style="min-width:0"><span class="muted mono" style="font-size:0.8125rem">Q${i + 1} · ${objLabel(q.obj)} · ${esc(q.fmt || typeLabel(q))}</span><br>${q.q.replace(/<svg[\s\S]*<\/svg>/, "")}</span></summary><div class="body">${q.type === "hot" ? "" : renderInput(q, s, true)}${q.type === "hot" ? `<p>Your answer: <b>${esc(s.resp[id] || "none")}</b> · Correct: <b>${esc(q.ans)}</b></p>` : ""}${feedback(q, s.resp[id])}</div></details>`; }).join("")}</section>`;
}

/* ============================================================
   CASE STUDIES
   ============================================================ */
/* 2F: a case card previews the case's own first drawn exhibit (an SVG already in its documents); nothing is drawn for it.
   Ids inside the drawing are prefixed so the copy can't clash with the exhibit itself. */
function casePreview(c) {
  const r = c.resources.find(x => /<svg[\s>]/.test(x.html || "")); if (!r) return "";
  const svg = r.html.match(/<svg[\s\S]*?<\/svg>/)[0].replace(/\sid="([^"]+)"/g, ' id="pv-$1"').replace(/url\(#([^)]+)\)/g, "url(#pv-$1)").replace(/href="#([^"]+)"/g, 'href="#pv-$1"').replace(/\srole="img"/, "").replace(/\saria-label="[^"]*"/, "").replace(/\stabindex="[^"]*"/g, "");
  return `<figure class="case-pv" aria-hidden="true" inert><div class="case-pv-d">${svg}</div><figcaption>${esc(r.id || "")} · ${esc(r.name)}</figcaption></figure>`;
}
function caseCard(c) {
  const last = E.S.results.filter(r => r.title === c.title).slice(-1)[0];
  return `<a class="lessoncard" href="#${c.id}">${casePreview(c)}<div class="row between"><span class="row" style="gap:6px">${c.divs.map(d => `<span class="chip code">${divCode(d)}</span>`).join("")}</span><span class="status">${["", "Level 1 · Introductory", "Level 2 · Intermediate", "Level 3 · Advanced"][c.level]}</span></div><h3>${esc(c.title)}</h3><p class="muted" style="font-size:.9rem">${esc(c.brief)}</p><span class="muted mono" style="font-size:0.8125rem">${c.resources.length} resources · ${c.questions.length} items${last ? ` · last ${last.correct}/${last.n}` : ""}</span></a>`;
}
function vCases() {
  return `<div class="stack" style="gap:6px"><span class="eyebrow">Case study training</span><h1>Case Studies</h1><p class="muted" style="max-width:72ch">Each case gives you project documents and asks you to find information, calculate and decide. Each project keeps its full document set for study. For timed practice it is divided into exam-format case studies of one or two resources, as NCARB's April 2026 format uses. Cases run untimed by default; the division simulations include them under time.</p></div>
${(() => { const cs = ARE.CASES.filter(c => c.divs.some(d => DF.ok(d))).sort((a, b) => a.level - b.level); return cs.length ? `<div class="grid g2">${cs.map(caseCard).join("")}</div>` : `<div class="empty">No case studies for ${ARE.DIV[DF.get()].code} yet.</div>`; })()}`;
}
function xcaseList(c) {
  if (!ARE.examCases) return ""; const xs = ARE.examCases().filter(x => x.parent === c.id), po = (ARE.CASE_PRACTICE_ONLY || {})[c.id] || [];
  if (c.resources.length <= 2) return "";
  return `<section class="panel stack xcases"><h2>Exam-format case studies (${xs.length})</h2><p class="muted" style="max-width:72ch">On the ARE, each case study gives one or two resources, and its questions do not depend on one another (NCARB ARE 5.0 Guidelines, October 2026). This project's documents are divided that way for timed practice. Each short case below uses only the exhibits named, as the division practice exams do.${po.length ? ` ${po.length} question${po.length > 1 ? "s" : ""} in this project draw on three or more exhibits; ${po.length > 1 ? "they stay" : "it stays"} in the full document set for study and ${po.length > 1 ? "are" : "is"} not used in timed exams.` : ""}</p>
<ul class="xcase-l">${xs.map(x => `<li><span>${x.resources.map(r => `<b class="mono">${esc(r.id)}</b> ${esc(r.name)}`).join(" <span class=\"muted\">+</span> ")} <span class="muted">· ${x.qs.length} question${x.qs.length > 1 ? "s" : ""}</span></span><span class="row"><button class="btn sm" data-act="xcasestart" data-id="${esc(x.id)}" data-timed="0">Start</button><button class="btn sm ghost" data-act="xcasestart" data-id="${esc(x.id)}" data-timed="1">Timed</button></span></li>`).join("")}</ul></section>`;
}
function vCaseIntro(id) {
  const c = ARE.CASES.find(x => x.id === id);
  return `<div class="tblock"><div class="tb-main"><span class="eyebrow">Case study · ${c.divs.map(divCode).join(" / ")}</span><h1>${esc(c.title)}</h1><p style="max-width:70ch">${esc(c.brief)}</p>
<div class="row"><button class="btn primary" data-act="casestart" data-id="${c.id}" data-timed="0">${c.resources.length > 2 ? "Study the full document set" : "Start case (untimed)"}</button><button class="btn" data-act="casestart" data-id="${c.id}" data-timed="1">${c.resources.length > 2 ? "Full set, timed" : "Start timed"}</button></div></div>
<div class="tb-side"><div><small>Items</small><b>${c.questions.length}</b></div><div><small>Level</small><b>${c.level}</b></div></div></div>
${c.meta ? `<section class="panel case-meta"><h2>Project facts</h2><dl>${[["Organization", c.meta.type], ["Location", c.meta.location], ["Phase", c.meta.phase], ["Owner or client", c.meta.owner], ["Budget", c.meta.budget], ["Schedule", c.meta.schedule], ["Objectives", (c.meta.objectives || []).map(o => ARE.OBJ && ARE.OBJ[o] ? o.toUpperCase() + " " + ARE.OBJ[o].title : o).join("; ")]].filter(x => x[1]).map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("")}</dl>${c.meta.verify ? `<p class="muted" style="font-size:.85rem">Checked ${esc(c.meta.verify.d)}: ${esc(c.meta.verify.note)}.</p>` : ""}</section>` : ""}
${xcaseList(c)}
<section class="stack"><h2>Exhibits (${c.resources.length})</h2><p class="muted">During the case the exhibits open in a viewer beside each question, with zoom, search and full screen. Each question lists the exhibits it draws on.</p>${c.resources.map((r, i) => `<details class="panel"><summary><b class="mono">${esc(r.id || "EX-" + String(i + 1).padStart(2, "0"))}</b> ${esc(r.name)}</summary><div class="scroll">${r.svg || r.html || ""}</div></details>`).join("")}</section>`;
}

/* ============================================================
   COMPETENCY TRACKER
   ============================================================ */
/* ============================================================
   FLASHCARDS (Leitner, tied to objectives)
   ============================================================ */
const FC_GAP = [0, 1, 3, 7, 16, 35];
function fcCards() {
  const base = E.glossary.filter(g => g.lesson && E.LMAP[g.lesson]).map(g => ({ id: "fc:" + g.term, g, l: E.LMAP[g.lesson] }));
  const mine = (E.S.cards || []).map(c => { const lid = (E.objLessons[c.obj] || [])[0]; return lid ? { id: c.id, g: { term: c.front, def: c.back }, l: E.LMAP[lid], mine: true } : null; }).filter(Boolean);
  return mine.concat(base);
}
function fcDue() { const now = Date.now(); return fcCards().filter(c => { const st = (E.S.fc || {})[c.id]; return st && st.due <= now; }).map(c => c.id); }
function fcDeck() {
  const f = UI.fcFilter || "all", now = Date.now();
  let cards = fcCards().filter(c => DF.ok(c.l.div));
  if (UI.fcLesson) cards = cards.filter(c => c.l.id === UI.fcLesson);
  if (f === "due") cards = cards.filter(c => { const st = (E.S.fc || {})[c.id]; return !st || st.due <= now; });
  else if (f === "missed") { const objs = new Set(UI.fcObjs || E.missedIds().map(id => E.QMAP[id] && E.QMAP[id].obj)); cards = cards.filter(c => (c.l.obj || []).some(k => objs.has(k))); }
  else if (f !== "all") cards = cards.filter(c => c.l.div === f);
  return cards;
}
function vFlashcards() {
  const deck = fcDeck(), f = UI.fcFilter || "all";
  if (UI.fcI >= deck.length) UI.fcI = 0;
  const c = deck[UI.fcI || 0], st = c && (E.S.fc || {})[c.id];
  const known = Object.values(E.S.fc || {}).filter(x => x.box >= 3).length;
  return `
<div class="stack" style="gap:6px"><span class="eyebrow">${fcCards().length} cards · glossary terms plus cards made from your learning notes</span><h1>Flashcards</h1></div>
<div class="row"><button class="chip ${!UI.fcType ? "on" : ""}" data-act="fcmode" data-v="">Flip cards</button><button class="chip ${UI.fcType ? "on" : ""}" data-act="fcmode" data-v="1">Type the term (active recall)</button><span class="muted" style="font-size:.85rem">Swipe right = Got it, left = Again</span></div>
<div class="row">${[["all", "All cards"], ["due", `Due / new`], ["missed", "Missed on exams"]].map(([k, t]) => `<button class="chip ${f === k || (k === "all" && ARE.DIV[f]) ? "on" : ""}" data-act="fcf" data-f="${k}">${t}</button>`).join("")}${UI.fcLesson ? `<button class="chip on" data-act="fcf" data-f="${f}" data-clear="1">Lesson: ${esc(E.LMAP[UI.fcLesson].title)} ✕</button>` : ""}</div>
${c ? `<div class="fcstudy stack">
<div class="row between"><span class="muted mono">Card ${(UI.fcI || 0) + 1} of ${deck.length}${st ? ` · box ${st.box}` : " · new"}</span><a href="#lesson-${c.l.id}" class="muted" style="font-size:.88rem">${divCode(c.l.div)} · ${esc(c.l.title)}</a></div>
${UI.fcType && !c.mine ? `<div class="fcard big flipped static" aria-live="polite"><span class="f-back" style="display:block">${esc(c.g.def)}</span>${UI.fcFlip ? `<span class="f-front" style="margin-top:12px;display:block">${esc(c.g.term)}${UI.fcTyped !== null && UI.fcTyped !== undefined ? ` · <span class="${fcMatch(UI.fcTyped, c.g.term) ? "okc" : "badc"}">you wrote “${esc(UI.fcTyped)}”</span>` : ""}</span>` : ""}</div>${UI.fcFlip ? "" : `<div class="row" style="justify-content:center"><input id="fcTypeIn" type="text" placeholder="Type the term" aria-label="Type the term" autocomplete="off" autocapitalize="off"><button class="btn primary" data-act="fctype">Check</button></div>`}`
: `<button class="fcard big swipe ${UI.fcFlip ? "flipped" : ""}" id="fcBig" data-act="fcflip" aria-label="${UI.fcFlip ? "Answer shown. Tap to see the term again" : "Tap to reveal the answer"}" aria-live="polite">${c.mine ? `<span class="vs-tag">From my learning notes</span>` : ""}<span class="fc-in"><span class="f-front">${esc(c.g.term)}</span><span class="f-back">${esc(c.g.def)}</span></span></button>`}
<div class="row" id="fcCtl" style="justify-content:center">${fcCtl()}</div>
<p class="muted" style="font-size:.85rem;text-align:center">Scheduling uses the SM-2 algorithm: cards you know come back after longer and longer gaps; “Again” brings a card back in a minute and shortens its future intervals. Each card counts as a repetition for its objectives.</p></div>` : `<div class="empty">No cards in this view${f === "due" ? " — nothing due. Come back tomorrow, or study All." : "."}</div>`}
<div class="grid g3"><div class="panel kpi"><b>${Object.keys(E.S.fc || {}).length}</b><span>Cards studied</span></div><div class="panel kpi"><b>${known}</b><span>In box 3+ (a week or longer)</span></div><div class="panel kpi"><b>${fcDue().length}</b><span>Due now</span></div></div>`;
}
function vTracker() {
  const ov = E.overall();
  const weeks = []; const start = E.startOfDay(Date.now()) - 7 * 7 * DAY;
  for (let i = 0; i < 8; i++) { const a = start + i * 7 * DAY, b = a + 7 * DAY; const at = E.S.attempts.filter(x => x.t >= a && x.t < b); if (at.length) weeks.push([fmtDate(a), at.filter(x => x.ok).length / at.length]); }
  const all = Object.keys(ARE.OBJ).map(k => E.comp(k));
  const dist = [0, 0, 0, 0, 0]; all.forEach(c => dist[c.level]++);
  const outstanding = all.filter(c => c.level < 3);
  const f = UI.trackFilter;
  return `
<div class="stack" style="gap:6px"><span class="eyebrow">Measured by answers over time, not pages read</span><h1>Competency Tracker</h1></div>
<div class="grid g4"><div class="panel kpi"><b>${pct(ov.readiness)}</b><span>Evidence coverage</span></div><div class="panel kpi"><b>${dist[3] + dist[4]}<small class="muted" style="font-size:1rem">/91</small></b><span>Objectives proficient or mastered</span></div><div class="panel kpi"><b>${ov.n}</b><span>Answers recorded</span></div><div class="panel kpi"><b>${fmtMin(E.minutesSince(0))}</b><span>Total study time</span></div></div>
<section class="panel stack"><h2>How levels are earned</h2><div class="grid g3" style="font-size:.9rem">
<p>${lvPill(1)}<br>Lesson opened or completed, or fewer than 3 answers.</p>
<p>${lvPill(2)}<br>At least 3 answers, but fewer than 5 or a weighted score under 60% (or 60–69%).</p>
<p>${lvPill(3)}<br>5+ answers with a weighted score of 70% or more.</p>
<p>${lvPill(4)}<br>85%+ over 8+ answers on 2+ different days, including a correct hardest-level item, no question still wrong on its latest try, and the lesson passed.</p>
<p class="muted">Recent answers count more (half-weight after 45 days), harder items count more, and your latest answer to each question outweighs older ones.</p>
<p class="muted">Evidence weights each objective by its exam share and counts what your answers demonstrate. It is not a pass prediction; open the <a href="#readiness">readiness report</a> for the method.</p></div></section>
<div class="grid g2"><section class="panel stack"><h2>Weekly accuracy</h2>${lineChart(weeks.map(w => w[1]), weeks.map(w => w[0]), "Weekly accuracy trend")}</section>
<section class="panel stack"><h2>All 91 objectives</h2>${distBar(dist)}<div class="list">${dist.map((n, i) => `<div class="row between">${lvPill(i)}<b class="mono">${n}</b></div>`).join("")}</div></section></div>
<section class="stack"><div class="row between"><h2>By division</h2><div class="row"><button class="chip ${f === "all" ? "on" : ""}" data-act="tf" data-f="all">All</button><button class="chip ${f === "out" ? "on" : ""}" data-act="tf" data-f="out">Outstanding (${outstanding.length})</button>${[0, 1, 2, 3, 4].map(i => `<button class="chip ${f === String(i) ? "on" : ""}" data-act="tf" data-f="${i}">${E.LV[i]}</button>`).join("")}</div></div>
${ARE.DIVISIONS.filter(d => DF.ok(d.id)).map(d => { const s = E.divStats(d.id); const objs = d.objectives.filter(o => { const c = E.comp(o.key); return f === "all" || (f === "out" ? c.level < 3 : String(c.level) === f); }); if (!objs.length) return ""; return `
<details class="qrev" ${f !== "all" ? "open" : ""}><summary><span style="flex:1;min-width:0"><span class="row between"><b>${d.code} · ${d.name}</b><span class="mono">${pct(s.readiness)} · ${E.readyLabel(s.readiness)}</span></span><span style="display:block;margin-top:8px">${distBar(s.dist)}</span></span></summary><div class="body"><div class="list">${objs.map(o => { const c = E.comp(o.key); return `<div class="objrow"><span class="chip code">${o.code}</span><span style="min-width:0">${esc(o.title)}<br><span class="muted" style="font-size:.82rem">${c.n} answers · ${c.days} day${c.days === 1 ? "" : "s"}${c.last ? " · last " + fmtDate(c.last) : ""}${c.outstanding ? ` · ${c.outstanding} still wrong` : ""}${c.qcount ? "" : " · no questions yet"} · ${Math.min(E.reinforce(o.key), 99)}/${E.REINFORCE_TARGET} reps</span></span><span class="hide-sm">${lvPill(c.level, c)}</span><span class="hide-sm mono">${pct(c.score)}</span></div>`; }).join("")}</div></div></details>`; }).join("")}</section>`;
}

/* ============================================================
   REFERENCE LIBRARY
   ============================================================ */
function vReference() {
  const t = UI.refTab;
  const tabs = [["glossary", "Glossary"], ["abbr", "Abbreviations"], ["formulas", "Calculations"], ["handbook", "Handbook cross-reference"], ["toc", "Handbook contents"], ["aia", "AIA documents"], ["ibc", "IBC 2021"], ["sources", "Sources & access"], ["mine", "My sources"]];
  let body = "";
  if (t === "glossary") {
    const cats = Array.from(new Set(E.glossary.map(g => g.cat))).sort();
    const q = UI.gq.toLowerCase();
    const items = E.glossary.filter(g => (UI.gcat === "all" || g.cat === UI.gcat) && (!q || (g.term + " " + g.def).toLowerCase().includes(q))).sort((a, b) => a.term.localeCompare(b.term));
    body = `<div class="row"><input type="search" id="gq" placeholder="Search ${E.glossary.length} terms" value="${esc(UI.gq)}" aria-label="Search glossary" style="min-width:240px"><select id="gcat" aria-label="Category"><option value="all">All categories</option>${cats.map(c => `<option ${UI.gcat === c ? "selected" : ""}>${c}</option>`).join("")}</select></div>
<div class="list">${items.map(g => `<div class="stack" style="gap:4px"><div class="row between"><b>${esc(g.term)}</b><span class="row" style="gap:6px"><span class="chip">${esc(g.cat)}</span>${bmBtn("term", g.term, g.term)}</span></div><span>${esc(g.def)}</span>${g.lesson && E.LMAP[g.lesson] ? `<a href="#lesson-${g.lesson}" style="font-size:.85rem">Lesson: ${esc(E.LMAP[g.lesson].title)}</a>` : ""}</div>`).join("") || '<div class="empty">No terms match.</div>'}</div>`;
  } else if (t === "abbr" && ARE.abbrView) {
    body = ARE.abbrView(UI.abq || "");
  } else if (t === "formulas") {
    const cats = Array.from(new Set(ARE.FORMULAS.map(f => f.cat)));
    body = (ARE.calcView ? ARE.calcView() + `<details class="panel"><summary><b>Quick formula list</b></summary><div style="margin-top:10px">` : "") + cats.map(c => `<div class="panel stack"><h3>${c}</h3>${ARE.FORMULAS.filter(f => f.cat === c).map(f => `<div class="formula"><b>${esc(f.name)}</b><span><code>${esc(f.f)}</code>${f.note ? `<br><span class="muted" style="font-size:.85rem">${esc(f.note)}</span>` : ""}${f.lesson && E.LMAP[f.lesson] ? `<br><a href="#lesson-${f.lesson}" style="font-size:.85rem">${esc(E.LMAP[f.lesson].title)}</a>` : ""}${f.calc ? calculator(f.calc) : ""}</span></div>`).join("")}</div>`).join("") + (ARE.calcView ? "</div></details>" : "");
  } else if (t === "handbook") {
    const H = ARE.HANDBOOK, q = UI.hbq.toLowerCase();
    const items = H.topics.filter(x => !q || (x.topic + " " + x.summary + " " + x.terms.join(" ") + " " + x.docs.join(" ") + " " + x.objs.join(" ")).toLowerCase().includes(q));
    const areas = Array.from(new Set(H.topics.map(x => x.area)));
    body = `<div class="panel stack"><span class="eyebrow">Source</span><b>${esc(H.title)}, ${esc(H.edition)}</b><span class="muted">${esc(H.publisher)}</span><p style="font-size:.92rem">${esc(H.note)}</p></div>
<input type="search" id="hbq" placeholder="Search topics, objectives (e.g. pjm-3.1), terms or documents" value="${esc(UI.hbq)}" aria-label="Search Handbook topics">
${areas.map(a => { const ts = items.filter(x => x.area === a); if (!ts.length) return ""; return `<h3 style="margin-top:8px">${a}</h3>${ts.map(hbTopic).join("")}`; }).join("") || '<div class="empty">No topics match.</div>'}`;
  } else if (t === "toc") {
    const back = {}; Object.entries(ARE.HB_OBJ).forEach(([k, refs]) => refs.forEach(([sec]) => (back[sec] = back[sec] || new Set()).add(k)));
    const topicBy = {}; ARE.HANDBOOK.topics.forEach(x => x.sections.forEach(sn => (topicBy[sn] = topicBy[sn] || []).push(x)));
    body = `<div class="panel stack"><span class="eyebrow">Contents of your copy</span><b>${esc(ARE.HANDBOOK.title)}, ${esc(ARE.HANDBOOK.edition)}</b><span class="muted">${esc(ARE.HANDBOOK.publisher)}</span><p style="font-size:.92rem">Each section lists the ARE objectives the Wiley crosswalks tie to it. Sections with no objectives are still useful practice reading; the ARE simply draws less from them. Glossary: Appendix B, p. ${ARE.HANDBOOK.glossaryPage}.</p><div class="row"><a class="btn small" href="${ARE.HANDBOOK.fileUrl}" target="_blank" rel="noopener">Open Handbook PDF ↗</a>${ARE.DRIVE.crosswalks.map(c => `<a class="btn small ghost" href="${c.url}" target="_blank" rel="noopener">${c.d} crosswalk ↗</a>`).join("")}</div></div>
${ARE.HANDBOOK.toc.map(pt => `<details class="qrev"><summary><span style="flex:1"><b>${esc(pt.part)}</b> <span class="muted mono">p. ${pt.p}</span></span></summary><div class="body">${pt.ch.map(([n, ct, cp, secs]) => `<div class="stack" style="gap:6px"><h3>Ch. ${n} · ${esc(ct)} <span class="muted mono" style="font-weight:400">p. ${cp}</span></h3><div class="list">${secs.map(([sn, st, sp]) => `<div class="row between" style="flex-wrap:nowrap;align-items:flex-start"><span style="min-width:0"><span class="mono">§${sn}</span> ${esc(st)}${back[sn] ? `<br>${[...back[sn]].map(k => `<a class="chip code" href="#div-${k.split("-")[0]}">${objLabel(k)}</a>`).join(" ")}` : ""}${topicBy[sn] ? `<br>${topicBy[sn].map(x => `<button class="chip" data-act="hbopen" data-id="${x.id}">${esc(x.topic)}</button>`).join(" ")}` : ""}</span><span class="mono muted">p. ${sp}</span></div>`).join("")}</div></div>`).join("")}</div></details>`).join("")}`;
  } else if (t === "ibc") {
    const I = ARE.IBC;
    body = `<div class="panel stack"><span class="eyebrow">Code basis for this app</span><b>${esc(I.title)}</b><p style="font-size:.92rem">${esc(I.note)}</p><div class="row"><a class="btn primary small" href="${I.home}" target="_blank" rel="noopener">Open the 2021 IBC ↗</a></div></div>
<div class="panel stack"><h3>Chapters used in the curriculum</h3><div class="list">${I.chapters.map(([n, tt, u]) => `<div class="row between"><span><span class="mono">Ch. ${n}</span> ${esc(tt)}</span><a href="${u}" target="_blank" rel="noopener">Open ↗</a></div>`).join("")}</div></div>
<div class="panel stack"><h3>Sections cited in lessons and questions</h3><div class="list">${I.sections.map(([sec, tt, ch, u, qs, ok]) => `<div class="stack" style="gap:4px"><div class="row between" style="flex-wrap:nowrap"><span><span class="mono">§${sec}</span> ${esc(tt)} <span class="muted">· Ch. ${ch}</span></span><a href="${u || ARE.IBC.chapterUrl(ch)}" target="_blank" rel="noopener">${u ? "Section" : "Chapter"} ↗</a></div>${qs.filter(id => E.QMAP[id]).length ? `<div class="row" style="gap:6px">${qs.filter(id => E.QMAP[id]).map(id => `<button class="chip code" data-act="qone" data-id="${id}">${objLabel(E.QMAP[id].obj)}</button>`).join("")}<button class="btn small ghost" data-act="qset" data-ids="${qs.filter(id => E.QMAP[id] && !E.QMAP[id].case).join(",")}">Practice these</button></div>` : ""}</div>`).join("")}</div>
<p class="muted" style="font-size:.85rem">Section numbers were matched to ICC's 2021 section pages where a direct link is shown. Values in lessons (load factors, widths, distances) follow the 2021 edition; earlier editions differ (business areas were 100 gross before 2018).</p></div>
<div class="note-canada"><b>Canadian practice note.</b> The Ontario Building Code is a separate code with different numbering, tables and values. Use the IBC for the ARE only.</div>`;
  } else if (t === "aia") {
    body = `<p class="muted" style="max-width:75ch">The AIA sample documents in your ARE Prep folder. Sections marked as verified were checked against your samples, and the lessons and questions cite them. Samples carry AIA's copyright notice; read them in Drive rather than copying them.</p>
${ARE.AIADOCS.map(d => `<div class="panel stack"><div class="row between"><span><span class="chip code">${esc(d.doc)}</span> <b>${esc(d.title)}</b></span><a class="btn small" href="${d.url}" target="_blank" rel="noopener">Open in Drive ↗</a></div><p class="muted" style="font-size:.9rem">${esc(d.use)}</p><div class="row" style="gap:6px"><span class="eyebrow">Objectives</span>${d.objs.map(k => `<a class="chip code" href="#div-${k.split("-")[0]}" title="${esc(ARE.OBJ[k].title)}">${objLabel(k)}</a>`).join("")}</div>${d.verified ? `<details><summary class="btn small" style="width:max-content">${d.verified.length} verified sections</summary><div class="list" style="margin-top:8px">${d.verified.map(([sec, txt]) => `<div class="row" style="flex-wrap:nowrap;align-items:flex-start"><span class="mono" style="min-width:80px">${esc(sec)}</span><span>${esc(txt)}</span></div>`).join("")}</div></details>` : ""}</div>`).join("")}`;
  } else if (t === "mine") {
    body = ARE.R6 ? ARE.R6.view() : "";
  } else {
    body = `<div class="panel stack"><h3>Your ARE Prep folder (Google Drive)</h3><p style="font-size:.92rem">NCARB ARE 5.0 Guidelines (October 2026), the Handbook (15th ed.), six Wiley Handbook-to-ARE crosswalks and ${ARE.AIADOCS.length} AIA document samples. <a href="${ARE.DRIVE.folder}" target="_blank" rel="noopener">Open the folder ↗</a></p></div>
<div class="scroll"><table class="tbl"><thead><tr><th>Source</th><th>Use for</th><th>Access</th><th>Where</th></tr></thead><tbody>${ARE.SOURCES.map(s => `<tr><td>${/International Building Code/.test(s.name) ? `<a href="${ARE.IBC.home}" target="_blank" rel="noopener">${esc(s.name)} ↗</a>` : esc(s.name)}</td><td>${esc(s.use)}</td><td>${esc(s.access)}</td><td class="mono">${esc(s.where)}</td></tr>`).join("")}</tbody></table></div>
<div class="panel stack"><h3>Three kinds of knowledge</h3><p><b>ARE exam knowledge</b>: what NCARB tests, based on US model codes (IBC 2021 family), AIA documents and federal law. <b>General practice</b>: how firms actually work, drawn from the Handbook. <b>Jurisdiction-specific rules</b>: adopted code editions and local amendments, and in your daily work, the Ontario Building Code and CCDC documents. Lessons flag Canadian differences in separate notes; never use them on the exam.</p></div>`;
  }
  return `<div class="stack" style="gap:6px"><span class="eyebrow">Glossary · formulas · Handbook map · sources</span><h1>Reference Library</h1></div>
<div class="tabs" role="tablist">${tabs.map(([k, l]) => `<button role="tab" class="${t === k ? "on" : ""}" data-act="reftab" data-t="${k}">${l}</button>`).join("")}</div><div class="stack">${body}</div>`;
}
function hbTopic(t) {
  const qn = E.questions.filter(q => !q.case && t.objs.includes(q.obj)).length;
  return `<div class="panel hb-topic" id="hb-${t.id}"><div class="row between"><h3>${esc(t.topic)}</h3>${bmBtn("handbook", t.id, t.topic)}</div><p>${esc(t.summary)}</p>
<div class="row" style="gap:6px"><span class="eyebrow">Objectives</span>${t.objs.map(k => `<a class="chip code" href="#div-${k.split("-")[0]}" title="${esc(ARE.OBJ[k].title)}">${objLabel(k)}</a>`).join("")}</div>
<div class="row" style="gap:6px"><span class="eyebrow">Lessons</span>${t.lessons.filter(id => E.LMAP[id]).map(id => `<a class="chip" href="#lesson-${id}">${esc(E.LMAP[id].title)}</a>`).join("")}</div>
${t.terms.length ? `<div class="row" style="gap:6px"><span class="eyebrow">Terms</span>${t.terms.map(x => `<button class="chip" data-act="term" data-t="${esc(x)}">${esc(x)}</button>`).join("")}</div>` : ""}
${t.docs.length ? `<div class="row" style="gap:6px"><span class="eyebrow">Documents</span>${t.docs.map(x => `<span class="chip code">${esc(x)}</span>`).join("")}</div>` : ""}
<div class="list">${t.sections.map(sn => { const x = ARE.HB_SEC[sn]; return `<div class="row between" style="flex-wrap:nowrap"><span><span class="mono">§${sn}</span> ${esc(x.t)} <span class="muted">· Ch. ${x.ch} ${esc(x.chT)}</span></span><span class="mono muted">p. ${x.p}</span></div>`; }).join("")}</div>
<div class="row" style="align-items:flex-end"><label class="f" style="flex:1;min-width:200px">Your reading notes for this topic<input type="text" data-hbloc="${t.id}" value="${esc(E.S.hbLoc[t.id] || "")}" placeholder="e.g. read §7.2 on 11/10; review Table 10.4"></label><button class="btn" data-act="hbquiz" data-id="${t.id}" ${qn ? "" : "disabled"}>Practice ${qn} questions</button></div></div>`;
}
function calculator(kind) {
  const F = {
    gross: [["Net sf", "a", 18200], ["Efficiency", "b", 0.7]],
    slope: [["Rise", "a", 3], ["Run", "b", 60]],
    ol: [["Area sf", "a", 6000], ["Load factor", "b", 50]],
    width: [["Occupants", "a", 240], ["in/occupant", "b", 0.3]],
    u: [["R values, comma-separated", "a", "0.68,0.45,13,0.62,5,0.17"]],
    firm: [["NOR $", "a", 1950000], ["Direct labor $", "b", 560000], ["Indirect $", "c", 952000]],
    ev: [["BAC $", "a", 60000], ["% complete", "b", 40], ["AC $", "c", 32000], ["PV $", "d", 30000]],
    pay: [["Completed $", "a", 600000], ["Stored $", "b", 40000], ["Retainage %", "c", 10], ["Previous $", "d", 450000]]
  }[kind];
  return `<div class="calcbox" data-calc="${kind}"><div class="row">${F.map(([l, k, v]) => `<label class="f">${l}<input type="text" data-k="${k}" value="${v}" ${kind === "u" ? 'style="width:260px"' : ""}></label>`).join("")}</div><div>Result: <span class="out" data-out>—</span></div></div>`;
}
function runCalc(box) {
  const k = box.dataset.calc, v = {}; $$("input", box).forEach(i => v[i.dataset.k] = i.value);
  const n = (x) => parseFloat(String(x).replace(/[,$\s]/g, ""));
  let out = "—";
  try {
    if (k === "gross") out = Math.round(n(v.a) / n(v.b)).toLocaleString() + " gsf";
    if (k === "slope") out = (n(v.a) / n(v.b) * 100).toFixed(2) + "% (1:" + (n(v.b) / n(v.a)).toFixed(1) + ")";
    if (k === "ol") out = Math.ceil(n(v.a) / n(v.b) - 1e-9) + " occupants";
    if (k === "width") out = (n(v.a) * n(v.b)).toFixed(1) + " in (check code minimums)";
    if (k === "u") { const R = String(v.a).split(",").map(n).filter(x => !isNaN(x)).reduce((a, b) => a + b, 0); out = "R_T " + R.toFixed(2) + " → U " + (1 / R).toFixed(3); }
    if (k === "firm") { const nm = n(v.a) / n(v.b), oh = n(v.c) / n(v.b); out = `net multiplier ${nm.toFixed(2)} · OH rate ${oh.toFixed(2)} · break-even ${(1 + oh).toFixed(2)} · profit $${Math.round(n(v.a) - n(v.b) - n(v.c)).toLocaleString()}`; }
    if (k === "ev") { const ev = n(v.a) * n(v.b) / 100, cpi = ev / n(v.c), spi = ev / n(v.d); out = `EV $${Math.round(ev).toLocaleString()} · CPI ${cpi.toFixed(2)} · SPI ${spi.toFixed(2)} · EAC $${Math.round(n(v.a) / cpi).toLocaleString()}`; }
    if (k === "pay") { const tot = n(v.a) + n(v.b), ret = tot * n(v.c) / 100; out = `retainage $${Math.round(ret).toLocaleString()} · due $${Math.round(tot - ret - n(v.d)).toLocaleString()}`; }
    if (/NaN|Infinity/.test(out)) out = "Check the inputs";
  } catch (e) { out = "Check the inputs"; }
  $("[data-out]", box).textContent = out;
}

/* ============================================================
   STUDY PLANNER
   ============================================================ */
function vPlanner() {
  const P = E.S.planner, plan = E.plan();
  const wk = E.weeklyMinutes(8);
  const today = E.dayKey(Date.now());
  const goals = (P.goals || []).slice().sort((a, b) => a.date.localeCompare(b.date));
  const overdue = goals.filter(g => !g.done && g.date < today).length;
  return `
<div class="stack" style="gap:6px"><span class="eyebrow">Plan built from exam weighting, your competency, difficulty and your time</span><h1>Study Planner</h1></div>
<section class="panel stack"><h2>Your target</h2><div class="row" style="align-items:flex-end">
<label class="f">Study days per week<input type="number" id="plDays" min="1" max="7" value="${E.weekly().days}" style="width:90px"></label>
<label class="f">Minutes per study day<input type="number" id="plMins" min="15" max="480" step="15" value="${E.weekly().mins}" style="width:100px"></label>
<span class="muted" style="font-size:var(--t-xs);align-self:center">= ${E.weekly().total} min (${E.weekly().hours} h) a week</span>
<div class="f"><span>Divisions, in the order you will take them</span><div class="row">${ARE.DIVISIONS.map(d => `<button class="chip ${P.divs.includes(d.id) ? "on" : ""}" data-act="pldiv" data-div="${d.id}">${P.divs.includes(d.id) ? P.divs.indexOf(d.id) + 1 + ". " : ""}${d.code}</button>`).join("")}</div></div></div>
<h3 style="margin-top:6px">Exam dates</h3><p class="muted" style="margin:0;font-size:.9rem">Add a date for each division you've booked. Today's sessions lean toward the nearest exam, and the weekly plan runs up to it.</p>
<div class="exdates">${(() => { const m = Object.assign({}, P.examDates || {}); if (P.examDate && P.divs.length && !Object.keys(m).length) m[P.divs[0]] = P.examDate; return ARE.DIVISIONS.map(d => `<label class="f"><span>${d.code}</span><input type="date" id="pld-${d.id}" value="${esc(m[d.id] || "")}" aria-label="${esc(d.name)} exam date"></label>`).join(""); })()}</div></section>
${planCal()}
${ARE.P4 ? ARE.P4.capacityView() : ""}
${plan ? `<section class="stack"><div class="row between"><h2>${plan.weeks}-week plan · ${+plan.scheduled.toFixed(1)} of ${+plan.total.toFixed(1)} h scheduled</h2><button class="btn" data-act="plgoals">Add this week's plan to my daily goals</button></div>
<p class="muted">The plan recalculates as your competency changes. Mastered objectives drop out; weak, heavily weighted objectives get more time. The final week is reserved for timed exams and review.</p>
${plan.unschedH > 0.01 ? `<p class="cap-warn"><b>${+plan.unschedH.toFixed(1)} h of objective work doesn't fit before your exam date</b> at ${E.weekly().hours} h a week (${plan.unscheduled.length} objective${plan.unscheduled.length === 1 ? "" : "s"}, lowest priority last). Add study time in the target above, move the date, or accept that these get less time.</p>` : ""}
${plan.extra > 0 ? `<p class="muted" style="margin:0">Each week stays within ${E.weekly().hours} h. The full-length NCARB practice exam in the last week is one longer sitting (${+plan.extra.toFixed(1)} h) and is listed separately; plan a day you can sit it in one go.</p>` : ""}
${plan.sched.map((w, i) => w.tasks.length ? `<details class="qrev" ${i === 0 ? "open" : ""}><summary><span style="flex:1"><span class="row between"><b>Week ${i + 1} · ${fmtDate(w.start)}</b><span class="mono">${w.hours.toFixed(1)} h</span></span></span></summary><div class="body"><div class="list">${w.tasks.map(t => planTask(t)).join("")}</div></div></details>` : "").join("")}</section>`
  : `<div class="empty">Choose a target date and at least one division to generate a plan.</div>`}
<div class="grid g2">
<section class="panel stack"><div class="row between"><h2>Daily goals</h2>${overdue ? `<button class="btn small" data-act="resched">Move ${overdue} overdue to today</button>` : ""}</div>
<div class="row"><input type="text" id="goalText" placeholder="e.g. Finish egress lesson and its check" style="flex:1;min-width:180px" aria-label="Goal"><input type="date" id="goalDate" value="${today}" aria-label="Goal date"><button class="btn" data-act="addgoal">Add</button></div>
<div class="list">${goals.length ? goals.map(g => `<div class="row between" style="flex-wrap:nowrap"><label class="row" style="flex-wrap:nowrap;min-width:0"><input type="checkbox" data-goal="${g.id}" ${g.done ? "checked" : ""}><span style="${g.done ? "text-decoration:line-through;color:var(--muted)" : ""}">${esc(g.text)}</span></label><span class="row" style="flex-wrap:nowrap"><span class="mono ${!g.done && g.date < today ? "" : "muted"}" style="${!g.done && g.date < today ? "color:var(--bad)" : ""}">${g.date === today ? "Today" : fmtDate(g.date + "T12:00")}</span><button class="btn small ghost" data-act="delgoal" data-id="${g.id}" aria-label="Delete goal">✕</button></span></div>`).join("") : '<div class="empty">No goals yet.</div>'}</div></section>
<section class="panel stack"><h2>Weekly progress</h2>${barChart(wk.map(w => +(w.min / 60).toFixed(1)), wk.map(w => fmtDate(w.start)), { target: E.weekly().hours, fmt: v => v + "h", label: "Hours studied per week, last 8 weeks" })}
<p class="muted" style="font-size:.85rem">Time in lessons and quizzes is logged automatically. Log other study (reading the Handbook, a review course) below.</p>
<div class="row"><input type="date" id="sesDate" value="${today}" aria-label="Session date"><input type="number" id="sesMin" placeholder="Minutes" min="5" max="600" style="width:100px" aria-label="Minutes"><input type="text" id="sesNote" placeholder="What did you study?" style="flex:1;min-width:140px" aria-label="Session note"><button class="btn" data-act="addses">Log session</button></div>
<div class="list">${(P.sessions || []).slice(-5).reverse().map(s => `<div class="row between"><span>${esc(s.note || "Study session")}</span><span class="mono muted">${fmtDate(s.date + "T12:00")} · ${s.min} min</span></div>`).join("")}</div></section></div>`;
}
/* weekly calendar (Platform Refinement 2D): the days come from E.calendar() */
const WD = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const CAL_ST = { done: "Done", partial: "Partly done", missed: "Missed", today: "Today", planned: "", rest: "Rest day", extra: "Extra study" };
function calLabel(x) {
  const code = x.div && ARE.DIV[x.div] ? ARE.DIV[x.div].code : "";
  return x.kind === "lesson" && x.lesson && E.LMAP[x.lesson] && !x.part ? `Lesson: ${E.LMAP[x.lesson].title}, then practice` : x.kind === "lesson" && x.obj ? "Practice: " + objLabel(x.obj) : x.kind === "exam" ? "Timed simulation" + (code ? ": " + code : "") : x.kind === "review" ? "Review queue and missed questions" : x.obj ? (x.cont ? "Continue practice: " : "Practice: ") + objLabel(x.obj) : "Study";
}
function calItem(x) {
  const done = x.done === undefined ? "" : x.done >= x.min ? " · done" : x.done > 0 ? ` · ${x.done} done` : "";
  return `<li${x.moved ? ' class="moved"' : ""}><span class="ci-t">${esc(calLabel(x))}</span><span class="ci-m">${x.min} min${x.moved ? ` · moved from ${WD[(new Date(x.moved + "T12:00").getDay() + 6) % 7].slice(0, 3)}` : ""}${done}</span></li>`;
}
function planCal() {
  const C = E.calendar(), D = C.days, f = (t) => new Date(t).toLocaleDateString(undefined, { month: "short", day: "numeric" });
  return `<section class="panel stack cal" id="wkcal"><div class="row between" style="align-items:flex-end"><div><h2>This week</h2><p class="muted" style="margin:2px 0 0;font-size:var(--t-sm)">${f(D[0].t)} to ${f(D[6].t)} · ${C.studied} of ${C.total} min studied · ${C.weekly.days} study day${C.weekly.days === 1 ? "" : "s"} × ${C.weekly.mins} min</p></div>
<div class="cal-wd" role="group" aria-label="Study days">${D.map(d => `<button type="button" class="${d.study ? "on" : ""}" data-act="calday" data-wd="${d.i}" aria-pressed="${d.study}" aria-label="${WD[d.i]}">${WD[d.i][0]}</button>`).join("")}</div></div>
<ol class="cal-days">${D.map(d => `<li class="cal-d st-${d.status}${d.when === "today" ? " is-today" : ""}" aria-label="${WD[d.i]}${CAL_ST[d.status] ? ", " + CAL_ST[d.status].toLowerCase() : ""}">
<div class="cal-h"><b>${WD[d.i].slice(0, 3)}</b><span>${f(d.t)}</span></div>
<div class="cal-m">${d.study ? (d.when === "future" ? `${d.planned} min` : `${d.studied} of ${d.planned} min`) : d.studied ? `${d.studied} min` : "&nbsp;"}</div>
${CAL_ST[d.status] ? `<span class="cal-st">${CAL_ST[d.status]}</span>` : ""}
${d.items.length ? `<ul class="cal-i">${d.items.map(calItem).join("")}</ul>` : ""}
${d.when === "today" && d.study ? `<a class="btn small" href="#today">Open today's plan</a>` : ""}</li>`).join("")}</ol>
${!C.items ? `<p class="muted" style="margin:0;font-size:var(--t-sm)">Add a division and an exam date to fill these days with specific work. Each day's session is built in Today's plan.</p>` : ""}
${C.moved ? `<p class="muted" style="margin:0;font-size:var(--t-sm)">Work left from missed or short days has moved to the next study days with room. No day goes over ${C.weekly.mins} min.</p>` : ""}
${C.carryMin ? `<p class="cap-warn" style="margin:0"><b>${C.carryMin} min doesn't fit this week</b> and carries over to next week: ${C.carry.map(x => `${esc(calLabel(x))} (${x.min} min)`).join("; ")}.</p>` : ""}
${C.official ? `<p class="muted" style="margin:0;font-size:var(--t-sm)">Also this week, as a separate sitting: the NCARB practice exam for ${ARE.DIV[C.official.div].code} (${C.official.hours} h). Pick a day you can sit it in one go.</p>` : ""}</section>`;
}
function planTask(t) {
  if (t.kind === "exam") return `<div class="row between"><span><b>Timed simulation: ${ARE.DIV[t.div].name}</b></span><span class="row"><span class="mono muted">${t.hours} h</span><button class="btn small" data-act="exam" data-div="${t.div}">Start</button></span></div>`;
  if (t.kind === "official") return `<div class="row between"><span><b>NCARB practice exam: ${ARE.DIV[t.div].name}</b> <span class="muted" style="font-size:.85rem">· full length, timed; then log it</span></span><span class="row"><span class="mono muted">${t.hours} h · separate sitting</span><a class="btn small" href="${ARE.NCARB_PE.exams[t.div].url}" target="_blank" rel="noopener">Open ↗</a></span></div>`;
  if (t.kind === "review") return `<div class="row between"><span><b>Clear the review queue and missed questions</b></span><span class="row"><span class="mono muted">${t.hours} h</span><button class="btn small" data-act="review-due">Start</button></span></div>`;
  const o = ARE.OBJ[t.obj];
  return `<div class="row between ptask"><span style="min-width:0"><span class="chip code">${objLabel(t.obj)}</span> ${t.kind === "lesson" ? `Lesson “${esc(E.LMAP[t.lesson].title)}”, then quiz` : t.cont ? "Continue: practice and review" : "Practice quiz"} <span class="muted" style="font-size:.85rem">· ${esc(o.title)}</span></span><span class="row ptask-r">${lvPill(t.level)}<span class="mono muted">${t.hours} h</span>${t.kind === "lesson" ? `<a class="btn small" href="#lesson-${t.lesson}">Open</a>` : E.objQ[t.obj].length ? `<button class="btn small" data-act="quiz" data-obj="${t.obj}">Start</button>` : `<span class="muted" style="font-size:0.8125rem">Read Handbook</span>`}</span></div>`;
}

/* ============================================================
   MY NOTES
   ============================================================ */
function vNotes() {
  const q = UI.notesQ.toLowerCase();
  const divOfKey = (k) => { const l = E.LMAP[k.split(":")[1]]; return l ? l.div : null; };
  const divOfBm = (b) => b.kind === "lesson" ? (E.LMAP[b.id] || {}).div : b.kind === "question" ? (E.QMAP[b.id] || {}).div : null;
  const notes = Object.entries(E.S.notes).filter(([k, v]) => v && v.trim() && k !== "general" && DF.ok(divOfKey(k)) && (!q || v.toLowerCase().includes(q)));
  const bms = E.S.bookmarks.filter(b => (!divOfBm(b) || DF.ok(divOfBm(b))) && (!q || b.label.toLowerCase().includes(q)));
  const label = (k) => { const [kind, id] = k.split(":"); const l = E.LMAP[id]; return (kind === "scenario" ? "Scenario answer · " : "") + (l ? l.title : id); };
  return `<div class="stack" style="gap:6px"><span class="eyebrow">Notes save automatically as you type</span><h1>My Notes</h1></div>
<input type="search" id="notesQ" placeholder="Search notes and bookmarks" value="${esc(UI.notesQ)}" aria-label="Search notes">
<section class="panel stack"><h2>General notebook</h2><textarea data-note="general" style="min-height:200px" placeholder="Anything: mnemonics, questions for your mentor, exam-day logistics">${esc(E.S.notes.general || "")}</textarea></section>
<div class="grid g2">
<section class="panel stack"><h2>Lesson notes (${notes.length})</h2>${notes.length ? `<div class="list">${notes.map(([k, v]) => `<div class="stack" style="gap:4px"><a href="#lesson-${k.split(":")[1]}"><b>${esc(label(k))}</b></a><span style="white-space:pre-wrap;font-size:.92rem">${esc(v.length > 400 ? v.slice(0, 400) + "…" : v)}</span></div>`).join("")}</div>` : '<div class="empty">Notes you write in lessons appear here.</div>'}</section>
<section class="panel stack"><h2>Bookmarks (${bms.length})</h2>${bms.length ? `<div class="list">${bms.slice().reverse().map(b => `<div class="row between" style="flex-wrap:nowrap"><span style="min-width:0"><span class="chip">${b.kind}</span> ${bmLink(b)}</span><button class="btn small ghost" data-act="bm" data-kind="${b.kind}" data-id="${esc(b.id)}" data-label="${esc(b.label)}" aria-label="Remove bookmark">✕</button></div>`).join("")}</div>` : '<div class="empty">Bookmark lessons, terms, Handbook topics and questions.</div>'}</section></div>`;
}
function bmLink(b) {
  if (b.kind === "lesson") return `<a href="#lesson-${b.id}">${esc(b.label)}</a>`;
  if (b.kind === "question") return `<a href="#" data-act="qone" data-id="${esc(b.id)}">${esc(b.label)}…</a>`;
  if (b.kind === "handbook") return `<a href="#" data-act="hbopen" data-id="${esc(b.id)}">${esc(b.label)}</a>`;
  if (b.kind === "term") return `<a href="#" data-act="term" data-t="${esc(b.id)}">${esc(b.label)}</a>`;
  return esc(b.label);
}

/* ============================================================
   SEARCH
   ============================================================ */
function vSearch() {
  const q = (UI.gs || "").toLowerCase().trim();
  const box = `<form class="row psearch" role="search" onsubmit="return false"><input id="psearch" type="search" value="${esc(UI.gs || "")}" placeholder="Search lessons, terms, references and questions" aria-label="Search lessons, terms, references and questions" style="flex:1;min-width:0"><button class="btn primary" type="button" data-act="psearch">Search</button></form>`;
  if (!q) return `<h1>Search</h1>${box}<p class="muted">Searches lesson text, glossary terms, Handbook topics, NCARB objectives and practice questions (case-study items excluded).</p>`;
  const ls = E.lessons.filter(l => (l.title + l.summary + l.body).toLowerCase().includes(q));
  const gl = E.glossary.filter(g => (g.term + g.def).toLowerCase().includes(q));
  const hb = ARE.HANDBOOK.topics.filter(t => (t.topic + t.summary + t.terms.join(" ")).toLowerCase().includes(q));
  const qs = E.questions.filter(x => !x.case && (x.q + " " + (x.explain || "")).toLowerCase().includes(q));
  const ob = Object.values(ARE.OBJ).filter(o => o.title.toLowerCase().includes(q));
  return `<div class="stack" style="gap:6px"><span class="eyebrow">Results for “${esc(UI.gs)}”</span><h1>Search</h1></div>${box}
${ls.length ? `<section class="stack"><h2>Lessons (${ls.length})</h2><div class="grid g3">${ls.map(lessonCard).join("")}</div></section>` : ""}
${ob.length ? `<section class="panel stack"><h2>Objectives (${ob.length})</h2><div class="list">${ob.map(o => `<div><a class="chip code" href="#div-${o.div}">${objLabel(o.key)}</a> ${esc(o.title)}</div>`).join("")}</div></section>` : ""}
${gl.length ? `<section class="panel stack"><h2>Glossary (${gl.length})</h2><div class="list">${gl.map(g => `<div><b>${esc(g.term)}</b> · ${esc(g.def)}</div>`).join("")}</div></section>` : ""}
${hb.length ? `<section class="panel stack"><h2>Handbook topics (${hb.length})</h2><div class="list">${hb.map(t => `<div><a href="#" data-act="hbopen" data-id="${t.id}">${esc(t.topic)}</a></div>`).join("")}</div></section>` : ""}
${qs.length ? `<section class="panel stack"><div class="row between"><h2>Questions (${qs.length})</h2><button class="btn small" data-act="qset" data-ids="${qs.map(x => x.id).join(",")}">Practice these</button></div><div class="list">${qs.slice(0, 12).map(x => `<div><span class="chip code">${objLabel(x.obj)}</span> ${x.q.replace(/<svg[\s\S]*<\/svg>/, "").replace(/<[^>]+>/g, "").slice(0, 140)}…</div>`).join("")}</div></section>` : ""}
${!ls.length && !gl.length && !hb.length && !qs.length && !ob.length ? '<div class="empty">Nothing matched.</div>' : ""}`;
}

/* ============================================================
   BACKUP & DATA
   ============================================================ */
function vData() {
  const P = E.S.packs;
  return `<div class="stack" style="gap:6px"><span class="eyebrow">Your data stays yours</span><h1>Backup &amp; data</h1></div>
<section class="panel stack"><h2>Where your progress is stored</h2><p>${E.sync.status === "synced" ? "Your progress is saved privately to your Claude account (only you can read it), so it follows you to other devices, and a copy is kept in this browser." : "Your progress is saved in this browser. When you open the app while signed in to Claude, it also syncs privately to your account."} Export a backup regularly; it is the one copy you fully control.</p>
<div class="row"><button class="btn primary" data-act="export">Export backup (.json)</button><label class="btn">Import backup<input type="file" id="importFile" accept=".json,application/json" hidden></label></div>
<details class="muted" style="font-size:var(--t-sm)"><summary>What a backup includes</summary><p><b>Included:</b> answers and confidence, lesson progress, competency and concept evidence, review schedules, notes, learning notes, bookmarks, flashcards, practice exam results, planner settings and exam dates, tutor conversations, imported content packs and preferences.</p><p><b>Not included:</b> ${ARE.D10 ? ARE.D10.EXCLUDES.map(esc).join("; ") : "AI keys"}.</p></details>
<div class="row"><button class="btn" data-act="sharebackup">Share backup to another device…</button></div>
<p class="muted" style="font-size:.88rem">Last exported: ${E.S.ui.lastExport ? new Date(E.S.ui.lastExport).toLocaleString() : "never"} · Device storage: ${ARE.Store && ARE.Store.status.idb ? "IndexedDB ✓" : "browser storage"}${ARE.Store && ARE.Store.status.persisted ? " · protected from automatic clearing ✓" : ""}</p>
<div id="exportArea"></div><div id="importArea"></div></section>
<section class="panel stack"><h2>Automatic snapshots on this device</h2><p class="muted">A snapshot of all your progress is saved automatically once a day (the last 10 are kept), and before every import or reset. Restore one if something goes wrong.</p><div id="snapList" class="list"><span class="muted">Loading…</span></div></section>
<section class="panel stack"><h2>Content packs</h2><p class="muted">Add lessons, questions and glossary terms without rebuilding the app. A pack is a JSON file with optional <code class="mono">lessons</code>, <code class="mono">questions</code> and <code class="mono">glossary</code> arrays that follow the same fields as the built-in content. Items must reference real objective keys (for example <code class="mono">ppd-2.1</code>).</p>
<p class="mono" style="font-size:.85rem">Installed: ${P.lessons.length} lessons · ${P.questions.length} questions · ${P.glossary.length} terms</p>
<div class="row"><label class="btn">Add content pack<input type="file" id="packFile" accept=".json,application/json" hidden></label>${P.lessons.length + P.questions.length + P.glossary.length ? `<button class="btn" data-act="clearpacks">Remove all packs</button>` : ""}</div></section>
<section class="panel stack"><h2>Reset</h2><p>Erase all progress, notes, bookmarks and plans in this browser and your account. Export first if you might want it back.</p>
<div class="row"><input type="text" id="resetTxt" placeholder="Type RESET to confirm" aria-label="Type RESET to confirm"><button class="btn danger" data-act="reset">Erase everything</button></div></section>
<section class="panel stack"><h2>About this app</h2><p class="muted" style="font-size:.9rem">ARE Academy is a free, personal study tool. All questions, lessons and case studies are original and are not NCARB, Black Spectacles or Amber Book material. Exam facts follow the ${esc(ARE.META.guidelines)}. Code values cite the 2021 IBC family and 2010 ADA Standards; AIA references cite 2017 documents. Always confirm against current official sources. It cannot install as a separate offline app from this page because the hosting frame blocks service workers; add the page to your home screen or bookmarks instead.</p></section>`;
}

/* ============================================================
   EVENTS
   ============================================================ */
async function exportData() {
  const data = JSON.stringify(ARE.D10 ? ARE.D10.build() : { app: "are-academy", exported: new Date().toISOString(), state: E.S }, null, 1);
  const name = "are-academy-backup-" + E.dayKey(Date.now()) + ".json";
  try {
    const dl = window.claude && window.claude.use ? await window.claude.use("downloads") : null;
    if (dl) { await dl.save({ filename: name, data }); toast("Backup saved"); return; }
  } catch (e) { if (e && e.code === "declined") return; }
  E.S.ui.lastExport = Date.now(); E.save();
  try {
    const blob = new Blob([data], { type: "application/json" });
    const file = typeof File !== "undefined" ? new File([blob], name, { type: "application/json" }) : null;
    if (window.__shareBackup && file && navigator.canShare && navigator.canShare({ files: [file] })) { window.__shareBackup = false; await navigator.share({ files: [file], title: "ARE Academy backup" }); toast("Backup shared"); return; }
    const url = URL.createObjectURL(blob); const link = document.createElement("a"); link.href = url; link.download = name; document.body.appendChild(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast("Backup downloaded: " + name);
    $("#exportArea").innerHTML = `<p class="muted">Saved as <span class="mono">${name}</span>. If nothing downloaded, use the copy box below.</p><details><summary class="btn small" style="width:max-content">Show backup text</summary><textarea readonly id="exportTxt" style="min-height:160px" class="mono">${esc(data)}</textarea><button class="btn small" data-act="copyexport">Copy</button></details>`;
    return;
  } catch (e) { if (e && e.name === "AbortError") return; }
  const a = $("#exportArea");
  a.innerHTML = `<p class="muted">Copy this text and save it as <span class="mono">${name}</span>.</p><textarea readonly id="exportTxt" style="min-height:160px" class="mono">${esc(data)}</textarea><button class="btn small" data-act="copyexport">Copy</button>`;
}
function celebrate(ev) {
  const box = $("#celebrate"); if (!box) return;
  const d = document.createElement("div"); d.className = "cel cel-" + ev.kind;
  d.innerHTML = `<span class="cel-i" aria-hidden="true">${ev.kind === "badge" ? "★" : ev.kind === "best" ? "▲" : "◆"}</span><span><b>${esc(ev.title)}</b><small>${esc(ev.text || "")}</small></span>`;
  box.appendChild(d); setTimeout(() => d.classList.add("out"), 4200); setTimeout(() => d.remove(), 4800);
}
function readJSONFile(input, cb) {
  const f = input.files && input.files[0]; if (!f) return;
  const r = new FileReader();
  if (ARE.D10 && f.size > ARE.D10.MAX_BYTES) { toast("That file is larger than 50 MB, which is too large for a backup."); input.value = ""; return; }
  r.onload = () => { let j; try { j = JSON.parse(r.result); } catch (e) { toast("That file is not valid JSON, so it can't be a backup. Your progress was not changed."); input.value = ""; return; } cb(j); input.value = ""; };
  r.onerror = () => { toast("That file could not be read. Your progress was not changed."); input.value = ""; };
  r.readAsText(f);
}
let pendingImport = null;
function fcCtl() { return UI.fcFlip ? `<button class="btn big" data-act="fcrate" data-ok="0">↺ Again</button><button class="btn big primary" data-act="fcrate" data-ok="1">✓ Got it</button>` : `<button class="btn big primary" data-act="fcflip">Show answer</button>`; }
function fcMatch(a, b) { const n = (x) => String(x).toLowerCase().replace(/[^a-z0-9]/g, ""); const A = n(a), B = n(b); if (!A) return false; if (A === B) return true; const d = lev(A, B); return d <= Math.max(1, Math.floor(B.length / 6)); }
function lev(a, b) { const m = []; for (let i = 0; i <= b.length; i++) m[i] = [i]; for (let j = 0; j <= a.length; j++) m[0][j] = j; for (let i = 1; i <= b.length; i++) for (let j = 1; j <= a.length; j++) m[i][j] = b[i - 1] === a[j - 1] ? m[i - 1][j - 1] : 1 + Math.min(m[i - 1][j - 1], m[i][j - 1], m[i - 1][j]); return m[b.length][a.length]; }
function fcRate(ok) {
  const deck = fcDeck(), c = deck[UI.fcI || 0]; if (!c) return;
  E.S.fc = E.S.fc || {};
  const st = E.sm2(E.S.fc[c.id], ok ? (UI.fcEasy ? 5 : 4) : 1, Date.now());
  if (!ok) st.due = Date.now() + 60000;
  E.S.fc[c.id] = st; E.touch(c.l.obj || []); if (ARE.P4) ARE.P4.log("flashcard", { key: c.id, lesson: c.l.id, ok }, 0); ARE.L.fcRated(ok, st.box); UI.fcEasy = false; UI.fcTyped = null;
  if (UI.fcPlanLeft !== undefined && UI.fcPlanLeft !== null) { UI.fcPlanLeft--; if (UI.fcPlanLeft <= 0) { UI.fcPlanLeft = null; ARE.L.completeStep(UI.fcPlanStep, {}); toast("Quick recall done — back to your plan"); location.hash = "#today"; return; } }
  UI.fcFlip = false;
  const nd = fcDeck(); UI.fcI = nd.length ? ((UI.fcI || 0) + (nd.length === deck.length ? 1 : 0)) % nd.length : 0;
  rerender();
}

document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-act]");
  if (!t) return;
  const a = t.dataset.act;
  const s = SESSION;
  const preventFor = ["toc", "qone", "hbopen", "term"];
  if (preventFor.includes(a)) e.preventDefault();
  if (t.closest("summary") && t.tagName === "BUTTON") e.preventDefault();
  if (ARE.ACTS && ARE.ACTS[a]) { ARE.ACTS[a](t, e, s); return; }
  switch (a) {
    case "lesson": location.hash = "#lesson-" + t.dataset.id; break;
    case "quiz": startQuiz({ obj: t.dataset.obj || null, div: t.dataset.div || null }); break;
    case "exam": startExam(t.dataset.div); break;
    case "review-due": startSession({ qids: E.dueIds(t.dataset.div ? (q => q.div === t.dataset.div) : null).slice(0, 25), mode: "review", title: "Spaced review", div: t.dataset.div || null }); break;
    case "review-missed": startSession({ qids: E.shuffle(E.missedIds(t.dataset.div ? (q => q.div === t.dataset.div) : null)).slice(0, 25), mode: "review", title: "Previously missed", div: t.dataset.div || null }); break;
    case "review-flagged": startSession({ qids: Object.keys(E.S.flags).filter(k => E.S.flags[k] && E.QMAP[k] && !E.QMAP[k].case && (!t.dataset.div || E.QMAP[k].div === t.dataset.div)), mode: "review", title: "Flagged questions" }); break;
    case "qone": startSession({ qids: [t.dataset.id], mode: "practice", title: "Bookmarked question" }); break;
    case "qset": startSession({ qids: E.shuffle(t.dataset.ids.split(",")).slice(0, 25), mode: "practice", title: "Search results quiz" }); break;
    case "check": { const l = E.LMAP[t.dataset.id]; startSession({ qids: checkSet(l), mode: "check", title: "Knowledge check: " + l.title, lessonId: l.id, div: l.div }); break; }
    case "gosec": { const id = t.dataset.lesson, sec = t.dataset.sec; UI.pendingSec = sec; if (location.hash !== "#lesson-" + id) location.hash = "#lesson-" + id; else goSec(); break; }
    case "divf": { DF.set(t.dataset.div); UI.fcI = 0; UI.fcFlip = false; const h = (location.hash || "").slice(1);
      if (/^readiness/.test(h) && h !== "readiness") location.hash = "#readiness"; else rerender(); break; }
    case "calday": { const P = E.S.planner, i = +t.dataset.wd; E.normPlanner(P); const on = P.wd.includes(i);
      if (on && P.wd.length === 1) { toast("Keep at least one study day."); break; }
      P.wd = on ? P.wd.filter(x => x !== i) : P.wd.concat(i).sort(); P.days = P.wd.length; E.normPlanner(P); E.save(); rerender(); break; }
    case "adaptset": { const div = ($("#pxAdaptDiv") || {}).value || (ARE.PATH && ARE.PATH.focus && ARE.PATH.focus()); startQuiz({ div, n: +t.dataset.n || 10, adaptive: true }); break; }
    case "discard": E.saveSession(null); SESSION = null; rerender(); break;
    case "casestart": { const c = ARE.CASES.find(x => x.id === t.dataset.id); const timed = t.dataset.timed === "1"; startSession({ qids: c.questions.map(q => q.id), mode: timed ? "exam" : "case", title: c.title, caseId: c.id, div: c.divs[0], limit: timed ? c.questions.length * 3 * 60000 : 0 }); break; }
    case "xcasestart": { ARE.examCases(); const x = ARE.examCase(t.dataset.id); if (!x) break; const timed = t.dataset.timed === "1"; const d = ARE.DIV[x.divs[0]]; startSession({ qids: x.qs.map(q => q.id), mode: timed ? "exam" : "case", title: x.title, caseId: x.parent, xcase: x.id, div: x.divs[0], back: "#" + x.parent, limit: timed ? Math.round(parseMin(d.time) / d.items * x.qs.length * 60000) : 0 }); break; }
    // quiz controls
    case "choose": s.resp[s.qids[s.i]] = +t.dataset.i; E.saveSession(s); rerender(); break;
    case "choosecalc": s.resp[s.qids[s.i]] = t.dataset.v; E.saveSession(s); rerender(); break;
    case "peflag": { const d = t.dataset.div; const set = UI.peFlags[d] = UI.peFlags[d] || new Set(); set.has(t.dataset.obj) ? set.delete(t.dataset.obj) : set.add(t.dataset.obj); t.classList.toggle("on"); break; }
    case "pelog": {
      const d = t.dataset.div, pe = ARE.NCARB_PE.exams[d];
      const c = +$("#pe-score-" + d).value, n = +$("#pe-n-" + d).value || pe.n;
      if (!(c >= 0) || $("#pe-score-" + d).value === "" || c > n) { toast("Enter the number of correct answers (0–" + n + ")."); break; }
      const date = $("#pe-date-" + d).value || E.dayKey(Date.now());
      const flags = [...(UI.peFlags[d] || [])];
      const tt = Math.min(Date.now(), new Date(date + "T12:00").getTime());
      E.S.results.push({ t: tt, title: ARE.DIV[d].code + " NCARB practice exam", mode: "official", n, correct: c, div: d, dur: (+$("#pe-min-" + d).value || 0) * 60000, missed: $("#pe-missed-" + d).value.trim(), flags });
      E.S.weakFlags = E.S.weakFlags || {}; flags.forEach(k => E.S.weakFlags[k] = Date.now());
      const m = +$("#pe-min-" + d).value; if (m) E.S.planner.sessions.push({ date, min: Math.min(m, 600), note: ARE.DIV[d].code + " NCARB practice exam" });
      UI.peFlags[d] = new Set(); E.save(true); rerender(); toast("Practice exam result saved"); break;
    }
    case "hbobj": location.hash = "#div-" + t.dataset.obj.split("-")[0]; break;
    case "qq": {
      const l = E.LMAP[(location.hash || "").slice(8)], qi = +t.dataset.qi, oi = +t.dataset.oi; if (!l) break;
      const qq = l.quick[qi], wrap = t.closest(".qq");
      $$(".opt", wrap).forEach((b, i) => { b.classList.remove("sel", "good", "wrong"); if (i === qq.a) b.classList.add("good"); else if (i === oi) b.classList.add("wrong"); });
      const fb = $(".qq-fb", wrap); fb.hidden = false; fb.className = "qq-fb feedback " + (oi === qq.a ? "good" : "bad"); fb.innerHTML = `<b>${oi === qq.a ? "Correct." : "Not quite."}</b> ${esc(qq.why)}`;
      if (!wrap.dataset.touched) { wrap.dataset.touched = "1"; E.touch(l.obj || []); } break;
    }
    case "flip": t.classList.toggle("flipped"); if (!t.dataset.touched) { t.dataset.touched = "1"; const l = E.LMAP[(location.hash || "").slice(8)]; if (l) E.touch(l.obj || []); } break;
    // ---- exam interface
    case "form": startForm(t.dataset.div, t.dataset.form); break;
    case "tutorial": { const ids = E.shuffle(E.questions.filter(q => !q.case && (q.type === "mc" || q.type === "ms" || q.type === "hot"))).slice(0, 4).map(q => q.id).concat(E.genIds(() => true, 1)); startSession({ qids: ids, mode: "exam", title: "Interface tutorial (5 items)", limit: 10 * 60000, breakMin: 1 }); setTimeout(() => toast("Try each tool: Calculator, Whiteboard, Highlight, Strike (S̶), Flag, Exam summary, break."), 300); break; }
    case "tool-calc": ARE.UI.toggleCalc(); break;
    case "tool-board": ARE.UI.toggleBoard(); break;
    case "hidetimer": s.hideTimer = !s.hideTimer; E.saveSession(s); rerender(); break;
    case "hl": {
      const sel = window.getSelection(), stem = $("#qstem"); const txt = sel ? String(sel).trim() : "";
      if (!txt || !stem || !stem.contains(sel.anchorNode)) { toast("Select words in the question first, then press Highlight."); break; }
      const id = s.qids[s.i]; (s.hl[id] = s.hl[id] || []).push(txt.slice(0, 300)); sel.removeAllRanges(); E.saveSession(s); rerender(); break;
    }
    case "hlclear": delete s.hl[s.qids[s.i]]; E.saveSession(s); rerender(); break;
    case "strike": { const id = s.qids[s.i], i = +t.dataset.i, cur = s.strike[id] = s.strike[id] || []; const k = cur.indexOf(i); k >= 0 ? cur.splice(k, 1) : cur.push(i); E.saveSession(s); rerender(); break; }
    case "summary": s.view = "summary"; E.saveSession(s); route(); break;
    case "sumf": s.sumFilter = t.dataset.f; E.saveSession(s); rerender(); break;
    case "backitem": s.view = "item"; E.saveSession(s); route(); break;
    case "takebreak": if (s.breakMin && !s.onBreak) { s.onBreak = Date.now(); s.breakOver = breakLeft(s) <= 0; s.view = "item"; E.saveSession(s); ARE.UI.hideTools(); route(); } break;
    case "resumebreak": endBreak(); break;
    case "endexam": {
      const un = s.qids.filter(id => !E.answered(E.QMAP[id], s.resp[id])).length;
      if (un && t.dataset.sure !== "1") { t.dataset.sure = "1"; t.textContent = `${un} not answered. End anyway?`; break; }
      finishSession(); break;
    }
    case "retest": {
      const objs = [...new Set(s.qids.filter(id => !E.grade(E.QMAP[id], s.resp[id])).map(id => E.QMAP[id].obj))];
      const seen = new Set(s.qids);
      const missedIds = s.qids.filter(id => !E.grade(E.QMAP[id], s.resp[id]) && !id.startsWith("g-"));
      let ids = E.pick({ objs, n: 15 }).filter(id => !seen.has(id));
      ids = ids.concat(E.shuffle(missedIds).slice(0, Math.max(0, 10 - ids.length)));
      const gen = E.genIds(g => objs.includes(g.obj), Math.min(5, Math.max(0, 15 - ids.length)));
      ids = E.shuffle(ids.concat(gen)).slice(0, 15);
      SESSION = null; startSession({ qids: ids, mode: "practice", title: "Retest: topics missed on " + s.title, div: s.div }); break;
    }
    case "fcmissed": { UI.fcObjs = [...new Set(s.qids.filter(id => !E.grade(E.QMAP[id], s.resp[id])).map(id => E.QMAP[id].obj))]; UI.fcFilter = "missed"; UI.fcLesson = null; UI.fcI = 0; UI.fcFlip = false; location.hash = "#flashcards"; break; }
    // ---- lectures & flashcards
    case "lecture": { const l = E.LMAP[t.dataset.id]; ARE.UI.openLecture(l, ARE.TAKEAWAYS[l.id] || l.takeaways || [], () => { E.touch(l.obj || [], 2); E.S.lessons[l.id] = Object.assign(E.S.lessons[l.id] || {}, { opened: true }); E.save(); toast("Lecture finished — counted as 2 repetitions"); if (location.hash === "#lesson-" + l.id) rerender(); }); break; }
    case "fcdeck": UI.fcLesson = t.dataset.lesson; UI.fcFilter = "all"; UI.fcI = 0; UI.fcFlip = false; location.hash = "#flashcards"; break;
    case "fcf": UI.fcFilter = t.dataset.f; if (t.dataset.clear) UI.fcLesson = null; if (t.dataset.f !== "missed") UI.fcObjs = null; UI.fcI = 0; UI.fcFlip = false; rerender(); break;
    case "fcflip": if (t.dataset.swiped) { delete t.dataset.swiped; break; } UI.fcFlip = !UI.fcFlip; { const big = $("#fcBig"), ctl = $("#fcCtl"); if (big && ctl) { big.classList.toggle("flipped", UI.fcFlip); big.setAttribute("aria-label", UI.fcFlip ? "Answer shown" : "Tap to reveal the answer"); ctl.innerHTML = fcCtl(); } else rerender(); } break;
    case "fcmode": UI.fcType = !!t.dataset.v; UI.fcFlip = false; rerender(); break;
    case "fctype": { const v = ($("#fcTypeIn") || {}).value || ""; const c = fcDeck()[UI.fcI || 0]; UI.fcTyped = v; UI.fcFlip = true; UI.fcEasy = fcMatch(v, c.g.term); rerender(); break; }
    case "recallchk": { const box = t.closest(".recall"), inp = $("input", box), fb = $(".recall-fb", box); const ok = fcMatch(inp.value, box.dataset.term); fb.hidden = false; fb.className = "recall-fb " + (ok ? "okc" : "badc"); fb.textContent = ok ? "Correct: " + box.dataset.term : "The term is “" + box.dataset.term + "”."; const l = E.LMAP[(location.hash || "").slice(8)]; if (l && !box.dataset.done) { box.dataset.done = "1"; E.touch(l.obj || []); } break; }
    case "gradeexplain": { const l = E.LMAP[t.dataset.id]; const txt = E.S.notes["explain:" + l.id] || ""; if (txt.trim().length < 40) { toast("Write a few sentences first."); break; } ARE.TUTOR.ask("Grade my explanation of this lesson against the course material. Say what's right, what's missing or wrong, and give one follow-up question.\n\nMy explanation: " + txt, null); break; }
    case "fcrate": fcRate(t.dataset.ok === "1"); break;
    case "toggle": { const id = s.qids[s.i]; const cur = (s.resp[id] || []).slice(); const i = +t.dataset.i; const k = cur.indexOf(i); k >= 0 ? cur.splice(k, 1) : cur.push(i); s.resp[id] = cur; E.saveSession(s); rerender(); break; }
    case "mv": { const id = s.qids[s.i]; const ord = (s.resp[id] || s.resp[id + "__init"]).slice(); const p = +t.dataset.pos, d = +t.dataset.d, np = p + d; if (np < 0 || np >= ord.length) break; [ord[p], ord[np]] = [ord[np], ord[p]]; s.resp[id] = ord; E.saveSession(s); rerender(); break; }
    case "confirmorder": { const id = s.qids[s.i]; s.resp[id] = s.resp[id + "__init"].slice(); E.saveSession(s); rerender(); break; }
    case "checkans": { const id = s.qids[s.i], q = E.QMAP[id]; if (!E.answered(q, s.resp[id])) { toast("Answer the question first."); break; } s.checked[id] = true; durTick(s, id); E.record(id, E.grade(q, s.resp[id]), s.mode, { conf: (s.conf || {})[id], chosen: typeof s.resp[id] === "number" ? s.resp[id] : null, ms: (s.dur || {})[id], assist: (s.assist || {})[id] || null }); E.save(); E.saveSession(s); rerender(); break; }
    case "conf": { const id = s.qids[s.i]; s.conf = s.conf || {}; s.conf[id] = +t.dataset.v; E.saveSession(s); rerender(); break; }
    case "tutor": ARE.TUTOR.ask(null, t.dataset.m || "simple"); break;
    case "confused": { const obj = t.dataset.obj || (ARE.CTX && ARE.CTX.lesson && (E.LMAP[ARE.CTX.lesson].obj || [])[0]); if (!obj) break; ARE.L.addTrigger(obj, "confused", { via: location.hash }); E.save(); toast("Added to My Learning Notes"); t.textContent = "Added to Learning Notes ✓"; t.disabled = true; break; }
    case "next": if (s.i < s.qids.length - 1) { s.i++; E.saveSession(s); route(); } break;
    case "prev": if (s.i > (s.lockBefore || 0)) { s.i--; E.saveSession(s); route(); } break;
    case "goto": s.i = +t.dataset.i; s.view = "item"; E.saveSession(s); route(); break;
    case "flag": { const id = s.qids[s.i]; E.S.flags[id] = !E.S.flags[id]; if (!E.S.flags[id]) delete E.S.flags[id]; E.save(); rerender(); break; }
    case "restab": s.resTab = +t.dataset.i; E.saveSession(s); rerender(); break;
    case "submit": {
      const un = s.qids.filter(id => !E.answered(E.QMAP[id], s.resp[id])).length;
      if (un && t.dataset.sure !== "1") { t.dataset.sure = "1"; t.textContent = `${un} unanswered. Submit anyway?`; break; }
      finishSession(); break;
    }
    case "quit": E.saveSession(s); stopActivity(); location.hash = s.back || "#exams"; SESSION = null; break;
    case "retake": { const old = s; SESSION = null; if (old.form && old.div) { startForm(old.div, old.form); break; } startSession({ qids: E.shuffle(old.qids), mode: old.mode, title: old.title, lessonId: old.lessonId, caseId: old.caseId, div: old.div, limit: old.limit }); break; }
    case "practicemissed": { const ids = s.qids.filter(id => !E.grade(E.QMAP[id], s.resp[id])); SESSION = null; startSession({ qids: ids, mode: "practice", title: "Missed from: " + s.title, div: s.div }); break; }
    // library / ref / tracker
    case "libdiv": UI.libDiv = t.dataset.div; rerender(); break;
    case "reftab": UI.refTab = t.dataset.t; rerender(); break;
    case "tf": UI.trackFilter = t.dataset.f; rerender(); break;
    case "toc": { const el = document.getElementById(t.dataset.target); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); break; }
    case "hbopen": UI.refTab = "handbook"; UI.hbq = ""; if (location.hash !== "#reference") location.hash = "#reference"; else rerender(); setTimeout(() => { const el = document.getElementById("hb-" + t.dataset.id); if (el) { el.scrollIntoView({ block: "start" }); el.style.borderColor = "var(--accent)"; } }, 60); break;
    case "hbquiz": { const top = ARE.HANDBOOK.topics.find(x => x.id === t.dataset.id); const ids = E.pick({ objs: top.objs, n: 12 }); startSession({ qids: ids, mode: "practice", title: "Handbook: " + top.topic }); break; }
    case "term": UI.refTab = "glossary"; UI.gq = t.dataset.t; UI.gcat = "all"; if (location.hash !== "#reference") location.hash = "#reference"; else rerender(); break;
    case "bm": {
      const k = t.dataset.kind, id = t.dataset.id; const i = E.S.bookmarks.findIndex(b => b.kind === k && b.id === id);
      if (i >= 0) E.S.bookmarks.splice(i, 1); else E.S.bookmarks.push({ kind: k, id, label: t.dataset.label, t: Date.now() });
      E.save(); rerender(); break;
    }
    // planner
    case "pldiv": { const P = E.S.planner, d = t.dataset.div, i = P.divs.indexOf(d); i >= 0 ? P.divs.splice(i, 1) : P.divs.push(d); E.save(); rerender(); break; }
    case "addgoal": { const txt = $("#goalText").value.trim(); if (!txt) { toast("Write a goal first."); break; } E.S.planner.goals.push({ id: "g" + Date.now(), text: txt, date: $("#goalDate").value || E.dayKey(Date.now()), done: false }); E.save(); rerender(); break; }
    case "delgoal": E.S.planner.goals = E.S.planner.goals.filter(g => g.id !== t.dataset.id); E.save(); rerender(); break;
    case "resched": { const today = E.dayKey(Date.now()); let n = 0; E.S.planner.goals.forEach(g => { if (!g.done && g.date < today) { g.date = today; n++; } }); E.save(); rerender(); toast(`Moved ${n} goals to today`); break; }
    case "addses": { const m = +$("#sesMin").value; if (!m || m < 1) { toast("Enter minutes studied."); break; } E.S.planner.sessions.push({ date: $("#sesDate").value || E.dayKey(Date.now()), min: Math.min(m, 600), note: $("#sesNote").value.trim() }); E.save(); rerender(); toast("Session logged"); break; }
    case "plgoals": {
      const plan = E.plan(); if (!plan) break;
      const w = plan.sched.find(x => x.tasks.length); let day = 0;
      w.tasks.forEach(tk => {
        const date = E.dayKey(Date.now() + (day++ % 6) * DAY);
        const text = tk.kind === "official" ? `NCARB practice exam: ${ARE.DIV[tk.div].code} (timed, then log result)` : tk.kind === "exam" ? `Timed simulation: ${ARE.DIV[tk.div].code}` : tk.kind === "review" ? "Clear review queue" : tk.kind === "lesson" ? `${objLabel(tk.obj)}: lesson “${E.LMAP[tk.lesson].title}” + check` : `${objLabel(tk.obj)}: practice quiz`;
        if (!E.S.planner.goals.some(g => g.text === text && !g.done)) E.S.planner.goals.push({ id: "g" + Date.now() + day, text, date, done: false });
      });
      E.save(); rerender(); toast("This week's plan was added to your goals"); break;
    }
    // data
    case "export": exportData(); break;
    case "copyexport": { const ta = $("#exportTxt"); navigator.clipboard.writeText(ta.value).then(() => toast("Copied"), () => { ta.select(); toast("Press Ctrl/Cmd+C to copy"); }); break; }
    case "doimport": if (pendingImport && ARE.D10) { const st = pendingImport; pendingImport = null; ARE.D10.restore(st).then(r => { $("#importArea").innerHTML = ""; toast(r.ok ? "Backup restored. Your previous data was kept as a snapshot." : r.msg); rerender(); }); break; } if (pendingImport) { const cur = JSON.stringify(E.S); const go = () => { E.S = E.sanitize(pendingImport); E.S.updatedAt = Date.now(); E.rebuild(); E.save(true); E.flush(); pendingImport = null; toast("Backup restored. Your previous data was kept as a snapshot."); rerender(); }; (ARE.Store ? ARE.Store.addSnapshot(cur, "Before import " + new Date().toLocaleString()).catch(() => {}) : Promise.resolve()).then(go); } break;
    case "sharebackup": window.__shareBackup = true; exportData(); break;
    case "cancelimport": pendingImport = null; $("#importArea").innerHTML = ""; break;
    case "clearpacks": E.S.packs = { lessons: [], questions: [], glossary: [] }; E.rebuild(); E.save(true); rerender(); toast("Content packs removed"); break;
    case "reset": if ($("#resetTxt").value.trim() !== "RESET") { toast("Type RESET to confirm."); break; } ARE.Store && ARE.Store.addSnapshot(JSON.stringify(E.S), "Before reset " + new Date().toLocaleString()).catch(() => {}); E.S = E.blank(); E.rebuild(); E.save(true); E.saveSession(null); SESSION = null; toast("All data erased"); rerender(); break;
  }
});

document.addEventListener("input", (e) => {
  const t = e.target;
  if (t.dataset.note !== undefined) { E.S.notes[t.dataset.note] = t.value; E.save(); return; }
  if (t.dataset.hbloc !== undefined) { E.S.hbLoc[t.dataset.hbloc] = t.value; E.save(); return; }
  if (t.closest && t.closest(".calcbox")) { runCalc(t.closest(".calcbox")); return; }
  if (t.closest && t.closest(".trybox")) { runTry(t.closest(".trybox")); return; }
  if (t.id === "libQ") { UI.libQ = t.value; clearTimeout(window.__l); window.__l = setTimeout(() => { rerender(); const el = $("#libQ"); el.focus(); el.setSelectionRange(el.value.length, el.value.length); }, 250); }
  if (t.id === "abq") { UI.abq = t.value; clearTimeout(window.__ab); window.__ab = setTimeout(() => { rerender(); const el = $("#abq"); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } }, 250); }
  if (t.id === "gq") { UI.gq = t.value; clearTimeout(window.__g); window.__g = setTimeout(() => { rerender(); const el = $("#gq"); el.focus(); el.setSelectionRange(el.value.length, el.value.length); }, 250); }
  if (t.id === "hbq") { UI.hbq = t.value; clearTimeout(window.__h); window.__h = setTimeout(() => { rerender(); const el = $("#hbq"); el.focus(); el.setSelectionRange(el.value.length, el.value.length); }, 250); }
  if (t.id === "notesQ") { UI.notesQ = t.value; clearTimeout(window.__n); window.__n = setTimeout(() => { rerender(); const el = $("#notesQ"); el.focus(); el.setSelectionRange(el.value.length, el.value.length); }, 250); }
});
document.addEventListener("change", (e) => {
  const t = e.target;
  if (t.id === "gcat") { UI.gcat = t.value; rerender(); }
  if (t.id === "plDate") { E.S.planner.examDate = t.value; E.save(); rerender(); }
  if (t.id && t.id.indexOf("pld-") === 0) {
    const P = E.S.planner, div = t.id.slice(4);
    if (!P.examDates || !Object.keys(P.examDates).length) { P.examDates = {}; if (P.examDate && P.divs.length) P.examDates[P.divs[0]] = P.examDate; }
    if (t.value) { P.examDates[div] = t.value; if (!P.divs.includes(div)) P.divs.push(div); } else delete P.examDates[div];
    const nx = E.examDates()[0]; P.examDate = nx ? nx.date : "";
    E.save(); rerender();
  }
  if (t.id === "plHours") { E.S.planner.hours = Math.max(1, Math.min(60, +t.value || 8)); E.save(); rerender(); }
  if (t.dataset.goal) { const g = E.S.planner.goals.find(x => x.id === t.dataset.goal); if (g) { g.done = t.checked; E.save(); rerender(); } }
  if (t.id === "importFile") readJSONFile(t, (j) => {
    if (ARE.D10) { pendingImport = ARE.D10.preview(j, $("#importArea")); return; }
    const st = j && j.state ? j.state : j;
    if (!st || typeof st !== "object" || !("attempts" in st)) { toast("That file is not an ARE Academy backup."); return; }
    pendingImport = st;
    $("#importArea").innerHTML = `<div class="panel stack" style="border-color:var(--warn)"><p><b>Replace your current progress?</b> The backup holds ${(st.attempts || []).length} answers and ${Object.keys(st.lessons || {}).length} lesson records. Your current data will be overwritten.</p><div class="row"><button class="btn primary" data-act="doimport">Replace with backup</button><button class="btn" data-act="cancelimport">Cancel</button></div></div>`;
  });
  if (t.id === "packFile") readJSONFile(t, (j) => {
    const P = E.S.packs; let added = 0, skipped = 0;
    const take = (arr, into, ok) => (arr || []).forEach(x => { if (ok(x)) { const i = into.findIndex(y => (y.id || y.term) === (x.id || x.term)); i >= 0 ? into[i] = x : into.push(x); added++; } else skipped++; });
    take(j.lessons, P.lessons, x => x && x.id && ARE.DIV[x.div] && x.title && x.body);
    take(j.questions, P.questions, x => x && x.id && ARE.OBJ[x.obj] && x.type && x.q && !ARE.Q.some(q => q.id === x.id));
    take(j.glossary, P.glossary, x => x && x.term && x.def);
    E.rebuild(); E.save(true); rerender(); toast(`Added ${added} items${skipped ? `, skipped ${skipped} invalid` : ""}`);
  });
});
document.addEventListener("keydown", (e) => {
  if (e.target.id === "psearch" && e.key === "Enter") { e.preventDefault(); UI.gs = e.target.value; rerender(); setTimeout(() => { const i = document.getElementById("psearch"); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 0); return; }
  if (e.target.id === "gsearch" && e.key === "Enter") { UI.gs = e.target.value; if (location.hash === "#search") rerender(); else location.hash = "#search"; }
  if (location.hash === "#flashcards" && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) {
    if (e.key === " ") { e.preventDefault(); const big = $("#fcBig"); if (big) big.click(); else { UI.fcFlip = !UI.fcFlip; rerender(); } }
    else if (UI.fcFlip && (e.key === "1" || e.key === "2")) fcRate(e.key === "2");
    return;
  }
  const calcOpen = document.querySelector(".toolpanel.calc:not([hidden])");
  if (location.hash === "#quiz" && SESSION && !SESSION.done && !calcOpen && !SESSION.onBreak && SESSION.view !== "summary" && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) {
    const q = E.QMAP[SESSION.qids[SESSION.i]];
    if (SESSION.mode === "exam") {
      if (e.key === "ArrowRight" && SESSION.i < SESSION.qids.length - 1) { SESSION.i++; E.saveSession(SESSION); route(); }
      if (e.key === "ArrowLeft" && SESSION.i > (SESSION.lockBefore || 0)) { SESSION.i--; E.saveSession(SESSION); route(); }
      return;
    }
    if (q.type === "mc" && /^[a-dA-D1-4]$/.test(e.key)) { const i = /\d/.test(e.key) ? +e.key - 1 : e.key.toLowerCase().charCodeAt(0) - 97; if (i < q.opts.length && !SESSION.checked[q.id]) { SESSION.resp[q.id] = i; E.saveSession(SESSION); rerender(); } }
    if (e.key === "ArrowRight" && SESSION.i < SESSION.qids.length - 1) { SESSION.i++; route(); }
    if (e.key === "ArrowLeft" && SESSION.i > 0) { SESSION.i--; route(); }
  }
});

document.addEventListener("contextmenu", (e) => {
  const o = e.target.closest(".optrow"); if (!o || !SESSION || SESSION.mode !== "exam") return;
  e.preventDefault(); const b = o.querySelector(".strk"); if (b && !b.disabled) b.click();
});
ARE.H = { esc, pct, fmtDate, fmtMin, bar, lvPill, objLabel, divCode, toast, rerender: () => rerender(), route: () => route(), startSession: (o) => startSession(o), session: () => SESSION, refLink, hbRefs, hbRefLine, bmBtn, icon, UI, fcDue: () => fcDue(), lessonCard: (l) => lessonCard(l), exportData: () => exportData(), setPendingImport: (x) => { pendingImport = x; } };
/* ---------- boot ---------- */
function boot() {
  E.loadLocal();
  shell();
  ARE.TUTOR && ARE.TUTOR.mount();
  E.onSaveState = () => { const b = $("#saveBar"); if (!b) return; b.hidden = !E.saveError; b.innerHTML = E.saveError ? esc(E.saveError) + ' <button class="btn small" data-act="export">Export backup</button>' : ""; };
  ARE.L.onCelebrate = celebrate;
  ARE.L.primeMilestones();
  E.loadDurable().then(changed => { if (changed) { ARE.L.primeMilestones(); route(); } });
  ARE.Store && ARE.Store.requestPersist();
  ARE.AI && ARE.AI.init();
  ARE.applyPrefs && ARE.applyPrefs();
  window.addEventListener("hashchange", route);
  route();
  E.connect();
}
ARE.boot = boot;
})();
