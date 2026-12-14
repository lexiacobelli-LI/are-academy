// Tutor scenarios across all six divisions with a mocked provider (no paid requests, no key).
// Checks what the app SENDS: the grounding rules, the question or lesson context, the verification
// record, the learner's wrong choice and the case material. The quality of a live model's answer
// cannot be tested here; see ACCEPTANCE-CHECKLIST.md for the live steps.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const BASE = 'http://127.0.0.1:8765/';
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1400, height: 950 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE + '#dashboard');
    await page.waitForFunction(() => window.ARE && ARE.E && ARE.E.questions && ARE.AI && ARE.TUTOR);
    await page.evaluate(() => { window.__calls = []; ARE.AI.active = () => 'mock'; ARE.AI.label = () => 'Mock';
      ARE.AI.call = (rules, turns, opt) => new Promise(res => { window.__calls.push({ rules, turns }); const t = 'Answer.\nSources: General explanation — verify in the primary source'; if (opt.onText) opt.onText(t); setTimeout(() => res({ text: t, provider: 'mock' }), 10); }); });
    const ask = async (text) => { const n = await page.evaluate(() => window.__calls.length);
      await page.evaluate(t => ARE.TUTOR.ask(t), text); await page.waitForFunction(n => !ARE.TUTOR.busy && window.__calls.length > n, n); return page.evaluate(() => window.__calls[window.__calls.length - 1]); };
    const onQuestion = async (id, wrong) => { await page.evaluate(() => ARE.TUTOR.toggle(false));
      await page.evaluate(id => ARE.H.startSession({ qids: [id], mode: 'practice', title: 'T' }), id); await page.waitForTimeout(300);
      if (wrong) { await page.evaluate(() => { const s = ARE.H.session(), q = ARE.E.QMAP[s.qids[0]]; const i = [0, 1, 2, 3].find(x => x !== q.ans); document.querySelector(`.opt[data-act="choose"][data-i="${i}"]`).click(); document.querySelector('[data-act="checkans"]').click(); }); await page.waitForTimeout(250); } };
    const common = (r, label) => {
      assert.match(r.rules, /Never invent code section numbers/, label + ': no invented citations');
      assert.match(r.rules, /\*\*Verified\*\*[\s\S]*\*\*General architectural knowledge\*\*[\s\S]*\*\*Uncertain\*\*/, label + ': three kinds of statement');
      assert.match(r.rules, /If the answer needs a source that isn't provided, say so/, label + ': unavailable sources handled');
      assert.match(r.rules, /keep those distinct and label any Canadian comparison as not on the ARE/, label + ': US/Canada kept apart');
    };
    const out = [];
    // PcM: concept explanation from a lesson
    await page.evaluate(() => { location.hash = '#lesson-pcm-finance'; }); await page.waitForTimeout(500);
    let r = await ask('Explain break-even in simple terms.'); common(r, 'PcM'); assert.match(r.rules, /RETRIEVED COURSE EXCERPTS/); out.push('PcM concept (lesson grounded)');
    // PjM: contractual question with a source-checked record
    const pjm = await page.evaluate(() => ARE.E.questions.find(q => q.div === 'pjm' && q.type === 'mc' && q.verify && q.verify.s === 'source' && q.verify.src).id);
    await onQuestion(pjm, true); r = await ask('Why was my answer wrong?'); common(r, 'PjM');
    assert.match(r.rules, /Verification record for this question: checked against the named source \(/, 'PjM: source record sent'); assert.match(r.rules, /The learner chose: /, 'PjM: wrong choice sent'); out.push('PjM contract, wrong answer (' + pjm + ')');
    // PA: case-study item
    const pa = await page.evaluate(() => { const c = ARE.examCases().find(c => (c.divs || []).includes('pa') && c.qs.some(q => q.type === 'mc')); return c.qs.find(q => q.type === 'mc').id; });
    await onQuestion(pa, false); r = await ask('Which exhibit should I look at first?'); common(r, 'PA'); out.push('PA case item (' + pa + ')');
    // PPD: code question answered wrong; edition-sensitive key
    await onQuestion('q-ppd-y04', true); r = await ask('Why is it not 0.25?'); common(r, 'PPD');
    assert.match(r.rules, /compared with an issuing body's publication/, 'PPD: issuer-publication record sent'); assert.match(r.rules, /Table 506\.3\.3/); out.push('PPD code, wrong answer (q-ppd-y04)');
    // PDD: structural calculation
    await onQuestion('q-pdd-f01', true); r = await ask('Walk me through the footing size.'); common(r, 'PDD');
    assert.match(r.rules, /arithmetic recomputed; inputs not checked against a source/, 'PDD: calc record sent'); out.push('PDD structural calculation (q-pdd-f01)');
    // CE: A201 question
    const ce = await page.evaluate(() => ARE.E.questions.find(q => q.div === 'ce' && q.type === 'mc' && q.verify && q.verify.s === 'source' && /A201/.test(q.verify.src || '')).id);
    await onQuestion(ce, false); r = await ask('What does A201 say here?'); common(r, 'CE'); assert.match(r.rules, /A201/); out.push('CE contract (' + ce + ')');
    // Systems comparison and an unavailable source, from a lesson
    await page.evaluate(() => { ARE.TUTOR.toggle(false); location.hash = '#lesson-ppd-systems'; }); await page.waitForTimeout(500);
    r = await ask('Compare VAV and VRF for a small office. What does NFPA 13 say about preaction systems?'); common(r, 'PPD systems'); out.push('PPD systems comparison + unavailable source (NFPA 13)');
    // an internally reviewed item says so
    const intl = await page.evaluate(() => ARE.E.questions.find(q => q.div === 'pdd' && q.type === 'mc' && q.verify && q.verify.s === 'internal').id);
    await onQuestion(intl, false); r = await ask('Is this from the code?'); assert.match(r.rules, /reviewed for technical soundness without the primary source/, 'internal record sent'); out.push('internal record disclosed (' + intl + ')');
    assert.deepEqual(errors, [], 'no browser errors');
    console.log('tutor scenarios passed: ' + out.join('; '));
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
