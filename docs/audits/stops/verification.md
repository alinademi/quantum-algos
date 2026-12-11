# Verification (#32)

Audited main: `53617f0e5751bc717311773f355cad38493e850a`, checked 2026-12-04 (Vancouver). Issue #410.

**FIX (proof and verification gates).** No confirmed lesson defect; #437 exact cryptographic/trap proof, #441 manual accessibility.

| Claim ID and pinned location (src/content/stops/verification.mdx) | Evidence disposition |
|---|---|
| V1 L2–6,16,22,28 completeness vs soundness, blindness not correctness, quantumness not arbitrary verification | PROVEN distinctions; a blind server returning a fixed wrong answer is blind yet incorrect; protocol accepting one challenge says nothing about unrelated output. |
| V2 L16,22,28 Mahadev classical polynomial verifier, quantum prover, computational LWE soundness | SOURCE-VERIFIED main theorem and protocol; conditional reduction below; full LWE hybrids #437. |
| V3 L22,28 Fitzsimons–Kashefi traps, trusted single-qubit client, unconditional against arbitrary server | SOURCE-VERIFIED §§3–5 Thms10–12; #437 exact trap twirl proof, not replaced by toy counting. |
| V4 L22,28 multi-prover/small client models and open unconditional single-server classical verification | SOURCE-VERIFIED GKK review plus Mahadev scope; does not assert impossibility; no general solution inferred. |
| V5 L22,28 trap probability and fixed-independent corruption | PROVEN below; 16 settings and Guess, exact combinatorial support including k+t>N. |
| V6 L31–end prerequisites, decimal, lab disclosures | QMA built; model honest. |

For fixed set B of k corrupt positions and a uniformly random t-subset T independent thereof, total choose(N,t); misses choose(N-k,t), defined zero if t>N-k. Thus P(hit)=1-choose(N-k,t)/choose(N,t); at 8,2,3 denominator 56, numerator 20, probability 36/56=9/14. Exhaustive subsets independent arithmetic for every menu pair. If server learns T and k<=N-t, choose corruption outside traps: detection zero despite formula, proving why secrecy/independence matters. Even a hit is assumed detected, not a quantum security proof.

Mahadev posthoc reduction: encode BQP computation into normalized local Hamiltonian with energy separated by inverse-poly via history method (#31), expand into weighted Pauli strings with positive weights by sign absorption. Pick term proportional to weight, request local basis measurements and compute parity, signed expected parity = corresponding energy contribution. Gap translates into acceptance gap; polynomial repetition under protocol's soundness assumptions. A classical verifier cannot simply trust parity strings. Mahadev's measurement protocol uses trapdoors and random test/measurement challenges so accepted transcript computationally indistinguishable from measurements on a common state; this is the imported security theorem, whose exact LWE hybrids remain #437. FK blind single-qubit preparations hide angles and positions, randomized traps check altered computation; actual theorem uses encrypted MBQC and Pauli averaging to cover arbitrary adversarial operations. Toy fixed corruption cannot establish that theorem; independent general proof still due. Model qualifications kept distinct: unconditional in trusted small quantum client, computational with fully classical verifier, no claim about arbitrary untrusted server without assumptions.

Read 2026-12-04: Mahadev *Classical Verification of Quantum Computations* arXiv:1804.01082 theorem/protocol; Fitzsimons–Kashefi *Unconditionally verifiable blind quantum computation* arXiv:1203.5217 Thms10–12; Gheorghiu–Kapourniotis–Kashefi review *Verification of Quantum Computation: An Overview of Existing Approaches* arXiv:1709.06984 body (free arXiv alternative to publisher); exact original-body gaps distinguished in shared access log.


**Shared implementation evidence**: original lesson Mdx, matching simulator/test and shared MathLab/Guess inspected. [Batch 14 index](../batch-14.md) links the pinned reproducible check and logs for all 157 settings, 86 invalid inputs, 10 Guess keys, 80 browser visits, 240 depth renders, 416 option changes, 3268 baseline tests, 345-page build and sequential Astro check. Numerical decimals compared at half-last-place tolerance plus small floating tolerance; exact counts/support compared exactly. Browser automated results are not manual/native AT certification. Full reference command timed out (124), offline registry structure passed; source-specific access outcomes in batch evidence. Pre-work observer challenged assumptions; no self sign-off or coverage promotion.


## Follow-up under #519 and #526 (Claude, 2026-12-05)

Candidate: `main` at `02db55b`. Lesson changes since the audited main `53617f0`: #527 (theorem locations) and #528 (LWE noise regime). Verdict: **PASS**, subject to the observer.

Every ledger row above was read again against the candidate lesson, simulator and test:
- Reported research theorems (#526), SOURCE-VERIFIED: Mahadev Theorems 1.1–1.2 and the open question in §1 ([R5](../batch-14-residuals.md)); Fitzsimons–Kashefi Definition 10, Theorems 8 and 12 ([R6](../batch-14-residuals.md)).
- The toy trap formula and 9/14 are PROVEN ([P2](../batch-14-residuals.md)); all 16 lab settings match the independent script.

**Sources.** All references this lesson uses are in the [batch 14 source manifest](../batch-14-sources.md) (mahadev-2022-verification, fitzsimons-2012-verifiable): fetched logged out, HTTP 200, version, SHA-256, license and the locations checked. The full `--links` replay is recorded under [#523](../reference-links-523.md); none of its 5 environment-blocked links is used by this lesson.

**Gates on the candidate** (details in the [batch 14 index](../batch-14.md)): npm test, build and offline reference check; the independent checks of every lab setting, invalid input and the Guess key; browser checks at 320, 390, 768 and 1280 px; native screen reader and manual WCAG checks (#441).

**Correction after review (#530, 2026-12-05).** Row V4 ("Other protocols use a small quantum client or multiple provers", verification.mdx:22) no longer rests on the Gheorghiu–Kapourniotis–Kashefi review, which is not in the manifest. It is SOURCE-VERIFIED against Mahadev, arXiv:1804.01082v3, §1 p. 1, which names earlier verifiers with a small quantum computer and with two entangled, non-communicating provers; the manifest row now lists that location (#530). The duplicated curriculum Sources cell was tidied in #530. No lesson change.

## Coverage pin (Claude, 2026-12-06)

Reviewed revision of `verification` for [coverage.json](../coverage.json): `f0d29aa82480aeddd2c07936efbfb9a7cd927b5e`, the batch 14 candidate that passed the observer (#410). The inputs the checker tracks for this stop are the same there as on `main` at `1e5b8d3`, apart from this report (#542).

## Scoped refresh for #389 (Claude, 2026-12-11)

Reviewed revision of `verification` for [coverage.json](../coverage.json): `937de9e53e8674d279ec087ccc6af3248116c2bb`, the #389 candidate (issue branch `issue-389-dense-lab-config` merged with the main merge queue at `4b33b8e252ba243a87a86871de8ca37967633192`, which includes #384 and #385). The commit that adds this section changes only stop reports and coverage.json, so every other tracked input is the same there as at `937de9e53e8674d279ec087ccc6af3248116c2bb`. Earlier sections are kept.

- **Changed inputs:** `src/lib/guess.ts` (`makeGuess` also rejects non-string or holed choices and choices that look the same after trimming and joining spaces), `src/lib/lab-model.ts` (`validLabModels` rejects holed model lists), `src/lib/sims/math-lab.ts` (`defaults` and `runMathLab` reject non-array or holed controls, options and result rows, and options without a label), and their tests `guess.test.ts`, `lab-model.test.ts` and `math-lab.test.ts`. Snapshot diff of the checker inputs between `4b33b8e252ba243a87a86871de8ca37967633192` and `937de9e53e8674d279ec087ccc6af3248116c2bb`: those six paths, apart from this report.
- **Why it can matter:** this stop's page runs `makeGuess` (Guess), `validLabModels` (Lab badge) and `defaults` and `runMathLab` (MathLab) at build time or in the browser. The new checks only add reasons to reject a malformed author configuration (and reword the options error); they do not change any value returned for an accepted configuration.
- **Before and after:** with [385-reviewed-labs.mjs](../repairs/385-reviewed-labs.mjs) on `4b33b8e252ba243a87a86871de8ca37967633192` (before) and `937de9e53e8674d279ec087ccc6af3248116c2bb` (after): the Guess passes `makeGuess` with the same question, choices, answer 0 and why; the Lab model "Ideal probabilities" passes `validLabModels`; `defaults` gives the same starting values; all 16 settings of t (4 options), k (4 options) return the same rows and screen-reader sentence; the 5 invalid-input cases (extra key, each missing key, each unlisted value) give the same errors and shown messages. The full outputs for all 20 reviewed stops are byte-identical (SHA-256 `cf31d13022ed5af3922956c723649a47550dabf77c0ef1cab4b014c522e0dad5`, the same file as [385-reviewed-labs.json.gz](../repairs/385-reviewed-labs.json.gz)).
- **Claims:** no lesson text, simulator, Guess or lab input of this stop changed, so every claim in the review above is unchanged.
- **Tests on the candidate:** `npm test` 3333/3333; focused (`guess`, `lab-model`, `math-lab`, `math-lab-loader` and the 20 reviewed stop tests) 74/74.
- **Review:** the independent observer reviews this evidence and the candidate before this record counts as reviewed.
