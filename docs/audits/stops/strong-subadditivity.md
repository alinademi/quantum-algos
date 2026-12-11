# Strong subadditivity (#45, batch 15)
Base 0c3830f1f6071d7ce98d86317d57f4be246f0bbd; 2026-12-04. Curriculum 301 Needs entropy-family built. Lines src/content/stops/strong-subadditivity.mdx; sim/test src/lib/sims/strong-subadditivity{,.test}.ts, common MathLab/Guess/Depth. Observer challenged exact equality/unused support, not merely numerics.
| Claim / location | Evidence/status |
|---|---|
| 2–6,16–28,34–46: SSA, CMI and conditional entropy equivalent, loss of conditioning cannot improve, quantum not classical proof | PROVEN A |
| 24,50: GHZ gap1, classical copy zero, W h₂(1/3), dephased gap 1−h₂((1+x)/2) | PROVEN D |
| 40,46: SSA via partial trace DPI; historical inline Uhlmann source | PROVEN implication; P3 clarify this instance, not full DPI assertion; reader 503 P2 #472 |
| 28,48: conditional entropy can be negative, weak monotonicity/subadditivity and bound −log₂d_A, assisted-capacity formula concave/additive | PROVEN B; wording P3 #472 |
| 50: equality iff quantum Markov block decomposition; classical conditional independence | PROVEN C both directions |
| 56–59: five families, threshold 1e−9, no numerical proof or decomposition | 25/25 analytic spectra; Guess exactly1 |
## A.
Expand D(ρ_ABC||ρ_A⊗ρ_BC)−D(ρ_AB||ρ_A⊗ρ_B)=S(AB)+S(BC)−S(B)−S(ABC). Product support includes actual state by positivity (zero expectations on kernel marginal). Apply #44 proof to partial trace C. Algebra gives I(A:C|B)=I(A:BC)−I(A:B)=S(A|B)−S(A|BC); zero or positive. This is one special case of DPI. Conditional entropy may be negative; ordinary S is always nonnegative.
## B.
B trivial → subadditivity. Purify ABC with D: SSA S(AB)+S(AD)≥S(A)+S(ABD); complement identities and relabel give S(AB)+S(BC)≥S(A)+S(C). For purification of AB by C, S(A|B)=−S(A|C)≥−S(A)≥−log₂d_A by subadditivity; maximally entangled if d_B≥d_A reaches bound. For channel isometry input→BE, assisted formula I(reference:B)=S(B)+S(B|E). S(B|E) concave by applying SSA to a classical ensemble label; S(B) concave by spectral KL identity. For product channels on arbitrary joint input, S(B1B2)≤ΣS(B_i), and conditional chain plus SSA gives S(B1B2|E1E2)≤Σ S(B_i|E_i). Product input achieves equality at separate maximizers. This proves concavity/additivity of the formula, not an independent coding theorem for capacity.
## C. Equality: complete argument for finite dimensions
From A and the equality proof #44, recovery from AB→ABC is id_A⊗R_{B→BC} (Petz expression factor cancellation on support of ρ_A). Recover ρ_ABC, hence E=Tr_C R fixes ρ_B and every A matrix coefficient of ρ_AB. Restrict B to supp ρ_B (Kraus positivity); faithful fixed state σ. For E† unital CP, fixed X has Schwarz positive gap E†(X†X)−X†X, trace against σ zero by fixed σ, so gap zero; same for XX†. In Stinespring E†(Y)=V†π(Y)V, gap zero means (I−VV†)π(X)V=0 and similarly X†. Thus E†(XY)=X E†Y and E†(YX)=E†Y X for fixed X. Fixed elements form unital *-algebra. Cesaro P†=lim_N N^-1Σ(E†)^k is unital CP projection onto it (bounded powers, geometric averages; no nontrivial Jordan block for modulus 1).
Finite-dimensional *-algebra structure: simultaneous central minimal projections split into simple blocks. Within simple block choose minimal projections; partial isometries connecting equivalent projections form matrix units E_ij, each minimal projection carries identical multiplicity space. Hence algebra acts as ⊕ M(L_j)⊗I(R_j). Bimodule property inherited by P† kills offblock pieces and maps A_L⊗B_R to A_L⊗I_R f_j(B_R), since image of I_L⊗B_R commutes with full M(L_j) in the block. Positive unital functional f_j(B)=Tr τ_j B. Dual range fixed states exactly ⊕ X_L⊗τ_R (no offblocks). This proves lemma used in #39.
Apply to every matrix coefficient in A: ρ_AB=⊕_j q_jρ_AL⊗τ_R. On any normalized x_L⊗τ_R, E returns x_L⊗τ_R. R output B confined to that block by positivity; channel from L to LRC has identity marginal on L. Its Choi matrix has rank-one maximally entangled marginal on input-reference/L, thus factors with fixed ω_RC (positive matrix supported on pure marginal's tensor complement). It is x_L→x_L⊗ω_RC. Therefore ρ_ABC=⊕_j q_j ρ_AL⊗ω_RC; unsupported part of B can be any zero-weight block. Conversely block entropy H(q)+ΣqS(state_j), additivity on tensor factors, substitution cancels all terms. For classical diagonal state gap is weighted KL(P_AC|b||P_A|b P_C|b), zero iff independence in every positive-weight b. No assumption of equality from finite numerical tolerance.
## D.
Pure GHZ S(ABC)=0, B,AB,BC entropy1. Classical correlated 000/111 has all four entropies1; Bell_AB⊗independent C yields gap0 by additivity. W pure, all one-/two-qubit nonzero spectra (2/3,1/3), gap h₂(1/3). Dephased GHZ block eigenvalues (1±x)/2, B,AB,BC fixed uniform pair; gap1−h₂((1+x)/2). With white noise, eigenvalues of d-dimensional family shift to (1−x)/d and plus x times eigenvalues of original reduction; independent code derives reduced spectra, tests all 25 settings, signed gaps and correct zero threshold 1e−9. Guess exactly1. No general spectral proof from menu.
## Source bodies and gates
Watrous §5.2.3 Thms 5.35/5.36 pp288–289; Nielsen–Petz A Simple Proof of the Strong Subadditivity Inequality, quant-ph/0408130v3, proof incl inverse operator-convexity lemmas; Hayden–Jozsa–Petz–Winter quant-ph/0304007v2 (2004 journal), eq6/Theorem6; Preskill 1604.07450v5 §10.2.3. All bodies downloaded. 1973 Lieb–Ruskai historical and Lindblad1975 gap #476; Uhlmann 1977 cached original body, §4 Prop14 and §5 Props17–18 Eq62, direct reader503; #472 retains attribution and accessible exact proof. Rows1679–1681 access 200. Baseline browser visits no overflow, automatic checks; #411 logs. #7/#9/#475 open. FIX wording/readership; corrected science supported; no lesson PASS yet.


## Follow-up under #519 and #526 (Claude, 2026-12-05)

Candidate: `main` at `c93452b`. Lesson changes since the audited main `0c3830f`: #472 (Uhlmann reader link removed; wording on conditional entropy). Verdict: **PASS**, subject to the observer.

Every ledger row above was read again against the candidate lesson, simulator and test:
- SSA is PROVEN in section A from the data-processing proof of #44 (Petz's method, including equality); the equality case in section C matches Hayden, Jozsa, Petz and Winter Theorem 6 (p. 4); Watrous Theorems 5.35–5.36 (pp. 288–289) carry the reader's proof.
- The credits to Lieb and Ruskai 1973, Lindblad 1975 and Uhlmann 1977 rest on Nielsen and Petz p. 2 and Hayden et al. p. 3; the originals are recorded gaps in the [historical record](../batch-15-historical.md).

**Sources.** All references this lesson uses are in the [batch 15 source manifest](../batch-15-sources.md) (watrous-tqi, preskill-2016-shannon, nielsen-2004-ssa, hayden-2004-ssa-equality): fetched logged out, HTTP 200, version, SHA-256, license and the locations checked. The full `--links` replay is recorded under [#523](../reference-links-523.md); none of its 5 environment-blocked links is used by this lesson.

**Gates on the candidate** (details in the [batch 15 index](../batch-15.md)): npm test, build and offline reference check; the independent checks of every lab setting, invalid input and the Guess key; browser checks at 320, 390, 768 and 1280 px; native screen reader and manual WCAG checks (#475).

## Coverage pin (Claude, 2026-12-06)

Reviewed revision of `strong-subadditivity` for [coverage.json](../coverage.json): `eefefc765dc154f65a3e88c5f9357b238f1789dc`, the batch 15 candidate that passed the observer (#411). The inputs the checker tracks for this stop are the same there as on `main` at `1e5b8d3`, apart from this report (#542).

## Scoped refresh for #384 (Claude, 2026-12-11)

Reviewed revision of `strong-subadditivity` for [coverage.json](../coverage.json): `53a84f2d962f126e3cd1ae50b54fc568e038beeb`, the #384 candidate (issue branch `issue-384-gate-lab-contracts` merged with the main merge queue at `62bbb35c5249d355631ff88ea4e927d897361450`). The commit that adds this section changes only this report, other stop reports and coverage.json, so every other tracked input is the same there as at `53a84f2d962f126e3cd1ae50b54fc568e038beeb`. The original report above is kept.

- **Changed input:** `src/lib/sims/gate-lab.ts` only (the #384 gate-lab contract checks). Snapshot diff of the checker inputs between `62bbb35c` and `53a84f2d962f126e3cd1ae50b54fc568e038beeb`: that one path, apart from this report.
- **Why it is tracked here:** `src/lib/sims/gate-lab.test.ts` names no stop and imports `src/lib/quantum.ts`, which this stop uses, so the checker attaches it and its helper `gate-lab.ts` to this stop.
- **Runtime reach:** none. The closure of this stop's MDX, simulator and shared stop components does not contain `gate-lab.ts`, and the only lab is MathLab, whose client loader globs per-stop simulators by name and does not list `gate-lab` (checked with the checker's own `closure`).
- **Claims and outputs:** no lesson text, simulator, Guess or lab input of this stop changed, so every claim, lab setting and Guess answer is the same as in the review above. Focused tests on the candidate: `gate-lab-contracts.test.ts`, `gate-lab.test.ts` and the six affected stop tests, 41/41 pass.
- **Review:** the independent observer reviews this evidence and the candidate before this record counts as reviewed.
