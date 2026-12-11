"""Exact, reproducible Bernstein certificate, Python 3 + SymPy, no floating point."""
import sympy as s
from math import comb
R=s.sqrt(2); x,y=s.symbols('x y'); q=R-1
def terms(x):
    t=q*x; den=1+t*t
    return den,1-t*t,2*t,(1+R)*(1-t*t+2*t-den)
d,c,p,g=terms(x); e,C,P,G=terms(y)
a=(4+5*R)/16; m=-(1+2*R)/4
t0=(s.Rational(1,4)-m)*d*e; tY=g*G/4
A=(d*e-8*a*R*c*C)/(4*R)
B=(g*e-8*a*R*p*C)/(4*R)
C1=(d*G-8*a*R*c*P)/(4*R)
D=(-g*G+8*a*R*p*P)/(4*R)
expected={
1:[[(0,0),(0,0),(-60,60),(-324,270),(-2376,1728)],
   [(0,0),(-117,90),(-330,249),(36,0),(144,-72)],
   [(-60,60),(-330,249),(-764,552),(48,-24),(288,-192)],
   [(-324,270),(36,0),(48,-24),(0,0),(0,0)],
   [(-2376,1728),(144,-72),(288,-192),(0,0),(0,0)]],
-1:[[(0,0),(0,0),(-60,60),(-324,270),(-2376,1728)],
   [(0,0),(117,-90),(210,-129),(-684,540),(-4896,3528)],
   [(-60,60),(210,-129),(472,-256),(-672,624),(-5184,3840)],
   [(-324,270),(-684,540),(-672,624),(1584,-864),(9792,-6624)],
   [(-2376,1728),(-4896,3528),(-5184,3840),(9792,-6624),(65664,-46080)]]
}
def pair(v):
    w=s.expand(v); a=w.coeff(R,0); b=w.coeff(R,1)
    assert a.is_Rational and b.is_Rational and s.expand(w-a-b*R)==0
    return a,b
def sign(a,b):
    if a>=0 and b>=0: return 0 if a==b==0 else 1
    if a<=0 and b<=0: return -1
    if a>0: return 1 if a*a>2*b*b else -1
    return 1 if 2*b*b>a*a else -1
for v in [1,-1]:
    f=s.Poly(s.expand((t0+v*tY)**2-(A-v*D)**2-(B+v*C1)**2),x,y,extension=R)
    assert f.degree(x)<=4 and f.degree(y)<=4
    table=[]; negatives=[]
    for i in range(5):
        row=[]
        for j in range(5):
            val=s.expand(sum(coef*s.Rational(comb(i,h),comb(4,h))*s.Rational(comb(j,k),comb(4,k))
                       for (h,k),coef in f.terms() if h<=i and k<=j))
            a,b=pair(val*288)
            assert a.is_Integer and b.is_Integer
            row.append((int(a),int(b)))
            if sign(a,b)<0: negatives.append((i,j))
        table.append(row)
    assert table==expected[v]
    assert negatives==([] if v==1 else [(1,1)])
    print('YY eigenvalue',v,'288 times Bernstein coefficient pairs:',table)
# Dominance of the single negative coefficient uses AM-GM, not subdivision.
a,b=expected[-1][0][2]; c,d=expected[-1][1][1]
assert (a,b)==expected[-1][2][0] and sign(3*a+4*c,3*b+4*d)>0
print('50 exact coefficients; nonnegative after analytic grouping; all boundary cases included.')
