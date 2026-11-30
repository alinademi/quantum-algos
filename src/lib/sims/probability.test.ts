import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, MAX_WEIGHT, pairDistribution, formatFraction, mathLab, type Rational, type Weights } from './probability.ts';
import { defaults, runMathLab } from './math-lab.ts';

const F = (num: bigint, den = 1n): Rational => ({ num, den });

test('four equally likely pairs: every number in the worked example', () => {
  const r = pairDistribution([1n, 1n, 1n, 1n]);
  assert.equal(r.total, 4n);
  assert.deepEqual(r.outcomes, Array(4).fill(F(1n, 4n)));
  assert.deepEqual(r.a, F(1n, 2n));
  assert.deepEqual(r.b, F(1n, 2n));
  assert.deepEqual(r.both, F(1n, 4n));
  assert.deepEqual(r.aGivenB, F(1n, 2n));
  assert.equal(r.independent, true);
  assert.deepEqual(r.mean, F(1n));
  assert.deepEqual(r.variance, F(1n, 2n));
  assert.equal(r.variance.num * r.mean.den ** 2n * 2n + 2n * r.mean.num ** 2n * r.variance.den, 3n * r.variance.den * r.mean.den ** 2n); // E[X²] = variance + mean² = 3/2
  assert.equal(runMathLab(mathLab, defaults(mathLab)).at(-1)?.value, '√(1/2)');
});

test('two fair but dependent bits: counterexample to the myth', () => {
  const r = pairDistribution([1n, 0n, 0n, 1n]);
  assert.deepEqual(r.a, F(1n, 2n));
  assert.deepEqual(r.b, F(1n, 2n));
  assert.deepEqual(r.both, F(1n, 2n));
  assert.deepEqual(r.aGivenB, F(1n));
  assert.equal(r.independent, false);
  assert.deepEqual(r.mean, F(1n));
  assert.deepEqual(r.variance, F(1n));
});

test('independent enumeration of tickets, marginal and conditional counts, and pairwise squared differences', () => {
  const equal = (f: Rational, num: bigint, den: bigint) => {
    assert.ok(f.den > 0n);
    assert.equal(f.num * den, num * f.den);
  };
  for (let w = 0; w <= 4; w++) for (let x = 0; x <= 4; x++)
    for (let y = 0; y <= 4; y++) for (let z = 0; z <= 4; z++) {
      if (w + x + y + z === 0) continue;
      const counts = [w, x, y, z] as const;
      const tickets = counts.flatMap((n, i) => Array(n).fill(i.toString(2).padStart(2, '0')) as string[]);
      const total = BigInt(tickets.length);
      const r = pairDistribution(counts.map(BigInt) as unknown as Weights);
      const countA = BigInt(tickets.filter(t => t[0] === '1').length);
      const countB = BigInt(tickets.filter(t => t[1] === '1').length);
      const countBoth = BigInt(tickets.filter(t => t === '11').length);
      const values = tickets.map(t => BigInt(t.replace(/0/g, '').length));
      assert.equal(r.total, total);
      r.outcomes.forEach((p, i) => equal(p, BigInt(tickets.filter(t => t === i.toString(2).padStart(2, '0')).length), total));
      assert.equal(r.outcomes.reduce((sum, p) => sum + p.num * total / p.den, 0n), total);
      equal(r.a, countA, total);
      equal(r.b, countB, total);
      equal(r.both, countBoth, total);
      if (countB === 0n) assert.equal(r.aGivenB, null);
      else equal(r.aGivenB!, countBoth, countB);
      const independentlyDrawnPairs = tickets.flatMap(first => tickets.map(second => [first, second]));
      const independentBoth = BigInt(independentlyDrawnPairs.filter(([a, b]) => a[0] === '1' && b[1] === '1').length);
      assert.equal(r.independent, total * countBoth === independentBoth);
      equal(r.mean, values.reduce((a, b) => a + b, 0n), total);
      // Var(X) = E((X-X')²)/2 for independent copies X and X'.
      const diffs = values.flatMap(a => values.map(b => (a - b) ** 2n));
      equal(r.variance, diffs.reduce((a, b) => a + b, 0n), 2n * total ** 2n);
    }
});

test('zero-probability conditions, deterministic outcomes, large exact weights', () => {
  const r = pairDistribution([1n, 0n, 1n, 0n]);
  assert.equal(r.aGivenB, null);
  assert.equal(r.independent, true);
  const deterministic = pairDistribution([0n, 0n, 0n, 1n]);
  assert.deepEqual(deterministic.mean, F(2n));
  assert.deepEqual(deterministic.variance, F(0n));
  assert.equal(formatFraction(deterministic.variance), '0');
  assert.deepEqual(pairDistribution([0n, 2n, 3n, 0n]).variance, F(0n)); // 01 and 10 both have one 1
  const large = pairDistribution([MAX_WEIGHT, MAX_WEIGHT, MAX_WEIGHT, MAX_WEIGHT]);
  assert.equal(large.total, 4_000_000n);
  assert.deepEqual(large.variance, F(1n, 2n));
  assert.deepEqual(large.aGivenB, F(1n, 2n));
});

test('lab invalid weights and zero total; zero-event message', () => {
  assert.throws(() => pairDistribution([0n, 0n, 0n, 0n]), /at least one ticket/);
  assert.throws(() => pairDistribution([1n, -1n, 1n, 1n]));
  assert.throws(() => pairDistribution([MAX_WEIGHT + 1n, 1n, 1n, 1n]));
  for (const w00 of ['', '-1', '1.5', '1000001', 'foo'])
    assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), w00 }));
  const rows = runMathLab(mathLab, { w00: '1', w01: '0', w10: '1', w11: '0' });
  assert.equal(rows.find(row => row.label === 'Chance of A given B')?.value, 'Undefined: B has zero chance.');
});

test('union of overlapping events subtracts the shared outcome exactly', () => {
  const r = pairDistribution([2n,3n,5n,7n]);
  // A or B contains 01, 10, 11. Express the sum from the sim's marginals.
  const { a,b,both }=r;
  assert.equal((a.num*b.den*both.den+b.num*a.den*both.den-both.num*a.den*b.den)*17n,15n*a.den*b.den*both.den);
  assert.equal(runMathLab(mathLab,{w00:'1',w01:'0',w10:'0',w11:'1'}).at(-1)?.value,'1');
});

test('standard deviation displays exact rational square roots', () => {
  assert.equal(runMathLab(mathLab,{w00:'1',w01:'1',w10:'0',w11:'0'}).at(-1)?.value,'1/2');
  assert.equal(runMathLab(mathLab,{w00:'9',w01:'0',w10:'0',w11:'16'}).at(-1)?.value,'24/25');
});
test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "1/4");
});
