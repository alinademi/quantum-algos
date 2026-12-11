# Proofs of quantumness (#34)

Audited main: `53617f0e5751bc717311773f355cad38493e850a`, checked 2026-12-04 (Vancouver). Issue #410.

**FIX.** P2 #439; residual reduction #437; native/manual #441.

| Claim ID and pinned location (src/content/stops/proofs-of-quantumness.mdx) | Status and evidence |
|---|---|
| PQ1 L2–6,16,22,28 protocol tests ability not every output, honest completeness and computational soundness | Definition checked; conditional proof below. |
| PQ2 L22,28 claw inputs, quantum superposition, preimage/equation tests | P2 #439: individual preimage easy; hard find both for same commitment. Ideal exact pair differs from noisy NTCF. PROVEN ideal parity derivation. |
| PQ3 L22,28 adaptive hardcore equation, validity good d, negligible bias and rewind | PROVEN implication from explicit AHB hypothesis. SOURCE-VERIFIED Brakerski Def3.1(4), Eq14, §4.4; underlying LWE construction reduction remains #437. |
| PQ4 L16,22,28 Yamakawa–Zhandry random oracle | SOURCE-VERIFIED Thm1.2/Remark1; specify uniform vs nonuniform challenge, concrete hashes not unconditional. Full code/list-recovery reduction #437. |
| PQ5 L22,28,31–end toy binary parity, lab/Guess/prereqs | PROVEN enumeration 8 settings. 0011 xor 1010=1001, dot 1000=1. Shor built. |

For an ideal claw postselected on y, state (|0,J(x0)>+|1,J(x1)>)/sqrt2. Hadamards produce (c,d) amplitude proportional to (-1)^(d·J(x0))+(-1)^(c+d·J(x1)); it is zero unless c=d·(J(x0) xor J(x1)). For valid d the check follows. In the noisy trapdoor family, distribution overlap is needed: inner product of square-root probability amplitude vectors 1 minus squared Hellinger distance, hence negligible statistical/trace error under the stated closeness property. The exact pair is idealized, not security proof. Good-set property ensures negligible honest rejection in addition to correctness. Individual (b,x) can be chosen then evaluated; simultaneous claw finding is the hard demand.

Let S,T indicate classical rewind success for preimage/equation tests for the same commitment, using common commitment tape and independently sampled response tapes. AHB states P(valid and correct)-P(valid and flipped) has negligible absolute value for any efficient tuple generator with one valid preimage and allowed d. Rewind generator yields P(S∩T)<=1/2+negl since the two disjoint probabilities sum <=1. Using P(S)+P(T)=P(S∪T)+P(S∩T)<=3/2+negl, uniform challenge succeeds <=3/4+negl. Not a half bound on entire protocol, and not an unconditional theorem. Need AHB against the adaptive tuple generator; plain unpredictability for a random d would not suffice. Yamakawa–Zhandry relative random-oracle separation uses a uniform noninteractive relation prover; nonuniform setting requires extra random challenge (Remark1). LWE and random-oracle reductions are different security models; full NTCF construction and YZ code/list-recovery proof not reconstructed and remain in #437.

Primary bodies read 2026-12-04: Brakerski et al. *A Cryptographic Test of Quantumness and Certifiable Randomness from a Single Quantum Device*, arXiv:1804.00640v4 pp18,22, Fig1 and §4.4; Yamakawa–Zhandry *Verifiable Quantum Advantage without Structure*, arXiv:2204.02063 Thm1.2, Remark1. No claim of actual security from the parity toy.


**Shared implementation evidence**: original lesson Mdx, matching simulator/test and shared MathLab/Guess inspected. [Batch 14 index](../batch-14.md) links the pinned reproducible check and logs for all 157 settings, 86 invalid inputs, 10 Guess keys, 80 browser visits, 240 depth renders, 416 option changes, 3268 baseline tests, 345-page build and sequential Astro check. Numerical decimals compared at half-last-place tolerance plus small floating tolerance; exact counts/support compared exactly. Browser automated results are not manual/native AT certification. Full reference command timed out (124), offline registry structure passed; source-specific access outcomes in batch evidence. Pre-work observer challenged assumptions; no self sign-off or coverage promotion.


## Follow-up under #519 and #526 (Claude, 2026-12-05)

Candidate: `main` at `02db55b`. Lesson changes since the audited main `53617f0`: #439 (claws, idealized parity test, single-challenge soundness). Verdict: **PASS**, subject to the observer.

Every ledger row above was read again against the candidate lesson, simulator and test:
- Reported research theorems (#526), SOURCE-VERIFIED: Brakerski et al. adaptive hardcore bit, Definition 3.1(4), Eq. (14) and §4.4 ([R3](../batch-14-residuals.md)); Yamakawa–Zhandry Theorem 1.2 and Remark 1 ([R4](../batch-14-residuals.md)).
- The single-challenge classical bound 3/4 + negl is PROVEN ([P1](../batch-14-residuals.md)), conditional on quantum-hard LWE.
- The toy parity (0011 ⊕ 1010 = 1001; d = 1000 gives 1) and every lab row are PROVEN by direct computation and the independent script.

**Sources.** All references this lesson uses are in the [batch 14 source manifest](../batch-14-sources.md) (brakerski-2021-quantumness, yamakawa-2022-verifiable): fetched logged out, HTTP 200, version, SHA-256, license and the locations checked. The full `--links` replay is recorded under [#523](../reference-links-523.md); none of its 5 environment-blocked links is used by this lesson.

**Gates on the candidate** (details in the [batch 14 index](../batch-14.md)): npm test, build and offline reference check; the independent checks of every lab setting, invalid input and the Guess key; browser checks at 320, 390, 768 and 1280 px; native screen reader and manual WCAG checks (#441).

## Coverage pin (Claude, 2026-12-06)

Reviewed revision of `proofs-of-quantumness` for [coverage.json](../coverage.json): `f0d29aa82480aeddd2c07936efbfb9a7cd927b5e`, the batch 14 candidate that passed the observer (#410). The inputs the checker tracks for this stop are the same there as on `main` at `1e5b8d3`, apart from this report (#542).

## Scoped refresh for #389 (Claude, 2026-12-11)

Reviewed revision of `proofs-of-quantumness` for [coverage.json](../coverage.json): `937de9e53e8674d279ec087ccc6af3248116c2bb`, the #389 candidate (issue branch `issue-389-dense-lab-config` merged with the main merge queue at `4b33b8e252ba243a87a86871de8ca37967633192`, which includes #384 and #385). The commit that adds this section changes only stop reports and coverage.json, so every other tracked input is the same there as at `937de9e53e8674d279ec087ccc6af3248116c2bb`. Earlier sections are kept.

- **Changed inputs:** `src/lib/guess.ts` (`makeGuess` also rejects non-string or holed choices and choices that look the same after trimming and joining spaces), `src/lib/lab-model.ts` (`validLabModels` rejects holed model lists), `src/lib/sims/math-lab.ts` (`defaults` and `runMathLab` reject non-array or holed controls, options and result rows, and options without a label), and their tests `guess.test.ts`, `lab-model.test.ts` and `math-lab.test.ts`. Snapshot diff of the checker inputs between `4b33b8e252ba243a87a86871de8ca37967633192` and `937de9e53e8674d279ec087ccc6af3248116c2bb`: those six paths, apart from this report.
- **Why it can matter:** this stop's page runs `makeGuess` (Guess), `validLabModels` (Lab badge) and `defaults` and `runMathLab` (MathLab) at build time or in the browser. The new checks only add reasons to reject a malformed author configuration (and reword the options error); they do not change any value returned for an accepted configuration.
- **Before and after:** with [385-reviewed-labs.mjs](../repairs/385-reviewed-labs.mjs) on `4b33b8e252ba243a87a86871de8ca37967633192` (before) and `937de9e53e8674d279ec087ccc6af3248116c2bb` (after): the Guess passes `makeGuess` with the same question, choices, answer 1 and why; the Lab model "Classical demo" passes `validLabModels`; `defaults` gives the same starting values; all 8 settings of pair (2 options), d (4 options) return the same rows and screen-reader sentence; the 5 invalid-input cases (extra key, each missing key, each unlisted value) give the same errors and shown messages. The full outputs for all 20 reviewed stops are byte-identical (SHA-256 `cf31d13022ed5af3922956c723649a47550dabf77c0ef1cab4b014c522e0dad5`, the same file as [385-reviewed-labs.json.gz](../repairs/385-reviewed-labs.json.gz)).
- **Claims:** no lesson text, simulator, Guess or lab input of this stop changed, so every claim in the review above is unchanged.
- **Tests on the candidate:** `npm test` 3333/3333; focused (`guess`, `lab-model`, `math-lab`, `math-lab-loader` and the 20 reviewed stop tests) 74/74.
- **Review:** the independent observer reviews this evidence and the candidate before this record counts as reviewed.
