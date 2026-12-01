import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { landauer,guess } from './reversible.ts';

import { checkLabs,close,state } from './gate-lab-checks.ts';
const {run}=await checkLabs(['reversible']);
test('Landauer bound uses exact SI Boltzmann constant and scales linearly with temperature',()=>{
 for(const [T,J] of [[300,2.870978885078724e-21],[77,7.368845805035391e-22],[4,3.8279718467716317e-23],[1,9.569929616929079e-24]])close(landauer(T)/J,1,1e-12);
 for(const t of [-1,0,Infinity,NaN])assert.throws(()=>landauer(t),RangeError);
});
test('Toffoli lab preserves both inputs and flips target only for 11',()=>{for(const input of g.bits(3)){const first=run('reversible',{input})[2].state!;const i=parseInt(input,2);state(first,q.basis(3,i>=6?i^1:i));}});

test('Fredkin preserves all information and computes AND into a zero target',()=>{for(const input of g.bits(3)){const steps=run('reversible',{input,gate:'Fredkin'});const [a,b,t]=[...input].map(Number);state(steps[2].state!,q.basis(3,4*a+2*(a?t:b)+(a?b:t)));state(steps[3].state!,g.bstate(input));}});

test('classical NAND, AND and NOT outputs are available with constant inputs',()=>{for(const a of [0,1])for(const b of [0,1]){const t=run('reversible',{input:''+a+b+1,gate:'Toffoli'})[2];close(g.probability(t.state!,2),1-a*b);const f=run('reversible',{input:''+a+b+0,gate:'Fredkin'})[2];close(g.probability(f.state!,2),a*b);}for(const a of [0,1]){const f=run('reversible',{input:''+a+'01',gate:'Fredkin'})[2];close(g.probability(f.state!,2),1-a);}});

test('uniform-input AND loses conditional entropy; reversible gates have no logical erasure',()=>{
 for(const gate of ['Toffoli','Fredkin'])for(const input of g.bits(3))for(const [temp,J] of [['300',2.870978885078724e-21],['77',7.368845805035391e-22],['4',3.8279718467716317e-23],['1',9.569929616929079e-24]] as const){
  const steps=run('reversible',{input,gate,temp});
  const lost=steps[0].rows!.find(r=>r.label==='Bits lost if only AND output is retained (uniform inputs)')!;
  close(Number(lost.value),.75*Math.log2(3),1e-5);
  const heat=steps[0].rows!.find(r=>r.label==='Landauer average heat bound per independent unbiased bit (J)')!;
  close(Number(heat.value)/J,1,5e-5);
  assert.match(steps[0].note,/not heat per AND gate/);
  for(const s of steps.slice(2))assert.equal(s.rows!.find(r=>r.label==='Logical erasure')?.value,'0 logical bits lost; no positive erasure bound. Hardware may dissipate heat.');
 }
});

test('computed Guess preserves both controls for 110',()=>assert.equal(guess.choices[guess.answer],'111'));
