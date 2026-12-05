# Exact identity check of Childs' widget coefficients via exact Gaussian-rational arithmetic.
# Cramer's rule: at most 14 unknowns (<= 10 vertex rows of degree <= 2 in z after multiplying by z, constant
# channel rows), so each coefficient is a ratio of polynomials of degree <= 20. The paper's formulas are ratios of
# Laurent polynomials with exponents in [-5, 5], so each identity clears to a polynomial identity of degree <= 32.
# Exact equality at 80 distinct rational z (avoiding poles) therefore proves the identity for all z.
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

# Floating-point values at the operating momenta (the identities above are exact; these are numbers read off them).
import cmath, math
def csolve(V,E,terms,inc,k):
    z=cmath.exp(1j*k); idx={v:i for i,v in enumerate(V)}; n=len(V); m=len(terms); N=n+m
    M=[[0j]*(N+1) for _ in range(N)]; En=z+1/z
    for a,b in E: M[idx[a]][idx[b]]+=1; M[idx[b]][idx[a]]+=1
    for v in V: M[idx[v]][idx[v]]-=En
    for j,t in enumerate(terms):
        i=idx[t]; M[i][n+j]+=z
        if j==inc: M[i][N]-=1/z
        M[n+j][i]=1; M[n+j][n+j]=-1; M[n+j][N]=1 if j==inc else 0
    for c in range(N):
        p=max(range(c,N),key=lambda r:abs(M[r][c])); M[c],M[p]=M[p],M[c]
        for r in range(N):
            if r!=c and M[r][c]!=0:
                f=M[r][c]/M[c][c]; M[r]=[x-f*y for x,y in zip(M[r],M[c])]
    x=[M[i][N]/M[i][i] for i in range(N)]
    return [c/z**2 for c in x[n:]]   # remove the e^{2ik} from attaching one edge further out
def length(f,k,h=1e-6): return (cmath.phase(f(k+h)/f(k-h)))/(2*h)   # effective length d(arg T)/dk
k0=-math.pi/4; k1=-3*math.pi/4; r2=math.sqrt(2); ok=True
def chk(name,val,want,tol=1e-6):
    global ok
    good=abs(val-want)<tol; ok=ok and good; print(('PASS ' if good else 'FAIL ')+f'{name}: {val:.9f} (want {want:.9f})')
T15=lambda k: csolve(Vb,Eb,['in','out'],0,k)[1]
chk('(15) T at -pi/4', T15(k0), 1); chk('(15) length', length(T15,k0), 1)
Tc=lambda j: (lambda k: csolve(Vc,Ec,['0i','1i','0o','1o'],0,k)[j])
chk('(17) T00 at -pi/4', Tc(2)(k0), -1j/r2); chk('(18) T01 at -pi/4', Tc(3)(k0), -1/r2)
chk('(19) R00', Tc(0)(k0), 0); chk('(19) R01', Tc(1)(k0), 0)
chk('(17) length', length(Tc(2),k0), 2); chk('(18) length', length(Tc(3),k0), 2)
Td=lambda k: csolve(Vd,Ed,['in','out','u1'],0,k)[1]
for kk,nm in ((k0,'-pi/4'),(k1,'-3pi/4')):
    chk(f'(26) filter |T| at {nm}', abs(Td(kk)), 1); chk(f'(26) filter length at {nm}', length(Td,kk), 2)
T27=lambda k: csolve(Ve,Ee,['in','out'],0,k)[1]
chk('(27) |T| at -pi/4', abs(T27(k0)), 1); chk('(27) length at -pi/4', length(T27,k0), 4*(3-2*r2))
chk('(27) |T| at -3pi/4', abs(T27(k1)), 1); chk('(27) length at -3pi/4', length(T27,k1), 4*(3+2*r2))
ok = ok and all(v == npts for v in res.values())
print('ALL PASS' if ok else 'SOME FAILED')
import sys; sys.exit(0 if ok else 1)
