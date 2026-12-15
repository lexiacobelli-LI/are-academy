// Source-to-curriculum audit: structural checks on curriculum/source-curriculum.json and its integration.
// These guard against overclaiming: nothing may be marked complete automatically, every Handbook page
// belongs to exactly one article, and the registry reports the same PcM gaps as the matrix.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ROOT = path.join(__dirname, '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'curriculum', 'source-curriculum.json'), 'utf8'));
const REG = JSON.parse(fs.readFileSync(path.join(ROOT, 'CURRICULUM-REGISTRY.json'), 'utf8'));

test('inventory lists all 30 library files and excludes the practice exams', () => {
  assert.equal(M.inventory.length, 30);
  const ex = M.inventory.filter(s => s.kind === 'excluded');
  assert.equal(ex.length, 6);
  for (const s of ex) assert.match(s.use, /^EXCLUDED/);
});

test('Handbook article map covers pp. 2–1112 once, in 85 articles across 17 chapters', () => {
  const a = M.handbook_articles; assert.equal(a.length, 85);
  assert.equal(new Set(a.map(r => r.article.split('.')[0])).size, 17);
  let next = 2;
  for (const r of a) { const [s, e] = r.pages.split('–').map(Number); assert.equal(s, next, 'no gap or overlap before §' + r.article); assert.ok(e >= s); next = e + 1; }
  assert.equal(next, 1113);
});

test('no row is marked complete; statuses come from the published rules', () => {
  const st = [...M.handbook_articles.map(r => r.coverage_status_pcm), ...M.aia_articles.map(r => r.coverage_status)];
  assert.ok(!st.some(s => /^complete/.test(s)), 'complete is never assigned automatically');
  for (const r of M.handbook_articles) for (const p of r.pcm_guide_passages) assert.ok(['partial', 'missing'].includes(p.status));
  for (const r of M.handbook_articles) if (r.coverage_status_pcm === 'partial') assert.ok(r.pages_consulted.length > 0, '§' + r.article + ' partial needs a traced citation');
});

test('crosswalk covers every current objective', () => {
  const keys = new Set(REG.objectives.map(o => o.id));
  const cw = new Set(M.objective_crosswalk.map(c => c.objective));
  assert.deepEqual([...keys].filter(k => !cw.has(k)), []);
  assert.equal(cw.size, 91);
});

test('registry carries the same PcM source gaps as the matrix', () => {
  const miss = {};
  for (const r of M.handbook_articles) for (const p of r.pcm_guide_passages) if (p.status === 'missing') miss[p.objective] = (miss[p.objective] || 0) + 1;
  for (const o of REG.objectives.filter(o => o.division === 'pcm')) {
    assert.ok(o.sourceAudit, o.id + ' has a source-audit record');
    assert.equal(o.sourceAudit.missingPassages.length, miss[o.id] || 0, o.id);
    if (miss[o.id]) assert.equal(o.sufficient, false, o.id + ' cannot be sufficient with untraced guide passages');
  }
});

test('superseded editions are flagged', () => {
  const ed = Object.fromEntries(M.inventory.map(s => [s.key, s.edition_status]));
  assert.match(ed['A141-2014'], /^superseded/);
  assert.match(ed['B143-2014'], /^superseded/);
  assert.ok(M.aia_articles.filter(r => r.source.startsWith('AIA A141')).every(r => /^outdated/.test(r.coverage_status)));
});
