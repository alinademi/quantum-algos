import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, polarProduct, toPolar, unitPolar, mathLab } from './euler-formula.ts';
import { defaults, runMathLab } from './math-lab.ts';
import { rng } from '../quantum.ts';

const z = (re: number, im: number) => ({ re: BigInt(re), im: BigInt(im) });
const close = (actual: number, expected: number, tolerance = 1e-8) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} != ${expected}`);

test('Worked example, zero, and nonunique or wrapped angles in the text', () => {
  const expected = polarProduct(z(0, 2), z(0, 1));
  close(expected.a.radius, 2); close(expected.b.radius, 1);
  close(expected.a.angle!, Math.PI / 2); close(expected.b.angle!, Math.PI / 2);
  close(expected.angleSum!, Math.PI); close(expected.p.radius, 2);
  close(expected.p.angle!, Math.PI);
  assert.deepEqual(expected.product, z(-2, 0));
  close(expected.reconstructed.re, -2); close(expected.reconstructed.im, 0);

  const wrapped = polarProduct(z(-1, 0), z(-1, 0));
  close(wrapped.angleSum!, 2 * Math.PI);
  close(wrapped.p.angle!, 0); assert.deepEqual(wrapped.product, z(1, 0));
  const zero = polarProduct(z(0, 0), z(-1, 0));
  assert.equal(zero.a.angle, null); assert.equal(zero.angleSum, null);
  assert.equal(zero.p.angle, null); assert.equal(zero.radiusProduct, 0);
  assert.deepEqual(zero.product, z(0, 0));
  assert.deepEqual(zero.reconstructed, { re: 0, im: 0 });
});

test('Euler formula against the absolutely convergent complex exponential series independently', () => {
  const random = rng(389);
  for (const theta of [0, Math.PI / 2, -Math.PI / 2, Math.PI, 2 * Math.PI,
      ...Array.from({ length: 200 }, () => (random() - 1 / 2) * 4 * Math.PI)]) {
    let re = 1, im = 0, sumRe = 1, sumIm = 0;
    for (let n = 1; n <= 60; n++) {
      [re, im] = [-im * theta / n, re * theta / n];
      sumRe += re; sumIm += im;
    }
    const unit = unitPolar(theta);
    close(unit.re, sumRe); close(unit.im, sumIm);
    close(unit.re ** 2 + unit.im ** 2, 1);
    const fullTurn = unitPolar(theta + 2 * Math.PI);
    close(fullTurn.re, unit.re); close(fullTurn.im, unit.im);
  }
});

test('Polar conversion and multiplication agree with exact products over varied inputs', () => {
  const random = rng(992);
  const sample = () => z(Math.floor(random() * 201) - 100, Math.floor(random() * 201) - 100);
  const pairs = [[z(100, 100), z(-100, 100)], [z(100, 0), z(0, -100)], [z(1, 0), z(0, 0)],
    ...Array.from({ length: 200 }, () => [sample(), sample()])];
  for (const [a, b] of pairs) {
    const r = polarProduct(a, b);
    if (r.a.angle !== null) {
      const u = unitPolar(r.a.angle);
      close(r.a.radius * u.re, Number(a.re));
      close(r.a.radius * u.im, Number(a.im));
      assert.ok(r.a.angle > -Math.PI && r.a.angle <= Math.PI);
    }
    close(r.radiusProduct, r.p.radius);
    close(r.reconstructed.re, Number(r.product.re));
    close(r.reconstructed.im, Number(r.product.im));
    if (r.angleSum !== null) {
      const sum = unitPolar(r.angleSum), p = unitPolar(r.p.angle!);
      close(sum.re, p.re); close(sum.im, p.im);
    }
  }
  assert.ok(toPolar(z(-100, 1)).angle! > 0 && toPolar(z(-100, -1)).angle! < 0);
});

test('Lab controls, exact and approximate outputs, and domain restrictions', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.equal(rows.length, 11);
  assert.equal(rows[9].value, '-2');
  assert.ok(rows[8].value.startsWith('≈ '));
  assert.equal(runMathLab(mathLab,{z:'i',w:'i'})[9].value,'-1');
  assert.throws(()=>runMathLab(mathLab,{z:'1',w:'101i'}),/w:.*100/);
  assert.throws(()=>runMathLab(mathLab,{z:'1',w:'bad'}),/w:.*100/);
  assert.equal(runMathLab(mathLab, { z: '0,0', w: '2,3' })[5].value, 'No sum: a factor is zero');
  for (const invalid of ['', '1.2,3', '101,0', '-101,0', 'a,b'])
    assert.throws(() => runMathLab(mathLab, { z: invalid, w: '1,2' }), RangeError);
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "-2");
});
