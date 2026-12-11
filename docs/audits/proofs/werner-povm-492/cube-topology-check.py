"""Exact finite checks of the cube-lemma algebra and POVM moment identities.
Not a substitute for the continuous topological parity proof."""
from itertools import product,permutations
import sympy as s
I=s.eye(3); signs=list(product((-1,1),repeat=3));V=[s.Matrix(t) for t in signs]
lines=[v for v in V if s.prod(v)==1]
A=s.diag(1,2,4)
D=s.Matrix([[v[0]*v[1],v[0]*v[2],v[1]*v[2]] for v in lines])
assert D.T*D==4*I and s.ones(1,4)*D==s.zeros(1,3)
assert sum((v*v.T for v in V),s.zeros(3))==8*I
group=[]
for p in permutations(range(3)):
    for a in signs:
        g=s.zeros(3)
        for i,j in enumerate(p):g[j,i]=a[i]
        if g.det()==1:group.append(g)
assert len(group)==24
actions=set()
for g in group:
    perm=tuple(next(i for i,w in enumerate(lines) if g*v==w or g*v==-w) for v in lines)
    actions.add(perm)
    B=g.T*A*g
    assert B.is_diagonal()
    vals=[(v.T*B*v)[0]/3 for v in lines]
    assert len(set(vals))==1
    # Jacobian of test map in skew coordinates, after subtracting mean.
    J=s.Rational(2,3)*D*s.diag(B[0,0]-B[1,1],B[0,0]-B[2,2],B[1,1]-B[2,2])
    assert J.rank()==3
assert len(actions)==24
print("24 exact signed eigenframes, one cube orbit, all transverse; faithful line permutations")
R=s.Rational; one=s.Integer(1)
e=[I[:,i] for i in range(3)]
pro=[(one,e[2]),(one,-e[2])]
tri=[(R(2,3),e[0]),(R(2,3),s.Matrix([-R(1,2),s.sqrt(3)/2,0])),(R(2,3),s.Matrix([-R(1,2),-s.sqrt(3)/2,0]))]
sic=[(R(1,2),v/s.sqrt(3)) for v in lines]
octa=[(R(1,3),sgn*a) for a in e for sgn in (-1,1)]
mixture=[(p/2,a) for name in (tri,sic) for p,a in name]
split=[(p/2,a) for p,a in pro for _ in range(2)] # spectral refinement / repeated outcomes
def rot(q):
    w,x,y,z=map(s.Integer,q);n=w*w+x*x+y*y+z*z
    r=s.Matrix([[w*w+x*x-y*y-z*z,2*(x*y-w*z),2*(x*z+w*y)],[2*(x*y+w*z),w*w-x*x+y*y-z*z,2*(y*z-w*x)],[2*(x*z-w*y),2*(y*z+w*x),w*w-x*x-y*y+z*z]])/n
    assert r.T*r==I and r.det()==1
    return r
cases=0;moments=0
for frame in [(1,0,0,0),(1,2,3,4),(2,-1,3,0),(0,1,1,1)]:
    U=rot(frame); vs=[U*v for v in V]
    for povm in (pro,tri,sic,octa,mixture,split):
        ps=[p for p,a in povm];aa=[U*a for p,a in povm]
        assert sum(ps)==2 and sum((p*a for p,a in zip(ps,aa)),s.zeros(3,1))==s.zeros(3,1)
        t=[[s.simplify(s.Max(0,(a.T*v)[0])) for v in vs] for a in aa]
        fs=[s.simplify(sum(p*ti[j] for p,ti in zip(ps,t))) for j in range(8)]
        beta=fs[0];assert all(s.simplify(f-beta)==0 for f in fs) and bool(beta<=1)
        al=[s.simplify(p/2-p*sum(ti)/8) for p,ti in zip(ps,t)]
        assert all(bool(a>=0) for a in al) and s.simplify(sum(al)+beta-1)==0
        q=[[s.simplify(p*x+a) for x in ti] for p,ti,a in zip(ps,t,al)]
        for j in range(8):
            assert s.simplify(sum(qi[j] for qi in q)-1)==0
            assert all(bool(qi[j]>=0) and bool(qi[j]<=1) for qi in q)
        for p,a,qi in zip(ps,aa,q):
            assert s.simplify(sum(qi)/8-p/2)==0
            assert (sum((qj*v/16 for qj,v in zip(qi,vs)),s.zeros(3,1))-p*a/4).applyfunc(s.simplify)==s.zeros(3,1)
            moments+=4
        cases+=1
print(cases,"exact POVM/frame cases;",moments,"scalar/Bloch moment coordinates; beta=1 included")
