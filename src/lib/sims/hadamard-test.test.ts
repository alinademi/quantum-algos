import test from 'node:test';
import assert from 'node:assert/strict';
import { draw } from '../quantum.ts';
import { stepDistribution } from './gate-lab.ts';
import { guess } from './hadamard-test.ts';
import { checkLabs,close } from './gate-lab-checks.ts';

const {run,last}=await checkLabs(['hadamard-test']);
test('Hadamard test matches independent signed scalar expectations for every setting',()=>{
 const directions:Record<string,[number,number]>={'+':[1,0],'+i':[0,0],'0':[0,1],'1':[0,-1],'−':[-1,0]};
 for(const [state,[x,z]] of Object.entries(directions))for(const unitary of ['P','X','Z'])for(const angle of [90,45,180,0])for(const part of ['Real','Imaginary']){
  const a=angle*Math.PI/180,p=(1-z)/2;
  const re=unitary==='P'?1-p+p*Math.cos(a):unitary==='X'?x:z,im=unitary==='P'?p*Math.sin(a):0;
  const E=part==='Real'?re:im,v={state,unitary,angle:String(angle),part};
  const s=run('hadamard-test',v),r=s.at(-1)!;
  close(r.distribution!.p[0],(1+E)/2,1e-12);close(r.distribution!.p[1],(1-E)/2,1e-12);
  assert.deepEqual(r.estimate!.values,[1,-1]);
  assert.deepEqual(r.distribution!.p,stepDistribution(s.at(-2)!)!.p);
 }
});
test('cardinal phase test has exact forbidden outcomes in all-wire and helper sampling',()=>{
 const s=run('hadamard-test',{state:'1',unitary:'P',angle:'180',part:'Real'});
 assert.deepEqual(stepDistribution(s.at(-2)!,true)!.p,[0,0,0,1]);
 assert.equal(draw(stepDistribution(s.at(-2)!,true)!.p,()=>0),3);
 assert.deepEqual(s.at(-1)!.distribution!.p,[0,1]);
 const w=run('hadamard-test',{state:'1',unitary:'P',angle:'90',part:'Imaginary'});
 assert.deepEqual(stepDistribution(w.at(-2)!,true)!.p,[0,1,0,0]);
 assert.deepEqual(w.at(-1)!.distribution!.p,[1,0]);
 assert.equal(draw(w.at(-1)!.distribution!.p,()=>0),0);
});
test('computed Guess has the independently known positive imaginary answer',()=>{
 assert.equal(guess.choices[guess.answer],'100%');
 close(last('hadamard-test',{state:'1',unitary:'P',angle:'90',part:'Imaginary'}).distribution!.p[0],1,1e-12);
});
