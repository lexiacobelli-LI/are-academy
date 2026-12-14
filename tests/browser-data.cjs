// Phase 10 data integrity: historical saves, migration idempotence, large datasets, backup format,
// validation of damaged backups, safe restore with rollback, exclusions. Each fixture runs in a fresh
// browser context, so no real user data is touched.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path'), fs = require('node:fs'), os = require('node:os');
const BASE = 'http://127.0.0.1:8765/';
const ready = (page) => page.waitForFunction(() => window.ARE && ARE.E && ARE.E.questions && ARE.E.questions.length > 100 && ARE.D10 && document.getElementById('main'), null, { timeout: 30000 });
async function withState(browser, state, fn) {
  const ctx = await browser.newContext(); const page = await ctx.newPage(); const errors = []; page.on('pageerror', e => errors.push(e.message));
  if (state) await page.addInitScript(s => { if (!sessionStorage.getItem('__seeded')) { localStorage.setItem('are-academy-v1', s); sessionStorage.setItem('__seeded', '1'); } }, JSON.stringify(state));
  const t0 = Date.now(); await page.goto(BASE + '#dashboard'); await ready(page); const loadMs = Date.now() - t0;
  try { await fn(page, loadMs); } finally { assert.deepEqual(errors, [], 'uncaught browser errors'); await ctx.close(); }
}
(async () => {
  const browser = await chromium.launch({ headless: true });
  const report = [];
  try {
    // ids and option permutations from the real bank
    let bank;
    await withState(browser, null, async (page) => {
      bank = await page.evaluate(() => { const qs = ARE.E.questions.filter(q => q.type === 'mc' && ARE.OPTPERM[q.id] && !q.case).slice(0, 400); return { ids: qs.map(q => q.id), perm: Object.fromEntries(qs.map(q => [q.id, ARE.OPTPERM[q.id]])), lessons: ARE.E.lessons.slice(0, 12).map(l => l.id) }; });
      // new user
      const s = await page.evaluate(() => ARE.D10.counts(ARE.E.S)); assert.equal(s.answers, 0, 'new user starts empty');
      assert.ok((await page.locator('#main').innerText()).length > 100, 'dashboard renders for a new user');
    });
    // ---------- format-1 save from an older version (no v marks, old option order, single exam date) ----------
    const day = 864e5, now = Date.now();
    const old = { v: 1, updatedAt: now - day, created: now - 200 * day, lessons: { [bank.lessons[0]]: { viewed: now - 9 * day, done: true } }, attempts: bank.ids.slice(0, 60).map((q, i) => ({ q, ok: i % 3 !== 0, d: 2, t: now - (i + 2) * day, m: 'practice', ch: i % 4, c: 1 + (i % 3) })),
      srs: {}, flags: { [bank.ids[0]]: true }, bookmarks: [{ k: 'lesson', id: bank.lessons[1], t: now - day }], notes: { general: 'my exam notes' }, lnotes: {}, results: [{ t: now - 10 * day, n: 10, correct: 7, mode: 'exam', div: 'pcm', title: 'Old exam', dur: 1200000 }],
      planner: { examDate: new Date(now + 40 * day).toISOString().slice(0, 10), divs: ['pcm'], hours: 8, goals: [], sessions: [] }, cards: [{ id: 'c1', obj: 'pcm-2.1', front: 'NOR?', back: 'Net operating revenue', t: now - day }] };
    await withState(browser, old, async (page) => {
      const r = await page.evaluate((perm) => { const S = ARE.E.S; return { n: S.attempts.length, v2: S.attempts.every(a => a.v === 2), ch: S.attempts.slice(0, 8).map(a => a.ch), notes: S.notes.general, bm: S.bookmarks.length, ex: S.results.length, cards: S.cards.length, exam: (ARE.E.examDates()[0] || {}).div, flags: Object.keys(S.flags).length }; }, bank.perm);
      const expect = old.attempts.slice(0, 8).map(a => bank.perm[a.q].indexOf(a.ch));
      assert.equal(r.n, 60, 'all old answers kept'); assert.ok(r.v2, 'migration marks every answer'); assert.deepEqual(r.ch, expect, 'chosen options remapped to the new order');
      assert.equal(r.notes, 'my exam notes'); assert.equal(r.bm, 1); assert.equal(r.ex, 1); assert.equal(r.cards, 1); assert.equal(r.flags, 1); assert.equal(r.exam, 'pcm', 'single old exam date still drives planning');
      await page.reload(); await ready(page);
      const again = await page.evaluate(() => ARE.E.S.attempts.slice(0, 8).map(a => a.ch));
      assert.deepEqual(again, expect, 'migration is idempotent across reloads');
      const comp1 = await page.evaluate(() => Object.keys(ARE.OBJ).map(k => ARE.E.comp(k).level).join(''));
      // export → validate → restore round trip
      const rt = await page.evaluate(async () => { const b = JSON.parse(JSON.stringify(ARE.D10.build())); const v = ARE.D10.validate(b); const r = await ARE.D10.restore(v.state); return { fmt: b.format, ok: r.ok, warn: v.warnings, n: ARE.E.S.attempts.length }; });
      assert.equal(rt.fmt, 2); assert.ok(rt.ok); assert.deepEqual(rt.warn, []); assert.equal(rt.n, 60, 'round trip keeps every answer');
      assert.equal(await page.evaluate(() => Object.keys(ARE.OBJ).map(k => ARE.E.comp(k).level).join('')), comp1, 'round trip leaves competency unchanged');
    });
    // ---------- heavy user: thousands of answers, many notes and cards, exams ----------
    const heavy = { v: 1, updatedAt: now, created: now - 400 * day, lessons: Object.fromEntries(bank.lessons.map(l => [l, { viewed: now - 5 * day, done: true }])),
      attempts: Array.from({ length: 6000 }, (_, i) => ({ q: bank.ids[i % bank.ids.length], ok: i % 4 !== 0, d: 2, t: now - (6000 - i) * 3600e3, m: i % 10 === 0 ? 'exam' : 'practice', ch: i % 4, c: 1 + (i % 3), v: 2 })),
      srs: {}, flags: {}, bookmarks: Array.from({ length: 150 }, (_, i) => ({ k: 'q', id: bank.ids[i], t: now - i * 1000 })), notes: Object.fromEntries(Array.from({ length: 300 }, (_, i) => ['elab:' + bank.ids[i % 400], 'note ' + i])), lnotes: {},
      results: Array.from({ length: 40 }, (_, i) => ({ t: now - i * day, n: 65, correct: 40 + (i % 20), mode: 'exam', div: 'pcm', title: 'Form', dur: 7200000 })), cards: Array.from({ length: 400 }, (_, i) => ({ id: 'k' + i, obj: 'pcm-2.1', front: 'Front ' + i, back: 'Back ' + i, t: now })),
      planner: { examDate: '', examDates: { pcm: new Date(now + 30 * day).toISOString().slice(0, 10) }, divs: ['pcm'], hours: 8, goals: [], sessions: [] }, packs: { lessons: [], questions: [], glossary: [{ term: 'Imported term', def: 'From a content pack', cat: 'Custom' }] } };
    await withState(browser, heavy, async (page, loadMs) => {
      const perf = await page.evaluate(async () => { const t = (f) => { const a = performance.now(); f(); return Math.round(performance.now() - a); };
        ARE.E._memo = null; const comp = t(() => ARE.E.comp('pcm-2.1'));
        const rec = t(() => ARE.P4.recommend()); const dash = t(() => { location.hash = '#dashboard'; ARE.H.rerender(); });
        let json; const exp = t(() => { json = JSON.stringify(ARE.D10.build()); }); let v; const val = t(() => { v = ARE.D10.validate(JSON.parse(json)); });
        const a = performance.now(); const r = await ARE.D10.restore(v.state); const res = Math.round(performance.now() - a);
        return { comp, rec, dash, exp, val, res, size: json.length, ok: r.ok, n: ARE.E.S.attempts.length, cards: ARE.E.S.cards.length, gl: ARE.E.S.packs.glossary.length }; });
      report.push(Object.assign({ fixture: '6,000 answers / 300 notes / 400 cards / 40 exams', loadMs }, perf));
      assert.ok(perf.ok && perf.n === 6000 && perf.cards === 400 && perf.gl === 1, 'heavy round trip keeps answers, cards and imported content');
      assert.ok(loadMs < 15000, 'loads in under 15 s in CI: ' + loadMs);
      assert.ok(perf.rec < 200, 'recommendations stay fast with 6,000 answers: ' + perf.rec + ' ms');
      assert.ok(await page.evaluate(() => Object.keys(ARE.CONCEPTS).every(c => ARE.P4._conceptIndexCheck(c))), 'cached concept index matches a full scan');
    });
    // ---------- damaged backups are refused or cleaned before anything changes ----------
    await withState(browser, old, async (page) => {
      const n0 = await page.evaluate(() => ARE.E.S.attempts.length);
      const r = await page.evaluate(() => { const V = ARE.D10.validate; const good = ARE.D10.build();
        const bad = JSON.parse(JSON.stringify(good)); bad.state.attempts.push({ q: 5 }, null, 'x', JSON.parse(JSON.stringify(bad.state.attempts[0]))); bad.state.cards.push({ front: 1 }); bad.state.lessons = 'oops';
        return { notObj: V('text').ok, other: V({ app: 'other', state: { attempts: [] } }).ok, noAttempts: V({ app: 'are-academy', state: {} }).ok, future: V({ app: 'are-academy', format: 9, state: { attempts: [] } }).errors[0],
          cleaned: (() => { const v = V(bad); return { ok: v.ok, n: v.state.attempts.length, warn: v.warnings, lessons: typeof v.state.lessons }; })() }; });
      assert.equal(r.notObj, false); assert.equal(r.other, false); assert.equal(r.noAttempts, false); assert.match(r.future, /newer version/);
      assert.ok(r.cleaned.ok && r.cleaned.n === 60 && r.cleaned.lessons === 'object', 'damaged records dropped: ' + JSON.stringify(r.cleaned));
      assert.ok(r.cleaned.warn.some(w => /3 damaged answer/.test(w)) && r.cleaned.warn.some(w => /1 duplicate answer/.test(w)) && r.cleaned.warn.some(w => /flashcard/.test(w)), 'warnings explain what is skipped');
      // restore failure rolls back
      const rb = await page.evaluate(async () => { const v = ARE.D10.validate(ARE.D10.build()); v.state.attempts = v.state.attempts.slice(0, 5); const orig = ARE.E.rebuild; let once = true; ARE.E.rebuild = function () { if (once) { once = false; throw new Error('simulated failure'); } return orig.apply(this, arguments); }; const r = await ARE.D10.restore(v.state); ARE.E.rebuild = orig; return { ok: r.ok, msg: r.msg, n: ARE.E.S.attempts.length }; });
      assert.equal(rb.ok, false); assert.match(rb.msg, /previous data was put back/); assert.equal(rb.n, n0, 'rollback restores every answer');
      // UI: invalid JSON leaves data alone; valid backup shows a comparison before restoring
      await page.evaluate(() => { location.hash = '#data'; }); await page.waitForTimeout(300);
      const tmp = path.join(os.tmpdir(), 'bad-backup.json'); fs.writeFileSync(tmp, '{not json');
      await page.setInputFiles('#importFile', tmp); await page.waitForTimeout(300);
      assert.equal(await page.evaluate(() => ARE.E.S.attempts.length), n0, 'invalid JSON changes nothing');
      const good = path.join(os.tmpdir(), 'good-backup.json'); fs.writeFileSync(good, await page.evaluate(() => { const b = ARE.D10.build(); b.state = JSON.parse(JSON.stringify(b.state)); b.state.attempts = b.state.attempts.slice(0, 20); return JSON.stringify(b); }));
      await page.setInputFiles('#importFile', good); await page.waitForTimeout(400);
      const pv = await page.evaluate(() => document.getElementById('importArea').innerText);
      assert.match(pv, /Replace your current progress/); assert.match(pv, /Answers\s*20\s*60/, 'preview compares backup with current data');
      await page.evaluate(() => document.querySelector('[data-act="doimport"]').click()); await page.waitForTimeout(600);
      assert.equal(await page.evaluate(() => ARE.E.S.attempts.length), 20, 'confirmed restore applied');
      assert.ok(await page.evaluate(async () => (await ARE.Store.snapshots()).some(s => /Before restore/.test(s.label))), 'snapshot kept before restore');
      // exclusions
      const leak = await page.evaluate(() => { ARE.AI.cfg.gemini.key = 'SECRET-KEY-XYZ'; ARE.AI.addPrivateRef({ title: 'Private', location: 'p. 1', authorized: true }, 'PRIVATE PASSAGE TEXT'); return JSON.stringify(ARE.D10.build()); });
      assert.ok(!/SECRET-KEY-XYZ|PRIVATE PASSAGE TEXT/.test(leak), 'backup excludes keys and private passages');
      assert.match(await page.evaluate(() => { location.hash = '#data'; ARE.H.rerender(); return document.getElementById('main').textContent; }), /Not included/, 'backup contents explained');
    });
    console.log('performance (headless Chromium, CI-class machine, not a real device):', JSON.stringify(report));
    console.log('data integrity checks passed');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
