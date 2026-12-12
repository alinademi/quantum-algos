# Scientific audit standard and evidence index

Apply this under [AGENTS.md](../../AGENTS.md) (master instructions), [the curriculum](../curriculum.md),
[PRODUCT.md](../../PRODUCT.md) and [the reference rules](../references.md).
GitHub Issues are the work queue. This directory is the scientific evidence,
not a second issue tracker. No work is certified by this index alone.

## First read, then claim the ticket

1. Read the issue and linked evidence. Pin the exact main commit and list the
   assigned stop IDs, curriculum Scope/Needs, lesson, simulator, tool, tests and
   shared code that affects them. Review relevant earlier audit corrections at
   their original revision and the current files. Do not reopen a resolved
   finding without new evidence, or assume an old PASS applies to changed code.
2. State the acceptance criteria and the independent observer's pre-work
   challenge. For a missing prerequisite, source or tool, record the exact
   blocker and next action on the issue. Do not silently expand scope.
3. Run the audit without modifying lesson or simulator code in the audit
   change itself. Make each repair surgically on its own issue branch (or an
   explicitly scoped remediation ticket), then verify it in the audit. The
   audit stays open until every repair is merged and verified; creating a
   ticket is not enough. Preserve the original ledger and publish a new dated
   correction or follow-up.
4. New lessons use the same standard before their builder can request review.
   Do not create a separate duplicate audit ticket for a proof already required
   by a build ticket; an independent observer must actually check that evidence.

## Public claim records (#340)

The [record schema and author workflow](claims.md) define stable claim IDs and
exact pinned evidence. The [sample catalogue](claims.json) and offline guard
validate traceability, not truth or full lesson certification. Keep historical
FALSE and UNRESOLVED records visible.

## Claim-by-claim ledger

One row per distinct claim, including descriptions, answer, myth, all three
levels, examples, lab text, figures, numerical readouts, costs and sources.
Equivalent statements can share a row only if every location is listed and
the simplifications preserve the same meaning. Record Scope omissions too.

| Claim ID | Exact claim and pinned file:line | Type, hypotheses and dependencies | Status | Proof/source/test evidence or counterexample | Finding, next step / issue |
|---|---|---|---|---|---|
| stop-01 | Quote the actual statement; list every location | Definition, theorem, model, experimental, historical, resource, open question | PROVEN / SOURCE-VERIFIED / FALSE / UNRESOLVED | Link a numbered proof, source body section or reproducible check below | P1/P2/P3 if applicable; exact correction or blocker |

Statuses describe evidence, not confidence:

- **PROVEN:** an independently reconstructed argument establishes the exact
  mathematical statement under named assumptions. If conditional, say what
  it is conditional on. Definitions are checked for consistency; fundamental
  axioms/postulates are named, not proved from the model.
- **SOURCE-VERIFIED:** the relevant primary body or authoritative mathematical
  text was actually read, with exact version, section/theorem/table/figure or
  PDF page. This is not an independent proof of a mathematical theorem.
  It is enough for a reported research theorem (AGENTS.md, Science) when
  the ledger quotes the source statement and its location, says why the
  exception applies, and checks that
  the lesson states the same result under the same model and assumptions,
  with none dropped. A lesson claim that goes beyond it, combines results
  or derives a consequence still needs PROVEN.
- **FALSE:** explicit counterexample, missing necessary condition, incorrect
  factual assertion, or independently reproduced discrepancy. Preserve it
  against the original pinned revision after repair.
- **UNRESOLVED:** specific missing evidence or proof step, not an assertion of
  falsity. Record the search/attempt, exact dependency and what would resolve
  it. An accurately reported open conjecture or model assumption is not a
  fabricated theorem or a lesson defect.

### Mathematical audit

- Independently derive every asserted theorem, formula, inequality, bound,
  invariant and worked value, except a reported research theorem
  (SOURCE-VERIFIED above). Check domains, quantifiers, endpoints,
  degeneracies, constants, signs, units, basis order, normalizations, and
  hidden assumptions. Try to falsify each retained claim first.
- Establish both directions when claiming equivalence; prove lower and upper
  bounds separately when claiming optimality. For speed/complexity claims
  state input access, cost model, error/confidence, parameter dependence,
  output, uniformity, arithmetic versus bit cost and matched classical
  baseline. Do not extrapolate a tiny simulation.
- Identify imported lemmas by exact statement and source; independently
  reconstruct nontrivial steps on which the assigned claim depends, except a
  reported research theorem as above, which is SOURCE-VERIFIED; the lesson's
  claim is then stated as resting on that result. State
  ordinary mathematical foundations and physical postulates explicitly.
  Never silently assume the theorem being audited, an open conjecture,
  or the unproved uniform estimates needed by a limit argument.
- Use exact arithmetic, independently written symbolic checks or Lean where
  useful. Record the command, tool/version and proof artifact when actually
  executed. A finite test, approximate value, or failed search for a
  counterexample is not proof. Do not claim formal verification without it.

### Primary sources, experimental data and access

- Read the actual source body, not an abstract, metadata, press release or
  search snippet in place of a theorem or measured result. Establish provenance:
  match title, authors, publication/preprint date, identifier and version to
  the original publisher, official archive or author/institutional repository.
  For a mirror, confirm it is the same work and version from authoritative
  metadata and the body; record the identity evidence and any discrepancies.
  Read the exact section/page/table/figure and verify it actually supports
  the claim. A SHA-256 identifies bytes, not authenticity or scientific truth.
  If identity, version, access or support cannot be established, mark the
  dependency unresolved, not verified.
- Check each reported number against its original units, denominator,
  protocol, sample size, device/model, error bar or confidence level,
  statistical assumptions and limitations. Recompute any arithmetic using
  the source data. Distinguish measured hardware results, ideal model,
  classical simulation, estimated resources, theory and conjecture.
- Look for errata, corrections, later primary papers and stronger classical
  baselines; record what was checked, not a claim of exhaustive knowledge of
  all future work. Do not call a preprint established consensus.
- Retain free, logged-out reader links at the exact relevant part according
  to references.md. Verify the page/body and registry metadata; metadata
  validation alone is not body verification. If an original is restricted,
  identify the historical gap and legal route to obtain it; use an accessible
  primary theorem/source when appropriate, without pretending the original
  was read. Never bypass access controls.
- Link authoritative public datasets, supplemental material, code or
  reproducible tables when a claim uses them. Record version, units,
  transformation and license/access limits. Never invent or copy restricted
  data; if unavailable, mark the precise evidence gap.

### Reference gate and local source copies (#519)

No lesson, audit, proof follow-up or batch is approved until every reference
it uses passes this gate on the candidate revision. A genuinely unresolved
access or HTTP failure is recorded as blocked, not approved.

- Scoped gate: every source the work relies on, including registry URLs,
  Learn more picks, inline citations, data and proof dependencies. Open each
  exact reader-facing URL logged out, retrieve the free full body, establish
  identity and inspect the exact location and claim. A historical attribution
  with no reader link may be recorded as unread only if the actual claim and
  attribution are supported by accessible sources; it is not body verification
  of the inaccessible original.
- Global replay: `python3 scripts/check-ref.py docs/references.md` fetches
  online DOI/arXiv metadata and checks link structure; it is not offline.
  Use `--offline` for local registry and lesson link rules only, never as
  new metadata or source-body evidence. CI may reuse a passed metadata check
  when the registry and checker inputs match a verified green baseline.
  Add `--links` for the mechanical replay of every nonblank registry URL,
  pick and external lesson link, including arXiv full-text requests. Record
  the actual result, including failures, on the candidate or show that the
  relevant inputs match a recorded replay. This does not establish free
  access, authenticity or support by itself. Manual source-body evidence
  remains required. #7 and #9 track full-registry validation; unrelated
  failures stay there, explicitly identified, and do not invalidate a
  verified scoped lesson. Never describe a scoped pass as a global pass.
- No unresolved in-scope HTTP error (including 403, 404, 429 or server
  errors), timeout, dead redirect, missing anchor, inaccessible body or
  uncertain identity. Retry legitimate access, diagnose scanner/network
  problems, and replace an inaccessible link with a lawful free equivalent.
  A snippet or cached metadata never turns a failed URL into a pass.
- Retrieve every reference body locally for independent checking. Commit a
  copy only where its license allows redistribution (for example public
  domain or CC BY), under `docs/audits/sources/<issue>/`. Otherwise keep a
  lawfully obtained working copy outside Git. Either way, record a source
  manifest in the audit report with, per reference: registry key, exact URL
  opened, version (arXiv version, edition or DOI), date retrieved, SHA-256 of
  the local body, license or redistribution status, HTTP result, identity
  evidence and the exact locations checked. State how a reviewer can obtain or
  re-fetch the lawful copy; a checksum without the bytes does not suffice. Never bypass access controls, publish an unauthorized
  copy or claim an unavailable body was checked.

### Simulation, pedagogy and verification

- Given the stated legal input domain, independently calculate expected
  states/distributions, resource estimates and Guess keys; compare every
  displayed row and all finite lab settings where practical. Check
  normalization, unitarity, support (including impossible outcomes),
  tolerances, errors, invalid inputs and boundary cases. Preserve small
  genuinely nonzero probabilities. Separate invariants from numerical
  diagnostics and do not derive test expectations from the implementation.
- Verify exact Scope and Needs coverage at kid, student and engineer levels;
  the analogies must terminate where the model does. Every lab model and
  not-shown disclosure must match code; numbers, controls and explanations
  must agree. Use the existing runner and Given/When/Then red-green workflow
  for repairs; avoid new dependencies unless needed.
- On the actual candidate revision record focused and full test results,
  build, the reference gate above and a real browser at 320/390/768/1280 px.
  CI scope selection or exact-tree reuse avoids repeating unrelated checks,
  not these lesson-level requirements. Record actual runs and their reused
  baseline revision/run where applicable; process-only changes need no new
  application runs when the applicable evidence checks pass.
  Start a fresh foreground preview using `astro preview --ignore-lock` on
  a dedicated port, verify the served content matches the candidate and stop
  the preview you started. Exercise controls, render every
  level, inspect math, keyboard and focus, reduced motion, contrast, labels
  and live announcements. Automated axe or AX trees are not a substitute for
  native assistive-technology/manual checks. Record unrun checks and why.
  Native assistive-technology checks are tracked in the batch accessibility
  issues, not on each ticket (AGENTS.md, Done means).
- Keep distinct scientific, source-access, implementation and release
  dispositions. A claim ledger is not a release certificate. No lesson PASS
  while a required asserted claim or required verification gate remains
  unresolved. Do not require proving an open problem that is correctly
  taught as open. Do not claim universal accessibility or experimental
  certification from finite software checks.

## Acceptance and closure by ticket type

| Work | Required deliverable and acceptance |
|---|---|
| **Audit existing stop** | A complete pinned claim ledger, independent derivations/body evidence, lab/test/reading-level checks, severity and exact proposed repairs. Write `docs/audits/stops/<id>.md` (or the exact assigned existing report) with reproducible evidence, verdict and limits. Fix each confirmed defect surgically on its own issue branch, or coordinate its verified repair, and verify it on the candidate. The audit is complete only when the whole lesson meets every requirement, including the reference gate; a verified handoff is progress, not completion. If genuinely blocked, the audit stays blocked with the exact missing proof or evidence, attempts and next action. |
| **Repair or proof follow-up** | Reproduce the exact finding on current main or prove why stale. Resolve the named claim with proof/counterexample, source or red-green regression as appropriate; update only affected files and the existing evidence record, preserving history. Re-run affected gates and link commit. If not resolvable, record missing evidence, attempts and next action, and keep the required work and its parent audit blocked. |
| **Build planned stop** | Required Needs built or verified explicit bridges accepted by owner; implement the curriculum Scope and lesson kit, independent math/source evidence, honest lab and computed Guess with independent tests, referenced free sources, accessibility and full applicable gates. Update PRODUCT.md and registry; independent review must check proof ledger and actual changes. |
| **Source/access or release verification** | Execute the named check on the pinned current revision and report exact coverage, outputs and failures. Resolve confirmed defects, or keep the ticket blocked with the linked repair issue; record access blockers, and never claim a different revision or an automated subset proves all gates. |
| **Research (not asserted lesson theorem)** | Precisely formulate the research question and dependencies. Deliver a valid derivation, counterexample or well-supported unresolved result, with primary body references. No obligation to solve a genuinely open theorem; no speculative claims added to lessons. |

Report P1/P2/P3 as in AGENTS.md; the issue priority is a separate scheduling
decision. The independent observer challenges assumptions and test plan before
work, then checks actual derivations, sources, code/diff and results before
publication. The observer must not PASS an incomplete audit: no PASS based on
report quality, linked fixes, partial science or unverified gates; return
FAIL (in-progress) or blocked instead. The review gate workflow requires an exact
`Review: <who>, PASS, <full SHA>` first line after the authenticated
Unlock, with a distinct named observer and the reviewed tree merged into
main. It cannot determine scientific truth or prove separate agent identity
when agents share the owner account; follow the full standard above. A report
must identify the audited commit and the correction commit(s) when known. Never self-approve. Reference issue numbers in surgical
commits, update the issue with the evidence location, and close only when its
own acceptance criteria are verified on main. Return to blocked or in-progress
if a required gate fails. An audit, proof follow-up or batch never closes as
completed while a required finding, proof, gate or reference check is open; it
stays in progress or blocked. A batch closes only when every lesson in it
meets this standard.

## Historical re-verification under #519 (2026-12-05 to 2026-12-06)

The rules above replace the earlier permission to complete an audit after
verified handoffs. Audits reviewed before this change keep their evidence and
review comments as history; none is promoted, demoted or rewritten here.
This is historical evidence, not a live status tracker. Use the linked issues for current work. The [original table](https://github.com/alinademi/quantum-algos/blob/d88bd2a824250565870addf944d621617d5c5bc7/docs/audits/README.md#L201-L218) is preserved. Earlier reviews need re-verification before they count as complete under the new rule:

| Audit | Why it is incomplete under #519 |
|---|---|
| Every audit before 2026-12-05 | No source manifest with local bodies and checksums, and no recorded full `--links` replay on its candidate. |
| Batches 01–12 (reviews #445–#468 closed) | Certification tickets #330, #332–#339 and #341–#343 are still blocked on recorded gates (manual and native accessibility, historical source bodies and others). |
| Batch 13 (#409 closed; #512 closed) | #429 and #432 closed (native and manual checks recorded in batch-13.md). Closed proof follow-ups with UNRESOLVED parts: #430 (Raz–Tal Theorem 7.4 source body not obtained; follow-up #543) and #434 (#520, #521). |
| Batch 14 (#410) | Re-verified under #519 and #526 on 2026-12-05 and closed: see [batch-14.md](batch-14.md). |
| Batch 15 (#411) | Re-verified under #519 and #526 on 2026-12-05 and 2026-12-06; all ten stops passed the observer and closed: see [batch-15.md](batch-15.md). |
| Batches 16–22 ([#412](https://github.com/alinademi/quantum-algos/issues/412), [#413](https://github.com/alinademi/quantum-algos/issues/413), [#414](https://github.com/alinademi/quantum-algos/issues/414), [#415](https://github.com/alinademi/quantum-algos/issues/415), [#416](https://github.com/alinademi/quantum-algos/issues/416), [#417](https://github.com/alinademi/quantum-algos/issues/417), [#418](https://github.com/alinademi/quantum-algos/issues/418)) | Evidence and linked repairs are on their issue branches; use the issues for live status. All seven were blocked on 2026-12-07; work had started on batch 22. Do not close a batch before every lesson passes. |

## Historical coverage index

Inventory at `b204ed42bf66f8b5f6245075c2d1edb26c3899e5`: 530 curriculum
stops, 340 actual built lesson files, 190 planned. The 12 granular audit
reports cover 240 distinct built stops in curriculum order (20 each).
The other 100 built stops have no equivalent batch-01–12 granular ledger;
prior broader reviews remain useful evidence, not a claim of no prior audit.
Ranges below refer to the pinned curriculum, not future shifted line numbers.

| Existing evidence | Curriculum rows | Latest scoped disposition / residual evidence |
|---|---|---|
| [Batch 01](batch-01.md) | 11–30 | Scoped science PASS; separate manual accessibility / deployment limits |
| [Batch 02](batch-02.md) | 31–50 | Scoped science PASS; separate manual accessibility / deployment limits |
| [Batch 03](batch-03.md) | 56–75 | Scoped science PASS; separate manual accessibility / deployment limits |
| [Batch 04](batch-04.md) | 76–95 | Scoped science PASS; automated release evidence, not universal AT certification |
| [Batch 05](batch-05.md) | 96–106, 112–120 | Scoped science PASS; tested release gates, manual AT limits |
| [Batch 06](batch-06.md) | 121–140 | Confirmed findings repaired; remaining manual access and historical release limits |
| [Batch 07](batch-07.md) | 141–160 | Four specific proof gaps closed; external SDK and manual accessibility limits |
| [Batch 08](batch-08.md) | 161–163, 169–185 | Required lesson-level proof gaps closed under stated hypotheses; refined Pell wording and manual access checks |
| [Batch 09](batch-09.md) | 186–205 | GQ3 and specific registry/accessibility findings closed; native assistive-technology certification remains outside actual evidence |
| [Batch 10](batch-10.md) | 206–225 | Scoped regulated results proven; original Liu nonnormal claim refuted and corrected; JLP interacting continuum theorem still unresolved outside the proven regulated scope |
| [Batch 11](batch-11.md) | 226–245 | Full current-lesson claim inventory and corrections complete; native/manual AT and canonical online-command limitations recorded; removed TDA estimate not a current theorem |
| [Batch 12](batch-12.md) | 246–258, 264–270 | 18/20 PASS, two historical original-body access gates remain; full registry replay and native Orca scope passed |
| [Batch 13](batch-13.md) | 271–280 | 10 stop reports independently reviewed (#409); repairs #426, #427, #428, #431, #435; gates #429, #430, #432, #433, #434 closed (#430 and #434 with UNRESOLVED parts, see the re-verification table) |
| [Batch 14](batch-14.md) | 281–290 | 10 stop reports re-verified under #519 and #526 (#410); repairs #438–#444, #527, #528, #529, #530; gates #437, #441, #523 closed |
| [Batch 15](batch-15.md) | 296–305 | 10 stop reports re-verified under #519 and #526 (#411); repairs #469–#473, #394, #541; gates #474, #475, #476 closed (#476 records the original-article gaps and legal routes) |
| Batch 16 ([#412](https://github.com/alinademi/quantum-algos/issues/412)) | 50–58, 60 | 10 stop reports re-verified under #519 and #526 on 2026-12-11, one issue branch each, awaiting independent review. Evidence: [holevo-bound](stops/holevo-bound.md), [random-access-codes](stops/random-access-codes.md), [classical-capacity](stops/classical-capacity.md), [quantum-capacity](stops/quantum-capacity.md), [schumacher](stops/schumacher.md), [ea-capacity](stops/ea-capacity.md), [superactivation](stops/superactivation.md), [private-capacity](stops/private-capacity.md), [entanglement-measures](stops/entanglement-measures.md), [entanglement-distillation](stops/entanglement-distillation.md). Status: use the issues for live state. |
| Batch 17 ([#413](https://github.com/alinademi/quantum-algos/issues/413)) | 59, 61–69 | 10 stop reports re-verified under #519 and #526 on 2026-12-11, one issue branch each, awaiting independent review. Evidence: [bound-entanglement](stops/bound-entanglement.md), [self-testing](stops/self-testing.md), [tsirelson](stops/tsirelson.md), [steering](stops/steering.md), [discord](stops/discord.md), [coherence-resource](stops/coherence-resource.md), [resource-theories](stops/resource-theories.md), [quantum-thermo](stops/quantum-thermo.md), [magic](stops/magic.md), [process-tomography](stops/process-tomography.md). Status: use the issues for live state. |
| [Batch 18](batch-18.md) ([#414](https://github.com/alinademi/quantum-algos/issues/414)) | 70–79 | 10 stop reports re-verified under #519 and #526 on 2026-12-11, one issue branch each, awaiting independent review. Evidence: [gate-set-tomography](stops/gate-set-tomography.md), [certification](stops/certification.md), [randomized-benchmarking](stops/randomized-benchmarking.md), [superdense](stops/superdense.md), [crypto-basics](stops/crypto-basics.md), [teleportation](stops/teleportation.md), [quantum-one-time-pad](stops/quantum-one-time-pad.md), [grover-symmetric](stops/grover-symmetric.md), [blind-qc](stops/blind-qc.md), [t1-t2](stops/t1-t2.md). Status: use the issues for live state. |
| [Batch 20](batch-20.md) ([#416](https://github.com/alinademi/quantum-algos/issues/416)) | 89, 91–99 | 10 stop reports re-verified under #519 and #526 on 2026-12-11, one issue branch each, awaiting independent review. Evidence: [error-correction](stops/error-correction.md), [syndrome](stops/syndrome.md), [physical-vs-logical](stops/physical-vs-logical.md), [repetition-code](stops/repetition-code.md), [shor-code](stops/shor-code.md), [error-discretization](stops/error-discretization.md), [code-distance](stops/code-distance.md), [stabilizers](stops/stabilizers.md), [steane-code](stops/steane-code.md), [five-qubit-code](stops/five-qubit-code.md). Status: use the issues for live state. |

Additional starting evidence: [older adversarial audit](../adversarial-science-audit-2026-11-30.md),
[core independent proof audit](../independent-proof-audit.md),
[gates verification](../research/gates-verification.md),
[algorithms verification](../research/algorithms-verification.md) and
[algorithms round 4](../research/algorithms-round4.md).
Consult the latest explicit follow-up in each file; do not treat old FIX,
HOLD or PASS headings as current without identifying the affected snapshot.
Use issue links for live status rather than rewriting this history.

## Machine-readable coverage and freshness guard (#328)

[coverage.json](coverage.json) records one entry per **built** stop (actual MDX
file with a curriculum ID). Planned stops do not need records. Its initial
inventory is at `51bb730fb68588d5b4d268667ccbdcfc6d05e6f9`: 240 historical
batch assignments, 100 existing individual audit issue links, no newly
reviewed records. The historical assignments come from the pinned ranges
above, not a guess based on which files mention an ID. Each queued link was
matched against its existing per-stop GitHub issue at setup. This is an
evidence inventory; GitHub Issues alone track assignment, priority, closure
and live findings.

The fingerprint is SHA-256 over the sorted input path-to-SHA-256 map. Both
path changes and file content changes are visible. It includes:

- each stop's MDX, corresponding simulator (when present), static relative
  imports and re-exports (including literal dynamic imports), and the shared
  scientific stop-display components declared in the checker;
- transitive local kernels, tools and shared dependencies from those inputs,
  associated own and grouped tests (named/imported stops), generic kernel
  tests, declared loader/region/UI test associations and test helpers;
- only the stop's curriculum row, its Learn more rows, corresponding source
  metadata rows and stop-specific reference gap rows, so an unrelated planned
  stop or source does not invalidate every stop;
- the cited local report itself for historical/reviewed entries, and any
  explicitly declared `extra_files` for other repo-local proof/test artifacts.

Run `python3 -B scripts/check_audit_evidence.py` from the repository. CI reports
the inventory and every changed fingerprint by kind:

| Kind | Meaning | Changed inputs |
|---|---|---|
| `historical` | Original batch report, including its actual revision-specific findings/limits; fingerprint is the **tracking baseline**, not an assertion the report reviewed that revision. | Review-needed warning; original historical evidence remains. |
| `queued` | Existing per-stop audit/build issue, not a review verdict. Fingerprint is a tracking baseline. | Review-needed warning; work can proceed in the existing issue. |
| `reviewed` | Independently reviewed, pinned current evidence record. The actual report, not this marker, specifies claims, status and unresolved gates. | Review-needed CI error until an independently reviewed refresh or explicit linked handoff. |

Missing, duplicate or unknown stop IDs, invalid local report links, malformed
or duplicate queued issue URLs, inconsistent historical assignments, malformed
revisions/fingerprints, non-existent reviewed commit SHAs or missing tracked dependencies are CI errors. A full-history checkout is required for reviewed pins. Local
report links must identify an existing stop-related Markdown evidence file.
Queued URLs are checked offline for shape/repository and uniqueness, **not**
live existence, title, state or correctness of the audit. The immutable
historical assignment index and the baseline revision describe setup
provenance; leave them intact as records evolve.

### Refresh only after review

1. Read the existing evidence, pin the actual revision and identify affected
   claims and dependencies as in the standard above. Link the relevant issue.
   Use the checker to identify impacted stops; it does not figure out which
   claims are false or which proofs are missing.
2. Preserve the original report and publish a scoped, pinned follow-up
   (normally `docs/audits/stops/<id>.md`) detailing checked claims, derivations,
   actual tests and outstanding gates. The independent observer must review
   the evidence **and** the candidate. Do not promote legacy evidence or
   update a stale hash merely to turn CI green.
3. Inspect the current inputs, e.g.
   `python3 -B scripts/check_audit_evidence.py --snapshot cnot --report docs/audits/stops/cnot.md`.
   This prints exact paths, individual digests and the aggregate fingerprint;
   it never writes the manifest. Include `--extra-file path/to/artifact`
   (repeatable) for relevant non-discovered dependencies.
4. After review, manually update that stop's manifest entry to
   `kind: reviewed`, `report`, full reviewed `revision` also written in the
   report, `fingerprint`, and an optional sorted `extra_files` array. Remove the
   old queued URL only from the record; keep the issue and evidence history.
   For a necessary change when review cannot yet be completed, explicitly
   record the handoff in an existing or linked scoped issue, keep the previous
   report in the repository and use a queued record with that issue URL. Do
   not erase a legacy assignment. Add a record for a newly built stop with its
   actual reviewed report or existing assigned issue; do not list planned stops.
5. Rerun the checker and `python3 -B -m unittest discover -s scripts -p test_check_audit_evidence.py`,
   other applicable checks, and report actual results to the issue.

Limitations: the guard checks that a reviewed SHA resolves to a Git commit and is named in the report, not that the pinned commit has the same inputs as the present tree. The observer must compare the exact candidate inputs. Fingerprinting is deterministic change detection, not a proof,
source-body verifier, release or accessibility certification. The simple
import/test discovery covers current repository conventions; it is not a
complete JS module parser or a proof dependency graph. Dynamic imports,
computed references, external datasets, cross-stop scientific assumptions
and other artifacts may need explicit dependencies. Source row hashes track
registry changes, not later changes at remote URLs. Conservative shared-file
and grouped-test invalidations are intentional; unrelated docs/site edits
are not tracked. Historical and queued warnings do not block scoped work
because the inventory is not a universal-proof requirement.

Independent observer (2026-12-04, #328): confirmed the 340-record baseline,
240 historical assignments and 100 existing queued issue links. Independently
ran all 14 mutation tests and the actual inventory. The real pinned-tree
claim edit marked one stop stale, shared quantum kernel edit marked 283
dependent stops stale, and unrelated PRODUCT edit marked none. Approved
the guard; no scientific certification.

Update (Claude, 2026-12-06, #542): the 20 stops of batches 14 and 15 are now
`reviewed`, each pinned to its batch candidate that passed the observer
(`f0d29aa` for batch 14, `eefefc7` for batch 15). For every one, the inputs the
checker tracks are the same at that revision as on `main` at `1e5b8d3`, apart
from the stop report itself; each stop report has a dated coverage pin with
the full revision. Inventory: 240
historical, 80 queued, 20 reviewed.
