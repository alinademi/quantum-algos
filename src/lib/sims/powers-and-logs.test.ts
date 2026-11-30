import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, MAX_BITS, MAX_PATTERNS, LOG_TOL, patternCount, logBounds, displayedLog, mathLab } from './powers-and-logs.ts';
import { defaults, runMathLab } from './math-lab.ts';

test('all powers agree with repeated doubling; explicit empty string and examples', () => {
  let expected = 1n;
  for (let n = 0; n <= MAX_BITS; n++) {
    assert.equal(patternCount(n), expected);
    assert.deepEqual(logBounds(expected), { floor: n, ceil: n, exact: true });
    assert.equal(displayedLog(expected), String(n));
    expected *= 2n;
  }
  assert.equal(patternCount(0), 1n);
  assert.equal(patternCount(2), 4n);
  assert.equal(patternCount(3), 8n);
  assert.equal(patternCount(4), 16n);
  assert.equal(2 ** -1, 1 / 2);
  assert.ok(2 ** 1 < 3 && 3 < 2 ** 2);
});

test('literal string enumeration is independent of the shift for small n', () => {
  let strings = [''];
  for (let n = 0; n <= 12; n++) {
    assert.equal(patternCount(n), BigInt(new Set(strings).size));
    if (n === 2) assert.deepEqual(strings.filter(s => s[0] === s[1]), ['00', '11']);
    if (n === 3) assert.deepEqual([strings[0], strings.at(-1)], ['000', '111']);
    strings = strings.flatMap(s => [s + '0', s + '1']);
  }
});

test('non-power targets, minimal capacity, and myth about rounding down', () => {
  assert.deepEqual(logBounds(5n), { floor: 2, ceil: 3, exact: false });
  assert.ok(patternCount(2) < 5n);
  assert.ok(patternCount(3) >= 5n);
  assert.deepEqual(logBounds(1n), { floor: 0, ceil: 0, exact: true });
  for (let i = 1n; i < 4096n; i++) {
    const bounds = logBounds(i);
    const bitLength = i.toString(2).length;
    const ceil = (i - 1n) === 0n ? 0 : (i - 1n).toString(2).length;
    assert.equal(bounds.floor, bitLength - 1);
    assert.equal(bounds.ceil, ceil);
    assert.equal(bounds.exact, (i & (i - 1n)) === 0n);
    assert.ok(patternCount(ceil) >= i);
    if (ceil > 0) assert.ok(patternCount(ceil - 1) < i);
  }
  assert.deepEqual(logBounds(MAX_PATTERNS - 1n), { floor: 255, ceil: 256, exact: false });
  assert.deepEqual(logBounds(MAX_PATTERNS), { floor: 256, ceil: 256, exact: true });
});

test('numerical display inverts by exponentiation to the stated precision', () => {
  const check = (m: bigint) => {
    const l = Number(displayedLog(m));
    // Compare to a separately evaluated natural log and check the inverse
    // by exponentiation; relative deviation of 2^l from m is < 1e-6.
    assert.ok(Math.abs(l - Math.log(Number(m)) / Math.log(2)) <= LOG_TOL);
    assert.ok(Math.abs((2 ** l) / Number(m) - 1) <= LOG_TOL);
  };
  for (let m = 1n; m <= 2048n; m++) check(m);
  for (let n = 1; n <= MAX_BITS; n++) {
    const p = patternCount(n);
    check(p - 1n);
    if (p < MAX_PATTERNS) check(p + 1n);
  }
});

test('six-decimal log display matches independent high-precision reference values', () => {
  // 60-digit mpmath values rounded to six places, including a huge non-power.
  assert.equal(displayedLog(3n), '1.584963');
  assert.equal(displayedLog(7n), '2.807355');
  assert.equal(displayedLog(10n), '3.321928');
  assert.equal(displayedLog((1n << 255n) + (1n << 254n)), '255.584963');
  assert.equal(displayedLog(MAX_PATTERNS - 1n), '256.000000');
  assert.equal(logBounds(MAX_PATTERNS - 1n).exact, false);
});

test('invalid real log targets and input bounds; lab defaults', () => {
  for (const n of [-1, 0.1, 257, NaN, Infinity]) assert.throws(() => patternCount(n));
  for (const m of [0n, -1n, MAX_PATTERNS + 1n]) assert.throws(() => logBounds(m));
  const values = runMathLab(mathLab, defaults(mathLab)).map(row => row.value);
  assert.deepEqual(values, ['8', '≈ 2.321928 (tolerance 0.000001)', '2 < log₂(5) < 3', '3', '8']);
  assert.deepEqual(runMathLab(mathLab,{bits:' 0003 ',target:'0005'}).map(row=>row.value),values);
  for (const bits of ['', '-1', '2.5', '257', 'a'])
    assert.throws(() => runMathLab(mathLab, { bits, target: '5' }));
  for (const target of ['0', '-1', '0.5', 'abc', String(MAX_PATTERNS + 1n)])
    assert.throws(() => runMathLab(mathLab, { bits: '3', target }));
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "3");
});
