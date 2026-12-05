# coherence-resource: independent scientific audit

Audit by GPT, 2026-12-04, [#65](https://github.com/alinademi/quantum-algos/issues/65), [Batch 17 #413](https://github.com/alinademi/quantum-algos/issues/413). Pinned main [fb0c9bf2aad916168dddaa9af3b263e9a7e467cf](https://github.com/alinademi/quantum-algos/commit/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf). Evidence for independent review; no lesson certification or closure.

Scope: Measure superposition as a resource in chosen basis. Required Needs: resource-theories. All Needs have built lesson files.

Pinned [lesson](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/content/stops/coherence-resource.mdx), [simulator](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/coherence-resource.ts), [tests](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/coherence-resource.test.ts). Shared MathLab, math-lab.ts, Guess.astro and guess.ts inspected. Previous broad HOLD is not a certified pass. Scope at all three levels is checked below; no claim of proving source results merely by reading them.

## Claim ledger

| MDX | Type | Status |
|---|---|---|
| 2–6,16,22,28: basis dependence and IO Kraus branches preserve diagonality | Fixed reference basis | PROVEN A |
| 22,28: l1 and entropy coherence monotones, dephasing formula and worked values | Finite density matrices, IO | PROVEN A |
| 28: Cr rate of distilling \|+⟩, coherence cost C_f | Asymptotic IO, vanishing error | SOURCE-VERIFIED Winter–Yang Thms 6,8; independent operational coding proof [#500](https://github.com/alinademi/quantum-algos/issues/500) |
| 28: any coherent state with incoherent ancilla can generate entanglement | IO, dimension of ancilla at least system | PROVEN B |
| 32–35 and sim 7–19 | phase-flip family, numerical row checks | PROVEN A, 20 settings, 7 invalid, Guess 1/2 |

## A. Definitions and independent proof

\|+⟩ density has both off-diagonal entries .5 in Z, diagonal in X. IO Kraus K has at most one nonzero entry per column (otherwise individual basis projector gives non-diagonal outer product). For l1 average, each output off-diagonal |Σ K_ai ρ_ij K_bj*| ≤ sum of absolute terms; i=j contributes nothing. Summing a≠b and branches yields ≤Σ_{i≠j}|ρ_ij|Σ_k ||K_k e_i|| ||K_k e_j||≤Σ_{i≠j}|ρ_ij| by Cauchy–Schwarz and completeness Σ K†K=I. Convexity adds deterministic monotonicity. Cr=min_{δ diagonal}D(ρ||δ), by identity D(ρ||δ)=S(Δρ)−S(ρ)+D(Δρ||δ); nonnegative. Apply flagged CP map (classical outcome k) to ρ and Δρ. Relative entropy contractivity and block decomposition give D≥D(p||q)+Σ p_k D(ρ_k||δ_k)≥Σ p_k Cr(ρ_k). Convexity via joint convexity and optimal diagonal states gives deterministic monotone. Imported foundational DPI/relative entropy facts; Baumgratz et al. [1311.0275v3](https://arxiv.org/abs/1311.0275v3), conditions C2a/b and Appendix F, source read. ρ=(I+rX)/2 eigenvalues (1±r)/2, Δρ=I/2, C_l1=r, Cr=1−H2((1+r)/2). Z conjugates X to −X so phase mixture multiplies r by 1−2e. r=1,e=.25 gives .5, Cr≈.188722; I/2 gives 0; endpoints exact. All menu values independent scalar entropy and matrix-entry derivation.

## B. Operational distinction

Generalized controlled addition U|i,0⟩=|i,i⟩ is permutation of product basis, hence IO. Output Σρ_ij|ii⟩⟨jj| partial transpose has orthogonal 2×2 blocks [0,ρ_ij;ρ_ji,0], eigenvalues ±|ρ_ij| for i≠j. Any nonzero coherence makes an NPT state, thus entangled by positivity of partial transpose for separable states. Converse follows IO preserving diagonal states. Streltsov et al. [1502.05876](https://arxiv.org/abs/1502.05876), Thm 2. Winter–Yang [1506.07975](https://arxiv.org/abs/1506.07975) Definition 5, Thms 6 and 8 body state distillation/cost with asymptotic copies and fidelity tending to 1; lesson should state operational hypotheses. Monotonicity gives one converse bound, not coding achievability nor cost additivity. Required independent proof gate [#500](https://github.com/alinademi/quantum-algos/issues/500); no inference from lab to rates.

Disposition: finite calculation and monotonicity proven; operational proof gate [#500](https://github.com/alinademi/quantum-algos/issues/500). No lesson PASS.

## Shared check evidence

[Batch 17 evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-413-batch-17-evidence/docs/audits): independent numeric/menu checker, Chromium/axe runner and result logs, scoped reference GET log. All 3,269 existing tests passed; 345 pages built; typecheck 803 files, zero errors/warnings, 181 hints. Independently 181 menu combinations, 64 invalid inputs rejected and all ten Guess answers passed across the batch; tolerance 5.1e-10 absolute for nine-decimal results and relative 5.1e-10 for nonzero heat. The checker validates numeric rows and stated key outcomes, not every prose string. Real Chromium 158.0.8127.0/axe 4.14.1: eight visits per stop at 320/390/768/1280 px in light/dark, all depths, correct/incorrect Guess, keyboard controls, calculation/reset, target sizes, MathML, no console errors/overflow or automated violations. Color-contrast incomplete requires manual check; native AT not available. Scoped logged-out HTTP GET: 51/52 HTTP 200; IBM CHSH lesson anchor returned HTTP 403 (not proof of universally failed link; #9). Canonical full registry metadata command was invoked but had not completed by handoff; #7 remains. No blanket source-access PASS. Review manual/native gate {at}. Independent pre-work observer challenged scope, proof hypotheses, source bodies, exact menu outputs, attribution, and handoffs; actual reviewer remains required.
