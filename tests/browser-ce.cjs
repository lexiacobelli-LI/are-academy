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
    // ---------- case-firehall construction-phase package (P1-4) ----------
    await page.setViewportSize({ width: 1280, height: 900 });
    const fh = await page.evaluate(() => { const c = ARE.CASES.find(x => x.id === 'case-firehall'), E = ARE.E, ids = new Set(c.resources.map(r => r.id));
      const nw = c.questions.filter(q => +q.id.split('-').pop() > 5), get = id => c.questions.find(q => q.id === id);
      return { ex: c.resources.length, uniqueEx: ids.size === c.resources.length, elig: c.questions.filter(q => E.examEligible(E.QMAP[q.id] || q)).length,
        multi: nw.filter(q => (q.ex || []).length > 1).length, refsOk: c.questions.every(q => (q.ex || []).every(e => ids.has(e))),
        whyOk: nw.filter(q => q.type === 'mc' || q.type === 'ms').every(q => Array.isArray(q.why) && q.why.length === q.opts.length),
        types: [...new Set(nw.map(q => q.type))].sort(), recorded: nw.filter(q => q.verify && q.verify.s).length, n: nw.length,
        srcLoc: nw.filter(q => q.verify.s === 'source').every(q => /^A201 §/.test(q.verify.loc)),
        k10: get('cs-fh-10').opts[get('cs-fh-10').ans], k14: get('cs-fh-14').opts[get('cs-fh-14').ans], k18: get('cs-fh-18').opts[get('cs-fh-18').ans], k19: get('cs-fh-19').opts[get('cs-fh-19').ans] }; });
    assert.ok(fh.ex >= 11 && fh.uniqueEx, 'firehall has at least 11 uniquely numbered exhibits');
    assert.ok(fh.elig >= 20, 'firehall has at least 20 eligible items: ' + fh.elig);
    assert.ok(fh.multi >= 10, 'at least 10 new multi-exhibit items'); assert.ok(fh.refsOk, 'every exhibit reference resolves');
    assert.ok(fh.whyOk, 'every choice explained'); assert.deepEqual(fh.types, ['hot', 'mc', 'ms'], 'official item types only');
    assert.equal(fh.recorded, fh.n, 'every new item carries a verification record'); assert.ok(fh.srcLoc, 'source records name an A201 section');
    // arithmetic recomputed independently of the item text
    const money = v => '$' + Math.round(v).toLocaleString('en-US');
    assert.equal(fh.k10, money((204000 - 0.40 * 240000) * 0.90));
    assert.equal(fh.k14, money(16000 * 1.05 * 1.01));
    assert.equal(fh.k18, money(0.10 * 4720000 - 1.5 * 24000));
    assert.equal(fh.k19, 'May 14; ' + money(14 * 1200));
    assert.ok((4120 + 3880 + 3410) / 3 < 4000 && (3880 + 3410 + 4050) / 3 < 4000 && 4000 - 3410 > 500, 'concrete acceptance fails both ways');
    await page.evaluate(() => { location.hash = '#case-firehall'; }); await page.waitForTimeout(600);
    assert.match(await page.locator('#main').innerText(), /Exhibits \(11\)/);
    await page.click('[data-act="casestart"][data-id="case-firehall"][data-timed="0"]'); await page.waitForTimeout(600);
    for (let i = 0; i < 25; i++) { if (await page.$('#main .hs[data-hs="roof"]')) break;
      const nx = await page.$('[data-act="next"]'); if (!nx) break; await nx.click(); await page.waitForTimeout(150); }
    const roof = await page.$('#main .hs[data-hs="roof"]'); assert.ok(roof, 'continuation-sheet hotspot reachable in the case run');
    await roof.focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(150);
    assert.ok(await page.evaluate(() => document.querySelector('#main .hs[data-hs="roof"]').classList.contains('sel')), 'hotspot row selectable by keyboard');
    await page.addScriptTag({ content: require('node:fs').readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8') });
    assert.deepEqual(await page.evaluate(async () => (await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } })).violations.map(x => x.id)), [], 'axe on a case run with the exhibit viewer and resize handle');
    // phones: the exhibit panel must not stick over the question and its buttons
    await page.setViewportSize({ width: 390, height: 844 }); await page.waitForTimeout(300);
    assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('aside.case-res')).position), 'static', 'exhibit panel scrolls with the page on phones');
    await page.evaluate(() => document.querySelector('[data-act="next"]').scrollIntoView({ block: 'center' })); await page.waitForTimeout(150);
    assert.ok(await page.evaluate(() => { const n = document.querySelector('[data-act="next"]'), r = n.getBoundingClientRect(); return n.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)); }), 'Next button is not covered on phones');
    await page.setViewportSize({ width: 1280, height: 900 });
    // ---------- CE and PcM instruction batch 1; CE, PcM and PjM analysis items (2026-12-12) ----------
    for (const [id, anchors, minWx, minSvg] of [['ce-observation', ['cex-bidding', 'cex-performance'], 2, 2], ['ce-payment', ['cex-select'], 1, 1], ['pcm-risk', ['pcx-strategies', 'pcx-claimsmade'], 2, 2]]) {
      await page.evaluate((h) => { location.hash = '#lesson-' + h; }, id); await page.waitForTimeout(500);
      const r = await page.evaluate((a) => ({ missing: a.filter(x => !document.getElementById(x)), wx: document.querySelectorAll('#main .wx').length,
        svgs: [...document.querySelectorAll('#main figure svg')].filter(s => s.getAttribute('aria-label')).length,
        badLinks: [...document.querySelectorAll('#main a[href^="#lesson-"]')].map(x => x.getAttribute('href').slice(8)).filter(l => !ARE.E.LMAP[l]),
        overflow: document.documentElement.scrollWidth > innerWidth + 4 }), anchors);
      assert.deepEqual(r.missing, [], id + ' sections'); assert.ok(r.wx >= minWx && r.svgs >= minSvg, id + ' depth ' + JSON.stringify(r)); assert.deepEqual(r.badLinks, [], id + ' cross-links'); assert.equal(r.overflow, false, id + ' no sideways overflow');
    }
    {
      const ids = ['ce-a01','ce-a02','ce-a03','ce-a04','ce-a05','ce-a06','pcm-a01','pcm-a02','pcm-a03','pcm-a04','pcm-a05','pcm-a06','pjm-a01','pjm-a02','pjm-a03','pjm-a04','pjm-a05','pjm-a06','pjm-a07'].map(x => 'q-' + x);
      const k = await page.evaluate((ids) => Object.fromEntries(ids.map(id => { const q = ARE.E.QMAP[id]; return [id, { key: q.opts[q.ans], elig: ARE.E.examEligible(q), v: q.verify && q.verify.s, lesson: !!ARE.E.LMAP[q.lesson], lvl: ARE.QLEVEL[id], div: q.div, obj: q.obj }]; })), ids);
      Object.entries(k).forEach(([id, v]) => { assert.ok(v.elig && v.v && v.lesson && v.lvl, id + ' eligible, reviewed, linked, levelled'); assert.equal(v.div, id.split('-')[1], id + ' division'); assert.ok(v.obj.startsWith(v.div + '-'), id + ' objective'); });
      const n = (s) => Number(String(s).replace(/[^0-9.]/g, ''));
      assert.match(k['q-ce-a01'].key, new RegExp('^B, at \\$' + (5.70 + 0.15).toFixed(2)), 'alternate 1 totals recomputed');
      assert.ok(5.70 + 0.15 < 5.62 + 0.25 && 5.70 + 0.15 < 5.66 + 0.20, 'B is low with alternate 1');
      const R = 0.6 * (2.25 / 2.50 * 100) + 0.4 * 90, P = 0.6 * (2.25 / 2.40 * 100) + 0.4 * 70; assert.ok(R > P && R > 82); assert.match(k['q-ce-a03'].key, new RegExp('^R, with ' + R.toFixed(1)));
      assert.match(k['q-ce-a05'].key, new RegExp('^' + ((420000 * 3.412 + 6500 * 100) / 30000).toFixed(1)), 'EUI recomputed');
      assert.equal(+k['q-pcm-a01'].key, Math.ceil((16000 - 12 * 1040 * 0.8) / (1040 * 0.8)), 'added staff recomputed');
      assert.equal(n(k['q-pcm-a04'].key), 75000 + (2300000 - 75000 - 2000000), 'firm share recomputed');
      assert.match(k['q-pjm-a04'].key, new RegExp('^' + 84000 / 120 / 10 + ' h per week; about ' + 84000 / 120 / 10 / 40), 'staffing recomputed');
      const cue = await page.evaluate(() => ARE.Q.filter(q => /^q-(ce|pcm|pjm|pa|ppd|pdd)-[a-c]\d\d$/.test(q.id) && q.type === 'mc').filter(q => q.opts[q.ans].length > 1.3 * Math.max(...q.opts.filter((o, i) => i !== q.ans).map(o => o.length))).map(q => q.id));
      assert.deepEqual(cue, [], 'no analysis-level key is more than 30% longer than every distractor');
    }
    assert.deepEqual(errors, [], 'uncaught browser errors');
    console.log('ce division checks passed');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
