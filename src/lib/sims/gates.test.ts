import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { unitaryError, guess } from './gates.ts';

import { checkLabs, close, state, matrix, phase } from './gate-lab-checks.ts';
const {run,last}=await checkLabs(['pauli', 'gates']);
test('unitary gates and Paulis: adjoint reverses, Y signs, and XY=iZ',()=>{
 for(const m of Object.values(g.G))close(unitaryError(m),0);
 close(unitaryError([[q.c(1),q.c(0)],[q.c(0),q.c(2)]]),3);
 state(g.apply(g.ket('0'),g.gate('Y')), [q.c(0),q.c(0,1)]);
 state(g.apply(g.ket('1'),g.gate('Y')), [q.c(0,-1),q.c(0)]);
 matrix(q.matMul(q.X,q.Y),phase(q.Z,Math.PI/2));
 for(const axis of ['X','Y','Z'])state(last('pauli',{start:'+i',axis}).state!,g.ket('+i'));
});

test('H distinguishes states with identical initial odds; adjoint restores the actual complex state',()=>{for(const [start,wanted] of [['+',0],['−',1]] as const){const s=run('gates',{start,gate:'H'});q.probs(s[0].state!).forEach(p=>close(p,.5));state(s[1].state!,q.basis(1,wanted));}for(const start of g.kets)for(const gate of ['X','H','Z','S','T','Y'])state(last('gates',{start,gate}).state!,g.ket(start));});

test('independent six-state, six-gate component oracle and inverse, including imaginary signs', () => {
  const r = 1 / Math.sqrt(2);
  type Pair = [number, number];
  type Ket = [Pair, Pair];
  const starts: Record<string, Ket> = {
    '0': [[1,0],[0,0]], '1': [[0,0],[1,0]],
    '+': [[r,0],[r,0]], '−': [[r,0],[-r,0]], '+i': [[r,0],[0,r]], '−i': [[r,0],[0,-r]],
  };
  const expected = (name: string, [a,b]: Ket): Ket => {
    const [ar,ai] = a, [br,bi] = b;
    switch(name) {
      case 'X': return [b,a];
      case 'Y': return [[bi,-br],[-ai,ar]];
      case 'Z': return [a,[-br,-bi]];
      case 'H': return [[r*(ar+br),r*(ai+bi)],[r*(ar-br),r*(ai-bi)]];
      case 'S': return [a,[-bi,br]];
      case 'T': return [a,[r*(br-bi),r*(br+bi)]];
      default: throw new Error('bad oracle gate');
    }
  };
  const compare = (got:q.State, want:Ket) => got.forEach((a,i)=>{close(a.re,want[i][0]); close(a.im,want[i][1]);});
  for (const [start,ket] of Object.entries(starts)) for (const gate of ['H','X','S','T','Y','Z']) {
    const steps = run('gates',{start,gate});
    compare(steps[0].state!,ket);
    compare(steps[1].state!,expected(gate,ket));
    compare(steps[2].state!,ket);
  }
  assert.equal(guess.choices[guess.answer], '50% for each');
  assert.throws(()=>unitaryError([[q.c(1)],[q.c(0)]]),RangeError);
  assert.throws(()=>unitaryError([]),RangeError);
});
test('named opposite X states have exact zero forbidden branch, including a zero RNG draw', () => {
  const hMinus = run('gates',{start:'−',gate:'H'})[1].state!;
  assert.equal(q.abs2(hMinus[0]), 0);
  assert.deepEqual(q.sample(q.probs(hMinus),1,()=>0),[0,1]);
});
