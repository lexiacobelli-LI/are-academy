"""Builds REFERENCE-REGISTRY.json and CLAIM-VERIFICATION.json from the item review records
(source/src/review-*.js) and the curated source list below. Access status is 'inspected' only for
documents whose text was actually read; 'listed' means present in the owner's folder but not opened.
Usage: python3 tools/reference_registry.py [items-json-dir]"""
import json, re, sys, glob, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ITEMS = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/work'
DRIVE = 'Owner’s Google Drive “ARE Prep” folder (private; not distributed)'
S = [
 # id, title, issuer, edition, date, location, divisions, access, match-string in review records
 ('SRC-AIA-A201-2017','A201 General Conditions of the Contract for Construction','American Institute of Architects','2017','2017',DRIVE,['ce','pjm','pdd'],'inspected','AIA A201–2017'),
 ('SRC-AIA-B101-2017','B101 Standard Form of Agreement Between Owner and Architect','American Institute of Architects','2017','2017',DRIVE,['pjm','pcm','ce','pdd'],'inspected','AIA B101–2017'),
 ('SRC-AIA-A701-2018','A701 Instructions to Bidders','American Institute of Architects','2018','2018',DRIVE,['ce','pdd'],'inspected','AIA A701–2018'),
 ('SRC-AIA-A101-2017','A101 Owner–Contractor Agreement, Stipulated Sum','American Institute of Architects','2017','2017',DRIVE,['ce','pjm'],'inspected','AIA A101–2017'),
 ('SRC-AIA-C401-2017','C401 Architect–Consultant Agreement','American Institute of Architects','2017','2017',DRIVE,['pjm','pcm'],'inspected','AIA C401–2017'),
 ('SRC-AIA-A133-2019','A133 Owner–CM as Constructor (Cost plus Fee with GMP)','American Institute of Architects','2019','2019',DRIVE,['pjm','pcm'],'inspected (text extracted)','A133'),
 ('SRC-AIA-A141-2014','A141 Owner–Design-Builder Agreement (superseded by A141–2024; see SOURCE-CURRICULUM-MATRIX.md OD-01)','American Institute of Architects','2014','2014',DRIVE,['pjm','pcm'],'inspected (text extracted)','A141'),
 ('SRC-AIA-G701-2017','G701 Change Order','American Institute of Architects','2017','2017',DRIVE,['ce'],'inspected','G701'),
 ('SRC-AIA-G702-1992','G702 Application and Certificate for Payment','American Institute of Architects','1992','1992',DRIVE,['ce'],'inspected','G702'),
 ('SRC-AIA-G704-2017','G704 Certificate of Substantial Completion','American Institute of Architects','2017','2017',DRIVE,['ce'],'inspected','G704'),
 ('SRC-AIA-G703-1992','G703 Continuation Sheet','American Institute of Architects','1992','1992',DRIVE,['ce'],'inspected (text extracted 2026-12-15, source audit SA-1)','G703'),
 ('SRC-AIA-G709-2018','G709 Proposal Request','American Institute of Architects','2018','2018',DRIVE,['ce'],'inspected (text extracted 2026-12-15, source audit SA-1)','G709'),
 ('SRC-AIA-A195-2008','A195 Owner–Contractor Agreement for Integrated Project Delivery','American Institute of Architects','2008','2008',DRIVE,['pjm','pcm'],'inspected (text extracted 2026-12-15, source audit SA-1)','A195'),
 ('SRC-AIA-A295-2008','A295 General Conditions for Integrated Project Delivery','American Institute of Architects','2008','2008',DRIVE,['pjm','pcm'],'inspected (text extracted 2026-12-15, source audit SA-1)','A295'),
 ('SRC-AIA-B195-2008','B195 Owner–Architect Agreement for Integrated Project Delivery (file named untitled.pdf)','American Institute of Architects','2008','2008',DRIVE,['pjm','pcm'],'inspected (text extracted 2026-12-15, source audit SA-1) (file named untitled.pdf)',None),
 ('SRC-AIA-B143-2014','B143 Design-Builder–Architect Agreement (superseded by B141–2024; OD-02)','American Institute of Architects','2014','2014',DRIVE,['pjm','pcm'],'inspected (text extracted 2026-12-15, source audit SA-1)','B143'),
 ('SRC-AHPP-15','The Architect’s Handbook of Professional Practice','American Institute of Architects (ed. R. L. Hayes); Wiley','15th','2014',DRIVE,['pcm','pjm','ce','pa','ppd','pdd'],'inspected (full text, 1,187 PDF pages)','Architect’s Handbook'),
 ('SRC-NCARB-AHPP-MAPS','Navigating the ARE 5.0 with the Architect’s Handbook, 15th ed. (six division guides)','NCARB','2017','2017',DRIVE,['pcm','pjm','pa','ppd','pdd','ce'],'inspected (all six transcribed 2026-12-15; curriculum/source-curriculum.json)',None),
 ('SRC-ADA-2010','2010 ADA Standards for Accessible Design','U.S. Department of Justice','2010','2010-09-15','https://www.ada.gov/law-and-regs/design-standards/2010-stds/',['pdd','ppd','pa'],'inspected (retrieved 2026-12-11)','2010 ADA Standards'),
 ('SRC-NCARB-GUIDELINES-2026','ARE 5.0 Guidelines','NCARB','October 2026','2026-10','https://www.ncarb.org/sites/default/files/ARE-5-Guidelines.pdf',['all'],'inspected (retrieved 2026-12-10/11)',None),
 ('SRC-NCARB-PRACTICE-EXAMS','ARE 5.0 Practice Exams (six divisions)','NCARB','current','—',DRIVE,['all'],'listed; protected content, never an item source',None),
 ('SRC-NCARB-RULES-2023','Model Rules of Conduct','NCARB','July 2023','2023-07','https://www.ncarb.org/sites/default/files/Rules_of_Conduct.pdf',['pcm'],'inspected (read online 2026-12-14 and 2026-12-15)','NCARB Model Rules'),
 ('SRC-EEOC-COVERAGE','EEOC coverage pages (employer size thresholds)','U.S. Equal Employment Opportunity Commission','web','read 2026-12-15','https://www.eeoc.gov',['pcm'],'inspected (read online 2026-12-15)','EEOC'),
 ('SRC-ICC-IBC-2021','International Building Code','ICC','2021','2020',None,['pdd','ppd','pa','ce'],'not on hand (see SOURCE-REQUIREMENTS.md)','IBC'),
 ('SRC-ICC-IPC-2021','International Plumbing Code','ICC','2021','2020',None,['pdd','ppd'],'not on hand','IPC'),
 ('SRC-NFPA-13','NFPA 13 Installation of Sprinkler Systems','NFPA','2022','2021',None,['pdd','ppd'],'not on hand','NFPA 13'),
 ('SRC-NFPA-70','NFPA 70 National Electrical Code','NFPA','2023','2022',None,['pdd'],'not on hand','NEC'),
]
recs = {}
for f in sorted(glob.glob(os.path.join(ROOT, 'source/src/review-*.js'))):
    m = re.search(r'const E = ARE\.E, R = (\{.*?\});\nconst X = (\{.*?\});', open(f).read(), re.S)
    if not m: continue
    R, X = json.loads(m.group(1)), json.loads(m.group(2))
    for k, v in R.items(): v['corrected'] = k in X; v['corrected_text'] = X.get(k); recs[k] = v
# hand-written review modules (e.g. review-ppd.js) set q.verify directly; read their item list from the built registry
reg_items = json.load(open(os.path.join(ROOT, 'QUESTION-REGISTRY.json')))['items']
for it in reg_items:
    if it['id'] not in recs and it['verification'] in ('internal', 'calc-checked', 'source') and it['id'].startswith('q-ppd-x'):
        recs[it['id']] = {'s': it['verification'], 'd': '2026-12-11', 'src': None, 'loc': None, 'note': 'See source/src/review-ppd.js', 'corrected': False, 'corrected_text': None}
items = {}
for f in glob.glob(os.path.join(ITEMS, '*-items.json')):
    for i in json.load(open(f)): items[i['id']] = i
# case-package modules (lx-case-*.js) record verification with SRC/CALC/INT/REV helpers; read them from the source text
STR = r'"((?:[^"\\]|\\.)*)"'
for f in sorted(glob.glob(os.path.join(ROOT, 'source/src/lx-case-*.js')) + glob.glob(os.path.join(ROOT, 'source/src/lx-contract-lib.js')) + glob.glob(os.path.join(ROOT, 'source/src/lx-*-q[0-9]*.js'))):
    t = open(f).read()
    if 'verify:' not in t: continue
    rev_note = re.search(r'const REV = \{[^}]*note: ' + STR, t)
    blocks = re.split(r'(?=\{ id: "(?:cs-[a-z]+-\d+|q-[a-z]+-[a-z]\d+)")', t)
    for b in blocks:
        m = re.match(r'\{ id: "(cs-[a-z]+-\d+|q-[a-z]+-[a-z]\d+)"', b)
        if not m or 'verify:' not in b: continue
        k = m.group(1)
        q = re.search(r'\bq: ' + STR, b); qt = q.group(1) if q else None
        opts = re.search(r'opts: \[(.*?)\],\s*\n?\s*ans: (\[[\d, ]+\]|\d+)', b, re.S)
        key = None
        if opts:
            o = re.findall(STR, opts.group(1)); a = json.loads(opts.group(2))
            key = ' | '.join(o[i] for i in a) if isinstance(a, list) else o[a]
        else:
            h = re.search(r'ans: "([^"]+)"', b); key = 'hotspot: ' + h.group(1) if h else None
        obj = re.search(r'obj: "([^"]+)"', b)
        v = re.search(r'verify: (SRCD|SRC|CALC|INT|REV)\b(?:\(' + STR + r'(?:, ' + STR + r')?(?:, ' + STR + r')?\))?', b)
        if not v: continue
        kind, a1, a2, a3 = v.group(1), v.group(2), v.group(3), v.group(4)
        if kind == 'SRCD': rec = {'s': 'source', 'src': a1, 'loc': a2, 'note': 'Key checked against the document text. ' + (a3 or '')}
        elif kind == 'SRC': rec = {'s': 'source', 'src': 'AIA A201–2017', 'loc': 'A201 ' + a1, 'note': 'Key checked against the document text. ' + (a2 or '')}
        elif kind == 'CALC': rec = {'s': 'calc-checked', 'src': None, 'loc': None, 'note': 'Arithmetic recomputed from the case exhibits: ' + (a1 or '')}
        elif kind == 'INT': rec = {'s': 'internal', 'src': None, 'loc': None, 'note': a1}
        else: rec = {'s': 'internal', 'src': None, 'loc': None, 'note': rev_note.group(1) if rev_note else None}
        rec.update({'d': '2026-12-11', 'corrected': False, 'corrected_text': None})
        recs[k] = rec; items.setdefault(k, {'obj': obj.group(1) if obj else None, 'q': qt, 'o': [], 'a': key})
# primary-source upgrades (review-src*.js) load last in the app, so they also win here
for f in sorted(glob.glob(os.path.join(ROOT, 'source/src/review-src*.js'))):
    t = open(f).read(); m = re.search(r'R = (\{.*?\});\n', t, re.S)
    if m:
        for k, v in json.loads(m.group(1)).items(): v.setdefault('corrected', False); v.setdefault('corrected_text', None); recs[k] = v
# PcM-7a source checks (qa-pcm7.js) load after the review modules, so they win here too
f7 = os.path.join(ROOT, 'source/src/qa-pcm7.js')
if os.path.exists(f7):
    m = re.search(r'const SRC = (\{.*?\n\});\n', open(f7).read(), re.S)
    if m:
        for k, v in json.loads(m.group(1)).items():
            recs[k] = {'s': 'source', 'src': v['src'], 'loc': v['loc'], 'note': v['note'], 'd': '2026-12-15', 'corrected': False, 'corrected_text': None}
def key_text(i):
    if not i: return None
    a = i.get('a'); o = i.get('o') or []
    if isinstance(a, list): return ' | '.join(o[k] for k in a if k < len(o))
    if isinstance(a, int) and a < len(o): return o[a]
    if isinstance(a, str): return a
    return str(a)
reg = []
for sid, title, issuer, ed, date, loc, divs, access, match in S:
    assoc = sorted(k for k, v in recs.items() if match and v['s'] == 'source' and (match in (v.get('src') or '') or match in (v.get('note') or '')))
    reg.append({'id': sid, 'title': title, 'issuer': issuer, 'edition': ed, 'date': date, 'location': loc, 'divisions': divs, 'access': access,
                'verification_use': f'{len(assoc)} items source-checked' if assoc else 'none yet', 'items': assoc,
                'objectives': sorted({items[k]['obj'] for k in assoc if k in items})})
claims = []
for k, v in sorted(recs.items()):
    i = items.get(k)
    claims.append({'item': k, 'objective': i['obj'] if i else None, 'claim': (i['q'] if i else None), 'keyed_answer': key_text(i),
                   'class': v['s'], 'source': v.get('src'), 'section': v.get('loc'), 'method': {'source': 'Key compared with the document text; section located by phrase match or reading', 'calc-checked': 'Arithmetic and method recomputed', 'internal': 'Item read and judged without a primary source'}.get(v['s'], v['s']),
                   'correction': 'Explanation corrected' if v['corrected'] else None, 'corrected_text': v['corrected_text'], 'limitations': v.get('note'), 'reviewed': v['d']})
json.dump({'generated': 'by tools/reference_registry.py', 'note': 'Bibliographic metadata only. Licensed texts stay in the owner’s private folder.', 'sources': reg}, open(os.path.join(ROOT, 'REFERENCE-REGISTRY.json'), 'w'), indent=1, ensure_ascii=False)
json.dump({'generated': 'by tools/reference_registry.py from source/src/review-*.js, qa-pcm7.js and the case packages lx-case-*.js', 'claims': claims}, open(os.path.join(ROOT, 'CLAIM-VERIFICATION.json'), 'w'), indent=1, ensure_ascii=False)
from collections import Counter
print('sources', len(reg), 'claims', len(claims), Counter(c['class'] for c in claims))
for r in reg: print(f"{r['id']:28} {r['access'][:30]:30} {r['verification_use']}")
