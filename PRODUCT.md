# Product

<!-- impeccable:product-schema 1 -->

Current product specification. Update it when product capabilities, requirements or counts change; keep repair history in its issue and pinned evidence. AGENTS.md is the repository instruction authority.

## Platform

web

## Users

Curious beginners up to developers, learning quantum computing on their own, on phone and desktop. Many readers are not native English speakers.

## Product Purpose

Quantum Computing Central teaches quantum computing from A to Z: principles, algorithms and terms. Success: a visitor understands a concept by playing with it, then moves to the next stop.

## Positioning

Learn by doing, not reading: lessons come with interactive labs in the browser, each lab says honestly what it is (exact simulation, ideal odds, math calculation, classical demo, resource model), three reading levels retell the same lesson, and a map shows how topics connect.

## Current product

- [Curriculum](docs/curriculum.md): 12 regions, 62 lines, 530 planned stops.
- Built: 340 stops. Foundations (51), Gates and circuits (52), Algorithms (90), Math toolkit (40), Complexity and theory (27), Quantum information (33), Protocols and crypto (6), Hardware and machines (9), Error correction and fault tolerance (31), Industry and business (1). The other 190 are planned on the map.
- All 340 built stops have their immediate Needs built. First stop: probabilistic-bits.
- All 340 built stops include a Guess activity and a model-labelled lab. A blog sits beside the courses. A timeline page and home section list 30 sourced events, each linked to its lesson. A FAQ page answers five questions about the site, and each lesson ends with two questions built from its answer and its myth.
- The curriculum and reference registry drive the map, prerequisites and Learn more picks. Lesson and post files live in `src/content/`.
- Scientific evidence and release status are separate from built counts. See the [audit standard and evidence index](docs/audits/README.md), [coverage inventory](docs/audits/coverage.json) and [live GitHub issues](https://github.com/alinademi/quantum-algos/issues). A fingerprint match is not a proof or certification.
- [Previous operating and repair history (pinned)](https://github.com/alinademi/quantum-algos/blob/d88bd2a824250565870addf944d621617d5c5bc7/PRODUCT.md) is preserved in Git; old audit verdicts refer only to their recorded revisions and scope.

## Lesson kit

| Piece | Status |
|---|---|
| Three reading levels (kid, student, engineer) with a depth dial | Built |
| Answer and myth (claim, then the truth) | Built |
| Lab with a model badge and a "Not shown" line | Built |
| Step through a circuit (GateLab Back and Next) | Built |
| Learn more links | Built; free, exact reader access is a verification requirement, not a site-wide pass |
| Map of regions and lines | Built |
| Four ways to see one state (words, ket, matrix, circuit) | Planned |
| Guess then run (predict before the lab answers) | Built: all 340 built lessons |
| Gate golf (reach a target with the fewest gates) | Planned |

## Capabilities and Constraints

- Free. No accounts or backend yet. Only the chosen reading level is saved, in localStorage.
- Stack: Astro + MDX. Labs are plain web components with TypeScript math, no React.
- CI uses a verified green baseline to select applicable checks. Runtime changes use locked dependencies, type-check, math tests, build, representative Chromium checks on twelve pages at four widths and local reference rules. Registry/checker or uncertain changes run full CI; audit-only docs use evidence and review checks. Exact-tree main merges may reuse successful branch CI. Weekly CI runs the full suite and live-link replay, not proof of source authenticity. Manual source and accessibility gates remain in AGENTS.md. Cloudflare Workers Builds deploys the `deploy` branch; see [docs/deploy.md](docs/deploy.md).
- Mobile first. SEO, AEO and GEO matter: all reading levels stay in the HTML.
- The home page will later become a company page; courses become secondary. Sections stay self-contained.

## Brand Commitments

- Name: Quantum Computing Central.
- Voice: plain, short, small words. No em dashes.

## Evidence on Hand

- Stable scientific claim record sample (#340): six records with explicit evidence status, pinned anchors, dependencies and a structural CI guard. See [claim records](docs/audits/claims.md). No learner UI or new audit certification.

Lesson and post content in `src/content/`. No testimonials, customers, user counts or press exist. Do not invent them.

## Product Principles

- Show the idea working before the math.
- Exact science. Every lab says what it is. Reading links must be free, require no login and open at the cited part; scanned papers require page-image verification. Follow the source gate; global checks remain separate.
- One concept graph, many views.
- Same content for every level; only the telling changes.
- Small and fast beats clever.

## Accessibility & Inclusion

Target: WCAG 2.2 AA on every page and keyboard and screen reader support for every widget. [Browser regression checks](docs/browser-checks.md) are representative, not universal conformance.
