// Home (Platform Refinement 2C, Blueprint arcade identity, 2026-12-14): acceptance criteria from PLATFORM-PLAN.md.
// The session's Start button is visible without scrolling at desktop and phone sizes; the page is at least 40%
// shorter than before (2,442 px desktop, 3,652 px phone with the same fictional two-week state); the required
// measures stay on Home; no colour-contrast violations in light or dark.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const BASE = 'http://127.0.0.1:8765/';
const axePath = require.resolve('axe-core/axe.min.js');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const out = [];
  try {
    for (const [w, h, before] of [[1280, 900, 2442], [390, 844, 3652]]) for (const scheme of ['light', 'dark']) {
      const page = await browser.newPage({ viewport: { width: w, height: h }, colorScheme: scheme });
      const errors = []; page.on('pageerror', e => errors.push(e.message));
      await page.goto(BASE + '#dashboard'); await page.waitForFunction(() => window.ARE && ARE.JOURNEY && ARE.E);
      await page.click('[data-act="jrdiv"][data-div="ppd"]'); await page.fill('#jrDate', '2027-03-15'); await page.fill('#jrDays', '5'); await page.selectOption('#jrMins', '45'); await page.click('[data-act="jrsave"]'); await page.waitForTimeout(400);
      await page.evaluate(() => { const E = ARE.E, DAY = 864e5, now = Date.now(); E.questions.filter(q => q.div === 'ppd' && q.type === 'mc').slice(0, 60).forEach((q, i) => E.S.attempts.push({ q: q.id, ok: i % 3 !== 0, d: q.diff || 1, t: now - (14 - (i % 14)) * DAY, m: 'practice', v: 2, c: 2, s: 70 })); E._memo = null; E.save(); ARE.L.buildToday(45); E.save(); location.hash = '#dashboard'; });
      await page.waitForTimeout(800);
      const r = await page.evaluate(() => { const sc = document.getElementById('scroller') || document.scrollingElement, b = document.querySelector('.d-sheet [data-act="planstep"]');
        const rb = b && b.getBoundingClientRect(); return { H: sc.scrollHeight, start: !!b && rb.bottom <= window.innerHeight && rb.top >= 0, txt: document.getElementById('main').innerText,
          steps: document.querySelectorAll('.sh-steps li').length, sum: [...document.querySelectorAll('.sh-steps .m')].reduce((a, e) => a + parseInt(e.textContent), 0), rows: document.querySelectorAll('#pwpath .ws-list > li').length }; });
      assert.ok(r.start, `${w}px ${scheme}: Start button visible without scrolling`);
      assert.ok(r.H <= before * 0.6, `${w}px ${scheme}: Home ${r.H}px is at least 40% shorter than ${before}px`);
      assert.equal(r.sum, 45, 'steps add up to the session length'); assert.equal(r.rows, 6, 'six divisions in Where you stand');
      for (const label of ['Lessons completed', 'Competency shown', 'Evidence coverage', 'Accuracy, last 30 days', 'Retention reviews due', 'Practice exams taken', 'This week', 'Reviews due']) assert.ok(r.txt.includes(label), 'Home shows ' + label);
      await page.addScriptTag({ path: axePath });
      const v = await page.evaluate(async () => (await axe.run(document, { runOnly: ['color-contrast'] })).violations.flatMap(x => x.nodes.map(n => n.target.join(' '))));
      assert.deepEqual(v, [], `${w}px ${scheme}: no contrast violations`);
      assert.deepEqual(errors, [], 'no browser errors');
      out.push(`${w}px ${scheme} ${r.H}px`); await page.close();
    }
    console.log('home checks passed: ' + out.join('; '));
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
