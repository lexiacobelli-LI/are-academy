// Question registry generator (assessment validation sprint). Reads the built app and writes
// QUESTION-REGISTRY.json: one record per authored item (stand-alone and case study) with a content
// revision hash, mapping, format, official-format flag, heuristic cognitive level, sibling family,
// rationale coverage, verification status, review history count, quarantine and exam eligibility,
// plus per-division form capacity against the internal 18-form target. Generated (g-/ai-) items are
// listed only as counts. Everything is measured from the app; nothing is typed in by hand.
// Usage: BASE=http://127.0.0.1:8765/ node tools/qregistry.cjs
const { chromium } = require('playwright');
const fs = require('node:fs'); const path = require('node:path');
const BASE = process.env.BASE || 'http://127.0.0.1:8765/';
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto(BASE + '#dashboard'); await p.waitForFunction(() => window.ARE && ARE.E && ARE.E.questions && ARE.E.examEligible);
  const out = await p.evaluate(() => {
    const E = ARE.E, TARGET = 18;
    const hash = (s) => { let a = 2166136261; for (const c of s) { a ^= c.charCodeAt(0); a = Math.imul(a, 16777619); } return (a >>> 0).toString(16).padStart(8, '0'); };
    const lvl = (q) => { const t = (ARE.QLEVEL || {})[q.id]; if (t) return t === 'judge' || t === 'analyze' ? 'analysis' : 'application';
      if (q.lvl >= 3 || q.diff >= 3) return 'analysis'; if (q.type === 'calc' || q.lvl === 2 || q.diff === 2) return 'application'; return 'knowledge'; };
    const fam = {}; (ARE.QSIB || []).forEach((g, i) => (g || []).forEach(id => fam[id] = 'F' + String(i + 1).padStart(3, '0')));
    const strip = (h) => String(h || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const all = []; E.questions.filter(q => !q.case && !E.generated(q)).forEach(q => all.push([q, null]));
    (ARE.CASES || []).forEach(c => c.questions.forEach(q => all.push([E.QMAP[q.id] || q, c.id])));
    const items = all.map(([q, cid]) => ({ id: q.id, rev: hash(JSON.stringify([q.q, q.opts || q.items || q.pairs || null, q.ans, q.explain])), div: q.div, obj: q.obj, lesson: q.lesson || null, caseId: cid,
      type: q.type, officialFormat: E.OFFICIAL_TYPES.has(q.type), level: lvl(q), diff: q.diff || null, family: fam[q.id] || null, graphic: !!q.svg,
      rationaleChars: strip(q.explain).length, optionRationales: Array.isArray(q.why) ? q.why.filter(Boolean).length : 0, options: Array.isArray(q.opts) ? q.opts.length : 0,
      workedSteps: !!q.steps, reference: !!q.ref, verification: (q.verify && q.verify.s) || 'unrecorded', reviews: Array.isArray(q.hist) ? q.hist.length : 0,
      quarantined: E.quarantined(q.id), examEligible: E.examEligible(q) }));
    const gen = E.questions.filter(q => E.generated(q)).length;
    const capacity = Object.keys(ARE.DIV).map(d => { const D = ARE.DIV[d], F = E.buildForm(d, 'A'), disc = F.discrete, msum = D.sections.reduce((a, x) => a + x.mid, 0);
      const elig = items.filter(i => i.div === d && !i.caseId && i.examEligible);
      const sections = D.sections.map(s => { const keys = s.obj.map(([c]) => d + '-' + c), want = Math.round(disc * s.mid / msum), have = elig.filter(i => keys.includes(i.obj)).length;
        return { n: s.n, name: s.name, perForm: want, eligible: have, disjointForms: Math.floor(have / Math.max(1, want)), shortFor18: Math.max(0, want * TARGET - have),
          objectives: keys.map(k => ({ obj: k, eligible: elig.filter(i => i.obj === k).length })) }; });
      const cases = (ARE.CASES || []).filter(c => c.divs.includes(d)).map(c => ({ id: c.id, primary: c.divs[0] === d, items: c.questions.length, eligible: c.questions.filter(q => E.examEligible(E.QMAP[q.id] || q)).length }));
      return { div: d, officialItems: D.items, discretePerForm: disc, casePerForm: F.ids.length - disc, formShortage: F.shortage || 0, eligibleStandalone: elig.length,
        disjointForms: Math.floor(elig.length / disc), shortFor18: Math.max(0, disc * TARGET - elig.length), forcedOverlap3Forms: E.forcedOverlap(d), cases,
        verifiedEligible: elig.filter(i => i.verification !== 'unrecorded').length, sections }; });
    return { generated: new Date().toISOString(), target: 'Internal ARE Academy target of 18 non-overlapping forms per division; not an NCARB requirement.',
      rules: 'Exam-eligible = official ARE 5.0 item type (multiple choice, check-all-that-apply, hotspot), authored (not generated), not quarantined.',
      quarantine: ARE.QUARANTINE, generatedPracticeItems: gen, items, capacity };
  });
  fs.writeFileSync(path.join(__dirname, '..', 'QUESTION-REGISTRY.json'), JSON.stringify(out, null, 1));
  const t = (f) => { const r = {}; out.items.forEach(i => { const k = f(i); r[k] = (r[k] || 0) + 1; }); return r; };
  console.log('items', out.items.length, 'generated', out.generatedPracticeItems);
  console.log('types', JSON.stringify(t(i => i.type)), 'levels', JSON.stringify(t(i => i.level)), 'verification', JSON.stringify(t(i => i.verification)));
  out.capacity.forEach(c => console.log(c.div, 'perForm', c.discretePerForm + '+' + c.casePerForm, 'eligible', c.eligibleStandalone, 'verified', c.verifiedEligible, 'disjoint', c.disjointForms, 'short18', c.shortFor18, 'forced', c.forcedOverlap3Forms,
    '| sec', c.sections.map(s => s.n + ':' + s.perForm + '/' + s.eligible + '(-' + s.shortFor18 + ')').join(' '), '| cases', c.cases.map(x => x.id + ' ' + x.eligible + '/' + x.items).join(', ')));
  await b.close();
})().catch(e => { console.error(e); process.exitCode = 1; });
