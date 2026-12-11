# Data processing (#44, batch 15)
Base 0c3830f1f6071d7ce98d86317d57f4be246f0bbd; 2026-12-04. Curriculum 302 Needs entropy-family, channels (built). Lines refer to src/content/stops/data-processing.mdx; src/lib/sims/data-processing{,.test}.ts and shared MathLab/Guess/Depth. Observer challenged general noncommuting map and nonmonotonicity as a function of flip probability.
| Locations/claim | Evidence |
|---|---|
| 2–6,16,22,28: CPTP same map contracts relative entropy and trace distance; deterministic distinguishability | PROVEN A,B including support |
| 3,16,22,28: local map cannot increase mutual information | PROVEN B |
| 6,16,22: postselection differs | PROVEN B, explicit example |
| 22,28,32–35: bit-flip example p=.75 to .625, T=.5→.25, D=.7925→.1842 | PROVEN C; 6/6 menu checks |
| 28: historical Uhlmann original inline reader URL | HTTP 503; P2 #472, exact alternative Watrous body; #476 historical access |
## A. Independent mathematical proof of relative-entropy DPI and equality (also supplies #45 and #39)
Finite dimensions, TP CP N; use natural logs temporarily (divide by ln2). If supp ρ not contained in supp σ, RHS infinity, trivial inequality. Otherwise restrict input to supp σ, output to supp σ'=Nσ (Kraus positivity); ρ'=Nρ. Both σ,σ' faithful on those spaces. Φ=N† unital CP; Kraus/Stinespring yields Schwarz Φ(X)†Φ(X)≤Φ(X†X) from compression of a *-representation by isometry. Put V(X√σ')=Φ(X)√σ on Hilbert-Schmidt spaces: norm²≤Trσ'X†X, so contraction. Positive superoperators Δ=Lρ Rσ^-1, Δ'=Lρ' Rσ'^-1 (left/right multiplication commute). For x=X√σ', <Vx,ΔVx>=Trρ Φ(X)Φ(X)†≤Trρ'XX†=<x,Δ'x>; V†ΔV≤Δ'. w=√σ', Vw=√σ and V†Vw=w (norm saturated). Spectral expansion shows D(ρ||σ)=<√σ,f(Δ)√σ> for f(a)=a ln a, f(0)=0: eigenpair overlap λ_i |<i|j>|² ln(λ_i/μ_j).
For positive C, <u,C^-1u>=max_y[2 Re<u,y>−<y,Cy>] by completing square; inverse order and inverse compression follow (restrict y to isometric subspace). Use isometry W=(V,√(I−V†V)) and M=Δ⊕0. For t>0:
<w,(Δ'+t)^−1w>≤<w,(V†ΔV+t)^−1w>≤<Ww,(M+t)^−1 Ww>=<Vw,(Δ+t)^−1 Vw>.
The first identity moment is equal on both states: <w,Δ'w>=<Vw,ΔVw>=1. Norms equal. Scalar integral a ln a=∫_0∞[a/(1+t)−a/(a+t)]dt, continuous at 0; a/(a+t)=1−t/(a+t). Taking scalar spectral expectations and subtracting (finite integrable difference) proves DPI from the displayed inverse order, no unjustified operator monotonicity of x log x. Singular ρ allowed.
Equality, needed by SSA: positive continuous integrand t times resolvent difference integrates to zero only if every t>0 saturates both inequalities. The maximizer is unique, so (M+t)^−1 Ww=W(V†ΔV+t)^−1w, and the PSD inverse difference in first inequality annihilates w. Project onto first component: (Δ+t)^−1 Vw=V(Δ'+t)^−1w. Finite spectra resolvents span spectral projectors (rational partial fractions), so Δ^1/2Vw=VΔ'^1/2w. Consequently √ρ=Φ(√ρ' σ'^−1/2)√σ. Schwarz on X=√ρ'σ'^−1/2 gives ρ≤√σ Φ(σ'^−1/2ρ'σ'^−1/2)√σ; traces both 1, equality. The right-hand Petz map R(Y)=√σ Φ(σ'^−1/2Yσ'^−1/2)√σ is CP, TP on support by dual trace, recovers both states; extend off support by discard/prepare. Conversely recovery implies equality by applying DPI twice. Proof handles unused support without inverses on nullspaces.
## B. Trace distance and correlations
Hermitian ρ−σ=H+−H− with equal traces; TP positivity gives ||N(H+−H−)||1≤TrH++TrH−. Helstrom max effect Tr T(ρ−σ) = Tr H+ = Tdistance; equal priors success (1+Tdistance)/2. Any optimal downstream measurement pulls back to an allowable upstream effect. For product of marginals, local map sends product to product, so mutual information identity #46 + DPI proves monotonicity. Conditional filtering can improve success on selected outcomes: take classical P=(1/2,1/2,0),Q=(1/2,0,1/2); discard shared first symbol gives disjoint distributions with T=1 vs initial 1/2, success half probability. Not deterministic comparison.
## C. Example and endpoints
Bernoulli .75/.25; T=.5,D=.5 log₂3=.79248125. e=.25 gives .625/.375, T=.25, D=.25 log₂(5/3)=.1842414. e=.5 makes identical; e=1 swaps states and returns initial distance, valid since each ≤ original, not monotone with e. Independent six settings, all readouts to 5.1e−10; invalid input and Guess No.
## Sources/gates
Watrous TQI (2018) §5.2.3 theorem 5.35 PDF p288, Wilde 1106.1445v8 §11.9.2 p351, Preskill 1604.07450v5 §10.2.4 p25, body read; Uhlmann CMP 54 21 (1977), original cached body read, §4 Prop14 and §5 Props17–18 Eq62 but author-home PDF HTTP503; Lindblad CMP 40 147 (1975) original not established; #476 tracks exact historical bodies. #472 retains attribution, existing direct Watrous source. No claim exact source access universal. Rows1682–1684 links 200. All baseline browser visits no defects; group #411 logs. #7/#9/#475 open; FIX source access, science independently supported, release HOLD.


## Follow-up under #519 and #526 (Claude, 2026-12-05)

Candidate: `main` at `c93452b`. Lesson changes since the audited main `0c3830f`: #472 (Uhlmann reader link removed; trace distance sentence). Verdict: **PASS**, subject to the observer.

Every ledger row above was read again against the candidate lesson, simulator and test:
- Monotonicity of relative entropy, with support and equality, is PROVEN in section A (Petz's relative modular operator method); trace distance and mutual information in section B; the bit-flip numbers in section C.
- The credits to Lindblad 1975 and Uhlmann 1977 rest on Hayden, Jozsa, Petz and Winter p. 3; the originals are recorded gaps in the [historical record](../batch-15-historical.md).

**Sources.** All references this lesson uses are in the [batch 15 source manifest](../batch-15-sources.md) (watrous-tqi, wilde-qit, preskill-2016-shannon, and hayden-2004-ssa-equality for the credit line): fetched logged out, HTTP 200, version, SHA-256, license and the locations checked. The full `--links` replay is recorded under [#523](../reference-links-523.md); none of its 5 environment-blocked links is used by this lesson.

**Gates on the candidate** (details in the [batch 15 index](../batch-15.md)): npm test, build and offline reference check; the independent checks of every lab setting, invalid input and the Guess key; browser checks at 320, 390, 768 and 1280 px; native screen reader and manual WCAG checks (#475).

## Coverage pin (Claude, 2026-12-06)

Reviewed revision of `data-processing` for [coverage.json](../coverage.json): `eefefc765dc154f65a3e88c5f9357b238f1789dc`, the batch 15 candidate that passed the observer (#411). The inputs the checker tracks for this stop are the same there as on `main` at `1e5b8d3`, apart from this report (#542).

## Scoped refresh for #389 (Claude, 2026-12-11)

Reviewed revision of `data-processing` for [coverage.json](../coverage.json): `937de9e53e8674d279ec087ccc6af3248116c2bb`, the #389 candidate (issue branch `issue-389-dense-lab-config` merged with the main merge queue at `4b33b8e252ba243a87a86871de8ca37967633192`, which includes #384 and #385). The commit that adds this section changes only stop reports and coverage.json, so every other tracked input is the same there as at `937de9e53e8674d279ec087ccc6af3248116c2bb`. Earlier sections are kept.

- **Changed inputs:** `src/lib/guess.ts` (`makeGuess` also rejects non-string or holed choices and choices that look the same after trimming and joining spaces), `src/lib/lab-model.ts` (`validLabModels` rejects holed model lists), `src/lib/sims/math-lab.ts` (`defaults` and `runMathLab` reject non-array or holed controls, options and result rows, and options without a label), and their tests `guess.test.ts`, `lab-model.test.ts` and `math-lab.test.ts`. Snapshot diff of the checker inputs between `4b33b8e252ba243a87a86871de8ca37967633192` and `937de9e53e8674d279ec087ccc6af3248116c2bb`: those six paths, apart from this report.
- **Why it can matter:** this stop's page runs `makeGuess` (Guess), `validLabModels` (Lab badge) and `defaults` and `runMathLab` (MathLab) at build time or in the browser. The new checks only add reasons to reject a malformed author configuration (and reword the options error); they do not change any value returned for an accepted configuration.
- **Before and after:** with [385-reviewed-labs.mjs](../repairs/385-reviewed-labs.mjs) on `4b33b8e252ba243a87a86871de8ca37967633192` (before) and `937de9e53e8674d279ec087ccc6af3248116c2bb` (after): the Guess passes `makeGuess` with the same question, choices, answer 0 and why; the Lab model "Math calculation" passes `validLabModels`; `defaults` gives the same starting values; all 6 settings of e (6 options) return the same rows and screen-reader sentence; the 3 invalid-input cases (extra key, each missing key, each unlisted value) give the same errors and shown messages. The full outputs for all 20 reviewed stops are byte-identical (SHA-256 `cf31d13022ed5af3922956c723649a47550dabf77c0ef1cab4b014c522e0dad5`, the same file as [385-reviewed-labs.json.gz](../repairs/385-reviewed-labs.json.gz)).
- **Claims:** no lesson text, simulator, Guess or lab input of this stop changed, so every claim in the review above is unchanged.
- **Tests on the candidate:** `npm test` 3333/3333; focused (`guess`, `lab-model`, `math-lab`, `math-lab-loader` and the 20 reviewed stop tests) 74/74.
- **Review:** the independent observer reviews this evidence and the candidate before this record counts as reviewed.
