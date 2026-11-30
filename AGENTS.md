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

Existing lesson notation follow-ups (inventory of 193 built stops; do not change them in the math round):

- `pell-number-fields.mdx:28,34`: the regulator and log spacing use unbased log outside asymptotic bounds; specify ln.
- `hadamard.mdx:28`, `measurement-problem.mdx:28`: rounded 0.71 amplitudes are stated without an approximation marker.
- `purification.mdx:28,32`, `no-cloning.mdx:28`: rounded coefficients are used as exact kets; keep the radicals or mark the ket approximate (especially “one exact state” in the purification example).
- `decoherence.mdx:28`: the per-bump stripe factor 0.924 rounds cos(π/8), so mark the factor itself approximate.
- `distance-measures.mdx:28`: T = 0.71 is rounded; use T ≈ 0.71 or T = 1/√2.
- `discrete-log.mdx:23`, `regev-factoring.mdx:22,28`, `bell-test.mdx:46`: write congruences with ≡ rather than = (the existing wording is modulo the stated modulus, not ordinary equality).
- `shor.mdx:28`: add the modulus to the congruence (x−1)(x+1) ≡ 0.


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
