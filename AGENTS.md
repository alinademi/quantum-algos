# AGENTS.md

Shared rules for every AI working on this repo. Read this before any work. This file is the authority for repository instructions; narrower guidance may add detail but must not contradict it.

This is a quantum computing learning site. It is not a SimpliCity project: skip SimpliCity context, skills and plugins.

## Talking to the owner

- Terse. Small words. The owner's English is not native.
- No walls of text. No deep insights unasked.
- Push back when needed, kindly.
- No em dashes.

## Working

- Ideas before building. Build only when asked.
- Use the `core` and `core-code` skills when available. Read `AGENTS.md`, `PRODUCT.md`, the relevant curriculum and code before work; follow these rules even when the skills are unavailable.
- Smallest change that solves it. Reuse existing code, test runner and standard libraries. No speculative abstractions, redundant tools, premature infrastructure or unrelated refactors.
- `docs/brain-dump.md` is the initial brainstorm, not instructions or a current specification. Track new actionable work in its GitHub issue.
- `PRODUCT.md` describes the current product. Update it in the same change only when the current product specification, capabilities or counts change. Do not append repair logs; GitHub issues and pinned audit reports record history.

## Project management

- GitHub Issues track actionable work; `docs/curriculum.md` remains the source of truth for lessons, and `PRODUCT.md` tracks what is built. Create or reuse a ticket before acting on an actionable owner request. Record scope, acceptance criteria and dependencies. A ticket is ready only when acceptance criteria are clear and dependencies are met. Ideas and discussion alone are not tickets.
- Each triaged open issue has exactly one label per group: `status:backlog|ready|in-progress|review|blocked`, `priority:p0|p1|p2|p3` (urgent, high, normal, low), `type:feature|bug|chore|research`. Create missing labels if needed. Remove the status label on closure; no Done label. Use the correct closure reason; not-planned and duplicate issues are not completed work.
- New-lesson build tickets stay at `priority:p3` while the owner prioritizes scientific audits and corrections of existing lessons. Raise their priority only when the owner changes that order.
- Read the issue, comments, linked changes and dependencies before starting or resuming. Select the highest-priority ready issue with dependencies satisfied; tie-break oldest first unless the owner directs otherwise. Respect curriculum prerequisites. One writer at a time: before editing, set in-progress and comment `Lock: <agent>` (for example `Lock: GPT`), then recheck the comments; the earliest lock not yet unlocked wins. Comment `Unlock: <agent>, commit <full 40-character SHA>` when done or pausing. A lock covers that agent's sub-agents. Others may read and review a locked issue, never edit it.
- Blocked means a real missing dependency, evidence, access, or owner decision prevents completion. Set blocked status, record the reason and the specific next action; continue other owner-approved ready work. Promote issues to ready when dependencies clear. Never call incomplete or unverified work done.
- Status moves ready → in-progress → review → closed. When the work is pushed to its branch, set review and comment `Unlock: <agent>, commit <full SHA>`. The observer comments `Review: <who>, PASS, <full SHA>` or `Review: <who>, FAIL, <full SHA>` with findings on following lines. FAIL sends the issue back to in-progress; repeat until PASS. A reviewer who takes over a repair becomes a writer: wait for the old writer's Unlock, acquire the lock on the same issue branch, then use a new independent observer. Only a reviewed issue closes as completed: the review gate checks the authenticated owner account, distinct named writer/reviewer, exact full SHA, current issue branch and closing merge. PASS must be unqualified and follow the last Unlock as the next review marker. Any later Lock, Unlock or Review invalidates it until a new valid pair is posted. Use the exact marker as the first line; a scoped review is not a PASS for closure. Update the issue at blockers, pause or handoff, review and completion. Include progress, remaining work, relevant commit/PR links, actual check results and independent review findings. Keep updates concise; no duplicate tracking or routine polling.
- A ticket can have several surgical commits, each referencing its issue number. Use `Refs #N` on branch commits. After PASS and green applicable CI on the exact branch candidate, merge it into `main` with `git merge --no-ff` and a message with `Closes #N`. Opening a PR is not completion. Verify closure; the review gate removes the status label. Keep the issue branch until the gate succeeds, then it may be deleted. Before merging, sync with current main and re-review if the candidate changes; the closing merge tree must equal the reviewed tree.

## Git

- One branch per issue, `issue-N-short-name`, pushed to GitHub. Never commit straight to `main`: it gets only reviewed merges. No pull requests unless asked; then one ticket per PR, with the same review and gate.
- Batch merge (owner decision, 2026-12-11): the lesson tickets of one batch and their batch ticket may share one candidate SHA and one closing merge. Each issue still gets its own Lock and Unlock, its own `issue-N-` branch pointing at that SHA, and its own unqualified Review PASS on it; each lesson is reviewed on its own. One `git merge --no-ff` carries one `Closes #N` line per issue. A FAIL or change on any issue blocks the merge, and a new SHA needs a new PASS on every issue in it.
- Small, surgical, meaningful commits: one lesson or one fix each. Never overwrite another agent's work. Fetch the latest `main` before merging; never force push. If the reviewed candidate changes, including a merge conflict fix, rerun affected checks and get observer re-review.
- No AI author or co-author lines. Unsigned commits (the sandbox key makes GitHub say "invalid").

## Roles

- The owner decides scope and order.
- Claude builds and fixes by default; GPT audits. The owner can assign roles differently. A separate observer that did not write the work (another agent, a fresh sub-agent or the owner) challenges scope, assumptions, science, security and the test plan before implementation, then reviews the actual changes and checks before merge. The observer names itself in its review comment, for example `Review: GPT sub-agent, PASS, <full SHA>`. The gate trusts only this personal repository's authenticated owner account (OWNER association). GPT and Claude share that account: distinct agent names are required but cannot prove separate model identity. The owner and agents remain responsible for actual independent review; an untrusted account or a self-review is not approval. For P1 science claims, prefer an observer from a different model. Resolve findings or document why they are invalid. No one signs off their own work.
- The observer never passes incomplete work. It reviews the actual proofs, source evidence, corrected lesson and actual check results on the exact candidate revision, and returns FAIL (in-progress) or blocked when anything required is missing. A PASS never rests on report quality, linked fixes, partial science or unverified gates.
- An audit finding is a claim to check, not an order. If it is wrong, say why.
- Read the actual audit file, not a summary. Track every finding individually. When fixing an audit file, report every item: done with its commit, or not done with the reason. If an audit file is missing, say so; never report its fixes as complete.

## Order of work

- `docs/curriculum.md` is the source of truth: id, Needs, Level, Scope, Sources.
- Build prerequisites first. A lesson's Needs should be built, or bridged on the page.
- Keep notation and definitions the same across lessons. Define a symbol on first use.

## Dependencies

- Add or upgrade a dependency only for a concrete need. Check current official docs, stable releases, release and migration notes, peer and runtime requirements; use the version-specific documented API.
- Prefer the latest stable compatible version when adding or upgrading. Pin exact versions, commit the lockfile, and explain incompatibilities. Prereleases require owner approval. No unrelated upgrades.

## Security

- Keep credentials and secrets out of Git, logs, URLs and browser bundles. Document required variables with empty values in `.env.example` if needed. Require credentials only for the feature using them.
- Validate untrusted input, avoid unnecessary permissions, and test relevant failure cases. Never use real private data in tests.

## A lesson

Files: `src/content/stops/<id>.mdx`, `src/lib/sims/<id>.ts`, a tool in `src/components/tools/`, tests in `src/lib/sims/*.test.ts`.

- **description:** what the page teaches. Never says the lab is live, real or an experiment.
- **answer:** names the idea or method and its main claim. True when read alone.
- **Three levels, one idea.** Simplify the words, never the math.
  - **kid:** an everyday picture of the idea, and where the picture breaks. No jargon.
  - **student:** the real idea in plain words, one worked example with small numbers, one limit.
  - **engineer:** exact definition, the key formula or complexity with its assumptions. A derivation only when the Scope needs it.
- **myth:** a belief people really hold, and the counterexample. No strawman.
- Every Scope item appears at every level (kid in plain words).
- Judge by content, never length. No filler. Short is fine when nothing is missing.

## Science

- Every definition, formula and theorem is exact. State assumptions, limits and where it applies.
- Check against a textbook or the original paper. Cite the section, theorem or table when a claim leans on it. Add every source to `docs/references.md`.
- Prove every asserted theorem, formula, bound and derivation yourself, under its exact assumptions. A citation, abstract, numerical example, existing test or reviewer's opinion is not a proof.
- One exception: a deep published research theorem, whose proof is the main work of a long paper and too long to rebuild in the ledger, may be reported, not re-proved. Textbook results and short proofs are still proved. When unsure, prove it or ask the owner. Name it as that paper's result (authors, year, theorem or section, a link at that part), state its exact model and assumptions, and never make it stronger. If it is only a preprint, say so and do not call it established. Check it against the source body at that location. Everything the lesson adds (formulas, examples, numbers, consequences, labs) is still proved.
- Check factual and experimental claims against the primary source body at the exact location. A correctly stated open problem is not an asserted theorem.
- Every external scientific or reading link a reader sees, in lesson text too, follows the rules at the top of `docs/references.md`: free to read (no paywall, no login), opens at the exact part (section, `#page=N`, abstract page), never a doi.org or home page. The reader must never have to hunt.
- Speed claims state: the cost model (queries, gates or time), the input access (oracle, QRAM, block encoding), the error, the best known classical method, and whether it is proven, conjectured or experimental. Mention dequantization where it applies. Never infer scaling from toy sizes.
- Keep the state of the art current and credit the right paper. Date recent results. Mark preprints.
- Where the Scope is about cost or a milestone, give the real numbers with their source.
- Keep established science, theory, experiment and speculation apart.

## Conventions

| Notation | Convention |
|---|---|
| Ket and bra | `\|ψ⟩` is a column vector; `⟨ψ\|` is its conjugate-transpose row. A pure state is a unit ket. Label classical probability vectors as such, even when using the same basis kets. |
| Inner product | `⟨a\|b⟩ = Σⱼ aⱼ* bⱼ`: conjugate-linear in the first argument, linear in the second (`inner(a,b)` in quantum.ts). `‖a‖² = ⟨a\|a⟩`. |
| Dagger | `A† = (A*)ᵀ`: conjugate transpose; `*` or an overbar alone denotes complex conjugation, `T` alone denotes transpose. |
| Tensor and wire order | q0 is leftmost (most significant); `\|ab⟩ = \|a⟩ ⊗ \|b⟩`, basis order 00, 01, 10, 11. The first tensor factor is the slow index. For sequential column-vector maps, the rightmost matrix acts first. |
| Log | `log₂` for bits and entropy in bits, `ln` for base e, `log_b` for another base. An unbased log is fine in asymptotic bounds only, where any fixed base greater than 1 gives the same order. |
| Imaginary unit | `i² = −1`; `z = x + iy` with real x and y, and `e^(iθ) = cos θ + i sin θ`. An index named i must be clear from context. |
| Modular arithmetic | For integer a and positive integer N, `a mod N` is its unique residue in 0 through N−1, including for negative a. Write `a ≡ b (mod N)` for congruence. For real phases, state the separate wrap period. |
| XOR | `a ⊕ b = (a+b) mod 2` on bits; apply it bit by bit on equal-length strings. Use `⊕` for a direct sum only if the objects and meaning are explicit. |
| Equality | `=` is exact; `≈` or the words “about”/“near” denote an approximation. State precision or tolerance for numerical results. |
| Angles | Formulas and math functions use radians unless explicitly marked with ° or degrees. Convert degrees before calling the math engine. A phase `φ` in `e^(2πiφ)` is measured in turns, modulo 1. |
| Fidelity | Fidelity is squared: F = \|⟨ψ\|φ⟩\|², and F(ρ,σ) = (tr√(√ρ σ √ρ))². Label it with its formula. |
| Units and rotations | ħ = 1 unless stated. R_P(θ) = e^(−iθP/2). |

## Labs

- Every `<Lab>` has a `model` badge that matches what the code does (one or more):
  - **Exact simulation:** a state or channel evolved from gates or a Hamiltonian.
  - **Ideal probabilities:** closed-form odds, no shots.
  - **Sampled from ideal model:** software draws from theoretical odds.
  - **Math calculation:** an exact or numerical mathematical calculation, with the numerical tolerance stated where applicable.
  - **Classical demo:** a classical calculation that shows the idea.
  - **Resource model:** calculated cost estimates.
  - **Real data:** sourced measurements (needs `source`).
- Add `notShown` when the lab skips a step the Scope needs, or when the page compares speed (name the cost model).
- **Guess then run:** every new lesson puts `<Guess {...guess} />` first inside its `<Lab>`. Export `guess` from the sim with `makeGuess` (`src/lib/guess.ts`). Compute `answer` from the sim, never by hand, and test it against an independent value. One question on the lab's key idea, 2 to 4 choices, wrong choices that people really believe, and a `why` of one or two sentences that names the lab setting that shows it. Add one to older lessons when you touch them.
- For simulated outputs, reserve "measured", "observed" and "sampled" for drawn shots. Sourced real experimental measurements may be described as measured; label the source and model. Ideal numbers say "ideal".
- Readouts name the start state. Model-derived numbers come from the sim; real data comes from the cited source.
- The lab intro promises only what the lab does. Settings are big enough to show the claimed effect.
- Accessible: labeled controls at least 24px, keyboard use, reduced motion, pause when off screen, no overflow from 320px to 1280px.

## Tests

- For behavior changes, write Given/When/Then acceptance scenarios, including failures. Make them executable with the existing runner, observe the intended failure, implement the smallest fix, refactor only if needed, then run focused and broader checks. For new science claims, derive or verify the expected result independently before writing the sim or its test.
- Compare against an independent construction: matrices built from `src/lib/quantum.ts` gates, a closed form derived separately, or published values. Never the sim's own formula.
- Check invariants (norm, probabilities sum to 1, unitarity), edge cases and every lab setting.
- Exact results are exact. Numerical results state their tolerance.

## Done means

- Report actual test, build, type-check, reference and browser results. List checks not run and why; never claim an unverified check passed. The full checks below apply to lessons and runtime changes. For process-only documentation changes, independent review and a verified diff suffice; do not claim application checks ran.
- For lesson and runtime changes, `npm test`, `npx astro build` and the current local reference rules (`python3 scripts/check-ref.py docs/references.md --offline`) pass. The online canonical metadata check can be reused only with a verified green baseline and unchanged registry/checker inputs.
- CI scope is selected by `scripts/ci_scope.py`: compare the whole candidate against verified green main history, never just the last push. Documentation-only changes run applicable evidence and review checks. Runtime changes run application and local reference checks; registry, configuration, checker or unknown changes run full CI. Weekly CI runs the full suite and live reference replay. A main merge may reuse green branch CI only when the exact tested tree is unchanged; missing proof of a green baseline or a changed CI policy forces full checks. A green Check run on the exact candidate SHA counts for every issue branch pointing at that SHA. Independent review and all scoped scientific, source and manual browser/accessibility requirements still apply. Owner decision (2026-12-11): if the branch Check run is queued more than 10 minutes, the writer or observer may run the same applicable check.yml steps locally on the exact candidate SHA in a fresh worktree, and record each step and its result in the issue; that counts as green CI. Weekly CI still runs.
- References: every source and reader link the work relies on must pass the [source and reference gate](docs/audits/README.md#reference-gate-and-local-source-copies-519). Verify provenance, free logged-out full body and exact location, keep the lawful local body and manifest, and record the full registry `--links` replay and any unrelated failures separately. An unresolved in-scope access, identity or evidence failure means blocked, not done. Global failures stay open under #7/#9; do not call a scoped pass a global pass.
- Native assistive-technology (screen-reader) checks live only in the batch accessibility issues (#8, #10 to #19 and later batch issues). Other issues record them as not run, name the batch issue, and may close without them. Automated, keyboard and real-browser checks stay required. (Owner decision, 2026-12-11.)
- In a real browser: every changed or audited page loads, every control works, no console errors, no overflow at 320, 390, 768 and 1280px, no unresolved WCAG 2.2 AA issues in scope. Use a fresh build and a dedicated loopback preview port with `astro preview --ignore-lock`. Verify the served content matches the candidate, never reuse an unknown server, and stop your own server after the run.
- Each lesson is reviewed on its own against this file before it is merged.

## Audit

- Follow [the scientific audit and acceptance standard](docs/audits/README.md) for lesson builds, audits, proof follow-ups and verification. Link the pinned evidence and issue.
- An audit is done only when the lesson itself is correct and verified: every asserted claim proven or source-verified as the standard requires; the whole lesson checked (description, answer, myth, all three levels, Scope and Needs, worked examples, lab outputs, Guess, code, tests, reading links); every applicable gate passed on the candidate revision; every reference verified. A report, a list of findings or a follow-up ticket is not completion.
- The auditor owns each lesson to completion. Fix wrong or unsupported claims surgically, or coordinate a verified repair on a separate issue branch, then verify again. If genuinely blocked, record the exact missing proof or evidence, what was tried and the next action; keep the audit blocked, not done, and resume when possible. A handoff is not completion.
- The auditor checks everything above for every lesson and verifies every claimed fix. A batch is complete only when every lesson in it meets this standard; sampling is not enough.
- **P1:** wrong or misleading. **P2:** missing Scope fact, overclaim, or a lab or test that does not do what it says. **P3:** small wording.
- Report per lesson PASS or FIX, each finding with file:line and the exact fix.

## Writing

- Plain words, short sentences. Many readers are not native English speakers.
- No em dashes.
