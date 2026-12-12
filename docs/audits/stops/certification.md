# certification — independent scientific audit (#71)

**Audited revision:** `5d178f4177ded5ec3e49d8d11917341f2ebace3b` (main), 2026-12-04 (Vancouver). [Issue #71](https://github.com/alinademi/quantum-algos/issues/71); [Batch 18 #414](https://github.com/alinademi/quantum-algos/issues/414). Evidence only; no lesson, simulator, curriculum or coverage fingerprint change. Review pending; not a release certificate.

**Scope:** [docs/curriculum.md#L328](https://github.com/alinademi/quantum-algos/blob/5d178f4177ded5ec3e49d8d11917341f2ebace3b/docs/curriculum.md#L328): DFE, witnesses, benchmarks to check specified claims. Required Needs: distance-measures, tomography. Read the pinned [src/content/stops/certification.mdx](https://github.com/alinademi/quantum-algos/blob/5d178f4177ded5ec3e49d8d11917341f2ebace3b/src/content/stops/certification.mdx), [src/lib/sims/certification.ts](https://github.com/alinademi/quantum-algos/blob/5d178f4177ded5ec3e49d8d11917341f2ebace3b/src/lib/sims/certification.ts), [src/lib/sims/certification.test.ts](https://github.com/alinademi/quantum-algos/blob/5d178f4177ded5ec3e49d8d11917341f2ebace3b/src/lib/sims/certification.test.ts), shared MathLab/Guess/kernel contracts and the relevant information, protocol or hardware seam evidence. The earlier seam/broad audits are consistency evidence, not replacements for this ledger.

**Acceptance:** independently test all actual claims and examples, exact permitted lab inputs and Guess, primary source bodies and reader access, all three reading levels and applicable verification gates. Pre-work independent observer challenged: trusted measurements, Pauli estimator confidence and cost, witness vs full reconstruction. Owner/independent reviewer still must review this evidence before any merge.

## Claim ledger
All line numbers refer to the pinned lesson MDX unless specified. Definitions/postulates and model assumptions are distinguished from derived consequences. Math uses normalized states, leftmost qubit first, rightmost operation first, and entropy in bits.

| Claim ID | Claim / location | Type/domain | Evidence status | Independent evidence / counterexample | Finding or gate |
|---|---|---|---|---|---|
| certification-01 | Targeted certificate vs entire characterization; benchmark tests task, not gates (2–6,16,22,28) | Claim/trust/model definition | **SOURCE-VERIFIED** | Eisert et al., certification/benchmark taxonomy; RB proof in companion #72 |  |
| certification-02 | Bell-projector Pauli expansion; correlations (+1,−1,+1) and noisy fraction 1/2 gives 5/8 (22,28) | Trusted 2-qubit Pauli expectations | **PROVEN** | P1 expansion and trace |  |
| certification-03 | F>1/2 witnesses entanglement; negative W not fidelity 1 (22,28) | Separable states, pure Φ+ target | **PROVEN** | P1 Cauchy-Schwarz plus convexity |  |
| certification-04 | F=2^-n sum_P t_P u_P; DFE sampling t_P²/d and ratio (28) | Pure target, independent Pauli shots | **PROVEN** | P2 orthonormal basis, mean and variance |  |
| certification-05 | ℓ=ceil(1/(ε²δ)), ±2ε confidence ≥1−2δ; expected copy bound 1+1/(ε²δ)+(2d/ε²)ln(2/δ) (28) | ε>0, 0<δ<1/2, independently prepared copies, sampling access | **PROVEN** | P2 Chebyshev + Hoeffding, expectation; not time complexity |  |
| certification-06 | Well-conditioned α nonzero coefficient lower bound gives O(log(1/δ)/(α²ε²)); stabilizer α=1 (28) | α>0; amended sample count via Hoeffding | **PROVEN** | P2 bounded estimator, stabilizer signs |  |
| certification-07 | Bell witness lab exact p in {0,.25,.5,.75,1}, Guess Yes; no finite confidence (32) | Ideal mixture not data | **PROVEN** | P1 and numeric checker |  |

## Independent derivation and falsification
**P1.** Applying XX,YY,ZZ to |Φ+⟩ returns respectively +,−,+ eigenvalues; (II+XX−YY+ZZ)/4 has diagonal 1/2 at 00,11 and off-diagonal 1/2 between them, rest zero, so equals Π. Orthogonal Pauli trace gives tr(XXρ)=p etc. F=p+(1−p)/4. For any unit product |a⟩|b⟩, squared overlap = |a₀b₀+a₁b₁|²/2≤1/2 by Cauchy-Schwarz; convexity extends to mixed separable ρ. W=I/2−Π therefore detects entanglement when F>1/2. It is not a necessary witness for every entangled state: an orthogonal Bell state has F=0. At p=.5, F=.625,W=−.125, no exact fidelity-one claim; at p=1/3 W=0 (boundary not in menu), p=.25 W=.0625. At p=0 and 1, F=.25 and 1.

**P2.** Pauli trace inner product tr(PQ)=dδPQ implies A=(1/d)sum_P tr(PA)P. For t_P=tr(PΠ), u_P=tr(Pρ), purity implies sum t²=d. Sampling q=t²/d, X=u/t has mean F and E X²=(1/d)sum_{t≠0}u²≤tr(ρ²)≤1. Chebyshev bounds mean of ℓ independent samples beyond ε by 1/(ℓε²)≤δ. With m_i measurements of ±1, the conditional scaled empirical mean has independent summands of width 2/(ℓ m_i |t_i|). Choose m_i=ceil(2 ln(2/δ)/(ℓ ε² t_i²)). Sum squared ranges≤2ε²/ln(2/δ). Hoeffding gives ≤δ conditional estimation failure. Union bound → error ≤2ε with probability ≥1−2δ. E total copies≤ℓ+ 2 ln(2/δ) times number of nonzero t divided by d ε²≤ 1+1/(ε²δ)+(2d/ε²)ln(2/δ). For nonzero |t|≥α, |X|≤1/α, so Hoeffding chooses ℓ=O(log(1/δ)/(α²ε²)); m_i bounded by corresponding ceil, sum O(same). Stabilizer expectation is ±1 if in signed stabilizer, otherwise zero (anticommutes with some generator). The derivation counts copies/settings, not classical cost of generating q or computing t, and assumes trusted measurement access. Source uses repeated settings, not necessarily distinct settings.

## Source bodies checked
Checked 2026-12-04. Versions/locations below are actual body evidence, not abstract checks. Full numerical experiment reproduction is not claimed.
- Flammia & Liu, *Direct Fidelity Estimation from Few Pauli Measurements*, PRL 106, 230501 (2011), DOI 10.1103/PhysRevLett.106.230501, [1104.4695v3](https://arxiv.org/pdf/1104.4695v3), eqs.2–10, p.2 “Well-conditioned states”. All constants cross-checked against the body.
- Eisert et al., *Quantum certification and benchmarking*, Nat. Rev. Phys. 2, 382 (2020), [1910.06343v2](https://arxiv.org/pdf/1910.06343v2), state certification, benchmarking and assumptions; Kliesch & Roth [2010.05925v3](https://arxiv.org/pdf/2010.05925v3), state fidelity, trusted measurements and §III.C. No claimed finite-shot experiment.

## Lab and release evidence
- Independently checked **5** settings/cases and Guess answer **Yes (F=5/8)** with the [batch checker](https://github.com/alinademi/quantum-algos/blob/issue-414-audit-batch-18/docs/audits/batch-18-check.mjs) (Node v24.22.3, `node docs/audits/batch-18-check.mjs`); reject missing, unknown and out-of-menu fields via runMathLab. Mathematical proof above is separate from finite regression evidence. Shared lab renders labels, calculated rows and reset; no physical shots or device measurements unless explicitly stated in the model (none here).
- Pinned baseline: `npm test` 3,269 passed, zero failed/skipped; `npm run typecheck` 0 errors/warnings, 181 hints; `npm run build` 345 pages. Coverage inventory check completed, 240 historical/100 queued stale warnings, 0 reviewed entries. These checks ran on the unchanged pinned runtime, not a future repair.
- Real Chromium 158.0.8127.0, Playwright, axe-core 4.14.1: 8 visits for this stop (320/390/768/1280px, light/dark, reduced motion); 24 level scans, keyboard level/Guess, wrong and right answer, control recalculation, reset, target sizes, overflow, MathML and console checks. No automated violations or runtime errors. Axe incomplete color-contrast; native AT not available. [Batch browser script](https://github.com/alinademi/quantum-algos/blob/issue-414-audit-batch-18/docs/audits/batch-18-browser.mjs) and [results](https://github.com/alinademi/quantum-algos/blob/issue-414-audit-batch-18/docs/audits/batch-18-browser-results.jsonl); native/manual gate [#502](https://github.com/alinademi/quantum-algos/issues/502). No deployment or independent CI run claimed.
- Scoped reader links: [batch link log](https://github.com/alinademi/quantum-algos/blob/issue-414-audit-batch-18/docs/audits/batch-18-link-results.txt); 38/42 GET 200, four IBM course URLs returned 403 via curl but their body was accessible via public web retrieval; global reader-access [#9](https://github.com/alinademi/quantum-algos/issues/9) and canonical registry replay [#7](https://github.com/alinademi/quantum-algos/issues/7) remain separate. No uninterrupted full reference command completion observed at report time. Neither status nor body access is a scientific proof.

**Disposition:** No new defect in stated model; finite lab does not constitute experimental certification, and DFE proof is conditional on the specified sampling/measurement access. Audit evidence ready for independent review; no unconditional lesson PASS, no self-approval. The native/manual gate and global registry checks remain open.

## Follow-up, 2026-12-11 (Claude, #71)

Base: `main` at `28fde4af7bed548eccb8465dd353f9dc0f5ca255`, merged into this branch. The original ledger above stays as written against pinned `5d178f41`. Its batch checker, browser and link-log links point at the moving `issue-414-audit-batch-18` branch; read them at its head [`0c98c00a049756a4c2ae3dffe1998db48ff5931d`](https://github.com/alinademi/quantum-algos/tree/0c98c00a049756a4c2ae3dffe1998db48ff5931d/docs/audits) ([checker](https://github.com/alinademi/quantum-algos/blob/0c98c00a049756a4c2ae3dffe1998db48ff5931d/docs/audits/batch-18-check.mjs), [browser results](https://github.com/alinademi/quantum-algos/blob/0c98c00a049756a4c2ae3dffe1998db48ff5931d/docs/audits/batch-18-browser-results.jsonl), [link log](https://github.com/alinademi/quantum-algos/blob/0c98c00a049756a4c2ae3dffe1998db48ff5931d/docs/audits/batch-18-link-results.txt), [12-06 source JSON](https://github.com/alinademi/quantum-algos/blob/0c98c00a049756a4c2ae3dffe1998db48ff5931d/docs/audits/batch-18-sources-followup-2026-12-06.json)).

**Repairs merged: none touching this stop.** `git log 5d178f41..28fde4af` on `certification.mdx`, `certification.ts` and `certification.test.ts` is empty; all three are byte-identical to `main`. The FAIL review (2026-12-08) found no scientific defect; it asked for the current tree, a scoped source manifest and synchronized checks.

**Re-verified on the candidate (current lesson lines).** Numbers re-derived with an independent pure-Python script (explicit 4×4 matrices from kets and Kronecker products, not the sim).

| Ledger row | Current text and lines | Status | Check |
|---|---|---|---|
| 01 | `mdx:3`, `mdx:6`, `mdx:16`, `mdx:22`, `mdx:28` certificate vs characterization; benchmark tests its task; RB gives average error | SOURCE-VERIFIED | Eisert et al. 1910.06343v2 PDF p. 2 §b "Classifying quantum certification" (assumptions, trust levels, benchmark as figure of merit) and PDF p. 7 Table I (DFE: fidelity estimate, i.i.d., trusted measurements; RB: average gate fidelity). |
| 02 | `mdx:22`, `mdx:28` Φ+ projector (II+XX−YY+ZZ)/4; correlations p, −p, p; F = 5/8 at p = 1/2 | PROVEN | Projector identity max entry difference 1.1e−16. For ρ = pΠ + (1−p)I/4: XX, YY, ZZ = p, −p, p and F = (1+3p)/4 for p = 0, .25, .5, .75, 1 (0.25, 0.4375, 0.625, 0.8125, 1). |
| 03 | `mdx:22`, `mdx:28` F > 1/2 witnesses entanglement; negative W is not fidelity one | PROVEN | |⟨Φ+\|ab⟩|² = |a₀b₀+a₁b₁|²/2 ≤ 1/2 by Cauchy–Schwarz, convexity for mixtures; random search over 2·10⁵ product states peaks at 0.4999962. W = 1/2 − F: 0.25, 0.0625, −0.125, −0.3125, −0.5; boundary p = 1/3 gives W = 0 (not a menu option). |
| 04 | `mdx:28` F = 2^(−n) Σ_P tr(PΠ)tr(Pρ); weight tr(PΠ)²/2ⁿ; ratio estimator | PROVEN / SOURCE-VERIFIED | Bell target, p = 1/2: weights sum to 1, E X = 0.625 = F, E X² = 0.4375 ≤ tr ρ² = 0.4375. Flammia–Liu 1104.4695v3 PDF p. 1 Eq. (2) (χ_ρ(k) = tr(ρW_k/√d), so Pr(k) = χ_ρ(k)² = tr(ρW_k)²/d), PDF p. 2 Eqs. (3)–(4). |
| 05 | `mdx:28` ℓ = ⌈1/(ε²δ)⌉, ±2ε with probability ≥ 1−2δ, copies ≤ 1+1/(ε²δ)+(2d/ε²)ln(2/δ) | PROVEN / SOURCE-VERIFIED | Flammia–Liu PDF p. 2 Eqs. (5)–(10). The m_i of Eq. (6) make the Hoeffding tail exactly 2exp(−ln(2/δ)) = δ (checked at ε = 0.1, δ = 0.05, ℓ = 2000), so "log" in the paper is the natural log, as the lesson writes. |
| 06 | `mdx:28` well-conditioned α: O(ln(1/δ)/(α²ε²)); stabilizer α = 1 | SOURCE-VERIFIED / PROVEN | Flammia–Liu PDF p. 2 "Well-conditioned states" (|X| ≤ 1/α, Hoeffding; stabilizer α = 1, W state α = 1/n). |
| 07 | `mdx:32` Lab intro, model "Math calculation", notShown; Guess Yes at p = 1/2 | PROVEN | All 5 menu values match the script; focused tests 2/2. |

**Source manifest (scoped).** Fetched logged out on 2026-12-11 with `curl -sSL`, default client, no cookies. Bodies kept outside Git (arXiv non-exclusive licence); re-fetch from the URL. Text read with macOS PDFKit. All three PDFs are byte-identical to the 12-06 JSON; arXiv abstract pages are dynamic HTML, so their hashes differ from 12-06 while title and version match.

| Key | URL opened | Version | HTTP, bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| flammia-2011-dfe (lesson link, pick) | https://arxiv.org/abs/1104.4695 | abstract page, latest v3 | 200, 40295 | `9e89999492a33728cec30291218dd19689fdfe2fe7f6273d6ddc759f59b421e5` | Title "Direct Fidelity Estimation from Few Pauli Measurements", [v3] | Abstract page; body below |
| flammia-2011-dfe (body) | https://arxiv.org/pdf/1104.4695v3 | arXiv v3 (30 Apr 2011) | 200, 220494 | `4dcff49754dd1eb7964520cf82851fa9d2ce0adba611e33f0f34bdabb2bc3d00` | arXiv id and title on PDF p. 1 | PDF p. 1 two assumptions (pure target, Pauli measurements), Eqs. (1)–(2); PDF p. 2 Eqs. (3)–(10), "Well-conditioned states" |
| kliesch-2021-certification (pick) | https://arxiv.org/abs/2010.05925v3 | abstract page v3 | 200, 41406 | `803bb6a7cee9d8bd3ff1474c84595b1e09b2283c96f538d782bf1c9489a62dc6` | Title "Theory of quantum system certification: a tutorial" | Abstract page |
| kliesch-2021-certification (body) | https://arxiv.org/pdf/2010.05925v3 | arXiv v3 | 200, 3269086 | `3e144347fed6d0dc164ba84c41f63146b5cfcba0a6e5852251c6af2b7c499634` | Title on PDF p. 1 | PDF p. 19 fidelity witnesses; PDF p. 20 §II.H Direct fidelity estimation (pure target, Pauli expansion, importance sampling) |
| kliesch-2021-certification (journal page, registry note) | https://journals.aps.org/prxquantum/abstract/10.1103/PRXQuantum.2.010201 | journal abstract page | 200, 152441 | `772c43b7972c7888d0d9cea125115b44db305bd8367c28711d25ab768fc71144` | Page title "Theory of Quantum System Certification \| PRX Quantum" | Registry row noted HTTP 403; this run returned the article page. Not a lesson link. |
| eisert-2020-certification (lesson link, pick) | https://arxiv.org/abs/1910.06343v2 | abstract page v2 | 200, 41180 | `d79b269da93c60dadc4c2bde31c58c7c8210cce9022ca7e2034834bb4935048f` | Title "Quantum certification and benchmarking" | Abstract page |
| eisert-2020-certification (body) | https://arxiv.org/pdf/1910.06343v2 | arXiv v2 (29 Feb 2020) | 200, 1191650 | `f7a8e4df1d960c3e8a2351aab717d8eba53d3f77f6b305c5df8f7c1b94a8d6b7` | arXiv id and title on PDF p. 1 | PDF p. 2 §b; PDF p. 7 Table I |

No paywalled original is needed: the Flammia–Liu arXiv v3 is the authors' version of PRL 106, 230501.

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0. `node --test src/lib/sims/certification.test.ts`: 2/2 pass. Lesson, sim and tests are byte-identical to `main` `28fde4af`, so no new build or browser run here; the 12-06 functional browser run (4 widths) covered the unchanged files on the current MathLab.

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9.
- Native screen reader and manual contrast: not run; batch issue #502 (AGENTS.md, Done means, #547).
- Shared site shell contrast: #350, outside this stop.
- Branch CI on this exact candidate must be green before merge.
- coverage.json stays `queued` until an independent PASS.

## Link replay record, 2026-12-11 (Claude Sonnet writer, certification)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `certification` (batch 18): None.
