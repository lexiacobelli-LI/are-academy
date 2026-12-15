import json,re
from collections import defaultdict
C=json.load(open('cites.json')); O=json.load(open('aia-outline.json'))
DOCS=list(O.keys())
def doc_keys(s):
    out=[]
    for d in DOCS:
        base=d.split('-')[0]
        if re.search(r'\b'+base+r'\b',s or ''): out.append(d)
    return out
cov=defaultdict(lambda: defaultdict(lambda:{'tx':set(),'items':set()}))
def add(docs,text,kind,id_):
    for d in docs:
        for sec in re.findall(r'§\s?(\d+(?:\.\d+){0,3})',text or ''):
            art=sec.split('.')[0]; cov[d][art][kind].add(id_)
for s in C['tx']:
    for c in s['claims']:
        ds=doc_keys(c['src'])
        if ds: add(ds,c['loc'],'tx',s['id'])
for q in C['it']:
    v=q['v'] or {}
    ds=doc_keys(v.get('src','')+' '+v.get('loc',''))
    if ds: add(ds,v.get('loc',''),'items',q['id'])
    for m in re.finditer(r'\b([ABCG]\d{3})(?:[–-]\d{4})?[^;]*?((?:§\s?\d+(?:\.\d+){0,3}[,; ]*)+)',q['ref']):
        d=[x for x in DOCS if x.startswith(m.group(1))]
        if d: add(d,m.group(2),'items',q['id'])
res={}
for d in DOCS:
    arts=O[d]['articles']; c=cov.get(d,{})
    res[d]={a['n']:{'tx':sorted(c.get(a['n'],{}).get('tx',[])),'items':sorted(c.get(a['n'],{}).get('items',[]))} for a in arts}
    cited=sum(1 for a in arts if res[d][a['n']]['tx'] or res[d][a['n']]['items'])
    print(d,'articles',len(arts),'cited',cited,'| uncited:',[a['n'] for a in arts if not (res[d][a['n']]['tx'] or res[d][a['n']]['items'])])
json.dump(res,open('aia-cov.json','w'),indent=0)
