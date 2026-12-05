"""Exact checks for the k=5 path model (AJL quant-ph/0511096 §3, Aharonov-Arad quant-ph/0605181 §§3-4).
Arithmetic is exact in Q(zeta5); elements are 4-tuples of Fractions in the basis 1, z, z^2, z^3, z^4 = -1-z-z^2-z^3.
A = zeta5 = i e^{-i pi/10} (AJL A at k=5), d = -A^2 - A^-2 = 2 cos(pi/5).
Paths use a positive diagonal similarity D_p = prod_j sqrt(lambda_{z_j}), which keeps every entry in Q(sqrt5)
and leaves relations, spectra, traces, zero patterns and <alpha|.|alpha> unchanged. Unitarity is checked
separately in floating point in the unitary basis."""
from fractions import Fraction as F
from itertools import product
import cmath, math, sys

def red(c):  # reduce a list of 5 coefficients (degree <= 4) using z^4 = -1-z-z^2-z^3
    c = list(c) + [F(0)] * (8 - len(c))
    for k in range(7, 3, -1):
        t = c[k]
        if t:
            c[k] = F(0)
            for j in range(1, 5):
                c[k - j] -= t
    return tuple(c[:4])
Z0 = (F(0),) * 4
ONE = (F(1), F(0), F(0), F(0))
def add(a, b): return tuple(x + y for x, y in zip(a, b))
def neg(a): return tuple(-x for x in a)
def sub(a, b): return add(a, neg(b))
def mul(a, b):
    c = [F(0)] * 7
    for i, x in enumerate(a):
        if x:
            for j, y in enumerate(b):
                if y: c[i + j] += x * y
    return red(c)
def zp(k):  # zeta^k
    c = [F(0)] * 8; c[k % 5] = F(1); return red(c)
def galois(a, s):  # zeta -> zeta^s
    out = Z0
    for j, x in enumerate(a):
        if x: out = add(out, mul((x, F(0), F(0), F(0)), zp(s * j)))
    return out
def conj(a): return galois(a, 4)
def to_c(a):
    z = cmath.exp(2j * math.pi / 5); return sum(complex(x) * z ** j for j, x in enumerate(a))

A, Ainv = zp(1), zp(4)
d = neg(add(zp(2), zp(3)))         # -A^2 - A^-2
PHI = d                             # golden ratio = lambda2/lambda1
PHIINV = sub(d, ONE)
assert mul(PHI, PHIINV) == ONE and abs(to_c(d) - 2 * math.cos(math.pi / 5)) < 1e-12
def ratio(a, b):  # lambda_a / lambda_b for k=5 (lambda_l = sin(pi l/5)), lambda_0 = lambda_5 = 0
    if a in (0, 5): return Z0
    sa, sb = (1 if a in (1, 4) else 2), (1 if b in (1, 4) else 2)
    return ONE if sa == sb else (PHI if sa == 2 else PHIINV)
lam = [0.0] + [math.sin(math.pi * l / 5) for l in range(1, 5)] + [0.0]

def paths(n, end=None):
    ps = [(1,)]
    for _ in range(n):
        ps = [p + (p[-1] + s,) for p in ps for s in (-1, 1) if 1 <= p[-1] + s <= 4]
    return [p for p in ps if end is None or p[-1] == end]

def Phi(ps, i, exact=True):  # E_i acts on z_i given z_{i-1} = z_{i+1}
    idx = {p: k for k, p in enumerate(ps)}; m = len(ps)
    M = [[Z0 if exact else 0.0] * m for _ in range(m)]
    for p in ps:
        z = p[i - 1]
        if p[i + 1] != z: continue
        for q_site in (z - 1, z + 1):
            q = p[:i] + (q_site,) + p[i + 1:]
            if q not in idx: continue
            r, c = idx[p], idx[q]
            if exact:  # D-similar entries: row site p[i], column site q_site
                M[r][c] = ratio(p[i], z)
            else:
                M[r][c] = math.sqrt(lam[p[i]] * lam[q_site]) / lam[z]
    return M

def mm(X, Y):
    m = len(X); return [[_dot(X[r], [Y[k][c] for k in range(m)]) for c in range(m)] for r in range(m)]
def _dot(u, v):
    s = Z0
    for a, b in zip(u, v):
        if a != Z0 and b != Z0: s = add(s, mul(a, b))
    return s
def scal(s, X): return [[mul(s, x) for x in row] for row in X]
def madd(X, Y): return [[add(x, y) for x, y in zip(a, b)] for a, b in zip(X, Y)]
def eye(m): return [[ONE if r == c else Z0 for c in range(m)] for r in range(m)]
def braid(E): return madd(scal(A, E), scal(Ainv, eye(len(E))))      # rho_A(sigma) = A E + A^-1
def braid_inv(E): return madd(scal(Ainv, E), scal(A, eye(len(E))))  # rho_A(sigma^-1)
def tr(X): return _foldadd(X[r][r] for r in range(len(X)))
def _foldadd(it):
    s = Z0
    for x in it: s = add(s, x)
    return s

ok = True
def check(name, cond):
    global ok
    print(('PASS ' if cond else 'FAIL ') + name); ok = ok and cond

# 1. Temperley-Lieb and braid relations, spectra, unitarity, on all 8-step paths.
ps8 = paths(8); m8 = len(ps8)
E = {i: Phi(ps8, i) for i in range(1, 8)}
check('TL: E_i^2 = d E_i (8 steps, all ends)', all(mm(E[i], E[i]) == scal(d, E[i]) for i in E))
check('TL: E_i E_(i+-1) E_i = E_i', all(mm(mm(E[i], E[j]), E[i]) == E[i] for i in E for j in E if abs(i - j) == 1))
check('TL: far E_i commute', all(mm(E[i], E[j]) == mm(E[j], E[i]) for i in E for j in E if abs(i - j) >= 2))
S = {i: braid(E[i]) for i in E}
check('braid: s_i s_(i+1) s_i = s_(i+1) s_i s_(i+1)', all(mm(mm(S[i], S[i + 1]), S[i]) == mm(mm(S[i + 1], S[i]), S[i + 1]) for i in range(1, 7)))
check('inverse: rho(sigma) rho(sigma^-1) = I', all(mm(S[i], braid_inv(E[i])) == eye(m8) for i in E))
# eigenvalues A^-1 on ker E and -A^3 on image: (s - A^-1)(s + A^3) = 0
check('spectrum: (s_i - A^-1)(s_i + A^3) = 0', all(mm(madd(S[i], scal(neg(Ainv), eye(m8))), madd(S[i], scal(zp(3), eye(m8)))) == [[Z0] * m8 for _ in range(m8)] for i in E))
check('ratio -A^4 is not +-1', mul(neg(A), zp(3)) not in (ONE, neg(ONE)) )
def fmm(X, Y): return [[sum(X[r][k] * Y[k][c] for k in range(len(Y))) for c in range(len(Y[0]))] for r in range(len(X))]
a = cmath.exp(2j * math.pi / 5)
uerr = herr = 0.0
for i in range(1, 8):
    Ef = Phi(ps8, i, exact=False)
    U = [[a * Ef[r][c] + (1 / a if r == c else 0) for c in range(m8)] for r in range(m8)]
    UU = fmm(U, [[U[c][r].conjugate() for c in range(m8)] for r in range(m8)])
    uerr = max(uerr, max(abs(UU[r][c] - (1 if r == c else 0)) for r in range(m8) for c in range(m8)))
    herr = max(herr, max(abs(Ef[r][c] - Ef[c][r]) for r in range(m8) for c in range(m8)))
check(f'unitary basis: E_i real symmetric, rho(sigma_i) unitary (max err {uerr:.1e})', uerr < 1e-12 and herr == 0)

# 2. Normalization N = lambda_1 d^n, exactly, for n = 2..12.
for n in range(2, 13, 2):
    cnt = {l: len(paths(n, l)) for l in range(1, 5)}
    N_over_l1 = _foldadd(mul(ratio(l, 1), (F(c), F(0), F(0), F(0))) for l, c in cnt.items())
    dn = ONE
    for _ in range(n): dn = mul(dn, d)
    check(f'N = sin(pi/5) d^n for n={n} (N/lambda1 = sum_l (lambda_l/lambda1) #paths)', N_over_l1 == dn)

# 3. Plat closure: <alpha|Phi(w)|alpha> d^(n/2-1) = d^(loops-1) for every Temperley-Lieb diagram, n = 2..8.
def loops(n, word):
    # union-find on points (level t, position j); level 0 top caps, level len(word) bottom cups
    parent = {}
    def f(x):
        while parent.setdefault(x, x) != x: x = parent[x]
        return x
    def u(x, y): parent[f(x)] = f(y)
    L = len(word)
    for j in range(0, n, 2): u((0, j), (0, j + 1)); u((L, j), (L, j + 1))
    for t, i in enumerate(word):
        for j in range(n):
            if j in (i - 1, i): continue
            u((t, j), (t + 1, j))
        u((t, i - 1), (t, i)); u((t + 1, i - 1), (t + 1, i))
    for t in range(L + 1):
        for j in range(n): f((t, j))
    return len({f(x) for x in parent})
def diagram(n, word):  # canonical TL diagram: matching of top/bottom boundary points
    parent = {}
    def f(x):
        while parent.setdefault(x, x) != x: x = parent[x]
        return x
    def u(x, y): parent[f(x)] = f(y)
    L = len(word)
    for t, i in enumerate(word):
        for j in range(n):
            if j in (i - 1, i): continue
            u((t, j), (t + 1, j))
        u((t, i - 1), (t, i)); u((t + 1, i - 1), (t + 1, i))
    pts = [(0, j) for j in range(n)] + [(L, j) for j in range(n)]
    for p in pts: f(p)
    groups = {}
    for k, p in enumerate(pts): groups.setdefault(f(p), []).append(k)
    return tuple(sorted(tuple(g) for g in groups.values()))
catalan = {2: 2, 4: 14, 6: 132, 8: 1430}
for n in (2, 4, 6, 8):
    ps = paths(n, 1); ia = ps.index(tuple([1, 2] * (n // 2) + [1]))
    En = {i: Phi(ps, i) for i in range(1, n)}
    seen = {diagram(n, ()): ()}; frontier = [()]
    while frontier:
        nxt = []
        for w in frontier:
            for i in range(1, n):
                w2 = w + (i,); D = diagram(n, w2)
                if D not in seen: seen[D] = w2; nxt.append(w2)
        frontier = nxt
    good = 0
    dh = ONE
    for _ in range(n // 2 - 1): dh = mul(dh, d)
    for D, w in seen.items():
        v = [Z0] * len(ps); v[ia] = ONE
        for i in reversed(w):  # apply Phi(w) = Phi_{w1}...Phi_{wr} to |alpha>
            M = En[i]; v = [_dot(M[r], v) for r in range(len(ps))]
        lhs = mul(v[ia], dh)
        rhs = ONE
        for _ in range(loops(n, w) - 1): rhs = mul(rhs, d)
        good += lhs == rhs
    check(f'plat normalization on all {len(seen)} TL diagrams (Catalan {catalan[n]}), n={n}: {good} agree', good == len(seen) == catalan[n])

# 4. B8 on H_{8,5,1}: dimension, block growth, bridges.
ps = paths(8, 1); m = len(ps)
check(f'dim H_(8,5,1) = 13 (got {m}); encoded 2-qubit paths (site 1 at step 4) = 4', m == 13 and sum(p[4] == 1 for p in ps) == 4)
E8 = {i: Phi(ps, i) for i in range(1, 8)}
comp = list(range(m))
def comps(): 
    g = {}
    for k in range(m): g.setdefault(comp[k], []).append(k)
    return sorted(g.values(), key=lambda c: (len(c), c))
history = []
for j in range(1, 8):
    old = comps()
    oldof = {k: tuple(c) for c in old for k in c}
    for r in range(m):
        for c in range(m):
            if r != c and E8[j][r][c] != Z0:
                a_, b_ = comp[r], comp[c]
                if a_ != b_: comp[:] = [a_ if x == b_ else x for x in comp]
    new = comps()
    merges = []
    for cn in new:
        parts = sorted({oldof[k] for k in cn}, key=len)
        if len(parts) > 1: merges.append([len(p) for p in parts])
    history.append((j, [len(c) for c in new], merges))
    print(f'  after rho_1..rho_{j}: block sizes {[len(c) for c in new]}, merges {merges}')
check('blocks grow 2x2 -> 3 -> 5 -> 8 -> 13 with every merge joining two blocks of different sizes (or two 1-dim blocks at step 2)',
      history[-1][1] == [13] and all(len(mg) == 2 and (mg[0] != mg[1] or (j == 2 and mg == [1, 1])) for j, _, ms in history for mg in ms))

# 5. Each 2-dim block made by rho_1, rho_2 has infinite projective image and non-commuting generators.
S8 = {i: braid(E8[i]) for i in (1, 2)}
S8i = {i: braid_inv(E8[i]) for i in (1, 2)}
comp2 = list(range(m))
for i in (1, 2):
    for r in range(m):
        for c in range(m):
            if r != c and E8[i][r][c] != Z0:
                a_, b_ = comp2[r], comp2[c]
                if a_ != b_: comp2[:] = [a_ if x == b_ else x for x in comp2]
groups = {}
for k in range(m): groups.setdefault(comp2[k], []).append(k)
two = [g for g in groups.values() if len(g) == 2]
def sub_m(X, idx): return [[X[r][c] for c in idx] for r in idx]
def real_gt(y, t):  # y real element of Q(zeta5), decide y > t exactly. y = a + b(z+z^4), z+z^4=(sqrt5-1)/2
    assert y[1] == 0 and y[2] == y[3]
    b = -y[2]; a = y[0] + b
    p, q = a - b / 2 - t, b / 2   # y - t = p + q sqrt5
    if q == 0: return p > 0
    if p >= 0 and q >= 0: return True
    if p <= 0 and q <= 0: return False
    return (p * p > 5 * q * q) if p > 0 else (5 * q * q > p * p)
for g in two:
    g1, g2 = sub_m(S8[1], g), sub_m(S8[2], g)
    g2i = sub_m(S8i[2], g)
    comm = mm(mm(g1, g2), mm(sub_m(S8i[1], g), g2i))
    noncomm = comm != eye(2)
    w = mm(g1, g2i)                      # g = rho(sigma1 sigma2^-1)
    wt = [[galois(x, 2) for x in row] for row in w]   # Galois conjugate zeta -> zeta^2
    P = eye(2); found = None
    for n in range(1, 41):
        P = mm(P, wt); t = tr(P)
        if real_gt(mul(t, conj(t)), 4): found = n; break
    check(f'2-dim block {g}: rho1 rho2 rho1^-1 rho2^-1 != I, and |tr tau(g^{found})|^2 > 4 so g has infinite order mod scalars', noncomm and found is not None)
# also: SU(2)-normalized generator has nonzero trace (eigenvalues A^-1, -A^3 with A^4 != 1)
check('normalized generator trace nonzero: A^-1 - A^3 != 0', sub(Ainv, zp(3)) != Z0)

# 6. FLW B6 inputs: dims 5 and 8, multiplicities, irreducibility (commutant dim 1), infinite image.
def commutant_dim(Ms):
    mm_ = len(Ms[0]); nv = 4 * mm_ * mm_
    rows = []
    for M in Ms:
        for r in range(mm_):
            for c in range(mm_):
                # (XM - MX)[r][c] = sum_k X[r][k] M[k][c] - M[r][k] X[k][c]; X entries are 4 rational unknowns each
                coeff = {}
                for k in range(mm_):
                    for (xr, xc, s, mval) in ((r, k, 1, M[k][c]), (k, c, -1, M[r][k])):
                        if mval == Z0: continue
                        for e in range(4):   # X entry basis zeta^e times mval
                            prod_ = mul(zp(e), mval)
                            for comp_i in range(4):
                                if prod_[comp_i]:
                                    key = (comp_i, (xr * mm_ + xc) * 4 + e)
                                    coeff[key] = coeff.get(key, F(0)) + s * prod_[comp_i]
                for comp_i in range(4):
                    row = {v: x for (ci, v), x in coeff.items() if ci == comp_i and x}
                    if row: rows.append(row)
    # sparse Gaussian elimination over Q
    pivots = {}
    for row in rows:
        row = dict(row)
        while row:
            v = min(row)
            if v in pivots:
                prow = pivots[v]; f_ = row[v]
                for kk, x in prow.items():
                    row[kk] = row.get(kk, F(0)) - f_ * x
                    if row[kk] == 0: del row[kk]
            else:
                f_ = row[v]; pivots[v] = {kk: x / f_ for kk, x in row.items()}; break
    return (nv - len(pivots)) // 4
for end, dim_, mult in ((1, 5, (3, 2)), (3, 8, (5, 3))):
    ps6 = paths(6, end); E6 = [Phi(ps6, i) for i in range(1, 6)]
    ranks = set()
    for M in E6:   # E_i = d * projector, so tr(E_i) = d * rank = multiplicity of eigenvalue -A^3
        t = tr(M); k_ = next(k for k in range(len(M) + 1) if mul((F(k), F(0), F(0), F(0)), d) == t)
        ranks.add(k_)
    cd = commutant_dim(E6)
    check(f'B6 sector ending at site {end}: dim {len(ps6)} (FLW {dim_}); eigenvalue multiplicities (-A^3: {sorted(ranks)}, A^-1: {[len(ps6) - r for r in ranks]}); commutant dim {cd}',
          len(ps6) == dim_ and ranks == {mult[1]} and cd == 1)
print('ALL PASS' if ok else 'SOME FAILED'); sys.exit(0 if ok else 1)
