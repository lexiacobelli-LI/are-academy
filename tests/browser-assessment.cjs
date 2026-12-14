// Assessment validation checks: exam-form eligibility (official ARE 5.0 item types only), quarantine,
// deterministic forms and stored form metadata, shortage reporting, evidence exclusion, and the
// client-side exam restrictions across routes, history and tabs.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const BASE = 'http://127.0.0.1:8765/';
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await ctx.newPage();
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE + '#exams-full');
    await page.waitForFunction(() => window.ARE && ARE.E && ARE.E.questions && ARE.EXAMLOCK);
    // 1. every timed form uses only MC, check-all-that-apply and hotspot; no generated items; full length
    const forms = await page.evaluate(() => { const E = ARE.E; return Object.keys(ARE.DIV).flatMap(d => ['A', 'B', 'C'].map(f => { const F = E.buildForm(d, f), G = E.buildForm(d, f);
      return { d, f, n: F.ids.length, real: ARE.DIV[d].items, shortage: F.shortage, bad: F.ids.filter(id => { const q = E.QMAP[id]; return !q || !['mc', 'ms', 'hot'].includes(q.type) || /^(g-|ai-)/.test(id) || q.ai; }), same: F.ids.join() === G.ids.join(), dup: F.ids.length - new Set(F.ids).size }; })); });
    forms.forEach(x => { assert.deepEqual(x.bad, [], `${x.d} form ${x.f}: ineligible items`); assert.equal(x.n + x.shortage, x.real, `${x.d} form ${x.f}: length plus reported shortage equals the official item count`);
      assert.ok(x.same, `${x.d} form ${x.f} is deterministic`); assert.equal(x.dup, 0, `${x.d} form ${x.f}: no repeated item`); });
    assert.equal(await page.evaluate(() => ARE.E.OFFICIAL_TYPES.size), 3);
    // 2. quarantine: a quarantined item leaves every form and stops counting as evidence
    const qz = await page.evaluate(() => { const E = ARE.E; const F = E.buildForm('ce', 'A'); const id = F.ids[0];
      const o = E.QMAP[id].obj; E.S.attempts.push({ q: id, ok: true, t: Date.now() - 864e5 * 3, ms: 30000 }); E._memo = null; const before = E.objAttempts(o).filter(a => a.q === id).length;
      ARE.QUARANTINE[id] = { reason: 'test', d: '2026-12-10' }; E._memo = null;
      const G = E.buildForm('ce', 'A'); const out = { id, before, after: E.objAttempts(o).filter(a => a.q === id).length, inForm: G.ids.includes(id), eligible: E.examEligible(E.QMAP[id]) };
      delete ARE.QUARANTINE[id]; E.S.attempts.pop(); E._memo = null; return out; });
    assert.equal(qz.inForm, false, 'quarantined item excluded from the form'); assert.equal(qz.eligible, false);
    assert.equal(qz.before, 1, 'answer counts as evidence before quarantine'); assert.equal(qz.after, 0, 'answer to a quarantined item is not evidence');
    // 3. retired formats stay labelled as practice formats
    assert.equal(await page.evaluate(() => ARE.E.questions.filter(q => ['calc', 'order', 'match'].includes(q.type)).some(q => ARE.E.examEligible(q))), false);
    // 4. start a form: metadata stored on the session
    await page.evaluate(() => document.querySelector('[data-act="form"][data-div="ce"][data-form="B"]').click());
    await page.waitForTimeout(400);
    const meta = await page.evaluate(() => ARE.H.session().formMeta);
    assert.equal(meta.form, 'B'); assert.equal(meta.div, 'ce'); assert.ok(Number.isInteger(meta.seed)); assert.equal(meta.items + meta.shortage, meta.official);
    // 5. direct URL to a lesson, back navigation, references: all return to the exam; tutor blocked
    for (const h of ['#lesson/' + await page.evaluate(() => ARE.E.lessons[0].id), '#library', '#dashboard']) {
      await page.evaluate(x => { location.hash = x; }, h); await page.waitForTimeout(300);
      assert.equal(await page.evaluate(() => location.hash), '#quiz', `direct navigation to ${h} returns to the exam`);
    }
    await page.goBack(); await page.waitForTimeout(300);
    assert.equal(await page.evaluate(() => location.hash), '#quiz', 'back navigation stays in the exam');
    assert.equal(await page.evaluate(() => ARE.TUTOR.blocked()), true);
    assert.equal(await page.evaluate(() => !!document.querySelector('.explain, .why-list, .fb')), false, 'no rationale during the exam');
    assert.ok(await page.evaluate(() => ARE.E.loadSession().integ.leaves >= 3), 'leaving the exam is logged on the attempt');
    // 6. a second tab is held to the same restrictions
    const p2 = await ctx.newPage(); await p2.goto(BASE + '#library'); await p2.waitForFunction(() => window.ARE && ARE.EXAMLOCK); await p2.waitForTimeout(400);
    assert.equal(await p2.evaluate(() => location.hash), '#quiz', 'second tab is sent to the exam'); assert.equal(await p2.evaluate(() => ARE.TUTOR.blocked()), true, 'tutor blocked in the second tab');
    await p2.close();
    // 7. refresh keeps the form and its metadata; the list page stays reachable to resume or discard
    await page.reload(); await page.waitForFunction(() => window.ARE && ARE.H && ARE.H.session && ARE.H.session()); await page.waitForTimeout(300);
    assert.equal(await page.evaluate(() => ARE.H.session().formMeta.seed), meta.seed);
    await page.evaluate(() => { location.hash = '#exams'; }); await page.waitForTimeout(300);
    assert.equal(await page.evaluate(() => location.hash), '#exams'); assert.ok(await page.evaluate(() => !!document.querySelector('[data-act="discard"]')));
    // 8. submit once; result keeps form metadata and the interruption log; restrictions lift
    await page.evaluate(() => { location.hash = '#quiz'; }); await page.waitForTimeout(300);
    const nRes = await page.evaluate(() => ARE.E.S.results.length);
    await page.evaluate(() => { const s = ARE.H.session(); s.view = 'summary'; ARE.H.rerender(); }); await page.waitForTimeout(150);
    await page.evaluate(() => { const b = () => document.querySelector('[data-act="endexam"]'); b().click(); b().click(); }); await page.waitForTimeout(300);
    await page.evaluate(() => { const b = document.querySelector('[data-act="endexam"]'); if (b) b.click(); });
    const res = await page.evaluate(() => ARE.E.S.results[ARE.E.S.results.length - 1]);
    assert.equal(await page.evaluate(() => ARE.E.S.results.length), nRes + 1, 'one result recorded');
    assert.equal(res.meta.seed, meta.seed); assert.ok(res.integ.leaves >= 3);
    assert.match(await page.evaluate(() => document.querySelector('#p5rep') ? document.querySelector('#p5rep').innerText : ''), /interrupted/);
    await page.evaluate(() => { location.hash = '#library'; }); await page.waitForTimeout(300);
    assert.equal(await page.evaluate(() => location.hash), '#library', 'navigation free after submission'); assert.equal(await page.evaluate(() => ARE.TUTOR.blocked()), false);
    assert.deepEqual(errors, [], 'uncaught browser errors');
    console.log('assessment validation checks passed');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
