# Item review records

`*_spec.py` lists, for each reviewed item, its class and the document phrase that supports the key. `gen_review.py` turns a spec into `source/src/review-<div>.js`.

- **source**: the key was checked against the document text. The section number is found automatically by locating the phrase in the document.
- **internal**: the item was reviewed with no primary source on hand.

The AIA document texts are copyrighted samples supplied by the owner. They are not stored in this repository. To regenerate, place the extracted texts at `/home/claude/sources/a201.txt` and `/home/claude/sources/b101.txt`.
