# Batch 16 stop audit: entanglement-measures (#58)

December 4, 2026. Pinned main 67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c. Parent #412.

**Verdict: FIX #393/#477; HOLD shared gates.** No independent final review yet; no release PASS.

## Scope and inputs

Curriculum row 314:

| entanglement-measures | Entanglement measures | schmidt, von-neumann-entropy, separability | - | Advanced | - | Ways to put a number on entanglement: entropy of entanglement, concurrence, negativity, distillable, squashed. | Wootters, PRL 80, 2245 (1998); Vidal and Werner, PRA 65, 032314 (2002); Plenio and Virmani, QIC 7, 1 (2007) |

Needs: schmidt, von-neumann-entropy, separability. Verified built or bridged by source lesson links. Inspected all three reading levels, frontmatter, myth, Lab/Guess, shared MathLab and its validation contract, corresponding tests, simulator and cited earlier evidence. Actual pinned source: [lesson](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/content/stops/entanglement-measures.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/entanglement-measures.ts), [tests](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/entanglement-measures.test.ts).

## Claim ledger

Locations L refer to the pinned MDX; S to simulator. Equivalent statements grouped only where same hypothesis. Independent argument [P9](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16-proofs.md), also [shared record](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16.md).

| Claim | Pinned lines and exact claim/excerpt | Hypotheses | Evidence status | Proof, defect or next step |
|---|---|---|---|---|
| 1 | 2–3,16,30,43 “do not increase under ... LOCC” | strong vs deterministic | FALSE | P2 #393 .2 probability filtering Bell success increases E,C,N; engineer deterministic already correct |
| 2 | 3,6,18,22,28,46,49 “Entropy ... pure ... uncertainty in one part”; I/4 not entangled | pure bipartite only | PROVEN | P9 Schmidt and product mixture |
| 3 | 3,18,22,32,37,51–57 “Concurrence ... 0 to 1”, spin-flipped spectrum, “C²” | two qubit | PROVEN | P9 convex roof, Takagi, phases and equal concurrence |
| 4 | 3,18,22,33,37,59–66 “Negativity ... negative eigenvalues”; 2×2,2×3 PPT iff separable | partial transposition one subsystem | PROVEN | P9 positivity trace norm, prior batch05 A9/A10 |
| 5 | 3,20,22,34,37,68 “Distillable ... best long-run yield ...”; all 2-qubit entangled positive | iid LOCC fidelity tending 1 | PROVEN | P9/P10 filtering, recurrence hashing |
| 6 | 3,20,22,35,37,70–82 “half ... conditional ... extensions ... upper-bounds ...” | quantum extensions inf, SSA | PROVEN | P9 monotone, pure, product additivity, continuity and bound |
| 7 | 37; sim:29,53 “Bell fraction of 1/2 ... C=1/4 ...” | x is mixture coefficient, not overlap | FALSE | P1 #477 F=(1+3x)/4; x=.5 means F=.625 |
| 8 | 57,82,84 “E_D≤E_sq≤E_F”; equality pure; family separable x≤1/3 | finite dimension, specific Bell family | PROVEN | P9/P10 derivations and explicit separable mixture |
| 9 | 84,88–91 “lab ... exact values for pure or separable ... positivity” | 12 settings, no unknown rate computation | PROVEN | independent spectra and rows |

## Sources and tests

Wootters quant-ph/9709029 Eqs9–10 pp4–7; Vidal Werner quant-ph/0102117 Eq1 and monotonicity pp1–4; Christandl Winter quant-ph/0308088 Propositions 3,5,10 pp2–5; Horodecki quant-ph/9607009 filtering; Plenio Virmani quant-ph/0504163v3 mixed measures; prior batch05 A9/A10 PPT and LOCC proofs. Checked 2026-12-04; source body locations, not merely metadata, except explicit access limits.

Independent finite-menu oracle: 12 settings, 120 row validations, computed Guess key matched; invalid, missing and extra settings rejected. Baseline full npm test 3269/3269, 345-page build, 0 type errors/warnings. Actual 4-width × light/dark × 3-depth Chromium checks on all 10 pages; combined candidate 80 visits, 240 level renders, 103 option combinations, no console or automated axe violations, no overflow. Original distillation has four narrow failures; fix #484 separately checked. Browser uses keyboard Guess and Calculate/Reset and checks MathML. See parent for exact logs. Audio/native screen-reader not available (#487); canonical full registry command timed out (#7); source link access and exact parts remain tracked #9. No coverage fingerprint promotion.

Observer: independent pre-work challenge from GPT sub-agent, no edits. GPT personally derived, ran or checked proofs, counterexamples and simulator evidence; independent final reviewer must evaluate same candidate and checks. All corrections kept separately as issue branches, no merges or closures.

## Follow-up, 2026-12-11 (Claude, #58)

Base: `main` at `06fc972fcc2d1b7694715bf1afff72a72cc03e4c`, merged into this branch. The original ledger above stays as written, including FALSE rows 1 and 7 against pinned `67b0a3f`. Its proof links point at the moving branch `issue-412-batch-16-audit`; read them at its head [`30bdd111bcc0c3c1c6c06ae5ea8a2d48a4cdba3a`](https://github.com/alinademi/quantum-algos/blob/30bdd111bcc0c3c1c6c06ae5ea8a2d48a4cdba3a/docs/audits/batch-16-proofs.md) (P9).

**Repairs merged.** #393 (closed; lesson commit `5dd9b268`, record [batch-16-fix-393.md](../batch-16-fix-393.md)) and #477 (closed; commit `ce0ca8de`, record [batch-16-fix-477.md](../batch-16-fix-477.md)). These are the only commits to `entanglement-measures.mdx`, `.ts` or `.test.ts` since `67b0a3f`.

**Re-verified on the candidate (current lesson and sim lines):**

| Row | Current text and lines | Status | Check |
|---|---|---|---|
| 1 | `mdx:3,16,30,43` measures do not increase under deterministic LOCC; `mdx:30` filter example: Schmidt weights 0.9 and 0.1 give a Bell pair with probability 0.2, the other outcome is a product state, average entropy 0.2 ebits below about 0.469 | PROVEN | Every level now says "deterministic". Filter Kraus operators diag(1/3, 1) and diag(√(8/9), 0) on Alice: success amplitudes √0.9/3 and √0.1 give weights 0.1 and 0.1, so probability 0.2 and a Bell pair; failure gives |00⟩ with probability 0.8. Average E = 0.2 < h₂(0.1) = 0.4690. A single outcome can increase E; the average cannot. |
| 7 | `mdx:37,84` "a Bell mixture weight of 1/2 gives C = 1/4 and negativity = 1/8. The target Bell fidelity is 5/8, not 1/2"; family ρ(x) = x Φ⁺ + (1−x) I/4 with fidelity (1+3x)/4; `ts:29,53` "Bell mixture weight", "past 1/3 (target Bell fidelity past 1/2)" | PROVEN | Bell-basis eigenvalues (1+3x)/4 once and (1−x)/4 three times. At x = 1/2: F = 5/8, C = max(0, (3x−1)/2) = 1/4, N = max(0, (3x−1)/4) = 1/8. Entangled exactly when x > 1/3, i.e. F > 1/2. The control label and Guess text now say mixture weight. |

**Source manifest.** The scoped manifests [batch-16-entanglement-measures-sources.txt](../batch-16-entanglement-measures-sources.txt) and [batch-16-entanglement-measures-proof-sources.txt](../batch-16-entanglement-measures-proof-sources.txt) (on `main`, retrieved 2026-12-08) cover every external link on this page (checked: none missing). I re-fetched every body and reader URL they list logged out on 2026-12-11 (`curl -L`, no cookies): 14 URLs in the first and 8 bodies in the second, all HTTP 200, all SHA-256 identical (proof bodies include Peres quant-ph/9604005 `6574d1af…`, Horodecki quant-ph/9605038v2 `399e3bfe…`, quant-ph/9808030v2 `633759d1…`, quant-ph/9703004v2 `497d2a4b…`, the Lowdim.pdf lecture `2ccab840…` and Watrous TQI `c8f30116…`).

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0. `node --test src/lib/sims/entanglement-measures.test.ts`: 3/3 pass. `npx astro build`: 345 pages, exit 0 (on the #50 candidate tree on 2026-12-11; this lesson is byte-identical to `main` and to this branch). Real browser: repo gate `scripts/browser.test.mjs` (scratch copy, lesson list set to the batch 16 pages) at 320/390/768/1280 px: levels render, lab interaction runs, no overflow, axe 0 violations (contrast to manual review); local Chromium 148 headless shell (Playwright cache 1223; expected 1255 not installed).

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9. This is the only open gate for this stop.
- Native screen reader: not run; tracked in batch issue #487 (AGENTS.md, Done means, #547).
- Shared site shell contrast: #350, outside this stop.
- coverage.json stays `queued` until an independent PASS.

## Link replay record, 2026-12-11 (Claude Sonnet writer, entanglement-measures)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `entanglement-measures` (batch 16): None.
