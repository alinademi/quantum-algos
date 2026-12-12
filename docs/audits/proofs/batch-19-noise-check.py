#!/usr/bin/env python3
"""Numerical cross-check of the Batch 19 noise proof (#508). Standard library only.

1. Charge dispersion. Independent construction: the transmon Hamiltonian
   H = 4 E_C (n - n_g)^2 - (E_J/2) sum_n (|n><n+1| + h.c.) in the charge basis
   (E_C = 1), truncated to |n| <= 40, eigenvalues by Sturm-sequence bisection in
   60-digit decimal arithmetic. eps_m = E_m(1/2) - E_m(0) is compared with Koch
   Eq. (2.5) and with the DLMF 28.8.2 relative correction
   1 - (6m^2+14m+7)/(32h), h = sqrt(E_J/(2E_C)).
   Pass rule: sign matches (-1)^m, and the remainder after the DLMF correction,
   times h^2, stays bounded (below 3) and shrinks the relative error, as an
   O(h^-2) remainder must. The truncation and bisection errors are below 1e-40.
2. Thermal-photon dephasing. Independent construction: the truncated
   photon-number coherence equations x_j' = sum_k M_jk x_k (up to 12 photons),
   slowest eigenvalue by complex Newton iteration on det(M - lambda), compared
   with kappa*nbar*4chi^2/(kappa^2+4chi^2). Pass rule: relative difference
   below 3*nbar (first-order formula), at nbar = 1e-3 and 1e-4.
"""
import cmath
import math
from decimal import Decimal, getcontext

getcontext().prec = 60
NMAX = 40


def count_below(x, ej, ng):
    """Number of eigenvalues of the charge-basis transmon matrix below x."""
    cnt = 0
    q = None
    off2 = (Decimal(ej) / 2) ** 2
    for n in range(-NMAX, NMAX + 1):
        d = 4 * (Decimal(n) - ng) ** 2 - x
        q = d if q is None else d - off2 / q
        if q == 0:
            q = Decimal("1e-50")
        if q < 0:
            cnt += 1
    return cnt


def level(m, ej, ng):
    lo, hi = Decimal(-ej) - 10, Decimal(4 * (NMAX + 1) ** 2)
    for _ in range(260):
        mid = (lo + hi) / 2
        if count_below(mid, ej, ng) > m:
            hi = mid
        else:
            lo = mid
    return (lo + hi) / 2


def koch(m, ej):
    q = ej / 2
    return (-1) ** m * 2 ** (4 * m + 5) / math.factorial(m) * math.sqrt(2 / math.pi) * q ** (m / 2 + 0.75) * math.exp(-math.sqrt(8 * ej))


def check_dispersion():
    half = Decimal(1) / 2
    for m in range(3):
        prev = None
        for ej in (50, 100, 200, 400):
            eps = float(level(m, ej, half) - level(m, ej, Decimal(0)))
            lead = koch(m, ej)
            h = math.sqrt(ej / 2)
            corr = 1 - (6 * m * m + 14 * m + 7) / (32 * h)
            assert eps * lead > 0, (m, ej, eps, lead)  # sign (-1)^m
            rem = eps / (lead * corr) - 1
            assert abs(rem) * h * h < 3, (m, ej, rem)
            if prev is not None:
                assert abs(rem) < abs(prev), (m, ej, rem, prev)
            prev = rem
            print(f"m={m} EJ/EC={ej:3d}: eps={eps:+.6e}  ratio to Eq.2.5={eps / lead:.6f}  "
                  f"after DLMF correction={eps / (lead * corr):.6f}  rem*h^2={rem * h * h:+.3f}")


def slow_rate(chi, kappa, nbar, jmax=12):
    def mat(lam):
        m = [[0j] * (jmax + 1) for _ in range(jmax + 1)]
        for j in range(jmax + 1):
            m[j][j] = -2j * chi * j - kappa * (nbar + 1) * j - kappa * nbar * (j + 1) - lam
            if j + 1 <= jmax:
                m[j][j + 1] = kappa * (nbar + 1) * (j + 1)
            if j >= 1:
                m[j][j - 1] = kappa * nbar * j
        return m

    def det(a):
        a = [row[:] for row in a]
        n = len(a)
        dval = 1 + 0j
        for i in range(n):
            p = max(range(i, n), key=lambda r: abs(a[r][i]))
            if abs(a[p][i]) == 0:
                return 0j
            if p != i:
                a[i], a[p] = a[p], a[i]
                dval = -dval
            dval *= a[i][i]
            for r in range(i + 1, n):
                f = a[r][i] / a[i][i]
                for c in range(i, n):
                    a[r][c] -= f * a[i][c]
        return dval

    lam = -kappa * nbar + 0j
    for _ in range(60):
        f0 = det(mat(lam))
        dl = 1e-9 * kappa
        f1 = det(mat(lam + dl))
        step = f0 * dl / (f1 - f0)
        lam -= step
        if abs(step) < 1e-15 * kappa:
            break
    return -lam.real


def check_thermal():
    kappa = 1.0
    for chi in (0.05, 0.5, 2.0):
        for nbar in (1e-3, 1e-4):
            got = slow_rate(chi, kappa, nbar)
            want = kappa * nbar * 4 * chi * chi / (kappa * kappa + 4 * chi * chi)
            rel = abs(got - want) / want
            assert rel < 3 * nbar, (chi, nbar, got, want)
            print(f"chi/kappa={chi:4.2f} nbar={nbar:.0e}: Gamma_phi={got:.6e}, formula={want:.6e}, rel diff={rel:.1e}")


if __name__ == "__main__":
    check_dispersion()
    check_thermal()
    print("all noise checks passed")
