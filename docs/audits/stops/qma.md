# QMA: independent scientific audit
Audit by GPT, 2026-12-04. [Issue #30](https://github.com/alinademi/quantum-algos/issues/30), batch [#409](https://github.com/alinademi/quantum-algos/issues/409). Pinned main commit [53617f0e5751bc717311773f355cad38493e850a](https://github.com/alinademi/quantum-algos/commit/53617f0e5751bc717311773f355cad38493e850a). This is evidence for independent review, not a closure or release certificate.

Curriculum Scope: Quantum NP: problems where a quantum proof can be checked by a quantum computer.

Needs: bqp. All listed Needs exist as built MDX.

Pinned files: [lesson](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/content/stops/qma.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/lib/sims/qma.ts), [tests](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/lib/sims/qma.test.ts); common MathLab.astro, math-lab.ts, Guess.astro and guess.ts inspected. Historical broad audit entry HOLD, not a prior independently certified result.


## Claim ledger

| Original MDX | Type/hypotheses | Status |
|---|---|---|
| 2–6,16,22,28: polynomial-size quantum witness, polynomial verifier, gap, verifier need not find a witness; all NO witnesses fail bound | Uniform circuits, promise inputs, arbitrary density operators and clean ancillas | PROVEN P1. |
| 6,28: BQP⊆QMA, NP⊆QMA, equality unknown; BQP=QMA implies NP⊆BQP | Definitions, ordinary classes | PROVEN containments P2, equality/open explicitly not claimed. |
| 22,28: Bell witness acceptance 1; zero witness 1/2; projector maximum eigenvalue, pure eigenvector suffices | Normalized state, inverse Bell circuit, POVM | PROVEN P1/P4. |
| 28: Marriott–Watrous exponential amplification with unchanged witness | Inverse-poly completeness/soundness gap, polynomial verifier, reversible verifier access | PROVEN P3. |
| 28: Kitaev original BQNP attribution | Historical | SOURCE-VERIFIED Marriott–Watrous references Kitaev §14.2, de Wolf/Watrous definition; original book not legally accessed. UNRESOLVED exact original terminology source #429. |
| 31,35–38; sim:6–17 | E_yes projector, E_no=0; ideal math not search or QMA-hard | PROVEN P4, 8 settings, Guess Yes. |

## P1. Acceptance operator

Embedding J: |ψ>→|ψ>|0^a>, V verifier unitary, output projection P. E=J* V* P V J, so E⪰0 and I−E=J*V*(I−P)VJ⪰0. Born acceptance Tr(Eρ), including mixed adversarial witness. Spectral decomposition E=Σ λ_i |i><i|, weighted convex combination of eigenvalues; maximum λ_max attained by pure top eigenvector. Thus ∃ yes witness achieving ≥2/3, ∀ no witness ≤1/3 equivalent to largest eigenvalue thresholds, not promise on any particular suboptimal yes witness. A verifier cannot infer efficient preparation from existence.

## P2. Containments

BQP verifier simply ignores witness. NP verifier receives computational-basis classical witness of polynomial size; measure witness in basis then run reversible classical predicate; true instance has accepting witness; no instance all bit strings reject, hence every quantum/mixed witness has zero acceptance. Thus BQP and NP⊆QMA. Equality BQP=QMA implies NP⊆BQP by transitivity, no resolution of open ordinary classes. Quantum witness verification may destroy witness, as kid picture states.

## P3. Strong amplification without extending witness

On existing witness + clean workspace define Δ=J J* and Π=V* P V (two orthogonal projectors). Alternate measuring Π (implement V, measure P, uncompute V) and Δ (check all ancillas zero), start in ran Δ. Examine eigenbasis of ΔΠΔ restricted to ran Δ. By two-projection decomposition, an eigenvalue λ∈(0,1) defines a plane: take normalized a in ran Δ and b=Πa/√λ in ran Π; <a|b>=√λ. Complement lines a_perp and b_perp give same absolute overlap √λ. Projections preserve each plane and commuting 1D blocks λ=0,1. Hence alternating projective measurements have conditional probability λ that next outcome matches preceding one (initial Δ outcome 1), regardless of history within plane. The match bits are IID Bernoulli(λ) in that plane. For arbitrary starting witness, different invariant blocks are orthogonal throughout; transcript probabilities are convex mixtures of eigenstate cases, no cheating by coherence. Take r rounds and accept if match frequency ≥(a+b)/2 for original yes/no thresholds a>b. Yes chooses eigenstate λ≥a, no is mixture of λ≤b; Hoeffding gives errors ≤exp(−r(a−b)²/2). With r=poly(n) sufficiently large obtain 2^−poly(n) and unchanged number of witness qubits (extra verifier workspace polynomial), even though no IID witness copies assumed. For λ=0 or1 measurement match probability deterministic; same proof. This is an independent Marriott–Watrous derivation, not naive majority over possibly entangled submitted copies.

## P4. Bell toy

Inverse Bell preparation first CNOT then H⊗I, acceptance projection |00><00| pulls back to |Φ+><Φ+|. Direct linear algebra: <Φ+|Φ+>=1, <Φ+|Φ−>=0, <Φ+|00>=1/√2, <Φ+|01>=0. Yes acceptance {1,0,1/2,0}, max 1; no E=0 gives 0 for all, max 0. Pass threshold 2/3 only for yes/Bell. All 8 combinations compared to exact fractions; display rounds floating drift at 1 correctly, zero support preserved. Guess Yes. Numeric readouts not an experiment or hardness theorem. 

## Sources

- Marriott & Watrous, *Quantum Arthur-Merlin games*, 2005, [arXiv:cs/0506068v1](https://arxiv.org/abs/cs/0506068v1), §3, Theorems 3.2 (Kitaev amplified copy variant) and 3.3 pp.9–13 unchanged witness; P3 above independent two-projector argument.
- de Wolf [lecture notes](https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=127), §14.1; Watrous [Lecture 22](https://cs.uwaterloo.ca/~watrous/QC-notes/QC-notes.22.pdf#page=6), quantum proof verification, actual PDFs downloaded. Complexity Zoo link checked as supplemental.
- Kitaev, Shen, Vyalyi, *Classical and Quantum Computation*, 2002, §14.2. Paid original intentionally not read from unauthorized copy. Marriott–Watrous theorem 3.2 cites this section, but the historical nomenclature itself needs legal original confirmation (#429). No proof depends on original book access.

## Disposition

Definition, containment, POVM, strong amplification and every finite setting independently derived. No numeric/scientific discrepancy found in those claims. Historical attribution verification remains; shared native/manual/access gates remain.

## Checks and handoffs (pinned revision)

- Independently compared all 8 legal menu settings with separate mathematics (absolute tolerance 5.1e−10 for rounded nine-decimal rows), all displayed rows, Guess key and invalid/missing/unknown input cases. Source code and reproducible independent scripts/results in the [batch evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-409-batch-13-evidence/docs/audits). Total: 108 settings, 82 invalid inputs, 10 Guess keys.
- npm test: 3268 passed, 0 failed; npm run build: 345 pages; npm run typecheck: 801 files, 0 errors, 0 warnings, 181 hints. Browser: Chromium 158.0.8127.0 with axe 4.14.1; eight visits per stop (320/390/768/1280 widths in light and dark), 24 depth renders, correct/incorrect Guess and live DOM verdict, Calculate/Reset, every control changed, no overflow/console/axe automated violations; color-contrast flagged for manual check. Reduced-motion media preference set, not full native screen-reader certification. Native AT unavailable; #432.
- Canonical full reference check invoked; no completed result as of this report. 45 scoped reader links tested by logged-out HTTP GET, 41 returned HTTP 200, 4 returned 406/503. Alternative bodies obtained for affected claims where noted; #7 metadata and #9 direct logged-out accessibility remain open. No blanket reference PASS.
- Observer pre-work challenge covered precise query models, independent expected values, source bodies vs theorem proofs and separate review gates. The owner or independent observer must verify these arguments and checks before merging; no self-review.
- Focused handoff(s): [#429](https://github.com/alinademi/quantum-algos/issues/429).

## Follow-up for #429, 2026-12-05

Author: Claude. Observer: Fable sub-agent. Base: `main` at `778cf74`. The ledger above is unchanged.

| Claim (qma.mdx:28) | Status |
|---|---|
| The class is also called BQNP, was first studied by Knill and by Kitaev (published in Kitaev, Shen and Vyalyi 2002), and was named QMA by Watrous | SOURCE-VERIFIED in Kempe, Kitaev and Regev, [arXiv:quant-ph/0406180v2](https://arxiv.org/abs/quant-ph/0406180) §1, p. 2: "This class, which is also called BQNP, was first studied in [Kni96, KSV02]; the name QMA was given to it by Watrous [Wat00]." Kitaev is a co-author, so this is author-approved open material. Which work uses the name BQNP is not verified: the sentence does not say, and the book was not read. (Watrous, arXiv:cs/0009002 p. 2, says Kitaev called the class BQNP, citing Kitaev's 1999 AQIP talk, not the book.) |
| The lesson's thresholds 2/3 and 1/3 fit Kitaev's original definition | SOURCE-VERIFIED in the same paper, §2, p. 4: "in the original definition ε was defined to be 2^{−Ω(\|x\|)} ≤ ε ≤ 1/3", with equivalence over that range shown in [KSV02]. The definition itself is PROVEN equivalent in P1–P3 above. |
| "§14.2" of the 2002 book | Removed from the lesson. The book body was not read, so the lesson no longer gives a section of it. Marriott and Watrous, [arXiv:cs/0506068v1](https://arxiv.org/abs/cs/0506068) §3, p. 8, say Kitaev's amplification theorem (their Theorem 3.2) "appears in Section 14.2 of [KSV02]"; that is their citation, not our reading. |

Lesson change: "(Kitaev, Shen and Vyalyi 2002, §14.2, originally called BQNP; …)" became "(published in Kitaev, Shen and Vyalyi 2002; the class is also called BQNP and was first studied by Knill and by Kitaev, and the name QMA is due to Watrous: [Kempe, Kitaev and Regev 2006, §1](https://arxiv.org/abs/quant-ph/0406180); …)". The same line also had a typo, "E=yes=|Φ⁺⟩⟨Φ⁺| or E=no=0", found when Orca read the page aloud for #432; it now reads "E_yes=|Φ⁺⟩⟨Φ⁺| or E_no=0". The book is named as the historical place of publication only; the reader link and the evidence are the free paper. The registry note for `kitaev-2002-computation` now says the body was not read.

Attempts at the original body: the publisher's free 1999 Russian edition (listed at mccme.ru/free-books) could not be fetched from this environment, and the 2002 English edition is paid. No lesson claim depends on either any more.

### Source manifest (#519)

Local working copies are kept outside Git; none of these licenses allows redistribution. All were fetched logged out on 2026-12-05 with no redirect.

| Key | URL opened | Version | HTTP | SHA-256 of local body | License | Locations checked |
|---|---|---|---|---|---|---|
| kempe-2006-local | https://arxiv.org/abs/quant-ph/0406180 and /pdf/quant-ph/0406180v2 | arXiv v2, 2 Oct 2005 | 200, 200 | 6a38cefb1a1beb397fa7e90d62818aab6de9c21adfa6505426e9eec9fbf2e0fd | arXiv "assumed 1991–2003" license as shown on the abstract page | §1 p. 2; §2 Definition 1 and remark p. 4 |
| marriott-2005-amplify | https://arxiv.org/abs/cs/0506068 and /pdf/cs/0506068v1 | arXiv v1 | 200, 200 | 8c41b42e397c33de3d011528eaf21baa4766e7960710fb856bc3fc8eef1f2e2c | arXiv "assumed 1991–2003" license as shown on the abstract page | §3: Theorem 3.2 and its source remark p. 8; Theorem 3.3 from p. 9 |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=127 | arXiv:1907.09415v6, 27 Aug 2026 | 200 | b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1 | arXiv non-exclusive | p. 127, §14.1 Quantum Merlin-Arthur (QMA) |
| watrous-2006-qcnotes | https://cs.uwaterloo.ca/~watrous/QC-notes/QC-notes.22.pdf#page=6 | Lecture 22, 7 pages | 200 | e893949a1d8e1d784fde47b7e90296624a8704eebfa4ffc8a98bf4cfcd5df45d | none stated | p. 6, "Quantum proofs: QMA" and the formal definition |
| complexity-zoo | https://complexityzoo.net/Complexity_Zoo:Q#qma | live page | 200 | 69bcac909639d76f9246b0a1c568ee1fb3dbf1e71f4c6f27aaf305b4bd16b77f | none stated | anchor `id="qma"` present |
| kitaev-2002-computation | (no reader link; paid book) | 2002 | not opened | none | paid | body not read; named only as the place of publication |

### Checks on the candidate

- `npm test`: 3269 passed, 0 failed. `npx astro build`: 345 pages.
- `python3 scripts/check-ref.py docs/references.md`: 911 sources, 1693 lesson links, 0 problems.
- `docs/audits/batch-13-browser.mjs` (Chromium 1243 headless, axe-core 4.14.1), all 10 batch 13 stops at 320/390/768/1280 px in light and dark: 0 problems, 0 axe violations, no console errors, no overflow; correct and wrong Guess verdicts and every control exercised. axe leaves `color-contrast` for manual review on qma, which is #432.
- `python3 scripts/check-ref.py docs/references.md --links`: 911 sources, 1693 lesson links, 101 problems, none on a qma reference (an observer rerun got 109: the same items plus 8 transient read timeouts, also not qma; the count varies with timeouts). 97 are links this environment's network blocks (60 hosts), and 4 are page mismatches on other stops (fredkin, bernstein-vazirani, superdense, grover-symmetric). All are tracked in [#523](https://github.com/alinademi/quantum-algos/issues/523).
