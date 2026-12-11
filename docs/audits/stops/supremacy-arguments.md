# Why sampling is hard classically (#33)

Audited main: `53617f0e5751bc717311773f355cad38493e850a`, checked 2026-12-04 (Vancouver). Issue #410.

**FIX.** P2 #444; residual precise proof #437; native/manual #441.

| Claim ID and location (src/content/stops/supremacy-arguments.mdx) | Status and evidence |
|---|---|
| SA1 L2–6,16,22,28 classical exact vs approximate sampling, hardness evidence conditional on PH | PROVEN conditional exact reduction below; kid score that "cannot be faked" conflicts with spoofing example (P2). |
| SA2 L22,28 permanent, worst-case, approximate counting/average-case and anticoncentration assumptions | PROVEN scoped exact result; approximate result conditional on robust average-case hardness, not a theorem for all TV. |
| SA3 L28 BFNV theta-perturbed truncated ensemble, #P hardness | SOURCE-VERIFIED Thm1; exact truncated only, untruncated Haar perturbation close in TV, architecture assumptions omitted (P2 #444). Finite encoding and correlated interpolation oracle argument not fully independently closed (#437). |
| SA4 L22,28 XEB, TV and same score different q | PROVEN rational example below; 3 settings and Guess. |
| SA5 L28 BCG shallow XEB; Pan 53q 20 cycles, about 1M at .0037 in 15h 512 GPUs | SOURCE-VERIFIED BCG Thm1.1 and Pan Eq2/Fig2/4; BCG full moment proof residual #437. Pan .0037 is estimated state fidelity, not XEB or TV; distinguish (P2). |
| SA6 L28 Aharonov noisy sampler | PROVEN scoped Pauli truncation argument in noise-limits ledger #36; anticoncentration, constant noise, fraction of circuits. |
| SA7 L31–end prereqs, lab and rounding | Honest finite example, no hardware; RCS/boson sampling/ECT bridges built. |

Boson amplitudes expand product of creators; collision-free coefficient is sum over all permutations of products of U entries, i.e. permanent. Embed rational X/s contraction as block of a unitary by completing isometry [X/s; sqrt(I-X†X/s²)]. Exact sampler then gives seed-count estimate of |per X|²/s^(2n) with NP hashes, as in #29. For signed square, recursively compute nonzero minor K (find a matching first), per(X-rE11)=P-rK; approximate magnitude² within constant factor, search a constant grid over a containing interval and shrink radius by factor 2 using certified sqrt upper bound, O(poly(n)) stages until rK within 1/2 of integer P. Rational outward rounding and polynomial bit precision suffice (per <=n! M^n). Verified pinned batch-12.md permanent gadget recurrence/minors and Toda closure; those exact results imply PH collapse in ideal all-instance sampling model, not TV approximation. For average TV error epsilon, uniform output x expected |p(x)-q(x)| <=2epsilon/D, Markov limits bad fraction. Anticoncentration via Paley-Zygmund requires bounded second moment E[p²]<=C/D², gives P(p>=alpha/D)>=(1-alpha)²/C. Approx count q then yields relative approximation on some fraction only, requiring appropriate robust average-case hardness. Worst-case hardness and anticoncentration separately do not imply it.

BFNV: each gate perturbation via exp(-i theta h) truncated at degree K, amplitude degree <=mK, squared degree <=2mK; Taylor tail and telescoping norms for bounded h make exp-small difference for polynomial K. Haar fixed-dimensional eigenangle density is smooth with bounded Jacobian on bounded eigenangle domain, so shrinking angles by 1-theta changes joint density in L1 by O(theta); total m-gate TV <=O(m theta). This concerns actual untruncated gates, not Taylor matrices. Berlekamp-Welch: solve Q(z_i)=y_i E(z_i) with deg E<=e, deg Q<=d+e; Q-Ep has >=N-e roots so identically zero if N>d+2e. Thus exact polynomial recovery with sufficient correct values. Full finite-precision implementation and success averaging over correlated theta remains #437, not claimed independently proven. Theorem 1 assumes hard architecture/ worst-case precision and states exact truncated probabilities on 8/9 perturbed instances.

XEB=4 p·q-1 for p=(.4,.3,.2,.1); sum p_i²=.30, so ideal score .20. The toy alternate q changes TV while preserving dot product (independent rational checks in batch script); uniform q gives score 0 and TV .2. More generally nonzero perturbation in kernel of both 1 and p leaves score unchanged for interior q. No single moment guarantees distribution. Pan Eq2 estimates fidelity 2^-8 * .9565≈.003736 with chosen contraction path selection, roughly 2^20 uncorrelated samples using 512 NVIDIA V100 GPUs for 15h (7680 GPU-hours); not matched ideal sampler or TV bound. BCG light cones compute marginal correlations and can improve XEB without strong sampling guarantee. Do not infer present-day best hardware runtime from either dated result.

Primary bodies checked 2026-12-04: Aaronson–Arkhipov arXiv:1011.3245 Thms 1,26–28; Bouland et al. *On the complexity and verification of quantum random circuit sampling* arXiv:1803.04402 Thm1; Barak–Chou–Gao arXiv:2005.02421 Thm1.1; Pan–Chen–Zhang arXiv:2111.03011 Eq2 & figures; Harrow–Montanaro arXiv:1809.07442; Hangleiter–Eisert arXiv:2206.04079; Aharonov et al. arXiv:2211.03999v1 Thm1. No claim that an exact ideal sampler is currently available.


**Shared implementation evidence**: original lesson Mdx, matching simulator/test and shared MathLab/Guess inspected. [Batch 14 index](../batch-14.md) links the pinned reproducible check and logs for all 157 settings, 86 invalid inputs, 10 Guess keys, 80 browser visits, 240 depth renders, 416 option changes, 3268 baseline tests, 345-page build and sequential Astro check. Numerical decimals compared at half-last-place tolerance plus small floating tolerance; exact counts/support compared exactly. Browser automated results are not manual/native AT certification. Full reference command timed out (124), offline registry structure passed; source-specific access outcomes in batch evidence. Pre-work observer challenged assumptions; no self sign-off or coverage promotion.


## Follow-up under #519 and #526 (Claude, 2026-12-05)

Candidate: `main` at `02db55b`. Lesson changes since the audited main `53617f0`: #444 (score, fidelity and total variation; truncated ensemble) and #527 (theorem locations). Verdict: **PASS**, subject to the observer.

Every ledger row above was read again against the candidate lesson, simulator and test:
- Reported research theorems (#526), SOURCE-VERIFIED: Aaronson–Arkhipov Theorem 1 (p. 5); Bouland–Fefferman–Nirkhe–Vazirani Theorem 1 ([R1](../batch-14-residuals.md)); Barak–Chou–Gao Theorem 1.1 ([R2](../batch-14-residuals.md)); Aharonov et al. Theorem 1 (p. 2).
- Pan–Chen–Zhang's experimental numbers (fidelity about 0.0037, Eq. (2); 512 V100 GPUs; 15 hours) are SOURCE-VERIFIED against the paper body.
- The lesson's own XEB and total-variation example (both scores 0.2, distance 0.2) is PROVEN in the ledger above; the lab rows are checked by the independent script.

**Sources.** All references this lesson uses are in the [batch 14 source manifest](../batch-14-sources.md) (aaronson-2013-linear-optics, hangleiter-2023-sampling, bouland-2019-rcs, harrow-2018-supremacy, barak-2020-spoofing, pan-2022-sycamore, aharonov-2022-noisyrcs): fetched logged out, HTTP 200, version, SHA-256, license and the locations checked. The full `--links` replay is recorded under [#523](../reference-links-523.md); none of its 5 environment-blocked links is used by this lesson.

**Gates on the candidate** (details in the [batch 14 index](../batch-14.md)): npm test, build and offline reference check; the independent checks of every lab setting, invalid input and the Guess key; browser checks at 320, 390, 768 and 1280 px; native screen reader and manual WCAG checks (#441).

## Coverage pin (Claude, 2026-12-06)

Reviewed revision of `supremacy-arguments` for [coverage.json](../coverage.json): `f0d29aa82480aeddd2c07936efbfb9a7cd927b5e`, the batch 14 candidate that passed the observer (#410). The inputs the checker tracks for this stop are the same there as on `main` at `1e5b8d3`, apart from this report (#542).

## Scoped refresh for #389 (Claude, 2026-12-11)

Reviewed revision of `supremacy-arguments` for [coverage.json](../coverage.json): `937de9e53e8674d279ec087ccc6af3248116c2bb`, the #389 candidate (issue branch `issue-389-dense-lab-config` merged with the main merge queue at `4b33b8e252ba243a87a86871de8ca37967633192`, which includes #384 and #385). The commit that adds this section changes only stop reports and coverage.json, so every other tracked input is the same there as at `937de9e53e8674d279ec087ccc6af3248116c2bb`. Earlier sections are kept.

- **Changed inputs:** `src/lib/guess.ts` (`makeGuess` also rejects non-string or holed choices and choices that look the same after trimming and joining spaces), `src/lib/lab-model.ts` (`validLabModels` rejects holed model lists), `src/lib/sims/math-lab.ts` (`defaults` and `runMathLab` reject non-array or holed controls, options and result rows, and options without a label), and their tests `guess.test.ts`, `lab-model.test.ts` and `math-lab.test.ts`. Snapshot diff of the checker inputs between `4b33b8e252ba243a87a86871de8ca37967633192` and `937de9e53e8674d279ec087ccc6af3248116c2bb`: those six paths, apart from this report.
- **Why it can matter:** this stop's page runs `makeGuess` (Guess), `validLabModels` (Lab badge) and `defaults` and `runMathLab` (MathLab) at build time or in the browser. The new checks only add reasons to reject a malformed author configuration (and reword the options error); they do not change any value returned for an accepted configuration.
- **Before and after:** with [385-reviewed-labs.mjs](../repairs/385-reviewed-labs.mjs) on `4b33b8e252ba243a87a86871de8ca37967633192` (before) and `937de9e53e8674d279ec087ccc6af3248116c2bb` (after): the Guess passes `makeGuess` with the same question, choices, answer 1 and why; the Lab model "Math calculation" passes `validLabModels`; `defaults` gives the same starting values; all 3 settings of q (3 options) return the same rows and screen-reader sentence; the 3 invalid-input cases (extra key, each missing key, each unlisted value) give the same errors and shown messages. The full outputs for all 20 reviewed stops are byte-identical (SHA-256 `cf31d13022ed5af3922956c723649a47550dabf77c0ef1cab4b014c522e0dad5`, the same file as [385-reviewed-labs.json.gz](../repairs/385-reviewed-labs.json.gz)).
- **Claims:** no lesson text, simulator, Guess or lab input of this stop changed, so every claim in the review above is unchanged.
- **Tests on the candidate:** `npm test` 3333/3333; focused (`guess`, `lab-model`, `math-lab`, `math-lab-loader` and the 20 reviewed stop tests) 74/74.
- **Review:** the independent observer reviews this evidence and the candidate before this record counts as reviewed.
