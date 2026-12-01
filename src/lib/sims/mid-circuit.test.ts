import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { checkLabs,close,state } from './gate-lab-checks.ts';
import { guess } from './mid-circuit.ts';

const {run}=await checkLabs(['mid-circuit']);
test('all feed-forward settings match independent joint and branch probabilities and amplitudes',()=>{
 const r=Math.SQRT1_2;
 const named:Record<string,[number,number]>={'0':[1,0],'1':[0,1],'+':[r,r],'−':[r,-r]};
 for(const [start,[a,b]] of Object.entries(named))for(const act of ['X on q1 if 1','Reset q0','Do nothing']){
  const steps=run('mid-circuit',{start,act});
  assert.equal(steps[0].title,'Prepare with CNOT');
  state(steps[0].state!,[a,0,0,b].map(x=>q.c(x)));
  const expected=[a*a,0,0,0];
  expected[act==='X on q1 if 1'?2:act==='Reset q0'?1:3]=b*b;
  steps.at(-1)!.distribution!.p.forEach((p,i)=>close(p,expected[i]));
  const branches=steps.slice(1,-1);
  assert.equal(branches.length,Number(a!==0)+Number(b!==0));
  branches.forEach(s=>{
   const m=Number(s.condition!.outcome.at(-1)),amp=m===0?a:b;
   close(s.condition!.p,amp*amp);
   state(s.state!,[0,1,2,3].map(i=>q.c(i===3*m?Math.sign(amp):0)));
  });
 }
 assert.equal(guess.choices[guess.answer],'0%');
});
