"""Independent finite checks of contractions, stabilizer ranks and AME marginals."""
from itertools import combinations, product
import numpy as np
from quartic import cycle, ident, comp
rng=np.random.default_rng(516)
pauli={'I':np.eye(2,dtype=complex),'X':np.array([[0,1],[1,0]],complex),
       'Y':np.array([[0,-1j],[1j,0]],complex),'Z':np.diag([1,-1]).astype(complex)}
def kron(mats):
    r=np.ones((1,1),complex)
    for p in mats:r=np.kron(r,p)
    return r
def m(w):return kron(pauli[s] for s in w)
def red(rho,keep,n):
    keep=tuple(keep);tr=tuple(j for j in range(n) if j not in keep)
    p=keep+tr+tuple(n+j for j in keep)+tuple(n+j for j in tr)
    a=rho.reshape((2,)*(2*n)).transpose(p)
    return np.trace(a.reshape(2**len(keep),2**len(tr),2**len(keep),2**len(tr)),axis1=1,axis2=3)
def extended(a,S):
    S=tuple(S);rest=tuple(i for i in range(4) if i not in S)
    order=S+rest
    d=np.kron(a,np.eye(2**len(rest))).reshape((2,)*8)
    return d.transpose(tuple(order.index(i) for i in range(4))+tuple(4+order.index(i) for i in range(4))).reshape(16,16)
def A(P,t):
    k=len(t[0]);args=[]
    for j in range(k):
        row=[4*t[i][j]+i for i in range(4)];col=[4*j+i for i in range(4)]
        args.extend([P.reshape((2,)*8),row+col])
    return np.einsum(*args,[],optimize=True)
def wick(P,t):
    s=cycle(len(t[0]),0,1)
    return A(P,t)+A(P,tuple(comp(p,s) for p in t))
def direct(V,S):
    P=V@V.conj().T
    D=[[extended(red(np.outer(V[:,i],V[:,j].conj()),S,4),S) for j in range(4)] for i in range(4)]
    pos=neg=0j
    for i,j in product(range(4),repeat=2):
        for u,v in ((D[i][i],D[j][j]),(D[i][j],D[j][i])):
            pos+=np.trace(P@u@v);neg+=np.trace(P@u@P@v)
    return pos,neg
def vec(w):
    return sum((int(a in 'XY')<<i)+(int(a in 'YZ')<<(i+len(w))) for i,a in enumerate(w))
def comm(a,b):return sum(x!=y and x!='I' and y!='I' for x,y in zip(a,b))%2
def span(gs):
    s={0}
    for g in gs:s|={x^vec(g) for x in s}
    return s
def synd(g,w):return tuple(comm(gj,w) for gj in g)
def proj(gs):
    p=np.eye(2**len(gs[0]),dtype=complex)
    for g in gs:p=p@(np.eye(len(p))+m(g))/2
    return p
g5=['XZZXI','IXZZX','XIXZZ','ZXIXZ']
g6=['IIXXXX','IIZZZZ','XXIIXX','ZZIIZZ','IXIXYZ','IZIZXY']
for gs in (g5,g6):
    assert len(span(gs))==2**len(gs)
    assert not any(comm(a,b) for a,b in combinations(gs,2))
single=['I'*i+s+'I'*(4-i) for i in range(5) for s in 'XYZ']
assert len({synd(g5,w) for w in single})==15
assert all(any(synd(g5,w)) for w in single)
assert sum(c!='I' for c in 'IYYIX')==3
assert not any(synd(g5,'IYYIX')) and vec('IYYIX') not in span(g5)
print('5-qubit independent rank 4, 15 nonzero syndromes, distance-three witness; 6-qubit rank 6')
# Every target signed stabilizer character is reached by local Pauli conjugation.
assert len({synd(g6,''.join(w)) for w in product('IXYZ',repeat=6)})==64
p6=proj(g6)
assert abs(np.trace(p6)-1)<1e-12 and np.allclose(p6@p6,p6)
for S in combinations(range(6),3):
    assert np.allclose(red(p6,S,6),np.eye(8)/8,atol=1e-12)
# Purification of the lesson's actual generators, with reference fixed first.
p5=proj(g5);zero=p5[:,0]/np.linalg.norm(p5[:,0]);one=m('XXXXX')@zero
assert np.allclose(np.vdot(zero,one),0) and np.allclose(np.vdot(one,one),1)
psi=np.concatenate([zero,one])/np.sqrt(2);rho=np.outer(psi,psi.conj())
for S in combinations(range(6),3):
    assert np.allclose(red(rho,S,6),np.eye(8)/8,atol=1e-12)
print('40 triple marginals of canonical state and encoded-reference state; 64 signs reachable')
# Test trace orientation and Wick expansions without assuming the code inequalities.
for repeat in range(3):
    V=np.linalg.qr(rng.normal(size=(16,4))+1j*rng.normal(size=(16,4)))[0]
    P=V@V.conj().T
    for s in (1,2):
        for S in combinations(range(4),s):
            pos=wick(P,tuple(cycle(3,0,2,1) if i in S else ident(3) for i in range(4)))
            neg=wick(P,tuple(cycle(4,0,2,1,3) if i in S else cycle(4,2,3) for i in range(4)))
            p,n=direct(V,S)
            assert abs(p-pos)<1e-9 and abs(n-neg)<1e-9,(S,p,pos,n,neg)
print('60 independent contraction/Wick comparisons on general rank-four projectors')
