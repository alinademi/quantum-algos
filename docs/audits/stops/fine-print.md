# The fine print of speedup (#38)

Audited main: `53617f0e5751bc717311773f355cad38493e850a`, checked 2026-12-04 (Vancouver). Issue #410.

**FIX (verification gates only).** No confirmed mathematics or implementation defect. Native/manual #441, full reference checker incomplete.

| Claim ID and location (src/content/stops/fine-print.mdx) | Status |
|---|---|
| FP1 L2–6,16,22,28 matched access/output/accuracy, overhead and repetitions | PROVEN cost arithmetic conditional on model, no actual runtime. |
| FP2 L22,28 search Θ(N), Θ(sqrt N), data loading and output | PROVEN query argument below; not wall-clock. |
| FP3 L22,28 example 256 vs 16 at q=20, setup100, asymptotic/finite caveat, dequantization | PROVEN proxy and general counterexample; SQ dependency #37. |
| FP4 L28 170us/Toffoli, 17ms 100-Toffoli call, 33ns, ~5e5, crossover 2.4h or ~year | SOURCE-VERIFIED Babbush Eqs6–10 Table I and p5; independent recomputation below; estimates not real times. |
| FP5 L31–end lab model, Guess | PROVEN 60 menu settings via independent BigInt cost calc; equal/tie branch, default independently checked. Built prerequisites and not-shown disclosures accurate. |

For unique marked unstructured Boolean search, random hidden location: q classical queries hit with probability <=q/N; even final guess adds 1/N, so Ω(N) worst-case bounded-error; checking all gives upper bound. Quantum Grover rotates in 2D by angle 2theta, sin theta=1/sqrt(N); choose O(sqrt N) iterations to approach marked state. Lower bound hybrid: replace all-zero oracle with oracle marking i. Sum squared distances of states over i bounded by 4q², via telescoping hybrid and Cauchy-Schwarz using sum_i ||projection_i psi||²=1 each step. Distinguish marked i from zero or output i with constant success for most i requires sum Ω(N), q=Ω(sqrt N). Promise decision/search model and coherent access retained. Full arbitrary amplitude vector has D components, outputting them takes at least order D output slots; this is not a tomography lower bound for every observable. Matched SQ access may remove some input-size savings, not all (#37).
Proxy C_C=N+r, C_Q=s+q sqrt(N)+r; difference C_C-C_Q=N-s-q sqrt(N), compare in common units. N=256=16², q=20 gives 320>256; s=100 gives 420; readout cancels here only because equal. Even exponential asymptotic improvement can lose any given finite comparison for large setup constants.
Original Babbush et al. *Focus beyond Quadratic Speedups for Error-Corrected Quantum Advantage*, arXiv:2011.04149v2 pp3–6 Eqs6–10 and Table I, read 2026-12-04. In model ~30 distillation stages times 5.5 surface-code cycles of ~1us gives ~165us rounded ~170us per logical Toffoli. 100×170us=17ms vs 33ns ratio 515151.5. For ideal quadratic call scaling c_c N=c_q sqrt N, equal time c_q²/c_c: (.017)²/(33e-9)=8757.6s=2.43h. Parallel C classical cores with perfect linear speedup replaces c_c by c_c/C, multiplying crossover time by C; 3000 gives ~304 days, rounded model table ~320 days/about year. Assumptions explicitly dated and not universal; no empirical claim. Aaronson *Read the fine print*, free author PDF; Hoefler–Häner–Troyer arXiv:2307.00523 body, checked same date; no claim of exhaustive current baseline ranking.


**Shared implementation evidence**: original lesson Mdx, matching simulator/test and shared MathLab/Guess inspected. [Batch 14 index](../batch-14.md) links the pinned reproducible check and logs for all 157 settings, 86 invalid inputs, 10 Guess keys, 80 browser visits, 240 depth renders, 416 option changes, 3268 baseline tests, 345-page build and sequential Astro check. Numerical decimals compared at half-last-place tolerance plus small floating tolerance; exact counts/support compared exactly. Browser automated results are not manual/native AT certification. Full reference command timed out (124), offline registry structure passed; source-specific access outcomes in batch evidence. Pre-work observer challenged assumptions; no self sign-off or coverage promotion.


## Follow-up under #519 and #526 (Claude, 2026-12-05)

Candidate: `main` at `02db55b`. Lesson changes since the audited main `53617f0`: none. Verdict: **PASS**, subject to the observer.

Every ledger row above was read again against the candidate lesson, simulator and test:
- FP1–FP5 stand. The lesson, simulator and test are unchanged since the audited main.
- Babbush et al. numbers (Eqs. (6–10), pp. 3–4; Table I, p. 6; crossover, p. 5) are SOURCE-VERIFIED and recomputed above (170 μs × 100 = 17 ms; 17 ms / 33 ns ≈ 5.2 × 10⁵; (0.017 s)² / 33 ns ≈ 2.4 hours).

**Sources.** All references this lesson uses are in the [batch 14 source manifest](../batch-14-sources.md) (aaronson-2015-fineprint, hoefler-2023-disentangling, dalzell-2023-survey, babbush-2021-quadratic): fetched logged out, HTTP 200, version, SHA-256, license and the locations checked. The full `--links` replay is recorded under [#523](../reference-links-523.md); none of its 5 environment-blocked links is used by this lesson.

**Gates on the candidate** (details in the [batch 14 index](../batch-14.md)): npm test, build and offline reference check; the independent checks of every lab setting, invalid input and the Guess key; browser checks at 320, 390, 768 and 1280 px; native screen reader and manual WCAG checks (#441).

**Correction (#530, 2026-12-05).** In the Babbush paragraph above, "rounded model table ~320 days" is wrong: 320 days is the table's simulated-annealing entry at S = 1. Scaling 2.4 hours by 3000 cores gives about 304 days; the paper's text (p. 5) says one year, as the lesson does. #530 also makes the lab's notShown name the cost model (abstract call units, not time) and gives the reason for 20 units per quantum check at the student level.

## Coverage pin (Claude, 2026-12-06)

Reviewed revision of `fine-print` for [coverage.json](../coverage.json): `f0d29aa82480aeddd2c07936efbfb9a7cd927b5e`, the batch 14 candidate that passed the observer (#410). The inputs the checker tracks for this stop are the same there as on `main` at `1e5b8d3`, apart from this report (#542).

## Scoped refresh for #389 (Claude, 2026-12-11)

Reviewed revision of `fine-print` for [coverage.json](../coverage.json): `937de9e53e8674d279ec087ccc6af3248116c2bb`, the #389 candidate (issue branch `issue-389-dense-lab-config` merged with the main merge queue at `4b33b8e252ba243a87a86871de8ca37967633192`, which includes #384 and #385). The commit that adds this section changes only stop reports and coverage.json, so every other tracked input is the same there as at `937de9e53e8674d279ec087ccc6af3248116c2bb`. Earlier sections are kept.

- **Changed inputs:** `src/lib/guess.ts` (`makeGuess` also rejects non-string or holed choices and choices that look the same after trimming and joining spaces), `src/lib/lab-model.ts` (`validLabModels` rejects holed model lists), `src/lib/sims/math-lab.ts` (`defaults` and `runMathLab` reject non-array or holed controls, options and result rows, and options without a label), and their tests `guess.test.ts`, `lab-model.test.ts` and `math-lab.test.ts`. Snapshot diff of the checker inputs between `4b33b8e252ba243a87a86871de8ca37967633192` and `937de9e53e8674d279ec087ccc6af3248116c2bb`: those six paths, apart from this report.
- **Why it can matter:** this stop's page runs `makeGuess` (Guess), `validLabModels` (Lab badge) and `defaults` and `runMathLab` (MathLab) at build time or in the browser. The new checks only add reasons to reject a malformed author configuration (and reword the options error); they do not change any value returned for an accepted configuration.
- **Before and after:** with [385-reviewed-labs.mjs](../repairs/385-reviewed-labs.mjs) on `4b33b8e252ba243a87a86871de8ca37967633192` (before) and `937de9e53e8674d279ec087ccc6af3248116c2bb` (after): the Guess passes `makeGuess` with the same question, choices, answer 1 and why; the Lab model "Resource model" passes `validLabModels`; `defaults` gives the same starting values; all 60 settings of n (4 options), setup (3 options), q (5 options) return the same rows and screen-reader sentence; the 7 invalid-input cases (extra key, each missing key, each unlisted value) give the same errors and shown messages. The full outputs for all 20 reviewed stops are byte-identical (SHA-256 `cf31d13022ed5af3922956c723649a47550dabf77c0ef1cab4b014c522e0dad5`, the same file as [385-reviewed-labs.json.gz](../repairs/385-reviewed-labs.json.gz)).
- **Claims:** no lesson text, simulator, Guess or lab input of this stop changed, so every claim in the review above is unchanged.
- **Tests on the candidate:** `npm test` 3333/3333; focused (`guess`, `lab-model`, `math-lab`, `math-lab-loader` and the 20 reviewed stop tests) 74/74.
- **Review:** the independent observer reviews this evidence and the candidate before this record counts as reviewed.
