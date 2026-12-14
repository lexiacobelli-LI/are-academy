/* ============================================================
   DATA10 (Phase 10): versioned backups, validation before restore, safe restore with rollback.
   Storage map (audited 2026-12-09):
     localStorage "are-academy-v1"   full study state (fast mirror for first paint)
     IndexedDB (store.js)            primary copy of the state, the exam/practice session, daily and
                                     pre-import snapshots (last 10)
     localStorage "are-academy-session"  active session mirror
     account sync (db capability)    optional private copy when signed in inside Claude
     localStorage "are-ai-cfg" etc.  AI provider settings WITHOUT keys; tutor dock and rail layout
     memory only                     API keys, authorized source documents, prepared private passages
   Backup format 2 = { app, format: 2, exported, counts, excludes, state }. Format 1 (no "format")
   is still accepted. Restoring replaces the state only after validation, keeps a snapshot first,
   and rolls back if anything fails.
   ============================================================ */
(function () {
const E = ARE.E, H = ARE.H, esc = H.esc;
const D = ARE.D10 = {};
D.FORMAT = 2;
D.MAX_BYTES = 50 * 1024 * 1024;
D.EXCLUDES = ["AI provider keys (never saved)", "Documents loaded in Reference Library → My sources (session only)", "Private passages prepared for the tutor (session only)"];
const isObj = (x) => x && typeof x === "object" && !Array.isArray(x);
D.counts = (S) => ({ answers: (S.attempts || []).length, lessons: Object.keys(S.lessons || {}).length, notes: Object.keys(S.notes || {}).length + Object.keys(S.lnotes || {}).length, bookmarks: (S.bookmarks || []).length, flashcards: (S.cards || []).length, exams: (S.results || []).length, conceptReviews: Object.keys(S.cret || {}).length });
D.build = () => ({ app: "are-academy", format: D.FORMAT, exported: new Date().toISOString(), counts: D.counts(E.S), excludes: D.EXCLUDES, state: E.S });
/* validate and clean a parsed backup without touching the current state */
D.validate = (j) => {
  const errors = [], warnings = [];
  if (!isObj(j)) return { ok: false, errors: ["The file does not contain an ARE Academy backup."], warnings };
  const fmt = j.format || 1, st = isObj(j.state) ? j.state : j;
  if (fmt > D.FORMAT) return { ok: false, errors: [`This backup was made by a newer version of ARE Academy (format ${fmt}). Update the app first.`], warnings };
  if (j.app && j.app !== "are-academy") errors.push("This is not an ARE Academy backup.");
  if (!Array.isArray(st.attempts)) errors.push("The backup has no answer history, so it is not a usable ARE Academy backup.");
  if (errors.length) return { ok: false, errors, warnings };
  const S = JSON.parse(JSON.stringify(st));
  // answers: keep well-formed records, drop exact duplicates
  const seen = new Set(); let bad = 0, dup = 0;
  S.attempts = S.attempts.filter(a => { if (!isObj(a) || typeof a.q !== "string" || typeof a.ok !== "boolean" || !Number.isFinite(a.t)) { bad++; return false; } const k = a.q + "|" + a.t + "|" + a.m; if (seen.has(k)) { dup++; return false; } seen.add(k); return true; });
  if (bad) warnings.push(`${bad} damaged answer record${bad === 1 ? "" : "s"} will be skipped.`);
  if (dup) warnings.push(`${dup} duplicate answer record${dup === 1 ? "" : "s"} will be skipped.`);
  if (Array.isArray(S.cards)) { const n = S.cards.length; const fronts = new Set(); S.cards = S.cards.filter(c => isObj(c) && typeof c.front === "string" && typeof c.back === "string" && !fronts.has((c.obj || "") + "|" + c.front.toLowerCase()) && fronts.add((c.obj || "") + "|" + c.front.toLowerCase())); if (S.cards.length < n) warnings.push(`${n - S.cards.length} damaged or duplicate flashcard${n - S.cards.length === 1 ? "" : "s"} will be skipped.`); }
  if (Array.isArray(S.results)) { const n = S.results.length; S.results = S.results.filter(r => isObj(r) && Number.isFinite(r.t)); if (S.results.length < n) warnings.push(`${n - S.results.length} damaged exam result${n - S.results.length === 1 ? "" : "s"} will be skipped.`); }
  ["lessons", "notes", "lnotes", "srs", "flags", "cret", "fc"].forEach(k => { if (S[k] !== undefined && !isObj(S[k])) { warnings.push(`The ${k} section was damaged and will be replaced with an empty one.`); delete S[k]; } });
  if (S.bookmarks !== undefined && !Array.isArray(S.bookmarks)) { warnings.push("The bookmarks section was damaged and will be replaced with an empty one."); delete S.bookmarks; }
  const unknown = new Set(S.attempts.map(a => a.q).filter(q => !E.QMAP[q] && !String(q).startsWith("ai-") && !String(q).startsWith("g-"))).size;
  if (unknown) warnings.push(`${unknown} question${unknown === 1 ? " is" : "s are"} no longer in the bank; their answers are kept but cannot be shown.`);
  const clean = E.sanitize(S);
  return { ok: true, errors, warnings, state: clean, format: fmt, counts: D.counts(clean), exported: j.exported || null };
};
/* restore: snapshot first, replace, verify, roll back on any failure */
D.restore = async (state) => {
  const prev = JSON.stringify(E.S);
  try { if (ARE.Store) await ARE.Store.addSnapshot(prev, "Before restore " + new Date().toLocaleString()); } catch (e) {}
  try {
    E.S = E.sanitize(JSON.parse(JSON.stringify(state))); E.S.updatedAt = Date.now(); E.rebuild();
    if (D.counts(E.S).answers !== (state.attempts || []).length) throw new Error("Answer count changed during restore.");
    E.save(true); if (E.flush) E.flush();
    return { ok: true };
  } catch (e) {
    E.S = E.sanitize(JSON.parse(prev)); E.rebuild(); E.save(true);
    return { ok: false, msg: "The restore failed, so your previous data was put back. (" + ((e && e.message) || "unknown error") + ")" };
  }
};
D.preview = (j, area) => {
  const v = D.validate(j);
  if (!v.ok) { area.innerHTML = `<div class="panel stack" style="border-color:var(--bad)" role="alert"><p><b>This backup can't be restored.</b></p><ul>${v.errors.map(e => `<li>${esc(e)}</li>`).join("")}</ul><p class="muted">Your current progress was not changed.</p></div>`; return null; }
  const c = v.counts, cur = D.counts(E.S);
  area.innerHTML = `<div class="panel stack" style="border-color:var(--warn)"><p><b>Replace your current progress with this backup?</b>${v.exported ? ` Made ${esc(new Date(v.exported).toLocaleString())}.` : ""}</p>
<table class="tbl"><thead><tr><th></th><th>Backup</th><th>On this device now</th></tr></thead><tbody>${[["Answers", "answers"], ["Lessons", "lessons"], ["Notes", "notes"], ["Bookmarks", "bookmarks"], ["Flashcards", "flashcards"], ["Practice exams", "exams"]].map(([t, k]) => `<tr><th scope="row">${t}</th><td class="mono">${c[k]}</td><td class="mono">${cur[k]}</td></tr>`).join("")}</tbody></table>
${v.warnings.length ? `<ul class="muted">${v.warnings.map(w => `<li>${esc(w)}</li>`).join("")}</ul>` : ""}
<p class="muted" style="font-size:var(--t-sm)">A snapshot of your current data is saved first (Backup & data → Automatic snapshots). If anything goes wrong during the restore, your current data is put back automatically.</p>
<div class="row"><button class="btn primary" data-act="doimport">Restore this backup</button><button class="btn ghost" data-act="cancelimport">Cancel</button></div></div>`;
  return v.state;
};
})();
