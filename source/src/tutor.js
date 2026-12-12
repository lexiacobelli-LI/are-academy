/* ============================================================
   TUTOR UI: floating button (phone), docked split panel (iPad/desktop)
   ============================================================ */
(function () {
const E = ARE.E, AI = ARE.AI, L = ARE.L;
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const T = ARE.TUTOR = { open: false, docked: false, busy: null };
let panel, fab, logEl, ctx = null, key = "general", draft = null;

function el(h) { const d = document.createElement("div"); d.innerHTML = h.trim(); return d.firstChild; }
T.mount = () => {
  if (panel) return;
  fab = el(`<button class="fab" id="tutorFab" aria-label="Open AI tutor" aria-expanded="false"><span aria-hidden="true">✦</span><span class="fab-t">Tutor</span></button>`);
  panel = el(`<aside class="tutor" id="tutor" hidden aria-label="AI tutor">
<div class="tu-head"><div style="min-width:0;flex:1"><b>AI tutor</b><span class="tu-ctx" id="tuCtx"></span></div>
<button class="tu-btn hide-sm" data-tu="dock" title="Dock beside the page" aria-label="Dock beside the page">⇥</button><button class="tu-btn" data-tu="close" aria-label="Close tutor">✕</button></div>
<div class="tu-prov" id="tuProv"></div>
<div class="tu-modes" id="tuModes" role="toolbar" aria-label="Explanation modes"></div>
<div class="tu-log" id="tuLog" aria-live="polite"></div>
<div class="tu-tools" id="tuTools"></div><details class="panel" style="margin:8px"><summary>Private reference excerpts</summary><p class="muted">Session only. Paste material you are authorized to use. Select an excerpt to send it to your AI provider with your next question. The response is temporary and disappears when the conversation refreshes. When an excerpt is selected, neither your question nor the response is saved to tutor history, and previous chat turns are not sent. Your provider still receives the request.</p><input id="tuRefTitle" placeholder="Source title" aria-label="Source title"><input id="tuRefEdition" placeholder="Edition" aria-label="Edition"><input id="tuRefJurisdiction" placeholder="Jurisdiction" aria-label="Jurisdiction"><input id="tuRefLocation" placeholder="Page or section" aria-label="Page or section"><textarea id="tuRefBody" maxlength="12000" placeholder="Authorized excerpt" aria-label="Authorized excerpt"></textarea><label><input type="checkbox" id="tuRefAuth"> I am authorized to use and send this excerpt.</label><button class="btn small" data-tu="addref">Add excerpt</button><select id="tuRefPick" aria-label="Excerpt to send"><option value="">No excerpt</option></select><button class="btn small" data-tu="clearrefs">Clear excerpts</button></details><div id="tuDraft" hidden></div>
<form class="tu-form" id="tuForm"><textarea id="tuIn" rows="2" placeholder="Ask about this page…" aria-label="Ask the tutor"></textarea><div class="tu-send"><button class="btn primary small" type="submit" id="tuSend">Send</button><button class="btn small" type="button" data-tu="stop" id="tuStop" hidden>Stop</button></div></form>
</aside>`);
  document.body.appendChild(panel); document.body.appendChild(fab);
  logEl = panel.querySelector("#tuLog");
  fab.addEventListener("click", () => T.toggle(true));
  panel.addEventListener("click", onClick);
  panel.querySelector("#tuForm").addEventListener("submit", (e) => { e.preventDefault(); const v = panel.querySelector("#tuIn").value.trim(); if (v) { panel.querySelector("#tuIn").value = ""; ask(v, null); } });
  panel.querySelector("#tuIn").addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); panel.querySelector("#tuForm").requestSubmit(); } });
  try { const d = localStorage.getItem("are-tutor-dock"); T.docked = d === null ? true : d === "1"; } catch (e) { T.docked = true; }
  AI.onChange = () => T.refresh();
};
T.toggle = (open) => {
  T.open = open === undefined ? !T.open : open;
  if (T.open && T.blocked()) T.open = false;
  panel.hidden = !T.open; fab.setAttribute("aria-expanded", T.open);
  document.body.classList.toggle("tutor-open", T.open);
  const docked = T.open && T.docked && window.innerWidth >= 1000;
  document.body.classList.toggle("tutor-docked", docked);
  // make room for split view: collapse the sidebar to icons while the tutor is docked on smaller screens
  const shellEl = document.getElementById("appShell");
  if (shellEl) { if (docked && window.innerWidth < 1440) { if (T._prevMini === undefined) T._prevMini = shellEl.classList.contains("mini"); shellEl.classList.add("mini"); } else if (T._prevMini !== undefined) { shellEl.classList.toggle("mini", T._prevMini); T._prevMini = undefined; } }
  if (T.open) { T.refresh(); setTimeout(() => { const i = panel.querySelector("#tuIn"); if (i && window.innerWidth >= 700) i.focus(); }, 50); }
};
T.blocked = () => { const s = ARE.H && ARE.H.session && ARE.H.session(); return s && s.mode === "exam" && !s.done; };
T.refresh = () => {
  if (!panel) return;
  fab.hidden = T.blocked();
  if (T.blocked() && T.busy) T.busy.abort();
  if (T.blocked() && T.open) T.toggle(false);
  if (!T.open) return;
  ctx = AI.context(); key = AI.ctxKey(ctx);
  if (draft && draft.key !== key) { draft = null; panel.querySelector("#tuDraft").hidden = true; }
  panel.querySelector("#tuCtx").textContent = ctx.label;
  const p = AI.active();
  panel.querySelector("#tuProv").innerHTML = p ? `<span class="dot ok"></span>${esc(AI.label(p))}` : `<span class="dot"></span>No AI connected · <a href="#settings" data-tu="settings">Connect a free provider</a>`;
  const isQ = !!ctx.q;
  const modes = isQ ? ["hint", "guide", "full", "why", "simple", "steps", "compare", "more", "canada", "visual"] : ["simple", "practice", "exam", "steps", "compare", "more", "canada", "whyrec", "visual", "test", "challenge"];
  panel.querySelector("#tuModes").innerHTML = modes.map(m => `<button class="chip" data-tu="mode" data-m="${m}">${esc(AI.MODES[m].t)}</button>`).join("");
  panel.querySelector("#tuTools").innerHTML = (ctx.obj || ctx.lesson) ? `<button class="chip" data-tu="genq">Make practice questions</button><button class="chip" data-tu="draftcards">Draft flashcards</button><button class="chip" data-tu="confused">I don't get this</button>` : "";
  renderLog();
};
function renderLog() {
  const log = AI.log(key);
  if (!AI.active()) {
    logEl.innerHTML = `<div class="tu-empty"><b>Connect the tutor</b><p>The tutor uses a real AI model; nothing here is pre-written. ${AI.sampleState === "checking" ? "Checking for Claude…" : ""}</p>
<ul><li><b>Inside Claude</b> (this page opened in claude.ai or the Claude app): uses your own Claude plan; you're asked once to allow it.</li><li><b>Installed app</b>: free Gemini API key, or Ollama on your computer. Set up in <a href="#settings" data-tu="settings">Settings</a>.</li></ul>
<p class="muted">Everything else in ARE Academy works without AI.</p></div>`;
    return;
  }
  if (!log.length) { logEl.innerHTML = `<div class="tu-empty"><p>I can see <b>${esc(ctx.label)}</b>${ctx.obj ? " and your history on " + esc(ARE.DIV[ARE.OBJ[ctx.obj].div].code + " " + ARE.OBJ[ctx.obj].code) : ""}. Pick a mode above or ask anything.</p>${ctx.q ? `<p class="muted">On a question I start with hints. Ask for the full explanation when you're ready.</p>` : ""}</div>`; return; }
  logEl.innerHTML = log.map((m, i) => m.role === "user" ? `<div class="tu-msg me">${esc(m.show || m.content)}</div>` : `<div class="tu-msg ai"><div class="tu-md">${AI.md(m.content)}</div>${Array.isArray(m.sources) && m.sources.length ? `<div class="muted">Course material supplied (not verified citations): ${m.sources.map((s,i) => [s,i]).filter(([s]) => E.LMAP[s.id]).map(([s,i]) => `<a href="#lesson-${encodeURIComponent(s.id)}">[L${i+1}] ${esc(s.title)}</a>`).join(" · ")}</div>` : ""}${!m.err && ARE.R6 ? ARE.R6.linkRow(ctx) : ""}${m.err ? "" : `<div class="tu-acts"><button data-tu="savenote" data-i="${i}">Save to my learning notes</button><button data-tu="copy" data-i="${i}">Copy</button></div>`}</div>`).join("");
  logEl.scrollTop = logEl.scrollHeight;
}
async function ask(text, mode) {
  if (T.busy || T.blocked()) return;
  if (!AI.active()) { renderLog(); return; }
  ctx = AI.context(); key = AI.ctxKey(ctx);
  // help on a question that hasn't been answered yet makes the answer an assisted one
  { const S = ARE.H && ARE.H.session && ARE.H.session(); if (ctx.q && S && !S.done && S.mode !== "exam" && S.qids && S.qids.includes(ctx.q) && !(S.checked || {})[ctx.q]) { S.assist = S.assist || {}; S.assist[ctx.q] = S.assist[ctx.q] || "tutor"; ARE.E.saveSession(S); } }
  const requestKey = key, requestCtx = ctx;
  const show = mode ? "▸ " + AI.MODES[mode].t : text;
  const content = mode ? AI.MODES[mode].p : text;
  const pick = panel.querySelector("#tuRefPick");
  const privateRef = pick.value === "" ? null : AI.refById(pick.value); const picked = pick.value !== ""; pick.value = "";
  if (picked && !AI.refValid(privateRef)) { pick.innerHTML = AI.refPickHtml(); ARE.H.toast("That excerpt is no longer available: its document was removed. Nothing was sent."); return; }
  if (!privateRef) AI.pushLog(key, { role: "user", content, show, t: Date.now() });
  if (mode && ctx.obj) AI.noteMode(ctx.obj, AI.MODES[mode].t);
  renderLog();
  const bubble = el(`<div class="tu-msg ai"><div class="tu-md"><span class="muted">Thinking…</span></div></div>`); logEl.appendChild(bubble); logEl.scrollTop = logEl.scrollHeight;
  const ctl = new AbortController(); T.busy = ctl;
  panel.querySelector("#tuStop").hidden = false; panel.querySelector("#tuSend").disabled = true;
  const turns = privateRef ? [{ role: "user", content }] : AI.log(key).slice(-10).map(m => ({ role: m.role, content: m.content }));
  while (turns.length && turns[0].role !== "user") turns.shift();
  const sources = AI.retrieve(content, requestCtx);
  if (privateRef && !AI.refValid(privateRef)) { bubble.remove(); T.busy = null; panel.querySelector("#tuStop").hidden = true; panel.querySelector("#tuSend").disabled = false; return; }
  const privateContext = privateRef ? AI.excerptBlock(privateRef) : "";
  T.busyRef = privateRef;
  const rules = AI.RULES + "\n\n" + requestCtx.parts.join("\n\n") + "\n\nRETRIEVED COURSE EXCERPTS (not primary-source verification):\n" + AI.sourceContext(sources) + privateContext;
  try {
    const r = await AI.call(rules, turns, { signal: ctl.signal, onText: (t) => { bubble.firstChild.innerHTML = AI.md(t); logEl.scrollTop = logEl.scrollHeight; } });
    if (ctl.signal.aborted || T.blocked()) return;
    if (privateRef && !AI.refValid(privateRef)) { bubble.remove(); return; }
    if (privateRef) { bubble.firstChild.innerHTML = AI.md(AI.checkSources(r.text, sources)); bubble.dataset.private = "true"; if (privateRef.origin.doc) bubble.dataset.privateDoc = privateRef.origin.doc; } else AI.pushLog(requestKey, { role: "assistant", content: AI.checkSources(r.text, sources), t: Date.now(), p: r.provider, sources: sources.map(s => ({id:s.id,title:s.title})) });
  } catch (e) {
    const partial = e && e.text ? e.text + "\n\n" : "";
    if (privateRef) { bubble.firstChild.textContent = AI.errText(e); } else if (!ctl.signal.aborted && !T.blocked()) AI.pushLog(requestKey, { role: "assistant", content: partial + "_" + AI.errText(e) + "_", err: true, t: Date.now() });
  } finally {
    T.busy = null; T.busyRef = null; panel.querySelector("#tuStop").hidden = true; panel.querySelector("#tuSend").disabled = false; if (!privateRef || ctl.signal.aborted || T.blocked() || key !== requestKey) renderLog();
  }
}
T.ask = (text, mode) => { if (T.blocked()) return; T.toggle(true); ask(text, mode); };
async function onClick(e) {
  const b = e.target.closest("[data-tu]"); if (!b) return;
  const a = b.dataset.tu;
  if (T.blocked() && a !== "close" && a !== "stop") return;
  if (a === "close") T.toggle(false);
  else if (a === "dock") { T.docked = !T.docked; try { localStorage.setItem("are-tutor-dock", T.docked ? "1" : "0"); } catch (x) {} T.toggle(true); }
  else if (a === "stop") { T.busy && T.busy.abort(); }
  else if (a === "settings") { if (window.innerWidth < 1000 || !T.docked) T.toggle(false); }
  else if (a === "mode") ask(null, b.dataset.m);
  else if (a === "copy") { const m = AI.log(key)[+b.dataset.i]; try { await navigator.clipboard.writeText(m.content); b.textContent = "Copied"; } catch (x) {} }
  else if (a === "savenote") {
    const m = AI.log(key)[+b.dataset.i]; const obj = ctx.obj; if (!obj) { ARE.H.toast("Open a lesson or question first so the note has a topic."); return; }
    const n = L.addTrigger(obj, "confused", { via: "tutor" }); n.ai.push({ t: Date.now(), text: m.content, provider: m.p }); if (n.ai.length > 6) n.ai = n.ai.slice(-6);
    E.save(); b.textContent = "Saved to Learning Notes"; b.disabled = true;
  }
  else if (a === "confused") {
    if (!ctx.obj) return; L.addTrigger(ctx.obj, "confused", { via: "tutor" }); E.save();
    ARE.H.toast("Added to My Learning Notes"); ask(null, "simple");
  }
  else if (a === "addref" || a === "clearrefs") {
    const get=id=>panel.querySelector("#tuRef"+id);
    if(a==="clearrefs") { AI.privateRefs.length=0; document.querySelectorAll("#tuLog [data-private]").forEach(n=>n.remove()); ["Title","Edition","Jurisdiction","Location","Body"].forEach(id=>get(id).value=""); get("Auth").checked=false; if(T.busy) T.busy.abort(); renderLog(); }
    else {
      if(!AI.addPrivateRef({title:get("Title").value,edition:get("Edition").value,jurisdiction:get("Jurisdiction").value,location:get("Location").value,authorized:get("Auth").checked},get("Body").value)){ARE.H.toast("Enter title, page or section, authorized excerpt (max 12,000 characters; 20 excerpts per session).");return;}
      ["Title","Edition","Jurisdiction","Location","Body"].forEach(id=>get(id).value="");get("Auth").checked=false;
    }
    get("Pick").innerHTML=AI.refPickHtml();
  }
  else if (a === "draftcards") {
    if (!AI.active() || T.busy || !ctx.obj) return;
    const origin=ctx, originKey=key, ctl=new AbortController(); T.busy=ctl;
    b.disabled=true; b.textContent="Drafting…";
    try {
      const cards=await AI.flashcardDrafts(origin,ctl.signal);
      if(ctl.signal.aborted || T.blocked() || key!==originKey) return;
      draft={key:originKey,obj:origin.obj,cards};
      const d=panel.querySelector("#tuDraft"); d.hidden=false;
      d.innerHTML='<p class="muted">AI drafts — check them against the lesson, edit if needed, then save the ones you want.</p>'+cards.map((c,i)=>'<div class="tu-card"><label><input type="checkbox" data-card="'+i+'" checked> Keep card '+(i+1)+'</label><label>Front<input data-cf="'+i+'" maxlength="300" value="'+esc(c.front)+'"></label><label>Back<textarea data-cb="'+i+'" rows="3" maxlength="1200">'+esc(c.back)+'</textarea></label></div>').join("")+(cards.length?'<button class="btn small" data-tu="savecards">Save selected</button> ':'No usable drafts. ')+'<button class="btn small" data-tu="discardcards">Discard</button>';
    } catch(e){ if(!ctl.signal.aborted) ARE.H.toast(AI.errText(e)); }
    finally {T.busy=null;b.disabled=false;b.textContent="Draft flashcards";}
  }
  else if (a === "savecards" || a === "discardcards") {
    const d=panel.querySelector("#tuDraft");
    if(a==="savecards" && draft && draft.key===key){
      const selected=Array.from(d.querySelectorAll("[data-card]:checked")).map(x=>{const i=+x.dataset.card,f=d.querySelector('[data-cf="'+i+'"]'),bk=d.querySelector('[data-cb="'+i+'"]');return {front:f?f.value:draft.cards[i].front,back:bk?bk.value:draft.cards[i].back};});
      ARE.H.toast(AI.saveDraftCards(draft.obj,selected)+" flashcards added");
    }
    draft=null;d.hidden=true;d.textContent="";
  }
  else if (a === "genq") {
    if (!AI.active()) return renderLog();
    const generationCtx = ctx;
    b.disabled = true; b.textContent = "Writing questions…";
    try { const ids = await AI.generateQuestions(generationCtx, 4); if (T.blocked()) return; ARE.H.toast(ids.length + " new practice questions added"); if (window.innerWidth < 1000) T.toggle(false); ARE.H.startSession({ qids: ids, mode: "practice", title: "AI practice · " + generationCtx.label }); }
    catch (x) { ARE.H.toast(AI.errText(x)); }
    finally { b.disabled = false; b.textContent = "Make practice questions"; }
  }
}
window.addEventListener("hashchange", () => setTimeout(T.refresh, 0));
// the tutor opens from the top bar (phones) or the sidebar (larger screens), so no floating button covers content
document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-tutor-open]"); if (!b) return; e.preventDefault(); if (T.blocked()) return; T.toggle(!T.open); });
window.addEventListener("resize", () => { if (T.open) document.body.classList.toggle("tutor-docked", T.docked && window.innerWidth >= 1000); });
})();
