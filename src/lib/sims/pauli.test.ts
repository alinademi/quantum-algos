import test from 'node:test';
import assert from 'node:assert/strict';
import { guess } from './pauli.ts';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { unitaryError } from './gates.ts';

import { checkLabs, close, state, matrix, phase } from './gate-lab-checks.ts';
const {run,last}=await checkLabs(['pauli']);
test('unitary gates and Paulis: adjoint reverses, Y signs, and XY=iZ',()=>{
 for(const m of Object.values(g.G))close(unitaryError(m),0);
 close(unitaryError([[q.c(1),q.c(0)],[q.c(0),q.c(2)]]),3);
 state(g.apply(g.ket('0'),g.gate('Y')), [q.c(0),q.c(0,1)]);
 state(g.apply(g.ket('1'),g.gate('Y')), [q.c(0,-1),q.c(0)]);
 matrix(q.matMul(q.X,q.Y),phase(q.Z,Math.PI/2));
 for(const axis of ['X','Y','Z'])state(last('pauli',{start:'+i',axis}).state!,g.ket('+i'));
});
test('Bloch half-turns independently reverse the two perpendicular coordinates',()=>{for(const [i,k] of ['X','Y','Z'].entries()){const v=q.fromBloch(.8,.4),before=q.bloch(v),after=q.bloch(g.apply(v,g.gate(k)));after.forEach((x,j)=>close(x,before[j]*(i===j?1:-1)));}});
test('Z preserves 0/1 probabilities but H reveals its relative phase',()=>{const ss=run('pauli',{start:'+',axis:'Z',follow:'Hadamard'});q.probs(ss[0].state!).forEach((x,i)=>close(x,q.probs(ss[1].state!)[i]));state(ss[2].state!,q.basis(1,1));state(q.matVec(q.H,q.plus()),q.basis(1,0));});

test('Pauli lab independent Bloch-coordinate and probability oracle for every named state and both second operations', () => {
  const signs: Record<string,[number,number,number]> = {
    '0':[0,0,1], '1':[0,0,-1], '+':[1,0,0], '−':[-1,0,0], '+i':[0,1,0], '−i':[0,-1,0],
  };
  for (const [start,before] of Object.entries(signs)) for (const [axisIndex,axis] of ['X','Y','Z'].entries()) {
    const first=before.map((v,i)=>i===axisIndex?v:-v);
    for (const follow of ['Repeat Pauli','Hadamard']) {
      const steps=run('pauli',{start,axis,follow});
      const last=follow==='Repeat Pauli'?before:[first[2],-first[1],first[0]];
      for (const [i,want] of [before,first,last].entries()) {
        // The ideal p(1) is (1-z)/2, independently of the quantum probability helper.
        const a=steps[i].state![1];
        close(a.re*a.re+a.im*a.im,(1-want[2])/2);
        for (const [j,k] of ['x','y','z'].entries()) close(Number(steps[i].rows!.find(r=>r.label==='Bloch '+k)!.value),want[j]);
      }
    }
  }
  assert.equal(guess.choices[guess.answer], 'Always 1');
  const f=run('pauli',{start:'+',axis:'Z',follow:'Hadamard'})[2].state!;
  assert.equal(q.abs2(f[0]),0); // no forbidden shot even for u=0
  assert.deepEqual(q.sample(q.probs(f),1,()=>0),[0,1]);
});
