import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, mathLab, padExample } from './crypto-basics.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

test('worked example and guess match hand arithmetic', () => {
  assert.deepEqual(padExample('1011', '0101', '1100'), {
    c1: '0111', c2: '1001', recovered: '1011', reusedLeak: '1110',
    messageXor: '1110', alternativeKey: '0010', compatibleKeys: '16',
  });
  assert.deepEqual(runMathLab(mathLab, defaults(mathLab)).map(row => row.value),
    ['0111', '1011', '16', '0010', '1001', '1110', '1110']);
  assert.equal(guess.choices[guess.answer], '1110');
});

test('exhaust all short messages and pads: independent integer XOR, key cancellation and recovery', () => {
  for (let n = 1; n <= 4; n++) {
    const N = 2 ** n, str = (x: number) => x.toString(2).padStart(n, '0');
    for (let a = 0; a < N; a++) {
      const counts = Array(N).fill(0);
      for (let k = 0; k < N; k++) {
        for (let b = 0; b < N; b++) {
          const x = padExample(str(a), str(b), str(k));
          assert.equal(x.c1, str(a ^ k));
          assert.equal(x.c2, str(b ^ k));
          assert.equal(x.recovered, str(a));
          assert.equal(x.reusedLeak, str(a ^ b));
          assert.equal(x.messageXor, str(a ^ b));
          assert.equal(parseInt(x.c1, 2) ^ parseInt(x.alternativeKey, 2), b);
          assert.equal(x.compatibleKeys, String(N));
        }
        counts[parseInt(padExample(str(a), str(a), str(k)).c1, 2)]++;
      }
      // Uniform independent key over N possibilities: each ciphertext has exactly one pad.
      assert.deepEqual(counts, Array(N).fill(1));
    }
  }
});

test('128-bit inputs are exact; reject invalid strings, length mismatch and missing settings', () => {
  const zeros = '0'.repeat(128), ones = '1'.repeat(128);
  const result = runMathLab(mathLab, {first: zeros, second: ones, key: ones});
  assert.deepEqual(result.map(row => row.value),
    [ones, zeros, '340282366920938463463374607431768211456', zeros, zeros, ones, ones]);
  const start = defaults(mathLab);
  for (const field of Object.keys(start)) {
    for (const bad of ['', '10a1', ' 1011', '11', '1'.repeat(129)]) {
      assert.throws(() => runMathLab(mathLab, {...start, [field]: bad}), InputError);
    }
  }
  assert.throws(() => runMathLab(mathLab, {...start, extra: '0'}), InputError);
  assert.throws(() => runMathLab(mathLab, {first: '0', key: '1'}), InputError);
});
