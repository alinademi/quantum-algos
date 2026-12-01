import test from 'node:test';
import assert from 'node:assert/strict';
import { draw } from '../quantum.ts';
import { stepDistribution, type Step } from './gate-lab.ts';
import { lab as dj, guess as djGuess } from './deutsch-jozsa.ts';
import { lab as bv, guess as bvGuess } from './bernstein-vazirani.ts';
import { lab as simon, guess as simonGuess } from './simon.ts';
import { lab as hs, guess as hsGuess } from './hidden-shift.ts';

const list=(n:number)=>Array.from({length:n},(_,i)=>i);
const initial=(n:number,index:number)=>list(2**n).map(i=>Number(i===index));
// Integer Walsh butterfly: exact coefficients with common real scale 2^(-h/2).
const had=(a:number[],n:number,w:number)=>{
 const bit=2**(n-1-w);
 return a.map((_,i)=>i&bit?a[i^bit]-a[i]:a[i]+a[i^bit]);
};
const permute=(a:number[],map:(i:number)=>number)=>{
 const b=a.map(()=>0);a.forEach((x,i)=>b[map(i)]+=x);return b;
};
const parity=(a:number,b:number,n:number)=>{
 const x=a.toString(2).padStart(n,'0'),y=b.toString(2).padStart(n,'0');
 return x.split('').filter((v,i)=>v==='1'&&y[i]==='1').length%2;
};
type OracleState={a:number[],h:number};
const start=(n:number,index:number):OracleState[]=>[{a:initial(n,index),h:0}];
function H(trace:OracleState[],n:number,w:number){const {a,h}=trace.at(-1)!;trace.push({a:had(a,n,w),h:h+1});}
function mapState(trace:OracleState[],fn:(a:number[])=>number[]){const {a,h}=trace.at(-1)!;trace.push({a:fn(a),h});}
function odds(a:number[],h:number,buckets:number){
 const p=list(buckets).map(()=>0);
 a.forEach((v,i)=>p[Math.floor(i/(a.length/buckets))]+=v*v/2**h);
 return p;
}
function checkDistribution(p:number[],expected:number[]){
 assert.equal(p.length,expected.length);
 p.forEach((v,i)=>{assert.ok(Math.abs(v-expected[i])<1e-10);if(expected[i]===0)assert.equal(v,0);});
 for(const u of [0,1-Number.EPSILON/2,.125,.5,.875])assert.ok(expected[draw(p,()=>u)]>0);
}
function inspect(steps:Step[],trace:OracleState[],measured:number){
 const stateSteps=steps.filter(s=>s.state);assert.equal(stateSteps.length,trace.length);
 stateSteps.forEach((s,j)=>{
  const {a,h}=trace[j];assert.equal(s.state!.length,a.length);
  a.forEach((v,i)=>{assert.ok(Math.abs(s.state![i].re-v*2**(-h/2))<1e-10);assert.equal(s.state![i].im,0);if(v===0)assert.equal(s.state![i].re,0);});
  checkDistribution(stepDistribution(s,true)!.p,odds(a,h,a.length));
  checkDistribution(stepDistribution(s,false)!.p,odds(a,h,measured));
 });
 if(steps.at(-1)!.distribution){const {a,h}=trace.at(-1)!;checkDistribution(steps.at(-1)!.distribution!.p,odds(a,h,measured));}
}

test('Deutsch-Jozsa all 15 menus: integer oracle and exact Walsh amplitudes at every gate',()=>{
 for(const n of [2,3,4])for(const f of ['Constant 0','Constant 1','Parity','Threshold half','Only zero marked']){
  const N=2**n,t=start(n+1,1);
  const truth=list(N).map(x=>f==='Constant 0'?0:f==='Constant 1'?1:f==='Parity'?x.toString(2).split('').filter(c=>c==='1').length%2:f==='Threshold half'?Number(x>=N/2):Number(x===0));
  for(let i=0;i<=n;i++)H(t,n+1,i);
  mapState(t,a=>permute(a,i=>2*Math.floor(i/2)+((i%2+truth[Math.floor(i/2)])%2)));
  for(let i=0;i<n;i++)H(t,n+1,i);
  const steps=dj.run({n:String(n),f});inspect(steps,t,N);
  assert.equal(Number(steps.at(-1)!.rows!.find(r=>r.label==='Number of ones')!.value),truth.reduce((x,y)=>x+y,0));
 }
 assert.equal(djGuess.choices[djGuess.answer],'9/16');
});
test('Bernstein-Vazirani all 8 masks: physical CNOT actions, strict support at every step',()=>{
 for(let s=0;s<8;s++){
  const secret=s.toString(2).padStart(3,'0'),t=start(4,1);
  for(let i=0;i<4;i++)H(t,4,i);
  for(let i=0;i<3;i++)if(secret[i]==='1')mapState(t,a=>permute(a,j=>(j>>>(3-i))&1?j^1:j));
  for(let i=0;i<3;i++)H(t,4,i);
  inspect(bv.run({secret}),t,8);
 }
 assert.equal(bvGuess.choices[bvGuess.answer],'101');
});
test('Simon all 7 masks: independent pair labels, joint signs and exact equation support',()=>{
 for(let s=1;s<8;s++){
  const secret=s.toString(2).padStart(3,'0'),t=start(6,0);
  for(let i=0;i<3;i++)H(t,6,i);
  const labels=list(8).map(x=>list(8).find(u=>u===x||list(3).every(i=>(((u>>i)&1)+((x>>i)&1))%2===((s>>i)&1)))!);
  assert.equal(new Set(labels).size,4);
  mapState(t,a=>permute(a,i=>8*Math.floor(i/8)+((i%8)^labels[Math.floor(i/8)])));
  for(let i=0;i<3;i++)H(t,6,i);
  const steps=simon.run({secret});inspect(steps,t,8);
  const expected=list(8).map(y=>parity(y,s,3)?0:.25);checkDistribution(steps.at(-1)!.distribution!.p,expected);
  assert.equal(Number(steps.at(-1)!.rows!.find(r=>r.label==='Rank needed')!.value),2);
 }
 assert.equal(simonGuess.choices[simonGuess.answer],'4');
});
test('hidden shift all four masks: literal self-dual signs, every gate strict support',()=>{
 const signs=[1,1,1,-1];
 for(let s=0;s<4;s++){
  const t=start(2,0);
  H(t,2,0);H(t,2,1);mapState(t,a=>a.map((x,i)=>x*signs[i^s]));
  H(t,2,0);H(t,2,1);mapState(t,a=>a.map((x,i)=>x*signs[i]));
  H(t,2,0);H(t,2,1);
  inspect(hs.run({shift:s.toString(2).padStart(2,'0')}),t,4);
 }
 assert.equal(hsGuess.choices[hsGuess.answer],'10');
});
