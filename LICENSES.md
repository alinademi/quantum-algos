[37m# Licenses[0m

[37mQuantum Computing Central uses two open licenses and leaves some files under their own terms.[0m

[37m| What | Paths | License |[0m
[37m|---|---|---|[0m
[37m| Our code | See "Code" below | [MIT](LICENSE) |[0m
[37m| Our written content | See "Content" below | [CC BY 4.0](LICENSE-CONTENT.md) |[0m
[37m| Other people's work | See "Not covered" below | Their own terms |[0m

[37mThe [LICENSE](LICENSE) file is the exact MIT text and covers only the code paths below. It does not cover the content or the excluded files.[0m

[37m## Code (MIT)[0m

[37m- `src/` except `src/content/`: pages, layouts, components, styles, `src/lib` (simulators, tests, helpers)[0m
[37m- `scripts/`[0m
[37m- `.github/` workflows and templates[0m
[37m- `astro.config.mjs`, `tsconfig.json`, `wrangler.jsonc`, `package.json`, `package-lock.json`, `.gitignore`[0m
[37m- `public/favicon.svg`, `public/robots.txt`[0m
[37m- Code files in `docs/audits/` (`.mjs`, `.py`, `.sh`, `.patch`)[0m

[37m## Content (CC BY 4.0)[0m

[37m- `src/content/` (all lessons and posts)[0m
[37m- `docs/` written by us: `curriculum.md`, `references.md`, `brain-dump.md`, `browser-checks.md`, `deploy.md`, the audit reports, `research/`, and our notes and results in `docs/audits/` (reports, evidence, logs, data files)[0m
[37m- `PRODUCT.md`, `AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`[0m
[37m- `public/llms.txt`[0m

[37m`docs/references.md` and the audit reports name and quote sources. The names, titles and short quotes belong to their authors. Only our own words are under CC BY.[0m

[37m## Not covered (keeps its own terms)[0m

[37m| Path | What it is | How we know | Terms |[0m
[37m|---|---|---|---|[0m
[37m| `docs/audits/sources/401/quek-2210.11505v3.pdf` | Quek et al. paper (arXiv) | `docs/audits/repairs/issue-401-mitigation.md` | CC BY 4.0 per that audit record; credit the authors |[0m
[37m| `docs/audits/sources/401/takagi-2109.04457v5.pdf` | Takagi et al. paper (arXiv) | same file | CC BY 4.0 per that audit record; credit the authors |[0m
[37m| `docs/audits/sources/410/pan-2022-sycamore.pdf` | Pan et al. paper (arXiv) | `docs/audits/batch-14-sources.md` | CC BY 4.0 per that audit record; credit the authors |[0m
[37m| `docs/audits/sources/410/hoefler-2023-disentangling.pdf` | Hoefler et al. paper (arXiv) | same file | CC BY 4.0 per that audit record; credit the authors |[0m
[37m| `docs/audits/sources/410/dalzell-2023-survey.pdf` | Dalzell et al. survey (arXiv) | same file | CC BY-SA 4.0 per that audit record; credit the authors; share-alike applies |[0m
[37m| `docs/audits/sources/511/sarovar-2020.pdf` | Sarovar et al. paper (Quantum journal) | `docs/audits/repairs/noise-sources-511.md` | CC BY 4.0 per the PDF footer; credit the authors |[0m
[37m| `.claude/skills/ui-styling/` | Skill files from `nextlevelbuilder/ui-ux-pro-max-skill` | `skills-lock.json`; has its own `LICENSE.txt` (Apache 2.0) | Apache 2.0 |[0m
[37m| `.claude/skills/banner-design/`, `brand/`, `design/`, `design-system/`, `slides/`, `ui-ux-pro-max/` | Skill files from `nextlevelbuilder/ui-ux-pro-max-skill` | `skills-lock.json` | Terms of its source; not covered |[0m
[37m| `.claude/skills/design-taste-frontend/` | Skill files from `Leonxlnx/taste-skill` | `skills-lock.json` | Terms of its source; not covered |[0m
[37m| `.claude/skills/impeccable/` | Skill files from `pbakaus/impeccable` | `skills-lock.json` | Terms of its source; not covered |[0m

[37mThe licenses of the six PDFs come from our own audit records, not from a new check. The PDFs are copies kept for review.[0m

[37mLibraries we install (listed in `package.json`) are not in this repository. They keep their own licenses.[0m

[37mIf a file is not listed and you doubt who owns it, ask in an issue before you reuse it.[0m
