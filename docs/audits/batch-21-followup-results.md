# Batch 21 follow-up check results (2026-12-05 Pacific)

Exact candidate: 82f5e839171e778e3b55075a9a00212376bca694. Compared PRODUCT, curriculum, reference registry and every stop with local files; no difference. git diff --check from original main exits 0. The separate six published proof/evidence blobs exactly match local git hashes; independently reviewed.

- npm test: exit 0; 3269/3269 passed, 0 failed.
- npm run typecheck: exit 0; 805 files, 0 errors/warnings, 181 hints.
- npm run build: exit 0, 345 pages.
- node docs/audits/batch-21-check.mjs: exit 0, 267 menu rows, 128 decoder masks, 32768 Hamming words, 2077 CSS pairs, 32 CNOT basis/branch pairs, 10 Guess keys.
- python3 docs/audits/batch-21-proof-followup.py: exit 0; output exactly in batch-21-proof-followup.log. Observer reproduced.
- QCE_BROWSER_EXECUTABLE=<local Chromium> node docs/audits/batch-21-browser.mjs: exit 0, Chromium 158.0.8127.0, axe 4.14.1, 80 viewport/theme combinations, 240 level panels, 160 control trials, 0 automated violations, 0 page errors/layout problems. Manual color-contrast and native AT remain unresolved.
- python3 docs/audits/batch-21-followup-sources.py <local-cache>: exit 0, three PDFs HTTP 200, unencrypted, exact body hashes and source sections in batch-21-followup-source-results.json. Official both Kitaev editions downloaded and inspected; redistribution permission not established, copies kept outside Git. Reproducible download script included.
- python3 docs/audits/batch-21-followup-replay.py <original-cache> <new-cache>: exit 0; 30 Learn more picks, 91 external occurrences, 121 unique verified bodies, 0 scoped canonical mechanical/anchor/page problems. Observer independently replayed.
- timeout 120 python3 scripts/check-ref.py docs/references.md --links: exit 124, no output before timeout. Repository-wide live registry gate remains unverified; scoped cached-body replay is not a substitute. Original link failures and prior candidate checks retained in original source results.
- Independent review: [#417 FAIL](https://github.com/alinademi/quantum-algos/issues/417#issuecomment-7434168074), [#522 FAIL](https://github.com/alinademi/quantum-algos/issues/522#issuecomment-7434167852). New P1 boundary and P6 routing proof accepted within specified models, corrected CCZ scope, verified history. Full P2 exact malignant enumeration, P4 circuit and deformation graph, P7 general geometry/noisy gauge family, release gate and any uncompleted original claim/display/AT checks remain open. No approval, merge or close.
