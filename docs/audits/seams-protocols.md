# Protocols and crypto: cross-lesson seams (#325)

Pinned main: `51bb730fb68588d5b4d268667ccbdcfc6d05e6f9` (2026-12-04).
All file:line references below are to this revision; bare lesson IDs denote
`src/content/stops/<id>.mdx`. Owner is the dependent region. Scope is the six
built protocols rows, all 12 required Needs edges (8 cross-region, 4 within-region),
not per-stop proof certification or planned stops. The curriculum rows are
334–373. The observer challenged fresh secret keys, no signalling, resource
consumption and matched query models before work.

## Canonical conventions and shared claims

| Seam | Definition/assumptions and limits |
|---|---|
| Kets, signs, wire order | Unit column ket, conjugate transpose dagger, computational basis 0,1; first tensor index is slow (00,01,10,11), q0 leftmost. Rightmost operation acts first. Bell label (a,b) has phase (-1)^a and parity b (bell-states:32). X swaps, Z changes relative sign, Y has imaginary off-diagonal entries (pauli:24,32); XZ=-ZX and X²=Z²=I. A global minus is immaterial on an unconditional branch (measurement:49, teleportation:46–52). |
| Measurements and density matrices | Born rule, nonzero branch normalized by its square-root probability, projective computational measurement leaves the measured bit in its basis state (measurement:33–49). A trace-one positive density matrix represents all local POVM statistics; probabilities, not amplitudes, average in mixtures (mixed-states:42–60). Independent preparations require independent draws; correlations with other systems do not disappear just because a marginal is I/2. |
| Resource, channel and secrecy | Bell-pair resource = one ebit. Teleporting a qubit consumes one ebit plus two classical bits; dense coding consumes one ebit and one transmitted qubit for two classical bits, with ideal states/gates/messages (teleportation:34,60; superdense:22,28–32). A private, uniformly random, message-independent fresh key hides a fixed-size message, not authentication; a quantum pad needs two independent bits per qubit in the stated perfect private-channel model (crypto-basics:30–53, quantum-one-time-pad:22–28). Do not infer secrecy from the marginal if the adversary also holds the key or other correlated side information. |
| Fidelity, entropy and angle | Squared state overlap F=abs(⟨ψ∣φ⟩)² (distance-measures:38–48; teleportation:52); ideal branch global phase leaves F=1. Entropy/cbits in base 2 (superdense:28–32); no change to site log convention. UBQC rotations in radians modulo 2π; 90°,45°,315° in its student example are degrees (blind-qc:22,28). XOR is addition mod 2 on bits, not a phase addition. |
| Complexity, cryptographic domains | Uniform unique key among N=2^n, coherent phase access and constant bounded error give Θ(√N) oracle queries vs Θ(N) classical queries; verification, reversible lookup and error correction are additional costs (grover:23–31; grover-symmetric:26–60). Hash preimage and collision are distinct tasks, with different promises and query exponents. Perfect information-theoretic secrecy is not a computational assumption about AES/public-key primitives. |

## Complete required edge ledger

† denotes cross-region. Curriculum row pins the dependent's required Needs.
“Consistent” refers specifically to the mathematical bridge, not every claim
or experimental number on the pages.

| Curriculum row and dependent | Required prerequisite | Exact result and how it supports the dependent |
|---|---|---|
| 334 crypto-basics | None | Root; crypto-basics:24–34,40–55 defines XOR, uniform pad, exact XOR decryption, fresh-pad and authenticity limits. |
| 335 teleportation | bell-states † | bell-states:24–34 gives Φ+ and CNOT then H inverse Bell measurement, q0-first label. teleportation:26–30,40–46 uses exactly the same decoder on input and Alice's half; branch X^b Z^a with bits (a,b), not the opposite bit naming. Consistent. |
| 335 teleportation | measurement † | measurement:33–47 gives squared norm/projective normalized state; teleportation:43–46,54–60 gives four branches of norm 1/2 and probability 1/4; Alice's measured input is destroyed, Bob's conditional state only recovered with bits. Unread branch average I/2, not instantaneous copying. Consistent. |
| 336 superdense | bell-states † | bell-states:24,26,32 constructs and decodes all four orthonormal states; superdense:22,28 chooses Z^a X^b on A and the inverse Bell circuit to read a,b. A minus on the 11 encoding is global. I/2 local, distinguishable only by joint measurement. Consistent. |
| 339 quantum-one-time-pad | pauli † | pauli:24–34 fixes X,Y,Z matrices, axes and conjugation signs; quantum-one-time-pad:22,28 applies Z^b then X^a, inverse Z^b X^a, Bloch signs ((−1)^b,(−1)^(a+b),(−1)^a). Consistent. |
| 339 quantum-one-time-pad | mixed-states † | mixed-states:42–50,60 defines probability-weighted densities and warns against correlated draws; quantum-one-time-pad:22,28 averages unitary conjugation over uniform keys and explicitly decouples the ciphertext from R; I/2 is a mixture, not a pure state. Consistent. |
| 339 quantum-one-time-pad | crypto-basics | crypto-basics:30–32,40–53 states uniform independent fresh secret pad and lack of integrity. quantum-one-time-pad:22,28,31 uses independent bits, fresh secret key, inverse Pauli and no authentication. Reuse is not a multi-message secrecy guarantee. Consistent. |
| 368 blind-qc | teleportation | teleportation:43–60 transfers a logical state with random classical outcomes and tracked Pauli corrections; blind-qc:22,28 uses the related measurement-byproduct and corrected-feedforward idea, not transmission of plaintext or the literal two-bit Bell circuit. Consistent. |
| 368 blind-qc | universal † | universal:24,30–32 separates approximate finite-alphabet universality from arbitrary exact synthesis and short circuits. blind-qc:22,28 claims a universal brickwork measurement protocol (not one mask or efficient synthesis of every unitary); no exact finite synthesis or resource cost asserted by mask lab. Consistent. |
| 368 blind-qc | quantum-one-time-pad | quantum-one-time-pad:22,28 averages secret Pauli choices and distinguishes authentication; blind-qc:22,28 averages antipodal preparations *conditioned on the public angle*, and hides joint transcript only in the proved protocol with graph size leakage. Not just ciphertext secrecy and no automatic verification. Consistent. |
| 368 blind-qc | mbqc † | mbqc:22,28–30 uses equatorial measurements, Pauli byproducts, angle-sign adaptation and classical frame. blind-qc:22,28 uses corrected desired angle φ′ then sends δ=φ′+θ+πr mod 2π, unmasking output s⊕r; mask does not replace adaptive logic. Consistent. |
| 373 grover-symmetric | grover † | grover:23–31 gives uniform-start phase oracle, diffusion, θ=arcsin √(M/N), P_j=sin²((2j+1)θ), sparse mark regime, classical verification, query not runtime. grover-symmetric:26–32,40–56 specializes to M=1 and disjoint worker blocks, counts repeated round queries and separate reversible AES oracle costs. Consistent for unique match and constant success; not a cipher security proof. |
| 373 grover-symmetric | crypto-basics | crypto-basics:34,55–57 separates symmetric encryption from public-key key establishment and computational from perfect secrecy; grover-symmetric:26,32–34,56–60 tests known plaintext/ciphertext under candidate symmetric keys, assumes unique key and explicitly rejects security or physical-runtime conclusions from generic query exponents. Consistent in lessons; curriculum wording caveat below. |

## Independent checks of high-risk bridges

- Bell expansion: for input α∣0⟩+β∣1⟩ and Φ+ on q1q2, apply CNOT(q0,q1)
  then H(q0). Coefficients on Alice 00,01,10,11 are respectively
  (α,β)/2, (β,α)/2, (α,−β)/2, (−β,α)/2. Norm²=1/4 each. These are
  I,X,Z,XZ applied to the same input. Inverses restore it; applying the
  same Pauli product yields global (−1)^(ab). Thus no swapped sign or bit
  convention. For dense coding, Z^a X^b⊗I on Φ+ equals
  (∣0,b⟩+(−1)^a∣1,1⊕b⟩)/√2 up to phase, exactly bell-states:32.
  The four are orthogonal. Both protocol marginals are I/2; for dense
  coding Bob needs the prior second qubit. Holevo applies to the joint
  four-dimensional ensemble, max log₂4, not two classical bits in an
  unassisted qubit; compare ea-capacity:16,22,34.
- Pauli twirl: Z averaging removes off-diagonal blocks of an arbitrary QR
  density matrix; X averaging sets each diagonal block to
  (ρ_00+ρ_11)/2. Hence output I_Q/2⊗ρ_R. A reused key fails:
  encrypt ∣00⟩ or ∣01⟩ with the same two-bit key on both qubits.
  Their computational parity stays 0 or 1 respectively (Z phase does
  not affect parity, the common X flips both bits). Thus correlated
  ciphertexts distinguish these plaintexts perfectly despite identical
  individual I/2 marginals; the fresh-key requirement is necessary.
  XOR reuse similarly cancels K from C₁⊕C₂. Neither protocol is authentication.
- UBQC local bridge: for fixed φ′ on the stated π/4 grid, uniform θ implies
  uniform public δ. At fixed δ, r=0 gives θ=δ−φ′ and r=1 gives the
  antipodal θ=δ−φ′−π; their equal density mixture is I/2. For the
  example 90+45+180=315 degrees. Masked outcomes are unmasked by XOR,
  consistent with MBQC byproduct feedforward. This algebra is not the
  full adaptive joint-transcript security proof (explicitly distinguished).
  Teleportation also gives local input-independent marginal until its
  correction label is known; the label there is public, not a private key.
- In the Grover good/bad basis, the oracle negates the good amplitude and
  the reflection about the uniform start rotates by 2θ; initial good
  amplitude sin θ becomes sin((2j+1)θ). Uniform classical distinct
  checks with k checks find the unique key with k/N, and complete
  expected verified search cost (N+1)/2. For N=256, P=4, the marked
  block has 64 candidates. Near-peak j=12 or 6, respectively:
  P=1 uses 12 queries, P=4 uses 24 total with smaller parallel depth.
  Query exponents do not imply equal physical gate costs.
  collision-finding:25,31,33 independently separates the two-to-one promise
  Θ(N^(1/3)) quantum from Θ(√N) classical, not a unique preimage search.

## Disposition and checks

The 12 required edges are consistent in the actual lessons as of the pinned
revision. Curriculum row 373 says "Grover gives only a square-root speedup on
AES and hashes, so symmetric crypto needs at most bigger keys." The actual
lesson correctly qualifies generic search, preimages versus arbitrary
collisions and security assumptions (grover-symmetric:32,34,52,58–60).
This is a P3 curriculum-scope wording defect, not proof that the lesson is
false. Surgical repair [#407](https://github.com/alinademi/quantum-algos/issues/407)
records the correction; #77 owns the separate per-stop audit. Do not certify blanket encryption or hash security from this seam
review.

Checks: Node `node --test src/lib/sims/{crypto-basics,teleportation,superdense,quantum-one-time-pad,blind-qc,grover-symmetric,advantage,nisq}.test.ts`
passed 28/28 (shared with #327). Independently derived bridge identities
above, cross-checked all current Needs rows and earlier regional audit
findings. No lesson, simulator, references or site changes; no new browser,
build or link-network check claimed for this report-only audit.
Declared experimental claims, all lab settings, complete theorem/source
and release/accessibility verification remain with the per-stop evidence.

Independent observer (2026-12-04): independently matched all 12 required
edges and 8 cross-region edges, checked Bell branches, correlated key reuse,
Pauli twirl, angle masks, Grover counts, #407 scope and cited lines; reran
28/28 focused tests. Approved subject to corrected slug and pure-state
fidelity line range (both corrected). Not a lesson certification.
