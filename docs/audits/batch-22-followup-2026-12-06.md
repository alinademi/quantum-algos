# Batch 22 dated continuation (#418), 2026-12-06 UTC

Pin current main fc4ef7e2987f2c49c44f43202b7465c601b72e53. Prior candidate c24869cab39b468f97d213cdd45313e10a835357 (tree 579189f2c90f5677a875a005e3109e4a933e9242), prior scientific/scoped reference observer PASS subject to #526. All ten original lesson, simulator and simulator test files unchanged on main since d5b9bac5. Applied application, PRODUCT and reference corrections from #525 to current main, preserving the newer checker and unrelated registry changes. All those lesson/simulator/test files byte-identical to the old repaired candidate before the new qLDPC wording below. No new independent observer approval asserted. Keep [original ledger](batch-22.md), [claim/source crosswalk](batch-22-claim-followup.md) and [proof follow-up](batch-22-proof-followup.md).

| Stop | Result on this continuation (application path src/content/stops/) |
|---|---|
| qldpc #110 | FIX qldpc.mdx:3,20,26,28,34,40,48–58; prior code-family hypotheses, exact BB witness and source scope; new P1 at :56,58 distinguished different simulated logical error targets. |
| logical-qubits #109 | FIX logical-qubits.mdx:36,51,53; code data versus device capacity and postselection conditioning. |
| error-suppression #112 | FIX error-suppression.mdx:30,48,54,56,58–64,66,68; filter integral, stationary Gaussian/first-order control and DD/DRAG assumptions. |
| zne #114 | FIX zne.mdx:3,34,40,44–50,56; finite-shot ratio not exact, scale/nonidentifiability limits, no guarantee of lower bias or spread. |
| pec #113 | FIX pec.mdx:3,38,50,52; signed inverse estimator and sufficient range-based overhead, noise-rate assumptions. |
| twirling #116 | FIX twirling.mdx:48; twirled channel and randomized compiling restrictions. |
| mitigation-zoo #115 | FIX mitigation-zoo.mdx:46,48,50–56; symmetry acceptance, distillation eigenvector bias and CDR model assumptions. |
| mitigation-limits #117 | FIX mitigation-limits.mdx:3,6,50,60,62; weak mitigation statistical guarantee and design/physical width, conditional FT recursion. |
| ft-algorithm-demos #119 | FIX ft-algorithm-demos.mdx:46,48; demo circuit/model scope, no end-to-end speedup. |
| advantage #120 | FIX advantage.mdx:34,44,46,48; benchmark assumptions, finite search cost, explicitly provisional preprint result. |

## New finding (P1) and source verification

Previously, qldpc.mdx:56 and :58 described the nearly 3000 surface-code qubits as providing the same logical error rate as the gross code. Primary Bravyi et al. Nature 627 (2024), arXiv:2308.07915v2 PDF p. 6 / Fig. 2B and Table 1, SHA-256 dbcd5d770033291eebb999c53105ebdb2e1dae0194b3ecc0369cb4d3ec9fddbc, HTTP 200: at physical p=0.001 the gross-code prediction is about 2e-7 per syndrome cycle for 12 logical qubits on 288 physical qubits; nearly 3000 surface-code qubits give about 1e-6, not 2e-7. These rates differ by five. Their overhead ratio is approximately 3000/288=10.42, not an exact same-target overhead ratio. The independent equal-code-distance resource model is 12*(2*12^2-1)=3444, 3444/288=11.9583. Source-verified simulation claims and proven arithmetic; no inference about hardware or exact same-target overhead. Fixed on existing #525 repair branch a2f229d35cf9e4d3a547bef0989905c78fc9f542. [Reproducible current-main application patch](batch-22-followup-2026-12-06.patch) includes this edit, rather than changing the historical ledgers.

## Source evidence

[New manifest](batch-22-sources-followup-2026-12-06.json): 165 GET responses (162 distinct URLs), all HTTP200. 98 of 114 historical URL hashes match, 16 changed abstract/landing HTML pages; every historical PDF body retains its prior hash. Extra 48 distinct version-pinned PDF URLs. Current license links from all 51 arXiv abstract URLs recorded, remaining license unknown unless prior documented. Reread Bravyi Fig. 2B and Table 5, Dasu device/results, Sedrakyan v3 benchmark/model, Quek main theorem and Cleve construction scope, LPS PDF pp.2 and 9 using scan OCR, and changed Google publication abstract (underlying Nature PDF unchanged). The exact source locations and previously checked bodies in the older manifest remain evidence; not all bodies newly reread. No paper copies committed. No new certification based solely on HTTP status/hash.

## Actual checks

- npm test: exit 0, 3277/3277; npx astro build: exit 0, 345 pages. Repeated after P1 edit, same counts.
- Independent numeric replay: all 664 legal settings and all ten Guess keys; contract replay 6989 output rows and 68 invalid/missing/extra cases. First contract check flagged the intended explanatory words "biased or undefined" from ZNE Precision row; tightened the guard against a bare undefined value and reran. No calculation changes.
- C++ exact BB/toric distance search for all six codes passed, including 407905695 lower-bound nodes for n=288. Both 10-fault circuit witnesses replayed in exact GF(2), zero syndromes and nontrivial logical X. See [logs](batch-22-check-followup-2026-12-06.txt), prior executable scripts and proofs.
- Browser, first candidate 40/40 visits; final candidate repeat interrupted by runtime telemetry restriction after seven visits. Retried with telemetry disabled and local-only browser request routing: 40/40, width 320/390/768/1280, all depth controls, Guess, menu choices, calculation/reset, zero overflow/console errors. [Script](batch-22-functional-browser-2026-12-06.mjs), [results](batch-22-functional-results-2026-12-06.jsonl). Preview --ignore-lock, stopped.
- No-flag python3 scripts/check-ref.py docs/references.md: exit 124 after 120 seconds on both candidates, no complete output. Not a pass.
- Not run: live link replay and accessibility checks. Waiting for the live link replay and accessibility checks (Claude), plus canonical no-flag check, remaining fresh body reread and applicable independent review of new fix. The repair branch remains unmerged; no coverage edit or ticket closed.
