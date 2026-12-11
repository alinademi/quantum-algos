# Batch 16 historical originals ([#485](https://github.com/alinademi/quantum-algos/issues/485))

Claude, 2026-12-11, on `main` at `4ee6b6eb`. Owner decision on #485 (2026-12-11): accept the batch 15 pattern ([#476](batch-15-historical.md)). Record the source-access gap and the legal route to the original body, keep the lesson claim to what free sources support, and do not block #52, #57 or #412 on the paywalled copy. The audit README rule for restricted originals applies: use an accessible primary source, without pretending the original was read.

The second original in #485, Cai, Winter and Yeung (2004), is not a gap: its original body was read under [#488](batch-16-fix-488.md) (§5, Theorem 3, Eqs. 24–25, PDF p. 15 = printed p. 40). It was not rechecked here.

## Schumacher and Westmoreland 1997 (schumacher-1997-classical)

| Item | Record |
|---|---|
| Work | Benjamin Schumacher and Michael D. Westmoreland, Sending classical information via noisy quantum channels, Phys. Rev. A 56(1), 131–138 (1997), DOI 10.1103/PhysRevA.56.131. |
| Passage needed | Their statement and proof of the classical capacity (HSW) coding theorem, with its assumptions. |
| Lesson location | `classical-capacity.mdx:3` (answer names the Holevo–Schumacher–Westmoreland coding theorem) and `classical-capacity.mdx:28` (engineer level: the HSW rate and its credit). |
| Status here | Not read. No lawful, free, logged-out copy found. |
| Places searched | 2026-12-06 to 2026-12-09 (#485 comments): APS abstract page (metadata only); APS PDF (HTTP 403); APS Harvest full text (HTTP 401); APS accepted-manuscript route (HTTP 403); OpenAlex (closed); OpenAIRE (publisher record only); INSPIRE (no documents); Semantic Scholar (CLOSED, blank PDF URL); arXiv API by exact title, journal, DOI and both authors (no match; quant-ph/9709058, 9801014, 9912122, 9912039 and 9702049 are other works); Westmoreland's Denison paper list (no file) and Denison faculty records 1048/1049 (mismatched, no body). 2026-12-11 (#485 source-search comment): OpenAlex again (the Digital Kenyon record physics_publications/287 returns HTTP 404); CORE record 125898833 (no download); Wayback capture 20040312083936 of Westmoreland's papers page (lists the paper, no file; the papers folder holds 7 other PDFs); Wayback CDX for Schumacher's Kenyon pages (course files and a vita only); the cpt.univ-mrs.fr course folder used for schumacher-1995-coding (no 1997 file); two web searches (APS, Semantic Scholar and citing papers only); fatcat (timed out). |
| Legal route | APS purchase or library document delivery of PRA 56, 131–138; the authorized reprint in Macchiavello, Palma and Zeilinger (eds.), Quantum Computation and Quantum Information Theory, World Scientific, DOI 10.1142/9789810248185, pp. 199–206, through a library; or a copy from an author. |
| Free sources used instead | Watrous, The Theory of Quantum Information (TQI), and Holevo 1998, below. Both credit and prove the theorem; neither is the original. |

### What the free sources support

- [Watrous TQI, §8.5 Bibliographic remarks, printed p. 558](https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=566) (PDF p. 566): "Holevo (1998) and Schumacher and Westmoreland (1997) independently proved the Holevo–Schumacher–Westmoreland theorem (Theorem 8.27)", both building on Hausladen, Jozsa, Schumacher, Westmoreland and Wootters (1996). This supports the lesson's historical credit.
- [Watrous TQI, §8.1.2, printed p. 476](https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=484) (PDF p. 484) onward: classical-to-quantum product state channel codes (Definition 8.18, PDF p. 486); Theorem 8.27 (PDF p. 498, printed p. 490), C(Φ) = lim χ(Φ^⊗n)/n for a channel Φ between complex Euclidean (finite-dimensional) spaces. Its proof (PDF pp. 498–499) first shows χ(Φ) ≤ C(Φ) with product state codes, using Theorem 8.26.
- [Holevo, arXiv:quant-ph/9611023v1](https://arxiv.org/pdf/quant-ph/9611023v1#page=3) (only version, 14 November 1996; IEEE Trans. Inf. Theory 44, 269 (1998)): §1–2, a classical-quantum channel i ↦ S_i with finite input alphabet on a d-dimensional space, product signal states S_u = S_{i1} ⊗ … ⊗ S_{in}, any decoding measurement on H^⊗n; PDF p. 3, Theorem, Eq. (5): C = max_π [H(Σ π_i S_i) − Σ π_i H(S_i)].

### Re-check of the lesson statement

`classical-capacity.mdx:28` says the HSW theorem gives the achievable one-use optimized Holevo rate with product encoding and collective decoding. Take a memoryless channel N on finite-dimensional spaces and any finite ensemble {p_x, ρ_x}. Put S_x = N(ρ_x). Codewords ρ_{x1} ⊗ … ⊗ ρ_{xn} sent through N^⊗n arrive as S_{x1} ⊗ … ⊗ S_{xn}, which is Holevo's product signal model, and his decoder is a joint measurement on all n outputs. So Holevo's Eq. (5) makes every rate below χ({p_x, N(ρ_x)}) achievable with product inputs and collective decoding. Maximizing over ensembles gives χ*(N); the supremum is a maximum over ensembles with (dim X)² members (Watrous, Definition 8.8 and Eq. (8.16), PDF p. 478), so χ*(N) is attained by one finite ensemble and every rate below χ*(N) is achievable. That is the lesson's statement, and the regularized formula in the next line is Watrous's Theorem 8.27. The converse direction (no better rate with product inputs) is Holevo's upper bound C ≤ max_π ΔH(π) on PDF p. 2, which the lesson does not need here.

### Change made

- `classical-capacity.mdx:28`: names the theorem in full on first use, credits Holevo (1998) and Schumacher and Westmoreland (1997) as independent proofs through Watrous §8.5 (new link at PDF p. 566), and says the proofs followed are the free ones in Holevo (1998) and Watrous, Theorem 8.27. The kid and student levels do not name the theorem or its authors; the answer names the theorem only. No change there.
- Registry row `schumacher-1997-classical`: marked paid, body not read, with the free credit and proofs and a pointer here.

## Source manifest

Fetched logged out on 2026-12-11 with curl. arXiv bodies are under the arXiv license; TQI is the author's free online book. None allows committing a copy here, so bodies are working copies outside Git; re-fetch with the URLs and compare the hashes.

| Key | URL opened | Version | HTTP | Bytes | SHA-256 | Locations checked |
|---|---|---|---|---|---|---|
| watrous-tqi | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf | 598-page PDF served on 2026-12-11 | 200 | 2,459,123 | `c8f30116586435fc265273b09ca2d63f4912a5d4b8901db1ada84b03373c6325` | PDF p. 478 (Definition 8.8, Eq. (8.16)); PDF pp. 484–486, 498–499 (§8.1.2, Theorem 8.27); PDF p. 566 (§8.5) |
| holevo-1998-capacity | https://arxiv.org/pdf/quant-ph/9611023v1 | arXiv v1 | 200 | 105,281 | `f09a742aa85c20fff66850828d2e4afe65d9af4aed4289bfd1e4cd84905358b4` (same as the #485 checkpoint of 2026-12-08) | PDF pp. 1–3, model and Theorem Eq. (5) |
| (not registered; same authors, other work) | https://arxiv.org/pdf/quant-ph/9912122v1 | arXiv v1 | 200 | 105,004 | `40a3368d9d653fcb48c919a9e1009b079a2efa1918354a459093efe08a3d77df` | PDF p. 2 credits Holevo and Schumacher–Westmoreland; its reference [5] prints the wrong volume and page. Context only, not used as evidence. |
