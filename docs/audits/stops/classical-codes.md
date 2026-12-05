# classical-codes — independent scientific audit (#90)

**Pin:** `10ee8dd14d3e0d76305aea35b7ac527e53d7603a` (main); 2026-12-04 Vancouver. [Issue #90](https://github.com/alinademi/quantum-algos/issues/90); [batch #415](https://github.com/alinademi/quantum-algos/issues/415). Evidence only, no lesson/simulator or coverage change. Independent review pending; not a release certificate.

**Scope:** [docs/curriculum.md#L483](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/docs/curriculum.md#L483): parity, repetition, Hamming codes and distance. Needs: none. Read pinned [src/content/stops/classical-codes.mdx](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/content/stops/classical-codes.mdx), [src/lib/sims/classical-codes.ts](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/lib/sims/classical-codes.ts), [src/lib/sims/classical-codes.test.ts](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/lib/sims/classical-codes.test.ts), shared math-lab/Guess and applicable gates, older adversarial audit and hardware/QEC seam findings. Prior observations are not current proofs.

**Acceptance and advance challenge:** all depths, worked values, mathematical hypotheses, primary body evidence, permitted controls, honest model and reader access. Observer pre-work challenge: distance guarantees, parity-only membership vs correction, all two-error patterns.

## Claim ledger

Line numbers refer to pinned MDX unless marked sim. Equivalent statements are grouped only where the same model holds.

| Claim ID | Statement / location | Type and conditions | Status | Evidence | Finding or gate |
|---|---|---|---|---|---|
| classical-codes-01 | Redundant bits detect/correct limited flips; even parity passes two flips (2–6,16,26,42–44) | Binary codes, fixed-length block errors | **PROVEN** | P1 membership and pair distance; 000/110 |  |
| classical-codes-02 | Triple repetition, majority fixes one, two fail, rate 1/3 block (18,28,44) | Per-bit repetition; four independent triples | **PROVEN** | P1 distance and nearest word |  |
| classical-codes-03 | Hamming (7,4), positions and three checks, 1100→0111100→0111000→syndrome101 correction; d3 rate4/7 (18,30–36,46) | Three independent F2 checks, one-error decoder | **PROVEN** | P2 rank, syndrome, explicit derivation and exhaustive check |  |
| classical-codes-04 | Two flips always indicate third and miscorrect; two detected only when checking; all-zero syndrome not guarantee (18,36,46) | Perfect Hamming (7,4), distinct positions | **PROVEN** | P2 codeword weight3, bijective data mapping |  |
| classical-codes-05 | Code rate, Hamming distance, detect d−1 and correct floor((d−1)/2), limits on blocks (39–44) | Injective mapping of 2^k messages, membership or nearest-neighbor | **PROVEN** | P1 triangle + sharpness constructions |  |
| classical-codes-06 | Quantum no-cloning and preserving coherence, cannot directly read arbitrary logical data (20,36,48) | Unknown nonorthogonal state, measurement in logical basis | **PROVEN** | P3 inner product and superposition example |  |
| classical-codes-07 | Lab displays word, received, syndrome/checks, candidate and match; data/flip bounds (54–57, sim) | Exact enumeration and known original, not physical noise probability | **PROVEN** | P2 68096 cases independent codebook, distinct flips validation and Guess |  |

## Independent argument and falsification

**P1.** Hamming distance is sum of unequal coordinate indicators and satisfies triangle inequality coordinatewise. If ≤d−1 flips from a valid word lead to another valid word, distance would violate d; membership detects them. For t=⌊(d−1)/2⌋, balls of radius t disjoint by triangle, so correction unique. Sharp: choose pair at distance d; flipping exactly those d positions is undetected. Intermediate word made by flipping ceil(d/2) of differing coordinates from one pair member lies within ceil(d/2) of both; guaranteed correction cannot exceed t. Even parity has distances even, weight2 codeword exists, hence d2; single flip detectable but not locatable (five candidates of opposite parity). Triple repetition d3 per triple, 4-block min3, majority per triple nearest, rate4/12. Two wrong positions in same triple beat majority; two in different triples may be repaired, consistent with guaranteed bound.

**P2.** H has distinct nonzero columns labels binary1..7 (rows 4,2,1); columns 1,2,4 independent so rank3, dimension4. Free data at 3,5,6,7; parity bits positions 1,2,4 solve equations: for data (a,b,c,e), (p1,p2,p4)=(a⊕b⊕e,a⊕c⊕e,b⊕c⊕e). For 1100, (0,1,1), codeword 0111100. Flip fifth→0111000; syndrome col5=101. Linearity means min distance min nonzero weight; no zero/duplicated columns excludes 1,2; cols1+2+3=0 gives weight3, so d3. Two flips i,j give syndrome binary i xor j nonzero unequal to i,j, so decoder flips third distinct k leading residual nonzero codeword weight3. Since data mapping bijective, decoded data differs; parity-only checking detects both. Three certain flips give zero syndrome. Independent codebook generated by membership without sim encoding; enumerate 16×(32+4096+128)=68,096 cases and nearest-word decoding, exact syndromes and outputs. Hamming has unique nearest radius1 since 16*(1+7)=128 and disjoint. Validate input shape/duplicate/out-of-range flips and zero/no flips. Worked Guess candidate 1100.

**P3.** Unitary cloning of normalized unknown states with overlap a would preserve a but output overlap a²; for distinct nonorthogonal states impossible. Reading computational basis of |+⟩ destroys off-diagonal coherence when outcome ignored. Thus classical exact-copy scheme is not quantum correction; quantum code checks information without reading logical basis. The stop uses ordinary binary arithmetic only.

## Primary source body locations (checked 2026-12-04)

- Hamming, *Error detecting and error correcting codes*, Bell System Technical Journal 29 (1950), original scanned PDF §§3 and 5, parity-check positions and distance. Exact proof above independent of reading.

## Lab and release evidence

- Independent [checker](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-check.mjs) (Node v24.22.3) checked **68096** valid settings, Guess answer **1** (zero-based index); invalid menu/missing/extra inputs, and lesson-specific domains. Tests are evidence over the stated finite domain, not a theorem proof.
- Static labels, unit and precision disclosures inspected directly (not all are machine assertions): Compared scheme/bit-position labels, checks (4,2,1), candidates and known-original comparison, check-only detection and correction guarantees; exact classical demo.
- Pinned baseline: 3,269 tests passed, zero failures/skips; typecheck 803 files, zero errors/warnings, 181 hints; build 345 pages; coverage guard retained historical/queued stale warnings, zero reviewed entries. No lesson repair/deployment or CI run asserted.
- Chromium 158.0.8127.0, Playwright and axe 4.14.1, 8 visits at 320/390/768/1280 px, light/dark, reduced motion, 24 depth scans, real control recompute/reset, keyboard Guess/level, math, target sizes, overflow and console: no automated problems. Native screen reader unavailable and manual contrast incomplete: [#510](https://github.com/alinademi/quantum-algos/issues/510). [Browser evidence](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-browser-results.jsonl).
- [Scoped link results](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-link-results.txt): 43/46 requests 200, 1 PMC 203, 2 IBM 403 (curl; not proof of broken reader links). Actual body citations verified separately. Global canonical/reference access [#7](https://github.com/alinademi/quantum-algos/issues/7), [#9](https://github.com/alinademi/quantum-algos/issues/9); full `check-ref.py docs/references.md` hit its 180-second timeout, exit 124, not PASS.

**Disposition:** No confirmed defect. Distinguishes check-only detection from single-error correction and verifies all possible lab patterns. Pending independent review; no self-approval or unconditional release PASS.
