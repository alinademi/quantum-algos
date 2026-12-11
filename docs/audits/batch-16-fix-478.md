# Batch 16 correction #478: RAC resource / probability hypotheses (P2)

Pinned 67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c, December 4, 2026; parent #412.

p=0 random guess requires zero qubits; one-bit entanglement assisted CHSH code achieves cos²(π/8). Exhaustive deterministic benchmark and new semantic test pass.

The audit parent branch contains the independently derived proof and full pinned evidence. This branch is a candidate for independent review, not a self-approved fix.

Exact branch-file checks: full tests, Astro build, typecheck, and 8 browser views (4 widths, light/dark) of changed lesson passed. Automated axe/keyboard checks only; native AT remains #487.

## Resubmission after failed independent review

Synced with main 4369bb66be6bbbf53a842a87a8ad3c801797a5b5. The prior correction remains unchanged. The missing regression constructs the shared Bell state and real projective eigenkets, then sums squared tensor-product overlaps over all four outcome pairs for each of eight input/index settings. Alice measures Z or X according to x=a XOR b; Bob measures (Z+X)/sqrt(2) or (Z-X)/sqrt(2) for index j. Alice transmits a XOR u and Bob returns a XOR u XOR v. Success is equivalent to u XOR v=xj. The test checks normalization in every case and obtains cos²(pi/8), matching the lab's quantum probability and exceeding the independently enumerated unassisted uniform average 3/4. Shared randomness is a convex mixture of deterministic strategies and cannot raise that average. Six focused tests pass. No assisted mode is added to the unassisted lab.

The p>=1/2 restriction is necessary: at p=0 even an empty encoding meets the retrieval guarantee, whereas the unrestricted entropy inequality would demand n qubits. For p>=1/2 the error is at most 1-p<=1/2, so binary entropy monotonicity and the Nayak proof apply. The four-bit impossibility excludes both shared resources; the cited shared-randomness construction is a different model.

Source gate: see batch-16-rac-sources.txt for all 13 existing reader uses and nine verified response hashes, including actual full-text reading locations. de Wolf's CHSH section supplies the additional Bell primitive; the independent protocol reduction above supplies the RAC result. Registry, reference checker and reader URLs unchanged. Reuse #9's full registry replay (913 sources, 1693 links, 5716 problems: 5715 DNS and one unrelated MacKay catalog failure); scoped HTTPS captures passed, not a global #9 pass. Main metadata run 47962997255 had zero structural problems. No new links or registry edits.
