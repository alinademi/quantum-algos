# #434 proof follow-up: universal model equivalence (remaining components)

Author: Claude. Observer: Fable sub-agent. Base: `main` at `9900a05`, on top of GPT's Batch 19 Aharonov slice in [batch-19-adiabatic.md](batch-19-adiabatic.md), which GPT's observer passed in scope on 2026-12-05 and which this follow-up does not change. Owner directed Claude to take over the remaining components.

## Scope and status

| #434 item | Where | Status |
|---|---|---|
| Aharonov et al. adiabatic history-state gap on all sectors, adiabatic theorem hypotheses, reverse simulation | [batch-19-adiabatic.md](batch-19-adiabatic.md) (GPT, GPT observer PASS in scope) | PROVEN there; unchanged here |
| Childs walk: widgets, composition, reverse simulation | C1–C4 | PROVEN |
| Childs walk: rigorous wavepacket, momentum-filter and bound-state error | C, open items | UNRESOLVED (follow-up) |
| Jones path model at k = 5, plat-closure normalization | T1–T2 | PROVEN |
| Braid density and compilation on the encoded two-qubit space at k = 5 | T3 | PROVEN (standard Lie theory and Solovay–Kitaev cited) |
| AJL k = 5 plat-closure hardness, decision version | T4 | PROVEN |
| Topological model simulates circuits; circuits simulate braiding | T5–T6 | PROVEN for exact braiding on the path model; FLW fault-tolerant CS5 and FKW general surfaces SOURCE-VERIFIED |
| FLW Theorem 4.1 (B6 density) | T7 | SOURCE-VERIFIED, inputs checked exactly, two gaps patched; not needed by T4 |
| Wocjan–Zhang LHES, PES, LUAE hardness | W1–W2 | PROVEN (W1 needs an amplification step the source omits) |
| PES and LUAE membership | W3 | PROVEN |
| LHES membership | W3 | PROVEN with total-variation slack; UNRESOLVED for the literal per-eigenvalue definition (follow-up) |
| MBQC one-step gadget and circuit encoding | [model-equivalence report](../stops/model-equivalence.md) P2 | PROVEN there; separate check |

## C. Childs, quantum-walk universality ([arXiv:0806.1972v1](https://arxiv.org/abs/0806.1972v1))

| Claim | Status |
|---|---|
| Widget coefficients: phase widget Eq. (15), basis-changing widget Eqs. (17)–(19), filter Eq. (26), separator Eq. (27) | PROVEN, C1 |
| At k = −π/4 the widgets give U_b = diag(1, e^{iπ/4}) and U_c = −(1/√2)[[i,1],[1,i]] with no reflection; effective lengths 1, 2, 2, 0.686 (separator, and 23.3 at −3π/4) | PROVEN, C1 |
| {U_b, U_c, CNOT} is universal (U_b² U_c U_b² = −iH, so {H, T, CNOT} up to phase) | PROVEN, C2 |
| Composition, Eqs. (30)–(33) and the bounds (34)–(39) | PROVEN with corrected constants, C3 |
| Wavepacket propagation, momentum filtering width and bound-state contribution (§§IV–VII) giving 1/poly error | UNRESOLVED as a rigorous bound: the source argues by stationary phase (Eqs. 11, 40, "≈", "∼") and states that its bound-state argument "leaves open the possibility" of many weakly bound states. Follow-up [#520](https://github.com/alinademi/quantum-algos/issues/520) |
| Reverse direction: a walk on a degree-3 graph with an efficiently computable O(1) edge colouring and neighbour function is simulated by polynomial-size circuits | PROVEN, C4 |

### C1. Widget coefficients, exactly

The graphs are read from Fig. 1 of the paper: (b) a wire vertex joined to the bottom of a 4-cycle; (c) two 3-edge wires joined by two 2-edge rungs; (d) a wire vertex joined to a vertex that carries a semi-infinite line upward and a 2-edge branch with a pendant; (e) a wire vertex joined to a 3-edge path whose two upper inner vertices also share a third vertex. Scattering states on each semi-infinite line have the form e^{−ikx} + R e^{ikx} or T e^{ikx}, and every vertex satisfies the eigen-equation with eigenvalue 2 cos k. With z = e^{ik}, 2 cos k = z + 1/z, so after multiplying each vertex equation by z every coefficient of the linear system is a polynomial in z of degree at most 2. Every widget system has at most 14 unknowns (at most 10 vertex amplitudes and 4 channel coefficients). Only the vertex rows depend on z, with degree at most 2, so by Cramer's rule each coefficient is a ratio of polynomials of degree at most 20. The paper's formulas are ratios of Laurent polynomials in z with exponents between −5 and 5, so clearing denominators turns each claimed identity into a polynomial identity of degree at most 32. [childs-widgets-check.py](childs-widgets-check.py) solves each system in exact Gaussian-rational arithmetic at 80 distinct rational z and finds every difference exactly zero, so each identity holds for all z, in particular on |z| = 1. (The script attaches the lines at the open-circle vertices, one edge further out than the paper; that multiplies each coefficient by z² = e^{2ik}, which the script removes.)

At k = −π/4: (15) gives T = 1 with phase derivative 1, so relative to a straight wire of length 1 the widget adds e^{iπ/4}; (17)–(19) give T₀₀ = −i/√2, T₀₁ = −1/√2 and R = 0, which is Childs' U_c with effective length 2 on both paths; (26) gives y = 0, and solving widget (d) directly gives |T| = 1 with effective length 2 at both −π/4 and −3π/4, so the filter transmits both momenta perfectly; (27) gives |T| = 1 with effective lengths 4(3 − 2√2) ≈ 0.686 at −π/4 and 4(3 + 2√2) ≈ 23.3 at −3π/4, so the separator splits the two momenta that the filter passes. The script also evaluates these values in floating point; effective lengths d(arg T)/dk come from central differences with step 10⁻⁶ and agree with the stated values within 10⁻⁶.

### C2. Universality of the gate set

U_c is unitary: (1/2)[[i,1],[1,i]][[−i,1],[1,−i]] = I. With S = U_b² = diag(1, i), S U_c S = −(1/√2)[[i, i],[i, −i]] = −iH. So the widgets give H and the π/8 gate T = U_b up to global phase, and with CNOT (a pure wire permutation, transmitting every momentum with phase e^{ik} per edge) they form the standard universal set {H, T, CNOT}.

### C3. Composition

Joining widget 1's outputs to widget 2's inputs and summing the multiple reflections between them as a geometric series gives (30)–(33), valid when ‖R₂R̄₁‖ < 1. Since the S-matrix is unitary, ‖T‖, ‖T̄‖ ≤ 1. With ‖R₁‖, ‖R̄₁‖ ≤ δ₁ and ‖R₂‖, ‖R̄₂‖ ≤ δ₂, δ₁δ₂ < 1: ‖R₁₂‖ ≤ δ₁ + δ₂/(1 − δ₁δ₂) and ‖T₁₂ − T₁T₂‖ ≤ ‖R₂R̄₁(1 − R₂R̄₁)^{-1}‖ ≤ δ₁δ₂/(1 − δ₁δ₂). The paper writes (1 + δ₁δ₂)δ₂ and δ₁δ₂(1 + δ₁δ₂) in (35) and (39); those are first-order expansions, not upper bounds, since 1/(1 − x) ≥ 1 + x. For δ₁δ₂ ≤ 1/2 the correct bounds are at most δ₁ + δ₂(1 + 2δ₁δ₂) and δ₁δ₂(1 + 2δ₁δ₂), so the conclusions of §V are unchanged.

### C4. Reverse simulation

Let the graph have maximum degree 3, with an edge colouring by a constant number c of colours such that, from a vertex label, its neighbour along each colour (if any) is computable in polynomial time; Childs' graphs have this by construction, since each vertex label records its wire, widget and position. Each colour class is a matching, so its adjacency matrix A_j is a direct sum of 2 × 2 blocks [[0,1],[1,0]], and e^{−iA_j τ} is implemented by computing the partner label into a fresh register, applying a two-level rotation conditioned on the order of the pair, and uncomputing. A = Σ_j A_j with ‖A_j‖ ≤ 1, so the first-order product formula with r steps has error at most c²t²/r, and polynomial r gives inverse-polynomial error for t = poly(n). Hence polynomial-time walks on such graphs, from an efficiently preparable start state and with a computational-basis position measurement at the end, are in BQP.

## T. Topological model and the Jones polynomial at k = 5

Sources: Aharonov, Jones, Landau (AJL) [quant-ph/0511096v2](https://arxiv.org/abs/quant-ph/0511096v2) §§2–3; Aharonov, Arad (AA) [quant-ph/0605181v5](https://arxiv.org/abs/quant-ph/0605181v5) §§3–4 and 6; Freedman, Larsen, Wang (FLW) [quant-ph/0001108v2](https://arxiv.org/abs/quant-ph/0001108v2) Theorems 2.1–2.3, 3.2, 4.1; Freedman, Kitaev, Wang (FKW) [quant-ph/0001071v3](https://arxiv.org/abs/quant-ph/0001071v3) Theorem 2.2. Check script: [jones-k5-check.py](jones-k5-check.py), exact arithmetic in Q(e^{2πi/5}).

Conventions (AJL Definition 2.5, Claim 2.6, §3.1): A = i e^{−iπ/(2k)}, so A = e^{2πi/5} at k = 5; d = −A² − A^{−2} = 2 cos(π/5); λ_ℓ = sin(πℓ/5); ρ_A(σ_i) = A E_i + A^{−1}; the Jones polynomial is evaluated at t = A^{−4} = e^{2πi/5}. A path is a walk on sites 1, …, 4 that starts at site 1; H_{n,5,ℓ} is spanned by the n-step paths that end at ℓ. E_i changes only the site z_i reached after i steps, and only when z_{i−1} = z_{i+1} = z; its entries are λ_{z±1}/λ_z on the diagonal and √(λ_{z+1}λ_{z−1})/λ_z off it (AJL Eq. (4)).

### T1. The representation, exactly

On all 8-step paths the script checks E_i² = dE_i, E_iE_{i±1}E_i = E_i, far E_i commuting, the braid relations, ρ(σ_i)ρ(σ_i^{−1}) = I, and (ρ(σ_i) − A^{−1})(ρ(σ_i) + A³) = 0. So each ρ(σ_i) has eigenvalues A^{−1} on ker E_i and −A³ on its image; their ratio −A⁴ is not ±1. The exact checks use the positive diagonal similarity D_p = Π_j √λ_{z_j}, which puts every entry in Q(√5) and preserves relations, spectra, traces, zero patterns and diagonal matrix elements. Unitarity is checked separately in the unitary basis in floating point (largest error 2.2 × 10⁻¹⁶). These facts hold for every n: E_i acts only on z_i and depends only on z_{i−1}, z_{i+1}, so each relation involves only z_{i−1}, …, z_{i+2}; every such local configuration occurs among the 8-step paths; and far generators act on different sites without changing each other's neighbours.

### T2. Plat-closure normalization

AJL define N = Σ_ℓ λ_ℓ |P_{n,k,ℓ}| (§3, Definition 3.3). Because λ is an eigenvector of the path adjacency matrix G with eigenvalue d (AJL Claim 2.6), N = (Gⁿλ)_1 = λ_1 dⁿ for every n (checked exactly for n = 2, …, 12). AJL Claim 3.8 and Lemma 2.2 then give ⟨B^pl⟩ = d^{n/2−1}⟨α|ρ(B)|α⟩ for the Kauffman bracket with ⟨O⟩ = 1 and the zig-zag path |α⟩ = |1,2,1,…,1⟩, so V_{B^pl}(e^{2πi/5}) = (−A)^{3w} d^{n/2−1} ⟨α|ρ(B)|α⟩. This is AA Eq. (15) with |Δ| = d^{n/2−1} (AA Eq. (16)).

Proof for every n: let e = E₁E₃⋯E_{n−1}. For any Temperley–Lieb diagram D, stacking e, D, e closes D into its plat closure and leaves e, so eDe = d^{L(D)}e in TL_n(d), where L(D) counts the loops of the plat closure. Φ(e) = d^{n/2}|α⟩⟨α| (AJL Claim 3.8: Φ₁ is nonzero only on paths with z₀ = z₂ = 1, where it multiplies by λ₂/λ₁ = d, and so on), so ⟨α|Φ(D)|α⟩ = d^{L(D) − n/2}. A braid's bracket is the sum over states of A-weights times d^{(loops − 1)}, and ρ_A(B) is the same sum of diagrams with internal loops counted as factors of d, so ⟨B^pl⟩ = d^{n/2−1}⟨α|ρ(B)|α⟩. The only import is the standard isomorphism between TL_n(d) by generators and by diagrams (AJL Theorem 2.1). Independent check: the script compares ⟨α|Φ(w)|α⟩d^{n/2−1} with d^{(loops−1)} for the plat-closed diagram, for all Catalan(n) diagrams with n = 2, 4, 6, 8 (2, 14, 132 and 1430 diagrams); all agree exactly.

Consequence: AJL Theorem 1.2's window εd^{3n/2}/N equals (εd/λ_1)·d^{n/2−1}. In amplitude units it is an additive error εd/λ_1 = 2ε cot(π/5) ≈ 2.75ε on ⟨α|ρ(B)|α⟩. N is exponentially large, and the window is measured against d^{n/2−1}, the largest possible |V| for this closure (|⟨α|ρ(B)|α⟩| ≤ 1), not against the value being estimated.

### T3. Density and compilation on H_{8,5,1}

AA prove BQP-hardness through B8 acting on H_{8,k,1}, which contains the encoded two-qubit space (T4). For k = 5 their footnote says one of the 14 paths leaves the graph and that the proof "still holds"; we prove that case.

The script finds dim H_{8,5,1} = 13, with 4 encoded paths. Adding generators one at a time, the invariant blocks are: ρ1, thirteen 1-dimensional blocks; ρ1,ρ2, five 2-dimensional and three 1-dimensional; adding ρ3, sizes 2,2,3,3,3; adding ρ4, sizes 3,5,5; adding ρ5, sizes 5,8; adding ρ6, one block of size 13. Each new block joins exactly two old blocks through a nonzero matrix element of the new generator, and the two have different sizes except at step 2 (two 1-dimensional blocks). Standard facts used: a closed subgroup of a Lie group is a Lie subgroup (Cartan), and a closed normal subgroup of SU(m) is central or all of SU(m).

(a) SU(2) on each 2-dimensional block. Rescale ρ1, ρ2 into SU(2) and let G be the closure of the group they generate. G is infinite: for g = ρ(σ1σ2^{−1}) the Galois conjugate τ(g), with τ: e^{2πi/5} ↦ e^{4πi/5}, has |tr τ(g)|² > 4 exactly. If g had finite order modulo scalars, every eigenvalue would be a root of unity (det g is one), so every Galois-conjugate trace would have modulus at most 2. So the identity component G₀ has positive dimension; su(2) has no 2-dimensional subalgebra, so G₀ is a circle T or SU(2). If G₀ = T, then G lies in the normalizer of T, whose elements outside T have trace 0. The rescaled generators have trace proportional to A^{−1} − A³ ≠ 0 (A⁴ ≠ 1), so both lie in T and commute; but ρ1ρ2ρ1^{−1}ρ2^{−1} ≠ I exactly. Hence G = SU(2), and the closure of the unrescaled group contains the closure of its commutators, [SU(2), SU(2)] = SU(2). This replaces AA's Euler-angle step: as printed, R(α)S(β)R(γ) covers SU(2) only when the two rotation axes are perpendicular, though a bounded number of such factors always suffices.

(b) Decoupling (AA Lemma 4.2), by Goursat's lemma. Let Γ preserve X ⊕ Y, with the closures of Γ on X and on Y containing SU(X) and SU(Y), and dim X ≠ dim Y. Let K be the closure of the commutator subgroup restricted to X ⊕ Y. Then K ⊂ SU(X) × SU(Y) and projects onto each factor. Goursat's lemma makes K/(N_X × N_Y) the graph of an isomorphism SU(X)/N_X ≅ SU(Y)/N_Y; the isomorphism is continuous because the graph is closed. Different dimensions force N_X = SU(X) and N_Y = SU(Y), so K = SU(X) × SU(Y). If dim X = 1, commutators act trivially on X.

(c) Bridge (AA Lemma 4.1), by Lie algebras. Let C = X ⊕ Y with 1 ≤ dim X < dim Y, and let Ḡ ⊂ U(C) be closed, containing SU(X) × SU(Y) and some W with W(X) ⊄ X. Then Ḡ ⊇ SU(C). Proof: write u(C) = 𝔨 ⊕ span(iP_X, iP_Y) ⊕ 𝔪, with 𝔨 = su(X) ⊕ su(Y) and 𝔪 the off-diagonal part. As a real 𝔨-module, 𝔪 ≅ Hom(X, Y) is irreducible: its complexification is X*⊗Y ⊕ X⊗Y*, where X*⊗Y is not self-conjugate, and it is quaternionic when dim X = 1 and dim Y = 2. If Lie(Ḡ) has an element whose 𝔪-part is nonzero, subtract its 𝔨-part to get c + μ in Lie(Ḡ) with c in span(iP_X, iP_Y) and 0 ≠ μ ∈ 𝔪. Since 𝔪 is irreducible and nontrivial, some k ∈ 𝔨 has [k, μ] ≠ 0, and [k, c + μ] = [k, μ] lies in Lie(Ḡ) ∩ 𝔪. That intersection is a nonzero 𝔨-submodule, hence all of 𝔪, and 𝔨 with 𝔪 generates su(C). Otherwise Ḡ₀ ⊂ U(X) × U(Y) with derived group SU(X) × SU(Y). W normalizes that group, so it permutes its irreducible invariant subspaces X and Y; these are inequivalent and of different sizes, so W(X) = X, a contradiction.

Applying (a) at step 2, (c) at step 3, and (b) then (c) at steps 4, 5 and 6 gives: the closure of ρ(B8) on H_{8,5,1} contains SU(13). Phases cause no trouble because commutators cancel them (AA's remark after Lemma 4.1).

(d) Compilation. Rescaled generators c·ρ(σ_i^{±1}) ∈ SU(13) generate a dense subgroup, by the same commutator argument. So Solovay–Kitaev ([Dawson–Nielsen](https://arxiv.org/abs/quant-ph/0505030), §§3–5) finds, for any encoded gate Ũ ∈ SU(13), a braid word of length polylog(1/δ) approximating Ũ within δ up to a global phase, in time polylog(1/δ). This is stronger than AA's poly(1/δ).

### T4. Hardness of the plat-closure estimate at k = 5

Take a BQP promise problem with error at most δ₀ and a circuit Q of L two-qubit gates on a line. Let U = Q† · CNOT(output → fresh ancilla) · Q. Then ⟨0|U|0⟩ = ⟨ψ|(P₀ ⊗ I + P₁ ⊗ X)|ψ⟩ restricted to ancilla 0, which is 1 − p exactly, where p is the acceptance probability. So |⟨0|U|0⟩| ≤ δ₀ on yes instances and ≥ 1 − δ₀ on no instances; this is the problem AA call "easily shown BQP-hard" (small amplitude is the yes side, which is fine since BQP is closed under complement).

Use AA's 4-step encoding (Eqs. (17)–(19)): an encoded qubit is a 4-step path from site 1 to site 1, with |0⟩ = 1,2,1,2,1 and |1⟩ = 1,2,3,2,1. The zig-zag |α⟩ is the encoding of |0…0⟩. A braid on the 8 strands of two adjacent encoded qubits acts on an encoded path only through H_{8,5,1}, because E_i depends only on neighbouring sites (AA Eq. (21)). U has 2L + 1 gates; compile each within δ = ε/(2L + 1) by T3(d). AA Claim 3.1 (induction plus unitarity) then gives |⟨α|ρ(b)|α⟩ − e^{iθ}⟨0|U|0⟩| ≤ ε; the phases from rescaling only multiply the amplitude by a unit number.

With δ₀ = ε = 0.05: |⟨α|ρ(b)|α⟩| ≤ 0.1 or ≥ 0.9. By T2, |V_{b^pl}(e^{2πi/5})| ≤ |Δ|/10 or ≥ 9|Δ|/10 with |Δ| = d^{n/2−1}, which is AA Theorem 3.1 at k = 5. An estimate inside AJL's window decides this whenever 2.75ε_AJL < 0.4, so for every ε_AJL ≤ 1/8. Hardness at a constant ε implies hardness at inverse-polynomial ε, which is a harder task. AJL's Hadamard-test algorithm (Theorem 3.2) gives membership. So the decision version (estimate |⟨α|ρ(b)|α⟩| against the 0.1/0.9 promise) is BQP-complete under deterministic polynomial-time many-one reductions, because the Solovay–Kitaev compilation is deterministic. The estimation task is BQP-complete in the usual estimation sense. This applies to plat closures; it says nothing about trace closures, exact evaluation or relative error.

### T5. Circuits on the topological model

Use the same braid b. Prepare |α⟩ as n/2 pairs created from the vacuum. At the end, measure whether each adjacent pair fuses back to the vacuum; by AJL Claim 3.8 this projector is Φ1Φ3⋯Φ_{n−1}/d^{n/2} = |α⟩⟨α|. Acceptance is then |⟨α|ρ(b)|α⟩|² ≥ 0.81 or ≤ 0.01. This is exact braiding with one final measurement, as in FLW's ECS5 model (Theorem 2.3), but with AA's encoding. FLW's own construction is SOURCE-VERIFIED only: three points per qubit, intermediate label measurements, and the fault-tolerant CS5 model of Theorem 2.2, which rests on the Aharonov–Ben-Or threshold. The identification of the path model with the SU(2) level-3 Chern–Simons modular functor is FLW Theorem 3.2, also SOURCE-VERIFIED.

### T6. Braiding on circuits

Store each site z_j in a 4-level register of two qubits. ρ(σ_i^{±1}) changes only z_i and depends only on (z_{i−1}, z_i, z_{i+1}), so it is one fixed unitary on 6 qubits that preserves the path subspace; extend it by the identity off paths. A braid with m crossings becomes m such gates, each compiled to error ε/m with polylog(m/ε) gates. |α⟩ is a basis state and the pair-fusion test is a basis-state test. So sampling the fusion outcome, or estimating ⟨α|ρ(b)|α⟩ with a Hadamard test, is in BQP; AJL Claim 3.2 does the same with step bits and a site counter. FKW Theorem 2.2 extends exact simulation, on qupits with length at most c·n·log b₁(Σ), to the mapping class group of any surface for any unitary topological modular functor. That is SOURCE-VERIFIED, not reconstructed; the lesson claim needs only the braid case.

### T7. FLW Theorem 4.1

The script checks FLW's inputs exactly. The 6-step path sectors ending at site 1 and site 3 have dimensions 5 and 8, as for ρ[3,3] and ρ[4,2]. The eigenvalue −A³ has multiplicity 2 and 3, so A^{−1} has 3 and 5, matching FLW's "3 and 5". Both sectors are irreducible: the commutant has dimension 1, exactly.

The proof structure (Claims 1–5, Lemma 4.2) checks, with two gaps that we patch. (i) Goursat's lemma needs K = closure ∩ (SU(5) × SU(8)) to project onto each factor. This holds because the closure of the commutators projects onto [SU(m), SU(m)] = SU(m). (ii) The product cases in dimension 8 are excluded more simply by multiplicities. If a tensor factor of the special element σ̃ is scalar, every multiplicity is even, but 3 and 5 are odd. If no factor is scalar, having only two eigenvalues forces ratio −1. The McKay–Patera tables of 5- and 8-dimensional irreducible representations are imported, not rechecked. FLW Eq. (11) as printed reads l ≤ C(1/ε)², which is the wrong direction; the usable statement is that some braid of length C/ε², or polylog(1/ε) by Solovay–Kitaev, achieves error ε. T4 uses AA's B8 route, so this item does not block the hardness claim.

## W. Wocjan–Zhang spectral sampling ([quant-ph/0606179v1](https://arxiv.org/abs/quant-ph/0606179v1))

Definitions (§2.1): q (ε,δ)-approximates p if q splits as Σ_j q_{·j} with at least (1 − δ)p_j of mass within ε of x_j for every j. LHES samples eigenvalues of a local H with weights |⟨b|η_k⟩|²; PES does the same for eigenphases of a circuit; LUAE estimates λ̄ = Σ_j |⟨b|η_j⟩|²λ_j. With a degenerate eigenvalue, its weight is ‖Π_λ b‖², whatever eigenbasis is chosen.

### W1. LHES hardness (Theorem 2)

Construction: V = U† · CNOT(output → r) · U, with N = 2M + 1 gates; the cyclic clock operator F of Eq. (1), or its one-hot 4-local form, Eq. (10); H = F + F†; b = |0_r⟩|x,0⟩|clock 0⟩. On the one-hot sector F is unitary, and F^{2N} = I because F^N acts as conjugates of V and V² = I. The states F^j b satisfy ⟨b|F^j b⟩ = 1 for j ≡ 0, |α₀|² for j ≡ N (mod 2N), and 0 otherwise: other clock values are orthogonal, and ⟨b|Vb⟩ = ⟨x,0|U†P₀U|x,0⟩ = |α₀|². So b's spectral measure for F sits on the roots e^{iπs/N}, with weight (1/2N) Σ_j ⟨b|F^j b⟩ e^{−iπsj/N} = (1 + (−1)^s |α₀|²)/(2N). That is (1 + |α₀|²)/(2N) for even s and |α₁|²/(2N) for odd s, which is WZ Eq. (9) with a shorter proof. H has eigenvalues 2cos(πs/N), and even and odd s never give the same value (parity of ±s mod 2N).

Decision rule: query LHES(H, 1/(4N), 1/100, b), keep a sample only if |a| ≤ 1, and classify it by the nearest value. Near |2 cos θ| ≤ 1, neighbouring even and odd values differ by about 2 sin θ · π/N ≥ (√3 − o(1))π/N, far more than the 2/(4N) error budget. WZ print |θ − θ′| = 1/(2N); the true spacing π/N only strengthens their bound. With BQP error ε₀ = 0.01 and δ = 0.01, given that a sample is kept, the probability of answering "x ∈ L" is at least 0.47 when x ∈ L and at most 0.05 when x ∉ L (as N grows). One run is therefore not bounded-error in the usual sense, though WZ's "correct with probability ½(1−δ)(1−ε)" suggests it is. Repeating O(1) times and thresholding at 1/4 gives BPP^LHES; cap the retry loop at polynomially many rounds. The same analysis works if the oracle has an extra total-variation error up to δ.

### W2. PES and LUAE hardness (Theorem 3)

V = U†Z_{out}U and b = |x,0⟩, so ‖Vb − b‖ = 2|α₁| when x ∉ L and ‖Vb + b‖ = 2|α₀| when x ∈ L. WZ Eqs. (14)–(22) correctly bound the mass of phases within 1/8 of 0 by at least (1 − δ)(1 − |α₁|²/sin²(π/8)). One PES query with ε = 1/8 and δ = 1/100 decides with error at most δ + ε₀/sin²(π/8), which is below 0.08 for ε₀ = 0.01. For LUAE, λ̄ = ⟨b|V|b⟩ = |α₀|² − |α₁|², exactly and real, so any precision below 1 − 2ε₀ decides. WZ's bound |λ̄ ∓ 1| ≤ 2√ε₀ is weaker but correct. These are randomized oracle (Turing) reductions, not many-one decision reductions.

### W3. Membership (§4)

PES: phase estimation with t = ⌈log₂(1/ε)⌉ + ⌈log₂(2 + 1/(2δ))⌉ ancillas, run on b = Σ_j β_jη_j. Cross terms vanish because the η_j are orthonormal, so the outcome distribution is Σ_j |β_j|² q_j, with q_j the distribution for the eigenvector η_j. That meets the (ε,δ) definition exactly, using 2^t − 1 = O(1/(εδ)) controlled calls, provided U's gates are native to the machine. LUAE: a Hadamard test estimates ⟨b|U|b⟩ (Theorem 5).

LHES (Theorem 4): PES on a product-formula approximation W of e^{2πiH/Λ}, with a computable bound Λ ≥ 4Σ_j‖H_j‖. The text says t calls; phase estimation uses 2^t − 1, and the stated error O(1/(mεδ)) matches 2^t. The proof gives an output distribution within total variation κ = O(2^t × product-formula error) of an exact (ε, δ/2)-approximation. That proves membership for LHES with total-variation slack. It does not prove the literal per-eigenvalue bound (1 − δ)|⟨b|η_k⟩|² for eigenvalues with weight below about κ/δ, because an additive perturbation can remove that mass, and the source gives no other argument. Status for the literal definition: UNRESOLVED. Hardness (W1) is unaffected, since it uses only constant-weight parts of the spectrum.

## Forward and reverse simulations

| Model | Circuit → model | Model → circuit | Uniformity and input access | Precision |
|---|---|---|---|---|
| Adiabatic | history-state path, gap ≥ min(1/2, 1/(24L²(L+1))) ([batch-19](batch-19-adiabatic.md)) | frozen steps and product formula (same file) | terms computed in polynomial time from the circuit | trace distance ε plus adiabatic error O(1/T) |
| Walk | Childs widgets C1–C3; finite-wavepacket error UNRESOLVED | C4: O(1) matchings and product formula | succinct neighbour function and edge colouring, not an explicit exponential graph | source claims 1/poly; not independently bounded |
| Topological (k = 5 braids) | T4–T5 | T6 | braid word computed by deterministic Solovay–Kitaev | gate error ε/L; promise 0.1 versus 0.9 |
| Measurement-based | [model-equivalence report](../stops/model-equivalence.md) P2 | same | adaptive bases computed classically | exact |
| Jones plat estimate | T4 | AJL Theorem 3.2 | braid given explicitly | additive window εd^{3n/2}/N |
| LHES, PES, LUAE | W1–W2 (BPP oracle reductions) | W3 | local terms or circuit given explicitly | (ε,δ) sampling; LHES literal form open |

## Open items (follow-up issues)

- Childs: a rigorous bound on wavepacket propagation, momentum filtering and bound states (§§IV–VII). The source argues by stationary phase and leaves many weakly bound states open. [#520](https://github.com/alinademi/quantum-algos/issues/520).
- LHES: membership under the literal per-eigenvalue definition, or state the total-variation variant. Wording in bqp-complete.mdx:28 ("prove quantum sampling … membership") should name the variant. [#521](https://github.com/alinademi/quantum-algos/issues/521).

## Checks

- [childs-widgets-check.py](childs-widgets-check.py): Eqs. (15), (17), (18), (19), (26), (27), exact at 80 points, so as identities. Values and effective lengths at −π/4 and −3π/4 in floating point, within 10⁻⁶ (16 checks, all pass).
- [jones-k5-check.py](jones-k5-check.py): all checks in T1–T3 and T7 pass, exactly except the stated floating-point unitarity check. Run with Python 3, no packages: `python3 docs/audits/proofs/jones-k5-check.py`.
- No lesson text or runtime code changes, so the application checks (npm test, build, browser) were not run. The reference checker was run for the one new reference row.


## 2026-12-06 follow-up (#520, GPT)

See [walk-packet-520](walk-packet-520/README.md): uniform bound-state terminal estimate PROVEN, literal logarithmic filter-width claim disproved, and prepared-packet finite graph polynomial-error construction PROVEN using Childs–Gosset–Webb Thm. 1 and truncation Lemma 2 (SOURCE-VERIFIED). The original single-site filtered postselection proof remains UNRESOLVED. Earlier results and attribution are unchanged.
