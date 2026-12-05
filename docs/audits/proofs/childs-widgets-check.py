# Exact identity check of Childs' widget coefficients via exact Gaussian-rational arithmetic.
# Each side is a rational function of z = e^{ik} of degree <= 40 in numerator after clearing denominators
# (Cramer's rule: n+m <= 13 equations, entries of degree <= 2 after multiplying by z). Exact equality at 80
# distinct rational z (avoiding poles) therefore proves the identity for all z.
from fractions import Fraction as F
class G:
    __slots__=('a','b')
    def __init__(s,a,b=0): s.a=F(a); s.b=F(b)
    def __add__(s,o): o=o if isinstance(o,G) else G(o); return G(s.a+o.a,s.b+o.b)
    __radd__=__add__
    def __sub__(s,o): o=o if isinstance(o,G) else G(o); return G(s.a-o.a,s.b-o.b)
    def __rsub__(s,o): return G(o)-s
    def __mul__(s,o): o=o if isinstance(o,G) else G(o); return G(s.a*o.a-s.b*o.b,s.a*o.b+s.b*o.a)
    __rmul__=__mul__
    def __truediv__(s,o):
        o=o if isinstance(o,G) else G(o); d=o.a*o.a+o.b*o.b; return G((s.a*o.a+s.b*o.b)/d,(s.b*o.a-s.a*o.b)/d)
    def __rtruediv__(s,o): return G(o)/s
    def __neg__(s): return G(-s.a,-s.b)
    def iszero(s): return s.a==0 and s.b==0
I=G(0,1)
def solve(V,E,terms,inc,z):
    idx={v:i for i,v in enumerate(V)}; n=len(V); m=len(terms); N=n+m
    M=[[G(0) for _ in range(N+1)] for _ in range(N)]; En=z+1/z
    for a,b in E: M[idx[a]][idx[b]]+=1; M[idx[b]][idx[a]]+=1
    for v in V: M[idx[v]][idx[v]]=M[idx[v]][idx[v]]-En
    for j,t in enumerate(terms):
        i=idx[t]; M[i][n+j]=M[i][n+j]+z
        if j==inc: M[i][N]=M[i][N]-1/z
        M[n+j][i]=G(1); M[n+j][n+j]=G(-1); M[n+j][N]=G(1 if j==inc else 0)
    for c in range(N):
        p=next(r for r in range(c,N) if not M[r][c].iszero()); M[c],M[p]=M[p],M[c]
        piv=M[c][c]
        for r in range(N):
            if r!=c and not M[r][c].iszero():
                f=M[r][c]/piv; M[r]=[x-f*y for x,y in zip(M[r],M[c])]
    x=[M[i][N]/M[i][i] for i in range(N)]; return x[:n],x[n:],idx
def cos(z,m): return (z**m+1/z**m)*G(F(1,2)) if False else (pw(z,m)+1/pw(z,m))*G(F(1,2))
def sin(z,m): return (pw(z,m)-1/pw(z,m))/(G(2)*I)
def pw(z,m):
    r=G(1)
    for _ in range(m): r=r*z
    return r
Vb=['in','c','out','d','l','r','t']; Eb=[('in','c'),('c','out'),('c','d'),('d','l'),('d','r'),('l','t'),('r','t')]
Vc=['0i','a1','a2','0o','1i','b1','b2','1o','m1','m2']
Ec=[('0i','a1'),('a1','a2'),('a2','0o'),('1i','b1'),('b1','b2'),('b2','1o'),('a1','m1'),('m1','b1'),('a2','m2'),('m2','b2')]
Vd=['in','w','out','u1','h1','h2','p']; Ed=[('in','w'),('w','out'),('w','u1'),('u1','h1'),('h1','h2'),('h1','p')]
Ve=['in','w','out','v1','v2','t','s']; Ee=[('in','w'),('w','out'),('w','v1'),('v1','v2'),('v2','t'),('v1','s'),('v2','s')]
res={k:0 for k in ['15','17','18','19','26','27']}; npts=0
for q in range(2,200):
    z=G(F(q,7)); 
    try:
        _,c,_=solve(Vb,Eb,['in','out'],0,z); z2=z*z
        f15=G(8)/(G(8)+I*cos(z,2)/(sin(z,1)*sin(z,1)*sin(z,1))/cos(z,1))
        _,cc,_=solve(Vc,Ec,['0i','1i','0o','1o'],0,z); D=G(2)*cos(z,1)+I*(sin(z,3)-sin(z,1))
        psi,cd,idx=solve(Vd,Ed,['in','out','u1'],0,z)
        _,ce,_=solve(Ve,Ee,['in','out'],0,z)
        den27=sin(z,1)+G(2)*sin(z,2)+sin(z,3)-sin(z,5)
    except (ZeroDivisionError,StopIteration):
        continue
    npts+=1
    res['15']+= (c[1]/z2-f15).iszero()
    res['17']+= (cc[2]/z2-z*(cos(z,1)+I*sin(z,3))/D).iszero()
    res['18']+= (cc[3]/z2+G(1)/D).iszero()
    res['19']+= ((cc[0]/z2+z*cos(z,2)/D).iszero() and (cc[1]/z2+z*cos(z,2)/D).iszero())
    res['26']+= (psi[idx['u1']]/psi[idx['w']]-I*z*z*cos(z,2)/sin(z,1)).iszero()
    res['27']+= (ce[1]/z2-G(1)/(G(1)+I*(cos(z,1)+cos(z,3))/den27)).iszero()
    if npts>=80: break
print('points',npts,res)
