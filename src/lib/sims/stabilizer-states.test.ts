import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { pauli } from './pauli-strings.ts';
import { evolveGenerators, prep } from './stabilizer-states.ts';
import { expect } from './gottesman-knill.ts';

import { checkLabs,close,state,all,value } from './gate-lab-checks.ts';
const {last}=await checkLabs(['stabilizer-states']);
test('signed stabilizer generators and GF(2) expectation solver agree with dense simulation',()=>{
 for(let n=2;n<=4;n++)for(const mode of ['GHZ','Product plus','Signed example']){
  const ops=prep(n,mode),s=g.runOps(q.basis(n,0),ops),gens=evolveGenerators(n,ops);
  for(const gen of gens)close(gen.sign*q.inner(s,q.matVec(pauli(gen.p),s)).re,1);
  for(const query of all(n,['I','X','Y','Z']))close(expect(gens,query),q.inner(s,q.matVec(pauli(query),s)).re);
 }
 assert.equal(expect(evolveGenerators(2,prep(2,'Signed example')),'ZI'),-1);
});
test('generator count grows linearly while dense amplitudes double',()=>{for(let n=2;n<=6;n++){const s=last('stabilizer-states',{n:String(n)});assert.equal(s.state!.length,2**n);assert.equal(value(s,'Independent generators'),n);assert.equal(value(s,'Dense amplitudes'),2**n);for(const row of s.rows!.slice(0,n))assert.equal(row.value,'Signed expectation: 1.000000');}});

test('50-qubit GHZ is tracked by 50 exact generators without a dense vector',()=>{const r=last('stabilizer-states',{n:'50',mode:'GHZ'});assert.equal(r.state,undefined);assert.equal(r.rows!.length,52);assert.equal(r.rows![0].label,'+'+'X'.repeat(50));for(let i=1;i<50;i++)assert.equal(r.rows![i].label,'+'+'I'.repeat(i-1)+'ZZ'+'I'.repeat(49-i));assert.equal(r.rows!.at(-1)!.value,'1125899906842624');});

import { conjugate,zeroGenerators,lab,guess } from './stabilizer-states.ts';
test('cache uses matrix identity not display name; rejects non-Clifford and invalid input',()=>{
 assert.deepEqual(conjugate({sign:1,p:'Z'},g.gate('H')),{sign:1,p:'X'});
 assert.deepEqual(conjugate({sign:1,p:'Z'},g.op('H',q.X,0)),{sign:-1,p:'Z'});
 assert.throws(()=>conjugate({sign:1,p:'Z'},g.op('H',q.T,0)),/Clifford/);
 assert.throws(()=>conjugate({sign:1,p:'Z'},g.op('bad',[[q.c(1),q.c(0)],[q.c(0),q.c(0)]],0)),/unitary/);
 assert.throws(()=>conjugate({sign:1,p:'Z'},g.gate('H',1)),/Invalid/);
 assert.throws(()=>conjugate({sign:0,p:'Z'},g.gate('H')),/Invalid/);
 assert.throws(()=>prep(1,'Signed example'),/Unsupported/);
 assert.throws(()=>prep(2,'unknown'),/Unsupported/);
 assert.throws(()=>zeroGenerators(0),/positive/);
});
test('all 24 menus and every generator step agree with closed-form states',()=>{
 let steps=0;
 for(const mode of ['GHZ','Product plus','Signed example'])for(const n of [2,3,4,5,6,12,32,50]){
  for(const [j,s] of lab.run({mode,n:String(n)}).entries()){
   const expected=Array.from({length:n},(_,i)=>{
    const p=Array(n).fill('I');let sign='+';
    if(mode==='GHZ'&&j>0&&i===0){for(let k=0;k<j;k++)p[k]='X';}
    else if(mode==='GHZ'&&i<j){p[i-1]='Z';p[i]='Z';}
    else if(mode==='Product plus'&&i<j)p[i]='X';
    else if(mode==='Signed example'&&i===0&&j>=1){p[0]='Z';sign='−';}
    else if(mode==='Signed example'&&i===1&&j>=2)p[1]=j===2?'X':'Y';
    else p[i]='Z';return sign+p.join('');
   });
   assert.deepEqual(s.rows!.slice(0,n).map(x=>x.label),expected);assert.equal(!!s.state,n<=6);steps++;
  }
 }
 assert.equal(steps,276);assert.equal(guess.answer,0);
});
