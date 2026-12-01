import test from 'node:test';
import * as q from '../quantum.ts';

import { checkLabs,close,state,value } from './gate-lab-checks.ts';
const {run}=await checkLabs(['parity-measurement']);
test('parity measurement preserves coherence inside parity subspaces, including sign',()=>{
 const s=run('parity-measurement',{a:'−',b:'+'});close(s[3].distribution!.p[0],.5);close(s[3].distribution!.p[1],.5);
 const even=q.basis(3,0).map((x,i)=>q.c(i===0?Math.SQRT1_2:i===6?-Math.SQRT1_2:0));
 const odd=q.basis(3,0).map((x,i)=>q.c(i===3?Math.SQRT1_2:i===5?-Math.SQRT1_2:0));
 state(s[4].state!,even);state(s[5].state!,odd);
});

test('the two methods have equal parity odds but individual bit records destroy the XX correlation',()=>{const s=run('parity-measurement',{a:'+',b:'+'});for(const step of s.slice(-2)){close(value(step,'XX expectation, measure parity only'),1);close(value(step,'XX expectation, measure both Z values'),0);}});

test('X readout samples a signed parity witness for each allowed branch',()=>{for(const [a,expected] of [['+',1],['−',0]] as const){const s=run('parity-measurement',{a,b:'+',readout:'X basis'});for(const step of s.slice(-2)){const p=q.probs(step.state!).reduce((t,p,i)=>t+((i>>2)===(i>>1&1)?p:0),0);close(p,expected);}}});

import assert from 'node:assert/strict';
import { guess } from './parity-measurement.ts';
test('every parity setting matches independent branch probabilities, kets and readout witness',()=>{
 const r=Math.SQRT1_2;
 const named:Record<string,[number,number]>={'0':[1,0],'1':[0,1],'+':[r,r],'−':[r,-r]};
 for(const [a,[x,y]] of Object.entries(named))for(const [b,[u,v]] of Object.entries(named))for(const readout of ['Z basis','X basis']){
  const steps=run('parity-measurement',{a,b,readout});
  const t=[x*u,0,0,x*v,0,y*u,y*v,0];
  state(steps[2].state!,t.map(z=>q.c(z)));
  const p=[(x*u)**2+(y*v)**2,(x*v)**2+(y*u)**2];
  steps[3].distribution!.p.forEach((v,i)=>close(v,p[i]));
  let next=4;
  for(let bit=0;bit<2;bit++){
   if(p[bit]===0)continue;
   const step=steps[next++];
   close(step.condition!.p,p[bit]);
   assert.match(step.condition!.outcome,new RegExp('helper = '+bit));
   const branch=t.map((z,i)=>i%2===bit?z/Math.sqrt(p[bit]):0);
   close(value(step,'XX expectation, measure parity only'),bit===0?2*branch[0]*branch[6]:2*branch[3]*branch[5],1e-6);
   close(value(step,'XX expectation, measure both Z values'),0);
   const expected=readout==='Z basis'?branch:branch.map((_,i)=>branch.reduce((sum,z,j)=>{
    if(i%2!==j%2)return sum;
    const sign=(((i>>2)&1)*((j>>2)&1)+((i>>1)&1)*((j>>1)&1))%2?-1:1;
    return sum+sign*z/2;
   },0));
   state(step.state!,expected.map(z=>q.c(z)));
  }
  assert.equal(next,steps.length);
 }
 assert.equal(guess.choices[guess.answer],'100%');
});
