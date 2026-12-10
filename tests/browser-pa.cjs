// PA division checks: development capacity, grading and slope tools (against hand-computed values),
// lesson sections, accessibility and phone/tablet layout. Later PA batches extend this file.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const BASE = 'http://127.0.0.1:8765/';
const setv = (page, sel, v) => page.evaluate(([sel, v]) => { const el = document.querySelector(sel); el.value = String(v); el.dispatchEvent(new Event('change', { bubbles: true })); }, [sel, v]);
const txt = (page, k) => page.evaluate(k => document.querySelector(`[data-pax="${k}"]`).innerText, k);
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE + '#dashboard');
    await page.waitForFunction(() => window.ARE && ARE.E && ARE.E.lessons && ARE.PA);
    // ---------- capacity engine: Maple Street library lot ----------
    const z = await page.evaluate(() => { const r = ARE.PA.zone(ARE.PA.ZDEF); return [r.lot, r.env, r.covMax, r.fpMax, r.floors, r.farMax, r.bulkMax, r.gfaMax, r.gov, r.gfaPark, r.spacesMax, r.pSp, r.checks.map(c => c[1])]; });
    assert.deepEqual(z, [33000, 19800, 13200, 13200, 2, 24750, 26400, 24750, 'floor area ratio', 19800, 83, 39, [true, true, true, true]], 'library lot capacity');
    const z2 = await page.evaluate(() => { const r = ARE.PA.zone({ ...ARE.PA.ZDEF, w: 120, d: 200, front: 20, side: 10, rear: 25, cov: 60, far: 2, hft: 55, stories: 0, ftf: 13, park: 0 }); return [r.env, r.fpMax, r.floors, r.gfaMax, r.gov]; });
    assert.deepEqual(z2, [15500, 14400, 4, 48000, 'floor area ratio'], 'deep-pa worked zoning check reproduced');
    const z3 = await page.evaluate(() => { const r = ARE.PA.zone({ ...ARE.PA.ZDEF, w: 120, d: 200, front: 25, side: 10, rear: 20, cov: 40, far: 1.5, hft: 39, stories: 3, ftf: 13, park: 0 }); return [r.fpMax, r.floors, r.gfaMax, r.gov]; });
    assert.deepEqual(z3, [9600, 3, 28800, 'lot coverage × stories'], 'lesson worked example: height governs at 28,800 sf');
    const z4 = await page.evaluate(() => ARE.PA.zone({ ...ARE.PA.ZDEF, front: 200, rear: 30 }).gfaMax);
    assert.equal(z4, 0, 'setbacks that exceed the lot leave nothing buildable');
    // ---------- slope, routes, pad ----------
    const g = await page.evaluate(() => { const P = ARE.PA; const s = P.slope('A', 'B'); return { ab: [s.run, Math.round(s.rise * 1000) / 1000, Math.round(s.pct * 100) / 100], walk: P.route(33, 55).cls, ramp: [P.route(39, 55).cls, P.route(39, 55).runs, P.route(39, 55).rails], steep: P.route(30, 20).cls, small: [P.route(6, 8).cls, P.route(6, 8).rails], pad: (({ cut, fill, mean }) => [cut, fill, mean].map(v => Math.round(v * 10000) / 10000))(P.pad(101.5)), grade: [Math.round(P.grade().pct * 100) / 100, Math.round(P.grade().deg * 10) / 10] }; });
    assert.deepEqual(g.ab, [55, 1.375, 2.5], 'A to B: 55 ft, 1.375 ft, 2.5%');
    assert.equal(g.walk, 'walk', '33 in over 55 ft is exactly 1:20, a walking surface');
    assert.deepEqual(g.ramp, ['ramp', 2, true], '39 in over 55 ft: ramp, two runs, handrails');
    assert.equal(g.steep, 'steep', '30 in over 20 ft is steeper than 1:12');
    assert.deepEqual(g.small, ['ramp', false], 'a 6 in ramp rise needs no handrails');
    assert.deepEqual(g.pad, [2, 1.875, 101.5625], 'pad cut and fill');
    assert.deepEqual(g.grade, [2.69, 21.8], 'steepest slope and direction');
    // ---------- tools in the lessons ----------
    await page.evaluate(() => { location.hash = '#lesson-pa-zoning'; }); await page.waitForTimeout(700);
    assert.ok(await page.evaluate(() => ['paz-rules', 'paz-capacity', 'paz-fig', 'paz-far'].every(id => document.getElementById(id))), 'zoning lesson sections render');
    let t = await txt(page, 'zone');
    assert.match(t, /24,750 sf, governed by floor area ratio/); assert.match(t, /19,800 sf: parking governs/);
    assert.match(await page.locator('#main').innerText(), /Schematic study: not a construction document|Zoning \(land use\)/);
    await setv(page, '[data-paz="pst"]', 3); t = await txt(page, 'zone'); assert.match(t, /Does not meet: Stories within height limit/);
    await setv(page, '[data-paz="cov"]', 30); t = await txt(page, 'zone'); assert.match(t, /9,900 sf \(coverage governs\)/);
    await page.evaluate(() => document.querySelector('[data-pazreset]').click()); await page.waitForTimeout(100);
    t = await txt(page, 'zone'); assert.match(t, /13,200 sf \(coverage governs\)/, 'reset restores defaults');
    await page.evaluate(() => { location.hash = '#lesson-pa-site'; }); await page.waitForTimeout(700);
    assert.ok(await page.evaluate(() => ['pas-contours', 'pas-grading', 'pas-drainage', 'pas-sec'].every(id => document.getElementById(id))), 'site lesson sections render');
    t = await txt(page, 'grade'); assert.match(t, /2\.50%/); assert.match(t, /Walking surface/); assert.match(t, /Deepest cut 2\.00 ft; deepest fill 1\.88 ft/);
    await setv(page, '[data-pag="b"]', 'D'); t = await txt(page, 'grade'); assert.match(t, /\+5\.55 ft/, 'A to D rise');
    await setv(page, '[data-pag="rise"]', 39); t = await txt(page, 'grade'); assert.match(t, /2 runs/);
    assert.equal(await page.evaluate(() => document.activeElement && document.activeElement.dataset.pag), 'rise', 'focus kept after re-render');
    assert.match(await page.locator('#main').innerText(), /33 ÷ 660 = 5\.0% \(1:20\)/);
    // ---------- accessibility and layouts ----------
    for (const r of ['#lesson-pa-zoning', '#lesson-pa-site']) {
      await page.evaluate(h => { location.hash = h; }, r); await page.waitForTimeout(500);
      await page.evaluate(() => Promise.all(document.getAnimations().map(a => a.finished.catch(() => null))));
      await page.addScriptTag({ content: AXE });
      const v = await page.evaluate(async () => (await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } })).violations.map(x => x.id + ': ' + x.nodes.slice(0, 2).map(n => n.target.join(' ')).join(' ; ')));
      assert.deepEqual(v, [], 'axe on ' + r);
    }
    for (const [w, h] of [[820, 1180], [390, 844]]) {
      await page.setViewportSize({ width: w, height: h });
      for (const r of ['#lesson-pa-zoning', '#lesson-pa-site']) { await page.evaluate(x => { location.hash = x; }, r); await page.waitForTimeout(500);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 4), false, `no sideways page overflow at ${w}px on ${r}`);
        const small = await page.evaluate(() => [...document.querySelectorAll("[data-pax] svg")].map(s => s.getBoundingClientRect().width).filter(x => x < 280));
        assert.deepEqual(small, [], `drawings at least 280 px wide at ${w}px`); }
    }
    assert.deepEqual(errors, [], 'uncaught browser errors');
    console.log('pa division checks passed');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
