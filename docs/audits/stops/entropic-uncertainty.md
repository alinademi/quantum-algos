# Entropic uncertainty (#48, batch 15)
Base 0c3830f1f6071d7ce98d86317d57f4be246f0bbd; 2026-12-04. Curriculum 304 Needs von-neumann-entropy,measurement built. Locations src/content/stops/entropic-uncertainty.mdx, simulator/test of same name src/lib/sims/, shared MathLab/Guess/Depth. Observer tested Bell prediction in conjugate basis and memory assumption.
| Claim / location | Evidence |
|---|---|
| 2–6,16,22,28: entropy sum bound by max squared overlap, not joint prediction | PROVEN A |
| 3,22,28: Berta conditional bound including S(A|B), tripartite memory/Eve | PROVEN A,B; H(X|E) means conditional von Neumann entropy of cq state here |
| 22,28: Schmidt family Z entropy h₂, X 1, Z|B=0, X|B=1−h₂, tight | PROVEN C |
| 16,22,28: smooth entropic inequality key-bound ingredient | PROVEN D; finite compression and privacy amplification constants derived in #474; full QKD model separate |
| 32–35: pure two-qubit fixed X/Z, not QKD proof | 5/5 independent projector computations, Guess0 |
## A. Relative-entropy proof
Let pins Δ_X,Δ_Z rank-one orthonormal dephasings on A. D(ρ_AB||Δ_Zρ_AB)=S(Z|B)−S(A|B) by trace identity (log block diagonal), supports included since pinching. Apply DPI #44 under Δ_X: ≥D(Δ_Xρ||Δ_XΔ_Zρ). For each x block of second state Σ_z|<x|z>|² ρ_B^z≤cρ_B where ρ_B^z subnormalized conditional. Thus Δ_XΔ_Zρ≤c I_X⊗ρ_B; log operator monotone (scalar ln a=∫[1/(1+t)−1/(a+t)]dt, inverse order proof #44; regularize zero and restrict support). D≥Tr Δ_Xρ(log Δ_Xρ−log(c I⊗ρ_B))=−S(X|B)−log₂c. Rearrange Berta. For trivial B, S(A)≥0 gives MU Shannon inequality (stronger state-purity term). This derives it also for mixed and identical bases c=1. No joint outcome vector for incompatible measurements.
## B. Two memories
For pure ABC, rank-one Z measurement leaves pure BC conditional states, so S(Z|C)−S(Z|B)=S(B)−S(C)=−S(A|B) (conditional BC spectra equal by Schmidt). Berta gives S(X|B)+S(Z|C)≥log₂(1/c). For mixed tripartite purify into C plus reference, then discarding reference raises conditional entropy by SSA. Rename memories gives lesson E/B. Bell partner measuring complex-conjugate basis predicts chosen basis (for real X,Z same basis), not pre-existing joint outcomes.
## C. Worked family
ψ=√p00+√(1−p)11; projecting Z yields orthogonal memory |0>,|1> with p,1−p, conditional joint entropy H(p), memory entropy same →0. X produces equiprobable outcomes, normalized pure B states √p|0>±√(1−p)|1>; joint entropy1, average ρ_B spectral p,1−p. S(A|B)=−h₂(p). Both sides of Berta 1−h₂(p). For p=.5 both conditioned entropies0; p0 or1 ordinary 1. Computed via independent projection vectors at five settings, all nine-decimal rows, invalid input and Guess0, no QKD experiment.
## D. Smooth uncertainty proof
For pure ABE, coherent rank-one measurement isometries U_X: |ψ>→Σ_x|xx> sqrt(M_x)|ψ>, similarly V_Z, outputs X,X',A and Z,Z',A. They preserve inner products. Dual Hmax(Z|E)=−Hmin(Z|Z'AB) on measured pure dilation. If ρ_ZZ'AB≤2^-h I_Z⊗σ_Z'AB, apply W=UV†, trace out X',A: actual ρ_XB≤2^-h Tr_{X'A}[W(I_Z⊗σ)W†]. Compute block x = Σ_z <z|Tr_A(sqrt(N_z)M_x sqrt(N_z)σ)|z>≤c Σ_z<z|Tr_A σ|z>=cσ_B (overlap operator bound), so Hmin(X|B)≥h+log₂(1/c). Combining dual proves unsmoothed. For smooth max optimum use purification lifting within ε (vacuum and polar decomposition #49), apply W and trace contractions on smoothed state (trace-nonincreasing allowed), same inequality; taking max of min across ball only increases bound. Mixed case purify and discard extra conditioning from max via min dual/data processing: given τ≤t I⊗σ, tracing side info preserves inequality hence Hmin(A|B)≥Hmin(A|BC); dual gives Hmax(A|B)≥Hmax(A|BC) because complementary min has less side info and increases. Smooth version follows extension lifting. Thus Hmin^ε(X|E)+Hmax^ε(Z|B)≥log₂1/c. With leftover-hash bound in #49 and classical error correction leakage, this constrains key length. Complete finite QKD protocol must specify sampling, authenticated classical channel, leakage, error budgets; lesson does not promise exact security, exact smooth cq compression and leakage bounds derived in follow-up #474.
## Sources/gates
Maassen/Uffink Generalized Entropic Uncertainty Relations (1988), original author PDF p1 theorem; Berta et al. 0909.0950v4 (2010 Nat Phys), Theorem1 and proof; Tomamichel/Renner 1009.2015v3 (2011 PRL), Thm1 proof pp2–3 and Eq12 application; Coles et al. RMP 89 015002 (2017), 1511.04857 and publisher-free PDF Sec IV p21; Preskill 1604.07450v5 §10.2.7 p28. Bodies read, rows1688–1690 links200. Baseline all browser visits passed automated checks. #7/#9/#475 open; #474 proof follow-up pending review, group #411. Core scientific relation supported; release HOLD, independent review pending.


## Follow-up under #519 and #526 (Claude, 2026-12-05)

Candidate: `main` at `c93452b`. Lesson changes since the audited main `0c3830f`: none. Verdict: **PASS**, subject to the observer.

Every ledger row above was read again against the candidate lesson, simulator and test:
- All rows stand; the lesson, simulator and test are unchanged since the audited main. The Berta et al. bound (and Maassen–Uffink as its special case) is PROVEN in section A by the relative-entropy method; the smooth form in section D matches Tomamichel and Renner Theorem 1 (p. 2); #474 §4 supports the key-length sentence.

**Sources.** All references this lesson uses are in the [batch 15 source manifest](../batch-15-sources.md) (preskill-2016-shannon, coles-2017-entropic, berta-2010-memory, maassen-1988-uncertainty, tomamichel-2011-uncertainty): fetched logged out, HTTP 200, version, SHA-256, license and the locations checked. The full `--links` replay is recorded under [#523](../reference-links-523.md); none of its 5 environment-blocked links is used by this lesson.

**Gates on the candidate** (details in the [batch 15 index](../batch-15.md)): npm test, build and offline reference check; the independent checks of every lab setting, invalid input and the Guess key; browser checks at 320, 390, 768 and 1280 px; native screen reader and manual WCAG checks (#475).

## Follow-up after the observer review (Claude, 2026-12-06)

The observer (Fable sub-agent, #48) passed this lesson with one **P3**, `src/content/stops/entropic-uncertainty.mdx:28`: the tripartite bound used H for conditional von Neumann entropies, while the conventions keep H for Shannon entropy. Repair: #541 commit `e1f909f` writes `S(X|E)+S(Z|B)`, as in Berta et al. p. 3, merged to `main` in `fa02fc7`. Notation only; every ledger row stands.

New candidate: `main` at `fa02fc7`. Verdict unchanged: **PASS**.

**Gates** on `42baaaf`, the #541 candidate, whose lessons, simulators and components match `fa02fc7` exactly (empty `git diff` on the three lesson files, `src/lib` and `src/components`): npm test 3277 pass, 0 fail; build 345 pages; offline reference check 912 sources, 1693 lesson links, 0 problems; batch 15 browser check 80 runs (10 lessons, 320/390/768/1280 px, light and dark), 0 axe violations, 0 problems; Orca 48.9 on the three lessons #541 changed, 280/280 words heard and 20/20 formulas; manual keyboard and contrast pass, 24 visits, 0 problems. Results: [#541 comment](https://github.com/alinademi/quantum-algos/issues/541#issuecomment-7450639698). CI `gate` and `check` on `fa02fc7`: green.

## Coverage pin (Claude, 2026-12-06)

Reviewed revision of `entropic-uncertainty` for [coverage.json](../coverage.json): `eefefc765dc154f65a3e88c5f9357b238f1789dc`, the batch 15 candidate that passed the observer (#411). The inputs the checker tracks for this stop are the same there as on `main` at `1e5b8d3`, apart from this report (#542).

## Scoped refresh for #384 (Claude, 2026-12-11)

Reviewed revision of `entropic-uncertainty` for [coverage.json](../coverage.json): `53a84f2d962f126e3cd1ae50b54fc568e038beeb`, the #384 candidate (issue branch `issue-384-gate-lab-contracts` merged with the main merge queue at `62bbb35c5249d355631ff88ea4e927d897361450`). The commit that adds this section changes only this report, other stop reports and coverage.json, so every other tracked input is the same there as at `53a84f2d962f126e3cd1ae50b54fc568e038beeb`. The original report above is kept.

- **Changed input:** `src/lib/sims/gate-lab.ts` only (the #384 gate-lab contract checks). Snapshot diff of the checker inputs between `62bbb35c` and `53a84f2d962f126e3cd1ae50b54fc568e038beeb`: that one path, apart from this report.
- **Why it is tracked here:** `src/lib/sims/gate-lab.test.ts` names no stop and imports `src/lib/quantum.ts`, which this stop uses, so the checker attaches it and its helper `gate-lab.ts` to this stop.
- **Runtime reach:** none. The closure of this stop's MDX, simulator and shared stop components does not contain `gate-lab.ts`, and the only lab is MathLab, whose client loader globs per-stop simulators by name and does not list `gate-lab` (checked with the checker's own `closure`).
- **Claims and outputs:** no lesson text, simulator, Guess or lab input of this stop changed, so every claim, lab setting and Guess answer is the same as in the review above. Focused tests on the candidate: `gate-lab-contracts.test.ts`, `gate-lab.test.ts` and the six affected stop tests, 41/41 pass.
- **Review:** the independent observer reviews this evidence and the candidate before this record counts as reviewed.

## Scoped refresh for #385 (Claude, 2026-12-11)

Reviewed revision of `entropic-uncertainty` for [coverage.json](../coverage.json): `67234ff1f5022f4bf1a2db4daf339b21df21d2ed`, the #385 candidate (issue branch `issue-385-raw-weights-normalization` merged with the main merge queue at `797053c329ed8b04a187ded4046a40bbbdb09d96`, which includes #384). The commit that adds this section changes only stop reports, coverage.json and the #385 evidence files named below, so every other tracked input is the same there as at `67234ff1f5022f4bf1a2db4daf339b21df21d2ed`. Earlier sections are kept.

- **Changed inputs:** `src/lib/quantum.ts` (#385: raw `probs` without the readout cap, new `readoutProbs`, subnormal-safe `abs2`, `norm2`, `probOne` and `normalize`, rewritten `measureQubit`, `draw` and `sample` split into shared validation and drawing) and the new `src/lib/quantum-contracts.test.ts`, which names this stop as one of the 238 stops that import `quantum.ts` at runtime. Snapshot diff of the checker inputs between `797053c329ed8b04a187ded4046a40bbbdb09d96` and `67234ff1f5022f4bf1a2db4daf339b21df21d2ed`: those two paths, apart from this report.
- **Runtime use:** of the changed functions this stop reaches `abs2`, `abs`, `norm2` and `draw` (through `entanglement-entropy.ts`). For a finite sum of squares at or above 2^−1022 the new `abs2` and `norm2` add the same terms in the same order, so they return the same binary64 value; they differ only on positive subnormal totals. `draw` keeps the same checks, clamp and drawing loop for every dense list it accepted before; it now also rejects an empty list with its own message and a list with holes. The lab of this stop never takes these paths.
- **Claims and outputs:** no lesson text, simulator, Guess or lab input of this stop changed. Every lab setting, the Guess and the Lab model check were computed on `797053c329ed8b04a187ded4046a40bbbdb09d96` (before) and on `67234ff1f5022f4bf1a2db4daf339b21df21d2ed` (after) with [385-reviewed-labs.mjs](../repairs/385-reviewed-labs.mjs): the two outputs for all 20 reviewed stops (282 settings, plus invalid-input messages) are byte-identical (SHA-256 `cf31d13022ed5af3922956c723649a47550dabf77c0ef1cab4b014c522e0dad5`, stored as [385-reviewed-labs.json.gz](../repairs/385-reviewed-labs.json.gz)).
- **Tests on the candidate:** `npm test` 3330/3330; focused (`quantum-contracts`, `quantum`, `gate-lab`, `gate-lab-contracts` and the seven affected stop tests) 72/72.
- **Review:** the independent observer reviews this evidence and the candidate before this record counts as reviewed.

## Scoped refresh for #389 (Claude, 2026-12-11)

Reviewed revision of `entropic-uncertainty` for [coverage.json](../coverage.json): `937de9e53e8674d279ec087ccc6af3248116c2bb`, the #389 candidate (issue branch `issue-389-dense-lab-config` merged with the main merge queue at `4b33b8e252ba243a87a86871de8ca37967633192`, which includes #384 and #385). The commit that adds this section changes only stop reports and coverage.json, so every other tracked input is the same there as at `937de9e53e8674d279ec087ccc6af3248116c2bb`. Earlier sections are kept.

- **Changed inputs:** `src/lib/guess.ts` (`makeGuess` also rejects non-string or holed choices and choices that look the same after trimming and joining spaces), `src/lib/lab-model.ts` (`validLabModels` rejects holed model lists), `src/lib/sims/math-lab.ts` (`defaults` and `runMathLab` reject non-array or holed controls, options and result rows, and options without a label), and their tests `guess.test.ts`, `lab-model.test.ts` and `math-lab.test.ts`. Snapshot diff of the checker inputs between `4b33b8e252ba243a87a86871de8ca37967633192` and `937de9e53e8674d279ec087ccc6af3248116c2bb`: those six paths, apart from this report.
- **Why it can matter:** this stop's page runs `makeGuess` (Guess), `validLabModels` (Lab badge) and `defaults` and `runMathLab` (MathLab) at build time or in the browser. The new checks only add reasons to reject a malformed author configuration (and reword the options error); they do not change any value returned for an accepted configuration.
- **Before and after:** with [385-reviewed-labs.mjs](../repairs/385-reviewed-labs.mjs) on `4b33b8e252ba243a87a86871de8ca37967633192` (before) and `937de9e53e8674d279ec087ccc6af3248116c2bb` (after): the Guess passes `makeGuess` with the same question, choices, answer 0 and why; the Lab model "Math calculation" passes `validLabModels`; `defaults` gives the same starting values; all 5 settings of p (5 options) return the same rows and screen-reader sentence; the 3 invalid-input cases (extra key, each missing key, each unlisted value) give the same errors and shown messages. The full outputs for all 20 reviewed stops are byte-identical (SHA-256 `cf31d13022ed5af3922956c723649a47550dabf77c0ef1cab4b014c522e0dad5`, the same file as [385-reviewed-labs.json.gz](../repairs/385-reviewed-labs.json.gz)).
- **Claims:** no lesson text, simulator, Guess or lab input of this stop changed, so every claim in the review above is unchanged.
- **Tests on the candidate:** `npm test` 3333/3333; focused (`guess`, `lab-model`, `math-lab`, `math-lab-loader` and the 20 reviewed stop tests) 74/74.
- **Review:** the independent observer reviews this evidence and the candidate before this record counts as reviewed.
