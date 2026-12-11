# No-go theorems (#39, batch 15)
## Pinned claim ledger
Base 0c3830f1f6071d7ce98d86317d57f4be246f0bbd; 2026-12-04. Curriculum row 296, Needs no-cloning and no-signaling, both built; partial trace explicitly used. All locations below are src/content/stops/no-go-theorems.mdx at base. Sim/test src/lib/sims/no-go-theorems{,.test}.ts, MathLab/Guess/Depth shared. Scope: four distinct impossibility statements and their limits, not a ban on communication or disposal. Original broad audit and seam QI notes checked; observer pre-work challenged broadcasting necessity and input fidelity.
| Claim / locations | Hypotheses | Disposition and proof |
|---|---|---|
| 2–6,16,22,28: universal perfect unknown pure cloning impossible; known orthogonal basis can copy | distinct rays, fixed blank, deterministic output | PROVEN A |
| 3,16,22,28: broadcast two mixed states iff commute; incompatible mixed families cannot broadcast | same CPTP channel, both marginals equal original for every input | PROVEN B |
| 3,6,16,22,28: reversible deletion cannot erase duplicate without information transfer | fixed blank and final independent environment, unknown pure rays | PROVEN A |
| 3,6,16,22,28: local deterministic choice cannot signal; conditioning and actual communication differ | CPTP on A, B marginal | PROVEN C |
| 22,28,32–35: CNOT copies 0,1, entangles +, fidelity 1/2 | fixed target 0; squared fidelity | PROVEN D; verified finite lab |
| 16: cannot always inspect unknown quantum state without changing it | universal nondisturbing information gain forbidden | PROVEN A (environment independence for nonorthogonal states) |
## A. Inner products and reversibility
For unitary on input+blank+ancilla, if both reduced outputs must be pure ψ and ψ, positivity of a pure marginal forces the joint output to factor ψψeψ. Preservation of inner-product magnitudes gives c=c²|<eψ|eφ>| ≤ c² for c=|<ψ|φ>|, hence c=0 or 1. Orthogonal basis copy is controlled permutation. For deletion ψψa→ψ0a' with independent a', c²=c; for a variable aψ, c²=c|<aψ|aφ>|, so the environment retains the missing input overlaps. Swapping second subsystem into environment is unitary; discarding environment is CPTP and not reversible on accessible system. Nondisturbing measurement dilation ψe0→ψeψ similarly requires c=c|<eψ|eφ>| and thus identical record rays for c>0.
## B. Broadcast necessity as well as sufficiency
For simultaneous diagonal states, measurement in common eigenbasis followed by preparation |jj><jj| gives each marginal input. For necessity suppose Γ broadcasts ρ0,ρ1. Let σ=(ρ0+ρ1)/2 and E=Tr_second Γ. Restrict to supp σ (invariant since positive Kraus terms sum to a state supported there). E fixes σ and both inputs. The fixed-state algebra lemma proved explicitly in #45 (issue-45-strong-subadditivity / report) gives ρ_i=⊕_j p_ij ω_i,j,L⊗τ_j,R, with τ fixed. For each j the extension Γ must leave arbitrary input L unchanged on this fixed block, so by the pure Choi marginal of the identity it has no information about L in its other output: Γ(x_L⊗τ_R) on block j equals x_L⊗ω_j,RC. Thus second marginal ρ_i=Σ_j p_ij θ_j. Block spectral additivity yields D(ρ_i||σ)=D(p_i||pbar)+Σ_j p_ij D(ω_i,j,L||ωbar_j,L). Preparation j→θ_j is a channel; apply the independently derived relative-entropy DPI in #44 to obtain D(ρ_i||σ)≤D(p_i||pbar). Each conditional relative entropy is nonnegative and zero only on equality (spectral KL proof #46). Therefore for each occupied block ω_i,j,L=ωbar_j,L. Both inputs commute because within each block they are scalar multiples of the same state; no assumption of full rank on original space. For a broadcast family every pair commutes, and finite-dimensional commuting Hermitian matrices admit common eigenbasis. The proof does not deduce necessity from the CNOT toy.
## C. No signaling
For arbitrary B observable M, Tr[(I⊗M)(E⊗id)ρ]=Tr[(E†I⊗M)ρ]=Tr[(I⊗M)ρ] by TP. Each local instrument outcome can steer the conditional B state, but the unconditioned sum is the same. To sort outcomes requires a flag. Transmitting a system is not local processing.
## D. Exact CNOT
Column ordering 00,01,10,11; output a00+b11; marginal diagonal (|a|²,|b|²). Fidelity of either to ψ is |a|⁴+|b|⁴; 0/1 inputs 1, +/- 1/2. Trace/norm 1, no other support. Independent matrix-vector and marginal scripts: 4/4, invalid custom menus rejected, Guess No.
## Sources and gates
Barnum, Caves, Fuchs, Jozsa, Schumacher, Noncommuting Mixed States Cannot Be Broadcast (1996 PRL, quant-ph/9511010v1), full argument; Kalev and Hen, No-broadcasting theorem and its classical counterpart (0704.1754v3), proof body; Pati and Braunstein, Quantum no-deleting principle (2000 Nature, quant-ph/9911090v2), inner-product argument. Aaronson lecture 6 PDF p46. Bodies retrieved 200 on date above. Pinned reference picks rows1664–1666. No quantitative hardware/speed claim. Tested scientific scope at all three levels. See group #411 for full logs: no baseline browser defect on this stop; all 3 depths both themes at 4 widths; MathML, keyboard, controls and Guess. Native AT/manual contrast #475, canonical metadata #7, all-reader replay #9 remain open. Scientific scope supported, release HOLD (audit ready for independent review, not lesson PASS).


## Follow-up under #519 and #526 (Claude, 2026-12-05)

Candidate: `main` at `c93452b`. Lesson changes since the audited main `0c3830f`: none. Verdict: **PASS**, subject to the observer.

Every ledger row above was read again against the candidate lesson, simulator and test:
- All six rows stand; the lesson, simulator and test are unchanged since the audited main. No-cloning, broadcasting (both directions, using the fixed-state lemma), no-deleting, no-signalling and the CNOT example are PROVEN in sections A–D above; Barnum et al., Kalev and Hen, and Pati and Braunstein are the matching published proofs.

**Sources.** All references this lesson uses are in the [batch 15 source manifest](../batch-15-sources.md) (aaronson-2018-qclec, barnum-1996-broadcast, pati-2000-deleting, kalev-2008-broadcast): fetched logged out, HTTP 200, version, SHA-256, license and the locations checked. The full `--links` replay is recorded under [#523](../reference-links-523.md); none of its 5 environment-blocked links is used by this lesson.

**Gates on the candidate** (details in the [batch 15 index](../batch-15.md)): npm test, build and offline reference check; the independent checks of every lab setting, invalid input and the Guess key; browser checks at 320, 390, 768 and 1280 px; native screen reader and manual WCAG checks (#475).

## Follow-up after the observer review (Claude, 2026-12-06)

The 2026-12-05 PASS above missed two findings from the observer (Fable sub-agent, #39):
- **P2**, `src/content/stops/no-go-theorems.mdx:16`: the Scope asks why entanglement cannot send messages; the kid level said only that it cannot.
- **P3**, same line: "mixed states" and "broadcast" were not explained for a kid.

Repair: #541 commit `3b390cd`, with the observer's wording, merged to `main` in `fa02fc7`. Kid wording only; no formula, simulator or test changed, so every ledger row stands.

New candidate: `main` at `fa02fc7`. Verdict: **PASS**, subject to the observer.

**Gates** on `42baaaf`, the #541 candidate, whose lessons, simulators and components match `fa02fc7` exactly (empty `git diff` on the three lesson files, `src/lib` and `src/components`): npm test 3277 pass, 0 fail; build 345 pages; offline reference check 912 sources, 1693 lesson links, 0 problems; batch 15 browser check 80 runs (10 lessons, 320/390/768/1280 px, light and dark), 0 axe violations, 0 problems; Orca 48.9 on the three lessons #541 changed, 280/280 words heard and 20/20 formulas; manual keyboard and contrast pass, 24 visits, 0 problems. Results: [#541 comment](https://github.com/alinademi/quantum-algos/issues/541#issuecomment-7450639698). CI `gate` and `check` on `fa02fc7`: green.

## Coverage pin (Claude, 2026-12-06)

Reviewed revision of `no-go-theorems` for [coverage.json](../coverage.json): `eefefc765dc154f65a3e88c5f9357b238f1789dc`, the batch 15 candidate that passed the observer (#411). The inputs the checker tracks for this stop are the same there as on `main` at `1e5b8d3`, apart from this report (#542).

## Scoped refresh for #384 (Claude, 2026-12-11)

Reviewed revision of `no-go-theorems` for [coverage.json](../coverage.json): `53a84f2d962f126e3cd1ae50b54fc568e038beeb`, the #384 candidate (issue branch `issue-384-gate-lab-contracts` merged with the main merge queue at `62bbb35c5249d355631ff88ea4e927d897361450`). The commit that adds this section changes only this report, other stop reports and coverage.json, so every other tracked input is the same there as at `53a84f2d962f126e3cd1ae50b54fc568e038beeb`. The original report above is kept.

- **Changed input:** `src/lib/sims/gate-lab.ts` only (the #384 gate-lab contract checks). Snapshot diff of the checker inputs between `62bbb35c` and `53a84f2d962f126e3cd1ae50b54fc568e038beeb`: that one path, apart from this report.
- **Why it is tracked here:** `src/lib/sims/gate-lab.test.ts` names no stop and imports `src/lib/quantum.ts`, which this stop uses, so the checker attaches it and its helper `gate-lab.ts` to this stop.
- **Runtime reach:** none. The closure of this stop's MDX, simulator and shared stop components does not contain `gate-lab.ts`, and the only lab is MathLab, whose client loader globs per-stop simulators by name and does not list `gate-lab` (checked with the checker's own `closure`).
- **Claims and outputs:** no lesson text, simulator, Guess or lab input of this stop changed, so every claim, lab setting and Guess answer is the same as in the review above. Focused tests on the candidate: `gate-lab-contracts.test.ts`, `gate-lab.test.ts` and the six affected stop tests, 41/41 pass.
- **Review:** the independent observer reviews this evidence and the candidate before this record counts as reviewed.

## Scoped refresh for #385 (Claude, 2026-12-11)

Reviewed revision of `no-go-theorems` for [coverage.json](../coverage.json): `67234ff1f5022f4bf1a2db4daf339b21df21d2ed`, the #385 candidate (issue branch `issue-385-raw-weights-normalization` merged with the main merge queue at `797053c329ed8b04a187ded4046a40bbbdb09d96`, which includes #384). The commit that adds this section changes only stop reports, coverage.json and the #385 evidence files named below, so every other tracked input is the same there as at `67234ff1f5022f4bf1a2db4daf339b21df21d2ed`. Earlier sections are kept.

- **Changed inputs:** `src/lib/quantum.ts` (#385: raw `probs` without the readout cap, new `readoutProbs`, subnormal-safe `abs2`, `norm2`, `probOne` and `normalize`, rewritten `measureQubit`, `draw` and `sample` split into shared validation and drawing) and the new `src/lib/quantum-contracts.test.ts`, which names this stop as one of the 238 stops that import `quantum.ts` at runtime. Snapshot diff of the checker inputs between `797053c329ed8b04a187ded4046a40bbbdb09d96` and `67234ff1f5022f4bf1a2db4daf339b21df21d2ed`: those two paths, apart from this report.
- **Runtime use:** of the changed functions this stop reaches `abs2` (in `no-go-theorems.ts`). For a finite sum of squares at or above 2^−1022 the new `abs2` and `norm2` add the same terms in the same order, so they return the same binary64 value; they differ only on positive subnormal totals. `draw` keeps the same checks, clamp and drawing loop for every dense list it accepted before; it now also rejects an empty list with its own message and a list with holes. The lab of this stop never takes these paths.
- **Claims and outputs:** no lesson text, simulator, Guess or lab input of this stop changed. Every lab setting, the Guess and the Lab model check were computed on `797053c329ed8b04a187ded4046a40bbbdb09d96` (before) and on `67234ff1f5022f4bf1a2db4daf339b21df21d2ed` (after) with [385-reviewed-labs.mjs](../repairs/385-reviewed-labs.mjs): the two outputs for all 20 reviewed stops (282 settings, plus invalid-input messages) are byte-identical (SHA-256 `cf31d13022ed5af3922956c723649a47550dabf77c0ef1cab4b014c522e0dad5`, stored as [385-reviewed-labs.json.gz](../repairs/385-reviewed-labs.json.gz)).
- **Tests on the candidate:** `npm test` 3330/3330; focused (`quantum-contracts`, `quantum`, `gate-lab`, `gate-lab-contracts` and the seven affected stop tests) 72/72.
- **Review:** the independent observer reviews this evidence and the candidate before this record counts as reviewed.

## Scoped refresh for #389 (Claude, 2026-12-11)

Reviewed revision of `no-go-theorems` for [coverage.json](../coverage.json): `937de9e53e8674d279ec087ccc6af3248116c2bb`, the #389 candidate (issue branch `issue-389-dense-lab-config` merged with the main merge queue at `4b33b8e252ba243a87a86871de8ca37967633192`, which includes #384 and #385). The commit that adds this section changes only stop reports and coverage.json, so every other tracked input is the same there as at `937de9e53e8674d279ec087ccc6af3248116c2bb`. Earlier sections are kept.

- **Changed inputs:** `src/lib/guess.ts` (`makeGuess` also rejects non-string or holed choices and choices that look the same after trimming and joining spaces), `src/lib/lab-model.ts` (`validLabModels` rejects holed model lists), `src/lib/sims/math-lab.ts` (`defaults` and `runMathLab` reject non-array or holed controls, options and result rows, and options without a label), and their tests `guess.test.ts`, `lab-model.test.ts` and `math-lab.test.ts`. Snapshot diff of the checker inputs between `4b33b8e252ba243a87a86871de8ca37967633192` and `937de9e53e8674d279ec087ccc6af3248116c2bb`: those six paths, apart from this report.
- **Why it can matter:** this stop's page runs `makeGuess` (Guess), `validLabModels` (Lab badge) and `defaults` and `runMathLab` (MathLab) at build time or in the browser. The new checks only add reasons to reject a malformed author configuration (and reword the options error); they do not change any value returned for an accepted configuration.
- **Before and after:** with [385-reviewed-labs.mjs](../repairs/385-reviewed-labs.mjs) on `4b33b8e252ba243a87a86871de8ca37967633192` (before) and `937de9e53e8674d279ec087ccc6af3248116c2bb` (after): the Guess passes `makeGuess` with the same question, choices, answer 0 and why; the Lab model "Exact simulation" passes `validLabModels`; `defaults` gives the same starting values; all 4 settings of state (4 options) return the same rows and screen-reader sentence; the 3 invalid-input cases (extra key, each missing key, each unlisted value) give the same errors and shown messages. The full outputs for all 20 reviewed stops are byte-identical (SHA-256 `cf31d13022ed5af3922956c723649a47550dabf77c0ef1cab4b014c522e0dad5`, the same file as [385-reviewed-labs.json.gz](../repairs/385-reviewed-labs.json.gz)).
- **Claims:** no lesson text, simulator, Guess or lab input of this stop changed, so every claim in the review above is unchanged.
- **Tests on the candidate:** `npm test` 3333/3333; focused (`guess`, `lab-model`, `math-lab`, `math-lab-loader` and the 20 reviewed stop tests) 74/74.
- **Review:** the independent observer reviews this evidence and the candidate before this record counts as reviewed.
