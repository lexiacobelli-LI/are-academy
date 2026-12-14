// Phase 10 PWA and multi-tab checks: offline use through the service worker, the offline notice and
// tutor message, the update notice (never during an exam), and one tab per active exam with a single submission.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const BASE = (process.env.PWA_BASE || 'http://localhost:8765/');
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const a = await ctx.newPage(); const errors = []; a.on('pageerror', e => errors.push(e.message));
    await a.goto(BASE + '#dashboard');
    await a.waitForFunction(() => window.ARE && ARE.E && ARE.E.questions && ARE.PWA);
    await a.evaluate(() => navigator.serviceWorker.ready); await a.reload(); await a.waitForFunction(() => window.ARE && ARE.PWA && navigator.serviceWorker.controller);
    // ---------- offline ----------
    await ctx.setOffline(true);
    await a.reload(); await a.waitForFunction(() => window.ARE && ARE.E && ARE.E.questions && ARE.E.questions.length > 100, null, { timeout: 20000 });
    await a.evaluate(() => window.dispatchEvent(new Event('offline'))); await a.waitForTimeout(200);
    assert.match(await a.locator('#pwaNet').innerText(), /You're offline\. Lessons, questions/, 'offline notice names what works');
    await a.evaluate(() => { location.hash = '#lesson-pcm-finance'; }); await a.waitForTimeout(400);
    assert.match(await a.locator('#main').innerText(), /Firm Financial Health/, 'lesson opens offline');
    await a.evaluate(() => ARE.H.startSession({ qids: ARE.E.questions.filter(q => q.type === 'mc').slice(0, 2).map(q => q.id), mode: 'practice', title: 'Offline' })); await a.waitForTimeout(300);
    assert.ok(await a.evaluate(() => document.querySelectorAll('.opt').length >= 2), 'practice works offline');
    const tutorMsg = await a.evaluate(async () => { ARE.AI.active = () => 'gemini'; try { await ARE.AI.call('r', [{ role: 'user', content: 'x' }], {}); return 'resolved'; } catch (e) { return ARE.AI.errText(e); } });
    assert.match(tutorMsg, /offline/i, 'tutor explains it needs a connection: ' + tutorMsg);
    await ctx.setOffline(false); await a.evaluate(() => window.dispatchEvent(new Event('online'))); await a.waitForTimeout(200);
    assert.equal(await a.locator('#pwaNet').count(), 0, 'notice clears when back online');
    // ---------- update notice: not during an exam, offered after ----------
    await a.evaluate(() => { location.hash = '#exams-full'; }); await a.waitForTimeout(300);
    await a.evaluate(() => document.querySelector('[data-act="form"][data-div="pcm"][data-form="A"]').click()); await a.waitForTimeout(500);
    const url0 = a.url();
    await a.evaluate(() => ARE.PWA.showUpdate()); await a.waitForTimeout(200);
    assert.equal(await a.locator('#pwaUpd').count(), 0, 'no update prompt during an exam'); assert.equal(a.url(), url0, 'no forced reload');
    // a refresh during the exam is the same tab: no notice, submission still possible
    await a.reload(); await a.waitForFunction(() => window.ARE && ARE.PWA && ARE.H.session && ARE.H.session()); await a.evaluate(() => { location.hash = '#quiz'; }); await a.waitForTimeout(800);
    assert.equal(await a.locator('#pwaTab').count(), 0, 'refreshing does not look like another tab');
    assert.equal(await a.evaluate(() => ARE.PWA.notOwner()), false, 'refreshed tab still owns the exam');
    // ---------- second tab: blocked, can take over, only one submission ----------
    const b = await ctx.newPage(); b.on('pageerror', e => errors.push(e.message));
    await b.goto(BASE + '#quiz'); await b.waitForFunction(() => window.ARE && ARE.PWA && ARE.H.session && ARE.H.session());
    await b.waitForTimeout(3500);
    assert.match(await b.locator('#pwaTab').innerText(), /open in another tab/, 'second tab is told the exam is open elsewhere');
    await b.evaluate(() => document.querySelector('[data-act="pwaclaim"]').click()); await b.waitForTimeout(3500);
    assert.equal(await b.locator('#pwaTab').count(), 0, 'second tab takes over');
    assert.match(await a.locator('#pwaTab').innerText(), /open in another tab/, 'first tab now shows the notice');
    const n0 = await a.evaluate(() => ARE.E.S.results.length);
    await a.evaluate(() => { const s = ARE.H.session(); s.start = Date.now() - s.limit - 2000; }); await a.waitForTimeout(2500);
    assert.equal(await a.evaluate(() => ARE.H.session().done), false, 'non-owner tab does not submit when time runs out');
    await b.evaluate(() => { const s = ARE.H.session(); s.start = Date.now() - s.limit - 2000; }); await b.waitForTimeout(2500);
    assert.equal(await b.evaluate(() => ARE.H.session().done), true, 'owner tab submits');
    const nb = await b.evaluate(() => ARE.E.S.results.length);
    assert.equal(nb, n0 + 1, 'exactly one result recorded');
    // after the exam the update prompt appears in the owning tab
    await b.evaluate(() => { ARE.PWA.update = true; location.hash = '#dashboard'; }); await b.waitForTimeout(400);
    assert.equal(await b.locator('#pwaUpd').count(), 1, 'update offered once the exam is over');
    assert.deepEqual(errors, [], 'uncaught browser errors');
    console.log('pwa, offline and multi-tab checks passed');
    await ctx.close();
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
