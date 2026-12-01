import test from 'node:test';
import assert from 'node:assert/strict';
import { draw } from '../quantum.ts';
import { stepDistribution } from './gate-lab.ts';
import { guess } from './swap-test.ts';
import { checkLabs,close } from './gate-lab-checks.ts';

const {run,last}=await checkLabs(['swap-test']);
test('SWAP helper odds match independent geometric formula for every selected Bloch direction',()=>{
 const v:Record<string,number[]>={'0':[0,0,1],'1':[0,0,-1],'+':[1,0,0],'+i':[0,1,0]};
 for(const [a,r] of Object.entries(v))for(const theta of [0,30,45,60,90,120,180])for(const phi of [0,45,90,180,270]){
  const t=theta*Math.PI/180,f=phi*Math.PI/180,dot=r[0]*Math.sin(t)*Math.cos(f)+r[1]*Math.sin(t)*Math.sin(f)+r[2]*Math.cos(t);
  const s=run('swap-test',{a,theta:String(theta),phi:String(phi)}),end=s.at(-1)!;
  close(end.distribution!.p[0],(3+dot)/4,1e-12);close(end.distribution!.p[1],(1-dot)/4,1e-12);
  assert.deepEqual(end.estimate!.values,[1,-1]);
  assert.deepEqual(end.distribution!.p,stepDistribution(s.at(-2)!)!.p);
 }
});
test('identical states at the poles and equator have no forbidden sampled outcomes',()=>{
 for(const [a,theta,phi] of [['0','0','90'],['1','180','90'],['+','90','0'],['+i','90','90']]){
  const s=run('swap-test',{a,theta,phi});
  const p=stepDistribution(s.at(-2)!,true)!.p;
  assert.ok(p.slice(4).every(x=>x===0));
  assert.equal(s.at(-1)!.distribution!.p[1],0);
  if(a==='1'){
   assert.deepEqual(p,[0,0,0,1,0,0,0,0]);
   assert.equal(draw(p,()=>0),3);
  }
  if(a==='0')assert.equal(draw(p,()=>0),0);
 }
});
test('computed Guess distinguishes the independently known orthogonal overlap',()=>{
 assert.equal(guess.choices[guess.answer],'50%');
 close(last('swap-test',{a:'0',theta:'180',phi:'0'}).distribution!.p[0],.5,1e-12);
});
