# Von Neumann entropy (#41, batch 15)
Base 0c3830f1f6071d7ce98d86317d57f4be246f0bbd; 2026-12-04. Curriculum 299 Needs Shannon entropy,mixed states both built. Below: src/content/stops/von-neumann-entropy.mdx at base, src/lib/sims/von-neumann-entropy{,.test}.ts, shared MathLab/Guess/Depth. Observer challenged displayed precision vs algorithm accuracy.
| Claim / location | Evidence |
|---|---|
| 2–6,16–20,26–32,42–49: spectral entropy, pure iff zero, completely mixed maximum, unitary invariant, measurement entropy can be larger | PROVEN A |
| 3,6,18–20,34–36,51–58: pure pair entropy of entanglement, Bell vs classical mixture; not general mixed entanglement measure | PROVEN B |
| 60–67,71–74: coherent block, exact spectra, identical marginals, purity branches and measurement odds | PROVEN C, checked 15 menus |
| sim Precision row: rounded six places and absolute numerical tolerance 1e-10 | FALSE as readout claim; P3 #470 |
## A.
Spectral theorem and λ_j≥0, Σλ=1 imply S=H(λ) with zero terms continuous. Shannon bound #43 gives 0 iff rank1, ≤log₂D equality iff uniform, unitary conjugation preserves spectrum. Rank-one complete PVM probability q_i=Σ_j |<i|j>|²λ_j; weights doubly stochastic. Concavity of f(x)=−x log₂x and column sums gives Σf(q_i)≥Σf(λ_j); eigenbasis equality. Pure |+> gives uniform Z outcomes even S=0.
## B.
Schmidt decomposition via SVD of coefficient matrix; partial trace gives same nonzero eigenvalues p. Thus product iff one term, S(A)=S(B)=H(p), S(AB)=0. Bell p=(1/2,1/2), one ebit. Classical mixture 00/11 separable by construction, same local mixed states, S(AB)=1. Operational pure-state entanglement rate: n copies decompose into Schmidt type classes; local type measurement projects to uniform maximally entangled state of rank multinomial, log rank/n→H(p) by LLN/Stirling. Dilution: keep typical Schmidt sequences of mass 1−o(1), rank≤2^{n(H+δ)}, prepare then teleport compressed half using that many ebits. Converse: mean local entropy cannot increase under local measurements (unchanged other marginal on average; concavity follows from relative entropy KL proof #46, iterated LOCC); approximate finite-dimensional i.i.d. target differs by o(n) entropy as trace error→0 (entropy continuity via classical spectral coupling and h₂ bound). Thus asymptotic entanglement entropy; the lesson does not assert mixed-state entanglement cost.
## C.
Two-by-two block trace 1, determinant p(1−p)(1−r²)≥0, quadratic roots (1±√(1−4det))/2. Other eigenvalues 0. Partial trace kills cross terms 00↔11; local p,1−p and joint Z odds p,0,0,1−p. Pure iff det=0, i.e. endpoints or r=1. p=.5,r=0 eigenvalues .5,.5, entropy1; r=1 pure entropy0. At .25,r=1 H=.811278124459...; displayed .811278 differs by 1.24459e−7, not ≤1e−10. #470 separates display 10^-6 and internal 10^-10 comparison. Independent determinant-based eigenvalues validate every row at 15 settings, exact endpoints and Guess 0; out-of-domain reject. The display error is not a numerical kernel defect. Given/When/Then test failed before and passed after repair.
## Sources/gates
Aaronson lecture notes §11.2/§11.2.1 PDF p77, Preskill quantum Shannon theory 1604.07450v5 §10.2; Wilde 1106.1445v8 §11.1 and §11.2.1. Read author bodies; reference rows1673–1675 received 200. Historical 1932 work cited only in curriculum, not claimed original-body evidence. #411 suite and browser logs; baseline visits pass automated checks, no page overflow. #7/#9/#475 open. FIX precision wording, candidate #470 for independent review, release HOLD.


## Follow-up under #519 and #526 (Claude, 2026-12-05)

Candidate: `main` at `c93452b`. Lesson changes since the audited main `0c3830f`: #470 (the precision readout states only six-decimal rounding). Verdict: **PASS**, subject to the observer.

Every ledger row above was read again against the candidate lesson, simulator and test:
- The precision row was FALSE at the audited main (it named a test tolerance as the lab's); #470 fixed it, with a test that checks the shown value is within 5×10⁻⁷ of the exact one.
- The entropy formulas and the Schmidt example are PROVEN above.

**Sources.** All references this lesson uses are in the [batch 15 source manifest](../batch-15-sources.md) (aaronson-2018-qclec, preskill-2016-shannon, wilde-qit): fetched logged out, HTTP 200, version, SHA-256, license and the locations checked. The full `--links` replay is recorded under [#523](../reference-links-523.md); none of its 5 environment-blocked links is used by this lesson.

**Gates on the candidate** (details in the [batch 15 index](../batch-15.md)): npm test, build and offline reference check; the independent checks of every lab setting, invalid input and the Guess key; browser checks at 320, 390, 768 and 1280 px; native screen reader and manual WCAG checks (#475).

## Coverage pin (Claude, 2026-12-06)

Reviewed revision of `von-neumann-entropy` for [coverage.json](../coverage.json): `eefefc765dc154f65a3e88c5f9357b238f1789dc`, the batch 15 candidate that passed the observer (#411). The inputs the checker tracks for this stop are the same there as on `main` at `1e5b8d3`, apart from this report (#542).

## Scoped refresh for #384 (Claude, 2026-12-11)

Reviewed revision of `von-neumann-entropy` for [coverage.json](../coverage.json): `53a84f2d962f126e3cd1ae50b54fc568e038beeb`, the #384 candidate (issue branch `issue-384-gate-lab-contracts` merged with the main merge queue at `62bbb35c5249d355631ff88ea4e927d897361450`). The commit that adds this section changes only this report, other stop reports and coverage.json, so every other tracked input is the same there as at `53a84f2d962f126e3cd1ae50b54fc568e038beeb`. The original report above is kept.

- **Changed input:** `src/lib/sims/gate-lab.ts` only (the #384 gate-lab contract checks). Snapshot diff of the checker inputs between `62bbb35c` and `53a84f2d962f126e3cd1ae50b54fc568e038beeb`: that one path, apart from this report.
- **Why it is tracked here:** `src/lib/sims/gate-lab.test.ts` names no stop and imports `src/lib/quantum.ts`, which this stop uses, so the checker attaches it and its helper `gate-lab.ts` to this stop.
- **Runtime reach:** none. The closure of this stop's MDX, simulator and shared stop components does not contain `gate-lab.ts`, and the only lab is MathLab, whose client loader globs per-stop simulators by name and does not list `gate-lab` (checked with the checker's own `closure`).
- **Claims and outputs:** no lesson text, simulator, Guess or lab input of this stop changed, so every claim, lab setting and Guess answer is the same as in the review above. Focused tests on the candidate: `gate-lab-contracts.test.ts`, `gate-lab.test.ts` and the six affected stop tests, 41/41 pass.
- **Review:** the independent observer reviews this evidence and the candidate before this record counts as reviewed.

## Scoped refresh for #385 (Claude, 2026-12-11)

Reviewed revision of `von-neumann-entropy` for [coverage.json](../coverage.json): `67234ff1f5022f4bf1a2db4daf339b21df21d2ed`, the #385 candidate (issue branch `issue-385-raw-weights-normalization` merged with the main merge queue at `797053c329ed8b04a187ded4046a40bbbdb09d96`, which includes #384). The commit that adds this section changes only stop reports, coverage.json and the #385 evidence files named below, so every other tracked input is the same there as at `67234ff1f5022f4bf1a2db4daf339b21df21d2ed`. Earlier sections are kept.

- **Changed inputs:** `src/lib/quantum.ts` (#385: raw `probs` without the readout cap, new `readoutProbs`, subnormal-safe `abs2`, `norm2`, `probOne` and `normalize`, rewritten `measureQubit`, `draw` and `sample` split into shared validation and drawing) and the new `src/lib/quantum-contracts.test.ts`, which names this stop as one of the 238 stops that import `quantum.ts` at runtime. Snapshot diff of the checker inputs between `797053c329ed8b04a187ded4046a40bbbdb09d96` and `67234ff1f5022f4bf1a2db4daf339b21df21d2ed`: those two paths, apart from this report.
- **Runtime use:** of the changed functions this stop reaches `abs2`, `abs`, `norm2` and `draw` (through `entanglement-entropy.ts`). For a finite sum of squares at or above 2^−1022 the new `abs2` and `norm2` add the same terms in the same order, so they return the same binary64 value; they differ only on positive subnormal totals. `draw` keeps the same checks, clamp and drawing loop for every dense list it accepted before; it now also rejects an empty list with its own message and a list with holes. The lab of this stop never takes these paths.
- **Claims and outputs:** no lesson text, simulator, Guess or lab input of this stop changed. Every lab setting, the Guess and the Lab model check were computed on `797053c329ed8b04a187ded4046a40bbbdb09d96` (before) and on `67234ff1f5022f4bf1a2db4daf339b21df21d2ed` (after) with [385-reviewed-labs.mjs](../repairs/385-reviewed-labs.mjs): the two outputs for all 20 reviewed stops (282 settings, plus invalid-input messages) are byte-identical (SHA-256 `cf31d13022ed5af3922956c723649a47550dabf77c0ef1cab4b014c522e0dad5`, stored as [385-reviewed-labs.json.gz](../repairs/385-reviewed-labs.json.gz)).
- **Tests on the candidate:** `npm test` 3330/3330; focused (`quantum-contracts`, `quantum`, `gate-lab`, `gate-lab-contracts` and the seven affected stop tests) 72/72.
- **Review:** the independent observer reviews this evidence and the candidate before this record counts as reviewed.

## Scoped refresh for #389 (Claude, 2026-12-11)

Reviewed revision of `von-neumann-entropy` for [coverage.json](../coverage.json): `937de9e53e8674d279ec087ccc6af3248116c2bb`, the #389 candidate (issue branch `issue-389-dense-lab-config` merged with the main merge queue at `4b33b8e252ba243a87a86871de8ca37967633192`, which includes #384 and #385). The commit that adds this section changes only stop reports and coverage.json, so every other tracked input is the same there as at `937de9e53e8674d279ec087ccc6af3248116c2bb`. Earlier sections are kept.

- **Changed inputs:** `src/lib/guess.ts` (`makeGuess` also rejects non-string or holed choices and choices that look the same after trimming and joining spaces), `src/lib/lab-model.ts` (`validLabModels` rejects holed model lists), `src/lib/sims/math-lab.ts` (`defaults` and `runMathLab` reject non-array or holed controls, options and result rows, and options without a label), and their tests `guess.test.ts`, `lab-model.test.ts` and `math-lab.test.ts`. Snapshot diff of the checker inputs between `4b33b8e252ba243a87a86871de8ca37967633192` and `937de9e53e8674d279ec087ccc6af3248116c2bb`: those six paths, apart from this report.
- **Why it can matter:** this stop's page runs `makeGuess` (Guess), `validLabModels` (Lab badge) and `defaults` and `runMathLab` (MathLab) at build time or in the browser. The new checks only add reasons to reject a malformed author configuration (and reword the options error); they do not change any value returned for an accepted configuration.
- **Before and after:** with [385-reviewed-labs.mjs](../repairs/385-reviewed-labs.mjs) on `4b33b8e252ba243a87a86871de8ca37967633192` (before) and `937de9e53e8674d279ec087ccc6af3248116c2bb` (after): the Guess passes `makeGuess` with the same question, choices, answer 0 and why; the Lab model "Math calculation" passes `validLabModels`; `defaults` gives the same starting values; all 15 settings of p (5 options), r (3 options) return the same rows and screen-reader sentence; the 5 invalid-input cases (extra key, each missing key, each unlisted value) give the same errors and shown messages. The full outputs for all 20 reviewed stops are byte-identical (SHA-256 `cf31d13022ed5af3922956c723649a47550dabf77c0ef1cab4b014c522e0dad5`, the same file as [385-reviewed-labs.json.gz](../repairs/385-reviewed-labs.json.gz)).
- **Claims:** no lesson text, simulator, Guess or lab input of this stop changed, so every claim in the review above is unchanged.
- **Tests on the candidate:** `npm test` 3333/3333; focused (`guess`, `lab-model`, `math-lab`, `math-lab-loader` and the 20 reviewed stop tests) 74/74.
- **Review:** the independent observer reviews this evidence and the candidate before this record counts as reviewed.
