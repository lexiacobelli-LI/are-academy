// Phase 1 reliability audit (2026-12-14): each check reproduces a defect that was found, fixed and must stay fixed.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const BASE = 'http://127.0.0.1:8765/';
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE + '#dashboard');
    await page.waitForFunction(() => window.ARE && ARE.E && ARE.R && ARE.PATH && ARE.E.plan);

    // 1. Weekly activity split adds up exactly (was 155 of 150 min); multi-week plan never exceeds weekly hours
    const plan = await page.evaluate(() => { const bad = []; let n = 0; const P = ARE.E.S.planner;
      for (const divs of [['ppd'], ['pcm', 'pjm'], ['pa', 'ppd', 'pdd'], ['pcm', 'pjm', 'pa', 'ppd', 'pdd', 'ce']]) for (const wk of [1, 2, 3, 8, 16, 40]) for (const [d, m] of [[1, 15], [3, 20], [5, 30], [6, 90], [7, 240]]) {
        P.divs = divs.slice(); P.examDates = { [divs[0]]: ARE.E.localYMD(Date.now() + wk * 7 * 864e5) }; P.days = d; P.mins = m; ARE.E.normPlanner(P); n++;
        const pl = ARE.E.plan(), W = ARE.PATH.week(), lim = ARE.E.weekly().hours;
        if (!pl) { bad.push('no plan ' + divs + wk); continue; }
        const sum = pl.sched.reduce((a, w) => a + w.hours, 0), wsum = W.rows.reduce((a, r) => a + r[1], 0);
        if (pl.sched.some(w => w.hours > lim + 0.01) || Math.abs(sum - pl.scheduled) > 0.01 || pl.scheduled > pl.total + 0.01 || wsum !== d * m || W.rows.some(r => r[1] <= 0)) bad.push([divs, wk, d, m, sum, pl.total, wsum].join('|'));
      } return { n, bad }; });
    assert.equal(plan.n, 120); assert.deepEqual(plan.bad, [], 'planner and weekly split stay within the configured time');

    // 2. One source for weekly time and exam date: onboarding-style data (per-division dates only, no legacy date)
    const one = await page.evaluate(() => { const S = ARE.E.sanitize({ planner: { divs: ['ppd'], examDates: { ppd: '2030-06-01' }, hours: 6 } }); return S.planner; });
    assert.equal(one.examDate, '2030-06-01', 'legacy exam date derived from per-division dates');
    assert.equal(one.days * one.mins / 60, one.hours, 'days × minutes equals hours'); assert.equal(one.hours, 6);

    // 3. Durations in NCARB style; no "h h"; recommendation minutes parsed correctly
    const dur = await page.evaluate(() => ({ f: ['2 h 40 min', '3 h 00 min', '4 h 05 min', '45 min'].map(ARE.fmtDur), m: ARE.DIVISIONS.map(d => ARE.durMin(d.time)) }));
    assert.deepEqual(dur.f, ['2 hr 40 min', '3 hr', '4 hr 5 min', '45 min']);
    assert.deepEqual(dur.m, [160, 180, 180, 245, 245, 180], 'NCARB test durations (ARE 5.0 Guidelines) in minutes');
    for (const h of ['#exams-full', '#divisions', '#div-pjm']) { await page.evaluate(x => { location.hash = x; }, h); await page.waitForTimeout(400);
      const t = await page.evaluate(() => document.getElementById('main').innerText); assert.ok(!/\b\d+ h h\b/.test(t), h + ' shows no "h h"'); }
    const links = await page.evaluate(() => [...document.querySelectorAll('#main a[href^="https://www.ncarb.org/"]')].map(a => a.href));
    assert.ok(links.some(u => /project-management$/.test(u)) && links.some(u => /ARE-5-Guidelines\.pdf$/.test(u)), 'official NCARB links on the division page');

    // 3b. NCARB cognitive level and weight range recorded for every objective (ARE 5.0 Guidelines, Oct 2026; added 2026-12-14),
    //     and in every section the objective midpoints fall inside the published section range
    const ncarb = await page.evaluate(() => { const out = { n: 0, missing: [], bad: [] }; ARE.DIVISIONS.forEach(d0 => { const d = ARE.DIV[d0.id];
      d.objectives.forEach(o => { out.n++; if (!o.pct || !/^(U\/A|A\/E)$/.test(o.lvl || '')) out.missing.push(o.key); });
      d.sections.forEach(s => { const sum = d.objectives.filter(o => o.sec === s.n && o.pct).reduce((a, o) => a + (o.pct[0] + o.pct[1]) / 2, 0); if (sum < s.w[0] || sum > s.w[1]) out.bad.push(d.code + ' ' + s.n + ': ' + sum); }); }); return out; });
    assert.equal(ncarb.n, 91); assert.deepEqual(ncarb.missing, [], 'every objective has an NCARB level and weight'); assert.deepEqual(ncarb.bad, [], 'objective weights agree with section weights');

    // 4. Question counts: one set for "seen" and the total, matching the bank figure (stand-alone + case items)
    const cnt = await page.evaluate(() => { const tot = ARE.DIVISIONS.reduce((s, d) => s + ARE.R.div(d.id).progress.questions[1], 0);
      const bank = ARE.E.questions.filter(q => !ARE.E.generated(q)).length + ARE.CASES.reduce((s, c) => s + c.questions.length, 0); return { tot, bank }; });
    assert.equal(cnt.tot, cnt.bank, 'readiness totals add up to the bank');
    await page.evaluate(() => { location.hash = '#exams'; }); await page.waitForTimeout(400);
    assert.match(await page.locator('#main .eyebrow').first().innerText(), new RegExp(cnt.bank.toLocaleString('en-US') + ' original items in the bank \\(.*stand-alone \\+ \\d+ in case studies\\)', 'i'));

    // 5. Familiar questions are not sufficient evidence
    const fam = await page.evaluate(() => { const E = ARE.E, R = ARE.R, DAY = 864e5, now = Date.now(), keep = E.S.attempts;
      const obj = Object.keys(ARE.OBJ).find(o => { const qs = E.objQAll[o].map(id => E.QMAP[id]).filter(q => q.type === 'mc'); return qs.filter(q => R.level(q) === 'recall').length >= 3 && qs.filter(q => R.level(q) !== 'recall').length >= 2; });
      const qs = E.objQAll[obj].map(id => E.QMAP[id]).filter(q => q.type === 'mc'), rec = qs.filter(q => R.level(q) === 'recall'), app = qs.filter(q => R.level(q) !== 'recall');
      const mk = (q, d, ok) => ({ q: q.id, ok, d: q.diff || 1, t: now - d * DAY, m: 'practice', v: 2 });
      const run = (list) => { E.S.attempts = list; E._memo = null; R.setConfig({}); return { s: R.obj(obj).status, acc: Math.round(E.comp(obj).score * 100) }; };
      const base = [mk(rec[0], 10, true), mk(rec[1], 10, true), mk(rec[2], 9, true)];
      const out = { one: run(base.concat([mk(app[0], 10, true), mk(app[0], 6, true)])), two: run(base.concat([mk(app[0], 10, true), mk(app[1], 6, true)])),
        rep: run([mk(app[0], 20, false), mk(app[1], 20, false), mk(app[0], 15, true), mk(app[1], 15, true), mk(app[0], 10, true), mk(app[1], 10, true), mk(app[0], 5, true), mk(app[1], 5, true)]) };
      E.S.attempts = keep; E._memo = null; R.setConfig({}); return out; });
    assert.equal(fam.one.s, 'recall', 'one application question answered twice is not Proficient');
    assert.equal(fam.two.s, 'applied', 'two different application questions can be Proficient');
    assert.ok(fam.rep.acc < 60 && fam.rep.s === 'weak', 'repeating two missed questions does not inflate accuracy (' + fam.rep.acc + '%)');

    assert.deepEqual(errors, [], 'no browser errors');
    console.log('reliability checks passed: planner 120 configs; one planner source; NCARB durations and links; counts ' + cnt.bank + '; familiarity (' + JSON.stringify(fam) + ')');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
