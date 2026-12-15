// Phases 3/5 acceptance checks: independent exam integrity and the bank audit records
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const BASE = 'http://127.0.0.1:8765/';
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE + '#exams-full');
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
    const bank = await page.evaluate(() => { const f = ARE.QA.questions(); return { calcOpen: f.filter(x => x.check === 'calculation').length, calcChecked: ARE.E.questions.filter(q => q.type === 'calc' && q.verify).length }; });
    assert.equal(bank.calcOpen, 0, 'every calculation item has been recomputed'); assert.ok(bank.calcChecked >= 28);
    // ---------- NCARB 2026 case-study format (Guidelines effective 2026-10-01): 1–2 resources, per-division caps ----------
    const cf = await page.evaluate(() => { const E = ARE.E, xs = ARE.examCases(), caps = ARE.CASE_CAPS, out = { bad: [], forms: {} };
      xs.forEach(x => { if (x.resources.length < 1 || x.resources.length > 2) out.bad.push(x.id + ' resources ' + x.resources.length);
        x.qs.forEach(q => { const ex = q.ex || []; if (x.resources.length > 0 && ex.length && !ex.every(id => x.resources.some(r => r.id === id))) out.bad.push(q.id + ' cites an exhibit outside its exam case'); if (!E.examEligible(q)) out.bad.push(q.id + ' not eligible'); }); });
      ['pcm','pjm','pa','ppd','pdd','ce'].forEach(d => ['A','B','C','R'].forEach(f => { const F = E.buildForm(d, f), cids = F.ids.slice(F.discrete);
        const wrongDiv = cids.filter(id => E.QMAP[id].div !== d), notX = cids.filter(id => !ARE.EXAM_CASE_OF[id]);
        out.forms[d + f] = [F.ids.length, F.real, cids.length, F.cases.length];
        if (F.ids.length !== F.real) out.bad.push(d + f + ' length ' + F.ids.length);
        if (F.cases.length > caps[d][0] || cids.length > caps[d][1]) out.bad.push(d + f + ' over the case caps');
        if (wrongDiv.length || notX.length) out.bad.push(d + f + ' case items outside division/format: ' + wrongDiv.concat(notX).join(',')); }));
      return out; });
    assert.deepEqual(cf.bad, [], 'exam-format case rules: ' + JSON.stringify(cf.bad.slice(0, 5)));
    // in a timed form, the viewer shows only the exam case's one or two resources
    await page.evaluate(() => { location.hash = '#exams-full'; }); await page.waitForTimeout(300);
    await page.evaluate(() => document.querySelector('[data-act="form"][data-div="ce"][data-form="A"]').click()); await page.waitForTimeout(400);
    const tabs = await page.evaluate(async () => { const S = ARE.H.session(); const k = S.qids.findIndex(id => ARE.E.QMAP[id].case);
      S.i = k; ARE.H.rerender(); await new Promise(r => setTimeout(r, 200)); return { n: document.querySelectorAll('#main .xv-tabs [role="tab"]').length, title: (document.querySelector('#main .xv-head h3') || {}).textContent || '' }; });
    assert.ok(tabs.n >= 1 && tabs.n <= 2, 'timed form shows one or two resources: ' + JSON.stringify(tabs));
    await page.evaluate(() => { const S = ARE.H.session(); S.done = true; ARE.E.saveSession && ARE.E.saveSession(S); });
    // the project page lists its exam-format cases, and one runs with only its own resources
    await page.evaluate(() => { location.hash = '#case-firehall'; }); await page.waitForTimeout(400);
    assert.match(await page.locator('#main').innerText(), /Exam-format case studies \(\d+\)/);
    await page.evaluate(() => document.querySelector('[data-act="xcasestart"][data-timed="0"]').click()); await page.waitForTimeout(400);
    const xt = await page.evaluate(() => ({ n: document.querySelectorAll('#main .xv-tabs [role="tab"]').length, xcase: ARE.H.session().xcase }));
    assert.ok(xt.xcase && xt.n >= 1 && xt.n <= 2, 'exam-format case run shows its own one or two resources: ' + JSON.stringify(xt));
    // ---------- exam-format case batch 1: keys recomputed independently ----------
    const key = await page.evaluate(() => { const o = {}; ['cs-xbh-1','cs-xbh-2','cs-xbh-3','cs-xbc-1','cs-xbt-1','cs-xbt-3','cs-xbf-1','cs-xbf-2','cs-xbe-1','cs-xbe-2','cs-xbw-1','cs-xbs-1'].forEach(id => { const q = ARE.E.QMAP[id]; o[id] = q.opts[q.ans]; }); return o; });
    const num = (s) => Number(String(s).replace(/[^0-9.]/g, ''));
    assert.equal(num(key['cs-xbh-1']), 2.0 * 120 * 150); assert.equal(num(key['cs-xbh-2']), Math.min((120 - 20) * (150 - 10 - 20), 0.7 * 18000));
    assert.equal(num(key['cs-xbh-3']), 36000 / 300); assert.equal(num(key['cs-xbc-1']), Math.round(5020 * 1.4));
    assert.equal(num(key['cs-xbt-1']), 0.40 * 150000 * 0.88 / 110); assert.equal(Math.round(26400 * 24200 / 19800 / 100) * 100, num(key['cs-xbt-3']));
    assert.equal(num(key['cs-xbf-1']), 40 * 12 / 20); assert.match(key['cs-xbf-2'], new RegExp('^' + Math.floor(178.5 / 12) + ' ft 10½ in$'));
    assert.equal(num(key['cs-xbe-1']), 3000 / 15); assert.equal(num(key['cs-xbe-2']), 200 * 0.2);
    assert.equal(num(key['cs-xbw-1']), Math.round(1000 / 19.7) / 1000); assert.equal(num(key['cs-xbs-1']), 90 - 42 - 23.45);
    assert.deepEqual(errors, [], 'uncaught browser errors');
    console.log('exam integrity checks passed');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
