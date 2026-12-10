// Curriculum inventory by division and objective, measured from the built app.
// Usage: serve source/pwa on 127.0.0.1:8765, then: node tools/inventory.cjs > AUDIT-INVENTORY.md
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto(process.env.BASE || 'http://127.0.0.1:8765/#dashboard');
  await p.waitForFunction(() => window.ARE && ARE.E && ARE.E.questions && ARE.E.questions.length > 100 && ARE.QA && ARE.P4);
  const r = await p.evaluate(() => {
    const E = ARE.E, strip = t => String(t || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const validated = q => !q.ai && !String(q.id).startsWith('ai-');
    const vclass = q => !q.verify ? 'automated checks only' : ({ 'calc-checked': 'calculation recomputed', internal: 'technical review (AI)', 'fictional-coordinated': 'coordinated fictional exhibit', 'issuer-pub': 'checked against issuer publication', primary: 'primary-source verified' })[q.verify.s] || q.verify.s;
    const L = ARE.QA.lessons(); const LQ = {}; L.forEach(l => LQ[l.id] = l);
    const out = { divisions: [], totals: {} };
    const allQ = ARE.QA.all().filter(validated);
    ARE.DIVISIONS.forEach(d0 => {
      const d = ARE.DIV[d0.id];
      const objs = d.objectives.map(o => {
        const k = o.key, lessons = E.lessons.filter(l => (l.obj || []).includes(k));
        const qs = allQ.filter(q => q.obj === k), cq = qs.filter(q => q.case), sq = qs.filter(q => !q.case);
        const lv = { 1: 0, 2: 0, 3: 0 }; sq.forEach(q => { const v = ARE.A ? ARE.A.lv(q) : 1; lv[v] = (lv[v] || 0) + 1; });
        const concepts = Object.values(ARE.CONCEPTS).filter(c => c.objs.includes(k));
        const vc = {}; qs.forEach(q => { const c = vclass(q); vc[c] = (vc[c] || 0) + 1; });
        return { k, code: o.code, title: o.title, sec: o.sec, lessons: lessons.map(l => ({ id: l.id, words: (LQ[l.id] || {}).words, diagram: !!l.diagram || /<svg/.test(l.body || ''), ix: (String(l.body || '').match(/data-ix=/g) || []).length, example: !!(l.example && l.example.html), formulas: (l.formulas || []).length, refs: (l.refs || []).length })),
          concepts: concepts.map(c => c.id), questions: sq.length, caseQuestions: cq.length, levels: lv, codeQ: qs.filter(q => ARE.QA.isCode(q)).length, vclass: vc,
          formats: [...new Set(sq.map(q => q.type))] };
      });
      const cases = (ARE.CASES || []).filter(c => c.divs.includes(d.id)).map(c => ({ id: c.id, title: c.title, exhibits: c.resources.length, questions: c.questions.length, standard: !!c.meta }));
      out.divisions.push({ id: d.id, code: d.code, name: d.name, objs, cases });
    });
    out.totals = { lessons: E.lessons.length, questions: allQ.filter(q => !q.case).length, caseQuestions: allQ.filter(q => q.case).length, concepts: Object.keys(ARE.CONCEPTS).length, cases: (ARE.CASES || []).length,
      diagrams: E.lessons.filter(l => l.diagram || /<svg/.test(l.body || '')).length, examples: E.lessons.filter(l => l.example && l.example.html).length, formulas: E.lessons.reduce((a, l) => a + (l.formulas || []).length, 0),
      ix: E.lessons.reduce((a, l) => a + (String(l.body || '').match(/data-ix=/g) || []).length, 0), glossary: E.glossary.length,
      verify: (() => { const v = {}; allQ.forEach(q => { const c = vclass(q); v[c] = (v[c] || 0) + 1; }); return v; })(),
      codeOrContract: allQ.filter(q => ARE.QA.isCode(q)).length };
    return out;
  });
  const L = [];
  L.push('# ARE Academy curriculum inventory', '', `Generated ${new Date().toISOString().slice(0, 10)} by tools/inventory.cjs from the built app. Counts are measured; they say nothing about accuracy.`, '');
  const t = r.totals;
  L.push('## Totals', '', `Lessons ${t.lessons} · validated stand-alone questions ${t.questions} · case-study questions ${t.caseQuestions} · concepts ${t.concepts} · case studies ${t.cases} · lessons with a diagram ${t.diagrams} · lessons with a worked example ${t.examples} · lesson formulas ${t.formulas} · interactive tools in lessons ${t.ix} · glossary terms ${t.glossary}`, '');
  L.push('Verification classes (all validated questions): ' + Object.entries(t.verify).map(([k, v]) => `${k} ${v}`).join(' · '), '', `Questions that name a code or contract document: ${t.codeOrContract}`, '');
  L.push('Verification classes: **automated checks only** (structure, key validity, distractor and duplicate checks); **calculation recomputed** (arithmetic and method, inputs not source-checked); **coordinated fictional exhibit** (figures reconciled across a case); **technical review (AI)** (reasoned review of content by an AI reviewer, no source inspected); **checked against issuer publication** (the claim matched an ICC, AIA or NCARB publication that states or reproduces the provision, location recorded); **primary-source verified** (checked against the named source text, with location).', '');
  r.divisions.forEach(d => {
    L.push(`## ${d.code} — ${d.name}`, '');
    L.push('| Obj | Lessons (words; diagram/example/tools/formulas/refs) | Concepts | Questions (L1/L2/L3) | Case q | Code/contract q | Verification | Gaps |', '|---|---|---|---|---|---|---|---|');
    d.objs.forEach(o => {
      const gaps = [];
      if (!o.lessons.length) gaps.push('no lesson');
      if (o.lessons.every(l => (l.words || 0) < 800)) gaps.push('lesson depth');
      if (!o.lessons.some(l => l.diagram || l.ix)) gaps.push('no diagram');
      if (!o.lessons.some(l => l.example)) gaps.push('no worked example');
      if (o.questions < 10) gaps.push(`${o.questions} questions`);
      if (!o.levels[3]) gaps.push('no level-3 items');
      if (!o.vclass['primary-source verified'] && !o.vclass['checked against issuer publication'] && o.codeQ) gaps.push('code/contract items unverified');
      L.push(`| ${o.code} | ${o.lessons.map(l => `${l.id} (${l.words}; ${[l.diagram ? 'D' : '', l.example ? 'E' : '', l.ix ? 'T' + l.ix : '', l.formulas ? 'F' + l.formulas : '', 'R' + l.refs].filter(Boolean).join(' ')})`).join('<br>') || '—'} | ${o.concepts.length} | ${o.questions} (${o.levels[1] || 0}/${o.levels[2] || 0}/${o.levels[3] || 0}) | ${o.caseQuestions} | ${o.codeQ} | ${Object.entries(o.vclass).map(([k, v]) => k.split(' ')[0] + ' ' + v).join(', ')} | ${gaps.join('; ')} |`);
    });
    L.push('', 'Case studies: ' + (d.cases.map(c => `${c.title} (${c.exhibits} exhibits, ${c.questions} questions${c.standard ? ', pilot standard' : ''})`).join('; ') || 'none'), '');
  });
  console.log(L.join('\n'));
  await b.close();
})().catch(e => { console.error(e); process.exitCode = 1; });
