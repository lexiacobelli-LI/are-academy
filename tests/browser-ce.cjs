// CE division checks: payment certification, change mechanisms, workflows, fictional documents
// (later CE tools extend this file), accessibility and layouts.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const BASE = 'http://127.0.0.1:8765/';
const LESSONS = ['#lesson-ce-payapps', '#lesson-ce-changes', '#lesson-ce-admin'];
const setv = (page, sel, v) => page.evaluate(([sel, v]) => { const el = document.querySelector(sel); el.value = String(v); el.dispatchEvent(new Event('change', { bubbles: true })); }, [sel, v]);
const txt = (page, k) => page.evaluate(k => document.querySelector(`[data-cex="${k}"]`).innerText, k);
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE + '#dashboard');
    await page.waitForFunction(() => window.ARE && ARE.E && ARE.E.lessons && ARE.CEX);
    // ---------- payment engine, matched to the fire hall case ----------
    const p = await page.evaluate(() => { const C = ARE.CEX, a = C.pay(C.PDEF), b = C.pay({ ...C.PDEF, storedOk: true }), c = C.pay({ ...C.PDEF, storedOk: true, rS: 5 }), d = C.pay({ ...C.PDEF, redAt: 50, redTo: 5 }), e = C.pay({ ...C.PDEF, prev: 2700000 });
      const key = ARE.CASES.find(x => x.id === 'case-firehall').questions.find(q => q.id === 'cs-fh-1').ans;
      return { a: [a.rev, a.total, a.ret, a.earned, a.due, a.bal], b: [b.total, b.ret, b.earned, b.due], c: c.ret, d: [d.reduced, d.ret, d.due], e: e.due, key }; });
    assert.deepEqual(p.a, [4912000, 2910000, 291000, 2619000, 369000, 2293000], 'application no. 6 excluding stored materials');
    assert.equal(p.a[4], p.key, 'calculator matches the case answer cs-fh-1');
    assert.deepEqual(p.b, [2995000, 299500, 2695500, 445500], 'with qualifying stored materials');
    assert.equal(p.c, 295250, 'separate 5% retainage on stored materials');
    assert.deepEqual(p.d, [true, 145500, 514500], 'retainage reduced to 5% at 50% complete (59.2% here)');
    assert.equal(p.e, -81000, 'over-certified earlier: negative current payment');
    // ---------- lessons and tools ----------
    await page.evaluate(() => { location.hash = '#lesson-ce-payapps'; }); await page.waitForTimeout(800);
    assert.ok(await page.evaluate(() => ['cep-cert', 'cep-flow'].every(id => document.getElementById(id))), 'payment sections render');
    let t = await txt(page, 'pay'); assert.match(t, /\$369,000/); assert.match(t, /stored materials of \$85,000 excluded/);
    await page.evaluate(() => { const c = document.querySelector('[data-cep="storedOk"]'); c.checked = true; c.dispatchEvent(new Event('change', { bubbles: true })); }); await page.waitForTimeout(100);
    t = await txt(page, 'pay'); assert.match(t, /\$445,500/); assert.equal(await page.evaluate(() => document.activeElement.dataset.cep), 'storedOk');
    await setv(page, '[data-cep="prev"]', 2800000); t = await txt(page, 'pay'); assert.match(t, /negative: previous certificates exceed/);
    assert.match(await page.locator('#main').innerText(), /Current payment due = \$2,619,000 − 2,250,000 = \$369,000/);
    await page.evaluate(() => { location.hash = '#lesson-ce-changes'; }); await page.waitForTimeout(800);
    assert.ok(await page.evaluate(() => ['cec-mech', 'cec-flow'].every(id => document.getElementById(id))), 'change sections render');
    const sc = await page.evaluate(() => ARE.CEX.SCEN.map(s => s.ok.every(k => ARE.CEX.MECH[k]) && Object.keys(ARE.CEX.MECH).every(k => s.why[k])));
    assert.ok(sc.length === 7 && sc.every(Boolean), 'every scenario explains every mechanism');
    await page.evaluate(() => document.querySelector('[data-cec="s3"][data-v="co"]').click()); await page.waitForTimeout(100);
    t = await txt(page, 'chg'); assert.match(t, /Not the best fit\. A change order needs agreement on price/); assert.match(t, /Better: Construction change directive/);
    await page.evaluate(() => document.querySelector('[data-cec="s3"][data-v="ccd"]').click()); await page.waitForTimeout(100);
    t = await txt(page, 'chg'); assert.match(t, /Defensible\. Correct: owner and architect sign a directive/);
    assert.match(await page.locator('#main').innerText(), /New contract sum\s+\$4,918,800/);
    assert.equal(await page.evaluate(() => [...document.querySelectorAll('.ce-fic')].length), 2, 'documents labelled fictional');
    await page.evaluate(() => { location.hash = '#lesson-ce-admin'; }); await page.waitForTimeout(800);
    assert.ok(await page.evaluate(() => ['cea-flows', 'cea-rfi', 'cea-sub', 'cea-close'].every(id => document.getElementById(id))), 'admin sections render');
    assert.match(await page.locator('#main').innerText(), /No change in contract sum or time is intended/);
    // ---------- accessibility and layouts ----------
    for (const r of LESSONS) {
      await page.evaluate(h => { location.hash = h; }, r); await page.waitForTimeout(500);
      await page.evaluate(() => Promise.all(document.getAnimations().map(a => a.finished.catch(() => null))));
      await page.addScriptTag({ content: AXE });
      const v = await page.evaluate(async () => (await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } })).violations.map(x => x.id + ': ' + x.nodes.slice(0, 2).map(n => n.target.join(' ')).join(' ; ')));
      assert.deepEqual(v, [], 'axe on ' + r);
    }
    for (const [w, h] of [[820, 1180], [390, 844]]) {
      await page.setViewportSize({ width: w, height: h });
      for (const r of LESSONS) { await page.evaluate(x => { location.hash = x; }, r); await page.waitForTimeout(500);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 4), false, `no sideways page overflow at ${w}px on ${r}`); }
    }
    assert.deepEqual(errors, [], 'uncaught browser errors');
    console.log('ce division checks passed');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
