# AGENTS.md

Shared rules for every AI working on this repo (GPT builds, Claude audits). Read this before any work.

This is a quantum computing learning site. It is not a SimpliCity project: skip SimpliCity context, skills and plugins.

## Talking to the owner

- Terse. Small words. The owner's English is not native.
- No walls of text. No deep insights unasked.
- Push back when needed, kindly.
- No em dashes.

## Working

- Ideas before building. Build only when asked.
- Smallest change that solves it. No over-engineering.
- Ideas live in `docs/brain-dump.md`.
- `PRODUCT.md` is a living document. When a piece is built or changed, update it in the same change.

## Git

- Commit straight to `main`. No pull requests unless asked.
- Small, surgical, meaningful commits: one lesson or one fix each. Never overwrite the other agent's work.
- No AI author or co-author lines. Author: `alinademi <nademi@gmail.com>`. Unsigned commits (the sandbox key makes GitHub say "invalid").

## Roles

- The owner decides scope and order.
- GPT builds and fixes. Claude audits. No one signs off their own work.
- An audit finding is a claim to check, not an order. If it is wrong, say why.

## Order of work

- `docs/curriculum.md` is the source of truth: id, Needs, Level, Scope, Sources.
- Build prerequisites first. A lesson's Needs should be built, or bridged on the page.
- Keep notation and definitions the same across lessons. Define a symbol on first use.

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
- Every link a reader sees, in lesson text too, follows the rules at the top of `docs/references.md`: free to read (no paywall, no login), opens at the exact part (section, `#page=N`, abstract page), never a doi.org or home page. The reader must never have to hunt.
- Speed claims state: the cost model (queries, gates or time), the input access (oracle, QRAM, block encoding), the error, the best known classical method, and whether it is proven, conjectured or experimental. Mention dequantization where it applies. Never infer scaling from toy sizes.
- Keep the state of the art current and credit the right paper. Date recent results. Mark preprints.
- Where the Scope is about cost or a milestone, give the real numbers with their source.
- Keep established science, theory, experiment and speculation apart.

## Conventions

- q0 is the leftmost (most significant) bit.
- Fidelity is squared: F = |⟨ψ|φ⟩|², and F(ρ,σ) = (tr√(√ρ σ √ρ))². Label it with its formula.
- ħ = 1 unless stated. R_P(θ) = e^(−iθP/2).

## Labs

- Every `<Lab>` has a `model` badge that matches what the code does (one or more):
  - **Exact simulation:** a state or channel evolved from gates or a Hamiltonian.
  - **Ideal probabilities:** closed-form odds, no shots.
  - **Sampled from ideal model:** software draws from theoretical odds.
  - **Classical demo:** a classical calculation that shows the idea.
  - **Resource model:** calculated cost estimates.
  - **Real data:** sourced measurements (needs `source`).
- Add `notShown` when the lab skips a step the Scope needs, or when the page compares speed (name the cost model).
- "Measured", "observed" and "sampled" only for drawn shots. Ideal numbers say "ideal".
- Readouts name the start state. Every number shown comes from the sim.
- The lab intro promises only what the lab does. Settings are big enough to show the claimed effect.
- Accessible: labeled controls at least 24px, keyboard use, reduced motion, pause when off screen, no overflow from 320px to 1280px.

## Tests

- Compare against an independent construction: matrices built from `src/lib/quantum.ts` gates, a closed form derived separately, or published values. Never the sim's own formula.
- Check invariants (norm, probabilities sum to 1, unitarity), edge cases and every lab setting.
- Exact results are exact. Numerical results state their tolerance.

## Done means

- `npm test`, `npx astro build` and `python3 scripts/check-ref.py docs/references.md` pass.
- In a real browser: every page loads, every control works, no console errors, no overflow at 320, 390, 768 and 1280px, no WCAG 2.2 AA issues.
- Each lesson is reviewed on its own against this file before it is committed.

## Audit

- The auditor checks everything above, verifies every claimed fix, and samples fresh lessons when a batch is large.
- **P1:** wrong or misleading. **P2:** missing Scope fact, overclaim, or a lab or test that does not do what it says. **P3:** small wording.
- Report per lesson PASS or FIX, each finding with file:line and the exact fix.

## Writing

- Plain words, short sentences. Many readers are not native English speakers.
- No em dashes.
