# crypto-basics — independent scientific audit (#74)

**Audited revision:** `5d178f4177ded5ec3e49d8d11917341f2ebace3b` (main), 2026-12-04 (Vancouver). [Issue #74](https://github.com/alinademi/quantum-algos/issues/74); [Batch 18 #414](https://github.com/alinademi/quantum-algos/issues/414). Evidence only; no lesson, simulator, curriculum or coverage fingerprint change. Review pending; not a release certificate.

**Scope:** [docs/curriculum.md#L334](https://github.com/alinademi/quantum-algos/blob/5d178f4177ded5ec3e49d8d11917341f2ebace3b/docs/curriculum.md#L334): what keys are, perfect but costly one-time pad, public-key key establishment. Required Needs: none. Read the pinned [src/content/stops/crypto-basics.mdx](https://github.com/alinademi/quantum-algos/blob/5d178f4177ded5ec3e49d8d11917341f2ebace3b/src/content/stops/crypto-basics.mdx), [src/lib/sims/crypto-basics.ts](https://github.com/alinademi/quantum-algos/blob/5d178f4177ded5ec3e49d8d11917341f2ebace3b/src/lib/sims/crypto-basics.ts), [src/lib/sims/crypto-basics.test.ts](https://github.com/alinademi/quantum-algos/blob/5d178f4177ded5ec3e49d8d11917341f2ebace3b/src/lib/sims/crypto-basics.test.ts), shared MathLab/Guess/kernel contracts and the relevant information, protocol or hardware seam evidence. The earlier seam/broad audits are consistency evidence, not replacements for this ledger.

**Acceptance:** independently test all actual claims and examples, exact permitted lab inputs and Guess, primary source bodies and reader access, all three reading levels and applicable verification gates. Pre-work independent observer challenged: uniform independent fresh secret keys, fixed length, integrity and authenticated public keys; no unconditional computational claim. Owner/independent reviewer still must review this evidence before any merge.

## Claim ledger
All line numbers refer to the pinned lesson MDX unless specified. Definitions/postulates and model assumptions are distinguished from derived consequences. Math uses normalized states, leftmost qubit first, rightmost operation first, and entropy in bits.

| Claim ID | Claim / location | Type/domain | Evidence status | Independent evidence / counterexample | Finding or gate |
|---|---|---|---|---|---|
| crypto-basics-01 | Key controls encrypt/decrypt; pad uniform private independent, fixed length; no length hiding (2–6,16,24–30,40–47) | Perfect secrecy probability model | **PROVEN** | P1 unique key and Bayes |  |
| crypto-basics-02 | 1011 XOR 1100=0111, recovered 1011; 0101 XOR pad=1001; XOR leaks 1110 (30–32,49–53) | Binary XOR exact | **PROVEN** | P1; finite exhaustive check |  |
| crypto-basics-03 | Pad reuse and bit-flip tampering; secrecy ≠ authentication (5–6,16–18,30–32,47–53) | Adversary observes ciphertext(s) | **PROVEN** | P1 cancellation; C⊕e |  |
| crypto-basics-04 | Shannon ≥2^n keys; at least n bits entropy for uniform M (32,53) | Exact decryption, independent private key, all messages | **PROVEN** | P2 support and entropy |  |
| crypto-basics-05 | Public/private keys or KEM transport computational shared secret under correctness/hardness/authenticity, not no-trust (18,34,55) | Scheme-specific model; authorized identity, valid ciphertexts | **SOURCE-VERIFIED** | NIST §§2.1.2–3; definition not universal security claim |  |
| crypto-basics-06 | RSA/DH vulnerable to large FT Shor; PQ key establishment alternatives (34,55) | Computational hardness assumptions, fault-tolerant circuit resources | **SOURCE-VERIFIED** | NIST §§2.1.2–3; Shor algorithm prior curriculum/derivation; no factoring/security runtime forecast |  |
| crypto-basics-07 | Sample keys only, no key generator/public-key simulation; 1–128 equal lengths, all outputs and Guess (59; sim) | Finite strings, exact bigint count | **PROVEN** | P1; independent 4,804 cases including length boundaries |  |

## Independent derivation and falsification
**P1.** XOR addition over GF(2) is involutive; C⊕K=M. For every fixed m,c the unique compatible key is k=m⊕c. Under independent uniform n-bit K, Pr(C=c|M=m)=2^-n and total probability gives Pr(C=c)=2^-n. Bayes makes posterior Pr(M=m|C=c)=Pr(M=m); zero priors remain zero. The length is public; modifying C to C⊕e modifies M to M⊕e, so no integrity. Two encryptions with identical pad give C1⊕C2=M1⊕M2. Binary examples: 1011⊕1100=0111; 0101⊕1100=1001; 0111⊕1001=1110; alternative key 0111⊕0101=0010. There are exactly 2^n possible pads for C alone, one per possible plaintext, not necessarily equal posterior if plaintext prior is nonuniform. The lab accurately counts possibilities. Reused keys cause joint leakage, no number of single-message marginal randomness tests repairs that.

**P2.** Fix any c of positive probability. Perfect secrecy plus full support on M means every m can lead to c under some key, and the deterministic exact decryption of c with that key identifies m uniquely. Distinct messages require distinct keys, so |K|≥2^n. For uniform M, H(M|C)=H(M)=n, H(M|C,K)=0, so n=I(M:K|C)≤H(K|C)≤H(K); the uniform pad achieves equality. Quantum algorithms: factoring n=pq yields φ(n)=(p−1)(q−1), so for RSA e invertible mod φ(n), extended Euclid yields d; discrete logarithm of public g^a reveals a and hence DH g^{ab}. No proof every PKE/KEM is secure, or that a particular FT device can execute Shor. Public-key authenticity and protocol security remain conditions, not consequences of asymmetric keys.

## Source bodies checked
Checked 2026-12-04. Versions/locations below are actual body evidence, not abstract checks. Full numerical experiment reproduction is not claimed.
- Shannon, *Communication Theory of Secrecy Systems*, BSTJ 28 (1949), DOI 10.1002/j.1538-7305.1949.tb00928.x, [§10 pp.680–681](https://www.cs.virginia.edu/~evans/greatworks/shannon1949.pdf#page=26): perfect secrecy and key-space bound.
- Aaronson, *Introduction to Quantum Information Science* lecture notes, §8.2; de Wolf, *Quantum Computing: Lecture Notes*, §18.2 (classical pad and RSA). These are teaching sources; Shannon supplies original theorem.
- Moody, Perlner, Regenscheid, Robinson, Cooper, [NIST IR 8547 final (October 2026)](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=11), DOI 10.6028/NIST.IR.8547, §§2.1.2–2.1.3: quantum-vulnerable key establishment, symmetric and approved PQ alternatives. Verified final, not obsolete 2024 draft. Not a claim about present attack practicality.

## Lab and release evidence
- Independently checked **4804** settings/cases and Guess answer **1110** with the [batch checker](https://github.com/alinademi/quantum-algos/blob/issue-414-audit-batch-18/docs/audits/batch-18-check.mjs) (Node v24.22.3, `node docs/audits/batch-18-check.mjs`); reject missing, unknown and out-of-menu fields via runMathLab. Mathematical proof above is separate from finite regression evidence. Shared lab renders labels, calculated rows and reset; no physical shots or device measurements unless explicitly stated in the model (none here).
- Pinned baseline: `npm test` 3,269 passed, zero failed/skipped; `npm run typecheck` 0 errors/warnings, 181 hints; `npm run build` 345 pages. Coverage inventory check completed, 240 historical/100 queued stale warnings, 0 reviewed entries. These checks ran on the unchanged pinned runtime, not a future repair.
- Real Chromium 158.0.8127.0, Playwright, axe-core 4.14.1: 8 visits for this stop (320/390/768/1280px, light/dark, reduced motion); 24 level scans, keyboard level/Guess, wrong and right answer, control recalculation, reset, target sizes, overflow, MathML and console checks. No automated violations or runtime errors. Axe incomplete color-contrast; native AT not available. [Batch browser script](https://github.com/alinademi/quantum-algos/blob/issue-414-audit-batch-18/docs/audits/batch-18-browser.mjs) and [results](https://github.com/alinademi/quantum-algos/blob/issue-414-audit-batch-18/docs/audits/batch-18-browser-results.jsonl); native/manual gate [#502](https://github.com/alinademi/quantum-algos/issues/502). No deployment or independent CI run claimed.
- Scoped reader links: [batch link log](https://github.com/alinademi/quantum-algos/blob/issue-414-audit-batch-18/docs/audits/batch-18-link-results.txt); 38/42 GET 200, four IBM course URLs returned 403 via curl but their body was accessible via public web retrieval; global reader-access [#9](https://github.com/alinademi/quantum-algos/issues/9) and canonical registry replay [#7](https://github.com/alinademi/quantum-algos/issues/7) remain separate. No uninterrupted full reference command completion observed at report time. Neither status nor body access is a scientific proof.

**Disposition:** Perfect secrecy and reuse mathematics verified; public-key methods appropriately conditional. No new defect. Broader curriculum shorthand “solved sharing” is interpreted with authentication as explicitly qualified in lesson. Audit evidence ready for independent review; no unconditional lesson PASS, no self-approval. The native/manual gate and global registry checks remain open.

## Follow-up, 2026-12-11 (Claude, #74)

Base: `main` at `28fde4af7bed548eccb8465dd353f9dc0f5ca255`, merged into this branch. The original ledger above stays as written against pinned `5d178f41`. Its batch checker, browser and link-log links point at the moving `issue-414-audit-batch-18` branch; read them at its head [`0c98c00a049756a4c2ae3dffe1998db48ff5931d`](https://github.com/alinademi/quantum-algos/tree/0c98c00a049756a4c2ae3dffe1998db48ff5931d/docs/audits) ([checker](https://github.com/alinademi/quantum-algos/blob/0c98c00a049756a4c2ae3dffe1998db48ff5931d/docs/audits/batch-18-check.mjs), [browser results](https://github.com/alinademi/quantum-algos/blob/0c98c00a049756a4c2ae3dffe1998db48ff5931d/docs/audits/batch-18-browser-results.jsonl), [link log](https://github.com/alinademi/quantum-algos/blob/0c98c00a049756a4c2ae3dffe1998db48ff5931d/docs/audits/batch-18-link-results.txt), [12-06 source JSON](https://github.com/alinademi/quantum-algos/blob/0c98c00a049756a4c2ae3dffe1998db48ff5931d/docs/audits/batch-18-sources-followup-2026-12-06.json)).

**Repairs merged: none touching this stop.** `git log 5d178f41..28fde4af` on `crypto-basics.mdx`, `crypto-basics.ts` and `crypto-basics.test.ts` is empty; all three are byte-identical to `main`. The FAIL review (2026-12-08) found no scientific defect; it asked for the current tree, a scoped source manifest and synchronized checks.

**Re-verified on the candidate (current lesson lines).** Re-derived with an independent pure-Python script (string XOR and exact fractions, not the sim).

| Ledger row | Current text and lines | Status | Check |
|---|---|---|---|
| 01 | `mdx:3`, `mdx:16`, `mdx:30`, `mdx:40-47` unique key k = m⊕c; Pr(C=c\|M=m) = 2^(−n) = Pr(C=c); posterior = prior | PROVEN | Exhaustive n = 1..4: exactly one key per (m, c); with a random nonuniform prior (one message at zero probability) Pr(C=c) = 2^(−n) and every posterior equals its prior, exact rational arithmetic. |
| 02 | `mdx:30`, `mdx:32`, `mdx:53` 1011⊕1100 = 0111, recovered 1011; 0101⊕1100 = 1001; 0111⊕1001 = 1110 = 1011⊕0101 | PROVEN | Recomputed all five XORs. |
| 03 | `mdx:6`, `mdx:18`, `mdx:30-32`, `mdx:47-53` reuse leaks M₁⊕M₂; C⊕e flips plaintext bits; secrecy is not authentication | PROVEN | (M₁⊕K)⊕(M₂⊕K) = M₁⊕M₂; 1011 with pad 1100 and e = 0010 decrypts to 1001 = 1011⊕0010. |
| 04 | `mdx:32`, `mdx:53` Shannon: at least as many keys as messages; ≥ n bits | PROVEN / SOURCE-VERIFIED | Fix c with Pr(c) > 0; every m must reach c under some key, and decryption is a function of (k, c), so different messages need different keys: \|K\| ≥ 2ⁿ, log₂\|K\| ≥ n. Shannon 1949 §10 starts PDF p. 24; definition and Theorem 6 PDF p. 25–26 (printed 680–681); the key-count argument is on PDF p. 26 (printed 681), where both lesson links land. |
| 05, 06 | `mdx:18`, `mdx:34`, `mdx:55` public keys/KEM give computational security with authenticated keys; RSA/DH vulnerable to Shor; PQ alternatives | SOURCE-VERIFIED | NIST IR 8547 final, October 2026 (title page PDF p. 1, DOI 10.6028/NIST.IR.8547): PDF p. 11 §2.1.2 Key Establishment (quantum-vulnerable to Shor; ML-KEM, HQC) and §2.1.3 Symmetric Cryptography. de Wolf §18.2 PDF pp. 167–168: RSA only computationally secure; one-time pad information-theoretically secure. Aaronson §8.2 PDF p. 62: one-time pad c = m⊕k, Shannon key-length bound. |
| 07 | `mdx:59` Lab intro, model "Classical demo", notShown | PROVEN | Focused tests 3/3 (exhaustive short strings and 128-bit boundary). |

**Source manifest (scoped).** Fetched logged out on 2026-12-11 with `curl -sSL`, default client, no cookies. Bodies kept outside Git (author-hosted notes, a course copy of Shannon, a US government report; no redistribution assumed); re-fetch from the URL. Text read with macOS PDFKit. All four bodies are byte-identical to the 12-06 JSON.

| Key | URL opened | Version | HTTP, bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| shannon-1949 (lesson links `mdx:32`, `mdx:53`) | https://www.cs.virginia.edu/~evans/greatworks/shannon1949.pdf | 60-page scan of BSTJ 28 (1949), served 2026-12-11 | 200, 562570 | `2b9fee6a15fade84f35c378e645f3d1c397ebc9954deb345e7e32de88716390a` | Title "Communication Theory of Secrecy Systems" on PDF p. 1 | §10 "Perfect secrecy" PDF pp. 24–26 (printed 679–681); Theorem 6 and key-count argument PDF p. 26 |
| aaronson-2018-qclec (pick) | https://www.scottaaronson.com/qclec.pdf | 260-page notes served 2026-12-11 | 200, 7190602 | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | Lecture 8 header on PDF p. 62 | §8.2 Quantum Key Distribution, PDF p. 62 (one-time pad, Shannon bound) |
| moody-2026-ir8547 (lesson link, pick) | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf | final, October 2026 | 200, 739649 | `3049cdfdd7c20417cf588a3d55ace6e8813982d1499502b7ef69e9593b2dc280` | "NIST IR 8547 Transition to Post-Quantum Cryptography Standards", Moody, DOI on PDF p. 1 | PDF p. 11 §§2.1.2–2.1.3 |
| dewolf-notes (pick) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | arXiv:1907.09415v6 (27 Aug 2026) | 200, 1432933 | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | arXiv stamp and title on PDF p. 1 | §18.1–18.2 PDF p. 167 (printed 155), one-time pad PDF p. 168 |

Shannon's body is read from a free course copy; it is the original paper, so no owner-rule gap. The curriculum's Katz and Lindell textbook is not cited in the lesson and was not needed.

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0. `node --test src/lib/sims/crypto-basics.test.ts`: 3/3 pass. Lesson, sim and tests are byte-identical to `main` `28fde4af`, so no new build or browser run here; the 12-06 functional browser run (4 widths, invalid text input) covered the unchanged files on the current MathLab.

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9.
- Native screen reader and manual contrast: not run; batch issue #502 (AGENTS.md, Done means, #547).
- Shared site shell contrast: #350, outside this stop.
- Branch CI on this exact candidate must be green before merge.
- coverage.json stays `queued` until an independent PASS.
