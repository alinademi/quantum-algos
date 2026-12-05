# Production performance baseline (#351)

**Pinned source:** `410dcd488ddb0884a8b6969db8b1f296955c0da1` (tree `b6087c92a102338047566db766f555a7cb57e897`). Fresh production build, 345 HTML files, SHA-256 file-content manifest fingerprint `7ab4ad7b8f9b02b1224511f7fd0d7cfdcce6e10153910d764bcc4c31db6bc494`. Build-generated IDs can vary between builds; this identifies the measured build, not a guarantee of deterministic byte equality. No product source changes.

## Reproduce and interpret

```sh
npm ci
ASTRO_TELEMETRY_DISABLED=1 npm run build
ASTRO_TELEMETRY_DISABLED=1 node docs/audits/performance-351.mjs > performance.jsonl
ASTRO_TELEMETRY_DISABLED=1 node docs/audits/performance-351.mjs --hero-only > hero-runtime.jsonl
```

Use the pinned Playwright browser or set `QCE_BROWSER_EXECUTABLE` to an available Chromium. Raw output is checked in as gzip JSONL; use `gzip -dc`. The run used Node 24.22.3, Chromium 158.0.8127.0, Linux x64, shared AMD EPYC 9V74 host (9 reported logical CPUs, ~10.45 GB reported memory), Astro local HTTP preview; no third-party analytics or live site traffic. Test normal motion, light theme; 1280×900 desktop DPR 1 no emulated CPU/network slowdown, and 390×844 mobile-shaped viewport DPR 2 touch, CDP 4× CPU slowdown, 150ms latency, 200,000 B/s download and 93,750 B/s upload. Actual browser UA remained HeadlessChrome Linux; this is not a physical phone. HTTPS blocked by CDP, preview telemetry disabled. Each of four routes has 3 paired fresh-context cold and same-context warm reload runs, cache enabled, sequential measurements, fixed 1.5s observation after load and font-ready wait. Preview responds gzip with no-cache and revalidation; hosted cache/compression policies are unknown.

These are local lab measurements, not field Core Web Vitals, actual device/connection timings, percentile estimates or release guarantees. LCP here is the observed browser entry during the fixed observation, not a field metric. Interaction timing is capture-event dispatch to second requestAnimationFrame, including browser handler/layout opportunity, not INP or total lab animation completion. CPU time below is CDP cumulative TaskDuration/ScriptDuration deltas in renderer wall-time units under each profile, not host CPU utilization. Browser JS heap endpoints are not total resident/GPU memory.

## Static build

| Build content | Files | Raw bytes | Summed gzip bytes (text only) |
|---|---:|---:|---:|
| HTML | 345 | 14,032,997 | 3,069,404 |
| JS | 356 | 1,172,577 | 572,905 |
| CSS | 13 | 113,695 | 44,324 |
| WOFF/WOFF2 | 34 | 357,528 | n/a |
| SVG | 1 | 386 | 195 |
| Total | 749 | 15,677,183 | n/a |

Gzip estimates are per-file zlib compression; not CDN sizes. Preview's actual encoded HTML matched these four per-route estimates. Resource Timing transfer is browser-reported document plus captured resource entries, including estimated HTTP header overhead; not a packet-level capture. Five WOFF2 Resource Timing entries per measured cold route totaled 76,712 encoded bytes; home and beginner used six loaded FontFace objects and six CDP font responses, so do not treat five entries as exhaustive requests. Local font names/weights in Layout.astro. Cold mobile last recorded font response median ~1.20s for home/beginner, 1.23s advanced, 1.79s map. Warm reload revalidated resources (120 font, 102 script, 36 stylesheet 304s across 24 loads); no assertion of immutable caching.

| Route | HTML raw / gzip bytes | Observed cold transfer bytes | Warm transfer bytes | DOM elements |
|---|---:|---:|---:|---:|
| Home | 20,428 / 4,826 | 122,522 | 3,900 | 341 |
| Map | 1,992,818 / 178,825 | 289,239 | 2,400 | 28,322 |
| Beginner: probabilistic bits | 37,434 / 7,970 | 124,122 | 3,600 | 662 |
| Advanced: Szegedy walks | 38,278 / 9,061 | 137,064 | 4,800 | 521 |

## Load baseline (milliseconds)

Median (min–max), n=3 for each cell. All 48 loads completed without uncaught page errors. FCP and observed LCP were equal for these 48 runs; the LCP candidate is recorded in raw results.

| Profile / route | Cold load | Warm load | Cold observed LCP | Warm observed LCP |
|---|---:|---:|---:|---:|
| Desktop home | 105 (82–132) | 35 (32–53) | 72 (64–104) | 32 (28–40) |
| Desktop map | 478 (423–649) | 411 (383–1,099) | 260 (232–264) | 132 (132–560) |
| Desktop beginner | 70 (66–85) | 43 (42–51) | 52 (52–68) | 44 (44–52) |
| Desktop advanced | 68 (58–81) | 40 (37–51) | 68 (52–68) | 32 (32–56) |
| Mobile home | 1,200 (1,184–1,205) | 730 (727–735) | 648 (628–656) | 400 (400–400) |
| Mobile map | 3,507 (2,891–3,592) | 3,174 (2,594–3,276) | 1,224 (1,156–1,264) | 1,616 (512–1,768) |
| Mobile beginner | 1,206 (1,191–1,258) | 728 (717–748) | 644 (632–696) | 412 (392–424) |
| Mobile advanced | 1,244 (1,227–1,281) | 716 (707–739) | 652 (636–688) | 424 (404–456) |

## Interaction and bottleneck

| Control (three warm runs per profile) | Desktop ms (min–max) | Mobile ms (min–max) |
|---|---:|---:|
| Map enter Grover | 29.4–29.9 | 180.4–250.1 |
| Map enter nonsense query | 21.5–24.7 | 38.6–52.1 |
| Map clear query, restore all 530 stops | 156.3–294.0 | 733.1–1,823.0 |
| RandomBit Flip 100, event-to-frame (100 total verified separately) | 22.3–27.5 | 31.7–36.8 |
| Szegedy GateLab reflection pairs 4→0→2 (9 actions per profile) | 21.5–26.3 | 17.4–26.3 |

Map cold mobile max long-task duration 559–915ms; warm 817–1,214ms, observed during navigation/dwell (before scripted controls). The map is a measured bottleneck, not a proven historical regression. Static HTML parser inventory: 530 article tiles, 62 line tracks, 8,799 circle elements, 4,304 anchors, 597 details elements; region view is ~1.84 MB of markup before the by-line div, which is also present in HTML and merely hidden by CSS. Source: map.astro, map/Tile.astro, map/Cloud.astro, map/Track.astro. Finder.run toggles class on all tiles/tracks/items, so restoring the full rendered grid is a candidate bottleneck. The baseline alone does not isolate parsing/layout/drawing CPU cost into individual functions; profile before changes. Suggest investigate map reset/render performance during the scoped map repair #535 or create a performance follow-up after the owner sets a budget. No historical regression can be established from this first baseline; no speculative fix ticket or rewrite.

## Lab runtime and retained heap

Time-evolution Precession: three fresh contexts per profile, time-slider starts at zero. In each, sample 3s visible-idle, 3s visible-running, scroll completely offscreen and sample 4s while still logically playing, return and sample 1.5s running, then explicitly pause and sample 3s. Sample readout and CDP metrics at endpoints (plus small measurement overhead). 6/6 runs: offscreen and paused time did not advance; resumed time advanced. No uncaught errors.

| Precession window | Desktop TaskDuration delta (seconds) | Mobile TaskDuration delta (seconds) |
|---|---:|---:|
| Visible idle, 3s | 0–0.01 | 0.02–0.07 |
| Visible playing, 3s | 0.80–0.87 | 3.02–3.06 |
| Offscreen playing, 4s | 0–0.01 | 0.01–0.07 |
| Resumed playing, 1.5s | 0.45–0.57 | 1.54–1.57 |
| Visible paused, 3s | 0–0.01 | 0.01–0.05 |

Mobile visible animation is costly here: near the entire sampled window is recorded as renderer tasks, 101–124 layout operations in 3s vs 180–181 desktop; layout count is not frame rate. ScriptDuration was 0.77–0.83s mobile vs 0.18–0.20s desktop. Source Precession.astro step calls sync/draw each RAF; onSeen stops pending RAF and resumes when visible. The samples confirm stopping/resuming; the active cost justifies profiling before increasing visual complexity. This is an emulated-load finding, not an established leak or physical phone performance.

Five additional 0.5s play/pause cycles per context, forced GC after each: initial collected JS heap 2.317–2.364 MB (decimal), fifth-cycle 2.671–2.756 MB. Across individual runs, first-to-fifth additional retained heap 23.5–111.7 KB, node count stayed 1,630 after first cycle (1,625 baseline). Small warm-up retention is visible, no unbounded growth proved in five cycles; this does not establish absence of leaks over long sessions, other tools, detached DOM or GPU/canvas buffers.

Home DoubleSlit: three fresh contexts per profile; actual Space toggles the path-mark switch (new 9,000-detection experiment), then show canvas, sample 3s; scroll fully below canvas, sample 4s; resume 1.5s, wait for exact 9,000, settle 1s, sample 3s idle. Initial direct click on the visually hidden checkbox was intercepted by its decorative track; the final harness uses keyboard activation. The six successful reruns had no uncaught page errors and identical build fingerprints. Offscreen counts held steady in all six, resumed counts increased, settled counts stayed 9,000.

| DoubleSlit window | Desktop TaskDuration delta (seconds) | Mobile TaskDuration delta (seconds) |
|---|---:|---:|
| Visible sampling, 3s | 0.41–0.47 | 1.38–1.86 |
| Offscreen sampling, 4s | 0.03–0.04 | 0.11–0.13 |
| Resumed sampling, 1.5s | 0.21–0.26 | 0.81–0.93 |
| Visible settled, 3s | 0 | 0.01 |

Offscreen and settled windows had zero new layouts. This supports intended pause and idle behavior for these two bounded animation paths; it is not a prolonged endurance test, cross-browser test or native-device measurement. The home animation's accessibility pause-control finding stays tracked by #537; offscreen optimization is not an accessible pause control.

## Proposed budget, owner agreement pending

Use the same repeatable local production benchmark (three fresh-context cold/warm pairs per route/profile; compare median and range, not p95). These are conservative initial regression ceilings based on rounded measured maxima plus ~15–30% tolerance for shared-runner variability, not promised user-facing values or a license to regress. The map target is an improvement goal, not a passing current criterion.

| Scope | Proposed regression ceiling / target |
|---|---|
| Cold transfer, home and sampled lessons | 160 KB each; map 325 KB. Raw map HTML ≤2.2 MB, gzip ≤200 KB. Record new route baselines rather than assuming these two lessons represent all 340. |
| Mobile-shaped load and observed LCP | Home/sampled lessons ≤1.6s median, ≤2.0s max load; LCP ≤1.0s max. Map ≤4.5s max load (current median 3.5s), ≤2.2s max observed LCP. Track warm separately (map warm is CPU dominated in these runs). |
| Interaction proxy | Beginner/advanced ≤60ms max; map matched/no-match input ≤320/80ms mobile. Map restore no worse than 2.2s mobile or 350ms desktop as temporary regression ceilings; improvement target ≤500ms mobile after profiling. |
| Idle/offscreen lab work | ≤0.15s renderer TaskDuration per 3–4s measured idle/offscreen window with no progression; no growth in retained DOM count after first warm-up cycle, investigate >0.5 MB additional GC'd JS heap across four subsequent play/pause cycles. For active Precession, profile and reduce draw/layout work; do not equate renderer task time with physical CPU or set a synthetic FPS guarantee. |
| Font/cache | Preserve local fonts, no external font network; WOFF2 Resource Timing cold transfer ≤90 KB per sampled route; actual immutable cache/header budgets depend on hosting policy and need deployment evidence. |

No prior pinned measurement supports declaring a historical regression. No analytics added, no speculative infrastructure or application edits. Owner needs to agree or revise these budgets before closing #351. Recommended first optimization investigation: map full-result rendering, then active mobile animation. Keep #535's correctness scope separate from an agreed performance target. Real deployment and physical-device/field metrics remain unmeasured.
