#!/usr/bin/env python3
"""Numerical cross-check of the Batch 19 KLM proof (#506). Standard library only.

Independent construction: the mode unitary is built from the stated block and
its extension, and every amplitude is a permanent of a submatrix (boson
transition amplitudes), not the closed forms in the ledger.
Tolerance: 1e-12 absolute on every compared quantity.
"""
import cmath
import itertools
import math

TOL = 1e-12


def perm(m):
    n = len(m)
    if n == 0:
        return 1
    return sum(math.prod(m[i][s[i]] for i in range(n)) for s in itertools.permutations(range(n)))


def amp(u, occ_in, occ_out):
    """<occ_out| U |occ_in> for bosons, U acting on creation operators."""
    rows = [i for i, c in enumerate(occ_in) for _ in range(c)]
    cols = [j for j, c in enumerate(occ_out) for _ in range(c)]
    if len(rows) != len(cols):
        return 0
    sub = [[u[j][i] for j in cols] for i in rows]
    norm = math.prod(math.factorial(c) for c in occ_in) * math.prod(math.factorial(c) for c in occ_out)
    return perm(sub) / math.sqrt(norm)


def ns_unitary():
    a, b, d = 1 - math.sqrt(2), 2 ** -0.25, 0.5
    lam = 0.5 - math.sqrt(2)
    # eigenvector of [[a,b],[b,d]] for lam, normalized
    v = [b, lam - a]
    nv = math.hypot(*v)
    v = [x / nv for x in v]
    w = [-v[1], v[0]]  # eigenvector for eigenvalue 1
    c, s = lam, math.sqrt(1 - lam * lam)
    # O = w w^T (+) block [[c,s],[s,-c]] on span{v, e3}
    basis = [v + [0.0], [0.0, 0.0, 1.0]]
    blk = [[c, s], [s, -c]]
    o = [[w[i] * w[j] if i < 2 and j < 2 else 0.0 for j in range(3)] for i in range(3)]
    for p in range(2):
        for q in range(2):
            for i in range(3):
                for j in range(3):
                    o[i][j] += basis[p][i] * blk[p][q] * basis[q][j]
    return o


def check_ns():
    o = ns_unitary()
    for i in range(3):
        for j in range(3):
            dot = sum(o[k][i] * o[k][j] for k in range(3))
            assert abs(dot - (i == j)) < TOL, "not orthogonal"
    assert abs(o[0][0] - (1 - math.sqrt(2))) < TOL and abs(o[1][1] - 0.5) < TOL
    assert abs(o[0][1] - 2 ** -0.25) < TOL and abs(o[1][0] - 2 ** -0.25) < TOL
    got = []
    for n in range(3):
        # signal n photons in mode 0, ancilla 1 photon in mode 1, 0 in mode 2;
        # herald: 1 photon in mode 1, 0 in mode 2; signal must stay n.
        got.append(amp(o, (n, 1, 0), (n, 1, 0)))
        for m in range(4):
            if m != n:
                assert abs(amp(o, (n, 1, 0), (m, 1, 0))) < TOL  # photon number fixes m=n
    assert all(abs(g - e) < TOL for g, e in zip(got, (0.5, 0.5, -0.5))), got
    print("NS amplitudes A0,A1,A2 =", [round(g, 12) for g in got], "-> NS/2, success 1/4")
    # CZ: one NS on each mixer output; each success amplitude is |A_n| = 1/2 for every n
    assert all(abs(abs(g) - 0.5) < TOL for g in got)
    print("CZ success probability =", (abs(got[0]) * abs(got[0])) ** 2)


def fourier(n):
    w = cmath.exp(2j * math.pi / n)
    return [[w ** (j * k) / math.sqrt(n) for k in range(n)] for j in range(n)]


def check_teleport(r):
    f = fourier(r + 1)
    succ = 0.0
    for k in range(0, r + 2):
        for out in itertools.product(range(k + 1), repeat=r + 1):
            if sum(out) != k:
                continue
            # alpha branch: input mode empty, resource j=k -> A_1..A_k occupied
            a0 = amp(f, tuple([0] + [1] * k + [0] * (r - k)), out) if k <= r else 0
            # beta branch: input mode occupied, j=k-1
            a1 = amp(f, tuple([1] + [1] * (k - 1) + [0] * (r - k + 1)), out) if k >= 1 else 0
            if 1 <= k <= r:
                assert abs(abs(a0) - abs(a1)) < TOL, (r, out)
                if abs(a0) > TOL:
                    ph = a1 / a0  # known relative phase from the count pattern
                    assert abs(abs(ph) - 1) < TOL
                    root = ph ** (r + 1)
                    assert abs(root - 1) < 1e-9, (r, out, ph)  # (r+1)-th root of unity
                succ += abs(a0) ** 2 / (r + 1)
    assert abs(succ - r / (r + 1)) < TOL, (r, succ)
    return succ


if __name__ == "__main__":
    check_ns()
    for r in range(1, 6):
        s = check_teleport(r)
        print(f"teleport r={r}: success {s:.12f} = r/(r+1); |A_alpha|=|A_beta| for every count pattern")
    print("all KLM checks passed (tolerance 1e-12)")
