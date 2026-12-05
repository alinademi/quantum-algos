"""Reconstruct AGP quant-ph/0504218 Fig.11/12 and enumerate accepted malignant pairs."""
from itertools import combinations
H=(0b1010101,0b1100110,0b1111000)
def syn(x):return sum(((x&h).bit_count()%2)<<i for i,h in enumerate(H))
cor={syn(1<<q):1<<q for q in range(7)}|{0:0}
D=[cor[syn(x)] for x in range(128)]
L=[(x^D[x]).bit_count()%2 for x in range(128)]
def ec(reverse):
    # qubits 0..6 data; blocks 1,2 verified |0>, blocks 3,4 verified |+>
    ops=[]
    def op(t,*q):ops.append((t,q))
    for block in (1,2,3,4):
        plus=block>=3
        for q in range(7):op(4 if (q in (0,1,3))!=plus else 3,7*block+q)
        for row,idle in [([(0,2),(3,5),(1,6)],None),([(0,4),(3,6),(1,5)],2),([(1,2),(3,4),(0,6)],5)]:
            for a,b in row:
                if plus:a,b=b,a
                op(7,7*block+a,7*block+b)
            if idle is not None:op(1,7*block+idle)
    def measure_pair(plus):
        a,b=(3,4) if plus else (1,2)
        for q in range(7):op(7,7*(b if plus else a)+q,7*(a if plus else b)+q)
        for q in range(7):op(5 if plus else 6,7*b+q)
        for q in range(7):op(2,7*a+q)
    for plus in (False,True):measure_pair(plus)
    for plus in ([True,False] if reverse else [False,True]):
        a=3 if plus else 1
        for q in range(7):op(7,q if plus else 7*a+q,7*a+q if plus else q)
    for a in (1,3):
        for q in range(7):op(5 if a==1 else 6,7*a+q)
    assert len(ops)==142
    return ops
def signatures(reverse,sector):
    ops=ec(reverse); out=[]
    for i,(t,qs) in enumerate(ops):
        local=[]
        for k in range(1,1<<len(qs)):
            if t in (3,4) and t!=(3 if sector==0 else 4):continue
            if t in (5,6) and t!=(6 if sector==0 else 5):continue
            e=sum(1<<q for j,q in enumerate(qs) if k>>j&1)
            for typ,qq in ops[i+1:]:
                if typ==7:
                    a,b=qq if sector==0 else qq[::-1]
                    if e>>a&1:e^=1<<b
            data=e&127
            ms=(e>>(21 if sector==0 else 7))&127
            # preserve raw verification parity for combining two faults
            v=(e>>(14 if sector==0 else 28))&127
            local.append((data,ms,syn(v)|((v.bit_count()%2)<<3)))
        out.append((t,tuple(set(local))))
    return out
def run(sector):
    tables=[signatures(i%2,sector) for i in range(4)]
    loc=[(g,t,s) for g in range(2) for t,s in tables[g]]
    for q in range(7):loc.append((4,7,tuple((1<<q if k&1 else 0,1<<q if k&2 else 0,0) for k in (1,2,3))))
    loc.extend((g,t,s) for g in (2,3) for t,s in tables[g])
    assert len(loc)==575
    def bad(g,h,a,b):
        ds=[0,0,0,0,0];ms=[0]*5;vs=[0]*5
        ds[g]^=a[0];ms[g]^=a[1];vs[g]^=a[2]
        ds[h]^=b[0];ms[h]^=b[1];vs[h]^=b[2]
        if any(vs):return False
        p=ds[0]^D[ms[0]];q=ds[1]^D[ms[1]]
        if sector==0:q^=p
        else:p^=q
        p^=ds[4];q^=ms[4]
        p^=ds[2]^D[p^ms[2]]
        q^=ds[3]^D[q^ms[3]]
        return L[p] or L[q]
    malignant=set()
    for i,j in combinations(range(575),2):
        g,t,A=loc[i];h,u,B=loc[j]
        if g==h and g<2:continue
        if any(bad(g,h,a,b) for a in A for b in B):malignant.add((i,j))
    return malignant,loc
if __name__=="__main__":
    A,loc=run(0);B,_=run(1);C=A|B
    matrix=[[0]*i for i in range(1,8)]
    for i,j in C:
        a,b=sorted((loc[i][1],loc[j][1]));matrix[b-1][a-1]+=1
    print("X,Z,union",len(A),len(B),len(C))
    for row in matrix:print(row)
    target=[[64],[624,630],[160,468,96],[160,468,0,96],[192,546,0,288,168],[192,546,288,0,0,168],[2560,5924,1888,1888,2288,2288,13245]]
    assert matrix==target
    print("AGP Eq.31: MATCH")
