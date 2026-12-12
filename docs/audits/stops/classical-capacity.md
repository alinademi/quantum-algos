# Batch 16 stop audit: classical-capacity (#52)

December 4, 2026. Pinned main 67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c. Parent #412.

**Verdict: No mathematical defect; HOLD #485 historical original-body and shared gates.** No independent final review yet; no release PASS.

## Scope and inputs

Curriculum row 309:

| classical-capacity | Classical capacity (HSW) | holevo-bound, channels | - | Advanced | - | How many bits per use a noisy quantum channel can carry. | Holevo, IEEE TIT 44, 269 (1998); Schumacher and Westmoreland, PRA 56, 131 (1997) |

Needs: holevo-bound, channels. Verified built or bridged by source lesson links. Inspected all three reading levels, frontmatter, myth, Lab/Guess, shared MathLab and its validation contract, corresponding tests, simulator and cited earlier evidence. Actual pinned source: [lesson](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/content/stops/classical-capacity.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/classical-capacity.ts), [tests](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/classical-capacity.test.ts).

## Claim ledger

Locations L refer to the pinned MDX; S to simulator. Equivalent statements grouped only where same hypothesis. Independent argument [P4](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16-proofs.md), also [shared record](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16.md).

| Claim | Pinned lines and exact claim/excerpt | Hypotheses | Evidence status | Proof, defect or next step |
|---|---|---|---|---|
| 1 | 2–3,16,22,28–34 “maximum asymptotic reliable classical bit rate without shared entanglement” | memoryless CPTP, vanishing error | PROVEN | P4 HSW random cq code and Fano converse |
| 2 | 28–31 “optimized Holevo rate with product encoding and collective decoding”; regularized formula | block ensemble, χ* max | PROVEN | P4 typical projectors, square-root POVM and limit |
| 3 | 5–6,22,34 “joint encodings across uses may beat ... one-use” | nonadditivity quantum classical C | PROVEN | P4 existential random channel and flagged extension/direct sum |
| 4 | 3,28,34 “Holevo–Schumacher–Westmoreland ... Hastings (2009)” | historical attribution | SOURCE-VERIFIED | Holevo & Hastings bodies; SW original unavailable #485 |
| 5 | 22,34 “survival ... 3/4 bit ... C=1−e” | independent erasures, distinct flags | PROVEN | P4 pattern upper and orthogonal HSW lower |
| 6 | 38–41 “no coding experiment, finite-block error or generic capacity optimizer” | calculated exact model | PROVEN | 5 settings via entropy of flagged distributions |

## Sources and tests

Holevo arXiv:quant-ph/9611023 pp2–4 coding theorem; Watrous §8.1.2 PDF p484, Wilde §20.3 p564, Preskill §10.6.5 p52; Bennett DiVincenzo Smolin arXiv:quant-ph/9701015 erasure result; Hastings 0809.3972 Lemmas 1–5 pp4–10; Shor quant-ph/0305035 Theorem 1 p5. Schumacher–Westmoreland PRA 56 131 original title/abstract only; #485. Checked 2026-12-04; source body locations, not merely metadata, except explicit access limits.

Independent finite-menu oracle: 5 settings, 40 row validations, computed Guess key matched; invalid, missing and extra settings rejected. Baseline full npm test 3269/3269, 345-page build, 0 type errors/warnings. Actual 4-width × light/dark × 3-depth Chromium checks on all 10 pages; combined candidate 80 visits, 240 level renders, 103 option combinations, no console or automated axe violations, no overflow. Original distillation has four narrow failures; fix #484 separately checked. Browser uses keyboard Guess and Calculate/Reset and checks MathML. See parent for exact logs. Audio/native screen-reader not available (#487); canonical full registry command timed out (#7); source link access and exact parts remain tracked #9. No coverage fingerprint promotion.

Observer: independent pre-work challenge from GPT sub-agent, no edits. GPT personally derived, ran or checked proofs, counterexamples and simulator evidence; independent final reviewer must evaluate same candidate and checks. All corrections kept separately as issue branches, no merges or closures.

## Follow-up, 2026-12-11 (Claude, #52)

Base: `main` at `06fc972fcc2d1b7694715bf1afff72a72cc03e4c`, merged into this branch. The original ledger above stays as written. Its proof links point at the moving branch `issue-412-batch-16-audit`; read them at its head [`30bdd111bcc0c3c1c6c06ae5ea8a2d48a4cdba3a`](https://github.com/alinademi/quantum-algos/blob/30bdd111bcc0c3c1c6c06ae5ea8a2d48a4cdba3a/docs/audits/batch-16-proofs.md) (P4).

**FAIL finding (Review on `6ba1bfe`): Schumacher–Westmoreland 1997 body paywalled (#485). Resolved by the owner rule.** #485 closed as completed on 2026-12-11 with the owner decision recorded in [batch-16-historical.md](../batch-16-historical.md): accept the batch 15 pattern, record the access gap and the legal route, keep the lesson claim to what free sources support, and do not block #52. The registry row `schumacher-1997-classical` says "Paid; body not read here" and names the free substitutes. Lesson commit `cb83a865` is the only change to `classical-capacity.mdx`, `.ts` or `.test.ts` since `67b0a3f`.

**Re-verified on the candidate.** `mdx:28` now reads: the HSW theorem gives the achievable one-use optimized Holevo rate with product encoding and collective decoding; "Holevo (1998) and Schumacher and Westmoreland (1997) proved it independently ([Watrous §8.5](https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=566)); we follow the free proofs in Holevo (1998) and Watrous, Theorem 8.27." Row 4 is now SOURCE-VERIFIED for the credit only (Watrous §8.5, printed p. 558, PDF p. 566, quoted in batch-16-historical.md) and for the theorem through Holevo quant-ph/9611023 and Watrous Theorem 8.27. The 1997 original is recorded as unread, not as checked. Rows 1–3, 5 and 6 are unchanged and remain PROVEN by P4 and the 5-setting check.

**Source manifest (scoped).** Fetched logged out on 2026-12-11 with `curl -L`, no cookies. Bodies kept outside Git; re-fetch from the URL. Every SHA-256 matches the 2026-12-06 batch manifest at `30bdd111`.

| Key | URL opened | Version | HTTP | SHA-256 of body | Locations checked |
|---|---|---|---|---|---|
| holevo-1998-capacity | https://arxiv.org/pdf/quant-ph/9611023 (abs 200, 37616 bytes, `a2fa4aa4…`) | arXiv v1 | 200, 105281 bytes | `f09a742aa85c20fff66850828d2e4afe65d9af4aed4289bfd1e4cd84905358b4` | PDF p. 2 Eq. 3 and vanishing-error definition; pp. 2–4 coding theorem |
| hastings-2009-superadditivity | https://arxiv.org/pdf/0809.3972 (abs 200, 41865 bytes, `9f5a40dc…`) | arXiv v4 | 200, 698078 bytes | `b303560e5794e9b12b7c7f4145b4cd7958a6dd8ab83b61eb7947befca3348b98` | PDF p. 2 random-channel construction; Lemmas 1–5 pp. 4–10 |
| bennett-1997-erasure | https://arxiv.org/pdf/quant-ph/9701015v2 | arXiv v2 | 200, 111482 bytes | `47afc642faaedc66b30e44c7bfb3ba15671e545cfc9bd32eaa52ac970ba8f2f3` | PDF p. 2 erasure capacities |
| watrous-tqi | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=484 and #page=566 | author PDF, Last-Modified 2020-10-22 | 200, 2459123 bytes | `c8f30116586435fc265273b09ca2d63f4912a5d4b8901db1ada84b03373c6325` | PDF p. 484 §8.1.2 (Theorem 8.27); PDF p. 566 §8.5 bibliographic remarks |
| schumacher-1997-classical | none (no reader link) | PRA 56, 131 | not fetched | - | Unread historical original; gap and legal route in batch-16-historical.md (owner decision on #485) |

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0. `node --test src/lib/sims/classical-capacity.test.ts`: 2/2 pass. Build and browser: `npx astro build`: 345 pages, exit 0 (run on the #50 candidate tree; this lesson, its sim and tests are byte-identical to `main` and to this branch). Real browser: the repo gate `scripts/browser.test.mjs` (scratch copy, not committed, with its lesson list set to the batch 16 pages and the per-lesson lab script made optional) at 320, 390, 768 and 1280 px: all three levels render, no overflow, axe 0 violations (colour contrast left to manual review, #350/#487). Chromium 148 headless shell from the local Playwright cache (build 1223; Playwright 1.65.2 expects 1255, not installed here).

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9. This is the only open gate for this stop.
- Native screen reader: not run; tracked in batch issue #487 (AGENTS.md, Done means, #547).
- Shared site shell contrast: #350, outside this stop.
- coverage.json stays `queued` until an independent PASS.

## Link replay record, 2026-12-11 (Claude Sonnet writer, classical-capacity)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `classical-capacity` (batch 16): None.
