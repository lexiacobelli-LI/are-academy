// Curriculum batch checks: corrected content, new sections, diagrams, calculators against
// hand-computed results, new questions, and accessibility of the expanded lessons.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const BASE = 'http://127.0.0.1:8765/';
const setSlider = (page, key, k, v) => page.evaluate(([key, k, v]) => { const el = document.querySelector(`.ix[data-key="${key}"] [data-ck="${k}"]`); el.value = String(v); el.dispatchEvent(new Event('input', { bubbles: true })); }, [key, k, v]);
const out = (page, key) => page.evaluate(k => document.querySelector(`.ix[data-key="${k}"] .cx-out`).innerText, key);
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE + '#dashboard');
    await page.waitForFunction(() => window.ARE && ARE.E && ARE.E.lessons && ARE.E.questions.length > 100);
    // no lesson tells candidates to expect retired item formats
    const retired = await page.evaluate(() => ARE.E.lessons.filter(l => /expect[^.]*(fill-in|drag-and-place)/i.test((l.exam || '') + (l.body || ''))).map(l => l.id));
    assert.deepEqual(retired, [], 'no lesson promises retired item formats');
    // ---------- pcm-finance ----------
    await page.evaluate(() => { location.hash = '#lesson-pcm-finance'; }); await page.waitForTimeout(600);
    const fin = await page.evaluate(() => ({ t: document.getElementById('main').innerText, fig: !!document.querySelector('#pf-fig svg[role="img"]'), ids: ['pf-why', 'pf-mislead'].every(id => document.getElementById(id)) }));
    assert.ok(fin.fig && fin.ids, 'finance: new sections and diagram render');
    assert.ok(!/Principals often run 40–60%/.test(fin.t), 'finance: unsourced benchmark removed');
    assert.match(fin.t, /DSO = \$300,000 ÷ \$3,287\.67 = 91\.3 days/, 'finance: cash worked example');
    let o = await out(page, 'pf-health');
    for (const s of ['$1,950,000', '1.70', '2.70', '3.48', '$438,000', '22.5%', 'above break-even']) assert.ok(o.includes(s), 'firm health default shows ' + s + ' in: ' + o);
    await setSlider(page, 'pf-health', 'g', 1600000); o = await out(page, 'pf-health');
    assert.ok(o.includes('$1,150,000') && o.includes('2.05') && /below break-even/.test(o), 'firm health below break-even: ' + o);
    await setSlider(page, 'pf-health', 'g', 500000); await setSlider(page, 'pf-health', 'c', 500000); o = await out(page, 'pf-health');
    assert.match(o, /exceed gross revenue/, 'firm health: pass-through costs above revenue handled');
    // ---------- pcm-fees ----------
    await page.evaluate(() => { location.hash = '#lesson-pcm-fees'; }); await page.waitForTimeout(600);
    const fees = await page.evaluate(() => ({ t: document.getElementById('main').innerText, fig: !!document.querySelector('#pf-rate-fig svg[role="img"]') }));
    assert.ok(fees.fig, 'fees: rate diagram renders');
    assert.match(fees.t, /Proposed fee: \$224,400/, 'fees: corrected example total'); assert.ok(!/\$227,520|12% profit on the architect/.test(fees.t), 'fees: double-counted profit removed');
    assert.match(fees.t, /\$125\.41\/h/, 'fees: rate worked example');
    o = await out(page, 'pf-rate');
    for (const s of ['$54.12/h', '$106.60/h', '$125.41/h', '3.06', '2.32', '$18.81']) assert.ok(o.includes(s), 'billing rate default shows ' + s + ' in: ' + o);
    await setSlider(page, 'pf-rate', 'p', 0); o = await out(page, 'pf-rate');
    assert.ok(o.includes('$106.60/h (× 2.60)') && /Billing rate\s*\$106\.60\/h/.test(o) && o.includes('$0.00'), 'zero profit gives break-even rate: ' + o);
    // ---------- pcm-firm (batch 2) ----------
    await page.evaluate(() => { location.hash = '#lesson-pcm-firm'; }); await page.waitForTimeout(600);
    const firm = await page.evaluate(() => ({ t: document.getElementById('main').innerText, ids: ['pfirm-reg', 'pfirm-strategy', 'pfirm-types'].every(id => document.getElementById(id)), fig: !!document.querySelector('#pfirm-fig svg[role="img"]') }));
    assert.ok(firm.ids && firm.fig, 'firm: new sections and diagram render');
    assert.match(firm.t, /Overtime pay = 72 × 1\.5 × \$26\.00 = \$2,808/, 'firm: overtime example');
    o = await out(page, 'pf-pipe');
    assert.ok(o.includes('7.2 months') && o.includes('0.83') && /4\.2/.test(o), 'pipeline default: ' + o);
    await setSlider(page, 'pf-pipe', 'w', 15); o = await out(page, 'pf-pipe'); assert.match(o, /5\.6/, 'pipeline at 15% win rate: ' + o);
    await setSlider(page, 'pf-pipe', 'bl', 500000); o = await out(page, 'pf-pipe'); assert.match(o, /Less than three months/, 'pipeline short-backlog warning');
    // ---------- new questions ----------
    const qs = await page.evaluate(() => ['q-pcm-b101', 'q-pcm-b102', 'q-pcm-b103', 'q-pcm-b104', 'q-pcm-b105', 'q-pcm-b106', 'q-pcm-b107'].map(id => { const q = ARE.E.QMAP[id]; return q && { id, lv: ARE.A.lv(q), why: q.why.length === q.opts.length, ans: q.ans >= 0 && q.ans < q.opts.length, cn: ARE.P4.conceptsOf(q).length, qa: ARE.QA.questions().filter(f => f.id === id && f.sev !== 'low').length }; }));
    qs.forEach(q => { assert.ok(q, 'question exists'); assert.equal(q.lv, ['q-pcm-b105', 'q-pcm-b107'].includes(q.id) ? 2 : 3, q.id + ' cognitive level'); assert.ok(q.why && q.ans, q.id + ' has a valid key and a rationale per option'); assert.ok(q.cn >= 1, q.id + ' maps to a concept'); assert.equal(q.qa, 0, q.id + ' has no medium/high QA findings'); });
    // ---------- accessibility of the expanded lessons ----------
    for (const r of ['#lesson-pcm-finance', '#lesson-pcm-fees', '#lesson-pcm-firm']) {
      await page.evaluate(h => { location.hash = h; }, r); await page.waitForTimeout(400);
      await page.evaluate(() => Promise.all(document.getAnimations().map(a => a.finished.catch(() => null))));
      await page.addScriptTag({ content: AXE });
      const v = await page.evaluate(async () => (await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } })).violations.map(x => x.id + ': ' + x.nodes.slice(0, 2).map(n => n.target.join(' ')).join(' ; ')));
      assert.deepEqual(v, [], 'axe violations on ' + r);
    }
    // "Save to notes" inside a go-deeper fold sits outside <summary> and still saves that fold's text
    await page.evaluate(() => { location.hash = '#lesson-pcm-finance'; }); await page.waitForTimeout(500);
    const saved = await page.evaluate(() => { const d = document.querySelector('details.godeeper'); d.open = true; const title = d.querySelector('summary h3').textContent.trim(); const n0 = JSON.stringify(ARE.E.S).length; d.querySelector('.savesec-row [data-act="savesec"]').click(); return { title, grew: JSON.stringify(ARE.E.S).length > n0, inSummary: !!d.querySelector('summary button') }; });
    assert.equal(saved.inSummary, false, 'no button inside a summary'); assert.equal(saved.grew, true, 'fold saved to notes: ' + saved.title);
    assert.deepEqual(errors, [], 'uncaught browser errors');
    console.log('curriculum batch checks passed');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
