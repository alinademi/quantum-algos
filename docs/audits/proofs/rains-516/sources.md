# Rains #516 source manifest, 2026-12-06

The original lesson and its existing reading picks were previously audited in [#99](https://github.com/alinademi/quantum-algos/blob/issue-99-audit-five-qubit-code/docs/audits/stops/five-qubit-code.md); this follow-up targets the only unresolved mathematical classification dependency. No old source disposition is silently changed. Exact versioned arXiv bodies and metadata fetched with HTTP GET. No full live link replay. No source copies committed.

| Requested URL | Version | HTTP | Bytes | SHA-256 | License |
|---|---|---:|---:|---|---|
| https://arxiv.org/abs/quant-ph/9704043v1 | quant-ph/9704043v1 | 200 | 38865 | `759b4c1e161b1d03ce51e551eae1c3b80b2731a5a2f77e8e3df22d830ac9435d` | arXiv assumed 1991–2003 submission license |
| https://arxiv.org/pdf/quant-ph/9704043v1 | quant-ph/9704043v1 | 200 | 150281 | `ad906a12c2a5ac65e6efa575d72b94b7dd65bcb7d435145284ea8eb26dad3a4c` | arXiv assumed 1991–2003 submission license |
| https://arxiv.org/abs/quant-ph/9704042v1 | quant-ph/9704042v1 | 200 | 38482 | `a0c031b3d6cefae36127a50ce3e7970c93ea0bcd91bd336b3a052d83de80bb11` | arXiv assumed 1991–2003 submission license |
| https://arxiv.org/pdf/quant-ph/9704042v1 | quant-ph/9704042v1 | 200 | 124915 | `a3eb8f90b6e3a2b9a1b412e8f51b3255e18d05854cd568e77386be47698374ed` | arXiv assumed 1991–2003 submission license |
| https://authors.library.caltech.edu/records/v0a29-75k22/files/00817508.pdf?download=1 | IEEE published 2000 | 200 | 287027 | `b77ca3650b1713904c249bd56ed752c5c3a3591be3c8aa7546ef2d117e74bef2` | © IEEE 2000; open author repository copy, no redistribution asserted |

- Rains, Quantum codes of minimum distance two, IEEE TIT 45(1), 266–271 (1999), DOI 10.1109/18.746807, arXiv v1. PDF/printed p. 2 definition of local equivalence and parameters; pp. 5–8 Lemma 6 and Theorem 8; pp. 8–10 Corollaries 9 and 10; p. 13 reference [5] to invariants manuscript. The theorem is local, not merely equivalence after permutations.
- Rains, Polynomial invariants of quantum codes, IEEE TIT 46(1), 54–59 (2000), DOI 10.1109/18.817508, arXiv v1: PDF/printed pp. 3–4 definition of local contractions; pp. 5–7 common-arrow and fixed-point reductions and Lemmas 4–5; pp. 8–9 Theorem 6, specifically the vanishing pair commutator. We independently derive this part, not all general polynomial invariant theory.
- Published version of the invariants paper recovered from the Caltech author repository. PDF pp. 5–6 (printed pp. 58–59), Theorem 6 and nonnegative commutator argument; math glyphs in text extraction incomplete so arXiv v1 is the exact formula source. The initial web open to PDF was unavailable; direct GET followed the repository download redirect and returned HTTP 200 and PDF bytes. Stable requested URL above; expiring redirect not stored.
- arXiv license metadata for both old papers: http://arxiv.org/licenses/assumed-1991-2003/. Metadata for the published invariants paper from the downloaded IEEE copy (DOI, year and title); Caltech record https://authors.library.caltech.edu/records/v0a29-75k22 supplies published and submitted versions.

The prescribed standalone metadata lookup `python3 scripts/check-ref.py 10.1109/18.817508` returned MISSING with URLError (DNS resolution failure). The DOI/year/title are independently confirmed by the printed primary publisher PDF, but the metadata-check gate is not passed. The full registry checker is tracked in #516 handoff.
