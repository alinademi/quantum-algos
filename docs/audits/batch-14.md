# Batch 14 scientific audit (#410)

Review-only evidence; no self-approval, closure, merge or coverage promotion. Audited main `53617f0e5751bc717311773f355cad38493e850a`, 2026-12-04 Vancouver. Scope: curriculum rows 281–290, all ten lessons, their sims/tests and shared MathLab, Guess, Depth and validation. Existing source coverage remains queued. Observer pre-work challenged guide overlap/promise precision, PP ties and conditioning, exact vs TV error, adaptive-hardcore-bit security, trap independence, SQ normalization, noisy oracle bounds, worst-case scaled time and matched comparison assumptions. GPT independently did the math, source inspection, lab/browser checks, and fixes.

| Audit issue | Pinned ledger | Separate fix candidate | Open gates |
|---|---|---|---|
| #31 | [local-hamiltonian ledger](https://github.com/alinademi/quantum-algos/blob/eaf5980ccc7b4a5850d797ebe4cb541ea6c9ceed/docs/audits/stops/local-hamiltonian.md) | [#442 correction](https://github.com/alinademi/quantum-algos/commit/e9ff533b0bc3385117d02cd04e7b580135b2666c) | #441, #7, #9, #429 |
| #29 | [postbqp ledger](https://github.com/alinademi/quantum-algos/blob/6e006f977dd8e5a9daf5172bb4c564aa6299d46c/docs/audits/stops/postbqp.md) | No confirmed lesson defect | #441, #7, #9 |
| #33 | [supremacy-arguments ledger](https://github.com/alinademi/quantum-algos/blob/5b4d6a3a2fc09e49783627c0df93faa661ca3e19/docs/audits/stops/supremacy-arguments.md) | [#444 correction](https://github.com/alinademi/quantum-algos/commit/5a5902daa4c990061788c0d3fdbe70423b002947) | #437; #441, #7, #9 |
| #34 | [proofs-of-quantumness ledger](https://github.com/alinademi/quantum-algos/blob/98b1297a97a6ceb825a6318941073e4d5eb6cd3d/docs/audits/stops/proofs-of-quantumness.md) | [#439 correction](https://github.com/alinademi/quantum-algos/commit/668d2625f64bbffc9e895d430256878adc5652f9) | #437; #441, #7, #9 |
| #32 | [verification ledger](https://github.com/alinademi/quantum-algos/blob/6de72f32511939d5e2cda8f5f89debed2f39632b/docs/audits/stops/verification.md) | No confirmed lesson defect | #437; #441, #7, #9 |
| #37 | [dequantization ledger](https://github.com/alinademi/quantum-algos/blob/6211b54095fba712edfbde0834100f8571fe117b/docs/audits/stops/dequantization.md) | [#438 correction](https://github.com/alinademi/quantum-algos/commit/8f672ad36cdf25231e6ff4f771489183bf7def40) | #437; #441, #7, #9 |
| #36 | [noise-limits ledger](https://github.com/alinademi/quantum-algos/blob/a24d514ef06fd8a7e849dd9caf5e021d3fceaa9e/docs/audits/stops/noise-limits.md) | [#443 correction](https://github.com/alinademi/quantum-algos/commit/6707d3d8bf0d662f9fa89f684cb650888b39d3f8) | #437; #441, #7, #9 |
| #35 | [no-fast-forwarding ledger](https://github.com/alinademi/quantum-algos/blob/058a1b804cb4a9e193fc95b16a993aa115f6731d/docs/audits/stops/no-fast-forwarding.md) | [#440 correction](https://github.com/alinademi/quantum-algos/commit/6911519caf295eca6a10aa6e334f56ca6d729793) | #441, #7, #9 |
| #38 | [fine-print ledger](https://github.com/alinademi/quantum-algos/blob/aafa713b012697dc7901e5b4eb7402ee0941b295/docs/audits/stops/fine-print.md) | No confirmed lesson defect | #441, #7, #9 |
| #40 | [proving-advantage ledger](https://github.com/alinademi/quantum-algos/blob/b60eeeacaa7650ae6dd52d0be677b94f87680961/docs/audits/stops/proving-advantage.md) | No confirmed lesson defect | #441, #7, #9 |

## Findings and review boundaries

- P1 #438: unrestricted low-rank SQ solver bound false. Rank-two orthonormal block counterexample gives linear entry-query lower bound at fixed rank, norm and condition number. Restrict to nonzero normalized b in column space; independent ridge/Gram/rejection construction in #37. 
- P2 #442: precise guide model and curriculum, free pinned source; #444: sampling score and Pan fidelity/BFNV scope; #439: claw and single-challenge soundness; #443: noise assumptions, search and rounding; #440: oracle constants and exact zero-period count. No unrelated changes or dependencies.
- #437 explicitly retains source-dependent proof gaps (LWE hybrids/NTCF, YZ code/list-recovery, general trap soundness, full Tang/Chia proofs, BFNV finite interpolation implementation, BCG moment proof, Chen oracle proof and general noise fixed point). Independent derivations cover the other stated scoped claims; source verification is not independent proof. Do not treat residuals as resolved.
- #441 blocked: native assistive technology and manual contrast. #7 full canonical metadata validation timeout; #9 logged-out source access and registry reading picks; #429 original paid KSV book. No lesson PASS while relevant required gates remain outstanding.
- The issue #410 acceptance of all children closed is deliberately not satisfied: human/independent review required. Review requested for audit evidence and correction candidates, not final release.

## Reproducible checks

Baseline fresh worktree pinned to main. Repair candidates separately based on the same main; the **combined local candidate** contains exactly their lesson/sim/test/curriculum/reader-link diffs (non-overlapping except distinct rows in references). PRODUCT and audit evidence changes are documentation-only and split per issue. Combined checks are not a claim that CI independently ran each branch.

| Check | Baseline | Combined candidate |
|---|---|---|
| npm test | 3268 pass, 0 fail | 3269 pass, 0 fail |
| npm run build | 345 pages | 345 pages |
| npm run typecheck | zero errors/warnings, 181 hints (sequential retry after concurrent Astro generated-store race) | zero errors/warnings, 181 hints |
| Independent finite cases | 157 settings, 86 malformed/missing/unknown inputs, 10 computed Guess answers | same; exact rotation correction |
| Chromium 158.0.8127.0 / axe 4.14.1 | 80 visits, 240 depth renders, 416 control option changes, 157 complete menu combinations at width 390 | same; zero reported problems, console errors or axe violations in both, manual color contrast incomplete |
| Registry offline structural | 908 sources, 1695 lesson links, 0 problems | same, confirmed |
| Canonical online command | timeout 240s, exit124, no full metadata result | not rerun in full after two reader link replacements; #7 |
| Reader access | 44 URL attempts, 37 HTTP 200 (2 Nature redirects to cookie error), 7 non-200 (5 publisher 403, 2 CWI 503); includes 35 actual reader targets and 9 historical gaps | replaced CWI exact page URLs with arXiv v6 pages 130 and 181, both HTTP 200 and body inspected; publisher responses not interpreted as paywall proof; #9 |

Use `node docs/audits/batch-14-check.mjs` on audited main and the baseline evidence script. Once candidate patches are applied, use `node docs/audits/batch-14-check-candidate.mjs`. Both use independent matrix, exact integer/rational, exhaustive subsets, bisection and phase-root expectations; 9 decimals abs tolerance 5.1e-10, flag/joint 12 decimals 5.1e-13, exact integer/count/forbidden outcomes exact. Readouts and guessed keys checked individually. Browser: `QCE_BROWSER_EXECUTABLE=/path/to/chromium node docs/audits/batch-14-browser.mjs` after build, real preview static pages at 320/390/768/1280 in light and dark, keyboard, focus, reduced motion, controls, reset, math, target size and readouts. Automated evidence cannot certify accessibility. Regression red failure and green success logs for #440 (3 focused tests pass).

Artifacts: [baseline math results](batch-14-evidence/independent-results.txt), [candidate math results](batch-14-evidence/candidate-independent-results.txt), [baseline browser](batch-14-evidence/browser-results.jsonl), [candidate browser](batch-14-evidence/candidate-browser-results.jsonl), [reader access](batch-14-evidence/reader-link-results.txt), [source versions](batch-14-evidence/source-versions.txt), [gate outputs](batch-14-evidence/gates.txt), [red](batch-14-evidence/nff-red.log), [green](batch-14-evidence/nff-green.log).

Review must verify actual proofs, precise theorem statements, repaired branches, full reader access and native/manual checks; invoke existing CI, not a replacement workflow. No self sign-off.


## Re-verification under #519 and #526 (Claude, 2026-12-05)

Candidate: `main` at `f0d29aa`. The first pass ran on `02db55b`; the observer then found two Scope gaps and some precision points, fixed in #530, which changed six lessons. Every gate below was run again on `f0d29aa`. The ledgers above stay as history; each stop report has a dated follow-up, and #31, #32 and #40 also have a dated correction. `main` then moved to `0115dcc`, which adds only batch 15 records and notes in `docs/references.md`; no lesson, script or test changed, so the tests and the offline reference check were run again on the merged branch.

| Issue | Stop | Follow-up | Repairs merged | Verdict |
|---|---|---|---|---|
| #29 | postbqp | [follow-up](stops/postbqp.md) (branch commit `0574592`) | none | PASS (observer) |
| #31 | local-hamiltonian | [follow-up](stops/local-hamiltonian.md) (branch commit `2fdd259`) | #442, #527, #530 | PASS (observer) |
| #33 | supremacy-arguments | [follow-up](stops/supremacy-arguments.md) (branch commit `8f8903f`) | #444, #527, #530 | PASS (observer) |
| #34 | proofs-of-quantumness | [follow-up](stops/proofs-of-quantumness.md) (branch commit `41627ed`) | #439, #530 | PASS (observer) |
| #32 | verification | [follow-up](stops/verification.md) (branch commit `0c57d02`) | #527, #528, #530 (records only) | PASS (observer) |
| #37 | dequantization | [follow-up](stops/dequantization.md) (branch commit `fa84d56`) | #438, #527, #528 | PASS (observer) |
| #36 | noise-limits | [follow-up](stops/noise-limits.md) (branch commit `8b9b3e1`) | #443, #527, #530 (record only) | PASS (observer) |
| #35 | no-fast-forwarding | [follow-up](stops/no-fast-forwarding.md) (branch commit `2167650`) | #440 | PASS (observer) |
| #38 | fine-print | [follow-up](stops/fine-print.md) (branch commit `1d84850`) | #530 | PASS (observer) |
| #40 | proving-advantage | [follow-up](stops/proving-advantage.md) (branch commit `2a37a58`) | #530 | PASS (observer) |

**Repairs and follow-ups merged:** #438–#444 (science corrections), #527 (theorem locations of reported results), #528 (Chia–Lin–Wang as a preprint; Mahadev's LWE regime), #529 (screen readers say "mod"; found by #441), #530 (observer findings: kid-level Scope in local-hamiltonian and proving-advantage; precision fixes in postbqp, supremacy-arguments, proofs-of-quantumness and fine-print), #437 ([residual results](batch-14-residuals.md): each deep result reported under the #526 rule and source-verified, the lessons' own steps proved), #523 (registry links).

**Sources:** [batch 14 source manifest](batch-14-sources.md): 31 references, all fetched logged out with HTTP 200, with version, SHA-256, license and the locations checked; three CC-licensed bodies committed under [sources/410](sources/410/). Full `--links` replay: [#523 record](reference-links-523.md); its 5 environment-blocked links are not used by batch 14. Issues #7 and #9 stay open for the rest of the registry; for batch 14 their purpose is met by the manifest and the #523 replay.

**Gates on `f0d29aa`:**

| Gate | Result |
|---|---|
| npm test | 3277 pass, 0 fail (again after merging `main` at `0115dcc`) |
| Build | 345 pages |
| Type-check (`npm run typecheck`, CI) | pass (CI `check` job on `f0d29aa`: 0 errors, 181 hints) |
| Offline reference check | 912 sources, 1693 lesson links, 0 problems (again after merging `0115dcc`) |
| Full `--links` replay | recorded under #523: 5 environment-blocked links, none used by batch 14; all 31 batch 14 bodies fetched with HTTP 200 ([manifest](batch-14-sources.md)) |
| Independent checks (`batch-14-check-candidate.mjs`) | 157 lab settings, 86 invalid inputs, 10 Guess keys: all pass ([output](batch-14-evidence/independent-results-final.txt)) |
| Browser (`batch-14-browser.mjs`, Chromium 158.0.8127.88, axe 4.14.1) | 80 visits, 240 depth levels, 416 controls, 157 setting combinations: 0 axe violations, 0 console errors, 0 problems ([results](batch-14-evidence/browser-final.jsonl)). Correction, 2026-12-05: the file first committed here came from a stale preview server serving `02db55b`; it was rerun on `f0d29aa` with the same counts and replaced |
| Native screen reader and manual WCAG (#441) | [record](batch-14-accessibility.md): 0 problems after #529 on all ten; rerun on the six lessons #530 changed, on `f0d29aa`: 0 problems. Correction, 2026-12-05: the first rerun read a stale `02db55b` preview and is withdrawn; see the record |

**Not covered:** see the [#441 record](batch-14-accessibility.md) for the accessibility limits (other screen readers and platforms, rules that need a person's judgement). No scientific claim in batch 14 is UNRESOLVED.
