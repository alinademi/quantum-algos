/* Independent checks against the finite lab menus. Run node docs/audits/batch-21-check.mjs. */
import assert from 'node:assert/strict';
const load=id=>import('../../src/lib/sims/'+id+'.ts');
const count=x=>x.toString(2).split('1').length-1, parity=x=>count(x)%2,
  span=rows=>rows.reduce((s,r)=>[...new Set([...s,...s.map(w=>w^r)])],[0]),
  dot=(a,b)=>parity(a&b), mask=(p,n)=>p.reduce((v,q)=>v|(1<<(n-1-q)),0),
  close=(a,b)=>assert.ok(Math.abs(a-b)<=1e-12*Math.max(1e-100,Math.abs(a),Math.abs(b)),a+' != '+b);
let checked=0;
const check=(s,name,val)=>assert.equal(s.guess.choices[s.guess.answer],val,name);
const css=await load('css-codes');
const expectedCSS={steane:[7,1,3,3,3],hamming15:[15,7,3,3,3],rm15:[15,1,3,7,3],shor:[9,1,3,3,2],'four-two-two':[4,2,2,2,2],'bit-flip':[3,1,1,3,1],'rep-both':[3,-1,null,3,3]};
for(const p of css.pairs){const r=css.cssCode(p.id);assert.deepEqual([p.n,r.k,r.distance,r.d1,r.d2],expectedCSS[p.id]); assert.equal(r.valid,p.id!=='rep-both');checked++;}
check(css,'CSS','Not a code: some Z-type and X-type checks anticommute');
// Complete finite proof: enumerate every binary subspace of length 5 via basis extension.
let spaces=[[new Set([0])]];
for(let i=1;i<=5;i++){const unique=new Map();for(const prev of spaces[i-1])for(let g=1;g<32;g++){if(prev.has(g))continue;const u=new Set([...prev,...[...prev].map(w=>w^g)]);unique.set([...u].sort((a,b)=>a-b).join(','),u);}spaces.push([...unique.values()]);}
assert.deepEqual(spaces.map(x=>x.length),[1,31,155,155,31,1]);let orthPairs=0;const hist=[0,0,0,0,0,0];
for(let r=0;r<=4;r++)for(const U of spaces[r])for(const V of spaces[4-r]){
 if([...U].some(u=>[...V].some(v=>dot(u,v))))continue;orthPairs++;
 let d=6;for(let w=1;w<32;w++)if((!U.has(w)&&[...V].every(v=>!dot(v,w)))||(!V.has(w)&&[...U].every(u=>!dot(u,w))))d=Math.min(d,count(w));hist[d]++;
}
assert.equal(orthPairs,2077);assert.equal(hist.slice(3).reduce((a,b)=>a+b),0);console.log('CSS five-qubit orthogonal pair census',orthPairs,hist);
const sub=await load('subsystem-codes');
for(let m=2;m<=5;m++){
 const P={x00:[[[0,0]],[]],z00:[[],[[0,0]]],xxh:[[[0,0],[0,1]],[]],zzv:[[],[[0,0],[1,0]]],zzh:[[],[[0,0],[0,1]]],zrow:[[],Array.from({length:m},(_,c)=>[0,c])],xcol:[Array.from({length:m},(_,r)=>[r,0]),[]]};
 for(const [id,[xs,zs]] of Object.entries(P)){
  const r=sub.inspect(String(m),id), rp=Array.from({length:m},(_,i)=>xs.filter(t=>t[0]===i).length%2), cp=Array.from({length:m},(_,i)=>zs.filter(t=>t[1]===i).length%2);
  const f=[...cp.slice(0,-1).flatMap((x,i)=>x!==cp[i+1]?['X-type check on columns '+(i+1)+' and '+(i+2)]:[]),...rp.slice(0,-1).flatMap((x,i)=>x!==rp[i+1]?['Z-type check on rows '+(i+1)+' and '+(i+2)]:[])];
  assert.deepEqual(r.flipped,f);assert.equal(r.verdict,f.length?'detected':rp[0]||cp[0]?'logical':'gauge');assert.deepEqual([r.n,r.s,r.g,r.k,r.gaugeCount,r.pairs,r.stabWeight,r.distance,r.errorWeight],[m*m,2*(m-1),(m-1)**2,1,2*m*(m-1),4*(m-1)**2,2*m,m,xs.length+zs.length]);checked++;
 }
}
check(sub,'subsystem','No check flips and the encoded qubit is unchanged');
const surface=await load('surface-code'), xs=[[0,1,3,4],[4,5,7,8],[1,2],[6,7]].map(p=>mask(p,9)), zs=[[1,2,4,5],[3,4,6,7],[0,3],[5,8]].map(p=>mask(p,9));
const X=span(xs),Z=span(zs);assert.equal(X.length*Z.length,256);assert(xs.every(x=>zs.every(z=>!dot(x,z))));
for(let w=1;w<512;w++)if(count(w)<3){assert(xs.some(x=>dot(x,w))||Z.includes(w)); assert(zs.some(z=>dot(z,w))||X.includes(w));}
assert.deepEqual(surface.patch,{n:9,k:1,dx:3,dz:3});
for(const [id,ps] of Object.entries({none:[],center:[4],left:[3],pair:[3,4],row:[3,4,5],column:[1,4,7],xSquare:[0,1,3,4],zSquare:[1,2,4,5],all:[0,1,2,3,4,5,6,7,8]}))for(const t of ['X','Z','Y']){
 const m=mask(ps,9),x=t==='Z'?0:m,z=t==='X'?0:m,xb=xs.map(a=>dot(z,a)),zb=zs.map(a=>dot(x,a)), r=surface.checkError(t,id);
 assert.deepEqual([r.xBits,r.zBits,r.weight,r.error,r.classification],[xb,zb,ps.length,Array.from({length:9},(_,q)=>ps.includes(q)?t:'I').join(''),[...xb,...zb].some(Boolean)?'Detected by a check':X.includes(x)&&Z.includes(z)?'Harmless on the code':'Undetected logical error']);checked++;
}
check(surface,'surface','2');
const th=await load('threshold');
for(const p of [0,10,25,50,75,90,100])for(const d of [1,3,5,7,9]){let num=0n;for(let pat=0;pat<1<<d;pat++)if(count(pat)>d/2)num+=BigInt(p)**BigInt(count(pat))*BigInt(100-p)**BigInt(d-count(pat));let r=th.majorityFailure(d,p);assert.equal(r.numerator*100n**BigInt(d),num*r.denominator);checked++;}
check(th,'threshold','Falls');
const concat=await load('concatenated-codes');
const weights=Array(8).fill(0);
for(let e=0;e<128;e++){let syndrome=0;for(let i=1;i<=7;i++)if(e&(1<<(7-i)))syndrome^=i;const logical=(count(e)+(syndrome?1:0))%2===1;assert.equal(concat.blockFails(e),logical);weights[count(e)]+=Number(logical);}
assert.deepEqual(weights,[0,0,21,7,28,0,7,1]);assert.deepEqual(concat.failCounts,weights);
const f=(p)=>weights.reduce((v,c,w)=>v+c*p**w*(1-p)**(7-w),0);
for(const p of ['0.001','0.01','0.05','0.06','0.07','0.1'])for(let k=0;k<=4;k++){const r=concat.concatenated(p,k);let q=Number(p);for(let j=0;j<k;j++)q=f(q);close(q,r.pk);assert.deepEqual([r.qubits,r.distance,r.minFlips],[7**k,3**k,2**k]);let h=Number(p),need=null;for(let j=0;j<=12;j++){if(h<=1e-12){need=j;break;}h=f(h);}assert.equal(r.need,need);checked++;}
check(concat,'concatenation','4 flips');console.log('Steane failures',weights,'fixed point',concat.fixedPoint());
const ft=await load('fault-tolerance');let failures=[0,0];
const mask7=p=>p.reduce((m,n)=>m|(1<<(7-n)),0), check7=[0b0001111,0b0110011,0b1010101], st7=span(check7);
for(const [i,circ] of ['plain','flag'].entries()){
 const order=circ==='plain'?[4,5,6,7]:[4,0,5,6,0,7];
 for(let slot=0;slot<=order.length;slot++)for(const a of circ==='plain'?['a']:['a','f'])for(const pa of ['X','Y','Z']){
  const remaining=order.slice(slot),z=pa!=='X',x=pa!=='Z', dataZ=a==='a'&&z?mask7(remaining.filter(Boolean)):0;
  const flag=circ==='flag'&&(a==='f'&&z||a==='a'&&z&&remaining.filter(q=>!q).length%2===1);
  const anc=(a==='a'&&x||a==='f'&&x&&remaining.filter(q=>!q).length%2===1);
  const syndrome=[...Array(7)].reduce((s,_,q)=>(dataZ&(1<<(6-q)))?s^(q+1):s,0);
  const hooks=[0,mask7([5,6,7]),mask7([6,7]),mask7([7])],corr=flag?hooks.find(h=>[...Array(7)].reduce((s,_,q)=>h&(1<<(6-q))?s^(q+1):s,0)===syndrome)??(syndrome?mask7([syndrome]):0):syndrome?mask7([syndrome]):0;
  const r=ft.runFault(circ,slot,a,pa), logical=!st7.includes(dataZ^corr);
  assert.deepEqual([r.xErr,r.zErr,r.flagRaised,r.ancFlipped,r.zCorr,r.residualZ,r.verdict],[0,dataZ,flag,anc,corr,dataZ^corr,logical?'Logical error':'Corrected']);failures[i]+=Number(logical);checked++;
 }
}
assert.deepEqual(failures,[2,0]);check(ft,'fault tolerance','Yes');
const tv=await load('transversal-gates');
// Independently construct code kets by projecting computational |0...0> onto signed +1 stabilizers.
// Real/im complex arithmetic here uses separate typed arrays and direct tensor multiplication.
function applyPauli(v, str){const n=str.length,N=2**n,w=new Float64Array(2*N);for(let j=0;j<N;j++){let k=j,ph=0;for(let q=0;q<n;q++){const b=1<<(n-1-q),p=str[q];if(p==='X'||p==='Y')k^=b;if(p==='Z'||p==='Y')ph+=(j&b)?2:0;if(p==='Y')ph++;}const c=[1,0,-1,0][ph%4],s=[0,1,0,-1][ph%4];w[2*k]=c*v[2*j]-s*v[2*j+1];w[2*k+1]=s*v[2*j]+c*v[2*j+1];}return w;}
const q=Math.SQRT1_2,cm=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const gate={X:[[0,0],[1,0],[1,0],[0,0]],Z:[[1,0],[0,0],[0,0],[-1,0]],H:[[q,0],[q,0],[q,0],[-q,0]],S:[[1,0],[0,0],[0,0],[0,1]],Sdg:[[1,0],[0,0],[0,0],[0,-1]],F:[[q,0],[q,0],[0,q],[0,-q]],Fdg:[[q,0],[0,-q],[q,0],[0,q]],T:[[1,0],[0,0],[0,0],[q,q]],Tdg:[[1,0],[0,0],[0,0],[q,-q]]};
function tensor(v,n,g){let w=v.slice();for(let b=1;b<2**n;b*=2)for(let k=0;k<2**n;k++)if(!(k&b)){const a=[w[2*k],w[2*k+1]],c=[w[2*(k+b)],w[2*(k+b)+1]],u=cm(g[0],a),t=cm(g[1],c),s=cm(g[2],a),z=cm(g[3],c);w[2*k]=u[0]+t[0];w[2*k+1]=u[1]+t[1];w[2*(k+b)]=s[0]+z[0];w[2*(k+b)+1]=s[1]+z[1];}return w;}
function inner(a,b){let x=0,y=0;for(let k=0;k<a.length;k+=2){x+=a[k]*b[k]+a[k+1]*b[k+1];y+=a[k]*b[k+1]-a[k+1]*b[k];}return [x,y];}
for(const c of ['five','steane','rm15']){
 let {n,gens,logicalX}=tv.codeInfo[c];let v=new Float64Array(2*2**n);v[0]=1;
 for(const g of gens){const w=applyPauli(v,g);v=v.map((a,i)=>a+w[i]);}let norm=Math.sqrt(inner(v,v)[0]);v=v.map(z=>z/norm);let w=applyPauli(v,logicalX);assert.ok(Math.abs(inner(v,w)[0])<1e-12);
 for(const [id,g] of Object.entries(gate)){const b=[tensor(v,n,g),tensor(w,n,g)],a=[v,w],r=tv.transversal(c,id);const actualMat=a.map(i=>b.map(j=>inner(i,j))); const e=r.m; const entry=(x)=>Array.isArray(x)?x:[x.re,x.im]; let anchor=null; for(let i=0;i<2;i++)for(let j=0;j<2;j++){const z=entry(e[i][j]),v=actualMat[i][j];if(Math.hypot(...z)>1e-8&&Math.hypot(...v)>1e-8&&!anchor){const rat=cm(v,[z[0],-z[1]]); const a=Math.hypot(...rat);anchor=rat.map(x=>x/a);}} if(anchor)for(let i=0;i<2;i++)for(let j=0;j<2;j++){const z=cm(entry(e[i][j]),anchor),v=actualMat[i][j];assert.ok(Math.hypot(z[0]-v[0],z[1]-v[1])<2e-9,c+':'+id+' projected matrix');} const leak=b.map(v=>1-a.reduce((s,w)=>{const [x,y]=inner(w,v);return s+x*x+y*y;},0));assert(leak.every((l,i)=>Math.abs(l-r.leakage[i])<2e-9));assert.equal(r.preserved,leak.every(l=>l<1e-9));checked++;}
}
check(tv,'transversal','The state leaves the code space');
const lattice=await load('lattice-surgery');
for(const kind of ['X','Z'])for(const input of ['00','++','0+','+0'])for(const joint of [1,-1]){
 const det=input.split('').every(c=>c===(kind==='X'?'+':'0')),chance=det?(joint===1?1:0):0.5,followed=chance===0?1:joint,r=lattice.surgery(kind,input,joint);
 assert.deepEqual([r.chance,r.followed,r.dataQubits,r.mergedChecks,r.logicalMerged,r.newMeasured,r.newOther,r.checksBack,r.distance,r.productHolds],[chance,followed,21,20,1,4,2,16,3,true]);
 const name=kind==='X'?'X̄_A X̄_B':'Z̄_A Z̄_B',other=kind==='X'?'Z̄_A Z̄_B':'X̄_A X̄_B';
 assert.equal(r.after[name],followed);assert.equal(r.after[other],input.split('').every(c=>c===(kind==='X'?'0':'+'))?1:0);
 // Independent observer extension: per-patch expectations and joint/check counts.
 const j=kind==='X'?'X̄':'Z̄',k=kind==='X'?'Z̄':'X̄',own=kind==='X'?'+':'0';
 const bothOpp=input.split('').every(x=>x!==own),[a,b]=input.split('').map(x=>x===own);
 const after=[a||b?a?1:followed:0,a||b?b?1:followed:0];
 const exp={[j+'_A']:after[0],[j+'_B']:after[1],[k+'_A']:0,[k+'_B']:0,[name]:followed,[other]:Number(bothOpp)};
 for(const key of Object.keys(exp))assert.equal(r.after[key],exp[key]);
 assert.deepEqual([r.randomChecks,r.otherRandom,r.seamRandom,r.mergedLogical,r.before[name],r.during[name]],[det?3:4,0,3,Number(bothOpp),Number(det),followed]);checked++;
}
// All logical CNOT branches and all computational basis columns; unnormalized factor 1/sqrt(8).
for(let m1=0;m1<2;m1++)for(let m2=0;m2<2;m2++)for(let m3=0;m3<2;m3++)for(let c=0;c<2;c++)for(let t=0;t<2;t++){const a=c^m1,fl=a^m3;assert.equal((t^fl)^(m1^m3),t^c);assert.equal(((m2*fl)^(m2*c))&1,m2*(m1^m3));}
check(lattice,'lattice','An entangled pair: X̄X̄ is fixed by the outcome, Z̄Z̄ stays +1, and each qubit alone is random');
const ms=await load('magic-states'),even=Array(16).fill(0),odd=Array(16).fill(0);
for(let u=0;u<32768;u++){let syn=0;for(let j=1;j<16;j++)if(u&(1<<(j-1)))syn^=j;if(syn===0)(parity(u)?odd:even)[count(u)]++;}
assert.equal(odd[3],35);assert.deepEqual(even,ms.evenWords);assert.deepEqual(odd,ms.oddWords);const s=(hist,p)=>hist.reduce((v,m,k)=>v+m*p**k*(1-p)**(15-k),0);
for(const e of ['0.001','0.01','0.05','0.1','0.14','0.145','0.2'])for(let k=0;k<=3;k++){const r=ms.distill(e,k);let a=Number(e),cost=1,last=null;for(let j=0;j<k;j++){last=s(even,a)+s(odd,a);cost*=15/last;a=s(odd,a)/last;}close(r.err,a);close(r.cost,cost);assert.equal(r.lastAccept===null,last===null);if(last!==null)close(r.lastAccept,last);close(r.infidelity,a*576/625);checked++;}
check(ms,'magic','About 0.003% (a few times 10⁻⁵)');console.log('15-bit even/odd enumerator',even,odd,'fixed point',ms.fixedPoint());
const cc=await load('color-codes');
for(const d of [3,5,7]){
 const b=cc.build(d),n=(3*d*d+1)/4,fs=b.faces.map(f=>f.reduce((x,j)=>x|(1n<<BigInt(j)),0n));assert.equal(n,b.n);assert(fs.every(a=>fs.every(z=>count(a&z)%2===0)));let words=[0n];for(const f of fs)words=words.concat(words.map(w=>w^f));assert.equal(new Set(words).size,2**fs.length);assert.equal(n-2*fs.length,1);
 assert(b.faces.every((f,i)=>b.faces.every((g,j)=>i===j||!f.some(v=>g.includes(v))||b.colors[i]!==b.colors[j]))); assert(b.perQubit.every(v=>v>=1&&v<=3)); assert.equal(b.perQubit.filter(v=>v===1).length,3); assert(b.faces.every(f=>f.filter(v=>v%2===0).length*2===f.length)); const all=(1n<<BigInt(n))-1n;let actual=n;for(const w of words) actual=Math.min(actual,count(w^all));assert.equal(actual,d);assert.equal(b.distance,d);
 for(const g of ['H','S','SS','T']){const r=cc.transversal(d,g);if(g==='H'){assert.equal(r.logical,'H');assert.deepEqual(r.leak,[0,0]);checked++;continue;}let hist=[Array(8).fill(0),Array(8).fill(0)];const evenMask=Array.from({length:n},(_,i)=>i).filter(i=>i%2===0).reduce((s,i)=>s|(1n<<BigInt(i)),0n);for(const w of words)for(let j=0;j<2;j++){const z=j?w^all:w,ph=g==='S'?2*count(z):g==='T'?count(z):2*(count(z&evenMask)-count(z&(all^evenMask)));hist[j][(ph%8+8)%8]++;}let leaks=hist.map(h=>{const re=h.reduce((s,c,i)=>s+c*Math.cos(i*Math.PI/4),0)/words.length,im=h.reduce((s,c,i)=>s+c*Math.sin(i*Math.PI/4),0)/words.length;return 1-re*re-im*im;});assert(leaks.every((l,i)=>Math.abs(l-r.leak[i])<1e-9));assert.equal(r.preserved,leaks.every(l=>l<1e-9));if(g==='SS')assert.equal(r.logical,'S');checked++;}
 console.log('Color code',d,n,fs.length,'span',words.length,'distance',actual);
}
check(cc,'color','No: the hexagons (weight 6) break it, and S on one sublattice with S† on the other is needed');
console.log('Passed',checked,'numeric menu rows, 128 decoder patterns, 32768 Hamming words, 2077 CSS pairs, 32 CNOT basis/branch pairs; all 10 Guess keys');
