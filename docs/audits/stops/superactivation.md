# Batch 16 stop audit: superactivation (#56)

December 4, 2026. Pinned main 67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c. Parent #412.

**Verdict: FIX #479/#483; HOLD shared gates.** No independent final review yet; no release PASS.

## Scope and inputs

Curriculum row 313:

| superactivation | Superadditivity and superactivation | quantum-capacity, private-capacity | - | Advanced | - | Two channels with zero quantum capacity can carry qubits together; capacities do not simply add. | Smith and Yard, Science 321, 1812 (2008); Hastings, Nat. Phys. 5, 255 (2009) |

Needs: quantum-capacity, private-capacity. Verified built or bridged by source lesson links. Inspected all three reading levels, frontmatter, myth, Lab/Guess, shared MathLab and its validation contract, corresponding tests, simulator and cited earlier evidence. Actual pinned source: [lesson](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/content/stops/superactivation.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/superactivation.ts), [tests](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/superactivation.test.ts).

## Claim ledger

Locations L refer to the pinned MDX; S to simulator. Equivalent statements grouped only where same hypothesis. Independent argument [P8](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16-proofs.md), also [shared record](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16.md).

| Claim | Pinned lines and exact claim/excerpt | Hypotheses | Evidence status | Proof, defect or next step |
|---|---|---|---|---|
| 1 | 2–3,5–6,16,22,32 “two channels ... zero ... together positive” | unassisted product channel | PROVEN | P8 joint input and positive I_c |
| 2 | 22 “For ordinary channels capacities add” | only independent classical stochastic channels | FALSE | P2 #479 classical capacity of quantum channels violates; P4 proof |
| 3 | 24,34 “symmetric ... Q=0”; “Choi ... PPT ... even across multiple uses” | complete copositivity | PROVEN | P8 exact PSD, PPT fidelity bound and symmetry |
| 4 | 34–37 “pure ensemble purification on XAC”; half private info theorem | orthogonal C supports essential | FALSE | P1 #483 counterexample N=id, same C, 1 vs .5 |
| 5 | 34 “Q_A(N)=Q(N⊗A)” with “unbounded dimension” | supremum finite symmetric helpers | FALSE | P1 #483 clarify exact quantified definition; P8 block construction |
| 6 | 6,26,40 “0.0107” / “not ... capacity of the pair” | one use special input | PROVEN | P8 exact closed form and NumPy oracle |
| 7 | 42 “minus sign ... plus ... not PPT ... I(X;E)≈0.165” | primary Eq15 & supplement | PROVEN | P8 sympy exact minus PPT and independent printed sign numerical test |
| 8 | 44 “Q is not convex ... Q^(1) ... far below Q” | flagged channel | PROVEN | P8 symmetric input mixture and controlled channel tensor scaling |
| 9 | 3,46 “Hastings ... minimum output entropy ... Holevo capacity ... not additive” | existential random-unitary construction | PROVEN | P4 Gaussian/density/concentration proof and Shor extension |
| 10 | 40,44 “capacity ... unknown”; “complete characterization ... not known” | as of date, no optimum claimed | SOURCE-VERIFIED | Smith Yard discussion and current open Q literature; no capacity formula asserted |
| 11 | 52–55 “one-use lower bound ... [not] capacity of pair” | 3 settings, 30 Kraus ops | PROVEN | independent Stinespring and exact spectrum scripts |

## Sources and tests

Smith & Yard arXiv:0807.4935v2 main result pp3–7; supplement PDF pp16–20 theorem, p17 orthogonal supports, p18 six operators; Horodecki et al. quant-ph/0506203 Eq15 PDF p3; Smith Smolin Winter quant-ph/0607039 symmetric-helper capacity; Hastings 0809.3972 Lemmas 1–5; Shor quant-ph/0305035 Thm1. Checked 2026-12-04; source body locations, not merely metadata, except explicit access limits.

Independent finite-menu oracle: 3 settings, 36 row validations, computed Guess key matched; invalid, missing and extra settings rejected. Baseline full npm test 3269/3269, 345-page build, 0 type errors/warnings. Actual 4-width × light/dark × 3-depth Chromium checks on all 10 pages; combined candidate 80 visits, 240 level renders, 103 option combinations, no console or automated axe violations, no overflow. Original distillation has four narrow failures; fix #484 separately checked. Browser uses keyboard Guess and Calculate/Reset and checks MathML. See parent for exact logs. Audio/native screen-reader not available (#487); canonical full registry command timed out (#7); source link access and exact parts remain tracked #9. No coverage fingerprint promotion.

Observer: independent pre-work challenge from GPT sub-agent, no edits. GPT personally derived, ran or checked proofs, counterexamples and simulator evidence; independent final reviewer must evaluate same candidate and checks. All corrections kept separately as issue branches, no merges or closures.

## Follow-up, 2026-12-11 (Claude, #56)

Base: `main` at `06fc972fcc2d1b7694715bf1afff72a72cc03e4c`, merged into this branch. The original ledger above stays as written, including FALSE rows 2, 4 and 5 against pinned `67b0a3f`. Its proof links point at the moving branch `issue-412-batch-16-audit`; read them at its head [`30bdd111bcc0c3c1c6c06ae5ea8a2d48a4cdba3a`](https://github.com/alinademi/quantum-algos/blob/30bdd111bcc0c3c1c6c06ae5ea8a2d48a4cdba3a/docs/audits/batch-16-proofs.md) (P4, P8).

**Repairs merged.** #479 (closed; lesson commit `9eb5c085`, record [batch-16-fix-479.md](../batch-16-fix-479.md)) and #483 (closed; commit `6b199059`, record [batch-16-fix-483.md](../batch-16-fix-483.md)). These are the only commits to `superactivation.mdx`, `.ts` or `.test.ts` since `67b0a3f`.

**Re-verified on the candidate (current lesson lines):**

| Row | Current text and lines | Status | Check |
|---|---|---|---|
| 2 | `mdx:22` "For independent memoryless classical stochastic channels, capacities add ... Quantum channels are different: Hastings showed that the maximum single-use Holevo quantity ... need not add"; `mdx:48` "This does not establish nonadditivity of the regularized classical capacity" | PROVEN | The additivity claim is now limited to classical stochastic channels (product inputs and the chain rule give I(X₁X₂:Y₁Y₂) ≤ I(X₁:Y₁) + I(X₂:Y₂), P4). Hastings 0809.3972 gives nonadditive minimum output entropy, hence nonadditive χ* via Shor quant-ph/0305035 Theorem 1; the lesson claims no more than that. |
| 4 | `mdx:34` "each |ψ_x⟩ purifies ρ_x, with mutually orthogonal supports on C for different x. The space C is the direct sum of those purifying spaces"; `mdx:40` identity proved "for this input, not for arbitrary purifications" | PROVEN | Without orthogonal supports the identity fails: N = identity, two equiprobable orthogonal pure states purified by the same vector on C gives I_c = 1 but half the private information 0.5. With orthogonal supports C carries the label, so the input reduces to a cq state and the flag entropy relation holds (P8; Smith–Yard supplement PDF p. 17). |
| 5 | `mdx:34` Q_A "defined as the supremum of Q(N⊗A) over finite-dimensional symmetric helper channels A" | PROVEN / SOURCE-VERIFIED | Matches Smith, Smolin and Winter quant-ph/0607039; the earlier "unbounded dimension" wording is gone. |

**Source manifest.** The scoped manifest [batch-16-superactivation-sources.txt](../batch-16-superactivation-sources.txt) (on `main`, retrieved 2026-12-08) covers every external link on this page (checked: none missing). I re-fetched all 18 body and reader URLs it lists logged out on 2026-12-11 (`curl -L`, no cookies): all HTTP 200, all bytes and SHA-256 identical, including Smith–Yard 0807.4935v2 PDF `4d787840…`, Hastings 0809.3972 `b303560e…`, Shor quant-ph/0305035 `300a9766…`, Horodecki et al. quant-ph/0506203 `c6ab4d48…`, Smith–Smolin–Winter quant-ph/0607039 `d5e91199…`, Wilde 1106.1445v8 `2f5f5fee…` and Watrous TQI `c8f30116…`.

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0. `node --test src/lib/sims/superactivation.test.ts`: 12/12 pass. `npx astro build`: 345 pages, exit 0 (on the #50 candidate tree on 2026-12-11; this lesson is byte-identical to `main` and to this branch). Real browser: repo gate `scripts/browser.test.mjs` (scratch copy, lesson list set to the batch 16 pages) at 320/390/768/1280 px: levels render, no overflow, axe 0 violations (contrast to manual review); local Chromium 148 headless shell (Playwright cache 1223; expected 1255 not installed).

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9. This is the only open gate for this stop.
- Native screen reader: not run; tracked in batch issue #487 (AGENTS.md, Done means, #547).
- Shared site shell contrast: #350, outside this stop.
- coverage.json stays `queued` until an independent PASS.

## Link replay record, 2026-12-11 (Claude Sonnet writer, superactivation)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `superactivation` (batch 16): None.
