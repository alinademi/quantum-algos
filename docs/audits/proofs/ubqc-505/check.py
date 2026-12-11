"""Independent graph-state contractions, masked branches and adversarial transcript checks.
Numerical checks corroborate the analytic proof; NumPy 2.3.5 used.
"""
import numpy as np
from itertools import product
from math import pi, sqrt
I=np.eye(2,dtype=complex)
X=np.array([[0,1],[1,0]],complex)
Z=np.diag([1,-1]).astype(complex)
H=np.array([[1,1],[1,-1]],complex)/sqrt(2)
P=lambda t:np.diag([1,np.exp(1j*t)])
T=P(pi/4)
CZ=np.diag([1,1,1,-1]).astype(complex)
CNOT=np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]],complex)
SWAP=np.array([[1,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,1]],complex)
J=lambda phi:H@P(-phi)
p=(np.array([1,1],complex)/sqrt(2))
z=[0,0,0,0]
cases=[
("I", z,z,np.eye(4)),
("H top",[-pi/2]*3+[0],z,np.kron(H,I)),
("H bottom",z,[-pi/2]*3+[0],np.kron(I,H)),
("T top",[-pi/4,0,0,0],z,np.kron(T,I)),
("T bottom",z,[-pi/4,0,0,0],np.kron(I,T)),
("CNOT top",[-pi/2,0,0,0],[0,-pi/2,0,pi/2],CNOT),
("CNOT bottom",[0,-pi/2,0,pi/2],[-pi/2,0,0,0],SWAP@CNOT@SWAP),
]
tol=1e-11
def same(v,w):
    """Check equality including norm, up to one common phase."""
    phase=np.vdot(w,v)/np.vdot(w,w)
    assert abs(abs(phase)-1)<tol,phase
    assert np.linalg.norm(v-phase*w)<tol
def frame(a,b):
    return np.linalg.matrix_power(X,a)@np.linalg.matrix_power(Z,b)
def bra(angle,s):
    return np.array([1,(-1)**s*np.exp(-1j*angle)])/sqrt(2)
# Prepare full graph on 10 qubits, with input maximally entangled with untouched reference.
# Output column unrotated; masks are genuinely applied to graph vertices.
def graph(theta, initial):
    mask=np.ones(1024,complex)
    for word in range(1024):
        bit=[(word>>(9-k))&1 for k in range(10)]
        sign=sum(bit[2*j+i]*bit[2*(j+1)+i] for j in range(4) for i in range(2))
        sign+=bit[4]*bit[5]+bit[8]*bit[9]
        mask[word]=(-1)**sign*np.exp(1j*sum(t*b for t,b in zip(theta,bit)))
    return np.kron(initial,np.ones((256,1))/16)*mask[:,None]
theta=[pi/4*((3*i+1)%8) for i in range(8)]+[0,0]
r=[(i//2+i)%2 for i in range(8)]
def test_branch(state,top,bottom,gate,initial_frame):
    # Branch over the actual 8 raw outcomes; dynamic angles depend only on corrected earlier bits.
    count=0
    def visit(j,v,a,b):
        nonlocal count
        if j==4:
            corr=np.kron(frame(a[0],b[0]),frame(a[1],b[1])).conj().T@v
            same(16*corr,gate/2)
            count+=1
            return
        angles=[((-1)**a[0])*top[j]+pi*b[0]+theta[2*j]+pi*r[2*j],
                ((-1)**a[1])*bottom[j]+pi*b[1]+theta[2*j+1]+pi*r[2*j+1]]
        for raw in product((0,1),repeat=2):
            vv=np.tensordot(bra(angles[0],raw[0]),v.reshape(2,2,-1,4),axes=1)
            vv=np.tensordot(bra(angles[1],raw[1]),vv,axes=1)
            aa=[raw[i]^r[2*j+i] for i in range(2)]
            bb=a.copy()
            if j in (1,3):bb=[bb[0]^aa[1],bb[1]^aa[0]]
            visit(j+1,vv,aa,bb)
    visit(0,state,list(initial_frame),[0,0])
    assert count==256,count
    return count
total=0
for name,top,bottom,gate in cases:
    total+=test_branch(graph(theta,np.eye(4)/2),top,bottom,gate,[0,0])
    # True quantum input, encrypted X before phase P even with a reference.
    total+=test_branch(graph(theta,np.kron(X,I)/2),top,bottom,gate,[1,0])
    print(name, '512 masked full-graph branches match corrected gate (entangled reference)')
print('Full-graph branch total:',total)
# Literal phase-order counterexample and correct order.
wrong=H@P(-pi/4)@X@P(pi/4)@p
assert np.allclose(abs(wrong)**2,[.5,.5],atol=tol)
right=Z@H@P(-pi/4)@P(pi/4)@X@p
same(right,np.array([1,0]))
print('Quantum-input order counterexample and correction: checked')
# Arbitrary fixed public histories for two positions; test key sum for two hidden patterns,
# including a true adaptive dependence and all public transcript branches.
# Test a malicious joint CP instrument with nonlocal gates and a retained private qubit.
mem=np.array([[.6,.2j],[-.2j,.4]],complex)
U=np.kron(CNOT,H)
V=np.kron(np.eye(2),CNOT)
def rho(t): v=P(t*pi/4)@p;return np.outer(v,v.conj())
def instrument(mat,d1,d2,s1,s2):
    # Project / retain Bob's quantum systems after conditioning the history on his outcomes.
    q1=np.kron(np.diag([1-s1,s1]),np.eye(4))
    q2=np.kron(np.eye(4),np.diag([1-s2,s2]))
    W=np.kron(P(d1*pi/4),np.kron(H,P(d2*pi/4)))
    K=q2@V@W@q1@U
    return K@mat@K.conj().T
count=0
for d1,d2,s1,s2 in product(range(8),range(8),range(2),range(2)):
    simulated=instrument(np.kron(np.eye(4)/4,mem),d1,d2,s1,s2)/64
    for secret in (0,3):
        real=np.zeros((8,8),complex)
        for r1,r2 in product((0,1),repeat=2):
            f1=secret
            f2=(((-1)**(s1^r1))*2+secret)%8
            a=(d1-f1-4*r1)%8;b=(d2-f2-4*r2)%8
            real+=instrument(np.kron(np.kron(rho(a),rho(b)),mem),d1,d2,s1,s2)/256
        assert np.linalg.norm(real-simulated)<tol
        count+=1
print('Adversarial CP instrument:',count,'fixed-history state comparisons')
# Quantum input + entangled reference: dephase conditionally on public delta, then X average.
bell=np.array([1,0,0,1],complex)/sqrt(2)
R=np.outer(bell,bell.conj())
for d,phi in product(range(8),repeat=2):
    acc=np.zeros((4,4),complex)
    for a,rbit in product((0,1),repeat=2):
        th=(d-(-1)**a*phi-4*rbit)%8
        K=np.kron(P(th*pi/4)@np.linalg.matrix_power(X,a),I)
        acc+=K@R@K.conj().T/4
    assert np.linalg.norm(acc-np.eye(4)/4)<tol
print('Quantum input: 64 conditional phase/X-twirl cases with entangled reference')
