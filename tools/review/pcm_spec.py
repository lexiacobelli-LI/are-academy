# PcM item review, 2026-12-12 (P1-1). Covers the 145 PcM items that had no review record.
# The 39 items reviewed on 2026-12-09 (pilot and batch reviews) are skipped so their records stand.
# AHPP page numbers are printed pages (printed = PDF page − 20, checked against the table of contents).
A, B = 'A201', 'B101'
AH = 'AIA, Architect’s Handbook of Professional Practice, 15th ed. (Wiley, 2014)'
AHB = AH + ' + AIA B101–2017'
SKIP = {'q-pcm-01', 'q-pcm-02', 'q-pcm-08', 'q-pcm-09', 'q-pcm-x17', 'q-pcm-v30', 'q-pcm-b101', 'q-pcm-b102', 'q-pcm-b103', 'q-pcm-b104',
        'q-pcm-b105', 'q-pcm-b106', 'q-pcm-b107'} | {f'q-pcm-p{n:02d}' for n in range(1, 17)} | {f'cs-fs-{n}' for n in range(1, 11)}
S = {
'q-pcm-x08': ('source', [(B, 'skill and care ordinarily provided by architects')], 'The keyed clause is the B101 standard-of-care sentence; the distractors add “highest”, “certify” or “ensure”.'),
'q-pcm-u13': ('source', [(B, 'same or similar locality under the same or similar circumstances')], ''),
'q-pcm-y06': ('source', [(B, 'skill and care ordinarily provided by architects')], 'How courts apply the standard (expert testimony) is from professional knowledge.'),
'q-pcm-w13': ('source', [(B, 'substantial nonperformance')], 'Suspension after seven days’ written notice.'),
'q-pcm-v16': ('source', [(B, 'waive consequential damages')], ''),
'q-pcm-z11': ('source', [(B, 'The Owner shall furnish surveys')], ''),
'q-pcm-12': ('source', [(B, 'condition precedent to binding dispute resolution'), (B, 'the dispute will be resolved in a court of competent jurisdiction')], 'Direct negotiation as the first step is common practice; B101 itself begins with mediation.'),
'q-pcm-v28': ('source', [(A, 'solely responsible for, and have control over, construction means')], ''),
'q-pcm-y17': ('source', [('A133', 'prepare a Guaranteed Maximum Price proposal')], 'GMP proposal at a time the owner and CM agree, with documents still to be developed (§3.2.2).'),
}
MAN = {
# finance (ch. 7)
'q-pcm-x09': (AH, 'ch. 7, p. 410', 'Net multiplier = NOR ÷ total direct labor. Arithmetic recomputed: 1,800,000 ÷ 600,000 = 3.0.'),
'q-pcm-y07': (AH, 'ch. 7, p. 410', 'Overhead rate = total indirect expenses ÷ total direct labor; break-even = overhead rate + 1.00. Arithmetic recomputed: 900,000 ÷ 600,000 = 1.50.'),
'q-pcm-y08': (AH, 'ch. 7, p. 410', 'Utilization = direct labor as a share of total labor. Arithmetic recomputed: 13,000 ÷ 20,000 = 65%. The Handbook computes a firm-wide rate in dollars and individual rates in hours; the item uses hours, which gives the same result when pay rates are uniform.'),
'q-pcm-y09': (AH, 'ch. 7, p. 410', 'Break-even rate = overhead rate + 1.00; a net multiplier below it means labor revenue does not cover overhead.'),
'q-pcm-w01': (AH, 'ch. 7, p. 410', 'NOR deducts consultants’ fees and reimbursable and non-reimbursable project expenses. Arithmetic recomputed: 3,000,000 − 600,000 − 100,000 = 2,300,000.'),
'q-pcm-w02': (AH, 'ch. 7, p. 410', 'Break-even rate = overhead rate + 1.00. Arithmetic recomputed: 1.6 + 1.0 = 2.6.'),
'q-pcm-w18': (AH, 'ch. 7, p. 410', 'Utilization rate definition.'),
'q-pcm-u04': (AH, 'ch. 7, p. 410', 'Utilization rate definition.'),
'q-pcm-w05': (AH, 'ch. 7, p. 410', 'Cash basis records income when received.'),
'q-pcm-z04': (AH, 'ch. 7, p. 418', 'Current ratio = total current assets ÷ total current liabilities. Arithmetic recomputed: 900,000 ÷ 600,000 = 1.5.'),
'q-pcm-v02': (AH, 'ch. 7, p. 418', 'Net profit ÷ net operating revenue. Arithmetic recomputed: 400,000 ÷ 2,400,000 = 16.7%.'),
# insurance and risk (ch. 16, 17)
'q-pcm-05': (AH, '§16.2, p. 1010', 'A retiring architect may buy “tail” coverage by endorsement for claims made later on prior acts.'),
'q-pcm-x11': (AH, '§16.2, p. 1010', 'Tail coverage for a retiring architect.'),
'q-pcm-u02': (AH, 'ch. 16, p. 1008', 'Retroactive date: acts must have commenced on or after it to be covered.'),
'q-pcm-w07': (AH, '§16.2, pp. 1009 and 1014', 'Full prior acts means no retroactive date; keep the retroactive date when replacing carriers.'),
'q-pcm-v08': (AH, '§16.2, p. 1016', 'The design professional is vicariously liable for consultants’ negligence and should review their insurance.'),
'q-pcm-w06': (AH, '§16.2, p. 1017', 'Property coverage for the firm’s equipment.'),
'q-pcm-y12': (AH, '§16.1, p. 995', 'Without a limitation of liability there is no limit to the architect’s liability.'),
'q-pcm-04': (AH, '§17.3, p. 1080', 'PL insurance covers the named design professional for its professional negligence; CGL covers nonprofessional aspects (§16.2, p. 1018).'),
'q-pcm-x12': (AH, '§17.3, p. 1080', 'PL insurance covers professional negligence; CGL covers nonprofessional aspects (§16.2, p. 1018).'),
'q-pcm-w08': (AH, '§17.3, p. 1080', 'PL policies cannot be endorsed to add the owner as an additional insured.'),
'q-pcm-w09': (AH, 'Appendix B (glossary), p. 1120', 'Certificate of insurance states types, amounts and effective dates of insurance.'),
'q-pcm-06': (AHB, '§17.3, p. 1078; B101 §2.2', 'No insurance covers warranties and guarantees; the distractors restate ordinary B101 duties.'),
'q-pcm-z08': (AH, '§17.3, p. 1078', 'No insurance covers warranties and guarantees.'),
'q-pcm-v09': (AHB, '§16.4, p. 1033; B101 §8.2.1', 'Mediation is a facilitated negotiation; no settlement without the parties’ agreement. B101 makes it a condition precedent to binding resolution.'),
'q-pcm-y10': (AH, '§8.1, p. 460', 'States require employers to carry workers’ compensation.'),
# law, entities, employment (ch. 3, 5, 8)
'q-pcm-13': (AHB, '§5.1, p. 176; B101 §8.1.1', 'The Handbook’s repose example runs from substantial completion; B101 caps claims at 10 years after Substantial Completion. Periods vary by state.'),
'q-pcm-z09': (AHB, '§5.1, p. 176; B101 §8.1.1', 'Repose as an absolute cutoff counted from substantial completion. Periods vary by state.'),
'q-pcm-v07': (AH, '§5.1, p. 173', 'An employee acts as the architect’s agent; agency creates vicarious liability.'),
'q-pcm-x22': (AH, '§5.2, p. 199', 'A sole proprietor has no liability protection.'),
'q-pcm-x21': (AH, '§5.2, p. 200', 'Stockholders remain liable for their own professional negligence.'),
'q-pcm-26': (AH, '§5.2, p. 200', 'Each general partner is potentially liable for the actions of the others.'),
'q-pcm-w17': (AH, '§5.2, p. 200', 'Each general partner is potentially liable for the actions of the others.'),
'q-pcm-v18': (AH, '§5.2, p. 200', 'Subchapter C corporations are taxed at the entity level; publicly traded stock.'),
'q-pcm-v19': (AH, 'ch. 3, p. 60', 'States may require a number of principals or directors, or a share of stock, to be held by licensed architects.'),
'q-pcm-z12': (AH, 'ch. 3, p. 60', 'Firm composition rules for licensed principals; firm registration is set by each board.'),
'q-pcm-14': (AH, '§8.1, pp. 451–452 (Table 8.5)', 'Title VII and ADA at 15 employees, ADEA at 20, FMLA at 50.'),
'q-pcm-v24': (AH, '§8.1, p. 451 (Table 8.5)', 'ADEA: age 40 and over; 20+ employees.'),
'q-pcm-w19': (AH, '§8.1, p. 451 (Table 8.5)', 'OSHA applies to all employers: a workplace free of recognized hazards.'),
'q-pcm-x03': (AH, '§8.1, p. 459', 'Salary basis is one standard for exemption, not the only one.'),
# marketing, selection, ethics (ch. 1, 5, 6)
'q-pcm-x14': (AH, '§5.3, p. 211', 'Opportunities and threats are external; strengths and weaknesses internal.'),
'q-pcm-w11': (AH, '§5.3, p. 211', 'Strengths and weaknesses are internal.'),
'q-pcm-16': (AH, '§6.4, p. 379', 'Brooks Act: services negotiated and based on qualifications, not price.'),
'q-pcm-y15': (AH, '§6.4, p. 379', 'Brooks Act: services negotiated and based on qualifications, not price.'),
'q-pcm-y01': (AH, '§1.1, p. 5', 'The National Ethics Council enforces the Code for AIA members.'),
'q-pcm-19': (AH, '§1.1, p. 3', 'Antitrust law prevents competitors acting together to restrain competition; the Code has no fee rules for that reason.'),
}
NOTES = {
'q-pcm-y11': 'Arithmetic recomputed: settlement 300,000 within the 1,000,000 limit; firm pays the 50,000 deductible.',
'q-pcm-z01': 'Arithmetic recomputed: 45 × 3.1 = 139.50.',
'q-pcm-z02': 'Arithmetic recomputed: 900 × 125 = 112,500; 60,000 × 1.10 = 66,000; profit 0.10 × 112,500 = 11,250; total 189,750.',
'q-pcm-v01': 'Arithmetic recomputed: 2,400,000 − 800,000 − 1,200,000 = 400,000.',
'q-pcm-v05': 'Arithmetic recomputed: (1 + 1.5) × 1.15 = 2.875.',
'q-pcm-v22': 'Arithmetic recomputed: 25 × 2,080 × 0.62 = 32,240.',
'q-pcm-u03': 'Arithmetic recomputed: 180,000 × 75 ÷ 30 = 450,000.',
'q-pcm-x04': 'Title VII and ADA thresholds match the Handbook (§8.1, Table 8.5, p. 451); GINA Title II is not in that table and comes from professional knowledge.',
'q-pcm-y05': 'The Handbook (§1.1, p. 4) confirms the AIA Code no longer prohibits replacing another architect; confirming termination is legal prudence, not a Code rule.',
'q-pcm-y04': 'Supplier-compensation prohibition from licensing-board rules of conduct (NCARB Model Rules); text not on hand.',
'q-pcm-y03': 'Licensure by jurisdiction and the role of the NCARB Certificate from professional knowledge.',
'q-pcm-11': 'The Handbook (§5.2, pp. 199–201) describes LLCs but not their default tax treatment; pass-through from professional knowledge.',
'q-pcm-y19': 'The Handbook (§5.2, pp. 199–201) describes LLCs but not their default tax treatment; pass-through from professional knowledge.',
'q-pcm-u09': 'Entity availability varies by state (Handbook ch. 3, p. 60).',
'q-pcm-15': 'Misclassification factors (behavioral and financial control, relationship) from IRS common-law guidance; not retrieved.',
'q-pcm-z07': 'Misclassification factors from IRS common-law guidance; not retrieved.',
'q-pcm-v25': 'Distractor A, cut short at an apostrophe in an earlier correction, restored to “Workers’ compensation coverage for the intern” (its rationale already described it). FLSA intern rules from DOL guidance; not retrieved.',
'q-pcm-24': 'The Handbook (§17.3, p. 1078) notes owners often require indemnities that no insurance covers; limiting indemnity to the architect’s negligence is standard risk practice.',
'q-pcm-x19': 'The Handbook (§17.3, p. 1078) notes owners often require indemnities that no insurance covers; limiting indemnity to the architect’s negligence is standard risk practice.',
'q-pcm-w03': 'Relationship checked: less salary charged as direct labor raises indirect expense and lowers the base, so the overhead rate rises.',
'q-pcm-03': 'Consistent with the Handbook definitions (ch. 7, p. 410): idle salary is indirect expense, so low utilization raises the break-even rate.',
}
EXPLAIN = {}
FAMILIES = [['q-pcm-04', 'q-pcm-x12'], ['q-pcm-05', 'q-pcm-x11'], ['q-pcm-16', 'q-pcm-y15'], ['q-pcm-21', 'q-pcm-y13'], ['q-pcm-24', 'q-pcm-x19'],
 ['q-pcm-26', 'q-pcm-w17'], ['q-pcm-11', 'q-pcm-y19', 'q-pcm-u09'], ['q-pcm-13', 'q-pcm-z09'], ['q-pcm-14', 'q-pcm-x04'], ['q-pcm-15', 'q-pcm-z07'],
 ['q-pcm-06', 'q-pcm-z08'], ['q-pcm-x14', 'q-pcm-w11'], ['q-pcm-x15', 'q-pcm-v13'], ['q-pcm-x24', 'q-pcm-28'], ['q-pcm-03', 'q-pcm-y09'],
 ['q-pcm-u02', 'q-pcm-w07'], ['q-pcm-x18', 'q-pcm-u07'], ['q-pcm-x16', 'q-pcm-w14', 'q-pcm-u08'], ['q-pcm-x07', 'q-pcm-y06', 'q-pcm-w21'], ['q-pcm-y02', 'q-pcm-n01']]
