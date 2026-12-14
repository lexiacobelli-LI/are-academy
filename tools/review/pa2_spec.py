# PA item review, 2026-12-12 (personal study readiness sprint). Covers the 126 PA items that had no review
# record when the review began (frozen in pa2_ids.json). Every item was read and judged; calculations were
# recomputed. Two items are keyed to B101 text. Code, zoning, ADA-regulation and ASTM facts come from
# professional knowledge because those documents were not on hand; the notes say so.
import json, os
DIV = 'pa'
B = 'B101'
_ids = set(json.load(open(os.path.join(os.path.dirname(__file__), 'pa2_ids.json'))))
_items = json.load(open('/home/claude/work/pa-items.json'))
SKIP = {i['id'] for i in _items if i['id'] not in _ids}
IBC = 'Code fact from professional knowledge of the 2021 IBC; the IBC text was not on hand (see SOURCE-REQUIREMENTS.md).'
IEBC = 'IEBC fact from professional knowledge; the IEBC text was not on hand.'
S = {
'q-pa-w04': ('source', [(B, 'The Owner shall furnish services of geotechnical engineers')], 'B101 makes geotechnical services (borings, bearing values) an owner-furnished service.'),
'q-pa-y05': ('source', [(B, 'shall have no responsibility for the discovery, presence, handling, removal or disposal of'), (B, 'tests for hazardous materials')], 'The architect has no responsibility for hazardous materials; the owner furnishes the tests and reports.'),
}
MAN = {}
NOTES = {
'q-pa-x09': 'Arithmetic recomputed: 120 × 200 = 24,000 sf × 1.5 = 36,000 sf.',
'q-pa-x14': 'Arithmetic recomputed: 2 ÷ 40 = 5%.',
'q-pa-x23': 'Arithmetic recomputed: 18,000 ÷ 0.75 = 24,000 sf.',
'q-pa-y03': 'Arithmetic recomputed: 20% × $400,000 = $80,000. Disproportionality rule (DOJ title III regulation, 28 CFR 36.403) from professional knowledge; not re-read.',
'q-pa-y12': 'Arithmetic recomputed: 10,000 × 2.0 = 20,000 sf; 50% coverage = 5,000 sf per floor; 4 stories.',
'q-pa-y17': 'Arithmetic recomputed: 12 × 120 + 2 × 300 + 1,800 = 3,840 nsf.',
'q-pa-z01': 'Arithmetic recomputed: $10,000,000 × 1.30 = $13,000,000.',
'q-pa-z09': 'Arithmetic recomputed: 6 ÷ 150 = 4%.',
'q-pa-w06': 'Arithmetic recomputed: 30,000 ÷ 0.65 = 46,154 → 46,000 gsf.',
'q-pa-w11': 'Arithmetic recomputed: $12,000,000 × 1.05³ = $13,891,500.',
'q-pa-w20': 'Arithmetic recomputed: 24,000 ÷ 300 = 80 spaces.',
'q-pa-u05': 'Arithmetic recomputed: 25,000 × 0.8 = 20,000 sf.',
'q-pa-n01': 'Arithmetic recomputed: 5% over 10 ft = 0.50 ft; west falls 0.20 ft (2.4 in) and fails, the others fall 0.50–0.60 ft. Grading rule (IBC §1804.4) from professional knowledge; IBC not on hand.',
'q-pa-n02': 'Arithmetic in the explanation checked: east 8 ft < 10 ft fails; rear 22 ≥ 20, front 30 ≥ 25, west 17 ≥ 10 comply.',
'q-pa-x28': 'Arithmetic not required; escalation to the construction midpoint is standard estimating practice.',
'q-pa-10': 'Group A-2 for restaurants; small-assembly exception under 50 occupants (§303.1.1). ' + IBC,
'q-pa-y10': 'Group A-2 for restaurants. ' + IBC,
'q-pa-z06': 'Group E for care of more than five children older than 2½ years; I-4 at 2½ or younger. ' + IBC,
'q-pa-v04': 'Dental office as Group B. ' + IBC,
'q-pa-u04': 'Retail as Group M. ' + IBC,
'q-pa-x07': IBC, 'q-pa-x08': 'Mixed occupancies under IBC §508. ' + IBC, 'q-pa-v10': IEBC,
'q-pa-y01': 'Alteration Level 3 where the work area exceeds 50% of the building area. ' + IEBC,
'q-pa-w02': 'Alteration Level 1 covers removal and replacement or covering of existing materials. ' + IEBC,
'q-pa-y04': IEBC,
'q-pa-07': 'Phase I per ASTM E1527 and Phase II per ASTM E1903, from professional knowledge; the standards were not on hand.',
'q-pa-w05': 'Phase I per ASTM E1527, from professional knowledge.',
'q-pa-y02': 'Restoration as defined in the Secretary of the Interior’s Standards (four treatments); not on hand.',
'q-pa-w21': 'FAA 14 CFR Part 77 surfaces, from professional knowledge.',
'q-pa-w19': 'IECC or ASHRAE 90.1 as adopted; from professional knowledge.',
'q-pa-03': 'Matching pairs checked: dimensional variance, conditional use, legal nonconforming use, rezoning (map amendment).',
'q-pa-20': 'Wind-rose convention (bars point toward the direction the wind comes from) checked against standard practice.',
}
for _k in ['q-pa-x11', 'q-pa-u06', 'q-pa-u01', 'q-pa-w23']:
    NOTES[_k] = (NOTES.get(_k, '') + ' ' if _k in NOTES else '') + 'Defect found: one distractor nearly duplicated another; replaced with a distinct distractor and rationale (qfix-pa2.js). Key unchanged.'
EXPLAIN = {}
FAMILIES = [['q-pa-y07', 'q-pa-11'], ['q-pa-u08', 'q-pa-w23']]   # the other near-duplicates already have families in bank-pa.js
