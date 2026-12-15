"""Writes DOCUMENTS-NEEDED.md: the documents to acquire, ranked by how many internally reviewed claims each would let
Claude check against the primary text, with the affected question IDs and the lessons that rely on each document.
Inputs: CLAIM-VERIFICATION.json (tools/reference_registry.py) and LESSON-TEXT.json (tools/lesson_text.cjs).
Matching is by keyword, so counts are estimates and one record can appear under two documents."""
import json, re, os, datetime
ROOT = os.path.join(os.path.dirname(__file__), '..')
claims = json.load(open(os.path.join(ROOT, 'CLAIM-VERIFICATION.json')))['claims']
lessons = json.load(open(os.path.join(ROOT, 'LESSON-TEXT.json')))
DOCS = [
 ("ICC International Building Code, 2021 edition", "Chapters 3 (occupancy), 5 (heights and areas), 6 (construction types), 7 (fire-resistance), 10 (means of egress), 11 (accessibility), 16 and 18 (structural, soils), §2603 (foam plastic)", "licensed (ICC; free read-only view online, but not quotable here)",
  r"\bIBC\b|building code|occupant load|egress|travel distance|Table 50\d|Table 60\d|Table 10\d\d|fire-resist|construction type|fire barrier|fire partition|fire wall|allowable area|frontage|NFPA 285|area of refuge|atrium"),
 ("NFPA 13, Standard for the Installation of Sprinkler Systems (edition referenced by the 2021 IBC)", "system types; hazard classification", "licensed (NFPA)", r"NFPA 13\b|sprinkler"),
 ("CSI MasterFormat (2020 or later) and CSI SectionFormat / PageFormat", "division and section numbers; three-part format", "licensed (CSI)", r"MasterFormat|SectionFormat|\bCSI\b|Division 0\d|Section 0\d \d\d"),
 ("ICC International Existing Building Code, 2021 edition", "work-area method (alteration levels), change of occupancy", "licensed (ICC)", r"IEBC|existing building code|alteration level"),
 ("U.S. National CAD Standard (current version)", "sheet identification, drawing conventions", "licensed (NIBS)", r"National CAD|sheet (type|number|identification)|NCS\b"),
 ("IECC 2021 or ASHRAE/IES 90.1 (edition your jurisdiction adopts)", "envelope, vestibules, fenestration", "licensed (ICC / ASHRAE)", r"IECC|90\.1|energy code"),
 ("ASTM E1527-21 and ASTM E1903", "scope of Phase I and Phase II environmental site assessments", "licensed (ASTM)", r"E1527|E1903|Phase I\b|Phase II"),
 ("ICC International Plumbing Code, 2021 edition", "drainage slopes, fixture counts", "licensed (ICC)", r"\bIPC\b|plumbing code|fixture count"),
 ("NFPA 70, National Electrical Code (edition your jurisdiction adopts)", "continuous loads, branch circuits", "licensed (NFPA)", r"\bNEC\b|NFPA 70|continuous load"),
 ("AIA C401, A401, B133 and B143 (current editions)", "architect–consultant, contractor–subcontractor and CM agreements", "licensed (AIA)", r"C401|A401|B133|B143"),
]
PUBLIC = [
 ("2010 ADA Standards for Accessible Design (U.S. Access Board text)", r"\bADA\b|accessib"),
 ("Secretary of the Interior's Standards for the Treatment of Historic Properties (NPS)", r"Secretary of the Interior|historic"),
 ("NCARB Model Rules of Conduct", r"Model Rules"),
]
def match(rx):
    hit = [c for c in claims if c.get('class') == 'internal' and re.search(rx, ' '.join(str(v) for v in c.values()), re.I)]
    les = [l for l in lessons if re.search(rx, l['t'], re.I)]
    return hit, les
cnt = {k: 0 for k in ('source', 'calc-checked', 'internal')}
for c in claims: cnt[c['class']] = cnt.get(c['class'], 0) + 1
out = [f"# Reference documents to supply\n\nGenerated {datetime.date.today().isoformat()} by `tools/docs_needed.py` from `CLAIM-VERIFICATION.json` ({len(claims)} records: {cnt['source']} checked against a primary source, {cnt['calc-checked']} with arithmetic recomputed, {cnt.get('issuer-pub', 0)} compared with an issuing body's publication or code-page excerpt, {cnt['internal']} internal review) and the text of the {len(lessons)} lessons.\n",
 "**How material is verified.**",
 "- **Primary source:** the key was checked against the document's text (AIA A201, B101, A133 and A141 on hand; the AIA Handbook, 15th ed.; the published 2010 ADA Standards).",
 "- **Issuer publication:** compared with a publication of the issuing body (for example ICC training or update slides), or with verbatim code text seen only as a search-result excerpt of ICC's free-access pages. Claude's tools cannot open codes.iccsafe.org pages directly (the site refuses the request), so these are not full source reads.",
 "- **Recomputed:** the arithmetic was redone.",
 "- **Internal review:** checked for technical soundness by Claude without the primary text.",
 "- **Automated structural validation:** the browser tests check that every item is eligible, linked, fully explained and correctly keyed where calculable.",
 "- **Unverified:** no question in the bank is unverified; every item has one of the records above.\n",
 "Material that depends on a missing document is still usable for study: those questions say so in their review record, and the values are standard professional knowledge. Treat them as 'check against your code or standard'.\n",
 "## Please supply (ranked by internal records each would resolve)\n",
 "| Priority | Document and edition | Parts needed | Access | Free authoritative alternative | Divisions (internal records) | Lessons that rely on it |", "|---|---|---|---|---|---|---|"]
details = []
rank = []
for name, parts, acc, rx in DOCS:
    hit, les = match(rx); rank.append((len(hit), name, parts, acc, hit, les))
rank.sort(key=lambda r: -r[0])
ALT = {'ICC International Building Code': 'ICC offers a free read-only online view (check current terms). It cannot be fetched or quoted here, so send PDF or printed excerpts of the chapters.', 'NFPA 13': 'NFPA offers free read-only online access after registration (check current terms). Send excerpts.', 'CSI MasterFormat': 'CSI has released its Numbers & Titles list free for past editions; the 2016 list (posted by the State of Vermont) was used on 2026-12-13 to check division and section numbers. The 2020 list comes with purchase. SectionFormat (the three-part format) is not in that list.', 'ICC International Existing Building Code': 'ICC free read-only online view (as for the IBC).', 'U.S. National CAD Standard': 'None known; licensed from NIBS.', 'IECC 2021': 'ICC free read-only view (IECC); ASHRAE has offered a read-only view of 90.1 (check current terms).', 'ASTM E1527': "None; licensed from ASTM. EPA's All Appropriate Inquiries rule (public) covers part of the scope.", 'ICC International Plumbing Code': 'ICC free read-only online view.', 'NFPA 70': 'NFPA free read-only online access after registration.', 'AIA C401': 'AIA publishes free sample PDFs of its contract documents, which are enough to check clause wording.'}
for i, (n, name, parts, acc, hit, les) in enumerate(rank, 1):
    by = {}
    for c in hit: by.setdefault((c.get('objective') or '?').split('-')[0], []).append(c['item'])
    alt = next((v for k, v in ALT.items() if name.startswith(k) or k in name), '—')
    pri = 'High' if n >= 10 else 'Medium' if n >= 3 else 'Low'
    divs = ', '.join(f"{d.upper()} {len(v)}" for d, v in sorted(by.items(), key=lambda kv: -len(kv[1])))
    out.append(f"| {i}. {pri} | {name} | {parts} | {acc} | {alt} | {divs} (total {n}) | {', '.join(l['id'] for l in les) or '—'} |")
    details.append(f"### {i}. {name}\n\nQuestions with internal records that refer to it ({n}): " + '; '.join(f"**{d.upper()}** {', '.join(sorted(v))}" for d, v in sorted(by.items())) + "\n")
out.append("\n## Public documents Claude can check without your help\n")
out.append("| Document | Internal records still referring to it | Lessons |"); out.append("|---|---|---|")
for name, rx in PUBLIC:
    hit, les = match(rx); out.append(f"| {name} | {len(hit)} | {', '.join(l['id'] for l in les) or '—'} |")
out.append("\nThe 2010 ADA Standards have been checked for §206.4.1, §208.2.4, §208.3.1, §304.3, §403.3, §404.2.3, §405.2, §604.2 and §604.5.1–.2; the remaining ADA-related records are judgment items or other sections. The Secretary's Standards and the NCARB Model Rules have not yet been checked.\n")
out.append("## Affected questions by document\n"); out += details
out.append("Professional-judgment questions (best response, best sequence, best configuration) are reviewed for reasoning and stay 'internal' by design; no document would change their status.\n")
open(os.path.join(ROOT, 'DOCUMENTS-NEEDED.md'), 'w').write('\n'.join(out) + '\n')
print('\n'.join(f"{r[0]:4} {r[1]}" for r in rank))
