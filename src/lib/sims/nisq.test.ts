import test from 'node:test';
import assert from 'node:assert/strict';
import { defaults, InputError, runMathLab } from './math-lab.ts';
import { faultOdds, guess, mathLab } from './nisq.ts';

test('NISQ default prediction uses the compounded chance, not the single gate chance', () => {
  const r = faultOdds(100, 10, 0.001);
  assert.equal(r.gates, 1000);
  assert.ok(Math.abs(r.noFault - 0.367695424770964) < 1e-12);
  assert.equal(guess.choices[guess.answer], 'Less than half the runs');
});

test('every setting agrees with an independent sequential probability recurrence', () => {
  for (const w of mathLab.controls[0].options!) for (const d of mathLab.controls[1].options!) for (const f of mathLab.controls[2].options!) {
    const width = +w.value, depth = +d.value, p = +f.value, m = width * depth;
    let safe = 1, failed = 0;
    for (let j = 0; j < m; j++) {
      failed += safe * p;
      safe *= 1-p;
    }
    const r = faultOdds(width, depth, p);
    assert.equal(r.gates, m);
    assert.ok(r.noFault >= 0 && r.noFault <= 1 && r.anyFault >= 0 && r.anyFault <= 1);
    assert.ok(Math.abs(r.noFault + r.anyFault - 1) < 1e-13);
    assert.ok(Math.abs(r.noFault-safe) < 1e-11);
    assert.ok(Math.abs(r.anyFault-failed) < 1e-11);
    const rows = Object.fromEntries(runMathLab(mathLab, { width: w.value, depth: d.value, rate: f.value }).map(r => [r.label, r.value]));
    assert.equal(rows['Number of gate fault opportunities'], String(m));
    for (const [label, expected] of [['Chance of zero gate faults', safe], ['Chance of one or more gate faults', failed]] as const) {
      const actual = rows[label].replace('≈ ', '');
      if (actual === 'Below numerical precision') assert.ok(expected < 1e-300);
      else assert.ok(Math.abs(+actual - expected) < 1e-9);
    }
  }
});

test('all controls reject invalid and missing settings', () => {
  const start = defaults(mathLab);
  for (const key of Object.keys(start)) {
    for (const value of ['', 'x', 'NaN', 'Infinity', '1e100', '-1']) assert.throws(() => runMathLab(mathLab, {...start, [key]: value}), InputError);
    assert.throws(() => runMathLab(mathLab, Object.fromEntries(Object.entries(start).filter(([k])=>k!==key))), InputError);
  }
  assert.throws(() => runMathLab(mathLab, {...start, extra:'1'}), InputError);
});
