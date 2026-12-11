# Shannon entropy (#43, batch 15)
Base 0c3830f1f6071d7ce98d86317d57f4be246f0bbd; 2026-12-04. Curriculum 298 Needs probability,powers-and-logs both built and linked. Location src/content/stops/shannon-entropy.mdx at base; sim/test src/lib/sims/shannon-entropy{,.test}.ts, MathLab/Guess/Depth. Observer challenged exact code lengths and known-count exception.
| Claim / location | Evidence |
|---|---|
| 2–6,16,26–38,50–56: surprise −log₂p, expected entropy, zero convention, support upper bound | PROVEN A |
| 3,18,40–42,58–70: prefix and uniquely-decodable binary lower bound, achievable H≤L*≤LS<H+1 | PROVEN B,C; finite known support, at least two positive symbols |
| 6,16–20,34–42,70: fair/biased/certain sources, exact 7/4 code, biased one-bit word, predictable balanced stream | PROVEN D; independent draws for source entropy rate |
| 20,42,72: independent block code approach H, known count for empty word, headers/error excluded | PROVEN C,D |
| 20,44,74: measurement outcome distribution classical, not quantum state entropy | PROVEN definition and Bell counterexample #41 |
| 72,78–81: exact integer weights and numeric logs, not an encoder or optimal code | 28/28 independent code enumeration, Guess 1.75 |
## A. Definitions and extremal bounds
Shannon entropy is expected bits of surprise (definition). p=1 gives 0, p=1/8 gives 3; p↓0 gives p log p→0. Nonnegative; zero only for a point mass. For q uniform on positive support m, KL(p||q)=log₂m−H≥0 by Jensen −Σp log(q/p)≥−logΣq=0, equality only p=q. Fixed balanced alphabet says nothing about dependence: initial random offset of alternating deterministic stream gives at most one bit in any n-block, rate zero; predetermined alternating stream has zero even initially.
## B. Lower bound
Concatenate n codewords of uniquely decodable binary code with finite length range ℓmin to ℓmax; distinct sequences give distinct strings. For each total length k, number N_k≤2^k. Thus K^n=(Σ2^-ℓ)^n=ΣN_k2^-k≤n(ℓmax−ℓmin)+1, nth root gives K≤1. With q=2^-ℓ/K, L−H=D(p||q)−log₂K≥0 (A); equality iff K=1 and p=q. Codeword integer lengths, no empty codeword when >1 positive symbol.
## C. Constructive upper bound, block coding
Sort by decreasing p. Let ℓ=ceil(−log₂p), take first ℓ binary digits of cumulative previous mass (floor(cum*2^ℓ), padded). Later cumulative mass differs ≥p≥2^-ℓ so cannot be in same dyadic interval; lengths nondecrease, hence no prefix conflicts. Unique parse. ℓ between −log p and −log p+1 strict upper, weighted mean gives H≤L*≤LS<H+1. Minimum exists by finiteness of lengths for any bounded mean (p_min>0). I.i.d. block masses multiply, entropy nH by expanding logarithm. Code blocks with same construction: rate H≤LS,n/n<H+1/n, no lost block. For one possible word known count suffices for empty input; without count cannot uniquely decode repetition. Code rules known, no noise/header cost.
## D. Worked values and lab
p=(1/2,1/4,1/8,1/8), words 0,10,110,111; K=1, mean H=7/4. For p=.75,.25 H≈.811278124; both code lengths at least 1, binary symbols achieve 1. Fair code H=1. Independent integer frequency enumeration of all 28 menus (all block strings, rational weighted means, exact prefix and Kraft checks, exact codeword values and 6-digit entropy tolerance 5.1e-7); invalid menus and Guess verified. No claims of simulation of noise/measurements.
## Sources/gates
Shannon, A Mathematical Theory of Communication, BSTJ 27 (1948), Harvard original scan PDF p17 §§9–10; MIT OCW 6.050J 2008 ch5 §§5.6–5.7 PDF p7; Duchi 2023 Stats 311 §2.4.2 Thms 2.4.2/2.4.3 p36. Retrieved and read primary/authoritative bodies, scope picks rows1670–1672 HTTP 200. No lesson scientific finding. All baseline real-browser depth visits at 4 widths both themes, no console or layout errors, automatic checks; #411 full logs. Native/manual #475, #7 and #9 open. Scientific scope supported; release HOLD pending gates; no self-approval.


## Follow-up under #519 and #526 (Claude, 2026-12-05)

Candidate: `main` at `c93452b`. Lesson changes since the audited main `0c3830f`: none. Verdict: **PASS**, subject to the observer.

Every ledger row above was read again against the candidate lesson, simulator and test:
- All rows stand; the lesson, simulator and test are unchanged since the audited main. The source-coding bounds and the worked codes are PROVEN above; Shannon §§9–10 and Duchi Theorems 2.4.2–2.4.3 match.

**Sources.** All references this lesson uses are in the [batch 15 source manifest](../batch-15-sources.md) (ocw-2008-entropy, duchi-2023-information, shannon-1948-communication): fetched logged out, HTTP 200, version, SHA-256, license and the locations checked. The full `--links` replay is recorded under [#523](../reference-links-523.md); none of its 5 environment-blocked links is used by this lesson.

**Gates on the candidate** (details in the [batch 15 index](../batch-15.md)): npm test, build and offline reference check; the independent checks of every lab setting, invalid input and the Guess key; browser checks at 320, 390, 768 and 1280 px; native screen reader and manual WCAG checks (#475).

## Coverage pin (Claude, 2026-12-06)

Reviewed revision of `shannon-entropy` for [coverage.json](../coverage.json): `eefefc765dc154f65a3e88c5f9357b238f1789dc`, the batch 15 candidate that passed the observer (#411). The inputs the checker tracks for this stop are the same there as on `main` at `1e5b8d3`, apart from this report (#542).

## Scoped refresh for #389 (Claude, 2026-12-11)

Reviewed revision of `shannon-entropy` for [coverage.json](../coverage.json): `937de9e53e8674d279ec087ccc6af3248116c2bb`, the #389 candidate (issue branch `issue-389-dense-lab-config` merged with the main merge queue at `4b33b8e252ba243a87a86871de8ca37967633192`, which includes #384 and #385). The commit that adds this section changes only stop reports and coverage.json, so every other tracked input is the same there as at `937de9e53e8674d279ec087ccc6af3248116c2bb`. Earlier sections are kept.

- **Changed inputs:** `src/lib/guess.ts` (`makeGuess` also rejects non-string or holed choices and choices that look the same after trimming and joining spaces), `src/lib/lab-model.ts` (`validLabModels` rejects holed model lists), `src/lib/sims/math-lab.ts` (`defaults` and `runMathLab` reject non-array or holed controls, options and result rows, and options without a label), and their tests `guess.test.ts`, `lab-model.test.ts` and `math-lab.test.ts`. Snapshot diff of the checker inputs between `4b33b8e252ba243a87a86871de8ca37967633192` and `937de9e53e8674d279ec087ccc6af3248116c2bb`: those six paths, apart from this report.
- **Why it can matter:** this stop's page runs `makeGuess` (Guess), `validLabModels` (Lab badge) and `defaults` and `runMathLab` (MathLab) at build time or in the browser. The new checks only add reasons to reject a malformed author configuration (and reword the options error); they do not change any value returned for an accepted configuration.
- **Before and after:** with [385-reviewed-labs.mjs](../repairs/385-reviewed-labs.mjs) on `4b33b8e252ba243a87a86871de8ca37967633192` (before) and `937de9e53e8674d279ec087ccc6af3248116c2bb` (after): the Guess passes `makeGuess` with the same question, choices, answer 1 and why; the Lab model "Math calculation" passes `validLabModels`; `defaults` gives the same starting values; all 28 settings of source (7 options), block (4 options) return the same rows and screen-reader sentence; the 5 invalid-input cases (extra key, each missing key, each unlisted value) give the same errors and shown messages. The full outputs for all 20 reviewed stops are byte-identical (SHA-256 `cf31d13022ed5af3922956c723649a47550dabf77c0ef1cab4b014c522e0dad5`, the same file as [385-reviewed-labs.json.gz](../repairs/385-reviewed-labs.json.gz)).
- **Claims:** no lesson text, simulator, Guess or lab input of this stop changed, so every claim in the review above is unchanged.
- **Tests on the candidate:** `npm test` 3333/3333; focused (`guess`, `lab-model`, `math-lab`, `math-lab-loader` and the 20 reviewed stop tests) 74/74.
- **Review:** the independent observer reviews this evidence and the candidate before this record counts as reviewed.
