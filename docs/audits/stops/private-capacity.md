# Batch 16 stop audit: private-capacity (#57)

December 4, 2026. Pinned main 67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c. Parent #412.

**Verdict: FIX #481; HOLD #486 CV converse and key representation, shared gates; Cai original recovered.** No independent final review yet; no release PASS.

## Scope and inputs

Curriculum row 312:

| private-capacity | Private and secret-key capacity | quantum-capacity | - | Advanced | - | The best rate of secret bits a channel allows; the theory under QKD rate limits. | Devetak, IEEE TIT 51, 44 (2005); Cai, Winter, Yeung, Probl. Inf. Transm. 40 (2004) |

Needs: quantum-capacity. Verified built or bridged by source lesson links. Inspected all three reading levels, frontmatter, myth, Lab/Guess, shared MathLab and its validation contract, corresponding tests, simulator and cited earlier evidence. Actual pinned source: [lesson](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/content/stops/private-capacity.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/private-capacity.ts), [tests](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/private-capacity.test.ts).

## Claim ledger

Locations L refer to the pinned MDX; S to simulator. Equivalent statements grouped only where same hypothesis. Independent argument [P7](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16-proofs.md), also [shared record](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16.md).

| Claim | Pinned lines and exact claim/excerpt | Hypotheses | Evidence status | Proof, defect or next step |
|---|---|---|---|---|
| 1 | 2–3,16,22,28–34 “largest asymptotic classical bit rate ... secret from ... environment” | unassisted, no preshared resources | PROVEN | P7 wiretap random coding/secrecy and Fano |
| 2 | 28–31 “max ... I(X:B^n)−I(X:E^n)” | regularized mixed ensemble | PROVEN | P7 soft-covering and block converse |
| 3 | 3,16,22,34 “best secret-key rate when only forward public communication is allowed” | public transcript conditioned, no preshared key | PROVEN | P7 forward-only transcript converse |
| 4 | 5–6,22,34 “Q≤P≤C”; “Q=0 but P>0” | general private Horodecki | PROVEN | P7 & P8 exact example |
| 5 | 22,34 “degradable ... P=Q ... antidegradable ... 0”; .5 rate at e=.25 | erasure memoryless | PROVEN | P7 private difference concavity/DPI |
| 6 | 22,34 “two-way ... 3/4” / “1−e is the two-way capacity” | authenticated public replies | SOURCE-VERIFIED | P7 flag achievement and REE converse conditional on coherent private-state representation; #486 |
| 7 | 16,34 “caps how many secret bits each sent pulse can give” | single independent optical mode | FALSE | P2 #481 per mode; multiple modes per pulse counterexample |
| 8 | 34 “−log₂(1−η), about 1.44η” | unconstrained memoryless single-mode pure loss | SOURCE-VERIFIED | P7 achievability/expansion independent; CV converse proof gap #486 |
| 9 | 28 “Devetak ... and Cai, Winter and Yeung (2004)” | historical credit | SOURCE-VERIFIED | Devetak Theorem 1; Cai–Winter–Yeung §5 Theorem 3, Eq. (24) and Eq. (25), PDF p15; Theorem 4 p17 |
| 10 | 38–41 “not a QKD implementation” | 5 settings, no protocol | PROVEN | flag-distribution oracle |

## Sources and tests

Devetak arXiv:quant-ph/0304127v6 Theorem 1 pp4–8; Smith arXiv:0705.3838 pp2–4; Wilde §23.2 p642; PLOB arXiv:1510.08863 Theorems 1,5,7 Eq19 and erasure result plus supplement energy truncation. Cai–Winter–Yeung [original Russian body](https://www.mathnet.ru/php/getFT.phtml?jrnid=ppi&option_lang=eng&paperid=148&what=fullt#page=15) §5 Theorem 3 Eqs. (24)–(25), printed p39, PDF p15; Theorem 4 PDF p17. Public web route returned full body, command-line Mathnet route 403. Historical source gate #485 remains only for Schumacher–Westmoreland. Checked 2026-12-04; source body locations, not merely metadata, except explicit access limits.

Independent finite-menu oracle: 5 settings, 45 row validations, computed Guess key matched; invalid, missing and extra settings rejected. Baseline full npm test 3269/3269, 345-page build, 0 type errors/warnings. Actual 4-width × light/dark × 3-depth Chromium checks on all 10 pages; combined candidate 80 visits, 240 level renders, 103 option combinations, no console or automated axe violations, no overflow. Original distillation has four narrow failures; fix #484 separately checked. Browser uses keyboard Guess and Calculate/Reset and checks MathML. See parent for exact logs. Audio/native screen-reader not available (#487); canonical full registry command timed out (#7); source link access and exact parts remain tracked #9. No coverage fingerprint promotion.

Observer: independent pre-work challenge from GPT sub-agent, no edits. GPT personally derived, ran or checked proofs, counterexamples and simulator evidence; independent final reviewer must evaluate same candidate and checks. All corrections kept separately as issue branches, no merges or closures.

## Follow-up, 2026-12-11 (Claude, #57)

Base: `main` at `06fc972fcc2d1b7694715bf1afff72a72cc03e4c`, merged into this branch. The original ledger above stays as written, including FALSE row 7 against pinned `67b0a3f`. Its proof links point at the moving branch `issue-412-batch-16-audit`; read them at its head [`30bdd111bcc0c3c1c6c06ae5ea8a2d48a4cdba3a`](https://github.com/alinademi/quantum-algos/blob/30bdd111bcc0c3c1c6c06ae5ea8a2d48a4cdba3a/docs/audits/batch-16-proofs.md) (P7).

**Repairs and dependencies merged.**

- #481 (closed; lesson commit `974b5e98`, record [batch-16-fix-481.md](../batch-16-fix-481.md)): the pure-loss bound is per independent optical mode. This is the only commit to `private-capacity.mdx`, `.ts` or `.test.ts` since `67b0a3f`.
- #486 (closed; [pure-loss-key-486.md](../proofs/pure-loss-key-486.md), observer PASS on `79bfa963`): the independent continuous-variable converse and coherent private-state argument that ledger rows 6 and 8 left open. Rows 6 and 8 are now PROVEN by that record, under its stated model (memoryless single-mode pure-loss channel, vacuum environment, unlimited authenticated public discussion, no preshared key or entanglement).
- #488 (closed; [batch-16-fix-488.md](../batch-16-fix-488.md)): Cai, Winter and Yeung 2004 original read (§5, Theorem 3, Eqs. 24–25, PDF p. 15). The lesson credits it in text without a reader link.

**Re-verified on the candidate (current lesson lines):**

| Row | Current text and lines | Status | Check |
|---|---|---|---|
| 7 | `mdx:16` "caps how many secret bits each independent light mode can give. If one pulse carries two independent light modes, it counts as two uses, not one"; `mdx:34` "memoryless single-mode pure-loss optical channel (vacuum environment) ... −log₂(1−η) ... about 1.44η bits per mode. A pulse carrying several independent modes counts as several uses" | PROVEN / SOURCE-VERIFIED | n pulses that each carry two independent modes through the same loss are 2n uses of the single-mode channel E_η, so the single-mode theorem (#486 converse, Pirandola achievability) bounds the key by about 2n(−log₂(1−η)) bits: twice the per-pulse value for one mode. The bound is per mode, not per pulse. Pirandola et al. 1510.08863v9, PDF p. 7, Eq. (19): K(η) = −log₂(1−η) for the lossy channel, "bits per channel use", Eq. (20) ≈ 1.44η at high loss. |
| 1–5 | erasure example `mdx:22,34`: e = 1/4 gives I(X:B) = 3/4, I(X:E) = 1/4, private rate 1/2; two-way capacity 1−e | PROVEN | Unchanged (P7); BDS quant-ph/9701015 PDF p. 2. |

**Source manifest (new, scoped).** Fetched logged out on 2026-12-11 with `curl -L`, default client, no cookies. Bodies kept outside Git (arXiv licences and Math-Net redistribution not established); re-fetch from the URL. Text read with macOS PDFKit; the Russian Cai scan was not re-read here (#488 record).

| Key | URL opened | Version | HTTP | SHA-256 of body | Identity | Locations checked |
|---|---|---|---|---|---|---|
| devetak-2005-private | https://arxiv.org/pdf/quant-ph/0304127v6 (abs 200, 39934 bytes, `d8ce2c2f…`) | arXiv v6 | 200, 306818 bytes | `ba69cd44e6634d80d9a35ca47e858c766d8e4b9cf95ac18e852718798c09976a` | Title, arXiv id | PDF p. 4 Theorem 1 (private capacity, regularized Holevo difference) |
| cai-2004-wiretap (credit only, no reader link) | https://m.mathnet.ru/php/getFT.phtml?jrnid=ppi&option_lang=eng&paperid=148&what=fullt | Russian journal PDF, 22 pages | 200, 2601834 bytes | `3d575b500d72ad0da523bba1ee7ac59b68201c679968ff0100df2bacd04f5861` (same as #488 record) | Math-Net paper 148 | §5 Theorem 3, Eqs. 24–25, PDF p. 15 (per #488) |
| smith-2008-private (lesson link 0705.3838) | https://arxiv.org/pdf/0705.3838 (abs 200, 40996 bytes, `98cf8bfa…`) | arXiv v1, 8 pages | 200, 214930 bytes | `8ec800e0080359c6dae1d18112fe078bb810a71b4db8aa7898339b093f69681a` | Title "The private classical capacity with a symmetric side channel ...", arXiv id | PDF pp. 1–3: unassisted vs side-channel-assisted private capacity |
| pirandola-2017-limits | https://arxiv.org/pdf/1510.08863v9#page=7 (abs 200, 43492 bytes, `1cd85d6c…`) | arXiv v9 (17 Oct 2026), 61 pages | 200, 1045410 bytes | `0e88bff4c1ad6e2360512ba2a1f25dd9e47ab83c4a5a4ae93e2b1af90f852de2` | Title "Fundamental Limits of Repeaterless Quantum Communications", authors | PDF p. 7: lossy channel model, Eqs. (19)–(20) |
| bennett-1997-erasure | https://arxiv.org/pdf/quant-ph/9701015v2 (abs 200, 40172 bytes) | arXiv v2 | 200, 111482 bytes | `47afc642faaedc66b30e44c7bfb3ba15671e545cfc9bd32eaa52ac970ba8f2f3` | Title, authors | PDF p. 2 erasure capacities |
| wilde-qit | https://arxiv.org/pdf/1106.1445v8#page=642 | arXiv v8 | 200, 8835985 bytes | `2f5f5feea82ed99dbbbe0d8a79f1c371cda690ab70dbfc929bbda7fb1ae1d6ee` | arXiv id and version | PDF p. 642: §23.2, Theorem 23.2.1 (Devetak–Cai–Winter–Yeung) |

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0. `node --test src/lib/sims/private-capacity.test.ts`: 2/2 pass. `npx astro build`: 345 pages, exit 0 (on the #50 candidate tree on 2026-12-11; this lesson is byte-identical to `main` and to this branch). Real browser: repo gate `scripts/browser.test.mjs` (scratch copy) at 320/390/768/1280 px: all three levels render, no overflow, axe 0 violations; the private-capacity lab script then failed at every width because pressing Home on the erasure select gave 0.25, not 0. This is a known local-Chromium issue (#553, test-only fix in review), not a lesson defect: local Chromium 148 headless shell from the Playwright cache (build 1223; Playwright 1.65.2 expects 1255, not installed here).

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9. This is the only open gate for this stop.
- Native screen reader: not run; tracked in batch issue #487 (AGENTS.md, Done means, #547).
- Shared site shell contrast: #350, outside this stop.
- coverage.json stays `queued` until an independent PASS.

## Link replay record, 2026-12-11 (Claude Sonnet writer, private-capacity)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `private-capacity` (batch 16): None.
