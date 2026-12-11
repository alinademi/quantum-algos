"""Exact finite certificate for the permutation contractions in Rains's quartic step.

No enumeration of candidate codes. Relations hold for every rank-four P with
Tr_one(P)=I/2. G is the symmetrized contraction (average over 4 qubit permutations).
"""
from itertools import permutations, product
from fractions import Fraction as F
from functools import lru_cache
import sympy as sp

def ident(k): return tuple(range(k))
def cycle(k,*inds):
    p=list(range(k))
    for a,b in zip(inds,inds[1:]+inds[:1]): p[a]=b
    return tuple(p)
def comp(p,q): return tuple(p[q[i]] for i in range(len(p)))
def inv(p): return tuple(p.index(i) for i in range(len(p)))
def delete(p,j):
    r=[i for i in range(len(p)) if i!=j]
    return tuple(r.index(p[i] if p[i]!=j else p[j]) for i in r)
def fixed(p): return any(i==x for i,x in enumerate(p))
@lru_cache(None)
def matrix(p):
    words=list(product((0,1),repeat=len(p)))
    return sp.Matrix([int(a==tuple(b[inv(p)[i]] for i in range(len(p)))) for a in words for b in words])
@lru_cache(None)
def relations(k):
    # Basis: prefer the chosen cycles, then nonderangements. These span all local
    # permutations on (C^2)^k, checked by exact rational matrix equalities.
    keep={3:[cycle(3,0,1,2)],
          4:[cycle(4,0,1,2,3),cycle(4,0,2,3,1),cycle(4,0,3,1,2)]}[k]
    perms=list(permutations(range(k)))
    candidate=keep+[p for p in perms if fixed(p)]
    M=sp.Matrix.hstack(*(matrix(p) for p in candidate))
    piv=M.rref()[1]
    basis=[candidate[i] for i in piv]
    B=sp.Matrix.hstack(*(matrix(p) for p in basis))
    assert all(p in basis for p in keep)
    out={}
    for p in perms:
        if p in keep or fixed(p):continue
        coeff=B.gauss_jordan_solve(matrix(p))[0]
        assert B*coeff==matrix(p)
        out[p]=tuple((q,F(c)) for q,c in zip(basis,coeff) if c)
    return tuple(keep),out
@lru_cache(None)
def canon(t):
    k=len(t[0])
    return min(tuple(sorted(comp(comp(g,p),inv(g)) for p in t)) for g in permutations(range(k)))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def scale(a,s):return tuple(s*x for x in a)
@lru_cache(None)
def calc(t):
    k=len(t[0])
    if k==1:return F(4),F(0)
    # A fixed point on one or more parties permits tracing one P
    # over that party set. Tr_one P = I/2; tracing f sites gives 2^(f-2) I.
    for j in range(k):
        f=sum(p[j]==j for p in t)
        if f:
            reduced=tuple(delete(p,j) for p in t)
            return scale(calc(canon(reduced)),F(2)**(f-2))
    # Common adjacent copy labels on every site combine two identical P,
    # using P^2=P, so simply splice one copy out of the common contraction.
    for j in range(k):
        if len({p[j] for p in t})==1:
            return calc(canon(tuple(delete(p,j) for p in t)))
    if k==2:raise AssertionError("degree two must reduce")
    keep,rels=relations(k)
    for i,p in enumerate(t):
        if p not in keep:
            result=F(0),F(0)
            for q,c in rels[p]:
                # Do not canonicalize the immediate substitution: it could
                # turn a preferred cycle back into a nonpreferred cycle.
                result=add(result,scale(calc(t[:i]+(q,)+t[i+1:]),c))
            return result
    assert k==4 and len(set(t))==3, (k,t)
    # All surviving terms are the same global orbit under copy relabeling and
    # party averaging. Check against a canonical representative.
    assert canon(t)==canon((keep[0],keep[0],keep[1],keep[2]))
    return F(0),F(1)
def G(t):return calc(tuple(t))
def wick(t):
    k=len(t[0]); s=cycle(k,0,1)
    return add(G(t),G(tuple(comp(p,s) for p in t)))
def kappa(size):
    # R1,R2 are two copies of vv†; E(R1 tensor R2)= (P tensor P)(I+swap).
    # positive trace Tr(P D^2), D=Tr_{S^c}(vv†) tensor I, and negative
    # trace Tr(P D P D). On S cycle all traced matrix factors; off S trace
    # each R independently, leaving a cycle of the P factors only.
    pos=wick((cycle(3,0,2,1),)*size+(ident(3),)*(4-size))
    neg=wick((cycle(4,0,2,1,3),)*size+(cycle(4,2,3),)*(4-size))
    return scale(add(pos,scale(neg,-1)),F(2))
if __name__=='__main__':
    for k in (3,4):
        keep,rels=relations(k)
        print("degree",k,"local permutation identities",len(rels),"verified exactly")
    c1,m1=kappa(1);c2,m2=kappa(2)
    print("mean single-party kappa =",c1,"+",m1,"x")
    print("mean two-party kappa =",c2,"+",m2,"x")
    assert m1
    x=-c1/m1
    assert c2+m2*x==0, (x,c2,m2)
    print("single-party kappa=0 fixes x =",x,"; mean pair nonnegative kappa=0")
