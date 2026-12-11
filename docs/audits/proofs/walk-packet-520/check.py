"""Numerical corroboration of the filter counterexample and exact packet positions.
The mathematical limits and uniform error are proved in README.md, not inferred here.
"""
import math
import cmath
import numpy as np
k0=-math.pi/4
def matrix(k):
    y=1j*cmath.exp(2j*k)*math.cos(2*k)/math.sin(k)
    return np.array([[2*math.cos(k)-y,-1],[1,0]],complex)
def transmission(k,n):
    a,b,c,d=np.linalg.matrix_power(matrix(k),n).ravel()
    return 2j*cmath.exp(-1j*k*n)*math.sin(k)/(-a*cmath.exp(-1j*k)-b+c+d*cmath.exp(1j*k))
checks=0
for m in [64,256,1024,4096,16384,65536,262144]:
    n=math.ceil(6*math.log(m))
    at=abs(transmission(k0,n))
    near=abs(transmission(k0+1/m,n))
    assert abs(at-1)<1e-10
    assert 0 <= near <= 1+1e-10
    if m>=4096: assert near>0.999
    print(f'm={m}, d={n}, delta=1/m, |T|={near:.12f}')
    checks+=2
for L in range(1,129):
    M=L; D=2*M+L+1
    intended=set(range(M+1,M+L+1))
    out={D-x for x in intended}
    assert out==intended
    assert (D-2)-(min(out)-1)==max(intended)-1
    assert D-1-max(out)==M  # removed neighbor terminal has CGW x=D-1; keep x<=D-2
    for s in range(D+1):
        inc={x-s for x in intended if x-s>0}
        outgoing={s-x for x in intended if s-x>0}
        assert all(1<=x<=M+L for x in inc|outgoing)
        checks+=1
    checks+=2
print(f'{checks} checks: filter and packet geometry, tolerance 1e-10 for transmission.')
