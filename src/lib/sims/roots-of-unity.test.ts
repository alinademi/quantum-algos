import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, mathLab, rootStudy } from './roots-of-unity.ts';
import { defaults, runMathLab } from './math-lab.ts';
import { c, mul, abs, sub, rng, type C } from '../quantum.ts';
import { zadd, zmul, type ZComplex } from './vectors.ts';

const close = (a: C, b: C, tolerance = 1e-9) => assert.ok(abs(sub(a, b)) <= tolerance, JSON.stringify({ a, b }));

// Independent integer power by multiplication, including negative exponents.
function power(z: C, m: number): C {
  let result = c(1);
  if (m < 0) { z = c(z.re / (z.re ** 2 + z.im ** 2), -z.im / (z.re ** 2 + z.im ** 2)); m = -m; }
  while (m > 0) {
    if (m % 2) result = mul(result, z);
    m = Math.floor(m / 2);
    z = mul(z, z);
  }
  return result;
}

test('Every example and myth: four roots, order and both sums; one root and zero/negative powers', () => {
  const exactRoots: ZComplex[] = [[1n,0n], [0n,1n], [-1n,0n], [0n,-1n]];
  const exactFourth = exactRoots.map(z => zmul(zmul(z,z), zmul(z,z)));
  assert.deepEqual(exactRoots.reduce(zadd), [0n,0n]);
  assert.deepEqual(exactFourth.reduce(zadd), [4n,0n]);
  exactFourth.forEach(z => assert.deepEqual(z, [1n,0n]));
  const result = rootStudy(4, 1);
  [c(1), c(0, 1), c(-1), c(0, -1)].forEach((z, k) => close(result.roots[k], z));
  close(result.sum, c(0)); assert.equal(result.exactSum, 0);
  close(power(result.roots[2], 2), c(1)); assert.ok(abs(sub(result.roots[2], c(1))) > 1);
  const fourth = rootStudy(4, 4);
  fourth.powers.forEach(z => close(z, c(1)));
  close(fourth.sum, c(4)); assert.equal(fourth.exactSum, 4);
  close(rootStudy(1, 1).roots[0], c(1)); close(rootStudy(1, 1).sum, c(1));
  assert.equal(rootStudy(1, 1).exactSum, 1);
  assert.equal(rootStudy(4, 0).exactSum, 4);
  assert.equal(rootStudy(4, -4).exactSum, 4);
  assert.equal(rootStudy(4, -3).exactSum, 0);
});

test('All N up to 32: distinct unit roots, primitive order, geometric-series identity with random powers', () => {
  const random = rng(124);
  for (let n = 1; n <= 32; n++) {
    const roots = rootStudy(n, 1).roots;
    assert.equal(roots.length, n);
    for (let j = 0; j < n; j++) {
      const z = roots[j];
      assert.ok(Math.abs(abs(z) - 1) <= 1e-9);
      close(power(z, n), c(1));
      for (let k = j + 1; k < n; k++) assert.ok(abs(sub(z, roots[k])) > 0.1);
    }
    const omega = roots[n === 1 ? 0 : 1];
    for (let j = 1; j < n; j++) assert.ok(abs(sub(power(omega, j), c(1))) > 0.1);
    for (const m of [0, -n, n, 1, -1, -1000000, 1000000, ...Array.from({ length: 30 }, () => Math.floor(201 * random()) - 100)]) {
      const r = rootStudy(n, m);
      let directSum = c(0);
      for (let j = 0; j < n; j++) {
        const p = power(roots[j], m);
        // Large powers amplify error in repeatedly multiplying approximate roots.
        close(r.powers[j], p, 1e-8);
        directSum = c(directSum.re + p.re, directSum.im + p.im);
      }
      const expected = Number(BigInt(m) % BigInt(n) === 0n) * n;
      assert.equal(r.exactSum, expected);
      close(r.sum, c(expected));
      close(directSum, c(expected), 1e-8);
      const q = power(omega, m);
      close(power(q, n), c(1), 1e-7);
      close(mul(sub(c(1), q), r.sum), sub(c(1), power(q, n)), 1e-7);
    }
  }
});

test('independent third and sixth roots, including negative and large powers', () => {
  // Solve z²+z+1=0, and use the vertices of a regular hexagon, not the sim angles.
  const h = Math.sqrt(3) / 2;
  const third = [c(1), c(-.5, h), c(-.5, -h)];
  const sixth = [c(1), c(.5,h), c(-.5,h), c(-1), c(-.5,-h), c(.5,-h)];
  for (const [n, expected] of [[3, third], [6, sixth]] as const) {
    const r = rootStudy(n, -1);
    expected.forEach((z, j) => { close(r.roots[j], z); close(r.powers[j], c(z.re, -z.im)); });
    const big = rootStudy(n, 1000000); // 1000000 mod 3 and mod 6 are 1 and 4.
    (n === 3 ? third : [sixth[0],sixth[4],sixth[2],sixth[0],sixth[4],sixth[2]])
      .forEach((z, j) => close(big.powers[j], z));
    assert.equal(big.exactSum, 0);
  }
});

test('Lab default and valid boundary inputs; rejects empty, fractional, oversized input', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.equal(rows[4].value, '0');
  assert.ok(rows[2].value.startsWith('≈'));
  assert.equal(runMathLab(mathLab, { n: '1', m: '-1000000' })[4].value, '1');
  assert.equal(runMathLab(mathLab, { n: '32', m: '0' })[4].value, '32');
  assert.deepEqual(runMathLab(mathLab,{n:'4',m:'−1'}),runMathLab(mathLab,{n:'4',m:'-1'}));
  for (const n of ['', '0', '-1', '33', '1.5', '1e1', 'NaN']) assert.throws(() => runMathLab(mathLab, { n, m: '1' }), RangeError);
  for (const m of ['', '1.5', '1e3', '1000001', '-1000001']) assert.throws(() => runMathLab(mathLab, { n: '4', m }), RangeError);
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "0");
});
