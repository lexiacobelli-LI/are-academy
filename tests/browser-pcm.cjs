// PcM final-sprint checks: guarded formula module, firm and cash simulators against hand-computed
// values (FORMULA-AUDIT.md), lesson sections, accessibility and layouts. Later PcM batches extend this file.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const BASE = 'http://127.0.0.1:8765/';
const LESSONS = ['#lesson-pcm-finance'];
const setv = (page, sel, v) => page.evaluate(([sel, v]) => { const el = document.querySelector(sel); el.value = String(v); el.dispatchEvent(new Event('change', { bubbles: true })); }, [sel, v]);
const txt = (page, k) => page.evaluate(k => document.querySelector(`[data-pcx="${k}"]`).innerText, k);
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE + '#dashboard');
    await page.waitForFunction(() => window.ARE && ARE.E && ARE.E.lessons && ARE.PCMF);
    const v = await page.evaluate(() => { const F = ARE.PCMF, r = F.firm(F.FDEF), c = F.cash(F.CDEF), c2 = F.cash({ ...F.CDEF, slowFrom: 3 });
      const t = JSON.parse(JSON.stringify(F.FDEF)); t.roles[3][4] = 1555; const x = F.firm(t); const z = F.firm({ ...F.FDEF, roles: F.FDEF.roles.map(q => [q[0], q[1], q[2], q[3], 0]) });
      const over = F.firm({ ...F.FDEF, roles: F.FDEF.roles.map(q => [q[0], q[1], q[2], q[3], q[3] + 100]) });
      const R4 = (n) => n == null ? null : Math.round(n * 10000) / 10000;
      return { r: [r.paid, r.bill, r.sal, r.dl, r.indLabor, r.benefits, r.ie, r.nor, r.profit, R4(r.util), R4(r.oh), R4(r.be), R4(r.nm), R4(r.margin)], x: [x.dl, R4(x.oh), R4(x.nm), x.profit], z: [z.dl, z.oh, z.be, z.nm, z.profit], over: [over.issues.length, over.bill === over.paid],
        c: [c.short, Math.round(c.profit)], c2: [c2.short, Math.round(c2.low.v), c2.low.m], m: [R4(F.markupFromMargin(0.15)), R4(F.marginFromMarkup(0.15)), F.priceForMargin(100, 1), F.div(5, 0), F.div(5, -1), F.margin(-50, 0)],
        caseNums: (() => { const c = ARE.CASES.find(y => y.id === 'case-fieldstone').resources[0].html; return ['$2,850,000', '$520,000', '$80,000', '$700,000', '$1,260,000', '28,000', '17,920'].every(s => c.includes(s)); })(),
        ref: ARE.FORMULAS.some(f => f.name === 'Break-even rate (break-even multiplier)') }; });
    assert.deepEqual(v.r, [28000, 17920, 1124000, 700000, 424000, 359680, 1260000, 2250000, 290000, 0.64, 1.8, 2.8, 3.2143, 0.1289], 'Fieldstone from the staff table');
    assert.ok(v.caseNums, 'case exhibit EX-01 carries the same figures');
    assert.deepEqual(v.x, [683200, 1.8689, 3.2933, 290000], 'competition hours shift ratios, not profit');
    assert.deepEqual(v.z, [0, null, null, null, 290000], 'zero direct labor: ratios null, profit computed');
    assert.deepEqual(v.over, [5, true], 'billable above paid is flagged and capped');
    assert.deepEqual(v.c, [[], 425004], 'cash defaults'); assert.deepEqual(v.c2, [[3, 4, 5, 6], -17498, 6], 'slow collection: profitable firm runs short');
    assert.deepEqual(v.m, [0.1765, 0.1304, null, null, null, null], 'margin/markup and guards');
    assert.ok(v.ref, 'formula reference shows both names');
    await page.evaluate(() => { location.hash = '#lesson-pcm-finance'; }); await page.waitForTimeout(800);
    assert.ok(await page.evaluate(() => ['pcf-sim', 'pcf-margin', 'pcf-cash'].every(id => document.getElementById(id))), 'finance sections render');
    let t = await txt(page, 'firm'); assert.match(t, /64\.0%/); assert.match(t, /= 1\.80/); assert.match(t, /= 2\.80/); assert.match(t, /3\.21 \(above break-even\)/); assert.match(t, /\$290,000/);
    await setv(page, '[data-pcf="office"]', 600000); t = await txt(page, 'firm'); assert.match(t, /below break-even/); assert.match(t, /−\$10,000/);
    assert.equal(await page.evaluate(() => document.activeElement.dataset.pcf), 'office', 'focus kept');
    for (let i = 0; i < 5; i++) await setv(page, `[data-pcf="r${i}-4"]`, 0);
    t = await txt(page, 'firm'); assert.match(t, /cannot be computed/); assert.doesNotMatch(t, /Infinity|NaN/);
    t = await txt(page, 'cash'); assert.match(t, /Lowest cash/);
    await setv(page, '[data-pcc="slowFrom"]', 3); t = await txt(page, 'cash'); assert.match(t, /cash runs out in months 3, 4, 5, 6/); assert.match(t, /−\$17,498/);
    assert.match(await page.locator('#main').innerText(), /Overhead rate = 1,260,000 ÷ 700,000 = 1\.80/);
    assert.match(await page.locator('#main').innerText(), /15\.0%\s+1\.18\s+17\.6%\s+13\.0%/);
    for (const r of LESSONS) {
      await page.evaluate(h => { location.hash = h; }, r); await page.waitForTimeout(500);
      await page.evaluate(() => Promise.all(document.getAnimations().map(a => a.finished.catch(() => null))));
      await page.addScriptTag({ content: AXE });
      const a = await page.evaluate(async () => (await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } })).violations.map(x => x.id + ': ' + x.nodes.slice(0, 2).map(n => n.target.join(' ')).join(' ; ')));
      assert.deepEqual(a, [], 'axe on ' + r);
    }
    for (const [w, h] of [[820, 1180], [390, 844]]) { await page.setViewportSize({ width: w, height: h });
      for (const r of LESSONS) { await page.evaluate(x => { location.hash = x; }, r); await page.waitForTimeout(500);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 4), false, `no sideways page overflow at ${w}px`); } }
    // ---------- PcM item review (P1-1, 2026-12-12) ----------
    const rv = await page.evaluate(() => { const E = ARE.E, all = [...E.questions, ...ARE.CASES.flatMap(c => c.questions)].map(q => E.QMAP[q.id] || q).filter(q => q.div === 'pcm' && !E.generated(q));
      const ids = [...new Set(all.map(q => q.id))], get = id => E.QMAP[id];
      const src = ids.map(get).filter(q => q.verify && q.verify.s === 'source');
      return { n: ids.length, unrecorded: ids.filter(id => !(get(id).verify && get(id).verify.s)), src: src.length,
        srcCited: src.every(q => q.verify.src && q.verify.loc && (/^(A201|B101|A133|A141) §/.test(q.verify.loc) || /p\. \d/.test(q.verify.loc) || /^Rule \d+\.\d+; web page .*read 20\d\d-\d\d-\d\d$/.test(q.verify.loc))),
        v25: get('q-pcm-v25').opts.filter(o => /^Workers’ compensation coverage for the intern$/.test(o)).length,
        pilotKept: (get('q-pcm-p01').verify.prev || get('q-pcm-p01').verify).by === 'Claude (AI), Phase 3 pilot review',
        short: ids.map(get).flatMap(q => (q.opts || []).map(o => String(o))).filter(o => /^[A-Z][a-z]+$/.test(o) && !/^(None|Backlog|Neither|Both|Never|Strength|Weakness|Opportunity|Threat)$/.test(o)) }; });
    assert.deepEqual(rv.unrecorded, [], 'every PcM item has a review record');
    assert.ok(rv.src >= 55 && rv.srcCited, 'source records name a section or page: ' + rv.src);
    assert.equal(rv.v25, 1, 'q-pcm-v25 distractor restored in full'); assert.ok(rv.pilotKept, 'earlier review records are not overwritten');
    assert.deepEqual(rv.short, [], 'no option text cut to a single word');
    assert.deepEqual(errors, [], 'uncaught browser errors');
    console.log('pcm final-sprint checks passed');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
