// Phase 9 learning-cycle journeys: pilot concept (break-even) end to end, plus checks for all six divisions.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const BASE = 'http://127.0.0.1:8765/';
const answerCurrent = async (page, correct, conf) => {
  await page.evaluate(([correct, conf]) => { const s = ARE.H.session(), q = ARE.E.QMAP[s.qids[s.i]];
    const id = q.id;
    if (q.type === 'mc' && !correct) { const w = [0, 1, 2, 3].find(i => i !== q.ans && i < q.opts.length); document.querySelector(`.opt[data-act="choose"][data-i="${w}"]`).click(); }
    else if (q.type === 'mc') document.querySelector(`.opt[data-act="choose"][data-i="${q.ans}"]`).click();
    else { s.resp[id] = q.type === 'calc' ? String(q.ans) : JSON.parse(JSON.stringify(q.ans)); ARE.E.saveSession(s); ARE.H.rerender(); }
    const c = document.querySelector(`[data-act="conf"][data-v="${conf}"]`); if (c) c.click(); }, [correct, conf]);
  await page.waitForTimeout(80);
  await page.evaluate(() => document.querySelector('[data-act="checkans"]').click()); await page.waitForTimeout(150);
};
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE + '#dashboard');
    await page.waitForFunction(() => window.ARE && ARE.E && ARE.E.questions && ARE.E.questions.length > 100 && ARE.C9);
    // ---------- new student: diagnostic first, for the nearest exam ----------
    await page.evaluate(() => { const P = ARE.E.S.planner; P.examDates = P.examDates || {}; const d = new Date(Date.now() + 60 * 864e5); P.examDates.pcm = d.toISOString().slice(0, 10); P.divs = ['pcm']; ARE.E.save(); });
    let rec = await page.evaluate(() => ARE.P4.recommend()[0]);
    assert.equal(rec.kind, 'diagnostic', 'new student gets a diagnostic first'); assert.equal(rec.div, 'pcm', 'diagnostic for the exam division');
    // ---------- diagnose: a confident wrong answer on a break-even question, in the practice screen ----------
    const missed = await page.evaluate(() => ARE.P4.conceptQs('break-even').find(id => { const q = ARE.E.QMAP[id]; return q.type === 'mc' && Array.isArray(q.why); }));
    await page.evaluate(id => ARE.H.startSession({ qids: [id], mode: 'practice', title: 'Diagnose' }), missed); await page.waitForTimeout(300);
    await answerCurrent(page, false, 3);
    const fb = await page.evaluate(() => ({ fix: !!document.querySelector('.mk-box [data-act="c9fix"]'), review: [...document.querySelectorAll('.mk-box a')].some(a => /#concept-/.test(a.getAttribute('href'))) }));
    assert.ok(fb.fix && fb.review, 'wrong answer offers a correction path and a concept review link');
    // ---------- correct: principle, likely misunderstanding, diagram, lesson section ----------
    await page.evaluate(() => document.querySelector('.mk-box [data-act="c9fix"]').click()); await page.waitForTimeout(400);
    const fix = await page.evaluate(() => ({ hash: location.hash, t: document.getElementById('main').innerText, dg: [...document.querySelectorAll('.dg-card')].map(x => x.dataset.dg), svg: !!document.querySelector('.dg-card svg'), learn: [...document.querySelectorAll('.c9 [data-act="gosec"]')].map(b => b.dataset.lesson + '#' + b.dataset.sec) }));
    assert.match(fix.hash, /^#concept-break-even~fix$/, 'correction opens the concept review');
    assert.match(fix.t, /The principle\./); assert.match(fix.t, /You chose “/, 'shows the chosen answer and why it is wrong');
    assert.ok(fix.dg.includes('dg-pcm-revenue-flow') && fix.svg, 'registered diagram rendered from its source: ' + fix.dg);
    assert.ok(fix.learn.includes('pcm-finance#pf-why'), 'links the exact lesson section: ' + fix.learn);
    // ---------- apply and evaluate: two different questions, answered independently ----------
    await page.evaluate(() => document.querySelector('[data-act="c9apply"]').click()); await page.waitForTimeout(400);
    const s1 = await page.evaluate(() => { const s = ARE.H.session(); return { qids: s.qids, corr: s.correction }; });
    assert.ok(s1.qids.length === 2 && !s1.qids.includes(missed), 'two questions, not the missed one');
    assert.equal(s1.corr.c, 'break-even');
    // interrupted session resumes
    await page.reload(); await page.waitForFunction(() => window.ARE && ARE.H && ARE.H.session && ARE.H.session()); await page.waitForTimeout(300);
    assert.deepEqual(await page.evaluate(() => { const s = ARE.H.session(); return [s.qids, s.correction && s.correction.c]; }), [s1.qids, 'break-even'], 'correction session survives a reload');
    await page.evaluate(() => { location.hash = '#quiz'; }); await page.waitForTimeout(300);
    for (let i = 0; i < 2; i++) { await answerCurrent(page, true, 3); await page.evaluate(() => { const n = document.querySelector('[data-act="next"]'); if (n && !n.disabled) n.click(); }); await page.waitForTimeout(150); }
    await page.evaluate(() => { const b = document.querySelector('[data-act="submit"]') || document.querySelector('[data-act="finish"]'); b.click(); const b2 = document.querySelector('[data-act="submit"]'); if (b2) b2.click(); }); await page.waitForTimeout(400);
    const sum = await page.evaluate(() => { const el = document.getElementById('c9sum'); return el && el.innerText; });
    assert.ok(sum && /Correction result/.test(sum) && /correctly without help/.test(sum), 'summary reports independent evidence: ' + sum);
    assert.match(sum, /activity, not evidence/, 'summary separates activity from learning');
    // ---------- retain and reassess ----------
    const cret = await page.evaluate(() => ARE.E.S.cret['break-even']);
    assert.ok(cret && cret.due > Date.now(), 'retention review scheduled');
    await page.evaluate(() => { ARE.E.S.cret['break-even'].due = Date.now() - 864e5; ARE.E.save(); });
    rec = await page.evaluate(() => ARE.P4.recommend().map(r => r.kind + ':' + (r.concept || '')));
    assert.ok(rec.includes('retention:break-even'), 'due concept appears as a retention activity: ' + rec);
    const reassess = await page.evaluate(() => ARE.P4.retentionSet(3).ids);
    const recent = await page.evaluate(() => ARE.E.S.attempts.filter(a => Date.now() - a.t < 7 * 864e5).map(a => a.q));
    assert.ok(reassess.length && reassess.some(id => !recent.includes(id)), 'reassessment prefers a question not seen this week');
    // ---------- weak prerequisite is recommended first ----------
    await page.evaluate(() => { const E = ARE.E; ARE.P4.conceptQs('break-even').slice(0, 5).forEach((id, i) => E.S.attempts.push({ q: id, ok: false, d: 2, t: Date.now() - (i + 1) * 3600e3, m: 'practice', c: 2 })); E.save(); });
    rec = await page.evaluate(() => ARE.P4.recommend().filter(r => r.kind === 'prerequisite').map(r => r.concept));
    assert.ok(rec.length && ['firm-finance-stmt', 'utilization'].includes(rec[0]), 'prerequisite recommended for a struggling concept: ' + rec);
    // ---------- correct guess gets a follow-up ----------
    await page.evaluate(() => { const id = ARE.P4.conceptQs('billing-rate')[0]; ARE.E.record(id, true, 'practice', { conf: 1 }); ARE.E.save(); });
    rec = await page.evaluate(() => ARE.P4.recommend().map(r => r.kind));
    assert.ok(rec.includes('guess'), 'a correct guess leads to a check activity');
    // ---------- cross-division study does not award competency ----------
    const cross = await page.evaluate(() => { const E = ARE.E, before = E.comp('pcm-2.1').level, cb = ARE.P4.concept('break-even').status;
      ARE.P4.conceptQs('earned-value').slice(0, 6).forEach((id, i) => E.S.attempts.push({ q: id, ok: true, d: 2, t: Date.now() - (i + 1) * 86400e3 * 2, m: 'practice', c: 3 })); E.save();
      return { before, after: E.comp('pcm-2.1').level, cb, ca: ARE.P4.concept('break-even').status, rel: ARE.C9.related('break-even').rel.includes('earned-value') }; });
    assert.ok(cross.rel, 'break-even lists the PjM concept earned value as related');
    assert.equal(cross.after, cross.before, 'PjM answers leave PcM objective competency unchanged'); assert.equal(cross.ca, cross.cb, 'and leave the PcM concept status unchanged');
    // ---------- tutor recommends the real concept review ----------
    const links = await page.evaluate(id => ARE.R6.links({ q: id }).map(x => x.href || x.a), missed);
    assert.ok(links.includes('#concept-break-even'), 'tutor links to the concept review: ' + links);
    // ---------- Today's Plan: correction step replaces re-asking the missed question ----------
    const plan = await page.evaluate(id => { ARE.E.S.today = null; ARE.E.S.attempts.push({ q: id, ok: false, d: 2, t: Date.now(), m: 'practice', c: 3, ch: 0 }); ARE.E.save(); const p = ARE.L.buildToday(45); return { steps: p.steps.map(s => s.k + ':' + (s.cycle || '') + ':' + (s.rec && s.rec.href || '') + ':' + (s.sec || '')), missed: (p.steps.find(s => s.k === 'missed') || {}).qids || [] }; }, missed);
    assert.ok(plan.steps.some(s => s.startsWith('rec:correct:#concept-')), 'plan includes a correction step: ' + plan.steps);
    assert.ok(!plan.missed.includes(missed), 'the confident-wrong question is not simply re-asked');
    await page.evaluate(() => { location.hash = '#concept-break-even~fix'; ARE.H.UI.fix = null; }); await page.waitForTimeout(300);
    await page.evaluate(() => { location.hash = '#dashboard'; }); await page.waitForTimeout(200);
    await page.evaluate(() => { ARE.H.UI.fix = null; location.hash = '#concept-break-even~fix'; }); await page.waitForTimeout(400);
    assert.ok(await page.evaluate(() => !!document.querySelector('.c9-fix')), 'fix page opened from a link rebuilds the correction from history');
    // ---------- every division: a concept review page with lessons, practice and no errors ----------
    for (const div of ['pcm', 'pjm', 'pa', 'ppd', 'pdd', 'ce']) {
      const cid = await page.evaluate(d => Object.values(ARE.CONCEPTS).filter(c => c.objs[0].startsWith(d + '-')).sort((a, b) => ARE.P4.conceptQs(b.id).length - ARE.P4.conceptQs(a.id).length)[0].id, div);
      await page.evaluate(c => { location.hash = '#concept-' + c; }, cid); await page.waitForTimeout(350);
      const v = await page.evaluate(() => ({ h1: (document.querySelector('.c9 h1') || {}).textContent, learn: document.querySelectorAll('.c9 [data-act="gosec"], .c9 a[href^="#lesson-"]').length, practise: !!document.querySelector('.c9 [data-act="conceptset"]:not([disabled])') }));
      assert.ok(v.h1 && v.learn >= 1 && v.practise, div + ' concept review complete for ' + cid + ': ' + JSON.stringify(v));
    }
    await page.evaluate(() => { location.hash = '#concept-break-even'; }); await page.waitForTimeout(400);
    await page.evaluate(() => Promise.all(document.getAnimations().map(a => a.finished.catch(() => null))));
    await page.addScriptTag({ content: AXE });
    const ax = await page.evaluate(async () => (await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } })).violations.map(x => x.id + ': ' + x.nodes.slice(0, 2).map(n => n.target.join(' ')).join(' ; ')));
    assert.deepEqual(ax, [], 'concept review accessibility');
    assert.deepEqual(errors, [], 'uncaught browser errors');
    console.log('learning journey checks passed');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
