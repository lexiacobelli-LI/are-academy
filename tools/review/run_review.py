"""Generate source/src/review-<div>.js from tools/review/<div>_spec.py.
Usage: python3 run_review.py <div> <out.js> [date]
Needs /home/claude/work/<div>-items.json (dump of the built app's items) and the AIA texts in /home/claude/sources/."""
import importlib, sys
from gen_review import gen
div, out = sys.argv[1], sys.argv[2]; date = sys.argv[3] if len(sys.argv) > 3 else '2026-12-11'
m = importlib.import_module(div + '_spec')
titles = {'A201': 'AIA A201–2017', 'B101': 'AIA B101–2017', 'A701': 'AIA A701–2018', 'A133': 'AIA A133–2019', 'A101': 'AIA A101–2017', 'C401': 'AIA C401–2017'}
titles.update(getattr(m, 'TITLES', {}))
gen(getattr(m, 'DIV', div), m.S, getattr(m, 'A701', {}), getattr(m, 'EXPLAIN', {}), getattr(m, 'FAMILIES', []), getattr(m, 'NOTES', {}), out, titles, MAN=getattr(m, 'MAN', None), date=date, skip=getattr(m, 'SKIP', ()))
