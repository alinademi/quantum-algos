# Type-check gate (#331)

Pinned baseline: `51bb730fb68588d5b4d268667ccbdcfc6d05e6f9`, Astro 7.4.13.

## Supported toolchain

- Astro's [TypeScript guide](https://docs.astro.build/en/guides/typescript/) and [CLI reference](https://docs.astro.build/en/reference/cli-reference/#astro-check) distinguish build-time transpilation from the explicit `astro check` diagnostic command. The existing strict Astro project configuration includes the source and test modules; it has not been relaxed.
- Exact dev dependencies pinned after checking the registry metadata: `@astrojs/check@0.9.12` (TypeScript peer `^5.0.0 || ^6.0.0`), `typescript@6.0.3` (compatible latest stable 6.x), and `@types/node@22.20.7` (matching the existing Node 22 CI major). TypeScript 7 is outside the check package's peer range. Astro 7.4.13 requires Node >=22.23.4.
- `npm view @astrojs/check@0.9.12 peerDependencies --json`, `npm view typescript@6 version --json`, `npm view @types/node@22 version --json`, and `npm view astro@7.4.13 engines --json` were used to verify the versions. No existing lockfile package changed version.
- Run `npm ci && npm run typecheck` on the supported Node release. A separate clean `npm ci` against the new lockfile returned exit 0 and installed 418 packages. In CI, the identical command runs after installation and before tests/build.

## Baseline diagnostics and repair issues

Actual `astro check` (with the dev dependencies installed, before the repairs): 800 files, 171 errors, zero warnings, 181 hints. These are split into linked repairs; the gate must be green as a whole before integration. No lesson/proof wording, numerical model or scientific claim changed.

| Issue | Diagnostics | Repair |
| --- | ---: | --- |
| #419 | 33 errors / 27 Astro files | Preserve literal `aria-pressed="true"` / `"false"` values; identify actual HTML elements when using `hidden`; declare slider values as numbers instead of one literal. |
| #420 | 113 errors / 28 test files | Type fake DOM test doubles, dynamic lab modules, invalid input fixtures and mathematical accumulators; keep assertions and enumeration. Reuse static assertion import and correct parser callback arity. |
| #421 | 25 errors / 22 simulator files | Readonly literal Guess menus search with strict equality and first match. Annotate numeric reductions of literal bit or sign arrays. |

The issue bodies list every affected file and diagnostic family. There are no ts-ignore directives, new type-check exclusions, or changed compiler strictness. The fake DOM test is a typed runtime test double, not a claim of browser conformance; actual production modules are checked too.

## Deliberate failure proof

On local Node 24.22.3/npm 11.19.1, three disposable files were inserted, then removed:

- `src/components/__TypecheckProbe.astro`: assign a string to a number in Astro frontmatter and in a client script.
- `src/lib/__typecheck_probe.ts`: export a number assigned a string.
- `src/lib/__typecheck_probe.test.ts`: assign a string to a number inside a Node test callback.

Running `npm run typecheck` returned exit 1: 803 files, five errors, zero warnings, 181 hints. The four deliberately wrong assignments each emitted TS2322. The test callback also emitted TS2769 (invalid return type). All five errors were confined to those disposable fixtures; no baseline errors remained. The files were deleted before the clean rerun and are not part of the patch.

The actual Node test runner passed 3,267 / 3,267 tests (zero failures, cancellations or skips).

After removing the fixtures, `npm run typecheck` returned **exit 0: 800 files, 0 errors, 0 warnings, 181 existing hints**. The ordinary TypeScript source, tests, Astro frontmatter and Astro client scripts are included without ignoring baseline files.

The actual `npm run build` returned exit 0 and built 345 pages. Compared the initial `aria-pressed` values in all 345 generated pages against the already-built pre-gate site: identical sequence on every page (29 `true`, 130 `false`), with no missing or extra pages. This verifies static rendered tokens; the test harness is not a browser accessibility conformance claim.

Reference checker unit tests: 12 / 12 passed. The full metadata checker calls remote Crossref/arXiv services; it was stopped while waiting for network responses. This change does not touch the reference registry, lesson links or checker. Do not count the full metadata check as passed.

Independent observer reviewed the type repairs and evidence, confirmed original assertion coverage and the identical built initial ARIA tokens, and approved the candidate. The reviewer found no new exclusions, suppression or dependency-version churn.
