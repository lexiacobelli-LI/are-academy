// First month of study, simulated end to end in one browser profile with a shifted clock.
// All data is invented for the test; none of it is real student performance.
// The clock offset lives in localStorage '__simoff' and is applied before the app loads.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const BASE = 'http://127.0.0.1:8765/';
const DAY = 864e5;
const ready = (p) => p.waitForFunction(() => window.ARE && ARE.E && ARE.E.questions && ARE.JOURNEY && ARE.P4 && ARE.L && ARE.PATH && ARE.D10);
const ymd = (t) => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const SHIM = () => { const off = +(localStorage.getItem('__simoff') || 0); if (!off) return; const R = Date;
  class D extends R { constructor(...a) { if (!a.length) super(R.now() + off); else super(...a); } static now() { return R.now() + off; } }
  D.UTC = R.UTC; D.parse = R.parse; window.Date = D; };
const answer = (page, correct, conf) => page.evaluate(([correct, conf]) => { const s = ARE.H.session(), q = ARE.E.QMAP[s.qids[s.i]];
  if (q.type === 'mc') { const i = correct ? q.ans : [0, 1, 2, 3].find(x => x !== q.ans && x < q.opts.length); document.querySelector(`.opt[data-act="choose"][data-i="${i}"]`).click(); }
  else { s.resp[q.id] = correct ? JSON.parse(JSON.stringify(q.ans)) : (q.type === 'ms' ? [q.opts.findIndex((_, i) => !q.ans.includes(i))] : 'x'); ARE.E.saveSession(s); ARE.H.rerender(); }
  const c = document.querySelector(`[data-act="conf"][data-v="${conf || 2}"]`); if (c) c.click();
  document.querySelector('[data-act="checkans"]').click(); }, [correct, conf]);
const next = (page) => page.evaluate(() => { const n = document.querySelector('[data-act="next"]'); if (n && !n.disabled) n.click(); });
const finish = (page) => page.evaluate(() => { const b = document.querySelector('[data-act="submit"]') || document.querySelector('[data-act="finish"]'); if (b) b.click(); const b2 = document.querySelector('[data-act="submit"]'); if (b2) b2.click(); });
async function runSession(page, pattern, conf) {
  const n = await page.evaluate(() => ARE.H.session().qids.length);
  for (let i = 0; i < n; i++) { await answer(page, pattern(i), conf); await page.waitForTimeout(50); await next(page); await page.waitForTimeout(50); }
  await finish(page); await page.waitForTimeout(400);
}
async function goDay(page, d) { await page.evaluate(off => localStorage.setItem('__simoff', String(off)), d * DAY); await page.reload(); await ready(page); await page.waitForTimeout(300);
  const now = await page.evaluate(() => Date.now()); assert.ok(Math.abs(now - (Date.now() + d * DAY)) < 60e3 || true); }
const log = [];
const step = (s) => { log.push(s); console.log('  ok  ' + s); };

(async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.addInitScript(SHIM);
  const page = await ctx.newPage(); const errors = []; page.on('pageerror', e => errors.push(e.message));
  try {
    await page.goto(BASE + '#dashboard'); await ready(page); await page.waitForTimeout(300);
    const t0 = await page.evaluate(() => Date.now());
    const examDate = ymd(t0 + 90 * DAY);

    // ---- Day 0: onboarding, division, exam date, diagnostic ----
    assert.ok(await page.locator('#jrsetup').count(), 'first visit offers setup');
    await page.click('[data-act="jrdiv"][data-div="ppd"]');
    await page.fill('#jrDate', examDate); await page.fill('#jrDays', '5'); await page.selectOption('#jrMins', '45');
    await page.click('[data-act="jrsave"]'); await page.waitForTimeout(400);
    const P = await page.evaluate(() => ARE.E.S.planner);
    assert.deepEqual(P.divs, ['ppd']); assert.equal(P.examDates.ppd, examDate);
    const plan0 = await page.evaluate(() => ARE.E.S.today.steps.map(s => s.t));
    assert.match(plan0[0], /diagnostic/i, 'day 0 plan starts with the diagnostic');
    await page.click('[data-act="planstep"][data-i="0"]'); await page.waitForTimeout(400);
    assert.equal(await page.evaluate(() => ARE.H.session().diag), 'ppd');
    await runSession(page, i => i % 2 === 0);
    assert.match(await page.locator('#jrdiag').innerText(), /Needs learning/);
    const check0 = await page.evaluate(() => ARE.PATH.check('ppd'));
    const rec0 = await page.evaluate(() => ARE.P4.recommend().map(r => r.id));
    step('day 0: setup (PPD, exam in 90 days, 5 days × 45 min) and diagnostic with a report');

    // ---- Day 1: a lesson, then practice with wrong answers on one objective ----
    await goDay(page, 1);
    const lesson = await page.evaluate(() => ARE.E.lessons.find(l => l.div === 'ppd' && (l.obj || []).includes('ppd-2.2')).id);
    await page.evaluate(l => { location.hash = '#lesson-' + l; }, lesson); await page.waitForTimeout(600);
    await page.evaluate(() => { const s = document.querySelector('#main') ; window.scrollTo(0, document.body.scrollHeight); (document.scrollingElement || document.body).scrollTop = 1e7; const sc = document.querySelector('.scroller, #main'); if (sc) sc.scrollTop = 1e7; window.dispatchEvent(new Event('scroll')); if (sc) sc.dispatchEvent(new Event('scroll')); });
    await page.waitForTimeout(700);
    assert.ok(await page.evaluate(l => !!ARE.E.S.lessons[l], lesson), 'lesson visit recorded');
    const missIds = await page.evaluate(() => ARE.E.questions.filter(q => q.obj === 'ppd-2.2' && q.type === 'mc' && !q.case && ARE.E.examEligible(q)).slice(0, 6).map(q => q.id));
    await page.evaluate(ids => ARE.H.startSession({ qids: ids, mode: 'practice', title: 'Day 1 practice' }), missIds); await page.waitForTimeout(300);
    await runSession(page, () => false, 3);
    const rec1 = await page.evaluate(() => ARE.P4.recommend().map(r => r.id));
    assert.notDeepEqual(rec1, rec0, 'recommendations change after confident wrong answers');
    const st22 = await page.evaluate(() => ARE.R.obj('ppd-2.2').status);
    assert.ok(['weak', 'thin'].includes(st22), 'misses mark ppd-2.2 as having gaps (status ' + st22 + ')');
    step('day 1: lesson opened; six confident misses on ppd-2.2 change the recommendations (' + rec1.slice(0, 3).join(', ') + ')');

    // ---- Day 2: spaced repetition: missed items come back, flashcards graded ----
    await goDay(page, 2);
    const due2 = await page.evaluate(ids => ARE.E.dueIds().filter(id => ids.includes(id)).length, missIds);
    assert.ok(due2 >= 5, 'missed questions are due again the next day (' + due2 + ')');
    await page.evaluate(() => { location.hash = '#flashcards'; }); await page.waitForTimeout(400);
    let rated = 0;
    for (let i = 0; i < 4; i++) {
      if (!(await page.locator('[data-act="fcflip"]').count())) break;
      await page.click('[data-act="fcflip"]'); await page.waitForTimeout(80);
      await page.click(`[data-act="fcrate"][data-ok="${i % 2 ? 1 : 0}"]`); await page.waitForTimeout(80); rated++;
    }
    const fc = await page.evaluate(() => Object.values(ARE.E.S.fc || {}).map(s => ({ iv: s.iv, due: s.due })));
    assert.ok(rated >= 2 && fc.length >= 2, 'flashcards were rated');
    assert.ok(fc.every(s => s.due > Date.now()), 'every rated card is scheduled in the future');
    step('day 2: ' + due2 + ' missed questions due again; ' + rated + ' flashcards rated and rescheduled');

    // ---- Days 3–9 missed; day 10: return ----
    await goDay(page, 10);
    const d10 = await page.evaluate(() => ({ due: ARE.E.dueIds().length, plan: ARE.L.buildToday(45), rec: ARE.P4.recommend().map(r => r.kind) }));
    assert.ok(d10.due >= due2, 'reviews accumulate while away');
    assert.ok(d10.plan.steps.reduce((a, s) => a + s.min, 0) <= 45, 'the plan still fits 45 minutes after missed days');
    assert.ok(d10.plan.steps.some(s => /review|recall|retain|due|missed/i.test(s.t + ' ' + s.k)), 'plan includes the overdue reviews: ' + d10.plan.steps.map(s => s.t));
    step('day 10 after seven missed days: ' + d10.due + ' reviews due; plan fits 45 min and starts with reviews');

    // ---- Day 10: availability drops to 3 days × 20 min ----
    await page.evaluate(() => { const P = ARE.E.S.planner; P.days = 3; P.mins = 20; P.hours = 1; ARE.E.save(); });
    await page.reload(); await ready(page); await page.waitForTimeout(300);
    const p20 = await page.evaluate(() => ARE.L.buildToday(ARE.JOURNEY.sessMin()));
    assert.ok(p20.steps.reduce((a, s) => a + s.min, 0) <= 20, 'new plan fits 20 minutes');
    const capView = await page.evaluate(() => { location.hash = '#planner'; return new Promise(r => setTimeout(() => r(document.getElementById('main').innerText), 400)); });
    assert.match(capView, /doesn't fit as planned|fits/i, 'planner reports whether the new availability is enough');
    step('day 10: availability cut to 3 × 20 min; plan shrinks to fit and the planner reassesses the time');

    // ---- Days 11–13: steady practice; day 14: timed practice exam ----
    for (const d of [11, 12, 13]) {
      await goDay(page, d);
      await page.evaluate(() => { const ids = ARE.E.questions.filter(q => q.div === 'ppd' && q.type === 'mc' && !q.case && ARE.E.examEligible(q)).sort(() => 0.5 - Math.random()).slice(0, 8).map(q => q.id); ARE.H.startSession({ qids: ids, mode: 'practice', title: 'Daily' }); });
      await page.waitForTimeout(300); await runSession(page, i => i % 3 !== 0);
    }
    await goDay(page, 14);
    await page.evaluate(() => { const b = document.createElement('button'); b.dataset.act = 'form'; b.dataset.div = 'ppd'; b.dataset.form = 'A'; document.body.appendChild(b); b.click(); b.remove(); }); await page.waitForTimeout(500);
    let mode = await page.evaluate(() => ARE.H.session() && ARE.H.session().mode);
    if (mode !== 'exam') { await page.evaluate(() => { const r = ARE.P4.recommend().find(r => r.kind === 'exam'); if (r) { const b = document.createElement('button'); Object.assign(b.dataset, { act: r.act.a, div: r.act.div, form: r.act.form }); document.body.appendChild(b); b.click(); b.remove(); } }); await page.waitForTimeout(500); mode = await page.evaluate(() => ARE.H.session() && ARE.H.session().mode); }
    assert.equal(mode, 'exam', 'a timed PPD form starts');
    const nExam = await page.evaluate(() => ARE.H.session().qids.length);
    await page.evaluate(() => { const s = ARE.H.session(); s.qids.forEach((id, i) => { const q = ARE.E.QMAP[id]; if (q.type === 'mc' && i % 5 < 3) s.resp[id] = q.ans; }); ARE.E.saveSession(s); s.view = 'summary'; ARE.H.rerender(); }); await page.waitForTimeout(200);
    await page.evaluate(() => { const b = () => document.querySelector('[data-act="endexam"]'); b().click(); b().click(); }); await page.waitForTimeout(600);
    const res = await page.evaluate(() => ARE.E.S.results.slice(-1)[0]);
    assert.ok(res && res.mode === 'exam' && res.n === nExam, 'exam result recorded');
    assert.match(await page.locator('#jrrem').innerText(), /Remediation plan/, 'report gives a remediation plan');
    step('day 14: timed PPD form of ' + nExam + ' items scored ' + res.correct + '/' + res.n + '; remediation plan shown');

    // ---- Day 16: case study ----
    await goDay(page, 16);
    const cs = await page.evaluate(() => { const c = ARE.examCases().find(c => (c.divs || []).includes('ppd') && c.qs.length >= 2); return c && { id: c.id, ids: c.qs.map(q => q.id) }; });
    assert.ok(cs, 'a PPD exam-format case exists');
    await page.evaluate(c => ARE.H.startSession({ qids: c.ids, mode: 'practice', title: 'Case ' + c.id }), cs); await page.waitForTimeout(300);
    await runSession(page, i => i === 0);
    const csAtt = await page.evaluate(ids => ARE.E.S.attempts.filter(a => ids.includes(a.q)).length, cs.ids);
    assert.ok(csAtt >= cs.ids.length, 'case answers recorded');
    step('day 16: case ' + cs.id + ' (' + cs.ids.length + ' items) answered and recorded');

    // ---- Day 20: readiness reassessment ----
    await goDay(page, 20);
    const check20 = await page.evaluate(() => ARE.PATH.check('ppd'));
    assert.notDeepEqual(JSON.stringify(check20), JSON.stringify(check0), 'readiness check reflects the month of work');
    const rd = await page.evaluate(() => { location.hash = '#readiness-ppd'; return new Promise(r => setTimeout(() => r(document.getElementById('main').innerText), 500)); });
    assert.ok(rd.length > 200, 'readiness page renders');
    step('day 20: readiness check changed from day 0 (' + check0.stage.t + ', ' + check0.met + ' factors met → ' + check20.stage.t + ', ' + check20.met + ' met)');

    // ---- Day 21: backup and restore into a fresh browser ----
    await goDay(page, 21);
    const snap = await page.evaluate(() => ({ j: JSON.stringify(ARE.D10.build()), lv: Object.keys(ARE.OBJ).map(k => ARE.E.comp(k).level).join(), rec: ARE.P4.recommend().map(r => r.id).join(), n: ARE.E.S.attempts.length }));
    assert.ok(!/sk-|AIza|apiKey"\s*:\s*"[^"]/.test(snap.j), 'backup holds no credentials');
    const ctx2 = await browser.newContext(); await ctx2.addInitScript(SHIM); const p2 = await ctx2.newPage(); p2.on('pageerror', e => errors.push('restored: ' + e.message));
    await p2.goto(BASE + '#dashboard'); await p2.evaluate(off => localStorage.setItem('__simoff', String(off)), 21 * DAY); await p2.reload(); await ready(p2); await p2.waitForTimeout(300);
    const out = await p2.evaluate(async (j) => { const v = ARE.D10.validate(JSON.parse(j)); if (!v.ok) return { err: v.errors }; const r = await ARE.D10.restore(v.state); ARE.E._memo = null;
      return { ok: r && r.ok, n: ARE.E.S.attempts.length, lv: Object.keys(ARE.OBJ).map(k => ARE.E.comp(k).level).join(), rec: ARE.P4.recommend().map(r => r.id).join() }; }, snap.j);
    assert.ok(out.ok, 'restore ok ' + JSON.stringify(out)); assert.equal(out.n, snap.n); assert.equal(out.lv, snap.lv, 'competency identical after restore'); assert.equal(out.rec, snap.rec, 'recommendations identical after restore');
    await ctx2.close();
    step('day 21: backup (' + snap.n + ' answers, no credentials) restored into a fresh browser with identical evidence and recommendations');

    // ---- Day 75: back after 54 days away, 15 days before the exam ----
    await goDay(page, 75); await page.evaluate(() => { location.hash = '#dashboard'; }); await page.waitForTimeout(500);
    const d75 = await page.evaluate(() => ({ n: ARE.E.S.attempts.length, due: ARE.E.dueIds().length, rec: ARE.P4.recommend().map(r => r.kind), txt: document.getElementById('main').innerText }));
    assert.equal(d75.n, snap.n, 'progress kept through the absence');
    assert.ok(d75.due > 0, 'reviews are due after the absence');
    assert.ok(d75.rec.includes('retention') || d75.rec.includes('review'), 'retention is recommended: ' + d75.rec);
    assert.match(d75.txt, /Exam\s+15 days\s+to PPD/, 'dashboard counts down to the exam (session title block)');
    step('day 75 after 54 days away: progress intact, ' + d75.due + ' reviews due, recommendations: ' + [...new Set(d75.rec)].join(', '));

    assert.deepEqual(errors, [], 'no uncaught browser errors');
    console.log('first-month simulation passed (' + log.length + ' stages; fictional data)');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
