# Batch 17 continuation (#413), 2026-12-06 UTC

Follow-up to [the original batch report](batch-17.md) and its ten immutable stop ledgers. Current main pin `fc4ef7e2987f2c49c44f43202b7465c601b72e53`. Do not replace earlier claim statuses or report a release PASS. The prior separate observer reviews remain their own scoped evidence; independent final review is still needed.

## Scope and current dispositions

| Stop | Finding / scoped evidence | Disposition |
|---|---|---|
| bound-entanglement #59 | `src/content/stops/bound-entanglement.mdx:3,16,22,28` updated attributed NPT preprint v2 claim in [#493](https://github.com/alinademi/quantum-algos/commit/15ee2abf60bcbf83d4fa9b96565524d7f2d1b770). Exact primary claim/status verified, two-qubit filtering proof; reported published low-dimensional theorem under #526, not proof of unconfirmed NPT conjecture. | FIX pushed and tested separately |
| tsirelson #62 | #489 general binary vs spin-axis optimum, `src/content/stops/tsirelson.mdx:70`; earlier #490 scoped independent science PASS for IC/NPA [proof](https://github.com/alinademi/quantum-algos/blob/4bc2a9f521f26a2a9a9212393d31c8ed25d35093/docs/audits/proofs/ic-npa-490.md). #489 has an earlier unmatched lock and was not edited. | FIX/HOLD |
| steering #63 | #399 sign repair, `src/content/stops/steering.mdx:32–36`, tested in partial candidate. #489 spin/all binary assumptions and #491 projective bounds overlap #399; #491 prior scoped science PASS, exact certificate evidence on its branch. #492 full-POVM proof remains. | FIX/HOLD; conflicts not silently resolved |
| self-testing #61 | #495 exact-versus-statistical assumptions, `src/lib/sims/self-testing.ts:91–94`, prior scoped science PASS, branch app repair applied locally. #499 quantitative/general theorem body and exact assumptions remain. | FIX/HOLD |
| discord #64 | #494 zero-POVM characterization, `src/content/stops/discord.mdx:28`; previously independently reviewed proof and qualification, applied locally. | FIX/HOLD |
| resource-theories #66 | No previous scoped mathematical defect; shared source/review gates remain. | HOLD |
| coherence-resource #65 | `src/content/stops/coherence-resource.mdx:28` #500 [rate-model repair](https://github.com/alinademi/quantum-algos/commit/03f3ce4af22570e4daeb45690b5e1e60dbbd6df3). Winter–Yang Theorems 6/8 explicitly reported with fixed basis, IO, iid and vanishing error. Independent Cr/Cf additivity argument; no claim coding theorem re-proved. | FIX pushed and tested separately |
| magic #68 | #497 advanced stabilizer simulation, universality, distillation and resource-cost hypotheses, `src/content/stops/magic.mdx:22,28`. Need source-body theorem mapping under #526 and independent derivations for the lesson's added claims. | HOLD |
| quantum-thermo #67 | #498 generalized thermal second law, `src/content/stops/quantum-thermo.mdx:38`; earlier scoped independent science PASS, branch candidate applied locally. | FIX/HOLD |
| process-tomography #69 | No prior scoped science defect; shared gates. | HOLD |

No stop is marked PASS. Remaining #492, #497, #499 require exact theorem/body/hypothesis checks, imported deep published results may be reported with exact model under #526, lesson-specific consequences still must be proved. #489 earlier active lock respected; wait for its writer to unlock. Existing repairs remain separate and unmerged.

## Actual verification

Partial application candidate: current main plus app/reference diffs of #399, #490, #494, #495, #498. Patches for #489 and #491 failed due to overlapping steering/registry hunks; these two were not applied. #493 and #500 tested separately on their own exact current-main issue branches. [Partial candidate patch](batch-17-followup-2026-12-06.patch), SHA-256 `e1c6fda457ced0f0ff9f91323eb5a863911da1b235aac0791d50b82480dd71b1`. This is verification evidence, not a merged repair branch.

- Partial candidate: 3279/3279 npm tests, 345-page Astro build, plain metadata checker exit 124 at 120 seconds. Original independent checker stopped at renamed steering row; [label-only recheck](batch-17-check-followup-2026-12-06.mjs) preserved numeric expectations and passed all 181 settings, 64 invalids and all 10 Guess keys.
- Real Chromium via temporary npm @sparticuz/chromium 158.0.0: [first run](batch-17-functional-results-2026-12-06.jsonl) 40 visits, 36 complete, four timeouts checking the 1px hidden depth input; [recovery](batch-17-functional-retry-2026-12-06.jsonl) clicked the visible labels and passed the four exact widths. Combined 40 unique completed viewport checks, all three reading levels, menu choices, Guess, calculation/reset, console and page overflow. No axe, keyboard, native AT or contrast check. The two runners are included. Every preview started with --ignore-lock and terminated.
- #500 separately: 3277/3277 tests, 345-page build, 20 settings, 100 numeric and 40 static row checks, 9 invalid/missing/extra inputs, Guess 1/2, four real browser widths passed. #493 separately: 3277/3277, 345-page build, 2 settings, 324 matrix entry checks, 12 readout checks, 4 invalid inputs and Guess No, four browser widths passed after visible-label retry. Both plain metadata commands exit124.
- [Source retrieval manifest](batch-17-sources-followup-2026-12-06.json) records 100 unique exact URL results, 99 HTTP 200 and one 403 (IBM CHSH lesson anchor). It identifies current newly checked #493 and #500 sources and prior ledger sources downloaded but not all newly checked at theorem level. Retrieval and hashes alone do not constitute SOURCE-VERIFIED. Redistribution not assumed; bodies outside Git. The prior explicit proof/source ledgers retain their own specified body locations. Remaining task: finish all body/metadata/license checks; replace or verify blocked IBM reader link on an issue branch.

Live link replay and accessibility checks not run, assigned to Claude. Waiting for the live link replay and accessibility checks (Claude), as well as the unresolved overlap, proofs, source body review and global metadata timeout. No closure, merge or coverage.json edit.
