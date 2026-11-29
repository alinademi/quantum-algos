import test from 'node:test';
import assert from 'node:assert/strict';
import { c, abs2, matVec, basis, H, S, dagger, RZ, probs, type State } from '../quantum.ts';
import { fermion } from './fermion-mapping.ts';
import { checkLabs, close, state, value } from './gate-lab-checks.ts';

const {run,last} = await checkLabs(['fermion-mapping','gbs','gibbs-sampling','gradient-estimation','graph-queries','ground-state-prep','hamiltonian-learning','hidden-shift','imaginary-time','iqp']);
const indices = (n:number)=>Array.from({length:n},(_,i)=>i);
const bit = (x:number,j:number,n:number)=> (x>>(n-1-j))&1;
const sign = (x:number,y:number,n:number)=> (-1)**indices(n).reduce((s,j)=>s+bit(x,j,n)*bit(y,j,n),0);

// Direct exterior-algebra action, without Pauli matrices or matrix construction.
test('fermion ladder action agrees with the exterior algebra for all occupations',()=>{
 for(const j of indices(3))for(const input of indices(8))for(const create of [true,false]){
  const allowed=bit(input,j,3)===(create?0:1);
  const earlier=indices(j).reduce((s,k)=>s+bit(input,k,3),0);
  const target=input^(1<<(2-j));
  const ref=indices(8).map(k=>c(allowed&&k===target?(-1)**earlier:0));
  state(matVec(fermion(3,j,create),basis(3,input)),ref);
  const step=last('fermion-mapping',{input:input.toString(2).padStart(3,'0'),j:String(j),op:create?'Create':'Annihilate'});
  const output=allowed?((-1)**earlier)+' |'+target.toString(2).padStart(3,'0')+'⟩':'zero vector';
  assert.equal(step.rows?.find(r=>r.label==='Result')?.value,output);
 }
});

// Fourth-order Runge–Kutta integrates the squeezed Fock amplitudes from vacuum using
// the generator (a†²-a²)/2. Neither the recurrence nor the closed-form probabilities is used.
function rk4(y:number[],h:number,f:(x:number[])=>number[]){
 const k1=f(y),k2=f(y.map((v,i)=>v+h*k1[i]/2)),k3=f(y.map((v,i)=>v+h*k2[i]/2)),k4=f(y.map((v,i)=>v+h*k3[i]));
 return y.map((v,i)=>v+h*(k1[i]+2*k2[i]+2*k3[i]+k4[i])/6);
}
test('GBS probabilities match integration of the squeezing generator in Fock space',()=>{
 const dim=384,h=1/2048,weight=indices(dim).map(k=>Math.sqrt((2*k)*(2*k-1))/2);
 let v=indices(dim).map(k=>+(k===0)),step=0;
 const deriv=(a:number[])=>a.map((_,k)=>(k?weight[k]*a[k-1]:0)-(k+1<dim?weight[k+1]*a[k+1]:0));
 for(const r of [0,.25,.5,1,1.5,2]){
  while(step<r/h){v=rk4(v,h,deriv);step++;}
  const s=last('gbs',{r:String(r)}),p=s.distribution!.p;
  for(let i=0;i<9;i++)close(p[i],v[i]**2,1e-8);
  close(p[9],v.slice(9).reduce((a,b)=>a+b*b,0),1e-8);
  close(value(s,'Mean photon number'),v.reduce((a,b,i)=>a+2*i*b*b,0),5e-5);
 }
});

// Matrix exponential for a scalar eigenvalue via a small-step polynomial
// and scaling/squaring, independent of the simulators' Math.exp formulas.
function decayingAmplitude(x:number){
 let s=1,term=1;
 for(let k=1;k<=16;k++){term*=(-x/64)/k;s+=term;}
 for(let k=0;k<6;k++)s*=s;
 return s;
}
test('Gibbs state agrees with the reduced state of a thermal purification',()=>{
 for(const beta of [0,.5,1,2,5])for(const delta of [.25,1,2]){
  const a=decayingAmplitude(beta*delta/2),norm=Math.hypot(1,a),purified=[1/norm,0,0,a/norm];
  const reduced=[purified[0]**2+purified[1]**2,purified[2]**2+purified[3]**2];
  const s=last('gibbs-sampling',{beta:String(beta),delta:String(delta)});
  reduced.forEach((p,k)=>close(p,s.distribution!.p[k]));
  close(value(s,'Partition function'),norm**2,1e-5);
  close(value(s,'Mean energy'),reduced[1]*delta,1e-5);
  close(value(s,'Purity'),reduced.reduce((z,p)=>z+p*p,0),1e-5);
 }
});

test('gradient register matches an independently constructed discrete Fourier matrix',()=>{
 for(const a of [0,1,-1,2])for(const b of [0,2,-2,3]){
  const steps=run('gradient-estimation',{a:String(a),b:String(b)});
  // The oracle phase is proportional to f(x,y) = ax+by.
  const f=(x:number,y:number)=>2*Math.PI*(a*x+b*y)/8;
  const v=indices(64).map(k=>c(Math.cos(f(k>>3,k&7))/8,Math.sin(f(k>>3,k&7))/8));
  state(steps[0].state!,v);
  const inv=indices(64).map(j=>indices(64).map(k=>{
   const t=-2*Math.PI*((j>>3)*(k>>3)+(j&7)*(k&7))/8;
   return c(Math.cos(t)/8,Math.sin(t)/8);
  }));
  state(steps.at(-1)!.state!,matVec(inv,v));
  close(probs(steps.at(-1)!.state!)[((a+8)%8)*8+(b+8)%8],1);
 }
});

test('graph exploration returns valid forests and analytically counted queries',()=>{
 for(const n of [4,6,8])for(const graph of ['Path','Complete','Cycle','Two components']){
  const s=last('graph-queries',{n:String(n),graph}),components=graph==='Two components'?2:1,
    expected=graph==='Complete'?n-1:graph==='Cycle'?n-1+(n-3)*(n-2)/2:n*(n-1)/2;
  close(value(s,'Connected components'),components);
  close(value(s,'Classical adjacency queries'),expected);
  const edges=s.rows!.find(r=>r.label==='Forest edges')!.value.split(', ').map(e=>e.split('–').map(Number));
  assert.equal(edges.length,n-components);
  const parents=indices(n);
  const root=(x:number)=>{while(parents[x]!==x)x=parents[x];return x;};
  for(const [x,y] of edges){
   assert.ok(x!==y&&x>=0&&x<n&&y>=0&&y<n);
   assert.ok(graph==='Complete'||Math.abs(x-y)===1&&!(graph==='Two components'&&Math.min(x,y)===n/2-1)||graph==='Cycle'&&Math.abs(x-y)===n-1);
   assert.notEqual(root(x),root(y),'forest cycle');
   parents[root(x)]=root(y);
  }
  assert.equal(new Set(indices(n).map(root)).size,components);
 }
});

test('ground filter agrees with a two-qubit unitary dilation and helper measurement',()=>{
 for(const p of [0,.1,.5,1])for(const gap of [.25,1,2])for(const beta of [0,1,2,4]){
  const t=decayingAmplitude(gap*beta),u=Math.sqrt(Math.max(0,1-t*t));
  // system left, helper right, only rotate helper for excited system.
  const U=[[1,0,0,0],[0,1,0,0],[0,0,t,-u],[0,0,u,t]].map(r=>r.map(x=>c(x)));
  const out=matVec(U,[c(Math.sqrt(p)),c(0),c(Math.sqrt(1-p)),c(0)]);
  const accepted=abs2(out[0])+abs2(out[2]),kept=[out[0],out[2]].map(a=>c(a.re/Math.sqrt(accepted)));
  const [flag,q]=run('ground-state-prep',{p:String(p),gap:String(gap),beta:String(beta)});
  close(flag.distribution!.p[0],accepted);close(q.condition!.p,accepted);
  state(q.state!,kept);
  close(accepted*probs(q.state!)[0],p);
 }
});

test('Hamiltonian learning Ramsey readout matches explicit basis rotations',()=>{
 for(const omega of [1,2,3,5])for(const t of [.5,1,2,3])for(const axis of ['X','Y']){
  const v=matVec(RZ(omega*t),matVec(H,basis(1,0))),ra=axis==='X'?v:matVec(dagger(S),v);
  const p=probs(matVec(H,ra));
  const step=last('hamiltonian-learning',{omega:String(omega),t:String(t),axis});
  p.forEach((q,i)=>close(q,step.distribution!.p[i]));
  const arg=Math.atan2(v[1].im*v[0].re-v[1].re*v[0].im,v[1].re*v[0].re+v[1].im*v[0].im);
  close(value(step,'Principal frequency (from ideal means)'),arg/t,1e-5);
 }
});

test('two-bit hidden shift agrees with independent Walsh characters at each layer',()=>{
 for(const shift of indices(4)){
  const steps=run('hidden-shift',{shift:shift.toString(2).padStart(2,'0')});
  const truth=indices(4).map(x=>x===3?-1:1),sample=indices(4).map(x=>truth[x^shift]/2);
  state(steps[3].state!,sample.map(x=>c(x)));
  const spectrum=indices(4).map(y=>sample.reduce((s,x,k)=>s+x*sign(k,y,2)/2,0));
  state(steps[5].state!,spectrum.map(x=>c(x)));
  const dual=indices(4).map(y=>truth.reduce((s,x,k)=>s+x*sign(k,y,2),0)/2);
  state(steps[6].state!,spectrum.map((x,k)=>c(x*dual[k])));
  state(steps.at(-1)!.state!,basis(2,shift));
 }
});

test('normalized imaginary time agrees with integration of its energy-gradient ODE',()=>{
 for(const p of [0,.25,.5,.75,1])for(const tau of [0,.5,1,2,4]){
  let v=[Math.sqrt(p),Math.sqrt(1-p)];
  const f=([a,b]:number[])=>{const E=b*b;return [E*a,(E-1)*b];};
  const steps=run('imaginary-time',{p:String(p),tau:String(tau)});
  for(let i=0;i<5;i++){
   if(i)for(let k=0;k<256;k++)v=rk4(v,tau/(4*256),f);
   state(steps[i].state!,v.map(x=>c(x)));
   close(value(steps[i],'Energy'),v[1]**2,1e-5);
  }
 }
});

test('IQP both orders match the independent diagonal Walsh summation',()=>{
 for(const a of [0,.3,.7,Math.PI/2])for(const b of [0,.4,Math.PI/4,Math.PI/2]){
  const out:State=indices(8).map(y=>{
   let re=0,im=0;
   for(const x of indices(8)){
    const z=indices(3).map(j=>1-2*bit(x,j,3)),theta=-a*z[0]-b*(z[0]*z[1]+z[1]*z[2]),w=sign(x,y,3)/8;
    re+=w*Math.cos(theta);im+=w*Math.sin(theta);
   }
   return c(re,im);
  });
  for(const order of ['forward','reverse'])state(last('iqp',{a:String(a),b:String(b),order}).state!,out);
 }
});
