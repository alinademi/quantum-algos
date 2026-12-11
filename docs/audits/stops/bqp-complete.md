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

## Dated follow-up #521 (GPT, 2026-12-06)

Pinned main: `fc4ef7e2987f2c49c44f43202b7465c601b72e53`. Candidate: `e6490605ed5928b90d604b111e632167e32b3aed` on `issue-521-lhes-membership`. Previous ledger and proof statuses above are preserved. [Source manifest](../batch-13-sources-521-2026-12-06.md) records actual downloaded bodies and SHA-256, including all seven scholarly sources used by this lesson. This is a focused repair, not a fresh certification of all of batch 13.

**P2 FIX at src/content/stops/bqp-complete.mdx:28:** The original claim grouped all three sampling and estimation problems under proven membership. Wocjan–Zhang's preprint v1 §2.1 (PDF p. 3) requires an (ε,δ)-approximation with a separate mass guarantee for each eigenvalue. Theorem 4 (§4.2, p. 10) substitutes an approximate Hamiltonian evolution in phase estimation and bounds the resulting additive deviation, then adds it to δ/2. This does not establish the relative guarantee for every eigenvalue. The replacement distinguishes the two error models, states the applicable inverse-polynomial precisions and polynomial-norm local terms, and pins the source version (registry and Learn more rows). PES/LUAE and the separate local evolution promise decision remain unchanged. No assertion that literal LHES membership is false.

### Current claim ledger reconciliation

Claim locations refer to the candidate MDX above. Definitions and physical postulates are taken as foundations, as in the original ledger; no new unproved theorem is asserted.

| Location and claim | Status / independent evidence |
|---|---|
| 2–6, 16, 22, 28: BQP membership and classical many-one hardness define promise-problem completeness; circuit acceptance with the gap | PROVEN by P1. Uniform poly-size circuits generated from input, bounded error, independent repetitions; an example is not a hardness proof. |
| 3, 16, 22, 28: local Hamiltonian evolution promise decision complete, four-local clock and perfect transfer at π/2 with polynomial precision | PROVEN P2. Each link acts on two clock plus at most two data qubits; conjugating by the circuit-prefix unitary reduces it to the symmetric restriction of the sum of L Pauli X operators. Their factorized evolution flips every abstract spin. Duhamel and amplification retain the decision gap; the local product-formula estimate below establishes membership. Nagaj §II pp. 2–3 is the equal-weight source, not the lesson's different weighted clock. |
| 3, 16, 22, 28: normalized additive Jones plat estimate at the fifth root; positive normalization and separate exact/relative/trace tasks | PROVEN by #434 §§T1–T7 (earlier exact algebra, density and compilation argument); reread AJL Thms 1.2–1.3 p. 3, Claim 2.6 p. 12, Def. 3.3 p. 16 and Thm 3.2 pp. 17–18, FLW Thms 2.1 and 4.1, FKLW pp. 8–9 and Childs §16.6. The claim is for a suitable fixed root, not every root. Replayed exact Jones check below. |
| 28: Wocjan–Zhang sampling/estimation oracle hardness, PES/LUAE efficient quantum algorithms | PROVEN #434 W1–W3; source bodies Theorems 2–3, §4.1 and Theorem 5 reread. Runtime for phase estimation polynomial with inverse-poly resolution and error in the ideal circuit model with exact controlled versions of the input gates; directly estimate matrix element for LUAE. |
| 28: LHES membership with additional inverse-polynomial total-variation allowance, not the stronger literal guarantee | PROVEN below under the stated polynomial norms and descriptions. v1 Theorem 4's additive estimate alone does not prove §2.1. Literal membership remains UNRESOLVED and no longer asserted. |
| 28: LHES hardness survives sufficiently small added error | PROVEN below, with explicit constant-gap event; not a claim for arbitrary error. |
| 22, 28, 34, 38–41: rotation probabilities, nine-digit precision, classification, Guess; ideal not a reduction/simulation of general Hamiltonians or knot calculation | PROVEN P4: RY(θ)|0⟩ = cos(θ/2)|0⟩ + sin(θ/2)|1⟩ by exponential of Pauli Y; Born rule gives p. Exact menu probabilities 0, 1/4, 1/2, 3/4, 1. All rows, five invalid cases and Guess replayed independently. |
| 22, 31, Scope/Needs: circuit, Hamiltonian, knot tasks at all depths; needs bqp and simulation | Checked both links and existing built prerequisites. Kid analogy stops at the promise; student example and limit are present; engineer gives exact task and model. Lab first child is Guess, and notShown discloses the excluded tasks. |

### Proof of the weakened LHES guarantee

Let H = Σ_j H_j be a polynomial-size list of constant-local Hermitian terms with efficiently given polynomial-bounded norms. Choose a computable polynomial Λ > 4Σ_j ||H_j||, Λ ≥ 1. Eigenphase λ/Λ of U = exp(2πi H/Λ) lies strictly inside (−1/4,1/4), so unwrapping at 1/2 and multiplying by Λ recovers eigenvalues to error ε when circular phase precision is min(ε/Λ,1/8). Exact phase estimation on |b⟩=Σ_k β_k|η_k⟩ has a mixture of output laws q_k weighted by w_k=|β_k|², because the eigenvectors are orthogonal. Choose enough ancillas to ensure each q_k places at least 1−δ/2 mass within the allowed error; the standard inverse-QFT estimate needs O(log(Λ/ε)+log(1/δ)) ancillas and M=2^t−1 controlled U applications. Hence the exact law q satisfies the stronger (ε,δ/2) definition. This uses the phase-estimation proof in #434 §W3.

For skew-Hermitian A,B and h≥0, differentiate e^((A+B)(h−s)) e^(As)e^(Bs) in s. The derivative is a product of unitary factors and e^(As)B−Be^(As). Integrate the commutator derivative of e^(As) B e^(−As) to get norm ≤ s||[A,B]||. Integrating over s∈[0,h] bounds the single-slice error by h²||[A,B]||/2. Inducting over the terms and telescoping r unitary slices gives error ≤ (2π/Λ)² Σ_{j<k}||[H_j,H_k]||/(2r). The numerator is polynomial bounded; each term is constant-local, hence its exponential can be compiled to required polynomial precision. Choose r to give error ≤κ/(2M), and compile local gates, controls and inverse QFT with total operator-norm error ≤κ/2. Telescoping all operations gives output-state Euclidean error ≤κ. For orthogonal outcome projectors P_i, the TV distance of the two measurement laws is at most

Σ_i | ||P_iψ||²−||P_iφ||² |/2
≤ (Σ_i ||P_i(ψ−φ)||²)^(1/2) (Σ_i (||P_iψ||+||P_iφ||)²)^(1/2)/2
≤ ||ψ−φ|| ≤ κ,

by Cauchy–Schwarz and normalized states. Deterministic phase unwrapping cannot increase TV. For requested inverse-polynomial κ, the circuit cost is polynomial in input size, Λ, 1/ε, 1/δ, 1/κ. This proves a law within κ of a valid (ε,δ/2) sample, hence of a valid (ε,δ) sample. It does not prove the exact per-eigenvalue assertion.

Counterexample to the stronger inference: two distinct eigenvalues more than 2ε apart, weights (1−κ,κ) with 0<κ<1. Their exact sample q has the literal guarantee. Law q'=(1,0) is TV-distance κ from q and gives zero mass near the rare eigenvalue, although (1−δ)κ>0 for δ<1. Thus additive TV control alone cannot prove that relative lower bound. This is a counterexample to an inference, not a no-go for other LHES algorithms.

### Robustness of the hardness reduction

Use the cyclic clock construction from #434 W1 and Wocjan–Zhang §3.1: amplify the decision error to 0.01, pad the circuit so N=2M+1≥100, make V=U† CNOT(output→r) U with auxiliary r=0 and H=F+F†. F advances the clock and applies the next gate. On its one-excitation sector F^(2N)=I (V²=I). For initial b, ⟨b|F^j|b⟩ is 1 when j=0 mod 2N, |α₀|² when j=N mod 2N, and 0 otherwise by clock orthogonality. Discrete Fourier inversion gives weight (1+(−1)^s|α₀|²)/(2N) at phase πs/N and H eigenvalue 2 cos(πs/N); shared ±s phases have the same parity. On the odd grid, each phase has weight |α₁|²/(2N). The clock uses two clock qubits per hop plus at most two work qubits, as in Eq. 10.

Take the odd phases in [5π/12,7π/12] or [17π/12,19π/12]; at least N/6−2 ≥0.14N such phases for N≥100, by grid spacing 2π/N. Fold phases to [0,π] for comparison. Each selected phase lies at least π/N from the even grid (same parity under folding); the closest even phases are in [π/3,2π/3], where |d(2cosθ)/dθ|≥1. Thus their eigenvalues differ from every even eigenvalue by at least π/N > 2/(4N). Let event E be the union of intervals of radius 1/(3N) around these odd eigenvalues, with the oracle precision 1/(4N). The endpoints can be computed to error ≤1/(48N), leaving margin both to accept every matched selected odd sample and to exclude every matched even sample. For a valid sample q with δ=0.01, all matched selected odd mass falls in E; no matched even mass does. The decomposition has at least 1−δ total matched mass, so unmatched mass is at most δ. In a yes case q(E)≥0.99·0.14·0.99/2>0.068; in a no case q(E)≤0.01/2+0.01=0.015. Adding TV allowance κ≤0.01 gives probability >0.058 in a yes case and ≤0.025 in a no case. Repeat independent oracle calls, threshold at 0.04, and use Hoeffding to obtain bounded decision error with a fixed number of calls. All clock sizes, coefficients, the interval test and precision are polynomial. This is a classical randomized oracle reduction, not a deterministic many-one decision reduction. It shows why small added error does not destroy hardness.

### Checks

- Focused `node --test src/lib/sims/bqp-complete.test.ts`: 2/2 passed. Existing independent `node docs/audits/batch-13-check.mjs`: 108 settings, 82 invalid cases, 10 Guess keys passed; five bqp-complete menu settings, five invalid cases (invalid, empty, null, missing and extra), key Yes.
- `python3 docs/audits/proofs/jones-k5-check.py`: ALL PASS (existing proof check).
- Final `npm test`: 3277/3277 passed; `npx astro build`: 345 pages, exit 0; `npm run typecheck`: 815 files, 0 errors, 0 warnings, 183 hints. First full test/build/typecheck also passed; final lesson text was then checked again.
- Functional browser: [reproducible script](../bqp-complete-521-browser.mjs), Chromium 158.0.8127.0. System Chromium wrapper lacked the binary; Playwright download returned HTTP 403. Used an isolated npm Chromium distribution without changing repo dependencies. First functioning-browser run had an incorrect whitespace-sensitive test locator; corrected the script. Final 4/4 widths (320/390/768/1280), each of three reading levels, all five settings, correct and incorrect Guess, Calculate and Reset, no console errors or document overflow. Preview used --ignore-lock and stopped in finally.
- `python3 scripts/check-ref.py docs/references.md` **blocked**: timeout exit 124 at 180s, zero output. The command without --links still requests canonical DOI/arXiv metadata in this version of the checker. Individual source bodies: 15 HTTP200; SHA-256, exact pages and licenses in the manifest. No global reference PASS.
- Not run by GPT: live link replay, accessibility (axe, native screen reader, keyboard and contrast). Await Claude. No coverage edit, merge or issue closure.

**Disposition: FIX on the candidate, not lesson PASS.** The original P2 overclaim is corrected and the weakened result and robust reduction are proved. No full reference checker pass, live replay or accessibility certification. Waiting for the live link replay and accessibility checks (Claude), and a completed no-flag checker.

Independent observer GPT, 2026-12-06: the scoped scientific correction is supported, not an overall lesson approval. Independently matched three production blobs to the pushed candidate, read Wocjan–Zhang v1 §§2.1 and 4.1–4.3 in the PDF, recomputed 15 body hashes and sizes and matched HTTP headers. Challenged phase unwrapping, Trotter/TV proof, rare-weight counterexample and the explicit hardness event and margins; no new finding. Replayed the two focused tests, all 108 independent settings, 82 invalid inputs and 10 keys, and the Jones k=5 checks (ALL PASS). Inspected actual full test/build/typecheck and four-width Chromium logs. Reference timeout and both deferred checks still block the overall audit. No lesson PASS or merge.
