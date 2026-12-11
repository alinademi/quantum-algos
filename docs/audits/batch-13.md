# Batch 13: candidate evidence for review

[Batch #409](https://github.com/alinademi/quantum-algos/issues/409), audited by GPT on 2026-12-04 against [53617f0e5751bc717311773f355cad38493e850a](https://github.com/alinademi/quantum-algos/commit/53617f0e5751bc717311773f355cad38493e850a). Every report below is a pinned candidate, not an independent review verdict. No issue is to be closed or merged before independent review, and the coverage inventory stays queued.

| Stop | Issue | Pinned evidence | Disposition |
|---|---|---|---|
| bbbv | [#21](https://github.com/alinademi/quantum-algos/issues/21) | [Report](https://github.com/alinademi/quantum-algos/blob/10e7a480f1a56f4c4033930860038dcfc0787a0b/docs/audits/stops/bbbv.md) | Core proof; shared release gates |
| polynomial-method | [#22](https://github.com/alinademi/quantum-algos/issues/22) | [Report](https://github.com/alinademi/quantum-algos/blob/7ff55054e2af4a3b910a7d7935a4eb1b21cb9b85/docs/audits/stops/polynomial-method.md) | FIX #426; parity proven; optional separation proof outstanding |
| adversary-method | [#20](https://github.com/alinademi/quantum-algos/issues/20) | [Report](https://github.com/alinademi/quantum-algos/blob/a4ed06de2db149ab9c8770fffafef00b1fe9fdf8/docs/audits/stops/adversary-method.md) | FIX #431; signed adversary proven |
| speedup-needs-structure | [#25](https://github.com/alinademi/quantum-algos/issues/25) | [Report](https://github.com/alinademi/quantum-algos/blob/db809f6df235f9834dcdccf7098aba2d22555724/docs/audits/stops/speedup-needs-structure.md) | Primary theorem proven; pointer tightness #433 |
| oracle-separations | [#23](https://github.com/alinademi/quantum-algos/issues/23) | [Report](https://github.com/alinademi/quantum-algos/blob/fffb9dd36684993bb3e0e7138f4ba751714c4b48/docs/audits/stops/oracle-separations.md) | RFS and Raz–Tal proof #430 |
| forrelation | [#24](https://github.com/alinademi/quantum-algos/issues/24) | [Report](https://github.com/alinademi/quantum-algos/blob/fc172fefe5af025bb4d01483643db5fc952734a4/docs/audits/stops/forrelation.md) | FIX #435; PH proof #430 |
| model-equivalence | [#28](https://github.com/alinademi/quantum-algos/issues/28) | [Report](https://github.com/alinademi/quantum-algos/blob/eab913af237500e09a2364b55cc7f167ef443dba/docs/audits/stops/model-equivalence.md) | AQC, walks and topological proof #434 |
| bqp-complete | [#26](https://github.com/alinademi/quantum-algos/issues/26) | [Report](https://github.com/alinademi/quantum-algos/blob/fc27d5d7c99d35c2bb6cf7e839e4ba9aea33d45c/docs/audits/stops/bqp-complete.md) | FIX #427; Jones/spectral sampling proof #434 |
| dqc1 | [#27](https://github.com/alinademi/quantum-algos/issues/27) | [Report](https://github.com/alinademi/quantum-algos/blob/09f6e3fa6697ff287a14c564dc3e944a04f1c577/docs/audits/stops/dqc1.md) | FIX #428; all numerical settings proven |
| qma | [#30](https://github.com/alinademi/quantum-algos/issues/30) | [Report](https://github.com/alinademi/quantum-algos/blob/689741bc96607ce0c65d8317000f147f5c5f4614/docs/audits/stops/qma.md) | Mathematics verified; historical source #429 |

## Reproducible shared evidence

- `node docs/audits/batch-13-check.mjs` checks all 108 settings, all output rows, 82 rejected inputs and 10 independently expected Guess keys on the pinned source tree.
- Baseline `npm test`: 3268 passed; build: 345 pages; typecheck: 801 files, 0 errors/warnings, 181 hints.
- `batch-13-browser.mjs` and `batch-13-browser-results.jsonl`: 80 Chromium visits, 240 depth renders, 144 control changes, no observed overflow, console errors or automated axe violations. Manual color-contrast and native AT are not certified (#432). Browser runner requires Playwright, axe-core and an accessible Chromium binary; see script environment variables. Run with the built site available.
- `batch-13-link-results.txt`: 45 scoped reader links, 41 HTTP 200, four 406/503; alternate source bodies checked. Canonical reference checker invoked but no completed result, so #7 and #9 remain open.
- All proof reconstructions and their limits are documented in the stop reports; source-body verification is not an independent proof. See #429, #430, #433, #434 for remaining proof/historical gates. Five concrete repairs #426, #427, #428, #431, #435 are separate branches/issues. Review the reports and separate fixes before merging or certifying any stop. This batch is offered for review, not closure; its child completion gate is outstanding.

## Personal remediation candidates, not merged

| Issue | Candidate commit | Change |
|---|---|---|
| [#426](https://github.com/alinademi/quantum-algos/issues/426) | [e3f7b21c1843](https://github.com/alinademi/quantum-algos/commit/e3f7b21c18430195e529858b80951ac594923ce7) | Parity approximation rationale and optional overstated ABK relation removed (preserved in original audit). |
| [#427](https://github.com/alinademi/quantum-algos/issues/427) | [b60b19f3395a](https://github.com/alinademi/quantum-algos/commit/b60b19f3395a53f77faa71f271ad3782885bee0d) | Decision vs sampling/estimation reduction, explicit four-local promise decision, precise Jones normalization. |
| [#428](https://github.com/alinademi/quantum-algos/issues/428) | [2f0781987827](https://github.com/alinademi/quantum-algos/commit/2f0781987827176879b2b7f416717780394d7107) | Dimension-normalized real/imaginary trace labels and failing-then-passing regression. |
| [#431](https://github.com/alinademi/quantum-algos/issues/431) | [b88530355017](https://github.com/alinademi/quantum-algos/commit/b88530355017baf125fee516420101affb5cc6c2) | Boolean nonconstant restriction, zero constant-case bound and span-program witness explanation. |
| [#435](https://github.com/alinademi/quantum-algos/issues/435) | [328ca14901cd](https://github.com/alinademi/quantum-algos/commit/328ca14901cd256717f03d354440404d9ea35126) | One-query acceptance-probability estimation, combined oracle and repeats. |

All five were implemented and pushed by GPT on their own issue branches. Verified the remote source blob hashes against the combined local test tree. For #428, the new expected normalized trace labels failed on the original source and passed after the correction. A new test establishes raw trace 2 vs normalized trace 0.5 for the four-dimensional case. Focused tests: 11/11. Combined candidate: 3269/3269 full tests, 345-page build (rerun after final wording changes), typecheck 0 errors, 0 warnings, 181 pre-existing hints. Independent check repeated all 108 settings, 82 rejected inputs and 10 Guess keys. Final corrected build visited in Chromium 158 / axe 4.14.1: 80 visits, 240 level renders, 144 control changes, zero automated axe/console/overflow problems. All eight DQC1 visits also explicitly checked the two corrected readout labels, 0.500000000 and absence of ambiguous raw labels. [Raw candidate results](batch-13-repair-browser-results.jsonl).

Reproduce on a temporary checkout of the pinned revision: copy only the exact changed source files from the five candidate commits, then copy the shared baseline scripts into docs/audits and apply [the two small candidate test adaptations](batch-13-repair-checks.patch) to those scripts. Run npm test, npm run build, npm run typecheck, the independent script and browser script (set QCE_BROWSER_EXECUTABLE). These are combined candidate source checks, not separate branch CI. Each branch must be independently reviewed and its applicable checks verified before any merge. PRODUCT updates are included individually on the five branches.

Offline reference structural validation on the combined candidate: 908 sources, 1692 lesson links, zero issues. Full remote metadata checker has no completed result and the four direct access failures remain (#7/#9); no reference PASS. Native AT and manual contrast remain blocked (#432); historical KSV original access is blocked (#429). IP=PSPACE is reconstructed in #23 and awaits review; #430 retains RFS and Tal Fourier-growth proof. #433 retains pointer tightness, #434 retains AQC, scattering, braid and Jones/LHES/PES proof details. No unproved theorem is certified. The optional ABK claim was removed rather than widened or passed on.

Owner requested review before closure. All 10 reports and five concrete repairs are separate candidates. Batch bookkeeping is ready for review of this evidence, not its closing acceptance criterion; child tickets remain open awaiting independent review. No coverage record promoted, no main merge or PR.

## Independent review, 2026-12-05

Reviewer: Claude. Observer: Fable sub-agent. Verdicts are on each issue.

- All 10 stop reports: PASS. Key derivations were rechecked independently (BBBV hybrid bound, parity coefficients, adversary progress bound, D = O(Q⁴) via block sensitivity and spectral sensitivity, Simon rank and collision counts, Forrelation one-query test and E Φ ≥ 2/π, DQC1 reflection trace, clock transfer, Marriott–Watrous matching probability).
- Reproduced `node docs/audits/batch-13-check.mjs` on this branch: 108 settings, 82 invalid inputs, 10 Guess keys.
- Repairs: #426, #428, #431, #435 PASS. #427 failed review on three wording points, was fixed by Claude and passed.
- Not rechecked by the reviewer: the browser and link result files. They remain GPT's recorded evidence.
- Non-blocking: the reports label their proofs P1 to P6, which reuses the severity names P1 to P3 from AGENTS.md.
- Still open: #429, #430, #432, #433, #434. Entries in `coverage.json` stay queued; promoting them to reviewed is separate work.

## Stricter review (#512), 2026-12-05

Reviewer: Claude. Observer: Fable sub-agent. Reviewed against `main` at `10ee8dd` with the checks added during the batch 01 to 12 reviews (#445 to #468): an everyday kid picture with an explicit break, every Scope item at kid, student and engineer level, and lab badges.

Stops: bbbv, polynomial-method, adversary-method, speedup-needs-structure, oracle-separations, forrelation, model-equivalence, bqp-complete, dqc1, qma.

- Rechecked each worked value: the one-query change 2√pᵢ, 1 and ½ for uniform 4 and 16 items; x₁ + x₂ − 2x₁x₂ and degree at most 2T after T queries; the OR star norm 2 against 1 per query; five exact classical calls for Deutsch-Jozsa on eight values and the two-call miss chance 3/7; Simon full-rank chance Π(1 − 2⁻ᵏ) ≈ 0.29 for seven samples at n = 8; f = (1, 1, 1, −1) equal to its normalized Hadamard transform, with match 1 for g = f and 0 after flipping two signs; the measurement gadget giving H|+⟩ = |0⟩ after the X correction; RY(120°) acceptance ¾; Tr(U)/4 = ½ and X = +1 chance ¾ for diag(1, 1, 1, −1); Bell witness acceptance 1 against ½ for |00⟩.
- All 10 kid levels already give an everyday picture and say where it breaks. All lab badges match their labs.
- Found two Scope gaps, fixed on this branch:
  - P2 `oracle-separations.mdx` (kid): the Scope names recursive Fourier sampling; the kid level did not. It now adds "and so does a box built from puzzles nested inside puzzles (recursive Fourier sampling)".
  - P2 `polynomial-method.mdx` (student): the Scope's general bound, parity needs n/2 queries, appeared only as the four-bit example. It now adds "In general n-bit parity needs degree n, so at least n/2 queries, rounded up."
- Fable observer's optional P3, applied: `forrelation.mdx` (kid) said "a fixed small number of calls" where the Scope says one query; it now says "one call per try, repeated a fixed small number of times".
- `docs/audits/batch-13-check.mjs` failed on `main`: #428 renamed the dqc1 readouts to "Real normalized trace" and "Imaginary normalized trace", but the script still expected the old labels. Updated both labels; it again reports 108 settings, 82 invalid inputs and 10 Guess keys.
- All 10 Guess answers match their questions. `npm test` 3,269 passed, 0 failed; `npx astro build` 345 pages; both built pages show the new text. No em dashes in the 10 lessons.
- Verdict: PASS for the scoped science of these 10 stops after the fixes. Not rechecked: browser, manual accessibility and reader links. The open proof tickets #430, #433 and #434 are separate.

## Proof follow-up (#430), 2026-12-05

Reviewer: Claude. Observer: Fable sub-agent. Recorded in [the oracle-separations report](stops/oracle-separations.md#proof-follow-up-for-430-2026-12-05): the recursive Fourier sampling lower bound is PROVEN for any adaptive probabilistic machine, including the conditional-uniformity step Bernstein–Vazirani state without proof; the Raz–Tal distributional theorem is PROVEN by Wu's route given Tal 2017 Theorem 37, which is imported; the oracle A with BQPᴬ not in PHᴬ is PROVEN from it; P6 (IP = PSPACE) passes independent review. Still UNRESOLVED: the exact statement and location of Raz–Tal Theorem 7.4, whose primary body this runner could not retrieve (#9). No lesson change.

## Proof follow-up (#433), 2026-12-05

Reviewer: Claude. Observer: Fable sub-agent. Recorded in [the speedup-needs-structure report](stops/speedup-needs-structure.md#proof-follow-up-for-433-2026-12-05): the pointer-function bounds D(f_{2m,m}) > m² and Q = Õ(√n + √m) are PROVEN, and with the Booleanization, D = Ω̃(Q⁴), so the quartic bound is tight up to polylogarithmic factors. Citation correction: the corollary is Corollary 7 in arXiv:1506.04719v3, not Corollary 6. No lesson change.

## Proof follow-up (#434), 2026-12-05

Reviewer: Claude. Observer: Fable sub-agent. Recorded in [model-equivalence-434.md](proofs/model-equivalence-434.md), with pointers in the [model-equivalence](stops/model-equivalence.md#proof-follow-up-for-434-2026-12-05) and [bqp-complete](stops/bqp-complete.md#proof-follow-up-for-434-2026-12-05) reports. Walk widgets, braid universality and simulation at k = 5, AJL plat normalization and hardness, and Wocjan–Zhang hardness are PROVEN. Two items stay UNRESOLVED with follow-up issues: the Childs wavepacket error bound and LHES membership under its literal definition ([#520](https://github.com/alinademi/quantum-algos/issues/520), [#521](https://github.com/alinademi/quantum-algos/issues/521)). GPT's adiabatic slice is in [batch-19-adiabatic.md](proofs/batch-19-adiabatic.md).

## Native screen reader and manual WCAG checks (#432), 2026-12-05

Tester: Claude. Observer: Fable sub-agent. All ten batch 13 stops: bbbv, polynomial-method, adversary-method, speedup-needs-structure, oracle-separations, forrelation, model-equivalence, bqp-complete, dqc1, qma.

Candidate: branch `issue-432-batch-13-native` at `1e6520a`, which is `main` at `a90d8cc` (with #429 and #524) plus these audit files. These are scripted checks, run by a program, not a review by a person who uses a screen reader daily.

**Setup.** A private, local-only session in the cloud container (Ubuntu 24.04): Xvfb display with no TCP, a private D-Bus session bus and the AT-SPI 2.52 registry ([batch-13-native-session.sh](batch-13-native-session.sh)). Screen reader: Orca 48.9, built from the GNOME release tarball (SHA-256 checked against GNOME's published sum) and run with the system Python 3.12. Browsers: Chromium 158.0.8127.88 with renderer accessibility on, and Firefox ESR 153.8.0esr from Mozilla's signed apt repository. The site was served locally by `astro preview`. Evidence is the text Orca's speech generator actually emitted (its SPEECH OUTPUT log lines), matched to each action by Orca's timestamps. There was no audio, so this checks what Orca says, not how a voice sounds.

**What was checked on each stop** in Chromium ([batch-13-native.mjs](batch-13-native.mjs), fresh browser per stop):
1. Page load: title and page summary spoken; no lab result spoken on load.
2. Keyboard focus walk at the default student level: focus the page's first stop, then Tab until focus leaves the page. At each stop the control's accessible name must be spoken. A stop with no name in the accessibility snapshot cannot fail this check; its speech is kept in the results.
3. The depth choice by arrow keys: the new level is spoken as selected.
4. Guess with one wrong and one right choice, keyboard only: the verdict is spoken.
5. Lab: each select changed by keyboard (ArrowDown, or ArrowUp at the end of the list), the value is confirmed changed and spoken; then Calculate and Reset (result spoken).
6. Reading in Orca browse mode at the engineer level, line by line: every word over 3 characters in the panel is spoken, and every identifier and number inside every formula is spoken on some formula line of the page. Operators are not checked, and a token is not tied to its own formula.

**Results** ([batch-13-native-results.jsonl](batch-13-native-results.jsonl)):

| Check | Result |
|---|---|
| Focus walk | 300/316 in-page Tab stops matched to their accessible names by the script; the other 16 had no name in the snapshot (10 "Show the answer" toggles, 6 Learn more links), and their logged speech, read by hand, gives the toggle and the link title |
| Depth change | 20/20 spoken |
| Guess verdicts | 20/20 spoken ("Not quite. …" and "Right. …") |
| Select changes | 18/18 changed and spoken with the new value |
| Calculate and Reset | 20/20 full "Result: …" sentences (10 after Calculate, 10 after Reset) |
| On load | no lab result spoken |
| Engineer reading | 0 of 1,242 checked words missing; 30/30 formulas with every identifier and number |

**Firefox.** With Orca 48.9, Firefox ESR reads the control page [batch-13-math-control.html](batch-13-math-control.html), and the whole bbbv engineer level on `main` at `d5b9bac` (bbbv unchanged since), in full, for example "O, subscript i, = I minus 2 x" and "fraction start, a over b" ([batch-13-math-speech.txt](batch-13-math-speech.txt), sections 1 and 5). Only bbbv was read in Firefox.

**Findings, all fixed or explained:**
- **P2 FALSE, fixed in #524.** Before the fix ([batch-13-native-before-524.jsonl](batch-13-native-before-524.jsonl)), the shared math lab's result list was an atomic live region whose rows were replaced at once. With Orca 48.9, Calculate spoke only one fragment ("Precision", "9", "X") on 9 of 10 stops, and full readings ran labels and values together ("probability0.428571429"). #524 announces one plain sentence through a separate status line, only after Calculate or Reset. Checked on all 147 math-lab pages and natively on all 10 stops.
- **P3 FALSE, fixed in #429.** Orca read qma.mdx:28 as "E=yes=… E=no=0", a garbled subscript that sighted readers saw too. It now reads E_yes and E_no. That speech was not kept as a file; see #429.
- **Not a site defect.** Ubuntu's packaged Orca 46.1 fails on the hand-written control page too ([batch-13-math-speech.txt](batch-13-math-speech.txt), sections 3 and 4). In Firefox it drops identifiers and numbers ("subscript. minus. end one."). In Chromium it reads plain MathML in part (it misses "=" and "2"), and says nothing for MathML wrapped in `<semantics>`, which is how KaTeX writes it. Orca 48.9 reads the same page in full in both browsers (sections 1 and 2), so the gap is in Orca 46.1.

**Manual WCAG 2.2 AA checks** ([batch-13-manual.mjs](batch-13-manual.mjs), [batch-13-manual-results.jsonl](batch-13-manual-results.jsonl)). Ten stops at 320, 390, 768 and 1280 px in light and dark (80 visits), Chromium 158, `prefers-reduced-motion: reduce`. Result: 0 problems.

| Rule | Method | Count |
|---|---|---|
| 1.4.3 text contrast | computed colors over a solid background stack, at each depth level | 18,620 text elements |
| 1.4.3 where the background is unclear | element screenshot (taken once its box is stable) with the text made transparent, worst common background pixel under the text | 1,078 measured; 2 skipped (box not fully inside the viewport) |
| 1.4.11 non-text contrast | select boundaries, the selected depth segment against its track, native Guess radio rings | 224 selects and depth segments measured; radio rings checked but not counted |
| 2.5.8 target size | 24 × 24 px; or the spacing exception (a 24 px circle on an undersized target meets no other target or circle); or the inline exception (a link inside a sentence that has other text) | 2,864 targets |
| 2.4.7, 2.4.11 focus | an outline or box-shadow present on the focused element at every Tab stop (on the label for the hidden depth radios), not compared with the unfocused state, and not fully covered by fixed or sticky content | 2,552 focus stops |
| Reduced motion (AGENTS.md; WCAG 2.3.3 is AAA) | no running CSS animation and no nonzero transition after interacting | 80 visits |

Text buttons are identified by their text, so 1.4.11 is not applied to their borders. An earlier run flagged 9 "This stop" and "Learn first" labels at contrast near 1.0; the page had shifted between measuring the box and the screenshot, so the shot showed the dark button below. Taking the element's own screenshot once its box is stable removed them, and no box moved in the recorded run.

**Not covered.** 1.4.1 (use of color), 1.4.4 (resize text), 1.4.12 (text spacing), 1.4.13 (content on hover or focus) and 2.4.3 (focus order), which need a person's judgement; contrast in hover, focus and disabled states; text inside MathML and SVG; the text of a select's chosen value; the contrast of focus rings; motion driven by JavaScript or canvas. Also other screen readers (NVDA, JAWS, VoiceOver, TalkBack) and other platforms, and audio. This is a scoped check of one setup, not universal accessibility certification.

## Dated primary-source follow-up, 2026-12-06 (#543)

Candidate production commit [1c4d760dc40dc825e889d683f7085a3d02c84848](https://github.com/alinademi/quantum-algos/commit/1c4d760dc40dc825e889d683f7085a3d02c84848), parent fc4ef7e2987f2c49c44f43202b7465c601b72e53. A new focused issue records the previously unresolved primary bodies from #430; the closed historical issue and old ledger are left intact. [Source manifest and claim ledger](batch-13-sources-543-2026-12-06.md) records two HTTP 200 primary PDFs, exact versions, SHA-256 hashes, licenses, pages, and both failed old alternatives. The imported bound is source-verified under #526, with the independent F2/F3 derivation's depth-one and constant clarified.

| Stop | Finding and disposition |
|---|---|
| oracle-separations | FIX P2: `docs/references.md:86,1630` and `src/content/stops/oracle-separations.mdx:28` replace the failed ECCC reader link with the STOC 2019 Appendix A proof and name Corollary 1.5. No changes to the lab or established finite mathematics. |
| forrelation | FIX P2: `docs/references.md:86,1633` and `src/content/stops/forrelation.mdx:28` cite Theorem 1.1 and Corollary 1.5 and distinguish the different sign distribution. No changes to the lab or fixed-gap claim. |

Actual check results on this candidate (no live external links followed by the browser):

- `npm test`: 3277 passed, 0 failed; `npx astro build`: 345 pages; `npx astro check`: 815 files, 0 errors, 0 warnings, 183 hints.
- `node docs/audits/batch-13-check.mjs`: 108 independent settings, 82 invalid inputs, 10 Guess keys, all passed. Includes all 20 oracle-separations and 6 forrelation settings.
- `node docs/audits/batch-13-543-browser.mjs`: Chromium 158.0.8127.0, 16 real page visits (two stops, four widths 320/390/768/1280, both light/dark), 48 level renders, 208 full legal lab combinations, both correct/incorrect Guess outcomes and Reset each visit; new inline and Learn more URLs in DOM, no obsolete ECCC link, zero console errors or page overflow. Preview used `--ignore-lock` and was stopped. [Actual output](batch-13-543-browser-results.txt).
- `python3 scripts/check-ref.py docs/references.md` (without `--links`): 180-second timeout, exit 124, no checker output. The two individual DOI metadata checks returned DNS failures, not a pass.
- Separate offline structural subset of the canonical checker (`check_picks`, `check_lesson_links`, `check_inline_arxiv_sources` with link opening disabled): 914 registered sources, 1695 lesson links, 0 structural problems. This is not a metadata pass.
- Not run: live replay `python3 scripts/check-ref.py docs/references.md --links`; accessibility checks (axe, native screen reader, keyboard and contrast). Waiting for the live link replay and accessibility checks (Claude). Still blocked on checker completion and full batch certification; no claim of whole-lesson or batch PASS.
