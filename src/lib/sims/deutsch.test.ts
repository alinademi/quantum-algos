import test from 'node:test';
import assert from 'node:assert/strict';
import {lab,guess} from './deutsch.ts';
import {abs2} from '../quantum.ts';
test('all truth tables and prefixes have independently derived amplitudes and exact support',()=>{
 for(const f of ['00','11','01','10']){
  const a=f[0]==='0'?1:-1,b=f[1]==='0'?1:-1,c=Math.SQRT1_2;
  const expected=[[0,1,0,0],[0,c,0,c],[.5,-.5,.5,-.5],[a/2,-a/2,b/2,-b/2],[(a+b)*c/2,-(a+b)*c/2,(a-b)*c/2,-(a-b)*c/2]];
  const steps=lab.run({f});
  for(let j=0;j<expected.length;j++)for(let k=0;k<4;k++){const z=steps[j].state![k];assert.equal(abs2(z)===0,expected[j][k]===0);assert.ok(Math.abs(z.re-expected[j][k])<1e-12);assert.equal(z.im,0);}
  assert.deepEqual(steps.at(-1)!.distribution!.p,a===b?[1,0]:[0,1]);
 }
 for(const f of ['','0','abc','012','02','000'])assert.throws(()=>lab.run({f}));
 assert.equal(guess.choices[guess.answer],'1 (balanced)');
});
