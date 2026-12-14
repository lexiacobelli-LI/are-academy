# Maintenance after release

Feature development is frozen. Work from here falls into six streams, in this priority order. Each change is a bounded commit on `phases-1-6-qa` with tests, and reaches `main` only by an approved pull request.

| # | Stream | Current state (2026-12-13) | How it is done |
|---|---|---|---|
| 1 | Defects found while studying | None reported yet | You report the screen, what you did and what happened. Each fix gets a regression test. |
| 2 | Errors in content | None open | Correct the item or lesson, add a history entry to the question, and log it if it came from ChatGPT's review. |
| 3 | Question inventory | 1,018 of 1,470 family-independent (gap 452: PPD 102, PDD 97, CE 77, PjM 74, PA 63, PcM 39) | Batches of 40–50 aimed at the most short sections; `tools/supply.cjs` measures progress. |
| 4 | Verification | 271 source, 170 recomputed, 699 internal; 0 unverified | Check the public sources (Secretary's Standards, NCARB Model Rules, further ADA sections), then any documents you supply, using `DOCUMENTS-NEEDED.md`. |
| 5 | Lessons improved from study experience | All 91 objectives meet the coverage rule | Change only where you found the teaching unclear or insufficient, using an example, diagram or correction, not added length. |
| 6 | Recommendation tuning | Readiness check and study path in use | Adjust thresholds only when your real results show a recommendation was wrong. |

**Out of scope:** new features, redesigns, multi-user or commercial functions, paid services, and new credentials.
