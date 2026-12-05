"""Exact symbolic PPT and rational cat-code distributions. Requires SymPy."""
from itertools import product
import sympy as s
from fractions import Fraction as F
import math
a=s.sqrt(2+ s.sqrt(2))/2; b=s.sqrt(2-s.sqrt(2))/2; q=2-s.sqrt(2)
I=s.eye(2); X=s.Matrix([[0,1],[1,0]]); Z=s.diag(1,-1); Y=s.Matrix([[0,-s.I],[s.I,0]])
def K(M,N): return s.kronecker_product(M,N)
ops=[s.sqrt(q/2)*K(I,s.diag(1,0)),s.sqrt(q/2)*K(Z,s.diag(0,1)),s.sqrt(q/4)*K(Z,Y),s.sqrt(q/4)*K(I,X),s.sqrt(1-q)*K(X,s.diag(a,b)),s.sqrt(1-q)*K(Y,s.diag(b,-a))]
assert (sum((o.H*o for o in ops),s.zeros(4))-s.eye(4)).applyfunc(s.simplify)==s.zeros(4)
vecs=[s.Matrix(list(o.T)) for o in ops]
J=(sum((v*v.H for v in vecs),s.zeros(16))/4).applyfunc(s.simplify)
PT=s.Matrix(16,16,lambda i,j:J[4*(i//4)+j%4,4*(j//4)+i%4]).applyfunc(s.simplify)
# Split into connected blocks; exact determinants, not floating eigen-solvers.
remaining=set(range(16)); blocks=[]; x=s.symbols('x')
while remaining:
    stack=[remaining.pop()]; seen=set(stack)
    while stack:
        i=stack.pop()
        for j in list(remaining):
            if PT[i,j]!=0:
                seen.add(j);remaining.remove(j);stack.append(j)
    ix=sorted(seen); block=PT.extract(ix,ix); blocks.append(s.Poly(block.charpoly(x).as_expr(),x))
char=s.Poly(1,x)
for p in blocks: char*=p
expected=s.Poly(x**10*(x-q/4)**4*(x-(s.sqrt(2)-1)/2)**2,x)
assert all(s.simplify(z)==0 for z in (char-expected).all_coeffs())
print('Exact PPT eigenvalues: 0×10, (2−sqrt(2))/4×4, (sqrt(2)−1)/2×2')
# Eve Gram matrices for x=0,1; Bob spectra and exact diagonals.
out=[];env=[]
for bit in [0,1]:
    r=K(s.diag(1-bit,bit),I/2)
    out.append(sum((o*r*o.H for o in ops),s.zeros(4)).applyfunc(s.simplify))
    env.append(s.Matrix(6,6,lambda i,j:s.trace(ops[i]*r*ops[j].H)).applyfunc(s.simplify))
assert (env[0]-env[1]).applyfunc(s.simplify)==s.zeros(6)
assert (out[0]-s.diag(q/2,q/2,(1-q)/2,(1-q)/2)).applyfunc(s.simplify)==s.zeros(4)
assert (out[1]-s.diag((1-q)/2,(1-q)/2,q/2,q/2)).applyfunc(s.simplify)==s.zeros(4)
print('Exact equal Eve states and Bob two conditional spectra.')
# Five-qubit repetition/cat encoding of one half of Bell pair.
# Pauli errors (z,x), syndrome x_i xor x_0; logical bit x_0; phase all z XOR.
n=5;p=F(19,100);weights=[1-p,p/3,p/3,p/3]; joint={}
for errs in product(range(4),repeat=n):
    bits=[e%2 for e in errs]; phases=[e//2 for e in errs]
    syn=tuple(b^bits[0] for b in bits[1:]); logical=(sum(phases)%2,bits[0])
    prob=math.prod(weights[e] for e in errs);joint[syn,logical]=joint.get((syn,logical),F(0))+prob
synd={}
for (v,l),pr in joint.items():synd[v]=synd.get(v,F(0))+pr
assert sum(joint.values())==sum(synd.values())==1
H=lambda xs:-sum(float(z)*math.log2(float(z)) for z in xs if z)
ic=1+H(synd.values())-H(joint.values()); hashing=1-H(weights)
assert ic>0 and hashing<0
print('5-use cat code at total Pauli error p=0.19: I_c=',ic,'I_c/5=',ic/5,'one-use mixed hashing=',hashing)
# Certify that at p=.19 the one-use maximum is zero, not merely
# the maximally mixed lower bound. See analytic derivative in proof record.
t=F(56,75);a=(1+t)/2;b=(1-t)/2;c=2*t/(1+t);u=1-c*c
for k in [1,2]:
    lower=sum((u*(F(j,100))**2)**k/(1-c*c*(F(j,100))**2)**(k+1) for j in range(100))/100
    coeff=b/F(2*k+1)-t**(2*k+2)/F(2*k+1)+a*u*lower
    assert coeff>0
    print('Exact positive lower coefficient k=',k, float(coeff))
assert b>t**8
# Exact interval ln(x) via log power of two reduction and positive atanh series.
def log_bounds(x):
    assert x>0
    exp=0
    while x<1: x*=2;exp-=1
    while x>=2: x/=2;exp+=1
    def core(y):
        z=(y-1)/(y+1);m=60
        low=2*sum(z**(2*j+1)/F(2*j+1) for j in range(m))
        high=low+2*z**(2*m+1)/((2*m+1)*(1-z*z))
        return low,high
    lo,hi=core(x);l2,h2=core(F(2))
    if exp<0:return lo+exp*h2,hi+exp*l2
    return lo+exp*l2,hi+exp*h2
def h_bounds(xs):
    lo=hi=F(0)
    for z in xs:
        if z:
            a,b=log_bounds(z);lo-=z*b;hi-=z*a
    return lo,hi
ln2lo,ln2hi=log_bounds(F(2))
hashlo,hashhi=h_bounds(weights)
sylo,syhi=h_bounds(synd.values());jlo,jhi=h_bounds(joint.values())
assert ln2hi-hashlo<0
assert ln2lo+sylo-jhi>0
print('Rational log remainder bounds certify hashing < 0 and five-use coherent info > 0.')
