# #515 dated scope repair (2026-12-06 UTC)

Original main fc4ef7e2987f2c49c44f43202b7465c601b72e53. Original ledger #95 preserved. P2 FIX docs/curriculum.md:489; lesson unchanged.

Let |+_L>=(|000>+|111>)/sqrt(2), and perform U=exp[-i(pi/4)(X+Z)/sqrt(2)] on the middle qubit. Since (X+Z)^2=2I, U=I/sqrt(2)-i(X+Z)/2. The checks Z0Z1 and Z1Z2 both commute with Z1, both anticommute with X1. Thus the unnormalized 00 branch is |+_L>/sqrt(2)-i Z1|+_L>/2. The two terms are orthogonal, so norm squared 3/4; squared fidelity after the no-error repair is (1/2)/(3/4)=2/3. The 11 branch is -i X1|+_L>/2, probability 1/4, restored by X1. The 00 branch is not proportional to an individual Pauli image: the ratio of amplitudes on |000> and |111> is (1/sqrt(2)-i/2)/(1/sqrt(2)+i/2), not +1 or -1. Hence measurement resolves syndrome classes, not necessarily a single Pauli.

If one recovery corrects a set of errors satisfying P E_a^dagger E_b P=c_ab P, linear combinations satisfy the same scalar condition by bilinearity: P F_i^dagger F_j P=sum conjugate(x_ia) x_jb c_ab P. This is the correctable span; the full Knill-Laflamme necessity/sufficiency proof remains in #95. Lesson :26-32 and :38-60 already matches. No change to Needs or Level.
