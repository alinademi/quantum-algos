# Full reference link replay (#523), 2026-12-05

Claude. Command: `python3 scripts/check-ref.py docs/references.md --links` on branch `issue-523-reference-links` (registry and lessons as on `main` plus the fixes below).

| Run | Result |
|---|---|
| First full run, `main` 778cf74 (#429 gate) | 911 sources, 1693 lesson links, 101 problems: 4 page mismatches, 97 links blocked by this environment's host allowlist |
| After the owner allowed the 60 hosts | 26 problems: 11 page mismatches, 6 connection resets, 9 scanned PDFs needing OCR |
| After 11 Part and page fixes (15d5c8f) and Tesseract | 6 problems: 3 page mismatches, 3 connection resets |
| Final, after the OCR fallback (c55699b) and 2 pick fixes (d414ac8) | **5 problems, all connection resets** |

**Fixes, each checked against the page body:**
- 11 Parts and pages (15d5c8f): each Part now names text found on its cited page; real errors fixed for deutsch-1985 (page 5), bernstein-vazirani (Section 8.4) and feynman-1982 (Section 4).
- Checker (c55699b): a scanned reprint can carry a text layer with only its running header, so the page check never reached OCR. It now retries with OCR before failing. Landauer 1961 page 5 shows "4. Logical irreversibility and entropy generation" by OCR. Tests: two new cases, both failing before the fix; 15/15 pass after.
- shor-code (d414ac8): the nine-qubit encoding and recovery are on page 2 of Shor 1995, not page 1.
- qtm.mdx:29: the inline Deutsch (1985) link moves from page 3 (Section 1, the Church–Turing principle) to page 5, where Section 2, quantum computers, starts; the same fix as the registry pick. The yao-1993-circuit Part now names the page of each part.
- quantum-parallelism (d414ac8): the Holevo 1973 pick was the Russian original, which cannot show an English Part. de Wolf §15.2, p. 140, states Holevo's theorem in English.

**Remaining 5, blocked by this environment, not shown to be broken.** Both hosts are on the environment's allowlist. Every attempt (the checker, then curl several times) ended in "Connection reset by peer"; the agent proxy reports `ws_closed_mid_exchange` (the tunnel to the egress proxy closed before the exchange completed). m.mathnet.ru answered once during an earlier run, and the number of resets varied between runs (6, 3 and 5), so the cause is the egress path, not the pages. `--links` opens picks and lesson links, not the URLs in Sources rows; two Sources rows on the same hosts, holevo-1973-bound (m.mathnet.ru, now with no pick) and uhlmann-1976-transition (www.physik.uni-leipzig.de), are therefore also unverified here.

| Lesson link | Host | Used for |
|---|---|---|
| data-processing.mdx:28 | www.physik.uni-leipzig.de (Uhlmann 1977, author copy) | historical credit for monotonicity of relative entropy |
| strong-subadditivity.mdx:46 | www.physik.uni-leipzig.de (Uhlmann 1977) | same |
| holevo-bound.mdx:34 | www.mathnet.ru (Holevo 1973, journal page) | historical original |
| concatenated-codes.mdx:52 | www.mathnet.ru (Kitaev 1997, journal page) | historical original |
| threshold.mdx:50 | www.mathnet.ru (Kitaev 1997) | same |

No legal free replacement was found for Uhlmann 1977: Springer requires a login, and Project Euclid (allowed for this check) answers scripts with a bot challenge, which was not bypassed. Next action: replay these 5 links from a network whose egress reaches the two hosts, or after the environment's egress is fixed. Until then, any lesson audit that relies on them stays blocked on this gate.
