# #501 dated correction (2026-12-06 UTC)

Pinned main fc4ef7e2987f2c49c44f43202b7465c601b72e53. Original ledger #73 preserved. P3 correction at src/content/stops/superdense.mdx:6,22. Scoped FIX (not release PASS).

The old claim that one final Bell-pair member must have travelled earlier is false. Entanglement swapping supplies a counterexample. With stationary memories A,B and flying partners a,b, take |Phi+>_Aa |Phi+>_bB = (1/2) sum_(i,j=0,1) |ij>_AB |ij>_ab. Expanding ab in the real orthonormal Bell basis instead gives (1/2) sum_(k=0..3) |Bell_k>_AB |Bell_k>_ab. Each Bell result occurs with probability 1/4. Conditioned on the result, AB is the corresponding pure Bell state, and a known local Pauli converts it to Phi+. A and B do not travel. The source of the pair and classical herald are extra establishment resources, not part of the already-shared-ebit communication step.

After sharing, Alice applies one of I,X,Z,ZX; maximally entangled states give inner product Tr(U^dagger V)/2, hence four distinct orthogonal states. Trace over B gives I/2 for all four; trace over A also I/2. Bell readout of AB resolves all messages. For the equally likely ensemble the mean is I/4 and each entropy zero, so Holevo = 2 bits. The transmitted qubit alone has Holevo zero; no contradiction with one-ebit plus one-qubit accounting. These claims do not require a particular physical distribution method.

Published original Bennett/Wiesner PRL 69, 2881 (1992) source body/access follow-up on #504; existing source proof ledger on #73. No new physical performance claim. Source proof for the counterexample is the explicit identity above, not an experimental claim.

Candidate batch oracle: 24 settings, all 14 rows and Guess '2 bits', invalid/missing/extra checks. Combined candidate 3277 tests and build 345 pages. Browser and reference checker results are recorded in the batch handoff. No live link replay or accessibility run.
