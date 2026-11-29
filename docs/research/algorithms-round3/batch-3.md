# Round 3 independent audit: batch 3 (10 stops)

Read repository CLAUDE.md, docs/curriculum.md's literal Scope entries, each full assigned stop and sim, custom tool components, GateLab/AlgorithmControls/algorithm-ui, Fourier and graph helpers, and relevant existing coverage/UI/math tests. No shared tool edits. All ten stops have real myths, standalone answers, and three depths. Each Kid/Student count uses the same whitespace/Markdown link rule as algorithms-coverage.test.ts.

## fermion-mapping (143 / 131 words)
- 1 Scope: “Write electrons as qubits (Jordan-Wigner, Bravyi-Kitaev) so molecules become sums of Pauli strings.” Kid seats explain exclusion, exchange sign, both named encodings and molecule energy as Pauli strings. Student explains JW parity Z, creation/annihilation, molecular Pauli decomposition and BK shared parity. Engineer derives JW, CAR, m-qubit count, O(m) vs O(log m), and electronic coefficient count. Fixed omitted named BK and molecule/Pauli mechanism at lower depths.
- 2 Standalone answer now names both mappings, molecular Hamiltonian and preserved signs.
- 3 Formula: a† = (Z string)(X−iY)/2 in 0/1 occupation convention, gives correct creation matrix; BK support checked against Seeley/Richard/Love https://arxiv.org/abs/1208.5986. O(m⁴) two-electron coefficients applies to general two-body Hamiltonian.
- 4 Lab: 3 modes, all 8 occupation strings, 3 target modes, create/annihilate. Tool explicitly shows algebraic zero and signs, no physical state or shots. Intro clarified.
- 5 Independent: existing CAR matrix test; new direct exterior-algebra action test all 48 cases plus simulator's exact readout.
- 6 Myth rejects ordinary bit flip; occupied target returns zero, odd parity sign.

## gbs (109 / 143)
- 1 Scope: “Squeezed light instead of single photons; Jiuzhang (2020) and Borealis (2022) claims, graph uses.” All depths now mention variable even counts, both historical claims, and dense-subgraph use. Student gives observed 76 clicks / 219 photons, distinguishes ordinary boson sampling, hafnian pairing and one-mode limitations. Engineer gives distributions and measured historical numbers, claimed classical comparison, graph encoding via scaled adjacency and squared hafnians, conditional hardness.
- 2 Answer identifies Gaussian optical input and hafnian counting probabilities; no generic advantage promise.
- 3 Formula: P(2n)=C(2n,n) tanh^(2n)r / (4^n cosh r), odd=0, mean sinh²r. Checked Hamilton 2017 https://arxiv.org/abs/1612.01199. Jiuzhang primary https://arxiv.org/abs/2012.01625 reports 50 input squeezed states, 100 modes, 76 clicks, 10^14 sampling rate comparison. Borealis primary https://www.nature.com/articles/s41586-022-04725-x reports 216 modes, 219 photons, 36µs/sample vs estimated >9000 years for exact classical sample on average. Graph dense subgraph proposal https://arxiv.org/abs/1803.10730. These are historical baselines, not eternal speed claims.
- 4 Lab: r=0,.25,.5,1,1.5,2; display 0..16 photon counts including zero odd probabilities and lumped >16. Updated intro says ideal probabilities and simulated photon count. Custom SqueezedCounts button/result says “Count photons once”/“Observed”; surrounding intro now identifies this as simulation. No shared component edit.
- 5 Independent: integrate truncated 384-even-state Fock ODE with RK4 under generator (a†²−a²)/2 from vacuum, compare every displayed probability, tail, and mean over six r settings; passes.
- 6 Myth counters exactly one photon from squeezed vacuum with only even counts in the ideal single-mode case.

## gibbs-sampling (133 / 140)
- 1 Scope: “Prepare Gibbs states at a given temperature (quantum Metropolis, newer exact samplers).” Kid explains energy chances, inverse temperature, Metropolis accept/reject and exact stationary target. Student Gibbs weights, density diagonal and purity, both named approaches. Engineer finite-H formula and detailed balance/Lindbladian, mixing-time cost. Fixed absent samplers at Kid/Student.
- 2 Answer names Gibbs sampling, target temperature and two methods.
- 3 rho=e^-βH/Z, Z=trace e^-βH. Primary Temme https://arxiv.org/abs/0911.3635 (2011), Chen/Kastoryano/Gilyén https://arxiv.org/abs/2311.09207 (2023) exact detailed-balanced Lindbladian for noncommuting H, simulated time proportional to β times mixing time up to polylogs. No efficiency promise without mixing assumptions.
- 4 Lab exact E=0,Δ Gibbs distribution, β choices 0,.5,1,2,5, gap .25,1,2. GateLab ideal display vs simulated shots, mean, partition function and purity. Renamed misleading “sample” step to “distribution”.
- 5 Independent: thermal purification with polynomial scaling/squaring instead of Math.exp and reduction over ancilla; output probabilities, partition, mean, purity match all 15 settings.
- 6 Myth isolated pure state becomes Gibbs mixture by unitary; purity invariance rejects it.

## gradient-estimation (119 / 133)
- 1 Scope: “Jordan's trick: get a d-dimensional gradient from about one query with phase kickback and a Fourier transform.” Kid hill names Jordan, one coherent question, phase kickback, Fourier and multiple slopes; Student states one ideal phase query and inverse QFT, two registers/negative wrap; Engineer d-dimensional query vs d register transforms and typical classical O(d) finite differences. Fixed Kid/Student missing query count/method name.
- 2 Answer names Jordan, phase encoding, one ideal phase query, inverse Fourier recovery.
- 3 Correct positive ramp, negative Fourier sign, mod M; oracle precision and local linearity caveat. Jordan primary https://arxiv.org/abs/quant-ph/0405146; smooth-function improvements/limits https://arxiv.org/abs/1711.00465. Not counting arbitrary ordinary evaluations as phase oracle.
- 4 Lab two length-8 registers, chosen signed slopes first −1..2 and second −2..3, exact start phase state, ideal circuit and simulated standard-basis shots. Renamed “decoded residue” rows to “expected residue” because calculated from inputs. Six wires shown.
- 5 Independent: direct 64×64 DFT and direct oracle phase state compared to full QFT output all 16 settings; deterministic peak matches.
- 6 Myth ordinary function evaluation provides all exact derivatives; coherent phase access and approximation assumptions necessary.

## graph-queries (138 / 133)
- 1 Scope: “Speedups for connectivity, spanning trees and shortest paths when the graph is an oracle.” Kid hidden roads, all three tasks incl minimum total cost, fewer questions. Student matrix edge oracle and quantum search/minimum finding for all three; Engineer explicit matrix and array query complexities and assumptions. Fixed lack of shortest path, minimum-spanning-tree treatment.
- 2 Answer names quantum graph-query algorithms and all three tasks.
- 3 Primary Dürr et al. https://arxiv.org/abs/quant-ph/0401091, Table 1 & theorem 18: matrix bounded-error Θ(n^1.5) connectivity/MST; SSSP Ω(n^1.5), O(n^1.5 log^1.5n); adjacency-array known degrees, Θ(n), Θ(√nm), O(√nm log^1.5n) respectively. Nonnegative directed SSSP weights; query counts not runtime guarantees.
- 4 Lab deterministic classical BFS over path/complete/cycle/two-components with n=4,6,8, forest and count, explicitly theoretical n^1.5 quantum scale. Not claiming actual quantum circuit or weighted path/MST solver. Shared GraphQueryTrail inspected.
- 5 Independent: analytic counts n(n−1)/2 for path/two components, n−1 complete, n−1+(n−3)(n−2)/2 cycle; union-find checks legal edges/acyclic/connected components for all 12 settings.
- 6 Myth always faster on stored graph; access costs and model matter.

## ground-state-prep (109 / 144)
- 1 Scope: “Get a start state with good overlap (adiabatic paths, filtering); without overlap, phase estimation fails.” Kid names phase estimation and adiabatic path/filter, why no initial ground weight fails for filter. Student phase-estimation sampling, slow gapped path and filter conditional quality. Engineer exact two-level tradeoff plus phase-estimation time/overlap and adiabatic gap costs. Fixed absent adiabatic method at lower levels and Engineer.
- 2 Answer names ground-state preparation and high overlap/adiabatic/filter.
- 3 Exact accepted norm squared s=p+(1−p)e^(−2βΔ), conditional ground p/s; O(1/p) trials or O(1/√p) coherent factor under reversible prepare/marking; gap-level phase discrimination time O(1/Δ) under unaliased energy assumption. Adiabatic gap/path derivative matters. Lin/Tong https://arxiv.org/abs/2002.12508 assumes trial overlap, gap lower bound, extra energy info.
- 4 Lab exact algebraic scaled filter, p∈{0,.1,.5,1}, Δ∈{.25,1,2}, β∈{0,1,2,4}; curves clearly conditional vs joint, no device/circuit/actual shot claims. Sim note corrected norm -> squared norm.
- 5 Independent: unitary 4×4 helper rotation dilation, accept helper=0 and conditional normalization, compare both branch probabilities and amplitudes over all 48 settings, verify joint accepted&ground is initial p.
- 6 Myth filter creates ground component at zero overlap; spectral function preserves each eigenspace.

## hamiltonian-learning (147 / 132)
- 1 Scope: “Recover an unknown Hamiltonian's terms from its dynamics, up to the Heisenberg limit.” Kid hidden clock, random observations and varying time, names energy rule and inverse-total-time improvement. Student H=ωZ/2, probe |+>, measure X,Y, recover coefficient up to wrap and Heisenberg inverse time. Engineer Ramsey standard vs Heisenberg scaling and general theorem with supports and control assumptions. Fixed missing multi-term Heisenberg claim.
- 2 Standalone answer names Hamiltonian learning and recovery via probe data.
- 3 Born probabilities (1±cosωt)/2 / (1±sinωt)/2, principal alias; fixed-time independent samples O(1/(t√m)), coherent long-time protocols O(1/T); Huang et al. https://arxiv.org/abs/2210.03030 fixed known local Pauli supports, bounded interaction degree/magnitude & interleaved single-qubit Clifford controls, O(1/ε) total evolution time at fixed high confidence. Not generic unknown dynamics guarantees.
- 4 Lab frequency 1,2,3,5 and t=.5,1,2,3 X/Y; ideal probabilities and simulated shots. Principal freq now explicitly labeled from both exact means, not one measured axis; no shot-based frequency estimate claim.
- 5 Independent: explicit H, RZ, S†/H readout matrix operations and relative phase via amplitude products, all 32 settings.
- 6 Myth one measured bit recovers Hamiltonian exactly; randomness and wrapping.

## hidden-shift (127 / 142)
- 1 Scope: “Find how far a function was shifted (bent functions, Legendre symbol) with few queries; links to isogeny crypto.” Kid tile translation, bent one question, Legendre pattern few queries, related curve cryptography; Student exact 2-bit bent algorithm and prime-modulus Legendre variant/isogeny link; Engineer one phase query under known efficiently computable dual, general shifted quadratic character spectrum, subexpo isogeny reduction under GRH. Fixed bare mention/omissions at lower levels.
- 2 Standalone answer names function shift and structured one/few query families.
- 3 Walsh normalization 2^(-n/2) signed sum, unit flat spectrum for bent; translate multiplies (-1)^(s·y), dual phase removes known signs, yields H^n|s>. Primary Roetteler https://arxiv.org/abs/0811.3208; van Dam/Hallgren/Ip https://arxiv.org/abs/quant-ph/0211140; ordinary curve-isogeny conditional reduction https://arxiv.org/abs/1012.4019. Does not claim all shift problems efficient or all isogeny crypto broken.
- 4 Lab all four shifts, two-bit bent function f=x0x1, state sequence with shifted and known dual phase oracle; ideal diagram and simulated shots explicit.
- 5 Independent: direct Walsh sum for oracle, spectrum and corrected dual states, compare all intermediate layers and recovered basis state for all shifts.
- 6 Myth all hidden shifts efficient; constant/periodic functions may not identify s.

## imaginary-time (111 / 132)
- 1 Scope: “Cool a state toward the ground state by simulating e^(-tH), with QITE or variational versions.” Kid math wave cooling and missing overlap, names QITE local and variational tuning; Student exp(−τH) normalization and both approaches, Engineer normalized filter, variance derivative, convergence and algorithmic fit. Fixed absent methods at Kid and distinction at Student/Engineer.
- 2 Answer names imaginary-time and nonunitary normalized filter.
- 3 dE/dτ=−2Var H, e^(-2τΔ) upper bound on excited/ground ratio, fixed p∈(0,1) residual ε time O(log(1/ε)/Δ). Requires nonunitary approximation or postselection, domain/ansatz dependence. Primary QITE https://arxiv.org/abs/1901.07653 and variational original https://arxiv.org/abs/1804.03023.
- 4 Lab exact normalized filter H=diag(0,1), p 0..1, τ=0..4, smooth curve and five sampled time points (not shot counts). Custom tool notes missing overlap and not unitary. Intro clarified.
- 5 Independent: RK4 solve normalized nonlinear ODE ψ'=(E−H)ψ, all five sampled times for all 25 settings; state and energy match.
- 6 Myth ordinary unitary real-time evolution; generally nonunitary.

## iqp (133 / 132)
- 1 Scope: “Commuting circuits (H, diagonal gates, H) whose samples are hard to fake unless the polynomial hierarchy collapses.” Kid names 3-stage circuit, phase steps in any order, final interference, matching sampler collapse. Student computational-basis diagonal gates, conditional PH statement. Engineer H^n D H^n, rotations exact exponent convention, uniform family and multiplicative-error condition. Fixed missing PH at Kid/Student and precise claim.
- 2 Standalone answer expands IQP and identifies H-D-H and sampling hardness.
- 3 BJS theorem https://arxiv.org/abs/1005.1407: efficient classical sampler with factor c<√2 for uniform IQP families would collapse PH to level 3. Additive approximate complexity relies on extra average-case hardness conjectures (Bremner/Montanaro/Shepherd 2016 https://doi.org/10.1103/PhysRevLett.117.080501). Some restricted circuits easy.
- 4 Lab 3 qubits, 4 choices each for a,b in [0,π/2], both diagonal orders; ideal outputs and simulated shots explicit. Phase rotation is exp(−iθP), not half-angle rotation.
- 5 Independent: enumerate full Walsh sum for amplitude ∑_x (-1)^(x·y) exp(−i[a z0+b(z0z1+z1z2)])/8 across all 32 settings; compare complex amplitudes, not just unit fidelity.
- 6 Myth commuting implies easy to sample; exact sampler for general class would collapse PH, not proof of impossible simulation in all cases.

## Tests, risks and boundaries
- New src/lib/sims/algorithms-round3-b3.test.ts: 20/20 pass (10 all-control invariants, 10 independent new math references). Existing relevant tests + new: 159/159 pass, log audit-b3-focused.log.
- Broad coverage and UI test run: 161/162 pass, failing only sibling-owned quantum-walks Student word count 152 during concurrent edits. Reported to root, no sibling changes. All batch-3 counts independently rechecked 80–150.
- Custom UI behavior mock test included and passed; not a real browser layout test. Root handles end-to-end browser/build verification. No shared tool modifications. SqueezedCounts simulation output label caveat above.
- No numerical simulator result mismatches; four readout/note changes (gradient expected residue, ground norm squared, Gibbs distribution, Hamiltonian estimate from exact means). General algorithm claims are not proven by toy labs.
- No commit/push.
