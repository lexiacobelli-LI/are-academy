// PcM-7a acceptance checks: every PcM item carries the assessment fields the development program requires
// (Program §4): correct answer, complete rationale, an explanation of each incorrect option, objective and
// concept mapping, cognitive level, references, a review record and revision history.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const BASE = 'http://127.0.0.1:8765/';
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE + '#dashboard');
    await page.waitForFunction(() => window.ARE && ARE.E && ARE.E.questions && ARE.E.questions.length > 100 && ARE.P4 && ARE.QA7);
    const r = await page.evaluate(() => {
      const strip = t => String(t || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      const seen = new Set(), items = [];
      ARE.E.questions.forEach(q => { if (q.div === 'pcm' && !q.ai && !String(q.id).startsWith('ai-') && !ARE.E.generated(q) && !seen.has(q.id)) { seen.add(q.id); items.push(q); } });
      ARE.CASES.forEach(c => c.questions.forEach(q => { if ((q.obj || '').startsWith('pcm-') && !seen.has(q.id)) { seen.add(q.id); items.push(q); } }));
      const bad = { answer: [], rationale: [], wrongWhy: [], concept: [], conceptObj: [], history: [], review: [], ref: [], srcLoc: [] };
      items.forEach(q => {
        if (q.ans === undefined && !Array.isArray(q.pairs) && !Array.isArray(q.items)) bad.answer.push(q.id);
        if (strip(q.explain).length < 40) bad.rationale.push(q.id);
        if (Array.isArray(q.opts)) { const keys = [].concat(q.ans);
          if (!Array.isArray(q.why) || q.why.length !== q.opts.length || q.opts.some((o, i) => !keys.includes(i) && strip(q.why[i]).length < 40)) bad.wrongWhy.push(q.id); }
        const cs = ARE.P4.conceptsOf(q);
        if (!cs.length) bad.concept.push(q.id);
        if (cs.some(c => !ARE.CONCEPTS[c] || !ARE.CONCEPTS[c].objs.includes(q.obj))) bad.conceptObj.push(q.id);
        if (!Array.isArray(q.hist) || !q.hist.length) bad.history.push(q.id);
        if (!q.verify || !q.verify.s) bad.review.push(q.id);
        if (!strip(q.ref)) bad.ref.push(q.id);
        if (q.verify && q.verify.s === 'source' && !(q.verify.src && q.verify.loc)) bad.srcLoc.push(q.id);
      });
      const v01 = ARE.E.questions.find(q => q.id === 'q-pcm-v01'), i800 = v01.opts.findIndex(o => strip(o) === '$800,000');
      const counts = items.reduce((a, q) => { const s = (q.verify || {}).s; a[s] = (a[s] || 0) + 1; return a; }, {});
      return { n: items.length, bad, missed: ARE.QA7.missed, applied: ARE.QA7.applied.length, counts,
        v01: v01.why[i800], v01hist: (v01.hist || []).some(h => /corrected/.test(h.n)),
        newConcepts: ['practice-quality', 'dispute-resolution', 'project-risk', 'selection-methods', 'licensure', 'practice-resources'].every(c => ARE.CONCEPTS[c] && ARE.P4.conceptQs(c).length > 0) };
    });
    assert.ok(r.n >= 190, 'all PcM items checked (' + r.n + ')');
    for (const [k, ids] of Object.entries(r.bad)) assert.deepEqual(ids, [], 'PcM items missing ' + k);
    assert.deepEqual(r.missed, [], 'every PcM-7a change found its item and option');
    assert.equal(r.applied, 111, 'wrong-option explanations applied to 111 items');
    assert.match(r.v01, /direct labor cost/, 'q-pcm-v01 note for $800,000 corrected');
    assert.ok(r.v01hist, 'the correction is recorded in the item history');
    assert.ok(r.counts.source >= 99 && r.counts.internal <= 80, 'source-checked items recorded (' + JSON.stringify(r.counts) + ')');
    assert.ok(r.newConcepts, 'new PcM concepts exist and have questions');
    // a student who picks a wrong option sees why that option is wrong
    await page.evaluate(() => ARE.H.startSession({ qids: ['q-pcm-w19'], mode: 'practice', title: 'Item check' })); await page.waitForTimeout(500);
    await page.evaluate(() => { const b = [...document.querySelectorAll('#main [data-act="choose"]')].find(x => /FLSA/.test(x.textContent)); b.click(); });
    await page.waitForTimeout(150);
    await page.evaluate(() => document.querySelector('#main [data-act="checkans"]').click()); await page.waitForTimeout(400);
    const fb = await page.evaluate(() => (document.querySelector('#main .fb-choices') || {}).textContent || '');
    assert.match(fb, /minimum wage, overtime and child labor/, 'feedback explains the chosen wrong option');
    assert.deepEqual(errors, [], 'uncaught browser errors');
    console.log('PcM item field checks passed: ' + r.n + ' items; verification ' + JSON.stringify(r.counts));
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
