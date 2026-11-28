import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { landauer } from './reversible.ts';

import { checkLabs,close,state } from './gate-lab-checks.ts';
const {run}=await checkLabs(['reversible']);
test('Landauer bound uses exact SI Boltzmann constant and scales linearly with temperature',()=>{
 close(landauer(300)/1e-21,2.870978885,1e-7);close(landauer(4)/landauer(1),4);
});
test('Toffoli lab preserves both inputs and flips target only for 11',()=>{for(const input of g.bits(3)){const first=run('reversible',{input})[2].state!;const i=parseInt(input,2);state(first,q.basis(3,i>=6?i^1:i));}});

test('Fredkin preserves all information and computes AND into a zero target',()=>{for(const input of g.bits(3)){const steps=run('reversible',{input,gate:'Fredkin'});const [a,b,t]=[...input].map(Number);state(steps[2].state!,q.basis(3,4*a+2*(a?t:b)+(a?b:t)));state(steps[3].state!,g.bstate(input));}});

test('classical NAND, AND and NOT outputs are available with constant inputs',()=>{for(const a of [0,1])for(const b of [0,1]){const t=run('reversible',{input:''+a+b+1,gate:'Toffoli'})[2];close(g.probability(t.state!,2),1-a*b);const f=run('reversible',{input:''+a+b+0,gate:'Fredkin'})[2];close(g.probability(f.state!,2),a*b);}for(const a of [0,1]){const f=run('reversible',{input:''+a+'01',gate:'Fredkin'})[2];close(g.probability(f.state!,2),1-a);}});

test('uniform-input AND loses conditional entropy; reversible gates have no logical erasure',()=>{
 for(const gate of ['Toffoli','Fredkin'])for(const input of g.bits(3)){
  const steps=run('reversible',{input,gate});
  const lost=steps[0].rows!.find(r=>r.label==='Bits AND erases on uniform inputs')!;
  close(Number(lost.value),.75*Math.log2(3),1e-5);
  assert.ok(steps[0].rows!.some(r=>r.label==='Landauer bound per erased unbiased bit (J)'));
  for(const s of steps.slice(2))assert.equal(s.rows!.find(r=>r.label==='Logical erasure')?.value,'Reversible: 0 bits erased, no Landauer floor');
 }
});
