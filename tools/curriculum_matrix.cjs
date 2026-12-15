// Curriculum gap matrix: measured signals for every NCARB objective, read from the built app.
// Usage: serve source/pwa (python3 -m http.server 8765 --directory source/pwa), then
//   BASE=http://127.0.0.1:8765/ node tools/curriculum_matrix.cjs > curriculum/matrix.json
//   python3 tools/curriculum_matrix.py            (writes CURRICULUM-MATRIX.md and curriculum/matrix.csv)
// Everything here is counted from the content itself. Nothing in this output says an objective is taught well;
// the Markdown report applies the thresholds in CURRICULUM-ACCEPTANCE.md and the reviewer's notes separately.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const TOPICS = (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'curriculum', 'pcm-topics.json'), 'utf8')).topics; } catch (e) { return []; } })();
(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); if (process.env.DEBUG) p.on('console', m => console.error('page:', m.text()));
  await p.goto(process.env.BASE || 'http://127.0.0.1:8765/#dashboard');
  await p.waitForFunction(() => window.ARE && ARE.E && ARE.QA && ARE.R && ARE.E.questions && ARE.E.questions.length > 100);
  const r = await p.evaluate((TOPICS) => {
    const E = ARE.E, R = ARE.R, strip = t => String(t || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
    const words = t => { const s = strip(t); return s ? s.split(' ').length : 0; };
    const svgs = t => (String(t || '').match(/<svg[\s>]/g) || []).length;
    const QL = Object.fromEntries(ARE.QA.lessons().map(l => [l.id, l]));
    // every original item once: stand-alone questions, then case-study items
    const seen = new Set(), items = [];
    E.questions.forEach(q => { if (seen.has(q.id) || E.generated(q)) return; seen.add(q.id); items.push({ q, kase: null }); });
    ARE.CASES.forEach(c => c.questions.forEach(q => { if (seen.has(q.id)) return; seen.add(q.id); items.push({ q, kase: c }); }));
    const levelOf = (q, kase) => (kase && ARE.QLEVEL[q.id]) || R.level(q);
    // PcM-7a (2026-12-15): every incorrect option needs its own explanation (at least 40 characters);
    // the keyed option's rationale is the item explanation, measured separately as 'rationale'.
    const keyed = q => [].concat(q.ans).filter(i => Number.isInteger(i));
    const hasWhyAll = q => Array.isArray(q.opts) ? Array.isArray(q.why) && q.why.length === q.opts.length && q.opts.every((o, i) => keyed(q).includes(i) || strip(q.why[i]).length >= 40) : (q.type === 'calc' ? Array.isArray(q.steps) && q.steps.length > 0 || strip(q.explain).length >= 40 : strip(q.explain).length >= 40);
    const fields = q => ({ answer: q.ans !== undefined || Array.isArray(q.pairs) || Array.isArray(q.items), rationale: strip(q.explain).length >= 40, distractors: hasWhyAll(q), objective: !!(q.obj && ARE.OBJ[q.obj]), concepts: ARE.P4.conceptsOf(q).length > 0, level: true, ref: strip(q.ref).length > 0, review: !!(q.verify && q.verify.s), history: Array.isArray(q.hist) && q.hist.length > 0 });
    const lessonWords = l => (QL[l.id] ? QL[l.id].words : words(l.body)), deepWords = l => ((ARE.DEEP[l.id] || {}).sections || []).reduce((s, x) => s + words(x.html), 0);
    const rows = []; console.log('items', items.length);
    ARE.DIVISIONS.forEach(d0 => { const d = ARE.DIV[d0.id];
      d.objectives.forEach(o => { if (o.code === '1.1') console.log('div', d.code);
        const L = E.lessons.filter(l => (l.obj || []).includes(o.key)), Lp = L.filter(l => l.obj[0] === o.key);
        const share = l => 1 / Math.max(1, l.obj.length);
        const apWords = Math.round(L.reduce((s, l) => s + (lessonWords(l) + deepWords(l)) * share(l), 0));
        const conc = Object.values(ARE.CONCEPTS).filter(c => (c.objs || []).includes(o.key));
        const dg = Object.values(ARE.DIAGRAMS).filter(x => (x.objectives || []).includes(o.key));
        const lessonSvg = L.reduce((s, l) => s + svgs(l.diagram) + svgs(l.body) + ((ARE.DEEP[l.id] || {}).sections || []).reduce((t, x) => t + svgs(x.html), 0), 0);
        const lids = new Set(L.map(l => l.id));
        const terms = (ARE.GLOSSARY || []).filter(g => lids.has(g.lesson)).length;
        const its = items.filter(({ q }) => q.obj === o.key || q.obj2 === o.key);
        const sa = its.filter(x => !x.kase), ca = its.filter(x => x.kase);
        const lv = { recall: 0, apply: 0, analyze: 0, judge: 0 }; its.forEach(({ q, kase }) => { lv[levelOf(q, kase)] = (lv[levelOf(q, kase)] || 0) + 1; });
        const vc = {}; its.forEach(({ q }) => { const s = (q.verify && q.verify.s) || 'none'; vc[s] = (vc[s] || 0) + 1; });
        const by = {}; its.forEach(({ q }) => { const k = /ChatGPT/i.test((q.verify || {}).by || '') ? 'chatgpt' : 'claude-or-unstated'; by[k] = (by[k] || 0) + 1; });
        const F = its.map(({ q }) => fields(q)), allF = F.filter(f => Object.values(f).every(Boolean)).length;
        const drawing = sa.filter(({ q }) => q.svg || q.vg || q.type === 'hot' || /<svg[\s>]/.test(q.q || '')).length;
        const calc = its.filter(({ q }) => q.type === 'calc' || (q.steps && q.steps.length) || q.tol !== undefined).length;
        const cx = new Set(); its.forEach(({ q }) => ARE.P4.conceptsOf(q).forEach(c => cx.add(c)));
        rows.push({
          div: d.code, key: o.key, code: o.code, sec: o.sec, secName: o.secName, title: o.title, ncarbLevel: o.lvl, weight: o.pct ? o.pct.join('–') + '%' : 'not published', w: o.w || 0,
          lessons: L.map(l => l.id), primaryLessons: Lp.map(l => l.id), lessonWordsApportioned: apWords,
          textbookNewWords: Object.values(((ARE.TEXT || {})[d0.id] || {}).NEW || {}).filter(n => n.obj === o.key).reduce((s, n) => s + words(n.html) + words((n.example || {}).html), 0),
          textbookNewClaims: Object.values(((ARE.TEXT || {})[d0.id] || {}).NEW || {}).filter(n => n.obj === o.key).reduce((s, n) => s + n.claims.filter(c => c.cls === 'source').length, 0),
          deepSections: L.reduce((s, l) => s + ((ARE.DEEP[l.id] || {}).sections || []).length, 0),
          workedExamples: L.filter(l => l.example && strip(l.example.html).length > 100).length, scenarios: L.filter(l => l.scenario).length,
          formulas: L.reduce((s, l) => s + (l.formulas || []).length, 0), misconceptionsInLessons: L.reduce((s, l) => s + (l.mistakes || []).length, 0),
          interactive: L.filter(l => (l.tryit || []).length).length + (ARE.SIMS || []).filter(s => (s.objs || []).includes(o.key)).length,
          glossaryTerms: terms, concepts: conc.length, conceptsAssessed: conc.filter(c => cx.has(c.id)).length,
          diagramsRegistered: dg.length, diagramsInLessons: lessonSvg, diagramsVerifiedNote: dg.filter(x => x.verify).length,
          codeDependentLessons: L.filter(l => QL[l.id] && QL[l.id].code).length, handbookRefs: ((ARE.HB_OBJ || {})[o.key] || []).length,
          lessonRefs: L.reduce((s, l) => s + (l.refs || []).length, 0),
          items: its.length, standalone: sa.length, caseItems: ca.length, levels: lv, hiLevel: lv.analyze + lv.judge, drawingItems: drawing, calcItems: calc,
          verify: vc, reviewedBy: by, quarantined: its.filter(({ q }) => E.quarantined && E.quarantined(q.id)).length,
          examEligible: sa.filter(({ q }) => E.examEligible && E.examEligible(q)).length,
          fieldsComplete: allF, fieldGaps: Object.fromEntries(Object.keys(fields({})).map(k => [k, F.filter(f => !f[k]).length]))
        });
      });
    });
    const total = { objectives: rows.length, lessons: E.lessons.length, items: items.length, standalone: items.filter(x => !x.kase).length, caseItems: items.filter(x => x.kase).length,
      lessonWords: E.lessons.reduce((s, l) => s + lessonWords(l), 0), deepWords: E.lessons.reduce((s, l) => s + deepWords(l), 0), diagramsRegistered: Object.keys(ARE.DIAGRAMS).length,
      concepts: Object.keys(ARE.CONCEPTS).length, glossary: (ARE.GLOSSARY || []).length, cases: ARE.CASES.length, sims: (ARE.SIMS || []).length,
      itemFields: (() => { const F = items.map(({ q }) => fields(q)); return { complete: F.filter(f => Object.values(f).every(Boolean)).length, gaps: Object.fromEntries(Object.keys(F[0]).map(k => [k, F.filter(f => !f[k]).length])) }; })(),
      verify: items.reduce((m, { q }) => { const s = (q.verify && q.verify.s) || 'none'; m[s] = (m[s] || 0) + 1; return m; }, {}),
      reviewedByChatGPT: items.filter(({ q }) => /ChatGPT/i.test((q.verify || {}).by || '')).length };
    const divTotals = ARE.DIVISIONS.map(d => { const L = E.lessons.filter(l => l.div === d.id); return { div: d.code, objectives: d.objectives.length, lessons: L.length, lessonWords: L.reduce((s, l) => s + lessonWords(l), 0), deepWords: L.reduce((s, l) => s + deepWords(l), 0) }; });
    // keyword screen of assessment items for each PcM topic (a hit means the item mentions the topic, not that it tests it)
    const textOf = q => strip([q.q, ...(q.opts || []), q.explain, ...(q.why || [])].join(' '));
    const topics = TOPICS.map(([obj, topic, dims, taught, kw, src, have]) => { const re = new RegExp(kw, 'i');
      const inObj = items.filter(({ q }) => (q.obj === obj || q.obj2 === obj) && re.test(textOf(q))).length, inDiv = items.filter(({ q }) => String(q.obj).startsWith(obj.split('-')[0] + '-') && re.test(textOf(q))).length;
      return { obj, topic, dims, taught, itemsInObjective: inObj, itemsInDivision: inDiv, src, have }; });
    return { generated: new Date().toISOString().slice(0, 10), total, divTotals, rows, topics };
  }, TOPICS);
  console.log(JSON.stringify(r, null, 1)); await b.close();
})().catch(e => { console.error(e); process.exitCode = 1; });
