// PPD division checks: structural, environmental, MEP, life-safety, lighting, acoustic and cost tools
// against hand-computed values, lesson sections, accessibility and layouts. Later PPD batches extend this file.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const BASE = 'http://127.0.0.1:8765/';
const setv = (page, sel, v) => page.evaluate(([sel, v]) => { const el = document.querySelector(sel); el.value = String(v); el.dispatchEvent(new Event('change', { bubbles: true })); }, [sel, v]);
const txt = (page, k) => page.evaluate(k => document.querySelector(`[data-ppx="${k}"]`).innerText, k);
const LESSONS = ['#lesson-ppd-systems', '#lesson-ppd-envelope', '#lesson-ppd-siting'];
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE + '#dashboard');
    await page.waitForFunction(() => window.ARE && ARE.E && ARE.E.lessons && ARE.PPD);
    // ---------- tributary engine ----------
    const tr = await page.evaluate(() => { const P = ARE.PPD, r = (v) => Math.round(v * 100) / 100; const a = P.trib(P.TDEF), e = P.trib({ ...P.TDEF, pos: 'edge' }), c = P.trib({ ...P.TDEF, pos: 'corner', bx: 24, by: 32 });
      return [a.A, r(a.svc), r(a.svcT), r(a.fac), r(a.facT), r(a.w), r(a.R), r(a.M), r(a.wu), e.A, r(e.svcT), c.A]; });
    assert.deepEqual(tr, [900, 117, 234, 158.4, 316.8, 1.3, 19.5, 146.25, 1.76, 450, 117, 192], 'tributary areas and loads');
    // ---------- system selector ----------
    const sel = await page.evaluate(() => { const r = ARE.PPD.selectSys(30, ['flex', 'thin']); const g = (id) => r.find(x => x.id === id);
      return [r.filter(x => x.fits).map(x => x.id), Math.round(g('steel').depthIn), Math.round(g('pt').depthIn), g('steel').meets, g('pt').meets, ARE.PPD.selectSys(90, []).filter(x => x.fits).length]; });
    assert.deepEqual(sel, [['mt', 'steel', 'owsj', 'pt', 'precast', 'masonry'], 15, 9, ['flex'], ['thin'], 0], 'selector rules');
    // ---------- lesson UI ----------
    await page.evaluate(() => { location.hash = '#lesson-ppd-systems'; }); await page.waitForTimeout(800);
    assert.ok(await page.evaluate(() => ['pps-paths', 'pps-lat', 'pps-dia', 'pps-trib', 'pps-select', 'pps-spans'].every(id => document.getElementById(id))), 'structure sections render');
    let t = await txt(page, 'lp'); assert.match(t, /Floor and roof deck\./);
    await page.evaluate(() => document.querySelector('[data-pplp="mode"][data-v="l"]').click()); await page.waitForTimeout(100);
    t = await txt(page, 'lp'); assert.match(t, /Exterior wall\./, 'lateral mode starts at the wall');
    await page.evaluate(() => document.querySelector('[data-pplp="sel"][data-v="diaph"]').click()); await page.waitForTimeout(100);
    t = await txt(page, 'lp'); assert.match(t, /deep horizontal beams/);
    assert.equal(await page.evaluate(() => document.activeElement && document.activeElement.dataset.v), 'diaph', 'focus kept');
    assert.match(await page.evaluate(() => document.querySelector('[data-ppx="lp"] svg').getAttribute('aria-label')), /lateral load path/);
    t = await txt(page, 'trib'); assert.match(t, /900 (sf|square feet)/); assert.match(t, /234\.0 kips/); assert.match(t, /316\.8 kips/); assert.match(t, /146\.3 kip-ft/);
    await setv(page, '[data-ppt="pos"]', 'corner'); t = await txt(page, 'trib'); assert.match(t, /225 (sf|square feet)/);
    await setv(page, '[data-ppt="floors"]', 4); t = await txt(page, 'trib'); assert.match(t, /4 floors/);
    t = await txt(page, 'sel'); assert.match(t, /6 systems span 30 ft/); assert.match(t, /Steel frame with composite deck/);
    await setv(page, '[data-pps="span"]', 120); t = await txt(page, 'sel'); assert.match(t, /No system here spans this economically/);
    assert.match(await page.locator('#main').innerText(), /Factored per floor = 900 × \(1\.2 × 80 \+ 1\.6 × 50\) = 900 × 176 = 158\.4 kips/);
    // ---------- batch 2: solar geometry, shading, envelope, compactness ----------
    const b2 = await page.evaluate(() => { const P = ARE.PPD, r2 = (v) => Math.round(v * 100) / 100;
      const a = P.solar(42, 172, 12), b = P.solar(42, 355, 12), c = P.solar(42, 264, 14), sh = P.shade({ ...P.SHDEF, day: 'Sep 21', hour: 14, oh: 2 }), e = P.env(P.EDEF);
      const am = P.solar(42, 172, 9), pm = P.solar(42, 172, 15);
      return { jun: [r2(a.decl), r2(a.alt), r2(a.azS)], dec: r2(b.alt), sep: [r2(c.alt), r2(c.az)], sh: [r2(sh.g), r2(sh.prof), r2(sh.hSh), r2(sh.frac)], junFrac: P.shade(P.SHDEF).frac,
        env: [r2(e.Rt), Math.round(e.Uw * 10000) / 10000, Math.round(e.Qwall), Math.round(e.Uavg * 10000) / 10000, Math.round(e.Qmix), Math.round(e.Qwin)], east: P.shade({ ...P.SHDEF, orient: 90, hour: 16 }).state, night: P.shade({ ...P.SHDEF, day: 'Dec 21', hour: 6 }).state,
        sym: [r2(am.alt) === r2(pm.alt), r2(am.az + pm.az)], sv: [P.sv(100, 100, 13, 2).S, P.sv(200, 50, 13, 2).S, P.sv(200, 100, 13, 1).S] }; });
    assert.deepEqual(b2.jun, [23.45, 71.45, 0], 'June noon at 42° N'); assert.equal(b2.dec, 24.55); assert.deepEqual(b2.sep, [39.88, 220.66], 'Sep 21, 2 pm');
    assert.deepEqual(b2.sh, [40.66, 47.77, 2.2, 0.37], 'profile angle and overhang shading'); assert.ok(b2.junFrac >= 0.99, '2.01 ft overhang shades (to rounding) a 6 ft window at June noon: ' + b2.junFrac);
    assert.deepEqual(b2.env, [18.02, 0.0555, 3885, 0.1533, 10731, 8400], 'envelope R, U and heat loss');
    assert.equal(b2.east, 'behind', 'east window in afternoon is self-shaded'); assert.equal(b2.night, 'night');
    assert.deepEqual(b2.sym, [true, 360], 'morning and afternoon positions mirror about south');
    assert.deepEqual(b2.sv, [30400, 33000, 47800], 'envelope areas of the three massings');
    await page.evaluate(() => { location.hash = '#lesson-ppd-envelope'; }); await page.waitForTimeout(800);
    assert.ok(await page.evaluate(() => ['ppe-calc', 'ppe-bridge', 'ppe-shade'].every(id => document.getElementById(id))), 'envelope sections render');
    t = await txt(page, 'env'); assert.match(t, /3,885 Btu\/h/); assert.match(t, /10,731 Btu\/h/);
    await setv(page, '[data-ppe="wwr"]', 20); t = await txt(page, 'env'); assert.match(t, /0\.104/, 'U falls with less glazing');
    t = await txt(page, 'shade'); assert.match(t, /100% of the window shaded/);
    await setv(page, '[data-ppsh="day"]', 'Sep 21'); await setv(page, '[data-ppsh="hour"]', 14); await setv(page, '[data-ppsh="oh"]', 2);
    t = await txt(page, 'shade'); assert.match(t, /37%/); assert.match(t, /Profile angle 47\.8°/);
    await setv(page, '[data-ppsh="fin"]', 1); t = await txt(page, 'shade'); assert.match(t, /Each fin shades 0\.86 ft/);
    assert.match(await page.locator('#main').innerText(), /p ≈ 47\.8°/);
    await page.evaluate(() => { location.hash = '#lesson-ppd-siting'; }); await page.waitForTimeout(700);
    assert.ok(await page.evaluate(() => ['ppsi-climate', 'ppsi-comp', 'ppsi-pass', 'ppsi-cross', 'ppsi-stack', 'ppsi-day'].every(id => document.getElementById(id))), 'climate sections render');
    assert.match(await page.locator('#main').innerText(), /about 57% more/);
    assert.equal(await page.evaluate(() => document.querySelectorAll('#main svg .term, #main svg span').length), 0, 'F-012: no glossary links inside drawings');
    assert.ok(await page.evaluate(() => document.querySelector('#ppsi-day svg').getBBox().width > 300), 'daylight drawing renders');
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
        const small = await page.evaluate(() => [...document.querySelectorAll('[data-ppx] svg')].map(s => Math.round(s.getBoundingClientRect().width)).filter(x => x < 280));
        assert.deepEqual(small, [], `drawings at least 280 px wide at ${w}px on ${r}`); }
    }
    // ---------- PPD instruction batch 1 and analysis items (2026-12-12) ----------
    for (const [id, anchors, minWx, minSvg] of [['ppd-siting', ['ppx-constraints', 'ppx-zoning', 'ppx-storm', 'ppx-config'], 3, 4], ['ppd-integration', ['ppx-estimate', 'ppx-ve'], 2, 1]]) {
      await page.evaluate((h) => { location.hash = '#lesson-' + h; }, id); await page.waitForTimeout(500);
      const r = await page.evaluate((a) => ({ missing: a.filter(x => !document.getElementById(x)), wx: document.querySelectorAll('#main .wx').length,
        svgs: [...document.querySelectorAll('#main figure svg')].filter(s => s.getAttribute('aria-label')).length,
        badLinks: [...document.querySelectorAll('#main a[href^="#lesson-"]')].map(x => x.getAttribute('href').slice(8)).filter(l => !ARE.E.LMAP[l]) }), anchors);
      assert.deepEqual(r.missing, [], id + ' sections'); assert.ok(r.wx >= minWx && r.svgs >= minSvg, id + ' depth ' + JSON.stringify(r)); assert.deepEqual(r.badLinks, [], id + ' cross-links');
    }
    const k = await page.evaluate(() => { const o = {}; ['q-ppd-a01','q-ppd-a05','q-ppd-a06','q-ppd-a10','q-ppd-a13','q-ppd-a15','q-ppd-a16','q-pdd-a02','q-pdd-a04','q-pdd-a05','q-pdd-a13'].forEach(id => { const q = ARE.E.QMAP[id]; o[id] = { key: q.opts[q.ans], elig: ARE.E.examEligible(q), v: q.verify && q.verify.s, lesson: !!ARE.E.LMAP[q.lesson] }; }); return o; });
    Object.entries(k).forEach(([id, v]) => assert.ok(v.elig && v.v && v.lesson, id + ' eligible, reviewed, linked'));
    const n = (s) => Number(String(s).replace(/[^0-9.]/g, ''));
    assert.equal(n(k['q-ppd-a01'].key), (150 - 10 - 50) * (250 - 20 - 25)); assert.equal(n(k['q-ppd-a05'].key), 4 * 0.6 * 12000);
    assert.equal(n(k['q-ppd-a06'].key), Math.round((1.2 * 0.9 + 0.8 * 0.25) / 2 * 8 * 10) / 10); assert.match(k['q-ppd-a10'].key, /38%/);
    assert.match(k['q-ppd-a13'].key, /^A, 3\.95 to 3\.80$/); assert.match(k['q-ppd-a15'].key, new RegExp('\\$' + Math.round(280 * 1.05 / 0.95 * 1.035 ** 3) + '/sf'));
    assert.match(k['q-ppd-a16'].key, new RegExp(String(Math.round((6000 * (1 - 1.04 ** -25) / 0.04 - 80000) / 100) / 10).replace('.', '\\.') + ',?\\d*|13,700'));
    assert.equal(n(k['q-pdd-a02'].key), Math.ceil(40 * 1200 / (5000 * 0.45 * 0.8))); assert.match(k['q-pdd-a04'].key, /^4\.0%/);
    assert.match(k['q-pdd-a05'].key, /93\.80/); assert.match(k['q-pdd-a13'].key, new RegExp(String(Math.round(9066816 * (1.04 ** 1.75 - 1.04) / 1000))));
    /* 2021 IBC frontage increase (Table 506.3.3, 2026-12-13): the pre-2021 equation may appear only when labelled as such */
    const fr = await page.evaluate(() => {
      const all = ARE.E.questions.concat(ARE.CASES.flatMap(c => c.questions)); const y04 = ARE.E.QMAP['q-ppd-y04'];
      const cedar = ARE.CASES.find(c => c.id === 'case-cedar'); const c1 = cedar.questions.find(q => q.id === 'cs-ch-1');
      const txt = (s) => String(s || '');
      const unlabelled = [];
      all.forEach(q => { [q.q, q.explain].concat(q.why || [], q.opts || []).forEach(t => { if (/W\s?\/\s?30|W ÷ 30/.test(txt(t)) && !/pre-2021|through 2018|Older editions/.test(txt(t))) unlabelled.push(q.id); }); });
      const lessons = ARE.E.LESSONS || ARE.LESSONS || []; (Array.isArray(lessons) ? lessons : Object.values(lessons)).forEach(l => { const t = JSON.stringify(l); if (/F\/P − 0\.25\] × W\/30(?![^<]*(pre-2021|through 2018))/.test(t) && !/through 2018|pre-2021/.test(t)) unlabelled.push(l.id); });
      return { f: [ARE.FRONT(27.5, 60), ARE.FRONT(50, 30), ARE.FRONT(40, 25), ARE.FRONT(80, 22), ARE.FRONT(24, 30), ARE.FRONT(60, 19)],
        y04: y04.opts[y04.ans], rev: !!ARE.KEYREV_T['q-ppd-y04'], c1: c1.ans, res: cedar.resources[0].html.includes('Table 506.3.3'), unlabelled, src2: ARE.SRC2 };
    });
    assert.deepEqual(fr.f, [0.25, 0.5, 0.21, 0.5, 0, 0], 'Table 506.3.3 lookup');
    assert.equal(fr.y04, '0.50', 'q-ppd-y04 keyed to the 2021 table'); assert.ok(fr.rev, 'q-ppd-y04 key revision recorded');
    assert.equal(fr.c1, 0.25); assert.ok(fr.res, 'Cedar case gives the table excerpt');
    assert.deepEqual(fr.unlabelled, [], 'pre-2021 frontage equation used without an edition label');
    assert.deepEqual(fr.src2.missed, [], 'review-src2 text corrections all applied');
    assert.deepEqual(errors, [], 'uncaught browser errors');
    console.log('ppd division checks passed');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
