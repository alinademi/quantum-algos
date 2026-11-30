import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, angleDetails, mathLab } from './trigonometry.ts';
import { defaults, runMathLab } from './math-lab.ts';
import { rng } from '../quantum.ts';

const close = (actual: number, expected: number, tolerance = 1e-9) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} != ${expected}`);

test('Text example: a quarter turn is π/2 radians, with point (0,1), and its half has equal coordinates', () => {
  const a = angleDetails('90', 'degrees');
  close(a.theta, Math.PI / 2);
  close(a.cos, 0); close(a.sin, 1);
  close(a.halfCos, Math.SQRT1_2); close(a.halfSin, Math.SQRT1_2);
  close(a.cosSquared, 1 / 2); close(a.sinSquared, 1 / 2);
  close(angleDetails(String(Math.PI / 2), 'radians').degrees, 90);
  // Myth and negative-angle case: same point at a full turn, but different half angle.
  const turn = angleDetails('360', 'degrees');
  close(turn.theta, 2 * Math.PI); close(turn.cos, 1); close(turn.sin, 0);
  close(turn.halfCos, -1); close(Math.sqrt(turn.cosSquared), 1);
  const negative = angleDetails('-90', 'degrees');
  close(negative.theta, -Math.PI / 2); close(negative.cos, 0); close(negative.sin, -1);
  const zero = angleDetails('0', 'radians');
  close(zero.cos, 1); close(zero.sin, 0); close(zero.halfCos, 1); close(zero.halfSin, 0);
});

test('Unit norm, half-angle formulas and unit conversions hold for positive and negative angles', () => {
  const random = rng(410);
  for (let k = 0; k < 200; ++k) {
    const degrees = (random() - 1 / 2) * 1440;
    const a = angleDetails(degrees.toFixed(12), 'degrees');
    const b = angleDetails(a.theta.toFixed(12), 'radians');
    close(a.degrees, b.degrees);
    close(a.cos ** 2 + a.sin ** 2, 1);
    close(a.halfCos ** 2, a.cosSquared);
    close(a.halfSin ** 2, a.sinSquared);
    close(a.cos, a.halfCos ** 2 - a.halfSin ** 2);
    close(Math.cos(a.theta + 2 * Math.PI), a.cos);
    close(Math.sin(a.theta + 2 * Math.PI), a.sin);
    close(Math.cos(a.theta / 2 + Math.PI), -a.halfCos);
    close(Math.sin(a.theta / 2 + Math.PI), -a.halfSin);
    close(a.sin, 2 * a.halfSin * a.halfCos);
  }
});

test('All controls, boundaries, output labels and bad inputs', () => {
  for (const unit of ['degrees', 'radians']) {
    const max = unit === 'degrees' ? 720 : 4 * Math.PI;
    for (const input of [-max, -1, 0, .25, max])
      assert.equal(runMathLab(mathLab, { angle: String(input), unit }).length, 9);
  }
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.ok(rows.slice(0, -1).every(row => row.value.startsWith('≈')));
  for (const bad of ['', 'abc', 'Infinity', 'NaN', '720.01', '-721', '0x10'])
    assert.throws(() => angleDetails(bad, 'degrees'), RangeError);
  close(angleDetails('π/2','radians').sin,1);
  close(angleDetails('-3*pi/2','radians').sin,1);
  close(angleDetails('4π','radians').theta,4*Math.PI);
  for(const bad of ['π/0','5π','π+1','*π']) assert.throws(()=>angleDetails(bad,'radians'),RangeError);
  assert.throws(()=>angleDetails('π','degrees'),RangeError);
  assert.throws(() => angleDetails('13', 'radians'), RangeError);
  assert.throws(() => angleDetails('1', 'turns'), RangeError);
});

test('Pi tokens cannot merge digits; exact decimal and rational bounds precede rounding', () => {
  for (const bad of ['π/1 2', '1 2π/4', 'p i', 'π/0', '400001π/100000'])
    assert.throws(() => angleDetails(bad, 'radians'), RangeError);
  for (const bad of ['720.0000000000000001', '-720.0000000000000001', '720.00000000000000000001'])
    assert.throws(() => angleDetails(bad, 'degrees'), RangeError);
  for (const bad of ['12.5663706143591730', '-12.5663706143591730'])
    assert.throws(() => angleDetails(bad, 'radians'), RangeError);
  close(angleDetails('2 π / 3', 'radians').degrees, 120);
  close(angleDetails('- π / 2', 'radians').degrees, -90);
  close(angleDetails('400000π/100000', 'radians').degrees, 720);
  close(angleDetails('12.5663706143591729', 'radians').degrees, 720);
  close(angleDetails('0000090', 'degrees').degrees, 90);
  close(angleDetails('.5', 'radians').theta, .5);
  assert.deepEqual(angleDetails('−90', 'degrees'), angleDetails('-90', 'degrees'));
  assert.deepEqual(angleDetails('−π/2', 'radians'), angleDetails('-π/2', 'radians'));
});

test('High-precision reference coordinates for negative and nearly complete turns', () => {
  // Independent 60-digit values for the exact decimal inputs (mpmath).
  const fixtures = [
    ['359.999999999999', 'degrees', 1, -1.7453292519943295e-14, -1, 8.726646259971647e-15],
    ['-0.000000000001', 'degrees', 1, -1.7453292519943295e-14, 1, -8.726646259971647e-15],
    ['-3.141592653589793', 'radians', -1, -2.384626433832795e-16, 1.1923132169163976e-16, -1],
  ] as const;
  for (const [angle, unit, cos, sin, halfCos, halfSin] of fixtures) {
    const a = angleDetails(angle, unit);
    close(a.cos, cos, 1e-12); close(a.sin, sin, 1e-12);
    close(a.halfCos, halfCos, 1e-12); close(a.halfSin, halfSin, 1e-12);
  }
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "≈ 0.5");
});
