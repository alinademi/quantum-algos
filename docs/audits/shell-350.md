# Shared shell accessibility audit (#350)

Pinned source: `c93452b387a4e657e5f469da622b9c4bbd4de7fa`. Tree: `3478f2008ffc27667e50e5587074b077b585a70d`. Existing production build from this source (345 pages), served locally with Astro preview. Chromium 158.0.8127.0, axe-core 4.14.1. No application files modified.

## Evidence

Run from the repository root after the normal locked install and production build:

```sh
npm run build
node docs/audits/shell-350-browser.mjs > shell-browser.jsonl
node docs/audits/shell-350-manual.mjs > shell-manual.jsonl
```

Optional `QCE_BROWSER_EXECUTABLE` selects installed Chromium; optional `QCE_SHELL_SCREENSHOTS` saves targeted pictures. The checked-in JSONL is actual output from both runs. Browser: five routes (/, /map/, /words/, /blog/, /blog/why-learn-quantum-now/), two themes, four CSS viewport widths (320, 390, 768, 1280), 900px height, reduced-motion preference. 40 default-state visits plus 8 map alternate-view scans, 0 axe violations, 0 uncaught page errors. This is not a WCAG conformance statement. The automated contrast rule returned incomplete entries in 16 default scans (352 node instances) and all 8 line-view scans (3,642 node instances).

| WCAG 2.2 criterion / area | Actual coverage and result |
|---|---|
| 1.3.1, headings and landmarks | One main per visit; Main/Footer nav names, glossary jump nav where present; map region view H1 then H3 region headings (H4 stop tile names), line view H3 line names: structural improvement to consider, not a categorical failure merely for skipped level. Article H1 then H2 sections. |
| 2.4.1, 2.1.1, 2.4.7, 2.4.11 | First Tab reveals skip link; Enter then Tab focuses a main control on all 40 visits. Visible 3px solid focus at that sample. Six shared navigation Tab stops, all 8 width/theme configurations; glossary A jump lands at #letter-A and blog article Enter opens correct article. Map view radios support arrow keys; region chip Space and details Enter work (8/8). Not exhaustive traversal or focus-obscuration proof for every stop. |
| 1.4.3, text contrast | Computed solid background sRGB sample: 85,440 text-node instances checked, zero below normal/large text threshold; 64 uncertain because of gradient/opacity/text shadow or unresolved backing. Does not cover canvas, all interaction states, overlays or every axe-incomplete node. |
| 1.4.11, non-text contrast | Visually inspected light/dark 320px map screenshots and dark focused search; computed unfocused search boundary and filter colors are low contrast: border vs plate 1.37:1 light / 1.52:1 dark; fill vs plate 1.10:1 / 1.04:1; border vs fill 1.51:1 / 1.47:1. A repair must check which boundaries are necessary to identify controls. #536. |
| 1.4.4, 1.4.10 | No document horizontal overflow at any normal viewport; 320 CSS px is the reflow-width proxy. Root font-size 200% proxy at 1280 passes all routes, at 320 fails every route: home +214px, map +248px, words/blog/article +13px. This changes rem-based layout as well as text; not a direct browser zoom or proof of formal criterion failure. #538. |
| 2.5.8, targets | 39,344 sampled visible target instances. 48 small instances, all article inline links (five or seven per visit, inline exception applies); no sampled map/home/glossary/blog-index targets below 24px in either rectangle dimension. No blanket target compliance claim. |
| 2.2.2, auto-motion; reduced motion | All 40 reduced-motion samples report matching preference and no running CSS animation. Normal home hero's automatic DoubleSlit sample count still increases at 5.018s (830), 6.022s (2,244), 7.027s (6,060); controls contain sample-more, path switch and slider, not pause/stop/hide. #537. Reduced CSS sample does not prove every JS animation stops. |
| 4.1.2, 4.1.3, status messages | Map radio, search and details semantics interact with keyboard. But in all 8 configurations, hidden Math chip remains active after switching to By line and entering Grover: live DOM count says 0 of 530 stops and empty state is visible despite three line entries. Actual nonsense query gives zero entries. #535. DOM live text is not spoken native output. |

## Reproducible findings and next steps

- #535: `src/components/map/Finder.astro` / `Track.astro`: region constraint affects region tiles/count, but line visibility has different logic. Reconcile hidden view filters, count semantics and empty state.
- #536: map visual input/selection borders (computed and visual inspection). Preserve strong focused outline; ensure required unfocused control boundary contrast.
- #537: `src/components/home/Hero.astro` and `DoubleSlit.astro`: auto animation exceeds five seconds without a pause/stop/hide affordance; verify actual duration, keyboard control and reduced-motion behavior.
- #538: 320px, root font-size 200% proxy. Home hero span extends right to 534.5px and range/canvas beyond 405px; map line selector right edge 568px; shared header nav extends to 333px. Fix the actual enlarged-text overflow and confirm real browser zoom/text scaling where supported. Not a design rewrite.

No repairs have yet been applied; all four tickets contain the failing acceptance cases. Native screen-reader/manual coverage remains open: no usable Orca/AT-SPI session in this environment despite attempted installation and virtual display setup (X clients cannot attach to Xvfb over its UNIX socket or authenticated loopback TCP). The same native-tool blocker is documented in #510; this audit covers separate shell routes, not that batch. Native spoken names, list and heading structure, live updates, focus, and actual browser zoom plus remaining manual contrast/visual states are not verified. Before closure, resolve #535–#538 and rerun failing cases on reviewed fixes, use an actual native AT/browser environment on the five routes, and record any residual visual checks. No release/WCAG 2.2 AA certification.
