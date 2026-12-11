"""Exact rational matrix checks for the independent flag/filter construction."""
from fractions import Fraction as F
from collections import defaultdict

def get(r, i, j): return r.get((i, j), F(0))
def add(r, i, j, x):
    r[i, j] = get(r, i, j) + x
    if not r[i, j]: del r[i, j]
def trace(r, n): return sum(get(r, i, i) for i in range(n))
def partial(r, na, nb, keep):
    out = defaultdict(F)
    for (i, j), v in r.items():
        a,b=divmod(i,nb); c,e=divmod(j,nb)
        if keep=='B' and a==c: out[b,e]+=v
        if keep=='A' and b==e: out[a,c]+=v
    return {k:v for k,v in out.items() if v}
def werner(d):
    r={}
    for a in range(d):
        for b in range(d):
            add(r,a*d+b,a*d+b,F(d+1,d**3))
            add(r,a*d+b,b*d+a,-F(1,d**2))
    return r

def flag_both(d):
    r={}; D=d+1
    for (i,j),v in werner(d).items():
        a,b=divmod(i,d);c,e=divmod(j,d)
        add(r,a*D+b,c*D+e,v/F(D**2))
    for i in range(d):
        add(r,d*D+i,d*D+i,F(1,D**2))
        add(r,i*D+d,i*D+d,F(1,D**2))
    add(r,D**2-1,D**2-1,F(d**2,D**2))
    return r

def keep_blocks(r, na, nb, A, B):
    out={}
    for (i,j),v in r.items():
        a,b=divmod(i,nb);c,e=divmod(j,nb)
        if a in A and c in A and b in B and e in B:
            add(out,A.index(a)*len(B)+B.index(b),A.index(c)*len(B)+B.index(e),v)
    p=trace(out,len(A)*len(B))
    assert p>0
    return {k:v/p for k,v in out.items()},p

def expected_qubit(p):
    r={(i,i):(1-p)/4 for i in range(4)}
    for i,j,s in [(1,1,1),(2,2,1),(1,2,-1),(2,1,-1)]:
        add(r,i,j,s*p/2)
    return r

for d in range(2,9):
    W=werner(d)
    assert trace(W,d*d)==1
    marginal={(i,i):F(1,d) for i in range(d)}
    assert partial(W,d,d,'A')==partial(W,d,d,'B')==marginal
    for a in range(d):
        sigma={(i,i):get(W,a*d+i,a*d+i) for i in range(d)}
        assert sigma=={(i,i):F(1 if i==a else d+1,d**3) for i in range(d)}
    T=flag_both(d);D=d+1
    assert trace(T,D*D)==1
    expected={(i,i):F(1,d*D) for i in range(d)}
    expected[d,d]=F(d,D)
    assert partial(T,D,D,'A')==partial(T,D,D,'B')==expected
    both,p=keep_blocks(T,D,D,[0,1],[0,1])
    assert both==expected_qubit(F(d,d+2))
    assert p==(F(2,d*d)+F(4,d**3))/D**2
    one,p1=keep_blocks(T,D,D,list(range(D)),[0,1])
    twice,p2=keep_blocks(one,D,2,[0,1],[0,1])
    assert p1*p2==p and twice==both
    assert (F(d,d+2)>F(1,2))==(d>=3)
    assert (2*F(d,d+2)**2>1)==(d>=5)
    print('d',d,'endpoint assemblage, flags, two-filter state and success:',F(d,d+2),p,'PASS')
