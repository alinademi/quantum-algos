import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { noScratch,cleanScratch,phaseSequence,costRows,guess } from './multi-controlled.ts';

import { checkLabs,state,matrix,close } from './gate-lab-checks.ts';
const {run,last}=await checkLabs(['multi-controlled']);
test('multi-controlled scratch ladder acts correctly on definite and coherent controls and cleans scratch',()=>{
 for(const count of ['2','3','4'])for(const pattern of ['All 1','First 0','First +'])for(const target of ['0','1']){
  const direct=last('multi-controlled',{count,pattern,target,mode:'Direct gate'}).state!;
  const decomposed=last('multi-controlled',{count,pattern,target,mode:'Clean scratch'}).state!;
  state(decomposed,q.tensor(direct,q.basis(+count-2,0)));
  state(last('multi-controlled',{count,pattern,target,mode:'No scratch (phase ladder)'}).state!,direct);
 }
});
test('no-scratch multi-controlled X is exact on every basis input',()=>{
 for(let n=2;n<=4;n++)matrix(g.fullMatrix(n+1,noScratch(Array.from({length:n},(_,i)=>i),n)),g.control(q.X,n));
});
test('ladder cost is 2k-3 Toffolis and no-scratch parity has 2^(k+1)-1 phases',()=>{for(const k of [2,3,4]){const rows=last('multi-controlled',{count:String(k)}).rows!;assert.equal(Number(rows.find(r=>r.label==='Toffoli count')!.value),2*k-3);assert.equal(Number(rows.find(r=>r.label.startsWith('CNOTs'))!.value),6*(2*k-3));}});

test('cost comparison counts both real circuits for the selected number of controls',()=>{for(const k of [2,3,4]){const rows=run('multi-controlled',{count:String(k)})[0].rows!,get=(label:string)=>Number(rows.find(r=>r.label===label)!.value),m=k+1;assert.equal(get('Shown phase ladder: CNOTs'),(m-2)*2**m+2);assert.equal(get('Shown phase ladder: phase gates'),2**m-1);assert.equal(get('Clean ladder: CNOTs at 6 per Toffoli'),6*(2*k-3));}});

test('phase ladder includes the two local H gates in addition to phase and CNOT gates',()=>{const steps=run('multi-controlled',{count:'4',mode:'No scratch (phase ladder)'});const rows=steps.at(-1)!.rows!,get=(k:string)=>Number(rows.find(r=>r.label===k)!.value);assert.equal(steps.length-1,get('CNOT count')+get('Phase gates')+get('Hadamards'));assert.equal(get('Hadamards'),2);});

test('clean ladder matches literal Boolean map on every clean-input basis column, including complex reference',()=>{
 for(const k of [2,3,4]){
  const scratch=k-2, n=k+1+scratch,ops=cleanScratch(k);
  assert.equal(ops.length,2*k-3);
  assert.ok(ops.every(o=>o.name==='Toffoli'));
  for(const o of ops)matrix(q.matMul(q.dagger(o.matrix),o.matrix),g.eye(8));
  for(let i=0;i<2**(k+1);i++){
   const j=(i>>1)===(2**k-1)?i^1:i;
   state(g.runOps(q.basis(n,i<<scratch),ops),q.basis(n,j<<scratch));
  }
 }
 const s=q.basis(6,0).map((z,i)=>q.c(i===0b111001?Math.SQRT1_2:0,i===0b011000?Math.SQRT1_2:0));
 const expected=q.basis(6,0).map((z,i)=>q.c(i===0b111101?Math.SQRT1_2:0,i===0b011000?Math.SQRT1_2:0));
 state(g.runOps(s,cleanScratch(3)),expected);
 close(q.norm2(expected),1);
});
test('phase ladder evaluates actual gate sequence and preserves exact forbidden support for all basis inputs',()=>{
 for(const k of [2,3,4]){
  const n=k+1,controls=Array.from({length:k},(_,i)=>i),ops=noScratch(controls,k);
  for(let i=0;i<2**n;i++){
   const s=q.basis(n,i),j=(i>>1)===(2**k-1)?i^1:i,steps=phaseSequence(s,controls,k);
   let ordinary=s;
   ops.forEach((o,l)=>{ordinary=g.apply(ordinary,o);state(steps[l+1].state!,ordinary)});
   const actual=steps.at(-1)!.state!;
   state(actual,q.basis(n,j));
   const p=q.probs(actual);
   p.forEach((v,l)=>{if(l!==j)assert.equal(v,0);else close(v,1)});
   assert.equal(q.draw(p,()=>0),j);
  }
 }
 for(const k of [2,3,4])for(const target of ['0','1']){
  const p=q.probs(last('multi-controlled',{count:String(k),mode:'No scratch (phase ladder)',pattern:'First +',target}).state!);
  const allowed=[(2**(k-1)-1)*2+Number(target),2**(k+1)-1-Number(target)];
  p.forEach((v,i)=>{if(allowed.includes(i))close(v,.5);else assert.equal(v,0)});
  assert.equal(q.draw(p,()=>0),allowed[0]);
 }
 // Small nonzero amplitudes are physical, not numerical residue to be clipped.
 const tiny=1e-9, input=q.basis(3,0).map((_z,i)=>q.c(i===1?tiny:i===6?Math.sqrt(1-tiny*tiny):0));
 const p=q.probs(phaseSequence(input,[0,1],2).at(-1)!.state!);
 assert.ok(p[1]>0);assert.ok(Math.abs(p[1]/(tiny*tiny)-1)<1e-12);assert.equal(q.draw(p,()=>0),1);
 assert.throws(()=>costRows(1),RangeError);
 assert.throws(()=>cleanScratch(0),RangeError);
 assert.equal(guess.choices[guess.answer],'3');
});
