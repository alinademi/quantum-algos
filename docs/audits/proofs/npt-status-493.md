# NPT bound-entanglement status, #493 (2026-12-06 UTC)

Current main `fc4ef7e2987f2c49c44f43202b7465c601b72e53`. Preserve original [#59 claim ledger](https://github.com/alinademi/quantum-algos/blob/8d1760259e17b42bdaa0491cca2afb457acd8543/docs/audits/stops/bound-entanglement.md). P2 freshness finding, `src/content/stops/bound-entanglement.mdx:3,16,22,28`: extend the attributed November v1 claim to the December v2 claim, never state that the conjecture is settled. No lab or simulator changed.

## Ledger addendum

| Claim | Status | Evidence |
|---|---|---|
| v2 claims NPT bound-entangled states in each equal local dimension d≥3, by an extension of its v1 example, with zero two-way LOCC distillable rate | SOURCE-VERIFIED as a report of what the preprint claims, not proof of the conjecture | Faisal v2 title, body Theorem 1 pp2–3, Table I, Theorem 2 p3. The result asserts no separable operation on any number of copies produces entangled two-qubit states; zero two-way rate. Proof not independently validated. |
| PPT iff separable on 2×2 and 2×3 | SOURCE-VERIFIED for reported deep published theorem | Horodecki, Horodecki, Horodecki 1996, Thm3 p8, Eq17. Deep imported Størmer/Woronowicz positive-map decomposition; no independent complete reconstruction of decomposition. Exact dimensional scope stated; partial independent implication below. |
| Every entangled two-qubit state is distillable | PROVEN conditional on published low-dimensional PPT result and independently derived recurrence/hashing in prior #412 proof | Filtering and finite rounds below; Horodecki et al. 1997 original body pp1–3 also checked. |
| Tiles UPB complement is entangled, PPT; I/9 is separable PPT, both rate zero | PROVEN | Prior #59 ledger A/B, retained; rank, matrix and Guess finite checks separate. |

## Independent checks of auxiliary reasoning

For a separable density operator Σ_i p_i ρ_i⊗σ_i, its partial transpose is Σ_i p_i ρ_i⊗σ_i^T≥0 because transpose preserves all eigenvalues. The other direction in the reported 2×2/2×3 theorem relies on the deep positive-map decomposition. A separable-state witness is block positive: it has nonnegative expectation on each product ket. Conversely, a nonseparable density operator admits such a witness with negative expectation by strict separation from the compact convex hull of product projectors. The Choi correspondence maps a block-positive operator to a positive map Λ since its product expectation is ⟨b|Λ(|a*⟩⟨a*|)|b⟩. If Λ=Λ1+Λ2∘T with Λ1,Λ2 completely positive, the associated witness is P+Q^{T_B} (or the equivalent first-side transpose), where P,Q≥0. A PPT state cannot have negative trace against this witness: Tr(Pρ)+Tr(Qρ^{T_B})≥0. Thus decomposition implies the claimed result. The classification of all such positive maps is not derived here; it is the deep mathematical input in the published theorem, named and source-verified under #526 rather than asserted as a new proof.

If ρ is entangled on two qubits, the PPT theorem gives a ket v with ⟨v|ρ^{T_B}|v⟩<0. No product ket can have negative expectation because the partial transpose tested on a product ket equals a positive expectation on the ket with conjugated B factor. Thus v has Schmidt rank two. There are matrices A,B with v=(A⊗B)|Φ+⟩, since the Schmidt decomposition supplies local unitaries and two nonzero coefficients. Apply the local filter K=A†⊗B^T, scaling each matrix by a nonzero constant to make each a contraction. The unnormalized output τ=KρK† obeys
Tr(τ^{T_B}|Φ+⟩⟨Φ+|)=const·⟨v|ρ^{T_B}|v⟩<0,
so the success probability Tr τ is positive. The transpose of the Bell projector is SWAP/2, whose expectation is (1−2F)/2 with F the singlet fidelity of the normalized τ. Hence F>1/2. Local unitaries map the singlet to the target Bell pair and a bilateral twirl gives weights (F,q,q,q), q=(1−F)/3. Prior Batch 16 P10 independently derives recurrence, F′−F>0 in (1/2,1), F′→1 under iteration, and hashing at rate 1−H(F,q,q,q). Since entropy is continuous and tends to zero as F→1, finitely many rounds give a strictly positive hashing rate. Each finite round succeeds with positive probability and uses two pairs; independent trials concentrate around the positive product of retention probabilities. This gives a positive asymptotic rate, not merely a sequence of finite postselected high-fidelity pairs. The endpoint F=1 is already perfect.

The new v2 explicit d=8 example, (47I−6SWAP)/2960, has numerator eigenvalues 41 and 53, both positive. Trace is 47·64−6·8=2960. SWAP^{T_B}=8Φ, so the partially transposed eigenvalue on Φ is (47−48)/2960=−1/2960, with other eigenvalues 47/2960. This independently verifies NPT for the example. It does not prove its undistillability. The preprint's certificate and all-copy argument remain unverified; no claim of established settlement or theorem proof. Learner merely sees precisely attributed unconfirmed result.

## Source manifest

Retrieved 2026-12-06 UTC. Working copies outside Git, no redistribution assumed. All rows HTTP 200.

| Key | Exact reader/body URLs and version | SHA-256 (HTML / PDF) | License and locations checked |
|---|---|---|---|
| faisal-2026-npt | https://arxiv.org/abs/2611.34921v2 / https://arxiv.org/pdf/2611.34921v2 (v2 submitted 1 Dec 2026, PDF dated Dec 2) | `073f9cf4f34865084e5dab155d8fe31bcc866b178ab08900ef3f218791f41162` / `1282b92080d0eaebf1ac5c10883be522e99754ce91ce55cc365d867555744151` | arXiv nonexclusive; pp1–3, acknowledgments of revision, Thm1/Table I/Thm2(a–c); not all proof certificates |
| horodecki-1996-ppt | https://arxiv.org/abs/quant-ph/9605038v2 / https://arxiv.org/pdf/quant-ph/9605038v2 | `2f691fb8dd40779e8020928345733ff962e4a67f16eb7d70c54ba3747bf226e7` / `399e3bfe9d02e9279d1931968487bfd5312e0a7cc76e19b8b63b4b820acdde70` | no redistribution assumed; Theorems1–3, pp4–8, Eq17 on p8 |
| Horodecki et al. 1997 distillability | https://arxiv.org/abs/quant-ph/9607009v2 / https://arxiv.org/pdf/quant-ph/9607009v2 | `77a18643898d11c7f1ea7d4cb829ee9e5ad0ec2ad8e547facd98e3a1b95166f0` / `a3834ec8863b4c4bdf54901098febd6421fa4162d414f7b4f68dacf83d91e7ec` | no redistribution assumed; pp1–3 local filter and positive yield, Eqs3–6 |

## Limits

Proof dependencies (the deep published positive-map theorem and prior hashing proof) and other scoped primary sources retain their own review gates. The v2 preprint is not verified as true. No full PASS; independent observer and reference gates required.

## Actual checks

- `npm test`: 3277/3277 passed, `npx astro build`: 345 pages, exit 0.
- Independent 2 menu settings, 324 componentwise PPT-invariance/idempotence checks, 12 numeric/status row checks, 4 invalid inputs rejected, Guess No. Tolerances 1e−12 for matrix entries, 5.1e−10 for displayed purity.
- Functional Chromium (isolated @sparticuz/chromium 158.0.0) initially passed three widths and timed out on a hidden radio at 768. Retry clicking the visible depth labels passed 320, 390, 768, 1280, all three levels, menu changes, Guess, Calculate/Reset, no console error or overflow. Preview --ignore-lock stopped in finally.
- Plain canonical reference command timed out (124, 120 seconds, no completed output). Diff check clean. No full metadata pass.
- Live link replay and accessibility checks not run (Claude). Waiting for the live link replay and accessibility checks (Claude), metadata completion and independent review. No merge/closure.
