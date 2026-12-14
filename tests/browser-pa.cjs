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
    // ---------- batch 2 engines ----------
    const b2 = await page.evaluate(() => { const P = ARE.PA; const pr = P.program(P.PDEF), pa = P.program({ ...P.PDEF, method: 'allow' });
      const good = P.adj(P.ADJ_GOOD), start = P.adj(['E', 'D', 'A', 'C', 'M', 'S', 'L', 'W']), dup = P.adj(['E', 'E', 'A', 'C', 'M', 'S', 'L', 'W']);
      const sun = P.sun(42); const r1 = (v) => Math.round(v * 10) / 10;
      return { prog: [pr.net, pr.gross, pr.cost, pa.gross, Math.round(pa.effOut * 1000) / 1000],
        good: [good.workable, good.reqMet, good.avMet, good.prMet], start: [start.workable, start.reqMet], dup: [dup.valid, dup.dup, dup.miss],
        sun: [r1(sun.summer), r1(sun.equinox), r1(sun.winter), r1(sun.riseSummer), r1(sun.riseWinter)], oh: Math.round(P.overhang(6, sun.summer) * 100) / 100,
        cost: P.SITES.map(P.siteCost) }; });
    assert.deepEqual(b2.prog, [8300, 11528, 5187600, 11454, 0.725], 'programming: net, gross, cost, allowance method');
    assert.deepEqual(b2.good, [true, 5, 4, 1], 'reference layout is workable and meets one preference');
    assert.deepEqual(b2.start, [false, 4], 'starting layout misses desk–children');
    assert.deepEqual(b2.dup, [false, ['E'], ['D']], 'duplicate and missing spaces reported');
    assert.deepEqual(b2.sun, [71.4, 48, 24.6, 57.6, 122.4], 'sun angles at 42° N');
    assert.equal(b2.oh, 2.01, 'overhang depth');
    assert.deepEqual(b2.cost, [5607600, 6317600, 5820000], 'site totals');
    // exhaustive check: exactly four workable layouts exist, none meets more than one preference
    const ex = await page.evaluate(() => { const P = ARE.PA, keys = Object.keys(P.SP), res = []; const perm = (a, n = a.length) => { if (n === 1) { const e = P.adj(a); if (e.workable) res.push(e.prMet); return; } for (let i = 0; i < n; i++) { perm(a, n - 1); const j = n % 2 ? 0 : i; [a[j], a[n - 1]] = [a[n - 1], a[j]]; } }; perm(keys.slice()); return res.sort(); });
    assert.deepEqual(ex, [0, 0, 1, 1], 'workable layouts counted by brute force');
    await page.evaluate(() => { location.hash = '#lesson-pa-program'; }); await page.waitForTimeout(700);
    assert.ok(await page.evaluate(() => ['pap-ntg', 'pap-ntg-fig', 'pap-adj', 'pap-bub'].every(id => document.getElementById(id))), 'program lesson sections render');
    t = await txt(page, 'prog'); assert.match(t, /11,528 gsf/); assert.match(t, /\$5,187,600/); assert.match(t, /Yes on one storey/);
    await setv(page, '[data-pap="q4"]', 4); t = await txt(page, 'prog'); assert.match(t, /8,900/, 'adding 4 study rooms adds 600 net sf'); assert.match(t, /12,361 gsf/);
    await setv(page, '[data-pap="a0"]', 9000); t = await txt(page, 'prog'); assert.match(t, /Not on one storey/);
    t = await txt(page, 'adj'); assert.match(t, /Not yet workable/); assert.match(t, /Required: Circulation desk and Children's area — not next to each other/);
    await page.evaluate(() => document.querySelector('[data-paareset="good"]').click()); await page.waitForTimeout(150);
    t = await txt(page, 'adj'); assert.match(t, /Workable\./); assert.match(t, /No arrangement of these blocks meets every preferred relationship/);
    await setv(page, '[data-paa="0"]', 'E'); t = await txt(page, 'adj'); assert.match(t, /Used twice: Entry and lobby/);
    assert.match(await page.locator('#main').innerText(), /8,300 × 1\.28 = 10,624 gsf/);
    await page.evaluate(() => { location.hash = '#lesson-pa-site'; }); await page.waitForTimeout(700);
    assert.ok(await page.evaluate(() => ['pas-sun', 'pas-sunpath', 'pas-shade', 'pas-explore'].every(id => document.getElementById(id))), 'climate sections render');
    t = await txt(page, 'site'); assert.match(t, /Turn on two related overlays/);
    for (const k of ['sun', 'noise']) await page.evaluate(k => { const c = document.querySelector(`[data-pax2="${k}"]`); c.checked = true; c.dispatchEvent(new Event('change', { bubbles: true })); }, k); await page.waitForTimeout(100);
    t = await txt(page, 'site'); assert.match(t, /south face gets the best winter sun but faces the noisy arterial/);
    assert.match(await page.locator('#main').innerText(), /Depth = 6 ÷ tan 71\.44° = 6 ÷ 2\.98 = 2\.01 ft/);
    await page.evaluate(() => { location.hash = '#lesson-pa-budget'; }); await page.waitForTimeout(700);
    t = await txt(page, 'cmp'); assert.match(t, /\$5,607,600/); assert.match(t, /\$6,317,600/); assert.match(t, /\$5,820,000/); assert.match(t, /favour different sites/);
    for (const k of ['cost', 'transit']) await page.evaluate(k => { const c = document.querySelector(`[data-pacmp="${k}"]`); c.checked = false; c.dispatchEvent(new Event('change', { bubbles: true })); }, k);
    await page.evaluate(() => { const c = document.querySelector('[data-pacmp="risk"]'); c.checked = true; c.dispatchEvent(new Event('change', { bubbles: true })); }); await page.waitForTimeout(100);
    t = await txt(page, 'cmp'); assert.match(t, /point to one site, but check what it gives up/);
    // ---------- library case: 14 coordinated exhibits ----------
    const lc = await page.evaluate(() => { const c = ARE.CASES.find(x => x.id === 'case-library');
      return { ids: c.resources.map(r => r.id), q: c.questions.map(q => q.id), ex: c.questions.map(q => q.ex || []), keys: c.questions.slice(0, 5).map(q => q.ans), html: c.resources.map(r => r.html || '').join(' '),
        lessons: c.questions.slice(5).map(q => q.lesson).filter(l => ARE.E.LMAP[l]).length, keysNew: c.questions.slice(5).map(q => q.ans) }; });
    assert.deepEqual(lc.ids, Array.from({ length: 14 }, (_, i) => 'EX-' + String(i + 1).padStart(2, '0')), 'exhibits EX-01..EX-14 in order');
    assert.deepEqual(lc.q.slice(0, 5), ['cs-lib-1', 'cs-lib-2', 'cs-lib-3', 'cs-lib-4', 'cs-lib-5'], 'existing ids first');
    assert.deepEqual(lc.keys, [11528, 24750, 39, 200, 1], 'existing keys unchanged');
    assert.equal(lc.q.length, 15); assert.equal(lc.lessons, 10, 'every new question links to a lesson for remediation');
    lc.ex.forEach((e, i) => assert.ok(e.length >= 1 && e.every(x => lc.ids.includes(x)), lc.q[i] + ' cites real exhibits'));
    assert.ok(lc.ex.slice(5).every(e => e.length >= 2), 'new questions all draw on two or more exhibits');
    for (const v of ['$7,158,360', '$41,640', '$5,187,600', '$560,760', '99.50', '103.50', '105.00', '98.75', '100.13', '68 dBA', '75 ft', '350 sf per space']) assert.ok(lc.html.includes(v), 'exhibit figure ' + v);
    const rc = await page.evaluate(() => { const P = ARE.PA; const gross = Math.round(8900 / 0.72), con = gross * 450 + 420000, tot = Math.round(con * 1.1) + 990000;
      const base = Math.round((11528 * 450 + 420000) * 1.1) + 990000; const z = P.zone(P.ZDEF);
      return { gross, tot, base, park: z.gfaPark, d: Math.round(Math.hypot(125 - 135, 170 - 200) * 10) / 10 }; });
    assert.deepEqual(rc, { gross: 12361, tot: 7570695, base: 7158360, park: 19800, d: 31.6 }, 'case answers recomputed: study rooms, base budget, capacity, Alternative A clears the 30 ft root zone');
    await page.evaluate(() => { location.hash = '#case-library'; }); await page.waitForTimeout(700);
    assert.match(await page.locator('#main').textContent(), /EX-14/);
    // ---------- bank audit: rewritten items, new items, sibling rule, forms ----------
    const bk = await page.evaluate(() => { const P = ARE.PA, Q = (id) => ARE.E.QMAP[id]; const Z = (o) => P.zone({ ...P.ZDEF, ...o });
      const s04 = Z({ w: 100, d: 140, front: 15, side: 8, rear: 20, cov: 45, far: 1.2, hft: 45, stories: 3, ftf: 15, park: 0 }), s05 = Z({ w: 100, d: 140, front: 15, side: 8, rear: 20, cov: 30, far: 1.2, hft: 45, stories: 3, ftf: 15, park: 0 });
      const s14 = Z({ w: 100, d: 200, front: 0, side: 0, rear: 0, cov: 100, far: 10, hft: 30, stories: 2, ftf: 15, park: 250, psf: 300 });
      const keyText = ['q-pa-13', 'q-pa-21', 'q-pa-27', 'q-pa-v14', 'q-pa-u12'].map(id => [Q(id).ans, Q(id).opts[Q(id).ans].slice(0, 20)]);
      const cue = ['q-pa-13', 'q-pa-15', 'q-pa-17', 'q-pa-21', 'q-pa-24', 'q-pa-27', 'q-pa-x04', 'q-pa-x15', 'q-pa-x18', 'q-pa-x19', 'q-pa-x22', 'q-pa-x24', 'q-pa-y13', 'q-pa-y15', 'q-pa-z13', 'q-pa-v05', 'q-pa-v07', 'q-pa-v08', 'q-pa-v14', 'q-pa-u12'].filter(id => { const q = Q(id), L = q.opts.map(o => o.length), k = L[q.ans], o2 = L.filter((_, i) => i !== q.ans); return k > 1.3 * Math.max(...o2); });
      const whyOk = Object.values(ARE.E.QMAP).filter(q => q.div === 'pa' && q.type === 'mc').every(q => q.why && q.why.length === q.opts.length);
      const grp = {}; ARE.QSIB.forEach((g, i) => g.forEach(id => { grp[id] = i; }));
      const forms = ['A', 'B', 'C'].map(f => ARE.E.buildForm('pa', f)); const clash = forms.map(F => { const seen = {}; return F.ids.filter(id => grp[id] != null && (seen[grp[id]] = (seen[grp[id]] || 0) + 1) > 1).length; });
      const disc = forms.map(F => new Set(F.ids.slice(0, F.discrete).filter(id => !/^g-/.test(id)))); const ov = [[0, 1], [0, 2], [1, 2]].map(([a, b]) => [...disc[a]].filter(x => disc[b].has(x)).length);
      return { s04: [s04.gfaMax, s04.gov], s05: [s05.gfaMax, s05.gov], s14: s14.gfaPark, s06: 16800 / 0.7, s07: 24000 * 380 * 1.12, s09: Math.round(P.overhang(5, 90 - 34 + 23.44) * 100) / 100,
        keys: [Q('q-pa-s01').ans, Q('q-pa-s04').ans, Q('q-pa-s06').ans, Q('q-pa-s07').ans, Q('q-pa-s09').ans, Q('q-pa-s13').ans, Q('q-pa-s14').ans], keyText, cue, whyOk, n: Object.values(ARE.E.QMAP).filter(q => q.div === 'pa' && !q.case && !/^g-/.test(q.id)).length,
        clash, ov, real: forms.map(F => F.ids.slice(0, F.discrete).filter(id => !/^g-/.test(id)).length), discrete: forms.map(F => F.discrete), swaps: forms.map(F => F.sibSwaps) }; });
    assert.deepEqual(bk.s04, [16800, 'floor area ratio']); assert.deepEqual(bk.s05, [12600, 'lot coverage × stories']); assert.equal(bk.s14, 11750);
    assert.equal(bk.s06, 24000); assert.equal(Math.round(bk.s07), 10214400); assert.equal(bk.s09, 0.93);
    assert.deepEqual(bk.keys, [4, 16800, 24000, 10214400, 0.93, 1.5, 11750], 'new item keys match recomputation');
    assert.deepEqual(bk.keyText, [[2, 'Keep them to shade t'], [1, 'Change of occupancy '], [2, 'Present options to t'], [1, 'No; at $320/sf const'], [3, 'Locating public, hig']], 'rewritten items keep key position and keyed text');
    assert.deepEqual(bk.cue, [], 'no rewritten item keeps a key 30% longer than every distractor');
    assert.ok(bk.whyOk, 'every PA multiple-choice item explains every option');
    assert.equal(bk.n, 190, '152 reviewed + 24 new + 14 analysis-level (q-pa-a01..a14) stand-alone PA items');
    const s3 = await page.evaluate(() => { const Q = (id) => ARE.E.QMAP[id].ans, r = Math.PI / 180;
      return [[Q('q-pa-s15'), 2.5 * 43560 - 0.6 * 43560], [Q('q-pa-s19'), 5 * 2 / 200 * 100], [Q('q-pa-s20'), Math.round(40 / Math.tan((90 - 42 - 23.44) * r))], [Q('q-pa-s22'), 68 - 3 * Math.log2(200 / 50)], [Q('q-pa-s23'), 102 + 0.75], [Q('q-pa-s25'), Math.round(0.9 * 4 * 0.5 * 100) / 100]]; });
    s3.forEach(([k, v]) => assert.equal(k, v, 'section-3 item key recomputed'));
    assert.deepEqual(bk.clash, [0, 0, 0], 'no form holds two items from one sibling group');
    // Since the assessment validation sprint, timed forms use only official item types (MC, check-all-that-apply,
    // hotspot). PA then has 155 eligible stand-alone items for 3 x 61 slots, so some overlap is forced by the pool.
    const forcedPa = await page.evaluate(() => ARE.E.forcedOverlap('pa'));
    assert.ok(bk.ov.reduce((a, b) => a + b, 0) <= forcedPa + 3, 'PA form overlap stays within 3 of the minimum the eligible pool forces (' + forcedPa + '): ' + bk.ov);
    const mix = await page.evaluate(() => { const d = ARE.DIV.pa; return ['A', 'B', 'C'].map(f => { const F = ARE.E.buildForm('pa', f); return d.sections.map(sec => { const keys = sec.obj.map(([c]) => 'pa-' + c); return F.ids.slice(0, F.discrete).filter(id => keys.includes((ARE.E.QMAP[id] || {}).obj)).length; }); }); });
    const want = await page.evaluate(() => { const d = ARE.DIV.pa, F = ARE.E.buildForm('pa', 'A'), m = d.sections.reduce((a, x) => a + x.mid, 0); return d.sections.map(sec => Math.round(F.discrete * sec.mid / m)); });
    mix.forEach((row, i) => row.forEach((n, j) => assert.ok(Math.abs(n - want[j]) <= 3, `form ${'ABC'[i]} section ${j + 1}: ${n} items vs about ${want[j]}`)));
    console.log('PA forms: stand-alone items per form', bk.real, 'pairwise overlap', bk.ov, 'sibling swaps', bk.swaps, 'section mix', JSON.stringify(mix), 'target', JSON.stringify(want));
    // ---------- accessibility and layouts ----------
    for (const r of ['#lesson-pa-zoning', '#lesson-pa-site', '#lesson-pa-program', '#lesson-pa-budget', '#lesson-pa-building', '#lesson-pa-existing', '#case-library']) {
      await page.evaluate(h => { location.hash = h; }, r); await page.waitForTimeout(500);
      await page.evaluate(() => Promise.all(document.getAnimations().map(a => a.finished.catch(() => null))));
      await page.addScriptTag({ content: AXE });
      const v = await page.evaluate(async () => (await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } })).violations.map(x => x.id + ': ' + x.nodes.slice(0, 2).map(n => n.target.join(' ')).join(' ; ')));
      assert.deepEqual(v, [], 'axe on ' + r);
    }
    // ---------- PA instruction batch 1 and analysis items (2026-12-12) ----------
    for (const [id, anchors, minWx, minSvg] of [['pa-building', ['pax-systems', 'pax-graphics'], 2, 2], ['pa-existing', ['pax-reports'], 1, 1]]) {
      await page.evaluate((h) => { location.hash = '#lesson-' + h; }, id); await page.waitForTimeout(500);
      const r = await page.evaluate((a) => ({ missing: a.filter(x => !document.getElementById(x)), wx: document.querySelectorAll('#main .wx').length,
        svgs: [...document.querySelectorAll('#main figure svg')].filter(s => s.getAttribute('aria-label')).length,
        badLinks: [...document.querySelectorAll('#main a[href^="#lesson-"]')].map(x => x.getAttribute('href').slice(8)).filter(l => !ARE.E.LMAP[l]) }), anchors);
      assert.deepEqual(r.missing, [], id + ' sections'); assert.ok(r.wx >= minWx && r.svgs >= minSvg, id + ' depth ' + JSON.stringify(r)); assert.deepEqual(r.badLinks, [], id + ' cross-links');
    }
    {
      const k = await page.evaluate(() => { const o = {}; for (let i = 1; i <= 14; i++) { const id = 'q-pa-a' + String(i).padStart(2, '0'); const q = ARE.E.QMAP[id]; o[id] = { key: q.opts[q.ans], elig: ARE.E.examEligible(q), v: q.verify && q.verify.s, lesson: !!ARE.E.LMAP[q.lesson], lvl: ARE.QLEVEL[id] }; } return o; });
      Object.entries(k).forEach(([id, v]) => assert.ok(v.elig && v.v && v.lesson && v.lvl, id + ' eligible, reviewed, linked, levelled'));
      const n = (s) => Number(String(s).replace(/[^0-9.]/g, ''));
      assert.equal(n(k['q-pa-a01'].key), (30000 - 2400) / 150 + 2400 / 15, 'occupant load recomputed');
      assert.equal(n(k['q-pa-a04'].key), (612.0 + 2.0 - 610.5) * 12, 'ramp run in ft recomputed');
      assert.match(k['q-pa-a05'].key, new RegExp('^' + (3 / 80 * 100) + '%'), 'walk slope recomputed');
      assert.match(k['q-pa-a08'].key, new RegExp('^' + (1.8 / 24.0).toFixed(3) + ', fair'), 'FCI recomputed');
      assert.equal(k['q-pa-a11'].key, `Wood ${Math.floor(360 / 126)}, concrete ${Math.floor(360 / 116)}`, 'stories under height limit recomputed');
      assert.equal(k['q-pa-a13'].key, 'Floor 2'); assert.ok(5100 + 3500 > 10000 * 0.8 && 7600 <= 8000 && 4200 + 2900 <= 8000, 'stacking recomputed');
      assert.equal(n(k['q-pa-a14'].key), Math.round(60 / Math.tan(26 * Math.PI / 180)), 'shadow length recomputed');
      const fix = await page.evaluate(() => ({ pa: ARE.QFIX_PA2, ppd: ARE.QFIX_PPD2, x: ARE.QFIX_OVERLAP }));
      const cue = await page.evaluate(() => ARE.Q.filter(q => /^q-(pa|ppd|pdd)-a\d\d$/.test(q.id) && q.type === 'mc').filter(q => q.opts[q.ans].length > 1.3 * Math.max(...q.opts.filter((o, i) => i !== q.ans).map(o => o.length))).map(q => q.id));
      assert.deepEqual(cue, [], 'no analysis-level key is more than 30% longer than every distractor');
      assert.deepEqual([fix.pa.applied, fix.pa.missed.length, fix.ppd.applied, fix.ppd.missed.length, fix.x.applied, fix.x.missed.length], [4, 0, 17, 0, 19, 0], 'distractor repairs all applied');
    }
    for (const [w, h] of [[820, 1180], [390, 844]]) {
      await page.setViewportSize({ width: w, height: h });
      for (const r of ['#lesson-pa-zoning', '#lesson-pa-site', '#lesson-pa-program', '#lesson-pa-budget', '#lesson-pa-building', '#lesson-pa-existing']) { await page.evaluate(x => { location.hash = x; }, r); await page.waitForTimeout(500);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 4), false, `no sideways page overflow at ${w}px on ${r}`);
        const small = await page.evaluate(() => [...document.querySelectorAll("[data-pax] svg")].map(s => s.getBoundingClientRect().width).filter(x => x < 280));
        assert.deepEqual(small, [], `drawings at least 280 px wide at ${w}px`); }
    }
    assert.deepEqual(errors, [], 'uncaught browser errors');
    console.log('pa division checks passed');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
