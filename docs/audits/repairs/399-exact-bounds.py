"""Independent exact enumeration of the Platonic axes in Q(sqrt(5))."""
from itertools import product

# Integer pairs represent a + b phi, phi^2 = phi + 1.
def add(x, y):
    return (x[0] + y[0], x[1] + y[1])

def mul(x, y):
    a, b = x
    c, d = y
    return (a*c + b*d, a*d + b*c + b*d)

def signed(x, s):
    return tuple(s*v for v in x)

def positive(x):
    # 2*(a+b*phi) = (2a+b) + b sqrt(5); compare squares exactly.
    a, b = x
    c = 2*a+b
    if c >= 0 and b >= 0:
        return c > 0 or b > 0
    if c <= 0 and b <= 0:
        return False
    return c*c > 5*b*b if c > 0 else 5*b*b > c*c

zero, one, phi, invphi = (0,0),(1,0),(0,1),(-1,1)
minus = lambda x: signed(x,-1)
icosa = [(zero,one,phi),(zero,one,minus(phi)),(one,phi,zero),
         (one,minus(phi),zero),(phi,zero,one),(minus(phi),zero,one)]
dodeca = [(one,one,one),(one,one,minus(one)),(one,minus(one),one),
          (minus(one),one,one),(zero,invphi,phi),(zero,invphi,minus(phi)),
          (invphi,phi,zero),(invphi,minus(phi),zero),(phi,zero,invphi),
          (minus(phi),zero,invphi)]

def maximum(axes):
    values = []
    for signs in product((-1,1),repeat=len(axes)):
        total = [zero]*3
        for s, axis in zip(signs, axes):
            total = [add(t,signed(v,s)) for t,v in zip(total,axis)]
        value = zero
        for t in total:
            value = add(value,mul(t,t))
        values.append(value)
    best = zero
    for value in values:
        if positive(add(value,minus(best))):
            best = value
    return best, values.count(best), len(values)

for axes,norm2,square,nmax in [
    (icosa,(2,1),(4,4),12),  # L=2phi=1+sqrt(5), L^2=4+4phi
    (dodeca,(3,0),(8,12),20), # L=2+2phi=3+sqrt(5)
]:
    assert all(add(add(mul(x,x),mul(y,y)),mul(z,z))==norm2 for x,y,z in axes)
    result = maximum(axes)
    assert result == (mul(square,norm2),nmax,2**len(axes))
    print(len(axes),result,'normalized square',square)
