import test from 'node:test';
import assert from 'node:assert/strict';
import { lab } from './quantum-parallelism.ts';
import { defaults } from './gate-lab.ts';
import { probs } from '../quantum.ts';
test('one XOR query on uniform amplitudes returns exactly four input-output pairs at 1/4 each',()=>{
 const s=lab.run({...defaults(lab),f:'XOR',a:'+',b:'+'}).at(-1)!.state!;
 const p=probs(s);[0,3,5,6].forEach(i=>assert.ok(Math.abs(p[i]-.25)<1e-12));[1,2,4,7].forEach(i=>assert.ok(p[i]<1e-12));
});

test('every function gives four 1/4 pairs matching an independent truth table',()=>{const tables:Record<string,number[]>={zero:[0,0,0,0],one:[1,1,1,1],'copy x1':[0,1,0,1],'NOT x1':[1,0,1,0],AND:[0,0,0,1],XOR:[0,1,1,0]};for(const [f,table] of Object.entries(tables)){const step=lab.run({...defaults(lab),f}).at(-1)!;probs(step.state!).forEach((p,i)=>assert.ok(Math.abs(p-((i&1)===table[i>>1]?.25:0))<1e-12));assert.ok(step.rows!.every(r=>r.label.includes('computed classically')));}});

test('every input preparation retains the expected positive coherent amplitudes and classical table',async()=>{
 const {guess}=await import('./quantum-parallelism.ts');
 const tables:Record<string,number[]>={zero:[0,0,0,0],one:[1,1,1,1],'copy x1':[0,1,0,1],'NOT x1':[1,0,1,0],AND:[0,0,0,1],XOR:[0,1,1,0]};
 for(const [f,table] of Object.entries(tables))for(const a of ['0','1','+'])for(const b of ['0','1','+']){
  const last=lab.run({f,a,b}).at(-1)!;
  const amplitude=2**(-([a,b].filter(v=>v==='+').length)/2);
  for(let i=0;i<8;i++){
   const x=i>>1, matches=(a==='+'||+a===(x>>1))&&(b==='+'||+b===(x&1))&&(i&1)===table[x];
   assert.ok(Math.abs(last.state![i].re-(matches?amplitude:0))<1e-12);
   assert.equal(last.state![i].im,0);
  }
  assert.deepEqual(last.rows!.map(r=>Number(r.value)),table);
 }
 assert.equal(guess.choices[guess.answer],'1/4');
});
