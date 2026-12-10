// Curriculum registry integrity: official structure (checked against NCARB, ARE 5.0 Guidelines,
// effective October 1, 2026, retrieved 2026-12-10), objective and concept mapping, case exhibit
// references, and separate practice forms where the bank supports them.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const BASE = 'http://127.0.0.1:8765/';
const OFFICIAL = { pcm: [65, '2 h 40 min', 4, 12, [23, 32, 25, 20], 6], pjm: [75, '3 h 00 min', 5, 17, [10, 20, 28, 20, 22], 7], pa: [75, '3 h 00 min', 4, 16, [17.5, 19, 24, 40], 7],
  ppd: [100, '4 h 05 min', 5, 17, [13, 19, 22, 35, 11], 9], pdd: [100, '4 h 05 min', 5, 17, [34, 35, 15, 11, 5], 9], ce: [75, '3 h 00 min', 4, 12, [20, 35, 35, 10], 7] };
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    await page.goto(BASE + '#dashboard'); await page.waitForFunction(() => window.ARE && ARE.E && ARE.E.questions);
    const r = await page.evaluate(() => { const E = ARE.E;
      const divs = Object.fromEntries(Object.values(ARE.DIV).map(d => [d.id, [d.items, d.time, d.sections.length, d.sections.reduce((a, s) => a + s.obj.length, 0), d.sections.map(s => s.mid), Number((/Up to (\d)/.exec(d.cases || '') || [])[1])]]));
      const badObj = E.questions.filter(q => !ARE.OBJ[q.obj]).map(q => q.id);
      const caseBad = []; (ARE.CASES || []).forEach(c => { const ids = new Set(c.resources.map(x => x.id).filter(Boolean)); c.questions.forEach(q => { if (!ARE.OBJ[q.obj]) caseBad.push(q.id + ' obj'); (q.ex || []).forEach(x => { if (!ids.has(x)) caseBad.push(q.id + ' ' + x); }); }); });
      const noLesson = Object.keys(ARE.OBJ).filter(k => !E.lessons.some(l => (l.obj || []).includes(k)));
      const noConcept = Object.keys(ARE.OBJ).filter(k => !Object.values(ARE.CONCEPTS).some(c => (c.objs || []).includes(k)));
      const lessonObj = E.lessons.flatMap(l => (l.obj || []).filter(o => !ARE.OBJ[o]).map(o => l.id + ':' + o));
      const ov = (d) => { const S = ['A', 'B', 'C'].map(f => { const F = E.buildForm(d, f); return new Set(F.ids.slice(0, F.discrete)); }); return [[0, 1], [0, 2], [1, 2]].map(([a, b]) => [...S[a]].filter(x => S[b].has(x)).length); };
      const ids = E.questions.map(q => q.id); const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
      return { divs, badObj, caseBad, noLesson, noConcept, lessonObj, ovPcm: ov('pcm'), ovPa: ov('pa'), dup, nObj: Object.keys(ARE.OBJ).length }; });
    for (const [d, want] of Object.entries(OFFICIAL)) assert.deepEqual(r.divs[d], want, d + ' matches the ARE 5.0 Guidelines (Oct 2026)');
    assert.equal(r.nObj, 91, '91 official objectives');
    assert.deepEqual(r.badObj, [], 'every question maps to an official objective');
    assert.deepEqual(r.caseBad, [], 'every case question cites existing exhibits and objectives');
    assert.deepEqual(r.lessonObj, [], 'every lesson objective is official');
    assert.deepEqual(r.noLesson, [], 'every objective has at least one lesson');
    assert.deepEqual(r.noConcept, [], 'every objective has at least one concept (retention scheduling)');
    assert.deepEqual(r.dup, [], 'question ids are unique');
    const forced = await page.evaluate(() => [ARE.E.forcedOverlap('pcm'), ARE.E.forcedOverlap('pa')]);
    const sum = (a) => a.reduce((x, y) => x + y, 0);
    assert.ok(sum(r.ovPcm) <= forced[0] + 3 && sum(r.ovPa) <= forced[1] + 3, 'PcM and PA form overlap stays within 3 of the minimum the eligible pool forces (' + forced + '): ' + r.ovPcm + ' / ' + r.ovPa);
    console.log('curriculum registry checks passed');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
