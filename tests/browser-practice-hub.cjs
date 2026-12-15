// Practice Exams hub (Platform Refinement 2A, 2026-12-14). Acceptance criteria from PLATFORM-PLAN.md:
// five views; one custom builder carrying every option of the former "Build a quiz" and "Custom practice set";
// old links open the new view; full-length cards show attempts, last and best first-sitting score and the share of
// each form already seen; coverage shows items per objective and how many were seen; history lists every session.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const BASE = 'http://127.0.0.1:8765/';
const axePath = require.resolve('axe-core/axe.min.js');
const VIEWS = { '#exams': ['Adaptive practice', ['#px-quick', '#px-adaptive']], '#exams-custom': ['Custom practice', ['#px-custom']], '#exams-full': ['Full-length exams', ['#px-forms', '#px-ncarb']], '#exams-coverage': ['Coverage', ['#px-coverage', '#px-objcov']], '#exams-history': ['History', ['#px-hist']] };
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE + '#exams'); await page.waitForFunction(() => window.ARE && ARE.E && ARE.P5 && ARE.E.questions.length > 100);
    const go = async (h) => { await page.evaluate(x => { location.hash = x; }, h); await page.waitForTimeout(250); };
    const discard = async () => { await page.evaluate(() => { const b = document.querySelector('[data-act="discard"]'); if (b) b.click(); }); await page.waitForTimeout(150); };

    // 1. five views, each with its tab marked current; exactly one builder; no former builder left
    for (const [h, [tab, ids]] of Object.entries(VIEWS)) {
      await go(h);
      const r = await page.evaluate(() => ({ cur: (document.querySelector('.ptabs a[aria-current="page"]') || {}).textContent, tabs: document.querySelectorAll('.ptabs a').length, txt: document.getElementById('main').innerText, ids: [...document.querySelectorAll('#main [id^="px-"]')].map(e => e.id), builders: document.querySelectorAll('#px-custom, #px-build, #exDiv').length }));
      assert.equal(r.cur, tab, h + ' marks its tab'); assert.equal(r.tabs, 5, 'five views');
      for (const id of ids) assert.ok(r.ids.includes(id.slice(1)), `${h} shows ${id}`);
      assert.doesNotMatch(r.txt, /Build a quiz|Custom practice set/, 'former builders are gone');
      assert.equal(r.builders, h === '#exams-custom' ? 1 : 0, 'one custom builder, only in its view');
      assert.match(r.txt, /original items in the bank/);
    }
    await go('#exams-build'); assert.equal(await page.evaluate(() => location.hash), '#exams', 'an unknown or old view opens the hub');
    await go('#dashboard'); assert.equal(await page.evaluate(() => document.querySelector('.d-quick a[href^="#exams"]').getAttribute('href')), '#exams-history', 'Home "Exam history" opens History');

    // 2. every option of both former builders, plus sections and difficulty
    const P = await page.evaluate(() => {
      const E = ARE.E, R = ARE.R, P5 = ARE.P5, base = { div: 'ppd', scope: '', sel: 'random', lv: 'any', diff: 'any', n: 10, fb: 'now', drills: true };
      const pool = (o) => P5.pool(Object.assign({}, base, o)).map(id => E.QMAP[id]);
      const drillQ = E.questions.find(q => q.type === 'order' || q.type === 'match'), dd = drillQ.div;
      const ppd = ARE.DIV.ppd, ob = ppd.objectives[3];
      const some = pool({}).slice(0, 12); E.S.attempts.push(...some.map((q, i) => ({ q: q.id, ok: i % 2 === 0, d: 1, t: Date.now() - 864e5, m: 'practice', v: 2 }))); E._memo = null;
      E.S.flags[some[3].id] = true;
      const isDrill = q => q.type === 'order' || q.type === 'match';
      return {
        allDivs: new Set(pool({ div: 'all' }).map(q => q.div)).size,
        sec: pool({ scope: 'sec:2' }).every(q => /-2\./.test(q.obj)) && pool({ scope: 'sec:2' }).length > 0,
        obj: pool({ scope: ob.key }).every(q => q.obj === ob.key) && pool({ scope: ob.key }).length > 0,
        lv1: pool({ lv: '1' }).every(q => R.level(q) === 'recall'), lv3: pool({ lv: '3' }).every(q => ['analyze', 'judge'].includes(R.level(q))),
        diff3: pool({ diff: '3' }).length > 0 && pool({ diff: '3' }).every(q => q.diff === 3),
        unseen: pool({ sel: 'unseen' }).every(q => !some.includes(q)) && pool({ sel: 'unseen' }).length === pool({}).length - 12,
        missed: pool({ sel: 'missed' }).length > 0 && pool({ sel: 'missed' }).every(q => E.missedIds().includes(q.id)),
        flagged: pool({ sel: 'flagged' }).map(q => q.id).join() === some[3].id,
        drillsOn: pool({ div: dd }).some(isDrill), drillsOff: !pool({ div: dd, drills: false }).some(isDrill), timedNoDrills: !pool({ div: dd, fb: 'end' }).some(isDrill),
        timedOnlyExamTypes: pool({ div: 'all', fb: 'end' }).every(q => ['mc', 'ms', 'hot', 'calc'].includes(q.type)) };
    });
    for (const [k, v] of Object.entries(P)) assert.ok(k === 'allDivs' ? v === 6 : v, 'builder option: ' + k);

    // 3. the builder through the interface: division change refreshes sections; timed and practice sessions; any count 3–100
    await page.evaluate(() => { delete ARE.E.S.ui.p5b; }); await go('#exams'); await go('#exams-custom');
    await page.selectOption('#px-custom [data-p5="div"]', 'pjm'); await page.waitForTimeout(150);
    assert.ok(await page.evaluate(() => [...document.querySelectorAll('#px-custom [data-p5="scope"] option')].some(o => o.value.startsWith('pjm-'))), 'objectives follow the division');
    await page.selectOption('#px-custom [data-p5="scope"]', 'sec:1'); await page.fill('#px-custom [data-p5="n"]', '12'); await page.press('#px-custom [data-p5="n"]', 'Tab'); await page.waitForTimeout(150);
    await page.selectOption('#px-custom [data-p5="fb"]', 'end'); await page.waitForTimeout(150);
    assert.ok(await page.evaluate(() => document.querySelector('#px-custom [data-p5="drills"]').disabled), 'drills are off in timed sets');
    await page.click('#px-custom [data-act="p5start"]'); await page.waitForTimeout(300);
    let s = await page.evaluate(() => { const s = ARE.H.session(); return { n: s.qids.length, mode: s.mode, limit: s.limit, ok: s.qids.every(id => /^pjm-1\./.test(ARE.E.QMAP[id].obj)) }; });
    assert.deepEqual([s.n, s.mode, s.limit > 0, s.ok], [12, 'exam', true, true], 'timed PjM section-1 set of 12');
    // during a timed set only the hub's first view stays open (exam lock), to resume or discard
    await go('#exams-custom'); assert.equal(await page.evaluate(() => location.hash), '#quiz', 'exam lock holds other views');
    await go('#exams'); await discard(); await go('#exams-custom');
    await page.selectOption('#px-custom [data-p5="div"]', 'all'); await page.selectOption('#px-custom [data-p5="fb"]', 'now'); await page.waitForTimeout(150);
    assert.ok(await page.evaluate(() => document.querySelector('#px-custom [data-p5="scope"]').disabled), 'section choice needs one division');
    await page.selectOption('#px-custom [data-p5="sel"]', 'adaptive'); await page.fill('#px-custom [data-p5="n"]', '37'); await page.press('#px-custom [data-p5="n"]', 'Tab'); await page.waitForTimeout(150);
    await page.click('#px-custom [data-act="p5start"]'); await page.waitForTimeout(300);
    s = await page.evaluate(() => { const s = ARE.H.session(); return { n: s.qids.length, mode: s.mode, divs: new Set(s.qids.map(id => ARE.E.QMAP[id].div)).size }; });
    assert.deepEqual([s.n, s.mode, s.divs > 1], [37, 'practice', true], 'adaptive mixed practice set of 37');
    await go('#exams'); await discard();

    // 4. adaptive view: one click starts an adaptive set in the chosen division
    await page.selectOption('#pxAdaptDiv', 'ce'); await page.click('[data-act="adaptset"][data-n="10"]'); await page.waitForTimeout(300);
    s = await page.evaluate(() => { const s = ARE.H.session(); return { n: s.qids.length, mode: s.mode, ok: s.qids.every(id => ARE.E.QMAP[id].div === 'ce') }; });
    assert.deepEqual([s.n, s.mode, s.ok], [10, 'practice', true], 'adaptive CE set of 10');
    await go('#exams'); await discard();

    // 5. full-length cards: attempts, last, best first sitting (retakes excluded), share already seen
    await page.evaluate(() => { const E = ARE.E, t = Date.now(), A = E.buildForm('pcm', 'A');
      E.S.results.push({ t: t - 5e8, mode: 'exam', div: 'pcm', form: 'A', correct: 39, n: 65, title: 'PcM practice exam · Form A', dur: 9e6 },
        { t: t - 4e8, mode: 'exam', div: 'pcm', form: 'B', correct: 46, n: 65, title: 'PcM practice exam · Form B', dur: 9e6 },
        { t: t - 3e8, mode: 'exam', div: 'pcm', form: 'A', correct: 60, n: 65, title: 'PcM practice exam · Form A', dur: 9e6 });
      A.ids.slice(0, Math.floor(A.ids.length / 2)).forEach(id => E.S.attempts.push({ q: id, ok: true, d: 1, t: t - 3e8, m: 'exam', v: 2 })); E._memo = null; E.save(); });
    await go('#exams-full');
    const card = await page.evaluate(() => { const c = [...document.querySelectorAll('#px-forms .fx-card')].find(x => /PcM/.test(x.querySelector('h3').textContent)); const v = [...c.querySelectorAll('.fx-sum dd')].map(d => d.textContent);
      const rowA = [...c.querySelectorAll('.fx-forms tbody tr')][0].innerText; return { v, rowA, n: document.querySelectorAll('#px-forms .fx-card').length, ov: (document.getElementById('px-forms').innerText.match(/Shared stand-alone questions|share no stand-alone questions/g) || []).length }; });
    assert.equal(card.n, 6); assert.equal(card.ov, 6, 'each card states its overlap');
    assert.deepEqual(card.v, ['3', '92%', '71%'], 'attempts, last score, best first sitting (Form B; the Form A retake is excluded)');
    assert.match(card.rowA, /Form A\s+(49|50)%\s+2/, 'Form A: half already seen, two attempts');

    // 6. coverage by objective and 7. history of every session
    await go('#exams-coverage');
    const cov = await page.evaluate(() => { const d = [...document.querySelectorAll('#px-objcov details')]; d[0].open = true; return { n: d.length, sum: d[0].querySelector('summary').innerText, rows: d[0].querySelectorAll('tbody tr').length, obj: ARE.DIV.pcm.objectives.length }; });
    assert.equal(cov.n, 6); assert.equal(cov.rows, cov.obj, 'one row per objective'); assert.match(cov.sum, /PcM\s+\d+ of \d+ seen/); assert.doesNotMatch(cov.sum, /^PcM\s+0 of/, 'seen items are counted');
    await page.evaluate(() => { for (let i = 0; i < 40; i++) ARE.E.S.results.push({ t: Date.now() - i * 6e7, mode: i % 2 ? 'practice' : 'review', title: 'Seeded session ' + i, correct: 5, n: 10, dur: 6e5 }); ARE.E.save(); });
    await go('#exams-history');
    const hist = await page.evaluate(() => ({ rows: document.querySelectorAll('#px-hist tbody tr').length, n: ARE.E.S.results.length, head: document.querySelector('#px-hist h2').innerText }));
    assert.equal(hist.rows, hist.n, 'History lists every session'); assert.match(hist.head, new RegExp(hist.n + ' sessions'));

    // 8. contrast in every view, light and dark; no sideways scrolling on a phone
    for (const scheme of ['light', 'dark']) for (const [w, h] of [[1280, 900], [390, 844]]) {
      await page.emulateMedia({ colorScheme: scheme }); await page.setViewportSize({ width: w, height: h });
      for (const v of Object.keys(VIEWS)) {
        await go(v); await page.evaluate(() => document.querySelectorAll('#main details').forEach(d => { d.open = true; }));
        if (!(await page.evaluate(() => !!window.axe))) await page.addScriptTag({ path: axePath });
        const bad = await page.evaluate(async () => (await axe.run(document.getElementById('main'), { runOnly: ['color-contrast'] })).violations.flatMap(x => x.nodes.map(n => n.target.join(' '))));
        assert.deepEqual(bad, [], `${v} ${w}px ${scheme}: contrast`);
        if (w === 390) assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${v} fits a phone`);
      }
    }
    assert.deepEqual(errors, [], 'no browser errors');
    console.log('practice hub checks passed: 5 views, builder options, full-length cards, coverage, history, contrast');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
