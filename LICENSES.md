# Licenses

Quantum Computing Central uses two open licenses and leaves some files under their own terms.

| What | Paths | License |
|---|---|---|
| Our code | See "Code" below | [MIT](LICENSE) |
| Our written content | See "Content" below | [CC BY 4.0](LICENSE-CONTENT.md) |
| Other people's work | See "Not covered" below | Their own terms |

The [LICENSE](LICENSE) file is the exact MIT text and covers only the code paths below. It does not cover the content or the excluded files.

## Code (MIT)

- `src/` except `src/content/`: pages, layouts, components, styles, `src/lib` (simulators, tests, helpers)
- `scripts/`
- `.github/` workflows and templates
- `astro.config.mjs`, `tsconfig.json`, `wrangler.jsonc`, `package.json`, `package-lock.json`, `.gitignore`
- `public/favicon.svg`, `public/robots.txt`
- Code files in `docs/audits/` (`.mjs`, `.py`, `.sh`, `.patch`)

## Content (CC BY 4.0)

- `src/content/` (all lessons and posts)
- All of `docs/`, except `docs/audits/sources/` and the code files listed under Code
- `PRODUCT.md`, `AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`
- `public/llms.txt`

`docs/references.md` and the audit reports name and quote sources. The names, titles and short quotes belong to their authors. Only our own words are under CC BY.

## Not covered (keeps its own terms)

| Path | What it is | How we know | Terms |
|---|---|---|---|
| `docs/audits/sources/401/quek-2210.11505v3.pdf` | Quek et al. paper (arXiv) | arXiv abstract page arxiv.org/abs/2210.11505, checked 2026-12-11 | CC BY 4.0; credit the authors |
| `docs/audits/sources/401/takagi-2109.04457v5.pdf` | Takagi et al. paper (arXiv) | arXiv abstract page arxiv.org/abs/2109.04457, checked 2026-12-11 | CC BY 4.0; credit the authors |
| `docs/audits/sources/410/pan-2022-sycamore.pdf` | Pan et al. paper (arXiv) | arXiv abstract page arxiv.org/abs/2111.03011, checked 2026-12-11 | CC BY 4.0; credit the authors |
| `docs/audits/sources/410/hoefler-2023-disentangling.pdf` | Hoefler et al. paper (arXiv) | arXiv abstract page arxiv.org/abs/2307.00523, checked 2026-12-11 | CC BY 4.0; credit the authors |
| `docs/audits/sources/410/dalzell-2023-survey.pdf` | Dalzell et al. survey (arXiv) | arXiv abstract page arxiv.org/abs/2310.03011, checked 2026-12-11 | CC BY-SA 4.0; credit the authors; share-alike applies |
| `docs/audits/sources/511/sarovar-2020.pdf` | Sarovar et al. paper (Quantum journal) | Quantum PDF footer | CC BY 4.0; credit the authors |
| `.claude/skills/ui-styling/` | Skill files from `nextlevelbuilder/ui-ux-pro-max-skill` | `skills-lock.json`; has its own `LICENSE.txt` (Apache 2.0) | Apache 2.0 |
| `.claude/skills/banner-design/`, `brand/`, `design/`, `design-system/`, `slides/`, `ui-ux-pro-max/` | Skill files from `nextlevelbuilder/ui-ux-pro-max-skill` | `skills-lock.json` | Terms of its source; not covered |
| `.claude/skills/design-taste-frontend/` | Skill files from `Leonxlnx/taste-skill` | `skills-lock.json` | Terms of its source; not covered |
| `.claude/skills/impeccable/` | Skill files from `pbakaus/impeccable` | `skills-lock.json` | Terms of its source; not covered |

The five arXiv licenses were checked on their arXiv abstract pages on 2026-12-11 (2210.11505, 2109.04457, 2111.03011, 2307.00523: CC BY 4.0; 2310.03011: CC BY-SA 4.0). Sarovar's license is from the Quantum PDF footer. The PDFs are copies kept for review.

Libraries we install (listed in `package.json`) are not in this repository. They keep their own licenses.

If a file is not listed and you doubt who owns it, ask in an issue before you reuse it.
