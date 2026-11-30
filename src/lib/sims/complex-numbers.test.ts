import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, addGaussian, conjGaussian, exactModulus, modulusSquared, mulGaussian, parseGaussian, mathLab } from './complex-numbers.ts';
import { defaults, runMathLab } from './math-lab.ts';
import * as q from '../quantum.ts';

const z = (re: bigint, im: bigint) => ({ re, im });

test('Worked numbers and myths in the text, using exact integer arithmetic', () => {
  const a = z(3n, 4n), b = z(1n, 1n), i = z(0n, 1n);
  assert.deepEqual(addGaussian(a, b), z(4n, 5n));
  assert.deepEqual(mulGaussian(a, b), z(-1n, 7n));
  assert.deepEqual(conjGaussian(a), z(3n, -4n));
  assert.equal(exactModulus(a), '5');
  assert.equal(exactModulus(b), '√(2)');
  assert.deepEqual(mulGaussian(i, i), z(-1n, 0n));
  assert.deepEqual(mulGaussian(a, i), z(-4n, 3n));
  assert.equal(exactModulus(z(0n, 0n)), '0');
  assert.deepEqual(mulGaussian(a, z(0n, 0n)), z(0n, 0n));
});

test('Exact conjugation, distributive law and modulus product invariants', () => {
  const random = q.rng(993);
  const sample = () => z(BigInt(Math.floor(random() * 41) - 20), BigInt(Math.floor(random() * 41) - 20));
  for (let k = 0; k < 200; k++) {
    const a = sample(), b = sample(), c = sample();
    const toC = (x: { re: bigint; im: bigint }) => q.c(Number(x.re), Number(x.im));
    const toZ = (x: q.C) => z(BigInt(x.re), BigInt(x.im));
    assert.deepEqual(addGaussian(a, b), toZ(q.add(toC(a), toC(b))));
    assert.deepEqual(mulGaussian(a, b), toZ(q.mul(toC(a), toC(b))));
    assert.deepEqual(conjGaussian(a), toZ(q.conj(toC(a))));
    assert.equal(modulusSquared(a), BigInt(q.abs2(toC(a))));
    assert.deepEqual(conjGaussian(conjGaussian(a)), a);
    assert.deepEqual(mulGaussian(a, conjGaussian(a)), z(modulusSquared(a), 0n));
    assert.equal(modulusSquared(mulGaussian(a, b)), modulusSquared(a) * modulusSquared(b));
    assert.deepEqual(mulGaussian(a, addGaussian(b, c)), addGaussian(mulGaussian(a, b), mulGaussian(a, c)));
    assert.deepEqual(conjGaussian(mulGaussian(a, b)), mulGaussian(conjGaussian(a), conjGaussian(b)));
  }
});

test('independent signed literal product and squared magnitude', () => {
  const a = z(-7n, 11n), b = z(13n, -17n);
  const product = mulGaussian(a, b);
  assert.deepEqual(product, z(96n, 262n));
  assert.equal(modulusSquared(product), 77860n);
  assert.deepEqual(conjGaussian(product), z(96n, -262n));
});

test('Exact large inputs, perfect and imperfect square roots, and invalid controls', () => {
  const large = parseGaussian('999999999999, -999999999999', 'z');
  assert.deepEqual(mulGaussian(large, conjGaussian(large)), z(1999999999996000000000002n, 0n));
  assert.equal(exactModulus(z(999999999999n, 0n)), '999999999999');
  assert.equal(exactModulus(z(1n, 2n)), '√(5)');
  assert.deepEqual(parseGaussian(' +0, -0 ', 'w'), z(0n, 0n));
  assert.deepEqual(parseGaussian('i', 'z'), z(0n,1n));
  assert.deepEqual(parseGaussian('3-2i', 'z'), z(3n,-2n));
  assert.deepEqual(parseGaussian('1', 'z'), z(1n,0n));
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.deepEqual(rows.slice(0, 6).map(row => row.value), ['4 + 5i', '-1 + 7i', '3 - 4i', '1 - i', '5', '√(2)']);
  assert.equal(runMathLab(mathLab, { z: '0,0', w: '-1,2' }).length, 7);
  for (const invalid of ['', '1,2,3', '1.5,2', 'x,2', '1e2,0', '1234567890123,0'])
    assert.throws(() => parseGaussian(invalid, 'z'), RangeError);
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "-1 + 7i");
});
