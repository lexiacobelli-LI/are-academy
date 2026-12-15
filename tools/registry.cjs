// Curriculum registry generator. Reads the built app (source/pwa served on BASE) and writes
// CURRICULUM-REGISTRY.json: one record per official NCARB objective with the learning resources,
// assessment items and verification status mapped to it, plus the sufficiency checks defined in
// CURRICULUM-VERIFICATION.md. Everything is measured from the app; nothing is typed in by hand.
// Usage: BASE=http://127.0.0.1:8765/ node tools/registry.cjs
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const BASE = process.env.BASE || 'http://127.0.0.1:8765/';
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto(BASE + '#dashboard'); await p.waitForFunction(() => window.ARE && ARE.E && ARE.E.questions && ARE.P4);
  const reg = await p.evaluate(() => {
    const E = ARE.E, strip = (h) => String(h || '').replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ');
    const words = (h) => strip(h).split(/\s+/).filter(Boolean).length;
    const lessonText = (l) => [l.body, (ARE.DEEP || {})[l.id] ? JSON.stringify(ARE.DEEP[l.id]) : ''].join(' ');
    const lvl = (q) => /* heuristic: explicit cognitive tag first, then level/difficulty; not a calibrated classification */ { const t = (ARE.QLEVEL || {})[q.id]; if (t) return t === 'judge' || t === 'analyze' ? 'analysis' : 'application';
      if (q.lvl >= 3 || q.diff >= 3) return 'analysis'; if (q.type === 'calc' || q.lvl === 2 || q.diff === 2) return 'application'; return 'knowledge'; };
    const vs = (q) => (q.verify && q.verify.s) || (ARE.VREG && ARE.VREG[q.id] && ARE.VREG[q.id].s) || 'unrecorded';
    const generated = (q) => /^g-/.test(q.id) || q.ai || String(q.id).startsWith('ai-');
    const caseQs = []; (ARE.CASES || []).forEach(c => c.questions.forEach(q => caseQs.push(Object.assign({ caseId: c.id }, q))));
    const out = { generated: new Date().toISOString(), divisions: {}, objectives: [] };
    Object.values(ARE.DIV).forEach(d => { out.divisions[d.id] = { code: d.code, name: d.name, items: d.items, scored: d.scored, pretest: d.pretest, time: d.time, cases: d.cases || null,
      sections: d.sections.map(s => ({ n: s.n, name: s.name, mid: s.mid, objectives: s.obj.map(([c]) => d.id + '-' + c) })), formsDiscrete: ['A', 'B', 'C'].map(f => E.buildForm(d.id, f).discrete) }; });
    Object.keys(ARE.OBJ).sort().forEach(k => { const o = ARE.OBJ[k], div = k.split('-')[0];
      const L = E.lessons.filter(l => (l.obj || []).includes(k)); const lt = L.map(lessonText).join(' ');
      const Q = E.questions.filter(q => q.obj === k && !q.case && !generated(q)); const G = E.questions.filter(q => q.obj === k && generated(q)); const C = caseQs.filter(q => q.obj === k);
      const byL = { knowledge: 0, application: 0, analysis: 0 }; Q.forEach(q => byL[lvl(q)]++); C.forEach(q => byL[lvl(q)]++);
      const ver = {}; Q.concat(C).forEach(q => { const s = vs(q); ver[s] = (ver[s] || 0) + 1; });
      const concepts = Object.values(ARE.CONCEPTS || {}).filter(c => (c.objs || []).includes(k)).map(c => c.id);
      const rec = { id: k, division: div, section: o.sec, title: o.title || o.t || '', lessons: L.map(l => l.id), lessonWords: words(lt), diagrams: (lt.match(/<svg/g) || []).length,
        workedExamples: (lt.match(/class=\\?"wx\\?"/g) || []).length + (lt.match(/Worked example/g) || []).length, tools: (lt.match(/data-(pjx|pax|ppx|pdx|cex|pcx|calc|ix)=/g) || []).length,
        concepts, standalone: Q.length, generatedPractice: G.length, caseQuestions: C.length, cognitive: byL, verification: ver };
      const def = [];
      if (!L.length) def.push('no lesson'); if (rec.diagrams + rec.tools < 1) def.push('no diagram or interactive visual in mapped lessons'); if (rec.standalone < 8) def.push(`only ${rec.standalone} stand-alone items`);
      if (byL.analysis < 1) def.push('no analysis-level item'); if (!concepts.length) def.push('no concept mapping (no retention scheduling)');
      rec.deficiencies = def; rec.sufficient = def.length === 0; out.objectives.push(rec); });
    return out; });
  // Source-to-curriculum audit (SOURCE-CURRICULUM-MATRIX.md): reading-guide passages per objective and whether
  // anything in the curriculum is traced to them. Only divisions already audited report missing passages.
  try {
    const SM = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'curriculum', 'source-curriculum.json'), 'utf8'));
    const cw = Object.fromEntries(SM.objective_crosswalk.map(c => [c.objective, c]));
    const miss = {}; SM.handbook_articles.forEach(r => (r.pcm_guide_passages || []).forEach(x => { if (x.status === 'missing') (miss[x.objective] = miss[x.objective] || []).push({ article: r.article, page: x.page, content: x.content }); }));
    const audited = new Set(['pcm']);
    reg.objectives.forEach(o => { const c = cw[o.id]; if (!c) return;
      const refs = c.refs.filter(r => !r.na);
      o.sourceAudit = { batch: SM.batch, guidePassages: refs.map(r => ({ article: r.article, page: r.page })), handbookNotApplicable: c.refs.length > 0 && !refs.length,
        guideWordingChanged: c.wording_changed, inGuide2017: c.title_guide_2017 !== null, audited: audited.has(o.division), missingPassages: miss[o.id] || [] };
      if (audited.has(o.division) && (miss[o.id] || []).length) { o.deficiencies.push('reading-guide passage with no traced coverage (' + miss[o.id].length + ')'); o.sufficient = false; } });
  } catch (e) { console.error('source audit not merged:', e.message); }
  fs.writeFileSync(path.join(__dirname, '..', 'CURRICULUM-REGISTRY.json'), JSON.stringify(reg, null, 1));
  const by = {}; reg.objectives.forEach(o => { by[o.division] = by[o.division] || { n: 0, ok: 0 }; by[o.division].n++; if (o.sufficient) by[o.division].ok++; });
  console.log(JSON.stringify(by)); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
