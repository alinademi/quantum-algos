# Error correction and fault tolerance seam audit (#326)

Date: 2026-12-04. Pinned main revision: `51bb730fb68588d5b4d268667ccbdcfc6d05e6f9`. Builder: GPT QEC seam auditor (direct-main candidate).

Scope: the 31 **built** stops in [curriculum QEC region](../curriculum.md), lines 482–524 (12 planned stops excluded). The dependent owns the seam, including external required prerequisites. There are 58 distinct Needs edges, 18 external edges (15 distinct external prerequisites). Classical-codes has no required prerequisite; account for it explicitly below. Optional Deeper and unbuilt dependent lessons are not counted.

Acceptance and third-party pre-work challenge: account for each exact Needs edge and compare the actual dependent and prerequisite claims with line evidence, not topic similarity; distinguish classical and quantum/restricted distance, stochastic versus coherent errors, code-level versus circuit-level fault guarantees, fault locations versus output weight, thresholds and overhead denominators; record exact defects and hand them off to separately scoped repairs after duplicate checks. No lesson or simulator changes. Subject to independent observer review, not builder self-approval.

Read the pinned lessons, relevant depths and source claims of external prerequisite lessons. Examined the [older adversarial audit](../adversarial-science-audit-2026-11-30.md), in particular its findings F01 and F03 at the original pin `2805240430e4c8de03cb23ea111be4ece45ea062` (see lines 15–25) and the QEC register, lines 477–507. Those findings remain reproducible; they have surgical issue handoffs now, not a new claim that previously fixed evidence was wrong. Product notes record earlier fixes of the extended-rectangle definition and color-code transversal gate ordering; checked the current corresponding definitions (fault-tolerance:44, color-codes:34,50). Historical F02/F04/F09 are separate claim-level findings, not declared repaired by this seam audit; individual lesson audits retain their scope and unresolved status. Prior per-lesson HOLDs are not converted to PASS.

Notation: every ledger citation `id:n–m` denotes `src/content/stops/id.mdx:n–m` at the pinned revision; parentheses give the dependent's curriculum row; † marks external prerequisites. Reasoning applies to the stated seam only, not full scientific proof, reference/access verification or software release certification.

## Canonical conventions and high-risk comparisons

| Convention | Test against the actual lessons |
|---|---|
| Hilbert subspace vs copies | `error-correction:28,38–51`, `no-cloning:40–44`, `shor-code:43–50`, `physical-vs-logical:26–28`: normalized unknown qubit encodes by a linear isometry, with dimension 2, not a product of independently accessible copies. + input gives (000+111)/sqrt(2), not three pluses. Data n vs extra syndrome ancillas distinguished. |
| Wire and bit order | `cnot:32–36`, `repetition-code:26–43`, `stabilizers:28,38`, `steane-code:50–60`, `classical-codes:30–46`: q0 left; tensor factor order fixed; Pauli support on corresponding wire; Steane uses one-based labels 1–7 and H rows low-bit first, classical Hamming check matrix high-bit first. Both use named check powers 1,2,4, so syndrome numeric index agrees after explicit row reversal. Sequential maps act right first. XOR is binary addition. |
| Check algebra and phase | `pauli:32–34`, `stabilizers:38–62`, `code-distance:36–46`, `physical-vs-logical:40`: XY=iZ, XZ=−iY; sign of a check matters (XX·ZZ=−YY). Ambient Pauli group includes scalar phases; S does not contain −I. Logical equivalence ignores scalar phase; this is missed in physical-vs-logical (D3). Even anticommutation parity gives commuting check products; +1→0, −1→1. |
| Coherent and stochastic | `syndrome:44–51`, `error-discretization:38–64`, `noise-channels:41–48`, `twirling:36–48`: a Kraus expansion in Paulis is an amplitude expansion, not a random Pauli mixture; projection resolves distinct syndrome sectors but same-sector terms stay coherent. Twirling averages ideal conjugations, removes off-diagonal process terms, not necessarily corruption on a single run, Markovianity, or all bias. |
| Distance and degeneracy | `code-distance:36–46`, `stabilizers:60–62`, `shor-code:62–68`, `five-qubit-code:48–66`, `subsystem-codes:40–46`: distance is minimum harmful undetectable weight (not harmless S even with high weight), or dressed logical modulo gauge. Ideal arbitrary errors up to floor((d−1)/2), detection up to d−1; repetition has unrestricted d=1, restricted X (or Z) distance 3. Degenerate correctable errors can share syndrome; quantum Hamming count of orthogonal sectors needs nondegeneracy. |
| Code vs faults | `fault-tolerance:28,44–54`, `transversal-gates:28,44`, `ft-algorithm-demos:48`: one faulty circuit location can spread to many data wires. A transversal fault on one matched part produces at most one affected wire per block, not a guarantee that a clean output block remains clean (D5). Distance-2 data-error detection is not automatically single-location fault detection (D4). Fault-tolerant gadget correctness also preserves logical action when errors plus faults satisfy the bound. |
| Threshold and resources | `threshold:40–52`, `concatenated-codes:32–58`, `physical-vs-logical:40–54`, `qldpc:48–52`: define threshold for fixed code family, extraction, noise, decoder; independent Bernoulli errors in toy code-capacity model vs local stochastic bounded-correlated circuit noise theorem (D6). Fowler p=.0057 per circuit step, not arbitrary gate threshold; Willow .00143 per memory cycle, Λ=2.14 per distance+2. Qubit and gate/time overhead depend on target error and physical operation count, not just code d. Equal distance n and equal logical-error performance comparisons distinct. |
| Fidelity and gates | `error-correction:49`, `error-discretization:54`, `transversal-gates:32,50–57`, `twirling:42–46`, `magic-states:44`: pure recovery fidelity is squared overlap. Leakage=1−probability remaining in code; not a sampled gate failure or average infidelity. Process fidelity vs average gate infidelity r=d/(d+1)(1−chi_II) vs diamond half-distance; do not substitute. H,T,CNOT approximate universality (up to global phase); Eastin-Knill constraints fixed code/detected single-subsystem errors and exact code preservation, not injection or switching. |
| Noise, angles and time | `noise-channels:44–46`, `error-mitigation:42–52`, `pec:40–50`, `error-suppression:28–36,42–62`, `t1-t2:38–61`, `qubit-control:38–53`: depolarizing replacement p gives shrink 1−p, total nonidentity Pauli weight 3p/4; Lindblad λ_k gives signed inverse factor exp(2λ_k), not probability. T1 energy decay, T2 coherence; Hz phase 2πΔt vs angular rate δ in rad/time. ħ=1 for toggling Hamiltonian, half-angle rotations exp(−iθP/2); echo cancels static detuning, not energy loss. |
| Estimates, confidence and logs | `error-mitigation:44–56`, `zne:40–52`, `pec:42–52`, `mitigation-limits:42–62`, `ft-algorithm-demos:48–52`: separate sample estimate from corrected state, deterministic fit bias from finite-shot spread. Richardson node and shot costs depend on selected scales (D2). Quasiprobability γ product gives sufficient Hoeffding budget with ln(2/δ); range lower bound is not necessary copy count (D1). Postselection costs inverse acceptance; detection misses higher-weight errors. Distillation uses log base stated (log_3 15); entropy/log bits convention unchanged; asymptotic logs ignore fixed base only in order expressions. |
| Reported outcomes | `surface-code:72`, `logical-qubits:49–56`, `color-codes:54`, `ft-algorithm-demos:38–48`, `qaoa:30`: memory, gate, prepared-state and accepted-run fidelities are different quantities, not universal probability of success. Hardware measurement differs from simulated extrapolation, physical gates from logical gates, fixed demonstrator from scaling and matched classical speed/accuracy. Correcting some faults does not exclude postselection on detected uncorrectable faults (D4). |

### Root (no Needs)

`classical-codes:26–48` defines Hamming distance, membership-based detection and ideal unique nearest-word decoding. Disjoint radius-t Hamming balls follow from triangle inequality 2t<d. Repetition 000↔111 distance 3 and Hamming (7,4) nonzero distinct parity-check columns support single-flip correction, not all pairs. Quantum lesson uses this pattern for syndromes while preserving coherence, not classical copies or a guarantee for arbitrary physical faults.

## Confirmed findings and scoped repair handoffs

All are against the pinned text. Duplicate search for each stop/defect found broader per-stop research issues, not an existing separate surgical repair. The older F01 and F03 are explicitly retained and linked, not silently claimed to be new or resolved.

**D1 (P1), [#401](https://github.com/alinademi/quantum-algos/issues/401)**: `error-mitigation:54` says Takagi et al. prove necessary exponentially many samples for every protocol in their class; `mitigation-limits:52–58` correctly says their theorem gives a lower bound on estimator range, with Hoeffding only a sufficient budget, yet its own answer at line 3 repeats the broad attribution. Counterexample to the inference: for R>1 let X be R with probability R^−4 and 0 otherwise. Range R, mean R^−3 and variance R^−2−R^−6; arbitrarily large range does not imply large sample necessity at fixed absolute error. This is old F03, still present, not a refutation of the independently scoped Quek et al. worst-case copy lower bound. Repair both attributions and keep worst-case, class and model hypotheses.

**D2 (P1), [#402](https://github.com/alinademi/quantum-algos/issues/402)**: `zne:46` says “More scales, or scales spread further apart, cut the bias and raise this factor.” For two Richardson nodes 1 and b>1, weights (b/(b−1),−1/(b−1)); factor (b²+1)/(b−1)² decreases from 5 at b=2 to 5/2 at b=3. In exact population curve E(c)=0.7^c, estimates are 91/100 and 1757/2000, so absolute bias increases from 0.09 to 0.1215. Moreover `error-mitigation:44` already gives factor 334/64 for 1,3,5, less than the 19 at 1,2,3 in zne. This is old F01. Correct general wording (including answer at zne:3) and retain correct fixed-node examples; test both node sets.

**D3 (P2), [#403](https://github.com/alinademi/quantum-algos/issues/403)**: `physical-vs-logical:40` says minimum weight Pauli commuting with all checks and not in S, without the scalar-phase condition. `stabilizers:38,60` includes ±1, ±i phases in the ambient group and excludes −I from S while describing proportional-to-S errors as trivial. Counterexample −I commutes with all checks, weight 0, absent from S, acts globally by −1. Literal formula would give zero distance for the [[9,1,3]] example; `code-distance:36–42` already states the correct phase-free convention. State nontrivial modulo scalar phase.

**D4 (P2), [#404](https://github.com/alinademi/quantum-algos/issues/404)**: `ft-algorithm-demos:48` says a distance-2 code detects any single fault and an error-correcting code does not discard runs for a detected fault. `logical-qubits:45,53` gives guarantee on data errors, and reports rejection of detected uncorrectable faults in a correction-cycle benchmark. For the [[4,2,2]] code with XXXX and ZZZZ, XXII commutes with both and is not proportional to a stabilizer; a single faulty two-wire location can produce it, so distance alone cannot give circuit-level detection. `fault-tolerance:44–46` explains propagation. Qualify the code-level guarantee and distinguish corrected cases from selected protocol rejection. Preserve toy all-faults-detected assumption and independent fault model; no claim of real device survival probability.

**D5 (P2), [#405](https://github.com/alinademi/quantum-algos/issues/405)**: `transversal-gates:28` says the number of faults in a block does not grow. For transversal CNOT across blocks A,B, a single X on A_j and clean B becomes X on both A_j and B_j; B's data-error count goes 0→1, even though no error spreads to a second wire in either block. `fault-tolerance:44–46` bounds output using total input errors and locations, and its CNOT propagation explicitly gives this identity. Clarify per-fault per-block support, distinguish faults and resulting errors.

**D6 (P2), [#406](https://github.com/alinademi/quantum-algos/issues/406)**: `concatenated-codes:36` says faults must be independent for the first threshold proofs, but `threshold:50` has bounded local stochastic noise and `concatenated-codes:52` explicitly admits bounded correlation. Example at two locations: both fault together with probability p², otherwise neither, for 0<p<1. Every joint subset probability obeys p^|set|, yet the locations are not independent (joint p² vs product p⁴). Independence suffices in the code-capacity toy, not required in this bounded stochastic setting. Clarify the theorem assumptions and preserve the toy iid recurrence.

## Required-edge ledger (58 rows)

| Dependent (curriculum line): lesson lines | Required prerequisite: lesson lines | Actual use, compatibility reason or exception |
|---|---|---|
| `error-mitigation:26-34,40-56` (482) | `nisq:34-44` † | NISQ's finite width/depth and unprotected error accumulation motivate estimating observables. Depolarizing expectation shrink (1−λ)^L is not the probability of zero fault events (1−p)^m; no assertion of circuit fidelity or corrected quantum output. |
| `error-mitigation:28,42,54` (482) | `decoherence:48-60` † | Loss of local coherence is real even when joint coherence remains; a classical estimator can reconstruct one mean under a noise model, not undo an inaccessible record or restore the arbitrary state. |
| `error-mitigation:28,42-52` (482) | `noise-channels:41-48` † | Same one-qubit replacement depolarizing convention Dλ=(1−λ)ρ+λI/2 and Pauli eigenvalue f=1−λ. Inverting the eigenvalues gives signed weights (1+3/f)/4 and (1−1/f)/4 for X,Y,Z; absolute sum (3−f)/(2f). It is not a physically deterministic inverse channel. |
| `error-correction:28-30,38-49` (484) | `cnot:32-38` † | CNOT from q0 into zero targets q1,q2 maps 000→000,100→111, so the ordered encoding preserves amplitudes; reversed orientation would not. Parity helpers accumulate XOR of data without measuring each data wire. |
| `error-correction:26-32,38,51` (484) | `no-cloning:40-44` † | Two CNOTs give α000+β111, not (α0+β1)^⊗3 with cross terms. Encoding one two-dimensional logical subspace does not create separate unknown copies. |
| `error-correction:16-20,26-32,40-51` (484) | `classical-codes:28-36,42-48` | Two adjacent parity bits for a three-bit repetition block identify a single flipped position. Quantum extraction keeps both coherent code branches in the same syndrome, unlike directly reading classical bits; Z fault crosses the analogy's limits. |
| `physical-vs-logical:26-34,40-54` (485) | `error-correction:28-32,38-51` | One unknown qubit occupies a two-dimensional subspace of several data qubits; ancilla overhead is separate. The ideal one-fault guarantee is not a hardware failure rate. Scalar-phase distance definition defect D3 (further cross-check with code-distance and stabilizers). |
| `repetition-code:26-30,36-45` (486) | `error-correction:38-51` | Copy the same isometry and check-bit order (q0q1,q1q2), syndromes I,X0,X1,X2=00,10,11,01. A single Z has syndrome 00 and acts nontrivially; correcting the X family is not all single-wire noise. |
| `repetition-code:28-30,43-45` (486) | `hadamard:40-54` † | H is self-inverse and HZH=X, HXH=Z; conjugation by H⊗3 swaps the repetition code's protection and checks while preserving the syndrome table; Y produces an uncorrected phase. |
| `syndrome:26-36,42-51` (487) | `repetition-code:36-45` | Same checks Z0Z1,Z1Z2, +1→0, −1→1. X on q1 anticommutes with both, syndrome 11 independently of α,β; two X faults can be equivalent in syndrome to one on remaining wire. |
| `syndrome:44-51` (487) | `measurement:33-49` † | Apply Born/Lüders rule to two ancilla bits. Coherent extraction Σ_s P_s ψ⊗s resolves orthogonal sectors, conditional projected data normalized only for p_s>0. Measuring ancilla is not directly measuring logical data. |
| `code-distance:26-30,36-46` (488) | `repetition-code:41-45` | ZII commutes with ZZI and IZZ but changes β, hence full distance 1. Only in the X/I subgroup does XXX give restricted distance 3; pairwise error products remain in that subgroup. |
| `error-discretization:26-32,46-64` (489) | `syndrome:42-51` | Projectors Q_s are exactly the earlier P_s with chosen check bits. A coherent X rotation yields distinct I and X branches; terms I and Z with the same syndrome cannot be treated as separate classical outcomes. |
| `error-discretization:26,38-44,56-64` (489) | `noise-channels:41-46` † | Each Kraus operator of any single-qubit CPTP noise has a Pauli linear expansion, including amplitude damping; that does not make the channel a stochastic Pauli mixture. Knill-Laflamme extends correction to the error span. |
| `shor-code:26-37,43-66` (490) | `repetition-code:36-45` | Three g± blocks form a coherent logical 0/1, not three copies of the unknown ket; inner ZZ detects X and outer products of XXX detect block phase flips. Both restricted repetition protections are combined. |
| `shor-code:35-37,62-68` (490) | `error-discretization:52-64` | Distinct syndromes are orthogonal; Z0,Z1 in same block differ by Z0Z1 stabilizer and act identically on code. This is exactly the degenerate Knill-Laflamme case, so one decoder handles full weight-one Kraus span. |
| `steane-code:26-44,60-64` (491) | `shor-code:62-68` | Shor's full one-wire correction extends to a second code via separate X/Z syndromes; Steane's nondegenerate 22 single-error cases differ from Shor's 22 distinct syndromes for 28 labels. Shared guarantee is ideal correction, not identical degeneracy. |
| `steane-code:28-44,50-62` (491) | `classical-codes:30-46` | Same Hamming columns 1..7, but Steane lists rows low bit first while classical-codes labels 4,2,1 high-first; both explicitly label checks 1,2,4 so syndrome sum identifies the same physical position. H row dot-products even give dual containment; 1⊕2=3, producing wrong logical for two same-kind errors. |
| `stabilizers:26-32,38-62` (492) | `clifford-group:28-30` † | Signed Hermitian Pauli products preserved by Clifford conjugation, e.g. XZ=−iY, XX·ZZ=−YY. Including scalar phases in ambient Pauli group and excluding −I from S avoids contradictory checks. |
| `stabilizers:28-32,46-62` (492) | `syndrome:42-51` | Repeated pair-check product ZIZ=ZZI·IZZ adds no independent information. Two commuting generators yield dimension 2; measuring check eigenspaces gives logical-amplitude-independent Pauli syndromes, not a complete error description. |
| `stabilizers:60-62` (492) | `shor-code:50-66` | Eight independent commuting checks on nine wires give 2^(9−8)=2. Distinct errors sharing a syndrome may be stabilizer-equivalent, as Shor's Z0 and Z1; zero syndrome can also be logical. |
| `five-qubit-code:28-40,48-64` (493) | `stabilizers:38-62` | Four independent checks halve 32 dimensions to 2; syndromes are XOR of local anticommutation bits. All 15 single-wire syndromes different and nonzero, so no nontrivial weight≤2 logical; contrast perfect nondegenerate Hamming counting with degenerate codes. |
| `css-codes:28-40,46-60` (494) | `stabilizers:38-62` | X and Z check overlap parity is precisely the Pauli commutation rule; independent rows imply dimension 2^(n−r1−r2). Logical classes exclude stabilizers up to phase. Mixed Pauli support cannot weigh less than each component. |
| `css-codes:34-40,46-58` (494) | `steane-code:50-64` | Steane's binary H has HH^T=0 with rank 3 and C⊥⊆C, so k=4+4−7=1. C has minimum weight 3 and dual weight 4, hence quantum d=3, with separate X/Z decoders. |
| `subsystem-codes:26-34,40-48` (495) | `stabilizers:38-60` | Choose signed center of gauge group modulo scalar phases for +1 stabilizers. Rank 4 center on m=3 leaves a 5-qubit code subspace, but four gauge qubits leave k=1 protected subsystem. Gauge action may change gauge state without acting on logical data, a deliberate refinement of stabilizer distance. |
| `surface-code:36-40,46-68` (496) | `syndrome:42-51` | Ancilla CNOT parity generalized from adjacent pairs to local weight-2 or weight-4 supports. Syndrome bits still encode ±1 signs; sharing anticommuting supports cancels bits under XOR, not necessarily the error. |
| `surface-code:38,59-72` (496) | `code-distance:36-46` | Code label counts data n=9, not helper ancillas. Weight-one is detectable and ideal correction guaranteed; all zero-syndrome weight-two pure X/Z pairs are boundary checks; length-three row/column gives harmful logical. Real repeated noisy extraction changes circuit-level protection. |
| `threshold:32-34,40,52` (501) | `surface-code:40,70-72` | 0.57% is per circuit step for Fowler's noise+matching model, not universal gate threshold; Willow distance-seven memory with 101 qubits gives .143% per cycle and Λ=2.14 with offline neural decoding. Same decoder/count/rate units. |
| `threshold:28-32,40-48` (501) | `code-distance:26-30,36-46` | Minimum harmful logical weight is a code property, while threshold is asymptotic suppression for an identified noise model/decoder. Odd repetition d is restricted flip distance, not quantum distance 3; t=(d−1)/2 guarantees correctability, not circuit threshold. |
| `threshold:30-34,48-50` (501) | `error-correction:32,40-51` | Ideal repetition decoder has independent-X failure exactly P(two or three) for 3 wires. General fault tolerance needs phase protection and noisy syndrome circuits beyond the ideal recovery guarantee. |
| `threshold:34,50` (501) | `bqp:36-51,61` † | BQP assumes uniform poly-size ideal circuits with bounded error. Fault-tolerant implementation at sufficiently low local noise uses polylog overhead per ideal location for target error ε; choose implementation error below ideal bounded-error margin. Not evidence of class separation or device advantage. |
| `concatenated-codes:26-36,42-56` (502) | `steane-code:56-64` | Hamming syndrome decoding of each inner block yields a residual C word, odd weight logical X. Exact binomial pattern counts yield independent code-capacity recursion, code distance 3^k ≠ recursive decoder's 2^k failing flips. |
| `concatenated-codes:32-36,44-58` (502) | `threshold:40-50` | Bad-pair bound p_{k+1}≤A p_k² solves to (A p0)^(2^k)/A, per-location overhead polylog; toy fixed-point .0646 not AGP circuit-level threshold. D6: student wrongly requires independence for theorem rather than allowing bounded correlations. |
| `fault-tolerance:28-38,44-52` (503) | `stabilizers:38-62` | A propagated error may differ by a stabilizer from fewer faults; hook Z567 is equivalent to Z4 via Z4567 while Z167 is nontrivial logical. Distinguish one failed physical location from output effective weight. |
| `fault-tolerance:28-36,44-54` (503) | `syndrome:42-51` | Ideal ancilla parity checks preserve logical amplitudes, but Z on ancilla target can propagate backwards through CNOT onto two data controls. Same syndrome as single Z on q1 misleads ordinary recovery; flag restricts candidate class. The lab does not certify a complete noisy gadget. |
| `transversal-gates:28-38,44-48,67-69` (504) | `fault-tolerance:28,44-54` | Transversal partitions keep support in each matched part, not all errors trapped in their original block. Output bound uses all input errors/fault locations; D5 student count wording fails for clean target receiving error. Eastin-Knill leaves measurement/feed-forward and code switching open. |
| `transversal-gates:30-38,50-69` (504) | `css-codes:46-60` | CSS Z and X check supports map to products between matching blocks under CNOT; Steane self-dual supports give H, transversal S gives S†; phase overlap for T is −3/4 in logical 0 hence leakage 7/16. Not every stabilizer code is CSS. |
| `lattice-surgery:28-42,48-56` (505) | `surface-code:46-72` | Same q0 row-first rotated patch, X boundaries top/bottom, Z boundaries left/right, logical Z row and X column; each 3×3 has 8 independent checks. Seam merge measures joint logical parity, leaves one logical qubit, split plus frame update fills the gate recipe without direct logical read. |
| `magic-states:26-28,42-46` (506) | `transversal-gates:30-36,44-48,69` | Eastin-Knill restricts code-preserving transversal unitaries, not consuming ancilla and classical feedback. T injection outcomes T and T† with S·T†=T, with nonzero branches normalized; does not assert universal transversal gates. |
| `magic-states:26-28,42-58` (506) | `universal:30-32` † | T=diag(1,e^{iπ/4}) alongside H and CNOT supplies the missing non-Clifford gate of approximate universality. Distillation supplies a physical resource per use and is conditional on accepted checks; universal gate set does not imply efficient synthesis. |
| `color-codes:30-40,46-54` (507) | `surface-code:46-72` | Both use commuting local X/Z support checks; rotated surface data count d² vs triangular color (3d²+1)/4 (d=5:25 vs19). Compare data counts, not total hardware or equal logical rate. Surface Λ=2.14 and color Λ=1.56 are decoder-specific memory observations. |
| `color-codes:34-36,50-52` (507) | `transversal-gates:30-38,44-69` | Steane d=3 same gate overlaps and physical S→logical S†; hexagonal weight-6 check needs sign cancellation via S/S† sublattice. Fixed-code Eastin-Knill and local constant-depth Bravyi-König restrictions are not contradicted by gauge fixing or non-unitary injection. |
| `qldpc:26-34,40-52` (508) | `css-codes:46-60` | H_X=[A\|B], H_Z=[B^T\|A^T] commute because AB=BA and binary AB+BA=0. k=n−rank H_X−rank H_Z, not n minus total rows when checks dependent. CSS distance minimizes nontrivial classes, cited BB distances not recomputed. Surface code is itself LDPC but low rate. |
| `qldpc:28-34,50-52` (508) | `connectivity:30-38` † | Bounded check degree does not guarantee 2D local connectivity; BB Tanner graph degree 6 and thickness 2 challenge nearest-neighbor hardware. Counts 288 vs 3444 compare equal distance, not routing cost, error, runtime or gates. |
| `logical-qubits:28,33,45-56` (514) | `surface-code:40,59,70-72` | Ideal distance-seven rotated patch would count 49 data+48 checks in the simple layout; the reported experiment uses 101 physical qubits (not derived from that ideal formula); code's n excludes ancillas. Reported Willow .143% per cycle and 2.14 suppression agree, not universal logical gate infidelity. |
| `logical-qubits:33-39,45-56` (514) | `threshold:34,40-52` | Finite memory below-threshold scaling in specified code/decoder, not arbitrary reliable circuit or asymptotic threshold proof. Different benchmarks postselect, correct, or detect only; q per opportunity in independent model is not interchangeable with measured memory rate. |
| `error-suppression:28-36,42-62` (517) | `t1-t2:38-61` † | A static Z phase is reversed by X echo; Gaussian detuning contrast e^(−σ²T²/2) becomes one when static phase integrated with sign zero. Frequency offset in Hz gains 2π for angular phase; echo cannot undo T1 or white dephasing. |
| `error-suppression:28-36,42-62` (517) | `qubit-control:38-53,63-65` † | Ideal π about X uses resonant angular pulse area π; toggling sign XZX=−Z. Real pulse shapes and derivative quadrature address leakage excluded from ideal two-level model. Suppression is not syndrome recovery, and resonances can worsen noise. |
| `zne:26-34,40-52` (518) | `error-mitigation:26-44,52` | Same Richardson weights evaluated at zero using actual nodes: 1,2,3 vs folded 1,3,5. Population exponential curve is not a polynomial; bias/spread tradeoff depends on nodes. D2: wider nodes can increase bias and decrease variance factor, contrary to zne:46. |
| `pec:26-32,38-52` (519) | `error-mitigation:32,46-52` | Quasiprob weights signed and normalized, sample absolute weights and sign-scale outcome. PEC product cost γ^L and sufficient worst-case shot overhead γ^(2L), not identical numerical γ for different noise parameterizations. |
| `pec:28,40-50` (519) | `noise-channels:41-46` † | Pauli-Lindblad rates nonnegative λ_k give mixing probability (1−exp(−2λ_k))/2 for each generator, hence phase-flip eigenvalue exp(−2λ_k). Rates are not depolarizing replacement probability p; invertible contraction needed, arbitrary non-Pauli channel not covered by Pauli-only inverse. |
| `twirling:26-30,36-48` (521) | `pauli:32-34` † | Pauli conjugates different Pauli axes with minus sign and same axis with plus. Group average removes off-diagonal process terms; RX(θ) yields I/X probabilities cos²(θ/2),sin²(θ/2). Radians and Y sign align; individual random circuit still coherent. |
| `twirling:26,36-48` (521) | `noise-channels:41-48` † | Twirl preserves Pauli diagonal but not translation: amplitude damping contraction (sqrt(1−γ),sqrt(1−γ),1−γ) becomes unital; pX=pY=γ/4, pZ=(2−γ−2sqrt(1−γ))/4. Not original energy-loss process; average gate infidelity, process fidelity and diamond worst-case differ. |
| `mitigation-zoo:28-38,44-52` (522) | `error-mitigation:26,40-56` | Virtual distillation estimates nonlinear expectation, not prepares ρ^M; symmetry postselection on known subspace and regression also not encoding/recovering arbitrary unknown data. Cost includes acceptance/collective readouts/training, distinct from PEC layer inverse. |
| `mitigation-limits:28-36,42-62` (523) | `pec:38-52` | For independent local replacement depolarizing γ=(2+ε)/(2(1−ε)); product nD inversions gives worst-case upper budget γ^(2nD), not necessary optimal copies or PEC Pauli-Lindblad rate. D1: lower bound attribution differs through shared error-mitigation prerequisite; range vs necessary samples. |
| `mitigation-limits:34-36,52-62` (523) | `zne:40-52` | ZNE estimates noisy scaled expectation and can retain bias; its weights give sufficient sampling budget, not lower bound. Worst-case copy lower bounds in named models do not prohibit special cheap circuits or imply every fit requires exponential shots. |
| `ft-algorithm-demos:26-32,38-48` (524) | `logical-qubits:28-39,45-56` | Bluvstein 48 logical distance-2 samples and fixed small Steane demos do not equal general fault-tolerant computing; logical count/error metric vs task comparison. D4: correction sometimes postselects uncorrectable detected faults, and distance 2 only guarantees direct one-data-error detection, not arbitrary gate faults. |
| `ft-algorithm-demos:28-30,44-48` (524) | `qaoa:30-31` † | QAOA layers alternate cost/mixer unitary and sampling, not identical to physical gates. Encoded runs may beat same unencoded circuit without beating Goemans-Williamson or any efficient classical baseline; no demonstrated useful quantum advantage. |

## Scope and implementation inventory

Exact Scope wording from the indicated curriculum row. Required Needs are fully expanded in the ledger. All lesson files are `src/content/stops/<id>.mdx`. Simulators/tests below are in `src/lib/sims/`, direct tools in `src/components/tools/`. Common `MathLab.astro`, `Depth.astro`, `Lab.astro`, `Guess.astro`, `src/lib/guess.ts`, `src/lib/lab-model.ts` and quantum operators in `src/lib/quantum.ts` affect these labs. Inventory is not a new exhaustive runtime audit.

| Stop (curriculum line) | Scope | Direct simulator | Named test | Direct tool |
|---|---|---|---|---|
| `error-mitigation` (482) | Cut noise bias without full error correction (zero-noise extrapolation, error cancellation), at a sampling cost. | `error-mitigation.ts` | `error-mitigation.test.ts` | `MathLab.astro` |
| `classical-codes` (483) | Parity bits, repetition and Hamming codes, and distance: the classical ideas QEC borrows. | `classical-codes.ts` | `classical-codes.test.ts` | `MathLab.astro` |
| `error-correction` (484) | Copying is banned and looking breaks the state, yet we can still protect a qubit by spreading it over many. | `error-correction.ts` | `error-correction.test.ts` | `MathLab.astro` |
| `physical-vs-logical` (485) | One reliable logical qubit is built from many noisy physical ones; that overhead is the price. | `physical-vs-logical.ts` | `physical-vs-logical.test.ts` | `MathLab.astro` |
| `repetition-code` (486) | The 3-qubit bit-flip code and its phase-flip twin, each fixing only one kind of error. | `repetition-code.ts` | `repetition-code.test.ts` | `MathLab.astro` |
| `syndrome` (487) | Ancilla qubits measure parity checks that reveal the error but not the data. | `syndrome.ts` | `syndrome.test.ts` | `MathLab.astro` |
| `code-distance` (488) | How many errors a code can spot or fix, and how to read the n, k, d labels. | `code-distance.ts` | `code-distance.test.ts` | `MathLab.astro` |
| `error-discretization` (489) | Measuring the syndrome snaps any small error onto X, Y or Z; Knill-Laflamme says when recovery works. | `error-discretization.ts` | `error-discretization.test.ts` | `MathLab.astro` |
| `shor-code` (490) | Nine qubits that fix any single error: the first quantum code (1995). | `shor-code.ts` | `shor-code.test.ts` | `MathLab.astro` |
| `steane-code` (491) | Seven qubits built from the classical Hamming code. | `steane-code.ts` | `steane-code.test.ts` | `MathLab.astro` |
| `stabilizers` (492) | Describe a code by the Pauli checks that leave it unchanged, not by long state vectors. | `stabilizers.ts` | `stabilizers.test.ts` | `MathLab.astro` |
| `five-qubit-code` (493) | The smallest code that fixes any single-qubit error. | `five-qubit-code.ts` | `five-qubit-code.test.ts` | `MathLab.astro` |
| `css-codes` (494) | Build a quantum code from two classical codes, one for X errors and one for Z errors. | `css-codes.ts` | `css-codes.test.ts` | `MathLab.astro` |
| `subsystem-codes` (495) | Codes with extra gauge qubits that allow simpler, smaller checks. | `subsystem-codes.ts` | `subsystem-codes.test.ts` | `MathLab.astro` |
| `surface-code` (496) | A 2D grid of data and check qubits with only neighbor links and a high threshold; the leading plan. | `surface-code.ts` | `surface-code.test.ts` | `MathLab.astro` |
| `threshold` (501) | Below a certain physical error rate, a bigger code gives fewer logical errors; above it, more. | `threshold.ts` | `threshold.test.ts` | `MathLab.astro` |
| `concatenated-codes` (502) | Codes inside codes, and how this gave the first proofs of the threshold theorem. | `concatenated-codes.ts` | `concatenated-codes.test.ts` | `MathLab.astro` |
| `fault-tolerance` (503) | Design every step so one fault never spreads into an error the code cannot fix; cat and flag ancillas. | `fault-tolerance.ts` | `fault-tolerance.test.ts` | `MathLab.astro` |
| `transversal-gates` (504) | Gates done qubit by qubit are safe, but no code gets a full universal set this way; code switching helps. | `transversal-gates.ts` | `transversal-gates.test.ts` | `MathLab.astro` |
| `lattice-surgery` (505) | Logical gates by merging and splitting surface code patches; replaced older defect braiding. | `lattice-surgery.ts` | `lattice-surgery.test.ts` | `MathLab.astro` |
| `magic-states` (506) | The T gate comes from injected magic states, cleaned by distillation or the newer cultivation. | `magic-states.ts` | `magic-states.test.ts` | `MathLab.astro` |
| `color-codes` (507) | 2D codes with easy Clifford gates; Google showed error drop from distance 3 to 5 in 2025. | `color-codes.ts` | `color-codes.test.ts` | `MathLab.astro` |
| `qldpc` (508) | Sparse-check codes that store many logical qubits per physical qubit but need longer links (IBM gross code). | `qldpc.ts` | `qldpc.test.ts` | `MathLab.astro` |
| `logical-qubits` (514) | Real demos: Google below threshold (2024), Harvard and QuEra 48 logical qubits (2023), Microsoft with Quantinuum and Atom (2024). Quantinuum Helios: 48 error-corrected logical qubits (Mar 2026) and a color code below threshold (Oct 2026). | `logical-qubits.ts` | `logical-qubits.test.ts` | `MathLab.astro` |
| `error-suppression` (517) | Stop errors before they happen with dynamical decoupling, echoes and better pulse shapes. | `error-suppression.ts` | `error-suppression.test.ts` | `MathLab.astro` |
| `zne` (518) | Run at boosted noise, then draw the line back to zero noise. | `zne.ts` | `zne.test.ts` | `MathLab.astro` |
| `pec` (519) | Learn the noise, then cancel it on average with random signed corrections. | `pec.ts` | `pec.test.ts` | `MathLab.astro` |
| `twirling` (521) | Randomize gates so messy coherent errors turn into simple Pauli noise. | `twirling.ts` | `twirling.test.ts` | `MathLab.astro` |
| `mitigation-zoo` (522) | Symmetry checks, post-selection, virtual distillation and Clifford data regression. | `mitigation-zoo.ts` | `mitigation-zoo.test.ts` | `MathLab.astro` |
| `mitigation-limits` (523) | Cost grows exponentially with size and noise, so mitigation is a bridge, not the end goal. | `mitigation-limits.ts` | `mitigation-limits.test.ts` | `MathLab.astro` |
| `ft-algorithm-demos` (524) | Case studies of small algorithms run on error-corrected qubits: what was shown, what was not, and why it is not yet useful advantage. | `ft-algorithm-demos.ts` | `ft-algorithm-demos.test.ts` | `MathLab.astro` |

## Independent finite checks and limitations

Independent Python 3 arithmetic (standard library only, no simulator calls) produced the following results; the finite examples are evidence for the particular seams, not proofs of the general threshold, coding or mitigation theorems.

```python
from fractions import Fraction as F
from itertools import product
from collections import Counter
s = F(7, 10)
for b in (2, 3):
    w = (F(b, b-1), F(-1, b-1))
    print(sum(x*x for x in w), sum(x*y for x,y in zip(w,[s,s**b])))
# 5, 91/100; 5/2, 1757/2000

g = 'XZZXI IXZZX XIXZZ ZXIXZ'.split()
def syn(e):
    return ''.join(str(sum(a!='I' and b!='I' and a!=b
                           for a,b in zip(e,x)) % 2) for x in g)
ss = {syn('I'*i+p+'I'*(4-i)) for i in range(5) for p in 'XYZ'}
assert len(ss)==15 and '0000' not in ss

c = Counter()
for bits in product((0,1), repeat=7):
    syndrome = 0
    for i,b in enumerate(bits,1):
        if b: syndrome ^= i
    w = sum(bits)
    residual = w + (1-2*bits[syndrome-1] if syndrome else 0)
    if residual % 2: c[w] += 1
assert c == {2:21,3:7,4:28,6:7,7:1}
p = F(1,10)
print(sum(F(v)*p**k*(1-p)**(7-k) for k,v in c.items()))
# 20413/156250, 0.1306432, agrees with concatenated-codes:32 rounding

assert all(sum(a!='I' and b!='I' and a!=b for a,b in zip('XXII',x))%2==0
           for x in ['XXXX','ZZZZ'])
assert 'XXII' not in ['IIII','XXXX','ZZZZ','YYYY']
u = lambda a,b: (a,a^b)
assert all(u(a^1,a^b)==(a^1,b^1) for a,b in product((0,1),repeat=2))
q = p*p
assert q<=p and q<=p*p and q!=q*q
```

Observed results: exact two-node ZNE examples, all 15 distinct nonzero five-qubit single-wire syndromes, 128 Steane error patterns produce the stated failing-pattern counts, XXII distance-2 witness and matching-CNOT propagation, and a correlated stochastic fault distribution all confirmed. An initial scratch run mistakenly asserted a hand-entered exact fraction for the Steane failure value; corrected the check to print the exact computed fraction, which agrees with lesson rounding; no defect inferred from the harness typo.

Existing scoped tests on Node v24.22.3:
`node --experimental-strip-types --test $(cat ../qec-testpaths)`, where qec-testpaths contains all 31 `src/lib/sims/<assigned stop>.test.ts` paths identified from built curriculum/file intersection. **221 passed, 0 failed, 0 skipped**. Tests concern existing model behavior and do not rule out the text-level defects above.

Mechanical evidence check: parsed the 43 curriculum rows and selected the 31 built files; compared exact distinct (dependent, prerequisite) pairs to the ledger; checked every source line range and Depth block; counted 58 total required edges, 18 external and 15 external IDs. Verified report-only diff whitespace. No required lesson or edge missing.

No runtime or lesson code changed; full build, browser/accessibility, source network/reference validation and independent historical experiment replication not performed in this process-only seam audit. Prior broader and per-stop audits are distinct. No claim of certifying the original papers anew, the theorem proofs generally, or all current lesson content.

Disposition: complete ledger for 31 built stops and 58 edges, including six linked defects; affected seam claims remain FIX. The remainder are consistent for the explicit checked relations, not whole-lesson PASS. Open repair issues are not closed by this audit. Independent observer review pending.

**Independent observer (2026-12-04):** approved the scoped audit. Independently
matched the 31 built stops, all 58 unique Needs edges and 18 cross-region
edges, checked endpoint line ranges, and reproduced all six counterexamples
and linked GitHub repair scopes #401–406. No blocking report finding; this is
not full theorem, lesson or release certification.
