# Adversarial mathematical and scientific audit

**Verdict: FIX / NOT CERTIFIED.** Snapshot `2805240430e4c8de03cb23ea111be4ece45ea062`, main, November 30, 2026. This is an independent audit, not a lesson rewrite. No source lesson or simulator is altered. Severity follows AGENTS.md: P1 wrong/misleading; P2 missing assumption, proof/scope or implementation limitation; P3 small wording. HOLD is deliberately not PASS: there is not enough evidence to certify every statement and lab of that lesson.

## What was actually checked

- Inventory: 340 built MDX lessons, 16,730 lesson source lines, 55,835 TypeScript simulator/test lines. All 340 answer fields and curriculum IDs inventoried. 55 lessons contain the literal word "theorem"; this is a lower bound on theorem-bearing lessons.
- Full `npm test` after `npm ci`: 3,009 passed, zero failed. A preliminary run before installation failed to load the math syntax test; the installed rerun passed. `npm run build`: 345 static pages, including 340 lessons, all built; no generated lesson HTML contained the KaTeX error class.
- Independent additional probe (not the project's tests): imported each of the 340 lesson-named simulator modules; enumerated 45,800 tuples across 140 finite gate-lab and 147 math-lab interfaces; for 46 of the math interfaces, free-text controls used their initial values only. Examined 155,425 emitted state vectors and 8,407 emitted distributions. All examined norms and probability masses within 1e-8 of 1, all checked individual probabilities finite and within [-1e-10,1+1e-10]. Expected input rejections for equal connectivity endpoints and initial 90 entered as radians in trigonometry; undefined capacity ratio at complete depolarization is mathematically intentional. No observed invalid probability or norm. The other 53 simulator interfaces, browser behavior, arbitrary text inputs and all numerical values have NOT been exhaustively checked.
- Full `python3 scripts/check-ref.py docs/references.md` completed with exit code 0: 752 sources, 1,576 lesson links, zero problems. Its offline structural portion independently returned zero problems too. This does not verify every external link's accessibility, relevance, or the scientific claim itself (the optional `--links` mode was not run). Source claims below are checked selectively against primary sources; historical and current hardware/benchmark facts are not all independently verified. No full browser accessibility certification.
- Prior file `docs/independent-proof-audit.md` contains selected derivations, explicitly not every theorem. The new derivations below supplement it; prior PASS labels and tests are not substitutes for proofs. In particular the 340-row register at the end is a coverage ledger, NOT an assertion that all claims have been verified.

## Findings (each independently reproducible)

### F01 P1 — ZNE: wider scales do not necessarily increase variance or reduce bias

`src/content/stops/zne.mdx:3,46`. “More scales, or scales spread further apart, cut the bias and raise this factor.” Counterexample for linear extrapolation through 1 and b>1: weights b/(b-1), -1/(b-1), so variance multiplier (b²+1)/(b-1)² strictly decreases with b (derivative -2(b+1)/(b-1)³). For b=2 it is 5; for b=3 it is 2.5. For equally separated quadratic nodes 1,2,3 it is 19; 1,3,5 gives 334/64=5.21875. All four cases reproduced with `richardsonWeights` in `src/lib/sims/zne.ts:75-77` (the simulator calculates the correct coefficients). At E(c)=s^c, s=0.7, two-scale extrapolation yields 0.91 at scales 1,2 and 0.8785 at 1,3; wider separation actually increases absolute bias from 0.09 to 0.1215. At deterministic outcomes variance can be zero for any number of scales. Fix: state that changing nodes changes both bias and variance, with no general monotone direction; more orders cancel more Taylor terms only in the controlled small-noise regime. Include a regression test for the four coefficient norms and the two bias values.

### F02 P1 — ZNE: exponential plug-in is not an exact unbiased finite-shot estimator

`src/content/stops/zne.mdx:32,48,50`; `src/lib/sims/zne.ts:79-117, 138-149`. Given exact E(1)=a r and E(2)=a r², E(1)²/E(2)=a for a,r nonzero. Replacing means by sample means produces a *random ratio*, and its expectation is not the ratio of means. Example with s=0.7 and N=100, each scale-2 shot is +1 with probability (1+0.49)/2=0.745. Exactly 50 positive outcomes has strictly positive probability, so the sample denominator is zero and the naive estimator can be undefined. The displayed “bias” is deterministic model/extrapolation bias, not statistical bias of this estimator; “RMS” for the nonlinear fit is a first-order proxy, not its exact root mean squared error. The source code already uses a first-order delta method for spread. Fix: explicitly name population-level estimate, model bias, delta-method spread and approximate RMSE in prose and UI, refuse to imply unbiased finite-shot exponential extrapolation. Specify a finite-shot protocol (including rejection/regularization) before claiming exact finite-sample performance.

### F03 P1 — Error-mitigation lower bound confused with a sufficient sample bound

`src/content/stops/error-mitigation.mdx:54` claims Takagi et al. (2022) establish that any protocol in their class needs exponentially many samples. The lesson `mitigation-limits.mdx:3` repeats the overbroad attribution, although lines 52-58 correctly identify their Theorem 3 as a lower bound on maximum estimator spread, not a lower bound on necessary sample count. A range bound in Hoeffding supplies a sufficient sample count, not a necessary one. E.g. a random variable equals 0 except with probability R^-4 when it equals R; its range is R, but variance is R^-2-R^-6 and its expectation is R^-3. Large range does not imply that estimating its mean to fixed absolute error needs many samples. Source: Takagi et al., [Theorem 3, 2022](https://arxiv.org/abs/2109.04457). The later actual sample lower bounds for the appropriate worst-case models should be cited separately, e.g. [Takagi, Tajima and Gu 2023](https://arxiv.org/abs/2208.09178) and [Quek et al. 2024](https://arxiv.org/abs/2210.11505). Fix: change the Takagi 2022 attribution to maximum estimator range; distinguish necessary sample lower bounds from range-based sufficient overhead. The actual Quek theorem is not independently reproved here.

### F04 P2 — PEC: exact noise model is sufficient, not necessary for a correct expectation

`src/content/stops/pec.mdx:3,50`. “The average equals the ideal one only for the noise model that was inverted”; “If the model has rates ... [different from true rates], the mean is not the ideal value.” The same lesson gives mean (f_X/fhat_X)^L and f_X=exp[-2(lambda_Y+lambda_Z)]. Set lambda_X=0.01 and model lambda_X=0.02, with the Y and Z rates exactly matching. Then f_X=fhat_X, mean=1 for any L, despite incorrect channel model. A wrong model need not bias a particular observable even though it forfeits the general unbiased guarantee. Fix: “An exact model guarantees unbiasedness for every observable; an incorrect model can introduce bias.” Add independent regression with model error on X only. At `pec.mdx:30,52` and `error-mitigation.mdx:3,6,52`, distinguish standard range-based sufficient shot multiplier gamma^(2L) from an exact per-instance necessary count, as already properly explained in parts of mitigation-limits. For the ordinary ±1 PEC estimator the exact variance is gamma_total² minus the ideal expectation squared; this is not a universal lower bound on every possible estimator.

### F05 P1 — Landauer's bound is not a minimum heat cost “by any method”

`src/content/stops/quantum-thermo.mdx:3,16,22,28`. Front matter omits essential no-side-information and initially thermal, uncorrelated reservoir assumptions. Take a uniformly random classical bit S and an exact copy M of it in a memory. CNOT M→S resets S to 0 reversibly while M is unchanged; with degenerate levels this requires no minimum kBT ln 2 heat released to a reservoir. Merely transferring entropy to a clean ancillary bit is another counterexample if that ancilla is not reset. No violation of Landauer occurs because the total entropy has not decreased. The engineering level states much better hypotheses, but its “A finite bath gives a strictly larger bound” fails at zero entropy decrease (already pure bit, identity protocol, Q=0). For positive entropy decrease, finite Gibbs reservoirs with fixed finite Hamiltonian have strictly positive corrections whenever the protocol is feasible. In fact an exact reset of a full-rank system by a unitary with only a full-rank finite-temperature finite reservoir is impossible: joint rank d_S d_B is preserved, while a pure reset marginal requires joint rank ≤d_B. Fix front matter and both simpler levels to include discarded entropy, independent thermal bath, no side information; qualify finite-bath strictness by nonzero entropy decrease and discuss approximate reset/limiting reservoir. Primary: [Reeb and Wolf, 2014](https://arxiv.org/abs/1306.4352), equality form. Independent derivation below.

### F06 P2 — Steering sign ambiguity at student level

`src/content/stops/steering.mdx:32-36`. A singlet measured along the same axis on both sides is *perfectly anticorrelated*, not perfectly agreed. For covariance −p, raw sum of correlations on three orthogonal axes is −3p, not +3p. The engineering text at line 60 explicitly negates Bob's sign, but the student explanation omits that rule. Fix: Bob reverses his result (or measures along the opposite axis); the claimed +3p score then follows. “Passes this Bell test” is ambiguous: say “does not violate CHSH”. This is not a problem with the 1/2 POVM steering threshold.

### F07 P2 — Modular arithmetic helpers violate repository residue convention

`src/lib/sims/algorithm-fourier.ts:18-19`. Direct reproduction on Node 24: `powMod(-2,3,5) === -3`, although (-2)^3 mod 5 = 2; `orbit(-1,5)` emits [1,-1] instead of [1,4]. JS % gives a signed remainder. `powMod` also has no protection against negative exponent (k=-1 stays -1 forever); `orbit(1,1)` never reaches the literal 1 and cannot terminate. These last two follow from tracing the loop, not from intentionally running an infinite process. This is not exposed by the listed positive small lab controls. Fix: require safe integral modulus N>1 (or explicitly implement the modulus-1 case), nonnegative integral exponent and canonical residues; use BigInt or enforce safe intermediate multiplications if a general integer interface is intended. Add negative-base and rejected-domain tests.

### F08 P3 — GHZ-class genericity requires specifying distribution

`src/content/stops/ghz-w.mdx:63`. “A random three-qubit pure state is in the GHZ class with probability 1.” This holds for Haar-random vectors (and distributions absolutely continuous relative to Haar), not arbitrary random sampling. A random product of independent local unitaries applied to W gives W class with probability 1. Fix: say Haar-random or continuous distribution over all pure states, not arbitrary randomness. Single-copy inequivalence itself is correct (proof below).

### F09 P2 — ZNE identifiability claim is too absolute

`src/content/stops/zne.mdx:34,50`. With a known 2% symmetric readout flip, divide the observed mean by 0.96; scaled-run extrapolation is not the only possible estimator. No guaranteed *exact identification* from finitely many scaled means is possible without assumptions: for a bounded smooth curve g(c) strictly inside the observable bounds, g(c)+a exp(-c) product_j(c-c_j) (sufficiently small nonzero a) agrees at all sample nodes but differs at zero. An absolute trivial bound exists for bounded observables, however. Fix: “No general nontrivial guarantee from the scaled data alone without a model; unscaled readout noise needs independent calibration.” In front matter “if either fails, the estimate is biased” should be “can be biased” (a constant observable is a counterexample).

## New independent derivations (scope explicitly marked)

All finite-dimensional results below assume complex Hilbert spaces, normalized density operators and the textbook Born/unitary/CPTP postulates. Empirical laws and observations are not mathematical theorems. Derive, do not infer from the labs. The previous file gives elementary linear algebra, the Bloch representation, Cauchy-Schwarz, SVD, spectral theorem, no-signaling, CHSH, basic circuits, Deutsch-Jozsa/BV/Simon/Grover and some capacity examples; its conclusions have limited scope. The following cover additional precisely stated claims.

### Quantum relative entropy data processing, SSA and Holevo

For strictly positive A,B define D(A||B)=Tr A(log A-log B), logs natural temporarily. On Hilbert-Schmidt matrices put T=L_B R_A^{-1}; left and right multiplication commute, so T is positive self-adjoint and log T = L_log B - R_log A. Then D(A||B)=<sqrt A,-log T sqrt A> in Hilbert-Schmidt inner product. The identity -log x=integral_0^infinity [(x+s)^-1-(1+s)^-1] ds extends spectrally. For isometry V, V†(T+sI)^-1 V >= (V†TV+sI)^-1: in a basis extending V, block elimination gives the compressed inverse as inverse of the Schur complement, which is <= the leading positive block; inversion reverses positivity. Integration yields compression Jensen for -log.

Let A=sum A_i, B=sum B_i and (V X)_i=X A^-1/2 A_i^1/2. Then sum V_i†V_i=I; V sqrt A has entries sqrt A_i. Direct multiplication gives V† diag(L_B_i R_A_i^-1) V=L_B R_A^-1. Jensen yields D(sum A_i||sum B_i)<=sum D(A_i||B_i). Scaling A_i,B_i by the same weight proves joint convexity. Singular matrices follow by adding a positive identity and taking the limiting support convention (D infinite when support(A) is not contained in support(B)).

For a partial trace over d-dimensional C, average the d² conjugations by shift/phase Weyl operators on C; matrix elements give rho_AB⊗I_C/d. Joint convexity, unitary invariance and D(A⊗I/d||B⊗I/d)=D(A||B) give D(Tr_C rho||Tr_C sigma)<=D(rho||sigma). Appending an independent pure ancilla does not change D; a channel has an isometry obtained by stacking its Kraus operators, followed by trace. Thus data processing holds for CPTP maps. Tracing all gives D>=0 for trace-one states. Dividing by ln 2 restores bits.

Putting sigma=rho_A⊗rho_BC and tracing C gives S(A)+S(BC)-S(ABC) >= S(A)+S(B)-S(AB), precisely strong subadditivity and I(A:C|B)>=0. For classical label X and states rho_x, block diagonal logarithms give D(rho_XB||rho_X⊗rho_B)=S(sum p_x rho_x)-sum p_x S(rho_x)=chi. A measurement is a channel B→Y; DPI gives I(X:Y)<=chi. Eigenvalue probabilities have entropy at most log₂ d (D(p||uniform)>=0), so chi<=log₂ d. This proves the inequality, not HSW achievability, Hastings nonadditivity, the SSA equality decomposition, or an operational entanglement capacity formula.

### Basic entropy, distinguishability, purification and fidelity

Shannon and von Neumann entropies are >=0 because eigenvalues/probabilities lie in [0,1]. They vanish iff exactly one weight is 1. Upper bound on support m follows from classical D to uniform. Tensor spectra multiply, giving additive entropy for product states, not arbitrary joint states. In a uniquely decodable binary code with lengths l_i and K=sum 2^-l_i, concatenate m codewords. Because concatenations are injective, K^m=sum_l N_l 2^-l <= m l_max+1, since N_l<=2^l. Taking mth roots gives K<=1. With q_i=2^-l_i/K, L-H=D(p||q)-log₂K>=0. Choose l_i=ceil(-log₂p_i); K<=1, and greedily assign disjoint dyadic intervals in nondecreasing length order (remaining intervals of a given length lie on that length's dyadic grid). This gives prefix-free code and H<=L<H+1 for nontrivial support. For iid blocks H_n=nH and redundancy per symbol <1/n. A deterministic source needs the known message length to decode the empty word.

For binary state discrimination with priors p,1-p, put A=p rho_0-(1-p)rho_1. Any effect E gives success (1-p)+Tr(E A); in eigenbasis A, diagonal entries of E lie in [0,1], maximized by spectral projector onto positive eigenvalues. Value = (1+||A||_1)/2. For equal priors A=(rho-sigma)/2, proving trace-distance formula. CPTP adjoint maps effects to effects, so distinguishability cannot increase. Orthogonal support states are exactly perfectly distinguishable (an effect giving 1 and 0 must act as I and 0 respectively on the two supports).

Canonical purification of rho is vec(sqrt rho); all purifications in a same sufficiently large reference dimension differ by a reference unitary by Schmidt decomposition and unitary extension on unused dimensions. Maximizing their inner product reduces to max_U |Tr(U sqrt rho sqrt sigma)|=||sqrt rho sqrt sigma||_1 by SVD (upper bound sum of singular values since unitary diagonal entries have modulus <=1; choose polar alignment for equality). This proves squared Uhlmann fidelity formula. It is nondecreasing under any channel since applying the same dilation to two maximizing purifications preserves their overlap and gives candidate purifications of outputs. F=1 iff equal states by equality in Cauchy-Schwarz and partial trace; F=0 iff sqrt rho sqrt sigma=0, equivalent to orthogonal supports. This does not prove all other metric inequalities in the distance lesson.

### Landauer principle with assumptions (F05)

Use natural log entropy H and initial rho_S⊗gamma_B, gamma_B=exp(-beta H_B)/Z, beta=1/(kBT). Global unitary preserves H(SB). Let Delta H_S=H(rho_S)-H(rho'_S). Then H(rho'_B)-H(gamma_B)=Delta H_S+I(S:B)' by definition of mutual information. D(rho'_B||gamma_B)=beta Q-[H(rho'_B)-H(gamma_B)]. Therefore beta Q=Delta H_S+I(S:B)'+D(rho'_B||gamma_B)>=Delta H_S, with nonnegativity from the preceding DPI. For a Bernoulli bit reset to a pure state, Delta H_S=h₂(p) ln 2. Equality implies the bath unchanged and uncorrelated, incompatible with positive entropy decrease at finite dimension. For p=0 or 1, Delta H_S=0 and identity (if already in target) reaches zero. This proves the bound in the specified model, not a heat cost for arbitrary side information, nor the practical existence of exact perfect reset in a finite reservoir.

### Entanglement, steering, GHZ/W and protocols

- Partial transpose of a product rho⊗sigma is rho⊗sigma^T positive, so convex separable mixtures are PPT. For Bell-plus-white-noise family, the partial transpose of Phi+ projector is SWAP/2 with eigenvalues +1/2 (three symmetric), -1/2 (one antisymmetric). Thus min eigenvalue (1-3p)/4 and negativity max(0,(3p-1)/4). At p=1/3 the singlet version is separable by averaging the six pure product pairs with antiparallel Bloch vectors along ±x,±y,±z; expansion gives (I⊗I - sum_j sigma_j⊗sigma_j/3)/4. Smaller p is a mixture with I/4. This proves separability threshold for that family without using the general Peres-Horodecki converse, which remains to prove.
- Werner singlet has <(a·sigma)⊗(b·sigma)>=-p a·b. For unit Bloch hidden state r, any Alice signed strategy has sum_j a_j m_j·r <= ||sum_j a_j m_j||; maximize over sign strings to prove steering inequality. Uniform projective directions m give average |m·r|=||r||/2, so p>1/2 violates the limiting test. At p=1/2 hidden r uniform on sphere, response a=-sign(m·r); conditional r lies on corresponding opposite hemisphere, with mean -a m/2. Outcomes each probability 1/2, reproducing all projective assemblages; mix with independent random answers for smaller p. Arbitrary-POVM extension is NOT independently shown. For CHSH, with distinct ±1 qubit projective observables choose two Bob vectors b0,b1, optimize Alice parallel to b0±b1, giving p(||b0+b1||+||b0-b1||)<=2sqrt2 p by squared-length sum 4. Orthogonal b0,b1 attain it. Trivial ±I observables may give S=2 even below this, but cannot violate CHSH (commuting observables give classical bound). Thus the violation threshold is correct; “best CHSH value” should mean nontrivial spin observables only.
- GHZ tensor rank 2, W rank at most 3. To exclude rank 2 for W, its support on BC across the A:BC cut is span{|00>, |01>+|10>}. A vector a|00>+b(|01>+|10>) has coefficient matrix [[a,b],[b,0]], determinant -b²; only one product ray. A rank-2 decomposition of full A rank would require two independent product rays in this BC support, contradiction. Every local full-rank branch operator preserves tensor rank (inverse exists). If one local 2×2 branch operator is singular, that site's marginal rank is <=1, so cannot give either target state with all marginal ranks 2. Each successful pure-output LOCC branch is a product of local Kraus maps (even with feed-forward); neither conversion can occur. Genericity under Haar follows conditional on the GHZ-class characterization by nonzero Cayley hyperdeterminant: a nonzero polynomial has measure-zero vanishing set. The characterization itself, full six-class classification and tangle monotonicity are not derived here.
- Teleportation: expand |psi>_A Phi+_BC = 1/2 sum of Bell basis states on AB tensor the four corresponding states psi, Z psi, X psi, XZ psi on C. Each branch norm²=1/4; inverse Pauli restores psi. Expansion linear in psi, including if entangled with a reference. Bob's unconditioned Pauli average is I/2; classical label conveys needed correction. Four Pauli encodings on Phi+ give orthogonal Bell states, establishing two-bit dense coding with one shared ebit and one transmitted qubit. No information from the sent qubit alone because each reduced state I/2.
- Quantum one-time pad: average conjugations by I,X,Y,Z cancel all nonidentity terms in Pauli expansion, giving Tr(rho)I/2. For n qubits, tensor Pauli average leaves only identity coefficient, I/2^n; extension with reference gives rho_R⊗I/2^n. Classical uniform XOR pad similarly makes ciphertext uniform independent of message; if same pad reused, c1 xor c2=m1 xor m2. These are secrecy arguments, not full cryptographic protocol proofs.
- Two-copy SWAP: Tr[SWAP(A⊗B)]=sum_ij A_ij B_ji=Tr AB. For identical states expectation is purity; antisymmetric projector (I-SWAP)/2 gives (1-Tr rho²)/2. Partial trace of GHZ kills cross terms; W gives 2/3 Psi+ plus 1/3 |00><00|. For W mixture partial transpose contains [[1/3,1/3],[1/3,0]] block, determinant negative, proving entanglement.

### Quantum data advantage: copy-count theorem (verified against Huang et al. 2021)

For M Pauli strings P, Bell measurement of matching pairs of qubits on rho⊗rho simultaneously measures every P⊗P since their commutators vanish (anticommutation sign squares away). Each ±1 statistic has mean (Tr P rho)². Hoeffding + union bound yields all magnitudes within epsilon using O(log(M/delta)/epsilon^4) copies: if squared error <=epsilon², |sqrt(max(0,a))-sqrt(b)|<=epsilon. Signs need additional copies, not just paired Bell measurements. For each estimated magnitude above 2epsilon, true magnitude exceeds epsilon. On K fresh stored copies measure only the two-outcome majority-of-P-observations projector, without reading individual P values. In the original product state the incorrect majority event has probability <=exp(-K epsilon²/2). On a purification |Psi>, the norm of (I-Q_j)|Psi> for correct majority projector Q_j is <=sqrt(failure). For any fixed sequence, telescope Q_M...Q_1-I as a sum of contractions times Q_j-I. The norm loss <=M sqrt(failure); choose failure <=(delta/(4M))², so K=O(log(M/delta)/epsilon²) and probability of all selected signs correct >=1-delta/2. For small estimates output zero with error <=3epsilon; rescale epsilon by a constant. Thus at fixed precision/confidence and M=4^n, O(n) copies suffice. Time/output size may be exponential.

Independent exponential lower bound: d=2^n. Null rho=I/d versus rho_P=(I+P)/d for uniformly random nonidentity Pauli P (valid density matrices). For any single-copy POVM effect E_y, null probability q_y=Tr E_y/d, alternative q_y(1+Tr(P E_y)/Tr E_y). For normalized tau_y=E_y/Tr E_y, Pauli orthogonality gives sum_P (Tr P tau_y)^2=d Tr(tau_y²)<=d; hence average absolute nonidentity coefficient <=sqrt(d/(d²-1)). Thus average total variation for one POVM <=(1/2)sqrt(d/(d²-1)). For T adaptive one-copy measurements, telescope the transcript distributions by replacing queries from last to first, evaluating each replacement on a null-generated prefix independent of P; common subsequent stochastic kernels cannot increase variation. Averaging over P gives transcript TV <=T/2 sqrt(d/(d²-1)). If all Pauli expectations are determined to error <1/2 with success >=2/3, decide whether all nonidentity expectations are near 0, or one is near 1; this distinguishes null from mixture with TV >=1/3. Therefore T=Omega(sqrt d)=2^Omega(n). This covers adaptive single-copy measurements with classical memory. It does not cover arbitrary quantum memory restrictions or prove any runtime separation. See [Huang, Kueng, Preskill, Thms. 2–4, Appendix E](https://arxiv.org/abs/2101.02464). No defect found in the stated copy-count result.

### Fourier, search and number-theoretic algorithms

- QPE: phase kickback produces m^-1/2 sum_{k=0}^{m-1} exp(2pi i k phi)|k>. Inverse Fourier yields amplitude a_y=(1/m)sum_k exp(2pi i k(phi-y/m)), giving p_y=sin²(pi m delta)/(m² sin²(pi delta)), with limit 1 at integer delta. Grid-aligned phase gives deterministic y. For nearest circular bin |delta|<=1/(2m), sin(pi m |delta|)>=2m|delta| and sin(pi|delta|)<=pi|delta|, so probability >=4/pi². Controlled powers sum 1+2+...+2^(t-1)=m-1 base calls if powers not supplied natively. In iterative QPE, subtract the already learned lower bits' phase using feed-forward before Hadamard measurement; phase becomes 0 or pi for exact grid bits, proving grid-aligned recovery by induction. The two-bin amplitude-estimation confidence bound requires its own analysis, not implied by the nearest-bin bound.
- Continued fractions: recurrences from multiplying matrices [[a,1],[1,0]] imply adjacent determinant ±1. For a reduced p/q with q>1, take its two finite expansions (last coefficient a>=2 replaced by a-1,1); penultimate fractions r/s and r'/s' satisfy s,s'>0 and s+s'=q, on opposite sides. Extending either expansion by a real complete quotient t>1 yields (pt+r)/(qt+s), monotonically filling the interval from p/q to (p+r)/(q+s), and analogously on the other side. Endpoint distances 1/[q(q+s)] and 1/[q(q+s')] exceed 1/(2q²). Thus any x within strict 1/(2q²) has p/q as a convergent in its canonical expansion. For q=1, x within 1/2 of integer p either has floor p or floor p-1 and first quotient 1, which yields p/1; integers are immediate. This proves Legendre's sufficient condition. For an actual kth convergent with next complete quotient t>1, |x-p_k/q_k|=1/[q_k(q_k t+q_{k-1})]<1/q_k². Exact rational endpoint is zero.
- Order finding: multiplication U_a permutes residues for gcd(a,N)=1 and cycle |1>,|a>,...,|a^(r-1)>. Its Fourier eigenvectors have phases s/r, s=0,...,r-1. |1> is equal superposition of these, so tracing target yields uniform mixture of QPE distributions. For grid length M>=N², nearest y has error <=1/(2M)<1/(2r²) since r<N for N>1. If gcd(s,r)=1, the denominator is recovered by Legendre, else it can be a proper divisor. Verification a^q mod N=1 proves r divides q, not minimality. This establishes the reconstruction step conditional on a useful sample.
- Shor reduction: for even r minimal, x=a^(r/2) has x²=1 mod N but x!=1 mod N. If x!=-1 too, gcd(x±1,N) are nontrivial: if one gcd were 1 the other factor would be divisible by N, forcing x=±1. Probability bound conditional on a uniform unit and odd non-prime-power N: factor N into distinct odd prime powers. Each multiplicative group is cyclic of even order; independent CRT components have uniform elements. Write order there as 2^t × odd. If max t=0, r odd. If all t equal and nonzero, half-order is -1 in all components. Otherwise half-order equals -1 at the max t components and +1 at the rest; gives split. In a cyclic component with 2-adic group-order exponent v>=1, P(t=0)=2^-v, P(t=j)=2^(j-1-v), j>=1, each <=1/2. With at least two independent components, probability of all equal <=1/2. This proves the stated >=1/2 success probability using the cyclic-unit-group theorem; a proof of that number-theoretic theorem and the full gate-complexity accounting are still open in this audit.
- Deutsch-Jozsa exact deterministic classical lower bound: after 2^(n-1) distinct zero responses the transcript fits both constant-zero and a balanced function zero exactly at queried positions. One further query resolves that adversarial case. Query repetition cannot help. BV exact one-query recovery follows by Walsh-character orthogonality; classical exact n independent binary responses needed by transcript counting. Simon's n-1 dimensional orthogonal subspace yields expected <=(n-1)+2 draws for full rank: rank k increases with probability 1-2^(k-(n-1)); sum expected waiting times geometric. Simon's classical lower bound is separate.
- BBBV search bound: fix T-query circuit. Compare all-zero oracle with unique mark x. Each hybrid replaces a single identity query by one mark oracle, changing the state in norm by <=2 sqrt(w_{t,x}), where w_{t,x} is probability of address x in all-zero oracle computation at time t. Unitary suffix preserves norm. Thus sum_x ||psi_x-psi_0||²<=4 T sum_t sum_x w_{t,x}=4T² by Cauchy-Schwarz. With success >=2/3 for each mark, all but at most three x have all-zero output probability <=1/3. Measurement probability difference >=1/3 implies state norm distance >=1/3 (trace distance of normalized pure states <= Euclidean distance, and effects contract). Hence 4T² >= (N-3)/9, T=Omega(sqrt N). Grover upper bound matches; this is a query result.
- Polynomial method: for bit oracle, each updated amplitude is affine in queried bit times earlier amplitudes, so after T queries multilinearize to degree <=T on Boolean cube. Squared modulus and sum over accept basis yields real polynomial degree <=2T. For parity on signs x_j in {-1,1}, any polynomial of degree <n is orthogonal under uniform averaging to parity product x_1...x_n. An approximation with pointwise error <1 to that ±1 parity has product with parity strictly positive everywhere, contradiction. Thus degree n and T>=ceil(n/2).
- Collision upper bound: choose k distinct table inputs under 2-to-1 promise, either find a duplicate or there are k partners among remaining N-k. Grover finds one in O(sqrt(N/k)) with coherent table-membership tests; setup k queries. Minimize k+sqrt(N/k) at k=Theta(N^(1/3)). No proof here of the general collision lower bound.
- Abelian hidden subgroup: for state uniform on one coset x+H, Fourier amplitude at character chi proportional to chi(x)sum_{h in H}chi(h). Multiply sum by chi(h0)≠1 for nontrivial restricted character to force zero. Otherwise sum=|H|, giving uniform support H-perp. Repeated uniform samples generate H-perp with high probability: whenever current subgroup proper, its size at most half the whole, so next draw enlarges with probability >=1/2; at most log₂|H-perp| enlargements. Recover H as double annihilator by finite character duality. Efficient group representation and postprocessing assumptions remain; no nonabelian general runtime proof.

### Hamiltonian simulation, variational mathematics and sampling

- Lie product: with A,B bounded skew-Hermitian generators and h=t/r, power series of exp(hA)exp(hB) and exp(h(A+B)) agree through h, difference h²[A,B]/2 + O(h³). Symmetric exp(hA/2)exp(hB)exp(hA/2) agrees through h² by multiplying Taylor terms; difference O(h³). Telescoping r unitary products gives respective O(t²/r) and O(t³/r²). Terms commute => exact power-series factorization. Higher-order Suzuki recursion not proved here.
- qDRIFT: define generator superoperators L_j=-i[sign(h_j)P_j,.], diamond norm <=2 for ||P_j||<=1. Mean step sum p_j exp(lambda h L_j) agrees to first order with exp(h sum h_j(-i[P_j,.])). Remainders bounded by O(lambda²h² exp(2lambda|h|)) in diamond norm. For r independent steps channel = average step^r. Telescope using each CPTP map diamond norm 1, giving O(lambda²t²/r) for small lambda t/r. No term-count factor, but construction/sampling cost not removed.
- LCU: PREPARE |0>=sum sqrt(|a_j|/lambda)|j>, SELECT applies phase(a_j) U_j conditioned on j. The all-zero ancilla block after PREPARE† is sum a_j U_j/lambda by inner product. Its success probability on input v is ||A v||²/lambda². This is a block encoding, not deterministic nonunitary action or a proof of QSVT.
- Parameter shift: P²=I, so exp(-i theta P/2)=cos(theta/2)I-i sin(theta/2)P. Expand expectation with all preceding/following gates fixed; it is a+b cos theta+c sin theta. Its derivative equals half difference at theta±pi/2. If generator eigenvalues ±r, replace theta by 2r theta, then chain rule yields r[f(theta+pi/(4r))-f(theta-pi/(4r))]. Shared parameter uses require chain rule; e.g. two identical rotations give cos(2theta), for which the unmodified ±pi/2 formula returns 0. Finite shots only estimate the two expected values.
- VQE variational bound: in H eigenbasis, <psi|H|psi>=sum |a_j|² E_j>=E_0, equality iff support on ground space. For VQD with exact orthogonal lower eigenstates, add positive penalties beta_i to their eigenvalues. To select level k all penalized lower energies must exceed E_k, and ties/degeneracies need care. Imaginary time multiplies amplitude ratios a_j/a_0 by exp[-tau(E_j-E_0)]; if nonzero ground weight w and gap Delta>0, normalized excited weight <=(1-w)e^-2tauDelta/w. With zero ground overlap it never produces a ground component. Subspace Rayleigh-Ritz yields minimum >=ground energy; solve Hc=E Sc with Gram S positive definite on independent subspace, not ordinary eigenproblem unless orthonormal.
- Quantum kernel: K_ij=Tr(rho_i rho_j), rho_i=|phi_i><phi_i|. For complex coefficients c, sum c_i* K_ij c_j=||sum c_i rho_i||_HS²>=0. Sampling each matrix element independently need not preserve PSD.
- DQC1: controlled U on pure plus control and maximally mixed d-dimensional target gives reduced off-diagonal Tr(U†)/(2d), conjugate lower off-diagonal. X and Y expectations Re Tr U/d and Im Tr U/d. This proves trace estimation identity, not its complexity completeness.
- XEB: if sampler q is uniform, expectation d sum p_i/d -1=0. If q=p, score d sum p_i²-1. A sampler concentrated on max-probability output gives d p_max-1 which may be higher than ideal; score not a certificate of distribution fidelity. For mixture q=alpha p+(1-alpha)u, score=alpha(d sum p_i²-1), not exactly alpha unless collision factor=1.
- Quantum walk: shift (x,c)→(x+(-1)^c mod N,c) is a permutation, and coin I⊗C unitary, hence composition norm-preserving even N=2 where neighbor labels coincide but coin labels differ. Continuous-time walk exp(-itA) unitary for symmetric adjacency A. No proof of speedup from these identities.
- Classical shadows local Pauli: choose basis B∈{X,Y,Z} uniformly and measure b∈±1. Estimator hat rho=(I+3bB)/2 has expectation (I+sum_j r_j sigma_j)/2=rho. For weight-k Pauli, estimator ±3^k on matching bases (probability 3^-k), zero elsewhere; E estimator=Tr P rho, E estimator²=3^k. For M fixed observables median of independent group means with O(3^k/epsilon²) shots/group and O(log(M/delta)) groups gives simultaneous guarantee by Chebyshev, majority concentration and union bound. This does not prove every classical-shadow channel norm formula.

### QEC and mitigation foundations

- Stabilizer projector: for r independent commuting signed Hermitian Pauli generators excluding -I, P=product (I+g_i)/2. Expanding gives 2^r distinct products with only identity nonzero trace, so rank=2^(n-r). Pauli errors anticommute exactly when a parity of differing nonidentity factors is odd; commutation syndrome follows. CSS X/Z generators commute iff row dot products vanish, H1 H2^T=0. Independent generators count r1+r2, giving k=n-r1-r2=k1+k2-n. A nontrivial logical pure X lies in C1 outside row(H2); pure Z similarly C2. Any mixed Pauli nontrivial logical has one nontrivial component, weight >=min(d1,d2).
- Knill-Laflamme: exact recovery for Kraus errors E_i means a recovery isometry W sends each E_i|psi> to |psi>⊗|e_i> on the code, with e_i independent of psi (pure recovered logical output and linearity, applied to sums of basis states). Taking pairwise inner products yields P E_i† E_j P=<e_i|e_j>P. Conversely diagonalize the positive Gram matrix c_ij by unitary mixing errors; then new errors F_a satisfy P F_a†F_b P=d_a delta_ab P. For d_a>0, F_a/sqrt(d_a) is an isometry of the code with orthogonal syndrome ranges. Measure range and reverse each isometry; zero eigenvalue branches vanish. Completes recovery on errors' span (normalization appropriate to a physical channel). Pauli errors of weight <=t have products weight <=2t; if distance d>2t, each product is detectable and KL gives correction. This is why systematic arbitrary single-qubit errors, not just stochastic X/Z, can be corrected.
- Singleton bound, including degenerate codes: encode k logical qubits maximally entangled with reference R; correction of an erasure of any d-1 positions implies R is uncorrelated with that erased set (KL / isometric recovery gives factorization). Choose disjoint A,B of d-1 sites and rest C. Pure RABC, S(RA)=S(BC), S(RB)=S(AC). Independence gives S(R)+S(A)<=S(B)+S(C), and swap A,B; summing yields k=S(R)<=S(C)<=n-2(d-1). If n<2(d-1), divide into two sets each correctable, so both complementary sets could recover and clone; impossible for k>0. Thus one logical qubit correcting all single-qubit errors needs at least five physical qubits. A five-qubit code's existence also needs checking its actual generators and all fifteen distinct nonzero syndromes; see independent enumeration below.
- Cat ancilla parity: for check S=product local Pauli, prepare (|0^w>+|1^w>)/sqrt2. Local controlled check yields (|0^w>|psi>+|1^w>S|psi>)/sqrt2. X-basis eigenvalues x_i on ancillas then give data proportional to (I+(product x_i)S)|psi>. Summing over parities gives the projective measurement and preserves all coherence within an eigenspace. This doesn't prove fault-tolerant preparation or complete gadget criteria.
- Concatenation recursion: if effective failures obey p_{k+1}<=A p_k², induction yields p_k<=A^-1(Ap_0)^(2^k). For Ap_0<1 set 2^k>=ln(N/(A epsilon))/ln(1/(A p_0)) when the numerator positive to make union bound N p_k<=epsilon. With fixed gadget size l, overhead l^k polynomial in log(N/epsilon). This proves the consequence of the recursion, NOT the full threshold theorem (overlapping extended rectangles, local stochastic/system-bath noise and malignant fault analysis require proof).
- Magic T injection: data a|0>+b|1>, target (|0>+omega|1>)/sqrt2, omega=e^(i pi/4). CNOT data→target gives target outcomes 0: (a|0>+omega b|1>)/sqrt2; 1: (omega a|0>+b|1>)/sqrt2. Both chance 1/2, and applying S on data in outcome 1 yields global omega times T|psi>. For independently Z-flipped resource states in ideal 15-to-1 protocol with 4-bit syndrome given by XOR of 15 nonzero F2^4 columns, acceptance probability [1+15(1-2p)^8]/16 by character filter. Accepted signed parity moment [(1-2p)^15+15(1-2p)^7]/16. Logical error conditional on accept is half of one minus moment/acceptance. Small-p leading term 35p³: no weight-1 or 2 zero-syndrome pattern, and every unordered distinct pair gives a unique triple {a,b,a xor b}; 15*14/(2*3)=35. This is a derivation conditional on the code's ideal syndrome and parity model, not proof of the full logical circuit or experimental cultivation claims.
- Twirling: expand noise Kraus operators K_i=sum_P a_iP P. Conjugation by random Pauli multiplies each coefficient by sign(P,Q); distinct characters orthogonal, leaving Pauli channel with q_P=sum_i |a_iP|². Kraus trace preservation implies sum q_P=1. Entanglement fidelity on maximally mixed input =sum_i |Tr K_i/d|²=q_I, unchanged. Average gate fidelity for a channel depends linearly on q_I/entanglement fidelity, via Haar second moment [I+SWAP]/[d(d+1)]; averaging over conjugation leaves Haar average invariant even without using this formula. For coherent X overrotation sin²(theta/2) is twirled flip probability; coherent repeats accumulate angle L theta, independent twirled repeats give odd-error probability [1-(1-2p)^L]/2. No claim of universally smaller diamond error for arbitrary noise.
- Error mitigation: for q_i signed weights, choose i with |q_i|/gamma, return gamma sign(q_i) measurement; expectation sum q_i E_i equals target, magnitude <=gamma ||O||. Independent layer selections multiply weights and unbiased channels. If observable ±1, second moment exactly gamma_total², variance gamma_total²-E². For bounded independent variables in [-gamma_tot,gamma_tot], convex mgf (second derivative of log tilted mgf is variance <=gamma_tot²) gives E exp(t(X-E X))<=exp(t² gamma_tot²/2); optimize Chernoff and use both tails to obtain probability <=2exp(-N epsilon²/(2 gamma_tot²)), i.e. sufficient sample budget. Not a lower bound. Inverting depolarization with Bloch shrink f requires inverse Pauli coefficients q_I=(1+3/f)/4, q_X=q_Y=q_Z=(1-1/f)/4; solve sum=1 and nonidentity eigenvalues 1/f. Absolute sum (3-f)/(2f); at f=1 inverse identity, f=0 noninvertible.
- ZNE: weights are Lagrange polynomials evaluated at zero; polynomial reproduction proves sum w=1 and sum w c_j^k=0 for 1<=k<m. For independent ±1 means, exact variance sum w_j²(1-E_j²)/N_j. For nodes 1..m, weights (-1)^(j-1) binom(m,j); sum weights s^j=1-(1-s)^m by binomial theorem. The deterministic bias is -(1-s)^m. General curves require controlled expansion remainder; F01-F02 show why population exactness is not finite-shot exactness.

### Theorems that are still not independently established

Do NOT mark these proven just because their formulas are correct for the toy model or because a paper was cited. This is a non-exhaustive list of remaining proof obligations; individual omitted assumptions and additional claims in lessons still need line-by-line review.

- Universal finite gate-set universality (Clifford+T), Solovay-Kitaev, optimal two-qubit synthesis, Gottesman-Knill algorithmic complexity, model equivalences, MBQC/topological constructions.
- Grover multiple-mark lower bound, Simon and collision classical/quantum lower bounds beyond the steps above, amplitude estimation two-bin probability and optimality, Durr-Hoyer expected query analysis, all advanced walk search, backtracking, element-distinctness, triangle and graph-query bounds; Kuperberg, Hallgren, Regev, HHL and improved solvers, QSP/QSVT/qubitization, all optimal sparse simulation bounds, adiabatic theorem and its quantitative bounds, DQI, quantum SDP, quantum machine learning resource claims.
- BQP containments beyond definitions, general adversary theorem, total Boolean query polynomial equivalence, Forrelation, oracle separations, QMA-completeness, PostBQP=PP, Toda and sampling-hardness reductions, cryptographic assumptions and reductions, complexity separations (open claims remain open).
- General PPT sufficiency for 2x2/2x3, nontrivial PPT-bound-entangled constructions, distillation theorem, entanglement monotones and Wootters convex roof, entropic uncertainty with memory, SSA equality decomposition, HSW/LSD/BSST/Devetak coding theorems and additivity/nonadditivity, superactivation construction and Schumacher full typical coding theorem, general POVM Werner steering, robust self-testing and exact self-testing isometry, one-shot operational entropy theorems, channel capacities and resource-theory conversion results.
- Full fault-tolerance threshold proofs, Eastin-Knill group-theoretic no-go, Bravyi-König locality restrictions, asymptotically good qLDPC existence, arbitrary code distance proofs, lattice-surgery with noisy boundaries, quantitative mitigation lower bounds, device-specific resource and milestone figures.

Physical postulates (Born rule, unitary dynamics, tensor composition) are starting assumptions, not theorems from code. Scientific experiments, hardware claims and dates require primary-source evidence, not deductive proof. Computational complexity conjectures or genuinely open math cannot be independently proved as if known truths. No full-repo scientific sign-off until all relevant established claims have proofs or precisely identified external dependencies, facts have source checks and counterexamples are repaired.

## Independent five-qubit code enumeration

Read XZZXI, IXZZX, XIXZZ, ZXIXZ from src/lib/sims/five-qubit-code.ts:108. Convert each to binary masks x,z (Y sets both); symplectic commutation is popcount(xa AND zb)+popcount(za AND xb) modulo 2. Independent Python enumeration confirms pairwise commutation, 16 distinct products ignoring phase (independence excludes -I), and the 15 nonzero distinct single-error syndromes below. Hence no nonidentity weight-one or weight-two Pauli commutes with all checks: a weight-two Pauli is the product of two errors on different sites, whose syndromes XOR to nonzero. IIXYX commutes with all checks, is outside the 16 stabilizer labels, and has weight three. Distance exactly 3, dimension 2, and KL gives correction of every one-qubit error.

| Syndrome | Error |
|---|---|
| 0001 | XIIII |
| 0010 | IIZII |
| 0011 | IIIIX |
| 0100 | IIIIZ |
| 0101 | IZIII |
| 0110 | IIIXI |
| 0111 | IIIIY |
| 1000 | IXIII |
| 1001 | IIIZI |
| 1010 | ZIIII |
| 1011 | YIIII |
| 1100 | IIXII |
| 1101 | IYIII |
| 1110 | IIYII |
| 1111 | IIIYI |

## Per-lesson coverage register

Each row gives the built lesson, status, whether a selected core derivation exists in this report or its predecessor, whether the deterministic control sweep covered its exported generic lab, and whether the MDX literally mentions a theorem. A core derivation does not certify the whole lesson. HOLD = not certified; FIX = concrete finding. This inventory makes the remaining proof work visible; it is neither a complete theorem extraction nor a substitute for independent review. A yes in the last column is only a keyword flag.

| Lesson | Status | Core derivation | Probe tuples | Theorem keyword |
|---|---|---|---:|---|
| [binary](../src/content/stops/binary.mdx) | HOLD | prior | 1 | — |
| [powers-and-logs](../src/content/stops/powers-and-logs.mdx) | HOLD | prior | 1 | — |
| [probability](../src/content/stops/probability.mdx) | HOLD | prior | 1 | — |
| [stochastic-matrices](../src/content/stops/stochastic-matrices.mdx) | HOLD | prior | 1 | — |
| [trigonometry](../src/content/stops/trigonometry.mdx) | HOLD | prior | 2 | — |
| [complex-numbers](../src/content/stops/complex-numbers.mdx) | HOLD | prior | 1 | — |
| [euler-formula](../src/content/stops/euler-formula.mdx) | HOLD | prior | 1 | — |
| [roots-of-unity](../src/content/stops/roots-of-unity.mdx) | HOLD | prior | 1 | — |
| [vectors](../src/content/stops/vectors.mdx) | HOLD | prior | 1 | — |
| [vector-spaces](../src/content/stops/vector-spaces.mdx) | HOLD | prior | 1 | — |
| [dirac-notation](../src/content/stops/dirac-notation.mdx) | HOLD | prior | 1 | — |
| [inner-product](../src/content/stops/inner-product.mdx) | HOLD | prior | 1 | — |
| [outer-product](../src/content/stops/outer-product.mdx) | HOLD | prior | 4 | — |
| [matrices](../src/content/stops/matrices.mdx) | HOLD | prior | 1 | — |
| [linear-maps](../src/content/stops/linear-maps.mdx) | HOLD | prior | 1 | — |
| [conjugate-transpose](../src/content/stops/conjugate-transpose.mdx) | HOLD | prior | 1 | — |
| [eigen](../src/content/stops/eigen.mdx) | HOLD | prior | 1 | yes |
| [unitary-matrices](../src/content/stops/unitary-matrices.mdx) | HOLD | prior | 1 | — |
| [hermitian-matrices](../src/content/stops/hermitian-matrices.mdx) | HOLD | prior | 1 | — |
| [projectors](../src/content/stops/projectors.mdx) | HOLD | prior | 1 | — |
| [spectral-theorem](../src/content/stops/spectral-theorem.mdx) | HOLD | prior | 1 | yes |
| [matrix-functions](../src/content/stops/matrix-functions.mdx) | HOLD | prior | 1 | — |
| [commutators](../src/content/stops/commutators.mdx) | HOLD | prior | 1 | — |
| [trace](../src/content/stops/trace.mdx) | HOLD | prior | 1 | — |
| [tensor-product](../src/content/stops/tensor-product.mdx) | HOLD | prior | 1 | — |
| [positive-matrices](../src/content/stops/positive-matrices.mdx) | HOLD | prior | 1 | — |
| [svd-polar](../src/content/stops/svd-polar.mdx) | HOLD | prior | 1 | yes |
| [matrix-norms](../src/content/stops/matrix-norms.mdx) | HOLD | prior | 1 | — |
| [spherical-coordinates](../src/content/stops/spherical-coordinates.mdx) | HOLD | prior | 1 | — |
| [su2](../src/content/stops/su2.mdx) | HOLD | prior | 1 | — |
| [modular-arithmetic](../src/content/stops/modular-arithmetic.mdx) | HOLD | prior | 1 | — |
| [groups](../src/content/stops/groups.mdx) | HOLD | prior | 512 | — |
| [gf2](../src/content/stops/gf2.mdx) | HOLD | prior | 1 | — |
| [continued-fractions](../src/content/stops/continued-fractions.mdx) | HOLD | prior, new/partial | 1 | yes |
| [discrete-fourier](../src/content/stops/discrete-fourier.mdx) | HOLD | prior | 1 | — |
| [big-o](../src/content/stops/big-o.mdx) | HOLD | prior | 1 | — |
| [derivatives](../src/content/stops/derivatives.mdx) | HOLD | prior | 2 | — |
| [calculus-odes](../src/content/stops/calculus-odes.mdx) | HOLD | prior | 1 | — |
| [numerical-optimization](../src/content/stops/numerical-optimization.mdx) | HOLD | prior | 2 | — |
| [statistics](../src/content/stops/statistics.mdx) | HOLD | prior | 3 | — |
| [probabilistic-bits](../src/content/stops/probabilistic-bits.mdx) | HOLD | — | — | — |
| [double-slit](../src/content/stops/double-slit.mdx) | HOLD | — | — | — |
| [qubit](../src/content/stops/qubit.mdx) | HOLD | — | — | yes |
| [superposition](../src/content/stops/superposition.mdx) | HOLD | — | — | — |
| [measurement](../src/content/stops/measurement.mdx) | HOLD | — | — | — |
| [quantum-random](../src/content/stops/quantum-random.mdx) | HOLD | — | — | — |
| [polarization](../src/content/stops/polarization.mdx) | HOLD | — | — | — |
| [stern-gerlach](../src/content/stops/stern-gerlach.mdx) | HOLD | — | — | — |
| [bloch](../src/content/stops/bloch.mdx) | HOLD | prior | — | — |
| [phase](../src/content/stops/phase.mdx) | HOLD | prior | — | — |
| [interference](../src/content/stops/interference.mdx) | HOLD | prior | — | — |
| [bases](../src/content/stops/bases.mdx) | HOLD | prior | — | — |
| [mach-zehnder](../src/content/stops/mach-zehnder.mdx) | HOLD | — | — | — |
| [bomb-tester](../src/content/stops/bomb-tester.mdx) | HOLD | — | — | — |
| [quantum-zeno](../src/content/stops/quantum-zeno.mdx) | HOLD | — | — | — |
| [multi-qubit](../src/content/stops/multi-qubit.mdx) | HOLD | — | — | — |
| [partial-measurement](../src/content/stops/partial-measurement.mdx) | HOLD | prior | — | — |
| [entanglement](../src/content/stops/entanglement.mdx) | HOLD | — | — | — |
| [epr](../src/content/stops/epr.mdx) | HOLD | — | — | — |
| [bell-test](../src/content/stops/bell-test.mdx) | HOLD | prior | — | — |
| [ghz-w](../src/content/stops/ghz-w.mdx) | FIX F08 | new/partial | — | — |
| [ghz-paradox](../src/content/stops/ghz-paradox.mdx) | HOLD | prior | — | — |
| [contextuality](../src/content/stops/contextuality.mdx) | HOLD | — | — | yes |
| [no-signaling](../src/content/stops/no-signaling.mdx) | HOLD | prior | — | yes |
| [no-cloning](../src/content/stops/no-cloning.mdx) | HOLD | prior | — | yes |
| [state-discrimination](../src/content/stops/state-discrimination.mdx) | HOLD | new/partial | — | yes |
| [postulates](../src/content/stops/postulates.mdx) | HOLD | — | — | — |
| [observables](../src/content/stops/observables.mdx) | HOLD | prior | — | yes |
| [expectation-values](../src/content/stops/expectation-values.mdx) | HOLD | prior | — | — |
| [uncertainty](../src/content/stops/uncertainty.mdx) | HOLD | — | — | — |
| [time-evolution](../src/content/stops/time-evolution.mdx) | HOLD | prior | — | — |
| [pictures](../src/content/stops/pictures.mdx) | HOLD | prior | — | — |
| [mixed-states](../src/content/stops/mixed-states.mdx) | HOLD | prior | — | — |
| [density-matrix](../src/content/stops/density-matrix.mdx) | HOLD | prior | — | yes |
| [noise-channels](../src/content/stops/noise-channels.mdx) | HOLD | — | — | — |
| [decoherence](../src/content/stops/decoherence.mdx) | HOLD | — | — | — |
| [qudits](../src/content/stops/qudits.mdx) | HOLD | — | — | — |
| [measurement-problem](../src/content/stops/measurement-problem.mdx) | HOLD | — | — | — |
| [interpretations](../src/content/stops/interpretations.mdx) | HOLD | — | — | — |
| [partial-trace](../src/content/stops/partial-trace.mdx) | HOLD | prior | — | — |
| [schmidt](../src/content/stops/schmidt.mdx) | HOLD | prior | — | — |
| [purification](../src/content/stops/purification.mdx) | HOLD | prior, new/partial | — | — |
| [entanglement-entropy](../src/content/stops/entanglement-entropy.mdx) | HOLD | prior | — | yes |
| [separability](../src/content/stops/separability.mdx) | HOLD | new/partial | — | — |
| [monogamy](../src/content/stops/monogamy.mdx) | HOLD | — | — | — |
| [locc](../src/content/stops/locc.mdx) | HOLD | — | — | yes |
| [povm](../src/content/stops/povm.mdx) | HOLD | prior | — | yes |
| [channels](../src/content/stops/channels.mdx) | HOLD | prior | — | — |
| [channel-representations](../src/content/stops/channel-representations.mdx) | HOLD | prior | — | — |
| [distance-measures](../src/content/stops/distance-measures.mdx) | HOLD | new/partial | — | yes |
| [tomography](../src/content/stops/tomography.mdx) | HOLD | prior | — | — |
| [classical-gates](../src/content/stops/classical-gates.mdx) | HOLD | prior | 20 | — |
| [gates](../src/content/stops/gates.mdx) | HOLD | prior | 36 | — |
| [pauli](../src/content/stops/pauli.mdx) | HOLD | prior | 36 | — |
| [hadamard](../src/content/stops/hadamard.mdx) | HOLD | prior | — | — |
| [phase-gates](../src/content/stops/phase-gates.mdx) | HOLD | prior | 216 | — |
| [rotations](../src/content/stops/rotations.mdx) | HOLD | prior | 180 | — |
| [single-qubit-unitary](../src/content/stops/single-qubit-unitary.mdx) | HOLD | prior | 17496 | — |
| [shots](../src/content/stops/shots.mdx) | HOLD | — | 9 | — |
| [cnot](../src/content/stops/cnot.mdx) | HOLD | prior | 24 | — |
| [circuits](../src/content/stops/circuits.mdx) | HOLD | prior | 12 | — |
| [bell-states](../src/content/stops/bell-states.mdx) | HOLD | prior | 16 | — |
| [controlled-gates](../src/content/stops/controlled-gates.mdx) | HOLD | prior | 5184 | — |
| [toffoli](../src/content/stops/toffoli.mdx) | HOLD | prior | 16 | — |
| [fredkin](../src/content/stops/fredkin.mdx) | HOLD | prior | 24 | — |
| [multi-controlled](../src/content/stops/multi-controlled.mdx) | HOLD | prior | 54 | — |
| [two-qubit-gates](../src/content/stops/two-qubit-gates.mdx) | HOLD | — | 1792 | — |
| [circuit-identities](../src/content/stops/circuit-identities.mdx) | HOLD | prior | 80 | — |
| [phase-kickback](../src/content/stops/phase-kickback.mdx) | HOLD | prior | 32 | — |
| [mid-circuit](../src/content/stops/mid-circuit.mdx) | HOLD | — | 12 | — |
| [deferred-measurement](../src/content/stops/deferred-measurement.mdx) | HOLD | prior | 24 | — |
| [parity-measurement](../src/content/stops/parity-measurement.mdx) | HOLD | prior, new/partial | 32 | — |
| [hadamard-test](../src/content/stops/hadamard-test.mdx) | HOLD | prior | 120 | — |
| [swap-test](../src/content/stops/swap-test.mdx) | HOLD | new/partial | 140 | — |
| [reversible](../src/content/stops/reversible.mdx) | HOLD | — | 64 | — |
| [oracles](../src/content/stops/oracles.mdx) | HOLD | prior | 90 | — |
| [quantum-parallelism](../src/content/stops/quantum-parallelism.mdx) | HOLD | prior | 54 | — |
| [ancillas](../src/content/stops/ancillas.mdx) | HOLD | — | 540 | — |
| [uncomputation](../src/content/stops/uncomputation.mdx) | HOLD | prior | 2 | — |
| [quantum-arithmetic](../src/content/stops/quantum-arithmetic.mdx) | HOLD | — | 96 | — |
| [universal](../src/content/stops/universal.mdx) | HOLD | — | 36 | — |
| [pauli-strings](../src/content/stops/pauli-strings.mdx) | HOLD | prior | 64 | — |
| [pauli-rotations](../src/content/stops/pauli-rotations.mdx) | HOLD | prior | 180 | — |
| [clifford-group](../src/content/stops/clifford-group.mdx) | HOLD | prior | 150 | — |
| [clifford-t](../src/content/stops/clifford-t.mdx) | HOLD | — | 24 | — |
| [circuit-cost](../src/content/stops/circuit-cost.mdx) | HOLD | — | 6 | — |
| [native-gates](../src/content/stops/native-gates.mdx) | HOLD | — | 2592 | — |
| [transpilation](../src/content/stops/transpilation.mdx) | HOLD | — | 12 | — |
| [circuit-languages](../src/content/stops/circuit-languages.mdx) | HOLD | — | 16 | — |
| [classical-simulation](../src/content/stops/classical-simulation.mdx) | HOLD | prior | 25 | — |
| [decomposition](../src/content/stops/decomposition.mdx) | HOLD | prior | 72 | — |
| [two-qubit-synthesis](../src/content/stops/two-qubit-synthesis.mdx) | HOLD | — | 1620 | — |
| [qubit-routing](../src/content/stops/qubit-routing.mdx) | HOLD | — | 240 | — |
| [stabilizer-states](../src/content/stops/stabilizer-states.mdx) | HOLD | prior | 24 | — |
| [gottesman-knill](../src/content/stops/gottesman-knill.mdx) | HOLD | — | 48 | yes |
| [solovay-kitaev](../src/content/stops/solovay-kitaev.mdx) | HOLD | — | — | yes |
| [gate-teleportation](../src/content/stops/gate-teleportation.mdx) | HOLD | — | 10 | — |
| [zx-calculus](../src/content/stops/zx-calculus.mdx) | HOLD | — | 320 | — |
| [qtm](../src/content/stops/qtm.mdx) | HOLD | — | 48 | — |
| [mbqc](../src/content/stops/mbqc.mdx) | HOLD | — | 640 | — |
| [adiabatic](../src/content/stops/adiabatic.mdx) | HOLD | — | 5 | — |
| [topological-model](../src/content/stops/topological-model.mdx) | HOLD | — | 20 | — |
| [cv-model](../src/content/stops/cv-model.mdx) | HOLD | — | 64 | — |
| [deutsch](../src/content/stops/deutsch.mdx) | HOLD | new/partial | 4 | — |
| [deutsch-jozsa](../src/content/stops/deutsch-jozsa.mdx) | HOLD | prior, new/partial | 15 | — |
| [bernstein-vazirani](../src/content/stops/bernstein-vazirani.mdx) | HOLD | prior, new/partial | 8 | — |
| [simon](../src/content/stops/simon.mdx) | HOLD | prior, new/partial | 7 | — |
| [hidden-shift](../src/content/stops/hidden-shift.mdx) | HOLD | — | 4 | — |
| [qft](../src/content/stops/qft.mdx) | HOLD | prior | 24 | — |
| [phase-estimation](../src/content/stops/phase-estimation.mdx) | HOLD | new/partial | 20 | — |
| [iterative-qpe](../src/content/stops/iterative-qpe.mdx) | HOLD | new/partial | 20 | — |
| [order-finding](../src/content/stops/order-finding.mdx) | HOLD (shared helper F07 only where called) | new/partial | 36 | — |
| [shor](../src/content/stops/shor.mdx) | HOLD (shared helper F07 only where called) | new/partial | 32 | — |
| [discrete-log](../src/content/stops/discrete-log.mdx) | HOLD | — | 9 | — |
| [abelian-hsp](../src/content/stops/abelian-hsp.mdx) | HOLD | new/partial | 18 | — |
| [non-abelian-hsp](../src/content/stops/non-abelian-hsp.mdx) | HOLD | — | 4 | — |
| [kuperberg](../src/content/stops/kuperberg.mdx) | HOLD | — | 64 | — |
| [pell-number-fields](../src/content/stops/pell-number-fields.mdx) | HOLD | — | 24 | — |
| [regev-factoring](../src/content/stops/regev-factoring.mdx) | HOLD | — | 27 | — |
| [grover](../src/content/stops/grover.mdx) | HOLD | prior, new/partial | 72 | — |
| [amplitude-amplification](../src/content/stops/amplitude-amplification.mdx) | HOLD | prior, new/partial | 42 | — |
| [quantum-counting](../src/content/stops/quantum-counting.mdx) | HOLD | — | 18 | — |
| [amplitude-estimation](../src/content/stops/amplitude-estimation.mdx) | HOLD | — | 72 | — |
| [minimum-finding](../src/content/stops/minimum-finding.mdx) | HOLD | — | 40 | — |
| [collision-finding](../src/content/stops/collision-finding.mdx) | HOLD | new/partial | 20 | — |
| [backtracking](../src/content/stops/backtracking.mdx) | HOLD | — | 16 | — |
| [quantum-walks](../src/content/stops/quantum-walks.mdx) | HOLD | new/partial | 28 | yes |
| [ctqw](../src/content/stops/ctqw.mdx) | HOLD | new/partial | 60 | — |
| [spatial-search](../src/content/stops/spatial-search.mdx) | HOLD | — | 648 | — |
| [glued-trees](../src/content/stops/glued-trees.mdx) | HOLD | — | 28 | — |
| [szegedy-walk](../src/content/stops/szegedy-walk.mdx) | HOLD | — | 25 | — |
| [element-distinctness](../src/content/stops/element-distinctness.mdx) | HOLD | — | 15 | — |
| [triangle-finding](../src/content/stops/triangle-finding.mdx) | HOLD | — | 80 | — |
| [nand-tree](../src/content/stops/nand-tree.mdx) | HOLD | — | 64 | — |
| [graph-queries](../src/content/stops/graph-queries.mdx) | HOLD | — | 48 | — |
| [simulation](../src/content/stops/simulation.mdx) | HOLD | — | 80 | — |
| [analog-simulation](../src/content/stops/analog-simulation.mdx) | HOLD | — | 80 | — |
| [trotter](../src/content/stops/trotter.mdx) | HOLD | new/partial | 48 | — |
| [qdrift](../src/content/stops/qdrift.mdx) | HOLD | new/partial | 5040 | — |
| [lcu](../src/content/stops/lcu.mdx) | HOLD | new/partial | 25 | — |
| [block-encoding](../src/content/stops/block-encoding.mdx) | HOLD | new/partial | 64 | — |
| [qsp](../src/content/stops/qsp.mdx) | HOLD | — | 100 | — |
| [qubitization](../src/content/stops/qubitization.mdx) | HOLD | — | 25 | — |
| [qsvt](../src/content/stops/qsvt.mdx) | HOLD | — | 240 | — |
| [fermion-mapping](../src/content/stops/fermion-mapping.mdx) | HOLD | — | 48 | — |
| [electronic-structure](../src/content/stops/electronic-structure.mdx) | HOLD | — | 24 | — |
| [ground-state-prep](../src/content/stops/ground-state-prep.mdx) | HOLD | — | 48 | — |
| [early-ft-qpe](../src/content/stops/early-ft-qpe.mdx) | HOLD | — | 40 | — |
| [femoco](../src/content/stops/femoco.mdx) | HOLD | — | 9 | — |
| [condensed-matter](../src/content/stops/condensed-matter.mdx) | HOLD | — | 20 | — |
| [lattice-gauge](../src/content/stops/lattice-gauge.mdx) | HOLD | — | 8 | — |
| [gibbs-sampling](../src/content/stops/gibbs-sampling.mdx) | HOLD | — | 90 | — |
| [hamiltonian-learning](../src/content/stops/hamiltonian-learning.mdx) | HOLD | — | 48 | — |
| [hhl](../src/content/stops/hhl.mdx) | HOLD | — | 12 | — |
| [linear-solvers](../src/content/stops/linear-solvers.mdx) | HOLD | — | 112 | — |
| [differential-equations](../src/content/stops/differential-equations.mdx) | HOLD | — | 15 | — |
| [gradient-estimation](../src/content/stops/gradient-estimation.mdx) | HOLD | — | 16 | — |
| [adiabatic-optimization](../src/content/stops/adiabatic-optimization.mdx) | HOLD | — | 20 | yes |
| [qaoa](../src/content/stops/qaoa.mdx) | HOLD | — | 36 | — |
| [qaoa-variants](../src/content/stops/qaoa-variants.mdx) | HOLD | — | 8 | — |
| [dqi](../src/content/stops/dqi.mdx) | HOLD | — | 12 | — |
| [sdp-solvers](../src/content/stops/sdp-solvers.mdx) | HOLD | — | 20 | — |
| [variational](../src/content/stops/variational.mdx) | HOLD | — | 20 | — |
| [ansatz](../src/content/stops/ansatz.mdx) | HOLD | — | 12 | — |
| [parameter-shift](../src/content/stops/parameter-shift.mdx) | HOLD | new/partial | 7 | — |
| [vqe](../src/content/stops/vqe.mdx) | HOLD | new/partial | 160 | — |
| [adapt-vqe](../src/content/stops/adapt-vqe.mdx) | HOLD | — | 5 | — |
| [vqd](../src/content/stops/vqd.mdx) | HOLD | new/partial | 25 | — |
| [imaginary-time](../src/content/stops/imaginary-time.mdx) | HOLD | new/partial | 25 | — |
| [subspace-methods](../src/content/stops/subspace-methods.mdx) | HOLD | new/partial | 5 | — |
| [barren-plateaus](../src/content/stops/barren-plateaus.mdx) | HOLD | — | 9 | yes |
| [data-encoding](../src/content/stops/data-encoding.mdx) | HOLD | — | 6 | — |
| [quantum-kernels](../src/content/stops/quantum-kernels.mdx) | HOLD | new/partial | 25 | — |
| [qnn](../src/content/stops/qnn.mdx) | HOLD | — | 50 | — |
| [quantum-generative](../src/content/stops/quantum-generative.mdx) | HOLD | — | 35 | — |
| [qpca](../src/content/stops/qpca.mdx) | HOLD | — | 160 | — |
| [recommendation](../src/content/stops/recommendation.mdx) | HOLD | — | 5 | — |
| [tda](../src/content/stops/tda.mdx) | HOLD | — | 3 | — |
| [classical-shadows](../src/content/stops/classical-shadows.mdx) | HOLD | new/partial | 18 | — |
| [quantum-data-advantage](../src/content/stops/quantum-data-advantage.mdx) | HOLD | new/partial | 5 | — |
| [mc-speedup](../src/content/stops/mc-speedup.mdx) | HOLD | — | 112 | — |
| [option-pricing](../src/content/stops/option-pricing.mdx) | HOLD | — | 20 | — |
| [markov-speedup](../src/content/stops/markov-speedup.mdx) | HOLD | — | 25 | — |
| [rcs](../src/content/stops/rcs.mdx) | HOLD | — | 20 | — |
| [xeb](../src/content/stops/xeb.mdx) | HOLD | new/partial | 25 | — |
| [boson-sampling](../src/content/stops/boson-sampling.mdx) | HOLD | — | 12 | — |
| [gbs](../src/content/stops/gbs.mdx) | HOLD | — | 18 | — |
| [iqp](../src/content/stops/iqp.mdx) | HOLD | — | 32 | — |
| [otoc-echoes](../src/content/stops/otoc-echoes.mdx) | HOLD | — | 5 | — |
| [simon-attacks](../src/content/stops/simon-attacks.mdx) | HOLD | — | 7 | — |
| [state-prep](../src/content/stops/state-prep.mdx) | HOLD | — | 6 | — |
| [qram](../src/content/stops/qram.mdx) | HOLD | — | 25 | — |
| [jones-polynomial](../src/content/stops/jones-polynomial.mdx) | HOLD | — | 35 | — |
| [complexity-basics](../src/content/stops/complexity-basics.mdx) | HOLD | — | 1 | — |
| [speedup-types](../src/content/stops/speedup-types.mdx) | HOLD | — | 16 | yes |
| [extended-church-turing](../src/content/stops/extended-church-turing.mdx) | HOLD | — | 10 | — |
| [limits](../src/content/stops/limits.mdx) | HOLD | — | 12 | — |
| [query-model](../src/content/stops/query-model.mdx) | HOLD | — | 12 | — |
| [bqp](../src/content/stops/bqp.mdx) | HOLD | — | 42 | — |
| [bqp-vs-np](../src/content/stops/bqp-vs-np.mdx) | HOLD | — | 4 | yes |
| [bbbv](../src/content/stops/bbbv.mdx) | HOLD | new/partial | 20 | — |
| [polynomial-method](../src/content/stops/polynomial-method.mdx) | HOLD | new/partial | 5 | — |
| [adversary-method](../src/content/stops/adversary-method.mdx) | HOLD | — | 8 | — |
| [speedup-needs-structure](../src/content/stops/speedup-needs-structure.mdx) | HOLD | — | 12 | — |
| [oracle-separations](../src/content/stops/oracle-separations.mdx) | HOLD | — | 20 | — |
| [forrelation](../src/content/stops/forrelation.mdx) | HOLD | — | 6 | — |
| [model-equivalence](../src/content/stops/model-equivalence.mdx) | HOLD | — | 8 | — |
| [bqp-complete](../src/content/stops/bqp-complete.mdx) | HOLD | — | 5 | — |
| [dqc1](../src/content/stops/dqc1.mdx) | HOLD | new/partial | 16 | — |
| [qma](../src/content/stops/qma.mdx) | HOLD | — | 8 | — |
| [local-hamiltonian](../src/content/stops/local-hamiltonian.mdx) | HOLD | — | 15 | yes |
| [postbqp](../src/content/stops/postbqp.mdx) | HOLD | — | 12 | yes |
| [supremacy-arguments](../src/content/stops/supremacy-arguments.mdx) | HOLD | — | 3 | yes |
| [proofs-of-quantumness](../src/content/stops/proofs-of-quantumness.mdx) | HOLD | — | 8 | — |
| [verification](../src/content/stops/verification.mdx) | HOLD | — | 16 | — |
| [dequantization](../src/content/stops/dequantization.mdx) | HOLD | — | 9 | — |
| [noise-limits](../src/content/stops/noise-limits.mdx) | HOLD | — | 16 | yes |
| [no-fast-forwarding](../src/content/stops/no-fast-forwarding.mdx) | HOLD | — | 6 | yes |
| [fine-print](../src/content/stops/fine-print.mdx) | HOLD | — | 60 | — |
| [proving-advantage](../src/content/stops/proving-advantage.mdx) | HOLD | — | 12 | — |
| [no-go-theorems](../src/content/stops/no-go-theorems.mdx) | HOLD | — | 4 | — |
| [hypothesis-testing](../src/content/stops/hypothesis-testing.mdx) | HOLD | — | 12 | — |
| [shannon-entropy](../src/content/stops/shannon-entropy.mdx) | HOLD | new/partial | 28 | yes |
| [von-neumann-entropy](../src/content/stops/von-neumann-entropy.mdx) | HOLD | new/partial | 15 | — |
| [entropy-family](../src/content/stops/entropy-family.mdx) | HOLD | — | 5 | yes |
| [strong-subadditivity](../src/content/stops/strong-subadditivity.mdx) | HOLD | new/partial | 25 | yes |
| [data-processing](../src/content/stops/data-processing.mdx) | HOLD | new/partial | 6 | — |
| [one-shot-entropies](../src/content/stops/one-shot-entropies.mdx) | HOLD | — | 5 | — |
| [entropic-uncertainty](../src/content/stops/entropic-uncertainty.mdx) | HOLD | — | 5 | — |
| [open-systems](../src/content/stops/open-systems.mdx) | HOLD | — | 20 | — |
| [holevo-bound](../src/content/stops/holevo-bound.mdx) | HOLD | new/partial | 5 | yes |
| [random-access-codes](../src/content/stops/random-access-codes.mdx) | HOLD | — | 8 | — |
| [schumacher](../src/content/stops/schumacher.mdx) | HOLD | — | 15 | yes |
| [classical-capacity](../src/content/stops/classical-capacity.mdx) | HOLD | — | 5 | yes |
| [quantum-capacity](../src/content/stops/quantum-capacity.mdx) | HOLD | — | 20 | yes |
| [ea-capacity](../src/content/stops/ea-capacity.mdx) | HOLD | — | 24 | yes |
| [private-capacity](../src/content/stops/private-capacity.mdx) | HOLD | — | 5 | — |
| [superactivation](../src/content/stops/superactivation.mdx) | HOLD | — | 3 | yes |
| [entanglement-measures](../src/content/stops/entanglement-measures.mdx) | HOLD | new/partial | 12 | yes |
| [entanglement-distillation](../src/content/stops/entanglement-distillation.mdx) | HOLD | — | 6 | — |
| [bound-entanglement](../src/content/stops/bound-entanglement.mdx) | HOLD | — | 2 | yes |
| [tsirelson](../src/content/stops/tsirelson.mdx) | HOLD | — | 35 | yes |
| [steering](../src/content/stops/steering.mdx) | FIX F06 | new/partial | 32 | — |
| [self-testing](../src/content/stops/self-testing.mdx) | HOLD | — | 5 | yes |
| [discord](../src/content/stops/discord.mdx) | HOLD | — | 10 | — |
| [resource-theories](../src/content/stops/resource-theories.mdx) | HOLD | — | 16 | — |
| [coherence-resource](../src/content/stops/coherence-resource.mdx) | HOLD | — | 20 | — |
| [magic](../src/content/stops/magic.mdx) | HOLD | — | 6 | yes |
| [quantum-thermo](../src/content/stops/quantum-thermo.mdx) | FIX F05 | new/partial | 45 | — |
| [process-tomography](../src/content/stops/process-tomography.mdx) | HOLD | — | 10 | — |
| [gate-set-tomography](../src/content/stops/gate-set-tomography.mdx) | HOLD | — | 15 | — |
| [randomized-benchmarking](../src/content/stops/randomized-benchmarking.mdx) | HOLD | — | 48 | — |
| [certification](../src/content/stops/certification.mdx) | HOLD | — | 5 | — |
| [crypto-basics](../src/content/stops/crypto-basics.mdx) | HOLD | new/partial | 1 | — |
| [teleportation](../src/content/stops/teleportation.mdx) | HOLD | new/partial | 24 | — |
| [superdense](../src/content/stops/superdense.mdx) | HOLD | new/partial | 24 | yes |
| [quantum-one-time-pad](../src/content/stops/quantum-one-time-pad.mdx) | HOLD | new/partial | 12 | — |
| [blind-qc](../src/content/stops/blind-qc.mdx) | HOLD | — | 64 | — |
| [grover-symmetric](../src/content/stops/grover-symmetric.mdx) | HOLD | — | 210 | — |
| [t1-t2](../src/content/stops/t1-t2.mdx) | HOLD | — | 72 | — |
| [noise-sources](../src/content/stops/noise-sources.mdx) | HOLD | — | 20 | — |
| [qubit-control](../src/content/stops/qubit-control.mdx) | HOLD | — | 288 | — |
| [readout](../src/content/stops/readout.mdx) | HOLD | — | 21 | — |
| [connectivity](../src/content/stops/connectivity.mdx) | HOLD | — | 432 | — |
| [neutral-atoms](../src/content/stops/neutral-atoms.mdx) | HOLD | — | 10 | — |
| [photonic](../src/content/stops/photonic.mdx) | HOLD | — | 175 | — |
| [annealing](../src/content/stops/annealing.mdx) | HOLD | — | 1 | — |
| [nisq](../src/content/stops/nisq.mdx) | HOLD | — | 80 | — |
| [error-mitigation](../src/content/stops/error-mitigation.mdx) | FIX F03, F04 | new/partial | 30 | yes |
| [classical-codes](../src/content/stops/classical-codes.mdx) | HOLD | — | 3 | — |
| [error-correction](../src/content/stops/error-correction.mdx) | HOLD | — | 66 | — |
| [physical-vs-logical](../src/content/stops/physical-vs-logical.mdx) | HOLD | — | 24 | — |
| [repetition-code](../src/content/stops/repetition-code.mdx) | HOLD | — | 144 | — |
| [syndrome](../src/content/stops/syndrome.mdx) | HOLD | — | 42 | — |
| [code-distance](../src/content/stops/code-distance.mdx) | HOLD | new/partial | 9 | yes |
| [error-discretization](../src/content/stops/error-discretization.mdx) | HOLD | new/partial | 96 | yes |
| [shor-code](../src/content/stops/shor-code.mdx) | HOLD | — | 168 | — |
| [steane-code](../src/content/stops/steane-code.mdx) | HOLD | — | 6 | — |
| [stabilizers](../src/content/stops/stabilizers.mdx) | HOLD | new/partial | 30 | — |
| [five-qubit-code](../src/content/stops/five-qubit-code.mdx) | HOLD | new/partial | 6 | — |
| [css-codes](../src/content/stops/css-codes.mdx) | HOLD | new/partial | 7 | yes |
| [subsystem-codes](../src/content/stops/subsystem-codes.mdx) | HOLD | — | 28 | — |
| [surface-code](../src/content/stops/surface-code.mdx) | HOLD | — | 27 | — |
| [threshold](../src/content/stops/threshold.mdx) | HOLD | — | 7 | yes |
| [concatenated-codes](../src/content/stops/concatenated-codes.mdx) | HOLD | new/partial | 30 | yes |
| [fault-tolerance](../src/content/stops/fault-tolerance.mdx) | HOLD | new/partial | 84 | yes |
| [transversal-gates](../src/content/stops/transversal-gates.mdx) | HOLD | — | 27 | yes |
| [lattice-surgery](../src/content/stops/lattice-surgery.mdx) | HOLD | — | 16 | — |
| [magic-states](../src/content/stops/magic-states.mdx) | HOLD | new/partial | 28 | yes |
| [color-codes](../src/content/stops/color-codes.mdx) | HOLD | — | 12 | yes |
| [qldpc](../src/content/stops/qldpc.mdx) | HOLD | — | 6 | — |
| [logical-qubits](../src/content/stops/logical-qubits.mdx) | HOLD | — | 135 | — |
| [error-suppression](../src/content/stops/error-suppression.mdx) | HOLD | — | 63 | yes |
| [zne](../src/content/stops/zne.mdx) | FIX F01, F02, F09 | new/partial | 144 | — |
| [pec](../src/content/stops/pec.mdx) | FIX F04 | new/partial | 120 | — |
| [twirling](../src/content/stops/twirling.mdx) | HOLD | new/partial | 56 | yes |
| [mitigation-zoo](../src/content/stops/mitigation-zoo.mdx) | HOLD | — | 48 | — |
| [mitigation-limits](../src/content/stops/mitigation-limits.mdx) | FIX F03, F04 | new/partial | 48 | yes |
| [ft-algorithm-demos](../src/content/stops/ft-algorithm-demos.mdx) | HOLD | — | 20 | — |
| [advantage](../src/content/stops/advantage.mdx) | HOLD | — | 24 | — |

## Reproducibility: additional invariant probe

Run from repository root as an ES module using Node 24. This only checks shape, norms, finite probabilities, conditional probabilities and obviously invalid output strings, not all returned numerical values. A text field with no finite option list uses its starting value. The three kinds of input rejection/intentional undefined output noted above were manually classified.

```js
import {readdirSync, readFileSync} from 'node:fs';
import {runMathLab} from './src/lib/sims/math-lab.ts';
const ids=readdirSync('src/content/stops').filter(x=>x.endsWith('.mdx')).map(x=>x.slice(0,-4));
let total=0,labCount=0,mathCount=0,stateCount=0,distCount=0, skipped=0, mathText=0;
const errors=[], missing=[], cases={};
function check(v,msg){if(!v)throw Error(msg)}
for(const id of ids){
 let mod; try{mod=await import('./src/lib/sims/'+id+'.ts');} catch(e){missing.push([id,e.message]);continue;}
 for(const key of ['lab','mathLab']){
  const L=mod[key]; if(!L||!Array.isArray(L.controls)||typeof L.run!=='function')continue;
  key==='lab'?labCount++:mathCount++;
  const opts=L.controls.map(c=>c.options?.map(o=>o.value)??[c.initial]); if(key==='mathLab'&&L.controls.some(c=>!c.options))mathText++;
  const count=opts.reduce((a,b)=>a*b.length,1);if(count>50000){skipped++;errors.push({id,key,count,detail:'too large'});continue}
  function* combinations(i=0,v={}){if(i===opts.length){yield v;return}for(const x of opts[i])yield*combinations(i+1,{...v,[L.controls[i].key]:x})}
  let n=0;
  for(const v of combinations()) {
    total++;n++;
    try{
      const rows=key==='lab'?L.run(v):runMathLab(L,v);
      check(rows.length,'empty result');
      if(key==='mathLab'){for(const row of rows)check(!/(^|[^a-z])(?:NaN|undefined)([^a-z]|$)/.test(row.value),'invalid result: '+row.label+' '+row.value);continue}
      for(const s of rows){
        if(s.state){stateCount++;let sum=s.state.reduce((t,z)=>t+z.re*z.re+z.im*z.im,0);check(Number.isFinite(sum)&&Math.abs(sum-1)<=1e-8,'bad state norm '+sum+' '+s.title);}
        if(s.distribution){distCount++;const {p,labels}=s.distribution;check(p.length===labels.length,'labels mismatch '+s.title); check(p.every(x=>Number.isFinite(x)&&x>=-1e-10&&x<=1+1e-10),'nonfinite/out-of-range probability '+s.title); const sum=p.reduce((a,b)=>a+b,0);check(Math.abs(sum-1)<=1e-8,'bad probability mass '+sum+' '+s.title)}
        if(s.condition)check(Number.isFinite(s.condition.p)&&s.condition.p>0&&s.condition.p<=1+1e-10,'bad conditional probability '+s.title)
        if(s.rows)for(const r of s.rows)check(!/(^|[^a-z])(?:NaN|undefined)([^a-z]|$)/.test(r.value),'invalid result: '+r.label+' '+r.value)
      }
    }catch(e){if(errors.filter(x=>x.id===id).length<5)errors.push({id,key,v,detail:e.message});}
  }
  cases[id]={key,count:n};
 }
}
console.log(JSON.stringify({total,labCount,mathCount,stateCount,distCount,skipped,mathText,errors,missing,cases},null,2));
```
