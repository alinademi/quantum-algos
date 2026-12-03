# Scientific audit standard and evidence index

Apply this with [AGENTS.md](../../AGENTS.md), [the curriculum](../curriculum.md),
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
3. Run the audit without modifying lesson or simulator code. A focused repair
   belongs in a linked issue (or an explicitly scoped remediation ticket).
   Preserve the original ledger and publish a new dated correction or follow-up.
4. New lessons use the same standard before their builder can request review.
   Do not create a separate duplicate audit ticket for a proof already required
   by a build ticket; an independent observer must actually check that evidence.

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
- **FALSE:** explicit counterexample, missing necessary condition, incorrect
  factual assertion, or independently reproduced discrepancy. Preserve it
  against the original pinned revision after repair.
- **UNRESOLVED:** specific missing evidence or proof step, not an assertion of
  falsity. Record the search/attempt, exact dependency and what would resolve
  it. An accurately reported open conjecture or model assumption is not a
  fabricated theorem or a lesson defect.

### Mathematical audit

- Independently derive every asserted theorem, formula, inequality, bound,
  invariant and worked value. Check domains, quantifiers, endpoints,
  degeneracies, constants, signs, units, basis order, normalizations, and
  hidden assumptions. Try to falsify each retained claim first.
- Establish both directions when claiming equivalence; prove lower and upper
  bounds separately when claiming optimality. For speed/complexity claims
  state input access, cost model, error/confidence, parameter dependence,
  output, uniformity, arithmetic versus bit cost and matched classical
  baseline. Do not extrapolate a tiny simulation.
- Identify imported lemmas by exact statement and source; independently
  reconstruct nontrivial steps on which the assigned claim depends. State
  ordinary mathematical foundations and physical postulates explicitly.
  Never silently assume the theorem being audited, an open conjecture,
  or the unproved uniform estimates needed by a limit argument.
- Use exact arithmetic, independently written symbolic checks or Lean where
  useful. Record the command, tool/version and proof artifact when actually
  executed. A finite test, approximate value, or failed search for a
  counterexample is not proof. Do not claim formal verification without it.

### Primary sources, experimental data and access

- Read the actual source body, not an abstract, metadata, press release or
  search snippet in place of a theorem or measured result. Record exact
  title, authors, publication/preprint date and version, DOI/arXiv,
  section/page/table/figure, and the date checked.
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
  build, reference checker (including logged-out link checks when needed)
  and a real browser at 320/390/768/1280 px. Exercise controls, render every
  level, inspect math, keyboard and focus, reduced motion, contrast, labels
  and live announcements. Automated axe or AX trees are not a substitute for
  native assistive-technology/manual checks. Record unrun checks and why.
- Keep distinct scientific, source-access, implementation and release
  dispositions. A claim ledger is not a release certificate. No lesson PASS
  while a required asserted claim or required verification gate remains
  unresolved. Do not require proving an open problem that is correctly
  taught as open. Do not claim universal accessibility or experimental
  certification from finite software checks.

## Acceptance and closure by ticket type

| Work | Required deliverable and acceptance |
|---|---|
| **Audit existing stop** | A complete pinned claim ledger, independent derivations/body evidence, lab/test/reading-level checks, severity and exact proposed repairs. Write `docs/audits/stops/<id>.md` (or the exact assigned existing report) with reproducible evidence, verdict and limits. Link a new scoped issue for each confirmed distinct actionable defect or required unresolved gate. The audit task can be complete once its evidence and handoffs are verified; the lesson itself is not PASS unless all required gates pass. |
| **Repair or proof follow-up** | Reproduce the exact finding on current main or prove why stale. Resolve the named claim with proof/counterexample, source or red-green regression as appropriate; update only affected files and the existing evidence record, preserving history. Re-run affected gates and link commit. If not resolvable, record missing evidence and keep the required work blocked. |
| **Build planned stop** | Required Needs built or verified explicit bridges accepted by owner; implement the curriculum Scope and lesson kit, independent math/source evidence, honest lab and computed Guess with independent tests, referenced free sources, accessibility and full applicable gates. Update PRODUCT.md and registry; independent review must check proof ledger and actual changes. |
| **Source/access or release verification** | Execute the named check on the pinned current revision and report exact coverage, outputs and failures. Resolve or issue-link confirmed defects, record access blockers, and never claim a different revision or an automated subset proves all gates. |
| **Research (not asserted lesson theorem)** | Precisely formulate the research question and dependencies. Deliver a valid derivation, counterexample or well-supported unresolved result, with primary body references. No obligation to solve a genuinely open theorem; no speculative claims added to lessons. |

Report P1/P2/P3 as in AGENTS.md; the issue priority is a separate scheduling
decision. The independent observer challenges assumptions and test plan before
work, then checks actual derivations, sources, code/diff and results before
publication. A report must identify the audited commit and the correction
commit(s) when known. Never self-approve. Reference issue numbers in surgical
commits, update the issue with the evidence location, and close only when its
own acceptance criteria are verified on main. Return to blocked or in-progress
if a required gate fails. A closed audit task with linked open findings is not
a closed scientific finding.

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

Additional starting evidence: [older adversarial audit](../adversarial-science-audit-2026-11-30.md),
[core independent proof audit](../independent-proof-audit.md),
[gates verification](../research/gates-verification.md),
[algorithms verification](../research/algorithms-verification.md) and
[algorithms round 4](../research/algorithms-round4.md).
Consult the latest explicit follow-up in each file; do not treat old FIX,
HOLD or PASS headings as current without identifying the affected snapshot.
Use issue links for live status rather than rewriting this history.
