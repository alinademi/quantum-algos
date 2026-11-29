import test from 'node:test';
import assert from 'node:assert/strict';
import { checkLabs,close,state,value } from './gate-lab-checks.ts';
import { c,add,scale,mul,expi,abs2,normalize,probs } from '../quantum.ts';
import { bracket } from './jones-polynomial.ts';
const {run,last}=await checkLabs(['iterative-qpe','jones-polynomial','lattice-gauge','lcu','linear-solvers','markov-speedup','non-abelian-hsp','order-finding']);

// Build the full inverse Fourier distribution by summing amplitudes, then marginalize
// each low-bit prefix. Neither feedback recurrence nor phaseOdds is used.
test('iterative feedback gives all low-bit marginals of independent register QPE',()=>{
 for(const n of [2,3,4,5])for(const phi of [0,.25,.375,.7,.95]){
  const M=2**n,p=Array.from({length:M},(_,y)=>{
   let re=0,im=0;for(let k=0;k<M;k++){const a=2*Math.PI*k*(phi-y/M);re+=Math.cos(a)/M;im+=Math.sin(a)/M;}
   return re*re+im*im;
  });
  run('iterative-qpe',{n:String(n),phi:String(phi)}).forEach((s,r)=>{
   const K=2**(r+1),expected=Array(K).fill(0);p.forEach((x,j)=>expected[j%K]+=x);
   s.distribution!.p.forEach((x,j)=>close(x,expected[j]));
   assert.equal(s.distribution!.labels[0],'0'.repeat(r+1));
  });
 }
});

// Enumerate all 2^n smoothings using endpoint connectivity instead of multiplying
// the two basis coefficients. Each connected closed loop contributes delta.
test('Jones bracket agrees with explicit smoothing and trace-closure enumeration',()=>{
 for(const n of [1,2,3,4,5])for(const angle of [0,15,30,45,60,90]){
  const phi=angle*Math.PI/180,delta=-2*Math.cos(2*phi);let ref=c(0);
  for(let mask=0;mask<2**n;mask++){
   const parent=Array.from({length:2*(n+1)},(_,i)=>i);
   const find=(i:number):number=>parent[i]===i?i:find(parent[i]);
   const join=(a:number,b:number)=>{parent[find(a)]=find(b);};
   let caps=0;
   for(let j=0;j<n;j++){
    const a=2*j,b=2*j+2;
    if((mask>>j)&1){caps++;join(a,a+1);join(b,b+1);}
    else {join(a,b);join(a+1,b+1);}
   }
   join(0,2*n);join(1,2*n+1);
   const loops=new Set(parent.map((_,i)=>find(i))).size;
   ref=add(ref,scale(expi(phi*(n-2*caps)),delta**(loops-1)));
  }
  const r=bracket(n,phi),jones=mul(ref,scale(expi(-3*n*phi),(-1)**n));
  close(r.b.re,ref.re);close(r.b.im,ref.im);close(r.jones.re,jones.re);close(r.jones.im,jones.im);
 }
});

// Pauli action is a bit permutation. Evaluate the first column of the exponential
// by its power series (with independently computed diagonal parity constraints).
test('gauge-sector evolution agrees with the permutation exponential and parity projection',()=>{
 for(const term of ['X⊗X⊗X','X⊗I⊗I'])for(const t of [0,.5,1,Math.PI/2]){
  const mask=term==='X⊗X⊗X'?7:4,ref=Array.from({length:8},()=>c(0));let coeff=c(1),i=0;
  for(let k=0;k<35;k++){ref[i]=add(ref[i],coeff);i^=mask;coeff=mul(coeff,c(0,-t/(k+1)));}
  const step=last('lattice-gauge',{term,time:String(t)});state(step.state!,ref);
  const physical=ref.reduce((sum,z,i)=>(((i>>2)&1)===((i>>1)&1)&&((i>>1)&1)===(i&1))?sum+abs2(z):sum,0);
  close(value(step,'Probability in physical sector'),physical,1e-6);
 }
});

// Test the accepted vector and success probability by direct 2x2 weighted sum,
// including the exactly zero branch (minus input with equal weights).
const input=(name:string)=>name==='0'?[c(1),c(0)]:name==='1'?[c(0),c(1)]:[c(1/Math.SQRT2),name==='+'?c(1/Math.SQRT2):name==='−'?c(-1/Math.SQRT2):c(0,1/Math.SQRT2)];
test('LCU accepted branch is the actual weighted matrix-vector action',()=>{
 for(const p of [0,.25,.5,.75,1])for(const name of ['0','1','+','−','+i']){
  const a=input(name),r=a.map((z,j)=>add(scale(z,1-p),scale(a[1-j],p))),prob=r.reduce((s,z)=>s+abs2(z),0);
  const steps=run('lcu',{p:String(p),input:name});
  close(steps.find(s=>s.title==='Measure helper')!.distribution!.p[0],prob);
  const accepted=steps.find(s=>s.title==='Accepted target');
  if(prob<1e-24){assert.equal(accepted,undefined);continue;}
  assert.ok(accepted);close(accepted.condition!.p,prob);state(accepted.state!,normalize(r));
 }
});

// Independent recurrence of successive Neumann correction vectors, not the closed
// scalar expression from inversePolynomial. Verify both solution vectors and residual.
test('inverse solver agrees with truncated matrix-series corrections',()=>{
 for(const a of [.25,.5,.75,1])for(const d of [1,2,4,8,16])for(const name of ['+','0','1','+i']){
  const b=input(name),x=normalize([scale(b[0],1/a),b[1]]);
  let term=[scale(b[0],a),b[1]],raw=[c(0),c(0)];
  for(let k=0;k<d;k++){raw=raw.map((z,j)=>add(z,term[j]));term=[scale(term[0],1-a*a),c(0)];}
  const y=normalize(raw),steps=run('linear-solvers',{a:String(a),d:String(d),input:name});
  state(steps[0].state!,x);state(steps[1].state!,y);
  let re=0,im=0;for(let j=0;j<2;j++){re+=x[j].re*y[j].re+x[j].im*y[j].im;im+=x[j].re*y[j].im-x[j].im*y[j].re;}
  close(value(steps[1],'Solution fidelity |⟨ψ|φ⟩|²'),re*re+im*im,1e-6);
 }
});

// Explicit transition matrix multiplication for probabilities; build the two 4x4
// reflecting projectors directly on square-root edge states. The trace determines
// cos of the nontrivial phase pair since the two residual eigenvalues are 1.
test('Markov spectral readout matches two explicit edge-space reflections',()=>{
 for(const p of [.01,.05,.1,.25,.5]){
  const off=Math.sqrt(p),diag=Math.sqrt(1-p);
  const A=[[diag,off,0,0],[0,0,off,diag]],B=[[diag,0,off,0],[0,off,0,diag]];
  const reflection=(v:number[][])=>Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>2*v.reduce((s,z)=>s+z[i]*z[j],0)- +(i===j)));
  const RA=reflection(A),RB=reflection(B),W=RB.map(row=>RA[0].map((_,j)=>row.reduce((s,x,k)=>s+x*RA[k][j],0)));
  const tr=W.reduce((s,row,i)=>s+row[i],0);
  for(const t of [0,1,5,10,50]){
   let f=[1,0];for(let j=0;j<t;j++)f=[(1-p)*f[0]+p*f[1],p*f[0]+(1-p)*f[1]];
   const s=run('markov-speedup',{p:String(p),t:String(t)});
   s[0].distribution!.p.forEach((x,j)=>close(x,f[j]));
   close(value(s[1],'Phase gap'),Math.acos(Math.max(-1,Math.min(1,(tr-2)/2))),1e-5);
  }
 }
});

// Construct every coset via permutations of three positions, then project its
// state onto the normalized constant/sign vectors. The complement is standard.
test('S3 weak Fourier probabilities agree with coset-state projectors',()=>{
 const group=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
 const sign=group.map(g=>(g[0]>g[1]? -1:1)*(g[0]>g[2]?-1:1)*(g[1]>g[2]?-1:1));
 for(const [name,h] of [['Identity only',[0]],['Reflection 0',[0,1]],['Reflection 1',[0,2]],['Reflection 2',[0,5]]] as const){
  const p=last('non-abelian-hsp',{H:name}).distribution!.p;
  for(const g of group){
   const coset=h.map(j=>group.findIndex(a=>a.every((v,i)=>v===g[group[j][i]])));
   const x=group.map((_,i)=>coset.includes(i)?1/Math.sqrt(coset.length):0);
   const triv=x.reduce((s,a)=>s+a/Math.sqrt(6),0)**2,sgn=x.reduce((s,a,i)=>s+a*sign[i]/Math.sqrt(6),0)**2;
   [triv,sgn,1-triv-sgn].forEach((v,i)=>close(p[i],v));
  }
 }
});

// Actual modular-exponentiation entangled register, evaluated directly against
// inverse Fourier rows. Sum squared amplitudes over residue lanes, not phase eigenstates.
test('order-finding probabilities agree with modular-exponentiation register',()=>{
 for(const N of [15,21,35])for(const a of [2,4,11,13])for(const t of [4,6]){
  const M=2**t,residue=Array.from({length:M},(_,k)=>Number(BigInt(a)**BigInt(k)%BigInt(N)));
  const order=Array.from({length:N},(_,k)=>k+1).find(k=>BigInt(a)**BigInt(k)%BigInt(N)===1n)!;
  const [orbit,meas]=run('order-finding',{N:String(N),a:String(a),t:String(t)});
  close(value(orbit,'Order'),order);
  assert.deepEqual(orbit.rows![0].value.split(', ').map(Number),Array.from({length:order},(_,k)=>Number(BigInt(a)**BigInt(k)%BigInt(N))));
  meas.distribution!.p.forEach((p,y)=>{
   const amp=Array.from({length:N},()=>c(0));
   residue.forEach((r,k)=>amp[r]=add(amp[r],scale(expi(-2*Math.PI*k*y/M),1/M)));
   close(p,amp.reduce((s,z)=>s+abs2(z),0));
  });
 }
});
