/* Guided study pathway and exam readiness check (pathway.js): study journeys with synthetic answer
   histories. The histories are test fixtures built in the page; no student data is involved. */
const { chromium } = require('playwright');
const assert = require('assert');
const BASE = process.env.BASE || 'http://127.0.0.1:8765/';
(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE); await page.waitForFunction(() => window.ARE && ARE.PATH && ARE.R);
    const fresh = () => page.evaluate(() => { const S = ARE.E.S; S.attempts = []; S.results = []; S.lessons = {}; S.planner.divs = []; S.planner.examDates = {}; S.onboard = { t: Date.now(), skipped: true }; ARE.E.save(); });
    const go = async (h) => { await page.evaluate(x => { location.hash = x; }, h); await page.waitForTimeout(450); };
    /* helper in the page: answers on distinct application-level questions spread over days */
    await page.evaluate(() => { window.__mk = (objs, opts) => { const o = Object.assign({ per: 6, ok: 1, days: 3, conf: 3, retestAfter: 0 }, opts || {}); const E = ARE.E, now = Date.now(), DAY = 864e5, out = [];
      objs.forEach(k => { const qs = E.questions.filter(q => q.obj === k && !q.case && E.examEligible(q) && ARE.R.level(q) !== 'recall').slice(0, o.per);
        qs.forEach((q, i) => { const t = now - (o.days - (i % o.days)) * DAY - i * 6e4; out.push({ q: q.id, ok: Math.random() < o.ok, d: q.diff || 1, t, m: 'practice', v: 2, c: o.conf });
          if (o.retestAfter) out.push({ q: q.id, ok: true, d: q.diff || 1, t: t + o.retestAfter * DAY, m: 'practice', v: 2, c: o.conf }); }); });
      return out; }; });

    // ---------- 1. new learner ----------
    await fresh(); await go('#dashboard');
    let r = await page.evaluate(() => ({ rows: document.querySelectorAll('#pwpath ol > li').length, order: ARE.PATH.order().list, focus: ARE.PATH.focus(), stage: ARE.PATH.check('ppd').stage.k, states: ARE.PATH.check('ppd').states.notStudied.length }));
    assert.equal(r.rows, 6, 'dashboard shows six divisions'); assert.deepEqual(r.order, ['pcm', 'pjm', 'ce', 'pa', 'ppd', 'pdd']); assert.equal(r.focus, 'pcm'); assert.equal(r.stage, 'none'); assert.equal(r.states, 17, 'all PPD objectives not yet studied');
    await go('#planner'); assert.ok(await page.$('#pwpath .pw-list'), 'full path in the planner');
    await go('#readiness-ppd'); assert.ok(await page.$('#pwcheck'), 'readiness check on the division readiness page');
    assert.equal(await page.evaluate(() => [...document.querySelectorAll('#pwcheck tbody tr')].find(tr => /misconceptions/.test(tr.textContent)).textContent.includes('Not enough evidence')), true, 'no answers is not "met"');

    // ---------- 2. override the order, then book an exam ----------
    await go('#planner'); await page.click('[data-act="pwmove"][data-div="ppd"][data-dir="-1"]'); await page.waitForTimeout(300);
    r = await page.evaluate(() => ARE.E.S.planner.divs); assert.deepEqual(r, ['pcm', 'pjm', 'ce', 'ppd', 'pa', 'pdd'], 'reordering saves to the planner');
    r = await page.evaluate(() => { const d = new Date(Date.now() + 15 * 864e5); ARE.E.S.planner.examDates = { ppd: d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') }; ARE.E.save(); const W = ARE.PATH.week(); return { focus: ARE.PATH.focus(), near: W.near, last: W.rows[3][0], sum: W.rows.reduce((s, x) => s + x[1], 0), total: W.total }; });
    assert.equal(r.focus, 'ppd', 'a booked exam sets the focus'); assert.equal(r.near, 'near'); assert.match(r.last, /Timed forms/); assert.ok(Math.abs(r.sum - r.total) <= 10, 'weekly minutes add up');

    // ---------- 3. memorization cannot raise readiness ----------
    await fresh();
    r = await page.evaluate(() => { const qs = ARE.E.questions.filter(q => q.div === 'ppd' && !q.case && ARE.E.examEligible(q)).slice(0, 2), now = Date.now();
      ARE.E.S.attempts = [...Array(40)].map((_, i) => ({ q: qs[i % 2].id, ok: true, d: 1, t: now - (40 - i) * 36e5, m: 'practice', v: 2, c: 3 })); ARE.E.save();
      const c = ARE.PATH.check('ppd'); return { firsts: c.firsts, unseen: c.factors.find(f => f.id === 'unseen').state, stage: c.stage.k }; });
    assert.equal(r.firsts, 2, 'only first attempts count'); assert.equal(r.unseen, 'thin'); assert.equal(r.stage, 'build', '40 answers on two familiar questions stay at Building knowledge');

    // ---------- 4. carry-over from PcM into PjM ----------
    await fresh();
    r = await page.evaluate(() => { ARE.E.S.attempts = __mk(['pcm-3.1', 'pcm-3.2'], { per: 6, ok: 1, days: 3 }).sort((a, b) => a.t - b.t); ARE.E.S.planner.divs = ['pjm']; ARE.E.save();
      const st = ['pcm-3.1', 'pcm-3.2'].map(k => ARE.R.obj(k).status), carry = ARE.PATH.carry('pjm'), rec = ARE.P4.recommend().find(x => x.id === 'carry-pjm');
      return { st, focus: ARE.PATH.focus(), carry: carry.map(g => g.name), rec: rec && rec.title, recObj: rec && rec.obj, pjmLevel: ARE.R.obj('pjm-3.1').status }; });
    assert.ok(r.st.every(s => s === 'applied'), 'fixture demonstrates the PcM objectives: ' + r.st);
    assert.equal(r.focus, 'pjm'); assert.ok(r.carry.includes('Owner–architect agreement (B101)'), 'overlap found');
    assert.match(r.rec || '', /Confirm Owner–architect agreement/, 'carry-over becomes a confirmation recommendation');
    assert.equal(r.pjmLevel, 'none', 'carry-over never awards a level by itself');
    await go('#dashboard'); assert.match(await page.locator('#pwpath').innerText(), /Already demonstrated in another division/);

    // ---------- 5. a strong learner reaches "Ready for a final check"; then a weak form holds it back ----------
    // (2E: the final check also needs all five milestones, so the learner answers as many CE case items as the exam can have: 16)
    await fresh();
    r = await page.evaluate(() => { ARE.examCases(); const objs = ARE.DIV.ce.objectives.map(o => o.key), E = ARE.E;
      const at = __mk(objs, { per: 5, ok: 1, days: 3, retestAfter: 9 });
      const cs = Object.keys(ARE.EXAM_CASE_OF || {}).filter(id => E.QMAP[id] && E.QMAP[id].div === 'ce').slice(0, 16).map((id, i) => ({ q: id, ok: i < 13, d: 1, t: Date.now() - 5 * 864e5, m: 'case', v: 2 }));
      E.S.attempts = at.concat(cs).sort((a, b) => a.t - b.t);
      E.S.lessons = Object.fromEntries(E.lessons.filter(l => l.div === 'ce').map(l => [l.id, { done: true }]));
      E.S.results = [{ t: Date.now() - 4 * 864e5, mode: 'exam', form: 'A', n: 75, correct: 57, div: 'ce', dur: 150 * 6e4 }, { t: Date.now() - 2 * 864e5, mode: 'exam', form: 'B', n: 75, correct: 60, div: 'ce', dur: 160 * 6e4 }];
      E.save(); const c = ARE.PATH.check('ce'); return { stage: c.stage.k, open: c.factors.filter(f => f.state !== 'met').map(f => f.id), retained: c.states.retained.length, cases: c.factors.find(f => f.id === 'cases').state };
    });
    assert.equal(r.stage, 'check', 'consistent strong evidence: ' + JSON.stringify(r)); assert.equal(r.cases, 'met', 'case-study answers counted');
    r = await page.evaluate(() => { const E = ARE.E; E.S.results.push({ t: Date.now() - 864e5, mode: 'exam', form: 'A', n: 75, correct: 75, div: 'ce', dur: 100 * 6e4 }); E.S.results[1].correct = 39; E.save();
      const c = ARE.PATH.check('ce'); return { stage: c.stage.k, timed: c.factors.find(f => f.id === 'timed').state, forms: c.forms.length }; });
    assert.equal(r.forms, 2, 'a retake of Form A does not count as a new sitting'); assert.equal(r.timed, 'open', 'a weak unseen form is not hidden by a perfect retake'); assert.notEqual(r.stage, 'check');
    await go('#readiness-ce'); assert.match(await page.locator('#pwcheck').innerText(), /does not predict whether you will pass/);

    // ---------- tutor context ----------
    await go('#readiness-ce'); r = await page.evaluate(() => (ARE.AI.context().parts.find(x => x.startsWith('STUDY PATH')) || ''));
    assert.match(r, /CE stage: /, 'the tutor sees the readiness check for the division in view'); assert.match(r, /not an NCARB score/);
    // ---------- Getting Started guide ----------
    await go('#guide');
    r = await page.evaluate(() => ({ secs: document.querySelectorAll('#main section[id^="gs-"]').length, nav: !!document.querySelector('[data-nav="guide"]'), order: [...document.querySelectorAll('#gs-order li b')].map(b => b.textContent.trim()),
      links: [...document.querySelectorAll('#main a[href^="#"]')].map(a => a.getAttribute('href')).filter(x => !/^#(guide|planner|today|reference|data|dashboard|readiness-[a-z]+)$/.test(x)) }));
    assert.equal(r.secs, 12, 'twelve guide sections'); assert.ok(r.nav, 'guide in the main navigation'); assert.deepEqual(r.links, [], 'guide links only to real screens'); assert.equal(r.order.length, 6, 'guide lists the six divisions in the current order');
    await page.click('#gs-start [data-act="diagnostic"]'); await page.waitForTimeout(500);
    assert.equal(await page.evaluate(() => location.hash), '#quiz', 'the guide starts a real diagnostic session');
    assert.ok(await page.evaluate(() => document.querySelectorAll('#main [data-act="answer"], #main .opt, #main input[type="radio"], #main button.choice').length > 0), 'a question is on screen');
    // ---------- guide time estimates and build identifier ----------
    await go('#guide'); r = await page.evaluate(() => ({ rows: document.querySelectorAll('#gs-work table')[1].querySelectorAll('tbody tr').length, floor: /floor/.test(document.getElementById('gs-work').textContent), est: ARE.vGuide.estimate() }));
    assert.equal(r.rows, 7, 'six divisions plus the total'); assert.ok(r.floor, 'estimates are labelled as a minimum'); assert.ok(Object.values(r.est).every(x => x.h > 0));
    await go('#data'); r = await page.evaluate(() => ({ id: (document.getElementById('buildId') || {}).textContent || '', meta: (document.querySelector('meta[name="are-build"]') || {}).content }));
    assert.ok(r.meta && r.id.includes(r.meta), 'the Backup and data page shows the running build');
    // ---------- 6. layouts ----------
    for (const [w, h] of [[820, 1180], [390, 844]]) { await page.setViewportSize({ width: w, height: h });
      for (const x of ['#dashboard', '#planner', '#readiness-ce']) { await go(x); assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 4), false, `no sideways overflow at ${w}px on ${x}`); } }
    await fresh();
    assert.deepEqual(errors, [], 'uncaught browser errors');
    console.log('pathway and readiness checks passed');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
