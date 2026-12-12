# resource-theories: independent scientific audit

Audit by GPT, 2026-12-04, [#66](https://github.com/alinademi/quantum-algos/issues/66), [Batch 17 #413](https://github.com/alinademi/quantum-algos/issues/413). Pinned main [fb0c9bf2aad916168dddaa9af3b263e9a7e467cf](https://github.com/alinademi/quantum-algos/commit/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf). Evidence for independent review; no lesson certification or closure.

Scope: One resource framework covering entanglement, coherence, magic and heat. Required Needs: locc, entanglement-measures. All Needs have built lesson files.

Pinned [lesson](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/content/stops/resource-theories.mdx), [simulator](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/resource-theories.ts), [tests](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/resource-theories.test.ts). Shared MathLab, math-lab.ts, Guess.astro and guess.ts inspected. Previous broad HOLD is not a certified pass. Scope at all three levels is checked below; no claim of proving source results merely by reading them.

## Claim ledger

| MDX | Type | Status |
|---|---|---|
| 2–3,16,22,28: free state, resource-preserving CPTP, monotonicity, four resource models | Definitions, selected free-operation classes (not unique) | PROVEN A |
| 5–6,16,28: partial order, entropy not complete for dimension ≥3 | Pure bipartite deterministic LOCC | PROVEN B |
| 22,28: Bell pair to less entangled pair but not reverse; p≤q | sorted two Schmidt values | PROVEN B |
| 32–35 / sim 7–19 | majorization special case, not mixed-state optimizer | PROVEN B: 16 settings, 7 invalid, Guess Yes |

## A. Framework

Free operations preserve free states by definition; deterministic monotone M(Eρ)≤M(ρ) defines monotonicity, stronger average selective condition separate. LOCC maps convex products to convex products branch-by-branch; incoherent Kraus maps preserve diagonality; Clifford conjugation maps Pauli stabilizer generators to Pauli generators; measuring Pauli updates stabilizer subgroup or determines an existing eigenvalue, and discard yields mixtures of stabilizers (trace out kills nonidentity local Paulis). Thus stabilizer free hull preserved. Thermal operation with Gibbs ancilla has global joint Gibbs initial free state, total-energy-conserving unitary commutes with Gibbs, discard returns Gibbs. Different resources genuinely differ: |+⟩ is local free stabilizer but coherent in Z. Source body Chitambar–Gour [1806.06107v3](https://arxiv.org/abs/1806.06107v3), Sec III free maps/measures. No claim free ops uniquely defined by free states.

## B. Independent majorization argument

For pure Schmidt weights x,y descending, deterministic LOCC iff x≺y. Sufficiency: majorization theorem (convex hull of permutations; follows by iterative two-coordinate averaging) gives x=Σ_j w_j P_j y. Alice diagonal measurement K_j=√w_j diag(√((P_j y)_i/x_i)) on support x_i>0. Completeness follows entrywise; arbitrary completion on null subspace. Each outcome gives permuted target amplitudes; both correct permutation locally. Necessity: sum of k smallest eigenvalues of reduced density is min over rank-k projectors tr(Pρ), hence concave and invariant under unitaries. For a local operation on Alice, Bob's average marginal unchanged; concavity implies expected tail sum cannot increase; analogous other side uses Alice marginal and pure Schmidt equality. Compose branches, so for deterministic target tail sums x≥y, equivalent prefix sums x≤y. Applies to arbitrary finite-round deterministic pure-state LOCC and limit via continuity. Nielsen [quant-ph/9811053](https://arxiv.org/abs/quant-ph/9811053), theorem and proof.

Two sorted weights p,q: only prefix p≤q; H'(p)=log₂((1−p)/p)≤0 with strict decrease for p>1/2. For 3 weights (0.4,0.4,0.2), H≈1.521928; other (0.5,0.25,0.25), H=1.5. Prefix crossings .4<.5 but .8>.75 show no deterministic conversion either way. Source .5, target .75 works; reverse fails. All menu entropies, both directions, endpoints and Guess independently matched, no explicit protocol in lab (disclosed).

Disposition: no confirmed scientific defect in this scoped audit; native/manual/source gate and independent reviewer still pending. No lesson PASS.

## Shared check evidence

[Batch 17 evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-413-batch-17-evidence/docs/audits): independent numeric/menu checker, Chromium/axe runner and result logs, scoped reference GET log. All 3,269 existing tests passed; 345 pages built; typecheck 803 files, zero errors/warnings, 181 hints. Independently 181 menu combinations, 64 invalid inputs rejected and all ten Guess answers passed across the batch; tolerance 5.1e-10 absolute for nine-decimal results and relative 5.1e-10 for nonzero heat. The checker validates numeric rows and stated key outcomes, not every prose string. Real Chromium 158.0.8127.0/axe 4.14.1: eight visits per stop at 320/390/768/1280 px in light/dark, all depths, correct/incorrect Guess, keyboard controls, calculation/reset, target sizes, MathML, no console errors/overflow or automated violations. Color-contrast incomplete requires manual check; native AT not available. Scoped logged-out HTTP GET: 51/52 HTTP 200; IBM CHSH lesson anchor returned HTTP 403 (not proof of universally failed link; #9). Canonical full registry metadata command was invoked but had not completed by handoff; #7 remains. No blanket source-access PASS. Review manual/native gate {at}. Independent pre-work observer challenged scope, proof hypotheses, source bodies, exact menu outputs, attribution, and handoffs; actual reviewer remains required.

## Follow-up, 2026-12-11 (Claude, #66)

Base: `main` at `28fde4af7bed548eccb8465dd353f9dc0f5ca255`, merged into this branch. The original ledger above stays as written against pinned `fb0c9bf2`. Its "Batch 17 evidence branch" link points at a moving branch; read it at the issue-413 head [`6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c`](https://github.com/alinademi/quantum-algos/tree/6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c/docs/audits) (12-06 manifest: [batch-17-sources-followup-2026-12-06.json](https://github.com/alinademi/quantum-algos/blob/6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c/docs/audits/batch-17-sources-followup-2026-12-06.json)).

**Repairs and dependencies merged.** None for this stop. The FAIL review (2026-12-08) found no scientific defect; its findings were the shared gates (sync, scoped source manifest, current candidate checks, native AT, `--links` replay). `resource-theories.mdx`, `.ts` and `.test.ts` have no commit since `fb0c9bf2` and are byte-identical to `main`. Shared lab files changed on `main` since the pin (`MathLab.astro`/`math-lab.ts` announcements `549104ff`, `3e7ba994`; lab validation `951b6e12`, #389); the focused tests below run against them.

**Re-verified on the candidate (lines unchanged, numbers re-derived 2026-12-11):**

| Claim | Lines | Status | Check |
|---|---|---|---|
| Myth counterexample | `mdx:6` | PROVEN | H(0.4,0.4,0.2) = 1.521928 bits, H(0.5,0.25,0.25) = 1.5. Prefix sums (0.4, 0.8, 1) vs (0.5, 0.75, 1): 0.4 < 0.5 but 0.8 > 0.75, so neither vector is majorized by the other and, by Nielsen Theorem 1, neither state converts to the other by deterministic LOCC. |
| Two Schmidt values: entropy fixes the order | `mdx:6,22,28` | PROVEN | Sorted p, q ≥ 1/2: the only prefix condition is p ≤ q; h₂ is strictly decreasing on [1/2, 1], so h₂(p) ≥ h₂(q) iff p ≤ q. Bell pair (p = 1/2, 1 ebit) → (3/4, 1/4) (0.811278 ebits) works; the reverse fails. |
| Framework definitions and four examples | `mdx:3,16,22,28` | SOURCE-VERIFIED + PROVEN (§A above) | Chitambar–Gour v3: Definition 1 and "free operations cannot convert any state in F to one not in F", PDF p. 7; incoherent operations PDF pp. 26–27; stabilizer operations (stabilizer ancillas, Cliffords, computational-basis measurement, discard) PDF p. 27; thermal operations Eq. (27) and Gibbs preservation Eq. (28), PDF p. 24; monotonicity and the "on average" selective variant PDF pp. 39–40. A Pauli measurement is a Clifford followed by a computational-basis measurement, so the lesson's list matches. |
| Nielsen majorization theorem | `mdx:28` | PROVEN (§B) + SOURCE-VERIFIED | quant-ph/9811053v2 PDF p. 1, Theorem 1, Eq. (2): ψ → φ by LOCC iff λψ ≺ λφ. |

**Source manifest (new, scoped).** Fetched logged out on 2026-12-11 with `curl -sSL`, default client, no cookies. Bodies kept outside Git (arXiv licences do not grant redistribution); re-fetch from the URL. Text read with macOS PDFKit. Every PDF body is byte-identical to the 12-06 manifest row.

| Key | URL opened | Version | HTTP | SHA-256 of body | Identity | Locations checked |
|---|---|---|---|---|---|---|
| chitambar-2019-resource (lesson link, pick `#page=6`) | https://arxiv.org/pdf/1806.06107v3 | arXiv v3, 62 pages | 200, 1837190 bytes | `50b5ad9fe54e535aec7380e3afa783696995803ebb66e0765ae3023813099a77` | Title "Quantum resource theories", arXiv id | PDF p. 6 §III start (pick anchor opens here); p. 7 Def. 1; pp. 24, 26–27, 39–40 as above |
| nielsen-1999-conversion (lesson link, abs page) | https://arxiv.org/abs/quant-ph/9811053 | abs page, lists v2 | 200, 40465 bytes | `6b10cdc3824eb13f4f42c512e53b1dd4c7839edecae3c3f8a84b9ad18fd52471` (abs HTML; differs from 12-06 `7ed26b47…`, page chrome only) | Title "Conditions for a class of entanglement transformations" | Abstract states the majorization condition |
| nielsen-1999-conversion body | https://arxiv.org/pdf/quant-ph/9811053v2 | arXiv v2, 4 pages | 200, 120033 bytes | `1988b7495a4454eabba68dc012793693db50f0793913aab50f2e2f999546f21d` | Author M. A. Nielsen, arXiv id | PDF p. 1 Theorem 1, Eq. (2) |
| brandao-2015-reversible (pick, abs page) | https://arxiv.org/abs/1502.03149 | abs page, lists v2 | 200, 42039 bytes | `c9ad91f644a1cbf2fe93cb309f1659c9e46b37df4b6bdd0cf3bb76cda80a8b3c` | arXiv metadata title "The general structure of quantum resource theories" (v1, v2 listed); the v2 PDF is titled "A Reversible Framework for Resource Theories", as the registry row notes | Abstract |
| brandao-2015-reversible body | https://arxiv.org/pdf/1502.03149v2 | arXiv v2 (27 Aug 2015), 5 pages | 200, 143196 bytes | `e6c9484b0fcaef16a894537dd69f49dbe788af6811347e6aeca63e16c1b125c8` | Title, authors Brandão and Gour | PDF p. 1 title; pp. 1–4 free states (Learn more reading only; no lesson claim rests on it) |

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0. `node --test src/lib/sims/resource-theories.test.ts`: 3/3 pass. No build or browser run: the lesson, sim and tests are byte-identical to `main`, and the shared MathLab changes carry their own browser checks (#389 and the announcement commits).

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9. This is the only open gate for this stop.
- Native screen reader and manual contrast: not run; tracked in batch issue #496 (AGENTS.md, Done means, #547).
- Shared site shell contrast: #350, outside this stop.
- coverage.json stays `queued` until an independent PASS.

## Link replay record, 2026-12-11 (Claude Sonnet writer, resource-theories)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `resource-theories` (batch 17): None.
