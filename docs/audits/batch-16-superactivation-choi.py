import sympy as s
from math import prod
I=s.eye(2); X=s.Matrix([[0,1],[1,0]]); Y=s.Matrix([[0,-s.I],[s.I,0]]); Z=s.diag(1,-1)
K=s.kronecker_product; q=2-s.sqrt(2); a=s.sqrt(2+s.sqrt(2))/2; b=s.sqrt(2-s.sqrt(2))/2
P=lambda v:v*v.H
B=[s.Matrix(v)/s.sqrt(2) for v in [(1,0,0,1),(1,0,0,-1),(0,1,1,0),(0,1,-1,0)]]
S0=(P(s.Matrix([1,0,0,0]))+P(B[2]))/2; S1=(P(s.Matrix([0,0,0,1]))+P(B[3]))/2
# Horodecki eq 13–15 independent explicit mixture in order A1 B1 A2 B2
states=[S0,S1,P(s.Matrix([a,0,0,b])),P(s.Matrix([b,0,0,-a]))]
weights=[q/2,q/2,(1-q)/2,(1-q)/2]
eq13=sum((w*K(P(v),S) for w,v,S in zip(weights,B,states)),s.zeros(16))
def choi(sign):
 ops=[s.sqrt(q/2)*K(I,s.diag(1,0)),s.sqrt(q/2)*K(Z,s.diag(0,1)),s.sqrt(q/4)*K(Z,Y),s.sqrt(q/4)*K(I,X),s.sqrt(1-q)*K(X,s.diag(a,b)),s.sqrt(1-q)*K(Y,s.diag(b,sign*a))]
 assert (sum((o.H*o for o in ops),s.zeros(4))-s.eye(4)).applyfunc(s.simplify)==s.zeros(4)
 vecs=[s.Matrix(list(o.T)) for o in ops]
 return (sum((P(v) for v in vecs),s.zeros(16))/4).applyfunc(s.simplify)
J=choi(-1)
def reord(i): return ((i>>3)&1)*8+((i>>1)&1)*4+((i>>2)&1)*2+(i&1)
ix=[reord(i) for i in range(16)]
assert (J.extract(ix,ix)-eq13).applyfunc(s.simplify)==s.zeros(16)
print('Exact: signed Choi equals independently assembled Horodecki Eq.13–15 under subsystem reorder.')
Jp=choi(1)
PT=lambda J:s.Matrix(16,16,lambda i,j:J[4*(i//4)+j%4,4*(j//4)+i%4])
x=s.symbols('x')
Pp=PT(Jp).applyfunc(s.simplify)
assert (Pp+q/8*s.eye(16)).det().simplify()==0
print('Exact: printed all-positive M1 yields negative partial-transpose eigenvalue −q/8.')
