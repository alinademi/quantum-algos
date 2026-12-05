# tsirelson: independent scientific audit

Audit by GPT, 2026-12-04, [#62](https://github.com/alinademi/quantum-algos/issues/62), [Batch 17 #413](https://github.com/alinademi/quantum-algos/issues/413). Pinned main [fb0c9bf2aad916168dddaa9af3b263e9a7e467cf](https://github.com/alinademi/quantum-algos/commit/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf). Evidence for independent review; no lesson certification or closure.

Scope: Quantum CHSH ceiling and why no-signaling alone is insufficient. Required Needs: bell-test. All Needs have built lesson files.

Pinned [lesson](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/content/stops/tsirelson.mdx), [simulator](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/tsirelson.ts), [tests](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/tsirelson.test.ts). Shared MathLab, math-lab.ts, Guess.astro and guess.ts inspected. Previous broad HOLD is not a certified pass. Scope at all three levels is checked below; no claim of proving source results merely by reading them.

## Claim ledger

| Pinned MDX | Type / hypotheses | Status |
|---|---|---|
| 2–6,16–22,28–34,52–60: local, quantum, nonsignaling maxima and game win | Uniform inputs, separate labs, binary outputs | PROVEN A |
| 36–44,62–68: B² identity, spectrum, norm, equality anticommutation | Hermitian reflections, cross-commutation | PROVEN A; general POVM extension needed [#489](https://github.com/alinademi/quantum-algos/issues/489) |
| 44,70: dial/Bloch relation, optimum for fixed angle and noisy pair | Nontrivial spin measurements; v∈[0,1] | PROVEN B with scope correction; unrestricted optimum claim FALSE [#489](https://github.com/alinademi/quantum-algos/issues/489) |
| 70: entangled iff v>1/3; violation iff v>1/√2 | Two-qubit isotropic family | PROVEN B |
| 72: IC, postquantum boxes, ML, NPA hierarchy/commuting limit | Historical and mathematical | PR random access counterexample PROVEN C; further source results not independently proven [#490](https://github.com/alinademi/quantum-algos/issues/490) |
| 72: 2026 generalized IC characterizes 2-2-2 correlations | Attributed preprint | SOURCE-VERIFIED arXiv:2609.10508v1 Thm 1 and App A; no independent proof |
| 74,78–81; sim 20–108 | Ideal calculator and PR table, no shots | PROVEN A–C; 35 settings, 7 invalid, Guess 45° |

## A. CHSH

Deterministic products a_x,b_y∈{±1}: B=a0(b0+b1)+a1(b0−b1), one bracket zero and other ±2. Mixtures preserve |S|≤2. Quantum square expands diagonal terms A_x²(B0±B1)² summing 4I and cross terms −[A0,A1][B0,B1]. Commutator operator norm ≤2, so |trρB|≤||B||≤√8. General binary POVM observable T=E0−E1 is Hermitian contraction; extend each locally to reflection [[T,√(I−T²)],[√(I−T²),−T]], with input embedded in first block. Thus no additional strategy exceeds bound. At equality ||(B∓2√2)ψ||=0. SOS 2√2I−B=(P0²+P1²)/√2 gives (B0±B1)ψ/√2=A_{0,1}ψ and squaring gives anticommutator zero on ψ. Reverse for Alice using B0ψ=(A0+A1)ψ/√2. PR model uniform over two parity-compatible outputs gives both marginals 1/2, each correlation (−1)^{xy}; S=4; actual game win =average (1+(−1)^{xy}E_xy)/2=.5+S/8. Bell measurements achieve quantum strict separation.

## B. Dial and noisy-state exact range

Pauli algebra (a·σ)(b·σ)=a·b I+i(a×b)·σ, comm size 2|a×b|. For nontrivial qubit reflections, B²=4I+4(a×a')·σ⊗(b×b')·σ; eigenvalues 4±4sinφ sinψ for angles in [0,π]. B anticommutes with a Pauli perpendicular to Alice axes on Alice, hence signs symmetric; max is 2√(1+sinφ sinψ). For Φ+ and real XZ axes correlation cos2(a−b); Bob along sums/differences gives S=2v(cos δ+sin δ) for 0≤δ≤90°; extremes 2v and 2√2v, win as above. More generally Φ+ correlation T=diag(1,−1,1) orthogonal; optimize each Alice vector aligned with T(b0±b1), then ||b0+b1||+||b0−b1||≤2√2, attainable. White noise vanishes only for traceless observables. Counterexample to unrestricted optimum on noisy state: v=.5, all observables I gives S=2>√2. If at least one observable is trivial, that party's measurements commute and bound 2 holds; global optimum max(2,2√2v). Same violation threshold. Partial transpose of Φ+ is F/2, min eigenvalue (1−3v)/4; at v=1/3 state is uniform mix of six paired Pauli eigenstates with Y flipped, and smaller v mix with I/4. This proves separability iff v≤1/3.

## C. Why no-signaling is not enough

Alice inputs x=u⊕w to PR, sends m=u⊕a, Bob uses y=k and outputs m⊕b=u⊕k(u⊕w), hence learns either bit, two accessible mutual-information bits for one communicated bit. The rest of :72 is not independently reconstructed: Brunner et al. [1303.2849v3](https://arxiv.org/abs/1303.2849v3), Sec II.A.3, V.C.1–2 body covers Q/NS, IC and ML/NPA. Gachechiladze–Miklin [2609.10508v1](https://arxiv.org/abs/2609.10508v1) Thm 1 and App A explicitly assert characterization given refined IC with correlated inputs and full transcript, not ordinary IC. Must retain preprint qualifier. Historical chronology and exact quantum IC proof/convergence require [#490](https://github.com/alinademi/quantum-algos/issues/490). The lab does not assert a physical PR device. Browser/test gates below.

Disposition: FIX wording/measurement scope [#489](https://github.com/alinademi/quantum-algos/issues/489); required independent advanced proofs [#490](https://github.com/alinademi/quantum-algos/issues/490). No lesson PASS.

## Shared check evidence

[Batch 17 evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-413-batch-17-evidence/docs/audits): independent numeric/menu checker, Chromium/axe runner and result logs, scoped reference GET log. All 3,269 existing tests passed; 345 pages built; typecheck 803 files, zero errors/warnings, 181 hints. Independently 181 menu combinations, 64 invalid inputs rejected and all ten Guess answers passed across the batch; tolerance 5.1e-10 absolute for nine-decimal results and relative 5.1e-10 for nonzero heat. The checker validates numeric rows and stated key outcomes, not every prose string. Real Chromium 158.0.8127.0/axe 4.14.1: eight visits per stop at 320/390/768/1280 px in light/dark, all depths, correct/incorrect Guess, keyboard controls, calculation/reset, target sizes, MathML, no console errors/overflow or automated violations. Color-contrast incomplete requires manual check; native AT not available. Scoped logged-out HTTP GET: 51/52 HTTP 200; IBM CHSH lesson anchor returned HTTP 403 (not proof of universally failed link; #9). Canonical full registry metadata command was invoked but had not completed by handoff; #7 remains. No blanket source-access PASS. Review manual/native gate {at}. Independent pre-work observer challenged scope, proof hypotheses, source bodies, exact menu outputs, attribution, and handoffs; actual reviewer remains required.
