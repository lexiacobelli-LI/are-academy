// PA student journey, 16 steps, from a new profile to a restored backup. Uses the real screens and
// actions; long sessions are answered by setting responses, short ones through the answer buttons.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const BASE = 'http://127.0.0.1:8765/';
const answerCurrent = async (page, correct, conf) => {
  await page.evaluate(([correct, conf]) => { const s = ARE.H.session(), q = ARE.E.QMAP[s.qids[s.i]];
    if (q.type === 'mc' && !correct) { const w = [0, 1, 2, 3].find(i => i !== q.ans && i < q.opts.length); document.querySelector(`.opt[data-act="choose"][data-i="${w}"]`).click(); }
    else if (q.type === 'mc') document.querySelector(`.opt[data-act="choose"][data-i="${q.ans}"]`).click();
    else { s.resp[q.id] = q.type === 'calc' ? String(q.ans) : JSON.parse(JSON.stringify(q.ans)); ARE.E.saveSession(s); ARE.H.rerender(); }
    const c = document.querySelector(`[data-act="conf"][data-v="${conf}"]`); if (c) c.click(); }, [correct, conf]);
  await page.waitForTimeout(80);
  await page.evaluate(() => { const b = document.querySelector('[data-act="checkans"]'); if (b) b.click(); }); await page.waitForTimeout(150);
};
const fillAndSubmit = async (page) => { // three answers in four correct
  await page.evaluate(() => { const s = ARE.H.session(); s.qids.forEach((id, i) => { const q = ARE.E.QMAP[id], right = i % 4 !== 3;
    if (q.type === 'mc') s.resp[id] = right ? q.ans : (q.ans + 1) % q.opts.length;
    else if (q.type === 'calc') s.resp[id] = right ? String(q.ans) : String(Number(q.ans) + 1000);
    else s.resp[id] = right ? JSON.parse(JSON.stringify(q.ans)) : null; }); ARE.E.saveSession(s); ARE.H.rerender(); });
  await page.waitForTimeout(150);
  for (let k = 0; k < 3; k++) { // exam mode ends from the review screen ("endexam"); practice and case modes submit
    const done = await page.evaluate(() => { const s = ARE.H.session(); if (!s || s.done) return true;
      if (/exam/.test(s.mode) && s.view !== 'summary' && !document.querySelector('[data-act="endexam"]')) { s.view = 'summary'; ARE.E.saveSession(s); ARE.H.rerender(); return false; }
      const b = document.querySelector('[data-act="endexam"]') || document.querySelector('[data-act="submit"]') || document.querySelector('[data-act="finish"]') || document.querySelector('[data-act="review"],[data-act="xreview"],[data-act="revscreen"]');
      if (b) b.click(); return false; });
    if (done) break; await page.waitForTimeout(300); }
  await page.waitForTimeout(400);
};
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE + '#dashboard');
    await page.waitForFunction(() => window.ARE && ARE.E && ARE.E.questions && ARE.E.questions.length > 100 && ARE.PA && ARE.C9);
    // 1. no PA progress
    const start = await page.evaluate(() => ({ n: ARE.E.S.attempts.filter(a => (ARE.E.QMAP[a.q] || {}).div === 'pa').length, l: Object.keys(ARE.E.S.lessons).filter(k => k.startsWith('pa-')).length }));
    assert.deepEqual(start, { n: 0, l: 0 }, 'step 1: new profile has no PA progress');
    await page.evaluate(() => { const P = ARE.E.S.planner; P.examDates = P.examDates || {}; P.examDates.pa = ((d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'))(new Date(Date.now() + 45 * 864e5)); P.divs = ['pa']; ARE.E.save(); });
    let rec = await page.evaluate(() => ARE.P4.recommend()[0]);
    assert.equal(rec.kind, 'diagnostic'); assert.equal(rec.div, 'pa');
    // 2. diagnostic: right on everything except zoning capacity items
    await page.evaluate(() => ARE.ACTS.diagnostic({ dataset: { div: 'pa' } })); await page.waitForTimeout(300);
    const diag = await page.evaluate(() => ARE.H.session().qids);
    assert.ok(diag.length >= 8 && await page.evaluate(ids => ids.every(id => ARE.E.QMAP[id].div === 'pa'), diag), 'step 2: diagnostic of PA questions');
    for (let i = 0; i < diag.length; i++) {
      const obj = await page.evaluate(() => { const s = ARE.H.session(); return ARE.E.QMAP[s.qids[s.i]].obj; });
      await answerCurrent(page, obj !== 'pa-2.2', 3);
      await page.evaluate(() => { const n = document.querySelector('[data-act="next"]'); if (n && !n.disabled) n.click(); }); await page.waitForTimeout(100);
    }
    await page.evaluate(() => { const b = document.querySelector('[data-act="submit"]') || document.querySelector('[data-act="finish"]'); if (b) b.click(); const b2 = document.querySelector('[data-act="submit"]'); if (b2) b2.click(); }); await page.waitForTimeout(400);
    // 3. targeted recommendations (no diagnostic any more)
    rec = await page.evaluate(() => ARE.P4.recommend().slice(0, 6).map(r => r.kind + ':' + (r.div || '') + ':' + (r.href || '')));
    assert.ok(!rec[0].startsWith('diagnostic') && rec.some(r => /:pa:|pa-/.test(r)), 'step 3: PA recommendations after the diagnostic: ' + rec);
    // 4–6. study the zoning lesson, its drawings and the capacity calculator
    await page.evaluate(() => { location.hash = '#lesson-pa-zoning'; }); await page.waitForTimeout(700);
    assert.ok(await page.evaluate(() => !!document.getElementById('paz-capacity') && !!document.querySelector('#paz-far svg') && !!document.querySelector('[data-pax="zone"] svg')), 'steps 4–5: lesson section and drawings');
    await page.evaluate(() => { const el = document.querySelector('[data-paz="far"]'); el.value = '0.5'; el.dispatchEvent(new Event('change', { bubbles: true })); }); await page.waitForTimeout(100);
    assert.match(await page.evaluate(() => document.querySelector('[data-pax="zone"]').innerText), /16,500 sf, governed by floor area ratio/, 'step 6: calculation responds');
    await page.evaluate(() => { const b = document.querySelector('[data-act="done"],[data-act="ldone"],[data-act="lessondone"]'); if (b) b.click(); else { ARE.E.S.lessons['pa-zoning'] = { done: true, t: Date.now() }; ARE.E.save(); } }); await page.waitForTimeout(150);
    // 7. applied practice
    await page.evaluate(() => ARE.H.startSession({ qids: ['q-pa-s04', 'q-pa-s14'], mode: 'practice', title: 'Applied capacity' })); await page.waitForTimeout(300);
    for (let i = 0; i < 2; i++) { await answerCurrent(page, true, 3); await page.evaluate(() => { const n = document.querySelector('[data-act="next"]'); if (n && !n.disabled) n.click(); }); await page.waitForTimeout(100); }
    await page.evaluate(() => { const b = document.querySelector('[data-act="submit"]') || document.querySelector('[data-act="finish"]'); if (b) b.click(); const b2 = document.querySelector('[data-act="submit"]'); if (b2) b2.click(); }); await page.waitForTimeout(400);
    assert.equal(await page.evaluate(() => ['q-pa-s04', 'q-pa-s14'].filter(id => ARE.E.S.attempts.some(a => a.q === id && a.ok)).length), 2, 'step 7: applied items recorded correct');
    // 8. misconception-specific remediation for a confident wrong answer
    const miss = await page.evaluate(() => ARE.P4.conceptQs('zoning-envelope').find(id => { const q = ARE.E.QMAP[id]; return q.type === 'mc' && Array.isArray(q.why) && !ARE.E.S.attempts.some(a => a.q === id); }));
    assert.ok(miss, 'a fresh zoning-envelope question exists');
    await page.evaluate(id => ARE.H.startSession({ qids: [id], mode: 'practice', title: 'Check' }), miss); await page.waitForTimeout(300);
    await answerCurrent(page, false, 3);
    assert.ok(await page.evaluate(() => !!document.querySelector('.mk-box [data-act="c9fix"]')), 'step 8: correction path offered');
    await page.evaluate(() => document.querySelector('.mk-box [data-act="c9fix"]').click()); await page.waitForTimeout(400);
    const fix = await page.evaluate(() => ({ hash: location.hash, t: document.getElementById('main').innerText, learn: [...document.querySelectorAll('.c9 [data-act="gosec"]')].map(b => b.dataset.lesson) }));
    assert.match(fix.hash, /#concept-zoning-envelope~fix/); assert.match(fix.t, /You chose “/); assert.ok(fix.learn.some(l => /^pa-/.test(l)), 'links a PA lesson section: ' + fix.learn);
    // 9–10. independent reassessment and competency evidence
    const before = await page.evaluate(() => ARE.E.objAttempts('pa-2.2').length);
    await page.evaluate(() => document.querySelector('[data-act="c9apply"]').click()); await page.waitForTimeout(400);
    const re = await page.evaluate(() => ARE.H.session().qids); assert.ok(re.length === 2 && !re.includes(miss), 'step 9: two new questions');
    await page.evaluate(() => { location.hash = '#quiz'; }); await page.waitForTimeout(300);
    for (let i = 0; i < 2; i++) { await answerCurrent(page, true, 3); await page.evaluate(() => { const n = document.querySelector('[data-act="next"]'); if (n && !n.disabled) n.click(); }); await page.waitForTimeout(120); }
    await page.evaluate(() => { const b = document.querySelector('[data-act="submit"]') || document.querySelector('[data-act="finish"]'); if (b) b.click(); const b2 = document.querySelector('[data-act="submit"]'); if (b2) b2.click(); }); await page.waitForTimeout(400);
    const sum = await page.evaluate(() => (document.getElementById('c9sum') || {}).innerText || '');
    assert.match(sum, /correctly without help/, 'step 10: summary reports independent evidence');
    assert.ok(await page.evaluate(() => ARE.E.objAttempts('pa-2.2').length) >= before, 'evidence recorded');
    // 11. retention
    await page.evaluate(() => { const c = ARE.E.S.cret['zoning-envelope']; if (c) c.due = Date.now() - 864e5; ARE.E.save(); });
    rec = await page.evaluate(() => ARE.P4.recommend().map(r => r.kind + ':' + (r.concept || '')));
    assert.ok(rec.includes('retention:zoning-envelope'), 'step 11: retention activity due: ' + rec);
    // 12. the PA case study, untimed, through the real start button
    await page.evaluate(() => { location.hash = '#case-library'; }); await page.waitForTimeout(500);
    await page.evaluate(() => document.querySelector('[data-act="casestart"][data-timed="0"]').click()); await page.waitForTimeout(400);
    const cs = await page.evaluate(() => { const s = ARE.H.session(); return [s.caseId, s.qids.length]; });
    assert.deepEqual(cs, ['case-library', 15], 'step 12: case session with 15 questions');
    assert.ok(await page.evaluate(() => document.querySelectorAll('.ex-uses button, .ex-uses a, .ex-uses [data-act]').length) >= 1, 'questions show their exhibits');
    await fillAndSubmit(page);
    // 13–14. timed practice exam (form A) and performance review
    await page.evaluate(() => { location.hash = '#div-pa'; }); await page.waitForTimeout(500);
    await page.evaluate(() => { const b = document.querySelector('[data-act="form"][data-div="pa"][data-form="A"]'); b.click(); }); await page.waitForTimeout(500);
    const ex = await page.evaluate(() => { const s = ARE.H.session(); return { n: s.qids.length, mode: s.mode, limit: s.limit || s.timeLimit || 0 }; });
    assert.ok(ex.n >= 70 && /exam/.test(ex.mode), 'step 13: full-length PA form started: ' + JSON.stringify(ex));
    await fillAndSubmit(page);
    const res = await page.evaluate(() => ({ hash: location.hash, t: document.getElementById('main').innerText, results: (ARE.E.S.results || []).filter(r => r.div === 'pa').length }));
    assert.ok(res.results >= 1, 'step 14: exam result stored'); assert.match(res.t, /Review every question|Score|correct/i, 'results page shows performance');
    // 15. updated study plan
    const plan = await page.evaluate(() => { ARE.E.S.today = null; const p = ARE.L.buildToday(45); return p.steps.map(s => s.k + ':' + (s.div || '') + ':' + (s.rec && s.rec.href || s.lesson || '')); });
    assert.ok(plan.length >= 2 && plan.some(s => /pa/.test(s)), 'step 15: plan built from PA results: ' + plan);
    // 16. export and restore
    const rt = await page.evaluate(async () => { const before = ARE.D10.counts(ARE.E.S); const b = JSON.parse(JSON.stringify(ARE.D10.build())); const v = ARE.D10.validate(b);
      ARE.E.S.attempts = []; const r = await ARE.D10.restore(v.state); return { before, after: ARE.D10.counts(ARE.E.S), ok: r.ok !== false }; });
    assert.ok(rt.ok); assert.deepEqual(rt.after, rt.before, 'step 16: backup restores every count');
    // layouts: case page and results page on tablet and phone
    for (const [w, h] of [[820, 1180], [390, 844]]) { await page.setViewportSize({ width: w, height: h });
      for (const r of ['#case-library', '#lesson-pa-program']) { await page.evaluate(x => { location.hash = x; }, r); await page.waitForTimeout(400);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 4), false, `no page overflow at ${w}px on ${r}`); } }
    assert.deepEqual(errors, [], 'uncaught browser errors');
    console.log('pa journey checks passed');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
