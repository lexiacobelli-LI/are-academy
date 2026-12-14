A, B = 'A201', 'B101'
S = {
'q-pdd-x16': ('source', [(A,'The Owner shall furnish surveys describing physical characteristics'), (B,'The Owner shall furnish surveys')], 'Surveys are owner-furnished; a licensed surveyor prepares them.'),
'q-pdd-y13': ('source', [(A,'The Architect may order minor changes in the Work')], 'G710 is the AIA form for ASIs (form not on hand).'),
'q-pdd-x33': ('source', [(B,'authorize rebidding or renegotiating')], 'Explanation matches B101 §6.7 (no added pay unless unforeseeable market conditions).'),
'q-pdd-x34': ('source', [(B,'current area, volume or similar conceptual estimating techniques')], ''),
'q-pdd-u09': ('source', [(A,'The Architect may order minor changes in the Work'), (A,'directing a change in the Work prior to agreement on adjustment')], ''),
'q-pdd-28': ('source', [(A,'directing a change in the Work prior to agreement on adjustment')], 'G709 proposal request (form sample supplied, not text-checked).'),
}
ADA = 'U.S. DOJ 2010 ADA Standards for Accessible Design (ada.gov, retrieved 2026-12-11)'
MAN = {  # manual source records: id -> (src, loc, note)
'q-pdd-30': (ADA, '§609.4', 'Grab bars 33 in min, 36 in max to top of gripping surface.'),
'q-pdd-w21': (ADA, '§609.4', ''),
'q-pdd-x31': (ADA, '§305.3', '30 in × 48 in minimum.'),
'q-pdd-x32': (ADA, '§308.2.1, §308.3.1', 'High forward and side reach 48 in max (unobstructed).'),
'q-pdd-y17': (ADA, '§403.5.1', '36 in minimum clear width.'),
'q-pdd-y18': (ADA, '§405.2, §405.6', 'Slope not steeper than 1:12; rise per run 30 in max. Arithmetic recomputed: 24 in × 12 = 288 in = 24 ft.'),
'q-pdd-u12': (ADA, '§405.7.3', '60 in minimum landing length.'),
'q-pdd-v14': (ADA, '§404.2.9', '5 lbf maximum for interior hinged doors.'),
'q-pdd-w20': (ADA, '§904.4.1', 'Counter portion 36 in long minimum, 36 in high maximum.'),
'q-pdd-x21': ('AIA A701–2018', '§1.3, §3.2.3', 'Addenda issued by the architect modify the bidding documents.'),
'q-pdd-z10': ('AIA A701–2018', '§1.3, §3.4.1', ''),
}
NOTES = {  # internal reviews with specific notes (calculations recomputed, code source still needed)
'q-pdd-11': 'Arithmetic recomputed: 2,400 × 14 × 1.08 = 36,288.',
'q-pdd-15': 'Arithmetic recomputed: 2,400 ÷ 1,200 = 2.0 sf.',
'q-pdd-16': 'Arithmetic recomputed with the ratios given in the stem: 2 + 1 = 3. Ratios match IPC Table 2902.1 for Group B as remembered; IPC not on hand.',
'q-pdd-17': 'Arithmetic recomputed: 80 × 10 = 800 plf.', 'q-pdd-18': 'Arithmetic recomputed: 800 × 24² ÷ 8 = 57,600 ft-lb.',
'q-pdd-19': 'NFPA 13 not on hand: 225 sf is the light-hazard maximum for standard spray sprinklers on hydraulically calculated systems; pipe-schedule and some ceiling types are lower.',
'q-pdd-20': 'IBC 2021 §1206.2 (STC 50, 45 field-tested) from professional knowledge; IBC not on hand.',
'q-pdd-26': 'Arithmetic recomputed: 100.50 − 0.50 − 0.05 × 10 = 99.50.',
'q-pdd-31': 'ADA §606.3 (lavatory 34 in max) and §603.3 (mirror 40 in max) confirmed in the ADA text; §604.2 centerline range (16–18 in) not shown in the retrieved excerpt.',
'q-pdd-x03': 'Arithmetic recomputed: 12,000 cf × 6 ÷ 60 = 1,200 cfm.', 'q-pdd-x04': 'Arithmetic recomputed: 50 × 600 ÷ 2,400 = 12.5 → 13.',
'q-pdd-x05': 'Arithmetic recomputed: 16 × 2 = 32 sf.', 'q-pdd-x06': 'Arithmetic recomputed: 360 ÷ 24 = 15 in, 360 ÷ 20 = 18 in.',
'q-pdd-x30': 'IBC 2021 §1011.5.2 (7 in max riser) from professional knowledge; IBC not on hand.',
'q-pdd-y05': 'IBC 2021 §717.5.3 from professional knowledge; IBC not on hand.', 'q-pdd-y06': 'Arithmetic recomputed: 6 × 70 = 420 cfm.',
'q-pdd-y07': 'Arithmetic recomputed: 1.2 × 15 + 1.6 × 50 = 98 psf (ASCE 7 combination as stated in the stem).',
'q-pdd-z01': 'IBC 2021 Chapter 15 (¼:12 for these membranes) from professional knowledge; IBC not on hand.', 'q-pdd-z05': 'Arithmetic recomputed: 20,000 ÷ 400 = 50 tons.',
'q-pdd-z13': 'IBC 2021 §1014.2 from professional knowledge; IBC not on hand.', 'q-pdd-w03': 'Arithmetic recomputed: 2 + 1 = 3.',
'q-pdd-w05': 'Arithmetic recomputed: 2 × 400 ÷ 8 = 100 ft-kips.', 'q-pdd-w06': 'M ∝ L², so doubling the span quadruples M.',
'q-pdd-w18': 'IBC 2021 §1015.3 from professional knowledge; IBC not on hand.', 'q-pdd-w19': 'IBC 2021 §1011.5.2 from professional knowledge; IBC not on hand.',
'q-pdd-v01': 'Arithmetic recomputed: 1,600 ÷ 800 = 2.0 sf.', 'q-pdd-v02': 'Arithmetic recomputed: 180,000 ÷ 12,000 = 15 tons.',
'q-pdd-v03': 'Arithmetic recomputed: 40 × 800 ÷ (5,000 × 0.64) = 10.', 'q-pdd-v05': 'NEC §110.26 from professional knowledge; NEC not on hand.',
'q-pdd-v06': 'Δ = 5wL⁴ ÷ 384EI.', 'q-pdd-v13': 'IBC 2021 Table 1020.3 from professional knowledge; IBC not on hand.',
'q-pdd-u02': 'Arithmetic recomputed: 7,200 × 4 ÷ 60 = 480 cfm.', 'q-pdd-u11': 'IBC 2021 §1011.3 from professional knowledge; IBC not on hand.',
'q-pdd-n01': 'Arithmetic recomputed: (12 + 12) ft × 100 psf = 2,400 plf.', 'q-pdd-n03': 'IBC 2021 §713.4, Table 716.1(2) and §717.5.3 from professional knowledge; IBC not on hand.',
'cs-ch-5': 'Arithmetic recomputed with the case ratios: 2 + 1 = 3.',
}
EXPLAIN = {}
FAMILIES = [['q-pdd-32','q-pdd-x29'],['q-pdd-30','q-pdd-w21'],['q-pdd-x09','q-pdd-n02'],['q-pdd-x21','q-pdd-z10'],['q-pdd-12','q-pdd-x22'],['q-pdd-29','q-pdd-x23'],
 ['q-pdd-15','q-pdd-v01'],['q-pdd-x03','q-pdd-u02'],['q-pdd-x04','q-pdd-v03'],['q-pdd-18','q-pdd-w05'],['q-pdd-16','q-pdd-w03'],['q-pdd-23','q-pdd-x13'],['q-pdd-x14','q-pdd-w10'],
 ['q-pdd-09','q-pdd-u05'],['q-pdd-x10','q-pdd-w02'],['q-pdd-22','q-pdd-x12','q-pdd-z08'],['q-pdd-x11','q-pdd-y09'],['q-pdd-06','q-pdd-y14']]
