# Batch 16, EA capacity status source supplement, 2026-12-06 UTC

Refs #412, #55. Prior [dated manifest](batch-16-sources-followup-2026-12-06.json) records three research-status preprints as not retrieved on that replay. This is a later exact body recovery, not a rewrite. The scientific claim in ea-capacity.mdx:42 is only that exact Q is unknown in general for 0<p<1/4, with p the total nonidentity Pauli probability. It is a statement of an open problem, not a theorem assigning any new numerical threshold. The primary preprint introductions below support that status; the independent earlier P6 proof covers the lesson formulas and lower/upper bounds. No new preprint rate, optimality, or theorem is asserted as established.

| URL | Version | HTTP | Bytes | SHA-256 | License |
|---|---|---:|---:|---|---|
| https://arxiv.org/abs/2605.09138v2 | 2605.09138v2 | 200 | 43650 | `b37de1734e088f7148d297c29178e41969bf48de4ef8bedce1c739ff3ffde5f8` | http://creativecommons.org/licenses/by/4.0/ |
| https://arxiv.org/pdf/2605.09138v2 | 2605.09138v2 | 200 | 603581 | `9c6fbbefaba318a6c414d07262158740a68eee6f9994677e88ee8b2e720f340f` | http://creativecommons.org/licenses/by/4.0/ |
| https://arxiv.org/abs/2608.15870v2 | 2608.15870v2 | 200 | 42250 | `515b11885e5897bea7beead10e85d350db94e653e4ef2756484993acc8e2a501` | http://creativecommons.org/licenses/by/4.0/ |
| https://arxiv.org/pdf/2608.15870v2 | 2608.15870v2 | 200 | 473892 | `1bff74b0ea04257f5d5f651220e0367c41415de337d134ab08c385ab00dec319` | http://creativecommons.org/licenses/by/4.0/ |
| https://arxiv.org/abs/2609.39747v2 | 2609.39747v2 | 200 | 41072 | `a5bb3693eb2d47feb4497993704d4fc60938858f64ed16c6d9fdb33ab653aa65` | http://creativecommons.org/licenses/by/4.0/ |
| https://arxiv.org/pdf/2609.39747v2 | 2609.39747v2 | 200 | 522961 | `00b9ede0919954f760180b55144d3fda32ef11efa30b25d36f73d13d8cfc191b` | http://creativecommons.org/licenses/by/4.0/ |

- 2605.09138v2: PDF p.1, abstract and §1: exact qubit depolarizing capacity an open problem; authors report improved threshold from symmetric code states, not established headline beyond quoted status.
- 2608.15870v2: PDF p.1, §1 and p.2 Table 1: distinguishes per-Pauli p from total error 3p; exact-arithmetic certificate is author-reported preprint, not independently checked in this follow-up. The lesson reports neither this new number nor its optimality.
- 2609.39747v2: PDF p.1, Introduction and displayed channel formula: total-error convention p, exact capacity and threshold unknown, no-cloning upper threshold 1/4; authors report improved lower bounds via emergent Gaussian channel. Not adopted as an established new record.

All six HTTP responses were 200. Two PDFs triggered a font-type warning from pdftotext, but relevant text, equations and locations are readable. Bodies kept outside Git; no redistribution. #485 still lacks the original full text, latest legal search noted in that issue. This supplements the earlier source review only, does not change the previously tested candidate, and does not complete the canonical no-flag reference checker or Claude gates.
