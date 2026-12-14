// One division filter (Platform Refinement 2B, 2026-12-14). Acceptance criteria from PLATFORM-PLAN.md: one filter
// at the top of Library, Flashcards, Practice, Cases, Progress and Notes; choosing a division filters each view;
// "All" restores them; the choice survives a reload. Each view is checked separately.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const BASE = 'http://127.0.0.1:8765/';
const axePath = require.resolve('axe-core/axe.min.js');
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE + '#library'); await page.waitForFunction(() => window.ARE && ARE.DF && ARE.E && ARE.L && ARE.E.questions.length > 100);
    const go = async (h) => { await page.evaluate(x => { location.hash = x; }, h); await page.waitForTimeout(300); };
    const pick = async (d) => { await page.click(`.divf [data-div="${d}"]`); await page.waitForTimeout(300); };
    const pressed = () => page.evaluate(() => [...document.querySelectorAll('.divf [aria-pressed="true"]')].map(b => b.dataset.div));

    // fictional records in two divisions so every view has something to filter
    await page.evaluate(() => { const E = ARE.E, L = ARE.L, now = Date.now(), DAY = 864e5;
      const q = (div) => E.questions.filter(x => x.div === div && x.type === 'mc' && !x.case);
      [...q('ppd').slice(0, 6), ...q('pcm').slice(0, 6)].forEach((x, i) => E.S.attempts.push({ q: x.id, ok: false, d: 1, t: now - DAY - i * 1000, m: 'practice', v: 2, c: 2 }));
      E.S.flags[q('ppd')[0].id] = true; E.S.flags[q('pcm')[0].id] = true;
      E.S.results.push({ t: now - 2 * DAY, mode: 'practice', div: 'ppd', title: 'PPD seeded', correct: 3, n: 6 }, { t: now - DAY, mode: 'practice', div: 'pcm', title: 'PcM seeded', correct: 3, n: 6 }, { t: now - 3600e3, mode: 'review', div: null, title: 'Mixed seeded', correct: 4, n: 8 });
      const lp = E.lessons.find(l => l.div === 'ppd'), lc = E.lessons.find(l => l.div === 'pcm');
      E.S.notes['lesson:' + lp.id] = 'Seeded note alpha'; E.S.notes['lesson:' + lc.id] = 'Seeded note beta';
      E.S.bookmarks.push({ kind: 'lesson', id: lp.id, label: lp.title }, { kind: 'lesson', id: lc.id, label: lc.title }, { kind: 'term', id: 'Seeded term', label: 'Seeded term' });
      L.addTrigger(ARE.DIV.ppd.objectives[0].key, 'wrong', {}); L.addTrigger(ARE.DIV.pcm.objectives[0].key, 'wrong', {});
      E._memo = null; E.save(); });

    // Library
    await go('#library'); assert.deepEqual(await pressed(), ['all'], 'starts at All');
    const libAll = await page.locator('#main .lessoncard').count();
    await pick('ppd'); assert.deepEqual(await pressed(), ['ppd']);
    const lib = await page.evaluate(() => ({ n: document.querySelectorAll('#main .lessoncard').length, want: ARE.E.lessons.filter(l => l.div === 'ppd').length, codes: [...document.querySelectorAll('#main .lessoncard')].every(c => /PPD/.test(c.innerText)) }));
    assert.equal(lib.n, lib.want, 'Library: PPD lessons only'); assert.ok(lib.codes); assert.ok(lib.n < libAll);

    // the choice survives a reload and carries to the other views
    await page.reload(); await page.waitForFunction(() => window.ARE && ARE.DF); await page.waitForTimeout(400);
    assert.deepEqual(await pressed(), ['ppd'], 'filter survives a reload');

    // Flashcards
    await go('#flashcards');
    const fc = await page.evaluate(() => ({ head: (document.querySelector('.fcstudy .row.between a') || {}).textContent || '', n: +((document.querySelector('.fcstudy .mono') || {}).textContent || '').replace(/^Card \d+ of (\d+).*/, '$1'), chips: [...document.querySelectorAll('[data-act="fcf"]')].map(b => b.dataset.f) }));
    assert.match(fc.head, /^PPD/, 'Flashcards: deck is PPD'); assert.ok(!fc.chips.includes('ppd'), 'no second division filter in Flashcards');
    await pick('all'); const fcAll = await page.evaluate(() => +document.querySelector('.fcstudy .mono').textContent.replace(/^Card \d+ of (\d+).*/, '$1'));
    assert.ok(fcAll > fc.n, 'Flashcards: All restores the full deck'); await pick('ppd');

    // Practice: adaptive counts, builder, full-length, coverage, history
    await go('#exams');
    const ad = await page.evaluate(() => ({ missed: +document.querySelector('[data-act="review-missed"] b').textContent, flagged: +document.querySelector('[data-act="review-flagged"] b').textContent, div: document.getElementById('pxAdaptDiv').value,
      want: ARE.E.missedIds(q => q.div === 'ppd').length }));
    assert.deepEqual([ad.missed, ad.flagged, ad.div], [ad.want, 1, 'ppd'], 'Practice: missed, flagged and adaptive set follow the filter');
    await page.click('[data-act="review-missed"]'); await page.waitForTimeout(300);
    assert.ok(await page.evaluate(() => ARE.H.session().qids.every(id => ARE.E.QMAP[id].div === 'ppd')), 'missed set stays in PPD');
    await go('#exams'); await page.evaluate(() => { const b = document.querySelector('[data-act="discard"]'); if (b) b.click(); }); await page.waitForTimeout(200);
    await go('#exams-custom'); assert.equal(await page.inputValue('#px-custom [data-p5="div"]'), 'ppd', 'builder division is the filter');
    await page.selectOption('#px-custom [data-p5="div"]', 'pjm'); await page.waitForTimeout(300);
    assert.deepEqual(await pressed(), ['pjm'], 'changing the builder division changes the one filter'); await pick('ppd');
    await go('#exams-full'); assert.equal(await page.locator('#px-forms .fx-card').count(), 1, 'Full-length: one division');
    await go('#exams-coverage'); assert.equal(await page.locator('#px-coverage details').count(), 1); assert.equal(await page.locator('#px-objcov details').count(), 1);
    await go('#exams-history');
    const hi = await page.evaluate(() => ({ rows: [...document.querySelectorAll('#px-hist tbody tr')].map(r => r.innerText), txt: document.getElementById('px-hist').innerText }));
    assert.ok(hi.rows.length === 1 && /PPD\)? seeded/.test(hi.rows[0]), 'History: PPD sessions only'); assert.match(hi.txt, /2 sessions in other divisions or mixed are hidden/);

    // Cases
    await go('#cases');
    const cs = await page.evaluate(() => ({ n: document.querySelectorAll('#main .lessoncard').length, want: ARE.CASES.filter(c => c.divs.includes('ppd')).length }));
    assert.ok(cs.want > 0); assert.equal(cs.n, cs.want, 'Cases: PPD cases only');

    // Progress: readiness shows the division report; competency lists one division; All restores the overview
    await go('#readiness'); assert.match(await page.locator('#main h1').first().innerText(), /Project Planning & Design/, 'Readiness: PPD report');
    await go('#tracker'); assert.equal(await page.locator('#main details.qrev').count(), 1, 'Competency: one division');
    await go('#readiness'); await pick('all'); assert.equal(await page.evaluate(() => location.hash), '#readiness');
    assert.equal(await page.locator('#main .rtbl tbody tr').count(), 6, 'Readiness: All restores six divisions');
    await go('#readiness-pa'); assert.deepEqual(await pressed(), ['pa'], 'opening a division report sets the filter');
    await page.click('#main [data-act="divf"][data-div="all"]'); await page.waitForTimeout(300); assert.deepEqual(await pressed(), ['all'], '"All divisions" link clears it');
    await pick('ppd');

    // Notes: learning notes and lesson notes/bookmarks
    await go('#lnotes');
    const ln = await page.evaluate(() => ({ keys: [...new Set([...document.querySelectorAll('#main a[href^="#note-"]')].map(a => a.getAttribute('href').slice(6)))], sel: !!document.getElementById('lnDiv'), secs: [...document.querySelectorAll('#lnSec option')].slice(1).every(o => o.value.startsWith('ppd|')) }));
    assert.ok(ln.keys.length >= 1 && ln.keys.every(k => k.startsWith('ppd-')), 'Learning notes: PPD only'); assert.equal(ln.sel, false, 'no second division filter'); assert.ok(ln.secs);
    await go('#notes');
    const nt = await page.evaluate(() => document.getElementById('main').innerText);
    assert.match(nt, /Seeded note alpha/); assert.doesNotMatch(nt, /Seeded note beta/); assert.match(nt, /Seeded term/, 'bookmarks without a division stay');
    await pick('all'); assert.match(await page.evaluate(() => document.getElementById('main').innerText), /Seeded note beta/, 'Notes: All restores');

    // the filter is not shown where it does not apply, and it is readable in light and dark
    for (const h of ['#dashboard', '#planner', '#reference', '#analytics']) { await go(h); assert.equal(await page.locator('.divf').count(), 0, h + ' has no division filter'); }
    await page.addScriptTag({ path: axePath });
    for (const scheme of ['light', 'dark']) { await page.emulateMedia({ colorScheme: scheme }); await go('#library'); await pick('ppd');
      const bad = await page.evaluate(async () => (await axe.run(document.querySelector('.divf'), { runOnly: ['color-contrast', 'aria-allowed-attr', 'button-name'] })).violations.map(v => v.id));
      assert.deepEqual(bad, [], scheme + ': filter contrast and names'); }
    await page.setViewportSize({ width: 390, height: 844 }); await go('#cases');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'fits a phone');
    assert.deepEqual(errors, [], 'no browser errors');
    console.log('division filter checks passed: Library, Flashcards, Practice (5 views), Cases, Progress, Notes; reload; All');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
