# BQP-complete problems: independent scientific audit
Audit by GPT, 2026-12-04. [Issue #26](https://github.com/alinademi/quantum-algos/issues/26), batch [#409](https://github.com/alinademi/quantum-algos/issues/409). Pinned main commit [53617f0e5751bc717311773f355cad38493e850a](https://github.com/alinademi/quantum-algos/commit/53617f0e5751bc717311773f355cad38493e850a). This is evidence for independent review, not a closure or release certificate.

Curriculum Scope: The hardest problems for quantum computers: simulating local Hamiltonians, approximating the Jones polynomial.

Needs: bqp, simulation. All listed Needs exist as built MDX.

Pinned files: [lesson](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/content/stops/bqp-complete.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/lib/sims/bqp-complete.ts), [tests](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/lib/sims/bqp-complete.test.ts); common MathLab.astro, math-lab.ts, Guess.astro and guess.ts inspected. Historical broad audit entry HOLD, not a prior independently certified result.


## Claim ledger

| Original MDX | Type and scope | Status |
|---|---|---|
| 3,5–6,16,22,28: BQP-complete means efficient bounded-error quantum promise decision and every BQP problem reduces classically | Uniform polynomial-size circuits; deterministic polynomial many-one reductions of promise problems | PROVEN P1. |
| 22,28: circuit acceptance gap 2/3 versus 1/3; RY(120°) gives 3/4 | Standard rotation and zero input, computational readout | PROVEN P1/P4. |
| 22,28: suitable local-H evolution tasks complete, hardness via circuit encoding and membership via local simulation | Bounded describable k-local terms, polynomial evolution, computational readout gap | PROVEN explicit P2; original unspecified 'suitable' task needs precise example #427. |
| 28: Wocjan–Zhang LHES, PES, LUAE BQP-complete | Their sampling/estimation definitions, BPP oracle reductions; not same as many-one decision | SOURCE-VERIFIED Thms 1–5. P2 model distinction #427. |
| 22,28: normalized additive Jones at appropriate roots and plat closure BQP-complete; exact/relative accuracy not implied | Fixed suitable root, braid length and strands polynomial, normalization and precision specified; decision vs estimation distinction | SOURCE-VERIFIED AJL Theorem 1.2–1.3; independent Jones representation/density gap #434; precision needs explicit #427. |
| 22,28: ground energy not generic BQP-complete problem | Different task, no claim of unconditional separation | Definition/task distinction; accurately limits assertion. |
| 34,38–41; sim 6–16 | Ideal probability, classification under promise, not reduction | PROVEN P4, all 5 settings and Guess Yes. |

## P1. Circuit acceptance completeness

Input description of quantum circuit U, classical input x encoded in circuit, initial |0^m>, accepting last (or designated) output. Promise p≥2/3 versus p≤1/3 (arbitrary behavior for intermediate p). The quantum membership algorithm runs U independent times and checks accept majority; Hoeffding amplifies fixed gap. For each uniform BQP promise problem its generator computes U_x in deterministic polynomial time, maps each promised input to same-side circuit, proving hardness. Finite gate set and bit precision specified; no claim all continuous amplitude computations complete. A classical sampler that solves these instances efficiently would imply BQP⊆BPP; not proved false.

## P2. Independent explicit local dynamics example

Using L gate circuit U_L...U_1, encode clock as one excitation over L+1 qubits (basis |t>). Define H=Σ_{t=0}^{L−1} J_t (U_{t+1}⊗|01><10|_{clock t,t+1}+U_{t+1}*⊗|10><01|), J_t=√((t+1)(L−t)); |01><10| advances clock. At most four local qubits for two-qubit gates, poly many terms of poly norm. One-excitation sector invariant. Gauge W=Σ_t (U_t...U_1)⊗|t><t| makes W* H W real weighted path adjacency. On symmetric basis Dicke states of L abstract qubits, Σ_j X_j has exactly adjacent matrix elements √((t+1)(L−t)), counted by raising/lowering a 0 or 1. Hence e^(−iπ H/2) carries clock |0> to (-i)^L |L> and applies circuit to work register; abstract spin flip follows factorized e^(−iπ X/2). Given arbitrary BQP computation amplify original gap to ≥.9 / ≤.1, represent J_t and π/2 to sufficient inverse-polynomial precision so Hamiltonian evolution error <.05 (Duhamel: T||δH||; time error ≤||H||δT). Measuring work output retains 2/3 versus 1/3. Initial clock and work basis state efficiently prepare; coefficient computation and Hamiltonian mapping poly time, so deterministic many-one hardness for this promise problem.
Membership: product formula for bounded local Hamiltonians by commutator norm O(T²Σ||[H_i,H_j]||/r), choose r poly in norm, T, inverse gap/error; each term constant local gate efficiently approximated. Thus a precisely specified local-dynamics promise decision task is BQP-complete, distinct from arbitrary ground energy. This proof does not equate spectral sampling with decision.

## P3. Source body and limits

Wocjan–Zhang, *Several natural BQP-Complete problems*, [arXiv:quant-ph/0606179v1](https://arxiv.org/abs/quant-ph/0606179v1), 2006, §2 defines sampling with spectral-measure weights and inverse-poly accuracy/error. Theorem 1 and Theorems 2–5 use BQP⊆BPP^LHES etc. and quantum sampling/estimation membership. Specifically LUAE estimates <b|U|b>=Σ |<b|η_j>|²λ_j, not normalized trace and not necessarily one decision promise. Membership follows Hadamard test with |b> and efficient controlled U or phase-estimation sampling (phase/energy sampled conditional on eigenvector, inverse-poly resolution). Hardness of LUAE also follows direct construction V=U* Z_out U with <0|V|0>=1−2p: precision <1/6 distinguishes gap. For PES similarly estimate phase on eigenvalues ±1 of V and infer p; for LHES use explicit H from P2 or Wocjan's clock cyclic construction, but their sampling hardness reduction itself not reconstructed here in full. Do not equate BPP oracle reductions to deterministic many-one unless a precise decision target is defined and proven. #427.

Aharonov, Jones & Landau, *A polynomial quantum algorithm for approximating the Jones polynomial*, journal 2009, [arXiv:quant-ph/0511096v2](https://arxiv.org/abs/quant-ph/0511096v2), §1.2 Theorems 1.1–1.3 (trace vs plat closure), §3 algorithms: fix suitable nontrivial root t=exp(2πi/5), let d=−A²−A^(−2), A=i exp(−iπ/(2k)), so d=2cos(π/k), with branch as used in their path representation, strand count n even for plat and N=Σ_l λ_l dim(H_{n,k,l}), their weighted path-count normalization (printed p. 15, §3.1). Theorem 1.2 additive window ε d^(3n/2)/N (see precise path factor in paper, positive normalization). Hardness for suitable k via Freedman–Larsen–Wang density and braid approximation. A normalized complex estimate corresponds to promise decision via threshold gap; not exact or relative approximation or all roots/trivial cases. Remaining independent AJL path Markov trace equivalence and braid density proof #434, explicit precision repair #427. Do not overstate theorem restricted to trace closure; Shor–Jordan DQC1 result is a different closure setting.

Nagaj, *Fast universal quantum computation with railroad-switch local Hamiltonians*, 2010, [v3](https://arxiv.org/abs/0908.4219v3), §§I–II Feynman clock and local construction; Lloyd, *Universal quantum simulators* 1996, [MIT PDF](https://fab.cba.mit.edu/classes/862.22/notes/computation/Lloyd-1996.pdf#page=1), product formula for local simulation. P2 independently gives a bounded local dynamics task. Freedman et al. source bodies [2002](https://arxiv.org/abs/quant-ph/0001108), [2003](https://arxiv.org/abs/quant-ph/0101025) and Childs lecture PDF p77 inspected; no blanket Jones hardness. Feynman 1985 historical original not acquired; accessible Nagaj provides explicit clock construction.

## P4. Lab

RY(θ)=cos(θ/2)I−i sin(θ/2)Y, hence RY|0>=(cos(θ/2),sin(θ/2)). θ∈{0,60,90,120,180} degrees gives exact probabilities 0,1/4,1/2,3/4,1; classifications No,No,Outside promise,Yes,Yes, Guess Yes. Compare every output to hard-coded independently derived exact fractions (not production trig formula). Coincident threshold values not selectable; formula uses inclusive ≥2/3 and ≤1/3. No hardware or arbitrary circuit simulation claim.

## Disposition

FIX for reduction/model specificity and missing precision (#427). Independent decision acceptance and a local evolution BQP-complete construction established; remaining Jones proof and Wocjan-specific spectral sampling derivation must not be reported as independently certified.

## Checks and handoffs (pinned revision)

- Independently compared all 5 legal menu settings with separate mathematics (absolute tolerance 5.1e−10 for rounded nine-decimal rows), all displayed rows, Guess key and invalid/missing/unknown input cases. Source code and reproducible independent scripts/results in the [batch evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-409-batch-13-evidence/docs/audits). Total: 108 settings, 82 invalid inputs, 10 Guess keys.
- npm test: 3268 passed, 0 failed; npm run build: 345 pages; npm run typecheck: 801 files, 0 errors, 0 warnings, 181 hints. Browser: Chromium 158.0.8127.0 with axe 4.14.1; eight visits per stop (320/390/768/1280 widths in light and dark), 24 depth renders, correct/incorrect Guess and live DOM verdict, Calculate/Reset, every control changed, no overflow/console/axe automated violations; color-contrast flagged for manual check. Reduced-motion media preference set, not full native screen-reader certification. Native AT unavailable; #432.
- Canonical full reference check invoked; no completed result as of this report. 45 scoped reader links tested by logged-out HTTP GET, 41 returned HTTP 200, 4 returned 406/503. Alternative bodies obtained for affected claims where noted; #7 metadata and #9 direct logged-out accessibility remain open. No blanket reference PASS.
- Observer pre-work challenge covered precise query models, independent expected values, source bodies vs theorem proofs and separate review gates. The owner or independent observer must verify these arguments and checks before merging; no self-review.
- Focused handoff(s): [#427](https://github.com/alinademi/quantum-algos/issues/427), [#434](https://github.com/alinademi/quantum-algos/issues/434).

## Proof follow-up for #434, 2026-12-05

Reviewer: Claude. Observer: Fable sub-agent. Full record: [model-equivalence-434.md](../proofs/model-equivalence-434.md) §§T and W. The original ledger above is unchanged.

| Claim | Status |
|---|---|
| AJL plat normalization: N = sin(π/k)dⁿ, so V_{B^pl}(e^{2πi/5}) = (−A)^{3w} d^{n/2−1}⟨α\|ρ(B)\|α⟩ | PROVEN for every n (diagram identity eDe = d^{L}e), with an exact check of every Temperley–Lieb diagram for n ≤ 8 |
| AJL window εd^{3n/2}/N equals additive error 2ε cot(π/5) on the amplitude | PROVEN |
| Plat-closure estimate at k = 5 is BQP-hard (AA Theorem 3.1, k = 5 border case) | PROVEN for every constant ε ≤ 1/8 in AJL's window, hence for inverse-polynomial ε; the 0.1 versus 0.9 decision version is BQP-complete under deterministic many-one reductions |
| Wocjan–Zhang LHES, PES, LUAE hardness | PROVEN; the LHES reduction needs an O(1) repetition with a threshold, which the source omits |
| PES and LUAE membership | PROVEN |
| LHES membership | PROVEN with total-variation sampling error; UNRESOLVED for the literal per-eigenvalue definition. Follow-up [#521](https://github.com/alinademi/quantum-algos/issues/521), including the "membership" wording at bqp-complete.mdx:28 |
