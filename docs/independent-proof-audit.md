# Independent proof audit (partial)

This is a separate mathematical derivation, not a claim that every statement in the curriculum has been proved. Physical postulates, experimental outcomes, open capacity problems and complexity conjectures cannot be certified by formal derivation from the simulator. Numerical tests are not proofs. The statements below use finite-dimensional complex Hilbert spaces unless specified otherwise.

## Corrected audit findings

### Depolarizing channel (ea-capacity)

For a qubit, XρX+YρY+ZρZ=2I−ρ, by expanding ρ=(I+r·σ)/2. Hence N_p(ρ)=(1−4p/3)ρ+2pI/3. At p=0 it is the identity: dimension gives both achievable and upper rates of one qubit/use.

At p=1/4 construct the symmetric broadcast channel T(ρ)=2P(ρ⊗I)P/3, with P=(I+SWAP)/2. It is CP; taking the partial trace gives (2ρ+ρ+ρ+I)/6=2ρ/3+I/6, of trace one. Both marginals are N_{1/4}. In a Stinespring dilation, the complementary output includes the second clone, so discarding the rest simulates the first. Any code with entanglement fidelity tending to one would permit two receivers to decode the same unknown state, contradicting no-cloning (equivalently, monogamy). Thus the capacity is zero. For 1/4≤p≤3/4, postprocess each clone with depolarizing shrink factor (1−4p/3)/(2/3), between zero and one. The same argument holds. Even for 3/4<p≤1, N_p is a mixture of N_{3/4} and N_1; N_1 measures a uniformly chosen Pauli axis and prepares the opposite eigenstate, giving shrink −1/3. Both are entanglement breaking, and convex mixtures remain so.

With input I/2, the Pauli Kraus operators are Hilbert-Schmidt orthogonal: the environment eigenvalues are 1−p,p/3,p/3,p/3, and the output entropy is 1. Therefore coherent information is exactly 1−h₂(p)−p log₂3. The coding theorem (not proved here) makes its positive part an achievable rate. It does not determine the unknown capacity in the remaining interval.

### Measurement uncertainty (uncertainty)

For a projection P onto an outcome eigenspace and unit vector ψ with Pψ=ψ, Born probability is ⟨ψ|P|ψ⟩=1 and the normalized postmeasurement state is ψ. Thus an ideal projective measurement need not disturb a state. For Hermitian A,B, apply Cauchy–Schwarz to (A−⟨A⟩)ψ and (B−⟨B⟩)ψ. Their squared norms are variances; the imaginary part of their inner product is ⟨[A,B]⟩/(2i). Taking absolute values gives ΔA ΔB≥|⟨[A,B]⟩|/2. This says nothing about disturbance by an instrument.

### Superactivation (superactivation)

A 50% erasure channel is simulated from its complementary output by exchanging identical labels: zero unassisted quantum capacity by the preceding no-cloning argument. For the private Horodecki channel N, positivity of the partially transposed Choi operator means T∘N is completely positive (Choi criterion). For every reference and every positive input, id⊗(T∘N) produces a positive operator. Tensor powers preserve CP. PPT states cannot approach maximally entangled states under local operations: their singlet overlap is at most 1/d by partial transposition and the largest eigenvalue 1/d of the partially transposed maximally entangled projector. Local decoding preserves PPT. Consequently Q(N)=0.

This independently establishes the zero-capacity arguments conditional on the Choi positivity; it does not re-prove the constructed Smith–Yard private channel, the coherent-information coding theorem or the general superactivation theorem. Rounded entropy values do not constitute an exact equality.

### Magic square (contextuality)

For deterministic classical strategies winning all nine input pairs, agreement forces a single common square. Multiplying its entries row-wise gives +1, while multiplying column-wise gives −1 (three odd columns, or an equivalent parity convention). Contradiction. A strategy can meet eight constraints by using sheets that differ at one cell: start with a square meeting all row parities and two column parities and reverse a single entry of the remaining column in Bob's sheet. Classical randomness only averages deterministic strategies, hence uniform independent input yields exactly 8/9. A nonuniform input distribution need not give this bound.

### Compression (schumacher)

A pure source has rank one: a decoder can prepare the known source state without receiving any quantum system, so the optimal rate is zero. For an iid binary spectrum, each weight-k eigenvector has eigenvalue p^k(1−p)^(n−k), and the count is binomial(n,k). Sum counts over the selected window to obtain its dimension D; sum count times eigenvalue to obtain its mass. It takes ceil(log₂D) qubits to embed that entire subspace, but may take fewer to encode the actual source support. The full general asymptotic compression theorem is not proved by this finite-window calculation.

For a channel that completely dephases a qubit in Z, both computational-basis ensemble states survive, so their average fidelity is one. Applied to half a maximally entangled pair it produces (|00⟩⟨00|+|11⟩⟨11|)/2, whose overlap with the original Bell projector is 1/2. Ensemble and entanglement fidelity are distinct.

### Born weights and fidelity

For a vector ψ, sum_i |ψ_i|²=||ψ||², not one unless normalized. For unit vectors of equal dimension, fidelity is |⟨ψ|φ⟩|² in [0,1] by Cauchy–Schwarz. Different dimensions have no canonical inner product.

## Mathematical toolkit: independent core derivations

These cover the central claims indicated, not every statement in each lesson.

- **binary, powers-and-logs:** A string of n bits has 2 choices at each position, hence 2^n strings by multiplication. Base-2 expansion is unique by repeated division with remainder 0 or 1; log₂ is the inverse of exponentiation.
- **probability, stochastic-matrices:** The finite probability axioms imply P(A|B)=P(A∩B)/P(B) for P(B)>0. Independence is the factorization P(A∩B)=P(A)P(B). A nonnegative column-stochastic matrix S obeys 1ᵀS=1ᵀ, preserving mass and positivity; products share those properties.
- **trigonometry, complex-numbers, euler-formula:** The unit circle gives cos²θ+sin²θ=1; the exponential series splits into even and odd terms to give e^(iθ)=cosθ+i sinθ. Therefore multiplying complex polar forms multiplies moduli and adds phases.
- **roots-of-unity, discrete-fourier:** For ω=e^(2πi/N), sum_{k=0}^{N−1} ω^(jk)=(1−ω^(jN))/(1−ω^j)=0 unless j is divisible by N, when the sum is N. Dividing by N proves orthonormal Fourier columns, so F†F=I. The geometric quotient must not be used when its denominator is zero.
- **vectors, vector-spaces, dirac-notation, inner-product:** Positivity of ||b−a⟨a|b⟩/||a||²||² proves |⟨a|b⟩|²≤||a||²||b||² for a≠0; a=0 is trivial. Gram–Schmidt subtracts these projections from each independent vector, producing nonzero orthogonal vectors; normalizing yields an orthonormal basis.
- **outer-product, projectors:** Expand v in an orthonormal basis: v=Σ_i e_i⟨e_i|v⟩, proving Σ_i |e_i⟩⟨e_i|=I. A subset yields a Hermitian idempotent projection. Conversely P²=P restricts eigenvalues to 0,1; Hermiticity gives orthogonal eigenspaces.
- **matrices, linear-maps, conjugate-transpose:** Component expansion (AB)†_{ij}=Σ_k B*_{ki}A*_{jk} proves (AB)†=B†A†. For an invertible change-of-basis matrix S with columns new basis vectors, coordinates transform by S⁻¹, so the matrix becomes S⁻¹AS.
- **eigen, unitary-matrices, hermitian-matrices, spectral-theorem:** For square U, U†U=I implies invertibility and U⁻¹=U†; inner products are unchanged. For H†=H the scalar v†Hv is real, so each eigenvalue is real. Distinct eigenvalues imply (λ−μ)⟨w|v⟩=0. For a normal N, if Nv=λv then ||(N†−λ*I)v||=||(N−λI)v||=0. Hence v⊥ is invariant under N and N†. Induction on dimension diagonalizes N in an orthonormal basis (existence of an eigenvalue follows from the fundamental theorem of algebra).
- **matrix-functions:** Since X²=I, split its exponential into even and odd powers to get exp(iθX)=cosθ I+i sinθ X. For Hermitian H, its real eigenvalues make exp(−itH) unitary.
- **commutators:** Multiplying Pauli matrices gives XY=iZ and YX=−iZ, and cyclic permutations. Commuting Hermitian matrices share an eigenbasis because each eigenspace of one is invariant under the other, which can be diagonalized there. Mere commutation of arbitrary matrices does not guarantee a joint eigenbasis.
- **trace:** Σ_ij A_ij B_ji=Σ_ji B_ji A_ij proves cyclicity for compatible dimensions. This gives tr(S⁻¹AS)=tr(A).
- **tensor-product:** From (A⊗B)_{ik,jl}=A_ij B_kl, summing indices proves (A⊗B)(C⊗D)=AC⊗BD. The dimension product follows from the tensor products of basis vectors, giving 2^n for n qubits.
- **positive-matrices, svd-polar, matrix-norms:** Diagonalization gives H≥0 iff all eigenvalues are nonnegative. Diagonalize A†A, with eigenvalues σ_i²≥0; for σ_i>0 the vectors Av_i/σ_i are orthonormal. Complete the bases to get A=UΣV†. Then A=W√(A†A) for partial isometry W (unitary extension possible for square A); the operator norm is max σ_i by expanding a unit vector and the trace norm is Σ σ_i by definition.
- **spherical-coordinates, su2:** A unit vector in R³ has coordinates (sinθ cosφ,sinθ sinφ,cosθ). The Pauli product (a·σ)(b·σ)=a·b I+i(a×b)·σ shows conjugating by exp(−i θ n·σ/2) rotates the Bloch vector by θ around n (Rodrigues formula by expansion). θ=2π gives −I; the Bloch vector is unchanged. Every 2×2 unitary is a phase times an SU(2) matrix, by removing a square root of its determinant.
- **modular-arithmetic, groups, gf2:** gcd(a,b)=gcd(b,a mod b) since each pair has the same common divisors. In a finite group, repeated powers repeat and cancellation yields a positive order. Over GF(2), adding one row to another is its own inverse and preserves solutions; pivot elimination therefore reduces a system without changing the solution set.
- **continued-fractions:** The recurrences p_k=a_k p_{k−1}+p_{k−2}, q_k=a_k q_{k−1}+q_{k−2} imply p_k q_{k−1}−p_{k−1} q_k=(−1)^(k−1) by induction. Consecutive convergents are reduced and differ by 1/(q_k q_{k−1}) in absolute value. This is not a full proof of the best-approximation or Shor reconstruction theorem.
- **big-o:** f=O(g) means eventually |f(n)|≤C|g(n)| for fixed C>0. For fixed degree d, n^d/2^n tends to zero because successive ratios tend to 1/2 and are eventually bounded by a constant below one.
- **derivatives, calculus-odes:** For integer k≥1, expanding (x+h)^k by the binomial theorem gives derivative kx^(k−1). For constant finite H, differentiating the uniformly convergent matrix exponential series on compact time intervals gives iψ′=Hψ for ψ(t)=exp(−itH)ψ(0). Hermiticity gives conservation of norm.
- **numerical-optimization:** For differentiable f, the directional derivative in direction −∇f is −||∇f||², so a sufficiently small positive step decreases f if ∇f≠0. No global optimality follows; local minima and stationary saddles remain possible.
- **statistics:** Independent Bernoulli shots with probability p have sample mean expectation p and variance p(1−p)/n by linearity and zero cross-covariances. Chebyshev bounds deviations by p(1−p)/(nε²); the usual normal approximation is not exact, particularly at endpoints or small samples.

## Foundations: additional independent core derivations

- **bloch, mixed-states, density-matrix:** The Hermitian Pauli basis gives ρ=(I+r·σ)/2 for every trace-one qubit Hermitian matrix. Since (r·σ)²=||r||²I, the eigenvalues are (1±||r||)/2 and positivity is equivalent to ||r||≤1. Purity is tr(ρ²)=(1+||r||²)/2, equal to one iff ||r||=1.
- **phase, interference, bases:** Replacing ψ by e^(iα)ψ preserves every Born probability. Relative phase need not: H(a,b)ᵀ=(a+b,a−b)ᵀ/√2, yielding the interference cross term ±Re(a*b). A basis change by a unitary preserves total mass.
- **no-cloning:** If a unitary cloned unit vectors ψ and φ with the same fixed blank state, preservation of inner products would require ⟨ψ|φ⟩=⟨ψ|φ⟩². Taking moduli requires orthogonality or identical rays. This also rules out exact deterministic cloning by channels, since pure product outputs in a dilation could only add a factor of modulus at most one.
- **no-signaling, partial-trace, partial-measurement:** For any trace-preserving local map with Kraus operators K_i on B, the expectation of every A-observable M after the unconditioned map is tr[(M⊗Σ_i K_i†K_i)ρ]=tr[(M⊗I)ρ]. Thus A's reduced state is unchanged; conditioning on an outcome is a different operation.
- **schmidt, purification, entanglement-entropy:** Write the bipartite pure-state coefficients as a matrix and apply SVD. This gives ψ=Σ_i σ_i u_i⊗v_i* with σ_i≥0 and Σ_i σ_i²=1. Both marginals have the same nonzero eigenvalues σ_i², so their entropies coincide. The state is a product iff one singular value is nonzero. Every density matrix ρ=Σ_i p_i|i⟩⟨i| is purified by Σ_i √p_i |i⟩⊗|i⟩.
- **observables, expectation-values, time-evolution, pictures:** Spectral projectors P_j give mean Σ_j λ_j tr(P_jρ)=tr(Aρ). For ρ(t)=UρU†, cyclicity gives tr(Aρ(t))=tr(U†AUρ); this proves equivalence of the two pictures.
- **bell-test:** A deterministic local CHSH strategy has S=a₀(b₀+b₁)+a₁(b₀−b₁)=±2, so mixtures have |S|≤2. For Hermitian involutions, the Bell operator C=A₀⊗(B₀+B₁)+A₁⊗(B₀−B₁) obeys C²=4I−[A₀,A₁]⊗[B₀,B₁]. Each commutator has norm at most two, so ||C||≤2√2. The bound is attained on Φ⁺ by A₀=Z,A₁=X,B₀=(Z+X)/√2,B₁=(Z−X)/√2.
- **ghz-paradox:** On (|000⟩+|111⟩)/√2, XXX has eigenvalue +1 and XYY,YXY,YYX have eigenvalue −1. Fixed local ±1 outcomes satisfying the latter three equations must have XXX=−1 upon multiplication, contradicting the first. This is conditional on the stated input promise.
- **povm, channels, channel-representations:** From K_i with Σ K_i†K_i=I, the operators E_i=K_i†K_i are positive and sum to identity. The probabilities tr(E_iρ) are nonnegative and sum to one. The isometry Vψ=Σ_i K_iψ⊗|i⟩ satisfies V†V=I; tracing out its ancilla gives the Kraus channel. Conversely a dilation gives Kraus operators by taking ancilla matrix elements. A CP map has positive Choi matrix by definition of CP; conversely diagonalizing that matrix into rank-one positive terms and reshaping the vectors into matrices produces a Kraus representation.
- **tomography:** The three Pauli expectations determine r, hence ρ, uniquely for a qubit. For n qubits the Pauli strings are orthogonal under the trace inner product, giving the expansion ρ=2^(−n)Σ_P tr(Pρ)P. This is an identifiability argument, not an efficient finite-sample tomography bound.

## Algorithms: selected core derivations

- **deutsch-jozsa:** Phase kickback produces 2^(−n/2)Σ_x (−1)^f(x)|x⟩, then the all-zero amplitude after H^⊗n is 2^(−n)Σ_x (−1)^f(x). Under the constant-or-balanced promise its squared modulus is one or zero respectively.
- **bernstein-vazirani:** The final amplitude at y is 2^(−n)Σ_x (−1)^((s⊕y)·x). Each factor sums to two when its bit is zero, zero otherwise; the only surviving basis state is y=s.
- **simon:** For a nonzero hidden XOR period s and the two-to-one promise, measuring the output register leaves an equal superposition of x and x⊕s. The final Hadamards give amplitude proportional to (−1)^(x·y)(1+(−1)^(s·y)), so samples are uniform on the orthogonal subspace. Once n−1 independent equations are collected, the unique nonzero null vector is s. This derivation does not bound the full query complexity or prove the classical lower bound.
- **grover, amplitude-amplification:** In the normalized good/bad span, write ψ=sinθ|good⟩+cosθ|bad⟩ with sin²θ=M/N. The phase oracle followed by 2|ψ⟩⟨ψ|−I rotates by 2θ, giving success sin²((2k+1)θ). For M=0 or M=N the two-dimensional construction degenerates and the success is identically zero or one. The lower bound on quantum search is a separate theorem.
- **qft:** The geometric sum in the math toolkit proves Fourier unitarity. Factoring the phase e^(2πixy/2^n) over the binary digits of y yields a tensor product of phase states for basis input x; the circuit phase angles follow from this factorization, with output order reversed if the final swaps are omitted.

## Coverage limits

The 40 math-toolkit topics above are addressed at their core-claim level, with the indicated exceptions. The remaining built lessons, additional claims within the addressed lessons, individual lab outputs and every theorem's exact hypotheses still require a claim-by-claim independent proof audit. In particular, the quantum coding and computational complexity results, experimental claims and open problems are not certified by this document. Do not interpret a green test suite as mathematical sign-off.
