# PcM financial formula audit

Prepared by Claude (AI) on 2026-12-10. Scope: every PcM financial formula used in lessons, the formula reference (`reference.js`), the earlier calculators (`views.js` "firm" and "util", `lx-pcm-b1.js` "firmhealth" and "billrate") and the new guarded module `ARE.PCMF` (`lx-pcm-b3.js`). Internal review against the definitions already taught in the app and in the Fieldstone case. No external source was re-checked for this audit, and none is claimed.

## Conventions

- **Period and basis.** Annual figures, accrual basis (income-statement view). The cash-flow simulator is the only cash-basis tool, and it says so.
- **Units.** Dollars; hours. Ratios are unitless.
- **Direct labor.** Salary cost of billable (project) hours, **without** benefits. Benefits, non-billable salary, office and other costs are indirect expenses. A firm that includes benefits in direct labor (direct personnel expense, DPE) gets different ratios; compare only on the same base. The billing-rate calculator shows both the salary and the DPE multiplier.

## Formulas

| Formula | Definition | Variables | Units | Where used | Guard |
|---|---|---|---|---|---|
| Net operating revenue (NOR) | gross revenue − consultants − reimbursable expenses | all in $ | $ | reference, firmhealth, PCMF, case | none needed; may be negative |
| Utilization | billable hours ÷ hours paid | hours | ratio | reference, "util", PCMF, case | null if hours paid ≤ 0; billable capped at hours paid in the simulator |
| Overhead rate | indirect expenses ÷ direct labor | $ | ratio | reference, firmhealth, "firm", PCMF | null if direct labor ≤ 0 |
| Break-even multiplier ("break-even rate") | 1 + overhead rate = (direct labor + indirect) ÷ direct labor | — | ratio | reference (both names now shown), lessons, PCMF | null if overhead rate is null |
| Net multiplier | NOR ÷ direct labor | $ | ratio | reference, firmhealth, "firm", PCMF | null if direct labor ≤ 0 |
| Operating profit | NOR − direct labor − indirect expenses | $ | $ | firmhealth, PCMF | may be negative (loss) |
| Profit margin | operating profit ÷ NOR | $ | % | firmhealth, PCMF | null if NOR ≤ 0 |
| Break-even revenue | direct labor + indirect expenses | $ | $ | PCMF chart | — |
| Markup from margin | m ÷ (1 − m) | m as a fraction | % | PCMF, lesson table | null if m ≥ 1 |
| Margin from markup | u ÷ (1 + u) | u as a fraction | % | PCMF | null if u ≤ −1 |
| Price for a target margin | cost ÷ (1 − m) | $, fraction | $ | billrate, PCMF, PjM additional-service pricing | null if m ≥ 1 |
| NOR per person | NOR ÷ headcount | $, people | $ | PCMF | null if headcount ≤ 0 |

## Findings

1. **Naming.** "Break-even rate" (lessons, glossary, formula reference, questions) and "break-even multiplier" (newer calculators) are the same quantity. Both names are in use in practice. The formula reference now shows both; identifiers are unchanged so progress and links are preserved.
2. **Zero denominators.** The earlier calculators use sliders whose minimums keep direct labor and hours above zero, so they cannot divide by zero. The new module returns null and the views show "—" with an explanation.
3. **Profit margin vs markup.** The billing-rate calculator already divides by (1 − margin). The PjM pricing example uses the same convention ($120 ÷ 0.85). There is no conflicting definition.
4. **Definitions agree** across the formula reference, the earlier calculators, the new module and the Fieldstone case (EX-01: 64% utilization, overhead rate 1.80, break-even 2.80, net multiplier 3.21, profit $290,000).

## Independently recalculated examples (all asserted in tests/browser-pcm.cjs)

- Fieldstone: paid hours 28,000; billable 17,920; salary $1,124,000; direct labor $700,000; non-billable salary $424,000; benefits $359,680; indirect $1,260,000; NOR $2,250,000; profit $290,000; utilization 0.64; overhead 1.80; break-even 2.80; net multiplier 3.2143; margin 12.89%.
- Competition hours (600 h × $28 moved to overhead): direct labor $683,200; overhead rate 1.8689; net multiplier 3.2933; profit unchanged.
- No billable hours: overhead rate, break-even and net multiplier null; profit still computed.
- Margin 15% → markup 17.65%; markup 15% → margin 13.04%; margin ≥ 100% → null.
- Cash flow, defaults: no month negative; 12-month operating result $425,004. With slower collection from month 3: negative in months 3–6, lowest −$17,498.
