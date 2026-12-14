// Readiness milestones (Platform Refinement 2E, 2026-12-14). Acceptance criteria from PLATFORM-PLAN.md:
// each milestone is computed from first attempts and named evidence; no pass probability is shown; tested with
// synthetic histories at each milestone, including histories that only repeat familiar questions.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const BASE = 'http://127.0.0.1:8765/';
const axePath = require.resolve('axe-core/axe.min.js');
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE + '#dashboard'); await page.waitForFunction(() => window.ARE && ARE.R && ARE.R.milestones && ARE.E.questions.length > 100);

    const r = await page.evaluate(() => {
      const E = ARE.E, R = ARE.R, DAY = 864e5, now = Date.now(), D = 'pcm', d = ARE.DIV[D];
      const reset = () => { E.S.attempts = []; E.S.results = []; E.S.lessons = {}; E._memo = null; };
      const ms = () => { E._memo = null; return Object.fromEntries(R.milestones(D).map(m => [m.id, m])); };
      const att = (q, ok, daysAgo) => E.S.attempts.push({ q, ok, t: now - daysAgo * DAY, d: 1, m: 'practice', v: 2, c: 2 });
      const qs = (obj) => E.questions.filter(q => q.obj === obj && !q.case && !E.generated(q) && q.type !== 'order' && q.type !== 'match');
      const out = {};
      reset(); out.empty = Object.values(ms()).map(m => [m.id, m.met, !!m.next]);
      // 1. every objective introduced: one answered question per objective (wrong answers still introduce)
      d.objectives.forEach((o, i) => { const q = qs(o.key)[0]; if (q) att(q.id, false, 3); else E.S.lessons[(E.objLessons[o.key] || [])[0]] = { done: true }; });
      let m = ms(); out.intro = [m.intro.met, m.intro.have, m.intro.need, m.prof.met];
      reset(); d.objectives.slice(1).forEach(o => { const q = qs(o.key)[0]; if (q) att(q.id, true, 3); }); m = ms(); out.introMissing = [m.intro.met, /Not yet: /.test(m.intro.evidence), m.intro.next && (m.intro.next.href || m.intro.next.act)];
      // 2. proficient on half the exam weight: 5 different questions per objective, 4 right, 2+ application-level right
      reset(); const W = d.objectives.reduce((a, o) => a + o.w, 0); let w = 0; const used = [];
      for (const o of d.objectives.slice().sort((a, b) => b.w - a.w)) { if (w / W >= 0.5) break; const all = qs(o.key), hi = all.filter(q => R.level(q) !== 'recall'), lo = all.filter(q => R.level(q) === 'recall');
        if (hi.length < 2 || all.length < 5) continue; const pick = hi.slice(0, 2).concat(lo.concat(hi.slice(2)).slice(0, 3)); pick.forEach((q, i) => att(q.id, i !== 4, 10 - i)); w += o.w; used.push(o.key); }
      m = ms(); out.prof = [m.prof.met, m.prof.have >= 50, used.every(k => m.prof.evidence.includes(ARE.H.objLabel(k)))];
      // the same history with the first attempt of every question wrong (later repeats right) does not count
      const firstWrong = E.S.attempts.map(a => Object.assign({}, a, { ok: false, t: a.t - DAY })); E.S.attempts = firstWrong.concat(E.S.attempts); m = ms(); out.profRepeats = [m.prof.met, m.prof.have];
      // one question answered right many times does not count either
      reset(); const one = qs(d.objectives[0].key).find(q => R.level(q) !== 'recall'); for (let i = 0; i < 12; i++) att(one.id, true, 20 - i); m = ms(); out.profOneQ = [m.prof.met, m.prof.have];
      // 3. two fixed forms at 70% or more on first sittings
      reset(); E.S.results.push({ t: now - 9 * DAY, mode: 'exam', div: D, form: 'A', correct: 47, n: 65 }, { t: now - 2 * DAY, mode: 'exam', div: D, form: 'B', correct: 49, n: 65 });
      m = ms(); out.forms = [m.forms.met, m.forms.have, /Form A 72%.*Form B 75%/.test(m.forms.evidence)];
      reset(); E.S.results.push({ t: now - 9 * DAY, mode: 'exam', div: D, form: 'A', correct: 39, n: 65 }, { t: now - 5 * DAY, mode: 'exam', div: D, form: 'A', correct: 60, n: 65 }, { t: now - 2 * DAY, mode: 'exam', div: D, form: 'R', correct: 60, n: 65 }, { t: now - DAY, mode: 'exam', div: D, form: 'B', correct: 52, n: 65 });
      m = ms(); out.formsRetake = [m.forms.met, m.forms.have, m.forms.next && m.forms.next.form];
      // 4. case-study items: as many as the exam can have (PcM: 14) or, if the bank has fewer, all of them (PcM: 10); 70%+ on first attempt
      const cq = ARE.CASES.flatMap(c => c.questions).filter(q => String(q.obj).startsWith(D + '-'));
      reset(); cq.forEach((q, i) => att(q.id, i < 8, 4)); m = ms(); out.cases = [cq.length, m.cases.met, m.cases.need, /8 of 10 .*up to 14; the bank has 10/.test(m.cases.evidence)];
      reset(); cq.slice(0, 9).forEach(q => att(q.id, true, 4)); m = ms(); out.casesFew = [m.cases.met, m.cases.have];
      reset(); cq.forEach((q, i) => { att(q.id, i < 6, 6); att(q.id, true, 2); }); m = ms(); out.casesRepeat = [m.cases.met, /6 of 10/.test(m.cases.evidence)];
      // 5. retention re-tests: right, then answered again 7+ days later; first re-test of each question only
      const rq = qs(d.objectives[1].key).concat(qs(d.objectives[2].key)).slice(0, 10);
      reset(); rq.forEach((q, i) => { att(q.id, true, 20); att(q.id, i < 8, 10); att(q.id, true, 1); }); m = ms(); out.retest = [rq.length, m.retest.met, /8 of 10/.test(m.retest.evidence)];
      reset(); rq.forEach(q => { att(q.id, true, 10); att(q.id, true, 5); }); m = ms(); out.retestSoon = [m.retest.met, m.retest.have];
      reset(); rq.slice(0, 9).forEach(q => { att(q.id, true, 20); att(q.id, true, 5); }); m = ms(); out.retestFew = [m.retest.met, m.retest.have];
      return out;
    });
    assert.deepEqual(r.empty.map(x => x[1]), [false, false, false, false, false], 'nothing reached with no history');
    assert.ok(r.empty.every(x => x[2]), 'every unmet milestone names a next action');
    assert.deepEqual(r.intro.slice(0, 1), [true]); assert.equal(r.intro[1], r.intro[2]); assert.equal(r.intro[3], false, 'wrong answers introduce but do not make proficient');
    assert.deepEqual(r.introMissing, [false, true, r.introMissing[2]]); assert.ok(r.introMissing[2], 'missing objective gets a lesson or practice link');
    assert.deepEqual(r.prof, [true, true, true], 'half the exam weight from first attempts, objectives named');
    assert.equal(r.profRepeats[0], false, 'repeats after a wrong first attempt do not count'); assert.equal(r.profRepeats[1], 0);
    assert.deepEqual(r.profOneQ, [false, 0], 'one question answered right twelve times does not count');
    assert.deepEqual(r.forms, [true, 2, true], 'two first sittings at 70%+');
    assert.deepEqual(r.formsRetake, [false, 1, 'C'], 'retakes and randomized forms do not count; next is Form C');
    assert.deepEqual(r.cases, [10, true, 10, true], '8 of 10 case items, all the bank has for PcM');
    assert.deepEqual(r.casesFew, [false, 9], 'fewer case items than needed');
    assert.deepEqual(r.casesRepeat, [false, true], 'retrying case items does not lift first-attempt accuracy');
    assert.deepEqual(r.retest, [10, true, true], '8 of 10 re-tests');
    assert.deepEqual(r.retestSoon, [false, 0], 'a repeat within a week is not a re-test');
    assert.deepEqual(r.retestFew, [false, 9], 'fewer than 10 re-tests');

    // the report: five milestones, evidence, next actions, no pass probability; the overview counts them
    await page.evaluate(() => { const E = ARE.E; E.S.attempts = []; E.S.results = [{ t: Date.now() - 864e5, mode: 'exam', div: 'pcm', form: 'A', correct: 50, n: 65 }]; E.save(); location.hash = '#readiness-pcm'; }); await page.waitForTimeout(500);
    const ui = await page.evaluate(() => ({ n: document.querySelectorAll('#milestones .ms-list > li').length, met: document.querySelectorAll('#milestones li.met').length, head: document.querySelector('#milestones .row span').textContent, txt: document.getElementById('main').innerText, btns: [...document.querySelectorAll('#milestones .btn')].map(b => b.dataset.act || b.getAttribute('href')) }));
    assert.equal(ui.n, 5); assert.equal(ui.met, 0); assert.equal(ui.head, '0 of 5 reached');
    assert.match(ui.txt, /First sittings: Form A 77%/); assert.match(ui.txt, /not a pass prediction/);
    assert.doesNotMatch(ui.txt, /probability of passing|chance of passing|likely to pass|\d+% (chance|likely)/i, 'no pass probability');
    assert.ok(ui.btns.includes('form') && ui.btns.includes('review-due'), 'next actions are buttons that do something');
    await page.click('#milestones [data-act="form"]'); await page.waitForTimeout(400);
    assert.deepEqual(await page.evaluate(() => { const s = ARE.H.session(); return [s.mode, s.form, s.div]; }), ['exam', 'B', 'pcm'], 'the next form opens');
    // leave the timed form the way a person would: back to Practice Exams, discard
    await page.evaluate(() => { location.hash = '#exams'; }); await page.waitForTimeout(300); await page.click('[data-act="discard"]'); await page.waitForTimeout(200);
    await page.evaluate(() => { location.hash = '#readiness'; }); await page.waitForTimeout(400);
    await page.evaluate(() => { const b = document.querySelector('.divf [data-div="all"]'); if (b) b.click(); }); await page.waitForTimeout(300);
    const ov = await page.evaluate(() => [...document.querySelectorAll('.rtbl tbody tr')].map(tr => tr.innerText.match(/\d of 5/) ? tr.innerText.match(/\d of 5/)[0] : null));
    assert.equal(ov.length, 6); assert.ok(ov.every(Boolean), 'overview shows milestones per division');
    await page.addScriptTag({ path: axePath });
    for (const scheme of ['light', 'dark']) { await page.emulateMedia({ colorScheme: scheme }); await page.evaluate(() => { location.hash = '#readiness-pcm'; }); await page.waitForTimeout(400);
      const bad = await page.evaluate(async () => (await axe.run(document.getElementById('milestones'), { runOnly: ['color-contrast', 'list', 'listitem'] })).violations.map(v => v.id + ':' + v.nodes.length));
      assert.deepEqual(bad, [], scheme + ': milestones accessibility'); }
    assert.deepEqual(errors, [], 'no browser errors');
    console.log('milestone checks passed: 15 synthetic histories (each milestone reached, missed and repeat-only); report, overview, accessibility');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
