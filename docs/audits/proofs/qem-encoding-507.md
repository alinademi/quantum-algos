# #507 dated scope repair (2026-12-06 UTC)

Base is the existing unmerged #401 repair, 5a0f3b6551953d93d5b4fe8f1f2535bc8bdf56ce, to preserve its changes to the same paragraphs. Only this scope repair and its evidence belong to #507. Prior #88 ledger and #401 evidence remain intact.

| Candidate location | Claim and evidence |
|---|---|
| src/content/stops/error-mitigation.mdx:3,6,26,40 | FIX P2. General QEM need not be full fault-tolerant correction and can involve encoding and detection. SOURCE-VERIFIED Cai et al. Sec. III.D p.13: artificial symmetries from encoding in a QEC code, direct verification as error detection, postprocessing when stabilizers cannot be directly measured. Sec. IV.D pp.25-26 (with Table I) explicitly overlaps QEM and QEC. No claim all QEM repairs individual runs. |
| :16,18 | FIX P2. Extrapolation can improve or worsen an estimate, not guaranteed. PROVEN counterexample: take initial |+>, ideal Z mean 0 and a coherent Y rotation of angle -c*pi/3 at noise scale c. Then E(c)=sin(c*pi/3); E(1)=sqrt(3)/2, E(3)=0, E(5)=-sqrt(3)/2. Quadratic Richardson gives 3*sqrt(3)/4, farther from 0 than the unmitigated sqrt(3)/2. These are physical unitary-noise expectations, and the extrapolated estimator need not lie in [-1,1]. No extrapolation theorem makes this arbitrary model exact. The unchanged toy depolarizing example is separately derived in original stop ledger. |
| :26,40 | PROVEN illustration of encoded detection. Let logical code be span{|00>,|11>}, parity check Z tensor Z with +1 projector P=(I+ZZ)/2. After a single X on either qubit, the state lies in the -1 eigenspace; P kills those branches. If a mixture of no error and one-X errors has nonzero no-error weight, conditioning on +1 returns the original logical state's statistics; alternatively estimate Tr(P O P rho)/Tr(P rho), when denominator positive. This is encoded error detection plus a postprocessed observable estimate, not deterministic error correction. Other errors that preserve parity (e.g. Z) are not detectable by this check. |
| :28-60, Lab and Guess | Existing #401 worst-case sufficient shot budget, not necessary count; no numerical changes. |

Source manifest: Cai et al., Quantum Error Mitigation, Rev Mod Phys 95 045005 (2023), https://arxiv.org/pdf/2210.00921v3#page=13, v3 HTTP200 SHA256 0e503485ad9d16c55e2880c0672315bf325711e0c7de9cbad7e62a7bf92957fe, arXiv nonexclusive distribution license 1.0. Checked PDF pp.13,25-26, sections III.D and IV.D, Table I context. No source redistribution. All prior proof/source records remain.

No simulator change in #507. Combined current-main candidate with #401/#511 and this patch tested by batch #415; exact results on handoff. Independent observer and release gates remain.
