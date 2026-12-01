import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { unitaryError } from './gates.ts';
import { twoLevel,parameterBound } from './decomposition.ts';

import { checkLabs,close,matrix } from './gate-lab-checks.ts';
await checkLabs(['decomposition']);
test('complex Givens decomposition reconstructs arbitrary example matrices with phases',()=>{
 for(let k=0;k<8;k++){const target=g.fullMatrix(2,[g.rotation('Y',23+k*15,0),g.rotation('X',71-k*8,1),g.cx(1,0),g.rotation('Z',17*k,0),g.cx(0,1)]);
  const dec=twoLevel(target);assert.ok(dec.length<=7);for(const f of dec)close(unitaryError(f.matrix),0);matrix(g.fullMatrix(2,dec),target);}
});
test('Givens factors are identity outside two basis states and parameter lower bound grows exponentially',()=>{const u=q.kron(q.H,q.H);for(const f of twoLevel(u).slice(1)){const changed=f.matrix.filter((r,i)=>r.some((z,j)=>q.abs(q.sub(z,q.c(+(i===j))))>1e-10));assert.equal(changed.length,2);}assert.equal(parameterBound(2),1);assert.ok(parameterBound(8)>4000);});

test('elementary synthesis reconstructs full complex matrices using only one-wire gates and CNOTs',async()=>{const {elementary}=await import('./decomposition.ts');for(let k=0;k<10;k++){const u=g.fullMatrix(2,[g.rotation('Y',31+k*17),g.rotation('X',17+k*11,1),g.cx(1,0),g.rotation('Z',77-k*9),g.rotation('Y',43,1),g.cx(0,1)]);const ops=elementary(twoLevel(u));assert.ok(ops.every(o=>o.wires.length===1||o.name.startsWith('CNOT')));matrix(g.fullMatrix(2,ops),u);}matrix(g.fullMatrix(2,elementary(twoLevel(g.SWAP))),g.SWAP);});

test('displayed exact bound and constructive counts retain precision and omit identity gates',async()=>{const {elementary,lab}=await import('./decomposition.ts');const ops=elementary(twoLevel(g.SWAP));assert.ok(ops.every(o=>g.matrixGap(o.matrix,g.eye(o.matrix.length))>1e-12));matrix(g.fullMatrix(2,ops),g.SWAP);const s=lab.run({example:'SWAP',mode:'Elementary gates',a:'0',b:'1'}).at(-1)!;assert.equal(s.rows!.find(r=>r.label==='Generic exact gate lower bound, 12 qubits')!.value,'1118481');assert.equal(s.rows!.find(r=>r.label==='Given target CNOT count')!.value,'3');assert.equal(+s.rows!.find(r=>r.label==='Constructive elementary gate count')!.value,ops.length);});

test('neighboring phase gates on one wire are merged without changing the full matrix',async()=>{
 const {elementary}=await import('./decomposition.ts');
 const u=g.fullMatrix(2,[g.rotation('Z',45,0),g.rotation('Z',90,1),g.cx(0,1),g.rotation('Y',67,1)]);
 const ops=elementary(twoLevel(u));
 assert.ok(ops.every((o,i)=>i===0||!o.name.startsWith('P(')||!ops[i-1].name.startsWith('P(')||o.wires[0]!==ops[i-1].wires[0]));
 matrix(g.fullMatrix(2,ops),u);
});

test('finite-menu certified support preserves nonzero weights and exact final states',async()=>{
 const {lab,elementary}=await import('./decomposition.ts');
 const reference:Record<string,g.Op[]>={'H, CNOT, RZ':[g.gate('H'),g.cx(0,1),g.rotation('Z',45,1)],'Rotations and CNOT':[g.rotation('Y',60),g.rotation('X',90,1),g.cx(0,1),g.rotation('Z',30)],'SWAP':[g.cx(0,1),g.cx(1,0),g.cx(0,1)]};
 for(const [example,target] of Object.entries(reference))for(const mode of ['Elementary gates','Two-level factors'])for(const a of ['0','1','+','+i'])for(const b of ['0','1','+']){
  const steps=lab.run({example,mode,a,b}),factors=twoLevel(g.fullMatrix(2,target));
  const raw=g.sequence(g.product(a,b),mode==='Elementary gates'?elementary(factors):factors);
  for(const [i,s] of steps.entries())for(const [j,z] of s.state!.entries()){
   const p=q.abs2(z);assert.ok(p===0||p>1e-24,'spurious tiny positive');if(p>0)assert.deepEqual(z,raw[i].state![j]);else assert.ok(q.abs(raw[i].state![j])<=1e-12);
  }
  const expected=g.runOps(g.product(a,b),target);
  assert.ok(steps.at(-1)!.state!.every((z,j)=>q.abs(q.sub(z,expected[j]))<1e-10));
 }
 const s=lab.run({example:'H, CNOT, RZ',mode:'Elementary gates',a:'1',b:'+'})[21];
 assert.equal(q.abs2(s.state![0]),0);assert.equal(q.sample(q.probs(s.state!),1,()=>0)[0],0);
 assert.throws(()=>twoLevel(g.eye(2)));assert.throws(()=>twoLevel(Array.from({length:4},()=>Array(4).fill(q.c(0)))));assert.throws(()=>elementary([]));assert.throws(()=>parameterBound(0));
});
