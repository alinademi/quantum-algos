import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { fredkin,guess } from './fredkin.ts';

import { checkLabs,state,close } from './gate-lab-checks.ts';
const {last}=await checkLabs(['fredkin']);
test('Toffoli and Fredkin reproduce truth tables on all eight inputs',()=>{
 for(let i=0;i<8;i++){
  state(g.apply(q.basis(3,i),g.ccx(0,1,2)),q.basis(3,i>=6?i^1:i));
  const j=i<4?i:4+((i&1)<<1)+((i&2)>>1);
  state(g.apply(q.basis(3,i),fredkin),q.basis(3,j));
  state(g.runOps(q.basis(3,i),[g.cx(1,2),g.ccx(0,2,1),g.cx(1,2)]),q.basis(3,j));
 }
});

test('the coherent example preserves total Hamming-weight distribution and Guess is independent',()=>{
 const expected=q.basis(3,1).map((z,i)=>q.c(i===1||i===6?Math.SQRT1_2:0));
 for(const method of ['Direct','Three controlled operations']){
  const s=last('fredkin',{control:'+',targets:'01',method}).state!;
  state(s,expected);
  q.probs(s).forEach((p,i)=>close(p,i===1||i===6?.5:0));
 }
 const weights=(s:q.State)=>{const p=[0,0,0,0];q.probs(s).forEach((x,i)=>p[(i&1)+((i>>1)&1)+((i>>2)&1)]+=x);return p;};
 const s=g.product('+','+','+i');
 weights(g.apply(s,fredkin)).forEach((p,i)=>close(p,weights(s)[i]));
 assert.equal(guess.choices[guess.answer],'001 and 110');
});
