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
    // ---------- case-rec coordinated package (P1-4) ----------
    await page.setViewportSize({ width: 1280, height: 900 });
    const cr = await page.evaluate(() => { const c = ARE.CASES.find(x => x.id === 'case-rec'), E = ARE.E, ids = new Set(c.resources.map(r => r.id));
      const qs = c.questions.filter(q => q.id !== 'cs-rec-4');
      return { ex: c.resources.length, uniqueEx: ids.size === c.resources.length, q: c.questions.length, elig: c.questions.filter(q => E.examEligible(E.QMAP[q.id] || q)).length,
        multi: qs.filter(q => (q.ex || []).length > 1).length, refsOk: qs.every(q => (q.ex || []).every(e => ids.has(e))),
        whyOk: qs.filter(q => q.type === 'mc' || q.type === 'ms').every(q => Array.isArray(q.why) && q.why.length === q.opts.length),
        types: [...new Set(qs.map(q => q.type))].sort(), verified: qs.filter(q => +q.id.split('-').pop() > 4 && q.verify && q.verify.s).length,
        hotKey: (c.questions.find(q => q.id === 'cs-rec-5') || {}).ans,
        k7: (c.questions.find(q => q.id === 'cs-rec-7') || {}).opts[2], k9: (c.questions.find(q => q.id === 'cs-rec-9') || {}).opts[2] }; });
    assert.ok(cr.ex >= 12 && cr.uniqueEx, 'case-rec has at least 12 uniquely numbered exhibits');
    assert.ok(cr.q >= 16 && cr.elig >= 15, 'case-rec has at least 15 eligible items: ' + JSON.stringify(cr));
    assert.ok(cr.multi >= 10, 'at least 10 multi-exhibit items'); assert.ok(cr.refsOk, 'every exhibit reference resolves');
    assert.ok(cr.whyOk, 'every choice explained'); assert.deepEqual(cr.types, ['hot', 'mc', 'ms'], 'official item types only');
    assert.equal(cr.verified, 12, 'every new item carries a verification record');
    // arithmetic recomputed independently of the item text
    assert.equal(Math.ceil((14 * 2 * (6 + 5) + 4 * 2 * (3 + 5)) * 1.10 - 1e-9), 410); assert.equal(cr.k7, '410 lf');
    const ceil = 14 * 12 - (24 + 4 + 6); assert.equal(ceil, 134); assert.equal(`${Math.floor(ceil / 12)} ft ${ceil % 12} in`, cr.k9);
    assert.equal(Math.round((100.00 - 99.20) / 18 * 1000) / 10, 4.4);
    await page.evaluate(() => { location.hash = '#case-rec'; }); await page.waitForTimeout(600);
    t = await page.locator('#main').innerText(); assert.match(t, /Exhibits \(12\)/); assert.match(t, /Construction documents, 90% check before issue/);
    await page.click('[data-act="casestart"][data-id="case-rec"][data-timed="0"]'); await page.waitForTimeout(600);
    for (let i = 0; i < 20; i++) { if (await page.evaluate(() => /parapet detail 4\/A-501/i.test(document.getElementById('main').innerText))) break;
      const nx = await page.$('[data-act="next"]'); if (!nx) break; await nx.click(); await page.waitForTimeout(150); }
    const hs = await page.$('#main .hs[data-hs="gap"]'); assert.ok(hs, 'hotspot item cs-rec-5 reachable in the case run');
    await hs.focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(150);
    assert.ok(await page.evaluate(() => { const g = document.querySelector('#main .hs[data-hs="gap"]'); return g.classList.contains('sel') || g.getAttribute('aria-pressed') === 'true' || g.classList.contains('on'); }), 'hotspot selectable by keyboard');
    // ---------- PDD instruction batches 1–2 (2026-12-12) ----------
    for (const [id, anchors, minWx, minSvg] of [['pdd-sizing', ['pdx-loadpath', 'pdx-mep'], 5, 3], ['pdd-docs', ['pdx-site', 'pdx-changes', 'pdx-access', 'pdx-estimate'], 3, 4], ['pdd-specs', ['pdx-manual', 'pdx-methods', 'pdx-coord'], 2, 2]]) {
      await page.evaluate((h) => { location.hash = '#lesson-' + h; }, id); await page.waitForTimeout(500);
      const r = await page.evaluate((a) => ({ missing: a.filter(x => !document.getElementById(x)), wx: document.querySelectorAll('#main .wx').length,
        svgs: [...document.querySelectorAll('#main figure svg')].filter(s => s.getAttribute('aria-label')).length, unlabeled: [...document.querySelectorAll('#main figure svg')].filter(s => !s.getAttribute('aria-label')).length,
        badLinks: [...document.querySelectorAll('#main a[href^="#lesson-"]')].map(x => x.getAttribute('href').slice(8)).filter(l => !ARE.E.LMAP[l]) }), anchors);
      assert.deepEqual(r.missing, [], id + ' sections'); assert.ok(r.wx >= minWx, id + ' worked examples ' + r.wx); assert.ok(r.svgs >= minSvg && r.unlabeled === 0, id + ' labelled diagrams');
      assert.deepEqual(r.badLinks, [], id + ' cross-links resolve');
      await page.addScriptTag({ content: AXE });
      assert.deepEqual(await page.evaluate(async () => (await axe.run(document.querySelector('#main'), { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } })).violations.map(v => v.id + ':' + v.nodes.length)), [], 'axe on ' + id);
    }
    // ---------- PPD and PDD inventory batch 2 (2026-12-12): eligibility, links, recomputed keys ----------
    {
      const ids = [...Array(22)].map((_, i) => 'q-ppd-b' + String(i + 1).padStart(2, '0')).concat([...Array(21)].map((_, i) => 'q-pdd-c' + String(i + 1).padStart(2, '0')));
      const k = await page.evaluate((ids) => Object.fromEntries(ids.map(id => { const q = ARE.E.QMAP[id]; return [id, q && { key: q.opts[q.ans], ok: ARE.E.examEligible(q) && !!(q.verify && q.verify.s) && !!ARE.E.LMAP[q.lesson] && q.why.length === q.opts.length && !!ARE.QLEVEL[id] }]; })), ids);
      Object.entries(k).forEach(([id, v]) => assert.ok(v && v.ok, id + ' present, eligible, reviewed, linked, explained'));
      const n = (s) => Number(String(s).replace(/[^0-9.]/g, ''));
      assert.equal(n(k['q-ppd-b01'].key), (12000 - 1800 - 360) / 12000);
      assert.match(k['q-ppd-b02'].key, new RegExp('^' + (110 - 30) / 2 + ' ft')); assert.equal((150 - 70) / 2, (110 - 30) / 2);
      assert.equal(n(k['q-ppd-b06'].key), 3 * 9 + 2);
      assert.equal(n(k['q-ppd-b08'].key), Math.round((24 * 900 + 6000) / 0.68 / 100) * 100);
      assert.equal(n(k['q-ppd-b09'].key), 30 * 12 / 12);
      assert.match(k['q-ppd-b12'].key, new RegExp((6 / Math.tan(73 * Math.PI / 180)).toFixed(1)));
      assert.equal(n(k['q-pdd-c02'].key), 1 / (0.25 / 2));
      assert.equal(n(k['q-pdd-c06'].key), 96 + 0.02 * 150);
      assert.equal(n(k['q-pdd-c16'].key), (4 * 750 * 150 + 750 * 40) / 1000);
      assert.equal(n(k['q-pdd-c17'].key), Math.ceil(24 * 12 / 33));
      assert.equal(n(k['q-pdd-c18'].key), Math.ceil(100 * 40 / (120 * 20 * 0.8)));
      assert.equal(n(k['q-pdd-c19'].key), 120 / 8);
    }
    // ---------- inventory batch 3 (2026-12-13): 48 items present, eligible, linked, explained; keys recomputed ----------
    {
      const ids = [...Array(24)].map((_, i) => 'q-ppd-d' + String(i + 1).padStart(2, '0')).concat([...Array(24)].map((_, i) => 'q-pdd-e' + String(i + 1).padStart(2, '0')));
      const k = await page.evaluate((ids) => Object.fromEntries(ids.map(id => { const q = ARE.E.QMAP[id]; return [id, q && { key: q.opts[q.ans], ok: ARE.E.examEligible(q) && !!(q.verify && q.verify.s) && !!ARE.E.LMAP[q.lesson] && q.why.length === q.opts.length && !!ARE.QLEVEL[id] }]; })), ids);
      Object.entries(k).forEach(([id, v]) => assert.ok(v && v.ok, id + ' present, eligible, reviewed, linked, explained'));
      const n = (s) => Number(String(s).replace(/[^0-9.]/g, ''));
      assert.equal(n(k['q-ppd-d01'].key), +(120 * 350 / 43560).toFixed(2)); assert.equal(n(k['q-ppd-d04'].key), 5 * 10);
      assert.equal(n(k['q-ppd-d05'].key), Math.round(300000 / 1300)); assert.equal(n(k['q-ppd-d06'].key), Math.round(20000 * 36 * 0.623 * 0.85 / 1000) * 1000);
      assert.equal(n(k['q-ppd-d08'].key), 10 + 15); assert.equal(n(k['q-ppd-d18'].key), Math.ceil(600 / 25 / 0.85));
      assert.equal(n(k['q-ppd-d21'].key), (200000 + 20 * 10000) - (260000 + 20 * 4000)); assert.equal(n(k['q-ppd-d22'].key), Math.round((40000 / 0.7 - 40000 / 0.75) * 400 / 10000) * 10000);
      assert.equal(n(k['q-ppd-d23'].key), 12 / 1.25); assert.equal(n(k['q-pdd-e09'].key), 96.5 - 92.0);
      assert.equal(n(k['q-pdd-e11'].key), Math.ceil(150 / 7)); assert.equal(n(k['q-pdd-e18'].key), 144 / 600);
      assert.equal(n(k['q-pdd-e19'].key), 40 * 450 / 12000); assert.equal(n(k['q-pdd-e20'].key), Math.round(21600 / (1.08 * 20)));
      assert.equal(n(k['q-pdd-e22'].key), +(0.049 * 240000 / 3000).toFixed(1)); assert.equal(n(k['q-pdd-e24'].key), Math.round(2400 * 28 * 1.1 * 1.08));
    }
    // ---------- exam-format cases batch 2 (2026-12-12) and global ID uniqueness ----------
    {
      const r = await page.evaluate(() => { ARE.examCases(); const ids = {}; (ARE.Q || []).forEach(q => ids[q.id] = (ids[q.id] || 0) + 1); ARE.CASES.forEach(c => c.questions.forEach(q => ids[q.id] = (ids[q.id] || 0) + 1));
        const cs = ['case-xb-river', 'case-xb-elm', 'case-xb-door', 'case-xb-maple'].map(id => ARE.CASES.find(c => c.id === id));
        const key = (id) => { const q = cs.flatMap(c => c.questions).find(x => x.id === id); return Array.isArray(q.ans) ? q.ans.map(i => q.opts[i]) : q.opts[q.ans]; };
        return { dup: Object.entries(ids).filter(([, n]) => n > 1).map(([k]) => k), exam: cs.flatMap(c => c.questions).filter(q => ARE.EXAM_CASE_OF[q.id]).length, res: cs.map(c => c.resources.length),
          k: { r2: key('cs-xbr-2'), k1: key('cs-xbk-1'), k2: key('cs-xbk-2'), d1: key('cs-xbd-1'), m1: key('cs-xbm-1'), m2: key('cs-xbm-2'), m3: key('cs-xbm-3') } }; });
      assert.deepEqual(r.dup, [], 'every question ID is unique across the bank and the cases');
      assert.equal(r.exam, 12, 'all 12 new case items are exam-format'); assert.ok(r.res.every(n => n >= 1 && n <= 2), 'one or two resources per case');
      const n = (s) => Number(String(s).replace(/[^0-9.]/g, ''));
      assert.equal(n(r.k.r2), +(3 * 4.2).toFixed(1)); assert.equal(n(r.k.k1), 156 - 5.5 - 18 - 108 - 2);
      assert.match(r.k.k2, /^40 in × 15 in$/); assert.ok(40 * 15 === 600 && 15 + 3 <= 156 - 5.5 - 18 - 108 - 2);
      assert.deepEqual(r.k.d1, ['D12', 'D15']); assert.equal(n(r.k.m1), (64 - 58) * 18000);
      assert.match(r.k.m2, new RegExp('^' + (0.015 * 18000 * 6500 * 24 / 1e6).toFixed(1))); assert.match(r.k.m3, new RegExp('^A, ' + (0.4 * 5 + 0.3 * 4 + 0.2 * 3 + 0.1 * 4).toFixed(1) + ' against ' + (0.4 * 3 + 0.3 * 3 + 0.2 * 4 + 0.1 * 5).toFixed(1)));
    }
    assert.deepEqual(errors, [], 'uncaught browser errors');
    console.log('pdd division checks passed');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
