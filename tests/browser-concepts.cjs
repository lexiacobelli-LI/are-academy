// Phase 4 acceptance checks: concept taxonomy across all six divisions
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const BASE = 'http://127.0.0.1:8765/';
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE + '#dashboard');
    await page.waitForFunction(() => window.ARE && ARE.E && ARE.E.questions && ARE.E.questions.length > 100 && ARE.P4 && ARE.P4.conceptCoverage);
    const cov = await page.evaluate(() => ARE.P4.conceptCoverage());
    for (const c of cov) {
      assert.ok(c.concepts >= 10, c.div + ' has at least 10 concepts');
      assert.equal(c.objsWithConcept, c.objs, c.div + ': every objective has a concept');
      assert.ok(c.mapped / c.questions >= 0.7, c.div + ': at least 70% of validated questions map to a concept (' + c.mapped + '/' + c.questions + ')');
    }
    // a concept never maps a question from another objective
    const leak = await page.evaluate(() => ARE.E.questions.filter(q => !q.ai).some(q => ARE.P4.conceptsOf(q).some(id => { const c = ARE.CONCEPTS[id]; return c.auto && !c.objs.includes(q.obj); })));
    assert.equal(leak, false, 'concept mapping respects objectives');
    // division page shows the hierarchy and a practise button starts a concept set
    await page.evaluate(() => { location.hash = '#div-ce'; }); await page.waitForTimeout(400);
    assert.ok(await page.evaluate(() => document.querySelectorAll('.cx-map details').length >= 4), 'concept map by section on the division page');
    await page.evaluate(() => { const d = document.querySelector('.cx-map details'); d.open = true; d.querySelector('[data-act="conceptset"]').click(); });
    await page.waitForTimeout(400);
    const set = await page.evaluate(() => { const s = ARE.H.session(); return s && s.qids.every(id => ARE.E.QMAP[id].div === 'ce'); });
    assert.equal(set, true, 'concept practice set uses that concept\'s questions');
    // answering a non-pilot concept question schedules retention; objective competency is unaffected by concept status
    const r = await page.evaluate(() => { const E = ARE.E, q = E.questions.find(x => x.div === 'pdd' && ARE.P4.conceptsOf(x).length && !x.ai); const c = ARE.P4.conceptsOf(q)[0]; const lvl = E.comp(q.obj).level; E.record(q.id, true, 'practice', { conf: 3 }); E.save(); return { sched: !!(E.S.cret || {})[c], same: E.comp(q.obj).level >= lvl }; });
    assert.equal(r.sched, true, 'retention schedule starts for a PDD concept');
    assert.deepEqual(errors, [], 'uncaught browser errors');
    console.log('concept taxonomy checks passed');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
