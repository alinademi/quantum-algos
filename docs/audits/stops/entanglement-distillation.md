# Batch 16 stop audit: entanglement-distillation (#60)

December 4, 2026. Pinned main 67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c. Parent #412.

**Verdict: FIX #482/#484; HOLD shared gates.** No independent final review yet; no release PASS.

## Scope and inputs

Curriculum row 315:

| entanglement-distillation | Entanglement distillation | locc, distance-measures | - | Advanced | - | Turn many noisy Bell pairs into fewer good ones; a key part of quantum repeaters. | Bennett et al., PRL 76, 722 (1996); Deutsch et al., PRL 77, 2818 (1996) |

Needs: locc, distance-measures. Verified built or bridged by source lesson links. Inspected all three reading levels, frontmatter, myth, Lab/Guess, shared MathLab and its validation contract, corresponding tests, simulator and cited earlier evidence. Actual pinned source: [lesson](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/content/stops/entanglement-distillation.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/entanglement-distillation.ts), [tests](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/entanglement-distillation.test.ts).

## Claim ledger

Locations L refer to the pinned MDX; S to simulator. Equivalent statements grouped only where same hypothesis. Independent argument [P10](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16-proofs.md), also [shared record](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16.md).

| Claim | Pinned lines and exact claim/excerpt | Hypotheses | Evidence status | Proof, defect or next step |
|---|---|---|---|---|
| 1 | 2–3,5–6,16,22,28 “fewer near-perfect Bell pairs”; “discard failures” | LOCC, conditional acceptance | PROVEN | P10 full Bell error transform |
| 2 | 22 “two identical Bell-diagonal pairs” | independent draws needed | FALSE | P1 #482 same Bell error duplicated => P=1, not 13/18 |
| 3 | 22,28 “pass ... 0.7222 ... fraction ... 0.7885” | iid F=.75,q=(1−F)/3 | PROVEN | P10 13/18,41/52 exact |
| 4 | 22,28 “twirl ... equal three error weights ... preserves F” | U⊗U* | PROVEN | P10 Clifford permutation |
| 5 | 28 “For F greater than 1/2, recurrence increases F towards 1” | strict only .5<F<1 | FALSE | P1 #482 F=1 fixed, exact factor sign |
| 6 | 28 “recurrence yield tends to 0 as target fidelity tends to 1” | fixed imperfect input .5<F<1 only | FALSE | P1 #482 F=1 already perfect, no rounds |
| 7 | 28 “E_D ... supremum ... fidelity→1”; “hashing ... ≥1−S(ρ)” | independent Bell-diagonal blocks | PROVEN | P10 random stabilizer syndrome proof |
| 8 | 28 “every entangled two-qubit state is distillable” | 2×2 NPT iff entangled | PROVEN | P10 filter witness and finite recurrence+hashing |
| 9 | 16,22,28 “quantum repeaters ... swapping ... rate depends ... losses, memory ...” | not actual repeater experiment | SOURCE-VERIFIED | protocol model, no numerical hardware claims |
| 10 | 28,32–35 “One ideal recurrence step ... not physical gates ...” | 6 settings | PROVEN | independent enumeration |
| 11 | 28 long inline set-builder overflows mobile | engineer 320/390 both schemes | FALSE | P2 #484 browser width 613 at 320; equivalent prose fixed |

## Sources and tests

Bennett et al. quant-ph/9511027 recurrence Eq7–8 p3, Deutsch et al. quant-ph/9604039 variant, Bennett et al. quant-ph/9604024 §3.2.3 and recurrence section; Horodecki quant-ph/9607009 pp1–3; Watrous §6.2.2 p353; Horodecki 2009 review §XII p41. Checked 2026-12-04; source body locations, not merely metadata, except explicit access limits.

Independent finite-menu oracle: 6 settings, 36 row validations, computed Guess key matched; invalid, missing and extra settings rejected. Baseline full npm test 3269/3269, 345-page build, 0 type errors/warnings. Actual 4-width × light/dark × 3-depth Chromium checks on all 10 pages; combined candidate 80 visits, 240 level renders, 103 option combinations, no console or automated axe violations, no overflow. Original distillation has four narrow failures; fix #484 separately checked. Browser uses keyboard Guess and Calculate/Reset and checks MathML. See parent for exact logs. Audio/native screen-reader not available (#487); canonical full registry command timed out (#7); source link access and exact parts remain tracked #9. No coverage fingerprint promotion.

Observer: independent pre-work challenge from GPT sub-agent, no edits. GPT personally derived, ran or checked proofs, counterexamples and simulator evidence; independent final reviewer must evaluate same candidate and checks. All corrections kept separately as issue branches, no merges or closures.

## Follow-up, 2026-12-11 (Claude, #60)

Base: `main` at `06fc972fcc2d1b7694715bf1afff72a72cc03e4c`, merged into this branch. The original ledger above stays as written, including FALSE rows 2, 5, 6 and 11 against pinned `67b0a3f`. Its proof links point at the moving branch `issue-412-batch-16-audit`; read them at its head [`30bdd111bcc0c3c1c6c06ae5ea8a2d48a4cdba3a`](https://github.com/alinademi/quantum-algos/blob/30bdd111bcc0c3c1c6c06ae5ea8a2d48a4cdba3a/docs/audits/batch-16-proofs.md) (P10).

**Repairs merged.** #482 (closed; lesson commit `cf54d4fc`) and #484 (closed; commit `2008ebcd`). These are the only commits to `entanglement-distillation.mdx`, `.ts` or `.test.ts` since `67b0a3f`.

**Re-verified on the candidate (current lesson lines):**

| Row | Current text and lines | Status | Check |
|---|---|---|---|
| 2 | `mdx:22` "two independently prepared Bell-diagonal pairs"; `mdx:28` "For independently prepared pairs with Bell weights (F,q,q,q)" | PROVEN | Independence is now stated. At F = 3/4, q = 1/12: pass probability (F+q)² + 4q² = 100/144 + 4/144 = 13/18 and kept fidelity (F² + q²)/P = 82/104 = 41/52. Two copies of the same Bell error always pass, so independence is needed. |
| 5, 6 | `mdx:28` "At F=1 the pair is already perfect"; "Starting from a fixed imperfect F in (1/2,1), the recurrence-only yield tends to 0 ..." | PROVEN | F = 1 is a fixed point (no rounds needed); the strict increase and the vanishing yield are now stated only for F in (1/2, 1). Each round keeps at most half the pairs. |
| 11 | engineer view at 320/390 px | Checked | Browser run below: no overflow at 320, 390, 768, 1280 px. |

**Source manifest.** The scoped manifest [batch-16-distillation-sources.txt](../batch-16-distillation-sources.txt) (on `main`) covers every external link on this page (checked: none missing). I re-fetched all 11 body and reader URLs it lists logged out on 2026-12-11 (`curl -L`, no cookies): all HTTP 200, all bytes and SHA-256 identical, including Bennett et al. quant-ph/9511027 PDF `a8074d88…`, quant-ph/9604024 `425cdf32…`, Deutsch et al. quant-ph/9604039 `9ccf117d…`, Horodecki quant-ph/9607009 `a3834ec8…`, Horodecki review quant-ph/0702225v2 `b2fd1c1d…` and Watrous TQI `c8f30116…`.

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0. `node --test src/lib/sims/entanglement-distillation.test.ts`: 3/3 pass. `npx astro build`: 345 pages, exit 0 (on the #50 candidate tree; this lesson is byte-identical to `main` and to this branch). Real browser: repo gate `scripts/browser.test.mjs` (scratch copy, lesson list set to the batch 16 pages) at 320/390/768/1280 px: levels render, no overflow (including the engineer view at 320 and 390 px, #484), axe 0 violations (contrast to manual review); local Chromium 148 headless shell (Playwright cache 1223; expected 1255 not installed).

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9. This is the only open gate for this stop.
- Native screen reader: not run; tracked in batch issue #487 (AGENTS.md, Done means, #547).
- Shared site shell contrast: #350, outside this stop.
- coverage.json stays `queued` until an independent PASS.

## Link replay record, 2026-12-11 (Claude Sonnet writer, entanglement-distillation)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `entanglement-distillation` (batch 16): None.
