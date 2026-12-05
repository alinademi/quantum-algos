"""Reconstruct Bacon–Shor Fig.5.11 and signature groups.
Default: gate-only; --contracted: add explicit reconstructed memory slots;
--full: add prep/readout. The idle-equivalence model is not uniquely specified
by the printed figure; see the proof report for inverse reconstruction and caveat."""
from collections import Counter
from itertools import product
def ec(reverse, idle=False):
    # data q=5*r+c, ancilla |0> on columns and |+> on rows; verifier q=75..84
    ops=[]
    def op(t,*qs):ops.append((t,qs))
    for plus in (False,True):
        for j in range(5):
            q=[(50+5*j+i if plus else 25+5*i+j) for i in range(5)]
            v=75+5*plus+j
            # Figure 5.11(b) cat, reverse for (a)
            for i in range(5):op(3 if (i==2)==plus else 2,q[i])
            op(2 if plus else 3,v)
            for k,(a,b) in enumerate([(2,1),(2,3),(1,0),(3,4),(0,5),(4,5)]):
                aa,bb=(q+[v])[a],(q+[v])[b]
                if not plus:aa,bb=bb,aa
                op(6,aa,bb)
                # Explicit equivalent idle slots: two on wires 1,2 after gate 3;
                # four on 0,1,2,3 after gate 5, zero-based gate numbering.
                if idle:
                    for wire in {3:[1,2],5:[0,1,2,3]}.get(k,[]):op(1,q[wire])
            op(5 if plus else 4,v)
    for plus in ([True,False] if reverse else [False,True]):
        for i in range(25):op(6,i if plus else 25+i,50+i if plus else i)
    for i in range(25):op(4,25+i)
    for i in range(25):op(5,50+i)
    assert len(ops)==(290 if idle else 230)
    return ops
def par(x,sector):
    p=0
    for i in range(25):
        if x>>i&1:p^=1<<(i%5 if sector==0 else i//5)
    return p
def signatures(ops,sector):
    out=[]
    for i,(t,qs) in enumerate(ops):
        local=[]
        for k in range(1,1<<len(qs)):
            if t in (2,3) and t!=(2 if sector==0 else 3):continue
            if t in (4,5) and t!=(5 if sector==0 else 4):continue
            e=sum(1<<q for j,q in enumerate(qs) if k>>j&1)
            for typ,qq in ops[i+1:]:
                if typ==6:
                    a,b=qq if sector==0 else qq[::-1]
                    if e>>a&1:e^=1<<b
            data=par(e,sector)
            ms=par(e>>(50 if sector==0 else 25),sector)
            ver=(e>>(80 if sector==0 else 75))&31
            local.append(data|(ms<<5)|(ver<<10))
        out.append(tuple(sorted(set(local))))
    return out
def groups(idle=False,full=False):
    groups=Counter()
    for g in range(4):
        ops=ec(g%2,idle)
        X=signatures(ops,0);Z=signatures(ops,1)
        for (t,_),x,z in zip(ops,X,Z):
            if full or t in ((1,6) if idle else (6,)):groups[(g,t,x,z)]+=1
    for i in range(25):
        groups[(4,6,tuple(sorted(((1<<i%5),1<<(5+i%5),(1<<i%5)|(1<<(5+i%5))))),tuple(sorted(((1<<i//5),1<<(5+i//5),(1<<i//5)|(1<<(5+i//5))))))]+=1
    return groups
if __name__=='__main__':
    import sys
    full="--full" in sys.argv
    idle=full or "--contracted" in sys.argv
    G=groups(idle,full)
    assert sum(G.values())==(1185 if full else 705 if idle else 465)
    print(len(G))
    for (g,t,x,z),m in G.items():print(g,t,m,len(x),*x,len(z),*z)
