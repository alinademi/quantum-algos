"""Exact arithmetic checks; provide the two pinned source files and IBB run logs."""
from fractions import Fraction as F
from pathlib import Path
import hashlib
from math import gcd
import re
import sys

if hasattr(sys, "set_int_max_str_digits"):  # Python 3.11+ limits int to str conversion; 3.9 and 3.10 do not
    sys.set_int_max_str_digits(100000)
HERE = Path(__file__).parent
D = 10**8

def pinned(path, expected):
    data = Path(path).read_bytes()
    assert hashlib.sha256(data).hexdigest() == expected, path
    return data.decode()

def parse_matrix(s):
    return [[int(x) for x in line.split()] for line in s.splitlines() if line.strip()]

def main(julia_path, matrix_path, classical_strategy_path, ibb_log=None, rerun_strategy_path=None):
    s = pinned(julia_path, "c068bb4c6d004f587a2b8252f734d4504cb2cc813e2a68b9594df039235a0cc0")
    f = {k: F(int(a), int(b)) for k, a, b in re.findall(r"^(η²|υ|v₀) = (\d+)//(\d+)$", s, re.M)}
    c, u = f["η²"] * f["v₀"], f["υ"]
    lower, rounded_up = F(6874, 10000), F(6875, 10000)
    assert c / lower - 1 > 0 and (c / lower - 1)**2 > u
    assert c / rounded_up - 1 > 0 and (c / rounded_up - 1)**2 < u

    def arr(name, prefix=""):
        return [line.split() for line in re.search(r"^" + name + " = " + prefix + r"\[([^\]]+)\]", s, re.M).group(1).split(";")]
    m = [[int(x) for x in row] for row in arr("M", "BigInt")]
    v = [[F(x.replace("//", "/")) for x in row] for row in arr("vertices")]
    a = [int(x) for x in re.search(r"^ax = \[([^\]]+)\]", s, re.M).group(1).split(",")]
    b = [int(x) for x in re.search(r"^by = \[([^\]]+)\]", s, re.M).group(1).split(",")]
    assert len(m) == len(v) == len(a) == len(b) == 97
    assert all(len(row) == 97 for row in m)
    assert all(len(row) == 3 and sum(x*x for x in row) == 1 for row in v)
    assert all(x in (-1, 1) for x in a+b)
    old_L = sum(a[i]*m[i][j]*b[j] for i in range(97) for j in range(97))
    assert old_L == 13921227005628453160441
    old_Q = -sum(m[i][j]*sum(x*y for x,y in zip(v[i],v[j])) for i in range(97) for j in range(97))
    assert old_Q == F(re.search(r"^println\(Q\) # (\d+//\d+)", s, re.M).group(1).replace("//", "/"))
    assert old_L / old_Q < F(6961,10000)
    print("2023 exact endpoint arithmetic PASS (classical maximum reported by paper, not re-enumerated)")

    m = parse_matrix(pinned(matrix_path, "f1dac97e326ce71020389cf197715fae1ed62a6e2cc16b64ee6268383b0c1303"))
    assert len(m) == 81 and all(len(row) == 321 for row in m)
    abs_sum = sum(abs(x) for row in m for x in row)
    assert abs_sum == 1141235393
    assert abs_sum < 2**31 and 2*abs_sum < 2**32 and 2*abs_sum < 2**53
    # Ensure the exact search does not reduce proportional rows or columns.
    def primitive(row):
        g = gcd(*row)
        assert g > 0
        if next(x for x in row if x) < 0:
            g = -g
        return tuple(x//g for x in row)
    assert len({primitive(r) for r in m}) == 81
    assert len({primitive(r) for r in zip(*m)}) == 321
    eps = [int(x) for x in pinned(classical_strategy_path, "f66f4f729d6db73f265e518f9d056d6bd081bb6d854a35a11c6fe3afd389cc20").split()]
    assert len(eps) == 81 and all(x in (-1,1) for x in eps)
    def objective(e):
        return sum(abs(sum(e[i]*m[i][j] for i in range(81))) for j in range(321))
    L = objective(eps)
    assert L == 320975385
    a, b = parse_matrix((HERE/"a.txt").read_text()), parse_matrix((HERE/"b.txt").read_text())
    assert len(a) == 81 and len(b) == 321
    assert all(len(row)==3 and sum(t*t for t in row)<=D*D for row in a+b)
    Qn = sum(m[i][j]*sum(x*y for x,y in zip(a[i],b[j])) for i in range(81) for j in range(321))
    assert Qn == 4618022201940796871823771
    assert Qn * 10**6 > 1438746 * D**2 * L
    assert F(L*D**2,Qn) < F(69505,100000)
    print("2026 rational vector witness and attained classical value PASS")
    if ibb_log is not None:
        # This is a consistency check of the complete external run log, not a substitute for executing the upper-bound search.
        log = Path(ibb_log).read_text()
        assert re.search(r"^L1 is: 320975385\s*$", log, re.M)
        assert rerun_strategy_path is not None
        e = [int(x) for x in Path(rerun_strategy_path).read_text().split()]
        assert len(e)==81 and all(x in (-1,1) for x in e) and objective(e)==L
        print("Completed exact classical run and returned strategy agree; cutoff 0.69505 is conservative")
    else:
        print("No completed exact classical upper search supplied; DO NOT promote new endpoint")

if __name__ == "__main__":
    if len(sys.argv) not in (4,6):
        raise SystemExit("usage: check.py DIB+23_sup.jl M81x321.txt strategy_L1_M81x321.txt [ibb.log rerun_strategy_L1.txt]")
    main(*sys.argv[1:])
