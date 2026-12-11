# References

Learn more links for every stop in `docs/curriculum.md`: Sources, then the picks for each stop, best first.

Rules (under AGENTS.md and the [audit reference gate](audits/README.md#reference-gate-and-local-source-copies-519)):

- Free to read: no paywall, no login, no paid books.
- Each link opens at the topic: a chapter, section or lecture page, a PDF at `#page=N`, or a paper about exactly that stop. `Part` says where to look.
- arXiv papers normally link to the abstract page (it offers HTML and PDF); the actual free body must also be verified. A version-pinned paper, textbook or lecture PDF may link directly to a verified positive page number. Never a doi.org landing page or a site home page for a reader pick or inline citation. A Sources row may identify an official catalogue homepage; use its exact part in the reader link.
- University level or better: lecture notes, free textbooks, encyclopedias, peer-reviewed papers, standards. Official docs only for software stops.
- Right level: beginner stops get beginner reading.
- When the free arXiv copy has another title than the journal version, the Note says `arXiv title: "..."`.
- Never from memory. Query registered identifiers and inspect the actual body, authoritative identity, version, and exact location. Older registry entries are not all verified; a dash in the Sources URL column means no catalogue URL, not verified access. A separate reader pick may exist.
- `python3 scripts/check-ref.py docs/references.md` checks online identifier/title/DOI year metadata and reader link structure. Use `--offline` for local rules only (no network; not metadata or body verification). Add `--links` to check nonblank Sources URLs, reader picks and inline lesson URLs, plus arXiv full-text availability. These are mechanical checks, not proof of authenticity, free access or scientific support.
- Approval, local copies, provenance, unresolved scoped failures and the distinct global replay are governed by the [audit reference gate](audits/README.md#reference-gate-and-local-source-copies-519). Use a lawful free equivalent if needed. Do not bypass access controls or claim that HTTP 200, an abstract or checksum verifies a source.

## Sources

| key | Authors | Year | Title | Venue | Type | Level | DOI | arXiv | URL | Note |
|---|---|---|---|---|---|---|---|---|---|---|
| schumacher-1995-coding | Schumacher | 1995 | Quantum coding | Physical Review A | Paper | Research | 10.1103/PhysRevA.51.2738 | - | https://www.cpt.univ-mrs.fr/~verga/pdfs/Schumacher-1995uq.pdf#page=1 | - |
| brandao-2013-thermal | Brandão et al. | 2013 | Resource Theory of Quantum States Out of Thermal Equilibrium | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.111.250404 | arXiv:1111.3882 | https://arxiv.org/abs/1111.3882 | arXiv title: "The Resource Theory of Quantum States Out of Thermal Equilibrium" |
| landauer-1961-heat | Landauer | 1961 | Irreversibility and Heat Generation in the Computing Process | IBM Journal of Research and Development | Paper | Research | 10.1147/rd.53.0183 | - | https://www.cpt.univ-mrs.fr/~verga/pdfs/Landauer-1961uq.pdf#page=1 | - |
| nielsen-1999-conversion | Nielsen | 1999 | Conditions for a Class of Entanglement Transformations | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.83.436 | arXiv:quant-ph/9811053 | https://arxiv.org/abs/quant-ph/9811053 | - |
| knill-2008-rb | Knill et al. | 2008 | Randomized Benchmarking of Quantum Gates | Physical Review A | Paper | Research | 10.1103/PhysRevA.77.012307 | arXiv:0707.0963 | https://arxiv.org/abs/0707.0963 | - |
| lloyd-1997-capacity | Lloyd | 1997 | The capacity of the noisy quantum channel | Physical Review A | Paper | Research | 10.1103/PhysRevA.55.1613 | arXiv:quant-ph/9604015 | https://arxiv.org/abs/quant-ph/9604015 | - |
| chuang-1997-qpt | Chuang and Nielsen | 1997 | Prescription for experimental determination of the dynamics of a quantum black box | Journal of Modern Optics | Paper | Research | 10.1080/09500349708231894 | arXiv:quant-ph/9610001 | https://arxiv.org/abs/quant-ph/9610001 | - |
| gorini-1976-semigroups | Gorini, Kossakowski and Sudarshan | 1976 | Completely positive dynamical semigroups of N-level systems | Journal of Mathematical Physics | Paper | Research | 10.1063/1.522979 | - | - | Paid; body not read here. manzano-2020-lindblad p. 1 names the GKSL equation; derivation in Lidar §IX. See docs/audits/batch-15-historical.md |
| lindblad-1976-generator | Lindblad | 1976 | On the generators of quantum dynamical semigroups | Communications in Mathematical Physics | Paper | Research | 10.1007/BF01608499 | - | - | Body not read here (listed as free on Project Euclid; not reachable from the audit environment). manzano-2020-lindblad p. 1 names the GKSL equation; derivation in Lidar §IX. See docs/audits/batch-15-historical.md |
| ogawa-2000-stein | Ogawa and Nagaoka | 2000 | Strong converse and Stein’s lemma in quantum hypothesis testing | IEEE Transactions on Information Theory | Paper | Research | 10.1109/18.887855 | arXiv:quant-ph/9906090 | https://arxiv.org/abs/quant-ph/9906090 | arXiv title: "Strong Converse and Stein’s Lemma in the Quantum Hypothesis Testing" |
| hiai-1991-stein | Hiai and Petz | 1991 | The proper formula for relative entropy and its asymptotics in quantum probability | Communications in Mathematical Physics | Paper | Research | 10.1007/BF02100287 | - | - | Body not read here (listed as free on Project Euclid; not reachable from the audit environment). ogawa-2000-stein p. 1 credits Hiai and Petz; see Tomamichel §7.1. See docs/audits/batch-15-historical.md |
| schumacher-1997-classical | Schumacher and Westmoreland | 1997 | Sending classical information via noisy quantum channels | Physical Review A | Paper | Research | 10.1103/PhysRevA.56.131 | - | - | Paid; body not read here (no lawful free copy found, 2026-12-11). watrous-tqi §8.5 p. 558 (PDF p. 566) credits Holevo (1998) and this paper with independent proofs of the HSW theorem; proof in Watrous §8.1.2, Theorem 8.27, and holevo-1998-capacity p. 3, Theorem. See docs/audits/batch-16-historical.md |
| bennett-1997-erasure | Bennett, DiVincenzo and Smolin | 1997 | Capacities of Quantum Erasure Channels | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.78.3217 | arXiv:quant-ph/9701015 | https://arxiv.org/abs/quant-ph/9701015 | - |
| barnum-1996-broadcast | Barnum et al. | 1996 | Noncommuting Mixed States Cannot Be Broadcast | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.76.2818 | arXiv:quant-ph/9511010 | https://arxiv.org/abs/quant-ph/9511010 | - |
| holevo-1998-capacity | Holevo | 1998 | The capacity of the quantum channel with general signal states | IEEE Transactions on Information Theory | Paper | Research | 10.1109/18.651037 | arXiv:quant-ph/9611023 | https://arxiv.org/abs/quant-ph/9611023 | arXiv title: "The Capacity of Quantum Channel with General Signal States" |
| faisal-2026-npt | Faisal | 2026 | Bound Entanglement with Negative Partial Transpose Exists in Every Local Dimension at Least Three | arXiv | Preprint | Research | - | arXiv:2611.34921 | https://arxiv.org/abs/2611.34921v2 | v2 posted 1 December 2026, Theorems 1–2; unconfirmed claim; arXiv title: "Bound Entanglement with Negative Partial Transpose Exists" (v1) |
| maassen-1988-uncertainty | Maassen and Uffink | 1988 | Generalized entropic uncertainty relations | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.60.1103 | - | https://www.math.ru.nl/~maassen/papers/EntrUncert.pdf#page=1 | - |
| lindblad-1975-entropy | Lindblad | 1975 | Completely positive maps and entropy inequalities | Communications in Mathematical Physics | Paper | Research | 10.1007/BF01609396 | - | - | Body not read here (listed as free on Project Euclid; not reachable from the audit environment). hayden-2004-ssa-equality p. 3 credits Lindblad for finite dimensions; monotonicity proof in Watrous §5.2.3. See docs/audits/batch-15-historical.md |
| uhlmann-1977-entropy | Uhlmann | 1977 | Relative entropy and the Wigner-Yanase-Dyson-Lieb concavity in an interpolation theory | Communications in Mathematical Physics | Paper | Research | 10.1007/BF01609834 | - | - | Body not read here: the author PDF returned HTTP 503 on 2026-12-04 and reset connections from the audit environment on 2026-12-05. hayden-2004-ssa-equality p. 3 credits Uhlmann; proof in Watrous §5.2.3, Theorem 5.35. See docs/audits/batch-15-historical.md |
| holevo-1973-bound | Holevo | 1973 | Bounds for the Quantity of Information Transmitted by a Quantum Communication Channel | Problems of Information Transmission | Paper | Research | - | - | https://m.mathnet.ru/php/getFT.phtml?jrnid=ppi&option_lang=eng&paperid=903&what=fullt#page=7 | Russian original, section 3 theorem; English proof in Watrous §5.3.3 |
| berta-2010-memory | Berta et al. | 2010 | The uncertainty principle in the presence of quantum memory | Nature Physics | Paper | Research | 10.1038/nphys1734 | arXiv:0909.0950 | https://arxiv.org/abs/0909.0950 | - |
| bennett-1999-upb | Bennett et al. | 1999 | Unextendible Product Bases and Bound Entanglement | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.82.5385 | arXiv:quant-ph/9808030 | https://arxiv.org/abs/quant-ph/9808030 | - |
| bennett-1996-mixed | Bennett, DiVincenzo, Smolin and Wootters | 1996 | Mixed State Entanglement and Quantum Error Correction | Physical Review A | Paper | Research | 10.1103/PhysRevA.54.3824 | arXiv:quant-ph/9604024 | https://arxiv.org/abs/quant-ph/9604024 | - |
| flammia-2011-dfe | Flammia and Liu | 2011 | Direct Fidelity Estimation from Few Pauli Measurements | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.106.230501 | arXiv:1104.4695 | https://arxiv.org/abs/1104.4695 | - |
| nagaj-2010-railroad-switch | Nagaj | 2010 | Fast universal quantum computation with railroad-switch local Hamiltonians | Journal of Mathematical Physics | Paper | Research | 10.1063/1.3384661 | arXiv:0908.4219 | https://arxiv.org/abs/0908.4219 | Sections I–II, Feynman’s Hamiltonian computer and local construction |
| feynman-1985-computers | Feynman | 1985 | Quantum Mechanical Computers | Optics News | Paper | Research | 10.1364/ON.11.2.000011 | - | - | Reprinted in Foundations of Physics 16, 507–531 (1986) |
| spalek-2006-adversary | Špalek and Szegedy | 2006 | All Quantum Adversary Methods are Equivalent | Theory of Computing | Paper | Research | - | arXiv:quant-ph/0409116 | https://arxiv.org/abs/quant-ph/0409116 | Certificate barrier for total functions |
| aaronson-2013-linear-optics | Aaronson and Arkhipov | 2013 | The Computational Complexity of Linear Optics | Theory of Computing | Paper | Research | 10.4086/toc.2013.v009a004 | arXiv:1011.3245 | https://arxiv.org/abs/1011.3245 | First arXiv version 2010; STOC 2011 |
| harrow-2009-linear-systems | Harrow, Hassidim and Lloyd | 2009 | Quantum algorithm for solving linear systems of equations | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.103.150502 | arXiv:0811.3171 | https://arxiv.org/abs/0811.3171 | First arXiv version 2008 |
| kitaev-2002-computation | Kitaev, Shen and Vyalyi | 2002 | Classical and Quantum Computation | American Mathematical Society | Book | Graduate | 10.1090/gsm/047 | - | - | Paid; body not read here. kempe-2006-local §1 p. 2: the class, also called BQNP, was first studied in Knill 1996 and this book; marriott-2005-amplify §3 cite its Section 14.2 for Kitaev's amplification theorem |
| ambainis-2017-pointer | Ambainis et al. | 2015 | Separations in Query Complexity Based on Pointer Functions | arXiv | Paper | Research | - | arXiv:1506.04719 | https://arxiv.org/abs/1506.04719 | Journal version 2017 |
| chia-2018-linear | Chia, Lin and Wang | 2018 | Quantum-inspired sublinear classical algorithms for solving low-rank linear systems | arXiv | Paper | Research | - | arXiv:1811.04852 | https://arxiv.org/abs/1811.04852 | Rank, condition number, Frobenius norm and precision dependence |
| ambainis-2000-private | Ambainis, Mosca, Tapp and de Wolf | 2000 | Private Quantum Channels | FOCS | Paper | Research | 10.1109/SFCS.2000.892142 | - | https://homepages.cwi.nl/~rdewolf/publ/qc/AMTW00.pdf#page=1 | 2n bits necessary and sufficient |
| barak-2021-spoof | Barak, Chou and Gao | 2020 | Spoofing Linear Cross-Entropy Benchmarking in Shallow Quantum Circuits | arXiv | Paper | Research | - | arXiv:2005.02421 | https://arxiv.org/abs/2005.02421 | ITCS 2021 |
| marriott-2005-amplify | Marriott and Watrous | 2005 | Quantum Arthur-Merlin Games | arXiv | Paper | Research | - | arXiv:cs/0506068 | https://arxiv.org/abs/cs/0506068 | QMA amplification |
| freedman-2003-topological | Freedman et al. | 2001 | Topological Quantum Computation | arXiv | Paper | Research | - | arXiv:quant-ph/0101025 | https://arxiv.org/abs/quant-ph/0101025 | Published 2003 |
| freedman-2002-universal | Freedman, Larsen and Wang | 2002 | A modular functor which is universal for quantum computation | Communications in Mathematical Physics | Paper | Research | 10.1007/s002200200645 | arXiv:quant-ph/0001108 | https://arxiv.org/abs/quant-ph/0001108 | Published 2002 |
| freedman-2002-tqft | Freedman, Kitaev and Wang | 2002 | Simulation of topological field theories by quantum computers | Communications in Mathematical Physics | Paper | Research | 10.1007/s002200200635 | arXiv:quant-ph/0001071 | https://arxiv.org/abs/quant-ph/0001071 | Published 2002 |
| shamir-1992-ip | Shamir | 1992 | IP = PSPACE | Journal of the ACM | Paper | Research | 10.1145/146585.146609 | - | https://crypto.cs.mcgill.ca/~crepeau/COMP647/2007/TOPIC01/Shamir-IP%3DPSPACE.pdf#page=1 | - |
| shen-1992-ip-simplified | Shen | 1992 | IP = PSPACE: Simplified Proof | Journal of the ACM | Paper | Research | 10.1145/146585.146613 | - | https://www.lirmm.fr/~ashen/mathtext/ip/1992/ip-pspace-simplified.pdf#page=1 | Sections 1–2, degree-reduction proof; Crossref title typo: IP = SPACE (printed title verified on p. 1; DBLP Shen92 confirms DOI) |
| fortnow-1988-conp | Fortnow and Sipser | 1988 | Are there interactive protocols for co-NP languages? | Information Processing Letters | Paper | Research | 10.1016/0020-0190(88)90199-8 | - | https://lance.fortnow.com/papers/files/conpipl.pdf#page=1 | - |
| baker-1975-relativizations | Baker, Gill and Solovay | 1975 | Relativizations of the P =? NP Question | SIAM Journal on Computing | Paper | Research | 10.1137/0204037 | - | https://cse.ucdenver.edu/~cscialtman/complexity/Relativizations%20of%20the%20P%3DNP%20Question%20%28Original%29.pdf#page=1 | - |
| bravyi-2021-forrelation | Bravyi et al. | 2021 | Classical algorithms for Forrelation | arXiv | Paper | Research | - | arXiv:2102.06963 | https://arxiv.org/abs/2102.06963 | - |
| aaronson-2014-structure | Aaronson and Ambainis | 2009 | The Need for Structure in Quantum Speedups | arXiv | Paper | Research | - | arXiv:0911.0996 | https://arxiv.org/abs/0911.0996 | Theory of Computing 2014 |
| aaronson-2021-degree | Aaronson et al. | 2020 | Degree vs. Approximate Degree and Quantum Implications of Huang’s Sensitivity Theorem | arXiv | Paper | Research | - | arXiv:2010.12629 | https://arxiv.org/abs/2010.12629 | STOC 2021 |
| belovs-2012-distinct | Belovs | 2012 | Adversary Lower Bound for Element Distinctness | arXiv | Paper | Research | - | arXiv:1204.5074 | https://arxiv.org/abs/1204.5074 | - |
| ambainis-2002-lower | Ambainis | 2000 | Quantum lower bounds by quantum arguments | arXiv | Paper | Research | - | arXiv:quant-ph/0002066 | https://arxiv.org/abs/quant-ph/0002066 | Journal version 2002 |
| aaronson-2016-cheats | Aaronson, Ben-David and Kothari | 2015 | Separations in query complexity using cheat sheets | arXiv | Paper | Research | - | arXiv:1511.01937 | https://arxiv.org/abs/1511.01937 | STOC 2016 |
| farhi-1998-parity | Farhi et al. | 1998 | A Limit on the Speed of Quantum Computation in Determining Parity | arXiv | Paper | Research | - | arXiv:quant-ph/9802045 | https://arxiv.org/abs/quant-ph/9802045 | - |
| zalka-1999-optimal | Zalka | 1999 | Grover’s quantum searching algorithm is optimal | Physical Review A | Paper | Research | 10.1103/PhysRevA.60.2746 | arXiv:quant-ph/9711070 | https://arxiv.org/abs/quant-ph/9711070 | - |
| adleman-1997-computability | Adleman, DeMarrais and Huang | 1997 | Quantum Computability | SIAM Journal on Computing | Paper | Research | 10.1137/S0097539795293639 | - | - | Paid; body not read here (no lawful free copy found, 2026-12-11). Historical attribution; fortnow-1999-quantum v1 p. 7, Corollary 3.5, credits BQP ⊆ PP to this paper, proved via Theorem 3.1 (p. 6); also Watrous, Lecture 22. See docs/audits/batch-12.md (#3) |
| bouwmeester-1997-teleportation | Bouwmeester et al. | 1997 | Experimental quantum teleportation | Nature | Paper | Research | 10.1038/37539 | - | https://qudev.phys.ethz.ch/static/website-2008-2015/content/courses/QSIT11/pdfs/Bouwmeester1997.pdf#page=1 | - |
| shannon-1949-secrecy | Shannon | 1949 | Communication Theory of Secrecy Systems | Bell System Technical Journal | Paper | Research | 10.1002/j.1538-7305.1949.tb00928.x | - | https://www.cs.virginia.edu/~evans/greatworks/shannon1949.pdf#page=25 | Section 10, perfect secrecy |
| kadowaki-1998-annealing | Kadowaki and Nishimori | 1998 | Quantum annealing in the transverse Ising model | Physical Review E | Paper | Research | 10.1103/PhysRevE.58.5355 | arXiv:cond-mat/9804280 | https://arxiv.org/abs/cond-mat/9804280 | - |
| munoz-bauza-2025-annealing | Munoz-Bauza and Lidar | 2025 | Scaling Advantage in Approximate Optimization with Quantum Annealing | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.134.160601 | arXiv:2401.07184 | https://arxiv.org/abs/2401.07184 | - |
| reichardt-2011-reflections | Reichardt | 2011 | Reflections for quantum query algorithms | SODA | Paper | Research | 10.1137/1.9781611973082.44 | arXiv:1005.1601 | https://arxiv.org/abs/1005.1601 | First arXiv version 2010 |
| reichardt-2004-distillation | Reichardt | 2005 | Quantum Universality from Magic States Distillation Applied to CSS Codes | Quantum Information Processing | Paper | Research | 10.1007/s11128-005-7654-8 | arXiv:quant-ph/0411036 | https://arxiv.org/abs/quant-ph/0411036 | arXiv title: "Improved magic states distillation for quantum universality"; first preprint 4 November 2004 |
| hoyer-2006-weights | Hoyer, Lee and Spalek | 2006 | Negative weights make adversaries stronger | arXiv | Paper | Research | - | arXiv:quant-ph/0611054 | https://arxiv.org/abs/quant-ph/0611054 | - |
| childs-2008-universalwalk | Childs | 2008 | Universal computation by quantum walk | arXiv | Paper | Research | - | arXiv:0806.1972 | https://arxiv.org/abs/0806.1972 | - |
| childs-2013-multiparticle-walk | Childs, Gosset and Webb | 2013 | Universal Computation by Multiparticle Quantum Walk | Science | Paper | Research | 10.1126/science.1229957 | arXiv:1205.3782 | https://arxiv.org/abs/1205.3782v2 | arXiv title: "Universal computation by multi-particle quantum walk"; single-particle Theorem 1 and truncation Lemma 2, pp. 29–32, Appendix F/H |
| yamakawa-2022-verifiable | Yamakawa and Zhandry | 2022 | Verifiable Quantum Advantage without Structure | arXiv | Paper | Research | - | arXiv:2204.02063 | https://arxiv.org/abs/2204.02063 | - |
| fitzsimons-2012-verifiable | Fitzsimons and Kashefi | 2012 | Unconditionally verifiable blind computation | arXiv | Paper | Research | - | arXiv:1203.5217 | https://arxiv.org/abs/1203.5217 | - |
| chen-2022-nisq | Chen et al. | 2022 | The Complexity of NISQ | arXiv | Paper | Research | - | arXiv:2210.07234 | https://arxiv.org/abs/2210.07234 | - |
| aharonov-2022-noisyrcs | Aharonov et al. | 2022 | A polynomial-time classical algorithm for noisy random circuit sampling | arXiv | Paper | Research | - | arXiv:2211.03999 | https://arxiv.org/abs/2211.03999 | - |
| atia-2016-fastforward | Atia and Aharonov | 2016 | Fast-forwarding of Hamiltonians and Exponentially Precise Measurements | arXiv | Paper | Research | - | arXiv:1610.09619 | https://arxiv.org/abs/1610.09619 | - |
| mosca-2000-private | Mosca, Tapp and de Wolf | 2000 | Private Quantum Channels and the Cost of Randomizing Quantum Information | arXiv | Paper | Research | - | arXiv:quant-ph/0003101 | https://arxiv.org/abs/quant-ph/0003101 | - |
| raz-2018-oracle | Raz and Tal | 2019 | Oracle Separation of BQP and PH | STOC 2019 | Paper | Research | 10.1145/3313276.3316315 | - | https://par.nsf.gov/servlets/purl/10121211#page=2 | First version ECCC TR18-107 (2018); NSF-hosted conference version |
| tal-2017-fourier | Tal | 2017 | Tight Bounds on the Fourier Spectrum of AC0 | CCC 2017 | Paper | Research | 10.4230/LIPIcs.CCC.2017.15 | - | https://drops.dagstuhl.de/storage/00lipics/lipics-vol079-ccc2017/LIPIcs.CCC.2017.15/LIPIcs.CCC.2017.15.pdf#page=15 | Theorem 37(3), proof dependency for #430 and #543 |
| wu-2020-stochastic | Wu | 2020 | A stochastic calculus approach to the oracle separation of BQP and PH | arXiv | Paper | Research | - | arXiv:2007.02431 | https://arxiv.org/abs/2007.02431 | Audit source for #430 |
| tal-2019-optimal | Tal | 2019 | Towards Optimal Separations between Quantum and Randomized Query Complexities | arXiv | Paper | Research | - | arXiv:1912.12561 | https://arxiv.org/abs/1912.12561 | Audit source for #430 |
| aharonov-1996-threshold | Aharonov and Ben-Or | 1996 | Fault Tolerant Quantum Computation with Constant Error | arXiv | Paper | Research | - | arXiv:quant-ph/9611025 | https://arxiv.org/abs/quant-ph/9611025 | STOC version 1997 |
| knill-1997-resilient | Knill, Laflamme and Zurek | 1997 | Resilient Quantum Computation: Error Models and Thresholds | arXiv | Paper | Research | - | arXiv:quant-ph/9702058 | https://arxiv.org/abs/quant-ph/9702058 | Published 1998 |
| kitaev-1997-computation | Kitaev | 1997 | Quantum computations: algorithms and error correction | Russian Mathematical Surveys | Paper | Research | 10.1070/RM1997v052n06ABEH002155 | - | https://m.mathnet.ru/php/getFT.phtml?jrnid=rm&option_lang=eng&paperid=892&what=fullteng | Official freely readable English translation (59 pages); Russian original (60 pages), DOI 10.4213/rm892; both downloaded and verified 2026-12-05 |
| aliferis-2005-threshold | Aliferis, Gottesman and Preskill | 2005 | Quantum accuracy threshold for concatenated distance-3 codes | arXiv | Paper | Research | - | arXiv:quant-ph/0504218 | https://arxiv.org/abs/quant-ph/0504218 | Published 2006 |
| horodecki-1997-distillability | Horodecki, Horodecki and Horodecki | 1997 | Inseparable Two Spin-1/2 Density Matrices Can Be Distilled to a Singlet Form | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.78.574 | arXiv:quant-ph/9607009 | https://arxiv.org/abs/quant-ph/9607009 | arXiv title: "Distillability of Inseparable Quantum Systems" |
| aaronson-2004-stabilizer | Aaronson and Gottesman | 2004 | Improved simulation of stabilizer circuits | Physical Review A | Paper | Research | 10.1103/PhysRevA.70.052328 | arXiv:quant-ph/0406196 | - | - |
| aaronson-2003-spatial | Aaronson and Ambainis | 2003 | Quantum Search of Spatial Regions | arXiv | Paper | Research | - | arXiv:quant-ph/0303041 | https://arxiv.org/abs/quant-ph/0303041 | - |
| aaronson-2005-npcomplete | Aaronson | 2005 | Guest Column: NP-complete problems and physical reality | ACM SIGACT News | Review | University | 10.1145/1052796.1052804 | arXiv:quant-ph/0502072 | https://arxiv.org/abs/quant-ph/0502072 | - |
| aaronson-2005-postselection | Aaronson | 2005 | Quantum computing, postselection, and probabilistic polynomial-time | Proceedings of the Royal Society A: Mathematical, Physical and Engineering Sciences | Paper | Research | 10.1098/rspa.2005.1546 | arXiv:quant-ph/0412187 | https://arxiv.org/abs/quant-ph/0412187 | - |
| aaronson-2009-copyprotection | Aaronson | 2009 | Quantum Copy-Protection and Quantum Money | 2009 24th Annual IEEE Conference on Computational Complexity | Paper | Research | 10.1109/CCC.2009.42 | arXiv:1110.5353 | - | - |
| aaronson-2012-money | Aaronson and Christiano | 2012 | Quantum money from hidden subspaces | Proceedings of the forty-fourth annual ACM symposium on Theory of computing | Paper | Research | 10.1145/2213977.2213983 | arXiv:1203.4740 | - | - |
| aaronson-2015-fineprint | Aaronson | 2015 | Read the fine print | Nature Physics | Paper | University | 10.1038/nphys3272 | - | https://www.scottaaronson.com/papers/qml.pdf | - |
| aaronson-2018-forrelation | Aaronson and Ambainis | 2018 | Forrelation: A Problem That Optimally Separates Quantum from Classical Computing | SIAM Journal on Computing | Paper | Research | 10.1137/15M1050902 | arXiv:1411.5729 | https://arxiv.org/abs/1411.5729 | - |
| aaronson-2018-notes | Aaronson | 2018 | Introduction to Quantum Information Science: Lecture Notes | UT Austin | Lecture notes | University | - | - | https://www.scottaaronson.com/qclec.pdf | - |
| aaronson-2018-qclec | Aaronson | 2018 | Introduction to Quantum Information Science: Lecture Notes | UT Austin | Lecture notes | University | - | - | https://www.scottaaronson.com/qclec.pdf | - |
| aaronson-2023-certified | Aaronson and Hung | 2023 | Certified Randomness from Quantum Supremacy | Proceedings of the 55th Annual ACM Symposium on Theory of Computing | Paper | Research | 10.1145/3564246.3585145 | arXiv:2303.01625 | - | - |
| aasi-2013-squeezed | Aasi et al. | 2013 | Enhanced sensitivity of the LIGO gravitational wave detector by using squeezed states of light | Nature Photonics | Paper | Research | 10.1038/nphoton.2013.177 | arXiv:1310.0383 | - | - |
| abanin-2025-echoes | Google Quantum AI and Collaborators | 2025 | Observation of constructive interference at the edge of quantum ergodicity | Nature | Paper | Research | 10.1038/s41586-025-09526-6 | arXiv:2506.10191 | https://arxiv.org/abs/2506.10191 | arXiv title: "Constructive interference at the edge of quantum ergodic dynamics" |
| abbas-2024-optimization | Abbas et al. | 2024 | Challenges and opportunities in quantum optimization | Nature Reviews Physics | Review | Graduate | 10.1038/s42254-024-00770-9 | arXiv:2312.02279 | - | - |
| abramson-2021-precalc | Abramson | 2021 | Precalculus 2e | OpenStax | Textbook (free) | University | - | - | https://openstax.org/details/books/precalculus-2e | - |
| acin-2016-certified | Acín and Masanes | 2016 | Certified randomness in quantum physics | Nature | Review | Graduate | 10.1038/nature20119 | arXiv:1708.00265 | - | - |
| aggarwal-2018-bitcoin | Aggarwal et al. | 2018 | Quantum Attacks on Bitcoin, and How to Protect Against Them | Ledger | Paper | Research | 10.5195/ledger.2018.127 | arXiv:1710.10377 | - | - |
| aharonov-2007-adiabatic | Aharonov et al. | 2007 | Adiabatic Quantum Computation is Equivalent to Standard Quantum Computation | SIAM Journal on Computing | Paper | Research | 10.1137/S0097539705447323 | arXiv:quant-ph/0405098 | https://arxiv.org/abs/quant-ph/0405098 | - |
| aharonov-2009-jones | Aharonov, Jones and Landau | 2008 | A Polynomial Quantum Algorithm for Approximating the Jones Polynomial | Algorithmica | Paper | Research | 10.1007/s00453-008-9168-0 | arXiv:quant-ph/0511096 | https://arxiv.org/abs/quant-ph/0511096 | - |
| aharonov-2006-joneshard | Aharonov and Arad | 2006 | The BQP-hardness of approximating the Jones Polynomial | arXiv | Paper | Research | - | arXiv:quant-ph/0605181 | https://arxiv.org/abs/quant-ph/0605181 | Audit source for #434 |
| aharonov-2016-coin | Aharonov et al. | 2016 | A Simpler Proof of the Existence of Quantum Weak Coin Flipping with Arbitrarily Small Bias | SIAM Journal on Computing | Paper | Research | 10.1137/14096387X | arXiv:1402.7166 | - | - |
| alagic-2022-ir8413 | Alagic et al. | 2022 | Status report on the third round of the NIST Post-Quantum Cryptography Standardization process | National Institute of Standards and Technology (U.S.) | Standard | Graduate | 10.6028/NIST.IR.8413-upd1 | - | https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8413-upd1.pdf | - |
| alagic-2025-ir8545 | Alagic et al. | 2025 | Status report on the fourth round of the NIST post-quantum cryptography standardization process | National Institute of Standards and Technology (U.S.) | Standard | Graduate | 10.6028/NIST.IR.8545 | - | https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8545.pdf | - |
| alagic-2025-sp800227 | Alagic et al. | 2025 | Recommendations for key-encapsulation mechanisms | National Institute of Standards and Technology (U.S.) | Standard | Graduate | 10.6028/NIST.SP.800-227 | - | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-227.pdf | - |
| alagic-2026-ir8610 | Alagic et al. | 2026 | Status report on the second round of the additional digital signature schemes for the NIST post-quantum cryptography standardization process | National Institute of Standards and Technology (U.S.) | Standard | Graduate | 10.6028/NIST.IR.8610 | - | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8610.pdf | - |
| albash-2018-adiabatic | Albash and Lidar | 2018 | Adiabatic quantum computation | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.90.015002 | arXiv:1611.04471 | - | - |
| alexander-2020-pulse | Alexander et al. | 2020 | Qiskit pulse: programming quantum computers through the cloud with pulses | Quantum Science and Technology | Paper | Research | 10.1088/2058-9565/aba404 | arXiv:2004.06755 | - | - |
| alexeev-2024-hpc | Alexeev et al. | 2024 | Quantum-centric supercomputing for materials science: A perspective on challenges and future directions | Future Generation Computer Systems | Review | Research | 10.1016/j.future.2024.04.060 | arXiv:2312.09733 | - | - |
| algorithm-zoo | Jordan | - | Quantum Algorithm Zoo | quantumalgorithmzoo.org | Encyclopedia | University | - | - | https://quantumalgorithmzoo.org/ | - |
| ambainis-2002-dense | Ambainis et al. | 2002 | Dense quantum coding and quantum finite automata | Journal of the ACM | Paper | Research | 10.1145/581771.581773 | arXiv:quant-ph/9804043 | - | arXiv title: "Dense Quantum Coding and a Lower Bound for 1-way Quantum Automata" |
| ambainis-2007-distinctness | Ambainis | 2007 | Quantum Walk Algorithm for Element Distinctness | SIAM Journal on Computing | Paper | Research | 10.1137/S0097539705447311 | arXiv:quant-ph/0311001 | https://arxiv.org/abs/quant-ph/0311001 | - |
| ambainis-2019-dp | Ambainis et al. | 2018 | Quantum Speedups for Exponential-Time Dynamic Programming Algorithms | arXiv | Paper | Research | - | arXiv:1807.05209 | https://arxiv.org/abs/1807.05209 | - |
| amiri-2016-signatures | Amiri et al. | 2016 | Secure quantum signatures using insecure quantum channels | Physical Review A | Paper | Research | 10.1103/PhysRevA.93.032325 | arXiv:1507.02975 | - | - |
| anshu-2021-learning | Anshu et al. | 2021 | Sample-efficient learning of interacting quantum systems | Nature Physics | Paper | Research | 10.1038/s41567-021-01232-0 | arXiv:2004.07266 | https://arxiv.org/abs/2004.07266 | arXiv title: "Sample-efficient learning of quantum many-body systems" |
| arrazola-2018-gbs | Arrazola and Bromley | 2018 | Using Gaussian Boson Sampling to Find Dense Subgraphs | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.121.030503 | arXiv:1803.10730 | https://arxiv.org/abs/1803.10730 | - |
| arute-2019-supplementary | Arute et al. | 2019 | Supplementary information for "Quantum supremacy using a programmable superconducting processor" | arXiv | Paper | Research | - | arXiv:1910.11333 | https://arxiv.org/abs/1910.11333 | - |
| arute-2019-sycamore | Arute et al. | 2019 | Quantum supremacy using a programmable superconducting processor | Nature | Paper | Research | 10.1038/s41586-019-1666-5 | - | https://research.google/pubs/quantum-supremacy-using-a-programmable-superconducting-processor/ | - |
| aspuruguzik-2005-energies | Aspuru-Guzik et al. | 2005 | Simulated Quantum Computation of Molecular Energies | Science | Paper | Research | 10.1126/science.1113479 | arXiv:quant-ph/0604193 | https://arxiv.org/abs/quant-ph/0604193 | - |
| audenaert-2007-chernoff | Audenaert et al. | 2007 | Discriminating States: The Quantum Chernoff Bound | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.98.160501 | arXiv:quant-ph/0610027 | - | arXiv title: "The Quantum Chernoff Bound" |
| azuma-2023-repeaters | Azuma et al. | 2023 | Quantum repeaters: From quantum networks to the quantum internet | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.95.045006 | arXiv:2212.10820 | - | - |
| azure-estimator-docs | Microsoft | - | Azure Quantum Resource Estimator | Official docs | Docs | Graduate | - | - | https://learn.microsoft.com/azure/quantum/intro-to-resource-estimation | - |
| babbush-2018-spectra | Babbush et al. | 2018 | Encoding Electronic Spectra in Quantum Circuits with Linear T Complexity | Physical Review X | Paper | Research | 10.1103/PhysRevX.8.041015 | arXiv:1805.03662 | https://arxiv.org/abs/1805.03662 | - |
| babbush-2021-focus | Babbush et al. | 2021 | Focus beyond Quadratic Speedups for Error-Corrected Quantum Advantage | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.2.010103 | arXiv:2011.04149 | https://arxiv.org/abs/2011.04149 | Table I and Eqs. (6–10) |
| babbush-2023-oscillators | Babbush et al. | 2023 | Exponential quantum speedup in simulating coupled classical oscillators | Physical Review X | Paper | Research | 10.1103/PhysRevX.13.041041 | arXiv:2303.13012 | https://arxiv.org/abs/2303.13012 | - |
| bacciagaluppi-2025-decoherence | Bacciagaluppi | 2025 | The Role of Decoherence in Quantum Mechanics | Stanford Encyclopedia of Philosophy | Encyclopedia | University | - | - | https://plato.stanford.edu/entries/qm-decoherence/ | - |
| backes-2021-axions | Backes et al. | 2021 | A quantum enhanced search for dark matter axions | Nature | Paper | Research | 10.1038/s41586-021-03226-7 | arXiv:2008.01853 | - | - |
| bacon-2006-subsystem | Bacon | 2006 | Operator quantum error-correcting subsystems for self-correcting quantum memories | Physical Review A | Paper | Research | 10.1103/PhysRevA.73.012340 | arXiv:quant-ph/0506023 | - | - |
| fredkin-1982-conservative | Fredkin and Toffoli | 1982 | Conservative Logic | International Journal of Theoretical Physics | Paper | Research | - | - | https://gwern.net/doc/cs/hardware/1982-fredkin.pdf#page=9 | Original active-low convention |
| bennett-1973-reversibility | Bennett | 1973 | Logical Reversibility of Computation | IBM Journal of Research and Development | Paper | Research | 10.1147/rd.176.0525 | - | https://worrydream.com/refs/Bennett_1973_-_Logical_Reversibility_of_Computation.pdf#page=2 | - |
| shi-2003-universality | Shi | 2003 | Both Toffoli and controlled-NOT need little help to do universal quantum computation | Quantum Information and Computation | Paper | Research | - | arXiv:quant-ph/0205115 | https://arxiv.org/abs/quant-ph/0205115 | 2002 preprint; journal 2003 |
| claudon-2024-mcx | Claudon et al. | 2024 | Polylogarithmic-depth controlled-NOT gates without ancilla qubits | Nature Communications | Paper | Research | 10.1038/s41467-024-50065-x | arXiv:2312.13206 | https://arxiv.org/abs/2312.13206 | - |
| kirchmair-2009-ion-entanglement | Kirchmair et al. | 2009 | Deterministic entanglement of ions in thermal states of motion | New Journal of Physics | Paper | Research | 10.1088/1367-2630/11/2/023002 | arXiv:0810.0670 | https://arxiv.org/abs/0810.0670 | Sections 2–4 |
| sheldon-2016-cr | Sheldon et al. | 2016 | Procedure for systematically tuning up cross-talk in the cross-resonance gate | Physical Review A | Paper | Research | 10.1103/PhysRevA.93.060302 | arXiv:1603.04821 | https://arxiv.org/abs/1603.04821 | Fig. 1 |
| ibm-ecr-convention | IBM | - | ECRGate | Qiskit API reference | Documentation | University | - | - | https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.library.ECRGate | Matrix convention only |
| bipm-si-constants | BIPM | - | SI defining constants | BIPM | Standard | University | - | - | https://www.bipm.org/en/measurement-units/si-defining-constants | Exact Boltzmann constant |
| deutsch-1985-universal | Deutsch | 1985 | Quantum theory, the Church-Turing principle and the universal quantum computer | Proceedings of the Royal Society of London A | Paper | Research | 10.1098/rspa.1985.0070 | - | https://s2.smu.edu/~mitch/class/5383/papers/Deutsch-85-quantum_theory.pdf#page=3 | 1999 typeset copy of 1985 original |
| shende-2006-synthesis | Shende, Bullock and Markov | 2006 | Synthesis of quantum-logic circuits | IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems | Paper | Research | 10.1109/TCAD.2005.855930 | arXiv:quant-ph/0406176 | https://arxiv.org/abs/quant-ph/0406176 | - |
| coecke-2011-zx | Coecke and Duncan | 2011 | Interacting quantum observables: categorical algebra and diagrammatics | New Journal of Physics | Paper | Research | 10.1088/1367-2630/13/4/043016 | arXiv:0906.4725 | https://arxiv.org/abs/0906.4725 | - |
| benioff-1980-computer | Benioff | 1980 | The computer as a physical system: A microscopic quantum mechanical Hamiltonian model of computers as represented by Turing machines | Journal of Statistical Physics | Paper | Research | 10.1007/BF01011339 | - | https://www.researchgate.net/profile/Paul-Benioff/publication/226754042_The_computer_as_a_physical_system_A_microscopic_quantum_mechanical_Hamiltonian_model_of_computers_as_represented_by_Turing_machines/links/55c2360708aeb975673e3dce/The-computer-as-a-physical-system-A-microscopic-quantum-mechanical-Hamiltonian-model-of-computers-as-represented-by-Turing-machines.pdf#page=1 | Sections 5–6, finite classical computations modeled quantum mechanically |
| mckay-2017-virtual-z | McKay et al. | 2017 | Efficient Z gates for quantum computing | Physical Review A | Paper | Research | 10.1103/PhysRevA.96.022330 | arXiv:1612.00858 | https://arxiv.org/abs/1612.00858 | Section I, Eqs. 10–19 |
| barenco-1995-elementary | Barenco et al. | 1995 | Elementary gates for quantum computation | Physical Review A | Paper | Research | 10.1103/PhysRevA.52.3457 | arXiv:quant-ph/9503016 | - | - |
| barker-2025-cswp39 | Barker et al. | 2025 | Considerations for Achieving Crypto Agility: Strategies and Practices | National Institute of Standards and Technology | Standard | University | 10.6028/NIST.CSWP.39 | - | https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.39.pdf | - |
| barry-2020-nv | Barry et al. | 2020 | Sensitivity optimization for NV-diamond magnetometry | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.92.015004 | arXiv:1903.08176 | - | - |
| baumgratz-2014-coherence | Baumgratz, Cramer and Plenio | 2014 | Quantifying Coherence | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.113.140401 | arXiv:1311.0275 | - | - |
| beals-2001-polynomials | Beals et al. | 2001 | Quantum lower bounds by polynomials | Journal of the ACM | Paper | Research | 10.1145/502090.502097 | arXiv:quant-ph/9802049 | https://arxiv.org/abs/quant-ph/9802049 | - |
| bennett-1993-teleportation | Bennett et al. | 1993 | Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.70.1895 | - | https://people.umass.edu/~bvs/teleportation_paper.pdf#page=2 | - |
| bennett-1997-strengths | Bennett et al. | 1997 | Strengths and Weaknesses of Quantum Computing | SIAM Journal on Computing | Paper | Research | 10.1137/S0097539796300933 | arXiv:quant-ph/9701001 | https://arxiv.org/abs/quant-ph/9701001 | - |
| bennett-2001-rsp | Bennett et al. | 2001 | Remote State Preparation | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.87.077902 | arXiv:quant-ph/0006044 | - | - |
| bennett-2002-ea | Bennett et al. | 2002 | Entanglement-assisted capacity of a quantum channel and the reverse Shannon theorem | IEEE Transactions on Information Theory | Paper | Research | 10.1109/TIT.2002.802612 | arXiv:quant-ph/0106052 | - | - |
| bergholm-2018-pennylane | Bergholm et al. | 2018 | PennyLane: Automatic differentiation of hybrid quantum-classical computations | arXiv | Paper | University | - | arXiv:1811.04968 | - | - |
| bernien-2013-heralded | Bernien et al. | 2013 | Heralded entanglement between solid-state qubits separated by three metres | Nature | Paper | Research | 10.1038/nature12016 | arXiv:1212.6136 | - | - |
| bernstein-1997-complexity | Bernstein and Vazirani | 1997 | Quantum Complexity Theory | SIAM Journal on Computing | Paper | Research | 10.1137/S0097539796300921 | - | https://people.eecs.berkeley.edu/~vazirani/pubs/bv.pdf | - |
| berry-2007-sparse | Berry et al. | 2006 | Efficient Quantum Algorithms for Simulating Sparse Hamiltonians | Communications in Mathematical Physics | Paper | Research | 10.1007/s00220-006-0150-x | arXiv:quant-ph/0508139 | https://arxiv.org/abs/quant-ph/0508139 | - |
| berry-2017-ode | Berry et al. | 2017 | Quantum algorithm for linear differential equations with exponentially improved dependence on precision | Communications in Mathematical Physics | Paper | Research | 10.1007/s00220-017-3002-y | arXiv:1701.03684 | https://arxiv.org/abs/1701.03684 | - |
| beverland-2022-estimation | Beverland et al. | 2022 | Assessing requirements to scale to practical quantum advantage | arXiv | Paper | Research | - | arXiv:2211.07629 | - | - |
| bharti-2022-nisq | Bharti et al. | 2022 | Noisy intermediate-scale quantum algorithms | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.94.015004 | arXiv:2101.08448 | https://arxiv.org/abs/2101.08448 | - |
| biasse-2016-classgroups | Biasse and Song | 2015 | Efficient quantum algorithms for computing class groups and solving the principal ideal problem in arbitrary degree number fields | Proceedings of the Twenty-Seventh Annual ACM-SIAM Symposium on Discrete Algorithms | Paper | Research | 10.1137/1.9781611974331.ch64 | - | https://fangsong.info/files/pubs/BS_SODA16.pdf#page=1 | Crossref issued 2015; SODA conference 2016. |
| blais-2021-cqed | Blais et al. | 2021 | Circuit quantum electrodynamics | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.93.025005 | arXiv:2005.12667 | - | - |
| blekos-2024-qaoa | Blekos et al. | 2024 | A review on Quantum Approximate Optimization Algorithm and its variants | Physics Reports | Review | Graduate | 10.1016/j.physrep.2024.03.002 | arXiv:2306.09198 | https://arxiv.org/abs/2306.09198 | - |
| bluvstein-2022-transport | Bluvstein et al. | 2022 | A quantum processor based on coherent transport of entangled atom arrays | Nature | Paper | Research | 10.1038/s41586-022-04592-6 | arXiv:2112.03923 | - | - |
| bluvstein-2023-logical | Bluvstein et al. | 2023 | Logical quantum processor based on reconfigurable atom arrays | Nature | Paper | Research | 10.1038/s41586-023-06927-3 | arXiv:2312.03982 | - | - |
| boixo-2018-supremacy | Boixo et al. | 2018 | Characterizing quantum supremacy in near-term devices | Nature Physics | Paper | Research | 10.1038/s41567-018-0124-x | arXiv:1608.00263 | https://arxiv.org/abs/1608.00263 | - |
| bombin-2006-color | Bombin and Martin-Delgado | 2006 | Topological Quantum Distillation | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.97.180501 | arXiv:quant-ph/0605138 | - | - |
| bonillaataides-2021-xzzx | Bonilla Ataides et al. | 2021 | The XZZX surface code | Nature Communications | Paper | Research | 10.1038/s41467-021-22274-1 | arXiv:2009.07851 | - | - |
| bonnetain-2020-offline-simon | Bonnetain et al. | 2020 | Quantum Attacks without Superposition Queries: the Offline Simon's Algorithm | arXiv | Paper | Research | - | arXiv:2002.12439 | https://arxiv.org/abs/2002.12439 | - |
| bouchard-2020-hom | Bouchard et al. | 2020 | Two-photon interference: the Hong–Ou–Mandel effect | Reports on Progress in Physics | Review | University | 10.1088/1361-6633/abcd7a | arXiv:2006.09335 | - | - |
| bouland-2019-rcs | Bouland et al. | 2018 | On the complexity and verification of quantum random circuit sampling | Nature Physics | Paper | Research | 10.1038/s41567-018-0318-2 | arXiv:1803.04402 | https://arxiv.org/abs/1803.04402 | arXiv title: "Quantum Supremacy and the Complexity of Random Circuit Sampling" |
| boykin-1999-universal | Boykin et al. | 1999 | On Universal and Fault-Tolerant Quantum Computing | arXiv | Paper | Graduate | - | arXiv:quant-ph/9906054 | https://arxiv.org/abs/quant-ph/9906054 | - |
| boykin-2003-encryption | Boykin and Roychowdhury | 2003 | Optimal encryption of quantum bits | Physical Review A | Paper | Research | 10.1103/PhysRevA.67.042317 | arXiv:quant-ph/0003059 | - | - |
| brakerski-2021-quantumness | Brakerski et al. | 2021 | A Cryptographic Test of Quantumness and Certifiable Randomness from a Single Quantum Device | Journal of the ACM | Paper | Research | 10.1145/3441309 | arXiv:1804.00640 | https://arxiv.org/abs/1804.00640 | - |
| brandao-2015-reversible | Brandão and Gour | 2015 | Reversible Framework for Quantum Resource Theories | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.115.070503 | arXiv:1502.03149 | - | arXiv title: "The general structure of quantum resource theories" |
| branson-2003-quantum | Branson | 2003 | Quantum Physics (UCSD Physics 130) | University of California San Diego | Lecture notes | University | - | - | https://quantummechanics.ucsd.edu/ph130a/130_notes/130_notes.html | Notes dated April 2, 2003; chapter page updated 2013-04-22. |
| brassard-1997-collision | Brassard, Hoyer and Tapp | 1997 | Quantum Algorithm for the Collision Problem | arXiv | Paper | Research | - | arXiv:quant-ph/9705002 | https://arxiv.org/abs/quant-ph/9705002 | - |
| brassard-1998-counting | Brassard, Hoyer and Tapp | 1998 | Quantum Counting | arXiv | Paper | Research | - | arXiv:quant-ph/9805082 | https://arxiv.org/abs/quant-ph/9805082 | - |
| brassard-2002-amplification | Brassard et al. | 2002 | Quantum amplitude amplification and estimation | Contemporary Mathematics | Paper | Research | 10.1090/conm/305/05215 | arXiv:quant-ph/0005055 | https://arxiv.org/abs/quant-ph/0005055 | - |
| brassard-2004-telepathy | Brassard, Broadbent and Tapp | 2004 | Quantum Pseudo-Telepathy | arXiv | Review | Graduate | - | arXiv:quant-ph/0407221 | - | - |
| braunstein-2005-cv | Braunstein and van Loock | 2005 | Quantum information with continuous variables | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.77.513 | arXiv:quant-ph/0410100 | - | - |
| bravyi-1998-lattice | Bravyi and Kitaev | 1998 | Quantum codes on a lattice with boundary | arXiv | Paper | Research | - | arXiv:quant-ph/9811052 | https://arxiv.org/abs/quant-ph/9811052 | - |
| bravyi-2005-magic | Bravyi and Kitaev | 2005 | Universal quantum computation with ideal Clifford gates and noisy ancillas | Physical Review A | Paper | Research | 10.1103/PhysRevA.71.022316 | arXiv:quant-ph/0403025 | - | - |
| bravyi-2016-clifford | Bravyi and Gosset | 2016 | Improved classical simulation of quantum circuits dominated by Clifford gates | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.116.250501 | arXiv:1601.07601 | https://arxiv.org/abs/1601.07601 | - |
| bravyi-2016-trading | Bravyi, Smith and Smolin | 2016 | Trading classical and quantum computational resources | Physical Review X | Paper | Research | 10.1103/PhysRevX.6.021043 | arXiv:1506.01396 | https://arxiv.org/abs/1506.01396 | Eq. (11), Fig. 3: six-copy stabilizer decomposition |
| bravyi-2022-future | Bravyi et al. | 2022 | The future of quantum computing with superconducting qubits | Journal of Applied Physics | Review | University | 10.1063/5.0082975 | arXiv:2209.06841 | - | - |
| bravyi-2024-gross | Bravyi et al. | 2024 | High-threshold and low-overhead fault-tolerant quantum memory | Nature | Paper | Research | 10.1038/s41586-024-07107-7 | arXiv:2308.07915 | - | - |
| bremner-2011-iqp | Bremner, Jozsa and Shepherd | 2010 | Classical simulation of commuting quantum computations implies collapse of the polynomial hierarchy | Proceedings of the Royal Society A: Mathematical, Physical and Engineering Sciences | Paper | Research | 10.1098/rspa.2010.0301 | arXiv:1005.1407 | https://arxiv.org/abs/1005.1407 | - |
| bremner-2016-iqp | Bremner, Montanaro and Shepherd | 2016 | Average-case complexity versus approximate simulation of commuting quantum computations | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.117.080501 | arXiv:1504.07999 | https://arxiv.org/abs/1504.07999 | - |
| bremner-2017-noisy-iqp | Bremner, Montanaro and Shepherd | 2017 | Achieving quantum supremacy with sparse and noisy commuting quantum computations | Quantum | Paper | Research | 10.22331/q-2017-04-25-8 | arXiv:1610.01808 | https://arxiv.org/abs/1610.01808 | - |
| breuckmann-2021-ldpc | Breuckmann and Eberhardt | 2021 | Quantum Low-Density Parity-Check Codes | PRX Quantum | Review | Graduate | 10.1103/PRXQuantum.2.040101 | arXiv:2103.06309 | - | - |
| briegel-1998-repeaters | Briegel et al. | 1998 | Quantum Repeaters: The Role of Imperfect Local Operations in Quantum Communication | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.81.5932 | arXiv:quant-ph/9803056 | - | arXiv title: "Quantum repeaters for communication" |
| briegel-2009-mbqc | Briegel et al. | 2009 | Measurement-based quantum computation | Nature Physics | Review | Graduate | 10.1038/nphys1157 | arXiv:0910.1116 | - | - |
| broadbent-2009-blind | Broadbent, Fitzsimons and Kashefi | 2009 | Universal Blind Quantum Computation | 2009 50th Annual IEEE Symposium on Foundations of Computer Science | Paper | Research | 10.1109/FOCS.2009.36 | arXiv:0807.4154 | - | - |
| broadbent-2015-beyond | Broadbent and Schaffner | 2015 | Quantum cryptography beyond quantum key distribution | Designs, Codes and Cryptography | Review | Graduate | 10.1007/s10623-015-0157-4 | arXiv:1510.06120 | - | - |
| broadbent-2019-uncloneable | Broadbent and Lord | 2019 | Uncloneable Quantum Encryption via Oracles | arXiv | Paper | Research | - | arXiv:1903.00130 | - | - |
| brown-2001-binomial | Brown, Cai and DasGupta | 2001 | Interval Estimation for a Binomial Proportion | Statistical Science | Paper | Graduate | 10.1214/ss/1009213286 | - | https://www.math.kth.se/matstat/gru/sf1901/S/binomial_estimation.pdf | - |
| brunner-2014-bell | Brunner et al. | 2014 | Bell nonlocality | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.86.419 | arXiv:1303.2849 | - | - |
| bruss-1998-sixstate | Bruß | 1998 | Optimal Eavesdropping in Quantum Cryptography with Six States | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.81.3018 | arXiv:quant-ph/9805019 | - | - |
| bruzewicz-2019-ions | Bruzewicz et al. | 2019 | Trapped-ion quantum computing: Progress and challenges | Applied Physics Reviews | Review | Graduate | 10.1063/1.5088164 | arXiv:1904.04178 | - | - |
| brownnutt-2015-heating | Brownnutt et al. | 2015 | Ion-trap measurements of electric-field noise near surfaces | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.87.1419 | arXiv:1409.6572 | https://arxiv.org/abs/1409.6572 | Cited in noise-sources, Section II.C.1, equations 11 and 12 |
| budker-2007-magnetometry | Budker and Romalis | 2007 | Optical magnetometry | Nature Physics | Review | Graduate | 10.1038/nphys566 | arXiv:physics/0611246 | - | - |
| buhrman-2001-fingerprinting | Buhrman et al. | 2001 | Quantum Fingerprinting | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.87.167902 | arXiv:quant-ph/0102001 | https://arxiv.org/abs/quant-ph/0102001 | - |
| buhrman-2014-position | Buhrman et al. | 2014 | Position-Based Quantum Cryptography: Impossibility and Constructions | SIAM Journal on Computing | Paper | Research | 10.1137/130913687 | arXiv:1009.2490 | - | - |
| burkard-2023-spin | Burkard et al. | 2023 | Semiconductor spin qubits | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.95.025003 | arXiv:2112.08863 | - | - |
| cai-2023-mitigation | Cai et al. | 2023 | Quantum error mitigation | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.95.045005 | arXiv:2210.00921 | - | - |
| calsamiglia-2001-bell | Calsamiglia and Lütkenhaus | 2001 | Maximum efficiency of a linear-optical Bell-state analyzer | Applied Physics B | Paper | Research | 10.1007/s003400000484 | arXiv:quant-ph/0007058 | - | - |
| campbell-2019-qdrift | Campbell | 2019 | Random Compiler for Fast Hamiltonian Simulation | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.123.070503 | arXiv:1811.08017 | https://arxiv.org/abs/1811.08017 | - |
| cerezo-2021-local-cost | Cerezo et al. | 2021 | Cost function dependent barren plateaus in shallow parametrized quantum circuits | Nature Communications | Paper | Research | 10.1038/s41467-021-21728-w | arXiv:2001.00550 | https://arxiv.org/abs/2001.00550 | - |
| cerezo-2021-vqa | Cerezo et al. | 2021 | Variational quantum algorithms | Nature Reviews Physics | Review | Graduate | 10.1038/s42254-021-00348-9 | arXiv:2012.09265 | https://arxiv.org/abs/2012.09265 | - |
| cerezo-2022-qml | Cerezo et al. | 2022 | Challenges and opportunities in quantum machine learning | Nature Computational Science | Review | Graduate | 10.1038/s43588-022-00311-3 | arXiv:2303.09491 | - | - |
| cerezo-2025-simulability | Cerezo et al. | 2025 | Does provable absence of barren plateaus imply classical simulability? | Nature Communications | Paper | Research | 10.1038/s41467-025-63099-6 | arXiv:2312.09121 | https://arxiv.org/abs/2312.09121 | Perspective article. |
| chailloux-2009-coin | Chailloux and Kerenidis | 2009 | Optimal Quantum Strong Coin Flipping | 2009 50th Annual IEEE Symposium on Foundations of Computer Science | Paper | Research | 10.1109/FOCS.2009.71 | arXiv:0904.1511 | - | - |
| chakrabarti-2021-threshold | Chakrabarti et al. | 2021 | A Threshold for Quantum Advantage in Derivative Pricing | Quantum | Paper | Research | 10.22331/q-2021-06-01-463 | arXiv:2012.03819 | https://quantum-journal.org/papers/q-2021-06-01-463/ | - |
| chamberland-2020-heavy | Chamberland et al. | 2020 | Topological and Subsystem Codes on Low-Degree Graphs with Flag Qubits | Physical Review X | Paper | Research | 10.1103/PhysRevX.10.011022 | arXiv:1907.09528 | - | - |
| chao-2018-flag | Chao and Reichardt | 2018 | Quantum Error Correction with Only Two Extra Qubits | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.121.050502 | arXiv:1705.02329 | - | - |
| chen-2016-ir8105 | Chen et al. | 2016 | Report on Post-Quantum Cryptography | National Institute of Standards and Technology | Standard | Graduate | 10.6028/NIST.IR.8105 | - | https://nvlpubs.nist.gov/nistpubs/ir/2016/NIST.IR.8105.pdf | - |
| chen-2023-gibbs | Chen, Kastoryano and Gilyén | 2023 | An efficient and exact noncommutative quantum Gibbs sampler | arXiv | Paper | Research | - | arXiv:2311.09207 | https://arxiv.org/abs/2311.09207 | - |
| chia-2022-dequantizing | Chia et al. | 2022 | Sampling-based Sublinear Low-rank Matrix Arithmetic Framework for Dequantizing Quantum Machine Learning | Journal of the ACM | Paper | Research | 10.1145/3549524 | arXiv:1910.06151 | https://arxiv.org/abs/1910.06151 | - |
| childs-2003-exponential | Childs et al. | 2003 | Exponential algorithmic speedup by a quantum walk | Proceedings of the thirty-fifth annual ACM symposium on Theory of computing | Paper | Research | 10.1145/780542.780552 | arXiv:quant-ph/0209131 | https://arxiv.org/abs/quant-ph/0209131 | - |
| childs-2004-dirac | Childs and Goldstone | 2004 | Spatial search and the Dirac equation | Physical Review A | Paper | Research | 10.1103/PhysRevA.70.042312 | arXiv:quant-ph/0405120 | https://arxiv.org/abs/quant-ph/0405120 | - |
| childs-2004-spatial | Childs and Goldstone | 2004 | Spatial search by quantum walk | Physical Review A | Paper | Research | 10.1103/PhysRevA.70.022314 | arXiv:quant-ph/0306054 | https://arxiv.org/abs/quant-ph/0306054 | - |
| childs-2010-algebraic | Childs and van Dam | 2010 | Quantum algorithms for algebraic problems | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.82.1 | arXiv:0812.0380 | https://arxiv.org/abs/0812.0380 | - |
| childs-2012-lcu | Childs and Wiebe | 2012 | Hamiltonian simulation using linear combinations of unitary operations | Quantum Information and Computation | Paper | Research | 10.26421/QIC12.11-12-1 | arXiv:1202.5822 | https://arxiv.org/abs/1202.5822 | - |
| childs-2014-crystal | Childs and Ge | 2014 | Spatial search by continuous-time quantum walks on crystal lattices | Physical Review A | Paper | Research | 10.1103/PhysRevA.89.052337 | arXiv:1403.2676 | https://arxiv.org/abs/1403.2676 | - |
| childs-2017-linear | Childs, Kothari and Somma | 2017 | Quantum Algorithm for Systems of Linear Equations with Exponentially Improved Dependence on Precision | SIAM Journal on Computing | Paper | Research | 10.1137/16M1087072 | arXiv:1511.02306 | https://arxiv.org/abs/1511.02306 | - |
| childs-notes | Childs | 2025 | Lecture Notes on Quantum Algorithms | University of Maryland | Lecture notes | Graduate | - | - | https://www.cs.umd.edu/~amchilds/qa/ | - |
| chitambar-2014-locc | Chitambar et al. | 2014 | Everything You Always Wanted to Know About LOCC (But Were Afraid to Ask) | Communications in Mathematical Physics | Paper | Graduate | 10.1007/s00220-014-1953-9 | arXiv:1210.4583 | - | - |
| chitambar-2019-resource | Chitambar and Gour | 2019 | Quantum resource theories | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.91.025001 | arXiv:1806.06107 | - | - |
| cirac-1999-distributed | Cirac et al. | 1999 | Distributed quantum computation over noisy channels | Physical Review A | Paper | Research | 10.1103/PhysRevA.59.4249 | arXiv:quant-ph/9803017 | - | - |
| cirq-docs | Google Quantum AI | - | Cirq documentation | Official docs | Docs | Intro | - | - | https://quantumai.google/cirq | - |
| clerk-2010-noise | Clerk et al. | 2010 | Introduction to quantum noise, measurement, and amplification | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.82.1155 | arXiv:0810.4729 | - | - |
| cleve-1999-sharing | Cleve, Gottesman and Lo | 1999 | How to Share a Quantum Secret | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.83.648 | arXiv:quant-ph/9901025 | - | - |
| coffman-2000-distributed | Coffman, Kundu and Wootters | 2000 | Distributed entanglement | Physical Review A | Paper | Research | 10.1103/PhysRevA.61.052306 | arXiv:quant-ph/9907047 | https://arxiv.org/abs/quant-ph/9907047v2 | Three-tangle residual, p8 |
| coles-2017-entropic | Coles et al. | 2017 | Entropic uncertainty relations and their applications | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.89.015002 | arXiv:1511.04857 | - | - |
| complexity-zoo | Aaronson et al. | - | Complexity Zoo | complexityzoo.net | Encyclopedia | University | - | - | https://complexityzoo.net/Complexity_Zoo | - |
| cong-2019-qcnn | Cong, Choi and Lukin | 2019 | Quantum convolutional neural networks | Nature Physics | Paper | Research | 10.1038/s41567-019-0648-8 | arXiv:1810.03787 | https://arxiv.org/abs/1810.03787 | - |
| cooper-2020-sp800208 | Cooper et al. | 2020 | Recommendation for Stateful Hash-Based Signature Schemes | National Institute of Standards and Technology | Standard | Graduate | 10.6028/NIST.SP.800-208 | - | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-208.pdf | - |
| corcoles-2021-dynamic | Córcoles et al. | 2021 | Exploiting Dynamic Quantum Circuits in a Quantum Algorithm with Superconducting Qubits | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.127.100501 | arXiv:2102.01682 | - | - |
| cornelissen-2026-triangle | Cornelissen, Gilani and Zhou | 2026 | A Quantum Lower Bound for Triangle Finding | arXiv | Paper | Research | - | arXiv:2611.06751 | https://arxiv.org/abs/2611.06751 | Preprint, 4 November 2026, not peer-reviewed |
| costa-2022-linear | Costa et al. | 2022 | Optimal Scaling Quantum Linear-Systems Solver via Discrete Adiabatic Theorem | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.3.040303 | arXiv:2111.08152 | https://arxiv.org/abs/2111.08152 | arXiv title: "Optimal scaling quantum linear systems solver via discrete adiabatic theorem" |
| cronin-2009-interferometry | Cronin, Schmiedmayer and Pritchard | 2009 | Optics and interferometry with atoms and molecules | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.81.1051 | arXiv:0712.3703 | - | arXiv title: "Atom Interferometers" |
| cross-2017-openqasm | Cross et al. | 2017 | Open Quantum Assembly Language | arXiv | Paper | University | - | arXiv:1707.03429 | - | - |
| cross-2019-volume | Cross et al. | 2019 | Validating quantum computers using randomized model circuits | Physical Review A | Paper | Research | 10.1103/PhysRevA.100.032328 | arXiv:1811.12926 | - | - |
| cross-2022-openqasm | Cross et al. | 2022 | OpenQASM 3: A Broader and Deeper Quantum Assembly Language | ACM Transactions on Quantum Computing | Standard | University | 10.1145/3505636 | arXiv:2104.14722 | - | - |
| cuccaro-2004-adder | Cuccaro et al. | 2004 | A new quantum ripple-carry addition circuit | arXiv | Paper | Research | - | arXiv:quant-ph/0410184 | - | - |
| draper-2000-adder | Thomas G. Draper | 2000 | Addition on a Quantum Computer | arXiv | Paper | Research | - | arXiv:quant-ph/0008033 | - | - |
| cuffaro-2024-quantcomp | Cuffaro and Hagar | 2024 | Quantum Computing | Stanford Encyclopedia of Philosophy | Encyclopedia | University | - | - | https://plato.stanford.edu/entries/qt-quantcomp/ | - |
| czarnik-2021-cdr | Czarnik et al. | 2021 | Error mitigation with Clifford quantum-circuit data | Quantum | Paper | Research | 10.22331/q-2021-11-26-592 | arXiv:2005.10189 | - | - |
| dahlberg-2019-linklayer | Dahlberg et al. | 2019 | A link layer protocol for quantum networks | Proceedings of the ACM Special Interest Group on Data Communication | Paper | Research | 10.1145/3341302.3342070 | arXiv:1903.09778 | - | - |
| dalzell-2023-survey | Dalzell et al. | 2025 | Quantum Algorithms | Cambridge University Press | Review | Graduate | 10.1017/9781009639651 | arXiv:2310.03011 | https://arxiv.org/abs/2310.03011 | - |
| dassarma-2015-majorana | Das Sarma, Freedman and Nayak | 2015 | Majorana Zero Modes and Topological Quantum Computation | arXiv | Review | Graduate | - | arXiv:1501.02813 | - | - |
| dawson-2005-solovay | Dawson and Nielsen | 2006 | The Solovay-Kitaev algorithm | Quantum Information and Computation | Paper | Graduate | 10.26421/QIC6.1-6 | arXiv:quant-ph/0505030 | - | - |
| degen-2017-sensing | Degen, Reinhard and Cappellaro | 2017 | Quantum sensing | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.89.035002 | arXiv:1611.02427 | - | - |
| delfosse-2021-unionfind | Delfosse and Nickerson | 2021 | Almost-linear time decoding algorithm for topological codes | Quantum | Paper | Research | 10.22331/q-2021-12-02-595 | - | - | - |
| demkowicz-2012-elusive | Demkowicz-Dobrzański, Kołodyński and Guţă | 2012 | The elusive Heisenberg limit in quantum-enhanced metrology | Nature Communications | Paper | Research | 10.1038/ncomms2067 | arXiv:1201.3940 | - | - |
| dennis-2002-memory | Dennis et al. | 2002 | Topological quantum memory | Journal of Mathematical Physics | Paper | Research | 10.1063/1.1499754 | arXiv:quant-ph/0110143 | - | - |
| deraedt-2019-simulator | De Raedt et al. | 2019 | Massively parallel quantum computer simulator, eleven years later | Computer Physics Communications | Paper | Research | 10.1016/j.cpc.2018.11.005 | arXiv:1805.04708 | - | - |
| devetak-2005-private | Devetak | 2005 | The Private Classical Capacity and Quantum Capacity of a Quantum Channel | IEEE Transactions on Information Theory | Paper | Research | 10.1109/TIT.2004.839515 | arXiv:quant-ph/0304127 | - | - |
| devitt-2016-cloud | Devitt | 2016 | Performing quantum computing experiments in the cloud | Physical Review A | Paper | University | 10.1103/PhysRevA.94.032329 | arXiv:1605.05709 | - | - |
| dewolf-notes | de Wolf | 2019 | Quantum Computing: Lecture Notes | QuSoft, CWI and University of Amsterdam | Lecture notes | University | - | arXiv:1907.09415 | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | - |
| ding-2023-multiple | Ding and Lin | 2023 | Simultaneous estimation of multiple eigenvalues with short-depth quantum circuit on early fault-tolerant quantum computers | Quantum | Paper | Research | 10.22331/q-2023-10-11-1136 | arXiv:2303.05714 | https://quantum-journal.org/papers/q-2023-10-11-1136/ | - |
| divincenzo-2000-physical | DiVincenzo | 2000 | The Physical Implementation of Quantum Computation | Fortschritte der Physik | Paper | University | 10.1002/1521-3978(200009)48:9/11<771::AID-PROP771>3.0.CO;2-E | arXiv:quant-ph/0002077 | - | - |
| dobsicek-2007-iterative | Dobšíček et al. | 2007 | Arbitrary accuracy iterative quantum phase estimation algorithm using a single ancillary qubit: A two-qubit benchmark | Physical Review A | Paper | Research | 10.1103/PhysRevA.76.030306 | arXiv:quant-ph/0610214 | https://arxiv.org/abs/quant-ph/0610214 | arXiv title: "Arbitrary accuracy iterative phase estimation algorithm as a two qubit benchmark" |
| doherty-2013-nv | Doherty et al. | 2013 | The nitrogen-vacancy colour centre in diamond | Physics Reports | Review | Graduate | 10.1016/j.physrep.2013.02.001 | arXiv:1302.3288 | - | - |
| duan-1998-probabilistic-cloning | Duan and Guo | 1998 | Probabilistic Cloning and Identification of Linearly Independent Quantum States | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.80.4999 | arXiv:quant-ph/9804064 | https://arxiv.org/abs/quant-ph/9804064 | - |
| duchi-2023-information | Duchi | 2023 | Lecture Notes on Statistics and Information Theory | Stanford University | Lecture notes | Graduate | - | - | https://web.stanford.edu/class/stats311/lecture-notes.pdf#page=36 | - |
| dur-2000-three | Dür, Vidal and Cirac | 2000 | Three qubits can be entangled in two inequivalent ways | Physical Review A | Paper | Research | 10.1103/PhysRevA.62.062314 | arXiv:quant-ph/0005115 | - | - |
| durr-1996-minimum | Durr and Hoyer | 1996 | A Quantum Algorithm for Finding the Minimum | arXiv | Paper | Research | - | arXiv:quant-ph/9607014 | https://arxiv.org/abs/quant-ph/9607014 | - |
| furrow-2008-panoply | Furrow | 2008 | A Panoply of Quantum Algorithms | Quantum Information and Computation | Paper | Research | 10.26421/QIC8.8-9-11 | arXiv:quant-ph/0606127 | https://arxiv.org/abs/quant-ph/0606127 | Sections 2.4 and 3.6, weighted shortest-path improvement |
| durr-2006-graph | Dürr et al. | 2006 | Quantum Query Complexity of Some Graph Problems | SIAM Journal on Computing | Paper | Research | 10.1137/050644719 | arXiv:quant-ph/0401091 | https://arxiv.org/abs/quant-ph/0401091 | - |
| eastin-2009-transversal | Eastin and Knill | 2009 | Restrictions on Transversal Encoded Quantum Gate Sets | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.102.110502 | arXiv:0811.4262 | - | - |
| eczoo | Albert and Faist (eds.) | - | The Error Correction Zoo | errorcorrectionzoo.org | Encyclopedia | University | - | - | https://errorcorrectionzoo.org/ | - |
| egger-2021-warmstart | Egger, Mareček and Woerner | 2021 | Warm-starting quantum optimization | Quantum | Paper | Research | 10.22331/q-2021-06-17-479 | arXiv:2009.10095 | https://quantum-journal.org/papers/q-2021-06-17-479/ | - |
| eisert-2020-certification | Eisert et al. | 2020 | Quantum certification and benchmarking | Nature Reviews Physics | Review | Graduate | 10.1038/s42254-020-0186-4 | arXiv:1910.06343 | - | - |
| elitzur-1993-bomb | Elitzur and Vaidman | 1993 | Quantum mechanical interaction-free measurements | Foundations of Physics | Paper | Research | 10.1007/BF00736012 | arXiv:hep-th/9305002 | - | - |
| escher-2011-noisy | Escher, de Matos Filho and Davidovich | 2011 | General framework for estimating the ultimate precision limit in noisy quantum-enhanced metrology | Nature Physics | Paper | Research | 10.1038/nphys1958 | arXiv:1201.1693 | - | - |
| etsi-2018-wp27 | Lucamarini et al. | 2018 | Implementation Security of Quantum Cryptography: Introduction, challenges, solutions | ETSI White Paper No. 27 | Review | Graduate | - | - | https://www.etsi.org/images/files/ETSIWhitePapers/etsi_wp27_qkd_imp_sec_FINAL.pdf | - |
| etsi-2019-qkd014 | ETSI | 2019 | GS QKD 014 V1.1.1: Protocol and data format of REST-based key delivery API | ETSI Group Specification | Standard | Graduate | - | - | https://www.etsi.org/deliver/etsi_gs/QKD/001_099/014/01.01.01_60/gs_QKD014v010101p.pdf | - |
| farhi-1998-trees | Farhi and Gutmann | 1998 | Quantum computation and decision trees | Physical Review A | Paper | Research | 10.1103/PhysRevA.58.915 | arXiv:quant-ph/9706062 | https://arxiv.org/abs/quant-ph/9706062 | - |
| farhi-2007-nand | Farhi, Goldstone and Gutmann | 2007 | A Quantum Algorithm for the Hamiltonian NAND Tree | arXiv | Paper | Research | - | arXiv:quant-ph/0702144 | https://arxiv.org/abs/quant-ph/0702144 | - |
| farhi-2014-qaoa | Farhi, Goldstone and Gutmann | 2014 | A Quantum Approximate Optimization Algorithm | arXiv | Paper | Research | - | arXiv:1411.4028 | https://arxiv.org/abs/1411.4028 | - |
| farhi-2018-qnn | Farhi and Neven | 2018 | Classification with Quantum Neural Networks on Near Term Processors | arXiv | Paper | Research | - | arXiv:1802.06002 | https://arxiv.org/abs/1802.06002 | - |
| fine-2017-epr | Fine | 2017 | The Einstein-Podolsky-Rosen Argument in Quantum Theory | Stanford Encyclopedia of Philosophy | Encyclopedia | University | - | - | https://plato.stanford.edu/entries/qt-epr/ | - |
| fitzsimons-2017-private | Fitzsimons | 2017 | Private quantum computation: an introduction to blind quantum computing and related protocols | npj Quantum Information | Review | Graduate | 10.1038/s41534-017-0025-3 | arXiv:1611.10107 | - | - |
| fowler-2012-surface | Fowler et al. | 2012 | Surface codes: Towards practical large-scale quantum computation | Physical Review A | Paper | Graduate | 10.1103/PhysRevA.86.032324 | arXiv:1208.0928 | - | - |
| fox-2020-industry | Fox, Zwickl and Lewandowski | 2020 | Preparing for the quantum revolution: What is the role of higher education? | Physical Review Physics Education Research | Paper | Intro | 10.1103/PhysRevPhysEducRes.16.020131 | arXiv:2006.16444 | - | - |
| foxen-2020-fsim | Foxen et al. | 2020 | Demonstrating a Continuous Set of Two-qubit Gates for Near-term Quantum Algorithms | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.125.120504 | arXiv:2001.08343 | - | - |
| fuchs-1999-distinguishability | Fuchs and van de Graaf | 1999 | Cryptographic distinguishability measures for quantum-mechanical states | IEEE Transactions on Information Theory | Paper | Research | 10.1109/18.761271 | arXiv:quant-ph/9712042v2 | https://arxiv.org/abs/quant-ph/9712042v2 | - |
| gao-2025-zuchongzhi | Gao et al. | 2025 | Establishing a New Benchmark in Quantum Computational Advantage with 105-qubit Zuchongzhi 3.0 Processor | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.134.090601 | arXiv:2412.11924 | - | - |
| geiger-2020-inertial | Geiger et al. | 2020 | High-accuracy inertial measurements with cold-atom sensors | AVS Quantum Science | Review | Graduate | 10.1116/5.0009093 | arXiv:2003.12516 | - | - |
| george-2024-cmos | George et al. | 2024 | 12-spin-qubit arrays fabricated on a 300 mm semiconductor manufacturing line | arXiv | Paper | Research | - | arXiv:2410.16583 | - | - |
| georgescu-2014-simulation | Georgescu, Ashhab and Nori | 2014 | Quantum simulation | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.86.153 | arXiv:1308.6253 | https://arxiv.org/abs/1308.6253 | - |
| gharibian-2022-guided | Gharibian and Le Gall | 2022 | Dequantizing the Quantum singular value transformation: hardness and applications to Quantum chemistry and the Quantum PCP conjecture | Proceedings of the 54th Annual ACM SIGACT Symposium on Theory of Computing | Paper | Research | 10.1145/3519935.3519991 | arXiv:2111.09079 | https://arxiv.org/abs/2111.09079 | - |
| gidney-2021-rsa | Gidney and Ekerå | 2021 | How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits | Quantum | Paper | Research | 10.22331/q-2021-04-15-433 | arXiv:1905.09749 | https://quantum-journal.org/papers/q-2021-04-15-433/ | - |
| gidney-2021-stim | Gidney | 2021 | Stim: a fast stabilizer circuit simulator | Quantum | Paper | Research | 10.22331/q-2021-07-06-497 | arXiv:2103.02202 | - | - |
| gidney-2025-million | Gidney | 2025 | How to factor 2048 bit RSA integers with less than a million noisy qubits | arXiv | Paper | Research | - | arXiv:2505.15917 | - | - |
| gilyen-2017-gradient | Gilyén, Arunachalam and Wiebe | 2017 | Optimizing quantum optimization algorithms via faster quantum gradient computation | arXiv | Paper | Research | - | arXiv:1711.00465 | https://arxiv.org/abs/1711.00465 | - |
| gilyen-2019-qsvt | Gilyén et al. | 2019 | Quantum singular value transformation and beyond: exponential improvements for quantum matrix arithmetics | Proceedings of the 51st Annual ACM SIGACT Symposium on Theory of Computing | Paper | Research | 10.1145/3313276.3316366 | arXiv:1806.01838 | https://arxiv.org/abs/1806.01838 | - |
| giovannetti-2004-enhanced | Giovannetti, Lloyd and Maccone | 2004 | Quantum-Enhanced Measurements: Beating the Standard Quantum Limit | Science | Review | University | 10.1126/science.1104149 | arXiv:quant-ph/0412078 | - | - |
| giovannetti-2006-metrology | Giovannetti, Lloyd and Maccone | 2006 | Quantum Metrology | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.96.010401 | arXiv:quant-ph/0509179 | - | - |
| giovannetti-2008-qram | Giovannetti, Lloyd and Maccone | 2008 | Quantum Random Access Memory | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.100.160501 | arXiv:0708.1879 | https://arxiv.org/abs/0708.1879 | - |
| giovannetti-2011-metrology | Giovannetti, Lloyd and Maccone | 2011 | Advances in quantum metrology | Nature Photonics | Review | University | 10.1038/nphoton.2011.35 | arXiv:1102.2318 | - | - |
| gisin-2002-qkd | Gisin et al. | 2002 | Quantum cryptography | Reviews of Modern Physics | Review | University | 10.1103/RevModPhys.74.145 | arXiv:quant-ph/0101098 | - | - |
| gisin-2007-communication | Gisin and Thew | 2007 | Quantum communication | Nature Photonics | Review | University | 10.1038/nphoton.2007.22 | arXiv:quant-ph/0703255 | - | - |
| glaser-2015-control | Glaser et al. | 2015 | Training Schrödinger’s cat: quantum optimal control | The European Physical Journal D | Review | Graduate | 10.1140/epjd/e2015-60464-1 | arXiv:1508.00442 | - | - |
| google-2024-threshold | Google Quantum AI and Collaborators et al. | 2024 | Quantum error correction below the surface code threshold | Nature | Paper | Research | 10.1038/s41586-024-08449-y | arXiv:2408.13687 | - | - |
| google-2024-willow-spec | Google Quantum AI | 2024 | Willow Spec Sheet | Google Quantum AI | Report | University | - | - | https://quantumai.google/static/site-assets/downloads/willow-spec-sheet.pdf#page=1 | Hardware metrics, December 9, 2024. |
| goold-2016-thermo | Goold et al. | 2016 | The role of quantum information in thermodynamics: a topical review | Journal of Physics A: Mathematical and Theoretical | Review | Graduate | 10.1088/1751-8113/49/14/143001 | arXiv:1505.07835 | - | - |
| gottesman-1999-gate | Gottesman and Chuang | 1999 | Demonstrating the viability of universal quantum computation using teleportation and single-qubit operations | Nature | Paper | Research | 10.1038/46503 | arXiv:quant-ph/9908010 | - | arXiv title: "Quantum Teleportation is a Universal Computational Primitive" |
| gottesman-2001-gkp | Gottesman, Kitaev and Preskill | 2001 | Encoding a qubit in an oscillator | Physical Review A | Paper | Research | 10.1103/PhysRevA.64.012310 | arXiv:quant-ph/0008040 | - | - |
| gottesman-2009-intro | Gottesman | 2009 | An Introduction to Quantum Error Correction and Fault-Tolerant Quantum Computation | arXiv | Lecture notes | Graduate | - | arXiv:0904.2557 | - | - |
| gottesman-2012-telescopes | Gottesman, Jennewein and Croke | 2012 | Longer-Baseline Telescopes Using Quantum Repeaters | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.109.070503 | arXiv:1107.2939 | - | - |
| green-2013-quipper | Green et al. | 2013 | Quipper | Proceedings of the 34th ACM SIGPLAN Conference on Programming Language Design and Implementation | Paper | Research | 10.1145/2491956.2462177 | arXiv:1304.3390 | - | - |
| greenbaum-2015-gst | Greenbaum | 2015 | Introduction to Quantum Gate Set Tomography | arXiv | Review | Graduate | - | arXiv:1509.02921 | - | - |
| grosshans-2002-cvqkd | Grosshans and Grangier | 2002 | Continuous Variable Quantum Cryptography Using Coherent States | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.88.057902 | arXiv:quant-ph/0109084 | - | - |
| grover-2002-superpositions | Grover and Rudolph | 2002 | Creating superpositions that correspond to efficiently integrable probability distributions | arXiv | Paper | Research | - | arXiv:quant-ph/0208112 | https://arxiv.org/abs/quant-ph/0208112 | - |
| guillaud-2019-cat | Guillaud and Mirrahimi | 2019 | Repetition Cat Qubits for Fault-Tolerant Quantum Computation | arXiv | Paper | Research | - | arXiv:1904.09474 | - | - |
| guo-2019-distributed | Guo et al. | 2019 | Distributed quantum sensing in a continuous-variable entangled network | Nature Physics | Paper | Research | 10.1038/s41567-019-0743-x | arXiv:1905.09408 | - | - |
| hagar-2024-quantcomp | Hagar and Cuffaro | 2024 | Quantum Computing | Stanford Encyclopedia of Philosophy | Encyclopedia | University | - | - | https://plato.stanford.edu/entries/qt-quantcomp/ | - |
| hamilton-2017-gbs | Hamilton et al. | 2017 | Gaussian Boson Sampling | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.119.170501 | arXiv:1612.01199 | https://arxiv.org/abs/1612.01199 | - |
| hamming-1950-codes | Hamming | 1950 | Error Detecting and Error Correcting Codes | Bell System Technical Journal | Paper | University | 10.1002/j.1538-7305.1950.tb00463.x | - | https://zoo.cs.yale.edu/classes/cs323/doc/Hamming.pdf#page=4 | - |
| haner-2026-ecdlog | Häner et al. | 2026 | Computing 256-bit elliptic curve discrete logarithms in 26 days on a fault-tolerant trapped-ion quantum computer with 20,000 qubits | arXiv | Paper | Research | - | arXiv:2609.05625 | https://arxiv.org/abs/2609.05625 | Preprint, not peer-reviewed |
| hangleiter-2023-sampling | Hangleiter and Eisert | 2023 | Computational advantage of quantum random sampling | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.95.035001 | arXiv:2206.04079 | https://arxiv.org/abs/2206.04079 | - |
| harrigan-2024-qualtran | Harrigan et al. | 2024 | Expressing and Analyzing Quantum Algorithms with Qualtran | arXiv | Paper | Research | - | arXiv:2409.04643 | - | - |
| harrow-2017-supremacy | Harrow and Montanaro | 2017 | Quantum computational supremacy | Nature | Review | University | 10.1038/nature23458 | arXiv:1809.07442 | https://arxiv.org/abs/1809.07442 | - |
| harvey-2022-spin | Harvey | 2022 | Quantum Dots/Spin Qubits | Oxford Research Encyclopedia of Physics | Encyclopedia | University | 10.1093/acrefore/9780190871994.013.83 | arXiv:2204.04261 | - | - |
| hastings-2021-floquet | Hastings and Haah | 2021 | Dynamically Generated Logical Qubits | Quantum | Paper | Research | 10.22331/q-2021-10-19-564 | arXiv:2107.02194 | - | - |
| hauke-2020-annealing | Hauke et al. | 2020 | Perspectives of quantum annealing: methods and implementations | Reports on Progress in Physics | Review | Graduate | 10.1088/1361-6633/ab85b8 | arXiv:1903.06559 | - | - |
| havlicek-2019-feature | Havlíček et al. | 2019 | Supervised learning with quantum-enhanced feature spaces | Nature | Paper | Research | 10.1038/s41586-019-0980-2 | arXiv:1804.11326 | https://arxiv.org/abs/1804.11326 | - |
| held-2022-kochenspecker | Held | 2022 | The Kochen-Specker Theorem | Stanford Encyclopedia of Philosophy | Encyclopedia | University | - | - | https://plato.stanford.edu/entries/kochen-specker/ | - |
| helsen-2022-rb | Helsen et al. | 2022 | General Framework for Randomized Benchmarking | PRX Quantum | Paper | Graduate | 10.1103/PRXQuantum.3.020357 | arXiv:2010.07974 | - | - |
| henriet-2020-neutral | Henriet et al. | 2020 | Quantum computing with neutral atoms | Quantum | Review | University | 10.22331/q-2020-09-21-327 | arXiv:2006.12326 | - | - |
| hensen-2015-loophole | Hensen et al. | 2015 | Loophole-free Bell inequality violation using electron spins separated by 1.3 kilometres | Nature | Paper | Research | 10.1038/nature15759 | arXiv:1508.05949 | - | arXiv title: "Experimental loophole-free violation of a Bell inequality using entangled electron spins separated by 1.3 km" |
| herman-2022-survey | Herman et al. | 2022 | A Survey of Quantum Computing for Finance | arXiv | Review | Graduate | - | arXiv:2201.02773 | - | - |
| herrero-2017-qrng | Herrero-Collantes and Garcia-Escartin | 2017 | Quantum random number generators | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.89.015004 | arXiv:1604.03304 | - | - |
| herrman-2022-multi-angle | Herrman et al. | 2022 | Multi-angle quantum approximate optimization algorithm | Scientific Reports | Paper | Research | 10.1038/s41598-022-10555-8 | arXiv:2109.11455 | https://arxiv.org/abs/2109.11455 | - |
| heshami-2016-memories | Heshami et al. | 2016 | Quantum memories: emerging applications and recent advances | Journal of Modern Optics | Review | Graduate | 10.1080/09500340.2016.1148212 | arXiv:1511.04018 | - | - |
| higgott-2019-excited | Higgott, Wang and Brierley | 2019 | Variational Quantum Computation of Excited States | Quantum | Paper | Research | 10.22331/q-2019-07-01-156 | arXiv:1805.08138 | https://quantum-journal.org/papers/q-2019-07-01-156/ | - |
| higgott-2022-pymatching | Higgott | 2022 | PyMatching: A Python Package for Decoding Quantum Codes with Minimum-Weight Perfect Matching | ACM Transactions on Quantum Computing | Paper | Research | 10.1145/3505637 | arXiv:2105.13082 | - | - |
| higgott-2023-blossom | Higgott and Gidney | 2023 | Sparse Blossom: correcting a million errors per core second with minimum-weight matching | arXiv | Paper | Research | - | arXiv:2303.15933 | - | - |
| hilgevoord-2016-uncertainty | Hilgevoord and Uffink | 2016 | The Uncertainty Principle | Stanford Encyclopedia of Philosophy | Encyclopedia | University | - | - | https://plato.stanford.edu/entries/qt-uncertainty/ | - |
| hillery-1999-sharing | Hillery, Bužek and Berthiaume | 1999 | Quantum secret sharing | Physical Review A | Paper | Research | 10.1103/PhysRevA.59.1829 | arXiv:quant-ph/9806063 | - | - |
| hoefler-2023-disentangling | Hoefler, Häner and Troyer | 2023 | Disentangling Hype from Practicality: On Realistically Achieving Quantum Advantage | Communications of the ACM | Paper | University | 10.1145/3571725 | arXiv:2307.00523 | https://arxiv.org/abs/2307.00523 | - |
| horodecki-1998-bound | Horodecki, Horodecki and Horodecki | 1998 | Mixed-State Entanglement and Distillation: Is there a “Bound” Entanglement in Nature? | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.80.5239 | arXiv:quant-ph/9801069 | - | - |
| horodecki-2005-partial | Horodecki, Oppenheim and Winter | 2005 | Partial quantum information | Nature | Paper | Research | 10.1038/nature03909 | arXiv:quant-ph/0505062 | - | arXiv title: "Quantum information can be negative" |
| horodecki-2006-merging | Horodecki, Oppenheim and Winter | 2006 | Quantum state merging and negative information | Communications in Mathematical Physics | Paper | Research | 10.1007/s00220-006-0118-x | arXiv:quant-ph/0512247 | https://arxiv.org/abs/quant-ph/0512247v1 | Theorem 2 p. 4: the merging cost is S(A|B), and a negative value gives ebits by LOCC; full proof in Sections III and IV, pp. 5–11 |
| horodecki-2009-entanglement | Horodecki et al. | 2009 | Quantum entanglement | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.81.865 | arXiv:quant-ph/0702225 | - | - |
| horsman-2012-surgery | Horsman et al. | 2012 | Surface code quantum computing by lattice surgery | New Journal of Physics | Paper | Research | 10.1088/1367-2630/14/12/123011 | arXiv:1111.4022 | - | - |
| huang-2019-assertions | Huang and Martonosi | 2019 | Statistical assertions for validating patterns and finding bugs in quantum programs | Proceedings of the 46th International Symposium on Computer Architecture | Paper | Research | 10.1145/3307650.3322213 | arXiv:1905.09721 | - | - |
| huang-2020-shadows | Huang, Kueng and Preskill | 2020 | Predicting many properties of a quantum system from very few measurements | Nature Physics | Paper | Research | 10.1038/s41567-020-0932-7 | arXiv:2002.08953 | https://arxiv.org/abs/2002.08953 | - |
| huang-2021-bounds | Huang, Kueng and Preskill | 2021 | Information-Theoretic Bounds on Quantum Advantage in Machine Learning | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.126.190505 | arXiv:2101.02464 | https://arxiv.org/abs/2101.02464 | - |
| huang-2022-experiments | Huang et al. | 2022 | Quantum advantage in learning from experiments | Science | Paper | Research | 10.1126/science.abn7293 | arXiv:2112.00778 | https://arxiv.org/abs/2112.00778 | - |
| huang-2023-heisenberg | Huang et al. | 2023 | Learning Many-Body Hamiltonians with Heisenberg-Limited Scaling | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.130.200403 | arXiv:2210.03030 | https://arxiv.org/abs/2210.03030 | - |
| huggins-2021-virtual | Huggins et al. | 2021 | Virtual Distillation for Quantum Error Mitigation | Physical Review X | Paper | Research | 10.1103/PhysRevX.11.041036 | arXiv:2011.07064 | - | - |
| hughes-2021-needs | Hughes et al. | 2021 | Assessing the Needs of the Quantum Industry | arXiv | Paper | Research | - | arXiv:2109.03601 | - | - |
| ibm-course-business | IBM Quantum | - | Quantum business foundations | IBM Quantum Learning | Course | Intro | - | - | https://quantum.cloud.ibm.com/learning/en/courses/quantum-business-foundations | - |
| ibm-course-hpc | IBM Quantum | - | Integrating quantum and high-performance computing | IBM Quantum Learning | Course | Intro | - | - | https://quantum.cloud.ibm.com/learning/en/courses/integrating-quantum-and-high-performance-computing | - |
| ibm-course-practice | IBM Quantum | - | Quantum computing in practice | IBM Quantum Learning | Course | Intro | - | - | https://quantum.cloud.ibm.com/learning/en/courses/quantum-computing-in-practice | - |
| ibm-course-toolsadvantage | IBM Quantum | - | Tools for quantum advantage | IBM Quantum Learning | Course | Intro | - | - | https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage | - |
| ibm-course-useqc | IBM Quantum | - | Use a quantum computer today | IBM Quantum Learning | Course | Intro | - | - | https://quantum.cloud.ibm.com/learning/en/courses/use-a-qc-today | - |
| ibm-course-utilityscale | IBM Quantum | - | Utility-scale quantum computing | IBM Quantum Learning | Course | Intro | - | - | https://quantum.cloud.ibm.com/learning/en/courses/utility-scale-quantum-computing | - |
| ibm-diagonalization-course | IBM Quantum | - | Quantum diagonalization algorithms | IBM Quantum Learning | Course | Intro | - | - | https://quantum.cloud.ibm.com/learning/en/courses/quantum-diagonalization-algorithms | - |
| ibm-practice-course | IBM Quantum | - | Quantum computing in practice | IBM Quantum Learning | Course | Intro | - | - | https://quantum.cloud.ibm.com/learning/en/courses/quantum-computing-in-practice | - |
| ibm-qml-course | IBM Quantum | - | Quantum machine learning | IBM Quantum Learning | Course | Intro | - | - | https://quantum.cloud.ibm.com/learning/en/courses/quantum-machine-learning | - |
| ibm-variational-course | IBM Quantum | - | Variational algorithm design | IBM Quantum Learning | Course | Intro | - | - | https://quantum.cloud.ibm.com/learning/en/courses/variational-algorithm-design | - |
| illowsky-2023-stats | Illowsky and Dean | 2023 | Introductory Statistics 2e | OpenStax | Textbook (free) | University | - | - | https://openstax.org/details/books/introductory-statistics-2e | - |
| ismael-2025-qm | Ismael | 2025 | Quantum Mechanics | Stanford Encyclopedia of Philosophy | Encyclopedia | University | - | - | https://plato.stanford.edu/entries/qm/ | - |
| itano-2006-zeno | Itano | 2006 | Perspectives on the quantum Zeno paradox | arXiv | Review | Graduate | - | arXiv:quant-ph/0612187 | - | - |
| james-2001-qubits | James et al. | 2001 | Measurement of qubits | Physical Review A | Paper | Research | 10.1103/PhysRevA.64.052312 | arXiv:quant-ph/0103121 | - | - |
| jaques-2020-grover | Jaques et al. | 2020 | Implementing Grover Oracles for Quantum Key Search on AES and LowMC | Lecture Notes in Computer Science | Paper | Research | 10.1007/978-3-030-45724-2_10 | arXiv:1910.01700 | - | - |
| jaques-2025-qram | Jaques and Rattew | 2025 | QRAM: A Survey and Critique | Quantum | Review | Graduate | 10.22331/q-2025-12-02-1922 | arXiv:2305.10310 | https://quantum-journal.org/papers/q-2025-12-02-1922/ | - |
| jarret-2018-backtracking | Jarret and Wan | 2018 | Improved quantum backtracking algorithms using effective resistance estimates | Physical Review A | Paper | Research | 10.1103/PhysRevA.97.022337 | arXiv:1711.05295 | https://arxiv.org/abs/1711.05295 | - |
| javadiabhari-2024-qiskit | Javadi-Abhari et al. | 2024 | Quantum computing with Qiskit | arXiv | Paper | University | - | arXiv:2405.08810 | - | - |
| johansson-2013-qutip | Johansson, Nation and Nori | 2013 | QuTiP 2: A Python framework for the dynamics of open quantum systems | Computer Physics Communications | Paper | Graduate | 10.1016/j.cpc.2012.11.019 | arXiv:1211.6518 | - | - |
| jordan-2005-gradient | Jordan | 2005 | Fast Quantum Algorithm for Numerical Gradient Estimation | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.95.050501 | arXiv:quant-ph/0405146 | https://arxiv.org/abs/quant-ph/0405146 | - |
| jordan-2012-qft | Jordan, Lee and Preskill | 2012 | Quantum Algorithms for Quantum Field Theories | Science | Paper | Research | 10.1126/science.1217069 | arXiv:1111.3633 | https://arxiv.org/abs/1111.3633 | - |
| aizenman-2021-triviality | Aizenman and Duminil-Copin | 2021 | Marginal triviality of the scaling limits of critical 4D Ising and $\phi_4^4$ models | Annals of Mathematics | Paper | Research | 10.4007/annals.2021.194.1.3 | arXiv:1912.07973 | https://arxiv.org/abs/1912.07973 | Theorem 1.2; nearest-neighbor fully Euclidean models under stated scaling assumptions. |
| feldman-1975-phi4 | Feldman and Osterwalder | 1975 | The Wightman axioms and the mass gap for weakly coupled (Φ4)3 quantum field theories | International Symposium on Mathematical Problems in Theoretical Physics | Paper | Research | - | - | https://inspirehep.net/files/ead1c7d8e3bc37c44d186514eba5ce45#page=2 | Theorems I–IV; weak-coupling construction, not a quantitative scattering rate. |
| eckmann-1979-borel | Eckmann and Epstein | 1979 | Borel summability of the mass and the S-matrix in φ4 models | IHES preprint IHES/79/P/255 | Paper | Research | - | - | https://repo-archives.ihes.fr/FONDS_IHES/I_Prepublications/EPSTEIN/Depuis_1964/P_79_255/P_79_255.pdf#page=2 | Elastic two-particle scattering in two spacetime dimensions. |
| eckmann-1976-scattering | Eckmann, Epstein and Fröhlich | 1976 | Asymptotic perturbation expansion for the S-matrix and the definition of time ordered functions in relativistic quantum field models | Annales de l’Institut Henri Poincaré A | Paper | Research | - | - | https://www.numdam.org/item/AIHPA_1976__25_1_1_0.pdf#page=2 | Part I; weakly coupled scattering, not a lattice-spacing rate. |
| gubinelli-2021-phi4 | Gubinelli and Hofmanová | 2021 | A PDE construction of the Euclidean $\Phi^4_3$ quantum field theory | Communications in Mathematical Physics | Paper | Research | 10.1007/s00220-021-04022-0 | arXiv:1810.01700 | https://arxiv.org/abs/1810.01700 | Theorem 1.1; constructive Euclidean subsequential limits. |
| jordan-2014-qft-scattering | Jordan, Lee and Preskill | 2014 | Quantum Computation of Scattering in Scalar Quantum Field Theories | Quantum Information and Computation | Paper | Research | - | arXiv:1112.4833 | https://arxiv.org/abs/1112.4833v2 | Expanded version; Sections 4–5 and revised estimates. |
| go-2025-dme | Go, Kwon, Park, Patel and Wilde | 2025 | Sample-based Hamiltonian and Lindbladian simulation: non-asymptotic analysis of sample complexity | Quantum Science and Technology | Paper | Research | 10.1088/2058-9565/ae075b | arXiv:2412.02134 | https://arxiv.org/abs/2412.02134v3 | v3, Theorem 2 and Corollary 3 |
| kramer-2026-folded-dqi | Kramer, Gil-Fuster, Jones, Eisert and Schreiber | 2026 | A provable quantum advantage for approximate optimization via decoded quantum interferometry | arXiv | Preprint | Research | - | arXiv:2610.02145 | https://arxiv.org/abs/2610.02145 | v2, 2 October 2026; oracle model. |
| sun-2026-worst-opi | Sun and Wootters | 2026 | On Worst-Case Optimal Polynomial Intersection | arXiv | Preprint | Research | - | arXiv:2604.09533 | https://arxiv.org/abs/2604.09533 | v2, 27 November 2026; existential results. |
| horinaga-2026-opi | Horinaga and Yamakawa | 2026 | Worst-Case Quantum Algorithm for Optimal Polynomial Intersection Beyond Decoded Quantum Interferometry | arXiv | Paper | Research | - | arXiv:2607.14650 | https://arxiv.org/abs/2607.14650 | Preprint v2 October 2026 |
| liu-2021-kernel | Liu, Arunachalam and Temme | 2021 | A rigorous and robust quantum speed-up in supervised machine learning | Nature Physics | Paper | Research | 10.1038/s41567-021-01287-z | arXiv:2010.02174 | https://arxiv.org/abs/2010.02174 | Conditional discrete-logarithm hardness. |
| jordan-2025-dqi | Jordan, Shutty, Wootters, Zalcman, Schmidhuber, King, Isakov, Khattar and Babbush | 2025 | Optimization by decoded quantum interferometry | Nature | Paper | Research | 10.1038/s41586-025-09527-5 | arXiv:2408.08292 | https://arxiv.org/abs/2408.08292 | - |
| jozsa-2000-clock | Jozsa et al. | 2000 | Quantum Clock Synchronization Based on Shared Prior Entanglement | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.85.2010 | arXiv:quant-ph/0004105 | - | - |
| kaplan-2016-symmetric | Kaplan et al. | 2016 | Breaking Symmetric Cryptosystems Using Quantum Period Finding | Lecture Notes in Computer Science | Paper | Research | 10.1007/978-3-662-53008-5_8 | arXiv:1602.05973 | https://arxiv.org/abs/1602.05973 | arXiv v3: Theorem 1 p. 7; §3.2 pp. 11–12 credits the Even–Mansour attack to Kuwakado and Morii, ISITA 2012, pp. 312–316 (IEEE Xplore 6400943): paid, body not read here. See docs/audits/batch-12.md (#2) |
| kelly-2018-optimus | Kelly et al. | 2018 | Physical qubit calibration on a directed acyclic graph | arXiv | Paper | Research | - | arXiv:1803.03226 | - | - |
| kempe-2003-walks | Kempe | 2003 | Quantum random walks: An introductory overview | Contemporary Physics | Review | University | 10.1080/00107151031000110776 | arXiv:quant-ph/0303081 | https://arxiv.org/abs/quant-ph/0303081 | - |
| kempe-2006-local | Kempe, Kitaev and Regev | 2006 | The Complexity of the Local Hamiltonian Problem | SIAM Journal on Computing | Paper | Research | 10.1137/S0097539704445226 | arXiv:quant-ph/0406180 | https://arxiv.org/abs/quant-ph/0406180 | - |
| khabiboulline-2019-telescopes | Khabiboulline et al. | 2019 | Optical Interferometry with Quantum Networks | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.123.070504 | arXiv:1809.01659 | - | - |
| khatri-2020-principles | Khatri, Lami and Wilde | 2020 | Principles of Quantum Communication Theory: A Modern Approach | arXiv | Textbook (free) | University | - | arXiv:2011.04672 | - | - |
| killoran-2019-strawberry | Killoran et al. | 2019 | Strawberry Fields: A Software Platform for Photonic Quantum Computing | Quantum | Paper | University | 10.22331/q-2019-03-11-129 | arXiv:1804.03159 | - | - |
| kim-2023-utility | Kim et al. | 2023 | Evidence for the utility of quantum computing before fault tolerance | Nature | Paper | Research | 10.1038/s41586-023-06096-3 | - | https://www.nature.com/articles/s41586-023-06096-3.pdf | Open full text. |
| kimble-2008-internet | Kimble | 2008 | The quantum internet | Nature | Review | University | 10.1038/nature07127 | arXiv:0806.4195 | - | - |
| kimmel-2015-robust | Kimmel, Low and Yoder | 2015 | Robust calibration of a universal single-qubit gate set via robust phase estimation | Physical Review A | Paper | Research | 10.1103/PhysRevA.92.062315 | arXiv:1502.02677 | https://arxiv.org/abs/1502.02677 | - |
| kimmel-2017-simulation | Kimmel et al. | 2017 | Hamiltonian Simulation with Optimal Sample Complexity | npj Quantum Information | Paper | Research | 10.1038/s41534-017-0013-7 | arXiv:1608.00281 | https://arxiv.org/abs/1608.00281 | - |
| king-2025-beyond | King et al. | 2025 | Beyond-classical computation in quantum simulation | Science | Paper | Research | 10.1126/science.ado6285 | arXiv:2403.00910 | - | - |
| kirk-2023-contemporary | Kirk | 2023 | Contemporary Mathematics | OpenStax | Textbook (free) | University | - | - | https://openstax.org/details/books/contemporary-mathematics | - |
| kitaev-2003-anyons | Kitaev | 2003 | Fault-tolerant quantum computation by anyons | Annals of Physics | Paper | Research | 10.1016/S0003-4916(02)00018-0 | arXiv:quant-ph/9707021 | - | - |
| kivlichan-2020-trotter | Kivlichan et al. | 2020 | Improved Fault-Tolerant Quantum Simulation of Condensed-Phase Correlated Electrons via Trotterization | Quantum | Paper | Research | 10.22331/q-2020-07-16-296 | arXiv:1902.10673 | https://quantum-journal.org/papers/q-2020-07-16-296/ | - |
| kjaergaard-2020-superconducting | Kjaergaard et al. | 2020 | Superconducting Qubits: Current State of Play | Annual Review of Condensed Matter Physics | Review | University | 10.1146/annurev-conmatphys-031119-050605 | arXiv:1905.13641 | - | - |
| kliesch-2021-certification | Kliesch and Roth | 2021 | Theory of Quantum System Certification | PRX Quantum | Review | Graduate | 10.1103/PRXQuantum.2.010201 | arXiv:2010.05925 | - | - |
| knill-1997-qec | Knill and Laflamme | 1997 | Theory of quantum error-correcting codes | Physical Review A | Paper | Research | 10.1103/PhysRevA.55.900 | arXiv:quant-ph/9604034 | https://arxiv.org/abs/quant-ph/9604034 | arXiv title: "A Theory of Quantum Error-Correcting Codes" |
| knill-1998-dqc1 | Knill and Laflamme | 1998 | Power of One Bit of Quantum Information | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.81.5672 | arXiv:quant-ph/9802037 | https://arxiv.org/abs/quant-ph/9802037 | - |
| knill-2001-linear | Knill, Laflamme and Milburn | 2001 | A scheme for efficient quantum computation with linear optics | Nature | Paper | Research | 10.1038/35051009 | arXiv:quant-ph/0006088 | - | arXiv title: "Efficient Linear Optics Quantum Computation" |
| koch-2007-transmon | Koch et al. | 2007 | Charge-insensitive qubit design derived from the Cooper pair box | Physical Review A | Paper | Graduate | 10.1103/PhysRevA.76.042319 | arXiv:cond-mat/0703002 | - | - |
| kok-2007-loqc | Kok et al. | 2007 | Linear optical quantum computing with photonic qubits | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.79.135 | arXiv:quant-ph/0512071 | - | arXiv title: "Review article: Linear optical quantum computing" |
| komar-2014-clocks | Kómár et al. | 2014 | A quantum network of clocks | Nature Physics | Paper | Research | 10.1038/nphys3000 | arXiv:1310.6045 | - | - |
| konig-2009-operational | Konig, Renner and Schaffner | 2009 | The Operational Meaning of Min- and Max-Entropy | IEEE Transactions on Information Theory | Paper | Research | 10.1109/TIT.2009.2025545 | arXiv:0807.1338 | - | - |
| kop-2023-responsible | Kop et al. | 2023 | Towards responsible quantum technology, safeguarding, engaging and advancing Quantum R&D | arXiv | Paper | University | - | arXiv:2303.16671 | - | - |
| kozlowski-2023-rfc9340 | Kozlowski et al. | 2023 | Architectural Principles for a Quantum Internet | RFC Editor | Standard | University | 10.17487/RFC9340 | - | https://www.rfc-editor.org/rfc/rfc9340.html | - |
| krantz-2019-guide | Krantz et al. | 2019 | A quantum engineer's guide to superconducting qubits | Applied Physics Reviews | Review | Graduate | 10.1063/1.5089550 | arXiv:1904.06560 | - | - |
| krinner-2019-cryogenic | Krinner et al. | 2019 | Engineering cryogenic setups for 100-qubit scale superconducting circuit systems | EPJ Quantum Technology | Paper | University | 10.1140/epjqt/s40507-019-0072-0 | arXiv:1806.07862 | - | - |
| kubica-2023-erasure | Kubica et al. | 2023 | Erasure Qubits: Overcoming the T1 Limit in Superconducting Circuits | Physical Review X | Paper | Research | 10.1103/PhysRevX.13.041022 | arXiv:2208.05461 | - | - |
| kuperberg-2005-dihedral | Kuperberg | 2005 | A Subexponential-Time Quantum Algorithm for the Dihedral Hidden Subgroup Problem | SIAM Journal on Computing | Paper | Research | 10.1137/S0097539703436345 | arXiv:quant-ph/0302112 | https://arxiv.org/abs/quant-ph/0302112 | - |
| kuperberg-2023-solovay | Kuperberg | 2023 | Breaking the cubic barrier in the Solovay-Kitaev algorithm | arXiv | Preprint | Research | - | arXiv:2306.13158 | https://arxiv.org/abs/2306.13158v2 | 2023 preprint, 2025 revision |
| kwiatkowski-2026-rfc10024 | Kwiatkowski et al. | 2026 | Post-Quantum Traditional (PQ/T) Hybrid Key Agreement Mechanisms for TLS 1.3 | RFC Editor | Standard | Graduate | 10.17487/RFC10024 | - | https://www.rfc-editor.org/rfc/rfc10024.html | - |
| lanes-2025-framework | Lanes et al. | 2025 | A Framework for Quantum Advantage | arXiv | Paper | Research | - | arXiv:2506.20658 | https://arxiv.org/abs/2506.20658 | - |
| larocca-2025-barren | Larocca et al. | 2025 | Barren plateaus in variational quantum computing | Nature Reviews Physics | Review | Graduate | 10.1038/s42254-025-00813-9 | arXiv:2405.00781 | https://arxiv.org/abs/2405.00781 | - |
| larose-2022-mitiq | LaRose et al. | 2022 | Mitiq: A software package for error mitigation on noisy quantum computers | Quantum | Paper | Graduate | 10.22331/q-2022-08-11-774 | arXiv:2009.04417 | - | - |
| larose-2024-history | LaRose | 2024 | A brief history of quantum vs classical computational advantage | arXiv | Review | University | - | arXiv:2412.14703 | - | - |
| lauk-2020-transduction | Lauk et al. | 2020 | Perspectives on quantum transduction | Quantum Science and Technology | Review | Graduate | 10.1088/2058-9565/ab788a | arXiv:1910.04821 | - | - |
| lee-2012-triangle | Lee, Magniez and Santha | 2012 | Improved Quantum Query Algorithms for Triangle Finding and Associativity Testing | arXiv | Paper | Research | - | arXiv:1210.1014 | https://arxiv.org/abs/1210.1014 | - |
| lee-2023-evidence | Lee et al. | 2023 | Evaluating the evidence for exponential quantum advantage in ground-state quantum chemistry | Nature Communications | Paper | Research | 10.1038/s41467-023-37587-6 | arXiv:2208.02199 | - | arXiv title: "Is there evidence for exponential quantum advantage in quantum chemistry?" |
| legall-2014-triangle | Le Gall | 2014 | Improved Quantum Algorithm for Triangle Finding via Combinatorial Arguments | FOCS | Paper | Research | 10.1109/FOCS.2014.31 | arXiv:1407.0085 | https://arxiv.org/abs/1407.0085 | - |
| lehman-2015-mcs | Lehman, Leighton and Meyer | 2015 | Mathematics for Computer Science | MIT OpenCourseWare 6.042J | Textbook (free) | University | - | - | https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/ | - |
| lemos-2014-undetected | Lemos et al. | 2014 | Quantum imaging with undetected photons | Nature | Paper | Research | 10.1038/nature13586 | arXiv:1401.4318 | - | - |
| li-2019-sabre | Li, Ding and Xie | 2019 | Tackling the Qubit Mapping Problem for NISQ-Era Quantum Devices | Proceedings of the Twenty-Fourth International Conference on Architectural Support for Programming Languages and Operating Systems | Paper | Research | 10.1145/3297858.3304023 | arXiv:1809.02573 | - | - |
| lidar-2019-open | Lidar | 2019 | Lecture Notes on the Theory of Open Quantum Systems | arXiv | Lecture notes | University | - | arXiv:1902.00967 | - | - |
| lim-2026-loss | Lim | 2026 | Boson sampling is fragile to loss | arXiv | Paper | Research | - | arXiv:2611.01434 | https://arxiv.org/abs/2611.01434 | Preprint, not peer-reviewed |
| lin-2020-groundstate | Lin and Tong | 2020 | Near-optimal ground state preparation | Quantum | Paper | Research | 10.22331/q-2020-12-14-372 | arXiv:2002.12508 | https://quantum-journal.org/papers/q-2020-12-14-372/ | - |
| lin-2022-notes | Lin | 2022 | Lecture Notes on Quantum Algorithms for Scientific Computation | arXiv | Lecture notes | Graduate | - | arXiv:2201.08309 | https://arxiv.org/abs/2201.08309 | - |
| ling-2016-up3 | Ling, Sanny and Moebs | 2016 | University Physics Volume 3 | OpenStax | Textbook (free) | University | - | - | https://openstax.org/details/books/university-physics-volume-3 | - |
| linke-2017-architectures | Linke et al. | 2017 | Experimental comparison of two quantum computing architectures | Proceedings of the National Academy of Sciences | Paper | University | 10.1073/pnas.1618020114 | arXiv:1702.01852 | - | - |
| litinski-2019-game | Litinski | 2019 | A Game of Surface Codes: Large-Scale Quantum Computing with Lattice Surgery | Quantum | Paper | Graduate | 10.22331/q-2019-03-05-128 | arXiv:1808.02892 | - | - |
| liu-2018-born | Liu and Wang | 2018 | Differentiable learning of quantum circuit Born machines | Physical Review A | Paper | Research | 10.1103/PhysRevA.98.062324 | arXiv:1804.04168 | https://arxiv.org/abs/1804.04168 | - |
| liu-2021-nonlinear | Liu et al. | 2021 | Efficient quantum algorithm for dissipative nonlinear differential equations | Proceedings of the National Academy of Sciences | Paper | Research | 10.1073/pnas.2026805118 | arXiv:2011.03185 | https://arxiv.org/abs/2011.03185 | - |
| liu-2023-twinfield | Liu et al. | 2023 | Experimental Twin-Field Quantum Key Distribution over 1000 km Fiber Distance | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.130.210801 | arXiv:2303.15795 | - | - |
| liu-2025-certified | Liu et al. | 2025 | Certified randomness using a trapped-ion quantum processor | Nature | Paper | Research | 10.1038/s41586-025-08737-1 | arXiv:2503.20498 | - | - |
| liu-2026-jiuzhang | Liu et al. | 2026 | Gaussian boson sampling with 1,024 squeezed states in 8,176 modes | Nature | Paper | Research | 10.1038/s41586-026-10523-6 | arXiv:2508.09092 | https://arxiv.org/abs/2508.09092 | arXiv title: "Robust quantum computational advantage with programmable 3050-photon Gaussian boson sampling" |
| liu-2026-otoc-classical | Liu et al. | 2026 | An efficient classical algorithm for OTOCs in chaotic quantum dynamics | arXiv | Paper | Research | - | arXiv:2611.12773 | https://arxiv.org/abs/2611.12773 | Preprint, 9 November 2026, not peer-reviewed |
| lloyd-1996-simulation | Lloyd | 1996 | Universal Quantum Simulators | Science | Paper | Research | 10.1126/science.273.5278.1073 | - | https://fab.cba.mit.edu/classes/862.22/notes/computation/Lloyd-1996.pdf#page=1 | - |
| lloyd-1999-cv | Lloyd and Braunstein | 1999 | Quantum Computation over Continuous Variables | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.82.1784 | arXiv:quant-ph/9810082 | - | - |
| lloyd-2008-illumination | Lloyd | 2008 | Enhanced Sensitivity of Photodetection via Quantum Illumination | Science | Paper | Research | 10.1126/science.1160627 | arXiv:0803.2022 | - | - |
| lloyd-2014-qpca | Lloyd, Mohseni and Rebentrost | 2014 | Quantum principal component analysis | Nature Physics | Paper | Research | 10.1038/nphys3029 | arXiv:1307.0401 | https://arxiv.org/abs/1307.0401 | - |
| lo-1997-insecurity | Lo | 1997 | Insecurity of quantum secure computations | Physical Review A | Paper | Research | 10.1103/PhysRevA.56.1154 | arXiv:quant-ph/9611031 | - | - |
| lo-2000-rsp | Lo | 2000 | Classical-communication cost in distributed quantum-information processing: A generalization of quantum-communication complexity | Physical Review A | Paper | Research | 10.1103/PhysRevA.62.012313 | arXiv:quant-ph/9912009 | - | - |
| lo-2005-decoy | Lo, Ma and Chen | 2005 | Decoy State Quantum Key Distribution | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.94.230504 | arXiv:quant-ph/0411004 | - | - |
| lo-2012-mdi | Lo, Curty and Qi | 2012 | Measurement-Device-Independent Quantum Key Distribution | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.108.130503 | arXiv:1109.1473 | - | - |
| low-2017-qsp | Low and Chuang | 2017 | Optimal Hamiltonian Simulation by Quantum Signal Processing | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.118.010501 | arXiv:1606.02685 | https://arxiv.org/abs/1606.02685 | - |
| low-2019-qubitization | Low and Chuang | 2019 | Hamiltonian Simulation by Qubitization | Quantum | Paper | Research | 10.22331/q-2019-07-12-163 | arXiv:1610.06546 | https://quantum-journal.org/papers/q-2019-07-12-163/ | - |
| lu-2022-micius | Lu et al. | 2022 | Micius quantum experiments in space | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.94.035001 | arXiv:2208.10236 | - | - |
| lubinski-2023-benchmarks | Lubinski et al. | 2023 | Application-Oriented Performance Benchmarks for Quantum Computing | IEEE Transactions on Quantum Engineering | Paper | Research | 10.1109/TQE.2023.3253761 | arXiv:2110.03137 | - | - |
| lucamarini-2018-twinfield | Lucamarini et al. | 2018 | Overcoming the rate–distance limit of quantum key distribution without quantum repeaters | Nature | Paper | Research | 10.1038/s41586-018-0066-6 | arXiv:1811.06826 | - | - |
| lucas-2014-ising | Lucas | 2014 | Ising formulations of many NP problems | Frontiers in Physics | Paper | Graduate | 10.3389/fphy.2014.00005 | arXiv:1302.5843 | - | - |
| ludlow-2015-clocks | Ludlow et al. | 2015 | Optical atomic clocks | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.87.637 | arXiv:1407.3493 | - | - |
| lutkenhaus-1999-bell | Lütkenhaus, Calsamiglia and Suominen | 1999 | Bell measurements for teleportation | Physical Review A | Paper | Research | 10.1103/PhysRevA.59.3295 | arXiv:quant-ph/9809063 | - | - |
| lvovsky-2009-memory | Lvovsky, Sanders and Tittel | 2009 | Optical quantum memory | Nature Photonics | Review | Graduate | 10.1038/nphoton.2009.231 | arXiv:1002.4659 | - | - |
| lynn-continued-fractions | Lynn | - | Continued Fractions | Stanford Applied Cryptography notes | Lecture notes | University | - | - | https://crypto.stanford.edu/pbc/notes/contfrac/converge.html | Undated. |
| ma-2016-qrng | Ma et al. | 2016 | Quantum random number generation | npj Quantum Information | Review | University | 10.1038/npjqi.2016.21 | arXiv:1510.08957 | - | - |
| mackay-2003-itila | MacKay | 2003 | Information Theory, Inference, and Learning Algorithms | Cambridge University Press | Textbook (free) | University | - | - | http://www.inference.org.uk/mackay/itila/ | - |
| madsen-2022-borealis | Madsen et al. | 2022 | Quantum computational advantage with a programmable photonic processor | Nature | Paper | Research | 10.1038/s41586-022-04725-x | - | https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=933674#page=1 | - |
| magesan-2011-rb | Magesan, Gambetta and Emerson | 2011 | Scalable and Robust Randomized Benchmarking of Quantum Processes | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.106.180504 | arXiv:1009.3639 | - | arXiv title: "Robust randomized benchmarking of quantum processes" |
| magniez-2007-triangle | Magniez, Santha and Szegedy | 2007 | Quantum Algorithms for the Triangle Problem | SIAM Journal on Computing | Paper | Research | 10.1137/050643684 | arXiv:quant-ph/0310134 | https://arxiv.org/abs/quant-ph/0310134 | - |
| magniez-2011-search | Magniez et al. | 2011 | Search via Quantum Walk | SIAM Journal on Computing | Paper | Research | 10.1137/090745854 | arXiv:quant-ph/0608026 | https://arxiv.org/abs/quant-ph/0608026 | - |
| mahadev-2022-verification | Mahadev | 2022 | Classical Verification of Quantum Computations | SIAM Journal on Computing | Paper | Research | 10.1137/20M1371828 | arXiv:1804.01082 | https://arxiv.org/abs/1804.01082 | - |
| main-2025-distributed | Main et al. | 2025 | Distributed quantum computing across an optical network link | Nature | Paper | Research | 10.1038/s41586-024-08404-x | arXiv:2407.00835 | - | - |
| manetsch-2024-tweezer | Manetsch et al. | 2025 | A tweezer array with 6,100 highly coherent atomic qubits | Nature | Paper | Research | 10.1038/s41586-025-09641-4 | arXiv:2403.12021 | - | arXiv title: "A tweezer array with 6100 highly coherent atomic qubits" |
| manucharyan-2009-fluxonium | Manucharyan et al. | 2009 | Fluxonium: Single Cooper-Pair Circuit Free of Charge Offsets | Science | Paper | Research | 10.1126/science.1175552 | arXiv:0906.0831 | - | - |
| manzano-2020-lindblad | Manzano | 2020 | A short introduction to the Lindblad master equation | AIP Advances | Review | Graduate | 10.1063/1.5115323 | arXiv:1906.04478 | - | - |
| markov-2008-tensor | Markov and Shi | 2008 | Simulating Quantum Computation by Contracting Tensor Networks | SIAM Journal on Computing | Paper | Research | 10.1137/050644756 | arXiv:quant-ph/0511069 | - | - |
| massimo-2025-rfc9881 | Massimo et al. | 2025 | Internet X.509 Public Key Infrastructure -- Algorithm Identifiers for the Module-Lattice-Based Digital Signature Algorithm (ML-DSA) | RFC Editor | Standard | Graduate | 10.17487/RFC9881 | - | https://www.rfc-editor.org/rfc/rfc9881.html | - |
| mayers-1997-commitment | Mayers | 1997 | Unconditionally Secure Quantum Bit Commitment is Impossible | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.78.3414 | arXiv:quant-ph/9605044 | - | - |
| mayers-2003-selftesting | Mayers and Yao | 2003 | Self testing quantum apparatus | arXiv | Paper | Research | - | arXiv:quant-ph/0307205 | - | - |
| mcardle-2020-chemistry | McArdle et al. | 2020 | Quantum computational chemistry | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.92.015003 | arXiv:1808.10402 | https://arxiv.org/abs/1808.10402 | - |
| mccaskey-2021-mlir | McCaskey and Nguyen | 2021 | A MLIR Dialect for Quantum Assembly Languages | arXiv | Paper | Research | - | arXiv:2101.11365 | - | - |
| mcclean-2017-hierarchy | McClean et al. | 2017 | Hybrid quantum-classical hierarchy for mitigation of decoherence and determination of excited states | Physical Review A | Paper | Research | 10.1103/PhysRevA.95.042308 | arXiv:1603.05681 | https://arxiv.org/abs/1603.05681 | - |
| mcewen-2021-cosmic | McEwen et al. | 2021 | Resolving catastrophic error bursts from cosmic rays in large arrays of superconducting qubits | Nature Physics | Paper | Research | 10.1038/s41567-021-01432-8 | arXiv:2104.05219 | - | - |
| mcgrew-2019-rfc8554 | McGrew, Curcio and Fluhrer | 2019 | Leighton-Micali Hash-Based Signatures | RFC Editor | Standard | Graduate | 10.17487/RFC8554 | - | https://www.rfc-editor.org/rfc/rfc8554.html | - |
| mckay-2023-layer | McKay et al. | 2023 | Benchmarking Quantum Processor Performance at Scale | arXiv | Paper | Research | - | arXiv:2311.05933 | - | - |
| mi-2021-scrambling | Mi et al. | 2021 | Information scrambling in quantum circuits | Science | Paper | Research | 10.1126/science.abg5029 | arXiv:2101.08870 | https://arxiv.org/abs/2101.08870 | arXiv title: "Information Scrambling in Computationally Complex Quantum Circuits" |
| miao-2023-leakage | Miao et al. | 2023 | Overcoming leakage in quantum error correction | Nature Physics | Paper | Research | 10.1038/s41567-023-02226-w | arXiv:2211.04728 | - | - |
| mirrahimi-2014-cat | Mirrahimi et al. | 2014 | Dynamically protected cat-qubits: a new paradigm for universal quantum computation | New Journal of Physics | Paper | Research | 10.1088/1367-2630/16/4/045014 | arXiv:1312.2017 | - | - |
| mitarai-2018-learning | Mitarai et al. | 2018 | Quantum circuit learning | Physical Review A | Paper | Research | 10.1103/PhysRevA.98.032309 | arXiv:1803.00745 | https://arxiv.org/abs/1803.00745 | - |
| mitarai-2021-cutting | Mitarai and Fujii | 2021 | Constructing a virtual two-qubit gate by sampling single-qubit operations | New Journal of Physics | Paper | Research | 10.1088/1367-2630/abd7bc | arXiv:1909.07534 | - | - |
| modi-2012-discord | Modi et al. | 2012 | The classical-quantum boundary for correlations: Discord and related measures | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.84.1655 | arXiv:1112.6238 | - | - |
| monroe-2014-modular | Monroe et al. | 2014 | Large-scale modular quantum-computer architecture with atomic memory and photonic interconnects | Physical Review A | Paper | Research | 10.1103/PhysRevA.89.022317 | arXiv:1208.0391 | - | - |
| montanaro-2015-montecarlo | Montanaro | 2015 | Quantum speedup of Monte Carlo methods | Proceedings of the Royal Society A: Mathematical, Physical and Engineering Sciences | Paper | Research | 10.1098/rspa.2015.0301 | arXiv:1504.06987 | https://arxiv.org/abs/1504.06987 | - |
| montanaro-2020-branch-bound | Montanaro | 2020 | Quantum speedup of branch-and-bound algorithms | Physical Review Research | Paper | Research | 10.1103/PhysRevResearch.2.013056 | arXiv:1906.10375 | https://arxiv.org/abs/1906.10375 | - |
| moody-2026-ir8547 | Moody et al. | 2026 | Transition to Post-Quantum Cryptography Standards | National Institute of Standards and Technology | Standard | University | 10.6028/NIST.IR.8547 | - | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf | - |
| moore-2005-multiregister | Moore and Russell | 2005 | Tight Results on Multiregister Fourier Sampling: Quantum Measurements for Graph Isomorphism Require Entanglement | arXiv | Paper | Research | - | arXiv:quant-ph/0511149 | https://arxiv.org/abs/quant-ph/0511149 | - |
| moore-2005-strong-fourier | Moore, Russell and Schulman | 2005 | The Symmetric Group Defies Strong Fourier Sampling: Part I | arXiv | Paper | Research | - | arXiv:quant-ph/0501056 | https://arxiv.org/abs/quant-ph/0501056 | - |
| morvan-2024-rcs | Morvan et al. | 2024 | Phase transitions in random circuit sampling | Nature | Paper | Research | 10.1038/s41586-024-07998-6 | arXiv:2304.11119 | - | - |
| motta-2020-qite | Motta et al. | 2019 | Determining eigenstates and thermal states on a quantum computer using quantum imaginary time evolution | Nature Physics | Paper | Research | 10.1038/s41567-019-0704-4 | arXiv:1901.07653 | https://arxiv.org/abs/1901.07653 | - |
| mottonen-2005-uniformly | Mottonen et al. | 2004 | Transformation of quantum states using uniformly controlled rotations | arXiv | Paper | Research | - | arXiv:quant-ph/0407010 | https://arxiv.org/abs/quant-ph/0407010 | - |
| murta-2020-conference | Murta et al. | 2020 | Quantum Conference Key Agreement: A Review | Advanced Quantum Technologies | Review | Graduate | 10.1002/qute.202000025 | arXiv:2003.10186 | - | - |
| myrvold-2022-issues | Myrvold | 2022 | Philosophical Issues in Quantum Theory | Stanford Encyclopedia of Philosophy | Encyclopedia | University | - | - | https://plato.stanford.edu/entries/qt-issues/ | - |
| myrvold-2024-bell | Myrvold, Genovese and Shimony | 2024 | Bell's Theorem | Stanford Encyclopedia of Philosophy | Encyclopedia | University | - | - | https://plato.stanford.edu/entries/bell-theorem/ | - |
| nadlinger-2022-diqkd | Nadlinger et al. | 2022 | Experimental quantum key distribution certified by Bell's theorem | Nature | Paper | Research | 10.1038/s41586-022-04941-5 | arXiv:2109.14600 | - | - |
| nam-2018-optimization | Nam et al. | 2018 | Automated optimization of large quantum circuits with continuous parameters | npj Quantum Information | Paper | Research | 10.1038/s41534-018-0072-4 | arXiv:1710.07345 | - | - |
| nation-2021-readout | Nation et al. | 2021 | Scalable Mitigation of Measurement Errors on Quantum Computers | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.2.040326 | arXiv:2108.12518 | - | - |
| nayak-1999-rac | Nayak | 1999 | Optimal lower bounds for quantum automata and random access codes | 40th Annual Symposium on Foundations of Computer Science (Cat. No.99CB37039) | Paper | Research | 10.1109/SFFCS.1999.814608 | arXiv:quant-ph/9904093 | - | - |
| nayak-2008-anyons | Nayak et al. | 2008 | Non-Abelian anyons and topological quantum computation | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.80.1083 | arXiv:0707.1889 | - | - |
| nielsen-2004-ssa | Nielsen and Petz | 2004 | A simple proof of the strong subadditivity inequality | arXiv | Paper | Graduate | - | arXiv:quant-ph/0408130 | - | - |
| nielsen-2021-gst | Nielsen et al. | 2021 | Gate Set Tomography | Quantum | Review | Graduate | 10.22331/q-2021-10-05-557 | arXiv:2009.07301 | https://quantum-journal.org/papers/q-2021-10-05-557/ | - |
| nist-2024-fips203 | National Institute of Standards and Technology (US) | 2024 | Module-lattice-based key-encapsulation mechanism standard | National Institute of Standards and Technology (U.S.) | Standard | Graduate | 10.6028/NIST.FIPS.203 | - | https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf | - |
| nist-2024-fips204 | National Institute of Standards and Technology (US) | 2024 | Module-lattice-based digital signature standard | National Institute of Standards and Technology (U.S.) | Standard | Graduate | 10.6028/NIST.FIPS.204 | - | https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf | - |
| nist-2024-fips205 | National Institute of Standards and Technology (US) | 2024 | Stateless hash-based digital signature standard | National Institute of Standards and Technology (U.S.) | Standard | Graduate | 10.6028/NIST.FIPS.205 | - | https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.205.pdf | - |
| obrien-2007-optical | O'Brien | 2007 | Optical Quantum Computing | Science | Review | University | 10.1126/science.1142892 | arXiv:0803.1554 | - | - |
| ocw-2008-entropy | Penfield and Lloyd | 2008 | Information and Entropy (6.050J), course notes | MIT OpenCourseWare | Course | Intro | - | - | https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/ | - |
| oh-2024-gbs | Oh et al. | 2024 | Classical algorithm for simulating experimental Gaussian boson sampling | Nature Physics | Paper | Research | 10.1038/s41567-024-02535-8 | arXiv:2306.03709 | https://arxiv.org/abs/2306.03709 | - |
| ollivier-2001-discord | Ollivier and Zurek | 2001 | Quantum Discord: A Measure of the Quantumness of Correlations | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.88.017901 | arXiv:quant-ph/0105072 | - | arXiv title: "Introducing Quantum Discord" |
| openqasm-3-spec | OpenQASM contributors | 2022 | OpenQASM 3.0 Specification: Gates | OpenQASM | Standard | University | - | - | https://openqasm.com/versions/3.0/language/gates.html | - |
| pan-2022-sycamore | Pan, Chen and Zhang | 2022 | Solving the Sampling Problem of the Sycamore Quantum Circuits | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.129.090502 | arXiv:2111.03011 | https://arxiv.org/abs/2111.03011 | - |
| pant-2019-routing | Pant et al. | 2019 | Routing entanglement in the quantum internet | npj Quantum Information | Paper | Research | 10.1038/s41534-019-0139-x | arXiv:1708.07142 | - | - |
| pati-2000-deleting | Kumar Pati and Braunstein | 2000 | Impossibility of deleting an unknown quantum state | Nature | Paper | Research | 10.1038/35004532 | arXiv:quant-ph/9911090 | - | - |
| pednault-2019-sycamore | Pednault et al. | 2019 | Leveraging Secondary Storage to Simulate Deep 54-qubit Sycamore Circuits | arXiv | Paper | Research | - | arXiv:1910.09534 | - | - |
| peng-2020-cutting | Peng et al. | 2020 | Simulating Large Quantum Circuits on a Small Quantum Computer | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.125.150504 | arXiv:1904.00102 | - | - |
| pennylane-docs | Xanadu | - | PennyLane documentation | Official docs | Docs | Intro | - | - | https://docs.pennylane.ai | - |
| peres-1996-separability | Peres | 1996 | Separability Criterion for Density Matrices | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.77.1413 | arXiv:quant-ph/9604005 | - | - |
| pezze-2018-metrology | Pezzè et al. | 2018 | Quantum metrology with nonclassical states of atomic ensembles | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.90.035005 | arXiv:1609.01609 | - | - |
| pino-2021-qccd | Pino et al. | 2021 | Demonstration of the trapped-ion quantum CCD computer architecture | Nature | Paper | Research | 10.1038/s41586-021-03318-4 | arXiv:2003.01293 | - | - |
| pirandola-2017-limits | Pirandola et al. | 2017 | Fundamental limits of repeaterless quantum communications | Nature Communications | Paper | Research | 10.1038/ncomms15043 | arXiv:1510.08863 | - | - |
| pirandola-2018-teleportation-simulation | Pirandola, Laurenza and Braunstein | 2018 | Teleportation simulation of bosonic Gaussian channels: strong and uniform convergence | The European Physical Journal D | Paper | Research | 10.1140/epjd/e2018-90253-1 | arXiv:1712.01615v5 | https://arxiv.org/abs/1712.01615v5 | Sections III–IV and VI.B: strong/bounded-uniform simulation and adaptive peeling; proof follow-up #486, no learner pick. |
| pirandola-2020-advances | Pirandola et al. | 2020 | Advances in quantum cryptography | Advances in Optics and Photonics | Review | Graduate | 10.1364/AOP.361502 | arXiv:1906.01645 | - | - |
| pironio-2010-random | Pironio et al. | 2010 | Random numbers certified by Bell’s theorem | Nature | Paper | Research | 10.1038/nature09008 | arXiv:0911.3427 | - | - |
| plenio-2005-measures | Plenio and Virmani | 2005 | An introduction to entanglement measures | arXiv | Review | Graduate | - | arXiv:quant-ph/0504163 | - | - |
| pompili-2022-stack | Pompili et al. | 2022 | Experimental demonstration of entanglement delivery using a quantum network stack | npj Quantum Information | Paper | Research | 10.1038/s41534-022-00631-2 | arXiv:2111.11332 | - | - |
| portmann-2022-security | Portmann and Renner | 2022 | Security in quantum cryptography | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.94.025008 | arXiv:2102.00021 | - | - |
| preskill-2012-crossroads | Preskill | 2012 | Quantum computing and the entanglement frontier | arXiv | Paper | University | - | arXiv:1203.5813 | - | - |
| preskill-2016-shannon | Preskill | 2016 | Quantum Shannon Theory | arXiv | Lecture notes | Graduate | - | arXiv:1604.07450 | - | - |
| preskill-2018-qft | Preskill | 2018 | Simulating quantum field theory with a quantum computer | arXiv (LATTICE2018) | Paper | Research | - | arXiv:1811.10085 | https://arxiv.org/abs/1811.10085 | Section 4.4 discusses limits of rigorous continuum error estimates. |
| preskill-2021-forty | Preskill | 2021 | Quantum computing 40 years later | arXiv | Review | Intro | - | arXiv:2106.10522 | - | - |
| preskill-nisq | Preskill | 2018 | Quantum Computing in the NISQ era and beyond | Quantum | Paper | University | 10.22331/q-2018-08-06-79 | arXiv:1801.00862 | - | - |
| primaatmaja-2023-diqkd | Primaatmaja et al. | 2023 | Security of device-independent quantum key distribution protocols: a review | Quantum | Review | Graduate | 10.22331/q-2023-03-02-932 | arXiv:2206.04960 | https://quantum-journal.org/papers/q-2023-03-02-932/ | - |
| proctor-2018-networked | Proctor, Knott and Dunningham | 2018 | Multiparameter Estimation in Networked Quantum Sensors | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.120.080501 | arXiv:1702.04271 | - | arXiv title: "Networked quantum sensing" |
| proctor-2024-benchmarking | Proctor et al. | 2024 | Benchmarking quantum computers | arXiv | Review | Research | - | arXiv:2407.08828 | - | - |
| qdk-docs | Microsoft | - | Azure Quantum and Quantum Development Kit documentation | Official docs | Docs | Intro | - | - | https://learn.microsoft.com/azure/quantum/ | - |
| qiskit-docs | IBM Quantum | - | Qiskit documentation | Official docs | Docs | Intro | - | - | https://quantum.cloud.ibm.com/docs | - |
| qsim-docs | Google Quantum AI | - | qsim documentation | Official docs | Docs | University | - | - | https://quantumai.google/qsim | - |
| qualtran-docs | Google Quantum AI | - | Qualtran documentation | Official docs | Docs | University | - | - | https://quantumai.google/qualtran | - |
| quek-2024-limits | Quek et al. | 2024 | Exponentially tighter bounds on limitations of quantum error mitigation | Nature Physics | Paper | Research | 10.1038/s41567-024-02536-7 | arXiv:2210.11505 | - | - |
| quetschlich-2023-mqtbench | Quetschlich, Burgholzer and Wille | 2023 | MQT Bench: Benchmarking Software and Design Automation Tools for Quantum Computing | Quantum | Paper | Research | 10.22331/q-2023-07-20-1062 | arXiv:2204.13719 | - | - |
| ragavan-2024-factoring | Ragavan and Vaikuntanathan | 2024 | Space-Efficient and Noise-Robust Quantum Factoring | Lecture Notes in Computer Science | Paper | Research | 10.1007/978-3-031-68391-6_4 | arXiv:2310.00899 | https://arxiv.org/abs/2310.00899 | - |
| raussendorf-2001-oneway | Raussendorf and Briegel | 2001 | A One-Way Quantum Computer | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.86.5188 | arXiv:quant-ph/0010033 | - | arXiv title: "Quantum computing via measurements only" |
| regev-2025-factoring | Regev | 2025 | An Efficient Quantum Factoring Algorithm | Journal of the ACM | Paper | Research | 10.1145/3708471 | arXiv:2308.06572 | https://arxiv.org/abs/2308.06572 | - |
| reiher-2017-femoco | Reiher et al. | 2017 | Elucidating reaction mechanisms on quantum computers | Proceedings of the National Academy of Sciences | Paper | Research | 10.1073/pnas.1619152114 | arXiv:1605.03590 | https://arxiv.org/abs/1605.03590 | - |
| roetteler-2017-ecc | Roetteler et al. | 2017 | Quantum Resource Estimates for Computing Elliptic Curve Discrete Logarithms | Lecture Notes in Computer Science | Paper | Research | 10.1007/978-3-319-70697-9_9 | arXiv:1706.06752 | - | - |
| ross-2014-synthesis | Ross and Selinger | 2014 | Optimal ancilla-free Clifford+T approximation of z-rotations | arXiv | Paper | Research | - | arXiv:1403.2975 | - | - |
| roszak-2021-spin-echo | Roszak and Cywiński | 2021 | Qubit-environment-entanglement generation and the spin echo | Physical Review A | Paper | Research | 10.1103/PhysRevA.103.032208 | arXiv:2007.02656 | https://arxiv.org/abs/2007.02656 | - |
| saffman-2010-rydberg | Saffman, Walker and Mølmer | 2010 | Quantum information with Rydberg atoms | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.82.2313 | arXiv:0909.4777 | - | - |
| safronova-2018-newphysics | Safronova et al. | 2018 | Search for new physics with atoms and molecules | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.90.025008 | arXiv:1710.01833 | - | - |
| sarovar-2020-crosstalk | Sarovar et al. | 2020 | Detecting crosstalk errors in quantum information processors | Quantum | Paper | Research | 10.22331/q-2020-09-11-321 | arXiv:1908.09855 | - | - |
| scarani-2005-cloning | Scarani et al. | 2005 | Quantum cloning | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.77.1225 | arXiv:quant-ph/0511088 | - | - |
| scarani-2009-qkd | Scarani et al. | 2009 | The security of practical quantum key distribution | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.81.1301 | arXiv:0802.4155 | - | - |
| schlosshauer-2019-decoherence | Schlosshauer | 2019 | Quantum decoherence | Physics Reports | Review | University | 10.1016/j.physrep.2019.10.001 | arXiv:1911.06282 | - | - |
| schmidt-2025-resqt | Schmidt et al. | 2025 | Current and Future Directions for Responsible Quantum Technologies: A ResQT Community Perspective | arXiv | Paper | Research | - | arXiv:2509.19815 | - | - |
| schuld-2019-feature | Schuld and Killoran | 2019 | Quantum Machine Learning in Feature Hilbert Spaces | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.122.040504 | arXiv:1803.07128 | https://arxiv.org/abs/1803.07128 | - |
| schuld-2019-gradients | Schuld et al. | 2019 | Evaluating analytic gradients on quantum hardware | Physical Review A | Paper | Research | 10.1103/PhysRevA.99.032331 | arXiv:1811.11184 | https://arxiv.org/abs/1811.11184 | - |
| sedlacek-2012-microwave | Sedlacek et al. | 2012 | Microwave electrometry with Rydberg atoms in a vapour cell using bright atomic resonances | Nature Physics | Paper | Research | 10.1038/nphys2423 | arXiv:1205.4461 | - | arXiv title: "Quantum Assisted Electrometry using Bright Atomic Resonances" |
| sedrakyan-2026-rcs | Sedrakyan et al. | 2026 | Quantum computational advantage in random-circuit sampling on IBM superconducting quantum computers | arXiv | Paper | Research | - | arXiv:2609.28657 | https://arxiv.org/abs/2609.28657v3 | Preprint, 23 September 2026; v3 submitted 27 November 2026, manuscript dated 1 December 2026. |
| seeley-2012-bk | Seeley, Richard and Love | 2012 | The Bravyi-Kitaev transformation for quantum computation of electronic structure | The Journal of Chemical Physics | Paper | Graduate | 10.1063/1.4768229 | arXiv:1208.5986 | https://arxiv.org/abs/1208.5986 | - |
| sep-church-turing | Copeland | 2023 | The Church-Turing Thesis | Stanford Encyclopedia of Philosophy | Encyclopedia | University | - | - | https://plato.stanford.edu/entries/church-turing/ | - |
| sep-quantum-computing | Hagar and Cuffaro | 2024 | Quantum Computing | Stanford Encyclopedia of Philosophy | Encyclopedia | University | - | - | https://plato.stanford.edu/entries/qt-quantcomp/ | - |
| shannon-1948-communication | Shannon | 1948 | A Mathematical Theory of Communication | Bell System Technical Journal | Paper | Research | 10.1002/j.1538-7305.1948.tb01338.x | - | https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf#page=17 | - |
| shapiro-2020-illumination | Shapiro | 2020 | The Quantum Illumination Story | IEEE Aerospace and Electronic Systems Magazine | Review | University | 10.1109/MAES.2019.2957870 | arXiv:1910.12277 | - | - |
| shepherd-2009-iqp | Shepherd and Bremner | 2009 | Temporally unstructured quantum computation | Proceedings of the Royal Society A: Mathematical, Physical and Engineering Sciences | Paper | Research | 10.1098/rspa.2008.0443 | arXiv:0809.0847 | https://arxiv.org/abs/0809.0847 | arXiv title: "Instantaneous Quantum Computation" |
| shor-1995-memory | Shor | 1995 | Scheme for reducing decoherence in quantum computer memory | Physical Review A | Paper | Research | 10.1103/PhysRevA.52.R2493 | - | - | Paid; body not read from a lawful copy (none found, 2026-12-11; a course-site scan is not used). gottesman-2009-intro §2.1 p. 2 (ref. [43]) and aaronson-2018-notes §27.2.1 p. 242 credit the nine-qubit code to Shor 1995. |
| shor-2000-simple | Shor and Preskill | 2000 | Simple Proof of Security of the BB84 Quantum Key Distribution Protocol | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.85.441 | arXiv:quant-ph/0003004 | - | - |
| shor-2008-dqc1 | Shor and Jordan | 2008 | Estimating Jones polynomials is a complete problem for one clean qubit | Quantum Information and Computation | Paper | Research | 10.26421/QIC8.8-9-1 | arXiv:0707.2831 | https://arxiv.org/abs/0707.2831 | - |
| sivarajah-2020-tket | Sivarajah et al. | 2020 | t\\|ket⟩: a retargetable compiler for NISQ devices | Quantum Science and Technology | Paper | Research | 10.1088/2058-9565/ab8e92 | arXiv:2003.10611 | - | - |
| slussarenko-2019-photonic | Slussarenko and Pryde | 2019 | Photonic quantum information processing: A concise review | Applied Physics Reviews | Review | University | 10.1063/1.5115814 | arXiv:1907.06331 | - | - |
| smith-2008-superactivation | Smith and Yard | 2008 | Quantum Communication with Zero-Capacity Channels | Science | Paper | Research | 10.1126/science.1162242 | arXiv:0807.4935 | - | - |
| smith-2016-quil | Smith, Curtis and Zeng | 2016 | A Practical Quantum Instruction Set Architecture | arXiv | Paper | University | - | arXiv:1608.03355 | - | - |
| somma-2008-annealing | Somma et al. | 2008 | Quantum Simulations of Classical Annealing Processes | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.101.130504 | arXiv:0712.1008 | https://arxiv.org/abs/0712.1008 | arXiv title: "Quantum Simulated Annealing" |
| somoroff-2023-coherence | Somoroff et al. | 2023 | Millisecond Coherence in a Superconducting Qubit | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.130.267001 | arXiv:2103.08578 | - | - |
| sorensen-1999-ions | Sørensen and Mølmer | 1999 | Quantum computation with ions in thermal motion | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.82.1971 | arXiv:quant-ph/9810039 | - | - |
| stamatopoulos-2020-option | Stamatopoulos et al. | 2020 | Option Pricing using Quantum Computers | Quantum | Paper | Research | 10.22331/q-2020-07-06-291 | arXiv:1905.02666 | https://quantum-journal.org/papers/q-2020-07-06-291/ | - |
| stebila-2026-rfc9954 | Stebila, Fluhrer and Gueron | 2026 | Hybrid Key Exchange in TLS 1.3 | RFC Editor | Standard | Graduate | 10.17487/RFC9954 | - | https://www.rfc-editor.org/rfc/rfc9954.html | - |
| stilckfranca-2021-limitations | Stilck França and García-Patrón | 2021 | Limitations of optimization algorithms on noisy quantum devices | Nature Physics | Paper | Research | 10.1038/s41567-021-01356-3 | arXiv:2009.05532 | https://arxiv.org/abs/2009.05532 | - |
| strang-2016-calculus | Strang and Herman | 2016 | Calculus, Volumes 1 to 3 | OpenStax, Rice University | Textbook (free) | Intro | - | - | https://openstax.org/details/books/calculus-volume-1 | - |
| streltsov-2017-coherence | Streltsov, Adesso and Plenio | 2017 | Colloquium : Quantum coherence as a resource | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.89.041003 | arXiv:1609.02439 | - | - |
| supic-2020-selftesting | Šupić and Bowles | 2020 | Self-testing of quantum systems: a review | Quantum | Review | Graduate | 10.22331/q-2020-09-30-337 | arXiv:1904.10042 | https://quantum-journal.org/papers/q-2020-09-30-337/ | - |
| takagi-2022-limits | Takagi et al. | 2022 | Fundamental limits of quantum error mitigation | npj Quantum Information | Paper | Research | 10.1038/s41534-022-00618-z | arXiv:2109.04457 | - | - |
| tan-2008-illumination | Tan et al. | 2008 | Quantum Illumination with Gaussian States | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.101.253601 | arXiv:0810.0534 | - | - |
| tang-2019-recommendation | Tang | 2019 | A quantum-inspired classical algorithm for recommendation systems | Proceedings of the 51st Annual ACM SIGACT Symposium on Theory of Computing | Paper | Research | 10.1145/3313276.3316310 | arXiv:1807.04271 | https://arxiv.org/abs/1807.04271 | - |
| achlioptas-2007-fast-svd | Achlioptas and McSherry | 2007 | Fast computation of low-rank matrix approximations | Journal of the ACM | Paper | Research | 10.1145/1219092.1219097 | - | https://www.lix.polytechnique.fr/~roda/INF580-2018/fastsvd.pdf#page=4 | Author manuscript, Theorem 2 |
| temme-2011-metropolis | Temme et al. | 2011 | Quantum Metropolis sampling | Nature | Paper | Research | 10.1038/nature09770 | arXiv:0911.3635 | https://arxiv.org/abs/0911.3635 | - |
| temme-2017-mitigation | Temme, Bravyi and Gambetta | 2017 | Error Mitigation for Short-Depth Quantum Circuits | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.119.180509 | arXiv:1612.02058 | - | - |
| terhal-2015-qec | Terhal | 2015 | Quantum error correction for quantum memories | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.87.307 | arXiv:1302.3428 | - | - |
| tindall-2024-kicked | Tindall et al. | 2024 | Efficient Tensor Network Simulation of IBM’s Eagle Kicked Ising Experiment | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.5.010308 | arXiv:2306.14887 | - | - |
| tindall-2025-dynamics | Tindall et al. | 2025 | Dynamics of disordered quantum systems with two- and three-dimensional tensor networks | arXiv | Paper | Research | - | arXiv:2503.05693 | - | - |
| tomamichel-2016-finite | Tomamichel | 2016 | Quantum Information Processing with Finite Resources | SpringerBriefs in Mathematical Physics | Textbook (free) | Graduate | 10.1007/978-3-319-21891-5 | arXiv:1504.00233 | - | - |
| tomesh-2022-supermarq | Tomesh et al. | 2022 | SupermarQ: A Scalable Quantum Benchmark Suite | 2022 IEEE International Symposium on High-Performance Computer Architecture (HPCA) | Paper | Research | 10.1109/HPCA53966.2022.00050 | arXiv:2202.11045 | - | - |
| tulsi-2008-spatial | Tulsi | 2008 | Faster quantum walk algorithm for the two-dimensional spatial search | Physical Review A | Paper | Research | 10.1103/PhysRevA.78.012310 | arXiv:0801.0497 | https://arxiv.org/abs/0801.0497 | - |
| turan-2018-sp80090b | Turan et al. | 2018 | Recommendation for the entropy sources used for random bit generation | National Institute of Standards and Technology | Standard | Graduate | 10.6028/NIST.SP.800-90B | - | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-90B.pdf | - |
| uola-2020-steering | Uola et al. | 2020 | Quantum steering | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.92.015001 | arXiv:1903.06663 | - | - |
| ursin-2007-144km | Ursin et al. | 2007 | Entanglement-based quantum communication over 144 km | Nature Physics | Paper | Research | 10.1038/nphys629 | arXiv:quant-ph/0607182 | - | arXiv title: "Free-Space distribution of entanglement and single photons over 144 km" |
| vanapeldoorn-2020-sdp | van Apeldoorn et al. | 2020 | Quantum SDP-Solvers: Better upper and lower bounds | Quantum | Paper | Research | 10.22331/q-2020-02-14-230 | arXiv:1705.01843 | https://quantum-journal.org/papers/q-2020-02-14-230/ | - |
| van-apeldoorn-2019-improved-sdp | van Apeldoorn and Gilyén | 2019 | Improvements in Quantum SDP-Solving with Applications | ICALP | Paper | Research | 10.4230/LIPIcs.ICALP.2019.99 | arXiv:1804.05058 | https://arxiv.org/abs/1804.05058 | - |
| vandam-2006-shift | van Dam, Hallgren and Ip | 2006 | Quantum Algorithms for Some Hidden Shift Problems | SIAM Journal on Computing | Paper | Research | 10.1137/S009753970343141X | arXiv:quant-ph/0211140 | https://arxiv.org/abs/quant-ph/0211140 | - |
| vandenberg-2023-pec | van den Berg et al. | 2023 | Probabilistic error cancellation with sparse Pauli–Lindblad models on noisy quantum processors | Nature Physics | Paper | Research | 10.1038/s41567-023-02042-2 | arXiv:2201.09866 | - | - |
| vandersypen-2001-shor | Vandersypen et al. | 2001 | Experimental realization of Shor's quantum factoring algorithm using nuclear magnetic resonance | Nature | Paper | Research | 10.1038/414883a | arXiv:quant-ph/0112176 | - | - |
| vandersypen-2005-nmr | Vandersypen and Chuang | 2005 | NMR techniques for quantum control and computation | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.76.1037 | arXiv:quant-ph/0404064 | - | - |
| vandewetering-2020-zx | van de Wetering | 2020 | ZX-calculus for the working quantum computer scientist | arXiv | Review | Graduate | - | arXiv:2012.13966 | - | - |
| vatan-2004-optimal | Vatan and Williams | 2004 | Optimal quantum circuits for general two-qubit gates | Physical Review A | Paper | Research | 10.1103/PhysRevA.69.032315 | arXiv:quant-ph/0308006 | - | - |
| vazirani-2004-cs294 | Vazirani | 2004 | CS 294-2 Quantum Computation, Fall 2004: Lecture Notes | UC Berkeley | Lecture notes | University | - | - | https://people.eecs.berkeley.edu/~vazirani/f04quantum/quantum.html | - |
| vazirani-2009-cs294 | Vazirani | 2009 | CS 294 Quantum Computation, Spring 2009: Lecture Notes | UC Berkeley | Lecture notes | University | - | - | https://people.eecs.berkeley.edu/~vazirani/s09quantum.html | - |
| vedral-1996-arithmetic | Vedral, Barenco and Ekert | 1996 | Quantum networks for elementary arithmetic operations | Physical Review A | Paper | Research | 10.1103/PhysRevA.54.147 | arXiv:quant-ph/9511018 | - | - |
| veitch-2014-magic | Veitch et al. | 2014 | The resource theory of stabilizer quantum computation | New Journal of Physics | Paper | Research | 10.1088/1367-2630/16/1/013009 | arXiv:1307.7171 | - | - |
| vidal-2003-simulation | Vidal | 2003 | Efficient Classical Simulation of Slightly Entangled Quantum Computations | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.91.147902 | arXiv:quant-ph/0301063 | - | - |
| vidal-2004-universal | Vidal and Dawson | 2004 | Universal quantum circuit for two-qubit transformations with three controlled-NOT gates | Physical Review A | Paper | Research | 10.1103/PhysRevA.69.010301 | arXiv:quant-ph/0307177 | - | - |
| villalonga-2021-gbs | Villalonga et al. | 2021 | Efficient approximation of experimental Gaussian boson sampling | arXiv | Paper | Research | - | arXiv:2109.11525 | https://arxiv.org/abs/2109.11525 | - |
| viola-1999-decoupling | Viola, Knill and Lloyd | 1999 | Dynamical Decoupling of Open Quantum Systems | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.82.2417 | arXiv:quant-ph/9809071 | - | - |
| wack-2021-clops | Wack et al. | 2021 | Quality, Speed, and Scale: three key attributes to measure the performance of near-term quantum computers | arXiv | Paper | Research | - | arXiv:2110.14108 | - | - |
| wallman-2016-twirling | Wallman and Emerson | 2016 | Noise tailoring for scalable quantum computation via randomized compiling | Physical Review A | Paper | Research | 10.1103/PhysRevA.94.052325 | arXiv:1512.01098 | - | - |
| wang-2023-groundenergy | Wang et al. | 2023 | Quantum algorithm for ground state energy estimation using circuit depth with exponentially improved dependence on precision | Quantum | Paper | Research | 10.22331/q-2023-11-06-1167 | arXiv:2209.06811 | https://quantum-journal.org/papers/q-2023-11-06-1167/ | - |
| wang-2024-rfc9583 | Wang et al. | 2024 | Application Scenarios for the Quantum Internet | RFC Editor | Standard | Graduate | 10.17487/RFC9583 | - | https://www.rfc-editor.org/rfc/rfc9583.html | - |
| watrous-2006-qcnotes | Watrous | 2006 | Quantum Computation, lecture notes (CPSC 519/619) | University of Calgary | Lecture notes | University | - | - | https://cs.uwaterloo.ca/~watrous/QC-notes/ | - |
| w3c-2017-webcrypto | W3C | 2017 | Web Cryptography API | W3C Recommendation | Standard | University | - | - | https://www.w3.org/TR/2017/REC-WebCryptoAPI-20170126/ | - |
| watrous-2025-understanding | Watrous | 2025 | Understanding Quantum Information and Computation | IBM Quantum Learning | Course | Intro | - | arXiv:2507.11536 | https://arxiv.org/abs/2507.11536v1 | Author’s free Director’s Cut of the course |
| watrous-tqi | Watrous | 2018 | The Theory of Quantum Information | Cambridge University Press (free PDF from the author) | Textbook (free) | Graduate | 10.1017/9781316848142 | - | https://cs.uwaterloo.ca/~watrous/TQI/ | - |
| wehner-2008-noisy | Wehner, Schaffner and Terhal | 2008 | Cryptography from Noisy Storage | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.100.220502 | arXiv:0711.2895 | - | - |
| whitfield-2011-simulation | Whitfield, Biamonte and Aspuru-Guzik | 2011 | Simulation of electronic structure Hamiltonians using quantum computers | Molecular Physics | Paper | Research | 10.1080/00268976.2011.552441 | arXiv:1001.3855 | - | - |
| wilde-qit | Wilde | 2016 | Quantum Information Theory | Cambridge University Press (free arXiv copy) | Textbook (free) | Graduate | 10.1017/9781316809976 | arXiv:1106.1445 | https://arxiv.org/abs/1106.1445 | arXiv title: "From Classical to Quantum Shannon Theory" |
| wiseman-2007-steering | Wiseman, Jones and Doherty | 2007 | Steering, Entanglement, Nonlocality, and the Einstein-Podolsky-Rosen Paradox | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.98.140402 | arXiv:quant-ph/0612147 | - | arXiv title: "Steering, Entanglement, Nonlocality, and the EPR Paradox" |
| wocjan-2006-bqpcomplete | Wocjan and Zhang | 2006 | Several natural BQP-Complete problems | arXiv | Paper | Research | - | arXiv:quant-ph/0606179 | https://arxiv.org/abs/quant-ph/0606179v1 | Version 1, §§2.1, 3–4; LHES membership caveat in #521 |
| wocjan-2008-sampling | Wocjan and Abeyesinghe | 2008 | Speedup via quantum sampling | Physical Review A | Paper | Research | 10.1103/PhysRevA.78.042336 | arXiv:0804.4259 | https://arxiv.org/abs/0804.4259 | - |
| wu-2022-erasure | Wu et al. | 2022 | Erasure conversion for fault-tolerant quantum computing in alkaline earth Rydberg atom arrays | Nature Communications | Paper | Research | 10.1038/s41467-022-32094-6 | arXiv:2201.03540 | - | - |
| xu-2020-realistic | Xu et al. | 2020 | Secure quantum key distribution with realistic devices | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.92.025002 | arXiv:1903.09051 | - | - |
| yao-1993-circuit | Yao | 1993 | Quantum circuit complexity | Proceedings of 1993 IEEE 34th Annual Foundations of Computer Science | Paper | Research | 10.1109/SFCS.1993.366852 | - | https://www.cs.miami.edu/home/burt/learning/csc595.251/focs-93-34th-yao-Quantum_circuit_complexity.pdf#page=1 | - |
| yin-2017-satellite | Yin et al. | 2017 | Satellite-based entanglement distribution over 1200 kilometers | Science | Paper | Research | 10.1126/science.aan3211 | arXiv:1707.01339 | - | - |
| zhandry-2019-lightning | Zhandry | 2019 | Quantum Lightning Never Strikes the Same State Twice | Lecture Notes in Computer Science | Paper | Research | 10.1007/978-3-030-17659-4_14 | arXiv:1711.02276 | - | - |
| zhang-2021-distributed | Zhang and Zhuang | 2021 | Distributed quantum sensing | Quantum Science and Technology | Review | Graduate | 10.1088/2058-9565/abd4c3 | arXiv:2010.14744 | - | - |
| zhao-2020-software | Zhao | 2020 | Quantum Software Engineering: Landscapes and Horizons | arXiv | Review | Research | - | arXiv:2007.07047 | - | - |
| zhao-2024-leapfrogging | Zhao et al. | 2024 | Leapfrogging Sycamore: harnessing 1432 GPUs for 7× faster quantum random circuit sampling | National Science Review | Paper | Research | 10.1093/nsr/nwae317 | arXiv:2406.18889 | https://arxiv.org/abs/2406.18889 | Published online 12 September 2024; 2025 issue. |
| zhong-2020-jiuzhang | Zhong et al. | 2020 | Quantum computational advantage using photons | Science | Paper | Research | 10.1126/science.abe8770 | arXiv:2012.01625 | https://arxiv.org/abs/2012.01625 | - |
| zwiebach-2013-805 | Zwiebach | 2013 | 8.05 Quantum Physics II, Fall 2013: Lecture Notes | MIT OpenCourseWare | Lecture notes | University | - | - | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/pages/lecture-notes/ | - |
| zwiebach-2016-804 | Zwiebach | 2016 | 8.04 Quantum Physics I, Spring 2016: Lecture Notes | MIT OpenCourseWare | Lecture notes | University | - | - | https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/pages/lecture-notes/ | - |
| dasu-2026-logical | Dasu et al. | 2026 | Computing with many encoded logical qubits beyond break-even | arXiv | Preprint | Research | - | arXiv:2602.22211 | https://arxiv.org/abs/2602.22211 | - |
| lavasani-2026-color | Lavasani et al. | 2026 | Quantum error correction well below the color code threshold | arXiv | Preprint | Research | - | arXiv:2610.24077 | https://arxiv.org/abs/2610.24077 | - |
| paetznick-2024-logical | Paetznick et al. | 2024 | Demonstration of logical qubits and repeated error correction with better-than-physical error rates | arXiv | Paper | Research | - | arXiv:2404.02280 | https://arxiv.org/abs/2404.02280 | - |
| reichardt-2024-neutral | Reichardt et al. | 2024 | Fault-tolerant quantum computation with a neutral atom processor | arXiv | Paper | Research | - | arXiv:2411.11822 | https://arxiv.org/abs/2411.11822 | - |
| quantinuum-2026-skinny | Quantinuum | 2026 | Skinny Logic: Quantum Codes Go on a Diet | Quantinuum | Report | Intro | - | - | https://www.quantinuum.com/blog/skinny-logic-quantum-codes-go-on-a-diet | March 4 announcement |
| wootters-1998-formation | Wootters | 1998 | Entanglement of Formation of an Arbitrary State of Two Qubits | Physical Review Letters | Paper | Research | - | arXiv:quant-ph/9709029 | https://arxiv.org/abs/quant-ph/9709029 | - |
| vidal-2002-negativity | Vidal and Werner | 2002 | A computable measure of entanglement | Physical Review A | Paper | Research | - | arXiv:quant-ph/0102117 | https://arxiv.org/abs/quant-ph/0102117 | - |
| christandl-2004-squashed | Christandl and Winter | 2004 | "Squashed Entanglement" - An Additive Entanglement Measure | Journal of Mathematical Physics | Paper | Research | - | arXiv:quant-ph/0308088 | https://arxiv.org/abs/quant-ph/0308088 | - |
| bennett-1996-purification | Bennett et al. | 1996 | Purification of Noisy Entanglement and Faithful Teleportation via Noisy Channels | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.76.722 | arXiv:quant-ph/9511027 | https://arxiv.org/abs/quant-ph/9511027 | BBPSSW recurrence protocol |
| deutsch-1996-qpa | Deutsch et al. | 1996 | Quantum Privacy Amplification and the Security of Quantum Cryptography over Noisy Channels | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.77.2818 | arXiv:quant-ph/9604039 | https://arxiv.org/abs/quant-ph/9604039 | DEJMPS recurrence variant |
| tomamichel-2011-uncertainty | Tomamichel and Renner | 2011 | Uncertainty Relation for Smooth Entropies | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.106.110506 | arXiv:1009.2015 | https://arxiv.org/abs/1009.2015 | arXiv title: "The Uncertainty Relation for Smooth Entropies" |
| horodecki-1996-inseparability | Horodecki and Horodecki | 1996 | Information-theoretic aspects of inseparability of mixed states | Physical Review A | Paper | Research | 10.1103/PhysRevA.54.1838 | arXiv:quant-ph/9607007 | https://arxiv.org/abs/quant-ph/9607007 | Theorem 1: separable states have S(AB) >= max(S(A), S(B)). arXiv title: "Information-theoretic aspects of quantum inseparability of mixed states" |
| henderson-2001-correlations | Henderson and Vedral | 2001 | Classical, quantum and total correlations | Journal of Physics A: Mathematical and General | Paper | Research | 10.1088/0305-4470/34/35/315 | arXiv:quant-ph/0105028 | https://arxiv.org/abs/quant-ph/0105028 | - |
| boyer-2016-zero-discord | Boyer | 2016 | Zero discord implies classicality | arXiv | Paper | Research | - | arXiv:1608.08136 | https://arxiv.org/abs/1608.08136v1 | Petz proof and arbitrary POVM extension pp. 1–2; #494 independently reconstructs the characterization |
| ruskai-2002-equality | Ruskai | 2002 | Inequalities for Quantum Entropy: A Review with Conditions for Equality | Journal of Mathematical Physics | Paper | Research | 10.1063/1.1497701 | arXiv:quant-ph/0205064 | https://arxiv.org/abs/quant-ph/0205064 | Sec. 7.2: Holevo bound equality only for commuting states |
| hastings-2009-superadditivity | Hastings | 2009 | Superadditivity of communication capacity using entangled inputs | Nature Physics | Paper | Research | 10.1038/nphys1224 | arXiv:0809.3972 | https://arxiv.org/abs/0809.3972 | - |
| nussbaum-2009-chernoff | Nussbaum and Szkoła | 2009 | The Chernoff lower bound for symmetric quantum hypothesis testing | The Annals of Statistics | Paper | Research | 10.1214/08-AOS593 | arXiv:quant-ph/0607216 | https://arxiv.org/abs/quant-ph/0607216 | - |
| kalev-2008-broadcast | Kalev and Hen | 2008 | No-Broadcasting Theorem and Its Classical Counterpart | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.100.210502 | arXiv:0704.1754 | https://arxiv.org/abs/0704.1754 | arXiv title: "The No-Broadcasting Theorem and its Classical Counterpart" |
| divincenzo-1998-noisy | DiVincenzo, Shor and Smolin | 1998 | Quantum-channel capacity of very noisy channels | Physical Review A | Paper | Research | 10.1103/PhysRevA.57.830 | arXiv:quant-ph/9706061 | https://arxiv.org/abs/quant-ph/9706061 | arXiv title: "Quantum Channel Capacity of Very Noisy Channels" |
| devetak-2005-simultaneous | Devetak and Shor | 2005 | The Capacity of a Quantum Channel for Simultaneous Transmission of Classical and Quantum Information | Communications in Mathematical Physics | Paper | Research | 10.1007/s00220-005-1317-6 | arXiv:quant-ph/0311131 | https://arxiv.org/abs/quant-ph/0311131 | Degradable channels: Appendix B |
| renner-2005-thesis | Renner | 2005 | Security of Quantum Key Distribution | PhD thesis, ETH Zurich | Paper | Research | - | arXiv:quant-ph/0512258 | https://arxiv.org/abs/quant-ph/0512258 | Min- and max-entropy: Section 3.1; H_max is log rank |
| renes-2012-compression | Renes and Renner | 2012 | One-Shot Classical Data Compression With Quantum Side Information and the Distillation of Common Randomness or Secret Keys | IEEE Transactions on Information Theory | Paper | Research | 10.1109/TIT.2011.2177589 | arXiv:1008.0452 | https://arxiv.org/abs/1008.0452 | - |
| poyatos-1997-qpt | Poyatos, Cirac and Zoller | 1997 | Complete Characterization of a Quantum Process: The Two-Bit Quantum Gate | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.78.390 | arXiv:quant-ph/9611013 | https://arxiv.org/abs/quant-ph/9611013 | arXiv title: "Complete Characterization of a Quantum Process: the Two-Bit Quantum Gate" |
| blume-kohout-2017-gst | Blume-Kohout et al. | 2017 | Demonstration of qubit operations below a rigorous fault tolerance threshold with gate set tomography | Nature Communications | Paper | Research | 10.1038/ncomms14485 | arXiv:1605.07674 | https://arxiv.org/abs/1605.07674 | - |
| cai-2004-wiretap | Cai, Winter and Yeung | 2004 | Quantum privacy and quantum wiretap channels | Problems of Information Transmission | Paper | Research | 10.1007/s11122-005-0002-x | - | https://m.mathnet.ru/php/getFT.phtml?jrnid=ppi&option_lang=eng&paperid=148&what=fullt#page=15 | Original Russian text (Problemy Peredachi Informatsii 40(4), printed pp. 26–47), §5 Theorem 3 Eqs. (24)–(25), PDF p15 (printed p. 40); Theorem 4, PDF p17 (printed p. 42). Mobile publisher full text downloaded HTTP 200; desktop route returned 403. English DOI retained. |
| smith-2008-private | Smith | 2008 | Private classical capacity with a symmetric side channel and its application to quantum cryptography | Physical Review A | Paper | Research | 10.1103/PhysRevA.78.022306 | arXiv:0705.3838 | https://arxiv.org/abs/0705.3838 | arXiv title: "The private classical capacity with a symmetric side channel and its application to quantum cryptography" ; P=Q for degradable channels (abstract)|
| emerson-2005-twirl | Emerson, Alicki and Życzkowski | 2005 | Scalable noise estimation with random unitary operators | Journal of Optics B: Quantum and Semiclassical Optics | Paper | Research | 10.1088/1464-4266/7/10/021 | arXiv:quant-ph/0503243 | https://arxiv.org/abs/quant-ph/0503243 | arXiv title: "Scalable Noise Estimation with Random Unitary Operators" |
| magesan-2012-interleaved | Magesan et al. | 2012 | Efficient Measurement of Quantum Gate Error by Interleaved Randomized Benchmarking | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.109.080505 | arXiv:1203.4550 | https://arxiv.org/abs/1203.4550 | - |
| hayashi-2006-qrac | Hayashi et al. | 2006 | (4,1)-Quantum random access coding does not exist—one qubit is not enough to recover one of four bits | New Journal of Physics | Paper | Research | 10.1088/1367-2630/8/8/129 | arXiv:quant-ph/0604061 | https://arxiv.org/abs/quant-ph/0604061 | arXiv title: "(4,1)-Quantum Random Access Coding Does Not Exist"; also credits Chuang for the 3-to-1 code |
| winter-2016-coherence | Winter and Yang | 2016 | Operational Resource Theory of Coherence | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.116.120404 | arXiv:1506.07975 | https://arxiv.org/abs/1506.07975v3 | Theorems 6 and 8 (PDF pp. 3–4) |
| streltsov-2015-entanglement | Streltsov et al. | 2015 | Measuring Quantum Coherence with Entanglement | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.115.020403 | arXiv:1502.05876 | https://arxiv.org/abs/1502.05876 | - |
| koashi-2001-mixed | Koashi and Imoto | 2001 | Compressibility of Quantum Mixed-State Signals | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.87.017902 | arXiv:quant-ph/0103128 | https://arxiv.org/abs/quant-ph/0103128 | arXiv title: "Compressibility of Mixed-State Signals" |
| reeb-2014-landauer | Reeb and Wolf | 2014 | An improved Landauer principle with finite-size corrections | New Journal of Physics | Paper | Research | 10.1088/1367-2630/16/10/103011 | arXiv:1306.4352 | https://arxiv.org/abs/1306.4352 | - |
| brandao-2015-second | Brandão et al. | 2015 | The second laws of quantum thermodynamics | Proceedings of the National Academy of Sciences | Paper | Research | 10.1073/pnas.1411728112 | arXiv:1305.5278 | https://arxiv.org/abs/1305.5278v4 | Appendix C; Appendix F Theorems 18, 20, distinct catalyst models; Appendix G error regimes |
| ambainis-2008-sr | Ambainis, Leung, Mančinska and Ozols | 2008 | Quantum Random Access Codes with Shared Randomness | arXiv | Paper | Research | - | arXiv:0810.2937 | https://arxiv.org/abs/0810.2937 | - |
| horodecki-2005-bound-key | Horodecki, Horodecki, Horodecki and Oppenheim | 2005 | Secure key from bound entanglement | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.94.160502 | arXiv:quant-ph/0309110 | https://arxiv.org/abs/quant-ph/0309110 | - |
| campbell-2010-bound | Campbell and Browne | 2010 | Bound States for Magic State Distillation in Fault-Tolerant Quantum Computation | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.104.030503 | arXiv:0908.0836 | https://arxiv.org/abs/0908.0836 | - |
| veitch-2012-negativity | Veitch et al. | 2012 | Negative quasi-probability as a resource for quantum computation | New Journal of Physics | Paper | Research | 10.1088/1367-2630/14/11/113011 | arXiv:1201.1256 | https://arxiv.org/abs/1201.1256 | arXiv title: "Negative Quasi-Probability as a Resource for Quantum Computation" |
| bennett-1992-superdense | Bennett and Wiesner | 1992 | Communication via one- and two-particle operators on Einstein-Podolsky-Rosen states | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.69.2881 | - | - | Paid; body not read here (no author, publisher or repository copy found, 2026-12-11; a university course copy exists but is not used, owner decision on #504). watrous-tqi §6.5 p. 389 (PDF p. 397) credits dense coding to this paper; protocol in watrous-2025-understanding §4.2 and watrous-tqi Example 6.55. See docs/audits/repairs/504.md |
| king-2003-depolarizing | King | 2003 | The capacity of the quantum depolarizing channel | IEEE Transactions on Information Theory | Paper | Research | 10.1109/TIT.2002.806153 | arXiv:quant-ph/0204172 | https://arxiv.org/abs/quant-ph/0204172 | First arXiv version 2002; additivity of the Holevo quantity for the depolarizing channel |
| lieb-1973-ssa | Lieb and Ruskai | 1973 | Proof of the strong subadditivity of quantum-mechanical entropy | Journal of Mathematical Physics | Paper | Research | 10.1063/1.1666274 | - | - | Paid; body not read here. nielsen-2004-ssa p. 2 credits the original proof to Lieb and Ruskai; a proof is in Watrous §5.2.3 and in nielsen-2004-ssa. See docs/audits/batch-15-historical.md |
| hayden-2004-ssa-equality | Hayden, Jozsa, Petz and Winter | 2004 | Structure of states which satisfy strong subadditivity of quantum entropy with equality | Communications in Mathematical Physics | Paper | Research | 10.1007/s00220-004-1049-z | arXiv:quant-ph/0304007 | https://arxiv.org/abs/quant-ph/0304007 | Theorem 6: equality iff the system B splits as a direct sum of tensor products (quantum Markov chain); eq. 6 writes the gap as a relative-entropy difference |
| shor-2004-additivity | Shor | 2004 | Equivalence of additivity questions in quantum information theory | Communications in Mathematical Physics | Paper | Research | 10.1007/s00220-003-0981-7 | arXiv:quant-ph/0305035 | https://arxiv.org/abs/quant-ph/0305035 | First arXiv version 2003 |
| smith-2008-symmetric | Smith, Smolin and Winter | 2008 | The quantum capacity with symmetric side channels | IEEE Transactions on Information Theory | Paper | Research | 10.1109/TIT.2008.928269 | arXiv:quant-ph/0607039 | https://arxiv.org/abs/quant-ph/0607039 | First arXiv version 2006; assisted capacity Q_A |
| cirelson-1980-chsh | Cirel'son | 1980 | Quantum generalizations of Bell's inequality | Letters in Mathematical Physics | Paper | Research | 10.1007/BF00417500 | - | https://ma.huji.ac.il/~ohadfeld/Tsirelson/download/qbell80.pdf#page=2 | Theorem 1; operator proof also in Brunner et al. §II.C.1 |
| storz-2023-bell | Storz et al. | 2023 | Loophole-free Bell inequality violation with superconducting circuits | Nature | Paper | Research | 10.1038/s41586-023-05885-0 | - | https://circuitqedsherbrooke.ca/wp-content/uploads/2024/07/s41586-023-05885-0.pdf#page=5 | Fig. 5, results and statistical analysis |
| fischer-2001-zeno | Fischer et al. | 2001 | Observation of the Quantum Zeno and Anti-Zeno Effects in an Unstable System | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.87.040402 | arXiv:quant-ph/0104035 | https://arxiv.org/abs/quant-ph/0104035 | Figs. 3–5, measured survival and anti-Zeno |
| popescu-1994-axiom | Popescu and Rohrlich | 1994 | Quantum nonlocality as an axiom | Foundations of Physics | Paper | Research | 10.1007/BF02058098 | - | - | PR box; see Brunner et al. §II.C.2 |
| pawlowski-2009-ic | Pawłowski et al. | 2009 | Information causality as a physical principle | Nature | Paper | Research | 10.1038/nature08400 | arXiv:0905.2292 | - | - |
| navascues-2008-hierarchy | Navascués, Pironio and Acín | 2008 | A convergent hierarchy of semidefinite programs characterizing the set of quantum correlations | New Journal of Physics | Paper | Research | 10.1088/1367-2630/10/7/073013 | arXiv:0803.4290 | - | - |
| navascues-2009-glance | Navascués and Wunderlich | 2009 | A glance beyond the quantum model | Proceedings of the Royal Society A | Paper | Research | 10.1098/rspa.2009.0453 | arXiv:0907.0372 | - | Macroscopic locality; see Brunner et al. §V.C.2.a |
| cavalcanti-2010-ml | Cavalcanti, Salles and Scarani | 2010 | Macroscopically local correlations can violate information causality | Nature Communications | Paper | Research | 10.1038/ncomms1138 | arXiv:1008.2624 | - | - |
| gachechiladze-2026-ic | Gachechiladze and Miklin | 2026 | Information Causality Characterizes the Set of Quantum Correlations in the Simplest Bell Scenario | arXiv | Preprint | Research | - | arXiv:2609.10508 | https://arxiv.org/abs/2609.10508v1 | Posted 9 September 2026; not peer reviewed |
| horodecki-1995-chsh | Horodecki, Horodecki and Horodecki | 1995 | Violating Bell inequality by mixed states: necessary and sufficient condition | Physics Letters A | Paper | Research | 10.1016/0375-9601(95)00214-N | - | - | Two-qubit CHSH criterion; also used by steering |
| hall-cheng-2022-chsh | Hall and Cheng | 2022 | Generalising the Horodecki criterion to nonprojective qubit observables | Journal of Physics A | Paper | Research | 10.1088/1751-8121/ac44ee | arXiv:2109.09890 | https://arxiv.org/abs/2109.09890v3 | arXiv title: "Generalising the Horodecki criterion to nonprojective qubit measurements"; Eq. 9: all binary observables can attain max(2, H(T)). |
| mckague-2012-singlet | McKague, Yang and Scarani | 2012 | Robust self-testing of the singlet | Journal of Physics A: Mathematical and Theoretical | Paper | Research | 10.1088/1751-8113/45/45/455304 | arXiv:1203.2976 | - | - |
| kaniewski-2016-bounds | Kaniewski | 2016 | Analytic and Nearly Optimal Self-Testing Bounds for the Clauser-Horne-Shimony-Holt and Mermin Inequalities | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.117.070402 | arXiv:1604.08176 | - | - |
| coladangelo-2017-pure | Coladangelo, Goh and Scarani | 2017 | All pure bipartite entangled states can be self-tested | Nature Communications | Paper | Research | 10.1038/ncomms15485 | arXiv:1611.08062 | - | - |
| reichardt-2013-classical | Reichardt, Unger and Vazirani | 2013 | Classical command of quantum systems | Nature | Paper | Research | 10.1038/nature12035 | arXiv:1209.0449 | - | arXiv title: "Classical command of quantum systems via rigidity of CHSH games" |
| werner-1989-hidden | Werner | 1989 | Quantum states with Einstein-Podolsky-Rosen correlations admitting a hidden-variable model | Physical Review A | Paper | Research | 10.1103/PhysRevA.40.4277 | - | - | Paid; body not read from a lawful copy (none found, 2026-12-11). Model for p up to 1/2; see Uola et al. §III.A |
| cavalcanti-2009-steering | Cavalcanti et al. | 2009 | Experimental criteria for steering and the Einstein-Podolsky-Rosen paradox | Physical Review A | Paper | Research | 10.1103/PhysRevA.80.032112 | arXiv:0907.1109 | - | - |
| acin-2006-grothendieck | Acín, Gisin and Toner | 2006 | Grothendieck's constant and local models for noisy entangled quantum states | Physical Review A | Paper | Research | 10.1103/PhysRevA.73.062105 | arXiv:quant-ph/0606138 | - | - |
| vertesi-2008-werner | Vértesi | 2008 | More efficient Bell inequalities for Werner states | Physical Review A | Paper | Research | 10.1103/PhysRevA.78.032112 | arXiv:0806.0096 | - | - |
| hirsch-2017-werner | Hirsch et al. | 2017 | Better local hidden variable models for two-qubit Werner states and an upper bound on the Grothendieck constant K_G(3) | Quantum | Paper | Research | 10.22331/q-2017-04-25-3 | arXiv:1609.06114 | - | - |
| designolle-2023-fw | Designolle et al. | 2023 | Improved local models and new Bell inequalities via Frank-Wolfe algorithms | Physical Review Research | Paper | Research | 10.1103/PhysRevResearch.5.043059 | arXiv:2302.04721 | https://arxiv.org/abs/2302.04721v4 | Corrected v4, Table I and Eqs. 4–5; rounded historical thresholds |
| designolle-2026-grothendieck | Designolle, Vértesi and Pokutta | 2026 | Better bounds on finite-order Grothendieck constants with applications to Bell nonlocality | Physical Review A | Paper | Research | 10.1103/m5mn-c5dx | arXiv:2409.03739 | https://arxiv.org/abs/2409.03739v4 | arXiv title: "Better bounds on finite-order Grothendieck constants"; Table II(b), exact reported d=3 lower bound |
| marton-2026-ibb | Márton et al. | 2026 | Exact classical bounds of bipartite correlation Bell inequalities using improved branch-and-bound | arXiv | Preprint | Research | - | arXiv:2611.22893 | https://arxiv.org/abs/2611.22893v1 | Preprint, Table 4: exact classical bound, numerical vector value; #491 rational witness |
| zhang-2024-werner-steering | Zhang and Chitambar | 2024 | Exact Steering Bound for Two-Qubit Werner States | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.132.250201 | arXiv:2309.09960 | https://arxiv.org/abs/2309.09960 | Exact single-round POVM steering threshold |
| renner-2024-qubit-compatibility | Renner | 2024 | Compatibility of Generalized Noisy Qubit Measurements | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.132.250202 | arXiv:2309.12290 | https://arxiv.org/abs/2309.12290 | Local models for Werner states with arbitrary POVMs |
| hausel-2000-cube | Hausel, Makai and Szűcs | 2000 | Inscribing cubes and covering by rhombic dodecahedra via equivariant topology | Mathematika | Paper | Research | 10.1112/S0025579300015965 | arXiv:math/9906066 | https://arxiv.org/abs/math/9906066v2 | Theorem 1 and Proposition 4, §2; cube lemma for #492 proof supplement |
| quintino-2015-general | Quintino et al. | 2015 | Inequivalence of entanglement, steering, and Bell nonlocality for general measurements | Physical Review A | Paper | Research | 10.1103/PhysRevA.92.032107 | arXiv:1501.03332 | - | - |
| barrett-2002-povm | Barrett | 2002 | Nonsequential positive-operator-valued measurements on entangled mixed states do not always violate a Bell inequality | Physical Review A | Paper | Research | 10.1103/PhysRevA.65.042302 | arXiv:quant-ph/0107045 | - | - |
| popescu-1995-hidden | Popescu | 1995 | Bell's inequalities and density matrices: revealing "hidden" nonlocality | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.74.2619 | arXiv:quant-ph/9502005 | https://arxiv.org/abs/quant-ph/9502005 | See Brunner et al. §III.A |
| werner-2001-dense | Werner | 2001 | All teleportation and dense coding schemes | Journal of Physics A | Paper | Research | 10.1088/0305-4470/34/35/332 | arXiv:quant-ph/0003070 | https://arxiv.org/abs/quant-ph/0003070 | Dense coding for d levels from unitary operator bases |
| horodecki-2008-key | Horodecki, Pankowski, Horodecki and Horodecki | 2008 | Low-Dimensional Bound Entanglement With One-Way Distillable Cryptographic Key | IEEE Transactions on Information Theory | Paper | Research | 10.1109/TIT.2008.921709 | arXiv:quant-ph/0506203 | https://arxiv.org/abs/quant-ph/0506203 | PPT 4 by 4 state, eq. 15 |
| saunders-2010-steering | Saunders et al. | 2010 | Experimental EPR-steering using Bell-local states | Nature Physics | Paper | Research | 10.1038/nphys1766 | arXiv:0909.0805 | https://arxiv.org/abs/0909.0805 | arXiv title: "Experimental EPR-Steering of Bell-local States"; Platonic-solid axes in Fig. 2 |
| divianszky-2017-qutrit | Diviánszky, Bene and Vértesi | 2017 | Qutrit witness from the Grothendieck constant of order four | Physical Review A | Paper | Research | 10.1103/PhysRevA.96.012113 | arXiv:1707.04719 | https://arxiv.org/abs/1707.04719 | Upper bound 0.6964 on the Werner Bell threshold; listed in Designolle et al. 2023, Table I |
| li-2017-zne | Li and Benjamin | 2017 | Efficient Variational Quantum Simulator Incorporating Active Error Minimization | Physical Review X | Paper | Research | 10.1103/PhysRevX.7.021050 | arXiv:1611.09301 | - | arXiv title: "Efficient variational quantum simulator incorporating active error minimisation" |
| motzoi-2009-drag | Motzoi et al. | 2009 | Simple Pulses for Elimination of Leakage in Weakly Nonlinear Qubits | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.103.110501 | arXiv:0901.0534 | - | - |
| cywinski-2008-filter | Cywiński et al. | 2008 | How to enhance dephasing time in superconducting qubits | Physical Review B | Paper | Research | 10.1103/PhysRevB.77.174509 | arXiv:0712.2225 | - | - |
| ezzell-2023-dd | Ezzell et al. | 2023 | Dynamical decoupling for superconducting qubits: A performance survey | Physical Review Applied | Paper | Research | 10.1103/PhysRevApplied.20.064027 | arXiv:2207.03670 | - | - |
| postler-2022-ft | Postler et al. | 2022 | Demonstration of fault-tolerant universal quantum gate operations | Nature | Paper | Research | 10.1038/s41586-022-04721-1 | arXiv:2111.12654 | - | - |
| chamberland-2018-flag | Chamberland and Beverland | 2018 | Flag fault-tolerant error correction with arbitrary distance codes | Quantum | Paper | Research | 10.22331/q-2018-02-08-53 | arXiv:1708.02246 | - | - |
| shor-1996-ft | Shor | 1996 | Fault-tolerant quantum computation | Proceedings of the 37th Annual Symposium on Foundations of Computer Science (FOCS) | Paper | Research | 10.1109/SFCS.1996.548464 | arXiv:quant-ph/9605011 | - | - |
| laflamme-1996-perfect | Laflamme et al. | 1996 | Perfect Quantum Error Correcting Code | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.77.198 | arXiv:quant-ph/9602019 | https://arxiv.org/abs/quant-ph/9602019 | arXiv title: "Perfect Quantum Error Correction Code" |
| steane-1996-prl | Steane | 1996 | Error Correcting Codes in Quantum Theory | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.77.793 | - | - | No free copy found. The same construction is in Sec. 3.3 of steane-1996-multiple |
| steane-1996-multiple | Steane | 1996 | Multiple-particle interference and quantum error correction | Proceedings of the Royal Society A | Paper | Research | 10.1098/rspa.1996.0136 | arXiv:quant-ph/9601029 | https://arxiv.org/abs/quant-ph/9601029 | arXiv title: "Multiple Particle Interference and Quantum Error Correction"; lesson links arXiv v3 pages 17, 18 and 20 |
| calderbank-1996-good | Calderbank and Shor | 1996 | Good quantum error-correcting codes exist | Physical Review A | Paper | Research | 10.1103/PhysRevA.54.1098 | arXiv:quant-ph/9512032 | https://arxiv.org/abs/quant-ph/9512032 | Theorem 1 is on page 11 of arXiv v2; abstract gives the rate 1 - 2H2(2t/n) |
| anderson-2014-conversion | Anderson, Duclos-Cianci and Poulin | 2014 | Fault-Tolerant Conversion between the Steane and Reed-Muller Quantum Codes | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.113.080501 | arXiv:1403.2734 | https://arxiv.org/abs/1403.2734 | arXiv title: "Fault-tolerant conversion between the Steane and Reed-Muller quantum codes" |
| zeng-2007-transversality | Zeng, Cross and Chuang | 2007 | Transversality versus Universality for Additive Quantum Codes | arXiv | Paper | Research | - | arXiv:0706.1382 | https://arxiv.org/abs/0706.1382 | Published in IEEE Transactions on Information Theory (2011) |
| hahn-1950-echoes | Hahn | 1950 | Spin Echoes | Physical Review | Paper | Research | 10.1103/PhysRev.80.580 | - | https://www.physics.rutgers.edu/~eandrei/389/Hahn_PR80.pdf#page=2 | Free university-hosted original, p. 581, Sec. II.B. |
| carr-1954-purcell | Carr and Purcell | 1954 | Effects of Diffusion on Free Precession in Nuclear Magnetic Resonance Experiments | Physical Review | Paper | Research | 10.1103/PhysRev.94.630 | - | https://mriquestions.com/uploads/3/4/5/7/34572113/carr_purcell_diffusion_1954_physrev.94.630.pdf#page=3 | Free original scan, p. 632 and Fig. 3. |
| yoder-2016-twist | Yoder and Kim | 2016 | The surface code with a twist | arXiv | Paper | Research | - | arXiv:1612.04795 | - | Cited in fault-tolerance: first two-extra-qubit scheme for the Steane code (credited in Chao and Reichardt Table I) |
| rains-1999-distance-two | Rains | 1999 | Quantum codes of minimum distance two | IEEE Transactions on Information Theory | Paper | Research | 10.1109/18.746807 | arXiv:quant-ph/9704043 | https://arxiv.org/abs/quant-ph/9704043 | Lesson links arXiv v1 page 9 (Corollary 10: every ((5,2,3)) code is locally equivalent to the [[5,1,3]]) |
| rains-2000-polynomial-invariants | Rains | 2000 | Polynomial invariants of quantum codes | IEEE Transactions on Information Theory | Paper | Research | 10.1109/18.817508 | arXiv:quant-ph/9704042 | https://arxiv.org/abs/quant-ph/9704042v1 | Theorem 6, PDF pp. 8–9: quartic commutator used in #516 proof follow-up |
| endo-2018-practical | Endo, Benjamin and Li | 2018 | Practical Quantum Error Mitigation for Near-Future Applications | Physical Review X | Paper | Research | 10.1103/PhysRevX.8.031027 | arXiv:1712.09271 | - | - |
| kandala-2019-mitigation | Kandala et al. | 2019 | Error mitigation extends the computational reach of a noisy quantum processor | Nature | Paper | Research | 10.1038/s41586-019-1040-7 | arXiv:1805.04492 | - | arXiv title: "Extending the computational reach of a noisy superconducting quantum processor" |
| giurgica-tiron-2020-zne | Giurgica-Tiron et al. | 2020 | Digital zero noise extrapolation for quantum error mitigation | 2020 IEEE International Conference on Quantum Computing and Engineering (QCE) | Paper | Research | 10.1109/QCE49297.2020.00045 | arXiv:2005.10921 | - | - |
| dankert-2009-twirl | Dankert et al. | 2009 | Exact and approximate unitary 2-designs and their application to fidelity estimation | Physical Review A | Paper | Research | 10.1103/PhysRevA.80.012304 | arXiv:quant-ph/0606161 | - | arXiv title: "Exact and Approximate Unitary 2-Designs: Constructions and Applications" |
| hashim-2021-rc | Hashim et al. | 2021 | Randomized Compiling for Scalable Quantum Computing on a Noisy Superconducting Quantum Processor | Physical Review X | Paper | Research | 10.1103/PhysRevX.11.041039 | arXiv:2010.00215 | - | arXiv title: "Randomized compiling for scalable quantum computing on a noisy superconducting quantum processor" |
| mcardle-2019-sv | McArdle, Yuan and Benjamin | 2019 | Error-Mitigated Digital Quantum Simulation | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.122.180501 | arXiv:1807.02467 | - | - |
| bonet-monroig-2018-sv | Bonet-Monroig et al. | 2018 | Low-cost error mitigation by symmetry verification | Physical Review A | Paper | Research | 10.1103/PhysRevA.98.062339 | arXiv:1807.10050 | - | - |
| koczor-2021-esd | Koczor | 2021 | Exponential Error Suppression for Near-Term Quantum Devices | Physical Review X | Paper | Research | 10.1103/PhysRevX.11.031057 | arXiv:2011.05942 | - | - |
| ghosh-2012-surface | Ghosh, Fowler and Geller | 2012 | Surface code with decoherence: An analysis of three superconducting architectures | Physical Review A | Paper | Research | 10.1103/PhysRevA.86.062318 | arXiv:1210.5799 | https://arxiv.org/abs/1210.5799 | Lesson cites Sec. II.C, Eq. 10 (twirled amplitude and phase damping) |
| poulin-2005-subsystem | Poulin | 2005 | Stabilizer Formalism for Operator Quantum Error Correction | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.95.230504 | arXiv:quant-ph/0508131 | https://arxiv.org/abs/quant-ph/0508131 | - |
| aliferis-2007-bs | Aliferis and Cross | 2007 | Subsystem Fault Tolerance with the Bacon-Shor Code | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.98.220502 | arXiv:quant-ph/0610063 | https://arxiv.org/abs/quant-ph/0610063 | Abstract: lower bound 1.94e-4 on the threshold for adversarial stochastic noise (read from the arXiv abstract) |
| aliferis-2007-thesis | Aliferis | 2007 | Level Reduction and the Quantum Threshold Theorem | California Institute of Technology | Thesis | Research | - | arXiv:quant-ph/0703230 | https://arxiv.org/pdf/quant-ph/0703230v2 | PhD thesis, arXiv v2 (2011); Ch. 5.3.3.2 Eqs. 5.17-5.19, independent check of published Bacon-Shor threshold recurrence |
| bravyi-2010-tradeoffs | Bravyi, Poulin and Terhal | 2010 | Tradeoffs for Reliable Quantum Information Storage in 2D Systems | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.104.050503 | arXiv:0909.5200 | https://arxiv.org/abs/0909.5200 | Abstract: k d^2 = O(n) for local 2D codes |
| tillich-2014-hgp | Tillich and Zemor | 2014 | Quantum LDPC Codes With Positive Rate and Minimum Distance Proportional to the Square Root of the Blocklength | IEEE Transactions on Information Theory | Paper | Research | 10.1109/TIT.2013.2292061 | arXiv:0903.0566 | https://arxiv.org/abs/0903.0566 | arXiv title: "Quantum LDPC codes with positive rate and minimum distance proportional to n^{1/2}" |
| rowshan-2026-bb-distance | Rowshan and Devitt | 2026 | Logical Operator Decomposition for Distance Analysis of Bivariate Bicycle Codes | arXiv | Paper | Research | - | arXiv:2609.39395 | https://arxiv.org/abs/2609.39395v2 | Preprint v2, exact distance search. |
| wang-2025-low-overhead | Wang et al. | 2025 | Demonstration of low-overhead quantum error correction codes | arXiv | Paper | Research | - | arXiv:2505.09684 | https://arxiv.org/abs/2505.09684 | Hardware demonstration; preprint. |
| panteleev-2022-good | Panteleev and Kalachev | 2022 | Asymptotically good Quantum and locally testable classical LDPC codes | Proceedings of the 54th Annual ACM SIGACT Symposium on Theory of Computing | Paper | Research | 10.1145/3519935.3520017 | arXiv:2111.03654 | https://arxiv.org/abs/2111.03654 | arXiv title: "Asymptotically Good Quantum and Locally Testable Classical LDPC Codes" |
| perlin-2026-ft | Perlin et al. | 2026 | Fault-Tolerant Execution of Error-Corrected Quantum Algorithms | Physical Review X | Paper | Research | 10.1103/gnq3-c2df | arXiv:2603.04584 | https://arxiv.org/abs/2603.04584 | Phys. Rev. X 16, 041048 (19 November 2026), open access (CC BY). arXiv title: "Fault-tolerant execution of error-corrected quantum algorithms" |
| he-2025-iceberg | He et al. | 2025 | Performance of quantum approximate optimization with quantum error detection | Communications Physics | Paper | Research | 10.1038/s42005-025-02136-8 | arXiv:2409.12104 | https://arxiv.org/abs/2409.12104 | arXiv title: "Performance of Quantum Approximate Optimization with Quantum Error Detection" |
| gottesman-2014-constant | Gottesman | 2014 | Fault-Tolerant quantum computation with constant overhead | Quantum Information and Computation | Paper | Research | 10.26421/QIC14.15-16-5 | arXiv:1310.2984 | https://arxiv.org/abs/1310.2984 | arXiv title: "Fault-Tolerant Quantum Computation with Constant Overhead" |
| chamberland-2022-cat | Chamberland et al. | 2022 | Building a Fault-Tolerant Quantum Computer Using Concatenated Cat Codes | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.3.010329 | arXiv:2012.04108 | https://arxiv.org/abs/2012.04108 | arXiv title: "Building a fault-tolerant quantum computer using concatenated cat codes" |
| bravyi-2012-haah | Bravyi and Haah | 2012 | Magic-state distillation with low overhead | Physical Review A | Paper | Research | 10.1103/PhysRevA.86.052329 | arXiv:1209.2426 | https://arxiv.org/abs/1209.2426 | arXiv title: "Magic state distillation with low overhead" |
| gidney-2024-cultivation | Gidney, Shutty and Jones | 2024 | Magic state cultivation: growing T states as cheap as CNOT gates | arXiv | Preprint | Research | - | arXiv:2409.17595 | https://arxiv.org/abs/2409.17595 | Preprint (September 2024); check for a journal version |
| lacroix-2024-color | Lacroix et al. | 2025 | Scaling and logic in the colour code on a superconducting quantum processor | Nature | Paper | Research | 10.1038/s41586-025-09061-4 | arXiv:2412.14256 | https://arxiv.org/abs/2412.14256 | Nature 645, 614 (2025); first arXiv version December 2024; arXiv title: "Scaling and logic in the color code on a superconducting quantum processor" |
| bravyi-2013-topological | Bravyi and König | 2013 | Classification of Topologically Protected Gates for Local Stabilizer Codes | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.110.170503 | arXiv:1206.1609 | https://arxiv.org/abs/1206.1609 | arXiv title: "Classification of topologically protected gates for local stabilizer codes" |
| bombin-2015-gauge | Bombín | 2015 | Gauge color codes: optimal transversal gates and gauge fixing in topological stabilizer codes | New Journal of Physics | Paper | Research | 10.1088/1367-2630/17/8/083002 | arXiv:1311.0879 | https://arxiv.org/abs/1311.0879 | arXiv title: "Gauge Color Codes: Optimal Transversal Gates and Gauge Fixing in Topological Stabilizer Codes" |
| kubica-2015-universal | Kubica and Beverland | 2015 | Universal transversal gates with color codes: A simplified approach | Physical Review A | Paper | Research | 10.1103/PhysRevA.91.032330 | arXiv:1410.0069 | https://arxiv.org/abs/1410.0069 | arXiv title: "Universal transversal gates with color codes - a simplified approach" |
| gidney-2023-color | Gidney and Jones | 2023 | New circuits and an open source decoder for the color code | arXiv | Preprint | Research | - | arXiv:2312.08813 | https://arxiv.org/abs/2312.08813 | Preprint (December 2023); check for a journal version |
| napp-2013-bs | Napp and Preskill | 2013 | Optimal Bacon-Shor codes | arXiv (published in Quantum Information and Computation 2013, not checked here) | Paper | Research | - | arXiv:1209.0794 | https://arxiv.org/abs/1209.0794 | Sec. 3: no accuracy threshold for the m x m family alone; optimal finite size, for example p = 0.001 gives a 173 × 173 grid |
| yoder-2025-gross | Yoder et al. | 2025 | Tour de gross: A modular quantum computer based on bivariate bicycle codes | arXiv (preprint) | Preprint | Research | - | arXiv:2506.03094 | https://arxiv.org/abs/2506.03094 | Fault-tolerant logical instruction set for the gross and two-gross codes, circuit-noise simulation only; v1 3 Jun 2025 |
| putterman-2025-cat | Putterman et al. | 2025 | Hardware-efficient quantum error correction via concatenated bosonic qubits | Nature | Paper | Research | 10.1038/s41586-025-08642-7 | arXiv:2409.13025 | https://arxiv.org/abs/2409.13025 | Nature 638, 927 |
| yamasaki-2024-constant | Yamasaki and Koashi | 2024 | Time-Efficient Constant-Space-Overhead Fault-Tolerant Quantum Computation | Nature Physics | Paper | Research | 10.1038/s41567-023-02325-8 | arXiv:2207.08826 | https://arxiv.org/abs/2207.08826 | Nat. Phys. 20, 247 |
| gottesman-2000-local | Gottesman | 2000 | Fault-tolerant quantum computation with local gates | Journal of Modern Optics | Paper | Research | 10.1080/09500340008244046 | arXiv:quant-ph/9903099 | https://arxiv.org/abs/quant-ph/9903099 | J. Mod. Opt. 47, 333 |
| hastings-2018-sublog | Hastings and Haah | 2018 | Distillation with Sublogarithmic Overhead | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.120.050504 | arXiv:1709.03543 | https://arxiv.org/abs/1709.03543 | PRL 120, 050504 |
| wills-2025-constant | Wills, Hsieh and Yamasaki | 2025 | Constant-overhead magic state distillation | Nature Physics | Paper | Research | 10.1038/s41567-025-03026-0 | arXiv:2408.07764 | https://arxiv.org/abs/2408.07764 | Nat. Phys. 21, 1842 |
| rosenfeld-2025-cultivation | Rosenfeld et al. | 2025 | Magic state cultivation on a superconducting quantum processor | arXiv | Preprint | Research | - | arXiv:2512.13908 | https://arxiv.org/abs/2512.13908 | Preprint (December 2025); no journal version found |
| erhard-2021-surgery | Erhard et al. | 2021 | Entangling logical qubits with lattice surgery | Nature | Paper | Research | 10.1038/s41586-020-03079-6 | arXiv:2006.03071 | https://arxiv.org/abs/2006.03071 | Nature 589, 220 |
| wang-2026-surgery | Wang et al. | 2026 | A superconducting surface-code processor with lattice-surgery logical operations | arXiv | Preprint | Research | - | arXiv:2606.06598 | https://arxiv.org/abs/2606.06598 | Preprint (June 2026) |
| lin-2026-surface | Lin et al. | 2026 | Surface code logical operations on a superconducting quantum processor | arXiv | Preprint | Research | - | arXiv:2607.01473 | https://arxiv.org/abs/2607.01473 | Preprint (July 2026) |
| muller-2019-tls | Müller, Cole and Lisenfeld | 2019 | Towards understanding two-level-systems in amorphous solids: insights from quantum circuits | Reports on Progress in Physics | Review | Graduate | 10.1088/1361-6633/ab3a7e | arXiv:1705.01108 | https://arxiv.org/abs/1705.01108 | arXiv title: "Towards understanding two-level-systems in amorphous solids -- Insights from quantum circuits" |
| paladino-2014-1f | Paladino et al. | 2014 | 1/f noise: Implications for solid-state quantum information | Reviews of Modern Physics | Review | Graduate | 10.1103/RevModPhys.86.361 | arXiv:1304.7925 | https://arxiv.org/abs/1304.7925 | - |
| harty-2014-spam | Harty et al. | 2014 | High-Fidelity Preparation, Gates, Memory, and Readout of a Trapped-Ion Quantum Bit | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.113.220501 | arXiv:1403.1524 | https://arxiv.org/abs/1403.1524 | arXiv title: "High-fidelity preparation, gates, memory and readout of a trapped-ion quantum bit" |
| walter-2017-readout | Walter et al. | 2017 | Rapid High-Fidelity Single-Shot Dispersive Readout of Superconducting Qubits | Physical Review Applied | Paper | Research | 10.1103/PhysRevApplied.7.054020 | arXiv:1701.06933 | - | arXiv title: "Realizing Rapid, High-Fidelity, Single-Shot Dispersive Readout of Superconducting Qubits" |
| gambetta-2007-readout | Gambetta et al. | 2007 | Protocols for optimal readout of qubits using a continuous quantum nondemolition measurement | Physical Review A | Paper | Research | 10.1103/PhysRevA.76.012325 | arXiv:cond-mat/0701078 | - | - |
| sank-2016-mist | Sank et al. | 2016 | Measurement-Induced State Transitions in a Superconducting Qubit: Beyond the Rotating Wave Approximation | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.117.190503 | arXiv:1606.05721 | - | - |
| kitaev-1995-stabilizer | Kitaev | 1995 | Quantum measurements and the Abelian Stabilizer Problem | arXiv | Paper | Research | - | arXiv:quant-ph/9511026 | https://arxiv.org/abs/quant-ph/9511026 | First arXiv version 1995 |
| grimsley-2018-adapt | Grimsley et al. | 2019 | An adaptive variational algorithm for exact molecular simulations on a quantum computer | Nature Communications | Paper | Research | 10.1038/s41467-019-10988-2 | arXiv:1812.11173 | https://arxiv.org/abs/1812.11173 | First arXiv version 2018 |
| farhi-2000-adiabatic | Farhi et al. | 2000 | Quantum Computation by Adiabatic Evolution | arXiv | Paper | Research | - | arXiv:quant-ph/0001106 | https://arxiv.org/abs/quant-ph/0001106 | First arXiv version 2000 |
| bernien-2017-simulator | Bernien et al. | 2017 | Probing many-body dynamics on a 51-atom quantum simulator | arXiv | Paper | Research | - | arXiv:1707.04344 | https://arxiv.org/abs/1707.04344 | First arXiv version 2017 |
| kandala-2017-vqe | Kandala et al. | 2017 | Hardware-efficient Variational Quantum Eigensolver for Small Molecules and Quantum Magnets | arXiv | Paper | Research | - | arXiv:1704.05018 | https://arxiv.org/abs/1704.05018 | First arXiv version 2017 |
| montanaro-2015-backtracking | Montanaro | 2015 | Quantum walk speedup of backtracking algorithms | arXiv | Paper | Research | - | arXiv:1509.02374 | https://arxiv.org/abs/1509.02374 | First arXiv version 2015 |
| mcclean-2018-barren | McClean et al. | 2018 | Barren plateaus in quantum neural network training landscapes | Nature Communications | Paper | Research | 10.1038/s41467-018-07090-4 | arXiv:1803.11173 | https://arxiv.org/abs/1803.11173 | First arXiv version 2018 |
| kwiat-1999-interrogation | Kwiat et al. | 1999 | High-efficiency quantum interrogation measurements via the quantum Zeno effect | arXiv | Paper | Research | - | arXiv:quant-ph/9909083 | https://arxiv.org/abs/quant-ph/9909083 | First arXiv version 1999 |
| clifford-2017-boson | Clifford and Clifford | 2018 | The Classical Complexity of Boson Sampling | SODA 2018 | Paper | Research | 10.1137/1.9781611975031.10 | arXiv:1706.01260 | https://arxiv.org/abs/1706.01260 | First arXiv version 2017 |
| lee-2020-thc | Lee et al. | 2020 | Even more efficient quantum computations of chemistry through tensor hypercontraction | arXiv | Paper | Research | - | arXiv:2011.03494 | https://arxiv.org/abs/2011.03494 | First arXiv version 2020 |
| roetteler-2008-bent | Roetteler | 2008 | Quantum algorithms for highly non-linear Boolean functions | arXiv | Paper | Research | - | arXiv:0811.3208 | https://arxiv.org/abs/0811.3208 | First arXiv version 2008 |
| childs-2010-isogenies | Childs, Jao and Soukharev | 2010 | Constructing elliptic curve isogenies in quantum subexponential time | arXiv | Paper | Research | - | arXiv:1012.4019 | https://arxiv.org/abs/1012.4019 | First arXiv version 2010 |
| mcardle-2018-imaginary | McArdle et al. | 2019 | Variational ansatz-based quantum simulation of imaginary time evolution | npj Quantum Information | Paper | Research | 10.1038/s41534-019-0187-2 | arXiv:1804.03023 | https://arxiv.org/abs/1804.03023 | First arXiv version 2018 |
| cleve-1997-revisited | Cleve et al. | 1997 | Quantum Algorithms Revisited | arXiv | Paper | Research | - | arXiv:quant-ph/9708016 | https://arxiv.org/abs/quant-ph/9708016 | First arXiv version 1997 |
| wang-2020-qudits | Wang et al. | 2020 | Qudits and high-dimensional quantum computing | arXiv | Paper | Research | - | arXiv:2008.00959 | https://arxiv.org/abs/2008.00959 | First arXiv version 2020 |
| pilatte-2024-correctness | Pilatte | 2024 | Unconditional correctness of recent quantum algorithms for factoring and computing discrete logarithms | arXiv | Paper | Research | - | arXiv:2404.16450 | https://arxiv.org/abs/2404.16450 | First arXiv version 2024; journal version Forum of Mathematics, Pi 14 (2026), e5 |
| van-apeldoorn-2019-games | van Apeldoorn and Gilyén | 2019 | Quantum algorithms for zero-sum games | arXiv | Paper | Research | - | arXiv:1904.03180 | https://arxiv.org/abs/1904.03180 | First arXiv version 2019 |
| cortes-2021-krylov | Cortes and Gray | 2021 | Quantum Krylov subspace algorithms for ground and excited state energy estimation | arXiv | Paper | Research | - | arXiv:2109.06868 | https://arxiv.org/abs/2109.06868 | First arXiv version 2021 |
| robledo-moreno-2024-chemistry | Robledo-Moreno et al. | 2025 | Chemistry beyond the scale of exact diagonalization on a quantum-centric supercomputer | Science Advances | Paper | Research | 10.1126/sciadv.adu9991 | arXiv:2405.05068 | https://arxiv.org/abs/2405.05068 | First arXiv version 2024 |
| reinholdt-2025-qsci | Reinholdt et al. | 2025 | Critical Limitations in Quantum-Selected Configuration Interaction Methods | arXiv | Paper | Research | - | arXiv:2501.07231 | https://arxiv.org/abs/2501.07231 | Numerical comparison, v5 June 2025 |
| lloyd-2014-tda | Lloyd, Garnerone and Zanardi | 2016 | Quantum algorithms for topological and geometric analysis of data | Nature Communications | Paper | Research | 10.1038/ncomms10138 | arXiv:1408.3106 | https://arxiv.org/abs/1408.3106 | arXiv title: "Quantum algorithms for topological and geometric analysis of big data"; First arXiv version 2014 |
| berry-2022-tda | Berry et al. | 2024 | Analyzing Prospects for Quantum Advantage in Topological Data Analysis | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.5.010319 | arXiv:2209.13581 | https://arxiv.org/abs/2209.13581 | v3, Section IV A and Appendix F |
| akhalwaya-2025-betti-monte-carlo | Akhalwaya et al. | 2025 | Comparing quantum and classical Monte Carlo algorithms for estimating Betti numbers of clique complexes | Quantum | Paper | Research | 10.22331/q-2025-10-31-1901 | arXiv:2408.16934 | https://arxiv.org/abs/2408.16934 | - |
| aharonov-2003-toffoli | Aharonov | 2003 | A Simple Proof that Toffoli and Hadamard are Quantum Universal | arXiv | Paper | Research | - | arXiv:quant-ph/0301040 | https://arxiv.org/abs/quant-ph/0301040 | First arXiv version 2003 |
| ozawa-2002-noise | Ozawa | 2002 | Universally valid reformulation of the Heisenberg uncertainty principle on noise and disturbance in measurement | arXiv | Paper | Research | - | arXiv:quant-ph/0207121 | https://arxiv.org/abs/quant-ph/0207121 | First arXiv version 2002 |
| busch-2013-disturbance | Busch, Lahti and Werner | 2013 | Proof of Heisenberg's error-disturbance relation | arXiv | Paper | Research | - | arXiv:1306.1565 | https://arxiv.org/abs/1306.1565 | First arXiv version 2013 |
| nakanishi-2018-subspace | Nakanishi, Mitarai and Fujii | 2019 | Subspace-search variational quantum eigensolver for excited states | Physical Review Research | Paper | Research | 10.1103/PhysRevResearch.1.033062 | arXiv:1810.09434 | https://arxiv.org/abs/1810.09434 | First arXiv version 2018 |
| leditzky-2017-low-noise | Leditzky, Leung and Smith | 2017 | Quantum and private capacities of low-noise channels | arXiv | Paper | Research | - | arXiv:1705.04335 | https://arxiv.org/abs/1705.04335 | First arXiv version 2017 |
| tonomura-1989-single | Tonomura et al. | 1989 | Demonstration of single-electron buildup of an interference pattern | American Journal of Physics | Paper | Research | 10.1119/1.16104 | - | https://kapitza.ras.ru/~glazkov/students/hitachi_experiment.pdf#page=2 | Electron biprism; sections II–III, Fig. 5 |
| bach-2013-double | Bach et al. | 2013 | Controlled double-slit electron diffraction | New Journal of Physics | Paper | Research | 10.1088/1367-2630/15/3/033018 | arXiv:1210.6243 | https://moodle2.units.it/pluginfile.php/373507/mod_resource/content/0/DoubleSlits_Paper_2013.pdf#page=3 | Published dimensions differ from preprint |
| gerlach-1922-quantization | Gerlach and Stern | 1922 | Der experimentelle Nachweis der Richtungsquantelung im Magnetfeld | Zeitschrift für Physik | Paper | Research | 10.1007/BF01326983 | - | https://arxiv.org/abs/2301.11343 | English translation by Bauer (2023); Results |
| jennewein-2000-random | Jennewein et al. | 2000 | A fast and compact quantum random number generator | Review of Scientific Instruments | Paper | Research | 10.1063/1.1150518 | arXiv:quant-ph/9912118 | https://arxiv.org/abs/quant-ph/9912118 | Sections II–IV |
| bierhorst-2018-random | Bierhorst et al. | 2018 | Experimentally generated randomness certified by the impossibility of superluminal signals | Nature | Paper | Research | 10.1038/s41586-018-0019-0 | arXiv:1803.06219 | https://arxiv.org/abs/1803.06219 | Main results and supplementary security model |
| itano-1990-zeno | Itano et al. | 1990 | Quantum Zeno effect | Physical Review A | Paper | Research | 10.1103/PhysRevA.41.2295 | - | https://tf.nist.gov/general/pdf/858.pdf#page=4 | Table I and comparison with experiment |
| misra-1977-zeno | Misra and Sudarshan | 1977 | The Zeno’s paradox in quantum theory | Journal of Mathematical Physics | Paper | Research | 10.1063/1.523304 | - | https://web2.ph.utexas.edu/~gsudama/pub/1977_005.pdf#page=4 | Theorem 1 |
| kwiat-1995-ifm | Kwiat et al. | 1995 | Interaction-free measurement | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.74.4763 | - | https://www.if.ufrj.br/~carlos/fismod/seminarios/medidaSemInteracao/IFM_Experiment_KwiatPRL1995.pdf#page=4 | Fig. 5; loss-dependent efficiency |
| epr-1935 | Einstein, Podolsky and Rosen | 1935 | Can quantum-mechanical description of physical reality be considered complete? | Physical Review | Paper | Research | 10.1103/PhysRev.47.777 | - | https://s2.smu.edu/~mitch/class/5395/papers/EPR.pdf#page=1 | Original paper |
| bell-1964-epr | Bell | 1964 | On the Einstein Podolsky Rosen paradox | Physics Physique Fizika | Paper | Research | 10.1103/PhysicsPhysiqueFizika.1.195 | - | https://quantum.country/assets4/Bell1964.pdf#page=1 | Original Bell theorem |
| chsh-1969 | Clauser, Horne, Shimony and Holt | 1969 | Proposed experiment to test local hidden-variable theories | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.23.880 | - | https://quantum.country/assets4/Clauser1969.pdf#page=1 | Original CHSH paper, full text inspected in audit |
| giustina-2015-bell | Giustina et al. | 2015 | Significant-loophole-free test of Bell’s theorem with entangled photons | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.115.250401 | arXiv:1511.03190 | https://arxiv.org/abs/1511.03190 | Experimental design, statistical evaluation |
| shalm-2015-bell | Shalm et al. | 2015 | Strong loophole-free test of local realism | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.115.250402 | arXiv:1511.03189 | https://arxiv.org/abs/1511.03189 | arXiv title: "A strong loophole-free test of local realism"; experimental design and statistical evaluation |
| bohm-1957-epr | Bohm and Aharonov | 1957 | Discussion of experimental proof for the paradox of Einstein, Rosen, and Podolsky | Physical Review | Paper | Research | 10.1103/PhysRev.108.1070 | - | https://www.informationphilosopher.com/solutions/scientists/bohm/Bohm_Aharonov.pdf#page=1 | Section I and footnote 2 cite 1951 spin formulation |
| vijayadharan-2026-bell | Vijayadharan et al. | 2026 | Postselection-loophole-free Bell test under strict spacetime constraints | arXiv | Preprint | Research | - | arXiv:2608.28190 | https://arxiv.org/abs/2608.28190v1 | PDF p3 detection limitation and distance; p7 CHSH estimate |
| parfenyev-2026-zeno | Parfenyev and Belan | 2026 | Bounds and sufficient conditions in quantum Zeno effect | arXiv | Preprint | Research | - | arXiv:2611.01679 | https://arxiv.org/abs/2611.01679v1 | Sections V and VIII; theoretical bounds and numerical illustration |
| kumar-2025-contextuality | Kumar et al. | 2025 | Quantum-Classical Separation in Bounded-Resource Tasks Arising from Measurement Contextuality | arXiv | Preprint | Research | - | arXiv:2512.02284 | https://arxiv.org/abs/2512.02284v1 | Fig. 1D and experimental magic-square results; same quantum processor |
| zeng-2026-collapse | Zeng et al. | 2026 | Precision tests of nonlinear and stochastic modifications of quantum mechanics with a 1D quantum gas | arXiv | Preprint | Research | - | arXiv:2609.07195 | https://arxiv.org/abs/2609.07195v1 | PDF p3–4, calibration and proposed sensitivity, not a new collapse observation |
| brassard-2004-ghz | Brassard, Broadbent and Tapp | 2004 | Recasting Mermin's multi-player game into the framework of pseudo-telepathy | arXiv | Paper | Research | - | arXiv:quant-ph/0408052 | https://arxiv.org/abs/quant-ph/0408052v1 | Game and classical bound |
| gottesman-1998-heisenberg | Gottesman | 1998 | The Heisenberg Representation of Quantum Computers | arXiv | Paper | Graduate | - | arXiv:quant-ph/9807006 | https://arxiv.org/abs/quant-ph/9807006 | Section 8 |
| qiskit-aer-estimator-v2 | Qiskit Aer | - | EstimatorV2 | Qiskit Aer | Official docs | Intermediate | - | - | https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.primitives.EstimatorV2.html#qiskit_aer.primitives.EstimatorV2.run | run method |
| wootters-1982-cloning | Wootters and Zurek | 1982 | A single quantum cannot be cloned | Nature | Paper | Research | 10.1038/299802a0 | - | https://www.kth.se/social/files/6632727f51b1775ccc015ca6/quantum-photonics-lecture-notes.pdf#page=54 | Original pp. 802–803, reproduced in KTH lecture notes |
| clarke-2001-idp | Clarke, Chefles, Barnett and Riis | 2001 | Experimental demonstration of optimal unambiguous state discrimination | Physical Review A | Paper | Research | 10.1103/PhysRevA.63.040305 | arXiv:quant-ph/0007063 | https://arxiv.org/abs/quant-ph/0007063v1 | Equations 1–2, experiment |
| schwindt-1999-duality | Schwindt, Kwiat and Englert | 1999 | Quantitative wave-particle duality and non-erasing quantum erasure | Physical Review A | Paper | Research | - | arXiv:quant-ph/9908072 | https://arxiv.org/abs/quant-ph/9908072v1 | Equation 1 and experimental test |
| schlosshauer-2005-measurement | Schlosshauer | 2005 | Decoherence, the measurement problem, and interpretations of quantum mechanics | Reviews of Modern Physics | Review | Research | - | arXiv:quant-ph/0312059 | https://arxiv.org/abs/quant-ph/0312059 | Measurement model and interpretation |
| kochen-1967-problem | Kochen and Specker | 1967 | The problem of hidden variables in quantum mechanics | Journal of Mathematics and Mechanics | Paper | Research | - | - | https://www.iumj.indiana.edu/IUMJ/FTDLOAD/1968/17/17004/pdf#page=11 | Theorem 1, pp. 69–70 (original scan) |
| mermin-1990-simple | Mermin | 1990 | Simple unified form for the major no-hidden-variables theorems | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.65.3373 | - | https://cpb-us-e1.wpmucdn.com/blog.umd.edu/dist/0/196/files/2015/10/Mermin1990-2jvtdbh.pdf#page=2 | Magic square and GHZ |
| durr-2004-observables | Dürr, Goldstein and Zanghì | 2004 | Quantum equilibrium and the role of operators as observables in quantum theory | Journal of Statistical Physics | Paper | Research | - | arXiv:quant-ph/0308038 | https://arxiv.org/abs/quant-ph/0308038v2 | Sections 2.6 and 8.3 |
| lanyon-2009-qudits | Lanyon et al. | 2008 | Simplifying quantum logic using higher-dimensional Hilbert spaces | Nature Physics | Paper | Research | 10.1038/nphys1150 | arXiv:0804.0272 | https://arxiv.org/abs/0804.0272v1 | arXiv title: "Quantum computing using shortcuts through higher dimensions"; published online 2008, volume 2009; Figure 1 |
| fein-2019-superposition | Fein et al. | 2019 | Quantum superposition of molecules beyond 25 kDa | Nature Physics | Paper | Research | 10.1038/s41567-019-0663-9 | - | https://pub.math.leidenuniv.nl/~gillrd/Peking/Files/two-slit_expt.pdf#page=3 | Figure 2 |
| pedalino-2026-interferometry | Pedalino et al. | 2026 | Probing quantum mechanics with nanoparticle matter-wave interferometry | Nature | Paper | Research | 10.1038/s41586-025-09917-9 | arXiv:2507.21211 | https://arxiv.org/abs/2507.21211v1 | arXiv title: "Probing quantum mechanics using nanoparticle Schrödinger cats"; Figure 2 |
| bassi-2003-dynamical | Bassi and Ghirardi | 2003 | Dynamical reduction models | Physics Reports | Review | Research | 10.1016/S0370-1573(03)00103-0 | arXiv:quant-ph/0302164 | https://arxiv.org/abs/quant-ph/0302164v2 | Section 6, GRW localization |
| barnett-2008-discrimination | Barnett and Croke | 2008 | Quantum state discrimination | arXiv | Review | Graduate | - | arXiv:0810.1970 | https://arxiv.org/abs/0810.1970 | Equations 37–40; published review 2009 |
| sun-2026-complementarity | Sun et al. | 2026 | Trace-distance-based complementarity relations in a multipath interferometer | arXiv | Preprint | Research | - | arXiv:2609.24074 | https://arxiv.org/abs/2609.24074v1 | §I, two-path case p. 11, §IV |
| strzalka-2026-dephasing | Strzałka et al. | 2026 | Qubit-environment entanglement in pure dephasing dynamics for mixed initial states | arXiv | Preprint | Research | - | arXiv:2610.36936 | https://arxiv.org/abs/2610.36936v1 | Sections III–IV and VI |
| zurek-2003-decoherence | Zurek | 2003 | Decoherence, einselection, and the quantum origins of the classical | Reviews of Modern Physics | Review | Graduate | - | arXiv:quant-ph/0105127 | https://arxiv.org/abs/quant-ph/0105127 | Review of decoherence |
| fuchs-2014-qbism | Fuchs, Mermin and Schack | 2014 | An Introduction to QBism with an Application to the Locality of Quantum Mechanics | American Journal of Physics | Paper | Research | - | arXiv:1311.5253 | https://arxiv.org/abs/1311.5253v1 | QBism authors’ own formulation pp. 1–2 |
| dvorak-2025-uncertainty | Dvorak et al. | 2025 | Tight qubit uncertainty relations studied through weak values in neutron interferometry | Physical Review Research | Paper | Research | - | arXiv:2505.22221 | https://arxiv.org/abs/2505.22221 | §III, neutron interferometry and separate error definitions |
| everett-1957-relative | Everett | 1957 | Relative State Formulation of Quantum Mechanics | Reviews of Modern Physics | Paper | Research | - | - | https://www.informationphilosopher.com/solutions/scientists/everett/Relative_State.pdf#page=7 | Original scan, relative records and squared-amplitude measure |
| hoeffding-1963-bounds | Hoeffding | 1963 | Probability inequalities for sums of bounded random variables | Journal of the American Statistical Association | Paper | Research | - | - | https://www.cs.rpi.edu/academics/courses/spring06/random/hoefding.pdf#page=4 | Independent bounded-variable tail bound |
| nist-2022-codata | CODATA | 2022 | Recommended values of the fundamental physical constants | NIST | Reference | University | - | - | https://physics.nist.gov/cuu/pdf/all.pdf#page=2 | Electron moment p. 2; proton moment p. 3 (signed) |
| pan-2000-ghz | Pan et al. | 2000 | Experimental test of quantum nonlocality in three-photon Greenberger–Horne–Zeilinger entanglement | Nature | Paper | Research | - | - | https://web.physics.ucsb.edu/~quopt/ghz.pdf#page=4 | Postselected fourfold experiment, measured visibility and limitations |
| bohm-1952-hidden | Bohm | 1952 | A suggested interpretation of the quantum theory in terms of hidden variables. I | Physical Review | Paper | Research | - | - | https://cqi.inf.usi.ch/qic/bohm1.pdf#page=5 | Eq. 5, 7 and explicit assumptions for empirical equivalence |
| greenberger-1990-bell | Greenberger, Horne, Shimony and Zeilinger | 1990 | Bell’s theorem without inequalities | American Journal of Physics | Paper | Research | - | - | https://isy.gitlab-pages.liu.se/icg/phd-courses/quantum_foundations/assignments/Greenberger1990.pdf#page=6 | Original scanned article, PDF pp. 4–7 |
| osborne-2006-monogamy | Osborne and Verstraete | 2006 | General Monogamy Inequality for Bipartite Qubit Entanglement | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.96.220503 | arXiv:quant-ph/0502176 | https://arxiv.org/abs/quant-ph/0502176v5 | General qubit monogamy; 2005 preprint, 2006 journal |
| nayak-2026-bounded-tomography | Nayak and Zhou | 2026 | Optimal Low-Rank Quantum State Tomography with Bounded-Sample Joint Measurements | arXiv | Preprint | Research | - | arXiv:2609.10514 | https://arxiv.org/abs/2609.10514v1 | Theorems 1.1–1.2, rank and joint-copy bounds |
| chen-2026-channel-tomography | Chen and Oufkir | 2026 | Quantum channel tomography: optimal bounds in the near-boundary regime | arXiv | Preprint | Research | - | arXiv:2611.03639 | https://arxiv.org/abs/2611.03639v1 | Theorems 1.2 and 1.4, near-boundary regime |
| zambrano-2026-noniid | Zambrano | 2026 | Quantum tomography for non-iid sources | arXiv | Preprint | Research | - | arXiv:2602.22057 | https://arxiv.org/abs/2602.22057v1 | Theorem 1, conditional time-averaged state |
| horodecki-1996-ppt | Horodecki, Horodecki and Horodecki | 1996 | Separability of mixed states: necessary and sufficient conditions | Physics Letters A | Paper | Research | 10.1016/S0375-9601(96)00706-2 | arXiv:quant-ph/9605038 | https://arxiv.org/abs/quant-ph/9605038v2 | Theorem 3 |
| horodecki-1997-ppt-entangled | Horodecki | 1997 | Separability criterion and inseparable mixed states with positive partial transposition | Physics Letters A | Paper | Research | 10.1016/S0375-9601(97)00416-7 | arXiv:quant-ph/9703004 | https://arxiv.org/abs/quant-ph/9703004v2 | 2×4 PPT entangled construction, pp. 10–12 |
| bennett-1996-concentration | Bennett, Bernstein, Popescu and Schumacher | 1996 | Concentrating partial entanglement by local operations | Physical Review A | Paper | Research | 10.1103/PhysRevA.53.2046 | arXiv:quant-ph/9511030 | https://arxiv.org/abs/quant-ph/9511030v1 | Concentration and dilution; preprint 1995 |
| woronowicz-1976-lowdim | Woronowicz | 1976 | Positive maps of low dimensional matrix algebras | Reports on Mathematical Physics | Paper | Research | 10.1016/0034-4877(76)90038-0 | - | https://users.fuw.edu.pl/~slworono/PDF-y/Marsylia/Lowdim.pdf#page=8 | Author’s 1975 preprint, §3, rank-one residuals |
| vidal-1999-single-copy | Vidal | 1999 | Entanglement of pure states for a single copy | arXiv | Paper | Research | - | arXiv:quant-ph/9902033 | https://arxiv.org/abs/quant-ph/9902033v2 | Optimal probability for a pure-state conversion |
| ou-2006-higher-monogamy | Ou | 2006 | Violation of monogamy inequality for higher-dimensional objects | arXiv | Paper | Research | - | arXiv:quant-ph/0612127 | https://arxiv.org/abs/quant-ph/0612127v3 | Qutrit counterexample |
| verstraete-2002-fidelity | Verstraete and Verschelde | 2002 | On the fidelity of mixed states of two qubits | arXiv | Paper | Research | - | arXiv:quant-ph/0203073 | https://arxiv.org/abs/quant-ph/0203073v2 | Rank-two reduction used in monogamy proof |
| weir-2018-trine | Weir et al. | 2018 | Optimal measurement strategies for the trine states with arbitrary prior probabilities | arXiv | Paper | Research | - | arXiv:1803.03590 | https://arxiv.org/abs/1803.03590v1 | Trine discrimination |
| weiner-2026-profiles | Weiner | 2026 | Classical, quantum, and general probabilistic state-discrimination profiles | arXiv | Preprint | Research | - | arXiv:2609.17920 | https://arxiv.org/abs/2609.17920v1 | Section 6.2, trine |
| schmid-2018-correlations | Schmid, Ried and Spekkens | 2018 | Why initial system-environment correlations do not imply the failure of complete positivity: a causal perspective | arXiv | Paper | Research | - | arXiv:1806.02381 | https://arxiv.org/abs/1806.02381v3 | Causal interpretation of initial system-environment correlations |
| stinespring-1955-positive | Stinespring | 1955 | Positive functions on C*-algebras | Proceedings of the American Mathematical Society | Paper | Research | 10.1090/S0002-9939-1955-0069403-4 | - | https://community.ams.org/journals/proc/1955-006-02/S0002-9939-1955-0069403-4/S0002-9939-1955-0069403-4.pdf#page=2 | Theorem 1 |
| choi-1975-cp | Choi | 1975 | Completely positive linear maps on complex matrices | Linear Algebra and its Applications | Paper | Research | 10.1016/0024-3795(75)90075-0 | - | https://core.ac.uk/download/pdf/82789302.pdf#page=2 | Theorems 1–2 |
| uhlmann-1976-transition | Uhlmann | 1976 | The “transition probability” in the state space of a ∗-algebra | Reports on Mathematical Physics | Paper | Research | 10.1016/0034-4877(76)90060-4 | - | https://www.physik.uni-leipzig.de/~uhlmann/PDF/Uh76a.pdf#page=1 | Equation 1, squared convention |
| gurvits-2003-separability | Gurvits | 2003 | Classical deterministic complexity of Edmonds’ problem and Quantum Entanglement | arXiv | Paper | Research | - | arXiv:quant-ph/0303055 | https://arxiv.org/abs/quant-ph/0303055v1 | Section 6, rational weak-membership complexity, not a fixed-dimensional PPT runtime |

| jansen-2007-adiabatic | Jansen, Ruskai and Seiler | 2007 | Bounds for the adiabatic approximation with applications to quantum computation | Journal of Mathematical Physics | Paper | Research | 10.1063/1.2798382 | arXiv:quant-ph/0603175 | https://arxiv.org/abs/quant-ph/0603175 | Theorems 3–4 |
| simon-1997-power | Simon | 1997 | On the Power of Quantum Computation | SIAM Journal on Computing | Paper | Research | 10.1137/S0097539796298637 | - | https://www.cs.miami.edu/home/burt/learning/csc595.251/s0097539796298637.pdf#page=6 | Theorem 3.2 and §3.2 |
| shor-1997-algorithms | Shor | 1997 | Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer | SIAM Journal on Computing | Paper | Research | 10.1137/S0097539795293172 | arXiv:quant-ph/9508027 | https://arxiv.org/abs/quant-ph/9508027 | Sections 4–6; first arXiv version 1995 |
| ettinger-1999-hsp | Ettinger, Høyer and Knill | 1999 | Hidden Subgroup States are Almost Orthogonal | arXiv | Preprint | Research | - | arXiv:quant-ph/9901034 | https://arxiv.org/abs/quant-ph/9901034 | Theorem 1, bounded-error query complexity |
| hallgren-2007-pell | Hallgren | 2007 | Polynomial-Time Quantum Algorithms for Pell’s Equation and the Principal Ideal Problem | Journal of the ACM | Paper | Research | 10.1145/1206035.1206039 | - | https://public.csusm.edu/ssharif/crypto/Hallgren-Pell.pdf#page=12 | Theorems 1–3 and Corollary 5.1 |
| eisentrager-2014-units | Eisenträger, Hallgren, Kitaev and Song | 2014 | A quantum algorithm for computing the unit group of an arbitrary degree number field | Proceedings of the forty-sixth annual ACM symposium on Theory of computing | Paper | Research | 10.1145/2591796.2591860 | - | https://www.cse.psu.edu/~sjh26/units-stoc.pdf#page=1 | Theorems 1.2, 5.7, 6.1 |
| grover-1996-search | Grover | 1996 | A fast quantum mechanical algorithm for database search | Proceedings of the twenty-eighth annual ACM symposium on Theory of computing | Paper | Research | 10.1145/237814.237866 | arXiv:quant-ph/9605043 | https://arxiv.org/abs/quant-ph/9605043 | Original search algorithm |

| regev-2004-lattice | Regev | 2004 | Quantum Computation and Lattice Problems | SIAM Journal on Computing | Paper | Research | 10.1137/S0097539703440678 | arXiv:cs/0304005 | https://arxiv.org/abs/cs/0304005 | 2003 arXiv version |
| deutsch-jozsa-1992 | Deutsch and Jozsa | 1992 | Rapid solution of problems by quantum computation | Proceedings of the Royal Society of London A | Paper | Research | 10.1098/rspa.1992.0167 | - | https://www.isical.ac.in/~rcbose/internship/lectures2016/rt08deutschjozsa.pdf#page=3 | Original two-query method |
| castryck-2018-csidh | Castryck et al. | 2018 | CSIDH: An Efficient Post-Quantum Commutative Group Action | IACR ePrint | Paper | Research | - | - | https://pure.tue.nl/ws/portalfiles/portal/115703333/2018_383.pdf#page=21 | ePrint 2018/383, group action and attack model |

| deboer-2025-sunits | de Boer and Felderhoff | 2025 | Quantumly Computing S-unit Groups in Quantified Polynomial Time and Space | IACR ePrint | Preprint | Research | - | - | https://koendeboer.com/publication/quantumoracle/QuantumComputingSunits.pdf#page=3 | ePrint 2025/1825; revision 2026; Section 1 and Appendix G |

| bartlett-2002-gaussian | Bartlett, Sanders, Braunstein and Nemoto | 2002 | Efficient Classical Simulation of Continuous Variable Quantum Information Processes | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.88.097904 | arXiv:quant-ph/0109047 | https://arxiv.org/abs/quant-ph/0109047v2 | Theorem 2, Gaussian-state simulation |

| li-2026-spatial | Li | 2026 | Electrostatic Limits on Quantum Spatial Search | arXiv | Preprint | Research | - | arXiv:2610.23560 | https://arxiv.org/abs/2610.23560v1 | 16 October 2026; Theorem S3.2, two-dimensional torus |
| aharonov-1993-walk | Aharonov, Davidovich and Zagury | 1993 | Quantum random walks | Physical Review A | Paper | Research | 10.1103/PhysRevA.48.1687 | - | https://ldavid.if.ufrj.br/wp-content/uploads/Aharonov.pdf#page=1 | Original scanned article |
| szegedy-2004-walk | Szegedy | 2004 | Spectra of Quantized Walks and a $\sqrt{δε}$ rule | arXiv | Paper | Research | - | arXiv:quant-ph/0401053 | https://arxiv.org/abs/quant-ph/0401053 | Spectral theorem for two reflections |
| shi-2001-collision | Shi | 2001 | Quantum lower bounds for the collision and the element distinctness problems | arXiv | Preprint | Research | - | arXiv:quant-ph/0112086 | https://arxiv.org/abs/quant-ph/0112086 | Section 4; conference 2002 |
| kutin-2005-collision | Kutin | 2005 | Quantum Lower Bound for the Collision Problem with Small Range | Theory of Computing | Paper | Research | 10.4086/toc.2005.v001a002 | - | https://theoryofcomputing.org/articles/v001a002/v001a002.pdf#page=4 | Theorem 1.1 and Section 3 |
| carette-2016-triangle | Carette, Laurière and Magniez | 2016 | Extended Learning Graphs for Triangle Finding | arXiv | Paper | Research | - | arXiv:1609.07786 | https://arxiv.org/abs/1609.07786 | Journal version 2020; dense bound O(n^(5/4)) |
| kintali-2026-triangle | Kintali | 2026 | Quantum Triangle Finding via Triangle-Free Templates and Density-Sensitive Search | Author preprint | Preprint | Research | - | - | https://shivakintali.github.io/papers/Quantum-Triangle.pdf#page=2 | 20 September 2026; subpolynomial improvement, query model |
| berry-2015-taylor | Berry et al. | 2015 | Simulating Hamiltonian dynamics with a truncated Taylor series | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.114.090502 | arXiv:1412.4687 | https://arxiv.org/abs/1412.4687 | Equations 1–15, truncated Taylor series and robust amplitude amplification |
| farhi-2008-nand | Farhi, Goldstone and Gutmann | 2007 | A Quantum Algorithm for the Hamiltonian NAND Tree | arXiv | Paper | Research | - | arXiv:quant-ph/0702144 | https://arxiv.org/abs/quant-ph/0702144 | Journal version 2008; balanced tree scattering |
| feynman-1982-simulation | Feynman | 1982 | Simulating Physics with Computers | International Journal of Theoretical Physics | Paper | Research | 10.1007/BF02650179 | - | https://www.ccsl.carleton.ca/~saran/other-papers/Feynman_SimulatingPhysicsWithComputers.pdf#page=8 | Original local quantum simulation proposal |
| martyn-2021-unification | Martyn et al. | 2021 | Grand Unification of Quantum Algorithms | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.2.040203 | arXiv:2105.02859 | https://arxiv.org/abs/2105.02859 | - |
| motlagh-2024-gqsp | Motlagh and Wiebe | 2024 | Generalized Quantum Signal Processing | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.5.020368 | arXiv:2308.01501 | https://arxiv.org/abs/2308.01501 | - |
| caesura-2025-chemistry | Caesura et al. | 2025 | Faster quantum chemistry simulations on a quantum computer with improved tensor factorization and active volume compilation | arXiv | Paper | Research | - | arXiv:2501.06165 | https://arxiv.org/abs/2501.06165v3 | 2026 revision |
| kroell-2026-cat | Kroell et al. | 2026 | Ground-state energy estimation compiled on cat qubits: 6 808 qubits for FeMoco-54 in 23.6 hours | arXiv | Paper | Research | - | arXiv:2610.37840 | https://arxiv.org/abs/2610.37840v2 | November 2026 revision, preprint |
| zhai-2026-femoco | Zhai et al. | 2026 | Classical quantum chemical solution of the FeMo-cofactor model to chemical accuracy and its implications | Science Advances | Paper | Research | 10.1126/sciadv.aeg7106 | arXiv:2601.04621 | https://arxiv.org/abs/2601.04621v2 | arXiv title: "Classical computational simulation of the FeMo-cofactor model to chemical accuracy and its implications" |
| wecker-2015-correlated | Wecker et al. | 2015 | Solving strongly correlated electron models on a quantum computer | arXiv | Paper | Research | - | arXiv:1506.05135 | https://arxiv.org/abs/1506.05135 | - |
| martinez-2016-lattice | Martinez et al. | 2016 | Real-time dynamics of lattice gauge theories with a few-qubit quantum computer | Nature | Paper | Research | - | arXiv:1605.04570 | https://arxiv.org/abs/1605.04570 | - |
| bravo-prieto-2026-optimal | Bravo-Prieto, Harrow and Kothari | 2026 | An Optimal Quantum Linear Systems Algorithm | arXiv | Paper | Research | - | arXiv:2609.35660 | https://arxiv.org/abs/2609.35660 | September 2026 preprint |
| shin-2026-learning | Shin, Lee and Oh | 2026 | Heisenberg-Limited Hamiltonian Learning Without Short-Time Control | PRX Quantum | Paper | Research | 10.1103/kjvf-jgqj | arXiv:2604.27838 | https://arxiv.org/abs/2604.27838 | - |
| liu-2026-correction | Liu et al. | 2026 | Correction to Supporting Information for Liu et al., Efficient quantum algorithm for dissipative nonlinear differential equations | Proceedings of the National Academy of Sciences | Paper | Research | 10.1073/pnas.2615307123 | - | https://pmc.ncbi.nlm.nih.gov/articles/PMC13213974/ | Corrigendum, May 2026 |
| lin-2022-early-ft | Lin and Tong | 2022 | Heisenberg-Limited Ground-State Energy Estimation for Early Fault-Tolerant Quantum Computers | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.3.010318 | arXiv:2102.11340 | https://arxiv.org/abs/2102.11340 | - |
| ding-2023-qcels | Ding and Lin | 2023 | Even Shorter Quantum Circuit for Phase Estimation on Early Fault-Tolerant Quantum Computers with Applications to Ground-State Energy Estimation | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.4.020331 | arXiv:2211.11973 | https://arxiv.org/abs/2211.11973 | - |
| bravyi-2019-symmetry | Bravyi et al. | 2019 | Obstacles to State Preparation and Variational Optimization from Symmetry Protection | arXiv | Paper | Research | - | arXiv:1910.08980 | https://arxiv.org/abs/1910.08980 | - |
| hadfield-2019-alternating | Hadfield et al. | 2019 | From the Quantum Approximate Optimization Algorithm to a Quantum Alternating Operator Ansatz | Algorithms | Paper | Research | 10.3390/a12020034 | arXiv:1709.03489 | https://arxiv.org/abs/1709.03489 | - |

| peruzzo-2014-vqe | Peruzzo et al. | 2014 | A variational eigenvalue solver on a photonic quantum processor | Nature Communications | Paper | Research | 10.1038/ncomms5213 | arXiv:1304.3061 | https://arxiv.org/abs/1304.3061 | arXiv title: "A variational eigenvalue solver on a quantum processor"; Algorithms 1–2 and Fig. 1 |

| tilly-2022-vqe | Tilly et al. | 2022 | The Variational Quantum Eigensolver: A review of methods and best practices | Physics Reports | Paper | Research | 10.1016/j.physrep.2022.08.003 | arXiv:2111.05176 | https://arxiv.org/abs/2111.05176 | Section 5.1.2 |

| lloyd-2018-qgan | Lloyd and Weedbrook | 2018 | Quantum Generative Adversarial Learning | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.121.040502 | arXiv:1804.09139 | https://arxiv.org/abs/1804.09139 | - |

| amin-2018-qbm | Amin et al. | 2018 | Quantum Boltzmann Machine | Physical Review X | Paper | Research | 10.1103/PhysRevX.8.021050 | arXiv:1601.02036 | https://arxiv.org/abs/1601.02036 | - |

| benedetti-2019-generative | Benedetti et al. | 2019 | A generative modeling approach for benchmarking and training shallow quantum circuits | npj Quantum Information | Paper | Research | 10.1038/s41534-019-0157-8 | arXiv:1801.07686 | https://arxiv.org/abs/1801.07686 | - |

| kerenidis-2017-recommendation | Kerenidis and Prakash | 2017 | Quantum Recommendation Systems | LIPIcs, Volume 67, ITCS 2017 | Paper | Research | 10.4230/LIPIcs.ITCS.2017.49 | arXiv:1603.08675 | https://arxiv.org/abs/1603.08675 | Theorems 5.1–5.3 |

| aaronson-2018-shadow-tomography | Aaronson | 2018 | Shadow tomography of quantum states | Proceedings of the 50th Annual ACM SIGACT Symposium on Theory of Computing | Paper | Research | 10.1145/3188745.3188802 | arXiv:1711.01053 | https://arxiv.org/abs/1711.01053 | - |

| chen-2024-pauli | Chen, Gong and Ye | 2024 | Optimal Tradeoffs for Estimating Pauli Observables | 2024 IEEE 65th Annual Symposium on Foundations of Computer Science (FOCS) | Paper | Research | 10.1109/FOCS61266.2024.00072 | arXiv:2404.19105 | https://arxiv.org/abs/2404.19105 | Theorem 2 and Sections 6.2, 8.2.1 |

| romero-2017-ucc | Romero et al. | 2017 | Strategies for quantum computing molecular energies using the unitary coupled cluster ansatz | arXiv | Paper | Research | - | arXiv:1701.02691 | https://arxiv.org/abs/1701.02691 | Eqs. 20–21 |

| rosmanis-2026-dqi | Rosmanis | 2026 | A nearly linear-time Decoded Quantum Interferometry algorithm for the Optimal Polynomial Intersection problem | arXiv | Preprint | Research | - | arXiv:2601.15171 | https://arxiv.org/abs/2601.15171 | Preprint, Theorem 1.1 and Section 2.1 |

| gao-2023-games | Gao et al. | 2023 | Logarithmic-Regret Quantum Learning Algorithms for Zero-Sum Games | arXiv | Paper | Research | - | arXiv:2304.14197 | https://arxiv.org/abs/2304.14197 | Theorem 1.1 and Corollary 1.2 |

| tang-2021-qpca | Tang | 2021 | Quantum principal component analysis only achieves an exponential speedup because of its state preparation assumptions | Physical Review Letters | Paper | Research | 10.1103/PhysRevLett.127.060503 | arXiv:1811.00414 | https://arxiv.org/abs/1811.00414 | - |

| gao-2024-xeb | Gao et al. | 2024 | Limitations of Linear Cross-Entropy as a Measure for Quantum Advantage | PRX Quantum | Paper | Research | 10.1103/PRXQuantum.5.010334 | arXiv:2112.01657 | https://arxiv.org/abs/2112.01657 | - |

| bouland-2026-boson | Bouland et al. | 2026 | Complexity-Theoretic Foundations of BosonSampling with a Linear Number of Modes | Physical Review X | Paper | Research | 10.1103/xc7b-sjm5 | arXiv:2312.00286 | https://arxiv.org/abs/2312.00286 | - |

| rajakumar-2025-iqp | Rajakumar, Watson and Liu | 2025 | Polynomial-Time Classical Simulation of Noisy IQP Circuits with Constant Depth | Proceedings of the 2025 Annual ACM-SIAM Symposium on Discrete Algorithms (SODA) | Paper | Research | 10.1137/1.9781611978322.30 | arXiv:2403.14607 | https://arxiv.org/abs/2403.14607 | - |

| quesada-2018-torontonian | Quesada, Arrazola and Killoran | 2018 | Gaussian boson sampling using threshold detectors | Physical Review A | Paper | Research | 10.1103/PhysRevA.98.062322 | arXiv:1807.01639 | https://arxiv.org/abs/1807.01639 | - |

| clifford-2024-boson | Clifford and Clifford | 2024 | Faster classical boson sampling | Physica Scripta | Paper | Research | 10.1088/1402-4896/ad4688 | arXiv:2005.04214 | https://arxiv.org/abs/2005.04214 | - |

| shen-2026-bucket | Shen et al. | 2026 | A bucket-brigade quantum random access memory | Nature Physics | Paper | Research | 10.1038/s41567-026-03218-2 | arXiv:2506.16682 | https://arxiv.org/abs/2506.16682 | arXiv title: "Experimental realization of the bucket-brigade quantum random access memory" |

| cesa-2026-qram | Cesa, Bernien and Pichler | 2026 | Resource-state quantum RAM for fast and error-correctable queries | Nature Communications | Paper | Research | 10.1038/s41467-026-73275-x | arXiv:2503.19172 | https://arxiv.org/abs/2503.19172 | - |

| fortnow-1999-quantum | Fortnow and Rogers | 1999 | Complexity limitations on quantum computation | Journal of Computer and System Sciences | Paper | Research | 10.1006/jcss.1999.1651 | arXiv:cs/9811023 | https://arxiv.org/abs/cs/9811023 | - |

| woerner-2019-risk | Woerner and Egger | 2019 | Quantum risk analysis | npj Quantum Information | Paper | Research | 10.1038/s41534-019-0130-6 | arXiv:1806.06893 | https://arxiv.org/abs/1806.06893 | - |

| rebentrost-2018-option | Rebentrost, Gupt and Bromley | 2018 | Quantum computational finance: Monte Carlo pricing of financial derivatives | Physical Review A | Paper | Research | 10.1103/PhysRevA.98.022321 | arXiv:1805.00109 | https://arxiv.org/abs/1805.00109 | - |

| montanaro-2016-overview | Montanaro | 2016 | Quantum algorithms: an overview | npj Quantum Information | Paper | Research | 10.1038/npjqi.2015.23 | arXiv:1511.04206 | https://arxiv.org/abs/1511.04206 | - |

| kuperberg-2015-jones | Kuperberg | 2015 | How Hard Is It to Approximate the Jones Polynomial? | Theory of Computing | Paper | Research | 10.4086/toc.2015.v011a006 | arXiv:0908.0512 | https://arxiv.org/abs/0908.0512 | - |

| laakkonen-2026-jones | Laakkonen et al. | 2026 | End-to-End Quantum Algorithms for the Jones Polynomial | PRX Quantum | Paper | Research | 10.1103/jgv8-l3j1 | arXiv:2503.05625 | https://arxiv.org/abs/2503.05625 | First arXiv version 2025; PRX Quantum 7, 020355 (2026) |

| stamatopoulos-2024-qsp | Stamatopoulos and Zeng | 2024 | Derivative Pricing using Quantum Signal Processing | Quantum | Paper | Research | 10.22331/q-2024-04-30-1322 | arXiv:2307.14310 | https://arxiv.org/abs/2307.14310 | Section 6 and Table 1 |
| lubotzky-1988-ramanujan | Lubotzky, Phillips and Sarnak | 1988 | Ramanujan graphs | Combinatorica | Paper | Research | 10.1007/BF02126799 | - | https://math.huji.ac.il/~alexlub/PAPERS/ramanujan%20graphs/ramanujanGraphs.pdf#page=9 | Theorem 4.1 and Eq. (1.5), proof dependency for qLDPC |
| cleve-2016-design | Cleve et al. | 2015 | Near-linear constructions of exact unitary 2-designs | arXiv | Paper | Research | - | arXiv:1501.04592 | https://arxiv.org/abs/1501.04592v3 | QIC 16 (2016), Secs. 4 and 6, proof dependency for mitigation limits |


## Learn more

| stop | key | Part | Link |
|---|---|---|---|
| binary | kirk-2023-contemporary | Section 4.3, Converting with Base Systems | https://openstax.org/books/contemporary-mathematics/pages/4-3-converting-with-base-systems |
| binary | watrous-2025-understanding | The Bernstein-Vazirani problem | https://arxiv.org/pdf/2507.11536v1#page=148 |
| powers-and-logs | abramson-2021-precalc | Section 4.3, Logarithmic Functions | https://openstax.org/books/precalculus-2e/pages/4-3-logarithmic-functions |
| powers-and-logs | abramson-2021-precalc | Section 4.5, Logarithmic Properties | https://openstax.org/books/precalculus-2e/pages/4-5-logarithmic-properties |
| powers-and-logs | lehman-2015-mcs | Section 14.2, Counting Sequences | https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_textbook.pdf#page=561 |
| probability | illowsky-2023-stats | Section 3.1, Terminology | https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology |
| probability | illowsky-2023-stats | Section 3.2, Independent and Mutually Exclusive Events | https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events |
| probability | illowsky-2023-stats | Section 4.2, Mean or Expected Value and Standard Deviation | https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation |
| stochastic-matrices | watrous-2025-understanding | Probabilistic operations and stochastic matrices | https://arxiv.org/pdf/2507.11536v1#page=16 |
| stochastic-matrices | aaronson-2018-qclec | Section 2.1, Linear Algebra Approach to Probability Theory | https://www.scottaaronson.com/qclec.pdf#page=15 |
| trigonometry | abramson-2021-precalc | Section 5.1, Angles | https://openstax.org/books/precalculus-2e/pages/5-1-angles |
| trigonometry | abramson-2021-precalc | Section 5.2, Unit Circle: Sine and Cosine Functions | https://openstax.org/books/precalculus-2e/pages/5-2-unit-circle-sine-and-cosine-functions |
| trigonometry | abramson-2021-precalc | Section 7.3, Double-Angle, Half-Angle, and Reduction Formulas | https://openstax.org/books/precalculus-2e/pages/7-3-double-angle-half-angle-and-reduction-formulas |
| complex-numbers | abramson-2021-precalc | Section 3.1, Complex Numbers | https://openstax.org/books/precalculus-2e/pages/3-1-complex-numbers |
| complex-numbers | abramson-2021-precalc | Section 8.5, Polar Form of Complex Numbers | https://openstax.org/books/precalculus-2e/pages/8-5-polar-form-of-complex-numbers |
| euler-formula | abramson-2021-precalc | Section 8.5, Polar Form of Complex Numbers | https://openstax.org/books/precalculus-2e/pages/8-5-polar-form-of-complex-numbers |
| euler-formula | aaronson-2018-qclec | Section 3.2, Equation (3.4) (Euler's equation) | https://www.scottaaronson.com/qclec.pdf#page=22 |
| roots-of-unity | dewolf-notes | Section 4.1, The classical discrete Fourier transform | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=41 |
| roots-of-unity | aaronson-2018-qclec | Section 20.1, Quantum Fourier Transform | https://www.scottaaronson.com/qclec.pdf#page=159 |
| vectors | strang-2016-calculus | Calculus Volume 3, Section 2.1, Vectors in the Plane | https://openstax.org/books/calculus-volume-3/pages/2-1-vectors-in-the-plane |
| vectors | strang-2016-calculus | Calculus Volume 3, Section 2.2, Vectors in Three Dimensions | https://openstax.org/books/calculus-volume-3/pages/2-2-vectors-in-three-dimensions |
| vectors | dewolf-notes | Appendix A.1, Vector spaces | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=205 |
| vector-spaces | zwiebach-2013-805 | Linear Algebra notes, Section 1, Vector spaces and dimensionality | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=1 |
| vector-spaces | dewolf-notes | Appendix A.1, Vector spaces | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=205 |
| dirac-notation | watrous-2025-understanding | Classical states and probability vectors | https://arxiv.org/pdf/2507.11536v1#page=10 |
| dirac-notation | aaronson-2018-qclec | Section 3.1, Quantum States and The Ket Notation | https://www.scottaaronson.com/qclec.pdf#page=19 |
| dirac-notation | dewolf-notes | Appendix A.10, Dirac notation | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=210 |
| inner-product | watrous-2025-understanding | Inner products | https://arxiv.org/pdf/2507.11536v1#page=79 |
| inner-product | zwiebach-2013-805 | Linear Algebra notes, Section 4, Inner products | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=14 |
| inner-product | dewolf-notes | Appendix A.3, Inner product and norms for vectors | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=206 |
| outer-product | zwiebach-2013-805 | Bra-ket notes, Section 2.1, Projection Operators | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/4de6d044fa9d7e5b8998c5f8ca984a42_MIT8_05F13_Chap_04.pdf#page=6 |
| outer-product | dewolf-notes | Appendix A.10, Dirac notation | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=210 |
| matrices | abramson-2021-precalc | Section 9.5, Matrices and Matrix Operations | https://openstax.org/books/precalculus-2e/pages/9-5-matrices-and-matrix-operations |
| matrices | abramson-2021-precalc | Section 9.7, Solving Systems with Inverses | https://openstax.org/books/precalculus-2e/pages/9-7-solving-systems-with-inverses |
| matrices | dewolf-notes | Appendix A.2, Matrices | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=205 |
| linear-maps | zwiebach-2013-805 | Linear Algebra notes, Section 2, Changing basis | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=9 |
| linear-maps | zwiebach-2013-805 | Linear Algebra notes, Section 2, Linear operators and matrices | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=5 |
| conjugate-transpose | zwiebach-2013-805 | Bra-ket notes, Section 2.2, Adjoint of a linear operator | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/4de6d044fa9d7e5b8998c5f8ca984a42_MIT8_05F13_Chap_04.pdf#page=8 |
| conjugate-transpose | zwiebach-2013-805 | Linear Algebra notes, Section 6, Linear functionals and adjoint operators | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=20 |
| conjugate-transpose | dewolf-notes | Appendix A.2, Matrices | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=205 |
| eigen | zwiebach-2013-805 | Linear Algebra notes, Section 3, Eigenvalues and eigenvectors | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=11 |
| eigen | dewolf-notes | Appendix A.5, Diagonalization and singular values | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=207 |
| unitary-matrices | dewolf-notes | Appendix A.4, Unitary matrices | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=206 |
| unitary-matrices | watrous-2025-understanding | Unitary operations | https://arxiv.org/pdf/2507.11536v1#page=24 |
| unitary-matrices | zwiebach-2013-805 | Linear Algebra notes, Section 7, Hermitian and Unitary operators | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=24 |
| hermitian-matrices | zwiebach-2013-805 | Linear Algebra notes, Section 7, Hermitian and Unitary operators | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=24 |
| hermitian-matrices | dewolf-notes | Appendix A.5, Diagonalization and singular values | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=207 |
| projectors | watrous-2025-understanding | Projection matrices | https://arxiv.org/pdf/2507.11536v1#page=85 |
| projectors | zwiebach-2013-805 | Linear Algebra notes, Section 5, Orthonormal basis and orthogonal projectors | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=18 |
| projectors | zwiebach-2013-805 | Bra-ket notes, Section 2.1, Projection Operators | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/4de6d044fa9d7e5b8998c5f8ca984a42_MIT8_05F13_Chap_04.pdf#page=6 |
| spectral-theorem | watrous-2025-understanding | Spectral theorem | https://arxiv.org/pdf/2507.11536v1#page=191 |
| spectral-theorem | zwiebach-2013-805 | Uncertainty notes, Section 6, The Spectral Theorem | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/005979fa741c3ea2e0430456b70caf93_MIT8_05F13_Chap_05.pdf#page=12 |
| spectral-theorem | dewolf-notes | Appendix A.5, Diagonalization and singular values | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=207 |
| matrix-functions | aaronson-2018-qclec | Section 25.2.1, Matrix Exponentiation | https://www.scottaaronson.com/qclec.pdf#page=209 |
| matrix-functions | zwiebach-2013-805 | Quantum Dynamics notes, Section 2.3, Calculation of the unitary time evolution operator | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/79a8091ef4f18d8e3ff76a097e8db33c_MIT8_05F13_Chap_06.pdf#page=15 |
| commutators | wilde-qit | Section 3.3.2, Commutators and Anticommutators | https://arxiv.org/pdf/1106.1445v8#page=81 |
| commutators | zwiebach-2013-805 | Spin notes, Section 3, Properties of Pauli matrices and index notation | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/a56c316e4ec548d8bd0a554fac9a74e8_MIT8_05F13_Chap_02.pdf#page=12 |
| commutators | zwiebach-2013-805 | Uncertainty notes, Section 7, Simultaneous Diagonalization of Hermitian Operators | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/005979fa741c3ea2e0430456b70caf93_MIT8_05F13_Chap_05.pdf#page=16 |
| trace | dewolf-notes | Appendix A.7, Trace | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=209 |
| trace | zwiebach-2013-805 | Linear Algebra notes, Section 2, Changing basis (the trace is basis independent) | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=9 |
| trace | watrous-2025-understanding | The trace of a matrix | https://arxiv.org/pdf/2507.11536v1#page=263 |
| tensor-product | watrous-2025-understanding | Tensor products of vectors | https://arxiv.org/pdf/2507.11536v1#page=37 |
| tensor-product | dewolf-notes | Appendix A.6, Tensor products | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=208 |
| tensor-product | zwiebach-2013-805 | Tensor product notes, Section 1, Introduction to the Tensor Product | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/ffe665c0cba2eae19a83e88dec42925c_MIT8_05F13_Chap_08.pdf#page=1 |
| positive-matrices | watrous-2025-understanding | Positive semidefinite matrices | https://arxiv.org/pdf/2507.11536v1#page=263 |
| positive-matrices | watrous-tqi | Section 1.1.2, Positive semidefinite operators | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=25 |
| svd-polar | watrous-tqi | Section 1.1.3, The singular value theorem | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=36 |
| svd-polar | watrous-tqi | Section 1.1.3, Polar decompositions | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=38 |
| svd-polar | dewolf-notes | Appendix A.5, Diagonalization and singular values | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=207 |
| matrix-norms | watrous-tqi | Section 1.1.3, Norms of operators | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=39 |
| matrix-norms | wilde-qit | Section 9.1.1, Trace Norm | https://arxiv.org/pdf/1106.1445v8#page=250 |
| matrix-norms | wilde-qit | Section 9.1.3, Trace Distance as a Probability Difference | https://arxiv.org/pdf/1106.1445v8#page=254 |
| spherical-coordinates | strang-2016-calculus | Calculus Volume 3, Section 2.7, Cylindrical and Spherical Coordinates | https://openstax.org/books/calculus-volume-3/pages/2-7-cylindrical-and-spherical-coordinates |
| spherical-coordinates | watrous-2025-understanding | Qubit states as points on a sphere | https://arxiv.org/pdf/2507.11536v1#page=275 |
| su2 | wilde-qit | Section 3.3.5, Rotation Operators | https://arxiv.org/pdf/1106.1445v8#page=83 |
| su2 | aaronson-2018-qclec | Section 7.1.1, Quantum Gates in the Bloch Sphere Representation | https://www.scottaaronson.com/qclec.pdf#page=54 |
| su2 | branson-2003-quantum | Derive Spin 1/2 Rotation Matrices | https://quantummechanics.ucsd.edu/ph130a/130_notes/node279.html |
| modular-arithmetic | lehman-2015-mcs | Section 8.6, Modular Arithmetic | https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_textbook.pdf#page=272 |
| modular-arithmetic | lehman-2015-mcs | Section 8.2, The Greatest Common Divisor (Euclid's algorithm) | https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_textbook.pdf#page=257 |
| modular-arithmetic | watrous-2025-understanding | Some basic number theory | https://arxiv.org/pdf/2507.11536v1#page=222 |
| groups | dewolf-notes | Section 6.1.1, Group theory reminder | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=57 |
| groups | dewolf-notes | Section 20.1, Stabilizer states (Pauli group) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=185 |
| gf2 | watrous-2025-understanding | Classical post-processing | https://arxiv.org/pdf/2507.11536v1#page=158 |
| gf2 | dewolf-notes | Section 3.2, The quantum algorithm (Simon) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=35 |
| gf2 | aaronson-2004-stabilizer | Section III, Tableau algorithm (rowsum) | https://arxiv.org/pdf/quant-ph/0406196v5#page=4 |
| continued-fractions | dewolf-notes | Section 5.4, Continued fractions | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=53 |
| continued-fractions | aaronson-2018-qclec | Section 21.1, Continued Fraction Algorithm | https://www.scottaaronson.com/qclec.pdf#page=170 |
| continued-fractions | lynn-continued-fractions | Convergence, Bounds (Legendre’s theorem) | https://crypto.stanford.edu/pbc/notes/contfrac/converge.html |
| discrete-fourier | dewolf-notes | Section 4.1, The classical discrete Fourier transform | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=41 |
| discrete-fourier | dewolf-notes | Section 4.2, The Fast Fourier Transform | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=42 |
| discrete-fourier | aaronson-2018-qclec | Section 20.1, Quantum Fourier Transform | https://www.scottaaronson.com/qclec.pdf#page=159 |
| big-o | watrous-2025-understanding | Asymptotic notation | https://arxiv.org/pdf/2507.11536v1#page=177 |
| big-o | watrous-2025-understanding | Polynomial versus exponential cost | https://arxiv.org/pdf/2507.11536v1#page=180 |
| big-o | lehman-2015-mcs | Section 13.7, Asymptotic Notation | https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_textbook.pdf#page=537 |
| derivatives | strang-2016-calculus | Calculus Volume 1, Section 3.1, Defining the Derivative | https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative |
| derivatives | strang-2016-calculus | Calculus Volume 3, Section 4.6, Directional Derivatives and the Gradient | https://openstax.org/books/calculus-volume-3/pages/4-6-directional-derivatives-and-the-gradient |
| calculus-odes | strang-2016-calculus | Calculus Volume 2, Section 4.1, Basics of Differential Equations | https://openstax.org/books/calculus-volume-2/pages/4-1-basics-of-differential-equations |
| calculus-odes | zwiebach-2013-805 | Quantum Dynamics notes, Section 2.2, Deriving the Schrödinger equation | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/79a8091ef4f18d8e3ff76a097e8db33c_MIT8_05F13_Chap_06.pdf#page=12 |
| calculus-odes | aaronson-2018-qclec | Section 25.2, Hamiltonians | https://www.scottaaronson.com/qclec.pdf#page=208 |
| numerical-optimization | strang-2016-calculus | Calculus Volume 3, Section 4.7, Maxima/Minima Problems | https://openstax.org/books/calculus-volume-3/pages/4-7-maxima-minima-problems |
| numerical-optimization | dewolf-notes | Section 19.4.1, Variational quantum algorithms | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=181 |
| statistics | illowsky-2023-stats | Section 7.1, The Central Limit Theorem for Sample Means | https://openstax.org/books/introductory-statistics-2e/pages/7-1-the-central-limit-theorem-for-sample-means-averages |
| statistics | illowsky-2023-stats | Section 8.3, A Population Proportion | https://openstax.org/books/introductory-statistics-2e/pages/8-3-a-population-proportion |
| statistics | brown-2001-binomial | Section 4.2.1, The Clopper-Pearson interval | https://www.math.kth.se/matstat/gru/sf1901/S/binomial_estimation.pdf#page=13 |
| probabilistic-bits | watrous-2025-understanding | Classical states and probability vectors | https://arxiv.org/pdf/2507.11536v1#page=10 |
| probabilistic-bits | aaronson-2018-qclec | Section 2.1, Linear Algebra Approach to Probability Theory | https://www.scottaaronson.com/qclec.pdf#page=15 |
| double-slit | ling-2016-up3 | Section 4.3, Double-Slit Diffraction, Example 4.4 | https://openstax.org/books/university-physics-volume-3/pages/4-3-double-slit-diffraction |
| double-slit | tonomura-1989-single | Figure 5, Buildup of the electron interference pattern | https://kapitza.ras.ru/~glazkov/students/hitachi_experiment.pdf#page=5 |
| double-slit | bach-2013-double | Sections 2–3, Figs. 2–3 | https://moodle2.units.it/pluginfile.php/373507/mod_resource/content/0/DoubleSlits_Paper_2013.pdf#page=3 |
| qubit | watrous-2025-understanding | Quantum state vectors | https://arxiv.org/pdf/2507.11536v1#page=18 |
| qubit | dewolf-notes | Section 1.3, Qubits and quantum memory | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=19 |
| qubit | aaronson-2018-qclec | Section 3.1, Quantum States and The Ket Notation | https://www.scottaaronson.com/qclec.pdf#page=19 |
| superposition | dewolf-notes | Section 1.2.1, Superposition | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=15 |
| superposition | watrous-2025-understanding | Examples of qubit states | https://arxiv.org/pdf/2507.11536v1#page=19 |
| superposition | aaronson-2018-qclec | Section 3.1, Quantum States and The Ket Notation | https://www.scottaaronson.com/qclec.pdf#page=19 |
| measurement | watrous-2025-understanding | Measuring quantum states | https://arxiv.org/pdf/2507.11536v1#page=23 |
| measurement | dewolf-notes | Section 1.2.2, Measurement | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=16 |
| measurement | vazirani-2009-cs294 | Lecture 1, Section 0.5, Measurement Principle | https://people.eecs.berkeley.edu/~vazirani/s09quantum/notes/lecture1.pdf#page=4 |
| quantum-random | jennewein-2000-random | Sections II–IV | https://arxiv.org/abs/quant-ph/9912118 |
| quantum-random | bierhorst-2018-random | Experimental results and security assumptions | https://arxiv.org/abs/1803.06219 |
| quantum-random | watrous-2025-understanding | Measuring quantum states | https://arxiv.org/pdf/2507.11536v1#page=23 |
| polarization | vazirani-2009-cs294 | Lecture 1, Section 0.7, Examples of Qubits: photon polarization | https://people.eecs.berkeley.edu/~vazirani/s09quantum/notes/lecture1.pdf#page=5 |
| polarization | ling-2016-up3 | Section 1.7, Polarization | https://openstax.org/books/university-physics-volume-3/pages/1-7-polarization |
| stern-gerlach | gerlach-1922-quantization | Results, translated original | https://arxiv.org/abs/2301.11343 |
| stern-gerlach | zwiebach-2013-805 | Spin notes, Section 1, The Stern-Gerlach Experiment | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/a56c316e4ec548d8bd0a554fac9a74e8_MIT8_05F13_Chap_02.pdf#page=1 |
| stern-gerlach | ling-2016-up3 | Section 8.3, Electron Spin | https://openstax.org/books/university-physics-volume-3/pages/8-3-electron-spin |
| bloch | watrous-2025-understanding | Qubit states as points on a sphere | https://arxiv.org/pdf/2507.11536v1#page=275 |
| bloch | aaronson-2018-qclec | Section 7.1, The Bloch Sphere | https://www.scottaaronson.com/qclec.pdf#page=51 |
| bloch | zwiebach-2013-805 | Spin notes, Section 4, Spin states in arbitrary direction | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/a56c316e4ec548d8bd0a554fac9a74e8_MIT8_05F13_Chap_02.pdf#page=16 |
| phase | watrous-2025-understanding | Irrelevance of global phases | https://arxiv.org/pdf/2507.11536v1#page=91 |
| phase | aaronson-2018-qclec | Section 3.3.1, Global and Relative Phase | https://www.scottaaronson.com/qclec.pdf#page=23 |
| interference | aaronson-2018-qclec | Section 3.3, Quantum Interference | https://www.scottaaronson.com/qclec.pdf#page=22 |
| interference | vazirani-2009-cs294 | Lecture 1, Section 0.3, The superposition principle | https://people.eecs.berkeley.edu/~vazirani/s09quantum/notes/lecture1.pdf#page=2 |
| bases | vazirani-2009-cs294 | Lecture 1, Section 0.7.1, Measurement example I | https://people.eecs.berkeley.edu/~vazirani/s09quantum/notes/lecture1.pdf#page=5 |
| bases | dewolf-notes | Section 1.2.2, Measurement | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=16 |
| bases | watrous-2025-understanding | Projective measurements | https://arxiv.org/pdf/2507.11536v1#page=87 |
| mach-zehnder | zwiebach-2016-804 | Chapter 2, Section 1, Mach-Zehder Interferometer | https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/afaef4b8271759d352ac75c4e85eaee6_MIT8_04S16_LecNotes2.pdf#page=1 |
| bomb-tester | elitzur-1993-bomb | Section 4 | https://arxiv.org/abs/hep-th/9305002 |
| bomb-tester | kwiat-1995-ifm | Fig. 5 | https://www.if.ufrj.br/~carlos/fismod/seminarios/medidaSemInteracao/IFM_Experiment_KwiatPRL1995.pdf#page=4 |
| bomb-tester | kwiat-1999-interrogation | Fig. 3 | https://arxiv.org/abs/quant-ph/9909083 |
| quantum-zeno | misra-1977-zeno | Theorem 1 | https://web2.ph.utexas.edu/~gsudama/pub/1977_005.pdf#page=4 |
| quantum-zeno | itano-1990-zeno | TABLE I | https://tf.nist.gov/general/pdf/858.pdf#page=4 |
| quantum-zeno | itano-2006-zeno | Section 4, The IHBW Experiment | https://arxiv.org/abs/quant-ph/0612187 |
| multi-qubit | watrous-2025-understanding | Quantum states | https://arxiv.org/pdf/2507.11536v1#page=49 |
| multi-qubit | watrous-2025-understanding | Ordering Cartesian product state sets | https://arxiv.org/pdf/2507.11536v1#page=34 |
| multi-qubit | aaronson-2018-qclec | Section 5.3, Multi-Qubit States and Operations | https://www.scottaaronson.com/qclec.pdf#page=38 |
| partial-measurement | watrous-2025-understanding | Partial measurements | https://arxiv.org/pdf/2507.11536v1#page=55 |
| partial-measurement | aaronson-2018-qclec | Section 5.3, Multi-Qubit States: the Partial Measurement Rule | https://www.scottaaronson.com/qclec.pdf#page=38 |
| entanglement | watrous-2025-understanding | Entangled states | https://arxiv.org/pdf/2507.11536v1#page=52 |
| entanglement | aaronson-2018-qclec | Section 5.3.2, Entanglement | https://www.scottaaronson.com/qclec.pdf#page=40 |
| entanglement | zwiebach-2013-805 | Tensor product notes, Section 2, Entangled States | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/ffe665c0cba2eae19a83e88dec42925c_MIT8_05F13_Chap_08.pdf#page=8 |
| epr | epr-1935 | Can Quantum-Mechanical Description of Physical Reality Be Considered Complete? | https://s2.smu.edu/~mitch/class/5395/papers/EPR.pdf#page=1 |
| epr | bohm-1957-epr | Section 1, Introduction | https://www.informationphilosopher.com/solutions/scientists/bohm/Bohm_Aharonov.pdf#page=1 |
| epr | bell-1964-epr | Section I, Introduction | https://quantum.country/assets4/Bell1964.pdf#page=1 |
| bell-test | dewolf-notes | Section 17.2, CHSH: Clauser-Horne-Shimony-Holt | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=159 |
| bell-test | hensen-2015-loophole | Experimental setup and results | https://arxiv.org/abs/1508.05949 |
| bell-test | shalm-2015-bell | Experimental design and results | https://arxiv.org/abs/1511.03189 |
| ghz-w | watrous-2025-understanding | GHZ and W states | https://arxiv.org/pdf/2507.11536v1#page=54 |
| ghz-w | aaronson-2018-qclec | Section 10.1.2, The GHZ State and Monogamy of Entanglement | https://www.scottaaronson.com/qclec.pdf#page=73 |
| ghz-w | dur-2000-three | Full paper | https://arxiv.org/abs/quant-ph/0005115 |
| ghz-paradox | brassard-2004-ghz | Sections 2–4, game and classical bound (PDF pp. 3–7) | https://arxiv.org/abs/quant-ph/0408052v1 |
| ghz-paradox | brassard-2004-telepathy | Section 3, Parity Games | https://arxiv.org/abs/quant-ph/0407221 |
| contextuality | held-2022-kochenspecker | Section 1, Introduction | https://plato.stanford.edu/entries/kochen-specker/#intro |
| contextuality | dewolf-notes | Section 17.3, Magic square game | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=160 |
| contextuality | mermin-1990-simple | Six constraints on the values assigned | https://cpb-us-e1.wpmucdn.com/blog.umd.edu/dist/0/196/files/2015/10/Mermin1990-2jvtdbh.pdf#page=2 |
| no-signaling | aaronson-2018-qclec | Section 6.1.3, Partial Trace and Reduced Density Matrices (no-communication) | https://www.scottaaronson.com/qclec.pdf#page=48 |
| no-signaling | watrous-2025-understanding | Kraus representation of channels | https://arxiv.org/pdf/2507.11536v1#page=317 |
| no-cloning | watrous-2025-understanding | No-cloning theorem | https://arxiv.org/pdf/2507.11536v1#page=93 |
| no-cloning | wootters-1982-cloning | Original paper, pp. 802–803 | https://www.kth.se/social/files/6632727f51b1775ccc015ca6/quantum-photonics-lecture-notes.pdf#page=54 |
| no-cloning | duan-1998-probabilistic-cloning | Theorem 1, exact probabilistic cloning (PDF pp. 3–6) | https://arxiv.org/abs/quant-ph/9804064v1 |
| state-discrimination | watrous-2025-understanding | Discriminating between two states | https://arxiv.org/pdf/2507.11536v1#page=347 |
| state-discrimination | watrous-2025-understanding | Non-orthogonal states cannot be perfectly discriminated | https://arxiv.org/pdf/2507.11536v1#page=95 |
| state-discrimination | watrous-tqi | Theorem 3.4, Holevo–Helstrom | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=136 |
| postulates | dewolf-notes | Section 1.2, Quantum mechanics | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=15 |
| postulates | vazirani-2009-cs294 | Lecture 1, Section 0.2, Basic Quantum Mechanics | https://people.eecs.berkeley.edu/~vazirani/s09quantum/notes/lecture1.pdf#page=2 |
| postulates | ismael-2025-qm | Section 3, Quantum Mechanics | https://plato.stanford.edu/entries/qm/#QuanMech |
| observables | watrous-2025-understanding | Hermitian matrix observables | https://arxiv.org/pdf/2507.11536v1#page=410 |
| observables | zwiebach-2016-804 | Lecture 9, Section 1, Observables and Hermitian operators | https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/be7c26e13550f3b3cc7f3f7a87f00d44_MIT8_04S16_LecNotes9.pdf#page=1 |
| expectation-values | wilde-qit | Section 3.4.1, Probability, Expectation, and Variance of an Operator | https://arxiv.org/pdf/1106.1445v8#page=87 |
| expectation-values | aaronson-2018-qclec | Section 25.2.2, Energy (expectation value of H) | https://www.scottaaronson.com/qclec.pdf#page=212 |
| expectation-values | zwiebach-2016-804 | Lecture 8, Section 2, Expectation Values of Operators | https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/72de1b688f3f40e1c42b26b3da29585a_MIT8_04S16_LecNotes8.pdf#page=4 |
| uncertainty | zwiebach-2013-805 | Uncertainty notes, Section 2, The Uncertainty Principle | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/005979fa741c3ea2e0430456b70caf93_MIT8_05F13_Chap_05.pdf#page=3 |
| uncertainty | hilgevoord-2016-uncertainty | Section 2.5, Mathematical elaboration | https://plato.stanford.edu/entries/qt-uncertainty/#MathElab |
| uncertainty | wilde-qit | Section 3.4.2, The Uncertainty Principle | https://arxiv.org/pdf/1106.1445v8#page=89 |
| time-evolution | zwiebach-2013-805 | Quantum Dynamics notes, Section 2.1, Unitary time evolution | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/79a8091ef4f18d8e3ff76a097e8db33c_MIT8_05F13_Chap_06.pdf#page=10 |
| time-evolution | zwiebach-2013-805 | Two State Systems notes, Section 2, Spin precession in a magnetic field | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/7c376a3b5b27e5ea586a7e37b85a05d3_MIT8_05F13_Chap_07.pdf#page=2 |
| time-evolution | aaronson-2018-qclec | Section 25.2, Hamiltonians | https://www.scottaaronson.com/qclec.pdf#page=208 |
| pictures | zwiebach-2013-805 | Quantum Dynamics notes, Section 3, Heisenberg dynamics | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/79a8091ef4f18d8e3ff76a097e8db33c_MIT8_05F13_Chap_06.pdf#page=18 |
| pictures | wilde-qit | Section 4.4.5, Unital Maps and Adjoints of Quantum Channels (Heisenberg picture) | https://arxiv.org/pdf/1106.1445v8#page=157 |
| pictures | gottesman-1998-heisenberg | Section 8, classical simulation (PDF p. 17) | https://arxiv.org/abs/quant-ph/9807006 |
| mixed-states | aaronson-2018-qclec | Section 6.1, Mixed States | https://www.scottaaronson.com/qclec.pdf#page=43 |
| mixed-states | watrous-2025-understanding | Probabilistic selections of density matrices | https://arxiv.org/pdf/2507.11536v1#page=268 |
| mixed-states | dewolf-notes | Section 15.1, Mixed states and general measurements | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=139 |
| density-matrix | watrous-2025-understanding | Density matrix basics | https://arxiv.org/pdf/2507.11536v1#page=262 |
| density-matrix | watrous-2025-understanding | Convex combinations of points | https://arxiv.org/pdf/2507.11536v1#page=280 |
| density-matrix | aaronson-2018-qclec | Section 6.1.1, Density Matrices | https://www.scottaaronson.com/qclec.pdf#page=44 |
| noise-channels | watrous-2025-understanding | Examples of qubit channels | https://arxiv.org/pdf/2507.11536v1#page=299 |
| noise-channels | wilde-qit | Section 4.7, Examples of Quantum Channels | https://arxiv.org/pdf/1106.1445v8#page=172 |
| noise-channels | wilde-qit | Section 4.7.5, Amplitude Damping Channels | https://arxiv.org/pdf/1106.1445v8#page=176 |
| decoherence | schwindt-1999-duality | Equation 1, wave-particle duality (PDF p. 1) | https://arxiv.org/abs/quant-ph/9908072v1 |
| decoherence | schlosshauer-2019-decoherence | Section 2, reduced state and interference (PDF pp. 5–7) | https://arxiv.org/abs/1911.06282 |
| decoherence | roszak-2021-spin-echo | Sections II–III, reversing dephasing (PDF p. 2 onward) | https://arxiv.org/abs/2007.02656v2 |
| qudits | watrous-2025-understanding | Quantum states of other systems | https://arxiv.org/pdf/2507.11536v1#page=21 |
| qudits | wilde-qit | Section 3.7.1, Qudits | https://arxiv.org/pdf/1106.1445v8#page=110 |
| qudits | lanyon-2009-qudits | Figure 1, qudit circuit (PDF p. 2) | https://arxiv.org/abs/0804.0272v1 |
| measurement-problem | myrvold-2022-issues | Section 4.1, The measurement problem formulated | https://plato.stanford.edu/entries/qt-issues/#MeasProbForm |
| measurement-problem | bacciagaluppi-2025-decoherence | Section 2.1, Solving the measurement problem? | https://plato.stanford.edu/entries/qm-decoherence/#SolMeaPro |
| measurement-problem | schlosshauer-2019-decoherence | Section 7.1, measurement problem (PDF p. 58) | https://arxiv.org/abs/1911.06282v1 |
| interpretations | aaronson-2018-qclec | Lecture 12, Interpretations of Quantum Mechanics | https://www.scottaaronson.com/qclec.pdf#page=83 |
| interpretations | myrvold-2022-issues | Section 4.2, Approaches to the measurement problem | https://plato.stanford.edu/entries/qt-issues/#ApprMeasProb |
| interpretations | bassi-2003-dynamical | Section 6, GRW localization (PDF pp. 41–52) | https://arxiv.org/abs/quant-ph/0302164v2 |
| partial-trace | watrous-2025-understanding | Reduced states and the partial trace | https://arxiv.org/pdf/2507.11536v1#page=285 |
| partial-trace | aaronson-2018-qclec | Section 6.1.3, Partial Trace and Reduced Density Matrices | https://www.scottaaronson.com/qclec.pdf#page=48 |
| partial-trace | wilde-qit | Section 4.3.3, Local Density Operators and Partial Trace | https://arxiv.org/pdf/1106.1445v8#page=139 |
| schmidt | watrous-2025-understanding | Schmidt decompositions | https://arxiv.org/pdf/2507.11536v1#page=359 |
| schmidt | aaronson-2018-qclec | Section 11.1, Schmidt Decomposition | https://www.scottaaronson.com/qclec.pdf#page=77 |
| schmidt | dewolf-notes | Section 18.3, Reduced density matrices and the Schmidt decomposition | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=170 |
| purification | watrous-2025-understanding | Unitary equivalence of purifications | https://arxiv.org/pdf/2507.11536v1#page=363 |
| purification | wilde-qit | Section 5.1, Purification | https://arxiv.org/pdf/1106.1445v8#page=184 |
| purification | watrous-2025-understanding | Hughston–Jozsa–Wootters theorem | https://arxiv.org/pdf/2507.11536v1#page=366 |
| entanglement-entropy | aaronson-2018-qclec | Section 11.2.1, Entanglement Entropy | https://www.scottaaronson.com/qclec.pdf#page=79 |
| entanglement-entropy | wilde-qit | Section 11.2.1, Marginal Entropies of a Pure Bipartite State | https://arxiv.org/pdf/1106.1445v8#page=325 |
| entanglement-entropy | bennett-1996-concentration | Concentration by Schmidt projection (p. 5); dilution (pp. 14–16) | https://arxiv.org/abs/quant-ph/9511030v1 |
| separability | horodecki-1996-ppt | Theorem 3, low-dimensional PPT criterion (p. 8) | https://arxiv.org/abs/quant-ph/9605038v2 |
| separability | peres-1996-separability | Equations 1–7, partial transpose and example (pp. 2–3) | https://arxiv.org/abs/quant-ph/9604005 |
| separability | watrous-tqi | Section 6.2.3, Bound entanglement and partial transposition | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=360 |
| monogamy | aaronson-2018-qclec | Section 10.1.2, The GHZ State and Monogamy of Entanglement | https://www.scottaaronson.com/qclec.pdf#page=73 |
| monogamy | coffman-2000-distributed | Three-qubit inequality and residual tangle (PDF p. 2) | https://arxiv.org/abs/quant-ph/9907047v2 |
| monogamy | osborne-2006-monogamy | Proof of N-qubit squared-concurrence inequality (PDF p. 2) | https://arxiv.org/abs/quant-ph/0502176v5 |
| locc | watrous-tqi | Section 6.1.2, Separable maps and the LOCC paradigm | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=332 |
| locc | chitambar-2014-locc | LOCC instruments and communication rounds (PDF p. 4) | https://arxiv.org/abs/1210.4583v2 |
| locc | nielsen-1999-conversion | Theorem 1, deterministic pure-state transformation (PDF p. 1) | https://arxiv.org/abs/quant-ph/9811053v2 |
| povm | watrous-2025-understanding | General measurement definition | https://arxiv.org/pdf/2507.11536v1#page=330 |
| povm | watrous-2025-understanding | Naimark theorem statement and proof | https://arxiv.org/pdf/2507.11536v1#page=341 |
| povm | dewolf-notes | Section 15.1, Mixed states and general measurements | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=139 |
| channels | watrous-2025-understanding | Quantum channel basics | https://arxiv.org/pdf/2507.11536v1#page=294 |
| channels | watrous-2025-understanding | Kraus representations | https://arxiv.org/pdf/2507.11536v1#page=310 |
| channels | wilde-qit | Section 4.4.1, Axiomatic Approach to Quantum Evolutions | https://arxiv.org/pdf/1106.1445v8#page=147 |
| channel-representations | watrous-2025-understanding | Stinespring representations | https://arxiv.org/pdf/2507.11536v1#page=303 |
| channel-representations | watrous-2025-understanding | Choi matrix definition | https://arxiv.org/pdf/2507.11536v1#page=314 |
| channel-representations | watrous-tqi | Section 2.2.2, Representations and characterizations of channels | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=85 |
| distance-measures | watrous-2025-understanding | Definition of fidelity | https://arxiv.org/pdf/2507.11536v1#page=369 |
| distance-measures | wilde-qit | Section 9.1, Trace Distance | https://arxiv.org/pdf/1106.1445v8#page=250 |
| distance-measures | fuchs-1999-distinguishability | Theorem 1, Eq. 46 (root-fidelity convention) (PDF p. 17) | https://arxiv.org/abs/quant-ph/9712042v2 |
| tomography | watrous-2025-understanding | Single-qubit tomography with Pauli measurements | https://arxiv.org/pdf/2507.11536v1#page=351 |
| tomography | james-2001-qubits | Section IV, physical maximum-likelihood estimation (PDF p. 8) | https://arxiv.org/abs/quant-ph/0103121v1 |
| tomography | huang-2020-shadows | Theorem 1, prediction of many observables, not full state tomography (PDF p. 3) | https://arxiv.org/abs/2002.08953v2 |
| classical-gates | watrous-2025-understanding | Boolean circuits | https://arxiv.org/pdf/2507.11536v1#page=70 |
| classical-gates | aaronson-2018-qclec | Section 16.2.1, NAND universality, Figure 16.1 | https://www.scottaaronson.com/qclec.pdf#page=127 |
| classical-gates | dewolf-notes | Section 2.1.1, Classical circuits | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=25 |
| gates | watrous-2025-understanding | Unitary operations | https://arxiv.org/pdf/2507.11536v1#page=24 |
| gates | dewolf-notes | Section 1.4, Elementary gates | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=21 |
| gates | aaronson-2018-qclec | Section 4.1, Quantum Gates | https://www.scottaaronson.com/qclec.pdf#page=25 |
| pauli | watrous-2025-understanding | Examples of unitary operations on qubits | https://arxiv.org/pdf/2507.11536v1#page=25 |
| pauli | aaronson-2018-qclec | Section 7.1.1, Quantum Gates in the Bloch Sphere Representation | https://www.scottaaronson.com/qclec.pdf#page=54 |
| pauli | dewolf-notes | Appendix A.9, The Pauli matrices | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=210 |
| hadamard | watrous-2025-understanding | Hadamard operation | https://arxiv.org/pdf/2507.11536v1#page=26 |
| hadamard | dewolf-notes | Section 1.4, Elementary gates | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=21 |
| phase-gates | watrous-2025-understanding | Phase operations | https://arxiv.org/pdf/2507.11536v1#page=26 |
| phase-gates | dewolf-notes | Section 1.4, Elementary gates | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=21 |
| rotations | cross-2022-openqasm | Section 4.1, equations 1–2, rotation convention (PDF p. 12) | https://arxiv.org/abs/2104.14722v2 |
| rotations | aaronson-2018-qclec | Section 7.1.1, Quantum Gates in the Bloch Sphere Representation | https://www.scottaaronson.com/qclec.pdf#page=54 |
| single-qubit-unitary | cross-2017-openqasm | Section 2, equation 2, U(θ,φ,λ) up to global phase (PDF p. 5) | https://arxiv.org/abs/1707.03429v2 |
| single-qubit-unitary | cross-2022-openqasm | Section 4.1, equations 1–2, phase convention (PDF p. 12) | https://arxiv.org/abs/2104.14722v2 |
| single-qubit-unitary | openqasm-3-spec | Built-in single-qubit gate U (current online phase convention differs from the paper) | https://openqasm.com/versions/3.0/language/gates.html#built-in-single-qubit-gate-u |
| shots | illowsky-2023-stats | Section 4.3, Binomial Distribution | https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution |
| shots | hoeffding-1963-bounds | Theorem 2, independent bounded-variable tail bound | https://www.cs.rpi.edu/academics/courses/spring06/random/hoefding.pdf#page=4 |
| cnot | watrous-2025-understanding | Controlled-unitary operations | https://arxiv.org/pdf/2507.11536v1#page=67 |
| cnot | dewolf-notes | Section 1.4, CNOT | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=22 |
| cnot | aaronson-2018-qclec | Section 5.3.1, Multi-Qubit Operations | https://www.scottaaronson.com/qclec.pdf#page=38 |
| circuits | watrous-2025-understanding | Circuits: Quantum circuits | https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/quantum-circuits/circuits#quantum-circuits |
| circuits | aaronson-2018-qclec | Section 4.2, Quantum Circuit Notation | https://www.scottaaronson.com/qclec.pdf#page=29 |
| circuits | dewolf-notes | Section 2.1.2, Quantum circuits | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=26 |
| bell-states | watrous-2025-understanding | Multiple systems: Bell states | https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information#bell-states |
| bell-states | zwiebach-2013-805 | Tensor product notes, Section 3, Bell basis states | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/ffe665c0cba2eae19a83e88dec42925c_MIT8_05F13_Chap_08.pdf#page=9 |
| controlled-gates | watrous-2025-understanding | Multiple systems: Controlled-unitary operations | https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information#controlled-unitary-operations |
| controlled-gates | wilde-qit | Section 3.5.3, Controlled Gates | https://arxiv.org/abs/1106.1445 |
| controlled-gates | barenco-1995-elementary | Lemmas 4.3 and 5.1–5.2, controlled gates | https://arxiv.org/abs/quant-ph/9503016 |
| toffoli | watrous-2025-understanding | Classical computations on quantum computers: Toffoli gates | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-algorithmic-foundations/simulating-classical-computations#toffoli-gates |
| toffoli | watrous-2025-understanding | Multiple systems: The swap operation | https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information#the-swap-operation |
| toffoli | shi-2003-universality | Section 3, Theorem 1; universality | https://arxiv.org/abs/quant-ph/0205115 |
| fredkin | aaronson-2018-qclec | Section 16.2.1, the Fredkin gate (controlled-SWAP) swaps the second and third bits when the first bit is 1 | https://www.scottaaronson.com/qclec.pdf#page=128 |
| fredkin | fredkin-1982-conservative | Section 2.4, Eq. (2) table and Figure 2: the data signals cross over when the control is 0 | https://gwern.net/doc/cs/hardware/1982-fredkin.pdf#page=9 |
| multi-controlled | barenco-1995-elementary | Section 7, n-Bit Networks | https://arxiv.org/abs/quant-ph/9503016 |
| multi-controlled | claudon-2024-mcx | Results, Propositions 1–3; distinct cost models | https://arxiv.org/abs/2312.13206 |
| two-qubit-gates | krantz-2019-guide | Sections IV.E and IV.G, iSWAP and cross-resonance interactions | https://arxiv.org/abs/1904.06560 |
| two-qubit-gates | sorensen-1999-ions | Full paper, trapped-ion entangling gate | https://arxiv.org/abs/quant-ph/9810039 |
| two-qubit-gates | foxen-2020-fsim | Full paper, fSim gate family | https://arxiv.org/abs/2001.08343 |
| circuit-identities | dewolf-notes | Section 20.2, Clifford circuits | https://arxiv.org/pdf/1907.09415v6#page=186 |
| circuit-identities | wilde-qit | Section 3.3.4, Hadamard Gate | https://markwilde.com/qit-notes.pdf#page=80 |
| phase-kickback | watrous-2025-understanding | Deutsch's algorithm: Further remarks on the phase kickback | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-algorithm#further-remarks-on-the-phase-kickback |
| phase-kickback | watrous-2025-understanding | Phase estimation procedure: Using the phase kickback | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/phase-estimation-procedure#using-the-phase-kickback |
| phase-kickback | cleve-1997-revisited | Section 1 Eq. (1.2), sections 2–5 | https://arxiv.org/abs/quant-ph/9708016 |
| mid-circuit | watrous-2025-understanding | Measuring computational cost: The principle of deferred measurement | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-algorithmic-foundations/measuring-computational-cost#the-principle-of-deferred-measurement |
| mid-circuit | corcoles-2021-dynamic | Figs. 1–4, dynamic circuits on superconducting qubits | https://arxiv.org/abs/2102.01682 |
| deferred-measurement | watrous-2025-understanding | Measuring computational cost: The principle of deferred measurement | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-algorithmic-foundations/measuring-computational-cost#the-principle-of-deferred-measurement |
| deferred-measurement | vazirani-2009-cs294 | Lecture 2, Section 2, The Principle of Safe Storage | https://people.eecs.berkeley.edu/~vazirani/s09quantum/notes/lecture2.pdf#page=2 |
| parity-measurement | watrous-2025-understanding | Repetition code revisited: Pauli observables for the repetition code | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/stabilizer-formalism/repetition-code-revisited#pauli-observables-for-the-repetition-code |
| parity-measurement | watrous-2025-understanding | Repetition codes: Bit-flip errors | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/correcting-quantum-errors/repetition-codes#bit-flip-errors |
| hadamard-test | childs-notes | Section 16.1, The Hadamard test | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=75 |
| hadamard-test | cleve-1997-revisited | Section 1, Eq. (1.2) and Fig. 2 | https://arxiv.org/abs/quant-ph/9708016 |
| swap-test | dewolf-notes | Section 16.6, Example 4: Quantum fingerprinting (SWAP-test) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=151 |
| swap-test | childs-notes | Section 15.3, The swap test | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=73 |
| swap-test | buhrman-2001-fingerprinting | Section 3, pp. 3–4, Fig. 1 | https://arxiv.org/abs/quant-ph/0102001 |
| reversible | watrous-2025-understanding | Classical computations on quantum computers | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-algorithmic-foundations/simulating-classical-computations |
| reversible | landauer-1961-heat | Section 4, logical irreversibility and entropy generation: k ln 2 of entropy per bit | https://www.cpt.univ-mrs.fr/~verga/pdfs/Landauer-1961uq.pdf#page=5 |
| reversible | bennett-1973-reversibility | Forward, copy, reverse computation, p. 526 | https://worrydream.com/refs/Bennett_1973_-_Logical_Reversibility_of_Computation.pdf#page=2 |
| oracles | watrous-2025-understanding | The query model of computation: Query gates | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/query-model-of-computation#query-gates |
| oracles | watrous-2025-understanding | Description of Grover's algorithm: Phase query gates | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/grover-algorithm/grover-algorithm-description#phase-query-gates |
| oracles | cleve-1997-revisited | Section 3, Eq. (3.4), phase kickback | https://arxiv.org/abs/quant-ph/9708016 |
| quantum-parallelism | dewolf-notes | Section 2.3, Quantum parallelism | https://arxiv.org/pdf/1907.09415v6#page=28 |
| quantum-parallelism | dewolf-notes | Section 15.2, Holevo's theorem: quantum encodings and their limits | https://arxiv.org/pdf/1907.09415v6#page=140 |
| quantum-parallelism | cleve-1997-revisited | Section 2, exact Deutsch circuit | https://arxiv.org/abs/quant-ph/9708016 |
| ancillas | childs-notes | Section 1.3, Universal gate sets (ancilla qubits) | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=10 |
| ancillas | aaronson-2018-qclec | Section 4.2, Quantum Circuit Notation (ancilla qubits) | https://www.scottaaronson.com/qclec.pdf#page=29 |
| ancillas | watrous-2025-understanding | Classical computations on quantum computers: Cleaning up the garbage | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-algorithmic-foundations/simulating-classical-computations#cleaning-up-the-garbage |
| uncomputation | watrous-2025-understanding | Classical computations on quantum computers: Cleaning up the garbage | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-algorithmic-foundations/simulating-classical-computations#cleaning-up-the-garbage |
| uncomputation | aaronson-2018-qclec | Section 17.2, Quantum Garbage Collection | https://www.scottaaronson.com/qclec.pdf#page=135 |
| uncomputation | bennett-1973-reversibility | Forward, copy, reverse computation, p. 526 | https://worrydream.com/refs/Bennett_1973_-_Logical_Reversibility_of_Computation.pdf#page=2 |
| quantum-arithmetic | vedral-1996-arithmetic | Section II.A, carry workspace | https://arxiv.org/abs/quant-ph/9511018 |
| quantum-arithmetic | cuccaro-2004-adder | Section 2, Figs. 1–4 | https://arxiv.org/abs/quant-ph/0410184 |
| quantum-arithmetic | draper-2000-adder | Sections 3 and 5, Fourier-based addition | https://arxiv.org/abs/quant-ph/0008033 |
| universal | dewolf-notes | Section 2.2, Universality of various sets of elementary gates | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=28 |
| universal | barenco-1995-elementary | Section VIII, exact synthesis | https://arxiv.org/abs/quant-ph/9503016 |
| universal | boykin-1999-universal | Section 3 and Appendix B, density of H and T | https://arxiv.org/abs/quant-ph/9906054 |
| pauli-strings | watrous-2025-understanding | Pauli operations: Pauli operations on multiple qubits | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/stabilizer-formalism/pauli-operations-and-observables#pauli-operations-on-multiple-qubits |
| pauli-strings | dewolf-notes | Section 20.1, Stabilizer states | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=185 |
| pauli-rotations | whitfield-2011-simulation | Section 4.2, Quantum circuit primitives | https://arxiv.org/abs/1001.3855 |
| clifford-group | dewolf-notes | Section 20.2, Clifford circuits | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=186 |
| clifford-group | watrous-2025-understanding | Stabilizer codes: Clifford operations | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/stabilizer-formalism/stabilizer-codes#clifford-operations |
| clifford-group | gottesman-1998-heisenberg | Sections 2–3, Pauli conjugation | https://arxiv.org/abs/quant-ph/9807006 |
| clifford-t | bravyi-2016-clifford | Section I, equations (2)–(4), task-specific simulation bounds | https://arxiv.org/abs/1601.07601 |
| clifford-t | childs-notes | Chapter 3, Quantum circuit synthesis over Clifford+T | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=19 |
| clifford-t | boykin-1999-universal | Proof of universality of Hadamard, T and CNOT | https://arxiv.org/abs/quant-ph/9906054 |
| circuit-cost | watrous-2025-understanding | Measuring computational cost: Circuit size and depth | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-algorithmic-foundations/measuring-computational-cost#circuit-size-and-depth |
| circuit-cost | watrous-2025-understanding | Measuring computational cost: Assigning costs to different gates | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-algorithmic-foundations/measuring-computational-cost#assigning-costs-to-different-gates |
| native-gates | qiskit-docs | QPU information: Supported instructions | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-compute/qpu-information#supported-instructions |
| native-gates | krantz-2019-guide | Section IV.B and IV.D.2, microwave gates | https://arxiv.org/abs/1904.06560 |
| native-gates | mckay-2017-virtual-z | Section I, virtual Z frame updates | https://arxiv.org/abs/1612.00858 |
| transpilation | qiskit-docs | Transpiler stages | https://quantum.cloud.ibm.com/docs/en/guides/transpiler-stages |
| transpilation | li-2019-sabre | Section IV.B, Algorithm 1, routing heuristic | https://arxiv.org/abs/1809.02573 |
| transpilation | sivarajah-2020-tket | Compiler architecture and passes | https://arxiv.org/abs/2003.10611 |
| circuit-languages | cross-2022-openqasm | Sections 4–5, OpenQASM 3 language and control | https://arxiv.org/abs/2104.14722 |
| circuit-languages | qdk-docs | Introduction to Q# | https://learn.microsoft.com/en-us/azure/quantum/qsharp-overview |
| circuit-languages | cirq-docs | Circuits | https://quantumai.google/cirq/build/circuits |
| classical-simulation | bravyi-2016-clifford | Section I, equations (2)–(4), simulation with T gates | https://arxiv.org/abs/1601.07601 |
| classical-simulation | markov-2008-tensor | Theorem 4.6, bounded-arity circuit tensor contraction | https://arxiv.org/abs/quant-ph/0511069 |
| classical-simulation | aaronson-2004-stabilizer | Section III, tableau algorithm | https://arxiv.org/abs/quant-ph/0406196 |
| decomposition | aaronson-2018-qclec | Section 16.1, Complexity of General Unitaries: Counting Argument | https://www.scottaaronson.com/qclec.pdf#page=124 |
| decomposition | shende-2006-synthesis | Section 1 and appendix A, gate-count bounds | https://arxiv.org/abs/quant-ph/0406176 |
| decomposition | barenco-1995-elementary | Section VIII, two-level unitary decomposition | https://arxiv.org/abs/quant-ph/9503016 |
| two-qubit-synthesis | vatan-2004-optimal | Theorems 5–6 and Figs. 6–7 | https://arxiv.org/abs/quant-ph/0308006 |
| two-qubit-synthesis | vidal-2004-universal | Theorems 1–2, three-CNOT synthesis | https://arxiv.org/abs/quant-ph/0307177 |
| qubit-routing | qiskit-docs | Transpiler stages: Routing stage | https://quantum.cloud.ibm.com/docs/en/guides/transpiler-stages#routing-stage |
| qubit-routing | li-2019-sabre | Full paper | https://arxiv.org/abs/1809.02573 |
| stabilizer-states | dewolf-notes | Section 20.1, Stabilizer states | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=185 |
| stabilizer-states | aaronson-2018-qclec | Lecture 28, The Stabilizer Formalism | https://www.scottaaronson.com/qclec.pdf#page=249 |
| stabilizer-states | aaronson-2004-stabilizer | Full paper | https://arxiv.org/abs/quant-ph/0406196 |
| gottesman-knill | dewolf-notes | Section 20.3, Efficient simulation of Cliffords: Gottesman-Knill theorem | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=187 |
| gottesman-knill | aaronson-2018-qclec | Section 28.1, The Gottesman-Knill Theorem | https://www.scottaaronson.com/qclec.pdf#page=253 |
| gottesman-knill | aaronson-2004-stabilizer | Full paper | https://arxiv.org/abs/quant-ph/0406196 |
| solovay-kitaev | childs-notes | Chapter 2, Efficient universality of quantum circuits | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=15 |
| solovay-kitaev | kuperberg-2023-solovay | Theorem 1.1, improved length exponent (2025 revision of 2023 preprint) | https://arxiv.org/abs/2306.13158v2 |
| solovay-kitaev | dawson-2005-solovay | Sections 3–5, recurrence and commutator construction | https://arxiv.org/abs/quant-ph/0505030 |
| gate-teleportation | watrous-2025-understanding | Controlling error propagation: Implementing gates with magic states | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/fault-tolerant-quantum-computing/controlling-error-propagation#implementing-gates-with-magic-states |
| gate-teleportation | bravyi-2005-magic | Section III, magic states and injection | https://arxiv.org/abs/quant-ph/0403025 |
| gate-teleportation | gottesman-1999-gate | Full paper | https://arxiv.org/abs/quant-ph/9908010 |
| zx-calculus | vandewetering-2020-zx | Section 4, The ZX-calculus | https://arxiv.org/abs/2012.13966 |
| zx-calculus | coecke-2011-zx | Sections 6–7, spider theorem and phases | https://arxiv.org/abs/0906.4725 |
| qtm | deutsch-1985-universal | Section 2, quantum computer model | https://s2.smu.edu/~mitch/class/5383/papers/Deutsch-85-quantum_theory.pdf#page=5 |
| qtm | yao-1993-circuit | Theorem 2 (p. 3), Theorem 3 (p. 4) and Section 6 (p. 5), quantum circuits that simulate quantum Turing machines | https://www.cs.miami.edu/home/burt/learning/csc595.251/focs-93-34th-yao-Quantum_circuit_complexity.pdf#page=3 |
| qtm | bernstein-1997-complexity | Introduction, polynomial simulation overhead and circuit equivalence | https://people.eecs.berkeley.edu/~vazirani/pubs/bv.pdf#page=3 |
| mbqc | dewolf-notes | Section 20.6, One-way quantum computing | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=190 |
| mbqc | briegel-2009-mbqc | Full review | https://arxiv.org/abs/0910.1116 |
| mbqc | raussendorf-2001-oneway | Full paper | https://arxiv.org/abs/quant-ph/0010033 |
| adiabatic | aaronson-2018-qclec | Section 26.2, The Adiabatic Algorithm | https://www.scottaaronson.com/qclec.pdf#page=223 |
| adiabatic | aharonov-2007-adiabatic | Section 3, circuit-to-adiabatic simulation | https://arxiv.org/abs/quant-ph/0405098 |
| adiabatic | jansen-2007-adiabatic | Theorems 3–4, gap and derivative bounds | https://arxiv.org/abs/quant-ph/0603175 |
| topological-model | nayak-2008-anyons | Full review | https://arxiv.org/abs/0707.1889 |
| topological-model | freedman-2002-universal | Section 2, braid representations and density | https://arxiv.org/abs/quant-ph/0001108 |
| cv-model | lloyd-1999-cv | Full paper | https://arxiv.org/abs/quant-ph/9810082 |
| cv-model | braunstein-2005-cv | Section VI, Quantum Computation with Continuous Variables | https://arxiv.org/abs/quant-ph/0410100 |
| cv-model | bartlett-2002-gaussian | Theorem 2, efficient Gaussian simulation | https://arxiv.org/abs/quant-ph/0109047v2 |
| deutsch | watrous-2025-understanding | Quantum query algorithms: Deutsch's algorithm | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-algorithm |
| deutsch | aaronson-2018-qclec | Lecture 17.3, Deutsch's Algorithm | https://www.scottaaronson.com/qclec.pdf#page=138 |
| deutsch | cleve-1997-revisited | Section 2, exact modern Deutsch circuit | https://arxiv.org/abs/quant-ph/9708016 |
| deutsch-jozsa | watrous-2025-understanding | Quantum query algorithms: The Deutsch-Jozsa problem | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm#the-deutsch-jozsa-problem |
| deutsch-jozsa | deutsch-jozsa-1992 | The problem, its classical solution and the quantum solution with certainty | https://www.isical.ac.in/~rcbose/internship/lectures2016/rt08deutschjozsa.pdf#page=3 |
| deutsch-jozsa | cleve-1997-revisited | Section 3, Deutsch–Jozsa | https://arxiv.org/abs/quant-ph/9708016 |
| bernstein-vazirani | watrous-2025-understanding | Quantum query algorithms: The Bernstein-Vazirani problem | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm#the-bernstein-vazirani-problem |
| bernstein-vazirani | dewolf-notes | Section 2.4.2, Bernstein-Vazirani | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=31 |
| bernstein-vazirani | bernstein-1997-complexity | Section 8.4, the parity problem and Fourier sampling | https://people.eecs.berkeley.edu/~vazirani/pubs/bv.pdf#page=47 |
| simon | watrous-2025-understanding | Quantum query algorithms: Simon's algorithm | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm |
| simon | dewolf-notes | Chapter 3, Simon's Algorithm | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=35 |
| simon | simon-1997-power | Theorem 3.2 and Section 3.2 | https://www.cs.miami.edu/home/burt/learning/csc595.251/s0097539796298637.pdf#page=6 |
| hidden-shift | vandam-2006-shift | Full paper: hidden shift problems | https://arxiv.org/abs/quant-ph/0211140 |
| hidden-shift | roetteler-2008-bent | Theorem 6, bent hidden shifts | https://arxiv.org/abs/0811.3208 |
| hidden-shift | childs-2010-isogenies | Sections 1.1 and 5, isogeny hidden shift under GRH | https://arxiv.org/abs/1012.4019 |
| qft | watrous-2025-understanding | Phase estimation procedure: Quantum Fourier transform | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/phase-estimation-procedure#quantum-fourier-transform |
| qft | dewolf-notes | Section 4.4, The quantum Fourier transform | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=43 |
| qft | cleve-1997-revisited | Section 4 and Figure 5, Fourier circuit | https://arxiv.org/abs/quant-ph/9708016 |
| phase-estimation | watrous-2025-understanding | Phase estimation and factoring: Phase estimation procedure | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/phase-estimation-procedure |
| phase-estimation | dewolf-notes | Section 4.6, Application: phase estimation | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=45 |
| phase-estimation | cleve-1997-revisited | Section 5 and Appendix C, phase estimation | https://arxiv.org/abs/quant-ph/9708016 |
| iterative-qpe | lin-2022-notes | Section 3.2, Quantum phase estimation (Kitaev's method) | https://arxiv.org/abs/2201.08309 |
| iterative-qpe | dobsicek-2007-iterative | Full paper: iterative phase estimation | https://arxiv.org/abs/quant-ph/0610214 |
| iterative-qpe | kitaev-1995-stabilizer | Section 3, single-ancilla eigenvalue measurement | https://arxiv.org/abs/quant-ph/9511026 |
| order-finding | watrous-2025-understanding | Shor's algorithm: Order finding through phase estimation | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/shor-algorithm#order-finding-through-phase-estimation |
| order-finding | dewolf-notes | Section 5.3, Shor's period-finding algorithm | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=51 |
| order-finding | shor-1997-algorithms | Sections 4–5, Fourier sampling and continued fractions | https://arxiv.org/abs/quant-ph/9508027 |
| shor | watrous-2025-understanding | Shor's algorithm: Factoring by order finding | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/shor-algorithm#factoring-by-order-finding |
| shor | dewolf-notes | Section 5.2, Reduction from factoring to period-finding | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=49 |
| shor | shor-1997-algorithms | Sections 4–5, original factoring algorithm | https://arxiv.org/abs/quant-ph/9508027 |
| discrete-log | shor-1997-algorithms | Section 6, original discrete logarithm algorithm | https://arxiv.org/abs/quant-ph/9508027 |
| discrete-log | roetteler-2017-ecc | Section 3 and resource estimates | https://arxiv.org/abs/1706.06752 |
| discrete-log | haner-2026-ecdlog | Sections II.2–II.3 and tables 1–3, modeled resources per attempt | https://arxiv.org/abs/2609.05625v1 |
| abelian-hsp | dewolf-notes | Section 6.2, An efficient quantum algorithm if G is Abelian | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=59 |
| abelian-hsp | childs-notes | Section 6.1, The abelian HSP | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=33 |
| abelian-hsp | algorithm-zoo | Abelian Hidden Subgroup | https://quantumalgorithmzoo.org/#abelian_HSP |
| non-abelian-hsp | ettinger-1999-hsp | Theorem 1, bounded-error query bound | https://arxiv.org/abs/quant-ph/9901034 |
| non-abelian-hsp | moore-2005-strong-fourier | Section 6.2, strong Fourier bound | https://arxiv.org/abs/quant-ph/0501056 |
| non-abelian-hsp | moore-2005-multiregister | Theorem 1 and Sections 4–5, entangled measurements | https://arxiv.org/abs/quant-ph/0511149 |
| kuperberg | childs-notes | Chapter 13, Kuperberg's algorithm for the dihedral HSP | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=63 |
| kuperberg | childs-2010-algebraic | Section VII.F, The Kuperberg sieve | https://arxiv.org/abs/0812.0380 |
| kuperberg | kuperberg-2005-dihedral | Full paper: dihedral hidden subgroup algorithm | https://arxiv.org/abs/quant-ph/0302112 |
| pell-number-fields | hallgren-2007-pell | Theorem 2, regulator; Theorem 3 and Section 5, ideal and class group | https://public.csusm.edu/ssharif/crypto/Hallgren-Pell.pdf#page=12 |
| pell-number-fields | biasse-2016-classgroups | Theorems 1.1–1.3 and Sections 4–5 | https://fangsong.info/files/pubs/BS_SODA16.pdf#page=1 |
| pell-number-fields | eisentrager-2014-units | Theorems 5.7–6.1, continuous hidden subgroup | https://www.cse.psu.edu/~sjh26/units-stoc.pdf#page=1 |
| regev-factoring | regev-2025-factoring | Full paper: Regev's algorithm | https://arxiv.org/abs/2308.06572 |
| regev-factoring | ragavan-2024-factoring | Full paper: space-efficient version of Regev's algorithm | https://arxiv.org/abs/2310.00899 |
| regev-factoring | pilatte-2024-correctness | Theorems 1.1, 1.2 and 3.18, unconditional modified algorithms | https://arxiv.org/abs/2404.16450 |
| grover | watrous-2025-understanding | Grover's algorithm: Description of Grover's algorithm | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/grover-algorithm/grover-algorithm-description |
| grover | grover-1996-search | Original algorithm | https://arxiv.org/abs/quant-ph/9605043 |
| grover | bennett-1997-strengths | Section 3, query lower bound | https://arxiv.org/abs/quant-ph/9701001 |
| amplitude-amplification | dewolf-notes | Section 7.3, Amplitude amplification | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=68 |
| amplitude-amplification | lin-2022-notes | Section 2.3, Amplitude amplification | https://arxiv.org/abs/2201.08309 |
| amplitude-amplification | brassard-2002-amplification | Full paper: amplitude amplification and estimation | https://arxiv.org/abs/quant-ph/0005055 |
| quantum-counting | childs-notes | Section 19.3, Amplitude amplification and quantum counting | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=96 |
| quantum-counting | brassard-1998-counting | Full paper: quantum counting | https://arxiv.org/abs/quant-ph/9805082 |
| amplitude-estimation | lin-2022-notes | Section 4.2, Amplitude estimation | https://arxiv.org/abs/2201.08309 |
| amplitude-estimation | dalzell-2023-survey | Section 14.2, Amplitude estimation | https://arxiv.org/abs/2310.03011 |
| amplitude-estimation | brassard-2002-amplification | Full paper: amplitude amplification and estimation | https://arxiv.org/abs/quant-ph/0005055 |
| minimum-finding | durr-1996-minimum | Full paper: Durr-Hoyer minimum finding | https://arxiv.org/abs/quant-ph/9607014 |
| minimum-finding | dalzell-2023-survey | Section 4.1, Search algorithms a la Grover (minimum finding) | https://arxiv.org/abs/2310.03011 |
| collision-finding | brassard-1997-collision | Section 2, collision algorithm | https://arxiv.org/abs/quant-ph/9705002 |
| collision-finding | shi-2001-collision | Section 4, collision lower bound | https://arxiv.org/abs/quant-ph/0112086 |
| collision-finding | kutin-2005-collision | Section 3, small range proof | https://theoryofcomputing.org/articles/v001a002/v001a002.pdf#page=4 |
| backtracking | montanaro-2015-backtracking | Theorems 1–2, detection and finding | https://arxiv.org/abs/1509.02374 |
| backtracking | montanaro-2020-branch-bound | Theorem 1, branch and bound | https://arxiv.org/abs/1906.10375 |
| backtracking | ambainis-2019-dp | Section 3.1, hypercube path algorithm | https://arxiv.org/abs/1807.05209 |
| quantum-walks | dewolf-notes | Section 8.2, Quantum walks | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=76 |
| quantum-walks | kempe-2003-walks | Section III, The quantum random walk | https://arxiv.org/abs/quant-ph/0303081 |
| quantum-walks | aharonov-1993-walk | Original quantum random walk article, pp. 1687–1690 | https://ldavid.if.ufrj.br/wp-content/uploads/Aharonov.pdf#page=1 |
| ctqw | childs-notes | Section 17.1, Continuous-time quantum walk | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=81 |
| ctqw | kempe-2003-walks | Section III.B, Continuous time quantum random walk | https://arxiv.org/abs/quant-ph/0303081 |
| ctqw | farhi-1998-trees | Full paper: quantum walks on decision trees | https://arxiv.org/abs/quant-ph/9706062 |
| spatial-search | tulsi-2008-spatial | Section III, two-dimensional control-qubit search | https://arxiv.org/abs/0801.0497 |
| spatial-search | childs-2004-spatial | Full paper: spatial search by quantum walk | https://arxiv.org/abs/quant-ph/0306054 |
| spatial-search | li-2026-spatial | Theorem S3.2 and Section S4, local-search lower bound | https://arxiv.org/abs/2610.23560v1 |
| glued-trees | childs-notes | Section 17.4, Black-box traversal of the glued trees graph | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=83 |
| glued-trees | childs-2003-exponential | Full paper: exponential speedup by quantum walk | https://arxiv.org/abs/quant-ph/0209131 |
| szegedy-walk | childs-notes | Section 18.2, How to quantize a Markov chain | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=90 |
| szegedy-walk | szegedy-2004-walk | Spectral theorem for two reflections | https://arxiv.org/abs/quant-ph/0401053 |
| szegedy-walk | magniez-2011-search | Full paper: search via quantum walk (MNRS) | https://arxiv.org/abs/quant-ph/0608026 |
| element-distinctness | childs-notes | Section 20.1, Element distinctness | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=99 |
| element-distinctness | dewolf-notes | Section 8.3.2, Finding collisions (element distinctness) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=79 |
| element-distinctness | ambainis-2007-distinctness | Full paper: walk algorithm for element distinctness | https://arxiv.org/abs/quant-ph/0311001 |
| triangle-finding | legall-2014-triangle | Theorem 1.1, combinatorial approach | https://arxiv.org/abs/1407.0085 |
| triangle-finding | carette-2016-triangle | Theorem 5.2, extended learning graphs | https://arxiv.org/abs/1609.07786 |
| triangle-finding | cornelissen-2026-triangle | Theorem 1.1 and Section 5, query lower bound | https://arxiv.org/abs/2611.06751v1 |
| nand-tree | farhi-2008-nand | Sections II–IV, Hamiltonian NAND tree | https://arxiv.org/abs/quant-ph/0702144 |
| nand-tree | reichardt-2011-reflections | Formula evaluation via span programs | https://arxiv.org/abs/1005.1601 |
| nand-tree | childs-notes | Section 24.4, Formulas and games | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=125 |
| graph-queries | dalzell-2023-survey | Section 4.1, Search algorithms a la Grover (graph problems) | https://arxiv.org/abs/2310.03011 |
| graph-queries | durr-2006-graph | Full paper: query complexity of graph problems | https://arxiv.org/abs/quant-ph/0401091 |
| graph-queries | furrow-2008-panoply | Sections 2.4 and 3.6, improved weighted shortest-path query bound | https://arxiv.org/abs/quant-ph/0606127 |
| simulation | feynman-1982-simulation | Section 4, universal quantum simulators: a quantum computer can simulate a quantum system | https://www.ccsl.carleton.ca/~saran/other-papers/Feynman_SimulatingPhysicsWithComputers.pdf#page=8 |
| simulation | lloyd-1996-simulation | Local Hamiltonian simulation | https://fab.cba.mit.edu/classes/862.22/notes/computation/Lloyd-1996.pdf#page=1 |
| simulation | childs-notes | Section 27, Simulating Hamiltonian dynamics | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=141 |
| analog-simulation | georgescu-2014-simulation | Section IV.B, Analog quantum simulation | https://arxiv.org/abs/1308.6253 |
| analog-simulation | bernien-2017-simulator | Figure 6b, quench of the 51-atom array | https://arxiv.org/abs/1707.04344 |
| trotter | dewolf-notes | Section 9.2, Method 1: Lie-Suzuki-Trotter methods | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=84 |
| trotter | lin-2022-notes | Section 5.1, Trotter splitting | https://arxiv.org/abs/2201.08309 |
| trotter | childs-notes | Section 27.3, Product formulas | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=142 |
| qdrift | dalzell-2023-survey | Section 11.2, qDRIFT | https://arxiv.org/abs/2310.03011 |
| qdrift | campbell-2019-qdrift | Full paper: random compiler (qDRIFT) | https://arxiv.org/abs/1811.08017 |
| lcu | childs-2012-lcu | Linear combinations of unitaries | https://arxiv.org/abs/1202.5822 |
| lcu | berry-2015-taylor | Equations 1–15, Taylor-series simulation | https://arxiv.org/abs/1412.4687 |
| lcu | childs-notes | Section 28.3, Linear combinations of unitaries | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=148 |
| block-encoding | dewolf-notes | Section 9.4, Method 3: Transforming block-encoded matrices | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=88 |
| block-encoding | lin-2022-notes | Section 6.2, Block encoding | https://arxiv.org/abs/2201.08309 |
| block-encoding | dalzell-2023-survey | Section 10.1, Block-encodings | https://arxiv.org/abs/2310.03011 |
| qsp | childs-notes | Section 29.2, Quantum signal processing | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=152 |
| qsp | lin-2022-notes | Section 7.6, Quantum signal processing | https://arxiv.org/abs/2201.08309 |
| qsp | dalzell-2023-survey | Section 10.3, Quantum signal processing | https://arxiv.org/abs/2310.03011 |
| qubitization | childs-notes | Section 29.3, Qubitization | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=154 |
| qubitization | lin-2022-notes | Section 7.1, Qubitization of Hermitian matrices | https://arxiv.org/abs/2201.08309 |
| qubitization | low-2019-qubitization | Full paper: Hamiltonian simulation by qubitization | https://arxiv.org/abs/1610.06546 |
| qsvt | lin-2022-notes | Section 8.3, Quantum singular value transformation | https://arxiv.org/abs/2201.08309 |
| qsvt | dalzell-2023-survey | Section 10.5, Quantum singular value transformation | https://arxiv.org/abs/2310.03011 |
| qsvt | gilyen-2019-qsvt | Full paper: QSVT | https://arxiv.org/abs/1806.01838 |
| fermion-mapping | mcardle-2020-chemistry | Section IV.B, Second quantised encoding methods (Jordan-Wigner, Bravyi-Kitaev) | https://arxiv.org/abs/1808.10402 |
| fermion-mapping | seeley-2012-bk | Full paper: Jordan-Wigner and Bravyi-Kitaev mappings | https://arxiv.org/abs/1208.5986 |
| electronic-structure | dalzell-2023-survey | Section 2.1, Simulating electrons in molecules and materials | https://arxiv.org/abs/2310.03011 |
| electronic-structure | mcardle-2020-chemistry | Section V.A, Quantum phase estimation | https://arxiv.org/abs/1808.10402 |
| electronic-structure | aspuruguzik-2005-energies | Full paper: molecular energies by phase estimation | https://arxiv.org/abs/quant-ph/0604193 |
| ground-state-prep | lin-2022-notes | Section 7.8, Application: Ground state preparation | https://arxiv.org/abs/2201.08309 |
| ground-state-prep | lin-2020-groundstate | Full paper: near-optimal ground state preparation | https://arxiv.org/abs/2002.12508 |
| early-ft-qpe | wang-2023-groundenergy | Full paper: short-depth ground energy estimation | https://arxiv.org/abs/2209.06811 |
| early-ft-qpe | ding-2023-multiple | Full paper: multiple eigenvalues with short circuits (QMEGS) | https://arxiv.org/abs/2303.05714 |
| femoco | dalzell-2023-survey | Section 2.1, Existing resource estimates (FeMoco) | https://arxiv.org/abs/2310.03011 |
| femoco | reiher-2017-femoco | Full paper: FeMoco reaction mechanisms | https://arxiv.org/abs/1605.03590 |
| condensed-matter | dalzell-2023-survey | Section 1.1, Fermi-Hubbard model | https://arxiv.org/abs/2310.03011 |
| condensed-matter | dalzell-2023-survey | Section 1.2, Spin models | https://arxiv.org/abs/2310.03011 |
| condensed-matter | kivlichan-2020-trotter | Full paper: Trotter simulation of correlated electrons | https://arxiv.org/abs/1902.10673 |
| lattice-gauge | dalzell-2023-survey | Section 3.1, Quantum field theories | https://arxiv.org/abs/2310.03011 |
| lattice-gauge | jordan-2012-qft | Full paper: quantum algorithms for quantum field theories | https://arxiv.org/abs/1111.3633 |
| lattice-gauge | preskill-2018-qft | Section 4.4, limits of rigorous continuum-error estimates | https://arxiv.org/abs/1811.10085 |
| gibbs-sampling | dalzell-2023-survey | Section 15, Gibbs sampling | https://arxiv.org/abs/2310.03011 |
| gibbs-sampling | chen-2023-gibbs | Full paper: exact noncommutative Gibbs sampler | https://arxiv.org/abs/2311.09207 |
| gibbs-sampling | temme-2011-metropolis | Full paper: quantum Metropolis sampling | https://arxiv.org/abs/0911.3635 |
| hamiltonian-learning | huang-2023-heisenberg | Full paper: Heisenberg-limited Hamiltonian learning | https://arxiv.org/abs/2210.03030 |
| hamiltonian-learning | anshu-2021-learning | Full paper: sample-efficient learning of many-body systems | https://arxiv.org/abs/2004.07266 |
| hhl | harrow-2009-linear-systems | Full paper: Quantum algorithm for solving linear systems of equations | https://arxiv.org/abs/0811.3171 |
| hhl | dewolf-notes | Section 10.2, The basic HHL algorithm for linear systems | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=96 |
| hhl | aaronson-2015-fineprint | Full article: the caveats of HHL | https://www.scottaaronson.com/papers/qml.pdf |
| linear-solvers | dalzell-2023-survey | Section 18, Quantum linear system solvers | https://arxiv.org/abs/2310.03011 |
| linear-solvers | lin-2022-notes | Section 8.4, Application: Solve linear systems of equations | https://arxiv.org/abs/2201.08309 |
| linear-solvers | childs-2017-linear | Full paper: linear systems with better precision (CKS) | https://arxiv.org/abs/1511.02306 |
| differential-equations | dalzell-2023-survey | Section 7, Solving differential equations | https://arxiv.org/abs/2310.03011 |
| differential-equations | lin-2022-notes | Section 4.5, Solve linear differential equations | https://arxiv.org/abs/2201.08309 |
| differential-equations | liu-2021-nonlinear | Full paper: dissipative nonlinear differential equations | https://arxiv.org/abs/2011.03185 |
| gradient-estimation | dalzell-2023-survey | Section 19, Quantum gradient estimation | https://arxiv.org/abs/2310.03011 |
| gradient-estimation | algorithm-zoo | Gradient Estimation and Learning Polynomials | https://quantumalgorithmzoo.org/#gradients |
| gradient-estimation | jordan-2005-gradient | Full paper: Jordan's gradient algorithm | https://arxiv.org/abs/quant-ph/0405146 |
| adiabatic-optimization | aaronson-2018-qclec | Lecture 26.2, The Adiabatic Algorithm | https://www.scottaaronson.com/qclec.pdf#page=223 |
| adiabatic-optimization | childs-notes | Section 31.1, An adiabatic optimization algorithm | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=165 |
| adiabatic-optimization | dalzell-2023-survey | Section 16, Quantum adiabatic algorithm | https://arxiv.org/abs/2310.03011 |
| qaoa | farhi-2014-qaoa | Full paper: the original QAOA | https://arxiv.org/abs/1411.4028 |
| qaoa | blekos-2024-qaoa | Section 2.5, The Quantum Approximate Optimization Algorithm (QAOA) | https://arxiv.org/abs/2306.09198 |
| qaoa-variants | blekos-2024-qaoa | Section 3.1, Ansatz Variants | https://arxiv.org/abs/2306.09198 |
| qaoa-variants | egger-2021-warmstart | Full paper: warm-starting quantum optimization | https://arxiv.org/abs/2009.10095 |
| dqi | jordan-2025-dqi | Full paper: optimization through Fourier transformation and decoding | https://arxiv.org/abs/2408.08292 |
| dqi | kramer-2026-folded-dqi | Theorem 1, folded oracle query separation | https://arxiv.org/abs/2610.02145 |
| dqi | sun-2026-worst-opi | Corollary 1.6, limits of original semicircle guarantee | https://arxiv.org/abs/2604.09533 |
| sdp-solvers | dalzell-2023-survey | Section 5.2, Conic programming: Solving LPs, SOCPs, and SDPs | https://arxiv.org/abs/2310.03011 |
| sdp-solvers | vanapeldoorn-2020-sdp | Full paper: quantum SDP solvers | https://quantum-journal.org/papers/q-2020-02-14-230/pdf/ |
| sdp-solvers | algorithm-zoo | Semidefinite Programming | https://quantumalgorithmzoo.org/#semidefinite |
| variational | ibm-variational-course | Variational algorithms | https://quantum.cloud.ibm.com/learning/en/courses/variational-algorithm-design/variational-algorithms |
| variational | dewolf-notes | Section 19.4.1, Variational quantum algorithms | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=181 |
| variational | cerezo-2021-vqa | Full review: variational quantum algorithms | https://arxiv.org/abs/2012.09265 |
| ansatz | ibm-variational-course | Ansaetze and variational forms | https://quantum.cloud.ibm.com/learning/en/courses/variational-algorithm-design/ansaetze-and-variational-forms |
| ansatz | cerezo-2021-vqa | Section II.B, Ansatzes | https://arxiv.org/abs/2012.09265 |
| parameter-shift | schuld-2019-gradients | Full paper: analytic gradients on hardware | https://arxiv.org/abs/1811.11184 |
| parameter-shift | cerezo-2021-vqa | Section II.C.1, Parameter-shift rule | https://arxiv.org/abs/2012.09265 |
| parameter-shift | mitarai-2018-learning | Full paper: quantum circuit learning | https://arxiv.org/abs/1803.00745 |
| vqe | ibm-variational-course | Instances and extensions: Variational Quantum Eigensolver (VQE) | https://quantum.cloud.ibm.com/learning/en/courses/variational-algorithm-design/instances-and-extensions#variational-quantum-eigensolver-vqe |
| vqe | peruzzo-2014-vqe | Algorithms 1–2 and Figure 1 | https://arxiv.org/abs/1304.3061 |
| vqe | tilly-2022-vqe | Section 5, Measurement and optimization | https://arxiv.org/abs/2111.05176 |
| adapt-vqe | bharti-2022-nisq | ADAPT-VQE (in Resource-aware circuit design) | https://arxiv.org/abs/2101.08448 |
| vqd | higgott-2019-excited | Full paper: variational quantum deflation | https://quantum-journal.org/papers/q-2019-07-01-156/pdf/ |
| vqd | nakanishi-2018-subspace | Section II.C, weighted SSVQE | https://arxiv.org/abs/1810.09434 |
| vqd | ibm-variational-course | Instances and extensions: Subspace Search VQE (SSVQE) | https://quantum.cloud.ibm.com/learning/en/courses/variational-algorithm-design/instances-and-extensions#subspace-search-vqe-ssvqe |
| imaginary-time | motta-2020-qite | Full paper: quantum imaginary time evolution (QITE) | https://arxiv.org/abs/1901.07653 |
| subspace-methods | ibm-diagonalization-course | Krylov quantum diagonalization | https://quantum.cloud.ibm.com/learning/en/courses/quantum-diagonalization-algorithms/krylov |
| subspace-methods | ibm-diagonalization-course | Sample-based Quantum Diagonalization (SQD) | https://quantum.cloud.ibm.com/learning/en/courses/quantum-diagonalization-algorithms/sqd-overview |
| subspace-methods | mcclean-2017-hierarchy | Full paper: quantum subspace expansion | https://arxiv.org/abs/1603.05681 |
| barren-plateaus | larocca-2025-barren | Full review: barren plateaus | https://arxiv.org/abs/2405.00781 |
| barren-plateaus | ibm-variational-course | Optimization loops: Barren Plateaus | https://quantum.cloud.ibm.com/learning/en/courses/variational-algorithm-design/optimization-loops#barren-plateaus |
| barren-plateaus | cerezo-2021-vqa | Section IV.A.1, Barren plateaus | https://arxiv.org/abs/2012.09265 |
| data-encoding | ibm-qml-course | Data encoding: Methods of encoding | https://quantum.cloud.ibm.com/learning/en/courses/quantum-machine-learning/data-encoding#methods-of-encoding |
| data-encoding | dalzell-2023-survey | Section 17.2, Preparing quantum states from classical data | https://arxiv.org/abs/2310.03011 |
| quantum-kernels | ibm-qml-course | Quantum kernels: Introduction to quantum kernels | https://quantum.cloud.ibm.com/learning/en/courses/quantum-machine-learning/quantum-kernel-methods#introduction-to-quantum-kernels |
| quantum-kernels | havlicek-2019-feature | Full paper: quantum enhanced feature spaces | https://arxiv.org/abs/1804.11326 |
| quantum-kernels | schuld-2019-feature | Full paper: kernels in feature Hilbert spaces | https://arxiv.org/abs/1803.07128 |
| qnn | ibm-qml-course | Quantum variational circuits and quantum neural networks | https://quantum.cloud.ibm.com/learning/en/courses/quantum-machine-learning/qvc-qnn |
| qnn | farhi-2018-qnn | Full paper: classification with QNNs | https://arxiv.org/abs/1802.06002 |
| qnn | cong-2019-qcnn | Full paper: quantum convolutional neural networks | https://arxiv.org/abs/1810.03787 |
| quantum-generative | dalzell-2023-survey | Section 9.2, Quantum machine learning via energy-based models | https://arxiv.org/abs/2310.03011 |
| quantum-generative | liu-2018-born | Full paper: quantum circuit Born machines | https://arxiv.org/abs/1804.04168 |
| qpca | dewolf-notes | Section 19.3, Unsupervised learning from quantum data (quantum PCA) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=179 |
| qpca | lloyd-2014-qpca | Full paper: quantum principal component analysis | https://arxiv.org/abs/1307.0401 |
| recommendation | tang-2019-recommendation | Full paper: the dequantized recommendation algorithm | https://arxiv.org/abs/1807.04271 |
| recommendation | dewolf-notes | Section 19.4.2, Some provable quantum speed-ups for optimization (recommendation systems) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=182 |
| recommendation | kerenidis-2017-recommendation | Theorems 5.1–5.3, recommendation sampling | https://arxiv.org/abs/1603.08675 |
| tda | dalzell-2023-survey | Section 9.4, Topological data analysis | https://arxiv.org/abs/2310.03011 |
| classical-shadows | huang-2020-shadows | Full paper: classical shadows | https://arxiv.org/abs/2002.08953 |
| classical-shadows | dalzell-2023-survey | Section 21, Quantum tomography (classical shadows) | https://arxiv.org/abs/2310.03011 |
| classical-shadows | aaronson-2018-shadow-tomography | Theorem 2, shadow tomography | https://arxiv.org/abs/1711.01053 |
| quantum-data-advantage | huang-2021-bounds | Full paper: bounds on quantum advantage in learning | https://arxiv.org/abs/2101.02464 |
| quantum-data-advantage | huang-2022-experiments | Full paper: quantum advantage in learning from experiments | https://arxiv.org/abs/2112.00778 |
| quantum-data-advantage | chen-2024-pauli | Theorem 2, two-copy Pauli estimation | https://arxiv.org/abs/2404.19105 |
| mc-speedup | montanaro-2015-montecarlo | Full paper: quantum speedup of Monte Carlo methods | https://arxiv.org/abs/1504.06987 |
| mc-speedup | dalzell-2023-survey | Section 8.2, Monte Carlo methods: Option pricing | https://arxiv.org/abs/2310.03011 |
| option-pricing | dalzell-2023-survey | Section 8.2, Monte Carlo methods: Option pricing | https://arxiv.org/abs/2310.03011 |
| option-pricing | stamatopoulos-2020-option | Full paper: option pricing using quantum computers | https://quantum-journal.org/papers/q-2020-07-06-291/pdf/ |
| option-pricing | chakrabarti-2021-threshold | Full paper: threshold for advantage in derivative pricing | https://quantum-journal.org/papers/q-2021-06-01-463/pdf/ |
| markov-speedup | childs-notes | Section 18.4, Hitting times | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=92 |
| markov-speedup | somma-2008-annealing | Full paper: quantum simulated annealing | https://arxiv.org/abs/0712.1008 |
| markov-speedup | wocjan-2008-sampling | Full paper: speed-up via quantum sampling | https://arxiv.org/abs/0804.4259 |
| rcs | harrow-2017-supremacy | Section: Random quantum circuits | https://arxiv.org/abs/1809.07442 |
| rcs | boixo-2018-supremacy | Full paper: characterizing supremacy in near-term devices | https://arxiv.org/abs/1608.00263 |
| rcs | arute-2019-supplementary | Section VII, Quantum circuits | https://arxiv.org/abs/1910.11333 |
| xeb | arute-2019-supplementary | Section IV, XEB theory | https://arxiv.org/abs/1910.11333 |
| xeb | boixo-2018-supremacy | Full paper: cross entropy benchmarking | https://arxiv.org/abs/1608.00263 |
| xeb | hangleiter-2023-sampling | Section V.B, Sample-efficient classical verification via cross-entropy | https://arxiv.org/abs/2206.04079 |
| boson-sampling | harrow-2017-supremacy | Section: Boson sampling | https://arxiv.org/abs/1809.07442 |
| boson-sampling | hangleiter-2023-sampling | Section II.C, Boson sampling | https://arxiv.org/abs/2206.04079 |
| gbs | hamilton-2017-gbs | Full paper: Gaussian boson sampling | https://arxiv.org/abs/1612.01199 |
| gbs | zhong-2020-jiuzhang | Full paper: Jiuzhang experiment | https://arxiv.org/abs/2012.01625 |
| gbs | hangleiter-2023-sampling | Section II.D, Gaussian boson sampling | https://arxiv.org/abs/2206.04079 |
| iqp | bremner-2011-iqp | Full paper: IQP sampling and the polynomial hierarchy | https://arxiv.org/abs/1005.1407 |
| iqp | shepherd-2009-iqp | Full paper: instantaneous quantum computation | https://arxiv.org/abs/0809.0847 |
| iqp | harrow-2017-supremacy | IQP circuits (Figure 2, Example of an IQP circuit) | https://arxiv.org/abs/1809.07442 |
| otoc-echoes | mi-2021-scrambling | Full paper: OTOCs on a quantum processor | https://arxiv.org/abs/2101.08870 |
| otoc-echoes | abanin-2025-echoes | Full paper: Google 2025 quantum echoes | https://arxiv.org/abs/2506.10191 |
| otoc-echoes | liu-2026-otoc-classical | Full preprint: classical estimation of typical 1D OTOCs | https://arxiv.org/abs/2611.12773 |
| simon-attacks | kaplan-2016-symmetric | Full paper: breaking symmetric crypto with period finding | https://arxiv.org/abs/1602.05973 |
| state-prep | dalzell-2023-survey | Section 17.2, Preparing quantum states from classical data | https://arxiv.org/abs/2310.03011 |
| state-prep | grover-2002-superpositions | Full paper: Grover-Rudolph state preparation | https://arxiv.org/abs/quant-ph/0208112 |
| state-prep | mottonen-2005-uniformly | Full paper: uniformly controlled rotations | https://arxiv.org/abs/quant-ph/0407010 |
| qram | dalzell-2023-survey | Section 17.1, Quantum random access memory | https://arxiv.org/abs/2310.03011 |
| qram | jaques-2025-qram | Full paper: QRAM survey and critique | https://quantum-journal.org/papers/q-2025-12-02-1922/pdf/ |
| qram | giovannetti-2008-qram | Full paper: bucket-brigade QRAM | https://arxiv.org/abs/0708.1879 |
| jones-polynomial | childs-notes | Section 16.2, The Jones polynomial | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=75 |
| jones-polynomial | aharonov-2009-jones | Full paper: polynomial algorithm for the Jones polynomial | https://arxiv.org/abs/quant-ph/0511096 |
| jones-polynomial | laakkonen-2026-jones | Section II.C, hardware benchmark and projected crossover | https://arxiv.org/abs/2503.05625 |
| complexity-basics | aaronson-2018-qclec | Lecture 24.3, Quantum Complexity Theory | https://www.scottaaronson.com/qclec.pdf#page=204 |
| complexity-basics | watrous-2006-qcnotes | Lecture 22: Promise problems and complexity classes | https://cs.uwaterloo.ca/~watrous/QC-notes/QC-notes.22.pdf#page=1 |
| complexity-basics | dewolf-notes | Section 13.2, Classical and quantum complexity classes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=122 |
| speedup-types | aaronson-2018-qclec | Lecture 17.1, Quantum Query Complexity | https://www.scottaaronson.com/qclec.pdf#page=133 |
| speedup-types | hoefler-2023-disentangling | Full article: which speedups pay off in practice | https://arxiv.org/abs/2307.00523 |
| extended-church-turing | aaronson-2018-qclec | Lecture 1: Course Introduction and The Extended Church-Turing Thesis | https://www.scottaaronson.com/qclec.pdf#page=7 |
| extended-church-turing | sep-church-turing | Section 6.2, Computational complexity: the Extended Church-Turing thesis | https://plato.stanford.edu/entries/church-turing/#CompCompExteChurTuriThes |
| limits | aaronson-2018-qclec | Lecture 25.1, Quantum Algorithms for NP-complete Problems | https://www.scottaaronson.com/qclec.pdf#page=207 |
| limits | dewolf-notes | Section 15.2, Quantum encodings and their limits (Holevo) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=140 |
| limits | bennett-1997-strengths | Section 3, black-box search lower bound | https://arxiv.org/abs/quant-ph/9701001 |
| query-model | childs-notes | Section 21.1, Quantum query complexity | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=105 |
| query-model | dewolf-notes | Section 11.1, Introduction (query lower bounds) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=101 |
| query-model | cleve-1997-revisited | Section 3, the one-query parity circuit | https://arxiv.org/abs/quant-ph/9708016 |
| bqp | fortnow-1999-quantum | Theorem 3.1 and Corollary 3.5, counting-class containment | https://arxiv.org/abs/cs/9811023 |
| bqp | watrous-2006-qcnotes | Lecture 22: BQP | https://cs.uwaterloo.ca/~watrous/QC-notes/QC-notes.22.pdf#page=4 |
| bqp | dewolf-notes | Section 13.2, Classical and quantum complexity classes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=122 |
| bqp-vs-np | aaronson-2018-qclec | Lecture 25.1, Quantum Algorithms for NP-complete Problems | https://www.scottaaronson.com/qclec.pdf#page=207 |
| bqp-vs-np | aaronson-2005-npcomplete | Section 4, Quantum Computing | https://arxiv.org/abs/quant-ph/0502072 |
| bqp-vs-np | bennett-1997-strengths | Full paper: BBBV, strengths and weaknesses of quantum computing | https://arxiv.org/abs/quant-ph/9701001 |
| bbbv | aaronson-2018-qclec | Lecture 23.1, The BBBV Theorem | https://www.scottaaronson.com/qclec.pdf#page=189 |
| bbbv | lin-2022-notes | Section 2.4, Lower bound of query complexity | https://arxiv.org/abs/2201.08309 |
| bbbv | bennett-1997-strengths | Full paper: BBBV, strengths and weaknesses of quantum computing | https://arxiv.org/abs/quant-ph/9701001 |
| polynomial-method | dewolf-notes | Section 11.2, The polynomial method | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=102 |
| polynomial-method | childs-notes | Section 21.3, Quantum algorithms and polynomials | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=106 |
| polynomial-method | beals-2001-polynomials | Full paper: quantum lower bounds by polynomials | https://arxiv.org/abs/quant-ph/9802049 |
| adversary-method | spalek-2006-adversary | Certificate complexity barrier for total functions | https://arxiv.org/abs/quant-ph/0409116 |
| adversary-method | hoyer-2006-weights | Full paper: Signed adversary weights | https://arxiv.org/abs/quant-ph/0611054 |
| adversary-method | dewolf-notes | Section 12.1, The generalized adversary bound | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=111 |
| speedup-needs-structure | beals-2001-polynomials | Section 5, Polynomial relation between classical and quantum complexity | https://arxiv.org/abs/quant-ph/9802049 |
| oracle-separations | bernstein-1997-complexity | Section 8.4, Fourier Sampling and the power of QTMs | https://people.eecs.berkeley.edu/~vazirani/pubs/bv.pdf#page=45 |
| oracle-separations | raz-2018-oracle | Appendix A: proof of Corollary 1.5 (oracle separation of BQP and PH) | https://par.nsf.gov/servlets/purl/10121211#page=10 |
| oracle-separations | dewolf-notes | Section 3.3.2, Lower bound (classical algorithms for Simon's problem) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=37 |
| forrelation | aaronson-2018-forrelation | Full paper: Forrelation | https://arxiv.org/abs/1411.5729 |
| forrelation | raz-2018-oracle | Theorem 1.1 and Corollary 1.5: distributional bound and oracle separation | https://par.nsf.gov/servlets/purl/10121211#page=2 |
| model-equivalence | raussendorf-2001-oneway | Full paper: one-way quantum computing | https://arxiv.org/abs/quant-ph/0010033 |
| model-equivalence | childs-2008-universalwalk | Full paper: Universal continuous-time quantum walks | https://arxiv.org/abs/0806.1972 |
| model-equivalence | aharonov-2007-adiabatic | Full paper: adiabatic equals circuit model | https://arxiv.org/abs/quant-ph/0405098 |
| bqp-complete | lloyd-1996-simulation | Efficient simulation of local quantum systems | https://fab.cba.mit.edu/classes/862.22/notes/computation/Lloyd-1996.pdf#page=1 |
| bqp-complete | wocjan-2006-bqpcomplete | Sections 2.1, 3–4, spectral sampling and estimation | https://arxiv.org/abs/quant-ph/0606179v1 |
| bqp-complete | aharonov-2009-jones | Full paper: Jones polynomial algorithm | https://arxiv.org/abs/quant-ph/0511096 |
| dqc1 | complexity-zoo | DQC1: Deterministic Quantum Computing with 1 Clean Bit | https://complexityzoo.net/Complexity_Zoo:D#dqc1 |
| dqc1 | knill-1998-dqc1 | Full paper: the power of one bit of quantum information | https://arxiv.org/abs/quant-ph/9802037 |
| dqc1 | shor-2008-dqc1 | Full paper: Jones polynomials are DQC1-complete | https://arxiv.org/abs/0707.2831 |
| qma | dewolf-notes | Section 14.1, Quantum Merlin-Arthur (QMA) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=127 |
| qma | watrous-2006-qcnotes | Lecture 22: Quantum proofs: QMA | https://cs.uwaterloo.ca/~watrous/QC-notes/QC-notes.22.pdf#page=6 |
| qma | complexity-zoo | QMA: Quantum MA | https://complexityzoo.net/Complexity_Zoo:Q#qma |
| local-hamiltonian | dewolf-notes | Section 14.3, Local Hamiltonian is QMA-complete | https://arxiv.org/pdf/1907.09415v6#page=130 |
| local-hamiltonian | kempe-2006-local | Full paper: complexity of the local Hamiltonian problem | https://arxiv.org/abs/quant-ph/0406180 |
| local-hamiltonian | gharibian-2022-guided | Full paper: guided local Hamiltonian is BQP-complete | https://arxiv.org/abs/2111.09079 |
| postbqp | aaronson-2005-postselection | Full paper: PostBQP = PP | https://arxiv.org/abs/quant-ph/0412187 |
| postbqp | complexity-zoo | PostBQP: BQP With Postselection | https://complexityzoo.net/Complexity_Zoo:P#postbqp |
| postbqp | bremner-2011-iqp | Full paper: postselection and IQP sampling hardness | https://arxiv.org/abs/1005.1407 |
| supremacy-arguments | aaronson-2013-linear-optics | Exact boson sampling and the polynomial hierarchy | https://arxiv.org/abs/1011.3245 |
| supremacy-arguments | hangleiter-2023-sampling | Full review: computational advantage of quantum random sampling | https://arxiv.org/abs/2206.04079 |
| supremacy-arguments | bouland-2019-rcs | Full paper: complexity of random circuit sampling | https://arxiv.org/abs/1803.04402 |
| proofs-of-quantumness | brakerski-2021-quantumness | Full paper: cryptographic test of quantumness | https://arxiv.org/abs/1804.00640 |
| proofs-of-quantumness | yamakawa-2022-verifiable | Full paper: Random-oracle proof of quantumness | https://arxiv.org/abs/2204.02063 |
| verification | mahadev-2022-verification | Full paper: classical verification of quantum computations | https://arxiv.org/abs/1804.01082 |
| verification | fitzsimons-2012-verifiable | Full paper: Trap-based verification | https://arxiv.org/abs/1203.5217 |
| dequantization | tang-2019-recommendation | Full paper: quantum-inspired recommendation algorithm | https://arxiv.org/abs/1807.04271 |
| dequantization | chia-2022-dequantizing | Full paper: sampling framework for dequantizing QML | https://arxiv.org/abs/1910.06151 |
| dequantization | dewolf-notes | Section 19.4.2, recommendation-system dequantization | https://arxiv.org/pdf/1907.09415v6#page=182 |
| noise-limits | stilckfranca-2021-limitations | Full paper: limits of optimization on noisy devices | https://arxiv.org/abs/2009.05532 |
| noise-limits | aharonov-2022-noisyrcs | Full paper: Classical noisy circuit sampling | https://arxiv.org/abs/2211.03999 |
| noise-limits | chen-2022-nisq | Full paper: NISQ complexity under explicit noise assumptions | https://arxiv.org/abs/2210.07234 |
| no-fast-forwarding | childs-notes | Section 28.1, No fast-forwarding | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=147 |
| no-fast-forwarding | atia-2016-fastforward | Full paper: Fast-forwarding special Hamiltonians | https://arxiv.org/abs/1610.09619 |
| no-fast-forwarding | berry-2007-sparse | Section IV, Linear limit on simulation time | https://arxiv.org/abs/quant-ph/0508139 |
| fine-print | aaronson-2015-fineprint | Full article: Read the Fine Print | https://www.scottaaronson.com/papers/qml.pdf |
| fine-print | hoefler-2023-disentangling | Full article: data loading and speedup limits | https://arxiv.org/abs/2307.00523 |
| fine-print | dalzell-2023-survey | Introduction (end-to-end costs) | https://arxiv.org/abs/2310.03011 |
| proving-advantage | lanes-2025-framework | Section II, Definition of quantum advantage | https://arxiv.org/abs/2506.20658 |
| proving-advantage | hoefler-2023-disentangling | Full article: compare with the best classical method | https://arxiv.org/abs/2307.00523 |
| no-go-theorems | aaronson-2018-qclec | Lecture 6, Mixed States: the No-Communication Theorem | https://www.scottaaronson.com/qclec.pdf#page=46 |
| no-go-theorems | barnum-1996-broadcast | Full paper: no broadcasting of noncommuting mixed states | https://arxiv.org/abs/quant-ph/9511010 |
| no-go-theorems | pati-2000-deleting | Full paper: no-deleting theorem | https://arxiv.org/abs/quant-ph/9911090 |
| hypothesis-testing | tomamichel-2016-finite | Section 7.1, Binary Quantum Hypothesis Testing | https://arxiv.org/pdf/1504.00233v5#page=113 |
| hypothesis-testing | khatri-2020-principles | Section 5.3, Quantum Hypothesis Testing | https://arxiv.org/pdf/2011.04672v3#page=246 |
| hypothesis-testing | audenaert-2007-chernoff | Full paper: quantum Chernoff bound | https://arxiv.org/abs/quant-ph/0610027v1 |
| shannon-entropy | ocw-2008-entropy | Chapter 5, Section 5.6, Information | https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/9921b96adbff86032bdf478cabe5d187_MIT6_050JS08_chapter5.pdf#page=7 |
| shannon-entropy | duchi-2023-information | Section 2.4.2, Theorems 2.4.2 and 2.4.3 (Kraft-McMillan and entropy bound) | https://web.stanford.edu/class/stats311/lecture-notes.pdf#page=36 |
| shannon-entropy | shannon-1948-communication | Sections 9–10, the binary code from cumulative probabilities and the discussion of examples | https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf#page=17 |
| von-neumann-entropy | aaronson-2018-qclec | Section 11.2, Von Neumann Entropy | https://www.scottaaronson.com/qclec.pdf#page=77 |
| von-neumann-entropy | preskill-2016-shannon | Section 10.2, Von Neumann Entropy | https://arxiv.org/abs/1604.07450v5 |
| von-neumann-entropy | wilde-qit | Section 11.1, Quantum Entropy | https://arxiv.org/abs/1106.1445v8 |
| entropy-family | watrous-tqi | Section 5.2.1, Definitions of quantum entropic functions | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=273 |
| entropy-family | wilde-qit | Section 11.4.2, Negative Conditional Quantum Entropy | https://arxiv.org/pdf/1106.1445v8#page=330 |
| entropy-family | horodecki-2005-partial | Full paper: negative quantum information | https://arxiv.org/abs/quant-ph/0505062v1 |
| strong-subadditivity | watrous-tqi | Section 5.2.3, Strong subadditivity of von Neumann entropy | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=289 |
| strong-subadditivity | preskill-2016-shannon | Section 10.2.3, Strong subadditivity | https://arxiv.org/abs/1604.07450v5 |
| strong-subadditivity | nielsen-2004-ssa | Full paper: a simple proof of strong subadditivity | https://arxiv.org/abs/quant-ph/0408130v3 |
| data-processing | watrous-tqi | Section 5.2.3, Monotonicity of quantum relative entropy | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=288 |
| data-processing | wilde-qit | Section 11.9.2, Quantum Data Processing | https://arxiv.org/pdf/1106.1445v8#page=351 |
| data-processing | preskill-2016-shannon | Section 10.2.4, Monotonicity of mutual information | https://arxiv.org/pdf/1604.07450v5#page=25 |
| one-shot-entropies | tomamichel-2016-finite | Section 6.1, Min- and Max-Entropy | https://arxiv.org/pdf/1504.00233v5#page=91 |
| one-shot-entropies | tomamichel-2016-finite | Section 6.2, Smooth Entropies | https://arxiv.org/pdf/1504.00233v5#page=97 |
| one-shot-entropies | konig-2009-operational | Full paper: operational meaning of min- and max-entropy | https://arxiv.org/abs/0807.1338v2 |
| entropic-uncertainty | preskill-2016-shannon | Section 10.2.7, Entropic uncertainty relations | https://arxiv.org/pdf/1604.07450v5#page=28 |
| entropic-uncertainty | coles-2017-entropic | Section IV, Uncertainty given a memory system | https://qutech.nl/wp-content/uploads/2017/03/Entropic-uncertainty-relations-and-their-applications-1.pdf#page=21 |
| entropic-uncertainty | berta-2010-memory | Full paper: uncertainty with quantum memory | https://arxiv.org/abs/0909.0950 |
| open-systems | manzano-2020-lindblad | Full paper: a short introduction to the Lindblad master equation | https://arxiv.org/abs/1906.04478 |
| open-systems | lidar-2019-open | Section IX, Derivation of the Lindblad equation from a short time expansion of quantum maps | https://arxiv.org/pdf/1902.00967v2#page=45 |
| holevo-bound | dewolf-notes | Section 15.2, Quantum encodings and their limits (Holevo's theorem) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=140 |
| holevo-bound | preskill-2016-shannon | Section 10.6.2, Holevo bound | https://arxiv.org/pdf/1604.07450v5#page=47 |
| holevo-bound | watrous-tqi | Section 5.3.3, Holevo's theorem (Theorem 5.49) | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=307 |
| random-access-codes | dewolf-notes | Section 15.2, Random access codes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=141 |
| random-access-codes | ambainis-2002-dense | Full paper: dense quantum coding | https://arxiv.org/abs/quant-ph/9804043 |
| random-access-codes | nayak-1999-rac | Full paper: the Nayak bound | https://arxiv.org/abs/quant-ph/9904093v3 |
| schumacher | schumacher-1995-coding | Full paper: Quantum coding | https://www.cpt.univ-mrs.fr/~verga/pdfs/Schumacher-1995uq.pdf#page=1 |
| schumacher | wilde-qit | Section 18.2, The Quantum Data-Compression Theorem | https://arxiv.org/pdf/1106.1445v8#page=524 |
| schumacher | watrous-tqi | Section 5.3.2, Quantum source coding | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=297 |
| classical-capacity | wilde-qit | Section 20.3, The Classical Capacity Theorem | https://arxiv.org/pdf/1106.1445v8#page=564 |
| classical-capacity | preskill-2016-shannon | Section 10.6.5, Classical capacity of a quantum channel | https://arxiv.org/pdf/1604.07450v5#page=52 |
| classical-capacity | watrous-tqi | Section 8.1.2, The Holevo-Schumacher-Westmoreland theorem | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=484 |
| quantum-capacity | preskill-2016-shannon | Section 10.7.1, Coherent information and the quantum channel capacity | https://arxiv.org/pdf/1604.07450v5#page=57 |
| quantum-capacity | wilde-qit | Section 24.3, The Quantum Capacity Theorem | https://arxiv.org/pdf/1106.1445v8#page=661 |
| quantum-capacity | watrous-tqi | Section 8.2.2, The quantum capacity theorem | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=529 |
| ea-capacity | wilde-qit | Section 21.3, Entanglement-Assisted Capacity Theorem | https://arxiv.org/abs/1106.1445v8 |
| ea-capacity | watrous-tqi | Section 8.1.3, The entanglement-assisted classical capacity | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=501 |
| ea-capacity | bennett-2002-ea | Full paper: entanglement-assisted capacity | https://arxiv.org/abs/quant-ph/0106052v2 |
| private-capacity | wilde-qit | Section 23.2, The Private Classical Capacity Theorem | https://arxiv.org/pdf/1106.1445v8#page=642 |
| private-capacity | devetak-2005-private | Full paper: private classical capacity and quantum capacity | https://arxiv.org/abs/quant-ph/0304127v6 |
| private-capacity | pirandola-2017-limits | Full paper: two-way capacities and the repeaterless QKD bound | https://arxiv.org/abs/1510.08863 |
| superactivation | wilde-qit | Section 24.8.2, Superactivation of Quantum Capacity | https://arxiv.org/abs/1106.1445v8 |
| superactivation | watrous-tqi | Section 8.3.2, Super-activation of quantum channel capacity | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=553 |
| superactivation | smith-2008-superactivation | Full paper: superactivation of zero-capacity channels | https://arxiv.org/abs/0807.4935v2 |
| entanglement-measures | plenio-2005-measures | Full paper: an introduction to entanglement measures | https://arxiv.org/abs/quant-ph/0504163v3 |
| entanglement-measures | horodecki-2009-entanglement | Section XV, Quantifying entanglement | https://arxiv.org/abs/quant-ph/0702225v2 |
| entanglement-measures | preskill-2016-shannon | Section 10.5, Quantifying Mixed-State Entanglement | https://arxiv.org/abs/1604.07450v5 |
| entanglement-distillation | horodecki-2009-entanglement | Section XII, Distillation and bound entanglement | https://arxiv.org/pdf/quant-ph/0702225v2#page=41 |
| entanglement-distillation | watrous-tqi | Section 6.2.2, Distillable entanglement and entanglement cost | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=353 |
| entanglement-distillation | bennett-1996-mixed | Full paper: recurrence purification | https://arxiv.org/abs/quant-ph/9604024 |
| bound-entanglement | horodecki-2009-entanglement | Section XII.G, Bound entanglement: when distillability fails | https://arxiv.org/pdf/quant-ph/0702225v2#page=44 |
| bound-entanglement | watrous-tqi | Section 6.2.3, Bound entanglement and partial transposition | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=360 |
| bound-entanglement | horodecki-1998-bound | Full paper: bound entanglement | https://arxiv.org/abs/quant-ph/9801069v1 |
| tsirelson | aaronson-2018-qclec | Section 14.1.3, Tsirelson's Inequality | https://www.scottaaronson.com/qclec.pdf#page=108 |
| tsirelson | watrous-2025-understanding | CHSH game, Case-by-case analysis (Tsirelson's inequality) | https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/chsh-game#case-by-case-analysis |
| tsirelson | brunner-2014-bell | Section V, Information-theoretic perspective on nonlocality (PR boxes) | https://arxiv.org/abs/1303.2849v3 |
| steering | uola-2020-steering | Section I.B, Steering as a formalization of the EPR argument | https://arxiv.org/abs/1903.06663v3 |
| steering | wiseman-2007-steering | Full paper: steering, entanglement and nonlocality | https://arxiv.org/abs/quant-ph/0612147v3 |
| steering | zhang-2024-werner-steering | Section I, Results: exact steering threshold for Werner states under general measurements | https://arxiv.org/abs/2309.09960 |
| self-testing | supic-2020-selftesting | Full paper: self-testing review | https://quantum-journal.org/papers/q-2020-09-30-337/pdf/ |
| self-testing | mayers-2003-selftesting | Full paper: self testing quantum apparatus | https://arxiv.org/abs/quant-ph/0307205v3 |
| discord | modi-2012-discord | Section II.A, Quantum discord | https://www.tomasz.paterek.info/physics/34_discord_review.pdf#page=3 |
| discord | ollivier-2001-discord | Full paper: introducing quantum discord | https://arxiv.org/abs/quant-ph/0105072v3 |
| discord | henderson-2001-correlations | Full paper: classical correlation as a maximum over measurements | https://arxiv.org/abs/quant-ph/0105028 |
| resource-theories | chitambar-2019-resource | Section III, The general structure of quantum resource theories | https://arxiv.org/pdf/1806.06107v3#page=6 |
| resource-theories | nielsen-1999-conversion | Full paper: majorization and LOCC conversion of pure states | https://arxiv.org/abs/quant-ph/9811053 |
| resource-theories | brandao-2015-reversible | Full paper: general structure of quantum resource theories | https://arxiv.org/abs/1502.03149 |
| coherence-resource | streltsov-2017-coherence | Section II, Resource theories of quantum coherence | https://arxiv.org/pdf/1609.02439v3#page=3 |
| coherence-resource | baumgratz-2014-coherence | Full paper: quantifying coherence | https://arxiv.org/abs/1311.0275v3 |
| coherence-resource | winter-2016-coherence | Theorems 6 and 8: distillable coherence and coherence cost | https://arxiv.org/abs/1506.07975v3 |
| magic | dewolf-notes | Section 20.4, T-gates and magic states | https://arxiv.org/pdf/1907.09415v6#page=188 |
| magic | veitch-2014-magic | Full paper: resource theory of stabilizer computation | https://arxiv.org/abs/1307.7171v1 |
| magic | bravyi-2005-magic | Definition 1; Sections V–VII, distillation thresholds and open question | https://arxiv.org/abs/quant-ph/0403025 |
| quantum-thermo | goold-2016-thermo | Section III, Example 3: Landauer's principle | https://arxiv.org/pdf/1505.07835v3#page=16 |
| quantum-thermo | goold-2016-thermo | Section VI, Quantum thermal machines | https://arxiv.org/pdf/1505.07835v3#page=24 |
| quantum-thermo | reeb-2014-landauer | Theorem 3: heat and entropy identity | https://arxiv.org/pdf/1306.4352v3#page=9 |
| process-tomography | nielsen-2021-gst | Section 2.2, State, Process, and Measurement Tomography | https://quantum-journal.org/papers/q-2021-10-05-557/pdf/#page=9 |
| process-tomography | greenbaum-2015-gst | Section 3.2, Quantum process tomography | https://arxiv.org/pdf/1509.02921v1#page=19 |
| process-tomography | poyatos-1997-qpt | Full paper: two-qubit gate process tomography | https://arxiv.org/abs/quant-ph/9611013 |
| gate-set-tomography | nielsen-2021-gst | Full paper: gate set tomography | https://quantum-journal.org/papers/q-2021-10-05-557/pdf/ |
| gate-set-tomography | greenbaum-2015-gst | Section 3.3, Gate set tomography | https://arxiv.org/pdf/1509.02921v1#page=19 |
| gate-set-tomography | blume-kohout-2017-gst | Full paper: GST on a trapped-ion qubit, gauge optimization | https://arxiv.org/abs/1605.07674 |
| randomized-benchmarking | kliesch-2021-certification | Section III.C, Randomized benchmarking | https://arxiv.org/pdf/2010.05925v3#page=39 |
| randomized-benchmarking | magesan-2011-rb | Full paper: scalable and robust randomized benchmarking | https://arxiv.org/abs/1009.3639 |
| randomized-benchmarking | knill-2008-rb | Full paper: randomized benchmarking of quantum gates | https://arxiv.org/abs/0707.0963 |
| certification | flammia-2011-dfe | Full paper: direct fidelity estimation | https://arxiv.org/abs/1104.4695 |
| certification | kliesch-2021-certification | Full paper: theory of quantum system certification (tutorial) | https://arxiv.org/abs/2010.05925v3 |
| certification | eisert-2020-certification | Full paper: quantum certification and benchmarking | https://arxiv.org/abs/1910.06343v2 |
| crypto-basics | aaronson-2018-qclec | Section 8.2, Quantum Key Distribution (the one-time pad) | https://www.scottaaronson.com/qclec.pdf#page=62 |
| crypto-basics | moody-2026-ir8547 | Sections 2.1.2 and 2.1.3, key establishment and symmetric cryptography | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=11 |
| crypto-basics | dewolf-notes | Section 18.2, Quantum key distribution (one-time pad versus RSA) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=167 |
| teleportation | watrous-2025-understanding | Quantum teleportation, Protocol | https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/quantum-teleportation#protocol |
| teleportation | dewolf-notes | Section 1.5, Example: quantum teleportation | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=22 |
| teleportation | bennett-1993-teleportation | Equation (5), Bell-basis decomposition and correction | https://people.umass.edu/~bvs/teleportation_paper.pdf#page=2 |
| superdense | watrous-2025-understanding | Superdense coding, Protocol | https://jhwatrous.github.io/UQIC.pdf#page=111 |
| superdense | aaronson-2018-qclec | Section 9.1, Superdense Coding | https://www.scottaaronson.com/qclec.pdf#page=66 |
| superdense | watrous-tqi | Proposition 6.54, dense coding: unitary operators averaging to the completely depolarizing channel | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=376 |
| entanglement-swapping | aaronson-2018-qclec | Section 10.1.1, Multi-Qubit Teleportation and Entanglement Swapping | https://www.scottaaronson.com/qclec.pdf#page=71 |
| entanglement-swapping | horodecki-2009-entanglement | Section III.D, Entanglement swapping | https://arxiv.org/abs/quant-ph/0702225v2 |
| remote-state-prep | bennett-2001-rsp | Full paper: remote state preparation | https://arxiv.org/abs/quant-ph/0006044v5 |
| remote-state-prep | lo-2000-rsp | Full paper: classical communication cost of remote state preparation | https://arxiv.org/abs/quant-ph/9912009v2 |
| quantum-one-time-pad | dewolf-notes | Chapter 18, Exercise 5 (quantum one-time pad) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=173 |
| quantum-one-time-pad | mosca-2000-private | Full paper: Two bits per qubit | https://arxiv.org/abs/quant-ph/0003101 |
| quantum-one-time-pad | boykin-2003-encryption | Full paper: optimal encryption of quantum bits | https://arxiv.org/abs/quant-ph/0003059v2 |
| bb84 | aaronson-2018-qclec | Section 8.2, The BB84 Protocol | https://www.scottaaronson.com/qclec.pdf#page=63 |
| bb84 | dewolf-notes | Section 18.2, Quantum key distribution (BB84) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=167 |
| bb84 | gisin-2002-qkd | Section II.C.1, Principle (the BB84 protocol) | https://arxiv.org/abs/quant-ph/0101098v2 |
| intercept-resend | gisin-2002-qkd | Section II.C.3, Intercept-resend strategy | https://arxiv.org/abs/quant-ph/0101098v2 |
| intercept-resend | aaronson-2018-qclec | Section 8.2, The BB84 Protocol (Eve measures in the wrong basis) | https://www.scottaaronson.com/qclec.pdf#page=63 |
| b92 | gisin-2002-qkd | Section II.D.1, 2-state protocol | https://arxiv.org/abs/quant-ph/0101098v2 |
| b92 | pirandola-2020-advances | Section III.B.3, B92 protocol | https://arxiv.org/abs/1906.01645v1 |
| six-state | gisin-2002-qkd | Section II.D.2, 6-state protocol | https://arxiv.org/abs/quant-ph/0101098v2 |
| six-state | pirandola-2020-advances | Section III.B.2, Six-state protocol | https://arxiv.org/abs/1906.01645v1 |
| six-state | bruss-1998-sixstate | Full paper: optimal eavesdropping with six states | https://arxiv.org/abs/quant-ph/9805019v2 |
| e91 | gisin-2002-qkd | Section II.D.3, EPR protocol | https://arxiv.org/abs/quant-ph/0101098v2 |
| e91 | pirandola-2020-advances | Section III.D.1, E91 protocol | https://arxiv.org/abs/1906.01645v1 |
| e91 | horodecki-2009-entanglement | Section III.A, Quantum key distribution based on entanglement | https://arxiv.org/abs/quant-ph/0702225v2 |
| bbm92 | pirandola-2020-advances | Section III.D.2, BBM92 protocol | https://arxiv.org/abs/1906.01645v1 |
| bbm92 | gisin-2002-qkd | Section II.D.3, EPR protocol (BBM92 variant) | https://arxiv.org/abs/quant-ph/0101098v2 |
| info-reconciliation | gisin-2002-qkd | Section II.C.4, Error correction, privacy amplification and quantum secret growing | https://arxiv.org/abs/quant-ph/0101098v2 |
| info-reconciliation | portmann-2022-security | Section V.C, Information reconciliation | https://arxiv.org/abs/2102.00021v2 |
| info-reconciliation | scarani-2009-qkd | Section III.B.1, Classical information post-processing | https://arxiv.org/abs/0802.4155v3 |
| privacy-amplification | portmann-2022-security | Section V.D, Privacy amplification | https://arxiv.org/abs/2102.00021v2 |
| privacy-amplification | tomamichel-2016-finite | Section 7.3, Randomness Extraction (Leftover Hash Lemma) | https://arxiv.org/abs/1504.00233v5 |
| privacy-amplification | pirandola-2020-advances | Section IX.B.1, Privacy amplification | https://arxiv.org/abs/1906.01645v1 |
| authentication | dewolf-notes | Chapter 18, footnote 1 (the authenticated classical channel) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=168 |
| authentication | portmann-2022-security | Section VII.A, Authentication | https://arxiv.org/abs/2102.00021v2 |
| authentication | gisin-2002-qkd | Section II.C.4, Error correction, privacy amplification and quantum secret growing | https://arxiv.org/abs/quant-ph/0101098v2 |
| qkd | scarani-2009-qkd | Section II, The elements of practical QKD | https://arxiv.org/abs/0802.4155v3 |
| qkd | pirandola-2020-advances | Section V, Experimental DV-QKD protocols | https://arxiv.org/abs/1906.01645v1 |
| qkd | xu-2020-realistic | Section III, QKD implementation | https://arxiv.org/abs/1903.09051v3 |
| qkd-hacking | etsi-2018-wp27 | Specific examples (side channels and attacks) | https://www.etsi.org/images/files/ETSIWhitePapers/etsi_wp27_qkd_imp_sec_FINAL.pdf#page=14 |
| qkd-hacking | xu-2020-realistic | Section IV, Quantum hacking | https://arxiv.org/abs/1903.09051v3 |
| qkd-hacking | pirandola-2020-advances | Section X, Quantum hacking | https://arxiv.org/abs/1906.01645v1 |
| decoy-states | xu-2020-realistic | Section V.A, Decoy-state method | https://arxiv.org/abs/1903.09051v3 |
| decoy-states | pirandola-2020-advances | Section III.C.2, Decoy states | https://arxiv.org/abs/1906.01645v1 |
| decoy-states | lo-2005-decoy | Full paper: decoy state QKD | https://arxiv.org/abs/quant-ph/0411004v4 |
| mdi-qkd | xu-2020-realistic | Section VI.B, Measurement-device-independent scheme | https://arxiv.org/abs/1903.09051v3 |
| mdi-qkd | pirandola-2020-advances | Section IV.G, Measurement device independence (MDI) | https://arxiv.org/abs/1906.01645v1 |
| mdi-qkd | lo-2012-mdi | Full paper: measurement-device-independent QKD | https://arxiv.org/abs/1109.1473v2 |
| twin-field | pirandola-2020-advances | Section IV.H, Twin-field QKD | https://arxiv.org/abs/1906.01645v1 |
| twin-field | lucamarini-2018-twinfield | Full paper: twin-field QKD | https://arxiv.org/abs/1811.06826v1 |
| twin-field | liu-2023-twinfield | Full paper: twin-field QKD over 1002 km | https://arxiv.org/abs/2303.15795v1 |
| di-qkd | primaatmaja-2023-diqkd | Full paper: security of DI-QKD, a review | https://quantum-journal.org/papers/q-2023-03-02-932/pdf/ |
| di-qkd | pirandola-2020-advances | Section IV, Device-independent QKD | https://arxiv.org/abs/1906.01645v1 |
| di-qkd | nadlinger-2022-diqkd | Full paper: experimental DI-QKD (2022) | https://arxiv.org/abs/2109.14600v2 |
| cv-qkd | pirandola-2020-advances | Section VII, Continuous-variable QKD | https://arxiv.org/abs/1906.01645v1 |
| cv-qkd | scarani-2009-qkd | Section V, Continuous-variable protocols | https://arxiv.org/abs/0802.4155v3 |
| cv-qkd | grosshans-2002-cvqkd | Full paper: CV-QKD with coherent states | https://arxiv.org/abs/quant-ph/0109084v2 |
| qkd-security-proofs | portmann-2022-security | Section V, Security proofs for QKD | https://arxiv.org/abs/2102.00021v2 |
| qkd-security-proofs | shor-2000-simple | Full paper: Shor-Preskill simple proof of BB84 | https://arxiv.org/abs/quant-ph/0003004v2 |
| qkd-security-proofs | xu-2020-realistic | Section II.D.1, GLLP | https://arxiv.org/abs/1903.09051v3 |
| qkd-standards | etsi-2019-qkd014 | Section 1, Scope (key delivery API) | https://www.etsi.org/deliver/etsi_gs/QKD/001_099/014/01.01.01_60/gs_QKD014v010101p.pdf#page=6 |
| qkd-standards | etsi-2018-wp27 | Role of ETSI and National Agencies | https://www.etsi.org/images/files/ETSIWhitePapers/etsi_wp27_qkd_imp_sec_FINAL.pdf#page=20 |
| qkd-vs-pqc | pirandola-2020-advances | Section I, Introduction (QKD versus post-quantum crypto) | https://arxiv.org/abs/1906.01645v1 |
| qkd-vs-pqc | scarani-2009-qkd | Section VIII.B, QKD versus other solutions | https://arxiv.org/abs/0802.4155v3 |
| conference-key | murta-2020-conference | Full paper: conference key agreement review | https://arxiv.org/abs/2003.10186v2 |
| secret-sharing | hillery-1999-sharing | Full paper: quantum secret sharing with GHZ states | https://arxiv.org/abs/quant-ph/9806063v2 |
| secret-sharing | cleve-1999-sharing | Full paper: how to share a quantum secret | https://arxiv.org/abs/quant-ph/9901025v1 |
| quantum-money | aaronson-2018-qclec | Section 7.3.1, Wiesner's Quantum Money Scheme | https://www.scottaaronson.com/qclec.pdf#page=57 |
| quantum-money | broadbent-2015-beyond | Section 3.1, Conjugate Coding (Wiesner money, public-key money) | https://arxiv.org/abs/1510.06120v2 |
| quantum-money | aaronson-2012-money | Full paper: quantum money from hidden subspaces | https://arxiv.org/abs/1203.4740v3 |
| unclonable-crypto | aaronson-2009-copyprotection | Full paper: quantum copy-protection and quantum money | https://arxiv.org/abs/1110.5353v1 |
| unclonable-crypto | broadbent-2019-uncloneable | Full paper: uncloneable quantum encryption | https://arxiv.org/abs/1903.00130v2 |
| unclonable-crypto | zhandry-2019-lightning | Full paper: quantum lightning | https://arxiv.org/abs/1711.02276v3 |
| bit-commitment | dewolf-notes | Section 18.4, The impossibility of perfect bit commitment | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=171 |
| bit-commitment | broadbent-2015-beyond | Section 4.1, Impossibility of Quantum Bit Commitment | https://arxiv.org/abs/1510.06120v2 |
| bit-commitment | mayers-1997-commitment | Full paper: unconditionally secure bit commitment is impossible | https://arxiv.org/abs/quant-ph/9605044v2 |
| coin-flipping | broadbent-2015-beyond | Section 3.6, Quantum Protocols for Coin Flipping and Cheat-Sensitive Primitives | https://arxiv.org/abs/1510.06120v2 |
| coin-flipping | chailloux-2009-coin | Full paper: optimal strong coin flipping | https://arxiv.org/abs/0904.1511v1 |
| coin-flipping | aharonov-2016-coin | Full paper: weak coin flipping with arbitrarily small bias | https://arxiv.org/abs/1402.7166v1 |
| oblivious-transfer | broadbent-2015-beyond | Section 3.4, Limited-Quantum-Storage Models | https://arxiv.org/abs/1510.06120v2 |
| oblivious-transfer | wehner-2008-noisy | Full paper: noisy-storage model | https://arxiv.org/abs/0711.2895v3 |
| oblivious-transfer | lo-1997-insecurity | Full paper: insecurity of quantum secure computations | https://arxiv.org/abs/quant-ph/9611031v2 |
| position-verification | broadbent-2015-beyond | Section 4.5, Position-Based Quantum Cryptography | https://arxiv.org/abs/1510.06120v2 |
| position-verification | buhrman-2014-position | Full paper: position-based quantum cryptography | https://arxiv.org/abs/1009.2490v4 |
| digital-signatures | pirandola-2020-advances | Section XV, Quantum Digital Signatures | https://arxiv.org/abs/1906.01645v1 |
| digital-signatures | amiri-2016-signatures | Full paper: secure quantum signatures with insecure channels | https://arxiv.org/abs/1507.02975v2 |
| blind-qc | fitzsimons-2017-private | Sections II and III: security and UBQC, pp. 2–3 and 6–8 | https://arxiv.org/abs/1611.10107v1 |
| blind-qc | broadbent-2015-beyond | Section 3.5, Delegated Quantum Computation | https://arxiv.org/abs/1510.06120v2 |
| blind-qc | broadbent-2009-blind | Protocols 1–3, Theorems 1–3 and Appendix B: universality and blindness | https://arxiv.org/abs/0807.4154v3 |
| fingerprinting | dewolf-notes | Section 16.6, Example 4: Quantum fingerprinting | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=151 |
| fingerprinting | buhrman-2001-fingerprinting | Full paper: quantum fingerprinting | https://arxiv.org/abs/quant-ph/0102001v1 |
| rsa | aaronson-2018-qclec | Section 19.1, RSA Encryption | https://www.scottaaronson.com/qclec.pdf#page=151 |
| rsa | dewolf-notes | Section 18.1, Saving cryptography from Shor | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=167 |
| rsa | chen-2016-ir8105 | Section 1, Introduction (Table 1, impact of quantum computing) | https://nvlpubs.nist.gov/nistpubs/ir/2016/NIST.IR.8105.pdf#page=6 |
| q-day | gidney-2021-rsa | Full paper: RSA-2048 with 20 million noisy qubits | https://quantum-journal.org/papers/q-2021-04-15-433/pdf/ |
| q-day | gidney-2025-million | Full paper: RSA-2048 with less than a million noisy qubits | https://arxiv.org/abs/2505.15917v1 |
| hndl | moody-2026-ir8547 | Section 3, Migration Considerations (Mosca's theorem, harvest now decrypt later) | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=15 |
| hndl | pirandola-2020-advances | Section I, Introduction (Mosca's x + y > z) | https://arxiv.org/abs/1906.01645v1 |
| grover-symmetric | dewolf-notes | Sections 7.1 and 7.2, the search problem and Grover's algorithm | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=65 |
| grover-symmetric | moody-2026-ir8547 | Section 4.1.3, Symmetric Cryptography | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=25 |
| grover-symmetric | jaques-2020-grover | Full paper: Grover on AES | https://arxiv.org/abs/1910.01700v1 |
| post-quantum | chen-2016-ir8105 | Section 2, An Overview of Quantum-Resistant Cryptography | https://nvlpubs.nist.gov/nistpubs/ir/2016/NIST.IR.8105.pdf#page=8 |
| post-quantum | alagic-2022-ir8413 | Section 3.2, Underlying Security Problems | https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8413-upd1.pdf#page=29 |
| post-quantum | dewolf-notes | Section 18.1, Saving cryptography from Shor | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=167 |
| lattice-crypto | alagic-2022-ir8413 | Section 3.2.3, Lattice-based | https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8413-upd1.pdf#page=31 |
| lattice-crypto | aaronson-2018-qclec | Section 21.2.2, Lattice-Based Cryptography | https://www.scottaaronson.com/qclec.pdf#page=173 |
| ml-kem | nist-2024-fips203 | Section 1, Introduction (derived from CRYSTALS-KYBER) | https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf#page=10 |
| ml-kem | alagic-2022-ir8413 | Section 4.1.1, CRYSTALS-Kyber | https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8413-upd1.pdf#page=36 |
| ml-kem | alagic-2025-sp800227 | Section 2, Overview of Key-Encapsulation Mechanisms | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-227.pdf#page=12 |
| ml-dsa | nist-2024-fips204 | Section 1, Introduction (derived from CRYSTALS-DILITHIUM) | https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf#page=11 |
| ml-dsa | alagic-2022-ir8413 | Section 4.4.1, CRYSTALS-Dilithium | https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8413-upd1.pdf#page=52 |
| ml-dsa | massimo-2025-rfc9881 | Section 1, Introduction (ML-DSA in X.509 certificates) | https://www.rfc-editor.org/rfc/rfc9881.html#section-1 |
| fn-dsa | alagic-2022-ir8413 | Section 4.4.2, Falcon | https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8413-upd1.pdf#page=54 |
| fn-dsa | moody-2026-ir8547 | Section 2.1.1, Digital Signature Algorithms (FIPS for FALCON in development) | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=10 |
| hash-signatures | nist-2024-fips205 | Section 3, Overview of the SLH-DSA Signature Scheme | https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.205.pdf#page=17 |
| hash-signatures | cooper-2020-sp800208 | Section 1, Introduction (stateful LMS and XMSS) | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-208.pdf#page=10 |
| hash-signatures | mcgrew-2019-rfc8554 | Full RFC: Leighton-Micali hash-based signatures | https://www.rfc-editor.org/rfc/rfc8554.html |
| code-crypto | alagic-2025-ir8545 | Section 3.1, HQC | https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8545.pdf#page=17 |
| code-crypto | alagic-2025-ir8545 | Section 3.3, Classic McEliece | https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8545.pdf#page=21 |
| code-crypto | alagic-2022-ir8413 | Section 3.2.1, Code-based | https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8413-upd1.pdf#page=30 |
| other-pqc | alagic-2025-ir8545 | Section 3.4, SIKE (the 2022 break) | https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8545.pdf#page=23 |
| other-pqc | alagic-2022-ir8413 | Section 4.5.3, Rainbow | https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8413-upd1.pdf#page=60 |
| other-pqc | alagic-2026-ir8610 | Section 1, Introduction (additional signature round) | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8610.pdf#page=8 |
| hybrid-crypto | stebila-2026-rfc9954 | Section 1.2, Motivation for Use of Hybrid Key Exchange | https://www.rfc-editor.org/rfc/rfc9954.html#section-1.2 |
| hybrid-crypto | kwiatkowski-2026-rfc10024 | Section 2, Motivation (X25519MLKEM768) | https://www.rfc-editor.org/rfc/rfc10024.html#section-2 |
| hybrid-crypto | alagic-2025-sp800227 | Section 4.6, Multi-Algorithm KEMs and PQ/T Hybrids | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-227.pdf#page=34 |
| crypto-agility | barker-2025-cswp39 | Section 1, Introduction | https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.39.pdf#page=8 |
| crypto-agility | barker-2025-cswp39 | Section 5, Crypto Agility Strategic Plan for Managing Organizations' Crypto Risks | https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.39.pdf#page=28 |
| pqc-migration | moody-2026-ir8547 | Section 4, PQC Standards Transition Timeline | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=20 |
| pqc-migration | barker-2025-cswp39 | Section 2, Historic Transitions and Challenges | https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.39.pdf#page=10 |
| crypto-coins | aggarwal-2018-bitcoin | Section III.B, Attacks on signatures | https://arxiv.org/abs/1710.10377v1 |
| crypto-coins | roetteler-2017-ecc | Full paper: quantum resource estimates for elliptic curve discrete logs | https://arxiv.org/abs/1706.06752v3 |
| pqc-in-tls | kwiatkowski-2026-rfc10024 | Section 1, Introduction | https://www.rfc-editor.org/rfc/rfc10024.html#section-1 |
| pqc-in-tls | massimo-2025-rfc9881 | Section 1, Introduction | https://www.rfc-editor.org/rfc/rfc9881.html#section-1 |
| pqc-in-tls | moody-2026-ir8547 | Section 3, Migration Considerations | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=15 |
| flying-qubits | gisin-2007-communication | Section III, Quantum key distribution: from entanglement to weak laser pulses (wavelength and encoding) | https://arxiv.org/abs/quant-ph/0703255v1 |
| flying-qubits | gisin-2002-qkd | Section IV.B, Polarization coding | https://arxiv.org/abs/quant-ph/0101098v2 |
| flying-qubits | azuma-2023-repeaters | Section II.E, Photonic encodings | https://arxiv.org/abs/2212.10820v2 |
| fiber-loss | gisin-2002-qkd | Section III.B.1, Singlemode fibers | https://arxiv.org/abs/quant-ph/0101098v2 |
| fiber-loss | gisin-2002-qkd | Section II.F, Optical amplification, quantum nondemolition measurements and optimal quantum cloning | https://arxiv.org/abs/quant-ph/0101098v2 |
| repeaterless-bound | pirandola-2020-advances | Section XI, Limits of point-to-point QKD | https://arxiv.org/abs/1906.01645v1 |
| repeaterless-bound | pirandola-2017-limits | Full paper: fundamental limits of repeaterless quantum communications | https://arxiv.org/abs/1510.08863v9 |
| hom | bouchard-2020-hom | Full paper: two-photon interference, the Hong-Ou-Mandel effect | https://arxiv.org/abs/2006.09335v1 |
| hom | kok-2007-loqc | Section II.A, Elementary gates (Hong-Ou-Mandel effect) | https://arxiv.org/abs/quant-ph/0512071v2 |
| bell-measurement | gisin-2007-communication | Section V, Quantum teleportation (partial Bell-state measurement) | https://arxiv.org/abs/quant-ph/0703255v1 |
| bell-measurement | lutkenhaus-1999-bell | Full paper: Bell measurements for teleportation | https://arxiv.org/abs/quant-ph/9809063v2 |
| bell-measurement | calsamiglia-2001-bell | Full paper: maximum efficiency of a linear-optical Bell-state analyzer | https://arxiv.org/abs/quant-ph/0007058v1 |
| heralded-entanglement | azuma-2023-repeaters | Section V.C, Distant entanglement generation | https://arxiv.org/abs/2212.10820v2 |
| heralded-entanglement | bernien-2013-heralded | Full paper: heralded entanglement between qubits 3 m apart | https://arxiv.org/abs/1212.6136v1 |
| heralded-entanglement | hensen-2015-loophole | Full paper: heralded entanglement over 1.3 km (loophole-free Bell test) | https://arxiv.org/abs/1508.05949v1 |
| entanglement-distribution | lu-2022-micius | Section II.B.2, Entanglement distribution | https://arxiv.org/abs/2208.10236v1 |
| entanglement-distribution | ursin-2007-144km | Full paper: free-space entanglement distribution over 144 km | https://arxiv.org/abs/quant-ph/0607182 |
| entanglement-distribution | yin-2017-satellite | Full paper: satellite entanglement distribution over 1200 km | https://arxiv.org/abs/1707.01339 |
| satellites | lu-2022-micius | Section IX, Satellite-based quantum experiments with Micius | https://arxiv.org/abs/2208.10236v1 |
| satellites | pirandola-2020-advances | Section VI, Satellite quantum communications | https://arxiv.org/abs/1906.01645v1 |
| satellites | yin-2017-satellite | Full paper: satellite entanglement distribution over 1200 km | https://arxiv.org/abs/1707.01339 |
| trusted-nodes | azuma-2023-repeaters | Section V.H.1, Trusted large-scale repeater networks | https://arxiv.org/abs/2212.10820v2 |
| trusted-nodes | scarani-2009-qkd | Section VIII.A.5, QKD in networks | https://arxiv.org/abs/0802.4155v3 |
| quantum-memories | lvovsky-2009-memory | Full paper: optical quantum memory | https://arxiv.org/abs/1002.4659v3 |
| quantum-memories | heshami-2016-memories | Full paper: quantum memories, applications and advances | https://arxiv.org/abs/1511.04018v2 |
| quantum-memories | azuma-2023-repeaters | Section V.A, Long-lived quantum memories | https://arxiv.org/abs/2212.10820v2 |
| frequency-conversion | lauk-2020-transduction | Full paper: perspectives on quantum transduction | https://arxiv.org/abs/1910.04821v1 |
| frequency-conversion | azuma-2023-repeaters | Section V.F, Loss mitigation, quantum frequency conversion, and photonic source efficiency | https://arxiv.org/abs/2212.10820v2 |
| repeaters | azuma-2023-repeaters | Section III.B, Generations of quantum repeaters | https://arxiv.org/abs/2212.10820v2 |
| repeaters | pirandola-2020-advances | Section XII.D, Practical designs for quantum repeaters | https://arxiv.org/abs/1906.01645v1 |
| repeaters | briegel-1998-repeaters | Full paper: quantum repeaters | https://arxiv.org/abs/quant-ph/9803056v1 |
| quantum-internet | wang-2024-rfc9583 | Section 5, General Requirements (six stages of the Quantum Internet) | https://www.rfc-editor.org/rfc/rfc9583.html#section-5 |
| quantum-internet | kimble-2008-internet | Full paper: the quantum internet | https://arxiv.org/abs/0806.4195v1 |
| quantum-internet | azuma-2023-repeaters | Section VI.A.2, Stages of the quantum internet | https://arxiv.org/abs/2212.10820v2 |
| network-stack | kozlowski-2023-rfc9340 | Section 5, Architecture of a Quantum Internet | https://www.rfc-editor.org/rfc/rfc9340.html#section-5 |
| network-stack | dahlberg-2019-linklayer | Full paper: a link layer protocol for quantum networks | https://arxiv.org/abs/1903.09778v1 |
| network-stack | pompili-2022-stack | Full paper: experimental demonstration of entanglement delivery using a quantum network stack | https://arxiv.org/abs/2111.11332v2 |
| entanglement-routing | pant-2019-routing | Full paper: routing entanglement in the quantum internet | https://arxiv.org/abs/1708.07142v2 |
| entanglement-routing | kozlowski-2023-rfc9340 | Section 7, A Thought Experiment Inspired by Classical Networks (routing) | https://www.rfc-editor.org/rfc/rfc9340.html#section-7 |
| distributed-qc | wang-2024-rfc9583 | Section 4.3, Distributed Quantum Computing | https://www.rfc-editor.org/rfc/rfc9583.html#section-4.3 |
| distributed-qc | main-2025-distributed | Full paper: distributed quantum computing across an optical network link | https://arxiv.org/abs/2407.00835v1 |
| distributed-qc | cirac-1999-distributed | Full paper: distributed quantum computation over noisy channels | https://arxiv.org/abs/quant-ph/9803017v2 |
| clock-sync | komar-2014-clocks | Full paper: a quantum network of clocks | https://arxiv.org/abs/1310.6045v1 |
| clock-sync | jozsa-2000-clock | Full paper: quantum clock synchronization | https://arxiv.org/abs/quant-ph/0004105v3 |
| quantum-telescopes | gottesman-2012-telescopes | Full paper: longer-baseline telescopes using quantum repeaters | https://arxiv.org/abs/1107.2939v2 |
| quantum-telescopes | khabiboulline-2019-telescopes | Full paper: optical interferometry with quantum networks | https://arxiv.org/abs/1809.01659v3 |
| distributed-sensing | zhang-2021-distributed | Full paper: distributed quantum sensing (review) | https://arxiv.org/abs/2010.14744v2 |
| distributed-sensing | proctor-2018-networked | Full paper: multiparameter estimation in networked quantum sensors | https://arxiv.org/abs/1702.04271v1 |
| distributed-sensing | guo-2019-distributed | Full paper: distributed quantum sensing in a CV entangled network | https://arxiv.org/abs/1905.09408v2 |
| quantum-sensing | giovannetti-2004-enhanced | Full paper: quantum-enhanced measurements, beating the standard quantum limit | https://arxiv.org/abs/quant-ph/0412078v1 |
| quantum-sensing | degen-2017-sensing | Section II, Definitions (quantum sensing and the three types of quantum sensor) | https://arxiv.org/abs/1611.02427v2 |
| shot-noise-limit | giovannetti-2004-enhanced | Full paper: quantum-enhanced measurements, beating the standard quantum limit | https://arxiv.org/abs/quant-ph/0412078v1 |
| shot-noise-limit | giovannetti-2011-metrology | Full paper: advances in quantum metrology | https://arxiv.org/abs/1102.2318v1 |
| shot-noise-limit | degen-2017-sensing | Section V.A.1, Quantum projection noise | https://arxiv.org/abs/1611.02427v2 |
| ramsey | degen-2017-sensing | Section IV.C, First example: Ramsey measurement | https://arxiv.org/abs/1611.02427v2 |
| ramsey | ludlow-2015-clocks | Section IV.A, Clock cycles and interrogation schemes | https://arxiv.org/abs/1407.3493v2 |
| dynamical-decoupling | degen-2017-sensing | Section VI.C, Multipulse sensing sequences | https://arxiv.org/abs/1611.02427v2 |
| dynamical-decoupling | barry-2020-nv | Section IV.A, Dynamical decoupling for AC magnetometry | https://arxiv.org/abs/1903.08176v2 |
| dynamical-decoupling | viola-1999-decoupling | Full paper: dynamical decoupling of open quantum systems | https://arxiv.org/abs/quant-ph/9809071v2 |
| heisenberg-limit | giovannetti-2011-metrology | Full paper: advances in quantum metrology | https://arxiv.org/abs/1102.2318v1 |
| heisenberg-limit | degen-2017-sensing | Section IX.B, Heisenberg limit | https://arxiv.org/abs/1611.02427v2 |
| heisenberg-limit | giovannetti-2006-metrology | Full paper: quantum metrology | https://arxiv.org/abs/quant-ph/0509179v1 |
| fisher-information | pezze-2018-metrology | Section II.B.1, Cramer-Rao bound and Fisher information | https://arxiv.org/abs/1609.01609v3 |
| fisher-information | giovannetti-2011-metrology | Full paper: advances in quantum metrology (quantum estimation basics) | https://arxiv.org/abs/1102.2318v1 |
| noise-in-metrology | pezze-2018-metrology | Section VII.A, The influence of noise and decoherence | https://arxiv.org/abs/1609.01609v3 |
| noise-in-metrology | demkowicz-2012-elusive | Full paper: the elusive Heisenberg limit in quantum-enhanced metrology | https://arxiv.org/abs/1201.3940v2 |
| noise-in-metrology | escher-2011-noisy | Full paper: general framework for noisy quantum-enhanced metrology | https://arxiv.org/abs/1201.1693v1 |
| squeezing | pezze-2018-metrology | Section II.C.5, Metrological spin squeezing | https://arxiv.org/abs/1609.01609v3 |
| squeezing | degen-2017-sensing | Section IX.C.2, Squeezing | https://arxiv.org/abs/1611.02427v2 |
| squeezing | pezze-2018-metrology | Section IV.C, Quadrature squeezing and squeezed-vacuum state | https://arxiv.org/abs/1609.01609v3 |
| ligo | degen-2017-sensing | Section III.I.3, Photons (squeezed light in gravitational wave detectors) | https://arxiv.org/abs/1611.02427v2 |
| ligo | aasi-2013-squeezed | Full paper: squeezed light in the LIGO detector | https://arxiv.org/abs/1310.0383v1 |
| atom-interferometry | cronin-2009-interferometry | Full paper: optics and interferometry with atoms and molecules | https://arxiv.org/abs/0712.3703v1 |
| atom-interferometry | geiger-2020-inertial | Full paper: high-accuracy inertial measurements with cold-atom sensors | https://arxiv.org/abs/2003.12516v1 |
| gravimeters | cronin-2009-interferometry | Section V.A, Gravimeters, Gyroscopes, Gradiometers | https://arxiv.org/abs/0712.3703v1 |
| gravimeters | geiger-2020-inertial | Full paper: high-accuracy inertial measurements with cold-atom sensors | https://arxiv.org/abs/2003.12516v1 |
| inertial-navigation | geiger-2020-inertial | Full paper: high-accuracy inertial measurements with cold-atom sensors | https://arxiv.org/abs/2003.12516v1 |
| inertial-navigation | cronin-2009-interferometry | Section V.A, Gravimeters, Gyroscopes, Gradiometers | https://arxiv.org/abs/0712.3703v1 |
| magnetometers | budker-2007-magnetometry | Full paper: optical magnetometry | https://arxiv.org/abs/physics/0611246v1 |
| magnetometers | degen-2017-sensing | Section III.A, Neutral atoms as magnetic field sensors | https://arxiv.org/abs/1611.02427v2 |
| magnetometers | degen-2017-sensing | Section III.G.1, SQUIDs | https://arxiv.org/abs/1611.02427v2 |
| nv-centers | degen-2017-sensing | Section III.E.2, NV center ensembles | https://arxiv.org/abs/1611.02427v2 |
| nv-centers | barry-2020-nv | Section I.A, NV-diamond magnetometry overview | https://arxiv.org/abs/1903.08176v2 |
| nv-centers | doherty-2013-nv | Full paper: the nitrogen-vacancy colour centre in diamond | https://arxiv.org/abs/1302.3288v1 |
| rydberg-sensors | degen-2017-sensing | Section III.C, Rydberg atoms | https://arxiv.org/abs/1611.02427v2 |
| rydberg-sensors | sedlacek-2012-microwave | Full paper: microwave electrometry with Rydberg atoms | https://arxiv.org/abs/1205.4461v1 |
| quantum-imaging | lemos-2014-undetected | Full paper: quantum imaging with undetected photons | https://arxiv.org/abs/1401.4318 |
| quantum-illumination | shapiro-2020-illumination | Full paper: the quantum illumination story | https://arxiv.org/abs/1910.12277v4 |
| quantum-illumination | lloyd-2008-illumination | Full paper: enhanced sensitivity via quantum illumination | https://arxiv.org/abs/0803.2022v2 |
| quantum-illumination | tan-2008-illumination | Full paper: quantum illumination with Gaussian states | https://arxiv.org/abs/0810.0534v1 |
| qnd-measurement | clerk-2010-noise | Section III, Quantum Measurements (back-action) | https://arxiv.org/abs/0810.4729v2 |
| qnd-measurement | clerk-2010-noise | Section IV.B, Quantum limit on QND detection of a qubit | https://arxiv.org/abs/0810.4729v2 |
| new-physics-sensing | safronova-2018-newphysics | Section I.C, Search for new physics with precision measurements | https://arxiv.org/abs/1710.01833v3 |
| new-physics-sensing | backes-2021-axions | Full paper: quantum-enhanced search for dark matter axions | https://arxiv.org/abs/2008.01853v1 |
| randomness-extraction | herrero-2017-qrng | Section X.A, Randomness extractors | https://arxiv.org/abs/1604.03304v2 |
| randomness-extraction | turan-2018-sp80090b | Section 2.2, The Entropy Source Model | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-90B.pdf#page=13 |
| randomness-extraction | ma-2016-qrng | Full paper: quantum random number generation (review) | https://arxiv.org/abs/1510.08957v2 |
| di-randomness | aaronson-2018-qclec | Lecture 15, Einstein-Certified Randomness | https://www.scottaaronson.com/qclec.pdf#page=116 |
| di-randomness | acin-2016-certified | Full paper: certified randomness in quantum physics | https://arxiv.org/abs/1708.00265v1 |
| di-randomness | pironio-2010-random | Full paper: random numbers certified by Bell's theorem | https://arxiv.org/abs/0911.3427v3 |
| certified-randomness | aaronson-2023-certified | Full paper: certified randomness from quantum supremacy | https://arxiv.org/abs/2303.01625v1 |
| certified-randomness | liu-2025-certified | Full paper: certified randomness using a trapped-ion quantum processor | https://arxiv.org/abs/2503.20498v1 |
| divincenzo | hagar-2024-quantcomp | Section 4, Realisations | https://plato.stanford.edu/entries/qt-quantcomp/#Real |
| divincenzo | preskill-2021-forty | Section 4.3, Quantum hardware | https://arxiv.org/abs/2106.10522 |
| divincenzo | divincenzo-2000-physical | Five (plus two) requirements | https://arxiv.org/abs/quant-ph/0002077 |
| t1-t2 | ibm-course-toolsadvantage | Noise and errors: Observing errors and their accumulation | https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage/noise-and-errors#observing-errors-and-their-accumulation |
| t1-t2 | krantz-2019-guide | Section III.B.2, equations 41–42 and Figure 5 | https://arxiv.org/abs/1904.06560 |
| t1-t2 | ibm-course-utilityscale | Hardware: 3. Qubit properties | https://quantum.cloud.ibm.com/learning/en/courses/utility-scale-quantum-computing/hardware#3-qubit-properties |
| noise-sources | krantz-2019-guide | Section III.C, Common examples of noise | https://arxiv.org/abs/1904.06560 |
| noise-sources | bruzewicz-2019-ions | Section II.C.2, Anomalous motional heating | https://arxiv.org/abs/1904.04178 |
| noise-sources | sarovar-2020-crosstalk | Section 6.3.1, Distinct experiments for crosstalk detection | https://quantum-journal.org/papers/q-2020-09-11-321/pdf/#page=16 |
| leakage | krantz-2019-guide | Section IV.D.3, The DRAG scheme | https://arxiv.org/abs/1904.06560 |
| leakage | miao-2023-leakage | Full paper: leakage removal in QEC | https://arxiv.org/abs/2211.04728 |
| qubit-control | krantz-2019-guide | Section IV.D, Single-qubit gates | https://arxiv.org/abs/1904.06560 |
| qubit-control | bruzewicz-2019-ions | Section III, Trapped ion qubit control | https://arxiv.org/abs/1904.04178 |
| qubit-control | blais-2021-cqed | Section VII.A, Single-qubit control | https://arxiv.org/abs/2005.12667 |
| readout | krantz-2019-guide | Section V, Qubit readout | https://arxiv.org/abs/1904.06560 |
| readout | bruzewicz-2019-ions | Section III.C, State detection | https://arxiv.org/abs/1904.04178 |
| readout | blais-2021-cqed | Section V.C, Dispersive qubit readout | https://arxiv.org/abs/2005.12667 |
| connectivity | linke-2017-architectures | Full paper: ions vs superconducting links | https://arxiv.org/abs/1702.01852 |
| connectivity | bluvstein-2022-transport | Full paper: moving entangled atoms | https://arxiv.org/abs/2112.03923 |
| connectivity | chamberland-2020-heavy | Full paper, heavy hexagon lattice | https://arxiv.org/abs/1907.09528 |
| calibration | kelly-2018-optimus | Full paper: calibration as a graph | https://arxiv.org/abs/1803.03226 |
| calibration | krantz-2019-guide | Section IV.D.3, The DRAG scheme | https://arxiv.org/abs/1904.06560 |
| superconducting | ibm-course-practice | Running quantum circuits: Hardware, IBM quantum processors | https://quantum.cloud.ibm.com/learning/en/courses/quantum-computing-in-practice/running-quantum-circuits#hardware--ibm-quantum-processors |
| superconducting | preskill-2021-forty | Section 4.3, Quantum hardware | https://arxiv.org/abs/2106.10522 |
| superconducting | kjaergaard-2020-superconducting | Section 2, The hardware of superconducting qubits | https://arxiv.org/abs/1905.13641 |
| josephson-junction | ibm-course-practice | Running quantum circuits: Hardware, IBM quantum processors | https://quantum.cloud.ibm.com/learning/en/courses/quantum-computing-in-practice/running-quantum-circuits#hardware--ibm-quantum-processors |
| josephson-junction | krantz-2019-guide | Section II.A, From quantum harmonic oscillator to the transmon | https://arxiv.org/abs/1904.06560 |
| transmon | koch-2007-transmon | Full paper: the transmon | https://arxiv.org/abs/cond-mat/0703002 |
| transmon | blais-2021-cqed | Section II.D, The transmon artificial atom | https://arxiv.org/abs/2005.12667 |
| transmon | krantz-2019-guide | Section II.A, From quantum harmonic oscillator to the transmon | https://arxiv.org/abs/1904.06560 |
| fluxonium | krantz-2019-guide | Section II.B.2, Flux qubit and fluxonium | https://arxiv.org/abs/1904.06560 |
| fluxonium | manucharyan-2009-fluxonium | Full paper: fluxonium | https://arxiv.org/abs/0906.0831 |
| fluxonium | somoroff-2023-coherence | Full paper: millisecond fluxonium | https://arxiv.org/abs/2103.08578 |
| circuit-qed | blais-2021-cqed | Section III, Light-matter interaction in circuit QED | https://arxiv.org/abs/2005.12667 |
| circuit-qed | krantz-2019-guide | Section V.A, Dispersive readout | https://arxiv.org/abs/1904.06560 |
| cryogenics | krinner-2019-cryogenic | Section 3.1, Dilution refrigerator | https://arxiv.org/abs/1806.07862 |
| cryogenics | krinner-2019-cryogenic | Section 2, Sources of heat loads | https://arxiv.org/abs/1806.07862 |
| control-electronics | bravyi-2022-future | Section III.B, Supporting hardware | https://arxiv.org/abs/2209.06841 |
| control-electronics | krinner-2019-cryogenic | Section 3.2, Drive line configuration | https://arxiv.org/abs/1806.07862 |
| control-electronics | ibm-course-practice | Running quantum circuits: Hardware, IBM quantum processors | https://quantum.cloud.ibm.com/learning/en/courses/quantum-computing-in-practice/running-quantum-circuits#hardware--ibm-quantum-processors |
| trapped-ions | preskill-2021-forty | Section 4.3, Quantum hardware | https://arxiv.org/abs/2106.10522 |
| trapped-ions | bruzewicz-2019-ions | Section I.A, Trapped ions for quantum computing | https://arxiv.org/abs/1904.04178 |
| trapped-ions | linke-2017-architectures | Full paper: ions vs superconducting links | https://arxiv.org/abs/1702.01852 |
| qccd | pino-2021-qccd | Full paper: the QCCD demo | https://arxiv.org/abs/2003.01293 |
| qccd | bruzewicz-2019-ions | Section IV.A, Architectures for scaling | https://arxiv.org/abs/1904.04178 |
| neutral-atoms | henriet-2020-neutral | Section 2.1, Operating an atomic qubit register | https://quantum-journal.org/papers/q-2020-09-21-327/pdf/#page=4 |
| neutral-atoms | saffman-2010-rydberg | Section I, Introduction | https://arxiv.org/abs/0909.4777 |
| neutral-atoms | manetsch-2024-tweezer | Abstract, large-scale array and scope of demonstrated control | https://arxiv.org/abs/2403.12021 |
| rydberg | saffman-2010-rydberg | Section III.A, Blockade interaction | https://arxiv.org/abs/0909.4777 |
| rydberg | henriet-2020-neutral | Section 2.2, Quantum processing with atomic qubits | https://quantum-journal.org/papers/q-2020-09-21-327/pdf/#page=7 |
| atom-arrays | henriet-2020-neutral | Section 2.1.1, Register loading | https://quantum-journal.org/papers/q-2020-09-21-327/pdf/#page=5 |
| atom-arrays | bluvstein-2022-transport | Full paper: moving entangled atoms | https://arxiv.org/abs/2112.03923 |
| atom-arrays | manetsch-2024-tweezer | Full paper: 6100-atom array | https://arxiv.org/abs/2403.12021 |
| photonic | obrien-2007-optical | Full paper: optical quantum computing | https://arxiv.org/abs/0803.1554 |
| photonic | slussarenko-2019-photonic | Section I.A, Optical quantum computing | https://arxiv.org/abs/1907.06331 |
| photonic | knill-2001-linear | Full paper: optical computing with auxiliary photons, measurement and feedback | https://arxiv.org/abs/quant-ph/0006088 |
| photon-hardware | slussarenko-2019-photonic | Section II, Photon technology | https://arxiv.org/abs/1907.06331 |
| photon-hardware | kok-2007-loqc | Section IV, Realistic optical components | https://arxiv.org/abs/quant-ph/0512071 |
| linear-optics | kok-2007-loqc | Section II, A new paradigm for optical quantum computing (KLM) | https://arxiv.org/abs/quant-ph/0512071 |
| linear-optics | knill-2001-linear | Full paper: KLM scheme | https://arxiv.org/abs/quant-ph/0006088 |
| linear-optics | obrien-2007-optical | Full paper: optical quantum computing | https://arxiv.org/abs/0803.1554 |
| spin-qubits | harvey-2022-spin | Section III.A, Single-Spin Qubits | https://arxiv.org/abs/2204.04261 |
| spin-qubits | ling-2016-up3 | Section 8.3, Electron Spin | https://openstax.org/books/university-physics-volume-3/pages/8-3-electron-spin |
| spin-qubits | burkard-2023-spin | Section II, Basics of spin qubits | https://arxiv.org/abs/2112.08863 |
| silicon-fab | george-2024-cmos | Full paper: qubits from a 300 mm line | https://arxiv.org/abs/2410.16583 |
| anyons | nayak-2008-anyons | Section IV, Quantum computing with anyons | https://arxiv.org/abs/0707.1889 |
| anyons | kitaev-2003-anyons | Full paper: computing by anyons | https://arxiv.org/abs/quant-ph/9707021 |
| topological | dassarma-2015-majorana | Full paper: Majorana zero modes | https://arxiv.org/abs/1501.02813 |
| topological | nayak-2008-anyons | Section II.D, Other proposed non-Abelian systems | https://arxiv.org/abs/0707.1889 |
| cat-qubits | mirrahimi-2014-cat | Full paper: cat qubits | https://arxiv.org/abs/1312.2017 |
| cat-qubits | kjaergaard-2020-superconducting | Section 2.4, Bosonic encoded qubits | https://arxiv.org/abs/1905.13641 |
| cat-qubits | blais-2021-cqed | Section VII.C, Encoding a qubit in an oscillator | https://arxiv.org/abs/2005.12667 |
| annealing | aaronson-2018-notes | Section 26.2, D-Wave quantum annealing | https://www.scottaaronson.com/qclec.pdf#page=231 |
| annealing | preskill-nisq | Section 6.3, Quantum annealing | https://quantum-journal.org/papers/q-2018-08-06-79/pdf/#page=8 |
| annealing | hauke-2020-annealing | Full review: transverse-field annealing and implementations | https://arxiv.org/abs/1903.06559 |
| nmr | vandersypen-2001-shor | Full paper: factoring 15 with NMR | https://arxiv.org/abs/quant-ph/0112176 |
| nmr | vandersypen-2005-nmr | Section V.D, Evaluating scalability | https://arxiv.org/abs/quant-ph/0404064 |
| modality-compare | preskill-2021-forty | Section 4.3, Quantum hardware | https://arxiv.org/abs/2106.10522 |
| modality-compare | linke-2017-architectures | Full paper: ions vs superconducting links | https://arxiv.org/abs/1702.01852 |
| quantum-volume | cross-2019-volume | Full paper: quantum volume | https://arxiv.org/abs/1811.12926 |
| quantum-volume | wack-2021-clops | Section III.B, Quantum volume | https://arxiv.org/abs/2110.14108 |
| system-metrics | wack-2021-clops | Section III.C, Circuit layer operations per second | https://arxiv.org/abs/2110.14108 |
| system-metrics | mckay-2023-layer | Full paper: layer fidelity and EPLG | https://arxiv.org/abs/2311.05933 |
| system-metrics | proctor-2024-benchmarking | Full paper: benchmarking review | https://arxiv.org/abs/2407.08828 |
| scaling | bravyi-2022-future | Section III, The path to large quantum systems | https://arxiv.org/abs/2209.06841 |
| scaling | preskill-nisq | Section 7, The daunting climb to scalability | https://quantum-journal.org/papers/q-2018-08-06-79/pdf/#page=14 |
| scaling | krinner-2019-cryogenic | Section 2, Sources of heat loads | https://arxiv.org/abs/1806.07862 |
| modularity | monroe-2014-modular | Full paper: modular ion architecture | https://arxiv.org/abs/1208.0391 |
| modularity | main-2025-distributed | Full paper: two-module distributed algorithm | https://arxiv.org/abs/2407.00835 |
| modularity | bravyi-2022-future | Section III.B, Supporting hardware (types of modularity) | https://arxiv.org/abs/2209.06841 |
| nisq | preskill-nisq | Section 4, The NISQ era unfolds | https://quantum-journal.org/papers/q-2018-08-06-79/pdf/#page=4 |
| nisq | hagar-2024-quantcomp | Section 4, Realisations | https://plato.stanford.edu/entries/qt-quantcomp/#Real |
| nisq | google-2024-threshold | Full paper: below-threshold memory, not a universal protected computer | https://arxiv.org/abs/2408.13687 |
| error-mitigation | ibm-course-useqc | Quantum computing context: Error correction versus error mitigation | https://quantum.cloud.ibm.com/learning/en/courses/use-a-qc-today/quantum-computing-context#error-correction-versus-error-mitigation |
| error-mitigation | ibm-course-toolsadvantage | Error mitigation: Overview of error mitigation techniques | https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage/error-mitigation#overview-of-error-mitigation-techniques |
| error-mitigation | cai-2023-mitigation | Section II.A, Concepts and terminology | https://arxiv.org/abs/2210.00921 |
| classical-codes | hamming-1950-codes | Sections 3 and 5, single-error correction and distance | https://zoo.cs.yale.edu/classes/cs323/doc/Hamming.pdf#page=4 |
| classical-codes | dewolf-notes | Section 21.2, Classical error-correction | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=195 |
| classical-codes | aaronson-2018-notes | Section 27.1, Classical error correction | https://www.scottaaronson.com/qclec.pdf#page=235 |
| error-correction | aaronson-2018-notes | Section 27.2, Quantum error correction | https://www.scottaaronson.com/qclec.pdf#page=238 |
| error-correction | dewolf-notes | Section 21.4, Quantum error-correcting codes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=197 |
| error-correction | gottesman-2009-intro | Section 1, The need for error correction | https://arxiv.org/abs/0904.2557 |
| physical-vs-logical | dewolf-notes | Section 21.4, Quantum error-correcting codes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=197 |
| physical-vs-logical | ibm-course-business | Quantum technology: Error correction | https://quantum.cloud.ibm.com/learning/en/courses/quantum-business-foundations/quantum-technology#error-correction |
| repetition-code | watrous-2025-understanding | Repetition codes: Encoding qubits | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/correcting-quantum-errors/repetition-codes#encoding-qubits |
| repetition-code | watrous-2025-understanding | Modified repetition code for phase-flip errors | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/correcting-quantum-errors/repetition-codes#modified-repetition-code-for-phase-flip-errors |
| repetition-code | ibm-course-toolsadvantage | Error correction II: 1.2 The three-qubit repetition code | https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage/error-correction-ii#12-a-worked-example-the-three-qubit-repetition-code |
| syndrome | watrous-2025-understanding | Repetition code revisited: Syndromes | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/stabilizer-formalism/repetition-code-revisited#syndromes |
| syndrome | watrous-2025-understanding | Repetition codes: Bit-flip errors | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/correcting-quantum-errors/repetition-codes#bit-flip-errors |
| syndrome | gottesman-2009-intro | Section 2.1, The nine-qubit code | https://arxiv.org/abs/0904.2557 |
| code-distance | watrous-2025-understanding | Stabilizer codes: Distance of a stabilizer code | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/stabilizer-formalism/stabilizer-codes#distance-of-a-stabilizer-code |
| code-distance | gottesman-2009-intro | Section 2.2, General properties of QEC codes | https://arxiv.org/abs/0904.2557 |
| code-distance | watrous-2025-understanding | Stabilizer codes: 5-qubit code | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/stabilizer-formalism/stabilizer-codes#5-qubit-code |
| error-discretization | watrous-2025-understanding | Discretization of errors | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/correcting-quantum-errors/discretization-of-errors |
| error-discretization | knill-1997-qec | Theorem 3.2, necessary and sufficient recovery conditions (Eqs. 19–20) | https://arxiv.org/abs/quant-ph/9604034 |
| error-discretization | gottesman-2009-intro | Section 2.2, General properties of QEC codes | https://arxiv.org/abs/0904.2557 |
| shor-code | watrous-2025-understanding | The 9-qubit Shor code | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/correcting-quantum-errors/shor-code |
| shor-code | aaronson-2018-notes | Section 27.2.1, The Shor 9-qubit code | https://www.scottaaronson.com/qclec.pdf#page=242 |
| shor-code | shor-1995-memory | Original nine-qubit encoding and recovery | https://www.cs.miami.edu/home/burt/learning/Csc670.052/pR2493_1.pdf#page=2 |
| steane-code | watrous-2025-understanding | Stabilizer codes: 7-qubit Steane code | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/stabilizer-formalism/stabilizer-codes#7-qubit-steane-code |
| steane-code | watrous-2025-understanding | CSS codes: The [7,4,3] Hamming code | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/quantum-code-constructions/css-codes#example-the-743-hamming-code |
| steane-code | eczoo | Steane code: Description | https://errorcorrectionzoo.org/c/steane#description |
| stabilizers | watrous-2025-understanding | Stabilizer codes: Definition | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/stabilizer-formalism/stabilizer-codes#definition-of-stabilizer-codes |
| stabilizers | gottesman-2009-intro | Section 2.3, Stabilizer codes | https://arxiv.org/abs/0904.2557 |
| stabilizers | aaronson-2018-notes | Section 28.2, Stabilizer codes | https://www.scottaaronson.com/qclec.pdf#page=257 |
| five-qubit-code | watrous-2025-understanding | Stabilizer codes: 5-qubit code | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/stabilizer-formalism/stabilizer-codes#5-qubit-code |
| five-qubit-code | eczoo | Five-qubit perfect code: Description | https://errorcorrectionzoo.org/c/stab_5_1_3#description |
| five-qubit-code | gottesman-2009-intro | Section 3.1, Some other important codes | https://arxiv.org/abs/0904.2557 |
| css-codes | watrous-2025-understanding | CSS codes: Definition | https://arxiv.org/pdf/2507.11536v1#page=443 |
| css-codes | eczoo | Qubit CSS code: Description | https://errorcorrectionzoo.org/c/qubit_css#description |
| css-codes | gottesman-2009-intro | Section 3.1, Some other important codes | https://arxiv.org/abs/0904.2557 |
| subsystem-codes | eczoo | Bacon-Shor code: Description | https://errorcorrectionzoo.org/c/bacon_shor#description |
| subsystem-codes | terhal-2015-qec | Section II.C, Subsystem stabilizer codes | https://arxiv.org/abs/1302.3428 |
| subsystem-codes | bacon-2006-subsystem | Full paper: Bacon-Shor code | https://arxiv.org/abs/quant-ph/0506023 |
| surface-code | watrous-2025-understanding | Other code families: Surface codes | https://arxiv.org/pdf/2507.11536v1#page=465 |
| surface-code | fowler-2012-surface | Sections III and VII, error detection and Figure 4 | https://arxiv.org/abs/1208.0928 |
| surface-code | bravyi-1998-lattice | Full paper: local checks and boundaries | https://arxiv.org/abs/quant-ph/9811052 |
| toric-code | watrous-2025-understanding | Toric code | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/quantum-code-constructions/toric-code |
| toric-code | eczoo | Kitaev toric code: Description | https://errorcorrectionzoo.org/c/toric#description |
| toric-code | dennis-2002-memory | Section III.A, Toric codes | https://arxiv.org/abs/quant-ph/0110143 |
| repeated-rounds | dennis-2002-memory | Section III.C, Fault-tolerant recovery | https://arxiv.org/abs/quant-ph/0110143 |
| repeated-rounds | fowler-2012-surface | Section XI, Errors during stabilizer measurement | https://arxiv.org/abs/1208.0928 |
| decoders | ibm-course-toolsadvantage | Error correction II: 5.2 Decoder families | https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage/error-correction-ii#52-decoder-families-across-code-families |
| decoders | higgott-2023-blossom | Full paper: fast matching (MWPM) | https://arxiv.org/abs/2303.15933 |
| decoders | delfosse-2021-unionfind | Full paper: union-find decoder | https://quantum-journal.org/papers/q-2021-12-02-595/pdf/ |
| real-time-decoding | google-2024-threshold | Section V, Real-time decoding | https://arxiv.org/abs/2408.13687 |
| real-time-decoding | ibm-course-toolsadvantage | Error correction II: 5.1 The decoder as the classical half of QEC | https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage/error-correction-ii#51-the-decoder-as-the-classical-half-of-qec |
| threshold | watrous-2025-understanding | Threshold theorem | https://arxiv.org/pdf/2507.11536v1#page=486 |
| threshold | dewolf-notes | Section 21.6, Concatenated codes and the threshold theorem | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=200 |
| threshold | gottesman-2009-intro | Section 5, Fault-tolerant circuits and the threshold theorem | https://arxiv.org/abs/0904.2557 |
| concatenated-codes | dewolf-notes | Section 21.6, Concatenated codes and the threshold theorem | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=200 |
| concatenated-codes | gottesman-2009-intro | Section 5.2, Level reduction | https://arxiv.org/abs/0904.2557 |
| concatenated-codes | eczoo | Concatenated code: Description | https://errorcorrectionzoo.org/c/concatenated#description |
| fault-tolerance | watrous-2025-understanding | Approach to fault tolerance: Fault-tolerant circuit implementations | https://arxiv.org/pdf/2507.11536v1#page=474 |
| fault-tolerance | gottesman-2009-intro | Section 4.2, Definition of fault tolerance | https://arxiv.org/abs/0904.2557 |
| fault-tolerance | chao-2018-flag | Full paper: flag qubits | https://arxiv.org/abs/1705.02329 |
| transversal-gates | watrous-2025-understanding | Controlling error propagation: Transversal gate implementations | https://arxiv.org/pdf/2507.11536v1#page=477 |
| transversal-gates | gottesman-2009-intro | Section 4.3, Transversal gates | https://arxiv.org/abs/0904.2557 |
| transversal-gates | eastin-2009-transversal | Full paper: Eastin-Knill theorem | https://arxiv.org/abs/0811.4262 |
| lattice-surgery | litinski-2019-game | Full paper: A game of surface codes | https://quantum-journal.org/papers/q-2019-03-05-128/pdf/ |
| lattice-surgery | horsman-2012-surgery | Full paper: lattice surgery | https://arxiv.org/abs/1111.4022 |
| lattice-surgery | terhal-2015-qec | Section III.B.3, CNOT gate via lattice surgery | https://arxiv.org/abs/1302.3428 |
| magic-states | watrous-2025-understanding | Controlling error propagation: Magic states | https://arxiv.org/pdf/2507.11536v1#page=481 |
| magic-states | gottesman-2009-intro | Section 4.5, Gate teleportation and universal fault-tolerant quantum computation | https://arxiv.org/pdf/0904.2557v1#page=30 |
| magic-states | bravyi-2005-magic | Full paper: magic state distillation | https://arxiv.org/abs/quant-ph/0403025 |
| color-codes | watrous-2025-understanding | Other code families: Color codes | https://arxiv.org/pdf/2507.11536v1#page=466 |
| color-codes | eczoo | 2D color code: Description | https://errorcorrectionzoo.org/c/color#description |
| color-codes | bombin-2006-color | Full paper: color codes | https://arxiv.org/abs/quant-ph/0605138 |
| qldpc | panteleev-2022-good | Full paper: asymptotically good qLDPC codes | https://arxiv.org/abs/2111.03654 |
| qldpc | breuckmann-2021-ldpc | Full paper: qLDPC review | https://arxiv.org/abs/2103.06309 |
| qldpc | bravyi-2024-gross | Full paper: the gross code | https://arxiv.org/abs/2308.07915 |
| floquet-codes | hastings-2021-floquet | Full paper: honeycomb code | https://quantum-journal.org/papers/q-2021-10-19-564/pdf/ |
| floquet-codes | eczoo | Honeycomb Floquet code: Description | https://errorcorrectionzoo.org/c/honeycomb_floquet#description |
| biased-noise | bonillaataides-2021-xzzx | Full paper: XZZX surface code | https://arxiv.org/abs/2009.07851 |
| biased-noise | eczoo | XZZX surface code: Description | https://errorcorrectionzoo.org/c/xzzx#description |
| biased-noise | guillaud-2019-cat | Full paper: repetition code on cat qubits | https://arxiv.org/abs/1904.09474 |
| erasure | wu-2022-erasure | Full paper: erasure conversion | https://arxiv.org/abs/2201.03540 |
| erasure | kubica-2023-erasure | Full paper: erasure qubits | https://arxiv.org/abs/2208.05461 |
| bosonic-codes | terhal-2015-qec | Section II.D.3, Qubit-into-oscillator codes | https://arxiv.org/abs/1302.3428 |
| bosonic-codes | eczoo | GKP code: Description | https://errorcorrectionzoo.org/c/gkp#description |
| bosonic-codes | gottesman-2001-gkp | Full paper: GKP code | https://arxiv.org/abs/quant-ph/0008040 |
| correlated-errors | mcewen-2021-cosmic | Full paper: cosmic-ray error bursts | https://arxiv.org/abs/2104.05219 |
| correlated-errors | google-2024-threshold | Section IV, Probing the ultra-low error regime | https://arxiv.org/abs/2408.13687 |
| logical-qubits | google-2024-threshold | Section II, A surface code memory below threshold | https://arxiv.org/abs/2408.13687 |
| logical-qubits | bluvstein-2023-logical | Full paper: 48 logical qubits on atoms | https://arxiv.org/abs/2312.03982 |
| logical-qubits | lavasani-2026-color | Abstract: below-threshold color code results, October 2026 preprint | https://arxiv.org/abs/2610.24077 |
| resource-estimation | gidney-2021-rsa | Full paper: RSA-2048 with 20 million qubits | https://quantum-journal.org/papers/q-2021-04-15-433/pdf/ |
| resource-estimation | gidney-2025-million | Full paper: under a million qubits | https://arxiv.org/abs/2505.15917 |
| resource-estimation | beverland-2022-estimation | Full paper: requirements for practical advantage | https://arxiv.org/abs/2211.07629 |
| ftqc-architecture | litinski-2019-game | Full paper: A game of surface codes | https://quantum-journal.org/papers/q-2019-03-05-128/pdf/ |
| ftqc-architecture | ibm-course-toolsadvantage | Error correction II: 5.3 Modular architecture | https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage/error-correction-ii#53-modular-architecture-connectivity-couplers-and-chip-lineage |
| ftqc-architecture | beverland-2022-estimation | Full paper: requirements for practical advantage | https://arxiv.org/abs/2211.07629 |
| error-suppression | cywinski-2008-filter | Sections III and IV: Gaussian dephasing and filter functions | https://arxiv.org/abs/0712.2225 |
| error-suppression | krantz-2019-guide | Section III.E.3, Dynamical error suppression | https://arxiv.org/abs/1904.06560 |
| error-suppression | viola-1999-decoupling | Full paper: dynamical decoupling | https://arxiv.org/abs/quant-ph/9809071 |
| zne | li-2017-zne | Full paper: early zero-noise extrapolation | https://arxiv.org/abs/1611.09301 |
| zne | cai-2023-mitigation | Section III.A, Zero-noise extrapolation | https://arxiv.org/pdf/2210.00921v3#page=6 |
| zne | temme-2017-mitigation | Deferred approach to the limit | https://arxiv.org/pdf/1612.02058v3#page=2 |
| pec | endo-2018-practical | Full paper: learned noise and PEC | https://arxiv.org/abs/1712.09271 |
| pec | cai-2023-mitigation | Section III.B, Probabilistic error cancellation | https://arxiv.org/abs/2210.00921 |
| pec | vandenberg-2023-pec | Full paper: PEC with learned noise | https://arxiv.org/abs/2201.09866 |
| readout-mitigation | ibm-course-toolsadvantage | Error mitigation: M3 | https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage/error-mitigation#m3 |
| readout-mitigation | cai-2023-mitigation | Section III.C, Measurement error mitigation | https://arxiv.org/abs/2210.00921 |
| readout-mitigation | nation-2021-readout | Full paper: M3 readout mitigation | https://arxiv.org/abs/2108.12518 |
| twirling | dankert-2009-twirl | Full paper: unitary designs and twirling | https://arxiv.org/abs/quant-ph/0606161 |
| twirling | wallman-2016-twirling | Full paper: randomized compiling | https://arxiv.org/abs/1512.01098 |
| twirling | hashim-2021-rc | Full paper: randomized compiling on a superconducting processor | https://arxiv.org/abs/2010.00215 |
| mitigation-zoo | cai-2023-mitigation | Section III.D, Symmetry constraints | https://arxiv.org/abs/2210.00921 |
| mitigation-zoo | huggins-2021-virtual | Full paper: virtual distillation | https://arxiv.org/abs/2011.07064 |
| mitigation-zoo | czarnik-2021-cdr | Full paper: Clifford data regression | https://quantum-journal.org/papers/q-2021-11-26-592/pdf/ |
| mitigation-limits | takagi-2022-limits | Theorem 3 | https://arxiv.org/pdf/2109.04457v5#page=6 |
| mitigation-limits | quek-2024-limits | Theorem 1 | https://arxiv.org/pdf/2210.11505v3#page=3 |
| mitigation-limits | cai-2023-mitigation | Section II.D, Exponential scaling of the sampling overhead | https://arxiv.org/abs/2210.00921 |
| ft-algorithm-demos | bluvstein-2023-logical | Full paper: algorithms on 48 logical qubits | https://arxiv.org/abs/2312.03982 |
| ft-algorithm-demos | perlin-2026-ft | Abstract: QAOA and HHL on up to 12 logical qubits, near break-even (Phys. Rev. X 2026) | https://arxiv.org/abs/2603.04584 |
| ft-algorithm-demos | he-2025-iceberg | Abstract: QAOA with the Iceberg error-detection code on up to 20 logical qubits | https://arxiv.org/abs/2409.12104 |
| software-stack | ibm-course-practice | Running quantum circuits: Software, Qiskit and IBM Quantum Compute Service | https://quantum.cloud.ibm.com/learning/en/courses/quantum-computing-in-practice/running-quantum-circuits#software-qiskit-and-ibm-quantum-compute-service |
| software-stack | ibm-course-useqc | Quantum computing context: Quantum computing components | https://quantum.cloud.ibm.com/learning/en/courses/use-a-qc-today/quantum-computing-context#quantum-computing-components |
| software-stack | javadiabhari-2024-qiskit | Full paper: Qiskit design and layers | https://arxiv.org/abs/2405.08810 |
| hello-quantum | ibm-course-useqc | Build and run your first quantum program | https://quantum.cloud.ibm.com/learning/en/courses/use-a-qc-today/build-and-run-your-first-quantum-program#create-and-run-a-quantum-program-using-qiskit |
| hello-quantum | qiskit-docs | Run your first circuit on hardware | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-compute/hello-world |
| hello-quantum | cirq-docs | Hello Qubit | https://quantumai.google/cirq/start/start |
| qiskit | javadiabhari-2024-qiskit | Full paper: Qiskit design and layers | https://arxiv.org/abs/2405.08810 |
| qiskit | qiskit-docs | Introduction to primitives | https://quantum.cloud.ibm.com/docs/en/qiskit/primitives |
| qiskit | qiskit-docs | Qiskit SDK 2.0 release notes | https://quantum.cloud.ibm.com/docs/en/api/qiskit/release-notes/2.0 |
| cirq | cirq-docs | Cirq basics | https://quantumai.google/cirq/start/basics |
| cirq | qsim-docs | qsim overview | https://quantumai.google/qsim/overview |
| pennylane | pennylane-docs | Quantum circuits | https://docs.pennylane.ai/en/stable/introduction/circuits.html |
| pennylane | pennylane-docs | Gradients and training | https://docs.pennylane.ai/en/stable/introduction/interfaces.html |
| pennylane | bergholm-2018-pennylane | Full paper: PennyLane | https://arxiv.org/abs/1811.04968 |
| qsharp | qdk-docs | Introduction to Q# | https://learn.microsoft.com/en-us/azure/quantum/qsharp-overview |
| qsharp | azure-estimator-docs | Introduction to the resource estimator | https://learn.microsoft.com/en-us/azure/quantum/intro-to-resource-estimation |
| tket | sivarajah-2020-tket | Full paper: tket compiler | https://arxiv.org/abs/2003.10611 |
| sdk-zoo | killoran-2019-strawberry | Full paper: Strawberry Fields | https://quantum-journal.org/papers/q-2019-03-11-129/pdf/ |
| sdk-zoo | smith-2016-quil | Full paper: Quil and pyQuil | https://arxiv.org/abs/1608.03355 |
| quantum-languages | green-2013-quipper | Full paper: Quipper | https://arxiv.org/abs/1304.3390 |
| quantum-languages | qdk-docs | Introduction to Q# | https://learn.microsoft.com/en-us/azure/quantum/qsharp-overview |
| openqasm | cross-2022-openqasm | Full paper: OpenQASM 3 | https://arxiv.org/abs/2104.14722 |
| openqasm | qiskit-docs | Introduction to OpenQASM | https://quantum.cloud.ibm.com/docs/en/qiskit/introduction-to-qasm |
| openqasm | cross-2017-openqasm | Full paper: OpenQASM 2 | https://arxiv.org/abs/1707.03429 |
| qir | qdk-docs | Quantum Intermediate Representation | https://learn.microsoft.com/en-us/azure/quantum/concepts-qir |
| qir | mccaskey-2021-mlir | Full paper: MLIR dialect for quantum | https://arxiv.org/abs/2101.11365 |
| simulators | ibm-course-business | How to become quantum ready: Simulators | https://quantum.cloud.ibm.com/learning/en/courses/quantum-business-foundations/how-to-become-quantum-ready#simulators |
| simulators | preskill-nisq | Section 4.1, The 50-qubit barrier | https://quantum-journal.org/papers/q-2018-08-06-79/pdf/#page=4 |
| simulators | deraedt-2019-simulator | Full paper: massively parallel simulator | https://arxiv.org/abs/1805.04708 |
| statevector-sim | qiskit-docs | Exact and noisy simulation with Qiskit Aer primitives | https://quantum.cloud.ibm.com/docs/en/qiskit/simulate-with-qiskit-aer |
| statevector-sim | cirq-docs | Simulation | https://quantumai.google/cirq/simulate/simulation |
| statevector-sim | deraedt-2019-simulator | Full paper: massively parallel simulator | https://arxiv.org/abs/1805.04708 |
| density-matrix-sim | qiskit-docs | Build noise models | https://quantum.cloud.ibm.com/docs/en/qiskit/build-noise-models |
| density-matrix-sim | cirq-docs | Noisy simulation | https://quantumai.google/cirq/simulate/noisy_simulation |
| density-matrix-sim | johansson-2013-qutip | Full paper: QuTiP | https://arxiv.org/abs/1211.6518 |
| stabilizer-sim | gidney-2021-stim | Full paper: Stim | https://quantum-journal.org/papers/q-2021-07-06-497/pdf/ |
| stabilizer-sim | aaronson-2018-notes | Section 28.1, The Gottesman-Knill theorem | https://www.scottaaronson.com/qclec.pdf#page=253 |
| stabilizer-sim | aaronson-2004-stabilizer | Full paper: CHP stabilizer simulation | https://arxiv.org/abs/quant-ph/0406196 |
| tensor-network-sim | vidal-2003-simulation | Full paper: slightly entangled states (MPS) | https://arxiv.org/abs/quant-ph/0301063 |
| tensor-network-sim | markov-2008-tensor | Full paper: tensor network contraction | https://arxiv.org/abs/quant-ph/0511069 |
| tensor-network-sim | tindall-2024-kicked | Full paper: tensor networks vs IBM Eagle | https://arxiv.org/abs/2306.14887 |
| gpu-sim | qsim-docs | Choosing hardware for your qsim simulation | https://quantumai.google/qsim/choose_hw |
| gpu-sim | pennylane-docs | Lightning GPU device | https://docs.pennylane.ai/projects/lightning/en/stable/lightning_gpu/device.html |
| open-systems-sim | johansson-2013-qutip | Full paper: QuTiP | https://arxiv.org/abs/1211.6518 |
| gate-synthesis | dawson-2005-solovay | Full paper: Solovay-Kitaev algorithm | https://arxiv.org/abs/quant-ph/0505030 |
| gate-synthesis | ross-2014-synthesis | Full paper: exact Clifford+T rotations | https://arxiv.org/abs/1403.2975 |
| gate-synthesis | vatan-2004-optimal | Full paper: two-qubit gates (KAK) | https://arxiv.org/abs/quant-ph/0308006 |
| circuit-optimization | ibm-course-utilityscale | Quantum circuit optimization: 2. Circuit optimization matters | https://quantum.cloud.ibm.com/learning/en/courses/utility-scale-quantum-computing/quantum-circuit-optimization#2-circuit-optimization-matters |
| circuit-optimization | nam-2018-optimization | Full paper: automated circuit optimization | https://arxiv.org/abs/1710.07345 |
| circuit-optimization | qiskit-docs | Transpiler stages | https://quantum.cloud.ibm.com/docs/en/qiskit/transpiler-stages |
| pulse-control | alexander-2020-pulse | Full paper: Qiskit Pulse | https://arxiv.org/abs/2004.06755 |
| pulse-control | qiskit-docs | Qiskit SDK 2.0 release notes | https://quantum.cloud.ibm.com/docs/en/api/qiskit/release-notes/2.0 |
| optimal-control | glaser-2015-control | Full paper: quantum optimal control roadmap | https://arxiv.org/abs/1508.00442 |
| circuit-cutting | ibm-course-toolsadvantage | Modern workflows: Circuit cutting | https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage/modern-workflows#circuit-cutting |
| circuit-cutting | peng-2020-cutting | Full paper: cutting large circuits | https://arxiv.org/abs/1904.00102 |
| circuit-cutting | mitarai-2021-cutting | Full paper: virtual two-qubit gates | https://arxiv.org/abs/1909.07534 |
| hybrid-loops | qiskit-docs | Introduction to primitives | https://quantum.cloud.ibm.com/docs/en/qiskit/primitives |
| hybrid-loops | ibm-course-useqc | Your first quantum experiment: Experiment 2, Estimator | https://quantum.cloud.ibm.com/learning/en/courses/use-a-qc-today/your-first-quantum-experiment#experiment-2-use-estimator-to-measure-the-energy |
| hybrid-loops | cerezo-2021-vqa | Full paper: variational algorithms review | https://arxiv.org/abs/2012.09265 |
| qubo | lucas-2014-ising | Full paper: Ising formulations | https://arxiv.org/abs/1302.5843 |
| qubo | ibm-course-practice | Mapping: Max-cut | https://quantum.cloud.ibm.com/learning/en/courses/quantum-computing-in-practice/mapping#max-cut |
| run-on-hardware | ibm-course-useqc | Build and run: Run on a QPU and visualize results | https://quantum.cloud.ibm.com/learning/en/courses/use-a-qc-today/build-and-run-your-first-quantum-program#run-on-a-qpu-and-visualize-results |
| run-on-hardware | qiskit-docs | View backend details | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-compute/qpu-information |
| run-on-hardware | ibm-course-utilityscale | Hardware: 3. Qubit properties | https://quantum.cloud.ibm.com/learning/en/courses/utility-scale-quantum-computing/hardware#3-qubit-properties |
| mitigation-tools | larose-2022-mitiq | Full paper: Mitiq | https://quantum-journal.org/papers/q-2022-08-11-774/pdf/ |
| mitigation-tools | qiskit-docs | Overview of noise management techniques | https://quantum.cloud.ibm.com/docs/en/guides/error-mitigation-and-suppression-techniques |
| qec-tools | gidney-2021-stim | Full paper: Stim | https://quantum-journal.org/papers/q-2021-07-06-497/pdf/ |
| qec-tools | higgott-2022-pymatching | Full paper: PyMatching | https://arxiv.org/abs/2105.13082 |
| resource-estimators | azure-estimator-docs | Introduction to the resource estimator | https://learn.microsoft.com/en-us/azure/quantum/intro-to-resource-estimation |
| resource-estimators | qualtran-docs | Qualtran | https://quantumai.google/qualtran |
| resource-estimators | harrigan-2024-qualtran | Full paper: Qualtran | https://arxiv.org/abs/2409.04643 |
| benchmark-tools | quetschlich-2023-mqtbench | Full paper: MQT Bench | https://quantum-journal.org/papers/q-2023-07-20-1062/pdf/ |
| benchmark-tools | lubinski-2023-benchmarks | Full paper: QED-C benchmarks | https://arxiv.org/abs/2110.03137 |
| benchmark-tools | tomesh-2022-supermarq | Full paper: SupermarQ | https://arxiv.org/abs/2202.11045 |
| debugging | huang-2019-assertions | Full paper: statistical assertions | https://arxiv.org/abs/1905.09721 |
| debugging | zhao-2020-software | Section 7, Quantum software testing | https://arxiv.org/abs/2007.07047 |
| hybrid-hpc | ibm-course-hpc | Compute resources: New type of resource, QPU | https://quantum.cloud.ibm.com/learning/en/courses/integrating-quantum-and-high-performance-computing/compute-resources#new-type-of-resource-qpu-quantum-processing-unit |
| hybrid-hpc | ibm-course-hpc | Programming models: Programming model for QPUs | https://quantum.cloud.ibm.com/learning/en/courses/integrating-quantum-and-high-performance-computing/programming-models#programming-model-for-qpus |
| hybrid-hpc | alexeev-2024-hpc | Full paper: quantum-centric supercomputing | https://arxiv.org/abs/2312.09733 |
| history | hagar-2024-quantcomp | Section 1.3, Milestones | https://plato.stanford.edu/entries/qt-quantcomp/#Mile |
| history | preskill-2021-forty | Section 1.3, From Feynman to Shor and beyond | https://arxiv.org/abs/2106.10522 |
| history | dewolf-notes | Section 1.1, Introduction | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=13 |
| nobel-prizes | myrvold-2024-bell | Section 4, Early experimental tests of Bell inequalities | https://plato.stanford.edu/entries/bell-theorem/#EarlExpeTestBellIneq |
| cloud | ibm-course-useqc | Build and run: Run on a QPU and visualize results | https://quantum.cloud.ibm.com/learning/en/courses/use-a-qc-today/build-and-run-your-first-quantum-program#run-on-a-qpu-and-visualize-results |
| cloud | devitt-2016-cloud | Full paper: experiments in the cloud (2016) | https://arxiv.org/abs/1605.05709 |
| advantage | harrow-2017-supremacy | Full paper: quantum supremacy review | https://arxiv.org/abs/1809.07442 |
| advantage | larose-2024-history | Section 2.1, General remarks on quantum advantage | https://arxiv.org/abs/2412.14703 |
| advantage | preskill-2012-crossroads | Full paper: where "supremacy" was coined | https://arxiv.org/abs/1203.5813 |
| sycamore-2019 | larose-2024-history | Section 2.2, The first demonstration of quantum advantage | https://arxiv.org/abs/2412.14703 |
| sycamore-2019 | pednault-2019-sycamore | Full paper: IBM 2.5-day estimate | https://arxiv.org/abs/1910.09534 |
| sycamore-2019 | pan-2022-sycamore | Full paper: tensor methods close the gap | https://arxiv.org/abs/2111.03011 |
| ustc-advantage | larose-2024-history | Section 2.3, Two Gaussian boson sampling experiments | https://arxiv.org/abs/2412.14703 |
| ustc-advantage | zhong-2020-jiuzhang | Full paper: Jiuzhang | https://arxiv.org/abs/2012.01625 |
| ustc-advantage | gao-2025-zuchongzhi | Full paper: Zuchongzhi 3.0 | https://arxiv.org/abs/2412.11924 |
| utility-2023 | ibm-course-utilityscale | Utility I: Introduction to the utility paper | https://quantum.cloud.ibm.com/learning/en/courses/utility-scale-quantum-computing/utility-i#1-introduction-to-the-utility-paper |
| utility-2023 | tindall-2024-kicked | Full paper: tensor networks vs IBM Eagle | https://arxiv.org/abs/2306.14887 |
| utility-2023 | larose-2024-history | Section 2.8, A quickly refuted quantum simulation | https://arxiv.org/abs/2412.14703 |
| willow-2024 | google-2024-threshold | Full paper: QEC below threshold | https://arxiv.org/abs/2408.13687 |
| willow-2024 | morvan-2024-rcs | Full paper: random circuit sampling phases | https://arxiv.org/abs/2304.11119 |
| annealing-claims | king-2025-beyond | Full paper: D-Wave beyond-classical claim | https://arxiv.org/abs/2403.00910 |
| annealing-claims | tindall-2025-dynamics | Full paper: tensor-network reply | https://arxiv.org/abs/2503.05693 |
| annealing-claims | larose-2024-history | Section 2.9, A quantum simulation experiment by D-Wave | https://arxiv.org/abs/2412.14703 |
| verifiable-advantage | liu-2025-certified | Full paper: certified randomness on H2 | https://arxiv.org/abs/2503.20498 |
| verifiable-advantage | abanin-2025-echoes | Full paper: Quantum Echoes (OTOC) | https://arxiv.org/abs/2506.10191 |
| classical-pushback | larose-2024-history | Section 2, Quantum advantage experiments | https://arxiv.org/abs/2412.14703 |
| classical-pushback | pan-2022-sycamore | Full paper: tensor methods close the gap | https://arxiv.org/abs/2111.03011 |
| classical-pushback | tindall-2024-kicked | Full paper: tensor networks vs IBM Eagle | https://arxiv.org/abs/2306.14887 |
| use-cases | ibm-course-useqc | Quantum computing context: Likely application areas | https://quantum.cloud.ibm.com/learning/en/courses/use-a-qc-today/quantum-computing-context#likely-application-areas-of-quantum-computing |
| use-cases | hoefler-2023-disentangling | Full paper: hype vs practicality | https://arxiv.org/abs/2307.00523 |
| use-cases | dalzell-2023-survey | Full survey: applications and end-to-end costs | https://arxiv.org/abs/2310.03011 |
| speedup-check | babbush-2021-focus | Full paper: beyond quadratic speedups | https://arxiv.org/abs/2011.04149 |
| speedup-check | hoefler-2023-disentangling | Full paper: hype vs practicality | https://arxiv.org/abs/2307.00523 |
| chemistry-materials | reiher-2017-femoco | Full paper: FeMoco on a quantum computer | https://arxiv.org/abs/1605.03590 |
| chemistry-materials | lee-2023-evidence | Full paper: evidence for exponential advantage | https://arxiv.org/abs/2208.02199 |
| chemistry-materials | dalzell-2023-survey | Chapter 2, Quantum chemistry | https://arxiv.org/abs/2310.03011 |
| optimization-logistics | abbas-2024-optimization | Full paper: quantum optimization review | https://arxiv.org/abs/2312.02279 |
| optimization-logistics | dalzell-2023-survey | Chapter 4, Combinatorial optimization | https://arxiv.org/abs/2310.03011 |
| optimization-logistics | ibm-course-business | Business impacts: Distribution and logistics | https://quantum.cloud.ibm.com/learning/en/courses/quantum-business-foundations/business-impacts#distribution-and-logistics |
| finance | chakrabarti-2021-threshold | Full paper: threshold for derivative pricing | https://quantum-journal.org/papers/q-2021-06-01-463/pdf/ |
| finance | herman-2022-survey | Full paper: finance survey | https://arxiv.org/abs/2201.02773 |
| finance | dalzell-2023-survey | Chapter 8, Finance | https://arxiv.org/abs/2310.03011 |
| quantum-ml | dewolf-notes | Chapter 19, Quantum machine learning | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=175 |
| quantum-ml | tang-2019-recommendation | Full paper: dequantized recommendation | https://arxiv.org/abs/1807.04271 |
| quantum-ml | cerezo-2022-qml | Full paper: QML challenges | https://arxiv.org/abs/2303.09491 |
| hype | hoefler-2023-disentangling | Full paper: hype vs practicality | https://arxiv.org/abs/2307.00523 |
| hype | larose-2024-history | Section 2.1, General remarks on quantum advantage | https://arxiv.org/abs/2412.14703 |
| geopolitics | chen-2016-ir8105 | Section 1, Introduction (Table 1, impact on crypto) | https://nvlpubs.nist.gov/nistpubs/ir/2016/NIST.IR.8105.pdf#page=6 |
| responsible-quantum | kop-2023-responsible | Full paper: responsible quantum technology | https://arxiv.org/abs/2303.16671 |
| responsible-quantum | schmidt-2025-resqt | Full paper: ResQT community perspective | https://arxiv.org/abs/2509.19815 |
| careers | fox-2020-industry | Full paper: jobs and skills in industry | https://arxiv.org/abs/2006.16444 |
| careers | hughes-2021-needs | Full paper: needs of the quantum industry | https://arxiv.org/abs/2109.03601 |
| skills | fox-2020-industry | Full paper: jobs and skills in industry | https://arxiv.org/abs/2006.16444 |
| skills | hughes-2021-needs | Full paper: needs of the quantum industry | https://arxiv.org/abs/2109.03601 |

## Gaps

Historical curator notes from November 2026, not a live issue list or proof of current access. Consult the current picks and #9 for live verification. Stops recorded with no pick: `network-milestones`, `atomic-clocks`, `quantum-standards`, `cuda-q`, `braket`, `who-builds`, `roadmaps`, `investment`, `national-programs`, `supply-chain`.

### Math, foundations, circuits

No stop is left empty. Weak spots:

- `multi-controlled`, `pauli-rotations`: only one section of a research paper. No free source at Intermediate level found.
- `topological-model`: Nayak et al. and the Freedman–Larsen–Wang research proof; no introductory pick.
- `single-qubit-unitary`: current picks include OpenQASM 2, OpenQASM 3 and its official specification; the original one-pick gap is obsolete.
- `decomposition`: current Barenco pick names Section VIII, two-level decomposition; the old missing-pick note is obsolete.
- One pick only: `mach-zehnder`, `quantum-zeno`, `ghz-paradox`, `no-signaling`, `fredkin`, `zx-calculus`.

### Algorithms, theory

- Thin (1 pick only): `analog-simulation`, `adapt-vqe`, `imaginary-time`, `tda`, `simon-attacks`, `speedup-needs-structure`. Most have a stronger open access paper under "Could not verify".
- Level: these Intermediate stops have no pick at undergraduate level, only graduate notes, reviews or papers: `quantum-counting`, `amplitude-estimation`, `minimum-finding`, `graph-queries`, `analog-simulation`, `fermion-mapping`, `state-prep`, `parameter-shift`, `xeb`.

### Information, protocols, networks

- `network-milestones` (Beginner): `-`. No free beginner or undergraduate source covers DARPA 2003, Delft 2021 and Boston 2024. Closest: Azuma et al. 2023 review, Section V.H (graduate, ends before 2024). The research papers (pompili-2021-multinode, knaut-2024-memory) are not allowed on a Beginner stop.
- `atomic-clocks` (Beginner): `-`. The BIPM SI Brochure is blocked (see below). Only graduate picks exist: Ludlow et al. 2015, Section VII.A (arXiv:1407.3493v2, page 59) and Degen et al. 2017, Section III.D (page 6).
- `quantum-standards`: `-`. BIPM is blocked; von Klitzing 1980 and Josephson 1962 are not free.
- One pick only: `conference-key`, `quantum-imaging`.
- Scope facts the picks do not back: Jinan-1 12,900 km key (2025) in `satellites`; the 2019 and 2023 dates in `ligo`; flight trials 2024 to 2025 in `inertial-navigation`; NCSC and EU dates in `pqc-migration`; agency positions in `qkd-vs-pqc` (the picks give the QKD side); ITU-T Y.3800 and ISO/IEC 23837 in `qkd-standards`; HAWK withdrawal (July 2026) in `other-pqc`; draft FIPS 206 in `fn-dsa` (no draft found on csrc.nist.gov); the 2026 Pinnacle preprint in `q-day`; the Cloudflare traffic share in `hybrid-crypto`; NIST's CURBy beacon in `di-randomness`.

### Hardware, error correction, software, industry

No free, exact, reachable source (Picks row is `-`):

- `cuda-q`: only the NVIDIA docs fit, and that host is blocked.
- `braket`: only the AWS docs fit, and that host is blocked.
- `who-builds`, `roadmaps`, `investment`: only company pages, consulting reports or blocked government pages (DARPA, GAO, National Academies).
- `national-programs`: the laws and strategies sit on blocked government hosts (congress.gov, govinfo.gov, gov.uk, OECD, EU).
- `supply-chain`: no free official report found on a reachable host.

Partial or weak cover:

- `nobel-prizes`: only the 2022 Bell-test work (SEP). The 2012 and 2025 prizes need nobelprize.org, which is blocked.
- `geopolitics`: NIST IR 8105 covers the crypto risk only. The export rule (Federal Register 2024-19633) and OECD pages are blocked.
- `topological`: picks explain the Majorana route; no free source found for Majorana 1 (2025) or the 2026 critique.
- `ft-algorithm-demos`: built from Bluvstein 2023, He et al. 2025 and Perlin et al. 2026 (Phys. Rev. X 16, 041048; arXiv 2603.04584).
- `cryogenics`, `spin-qubits`, `sdk-zoo`: no pick at Beginner level. Picks are a research paper (Krinner), a graduate review (Burkard) and software papers (Killoran, Smith).
- One pick only: `silicon-fab`, `tket`, `open-systems-sim`, `optimal-control`, `nobel-prizes`, `geopolitics`. (The current ft-algorithm-demos row has three picks.)
- Many papers have an open journal copy on nature.com, journals.aps.org, iopscience, pnas.org or springeropen, all blocked here. Those picks link the arXiv PDF instead (for example Linke, Bonilla Ataides, Wu, Kubica, Breuckmann, Babbush, Nation, Takagi, Lee, Fox, Tindall, Krinner).

## Could not verify

Historical November 2026 attempted sources, not current access verdicts. Some now have accessible equivalents in the current registry. Do not assume availability or unavailability from this list; check the actual URL and body in scope. The [original curator list](https://github.com/alinademi/quantum-algos/blob/d88bd2a824250565870addf944d621617d5c5bc7/docs/references.md#L2359-L2503) is preserved.

### Math, foundations, circuits

| stop | key | Would use | Why |
|---|---|---|---|
| double-slit, interference | feynman-1965-flp3 | https://www.feynmanlectures.caltech.edu/III_01.html | Site blocks scripts (Cloudflare) |
| topological-model | preskill-ph219 | http://theory.caltech.edu/~preskill/ph219/ (curriculum cites ch. 9) | Host does not resolve |
| vector-spaces, inner-product, spectral-theorem, svd-polar | axler-2024-ladr | https://linear.axler.net/LADR4e.pdf | linear.axler.net and link.springer.com blocked |
| zx-calculus | coecke-2011-interacting | https://iopscience.iop.org/article/10.1088/1367-2630/13/4/043016 | iopscience.iop.org blocked |
| circuit-languages | cross-2022-openqasm | https://dl.acm.org/doi/10.1145/3505636 | dl.acm.org returns 403 |
| qudits | wang-2020-qudits | https://www.frontiersin.org/articles/10.3389/fphy.2020.589504/full | frontiersin.org blocked |

### Algorithms, theory

These journal URLs were inaccessible to the curator. A lawful free arXiv copy is allowed if its identity, version and exact location support the claim. URLs below are historical alternatives, not current reader picks.

| stop | Source | URL | Why |
|---|---|---|---|
| speedup-types | Montanaro 2016, Quantum algorithms: an overview (npj QI) | https://www.nature.com/articles/npjqi201523 | nature.com refused by proxy |
| backtracking | Montanaro 2018, Quantum-walk speedup of backtracking algorithms (Theory of Computing) | https://theoryofcomputing.org/articles/v014a015 | host refused by proxy |
| backtracking | Montanaro 2020, Quantum speedup of branch-and-bound algorithms (PRR) | https://link.aps.org/doi/10.1103/PhysRevResearch.2.013056 | APS blocks scripts (Cloudflare) |
| spatial-search | Aaronson and Ambainis 2005, Quantum search of spatial regions (Theory of Computing) | https://theoryofcomputing.org/articles/v001a004 | host refused by proxy |
| nand-tree | Farhi, Goldstone and Gutmann 2008, Hamiltonian NAND tree (Theory of Computing) | https://theoryofcomputing.org/articles/v004a008 | host refused by proxy |
| qsp, qsvt | Martyn et al. 2021, A grand unification of quantum algorithms (PRX Quantum) | https://link.aps.org/doi/10.1103/PRXQuantum.2.040203 | APS blocks scripts |
| trotter | Childs et al. 2021, Theory of Trotter error (PRX) | https://link.aps.org/doi/10.1103/PhysRevX.11.011020 | APS blocks scripts |
| early-ft-qpe | Lin and Tong 2022 (PRX Quantum) | https://link.aps.org/doi/10.1103/PRXQuantum.3.010318 | APS blocks scripts |
| early-ft-qpe | Ding and Lin 2023, Even shorter circuit for phase estimation (PRX Quantum) | https://link.aps.org/doi/10.1103/PRXQuantum.4.020331 | APS blocks scripts |
| femoco | Lee et al. 2021, tensor hypercontraction (PRX Quantum) | https://link.aps.org/doi/10.1103/PRXQuantum.2.030305 | APS blocks scripts |
| lattice-gauge | Bauer et al. 2023, Quantum simulation for high energy physics (PRX Quantum) | https://link.aps.org/doi/10.1103/PRXQuantum.4.027001 | APS blocks scripts |
| linear-solvers | Costa et al. 2022, discrete adiabatic linear solver (PRX Quantum) | https://link.aps.org/doi/10.1103/PRXQuantum.3.040303 | APS blocks scripts |
| differential-equations | Babbush et al. 2023, coupled classical oscillators (PRX) | https://link.aps.org/doi/10.1103/PhysRevX.13.041041 | APS blocks scripts |
| qaoa-variants | Hadfield et al. 2019, Quantum alternating operator ansatz (Algorithms) | https://www.mdpi.com/1999-4893/12/2/34 | host refused by proxy |
| quantum-generative | benedetti-2019-generative | Methods, generative modeling and circuit training | https://arxiv.org/abs/1801.07686 |
| boson-sampling | Aaronson and Arkhipov 2013 (Theory of Computing) | https://theoryofcomputing.org/articles/v009a004 | host refused by proxy |
| boson-sampling | Brod et al. 2019, boson sampling review (Advanced Photonics, CC BY) | https://www.spiedigitallibrary.org/journals/advanced-photonics/volume-1/issue-03/034001/Photonic-implementation-of-boson-sampling-a-review/10.1117/1.AP.1.3.034001.full | host refused by proxy |
| regev-factoring | Pilatte 2026 (Forum of Mathematics, Pi, CC BY) | https://www.cambridge.org/core/product/identifier/S2050508625100231/type/journal_article | cambridge.org blocks scripts |
| speedup-needs-structure | Aaronson and Ambainis 2014, The need for structure (Theory of Computing) | https://theoryofcomputing.org/articles/v010a006 | host refused by proxy |
| oracle-separations, forrelation | Raz and Tal, Oracle separation of BQP and PH (free copy on ECCC) | - | eccc.weizmann.ac.il refused by proxy; report reachable through web search; sandbox proxy refused |
| proofs-of-quantumness | Yamakawa and Zhandry 2024, Verifiable quantum advantage without structure (JACM, CC BY) | https://dl.acm.org/doi/10.1145/3658665 | dl.acm.org blocks scripts |
| verification | Gheorghiu, Kapourniotis and Kashefi 2019, verification overview (Theory Comput. Syst., CC BY) | http://link.springer.com/10.1007/s00224-018-9872-3 | Springer refused by proxy |
| noise-limits | Chen et al. 2023, The complexity of NISQ (Nature Communications) | https://www.nature.com/articles/s41467-023-41217-6 | nature.com refused by proxy |
| noise-limits | Aharonov et al. 2023, classical algorithm for noisy RCS (STOC, CC BY) | https://dl.acm.org/doi/10.1145/3564246.3585234 | dl.acm.org blocks scripts |
| no-fast-forwarding | Atia and Aharonov 2017 (Nature Communications) | https://www.nature.com/articles/s41467-017-01637-7 | nature.com refused by proxy |
| fine-print | Babbush et al. 2021, Focus beyond quadratic speedups (PRX Quantum) | https://link.aps.org/doi/10.1103/PRXQuantum.2.010103 | APS blocks scripts |
| proving-advantage | Babbush et al. 2026, Grand challenge of quantum applications (PRX Quantum) | https://link.aps.org/doi/10.1103/6r9l-lynr | APS blocks scripts |
| proving-advantage | Huang et al. 2026, Vast world of quantum advantage (PRX) | https://link.aps.org/doi/10.1103/tn89-g1xz | APS blocks scripts |

### Information, protocols, networks

Blocked hosts. Where an open journal copy exists but its host is blocked, the Picks use the arXiv copy.

| stop | source | URL I would use | block |
|---|---|---|---|
| certification, randomized-benchmarking | kliesch-2021-certification, helsen-2022-rb (PRX Quantum, open access) | https://journals.aps.org/prxquantum/abstract/10.1103/PRXQuantum.2.010201 | journals.aps.org: 403 |
| ligo | ganapathy-2023-squeezing (PRX, open access) | https://journals.aps.org/prx/abstract/10.1103/PhysRevX.13.041021 | journals.aps.org: 403 |
| magic | veitch-2014-magic (New J. Phys., open access) | https://iopscience.iop.org/article/10.1088/1367-2630/16/1/013009 | iopscience.iop.org: 403 |
| trusted-nodes | peev-2009-secoqc (New J. Phys., open access) | https://iopscience.iop.org/article/10.1088/1367-2630/11/7/075001 | iopscience.iop.org: 403 |
| qkd-standards | langer-2009-standardization (New J. Phys., open access) | https://iopscience.iop.org/article/10.1088/1367-2630/11/5/055051 | iopscience.iop.org: 403 |
| blind-qc, repeaterless-bound, noise-in-metrology, entanglement-routing, network-stack, randomness-extraction, gravimeters | fitzsimons-2017-private, pirandola-2017-limits, takeoka-2014-tradeoff, demkowicz-2012-elusive, pant-2019-routing, pompili-2022-stack, ma-2016-qrng, stray-2022-gravity (npj QI, Nat. Commun., Nature) | https://www.nature.com/articles/ncomms15043 (and the same pattern for the others) | www.nature.com: proxy refused |
| open-systems | manzano-2020-lindblad (AIP Advances, open access) | DOI 10.1063/1.5115323 on pubs.aip.org | pubs.aip.org: proxy refused |
| crypto-coins | aggarwal-2018-bitcoin (Ledger, open access) | DOI 10.5195/ledger.2018.127 on ledger.pitt.edu | ledger.pitt.edu: proxy refused |
| rydberg-sensors | fancher-2021-rydberg (IEEE TQE, open access) | DOI 10.1109/TQE.2021.3065227 on ieeexplore.ieee.org | ieeexplore.ieee.org: 418 |
| atomic-clocks, quantum-standards | bipm-2019-si (SI Brochure) | https://www.bipm.org/en/publications/si-brochure | www.bipm.org: proxy refused |
| shannon-entropy | mackay-2003-itila | http://www.inference.org.uk/mackay/itila/book.html | host does not resolve |
| hndl, lattice-crypto | Mosca 2015 and Peikert 2015 on IACR ePrint | https://eprint.iacr.org/ (paper numbers not checked) | eprint.iacr.org: proxy refused |
| qkd-vs-pqc, pqc-migration | NCSC, NSA, BSI and ANSSI position papers; EU PQC roadmap | not checked | ncsc.gov.uk, nsa.gov, bsi.bund.de, cyber.gouv.fr, digital-strategy.ec.europa.eu: proxy refused |
| qkd-standards | ITU-T Y.3800 | not checked | www.itu.int: proxy refused |

### Hardware, error correction, software, industry

| stop | URL I would use | why |
|---|---|---|
| nobel-prizes | https://www.nobelprize.org/prizes/physics/2025/popular-information/ | nobelprize.org blocked |
| nobel-prizes | https://www.nobelprize.org/prizes/physics/2012/popular-information/ | nobelprize.org blocked |
| josephson-junction | https://www.nobelprize.org/prizes/physics/2025/popular-information/ | nobelprize.org blocked |
| control-electronics | https://www.nature.com/articles/npjqi201511 | nature.com blocked (Reilly, open access) |
| trapped-ions, superconducting, neutral-atoms, spin-qubits, photonic, cryogenics | https://nap.nationalacademies.org/read/25196/chapter/7 | National Academies host blocked; would be the Beginner pick |
| cuda-q | https://nvidia.github.io/cuda-quantum/latest/ | host blocked |
| braket | https://docs.aws.amazon.com/braket/latest/developerguide/what-is-braket.html | host blocked |
| tket | https://docs.quantinuum.com/tket/ | host blocked |
| qubo, sdk-zoo | https://docs.dwavequantum.com/ | host blocked |
| openqasm | https://openqasm.com/ | host blocked |
| qir | https://github.com/qir-alliance/qir-spec | github.com blocked |
| open-systems-sim | https://qutip.org/ | host blocked |
| mitigation-tools | https://mitiq.readthedocs.io/ | host blocked |
| utility-2023 | https://www.nature.com/articles/s41586-023-06096-3 | nature.com blocked; no arXiv copy (Kim et al.) |
| roadmaps | https://www.darpa.mil/research/programs/quantum-benchmarking-initiative | darpa.mil blocked |
| national-programs | https://www.gov.uk/government/publications/national-quantum-strategy | gov.uk blocked |
| national-programs | https://www.govinfo.gov/content/pkg/PLAW-115publ368/pdf/PLAW-115publ368.pdf | govinfo.gov blocked |
| geopolitics | https://www.federalregister.gov/documents/2024/09/06/2024-19633 | federalregister.gov blocked |
| responsible-quantum | https://www.weforum.org/ (Quantum Computing Governance Principles, 2022) | weforum.org blocked |
