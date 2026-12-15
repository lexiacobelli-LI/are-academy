# Source-to-curriculum audit tools

These scripts build `curriculum/source-curriculum.json` and `SOURCE-CURRICULUM-MATRIX.md`.

The reference library (the owner's Google Drive folder) is copyrighted. It is downloaded to a private working
folder and is **never committed**. Only bibliographic metadata, page and section numbers, short headings and
coverage statuses reach the repository.

Steps (batch SA-1, 2026-12-15):
1. Download every non-exam file from the Drive folder and extract text with `pdftotext -layout`.
   The six NCARB practice exams are not opened.
2. Handbook article map: page footers ("x.y Title NNN") plus the contents page give 85 articles with start
   and end pages (printed page = PDF page − 20).
3. `guides.py` transcribes the six 2017 reading guides into rows; they are then joined to the 2026 objectives
   in guide order and wording differences are flagged.
4. AIA outlines: `ARTICLE n TITLE` headings and `§ n.n` numbers from each sample document.
5. `cov.py` and `aiacov.py` trace curriculum citations (textbook claims, item review records, item references,
   read from the built app) to Handbook pages and AIA articles.
6. `build_matrix.py <workdir> <repo>` writes the JSON; `render_md.py <repo>` writes the Markdown.
7. `tools/registry.cjs` and `tools/curriculum_matrix.py` read the JSON and report the PcM source gaps.

Status rules are stored in the JSON. "complete" is never set by a script.
