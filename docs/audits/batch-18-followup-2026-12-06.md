# Batch 18 dated continuation (#414), 2026-12-06 UTC

Main pin fc4ef7e2987f2c49c44f43202b7465c601b72e53. Original pin and all ten ledgers in batch-18.md remain intact. Compared current main to old pin 5d178f4177ded5ec3e49d8d11917341f2ebace3b: all ten MDX and simulator files byte-identical; MathLab.astro and math-lab.ts changed, so reran independent and browser checks. No new independent observer pass claimed. Separate reference branch #504 remains unmerged.

| Stop | Current scoped disposition (not release PASS) | Cases |
|---|---|---:|
| gate-set-tomography #70 | Prior claim ledger stands; current runtime tested. Source reread incomplete. | 15 |
| randomized-benchmarking #72 | Prior conditional model ledger stands; current runtime tested. Source reread incomplete. | 48 |
| certification #71 | Prior trusted-model ledger stands; current runtime tested. Source reread incomplete. | 5 |
| crypto-basics #74 | Prior OTP/authentication ledger stands; current runtime tested. Source reread incomplete. | 4804 |
| teleportation #75 | Prior proof ledger stands. IBM protocol body HTTP403 on new fetch. | 24 |
| superdense #73 | FIX P3 at src/content/stops/superdense.mdx:6,22: established ebit, not mandatory travel of final pair member. [#501 repair and proof](https://github.com/alinademi/quantum-algos/commit/a9e5bbb542a4a3fb0102c877b0d3e61592635af4). Original paper now retrieved HTTP200 PDF pp.2-3, corrections #504 separate 5c320d0021fb3c0d323dbfd13e532900790ec30c (prior scoped observer verified author PDF p.111-112). | 24 |
| quantum-one-time-pad #76 | Prior key and reference-state proof ledger stands; tests rerun. Source reread incomplete. | 12 |
| blind-qc #78 | FIX P2 at src/content/stops/blind-qc.mdx:2,22,28: explicitly required eight-angle grid and correction closure. [#503 proof and repair](https://github.com/alinademi/quantum-algos/commit/1c84342c76997a9c72a1100c08c8f7827fc2c2e0). Local grid/mask and honest measurement equality PROVEN; BFK Theorems 1-3 with stated model SOURCE-VERIFIED under #526. #505 remains separate full gadget/adaptive/quantum I/O independent proof request, not a defect in the reported theorem. | 64 |
| grover-symmetric #77 | FIX P3 docs/curriculum.md:373: unique-key and preimage generic query scope, not collision or actual security guarantee. [#407 repair](https://github.com/alinademi/quantum-algos/commit/e2d1c086824d48cdc16555b7947e0d0da30eafd2). Earlier lesson was already consistent (MDX:26-34,40-60; collision-finding.mdx:23-33). NIST Table 6/8 body, de Wolf §7.2, BHT two-to-one model confirmed. | 210 |
| t1-t2 #79 | Prior ideal decay and reported hardware model ledger stands. Two IBM bodies HTTP403. | 72 |

Candidate reconstruction: apply [patch](batch-18-followup-2026-12-06.patch) to pinned main, not a merge. #504 not applied in combined candidate; its independent previous results are separate. Checked this candidate: npm test 3277/3277; npx astro build 345 pages; original batch-18-check.mjs 5278 cases, all 10 Guess keys, missing/invalid/extra inputs. Functional browser [script](batch-18-functional-browser-2026-12-06.mjs), [results](batch-18-functional-results-2026-12-06.jsonl): 40 visits (10 stops × 320,390,768,1280); all depth controls, menu options, Guess, calculate/reset and crypto text invalid input passed, zero console errors and overflow. Preview used --ignore-lock and stopped. Not a new accessibility run.

No-flag python3 scripts/check-ref.py docs/references.md timed out at 120s, exit124/no output. Source manifest [JSON](batch-18-sources-followup-2026-12-06.json): 52 distinct registry/lesson/earlier proof URLs plus 21 versioned PDF responses; 67 HTTP200, six IBM HTTP403. Metadata/abstract distinguished from PDF body and error hash. Body locations newly read marked explicitly; other bodies downloaded but not newly read in full at original ledger locations, so no new claim certification. Next action: read all remaining bodies at their ledger locations with exact version/license, recover IBM author-hosted copies and check #504 integration. Remaining #505 explicit independent reconstruction request and independent review; exact current candidate has not been merged or approved.

Live link replay and accessibility checks not run. Waiting for the live link replay and accessibility checks (Claude), plus incomplete source reread and metadata checker. No closure, coverage edit or merge.
