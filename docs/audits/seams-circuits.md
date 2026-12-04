# Gates and circuits: cross-lesson mathematical seams (#320)

Audited main revision: `007e4149c41b8faaad4e959e719446dab032d542`. Issue [#320](https://github.com/alinademi/quantum-algos/issues/320). Scope is the prerequisite transfer between lessons, not redoing the individual claim-level scientific audits or certifying an entire lesson as PASS. No lesson, simulator, curriculum or runtime modification in this audit.

## Scope and evidence method

- Curriculum rows 112–163 in `docs/curriculum.md` identify 52 built dependent stops. Each row has an actual MDX lesson. There are 136 directed required Needs edges: 92 within Gates and circuits, 44 outside the region (32 distinct external prerequisite lessons). All required prerequisites have built MDX files at this revision; a recursive traversal finds no return path from any prerequisite to its dependent. Optional Deeper edges are excluded. An edge belongs to the region of its dependent.
- Read the actual dependent and required-prerequisite lesson sections; compare the mathematical bridge, sign, unit, assumptions and simplifications, rather than trusting matching names or checking URL existence. The ledger supplies both endpoints and a reason for transfer. For each dependent, also examine the kid, student, engineer wording and front-matter answer/myth for the imported convention; the line ranges below are the most exact supporting passages, not a claim ledger covering unrelated mathematics.
- Historical evidence reviewed where applicable: `docs/research/gates-verification.md`; `docs/audits/batch-05.md` (gate entry), `batch-06.md` (finite gate and circuit scope/remediation), `batch-07.md` (native decomposition, stabilizer, SK, QTM and cluster proof follow-ups, especially lines 472–665), and `batch-08.md` (general adiabatic equivalence proof, lines 531–545). The late follow-ups distinguish previously resolved findings from remaining external/release checks. Rechecked the current text rather than transplanting historical PASS labels.
- Independent observer pre-work challenge: inventory all Needs (including within-region), check actual endpoint definitions and hypotheses, record exact counterexamples and do not certify a lesson based on static scans. No new proof of the imported deep model-equivalence or universality theorems is asserted here; the question is whether the hypotheses and conclusion transferred to the dependent lesson are consistent.

## Canonical high-risk definitions

| Shared convention | Domain and transfer check |
|---|---|
| Complex ket, dagger, inner product | Unit column ket in finite dimension; ⟨a∣b⟩=Σ a*ᵢbᵢ, dagger conjugate-transpose; `superposition:37–49`, `unitary-matrices:45–59`, `inner-product:38–63`, `gates:32`, `swap-test:28`. Unitary inverse U† preserves every inner product. Rectangular embeddings and measurement channels are not square unitaries. |
| Basis, tensor and temporal ordering | q0 leftmost, first factor slow index, little-endian Qiskit display reverses indices not physics; `binary:32–34`, `tensor-product:51–61`, `multi-qubit:33–51`, `cnot:32`, `circuits:26–34`, `circuit-languages:23–31`. Chronological A then B is BA. ECR explicitly reorders vendor matrix to this convention (`two-qubit-gates:34`); Native CX uses exactly that same convention (`native-gates:28`). |
| Global and relative phases, signs | Global phase of whole channel state cancels; under coherent control, phase attached to only one branch becomes observable. `phase:44–60`, `phase-gates:32`, `controlled-gates:24–42`, `circuit-identities:26–34`, `phase-kickback:28`, `transpilation:28`. One common phase across all columns, not arbitrary column phases, permits unconditional rewrites. Explicit counterexample C(X) vs C(−X) below. |
| Pauli, Clifford, stabilizer conventions | X, Y, Z as `pauli:32` and `commutators:45–53`, Y₀₁=−i, XY=iZ. Unsigned tensor strings form Hermitian basis; group adds ±1,±i; Hermitian signed Paulis only ±1. `pauli-strings:28`, `clifford-group:28–30`, `stabilizers:38–58`, `stabilizer-states:28`, `gottesman-knill:32`. Independent generators give dimension 2^(n−r), not 2^r; exactly r=n gives pure state. Sign cannot be omitted: XX ZZ=−YY. |
| Angles, units and dynamics | R_P(θ)=exp(−iθP/2) with θ in radians; control tools can display degrees, P(φ)=diag(1,exp(iφ)); `rotations:24–38`, `phase-gates:32`, `controlled-gates:42`. Full Bloch turn 2π gives −I, not I as a matrix. Pauli string exponential exp(−iθP) uses RZ(2θ) (`pauli-rotations:28`); KAK a,b,c likewise coefficients not RPP gate angles (`two-qubit-synthesis:28`). ħ=1 when specified; real time expansion with fixed H vs ordered product for varying H (`time-evolution:44–58`, `adiabatic:29–31`). Generic CV quadratures normalized to [x,p]=i (`cv-model:28`). |
| Born probabilities, expectation and sampling | Normalized state, p=norm squared of branch, condition only p>0; `measurement:33–51`, `partial-measurement:38–52`, `mid-circuit:28`, `parity-measurement:28`. Independent fresh identically prepared samples needed for p(1−p)/N; ±1 observable with mean E has variance (1−E²)/N for the mean (`shots:32–40`, `expectation-values:54–56`, `hadamard-test:28`). This is standard error not deterministic error guarantee. Complex overlap of unitary U is read through Hermitian helper X/Y; U need not itself be an observable. |
| Fidelity and overlap | Squared pure-state overlap F=abs(⟨ψ∣φ⟩)²; `inner-product:57–63`, `bloch:55–61`, `swap-test:28`, `ancillas:28`, `gate-teleportation:22`, `teleportation:52`. Independent same-dimensional mixed inputs to SWAP test give Tr(ρσ), not generally squared Uhlmann fidelity. MBQC uses squared-state fidelity on corrected remaining site, not an estimate of hardware quality. |
| Error, norms, logs and resources | Raw operator norm includes global phase, phase-minimized Frobenius for SK lab is a different metric; at fixed d their bounds differ by at most √d (`matrix-norms:36–62`, `solovay-kitaev:32–34`). log₂ counts bits; ln in Hoeffding and Landauer; asymptotic log base is immaterial, not precision cost or gate counts. `powers-and-logs:34–38`, `big-o:36–47`, `reversible:28`, `shots:38`. Counts specify gate basis, workspace, direct connectivity, ordered layers and precision. Query count does not imply gate/runtime savings. Classical simulation polynomial upper bound assumes stabilizer resources or specified tensor structure and task; output probabilities are different from listing every event (`classical-simulation:29`, `gottesman-knill:32–34`). |

## Required-edge ledger

Every row records the dependent lesson and a required prerequisite at the pinned revision. File IDs and line ranges below refer to `src/content/stops/<id>.mdx`. "Consistent" means the particular imported result is compatible, not that every statement of either lesson has been independently re-proved. Grouped mathematical identities are independently derived below where helpful. The one prerequisite wording dependency is linked rather than claimed fixed by this audit.

| Curriculum row | Dependent passage | Prerequisite passage | Transfer reason / finding |
|---:|---|---|---|
| 112 | `classical-gates:24–34` | `binary:32–34` | Same bit values 0/1; XOR is addition modulo 2, bit multiplication is AND. A bit wire may fan out in Boolean circuits, not arbitrary quantum-state cloning. |
| 113 | `gates:24–32` | `superposition:37–49` | Normalized complex column amplitudes and cancellation after H are preserved by U†U=I. Equal Z odds do not imply equal states; reversal excludes intervening measurement. |
| 114 | `pauli:24–34` | `bloch:41–63` | R_P(π) rotations use the same x,y,z sign convention (y=2 Im(a* b)); conjugation flips the two transverse components, preserving the Bloch radius. |
| 114 | `pauli:24–34` | `gates:24–32` | X exchanges the amplitudes, Z negates only b, Y uses -i and +i; all square to I and preserve norm, hence satisfy the ideal gate definition. |
| 115 | `hadamard:28–48` | `superposition:27–31,37–49` | H columns are exactly the normalized + and − states described in superposition; H²=I recovers the original without measurement. |
| 115 | `hadamard:30–54` | `measurement:33–49` | Applying H then projective Z readout measures X because H†∣0⟩=∣+⟩. This preserves the Born rule; it does not give two simultaneous outcomes. |
| 115 | `hadamard:40–56` | `bloch:41–63` | Bloch axes map (x,y,z) to (z,−y,x), including +i to −i. This is a proper 3D half-turn, not a reflection in full 3D. |
| 115 | `hadamard:28–48` | `gates:24–32` | The explicit sum-and-difference rule is the same 2×2 unitary; H†=H and H²=I. |
| 116 | `phase-gates:24–32` | `phase:42–60` | P adds φ to the nonzero 1 amplitude; relative angle exists only when both amplitudes nonzero. P=e^(iφ/2)RZ respects the global-phase caveat on control. |
| 117 | `rotations:24–38` | `pauli:24–34` | P²=I yields cos(θ/2)I−i sin(θ/2)P; θ=π gives −iP, not P exactly. θ=2π gives −I, θ=4π gives I. |
| 118 | `single-qubit-unitary:24–34` | `rotations:24–38` | ZYZ uses the same active right-handed generator and chronological λ then θ then φ; poles fix an angle sum or difference rather than uniquely fixing three angles. |
| 118 | `single-qubit-unitary:24–34` | `phase-gates:24–32` | U's phase e^(i(φ+λ)/2) is kept apart from the Euler product, just as P differs from RZ. Controlled implementations cannot drop it silently. |
| 118 | `single-qubit-unitary:24–34` | `unitary-matrices:45–59` | Finite square complex U has orthonormal columns; removing a global phase sets determinant one. This supplies the SU(2) factorization, not arbitrary channels. |
| 119 | `shots:24–40` | `measurement:33–51` | Each shot has a new Born-rule trial, not a repeat measurement on one collapsed qubit. Both use the binomial count under independent identical preparations. |
| 119 | `shots:24–40` | `probability:38–49` | Bernoulli X²=X yields variance p(1−p); independence makes variances add. Divide by N² for the estimate; deterministic p=0,1 has zero variance. |
| 120 | `cnot:24–38` | `multi-qubit:33–51` | Basis order 00,01,10,11 gives the block diag(I,X) for control q0; entangled output is one joint vector, not two copied pure states. |
| 120 | `cnot:24–36` | `pauli:24–34` | X is a coherent conditional bit flip; eigenvalues ±1 on ± account for respectively unchanged and kicked-back control. |
| 121 | `circuits:24–34` | `hadamard:40–54` | H acts by its normalized columns; padding with identity on q1 gives H⊗I before CNOT in chronological order. |
| 121 | `circuits:24–34` | `cnot:24–38` | CX01(H⊗I)∣00⟩ produces the Bell state; reversing order leaves ∣+0⟩. Same control/target and q0-most-significant convention. |
| 122 | `bell-states:24–34` | `cnot:24–36` | Basis action a,b→a,a⊕b gives the stated Φ/Ψ labels; CX²=I explains inverse readout. |
| 122 | `bell-states:24–32` | `hadamard:40–54` | H on first bit a makes (∣0⟩+(-1)^a∣1⟩)/√2, generating each sign and undoing it in the inverse. |
| 122 | `bell-states:24–34` | `entanglement:38–52` | Product-rank test fails on each Bell state; both reduced states I/2 and X/Z correlations agree with the foundation example. The − sign changes X correlations. |
| 123 | `controlled-gates:24–42` | `cnot:24–38` | CNOT=∣0⟩⟨0∣⊗I+∣1⟩⟨1∣⊗X is the special control-on-one gate; conjugating the control with X interchanges its branches. |
| 123 | `controlled-gates:24–42` | `phase-gates:24–32` | P(φ/2), P(−φ/2) have same convention on target parities; control phase P(γ) is necessary to restore U=e^(iγ)V rather than controlled V. |
| 123 | `controlled-gates:34–42` | `rotations:24–38` | RZ and RY both satisfy X R_P(t) X=R_P(−t); ABC=I and AXBXC=V. Angles in formulas radians, degree UI. |
| 124 | `toffoli:24–36` | `cnot:24–38` | Same XOR map composes to SWAP via a,b→a,a⊕b→b,a⊕b→b,a; Toffoli adds AND as second control, preserving inputs and reversibility. |
| 125 | `fredkin:24–32` | `toffoli:24–36` | Conditional SWAP decomposition uses middle Toffoli on c,b with target a. With c=0 the two outer CNOTs cancel; with c=1 it is the three-CNOT SWAP. Both use control-on-one. |
| 126 | `multi-controlled:24–34` | `toffoli:24–36` | Each Toffoli computes one more AND, then the exact inverse cleans scratch. k−2 clean helpers and 2k−3 Toffolis for k≥2, separate k=0,1. |
| 126 | `multi-controlled:32–34` | `controlled-gates:24–42` | Adds multiple Boolean controls to controlled-U without collapsing branches or making global phases irrelevant. Conditional parity-phase construction must retain the exact sign. |
| 127 | `two-qubit-gates:24–36` | `controlled-gates:24–42` | The CZ/CY/CP block convention remains ordered and distinct from exchange odd-parity mixing. A diagonal interaction can entangle without altering Z odds, consistent with controlled phase. |
| 127 | `two-qubit-gates:24–36` | `toffoli:26,34–36` | SWAP exchanges basis strings with no phase; iSWAP adds i, √SWAP squares to SWAP. Hence exchange variants are not interchangeable by name. |
| 128 | `circuit-identities:24–34` | `circuits:24–34` | Rightmost-first matrix products match chronological rewrites. Identity comparison covers all columns, not one tested starting state. |
| 128 | `circuit-identities:24–34` | `controlled-gates:24–42` | CZ diagonal (1,1,1,−1) is symmetric; H on each wire reverses CNOT direction. Global phase equivalence is only safe unconditionally, as both teach. |
| 129 | `phase-kickback:22–28` | `hadamard:40–54` | Starting + control and H readout convert phase e^(iφ) to p(1)=sin²(φ/2). H sees real coherence, not full phase tomography. |
| 129 | `phase-kickback:22–30` | `phase-gates:24–32` | Relative eigenphase in radians modulo 2π is P(φ) on the control. It is not the common phase of the joint state; global gate phase matters in a branch. |
| 129 | `phase-kickback:22–30` | `cnot:24–38` | X∣−⟩=−∣−⟩ makes a separated ∣−⟩ output on the target and changes only the control phase; oracle target ∣−⟩ generalizes this. |
| 130 | `mid-circuit:22–28` | `circuits:24–34` | A meter during a left-to-right circuit introduces a record, and later conditional gates cannot be represented by one unitary on data alone. |
| 130 | `mid-circuit:22–28` | `measurement:33–51` | Lüders projection conditional on positive probability generalizes from one rank-one qubit projector to higher-rank complete orthogonal projectors; reset is a separate channel, not an inverse. |
| 131 | `deferred-measurement:22–28` | `mid-circuit:22–28` | Purifying the measurement record reproduces exactly the early branches and conditioned outputs when measured, not their intermediate joint coherence. Copy the record if data reused. |
| 131 | `deferred-measurement:22–28` | `controlled-gates:24–42` | Each U_m is conditional on orthogonal record label m, implementing classical choice as block-diagonal coherent control. A fresh record is retained, not cloned arbitrary data. |
| 132 | `parity-measurement:22–28` | `cnot:24–38` | Two CNOTs compute a⊕b into a clean separate target without changing data basis labels. Parity 0 corresponds to +1 eigenvalue of ZZ. |
| 132 | `parity-measurement:22–28` | `partial-measurement:38–52` | Only helper readout retains coherence within the parity subspace: matching amplitudes share one normalization. Recording individual labels would instead dephase the Bell state. |
| 133 | `hadamard-test:22–28` | `controlled-gates:24–42` | Coherent controlled U with specified phase is the actual needed gate; arbitrary black-box U alone is not sufficient. |
| 133 | `hadamard-test:22–28` | `phase-kickback:22–30` | Arbitrary target overlap z, not necessarily an eigenvalue, determines X/Y helper expectations; eigenstate case reduces to pure kickback. S† then H reads Im z with positive sign. |
| 133 | `hadamard-test:22–28` | `expectation-values:40–58` | The ±1 outcome expectation formula applies to Hermitian helper X or Y, not a hypothetical direct readout of non-Hermitian U. Variance (1−E²)/N and independent-shot scaling agree. |
| 134 | `swap-test:22–30` | `fredkin:24–32` | Controlled-SWAP creates two branches ∣ψφ⟩ and ∣φψ⟩; wider register swaps need not be single elementary gates. |
| 134 | `swap-test:22–30` | `hadamard:40–54` | H before and after the controlled exchange produces symmetric and antisymmetric amplitudes (ψφ±φψ)/2. |
| 134 | `swap-test:22–28` | `inner-product:38–63` | Conjugate-linear first slot makes exchange overlap ⟨ψ∣φ⟩⟨φ∣ψ⟩=∣⟨ψ∣φ⟩∣² in [0,1] for matching normalized pure states; not the unsquared modulus. |
| 134 | `swap-test:22–30` | `toffoli:24–36` | SWAP exchanges tensor factors reversibly, preserving correlations; its controlled version has nontrivial implementation cost for wider registers. |
| 134 | `swap-test:22–30` | `measurement:33–51` | The helper gives one binary outcome per prepared pair; repeated independent trials estimate 2f₀−1 and may be negative from noise. No single shot proves equal states. |
| 135 | `reversible:22–28` | `classical-gates:24–34` | Boolean operations lose information if only output retained; initialized constants, fanout on basis labels and workspace allow reversible embedding. |
| 135 | `reversible:22–28` | `toffoli:24–36` | Same AND-in-XOR target map and NAND for t=1. Copying basis labels then uncomputing retains outputs; not cloning unknown states or automatically zero heat. |
| 136 | `oracles:22–28` | `circuits:24–34` | U_f is a finite unitary circuit in the chosen basis even if abstractly treated as one query; changing gate count and access model changes resource claim. |
| 137 | `quantum-parallelism:24–34` | `oracles:22–28` | Preserved x and XOR target produce U_fΣ∣x,0⟩, with exactly one queried pair at basis readout. Oracle internal construction and one query are distinct. |
| 137 | `quantum-parallelism:24–34` | `multi-qubit:33–51` | Uniform n-input register has amplitudes 2^(−n/2), giving 2^(−n) per measured pair. Output qubit is included in accessible-information accounting. |
| 138 | `ancillas:22–28` | `circuits:24–34` | Extra wires are physical tensor factors, not classical labels. Exact U=V⊗I_d on data and borrowed helper preserves joint external correlations regardless of wire ordering. |
| 139 | `uncomputation:23–29` | `reversible:22–28` | Bennett compute-copy-invert works for orthogonal result labels, or coherent use via kickback; W† reverses W rather than deleting its garbage. |
| 139 | `uncomputation:23–29` | `ancillas:22–28` | Scratch starts clean and ends in required ∣0⟩ only after inverse. Reset/discard alone is not recovery, and promised correlations with a dirty helper could not be discarded either. |
| 139 | `uncomputation:23–29` | `interference:38–54` | Orthogonal AND records remove cross terms exactly as which-way records do. Separate amplitudes 3/4 and 1/4 give 5/8; coherent cleanup allows total amplitude 1. |
| 140 | `quantum-arithmetic:22–32` | `uncomputation:23–29` | Compute carries, use, reverse workspace operations; restored q4 is distinct from retained carry-out q5. XOR flag leaves label restoration possible. |
| 140 | `quantum-arithmetic:22–32` | `toffoli:24–36` | Carries are reversible AND/XOR operations, with controlled-X on basis labels and linear extension; arbitrary target value matters. |
| 140 | `quantum-arithmetic:22–32` | `oracles:22–28` | Comparator uses same ∣a,b,t⟩→∣a,b,t⊕[a<b]⟩, preserving input and permitting uncomputation; modulo-2^m addition is a permutation with inverse subtraction. |
| 141 | `universal:24–30` | `hadamard:40–56` | H is synthesized by RY(π/2)RZ(π)=−iH. Global phase is allowed by the universality target but not arbitrary control substitution. |
| 141 | `universal:24–32` | `phase-gates:24–32` | T=P(π/4) is the finite non-Clifford addition; finite gate words can be dense but cannot enumerate all inequivalent continuous unitaries exactly. |
| 141 | `universal:24–30` | `rotations:24–38` | Continuously parameterized one-qubit rotations generate arbitrary local unitaries modulo phase; fixed-dimensional inverse-closed approximation is separate. |
| 141 | `universal:24–30` | `cnot:24–38` | CNOT provides a nonlocal gate and CZ via target H conjugation. Exact synthesis assumes arbitrary local rotations and allowed interactions, not native-device cost. |
| 142 | `pauli-strings:22–28` | `pauli:24–34` | The same Hermitian involutive I,X,Y,Z local matrices give an unsigned operator basis; signed/group versions use phases separately. |
| 142 | `pauli-strings:22–28` | `tensor-product:51–61` | Tensor order sets XZI as X on q0, Z on q1; local products multiply componentwise, and trace factorizes across tensor factors. |
| 142 | `pauli-strings:22–28` | `commutators:43–55` | Different nonidentity letters anticommute, by cyclic Pauli products. Move each local pair once, giving (−1)^k, so strings commute iff k even. |
| 143 | `pauli-rotations:22–28` | `pauli-strings:22–28` | P²=I for unsigned Hermitian Pauli string, including identity, gives exponential cos θ I−i sin θ P. Identity produces a global phase only unconditionally. |
| 143 | `pauli-rotations:22–28` | `rotations:24–38` | Generator coefficient θ versus rotation gate parameter 2θ is explicit. RZ(2θ) realizes e^(−iθP), not RZ(θ). |
| 143 | `pauli-rotations:22–28` | `cnot:24–38` | CNOT parity onto a selected existing active Pauli-support wire (not an extra helper) yields phase by product of Z eigenvalues. Inverse CNOT ladder restores data labels and uses 2(k−1) direct logical CX. |
| 143 | `pauli-rotations:22–28` | `matrix-functions:50–64` | Even/odd power series split with P²=I gives negative exponential by θ→−θ; no entrywise exponential or time-varying claim. |
| 144 | `clifford-group:22–30` | `pauli-strings:22–28` | Hermitian unsigned strings acquire at most real ± signs under conjugation; full Pauli group has ±i phases too, not conflated with the Hermitian basis. |
| 144 | `clifford-group:22–30` | `hadamard:40–56` | H X H=Z, H Z H=X, H Y H=−Y match signed update; H=H†. |
| 144 | `clifford-group:22–30` | `phase-gates:24–32` | S=P(π/2) sends X→Y and Y→−X under S P S†. T=P(π/4) instead sends X→(X+Y)/√2. |
| 144 | `clifford-group:22–30` | `cnot:24–38` | Conjugation sends X on control to XX, Z on target to ZZ; control/target orientation consistent with standard-basis action. |
| 144 | `clifford-group:22–30` | `pauli:24–34` | Pauli matrices themselves conjugate distinct Pauli axes by sign reversal, agreeing with Clifford normalizer closure. This does not require all Clifford gates to be local. |
| 145 | `clifford-t:22–28` | `clifford-group:22–30` | S and other Clifford gates track signed Paulis; T escapes this since TXT†=(X+Y)/√2. Simulation guarantee requires stabilizer preparation and Pauli measurement. |
| 145 | `clifford-t:22–28` | `universal:24–32` | H,T,CNOT approximate arbitrary unitary up to phase; density does not imply exact finite representation. T count is architecture dependent, not universal runtime. |
| 146 | `circuit-cost:22–28` | `circuits:24–34` | Disjoint wire gates can share unit-duration layers; overlapping gates have order dependencies. Width includes helpers and chosen basis determines count. |
| 146 | `circuit-cost:22–28` | `big-o:36–47` | Metrics specify which resource and input size; ideal abstract layer count is not device time and CNOT count only proxies chosen two-qubit basis. |
| 147 | `native-gates:22–28` | `universal:24–32` | Arbitrary local gates via Z rotations and two SX plus a CNOT-equivalent entangler suffice up to global phase. Target instruction set/connectivity can add costs. |
| 147 | `native-gates:22–28` | `two-qubit-gates:24–36` | Uses the q0-left ECR matrix convention and CZ rather than equating all device interactions; same normalized ideal target matrices, not calibrated noise model. |
| 147 | `native-gates:22–28` | `cnot:24–38` | Native decompositions implement the ordered CX permutation (with stated common phase for CZ route); both compare full matrices. |
| 147 | `native-gates:22–28` | `qubit-control:38–65` | Hardware pulses implement effective rotations under specified drive assumptions; virtual-frame Z and calibrated durations are not inferred from ideal matrix identity. |
| 148 | `transpilation:22–28` | `native-gates:22–28` | Basis translation is target-specific; comparing up to one global phase is correct for the full unconditional unitary. Not a claim of minimum runtime. |
| 148 | `transpilation:22–28` | `circuit-identities:24–34` | Cancel identical CX pairs and merge rotations with correct order; identity rewrite is checked on whole matrix, not one trial. |
| 148 | `transpilation:28–30` | `universal:24–32` | Universal basis permits exact/approximate translation in suitable model, but topology and timing restrict scheduling; theorem does not guarantee optimum. |
| 148 | `transpilation:22–28` | `circuits:24–34` | Ordered logical circuit retained up to one phase after restoring layout; real compiler may retain final permutation instead of restoring wire labels. |
| 149 | `circuit-languages:23–31` | `circuits:24–34` | Same H then CX on q0,q1 produces Bell pair and ordered gate semantics. Explicitly distinguishes Qiskit display reversal from site's q0-first parser, not different physics. |
| 150 | `classical-simulation:23–29` | `circuits:24–34` | Gate-by-gate state evolution and measurement-event contraction correspond to circuit graph, not enumeration of every outcome. |
| 150 | `classical-simulation:23–29` | `multi-qubit:33–51` | 2^n complex dense entries for n-qubit pure state, 4^n for density matrix; general versus compact special state representations distinguished. |
| 150 | `classical-simulation:23–29` | `powers-and-logs:34–38` | Product rule supplies 2^n basis labels; at 16 bytes each 2^30 entries need 2^34 bytes = 16 GiB. Not a universal simulation lower bound. |
| 150 | `classical-simulation:23–29` | `tensor-product:51–61` | Product of n local vectors needs 2n entries, equivalently MPS D=1; GHZ cut-rank 2 and crossing Bell pairs need larger D depending on chosen wire order. |
| 150 | `classical-simulation:23–29` | `entanglement:38–52` | Product-rank criterion explains compact product representation, but entanglement alone does not imply exponential simulation cost (GHZ/stabilizer examples). |
| 151 | `decomposition:22–28` | `universal:24–32` | Givens moves establish constructive exact synthesis, while parameter count bounds generic target gate number with no extra qubits and unrestricted placement. Not a contradiction with universality. |
| 151 | `decomposition:22–28` | `single-qubit-unitary:24–34` | A two-level operation reduced to one-bit difference uses the general controlled single-qubit matrix, preserving phases through local Euler factors. |
| 151 | `decomposition:22–28` | `multi-controlled:24–34` | Basis-state transpositions along Gray-code paths use controlled gates to change only the desired pair; undoing labels keeps full matrix. Logical factors have separate elementary count. |
| 152 | `two-qubit-synthesis:22–28` | `decomposition:22–28` | Both are no-ancilla synthesis up to global phase. General Givens route need not minimize CNOT count; special two-qubit KAK ceiling is 3. |
| 152 | `two-qubit-synthesis:22–28` | `two-qubit-gates:24–36` | Canonical exponent e^(−i(aXX+bYY+cZZ)) uses coefficients half the RPP parameters. SWAP point π/4 each corresponds to RPP(π/2) product, modulo the stated phase. |
| 153 | `qubit-routing:22–28` | `transpilation:22–30` | Maps logical qubit IDs to physical sites; restore-layout routes inverse swaps, other compilers track final permutation. |
| 153 | `qubit-routing:22–28` | `circuit-cost:22–28` | 2(d−1) SWAPs plus one CX counts one particular route; actual durations and optimization objective remain separate. |
| 153 | `qubit-routing:22–28` | `toffoli:24–36` | SWAP equals three directional CNOTs only when both logical directions are allowed; exchange complete tensor factors, not copies. |
| 153 | `qubit-routing:22–28` | `connectivity:30–38` | Same undirected shortest-path length d in edges and restore count 2(d−1). Neither claims a lower bound; bridge routes or tracked placement may improve. |
| 154 | `stabilizer-states:22–28` | `clifford-group:22–30` | Conjugate generators as g→UgU† with signs, preserving commutation, independence and exclusion of −I. Thus stabilizer-state class is closed. |
| 154 | `stabilizer-states:22–28` | `eigen:38–48` | Every generator has a common +1 eigenspace; independence of commuting Hermitian involutions and projector trace give a unique ray, not arbitrary repeated eigenspace. |
| 154 | `stabilizer-states:22–28` | `stabilizers:38–58` | Same stabilizer group and projector. General r independent generators on n wires give code dimension 2^(n−r); setting r=n gives the one-dimensional pure state. Signs not discarded. |
| 155 | `gottesman-knill:24–32` | `stabilizer-states:22–28` | Signed generator span and projector yield E=±1 for ±Q in S, otherwise 0 by Pauli trace orthogonality. Measurement update preserves stabilizer class. |
| 155 | `gottesman-knill:24–34` | `classical-simulation:23–29` | O(n²)-bit generator payload and efficient Clifford propagation agree; classical sampling is not exact prediction of the realized random bit nor generic simulation guarantee. |
| 155 | `gottesman-knill:32–34` | `gf2:44–56` | Pauli X/Z bit labels combine by XOR under multiplication, separate sign updates, allowing GF(2) linear membership tests with polynomial resources. |
| 155 | `gottesman-knill:24–34` | `universal:24–32` | Add T to full Clifford set for approximate universality; stabilizer simulation theorem does not prove hardness of every T-containing instance. |
| 156 | `solovay-kitaev:24–34` | `clifford-t:22–28` | Clifford+T is dense modulo phase; include T† and H=H† for inverse-closed alphabet. Fixed-d asymptotic length guarantee differs from finite breadth-first numerical demo. |
| 156 | `solovay-kitaev:24–34` | `matrix-norms:36–62` | Raw operator norm distinguishes I versus −I; search uses explicitly phase-minimized Frobenius norm. Since ∣∣A∣∣op≤∣∣A∣∣F≤√d∣∣A∣∣op, fixed dimension preserves exponent, not identical errors. |
| 157 | `gate-teleportation:22–28` | `clifford-group:22–30` | CNOT and S correction are Clifford, while T∣+⟩ has non-Pauli-axis Bloch vector; stabilizer preparation alone cannot supply magic state. |
| 157 | `gate-teleportation:22–28` | `teleportation:40–60` | Prepared shared resource, projection and conditional correction implement desired map on data up to global branch phase; squared overlap convention, resource consumption and actual measurement probabilities explicit. |
| 157 | `gate-teleportation:22–28` | `universal:24–32` | Adding consumed non-Clifford T resource supplies approximate universality as before; no free fault-tolerant implementation is implied. |
| 158 | `zx-calculus:23–29` | `circuit-identities:24–34` | Rewrite keeps ordered external legs and exact linear-map scalar; CNOT spider normalization √2 is retained for probabilities. Not equal only on one input. |
| 158 | `zx-calculus:23–29` | `clifford-group:22–30` | H exchanges X/Z spiders; phase gates and CNOT admit algebraic rewrites respecting signed Pauli phases. Diagram moves preserve represented maps, not arbitrary connection changes. |
| 159 | `qtm:23–29` | `universal:24–32` | Uniform effectively specified finite circuit gates can be simulated locally by QTM and vice versa; not arbitrary exact noncomputable parameters or the toy ring being universal. |
| 159 | `qtm:23–29` | `big-o:36–47` | Polynomial overhead measured in uniform bounded-error model and reachable cells O(T), not outputting all configurations or equivalence of physical durations. |
| 160 | `mbqc:22–30` | `stabilizer-states:22–28` | CZ bonds on plus product inputs create a stabilizer graph resource; this resource does not restrict adaptive measurement computation to Clifford gates. |
| 160 | `mbqc:22–28` | `mid-circuit:22–28` | Classical record of each outcome selects later angles β or −β. Zero-probability branches are not needed; actual stated branches are equiprobable with fresh neighbor. |
| 160 | `mbqc:22–30` | `entanglement:38–52` | Entangled cluster joint state enables transfer to neighbor; measuring one site is not cloning or leaving it in the original pure state. |
| 160 | `mbqc:22–30` | `measurement:33–49` | Equatorial measurement is rotation RZ(−α), H then Z with Born/Lüders update. It differs from computational-basis measurement and requires frame corrections. |
| 160 | `mbqc:22–30` | `cnot:24–38` | CZ=target-H conjugation of CNOT with same wire order. A two-dimensional resource needs entangling patterns, not just local rotations. |
| 161 | `adiabatic:23–31` | `time-evolution:38–58` | Uses ħ=1 and time-ordered products for varying H, rather than fixed-H exponentiation. Small constant-H steps approximate continuous evolution, with no exactness or runtime guarantee. |
| 161 | `adiabatic:23–29` | `universal:24–32` | Both use computational universality modulo approximation; equivalence is for uniformly described efficient local Hamiltonian paths, not restricted annealers or arbitrary Hamiltonians. |
| 161 | `adiabatic:23–29` | `annealing:36–40` | Transverse-field schedules can have tiny gaps; both state no general optimization speedup and distinguish restricted stoquastic anneal from general adiabatic construction. |
| 161 | `adiabatic:23–31` | `simulation:22–34` | Constant-H evolution and local term synthesis are needed per interval; time dependence needs ordered product. Follow-up #397 tracks the prerequisite simulation lesson missing fixed-H qualifier, owned by algorithms seam audit #321. |
| 162 | `topological-model:22–28` | `universal:24–32` | Finite Ising braid generators give encoded Clifford group modulo phase, not dense universality. Fibonacci density concerns appropriate encoded space only. |
| 162 | `topological-model:22–28` | `groups:38–63` | Group operations compose rightmost-first; braid generators satisfy the braid relation but do not commute. Clifford group modulo phase is a quotient, not the 16-matrix Pauli group. |
| 163 | `cv-model:22–30` | `universal:24–32` | Finite-qubit universal approximation is not uniform approximation on an entire infinite-dimensional mode; CV explicitly chooses transformation class, encoding and convergence. |
| 163 | `cv-model:22–30` | `qudits:44–62` | Finite d-level qudit has d^n dimension and can encode in finite qubits. Ideal CV is infinite-dimensional; not simply a finite d qudit with more levels. |
| 163 | `cv-model:22–28` | `uncertainty:38–58` | Dimensionless ħ=1 gives [x,p]=i and ΔxΔp≥1/2; single-mode pure Gaussian det V=1/4 gives exact same bound, not violation by squeezing. |
| 163 | `cv-model:22–30` | `photonic:34–50` | Photonic qubit uses two optical modes restricted to one-photon code; CV mode uses continuous quadratures, broader Hilbert space, and different resource assumptions. |

## Independent cross-seam checks

These arguments check shared mathematical conventions; they are not a substitute for a lesson-level proof or source-body audit.

1. Matrix order, phases and sign. In the ordered two-wire basis CX=diag(I,X) and H=(X+Z)/√2. Multiplication gives HXH=Z, HYH=−Y, H²=I, (I⊗H)CX(I⊗H)=CZ and (H⊗H)CX(H⊗H)=CX with the control reversed. SXS†=Y while TXT†=(X+Y)/√2. Hence the signed Pauli update rules, CX orientation and phase gates in the downstream circuit, Clifford, and native lessons agree. For arbitrary bits a,b, a+b−(a XOR b)=2ab; the two local half-phases minus the parity half-phase implement exactly exp(iφab). Replacing X by −X under control changes the branch sign. In fact (H⊗I)C(X)|++⟩=|0+⟩ while (H⊗I)C(−X)|++⟩=|1+⟩. This rules out a faulty transfer of standalone global phase through quantum control.
2. Exact versus half-angle normalization. RY(π/2)RZ(π)=−iH. SX=HSH, ECR=(X⊗I−Y⊗X)/√2 in leftmost-q0 order: (RZ(π/2)⊗SX) ECR (X⊗I)=CX exactly, and RZ(π/2) SX RZ(π/2)=exp(−iπ/4)H. This checks the native and circuit conventions without trusting a simulator's implementation. For ZZ, CX(I⊗RZ(π/2))CX=(I₄−i ZZ)/√2=exp(−iπ ZZ/4). The commuting product exp(−iπ XX/4)exp(−iπ YY/4)exp(−iπ ZZ/4)=exp(−iπ/4)SWAP agrees with KAK, and does not assert all two-qubit gates require three CNOTs.
3. Bell/stabilizer and estimation. XX ZZ=(XZ)⊗(XZ)=−YY, and (I+XX)(I+ZZ)/4 is the rank-one Φ+ projector. More generally for r independent commuting Hermitian signed generators excluding −I, expanding product projectors gives 2^r terms with identity the only term of nonzero trace. Trace/rank is 2^(n−r); when r=n, the given Pauli expectation formula follows by multiplying this rank-one projector by Q and tracing. For controlled SWAP with identical-dimensional normalized pure inputs, ⟨ψφ∣φψ⟩=abs(⟨ψ∣φ⟩)². H readout yields probabilities (1±F)/2 and Bernoulli sign variance 1−F². The sample mean variance divides by N only for independent fresh pairs; no single sample is a fidelity value.
4. Coherent versus recorded branches. A record |m⟩ correlated with P_m|ψ⟩ yields branch weight norm²=P(m). Orthogonality of different records makes interference vanish upon tracing them out, while conditional normalization keeps phases within a branch. The parity helper records the XOR only; no record of individual bits means the even/odd subspace coherence survives. For the uncomputation example, unreversed scratch retains orthogonal labels for the three inputs with ab=0 versus the one input with ab=1. After CZ the 00 amplitude contributions are 3/4 and 1/4 in those orthogonal records, giving 9/16+1/16=5/8, not 1. Reversing scratch joins these contributions coherently, recovering probability one.
5. Time-order counterexample (shared with the Algorithms seam audit). `simulation.mdx:3,22` does not explicitly qualify exp(−itH) by time independence (engineer :32 does). `time-evolution.mdx:58` and `adiabatic.mdx:29–31` correctly distinguish ordered steps from a constant exponential. For two successive duration π/2 intervals of H=X and H=Z with ħ=1, exact evolution is (−iZ)(−iX)=−ZX=−iY. Using exp(−iπ(X+Z)/2) instead has no Y component. The time-order distinction is essential before the prerequisite is applied to changing adiabatic Hamiltonians. Dependent-region owner #321 has a single repair handoff [#397](https://github.com/alinademi/quantum-algos/issues/397). Do not duplicate it or change lessons here.

## Verification

- Inventory extracted from `docs/curriculum.md` with Python, restricting to the region and existing MDX files. Verified all ledger edge pairs against the actual ordered Needs lists; exact counts 52 dependent stops and 136 edges, 44 cross-region, no extra or missing edges. Independently verified every referenced file exists, all cited ranges are within file bounds, and recursively checked prerequisite reachability for cycles back to each dependent. These mechanical checks establish coverage, not scientific truth.
- Independent exact matrix algebra evaluated with Python/SymPy 1.14.0 using directly defined X, Y, Z, H, S, T, CX and Kronecker products, rather than importing production simulators. Simplified differences entries symbolically; matrix identities in items 1–3 (including reversed control, native ECR CX, half-angle ZZ, KAK SWAP, Bell projector and controlled −X) and noncommuting counterexample in item 5 were checked. All 18 matrix equality assertions, 4 parity truth-table entries and the inequality counterexample passed. This is finite identity evidence, not a proof of SK, general KAK, adiabatic complexity, or all code execution.
- Historical per-stop theorem proofs and scope limitations are not re-certified. No implementation changes and no fresh full application build, type-check, reference-network, browser, or native accessibility checks are required by this scoped process-only audit. Focused command `node --test src/lib/sims/{pauli,rotations,two-qubit-gates,native-gates,hadamard,controlled-gates,zx-calculus,phase-kickback,gate-teleportation,mbqc,pauli-rotations,stabilizer-states,gottesman-knill,swap-test}.test.ts` on Node v24.22.3 passed 123/123 tests, 0 failed. Independent observer review is required before closure. No lesson PASS or universal release claim is made.

Exact matrix check reproducer (run with Python and SymPy 1.14.0):

```python
import sympy as s
from sympy import I, Matrix, eye, sqrt, kronecker_product as K, diag, pi
X=Matrix([[0,1],[1,0]]); Y=Matrix([[0,-I],[I,0]]); Z=diag(1,-1)
Id=eye(2); H=(X+Z)/sqrt(2); S=diag(1,I); T=diag(1,(1+I)/sqrt(2))
cx=diag(Id,X); qubit0=lambda a: K(a,Id); qubit1=lambda a: K(Id,a)
cz=diag(1,1,1,-1)
rz=lambda t: diag(s.exp(-I*t/2),s.exp(I*t/2))
rx=lambda t: s.cos(t/2)*Id-I*s.sin(t/2)*X
ry=lambda t: s.cos(t/2)*Id-I*s.sin(t/2)*Y
eq=lambda a,b: all(s.simplify(s.expand_complex(q))==0 for q in a-b)
def check(a,b): assert eq(a,b),(a,b)
check(H*X*H,Z)
check(H*Y*H,-Y)
check(S*X*S.H,Y)
check(T*X*T.H,(X+Y)/sqrt(2))
check(K(H,H)*cx*K(H,H),Matrix([[1,0,0,0],[0,0,0,1],[0,0,1,0],[0,1,0,0]]))
check(qubit1(H)*cx*qubit1(H),cz)
check(ry(pi/2)*rz(pi),-I*H)
SX=H*S*H
ecr=(K(X,Id)-K(Y,X))/sqrt(2)
check(K(rz(pi/2),SX)*ecr*K(X,Id),cx)
check(rz(pi/2)*SX*rz(pi/2),s.exp(-I*pi/4)*H)
check(rx(pi/2)*rz(pi/2)*rx(pi/2),rz(pi/2)*rx(pi/2)*rz(pi/2))
check(qubit0(S)*cx,cx*qubit0(S))
check(cx*qubit1(rz(pi/2))*cx,(eye(4)-I*K(Z,Z))/sqrt(2))
check(qubit0(S)*qubit1(S)*cx*qubit1(S.H)*cx,cz)
# Controlled phase with arbitrary angle, algebraic parity: a+b-(a XOR b)=2ab
for a in (0,1):
 for b in (0,1): assert a+b-(a^b)==2*a*b
# Clifford signed Y: Bell pair stabilizers XX, ZZ multiply to -YY.
check(K(X,X)*K(Z,Z),-K(Y,Y))
bell=K(H,Id)*Matrix([1,0,0,0]);bell=cx*bell
check((eye(4)+K(X,X))*(eye(4)+K(Z,Z))/4,bell*bell.H)
# The controlled gauge cannot simply discard -X: target + eigenvalue
plus=Matrix([1,1])/sqrt(2); zero=Matrix([1,0]); one=Matrix([0,1])
check(qubit0(H)*cx*K(plus,plus),K(zero,plus))
check(qubit0(H)*diag(Id,-X)*K(plus,plus),K(one,plus))
# KAK SWAP point: multiplying exp(-i*pi/4 PP) for XX,YY,ZZ
A=eye(4)
for p in (X,Y,Z):A=(eye(4)-I*K(p,p))*A/sqrt(2)
swap=Matrix([[1,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,1]])
check(A,s.exp(-I*pi/4)*swap)
# A constant integrated Hamiltonian shortcut is false for sequential noncommuting X,Z.
seq=rz(pi)*rx(pi)
single=(s.cos(pi/sqrt(2))*Id-I*s.sin(pi/sqrt(2))*(X+Z)/sqrt(2))
assert not eq(seq,single)
print('18 exact matrix identities, parity truth table, noncommuting counterexample passed')
```

## Disposition

The 136 required edges are inventoried and reviewed for endpoint transfer. The time-order prerequisite caveat is linked in the owning region (Algorithms #321, repair #397); no separate Gates and circuits implementation repair is established by these checks. The remaining prior audit gaps (such as external SDK execution, full ordinary-network replay and manual accessibility certification) remain distinct from this seam task. Final closure requires independent observer review of the actual report and verified diff on main.

**Independent observer (2026-12-04):** approved the revised scoped report. Verified exact 136-edge coverage and cited line ranges, checked native ECR/CX, phase and parity signs, uncomputation, MBQC and stabilizer assumptions, independently reran 18 exact matrix identities, parity truth table and noncommuting counterexample. Corrected two report wording/format findings before approval. No separate blocking inconsistency; #397 is linked to the owning audit.
