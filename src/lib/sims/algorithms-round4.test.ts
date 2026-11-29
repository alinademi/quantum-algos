import test from 'node:test';
import assert from 'node:assert/strict';
import { c,add,sub,mul,scale,abs,dagger,kron,matMul,RZ,type Matrix } from '../quantum.ts';
import { SWAP,eye,defaults,type Step } from './gate-lab.ts';
import { chebyshevBase,chebyshevCoefficients,chebyshevInverse,inversePolynomial,lab as inverseLab } from './linear-solvers.ts';
import { eulerHistory,historyCondition } from './differential-equations.ts';
import { lab as triangle } from './triangle-finding.ts';
import { lab as graph } from './graph-queries.ts';
import { lab as marks } from './element-distinctness.ts';
import { fitPhase } from './early-ft-qpe.ts';
import { thermalWalk } from './gibbs-sampling.ts';
import { treeTransmission,lab as nand } from './nand-tree.ts';
import { copyEvolution } from './qpca.ts';
import { lab as mc } from './mc-speedup.ts';
import { bracket } from './jones-polynomial.ts';
import { lab as gen } from './quantum-generative.ts';
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),a+' != '+b);
const value=(s:Step,k:string)=>Number(s.rows!.find(r=>r.label===k)!.value);
const label=(s:Step,k:string)=>s.rows!.find(r=>r.label===k)!.value;

test('CKS coefficients from independent cosine quadrature of the source geometric series',()=>{
 for(const a of [.25,.5,.75,1]){
  const b=chebyshevBase(a),M=512,theta=Array.from({length:M},(_,j)=>Math.PI*(j+.5)/M);
  // Evaluate the source via a direct finite sum, not binomial tails.
  const f=theta.map(t=>{const x=Math.cos(t);let acc=0;for(let k=0;k<b;k++)acc+=x*(1-x*x)**k;return acc;});
  for(const d of [1,2,4,8,16,32,64]){
   const actual=chebyshevCoefficients(b,d);
   const expected=actual.map((_,j)=>2/M*f.reduce((s,y,i)=>s+y*Math.cos((2*j+1)*theta[i]),0));
   actual.forEach((x,j)=>close(x,expected[j],1e-10));
   const reversed=(x:number)=>{const p=[1,x];for(let j=2;j<2*expected.length;j++)p.push(2*x*p[j-1]-p[j-2]);return expected.reduce((s,e,j)=>s+e*p[2*j+1],0);};
   for(const x of [a,(a+1)/2,1])close(chebyshevInverse(x,actual),reversed(x),1e-9);
   for(const input of ['+','0','1','+i']){
    const steps=inverseLab.run({a:String(a),d:String(d),input});
    assert.ok(steps[2].state!.every(z=>Number.isFinite(z.re)&&Number.isFinite(z.im)));
   }
  }
 }
 assert.ok(Math.abs(1-.25*chebyshevInverse(.25,chebyshevCoefficients(chebyshevBase(.25),16)))<Math.abs(1-.25*inversePolynomial(.25,16))/10);
});

test('stacked Euler history and its condition number against explicit matrix SVD fixtures',()=>{
 // numpy.linalg.cond on eye(n+1) - diag(fill(1-a/n,n),-1), double precision.
 const expected=[[2.872878215776,5.147661129371,9.477098417517,17.961374512989,34.817097615194],[2.025599635506,3.970064260516,7.641134793894,14.798501901673,28.993133114425],[1,2.43621163074,5.192842090193,10.538879447282,21.113313738514]];
 for(const [i,a] of [.5,1,2].entries())for(const [j,n] of [2,4,8,16,32].entries()){
  const q=1-a/n,h=eulerHistory(a,n),M=Array.from({length:n+1},(_,r)=>Array.from({length:n+1},(_,s)=>r===s?1:r===s+1?-q:0));
  const rhs=M.map(r=>r.reduce((s,x,k)=>s+x*h[k].y,0));rhs.forEach((x,k)=>close(x,+(k===0)));
  close(historyCondition(q,n),expected[i][j],1e-10);
  close(h.reduce((s,x)=>s+x.weight,0),1);
  const norm=h.reduce((s,x)=>s+x.y*x.y,0);
  h.forEach(x=>close(x.weight,x.y*x.y/norm));
 }
});

test('triangle edge reuse and query scales; ideal graph search from explicit phase flips',()=>{
 for(const g of triangle.controls[0].options)for(const n of [10,100,1000,10000]){
  const s=triangle.run({...defaults(triangle),graph:g.value,scaleN:String(n)})[0];
  close(value(s,'Toy edge reads without caching'),30);
  close(value(s,'Toy oracle reads with caching'),10);
  close(value(s,'Scaling example vertices'),n);
  for(const [k,p] of [['Classical n² scale',2],['Grover n^1.5 scale',1.5],['MSS n^1.3 scale',1.3],['Learning graph n^(9/7) scale',9/7],['Le Gall n^1.25 scale',1.25]] as const)close(value(s,k),n**p,5e-6);
 }
 for(const n of [4,6,8])for(const g of ['Path','Complete','Cycle','Two components'])for(const rounds of [0,1,2,3]){
  const neighbors=Array.from({length:n-1},(_,i)=>g==='Complete'||i===0||(g==='Cycle'&&i===n-2));
  let a=neighbors.map(()=>1/Math.sqrt(n-1));
  for(let j=0;j<rounds;j++){a=a.map((x,i)=>neighbors[i]?-x:x);const mean=a.reduce((s,x)=>s+x,0)/a.length;a=a.map(x=>2*mean-x);}
  close(value(graph.run({n:String(n),graph:g,rounds:String(rounds)})[0],'Ideal Grover neighbor success'),a.reduce((s,x,i)=>s+(neighbors[i]?x*x:0),0),5e-6);
 }
 for(const r of [2,3,4,5,6])for(const pattern of ['One pair','Two pairs','All distinct']){
  const s=marks.run({r:String(r),pattern})[0];close(value(s,'New value queries per cached update'),1);
  const [x,y]=label(s,'Example update').split(' → ').map(t=>t.split(', ').map(Number));
  assert.equal(x.filter(i=>!y.includes(i)).length,1);assert.equal(y.filter(i=>!x.includes(i)).length,1);
 }
});

test('multi-power phase fit distinguishes aliases using independently prepared probe states',()=>{
 for(const phi of [.11,.25,.375,.7])for(const k of [1,2,4,8,16]){
  // From RZ acting on |+>, compute <X>, <Y> using coherence.
  const signals=Array.from({length:Math.log2(k)+1},(_,j)=>{const power=2**j,U=RZ(2*Math.PI*power*phi),rho=matMul(U,matMul([[c(.5),c(.5)],[c(.5),c(.5)]],dagger(U)));return {k:power,x:2*rho[0][1].re,y:-2*rho[0][1].im};});
  const fit=fitPhase(signals);close(fit.phase,phi);close(fit.loss,0);
 }
});
test('lazy Metropolis matches an independently powered stochastic matrix',()=>{
 for(const beta of [0,.5,1,2,5])for(const gap of [.25,1,2])for(const n of [0,1,2,4,8,16]){
  const r=Math.exp(-beta*gap)/2,T=[[c(1-r),c(.5)],[c(r),c(.5)]];let M=eye(2);
  for(let j=0;j<n;j++)M=matMul(T,M);
  close(thermalWalk(beta,gap,n),M[1][0].re);
 }
});

test('NAND stationary transmission matches solution of the full attached graph',()=>{
 // Solve (E I - A) x = e_root by pivoted Gaussian elimination, not recursion.
 const resolvent=(bits:number[],E:number)=>{
  const m=2*bits.length-1,dim=m+bits.filter(Boolean).length;
  const A=Array.from({length:dim},(_,i)=>Array.from({length:dim+1},(_,j)=>j===dim?+(i===0):(i===j?E:0)));
  const edge=(i:number,j:number)=>{A[i][j]=A[j][i]=-1;};
  for(let i=1;i<m;i++)edge(i,Math.floor((i-1)/2));
  let index=m;bits.forEach((b,i)=>{if(b)edge(bits.length-1+i,index++);});
  for(let j=0;j<dim;j++){
   let pivot=j;for(let i=j+1;i<dim;i++)if(Math.abs(A[i][j])>Math.abs(A[pivot][j]))pivot=i;
   [A[j],A[pivot]]=[A[pivot],A[j]];const v=A[j][j];assert.ok(Math.abs(v)>1e-12);
   for(let k=j;k<=dim;k++)A[j][k]/=v;
   for(let i=0;i<dim;i++)if(i!==j){const f=A[i][j];for(let k=j;k<=dim;k++)A[i][k]-=f*A[j][k];}
  }
  return A[0][dim];
 };
 for(const d of [2,3,4,5])for(const pattern of ['Alternating','All zero','All one','First half one']){
  const s=nand.run({d:String(d),pattern,energy:'.01'}),bits=label(s[0],'Leaf bits').split('').map(Number);
  for(const E of [.01,.03,.1,.25]){
   const x=resolvent(bits,E);close(treeTransmission(bits,E),(4-E*E)/(4-E*E+x*x));
  }
  const p=treeTransmission(bits,.001),root=value(s.at(-1)!,'Parent bits');assert.ok(Math.abs(p-root)<.001);
 }
});

test('density matrix exponentiation agrees with full partial-SWAP and partial trace',()=>{
 for(const p of [.125,.25,.3,.5,.75])for(const copies of [1,4,16,64]){
  const d=1/copies,source=[[c(p),c(0)],[c(0),c(1-p)]];
  let probe:Matrix=[[c(.5),c(.5)],[c(.5),c(.5)]];
  const U=eye(4).map((r,i)=>r.map((x,j)=>add(scale(x,Math.cos(d)),mul(c(0,-Math.sin(d)),SWAP[i][j]))));
  for(let j=0;j<copies;j++){
   const full=matMul(U,matMul(kron(source,probe),dagger(U)));probe=eye(2).map((r,i)=>r.map((_,k)=>add(full[i][k],full[i+2][k+2])));
  }
  const exact=RZ(2*p-1),ref=matMul(exact,matMul([[c(.5),c(.5)],[c(.5),c(.5)]],dagger(exact)));
  const result=copyEvolution(p,copies);close(result.pop,probe[0][0].re);close(abs(sub(result.off,probe[0][1])),0);
  const diff=probe.map((r,i)=>r.map((x,j)=>sub(x,ref[i][j])));
  close(result.error,Math.sqrt(Math.max(0,matMul(diff,diff)[0][0].re)));
 }
 assert.ok(copyEvolution(.25,64).error<copyEvolution(.25,1).error);
});

test('grid alignment, restricted Born target and fifth-root Jones preset',()=>{
 for(const m of [4,8,16,32,64,128,256]){
  const s=mc.run({a:'0.25',b:'0.75',m:String(m)})[1];close(value(s,'Quantum 81% error radius'),0);assert.match(label(s,'Grid alignment'),/generic means/);
  const generic=mc.run({a:'0',b:'0.5',m:String(m)})[1];assert.ok(value(generic,'Quantum 81% error radius')>0);
 }
 const s=gen.run({...defaults(gen),theta:'60',target:'0.25'}).at(-1)!;
 close(value(s,'Target P(00)'),.75);assert.equal(label(s,'Target P(01), P(10)'),'0, 0');
 const t=c(Math.cos(2*Math.PI/5),Math.sin(2*Math.PI/5));
 // Right-handed trefoil V(t)=t+t^3-t^4 in this crossing convention.
 const t3=mul(t,mul(t,t)),t4=mul(t3,t);close(abs(sub(bracket(3,2*Math.PI/5).jones,sub(add(t,t3),t4))),0);
});

test('two-source squeezed-light interference from independent creation-operator expansion',async()=>{
 const {lab}=await import('./gbs.ts');
 for(const r of [0,.25,.5,1,1.5,2])for(const phase of [0,90,180]){
  const s=lab.run({r:String(r),phase:String(phase)})[0],p=s.distribution!.p;
  close(value(s,'Two-source probability of total count 2'),2*p[0]*p[1],5e-6);
  if(r===0){assert.match(label(s,'Two-source P(1,1) given total 2'),/not defined/);continue;}
  // Transform normalized input creation polynomials x² and y², each /2.
  // For the output normalized Fock basis, x² and y² have norm sqrt(2).
  const q=c(Math.cos(phase*Math.PI/180),Math.sin(phase*Math.PI/180));
  const a=scale(add(c(1),q),Math.SQRT2/4),b=scale(sub(c(1),q),.5);
  close(value(s,'Two-source P(2,0) given total 2'),abs(a)**2,5e-6);
  close(value(s,'Two-source P(1,1) given total 2'),abs(b)**2,5e-6);
  close(value(s,'Two-source P(0,2) given total 2'),abs(a)**2,5e-6);
 }
});
