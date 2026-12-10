// Phases 3/5 acceptance checks: independent exam integrity and the bank audit records
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const BASE = 'http://127.0.0.1:8765/';
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE + '#exams');
    await page.waitForFunction(() => window.ARE && ARE.E && ARE.E.questions && ARE.E.questions.length > 100);
    await page.waitForTimeout(400);
    // start full PcM form A in the exam screen
    await page.evaluate(() => document.querySelector('[data-act="form"][data-div="pcm"][data-form="A"]').click());
    await page.waitForTimeout(500);
    const s0 = await page.evaluate(() => { const s = ARE.H.session(); return { mode: s.mode, n: s.qids.length, order: s.qids.join(',') }; });
    assert.equal(s0.mode, 'exam'); assert.equal(s0.n, 65, 'PcM form has 65 items');
    assert.equal(await page.evaluate(() => ARE.TUTOR.blocked()), true, 'tutor is blocked during an independent exam');
    await page.evaluate(() => { ARE.TUTOR.ask('What is the answer?'); const b = document.querySelector('[data-tutor-open]'); if (b) b.click(); });
    await page.waitForTimeout(200);
    assert.equal(await page.evaluate(() => ARE.TUTOR.open), false, 'tutor cannot be opened or asked during the exam');
    // answer the first item: no feedback, no explanation before submission
    await page.evaluate(() => { const o = document.querySelector('.opt'); if (o) o.click(); });
    await page.waitForTimeout(150);
    const fb = await page.evaluate(() => !!document.querySelector('.fb, .feedback, .explain, .why-list, [data-act="similar"]'));
    assert.equal(fb, false, 'no feedback or explanation shown during the exam');
    // reload: same items, same order, same position
    await page.evaluate(() => { const n = document.querySelector('[data-act="next"]'); n && n.click(); });
    await page.waitForTimeout(150);
    const before = await page.evaluate(() => { const s = ARE.H.session(); return { i: s.i, start: s.start }; });
    await page.reload(); await page.waitForFunction(() => window.ARE && ARE.H && ARE.H.session && ARE.H.session());
    await page.waitForTimeout(400);
    const after = await page.evaluate(() => { const s = ARE.H.session(); return { i: s.i, start: s.start, order: s.qids.join(',') }; });
    assert.equal(after.order, s0.order, 'item order is stable across a reload');
    assert.equal(after.i, before.i, 'position restored'); assert.equal(after.start, before.start, 'clock not restarted');
    // submission needs confirmation and records exactly once
    const nRes = await page.evaluate(() => ARE.E.S.results.length);
    await page.evaluate(() => { const s = ARE.H.session(); s.view = 'summary'; ARE.H.rerender(); });
    await page.waitForTimeout(150);
    await page.evaluate(() => document.querySelector('[data-act="endexam"]').click());
    assert.equal(await page.evaluate(() => ARE.H.session().done), false, 'first click asks for confirmation');
    await page.evaluate(() => { const b = document.querySelector('[data-act="endexam"]'); b.click(); });
    await page.waitForTimeout(300);
    await page.evaluate(() => { const b = document.querySelector('[data-act="endexam"]'); if (b) b.click(); });
    assert.equal(await page.evaluate(() => ARE.E.S.results.length), nRes + 1, 'one result recorded');
    assert.equal(await page.evaluate(() => ARE.TUTOR.blocked()), false, 'tutor available again after submission');
    // bank audit records
    const bank = await page.evaluate(() => { const f = ARE.QA.questions(); return { calcOpen: f.filter(x => x.check === 'calculation').length, calcChecked: ARE.E.questions.filter(q => q.verify && q.verify.s === 'calc-checked').length }; });
    assert.equal(bank.calcOpen, 0, 'every calculation item has been recomputed'); assert.ok(bank.calcChecked >= 28);
    assert.deepEqual(errors, [], 'uncaught browser errors');
    console.log('exam integrity checks passed');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
