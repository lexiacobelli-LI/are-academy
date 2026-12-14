/* ============================================================
   Getting Started guide (Claude, 2026-12-13, final readiness sprint). One page in the existing
   navigation (#guide). It links into the real screens rather than duplicating them, and reads the
   learner's own order, focus division and weekly minutes from the planner and pathway.js.
   ============================================================ */
(function () {
const E = ARE.E, H = ARE.H, esc = H.esc;
const sec = (id, title, body) => `<section class="panel stack" id="${id}" aria-labelledby="${id}H"><h2 id="${id}H">${title}</h2>${body}</section>`;
/* rough hours per division from the app's own content (see section 11 for the formula) */
const mins = (t) => { const m = /(\d+)\s*h\s*(\d+)?/.exec(String(t || "")); return m ? +m[1] * 60 + (+m[2] || 0) : 180; };
const estimate = () => { const r = {}; Object.keys(ARE.DIV).forEach(d => {
  const lm = (ARE.LESSONS || []).filter(l => l.div === d).reduce((s, l) => s + (+l.minutes || 0), 0), q = E.questions.filter(q => q.div === d).length, c = (ARE.CASES || []).filter(x => (x.divs || []).includes(d)).length;
  r[d] = { h: Math.round((lm * 1.5 + q * 2 + c * 20 + mins(ARE.DIV[d].time)) * 1.25 / 60), lm, q, c }; }); return r; };
ARE.vGuide = () => {
  const PW = ARE.PATH, O = PW ? PW.order() : { list: ["pcm", "pjm", "ce", "pa", "ppd", "pdd"], custom: false }, focus = PW ? PW.focus() : O.list[0];
  const P = E.S.planner || {}, days = E.weekly().days, mins = E.weekly().mins, code = ARE.DIV[focus].code;
  const toc = [["gs-start", "Your first week"], ["gs-order", "Division order"], ["gs-daily", "A normal study day"], ["gs-lessons", "Lessons and tools"], ["gs-practice", "Practising questions"], ["gs-mistakes", "Reviewing mistakes"], ["gs-exams", "Full-length practice exams"], ["gs-ready", "Reading the readiness indicators"], ["gs-refs", "Your reference documents"], ["gs-backup", "Keeping your progress safe"], ["gs-work", "Studying while working full time"], ["gs-limits", "What to know about the content"]];
  return `<div class="wrap stack" style="max-width:860px"><header class="stack" style="gap:6px"><span class="eyebrow">Guide</span><h1>Getting started with ARE Academy</h1>
<p class="lede">How to use the app to prepare for all six ARE divisions, in the order you will need it. Every step links to the screen that does it.</p></header>
<nav class="panel" aria-label="Guide contents"><ol class="cols2" style="margin:0">${toc.map(([id, t]) => `<li><a href="#guide" data-jump="${id}">${t}</a></li>`).join("")}</ol></nav>
${sec("gs-start", "1. Your first week", `<ol>
<li><b>Set your study time and exam dates.</b> In the Study Planner, choose how many days a week and how many minutes a day you can study, and add any exam dates you have booked. Everything else adapts to these numbers, and you can change them any time. <a class="btn small" href="#planner">Open the planner</a></li>
<li><b>Take the diagnostic for your first division.</b> About 12 questions across every section show where you already stand. Answer honestly and mark your confidence; skipping or guessing quickly only hides what you need to study. <button class="btn small" data-act="diagnostic" data-div="${focus}" data-n="12">Start the ${esc(code)} diagnostic</button></li>
<li><b>Read the result, then start the plan.</b> Each division's readiness page shows every objective's state; Today's Plan turns it into today's session. <a class="btn small" href="#readiness-${focus}">${esc(code)} readiness</a> <a class="btn small primary" href="#today">Today's plan</a></li>
</ol><p class="muted">Take a diagnostic for another division when you start it, not all six at once: knowledge you have not studied yet will simply show as "not yet studied".</p>`)}
${sec("gs-order", "2. Division order and why", `<p>${O.custom ? "You have set your own order in the planner; the app follows it." : "The app recommends this order. You can change it on the dashboard or in the planner."} The practice divisions share contract and practice knowledge (B101, A201, delivery methods); the design divisions follow a project from site analysis to details.</p>
<ol>${O.list.map(d => `<li><b>${esc(ARE.DIV[d].code)}</b>: ${esc(PW ? PW.WHY[d] : "")}</li>`).join("")}</ol>
<p class="muted">When you have shown competency on a topic in one division, related objectives in later divisions are recommended as short confirmation sets rather than full lessons. A booked exam date always takes priority.</p>`)}
${sec("gs-daily", "3. A normal study day", `<p>Open the app and go to <a href="#today">Today's Plan</a>. It lists today's steps in order, with the time each takes and why it is there. A typical session:</p>
<ol><li><b>Spaced review first</b> (5–10 min): questions and flashcards due today. This is what keeps earlier material from fading.</li>
<li><b>New material</b>: the next lesson section in your focus division, then its questions.</li>
<li><b>One weakness</b>: an objective at "Developing" or "Needs remediation", re-studied and then tested with different questions.</li></ol>
<p>If you only have a few minutes, do the review step alone; it protects what you have already learned. The dashboard's <i>Your study path</i> panel shows how this week's minutes (${days} days × ${mins} min) are split and why.</p>`)}
${sec("gs-lessons", "4. Using lessons and interactive tools", `<ul>
<li>Read one section at a time. Each moves from the principle, to how it works, to how architects apply it, then to traps and how the ARE asks about it.</li>
<li>In worked examples, cover the steps and try the problem first. Then compare your working step by step.</li>
<li>Use the interactive tools in lessons (load-path explorer, tributary-area calculator, control-layer viewer, envelope calculator, shading simulator, grading exercise, CPM schedule, cash-flow and payment calculators) to change a value and predict the result before you look.</li>
<li>Use "Connects to" links when an idea appears in another division; that is how overlapping material sticks.</li>
<li>Ask the tutor (button at the top) to explain a section another way, walk through a calculation, or quiz you on it. See section 9 for what it can and cannot see.</li></ul>`)}
${sec("gs-practice", "5. When to practise questions", `<ul>
<li><b>Right after each lesson section:</b> a short set on that objective. Your first answer to each question is what counts toward readiness, so answer it as if it were the exam.</li>
<li><b>Mark your confidence</b> (guess, unsure, confident). Being confidently wrong is how the app spots misconceptions.</li>
<li><b>Mixed practice</b> across sections once a few objectives are at Proficient; it is closer to the exam than practising one topic at a time.</li>
<li><b>Case studies</b> once you have studied the objectives they cover: they train you to find the answer in drawings, schedules and contracts. Exam-format cases have one or two resources, as on the ARE; the larger project exercises are for practice.</li></ul>`)}
${sec("gs-mistakes", "6. Reviewing mistakes", `<ol><li>Read the explanation for <b>every option</b>, not just the correct one; the wrong options are written to match common errors.</li>
<li>If the mistake was a misconception, re-read the linked lesson section. After you answer, the tutor's "Full explanation" and "Why are the others wrong?" modes work from the question and your choice.</li>
<li>Do not retry the same question straight away. The app brings back a <i>different</i> question on the same idea; that is what shows you have fixed it.</li>
<li>Missed questions return in spaced review a week or more later. Getting them right then is the retention evidence the readiness check uses.</li></ol>`)}
${sec("gs-exams", "7. Full-length practice exams", `<ul>
<li><b>First form (A):</b> when the division's readiness check says "Developing toward readiness" and most objectives are at Proficient. Take it in one sitting, timed, with no notes, like the real exam.</li>
<li><b>After the form:</b> follow its remediation list for one to two weeks. Do not retake Form A to see a better score: only the first sitting counts, because a retake measures memory of the questions.</li>
<li><b>Second form (B):</b> after remediation. Two first sittings that agree are much better evidence than one.</li>
<li><b>Final check:</b> when the readiness check says "Ready for a final check", take NCARB's own practice exam or your last unseen form, then decide whether to book.</li></ul>
<p class="muted">Forms are built so that no question or near-duplicate question family appears on two forms of the same division. Some divisions do not yet have enough questions for three fully separate forms; the Practice Exams page shows how much overlap a form has.</p>`)}
${sec("gs-ready", "8. Reading the readiness indicators", `<p><b>Objective states:</b> Not yet studied → Introduced → Developing → Demonstrated → Retained, plus <b>Needs remediation</b> when the same misconception repeats. Objectives move up only with correct first answers on different questions, at application level, on different days; a level can fall again if it is not practised.</p>
<p><b>Division stage:</b> Not started → Building knowledge → Developing toward readiness → Ready for a final check. The check lists each factor (objectives demonstrated, unseen questions, timed forms, case studies, retention, misconceptions, confidence, lessons) with what to do next.</p>
<p class="muted">These are study guidance built from your own answers. They are not NCARB scores and do not predict whether you will pass.</p>`)}
${sec("gs-refs", "9. Your reference documents and the tutor", `<ul>
<li>Add the codes, contracts and textbooks you own in the <a href="#reference">Reference Library</a>. PDFs are read in your browser; nothing is uploaded.</li>
<li>When you ask the tutor about a passage, you choose the excerpt and confirm before it is sent to your AI provider. Nothing from your documents is sent otherwise.</li>
<li>Answers that use an excerpt name the document and page you chose. The tutor is instructed not to invent code sections, contract clauses or page numbers; if it is unsure, check the document itself.</li>
<li>Remove a document at any time from the Reference Library; any excerpts prepared from it are removed with it.</li>
<li>The tutor uses your own provider key, set in Settings. Without a key, everything else in the app still works.</li></ul>`)}
${sec("gs-backup", "10. Keeping your progress safe", `<ul><li>Progress saves automatically. The bottom of the sidebar shows where: in this browser, or synced to your account when the app runs as your private Claude artifact.</li>
<li><b>Export a backup once a week</b> and after any timed exam, and keep the file somewhere safe. Clearing browser data or changing devices without a backup loses progress.</li>
<li>To move devices, export here and import on the other device. <a class="btn small" href="#data">Backup and data</a></li>
<li>Once loaded, the app works offline; reference documents and the tutor need the documents and a connection respectively.</li></ul>`)}
${sec("gs-work", "11. Studying while working full time", (() => {
  const W = [5, 10, 15], est = estimate(), tot = O.list.reduce((t, d) => t + est[d].h, 0);
  const plan = { 5: "5 weekdays × 45 min, plus a 75-minute weekend block", 10: "5 weekdays × 75 min, plus a 2½-hour weekend block (or two shorter ones)", 15: "5 weekdays × 2 h, plus two 2½-hour weekend blocks" };
  return `<p>Pick a weekly commitment you can keep, then enter it in the <a href="#planner">Study Planner</a> as days per week and minutes per day. The plan, the weekly split and the focus division recalculate whenever you change it, and as your results show what you already know or still need.</p>
<div class="scroll"><table class="tbl"><thead><tr><th>Weekly hours</th><th>Example week</th><th>Planner setting</th></tr></thead><tbody>
${W.map(h => `<tr><td><b>${h} h</b></td><td>${plan[h]}</td><td class="mono">${{ 5: "5 days × 60 min", 10: "6 days × 100 min", 15: "6 days × 150 min" }[h]}</td></tr>`).join("")}</tbody></table></div>
<h3>Minimum time to work through each division once</h3>
<p class="muted">Calculated from this app's content: lesson time × 1.5 (worked examples, tools, notes), every question once at 2 minutes including review, 20 minutes per case study and one full-length form, plus 25%. This is a <b>floor</b>, not a forecast. Most candidates need more, because weak objectives are re-studied and earlier material is reviewed repeatedly, and some will also read outside sources. A division you already know well can take less. Use the readiness check, not this table, to decide when you are ready; it is not an NCARB estimate.</p>
<div class="scroll"><table class="tbl"><thead><tr><th>Division (your order)</th><th>Hours (minimum)</th>${W.map(h => `<th>Weeks at ${h} h</th>`).join("")}</tr></thead><tbody>
${O.list.map(d => `<tr><td><b>${esc(ARE.DIV[d].code)}</b></td><td class="mono">${est[d].h}</td>${W.map(h => `<td class="mono">${Math.ceil(est[d].h / h)}</td>`).join("")}</tr>`).join("")}
<tr><td><b>All six</b></td><td class="mono">${tot}</td>${W.map(h => `<td class="mono">${Math.ceil(tot / h)}</td>`).join("")}</tr></tbody></table></div>
<h3>Milestones within each division</h3>
<ol><li><b>Learn (about 60% of the weeks):</b> lessons in section order, each followed by its questions; diagnostic gaps first.</li>
<li><b>Consolidate (about 25%):</b> mixed questions across sections, case studies, and remediation of anything at "Developing" or "Needs remediation". Book the exam when the readiness check reaches "Developing toward readiness".</li>
<li><b>Exam preparation (about 15%):</b> Form A timed, one to two weeks of its remediation, Form B timed, then NCARB's practice exam as the final check.</li></ol>
<h3>Review frequency</h3>
<ul><li><b>Every study day:</b> 10–15 minutes of spaced review first (questions and flashcards due today).</li>
<li><b>Every week:</b> one mixed set across the division's sections, and one case study once you are in the consolidation stage.</li>
<li><b>Across divisions:</b> about 15% of each week goes to earlier divisions, so they are kept, not re-learned. Overlapping topics (contracts across PcM, PjM and CE; codes across PA, PPD and PDD) are recommended as short confirmation sets.</li>
<li><b>Busy weeks:</b> keep the daily review even if nothing else happens; after a break, start with the review the plan schedules.</li></ul>`; })())}
${sec("gs-limits", "12. What to know about the content", `<ul>
<li>Every lesson objective is covered, and every question has been reviewed. Each question shows how it was checked: against a source document, by recomputing the arithmetic, or by internal review. Some code-based questions rely on internal review because the IBC and other licensed references are not in the app; treat those values as "check against your code".</li>
<li>The question bank is still growing toward three fully separate exams per division. You can start studying now; the forms report any overlap.</li>
<li>Code values in case-study exhibits are the case's own fictional adopted text; answer from the exhibit, as on the ARE.</li></ul>`)}
<p class="muted" style="text-align:center"><a href="#dashboard">Back to the dashboard</a></p></div>`;
};
/* build identifier on the Backup and data page, to confirm which version is running after a deployment or rollback */
const prevAfterG = ARE.AFTER;
ARE.AFTER = (h) => { if (prevAfterG) prevAfterG(h);
  if (h !== "data" || document.getElementById("buildId")) return; const m = document.querySelector('meta[name="are-build"]'), main = document.getElementById("main"); if (!m || !main) return;
  const p = document.createElement("p"); p.id = "buildId"; p.className = "muted"; p.style.cssText = "font-size:var(--t-xs);text-align:center;margin:24px 0 8px";
  p.textContent = "App build " + m.content + ". Note this before and after an update or rollback."; (main.querySelector(".wrap") || main).appendChild(p); };
ARE.vGuide.estimate = estimate;
const prevRoute = ARE.ROUTE;
ARE.ROUTE = (h) => h === "guide" ? ARE.vGuide() : prevRoute(h);
document.addEventListener("click", (e) => { const a = e.target.closest && e.target.closest("[data-jump]"); if (!a) return; e.preventDefault(); const el = document.getElementById(a.dataset.jump); if (el) { el.scrollIntoView({ behavior: "smooth", block: "start" }); el.setAttribute("tabindex", "-1"); el.focus({ preventScroll: true }); } });
})();

