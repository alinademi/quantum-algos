"""Independent linear algebra oracle. Run from repo root with NumPy."""
import numpy as np
import json
from itertools import product
from math import sqrt
I=np.eye(2); X=np.array([[0,1],[1,0]]); Y=np.array([[0,-1j],[1j,0]]); Z=np.diag([1,-1])
q=2-sqrt(2); a=sqrt(2+sqrt(2))/2; b=sqrt(2-sqrt(2))/2
def kraus(sign):
    # Original Horodecki et al. Eq.15 signed vector; Smith–Yard supplement
    # supplies six operations (printed variant sign=+1).
    return [sqrt(q/2)*np.kron(I,np.diag([1,0])),sqrt(q/2)*np.kron(Z,np.diag([0,1])),
            sqrt(q/4)*np.kron(Z,Y),sqrt(q/4)*np.kron(I,X),
            sqrt(1-q)*np.kron(X,np.diag([a,b])),
            sqrt(1-q)*np.kron(Y,np.diag([b,sign*a]))]
def spectral(r):
    vals=np.linalg.eigvalsh(r)
    assert np.min(vals)>-1e-10 and abs(np.trace(r)-1)<1e-10
    return float(-sum(x*np.log2(x) for x in vals if x>1e-14))
def stinespring(ops, rho):
    # Stack Kraus maps as an isometry; trace tensor axes, not entrywise
    # env formula from simulator.
    K=np.stack(ops,axis=1)
    assert np.max(np.abs(np.einsum('bki,bkj->ij',K.conj(),K)-np.eye(rho.shape[0])))<1e-12
    state=np.einsum('bki,ij,clj->bkcl',K,rho,K.conj())
    return np.trace(state,axis1=1,axis2=3),np.trace(state,axis1=0,axis2=2)
def info(ops,rho):
    B,E=stinespring(ops,rho)
    return [spectral(B),spectral(E),spectral(B)-spectral(E)]
def privacy(ops):
    parts=[stinespring(ops,np.kron(np.diag([1-x,x]),I/2)) for x in [0,1]]
    return [spectral((parts[0][j]+parts[1][j])/2)-sum(spectral(p[j]) for p in parts)/2 for j in [0,1]]
def ppt(ops):
    J=sum(np.outer(o.T.ravel(),o.T.ravel().conj()) for o in ops)/4
    return np.linalg.eigvalsh(J.reshape(4,4,4,4).transpose(0,3,2,1).reshape(16,16)).tolist()
N=kraus(-1); positive=kraus(1)
assert min(ppt(N))>-1e-12 and min(ppt(positive))<-.07
ebasis=np.eye(5); er=[ebasis[:4,:].T/sqrt(2)]+[np.outer(ebasis[4],np.eye(4)[i])/sqrt(2) for i in range(4)]
phi=np.zeros((2,16))
for x in [0,1]:
    for j in [0,1]: phi[x,4*(2*x+j)+2*x+j]=1/sqrt(2)
rho=phi.T@phi/2
nh=info(N,np.eye(4)/4); ae=info(er,np.eye(4)/4)
both=info([np.kron(n,e) for n,e in product(N,er)],rho)
ib,ie=privacy(N); assert abs(both[2]-(ib-ie)/2)<1e-12
assert both[2]>.01 and abs(ie)<1e-12
print(json.dumps(dict(nh=nh,ae=ae,both=both,ppt=ppt(N),printedPpt=ppt(positive),private=[ib,ie],printedPrivate=privacy(positive))))
