# Public claim records (#340)

The [catalogue](claims.json) gives each narrow scientific claim a stable ID.
It is a small, machine-readable sample of the existing evidence, not a second
audit tracker, a new full audit or a current certification of any whole lesson.
The curriculum and reference registry remain the sources of truth. No site
route or learner UI is added in this issue.

## Record shape (schema 1)

| Field | Meaning |
|---|---|
| `id` | Unique lowercase hyphenated public identifier; cite as `claim:no-cloning-universal`. Never recycle it. |
| `version`, `date` | Positive record version and ISO date of that record edit, not the original paper's date. Git preserves earlier record versions. |
| `statement`, `assumptions` | One precise proposition or reported result, with model, conditions and limits. |
| `type` | theorem, experiment, or open-question. |
| `status` | PROVEN, SOURCE-VERIFIED, FALSE or UNRESOLVED, as defined in the [audit standard](README.md). An open proposition is UNRESOLVED, not established because its open status is known. |
| `depends_on` | Other claim IDs needed for this claim. Physical/model assumptions remain explicit even if not separate records. Empty means no other catalogue ID, not assumption-free science. |
| `claim` | Immutable Git anchor for the original statement or a ledger row (revision, repository-relative path, inclusive 1-based start/end lines, SHA-256 of exactly those stored UTF-8 lines including their line endings). |
| `evidence` | One or more Git anchors with a role: proof for PROVEN, source-report for SOURCE-VERIFIED, counterexample for FALSE, gap for UNRESOLVED. The anchor must contain the actual evidence, not merely a verdict. |
| `sources` | Where an external primary source is a dependency: registry key and pinned registry-row anchor; exact reader URL, edition/version, relevant location, date accessed, access result, body SHA-256, license/redistribution limits. Required for SOURCE-VERIFIED. Keep copyrighted working bodies outside Git unless redistribution is permitted. |
| `superseded_by` (optional) | Established successor ID. Historical false or replaced statements remain visible; never replace a false assertion with its corrected text under the same ID. |

A Git anchor can be rendered as
`https://github.com/alinademi/quantum-algos/blob/REVISION/PATH#LSTART-LEND`.
A single proof can support several atomic claims, as NC2 does here; each ID
still resolves to one statement and its own evidence links. The historical
low-rank claim points to the actual old lesson revision, not the corrected
line on current main. Its successor points to the restricted proof, not to the
false predecessor as a dependency. The universal-cloning record depends on
the distinct-rays theorem. The Bell experiment reports the specified result,
not a theorem about all physical models.

## Author workflow

1. Read the existing pinned claim and its proof/source/gap. Give the precise
   statement a new ID, with hypotheses and the status warranted by the evidence.
   Do not upgrade an old verdict just because the record has a new date.
2. Pin every anchor to a full Git commit SHA already available in the repository
   history. Hash the selected lines with their bytes and newlines as stored by
   Git (not a moving working-tree copy). For sources, include the exact source
   record and the body/access/license manifest. The audited body is never
   copied merely to make a record public.
3. Run from a full-history checkout:
   ```sh
   python3 -B scripts/check_claim_records.py
   python3 -B -m unittest discover -s scripts -p 'test_check_claim_records.py'
   ```
   The same structural guard runs in CI. A shallow checkout cannot check an
   unavailable historical commit; fetch repository history, not a substituted
   current line.
4. Request independent scientific review of statement-to-evidence meaning.
   The check only verifies record shape, exact Git anchors/fingerprints,
   source metadata and dependency/supersession consistency. It does not
   validate external HTTP access, verify an external body hash today, decide
   truth, or certify a lesson or release gate. Do not use a passing validator
   as proof of the claim.
5. For metadata or evidence corrections that do not change the proposition,
   increment the record version/date and preserve its ID. If the proposition
   changes, create another ID, preserve the historical record and point it to
   its successor; independent review determines both statuses.

## Initial sample and validation limits

Base: `c93452b387a4e657e5f469da622b9c4bbd4de7fa`.
Six records: deterministic no-cloning (two dependent propositions), Hensen
2015 CHSH experiment, unrelativized NP contained in BQP (open), historical
unrestricted low-rank normalized sampling (false, #438), and the restricted
replacement (proved, #437). These are imported from pinned ledgers, not a
re-audit of their entire files. The one external experimental example was
also opened at the exact [arXiv v1 page 1](https://arxiv.org/pdf/1508.05949v1#page=1)
on 2026-12-05, HTTP 200; repeated retrieval matched the recorded SHA-256.
The primary abstract reports the trial count, CHSH value and separation;
the license is nonexclusive arXiv distribution, link-only here. Source
bodies were kept outside Git. No changed lesson, simulator, source registry
or runtime surface; the site-wide science, reference, browser and native AT
gates are not re-certified by this tooling issue.

Tests: initial test run failed because the new validator did not yet exist. Final validator: 6 records, 0 structural/anchor problems. All 11 new test methods and 40 combined guard tests passed. Existing coverage guard exits 0 (340 built stops: 240 historical, 100 queued, 0 reviewed; not a science PASS). Workflow YAML and exact new CI commands verified locally. No site tests claimed for this process-only change; branch CI remains separate.
