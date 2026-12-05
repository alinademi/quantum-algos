"""Independent finite checks supporting the arbitrary-size color-code proofs."""
from collections import Counter,defaultdict
from itertools import combinations,permutations,product
def rank(rows):
    piv={}
    for x in rows:
        while x:
            p=x.bit_length()-1
            if p in piv:x^=piv[p]
            else:piv[p]=x;break
    return len(piv)
def patch(m):
    C=[(r,c) for r in range(3*m+1) for c in range(r+1) if (r+c)%3==2]
    V=[(r,c) for r in range(3*m+1) for c in range(r+1) if (r+c)%3!=2]
    I={v:i for i,v in enumerate(V)}
    H=[sum(1<<I[(r+dr,c+dc)] for dr,dc in [(-1,-1),(-1,0),(0,-1),(0,1),(1,0),(1,1)] if (r+dr,c+dc) in I) for r,c in C]
    assert len(V)==1+3*m*(m+1) and len(H)==(len(V)-1)//2
    assert all(h.bit_count() in (4,6) for h in H)
    assert all((h&g).bit_count()%2==0 for h in H for g in H)
    assert rank(H)==len(H)
    for color in range(3):
        side=lambda r,c: (c==0,r==3*m,r==c)[color]
        assert {v for v in V if not side(*v)}=={v for v in V if any((H[j]>>I[v])&1 for j,(r,c) in enumerate(C) if r%3==color)}
    B=sum(1<<I[v] for v in V if v[0]==3*m)
    assert B.bit_count()==2*m+1 and all((B&h).bit_count()%2==0 for h in H)
for m in range(1,15):patch(m)
print("2D coordinates rank/orthogonality/boundary PASS m=1..14")
for m in range(1,4):
    for bits in product((0,1),repeat=6*m):
        a=bits[:m];b=(0,)+bits[m:2*m-1];c=bits[2*m-1:3*m-1];d=bits[3*m-1:4*m-1];e=bits[4*m-1:5*m];f=bits[5*m:]
        if any((b[j]+a[j]+(d[j-1] if j else 0)+c[j]+e[j]+f[j])%2 or (c[j]+d[j]+f[j]+e[j+1])%2 for j in range(m)):continue
        u=[d[j]^e[j+1] for j in range(m)]
        w=sum(bits);t=2*sum(u[:-1])+u[-1]
        assert w%2==u[-1] and (w==0 or w>=t+2)
print("2D strip exhaustive PASS m=1..3")
S=((1,1,1),(1,-1,-1),(-1,1,-1),(-1,-1,1))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cols(v):return sum(v)%4 if isinstance(v,tuple) else v
def bcc(n):
    b=(4*(n-1),1,2,3)
    def inside(v):return all(dot(s,v)<=t for s,t in zip(S,b))
    def add(*vs):return tuple(map(sum,zip(*vs)))
    axes=((1,0,0),(0,1,0),(0,0,1))
    Ts=set()
    for v in product(range(-4*n-4,4*n+5,2),repeat=3):
        if not inside(v):continue
        for a,g,c in permutations(axes):
            for s in (-1,1):
                t=frozenset((v,add(v,a,a),add(v,a,tuple(s*x for x in g),c),add(v,a,tuple(s*x for x in g),tuple(-x for x in c))))
                if all(inside(w) for w in t):Ts.add(t)
    assert all(len(set(map(cols,t)))==4 for t in Ts)
    triangles=Counter(frozenset(f) for t in Ts for f in combinations(t,3))
    assert set(triangles.values())<=set((1,2))
    boundary=[f for f,k in triangles.items() if k==1]
    edge_colors=defaultdict(set);vertex_colors=defaultdict(set)
    capped=set(Ts)
    for f in boundary:
        c,=set(range(4))-set(map(cols,f))
        capped.add(f|{c})
        for e in combinations(f,2):edge_colors[frozenset(e)].add(c)
        for v in f:vertex_colors[v].add(c)
    for e,C in edge_colors.items():
        assert len(C)<=2
        if len(C)==2:capped.add(e|C)
    for v,C in vertex_colors.items():
        assert len(C)<=3
        if len(C)==3:capped.add(frozenset({v}|C))
    assert all(len(t)==4 and len(set(map(cols,t)))==4 for t in capped)
    tri=Counter(frozenset(f) for t in capped for f in combinations(t,3))
    assert all(k==(1 if all(isinstance(v,int) for v in f) else 2) for f,k in tri.items())
    E=defaultdict(int);V=defaultdict(int)
    for i,t in enumerate(capped):
        for e in combinations(t,2):
            if not all(isinstance(v,int) for v in e):E[frozenset(e)]|=1<<i
        for v in t:
            if not isinstance(v,int):V[v]|=1<<i
    N=len(capped);r0=rank(V.values());r1=rank(E.values())
    print(f"BCC n={n} N={N} ranks={r0},{r1} weights={dict(Counter(x.bit_count() for x in E.values()))}")
    assert N==1+4*n+6*n*n+4*n**3
    assert r0+r1==N-1
    assert {x.bit_count() for x in E.values()}<={4,6}
    assert all(not((x&y).bit_count()%2) for x in V.values() for y in E.values())
for n in range(1,6):bcc(n)
print("BCC finite local star representatives PASS n=1..5")

# Independent incidence isomorphism of coordinates to the three simulator face lists.
# Joint color refinement with complete individualization search; no external libraries.
import ast,re
from pathlib import Path
sim=Path(__file__).resolve().parents[2]/"src/lib/sims/color-codes.ts"
data=re.findall(r"faces: (\[\[.*?\]\]),\s*colors:",sim.read_text())
def graph(faces,n):
    adj=[set() for _ in range(n+len(faces))]
    for i,f in enumerate(faces,n):
        for q in f:adj[i].add(q);adj[q].add(i)
    return adj,[0]*n+[1]*len(faces)
def iso(A,B,ca,cb):
    def sig(G,C):return [(C[i],tuple(sorted(C[j] for j in ns))) for i,ns in enumerate(G)]
    while True:
        sa,sb=sig(A,ca),sig(B,cb)
        palette={s:i for i,s in enumerate(sorted(set(sa+sb)))}
        da,db=[palette[s] for s in sa],[palette[s] for s in sb]
        if Counter(da)!=Counter(db):return False
        if len(set(da))==len(set(ca)):ca,cb=da,db;break
        ca,cb=da,db
    counts=Counter(ca)
    if all(n==1 for n in counts.values()):
        mp={i:cb.index(c) for i,c in enumerate(ca)}
        return all({mp[j] for j in ns}==B[mp[i]] for i,ns in enumerate(A))
    cl=min((x for x in counts if counts[x]>1),key=counts.get)
    i=ca.index(cl);new=max(ca)+1
    for j,c in enumerate(cb):
        if c!=cl:continue
        aa=ca.copy();bb=cb.copy();aa[i]=bb[j]=new
        if iso(A,B,aa,bb):return True
    return False
for m,s in enumerate(data,1):
    V=[(r,c) for r in range(3*m+1) for c in range(r+1) if (r+c)%3!=2];I={v:i for i,v in enumerate(V)}
    H=[[I[(r+dr,c+dc)] for dr,dc in [(-1,-1),(-1,0),(0,-1),(0,1),(1,0),(1,1)] if (r+dr,c+dc) in I] for r in range(3*m+1) for c in range(r+1) if (r+c)%3==2]
    A,ca=graph(H,len(V));B,cb=graph(ast.literal_eval(s),len(V))
    assert len(A)==len(B) and iso(A,B,ca,cb)
    print(f"2D simulator incidence isomorphism PASS d={2*m+1}")
assert len(data)==3

# Surgery coordinate identities: every site supplies the exact unit spatial edge
# in each CSS sector and deformation checks have the stated supports.
def rect(h,c0,c1):
    R=defaultdict(dict)
    for i in range(h+1):
        for j in range(c0,c1+1):
            f=frozenset((r,c) for r,c in ((i-1,j-1),(i-1,j),(i,j-1),(i,j)) if 0<=r<h and c0<=c<c1)
            typ=(i+j)%2 # 0=X, 1=Z
            if len(f)==4 or len(f)==2 and ((typ==0 and i in (0,h)) or (typ==1 and j in (c0,c1))):R[typ][i,j]=f
    index={(r,c):i for i,(r,c) in enumerate(product(range(h),range(c0,c1)))}
    for t in (0,1):
        H=[sum(1<<index[q] for q in f) for f in R[t].values()]
        assert rank(H)==len(H)
        for q in index:
            inc=[p for p,f in R[t].items() if q in f]
            axis=1-t
            assert len(inc) in (1,2)
            if len(inc)==2:assert abs(inc[0][axis]-inc[1][axis])==1
            else:
                coord=inc[0][axis]
                assert coord in ((c0+1,c1-1) if t==0 else (1,h-1))
    assert len(R[0])+len(R[1])==len(index)-1
    assert all(len(a&b)%2==0 for a in R[0].values() for b in R[1].values())
    return R
for d in range(3,16,2):
    a,b,m=rect(d,0,d),rect(d,d+1,2*d+1),rect(d,0,2*d+1)
    old=[a[t]|b[t] for t in (0,1)]
    assert old[0].keys()<=m[0].keys() and old[1].keys()==m[1].keys()
    assert all(m[0][p]==f for p,f in old[0].items())
    assert all(m[1][p]-f<=frozenset((r,d) for r in range(d)) and f<=m[1][p] for p,f in old[1].items())
    new=[f for p,f in m[0].items() if p not in old[0]]
    assert len(new)==d+1
    assert set().union(*(set(f) for f in new))
    product_support=set()
    for f in new:product_support.symmetric_difference_update(f)
    assert product_support=={(r,c) for r in range(d) for c in (d-1,d+1)}
print("Surgery geometry and ranks PASS d=3,5,...,15")
