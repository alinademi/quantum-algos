# Batch 16 correction #482: Recurrence hypotheses (P10)

Pinned 67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c, December 4, 2026; parent #412.

Correlated identical Bell errors pass with probability 1 rather than 13/18, and F=1 fixed. Exact factor of recurrence improvement and all independent error rows in parent P10.

The audit parent branch contains the independently derived proof and full pinned evidence. This branch is a candidate for independent review, not a self-approved fix.

Resubmission synced with #484 closing main 1279b127e17114977835f9b65ac1a63360e8b661. Preserve independently verified P10 mathematics and the #484 rate prose. Specify two independently prepared pairs with identical weights; identify the retained source's fidelity rather than the discarded target. F=1 already perfect, and zero limiting recurrence-only yield is stated only for fixed imperfect starting F in (1/2,1). No simulation changes.

Proof: bilateral CNOT maps source error (a1 XOR a2,b1), target (a2,b1 XOR b2). Equal target measurement iff b1=b2. Independent weights F,q,q,q give P=(F+q)^2+4q^2 and good weight F^2+q^2. At F=3/4, integer counts from 12 equiprobable labels (9,1,1,1), all 144 draws: pass=104, good=82, hence P=13/18, F'=41/52. A perfectly correlated draw yields pass=12 of 12, good=10, P=1 and F'=5/6 with identical marginals. New focused regression checks these exact counts and compares independent lab values; F=1 remains 1, despite a needless round costing half. Existing regression enumerates all six menu settings. The old wording permits correlated input and asserts zero limiting yield without excluding perfect input; these counterexamples reproduce the scientific defect, not a simulator error.

Algebra gives F'-F=8(1-F)(F-1/2)(F-1/4)/(8F^2-4F+5). Denominator positive; for 1/2<F<1 the iterates strictly increase and stay below 1 since P-(F^2+q^2)=2Fq+4q^2>0. The only fixed point above the initial F is 1, so convergence requires arbitrarily many rounds. Each round retains at most 1/2 per input pair, hence yield at most 2^(-rounds), tending to zero. At F=1 use zero rounds. Full parent P10 proof: issue-412-batch-16-audit, pinned 30bdd111d2169332284bdb1b8ccf256774e132a0, docs/audits/batch-16-proofs.md.

Source gate reused from merged #484, batch-16-distillation-sources.txt: 12 reader uses, 11 verified response hashes and six full bodies; identical source URLs, registry, checker. Bennett BBPSSW p3 Eq7 and Bennett mixed pp28–29 verify recurrence; p34 hashing. Watrous p353 rate; Horodecki 1997 pp1–3 two-qubit filtering. #9 replay and #7 baseline unchanged as documented in #484, not global #9 completion. PRODUCT unchanged under AGENTS. Final exact CI, scoped browser/native and independent review recorded in #482.
