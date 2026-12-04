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
