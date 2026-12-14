// Navigation audit: every route and every internal link target renders content (no dead ends, no
// "not found"), plus axe accessibility scans (critical and serious) of the journey screens.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const BASE = 'http://127.0.0.1:8765/';
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const p = await browser.newPage({ viewport: { width: 1280, height: 900 } }); const errors = []; p.on('pageerror', e => errors.push(e.message));
    await p.goto(BASE + '#dashboard'); await p.waitForFunction(() => window.ARE && ARE.JOURNEY); await p.waitForTimeout(400);
    // accessibility of the journey screens, first-visit state included
    const axe = async (label) => { await p.addScriptTag({ content: AXE }); const v = await p.evaluate(async () => (await axe.run(document.getElementById('main'), { resultTypes: ['violations'] })).violations.filter(x => ['critical', 'serious'].includes(x.impact)).map(x => x.id + ' (' + x.nodes.length + ')')); assert.deepEqual(v, [], label + ': ' + v); };
    assert.ok(await p.locator('#jrsetup').count()); await axe('dashboard with setup card');
    await p.evaluate(() => { ARE.E.S.planner.divs = ['pcm']; ARE.L.buildToday(30); ARE.E.save(); location.hash = '#today'; }); await p.waitForTimeout(400); await axe("Today's Plan");
    await p.evaluate(() => { location.hash = '#concept-break-even'; }); await p.waitForTimeout(400); assert.ok(await p.locator('#jrtools').count()); await axe('concept page with tools');
    const seeds = await p.evaluate(() => ['#dashboard', '#today', '#divisions', '#library', '#exams', '#cases', '#tracker', '#reference', '#planner', '#notes', '#data', '#flashcards', '#search', '#readiness', '#lnotes', '#settings']
      .concat(Object.keys(ARE.DIV).map(d => '#div-' + d), ARE.E.lessons.map(l => '#lesson-' + l.id), Object.keys(ARE.CONCEPTS).map(c => '#concept-' + c), ARE.CASES.map(c => '#case-' + c.id)));
    const visited = new Set(), bad = [], targets = new Map();
    const check = async (h) => { await p.evaluate(x => { location.hash = x; }, h); await p.waitForTimeout(100);
      return p.evaluate(() => { const m = document.getElementById('main'), t = (m && m.innerText.trim()) || ''; return { hash: location.hash, len: t.length, nf: /not found|doesn't exist|no such/i.test(t.slice(0, 300)), links: [...document.querySelectorAll('#main a[href^="#"]')].map(a => a.getAttribute('href')) }; }); };
    for (const h of seeds) { visited.add(h); const r = await check(h); if (r.len < 80 || r.nf || r.hash !== h) bad.push(`${h} -> ${r.hash} (${r.len} chars)`); r.links.forEach(l => { if (!targets.has(l)) targets.set(l, h); }); }
    for (const [l, from] of targets) { if (visited.has(l) || l === '#') continue; visited.add(l); const r = await check(l); if (r.len < 80 || r.nf) bad.push(`link ${l} from ${from} -> ${r.hash} (${r.len} chars)`); }
    assert.deepEqual(bad, [], 'dead ends or broken links');
    assert.deepEqual(errors, [], 'uncaught browser errors');
    console.log(`navigation checks passed (${seeds.length} routes, ${targets.size} link targets, axe on 3 journey screens)`);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
