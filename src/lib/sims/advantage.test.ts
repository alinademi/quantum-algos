import test from 'node:test';
import assert from 'node:assert/strict';
import { defaults, InputError, runMathLab } from './math-lab.ts';
import { compareSearch, guess, mathLab } from './advantage.ts';

test('default prediction uses cost, not just oracle count', () => {
  const r = compareSearch(64, 20);
  assert.equal(r.classicalChecks, 43);
  assert.equal(r.quantumRounds, 4);
  assert.equal(r.quantumVerificationChecks, 1);
  assert.equal(r.classicalCost, 43);
  assert.equal(r.quantumCost, 81);
  assert.equal(guess.choices[guess.answer], 'Classical costs less');
});

test('all settings agree with direct enumeration of classical positions and amplitude-vector Grover rotation', () => {
  for (const option of mathLab.controls[0].options!) {
    const N = Number(option.value);
    const mark = N-1, amps = Array(N).fill(1/Math.sqrt(N));
    let q = 0;
    const first = 2 / 3;
    while (amps[mark] ** 2 < first) {
      amps[mark] *= -1;
      const mean = amps.reduce((a,b)=>a+b,0)/N;
      for (let i=0; i<N; i++) amps[i] = 2*mean-amps[i];
      assert.ok(Math.abs(amps.reduce((a,b)=>a+b*b,0)-1)<1e-10);
      q++;
      assert.ok(q < N);
    }
    let c = 0;
    const ranks = Array.from({length:N}, (_,i)=>i+1);
    while (ranks.filter(i=>i<=c).length/N < first) c++;
    for (const cost of mathLab.controls[1].options!) {
      const units = Number(cost.value), r = compareSearch(N, units);
      assert.equal(r.classicalChecks,c);
      assert.equal(r.quantumRounds,q);
      assert.ok(Math.abs(r.quantumSuccess-amps[mark]**2)<1e-10);
      assert.ok(r.quantumSuccess>=first && r.classicalSuccess>=first);
      assert.equal(r.classicalSuccess,ranks.filter(i=>i<=c).length/N);
      assert.equal(r.quantumCost,q*units+1);
      assert.equal(r.classicalCost,c);
      const rows=Object.fromEntries(runMathLab(mathLab,{ size:option.value,cost:cost.value }).map(r=>[r.label,r.value]));
      assert.equal(rows['Classical check budget (no replacement)'], String(c));
      assert.equal(rows['Classical verified success'], c+'/'+N);
      assert.equal(rows['Quantum phase-oracle queries (one per Grover round)'], String(q));
      assert.equal(rows['Quantum verification check (after readout)'], '1');
      assert.ok(Math.abs(Number(rows['Ideal quantum verified success'].replace('≈ ',''))-amps[mark]**2)<1e-9);
      assert.equal(rows['Classical maximum modeled cost units'], String(c));
      assert.equal(rows['Quantum modeled cost units (one attempt)'], String(q*units+1));
      assert.equal(rows['Lower modeled cost at target success'], c<q*units+1?'Classical costs less':c>q*units+1?'Quantum costs less':'Same cost');
    }
  }
});

test('all controls reject invalid and missing settings', () => {
  const start = defaults(mathLab);
  for (const key of Object.keys(start)) {
    for (const value of ['', 'x', 'NaN', 'Infinity', '-1', '1e100']) assert.throws(() => runMathLab(mathLab, {...start,[key]:value}), InputError);
    assert.throws(() => runMathLab(mathLab, Object.fromEntries(Object.entries(start).filter(([k])=>k!==key))), InputError);
  }
  assert.throws(() => runMathLab(mathLab, {...start, extra:'1'}), InputError);
});
