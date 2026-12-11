# Full common-parent Werner POVM construction: dated proof supplement, 2026-12-06

Refs #492, #63, batch #413. Earlier [ledger](README.md) and its source verification are preserved. That ledger reported the Renner and Zhang–Chitambar research results under #526. Here we reconstruct the complete Renner common-parent existence and protocol, including its equal-value cube theorem. No application edits or claim of reproducing Zhang–Chitambar's different geometric proof. [New sources](cube-topology-sources.md).

## 1. Equal-value cube lemma (independent proof)

Let h:S²→R be any continuous even function (h(−x)=h(x)). There exists a rotated cube whose eight vertices, interpreted as unit directions, all have the same h-value. We prove the statement needed in Renner 2024 using the mod-two zero-count idea in Hausel–Makai–Szűcs 2000, §2. The proof uses ordinary smooth manifold tools (local trivializations, partitions of unity, implicit function theorem, Sard's theorem); it does not assume a Knaster-type theorem or assume existence from a numerical rotation search.

Take the four unit vectors d_i=(s_x,s_y,s_z)/√3 with s_x s_y s_z=+1. They represent the four antipodal body-diagonal lines of the cube. Let O be the 24 signed permutation matrices of determinant +1 in SO(3), exactly its proper rotational symmetry group: 3! permutations, each with four compatible sign choices. O permutes the four lines. Its right multiplication action on SO(3) is free: Rg=R implies g=I, and finite. Hence the quotient M=SO(3)/O is a compact smooth 3-manifold without boundary (every point has a small neighborhood disjoint from its distinct group translates).

Define W={w∈R⁴:Σ_i w_i=0}, a real 3-space. The group permutes its coordinates. Write π_g for the permutation of lines induced by g, so g d_i=±d_{π_g(i)}. Define a linear action ρ(g) on W by (ρ(g)w)_i=w_{π_g^{-1}(i)}. The continuous map
```
F_h(R)_i = h(R d_i) − (1/4) Σ_j h(R d_j)
```
satisfies F_h(Rg)=ρ(g)^(-1)F_h(R), since h is even. Therefore it defines a section of the rank-three real vector bundle E over M obtained from SO(3)×W by (R,w)~(Rg,ρ(g)^(-1)w). Local triviality follows from local disjoint lifts of the free finite action. A zero of this section is precisely equal values on all four lines, hence all eight vertices.

Consider a particular smooth even function h_A(x)=x^T A x for A=diag(1,2,4). For B=R^T A R,
h_A(R d_i)=Tr B/3+(2/3)(s_xs_y B_xy+s_xs_z B_xz+s_ys_z B_yz).
The four sign-product rows are (+,+,+), (−,−,+), (−,+,−), (+,−,−), up to reordering. Their columns are mutually orthogonal, sum to zero and square norm four. Thus F_{h_A}(R)=0 exactly when all three off-diagonal entries of B vanish. Since A has distinct real eigenvalues, the columns of R must be signed coordinate eigenvectors and R orientation preserving. Precisely the 24 matrices in O satisfy this, all in a single orbit. At any such R, write R(t)=R exp(tK) for skew-symmetric real K. The derivative of B is BK−KB, with off-diagonal entries (B_ii−B_jj)K_ij. All gaps are nonzero, so the three independent rotation parameters map invertibly to the three off-diagonal entries, and then to W by the full-rank sign matrix. The descended section has exactly one zero on M, transverse to the zero section.

We now prove no continuous section of this bundle can be nowhere zero. Suppose there were one. Its fiber norm has a positive minimum by the compactness of M (the permutation transition functions preserve the Euclidean norm). Smoothly approximate it without acquiring zeros: cover M by finitely many local trivializations, locally approximate the continuous component functions by smooth functions within a uniformly small error, and patch with a smooth partition of unity. Call the resulting zero-free smooth section s_1. It is transverse to the zero section vacuously. The above quadratic section s_0 is also transverse. Form the smooth linear homotopy of sections s(x,t)=(1−t)s_0(x)+t s_1(x) of the pulled-back bundle over M×[0,1].

Here is the relative transversality step, with the actual dimension and endpoint conditions. Choose finitely many smooth sections e_j spanning each fiber by multiplying local frame vectors by bump functions on a finite trivializing cover (choose bumps whose positive subdomains cover M). Perturb the homotopy by
s_ε(x,t)=s(x,t)+t(1−t)Σ_j ε_j e_j(x).
At 0<t<1 the derivative in real parameters ε_j spans the fiber, so the full parameter family is transverse to the zero section. At endpoints this follows from the unchanged transverse s_0,s_1 in the base x variables. By the implicit function theorem the full zero set is a smooth manifold with boundary. For a regular value of its projection to parameter space, the fiber is the zero set of a transverse s_ε: this follows by solving the tangent-space equation for the derivative in (x,t). Sard's theorem gives such parameters (indeed almost every small parameter is regular, including for the boundary restriction). With ε fixed, compactness of M×[0,1] makes the zero set a compact 1-manifold, because the base dimension is four and bundle rank three. Its boundary is exactly the union of endpoint zeros. Every compact 1-manifold is a finite disjoint union of circles and intervals, so its number of boundary points is even. Here there is exactly one boundary point (one zero at t=0, none at t=1), a contradiction. This argument needs no orientability, no signed intersection calculation and no special smoothness of the original h. Thus the section F_h has a zero. It proves the even-function cube statement directly, not just for a quadratic h.

## 2. Full common parent for arbitrary finite qubit POVMs (independent proof)

Write each rank-one effect A_i=p_i(I+a_i·σ)/2, |a_i|=1, p_i≥0. Since ΣA_i=I, Σp_i=2 and Σp_i a_i=0. Zero effects can be omitted. Let Θ(x)=max(0,x). Define f(x)=Σ_i p_i Θ(a_i·x), continuous, positively homogeneous and even: f(x)−f(−x)=Σ_i p_i a_i·x=0. Apply §1 to its restriction to the unit sphere. Take the rotated orthonormal frame e_x,e_y,e_z with cube vertices v=±e_x±e_y±e_z, length √3. By homogeneity, f(v)=β for all eight v.

For any unit a the average over these eight vertices of (a·v)^2 is exactly 1, since independent signs have mean zero and Σ_v vv^T=8I_3. Cauchy–Schwarz gives average |a·v|≤1. The positive part is half the absolute value plus half the signed dot product, whose average is zero. Therefore
Σ_v Θ(a·v)≤4.
Moreover, pair v and −v: Θ(a·v)−Θ(−a·v)=a·v, hence
Σ_v Θ(a·v)v = (1/2) Σ_v (a·v)v=4a.
In particular Σ_v f(v)≤4Σ_i p_i=8. Thus β≤1. This proves the exact existence of a frame with simultaneously valid probabilities, including effects with dot products zero.

The one fixed continuous parent on the whole Bloch sphere is G(dλ)=(I+λ·σ)dμ(λ), with dμ the uniform probability measure. It is positive by |λ|=1, and its total integral is I by symmetry. Partition into octants of the chosen frame (boundaries have zero μ). Their coarse-grained effects are
G_v = I/8 + (v·σ)/16.
Indeed octant probability is 1/8, and the integral of a coordinate of λ over its positive hemisphere is 1/4 (the coordinate is uniform on [−1,1]); the four equal octants within that hemisphere each contribute 1/16. Signs follow by reflection. Consequently the vector integrals have all three components ±1/16.

Define nonnegative constants
α_i = p_i/2 − (p_i/8)Σ_v Θ(a_i·v).
The scalar inequality above implies α_i≥0. Summing over i yields Σα_i=1−β. On octant v set the response probabilities
q_i(v) = p_i Θ(a_i·v)+α_i.
They are nonnegative, sum to β+(1−β)=1, hence individually at most 1. This uses the equal-value frame instead of the more general denominator formula of Renner Eq. (9); in particular β=1 causes no 0/0. Integrating gives
Σ_v q_i(v) G_v
= [p_i Σ_v Θ(a_i·v)/8 + α_i] I + [p_i Σ_v Θ(a_i·v)v/16]·σ
= p_i I/2 + p_i (a_i·σ)/4
= E_(1/2)(A_i).
Here E_η(A)=η A+(1−η)Tr(A)I/2 is the noisy effect. This is the complete parent protocol with valid probabilities and exact moment matching. It holds for any finite number of rank-one effects, not just three or four. General finite-outcome positive effects split spectrally into up to two weighted rank-one effects; apply the same construction to the refined POVM and merge the outcome response probabilities. Linearity gives E_1/2 of the original effects. Arbitrary visibility 0≤η≤1/2 follows by mixing q_i with constant response p_i/2 using coefficient 2η (or use each original effect's half trace after merging). A different frame for every requested POVM is allowed because the initial sphere parent itself is fixed. Neither construction nor proof needs efficient finite computation of that frame.

## 3. Exact Werner steering threshold (deduction)

For Werner singlet visibility η, the assemblage of effect A=p(I+a·σ)/2 is p(I−η a·σ)/4 by singlet Pauli expansion, as in prior Q1. In §2 the common parent integrates to E_η(A). Use uniform λ and Bob's hidden normalized state (I−λ·σ)/2, with Alice response q_i(λ) for the requested POVM. Spin-flip reverses its Pauli vector and divides by 2, so the integrated unnormalized conditional state is exactly the Werner assemblage. This proves the all-finite-outcome POVM LHS model for every η≤1/2, with no assumption of a fixed finite list of settings. For η>1/2 the prior Q2 independent uniform-projective steering witness applies: for any Bloch vector r, ∫|m·r|dμ(m)=|r|/2≤1/2, while Werner gives η. Finite weighted quadrature approximates the integral uniformly over |r|≤1, so a finite projective set already violates the bound for every strict η>1/2. Thus the steering threshold is exactly 1/2 (not the Bell-locality threshold). The earlier ledger's strict inclusions and one-way examples then remain independently proved.

## 4. Proof status

- Renner Eq. (7)–(17), exact common parent and joint measurability at 1/2: PROVEN §§1–3, including the topological existence and normalization edge case.
- Hausel–Makai–Szűcs even-function rotation lemma: PROVEN §1 using one transverse zero and a relative parity argument. We do not assert their separate rhombic-dodecahedron covering results.
- Zhang–Chitambar alternative protocol Theorems 1–2 remains SOURCE-VERIFIED as the independent historical research result. The lesson's common mathematical conclusion is independently proved by the construction above.
- Prior ledger on #492 remains part of the dated audit history. No application changes. No claim of a new stronger Werner Bell threshold or infinite-outcome measurable-selection theorem. Formal approval remains blocked by metadata, live link replay and accessibility.

## 5. Dated checks and lesson disposition

Scientific proof follow-up PASS for the all-finite-outcome Werner threshold; formal lesson status FIX/blocked. Exact computations are checks of the algebra, not a substitute for the continuous existence proof.

- `python3 docs/audits/proofs/werner-povm-492/cube-topology-check.py`: exit 0, 24 signed eigenframes, one orbit, all transverse; 24 POVM/frame cases, 416 exact moment coordinates (including β=1). Independent observer read the proof and reran this script: no mathematical defect found.
- `node --experimental-strip-types docs/audits/proofs/werner-povm-492/cube-topology-lab.mjs`: 32 settings, 448 display values, 12 rejected invalid inputs, Guess answer index 2. The numerical CHSH value is correct for spin observables only. P2: `src/lib/sims/steering.ts:111` overclaims the optimum for all binary observables in 24 settings (the unrestricted value is max(2,2√2 p)); earlier issue #489 is locked, so this follow-up does not duplicate that change. The Bell-locality values are the pinned historical ones, not a fresh statement of the best bounds.
- 2026-12-11 update: #489 (closed 2026-12-11, commit 2e278a08) fixed the P2 above: the row at `src/lib/sims/steering.ts:117` is now labelled "CHSH value with the best nontrivial spin axes" and no longer claims an all-binary optimum. #491 later changed the lab's p menu (12 values), Bell cutoffs, status text and precision row. `cube-topology-lab.mjs` now asserts that exact label in every setting, drops the legacy-label counter and checks the current #491 rows. Output of `node docs/audits/proofs/werner-povm-492/cube-topology-lab.mjs` on the merged tree: "48 settings, 672 displayed values checked, 12 invalid inputs rejected, Guess key 2." and "CHSH row label is the spin-axis label in every setting. Bell-cutoff constants checked as displayed, not re-certified here." `python3 docs/audits/proofs/werner-povm-492/check.py`: d = 2 to 8 PASS. `cube-topology-check.py` not rerun (needs SymPy, not installed).
- `npm test`: exit 0, 3,277 passed, 0 failed. `npx astro build`: exit 0, 345 pages.
- Functional preview using existing `browser.mjs` with `--ignore-lock`: 320, 390, 768, 1280 px, all levels, control options, Calculate/Reset, Guess, no console errors or horizontal overflow. Preview stopped.
- Structural reference checks: 914 source rows, 1,693 lesson links, zero structural errors. Individual metadata checks printed MISSING (DNS gaierror); six exact source downloads succeeded. No live link replay or accessibility checks were run.
- Required canonical `python3 scripts/check-ref.py docs/references.md` (no `--links`): 180-second timeout, exit 124, no completed report. Not PASS. Retry when metadata network is available.
