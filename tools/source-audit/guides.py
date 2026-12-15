"""Transcribe the six AHPP/ARE 5.0 reading guides (2017) into rows: guide objective text, chapter, page, content."""
import re, json
out = []
for div in ('pcm', 'pjm', 'pa', 'ppd', 'pdd', 'ce'):
    lines = open(f'/home/claude/sources/drive/ahpp-guide-{div}.txt', encoding='utf-8').read().split('\n')
    cols = None; blocks = []; cur = None; blank = 0
    for ln in lines:
        if re.match(r'\s*OBJECTIVE\s+CHAPTER\s+PAGE\s+CONTENT', ln):
            cols = (ln.index('CHAPTER'), ln.index('PAGE'), ln.index('CONTENT')); continue
        if cols is None or 'Navigating the Architect' in ln or 'Pay special attention' in ln or re.match(r'\s*ARE 5.0\s+AHPP', ln): continue
        if not ln.strip(): blank += 1; continue
        c0, c1, c2, c3 = ln[:cols[0]].strip(), ln[cols[0]:cols[1]].strip(), ln[cols[1]:cols[2]].strip(), ln[cols[2]:].strip()
        if c0 and (cur is None or blank >= 1 and cur['rows'] or blank >= 2):
            cur = {'obj': c0, 'rows': []}; blocks.append(cur)
        elif c0: cur['obj'] += ' ' + c0
        blank = 0
        if cur is None: continue
        if c1 or c2 or c3:
            if c1 == 'N/A' or c3 == 'N/A' or 'N/A' in (c1 + c2 + c3): cur['rows'].append({'na': True}); continue
            m = re.match(r'(\d{1,2}):\s*(.*)', c1)
            if m: cur['rows'].append({'ch': int(m.group(1)), 'chapter': m.group(2), 'page': c2, 'content': c3})
            elif c2 and re.match(r'^\d{3,4}$', c2) and cur['rows']:
                cur['rows'].append({'ch': cur['rows'][-1].get('ch'), 'chapter': cur['rows'][-1].get('chapter'), 'page': c2, 'content': c3})
            elif cur['rows'] and (c3 or c1):
                r = cur['rows'][-1]; r['content'] = (r.get('content', '') + ' ' + (c1 + ' ' + c3).strip()).strip()
    for b in blocks:
        b['obj'] = re.sub(r'- ', '', re.sub(r'\s+', ' ', b['obj']))
        out.append({'div': div, 'guide_objective': b['obj'], 'rows': b['rows']})
json.dump(out, open('/home/claude/work/sa/guide-rows.json', 'w'), indent=1, ensure_ascii=False)
for o in out: print(o['div'], '|', o['guide_objective'][:70], '|', len(o['rows']), ['N/A' if r.get('na') else f"{r['ch']}:{r['page']}" for r in o['rows']])
