import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { pauli, antiCount, guess } from './pauli-strings.ts';

import { checkLabs,close,matrix,phase,all } from './gate-lab-checks.ts';
await checkLabs(['pauli-strings']);
test('Pauli strings are orthogonal, and commute according to anticommuting site parity',()=>{
 for(const a of all(2,['I','X','Y','Z']))for(const b of all(2,['I','X','Y','Z'])){
  const ab=q.matMul(pauli(a),pauli(b)),ba=q.matMul(pauli(b),pauli(a));
  const k=[...a].reduce((n,x,i)=>n+(['XY','YX','XZ','ZX','YZ','ZY'].includes(x+b[i])?1:0),0);
  assert.equal(antiCount(a,b),k);
  // The multiplication sign is independently determined by the six ordered pairs above.
  matrix(ab,ba.map(r=>r.map(z=>q.scale(z,k%2?-1:1))));
  close(ab.reduce((s,r,i)=>s+r[i].re,0),a===b?4:0);
 }
});

test('three-wire example has two minus signs for XZI and ZXI, one for XZI and ZZI',async()=>{const {lab}=await import('./pauli-strings.ts');const p=q.kron(q.X,q.kron(q.Z,q.I));matrix(pauli('XZI'),p);for(const [b,k] of [['ZXI',2],['ZZI',1]] as const){const step=lab.run({a:'XZI',b}).at(-1)!;close(Number(step.rows!.find(r=>r.label==='Anticommuting site count')!.value),k);}});

test('odd sign count changes exact matrices, not the standalone measurement state',async()=>{const {lab}=await import('./pauli-strings.ts');const s=lab.run({a:'XZI',b:'ZZI'}).at(-1)!;close(Number(s.rows!.find(r=>r.label==='PQ vs QP difference before phase correction')!.value),2);close(Number(s.rows!.find(r=>r.label==='Output overlap with reversed order |⟨ψ|φ⟩|²')!.value),1);});

test('Pauli columns follow independent bit flips and phases; malformed inputs are rejected',()=>{
 for(const p of all(3,['I','X','Y','Z']))for(let i=0;i<8;i++){
  let j=i,re=1,im=0;
  for(let w=0;w<3;w++){
   const bit=1<<(2-w),one=!!(i&bit);
   if(p[w]==='X'||p[w]==='Y')j^=bit;
   if(p[w]==='Y')[re,im]=[one?im:-im,one?-re:re];
   if(p[w]==='Z'&&one){re=-re;im=-im;}
  }
  const m=pauli(p);for(let r=0;r<8;r++){close(m[r][i].re,r===j?re:0);close(m[r][i].im,r===j?im:0);}
 }
 for(const invalid of ['','S','XH','x'])assert.throws(()=>pauli(invalid));
 assert.throws(()=>antiCount('X',''));assert.throws(()=>antiCount('X','S'));assert.throws(()=>antiCount('XI','X'));
 assert.equal(guess.choices[guess.answer],'2');
});
