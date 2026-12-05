# discord: independent scientific audit

Audit by GPT, 2026-12-04, [#64](https://github.com/alinademi/quantum-algos/issues/64), [Batch 17 #413](https://github.com/alinademi/quantum-algos/issues/413). Pinned main [fb0c9bf2aad916168dddaa9af3b263e9a7e467cf](https://github.com/alinademi/quantum-algos/commit/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf). Evidence for independent review; no lesson certification or closure.

Scope: Quantum correlations without entanglement, asymmetric measurement dependence. Required Needs: entropy-family, separability. All Needs have built lesson files.

Pinned [lesson](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/content/stops/discord.mdx), [simulator](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/discord.ts), [tests](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/discord.test.ts). Shared MathLab, math-lab.ts, Guess.astro and guess.ts inspected. Previous broad HOLD is not a certified pass. Scope at all three levels is checked below; no claim of proving source results merely by reading them.

## Claim ledger

| MDX | Type / hypothesis | Status |
|---|---|---|
| 2–6,16,22,28: gap between total and optimized classical information, directional; overlapping states cannot perfectly discriminate | Local POVM | PROVEN A,B |
| 22,28: separable CQ example nonzero B discord, A zero, worked values | Equal pure labels, overlap cosθ | PROVEN B conditional on equality/recovery theorem; full proof gap [#494](https://github.com/alinademi/quantum-algos/issues/494) |
| 28: zero discord on B iff classical on B | Arbitrary POVM, general state | SOURCE-VERIFIED Modi et al. review Sec II, independent general equality characterization [#494](https://github.com/alinademi/quantum-algos/issues/494) |
| 28,32–35; sim 7–20 | Fixed Z/X gap upper bound not optimized; endpoint zero | PROVEN A,B; 10 settings, 7 invalid, Guess Yes |

## A. Information identity

For measurement channel B→classical outcome C, I(A:C)=S(A)−Σ p_c S(A|c) by entropy of block diagonal state. DPI for quantum relative entropy, I(A:B)=D(ρ_AB||ρ_A⊗ρ_B), gives I(A:C)≤I(A:B); hence δ≥0 and fixed gap upper bound. A classical-on-B block diagonal state can be read in its diagonal label basis, preserving information. General converse uses equality in DPI/Petz recovery: the measure-and-prepare reconstruction must preserve all B conditional operators. Full fixed point decomposition not independently reconstructed, [#494](https://github.com/alinademi/quantum-algos/issues/494). Henderson–Vedral [quant-ph/0105028](https://arxiv.org/abs/quant-ph/0105028) definitions; Ollivier–Zurek [quant-ph/0105072v3](https://arxiv.org/abs/quant-ph/0105072v3) two classical MI versions; Modi et al. [1112.6238](https://arxiv.org/abs/1112.6238) Sec II definitions and vanishing discord. Original projective definition and POVM generalization differ; lesson explicitly chooses latter.

## B. Independent example

ρ_AB is equal orthogonal blocks each rank-one, spectrum (1/2,1/2,0,0), S(A)=S(AB)=1. ρ_B has trace 1, determinant sin²θ/4 so eigenvalues (1±|cosθ|)/2. Thus total I=h2((1+|cosθ|)/2). Measuring A preserves all correlation; B's pure conditional projectors commute iff same or orthogonal (their commutator has nonzero entry cosθ sinθ between 0 and π/2). If any measurement on B preserved mutual information, equality in DPI would imply a recovery channel prepares both conditional pure states from classical outcomes. To prepare distinct pure states each output with positive probability under a label must map exclusively to that pure state, so distributions disjoint. Perfect discrimination of nonorthogonal kets impossible: effect E with ⟨u|E|u⟩=1, ⟨v|E|v⟩=0 implies E u=u,E v=0 and inner product zero. Hence strict loss (optimization attained at a finite extremal POVM; full compactness/recovery argument part of follow-up). For θ=45° I≈.600876; Z joint table (1/2,0,1/4,1/4), MI =h2(.75)−.5≈.311278. X table (.25,.25,(cosθ+sinθ)²/4,(cosθ−sinθ)²/4). At same state I=0; at orthogonal θ=90° δ_B=0 though X readout loses all information and fixed gap 1. All menu numeric rows checked with classical joint-table MI, not same entropy subtraction formula. No entanglement by explicit product mixture.

Disposition: worked example and lab consistent; full zero-discord theorem remains [#494](https://github.com/alinademi/quantum-algos/issues/494). No lesson PASS.

## Shared check evidence

[Batch 17 evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-413-batch-17-evidence/docs/audits): independent numeric/menu checker, Chromium/axe runner and result logs, scoped reference GET log. All 3,269 existing tests passed; 345 pages built; typecheck 803 files, zero errors/warnings, 181 hints. Independently 181 menu combinations, 64 invalid inputs rejected and all ten Guess answers passed across the batch; tolerance 5.1e-10 absolute for nine-decimal results and relative 5.1e-10 for nonzero heat. The checker validates numeric rows and stated key outcomes, not every prose string. Real Chromium 158.0.8127.0/axe 4.14.1: eight visits per stop at 320/390/768/1280 px in light/dark, all depths, correct/incorrect Guess, keyboard controls, calculation/reset, target sizes, MathML, no console errors/overflow or automated violations. Color-contrast incomplete requires manual check; native AT not available. Scoped logged-out HTTP GET: 51/52 HTTP 200; IBM CHSH lesson anchor returned HTTP 403 (not proof of universally failed link; #9). Canonical full registry metadata command was invoked but had not completed by handoff; #7 remains. No blanket source-access PASS. Review manual/native gate {at}. Independent pre-work observer challenged scope, proof hypotheses, source bodies, exact menu outputs, attribution, and handoffs; actual reviewer remains required.
