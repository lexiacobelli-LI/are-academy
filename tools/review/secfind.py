import re
DOCS = {'A201': open('/home/claude/sources/a201.txt').read().replace('\n', ' '), 'B101': open('/home/claude/sources/b101.txt').read().replace('\n', ' ')}
# skip the index at the front of A201 (it repeats headings); body starts at ARTICLE 1
start = DOCS['A201'].find('ARTICLE 1 GENERAL PROVISIONS', 5000); DOCS['A201'] = DOCS['A201'][start:] if start > 0 else DOCS['A201']
import os
for _k, _f in (('A133', 'a133.txt'), ('A101', 'a101.txt'), ('C401', 'c401.txt')):
    if os.path.exists('/home/claude/sources/' + _f): DOCS[_k] = open('/home/claude/sources/' + _f).read().replace('\n', ' ')
def sec(doc, phrase):
    t = DOCS[doc]; i = t.find(phrase)
    if i < 0: return None
    ms = list(re.finditer(r'§ (\d+(?:\.\d+)*)', t[:i + 1]))
    return ms[-1].group(1) if ms else None
