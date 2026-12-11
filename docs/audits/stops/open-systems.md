# Open systems (#47, batch 15)
Base 0c3830f1f6071d7ce98d86317d57f4be246f0bbd; 2026-12-04. Curriculum 305 Needs channels,decoherence built; source src/content/stops/open-systems.mdx line references, sim/test src/lib/sims/open-systems{,.test}.ts, shared MathLab/Guess/Depth. Prior seam QI-2 #394 still present, verified independent counterexample below before claiming existing ticket. Observer challenged model scope.
| Claim / location | Evidence |
|---|---|
| 2–3,16,22,28–34: GKSL generates continuous finite-dimensional CPTP semigroup with constant Hermitian H, jump operators | PROVEN A, specify H Hermitian #394 |
| 3,16,22,34: energy relaxation and coherence loss, 1/T2=1/(2T1)+1/Tφ fixed-rate model | PROVEN B |
| 5–6: unqualified true T2≤2T1 | FALSE outside fixed-rate exponential model, P2 existing #394 |
| 16,22,34: Markov approximation weak coupling/short correlation/secular often used; non-Markov need not fit | SOURCE-VERIFIED Manzano and Lidar; not claim necessary assumptions for every GKSL |
| 22,34,38–41: population .184, coherence .303 at t2, T2=4; solves exact ideal rate model | PROVEN B; 20/20 Kraus check, Guess4 |
## A. Derive GKSL both directions
Finite-dimensional norm-continuous CPTP semigroup E_t=e^{tL} (semigroup continuous generator finite dimensional). At t=0 Choi J=|I>><<I|. For any vector orthogonal to |I>>, v†J(L)v≥0 by derivative of positive J(E_t) at t↓0. In basis I/√d plus traceless matrices, perpendicular block PSD; spectral factorization yields sum J of maps L_jρL_j†, all jump operators traceless if desired. Remainder Choi has only first row/column, Hermitian, so |K>><<I|+|I>><<K| maps to Kρ+ρK†. Trace preservation forces K+K†=−ΣL_j†L_j, antihermitian part −iH with H=H†. Thus displayed generator. Conversely short step Kraus K0=I+δK,K_j=√δ L_j, ∑K_j†K_j=I+δ²K†K; normalize each on right by inverse square root to get exactly TP CP, expansion id+δL+O(δ²). n steps δ=t/n converge in matrix norm to exponential; CP/TP cone closed, semigroup property. Markovian here time-homogeneous CPTP semigroup, not all time-dependent CP-divisible dynamics.
## B. Explicit model and lab
L1=√γ1 |0><1|, Lφ=√(γφ/2)Z, H=0. Jump term feeds ρ00 by γ1ρ11, loss gives dρ11/dt=−γ1ρ11, off diagonal −γ1ρ01/2; dephasing term γφ(ZρZ−ρ)/2 gives off-diagonal loss γφρ01. Integrate: population .5e^{-t/2}, coherence .5e^{-(.25+γφ)t}, T1=2,T2=1/(.25+γφ) with nonnegative γφ. At t=2, γφ=0, .5/e=.18393972, .5/√e=.30326533, T2=4. Purity Trρ²=p²+(1−p)²+2|c|²; trace1. Independent Kraus amplitude damping survival a=e^{-t/2} and random Z prob (1−e^{-γφt})/2, compose for all 20 menu states; trace, determinant positivity, purity, all readouts within 5.1e−10, invalid values and Guess4.
## C. Necessary qualification and counterexamples
Time-varying amplitude damping a(t)=1/(1+t), Kraus diag(1,√a) and √(1−a)|0><1|; squared sum=I. Population survival a, coherence survival √a. Define first 1/e population and coherence envelope times: T1=e−1 and T2=e²−1=(e+1)T1>2T1. This is valid CP-divisible decreasing survival but not a fixed-rate exponential law. Even constant-rate bit-flip generator L=√γ X leaves |+> coherence invariant while Z population imbalance decays e^{-2γt}; no single isotropic T2 for all orientations. The lesson's lab uses only fixed-rate zero-temperature amplitude damping and independent pure dephasing, so law true there. #394 qualifies standalone myth, no lab change; retains exact example. Reuse rather than duplicate seam issue.
## Sources/gates
Manzano A Short Introduction to the Lindblad Master Equation 1906.04478v3 (2020), Choi-Kraus theorem and Lindblad derivation; Lidar Lecture Notes on the Theory of Open Quantum Systems 1902.00967v2 §IX PDF p45. Lindblad original CMP48 (1976) pp127–128 Thms2–3, equations4.2–4.3, verified cached archive body at https://citeseerx.ist.psu.edu/document?doi=04089fe23080664a2d3aecabd7120400cd2bc5b2&repid=rep1&type=pdf#page=1; GKS original first-page reproduction in Chruscinski workshop PDF p7, not full theorem body; #476 retains GKS full-text/access gap; independently reconstructed modern theorem above. Reader rows1691–1692 HTTP200. All baseline browser visits passed automated checks, group #411 logs; #7/#9/#475 open. FIX standalone scope; #394 pending review; release HOLD.


## Follow-up under #519 and #526 (Claude, 2026-12-05)

Candidate: `main` at `c93452b`. Lesson changes since the audited main `0c3830f`: #394 (T2 ≤ 2T1 scoped to the fixed-rate model; Hermitian Hamiltonian). Verdict: **PASS**, subject to the observer.

Every ledger row above was read again against the candidate lesson, simulator and test:
- The T2 row was FALSE at the audited main: with survival 1/(1+t), T2/T1 = e + 1 > 2; #394 scoped it to the fixed-rate model, where T2 ≤ 2T1 is PROVEN.
- The credits to Gorini, Kossakowski and Sudarshan 1976 and Lindblad 1976 rest on Manzano p. 1; the originals are recorded gaps in the [historical record](../batch-15-historical.md).

**Sources.** All references this lesson uses are in the [batch 15 source manifest](../batch-15-sources.md) (manzano-2020-lindblad, lidar-2019-open): fetched logged out, HTTP 200, version, SHA-256, license and the locations checked. The full `--links` replay is recorded under [#523](../reference-links-523.md); none of its 5 environment-blocked links is used by this lesson.

**Gates on the candidate** (details in the [batch 15 index](../batch-15.md)): npm test, build and offline reference check; the independent checks of every lab setting, invalid input and the Guess key; browser checks at 320, 390, 768 and 1280 px; native screen reader and manual WCAG checks (#475).

## Coverage pin (Claude, 2026-12-06)

Reviewed revision of `open-systems` for [coverage.json](../coverage.json): `eefefc765dc154f65a3e88c5f9357b238f1789dc`, the batch 15 candidate that passed the observer (#411). The inputs the checker tracks for this stop are the same there as on `main` at `1e5b8d3`, apart from this report (#542).

## Scoped refresh for #389 (Claude, 2026-12-11)

Reviewed revision of `open-systems` for [coverage.json](../coverage.json): `937de9e53e8674d279ec087ccc6af3248116c2bb`, the #389 candidate (issue branch `issue-389-dense-lab-config` merged with the main merge queue at `4b33b8e252ba243a87a86871de8ca37967633192`, which includes #384 and #385). The commit that adds this section changes only stop reports and coverage.json, so every other tracked input is the same there as at `937de9e53e8674d279ec087ccc6af3248116c2bb`. Earlier sections are kept.

- **Changed inputs:** `src/lib/guess.ts` (`makeGuess` also rejects non-string or holed choices and choices that look the same after trimming and joining spaces), `src/lib/lab-model.ts` (`validLabModels` rejects holed model lists), `src/lib/sims/math-lab.ts` (`defaults` and `runMathLab` reject non-array or holed controls, options and result rows, and options without a label), and their tests `guess.test.ts`, `lab-model.test.ts` and `math-lab.test.ts`. Snapshot diff of the checker inputs between `4b33b8e252ba243a87a86871de8ca37967633192` and `937de9e53e8674d279ec087ccc6af3248116c2bb`: those six paths, apart from this report.
- **Why it can matter:** this stop's page runs `makeGuess` (Guess), `validLabModels` (Lab badge) and `defaults` and `runMathLab` (MathLab) at build time or in the browser. The new checks only add reasons to reject a malformed author configuration (and reword the options error); they do not change any value returned for an accepted configuration.
- **Before and after:** with [385-reviewed-labs.mjs](../repairs/385-reviewed-labs.mjs) on `4b33b8e252ba243a87a86871de8ca37967633192` (before) and `937de9e53e8674d279ec087ccc6af3248116c2bb` (after): the Guess passes `makeGuess` with the same question, choices, answer 0 and why; the Lab model "Math calculation" passes `validLabModels`; `defaults` gives the same starting values; all 20 settings of t (5 options), gamma (4 options) return the same rows and screen-reader sentence; the 5 invalid-input cases (extra key, each missing key, each unlisted value) give the same errors and shown messages. The full outputs for all 20 reviewed stops are byte-identical (SHA-256 `cf31d13022ed5af3922956c723649a47550dabf77c0ef1cab4b014c522e0dad5`, the same file as [385-reviewed-labs.json.gz](../repairs/385-reviewed-labs.json.gz)).
- **Claims:** no lesson text, simulator, Guess or lab input of this stop changed, so every claim in the review above is unchanged.
- **Tests on the candidate:** `npm test` 3333/3333; focused (`guess`, `lab-model`, `math-lab`, `math-lab-loader` and the 20 reviewed stop tests) 74/74.
- **Review:** the independent observer reviews this evidence and the candidate before this record counts as reviewed.
