# How to prove a useful advantage (#40)

Audited main: `53617f0e5751bc717311773f355cad38493e850a`, checked 2026-12-04 (Vancouver). Issue #410.

**FIX (verification gates only).** No confirmed math, scope or implementation defect. #441 native/manual, full reference checker incomplete.

| Claim ID and location (src/content/stops/proving-advantage.mdx) | Status |
|---|---|
| PA1 L2–6,16,22,28 real meaningful problem, equal quality/input, strongest classical baseline, all cost and amortization | Method definition/source-verified Lanes §II and Hoefler; no fabricated empirical result. |
| PA2 L16,22,28 repeated independent/paired runs and uncertainty, no asymptotic inference | PROVEN bounded model below. Mean five with wide interval includes zero. |
| PA3 L28 Hoeffding 95% radius, bounded independent not necessarily identical, target average expectations | PROVEN derivation below. |
| PA4 L31–end fictional sample, interval/Guess and decimals | PROVEN numerical check 12 settings by bisection inversion of tail and independent bound; no real measurement. Prerequisites built. |

For X in [-10,10], let F(lambda)=ln E exp(lambda X), finite and twice differentiable. F'' is variance in tilted distribution on same bounded interval, <=20²/4 (variance minimized over centers, center at midpoint gives bound). Integrating from 0 twice gives E exp(lambda(X-EX))<=exp(lambda²20²/8). Independent X_i multiply moment bounds; Markov on exp(lambda sum centered), choose lambda=4h/20² for threshold mh, one-sided exponent -2mh²/20², both tails factor2. Solve 2 exp(-2mh²/400)=.05 -> h=20 sqrt(ln40/(2m)). Target (sum EX_i)/m, no identical distribution needed. Clipping to known [-10,10] remains coverage >=.95. Probability statement over repeated independent sample draws, not 95% posterior that fixed parameter is inside after seeing data. Example m=10? Use exact lab settings in independent script; fictional sample mean can be positive while lower endpoint <=0. Width shrinks as inverse sqrt(m), cannot alone establish scaling or real hardware benefit. Paired observations must be independent across pairs and bounded as claimed; common-mode within-pair correlation allowed.
Read 2026-12-04: Lanes et al. *DiVincenzo criteria for useful quantum advantage* arXiv:2506.20658 preprint §II validation and separation criteria (exact paper title/version in fetched body); Hoefler, Häner, Troyer *Disentangling Hype from Practicality: On Realistically Achieving Quantum Advantage*, arXiv:2307.00523. No real benchmark data, no attribution of fictional savings to a device.


**Shared implementation evidence**: original lesson Mdx, matching simulator/test and shared MathLab/Guess inspected. [Batch 14 index](../batch-14.md) links the pinned reproducible check and logs for all 157 settings, 86 invalid inputs, 10 Guess keys, 80 browser visits, 240 depth renders, 416 option changes, 3268 baseline tests, 345-page build and sequential Astro check. Numerical decimals compared at half-last-place tolerance plus small floating tolerance; exact counts/support compared exactly. Browser automated results are not manual/native AT certification. Full reference command timed out (124), offline registry structure passed; source-specific access outcomes in batch evidence. Pre-work observer challenged assumptions; no self sign-off or coverage promotion.
