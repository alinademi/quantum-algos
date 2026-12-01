import test from 'node:test';
import assert from 'node:assert/strict';
import { guess } from './phase-gates.ts';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';

import { checkLabs,close,state,phase } from './gate-lab-checks.ts';
const {run,last}=await checkLabs(['phase-gates']);
test('phase gates produce sin squared half-angle interference',()=>{
 for(const phi of g.angles)close(q.probs(last('phase-gates',{gate:'P',phi,start:'+'}).state!)[1],Math.sin(g.deg(phi)/2)**2);
});
test('Z, S and T preserve computational probabilities',()=>{for(const k of ['Z','S','T'])for(const start of g.kets){const steps=run('phase-gates',{gate:k,start});q.probs(steps[1].state!).forEach((x,i)=>close(x,q.probs(g.ket(start))[i]));}});

test('P preserves both Z probabilities for arbitrary selected starts and angles',()=>{for(const start of g.kets)for(const phi of g.angles){const steps=run('phase-gates',{start,gate:'P',phi});q.probs(steps[1].state!).forEach((p,i)=>close(p,q.probs(steps[0].state!)[i]));}});

test('the H-only comparison and explanation agree with the actual phase and start state',()=>{
 for(const start of g.kets)for(const gate of ['Z','S','T','P'])for(const phi of g.angles){
  const s=last('phase-gates',{start,gate,phi}),baseline=q.probs(q.matVec(q.H,g.ket(start)))[1],after=q.probs(s.state!)[1];
  close(Number(s.rows!.find(r=>r.label==='P(1) after H alone')!.value),baseline,1e-6);
  close(Number(s.rows!.find(r=>r.label==='P(1) after phase then H')!.value),after,1e-6);
  if(gate==='P'&&(phi==='0'||phi==='360'))assert.match(s.note,/does nothing|do nothing/);
  else if(start==='0'||start==='1')assert.match(s.note,/global/);
  else if(Math.abs(after-baseline)<1e-9)assert.match(s.note,/H alone cannot/);
  else assert.match(s.note,/different standard-basis odds/);
 }
});

test('H after phase, every named start and angle, with independent closed form and exact cardinal zeros',()=>{
  const oracle=(start:string,theta:number) => {
    if(start==='0'||start==='1')return .5;
    if(start==='+')return (1-Math.cos(theta))/2;
    if(start==='−')return (1+Math.cos(theta))/2;
    if(start==='+i')return (1+Math.sin(theta))/2;
    return (1-Math.sin(theta))/2;
  };
  for(const start of g.kets)for(const gate of ['Z','S','T','P'])for(const phi of g.angles) {
    const theta=gate==='Z'?Math.PI:gate==='S'?Math.PI/2:gate==='T'?Math.PI/4:Number(phi)*Math.PI/180;
    const steps=run('phase-gates',{start,gate,phi}),f=steps[2].state!;
    const got=f[1].re**2+f[1].im**2, want=oracle(start,theta);
    close(got,want);
    if(want===0) {assert.equal(got,0);assert.deepEqual(q.sample(q.probs(f),1,()=>1-2**-53),[1,0]);}
    if(want===1) {assert.equal(f[0].re**2+f[0].im**2,0);assert.deepEqual(q.sample(q.probs(f),1,()=>0),[0,1]);}
  }
  assert.equal(guess.choices[guess.answer],'15%');
  const t=last('phase-gates',{start:'+',gate:'T'}).state![1];
  close(t.re*t.re+t.im*t.im,(2-Math.SQRT2)/4);
});
