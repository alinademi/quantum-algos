import test from 'node:test';
import assert from 'node:assert/strict';

import { checkLabs,close,state,value } from './gate-lab-checks.ts';
const {run,last}=await checkLabs(['gate-teleportation', 'mbqc']);
test('magic-state injection and one-way measurement: corrected branches attain target fidelity; omission can fail',()=>{
 for(const input of ['0','1','+','−','+i'])for(const id of ['gate-teleportation','mbqc']){
  const out=run(id,{input});for(const step of out.slice(-2))close(Number(step.rows!.at(-1)!.value),1);
 }
 assert.ok(Number(last('gate-teleportation',{input:'+',correct:'No'}).rows![0].value)<.99);
 assert.ok(Number(last('mbqc',{input:'0',correct:'No',angle:'0'}).rows![0].value)> .99); // X|+> = |+>
 assert.ok(Number(last('mbqc',{input:'+',correct:'No',angle:'0'}).rows![0].value)<.01);
});

test('uncorrected branches equal T and T dagger up to their known global phases',async()=>{const q=await import('../quantum.ts');const g=await import('./gate-lab.ts');for(const input of ['0','1','+','−','+i']){const s=run('gate-teleportation',{input,correct:'No'});const a=g.ket(input);state(s.at(-2)!.state!,q.matVec(q.T,a));state(s.at(-1)!.state!,q.matVec(q.dagger(q.T),a).map(z=>q.mul(q.expi(Math.PI/4),z)));}});

test('all injection branches agree with scalar amplitude derivation',async()=>{
 const q=await import('../quantum.ts');const g=await import('./gate-lab.ts');
 const w=q.c(Math.SQRT1_2,Math.SQRT1_2);
 for(const input of ['0','1','+','−','+i'])for(const correct of ['Yes','No']){
  const [a,b]=g.ket(input),steps=run('gate-teleportation',{input,correct}),branches=steps.slice(-2);
  state(branches[0].state!,[a,q.mul(w,b)]);
  state(branches[1].state!,[q.mul(w,a),correct==='Yes'?q.mul(q.c(0,1),b):b]);
  branches.forEach(step=>close(step.condition!.p,.5));
  close(Number(branches[0].rows![0].value),1);
  close(Number(branches[1].rows![0].value),correct==='Yes'?1:q.abs2(a)**2+q.abs2(b)**2);
 }
});

test('Guess answer matches the independent derivation',async()=>{const {guess}=await import('./gate-teleportation.ts');const assert=(await import('node:assert/strict')).default;assert.equal(guess.answer,1);});
