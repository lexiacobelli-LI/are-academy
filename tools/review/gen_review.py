import json, sys
from secfind import sec
def gen(div, S, A701, EXPLAIN, FAMILIES, extra_internal_notes, out, src_titles, MAN=None, date='2026-12-11', skip=()):
    items = json.load(open(f'/home/claude/work/{div}-items.json'))
    ids = [i['id'] for i in items if i['id'] not in skip]
    R = {}
    for i in ids:
        if i in A701:
            loc, note = A701[i]
            R[i] = {'s': 'source', 'src': src_titles['A701'], 'loc': '§' + loc, 'note': note}
        elif i in S:
            cls, ph, note = S[i]
            if cls == 'source':
                docs = sorted(set(d for d, _ in ph)); locs = []
                for d, p in ph:
                    s = sec(d, p); assert s, (i, p); locs.append(f'{d} §{s}')
                R[i] = {'s': 'source', 'src': ' + '.join(src_titles[d] for d in docs), 'loc': ', '.join(dict.fromkeys(locs)), 'note': note}
            else:
                R[i] = {'s': 'internal', 'note': note}
        elif MAN and i in MAN:
            title, loc, note = MAN[i]
            R[i] = {'s': 'source', 'src': title, 'loc': loc, 'note': note}
        else:
            R[i] = {'s': 'internal', 'note': extra_internal_notes.get(i, '')}
    for v in R.values():
        v['by'] = 'Claude (AI), item-by-item review'; v['d'] = date
        if v['s'] == 'internal' and v['note'].startswith('Arithmetic recomputed'): v['s'] = 'calc-checked'
        if v['s'] == 'calc-checked': v['note'] = ('Key reviewed; ' + v['note'][0].lower() + v['note'][1:]).strip(); continue
        if v['s'] == 'internal': v['note'] = ('Key, distractors, wording and objective fit reviewed against general professional practice; no primary source on hand for this topic. ' + v['note']).strip()
        if v['s'] == 'source': v['note'] = ('Key checked against the document text. ' + v['note']).strip()
    js = f"""/* ============================================================
   {div.upper()} question review, {date} (release-blocker sprint, P1-1).
   Every {div.upper()} item was read and judged for key validity, calculation, contract and code assumptions,
   clarity, distractors, explanation and objective fit. "source" = key checked against the text of the
   named document (AIA samples supplied by the owner; section found by phrase match). "internal" = reviewed
   by Claude without a primary source on hand. Calculations recomputed are noted in each record.
   Explanations corrected where the review found an error; answer keys unchanged unless listed in ARE.KEYREV.
   ============================================================ */
(function () {{
const E = ARE.E, R = {json.dumps(R, ensure_ascii=False, separators=(',', ':'))};
const X = {json.dumps(EXPLAIN, ensure_ascii=False)};
const all = {{}}; (ARE.Q || []).forEach(q => {{ all[q.id] = q; }}); (ARE.CASES || []).forEach(c => c.questions.forEach(q => {{ if (!all[q.id]) all[q.id] = q; }}));
Object.entries(R).forEach(([id, v]) => {{ const q = all[id]; if (!q) return; q.verify = v; q.hist = (q.hist || []).concat([{{ d: v.d, n: v.s === "source" ? "Checked against " + v.src + " " + v.loc : "Internal technical review" }}]); }});
Object.entries(X).forEach(([id, h]) => {{ const q = all[id]; if (q) {{ q.explain = h; q.hist = (q.hist || []).concat([{{ d: "{date}", n: "Explanation corrected in review" }}]); }} }});
ARE.QSIB = (ARE.QSIB || []).concat({json.dumps(FAMILIES)});
}})();
"""
    open(out, 'w').write(js)
    from collections import Counter
    print(div, len(R), Counter(v['s'] for v in R.values()), 'explain fixes', len(EXPLAIN), 'families', len(FAMILIES))
