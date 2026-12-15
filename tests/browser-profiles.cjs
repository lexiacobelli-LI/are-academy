// Integrated student-journey checks: ten deterministic fictional profiles (A–J).
// All data here is invented for the test; none of it is real student performance.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const BASE = 'http://127.0.0.1:8765/';
const ready = (p) => p.waitForFunction(() => window.ARE && ARE.E && ARE.E.questions && ARE.JOURNEY && ARE.P4 && ARE.C9);
async function fresh(browser, vp) {
  const ctx = await browser.newContext({ viewport: vp || { width: 1280, height: 900 } });
  const page = await ctx.newPage(); const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto(BASE + '#dashboard'); await ready(page); await page.waitForTimeout(300);
  return { ctx, page, errors };
}
// answer the current practice question, right or wrong, then check it
const answer = (page, correct, conf) => page.evaluate(([correct, conf]) => { const s = ARE.H.session(), q = ARE.E.QMAP[s.qids[s.i]];
  if (q.type === 'mc') { const i = correct ? q.ans : [0, 1, 2, 3].find(x => x !== q.ans && x < q.opts.length); document.querySelector(`.opt[data-act="choose"][data-i="${i}"]`).click(); }
  else { s.resp[q.id] = correct ? JSON.parse(JSON.stringify(q.ans)) : (q.type === 'ms' ? [q.opts.findIndex((_, i) => !q.ans.includes(i))] : 'x'); ARE.E.saveSession(s); ARE.H.rerender(); }
  const c = document.querySelector(`[data-act="conf"][data-v="${conf || 2}"]`); if (c) c.click();
  document.querySelector('[data-act="checkans"]').click(); }, [correct, conf]);
const next = (page) => page.evaluate(() => { const n = document.querySelector('[data-act="next"]'); if (n && !n.disabled) n.click(); });
const finish = (page) => page.evaluate(() => { const b = document.querySelector('[data-act="submit"]') || document.querySelector('[data-act="finish"]'); if (b) b.click(); const b2 = document.querySelector('[data-act="submit"]'); if (b2) b2.click(); });
async function runSession(page, pattern) {
  const n = await page.evaluate(() => ARE.H.session().qids.length);
  for (let i = 0; i < n; i++) { await answer(page, pattern(i)); await page.waitForTimeout(60); await next(page); await page.waitForTimeout(60); }
  await finish(page); await page.waitForTimeout(400);
}
const seed = (page, fn, arg) => page.evaluate(fn, arg);
(async () => {
  const browser = await chromium.launch({ headless: true });
  const results = [];
  const profile = async (name, fn) => { await fn(); results.push(name); console.log('  ok  ' + name); };
  try {
    // ---------- A: new ARE candidate ----------
    await profile('A new candidate: setup, diagnostic, report, plan, first lesson', async () => {
      const { ctx, page, errors } = await fresh(browser);
      assert.ok(await page.locator('#jrsetup').count(), 'first visit shows the optional setup card');
      assert.match(await page.locator('#jrsetup').innerText(), /not evidence of what you know/, 'explains that self-report is not evidence');
      await page.click('[data-act="jrdiv"][data-div="pjm"]');
      const date = ((d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'))(new Date(Date.now() + 90 * 864e5));
      await page.fill('#jrDate', date); await page.fill('#jrDays', '4'); await page.selectOption('#jrMins', '30');
      await page.click('[data-act="jrsave"]'); await page.waitForTimeout(500);
      const P = await page.evaluate(() => ARE.E.S.planner);
      assert.deepEqual(P.divs, ['pjm']); assert.equal(P.examDates.pjm, date); assert.equal(P.mins, 30); assert.equal(P.hours, 2);
      assert.equal(await page.evaluate(() => location.hash), '#today');
      const plan = await page.evaluate(() => ARE.E.S.today.steps.map(s => ({ k: s.k, t: s.t, min: s.min, out: s.out })));
      assert.match(plan[0].t, /Short diagnostic: PjM/, 'plan opens with the diagnostic: ' + plan.map(s => s.t));
      assert.ok(!plan.some(s => s.k === 'recall' || s.k === 'retain'), 'no empty recall or retention steps for a new student');
      assert.ok(plan.every(s => s.out), 'every step states its expected outcome');
      assert.ok(plan.reduce((a, s) => a + s.min, 0) <= 30, 'plan fits the 30 minutes');
      // start the diagnostic from the plan
      await page.click('[data-act="planstep"][data-i="0"]'); await page.waitForTimeout(400);
      const sess = await page.evaluate(() => { const s = ARE.H.session(); const D = ARE.DIV.pjm; return { diag: s.diag, n: s.qids.length, secs: [...new Set(s.qids.map(id => D.objectives.find(o => o.key === ARE.E.QMAP[id].obj).sec))].length, nsec: D.sections.length }; });
      assert.equal(sess.diag, 'pjm'); assert.equal(sess.n, 8); assert.equal(sess.secs, sess.nsec, 'diagnostic samples every PjM section');
      await runSession(page, i => i % 2 === 0);
      const rep = await page.locator('#jrdiag').innerText();
      assert.match(rep, /Appears understood/); assert.match(rep, /Needs learning/); assert.match(rep, /Not yet assessed/); assert.match(rep, /Why these lessons/);
      const lv = await page.evaluate(() => Math.max(...ARE.DIV.pjm.objectives.map(o => ARE.E.comp(o.key).level)));
      assert.ok(lv <= 1, 'a diagnostic sets nothing above Introduced (max level ' + lv + ')');
      // plan rebuilt from the result: lesson for a missed objective, no second diagnostic
      await page.click('#jrdiag [data-act="dashplan"]'); await page.waitForTimeout(400);
      const p2 = await page.evaluate(() => ARE.E.S.today.steps.map(s => s.t));
      assert.ok(!p2.some(t => /diagnostic/.test(t)), 'diagnostic not repeated once there is evidence: ' + p2);
      const learn = await page.evaluate(() => { const s = ARE.E.S.today.steps.find(x => x.k === 'learn'); return s && ARE.E.LMAP[s.lesson].div; });
      assert.equal(learn, 'pjm', 'first lesson is in the planned division');
      assert.deepEqual(errors, []); await ctx.close();
    });
    // ---------- B: experienced professional ----------
    await profile('B experienced: correct diagnostic stays Introduced, lessons open freely, weakness named', async () => {
      const { ctx, page, errors } = await fresh(browser);
      await page.click('[data-act="jrskip"]'); await page.waitForTimeout(200);
      assert.equal(await page.locator('#jrsetup').count(), 0, 'skip hides setup');
      await page.evaluate(() => { const b = document.createElement('button'); b.dataset.act = 'diagnostic'; b.dataset.div = 'ce'; b.dataset.n = '12'; document.body.appendChild(b); b.click(); b.remove(); }); await page.waitForTimeout(300);
      const missObj = await page.evaluate(() => { const s = ARE.H.session(); return ARE.E.QMAP[s.qids[3]].obj; });
      await runSession(page, i => i !== 3);
      const R = await page.evaluate(() => ({ t: document.getElementById('jrdiag').innerText, lv: Math.max(...ARE.DIV.ce.objectives.map(o => ARE.E.comp(o.key).level)) }));
      assert.ok(R.lv <= 1, 'eleven right answers do not establish competency');
      assert.ok(R.t.includes(missObj.split('-')[1]), 'the one miss is named under needs learning');
      // any lesson opens without a prerequisite lock
      await page.evaluate(() => { location.hash = '#lesson-' + ARE.E.lessons.filter(l => l.div === 'ce').slice(-1)[0].id; }); await page.waitForTimeout(400);
      assert.ok(await page.evaluate(() => /lesson-/.test(location.hash) && document.querySelector('#main').innerText.length > 800), 'advanced lesson opens directly');
      assert.deepEqual(errors, []); await ctx.close();
    });
    // ---------- C: financial misconception (full path in browser-journey.cjs) ----------
    await profile('C financial: wrong break-even answer -> concept fix, calculator, different questions, retention', async () => {
      const { ctx, page, errors } = await fresh(browser);
      const id = await page.evaluate(() => ARE.P4.conceptQs('break-even').find(id => { const q = ARE.E.QMAP[id]; return q.type === 'mc' && Array.isArray(q.why); }));
      await page.evaluate(id => ARE.H.startSession({ qids: [id], mode: 'practice', title: 'C' }), id); await page.waitForTimeout(300);
      await answer(page, false, 3); await page.waitForTimeout(200);
      await page.evaluate(() => document.querySelector('.mk-box [data-act="c9fix"]').click()); await page.waitForTimeout(400);
      const fix = await page.evaluate(() => ({ h: location.hash, calc: !!document.querySelector('#main [data-ix], #main .ix, #main [href*="calc"], #main [data-act*="calc"], #main [data-act="ix"]'), t: document.getElementById('main').innerText }));
      assert.match(fix.h, /concept-break-even~fix/); assert.match(fix.t, /The principle/);
      assert.ok(await page.locator('#jrtools [data-act="jrtool"][data-v="firm"]').count(), 'concept fix page links the firm finance simulator');
      await page.click('#jrtools [data-act="jrtool"][data-v="firm"]'); await page.waitForTimeout(500);
      assert.ok(await page.evaluate(() => /^#lesson-/.test(location.hash) && !!document.querySelector('[data-pcx="firm"] input, [data-pcx="firm"] svg')), 'simulator opens in its lesson');
      await page.evaluate(() => { location.hash = '#concept-break-even~fix'; }); await page.waitForTimeout(400);
      await page.evaluate(() => document.querySelector('[data-act="c9apply"]').click()); await page.waitForTimeout(300);
      const ids = await page.evaluate(() => ARE.H.session().qids); assert.ok(ids.length >= 2 && !ids.includes(id), 'reassessment uses different questions');
      await runSession(page, () => true);
      assert.ok(await page.evaluate(() => ARE.E.S.cret['break-even'] && ARE.E.S.cret['break-even'].due > Date.now()), 'retention scheduled');
      assert.deepEqual(errors, []); await ctx.close();
    });
    // ---------- D: construction detailing ----------
    await profile('D detailing: PDD miss -> lesson with control-layer viewer -> unfamiliar drawing-based item', async () => {
      const { ctx, page, errors } = await fresh(browser);
      const q = await page.evaluate(() => ARE.E.questions.find(q => q.div === 'pdd' && q.type === 'mc' && /flash|air barrier|vapor|control layer|continuity|thermal bridg/i.test(q.q)).id);
      await page.evaluate(id => ARE.H.startSession({ qids: [id], mode: 'practice', title: 'D' }), q); await page.waitForTimeout(300);
      await answer(page, false); await page.waitForTimeout(200);
      const links = await page.evaluate(() => [...document.querySelectorAll('.mk-box a, .fb a, .explain a')].map(a => a.getAttribute('href')));
      assert.ok(links.some(h => /#lesson-pdd|#concept-/.test(h || '')), 'feedback links to instruction: ' + links);
      const vl = await page.evaluate(() => { const l = ARE.E.lessons.find(l => l.div === 'pdd' && document && true && (ARE.E.LMAP[l.id])); return ARE.E.lessons.filter(l => l.div === 'pdd').map(l => l.id); });
      let found = null; for (const lid of vl) { await page.evaluate(l => { location.hash = '#lesson-' + l; }, lid); await page.waitForTimeout(350); if (await page.locator('[data-pdx="viewer"]').count()) { found = lid; break; } }
      assert.ok(found, 'a PDD lesson embeds the control-layer viewer');
      const hot = await page.evaluate(() => ARE.E.questions.filter(q => q.div === 'pdd' && q.type === 'hot' && ARE.E.examEligible(q)).map(q => q.id));
      assert.ok(hot.length >= 1, 'drawing-based (hotspot) PDD items exist for reassessment');
      await page.evaluate(id => ARE.H.startSession({ qids: [id], mode: 'practice', title: 'D2' }), hot[0]); await page.waitForTimeout(300);
      assert.ok(await page.evaluate(() => !!document.querySelector('#main svg')), 'hotspot item shows its drawing');
      assert.deepEqual(errors, []); await ctx.close();
    });
    // ---------- E: approaching an exam ----------
    await profile('E exam in 12 days: case and timed form recommended, report gives remediation', async () => {
      const { ctx, page, errors } = await fresh(browser);
      await seed(page, () => { const E = ARE.E, P = E.S.planner, t0 = Date.now() - 20 * 864e5; P.divs = ['pa']; P.examDates = { pa: ((d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'))(new Date(Date.now() + 12 * 864e5)) };
        let t = t0; E.questions.filter(q => q.div === 'pa' && !q.case && E.examEligible(q)).slice(0, 60).forEach((q, i) => { t += 3600e3; E.S.attempts.push({ q: q.id, ok: i % 4 !== 0, t, ms: 60000, m: 'practice', c: 2 }); });
        E.S.onboard = { t: Date.now() }; E.S.updatedAt = Date.now(); E._memo = null; E.save(); });
      await page.reload(); await ready(page); await page.waitForTimeout(300);
      assert.match(await page.locator('#main').innerText(), /Exam\s+12 days\s+to PA\b/, 'dashboard shows the exam countdown (session title block)');
      const rec = await page.evaluate(() => ARE.P4.recommend().map(r => r.kind));
      assert.ok(rec.includes('case') && rec.includes('exam'), 'case study and timed form recommended near the exam: ' + rec);
      await page.evaluate(() => { const r = ARE.P4.recommend().find(r => r.kind === 'exam'); const b = document.createElement('button'); b.dataset.act = r.act.a; b.dataset.div = r.act.div; b.dataset.form = r.act.form; document.body.appendChild(b); b.click(); b.remove(); }); await page.waitForTimeout(400);
      assert.equal(await page.evaluate(() => ARE.H.session().mode), 'exam');
      await page.evaluate(() => { const s = ARE.H.session(); s.qids.forEach((id, i) => { const q = ARE.E.QMAP[id]; if (i % 3 && q.type === 'mc') s.resp[id] = q.ans; }); ARE.E.saveSession(s); s.view = 'summary'; ARE.H.rerender(); }); await page.waitForTimeout(200);
      await page.evaluate(() => { const b = () => document.querySelector('[data-act="endexam"]'); b().click(); b().click(); }); await page.waitForTimeout(500);
      const rem = await page.locator('#jrrem').innerText();
      assert.match(rem, /Remediation plan/); assert.ok(await page.locator('#jrrem [data-act="jrfix"]').count() >= 1, 'remediation offers targeted practice');
      await page.click('#jrrem [data-act="jrfix"]'); await page.waitForTimeout(300);
      assert.equal(await page.evaluate(() => ARE.H.session().mode), 'practice');
      assert.ok(!(await page.evaluate(() => ARE.P4.recommend().map(r => r.kind))).includes('exam'), 'no second timed form recommended within 7 days');
      assert.deepEqual(errors, []); await ctx.close();
    });
    // ---------- F: several divisions ----------
    await profile('F multi-division: nearest exam leads, competency stays per objective', async () => {
      const { ctx, page, errors } = await fresh(browser);
      await seed(page, () => { const P = ARE.E.S.planner; P.divs = ['pjm', 'pcm']; P.examDates = { pcm: ((d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'))(new Date(Date.now() + 25 * 864e5)), pjm: ((d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'))(new Date(Date.now() + 70 * 864e5)) }; ARE.E.S.onboard = { t: 1 }; ARE.E.save(); });
      const before = await page.evaluate(() => ARE.DIV.pjm.objectives.map(o => ARE.E.comp(o.key).level).join());
      await page.evaluate(() => { const ids = ARE.E.questions.filter(q => q.obj === 'pcm-2.1' && !q.case && ARE.E.examEligible(q)).slice(0, 8).map(q => q.id); ARE.H.startSession({ qids: ids, mode: 'practice', title: 'F' }); }); await page.waitForTimeout(300);
      await runSession(page, () => true);
      assert.equal(await page.evaluate(() => ARE.DIV.pjm.objectives.map(o => ARE.E.comp(o.key).level).join()), before, 'PcM answers do not change PjM levels');
      const plan = await page.evaluate(() => ARE.L.buildToday(30));
      assert.equal(plan.focus.div, 'pcm', 'nearest exam leads the plan');
      const cap = await page.evaluate(() => ARE.P4.capacity().map(r => r.div));
      assert.deepEqual(cap, ['pcm', 'pjm'], 'time check covers both exams in date order');
      assert.ok(await page.evaluate(() => Object.keys(ARE.CREL || {}).length > 0 || Object.values(ARE.CONCEPTS).some(c => (c.objs || []).map(k => k.split('-')[0]).filter((v, i, a) => a.indexOf(v) === i).length > 1)), 'cross-division concept links exist');
      assert.deepEqual(errors, []); await ctx.close();
    });
    // ---------- G: back after a long absence ----------
    await profile('G returning after 75 days: progress kept, retention due and recommended', async () => {
      const { ctx, page, errors } = await fresh(browser);
      await seed(page, () => { const E = ARE.E, shift = 75 * 864e5, t0 = Date.now() - 90 * 864e5;
        // answers recorded through the app's own path, then moved 75 days into the past (attempts and review schedule alike)
        E.questions.filter(q => q.div === 'pcm' && !q.case && E.examEligible(q)).slice(0, 40).forEach(q => E.record(q.id, true, 'practice', { conf: 3, ms: 50000 }));
        E.S.attempts.forEach((a, i) => { a.t = Date.now() - shift - (40 - i) * 3 * 3600e3; });
        Object.values(E.S.srs).forEach(r => Object.keys(r).forEach(k => { if (typeof r[k] === 'number' && r[k] > 1e12) r[k] -= shift; }));
        E.S.lessons['pcm-finance'] = { done: true, t: t0 }; E.S.onboard = { t: t0 }; E.S.updatedAt = Date.now(); E._memo = null; E.save(); });
      await page.reload(); await ready(page); await page.waitForTimeout(300);
      const st = await page.evaluate(() => ({ n: ARE.E.S.attempts.length, lesson: !!ARE.E.S.lessons['pcm-finance'], due: ARE.E.dueIds().length, stale: Object.keys(ARE.OBJ).filter(k => ARE.R.obj(k).stale).length, rec: ARE.P4.recommend().map(r => r.kind) }));
      assert.equal(st.n, 40); assert.ok(st.lesson, 'progress preserved');
      assert.ok(st.due > 0, 'question reviews are due after the gap: ' + JSON.stringify(st));
      assert.ok(st.rec.includes('retention'), 'a retention activity is recommended: ' + JSON.stringify(st));
      assert.match(await page.locator('#main').innerText(), /Retention reviews due/);
      assert.deepEqual(errors, []); await ctx.close();
    });
    // ---------- H: mobile ----------
    await profile('H mobile 390px: main pages render without horizontal page overflow', async () => {
      const { ctx, page, errors } = await fresh(browser, { width: 390, height: 844 });
      for (const h of ['#dashboard', '#today', '#divisions', '#lesson-pdd-envelope', '#lesson-pcm-finance', '#flashcards', '#notes', '#planner', '#exams', '#progress']) {
        await page.evaluate(x => { location.hash = x; }, h); await page.waitForTimeout(350);
        const o = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        assert.ok(o <= 2, `${h} overflows the screen by ${o}px`);
      }
      assert.ok(await page.evaluate(() => getComputedStyle(document.querySelector('.tabbar, nav.mob, #tabbar, .bottom-nav') || document.body).display !== 'none'));
      assert.deepEqual(errors, []); await ctx.close();
    });
    // ---------- I: 15 minutes a day ----------
    await profile('I 15 minutes: session fits, time check warns when workload exceeds time', async () => {
      const { ctx, page, errors } = await fresh(browser);
      await seed(page, () => { const P = ARE.E.S.planner; P.divs = ['ppd']; P.days = 3; P.mins = 15; P.hours = 0.75; P.examDates = { ppd: ((d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'))(new Date(Date.now() + 21 * 864e5)) }; ARE.E.S.onboard = { t: 1 }; ARE.E.save(); });
      const plan = await page.evaluate(() => ARE.L.buildToday(15));
      assert.ok(plan.steps.reduce((a, s) => a + s.min, 0) <= 15, 'the 15-minute session fits'); assert.ok(plan.steps.every(s => s.min >= 2));
      await page.evaluate(() => { location.hash = '#planner'; }); await page.waitForTimeout(400);
      assert.match(await page.locator('#main').innerText(), /doesn't fit as planned/, 'planner says the time is not enough');
      assert.equal(await page.evaluate(() => ARE.JOURNEY.sessMin()), 15, 'session-length preference used');
      assert.deepEqual(errors, []); await ctx.close();
    });
    // ---------- J: restore a backup ----------
    await profile('J restore: progress, notes, bookmarks, cards, history and recommendations come back', async () => {
      const { ctx, page, errors } = await fresh(browser);
      const snap = await page.evaluate(() => { const E = ARE.E; let t = Date.now() - 10 * 864e5;
        E.questions.filter(q => q.div === 'ce' && !q.case && E.examEligible(q)).slice(0, 25).forEach((q, i) => { t += 3600e3; E.S.attempts.push({ q: q.id, ok: i % 3 !== 0, t, ms: 40000, m: 'practice', c: 2 }); });
        E.S.lessons['ce-payment'] = { done: true, t }; E.S.notes['ce-payment'] = 'Retainage: check the agreement.'; E.S.bookmarks.push('ce-payment');
        E.S.cards = (E.S.cards || []).concat([{ id: 'c-test', front: 'Retainage', back: 'Amount held back from each payment', obj: 'ce-3.2' }]);
        E.S.results.push({ t, title: 'CE practice exam · Form A', mode: 'exam', n: 75, correct: 50, div: 'ce', dur: 3600e3, form: 'A' });
        E.S.planner.divs = ['ce']; E.S.onboard = { t: 1 }; E.S.updatedAt = Date.now(); E._memo = null; E.save();
        const j = ARE.D10.build(); return { j: JSON.stringify(j), rec: ARE.P4.recommend().map(r => r.id).join(), lv: Object.keys(ARE.OBJ).map(k => E.comp(k).level).join() }; });
      await page.evaluate(() => { localStorage.clear(); }); await page.reload(); await ready(page); await page.waitForTimeout(300);
      assert.equal(await page.evaluate(() => ARE.E.S.attempts.length), 0, 'cleared');
      const out = await page.evaluate(async (j) => { const v = ARE.D10.validate(JSON.parse(j)); if (!v.ok) return { err: v.errors }; const r = await ARE.D10.restore(v.state); const E = ARE.E; E._memo = null;
        return { r, n: E.S.attempts.length, lesson: !!E.S.lessons['ce-payment'], note: E.S.notes['ce-payment'], bm: E.S.bookmarks.includes('ce-payment'), card: (E.S.cards || []).some(c => c.id === 'c-test'), res: E.S.results.length, rec: ARE.P4.recommend().map(r => r.id).join(), lv: Object.keys(ARE.OBJ).map(k => E.comp(k).level).join() }; }, snap.j);
      assert.ok(out.r && out.r.ok, 'restore ok: ' + JSON.stringify(out));
      assert.equal(out.n, 25); assert.ok(out.lesson && out.bm && out.card); assert.equal(out.note, 'Retainage: check the agreement.'); assert.equal(out.res, 1);
      assert.equal(out.lv, snap.lv, 'competency evidence identical after restore'); assert.equal(out.rec, snap.rec, 'same recommendations after restore');
      assert.deepEqual(errors, []); await ctx.close();
    });
    console.log(`student profile checks passed (${results.length} profiles; fictional data, not real users)`);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
