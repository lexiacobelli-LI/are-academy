// PDD division checks: construction detail library and control-layer viewer (and later PDD tools),
// lesson sections, accessibility and layouts. Later PDD batches extend this file.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const BASE = 'http://127.0.0.1:8765/';
const LESSONS = ['#lesson-pdd-envelope', '#lesson-pdd-roofing'];
const txt = (page) => page.evaluate(() => document.querySelector('[data-pdx="viewer"]').innerText);
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE + '#dashboard');
    await page.waitForFunction(() => window.ARE && ARE.E && ARE.E.lessons && ARE.PDD);
    // ---------- every detail renders, intended and with each failure, with every category present somewhere ----------
    const lib = await page.evaluate(() => { const P = ARE.PDD, out = {}, cats = new Set();
      Object.keys(P.DETAILS).forEach(id => { const d = P.DETAILS[id], none = new Set(); const base = P.detailSvg(id, none, null, 't');
        const div = document.createElement('div'); div.innerHTML = base; [...div.querySelectorAll('.pd-l')].forEach(g => cats.add([...g.classList].find(c => c !== 'pd-l').slice(3)));
        out[id] = { ok: /<svg/.test(base), labels: div.querySelectorAll('.pd-lbl').length, fails: Object.keys(d.fails).map(f => { const h = P.detailSvg(id, none, f, 't'); return h !== base && /Failure shown/.test(h); }), ill: /Illustrative detail/.test(base) }; });
      return { out, cats: [...cats].sort() }; });
    Object.entries(lib.out).forEach(([id, r]) => { assert.ok(r.ok && r.ill, id + ' renders with the illustrative label'); assert.ok(r.labels >= 8, id + ' has component labels'); assert.ok(r.fails.every(Boolean), id + ': every failure changes the drawing'); });
    assert.deepEqual(lib.cats, ['air', 'base', 'drain', 'fast', 'fire', 'struct', 'thermal', 'vapour', 'water'], 'all eight control and component categories appear');
    assert.equal(Object.values(lib.out).reduce((a, r) => a + r.fails.length, 0), 18, '18 failure scenarios across 4 details');
    // ---------- viewer in the lesson ----------
    await page.evaluate(() => { location.hash = '#lesson-pdd-envelope'; }); await page.waitForTimeout(800);
    assert.ok(await page.evaluate(() => ['pde-trace', 'pde-key'].every(id => document.getElementById(id))), 'envelope sections render');
    let t = await txt(page); assert.match(t, /Floor line/); assert.match(t, /Intended detail: each control layer is continuous/);
    const count = (c) => page.evaluate(c => document.querySelectorAll(`[data-pdx="viewer"] .pd-${c}`).length, c);
    assert.ok(await count('water') > 0);
    await page.evaluate(() => { const c = document.querySelector('[data-pdl="water"]'); c.checked = false; c.dispatchEvent(new Event('change', { bubbles: true })); }); await page.waitForTimeout(100);
    assert.equal(await count('water'), 0, 'water layer hidden'); assert.ok(await count('air') > 0, 'air layer still shown');
    assert.equal(await page.evaluate(() => document.activeElement && document.activeElement.dataset.pdl), 'water', 'focus kept on the toggle');
    assert.match(await page.evaluate(() => document.querySelector('[data-pdx="viewer"] svg').getAttribute('aria-label')), /^(?!.*water control).*air control/, 'aria-label lists only visible layers');
    await page.evaluate(() => { const c = document.querySelector('[data-pdl="water"]'); c.checked = true; c.dispatchEvent(new Event('change', { bubbles: true })); }); await page.waitForTimeout(100);
    await page.evaluate(() => document.querySelector('[data-pdf="air"]').click()); await page.waitForTimeout(100);
    t = await txt(page); assert.match(t, /Air barrier broken at the slab edge\. Air leaks/); assert.match(t, /Remedy: Bridge the slab edge/);
    assert.equal(await page.evaluate(() => document.querySelector('[data-pdf="air"]').getAttribute('aria-pressed')), 'true');
    await page.evaluate(() => { const s = document.querySelector('[data-pdv="d"]'); s.value = 'sill'; s.dispatchEvent(new Event('change', { bubbles: true })); }); await page.waitForTimeout(100);
    t = await txt(page); assert.match(t, /Window sill/); assert.match(t, /Intended detail/, 'changing detail clears the failure');
    await page.evaluate(() => { location.hash = '#lesson-pdd-roofing'; }); await page.waitForTimeout(800);
    assert.ok(await page.evaluate(() => !!document.getElementById('pdr-trans')), 'roofing section renders');
    t = await txt(page); assert.match(t, /Parapet: wall to low-slope roof/, 'roofing lesson opens on the parapet');
    assert.equal(await page.evaluate(() => document.querySelectorAll('#main svg .term, #main svg span').length), 0, 'no glossary links inside drawings');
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
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 4), false, `no sideways page overflow at ${w}px on ${r}`);
        const wd = await page.evaluate(() => Math.round(document.querySelector('[data-pdx] svg').getBoundingClientRect().width));
        assert.ok(wd >= 600, `detail drawn at least 600 px wide (scrolls sideways on phones) at ${w}px: ${wd}`); }
    }
    assert.deepEqual(errors, [], 'uncaught browser errors');
    console.log('pdd division checks passed');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
