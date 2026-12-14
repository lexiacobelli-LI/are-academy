// Release acceptance checks (final UAT sprint): exam state across refresh and break, restrictions for
// tabs opened before the exam, flashcard drafting during an exam, user text rendered as text (XSS),
// layout at six widths plus 200% zoom, keyboard focus visibility, axe on main page types, and timings.
// Timings are measured in headless Chromium on the CI or workspace machine, not on a real device.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const BASE = 'http://127.0.0.1:8765/';
const ready = (p) => p.waitForFunction(() => window.ARE && ARE.E && ARE.E.questions && ARE.JOURNEY && ARE.EXAMLOCK);
(async () => {
  const browser = await chromium.launch({ headless: true });
  const timings = {};
  try {
    // ---------- 1. exam state: flags, answers, clock, break lock, earlier-opened tab, drafting ----------
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      const lessonTab = await ctx.newPage(); await lessonTab.goto(BASE + '#lesson-pcm-finance'); await ready(lessonTab);
      const p = await ctx.newPage(); const errors = []; p.on('pageerror', e => errors.push(e.message));
      await p.goto(BASE + '#exams-full'); await ready(p); await p.waitForTimeout(300);
      const t0 = Date.now(); await p.evaluate(() => document.querySelector('[data-act="form"][data-div="pjm"][data-form="A"]').click()); await p.waitForTimeout(300); timings.examStartMs = Date.now() - t0;
      // answer item 1, flag item 2, move to item 4
      await p.evaluate(() => { const s = ARE.H.session(), q = ARE.E.QMAP[s.qids[0]]; s.resp[q.id] = q.type === 'mc' ? q.ans : q.ans; ARE.E.saveSession(s); });
      await p.evaluate(() => { const s = ARE.H.session(); s.i = 1; ARE.E.saveSession(s); ARE.H.rerender(); }); await p.waitForTimeout(100);
      await p.evaluate(() => document.querySelector('[data-act="flag"]').click());
      await p.evaluate(() => { const s = ARE.H.session(); s.i = 3; ARE.E.saveSession(s); ARE.H.rerender(); });
      const before = await p.evaluate(() => { const s = ARE.H.session(); return { start: s.start, i: s.i, a: s.resp[s.qids[0]], f: !!ARE.E.S.flags[s.qids[1]], ids: s.qids.join() }; });
      // the lesson tab opened before the exam is sent to the exam and loses the tutor
      await lessonTab.waitForTimeout(400);
      assert.equal(await lessonTab.evaluate(() => location.hash), '#quiz', 'lesson tab opened before the exam is sent to the exam');
      assert.equal(await lessonTab.evaluate(() => ARE.TUTOR.blocked()), true);
      await lessonTab.close();
      await p.reload(); await ready(p); await p.waitForTimeout(400);
      const after = await p.evaluate(() => { const s = ARE.H.session(); return { start: s.start, i: s.i, a: s.resp[s.qids[0]], f: !!ARE.E.S.flags[s.qids[1]], ids: s.qids.join() }; });
      assert.deepEqual(after, before, 'answers, flags, position, order and clock survive a refresh');
      // flashcard drafting is not available while the exam runs
      assert.equal(await p.evaluate(() => !!document.querySelector('[data-act="tutor-card"], [data-act="tdraft"], [data-act="aicard"]')), false, 'no flashcard drafting control in the exam');
      assert.equal(await p.evaluate(() => { location.hash = '#flashcards'; return new Promise(r => setTimeout(() => r(location.hash), 300)); }), '#quiz', 'flashcards closed during the exam');
      // break: viewed items lock, clock pauses
      await p.evaluate(() => { const s = ARE.H.session(); s.view = 'summary'; ARE.E.saveSession(s); ARE.H.rerender(); }); await p.waitForTimeout(100);
      await p.evaluate(() => document.querySelector('[data-act="takebreak"]').click()); await p.waitForTimeout(200);
      assert.ok(await p.evaluate(() => !!ARE.H.session().onBreak), 'break started');
      await p.evaluate(() => document.querySelector('[data-act="resumebreak"]').click()); await p.waitForTimeout(200);
      const lk = await p.evaluate(() => { const s = ARE.H.session(); return { lock: s.lockBefore || 0, i: s.i, used: s.breakUsed }; });
      assert.ok(lk.used && lk.lock >= 4, 'items viewed before the break are locked: ' + JSON.stringify(lk));
      await p.evaluate(() => { const s = ARE.H.session(); s.i = s.lockBefore; ARE.E.saveSession(s); ARE.H.rerender(); document.querySelector('[data-act="prev"]') && document.querySelector('[data-act="prev"]').click(); });
      // split breaks (NCARB Guidelines): a 10-minute first break leaves 20 of 30 minutes; a second break uses the rest; a third is allowed but the clock keeps running
      const br = await p.evaluate(async () => { const s = ARE.H.session(), wait = (ms) => new Promise(r => setTimeout(r, ms)), out = {};
        s.breakSpent = 0; s.view = 'summary'; ARE.E.saveSession(s); ARE.H.rerender(); await wait(50);
        document.querySelector('[data-act="takebreak"]').click(); await wait(50);
        const s1 = ARE.H.session(); s1.onBreak -= 600000; const start0 = s1.start; document.querySelector('[data-act="resumebreak"]').click(); await wait(50);
        const s2 = ARE.H.session(); out.spent1 = Math.round(s2.breakSpent / 60000); out.shift1 = Math.round((s2.start - start0) / 60000);
        s2.view = 'summary'; ARE.H.rerender(); await wait(50); out.label = document.querySelector('[data-act="takebreak"]').textContent;
        document.querySelector('[data-act="takebreak"]').click(); await wait(50); const s3 = ARE.H.session(); s3.onBreak -= 25 * 60000; await wait(1200);
        const s4 = ARE.H.session(); out.autoEnded = !s4.onBreak; out.spent2 = Math.round(s4.breakSpent / 60000);
        s4.view = 'summary'; ARE.H.rerender(); await wait(50); out.label2 = document.querySelector('[data-act="takebreak"]').textContent;
        document.querySelector('[data-act="takebreak"]').click(); await wait(50); const s5 = ARE.H.session(); out.over = s5.breakOver; const st5 = s5.start; s5.onBreak -= 120000;
        document.querySelector('[data-act="resumebreak"]').click(); await wait(50); out.clockRan = ARE.H.session().start === st5; out.breaks = ARE.H.session().breaks; return out; });
      assert.equal(br.spent1, 10); assert.equal(br.shift1, 10, 'clock paused for the first break'); assert.match(br.label, /20 of \d+ min left/);
      assert.ok(br.autoEnded, 'break ends when the allotment is used'); assert.equal(br.spent2, await p.evaluate(() => ARE.H.session().breakMin));
      assert.match(br.label2, /exam clock keeps running/); assert.equal(br.over, true); assert.equal(br.clockRan, true, 'clock not paused after the allotment'); assert.ok(br.breaks >= 3);
      assert.ok(await p.evaluate(() => ARE.H.session().i >= ARE.H.session().lockBefore), 'cannot go back into locked items');
      // submit, one result, report
      await p.evaluate(() => { const s = ARE.H.session(); s.view = 'summary'; ARE.H.rerender(); }); await p.waitForTimeout(100);
      const n0 = await p.evaluate(() => ARE.E.S.results.length);
      const t1 = Date.now(); await p.evaluate(() => { const b = () => document.querySelector('[data-act="endexam"]'); b().click(); b().click(); const c = b(); if (c) c.click(); }); await p.waitForTimeout(300); timings.submitAndReportMs = Date.now() - t1;
      assert.equal(await p.evaluate(() => ARE.E.S.results.length), n0 + 1, 'one result');
      const res = await p.evaluate(() => ARE.E.S.results.slice(-1)[0]);
      assert.equal(res.n, await p.evaluate(() => ARE.DIV.pjm.items), 'result counts every item on the form'); assert.ok(res.correct >= 1 && res.correct < res.n);
      assert.deepEqual(errors, []); await ctx.close();
    }
    // ---------- 1b. the exams page discloses how much the forms overlap ----------
    {
      const p = await browser.newPage(); await p.goto(BASE + '#exams-full'); await ready(p); await p.waitForTimeout(300);
      const t = await p.locator('#px-forms').innerText();
      assert.match(t, /forms share some questions/); assert.equal((t.match(/Shared stand-alone questions|share no stand-alone questions/g) || []).length, 6, 'each division card states its overlap');
      assert.doesNotMatch(t, /Retake any form as often as you like/);
      await p.close();
    }
    // ---------- 1c. unreviewed content is labelled ----------
    {
      const p = await browser.newPage(); await p.goto(BASE + '#lesson-pdd-envelope'); await ready(p); await p.waitForTimeout(300);
      assert.match(await p.locator('#jrreview').innerText(), /not yet checked line by line against primary sources/, 'lessons state their review status');
      await p.evaluate(() => { let q = ARE.E.questions.find(q => !q.verify && q.type === 'mc' && !q.case); if (!q) { q = ARE.E.questions.find(q => q.type === 'mc' && !q.case); delete q.verify; }  /* every stand-alone item now has a record; clear one in this page only to test the label */ ARE.H.startSession({ qids: [q.id], mode: 'practice', title: 't' }); }); await p.waitForTimeout(200);
      await p.evaluate(() => { document.querySelector('.opt[data-act="choose"]').click(); document.querySelector('[data-act="checkans"]').click(); }); await p.waitForTimeout(200);
      assert.match(await p.locator('#main').innerText(), /Content status: not yet reviewed against a source/, 'unreviewed questions say so after answering');
      await p.close();
    }
    // ---------- 2. user text is rendered as text ----------
    {
      const p = await browser.newPage(); const errors = []; p.on('pageerror', e => errors.push(e.message));
      await p.goto(BASE + '#dashboard'); await ready(p);
      const X = '<img src=x onerror="window.__pwn=1"><script>window.__pwn=2</script>';
      await p.evaluate((X) => { const E = ARE.E; E.S.notes['pcm-finance'] = X; E.S.bookmarks.push('pcm-finance');
        E.S.cards = (E.S.cards || []).concat([{ id: 'c-x', front: X, back: X, obj: 'pcm-2.1', t: Date.now() }]); E.S.planner.divs = ['pcm']; E.S.onboard = { t: 1 }; E.save(); }, X);
      for (const h of ['#notes', '#lnotes', '#flashcards', '#lesson-pcm-finance', '#search']) { await p.evaluate(x => { location.hash = x; }, h); await p.waitForTimeout(300); }
      await p.evaluate(() => { location.hash = '#search'; }); await p.waitForTimeout(200);
      const si = await p.$('#main input[type="search"], #main input'); if (si) { await si.fill('<img src=x onerror="window.__pwn=3">'); await p.waitForTimeout(300); }
      assert.equal(await p.evaluate(() => window.__pwn), undefined, 'no injected script ran');
      assert.equal(await p.evaluate(() => document.querySelectorAll('img[src="x"]').length), 0, 'no injected element rendered');
      assert.deepEqual(errors, []); await p.close();
    }
    // ---------- 3. layout at six widths and 200% zoom ----------
    {
      const pages = ['#dashboard', '#today', '#divisions', '#div-pdd', '#lesson-pdd-envelope', '#lesson-pcm-finance', '#concept-break-even', '#exams', '#cases', '#case-' , '#reference', '#library', '#notes', '#flashcards', '#planner', '#readiness', '#settings', '#data'];
      for (const [w, h] of [[320, 640], [390, 844], [768, 1024], [1024, 768], [1440, 900], [1920, 1080], [640, 450]]) {
        const p = await browser.newPage({ viewport: { width: w, height: h } }); const errors = []; p.on('pageerror', e => errors.push(e.message));
        await p.goto(BASE + '#dashboard'); await ready(p); await p.evaluate(() => { ARE.E.S.onboard = { t: 1 }; ARE.E.save(); });
        const firstCase = await p.evaluate(() => ARE.CASES[0].id);
        for (const r of pages) { const hh = r === '#case-' ? '#case-' + firstCase : r; await p.evaluate(x => { location.hash = x; }, hh); await p.waitForTimeout(220);
          const o = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
          assert.ok(o <= 2, `${hh} at ${w}px overflows by ${o}px`); }
        // exam item at this width
        await p.evaluate(() => { location.hash = '#exams-full'; }); await p.waitForTimeout(200);
        await p.evaluate(() => document.querySelector('[data-act="form"][data-div="ce"][data-form="A"]').click()); await p.waitForTimeout(300);
        assert.ok(await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth) <= 2, `exam item at ${w}px overflows`);
        await p.evaluate(() => { const b = document.createElement('button'); b.dataset.act = 'quit'; document.body.appendChild(b); b.click(); b.remove(); }); await p.waitForTimeout(150);
        await p.evaluate(() => { const d = document.querySelector('[data-act="discard"]'); if (d) d.click(); const c = document.querySelector('[data-act="discard"]'); if (c) c.click(); });
        assert.deepEqual(errors, [], `errors at ${w}px`); await p.close();
      }
    }
    // ---------- 4. keyboard focus is visible; axe on main page types ----------
    {
      const p = await browser.newPage({ viewport: { width: 1280, height: 900 } }); await p.goto(BASE + '#dashboard'); await ready(p);
      await p.evaluate(() => { ARE.E.S.onboard = { t: 1 }; ARE.E.S.planner.divs = ['pcm']; ARE.E.save(); ARE.H.rerender(); });
      let invisible = [];
      for (let i = 0; i < 40; i++) { await p.keyboard.press('Tab');
        const f = await p.evaluate(() => { const a = document.activeElement; if (!a || a === document.body) return null; const s = getComputedStyle(a); const vis = (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || (s.boxShadow && s.boxShadow !== 'none');
          return { vis, tag: a.tagName, txt: (a.innerText || a.getAttribute('aria-label') || '').slice(0, 30) }; });
        if (f && !f.vis) invisible.push(f.tag + ':' + f.txt); }
      assert.deepEqual(invisible, [], 'every keyboard focus stop shows a focus indicator');
      await p.addScriptTag({ content: AXE });
      const firstCase = await p.evaluate(() => ARE.CASES[0].id);
      for (const h of ['#lesson-pdd-envelope', '#lesson-ce-payment', '#case-' + firstCase, '#reference', '#library', '#planner', '#flashcards', '#notes', '#settings', '#data', '#readiness', '#exams']) {
        await p.evaluate(x => { location.hash = x; }, h); await p.waitForTimeout(400);
        const v = await p.evaluate(async () => (await axe.run(document.getElementById('main'), { resultTypes: ['violations'] })).violations.filter(x => ['critical', 'serious'].includes(x.impact)).map(x => x.id + ' (' + x.nodes.length + ')'));
        assert.deepEqual(v, [], 'axe ' + h + ': ' + v);
      }
      await p.evaluate(() => { location.hash = '#exams-full'; }); await p.waitForTimeout(200);
      await p.evaluate(() => document.querySelector('[data-act="form"][data-div="pa"][data-form="A"]').click()); await p.waitForTimeout(400);
      const v = await p.evaluate(async () => (await axe.run(document.getElementById('main') || document.body, { resultTypes: ['violations'] })).violations.filter(x => ['critical', 'serious'].includes(x.impact)).map(x => x.id + ' (' + x.nodes.length + ')'));
      assert.deepEqual(v, [], 'axe exam item: ' + v);
      await p.close();
    }
    // ---------- 5. timings (new student) ----------
    {
      const p = await browser.newPage(); const t0 = Date.now(); await p.goto(BASE + '#dashboard'); await ready(p); timings.loadToReadyMs = Date.now() - t0;
      Object.assign(timings, await p.evaluate(() => { const T = (f) => { const a = performance.now(); f(); return Math.round(performance.now() - a); };
        return { buildFormAllDivsMs: T(() => Object.keys(ARE.DIV).forEach(d => ['A', 'B', 'C'].forEach(f => ARE.E.buildForm(d, f)))), todayPlanMs: T(() => ARE.L.buildToday(30)), recommendMs: T(() => ARE.P4.recommend()),
          diagnosticMs: T(() => ARE.P4.diagnostic('pdd', 12)), backupBuildMs: T(() => ARE.D10.build()), questions: ARE.E.questions.length, lessons: ARE.E.lessons.length,
          transferKB: Math.round((performance.getEntriesByType('navigation')[0] || {}).transferSize / 1024) || null, decodedKB: Math.round((performance.getEntriesByType('navigation')[0] || {}).decodedBodySize / 1024) || null }; }));
      assert.ok(timings.loadToReadyMs < 15000, 'loads in under 15 s');
      await p.close();
    }
    console.log('timings ' + JSON.stringify(timings));
    console.log('release acceptance checks passed');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
