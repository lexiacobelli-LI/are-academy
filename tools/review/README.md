# Item review records

`*_spec.py` lists, for each reviewed item, its class and the document phrase that supports the key. `gen_review.py` turns a spec into `source/src/review-<div>.js`.

- **source**: the key was checked against the document text. The section number is found automatically by locating the phrase in the document.
- **internal**: the item was reviewed with no primary source on hand.

The AIA document texts are copyrighted samples supplied by the owner. They are not stored in this repository. To regenerate, place the extracted texts at `/home/claude/sources/a201.txt` and `/home/claude/sources/b101.txt`.

## Regenerating a review module

```
python3 tools/review/run_review.py <div> source/src/review-<div>.js [date]
```

`run_review.py` loads `<div>_spec.py` and reads `S` (phrase-matched AIA records), `MAN` (records cited by hand, e.g. the Architect’s Handbook with printed page), `NOTES`, `EXPLAIN`, `FAMILIES` and `SKIP` (items whose earlier records must not be overwritten). It needs `/home/claude/work/<div>-items.json`, a dump of the built app’s items. Regenerating PjM with this driver reproduces the committed `review-pjm.js` byte for byte.

Architect’s Handbook 15e: printed page = PDF page − 20 throughout. The offset was checked against the table of contents at pp. 291, 308, 584 and 262.
