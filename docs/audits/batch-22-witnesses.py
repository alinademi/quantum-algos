"""Independent GF(2) replay of the two gross-code ten-fault witnesses (Table 5).
No third-party dependencies. Zero-based data order L,R; absolute order X,L,R,Z.
"""
N = 72
X,L,R,Z = 0,N,2*N,3*N
A = [(3,0),(0,1),(0,2)]
B = [(0,3),(1,0),(2,0)]
def sh(i,p,s=1):
    a,b=divmod(i,6)
    return ((a+s*p[0])%12)*6+(b+s*p[1])%6
xg = {2:(L,A[1]),3:(R,B[1]),4:(R,B[0]),5:(R,B[2]),6:(L,A[0]),7:(L,A[2])}
zg = {1:(R,A[0]),2:(R,A[2]),3:(L,B[0]),4:(L,B[1]),5:(L,B[2]),6:(R,A[1])}
def hx(i): return {sh(i,p) for p in A}|{N+sh(i,p) for p in B}
def hz(i): return {sh(i,p,-1) for p in B}|{N+sh(i,p,-1) for p in A}
def replay(faults,idles,expected,w):
    assert len(faults)+len(idles)==10
    faults=dict(faults)
    v=[0]*(4*N)
    for r in range(1,9):
        gates=[]
        if r in xg:
            g,p=xg[r]; gates.extend((i,g+sh(i,p)) for i in range(N))
        if r in zg:
            g,p=zg[r]; gates.extend((g+sh(i,p,-1),Z+i) for i in range(N))
        assert len({q for gate in gates for q in gate})==2*len(gates)
        for a,b in gates:
            v[b]^=v[a]
        for a,b in gates:
            errors=faults.pop((r,a,b),())
            assert set(errors)<={a,b}
            for q in errors: v[q]^=1
        if r==7: assert not any(v[Z:Z+N]) # Z measurement; X read is unaffected
        if r==8:
            # No CNOT on data in round 8; each listed data idle is a distinct location.
            assert len(set(idles))==len(idles)
            for q in idles:
                assert L<=q<Z
                v[q]^=1
    assert not faults
    data={i for i,val in enumerate(v[L:Z]) if val}
    assert data==set(expected)
    assert all(len(data&hz(i))%2==0 for i in range(N))
    w=set(w)
    assert all(len(w&hx(i))%2==0 for i in range(N))
    assert len(w&data)%2==1
    print('10 legal faults; zero raw and final Z syndrome; X-read unchanged; nontrivial logical X:',sorted(data),'anticommuting Z:',sorted(w))
replay({(r,a,b):(q,) for r,a,b,q in [
    (5,141,225,141),(5,12,168,12),(5,93,249,93),(5,60,144,60),
    (6,145,218,145),(6,162,235,162),(6,169,242,169),(6,191,258,191),
    (6,215,282,215),(6,210,283,210)]},[],
    [6,14,21,30,62,69,73,90,97,119,138,143],
    [0,1,2,5,19,21,36,37,38,41,55,57])
replay({(6,i,L+sh(i,A[0])):(i,L+sh(i,A[0])) for i in [41,42]},
    [L+i for i in [68,72,77,94,118,119,120,134]],
    [37,44,59,60,68,72,77,94,118,119,120,134],
    [0,1,4,5,18,20,36,37,40,41,54,56])
