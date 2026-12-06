# Batch 15 native screen reader and manual WCAG checks (#475), 2026-12-05

Tester: Claude. Observer: Fable sub-agent. All ten batch 15 stops: no-go-theorems, hypothesis-testing, shannon-entropy, von-neumann-entropy, entropy-family, strong-subadditivity, data-processing, one-shot-entropies, entropic-uncertainty, open-systems.

Candidate: branch `issue-475-batch-15-native`, which is `main` at `c93452b` (every batch 15 repair merged) plus the harness changes below; this record and the result files were added on top. These are scripted checks, run by a program, not a review by a person who uses a screen reader daily.

**Setup.** The batch 13 setup (#432, [batch-13.md](batch-13.md)): a private, local-only Xvfb display, D-Bus session bus and AT-SPI 2.52 registry ([batch-13-native-session.sh](batch-13-native-session.sh)); Orca 48.9 built from the GNOME release tarball; Chromium 158.0.8127.88 with renderer accessibility on; the site served locally by `astro preview`. Evidence is the text Orca's speech generator emitted (SPEECH OUTPUT lines in its debug log), matched to each action by Orca's timestamps. The same scripts ran with `STOPS` set to the ten ids and `KEYS` set to each lesson's Guess answer label, read from the simulators; the batch 15 independent check (`docs/audits/batch-15-check.mjs`, on #411's branch `issue-411-batch-15-audit`, not yet on `main`) confirms each key against an independent value.

**What was checked on each stop** ([batch-13-native.mjs](batch-13-native.mjs), fresh browser per stop): page load and summary, no lab result spoken on load; the Tab walk at the default student level until focus leaves the page, each control's accessible name spoken (a stop with no name in the accessibility snapshot cannot fail; its speech is kept); the depth choice by arrow keys; Guess with one wrong and one right choice by keyboard; each lab select changed by keyboard and spoken, then Calculate and Reset with a full "Result:" sentence; reading in Orca browse mode at the engineer level, every word over 3 characters and every identifier, number and word of math text (`mtext`) in every formula spoken on some formula line (operators not checked).

**Results** ([batch-15-native-results.jsonl](batch-15-native-results.jsonl)):

| Check | Result |
|---|---|
| Focus walk | 279/298 in-page Tab stops matched to their accessible names by the script; the other 19 had no name in the snapshot (10 "Show the answer" toggles, 2 "+ 3 more" toggles, 6 links, 1 Guess radio), and their logged speech gives each name |
| Depth change | 20/20 spoken |
| Guess verdicts | 20/20 spoken ("Not quite. …" and "Right. …") |
| Select changes | 15/15 changed and spoken with the new value |
| Calculate and Reset | 20/20 full "Result: …" sentences (10 after Calculate, 10 after Reset) |
| On load | no lab result spoken |
| Engineer reading | 0 of 1,148 checked words missing |
| Formulas | 92/92: every identifier and number heard, and every math word heard whole |

**Findings.** None. The native run and the manual run found 0 problems on all ten stops.

**Harness changes for this batch** (commits `1470165`, `91e748d` and `6c26427` on this branch):
- Native: a word in math text (`mtext`, such as "mod" or "min") must be heard as a whole word. Before, a word spoken letter by letter also passed. Identifiers (`mi`) may still be read letter by letter.
- Manual, 2.1.1 keyboard: at each level, every overflowing display equation (the "Scrollable equation" stop) is focused, ArrowRight is pressed five times, and after 400 ms its scroll position must have grown. Keyboard scrolling is animated, so an earlier check without the wait read the old position.
- Manual, robustness: a pixel screenshot that times out is skipped and counted, not left to crash the run; a radio ring whose box keeps moving or leaves the viewport after three tries is skipped and counted, not measured.
- Manual, pixel method (`6c26427`): closed `<details>` are opened for the pixel pass; all page text is made transparent, not only the element's own; and only pixels under the element's own text are sampled, not its whole box. Before, the box of a wrapped link, or of a list item that holds links, covered other text, which was then read as background.

**Stale server, first run withdrawn.** The first run of these scripts on batch 15 read an older preview server left running from #441 (serving `main` at `02db55b`), not this branch. Its output was not kept. All preview servers were stopped; the run above used one preview, from this branch's build, and its one-shot-entropies page was checked for the #473 text ("Renes and Renner") first. Batch 15 lesson files are the same on `main` at `a70a583` (since `c93452b`, only six batch 14 lessons changed, in #530).

**Manual WCAG 2.2 AA checks** ([batch-13-manual.mjs](batch-13-manual.mjs), [batch-15-manual-results.jsonl](batch-15-manual-results.jsonl)). Ten stops at 320, 390, 768 and 1280 px in light and dark (80 visits), Chromium 158.0.8127.88, `prefers-reduced-motion: reduce`. Result: 0 problems.

| Rule | Method | Count |
|---|---|---|
| 1.4.3 text contrast | computed colors over a solid background stack, at each depth level | 20,692 text elements |
| 1.4.3 where the background is unclear | closed `<details>` opened, all page text made transparent, element screenshot (taken once its box is stable), worst common pixel under the element's own text | 1,354 measured; 14 skipped (box not fully inside the 900 px viewport when measured), 0 moved |
| 1.4.11 non-text contrast | select boundaries and the selected depth segment against its track; native Guess radio rings against the background | 200 selects and depth segments; 208 radio rings, 0 skipped |
| 2.5.8 target size | 24 × 24 px; or the spacing exception (a 24 px circle on an undersized target meets no other target or circle); or the inline exception (a link inside a sentence that has other text) | 2,672 targets |
| 2.4.7, 2.4.11 focus | an outline or box-shadow present on the focused element at every Tab stop (on the label for the hidden depth radios), not compared with the unfocused state, and not fully covered by fixed or sticky content | 2,102 focus stops |
| 2.1.1 keyboard | each overflowing display equation focused, ArrowRight pressed five times, its scroll position grown after 400 ms | 36 equation checks (shannon-entropy 6, von-neumann-entropy 10, entropy-family 4, strong-subadditivity 4, one-shot-entropies 10, open-systems 2) |
| Reduced motion (AGENTS.md; WCAG 2.3.3 is AAA) | no running CSS animation and no nonzero transition after interacting | 80 visits |

The 14 skips come from timing, not size: the same stop and width skips in one theme and not the other (for example no-go-theorems at 390 px, dark only). On every stop, measured plus skipped is the same at all four widths, and every stop and theme has widths with 0 skipped.

An earlier full manual run on this build, with `91e748d`, skipped 245 pixel-method elements: the text inside the closed "N more" lists on von-neumann-entropy and entropy-family, which is not painted while closed. With the lists opened, the old method gave a false 1.00 on some of them, for the box reason above. `6c26427` fixes both. As a check that it still finds real failures, a test copy set those links to #c4c4c4 on the light theme; the pixel method flagged each at 1.56:1. The run above uses `6c26427`; it replaced the earlier run. Text inside closed `<details>` (Guess answers, "N more" lists) still has layout boxes while closed (checked in Chromium 158 on von-neumann-entropy), so the computed-color check above covers it too. In batches 13 and 14 the old method could only report too low a contrast, never too high, because it sampled a superset of the pixels; those runs found 0 problems, so they stand.

**Not covered.** The native run does not open closed `<details>`: Orca did not walk the 6 links inside the two closed "+ 3 more" lists (von-neumann-entropy 3, entropy-family 3) and did not read the Guess "Show the answer" text. 1.4.1, 1.4.4, 1.4.12, 1.4.13 and 2.4.3, which need a person's judgement; contrast in hover, focus and disabled states; text inside MathML and SVG; a select's chosen value; focus-ring contrast; motion driven by JavaScript or canvas; other screen readers (NVDA, JAWS, VoiceOver, TalkBack), other platforms and audio. This is a scoped check of one setup, not universal accessibility certification.
