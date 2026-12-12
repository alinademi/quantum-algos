# Batch 16 stop audit: random-access-codes (#51)

December 4, 2026. Pinned main 67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c. Parent #412.

**Verdict: FIX: #478, reviewed branch pending.** No independent final review yet; no release PASS.

## Scope and inputs

Curriculum row 307:

| random-access-codes | Quantum random access codes | holevo-bound | - | Advanced | - | Pack several bits into one qubit so any one can be read with good odds, and the Nayak limit. | Ambainis, Nayak, Ta-Shma, Vazirani, STOC 1999; Nayak, FOCS 1999 |

Needs: holevo-bound. Verified built or bridged by source lesson links. Inspected all three reading levels, frontmatter, myth, Lab/Guess, shared MathLab and its validation contract, corresponding tests, simulator and cited earlier evidence. Actual pinned source: [lesson](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/content/stops/random-access-codes.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/random-access-codes.ts), [tests](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/random-access-codes.test.ts).

## Claim ledger

Locations L refer to the pinned MDX; S to simulator. Equivalent statements grouped only where same hypothesis. Independent argument [P2](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16-proofs.md), also [shared record](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16.md).

| Claim | Pinned lines and exact claim/excerpt | Hypotheses | Evidence status | Proof, defect or next step |
|---|---|---|---|---|
| 1 | 2–3,16,22,31–34 “2-to-1 code achieves cos²(π/8)≈0.854” | uniform a,b, Bloch sign encoding | PROVEN | P2 pure state and Born rule |
| 2 | 3,16,22,34; sim:9,15,16 “classical one-bit average bound of 3/4” | unassisted uniform only | FALSE | P1 #478 CHSH with entanglement + cbit beats .75; student line22 initially scoped; other levels and lab not |
| 3 | 6,22,34 “Nayak’s bound needs at least (1−h₂(p))n qubits” | uniform independent bits, success at least p≥.5, no entanglement | FALSE | P1 #478 m=0,p=0 counterexample, correct student lower bound domain, fix myth/engineer plus resource scope |
| 4 | 6,22,34 “3 bits at p≈0.789” and “against 3/4” | cube encoding; unassisted classical comparison | PROVEN | P2 signed Bloch and Hamming calculation |
| 5 | 6,22,34 “no 4-bit code beats p=1/2 for every input and every index ... no randomness” | strict worst case, one qubit, no shared quantum resource | FALSE | P1 #478 specify both resources absent; proof 15 sign regions, not shared randomness case |
| 6 | 6,22,34 “With shared randomness ... p>1/2 exist for every n” | random common index | PROVEN | P2 1/2+1/(2n) construction |
| 7 | 38–41 “One fixed quantum code and one classical encoding” | laboratory ideal outcomes | PROVEN | 8 settings, correct predictions, repair label unassisted |

## Sources and tests

Ambainis et al. 1999 arXiv:quant-ph/9804043 sections on quantum random access encoding; Nayak arXiv:quant-ph/9904093v3 Theorem 2.3, PDF pp2,6; Hayashi et al. arXiv:quant-ph/0604061 Theorem, pp4–6 (planes); Ambainis et al. arXiv:0810.2937 shared randomness construction pp4–8; de Wolf lecture §15.2. Checked 2026-12-04; source body locations, not merely metadata, except explicit access limits.

Independent finite-menu oracle: 8 settings, 56 row validations, computed Guess key matched; invalid, missing and extra settings rejected. Baseline full npm test 3269/3269, 345-page build, 0 type errors/warnings. Actual 4-width × light/dark × 3-depth Chromium checks on all 10 pages; combined candidate 80 visits, 240 level renders, 103 option combinations, no console or automated axe violations, no overflow. Original distillation has four narrow failures; fix #484 separately checked. Browser uses keyboard Guess and Calculate/Reset and checks MathML. See parent for exact logs. Audio/native screen-reader not available (#487); canonical full registry command timed out (#7); source link access and exact parts remain tracked #9. No coverage fingerprint promotion.

Observer: independent pre-work challenge from GPT sub-agent, no edits. GPT personally derived, ran or checked proofs, counterexamples and simulator evidence; independent final reviewer must evaluate same candidate and checks. All corrections kept separately as issue branches, no merges or closures.

## Follow-up, 2026-12-11 (Claude, #51)

Base: `main` at `06fc972fcc2d1b7694715bf1afff72a72cc03e4c`, merged into this branch. The original ledger above stays as written, including its FALSE rows 2, 3 and 5 against pinned `67b0a3f`. Its proof links point at the moving branch `issue-412-batch-16-audit`; read them at its head [`30bdd111bcc0c3c1c6c06ae5ea8a2d48a4cdba3a`](https://github.com/alinademi/quantum-algos/blob/30bdd111bcc0c3c1c6c06ae5ea8a2d48a4cdba3a/docs/audits/batch-16-proofs.md) (P2).

**Repair merged.** #478 (closed; lesson commit `5bb48066`, record [batch-16-fix-478.md](../batch-16-fix-478.md), observer PASS on `93d8eae6`). The only commit to `random-access-codes.mdx`, `.ts` or `.test.ts` since `67b0a3f` is `5bb48066`.

**Re-verified on the candidate (current lesson lines):**

| Row | Current text and lines | Status | Check |
|---|---|---|---|
| 2 | `mdx:3` "Without pre-shared entanglement ... exceeding the classical one-bit average bound of 3/4"; `mdx:22` "One classical bit has best average success 3/4 ... without pre-shared entanglement (shared randomness cannot improve the average)"; `mdx:34` "shared randomness symmetrizes the success" | PROVEN | Every level now scopes 3/4 to no shared entanglement. Exhaustive deterministic count (test line 28) gives 6/8; shared randomness is a convex mixture of deterministic strategies, so it cannot raise the average. With a Bell pair and one bit the success is cos²(π/8) for every input and index (I checked: joint outcome probability cos²(α−β)/2 when u = v, with α = (a⊕b)π/4 and β = (−1)ʲπ/8; the decoded bit is right exactly when u⊕v = x_j; total 0.853553…). Test line 67 builds this from the Bell state and tensor overlaps. |
| 3 | `mdx:6,22,34` Nayak's bound for unassisted codes with success at least p ≥ 1/2 on uniform inputs | PROVEN / SOURCE-VERIFIED | The p ≥ 1/2 hypothesis is needed (p = 0 needs zero qubits). Nayak quant-ph/9904093v3 Theorem 2.3, PDF p. 2, proof pp. 6–7 (manifest row R0017). |
| 5 | `mdx:6,22,34` no (4,1) code with p > 1/2 for every input and index when the parties share neither randomness nor entanglement; with shared randomness such codes exist for every n | PROVEN / SOURCE-VERIFIED | Both resources are now excluded in the impossibility; the shared-randomness case is a different model credited to Ambainis, Leung, Mančinska and Ozols 2008 (PDF pp. 4–5, 19–22). Hayashi et al. quant-ph/0604061 PDF pp. 2–5. |

Guess and lab: unchanged unassisted model; the classical-benchmark test (line 61) still identifies the unassisted resource model.

**Source manifest.** The scoped manifest [batch-16-rac-sources.txt](../batch-16-rac-sources.txt) (on `main`, retrieved 2026-12-08) lists every reader use on this page (rows R0008–R0018, R0403–R0404) with URL, HTTP, bytes, SHA-256, identity, licence and exact PDF pages. The lesson's 5 distinct external links are exactly the manifest's. I re-fetched the 5 bodies logged out on 2026-12-11 (`curl -L`, no cookies); all HTTP 200 with the same bytes and SHA-256: qcnotes.pdf `b797f416…`, quant-ph/9804043 `a7618921…`, quant-ph/9904093v3 `fc9bf1cc…`, quant-ph/0604061 `df4b54f2…`, 0810.2937 `c52d2704…`.

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0. `node --test src/lib/sims/random-access-codes.test.ts`: 6/6 pass. Build and browser: `npx astro build`: 345 pages, exit 0 (run on the #50 candidate tree; this lesson, its sim and tests are byte-identical to `main` and to this branch). Real browser: the repo gate `scripts/browser.test.mjs` (scratch copy, not committed, with its lesson list set to the batch 16 pages and the per-lesson lab script made optional) at 320, 390, 768 and 1280 px: all three levels render, no overflow, axe 0 violations (colour contrast left to manual review, #350/#487). Chromium 148 headless shell from the local Playwright cache (build 1223; Playwright 1.65.2 expects 1255, not installed here).

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9. This is the only open gate for this stop.
- Native screen reader: not run; tracked in batch issue #487 (AGENTS.md, Done means, #547).
- Shared site shell contrast: #350, outside this stop.
- coverage.json stays `queued` until an independent PASS.

## Link replay record, 2026-12-11 (Claude Sonnet writer, random-access-codes)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `random-access-codes` (batch 16): None.
