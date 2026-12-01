import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';

import { checkLabs,close,state,value } from './gate-lab-checks.ts';
const {run,last}=await checkLabs(['deferred-measurement']);
test('reusing the measured wire: record and final bits match',()=>{const steps=run('deferred-measurement',{reuse:'Yes'});const expected=[.25,0,0,.25,.25,0,0,.25];for(const i of [1,3])steps[i].distribution!.p.forEach((x,j)=>close(x,expected[j]));});

test('the deferred circuit preserves a Pauli coherence witness absent from the early mixture',()=>{for(const reuse of ['No','Yes']){const s=last('deferred-measurement',{a:'+',b:'0',reuse}),name=reuse==='Yes'?'ZXX':'XX';close(value(s,'Maximum probability gap'),0);close(value(s,name+' expectation after early measurement'),0);close(value(s,name+' expectation before deferred measurement'),1);}});

test('the retained record prevents false interference when q0 is reused',()=>{const s=last('deferred-measurement',{a:'+',b:'+',reuse:'Yes'});close(value(s,'q0 P(0), early measurement'),.5);close(value(s,'q0 P(0), retained helper'),.5);close(value(s,'q0 P(0), omit helper (incorrect alternative)'),1);});

import { guess } from './deferred-measurement.ts';
test('all settings match independent coherent amplitudes, joint probabilities and witnesses',()=>{
 const r=Math.SQRT1_2;
 const named:Record<string,[number,number]>={'0':[1,0],'1':[0,1],'+':[r,r],'−':[r,-r]};
 for(const [a,[x,y]] of Object.entries(named))for(const b of ['0','1','+'])for(const reuse of ['No','Yes']){
  const [u,v]=named[b],steps=run('deferred-measurement',{a,b,reuse});
  const expected=reuse==='No'?[x*u,x*v,y*v,y*u]:[x*u,y*v,x*v,y*u,x*u,-y*v,x*v,-y*u].map(z=>r*z);
  state(steps[2].state!,expected.map(z=>q.c(z)));
  for(const i of [1,3])steps[i].distribution!.p.forEach((p,j)=>close(p,expected[j]**2));
  const lastStep=steps[3],name=reuse==='Yes'?'ZXX':'XX';
  close(value(lastStep,name+' expectation after early measurement'),0);
  close(value(lastStep,name+' expectation before deferred measurement'),2*x*y,1e-6);
  if(reuse==='Yes'){
   close(value(lastStep,'q0 P(0), early measurement'),.5);
   close(value(lastStep,'q0 P(0), retained helper'),.5);
   close(value(lastStep,'q0 P(0), omit helper (incorrect alternative)'),.5+2*x*y*u*v,1e-6);
  }
 }
 assert.equal(guess.choices[guess.answer],'50%');
});
