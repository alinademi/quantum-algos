# Batch 16 stop audit: ea-capacity (#55)

December 4, 2026. Pinned main 67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c. Parent #412.

**Verdict: FIX #480; HOLD shared gates.** No independent final review yet; no release PASS.

## Scope and inputs

Curriculum row 311:

| ea-capacity | Entanglement-assisted capacity | quantum-capacity, superdense | - | Advanced | - | Free shared entanglement raises classical capacity and gives a simple formula. | Bennett, Shor, Smolin, Thapliyal, IEEE TIT 48, 2637 (2002) |

Needs: quantum-capacity, superdense. Verified built or bridged by source lesson links. Inspected all three reading levels, frontmatter, myth, Lab/Guess, shared MathLab and its validation contract, corresponding tests, simulator and cited earlier evidence. Actual pinned source: [lesson](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/content/stops/ea-capacity.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/ea-capacity.ts), [tests](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/ea-capacity.test.ts).

## Claim ledger

Locations L refer to the pinned MDX; S to simulator. Equivalent statements grouped only where same hypothesis. Independent argument [P6](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16-proofs.md), also [shared record](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16.md).

| Claim | Pinned lines and exact claim/excerpt | Hypotheses | Evidence status | Proof, defect or next step |
|---|---|---|---|---|
| 1 | 2,16 “Free shared entanglement raises the classical rate” | not strict for all channels | FALSE | P2 #480 fully dephasing and constant equality; qualify can raise |
| 2 | 3,22,28–34 “C_E = max ... I(A:B)” | unlimited prior shared entanglement, no side channel | PROVEN | P6 type-class dense-code HSW + converse |
| 3 | 34 “concave ... additive”; “C≤C_E≤2 log₂d_in ... C_E=2Q_E” | tensor product, free entanglement | PROVEN | P6 conditional entropy, chain rule, dense coding and teleportation |
| 4 | 5–6,16,22,34–42 “Doubling is not a rule” / “fully dephasing ... gains nothing” | identity, erasure, depolarizing and dephasing | PROVEN | P6 formulas and equality |
| 5 | 16,22 “each call uses up fresh coins” | coding resource not all protocols | FALSE | P2 #480 optimal fully dephasing code consumes no ebit |
| 6 | 22,36–42 “eigenvalues (1−p,p/3,p/3,p/3)”; “C_E=2−h₂(p)−p log₂3” | Pauli error p total | PROVEN | P6 covariance/concavity; exact eigenvalues |
| 7 | 42 “C=1−h₂(2p/3)” and “ratio ... goes to 3” | King additivity; ratio undefined at p=.75 | PROVEN | P6 independent entropy proof, Taylor series |
| 8 | 42 “positive ... below about 0.1893” / “Q=0 ... p≥1/4”; exact Q unknown | not exact full capacity | PROVEN | P6 derivative root, symmetric clone, EB, exact superadditivity |
| 9 | 42 “exact Q is not known in general for 0<p<1/4” | current open status | SOURCE-VERIFIED | 2026 Nov 18 primary arXiv:2609.39747v2 intro; no new lower-bound certification assumed |
| 10 | 46–49 “capacity is a many-use limit: no code” | lab 24 settings | PROVEN | analytic 4 eigenvalues, 360 independent rows, no generic optimizer |

## Sources and tests

BSST 2002 arXiv:quant-ph/0106052v2 Theorem 1 (eq7) PDF p8, Table I p3; King quant-ph/0204172 Thms 1–3, §3.2, §4; Leditzky et al. arXiv:1705.04335 p2; DSS 1998 quant-ph/9706061. New primary preprints arXiv:2605.09138v2, 2608.15870v2, 2609.39747v2 introductory current status (not a claim of reproducing their record). Checked 2026-12-04; source body locations, not merely metadata, except explicit access limits.

Independent finite-menu oracle: 24 settings, 360 row validations, computed Guess key matched; invalid, missing and extra settings rejected. Baseline full npm test 3269/3269, 345-page build, 0 type errors/warnings. Actual 4-width × light/dark × 3-depth Chromium checks on all 10 pages; combined candidate 80 visits, 240 level renders, 103 option combinations, no console or automated axe violations, no overflow. Original distillation has four narrow failures; fix #484 separately checked. Browser uses keyboard Guess and Calculate/Reset and checks MathML. See parent for exact logs. Audio/native screen-reader not available (#487); canonical full registry command timed out (#7); source link access and exact parts remain tracked #9. No coverage fingerprint promotion.

Observer: independent pre-work challenge from GPT sub-agent, no edits. GPT personally derived, ran or checked proofs, counterexamples and simulator evidence; independent final reviewer must evaluate same candidate and checks. All corrections kept separately as issue branches, no merges or closures.

## Follow-up, 2026-12-11 (Claude, #55)

Base: `main` at `06fc972fcc2d1b7694715bf1afff72a72cc03e4c`, merged into this branch. The original ledger above stays as written, including FALSE rows 1 and 5 against pinned `67b0a3f`. Its proof links point at the moving branch `issue-412-batch-16-audit`; read them at its head [`30bdd111bcc0c3c1c6c06ae5ea8a2d48a4cdba3a`](https://github.com/alinademi/quantum-algos/blob/30bdd111bcc0c3c1c6c06ae5ea8a2d48a4cdba3a/docs/audits/batch-16-proofs.md) (P6).

**Repair merged.** #480 (closed; lesson commits `117a97a5` and `767a0ace`, record [batch-16-fix-480.md](../batch-16-fix-480.md)). These are the only commits to `ea-capacity.mdx`, `.ts` or `.test.ts` since `67b0a3f`.

**Re-verified on the candidate (current lesson lines):**

| Row | Current text and lines | Status | Check |
|---|---|---|---|
| 1 | `mdx:2` "Free shared entanglement can raise the classical rate"; `mdx:6` "A fully dephasing channel gains nothing, and a channel with a fixed output has zero capacity either way" | PROVEN | Fully dephasing qubit channel: output is a classical bit, so I(A:B) ≤ H(B) ≤ 1 for any input including entangled ones; uniform Z letters reach 1, and C = 1 too. Constant channel: output independent of input, both rates 0. So "can raise", not "raises". |
| 5 | `mdx:16,22` coding "may consume" shared entanglement; `mdx:48` no shared pairs consumed in the lab | PROVEN | The optimal fully dephasing code uses no entanglement, so consumption is optional, not required by every protocol. |
| new | `mdx:42` ratio undefined at e = 1 and at p = 3/4; C_E/C → 3 as p → 3/4 | PROVEN | Both rates are 0 at those points (division undefined). Near p = 3/4 the 15 sim tests and the earlier ledger values (p = 1/2: C_E = 0.207519, C = 0.081704) are unchanged. |

**Source manifest.** The scoped manifest [batch-16-ea-capacity-sources.txt](../batch-16-ea-capacity-sources.txt) (on `main`, retrieved 2026-12-08) covers every external link on this page (checked: no lesson link is missing from it). I re-fetched all 18 body and reader URLs it lists logged out on 2026-12-11 (`curl -L`, no cookies): all HTTP 200, all bytes and SHA-256 identical, including BSST quant-ph/0106052v2 PDF `2805e6c2…`, King quant-ph/0204172 `f7e098a1…`, Leditzky et al. 1705.04335 `2a335c2a…`, BDS quant-ph/9701015v2 `47afc642…`, DSS quant-ph/9706061v3 `ef2c0745…`, Wilde 1106.1445v8 `2f5f5fee…` and Watrous TQI `c8f30116…`.

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0. `node --test src/lib/sims/ea-capacity.test.ts`: 15/15 pass. `npx astro build`: 345 pages, exit 0 (on the #50 candidate tree; this lesson is byte-identical to `main` and to this branch). Real browser: repo gate `scripts/browser.test.mjs` (scratch copy, lesson list set to the batch 16 pages) at 320/390/768/1280 px: levels render, no overflow, axe 0 violations (contrast to manual review); local Chromium 148 headless shell (Playwright cache 1223; expected 1255 not installed).

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9. This is the only open gate for this stop.
- Native screen reader: not run; tracked in batch issue #487 (AGENTS.md, Done means, #547).
- Shared site shell contrast: #350, outside this stop.
- coverage.json stays `queued` until an independent PASS.

## Link replay record, 2026-12-11 (Claude Sonnet writer, ea-capacity)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `ea-capacity` (batch 16): None.
