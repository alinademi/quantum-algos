import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { stderr, shotStudy } from './shots.ts';

import { checkLabs,close } from './gate-lab-checks.ts';
await checkLabs(['shots']);
test('shot uncertainty follows the binomial standard error, including deterministic endpoints',()=>{
 close(stderr(.5,100),.05);close(stderr(.5,10000),.005);close(stderr(1,100),0);close(stderr(0,100),0);
 const counts=q.sample([0,1,0],100,()=>0.5);assert.deepEqual(counts,[0,100,0]);
});
test('seeded Born frequencies and RMS shrink with shot count',()=>{const p=.25;const n=20000;close(q.sample([1-p,p],n,q.rng(42))[1]/n,p,.015);const a=shotStudy(90,q.rng(921));for(const r of a){close(r.error/r.predicted,1,.35);assert.equal(r.fractions.length,64);close(r.fractions[0],r.ones/r.n);close(r.error,Math.sqrt(r.fractions.reduce((sum,f)=>sum+(f-r.p)**2,0)/64));}close(a[0].predicted/a[1].predicted,2);assert.ok(a[3].error<a[0].error/4);assert.ok(shotStudy(0,q.rng(1)).every(r=>r.ones===0));});

import { guess, lab, shotSizes, shotAngles } from './shots.ts';
test('shot study is independently checked by deterministic threshold draws and exact batch arithmetic',()=>{
 // At 60° p=1/4. Every four consecutive random values contain two >=3/4.
 let j=0;
 const draws=[0,.2,.75,.9];
 const results=shotStudy(60,()=>draws[j++%4],2);
 assert.equal(j,2*(100+400+1600+6400));
 assert.deepEqual(results.map(x=>x.n),[100,400,1600,6400]);
 for(const r of results){
  assert.equal(r.p,.25);assert.equal(r.ones,r.n/2);
  assert.deepEqual(r.fractions,[.5,.5]);
  assert.equal(r.error,.25);
  close(r.predicted,Math.sqrt(3/(16*r.n)),1e-14);
 }
 // At deterministic endpoints even the extreme valid random endpoints cannot return the impossible result.
 for(const theta of [0,360,-360,720,180,-180,540]){
  const ones=Math.abs(theta%360)===180;
  const r=shotStudy(theta,()=>ones?0:1-Number.EPSILON,1);
  for(const row of r){assert.equal(row.ones,ones?row.n:0);assert.equal(row.predicted,0);assert.equal(row.error,0);}
 }
 assert.equal(guess.choices[guess.answer],'Half as large');
 assert.deepEqual(lab.controls[0].options.map(o=>o.value),shotAngles);
 for(const [angle,expected] of [['90',.5],['30',(2-Math.sqrt(3))/4],['60',.25],['120',.75],['0',0],['180',1]] as const){
  const rows=lab.run({angle})[0].rows!;
  close(Number(rows[0].value),expected,1e-6);
  assert.deepEqual(rows.slice(1).map(r=>r.label),shotSizes.map(n=>'Standard error at '+n+' shots'));
  for(const [i,n] of shotSizes.entries())close(Number(rows[i+1].value),Math.sqrt(expected*(1-expected)/n),1e-6);
 }
});

test('invalid sample-size, probability and batch settings are rejected rather than silently reporting NaN',()=>{
 for(const p of [-1,1.1,NaN,Infinity])assert.throws(()=>stderr(p,100),RangeError);
 for(const n of [-1,0,1.5,NaN,Infinity,Number.MAX_SAFE_INTEGER+1])assert.throws(()=>stderr(.5,n),RangeError);
 for(const batches of [0,-1,1.5,NaN,Infinity])assert.throws(()=>shotStudy(90,()=>.5,batches),RangeError);
 assert.throws(()=>shotStudy(Infinity,()=>.5),RangeError);
});
