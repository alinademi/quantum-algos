# Quantum hypothesis testing (#42, batch 15)
Base 0c3830f1f6071d7ce98d86317d57f4be246f0bbd; 2026-12-04. Curriculum 297 Needs state-discrimination and entropy-family, built; files src/content/stops/hypothesis-testing.mdx (locations below), src/lib/sims/hypothesis-testing{,.test}.ts and shared MathLab/Guess/Depth. Observer specifically challenged rank-deficient endpoints and optimality both directions.
| Claim / location | Conditions | Evidence/status |
|---|---|---|
| 2–6,16,22,28: independent many-copy error tradeoff, α false rejection, β false acceptance, distinguish asymptotic from finite | fixed priors/thresholds or fixed α bound; quantum joint effect | PROVEN A–C |
| 28–34: Stein exponent D including support failure | finite-dimensional i.i.d., fixed 0<ε<1 | PROVEN B; explicit dimensional/iid scope repair #469 |
| 3,6,16,22,34: Chernoff minimum and optimal symmetric error exponent | equal priors, i.i.d., support powers at endpoints | FALSE as ambiguous endpoint convention; PROVEN corrected in C; P2 #469 |
| 6,22,34: majority error 1/4,5/32,53/512; D=log₂3/2, C=−log₂(√3/2) | commuting Bernoulli, odd n | PROVEN D |
| 38–41: threshold lab ideal, no general POVM or Stein optimization | listed finite menus | 12/12 independent enumeration, Guess Yes |
## A. Matrix test bound (both optimality and support)
For positive a,b, min over 0≤T≤I of Tr[(I−T)a+Tb] = Tr a−Tr(a−b)_+ by Jordan decomposition, T=support positive part. The bound ≤Tr a^s b^(1−s) follows from this independently reconstructed integral argument (Audenaert et al. theorem 1/lemma 1). For A,B≥0, Δ=A−B, P on positive part, 0<t<1, fractional powers have scalar integral x^t=(sin πt/π)∫u^(t−1)x/(x+u)du, by substitution (spectral extension). Along C=B+vΔ derivative of C(C+u)^−1 is u VΔV with V=(C+u)^−1. Absorb v into Δ, C=B+Δ. Need Tr PBVΔV≥0. In blocks of ±Δ and V, V−VΔV≥uV² (B≥0). Thus Tr PBVΔV=Tr[Δ_+(V−VΔV)_11−u(VΔV)_11]≥u Tr[Δ_+V12V21+V12Δ_-V21]≥0; integration proves Tr PB(A^t−B^t)≥0. For s≤1/2 choose A=a^(1−s), B=b^(1−s), t=s/(1−s). Subtract lemma from Tr P(a−b) to bound Tr a^s(A−B)_+≥Tr(a−a^s b^(1−s)) above by Tr(a−b)_+. Swap for s≥1/2. At endpoints continuity uses support projectors, not I on nullspace.
## B. Stein direct and converse
All logs here base two. Put a=ρ^⊗n,b=2^{nr}σ^⊗n in A: α+2^{nr}β≤[2^{r(1−s)}Trρ^sσ^(1−s)]^n. At s↑1 derivative of log₂ trace is D if supp ρ⊆supp σ by eigenpair expansion and finite support. For r<D, choose s<1 sufficiently close so bracket<1. β≤2^−nr, α→0. If support fails, projection onto outside supp σ at any site accepts ρ with probability→1 while β=0. For converse use eigenvalues λ_i,μ_j of tensor states and overlaps u_ij. Distribution P_ij=λ_i|u_ij|², Q_ij=μ_j|u_ij|²; log likelihood under P i.i.d., expectation D. For any test, restricting to pairs λ_i≤2^{na}μ_j gives sqrt(P_typ)≤√α+2^{na/2}√β by u_ij=<i|(I−T)|j>+<i|T|j>, L2 triangle, (I−T)²≤I−T,T²≤T. If a>D, P_typ→1 by LLN; if β≤2^−nb for b>a, α→1. Combined proves exact exponent for fixed ε, not just weak converse. D=0 identical; both priors equal not required for asymmetry.
## C. Chernoff converse and rank-deficient counterexample
A and tensor multiplicativity give direct. For all effects, Σmin(P_ij,Q_ij)≤2(α+β), from u decomposition as in B and |x+y|²≤2(|x|²+|y|²), minλμ≤λ,μ. For tensor copies of P,Q restrict common support. With Z(s)=ΣP^sQ^(1−s), s* minimizes, tilted distribution R=P^sQ^(1−s)/Z. If interior derivative zero, log P/Q average 0, LLN gives typical |log likelihood|≤nδ with R^n probability→1, hence Σmin(P^n,Q^n)≥Z^n2^−nδ(1−o(1)). At s=0 derivative≥0, tilted mean≥0 so log likelihood≥−nδ; min ≥Q^n2^−nδ; at s=1 symmetric. If common support empty, perfect distinction. Divide logarithm by n, δ→0, constants irrelevant. This establishes converse, including singular states. In original text powers undefined at zero eigenvalues: ρ=|0><0|,σ=I/2 gives Trρ^sσ^(1−s)=2^(s−1) for 0<s≤1; if ρ^0=I the stated min does not exist (s=0 gives 1). With support projector, min=1/2 and exponent=1. Identical gives 0, orthogonal yields infinity. #469 exact fix.
## D. Finite calculation
Likelihood ratio for k ones is 3^(2k−n); odd n majority optimizes equal priors. Enumerate integer weights over 2^n strings /4^n: α=β=1/4,5/32,53/512 for n1,3,5, consecutive two-copy factors 5/8,53/80. D=(3/4−1/4)log₂3, Z(s) symmetric convex (sum exponentials), min at 1/2 gives √3/2. Exact integer sum independent script checks all 12 menu combinations and displayed rows, 9 decimals tolerance 5.1e-10, invalid menus, independently derived Guess Yes.
## Sources and gates
Audenaert et al., Discriminating States: The Quantum Chernoff Bound, quant-ph/0610027v1 (2006 preprint, 2007 PRL), Theorem 1, Lemma 1, Appendix A; Nussbaum–Szkoła quant-ph/0607216v2 (2009), Thms 2.1–2.2 and §3; Ogawa–Nagaoka quant-ph/9906090v1 (2000 IT), Thms 1–2; Tomamichel 1504.00233v5 §7.1 PDF p113; Khatri/Wilde 2011.04672v3 §5.3 p246. Full retrieved bodies. Hiai–Petz CMP 143 (1991) original body not confirmed; see historical originals #476, accessible original strong-converse paper plus proof above. No false original-body pass. Pinned rows1667–1669, scoped links 200. Group #411 full suite/build/typecheck/browser, all baseline visits for this stop passed; #7/#9/#475 remain. FIX original; repair #469 pending review; release HOLD.


## Follow-up under #519 and #526 (Claude, 2026-12-05)

Candidate: `main` at `c93452b`. Lesson changes since the audited main `0c3830f`: #469 (finite-dimensional i.i.d. copies; support-projector convention at the Chernoff endpoints). Verdict: **PASS**, subject to the observer.

Every ledger row above was read again against the candidate lesson, simulator and test:
- The Chernoff row was FALSE at the audited main (no minimum with ρ⁰ = I; counterexample ρ = |0⟩⟨0|, σ = I/2); #469 fixed it, and the corrected statement is PROVEN in section C.
- Stein's lemma (direct and strong converse) and the Chernoff exponent are PROVEN in sections A–C (Audenaert et al. Theorem 1 p. 2 for the trace inequality; Nussbaum and Szkoła Theorem 2.2 p. 7 for the lower bound; Ogawa and Nagaoka Theorem 1 p. 3). The credit to Hiai and Petz 1991 rests on Ogawa and Nagaoka p. 1; the original is a recorded gap in the [historical record](../batch-15-historical.md).

**Sources.** All references this lesson uses are in the [batch 15 source manifest](../batch-15-sources.md) (tomamichel-2016-finite, khatri-2020-principles, audenaert-2007-chernoff, nussbaum-2009-chernoff, ogawa-2000-stein): fetched logged out, HTTP 200, version, SHA-256, license and the locations checked. The full `--links` replay is recorded under [#523](../reference-links-523.md); none of its 5 environment-blocked links is used by this lesson.

**Gates on the candidate** (details in the [batch 15 index](../batch-15.md)): npm test, build and offline reference check; the independent checks of every lab setting, invalid input and the Guess key; browser checks at 320, 390, 768 and 1280 px; native screen reader and manual WCAG checks (#475).

## Follow-up after the observer review (Claude, 2026-12-06)

The observer (Fable sub-agent, #42) passed this lesson with one **P3**, `src/content/stops/hypothesis-testing.mdx:16`: the kid sentence did not say what each long-run limit measures. Repair: #541 commit `42baaaf`, with the observer's wording, merged to `main` in `fa02fc7`. Kid wording only; every ledger row stands.

New candidate: `main` at `fa02fc7`. Verdict unchanged: **PASS**.

**Gates** on `42baaaf`, the #541 candidate, whose lessons, simulators and components match `fa02fc7` exactly (empty `git diff` on the three lesson files, `src/lib` and `src/components`): npm test 3277 pass, 0 fail; build 345 pages; offline reference check 912 sources, 1693 lesson links, 0 problems; batch 15 browser check 80 runs (10 lessons, 320/390/768/1280 px, light and dark), 0 axe violations, 0 problems; Orca 48.9 on the three lessons #541 changed, 280/280 words heard and 20/20 formulas; manual keyboard and contrast pass, 24 visits, 0 problems. Results: [#541 comment](https://github.com/alinademi/quantum-algos/issues/541#issuecomment-7450639698). CI `gate` and `check` on `fa02fc7`: green.

## Coverage pin (Claude, 2026-12-06)

Reviewed revision of `hypothesis-testing` for [coverage.json](../coverage.json): `eefefc765dc154f65a3e88c5f9357b238f1789dc`, the batch 15 candidate that passed the observer (#411). The inputs the checker tracks for this stop are the same there as on `main` at `1e5b8d3`, apart from this report (#542).
