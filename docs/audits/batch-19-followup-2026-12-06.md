# Batch 19 dated continuation (#415), 2026-12-06 UTC

Current main fc4ef7e2987f2c49c44f43202b7465c601b72e53 compared to original 10ee8dd14d3e0d76305aea35b7ac527e53d7603a: all 10 lesson/simulator files byte-identical before repairs, shared MathLab.astro/math-lab.ts changed. Existing [ledger](batch-19.md), [proof follow-up](batch-19-proof-reference-followup.md), old observer review and their exact pins preserved. No new independent observer or universal PASS claimed.

| Stop | Current scoped disposition | Valid settings |
|---|---|---:|
| noise-sources #81 | FIX P2 src/content/stops/noise-sources.mdx:77 via previously reviewed #511 2ce0bd8a9b0a5f82bc64cb14717a790d3c863cd9. Sarovar §6.3.1 PDF p.16 newly read: O(n) settings per partition × O(n² log n) partitions; local O(n² log n) settings; not shots. Prior #508 proof retained. | 20 |
| qubit-control #80 | Prior ledger stands; current shared runtime rerun. Source reread incomplete. | 288 |
| readout #83 | Prior ledger stands; current shared runtime rerun. Source reread incomplete. | 21 |
| connectivity #82 | Prior ledger stands; valid and equal-site rejection tested. Source reread incomplete. | 396 |
| neutral-atoms #84 | Prior source/model ledger stands; current runtime tested. Source reread incomplete. | 10 |
| photonic #87 | Prior #506 KLM proof scoped observer PASS, not device threshold. Source reread incomplete. | 175 |
| annealing #85 | Prior #434 adiabatic slice proven; other models #520/#521 separate. Source reread incomplete. | 6859 |
| nisq #86 | Prior model/empirical ledger stands; direct IBM source fails. | 80 |
| error-mitigation #88 | FIX P1 at former :54 and budget labels/Guess via #401 5a0f3b6551953d93d5b4fe8f1f2535bc8bdf56ce; Takagi Eq.9 p.6 and Quek Thm1 p.3 read again. FIX P2 at :3,6,16,18,26,40 #507 d38661a798e1ff3de012ead7226db9d28c014a78: allow encoded parity detection, ZNE can worsen. Cai v3 pp.13,25 read. #507 is stacked on same-paragraph #401, not merged. Prior #509 proof retained. | 30 |
| classical-codes #90 | Prior codebook proof stands; current runtime exhaustive errors/codeword settings tested. Source reread incomplete. | 68096 |

Candidate reconstruction [patch](batch-19-followup-2026-12-06.patch): applied existing #401 and #511 **application** patches plus #507 scope patch on current main. #401/#511 registry/docs changes remain separate, not included; no branch merge. npm test 3277/3277, npx astro build 345 pages, original batch-19-check.mjs 75975 valid settings, 36 equal-site invalids, parser/contract rejections and all 10 independent Guess keys. [Functional browser](batch-19-functional-browser-2026-12-06.mjs), [results](batch-19-functional-results-2026-12-06.jsonl): 40 visits at 320/390/768/1280, all levels, menu control changes, valid/invalid free input, Guess, calculate/reset. No overflow or console errors. Preview used --ignore-lock and stopped. This is not a new accessibility check.

[Source manifest](batch-19-sources-followup-2026-12-06.json): 55 scoped original/current URL entries plus 33 versioned PDF responses; 83 HTTP200, four IBM403 (including registry base), one PMC203 (prior logged-out browser body available, direct fresh body not established). New source checks explicitly tagged. Remaining bodies not all newly read; historical primary-body/metadata evidence preserved, not recertified. Exact manuscript versions and licenses where established; error-page hashes are not source hashes.

No-flag python3 scripts/check-ref.py docs/references.md timed out after 120s exit124; no output. Next: integrate reference changes without overwriting newer registry rows, complete body reread/license manifest, resolve the IBM/PMC exact access and metadata command. Live link replay and accessibility checks not run. Waiting for the live link replay and accessibility checks (Claude), plus fresh source reread and metadata timeout. No closure, merge or coverage edits.
