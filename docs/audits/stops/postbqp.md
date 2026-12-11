# PostBQP (#29)

Audited main: `53617f0e5751bc717311773f355cad38493e850a`, checked 2026-12-04 (Vancouver). Issue #410.

**Verdict: FIX (verification gates only).** No confirmed scientific or implementation defect in the pinned page. Native/manual #441 and full references gate remain open.

| Claim ID and location (src/content/stops/postbqp.mdx) | Evidence disposition |
|---|---|
| PB1 L2–6,16,22,28 positive-event postselection, exponential rarity, free mathematical condition vs physical cost | PROVEN A conditional probability = joint/flag with flag>0; geometric waiting mean 1/f; 12 setting exact rational check. |
| PB2 L3,16,22,28 PostBQP=PP | PROVEN proof 1, finite gate set and uniform circuits, strict PP sign, nonzero events. |
| PB3 L3,16,22,28 exact classical sampling implies PH collapse via PostBPP | PROVEN proof 2, all-instance exact distributions; PH noncollapse is a conjecture. |
| PB4 L22,28 TV insufficient for rare conditional | PROVEN proof 3; no approximate-sampling implication. |
| PB5 L31–end ideal lab, prerequisite, Guess | 12 settings; exact integer/rational arithmetic, tolerance 5.1e-13 on joint/flag decimal values. |

1. Hadamard+Toffoli real universal circuits with classical control and finite gates: after h Hadamards amplitude integer sum of signs divided by 2^(h/2). Square by pairs of equal-output paths; sign of P(A=1,P)-P(A=0,P) is GapP, since noncontributing path pairs cancel by balanced branches. Thus postselected bounded-error decision is PP; standard universal gate replacement must have accuracy small relative to minimum positive event, which is >=2^-poly in the exact algebraic model. Conversely let s=#accepting seeds among N=2^n, PP strict s>N/2. Pad four blocks of N seeds, accepting 2s+N-1, with other seeds rejected, so s'>0 (pad n>=1) and no ties at M/2, M=4N. Prepare equal superposition of seeds, evaluate boolean function, apply H to seed register and condition seeds zero: amplitudes proportional to (M-s',s'). Controlled H on output and condition output 1 gives the new qubit amplitudes proportional to (alpha*s', beta*(M-2s')/sqrt2). Choose powers-of-two relative positive alpha,beta using postselected Hadamard ancillas (attenuate one branch by 2^-i). Range of O(n) ratios contains one with absolute ratio in [1,2]. For positive sign this gives X-plus probability >=.9, whereas negative sign gives <=.5 for every ratio. Independent conditional repetitions O(log n) per ratio distinguish by a .7 threshold and union bound. Accept PP case when no positive test; all postselection events positive because s'>0 and each branch independent. This independently handles strict PP ties; conditional cost not experimental.
2. If classical polytime exact sampler exists, use its outputs and same postselection, hence PP subset PostBPP. Let S be seeds satisfying an event. Pairwise independent affine hashing to k bits gives expected surviving count lambda=|S|/2^k, variance<=lambda, so lambda/(1+lambda)<=P(nonempty)<=lambda; NP decides nonempty. Repeated hashes over k find constant-factor count, Cartesian power of the seed set and root amplify multiplicative accuracy to any fixed factor. Count flag and joint, compare ratio at 1/3 vs 2/3. PostBPP subset BPP^NP. Relativized probabilistic cover argument: amplify until error tiny compared to number t of random bits; yes accept set can cover all seeds with t+1 translations by random-shift existence/union bound; no total coverage <1 for any t+1 translations. Quantifiers exist shifts, forall seeds, oracle predicate P^NP in Pi2 by transcript verification; complement likewise. Thus BPP^NP subset Sigma3∩Pi3. Toda PH subset P^PP gives PH subset BPP^NP subset Sigma3 by amplifying polynomial oracle calls; collapse. Independently rechecked pinned batch-12.md Toda closure (parity isolation, amplification, parity lift 3x²-2x³ modulo powers of 2 and quantified closure), not merely the lesson's assertion. Exact all-circuit sampling obligation is not practical for arbitrary irrational probability encodings; theorem uses stated ideal finite-gate model. Standard PP strict threshold and polynomial probability encodings retained.
3. Explicit rare flag f: p=(f,0,1-f) on (accept flag,reject flag,no flag); q=(0,f,1-f). TV=f can tend exponentially small while conditional accept goes from 1 to 0. Student f=1/256, conditional 3/4, joint 3/1024; independent geometric mean sum_{k>=0}(1-f)^k=1/f.

Primary bodies checked 2026-12-04: Aaronson (2005), *Quantum Computing, Postselection, and Probabilistic Polynomial-Time*, arXiv:quant-ph/0412187, main proof; Bremner–Jozsa–Shepherd (2011), *Classical simulation of commuting quantum computations implies collapse of the polynomial hierarchy*, arXiv:1005.1407 theorem and class argument. BQP prerequisite is built. No hardware or runtime claim beyond conditioning cost.


**Shared implementation evidence**: original lesson Mdx, matching simulator/test and shared MathLab/Guess inspected. [Batch 14 index](../batch-14.md) links the pinned reproducible check and logs for all 157 settings, 86 invalid inputs, 10 Guess keys, 80 browser visits, 240 depth renders, 416 option changes, 3268 baseline tests, 345-page build and sequential Astro check. Numerical decimals compared at half-last-place tolerance plus small floating tolerance; exact counts/support compared exactly. Browser automated results are not manual/native AT certification. Full reference command timed out (124), offline registry structure passed; source-specific access outcomes in batch evidence. Pre-work observer challenged assumptions; no self sign-off or coverage promotion.


## Follow-up under #519 and #526 (Claude, 2026-12-05)

Candidate: `main` at `02db55b`. Lesson changes since the audited main `53617f0`: none. Verdict: **PASS**, subject to the observer.

Every ledger row above was read again against the candidate lesson, simulator and test:
- PB1–PB5 stand. The lesson, simulator and test are unchanged since the audited main.
- PB2 (PostBQP = PP) is PROVEN in proof 1, not reported: Aaronson notes the proof is about one page, so the #526 exception does not apply. Its two directions follow Aaronson Definition 1 (p. 3), Proposition 2 and Theorem 4 (p. 4).
- PB3 is PROVEN in proof 2 (exact sampling gives PP ⊆ PostBPP ⊆ BPP^NP ⊆ Σ₃ ∩ Π₃, then Toda); it matches Bremner–Jozsa–Shepherd Corollary 1 (p. 10), eq. (3) (p. 7) and post-BPP = BPPpath (p. 5).

**Sources.** All references this lesson uses are in the [batch 14 source manifest](../batch-14-sources.md) (aaronson-2005-postselection, complexity-zoo, bremner-2011-iqp): fetched logged out, HTTP 200, version, SHA-256, license and the locations checked. The full `--links` replay is recorded under [#523](../reference-links-523.md); none of its 5 environment-blocked links is used by this lesson.

**Gates on the candidate** (details in the [batch 14 index](../batch-14.md)): npm test, build and offline reference check; the independent checks of every lab setting, invalid input and the Guess key; browser checks at 320, 390, 768 and 1280 px; native screen reader and manual WCAG checks (#441).

## Coverage pin (Claude, 2026-12-06)

Reviewed revision of `postbqp` for [coverage.json](../coverage.json): `f0d29aa82480aeddd2c07936efbfb9a7cd927b5e`, the batch 14 candidate that passed the observer (#410). The inputs the checker tracks for this stop are the same there as on `main` at `1e5b8d3`, apart from this report (#542).
