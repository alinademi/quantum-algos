import test from 'node:test';
import assert from 'node:assert/strict';
import {checkLabs,close,value} from './gate-lab-checks.ts';
import {estimateShots} from './gate-lab.ts';
const {run,last}=await checkLabs(['simon-attacks','simulation','spatial-search','state-prep','subspace-methods','szegedy-walk','triangle-finding','variational','vqd','xeb']);

test('Simon attack: hardcoded fiber tables, direct Walsh transform, and exact/extra-collision promises',()=>{
 const fibers=[
  [0,0,0,0,6,6,6,6],[6,6,6,6,5,5,5,5],[5,5,5,5,0,0,0,0],
  [4,2,7,1,4,2,7,1],[1,7,2,4,7,1,4,2],[2,4,1,7,1,7,2,4],[7,1,4,2,2,4,1,7]
 ];
 for(const [i,f] of fibers.entries()){
  const [outputs,fourier]=run('simon-attacks',{k:(i+1).toString(2).padStart(3,'0')});
  assert.equal(outputs.rows!.find(r=>r.label==='Exact Simon promise')!.value,i<3?'no':'yes');
  for(let z=0;z<8;z++){
   close(outputs.distribution!.p[z],f.filter(x=>x===z).length/8);
   let expected=0;
   for(let y=0;y<8;y++){
    let sum=0;
    for(let x=0;x<8;x++)if(f[x]===y){
     const a=x.toString(2).padStart(3,'0'),b=z.toString(2).padStart(3,'0');
     sum+=(-1)**[0,1,2].reduce((j,k)=>j+Number(a[k])*Number(b[k]),0);
    }
    expected+=sum**2/64;
   }
   close(fourier.distribution!.p[z],expected);
  }
 }
});

// Integrate the real and imaginary Schrödinger equations independently using RK4,
// not the simulator's Pauli exponential or its matrix-exponential Taylor action.
function integrate(h:number[][],initial:number[],t:number){
 let y=[...initial,...initial.map(()=>0)],n=initial.length;
 const deriv=(s:number[])=>[
  ...h.map(row=>row.reduce((sum,a,j)=>sum+a*s[j+n],0)),
  ...h.map(row=>row.reduce((sum,a,j)=>sum-a*s[j],0))
 ];
 const steps=Math.max(400,Math.ceil(t/.004)),dt=t/steps,shift=(s:number[],d:number[],e:number)=>s.map((x,i)=>x+e*d[i]);
 for(let k=0;k<steps;k++){
  const a=deriv(y),b=deriv(shift(y,a,dt/2)),c=deriv(shift(y,b,dt/2)),d=deriv(shift(y,c,dt));
  y=y.map((x,i)=>x+dt*(a[i]+2*b[i]+2*c[i]+d[i])/6);
 }
 return initial.map((_,i)=>({re:y[i],im:y[i+n]}));
}
test('Hamiltonian simulation and marked continuous walks agree with independently integrated dynamics',()=>{
 for(const a of [0,.5,1,2])for(const b of [0,.5,1,2])for(const t of [0,.5,1,2,3]){
  const s=last('simulation',{a:String(a),b:String(b),t:String(t)});
  const r=integrate([[b,a],[a,-b]],[1,0],t);
  s.state!.forEach((z,i)=>{close(z.re,r[i].re,1e-7);close(z.im,r[i].im,1e-7);});
  close(value(s,'Transition probability'),r[1].re**2+r[1].im**2,1e-6);
 }
 for(const n of [4,8,12])for(const graph of ['Complete','Cycle'])for(const g of [.5,1,2])for(const time of ['Reference time','0','1','2','4']){
  const t=time==='Reference time'?(graph==='Cycle'?25.5:Math.PI*Math.sqrt(n)/2):Number(time);
  const h=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?(i===0?-1:0):graph==='Complete'||(i-j+n)%n===1||(j-i+n)%n===1?-g*(graph==='Cycle'?1:1/n):0));
  const r=integrate(h,Array(n).fill(1/Math.sqrt(n)),t);
  const s=last('spatial-search',{n:String(n),graph,gamma:String(g),time});
  s.distribution!.p.forEach((p,i)=>close(p,r[i].re**2+r[i].im**2,1e-7));
 }
});
test('State preparation constructs the positive square-root vector, including zero branches',()=>{
 for(const p of ['0.1,0.2,0.3,0.4','0,0,0.5,0.5','0.25,0.25,0.25,0.25','1,0,0,0','0,1,0,0','0,0,0,1']){
  const expected=p.split(',').map(x=>Math.sqrt(Number(x))),s=last('state-prep',{p});
  s.state!.forEach((z,i)=>{close(z.re,expected[i]);close(z.im,0);});
  close(value(s,'Target fidelity |⟨ψ|φ⟩|²'),1);
 }
});
test('Subspace Ritz spectrum from the explicit projected 2x2 Hamiltonian',()=>{
 const h=[[0,0,0,0],[0,1,0,0],[0,0,2,0],[0,0,0,3]];
 for(const theta of [0,30,45,60,90]){
  const s=run('subspace-methods',{theta:String(theta)}),t=theta*Math.PI/180;
  const v=[[Math.cos(t),0,Math.sin(t),0],[0,1,0,0]];
  s.forEach((step,j)=>step.state!.forEach((z,i)=>{close(z.re,v[j][i]);close(z.im,0);}));
  const m=v.map(a=>v.map(b=>a.reduce((sum,x,i)=>sum+x*h[i].reduce((w,y,j)=>w+y*b[j],0),0)));
  const center=(m[0][0]+m[1][1])/2,r=Math.hypot((m[0][0]-m[1][1])/2,m[0][1]);
  close(value(s[1],'Lowest Ritz energy'),center-r,1e-6);
  close(value(s[1],'Second Ritz energy'),center+r,1e-6);
 }
});
test('Szegedy edge amplitudes match two independently constructed 16x16 reflector matrices',()=>{
 for(const stay of [0,.25,.5,.75,1]){
  const move=(1-stay)/2,P=[[stay,move,0,move],[move,stay,move,0],[0,move,stay,move],[move,0,move,stay]];
  const size=16;
  const reflector=(reverse:boolean)=>Array.from({length:size},(_,i)=>Array.from({length:size},(_,j)=>{
   let x=i>>2,y=i%4,u=j>>2,v=j%4;
   if(reverse){[x,y]=[y,x];[u,v]=[v,u];}
   return 2*Number(x===u)*Math.sqrt(P[x][y]*P[u][v])-Number(i===j);
  }));
  const A=reflector(false),B=reflector(true),apply=(m:number[][],s:number[])=>m.map(row=>row.reduce((sum,x,j)=>sum+x*s[j],0));
  let s=[...P[0].map(Math.sqrt),...Array(12).fill(0)];
  const steps=run('szegedy-walk',{stay:String(stay),j:'4'});
  for(const step of steps){
   step.state!.forEach((z,i)=>{close(z.re,s[i]);close(z.im,0);});
   s=apply(B,apply(A,s));
  }
 }
});
test('Triangle search: known marked triples, explicit phase oracle and uniform reflection',()=>{
 for(const graph of ['Complete','Cycle','Path','Cycle plus chord']){
  // Lexicographic triples 012,013,014,023,024,034,123,124,134,234.
  const marks=Array.from({length:10},(_,i)=>graph==='Complete'||(graph==='Cycle plus chord'&&i===0));
  let s=Array(10).fill(1/Math.sqrt(10));
  for(let rounds=0;rounds<=4;rounds++){
   const step=last('triangle-finding',{graph,rounds:String(rounds)});
   close(value(step,'Ideal Grover success'),s.reduce((sum,x,i)=>sum+(marks[i]?x*x:0),0),1e-6);
   close(value(step,'Marked fraction'),marks.filter(Boolean).length/10);
   const flipped=s.map((x,i)=>marks[i]?-x:x),mean=flipped.reduce((a,b)=>a+b,0)/10;
   s=flipped.map(x=>2*mean-x);
  }
 }
});
test('Variational circuit: measured Z from explicit rotations, finite-difference optimizer',()=>{
 const measure=(t:number)=>Math.cos(t/2)**2-Math.sin(t/2)**2;
 for(const theta of [0,.5,1,2,Math.PI])for(const rate of [.1,.5,1,2.5]){
  let t=theta;
  for(const step of run('variational',{theta:String(theta),rate:String(rate)})){
   close(step.state![0].re,Math.cos(t/2),2e-7);close(step.state![1].re,Math.sin(t/2),2e-7);
   close(value(step,'Energy'),measure(t),1e-5);
   const h=1e-5,gradient=(measure(t+h)-measure(t-h))/(2*h);
   close(value(step,'Gradient'),gradient,1e-5);
   t-=rate*gradient;
  }
 }
});
test('VQD: explicit effective Hamiltonian and trial-state quadratic forms',()=>{
 for(const beta of [0,1,2,3,5])for(const theta of [0,45,90,135,180]){
  const s=last('vqd',{beta:String(beta),theta:String(theta)}),v=[Math.cos(theta*Math.PI/360),Math.sin(theta*Math.PI/360)];
  const energy=[[-1,0],[0,1]],cost=[[beta-1,0],[0,1]];
  const q=(m:number[][])=>v.reduce((sum,x,i)=>sum+x*m[i].reduce((k,y,j)=>k+y*v[j],0),0);
  const center=(cost[0][0]+cost[1][1])/2,r=Math.abs(cost[0][0]-cost[1][1])/2;
  close(value(s,'Physical energy'),q(energy),1e-6);
  close(value(s,'Ground overlap squared'),v[0]**2,1e-6);
  close(value(s,'Deflated objective'),q(cost),1e-5);
  close(value(s,'Minimum possible objective'),center-r);
 }
});

// Explicit two-entry complex gate action and CNOT permutations, independent of randomOps/runOps.
function idealRcs(seed:number){
 type Z=[number,number];
 const mul=(a:Z,b:Z):Z=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
 const add=(a:Z,b:Z):Z=>[a[0]+b[0],a[1]+b[1]];
 let x=BigInt(seed),s:Z[]=Array.from({length:16},(_,i)=>[Number(i===0),0]);
 const next=()=>{x=(1664525n*x+1013904223n)%4294967296n;return Number(x/65536n);};
 for(let layer=0;layer<3;layer++){
  for(let q=0;q<4;q++){
   const gate=next()%3,a=(next()%8+1)*Math.PI/16,c=Math.cos(a),d=Math.sin(a),m=1<<(3-q);
   const M:Z[][]=gate===0?[[[c,0],[0,-d]],[[0,-d],[c,0]]]:gate===1?[[[c,0],[-d,0]],[[d,0],[c,0]]]:[[[c,-d],[0,0]],[[0,0],[c,d]]];
   for(let i=0;i<16;i++)if(!(i&m)){
    const v=s[i],w=s[i|m];
    s[i]=add(mul(M[0][0],v),mul(M[0][1],w));
    s[i|m]=add(mul(M[1][0],v),mul(M[1][1],w));
   }
  }
  for(let q=layer%2;q<3;q+=2){const m=1<<(3-q),target=m>>1;s=s.map((_,i)=>s[(i&m)?i^target:i]);}
 }
 return s.map(([a,b])=>a*a+b*b);
}
test('XEB: independent seeded statevector, mixture probabilities, per-string and sample scores',()=>{
 for(let seed=1;seed<=5;seed++)for(const weight of [0,.25,.5,.75,1]){
  const p=idealRcs(seed),q=p.map(x=>weight*x+(1-weight)/16),score=p.map(x=>16*x-1);
  const [ideal,actual]=run('xeb',{seed:String(seed),f:String(weight)});
  ideal.distribution!.p.forEach((x,i)=>close(x,p[i]));
  actual.distribution!.p.forEach((x,i)=>close(x,q[i]));
  actual.estimate!.values.forEach((x,i)=>close(x,score[i]));
  const mean=q.reduce((s,x,i)=>s+x*score[i],0);
  close(value(actual,'Expected linear XEB'),mean,1e-5);
  const counts=Array.from({length:16},(_,i)=>i===3?2:i===7?1:0);
  const shots=estimateShots(actual.distribution!.p,counts,actual.estimate!.values);
  close(shots.sample,(2*score[3]+score[7])/3);
  close(shots.exact,mean);
 }
});
