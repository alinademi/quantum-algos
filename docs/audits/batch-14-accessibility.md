# Batch 14 native screen reader and manual WCAG checks (#441), 2026-12-05

Tester: Claude. Observer: Fable sub-agent. All ten batch 14 stops: local-hamiltonian, postbqp, supremacy-arguments, proofs-of-quantumness, verification, dequantization, noise-limits, no-fast-forwarding, fine-print, proving-advantage.

Candidate: branch `issue-441-batch-14-native` at `dcf300f`, which is `main` at `02db55b` plus the harness changes; this record and the result files were added on top. These are scripted checks, run by a program, not a review by a person who uses a screen reader daily.

**Setup.** The batch 13 setup (#432, [batch-13.md](batch-13.md)): a private, local-only Xvfb display, D-Bus session bus and AT-SPI 2.52 registry ([batch-13-native-session.sh](batch-13-native-session.sh)); Orca 48.9 built from the GNOME release tarball; Chromium 158.0.8127.88 with renderer accessibility on; the site served locally by `astro preview`. Evidence is the text Orca's speech generator emitted (SPEECH OUTPUT lines in its debug log), matched to each action by Orca's timestamps. The same scripts ran with `STOPS` set to the ten ids and `KEYS` set to each lesson's Guess answer label, read from the simulators; the batch 14 independent check confirms each key against an independent value.

**What was checked on each stop** ([batch-13-native.mjs](batch-13-native.mjs), fresh browser per stop): page load and summary, no lab result spoken on load; the Tab walk at the default student level until focus leaves the page, each control's accessible name spoken (a stop with no name in the accessibility snapshot cannot fail; its speech is kept); the depth choice by arrow keys; Guess with one wrong and one right choice by keyboard; each lab select changed by keyboard and spoken, then Calculate and Reset with a full "Result:" sentence; reading in Orca browse mode at the engineer level, every word over 3 characters and every identifier, number and word of math text (`mtext`) in every formula spoken on some formula line (operators not checked).

**Results** ([batch-14-native-results.jsonl](batch-14-native-results.jsonl)):

| Check | Result |
|---|---|
| Focus walk | 306/321 in-page Tab stops matched to their accessible names by the script; the other 15 had no name in the snapshot (10 "Show the answer" toggles, 5 Learn more links), and their logged speech gives the toggle and the link title |
| Depth change | 20/20 spoken |
| Guess verdicts | 20/20 spoken ("Not quite. …" and "Right. …") |
| Select changes | 19/19 changed and spoken with the new value |
| Calculate and Reset | 20/20 full "Result: …" sentences (10 after Calculate, 10 after Reset) |
| On load | no lab result spoken |
| Engineer reading | 2 of 1,576 checked words not matched: "França–García-Patrón" and "Atia–Aharonov", two link texts that wrap at the dash onto two browse-mode lines; the logged speech has both halves ("Stilck França–García- link." then "Patrón (2021), Lemma 1 and Proposition 3 link."). 9/9 formulas with every identifier, number and math word |

**Finding, fixed.** P2 FALSE at `27d60bb`, fixed in #529: KaTeX wrote `\bmod` as an operator wrapping the letters m, o, d, which Orca 48.9 skipped, so proofs-of-quantumness read "c = d · (J(x0) ⊕ J(x1)) 2" with no "mod" ([before](batch-14-native-before-529.jsonl)). #529 renders "mod" as math text in all 18 lessons that use `\bmod` or `\pmod`; Orca now reads "… ) mod 2".

**Manual WCAG 2.2 AA checks** ([batch-13-manual.mjs](batch-13-manual.mjs), [batch-14-manual-results.jsonl](batch-14-manual-results.jsonl)). Ten stops at 320, 390, 768 and 1280 px in light and dark (80 visits), Chromium 158.0.8127.88, `prefers-reduced-motion: reduce`. Result: 0 problems.

| Rule | Method | Count |
|---|---|---|
| 1.4.3 text contrast | computed colors over a solid background stack, at each depth level | 18,844 text elements |
| 1.4.3 where the background is unclear | element screenshot (taken once its box is stable) with the text made transparent, worst common background pixel under the text | 1,128 measured, 0 skipped |
| 1.4.11 non-text contrast | select boundaries and the selected depth segment against its track; native Guess radio rings against the background | 232 selects and depth segments; 216 radio rings, 0 moved |
| 2.5.8 target size | 24 × 24 px; or the spacing exception (a 24 px circle on an undersized target meets no other target or circle); or the inline exception (a link inside a sentence that has other text) | 2,872 targets |
| 2.4.7, 2.4.11 focus | an outline or box-shadow present on the focused element at every Tab stop (on the label for the hidden depth radios), not compared with the unfocused state, and not fully covered by fixed or sticky content | 2,576 focus stops |
| Reduced motion (AGENTS.md; WCAG 2.3.3 is AAA) | no running CSS animation and no nonzero transition after interacting | 80 visits |

An earlier run flagged one Guess radio ring (fine-print, 1280 px, dark) at contrast 1.00; the clip had been measured before the page settled. Rendered, the ring is 5.13:1. That run's output was not kept. The ring check now retries when the box moves, as the text check does.

**Not covered.** 1.4.1, 1.4.4, 1.4.12, 1.4.13 and 2.4.3, which need a person's judgement; contrast in hover, focus and disabled states; text inside MathML and SVG; a select's chosen value; focus-ring contrast; motion driven by JavaScript or canvas; other screen readers (NVDA, JAWS, VoiceOver, TalkBack), other platforms and audio. This is a scoped check of one setup, not universal accessibility certification.

## Rerun after #530, 2026-12-05

**Correction, 2026-12-05.** The first rerun below is withdrawn. It did not test the #530 build. An older preview server, left running from #441, still held port 4899, so the scripts read `main` at `02db55b`, before #530. Its numbers prove nothing about #530.

The rerun was redone on `main` at `f0d29aa` (which has #530). All old preview servers were stopped first. One preview ran, from this build. Its page had #530's new supremacy-arguments text ("fraction of anticoncentrated"). The scripts were the stricter #475 versions at `91e748d`: a word in a math `mtext` must be heard whole, an overflowing display equation must scroll with ArrowRight, and an unstable pixel or ring capture is skipped and counted, not measured. The result files were replaced with this run ([native](batch-14-530-native-results.jsonl), [manual](batch-14-530-manual-results.jsonl)).

- Native: 183/193 in-page Tab stops matched to their names (the other 10 had no name in the snapshot: 6 "Show the answer" toggles and 4 Learn more links, spoken with their text); depth 12/12; Guess verdicts 12/12; select changes 12/12; Calculate and Reset 12/12 full "Result:" sentences; 0 of 925 checked words missing; 4/4 formulas; 0 problems.
- Manual (48 visits): 11,132 text elements; 647 pixel-method elements measured, 1 skipped (box not fully inside the viewport), 0 moved; 144 selects and depth segments; 128 radio rings, 0 skipped; 1,744 targets; 1,568 focus stops; these six pages have no display equations, so no scroll check ran; 0 problems.

Withdrawn first rerun, kept as written:

#530 changed six lessons after the run above (local-hamiltonian, proving-advantage, postbqp, supremacy-arguments, proofs-of-quantumness, fine-print). The same native and manual scripts ran again on those six, on the #530 branch build (result files since replaced).

- Native: 183/193 in-page Tab stops matched to their names (the other 10 had no name in the snapshot: 6 "Show the answer" toggles and 4 Learn more links, spoken with their text); depth 12/12; Guess verdicts 12/12; select changes 12/12; Calculate and Reset 12/12 full "Result:" sentences; 0 of 922 checked words missing; 4/4 formulas; 0 problems.
- Manual (48 visits): 11,124 text elements; 643 pixel-method elements measured, 5 skipped (box not fully inside the viewport), 0 moved; 144 selects and depth segments; 128 radio rings; 1,736 targets; 1,560 focus stops; 0 problems.
