# Issue #402: ZNE node spacing, bias and variance

**Scope and pin.** [#402](https://github.com/alinademi/quantum-algos/issues/402), base `e24f5519488a19fcd658e03c8bdec809c78f001a`, historical pin `51bb730fb68588d5b4d268667ccbdcfc6d05e6f9`, historical F01 in [adversarial audit](../../adversarial-science-audit-2026-11-30.md), cross-lesson finding #326, broader per-stop audit #114. Curriculum row `zne` needs `error-mitigation`. This repair covers the incorrect monotonicity claim across the answer, kid/student/engineer levels, and the cost summary, not a fresh certification of the entire lesson. The simulator and its fixed nodes remain unchanged. F02 (finite-shot nonlinear ratio protocol) is separate and is not certified here.

**Pre-work observer:** independent reconstruction of the four coefficient norms, two biases and two actual variance numerators; advised distinguishing fixed positive distinct nodes, controlled small-noise expansion, independent shots and per-scale versus total shot count. Temme's expansion and Cai's different sampling-overhead convention were checked before editing.

## Proof and counterexamples

Let `L_j(x)=\prod_{k\ne j}(x-c_k)/(c_j-c_k)` be the Lagrange basis at distinct fixed positive nodes. For any polynomial `p` of degree less than `m`, `p(x)-\sum_jp(c_j)L_j(x)` has degree less than `m` and `m` roots, so it vanishes identically. At zero, `w_j=L_j(0)`. Applying this to `1,x,\ldots,x^{m-1}` gives the moments in the lesson. For a population expectation with `E(c_j)=E(0)+\sum_{k=1}^{m-1}a_k(c_j\lambda)^k+O(\lambda^m)` at fixed nodes, the weighted sum cancels all the displayed powers and leaves `O(\lambda^m)` as `\lambda\to0`; constants can depend on nodes and the model. This is not a comparison of finite-noise biases for different node sets.

The sample mean at node `j` from `N_j` independent outcomes `X\in\{-1,1\}` has expectation `E_j` and variance `(1-E_j^2)/N_j`, because `X^2=1`. Independent samples between nodes imply zero cross-covariance. Thus the linear extrapolator's variance is `\sum_jw_j^2(1-E_j^2)/N_j`. Equal shots `N` give upper bound `\sum_jw_j^2/N`, not an unconditional variance ratio. Equal total budget at `m` nodes instead gives `N=B/m` when divisible; actual allocation changes variance. Bias and standard deviation combine as RMSE by expanding the square around the mean.

For nodes `1,b` with `b>1`, solving the two moments gives `b/(b-1),-1/(b-1)`. The squared-weight norm is `(b^2+1)/(b-1)^2` with derivative `-2(b+1)/(b-1)^3<0`.

| Nodes | Independently evaluated weights | Squared norm |
|---|---|---:|
| 1, 2 | 2, -1 | 5 |
| 1, 3 | 3/2, -1/2 | 5/2 |
| 1, 2, 3 | 3, -3, 1 | 19 |
| 1, 3, 5 | 15/8, -5/4, 3/8 | 334/64 |

For `E(c)=(7/10)^c`, ideal 1, the first two sets give `2(.7)-.49=.91` and `1.5(.7)-.5(.343)=.8785`. Biases are `-9/100` and `-243/2000`; absolute bias increases although the squared norm falls. Actual equal-shot variance numerators are `4(1-.7^2)+(1-.49^2)=2.7999` and `(9/4)(1-.7^2)+(1/4)(1-.343^2)=1.36808775`. The prior universal claim is false even for this smooth decaying model. The quadratic rows agree with the historical error-mitigation lesson. The fixed consecutive-node formula follows from alternating binomial weights: `\sum_{j=1}^m(-1)^{j-1}\binom mj s^j=1-(1-s)^m`, so bias is exactly `-(1-s)^m`. This special case does not establish monotonicity with arbitrary nodes.

## Corrected claim ledger

| Location (candidate) | Status and evidence |
|---|---|
| `zne.mdx` answer; kid analogy | PROVEN with the counterexample and independent-shot variance above: extra scales need not increase spread or reduce bias. Conditional improvement only. |
| Student bias/spread paragraph | PROVEN for the named fixed settings; earlier example retained. Per-scale shots explicit. No general monotonic comparison. |
| Engineer Richardson, variance and cost paragraphs | PROVEN by interpolation, fixed-node remainder and independent sample variance above. Distinguishes squared norm from variance ratio; four exact norms and two finite-noise biases. Total shots sum over nodes. |
| Engineer free-asymptote sentence | Corrected after independent review: three fit parameters require at least three distinct data points; no unconditional variance increase. This does not certify F02. |
| Engineer named source links and Learn more rows | SOURCE-VERIFIED at the exact reader pages below. |
| `zne.test.ts` | Given fixed distinct nodes and exact population values, when the existing weights are evaluated, then all four hand weights, norms, moments, biases and variance numerators agree. The baseline implementation already passed; this is a regression for a false prose claim, not an artificial red test. |

## Source bodies

Retrieved logged out on 2026-12-05, HTTP 200; the exact PDFs were read at the relevant pages. The arXiv records state a nonexclusive distribution license, not a demonstrated permission to redistribute in this repo. Working copies are kept locally outside Git; fingerprints allow exact retrieval. DOI and arXiv metadata for both records passed.

- Temme, Bravyi, Gambetta, *Error Mitigation for Short-Depth Quantum Circuits*, PRL 119, 180509 (2017), DOI 10.1103/PhysRevLett.119.180509, [arXiv:1612.02058v3 p.2](https://arxiv.org/pdf/1612.02058v3#page=2). Equations 2–4, expansion, remainder, moment cancellation; typical coefficient scaling and small `NT\lambda` assumption. The relevant page calls the method Richardson's deferred approach to the limit. SHA-256 `1bb069492859f97df6674a403f0f1bbc0b7d979ad5cbb3483ac2eded787886e2` (15 pages).
- Cai et al., *Quantum error mitigation*, RMP 95, 045005 (2023), DOI 10.1103/RevModPhys.95.045005, [arXiv:2210.00921v3 p.6](https://arxiv.org/pdf/2210.00921v3#page=6). Sec. III.A, Eq. 10 interpolation and Eq. 11 sampling overhead as a squared L1 norm for Monte Carlo sampling, not the equal-shot L2 norm in this lesson. The text discusses node choice and small noise. SHA-256 `0e503485ad9d16c55e2880c0672315bf325711e0c7de9cbad7e62a7bf92957fe` (43 pages).
- Searched APS for errata/corrections to both DOI titles and later Richardson work; the results returned the original papers and related optimization work (Krebsbach et al., PRA 106, 062436); no relevant erratum surfaced in that search. The later results are not proof dependencies; no exhaustive correction search claimed.

Targeted reference checker initially flagged the Temme part label because the exact phrase differed; corrected it to "Deferred approach to the limit". Rerun on the two changed rows: zero problems. Unchanged other references and broader audit claims have not been recertified.

## Actual gates

- Focused ZNE tests (16/16), including the new test at baseline and after lesson edits; full unit test suite 3278/3278. Type check and build succeeded; regenerated after source label correction, 345 pages built.
- Reference and audit evidence guard unit tests: 29/29.
- Scoped real Chromium 158.0.8127.0 / axe 4.14.1: `node docs/audits/repairs/issue-402-browser.mjs` after build (browser executable override supported). Eight visits, 24 scans (four widths, two themes, three depths), no axe violations or horizontal overflow, no console errors, MathML, exact source links, keyboard Guess incorrect/correct, calculate and reset with live DOM result passed. Axe flags manual color-contrast review, so no complete WCAG signoff.
- Global browser suite: 36/36 passed with the same Chromium override; manual contrast incomplete. After the observer’s free-asymptote wording fix, full unit 3278/3278, type check (0 errors, 0 warnings, 181 hints), 345-page build, 24 scoped scans and global browser 36/36 passed again. No reference URLs changed in that last wording-only correction.
- Full reference gate: the required --links scan was started on the original candidate and restarted after the exact Temme label correction, both bounded at 420 seconds. Neither has returned a success result at handoff; no output yet. Record final exit on the issue when available. Earlier repairs hit the same timeout. The full gate remains unverified.
- Native browser/assistive technology and manual WCAG gates remain unverified. Shared blocker #510: Orca/AT-SPI and Firefox ESR binaries were made available locally in earlier repair work, but attempts to attach clients to a private Xvfb display failed on the available Unix and authenticated loopback connections. Automated DOM, axe and keyboard checks are not screen-reader speech. Run the required native/manual checks and resolve reference access before merge or closure.

**Verdict:** scoped science repair ready for independent review; release blocked until all required checks pass. No claim of full lesson certification.
