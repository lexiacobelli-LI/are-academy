"""Build curriculum/source-curriculum.json (the machine-readable source-to-curriculum matrix).

Inputs are produced by the other scripts in this folder from the owner's reference library, which stays
local and is never committed (copyrighted documents):
  ahpp-articles.json   Handbook article map (85 articles, start pages from the contents page or page footers)
  crosswalk.json       the six 2017 AHPP reading guides transcribed and joined to the 2026 objectives
  aia-outline.json     AIA documents: articles and section numbers extracted from the supplied samples
  ahpp-cov.json        Handbook pages cited by textbook claims, item review records and item references
  aia-cov.json         AIA articles cited by textbook claims, item review records and item references
  cites.json           textbook sections, items and lessons read from the built app
Usage: python3 build_matrix.py <workdir> <repo>
Statuses are computed from traceable citations only. "complete" is never assigned automatically: the
program's acceptance rule needs every subsection assessed, gaps resolved, claims traced and items reviewed.
"""
import json, re, sys, datetime
W, REPO = sys.argv[1], sys.argv[2]
J = lambda f: json.load(open(W + '/' + f))
arts, cw, aia, acov, aiac, C = J('ahpp-articles.json'), J('crosswalk.json'), J('aia-outline.json'), J('ahpp-cov.json'), J('aia-cov.json'), J('cites.json')
inv = J('inventory.json')
TODAY = '2026-12-15'
lessons_by_obj = {}
for l in C['les']:
    for o in (l['obj'] or []): lessons_by_obj.setdefault(o, []).append(l['id'])
tx_obj = {s['id']: s['obj'] for s in C['tx']}
item_obj = {q['id']: q['obj'] for q in C['it']}

# ---------- Handbook articles ----------
guide_by_art = {}
for c in cw:
    for r in c['refs']:
        if r.get('na'): continue
        guide_by_art.setdefault(r['article'], []).append({'objective': c['objective'], 'page': r['page'], 'spotlight': r.get('spotlight', []), 'content': r['content']})
READ_FULL = {'5.2', '5.7', '5.10', '5.12', '8.2', '8.3', '10.2', '10.5', '11.1', '11.2', '11.5', '2.2', '3.2', '3.4', '16.1', '16.2', '6.2', '5.6', '5.9', '15.3', '8.1'}
# READ_FULL: Handbook sections recorded as read in full while writing PcM textbook batches PcM-1 to PcM-6
# (extract files sNN on hand). Sections with only cited pages are reported as "cited pages only".
OUTDATED = J('outdated.json')
out_by_art = {}
for f in OUTDATED:
    for a in f.get('articles', []): out_by_art.setdefault(a, []).append(f['id'])
ALLP = {pg for v in acov.values() for pg in v.get('pages', [])}
rows = []
for a in arts:
    k = a['art']; cv = acov.get(k, {}); g = guide_by_art.get(k, [])
    objs = sorted({x['objective'] for x in g} | {tx_obj[t] for t in cv.get('tx', [])} | {item_obj.get(i) for i in cv.get('items', []) if item_obj.get(i)})
    pcm = [o for o in objs if o.startswith('pcm-')]
    cited = cv.get('pages', [])
    # PcM passages named by the reading guide and whether any citation falls on them
    passages = []
    for x in g:
        if not x['objective'].startswith('pcm-'): continue
        whole = x['content'].strip().startswith('All')
        def rng(pg, n):  # a window of n pages that stops at the end of the article containing pg
            art = next((b for b in arts if b['start'] <= pg <= b['end']), None)
            return set(range(pg, min(pg + n, art['end'] + 1) if art else pg + 1))
        want = set(range(a['start'], a['end'] + 1)) if whole else rng(x['page'], 5) | {q for p in x['spotlight'] for q in rng(p, 3)}
        hit = sorted((set(cited) | ALLP) & want if x['spotlight'] else set(cited) & want)
        passages.append({'objective': x['objective'], 'page': x['page'], 'spotlight': x['spotlight'], 'content': x['content'], 'cited_pages': hit,
                         'status': ('partial' if hit else 'missing') if not whole else ('partial' if hit else 'missing')})
    if pcm or any(o.startswith('pcm-') for o in objs):
        st = 'partial' if cited else 'missing'
        if passages and all(p['status'] == 'missing' for p in passages) and not cited: st = 'missing'
    else:
        st = 'not yet assessed'
    rows.append({
        'source': "AIA, The Architect's Handbook of Professional Practice, 15th ed. (Wiley, 2014)",
        'article': k, 'title': a['title'], 'pages': f"{a['start']}–{a['end']}", 'start_from': a.get('start_from'),
        'concept': a['title'], 'objectives_guide_2017': sorted({x['objective'] for x in g}), 'objectives_all': objs,
        'pages_consulted': cited, 'read_record': 'read in full during PcM textbook batches' if k in READ_FULL else ('cited pages only' if cited else 'not yet read in this audit'),
        'textbook_sections': cv.get('tx', []), 'items_verified_here': cv.get('items', []), 'items_referencing': cv.get('item_refs', []),
        'lessons_for_objectives': sorted({l for o in objs for l in lessons_by_obj.get(o, [])}),
        'pcm_guide_passages': passages,
        'coverage_status_pcm': st if pcm else ('not applicable to PcM by the guides; not yet assessed' if objs else 'not yet assessed'),
        'outdated_findings': out_by_art.get(k, []),
        'verification_status': ('source-checked claims cite pages ' + ', '.join(map(str, cited[:12])) + (' …' if len(cited) > 12 else '')) if cited else 'no traceable claim',
        'required_additions': ('Read the guide passages at pp. ' + ', '.join(str(p['page']) + (' (spotlight ' + ', '.join(map(str, p.get('spotlight', []))) + ')' if p.get('spotlight') else '') for p in passages if p['status'] == 'missing') + ' and teach any examinable concept the curriculum lacks') if any(p['status'] == 'missing' for p in passages) else ('Subsection-level assessment pending' if pcm else 'Assess in the division batch'),
        'diagrams_worked_examples': 'to be determined at subsection assessment',
        'review_status': 'Claude audit SA-1 (2026-12-15); not independently reviewed'})

# ---------- AIA documents ----------
EDITION = {e['key']: e for e in inv if e.get('kind') == 'aia'}
aia_rows = []
for d, o in aia.items():
    e = EDITION.get(d, {})
    for art in o['articles']:
        c = aiac.get(d, {}).get(art['n'], {'tx': [], 'items': []})
        cited = bool(c['tx'] or c['items'])
        rel = e.get('divisions', [])
        stat = 'partial' if cited else 'missing'
        if e.get('edition_status', '').startswith('superseded'): stat = 'outdated (edition superseded); ' + stat
        aia_rows.append({'source': e.get('title', d), 'edition': d.split('-')[1], 'edition_status': e.get('edition_status', 'not checked'),
                         'article': art['n'], 'title': art['title'].title(), 'divisions': rel,
                         'textbook_sections': c['tx'], 'items': c['items'], 'coverage_status': stat if 'pcm' in rel else 'not yet assessed (' + '/'.join(rel) + ' batch)',
                         'verification_status': 'cited by source-checked claims' if cited else 'no traceable claim',
                         'required_additions': ('Teach the article: relationships, responsibilities, procedures, limits and exceptions' if not cited else 'Section-level assessment pending') if 'pcm' in rel else 'Assess in the division batch',
                         'review_status': 'Claude audit SA-1 (2026-12-15); not independently reviewed'})
    if not o['articles']:
        aia_rows.append({'source': e.get('title', d), 'edition': d.split('-')[1], 'edition_status': e.get('edition_status', 'not checked'), 'article': 'form',
                         'title': 'Single-page form (fields, certifications and signatures)', 'divisions': e.get('divisions', []), 'textbook_sections': [], 'items': [],
                         'coverage_status': 'not yet assessed (' + '/'.join(e.get('divisions', [])) + ' batch)', 'verification_status': 'not assessed', 'required_additions': 'Assess field by field in the CE batch', 'review_status': 'Claude audit SA-1'})

out = {'generated': TODAY, 'program': 'Comprehensive Source-to-Curriculum Audit', 'batch': 'SA-1',
       'status_rules': {'complete': 'Never assigned automatically; needs every subsection assessed, gaps resolved, claims traced and associated items reviewed.',
                        'partial': 'At least one page or section of this part of the source is cited by a source-checked textbook claim or item record.',
                        'missing': 'Relevant to the division by the reading guide or the curriculum, and nothing in the curriculum is traced to it yet. Uncited does not prove untaught: the subsection assessment decides.',
                        'outdated': 'The source edition is superseded, or the passage describes a superseded document, program or code edition.',
                        'not applicable': 'Assigned only after the passage has been read and judged not examinable.',
                        'not yet assessed': 'Outside this batch.'},
       'inventory': inv, 'objective_crosswalk': cw, 'outdated_findings': OUTDATED, 'handbook_articles': rows, 'aia_articles': aia_rows}
json.dump(out, open(REPO + '/curriculum/source-curriculum.json', 'w'), indent=1, ensure_ascii=False)
print('handbook rows', len(rows), 'aia rows', len(aia_rows), 'crosswalk', len(cw))
