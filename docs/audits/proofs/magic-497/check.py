"""Exact finite cross-checks of the algebra in README.md; no external dependencies."""
from collections import Counter
from fractions import Fraction as F
from itertools import product
from math import sqrt, log2, cos, pi

# Z[sqrt(2)]; exact pair arithmetic.
def add(a,b): return (a[0]+b[0],a[1]+b[1])
def mul(a,b): return (a[0]*b[0]+2*a[1]*b[1],a[0]*b[1]+a[1]*b[0])
def scale(a,k): return (a[0]*k,a[1]*k)
def wheel(c,rim):
    return {tuple(sorted((a,b))) for a,b in
            list(zip(rim,rim[1:]+rim[:1]))+[(c,j) for j in rim]}
g1=wheel(6,[1,2,3,4,5])
g2=wheel(3,[1,2,4,5,6])
def phase(g,word): return (-1)**sum(word[a-1]*word[b-1] for a,b in g)
for word in product((0,1),repeat=6):
    w=sum(word)
    v=(0,0)
    for a,k in [((-16,12),w==0),((96,-68),w==6),((10,-7),w%2==0),
                ((-14,10),w%2==1),((7,-5),(-1)**(w*(w+1)//2)),
                ((10,-7),(w%2)*(phase(g1,word)+phase(g2,word)))]:
        v=add(v,scale(a,k))
    target=(1,0)
    for _ in range(w): target=mul(target,(-1,1))
    assert v==target, (word,v,target)
    if w%2: assert phase(g1,word)+phase(g2,word)==({1:2,3:0,5:-2}[w])
print("BSS Eq.11: 64 exact amplitudes, 32 odd-string phase checks")

# Signed Pauli product i^k X^a Z^b, Y = iXZ.
def enc(s):
    a=sum(1<<i for i,c in enumerate(s) if c in "XY")
    b=sum(1<<i for i,c in enumerate(s) if c in "ZY")
    return a,b,s.count("Y")%4
def pmul(a,b):
    x,z,k=a; u,v,l=b
    return x^u,z^v,(k+l+2*((z&u).bit_count()%2))%4
def weight_sign(a):
    x,z,k=a
    phase=(k-(x&z).bit_count())%4
    assert phase%2==0
    return (x|z).bit_count(),1 if phase==0 else -1
gs=[enc(s) for s in ("XZZXI","IXZZX","XIXZZ","ZXIXZ")]
group=[]
for bits in product((0,1),repeat=4):
    a=(0,0,0)
    for b,g in zip(bits,gs):
        if b: a=pmul(a,g)
    group.append(a)
assert len(set(group))==16
assert Counter(map(weight_sign,group))=={(0,1):1,(4,1):15}
for p in "XYZ":
    assert Counter(weight_sign(pmul(enc(p*5),g)) for g in group)=={(5,1):6,(3,-1):10}
print("Five-qubit projector and three logical coset enumerators: exact")

# All 2^15 error patterns; independent enumerator parity.
words=[b for b in range(1<<15) if all(((b&sum(1<<(x-1) for x in range(1,16) if x&(1<<j))).bit_count()%2)==0 for j in range(4))]
even=Counter(b.bit_count() for b in words if b.bit_count()%2==0)
odd=Counter(b.bit_count() for b in words if b.bit_count()%2==1)
assert len(words)==2048
# Exact rational grid of input error and direct error-pattern probabilities.
for e in [F(0),F(1,10),F(14,100),F(145,1000),F(1,2)]:
    r=1-2*e
    prob=lambda c: sum(m*e**w*(1-e)**(15-w) for w,m in c.items())
    pe,po=prob(even),prob(odd)
    assert pe+po==(1+15*r**8)/16
    assert (pe-po)/(pe+po)==(r**15+15*r**7)/(1+15*r**8)
def recurrence(r): return (r**15+15*r**7)/(1+15*r**8)-r
l,h=F(1,2),F(9,10)
for _ in range(60):
    mid=(l+h)/2
    if recurrence(mid)>0: h=mid
    else: l=mid
eth=float((1-(l+h)/2)/2)
assert .141<eth<.142
print("15-qubit: 32,768 error patterns, 2048 accepted; exact rational probabilities at five inputs; threshold",eth)
print("T-axis error threshold",(1-sqrt(3/7))/2,"H-axis hull error",(1-1/sqrt(2))/2)
print("exponents",log2(7)/6,-2*log2(cos(pi/8)))
