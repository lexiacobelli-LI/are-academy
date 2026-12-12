/* ============================================================
   REFS6 (Phase 6): authorized reference ingestion, passage search, and deterministic tutor links.
   Ingestion
     · PDF (text layer, via pdf.js loaded on first use from cdnjs), plain text, Markdown
     · the learner must confirm they are authorized to use the document for their own study
     · metadata kept per passage: title, issuing organization, edition, publication date,
       jurisdiction, page, section; source type is always "user-supplied (not verified by the app)"
     · SESSION ONLY: documents live in memory, are never saved, synced, exported or backed up,
       and are cleared on reload or with "Clear all"
     · nothing is sent to an AI provider unless the learner picks one passage for one question
   Tutor links
     · every tutor answer gets links built from the app's own data (lesson sections, the lesson
       diagram, calculators, concept practice, similar questions), never from model output
   ============================================================ */
(function () {
const E = ARE.E, H = ARE.H, AI = ARE.AI, esc = H.esc;
const R6 = ARE.R6 = { docs: [] };
const PDFJS = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/";
const SRI = { main: "sha384-/1qUCSGwTur9vjf/z9lmu/eCUYbpOTgSjmpbMQZ1/CtX2v/WcAIKqRv+U1DUCG6e", worker: "sha384-SnzOobpRMLXZ52iJvZm/C0fYw0OQemTXzTjIsdsfMcrCtCEe9qgzxTd3RSklO5x2" };
R6.SRI = SRI;
const MAX_DOCS = 12, MAX_CHARS = 2_000_000, MAX_BYTES = 25 * 1024 * 1024, PASSAGE = 1200;
let generation = 0;
const clean = (s, n) => String(s || "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, n || 200);

/* ---------- splitting into passages with page and section ---------- */
const HEAD_RX = /^(#{1,6}\s+.+|(?:chapter|section|article|part|division|§)\s*[\dA-Z][\w.\-]*.*|\d{1,4}(?:\.\d{1,4}){1,4}\s+[A-Z].{2,80})$/i;
R6.split = (pages) => { // pages: [{ page: n|null, text }]
  const out = [];
  let section = "";
  pages.forEach(pg => {
    let buf = "", bufSec = section;
    const flush = () => { const t = buf.replace(/\s+/g, " ").trim(); if (t.length > 20) { let rest = t; while (rest.length > PASSAGE) { const space = rest.lastIndexOf(" ", PASSAGE); const cut = space > PASSAGE / 2 ? space : PASSAGE; out.push({ page: pg.page, section: bufSec, text: rest.slice(0, cut) }); rest = rest.slice(cut).trimStart(); } if (rest) out.push({ page: pg.page, section: bufSec, text: rest }); } buf = ""; bufSec = section; };
    String(pg.text || "").split(/\n/).forEach(line => {
      const l = line.trim(); if (!l) { buf += "\n"; return; }
      if (HEAD_RX.test(l) && l.length < 120) { if (buf.trim()) flush(); section = l.replace(/^#+\s*/, "").slice(0, 100); bufSec = section; }
      buf += l + "\n";
      if (buf.length > PASSAGE) flush();
    });
    flush();
  });
  return out;
};
/* text and Markdown: form feeds or "Page N" lines mark pages when present */
R6.textPages = (text) => {
  text = String(text || "");
  if (text.includes("\f")) return text.split("\f").map((t, i) => ({ page: i + 1, text: t }));
  const parts = text.split(/\n(?=\s*(?:page|p\.)\s*\d{1,4}\s*\n)/i);
  if (parts.length > 1) return parts.map(t => { const m = t.match(/^\s*(?:page|p\.)\s*(\d{1,4})/i); return { page: m ? +m[1] : null, text: t.replace(/^\s*(?:page|p\.)\s*\d{1,4}\s*/i, "") }; });
  return [{ page: null, text }];
};
let pdfReady = null;
R6.loadPdfJs = () => pdfReady = pdfReady || new Promise((res, rej) => {
  if (window.pdfjsLib) return res(window.pdfjsLib);
  // Integrity: both files are pinned to the pdfjs-dist 3.11.174 build. The script uses SRI; the worker is fetched with
  // an integrity check and started from a blob URL, so a modified CDN file is refused rather than run.
  const s = document.createElement("script"); s.src = PDFJS + "pdf.min.js"; s.crossOrigin = "anonymous"; s.integrity = SRI.main;
  s.onload = async () => { try {
      const w = await fetch(PDFJS + "pdf.worker.min.js", { integrity: SRI.worker, mode: "cors", credentials: "omit" });
      if (!w.ok) throw new Error("worker " + w.status);
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = URL.createObjectURL(new Blob([await w.arrayBuffer()], { type: "text/javascript" }));
      res(window.pdfjsLib); } catch (e) { pdfReady = null; rej(new Error("The PDF reader could not be loaded or failed its integrity check (it needs an internet connection the first time). Nothing was read.")); } };
  s.onerror = () => { pdfReady = null; rej(new Error("The PDF reader could not be loaded or failed its integrity check (it needs an internet connection the first time). Nothing was read.")); };
  document.head.appendChild(s);
});
R6.pdfPages = async (buf, epoch) => {
  const lib = await R6.loadPdfJs();
  const task = lib.getDocument({ data: buf, isEvalSupported: false });
  const pages = [];
  let chars = 0;
  try {
  const doc = await task.promise;
  for (let i = 1; i <= Math.min(doc.numPages, 1500); i++) {
    if (epoch !== undefined && epoch !== generation) throw Object.assign(new Error("Import cancelled."), { cancelled: true });
    const p = await doc.getPage(i), tc = await p.getTextContent();
    let lastY = null, txt = "";
    tc.items.forEach(it => { const y = it.transform ? it.transform[5] : null; if (lastY !== null && y !== null && Math.abs(y - lastY) > 2) txt += "\n"; txt += it.str; if (it.hasEOL) txt += "\n"; lastY = y; });
    chars += txt.length;
    if (chars > MAX_CHARS) throw new Error("PDF text exceeds the 2 million character import limit.");
    pages.push({ page: i, text: txt });
  }
  return { pages, total: doc.numPages };
  } finally { if (typeof task.destroy === "function") await task.destroy(); }
};
/* add a document; returns { ok, msg, doc }. One import at a time; cancel or clear stops it. */
R6.busy = null;
const pdfError = (e) => { const n = (e && e.name) || "";
  if (e && e.cancelled) return "Import cancelled.";
  if (n === "PasswordException") return "This PDF is password-protected. Remove the password in a PDF reader you are licensed to use, then load it again.";
  if (n === "InvalidPDFException" || n === "FormatError") return "This file is not a readable PDF (it may be damaged or not really a PDF).";
  return (e && e.message) || "That PDF could not be read."; };
const fingerprint = async (file) => { const digest = await crypto.subtle.digest("SHA-256", await file.arrayBuffer()); return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join(""); };
R6.cancel = () => { if (!R6.busy) return false; generation++; R6.busy = null; return true; };
R6.add = async (file, meta) => {
  if (R6.busy) return { ok: false, msg: "Another document is still being read. Wait for it to finish or cancel it." };
  if (!file) return { ok: false, msg: "Choose a file first." };
  if (!file.size) return { ok: false, msg: "This file is empty." };
  R6.busy = { name: file.name || "document", started: Date.now() };
  const mine = R6.busy;
  try { return await addOne(file, meta); }
  catch (e) { return { ok: false, msg: pdfError(e) }; }
  finally { if (R6.busy === mine) R6.busy = null; }
};
const addOne = async (file, meta) => {
  if (!meta || !meta.authorized) return { ok: false, msg: "Confirm that you are authorized to use this document for your own study." };
  if (R6.docs.length >= MAX_DOCS) return { ok: false, msg: `Up to ${MAX_DOCS} documents per session. Clear one first.` };
  const epoch = generation;
  if (file.size > MAX_BYTES) return { ok: false, msg: "File exceeds the 25 MiB session import limit." };
  const name = file.name || "document", ext = (name.match(/\.([a-z0-9]+)$/i) || [])[1] || "";
  let pages, note = "";
  if (ext && !/^(pdf|txt|md|markdown|text)$/i.test(ext)) return { ok: false, msg: "Supported files: PDF with a text layer, plain text (.txt) and Markdown (.md)." };
  if (/^pdf$/i.test(ext) || (!ext && file.type === "application/pdf")) {
    const r = await R6.pdfPages(await file.arrayBuffer(), epoch); pages = r.pages;
    if (r.total > 1500) note = `Only the first 1,500 of ${r.total} pages were read.`;
    if (!pages.some(p => p.text.trim())) return { ok: false, msg: "This PDF has no text layer (it may be scanned images). Use a PDF with selectable text, or paste the excerpt instead." };
  } else if (/^(txt|md|markdown|text)$/i.test(ext) || /^text\//.test(file.type)) {
    const t = await file.text(); if (t.length > MAX_CHARS) return { ok: false, msg: "This file is too large (over 2 million characters)." };
    pages = R6.textPages(t);
  } else return { ok: false, msg: "Supported files: PDF with a text layer, plain text (.txt) and Markdown (.md)." };
  const fp = await fingerprint(file);
  if (R6.docs.some(d => d.fp === fp)) return { ok: false, msg: "This document is already loaded." };
  if (epoch !== generation) return { ok: false, msg: "Import cancelled." };
  const doc = { id: "d" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), file: clean(name, 160),
    title: clean(meta.title, 200) || clean(name.replace(/\.[^.]+$/, ""), 200), org: clean(meta.org, 150), edition: clean(meta.edition, 100), date: clean(meta.date, 40), jurisdiction: clean(meta.jurisdiction, 100),
    kind: /^pdf$/i.test(ext) ? "PDF" : /^(md|markdown)$/i.test(ext) ? "Markdown" : "Text", type: "user-supplied", added: Date.now(), note, fp,
    missing: [meta.edition ? "" : "edition", meta.jurisdiction ? "" : "jurisdiction"].filter(Boolean) };
  doc.passages = R6.split(pages).map((p, i) => Object.assign(p, { i, doc: doc.id }));
  if (!doc.passages.length) return { ok: false, msg: "No readable text was found in this file." };
  if (epoch !== generation) return { ok: false, msg: "Import cancelled." };
  if (R6.docs.length >= MAX_DOCS) return { ok: false, msg: "Session document limit reached." };
  R6.docs.push(doc);
  return { ok: true, doc, msg: `${doc.title}: ${doc.passages.length} passages${note ? ". " + note : ""}${doc.missing.length ? ". No " + doc.missing.join(" or ") + " given: results will show it as unknown" : ""}` };
};
// Conservatively invalidate all prepared excerpts, including legacy entries without provenance.
// Document-specific invalidation: drop the removed document's excerpts (and any legacy excerpt without provenance),
// abort a tutor request that is using one of them, and remove responses built from them. Pasted excerpts and
// excerpts from other documents are kept. AI.refValid also rejects any excerpt whose document is gone, so a stale
// picker value or callback cannot send it.
const invalidatePrepared = (docId) => {
  const gone = AI.dropRefs ? AI.dropRefs(docId) : [];
  const T = ARE.TUTOR; if (T && T.busy && T.busyRef && (gone.includes(T.busyRef) || !AI.refValid(T.busyRef))) T.busy.abort();
  const pick = document.getElementById("tuRefPick"); if (pick) { const keep = pick.value; pick.innerHTML = AI.refPickHtml(keep); }
  document.querySelectorAll("#tuLog [data-private-doc]").forEach(el => { if (docId === "*" || el.dataset.privateDoc === docId) el.remove(); });
};
R6.remove = (id) => { R6.docs = R6.docs.filter(d => d.id !== id); invalidatePrepared(id); };
R6.clear = () => { generation++; R6.busy = null; R6.docs = []; R6.q = ""; invalidatePrepared("*"); };
/* ---------- search: term scoring with phrase and heading bonus ---------- */
const STOP = new Set("the and for with what how this that are was were from into shall must may can not any all each its per".split(" "));
R6.search = (q, n) => {
  const terms = [...new Set(String(q || "").toLowerCase().match(/[a-z0-9.§-]{2,}/g) || [])].filter(t => !STOP.has(t)); if (!terms.length) return [];
  const phrase = String(q).toLowerCase().trim();
  const hits = [];
  R6.docs.forEach(d => d.passages.forEach(p => { const t = p.text.toLowerCase(), s = (p.section || "").toLowerCase();
    let sc = 0; terms.forEach(w => { const c = t.split(w).length - 1; if (c) sc += 1 + Math.min(4, c) * 0.5; if (s.includes(w)) sc += 2; });
    if (terms.length > 1 && t.includes(phrase)) sc += 4;
    const all = terms.every(w => t.includes(w) || s.includes(w));
    if (sc > 0) hits.push({ d, p, sc: sc + (all ? 3 : 0) }); }));
  return hits.sort((a, b) => b.sc - a.sc).slice(0, n || 8);
};
R6.loc = (d, p) => [p.page ? "p. " + p.page : "", p.section ? "“" + p.section + "”" : ""].filter(Boolean).join(", ") || "location not marked in the file";
const snippet = (text, q) => { const terms = (String(q).toLowerCase().match(/[a-z0-9.§-]{3,}/g) || []); const low = text.toLowerCase(); let at = 0; for (const t of terms) { const k = low.indexOf(t); if (k >= 0) { at = Math.max(0, k - 160); break; } }
  const raw = text.slice(at, at + 520);
  const pattern = [...new Set(terms)].sort((a,b) => b.length-a.length).map(t => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  let s = "", cursor = 0;
  if (pattern) for (const m of raw.matchAll(new RegExp(pattern, "gi"))) {
    s += esc(raw.slice(cursor, m.index)) + "<mark>" + esc(m[0]) + "</mark>";
    cursor = m.index + m[0].length;
  }
  s += esc(raw.slice(cursor)); return (at ? "… " : "") + s + (at + 520 < text.length ? " …" : ""); };

/* ---------- Reference Library: "My sources" tab ---------- */
R6.view = () => {
  const q = R6.q || "", hits = q ? R6.search(q, 10) : [];
  return `<section class="panel stack r6"><h2>My authorized sources <small class="muted">this session only</small></h2>
<p class="muted" style="max-width:78ch;margin:0">Load documents you have the right to use (for example a code book, contract document or textbook you own or licence). They stay in this browser tab only: they are not saved, synced, backed up or exported, and they disappear when you reload. Nothing is sent to the AI tutor unless you choose one passage for one question. The app does not verify these documents; passages are labelled as user-supplied.</p>
<div class="r6-form" role="group" aria-label="Load a document">
<label>File (PDF with selectable text, .txt or .md)<input type="file" id="r6File" accept=".pdf,.txt,.md,.markdown,application/pdf,text/plain,text/markdown"></label>
<label>Title<input id="r6Title" maxlength="200" placeholder="Defaults to the file name"></label>
<label>Issuing organization<input id="r6Org" maxlength="150" placeholder="e.g. ICC, AIA, NCARB"></label>
<label>Edition<input id="r6Ed" maxlength="100" placeholder="e.g. 2021"></label>
<label>Publication date<input id="r6Date" maxlength="40"></label>
<label>Jurisdiction<input id="r6Jur" maxlength="100" placeholder="e.g. Model code (US), Ontario"></label>
<label class="r6-auth"><input type="checkbox" id="r6Auth"> I am authorized to use this document for my own study</label>
<div class="row"><button class="btn primary" data-act="r6add">Load document</button><button class="btn ghost" data-act="r6cancel" id="r6Cancel" ${R6.busy ? "" : "hidden"}>Cancel</button><span class="muted" id="r6Msg" role="status" aria-live="polite"></span></div>
<p class="muted" style="font-size:var(--t-xs);margin:0">Limits: 25 MiB per file, 2 million characters of text, 1,500 PDF pages, ${MAX_DOCS} documents, one import at a time. Scanned or image-only PDFs have no text to read and are refused (no OCR).</p></div>
${R6.docs.length ? `<div class="r6-docs"><table class="tbl"><thead><tr><th>Document</th><th>Edition</th><th>Jurisdiction</th><th>Passages</th><th></th></tr></thead><tbody>${R6.docs.map(d => `<tr><td><b>${esc(d.title)}</b><br><small class="muted">${esc(d.kind)} · ${esc(d.file)}${d.org ? " · " + esc(d.org) : ""}${d.note ? " · " + esc(d.note) : ""}</small></td><td>${esc(d.edition || "—")}</td><td>${esc(d.jurisdiction || "—")}</td><td class="mono">${d.passages.length}</td><td><button class="btn small ghost" data-act="r6rm" data-id="${d.id}">Remove</button></td></tr>`).join("")}</tbody></table></div>
<div class="row"><input type="search" id="r6q" value="${esc(q)}" placeholder="Search your sources" aria-label="Search your sources" style="flex:1;min-width:0"><button class="btn" data-act="r6find">Search</button><button class="btn ghost" data-act="r6clear">Clear all</button></div>
${q ? (hits.length ? `<ol class="r6-hits">${hits.map(h => `<li><div><b>${esc(h.d.title)}</b>${h.d.edition ? " · " + esc(h.d.edition) : ""}${h.d.jurisdiction ? " · " + esc(h.d.jurisdiction) : ""} · <span class="mono">${esc(R6.loc(h.d, h.p))}</span> <span class="chip">user-supplied</span></div><p>${snippet(h.p.text, q)}</p><button class="btn small" data-act="r6ask" data-d="${h.d.id}" data-i="${h.p.i}">Ask the tutor about this passage</button></li>`).join("")}</ol>` : `<p class="muted">No passages match “${esc(q)}”.</p>`) : ""}` : ""}</section>`;
};
const msg = (t) => { const m = document.getElementById("r6Msg"); if (m) m.textContent = t; };
Object.assign(ARE.ACTS, {
  r6add: async () => {
    const f = document.getElementById("r6File"), file = f && f.files && f.files[0]; if (!file) return msg("Choose a file first.");
    const v = (id) => (document.getElementById(id) || {}).value || "";
    msg("Reading…"); const cb = document.getElementById("r6Cancel"); if (cb) cb.hidden = false;
    try { const r = await R6.add(file, { title: v("r6Title"), org: v("r6Org"), edition: v("r6Ed"), date: v("r6Date"), jurisdiction: v("r6Jur"), authorized: document.getElementById("r6Auth").checked });
      if (!r.ok) return msg(r.msg); H.toast(r.msg); H.rerender(); }
    catch (e) { msg((e && e.message) || "That file could not be read."); }
    finally { const cb = document.getElementById("r6Cancel"); if (cb) cb.hidden = true; }
  },
  r6cancel: () => { if (R6.cancel()) msg("Import cancelled."); const cb = document.getElementById("r6Cancel"); if (cb) cb.hidden = true; },
  r6rm: (t) => { R6.remove(t.dataset.id); H.rerender(); },
  r6clear: () => { R6.clear(); if (AI.privateRefs) AI.privateRefs.length = 0; H.rerender(); H.toast("Your sources were cleared from this session."); },
  r6find: () => { R6.q = (document.getElementById("r6q") || {}).value || ""; H.rerender(); },
  r6ask: (t) => {
    if (ARE.TUTOR && ARE.TUTOR.blocked()) return H.toast("The tutor is not available during an exam.");
    const d = R6.docs.find(x => x.id === t.dataset.d), p = d && d.passages[+t.dataset.i]; if (!p) return;
    const ok = AI.addPrivateRef({ title: d.title, edition: d.edition, jurisdiction: d.jurisdiction, location: R6.loc(d, p), authorized: true, origin: { doc: d.id, fp: d.fp, passage: p.i } }, p.text);
    if (!ok) return H.toast("Up to 20 passages per session can be prepared for the tutor. Clear some first.");
    const prepared = ok;
    ARE.TUTOR.toggle(true);
    setTimeout(() => { if (!AI.refValid(prepared)) return; const pick = document.getElementById("tuRefPick"); if (pick) { pick.innerHTML = AI.refPickHtml(prepared.rid); pick.value = prepared.rid; }
      const inp = document.getElementById("tuIn"); if (inp) inp.focus(); H.toast("Passage selected for your next tutor question only."); }, 50);
  }
});
document.addEventListener("keydown", (e) => { if (e.target && e.target.id === "r6q" && e.key === "Enter") { e.preventDefault(); ARE.ACTS.r6find(); } });

/* ---------- deterministic tutor links ---------- */
R6.links = (ctx) => {
  if (!ctx) return [];
  const out = [], q = ctx.q ? E.QMAP[ctx.q] : null, lid = (q && q.lesson) || ctx.lesson, l = lid ? E.LMAP[lid] : null;
  if (l) {
    if (q && q.sec && document) out.push({ t: "Lesson section", a: "gosec", d: { lesson: l.id, sec: q.sec } });
    else out.push({ t: "Lesson: " + l.title, href: "#lesson-" + l.id });
    if (l.diagram) out.push({ t: "Diagram", a: "gosec", d: { lesson: l.id, sec: "s-fig" } });
    else if (/<svg/i.test(l.body || "")) out.push({ t: "Diagram", a: "r6go", d: { lesson: l.id, sel: "#main .lbody svg, #main svg[role=img]" } });
    const ix = [...new Set(String(l.body || "").match(/data-key="([^"]+)"/g) || [])].map(x => x.slice(10, -1)).filter(k => ARE.IXDATA && ARE.IXDATA[k]);
    if (ix.length) out.push({ t: ix.length > 1 ? "Interactive tools" : "Interactive tool", a: "r6go", d: { lesson: l.id, sel: `.ix[data-key="${ix[0]}"]` } });
    if ((l.formulas || []).length) out.push({ t: "Formulas", a: "gosec", d: { lesson: l.id, sec: "s-formulas" } });
  }
  const cn = q && ARE.P4 ? ARE.P4.conceptsOf(q)[0] : null;
  const objCn = !cn && ctx.obj && ARE.CONCEPTS ? Object.values(ARE.CONCEPTS).find(c => c.objs.includes(ctx.obj) && ARE.P4.conceptQs(c.id).length) : null;
  const c = cn ? ARE.CONCEPTS[cn] : objCn;
  if (c && ARE.P4.conceptQs(c.id).length) out.push({ t: "Practise: " + c.name, a: "conceptset", d: { c: c.id } });
  if (q && !q.case) out.push({ t: "Similar question", a: "similar", d: { id: q.id } });
  return out.slice(0, 6);
};
R6.linkRow = (ctx) => { const L = R6.links(ctx); if (!L.length) return "";
  return `<div class="tu-links" aria-label="Related in the app">${L.map(x => x.href ? `<a class="chip" href="${x.href}">${esc(x.t)}</a>` : `<button class="chip" data-act="${x.a}" ${Object.entries(x.d).map(([k, v]) => `data-${k}="${esc(v)}"`).join(" ")}>${esc(x.t)}</button>`).join("")}</div>`; };
ARE.ACTS.r6go = (t) => { const id = t.dataset.lesson, sel = t.dataset.sel;
  const go = () => { let el = null; try { el = document.querySelector(sel); } catch (e) {} if (el && el.tagName.toLowerCase() === "svg") el = el.closest("figure, .figure, .lfig, div") || el; if (el) { const d = el.closest("details"); if (d) d.open = true; el.scrollIntoView({ behavior: "smooth", block: "start" }); el.classList.add("sec-flash"); setTimeout(() => el.classList.remove("sec-flash"), 1800); } };
  if (location.hash !== "#lesson-" + id) { location.hash = "#lesson-" + id; setTimeout(go, 400); } else go(); };
})();
