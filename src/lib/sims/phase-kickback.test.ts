import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { probability } from './gate-lab.ts';
import { checkLabs,close,state,value } from './gate-lab-checks.ts';
const {run,last}=await checkLabs(['phase-kickback']);
test('X eigenstates acquire opposite phases; basis targets become entangled',()=>{
 for(const [target,expected] of [['−',1],['+',0],['0',.5],['1',.5]] as const){
  const steps=run('phase-kickback',{eigen:target});
  close(probability(steps[2].state!,0),expected);
  assert.equal(steps[1].rows!.find(r=>r.label==='Target eigenstate?')!.value,target==='−'||target==='+'?'Yes':'No');
 }
});
test('P kickback gives sin squared half-angle odds for every angle, with target |1⟩ intact',()=>{
 for(const angle of ['0','45','90','180']){
  const phi=+angle*Math.PI/180,steps=run('phase-kickback',{mode:'P',eigen:'1',angle});
  state(steps[1].state!,q.tensor([q.c(Math.SQRT1_2),q.scale(q.expi(phi),Math.SQRT1_2)],q.ket1()));
  close(probability(steps[2].state!,0),Math.sin(phi/2)**2);
  close(value(steps[2],'p(control = 1) = sin²(φ/2)'),Math.sin(phi/2)**2,1e-6);
  close(probability(last('phase-kickback',{mode:'P',eigen:'0',angle}).state!,0),0);
 }
});

test('general control X expectation includes its initial off-diagonal coherence',()=>{
 for(const control of [q.ket0(),q.plus(),q.fromBloch(.83,1.12)])for(const target of [q.ket0(),q.fromBloch(1.2,-.6)])for(const u of [q.I,q.X,q.P(.72),q.RY(.37)]){
  const [a,b]=control;
  const out=q.tensor(control,target);
  const transformed=out.slice(0,2).concat(q.matVec(u,out.slice(2)));
  const actual=q.inner(transformed,q.matVec(q.kron(q.X,q.I),transformed)).re;
  const overlap=q.inner(target,q.matVec(u,target));
  close(actual,2*q.mul(q.mul(q.conj(a),b),overlap).re);
  const afterH=q.matVec(q.kron(q.H,q.I),transformed);
  close(probability(afterH,0),(1-actual)/2);
 }
 const controlZero=q.tensor(q.ket0(),q.ket0());
 close(q.inner(controlZero,q.matVec(q.kron(q.X,q.I),controlZero)).re,0);
});

import { guess } from './phase-kickback.ts';
test('independent scalar amplitude and eigenphase checks for every menu setting',()=>{
 const r=Math.SQRT1_2;
 const named:Record<string,[number,number]>={'0':[1,0],'1':[0,1],'+':[r,r],'−':[r,-r]};
 for(const mode of ['X','P'])for(const [eigen,[u,v]] of Object.entries(named))for(const angle of ['0','45','90','180']){
  const phi=+angle*Math.PI/180;
  const [w0,w1]=mode==='X'?[v,u]:[u,v*Math.cos(phi)];
  const z=mode==='X'?0:v*Math.sin(phi);
  const steps=run('phase-kickback',{mode,eigen,angle});
  state(steps[1].state!,[q.c(r*u),q.c(r*v),q.c(r*w0),q.c(r*w1,r*z)]);
  state(steps[2].state!,[q.c((u+w0)/2),q.c((v+w1)/2,z/2),q.c((u-w0)/2),q.c((v-w1)/2,-z/2)]);
  const isEigen=mode==='X'?(eigen==='+'||eigen==='−'):(angle==='0'||eigen==='0'||eigen==='1');
  assert.equal(steps[1].rows!.find(row=>row.label==='Target eigenstate?')!.value,isEigen?'Yes':'No');
  const expected=((u-w0)**2+(v-w1)**2+z*z)/4;
  close(probability(steps[2].state!,0),expected);
  if(isEigen){
   const phase=mode==='X'?(eigen==='−'?180:0):eigen==='1'?+angle:0;
   assert.match(steps[1].rows!.find(row=>row.label==='Control before H')!.value,new RegExp('φ = '+phase+'°$'));
   close(value(steps[2],'p(control = 1) = sin²(φ/2)'),expected,1e-6);
  }else close(value(steps[2],'p(control = 1) = (1 − Re⟨u|U|u⟩)/2'),expected,1e-6);
 }
 assert.equal(guess.choices[guess.answer],'100%');
});
