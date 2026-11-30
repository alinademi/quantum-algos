import test from 'node:test';
import assert from 'node:assert/strict';
import { RY, RZ, matMul, matVec, ket0, probs, norm2 } from '../quantum.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { blockade, mathLab, guess } from './neutral-atoms.ts';

test('maximum is the transition probability after half a turn about the tilted field, for every listed setting', () => {
  // Independent model: diagonalize the two-level Hamiltonian via a basis rotation.
  // The five distances give shift magnitudes 4096, 64, 1, 1/64, 1/4096.
  const shifts = { '1/4': 4096, '1/2': 64, '1': 1, '2': 1/64, '4': 1/4096 } as const;
  for (const first of ['ground', 'rydberg'] as const) {
    for (const distance of Object.keys(shifts) as (keyof typeof shifts)[]) {
      const shift = first === 'ground' ? 0 : shifts[distance];
      const angle = Math.atan2(1, -shift);
      const halfTurn = matMul(RY(angle), matMul(RZ(Math.PI), RY(-angle)));
      const state = matVec(halfTurn, ket0());
      const expected = probs(state)[1];
      assert.ok(Math.abs(norm2(state) - 1) < 1e-12);
      const r = blockade(distance, first);
      assert.equal(r.shiftNumerator / r.shiftDenominator, shift);
      assert.ok(Math.abs(r.numerator / r.denominator - expected) < 1e-12);
      const rows = Object.fromEntries(runMathLab(mathLab, { first, distance }).map(r => [r.label, r.value]));
      const read = (s: string) => { const [a, b = 1] = s.split('/').map(Number); return a / b; };
      assert.ok(Math.abs(read(rows['Maximum ideal target excitation probability']) - expected) < 1e-12);
      assert.ok(Math.abs(read(rows['Ideal ground-state probability at that maximum']) - (1 - expected)) < 1e-12);
      assert.equal(read(rows['Shift magnitude / drive strength']), shift);
    }
  }
});

test('exact half-distance answer and unblocked transition', () => {
  assert.equal(guess.choices[guess.answer], '1/4097');
  assert.deepEqual(blockade('1/2','rydberg'), { shiftNumerator: 64, shiftDenominator: 1, numerator: 1, denominator: 4097 });
  assert.deepEqual(blockade('1','ground'), { shiftNumerator: 0, shiftDenominator: 1, numerator: 1, denominator: 1 });
});

test('invalid control values produce input errors', () => {
  const d = defaults(mathLab);
  for (const key of Object.keys(d)) {
    for (const invalid of ['', 'x', '-1', '0', 'NaN', '1.01', '9'.repeat(1000)]) {
      assert.throws(() => runMathLab(mathLab, { ...d, [key]: invalid }), InputError);
    }
    assert.throws(() => runMathLab(mathLab, Object.fromEntries(Object.entries(d).filter(([k]) => k !== key))), InputError);
  }
  assert.throws(() => runMathLab(mathLab, { ...d, extra: 'x' }), InputError);
});
