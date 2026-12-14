// Visual and accessibility pass (Platform Refinement 2F, 2026-12-14). Acceptance criteria from PLATFORM-PLAN.md:
// axe-core finds no serious or critical violations on the main views; tap targets are at least 44 px and nothing
// scrolls sideways at 360 px; case previews come only from existing exhibits; screenshots are kept for review
// (set SHOTS=<folder> to save them; CI uploads them as the "screenshots-2f" artifact).
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const BASE = 'http://127.0.0.1:8765/';
const axePath = require.resolve('axe-core/axe.min.js');
const SHOTS = process.env.SHOTS || '';
const VIEWS = ['#dashboard', '#today', '#divisions', '#lesson-ppd-heightarea', '#quiz', '#flashcards', '#exams', '#exams-full', '#cases', '#readiness-ppd', '#planner', '#notes', '#reference'];
(async () => {
  if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  const problems = [];
  try {
    for (const scheme of ['light', 'dark']) for (const w of [360, 768, 1280]) {
      const page = await browser.newPage({ viewport: { width: w, height: 800 }, colorScheme: scheme });
      const errors = []; page.on('pageerror', e => errors.push(e.message));
      await page.goto(BASE + '#dashboard'); await page.waitForFunction(() => window.ARE && ARE.JOURNEY && ARE.E && ARE.E.questions.length > 100);
      await page.click('[data-act="jrdiv"][data-div="ppd"]'); await page.fill('#jrDate', '2027-03-15'); await page.click('[data-act="jrsave"]'); await page.waitForTimeout(300);
      await page.addScriptTag({ path: axePath });
      for (const v of VIEWS) {
        if (v === '#quiz') { await page.evaluate(() => { location.hash = '#exams'; }); await page.waitForTimeout(300); await page.click('[data-act="adaptset"][data-n="10"]'); await page.waitForTimeout(400);
          await page.evaluate(() => { const o = document.querySelector('#main .opt, #main [data-opt], #main input[type=radio]'); if (o) o.click(); }); await page.waitForTimeout(300); }
        else { await page.evaluate(h => { location.hash = h; }, v); }
        await page.waitForTimeout(700);   // let entrance transitions finish before measuring colour
        await page.waitForFunction(() => !document.querySelector('#celebrate .cel'), null, { timeout: 8000 });   // a celebration popup covers content for under 5 s
        const r = await page.evaluate(async (w) => {
          const res = await axe.run(document, { resultTypes: ['violations'] });
          const ax = res.violations.filter(x => ['serious', 'critical'].includes(x.impact)).map(x => `${x.id} (${x.impact}): ${x.nodes.slice(0, 3).map(n => n.target.join(' ')).join(' | ')}`);
          const shown = (e) => e.offsetParent && !(e.closest('details:not([open])') && !e.closest('summary')) && getComputedStyle(e).visibility !== 'hidden';
          let small = [], overlap = [];
          if (w === 360) {
            // links inside sentences (display: inline) are exempt, as in WCAG 2.5.5; a checkbox is measured by its label
            small = [...document.querySelectorAll('#main a[href], #main button, #main input:not([type=hidden]), #main select, #main summary, .topbar button, .topbar a[href], .bottomnav a, .bottomnav button')]
              .filter(e => shown(e) && getComputedStyle(e).display !== 'inline').map(e => { const t = (e.matches('input[type=checkbox], input[type=radio]') && e.closest('label')) || e, b = t.getBoundingClientRect(); return { e, b }; })
              .filter(({ b }) => b.width && b.height && (b.height < 43.5 || b.width < 43.5)).map(({ e, b }) => `${e.tagName}.${String(e.className).split(' ')[0]} "${(e.textContent || e.value || '').trim().slice(0, 20)}" ${Math.round(b.width)}×${Math.round(b.height)}`);
            const els = [...document.querySelectorAll('#main button, #main a.btn, #main .chip, #main .tabs button, #main .ptabs a, .divf-b')].filter(shown);
            for (let i = 0; i < els.length; i++) for (let j = i + 1; j < Math.min(els.length, i + 8); j++) { if (els[i].contains(els[j]) || els[j].contains(els[i])) continue;
              const a = els[i].getBoundingClientRect(), c = els[j].getBoundingClientRect(); if (Math.min(a.right, c.right) - Math.max(a.left, c.left) > 3 && Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top) > 3) overlap.push(els[i].textContent.trim().slice(0, 16) + ' / ' + els[j].textContent.trim().slice(0, 16)); }
          }
          return { ax, small: small.slice(0, 6), nsmall: small.length, overlap: overlap.slice(0, 4), over: document.documentElement.scrollWidth - window.innerWidth };
        }, w);
        const k = `${v} ${w}px ${scheme}`;
        r.ax.forEach(x => problems.push(k + ' axe ' + x));
        if (r.nsmall) problems.push(`${k} ${r.nsmall} tap targets under 44 px: ${r.small.join('; ')}`);
        if (r.overlap.length) problems.push(`${k} overlapping controls: ${r.overlap.join('; ')}`);
        if (r.over > 1 && w <= 768) problems.push(`${k} scrolls sideways by ${r.over}px`);
        if (SHOTS && (scheme === 'light' || w === 1280)) await page.screenshot({ path: path.join(SHOTS, `${v.slice(1)}-${w}-${scheme}.jpg`), type: 'jpeg', quality: 70 });
        if (v === '#quiz') { await page.evaluate(() => { location.hash = '#exams'; }); await page.waitForTimeout(300); await page.evaluate(() => { const b = document.querySelector('[data-act="discard"]'); if (b) b.click(); }); await page.waitForTimeout(200); }
      }
      if (errors.length) problems.push(`${w}px ${scheme} browser errors: ${errors.join(' | ')}`);
      await page.close();
    }

    // case previews come only from each case's own exhibits
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto(BASE + '#cases'); await page.waitForFunction(() => window.ARE && ARE.CASES); await page.waitForTimeout(400);
    // compare drawings as parsed by the browser: same elements and attributes, ignoring the preview's id prefix and the attributes it drops (role, label, tabindex)
    const pv = await page.evaluate(() => { const norm = (s) => { const t = document.createElement('div'); t.innerHTML = typeof s === 'string' ? s : s.outerHTML; const el = t.firstElementChild; [el, ...el.querySelectorAll('*')].forEach(n => { ['role', 'aria-label', 'tabindex'].forEach(a => n.removeAttribute(a)); [...n.attributes].forEach(a => { const v = a.value.replace(/^pv-/, '').replace(/url\(#pv-/g, 'url(#').replace(/^#pv-/, '#'); if (v !== a.value) n.setAttribute(a.name, v); }); }); return el.outerHTML.replace(/\s+/g, ' ').trim(); };
      const cards = [...document.querySelectorAll('#main a.lessoncard')];
      return cards.map(a => { const c = ARE.CASES.find(x => '#' + x.id === a.getAttribute('href')), fig = a.querySelector('figure.case-pv svg');
        const ex = c.resources.find(r => /<svg[\s>]/.test(r.html || '')), src = ex ? ex.html.match(/<svg[\s\S]*?<\/svg>/)[0] : null;
        return { id: c.id, has: !!fig, want: !!src, same: fig && src ? norm(fig) === norm(src) : null, cap: (a.querySelector('figcaption') || {}).textContent || '', ex: ex ? ex.id + ' · ' + ex.name : '' }; }); });
    pv.forEach(x => { if (x.has !== x.want) problems.push(`${x.id}: preview ${x.has ? 'shown without' : 'missing for'} an exhibit drawing`); if (x.has && !x.same) problems.push(`${x.id}: preview differs from its exhibit`); if (x.has && x.cap !== x.ex) problems.push(`${x.id}: caption "${x.cap}" ≠ "${x.ex}"`); });
    assert.ok(pv.filter(x => x.has).length >= 3, 'the cases with drawn exhibits show them');
    await page.close();
    assert.deepEqual(problems, [], problems.length + ' problems');
    console.log(`visual and accessibility checks passed: ${VIEWS.length} views × 3 widths × 2 themes; tap targets and overlap at 360 px; ${pv.filter(x => x.has).length} case previews match their exhibits${SHOTS ? '; screenshots in ' + SHOTS : ''}`);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
