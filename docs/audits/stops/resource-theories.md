# resource-theories: independent scientific audit

Audit by GPT, 2026-12-04, [#66](https://github.com/alinademi/quantum-algos/issues/66), [Batch 17 #413](https://github.com/alinademi/quantum-algos/issues/413). Pinned main [fb0c9bf2aad916168dddaa9af3b263e9a7e467cf](https://github.com/alinademi/quantum-algos/commit/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf). Evidence for independent review; no lesson certification or closure.

Scope: One resource framework covering entanglement, coherence, magic and heat. Required Needs: locc, entanglement-measures. All Needs have built lesson files.

Pinned [lesson](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/content/stops/resource-theories.mdx), [simulator](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/resource-theories.ts), [tests](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/resource-theories.test.ts). Shared MathLab, math-lab.ts, Guess.astro and guess.ts inspected. Previous broad HOLD is not a certified pass. Scope at all three levels is checked below; no claim of proving source results merely by reading them.

## Claim ledger

| MDX | Type | Status |
|---|---|---|
| 2–3,16,22,28: free state, resource-preserving CPTP, monotonicity, four resource models | Definitions, selected free-operation classes (not unique) | PROVEN A |
| 5–6,16,28: partial order, entropy not complete for dimension ≥3 | Pure bipartite deterministic LOCC | PROVEN B |
| 22,28: Bell pair to less entangled pair but not reverse; p≤q | sorted two Schmidt values | PROVEN B |
| 32–35 / sim 7–19 | majorization special case, not mixed-state optimizer | PROVEN B: 16 settings, 7 invalid, Guess Yes |

## A. Framework

Free operations preserve free states by definition; deterministic monotone M(Eρ)≤M(ρ) defines monotonicity, stronger average selective condition separate. LOCC maps convex products to convex products branch-by-branch; incoherent Kraus maps preserve diagonality; Clifford conjugation maps Pauli stabilizer generators to Pauli generators; measuring Pauli updates stabilizer subgroup or determines an existing eigenvalue, and discard yields mixtures of stabilizers (trace out kills nonidentity local Paulis). Thus stabilizer free hull preserved. Thermal operation with Gibbs ancilla has global joint Gibbs initial free state, total-energy-conserving unitary commutes with Gibbs, discard returns Gibbs. Different resources genuinely differ: |+⟩ is local free stabilizer but coherent in Z. Source body Chitambar–Gour [1806.06107v3](https://arxiv.org/abs/1806.06107v3), Sec III free maps/measures. No claim free ops uniquely defined by free states.

## B. Independent majorization argument

For pure Schmidt weights x,y descending, deterministic LOCC iff x≺y. Sufficiency: majorization theorem (convex hull of permutations; follows by iterative two-coordinate averaging) gives x=Σ_j w_j P_j y. Alice diagonal measurement K_j=√w_j diag(√((P_j y)_i/x_i)) on support x_i>0. Completeness follows entrywise; arbitrary completion on null subspace. Each outcome gives permuted target amplitudes; both correct permutation locally. Necessity: sum of k smallest eigenvalues of reduced density is min over rank-k projectors tr(Pρ), hence concave and invariant under unitaries. For a local operation on Alice, Bob's average marginal unchanged; concavity implies expected tail sum cannot increase; analogous other side uses Alice marginal and pure Schmidt equality. Compose branches, so for deterministic target tail sums x≥y, equivalent prefix sums x≤y. Applies to arbitrary finite-round deterministic pure-state LOCC and limit via continuity. Nielsen [quant-ph/9811053](https://arxiv.org/abs/quant-ph/9811053), theorem and proof.

Two sorted weights p,q: only prefix p≤q; H'(p)=log₂((1−p)/p)≤0 with strict decrease for p>1/2. For 3 weights (0.4,0.4,0.2), H≈1.521928; other (0.5,0.25,0.25), H=1.5. Prefix crossings .4<.5 but .8>.75 show no deterministic conversion either way. Source .5, target .75 works; reverse fails. All menu entropies, both directions, endpoints and Guess independently matched, no explicit protocol in lab (disclosed).

Disposition: no confirmed scientific defect in this scoped audit; native/manual/source gate and independent reviewer still pending. No lesson PASS.

## Shared check evidence

[Batch 17 evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-413-batch-17-evidence/docs/audits): independent numeric/menu checker, Chromium/axe runner and result logs, scoped reference GET log. All 3,269 existing tests passed; 345 pages built; typecheck 803 files, zero errors/warnings, 181 hints. Independently 181 menu combinations, 64 invalid inputs rejected and all ten Guess answers passed across the batch; tolerance 5.1e-10 absolute for nine-decimal results and relative 5.1e-10 for nonzero heat. The checker validates numeric rows and stated key outcomes, not every prose string. Real Chromium 158.0.8127.0/axe 4.14.1: eight visits per stop at 320/390/768/1280 px in light/dark, all depths, correct/incorrect Guess, keyboard controls, calculation/reset, target sizes, MathML, no console errors/overflow or automated violations. Color-contrast incomplete requires manual check; native AT not available. Scoped logged-out HTTP GET: 51/52 HTTP 200; IBM CHSH lesson anchor returned HTTP 403 (not proof of universally failed link; #9). Canonical full registry metadata command was invoked but had not completed by handoff; #7 remains. No blanket source-access PASS. Review manual/native gate {at}. Independent pre-work observer challenged scope, proof hypotheses, source bodies, exact menu outputs, attribution, and handoffs; actual reviewer remains required.
