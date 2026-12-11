# Entropy family (#46, batch 15)
Base 0c3830f1f6071d7ce98d86317d57f4be246f0bbd; 2026-12-04. Curriculum 300 Needs von-neumann-entropy,partial-trace built. Lines src/content/stops/entropy-family.mdx, sim/test src/lib/sims/entropy-family{,.test}.ts plus MathLab/Guess/Depth. Reviewed original broad and seam audit, tested support and conditional entanglement.
| Claim / location | Evidence |
|---|---|
| 2–6,16,22,28: D distinguishability, asymmetric, nonnegative iff identical, support condition | PROVEN A; test interpretation independently #42 |
| 3–6,16,22,28–34: conditional/mutual entropy definitions, D(product) identity; Bell −1,2, D to I/4=2 reverse ∞ | PROVEN A,B |
| 16,22,34: negative conditional gives net ebits in asymptotic i.i.d. LOCC merging | PROVEN C under finite-rate vanishing-error model |
| 34: separable S(A|B)≥0; converse false with Bell mixture p=.5 | PROVEN B,D |
| 34,38–41: full spectra and lab | PROVEN D; 5/5 menus, Guess −1 |
## A.
For spectral decompositions ρ=Σλ_i |i><i|, σ=Σμ_j |j><j|, P_ij=λ_i|<i|j>|², Q_ij=μ_j|<i|j>|² normalized distributions; D=KL(P||Q) by expansion (support failure gives ∞). Jensen #43 gives ≥0, equality requires P=Q. Any nonzero overlap then connects identical eigenvalues, so both operators act with same eigenvalue on every spectral vector; ρ=σ. Asymmetric example below. Product marginal support contains ρ_AB (positive matrix with zero trace on marginal kernel vanishes there). log product sums local logs, trace gives I=D(ρ_AB||ρ_A⊗ρ_B). For Bell S(AB)=0, each S=1, conditional −1,I=2, D(Bell||I/4)=2, reverse infinite.
## B.
For classical conditional entropy, direct sum block Shannon conditional average is ≥0. For separable mixture Σp_iρ_Ai⊗ρ_Bi, add classical label J, SSA (#45 independently proved) implies S(A|B)≥S(A|BJ)=Σp_i S(ρ_Ai)≥0. Hence negative implies entangled; no converse. Entanglement witnessed by partial transpose since any separable product has positive transpose on B.
## C. Asymptotic state merging, derivation
Purify ρ_AB by R; n i.i.d. copies. Independent typical projectors on A,B,R commute. Applying them retains norm→1 by LLN; on B spectral min/max typical probabilities are 2^{-n(S(B)±δ)}, so projected normalized ρ_AR has operator norm ≤2^{-n(S(B)−δ)}/(1−o(1)) (nonzero spectrum equals B marginal; projection on A,R cannot increase bound before normalization). A and R dimensions ≤2^{n(S(A/R)+δ)}; typical A compression may pad dimensions by factor <2 for split.
Random Haar unitary on A=A1A2, dim d1 d2 yields E||ω_A1R−π_A1⊗ω_R||1≤sqrt(d1 d_R Trρ_AR²/d2) (up to factor tending to one). Derive via two-copy swap: twirl F_A1⊗I_A2A2 = a I + b F_A with trace d1 d2² and swap trace d1² d2. Solve a=d1(d2²−1)/((d1d2)²−1), b=d2(d1²−1)/((d1d2)²−1), yielding a≤1/d1,b≤1/d2. Swap identity for purity gives E Tr(ω_A1R−π⊗ρ_R)²=(a−1/d1)Trρ_R²+b Trρ_AR²≤Trρ_AR²/d2. Cauchy-Schwarz trace norm and Jensen give bound above. Choose log d1≈n[(S(A)+S(B)−S(R))/2−O(δ)], log d2≈n[I(A:R)/2+O(δ)], adjust degenerate zero factors by keeping d1=1. Decoupling error→0. Send A2 to Bob; Uhlmann purification (polar decomposition gives maximal overlap) allows Bob isometry recovering target ARB and shared maximally entangled pair of rank d1. Teleport A2 using log d2 ebits and classical messages: net log d2−log d1 per copy→S(R)−S(B)=S(A|B). Converse entropy of entanglement across Bob vs Alice+R initially S(B)+input-ebit rate; final nS(R)+output ebits up to o(n) continuity for finite-rate protocol. LOCC cannot increase mean pure entanglement: other marginal unchanged on average and entropy concavity via A. Vanishing error in exponential dimension yields o(n) correction by eigenvalue variation/entropy continuity; for discarded branches use purification and uniform target closeness. Thus cost ≥S(R)−S(B). This is standard unlimited classical communication and finite entanglement-rate model, not non-i.i.d. or exact single shot.
## D.
Bell plus white noise eigenvalues (1+3p)/4 and (1−p)/4 triple by rank-one projector; both marginals I/2. D forward 2−S, conditional S−1, I=2−S; reverse Σ¼log₂((1/4)/λ), infinite at p=1. Partial transpose |Bell><Bell|^Γ=swap/2, antisym eigenvalue −1/2 hence mixed (1−3p)/4 and triple (1+p)/4. At .5 negative −.125 but S≈1.548795, conditional ≈.548795>0. Independent script verifies all 5 menus and invariants, exact divergent state, 9-decimal rows, invalid inputs and Guess −1.
## Sources/gates
Watrous §5.2.1 PDF p273; Wilde 1106.1445v8 §11.4.2 p330; Horodecki/Oppenheim/Winter Partial Quantum Information quant-ph/0505062v1 (Nature 2005), merging definition/result; full Quantum State Merging and Negative Information quant-ph/0512247v1, theorem2 and lemma6; R. and M. Horodecki quant-ph/9607007v1 (1996) theorem1. Bodies checked, rows1676–1678 HTTP200. No P1/P2/P3 found. Browser baseline all depth/width/theme visits passed automated. #411 logs; #7/#9/#475 pending. Scientific scope supported; release HOLD, independent review required.


## Follow-up under #519 and #526 (Claude, 2026-12-05)

Candidate: `main` at `c93452b`. Lesson changes since the audited main `0c3830f`: none. Verdict: **PASS**, subject to the observer.

Every ledger row above was read again against the candidate lesson, simulator and test:
- All five rows stand; the lesson, simulator and test are unchanged since the audited main. Horodecki and Horodecki Theorem 1 (p. 6) for separable states and Horodecki, Oppenheim and Winter for the merging cost match the lesson.

**Sources.** All references this lesson uses are in the [batch 15 source manifest](../batch-15-sources.md) (watrous-tqi, wilde-qit, horodecki-2005-partial, horodecki-1996-inseparability): fetched logged out, HTTP 200, version, SHA-256, license and the locations checked. The full `--links` replay is recorded under [#523](../reference-links-523.md); none of its 5 environment-blocked links is used by this lesson.

**Gates on the candidate** (details in the [batch 15 index](../batch-15.md)): npm test, build and offline reference check; the independent checks of every lab setting, invalid input and the Guess key; browser checks at 320, 390, 768 and 1280 px; native screen reader and manual WCAG checks (#475).

**Correction after observer review, 2026-12-06.** Row 16,22,34 (negative conditional entropy gives net ebits in asymptotic LOCC merging) is a reported research theorem under the #526 rule: Horodecki, Oppenheim and Winter (2005), SOURCE-VERIFIED against the source body. Section C is an outline, not a full proof: its typical-subspace and continuity steps are only named. The lesson states no more than the published result.

**Ledger for the reported result, 2026-12-06** (completes the correction above, after the second observer review):
- *Source statement and place.* Horodecki, Oppenheim and Winter, [arXiv:quant-ph/0505062v1, p. 2](https://arxiv.org/pdf/quant-ph/0505062v1#page=2): "we go to the limit of many copies of state ρAB and vanishing but non-zero errors in the protocol. We find here that the amount of partial quantum information that Alice needs to send Bob is given by the quantum conditional entropy", allowing "unlimited classical communication"; for a negative value "they end up sharing −S(A|B) Einstein-Podolsky-Rosen (EPR) pairs". The letter has no numbered theorem. The full statement is Theorem 2 of [arXiv:quant-ph/0512247v1, p. 4](https://arxiv.org/pdf/quant-ph/0512247v1#page=4): merging needs R > S(A|B) ebits per copy when S(A|B) is positive; when it is negative, merging works by LOCC and R < −S(A|B) ebits per copy are gained.
- *Why the exception applies.* The proof is the main work of that 23-page paper: the one-shot protocol of Section III (Proposition 4 p. 6, Lemma 6 p. 7, pp. 5–8) and the asymptotic proof of Section IV (pp. 8–11). It is too long to rebuild in this ledger.
- *Model the lesson keeps.* Many i.i.d. copies, vanishing error, free classical communication (LOCC), net ebits per copy. The lesson (`entropy-family.mdx`, engineer level) says "S(A|B) is the net entanglement cost per copy of asymptotic i.i.d. state merging using LOCC; a negative value yields ebits". Nothing is made stronger.
- *Source.* quant-ph/0512247v1 is now in the [batch 15 source manifest](../batch-15-sources.md) and the registry as horodecki-2006-merging: fetched logged out, HTTP 200, SHA-256 and the pages above checked in the local body. The quotes from quant-ph/0505062v1 were checked in its local body (manifest row horodecki-2005-partial).

## Coverage pin (Claude, 2026-12-06)

Reviewed revision of `entropy-family` for [coverage.json](../coverage.json): `eefefc765dc154f65a3e88c5f9357b238f1789dc`, the batch 15 candidate that passed the observer (#411). The inputs the checker tracks for this stop are the same there as on `main` at `1e5b8d3`, apart from this report (#542).

## Scoped refresh for #384 (Claude, 2026-12-11)

Reviewed revision of `entropy-family` for [coverage.json](../coverage.json): `53a84f2d962f126e3cd1ae50b54fc568e038beeb`, the #384 candidate (issue branch `issue-384-gate-lab-contracts` merged with the main merge queue at `62bbb35c5249d355631ff88ea4e927d897361450`). The commit that adds this section changes only this report, other stop reports and coverage.json, so every other tracked input is the same there as at `53a84f2d962f126e3cd1ae50b54fc568e038beeb`. The original report above is kept.

- **Changed input:** `src/lib/sims/gate-lab.ts` only (the #384 gate-lab contract checks). Snapshot diff of the checker inputs between `62bbb35c` and `53a84f2d962f126e3cd1ae50b54fc568e038beeb`: that one path, apart from this report.
- **Why it is tracked here:** `src/lib/sims/gate-lab.test.ts` names no stop and imports `src/lib/quantum.ts`, which this stop uses, so the checker attaches it and its helper `gate-lab.ts` to this stop.
- **Runtime reach:** none. The closure of this stop's MDX, simulator and shared stop components does not contain `gate-lab.ts`, and the only lab is MathLab, whose client loader globs per-stop simulators by name and does not list `gate-lab` (checked with the checker's own `closure`).
- **Claims and outputs:** no lesson text, simulator, Guess or lab input of this stop changed, so every claim, lab setting and Guess answer is the same as in the review above. Focused tests on the candidate: `gate-lab-contracts.test.ts`, `gate-lab.test.ts` and the six affected stop tests, 41/41 pass.
- **Review:** the independent observer reviews this evidence and the candidate before this record counts as reviewed.
