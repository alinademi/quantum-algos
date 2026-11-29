# Fresh independent audit, batch 5 (10/90)
Read the full ten MDX, all ten simulators, actual ParameterShiftCurve, PellLogLine, GateLab, PhaseGrid, SpectralCurve, WalkSpread, AlgorithmControls, linked shared maths helpers, curriculum literal scopes, and existing coverage/physics/UI tests. Work limited to ten MDX plus unique tests; no shared tools or simulator changes necessary. Each row below gives six checks: scope per level; standalone answer; formulas/cost; lab control and readout truth; independent test; myth. Kid/student counts use the site's plain-word-count convention. Sources are primary papers, not summaries; cited numerical benchmarks are calculated resource counts or paper experiment sets, not claims about current hardware.

## parameter-shift (124/124)
1. Scope “Get exact gradients of a circuit by running it at shifted angles.” Kid: “two circuit settings, a quarter turn away in each direction. Average many runs at each setting” and “exact slope of the ideal average.” Student: explicit f(θ±π/2) half-difference, θ=90° example. Engineer: formula for a single Pauli generator and exact ideal derivative, generalized ±r shifts.
2. Answer names the parameter-shift rule, exact expectation derivative and two shifted circuit evaluations for Pauli rotation.
3. Exact ±π/2 formula, generalized ±π/(4r) scaled by r, 2p settings and O(1/ε²) per expectation for fixed confidence/component accuracy; not exact finite shots. Schuld et al. 2019, https://arxiv.org/abs/1811.11184. No empirical milestone needed for this building block.
4. Tool angles 0,30,45,90,120,180,270; renders ideal cosine/shift points, derivative per radian, analytic derivative and finite difference. Intro now says ideal and per-radian explicitly. No sampling control.
5. Fresh test exponentiates Y independently by matrix Taylor series and computes slope with commutator i[Y,Z]/2; checks both shifted states/evaluations and three slopes for every angle.
6. Myth says same two-shift rule works for any spectrum/shared parameter. Truth correctly limits rule to generator spectrum and chain contributions.

## pell-number-fields (123/134)
1. Scope “Hallgren's algorithms for Pell's equation, principal ideals, class and unit groups, using periods over the reals.” Kid: “squares ... differ by one”, equally spaced growth ruler, Hallgren finds real repeating distance; defines units, principal ideals, ideal classes. Student: x²−Dy²=1, multiplication of units, reduced-ideal real distance/regulator, discretization and HSP, all three groups defined. Engineer: real-distance/residual function, norm-one period vs true regulator, PIP and quotient class group, compact unit-group/ideal/class theorem.
2. Answer explicitly names Hallgren's real-period algorithm and polynomial-time compact Pell output.
3. Norm, log(u^k)=k log u, order vs norm-one regulator, polynomial log D/refinement, exponential explicit integer size, compact groups and PIP complexity in degree/log discriminant/log norm, GRH for class groups. Source Hallgren 2007, https://public.csusm.edu/ssharif/crypto/Hallgren-Pell.pdf lines 35,169-170,253-296; Biasse–Song 2016 https://fangsong.info/files/pubs/BS_SODA16.pdf theorems 1.1–1.3. Exact D=2 example, not a resource projection.
4. PellLogLine controls D=2,3,5,6,7,13 and k=1,2,3,4; exact BigInt x,y,norm, approximate logs; intro explicitly classical, not full period-finding.
5. Continued fractions independently compute fundamental solution; binomial expansion checks all four powers, exact BigInt norms, computed log and reported period for all D.
6. Myth explicitly denies short ordinary-integer output universal; true that solutions can need exponential bits.

## qaoa-variants (122/126)
1. Scope “Alternating operator ansatz, warm starts, recursive and multi-angle QAOA, and what is known about performance.” Kid: alternating score/valid moves, classical warm guess, recursive use of links to reduce variables, per-move angle, limited performance. Student: feasible mixer, classical relaxed initialization, correlation-elimination recursion, separate terms/angle, cost tradeoffs and no general advantage. Engineer: actual unitary/mixer and feasible action, warm relaxation and state/mixer, recursive impose relations and backtrack, multi-angle p(n+m) vs 2p, quantified benchmark and provable limitation.
2. Answer names QAOA variants, mixer, warm starts, angle choice, recursion and constraint preservation.
3. (XX+YY)/2, e^(-iβH), RX(2β) product, complexity per layer depends on hardware; parameter counts for MaxCut and 2022 Herrman result one layer comparable to three on eight-vertex graphs; not hardware timing. Bravyi et al. 2020 https://doi.org/10.1103/PhysRevLett.125.260505; Herrman 2022 https://doi.org/10.1038/s41598-022-10555-8; Hadfield https://arxiv.org/abs/1709.03489 and Egger https://arxiv.org/abs/2009.10095.
4. GateLab mixer exchange/independent, times 0/0.3/π/4/π/2; starting |01⟩, probabilities final step; introduced optional shots and explicit ideal final-state results.
5. Fresh independent tensor Pauli matrices exponentiated using Taylor series on entire 4D system; checks all complex state entries and feasible/violation probabilities for every setting.
6. Myth “Every modified mixer improves QAOA”; truth notes depth/connectivity and disconnected feasible space.

## qdrift (134/125)
1. Scope “Pick Hamiltonian terms at random by weight; cost depends on total weight, not on term count.” Kid: seasoning weighted choice, one term per step, step count for a target accuracy depends on summed weights not directly term count. Student: λ sum absolute, probabilities and signed time, exact average channel, λ²t²/N. Engineer: signed Pauli channel, assumptions, diamond error scaling, N asymptotic, term sampling implementation, resource example.
2. Answer names qDRIFT/weighted term sampling and common short time.
3. H sum, λ>0, norm≤1, U_j=e^(-i sign(h_j)P_j λt/N), average diamond-error bound O(λ²t²/N). Campbell 2019 primary https://eprints.whiterose.ac.uk/id/eprint/150026/1/1811.08017.pdf line 204 reported 306× resource saving for CO₂ at t=6000, ε=0.001, calculated not hardware runtime. Frobenius state error clearly distinguished from diamond channel error.
4. GateLab signed a,b choices −1,0.5,1,2, t=.5/1/2 and N=1/2/4/16/64. Exact averaged state probabilities, exact ideal p(1), density Frobenius difference, fresh shots sample averaged distribution, not a sampled gate sequence.
5. Independent real Bloch rotations averaged over X and Z branches for all 240 settings, independent Rodrigues ideal evolution, comparison of state error and probabilities/weights.
6. Myth equates one random circuit to exact unitary; truth average-channel guarantee.

## qpca (120/133)
1. Scope “Find top eigenvectors of a density matrix by exponentiating copies of it.” Kid: important directions, many fresh copies turning function, larger weights faster turns, quantum state remains in important direction. Student: partial swaps fresh copies of ρ construct exp, QPE eigenvalue-weight sample retains eigenvector. Engineer: partial-swap trace expansion, copy cost, spectral resolution, λⱼ-weighted eigenstate.
2. Answer names quantum PCA, density exponentiation and phase estimation, eigenstates conditioned on efficient copy access.
3. Phase p,1−p modulo 1, partial swap commutator O(Δ²), O(t²/ε) copies, O(1/δ) interrogation time ideal controlled access; state prep and output caveats. Original Lloyd/Mohseni/Rebentrost 2014 https://arxiv.org/abs/1307.0401. No generic speedup/benchmark hardware claim.
4. PhaseGrid p=.125,.25,.3,.5,.75, eigenvector 0/1, 2–5 bits; exact phase access assumed, QPE ideal bars and button samples one integer, correctly notes aliasing at 0/1 (outside legal settings).
5. Fresh independent closed-form Dirichlet-kernel reference versus simulator Fourier matrix construction for every control, checks actual eigenphase and grid spacing. Existing applications test also uses independent kernel.
6. Myth “instantly lists principal components of arbitrary classical data”; truth states prep/copies/precision/readout.

## qsp (134/120)
1. Scope “Interleave one-qubit rotations to apply almost any polynomial to a hidden angle.” Kid: wave hidden number −1..1, repeated turns with phase changes, many powers-based curves under rotation rules. Student: W(x), T₂/T₃, phase interleaves constrained by parity and unitarity, no phase optimizer. Engineer: W=xI+i√(1−x²)X, generalized phase sequence, degree/parity and companion P/Q condition, d signal uses.
2. Answer names QSP with constrained polynomial transformations.
3. Chebyshev T_d and general P,Q identity, d signal plus O(d) phase operations, actual phase synthesis/access cost separate. Primary Low–Chuang 2017 https://arxiv.org/abs/1606.02685 and theorem tutorial by original researchers Martyn et al. https://arxiv.org/abs/2105.02859.
4. SpectralCurve x=−1,−.5,0,.5,1, d=1–5, identical interleaved φ=0/.3/π/4/π/2, actual real/imag entry, not probability or measured outcome; zero φ Chebyshev. Intro makes bounds/ideal explicit.
5. Independent change to X eigenbasis, diagonal signal eigenphases and phase mixing, transform back; all d,φ,x both complex state entries match.
6. Myth arbitrary polynomial with any phases; truth degree/parity/boundedness/phase synthesis.

## quantum-counting (129/124)
1. Scope “Estimate how many items are marked by running phase estimation on the Grover step.” Kid: marked boxes, rotation sped by count, names quantum counting/Grover/phase estimation and one sampled estimate. Student: sin²θ=M/N, round 2θ, opposite phases and decoded count N sin²(πy/B). Engineer: equal eigenphase mixtures except endpoints, query/accuracy.
2. Answer names quantum counting, Grover-based phase estimation and M/N.
3. BHMT finite-error bound 2π√(M(N−M))/K + π²N/K², probability≥8/π², K−1 controlled Grover calls, O(1/ε) worst-case fraction accuracy vs Θ(1/ε²) sampled classical, coherent uniform reflection/mark oracle fixed confidence. Source Brassard et al. theorem 12 https://arxiv.org/abs/quant-ph/0005055.
4. PhaseGrid M=0,1,2,4,7,16 out of 16 and t=3,4,5 bits; ideal bin probability, rounded decoded estimate per y, sample button one register; intro explicit.
5. Independently construct full 16-dimensional oracle phase flip and diffusion reflection, controlled powers and inverse discrete Fourier sums on each search basis state across all settings. Compare probability, decoded labels, queries, BHMT bound probability. This avoids simulator's closed two-eigenphase formula.
6. Myth QPE directly gives integer count; truth finite-resolution estimate may not be integer.

## quantum-generative (123/130)
1. Scope “Learn and sample from distributions with Born machines, quantum GANs and Boltzmann machines.” Kid: adjustable Born circuit from examples, adversarial generator and judge, temperature-weighted energy model learned; independent target setting and actual examples. Student: Born probabilities, GAN discriminator, Boltzmann thermal state; training/sampling distinction. Engineer: Born probability formula, TV and sampling complexity, adversarial game and Gibbs model/extra cost.
2. Answer names quantum generative models, Born sampling, adversarial and thermal-state methods.
3. Pθ(x)=|⟨x|Uθ|0⟩|², D_TV, exact 60° p(11)=1/4 example, Gibbs formula, one circuit per sample, O(1/ε²) samples worst-case at fixed absolute error/confidence; no unsupported hardware advantage. Primary Benedetti et al. 2019 https://www.nature.com/articles/s41534-019-0157-8, Lloyd/Weedbrook 2018 https://doi.org/10.1103/PhysRevLett.121.040502, Amin 2018 https://doi.org/10.1103/PhysRevX.8.021050.
4. GateLab θ=0,30,60,90,120,150,180 and target p(11)=0,.25,.5,.75,1, final step ideal 00/11 support, TV, optional samples; not an automated optimizer.
5. Independently exponentiate tensor Y⊗I via Taylor and explicit CNOT permutation; compare whole state and TV vs full four-bit-string distribution for all θ and targets.
6. Myth direct access to every generated probability; truth outcomes sampled, learning/probability estimation costly.

## quantum-walks (123/144)
1. Scope “A walker in superposition spreads in time t, not sqrt(t); coined walks on lines and graphs.” Kid: coherent routes add/cancel, 4× classical steps for twice spread vs 2× coherent steps, networks of paths coin picks direction. Student: coherent Hadamard then shift, graph directions/reversible shift, √t vs t scaling. Engineer: explicit U=S(H⊗I), conditional shifts, graph coin/direction register and shift, asymptotic standard deviation.
2. Answer names discrete-time quantum walk, coin/shift, ballistic spread due to interference.
3. U and position marginal, Θ(t) vs Θ(√t) localized infinite line, coin+conditional shift access cost, no direct search-time theorem. Primary Konno 2002 https://arxiv.org/abs/quant-ph/0206053; Aharonov et al. graphs https://arxiv.org/abs/quant-ph/0012090.
4. WalkSpread 0–6 steps, +i/0/1/+ coin; exact comparison probability lines and variances on 16-cycle, no wraparound or samples. Intro explicit.
5. Independent exhaustive path enumeration of every initial coin branch including signs from Hadamard paths then coherent sum by terminal coin/position; classical fair path counts and variances across all t/coin. No repeated simulator shift/permutation formula.
6. Myth faster random walk; truth coherent, interference/measurement changes process.

## qubitization (145/141)
1. Scope “Turn a block encoding into a walk whose phases hold the eigenvalues; optimal Hamiltonian simulation.” Kid: number in table corner block encoding, wave device+mirror turns reveal number, repeated turns and nearly minimal calls to simulate motion. Student: contraction/helper block, reflection, ±arccos x, Chebyshev, QSP + near-optimal query simulation. Engineer: U_x and W eigenvalues, constant oracle step calls, sufficient O(αt+log1/ε) bound and optimal black-box query scope.
2. Answer now explicitly named and links encoded eigenphase with optimal-query Hamiltonian simulation.
3. U_x=xZ+√(1−x²)X, W=ZU_x, eigenvalues and return amplitude. Normalized H/α, sufficient query bound vs sharper optimal precision scaling, no wall-clock claim. Low–Chuang (2019) https://quantum-journal.org/papers/q-2019-07-12-163/ at most two additional ancillas beyond access registers in their oracle model.
4. SpectralCurve same five x values −1..1, d=1–5, exact real helper return entry and computed eigenphase, no measuring or variable phase; changed misleading lab title “Measure” to “Encode”.
5. Construct full two-data-eigenvalue 4×4 block dilation and explicit helper reflection, multiply independently and compare selected two-component final complex state/eigenphase for every x,d.
6. Myth block-encoded energy directly measured; truth angle estimation/normalization needed (with finite precision).

## Verification and residual limits
- Fresh tests: `node --test src/lib/sims/algorithms-round3-b5.test.ts` passed 20/20 (10 exhaustive normalization tests + 10 independent math tests).
- Focused suite: `node --test src/lib/sims/algorithms-round3-b5.test.ts src/lib/sims/algorithms-coverage.test.ts src/lib/sims/algorithms-ui.test.ts` passed 23/23, including all algorithm coverage, link/word-count and fake DOM controls/interaction. Final word counts rechecked after last one-line edit; all 80–150. git diff --check own files passed.
- Simulators intentionally restricted to small fixed legal UI settings; not implementations of full Hallgren, qPCA (copy-based implementation), QSP phase synthesis, general QAOA optimizer, or quantum hardware. Those limitations disclosed. No individual browser layout verification here; root handles build/full suite/browser integration. No unverified material bug seen in these settings.
