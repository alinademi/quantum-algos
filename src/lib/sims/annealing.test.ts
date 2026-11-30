import test from 'node:test';
import assert from 'node:assert/strict';
import { Z, I, kron } from '../quantum.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { mathLab, guess, isingEnergies } from './annealing.ts';

test('initial question, equal costs, and individual spin fields', () => {
  assert.deepEqual(isingEnergies(0, 0, 2), [2, -2, -2, 2]);
  assert.deepEqual(isingEnergies(0, 0, 0), [0, 0, 0, 0]);
  assert.deepEqual(isingEnergies(1, -2, 0), [-1, 3, -3, 1]);
  assert.equal(guess.choices[guess.answer], '01, 10');
});

test('every field and coupling value agrees with the independently built Pauli Hamiltonian', () => {
  const a = kron(Z, I), b = kron(I, Z), ab = kron(Z, Z);
  const labels = ['00', '01', '10', '11'];
  for (let h0 = -9; h0 <= 9; h0++) for (let h1 = -9; h1 <= 9; h1++) for (let J = -9; J <= 9; J++) {
    const diagonal = a.map((row, i) => h0 * row[i].re + h1 * b[i][i].re + J * ab[i][i].re);
    const expected = diagonal.map(value => value === 0 ? 0 : value);
    const minimum = Math.min(...expected);
    const rows = Object.fromEntries(runMathLab(mathLab, { h0: String(h0), h1: String(h1), J: String(J) }).map(r => [r.label, r.value]));
    assert.deepEqual(isingEnergies(h0, h1, J), expected);
    for (let i = 0; i < 4; i++) assert.equal(rows['Energy of ' + labels[i]], String(expected[i]));
    assert.equal(rows['Minimum energy'], String(minimum));
    assert.equal(rows['Lowest-energy strings'], labels.filter((_, i) => expected[i] === minimum).join(', '));
  }
});

test('every control rejects malformed and out-of-range input with a reader-facing error', () => {
  const initial = defaults(mathLab);
  for (const key of Object.keys(initial)) {
    for (const invalid of ['', 'x', '1.5', '1e2', '-10', '10', 'Infinity', '9'.repeat(1000)]) {
      assert.throws(() => runMathLab(mathLab, { ...initial, [key]: invalid }), InputError);
    }
    assert.throws(() => runMathLab(mathLab, Object.fromEntries(Object.entries(initial).filter(([name]) => name !== key))), InputError);
  }
  assert.deepEqual(runMathLab(mathLab, { h0: ' 0 ', h1: '-0', J: '+02' }), runMathLab(mathLab, initial));
});
