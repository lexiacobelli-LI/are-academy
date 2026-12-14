# PPD item review, 2026-12-12 (personal study readiness sprint; the owner asked Claude to review the
DIV = 'ppd'
# unreviewed PA and PPD items). Covers the 111 PPD items with no review record. Items already reviewed
# (ChatGPT batch 1 as integrated, earlier records, and the new analysis items) are skipped.
# Output goes to source/src/review-ppd2.js so the hand-written review-ppd.js (ChatGPT integration) is untouched.
import json
ADA = '2010 ADA Standards for Accessible Design'
_items = json.load(open('/home/claude/work/ppd-items.json'))
_ids = set(json.load(open(__import__('os').path.join(__import__('os').path.dirname(__file__), 'ppd2_ids.json'))))
SKIP = {i['id'] for i in _items if i['id'] not in _ids}
S = {}
IBC = 'Code value or rule from professional knowledge of the 2021 IBC; the IBC text was not on hand (see SOURCE-REQUIREMENTS.md).'
MAN = {
'q-ppd-08': (ADA, 'ADA §405.2', 'Ramp running slope not steeper than 1:12 (checked in the PDD review against the Standards).'),
'q-ppd-z03': (ADA, 'ADA §304.3.1, 304.3.2', '60 in diameter circle or T-shaped space within a 60 in square (checked 2026-12-12).'),
'q-ppd-z04': (ADA, 'ADA §206.4.1', 'At least 60% of public entrances accessible (checked 2026-12-12).'),
'q-ppd-n02': (ADA, 'ADA §604.2', 'Water closet centerline 16–18 in from the side wall (checked 2026-12-12); other labeled conditions comply.'),
}
NOTES = {
'q-ppd-07': 'Arithmetic recomputed: diagonal √(120² + 90²) = 150 ft; ½ × 150 = 75 ft. Separation rule (IBC §1007.1.1) from professional knowledge; IBC not on hand.',
'q-ppd-y01': 'Arithmetic recomputed: 36,000 + 9,000 × 0.50 = 40,500 sf. ' + IBC,
'q-ppd-y04': 'Arithmetic recomputed: (300 ÷ 600 − 0.25) × 30 ÷ 30 = 0.25. ' + IBC,
'q-ppd-y08': 'Arithmetic recomputed: 2,100 ÷ 7 = 300.',
'q-ppd-y19': 'Arithmetic recomputed: 8,000,000 × 1.04² = 8,652,800.',
'q-ppd-z02': 'Arithmetic recomputed: 36 in rise with 30 in maximum per run → 2 runs; ADA §405.6 rise limit.',
'q-ppd-z13': 'Arithmetic recomputed: (260,000 − 200,000) ÷ (20,000 − 12,000) = 7.5 years.',
'q-ppd-v04': 'Arithmetic recomputed: (80 − 20) × (120 − 20 − 25) = 60 × 75 = 4,500 sf.',
'q-ppd-w23': 'Arithmetic recomputed: 0.5 × 4 + 0.3 × 3 + 0.2 × 5 = 3.9.',
'q-ppd-34': 'Arithmetic recomputed: 18,000 ÷ 0.72 = 25,000 gsf; ÷ 9,000 = 2.8 → 3 floors.',
'q-ppd-37': 'Arithmetic recomputed: A = 2.0 + 0.9 + 0.6 = 3.5; B = 1.5 + 1.5 + 0.8 = 3.8.',
'cs-ch-1': 'Arithmetic recomputed: F = 400, P = 800; (0.50 − 0.25) × 30 ÷ 30 = 0.25. ' + IBC,
'cs-ch-2': 'Arithmetic recomputed: 36,000 + 9,000 × 0.25 = 38,250 sf. ' + IBC,
'q-ppd-12': 'Exit count by occupant load per story (2/3/4 at 1–500/501–1,000/over 1,000). ' + IBC + ' Table number not confirmed.',
'q-ppd-13': IBC, 'q-ppd-y02': IBC, 'q-ppd-y03': IBC, 'q-ppd-y05': IBC, 'q-ppd-y06': IBC, 'q-ppd-y07': IBC,
'q-ppd-v05': IBC, 'q-ppd-v06': 'Sprinklered Group B travel distance 300 ft. ' + IBC, 'q-ppd-v07': IBC,
'q-ppd-22': 'Every adopted code applies; IBC §102.1 (specific over general, most restrictive governs). ' + IBC,
'q-ppd-23': 'IBC §102.1. ' + IBC, 'q-ppd-w14': 'Meet the more stringent of two applicable requirements. ' + IBC,
'q-ppd-z01': 'Door clear width 32 in (ADA §404.2.3) from professional knowledge; not re-read this session.',
'q-ppd-z05': 'One van-accessible space per six accessible spaces (ADA §208.2.4), consistent with a state quick reference read 2026-12-12; the Standards text itself was not re-read.',
'q-ppd-15': 'Accessible parking on the shortest accessible route to an accessible entrance (ADA §208.3.1) from professional knowledge.',
'q-ppd-20': 'Lowest floor at or above the design flood elevation; local ordinances may add freeboard. Floodplain rules from professional knowledge.',
'q-ppd-w17': 'Compatible but distinguishable new work, as in the Secretary of the Interior’s Standards; not on hand.',
}
EXPLAIN = {}
FAMILIES = [['q-ppd-35', 'q-ppd-a11'], ['q-ppd-41', 'q-ppd-w09', 'q-ppd-a12', 'q-ppd-u01'], ['q-ppd-18', 'q-ppd-a04'], ['q-ppd-25', 'q-ppd-a07', 'q-ppd-z08'],
 ['q-ppd-37', 'q-ppd-a13', 'q-ppd-w23'], ['q-ppd-30', 'q-ppd-y16'], ['q-ppd-36', 'q-ppd-y18'], ['q-ppd-z10', 'q-ppd-a08'], ['q-ppd-16', 'q-ppd-y10'],
 ['q-ppd-40', 'q-ppd-y20', 'q-ppd-w25'], ['q-ppd-32', 'q-ppd-w06'], ['q-ppd-21', 'q-ppd-w15'], ['q-ppd-06', 'q-ppd-w21'], ['q-ppd-09', 'q-ppd-z09'], ['q-ppd-33', 'q-ppd-w05'],
 ['q-ppd-y11', 'q-ppd-w17']]
for _k in 'y16 z08 w15 w16 w20 w25 v02 v03 v12 v14 v11 y10 y07 y13 y20 z12 w08'.split():
    _id = 'q-ppd-' + _k
    NOTES[_id] = (NOTES.get(_id, '') + ' ' if _id in NOTES else '') + 'Defect found: one distractor nearly duplicated another; replaced with a distinct distractor and rationale (qfix-ppd2.js). Key unchanged.'
