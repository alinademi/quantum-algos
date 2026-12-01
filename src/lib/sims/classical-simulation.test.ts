import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { storage,mpsSlots,formatBytes } from './classical-simulation.ts';

import { checkLabs,state } from './gate-lab-checks.ts';
const {last}=await checkLabs(['classical-simulation']);
test('dense storage is exact integer arithmetic; 30 qubits needs 16 GiB',()=>assert.equal(storage(30),16n*1024n**3n));
test('open-boundary MPS slot count and example amplitudes',()=>{for(const n of [10,20,30,40,50]){assert.equal(mpsSlots(n,'Product'),2*n);assert.equal(mpsSlots(n,'GHZ'),4+8*(n-2)+4);}state(last('classical-simulation',{shape:'Product'}).state!,Array(16).fill(q.c(.25)));state(last('classical-simulation',{shape:'GHZ'}).state!,Array.from({length:16},(_,i)=>q.c(i===0||i===15?Math.SQRT1_2:0)));});

test('crossed Bell pairs have exponential middle cut rank in fixed order; T product has dimension one',async()=>{const {memory,bondDimension}=await import('./classical-simulation.ts');assert.equal(bondDimension(10,5,'Crossed Bell pairs'),32);assert.equal(mpsSlots(4,'Crossed Bell pairs'),40);assert.equal(memory(50,'T product').bond,1);assert.equal(memory(50,'T product').stabilizer,false);state(last('classical-simulation',{shape:'Crossed Bell pairs'}).state!,Array.from({length:16},(_,i)=>q.c([0,5,10,15].includes(i)?.5:0)));});

test('permuting the Bell pairs from crossed to neighboring reduces their exact bond dimensions',async()=>{const {memory,bondDimension,sampleState}=await import('./classical-simulation.ts');assert.equal(memory(50,'Neighbor Bell pairs').mps,16n*200n);assert.equal(memory(50,'Crossed Bell pairs').generatorBytes,632);for(let k=1;k<50;k++)assert.equal(bondDimension(50,k,'Neighbor Bell pairs'),k%2?2:1);state(sampleState('Neighbor Bell pairs','Z'),Array.from({length:16},(_,i)=>q.c([0,3,12,15].includes(i)?.5:0)));state(sampleState('Product','X'),q.basis(4,0));assert.ok(q.probs(sampleState('T product','X'))[0]<.6);});

test('memory labels retain exact byte counts and use binary units',()=>{
 assert.equal(formatBytes(storage(30)),'16 GiB (17,179,869,184 bytes)');
 assert.equal(formatBytes(storage(50)),'16 PiB (18,014,398,509,481,984 bytes)');
 assert.equal(formatBytes(3200n),'3.125 KiB (3,200 bytes)');
 assert.equal(formatBytes(632n),'632 bytes');
});

test('all memory menus match independent crossing count and reject invalid requests',async()=>{
 const {memory,shapes,bondDimension,sampleState}=await import('./classical-simulation.ts');
 for(const n of [10,20,30,40,50])for(const shape of shapes){
  const pairs=shape==='Crossed Bell pairs'?Array.from({length:n/2},(_,i)=>[i,i+n/2]):shape==='Neighbor Bell pairs'?Array.from({length:n/2},(_,i)=>[2*i,2*i+1]):[];
  const ranks=Array.from({length:n+1},(_,k)=>shape==='GHZ'&&k>0&&k<n?2n:2n**BigInt(pairs.filter(([a,b])=>a<k&&b>=k).length));
  assert.equal(memory(n,shape).mps,Array.from({length:n},(_,k)=>32n*ranks[k]*ranks[k+1]).reduce((a,b)=>a+b,0n));
  assert.equal(memory(n,shape).bond,Number(ranks[n/2]));
 }
 assert.throws(()=>bondDimension(3,1,'Crossed Bell pairs'));assert.throws(()=>bondDimension(4,5,'GHZ'));assert.throws(()=>memory(4,'Unknown'));assert.throws(()=>sampleState('GHZ','Y'));
});
