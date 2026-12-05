# self-testing: independent scientific audit

Audit by GPT, 2026-12-04, [#61](https://github.com/alinademi/quantum-algos/issues/61), [Batch 17 #413](https://github.com/alinademi/quantum-algos/issues/413). Pinned main [fb0c9bf2aad916168dddaa9af3b263e9a7e467cf](https://github.com/alinademi/quantum-algos/commit/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf). Evidence for independent review; no lesson certification or closure.

Scope: Exact maximal CHSH certifies state and measurements up to local isometries. Required Needs: tsirelson. All Needs have built lesson files.

Pinned [lesson](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/content/stops/self-testing.mdx), [simulator](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/self-testing.ts), [tests](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/self-testing.test.ts). Shared MathLab, math-lab.ts, Guess.astro and guess.ts inspected. Previous broad HOLD is not a certified pass. Scope at all three levels is checked below; no claim of proving source results merely by reading them.

## Claim ledger

| MDX / simulator | Type | Status |
|---|---|---|
| 2–6,16–22,28–32,40–62: true CHSH maximum gives extracted Φ+, on-state measurement action, junk | Separate tensor factors, free inputs, quantum reflections | PROVEN A |
| 22,34,48: i.i.d. is a statistical model not exact hypothesis | Fixed distribution | PROVEN by exact proof; sim verdict contradicts it, FALSE [#495](https://github.com/alinademi/quantum-algos/issues/495) |
| 32,68,72–75; sim devices/stats | 16 exact conditional probabilities and five modeled devices | PROVEN B; 5 settings, 4 invalids; Guess index 1 |
| 34,64–66: robust bounds, histories, 2.11 threshold | Extractability metric with exact score | SOURCE-VERIFIED Kaniewski analytic bound; independent quantitative theorem and history unresolved [#499](https://github.com/alinademi/quantum-algos/issues/499) |
| 68: all finite-dimensional pure bipartite entangled states self-testable and one-inequality question attributed to 2017 paper | General theorem, historical scope | UNRESOLVED proof and historical source [#499](https://github.com/alinademi/quantum-algos/issues/499) |

## A. Independent exact rigidity

The SOS square in :53 follows from A_x²=B_y²=I and commuting sides; vanishing expected sum forces P_iψ=0. Write Z_A=A0, X_A=A1; define Z'_B=(B0+B1)/√2 and X'_B=(B0−B1)/√2. They match Alice on ψ and square to I on ψ. Let Z_B and X_B be their signs via functional calculus (assign +1 on null subspace). Since (Z'_B²−I)ψ=0, sign agrees with Z'_B on ψ, similarly X. On the support of Bob's reduced state, these operators are reflections; support invariant because Z_Bψ=Z_Aψ, X_Bψ=X_Aψ and Alice's are unitaries. By the same reasoning Alice's support invariant. Applying cross-party commutation to the relations gives {Z_A,X_A}ψ={Z_B,X_B}ψ=0, implying anticommutation on reduced supports (Schmidt decomposition, including purification). Thus X maps +Z eigenspace unitarily onto −Z eigenspace. Map v_+ to |0⟩v_+ and v_- to |1⟩Xv_-; orthogonality and norm preservation give isometry (extend to unused subspace with additional junk). Then Z and X act as Pauli Z,X on the extracted qubits. Z_Aψ=Z_Bψ enforces joint support |00⟩,|11⟩; X_Aψ=X_Bψ forces their junk vectors equal. Normalization gives Φ+⊗ξ; B0,B1 act as (Z_B±X_B)/√2 on ψ by original relation. Dilation of general binary POVM contractions to reflections as in Tsirelson preserves statistics. No repeated-round hypothesis appears. This also proves the on-state anticommutation and eigenvalue diagnostics. Šupić–Bowles [1904.10042](https://arxiv.org/abs/1904.10042), §§3,4 source body.

## B. Independent readouts and contradiction

For binary outcomes signs u,w, P=(1+u⟨A⟩+w⟨B⟩+uw⟨AB⟩)/4. On Φ+, E00=E01=E10=1/√2,E11=−1/√2 and marginals unbiased, hence (1±1/√2)/4≈.4268,.0732. Singlet sign swap in XZ plane restores all these; extra unmeasured normalized junk factors out; overlap singlet/Φ+ zero. Product |00⟩ measured Z always outputs 00, S=2. Partial cos30°|00⟩+sin30°|11⟩ has local z=.5, T=diag(√3/2,−√3/2,1); Bob optimum cos ξ=2/√7, sin ξ=√3/√7, S=2√(1+3/4)=√7; optimum from orthogonal sum/difference axes and top two eigenvalues of TᵀT. For each setting use above probabilities, anti norms 0 for Alice, 2|cos2ξ| for Bob, residual from 2cosξ ZZ+2sinξ XX−2√2I. Independent checker confirms all 16, norms, overlap and differences for every device. Exact score below threshold cannot certify perfect Φ+ because noisy state can realize each allowed S in [−2√2,2√2]. At |S|≤2 score alone is compatible with convex mixture of deterministic extremes.

P2 contradiction: self-testing.ts:91–94 near-bound verdict explicitly says exact self-test assumes i.i.d.; MDX :3,34,48 says no. Remove i.i.d. from theorem verdict; preserve statistical caveat. [#495](https://github.com/alinademi/quantum-algos/issues/495).

## C. Robustness and scope

Kaniewski [1604.08176](https://arxiv.org/abs/1604.08176), CHSH extractability bound section, operator inequality with threshold (16+14√2)/17≈2.1058 and fidelity maximized over local channels, read. Product output maximum 1/2 by Schmidt decomposition; bound better above threshold. Independent reconstruction of operator inequality and O(ε^1/4) vector-norm estimate plus arbitrary-dimensional pure-state theorem outstanding [#499](https://github.com/alinademi/quantum-algos/issues/499); source verification is not theorem proof. Mayers–Yao [quant-ph/0307205v3](https://arxiv.org/abs/quant-ph/0307205v3) theorem, three observables; Šupić–Bowles §§5,7, Table 2 for review. Distinguish historical open-at-publication from current claim. No experimental data is asserted.

Disposition: FIX [#495](https://github.com/alinademi/quantum-algos/issues/495), proof gates [#499](https://github.com/alinademi/quantum-algos/issues/499). No lesson PASS.

## Shared check evidence

[Batch 17 evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-413-batch-17-evidence/docs/audits): independent numeric/menu checker, Chromium/axe runner and result logs, scoped reference GET log. All 3,269 existing tests passed; 345 pages built; typecheck 803 files, zero errors/warnings, 181 hints. Independently 181 menu combinations, 64 invalid inputs rejected and all ten Guess answers passed across the batch; tolerance 5.1e-10 absolute for nine-decimal results and relative 5.1e-10 for nonzero heat. The checker validates numeric rows and stated key outcomes, not every prose string. Real Chromium 158.0.8127.0/axe 4.14.1: eight visits per stop at 320/390/768/1280 px in light/dark, all depths, correct/incorrect Guess, keyboard controls, calculation/reset, target sizes, MathML, no console errors/overflow or automated violations. Color-contrast incomplete requires manual check; native AT not available. Scoped logged-out HTTP GET: 51/52 HTTP 200; IBM CHSH lesson anchor returned HTTP 403 (not proof of universally failed link; #9). Canonical full registry metadata command was invoked but had not completed by handoff; #7 remains. No blanket source-access PASS. Review manual/native gate {at}. Independent pre-work observer challenged scope, proof hypotheses, source bodies, exact menu outputs, attribution, and handoffs; actual reviewer remains required.
