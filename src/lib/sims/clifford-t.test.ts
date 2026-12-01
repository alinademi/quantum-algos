import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { conjugate } from './clifford-group.ts';
import { presets,mergedTCount } from './clifford-t.ts';

import { checkLabs,close,matrix,value } from './gate-lab-checks.ts';
const {last}=await checkLabs(['clifford-t']);
test('Clifford conjugation maps to signed Paulis; T does not preserve X or Y',()=>{
 assert.equal(conjugate('H','YI'),'−YI');assert.equal(conjugate('S','XI'),'YI');assert.equal(conjugate('CNOT','XI'),'XX');assert.equal(conjugate('CNOT','IZ'),'ZZ');
 assert.equal(conjugate('T','XI'),'Not a signed Pauli string');assert.equal(conjugate('T','ZI'),'ZI');
 for(const [key,s] of Object.entries({'T² = S':q.S,'T⁴ = Z':q.Z,'T⁸ = I':q.I,'T then T†':q.I}))matrix(g.fullMatrix(1,presets[key].map(x=>g.gate(x))),s);
});
test('adjacent T powers reduce to Clifford or at most one T',()=>{for(const recipe of ['T² = S','T⁴ = Z','T⁸ = I','T then T†'])assert.equal(mergedTCount(presets[recipe]),0);assert.equal(mergedTCount(presets['H T H']),1);});
test('T on plus leaves the six pure stabilizer states but T² returns to one',()=>{for(const [recipe,expected] of [['T','No'],['T² = S','Yes'],['T⁸ = I','Yes']])assert.equal(last('clifford-t',{recipe,start:'+'}).rows!.find(r=>r.label.startsWith('One of the six'))!.value,expected);assert.equal(last('clifford-t',{recipe:'T',start:'0'}).rows!.find(r=>r.label.startsWith('One of the six'))!.value,'Yes');const a=q.matVec(q.T,q.plus());q.bloch(a).forEach((n,i)=>close(n,i<2?Math.SQRT1_2:0));});

test('all menus agree with independently derived closed-form phase powers and HTH; Guess',async()=>{
 const {lab,guess}=await import('./clifford-t.ts');
 type C=readonly [number,number];
 const add=(a:C,b:C):C=>[a[0]+b[0],a[1]+b[1]];
 const scale=(a:C,k:number):C=>[a[0]*k,a[1]*k];
 const mul=(a:C,b:C):C=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
 const r=1/Math.sqrt(2),omega:C=[r,r],a=scale(add([1,0],omega),.5),b=scale(add([1,0],scale(omega,-1)),.5);
 const inputs:Record<string,[C,C]>={'+':[[r,0],[r,0]],'+i':[[r,0],[0,r]],'0':[[1,0],[0,0]],'1':[[0,0],[1,0]]};
 const recipes:Record<string,{factor:C;raw:number;merged:number;hth?:true}>={'T':{factor:omega,raw:1,merged:1},'T² = S':{factor:[0,1],raw:2,merged:0},'T⁴ = Z':{factor:[-1,0],raw:4,merged:0},'T⁸ = I':{factor:[1,0],raw:8,merged:0},'H T H':{factor:omega,raw:1,merged:1,hth:true},'T then T†':{factor:[1,0],raw:2,merged:0}};
 for(const [recipe,k] of Object.entries(recipes))for(const [start,[u,v]] of Object.entries(inputs)){
  const step=lab.run({recipe,start}).at(-1)!;
  const expected=k.hth?[add(mul(a,u),mul(b,v)),add(mul(b,u),mul(a,v))]:[u,mul(k.factor,v)];
  expected.forEach((z,i)=>{close(step.state![i].re,z[0]);close(step.state![i].im,z[1]);if(z[0]===0&&z[1]===0)assert.deepEqual(step.state![i],{re:0,im:0});});
  assert.equal(value(step,'T symbols'),k.raw);assert.equal(value(step,'T count after adjacent merging'),k.merged);
  const stabilizer=k.hth?start==='+':k.merged===0||start==='0'||start==='1';
  assert.equal(step.rows!.find(r=>r.label.startsWith('One of the six'))!.value,stabilizer?'Yes':'No');
 }
 assert.equal(guess.choices[guess.answer],'0');
});
