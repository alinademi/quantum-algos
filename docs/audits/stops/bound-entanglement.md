# bound-entanglement: independent scientific audit

Audit by GPT, 2026-12-04, [#59](https://github.com/alinademi/quantum-algos/issues/59), [Batch 17 #413](https://github.com/alinademi/quantum-algos/issues/413). Pinned main [fb0c9bf2aad916168dddaa9af3b263e9a7e467cf](https://github.com/alinademi/quantum-algos/commit/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf). Evidence for independent review; no lesson certification or closure.

Scope: Entangled states with no distillation at positive rate. Required Needs: separability, entanglement-distillation. All Needs have built lesson files.

Pinned [lesson](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/content/stops/bound-entanglement.mdx), [simulator](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/bound-entanglement.ts), [tests](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/bound-entanglement.test.ts). Shared MathLab, math-lab.ts, Guess.astro and guess.ts inspected. Previous broad HOLD is not a certified pass. Scope at all three levels is checked below; no claim of proving source results merely by reading them.

## Claim ledger

| Pinned MDX lines and claim | Hypotheses / type | Status / argument |
|---|---|---|
| 2–3,16,22,28: PPT entangled states have zero distillable entanglement under LOCC | Finite dimensional bipartite, tensor copies, asymptotic near-Bell pairs | PROVEN A |
| 5–6: PPT iff separable in 2×2, 2×3, not larger generally | Positive-map criterion | SOURCE-VERIFIED Horodecki et al., [quant-ph/9605038](https://arxiv.org/abs/quant-ph/9605038), Thms 1–3; independent decomposition proof unresolved [#493](https://github.com/alinademi/quantum-algos/issues/493) |
| 22,28: all two-qubit entangled states distillable | NPT, local filtering, recurrence/hashing | SOURCE-VERIFIED Horodecki et al. [quant-ph/9607009](https://arxiv.org/abs/quant-ph/9607009), filtering and purification pp. 2–3; full converse operational proof unresolved [#493](https://github.com/alinademi/quantum-algos/issues/493) |
| 22,28: five orthonormal UPB vectors, complement rank 4, positive, PPT and entangled | Tiles construction, standard basis | PROVEN B |
| 3,16,22,28: NPT bound entanglement was open, new November 2026 preprint makes claim | Not established theorem | SOURCE-VERIFIED Faisal v2 2026-12-01, Thms 1–3 (v1 dimension 8; v2 adds all d≥3); state remains attributed. New version follow-up [#493](https://github.com/alinademi/quantum-algos/issues/493) |
| 32–35 and sim 6–25: PPT states purity, rate and Guess | Only two fixed density matrices | PROVEN B; test below |

## A. PPT obstruction (independent)

For separable ρ=Σ p_i A_i⊗B_i, partial transpose is Σ p_i A_i⊗B_i^T≥0. A product Kraus branch sends ρ^Γ to (K_A⊗K_B*)ρ^Γ(K_A†⊗K_B^T), positive. Branch summation, conditioning with nonzero probability, and tensors preserve positivity. Thus every finite LOCC output of PPT input remains PPT. For any PPT σ on d×d, ⟨Φ_d|σ|Φ_d⟩=tr(σ^Γ F/d)≤1/d because F≤I, trσ^Γ=1. In particular no Bell output can approach unit fidelity, so no positive-rate distillation. I/9 separable as uniform computational-basis mixture. Source body: Horodecki et al. 1998, [quant-ph/9801069v1](https://arxiv.org/abs/quant-ph/9801069v1), equations (4)–(10).

## B. UPB proof and new preprint

The five product kets in :28 are normalized; any distinct pair has at least one orthogonal local factor (including stopper, whose local dot with differences is zero). On each subsystem the five local directions are e0,e2,e0−e1,e1−e2,s (permuted). Every triple is independent: with both e0,e2 the remaining vector has nonzero e1 component; triples with one or zero of them have nonzero determinant by expansion (difference vectors span the zero-sum plane, s is perpendicular). A product ket orthogonal to all five would assign each constraint to its A or B factor, so one factor must be orthogonal to at least three independent directions, forcing zero. P²=P rank 5; (I−P)/4 spectrum four 1/4 and five 0; trace 1, purity 1/4. Real B projectors transpose unchanged. A positive sum of product projectors cannot have a range smaller than the span of its kets (kernel is intersection), so separability impossible. Bennett et al. [quant-ph/9808030](https://arxiv.org/abs/quant-ph/9808030), Tiles construction and Lemma 1 body. I/9 purity 1/9; both transpose entry changes zero, exact support checked by projection argument. 2 settings, 4 invalids, Guess No.

Faisal [2611.34921v2](https://arxiv.org/html/2611.34921v2), introduction and Sections IV–VII read: J±Q PSD, input-transposed Q PSD and (J−Q)V=0 are stated certificate. Tensor positivity follows expanding J=J_++J_−, Q=J_+−J_−; odd-parity terms give J^⊗n−Q^⊗n≥0. Actual certificate matrices and reversed block-to-undistillability lemma not fully independently verified. For v1 state (23I−3F)/1448, eigenvalues (23±3)/1448 positive, trace (23·64−3·8)/1448=1; F^Γ=8Φ, partial-transpose eigenvalue −1/1448 on Φ. NPT verified, not boundness. v2 claims stronger theorem, still an attributed preprint. No claim of falsity or settlement.

Disposition: required independent proof gates and current preprint update [#493](https://github.com/alinademi/quantum-algos/issues/493); no novel defect in the finite model. No lesson PASS.

## Shared check evidence

[Batch 17 evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-413-batch-17-evidence/docs/audits): independent numeric/menu checker, Chromium/axe runner and result logs, scoped reference GET log. All 3,269 existing tests passed; 345 pages built; typecheck 803 files, zero errors/warnings, 181 hints. Independently 181 menu combinations, 64 invalid inputs rejected and all ten Guess answers passed across the batch; tolerance 5.1e-10 absolute for nine-decimal results and relative 5.1e-10 for nonzero heat. The checker validates numeric rows and stated key outcomes, not every prose string. Real Chromium 158.0.8127.0/axe 4.14.1: eight visits per stop at 320/390/768/1280 px in light/dark, all depths, correct/incorrect Guess, keyboard controls, calculation/reset, target sizes, MathML, no console errors/overflow or automated violations. Color-contrast incomplete requires manual check; native AT not available. Scoped logged-out HTTP GET: 51/52 HTTP 200; IBM CHSH lesson anchor returned HTTP 403 (not proof of universally failed link; #9). Canonical full registry metadata command was invoked but had not completed by handoff; #7 remains. No blanket source-access PASS. Review manual/native gate {at}. Independent pre-work observer challenged scope, proof hypotheses, source bodies, exact menu outputs, attribution, and handoffs; actual reviewer remains required.
