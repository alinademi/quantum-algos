# Round 3 independent audit: Batch 1 (10 stops)

Method: read CLAUDE.md, each entire scope row in docs/curriculum.md, all three depths/answer/myth/lab introduction, full simulator and relevant shared mathematical helpers, actual connected tool, and prior focused tests. Compared formulas independently and researched original publications. The checks below address scope at **each** depth, standalone claim, math/cost, actual lab behavior and coverage, independent verification, misconception. All changes are limited to the ten MDXs, `block-encoding.ts` and new `algorithms-round3-b1.test.ts`. No shared component or git commit changes.

## abelian-hsp

1. **Scope:** One framework unites Simon, Shor, discrete log, Kitaev's abelian stabilizer; Fourier sampling finds hidden subgroup. Previously kid only vaguely referenced hidden masks and multiplication, student omitted Shor/Kitaev. Repaired. Kid (142 words) now describes cancellation, reading frequencies, combining samples to infer moves and names each application in plain language; student (140) describes commuting moves and exact coset promise, N=12/d=3 peaks, all four applications; engineer derives cyclic character sum, uniform annihilator, O(log |G|) sample guarantee and explicitly identifies the hidden subgroup/kernel/stabilizer for each application. Shor's order finding uses finite register approximating an infinite cyclic period, not falsely a divisor of its register size.
2. **Standalone answer:** explicit finite abelian group, coset promise and repeated Fourier samples generating annihilator; defines annihilator parenthetically.
3. **Math/cost:** correct normalization/support: |H|=N/d, d equally likely frequencies at multiples of N/d, independent of coset shift. Polynomial time conditioned on efficient finite group presentation, QFT and oracle; distinguishes Simon's oracle separation from unproven factoring lower bounds. Primary: [Kitaev 1995](https://arxiv.org/abs/quant-ph/9511026).
4. **Lab:** d=1,2,3,4,6,12, a=0,1,5. Ideal coset and Fourier distributions in GateLab; Run shots draws independent simulated measurements, not hardware. Intro now says coset selection is already done (no actual oracle circuit), avoids implying lab directly estimates phase. No full classical subgroup-recovery circuit; lab focuses on Fourier sampling.
5. **Independent test:** explicitly enumerates modular residue oracle and all basis-state pairs in measured coset for every control combination, calculates Fourier probabilities from interference, compares 12 outputs in each selected branch. Not calling fourier() in reference.
6. **Myth:** outcome character is trivial on H, not necessarily a generator of H itself; classical algebra needed. Real mistake corrected.

## adapt-vqe

1. **Scope:** grow ansatz one operator at a time via gradient size. Kid (114) recipe analogy now names ADAPT-VQE and steepest candidate; student (126) explicitly chooses largest *absolute* gradient, reoptimizes all parameters, iterates until gradient vector small; engineer gives generator commutator formula and full greedy/stopping loop. Previously "a large gradient" rather than largest and no norm criterion were substantive omissions.
2. **Standalone answer:** now specifies adaptive growth, largest absolute derivative, reoptimization.
3. **Math/cost:** for R_P=e^{-iθP/2}, derivative at zero i<[P,H]>/2. X derivative 0, Y derivative g for H=Z+gX, initial |0>. Nonzero g exact min -sqrt(1+g²), g=0 stationary excited trap. Pool, Pauli terms, measurement accuracy and reoptimization govern cost. Primary: [Grimsley et al. 2019](https://arxiv.org/abs/1812.11173). No proven general speedup or iteration guarantee.
4. **Lab:** g=.5,-2,0,1,2; exact gradients note, selected operator and analytic reoptimization; GateLab shots optional for state step, no samples for derivative table. Intro distinguishes exact and ideal sampled state readout. Toy one-step loop, not full chemistry.
5. **Independent test:** explicit real/complex Rx/Ry states and Pauli expectation via central finite difference; confirms selection and Hψ=Eψ residual for independently computed energy; g=0 unchanged excited state. All five options.
6. **Myth:** steepest local gradient does not imply globally best final circuit.

## adiabatic-optimization

1. **Scope:** slowly transform known easy Hamiltonian to cost ground state; gap affects runtime. Kid (117) now names method, describes lowest-energy states and gap; student (128) states path, endpoints, final probability and minimum gap; engineer explicitly explains ground-state encoding and midpoint method, gap formula, path assumptions.
2. **Standalone answer:** correctly includes method, goal and minimum gap/path/accuracy.
3. **Math/cost:** H(s)=−(1−s)X−sgZ, g>0, ℏ=1. Gap 2sqrt((1−s)²+g²s²), min 2g/sqrt(1+g²) at s=1/(1+g²). Inverse-gap-squared heuristic explicitly not universal theorem; no generic classical speedup. Primary: [Farhi et al.](https://arxiv.org/abs/quant-ph/0001106).
4. **Lab:** OptimizationPath runs 512 midpoint steps, plots exact gap vs s and five numerically approximated ideal probabilities of fixed final state |0> (not instantaneous ground state). Controls g=.25,.5,1,2 and T=0,1,4,10,20. Intro now distinguishes exact gap from numerical probability, no sampled shots. Tool note independently confirms this.
5. **Independent test:** real/imag RK4 differential equation using 4×2048 integration steps in schedule, both amplitudes at five plotted time points within 2e-4 across all 20 legal settings; minimum gap brute-force scan independent of stated formula. Prior test only checked T=0.
6. **Myth:** slow does not mean efficient global optimization; finite-time path/gap/couplings matter, open-system annealing distinct.

## amplitude-amplification

1. **Scope:** generalize Grover, initial success p to high probability in O(1/√p) coherent rounds. Kid (130) now names method, gives 1/100 example order 10 turns vs 100 trials, inverse and two mirrors, overrotation and p=0; student (126) names amplification & Grover connection, 1/4→1 after one rotation, scaling; engineer uses general preparation, reflection product and probability formula.
2. **Standalone answer:** correct coherent A, inverse, good-state test, query scaling.
3. **Math/cost:** Q=A(2|0><0|−I)A†(I−2Π_G), rotation angle (2j+1)θ, θ=asin√p, success sin²((2j+1)θ). Exact endpoints p=0/1, known p rounded optimum, unknown p adaptive expected O(1/√p) and coherent access. Primary: [Brassard et al. 2002](https://arxiv.org/abs/quant-ph/0005055). Not comparison to free arbitrary classical state preparation.
4. **Lab:** GroverRotation signed 2D state and exact theoretical probabilities by rounds (no samples), p=0,.01,.1,.25,.5,1, j=0,1,2,3,4,5,8. Shows perfect at .25/j=1, overrotation, zero/full limits. Intro accurate.
5. **Independent test:** directly iterates real 2x2 Q with entries (1−2p, ±2√p(1−p)), verifies both signed amplitudes at all intermediate displayed rounds, not only output probability or same helper formula.
6. **Myth:** zero good amplitude cannot be amplified by the stipulated pair of reflections.

## analog-simulation

1. **Scope:** controllable physical system engineered to copy model physics without compiled gates. Kid (114) now names analog simulation and actual direct interaction, two bowls/hopping/detuning, no hardware claim; student (124) explicitly contrasts analog realization and digital Trotter sequence, calibrated dynamics; engineer directly explains analog Hamiltonian implementation and physical preparation/readout, plus primary landmark 51-atom Rydberg simulator.
2. **Standalone answer:** exact method and contrast with digital circuit.
3. **Math/cost:** H=−JX+ΔZ/2, ℏ=1, site-1 occupancy J² sin²(t√(J²+Δ²/4))/(J²+Δ²/4). Both coefficients zero gives zero transfer, J=0 stays in |0>. Shot scaling O(1/ε²) for independent bounded outcomes and fixed confidence, not general advantage. Primary: [Bernien et al. 2017](https://arxiv.org/abs/1707.04344).
4. **Lab:** EvolutionCurve exact ideal trajectory vs time, marker on chosen t. J=0,.5,1,2, Δ=0,1,2,4, t=0,.5,1,2,3. Ideal population and max possible transfer distinguish detuning and zero coupling; not experiment or samples. Continuous plot displays resonant peak even though selected time dropdown need not include exact π/(2J).
5. **Independent test:** direct RK4 integration of Schrödinger equation with real/imag components, all 80 control combinations, both amplitudes tolerance 1e-8.
6. **Myth:** analog simulation not automatically exact; calibration, noise, state prep and readout matter.

## ansatz

1. **Scope:** choose hardware-efficient, chemistry-inspired UCC, or problem-inspired circuit shape. Kid (128) now includes all three in simple words (easy device gates, electron motion, puzzle rules); student (138) names all three, UCC and excitation operators, task constraints; engineer explains all three and generic vs problem-specific expressivity. Previously only engineer named all three.
2. **Standalone answer:** parametrized trial-state family, shape controls expressivity/depth/optimization.
3. **Math/cost:** Ry angle then CNOT yields Bell fidelity (cos(θ/2)+sin(θ/2))²/2; product state overlap ≤1/2, generic n-qubit state preparation requires exponentially many independent parameters and bounded-size gates. Objective evaluation and optimizer not free. Primary: [Kandala et al. 2017](https://arxiv.org/abs/1704.05018).
4. **Lab:** GateLab actual circuit and exact target fidelity/gate counts for θ=0,45,90,135,180,270 and optional CNOT; simulated measurement shots as separate outputs. Demonstrates perfect Bell vs product, including wrong phase at θ=270. Does not implement three full design families; illustrates underlying expressivity tradeoff.
5. **Independent test:** explicitly checks intermediate product amplitudes, CNOT truth-table permutation and Bell inner product on all 12 settings, exact gate count.
6. **Myth:** more gates may add noise and optimization difficulty without making family better.

## backtracking

1. **Scope:** near-quadratic tree search and branch-and-bound improvements, some exponential DP speedups. Kid (149) now states root-size improvement with short tree, quantum walk, branch-and-bound objective pruning and reusing smaller answers; student (147) labels both related methods, explains local reject/mark and detection scale; engineer adds precise detection/witness theorem, oracle assumptions, primary links and distinct DP landmark. Previously related methods absent in kid/student and only generic mention in engineer.
2. **Standalone answer:** qualified near-quadratic tree-size query dependence, not universal improvement.
3. **Math/cost:** detection O(√(TD) log(1/δ)), general bounded-degree witness O(√T D^(3/2) log D) at constant error, T size bound, D depth, coherent local access. Full exploration Θ(T) when T actual, real early-stop costs can be smaller. DP hypercube O*(1.817^n) suppresses polynomial factors. Primary: [Montanaro 2018, Thms 1.1–1.2](https://arxiv.org/abs/1509.02374), [2020 branch and bound](https://arxiv.org/abs/1906.10375), [Ambainis et al. 2019](https://arxiv.org/abs/1807.05209). Separate results, not all same complexity.
4. **Lab:** PrunedTree exact accepted prefixes per layer, visit rejected boundary nodes; D=4,6,8,10, max ones=1,2,3,4. Plot log-scale count explicitly labelled, quantum √(TD) derived scale not actual walk execution/query count or hardware result. Intro corrected generic square root tree-size phrase. This is an honest classical resource toy, not quantum circuit.
5. **Independent test:** enumerate every binary string at all depths, count parent predicate acceptance for visited vertices, actual candidate acceptance for layer and leaf counts; compare scale, all 16 settings.
6. **Myth:** square-root speedup on exponential input still exponential, depth and witness cost matter.

## barren-plateaus

1. **Scope:** why gradients vanish in many deep random circuits, cure may ease classical simulation. Kid (133) now names plateau, deep random circuits, flat slopes and simpler task allowing classical calculation; student (150) explicitly describes random circuits and possible classically easy product example; engineer includes 2-design mechanism and Cerezo 2025 nuanced evidence. Before: toy example alone, no deep random mechanism; kid/student did not address classical simulability.
2. **Standalone answer:** gradient concentration, often exponential variance, not every circuit.
3. **Math/cost:** exact toy product Ry derivative −sinθ1 Π cosθj, uniform independent angles, var global=2^−n, local=.5. Shot cost conditional on signal-to-noise, not blanket theorem. Primary [McClean et al. 2018](https://arxiv.org/abs/1803.11173), [Cerezo et al. 2025](https://www.nature.com/articles/s41467-025-63099-6) evidence for many plateau-free losses, sometimes initial quantum data needed; not universal classical simulation theorem.
4. **Lab:** GradientVariance analytic log2 variances (negative axis is logarithm of positive var), sizes 1,2,3,4,6,8,12,16,24. No sampled training gradients or actual optimizing run, clearly stated in tool. Good contrast of equal variance at n=1 and exponential decay.
5. **Independent test:** full basis expectation and centered finite difference at tensor-product quadrature grids n=1..6, computes empirical ensemble moments exactly up to floating point; 64-point one-wire moment quadrature with product factorization covers all displayed high n values. Not just repeating 2^-n.
6. **Myth:** not all QNNs have barren plateau; circuit/cost/initialization/noise matter.

## bernstein-vazirani

1. **Scope:** hidden bit string f(x)=s·x mod2, one query, binary Fourier sampling. Kid (127) now names algorithm, explicit one call, parity mask and Fourier sampling; student (137) parity example, linear promise, kickback and Hadamard, exact one-query Fourier sample; engineer proves Fourier character equation and query counts. Earlier kid lacked name and explicit one quantum query.
2. **Standalone answer:** exact n-bit secret under promised linear Boolean oracle, one call.
3. **Math/cost:** phase oracle |x>→(−1)^(s·x)|x>, final Hadamards invert exact Walsh characters. n exact classical bit queries, Ω(n) bounded error; oracle implementation cost CNOTs and output n bits not ignored. Primary [Bernstein & Vazirani 1997](https://people.eecs.berkeley.edu/~vazirani/pubs/bv.pdf).
4. **Lab:** GateLab shows all eight 3-bit secrets, CNOT oracle, H layers and final distribution marginalizing helper. Ideal amplitudes/probs and simulated samples distinct. Oracle count=1 even for 000 where the implementation is identity.
5. **Independent test:** manually enumerate reversible XOR parity oracle on all 16 basis entries, verify intermediate kickback amplitudes including helper sign, final state |s>|−>, full marginal and exact count for each secret.
6. **Myth:** oracle outputs one parity bit, not secret itself; coherent interference does work.

## block-encoding

1. **Scope:** nonunitary matrix in top-left block of larger unitary, common algorithm input. Kid (125) now names method, preservation of full wave despite missing component in smaller block, uses to simulate and solve equations; student describes α scaling, complementary amplitudes and LCU/qubitization/QSVT uses; engineer states exact and approximate definition, implementation costs and modern simulation/solvers/QSVT use.
2. **Standalone answer:** top-left helper-zero block scaled A, possible error.
3. **Math/cost:** (α,a,ε)-block encoding operator norm inequality, α≥||A|| exact. Diagonal real contraction U=[[A,B],[B,−A]], B=√(I−A²), commutation. Ideal postselection p=||Aψ||²/α²; expected 1/p attempts, zero kernel means no normalized output. Primary [Gilyén et al. 2019](https://arxiv.org/abs/1806.01838).
4. **Lab:** BlockEncodingPicture actually displayed only full matrix and helper probability despite lesson claiming all state amplitudes shown. Fixed by exposing BOTH output helper-sector amplitudes as rows from existing simulator, including relative imaginary part; existing custom component displays these rows. No component edit. a=.5,−1,0,1; b=−.5,−1,0,1; target 0,1,+,+i. Unitary matrix, exact helper odds and both ideal sector amplitudes; no shots in custom tool.
5. **Independent test:** explicitly apply A and complementary diagonal independently to complex target amplitude vector at all 64 settings; compare every output amplitude, helper probability and exposed display rows. Existing tests also verify unitarity across full diagonal range.
6. **Myth:** encoded matrix need not itself be unitary; whole larger U must be.

## Verification and residual limitations

- New `node --test src/lib/sims/algorithms-round3-b1.test.ts`: 10/10 passed.
- Focused combined tests `node --test src/lib/sims/algorithms-{round3-b1,fourier,search,simulation,variational}.test.ts`: **115/115 passed** (log `audit-b1-tests.log`).
- Checked owned 20 depth sections with repo's exact whitespace count, all 114–150 words after edits. An earlier run of shared coverage failed outside ownership at szegedy-walk student length while another agent was editing; root notified. No owned failure. Root will run coverage/build globally once all batches settle.
- No hardware access, no claims of hardware benchmarks: HSP manually starts at coset selection; toy ADAPT analytically optimizes one angle; tree demonstration counts classical tree; plateau uses analytic ensemble; analog and adiabatic ideal calculations. All explicitly described. No full browser QA in this batch, root handles integration.
