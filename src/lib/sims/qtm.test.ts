import test from 'node:test';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { unitaryError } from './gates.ts';
import assert from 'node:assert/strict';
import { shift,lab,headDistribution } from './qtm.ts';

import { checkLabs,close,state,matrix } from './gate-lab-checks.ts';
await checkLabs(['qtm']);
test('QTM toy shift wraps at boundaries and is a bijection; direction remains coherent',()=>{
 for(const [i,j] of [3,0,1,2,5,6,7,4].entries())state(g.apply(q.basis(3,i),shift),q.basis(3,j));
 close(unitaryError(shift.matrix),0);
});

test('a localized head splits left and right, then develops a biased distribution by interference',async()=>{const {lab,headDistribution}=await import('./qtm.ts');const prob=(steps:string)=>headDistribution(lab.run({coin:'0',pos:'0',steps}).at(-1)!.state!);for(const [i,p] of [0,.5,0,.5].entries())close(prob('1')[i],p);for(const [i,p] of [.5,0,.5,0].entries())close(prob('2')[i],p);for(const [i,p] of [0,0,0,1].entries())close(prob('3')[i],p);});

test('head shots remain valid at every position, coin and step count, including deterministic outcomes',()=>{
 for (const pos of ['0','1','2','3']) for (const coin of ['0','+','1']) for (const steps of ['1','2','3','4']) {
  const p=headDistribution(lab.run({pos,coin,steps}).at(-1)!.state!);
  assert.ok(p.every(x=>x>=0 && x<=1));
  close(p.reduce((a,b)=>a+b,0),1);
  const shots=q.sample(p,100,q.rng(42));
  assert.equal(shots.reduce((a,b)=>a+b,0),100);
  p.forEach((x,i)=>{if(x===0)assert.equal(shots[i],0);if(x===1)assert.equal(shots[i],100)});
 }
});

test('every walk state agrees with integer numerator recurrence, including intermediate coin states',()=>{
 for(const pos of ['0','1','2','3'])for(const coin of ['0','+','1'])for(const steps of ['1','2','3','4']){
  let v=Array(8).fill(0),den=coin==='+'?Math.SQRT2:1;
  if(coin!=='1')v[+pos]=1;if(coin!=='0')v[4+ +pos]=1;
  const out=lab.run({pos,coin,steps});
  for(let k=0;k<+steps;k++){
   const h=v.map((_,i)=>i<4?v[i]+v[i+4]:v[i-4]-v[i]);
   den*=Math.SQRT2;
   const shifted=h.map((_,i)=>h[(i&4)|(((i&3)+(i&4?3:1))%4)]);
   for(const [s,expected] of [[out[2*k+1].state!,h],[out[2*k+2].state!,shifted]] as const){
    state(s,expected.map(x=>q.c(x/den)));expected.forEach((x,i)=>{if(x===0)assert.equal(q.abs2(s[i]),0);});
   }
   v=shifted;
  }
 }
});

test('Guess answer matches the independent derivation',async()=>{const {guess}=await import('./qtm.ts');const assert=(await import('node:assert/strict')).default;assert.equal(guess.answer,3);});
