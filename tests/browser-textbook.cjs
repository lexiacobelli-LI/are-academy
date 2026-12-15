// PcM textbook (standalone curriculum program, batches PcM-1 and PcM-2, 2026-12-14).
// Checks: a chapter for every PcM objective with every referenced lesson section found; progress, notes and
// lesson pages untouched; new sections carry source-checked claims with page or section numbers; the items that tested
// untaught material now have a section that teaches it, and their feedback links to it; interactive widgets work
// inside chapters; topic data in the app matches curriculum/pcm-topics.json; accessibility and phone layout.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const BASE = 'http://127.0.0.1:8765/';
const axePath = require.resolve('axe-core/axe.min.js');
const TOPICS = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'curriculum', 'pcm-topics.json'), 'utf8')).topics;
// what each item needs taught (from reading the keyed answer)
const NEEDS = { 'q-pcm-27': [/scal/i, /project type/i], 'q-pcm-28': [/execution plan/i, /training/i, /level of development/i], 'q-pcm-x24': [/execution plan/i, /roles/i],
  'q-pcm-y20': [/lessons learned/i, /standards/i], 'q-pcm-w22': [/master specification/i, /templates/i, /checklist/i], 'q-pcm-v29': [/quality management plan/i, /review milestones/i, /training/i],
  'q-pcm-y06': [/expert witness/i, /reasonably prudent/i], 'q-pcm-w21': [/expert/i, /do not decide/i], 'q-pcm-17': [/pair/i, /succession/i],
  // PcM-3: items whose topics the new 2.1, 2.2 and 3.2 sections teach
  'q-pcm-x10': [/cash/i, /receivable/i], 'q-pcm-z04': [/current assets ÷ current liabilities/i, /1\.5/], 'q-pcm-v04': [/aged accounts receivable/i, /90 days/i], 'q-pcm-u03': [/365/, /receivable/i],
  'q-pcm-12': [/condition precedent/i, /litigation/i], 'q-pcm-v09': [/neutral/i, /decides nothing/i], 'q-pcm-v07': [/employees/i, /agent/i],
  'q-pcm-v30': [/bridging/i, /design-build/i], 'q-pcm-p08': [/guaranteed maximum price/i, /A133/],
  // PcM-4: items whose topics the new 1.1, 4.1 and 4.2 sections teach
  'q-pcm-z06': [/contract architect/i, /permanent/i], 'q-pcm-a01': [/utilization/i, /chargeable/i], 'q-pcm-v22': [/utilization/i, /chargeable/i],
  'q-pcm-v18': [/double taxation/i, /C corporation/i], 'q-pcm-b103': [/pass/i, /personal assets/i], 'q-pcm-v20': [/document control/i, /folder structure/i], 'q-pcm-v23': [/technology/i, /equipment/i],
  // PcM-5: items whose topics the new 1.2, 2.3 and 3.3 sections teach
  'q-pcm-w14': [/client/i, /fast-track/i], 'q-pcm-u08': [/history of claims|litigation/i, /client/i], 'q-pcm-21': [/diversif/i, /building type/i],
  'q-pcm-w11': [/SWOT/i, /weaknesses/i], 'q-pcm-y14': [/internal/i, /successors/i], 'q-pcm-w19': [/OSHA/i, /injury records/i],
  // PcM-6: items whose topics the new 1.3 and 3.1 sections teach
  'q-pcm-y02': [/building official/i, /refuse/i], 'q-pcm-y04': [/supplier/i, /\(2\.2\)/], 'q-pcm-y01': [/AIA members/i, /Rules of Conduct/i],
  'q-pcm-23': [/go\/no-go/i, /funded/i], 'q-pcm-y16': [/design competitions/i, /business/i], 'q-pcm-a05': [/written authorization/i, /4\.2\.1/], 'q-pcm-a06': [/public presentations/i, /4\.2\.1/] };
(async () => {
  // dark-only rules must also apply when dark mode comes from the device setting (identity.css keeps two lists)
  { const css = fs.readFileSync(path.join(__dirname, '..', 'source', 'src', 'identity.css'), 'utf8');
    const top = css.split('\n').filter(l => l.startsWith(':root[data-theme="dark"] ')).map(l => l.replace(':root[data-theme="dark"]', '')).sort();
    const mq = css.slice(css.lastIndexOf('@media (prefers-color-scheme: dark){')).split('\n').filter(l => l.startsWith('  :root:not([data-theme="light"]) ')).map(l => l.trim().replace(':root:not([data-theme="light"])', '').split(':root:not([data-theme="light"])').join(':root[data-theme="dark"]')).sort();
    assert.deepEqual(mq, top, 'every dark-only rule is mirrored for the device dark setting'); }
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE + '#dashboard'); await page.waitForFunction(() => window.ARE && ARE.TX && ARE.TEXT && ARE.TEXT.pcm && ARE.E.questions.length > 100);
    const go = async (h) => { await page.evaluate(x => { location.hash = x; }, h); await page.waitForTimeout(300); };

    // 1. index, contents, and a chapter per objective with every referenced section found
    await go('#text');
    const idx = await page.evaluate(() => ({ cards: document.querySelectorAll('#main .tx-card').length, live: [...document.querySelectorAll('#main a.tx-card')].map(a => a.getAttribute('href')), tab: (document.querySelector('.ptabs a[aria-current="page"]') || {}).textContent }));
    assert.deepEqual([idx.cards, idx.live, idx.tab], [6, ['#text-pcm'], 'Textbooks'], 'six divisions listed, PcM available, Textbooks tab current');
    await go('#text-pcm'); assert.equal(await page.locator('#main .tx-toc li').count(), 12, 'twelve PcM chapters');
    const ch = await page.evaluate(() => ARE.DIV.pcm.objectives.map(o => ({ k: o.key, refs: (ARE.TEXT.pcm.CH[o.key] || []).length, found: ARE.TX.partsOf('pcm', o.key).length })));
    ch.forEach(c => { assert.ok(c.refs > 0, c.k + ' has sections'); assert.equal(c.found, c.refs, c.k + ': every referenced lesson section exists'); });
    for (const c of ch) { await go('#text-pcm-' + c.k.split('-')[1]); assert.equal(await page.locator('#main .tx-part').count(), c.refs, c.k + ' renders all sections'); }

    // 2. new sections: nine, each with source-checked claims carrying a page number (Handbook) or a section number (AIA B101–2017);
    //    publisher claims are their own class and name the page and date read
    const nw = await page.evaluate(() => Object.entries(ARE.TEXT.pcm.NEW).map(([id, n]) => ({ id, obj: n.obj, src: n.claims.filter(c => c.cls === 'source').length, bad: n.claims.filter(c => (c.cls === 'source' && !(/^p\. \d/.test(c.loc) || /^§ \d/.test(c.loc) && /^AIA [AB]\d{3}/.test(c.src) || /^web page .*read 20\d\d-\d\d-\d\d$/.test(c.loc))) || (c.cls === 'issuer' && !/read 20\d\d-\d\d-\d\d/.test(c.loc)) || !['source', 'issuer', 'internal'].includes(c.cls)).length, inCh: ARE.TEXT.pcm.CH[n.obj].some(p => p[0] === 'N' && p[1] === id), words: (n.html + n.example.html).replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length })));
    assert.equal(nw.length, 25); nw.forEach(n => { assert.ok(n.src >= 10 && n.bad === 0, n.id + ' claims with pages'); assert.ok(n.inCh, n.id + ' is in its chapter'); assert.ok(n.words > 800, n.id + ' is substantial (' + n.words + ' words)'); });
    await go('#text-pcm-4.2'); assert.match(await page.locator('#main .tx-claims summary').first().innerText(), /\d+ of \d+ statements checked against a source/);
    await go('#text-pcm-3.2'); assert.ok(await page.evaluate(() => [...document.querySelectorAll('#main .tx-cls.issuer')].some(e => e.textContent === "Publisher's own page")), 'publisher claims are labelled as such');

    // 3. teach before test: the mapped items each point to a section that teaches what they test
    const tbt = await page.evaluate((NEEDS) => Object.fromEntries(Object.keys(NEEDS).map(id => { const s = ARE.TX.secOfItem(id); const q = ARE.E.QMAP[id];
      return [id, s ? { obj: s.n.obj === q.obj, text: (s.n.html + s.n.example.html + s.n.mistakes.join(' ')).replace(/<[^>]+>/g, ' ') } : null]; })), Object.fromEntries(Object.keys(NEEDS).map(k => [k, 1])));
    Object.entries(NEEDS).forEach(([id, res]) => { assert.ok(tbt[id], id + ' has a teaching section'); assert.ok(tbt[id].obj, id + ' section is in its objective'); res.forEach(re => assert.match(tbt[id].text, re, id + ' section teaches ' + re)); });

    // 4. feedback on one of those items links to the section and lands on it
    await page.evaluate(() => ARE.H.startSession({ qids: ['q-pcm-w21'], mode: 'practice', title: 'tbt' })); await page.waitForTimeout(400);
    await page.evaluate(() => { const q = ARE.E.QMAP['q-pcm-w21'], wrong = [0, 1, 2, 3].find(i => i !== q.ans); document.querySelector(`.opt[data-act="choose"][data-i="${wrong}"]`).click(); });
    await page.waitForTimeout(100); await page.evaluate(() => { const c = document.querySelector('[data-act="conf"][data-v="2"]'); if (c) c.click(); const b = document.querySelector('[data-act="checkans"]'); if (b) b.click(); }); await page.waitForTimeout(400);
    const link = await page.evaluate(() => { const a = document.querySelector('.tx-read a'); return a ? [a.getAttribute('href'), a.textContent] : null; });
    assert.ok(link && /^#text-pcm-1\.4@tx-pcm-14-dispute$/.test(link[0]) && /When a claim is made/.test(link[1]), 'feedback links to the teaching section: ' + JSON.stringify(link));
    await page.click('.tx-read a'); await page.waitForTimeout(500);
    assert.ok(await page.evaluate(() => { const el = document.getElementById('tx-pcm-14-dispute'); const r = el && el.getBoundingClientRect(); return !!el && r.top < window.innerHeight && r.bottom > 0; }), 'the section is in view');
    await go('#exams'); await page.evaluate(() => { const b = document.querySelector('[data-act="discard"]'); if (b) b.click(); });

    // 5. progress and notes are untouched and shown; lesson pages still work; widgets mount in chapters
    await page.evaluate(() => { ARE.E.S.lessons['pcm-risk'] = Object.assign({}, ARE.E.S.lessons['pcm-risk'], { done: true }); ARE.E.S.notes['lesson:pcm-risk'] = 'Seeded textbook note'; ARE.E.save(); });
    await go('#text-pcm-1.4');
    const pr = await page.evaluate(() => ({ chip: [...document.querySelectorAll('#main a.chip')].map(a => a.textContent).join('|'), note: document.getElementById('main').textContent.includes('Seeded textbook note') }));
    assert.match(pr.chip, /Risk, Insurance, Ethics & Business Structure ✓/, 'lesson completion shown'); assert.ok(pr.note, 'lesson notes shown');
    await go('#lesson-pcm-risk'); assert.match(await page.locator('#main h1').first().innerText(), /Risk, Insurance/, 'lesson page unchanged');
    assert.equal(await page.evaluate(() => ARE.E.S.lessons['pcm-risk'].done), true);
    await go('#text-pcm-2.1'); await page.waitForTimeout(300);
    const ix = await page.evaluate(() => [...document.querySelectorAll('#main .ix[data-ix]')].map(x => x.children.length));
    assert.ok(ix.length > 0 && ix.every(n => n > 0), 'interactive exercises mount inside the chapter: ' + JSON.stringify(ix));

    // 6. topic data shown in the app matches curriculum/pcm-topics.json
    const appTopics = await page.evaluate(() => ARE.TEXT_TOPICS.pcm);
    assert.deepEqual(appTopics, TOPICS.map(t => [t[0], t[1], t[3], t[5]]), 'tx-pcm-topics.js is generated from pcm-topics.json');
    const gapsShown = await page.evaluate(() => document.querySelectorAll('#main .tx-gaps li').length);
    assert.equal(gapsShown, TOPICS.filter(t => t[0] === 'pcm-2.1' && t[3] !== 'T').length, 'chapter lists its untaught topics');
    // after PcM-6 every PcM topic is taught; each chapter's gap list must match the topic table (empty when all T)
    for (const c of ['pcm-1.3', 'pcm-1.4', 'pcm-3.1']) { await go('#text-' + c); assert.equal(await page.evaluate(() => document.querySelectorAll('#main .tx-gaps li').length), TOPICS.filter(t => t[0] === c && t[3] !== 'T').length, c + ' gap list matches the topic table'); }

    // 7. accessibility and phone
    await page.addScriptTag({ path: axePath });
    for (const scheme of ['light', 'dark']) for (const w of [1280, 360]) { await page.emulateMedia({ colorScheme: scheme }); await page.setViewportSize({ width: w, height: 800 });
      for (const h of ['#text', '#text-pcm', '#text-pcm-4.2', '#text-pcm-2.1', '#text-pcm-2.2', '#text-pcm-3.2', '#text-pcm-1.1', '#text-pcm-4.1', '#text-pcm-1.2', '#text-pcm-2.3', '#text-pcm-3.3', '#text-pcm-1.3', '#text-pcm-1.4', '#text-pcm-3.1']) { await go(h); await page.evaluate(() => document.querySelectorAll('#main details').forEach(d => { d.open = true; }));
        const bad = await page.evaluate(async () => (await axe.run(document.getElementById('main'), { resultTypes: ['violations'] })).violations.filter(v => ['serious', 'critical'].includes(v.impact)).map(v => v.id + ':' + v.nodes.slice(0, 2).map(n => n.target.join(' ')).join(',')));
        assert.deepEqual(bad, [], `${h} ${w}px ${scheme}: no serious or critical violations`);
        if (w === 360) assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), h + ' fits a phone'); } }
    assert.deepEqual(errors, [], 'no browser errors');
    console.log(`textbook checks passed: 12 PcM chapters, 25 new sections with page- or section-cited claims, ${Object.keys(NEEDS).length} items taught before tested, feedback link, progress and notes kept, widgets, topic sync, accessibility`);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
