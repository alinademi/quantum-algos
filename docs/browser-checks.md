# Browser regression checks

[#329](https://github.com/alinademi/quantum-algos/issues/329), implemented against main `51bb730fb68588d5b4d268667ccbdcfc6d05e6f9`.

## Run

With Node 22 (as in CI):

```sh
npm ci
npx playwright install --with-deps chromium
npm run build
npm run test:browser
```

Use `npx playwright install chromium` if Chromium system libraries are already installed. The tests launch a loopback-only Astro preview of the built `dist` directory and clean up the browser and server. The normal CI run downloads the Chromium revision shipped with the pinned Playwright dependency. An existing Chromium executable can be supplied for a restricted local environment via `QCE_BROWSER_EXECUTABLE=/absolute/path/to/chromium`; that is not the CI configuration.

Run a focused test without skipping assertions within it:

```sh
node --test --test-name-pattern='^320px /learn/hadamard/$' scripts/browser.test.mjs
```

## Coverage

The 36 tests exercise each of these nine pages at 320, 390, 768 and 1280 CSS pixels:

| Route | Interaction |
|---|---|
| Home | Tab to the skip link and activate it |
| Map | Search with no results, then locate Hadamard |
| Words, blog index and blog entry | Load built pages |
| Binary | Valid XOR, invalid-input stale result removal, reset |
| CNOT | Keyboard Next/Back, concurrence 0 → 1 → 0 and back |
| Hadamard | Independent wrong and right Guess, answer reveal, keyboard slider and preset, deterministic reduced-motion batch result |
| Measurement | Keyboard state preparation, fresh-copy mode, ten deterministic runs, clear |

Every route checks the HTTP result, landmarks, real browser console/page errors and horizontal page overflow. All four lessons switch through all three levels by keyboard, check the selected level matches the visible text and localStorage, inspect native MathML in the engineer level (including keyboard access to any overflowing displayed equation), test the lab, and recheck overflow.

Axe runs on the **whole document**, with WCAG 2 A/AA, 2.1 A/AA and 2.2 AA rule tags (84 total scans: 20 site and 64 lesson-state scans). It fails on any violation and logs the IDs of rules that need manual review. All contexts request reduced motion, and Hadamard checks the actual immediate lab result and disabled CSS transition. The assertions use independently known outcomes (XOR and the CNOT/H identities), not the component's answer data attribute.

Limits: this is a representative Chromium regression gate, not full coverage of all lessons, controls, screen sizes, browsers, visual states or WCAG 2.2 AA criteria. An axe incomplete/manual review result is not evidence of conformance. Native assistive-technology and manual accessibility work remains separate under #8 and #10–#19.

## Dependency choice

Playwright 1.65.2 and axe-core 4.14.1 are exact dev-only dependencies. Both are stable and compatible with CI's Node 22. Playwright drives actual controls and the browser layout; axe provides a maintained rule engine rather than a hand-written accessibility approximation. Node's existing test runner handles assertions and failure status; there is no second test framework.

Official documentation: [Playwright library](https://playwright.dev/docs/library), [browser install](https://playwright.dev/docs/browsers), [release notes](https://playwright.dev/docs/release-notes#version-165), [axe-core v4.14.1 release](https://github.com/dequelabs/axe-core/releases/tag/v4.14.1) and [axe-core API at v4.14.1](https://github.com/dequelabs/axe-core/blob/v4.14.1/doc/API.md).

## Negative control and local run

From the built site, temporarily remove the home page's `lang="en"` attribute in `dist/index.html`. Run the same gate narrowly:

```sh
node --test --test-name-pattern='^320px /$' scripts/browser.test.mjs
```

Observed exit 1, one failing test, exact axe violation `html-has-lang` targeting `html`. Then restore the original built HTML byte for byte (`cmp` succeeded). This was a test-only mutation of an untracked build artifact, not a source or test change.

The local run uses Node 24.22.3 and Chromium 158.0.8127.0 through the explicit executable override; the Playwright CDN was unavailable in this restricted environment. The pinned CI installation was checked with Playwright's `install --dry-run chromium` (Chrome/Headless Shell 159.0.8154.6, revision 1255); neither that download nor a hosted GitHub Actions run is claimed locally. The Astro production build completed for 345 pages.

Clean run after restoration: **36/36 passed** (0 failed, cancelled or skipped), **84/84 axe scans without violations**; elapsed 241 seconds in the shared local environment. Axe marked `color-contrast` for manual review in 72 scans and no incomplete rule in the other 12. This is not a full accessibility certification.
