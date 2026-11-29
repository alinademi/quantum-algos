import test from 'node:test';
import assert from 'node:assert/strict';
import { lab as hsp } from './abelian-hsp.ts';
import { lab as adapt } from './adapt-vqe.ts';
import { lab as adiabatic } from './adiabatic-optimization.ts';
import { lab as amp } from './amplitude-amplification.ts';
import { lab as analog } from './analog-simulation.ts';
import { lab as ansatz } from './ansatz.ts';
import { lab as tree } from './backtracking.ts';
import { lab as plateau } from './barren-plateaus.ts';
import { lab as bv } from './bernstein-vazirani.ts';
import { lab as encoding } from './block-encoding.ts';
import type { Lab, Step } from './gate-lab.ts';

type C = {re:number, im:number};
const close=(a:number,b:number,eps=1e-9)=>assert.ok(Math.abs(a-b)<=eps,`${a} != ${b} (tolerance ${eps})`);
const compare=(s:C[],expected:C[],eps=1e-9)=>{assert.equal(s.length,expected.length);s.forEach((z,i)=>{close(z.re,expected[i].re,eps);close(z.im,expected[i].im,eps);});};
const re=(xs:number[]):C[]=>xs.map(re=>({re,im:0}));
const row=(s:Step,key:string)=>s.rows!.find(r=>r.label===key)!.value;
const read=(s:Step,key:string)=>Number(row(s,key));
function* combinations(lab:Lab,i=0,v:Record<string,string>={}):Generator<Record<string,string>> {
 if(i===lab.controls.length){yield v;return;}
 const c=lab.controls[i];for(const o of c.options)yield* combinations(lab,i+1,{...v,[c.key]:o.value});
}

// Model the function-label measurement by an independently computed modular
// residue oracle, then sum Fourier amplitudes in the observed branch.
test('abelian HSP: coset probability and conditional Fourier law for every offset',()=>{
 for(const v of combinations(hsp)){
  const d=+v.d,a=+v.a,coset=a%d,[input,end]=hsp.run(v);
  const f=Array.from({length:12},(_,x)=>x%d),size=f.filter(x=>x===coset).length;
  assert.equal(input.distribution!.p.length,12);
  input.distribution!.p.forEach((p,x)=>close(p,f[x]===coset?1/size:0));
  for(let y=0;y<12;y++){
   // Enumerate each pair of underlying basis states rather than use the
   // simulator's Fourier matrix function or its frequency-selection formula.
   let p=0;
   for(let x=0;x<12;x++)for(let z=0;z<12;z++)if(f[x]===coset&&f[z]===coset)p+=Math.cos(2*Math.PI*y*(x-z)/12)/(12*size);
   close(end.distribution!.p[y],p);
  }
 }
});

// Pauli expectations computed explicitly from amplitudes, with central finite
// differences independent of the shifted-expectation implementation.
test('ADAPT-VQE: finite difference, exact variational optimum and zero-gradient trap',()=>{
 for(const v of combinations(adapt)){
  const g=Number(v.g),[grad,end]=adapt.run(v),energy=(z:C[])=>z[0].re**2+z[0].im**2-z[1].re**2-z[1].im**2+2*g*(z[0].re*z[1].re+z[0].im*z[1].im);
  const x=(t:number)=>[{re:Math.cos(t/2),im:0},{re:0,im:-Math.sin(t/2)}],y=(t:number)=>re([Math.cos(t/2),Math.sin(t/2)]);
  const h=1e-5,deriv=(R:(t:number)=>C[])=>(energy(R(h))-energy(R(-h)))/(2*h);
  close(read(grad,'X gradient'),deriv(x),1e-8);
  close(read(grad,'Y gradient'),deriv(y),1e-8);
  assert.equal(row(grad,'Selected operator'),g===0?'none':'Y');
  if(g===0){compare(end.state!,re([1,0]));close(energy(end.state!),1);continue;}
  // Independent eigenvalue check: calculate the 2x2 matrix residual Hψ−Eψ.
  const [a,b]=end.state!.map(z=>z.re),E=energy(end.state!);
  close(a+g*b,E*a);close(g*a-b,E*b);assert.ok(E<0);
  close(read(end,'Energy'),E,1e-5);
 }
});

// Solve the time-dependent Schrödinger equation independently with real/imaginary
// RK4, rather than reusing the midpoint exponential or its closed-form matrix.
function rk4(s:number[],f:(t:number,s:number[])=>number[],t0:number,t1:number,N:number){
 const h=(t1-t0)/N,shift=(a:number[],k:number[],w:number)=>a.map((x,i)=>x+w*k[i]);
 for(let k=0;k<N;k++) {
  const t=t0+k*h,a=f(t,s),b=f(t+h/2,shift(s,a,h/2)),c=f(t+h/2,shift(s,b,h/2)),d=f(t+h,shift(s,c,h));
  s=s.map((x,i)=>x+h*(a[i]+2*b[i]+2*c[i]+d[i])/6);
 }return s;
}
const schrodinger=(a:number,b:number,s:number[])=>[b*s[2]+a*s[3],a*s[2]-b*s[3],-b*s[0]-a*s[1],-a*s[0]+b*s[1]];
const complex=(s:number[])=>[{re:s[0],im:s[2]},{re:s[1],im:s[3]}];
test('adiabatic optimization: independent continuous RK4 evolution at all five plotted times',()=>{
 for(const v of combinations(adiabatic)){
  const T=+v.T,g=+v.g,steps=adiabatic.run(v),h=1/Math.sqrt(2);let s=[h,h,0,0];
  compare(steps[0].state!,complex(s));
  for(let i=1;i<=4;i++){
   s=rk4(s,(u,z)=>schrodinger(-T*(1-u),-T*g*u,z),(i-1)/4,i/4,2048);
   // Midpoint propagation at 512 steps incurs second-order error. Compare
   // both complex amplitudes, not just final target probability or gap.
   compare(steps[i].state!,complex(s),2e-4);
  }
  const min=Math.min(...Array.from({length:10001},(_,i)=>2*Math.hypot(1-i/10000,g*i/10000)));
  close(read(steps.at(-1)!,'Minimum path gap'),min,1e-5);
 }
});
test('amplitude amplification: both signed amplitudes by explicit 2x2 matrix action',()=>{
 for(const v of combinations(amp)){
  const p=+v.p,s=[Math.sqrt(1-p),Math.sqrt(p)],a=1-2*p,b=2*Math.sqrt(p*(1-p));
  const Q=[[a,-b],[b,a]];let z=s;
  const steps=amp.run(v);
  assert.equal(steps.length,+v.rounds+1);
  steps.forEach((step,i)=>{
   compare(step.state!,re(z));
   close(read(step,'Good probability'),z[1]**2,1e-5);
   z=Q.map(r=>r[0]*z[0]+r[1]*z[1]);
  });
 }
});
test('analog simulation: independent continuous RK4 complex amplitudes, including zero Hamiltonian',()=>{
 for(const v of combinations(analog)){
  const J=+v.J,delta=+v.delta,t=+v.t,end=analog.run(v).at(-1)!;
  const expected=rk4([1,0,0,0],(_,z)=>schrodinger(-J,delta/2,z),0,t,2048);
  compare(end.state!,complex(expected),1e-8);
  close(read(end,'Population of site 1'),expected[1]**2+expected[3]**2,1e-5);
 }
});
test('ansatz: actual amplitudes, entangling permutation and Bell overlap',()=>{
 for(const v of combinations(ansatz)){
  const a=+v.theta*Math.PI/360,c=Math.cos(a),s=Math.sin(a),on=v.entangle==='yes';
  const steps=ansatz.run(v),end=steps.at(-1)!;
  compare(steps[1].state!,re([c,0,s,0]));
  const expected=on?[c,0,0,s]:[c,0,s,0];compare(end.state!,re(expected));
  close(read(end,'Bell target fidelity |⟨ψ|φ⟩|²'),((expected[0]+expected[3])/Math.sqrt(2))**2,1e-6);
  assert.equal(read(end,'Gate count'),on?2:1);
 }
});
test('backtracking: independent exhaustive enumeration of accepted and boundary prefixes',()=>{
 for(const v of combinations(tree)){
  const D=+v.depth,k=+v.max,[s]=tree.run(v);let visited=1;const accepted=[1];
  const nOnes=(p:string)=>Array.from(p).filter(c=>c==='1').length;
  for(let d=1;d<=D;d++){
   let count=0;for(let x=0;x<2**d;x++){
    const p=x.toString(2).padStart(d,'0');
    if(nOnes(p.slice(0,-1))<=k)visited++; // parent accepted: visit
    if(nOnes(p)<=k)count++; // candidate accepted
   }accepted.push(count);
  }
  assert.deepEqual(row(s,'Accepted prefixes at each depth').split(', ').map(Number),accepted);
  assert.equal(read(s,'Visited vertices T'),visited);
  assert.equal(read(s,'Full valid leaves'),accepted.at(-1));
  close(read(s,'Quantum detection scale √(TD)'),Math.sqrt(visited*D),5e-4);
 }
});
test('barren plateaus: exact quadrature of finite-difference statevector expectations',()=>{
 // Four equally spaced points integrate trigonometric squares exactly; use
 // explicit basis probabilities and signs to compute the energy, then finite
 // difference. This tests the model for n<=6 without using the variance law.
 for(const n of [1,2,3,4,5,6]){
  const cost=(angles:number[],global:boolean)=>{
   const basis=Array.from({length:2**angles.length},(_,i)=>{
    let p=1,bits=0;
    for(let j=0;j<angles.length;j++){const bit=(i>>(angles.length-1-j))&1;p*=bit?Math.sin(angles[j]/2)**2:Math.cos(angles[j]/2)**2;bits+=global||j===0?bit:0;}return bits%2?-p:p;
   });return basis.reduce((a,b)=>a+b,0);
  };
  let g2=0,l2=0,g1=0,l1=0;const N=4**n,h=1e-5;
  for(let i=0;i<N;i++){
   const a=Array.from({length:n},(_,j)=>(i>>2*j&3)*Math.PI/2),b=[...a];a[0]+=h;b[0]-=h;
   const g=(cost(a,true)-cost(b,true))/(2*h),l=(cost(a,false)-cost(b,false))/(2*h);
   g1+=g/N;l1+=l/N;g2+=g*g/N;l2+=l*l/N;
  }
  const s=plateau.run({n:String(n)}).at(-1)!;
  close(read(s,'Global gradient mean'),g1,1e-8);
  close(read(s,'Global gradient variance'),g2-g1*g1,1e-8);close(read(s,'Local gradient variance'),l2-l1*l1,1e-8);
 }
 // Larger ensemble moments can be computed by independent one-qubit quadrature
 // (factorization), while preserving readability and feasible test runtime.
 const angles=Array.from({length:64},(_,i)=>2*Math.PI*i/64),m=angles.reduce((v,x)=>v+Math.sin(x)**2/64,0);
 for(const v of combinations(plateau))close(read(plateau.run(v).at(-1)!,'Global gradient variance'),m**(+v.n),Math.max(1e-14,m**(+v.n)*1e-5));
});
test('Bernstein-Vazirani: explicit Boolean-parity oracle action and deterministic register, all secrets',()=>{
 for(const v of combinations(bv)){
  const s=v.secret.split('').map(Number),steps=bv.run(v),numOnes=s.reduce((x,y)=>x+y,0),oracle=steps[4+numOnes].state!;
  // Input uniform, helper in |-⟩; independently enumerate output of
  // |x,b> -> |x,b XOR parity(x&s)> on all 16 basis amplitudes.
  const expected=Array.from({length:16},()=>0);
  for(let x=0;x<8;x++)for(let b=0;b<2;b++){
   const parity=s.reduce((p,bit,i)=>p^(bit*(x>>(2-i)&1)),0);
   expected[2*x+(b^parity)]=(b?-1:1)/4;
  }
  compare(oracle,re(expected));
  const target=parseInt(v.secret,2),out=steps.at(-2)!.state!;
  compare(out,re(Array.from({length:16},(_,i)=>i===2*target?1/Math.sqrt(2):i===2*target+1?-1/Math.sqrt(2):0)));
  steps.at(-1)!.distribution!.p.forEach((p,i)=>close(p,+(i===target)));
  assert.equal(read(steps.at(-1)!,'Oracle queries'),1);assert.equal(read(steps.at(-1)!,'Oracle CNOT count'),numOnes);
 }
});
test('block encoding: complex conditional-sector action and joint helper probability for every input',()=>{
 const q=1/Math.sqrt(2),states:Record<string,C[]>={'0':re([1,0]),'1':re([0,1]),'+':re([q,q]),'+i':[{re:q,im:0},{re:0,im:q}]};
 for(const v of combinations(encoding)){
  const a=+v.a,b=+v.b,z=states[v.input],weights=[a,b,Math.sqrt((1-a)*(1+a)),Math.sqrt((1-b)*(1+b))];
  const expected=weights.map((w,i)=>({re:w*z[i%2].re,im:w*z[i%2].im}));
  const end=encoding.run(v).at(-1)!;compare(end.state!,expected);
  close(read(end,'Probability of helper 0'),expected.slice(0,2).reduce((x,y)=>x+y.re**2+y.im**2,0),1e-6);
  // Verify both sectors are actually exposed in the custom tool's rows.
  assert.ok(row(end,'Helper 0 output amplitudes (target 0, 1)'));
  assert.ok(row(end,'Helper 1 output amplitudes (target 0, 1)'));
 }
});
