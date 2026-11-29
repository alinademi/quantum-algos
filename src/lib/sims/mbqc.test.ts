import test from 'node:test';
import assert from 'node:assert/strict';
import * as g from './gate-lab.ts';
import * as q from '../quantum.ts';

import { checkLabs,close,state,all,value } from './gate-lab-checks.ts';
import {chain} from './mbqc.ts';
const {run,last}=await checkLabs(['gate-teleportation', 'mbqc']);
test('magic-state injection and one-way measurement: corrected branches attain target fidelity; omission can fail',()=>{
 for(const input of ['0','1','+','−','+i'])for(const id of ['gate-teleportation','mbqc']){
  const out=run(id,{input});for(const step of out.slice(-2))close(Number(step.rows!.at(-1)!.value),1);
 }
 assert.ok(Number(last('gate-teleportation',{input:'+',correct:'No'}).rows![0].value)<.99);
 assert.ok(value(last('mbqc',{input:'0',correct:'No',angle:'0'}),'Fidelity of displayed state |⟨ψ|φ⟩|²')> .99); // X|+> = |+>
 assert.ok(value(last('mbqc',{input:'+',correct:'No',angle:'0'}),'Fidelity of displayed state |⟨ψ|φ⟩|²')<.01);
});
test('adaptive angle sign yields target in all branches; omission can fail',()=>{for(const input of g.kets)for(const a of [.37,.91]){const bs=chain(g.ket(input),a,.77,true);for(const b of bs){close(b.p,.25);close(b.fidelity,1);close(b.angle,b.m?-.77:.77);}}assert.ok(chain(g.ket('0'),.3,.77,false).some(b=>b.fidelity<.9));});
test('at Clifford angles unadapted measurement requires only the tracked Pauli frame',()=>{for(const input of g.kets)for(const b of [0,Math.PI/2,Math.PI])for(const r of chain(g.ket(input),.37,b,false)){close(r.fidelity,1);assert.equal(r.frameK,r.k^(b===Math.PI/2?r.m:0));}});

test('every displayed MBQC state has its own fidelity to the intended target',()=>{
 for(const input of g.kets.filter(k=>k!=='−i'))for(const angle of ['0','45','90','180'])for(const correct of ['Yes','No'])for(const mode of ['One edge','Two edges'])for(const beta of ['0','45','90','180'])for(const adapt of ['Yes','No']){
  let target=q.matVec(q.H,q.matVec(q.RZ(-g.deg(angle)),g.ket(input)));
  if(mode==='Two edges')target=q.matVec(q.H,q.matVec(q.RZ(-g.deg(beta)),target));
  const branches=run('mbqc',{input,angle,correct,mode,beta,adapt}).slice(mode==='Two edges'?-4:-2);
  for(const step of branches){
   const expected=q.abs2(q.inner(target,step.state!));
   close(value(step,'Fidelity of displayed state |⟨ψ|φ⟩|²'),expected,1e-6);
   close(value(step,correct==='Yes'?'Fidelity after interpreting Pauli frame |⟨ψ|φ⟩|²':'Fidelity of raw physical state |⟨ψ|φ⟩|²'),expected,1e-6);
  }
 }
});

test('magic injection and both MBQC modes expose the correct branch probability and accepted-shot count',()=>{
 for(const input of ['+','0','1','+i','−'])for(const correct of ['Yes','No']){
  const injection=run('gate-teleportation',{input,correct});
  injection.slice(-2).forEach((step,k)=>{
   assert.equal(step.condition!.outcome,'magic qubit = '+k);
   close(step.condition!.p,injection.at(-3)!.distribution!.p[k]);
   assert.match(g.shotDescription(step,100),/branch probability 0.5; expected raw attempts ≈ 200/);
  });
  for(const mode of ['One edge','Two edges'])for(const angle of ['0','45','90','180'])for(const beta of ['0','45','90','180'])for(const adapt of ['Yes','No']){
   const steps=run('mbqc',{input,correct,mode,angle,beta,adapt}),n=mode==='Two edges'?4:2,branches=steps.slice(-n),measurement=steps.at(-n-1)!;
   assert.ok(!measurement.condition);
   branches.forEach((step,i)=>{
    assert.equal(step.condition!.outcome,n===4?'m = '+(i>>1)+', k = '+(i&1):'m = '+i);
    close(step.condition!.p,measurement.distribution!.p[i]);
    assert.match(g.shotDescription(step,100),n===4?/branch probability 0.25; expected raw attempts ≈ 400/:/branch probability 0.5; expected raw attempts ≈ 200/);
   });
  }
 }
});
