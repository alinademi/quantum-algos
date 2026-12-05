# quantum-thermo: independent scientific audit

Audit by GPT, 2026-12-04, [#67](https://github.com/alinademi/quantum-algos/issues/67), [Batch 17 #413](https://github.com/alinademi/quantum-algos/issues/413). Pinned main [fb0c9bf2aad916168dddaa9af3b263e9a7e467cf](https://github.com/alinademi/quantum-algos/commit/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf). Evidence for independent review; no lesson certification or closure.

Scope: Landauer heat bound and quantum thermal transition constraints. Required Needs: resource-theories, von-neumann-entropy. All Needs have built lesson files.

Pinned [lesson](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/content/stops/quantum-thermo.mdx), [simulator](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/quantum-thermo.ts), [tests](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/quantum-thermo.test.ts). Shared MathLab, math-lab.ts, Guess.astro and guess.ts inspected. Previous broad HOLD is not a certified pass. Scope at all three levels is checked below; no claim of proving source results merely by reading them.

## Claim ledger

| MDX | Type / assumptions | Status |
|---|---|---|
| 2–6,16,22,28–36: ideal erasure heat ≥kBT ln2 h2(p); assumptions independent Gibbs bath and no entropy sinks, cyclic control | Fixed H bath, joint unitary, T>0 | PROVEN A; original F05/#398 repaired |
| 16,22,36: finite bath strict for entropy decrease, impossible full-rank reset; correlation counterexample; ideal limit | Finite full-rank Gibbs; reversible limiting reservoirs | PROVEN A for bound, rank, counterexample; approximate attainability source verified and constructive outline B |
| 22,38: thermal operations, Gibbs free state, monotone free energy | Fixed bath T/H, energy-conserving unitary | PROVEN C |
| 16,22,38: generalized second laws, small systems, coherence | Finite systems; catalytic restrictions need qualification | SOURCE-VERIFIED Brandão et al., Goold et al.; theorem/domain gate [#498](https://github.com/alinademi/quantum-algos/issues/498) |
| 42–45, sim 7–21: independent bits entropy and ideal heat | No physical measurement or engine | PROVEN A; 45 settings, 10 invalid, Guess 81% |

## A. Exact identity and edge cases

Let s=-trρ lnρ (dimensionless natural units) and initial ρ_A⊗τ_B, final ρ' same global entropy. I'=s(A')+s(B')−s(A)−s(τ); rearrange s(B')−s(τ)=Δs+I'. Gibbs lnτ=−βH−lnZ implies D(ρ'_B||τ)=βQ−(s(B')−s(τ)). Hence βQ=Δs+I'+D≥Δs by subadditivity and Klein inequality. Full reset Δs=ln2 h2(p). Equality implies D=0 hence B unchanged, I=0 and Δs=0. Therefore positive entropy removal strictly exceeds bound for finite reservoir, not zero-entropy case. If p∈(0,1), initial rank 2d_B, exact pure A final forces product support rank≤d_B, impossible under unitary. Memory counterexample: 1/2 mixtures of MA=00,11 map reversibly to 00,10, entropy one bit remains joint, zero heat with degenerate Hamiltonian. No old finding reopened; #398 fixed the exact wording. k_B=1.380649e−23 J/K; at 300 K kBT ln2≈2.87098e−21 J. For independent bits add entropy; p=.75 h2≈.811278, p=0 or1 exact 0. All 45 rows checked using natural entropy and specified rounding.

## B. Limit

A sequence of Gibbs ancillary bits with probabilities approaching pure state, swap each in turn. Per step entropy decrease is difference of binary entropies; heat added to each bath bit equals Δpopulation times its gap. Choose gap matching next Gibbs bias: βE=ln((1−q)/q). This yields Riemann sum approaching ∫ ln((1−q)/q)dq = entropy decrease, starting at bias p (relabel known basis if needed), with finite terminal q>0 and increasing number of small steps, then q→0; integrable endpoint. Control reset/restoring degeneracy work accounted separately from bath heat. Reeb–Wolf [1306.4352v3](https://arxiv.org/abs/1306.4352v3) Theorem 3, Cor 4, Prop 5,6 and Prop 8 pp.9–21 body read. Finite exact reset not attained; approximate limit is not physical zero-speed device data.

## C. Thermal free energy

Energy preserving unitary and Gibbs append/discard maps γ→γ because total Gibbs ∝exp(−β(H⊗I+I⊗H_B)) is invariant. F(ρ)−F(γ)=kBT D(ρ||γ) (natural units), so relative entropy DPI yields monotonicity. Generalized second laws involve specific Rényi divergences and catalytic return/error hypotheses, especially energy-diagonal (“classical”) states; general coherent transitions have further constraints. Brandão et al. [1305.5278](https://arxiv.org/abs/1305.5278), sections on classical/quantum second laws and cyclic catalysts; [1111.3882](https://arxiv.org/abs/1111.3882) thermal operations; Goold et al. [1505.07835v3](https://arxiv.org/abs/1505.07835v3) Sec III Example 3 and Sec VI thermal machines. Independent proof of family and precise applicability still needed [#498](https://github.com/alinademi/quantum-algos/issues/498). No machine efficiency or measured heat claim.

Disposition: historical Landauer repair confirmed, finite lab passed; generalized transition proof/scope [#498](https://github.com/alinademi/quantum-algos/issues/498). No lesson PASS.

## Shared check evidence

[Batch 17 evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-413-batch-17-evidence/docs/audits): independent numeric/menu checker, Chromium/axe runner and result logs, scoped reference GET log. All 3,269 existing tests passed; 345 pages built; typecheck 803 files, zero errors/warnings, 181 hints. Independently 181 menu combinations, 64 invalid inputs rejected and all ten Guess answers passed across the batch; tolerance 5.1e-10 absolute for nine-decimal results and relative 5.1e-10 for nonzero heat. The checker validates numeric rows and stated key outcomes, not every prose string. Real Chromium 158.0.8127.0/axe 4.14.1: eight visits per stop at 320/390/768/1280 px in light/dark, all depths, correct/incorrect Guess, keyboard controls, calculation/reset, target sizes, MathML, no console errors/overflow or automated violations. Color-contrast incomplete requires manual check; native AT not available. Scoped logged-out HTTP GET: 51/52 HTTP 200; IBM CHSH lesson anchor returned HTTP 403 (not proof of universally failed link; #9). Canonical full registry metadata command was invoked but had not completed by handoff; #7 remains. No blanket source-access PASS. Review manual/native gate {at}. Independent pre-work observer challenged scope, proof hypotheses, source bodies, exact menu outputs, attribution, and handoffs; actual reviewer remains required.
