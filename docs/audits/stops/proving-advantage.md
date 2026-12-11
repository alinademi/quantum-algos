# How to prove a useful advantage (#40)

Audited main: `53617f0e5751bc717311773f355cad38493e850a`, checked 2026-12-04 (Vancouver). Issue #410.

**FIX (verification gates only).** No confirmed math, scope or implementation defect. #441 native/manual, full reference checker incomplete.

| Claim ID and location (src/content/stops/proving-advantage.mdx) | Status |
|---|---|
| PA1 L2–6,16,22,28 real meaningful problem, equal quality/input, strongest classical baseline, all cost and amortization | Method definition/source-verified Lanes §II and Hoefler; no fabricated empirical result. |
| PA2 L16,22,28 repeated independent/paired runs and uncertainty, no asymptotic inference | PROVEN bounded model below. Mean five with wide interval includes zero. |
| PA3 L28 Hoeffding 95% radius, bounded independent not necessarily identical, target average expectations | PROVEN derivation below. |
| PA4 L31–end fictional sample, interval/Guess and decimals | PROVEN numerical check 12 settings by bisection inversion of tail and independent bound; no real measurement. Prerequisites built. |

For X in [-10,10], let F(lambda)=ln E exp(lambda X), finite and twice differentiable. F'' is variance in tilted distribution on same bounded interval, <=20²/4 (variance minimized over centers, center at midpoint gives bound). Integrating from 0 twice gives E exp(lambda(X-EX))<=exp(lambda²20²/8). Independent X_i multiply moment bounds; Markov on exp(lambda sum centered), choose lambda=4h/20² for threshold mh, one-sided exponent -2mh²/20², both tails factor2. Solve 2 exp(-2mh²/400)=.05 -> h=20 sqrt(ln40/(2m)). Target (sum EX_i)/m, no identical distribution needed. Clipping to known [-10,10] remains coverage >=.95. Probability statement over repeated independent sample draws, not 95% posterior that fixed parameter is inside after seeing data. Use exact lab settings in independent script; fictional sample mean can be positive while lower endpoint <=0. Width shrinks as inverse sqrt(m), cannot alone establish scaling or real hardware benefit. Paired observations must be independent across pairs and bounded as claimed; common-mode within-pair correlation allowed.
Read 2026-12-04: Lanes et al. *A framework for quantum advantage* arXiv:2506.20658 preprint §II validation and separation criteria (exact paper title/version in fetched body); Hoefler, Häner, Troyer *Disentangling Hype from Practicality: On Realistically Achieving Quantum Advantage*, arXiv:2307.00523. No real benchmark data, no attribution of fictional savings to a device.


**Shared implementation evidence**: original lesson Mdx, matching simulator/test and shared MathLab/Guess inspected. [Batch 14 index](../batch-14.md) links the pinned reproducible check and logs for all 157 settings, 86 invalid inputs, 10 Guess keys, 80 browser visits, 240 depth renders, 416 option changes, 3268 baseline tests, 345-page build and sequential Astro check. Numerical decimals compared at half-last-place tolerance plus small floating tolerance; exact counts/support compared exactly. Browser automated results are not manual/native AT certification. Full reference command timed out (124), offline registry structure passed; source-specific access outcomes in batch evidence. Pre-work observer challenged assumptions; no self sign-off or coverage promotion.


## Follow-up under #519 and #526 (Claude, 2026-12-05)

Candidate: `main` at `02db55b`. Lesson changes since the audited main `53617f0`: none. Verdict: **PASS**, subject to the observer.

Every ledger row above was read again against the candidate lesson, simulator and test:
- PA1–PA4 stand. The lesson, simulator and test are unchanged since the audited main.
- Hoeffding's inequality and the radius 20√(ln 40/(2m)) are PROVEN above. Lanes et al. is marked as a 2025 preprint in the lesson; its §II criteria are SOURCE-VERIFIED (pp. 1–2).

**Sources.** All references this lesson uses are in the [batch 14 source manifest](../batch-14-sources.md) (lanes-2025-framework, hoefler-2023-disentangling): fetched logged out, HTTP 200, version, SHA-256, license and the locations checked. The full `--links` replay is recorded under [#523](../reference-links-523.md); none of its 5 environment-blocked links is used by this lesson.

**Gates on the candidate** (details in the [batch 14 index](../batch-14.md)): npm test, build and offline reference check; the independent checks of every lab setting, invalid input and the Guess key; browser checks at 320, 390, 768 and 1280 px; native screen reader and manual WCAG checks (#441).

**Correction after review (#530, 2026-12-05).** Row PA1 said every Scope item is covered; the observer found the kid level missed error-correction cost and reporting uncertainty (P2). #530 adds "Also count the extra work a quantum machine needs to catch and fix its own mistakes." and "Then say how sure you are.", and links Hoefler et al. (2023) at the engineer level. The native and manual checks were rerun on the changed lesson under #530.

## Coverage pin (Claude, 2026-12-06)

Reviewed revision of `proving-advantage` for [coverage.json](../coverage.json): `f0d29aa82480aeddd2c07936efbfb9a7cd927b5e`, the batch 14 candidate that passed the observer (#410). The inputs the checker tracks for this stop are the same there as on `main` at `1e5b8d3`, apart from this report (#542).

## Scoped refresh for #389 (Claude, 2026-12-11)

Reviewed revision of `proving-advantage` for [coverage.json](../coverage.json): `937de9e53e8674d279ec087ccc6af3248116c2bb`, the #389 candidate (issue branch `issue-389-dense-lab-config` merged with the main merge queue at `4b33b8e252ba243a87a86871de8ca37967633192`, which includes #384 and #385). The commit that adds this section changes only stop reports and coverage.json, so every other tracked input is the same there as at `937de9e53e8674d279ec087ccc6af3248116c2bb`. Earlier sections are kept.

- **Changed inputs:** `src/lib/guess.ts` (`makeGuess` also rejects non-string or holed choices and choices that look the same after trimming and joining spaces), `src/lib/lab-model.ts` (`validLabModels` rejects holed model lists), `src/lib/sims/math-lab.ts` (`defaults` and `runMathLab` reject non-array or holed controls, options and result rows, and options without a label), and their tests `guess.test.ts`, `lab-model.test.ts` and `math-lab.test.ts`. Snapshot diff of the checker inputs between `4b33b8e252ba243a87a86871de8ca37967633192` and `937de9e53e8674d279ec087ccc6af3248116c2bb`: those six paths, apart from this report.
- **Why it can matter:** this stop's page runs `makeGuess` (Guess), `validLabModels` (Lab badge) and `defaults` and `runMathLab` (MathLab) at build time or in the browser. The new checks only add reasons to reject a malformed author configuration (and reword the options error); they do not change any value returned for an accepted configuration.
- **Before and after:** with [385-reviewed-labs.mjs](../repairs/385-reviewed-labs.mjs) on `4b33b8e252ba243a87a86871de8ca37967633192` (before) and `937de9e53e8674d279ec087ccc6af3248116c2bb` (after): the Guess passes `makeGuess` with the same question, choices, answer 1 and why; the Lab model "Math calculation" passes `validLabModels`; `defaults` gives the same starting values; all 12 settings of m (4 options), mean (3 options) return the same rows and screen-reader sentence; the 5 invalid-input cases (extra key, each missing key, each unlisted value) give the same errors and shown messages. The full outputs for all 20 reviewed stops are byte-identical (SHA-256 `cf31d13022ed5af3922956c723649a47550dabf77c0ef1cab4b014c522e0dad5`, the same file as [385-reviewed-labs.json.gz](../repairs/385-reviewed-labs.json.gz)).
- **Claims:** no lesson text, simulator, Guess or lab input of this stop changed, so every claim in the review above is unchanged.
- **Tests on the candidate:** `npm test` 3333/3333; focused (`guess`, `lab-model`, `math-lab`, `math-lab-loader` and the 20 reviewed stop tests) 74/74.
- **Review:** the independent observer reviews this evidence and the candidate before this record counts as reviewed.
