import test from 'node:test';
import assert from 'node:assert/strict';
import { expect,lab } from './gottesman-knill.ts';
import { evolveGenerators,prep } from './stabilizer-states.ts';
import { defaults,runOps,product } from './gate-lab.ts';
import { pauli } from './pauli-strings.ts';
import { inner,matVec,add,scale,ket0 } from '../quantum.ts';
test('signed expectations and the lab agree for all three cases',()=>{
 const gens=evolveGenerators(2,prep(2,'Signed example'));
 assert.equal(expect(gens,'ZI'),-1); assert.equal(expect(gens,'II'),1);assert.equal(expect(gens,'XI'),0);
 for(const mode of ['GHZ','Product plus','Signed example']){
  const s=runOps(product('0','0','0'),prep(3,mode)),g=evolveGenerators(3,prep(3,mode));
  for(const a of 'IXYZ')for(const b of 'IXYZ')for(const c of 'IXYZ'){
    const p=a+b+c;assert.ok(Math.abs(expect(g,p)-inner(s,matVec(pauli(p),s)).re)<1e-10);
  }
 }
 const d=lab.run({...defaults(lab),state:'Signed example',query:'Z on first'}).at(-1)!.distribution!;
 assert.deepEqual(d.p,[0,1]);
});

test('all preparation readouts name the actual input and prepared state',()=>{for(const state of ['GHZ','Product plus','Signed example']){const steps=lab.run({...defaults(lab),n:'64',state});for(const step of steps){assert.equal(step.start,'|0⟩^64');assert.match(step.note,/Started as/);assert.ok(step.rows!.some(r=>r.label==='Prepared state'&&r.value.length>0));}}});

test('the three-valued Pauli expectation rule does not extend to arbitrary binary observables',()=>{
 const gens=evolveGenerators(1,[]),psi=ket0();
 assert.equal(expect(gens,'X'),0);assert.equal(expect(gens,'Z'),1);
 const observable=pauli('X').map((r,i)=>r.map((x,j)=>scale(add(x,pauli('Z')[i][j]),1/Math.SQRT2)));
 assert.ok(Math.abs(inner(psi,matVec(observable,psi)).re-1/Math.SQRT2)<1e-12);
});
