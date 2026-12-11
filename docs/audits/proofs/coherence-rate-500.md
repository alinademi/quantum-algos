# Coherence rates under IO (#500), 2026-12-06 UTC

Current main: `fc4ef7e2987f2c49c44f43202b7465c601b72e53`. Original [stop ledger #65](https://github.com/alinademi/quantum-algos/blob/23cf400b1255a05f9422f49e73a0eb4259afe0a4/docs/audits/stops/coherence-resource.md), original batch #413. Retain the earlier independent derivations of IO monotonicity, the dephasing model and coherence-to-entanglement conversion. This follow-up changes only the operational-rate sentence at `src/content/stops/coherence-resource.mdx:28`, its reference and product tracking.

## Claim ledger addendum

| Claim | Status | Evidence |
|---|---|---|
| IO means a CPTP map with Kraus operators preserving diagonal inputs in every nonzero branch (line 28) | PROVEN | Each operator has at most one nonzero entry in each basis column; see original ledger A. |
| Rate of maximally coherent qubits distilled per input copy is Cr (line 28) | SOURCE-VERIFIED | Winter and Yang 2016, Definition 5 and Theorem 6, PDF p. 3, Eq. (1) p. 4. Fixed finite-dimensional basis, tensor product basis, n independent copies, IO, fidelity →1. Supremum of rates, not a finite-n statement. |
| Minimum rate of maximally coherent qubits consumed per output copy is Cf (line 28) | SOURCE-VERIFIED | Definition 7 and Theorem 8 p. 4; same model, infimum of rates, Cf is the minimum ensemble-average entropy of the diagonal pure state. |
| Lab computations and Guess (lines 22, 28, 32–35) | PROVEN | Original ledger A and independent all-setting replay below. No operational-rate lab claimed. |

The two operational coding theorems are the main result of the published paper. Their lengthy coding proof uses type-class decompositions, pure-state majorization, covering and asymptotic continuity (Appendix B pp. 8–11, actual proof of Theorem 6 pp. 10–11 and Theorem 8 p. 11). Under the current AGENTS.md Science exception (#526) they may be reported exactly rather than presented as a theorem newly proved by the lesson. We name them, give the exact model and distinguish them from independent proof. This is not a self-approved full science or release PASS. The lesson states no stronger finite-copy or different-operation result.

## Independent mathematical support

Let the basis dephasing channel be Δ. On a pure state with amplitudes c_i, diagonal entries p_i=|c_i|² give entropy H(p). For any diagonal σ, expanding the trace in that basis gives D(ρ||σ)=S(Δρ)−S(ρ)+D(Δρ||σ), including infinity when the support condition fails. The last term is nonnegative by relative entropy positivity and vanishes at σ=Δρ. Thus the minimum equals Cr. Product eigenvalues multiply, so the logarithm splits and entropy adds; Δ acts as a product on a tensor-product state. Hence Cr is additive. The original ledger proves its IO monotonicity.

Cf is the convex roof of the pure-state diagonal entropy. For completeness, its additivity is independently shown here. An optimal pure ensemble for a product gives the upper bound Cf(ρ⊗σ)≤Cf(ρ)+Cf(σ), by entropy additivity. For an arbitrary pure ensemble (q_k,ψ_k) of ρ⊗σ, write A,B for the systems and X,Y for their computational-basis outcomes. Within each k, H(X,Y)=H(X)+Σ_x p(x)H(Y|x). Measuring B in its basis gives a pure ensemble of ψ_k's A marginal with average diagonal entropy ≤ H(X), by Shannon entropy concavity. Measuring A gives a pure ensemble of ψ_k's B marginal with average diagonal entropy exactly Σ_x p(x)H(Y|x). Therefore each pure joint entropy is ≥ Cf(ψ_{k,A})+Cf(ψ_{k,B}). Averaging k and using convexity of the convex roof yields ≥ Cf(ρ)+Cf(σ). Minimize over all ensembles. The infimum equals a minimum because finite-dimensional pure-state projectors form a compact set; by Carathéodory a bounded finite ensemble suffices for the minimization of its averaged state and averaged continuous entropy. This establishes additivity, not by itself an operational coding theorem.

## Source manifest

| Registry key | Exact URL and version | HTTP | SHA-256 | License and locations checked |
|---|---|---|---|---|
| winter-2016-coherence | https://arxiv.org/abs/1506.07975v3 (v3, 19 Jan 2016); published PRL 116 120404, DOI 10.1103/PhysRevLett.116.120404 | 200 | `0ca2d67a607b85db9ff5c890c3651973346fd1dc60b67073a1eeb0846b7791eb` | arXiv nonexclusive distribution license, no redistribution |
| winter-2016-coherence | https://arxiv.org/pdf/1506.07975v3 | 200 | `97e4631a2c263788e773c98b2d9badfdfe7133b9b051f82bae34c5421e2c4570` | same; fixed finite basis and IO p2, Definition 5/Thm 6 p3, Eq1/Definition 7/Thms 8–9 p4, Appendix B proof structure pp10–11 |

Both retrieved 2026-12-06 UTC. PDF byte count 272561; source kept outside Git. The unversioned abstract/PDF also returned HTTP 200; unversioned PDF body matched the pinned PDF byte for byte. Other references and claims remain separately tracked in #65 and #413.

## Actual checks

- `npm test`: 3277 tests, all pass. `npx astro build`: 345 pages, exit 0.
- Independent 20 legal settings, 100 numeric and 40 static row comparisons; nine invalid/missing/extra inputs rejected; Guess answer 1/2. Numeric tolerance 5.1e−10 for 9-decimal output; expectation from determinant of the qubit matrix after Z conjugation, not sim formula.
- Real Chromium from isolated npm runtime @sparticuz/chromium 158.0.0: first launch passed 320px then closed after context disposal. Retry with single reused page passed all four viewports 320/390/768/1280, each with three levels, menu changes, Guess, Calculate and Reset; no console error or overflow. Preview used --ignore-lock and was stopped in finally. See `coherence-rate-500-browser.mjs`.
- Plain `python3 scripts/check-ref.py docs/references.md` timed out (exit 124, 120 seconds, no completed output). Diff check clean. No full metadata PASS. Live link replay and accessibility checks not run, assigned to Claude.
- No simulator code changed. Independent final review required. Status blocked; waiting for the live link replay and accessibility checks (Claude) and canonical metadata completion.
