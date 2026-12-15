import json,re
from collections import defaultdict
C=json.load(open('cites.json')); arts=json.load(open('/home/claude/work/ahpp-articles.json'))
def art_of(pg):
    for a in arts:
        if a['start']<=pg<=a['end']: return a['art']
def pages(loc):
    loc=re.sub(r'^.*?pp?\. ','',loc or '')
    out=[]
    for a,b in re.findall(r'(\d{1,4})\s*(?:[–-]\s*(\d{1,4}))?',loc):
        a=int(a); b=int(b) if b else a
        if 1<a<1115 and 0<=b-a<40: out+=list(range(a,b+1))
    return out
isAH=lambda s: bool(re.search(r'Handbook|AHPP',s or ''))
cov=defaultdict(lambda:{'pages':set(),'tx':set(),'items':set(),'item_refs':set()})
for s in C['tx']:
    for c in s['claims']:
        if isAH(c['src']) and re.search(r'\bpp?\. ',c['loc'] or ''):
            for pg in pages(c['loc']):
                a=art_of(pg)
                if a: cov[a]['pages'].add(pg); cov[a]['tx'].add(s['id'])
for q in C['it']:
    v=q['v'] or {}
    if isAH(v.get('src','')) and re.search(r'\bpp?\. ',v.get('loc','')):
        for pg in pages(v['loc']):
            a=art_of(pg)
            if a: cov[a]['pages'].add(pg); cov[a]['items'].add(q['id'])
    for sec in re.findall(r'(?:Handbook|AHPP)[^;]*?§\s?(\d{1,2}\.\d{1,2})',q['ref']):
        cov[sec]['item_refs'].add(q['id'])
json.dump({k:{kk:sorted(vv) for kk,vv in v.items()} for k,v in cov.items()},open('ahpp-cov.json','w'))
if __name__=='__main__':
    for a in arts:
        c=cov.get(a['art'])
        if c and (c['pages'] or c['item_refs']):
            print(a['art'],a['title'][:38],'pp',a['start'],'-',a['end'],'cited pages',len(c['pages']),'tx',len(c['tx']),'items',len(c['items']),'refs',len(c['item_refs']))
    print('articles with any citation',sum(1 for a in arts if cov.get(a['art']) and (cov[a['art']]['pages'] or cov[a['art']]['item_refs'])),'of',len(arts))
