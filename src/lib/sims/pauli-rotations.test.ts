import test from 'node:test';
import assert from 'node:assert/strict';
import * as g from './gate-lab.ts';
import { pauli } from './pauli-strings.ts';
import { ladder,guess } from './pauli-rotations.ts';

import * as q from '../quantum.ts';
import { checkLabs,matrix,all,state,close,value } from './gate-lab-checks.ts';
const {last}=await checkLabs(['pauli-rotations']);
test('Pauli rotation: basis-change parity ladder equals the Pauli exponential for every three-wire string',()=>{
 for(const p of all(3,['I','X','Y','Z'])){
  const t=.37;matrix(g.fullMatrix(3,ladder(p,t)),g.phaseRotation(pauli(p),t));
  assert.equal(ladder(p,t).filter(o=>o.name.startsWith('CNOT')).length,2*Math.max(0,[...p].filter(x=>x!=='I').length-1));
 }
});

test('ZZZ at π/4 entangles three plus states, not three independent rotations',()=>{
 const s=last('pauli-rotations',{p:'ZZZ',theta:'45',start:'+++'});
 const plus=q.tensor(q.plus(),q.tensor(q.plus(),q.plus())),minus=q.tensor(q.minus(),q.tensor(q.minus(),q.minus()));
 state(s.state!,plus.map((a,i)=>q.add(q.scale(a,Math.SQRT1_2),q.mul(q.c(0,-Math.SQRT1_2),minus[i]))));
 for(let i=0;i<3;i++)close(value(s,'Purity of q'+i),.5);
 assert.equal(s.rows!.find(r=>r.label.startsWith('Entangled?'))!.value,'Yes');
 const eigen=last('pauli-rotations',{p:'ZZZ',theta:'45',start:'000'});
 for(let i=0;i<3;i++)close(value(eigen,'Purity of q'+i),1);
});

test('IZX entangles the last two wires from ++0 at 45 degrees',async()=>{const {lab}=await import('./pauli-rotations.ts');const s=lab.run({p:'IZX',start:'++0',theta:'45'}).at(-1)!;if(s.rows!.find(r=>r.label==='Entangled? (pure joint state)')!.value!=='Yes')throw Error('expected entanglement');});

test('near-zero and near-half-turn angles retain genuine nonzero amplitudes, and identity has only global phase',()=>{
 for(const t of [1e-14,Math.PI/2-1e-14]){
  const out=g.runOps(q.basis(3,0),ladder('XII',t));
  assert.ok(q.abs2(out[0])>0);assert.ok(q.abs2(out[4])>0);
  // Relative comparison near the tiny amplitude, not an absolute tolerance that accepts clipping.
  assert.ok(Math.abs(out[4].im+Math.sin(t))<1e-15);
  assert.ok(Math.abs(out[0].re-Math.cos(t))<1e-15);
 }
 const t=.37,ops=ladder('III',t),m=g.fullMatrix(3,ops);
 assert.ok(ops.every(o=>!o.name.startsWith('CNOT')&&!o.name.startsWith('RZ')));
 for(let i=0;i<8;i++)for(let j=0;j<8;j++){close(m[i][j].re,i===j?Math.cos(t):0);close(m[i][j].im,i===j?-Math.sin(t):0);}
 assert.throws(()=>ladder('HII',t));assert.throws(()=>ladder('',t));assert.throws(()=>ladder('XYZ',Infinity));
 assert.equal(guess.choices[guess.answer],'0.5');
});
