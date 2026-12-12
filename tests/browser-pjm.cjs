// PjM division checks: CPM simulator, earned value, budget simulator (against hand-computed values),
// lesson sections, accessibility and phone layout. Later PjM batches extend this file.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const BASE = 'http://127.0.0.1:8765/';
const setv = (page, sel, v) => page.evaluate(([sel, v]) => { const el = document.querySelector(sel); el.value = String(v); el.dispatchEvent(new Event('change', { bubbles: true })); }, [sel, v]);
const txt = (page, k) => page.evaluate(k => document.querySelector(`[data-pjx="${k}"]`).innerText, k);
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE + '#dashboard');
    await page.waitForFunction(() => window.ARE && ARE.E && ARE.E.lessons && ARE.PJ);
    // ---------- CPM engine ----------
    const c = await page.evaluate(() => { const r = ARE.PJ.cpm(ARE.PJ.NET); return { T: r.T, crit: r.critical, f: Object.fromEntries(Object.entries(r.r).map(([k, v]) => [k, [v.es, v.ef, v.ls, v.lf, v.tf, v.ff]])) }; });
    assert.equal(c.T, 12); assert.deepEqual(c.crit, ['A–B–F–G']);
    assert.deepEqual(c.f, { A: [0, 2, 0, 2, 0, 0], B: [2, 7, 2, 7, 0, 0], C: [2, 6, 3, 7, 1, 1], E: [2, 4, 5, 7, 3, 3], F: [7, 8, 7, 8, 0, 0], G: [8, 12, 8, 12, 0, 0], H: [8, 9, 9, 10, 1, 0], I: [9, 11, 10, 12, 1, 1] }, 'forward/backward pass, total and free float');
    // ---------- CPM simulator in the lesson ----------
    await page.evaluate(() => { location.hash = '#lesson-pjm-schedule'; }); await page.waitForTimeout(700);
    assert.ok(await page.evaluate(() => ['pjs-network', 'pjs-change', 'pjs-ev'].every(id => document.getElementById(id)) && document.querySelector('[data-pjx="cpm"] svg.pj-net') && document.querySelector('[data-pjx="cpm"] svg.pj-gantt')), 'schedule lesson: sections, network and Gantt render');
    await setv(page, '[data-pjd="B"]', 7); await setv(page, '[data-pjd="C"]', 5);
    let t = await txt(page, 'cpm'); assert.match(t, /14 weeks/); assert.match(t, /grew by 2 weeks|shrank|did not change/, 'explains the change: ' + t.slice(0, 300));
    await page.evaluate(() => document.querySelector('[data-pjreset="cpm"]').click()); await page.waitForTimeout(100);
    await setv(page, '[data-pjd="E"]', 6); t = await txt(page, 'cpm');
    assert.match(t, /A–E–F–G/, 'E becomes critical when it outgrows its 3 weeks of float'); assert.match(t, /13 weeks/); assert.match(t, /grew by 1 week/);
    await setv(page, '[data-pjd="E"]', -4); t = await txt(page, 'cpm'); assert.match(t, /12 weeks/, 'negative duration treated as zero');
    await setv(page, '[data-pjd="H"]', 2); t = await txt(page, 'cpm'); assert.match(t, /A–B–F–G and A–B–F–H–I/, 'two critical paths reported'); assert.match(t, /More than one path is critical/);
    // ---------- earned value ----------
    t = await txt(page, 'ev');
    for (const s of ['$33,660', '$27,540', '−$9,180', '−$6,120', '0.75', '0.82', '$81,600', '$70,380', '$91,573']) assert.ok(t.includes(s), 'EV shows ' + s);
    await setv(page, '[data-pjev="ac"]', 0); t = await txt(page, 'ev'); assert.match(t, /Enter a cost to date/, 'zero actual cost handled');
    await setv(page, '[data-pjev="pp"]', 150); assert.equal(await page.evaluate(() => document.querySelector('[data-pjev="pp"]').value), '100', 'percent capped at 100');
    // ---------- budget simulator ----------
    await page.evaluate(() => { location.hash = '#lesson-pjm-delivery-docs'; }); await page.waitForTimeout(700);
    t = await txt(page, 'budget');
    assert.ok(t.includes('510 h') && t.includes('$120 blended') && t.includes('$180,000') && t.includes('$153,000') && /labor budget\s*\$61,200/.test(t) && /Difference\s*\$0/.test(t), 'budget defaults: ' + t.slice(0, 900));
    await setv(page, '[data-pjb="cont"]', 10); t = await txt(page, 'budget');
    assert.ok(t.includes('$6,120') && /−\$6,120/.test(t) && /does not fit/.test(t), 'contingency 10% of labor shows a shortfall: ' + t.slice(0, 500));
    await setv(page, '[data-pjsh="0"]', 0); t = await txt(page, 'budget'); assert.ok(t.includes('480 h'), 'hours update');
    await setv(page, '[data-pjb="share"]', 150); assert.equal(await page.evaluate(() => document.querySelector('[data-pjb="share"]').value), '100', 'phase share capped at 100%');
    // corrected cost-rate teaching (finding F-007)
    const f7 = await page.evaluate(() => ({ lesson: /blended <strong>cost rate<\/strong>/.test(ARE.E.LMAP['pjm-schedule'].body), formula: ARE.E.LMAP['pjm-schedule'].formulas.some(f => /cost rate/.test(f.f)), caseLabel: /Blended labor cost rate/.test(ARE.CASES.find(c => c.id === 'case-clinic').resources.find(r => r.id === 'EX-07').html) }));
    assert.deepEqual(f7, { lesson: true, formula: true, caseLabel: true }, 'hours are computed with cost rates after profit');
    // ---------- batch 2: delivery comparison, contract map, QA/QC, change process ----------
    await page.evaluate(() => { location.hash = '#lesson-pjm-agreements'; }); await page.waitForTimeout(700);
    t = await txt(page, 'dm'); assert.match(t, /Design-bid-build/); assert.match(t, /CM at risk/); assert.match(t, /No method is best in general/);
    await page.evaluate(() => { const s = document.querySelector('[data-pjdm="b"]'); s.value = 'db'; s.dispatchEvent(new Event('change', { bubbles: true })); }); await page.waitForTimeout(150);
    t = await txt(page, 'dm'); assert.match(t, /architect's client is usually the design-builder/, 'comparison updates to design-build');
    assert.match(await page.evaluate(() => document.querySelectorAll('[data-pjx="dm"] svg')[1].getAttribute('aria-label')), /Owner–Design-builder/, 'relationship diagram follows the selection');
    for (const [l, ids] of [['pjm-contracts', ['pjc-map', 'pjc-fig']], ['pjm-quality', ['pjq-cycle', 'pjq-fig']], ['pjm-changes', ['pjch-flow', 'pjch-fig']], ['pjm-agreements', ['pjag-why']]]) {
      await page.evaluate(h => { location.hash = '#lesson-' + h; }, l); await page.waitForTimeout(500);
      assert.ok(await page.evaluate(ids => ids.every(id => document.getElementById(id)), ids), l + ' new sections render');
    }
    await page.evaluate(() => { location.hash = '#lesson-pjm-changes'; }); await page.waitForTimeout(500);
    assert.match(await page.locator('#main').innerText(), /Fee = \$16,941 \+ \$6,600 = \$23,541/, 'scope-change pricing example');
    // ---------- Harbourview case: 12 coordinated exhibits ----------
    const cs = await page.evaluate(() => { const c = ARE.CASES.find(x => x.id === 'case-clinic');
      return { ids: c.resources.map(r => r.id), q: c.questions.map(q => q.id), ex: c.questions.map(q => q.ex || []), keys: c.questions.slice(0, 5).map(q => q.ans),
        html: c.resources.map(r => r.html || '').join(' ') }; });
    assert.deepStrictEqual(cs.ids, Array.from({ length: 12 }, (_, i) => 'EX-' + String(i + 1).padStart(2, '0')), 'exhibits EX-01..EX-12 in order');
    assert.deepStrictEqual(cs.q.slice(0, 5), ['cs-cl-1', 'cs-cl-2', 'cs-cl-3', 'cs-cl-4', 'cs-cl-5'], 'existing question ids kept first');
    assert.deepStrictEqual(cs.keys, [61200, 510, 0.75, 81600, 1], 'existing keys unchanged');
    assert.strictEqual(cs.q.length, 12);
    cs.ex.forEach((e, i) => { assert.ok(e.length >= 1 && e.every(x => cs.ids.includes(x)), cs.q[i] + ' cites real exhibits'); });
    assert.ok(cs.ex.slice(5).filter(e => e.length >= 2).length >= 5, 'multi-document questions');
    for (const v of ['$240,000', '$61,200', '$36,720', '$6,000', '$42,000', '$18,000']) assert.ok(cs.html.includes(v), 'exhibit figure ' + v);
    // recompute the new answers from the same data the exhibits use
    const chk = await page.evaluate(() => { const P = ARE.PJ; const n = P.NET.map(a => ({ ...a, d: a.id === 'B' ? 7 : a.d }));
      const T = P.cpm(n).T;
      return { finish: P.START_WEEK - 1 + T, staffH: P.STAFF.reduce((a, x) => a + x[1], 0), staffC: P.STAFF.reduce((a, x) => a + x[1] * x[2], 0) }; });
    assert.strictEqual(chk.finish, 22, 'pharmacy delay finishes week 22 (cs-cl-6)');
    assert.strictEqual(chk.staffH, 510); assert.strictEqual(chk.staffC, 61200);
    assert.strictEqual(Math.round(120 * 120 / 0.85 + 6000 * 1.1), 23541, 'cs-cl-7');
    assert.strictEqual(Math.round(27540 / (36720 - 60 * 120) * 100) / 100, 0.93, 'cs-cl-8');
    assert.strictEqual(18 * 200 + 96 * 140 + 120 * 110 + 72 * 90, 36720, 'AC by role');
    await page.evaluate(() => { location.hash = '#case-clinic'; }); await page.waitForTimeout(700);
    const caseTxt = await page.locator('#main').textContent();
    assert.match(caseTxt, /EX-12/); assert.match(caseTxt, /Quality documents/);
    // ---------- accessibility and phone layout ----------
    for (const r of ['#lesson-pjm-schedule', '#lesson-pjm-delivery-docs', '#lesson-pjm-contracts', '#lesson-pjm-quality', '#lesson-pjm-changes', '#lesson-pjm-agreements']) {
      await page.evaluate(h => { location.hash = h; }, r); await page.waitForTimeout(500);
      await page.evaluate(() => Promise.all(document.getAnimations().map(a => a.finished.catch(() => null))));
      await page.addScriptTag({ content: AXE });
      const v = await page.evaluate(async () => (await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } })).violations.map(x => x.id + ': ' + x.nodes.slice(0, 2).map(n => n.target.join(' ')).join(' ; ')));
      assert.deepEqual(v, [], 'axe on ' + r);
    }
    await page.setViewportSize({ width: 390, height: 844 }); await page.evaluate(() => { location.hash = '#lesson-pjm-schedule'; }); await page.waitForTimeout(600);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 4), false, 'no sideways page overflow on a phone');
    // ---------- contract relationship library (2026-12-12) ----------
    const lib = await page.evaluate(() => { const E = ARE.E, ids = ['q-pjm-r01','q-pjm-r02','q-pjm-r03','q-pjm-r04','q-pjm-r05','q-pjm-r06','q-pjm-r07','q-pjm-r08','q-pjm-r09'];
      const qs = ids.map(id => E.QMAP[id]); const L = ARE.LESSONS.find(l => l.id === 'pjm-contracts');
      return { found: qs.filter(Boolean).length, elig: qs.filter(q => q && E.examEligible(q)).length, src: qs.filter(q => q && q.verify && q.verify.s === 'source' && /§/.test(q.verify.loc)).length,
        whyOk: qs.filter(q => q && (q.type === 'mc' || q.type === 'ms')).every(q => q.why.length === q.opts.length),
        hotKeys: qs.filter(q => q && q.type === 'hot').every(q => new RegExp('data-hs="' + q.ans + '"').test(q.svg)),
        tips: (L.diagram.match(/class="tip"/g) || []).length, panels: (L.diagram.match(/Design-bid-build|CM at risk|Design-build/g) || []).length }; });
    assert.equal(lib.found, 9); assert.equal(lib.elig, 9, 'library items eligible'); assert.equal(lib.src, 9, 'library items cite a section');
    assert.ok(lib.whyOk && lib.hotKeys, 'rationales and hotspot keys'); assert.ok(lib.tips >= 15 && lib.panels >= 3, 'diagram has three panels with tappable lines');
    await page.evaluate(() => { location.hash = '#lesson-pjm-contracts'; }); await page.waitForTimeout(600);
    t = await page.locator('#main').innerText(); assert.match(t, /The AIA document on each line/); assert.match(t, /A141 §3\.1\.4/);
    await page.locator('#s-fig .tip').first().click(); await page.waitForTimeout(150);
    assert.ok((await page.locator('#main').innerText()).includes('B101'), 'diagram tip text shown');
    await page.addScriptTag({ content: AXE });
    assert.deepEqual(await page.evaluate(async () => (await axe.run(document.querySelector('#s-fig'), { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } })).violations.map(v => v.id)), [], 'axe on the library diagram');
    await page.evaluate(() => ARE.H.startSession({ qids: ['q-pjm-r09'], mode: 'practice', title: 'Library check' })); await page.waitForTimeout(500);
    const hs = await page.$('#main .hs[data-hs="db-own-db"]'); assert.ok(hs, 'design-build hotspot rendered');
    await hs.focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(150);
    assert.ok(await page.evaluate(() => document.querySelector('#main .hs[data-hs="db-own-db"]').classList.contains('sel')), 'hotspot line selectable by keyboard');
    assert.deepEqual(errors, [], 'uncaught browser errors');
    console.log('pjm division checks passed');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
