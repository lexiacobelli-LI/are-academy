// Weekly calendar (Platform Refinement 2D, 2026-12-14). Acceptance criteria from PLATFORM-PLAN.md:
// the days sum to the configured weekly minutes; missed work moves forward without exceeding a day's minutes;
// changing days or minutes updates the calendar at once. Property test over the Phase 1 configurations
// (4 division sets × 6 horizons × 5 day/minute settings = 120), each evaluated on every day of one week with
// randomly done, partly done and missed days.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const BASE = 'http://127.0.0.1:8765/';
const axePath = require.resolve('axe-core/axe.min.js');
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.clock.install({ time: new Date('2026-12-14T08:00:00') });   // a Monday
    await page.goto(BASE + '#dashboard'); await page.waitForFunction(() => window.ARE && ARE.E && ARE.E.calendar && ARE.E.plan);

    // 1. property test
    const prop = await page.evaluate(() => {
      const E = ARE.E, P = E.S.planner, bad = []; let n = 0, evals = 0, movedSeen = 0, carrySeen = 0;
      let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const mon = new Date('2026-12-14T00:00:00'), at = (i, h) => new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i, h).getTime();
      for (const divs of [['ppd'], ['pcm', 'pjm'], ['pa', 'ppd', 'pdd'], ['pcm', 'pjm', 'pa', 'ppd', 'pdd', 'ce']]) for (const wk of [1, 2, 3, 8, 16, 40]) for (const [d, m] of [[1, 15], [3, 20], [5, 30], [6, 90], [7, 240]]) {
        P.divs = divs.slice(); P.examDates = { [divs[0]]: E.localYMD(at(0, 12) + wk * 7 * 864e5) }; P.days = d; P.mins = m; delete P.wd; delete P.cal; P.sessions = []; E.S.time = []; E.normPlanner(P); n++;
        const C0 = E.calendar(at(0, 9)), studied = {};
        C0.days.forEach(x => { const r = rnd(); studied[x.i] = !x.study ? (r < 0.2 ? 30 : 0) : r < 0.35 ? x.planned : r < 0.6 ? Math.round(x.planned * r) : r < 0.85 ? 0 : x.planned + 20; });
        for (let day = 0; day < 7; day++) {
          E.S.time = []; for (let i = 0; i < day; i++) if (studied[i]) E.S.time.push({ t: at(i, 19), min: studied[i], kind: 'quiz' });
          const C = E.calendar(at(day, 9)); evals++;
          const key = [divs.join(','), wk, d, m, 'day' + day].join('|');
          const study = C.days.filter(x => x.study), past = C.days.filter(x => x.when === 'past'), ahead = C.days.filter(x => x.when !== 'past' && x.study);
          const sum = (a) => a.reduce((s, x) => s + x.min, 0);
          const pastDone = past.reduce((s, x) => s + x.items.reduce((t, y) => t + y.done, 0), 0), aheadMin = ahead.reduce((s, x) => s + sum(x.items), 0);
          if (C.total !== d * m || study.length !== d || study.some(x => x.planned !== m) || C.days.some(x => !x.study && x.planned)) bad.push(key + ' total');
          if (C.days.some(x => sum(x.items) > x.planned)) bad.push(key + ' over a day');
          if (C.items > d * m) bad.push(key + ' work beyond the week');
          if (C.items !== pastDone + aheadMin + C.carryMin) bad.push(key + ` lost work ${C.items} ≠ ${pastDone}+${aheadMin}+${C.carryMin}`);
          if (C.days.some(x => x.items.some(y => y.moved && y.moved >= x.ymd))) bad.push(key + ' moved backwards');
          if (C.carryMin > 0 && ahead.some(x => sum(x.items) < x.planned)) bad.push(key + ' carried while a day had room');
          past.filter(x => x.study).forEach(x => { const st = x.studied >= x.planned ? 'done' : x.studied > 0 ? 'partial' : 'missed'; if (x.status !== st) bad.push(key + ' status ' + x.ymd); });
          if (C.moved) movedSeen++; if (C.carryMin) carrySeen++;
        }
        // changing minutes or days updates at once
        P.mins = m + 15; E.normPlanner(P); let C = E.calendar(at(3, 9)); if (C.total !== d * (m + 15) || C.days.some(x => x.study && x.planned !== m + 15)) bad.push(divs + wk + d + m + ' minutes change');
        P.days = d === 7 ? 6 : d + 1; E.normPlanner(P); C = E.calendar(at(3, 9)); if (C.days.filter(x => x.study).length !== P.days || C.total !== P.days * (m + 15)) bad.push(divs + wk + d + m + ' days change');
      }
      return { n, evals, bad: bad.slice(0, 10), nbad: bad.length, movedSeen, carrySeen };
    });
    assert.equal(prop.n, 120); assert.equal(prop.evals, 840);
    assert.deepEqual(prop.bad, [], `calendar invariants (${prop.nbad} failures)`);
    assert.ok(prop.movedSeen > 50 && prop.carrySeen > 20, 'the random weeks exercised moving and carrying over');

    // 2. the planner: study-day toggles, inputs, statuses and moved work, on a Thursday after a done, a short and a missed day
    await page.evaluate(() => { localStorage.clear(); }); await page.reload(); await page.waitForFunction(() => window.ARE && ARE.JOURNEY && ARE.E);
    await page.click('[data-act="jrdiv"][data-div="ppd"]'); await page.fill('#jrDate', '2027-03-15'); await page.fill('#jrDays', '5'); await page.selectOption('#jrMins', '45'); await page.click('[data-act="jrsave"]'); await page.waitForTimeout(300);
    await page.evaluate(() => { const E = ARE.E; E.calendar(); E.S.time.push({ t: new Date('2026-12-14T19:00:00').getTime(), min: 45, kind: 'quiz' }, { t: new Date('2026-12-15T19:00:00').getTime(), min: 20, kind: 'quiz' }); E.save(); });
    await page.clock.setSystemTime(new Date('2026-12-17T08:00:00'));
    await page.evaluate(() => { location.hash = '#planner'; }); await page.waitForTimeout(500);
    const ui = await page.evaluate(() => { const li = [...document.querySelectorAll('#wkcal .cal-d')]; return { n: li.length, st: li.map(x => (x.querySelector('.cal-st') || {}).textContent || ''), today: li.findIndex(x => x.classList.contains('is-today')), moved: document.querySelectorAll('#wkcal li.moved').length, txt: document.getElementById('wkcal').innerText, open: !!document.querySelector('#wkcal .is-today a[href="#today"]') }; });
    assert.equal(ui.n, 7); assert.equal(ui.today, 3, 'Thursday is today');
    assert.deepEqual(ui.st, ['Done', 'Partly done', 'Missed', 'Today', '', 'Rest day', 'Rest day']);
    assert.ok(ui.moved >= 2, 'unfinished work shows as moved'); assert.match(ui.txt, /moved from Tue/); assert.match(ui.txt, /moved from Wed/); assert.match(ui.txt, /65 of 225 min studied/);
    assert.match(ui.txt, /doesn't fit this week[\s\S]*carries over to next week/); assert.ok(ui.open, "today links to Today's plan");
    // toggling a day updates days, the inputs and the calendar at once
    await page.click('#wkcal [data-act="calday"][data-wd="5"]'); await page.waitForTimeout(300);
    let r = await page.evaluate(() => ({ wd: ARE.E.S.planner.wd.join(''), days: document.getElementById('plDays').value, sat: document.querySelector('#wkcal .cal-d:nth-child(6) .cal-m').textContent, txt: document.querySelector('#wkcal p').textContent }));
    assert.deepEqual([r.wd, r.days, r.sat.trim()], ['012345', '6', '45 min'], 'Saturday became a study day'); assert.match(r.txt, /of 270 min studied · 6 study days × 45 min/);
    await page.fill('#plMins', '60'); await page.press('#plMins', 'Tab'); await page.waitForTimeout(400);
    r = await page.evaluate(() => document.querySelector('#wkcal p').textContent); assert.match(r, /of 360 min studied · 6 study days × 60 min/, 'minutes change updates the week');
    await page.fill('#plDays', '3'); await page.press('#plDays', 'Tab'); await page.waitForTimeout(400);
    r = await page.evaluate(() => [...document.querySelectorAll('#wkcal [data-act="calday"][aria-pressed="true"]')].map(b => b.dataset.wd).join(''));
    assert.equal(r, '024', 'three study days default to Mon, Wed, Fri');
    for (const i of ['0', '2']) await page.click(`#wkcal [data-act="calday"][data-wd="${i}"]`), await page.waitForTimeout(200);
    await page.click('#wkcal [data-act="calday"][data-wd="4"]'); await page.waitForTimeout(200);
    assert.equal(await page.evaluate(() => ARE.E.S.planner.wd.join('')), '4', 'at least one study day is kept');

    // 3. readable in light and dark, and fits a phone
    await page.addScriptTag({ path: axePath });
    for (const scheme of ['light', 'dark']) for (const w of [1280, 390]) {
      await page.emulateMedia({ colorScheme: scheme }); await page.setViewportSize({ width: w, height: 900 }); await page.evaluate(() => { location.hash = '#today'; }); await page.waitForTimeout(150); await page.evaluate(() => { location.hash = '#planner'; }); await page.waitForTimeout(400);
      const bad = await page.evaluate(async () => (await axe.run(document.getElementById('wkcal'), { runOnly: ['color-contrast', 'button-name', 'aria-allowed-attr', 'list', 'listitem'] })).violations.map(v => v.id + ':' + v.nodes.length));
      assert.deepEqual(bad, [], `${scheme} ${w}px: calendar accessibility`);
      if (w === 390) assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'fits a phone');
    }
    assert.deepEqual(errors, [], 'no browser errors');
    console.log(`calendar checks passed: ${prop.evals} evaluations over ${prop.n} configurations (${prop.movedSeen} with moved work, ${prop.carrySeen} with carry-over); planner interactions; accessibility`);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
