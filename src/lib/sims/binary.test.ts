import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, readBinary, nextBinary, compareBits, mathLab } from './binary.ts';
import { defaults, runMathLab } from './math-lab.ts';

test('worked examples, counting, leading zeros and myth', () => {
  assert.deepEqual(['0', '1', '10', '11', '100'].map(readBinary), [0n, 1n, 2n, 3n, 4n]);
  assert.equal(readBinary('101'), 5n);
  assert.equal(readBinary('110'), 6n);
  assert.equal(readBinary('00101'), 5n);
  assert.equal(nextBinary('11'), '100');
  assert.equal(nextBinary('00101'), '00110');
  assert.deepEqual(compareBits('101', '110'), { xor: '011', products: '100', dot: 1 });
  assert.deepEqual(compareBits('11', '11'), { xor: '00', products: '11', dot: 0 });
  assert.equal(readBinary('10'), 2n);
  assert.notEqual(readBinary('10'), 10n);
});

test('independent integer decoding and next value on every 8-bit string', () => {
  for (let i = 0; i < 256; i++) {
    const s = i.toString(2).padStart(8, '0');
    assert.equal(readBinary(s), BigInt(i));
    assert.equal(readBinary(nextBinary(s)), BigInt(i + 1));
  }
});

test('independent BigInt XOR and AND/popcount checks on all 6-bit pairs', () => {
  for (let a = 0n; a < 64n; a++) for (let b = 0n; b < 64n; b++) {
    const s = a.toString(2).padStart(6, '0'), t = b.toString(2).padStart(6, '0');
    const r = compareBits(s, t);
    assert.equal(r.xor, (a ^ b).toString(2).padStart(6, '0'));
    assert.equal(r.products, (a & b).toString(2).padStart(6, '0'));
    assert.equal(r.dot, (a & b).toString(2).replace(/0/g, '').length % 2);
    assert.deepEqual(r, compareBits(t, s));
  }
});

test('exact at large widths, including values beyond safe Number integers', () => {
  const ones = '1'.repeat(128);
  assert.equal(readBinary(ones), 2n ** 128n - 1n);
  assert.equal(nextBinary(ones), '1' + '0'.repeat(128));
  assert.equal(compareBits(ones, '0'.repeat(128)).dot, 0);
  assert.equal(compareBits(ones, ones).dot, 0);
  assert.equal(compareBits('1' + '0'.repeat(127), ones).dot, 1);
});

test('reject invalid symbols, mismatched lengths, empty and over-limit input; lab defaults', () => {
  for (const bad of ['', '102', ' 101', '-1', 'a', '1'.repeat(129)])
    assert.throws(() => readBinary(bad), /bit string/);
  assert.throws(() => compareBits('10', '1'), /same length/);
  assert.throws(() => runMathLab(mathLab,{a:'2',b:'1'}), /bit string A/);
  assert.throws(() => runMathLab(mathLab,{a:'1',b:'2'}), /bit string B/);
  assert.deepEqual(runMathLab(mathLab, defaults(mathLab)).map(r => r.value), ['5', '6', '110', '011', '100', '1']);
  assert.throws(() => runMathLab(mathLab, { a: '1', b: '01' }));
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "011");
});
