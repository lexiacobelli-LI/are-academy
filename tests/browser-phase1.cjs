// Phase 1 acceptance checks: routes and buttons, keyboard focus, search, dashboard measures, WCAG A/AA scan (axe-core)
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const BASE = 'http://127.0.0.1:8765/';
const ROUTES = ['#dashboard','#today','#divisions','#div-pcm','#lesson-pcm-delivery','#flashcards','#podcast','#reference','#exams','#sims','#cases','#case-fieldstone','#lnotes','#notes','#readiness','#tracker','#analytics','#planner','#settings','#data','#search','#quality'];
const SKIP = /delete|reset|wipe|clear|import|restore|endexam|submit|takebreak|discard|remove|del|purge|erase|forget|gsave|osave|test|ai|tutor/i;
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
      const page = await browser.newPage({ viewport });
      const errors = []; page.on('pageerror', e => errors.push(e.message));
      await page.goto(BASE + '#dashboard');
      await page.waitForFunction(() => window.ARE && ARE.E && document.getElementById('main'));
      await page.evaluate(() => { const E = ARE.E; E.questions.filter(q => q.div === 'pcm').slice(0, 30).forEach((q, i) => E.record(q.id, i % 3 !== 0, 'practice', { conf: 1 + (i % 3) })); E.save(); ARE.H.rerender(); });
      // every route renders; every visible non-destructive button runs without an uncaught error
      for (const r of ROUTES) {
        await page.evaluate(h => { location.hash = h; }, r); await page.waitForTimeout(250);
        assert.ok((await page.locator('#main').innerText()).length > 20, 'route renders ' + r);
        const acts = await page.evaluate(() => [...new Set([...document.querySelectorAll('#main [data-act]')].filter(e => e.offsetParent !== null && !e.disabled).map(e => e.dataset.act))]);
        for (const a of acts.filter(a => !SKIP.test(a)).slice(0, 12)) {
          await page.evaluate(h => { location.hash = h; }, r); await page.waitForTimeout(80);
          await page.evaluate(a => { const el = [...document.querySelectorAll('[data-act="' + a + '"]')].find(e => e.offsetParent !== null && !e.disabled); if (el) el.click(); }, a);
          await page.waitForTimeout(80);
        }
        await page.evaluate(() => { location.hash = '#dashboard'; }); await page.waitForTimeout(80);
      }
      // keyboard: skip link first, every focus stop named and visibly focused
      await page.goto(BASE + '#dashboard'); await page.waitForTimeout(500);
      // the skip link is the first focusable element in page order (the app may already have moved focus to the content)
      const first = await page.evaluate(() => { const el = [...document.querySelectorAll('a[href],button,input,select,textarea,summary,[tabindex]')].find(e => e.tabIndex >= 0 && !e.disabled && getComputedStyle(e).visibility !== 'hidden'); el.focus(); return el.innerText; });
      assert.match(first, /skip/i, 'skip link is the first focusable element');
      for (let i = 0; i < 30; i++) {
        await page.keyboard.press('Tab');
        const x = await page.evaluate(() => { const a = document.activeElement, cs = getComputedStyle(a); return { tag: a.tagName, name: (a.getAttribute('aria-label') || a.innerText || a.value || a.title || a.placeholder || '').trim(), ring: (cs.outlineStyle !== 'none' && cs.outlineWidth !== '0px') || cs.boxShadow !== 'none' }; });
        if (x.tag === 'BODY') break;
        assert.ok(x.name, 'focus stop has an accessible name: ' + x.tag);
        assert.ok(x.ring, 'focus stop shows a focus indicator: ' + x.tag + ' ' + x.name);
      }
      // search works from the page itself (phones have no sidebar search box)
      await page.evaluate(() => { location.hash = '#search'; }); await page.waitForTimeout(250);
      await page.fill('#psearch', 'multiplier'); await page.keyboard.press('Enter'); await page.waitForTimeout(250);
      assert.ok((await page.locator('#main').innerText()).length > 300, 'page search returns results');
      // dashboard keeps measures separate
      await page.evaluate(() => { location.hash = '#dashboard'; }); await page.waitForTimeout(300);
      const dash = await page.locator('#main').innerText();
      for (const label of ['Lessons completed', 'Competency shown', 'Evidence coverage', 'Accuracy, last 30 days', 'Retention reviews due', 'Practice exams taken']) assert.ok(dash.includes(label), 'dashboard shows ' + label);
      // WCAG 2 A/AA automated scan
      for (const r of ROUTES.slice(0, 14)) {
        await page.evaluate(h => { location.hash = h; }, r); await page.waitForTimeout(300);
        // wait for route transitions to finish: a fading page is briefly semi-transparent
        await page.evaluate(() => Promise.all(document.getAnimations().map(a => a.finished.catch(() => null))));
        await page.addScriptTag({ content: AXE });
        const v = await page.evaluate(async () => (await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } })).violations.map(x => x.id + ' (' + x.nodes.length + ')'));
        assert.deepEqual(v, [], 'axe violations on ' + r + ' at ' + viewport.width);
      }
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 4), false, 'no horizontal overflow');
      assert.deepEqual(errors, [], 'uncaught browser errors');
      await page.close();
      console.log('phase 1 browser checks passed at', viewport.width);
    }
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
