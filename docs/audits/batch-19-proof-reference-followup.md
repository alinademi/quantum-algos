# Batch 19: finished proof and reference follow-up

Baseline lesson/code/registry: 10ee8dd14d3e0d76305aea35b7ac527e53d7603a. Original audit: [batch-19.md](batch-19.md) and each stop's ledger. This supplement supersedes the open proof statuses of the listed claims, not the pinned original observations. No lesson, simulator or registry content was changed.

## Independent proof evidence

| Claim | Proof and reference | Disposition |
|---|---|---|
| noise-sources-03/-04/-11 | [Koch, Krantz, Sarovar derivations](https://github.com/alinademi/quantum-algos/blob/ee465dfdbd4afeec8bccc31c6e2f0868547f2128/docs/audits/proofs/batch-19-noise.md), #508 | Charge asymptotic and low-occupation dispersive rate verified; effective vs raw PSD stated; source's actual crosstalk count O(n³ log n), not strict cubic (#511). |
| photonic-05 | [KLM gate amplitudes, teleportation, overhead](https://github.com/alinademi/quantum-algos/blob/119f7ce298dd3c821e4bb86159d4a8a4599efb64/docs/audits/proofs/batch-19-klm.md), #506 | Proven ideal-component scalability via general threshold construction, not a numerical optical device threshold. |
| annealing circuit equivalence | [Adiabatic legal/illegal and wrong-input gap, runtime, reverse simulation](https://github.com/alinademi/quantum-algos/blob/fb6bb33d5e6014ac45f12c256af7589ef569d564/docs/audits/proofs/batch-19-adiabatic.md), #434 | Batch 19 slice proven; unrelated models within that earlier multi-model issue remain outside scope. |
| error-mitigation limits | [Takagi and Quek: spread, purity, Fano, compilation](https://github.com/alinademi/quantum-algos/blob/194a7fe2c3b2536c159f3f96388dc14a22d7eac9/docs/audits/proofs/batch-19-mitigation.md), #509 | Proven precise lower bounds/conditions; Takagi attribution is false as a necessary shot bound, Quek depth convention and fixed-p conditions need clarification in #401. Supplement Eq.79 has sign/constant inconsistency. |
| fault-tolerance threshold | [Gottesman: finite gadgets, decoder sliding, overlapping ExRecs, recursion/overhead](https://github.com/alinademi/quantum-algos/blob/cbecbfbf1916c98dd3319fdf12d11990ae324b30/docs/audits/proofs/batch-19-threshold.md), #509 | Proven positive threshold for local stochastic model; no numerical device guarantee. |

Named foundational mathematical dependencies are explicitly cited where required (Mathieu spectral asymptotics, hypercontractive norm theorem, data processing, efficient Clifford design compilation). Empirical statements are source-verified, not treated as mathematical theorems. Findings #401, #507, #511 remain surgical lesson repairs. The separate observer challenged draft proofs, including uniform relative asymptotic control, decoder sliding and separate resource overhead; revised drafts address all three.

## Reference scope and actual checks

- Exact 10 stops. 30 Learn more rows, 56 MDX links (33 external inline occurrences), 44 deduplicated bases, 46 exact reader destinations including fragments. Scoped unchanged checker routines for local routes/inline arXiv registry linkage returned no issues. Scoped check_links using curl retrieval returned exactly two IBM 403 failures. PDF page/fragment checks passed for the other rows; arXiv abstract URLs have no page fragment, so named section bodies were checked in the per-stop source ledgers and downloaded primary PDFs.
- 49 referenced registry source keys (47 from scoped picks and arXiv/body IDs, plus two non-arXiv direct links Kim and Arute). 42 unique DOI title/year/venue/author comparisons from Crossref, 42 arXiv official abstract title verifications against the registry or noted variant. All match under canonical title normalization; Paladino raw title contains MathML, cleaned to 1/f (not a true title mismatch). Arute transient curl error retried successfully through canonical DOI-query path. DOI publication years distinguished from preprint submission years. Institutional/course records verified from named course bodies; lecture notes/encyclopedia from author/host source. No changes to global duplicate keys.
- 43/46 original exact destination requests returned HTTP 200. Kim PMC returned 203 to curl but opened in logged-out browser at the exact URL; article header, DOI, main text and Figures 1–4 checked. Both IBM courses' exact section headings and text recovered through public web retrieval (see below), but direct body/fragment HTTP access remains 403: browser on first exact anchor also displayed Site Unavailable with 403. Do not claim direct 46/46 reader navigation PASS or infer these are permanently broken links.
- Repository-wide unmodified checker: first run timed out at 180s (124); second unrestricted-time replay of `python3 -u scripts/check-ref.py docs/references.md --links` had not produced a result as of this supplement. Global gates #7 and #9 remain unresolved; this is scoped evidence, not a global PASS.
- Application files unchanged in this follow-up; previous Batch 19 app test/build/browser results preserved in original report. Follow-up checks are source replay, proof derivation and verified documentation diff.

### IBM and PMC recovery evidence

- [IBM Quantum computing context](https://quantum.cloud.ibm.com/learning/en/courses/use-a-qc-today/quantum-computing-context#error-correction-versus-error-mitigation): public indexed article body section Error correction versus error mitigation; explains real-time correction vs repeated-run mitigation/postprocessing. Direct curl and browser access denied 403. Exact DOM fragment navigation not independently confirmed in browser.
- [IBM Error mitigation](https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage/error-mitigation#overview-of-error-mitigation-techniques): public indexed article body section Overview of error mitigation techniques; separates estimators/sampling and state correction and describes TREX, M3, ZNE and PEC. Direct curl 403. Exact DOM fragment navigation not independently confirmed.
- [Kim et al. PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10266970/): direct browser body and primary article DOI 10.1038/s41586-023-06096-3, date 2023-06-14 and 127-qubit results verified. Original 203 was an access artifact.
- Supporting proof-only sources, primary PDFs read: [Kastoryano & Temme 1207.3261v2 Lemma 25](https://arxiv.org/abs/1207.3261), [King 1210.8412v1 Corollary 2](https://arxiv.org/abs/1210.8412), [Cleve et al. 1501.04592v3 §§4–6](https://arxiv.org/abs/1501.04592), [KLM 0006120v1](https://arxiv.org/abs/quant-ph/0006120), and [DLMF 28.8.2](https://dlmf.nist.gov/28.8.E2). These are supplemental proof dependencies, not new lesson reference picks.

### Metadata evidence (actual retrieved fields)

| Registry key | Actual Crossref title / year / venue / first author | Actual arXiv title / preprint year |
|---|---|---|
| aaronson-2018-notes | No DOI | No arXiv ID |
| aharonov-2007-adiabatic | [Adiabatic Quantum Computation is Equivalent to Standard Quantum Computation](https://doi.org/10.1137/S0097539705447323); 2007; SIAM Journal on Computing; Aharonov | [Adiabatic Quantum Computation is Equivalent to Standard Quantum Computation](https://arxiv.org/abs/quant-ph/0405098); 2004 |
| arute-2019-supplementary | No DOI | [Supplementary information for "Quantum supremacy using a programmable superconducting processor"](https://arxiv.org/abs/1910.11333); 2019 |
| arute-2019-sycamore | [Quantum supremacy using a programmable superconducting processor](https://doi.org/10.1038/s41586-019-1666-5); 2019; Nature; Arute | No arXiv ID |
| blais-2021-cqed | [Circuit quantum electrodynamics](https://doi.org/10.1103/RevModPhys.93.025005); 2021; Reviews of Modern Physics; Blais | [Circuit Quantum Electrodynamics](https://arxiv.org/abs/2005.12667); 2020 |
| bluvstein-2022-transport | [A quantum processor based on coherent transport of entangled atom arrays](https://doi.org/10.1038/s41586-022-04592-6); 2022; Nature; Bluvstein | [A quantum processor based on coherent transport of entangled atom arrays](https://arxiv.org/abs/2112.03923); 2021 |
| bluvstein-2023-logical | [Logical quantum processor based on reconfigurable atom arrays](https://doi.org/10.1038/s41586-023-06927-3); 2023; Nature; Bluvstein | [Logical quantum processor based on reconfigurable atom arrays](https://arxiv.org/abs/2312.03982); 2023 |
| brownnutt-2015-heating | [Ion-trap measurements of electric-field noise near surfaces](https://doi.org/10.1103/RevModPhys.87.1419); 2015; Reviews of Modern Physics; Brownnutt | [Ion-trap measurements of electric-field noise near surfaces](https://arxiv.org/abs/1409.6572); 2014 |
| bruzewicz-2019-ions | [Trapped-ion quantum computing: Progress and challenges](https://doi.org/10.1063/1.5088164); 2019; Applied Physics Reviews; Bruzewicz | [Trapped-Ion Quantum Computing: Progress and Challenges](https://arxiv.org/abs/1904.04178); 2019 |
| cai-2023-mitigation | [Quantum error mitigation](https://doi.org/10.1103/RevModPhys.95.045005); 2023; Reviews of Modern Physics; Cai | [Quantum Error Mitigation](https://arxiv.org/abs/2210.00921); 2022 |
| chamberland-2020-heavy | [Topological and Subsystem Codes on Low-Degree Graphs with Flag Qubits](https://doi.org/10.1103/PhysRevX.10.011022); 2020; Physical Review X; Chamberland | [Topological and subsystem codes on low-degree graphs with flag qubits](https://arxiv.org/abs/1907.09528); 2019 |
| clerk-2010-noise | [Introduction to quantum noise, measurement, and amplification](https://doi.org/10.1103/RevModPhys.82.1155); 2010; Reviews of Modern Physics; Clerk | [Introduction to Quantum Noise, Measurement and Amplification](https://arxiv.org/abs/0810.4729); 2008 |
| cywinski-2008-filter | [How to enhance dephasing time in superconducting qubits](https://doi.org/10.1103/PhysRevB.77.174509); 2008; Physical Review B; Cywiński | [How to Enhance Dephasing Time in Superconducting Qubits](https://arxiv.org/abs/0712.2225); 2007 |
| dewolf-notes | No DOI | [Quantum Computing: Lecture Notes](https://arxiv.org/abs/1907.09415); 2019 |
| endo-2018-practical | [Practical Quantum Error Mitigation for Near-Future Applications](https://doi.org/10.1103/PhysRevX.8.031027); 2018; Physical Review X; Endo | [Practical Quantum Error Mitigation for Near-Future Applications](https://arxiv.org/abs/1712.09271); 2017 |
| gambetta-2007-readout | [Protocols for optimal readout of qubits using a continuous quantum nondemolition measurement](https://doi.org/10.1103/PhysRevA.76.012325); 2007; Physical Review A; Gambetta | [Protocols for optimal readout of qubits using a continuous quantum nondemolition measurement](https://arxiv.org/abs/cond-mat/0701078); 2007 |
| google-2024-threshold | [Quantum error correction below the surface code threshold](https://doi.org/10.1038/s41586-024-08449-y); 2024; Nature; Google Quantum AI and Collaborators | [Quantum error correction below the surface code threshold](https://arxiv.org/abs/2408.13687); 2024 |
| gottesman-2009-intro | No DOI | [An Introduction to Quantum Error Correction and Fault-Tolerant Quantum Computation](https://arxiv.org/abs/0904.2557); 2009 |
| hagar-2024-quantcomp | No DOI | No arXiv ID |
| hamming-1950-codes | [Error Detecting and Error Correcting Codes](https://doi.org/10.1002/j.1538-7305.1950.tb00463.x); 1950; Bell System Technical Journal; Hamming | No arXiv ID |
| harty-2014-spam | [High-Fidelity Preparation, Gates, Memory, and Readout of a Trapped-Ion Quantum Bit](https://doi.org/10.1103/PhysRevLett.113.220501); 2014; Physical Review Letters; Harty | [High-fidelity preparation, gates, memory and readout of a trapped-ion quantum bit](https://arxiv.org/abs/1403.1524); 2014 |
| hauke-2020-annealing | [Perspectives of quantum annealing: methods and implementations](https://doi.org/10.1088/1361-6633/ab85b8); 2020; Reports on Progress in Physics; Hauke | [Perspectives of quantum annealing: Methods and implementations](https://arxiv.org/abs/1903.06559); 2019 |
| henriet-2020-neutral | [Quantum computing with neutral atoms](https://doi.org/10.22331/q-2020-09-21-327); 2020; Quantum; Henriet | [Quantum computing with neutral atoms](https://arxiv.org/abs/2006.12326); 2020 |
| ibm-course-toolsadvantage | No DOI | No arXiv ID |
| ibm-course-useqc | No DOI | No arXiv ID |
| kadowaki-1998-annealing | [Quantum annealing in the transverse Ising model](https://doi.org/10.1103/PhysRevE.58.5355); 1998; Physical Review E; Kadowaki | [Quantum Annealing in the Transverse Ising Model](https://arxiv.org/abs/cond-mat/9804280); 1998 |
| kim-2023-utility | [Evidence for the utility of quantum computing before fault tolerance](https://doi.org/10.1038/s41586-023-06096-3); 2023; Nature; Kim | No arXiv ID |
| knill-2001-linear | [A scheme for efficient quantum computation with linear optics](https://doi.org/10.1038/35051009); 2001; Nature; Knill | [Efficient Linear Optics Quantum Computation](https://arxiv.org/abs/quant-ph/0006088); 2000 |
| koch-2007-transmon | [Charge-insensitive qubit design derived from the Cooper pair box](https://doi.org/10.1103/PhysRevA.76.042319); 2007; Physical Review A; Koch | [Charge insensitive qubit design derived from the Cooper pair box](https://arxiv.org/abs/cond-mat/0703002); 2007 |
| krantz-2019-guide | [A quantum engineer's guide to superconducting qubits](https://doi.org/10.1063/1.5089550); 2019; Applied Physics Reviews; Krantz | [A Quantum Engineer's Guide to Superconducting Qubits](https://arxiv.org/abs/1904.06560); 2019 |
| li-2017-zne | [Efficient Variational Quantum Simulator Incorporating Active Error Minimization](https://doi.org/10.1103/PhysRevX.7.021050); 2017; Physical Review X; Li | [Efficient variational quantum simulator incorporating active error minimisation](https://arxiv.org/abs/1611.09301); 2016 |
| linke-2017-architectures | [Experimental comparison of two quantum computing architectures](https://doi.org/10.1073/pnas.1618020114); 2017; Proceedings of the National Academy of Sciences; Linke | [Experimental Comparison of Two Quantum Computing Architectures](https://arxiv.org/abs/1702.01852); 2017 |
| manetsch-2024-tweezer | [A tweezer array with 6,100 highly coherent atomic qubits](https://doi.org/10.1038/s41586-025-09641-4); 2025; Nature; Manetsch | [A tweezer array with 6100 highly coherent atomic qubits](https://arxiv.org/abs/2403.12021); 2024 |
| muller-2019-tls | [Towards understanding two-level-systems in amorphous solids: insights from quantum circuits](https://doi.org/10.1088/1361-6633/ab3a7e); 2019; Reports on Progress in Physics; Müller | [Towards understanding two-level-systems in amorphous solids -- Insights from quantum circuits](https://arxiv.org/abs/1705.01108); 2017 |
| munoz-bauza-2025-annealing | [Scaling Advantage in Approximate Optimization with Quantum Annealing](https://doi.org/10.1103/PhysRevLett.134.160601); 2025; Physical Review Letters; Munoz-Bauza | [Scaling Advantage in Approximate Optimization with Quantum Annealing](https://arxiv.org/abs/2401.07184); 2024 |
| obrien-2007-optical | [Optical Quantum Computing](https://doi.org/10.1126/science.1142892); 2007; Science; O'Brien | [Optical Quantum Computing](https://arxiv.org/abs/0803.1554); 2008 |
| paladino-2014-1f | [1 / f noise: Implications for solid-state quantum information](https://doi.org/10.1103/RevModPhys.86.361); 2014; Reviews of Modern Physics; Paladino | [1/f noise: implications for solid-state quantum information](https://arxiv.org/abs/1304.7925); 2013 |
| preskill-nisq | [Quantum Computing in the NISQ era and beyond](https://doi.org/10.22331/q-2018-08-06-79); 2018; Quantum; Preskill | [Quantum Computing in the NISQ era and beyond](https://arxiv.org/abs/1801.00862); 2018 |
| quek-2024-limits | [Exponentially tighter bounds on limitations of quantum error mitigation](https://doi.org/10.1038/s41567-024-02536-7); 2024; Nature Physics; Quek | [Exponentially tighter bounds on limitations of quantum error mitigation](https://arxiv.org/abs/2210.11505); 2022 |
| saffman-2010-rydberg | [Quantum information with Rydberg atoms](https://doi.org/10.1103/RevModPhys.82.2313); 2010; Reviews of Modern Physics; Saffman | [Quantum information with Rydberg atoms](https://arxiv.org/abs/0909.4777); 2009 |
| sank-2016-mist | [Measurement-Induced State Transitions in a Superconducting Qubit: Beyond the Rotating Wave Approximation](https://doi.org/10.1103/PhysRevLett.117.190503); 2016; Physical Review Letters; Sank | [Measurement-induced state transitions in a superconducting qubit: Beyond the rotating wave approximation](https://arxiv.org/abs/1606.05721); 2016 |
| sarovar-2020-crosstalk | [Detecting crosstalk errors in quantum information processors](https://doi.org/10.22331/q-2020-09-11-321); 2020; Quantum; Sarovar | [Detecting crosstalk errors in quantum information processors](https://arxiv.org/abs/1908.09855); 2019 |
| slussarenko-2019-photonic | [Photonic quantum information processing: A concise review](https://doi.org/10.1063/1.5115814); 2019; Applied Physics Reviews; Slussarenko | [Photonic quantum information processing: a concise review](https://arxiv.org/abs/1907.06331); 2019 |
| takagi-2022-limits | [Fundamental limits of quantum error mitigation](https://doi.org/10.1038/s41534-022-00618-z); 2022; npj Quantum Information; Takagi | [Fundamental limits of quantum error mitigation](https://arxiv.org/abs/2109.04457); 2021 |
| temme-2017-mitigation | [Error Mitigation for Short-Depth Quantum Circuits](https://doi.org/10.1103/PhysRevLett.119.180509); 2017; Physical Review Letters; Temme | [Error mitigation for short-depth quantum circuits](https://arxiv.org/abs/1612.02058); 2016 |
| tindall-2024-kicked | [Efficient Tensor Network Simulation of IBM’s Eagle Kicked Ising Experiment](https://doi.org/10.1103/PRXQuantum.5.010308); 2024; PRX Quantum; Tindall | [Efficient tensor network simulation of IBM's Eagle kicked Ising experiment](https://arxiv.org/abs/2306.14887); 2023 |
| vandenberg-2023-pec | [Probabilistic error cancellation with sparse Pauli–Lindblad models on noisy quantum processors](https://doi.org/10.1038/s41567-023-02042-2); 2023; Nature Physics; van den Berg | [Probabilistic error cancellation with sparse Pauli-Lindblad models on noisy quantum processors](https://arxiv.org/abs/2201.09866); 2022 |
| wallman-2016-twirling | [Noise tailoring for scalable quantum computation via randomized compiling](https://doi.org/10.1103/PhysRevA.94.052325); 2016; Physical Review A; Wallman | [Noise tailoring for scalable quantum computation via randomized compiling](https://arxiv.org/abs/1512.01098); 2015 |
| walter-2017-readout | [Rapid High-Fidelity Single-Shot Dispersive Readout of Superconducting Qubits](https://doi.org/10.1103/PhysRevApplied.7.054020); 2017; Physical Review Applied; Walter | [Realizing Rapid, High-Fidelity, Single-Shot Dispersive Readout of Superconducting Qubits](https://arxiv.org/abs/1701.06933); 2017 |

### Exact 30 reader rows (pinned Part values)
| Stop | Source | Checked part / link |
|---|---|---|
| noise-sources | krantz-2019-guide | [Section III.C, Common examples of noise](https://arxiv.org/abs/1904.06560) |
| noise-sources | bruzewicz-2019-ions | [Section II.C.2, Anomalous motional heating](https://arxiv.org/abs/1904.04178) |
| noise-sources | sarovar-2020-crosstalk | [Full paper: crosstalk errors](https://quantum-journal.org/papers/q-2020-09-11-321/pdf/) |
| qubit-control | krantz-2019-guide | [Section IV.D, Single-qubit gates](https://arxiv.org/abs/1904.06560) |
| qubit-control | bruzewicz-2019-ions | [Section III, Trapped ion qubit control](https://arxiv.org/abs/1904.04178) |
| qubit-control | blais-2021-cqed | [Section VII.A, Single-qubit control](https://arxiv.org/abs/2005.12667) |
| readout | krantz-2019-guide | [Section V, Qubit readout](https://arxiv.org/abs/1904.06560) |
| readout | bruzewicz-2019-ions | [Section III.C, State detection](https://arxiv.org/abs/1904.04178) |
| readout | blais-2021-cqed | [Section V.C, Dispersive qubit readout](https://arxiv.org/abs/2005.12667) |
| connectivity | linke-2017-architectures | [Full paper: ions vs superconducting links](https://arxiv.org/abs/1702.01852) |
| connectivity | bluvstein-2022-transport | [Full paper: moving entangled atoms](https://arxiv.org/abs/2112.03923) |
| connectivity | chamberland-2020-heavy | [Full paper, heavy hexagon lattice](https://arxiv.org/abs/1907.09528) |
| neutral-atoms | henriet-2020-neutral | [Section 2.1, Operating an atomic qubit register](https://quantum-journal.org/papers/q-2020-09-21-327/pdf/#page=4) |
| neutral-atoms | saffman-2010-rydberg | [Section I, Introduction](https://arxiv.org/abs/0909.4777) |
| neutral-atoms | manetsch-2024-tweezer | [Abstract, large-scale array and scope of demonstrated control](https://arxiv.org/abs/2403.12021) |
| photonic | obrien-2007-optical | [Full paper: optical quantum computing](https://arxiv.org/abs/0803.1554) |
| photonic | slussarenko-2019-photonic | [Section I.A, Optical quantum computing](https://arxiv.org/abs/1907.06331) |
| photonic | knill-2001-linear | [Full paper: optical computing with auxiliary photons, measurement and feedback](https://arxiv.org/abs/quant-ph/0006088) |
| annealing | aaronson-2018-notes | [Section 26.2, D-Wave quantum annealing](https://www.scottaaronson.com/qclec.pdf#page=231) |
| annealing | preskill-nisq | [Section 6.3, Quantum annealing](https://quantum-journal.org/papers/q-2018-08-06-79/pdf/#page=8) |
| annealing | hauke-2020-annealing | [Full review: transverse-field annealing and implementations](https://arxiv.org/abs/1903.06559) |
| nisq | preskill-nisq | [Section 4, The NISQ era unfolds](https://quantum-journal.org/papers/q-2018-08-06-79/pdf/#page=4) |
| nisq | hagar-2024-quantcomp | [Section 4, Realisations](https://plato.stanford.edu/entries/qt-quantcomp/#Real) |
| nisq | google-2024-threshold | [Full paper: below-threshold memory, not a universal protected computer](https://arxiv.org/abs/2408.13687) |
| error-mitigation | ibm-course-useqc | [Quantum computing context: Error correction versus error mitigation](https://quantum.cloud.ibm.com/learning/en/courses/use-a-qc-today/quantum-computing-context#error-correction-versus-error-mitigation) |
| error-mitigation | ibm-course-toolsadvantage | [Error mitigation: Overview of error mitigation techniques](https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage/error-mitigation#overview-of-error-mitigation-techniques) |
| error-mitigation | cai-2023-mitigation | [Section II.A, Concepts and terminology](https://arxiv.org/abs/2210.00921) |
| classical-codes | hamming-1950-codes | [Sections 3 and 5, single-error correction and distance](https://zoo.cs.yale.edu/classes/cs323/doc/Hamming.pdf#page=4) |
| classical-codes | dewolf-notes | [Section 21.2, Classical error-correction](https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=195) |
| classical-codes | aaronson-2018-notes | [Section 27.1, Classical error correction](https://www.scottaaronson.com/qclec.pdf#page=235) |

For the complete original per-stop primary paper body and exact proof/experimental claim mapping, follow each ledger from [batch-19.md](batch-19.md).
