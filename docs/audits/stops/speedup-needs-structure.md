# Speedups need structure: independent scientific audit
Audit by GPT, 2026-12-04. [Issue #25](https://github.com/alinademi/quantum-algos/issues/25), batch [#409](https://github.com/alinademi/quantum-algos/issues/409). Pinned main commit [53617f0e5751bc717311773f355cad38493e850a](https://github.com/alinademi/quantum-algos/commit/53617f0e5751bc717311773f355cad38493e850a). This is evidence for independent review, not a closure or release certificate.

Curriculum Scope: For total functions quantum is at most polynomially faster; exponential gaps need a promise or structure.

Needs: polynomial-method, simon. All listed Needs exist as built MDX.

Pinned files: [lesson](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/content/stops/speedup-needs-structure.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/lib/sims/speedup-needs-structure.ts), [tests](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/lib/sims/speedup-needs-structure.test.ts); common MathLab.astro, math-lab.ts, Guess.astro and guess.ts inspected. Historical broad audit entry HOLD, not a prior independently certified result.


## Claim ledger

| Claim / MDX lines | Hypotheses | Status |
|---|---|---|
| 2–6, 16, 22, 28: total Boolean functions have polynomially related deterministic/quantum bit-query complexity; not runtime, promises not sufficient | Total f on full cube, constant bounded error, standard bit access | PROVEN P1; original sixth-power statement a weaker corollary. |
| 28: D=O(Q₂^4), historically Beals sixth power | Same | PROVEN P1; primary body theorem matches. |
| 28: tight up to logs via pointer-function separation | Total Boolean family | SOURCE-VERIFIED; Ambainis et al. v3 Thms 2,5/Cor.6, construction proof not independently closed (linked gap). |
| 28: Aaronson–Ambainis study symmetric promise limits | Partial permutation-invariant inputs, theorem conditions | SOURCE-VERIFIED, v3 Theorem 5; lesson makes no universal promise-function theorem. |
| 5–6, 22, 28: Deutsch–Jozsa exact classical N/2+1, one quantum; no exponential bounded-error gap | Constant vs balanced N=2^n, n≥1; classical random distinct queries | PROVEN P2. |
| 22: Simon exponential gap in address width, different output promise | XOR two-to-one special oracle; query model | PROVEN, Simon derivation in #23. |
| 22, 28: N=8,k=2 miss 3/7, general 2C(N/2,k)/C(N,k), zero k>N/2 | Uniform distinct inputs, k≥1 | PROVEN P2. |
| 34, 38–41; sim 6–17 | Ideal miss probability, not shots/runtime | PROVEN P2, all 12 settings, Guess 5. |

## P1. Independent quartic upper bound

Define degree d and block sensitivity b (maximum number of disjoint blocks whose individual flips change f on a fixed input). For a maximum-degree monomial of the current restriction, query all its variables. The restriction to those variables under *any* fixing of remaining variables is nonconstant: its top monomial coefficient cannot be canceled by a term involving additional variables. On the actual input, some subset of these queried variables is thus a sensitive block. Repeat until the restriction constant. Blocks in successive rounds are disjoint, so at most b rounds of at most d variables. D≤bd.

Restrict f to disjoint sensitive blocks of a worst-case x, varying an auxiliary bit for each whole block; on null and exactly-one auxiliary marks, f distinguishes the cases. One auxiliary bit query implements a query to the corresponding original bit, with known x and block index. The BBBV bound (independent audit #21) gives b=O(Q²).

For degree, define S_f the symmetric adjacency of the cube's sensitive edges. Restrict to d variables retaining a degree-d term. Its parity character has nonzero correlation with (-1)^f, so more than half of vertices agree with parity or its negative. On that selected subset all hypercube edges connecting two chosen vertices are sensitive. Define a signed cube adjacency A_1=[[0,1],[1,0]], A_{j+1}=[[A_j,I],[I,−A_j]]. Induct A_d²=dI and tr A_d=0; its +√d eigenspace has dimension 2^(d−1). The coordinate subspace of the selected vertices has dimension >2^(d−1), hence intersects this eigenspace nontrivially. A unit vector supported there has signed-adjacency quadratic form √d. Replacing components by absolute values and signed edges by +1 cannot decrease the quadratic form, showing ||S_f||≥√d. Every coordinate-masked S_f is a matching adjacency, norm ≤1. The independently derived signed adversary lower bound in #20 gives Q=Ω(||S_f||), hence d=O(Q²). Multiplying b,d bounds gives D=O(Q^4); this also proves a polynomial relation and the looser sixth-power upper bound without claiming to reproduce Beals' historical derivation. R≤D and Q≤D under equal access, so all three within fixed powers. Partial functions and total relations are not covered by the proof.

Pointer lower separation: inspected Ambainis et al.'s construction using a matrix of values/pointers. Thm 2 proves deterministic Ω(nm), Thm 5 quantum tilde O(√n+√m) for n=2m in the paper's parameterization, with bit encoding overhead logarithmic; hence exponent four up to logs. This audit does not reconstruct all pointer-tree validity checks and search algorithm correctness; linked follow-up. Symmetric promise theorem only cited as study, not blanket claim.

## P2. Deutsch–Jozsa

For bit oracle use target |−> to acquire phase (-1)^f(x). H^⊗n maps uniform phase state to amplitude at zero equal to average sign, ±1 under constant promise, 0 under balanced. One query suffices exactly, and zero cannot distinguish both. For deterministic queries, N/2 identical outputs can be extended to constant or balanced, hence need N/2+1 in worst case; enough by pigeonhole. For random k distinct values, miss only if all queried values are 0 or all 1 under balanced promise. Count these subsets: 2 C(N/2,k) / C(N,k). When k≥1, product is Π_{i=1}^{k−1}(N/2−i)/(N−i)≤2^(1−k), zero beyond N/2. Thus O(log(1/δ)) calls achieve one-sided error δ, constant for fixed δ. At N=8,k=2, 2*6/28=3/7. k=1 miss 1; k=0 not offered (formula double counts empty subset). Finite domain N=4,8,16; k=1..4. Exact combinatorics compare all three rows and computed Guess =5.

## Primary bodies

- Beals et al., 2001, [arXiv:quant-ph/9802049v3](https://arxiv.org/abs/quant-ph/9802049v3), §5 deterministic upper bound in block sensitivity, §4.3 block sensitivity lower bound.
- Aaronson, Ben-David, Kothari, Rao, Tal, *Degree vs. Approximate Degree and Quantum Implications of Huang's Sensitivity Theorem*, STOC 2021; [v1](https://arxiv.org/abs/2010.12629v1), Theorems 1–3 and §3. Rebuilt via signed cube and adversary above.
- Ambainis et al., *Separations in Query Complexity Based on Pointer Functions*, 2017, [v3](https://arxiv.org/abs/1506.04719v3), Thms 2 and 5, Corollary 6. Source body not independent proof.
- Aaronson–Ambainis, *The Need for Structure in Quantum Speedups*, 2014, [v3](https://arxiv.org/abs/0911.0996v3), Theorems 2,5. Historical registry host-access gap also documented.

## Disposition

Core polynomial-limit and Deutsch–Jozsa proof and lab pass. Required tightness construction handoff remains. No general promise or time claim.

## Checks and handoffs (pinned revision)

- Independently compared all 12 legal menu settings with separate mathematics (absolute tolerance 5.1e−10 for rounded nine-decimal rows), all displayed rows, Guess key and invalid/missing/unknown input cases. Source code and reproducible independent scripts/results in the [batch evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-409-batch-13-evidence/docs/audits). Total: 108 settings, 82 invalid inputs, 10 Guess keys.
- npm test: 3268 passed, 0 failed; npm run build: 345 pages; npm run typecheck: 801 files, 0 errors, 0 warnings, 181 hints. Browser: Chromium 158.0.8127.0 with axe 4.14.1; eight visits per stop (320/390/768/1280 widths in light and dark), 24 depth renders, correct/incorrect Guess and live DOM verdict, Calculate/Reset, every control changed, no overflow/console/axe automated violations; color-contrast flagged for manual check. Reduced-motion media preference set, not full native screen-reader certification. Native AT unavailable; #432.
- Canonical full reference check invoked; no completed result as of this report. 45 scoped reader links tested by logged-out HTTP GET, 41 returned HTTP 200, 4 returned 406/503. Alternative bodies obtained for affected claims where noted; #7 metadata and #9 direct logged-out accessibility remain open. No blanket reference PASS.
- Observer pre-work challenge covered precise query models, independent expected values, source bodies vs theorem proofs and separate review gates. The owner or independent observer must verify these arguments and checks before merging; no self-review.
- Focused handoff(s): [#433](https://github.com/alinademi/quantum-algos/issues/433).

## Proof follow-up for #433, 2026-12-05

Author: Claude. Observer: Fable sub-agent. Base: `main` at `b0c968a`. This closes the pointer-function dependency named in #433. It does not change the lesson, whose claims (D = O(Q₂⁴) for total functions, tight up to logarithmic factors by the pointer-function separation; Aaronson and Ambainis study symmetric promise problems) match what is proven below.

Sources read: [Ambainis, Balodis, Belovs, Lee, Santha, Smotrovs, arXiv:1506.04719v3](https://arxiv.org/abs/1506.04719v3), §2 "Booleanizing a function", §3 (definition of f_{n,m}, Theorem 2 with Claim 3, Theorem 5 with Claim 6 and Algorithm 2, Corollary 7); [Aaronson and Ambainis, arXiv:0911.0996v3](https://arxiv.org/abs/0911.0996v3), Theorem 5. Citation correction: #433 and the claim ledger above name "Corollary 6"; in v3 the corollary is Corollary 7, and Claim 6 is a step inside the proof of Theorem 5.

| Claim | Status |
|---|---|
| D(f_{2m,m}) ≥ m² (Theorem 2) | PROVEN, G2 |
| Q(f_{n,m}) = Õ(√n + √m) (Theorem 5) | PROVEN, G3, given the standard Grover, exact counting and amplitude amplification subroutines as stated in §2 of the paper |
| Boolean version: D = Ω(m²), Q = O(√m · polylog m), so D = Ω̃(Q⁴) for a total Boolean function | PROVEN, G4 |
| With P1 (D = O(Q⁴)), the quartic exponent is tight up to polylogarithmic factors | PROVEN |
| Aaronson–Ambainis symmetric results are a separate context | SOURCE-VERIFIED, G5 |

### G1. The function

Cells x_{i,j}, i ∈ [n], j ∈ [m], take values in Σ = {0,1} × M̃ × M̃ × C̃ (value, left pointer, right pointer, back pointer), with M̃ = ([n] × [m]) ∪ {⊥} and C̃ = [m] ∪ {⊥}; so |Σ| = 2(nm + 1)²(m + 1), polynomial. T is a fixed balanced binary tree with m leaves, and T(j) is the left/right path of length O(log m) to leaf j. f_{n,m}(x) = 1 iff (1) exactly one column b has value 1 in every cell; (2) column b has a unique cell a ≠ (1, ⊥, ⊥, ⊥); (3) for every j ≠ b, following the pointers from a along T(j) reaches a cell ℓ_j in column j with value 0; (4) every such ℓ_j has back pointer b.

### G2. Deterministic lower bound (Theorem 2, n = 2m, m ≥ 4)

Adversary: when the algorithm queries a cell in column j and this is the k-th queried cell of that column, answer (1, ⊥, ⊥, ⊥) if k ≤ m and (0, ⊥, ⊥, k − m) otherwise. A fully queried column therefore holds zeros with back pointers 1, …, m.

Claim 3: if some column b has at most m queried cells and at least 4m cells are unqueried, both values remain possible.
- Value 0: answer every remaining cell with value 0. No column can then be all ones (a column with more than m queried cells already has a zero), so (1) fails.
- Value 1: column b's queried cells are all (1, ⊥, ⊥, ⊥) and at least 2m − m = m of its cells are unqueried; pick one as a and make the others (1, ⊥, ⊥, ⊥). For j ≠ b, let ℓ_j be an unqueried cell of column j set to (0, ⊥, ⊥, b), or, if column j is fully queried, its existing zero with back pointer b. Place the m − 2 non-root internal vertices of T in unqueried cells outside column b and outside the ℓ_j; at least 4m − 2m − (m − 1) = m + 1 such cells exist. Set the pointers along T, and every other cell to (1, ⊥, ⊥, ⊥). Each column j ≠ b contains ℓ_j with value 0, so b is the unique all-ones column, and (1) to (4) hold. Every answer already given is kept.

Counting: the grid has 2m² cells. After at most m² queries, if every column had at least m + 1 queried cells there would be at least m(m + 1) > m² queries, so some column has at most m; and at least 2m² − m² = m² ≥ 4m cells are unqueried for m ≥ 4. So the value is undetermined after m² queries, and D(f_{2m,m}) > m².

### G3. Quantum upper bound (Theorem 5)

Every subroutine is repeated O(log nm) times so that each fails with probability at most 1/(nm)²; with fewer than O(n + m) calls, a union bound lets the analysis treat them as exact, at a logarithmic cost.
- VerifyColumn(j) accepts iff x is a 1-input with marked column j: Grover finds a cell with a non-null left or right pointer and checks its value is 1; Grover over the column checks every other cell is (1, ⊥, ⊥, ⊥); Grover over j′ ≠ j checks each root-to-leaf path with O(log m) classical queries, which verifies (3) and (4), and the value-0 leaves also rule out a second all-ones column. Cost O(√n + √m · log m).
- Soundness: the algorithm accepts only inside VerifyColumn, which accepts only a verified 1-certificate, so negative inputs are rejected.
- Progress on positive inputs: approximate counting with |t̃ − t| ≤ t/10 returns 0 exactly when the column has no zeros, and 0.9t ≤ k ≤ 1.1t otherwise. In column j ≠ b, a zero chosen uniformly at random equals ℓ_j with probability at least 1/t ≥ 0.9/k ≥ 1/(2k); then c = b has no zeros, so Grover, told there are at least k/2 zeros, finds none and returns True. When c has more than k/2 zeros, Grover finds one and returns False. So amplitude amplification on the True outcome yields a column with at most k/2 ≤ 0.55t zeros. After O(log n) rounds the column has no zeros, so it is all ones, so it is b, and VerifyColumn(b) accepts.
- Cost per round: counting O(√n); one FindGoodBackPointer call O(√(n/k)); amplification O(√k) calls, so O(√n). Total Õ(√n + √m).

### G4. Boolean version and the quartic gap

Fix a surjection {0,1}^⌈log|Σ|⌉ → Σ and let f̃(x) = f(decode(x)). Any bit-query algorithm for f̃ yields a symbol-query algorithm for f with no more queries, so D(f̃) ≥ D(f) > m². A symbol query is simulated coherently by computing and uncomputing ⌈log|Σ|⌉ bit queries, so Q(f̃) ≤ 2⌈log|Σ|⌉ · Q(f) = O(√m · polylog m) for n = 2m. Hence D(f̃) = Ω(Q(f̃)⁴ / polylog), on 2m²⌈log|Σ|⌉ input bits. With D = O(Q⁴) from P1, the exponent 4 is tight up to polylogarithmic factors.

### G5. Symmetric promise context

[Aaronson–Ambainis v3](https://arxiv.org/abs/0911.0996v3) Theorem 5 states R(f) = O(Q(f)⁷ polylog Q(f)) for every partial function f : [M]^N → {0, 1, ∗} that is symmetric under permuting inputs and outputs. It concerns randomized against quantum complexity for symmetric promise problems, not deterministic complexity of total functions, so it neither uses nor implies the pointer-function result. The lesson's sentence "also study polynomial limits for symmetric promise problems" matches it.
