import re
DOCS = {'A201': open('/home/claude/sources/a201.txt').read().replace('\n', ' '), 'B101': open('/home/claude/sources/b101.txt').read().replace('\n', ' ')}
# skip the index at the front of A201 (it repeats headings); body starts at ARTICLE 1
start = DOCS['A201'].find('ARTICLE 1 GENERAL PROVISIONS', 5000); DOCS['A201'] = DOCS['A201'][start:] if start > 0 else DOCS['A201']
def sec(doc, phrase):
    t = DOCS[doc]; i = t.find(phrase)
    if i < 0: return None
    ms = list(re.finditer(r'§ (\d+(?:\.\d+)*)', t[:i + 1]))
    return ms[-1].group(1) if ms else None
