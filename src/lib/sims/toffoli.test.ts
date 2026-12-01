import test from 'node:test';
import assert from 'node:assert/strict';
import { guess } from './toffoli.ts';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { fredkin } from './fredkin.ts';

import { checkLabs,state,matrix } from './gate-lab-checks.ts';
const {run}=await checkLabs(['toffoli']);
test('Toffoli and Fredkin reproduce truth tables on all eight inputs',()=>{
 for(let i=0;i<8;i++){
  state(g.apply(q.basis(3,i),g.ccx(0,1,2)),q.basis(3,i>=6?i^1:i));
  const j=i<4?i:4+((i&1)<<1)+((i&2)>>1);
  state(g.apply(q.basis(3,i),fredkin),q.basis(3,j));
  state(g.runOps(q.basis(3,i),[g.cx(1,2),g.ccx(0,2,1),g.cx(1,2)]),q.basis(3,j));
 }
});
test('three CNOTs swap two wires for every input',()=>{matrix(g.fullMatrix(3,[g.cx(0,1),g.cx(1,0),g.cx(0,1)]),q.kron(g.SWAP,q.I));});

test('Toffoli and SWAP lab steps follow their exact Boolean truth tables',()=>{
 const label=(i:number)=>i.toString(2).padStart(3,'0');
 for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let t=0;t<2;t++){
  const start=label(4*a+2*b+t);
  for(const [mode,expected] of [
   ['Toffoli',[4*a+2*b+t,4*a+2*b+(t^(a*b)),4*a+2*b+t]],
   ['SWAP via CNOTs',[4*a+2*b+t,4*a+2*(a^b)+t,4*b+2*(a^b)+t,4*b+2*a+t]]
  ] as const){
   const steps=run('toffoli',{mode,start});
   assert.equal(steps.length,expected.length);
   for(let j=0;j<steps.length;j++)assert.deepEqual(q.probs(steps[j].state!),Array.from({length:8},(_,i)=>+(i===expected[j])));
  }
 }
 assert.equal(guess.choices[guess.answer],'111');
});
