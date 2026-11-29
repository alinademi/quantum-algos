import test from 'node:test';
import assert from 'node:assert/strict';
import { lab as collision } from './collision-finding.ts';
import { lab as spin } from './condensed-matter.ts';
import { lab as walk } from './ctqw.ts';
import { lab as encoding } from './data-encoding.ts';
import { lab as dj } from './deutsch-jozsa.ts';
import { lab as deutsch } from './deutsch.ts';
import { lab as ode } from './differential-equations.ts';
import { lab as dlog } from './discrete-log.ts';
import { lab as ramsey } from './early-ft-qpe.ts';
import { lab as johnson } from './element-distinctness.ts';
import { type Step } from './gate-lab.ts';
import { H, S, dagger, matVec, c, expi, scale, probs, type State } from '../quantum.ts';

const integers = (n: number) => Array.from({length: n}, (_, i) => i);
const close = (a: number, b: number, err = 1e-9) => assert.ok(Math.abs(a-b)<err, `${a} != ${b}`);
const numbers = (step: Step, name: string) => Number(step.rows!.find(row => row.label === name)!.value);
function equalState(actual: State, expected: State) {
 assert.equal(actual.length, expected.length);
 actual.forEach((z,i) => {close(z.re,expected[i].re);close(z.im,expected[i].im);});
}

test('BHT toy table predicate and every search state match the independently multiplied oracle/diffusion matrices', () => {
 const indices=integers(16);
 for(const k of [1,2,4,8])for(const rounds of [0,1,2,3,4]){
  const stored=indices.filter(i=>i%2===0).slice(0,k);
  const marked=indices.filter(i=>!stored.includes(i)&&stored.some(j=>Math.floor(i/2)===Math.floor(j/2)));
  const steps=collision.run({k:String(k),j:String(rounds)});
  assert.equal(steps[0].rows!.find(r=>r.label==='Search targets')!.value,marked.join(', '));
  close(numbers(steps[0],'Table setup queries'),k);
  const oracle=indices.map(i=>indices.map(j=>i===j?(marked.includes(i)?-1:1):0));
  const diffusion=indices.map(i=>indices.map(j=>1/8-Number(i===j)));
  const mv=(m:number[][],v:number[])=>m.map(row=>row.reduce((sum,x,j)=>sum+x*v[j],0));
  let expected=indices.map(()=>1/4);
  equalState(steps[0].state!,expected.map(x=>c(x)));
  for(let j=1;j<=rounds;j++){
   expected=mv(oracle,expected);
   equalState(steps[2*j-1].state!,expected.map(x=>c(x)));
   expected=mv(diffusion,expected);
   equalState(steps[2*j].state!,expected.map(x=>c(x)));
   close(numbers(steps[2*j],'Grover marking calls'),j);
  }
 }
});

test('Heisenberg spin exchange matches singlet/triplet energy decomposition, including complex phases',()=>{
 for(const J of [-1,0,1,2])for(const t of [0,.5,1,2,3]){
  // |01> = (|triplet_0> + |singlet>)/sqrt(2); eigenenergies J/4 and -3J/4.
  const triplet=expi(-J*t/4),singlet=expi(3*J*t/4);
  equalState(spin.run({J:String(J),t:String(t)})[0].state!,[c(0),c((triplet.re+singlet.re)/2,(triplet.im+singlet.im)/2),c((triplet.re-singlet.re)/2,(triplet.im-singlet.im)/2),c(0)]);
 }
});

test('continuous walks match independent spectral decompositions for all graph, width and time choices',()=>{
 for(const n of [2,4,6,8])for(const graph of ['Path','Cycle','Complete'])for(const t of [0,.5,1,2,3]){
  const expected=integers(n).map(i=>{
   let re=0,im=0;
   if(graph==='Complete'){
    const a=expi(-(n-1)*t),b=expi(t),d=Number(i===0)-1/n;
    re=a.re/n+d*b.re;im=a.im/n+d*b.im;
   }else if(graph==='Cycle'&&n>2) {
    for(let k=0;k<n;k++){
     const angle=2*Math.PI*k/n;
     const z=expi(i*angle-2*t*Math.cos(angle));re+=z.re/n;im+=z.im/n;
    }
   }else {
    // Open-path sine eigenvectors. A two-vertex simple cycle has one edge, too.
    for(let k=1;k<=n;k++){
     const angle=k*Math.PI/(n+1),weight=2/(n+1)*Math.sin(angle)*Math.sin((i+1)*angle),z=expi(-2*t*Math.cos(angle));
     re+=weight*z.re;im+=weight*z.im;
    }
   }
   return re*re+im*im;
  });
  const actual=walk.run({n:String(n),graph,time:String(t)})[0].distribution!.p;
  actual.forEach((p,i)=>close(p,expected[i]));
 }
});

test('data encoding matches separately specified bit, rotation and direction states',()=>{
 for(const pair of encoding.controls[0].options.map(o=>o.value)){
  const [a,b]=pair.split(',').map(Number),steps=encoding.run({pair});
  equalState(steps[0].state!,integers(4).map(i=>c(Number((i>=2)===(a>=.5)&&(i%2===1)===(b>=.5)))));
  const angle=integers(4).map(i=>c((i>=2?Math.sin(a/2):Math.cos(a/2))*(i%2?Math.sin(b/2):Math.cos(b/2))));
  equalState(steps[1].state!,angle);
  // Direction of the classical vector on the real-amplitude unit circle.
  const theta=Math.atan2(b,a);
  equalState(steps[2].state!,[c(Math.cos(theta)),c(Math.sin(theta))]);
 }
});

test('Deutsch-Jozsa full promise distributions include parity and threshold frequency locations',()=>{
 for(const n of [2,3,4])for(const f of dj.controls[1].options.map(o=>o.value)){
  const N=2**n,steps=dj.run({n:String(n),f});
  const p=steps.at(-1)!.distribution!.p;
  const oracleCalls=steps.filter(s=>s.title.startsWith('Oracle U_f on'));
  assert.equal(oracleCalls.length,1);
  for(const i of integers(N)){
   const expected=f.startsWith('Constant')?Number(i===0):f==='Parity'?Number(i===N-1):f==='Threshold half'?Number(i===N/2):i===0?1-4/N+4/N**2:4/N**2;
   close(p[i],expected);
  }
 }
});

test('Deutsch independently specified signed output kets for every truth table',()=>{
 for(const [f,index,sign] of [['00',0,1],['11',0,-1],['01',1,1],['10',1,-1]] as const){
  const steps=deutsch.run({f}),s=integers(4).map(i=>c(i>>1===index?(i%2?-sign:sign)/Math.SQRT2:0));
  equalState(steps.at(-2)!.state!,s);
  assert.equal(steps.filter(x=>x.title.startsWith('Oracle U_f on')).length,1);
  close(steps.at(-1)!.distribution!.p[index],1);
 }
});

test('Euler history returned by the lab agrees with a dense linear solve at every setting',()=>{
 for(const a of [.5,1,2])for(const n of [2,4,8,16,32]){
  const steps=ode.run({a:String(a),n:String(n)}),N=n+1;
  // Independent augmented system for (y_i - y_(i-1))/h + a*y_(i-1)=0.
  const A=integers(N).map(i=>[...integers(N).map(j=>i===0?Number(j===0):j===i?n:j===i-1?a-n:0),Number(i===0)]);
  for(let j=0;j<N;j++){
   const d=A[j][j];for(let k=j;k<=N;k++)A[j][k]/=d;
   for(let i=0;i<N;i++)if(i!==j){
    const w=A[i][j];for(let k=j;k<=N;k++)A[i][k]-=w*A[j][k];
   }
  }
  assert.equal(steps.length,N);
  steps.forEach((step,i)=>{
   close(numbers(step,'Time'),i/n,1e-6);
   close(numbers(step,'Euler value'),A[i][N],1e-6);
   close(numbers(step,'Exact value'),Math.exp(-a*i/n),1e-6);
  });
 }
});

test('discrete logarithm odds equal Fourier transform after measuring a real cyclic-group oracle',()=>{
 for(const [r,q,g] of [[3,7,2],[5,11,3],[7,29,16]] as const)for(const s of [0,1,2]){
  const power=(b:number,k:number)=>{let out=1;for(let i=0;i<k;i++)out=out*b%q;return out;};
  const h=power(g,s),points=integers(r*r).map(i=>[Math.floor(i/r),i%r]);
  const oracle=points.map(([a,b])=>power(g,a)*power(h,(r-b)%r)%q);
  const expected=points.map(([u,v])=>{
   // Ignore oracle output by adding probabilities across its r distinct values.
   let total=0;
   for(const z of new Set(oracle)){
    let re=0,im=0;
    points.forEach(([a,b],i)=>{if(oracle[i]===z){
     const phase=2*Math.PI*(u*a+v*b)/r;re+=Math.cos(phase)/(r*r);im+=Math.sin(phase)/(r*r);
    }});
    total+=re*re+im*im;
   }
   return total;
  });
  dlog.run({r:String(r),s:String(s)})[0].distribution!.p.forEach((p,i)=>close(p,expected[i]));
 }
});

test('one-ancilla Ramsey probe equals controlled phase kickback followed by a basis-changing circuit',()=>{
 for(const phi of [.11,.25,.375,.7])for(const k of [1,2,4,8,16])for(const axis of ['X','Y']){
  // Target |1> acquires U phase on the controlled branch; multiply repeatedly.
  let phase=c(1);const z=expi(2*Math.PI*phi);
  for(let j=0;j<k;j++)phase=c(phase.re*z.re-phase.im*z.im,phase.re*z.im+phase.im*z.re);
  const probe=[c(Math.SQRT1_2),scale(phase,Math.SQRT1_2)];
  const measured=matVec(H,axis==='Y'?matVec(dagger(S),probe):probe);
  const result=ramsey.run({phi:String(phi),k:String(k),axis})[0];
  probs(measured).forEach((p,i)=>close(result.distribution!.p[i],p));
  close(numbers(result,'Mean'),probs(measured)[0]-probs(measured)[1],1e-6);
 }
});

test('Johnson marks, degree and spectral gap match an explicit eight-item subset graph',()=>{
 const pop=(x:number)=>x.toString(2).split('1').length-1;
 for(const r of [2,3,4,5,6]){
  const sets=integers(256).filter(i=>pop(i)===r);
  const neighbors=sets.map(x=>sets.map((y,i)=>[y,i]).filter(([y])=>pop(x^y)===2).map(([,i])=>i));
  const degree=neighbors[0].length;
  assert.ok(neighbors.every(a=>a.length===degree));
  // Power iteration on the lazy walk orthogonal to the uniform vector.
  let v=sets.map((_,i)=>i-(sets.length-1)/2);
  let eigenvalue=0;
  for(let step=0;step<150;step++){
   const w=v.map((x,i)=>(x+neighbors[i].reduce((sum,j)=>sum+v[j],0)/degree)/2);
   const mean=w.reduce((a,b)=>a+b,0)/w.length;
   const centered=w.map(x=>x-mean),norm=Math.hypot(...centered);
   eigenvalue=norm/Math.hypot(...v);
   v=centered.map(x=>x/norm);
  }
  for(const pattern of ['One pair','Two pairs','All distinct']){
   const marks=sets.filter(x=>pattern!=='All distinct'&&((x&3)===3||(pattern==='Two pairs'&&(x&12)===12))).length;
   const result=johnson.run({r:String(r),pattern})[0];
   close(numbers(result,'Vertices'),sets.length);
   close(numbers(result,'Marked vertices'),marks);
   close(numbers(result,'Neighbors per vertex'),degree);
   close(numbers(result,'Marked fraction'),marks/sets.length,1e-6);
   close(numbers(result,'Nonlazy spectral gap'),2*(1-eigenvalue),1e-6);
  }
 }
});
