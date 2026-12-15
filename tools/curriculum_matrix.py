"""Writes CURRICULUM-MATRIX.md and curriculum/matrix.csv from curriculum/matrix.json.
Usage: python3 tools/curriculum_matrix.py   (after tools/curriculum_matrix.cjs has refreshed matrix.json)
The targets below are the provisional planning targets in CURRICULUM-ACCEPTANCE.md. Meeting them is necessary,
not sufficient: an objective is only complete after the reviews listed there."""
import csv, json, os
ROOT = os.path.join(os.path.dirname(__file__), '..')
d = json.load(open(os.path.join(ROOT, 'curriculum', 'matrix.json')))
EXAM_ITEMS = {'PcM': 65, 'PjM': 75, 'PA': 75, 'PPD': 100, 'PDD': 100, 'CE': 75}
BANK_PLAN = 3500  # midpoint of the brief's 3,000–4,000 long-term planning range; not a completion criterion

def mid(r):
    a, b = r['weight'].rstrip('%').split('–'); return (float(a) + float(b)) / 2
def targets(r):
    w = mid(r)
    return {'words': round(1500 + 300 * w, -2), 'items': max(10, round(BANK_PLAN * EXAM_ITEMS[r['div']] / sum(EXAM_ITEMS.values()) * w / 100)),
            'hi': 0.40 if r['ncarbLevel'] == 'A/E' else 0.20}
def pct(a, b): return 0 if not b else round(100 * a / b)

# Source-to-curriculum audit: reading-guide passages with nothing traced to them (audited divisions only)
try:
    SM = json.load(open(os.path.join(ROOT, 'curriculum', 'source-curriculum.json')))
    SMISS = {}
    for a in SM['handbook_articles']:
        for x in a.get('pcm_guide_passages', []):
            if x['status'] == 'missing': SMISS[x['objective']] = SMISS.get(x['objective'], 0) + 1
except FileNotFoundError:
    SM, SMISS = None, {}
rows = []
for r in d['rows']:
    t = targets(r); n = r['items']; lv = r['levels']; hi = r['hiLevel']
    nonint = sum(v for k, v in r['verify'].items() if k in ('source', 'issuer-pub', 'calc-checked'))
    gaps = []
    if r['lessonWordsApportioned'] + r.get('textbookNewWords', 0) < t['words']: gaps.append('W')
    if not r['primaryLessons']: gaps.append('L')
    if n < t['items']: gaps.append('Q')
    if pct(hi, n) < 100 * t['hi']: gaps.append('H')
    if pct(nonint, n) < 80: gaps.append('V')
    if r['fieldsComplete'] < n: gaps.append('F')
    if r['diagramsRegistered'] == 0: gaps.append('G')
    if r['workedExamples'] == 0: gaps.append('X')
    if r['caseItems'] == 0: gaps.append('C')
    if SMISS.get(r['key']): gaps.append('S')
    rows.append(dict(r, t=t, nonint=nonint, gaps=gaps))

# CSV: one row per objective, every measured field
with open(os.path.join(ROOT, 'curriculum', 'matrix.csv'), 'w', newline='') as f:
    w = csv.writer(f)
    w.writerow(['division', 'objective', 'title', 'section', 'ncarb_level', 'ncarb_weight', 'lessons', 'primary_lessons', 'instruction_words_apportioned', 'words_target',
                'deep_sections', 'worked_examples', 'scenarios', 'formulas', 'misconceptions_in_lessons', 'interactive', 'glossary_terms', 'concepts', 'concepts_assessed',
                'diagrams_registered', 'diagrams_in_lessons', 'handbook_refs', 'items', 'items_target', 'standalone', 'case_items', 'recall', 'apply', 'analyze', 'judge',
                'higher_order_pct', 'higher_order_target_pct', 'drawing_items', 'calc_items', 'verify_source', 'verify_issuer', 'verify_calc', 'verify_internal', 'non_internal_pct',
                'reviewed_by_chatgpt', 'items_all_fields', 'missing_distractor_rationales', 'missing_concepts', 'short_rationale', 'missing_ref', 'missing_history', 'gaps'])
    for r in rows:
        v = r['verify']; fg = r['fieldGaps']
        w.writerow([r['div'], r['key'], r['title'], r['secName'], r['ncarbLevel'], r['weight'], ' '.join(r['lessons']), ' '.join(r['primaryLessons']), r['lessonWordsApportioned'], int(r['t']['words']),
                    r['deepSections'], r['workedExamples'], r['scenarios'], r['formulas'], r['misconceptionsInLessons'], r['interactive'], r['glossaryTerms'], r['concepts'], r['conceptsAssessed'],
                    r['diagramsRegistered'], r['diagramsInLessons'], r['handbookRefs'], r['items'], r['t']['items'], r['standalone'], r['caseItems'], r['levels']['recall'], r['levels']['apply'], r['levels']['analyze'], r['levels']['judge'],
                    pct(r['hiLevel'], r['items']), int(100 * r['t']['hi']), r['drawingItems'], r['calcItems'], v.get('source', 0), v.get('issuer-pub', 0), v.get('calc-checked', 0), v.get('internal', 0), pct(r['nonint'], r['items']),
                    r['reviewedBy'].get('chatgpt', 0), r['fieldsComplete'], fg['distractors'], fg['concepts'], fg['rationale'], fg['ref'], fg['history'], ''.join(r['gaps'])])

T = d['total']; L = []
add = L.append
add('# Curriculum gap matrix')
add('')
add(f"Measured {d['generated']} by `tools/curriculum_matrix.cjs` from the built app, then written by `tools/curriculum_matrix.py`. Maintained by Claude.")
add('The full data, one row per objective with every measured field, is in `curriculum/matrix.csv`; the raw measurements are in `curriculum/matrix.json`.')
add('')
add('**What this is.** A measured baseline of what each NCARB objective has today, compared with the provisional targets in CURRICULUM-ACCEPTANCE.md.')
add('**What it is not.** A judgment that anything is taught well. Counts of words, questions and diagrams are necessary signals, not evidence of quality.')
add('Under the program brief, no objective is complete until the reviews in CURRICULUM-ACCEPTANCE.md are done: professional review, independent question review and real learners. **Today no objective in any division meets the completion criteria.**')
add('')
add('## 1. Baseline')
add('')
add('| Measure | Today |')
add('|---|---|')
add(f"| NCARB objectives | {T['objectives']} |")
add(f"| Lessons | {T['lessons']} (PcM 6, PjM 6, PA 6, PPD 7, PDD 7, CE 6) |")
add(f"| Instruction | {T['lessonWords']:,} words in lessons + {T['deepWords']:,} in deeper sections = {T['lessonWords'] + T['deepWords']:,} words |")
add(f"| Registered technical diagrams | {T['diagramsRegistered']} (plus diagrams drawn inside lessons, counted per objective below) |")
add(f"| Concepts / glossary terms | {T['concepts']} / {T['glossary']} |")
add(f"| Original assessment items | {T['items']:,} ({T['standalone']:,} stand-alone + {T['caseItems']} case-study items in {T['cases']} cases) |")
add(f"| Project simulations | {T['sims']} |")
v = T['verify']
add(f"| Item verification class | source {v.get('source',0)}, issuer publication {v.get('issuer-pub',0)}, calculation recomputed {v.get('calc-checked',0)}, internal review only {v.get('internal',0)} |")
add(f"| Items reviewed independently by ChatGPT | {T['reviewedByChatGPT']} (PPD only; PA report not yet received) |")
fg = T['itemFields']['gaps']
add(f"| Items with every field the brief requires (§4) | {T['itemFields']['complete']} of {T['items']:,} ({pct(T['itemFields']['complete'], T['items'])}%) |")
add(f"| …missing an explanation (40+ characters) for each wrong option | {fg['distractors']} |")
add(f"| …missing concept mapping | {fg['concepts']} |")
add(f"| …rationale under 40 characters | {fg['rationale']} |")
add(f"| …no source reference / no revision history | {fg['ref']} / {fg['history']} |")
add('')
add('Field rule since PcM-7a (2026-12-15): each incorrect option needs its own explanation of at least 40 characters (the keyed option is explained by the rationale); concept mapping counts explicit maps as well as rule-based ones. The stricter wrong-option rule raised the bank-wide gap count; the other divisions\' items have not yet been brought up to it.')
add('')
add('Per division:')
add('')
add('| Division | Objectives | Lessons | Instruction words | Words target (sum) | Items | Items target (sum) | Non-internal verification | Items with all fields |')
add('|---|---|---|---|---|---|---|---|---|')
for dt in d['divTotals']:
    R = [r for r in rows if r['div'] == dt['div']]
    n = sum(r['items'] for r in R); ni = sum(r['nonint'] for r in R); fc = sum(r['fieldsComplete'] for r in R)
    add(f"| {dt['div']} | {dt['objectives']} | {dt['lessons']} | {dt['lessonWords'] + dt['deepWords']:,} | {int(sum(r['t']['words'] for r in R)):,} | {n} | {sum(r['t']['items'] for r in R)} | {pct(ni, n)}% | {pct(fc, n)}% |")
add('')
add('Item counts per objective include case items and any item whose secondary objective is the objective, so division sums can exceed the bank figure.')
add('Instruction words are apportioned: a lesson mapped to three objectives gives a third of its words to each. New textbook sections (PcM so far) count in full toward their own objective.')
add('')
add('## 2. Objective matrix')
add('')
add('Gap codes, each measured against CURRICULUM-ACCEPTANCE.md:')
add('- **W**: instruction words below target.')
add('- **L**: no lesson has this as its primary objective.')
add('- **Q**: fewer items than the planning target.')
add('- **H**: share of analysis and judgment items below the target for the objective\'s NCARB level.')
add('- **V**: under 80% of items checked against a source, an issuer publication or a recomputation.')
add('- **F**: some items missing a required field.')
add('- **G**: no registered technical diagram.')
add('- **X**: no worked example.')
add('- **C**: no case-study items.')
add('- **S**: a Handbook reading-guide passage with nothing in the curriculum traced to it (SOURCE-CURRICULUM-MATRIX.md; PcM audited so far).')
add('')
for dv in ['PcM', 'PjM', 'PA', 'PPD', 'PDD', 'CE']:
    add(f'### {dv}')
    add('')
    add('| Objective | NCARB level · weight | Words / target | Primary lesson | Diagrams (reg. / in lessons) | Items / target | Analysis + judgment | Drawing · calc · case items | Non-internal verif. | All fields | Gaps |')
    add('|---|---|---|---|---|---|---|---|---|---|---|')
    for r in [r for r in rows if r['div'] == dv]:
        add(f"| **{r['key'].upper().replace('-', ' ')}** {r['title']} | {r['ncarbLevel']} · {r['weight']} | {r['lessonWordsApportioned'] + r.get('textbookNewWords', 0):,} / {int(r['t']['words']):,} | {', '.join(r['primaryLessons']) or '—'} | {r['diagramsRegistered']} / {r['diagramsInLessons']} | {r['items']} / {r['t']['items']} | {pct(r['hiLevel'], r['items'])}% (target {int(100 * r['t']['hi'])}%) | {r['drawingItems']} · {r['calcItems']} · {r['caseItems']} | {pct(r['nonint'], r['items'])}% | {r['fieldsComplete']}/{r['items']} | {''.join(r['gaps'])} |")
    add('')
add('## 3. PcM topic matrix (model division)')
add('')
add('Required topics for each PcM objective, drafted from the NCARB objective statement and the Handbook sections the app\'s NCARB crosswalk maps to it.')
add('Each topic is graded on how well the PcM lessons teach it, from Claude\'s reading of every PcM lesson in full on ' + d['generated'] + ':')
add('- **T**: taught well enough to answer an unfamiliar question.')
add('- **P**: partly taught.')
add('- **A**: absent.')
add('')
add('"Items" is a keyword screen of the question bank: it finds questions that mention the topic, not proof that they test it.')
add('The "Dimensions" column uses these codes: F foundational, X advanced technical, T terminology, P principles, C codes and regulations, R professional responsibility, K calculations, D drawing interpretation, I system integration, J decision-making, M misconceptions, E exam application.')
add('This list needs review by a licensed architect before it is used to declare coverage.')
add('')
tp = d['topics']
from collections import Counter
c = Counter(x['taught'] for x in tp)
add(f"**{len(tp)} topics: {c['T']} taught, {c['P']} partly taught, {c['A']} absent.** {sum(1 for x in tp if x['itemsInObjective'] == 0)} topics have no item in their objective that even mentions them.")
add('')
for obj in sorted(set(x['obj'] for x in tp), key=lambda k: [int(p) for p in k.split('-')[1].split('.')]):
    r = next(r for r in rows if r['key'] == obj)
    add(f"**{obj.upper().replace('-', ' ')} {r['title']}** ({r['ncarbLevel']}, {r['weight']})")
    add('')
    add('| Topic | Dimensions | Taught | Items mentioning it (objective / division) | Source needed | On hand |')
    add('|---|---|---|---|---|---|')
    for x in [x for x in tp if x['obj'] == obj]:
        add(f"| {x['topic']} | {x['dims']} | {x['taught']} | {x['itemsInObjective']} / {x['itemsInDivision']} | {x['src']} | {x['have']} |")
    add('')
add('## 4. Questions that test material the lessons do not teach')
add('')
add('The brief requires that lessons provide the knowledge the assessments need. The first PcM audit, done by reading the items the keyword screen linked to absent topics, found nine. **All nine were resolved on 2026-12-14 (PcM-2)** by writing the missing instruction, not by removing the items:')
add('')
add('| Items | What they test | Now taught in |')
add('|---|---|---|')
add('| q-pcm-27, q-pcm-28, q-pcm-x24, q-pcm-y20, q-pcm-w22, q-pcm-v29 | Firm standards, QA/QC, BIM execution plans, lessons learned, quality management plans | PcM textbook 4.2, *Firm standards and quality management* (14 statements checked against AHPP §5.11, §10.4, §12.1–12.4) |')
add('| q-pcm-y06, q-pcm-w21 | How a court decides the standard of care; expert witnesses | PcM textbook 1.4, *When a claim is made: how the standard of care is applied* (15 statements checked against AHPP §5.1) |')
add('| q-pcm-17 | Developing staff before key people leave | PcM textbook 1.1, *Developing people: training, mentoring, appraisal and succession* (13 statements checked against AHPP §8.4) |')
add('')
add('A missed answer on any of these items now links straight to its section. `tests/browser-textbook.cjs` checks that each section teaches what its items test.')
add('')
add('**Still to do.** The other five divisions have not been screened this way yet (CURRICULUM-ROADMAP.md, X3). Three of the nine PcM items also have implausible wrong options, such as "Only staff photos" in q-pcm-v29 and "Individual preferences" in q-pcm-w22. They are listed for revision in PcM-7.')
add('')
add('## 5. What this matrix cannot tell you')
add('')
add('- **Quality.** Word counts don\'t measure clarity or accuracy. A long lesson can be wrong, and a short one can be enough for a 1–5% objective.')
add('- **Required topics outside PcM.** The other five divisions have measured signals only. Their topic matrices are written as each division is developed (see CURRICULUM-ROADMAP.md).')
add('- **Item levels.** Cognitive levels come from the app\'s classifier and from case-item tags. They are a heuristic, not an independent rating.')
add('- **"Internal" verification.** It means Claude read and judged the item. It is not a second, independent review.')
add('- **Weights.** NCARB publishes weight ranges, not exact values. This matrix uses the midpoints.')
add('')
open(os.path.join(ROOT, 'CURRICULUM-MATRIX.md'), 'w').write('\n'.join(L) + '\n')
print('objectives', len(rows), 'topics', len(tp), 'gap codes', Counter(g for r in rows for g in r['gaps']))
