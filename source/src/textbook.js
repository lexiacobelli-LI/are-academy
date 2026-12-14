/* ============================================================
   Textbooks (standalone curriculum program, PcM-1, 2026-12-14)
   #text            list of division textbooks
   #text-pcm        a division's contents
   #text-pcm-2.1    a chapter (one per NCARB objective); "@<section id>" scrolls to a section
   Chapters show existing lesson sections in place (by reference) and new sections with their source checks.
   Progress stays lesson-based: nothing here changes lesson IDs, completion, notes or bookmarks.
   ============================================================ */
(function () {
const E = ARE.E, H = ARE.H, esc = H.esc;
const TX = ARE.TX = {};
const LVL = { "A/E": "Analyze/Evaluate", "U/A": "Understand/Apply" };
const LVL_SAYS = { "A/E": "Expect items that give you a situation, documents or numbers and ask you to weigh options and choose or justify a course of action. Recall alone will not be enough.", "U/A": "Expect items that ask you to explain a concept or apply a rule to a stated situation." };
const strip = t => String(t || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const slug = t => String(t).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48);

/* a lesson section by its h3 heading: from that h3 to the next h3 */
TX.lessonSection = (lid, heading) => {
  const l = E.LMAP[lid]; if (!l) return null;
  const body = l.body || "", re = /<h3([^>]*)>([\s\S]*?)<\/h3>/g; let m, start = -1, attrs = "", end = body.length;
  while ((m = re.exec(body))) { if (start < 0 && strip(m[2]) === heading) { start = m.index + m[0].length; attrs = m[1]; } else if (start >= 0) { end = m.index; break; } }
  if (start < 0) return null;
  const id = (attrs.match(/id="([^"]+)"/) || [])[1] || null;
  return { html: body.slice(start, end), secId: id };
};
TX.deepSection = (lid, heading) => { const s = (((ARE.DEEP || {})[lid] || {}).sections || []).find(x => x.h === heading); return s ? { html: s.html } : null; };
TX.chapters = (div) => { const T = (ARE.TEXT || {})[div]; if (!T) return []; return ARE.DIV[div].objectives.map(o => ({ o, parts: T.CH[o.key] || [] })); };
TX.partsOf = (div, key) => { const T = ARE.TEXT[div]; return (T.CH[key] || []).map(p => {
  if (p[0] === "N") { const n = T.NEW[p[1]]; return n ? { kind: "new", id: p[1], h: n.h, n } : null; }
  const l = E.LMAP[p[1]]; if (!l) return null;
  if (p[0] === "L") { const s = TX.lessonSection(p[1], p[2]); return s ? { kind: "lesson", id: "tx-" + p[1] + "-" + slug(p[2]), h: p[2], html: s.html, lesson: l, secId: s.secId } : null; }
  if (p[0] === "D") { const s = TX.deepSection(p[1], p[2]); return s ? { kind: "deep", id: "tx-" + p[1] + "-d-" + slug(p[2]), h: p[2], html: s.html, lesson: l } : null; }
  if (p[0] === "E") { const ex = l.example; return ex ? { kind: "example", id: "tx-" + p[1] + "-ex", h: ex.title || "Worked example", html: ex.html, lesson: l } : null; }
  return null; }).filter(Boolean); };
TX.words = (div, key) => TX.partsOf(div, key).reduce((s, p) => s + strip(p.kind === "new" ? p.n.html + (p.n.example ? p.n.example.html : "") : p.html).split(" ").length, 0);
TX.gaps = (div, key) => ((ARE.TEXT_TOPICS || {})[div] || []).filter(t => t[0] === key && t[2] !== "T");
TX.secOfItem = (qid) => { for (const div in (ARE.TEXT || {})) { const T = ARE.TEXT[div], id = (T.ITEM_SEC || {})[qid]; if (id) return { div, id, n: T.NEW[id] }; } return null; };
TX.readLink = (q) => {
  const s = TX.secOfItem(q.id);
  if (s) return `<p class="tx-read"><span class="eyebrow">Learn it</span><a href="#text-${s.div}-${s.n.obj.split("-")[1]}@${s.id}">Read “${esc(s.n.h)}” in the ${esc(ARE.DIV[s.div].code)} textbook</a></p>`;
  const div = String(q.obj || "").split("-")[0]; if (ARE.TEXT && ARE.TEXT[div] && ARE.TEXT[div].CH[q.obj]) return `<p class="tx-read"><span class="eyebrow">Learn it</span><a href="#text-${div}-${q.obj.split("-")[1]}">${esc(ARE.DIV[div].code)} textbook, chapter ${esc(q.obj.split("-")[1])}</a></p>`;
  return "";
};

function claimsTable(cl) {
  const n = cl.filter(c => c.cls === "source" || c.cls === "issuer").length;
  return `<details class="tx-claims"><summary>Sources and checks: ${n} of ${cl.length} statements checked against a source</summary><table class="tbl"><thead><tr><th>Statement</th><th>Checked against</th><th>Status</th></tr></thead><tbody>${cl.map(c => `<tr><td>${esc(c.t)}</td><td>${esc(c.src)}${c.loc ? ", " + esc(c.loc) : ""}</td><td><span class="tx-cls ${c.cls}">${c.cls === "source" ? "Source checked" : c.cls === "issuer" ? "Publisher's own page" : "Not source-checked"}</span></td></tr>`).join("")}</tbody></table></details>`;
}
function vIndex() {
  return `<div class="stack" style="gap:6px"><span class="eyebrow">Textbooks</span><h1>Textbooks</h1><p class="muted" style="max-width:72ch;margin:0">One textbook per division, organized by NCARB objective, from foundations to exam application. They are being written one division at a time, starting with Practice Management. Until a division's textbook is finished, its lessons remain the place to study it.</p></div>
<div class="grid g3">${ARE.DIVISIONS.map(d => { const T = (ARE.TEXT || {})[d.id];
  if (!T) return `<div class="panel stack tx-card off"><h3>${esc(d.code)} <span class="muted" style="font-weight:500">${esc(d.name)}</span></h3><p class="muted" style="margin:0">Not started. Planned after PcM is finished and reviewed.</p></div>`;
  const ch = TX.chapters(d.id), nNew = Object.keys(T.NEW).length;
  return `<a class="panel stack tx-card" href="#text-${d.id}"><h3>${esc(d.code)} <span class="muted" style="font-weight:500">${esc(d.name)}</span></h3><p style="margin:0">${ch.length} chapters · ${nNew} new section${nNew === 1 ? "" : "s"} so far</p><p class="muted" style="margin:0;font-size:var(--t-sm)">${esc(T.status)}</p></a>`; }).join("")}</div>`;
}
function vContents(div) {
  const d = ARE.DIV[div], T = ARE.TEXT[div], ch = TX.chapters(div);
  return `<div class="stack" style="gap:6px"><a href="#text" class="muted" style="font-size:.9rem">← Textbooks</a><span class="eyebrow">${esc(d.code)} textbook</span><h1>${esc(d.name)}</h1><p class="muted" style="max-width:72ch;margin:0">${esc(T.status)} Each chapter is one NCARB objective. Sections marked <b>New</b> were written for the textbook and list the sources they were checked against; the rest come from the ${esc(d.code)} lessons, so your progress and notes there still count.</p></div>
${d.sections.map(s => `<section class="panel stack"><h2>Section ${s.n}: ${esc(s.name)} <span class="muted" style="font-weight:500;font-size:var(--t-sm)">${s.w[0]}–${s.w[1]}% of the exam</span></h2><ol class="tx-toc">${ch.filter(c => c.o.sec === s.n).map(c => { const parts = TX.partsOf(div, c.o.key), nNew = parts.filter(p => p.kind === "new").length, gaps = TX.gaps(div, c.o.key).length;
  return `<li><a href="#text-${div}-${c.o.code}"><b>${esc(d.code)} ${esc(c.o.code)}</b> ${esc(c.o.title)}</a><span class="muted">${LVL[c.o.lvl] || ""} · ${c.o.pct ? c.o.pct.join("–") + "%" : ""} · ${parts.length} section${parts.length === 1 ? "" : "s"}${nNew ? ` · ${nNew} new` : ""}${gaps ? ` · ${gaps} topic${gaps === 1 ? "" : "s"} still to write` : ""}</span></li>`; }).join("")}</ol></section>`).join("")}`;
}
function vChapter(div, code) {
  const d = ARE.DIV[div], o = d.objectives.find(x => x.code === code); if (!o) return null;
  const all = d.objectives, i = all.indexOf(o), prev = all[i - 1], next = all[i + 1];
  const parts = TX.partsOf(div, o.key), gaps = TX.gaps(div, o.key);
  const lids = [...new Set(parts.filter(p => p.lesson).map(p => p.lesson.id))];
  const primary = E.lessons.filter(l => l.obj[0] === o.key);
  const hb = ((ARE.HB_OBJ || {})[o.key] || []);
  const notes = lids.map(id => [id, (E.S.notes || {})["lesson:" + id]]).filter(([, v]) => v && v.trim());
  const nItems = E.questions.filter(q => q.obj === o.key && !E.generated(q)).length;
  return `<div class="stack" style="gap:6px"><a href="#text-${div}" class="muted" style="font-size:.9rem">← ${esc(d.code)} textbook contents</a><span class="eyebrow">${esc(d.code)} textbook · Chapter ${i + 1} of ${all.length} · Section ${o.sec}: ${esc(o.secName)}</span><h1>${esc(d.code)} ${esc(code)} ${esc(o.title)}</h1></div>
<section class="panel stack tx-intro"><div class="tx-facts"><div><small>Cognitive level</small><b>${LVL[o.lvl] || "—"}</b></div><div><small>Share of the exam</small><b>${o.pct ? o.pct.join("–") + "%" : "—"}</b></div><div><small>Practice questions</small><b>${nItems}</b></div></div>
<p style="margin:0">${esc(LVL_SAYS[o.lvl] || "")}</p>
<nav class="tx-in" aria-label="In this chapter"><span class="eyebrow">In this chapter</span><ol>${parts.map(p => `<li><a href="#text-${div}-${code}@${p.id}">${esc(p.h)}</a>${p.kind === "new" ? ' <span class="tx-new">New</span>' : ""}</li>`).join("")}</ol></nav></section>
${parts.map(p => p.kind === "new" ? `<section class="tx-part tx-is-new" id="${p.id}"><div class="tx-src"><span class="tx-new">New</span> Written for the textbook · ${p.n.claims.filter(c => c.cls === "source" || c.cls === "issuer").length} statements checked against sources</div><h2>${esc(p.h)}</h2>${p.n.html}
${p.n.example ? `<div class="tx-example"><h3>${esc(p.n.example.title)}</h3>${p.n.example.html}</div>` : ""}
${(p.n.mistakes || []).length ? `<div class="tx-mis"><h3>Misconceptions to avoid</h3><ul>${p.n.mistakes.map(m => `<li>${esc(m)}</li>`).join("")}</ul></div>` : ""}
${p.n.exam ? `<div class="tx-exam"><h3>On the exam</h3><p>${esc(p.n.exam)}</p></div>` : ""}
${claimsTable(p.n.claims)}</section>`
  : `<section class="tx-part" id="${p.id}"><div class="tx-src">From the lesson <a href="#lesson-${p.lesson.id}">${esc(p.lesson.title)}</a>${p.kind === "deep" ? " (deeper section)" : p.kind === "example" ? " (worked example)" : ""}${p.secId ? ` · <button class="linkish" data-act="gosec" data-lesson="${p.lesson.id}" data-sec="${p.secId}">open in the lesson</button>` : ""}</div><h2>${esc(p.h)}</h2>${p.html}</section>`).join("")}
${primary.length ? `<section class="panel stack"><h2>Misconceptions from the lessons</h2><ul>${primary.flatMap(l => l.mistakes || []).map(m => `<li>${esc(m)}</li>`).join("")}</ul>${primary.map(l => l.exam ? `<p><b>On the exam (${esc(l.title)}).</b> ${esc(l.exam)}</p>` : "").join("")}</section>` : ""}
<section class="panel stack"><h2>Check what you know</h2><p style="margin:0">Questions on ${esc(d.code)} ${esc(code)}, chosen from those you missed, are due or haven't answered yet.</p><div class="row"><button class="btn primary" data-act="quiz" data-obj="${o.key}">Practice ${esc(d.code)} ${esc(code)}</button>${lids.map(id => { const st = E.S.lessons[id] || {}; return `<a class="chip" href="#lesson-${id}">${esc(E.LMAP[id].title)}${st.done ? " ✓" : ""}</a>`; }).join("")}</div>
${notes.length ? `<details><summary>Your notes on these lessons (${notes.length})</summary>${notes.map(([id, v]) => `<p><b>${esc(E.LMAP[id].title)}.</b> <span style="white-space:pre-wrap">${esc(v)}</span></p>`).join("")}</details>` : ""}</section>
<section class="panel stack"><h2>References</h2><ul>${hb.map(h => `<li>AIA, <i>The Architect's Handbook of Professional Practice</i>, 15th ed., §${esc(h[0])} (p. ${esc(h[1])}): ${esc(h[2])}</li>`).join("")}${primary.flatMap(l => l.refs || []).map(r => `<li>${esc(r.t)}${r.a ? ` <span class="muted">(${esc(r.a)})</span>` : ""}</li>`).join("")}</ul></section>
${gaps.length ? `<section class="panel stack tx-gaps"><h2>Not yet covered well in this chapter</h2><p class="muted" style="margin:0">From the ${esc(d.code)} topic review. These topics belong to this objective but are only partly taught, or not taught yet. Until they are written, study them from the reference listed.</p><ul>${gaps.map(t => `<li>${esc(t[1])} <span class="muted">· ${t[2] === "P" ? "partly taught" : "not yet taught"} · ${esc(t[3])}</span></li>`).join("")}</ul></section>` : ""}
<nav class="row between tx-nav">${prev ? `<a class="btn" href="#text-${div}-${prev.code}">← ${esc(d.code)} ${esc(prev.code)}</a>` : "<span></span>"}${next ? `<a class="btn" href="#text-${div}-${next.code}">${esc(d.code)} ${esc(next.code)} →</a>` : ""}</nav>`;
}

const prevRoute = ARE.ROUTE;
ARE.ROUTE = (h) => {
  if (h === "text") return vIndex();
  const m = /^text-([a-z]+)(?:-(\d+\.\d+))?(?:@([\w-]+))?$/.exec(h || "");
  if (m && ARE.TEXT && ARE.TEXT[m[1]]) { TX.pending = m[3] || null; return m[2] ? (vChapter(m[1], m[2]) || vContents(m[1])) : vContents(m[1]); }
  return prevRoute ? prevRoute(h) : null;
};
const prevAfter = ARE.AFTER;
ARE.AFTER = (h) => { if (prevAfter) prevAfter(h);
  if (h && /^text-/.test(h)) { const main = document.getElementById("main"); if (ARE.IX && ARE.IX.mount) try { ARE.IX.mount(main); } catch (e) {}
    if (TX.pending) { const el = document.getElementById(TX.pending); TX.pending = null; if (el) setTimeout(() => el.scrollIntoView({ block: "start" }), 30); } } };
})();
