import test from 'node:test';
import assert from 'node:assert/strict';
import { basis, H, P, RZ, matVec, c, probs } from '../quantum.ts';
import { lab, guess } from './iqp.ts';
import { close, state } from './gate-lab-checks.ts';

const aValues = [0, .3, .7, Math.PI/2];
const bValues = [0, .4, Math.PI/4, Math.PI/2];
const orders = ['forward', 'reverse'];
const steps = (a:number,b:number,order='forward') => lab.run({a:String(a),b:String(b),order});

test('IQP labels identify exponent coefficients, not the full relative rotation angles', () => {
  assert.deepEqual(lab.controls.map(x=>[x.key,x.label]), [
    ['a','Z exponent coefficient a (rad)'], ['b','ZZ exponent coefficient b (rad)'], ['order','Diagonal order'],
  ]);
  assert.deepEqual(lab.controls.map(x=>x.options.map(o=>o.value)), [aValues.map(String),bValues.map(String),orders]);
  for (const order of orders) {
    const middle = steps(.3,.4,order).slice(4,7);
    assert.deepEqual(middle.map(s=>s.title), order==='forward'
      ? ['exp(−iaZ) on q0','exp(−ibZZ) on q0, q1','exp(−ibZZ) on q1, q2']
      : ['exp(−ibZZ) on q1, q2','exp(−ibZZ) on q0, q1','exp(−iaZ) on q0']);
    assert(middle.every(s=>s.note.includes('exp(−i')));
    assert(middle[0].diagram!.ops.every(o=>!o.name.includes('phase')));
  }
  assert.match(guess.question, /coefficient a = π\/2.*coefficient b = 0/);
  assert.match(guess.why, /2a = π/);
  assert.equal(guess.choices[guess.answer], '100');
});

test('one-wire IQP coefficient a differs from phase-gate P(a), and agrees with RZ(2a)', () => {
  const hph = (phi:number) => matVec(H,matVec(P(phi),matVec(H,basis(1,0))));
  for (const a of aValues) {
    const analytic = [c(Math.cos(a)),c(0,-Math.sin(a))];
    state(matVec(H,matVec(RZ(2*a),matVec(H,basis(1,0)))),analytic);
    close(probs(hph(2*a))[1],Math.sin(a)**2);
    close(probs(hph(a))[1],Math.sin(a/2)**2);
    const s=steps(a,0).at(-1)!.state!;
    state(s,Array.from({length:8},(_,i)=>i===0?analytic[0]:i===4?analytic[1]:c(0)));
  }
  close(probs(hph(Math.PI/2))[1],.5);
  close(probs(steps(Math.PI/2,0).at(-1)!.state!)[4],1);
});

test('all IQP settings agree with independent Pauli-mask amplitude products', () => {
  // H conjugates each Z to X. Each selected Pauli mask toggles independent bits.
  // The three masks form a bijection between choices and outputs, so no simulation
  // matrix or Walsh routine is needed to construct the exact amplitudes.
  for (const a of aValues) for (const b of bValues) {
    const expected = Array.from({length:8},(_,y)=>{
      const y0=(y>>2)&1, y1=(y>>1)&1, y2=y&1;
      const bits=[y0^y1^y2,y1^y2,y2],angles=[a,b,b];
      const magnitude=angles.reduce((m,t,k)=>m*(bits[k]?Math.sin(t):Math.cos(t)),1);
      const power=bits.reduce((s,x)=>s+x,0);
      return [c(magnitude),c(0,-magnitude),c(-magnitude),c(0,magnitude)][power];
    });
    close(expected.reduce((s,z)=>s+z.re*z.re+z.im*z.im,0),1);
    for(const order of orders) {
      const last=steps(a,b,order).at(-1)!;
      state(last.state!,expected);
      close(Number(last.rows!.find(r=>r.label==='Opposite order fidelity |⟨ψ|φ⟩|²')!.value),1);
    }
  }
  const corners = [[0,0,0,c(1)],[Math.PI/2,0,4,c(0,-1)],[0,Math.PI/2,5,c(-1)],[Math.PI/2,Math.PI/2,1,c(0,1)]] as const;
  for (const [a,b,target,amplitude] of corners)
    state(steps(a,b).at(-1)!.state!,Array.from({length:8},(_,i)=>i===target?amplitude:c(0)));
});
