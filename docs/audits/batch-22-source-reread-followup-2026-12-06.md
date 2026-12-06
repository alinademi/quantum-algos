# Batch 22 source-body reread follow-up, 2026-12-06 UTC (Refs #418)

Existing evidence stays at `ea5de5025921129cbee8a7103e2148b27288ee44`.
Source claims compared against actual repair candidate
`a2f229d35cf9e4d3a547bef0989905c78fc9f542` (#525), not the older
application files on this evidence branch. This is an additive source review,
not a new production change or whole-batch approval.

## Retrieved bodies and passages

[Manifest](batch-22-source-reread-2026-12-06.json) records 60 distinct bodies
re-fetched on this date. 58 PDF bodies (109 historical PDF URL records,
deduplicated by identical historical SHA-256) plus two HTML pages. All 60
actual fetches returned HTTP 200 with exit 0 and all body hashes match their
previous manifest. The new manifest identifies the one URL actually fetched
per unique body, effective URL, alias mappings, version, license record,
SHA-256 and precise scoped passage notes. The 51 historical arXiv abstract
metadata URLs are not freshly fetched in this continuation. This is targeted
body retrieval only, not the canonical live link replay. It does not certify
all URL aliases still resolve, or infer a source read from a hash.

Read the cited sections, figures/captions, tables, theorem statements and
selected proof passages using pdftotext; used OCR plus rendered pages for
the LPS scan (pp.2,9) and visually checked Takagi Eq.9 (p.6), Bluvstein Fig.3, Reichardt Figs.3/4 and Czarnik publisher Fig.2. All 60 distinct body records have scoped passage notes. These are selected relevant passages, not a fresh line-by-line re-proof of reported theorems or all papers. Prior proofs and source reads remain in the original
ledgers. No source body or scan is committed. No blanket fresh proof or
source PASS asserted.

## Findings (dated)

- P1 attribution at `src/content/stops/mitigation-limits.mdx:52-58` on
  #525 candidate. The displayed inequality there is a different,
  independently derived bound (Q8 in batch-22-proofs.md) rather than the
  exact published Takagi Theorem 3. The visually read arXiv:2109.04457v5
  PDF p.6 Eq.9 uses
  `(1-2*b_max)/(K*sqrt(2*ln(2)*n*Q)) * (1-eps_min)^(-L)`.
  Supplementary Note 1 pp.15-16 uses a triangle bound over K and Lemma 5
  squared entropy contraction. Candidate Q8 uses a weaker single-layer
  entropy contraction but a combined QK-product bound, so neither formula
  is uniformly stronger for arbitrary K and L. The paper's quantity is
  spread, not a necessary sample budget. The existing #401 repair
  `5a0f3b6551953d93d5b4fe8f1f2535bc8bdf56ce` precisely matches the
  published Eq.9, labels the lab row as the raw spread factor, and preserves
  the Hoeffding distinction. This is already repaired on a separate issue
  branch with independent review and branch CI recorded. Do not create
  a competing patch or merge either branch. Integrate/verify #401 in the
  eventual consolidated release; the #525 patch alone is not sufficient.
- P2 audit locators, not new scientific lesson errors: Motzoi DRAG derivative
  and detuning are Eq.9 (PDF p.2), not Eqs.4-6; Bravyi 2010 locality tradeoff
  is Eq.3, not a labeled Theorem 1 in v1; Krantz DRAG is IV.D.3 p.30, not
  III.E.3; Google neural decoder figures in arXiv v1 are Fig.1c-d p.3, not
  Fig.2; Takagi p.5 refers to Corollary 2, not Theorem 2; Perlin HHL is
  Fig.7 and App.D pp.8,23, not App.A. Exact revised locators in manifest.
  Perlin p.2 quotes T-gate infidelity 2.7(4)e-3; p.11 quotes 2.6(4)e-3
  from the same Ramsey sequence. The latter agrees with
  `1 - 0.960^(1/16) = 0.002548...`. Difference is within the reported
  uncertainty; the lesson reports the p.2 value, not a new derivation.
- qLDPC comparison in #525 remains SOURCE-VERIFIED on Bravyi PDF pp.5-6:
  288 at simulated 2e-7 versus nearly 3000 at 1e-6, identical physical
  error p=.001 but unequal logical targets. The prior independent exact
  distance calculations remain separate evidence.

## Remaining work and checks

Finished the four initially partial checks: Bluvstein conditional color-code preparation (67), Reichardt Fig.3 and Fig.4 axes and acceptance (77), the distinct Czarnik publisher Fig.2 (149), and Cleve Sec.4 field action and Pauli mixing (155). The manifest records actual locations. Earlier independent proof and source evidence retained; no claim of a new full proof or live replay. The outstanding reference gate still requires completion.

This evidence-only change does not alter a simulator, lesson, tests,
references, or the earlier application patch. Preserve the actual
[previous checks](batch-22-followup-2026-12-06.md): 3277/3277 tests,
345-page build, 664 independent legal settings and ten Guess keys, 6989
output rows, 68 invalid/missing/extra inputs, six exact distances, two
ten-fault witnesses and 40 functional browser visits. These were run on
the #525 application candidate, not rerun on this evidence commit.
Its no-flag reference check timed out (exit 124, 120 seconds).
This continuation runs no live link replay and no accessibility checks.
Waiting for the live link replay and accessibility checks (Claude), a
successful no-flag check and integration
of #401/#525 on a release candidate. No closure, merge or coverage edit.
